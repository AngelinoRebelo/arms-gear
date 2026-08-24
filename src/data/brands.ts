import type { Brand } from "./types";

export const brands: Brand[] = [
  {
    slug: "safariland",
    name: "Safariland",
    origin: "US",
    specialty: "Coldre duty e retenção ALS",
    blurb:
      "Padrão mundial de coldre ostensivo. O ALS trava sozinho no coldreamento e solta no saque natural — referência de PM e stand.",
  },
  {
    slug: "invictus",
    name: "Invictus",
    origin: "BR",
    specialty: "Linha completa nacional",
    blurb:
      "A marca que o CAC brasileiro já conhece. IWB para Taurus e Glock, Rigger Extreme, Bravery e meia de stand — giro e reposição rápidos.",
  },
  {
    slug: "belica",
    name: "Bélica",
    origin: "BR",
    specialty: "Duty mid-ride e speed",
    blurb:
      "Fábrica em Timbó (SC). Mid-ride, speed com red dot e cinto Raptor — o duty belt brasileiro que compete com importado.",
  },
  {
    slug: "warfare",
    name: "Warfare",
    origin: "BR",
    specialty: "Cinto MOLLE estruturado",
    blurb:
      "TSBB GEN1 com alma rígida, Cordura Defender e MOLLE contínuo. Plataforma de cinturão, não só um cinto.",
  },
  {
    slug: "maynards",
    name: "Maynards",
    origin: "BR",
    specialty: "Polímero duty clássico",
    blurb:
      "Paddle, perna, keepers e Striker velado. Entrada sólida para quem monta o primeiro cinturão ostensivo.",
  },
  {
    slug: "kydex-holsters",
    name: "Kydex Holsters 1616",
    origin: "BR",
    specialty: "Kydex USA sob medida",
    blurb:
      "Kydex 080 importado, clips T.Rex Arms e moldes para Glock com lanterna. O velado nacional de elite.",
  },
  {
    slug: "511",
    name: "5.11 Tactical",
    origin: "US",
    specialty: "Calça, cinto e meia de serviço",
    blurb:
      "Taclite Pro é a calça tática mais reconhecida do mundo. Passante largo, joelho reforçado e tecido que aguenta stand e rua.",
  },
  {
    slug: "kore",
    name: "Kore Essentials",
    origin: "US",
    specialty: "Gun belt com catraca",
    blurb:
      "Cinto de porte com microajuste. Sem furo, sem folga: o IWB para de imprimir quando o cinto é mole.",
  },
  {
    slug: "helikon",
    name: "Helikon-Tex",
    origin: "EU",
    specialty: "Calça outdoor e tiro",
    blurb:
      "OTP e UTP: corte europeu, bolso de rifle e tecido que transita do stand para o campo sem parecer fantasia.",
  },
  {
    slug: "br-force",
    name: "BR Force",
    origin: "BR",
    specialty: "Meia de combate",
    blurb:
      "Meia Batalha com reforço no calcanhar. Barata, gira rápido e resolve o dia de treino.",
  },
  {
    slug: "darn-tough",
    name: "Darn Tough",
    origin: "US",
    specialty: "Meia merino vitalícia",
    blurb:
      "Merino de Vermont com garantia vitalícia. Quem passa 8 h em pé no stand não volta para algodão.",
  },
  {
    slug: "vedder",
    name: "Vedder Holsters",
    origin: "US",
    specialty: "IWB ajustável LightTuck",
    blurb:
      "O IWB mais recomendado para quem ainda está achando a posição. Cant, ride height e retenção sem ferramenta.",
  },
];

export function getBrand(slug: string) {
  return brands.find((b) => b.slug === slug);
}
