import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ShopProvider } from "@/context/ShopContext";
import { Layout } from "@/components/Layout";
import Home from "./pages/Home";
import Designers from "./pages/Designers";
import Collections from "./pages/Collections";
import Process from "./pages/Process";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Search from "./pages/Search";
import SimplePage from "./pages/SimplePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ShopProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/designers" element={<Designers />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/archive" element={<Collections />} />
              <Route path="/process" element={<Process />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/search" element={<Search />} />
              <Route path="/sustainability" element={<SimplePage title="Sustainability" body="Every thread we weave begins with the soil. Our cotton is rain-fed, our dyes are fermented from leaf and root, and our looms run on the steady rhythm of human hands — not motors. We measure success in generations, not quarters." />} />
              <Route path="/shipping" element={<SimplePage title="Shipping" body="Each garment is hand-inspected, folded in muslin, and dispatched within 5 working days. Complimentary delivery across India; international orders ship via insured air courier." />} />
              <Route path="/contact" element={<SimplePage title="Contact" body="Visit our atelier in Bargarh, Odisha — or write to us at hello@theloom.in. We answer every letter, in the order it arrives, like a shuttle through warp." />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ShopProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
