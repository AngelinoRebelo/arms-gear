import Link from "next/link";
import { brands } from "@/data/brands";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Marcas" };

export default function MarcasPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs uppercase tracking-widest text-brass">Curadoria</p>
      <h1 className="mt-2 font-display text-4xl text-bone">Marcas</h1>
      <p className="mt-3 max-w-2xl text-mist">
        Não é dump de catálogo. Cada marca entra por um motivo: giro nacional,
        retenção duty, Kydex de elite ou calça que aceita gun belt.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {brands.map((b) => (
          <article key={b.slug} className="border border-line bg-panel p-6">
            <p className="text-xs uppercase tracking-widest text-mute">
              {b.origin} · {b.specialty}
            </p>
            <h2 className="mt-2 font-display text-2xl text-bone">{b.name}</h2>
            <p className="mt-3 text-sm leading-relaxed text-mist">{b.blurb}</p>
            <Link
              href={`/catalogo?brand=${b.slug}`}
              className="mt-5 inline-block text-xs uppercase tracking-widest text-brass"
            >
              Ver peças
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
