export default function HomePage() {
  return (
    <main className="min-h-screen px-[var(--page-gutter)] py-10">
      <div className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-[var(--content-width)] flex-col">
        <header className="flex items-center justify-between border-b border-border pb-5">
          <span className="text-sm font-semibold tracking-[0.22em]">ANITHIUM</span>
          <span className="text-xs tracking-[0.12em] text-muted">INDEPENDENT TECHNOLOGY PRACTICE</span>
        </header>
        <section className="flex flex-1 flex-col justify-center py-24">
          <p className="mb-8 text-xs uppercase tracking-[0.24em] text-muted">Software · Applied AI · Digital Products</p>
          <h1 className="max-w-5xl text-6xl leading-[0.98] font-medium tracking-[-0.065em] sm:text-7xl md:text-8xl">
            Engineering<br />what comes next.
          </h1>
          <p className="mt-10 max-w-xl text-base leading-7 text-muted sm:text-lg">
            A new digital home for ANITHIUM is taking shape. Thoughtful software,
            applied intelligence and products built with intent.
          </p>
        </section>
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-xs text-muted">
          <span>© {new Date().getFullYear()} ANITHIUM</span>
          <span>anithium.com</span>
        </footer>
      </div>
    </main>
  );
}
