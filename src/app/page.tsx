import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { artisans } from "@/data/artisans";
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
              Marketplace de Kydex · sem estoque
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[0.95] text-bone md:text-7xl">
              Encomende na
              <br />
              bancada certa.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">
              A ARMS não compra peça. Liga você a artesãos de coldre e cinto.
              Você paga no PIX; a oficina produz no molde da sua pistola e
              envia. Comissão de curadoria — capital zero de estoque.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/loadout"
                className="bg-brass px-5 py-3 text-xs font-semibold uppercase tracking-widest text-bg"
              >
                Montar encomenda
              </Link>
              <Link
                href="/para-artesaos"
                className="border border-line px-5 py-3 text-xs font-semibold uppercase tracking-widest text-bone hover:border-brass"
              >
                Quero vender aqui
              </Link>
            </div>
          </div>
          <div className="border border-line bg-panel p-6">
            <p className="text-xs uppercase tracking-widest text-mute">
              Como funciona sem estoque
            </p>
            <ol className="mt-6 space-y-5 text-sm text-mist">
              <li>
                <span className="font-mono text-brass">01</span>
                <span className="ml-3 text-bone">Você encomenda</span>
                <p className="mt-1 pl-8">
                  Pistola + uso. O montador devolve o kit da bancada certa.
                </p>
              </li>
              <li>
                <span className="font-mono text-brass">02</span>
                <span className="ml-3 text-bone">PIX libera a produção</span>
                <p className="mt-1 pl-8">
                  Sem PIX, o Kydex não entra na prensa. Sem estoque parado.
                </p>
              </li>
              <li>
                <span className="font-mono text-brass">03</span>
                <span className="ml-3 text-bone">O artesão envia</span>
                <p className="mt-1 pl-8">
                  7 a 14 dias úteis. A ARMS fica com 14–16% de curadoria.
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
              Sob encomenda
            </p>
            <h2 className="mt-2 font-display text-3xl text-bone">
              Peças que saem do molde
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="text-xs uppercase tracking-widest text-mist hover:text-bone"
          >
            Ver encomendas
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
            O artesão muda com o uso. Velado, stand, duty ou IPSC.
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
        <h2 className="font-display text-3xl text-bone">Bancadas curadas</h2>
        <p className="mt-2 max-w-xl text-mist">
          Cinco bancadas de vitrine do modelo. Oficinas reais entram por
          candidatura — a ARMS não compra estoque.
        </p>
        <div className="mt-8 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-5">
          {artisans.map((a) => (
            <Link
              key={a.slug}
              href={`/artesaos/${a.slug}`}
              className="bg-bg p-5 hover:bg-panel"
            >
              <p className="text-xs uppercase tracking-widest text-mute">
                {a.city}/{a.state}
              </p>
              <p className="mt-2 font-display text-xl text-bone">{a.name}</p>
              <p className="mt-1 text-sm text-mist">{a.specialty}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
