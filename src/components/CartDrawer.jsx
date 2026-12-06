import { useEffect, useRef, useState } from "react";
import { useCart } from "../context/CartContext";
import { useEscape } from "../hooks/useEscape";
import { useScrollLock } from "../hooks/useScrollLock";
import { cn, formatINR } from "../utils/format";
import CoffeeBag from "./CoffeeBag";

const FREE_SHIP_THRESHOLD = 999;

function CloseIcon() {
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
      <path d="M4.5 4.5 15.5 15.5" />
      <path d="M15.5 4.5 4.5 15.5" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <path d="M4.5 10h11" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <path d="M10 4.5v11" />
      <path d="M4.5 10h11" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d="M3.5 5.5h13" />
      <path d="M7.5 5.5V3.5h5v2" />
      <path d="M5.5 5.5l.75 11h7.5l.75-11" />
    </svg>
  );
}

function EmptyBagIllustration() {
  return (
    <svg
      width="72"
      height="88"
      viewBox="0 0 72 88"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className="text-ink/70 mx-auto mb-5"
      aria-hidden="true"
    >
      <path d="M12 10h48l2 8H10l2-8Z" />
      <path d="M10 18h52l3 60-5 4H12l-5-4 3-60Z" />
      <circle cx="36" cy="28" r="3" />
      <rect x="20" y="38" width="32" height="28" strokeDasharray="3 3" />
    </svg>
  );
}

function getFocusableElements(container) {
  if (!container) return [];
  const selectors = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    '[tabindex]:not([tabindex="-1"])',
  ].join(",");

  return Array.from(container.querySelectorAll(selectors)).filter(
    (el) => el.offsetParent !== null
  );
}

export default function CartDrawer({ open, onClose, returnFocusRef }) {
  const {
    lines,
    count,
    subtotal,
    remainingForFreeShip,
    incrementItem,
    decrementItem,
    removeItem,
  } = useCart();

  const [demoNotice, setDemoNotice] = useState(false);
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);
  const wasOpenRef = useRef(false);

  useScrollLock(open);
  useEscape(onClose, open);

  useEffect(() => {
    if (open) {
      closeButtonRef.current?.focus();
    } else {
      setDemoNotice(false);
      if (wasOpenRef.current) {
        returnFocusRef?.current?.focus({ preventScroll: true });
      }
    }
    wasOpenRef.current = open;
  }, [open, returnFocusRef]);

  useEffect(() => {
    if (lines.length === 0) {
      setDemoNotice(false);
    }
  }, [lines.length]);

  function handleKeyDown(event) {
    if (event.key !== "Tab" || !open) return;
    const focusable = getFocusableElements(panelRef.current);
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey) {
      if (document.activeElement === first || !panelRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last || !panelRef.current?.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleBrowseClick() {
    onClose();
    document.getElementById("shop")?.scrollIntoView();
  }

  const progressPercent = Math.min(
    100,
    Math.round((subtotal / FREE_SHIP_THRESHOLD) * 100)
  );

  return (
    <div
      className={cn(
        "fixed inset-0 z-50",
        open ? "pointer-events-auto" : "pointer-events-none"
      )}
      aria-hidden={!open}
    >
      {/* Overlay */}
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 bg-ink/50 transition-opacity duration-300 ease-out motion-reduce:transition-none",
          open ? "opacity-100" : "opacity-0"
        )}
      />

      {/* Slide-out drawer panel */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        onKeyDown={handleKeyDown}
        className={cn(
          "fixed top-0 right-0 bottom-0 w-[min(420px,100vw)] bg-cream border-l border-ink flex flex-col transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none",
          open ? "visible translate-x-0" : "invisible translate-x-full"
        )}
      >
        {/* Drawer header */}
        <div className="px-6 py-4 border-b border-ink flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h2
              id="cart-drawer-title"
              className="font-display font-semibold text-2xl text-ink"
            >
              Your bag
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink/70">
              {String(count).padStart(2, "0")} {count === 1 ? "bag" : "bags"}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 text-ink hover:text-terracotta transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Free-shipping progress */}
        {lines.length > 0 && (
          <div className="px-6 py-3 border-b border-ink/20 bg-sage/10">
            <p className="font-mono text-xs text-ink mb-2">
              {remainingForFreeShip > 0
                ? `${formatINR(remainingForFreeShip)} away from free shipping`
                : "Free shipping unlocked"}
            </p>
            <div className="h-2 w-full border border-ink bg-cream">
              <div
                className="h-full bg-terracotta transition-[width] duration-200 ease-out motion-reduce:transition-none"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Body: empty state or line items */}
        {lines.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
            <EmptyBagIllustration />
            <h3 className="font-display font-semibold text-2xl text-ink mb-2">
              Your bag is empty.
            </h3>
            <p className="font-sans text-sm text-ink/70 mb-6 max-w-xs">
              Pick a roast and it&apos;ll show up here.
            </p>
            <button
              type="button"
              onClick={handleBrowseClick}
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 bg-terracotta text-cream border border-ink rounded font-sans font-medium text-sm transition-transform duration-150 ease-out hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Browse the beans
            </button>
          </div>
        ) : (
          <ul className="flex-1 overflow-y-auto divide-y divide-ink/20 px-6">
            {lines.map((line) => {
              const atMax = line.qty >= 10;
              return (
                <li key={line.id} className="py-5 flex gap-4 items-start">
                  <div className="w-14 shrink-0 bg-sage/20 border border-ink/20 p-1.5">
                    <CoffeeBag
                      tone={line.bag}
                      name={line.name}
                      roast={line.roast}
                      weight={line.weight}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display font-semibold text-base text-ink leading-snug">
                          {line.name}
                        </h3>
                        <p className="font-mono text-xs text-ink/70 mt-0.5">
                          {line.estate} · {line.weight}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(line.id)}
                        aria-label={`Remove ${line.name} from bag`}
                        className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mt-2 -mr-2 text-ink/70 hover:text-terracotta transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                      >
                        <TrashIcon />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-ink">
                        <button
                          type="button"
                          onClick={() => decrementItem(line.id)}
                          aria-label={`Decrease quantity of ${line.name}`}
                          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-ink hover:bg-ink/5 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink"
                        >
                          <MinusIcon />
                        </button>
                        <span
                          className="font-mono text-sm text-ink w-8 text-center"
                          aria-live="polite"
                        >
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => incrementItem(line.id)}
                          disabled={atMax}
                          aria-disabled={atMax}
                          aria-label={`Increase quantity of ${line.name}`}
                          className={cn(
                            "inline-flex items-center justify-center min-w-[44px] min-h-[44px] text-ink transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink",
                            atMax
                              ? "opacity-40 cursor-not-allowed"
                              : "hover:bg-ink/5"
                          )}
                        >
                          <PlusIcon />
                        </button>
                      </div>

                      <span className="font-mono font-medium text-sm text-ink">
                        {formatINR(line.lineTotal)}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* Sticky footer (hidden in empty state) */}
        {lines.length > 0 && (
          <div className="px-6 py-5 border-t border-ink bg-cream space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="font-sans font-medium text-sm text-ink">
                Subtotal
              </span>
              <span className="font-mono font-medium text-lg text-ink">
                {formatINR(subtotal)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setDemoNotice(true)}
              className="w-full min-h-[44px] px-6 py-3 bg-terracotta text-cream border border-ink rounded font-sans font-medium text-base transition-colors duration-150 hover:bg-terracotta/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Checkout
            </button>

            {demoNotice && (
              <p
                role="status"
                aria-live="polite"
                className="font-mono text-xs text-ink/80 bg-sage/20 border border-ink/20 px-3 py-2"
              >
                This is a demo store, so checkout is turned off.
              </p>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
