const STORY_FACTS = [
  { label: "DIRECT TRADE", value: "Paid above local auction rates" },
  { label: "TRACEABLE", value: "Estate, altitude & roast date on every bag" },
  { label: "SHADE-GROWN", value: "Under native forest canopy" },
];

function EstateLineMap() {
  return (
    <svg
      viewBox="0 0 280 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Line map showing Chikmagalur, Coorg, and Araku Valley in southern India"
      className="w-full h-auto"
    >
      {/* Minimalist southern peninsula coastline outline */}
      <path
        d="M52 24 L42 64 L58 118 L86 168 L116 196 L136 170 L158 124 L196 84 L244 46"
        stroke="#2C1E1A"
        strokeOpacity="0.28"
        strokeWidth="1.25"
        strokeLinecap="square"
      />

      {/* Dotted route connecting the three growing regions */}
      <path
        d="M78 106 L88 134 L208 66"
        stroke="#C85A32"
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />

      {/* Chikmagalur */}
      <rect
        x="73"
        y="101"
        width="10"
        height="10"
        fill="#C85A32"
        stroke="#2C1E1A"
        strokeWidth="1.25"
      />
      <text
        x="90"
        y="104"
        fill="#2C1E1A"
        className="font-mono"
        fontSize="9"
        fontWeight="500"
        letterSpacing="0.8"
      >
        CHIKMAGALUR
      </text>
      <text
        x="90"
        y="115"
        fill="#2C1E1A"
        fillOpacity="0.65"
        className="font-mono"
        fontSize="8"
      >
        1,100 M
      </text>

      {/* Coorg */}
      <rect
        x="83"
        y="129"
        width="10"
        height="10"
        fill="#7A8B74"
        stroke="#2C1E1A"
        strokeWidth="1.25"
      />
      <text
        x="100"
        y="138"
        fill="#2C1E1A"
        className="font-mono"
        fontSize="9"
        fontWeight="500"
        letterSpacing="0.8"
      >
        COORG · 1,000 M
      </text>

      {/* Araku Valley */}
      <rect
        x="203"
        y="61"
        width="10"
        height="10"
        fill="#2C1E1A"
        stroke="#2C1E1A"
        strokeWidth="1.25"
      />
      <text
        x="196"
        y="52"
        textAnchor="end"
        fill="#2C1E1A"
        className="font-mono"
        fontSize="9"
        fontWeight="500"
        letterSpacing="0.8"
      >
        ARAKU VALLEY
      </text>
      <text
        x="196"
        y="63"
        textAnchor="end"
        fill="#2C1E1A"
        fillOpacity="0.65"
        className="font-mono"
        fontSize="8"
      >
        900 M
      </text>
    </svg>
  );
}

export default function Story() {
  return (
    <section
      id="story"
      className="scroll-mt-16 md:scroll-mt-[72px] max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-24 border-b border-ink/20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left 5 cols: bordered pull-quote + SVG line map */}
        <div className="lg:col-span-5 border border-ink bg-sage/15 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <blockquote className="font-display italic font-semibold text-2xl sm:text-[1.75rem] leading-[1.25] text-ink">
            &ldquo;Shade-grown, hand-picked, and roasted the week you order
            it.&rdquo;
          </blockquote>

          <div className="border-t border-ink/20 pt-6">
            <p className="font-mono font-medium text-[11px] uppercase tracking-[0.08em] text-ink/70 mb-3">
              THREE HILL REGIONS · APPROX. ALTITUDE
            </p>
            <EstateLineMap />
          </div>
        </div>

        {/* Right 7 cols: heading, copy, mono facts */}
        <div className="lg:col-span-7 lg:pt-2 space-y-6">
          <p className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink/70">
            NO. 02 — THE ESTATES
          </p>

          <h2 className="font-display font-semibold text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-ink">
            We buy from <em className="italic">people</em> we&apos;ve met.
          </h2>

          <div className="space-y-4 font-sans text-base leading-[1.65] text-ink/85 max-w-2xl">
            <p>
              Kora started with a single trip to a Chikmagalur estate and a
              borrowed 1 kg roaster. Today we buy directly from growers in
              Chikmagalur, Coorg and Araku Valley, and pay above the local
              auction rate so the farms can keep planting shade trees.
            </p>
            <p>
              Every bag carries the estate, the altitude and the roast date. If
              we can&apos;t tell you where it grew, we don&apos;t sell it.
            </p>
          </div>

          <dl className="pt-4 border-t border-ink/20 divide-y divide-ink/20">
            {STORY_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
              >
                <dt className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink">
                  {fact.label}
                </dt>
                <dd className="font-sans text-sm text-ink/75">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
