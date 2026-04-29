export type Product = {
  id: string;
  name: string;
  series: string;
  category: "Hand-woven Silk" | "Heritage Cotton" | "Tussar Blends";
  origin: "Varanasi Pit Loom" | "Odisha Handloom" | "Bengal Jamdani";
  warp: "Fine Count (120s)" | "Medium (80s)" | "Coarse (40s)";
  price: number;
  description: string;
  swatch: string; // CSS background for the swatch tile
  patternId: "ikat" | "jamdani" | "khadi" | "tussar" | "temple" | "chanderi";
};

export const PRODUCTS: Product[] = [
  {
    id: "sambalpuri-ikat",
    name: "Sambalpuri Ikat",
    series: "Geometric Soul",
    category: "Hand-woven Silk",
    origin: "Odisha Handloom",
    warp: "Fine Count (120s)",
    price: 12500,
    description: "Double-cloth weave featuring resist-dyed motifs and rhythmic tension.",
    swatch: "hsl(11 60% 50%)",
    patternId: "ikat",
  },
  {
    id: "banarasi-jamdani",
    name: "Banarasi Jamdani",
    series: "Imperial Gold",
    category: "Hand-woven Silk",
    origin: "Varanasi Pit Loom",
    warp: "Fine Count (120s)",
    price: 28200,
    description: "Discontinuous weft technique using high-count silk and fine zari thread.",
    swatch: "hsl(38 60% 30%)",
    patternId: "jamdani",
  },
  {
    id: "indigo-khadi",
    name: "Indigo Khadi",
    series: "Indigo Earth",
    category: "Heritage Cotton",
    origin: "Bengal Jamdani",
    warp: "Medium (80s)",
    price: 4800,
    description: "Hand-spun organic cotton dyed in natural fermented indigo vats.",
    swatch: "hsl(220 60% 65%)",
    patternId: "khadi",
  },
  {
    id: "wild-tussar",
    name: "Wild Tussar",
    series: "Raw Texture",
    category: "Tussar Blends",
    origin: "Odisha Handloom",
    warp: "Coarse (40s)",
    price: 18900,
    description: "Textured gold-tone silk harvested from forest-based silkworms.",
    swatch: "hsl(20 30% 80%)",
    patternId: "tussar",
  },
  {
    id: "kanjeevaram-zari",
    name: "Kanjeevaram Zari",
    series: "Temple Border",
    category: "Hand-woven Silk",
    origin: "Varanasi Pit Loom",
    warp: "Fine Count (120s)",
    price: 42000,
    description: "Heavy-gauge mulberry silk with interlaced silver and gold plating.",
    swatch: "hsl(355 50% 80%)",
    patternId: "temple",
  },
  {
    id: "chanderi-sheer",
    name: "Chanderi Sheer",
    series: "Light & Air",
    category: "Heritage Cotton",
    origin: "Bengal Jamdani",
    warp: "Medium (80s)",
    price: 9400,
    description: "A delicate blend of silk and cotton with intricate 'Butti' weaving.",
    swatch: "hsl(42 80% 65%)",
    patternId: "chanderi",
  },
  {
    id: "terracotta-khadi",
    name: "Terracotta Khadi",
    series: "Earth Series",
    category: "Heritage Cotton",
    origin: "Bengal Jamdani",
    warp: "Coarse (40s)",
    price: 4200,
    description: "Hand-spun cotton dipped in iron-rich terracotta clay dye.",
    swatch: "hsl(14 70% 45%)",
    patternId: "khadi",
  },
  {
    id: "night-sky-silk",
    name: "Night Sky Silk",
    series: "Indigo Mulberry",
    category: "Hand-woven Silk",
    origin: "Varanasi Pit Loom",
    warp: "Fine Count (120s)",
    price: 12800,
    description: "Mulberry silk dipped in midnight indigo with a gold zari border.",
    swatch: "hsl(224 60% 25%)",
    patternId: "jamdani",
  },
];

export const DESIGNERS = [
  { id: "arjun-mohapatra", name: "Arjun Mohapatra", region: "Odisha", years: 32, craft: "Sambalpuri Ikat" },
  { id: "kaveri-devi", name: "Kaveri Devi", region: "Varanasi", years: 41, craft: "Banarasi Jamdani" },
  { id: "rashid-ali", name: "Rashid Ali", region: "Chanderi", years: 27, craft: "Chanderi Sheer" },
  { id: "lakshmi-iyer", name: "Lakshmi Iyer", region: "Kanchipuram", years: 38, craft: "Kanjeevaram Zari" },
  { id: "tarun-das", name: "Tarun Das", region: "West Bengal", years: 24, craft: "Indigo Khadi" },
  { id: "meera-singh", name: "Meera Singh", region: "Bhagalpur", years: 19, craft: "Wild Tussar" },
];

export const PROCESS_STEPS = [
  { id: "warp", label: "The Warp", desc: "Vertical threads tensioned across timber frames create absolute stability." },
  { id: "drafting", label: "Drafting", desc: "Aligning every warp thread through the heddle eyes — a meditation in geometry." },
  { id: "dye", label: "The Dye Vat", desc: "Natural fermentation cycles lasting up to 45 days yield the perfect depth of blue." },
  { id: "weaving", label: "The Weaving", desc: "The shuttle dances; the beater thuds; story becomes cloth." },
];

export const formatINR = (n: number) =>
  "₹" + n.toLocaleString("en-IN");
