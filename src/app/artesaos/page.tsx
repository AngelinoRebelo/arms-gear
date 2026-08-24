import Link from "next/link";
import { artisans } from "@/data/artisans";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Artesãos" };

export default function ArtesaosPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs uppercase tracking-widest text-brass">Bancadas</p>
      <h1 className="mt-2 font-display text-4xl text-bone">Artesãos</h1>
      <p className="mt-3 max-w-2xl text-mist">
        Oficinas curadas por ofício: IWB, appendix, duty, cinto ou porta-mag.
        As bancadas abaixo são vitrine do modelo — parcerias reais entram por
        candidatura. Sem estoque da ARMS.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {artisans.map((a) => (
          <article key={a.slug} className="border border-line bg-panel p-6">
            <p className="text-xs uppercase tracking-widest text-mute">
              {a.city}/{a.state} · {a.leadDays} dias
            </p>
            <h2 className="mt-2 font-display text-2xl text-bone">{a.name}</h2>
            <p className="mt-1 text-sm text-brass">{a.specialty}</p>
            <p className="mt-3 text-sm leading-relaxed text-mist">{a.blurb}</p>
            <Link
              href={`/artesaos/${a.slug}`}
              className="mt-5 inline-block text-xs uppercase tracking-widest text-brass"
            >
              Ver encomendas
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-10 text-sm text-mist">
        Tem bancada de Kydex?{" "}
        <Link href="/para-artesaos" className="text-brass">
          Candidatar oficina
        </Link>
        .
      </p>
    </div>
  );
}
