"use client";

import { useState } from "react";
import type { Product } from "@/data/types";
import { useCart } from "@/lib/cart";

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "");
  const [added, setAdded] = useState(false);
  const variant = product.variants.find((v) => v.id === variantId);

  return (
    <div className="space-y-4">
      <label className="block text-xs uppercase tracking-widest text-mute">
        Variante
        <select
          className="mt-2 w-full border border-line bg-bg px-3 py-2 text-sm text-bone"
          value={variantId}
          onChange={(e) => setVariantId(e.target.value)}
        >
          {product.variants.map((v) => (
            <option key={v.id} value={v.id}>
              {v.label} · {v.stock} un.
            </option>
          ))}
        </select>
      </label>
      <button
        type="button"
        disabled={!variant || variant.stock < 1}
        onClick={() => {
          add(product.slug, variantId, 1);
          setAdded(true);
          setTimeout(() => setAdded(false), 1800);
        }}
        className="w-full bg-brass px-4 py-3 text-xs font-semibold uppercase tracking-widest text-bg hover:bg-brass/90 disabled:opacity-40"
      >
        {added ? "Adicionado ao carrinho" : "Adicionar ao carrinho"}
      </button>
    </div>
  );
}
