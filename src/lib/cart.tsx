"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct } from "@/lib/catalog";

export type CartLine = {
  slug: string;
  variantId: string;
  qty: number;
};

type CartContextValue = {
  lines: CartLine[];
  add: (slug: string, variantId: string, qty?: number) => void;
  setQty: (slug: string, variantId: string, qty: number) => void;
  remove: (slug: string, variantId: string) => void;
  clear: () => void;
  count: number;
  total: number;
};

const CartContext = createContext<CartContextValue | null>(null);
const KEY = "arms-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const value = useMemo<CartContextValue>(() => {
    const add = (slug: string, variantId: string, qty = 1) => {
      setLines((prev) => {
        const i = prev.findIndex(
          (l) => l.slug === slug && l.variantId === variantId,
        );
        if (i >= 0) {
          const next = [...prev];
          next[i] = { ...next[i], qty: next[i].qty + qty };
          return next;
        }
        return [...prev, { slug, variantId, qty }];
      });
    };
    const setQty = (slug: string, variantId: string, qty: number) => {
      setLines((prev) =>
        qty <= 0
          ? prev.filter((l) => !(l.slug === slug && l.variantId === variantId))
          : prev.map((l) =>
              l.slug === slug && l.variantId === variantId ? { ...l, qty } : l,
            ),
      );
    };
    const remove = (slug: string, variantId: string) =>
      setLines((prev) =>
        prev.filter((l) => !(l.slug === slug && l.variantId === variantId)),
      );
    const clear = () => setLines([]);
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const total = lines.reduce((s, l) => {
      const p = getProduct(l.slug);
      return s + (p ? p.price * l.qty : 0);
    }, 0);
    return { lines, add, setQty, remove, clear, count, total };
  }, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart outside provider");
  return ctx;
}
