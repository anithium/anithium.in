import type { Metadata } from "next";
import { Search, DraftingCompass, Code2, RefreshCw } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";
import { CtaBand } from "@/components/ui/cta-band";

export const metadata: Metadata = { title: "Approach", description: "Explore the ANITHIUM approach to understanding, designing, engineering and improving digital systems." };

const steps = [
  { icon: Search, number: "01", title: "Understand", description: "We begin with context: the people involved, the problem to solve, existing systems, constraints and the outcome that would make a difference.", output: "Shared problem definition" },
  { icon: DraftingCompass, number: "02", title: "Shape", description: "We turn the problem into a considered plan — scope, experience, architecture, data boundaries, risks and a sequence of useful milestones.", output: "A practical technical direction" },
  { icon: Code2, number: "03", title: "Build", description: "We implement in focused increments, validate important user journeys and keep quality, accessibility and security in the engineering loop.", output: "Working, reviewable increments" },
  { icon: RefreshCw, number: "04", title: "Improve", description: "We learn from testing and real use, address operational needs and make the next set of improvements based on evidence.", output: "A path for ongoing improvement" }
];

export default function ApproachPage() {
  return <PageLayout>
    <PageIntro eyebrow="Approach / How we work" title={<>From a good question<br />to a <span className="text-brand">better system.</span></>} description="Good outcomes rarely come from rushing straight to implementation. We use a clear, iterative process that makes the important decisions visible." note="Understand · Shape · Build · Improve" />
    <section className="bg-surface py-16 md:py-24"><div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]"><div className="border-t border-border">{steps.map(({ icon: Icon, ...step }) => <article key={step.number} className="grid gap-6 border-b border-border py-9 md:grid-cols-[5rem_0.8fr_1.2fr] md:items-start md:py-12"><span className="text-xs font-semibold tracking-[0.15em] text-brand">{step.number}</span><div><Icon size={25} strokeWidth={1.5} className="text-brand" aria-hidden="true" /><h2 className="mt-5 text-2xl font-semibold tracking-[-0.045em]">{step.title}</h2></div><div><p className="max-w-xl text-sm leading-7 text-muted">{step.description}</p><p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.15em] text-brand">Focus / {step.output}</p></div></article>)}</div></div></section>
    <CtaBand title="Have an early-stage idea or a complex system?" description="We can help make the next step clearer, whether that means a focused build or a wider engineering conversation." />
  </PageLayout>;
}
