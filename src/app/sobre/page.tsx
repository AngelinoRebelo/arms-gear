import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sobre" };

export default function SobrePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs uppercase tracking-widest text-brass">ARMS Gear</p>
      <h1 className="mt-2 font-display text-4xl text-bone">
        Loja de sistema, não de prateleira.
      </h1>
      <div className="mt-8 space-y-5 text-mist leading-relaxed">
        <p>
          O mercado brasileiro de acessórios táticos já tem volume: Invictus,
          Bélica, Warfare, Maynards, Caveiras, Montese. O que falta é alguém
          que recuse o SKU isolado e monte o loadout — coldre que casa com a
          pistola, cinto que não folga, calça com passante de 45 mm, meia que
          aguenta o stand.
        </p>
        <p>
          A ARMS vende só acessórios. Sem arma, sem munição, sem CR na porta
          de entrada. O público é CAC, atirador, duty e quem está montando o
          primeiro EDC legal.
        </p>
        <p>
          O mix mistura giro nacional (Invictus, Bélica, Warfare) com teto
          internacional (Safariland, Vedder, Kore, 5.11, Darn Tough, Helikon-Tex)
          e Kydex sob medida brasileiro (1616). Parcerias comerciais oficiais
          entram na operação; o catálogo da loja já está no recorte certo.
        </p>
        <p>
          O diferencial é o{" "}
          <Link href="/loadout" className="text-brass">
            montador de loadout
          </Link>
          . Quatro missões: EDC velado, stand, duty e IPSC.
        </p>
      </div>
    </div>
  );
}
