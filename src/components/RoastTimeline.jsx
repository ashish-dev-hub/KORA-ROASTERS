import { PROCESS_STEPS } from "../data/products";
import { cn } from "../utils/format";

const DESKTOP_STEM_HEIGHTS = ["lg:h-8", "lg:h-20", "lg:h-12"];

export default function RoastTimeline() {
  return (
    <section
      id="process"
      className="scroll-mt-16 md:scroll-mt-[72px] max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-24 border-b border-ink/20"
    >
      <div className="mb-12 lg:mb-16">
        <p className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink/70 mb-2">
          NO. 03 — THE PROCESS
        </p>
        <h2 className="font-display font-semibold text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-ink">
          How we <em className="italic">roast</em>
        </h2>
      </div>

      {/* Desktop: staggered horizontal along a 1px top line with square markers */}
      {/* Mobile/Tablet: vertical 1px line on left with square markers */}
      <div className="relative border-l border-ink pl-7 ml-1.5 space-y-10 lg:border-l-0 lg:border-t lg:border-ink lg:pl-0 lg:ml-0 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-10">
        {PROCESS_STEPS.map((item, idx) => {
          const bigNumber = String(idx + 1).padStart(2, "0");
          const stemClass = DESKTOP_STEM_HEIGHTS[idx] || "lg:h-8";

          return (
            <article key={item.step} className="relative">
              {/* Mobile square marker on left vertical line */}
              <span
                aria-hidden="true"
                className="lg:hidden absolute -left-[34px] top-1.5 w-3 h-3 bg-terracotta border border-ink"
              />

              {/* Desktop square marker + staggered vertical stem from top 1px line */}
              <div
                aria-hidden="true"
                className="hidden lg:flex flex-col items-start"
              >
                <span className="-mt-[6.5px] w-3 h-3 bg-terracotta border border-ink" />
                <span className={cn("w-px bg-ink/40 ml-[5.5px]", stemClass)} />
              </div>

              <div className="lg:pt-3">
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <span className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink/70">
                    {item.step}
                  </span>
                  <span className="font-mono font-medium text-3xl leading-none text-ink/25">
                    {bigNumber}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-2xl text-ink mb-2">
                  {item.title}
                </h3>

                <p className="font-sans text-base leading-[1.65] text-ink/80">
                  {item.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
