import type { Firearm } from "./types";

export const firearms: Firearm[] = [
  { id: "taurus-g2c", maker: "Taurus", name: "G2C", popular: true },
  { id: "taurus-g3c", maker: "Taurus", name: "G3C", popular: true },
  { id: "taurus-g3", maker: "Taurus", name: "G3", popular: true },
  { id: "taurus-th9", maker: "Taurus", name: "TH9", popular: true },
  { id: "taurus-ts9", maker: "Taurus", name: "TS9 / Striker", popular: true },
  { id: "glock-17", maker: "Glock", name: "G17", popular: true },
  { id: "glock-19", maker: "Glock", name: "G19 / compacta", popular: true },
  { id: "glock-43", maker: "Glock", name: "G43 / subcompacta", popular: false },
  { id: "beretta-apx", maker: "Beretta", name: "APX", popular: true },
  { id: "imbel-md1", maker: "Imbel", name: "MD1 / 9 mm", popular: false },
  { id: "sig-p320", maker: "SIG Sauer", name: "P320", popular: false },
  { id: "cz-p10", maker: "CZ", name: "P-10", popular: false },
];

export function getFirearm(id: string) {
  return firearms.find((f) => f.id === id);
}

export const ALL_FIREARMS = firearms.map((f) => f.id);
