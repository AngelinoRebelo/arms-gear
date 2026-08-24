"use client";

import { useState } from "react";
import { QrCode } from "@/components/QrCode";
import { brl } from "@/lib/catalog";
import type { Order } from "@/lib/order-types";

export function PixPanel({ order }: { order: Order }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="mt-8 grid gap-8 md:grid-cols-[auto_1fr]">
      <div className="w-fit border border-line bg-bone p-3">
        <QrCode
          value={order.pixPayload}
          size={220}
          label={`QR code PIX do pedido ${order.id}`}
        />
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-mute">
          PIX copia e cola
        </p>
        <textarea
          readOnly
          value={order.pixPayload}
          className="mt-2 h-28 w-full border border-line bg-bg p-3 font-mono text-[11px] text-mist"
        />
        <button
          type="button"
          className="mt-3 border border-brass px-4 py-2 text-xs uppercase tracking-widest text-brass"
          onClick={async () => {
            await navigator.clipboard.writeText(order.pixPayload);
            setCopied(true);
          }}
        >
          {copied ? "Código copiado" : "Copiar código PIX"}
        </button>
        <p className="mt-6 font-mono text-2xl text-brass">{brl(order.total)}</p>
        <p className="mt-2 text-sm text-mist">
          Produção começa depois do PIX. O artesão envia direto para o seu
          endereço — a ARMS não segura estoque. Chave PIX de demonstração até
          o cadastro comercial.
        </p>
      </div>
    </div>
  );
}
