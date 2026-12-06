import CoffeeBag from "./CoffeeBag";

function CropMarks() {
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 w-3 h-3 border-t border-l border-ink"
      />
      <span
        aria-hidden="true"
        className="absolute top-0 right-0 w-3 h-3 border-t border-r border-ink"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-ink"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-ink"
      />
    </>
  );
}

export default function Hero() {
  return (
    <section className="overflow-x-clip bg-cream">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left editorial column (7 cols on desktop) */}
          <div className="lg:col-span-7 space-y-8">
            <p className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink/70">
              SMALL-BATCH · SINGLE-ORIGIN · INDIA
            </p>

            <h1 className="font-display font-bold text-[clamp(2.25rem,8vw,7rem)] leading-[0.95] tracking-[-0.02em] text-ink">
              Roasted small.
              <br />
              <em className="italic text-terracotta">Poured slow.</em>
            </h1>

            <p className="font-sans text-base leading-[1.65] text-ink/80 max-w-xl">
              Single-origin beans from three Indian hill regions, roasted in 5
              kg batches and shipped within a week of roast.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#shop"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 bg-terracotta text-cream border border-ink rounded font-sans font-medium text-base transition-transform duration-150 ease-out hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Shop the beans
              </a>
              <a
                href="#process"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 bg-transparent text-ink border border-ink rounded font-sans font-medium text-base transition-all duration-150 ease-out hover:-translate-y-px hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                How we roast
              </a>
            </div>

            <div className="pt-6 border-t border-ink/20 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink/70">
              <span>5 KG BATCHES</span>
              <span className="hidden sm:inline-block h-3.5 w-px bg-ink/30" aria-hidden="true" />
              <span>3 ESTATE REGIONS</span>
              <span className="hidden sm:inline-block h-3.5 w-px bg-ink/30" aria-hidden="true" />
              <span>SHIPS IN 7 DAYS</span>
            </div>
          </div>

          {/* Right visual column (5 cols, offset downward 48px on desktop) */}
          <div className="lg:col-span-5 lg:mt-12 relative">
            {/* Offset sage/20 tonal panel */}
            <div className="relative bg-sage/20 border border-ink/20 p-6 sm:p-8 lg:-mr-6">
              <CropMarks />

              {/* Ruled vertical line + rotated origin text */}
              <div
                aria-hidden="true"
                className="hidden sm:flex flex-col items-center gap-3 absolute top-6 right-4 bottom-6"
              >
                <span className="w-px flex-1 bg-ink/25" />
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/70"
                  style={{ writingMode: "vertical-rl" }}
                >
                  Chikmagalur · Coorg · Araku
                </span>
              </div>

              {/* Layered CoffeeBag illustrations */}
              <div className="relative mx-auto w-[80%] sm:w-[75%] lg:w-[82%] py-4 pr-0 sm:pr-6">
                <div className="relative z-10 -rotate-3 lg:-rotate-[4deg]">
                  <CoffeeBag
                    tone="terracotta"
                    name="Kelagur Estate"
                    roast="Light Roast"
                    weight="250 g"
                  />
                </div>

                {/* Smaller overlapping ink bag */}
                <div className="w-[48%] absolute -bottom-3 -left-3 sm:-left-6 z-20 rotate-3">
                  <CoffeeBag
                    tone="ink"
                    name="Madikeri Ridge"
                    roast="Dark Roast"
                    weight="250 g"
                  />
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-ink/20 flex items-center justify-between gap-2">
                <span className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink">
                  LOT 07 — ROASTED THIS WEEK
                </span>
                <span className="font-mono text-[11px] text-ink/70">250G</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
