import { useRef, useState } from "react";
import Header from "./components/Header";
import MobileMenu from "./components/MobileMenu";
import Hero from "./components/Hero";
import EstateStrip from "./components/EstateStrip";
import Catalog from "./components/Catalog";
import Story from "./components/Story";
import RoastTimeline from "./components/RoastTimeline";
import TastingRoom from "./components/TastingRoom";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [roast, setRoast] = useState("All");
  const menuButtonRef = useRef(null);
  const cartButtonRef = useRef(null);

  function handleSelectRoast(level) {
    setRoast(level);
    document.getElementById("shop")?.scrollIntoView();
  }

  return (
    <div id="top" className="min-h-screen flex flex-col bg-cream text-ink">
      <Header
        onOpenCart={() => setCartOpen(true)}
        cartOpen={cartOpen}
        cartButtonRef={cartButtonRef}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        menuButtonRef={menuButtonRef}
      />

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        returnFocusRef={menuButtonRef}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        returnFocusRef={cartButtonRef}
      />

      <main className="flex-1">
        <Hero />
        <EstateStrip />
        <Catalog roast={roast} setRoast={setRoast} />
        <Story />
        <RoastTimeline />
        <TastingRoom />
      </main>

      <Footer onSelectRoast={handleSelectRoast} />
    </div>
  );
}
