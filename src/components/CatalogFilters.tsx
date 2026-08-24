"use client";

import { useRouter } from "next/navigation";
import { artisans } from "@/data/artisans";
import { firearms } from "@/data/firearms";
import { CATEGORY_LABEL, MISSION_LABEL, products } from "@/data/products";
import { missions } from "@/data/kits";

const CATEGORIES = (
  Object.keys(CATEGORY_LABEL) as Array<keyof typeof CATEGORY_LABEL>
).filter((c) => products.some((p) => p.category === c));

export function CatalogFilters({
  category,
  brand,
  firearm,
  mission,
  q,
}: {
  category?: string;
  brand?: string;
  firearm?: string;
  mission?: string;
  q?: string;
}) {
  const router = useRouter();

  function push(next: Record<string, string | undefined>) {
    const params = new URLSearchParams();
    const merged = { category, brand, firearm, mission, q, ...next };
    for (const [k, v] of Object.entries(merged)) {
      if (v) params.set(k, v);
    }
    const qs = params.toString();
    router.push(qs ? `/catalogo?${qs}` : "/catalogo");
  }

  const selectClass =
    "border border-line bg-bg px-2 py-2 text-sm text-bone min-w-0";

  return (
    <form
      className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        push({ q: String(fd.get("q") || "") || undefined });
      }}
    >
      <select
        className={selectClass}
        value={category ?? ""}
        onChange={(e) => push({ category: e.target.value || undefined })}
        aria-label="Categoria"
      >
        <option value="">Todas as categorias</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {CATEGORY_LABEL[c]}
          </option>
        ))}
      </select>
      <select
        className={selectClass}
        value={brand ?? ""}
        onChange={(e) => push({ brand: e.target.value || undefined })}
        aria-label="Artesão"
      >
        <option value="">Todas as bancadas</option>
        {artisans.map((a) => (
          <option key={a.slug} value={a.slug}>
            {a.name}
          </option>
        ))}
      </select>
      <select
        className={selectClass}
        value={firearm ?? ""}
        onChange={(e) => push({ firearm: e.target.value || undefined })}
        aria-label="Arma"
      >
        <option value="">Qualquer pistola</option>
        {firearms.map((f) => (
          <option key={f.id} value={f.id}>
            {f.maker} {f.name}
          </option>
        ))}
      </select>
      <select
        className={selectClass}
        value={mission ?? ""}
        onChange={(e) => push({ mission: e.target.value || undefined })}
        aria-label="Uso"
      >
        <option value="">Qualquer uso</option>
        {missions.map((m) => (
          <option key={m.id} value={m.id}>
            {MISSION_LABEL[m.id]}
          </option>
        ))}
      </select>
      <input
        name="q"
        defaultValue={q}
        placeholder="Buscar"
        className={selectClass}
        aria-label="Buscar"
      />
    </form>
  );
}
