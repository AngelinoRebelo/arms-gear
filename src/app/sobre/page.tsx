import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sobre" };

export default function SobrePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs uppercase tracking-widest text-brass">ARMS</p>
      <h1 className="mt-2 font-display text-4xl text-bone">
        Curadoria de bancada, não de estoque.
      </h1>
      <div className="mt-8 space-y-5 leading-relaxed text-mist">
        <p>
          Sem capital para prateleira, a ARMS começa como marketplace de
          artesãos: Kydex, cinto e porta-mag sob encomenda. O cliente escolhe
          a pistola; a oficina produz; nós ficamos com a comissão.
        </p>
        <p>
          Não vendemos arma nem munição. Não competimos no preço da Invictus.
          O diferencial é o{" "}
          <Link href="/loadout" className="text-brass">
            montador de loadout
          </Link>{" "}
          e a curadoria de quem prensa o molde.
        </p>
        <p>
          Marcas de fábrica entram depois, quando houver CNPJ comprando no
          atacado. Agora o jogo é oficina + PIX + prazo.
        </p>
        <p>
          Tem bancada?{" "}
          <Link href="/para-artesaos" className="text-brass">
            Candidatar oficina
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
