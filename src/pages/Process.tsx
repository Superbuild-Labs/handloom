import shuttleImg from "@/assets/shuttle.jpg";
import loomImg from "@/assets/loom-process.jpg";
import { PROCESS_STEPS } from "@/lib/data";

export default function Process() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container-loom pt-16 pb-24">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary-foreground/90">The Loom Diagram</h1>
          <p className="mt-6 text-primary-foreground/80">
            A structural anatomy of our craft. Every component of the floor loom mirrors a pillar of our commitment to slow-fashion and hand-woven integrity.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-8 mt-16">
          {/* Loom blueprint */}
          <div className="border border-primary-foreground/20 bg-primary-container/30 p-12 aspect-square lg:aspect-auto flex items-center justify-center relative">
            <svg viewBox="0 0 500 500" className="w-full h-auto max-h-[500px]">
              {/* frame */}
              <polygon points="80,80 420,80 480,140 480,420 20,420 20,140" fill="none" stroke="hsl(var(--primary-foreground) / 0.6)" strokeWidth="1.2" />
              <rect x="120" y="160" width="260" height="200" fill="none" stroke="hsl(var(--primary-foreground) / 0.7)" strokeWidth="1.2" />
              <line x1="40" y1="260" x2="460" y2="260" stroke="hsl(var(--primary-foreground) / 0.5)" strokeDasharray="4 6" strokeWidth="1" />
              {/* shuttle */}
              <polygon points="200,250 300,250 320,270 300,290 200,290 180,270" fill="hsl(var(--secondary))" />
              {/* base */}
              <polygon points="40,420 460,420 500,470 0,470" fill="none" stroke="hsl(var(--primary-foreground) / 0.6)" strokeWidth="1.2" />
              <line x1="250" y1="470" x2="200" y2="500" stroke="hsl(var(--primary-foreground) / 0.5)" strokeWidth="1" />
              <line x1="250" y1="470" x2="300" y2="500" stroke="hsl(var(--primary-foreground) / 0.5)" strokeWidth="1" />
              {/* hot dots */}
              {[[260,90],[110,200],[250,275],[360,420],[260,495]].map(([x,y],i)=>(
                <circle key={i} cx={x} cy={y} r="6" fill="hsl(var(--secondary))" />
              ))}
            </svg>
          </div>

          <div className="space-y-6">
            <div className="bg-background text-foreground p-8 border border-iron">
              <p className="label-caps text-secondary">Core Philosophy</p>
              <h2 className="font-serif text-3xl text-primary mt-3">Structural Integrity</h2>
              <p className="mt-4 text-iron/80 leading-relaxed">
                Just as the loom frame provides a tensioned environment for weaving, our brand provides a disciplined space for heritage artisans to thrive without the pressure of fast-fashion cycles.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-primary-foreground/30 p-6 twill">
                <p className="font-serif text-3xl">128</p>
                <p className="label-caps text-primary-foreground/70 mt-1">Reeds per inch</p>
              </div>
              <div className="bg-secondary text-secondary-foreground p-6 border border-iron">
                <p className="font-serif text-2xl">Hand-Dyed</p>
                <p className="label-caps text-secondary-foreground/80 mt-1">Indigo Vat 04</p>
              </div>
            </div>
          </div>
        </div>

        {/* Process steps */}
        <div className="mt-20">
          <h2 className="font-serif text-3xl text-center text-primary-foreground">The Path of the Thread</h2>
          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            <div className="absolute top-8 left-[8%] right-[8%] h-px bg-primary-foreground/30 hidden md:block" />
            <div className="absolute top-8 left-[8%] w-1/4 h-[2px] bg-secondary hidden md:block" />
            {PROCESS_STEPS.map((s, i) => (
              <div key={s.id} className="text-center relative">
                <div className={`mx-auto w-16 h-16 rounded-full border-2 ${i===0?"border-secondary bg-background text-primary":"border-primary-foreground/40 bg-primary-container text-primary-foreground"} flex items-center justify-center font-serif text-xl`}>
                  {String(i+1).padStart(2,"0")}
                </div>
                <p className="font-serif text-lg mt-4">{s.label}</p>
                <p className="label-caps text-primary-foreground/60 mt-1">{s.id}</p>
                <p className="text-sm text-primary-foreground/70 mt-3">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Indigo vat */}
        <div className="grid md:grid-cols-2 gap-6 mt-16">
          <div className="relative border border-primary-foreground/20 overflow-hidden">
            <img src={shuttleImg} alt="The indigo vat" className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-primary to-transparent">
              <h3 className="font-serif text-2xl text-primary-foreground">The Indigo Vat</h3>
              <p className="text-primary-foreground/70 text-sm mt-2">Natural fermentation cycles lasting 45 days for the perfect depth of blue.</p>
            </div>
          </div>
          <div className="bg-background text-foreground p-10 flex flex-col items-center justify-center text-center border border-iron">
            <div className="flex gap-1 text-secondary text-3xl">|||</div>
            <h3 className="font-serif text-3xl text-primary mt-6">Tensioned Logic</h3>
            <p className="font-serif italic text-iron/70 mt-3">"A loose thread is a lost story."</p>
          </div>
        </div>
      </div>
    </div>
  );
}
