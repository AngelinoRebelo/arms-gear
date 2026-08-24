"use client";

import Link from "next/link";
import { ProductVisual } from "@/components/ProductVisual";
import { useCart } from "@/lib/cart";
import { brl, getProduct } from "@/lib/catalog";

export default function CarrinhoPage() {
  const { lines, setQty, remove, total } = useCart();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="font-display text-4xl text-bone">Carrinho</h1>
      {lines.length === 0 ? (
        <p className="mt-6 text-mist">
          Vazio.{" "}
          <Link href="/loadout" className="text-brass">
            Monte um loadout
          </Link>{" "}
          ou{" "}
          <Link href="/catalogo" className="text-brass">
            abra o catálogo
          </Link>
          .
        </p>
      ) : (
        <>
          <ul className="mt-8 space-y-3">
            {lines.map((line) => {
              const product = getProduct(line.slug);
              if (!product) return null;
              const variant = product.variants.find((v) => v.id === line.variantId);
              return (
                <li
                  key={`${line.slug}-${line.variantId}`}
                  className="flex gap-4 border border-line bg-panel"
                >
                  <ProductVisual product={product} className="h-24 w-28 shrink-0" />
                  <div className="flex flex-1 flex-wrap items-center justify-between gap-3 py-3 pr-4">
                    <div>
                      <Link
                        href={`/produto/${product.slug}`}
                        className="font-display text-lg text-bone hover:text-brass"
                      >
                        {product.name}
                      </Link>
                      <p className="text-xs text-mute">
                        {variant?.label} · {product.leadDays} dias úteis
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <label className="text-xs uppercase tracking-widest text-mute">
                        Qtd
                        <input
                          type="number"
                          min={1}
                          max={variant?.stock ?? 9}
                          value={line.qty}
                          onChange={(e) =>
                            setQty(line.slug, line.variantId, Number(e.target.value))
                          }
                          className="ml-2 w-16 border border-line bg-bg px-2 py-1 text-bone"
                        />
                      </label>
                      <span className="font-mono text-sm text-brass">
                        {brl(product.price * line.qty)}
                      </span>
                      <button
                        type="button"
                        className="text-xs uppercase tracking-widest text-mute hover:text-bone"
                        onClick={() => remove(line.slug, line.variantId)}
                      >
                        Tirar
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <p className="font-mono text-2xl text-brass">{brl(total)}</p>
            <Link
              href="/checkout"
              className="bg-brass px-6 py-3 text-xs font-semibold uppercase tracking-widest text-bg"
            >
              Pagar com PIX
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
