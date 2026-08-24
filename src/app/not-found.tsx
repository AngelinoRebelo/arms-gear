import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-xs uppercase tracking-widest text-brass">404</p>
      <h1 className="mt-2 font-display text-4xl text-bone">Peça não encontrada</h1>
      <p className="mt-3 text-mist">Esse SKU saiu de linha ou o endereço errou.</p>
      <Link
        href="/catalogo"
        className="mt-8 inline-block border border-brass px-5 py-3 text-xs uppercase tracking-widest text-brass"
      >
        Voltar ao catálogo
      </Link>
    </div>
  );
}
