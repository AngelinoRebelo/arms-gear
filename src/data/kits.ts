import type { LoadoutRecipe, Mission } from "./types";

export const missions: { id: Mission; title: string; pitch: string }[] = [
  {
    id: "edc",
    title: "EDC velado",
    pitch: "12 horas no corpo, zero printing. IWB + gun belt + calça com passante largo.",
  },
  {
    id: "range",
    title: "Stand / treino",
    pitch: "OWB ou mid-ride, inner/outer, porta-mag e meia que aguenta o timer.",
  },
  {
    id: "duty",
    title: "Duty ostensivo",
    pitch: "Mid-ride, cinturão MOLLE, keepers e calça que aceita o sistema.",
  },
  {
    id: "ipsc",
    title: "IPSC / speed",
    pitch: "Saque limpo, recarga no cinto, conjunto rígido que não dança no movimento.",
  },
];

export const recipes: LoadoutRecipe[] = [
  {
    id: "edc-g3c",
    mission: "edc",
    firearmId: "taurus-g3c",
    title: "EDC Taurus G3C",
    pitch: "A pistola mais comum do CAC. IWB Invictus + Grayman + Tropper.",
    items: [
      { role: "coldre", slug: "invictus-kydex-iwb-taurus-compact" },
      { role: "cinto", slug: "invictus-grayman" },
      { role: "calca", slug: "invictus-tropper-jeans" },
      { role: "meia", slug: "invictus-meia-essential" },
    ],
  },
  {
    id: "edc-g2c",
    mission: "edc",
    firearmId: "taurus-g2c",
    title: "EDC Taurus G2C",
    pitch: "Entrada honesta: velado Bélica + Grayman + meia de giro.",
    items: [
      { role: "coldre", slug: "belica-velado-g2c" },
      { role: "cinto", slug: "invictus-grayman" },
      { role: "calca", slug: "invictus-tropper-jeans" },
      { role: "meia", slug: "invictus-meia-essential" },
    ],
  },
  {
    id: "edc-g19",
    mission: "edc",
    firearmId: "glock-19",
    title: "EDC Glock 19",
    pitch: "LightTuck + Kore X4. O padrão mundial de velado, montado no Brasil.",
    items: [
      { role: "coldre", slug: "vedder-lighttuck-glock" },
      { role: "cinto", slug: "kore-x4-gun-belt" },
      { role: "calca", slug: "511-taclite-pro" },
      { role: "meia", slug: "darn-tough-tactical" },
    ],
  },
  {
    id: "edc-g19-elite",
    mission: "edc",
    firearmId: "glock-19",
    title: "EDC G19 + TLR-7",
    pitch: "Torsion 1616 com lanterna. Quem já sabe a posição e não aceita polímero.",
    items: [
      { role: "coldre", slug: "kydex-torsion-g19-tlr7" },
      { role: "cinto", slug: "kore-x4-gun-belt" },
      { role: "calca", slug: "invictus-tropper-jeans" },
      { role: "meia", slug: "darn-tough-tactical" },
    ],
  },
  {
    id: "edc-apx",
    mission: "edc",
    firearmId: "beretta-apx",
    title: "EDC Beretta APX",
    pitch: "Striker Maynards + Grayman. Plataforma italiana sem drama.",
    items: [
      { role: "coldre", slug: "maynards-striker-apx" },
      { role: "cinto", slug: "invictus-grayman" },
      { role: "calca", slug: "helikon-otp" },
      { role: "meia", slug: "invictus-meia-essential" },
    ],
  },
  {
    id: "range-g17",
    mission: "range",
    firearmId: "glock-17",
    title: "Stand Glock 17",
    pitch: "ALS Safariland + inner Invictus + Taclite. Treino que transfere para a rua.",
    items: [
      { role: "coldre", slug: "safariland-7378-als" },
      { role: "cinto", slug: "invictus-inner-belt" },
      { role: "calca", slug: "511-taclite-pro" },
      { role: "meia", slug: "511-level-i-sock" },
      { role: "extra", slug: "belica-vector-mag" },
    ],
  },
  {
    id: "range-th9",
    mission: "range",
    firearmId: "taurus-th9",
    title: "Stand Taurus TH9",
    pitch: "G5F mid-ride + Raptor. O stand brasileiro de verdade.",
    items: [
      { role: "coldre", slug: "belica-g5f-midride" },
      { role: "cinto", slug: "belica-raptor-modular" },
      { role: "calca", slug: "511-taclite-pro" },
      { role: "meia", slug: "br-force-meia-batalha" },
      { role: "extra", slug: "belica-vector-mag" },
    ],
  },
  {
    id: "duty-g17",
    mission: "duty",
    firearmId: "glock-17",
    title: "Duty Glock 17",
    pitch: "G5F + TSBB Warfare + keepers. Cinturão que não gira na corrida.",
    items: [
      { role: "coldre", slug: "belica-g5f-midride" },
      { role: "cinto", slug: "warfare-tsbb-gen1" },
      { role: "calca", slug: "511-taclite-pro" },
      { role: "meia", slug: "511-level-i-sock" },
      { role: "extra", slug: "maynards-keeper" },
    ],
  },
  {
    id: "duty-th9",
    mission: "duty",
    firearmId: "taurus-th9",
    title: "Duty Taurus TH9",
    pitch: "Mesma plataforma duty, pistola nacional. Bélica casa com Bélica.",
    items: [
      { role: "coldre", slug: "belica-g5f-midride" },
      { role: "cinto", slug: "belica-raptor-modular" },
      { role: "calca", slug: "invictus-bravery-feminina" },
      { role: "meia", slug: "br-force-meia-batalha" },
      { role: "extra", slug: "maynards-keeper" },
    ],
  },
  {
    id: "ipsc-g19",
    mission: "ipsc",
    firearmId: "glock-19",
    title: "IPSC Glock 19",
    pitch: "ALS + Raptor + Vector. Timer não perdoa cinturão mole.",
    items: [
      { role: "coldre", slug: "safariland-7378-als" },
      { role: "cinto", slug: "belica-raptor-modular" },
      { role: "calca", slug: "helikon-otp" },
      { role: "meia", slug: "darn-tough-tactical" },
      { role: "extra", slug: "belica-vector-mag" },
    ],
  },
  {
    id: "range-apx",
    mission: "range",
    firearmId: "beretta-apx",
    title: "Stand Beretta APX",
    pitch: "Paddle Maynards para treino rápido + Raptor II.",
    items: [
      { role: "coldre", slug: "maynards-force-police" },
      { role: "cinto", slug: "maynards-raptor-ii" },
      { role: "calca", slug: "helikon-otp" },
      { role: "meia", slug: "invictus-meia-essential" },
    ],
  },
  {
    id: "edc-g17",
    mission: "edc",
    firearmId: "glock-17",
    title: "EDC Glock 17",
    pitch: "Full-size velado exige cinto de verdade. LightTuck + Kore.",
    items: [
      { role: "coldre", slug: "vedder-lighttuck-glock" },
      { role: "cinto", slug: "kore-x4-gun-belt" },
      { role: "calca", slug: "511-taclite-pro" },
      { role: "meia", slug: "darn-tough-tactical" },
    ],
  },
];

export function findRecipe(firearmId: string, mission: Mission) {
  return (
    recipes.find((r) => r.firearmId === firearmId && r.mission === mission) ??
    recipes.find((r) => r.mission === mission)
  );
}
