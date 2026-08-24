import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { ProductCard } from "@/components/ProductCard";
import { ProductVisual } from "@/components/ProductVisual";
import { getBrand } from "@/data/brands";
import { firearms } from "@/data/firearms";
import { products, CARRY_LABEL, CATEGORY_LABEL, MISSION_LABEL } from "@/data/products";
import { brl, getProduct, relatedProducts } from "@/lib/catalog";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/produto/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product?.name ?? "Produto" };
}

export default async function ProductPage({
  params,
}: PageProps<"/produto/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const brand = getBrand(product.brand);
  const related = relatedProducts(product);
  const guns = firearms.filter((f) => product.firearms.includes(f.id));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductVisual product={product} className="aspect-[5/4] border border-line" />
        <div>
          <p className="text-xs uppercase tracking-widest text-mute">
            {brand?.name} · {CATEGORY_LABEL[product.category]} · {product.origin}
          </p>
          <h1 className="mt-2 font-display text-4xl text-bone">{product.name}</h1>
          <p className="mt-4 text-mist">{product.short}</p>
          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-mono text-2xl text-brass">{brl(product.price)}</span>
            {product.compareAt && (
              <span className="font-mono text-sm text-mute line-through">
                {brl(product.compareAt)}
              </span>
            )}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-mist">{product.description}</p>
          <ul className="mt-6 space-y-2 text-sm text-bone">
            {product.features.map((f) => (
              <li key={f} className="border-l border-brass pl-3">
                {f}
              </li>
            ))}
          </ul>
          {product.carry !== "na" && (
            <p className="mt-6 text-xs uppercase tracking-widest text-mute">
              Porte {CARRY_LABEL[product.carry]}
            </p>
          )}
          <div className="mt-8 max-w-md">
            <AddToCart product={product} />
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-8 border-t border-line pt-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl text-bone">Compatível com</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {guns.slice(0, 14).map((g) => (
              <a
                key={g.id}
                href={`/catalogo?firearm=${g.id}`}
                className="border border-line px-3 py-1 text-xs uppercase tracking-widest text-mist hover:border-brass hover:text-bone"
              >
                {g.maker} {g.name}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-display text-2xl text-bone">Missões</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {product.missions.map((m) => (
              <a
                key={m}
                href={`/loadout?missao=${m}`}
                className="border border-line px-3 py-1 text-xs uppercase tracking-widest text-mist hover:border-brass hover:text-bone"
              >
                {MISSION_LABEL[m]}
              </a>
            ))}
          </div>
          {brand && <p className="mt-6 text-sm text-mist">{brand.blurb}</p>}
        </div>
      </div>

      <section className="mt-14">
        <h2 className="font-display text-2xl text-bone">Quem leva isto também leva</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
