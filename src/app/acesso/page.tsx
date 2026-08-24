"use client";

import { useEffect, useState } from "react";
import { QrCode } from "@/components/QrCode";

export default function AcessoPage() {
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.origin);
  }, []);

  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <p className="text-xs uppercase tracking-widest text-brass">Acesso</p>
      <h1 className="mt-2 font-display text-4xl text-bone">
        Abra a loja no celular
      </h1>
      <p className="mt-3 text-mist">
        Código da sessão e QR. Escaneie para entrar na mesma URL — sem
        FileLink, sem atalho invisível.
      </p>
      {url && (
        <div className="mt-10 flex flex-col items-center gap-6">
          <div className="border border-line bg-bone p-4">
            <QrCode
              value={url}
              size={240}
              label={`QR code de entrada na loja ${url}`}
            />
          </div>
          <p className="break-all font-mono text-sm text-brass">{url}</p>
          <p className="text-xs uppercase tracking-widest text-mute">
            Código textual da sessão
          </p>
        </div>
      )}
    </div>
  );
}
