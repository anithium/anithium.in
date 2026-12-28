import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";

const principles = [
  { number: "01", title: "Understand before building", description: "Start with the real problem, the people affected and the constraints that matter." },
  { number: "02", title: "Make the system make sense", description: "Choose clear architecture and purposeful tools over complexity for its own sake." },
  { number: "03", title: "Treat security as a foundation", description: "Consider trust, privacy and safe defaults throughout the engineering process." },
  { number: "04", title: "Improve through iteration", description: "Ship thoughtfully, learn from real use and keep refining what matters." }
];

export function ApproachSection() {
  return (
    <section id="approach" className="scroll-mt-20 bg-dark py-24 text-[#F3F1EA] md:py-32">
      <div className="mx-auto grid max-w-[var(--content-width)] gap-16 px-[var(--page-gutter)] lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-24 lg:self-start"><Eyebrow light>How we think</Eyebrow><h2 className="mt-6 max-w-lg text-4xl leading-[1.02] font-semibold tracking-[-0.06em] sm:text-6xl">Good engineering is a series of <span className="text-accent">good decisions.</span></h2><p className="mt-7 max-w-md text-sm leading-7 text-[#B6C9C1]">The details matter. We aim to make deliberate choices at every stage — from understanding the brief to designing, building and improving the system.</p><a href="#contact" className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-white">Work with intention <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        <div className="border-t border-dark-border">
          {principles.map((item) => <article key={item.number} className="grid gap-4 border-b border-dark-border py-7 sm:grid-cols-[4rem_1fr] sm:py-9"><span className="text-xs font-semibold tracking-[0.15em] text-accent">{item.number}</span><div><h3 className="text-xl font-semibold tracking-[-0.035em] sm:text-2xl">{item.title}</h3><p className="mt-3 max-w-lg text-sm leading-7 text-[#B6C9C1]">{item.description}</p></div></article>)}
        </div>
      </div>
    </section>
  );
}
