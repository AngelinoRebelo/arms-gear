import { NextResponse } from "next/server";
import { getArtisan } from "@/data/artisans";
import { getProduct } from "@/lib/catalog";
import { newOrderId, saveOrder, type OrderItem } from "@/lib/orders";
import { PIX_CITY, PIX_KEY, PIX_MERCHANT, buildPixPayload } from "@/lib/pix";

export async function POST(req: Request) {
  const body = (await req.json()) as {
    customer?: Record<string, string>;
    items?: { slug: string; variantId: string; qty: number }[];
  };
  const customer = body.customer;
  const items = body.items ?? [];
  if (!customer?.name || !customer.email || items.length === 0) {
    return NextResponse.json({ error: "Pedido incompleto." }, { status: 400 });
  }

  const priced: OrderItem[] = [];
  for (const item of items) {
    const product = getProduct(item.slug);
    if (!product) {
      return NextResponse.json({ error: "Item inválido." }, { status: 400 });
    }
    const variant = product.variants.find((v) => v.id === item.variantId);
    if (!variant) {
      return NextResponse.json({ error: "Variante inválida." }, { status: 400 });
    }
    const artisan = getArtisan(product.artisan);
    priced.push({
      slug: product.slug,
      name: product.name,
      variantId: variant.id,
      variantLabel: variant.label,
      qty: Math.max(1, Math.min(9, item.qty || 1)),
      price: product.price,
      artisan: product.artisan,
      leadDays: artisan?.leadDays ?? product.leadDays,
    });
  }

  const total = priced.reduce((s, i) => s + i.price * i.qty, 0);
  const leadDays = priced.reduce((m, i) => Math.max(m, i.leadDays), 0);
  const id = newOrderId();
  const pixPayload = buildPixPayload({
    key: PIX_KEY,
    merchant: PIX_MERCHANT,
    city: PIX_CITY,
    amount: total,
    txid: id.replace("-", ""),
  });

  await saveOrder({
    id,
    createdAt: new Date().toISOString(),
    status: "aguardando_pix",
    customer: {
      name: String(customer.name),
      email: String(customer.email),
      phone: String(customer.phone ?? ""),
      cep: String(customer.cep ?? ""),
      address: String(customer.address ?? ""),
      city: String(customer.city ?? ""),
      state: String(customer.state ?? ""),
    },
    items: priced,
    total,
    leadDays,
    pixPayload,
  });

  return NextResponse.json({ id });
}
