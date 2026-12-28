import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const focusAreas = [
  { number: "01", title: "Digital engineering", detail: "Web platforms, full-stack systems and dependable digital foundations." },
  { number: "02", title: "Applied intelligence", detail: "Useful AI experiences, automation and connected workflows." },
  { number: "03", title: "Our own products", detail: "Independent tools shaped around real problems and better ways of working." }
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <div className="mx-auto flex min-h-screen max-w-[var(--content-width)] flex-col px-[var(--page-gutter)]">
        <header className="flex items-center justify-between border-b border-border py-6">
          <Link href="/" aria-label="ANITHIUM home" className="text-sm font-bold tracking-[0.2em]">
            ANITHIUM<span className="text-brand">.</span>
          </Link>
          <span className="hidden text-[11px] font-medium tracking-[0.18em] text-muted sm:block">
            INDEPENDENT TECHNOLOGY PRACTICE
          </span>
          <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-strong">
            Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </header>

        <section className="grid flex-1 items-center gap-14 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
          <div className="relative z-10">
            <p className="mb-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-2 w-2 rounded-full bg-brand" />
              Software · AI · Independent products
            </p>
            <h1 className="max-w-4xl text-[clamp(3.6rem,8vw,7.8rem)] leading-[0.91] font-semibold tracking-[-0.075em]">
              Build with
              <br />
              <span className="text-brand">intention.</span>
              <br />
              Move what&apos;s next.
            </h1>
            <p className="mt-9 max-w-xl text-base leading-8 text-muted sm:text-lg">
              We bring engineering thinking and product curiosity together to create
              digital systems that solve meaningful problems — and keep getting better.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/capabilities" className="inline-flex items-center gap-3 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-strong">
                Explore what we do <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/about" className="inline-flex items-center gap-2 px-3 py-3.5 text-sm font-semibold text-foreground hover:text-brand">
                Get to know us <ArrowDownRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div aria-label="Abstract ANITHIUM brand composition" className="relative mx-auto aspect-[0.9] w-full max-w-[30rem] overflow-hidden rounded-[2rem] bg-dark p-7 text-[#F3F1EA] sm:p-10">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#52716A]/50" />
            <div className="absolute -right-8 -top-8 h-52 w-52 rounded-full border border-[#52716A]/50" />
            <div className="absolute right-10 top-10 h-32 w-32 rounded-full bg-brand" />
            <div className="absolute -bottom-16 -left-10 h-64 w-64 rotate-[-28deg] rounded-[3rem] border-[24px] border-[#D6F36A]" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-[#B6C9C1]">
                <span>AN / 001</span>
                <span>IDEAS INTO SYSTEMS</span>
              </div>
              <div>
                <p className="mb-3 text-xs tracking-[0.18em] text-[#B6C9C1]">A PRACTICE OF MAKING</p>
                <p className="max-w-xs text-5xl leading-[0.95] font-semibold tracking-[-0.06em] sm:text-6xl">
                  Think<br />clearly.<br /><span className="text-accent">Build boldly.</span>
                </p>
              </div>
              <div className="flex items-end justify-between border-t border-dark-border pt-5">
                <span className="text-xs text-[#B6C9C1]">Engineering / Intelligence / Products</span>
                <ArrowUpRight className="text-accent" size={22} aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-8 border-t border-border py-12 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">What we focus on</p>
            <h2 className="mt-4 max-w-xs text-3xl leading-tight font-semibold tracking-[-0.05em]">
              Good ideas deserve good engineering.
            </h2>
          </div>
          <div className="grid gap-0 sm:grid-cols-3">
            {focusAreas.map((area) => (
              <article key={area.number} className="border-t border-border py-5 sm:border-l sm:border-t-0 sm:pl-5">
                <span className="text-xs font-semibold text-brand">{area.number}</span>
                <h3 className="mt-5 text-lg font-semibold tracking-[-0.03em]">{area.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{area.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-6 text-xs text-muted">
          <span>© {new Date().getFullYear()} ANITHIUM</span>
          <span>Made with intent. anithium.com</span>
        </footer>
      </div>
    </main>
  );
}
