import { products } from "@/data/products";
import type { Category, Mission, Product } from "@/data/types";

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function featuredProducts() {
  return products.filter((p) => p.featured);
}

export function byCategory(category: Category) {
  return products.filter((p) => p.category === category);
}

export function relatedProducts(product: Product, limit = 4) {
  return products
    .filter((p) => p.slug !== product.slug)
    .map((p) => {
      let score = 0;
      if (p.category === product.category) score += 2;
      if (p.brand === product.brand) score += 2;
      if (p.firearms.some((f) => product.firearms.includes(f))) score += 3;
      if (p.missions.some((m) => product.missions.includes(m))) score += 1;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}

export function filterProducts(opts: {
  category?: string;
  brand?: string;
  firearm?: string;
  mission?: string;
  q?: string;
}) {
  return products.filter((p) => {
    if (opts.category && p.category !== opts.category) return false;
    if (opts.brand && p.brand !== opts.brand) return false;
    if (opts.firearm && !p.firearms.includes(opts.firearm)) return false;
    if (opts.mission && !p.missions.includes(opts.mission as Mission))
      return false;
    if (opts.q) {
      const hay = `${p.name} ${p.short} ${p.brand}`.toLowerCase();
      if (!hay.includes(opts.q.toLowerCase())) return false;
    }
    return true;
  });
}

export function brl(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
