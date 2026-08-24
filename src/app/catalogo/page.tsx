import { CatalogFilters } from "@/components/CatalogFilters";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORY_LABEL } from "@/data/products";
import { filterProducts } from "@/lib/catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Encomendas",
};

export default async function CatalogoPage({
  searchParams,
}: PageProps<"/catalogo">) {
  const sp = await searchParams;
  const category = typeof sp.category === "string" ? sp.category : undefined;
  const brand = typeof sp.brand === "string" ? sp.brand : undefined;
  const artisan = typeof sp.artisan === "string" ? sp.artisan : undefined;
  const firearm = typeof sp.firearm === "string" ? sp.firearm : undefined;
  const mission = typeof sp.mission === "string" ? sp.mission : undefined;
  const q = typeof sp.q === "string" ? sp.q : undefined;
  const list = filterProducts({
    category,
    brand,
    artisan,
    firearm,
    mission,
    q,
  });
  const title = category
    ? CATEGORY_LABEL[category as keyof typeof CATEGORY_LABEL]
    : "Encomendas";

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs uppercase tracking-widest text-brass">Sob encomenda</p>
      <h1 className="mt-2 font-display text-4xl text-bone">{title}</h1>
      <p className="mt-2 text-mist">
        Sem estoque nosso. Filtre pela pistola — coldre incompatível não aparece.
        Produção começa depois do PIX.
      </p>
      <div className="mt-8">
        <CatalogFilters
          category={category}
          brand={brand ?? artisan}
          firearm={firearm}
          mission={mission}
          q={q}
        />
      </div>
      <p className="mt-6 text-xs uppercase tracking-widest text-mute">
        {list.length} {list.length === 1 ? "peça" : "peças"}
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
      {list.length === 0 && (
        <p className="mt-12 text-mist">
          Nenhum item nesse recorte. Solte um filtro ou{" "}
          <a href="/loadout" className="text-brass">
            monte o loadout
          </a>
          .
        </p>
      )}
    </div>
  );
}
