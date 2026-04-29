import { DESIGNERS } from "@/lib/data";

export default function Designers() {
  return (
    <div className="container-loom py-16">
      <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary">Master Weavers</h1>
      <p className="text-iron/80 max-w-2xl mt-4">
        Generations of muscle memory and patience, captured in thread. Each weaver represented here has dedicated their life to a specific weave, passed down through their family for centuries.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {DESIGNERS.map((d) => (
          <article key={d.id} className="selvedge-card selvedge-card-indigo p-6">
            <div className="aspect-[4/5] bg-surface-container-high border border-iron/30 mb-5 flex items-center justify-center relative overflow-hidden">
              <span className="font-serif text-7xl text-primary/40">{d.name.split(" ").map(s=>s[0]).join("")}</span>
              <div className="absolute inset-0 twill-light pointer-events-none" />
            </div>
            <p className="label-caps text-secondary">{d.region}</p>
            <h2 className="font-serif text-2xl text-primary mt-2">{d.name}</h2>
            <p className="text-sm text-iron/80 mt-2">Master of <span className="text-primary font-medium">{d.craft}</span></p>
            <div className="flex justify-between items-end mt-6 pt-4 border-t border-iron/20">
              <div>
                <p className="font-serif text-3xl text-primary">{d.years}</p>
                <p className="label-caps text-iron/60">Years at the loom</p>
              </div>
              <span className="label-caps text-secondary border-b border-secondary pb-0.5">View work →</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
