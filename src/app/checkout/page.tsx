"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { brl, getProduct, maxLeadDays } from "@/lib/catalog";

export default function CheckoutPage() {
  const { lines, total, clear } = useCart();
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const leadDays = maxLeadDays(lines.map((l) => l.slug));

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12">
        <h1 className="font-display text-4xl text-bone">Checkout</h1>
        <p className="mt-4 text-mist">Carrinho vazio.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <h1 className="font-display text-4xl text-bone">Checkout PIX</h1>
      <p className="mt-2 text-mist">
        Total {brl(total)}. O artesão só entra na prensa depois do PIX —
        prazo de {leadDays} dias úteis a partir da confirmação. Sem estoque
        parado na ARMS.
      </p>
      <form
        className="mt-8 space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          setPending(true);
          setError("");
          const fd = new FormData(e.currentTarget);
          const items = lines.map((l) => {
            const p = getProduct(l.slug);
            const v = p?.variants.find((x) => x.id === l.variantId);
            return {
              slug: l.slug,
              name: p?.name ?? l.slug,
              variantId: l.variantId,
              variantLabel: v?.label ?? "",
              qty: l.qty,
              price: p?.price ?? 0,
            };
          });
          const res = await fetch("/api/checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              customer: {
                name: fd.get("name"),
                email: fd.get("email"),
                phone: fd.get("phone"),
                cep: fd.get("cep"),
                address: fd.get("address"),
                city: fd.get("city"),
                state: fd.get("state"),
              },
              items,
            }),
          });
          const data = (await res.json()) as { id?: string; error?: string };
          setPending(false);
          if (!res.ok || !data.id) {
            setError(data.error ?? "Não foi possível criar o pedido.");
            return;
          }
          clear();
          router.push(`/pedido/${data.id}`);
        }}
      >
        {(
          [
            ["name", "Nome", "text"],
            ["email", "E-mail", "email"],
            ["phone", "WhatsApp", "tel"],
            ["cep", "CEP", "text"],
            ["address", "Endereço", "text"],
            ["city", "Cidade", "text"],
            ["state", "UF", "text"],
          ] as const
        ).map(([name, label, type]) => (
          <label key={name} className="block text-xs uppercase tracking-widest text-mute">
            {label}
            <input
              required
              name={name}
              type={type}
              maxLength={name === "state" ? 2 : 80}
              className="mt-2 w-full border border-line bg-bg px-3 py-2 text-sm text-bone"
            />
          </label>
        ))}
        {error && <p className="text-sm text-brass">{error}</p>}
        <button
          type="submit"
          disabled={pending}
          className="w-full bg-brass px-4 py-3 text-xs font-semibold uppercase tracking-widest text-bg disabled:opacity-50"
        >
          {pending ? "Gerando PIX…" : "Gerar PIX"}
        </button>
      </form>
    </div>
  );
}
