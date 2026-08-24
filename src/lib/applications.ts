import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export type ArtisanApplication = {
  id: string;
  createdAt: string;
  name: string;
  city: string;
  instagram: string;
  whatsapp: string;
  specialty: string;
  note: string;
};

const FILE = path.join(process.cwd(), "data", "applications.json");

async function readAll(): Promise<ArtisanApplication[]> {
  try {
    const raw = await readFile(FILE, "utf8");
    return JSON.parse(raw) as ArtisanApplication[];
  } catch {
    return [];
  }
}

export async function saveApplication(
  input: Omit<ArtisanApplication, "id" | "createdAt">,
) {
  const all = await readAll();
  const row: ArtisanApplication = {
    ...input,
    id: `APP-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
  };
  all.unshift(row);
  await mkdir(path.dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify(all, null, 2), "utf8");
  return row;
}
