import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { artisans, getArtisan } from "@/data/artisans";
import { byArtisan } from "@/lib/catalog";
import type { Metadata } from "next";

export function generateStaticParams() {
  return artisans.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/artesaos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: getArtisan(slug)?.name ?? "Artesão" };
}

export default async function ArtesaoPage({
  params,
}: PageProps<"/artesaos/[slug]">) {
  const { slug } = await params;
  const artisan = getArtisan(slug);
  if (!artisan) notFound();
  const list = byArtisan(slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs uppercase tracking-widest text-brass">
        {artisan.city}/{artisan.state} · {artisan.instagram}
      </p>
      <h1 className="mt-2 font-display text-4xl text-bone">{artisan.name}</h1>
      <p className="mt-2 text-brass">{artisan.specialty}</p>
      <p className="mt-4 max-w-2xl text-mist">{artisan.blurb}</p>
      <p className="mt-3 text-xs uppercase tracking-widest text-mute">
        Prazo {artisan.leadDays} dias úteis · comissão ARMS{" "}
        {Math.round(artisan.commissionPct * 100)}%
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  );
}
