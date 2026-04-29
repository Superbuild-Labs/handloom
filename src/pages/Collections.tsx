import { useMemo, useState } from "react";
import { PRODUCTS, Product } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { useShop } from "@/context/ShopContext";
import { ChevronDown } from "lucide-react";

const WARPS = ["Fine Count (120s)", "Medium (80s)", "Coarse (40s)"] as const;
const ORIGINS = ["Varanasi Pit Loom", "Odisha Handloom", "Bengal Jamdani"] as const;
const DYES = [
  { name: "Pomegranate", color: "hsl(11 60% 40%)" },
  { name: "Indigo", color: "hsl(224 42% 30%)" },
  { name: "Myrobalan", color: "hsl(38 38% 30%)" },
  { name: "Iron", color: "hsl(30 19% 20%)" },
];

export default function Collections() {
  const [warp, setWarp] = useState<string>("Fine Count (120s)");
  const [origins, setOrigins] = useState<string[]>(["Odisha Handloom"]);
  const [dye, setDye] = useState<string>("Pomegranate");
  const { addToCart } = useShop();

  const filtered = useMemo<Product[]>(() => {
    return PRODUCTS.filter((p) => {
      if (warp && p.warp !== warp) return false;
      if (origins.length && !origins.includes(p.origin)) return false;
      return true;
    });
  }, [warp, origins]);

  const toggleOrigin = (o: string) =>
    setOrigins((prev) => prev.includes(o) ? prev.filter((x) => x !== o) : [...prev, o]);

  return (
    <div className="container-loom py-16">
      <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary">The Archive</h1>
      <p className="text-iron/80 max-w-xl mt-4 leading-relaxed">
        A digital repository of rhythmic intersections. Explore our curated collection of heritage weaves, where every thread tells a century-old story of mechanical precision and artisanal soul.
      </p>

      <div className="grid lg:grid-cols-[260px_1fr] gap-12 mt-12">
        {/* Filters */}
        <aside className="space-y-10">
          <FilterGroup icon={<HashIcon />} label="Warp Density">
            {WARPS.map((w) => (
              <RadioRow key={w} checked={warp === w} onChange={() => setWarp(w)} label={w} />
            ))}
          </FilterGroup>

          <div className="reed-divider-thin" />

          <FilterGroup icon={<MenuIcon />} label="Loom Origin">
            {ORIGINS.map((o) => (
              <CheckboxRow key={o} checked={origins.includes(o)} onChange={() => toggleOrigin(o)} label={o} />
            ))}
          </FilterGroup>

          <div className="reed-divider-thin" />

          <FilterGroup icon={<DropIcon />} label="Natural Dye">
            <div className="flex gap-3 mt-1">
              {DYES.map((d) => (
                <button
                  key={d.name}
                  onClick={() => setDye(d.name)}
                  aria-label={d.name}
                  className={`w-8 h-8 border ${dye === d.name ? "ring-2 ring-secondary ring-offset-2 ring-offset-background border-iron" : "border-iron/40"}`}
                  style={{ background: d.color }}
                />
              ))}
            </div>
          </FilterGroup>
        </aside>

        {/* Grid */}
        <div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onExamine={() => addToCart(p.id)} />
            ))}
          </div>

          <div className="reed-divider-thin my-16" />

          <div className="text-center">
            <p className="label-caps text-secondary">Winding more threads</p>
            <div className="flex justify-center gap-1 mt-2">
              <span className="w-16 h-[3px] bg-secondary" />
              <span className="w-16 h-[3px] bg-iron/30" />
            </div>
            <ChevronDown className="mx-auto mt-3 text-secondary" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-secondary">{icon}</span>
        <h3 className="label-caps text-secondary">{label}</h3>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function CheckboxRow({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <span className={`w-4 h-4 border border-iron flex items-center justify-center ${checked ? "bg-primary" : "bg-background"}`}>
        {checked && <span className="text-primary-foreground text-[10px] leading-none">✓</span>}
      </span>
      <span className={`text-sm ${checked ? "text-primary font-semibold" : "text-iron/85 group-hover:text-iron"}`}>{label}</span>
    </label>
  );
}

function RadioRow({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group" onClick={onChange}>
      <span className={`w-4 h-4 border border-iron flex items-center justify-center ${checked ? "bg-primary" : "bg-background"}`}>
        {checked && <span className="block w-2 h-2 bg-primary-foreground" />}
      </span>
      <span className={`text-sm ${checked ? "text-primary font-semibold" : "text-iron/85 group-hover:text-iron"}`}>{label}</span>
    </label>
  );
}

const HashIcon = () => (<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M5 1v14M11 1v14M1 5h14M1 11h14" stroke="currentColor" strokeWidth="1.5"/></svg>);
const MenuIcon = () => (<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5"/></svg>);
const DropIcon = () => (<svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2 L12 9 a4 4 0 1 1 -8 0 Z" stroke="currentColor" strokeWidth="1.5"/></svg>);
