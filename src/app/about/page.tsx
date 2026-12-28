import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Layers3, ShieldCheck } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";
import { CtaBand } from "@/components/ui/cta-band";

export const metadata: Metadata = { title: "About", description: "Get to know ANITHIUM, an independent technology practice connecting engineering, applied intelligence and product thinking." };

const values = [
  { icon: Compass, title: "Clarity over noise", text: "Understand the problem and make deliberate choices instead of adding complexity for its own sake." },
  { icon: Layers3, title: "Systems over shortcuts", text: "Think beyond a single screen or feature. Consider the architecture, operations and people around it." },
  { icon: ShieldCheck, title: "Trust by design", text: "Treat security, privacy, accessibility and reliability as part of the work from the beginning." }
];

export default function AboutPage() {
  return <PageLayout>
    <PageIntro eyebrow="About / ANITHIUM" title={<>Independent thinking.<br /><span className="text-brand">Intentional building.</span></>} description="ANITHIUM is an independent technology practice connecting software engineering, applied intelligence and digital product development." note="Curious by nature. Precise by design." />
    <section className="bg-surface py-16 md:py-24"><div className="mx-auto grid max-w-[var(--content-width)] gap-12 px-[var(--page-gutter)] md:grid-cols-[0.55fr_1.45fr]"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">Why we exist</p><div><h2 className="max-w-4xl text-3xl leading-[1.08] font-semibold tracking-[-0.055em] sm:text-5xl">Technology should make meaningful work more possible — not make the simple things harder.</h2><p className="mt-8 max-w-2xl text-sm leading-8 text-muted">We bring an engineering mindset to products and systems: understand the context, make the trade-offs visible, build with care and keep learning from what happens in the real world. Our work includes services for problems worth solving and independent products shaped by our own experiments.</p><Link href="/capabilities" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand">Explore our capabilities <ArrowUpRight size={16} aria-hidden="true" /></Link></div></div></section>
    <section className="bg-background py-16 md:py-24"><div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">What guides the work</p><div className="mt-10 grid border-l border-t border-border md:grid-cols-3">{values.map(({ icon: Icon, title, text }, index) => <article key={title} className="border-b border-r border-border p-7 sm:p-9"><span className="text-xs font-semibold text-brand">0{index + 1}</span><Icon size={25} className="mt-10 text-brand" strokeWidth={1.5} aria-hidden="true" /><h3 className="mt-6 text-xl font-semibold tracking-[-0.04em]">{title}</h3><p className="mt-3 text-sm leading-7 text-muted">{text}</p></article>)}</div></div></section>
    <CtaBand title="Good work starts with a good conversation." description="Share the challenge, the idea or the question you are working through." />
  </PageLayout>;
}
