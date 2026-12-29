import type { Metadata } from "next";
import Link from "next/link";
import { Search, DraftingCompass, Code2, RefreshCw, ArrowUpRight } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";
import { CtaBand } from "@/components/ui/cta-band";
import { Eyebrow } from "@/components/ui/eyebrow";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Approach",
  description: "Explore the ANITHIUM approach to understanding, designing, engineering and improving digital systems.",
  alternates: { canonical: `${siteConfig.url}/approach` },
  openGraph: { title: "Our approach | ANITHIUM", description: "Understand. Shape. Build. Improve.", url: `${siteConfig.url}/approach`, type: "website" }
};

const steps = [
  { icon: Search, number: "01", title: "Understand", description: "We begin with context: the people involved, the problem to solve, existing systems, constraints and the outcome that would make a difference.", output: "Shared problem definition", questions: ["Who is experiencing the problem?", "What does success need to change?", "Which constraints are real?"] },
  { icon: DraftingCompass, number: "02", title: "Shape", description: "We turn the problem into a considered plan — scope, experience, architecture, data boundaries, risks and a sequence of useful milestones.", output: "A practical technical direction", questions: ["What is the smallest useful scope?", "Which trade-offs matter most?", "How will the system fit its context?"] },
  { icon: Code2, number: "03", title: "Build", description: "We implement in focused increments, validate important user journeys and keep quality, accessibility and security in the engineering loop.", output: "Working, reviewable increments", questions: ["Can the work be reviewed and tested?", "Are failure paths considered?", "Is quality visible throughout?"] },
  { icon: RefreshCw, number: "04", title: "Improve", description: "We learn from testing and real use, address operational needs and make the next set of improvements based on evidence.", output: "A path for ongoing improvement", questions: ["What does the evidence tell us?", "Where does friction remain?", "What should change next?"] }
];

export default function ApproachPage() {
  return <PageLayout>
    <PageIntro eyebrow="Approach / How we work" title={<>From a good question<br />to a <span className="text-brand">better system.</span></>} description="Good outcomes rarely come from rushing straight to implementation. We use a clear, iterative process that makes the important decisions visible." note="Understand · Shape · Build · Improve" />

    <section className="bg-brand text-white py-12 md:py-16">
      <div className="mx-auto grid max-w-[var(--content-width)] gap-8 px-[var(--page-gutter)] md:grid-cols-[0.7fr_1.3fr] md:items-end">
        <Eyebrow>Our working principle</Eyebrow>
        <p className="max-w-4xl text-2xl leading-tight font-medium tracking-[-0.045em] sm:text-4xl">Make the important decisions early. Keep learning after the first release.</p>
      </div>
    </section>

    <section className="bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><Eyebrow>01—04 / The process</Eyebrow><h2 className="mt-4 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">A deliberate sequence.</h2></div><p className="max-w-sm text-sm leading-7 text-muted">The stages create direction, not bureaucracy. We revisit them when new information changes the problem.</p></div>
        <div className="border-t border-border">
          {steps.map(({ icon: Icon, ...step }) => <article key={step.number} className="grid gap-6 border-b border-border py-9 md:grid-cols-[4rem_0.75fr_1.25fr] md:items-start md:py-12">
            <span className="pt-1 font-mono text-xs text-brand">{step.number}</span>
            <div><Icon size={25} strokeWidth={1.5} className="text-brand" aria-hidden="true" /><h3 className="mt-5 text-2xl font-semibold tracking-[-0.045em]">{step.title}</h3><p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-brand">Focus / {step.output}</p></div>
            <div><p className="max-w-xl text-sm leading-7 text-muted">{step.description}</p><ul className="mt-6 grid gap-3 sm:grid-cols-2">{step.questions.map((question) => <li key={question} className="border-l border-brand/35 pl-3 text-xs leading-6 text-foreground/80">{question}</li>)}</ul></div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="bg-background py-14 md:py-20"><div className="mx-auto grid max-w-[var(--content-width)] gap-6 px-[var(--page-gutter)] md:grid-cols-[0.7fr_1.3fr]"><Eyebrow>Designed to stay practical</Eyebrow><div><h2 className="text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">A process should help people make better decisions — not slow them down.</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-muted">The level of detail changes with the challenge. A focused feature does not need the same ceremony as a complex system, but both deserve clear goals, sound engineering and honest feedback.</p><Link href="/capabilities" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:gap-3">See what we work on <ArrowUpRight size={16} aria-hidden="true" /></Link></div></div></section>
    <CtaBand title="Have an early-stage idea or a complex system?" description="We can help make the next step clearer, whether that means a focused build or a wider engineering conversation." />
  </PageLayout>;
}
