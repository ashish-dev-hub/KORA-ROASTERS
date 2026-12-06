export default function Footer() {
  return (
    <footer className="bg-ink text-cream border-t border-ink py-12 px-6 md:px-12">
      <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <span className="font-display font-bold text-xl">Kora Roasters</span>
        <p className="font-mono text-xs text-cream/70">
          © 2026 Kora Roasters.
        </p>
      </div>
    </footer>
  );
}
