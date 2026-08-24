import Link from "next/link";
import { CARRY_LABEL, CATEGORY_LABEL } from "@/data/products";
import type { Product } from "@/data/types";
import { brl } from "@/lib/catalog";
import { getBrand } from "@/data/brands";
import { ProductVisual } from "./ProductVisual";

export function ProductCard({ product }: { product: Product }) {
  const brand = getBrand(product.brand);

  return (
    <Link
      href={`/produto/${product.slug}`}
      className="group flex flex-col border border-line bg-panel transition-colors hover:border-brass/60"
    >
      <ProductVisual product={product} className="aspect-[5/4]" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-[11px] uppercase tracking-widest text-mute">
          {brand?.name} · {CATEGORY_LABEL[product.category]}
        </p>
        <h3 className="font-display text-lg leading-snug text-bone group-hover:text-brass">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-sm text-mist">{product.short}</p>
        <div className="mt-auto flex items-end justify-between pt-3">
          <span className="font-mono text-sm text-brass">{brl(product.price)}</span>
          {product.carry !== "na" && (
            <span className="text-[10px] uppercase tracking-widest text-mute">
              {CARRY_LABEL[product.carry]}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
