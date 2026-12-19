export default function Footer() {
  return (
    <footer className="bg-ink px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 text-paper sm:px-8">
      <div className="mx-auto max-w-6xl border-t border-paper/10 pt-8">
        <p aria-hidden="true" className="text-center font-display text-[13vw] leading-none text-paper/10 sm:text-7xl">
          being_frzi
        </p>
        <div className="mx-auto mt-6 max-w-md text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest2 text-paper/45">
            Alwar, Rajasthan
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-paper/65">
            Tech guy from Alwar, Rajasthan. I tinker with small web tools and
            ship them when they actually work.
          </p>
        </div>
      </div>
      <div className="mx-auto mt-6 flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <span
          aria-hidden="true"
          className="font-mono text-[10px] tracking-[0.5em] text-paper/40"
        >
          |||‖|‖|||‖||‖|||
        </span>
        <nav aria-label="Footer" className="flex items-center gap-1">
          <a href="/" className="flex min-h-11 items-center rounded-full px-3 font-mono text-[10px] uppercase tracking-widest2 text-paper/55 transition-colors hover:text-paper">
            Home
          </a>
          <a href="/work" className="flex min-h-11 items-center rounded-full px-3 font-mono text-[10px] uppercase tracking-widest2 text-paper/55 transition-colors hover:text-paper">
            Work
          </a>
          <a href="/#connect" className="flex min-h-11 items-center rounded-full px-3 font-mono text-[10px] uppercase tracking-widest2 text-paper/55 transition-colors hover:text-paper">
            Message
          </a>
        </nav>
        <p className="font-mono text-[10px] uppercase tracking-widest2 text-paper/40">
          &copy; 2026 Ankit &middot; being_frzi
        </p>
      </div>
    </footer>
  );
}
