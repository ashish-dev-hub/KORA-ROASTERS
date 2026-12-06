import { useEffect, useRef } from "react";
import { useEscape } from "../hooks/useEscape";
import { useScrollLock } from "../hooks/useScrollLock";

const MOBILE_LINKS = [
  { label: "Shop", href: "#shop", index: "01" },
  { label: "Our Story", href: "#story", index: "02" },
  { label: "Process", href: "#process", index: "03" },
  { label: "Visit", href: "#visit", index: "04" },
];

export default function MobileMenu({ open, onClose, returnFocusRef }) {
  const firstLinkRef = useRef(null);
  const wasOpenRef = useRef(false);

  useScrollLock(open);
  useEscape(onClose, open);

  useEffect(() => {
    if (open) {
      firstLinkRef.current?.focus();
    } else if (wasOpenRef.current) {
      returnFocusRef?.current?.focus({ preventScroll: true });
    }
    wasOpenRef.current = open;
  }, [open, returnFocusRef]);

  useEffect(() => {
    if (!open) return;

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    function handleResize() {
      if (mediaQuery.matches) {
        onClose();
      }
    }

    mediaQuery.addEventListener("change", handleResize);
    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="md:hidden fixed inset-x-0 top-16 bottom-0 z-30 bg-cream border-t border-ink flex flex-col justify-between px-6 py-8 overflow-y-auto"
    >
      <nav aria-label="Mobile" className="flex flex-col">
        {MOBILE_LINKS.map((link, idx) => (
          <a
            key={link.href}
            ref={idx === 0 ? firstLinkRef : undefined}
            href={link.href}
            onClick={onClose}
            className="flex items-baseline justify-between min-h-[44px] py-4 border-b border-ink/20 font-display font-semibold text-3xl text-ink hover:text-terracotta transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span>{link.label}</span>
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink/70">
              {link.index}
            </span>
          </a>
        ))}
      </nav>

      <div className="pt-6 border-t border-ink/20 font-mono text-xs uppercase tracking-[0.08em] text-ink/70">
        CHIKMAGALUR · COORG · ARAKU VALLEY
      </div>
    </div>
  );
}
