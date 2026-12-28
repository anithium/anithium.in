import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute -right-44 top-8 -z-10 size-[34rem] rounded-full border border-brand/10 lg:right-[-8rem] lg:top-[-5rem]" />
      <div className="pointer-events-none absolute -right-24 top-28 -z-10 size-[23rem] rounded-full border border-brand/10 lg:right-[-1rem]" />
      <div className="mx-auto grid max-w-[var(--content-width)] items-center gap-14 px-[var(--page-gutter)] pb-24 pt-20 md:pb-28 md:pt-28 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
        <div className="relative z-10">
          <Eyebrow>Software / Intelligence / Products</Eyebrow>
          <h1 className="mt-8 max-w-4xl text-[clamp(3.7rem,8vw,8.1rem)] leading-[0.88] font-semibold tracking-[-0.078em]">
            Engineering<br />
            <span className="text-brand">what&apos;s next.</span>
          </h1>
          <p className="mt-8 max-w-[34rem] text-[15px] leading-8 text-muted sm:text-lg sm:leading-9">
            We design and build thoughtful digital systems — from custom software
            and applied AI to independent products made to solve real problems.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link href="#capabilities" className="inline-flex items-center gap-3 rounded-full bg-brand px-6 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_-16px_rgba(23,107,99,0.7)] transition-all hover:-translate-y-1 hover:bg-brand-strong">
              Explore our capabilities <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a href="#about" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-brand">
              The Anithium approach <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            <span>Independent thinking</span>
            <span>Engineering-led</span>
            <span>Built with intent</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem]">
          <div className="relative aspect-[0.92] overflow-hidden rounded-[1.8rem] bg-dark p-7 text-[#F3F1EA] sm:p-10">
            <div className="absolute -right-20 -top-16 size-72 rounded-full border border-[#52716A]/60" />
            <div className="absolute -right-3 top-4 size-52 rounded-full border border-[#52716A]/60" />
            <div className="absolute right-12 top-16 size-28 rounded-full bg-brand" />
            <div className="absolute -bottom-20 -left-12 size-64 rotate-[-28deg] rounded-[3rem] border-[22px] border-accent" />
            <div className="absolute bottom-14 right-8 h-24 w-24 rotate-45 border border-[#52716A]/70" />
            <div className="relative flex h-full min-h-[27rem] flex-col justify-between sm:min-h-[32rem]">
              <div className="flex items-center justify-between text-[9px] font-medium tracking-[0.2em] text-[#B6C9C1]">
                <span>AN / 001</span><span>IDEAS INTO SYSTEMS</span>
              </div>
              <div className="relative">
                <p className="mb-4 text-[10px] tracking-[0.2em] text-[#B6C9C1]">A PRACTICE OF MAKING</p>
                <p className="text-5xl leading-[0.91] font-semibold tracking-[-0.07em] sm:text-6xl">
                  Think<br />clearly.<br /><span className="text-accent">Build boldly.</span>
                </p>
              </div>
              <div className="flex items-end justify-between border-t border-dark-border pt-5">
                <span className="max-w-[13rem] text-[10px] leading-5 text-[#B6C9C1]">Engineering / Intelligence / Independent products</span>
                <span className="grid size-10 place-items-center rounded-full bg-accent text-dark"><ArrowUpRight size={19} aria-hidden="true" /></span>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-full border border-border bg-surface px-5 py-3 text-[10px] font-semibold tracking-[0.12em] text-foreground shadow-lg sm:block">
            CURIOUS BY NATURE. PRECISE BY DESIGN.
          </div>
        </div>
      </div>
    </section>
  );
}
