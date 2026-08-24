import type { Product } from "@/data/types";

const HUE: Record<Product["category"], [string, string]> = {
  coldres: ["#1a1c1a", "#c4a35a"],
  cintos: ["#3a3224", "#d4b06a"],
  calcas: ["#2c3324", "#8a9a6a"],
  meias: ["#1e1e1e", "#9aa0a0"],
  acessorios: ["#242820", "#7a8f5c"],
};

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function ProductVisual({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const [bg, fg] = HUE[product.category];
  const n = hash(product.slug);
  const offset = (n % 40) - 20;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: bg }}
      aria-hidden
    >
      <svg viewBox="0 0 400 320" className="h-full w-full">
        <rect width="400" height="320" fill={bg} />
        <g opacity="0.18" stroke={fg} fill="none" strokeWidth="1">
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={i}
              x1="0"
              y1={20 + i * 40 + (offset % 12)}
              x2="400"
              y2={20 + i * 40 + (offset % 12)}
            />
          ))}
        </g>
        {product.category === "coldres" && (
          <g transform={`translate(${140 + (offset % 16)}, 70)`} fill={fg}>
            <path d="M40 12h48l18 28v128c0 22-18 40-40 44l-12 4-12-4c-22-4-40-22-40-44V40z" />
            <rect x="52" y="8" width="28" height="18" rx="2" />
            <path d="M28 48h80v10H28z" opacity="0.5" />
          </g>
        )}
        {product.category === "cintos" && (
          <g transform="translate(40, 130)" fill={fg}>
            <rect x="0" y="0" width="320" height="36" rx="4" />
            <rect x="268" y="-8" width="48" height="52" rx="4" fill={bg} stroke={fg} strokeWidth="4" />
            <rect x="20" y="10" width="16" height="16" opacity="0.4" />
            <rect x="48" y="10" width="16" height="16" opacity="0.4" />
            <rect x="76" y="10" width="16" height="16" opacity="0.4" />
          </g>
        )}
        {product.category === "calcas" && (
          <g transform="translate(130, 36)" fill={fg}>
            <path d="M28 8h84l12 20H16z" />
            <path d="M20 28h40v220H28c-8 0-14-8-12-16z" />
            <path d="M80 28h40l8 204c2 8-4 16-12 16H80z" />
            <rect x="28" y="48" width="24" height="36" opacity="0.35" />
            <rect x="88" y="48" width="24" height="36" opacity="0.35" />
          </g>
        )}
        {product.category === "meias" && (
          <g transform="translate(150, 40)" fill={fg}>
            <path d="M48 8h40v170c0 40-28 70-70 70H8c-6 0-8-8-4-12l44-52V8z" />
            <path d="M48 150h40v20H48z" opacity="0.4" />
          </g>
        )}
        {product.category === "acessorios" && (
          <g transform="translate(110, 80)" fill={fg}>
            <rect x="20" y="20" width="70" height="120" rx="8" />
            <rect x="110" y="20" width="70" height="120" rx="8" />
            <rect x="44" y="0" width="22" height="28" rx="3" />
            <rect x="134" y="0" width="22" height="28" rx="3" />
          </g>
        )}
        <text
          x="24"
          y="300"
          fill={fg}
          fontSize="11"
          fontFamily="ui-monospace, monospace"
          letterSpacing="2"
        >
          {product.brand.toUpperCase()}
        </text>
      </svg>
    </div>
  );
}
