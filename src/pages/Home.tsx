import { Link } from "react-router-dom";
import heroSilk from "@/assets/hero-silk.jpg";
import loomImg from "@/assets/loom-process.jpg";
import swatchTerracotta from "@/assets/swatch-terracotta.jpg";
import swatchIndigoSilk from "@/assets/swatch-indigo-silk.jpg";
import swatchPashmina from "@/assets/swatch-pashmina.jpg";
import swatchLinen from "@/assets/swatch-linen.jpg";
import { PRODUCTS } from "@/lib/data";
import { WeavePattern } from "@/components/WeavePattern";

const curatedSwatches = [
  { img: swatchTerracotta, series: "Earth Series", name: "Terracotta Khadi", price: 4200, slug: "terracotta-khadi" },
  { img: swatchIndigoSilk, series: "Night Sky", name: "Indigo Mulberry Silk", price: 12800, slug: "night-sky-silk" },
  { img: swatchPashmina, series: "Raw Fiber", name: "Pashm Wool Throw", price: 8500, slug: "wild-tussar" },
  { img: swatchLinen, series: "Botanical", name: "Sage Belgian Linen", price: 5600, slug: "chanderi-sheer" },
];

export default function Home() {
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[hsl(20_60%_96%)]">
        {/* Warp threads — full-bleed, dense, dual-tone for tactile depth */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden
          style={{
            backgroundImage:
              'repeating-linear-gradient(to right, hsl(11 60% 50% / 0.18) 0 1px, transparent 1px 7px), repeating-linear-gradient(to right, hsl(224 42% 20% / 0.07) 0 1px, transparent 1px 14px)',
          }}
        />
        {/* subtle horizontal weft wash */}
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          aria-hidden
          style={{
            backgroundImage:
              'linear-gradient(to bottom, hsl(20 60% 96% / 0.95), hsl(20 60% 96% / 0.4) 40%, hsl(20 60% 96% / 0.95))',
          }}
        />
        <div className="container-loom pt-24 pb-28 text-center relative">
          <span className="inline-block label-caps border border-iron/70 px-4 py-2 bg-[hsl(20_60%_96%)] relative">Handcrafted in India</span>
          <h1 className="font-serif text-6xl md:text-8xl font-bold text-primary mt-8 leading-[0.95]">The Loom</h1>
          <p className="font-serif italic text-lg text-iron/70 mt-4 max-w-xl mx-auto">
            The intersection of tension and grace. A curation of master-woven textiles.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            <Link to="/collections" className="btn-loom twill">View the Collection</Link>
            <Link to="/process" className="btn-loom-outline">Our Craftsmanship</Link>
          </div>
        </div>
      </section>

      <div className="reed-divider container-loom" />

      {/* Editorial banner */}
      <section className="container-loom pt-16">
        <div className="relative overflow-hidden border border-iron">
          <img src={heroSilk} alt="Indigo silk with gold zari border" className="w-full h-[480px] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent" />
          <div className="absolute inset-0 p-8 md:p-14 flex flex-col justify-center max-w-2xl text-primary-foreground">
            <p className="label-caps text-secondary">The Art of Sambalpur</p>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 text-primary-foreground">The Unfolding Story of Ikat</h2>
            <p className="mt-4 text-primary-foreground/80 max-w-md">
              Witness the rhythmic geometry of Sambalpuri silk. Each thread is dyed with mathematical precision before it ever meets the loom, creating patterns that dance between tradition and modern grace.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link to="/collections" className="bg-background text-primary label-caps px-6 py-3 border border-iron hover:bg-secondary hover:text-secondary-foreground transition-colors">Discover the Collection</Link>
              <Link to="/designers" className="border border-primary-foreground/60 text-primary-foreground label-caps px-6 py-3 hover:bg-primary-foreground hover:text-primary transition-colors">Meet the Master Weavers</Link>
            </div>
            <span className="absolute bottom-4 right-6 label-caps text-primary-foreground/40">Premium Heritage Series</span>
          </div>
        </div>
      </section>

      <div className="reed-divider container-loom mt-20" />

      {/* Rhythm of the Loom */}
      <section className="container-loom mt-16 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <img src={loomImg} alt="Traditional handloom" className="w-full h-[500px] object-cover border border-iron" loading="lazy" />
          <span className="absolute -bottom-4 left-6 bg-secondary text-secondary-foreground label-caps px-4 py-2">Process 01: The Warp</span>
        </div>
        <div>
          <p className="label-caps text-iron/60">The Rhythm of the Loom</p>
          <h2 className="font-serif text-4xl text-primary mt-4">Every piece at The Loom begins with mathematical precision</h2>
          <p className="mt-6 text-iron/80 leading-relaxed">
            The vertical threads — the warp — are tensioned across timber frames, creating a foundation of absolute stability. As the shuttle dances through the shed, it carries the weft, the horizontal soul of the garment.
          </p>
          <p className="mt-4 text-iron/80 leading-relaxed">
            It is here, in the rhythmic thud of the beater, that stories are woven into reality.
          </p>
          <div className="flex gap-10 mt-8">
            <div className="border-l-[3px] border-secondary pl-4">
              <p className="font-serif text-3xl text-primary">120<span className="text-secondary">+</span></p>
              <p className="label-caps text-iron/70 mt-1">Thread Counts</p>
            </div>
            <div className="border-l-[3px] border-primary pl-4">
              <p className="font-serif text-3xl text-primary">40</p>
              <p className="label-caps text-iron/70 mt-1">Master Weavers</p>
            </div>
          </div>
          <Link to="/process" className="inline-flex items-center gap-2 label-caps text-secondary mt-8 border-b border-secondary pb-1">
            Learn our Ancient Techniques →
          </Link>
        </div>
      </section>

      {/* Curated Swatches */}
      <section className="container-loom mt-24">
        <p className="font-serif italic text-iron/70 text-center text-lg">Curated Swatches</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {curatedSwatches.map((s) => (
            <Link to={`/product/${s.slug}`} key={s.slug} className="group block">
              <div className="aspect-square overflow-hidden border border-iron/70 bg-surface-container-low">
                <img
                  src={s.img}
                  alt={s.name}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <p className="label-caps text-iron/60 mt-3">{s.series}</p>
              <p className="font-serif text-lg text-primary mt-1 group-hover:text-secondary transition-colors">{s.name}</p>
              <p className="text-secondary text-sm mt-1">₹{s.price.toLocaleString("en-IN")}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
