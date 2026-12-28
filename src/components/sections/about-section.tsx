import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-surface py-24 md:py-32">
      <div className="mx-auto grid max-w-[var(--content-width)] gap-10 px-[var(--page-gutter)] md:grid-cols-[0.65fr_1.35fr]">
        <div><Eyebrow>A little about us</Eyebrow><p className="mt-5 text-xs font-medium tracking-[0.12em] text-muted">INDEPENDENT BY DESIGN</p></div>
        <div><h2 className="max-w-4xl text-4xl leading-[1.04] font-semibold tracking-[-0.06em] sm:text-6xl">ANITHIUM is an independent technology practice connecting <span className="text-brand">engineering, intelligence and product thinking.</span></h2><p className="mt-8 max-w-2xl text-sm leading-8 text-muted sm:text-base">We care about how things work, why they matter and what they make possible. Our work spans custom software and applied AI, alongside tools we are developing under our own name.</p><Link href="https://www.linkedin.com/company/anithium/" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-strong">More about ANITHIUM on LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
      </div>
    </section>
  );
}
