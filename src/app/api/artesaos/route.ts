import { NextResponse } from "next/server";
import { saveApplication } from "@/lib/applications";

export async function POST(req: Request) {
  const body = (await req.json()) as Record<string, string>;
  const name = String(body.name ?? "").trim();
  const city = String(body.city ?? "").trim();
  const instagram = String(body.instagram ?? "").trim();
  const whatsapp = String(body.whatsapp ?? "").trim();
  const specialty = String(body.specialty ?? "").trim();
  const note = String(body.note ?? "").trim();
  if (!name || !city || !whatsapp || !specialty) {
    return NextResponse.json(
      { error: "Preencha nome, cidade, WhatsApp e ofício." },
      { status: 400 },
    );
  }
  const row = await saveApplication({
    name,
    city,
    instagram,
    whatsapp,
    specialty,
    note,
  });
  return NextResponse.json({ id: row.id });
}
