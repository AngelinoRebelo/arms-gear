"use client";

import { useEffect, useState } from "react";
import { QrCode } from "./QrCode";

export function AccessQr() {
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.origin);
  }, []);

  if (!url) return null;

  return (
    <div>
      <p className="mb-3 text-xs uppercase tracking-widest text-bone">
        Abrir no celular
      </p>
      <div className="w-fit border border-line bg-bone p-2">
        <QrCode value={url} size={132} label={`QR code de acesso à loja ${url}`} />
      </div>
      <p className="mt-2 max-w-[160px] break-all font-mono text-[10px] text-mist">
        {url}
      </p>
    </div>
  );
}
