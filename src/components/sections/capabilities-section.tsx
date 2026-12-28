import Link from "next/link";
import { ArrowUpRight, Braces, BrainCircuit, Fingerprint, Workflow } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";

const capabilities = [
  { number: "01", title: "Software engineering", description: "Purpose-built web applications, platforms and backend systems designed around the people who use them.", icon: Braces, tags: ["Web applications", "Full-stack systems", "API engineering"] },
  { number: "02", title: "Applied AI", description: "Practical AI experiences that connect models, data and workflows to solve clearly defined problems.", icon: BrainCircuit, tags: ["AI integrations", "Intelligent workflows", "AI agents"] },
  { number: "03", title: "Security engineering", description: "Security-minded application design, thoughtful access boundaries and safer software delivery.", icon: Fingerprint, tags: ["Application security", "Identity & access", "Secure APIs"] },
  { number: "04", title: "Automation & systems", description: "Connected services and reliable automations that reduce repetitive work and keep systems moving.", icon: Workflow, tags: ["Process automation", "System integration", "Cloud foundations"] }
];

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="scroll-mt-20 bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]">
        <div className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:items-end">
          <div><Eyebrow>What we do</Eyebrow><h2 className="mt-5 max-w-md text-4xl leading-[1.02] font-semibold tracking-[-0.06em] sm:text-5xl">Complex challenges.<br /><span className="text-brand">Clear engineering.</span></h2></div>
          <p className="max-w-xl text-sm leading-7 text-muted md:justify-self-end md:text-base">From the first architecture decision to the final interaction, we bring product thinking and engineering discipline to every layer of the work.</p>
        </div>
        <div className="mt-16 grid border-l border-t border-border sm:grid-cols-2">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.number} className="group border-b border-r border-border p-7 transition-colors duration-300 hover:bg-brand-soft/50 sm:p-9">
                <div className="flex items-start justify-between"><span className="text-xs font-semibold tracking-[0.16em] text-brand">{item.number}</span><Icon size={23} strokeWidth={1.5} className="text-brand transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3" aria-hidden="true" /></div>
                <h3 className="mt-12 text-2xl font-semibold tracking-[-0.045em]">{item.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-muted">{item.description}</p>
                <ul className="mt-7 flex flex-wrap gap-2">{item.tags.map((tag) => <li key={tag} className="rounded-full border border-border bg-background px-3 py-1.5 text-[10px] font-medium text-muted">{tag}</li>)}</ul>
              </article>
            );
          })}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4"><p className="text-xs text-muted">A focused set of capabilities, connected by one engineering mindset.</p><Link href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-strong">Discuss a challenge <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
      </div>
    </section>
  );
}
