"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";

const NAV = [
  { href: "/catalogo", label: "Encomendas" },
  { href: "/loadout", label: "Montar loadout" },
  { href: "/artesaos", label: "Artesãos" },
  { href: "/para-artesaos", label: "Bancada" },
];

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/92 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-baseline gap-2 tracking-wide">
          <span className="font-display text-2xl font-semibold text-brass">
            ARMS
          </span>
          <span className="hidden text-[11px] uppercase tracking-[0.22em] text-mist sm:inline">
            Ateliê
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-mist md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-bone"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/carrinho"
            className="border border-line px-3 py-1.5 text-xs uppercase tracking-widest text-bone hover:border-brass hover:text-brass"
          >
            Carrinho {count > 0 ? `(${count})` : ""}
          </Link>
          <button
            type="button"
            className="md:hidden border border-line px-2 py-1.5 text-xs uppercase tracking-widest"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Abrir menu"
          >
            Menu
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line px-4 py-3 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-2 text-sm text-mist hover:text-bone"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
