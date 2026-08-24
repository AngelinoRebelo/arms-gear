import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { Order } from "./order-types";

export type { Order, OrderItem } from "./order-types";

const FILE = path.join(process.cwd(), "data", "orders.json");

async function readAll(): Promise<Order[]> {
  try {
    const raw = await readFile(FILE, "utf8");
    return JSON.parse(raw) as Order[];
  } catch {
    return [];
  }
}

async function writeAll(orders: Order[]) {
  await mkdir(path.dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify(orders, null, 2), "utf8");
}

export async function saveOrder(order: Order) {
  const all = await readAll();
  all.unshift(order);
  await writeAll(all);
  return order;
}

export async function getOrder(id: string) {
  const all = await readAll();
  return all.find((o) => o.id === id);
}

export function newOrderId() {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `ARM-${n}`;
}
