import { Link } from "react-router-dom";
import { useShop } from "@/context/ShopContext";
import { PRODUCTS, formatINR } from "@/lib/data";
import { WeavePattern } from "@/components/WeavePattern";
import { Trash2, Minus, Plus } from "lucide-react";

export default function Cart() {
  const { cart, updateQty, removeFromCart, cartTotal } = useShop();
  const items = cart.map((c) => ({ ...c, product: PRODUCTS.find((p) => p.id === c.productId)! })).filter((i) => i.product);

  return (
    <div className="container-loom py-16">
      <h1 className="font-serif text-5xl font-bold text-primary">The Spindle</h1>
      <p className="text-iron/75 mt-3">Your selected weaves, awaiting their journey.</p>
      <div className="reed-divider mt-8" />

      {items.length === 0 ? (
        <div className="text-center py-24">
          <p className="font-serif text-2xl text-primary">Your spindle is empty</p>
          <Link to="/collections" className="btn-loom mt-6 inline-flex">Browse the Archive</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_380px] gap-10 mt-10">
          <div className="space-y-6">
            {items.map((it) => (
              <div key={`${it.productId}-${it.size}`} className="selvedge-card flex gap-5 p-4">
                <div className="w-28 h-28 border border-iron/30 shrink-0">
                  <WeavePattern product={it.product} className="w-full h-full" />
                </div>
                <div className="flex-1">
                  <p className="label-caps text-iron/60">{it.product.series}</p>
                  <h3 className="font-serif text-xl text-primary">{it.product.name}</h3>
                  {it.size && <p className="text-sm text-iron/70 mt-1">Size: <span className="font-medium text-iron">{it.size}</span></p>}
                  <p className="text-secondary mt-2">{formatINR(it.product.price)}</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button onClick={() => removeFromCart(it.productId, it.size)} className="text-iron/60 hover:text-secondary"><Trash2 size={16}/></button>
                  <div className="flex items-center border border-iron">
                    <button onClick={() => updateQty(it.productId, it.size, it.qty - 1)} className="px-2 py-1 hover:bg-primary hover:text-primary-foreground"><Minus size={12}/></button>
                    <span className="px-3 label-caps">{it.qty}</span>
                    <button onClick={() => updateQty(it.productId, it.size, it.qty + 1)} className="px-2 py-1 hover:bg-primary hover:text-primary-foreground"><Plus size={12}/></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="selvedge-card selvedge-card-indigo p-6 h-fit">
            <h2 className="font-serif text-2xl text-primary">Order Summary</h2>
            <div className="reed-divider-thin my-4" />
            <div className="flex justify-between text-iron/85"><span>Subtotal</span><span>{formatINR(cartTotal)}</span></div>
            <div className="flex justify-between text-iron/85 mt-2"><span>Hand-delivery</span><span className="text-secondary label-caps">Complimentary</span></div>
            <div className="reed-divider-thin my-4" />
            <div className="flex justify-between font-serif text-xl text-primary"><span>Total</span><span>{formatINR(cartTotal)}</span></div>
            <button className="btn-loom twill w-full mt-6">Begin Checkout</button>
            <p className="label-caps text-iron/60 text-center mt-4">Each weave hand-inspected before dispatch</p>
          </aside>
        </div>
      )}
    </div>
  );
}
