import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { services } from "@/content/services/services";

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="scroll-mt-20 bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]">
        <div className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:items-end">
          <div>
            <Eyebrow>What we do</Eyebrow>
            <h2 className="mt-5 max-w-md text-4xl leading-[1.02] font-semibold tracking-[-0.06em] sm:text-5xl">
              Complex challenges.<br /><span className="text-brand">Clear engineering.</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted md:justify-self-end md:text-base">
            From the first architecture decision to the final interaction, we bring product thinking and engineering discipline to every layer of the work.
          </p>
        </div>

        <div className="mt-16 grid border-l border-t border-border sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.slug}
                href={`/capabilities/${service.slug}`}
                className="group border-b border-r border-border p-7 transition-colors duration-300 hover:bg-brand-soft/50 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand sm:p-9"
              >
                <div className="flex items-start justify-between">
                  <span className="text-xs font-semibold tracking-[0.16em] text-brand">{service.number}</span>
                  <Icon size={23} strokeWidth={1.5} className="text-brand transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3" aria-hidden="true" />
                </div>
                <h3 className="mt-12 flex items-center gap-2 text-2xl font-semibold tracking-[-0.045em]">
                  {service.title}
                  <ArrowUpRight size={18} className="shrink-0 text-brand opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" aria-hidden="true" />
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-muted">{service.summary}</p>
                <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Explore capability</p>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-muted">A focused set of capabilities, connected by one engineering mindset.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-strong">
            Discuss a challenge <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
