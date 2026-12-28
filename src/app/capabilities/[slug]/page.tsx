import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";
import { CtaBand } from "@/components/ui/cta-band";
import { getService, services } from "@/content/services/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  return service ? { title: service.title, description: service.summary } : {};
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const Icon = service.icon;

  return (
    <PageLayout>
      <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)] pt-8">
        <Link href="/capabilities" className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition-colors hover:text-brand"><ArrowLeft size={14} aria-hidden="true" /> All capabilities</Link>
      </div>
      <PageIntro eyebrow={`Capability / ${service.number}`} title={<>{service.title.split(" ")[0]}<br /><span className="text-brand">{service.title.split(" ").slice(1).join(" ") || "Engineering"}</span></>} description={service.description} note="ANITHIUM / ENGINEERING" />
      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-[var(--content-width)] gap-14 px-[var(--page-gutter)] lg:grid-cols-[0.7fr_1.3fr]">
          <div><div className="grid size-16 place-items-center rounded-2xl bg-brand-soft text-brand"><Icon size={30} strokeWidth={1.4} aria-hidden="true" /></div><h2 className="mt-7 text-3xl font-semibold tracking-[-0.05em]">What this can include</h2><p className="mt-4 max-w-sm text-sm leading-7 text-muted">The right scope depends on the product, the team and the constraints. Typical areas include:</p></div>
          <ul className="grid gap-0 border-t border-border sm:grid-cols-2">{service.capabilities.map((item) => <li key={item} className="flex gap-3 border-b border-border py-5 text-sm font-medium"><Check size={17} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />{item}</li>)}</ul>
        </div>
      </section>
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-[var(--content-width)] gap-12 px-[var(--page-gutter)] lg:grid-cols-2">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">What we work towards</p><h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em]">Useful outcomes, not just deliverables.</h2><ul className="mt-8 space-y-4">{service.outcomes.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-muted"><Check size={16} className="mt-1 shrink-0 text-brand" aria-hidden="true" />{item}</li>)}</ul></div>
          <div className="rounded-[1.5rem] bg-dark p-8 text-[#F3F1EA] sm:p-10"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">A considered process</p><ol className="mt-7 space-y-6">{service.process.map((step, index) => <li key={step} className="grid grid-cols-[2rem_1fr] gap-3"><span className="text-xs font-semibold text-accent">0{index + 1}</span><p className="text-sm leading-7 text-[#D0DDD6]">{step}</p></li>)}</ol></div>
        </div>
      </section>
      <CtaBand title="Let's explore the right approach." description="Tell us what you are building or trying to improve. We can start with the problem and work from there." />
    </PageLayout>
  );
}
