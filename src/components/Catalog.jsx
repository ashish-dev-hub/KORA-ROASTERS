import { products } from "../data/products";
import ProductCard from "./ProductCard";
import RoastFilter from "./RoastFilter";

export default function Catalog({ roast, setRoast }) {
  const visible =
    roast === "All" ? products : products.filter((p) => p.roast === roast);

  const countText = `${String(visible.length).padStart(2, "0")} ${
    visible.length === 1 ? "coffee" : "coffees"
  }`;

  return (
    <section
      id="shop"
      className="scroll-mt-16 md:scroll-mt-[72px] max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-24 border-b border-ink/20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-ink/20">
        <div>
          <p className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink/70 mb-2">
            NO. 01 — SINGLE-ORIGIN
          </p>
          <h2 className="font-display font-semibold text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-ink">
            The beans
          </h2>
        </div>

        <p
          className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink/70"
          aria-live="polite"
        >
          {countText}
        </p>
      </div>

      <RoastFilter roast={roast} onChange={setRoast} />

      {visible.length === 0 ? (
        <div className="min-h-[240px] border border-ink/20 flex items-center justify-center p-8">
          <p className="font-sans text-base text-ink/70">
            No coffees in this roast right now.
          </p>
        </div>
      ) : (
        <div className="min-h-[420px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-opacity duration-200">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
