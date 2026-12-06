import { ROASTS } from "../data/products";
import { cn } from "../utils/format";

const ROAST_HELPERS = {
  Light:
    "Brighter, floral and fruit-forward. Roasted until just after first crack.",
  Medium:
    "Balanced sweetness and body. Roasted a little past first crack.",
  Dark:
    "Deep, cocoa-heavy and smoky. Roasted toward second crack.",
};

export default function RoastFilter({ roast, onChange }) {
  const helperText = ROAST_HELPERS[roast];

  return (
    <div className="mb-8 space-y-3">
      <div
        role="group"
        aria-label="Filter by roast level"
        className="flex flex-wrap items-center gap-2"
      >
        {ROASTS.map((level) => {
          const active = roast === level;
          return (
            <button
              key={level}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(level)}
              className={cn(
                "min-h-[44px] px-4 py-2 border border-ink rounded font-mono font-medium text-xs uppercase tracking-[0.08em] transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                active
                  ? "bg-terracotta text-cream"
                  : "bg-transparent text-ink hover:bg-ink/5"
              )}
            >
              {level}
            </button>
          );
        })}
      </div>

      {helperText && (
        <p className="font-sans text-sm text-ink/70" aria-live="polite">
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink mr-2">
            {roast} —
          </span>
          {helperText}
        </p>
      )}
    </div>
  );
}
