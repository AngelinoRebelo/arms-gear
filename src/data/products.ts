import { ALL_FIREARMS } from "./firearms";
import type { Product, Variant } from "./types";

const taurusCompact = ["taurus-g2c", "taurus-g3c"];
const glockCompact = ["glock-19"];
const glockFull = ["glock-17", "glock-19"];
const taurusDuty = ["taurus-th9", "taurus-g3", "taurus-ts9"];

function colors(skuBase: string, labels: string[]): Variant[] {
  return labels.map((label, i) => ({
    id: `${skuBase}-${label.toLowerCase()}`,
    label,
    sku: `${skuBase}-${i + 1}`,
    stock: 99,
    attributes: { cor: label },
  }));
}

function hands(skuBase: string, colorList: string[]): Variant[] {
  const sides = ["Destro", "Canhoto"];
  const out: Variant[] = [];
  for (const side of sides) {
    for (const cor of colorList) {
      out.push({
        id: `${skuBase}-${side[0]}-${cor.slice(0, 3)}`.toLowerCase(),
        label: `${side} · ${cor}`,
        sku: `${skuBase}-${side[0]}-${cor.slice(0, 2).toUpperCase()}`,
        stock: 99,
        attributes: { lado: side, cor },
      });
    }
  }
  return out;
}

function sizes(skuBase: string, labels: string[]): Variant[] {
  return labels.map((label, i) => ({
    id: `${skuBase}-${label.toLowerCase().replace(/\s+/g, "")}`,
    label,
    sku: `${skuBase}-${i + 1}`,
    stock: 99,
    attributes: { tamanho: label },
  }));
}

export const products: Product[] = [
  {
    slug: "nucleo-iwb-taurus-compact",
    name: "IWB Kydex Taurus compacta",
    artisan: "nucleo-kydex",
    brand: "nucleo-kydex",
    category: "coldres",
    price: 289,
    short: "Moldado na G2C/G3C. O velado que o CAC mais precisa — sob encomenda.",
    description:
      "Coldre interno em Kydex 080, prensado no molde da compacta Taurus. Clipe de aço, retenção por parafuso, cobertura do gatilho. Produção na bancada do Núcleo, em Palhoça. Não sai de estoque: sai do molde da sua arma.",
    features: [
      "G2C e G3C (inclusive TORO)",
      "Kydex 080, clipe de aço",
      "Destro e canhoto",
      "12 dias úteis após o PIX",
    ],
    carry: "iwb",
    firearms: taurusCompact,
    missions: ["edc"],
    featured: true,
    origin: "BR",
    leadDays: 12,
    variants: hands("NK-IWB-TC", ["Preto", "Carbon"]),
  },
  {
    slug: "nucleo-iwb-glock-compact",
    name: "IWB Kydex Glock compacta",
    artisan: "nucleo-kydex",
    brand: "nucleo-kydex",
    category: "coldres",
    price: 309,
    short: "G19 e irmãs. Fit de oficina, não de polímero genérico.",
    description:
      "Mesma bancada do Núcleo, molde Glock compacta (G19, G23, G45). Perfil baixo para appendix ou 3–4 horas. Cada peça é numerada na ordem de produção.",
    features: [
      "G19 / G23 / G45",
      "Cant discreto",
      "Retenção ajustável",
      "12 dias úteis",
    ],
    carry: "iwb",
    firearms: glockCompact,
    missions: ["edc"],
    featured: true,
    origin: "BR",
    leadDays: 12,
    variants: hands("NK-IWB-GC", ["Preto"]),
  },
  {
    slug: "nucleo-iwb-apx",
    name: "IWB Kydex Beretta APX",
    artisan: "nucleo-kydex",
    brand: "nucleo-kydex",
    category: "coldres",
    price: 299,
    short: "APX tem pouca opção boa no Brasil. Esta é sob medida.",
    description:
      "Molde APX em Kydex. Quem porta a plataforma italiana quase só acha polímero frouxo. O Núcleo faz o IWB que falta.",
    features: ["Moldado APX", "Clipe de aço", "Destro e canhoto", "12 dias úteis"],
    carry: "iwb",
    firearms: ["beretta-apx"],
    missions: ["edc", "range"],
    origin: "BR",
    leadDays: 12,
    variants: hands("NK-IWB-APX", ["Preto"]),
  },
  {
    slug: "appendix-sidecar-g19",
    name: "AIWB sidecar Glock 19",
    artisan: "appendix-oficina",
    brand: "appendix-oficina",
    category: "coldres",
    price: 449,
    short: "Pistola + mag na frente. Claw que some o cabo.",
    description:
      "Sidecar da Appendix Oficina: coldre e porta-mag no mesmo conjunto, concealment claw, ride height de appendix. G19. Quem já decidiu a posição e quer o kit certo.",
    features: [
      "Sidecar + claw",
      "G19",
      "Porta-mag integrado",
      "14 dias úteis",
    ],
    carry: "aiwb",
    firearms: glockCompact,
    missions: ["edc"],
    featured: true,
    origin: "BR",
    leadDays: 14,
    variants: hands("AO-SC-G19", ["Preto", "FDE"]),
  },
  {
    slug: "appendix-sidecar-g3c",
    name: "AIWB sidecar Taurus G3C",
    artisan: "appendix-oficina",
    brand: "appendix-oficina",
    category: "coldres",
    price: 429,
    short: "Appendix na pistola que o Brasil realmente porta.",
    description:
      "Sidecar moldado na G3C. Mesma geometria da linha G19, plataforma nacional. Encomenda, não prateleira.",
    features: ["Sidecar G3C", "Claw de concealment", "Destro/canhoto", "14 dias úteis"],
    carry: "aiwb",
    firearms: ["taurus-g3c"],
    missions: ["edc"],
    origin: "BR",
    leadDays: 14,
    variants: hands("AO-SC-G3C", ["Preto"]),
  },
  {
    slug: "bancada-midride-glock",
    name: "Mid-ride Glock",
    artisan: "bancada-ostensivo",
    brand: "bancada-ostensivo",
    category: "coldres",
    price: 389,
    short: "Stand e duty. Senta no banco. Proteção de red dot sob consulta.",
    description:
      "Mid-ride da Bancada Ostensivo para Glock full e compacta. Altura de colete, ângulo de saque de stand. Produção sob ordem.",
    features: ["Mid-ride G17/G19", "Opção red dot", "Destro/canhoto", "10 dias úteis"],
    carry: "duty",
    firearms: glockFull,
    missions: ["duty", "range"],
    featured: true,
    origin: "BR",
    leadDays: 10,
    variants: hands("BO-MR-GL", ["Preto", "Coyote"]),
  },
  {
    slug: "bancada-midride-th9",
    name: "Mid-ride Taurus TH9 / TS9",
    artisan: "bancada-ostensivo",
    brand: "bancada-ostensivo",
    category: "coldres",
    price: 379,
    short: "Duty na plataforma Taurus full-size.",
    description:
      "Mesma geometria mid-ride, molde TH9/TS9/G3. O stand brasileiro de volume.",
    features: ["TH9 / TS9 / G3", "Mid-ride", "Coyote ou preto", "10 dias úteis"],
    carry: "duty",
    firearms: taurusDuty,
    missions: ["duty", "range"],
    origin: "BR",
    leadDays: 10,
    variants: hands("BO-MR-TH", ["Preto", "Coyote"]),
  },
  {
    slug: "bancada-owb-als-glock",
    name: "OWB retenção ALS Glock",
    artisan: "bancada-ostensivo",
    brand: "bancada-ostensivo",
    category: "coldres",
    price: 459,
    short: "Trava no coldreamento, solta no saque. Stand que transfere para a rua.",
    description:
      "OWB com retenção automática inspirada em ALS: a pistola trava ao entrar e solta no movimento do polegar. Bancada em Timbó, não importado.",
    features: ["Retenção automática", "G17/G19", "Paddle ou passador", "12 dias úteis"],
    carry: "owb",
    firearms: glockFull,
    missions: ["range", "duty", "ipsc"],
    featured: true,
    origin: "BR",
    leadDays: 12,
    variants: hands("BO-ALS-GL", ["Preto"]),
  },
  {
    slug: "correia-edc",
    name: "Gun belt EDC",
    artisan: "correia-nativa",
    brand: "correia-nativa",
    category: "cintos",
    price: 259,
    short: "Alma rígida. Sem este cinto o IWB imprime.",
    description:
      "Cinto de porte da Correia Nativa. 45 mm, fivela discreta, alma que não dobra com G19 + mag. Sob medida de cintura.",
    features: ["45 mm", "Alma rígida", "Fivela discreta", "8 dias úteis"],
    carry: "na",
    firearms: ALL_FIREARMS,
    missions: ["edc", "range"],
    beltWidthMm: 45,
    featured: true,
    origin: "BR",
    leadDays: 8,
    variants: sizes("CN-EDC", ["Até 96 cm", "Até 112 cm", "Até 128 cm"]),
  },
  {
    slug: "correia-inner",
    name: "Inner belt",
    artisan: "correia-nativa",
    brand: "correia-nativa",
    category: "cintos",
    price: 119,
    short: "O cinto de dentro. Sem ele o outer gira.",
    description:
      "Inner com velcro para casar com outer duty. Produção curta, sob encomenda de cintura.",
    features: ["Loop/hook", "Fino", "Casa com o duty belt", "7 dias úteis"],
    carry: "na",
    firearms: ALL_FIREARMS,
    missions: ["duty", "range", "ipsc"],
    beltWidthMm: 38,
    origin: "BR",
    leadDays: 7,
    variants: sizes("CN-INN", ["P", "M", "G", "GG"]),
  },
  {
    slug: "correia-duty",
    name: "Outer duty MOLLE",
    artisan: "correia-nativa",
    brand: "correia-nativa",
    category: "cintos",
    price: 419,
    short: "Plataforma, não cinto. Alma + MOLLE + inner.",
    description:
      "Outer rígido com MOLLE e face de velcro. Pensado para mid-ride + porta-mag + keepers. A Correia Nativa monta sob pedido.",
    features: ["MOLLE", "Alma rígida", "Casal com inner", "10 dias úteis"],
    carry: "na",
    firearms: ALL_FIREARMS,
    missions: ["duty", "range", "ipsc"],
    beltWidthMm: 50,
    featured: true,
    origin: "BR",
    leadDays: 10,
    variants: colors("CN-DUT", ["Preto", "Coyote"]),
  },
  {
    slug: "porta-mag-duplo",
    name: "Porta-carregador duplo",
    artisan: "porta-carga",
    brand: "porta-carga",
    category: "acessorios",
    price: 169,
    short: "Dois magazines no cinto. Recarga não é acessório.",
    description:
      "Duplo para pistola, retenção ajustável, passador de 45 mm. Porta Carga, Blumenau. Encomenda.",
    features: ["Duplo pistola", "Retenção ajustável", "45 mm", "7 dias úteis"],
    carry: "na",
    firearms: [...glockFull, ...taurusDuty, ...taurusCompact, "beretta-apx"],
    missions: ["duty", "range", "ipsc"],
    origin: "BR",
    leadDays: 7,
    variants: colors("PC-MAG", ["Preto", "Coyote"]),
  },
  {
    slug: "keeper-pack",
    name: "Kit 4 keepers",
    artisan: "porta-carga",
    brand: "porta-carga",
    category: "acessorios",
    price: 89,
    short: "Quatro keepers. O outer para de dançar.",
    description:
      "Pacote de quatro keepers de polímero, padrão 45–50 mm. Sem eles o cinturão duty é fantasia.",
    features: ["4 unidades", "45–50 mm", "Polímero de impacto", "7 dias úteis"],
    carry: "na",
    firearms: ALL_FIREARMS,
    missions: ["duty", "range"],
    origin: "BR",
    leadDays: 7,
    variants: colors("PC-KP", ["Preto"]),
  },
];

export const CATEGORY_LABEL: Record<Product["category"], string> = {
  coldres: "Coldres",
  cintos: "Cintos",
  calcas: "Calças",
  meias: "Meias",
  acessorios: "Acessórios",
};

export const MISSION_LABEL: Record<Product["missions"][number], string> = {
  edc: "EDC velado",
  range: "Stand / treino",
  duty: "Duty ostensivo",
  ipsc: "IPSC / speed",
};

export const CARRY_LABEL: Record<Product["carry"], string> = {
  iwb: "IWB velado",
  owb: "OWB externo",
  aiwb: "Appendix",
  duty: "Duty / mid-ride",
  speed: "Speed",
  na: "—",
};
