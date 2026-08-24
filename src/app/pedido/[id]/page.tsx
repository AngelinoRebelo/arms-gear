import { notFound } from "next/navigation";
import { PixPanel } from "@/components/PixPanel";
import { getArtisan } from "@/data/artisans";
import { getOrder } from "@/lib/orders";
import { brl } from "@/lib/catalog";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/pedido/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: `Pedido ${id}` };
}

export default async function PedidoPage({ params }: PageProps<"/pedido/[id]">) {
  const { id } = await params;
  const order = await getOrder(id);
  if (!order) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-xs uppercase tracking-widest text-brass">Pedido</p>
      <h1 className="mt-2 font-display text-4xl text-bone">{order.id}</h1>
      <p className="mt-2 text-mist">
        {order.customer.name} · {order.customer.email} · aguardando PIX
      </p>
      <p className="mt-2 text-sm text-brass">
        Produção após o PIX · até {order.leadDays} dias úteis
      </p>
      <ul className="mt-8 space-y-2 text-sm text-mist">
        {order.items.map((item) => (
          <li key={`${item.slug}-${item.variantId}`} className="flex justify-between border-b border-line py-2">
            <span>
              {item.name} · {item.variantLabel} × {item.qty}
              <span className="mt-1 block text-xs uppercase tracking-widest text-mute">
                {getArtisan(item.artisan)?.name ?? item.artisan} · {item.leadDays}{" "}
                dias
              </span>
            </span>
            <span className="font-mono text-brass">{brl(item.price * item.qty)}</span>
          </li>
        ))}
      </ul>
      <PixPanel order={order} />
    </div>
  );
}
