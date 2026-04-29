import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-header-band border-t border-iron mt-24">
      <div className="container-loom py-10 grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-serif text-lg font-semibold text-primary">The Loom Boutique</h3>
          <p className="text-sm text-iron/80 mt-1">© 2024 The Loom Boutique. Handcrafted in India.</p>
          <div className="flex gap-6 mt-4 label-caps text-iron/80">
            <Link to="/sustainability" className="hover:text-secondary">Sustainability</Link>
            <Link to="/shipping" className="hover:text-secondary">Shipping</Link>
            <Link to="/contact" className="hover:text-secondary">Contact</Link>
            <Link to="/process" className="hover:text-secondary">Craftsmanship</Link>
          </div>
        </div>
        <div className="md:text-right flex md:justify-end items-end">
          <p className="label-caps text-iron/60">
            Preserving the rhythm of the handloom for a digital age
          </p>
        </div>
      </div>
    </footer>
  );
}
