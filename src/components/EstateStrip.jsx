import { ESTATES } from "../data/products";

export default function EstateStrip() {
  return (
    <section
      aria-label="Growing regions"
      className="w-full bg-cream border-y border-ink"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ink">
          {ESTATES.map((estate) => (
            <div
              key={estate.name}
              className="py-5 md:py-6 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
            >
              <h2 className="font-display font-semibold text-xl text-ink">
                {estate.name}
              </h2>
              <div className="flex items-baseline gap-2 shrink-0">
                <span className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink">
                  {estate.altitude}
                </span>
                <span className="font-mono text-[11px] text-ink/70">
                  {estate.note}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
