"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { ProductVisual } from "@/components/ProductVisual";
import { firearms } from "@/data/firearms";
import { findRecipe, missions } from "@/data/kits";
import type { Mission } from "@/data/types";
import { useCart } from "@/lib/cart";
import { brl, getProduct, maxLeadDays } from "@/lib/catalog";

function LoadoutInner() {
  const sp = useSearchParams();
  const initialMission = (sp.get("missao") as Mission) || "edc";
  const [firearmId, setFirearmId] = useState("taurus-g3c");
  const [mission, setMission] = useState<Mission>(
    missions.some((m) => m.id === initialMission) ? initialMission : "edc",
  );
  const { add } = useCart();
  const [done, setDone] = useState(false);

  const recipe = useMemo(
    () => findRecipe(firearmId, mission),
    [firearmId, mission],
  );

  const items = (recipe?.items ?? [])
    .map((i) => {
      const product = getProduct(i.slug);
      return product ? { ...i, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const total = items.reduce((s, i) => s + i.product.price, 0);
  const leadDays = maxLeadDays(items.map((i) => i.product.slug));
  const gun = firearms.find((f) => f.id === firearmId);
  const exact = recipe?.firearmId === firearmId;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs uppercase tracking-widest text-brass">Diferencial</p>
      <h1 className="mt-2 font-display text-4xl text-bone md:text-5xl">
        Montar loadout
      </h1>
      <p className="mt-3 max-w-2xl text-mist">
        Escolha a pistola e o uso. A ARMS devolve o kit da bancada certa —
        Kydex e cinto sob encomenda, sem estoque nosso.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <label className="block text-xs uppercase tracking-widest text-mute">
          Pistola
          <select
            className="mt-2 w-full border border-line bg-bg px-3 py-3 text-sm text-bone"
            value={firearmId}
            onChange={(e) => {
              setFirearmId(e.target.value);
              setDone(false);
            }}
          >
            {firearms.map((f) => (
              <option key={f.id} value={f.id}>
                {f.maker} {f.name}
              </option>
            ))}
          </select>
        </label>
        <fieldset>
          <legend className="text-xs uppercase tracking-widest text-mute">
            Missão
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {missions.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMission(m.id);
                  setDone(false);
                }}
                className={`border px-3 py-3 text-left text-sm ${
                  mission === m.id
                    ? "border-brass bg-panel text-bone"
                    : "border-line text-mist hover:border-brass/50"
                }`}
              >
                {m.title}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {recipe && (
        <section className="mt-12 border border-line bg-panel p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-mute">
                {gun?.maker} {gun?.name} · {missions.find((m) => m.id === mission)?.title}
                {!exact && " · receita mais próxima"}
              </p>
              <h2 className="mt-2 font-display text-3xl text-bone">
                {recipe.title}
              </h2>
              <p className="mt-2 text-mist">{recipe.pitch}</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-2xl text-brass">{brl(total)}</p>
              <p className="text-xs uppercase tracking-widest text-mute">
                kit sob encomenda · {leadDays} dias
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-3">
            {items.map((item) => (
              <Link
                key={item.slug}
                href={`/produto/${item.product.slug}`}
                className="flex gap-4 border border-line bg-bg hover:border-brass/50"
              >
                <ProductVisual product={item.product} className="h-24 w-28 shrink-0" />
                <div className="flex flex-1 items-center justify-between py-3 pr-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-mute">
                      {item.role}
                    </p>
                    <p className="font-display text-lg text-bone">
                      {item.product.name}
                    </p>
                    <p className="text-sm text-mist">{item.product.short}</p>
                  </div>
                  <p className="font-mono text-sm text-brass">
                    {brl(item.product.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="mt-8 w-full bg-brass px-4 py-3 text-xs font-semibold uppercase tracking-widest text-bg sm:w-auto"
            onClick={() => {
              for (const item of items) {
                const v = item.product.variants[0];
                if (v) add(item.product.slug, v.id, 1);
              }
              setDone(true);
            }}
          >
            {done ? "Kit no carrinho" : "Adicionar kit ao carrinho"}
          </button>
          {done && (
            <Link
              href="/carrinho"
              className="ml-0 mt-3 inline-block text-xs uppercase tracking-widest text-brass sm:ml-4"
            >
              Ir para o carrinho
            </Link>
          )}
        </section>
      )}
    </div>
  );
}

export default function LoadoutPage() {
  return (
    <Suspense fallback={<div className="px-4 py-12 text-mist">Carregando…</div>}>
      <LoadoutInner />
    </Suspense>
  );
}
