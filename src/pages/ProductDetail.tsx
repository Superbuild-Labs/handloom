import { useParams, Link } from "react-router-dom";
import { PRODUCTS, formatINR } from "@/lib/data";
import { useShop } from "@/context/ShopContext";
import { useState } from "react";
import productIkat from "@/assets/product-ikat.jpg";
import shuttleImg from "@/assets/shuttle.jpg";
import { Heart, ShoppingBasket } from "lucide-react";
import { WeavePattern } from "@/components/WeavePattern";

const SIZES = ["S", "M", "L", "XL"];

export default function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const { addToCart, favorites, toggleFavorite } = useShop();
  const [size, setSize] = useState("M");

  if (!product) {
    return <div className="container-loom py-24 text-center"><h1 className="font-serif text-3xl text-primary">Thread not found</h1><Link to="/collections" className="text-secondary mt-4 inline-block">← Back to the Archive</Link></div>;
  }
  const isFav = favorites.includes(product.id);

  return (
    <div>
      <div className="container-loom py-12 grid md:grid-cols-2 gap-12">
        <div className="relative border border-iron bg-surface-container-low aspect-[4/5] overflow-hidden">
          {product.id === "sambalpuri-ikat" ? (
            <img src={productIkat} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <WeavePattern product={product} className="w-full h-full" />
          )}
          <span className="absolute bottom-4 left-4 bg-secondary text-secondary-foreground label-caps px-4 py-2">Masterpiece Series</span>
        </div>

        <div>
          <p className="label-caps text-iron/60"><Link to="/collections" className="hover:text-secondary">Collections</Link> › Handloom {product.patternId}</p>
          <h1 className="font-serif text-5xl text-primary mt-4">{product.name} Kurti</h1>
          <p className="text-secondary text-2xl mt-3">{formatINR(product.price)}</p>
          <div className="reed-divider-thin my-6" />
          <p className="text-iron/85 leading-relaxed">{product.description} A tribute to the rhythmic precision of the {product.series} weave. This kurti features the signature technique where the yarn is treated before it ever touches the loom, creating soft-edged motifs that symbolize the flowing rivers of {product.origin.split(" ")[0]}.</p>

          <div className="grid grid-cols-2 gap-3 mt-6">
            <div className="border border-iron/40 p-4">
              <p className="label-caps text-iron/60">Fabric</p>
              <p className="text-iron mt-1 font-medium">100% Mercerized Cotton</p>
            </div>
            <div className="border border-iron/40 p-4">
              <p className="label-caps text-iron/60">Dye</p>
              <p className="text-iron mt-1 font-medium">Natural Myrobalan & Indigo</p>
            </div>
          </div>

          <div className="mt-8">
            <p className="label-caps text-iron/70 mb-3">Select Size</p>
            <div className="flex gap-3">
              {SIZES.map((s) => (
                <button key={s} onClick={() => setSize(s)} className={`w-12 h-12 label-caps border ${size===s?"bg-primary text-primary-foreground border-iron":"border-iron/40 hover:border-iron"}`}>{s}</button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button onClick={() => addToCart(product.id, size)} className="btn-loom twill flex-1">
              <ShoppingBasket size={16} /> Add to Spindle
            </button>
            <button onClick={() => toggleFavorite(product.id)} aria-label="Favorite" className={`w-12 h-12 border border-iron flex items-center justify-center ${isFav?"bg-secondary text-secondary-foreground":"bg-background text-iron"}`}>
              <Heart size={18} fill={isFav?"currentColor":"none"} />
            </button>
          </div>
        </div>
      </div>

      <div className="container-loom grid md:grid-cols-2 gap-12 mt-8">
        <div>
          <h2 className="font-serif text-2xl text-primary flex items-center gap-2">
            <span className="inline-block w-4 h-4 grid grid-cols-2 gap-px"><span className="bg-primary"/><span className="bg-primary"/><span className="bg-primary"/><span className="bg-primary"/></span>
            The Thread Count
          </h2>
          <div className="reed-divider-thin my-4" />
          <p className="text-iron/85 leading-relaxed">Woven with an 80s count mercerized cotton warp and weft, this garment provides a structural rigidity that softens beautifully over time. The high-tension weave ensures the intricate '{product.patternId}' blurs remain sharp, a hallmark of superior artisanal craftsmanship.</p>
          <ul className="mt-4 space-y-2 text-iron/85">
            <li className="flex gap-2"><span className="text-secondary">◆</span> Warp: 80s Mercerized Cotton</li>
            <li className="flex gap-2"><span className="text-secondary">◆</span> Weft: 80s Single Ply Cotton</li>
            <li className="flex gap-2"><span className="text-secondary">◆</span> Reed Space: 48 Inches</li>
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-primary flex items-center gap-2"><span className="text-secondary">✋</span> The Weaver's Hand</h2>
          <div className="reed-divider-thin my-4" />
          <p className="text-iron/85 leading-relaxed">Crafted by a fourth-generation weaver from the Bargarh cluster. Every meter of this fabric represents 12 hours of focused labor on a traditional pit loom. Small irregularities in the weave are not defects but the 'soul' of the handmade process.</p>
          <div className="mt-6 selvedge-card p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-surface-container-high border border-iron/40 flex items-center justify-center font-serif text-primary">AM</div>
            <div>
              <p className="label-caps text-iron/60">Hand-loomed by</p>
              <p className="font-serif text-lg text-primary">Arjun Mohapatra</p>
            </div>
          </div>
        </div>
      </div>

      {/* Path of the thread */}
      <div className="bg-primary text-primary-foreground mt-20">
        <div className="container-loom py-16">
          <h2 className="font-serif text-3xl text-center">The Path of the Thread</h2>
          <div className="grid grid-cols-4 gap-4 mt-12 relative">
            <div className="absolute top-8 left-[12%] right-[12%] h-px bg-primary-foreground/30" />
            <div className="absolute top-8 left-[12%] w-1/4 h-[2px] bg-secondary" />
            {["Bandha","Drafting","Warping","Weaving"].map((s,i)=>(
              <div key={s} className="text-center relative">
                <div className={`mx-auto w-16 h-16 rounded-full border-2 ${i===0?"border-secondary bg-background text-primary":"border-primary-foreground/40 bg-primary-container"} flex items-center justify-center font-serif`}>
                  {["⬨","✎","⇿","≋"][i]}
                </div>
                <p className="font-serif mt-3">{s}</p>
                <p className="label-caps text-primary-foreground/60 mt-1">{["Tie & Dye","Aligning Warp","Loom Setup","Pit Loom Ritual"][i]}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12 items-center">
            <img src={shuttleImg} alt="weaving shuttle" className="w-full h-full object-cover border border-primary-foreground/20" loading="lazy" />
            <div>
              <p className="label-caps text-secondary">Mechanical Rhythm</p>
              <p className="mt-3 text-primary-foreground/85 leading-relaxed">The Sambalpuri weaving process is a rhythmic dance between the feet on the treadles and the hands throwing the shuttle. This specific design uses a "double ikat" effect where both warp and weft are tied and dyed to create the complex floral borders.</p>
              <Link to="/process" className="inline-flex items-center gap-2 label-caps text-secondary mt-6 border-b border-secondary pb-1">Explore the full process →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
