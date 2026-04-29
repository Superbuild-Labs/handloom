import { useShop } from "@/context/ShopContext";
import { PRODUCTS } from "@/lib/data";
import { useState } from "react";
import { Link } from "react-router-dom";
import { WeavePattern } from "@/components/WeavePattern";

export default function Profile() {
  const { user, signIn, signOut, favorites } = useShop();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  if (!user) {
    return (
      <div className="container-loom py-20 max-w-md mx-auto">
        <h1 className="font-serif text-4xl text-primary">Enter the Workshop</h1>
        <p className="text-iron/75 mt-3">Sign in to track your weaves and curate your private archive.</p>
        <div className="reed-divider-thin my-6" />
        <form onSubmit={(e)=>{ e.preventDefault(); if(name && email) signIn(name, email); }} className="space-y-4">
          <div>
            <label className="label-caps text-iron/70 block mb-2">Name</label>
            <input value={name} onChange={(e)=>setName(e.target.value)} required className="w-full bg-surface-container-low border border-iron/40 px-4 py-3 focus:outline-none focus:border-primary" />
          </div>
          <div>
            <label className="label-caps text-iron/70 block mb-2">Email</label>
            <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required className="w-full bg-surface-container-low border border-iron/40 px-4 py-3 focus:outline-none focus:border-primary" />
          </div>
          <button className="btn-loom twill w-full">Sign In</button>
        </form>
      </div>
    );
  }

  const favProducts = PRODUCTS.filter((p) => favorites.includes(p.id));

  return (
    <div className="container-loom py-16">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="label-caps text-secondary">Member since 2024</p>
          <h1 className="font-serif text-5xl text-primary mt-2">{user.name}</h1>
          <p className="text-iron/75">{user.email}</p>
        </div>
        <button onClick={signOut} className="btn-loom-outline">Sign Out</button>
      </div>
      <div className="reed-divider mt-8" />

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="selvedge-card p-6"><p className="label-caps text-iron/60">Orders</p><p className="font-serif text-4xl text-primary mt-2">3</p></div>
        <div className="selvedge-card p-6"><p className="label-caps text-iron/60">Favorites</p><p className="font-serif text-4xl text-primary mt-2">{favProducts.length}</p></div>
        <div className="selvedge-card p-6"><p className="label-caps text-iron/60">Loom Points</p><p className="font-serif text-4xl text-primary mt-2">1,280</p></div>
      </div>

      <h2 className="font-serif text-3xl text-primary mt-16">Saved Weaves</h2>
      <div className="reed-divider-thin my-4" />
      {favProducts.length === 0 ? (
        <p className="text-iron/70">You haven't saved any weaves yet. <Link to="/collections" className="text-secondary border-b border-secondary">Browse the Archive →</Link></p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {favProducts.map((p) => (
            <Link to={`/product/${p.id}`} key={p.id} className="block selvedge-card">
              <div className="aspect-square"><WeavePattern product={p} className="w-full h-full" /></div>
              <div className="p-4"><p className="label-caps text-iron/60">{p.series}</p><p className="font-serif text-lg text-primary">{p.name}</p></div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
