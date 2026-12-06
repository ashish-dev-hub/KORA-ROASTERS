import { useRef, useState } from "react";
import Header from "./components/Header";
import MobileMenu from "./components/MobileMenu";
import Hero from "./components/Hero";
import EstateStrip from "./components/EstateStrip";
import Catalog from "./components/Catalog";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";

const PLACEHOLDER_SECTIONS = [
  { id: "story", title: "We buy from people we've met." },
  { id: "process", title: "How we roast" },
  { id: "visit", title: "Come and taste it first." },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [roast, setRoast] = useState("All");
  const menuButtonRef = useRef(null);
  const cartButtonRef = useRef(null);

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

        {PLACEHOLDER_SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-16 md:scroll-mt-[72px] max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-24 border-b border-ink/20"
          >
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink/70 mb-3">
              #{section.id}
            </p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl text-ink">
              {section.title}
            </h2>
          </section>
        ))}
      </main>

      <Footer />
    </div>
  );
}
