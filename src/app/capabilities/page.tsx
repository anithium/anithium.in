import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";
import { CtaBand } from "@/components/ui/cta-band";
import { services } from "@/content/services/services";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Capabilities",
  description: "Explore ANITHIUM's software engineering, applied AI, security engineering and automation capabilities.",
  alternates: { canonical: `${siteConfig.url}/capabilities` },
  openGraph: { title: "Capabilities | ANITHIUM", description: "Software engineering, applied AI, security and automation.", url: `${siteConfig.url}/capabilities`, type: "website" }
};

export default function CapabilitiesPage() {
  return (
    <PageLayout>
      <PageIntro eyebrow="Capabilities / What we do" title={<>Engineering for<br /><span className="text-brand">real-world work.</span></>} description="A connected set of engineering capabilities for teams building useful digital products, improving systems and exploring what technology can make possible." note="Four areas. One engineering mindset." />
      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]">
          <div className="grid border-l border-t border-border sm:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              return <Link key={service.slug} href={`/capabilities/${service.slug}`} className="group border-b border-r border-border p-7 transition-colors hover:bg-brand-soft/50 sm:p-10">
                <div className="flex items-start justify-between"><span className="text-xs font-semibold tracking-[0.15em] text-brand">{service.number}</span><Icon size={25} strokeWidth={1.5} className="text-brand transition-transform group-hover:-translate-y-1" aria-hidden="true" /></div>
                <h2 className="mt-12 text-2xl font-semibold tracking-[-0.045em]">{service.title}</h2>
                <p className="mt-4 max-w-lg text-sm leading-7 text-muted">{service.summary}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand">Explore capability <ArrowUpRight size={16} aria-hidden="true" /></span>
              </Link>;
            })}
          </div>
        </div>
      </section>
      <CtaBand title="Have a problem worth unpacking?" description="Start with the challenge. We can work through the technical shape together." />
    </PageLayout>
  );
}
