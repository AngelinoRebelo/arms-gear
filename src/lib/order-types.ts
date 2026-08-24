export type OrderItem = {
  slug: string;
  name: string;
  variantId: string;
  variantLabel: string;
  qty: number;
  price: number;
};

export type Order = {
  id: string;
  createdAt: string;
  status: "aguardando_pix" | "pago" | "cancelado";
  customer: {
    name: string;
    email: string;
    phone: string;
    cep: string;
    address: string;
    city: string;
    state: string;
  };
  items: OrderItem[];
  total: number;
  pixPayload: string;
};
