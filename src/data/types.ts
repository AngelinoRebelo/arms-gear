export type Category =
  | "coldres"
  | "cintos"
  | "calcas"
  | "meias"
  | "acessorios";

export type CarryStyle = "iwb" | "owb" | "aiwb" | "duty" | "speed" | "na";

export type Mission = "edc" | "range" | "duty" | "ipsc";

export type Origin = "BR" | "US" | "EU" | "IL";

export type Variant = {
  id: string;
  label: string;
  sku: string;
  stock: number;
  attributes: Record<string, string>;
};

export type Artisan = {
  slug: string;
  name: string;
  city: string;
  state: string;
  specialty: string;
  blurb: string;
  instagram: string;
  leadDays: number;
  commissionPct: number;
};

export type Product = {
  slug: string;
  name: string;
  artisan: string;
  brand: string;
  category: Category;
  price: number;
  compareAt?: number;
  short: string;
  description: string;
  features: string[];
  carry: CarryStyle;
  firearms: string[];
  missions: Mission[];
  beltWidthMm?: number;
  featured?: boolean;
  origin: Origin;
  leadDays: number;
  variants: Variant[];
};

export type Firearm = {
  id: string;
  maker: string;
  name: string;
  popular: boolean;
};

export type Brand = {
  slug: string;
  name: string;
  origin: Origin;
  specialty: string;
  blurb: string;
};

export type LoadoutRole = "coldre" | "cinto" | "calca" | "meia" | "extra";

export type LoadoutRecipe = {
  id: string;
  mission: Mission;
  firearmId: string;
  title: string;
  pitch: string;
  items: { role: LoadoutRole; slug: string }[];
};
