const SHOP_LINKS = [
  { label: "All beans", roast: "All" },
  { label: "Light", roast: "Light" },
  { label: "Medium", roast: "Medium" },
  { label: "Dark", roast: "Dark" },
];

const VISIT_LINKS = [
  { label: "Tasting room", href: "#visit" },
  { label: "Hours", href: "#visit" },
  { label: "Cupping Saturdays", href: "#visit" },
];

export default function Footer({ onSelectRoast }) {
  return (
    <footer className="bg-ink text-cream border-t border-ink overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand blurb */}
          <div className="space-y-3">
            <div className="inline-flex items-baseline gap-2">
              <span className="font-display font-bold text-2xl text-cream">
                Kora
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream/70">
                ROASTERS
              </span>
            </div>
            <p className="font-sans text-sm leading-[1.6] text-cream/75 max-w-xs">
              Small-batch single-origin coffee from Chikmagalur, Coorg and Araku
              Valley. Roasted weekly in Bengaluru.
            </p>
          </div>

          {/* Col 2: Shop */}
          <div>
            <h3 className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-cream/60 mb-4">
              Shop
            </h3>
            <ul className="space-y-1">
              {SHOP_LINKS.map((item) => (
                <li key={item.roast}>
                  <button
                    type="button"
                    onClick={() => onSelectRoast?.(item.roast)}
                    className="inline-flex items-center min-h-[44px] font-sans text-sm text-cream/85 hover:text-terracotta transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Visit */}
          <div>
            <h3 className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-cream/60 mb-4">
              Visit
            </h3>
            <ul className="space-y-1">
              {VISIT_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex items-center min-h-[44px] font-sans text-sm text-cream/85 hover:text-terracotta transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-cream/60 mb-4">
              Contact
            </h3>
            <ul className="space-y-1">
              <li>
                <a
                  href="mailto:hello@kora-roasters.example"
                  className="inline-flex items-center min-h-[44px] font-mono text-xs text-cream/85 hover:text-terracotta transition-colors duration-150 break-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                >
                  hello@kora-roasters.example
                </a>
              </li>
              <li>
                <a
                  href="tel:+918040000000"
                  className="inline-flex items-center min-h-[44px] font-mono text-xs text-cream/85 hover:text-terracotta transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                >
                  +91 80 4000 0000
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Lavelle+Road+Bengaluru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] font-sans text-sm text-cream/85 hover:text-terracotta transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
                >
                  Get directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/20 pt-6 mt-12">
          <p className="font-mono text-xs text-cream/70">
            © 2026 Kora Roasters. A student project built for the Vyonex Winter
            Cohort assessment.
          </p>
        </div>
      </div>

      {/* Oversized partially cropped editorial wordmark */}
      <div
        aria-hidden="true"
        className="max-w-[1280px] mx-auto px-6 md:px-12 select-none pointer-events-none"
      >
        <p className="font-display font-bold text-[clamp(5.5rem,18vw,14rem)] leading-[0.75] tracking-[-0.03em] text-cream/10 -mb-3 sm:-mb-6">
          Kora
        </p>
      </div>
    </footer>
  );
}
