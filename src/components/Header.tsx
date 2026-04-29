import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ShoppingBasket, UserRound, Search } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { useState } from "react";

const NAV = [
  { to: "/designers", label: "Designers" },
  { to: "/collections", label: "Collections" },
  { to: "/process", label: "Process" },
  { to: "/archive", label: "Archive" },
];

export function Header() {
  const { cartCount } = useShop();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [openSearch, setOpenSearch] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`);
    setOpenSearch(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-header-band border-b border-iron">
      <div className="container-loom flex items-center justify-between h-16 md:h-[72px]">
        <Link to="/" className="flex items-center">
          <span className="font-serif text-2xl md:text-[28px] font-bold text-primary tracking-tight">The Loom</span>
          <span className="ml-1 inline-block h-[2px] w-12 bg-secondary translate-y-3" />
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className="nav-link" data-active={pathname.startsWith(n.to) || undefined}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-5">
          <button onClick={() => setOpenSearch((v) => !v)} aria-label="Search" className="p-2 text-iron hover:text-secondary">
            <Search size={18} />
          </button>
          <Link to="/cart" aria-label="Cart" className="relative p-2 text-iron hover:text-secondary">
            <ShoppingBasket size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-secondary text-secondary-foreground label-caps text-[10px] px-1.5 py-0.5 leading-none">
                {cartCount}
              </span>
            )}
          </Link>
          <Link to="/profile" aria-label="Profile" className="p-2 text-iron hover:text-secondary">
            <UserRound size={20} />
          </Link>
        </div>
      </div>
      {openSearch && (
        <div className="border-t border-iron/30 bg-header-band">
          <form onSubmit={submit} className="container-loom py-3 flex gap-3">
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search the weave…"
              className="flex-1 bg-transparent border-b border-iron/40 px-1 py-2 outline-none focus:border-secondary placeholder:text-iron/60 italic"
            />
            <button className="btn-loom !py-2 !px-4">Search</button>
          </form>
        </div>
      )}
    </header>
  );
}
