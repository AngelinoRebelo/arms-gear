import type { Metadata } from "next";

export const metadata: Metadata = { title: "Montar loadout" };

export default function LoadoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
