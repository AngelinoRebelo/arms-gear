import type { Artisan } from "./types";

export const artisans: Artisan[] = [
  {
    slug: "nucleo-kydex",
    name: "Núcleo Kydex",
    city: "Palhoça",
    state: "SC",
    specialty: "IWB velado, molde por pistola",
    blurb:
      "Bancada de Kydex 080. Cada coldre sai no molde da arma — Taurus compacta e Glock. Clipe de aço, retenção ajustável. Não é polímero de prateleira.",
    instagram: "@nucleokydex",
    leadDays: 12,
    commissionPct: 0.15,
  },
  {
    slug: "appendix-oficina",
    name: "Appendix Oficina",
    city: "Campinas",
    state: "SP",
    specialty: "AIWB sidecar e claw",
    blurb:
      "Appendix o dia inteiro. Sidecar com porta-mag, concealment claw e cant pensado para G3C e G19. Quem já sabe a posição e não volta para o 4 horas.",
    instagram: "@appendixoficina",
    leadDays: 14,
    commissionPct: 0.15,
  },
  {
    slug: "bancada-ostensivo",
    name: "Bancada Ostensivo",
    city: "Timbó",
    state: "SC",
    specialty: "Mid-ride, OWB e speed",
    blurb:
      "Duty e stand. Mid-ride que senta no banco da viatura, OWB com retenção tipo ALS e opção de protetor de red dot. Linguagem de operador, não de vitrine.",
    instagram: "@bancadaostensivo",
    leadDays: 10,
    commissionPct: 0.14,
  },
  {
    slug: "correia-nativa",
    name: "Correia Nativa",
    city: "Curitiba",
    state: "PR",
    specialty: "Gun belt e inner belt",
    blurb:
      "Cinto que segura IWB pesado sem dobrar. Alma rígida, fivela tripla, inner com velcro para outer. Sem isso o coldre caro vira brinquedo.",
    instagram: "@correianativa",
    leadDays: 8,
    commissionPct: 0.15,
  },
  {
    slug: "porta-carga",
    name: "Porta Carga",
    city: "Blumenau",
    state: "SC",
    specialty: "Porta-mag e keepers",
    blurb:
      "A segunda metade do saque. Porta-carregador duplo e keepers que prendem o outer no inner. O cinturão para de dançar.",
    instagram: "@portacarga.lab",
    leadDays: 7,
    commissionPct: 0.16,
  },
];

export function getArtisan(slug: string) {
  return artisans.find((a) => a.slug === slug);
}
