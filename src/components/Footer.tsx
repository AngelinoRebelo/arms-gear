import Link from "next/link";
import { AccessQr } from "./AccessQr";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-panel">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl text-brass">ARMS</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">
            Marketplace de bancadas. Você encomenda o Kydex; o artesão produz
            e envia. A ARMS não estoca peça — cobra curadoria.
          </p>
          <p className="mt-4 text-xs uppercase tracking-widest text-mute">
            Não vendemos arma nem munição
          </p>
        </div>
        <div className="text-sm text-mist">
          <p className="mb-3 text-xs uppercase tracking-widest text-bone">
            Loja
          </p>
          <Link href="/catalogo" className="block py-1 hover:text-bone">
            Encomendas
          </Link>
          <Link href="/loadout" className="block py-1 hover:text-bone">
            Montar loadout
          </Link>
          <Link href="/artesaos" className="block py-1 hover:text-bone">
            Artesãos
          </Link>
          <Link href="/para-artesaos" className="block py-1 hover:text-bone">
            Quero vender aqui
          </Link>
          <Link href="/acesso" className="block py-1 hover:text-bone">
            Acessar no celular
          </Link>
        </div>
        <AccessQr />
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-mute">
          <p>ARMS Gear · acessórios livres · Brasil</p>
          <Link href="/legal" className="hover:text-bone">
            Termos e aviso legal
          </Link>
        </div>
      </div>
    </footer>
  );
}
