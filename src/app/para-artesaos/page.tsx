"use client";

import { useState } from "react";

export default function ParaArtesaosPage() {
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <p className="text-xs uppercase tracking-widest text-brass">Bancada</p>
      <h1 className="mt-2 font-display text-4xl text-bone">
        Venda na ARMS sem estoque nosso
      </h1>
      <p className="mt-4 text-mist">
        Você produz sob encomenda. Nós trazemos o cliente pela pistola e pelo
        loadout. Comissão 14–16%. Sem taxa de vitrine. Sem comprar espaço.
      </p>
      <ul className="mt-6 space-y-2 text-sm text-mist">
        <li>Kydex, cinto rígido, porta-mag, keeper.</li>
        <li>Você envia. Nós não armazenamos.</li>
        <li>PIX do cliente cai; você produz; depois recebe o líquido.</li>
      </ul>
      <form
        className="mt-10 space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const res = await fetch("/api/artesaos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: fd.get("name"),
              city: fd.get("city"),
              instagram: fd.get("instagram"),
              whatsapp: fd.get("whatsapp"),
              specialty: fd.get("specialty"),
              note: fd.get("note"),
            }),
          });
          const data = (await res.json()) as { id?: string; error?: string };
          if (!res.ok) {
            setStatus("err");
            setMessage(data.error ?? "Não enviou.");
            return;
          }
          setStatus("ok");
          setMessage(`Candidatura ${data.id}. Entramos em contato no WhatsApp.`);
          e.currentTarget.reset();
        }}
      >
        {(
          [
            ["name", "Nome da oficina", "text"],
            ["city", "Cidade / UF", "text"],
            ["instagram", "Instagram", "text"],
            ["whatsapp", "WhatsApp", "tel"],
            ["specialty", "Ofício (IWB, duty, cinto…)", "text"],
          ] as const
        ).map(([name, label, type]) => (
          <label key={name} className="block text-xs uppercase tracking-widest text-mute">
            {label}
            <input
              required={name !== "instagram"}
              name={name}
              type={type}
              className="mt-2 w-full border border-line bg-bg px-3 py-2 text-sm text-bone"
            />
          </label>
        ))}
        <label className="block text-xs uppercase tracking-widest text-mute">
          Como você trabalha
          <textarea
            name="note"
            rows={4}
            className="mt-2 w-full border border-line bg-bg px-3 py-2 text-sm text-bone"
          />
        </label>
        {status !== "idle" && (
          <p className="text-sm text-brass">{message}</p>
        )}
        <button
          type="submit"
          className="w-full bg-brass px-4 py-3 text-xs font-semibold uppercase tracking-widest text-bg"
        >
          Enviar candidatura
        </button>
      </form>
    </div>
  );
}
