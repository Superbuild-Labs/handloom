import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { PRODUCTS, Product } from "@/lib/data";

type CartItem = { productId: string; qty: number; size?: string };
type User = { name: string; email: string } | null;

type Ctx = {
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (id: string, size?: string) => void;
  removeFromCart: (id: string, size?: string) => void;
  updateQty: (id: string, size: string | undefined, qty: number) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  user: User;
  signIn: (name: string, email: string) => void;
  signOut: () => void;
};

const ShopCtx = createContext<Ctx | null>(null);

const get = <T,>(k: string, fb: T): T => {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) as T : fb; } catch { return fb; }
};

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => get("loom_cart", []));
  const [favorites, setFavorites] = useState<string[]>(() => get("loom_favs", []));
  const [user, setUser] = useState<User>(() => get<User>("loom_user", null));

  useEffect(() => { localStorage.setItem("loom_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("loom_favs", JSON.stringify(favorites)); }, [favorites]);
  useEffect(() => { localStorage.setItem("loom_user", JSON.stringify(user)); }, [user]);

  const value = useMemo<Ctx>(() => {
    const productMap = new Map<string, Product>(PRODUCTS.map((p) => [p.id, p]));
    const cartTotal = cart.reduce((s, i) => s + (productMap.get(i.productId)?.price ?? 0) * i.qty, 0);
    const cartCount = cart.reduce((s, i) => s + i.qty, 0);
    return {
      cart, cartCount, cartTotal,
      addToCart: (id, size) => setCart((c) => {
        const i = c.findIndex((x) => x.productId === id && x.size === size);
        if (i >= 0) { const n = [...c]; n[i] = { ...n[i], qty: n[i].qty + 1 }; return n; }
        return [...c, { productId: id, qty: 1, size }];
      }),
      removeFromCart: (id, size) => setCart((c) => c.filter((x) => !(x.productId === id && x.size === size))),
      updateQty: (id, size, qty) => setCart((c) => c.map((x) => x.productId === id && x.size === size ? { ...x, qty: Math.max(1, qty) } : x)),
      favorites,
      toggleFavorite: (id) => setFavorites((f) => f.includes(id) ? f.filter((x) => x !== id) : [...f, id]),
      user,
      signIn: (name, email) => setUser({ name, email }),
      signOut: () => setUser(null),
    };
  }, [cart, favorites, user]);

  return <ShopCtx.Provider value={value}>{children}</ShopCtx.Provider>;
}

export const useShop = () => {
  const c = useContext(ShopCtx);
  if (!c) throw new Error("useShop must be used inside ShopProvider");
  return c;
};
