import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";
import { CtaBand } from "@/components/ui/cta-band";
import { Eyebrow } from "@/components/ui/eyebrow";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: "Get to know ANITHIUM, an independent technology practice connecting engineering, applied AI and product thinking.",
  alternates: { canonical: `${siteConfig.url}/about` },
  openGraph: { title: "About ANITHIUM", description: "Independent thinking. Intentional building.", url: `${siteConfig.url}/about`, type: "website" }
};

const values = [
  { icon: Compass, index: "01", title: "Clarity over noise", text: "Understand the problem and make deliberate choices instead of adding complexity for its own sake." },
  { icon: Layers3, index: "02", title: "Systems over shortcuts", text: "Think beyond a single screen or feature. Consider the architecture, operations and people around it." },
  { icon: ShieldCheck, index: "03", title: "Trust by design", text: "Treat security, privacy, accessibility and reliability as part of the work from the beginning." }
];

export default function AboutPage() {
  return <PageLayout>
    <PageIntro eyebrow="About / ANITHIUM" title={<>Independent thinking.<br /><span className="text-brand">Intentional building.</span></>} description="ANITHIUM is an independent technology practice connecting software engineering, applied intelligence and digital product development." note="Curious by nature. Precise by design." />

    <section className="bg-surface py-16 md:py-24">
      <div className="mx-auto grid max-w-[var(--content-width)] gap-12 px-[var(--page-gutter)] md:grid-cols-[0.55fr_1.45fr]">
        <div><Eyebrow>01 / Why we exist</Eyebrow><p className="mt-5 max-w-[12rem] text-xs leading-6 text-muted">A point of view on useful technology.</p></div>
        <div>
          <h2 className="max-w-4xl text-3xl leading-[1.08] font-semibold tracking-[-0.055em] sm:text-5xl">Technology should make meaningful work more possible — not make the simple things harder.</h2>
          <p className="mt-8 max-w-2xl text-sm leading-8 text-muted">We bring an engineering mindset to products and systems: understand the context, make the trade-offs visible, build with care and keep learning from what happens in the real world. Our work includes services for problems worth solving and independent products shaped by our own experiments.</p>
          <Link href="/capabilities" className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand transition-colors hover:gap-3">Explore our capabilities <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>

    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]">
        <div className="flex flex-wrap items-end justify-between gap-5"><div><Eyebrow>02 / What guides the work</Eyebrow><h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">Principles before patterns.</h2></div><Sparkles size={25} strokeWidth={1.4} className="text-brand" aria-hidden="true" /></div>
        <div className="mt-10 grid border-l border-t border-border md:grid-cols-3">
          {values.map(({ icon: Icon, ...value }) => <article key={value.index} className="flex min-h-72 flex-col border-b border-r border-border p-7 sm:p-9">
            <div className="flex items-center justify-between"><span className="text-xs font-semibold text-brand">{value.index}</span><Icon size={24} className="text-brand" strokeWidth={1.5} aria-hidden="true" /></div>
            <div className="mt-auto pt-12"><h3 className="text-xl font-semibold tracking-[-0.04em]">{value.title}</h3><p className="mt-3 text-sm leading-7 text-muted">{value.text}</p></div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="border-y border-border bg-brand-soft py-14 md:py-20">
      <div className="mx-auto grid max-w-[var(--content-width)] gap-8 px-[var(--page-gutter)] md:grid-cols-[0.55fr_1.45fr]">
        <Eyebrow>03 / What we make room for</Eyebrow>
        <div><h2 className="max-w-3xl text-2xl leading-tight font-semibold tracking-[-0.05em] sm:text-4xl">Thoughtful engineering. Useful intelligence. Products with a point of view.</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-muted">These are connected parts of one practice: solving real problems with technology, then applying what we learn to the products we build.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/capabilities" className="inline-flex min-h-11 items-center gap-2 border border-brand/25 px-4 text-xs font-semibold text-brand hover:bg-brand hover:text-white">Capabilities <ArrowUpRight size={14} aria-hidden="true" /></Link><Link href="/products" className="inline-flex min-h-11 items-center gap-2 border border-brand/25 px-4 text-xs font-semibold text-brand hover:bg-brand hover:text-white">Our products <ArrowUpRight size={14} aria-hidden="true" /></Link></div></div>
      </div>
    </section>
    <CtaBand title="Good work starts with a good conversation." description="Share the challenge, the idea or the question you are working through." />
  </PageLayout>;
}
