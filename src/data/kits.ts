import type { LoadoutRecipe, Mission } from "./types";

export const missions: { id: Mission; title: string; pitch: string }[] = [
  {
    id: "edc",
    title: "EDC velado",
    pitch: "IWB ou appendix + gun belt rígido. Tudo sob encomenda na pistola certa.",
  },
  {
    id: "range",
    title: "Stand / treino",
    pitch: "OWB ou mid-ride, inner, porta-mag. O artesão manda montado no prazo.",
  },
  {
    id: "duty",
    title: "Duty ostensivo",
    pitch: "Mid-ride + outer MOLLE + keepers. Sistema, não peça solta.",
  },
  {
    id: "ipsc",
    title: "IPSC / speed",
    pitch: "OWB de retenção + cinto rígido + mag pouch. Timer não perdoa folga.",
  },
];

export const recipes: LoadoutRecipe[] = [
  {
    id: "edc-g3c",
    mission: "edc",
    firearmId: "taurus-g3c",
    title: "EDC Taurus G3C",
    pitch: "A pistola mais comum do CAC. IWB Núcleo + gun belt Nativa.",
    items: [
      { role: "coldre", slug: "nucleo-iwb-taurus-compact" },
      { role: "cinto", slug: "correia-edc" },
    ],
  },
  {
    id: "edc-g2c",
    mission: "edc",
    firearmId: "taurus-g2c",
    title: "EDC Taurus G2C",
    pitch: "Mesmo molde compacto Taurus. Encomenda na bancada, não prateleira.",
    items: [
      { role: "coldre", slug: "nucleo-iwb-taurus-compact" },
      { role: "cinto", slug: "correia-edc" },
    ],
  },
  {
    id: "edc-g19",
    mission: "edc",
    firearmId: "glock-19",
    title: "EDC Glock 19",
    pitch: "IWB Núcleo + belt rígido. Velado que não imprime.",
    items: [
      { role: "coldre", slug: "nucleo-iwb-glock-compact" },
      { role: "cinto", slug: "correia-edc" },
    ],
  },
  {
    id: "edc-g19-elite",
    mission: "edc",
    firearmId: "glock-19",
    title: "Appendix G19",
    pitch: "Sidecar da Appendix Oficina. Quem já sabe a posição.",
    items: [
      { role: "coldre", slug: "appendix-sidecar-g19" },
      { role: "cinto", slug: "correia-edc" },
    ],
  },
  {
    id: "edc-apx",
    mission: "edc",
    firearmId: "beretta-apx",
    title: "EDC Beretta APX",
    pitch: "IWB sob medida para uma pistola órfã de coldre bom.",
    items: [
      { role: "coldre", slug: "nucleo-iwb-apx" },
      { role: "cinto", slug: "correia-edc" },
    ],
  },
  {
    id: "edc-g3c-app",
    mission: "edc",
    firearmId: "taurus-g3c",
    title: "Appendix G3C",
    pitch: "Sidecar nacional na plataforma que o Brasil porta.",
    items: [
      { role: "coldre", slug: "appendix-sidecar-g3c" },
      { role: "cinto", slug: "correia-edc" },
    ],
  },
  {
    id: "range-g17",
    mission: "range",
    firearmId: "glock-17",
    title: "Stand Glock 17",
    pitch: "OWB ALS + inner. Treino que transfere.",
    items: [
      { role: "coldre", slug: "bancada-owb-als-glock" },
      { role: "cinto", slug: "correia-inner" },
      { role: "extra", slug: "porta-mag-duplo" },
    ],
  },
  {
    id: "range-th9",
    mission: "range",
    firearmId: "taurus-th9",
    title: "Stand Taurus TH9",
    pitch: "Mid-ride + inner + mag. Stand brasileiro de verdade.",
    items: [
      { role: "coldre", slug: "bancada-midride-th9" },
      { role: "cinto", slug: "correia-inner" },
      { role: "extra", slug: "porta-mag-duplo" },
    ],
  },
  {
    id: "duty-g17",
    mission: "duty",
    firearmId: "glock-17",
    title: "Duty Glock 17",
    pitch: "Mid-ride + outer MOLLE + keepers. Cinturão que não gira.",
    items: [
      { role: "coldre", slug: "bancada-midride-glock" },
      { role: "cinto", slug: "correia-duty" },
      { role: "extra", slug: "keeper-pack" },
    ],
  },
  {
    id: "duty-th9",
    mission: "duty",
    firearmId: "taurus-th9",
    title: "Duty Taurus TH9",
    pitch: "Mesma plataforma duty, pistola nacional.",
    items: [
      { role: "coldre", slug: "bancada-midride-th9" },
      { role: "cinto", slug: "correia-duty" },
      { role: "extra", slug: "keeper-pack" },
    ],
  },
  {
    id: "ipsc-g19",
    mission: "ipsc",
    firearmId: "glock-19",
    title: "IPSC Glock 19",
    pitch: "ALS + duty belt + mag. Timer não perdoa folga.",
    items: [
      { role: "coldre", slug: "bancada-owb-als-glock" },
      { role: "cinto", slug: "correia-duty" },
      { role: "extra", slug: "porta-mag-duplo" },
    ],
  },
  {
    id: "range-apx",
    mission: "range",
    firearmId: "beretta-apx",
    title: "Stand Beretta APX",
    pitch: "IWB rígido no stand curto + gun belt. Começa honesto.",
    items: [
      { role: "coldre", slug: "nucleo-iwb-apx" },
      { role: "cinto", slug: "correia-edc" },
      { role: "extra", slug: "porta-mag-duplo" },
    ],
  },
  {
    id: "edc-g17",
    mission: "edc",
    firearmId: "glock-17",
    title: "EDC Glock 17",
    pitch: "Full-size velado exige cinto de verdade. IWB Núcleo + EDC belt.",
    items: [
      { role: "coldre", slug: "nucleo-iwb-glock-compact" },
      { role: "cinto", slug: "correia-edc" },
    ],
  },
];

export function findRecipe(firearmId: string, mission: Mission) {
  return (
    recipes.find((r) => r.firearmId === firearmId && r.mission === mission) ??
    recipes.find((r) => r.mission === mission)
  );
}
