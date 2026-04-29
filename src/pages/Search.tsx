import { useSearchParams } from "react-router-dom";
import { PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { useShop } from "@/context/ShopContext";

export default function Search() {
  const [params] = useSearchParams();
  const q = (params.get("q") ?? "").toLowerCase();
  const { addToCart } = useShop();
  const results = PRODUCTS.filter((p) =>
    [p.name, p.series, p.category, p.origin, p.description].join(" ").toLowerCase().includes(q)
  );

  return (
    <div className="container-loom py-16">
      <p className="label-caps text-secondary">Search Results</p>
      <h1 className="font-serif text-4xl text-primary mt-2">Threads matching "{q}"</h1>
      <p className="text-iron/70 mt-2">{results.length} weaves found</p>
      <div className="reed-divider mt-6" />
      {results.length === 0 ? (
        <p className="mt-12 text-iron/70">No weaves match your search. Try a broader term.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {results.map((p) => <ProductCard key={p.id} product={p} onExamine={() => addToCart(p.id)} />)}
        </div>
      )}
    </div>
  );
}
