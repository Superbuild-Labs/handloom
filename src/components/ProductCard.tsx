import { Link } from "react-router-dom";
import { Product, formatINR } from "@/lib/data";
import { WeavePattern } from "./WeavePattern";

export function ProductCard({ product, onExamine }: { product: Product; onExamine?: () => void }) {
  return (
    <article className="selvedge-card flex flex-col">
      <div className="aspect-square bg-surface-container-low overflow-hidden">
        <WeavePattern product={product} className="w-full h-full" />
      </div>
      <div className="p-5 flex flex-col gap-3">
        <p className="label-caps text-iron/60">Series: {product.series}</p>
        <h3 className="font-serif text-2xl text-primary leading-tight">
          <Link to={`/product/${product.id}`} className="hover:text-secondary">{product.name}</Link>
        </h3>
        <p className="text-sm text-iron/75 leading-relaxed line-clamp-3">{product.description}</p>
        <div className="flex items-end justify-between mt-2">
          <span className="text-secondary font-semibold">{formatINR(product.price)}</span>
          <button
            onClick={onExamine}
            className="label-caps border border-iron/70 px-4 py-2 hover:bg-primary hover:text-primary-foreground transition-colors flex items-center gap-2"
          >
            <span className="inline-block w-3 h-3 twill-light border border-iron/40" /> Examine
          </button>
        </div>
      </div>
    </article>
  );
}
