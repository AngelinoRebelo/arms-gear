import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { brands } from "@/data/brands";
import { missions } from "@/data/kits";
import { featuredProducts } from "@/lib/catalog";

export default function HomePage() {
  const featured = featuredProducts();

  return (
    <div>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-brass">
              Acessórios de arma e tiro
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[0.95] text-bone md:text-7xl">
              O setup certo
              <br />
              para a sua arma.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">
              Coldre, cinto, calça e meia não se compram separados. A ARMS
              monta o loadout pela pistola e pelo uso — EDC velado, stand, duty
              ou IPSC.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/loadout"
                className="bg-brass px-5 py-3 text-xs font-semibold uppercase tracking-widest text-bg"
              >
                Montar meu loadout
              </Link>
              <Link
                href="/catalogo"
                className="border border-line px-5 py-3 text-xs font-semibold uppercase tracking-widest text-bone hover:border-brass"
              >
                Ver catálogo
              </Link>
            </div>
          </div>
          <div className="border border-line bg-panel p-6">
            <p className="text-xs uppercase tracking-widest text-mute">
              Como funciona
            </p>
            <ol className="mt-6 space-y-5 text-sm text-mist">
              <li>
                <span className="font-mono text-brass">01</span>
                <span className="ml-3 text-bone">Escolha a pistola</span>
                <p className="mt-1 pl-8">
                  Taurus G2C/G3C, Glock 19, Beretta APX e outras plataformas
                  do CAC brasileiro.
                </p>
              </li>
              <li>
                <span className="font-mono text-brass">02</span>
                <span className="ml-3 text-bone">Diga o uso</span>
                <p className="mt-1 pl-8">
                  Velado o dia inteiro, treino no stand, cinturão duty ou
                  timer de IPSC.
                </p>
              </li>
              <li>
                <span className="font-mono text-brass">03</span>
                <span className="ml-3 text-bone">Saia com o sistema</span>
                <p className="mt-1 pl-8">
                  Coldre compatível, gun belt que não folga, calça com
                  passante certo e meia de stand.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-brass">
              Curadoria
            </p>
            <h2 className="mt-2 font-display text-3xl text-bone">
              Peças âncora
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="text-xs uppercase tracking-widest text-mist hover:text-bone"
          >
            Catálogo completo
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="font-display text-3xl text-bone">Quatro missões</h2>
          <p className="mt-2 max-w-xl text-mist">
            O mesmo coldre não serve para tudo. O montador parte do uso.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {missions.map((m) => (
              <Link
                key={m.id}
                href={`/loadout?missao=${m.id}`}
                className="border border-line bg-bg p-5 hover:border-brass/60"
              >
                <p className="font-display text-xl text-brass">{m.title}</p>
                <p className="mt-2 text-sm text-mist">{m.pitch}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl text-bone">Marcas no mix</h2>
        <p className="mt-2 max-w-xl text-mist">
          Nacional para giro. Importado para o teto. Nada de prateleira genérica.
        </p>
        <div className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {brands.slice(0, 8).map((b) => (
            <Link
              key={b.slug}
              href={`/catalogo?brand=${b.slug}`}
              className="bg-bg p-5 hover:bg-panel"
            >
              <p className="text-xs uppercase tracking-widest text-mute">
                {b.origin}
              </p>
              <p className="mt-2 font-display text-xl text-bone">{b.name}</p>
              <p className="mt-1 text-sm text-mist">{b.specialty}</p>
            </Link>
          ))}
        </div>
        <Link
          href="/marcas"
          className="mt-6 inline-block text-xs uppercase tracking-widest text-brass"
        >
          Ver o critério de cada marca
        </Link>
      </section>
    </div>
  );
}
