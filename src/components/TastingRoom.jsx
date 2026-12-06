import { cn } from "../utils/format";
import Newsletter from "./Newsletter";

const HOURS = [
  { label: "Mon", hours: "Closed", matches: (day) => day === 1 },
  {
    label: "Tue–Fri",
    hours: "8:00 am – 7:00 pm",
    matches: (day) => day >= 2 && day <= 5,
  },
  {
    label: "Sat–Sun",
    hours: "8:00 am – 9:00 pm",
    matches: (day) => day === 0 || day === 6,
  },
];

export default function TastingRoom() {
  const today = new Date().getDay();

  return (
    <section
      id="visit"
      className="scroll-mt-16 md:scroll-mt-[72px] max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-24"
    >
      <div className="mb-10">
        <p className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink/70 mb-2">
          NO. 04 — TASTING ROOM
        </p>
        <h2 className="font-display font-semibold text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-ink">
          Come and taste it <em className="italic">first.</em>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Tasting room info card */}
        <div className="lg:col-span-7 border border-ink bg-cream p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div>
              <p className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink/70 mb-2">
                ADDRESS
              </p>
              <p className="font-sans text-base leading-[1.6] text-ink">
                Kora Tasting Room, 14 Lavelle Cross Lane, Bengaluru, Karnataka
                560001
              </p>
            </div>

            <div>
              <p className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink/70 mb-2">
                HOURS
              </p>
              <div className="border-t border-ink/20 divide-y divide-ink/20">
                {HOURS.map((row) => {
                  const isToday = row.matches(today);
                  return (
                    <div
                      key={row.label}
                      className={cn(
                        "py-3 flex items-center justify-between gap-4 font-mono text-xs",
                        isToday && "bg-sage/20 px-3 -mx-3"
                      )}
                    >
                      <span className="flex items-center gap-2 font-medium text-ink">
                        <span>{row.label}</span>
                        {isToday && (
                          <span className="px-1.5 py-0.5 bg-terracotta text-cream text-[10px] uppercase tracking-[0.08em]">
                            Today
                          </span>
                        )}
                      </span>
                      <span className="text-ink/80">{row.hours}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="font-sans text-sm leading-[1.6] text-ink/80 border-l-2 border-terracotta pl-4">
              Free cupping every Saturday at 11:00 am. Walk-ins welcome.
            </p>
          </div>

          <div className="pt-6 border-t border-ink/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1 font-mono text-xs text-ink/80">
              <a
                href="tel:+918040000000"
                className="inline-flex items-center min-h-[44px] hover:text-terracotta underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                +91 80 4000 0000
              </a>
              <a
                href="mailto:hello@kora-roasters.example"
                className="inline-flex items-center min-h-[44px] hover:text-terracotta underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink break-all"
              >
                hello@kora-roasters.example
              </a>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Lavelle+Road+Bengaluru"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 bg-transparent text-ink border border-ink rounded font-sans font-medium text-sm transition-all duration-150 ease-out hover:-translate-y-px hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink shrink-0"
            >
              Get directions
            </a>
          </div>
        </div>

        {/* Right: Newsletter */}
        <div className="lg:col-span-5">
          <Newsletter />
        </div>
      </div>
    </section>
  );
}
