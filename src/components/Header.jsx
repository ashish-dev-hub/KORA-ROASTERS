import { useCart } from "../context/CartContext";

const NAV_LINKS = [
  { label: "Shop", href: "#shop" },
  { label: "Our Story", href: "#story" },
  { label: "Process", href: "#process" },
  { label: "Visit", href: "#visit" },
];

function BagIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d="M4 6.5h12l-1 11H5l-1-11Z" />
      <path d="M7.25 6.5V5a2.75 2.75 0 0 1 5.5 0v1.5" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
    >
      {open ? (
        <>
          <path d="M4.5 4.5 15.5 15.5" />
          <path d="M15.5 4.5 4.5 15.5" />
        </>
      ) : (
        <>
          <path d="M3 5.5h14" />
          <path d="M3 10h14" />
          <path d="M3 14.5h14" />
        </>
      )}
    </svg>
  );
}

export default function Header({
  onOpenCart,
  cartOpen = false,
  cartButtonRef,
  menuOpen,
  onToggleMenu,
  menuButtonRef,
}) {
  const { count } = useCart();
  const badgeLabel = count > 9 ? "9+" : String(count);

  return (
    <header className="sticky top-0 z-40 h-16 md:h-[72px] bg-cream border-b border-ink">
      <div className="max-w-[1280px] mx-auto h-full px-6 md:px-12 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-baseline gap-2 min-h-[44px] py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <span className="font-display font-bold text-2xl leading-none tracking-tight text-ink">
            Kora
          </span>
          <span className="font-mono font-medium text-[10px] leading-none uppercase tracking-[0.14em] text-ink/70">
            ROASTERS
          </span>
          <span
            className="w-1.5 h-1.5 bg-sage inline-block self-center"
            aria-hidden="true"
          />
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans font-medium text-sm text-ink py-2 hover:underline underline-offset-4 decoration-1 decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            ref={cartButtonRef}
            type="button"
            onClick={onOpenCart}
            aria-expanded={cartOpen}
            aria-label={
              count > 0
                ? `Open shopping bag, ${count} ${count === 1 ? "item" : "items"}`
                : "Open shopping bag"
            }
            className="relative inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-ink hover:text-terracotta transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <BagIcon />
            {count > 0 && (
              <span className="absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 bg-terracotta text-cream font-mono font-medium text-[10px] leading-[18px] text-center rounded-sm">
                {badgeLabel}
              </span>
            )}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-ink hover:text-terracotta transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>
    </header>
  );
}
