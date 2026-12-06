import { useEffect, useRef, useState } from "react";
import { useCart } from "../context/CartContext";
import { cn, formatINR } from "../utils/format";
import CoffeeBag from "./CoffeeBag";

const ROAST_BADGE_STYLES = {
  Light: "bg-sage text-ink border-ink",
  Medium: "bg-cream text-terracotta border-terracotta",
  Dark: "bg-ink text-cream border-ink",
};

export default function ProductCard({ product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleAdd() {
    add(product.id);
    setAdded(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setAdded(false);
      timerRef.current = null;
    }, 1200);
  }

  return (
    <article className="group border border-ink bg-cream flex flex-col h-full transition-transform duration-150 ease-out hover:-translate-y-0.5">
      {/* Top tonal panel with mini CoffeeBag */}
      <div className="relative bg-sage/20 group-hover:bg-sage/30 border-b border-ink p-6 flex items-center justify-center transition-colors duration-150">
        <span
          className={cn(
            "absolute top-3 left-3 px-2 py-0.5 border font-mono font-medium text-[11px] uppercase tracking-[0.08em]",
            ROAST_BADGE_STYLES[product.roast] || "bg-cream text-ink border-ink"
          )}
        >
          {product.roast}
        </span>

        <div className="w-32 pt-2">
          <CoffeeBag
            tone={product.bag}
            name={product.name}
            roast={`${product.roast} Roast`}
            weight={product.weight}
          />
        </div>
      </div>

      {/* Card body */}
      <div className="p-6 flex-1 flex flex-col">
        <span className="inline-block self-start px-2 py-0.5 mb-3 bg-sage/20 font-mono font-medium text-[11px] uppercase tracking-[0.08em] text-ink">
          {product.estate}
        </span>

        <h3 className="font-display font-semibold text-[1.375rem] leading-tight text-ink mb-2">
          {product.name}
        </h3>

        <p className="font-mono text-xs text-ink/70 mb-3">
          {product.notes.join(" · ")}
        </p>

        <p className="font-sans text-sm leading-[1.6] text-ink/80 mb-5 flex-1">
          {product.blurb}
        </p>

        {/* Footer row */}
        <div className="border-t border-ink/20 pt-4 mt-auto flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono font-medium text-base text-ink">
              {formatINR(product.price)}
            </span>
            <span className="font-mono text-xs text-ink/70">
              {product.weight}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={cn(
              "min-h-[44px] px-4 py-2 border border-ink rounded font-sans font-medium text-sm transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
              added
                ? "bg-ink text-cream"
                : "bg-terracotta text-cream hover:bg-terracotta/90"
            )}
          >
            {added ? "Added ✓" : "Add to bag"}
          </button>
        </div>
      </div>
    </article>
  );
}
