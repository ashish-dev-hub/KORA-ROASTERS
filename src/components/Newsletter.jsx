import { useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(value) {
  const trimmed = value.trim();
  if (!trimmed) {
    return "Please enter your email.";
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return "That email doesn't look right.";
  }
  return "";
}

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [hasAttempted, setHasAttempted] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  function handleChange(event) {
    const next = event.target.value;
    setEmail(next);
    if (hasAttempted) {
      setError(validateEmail(next));
    }
  }

  function handleBlur() {
    if (hasAttempted) {
      setError(validateEmail(email));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (subscribed) return;

    setHasAttempted(true);
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setSubscribed(true);
  }

  return (
    <div className="border border-ink bg-sage/20 p-6 sm:p-8 flex flex-col justify-between h-full">
      <div>
        <p className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-ink/70 mb-2">
          NEWSLETTER
        </p>
        <h3 className="font-display font-semibold text-2xl sm:text-3xl leading-[1.15] text-ink mb-3">
          One email a month. Mostly about coffee.
        </h3>
        <p className="font-sans text-sm leading-[1.6] text-ink/80 mb-6">
          New lots, brew recipes, and the occasional discount. Unsubscribe
          anytime.
        </p>
      </div>

      {subscribed ? (
        <div
          role="status"
          aria-live="polite"
          className="border border-ink bg-cream p-5"
        >
          <p className="font-mono font-medium text-xs uppercase tracking-[0.08em] text-terracotta mb-1">
            SUBSCRIBED
          </p>
          <p className="font-sans text-sm text-ink">
            You&apos;re on the list. First email arrives next month.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <div>
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "newsletter-error" : undefined}
              className="w-full min-h-[44px] px-4 py-2.5 bg-cream text-ink placeholder:text-ink/50 border border-ink rounded font-sans text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            />
            <p
              id="newsletter-error"
              aria-live="polite"
              className="mt-1.5 min-h-[1.25rem] font-mono text-xs text-terracotta"
            >
              {error}
            </p>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto min-h-[44px] px-6 py-3 bg-terracotta text-cream border border-ink rounded font-sans font-medium text-base transition-colors duration-150 hover:bg-terracotta/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
