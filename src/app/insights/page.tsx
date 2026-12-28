import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";
import { CtaBand } from "@/components/ui/cta-band";
import { articles } from "@/content/insights/articles";

export const metadata: Metadata = { title: "Insights", description: "Notes and perspectives from ANITHIUM on software engineering, applied AI and dependable systems." };

export default function InsightsPage() {
  return <PageLayout>
    <PageIntro eyebrow="Insights / Notes from the work" title={<>Ideas, systems<br />and <span className="text-brand">better questions.</span></>} description="Perspectives on software engineering, applied AI, product thinking and the details that make digital systems dependable." note="Field notes / ANITHIUM" />
    <section className="bg-surface py-16 md:py-24"><div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]"><div className="border-t border-border">{articles.map((article, index) => <article key={article.slug} className="grid gap-5 border-b border-border py-8 md:grid-cols-[5rem_1fr_auto] md:items-start md:py-10"><span className="text-xs font-semibold tracking-[0.15em] text-brand">0{index + 1}</span><div><div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"><span>{article.category}</span><span>·</span><span>{article.readTime}</span></div><h2 className="mt-4 max-w-3xl text-2xl font-semibold tracking-[-0.045em] sm:text-3xl"><Link href={`/insights/${article.slug}`} className="transition-colors hover:text-brand">{article.title}</Link></h2><p className="mt-4 max-w-2xl text-sm leading-7 text-muted">{article.excerpt}</p></div><Link href={`/insights/${article.slug}`} aria-label={`Read ${article.title}`} className="grid size-11 place-items-center rounded-full border border-border text-brand transition-all hover:bg-brand hover:text-white"><ArrowUpRight size={18} aria-hidden="true" /></Link></article>)}</div></div></section>
    <CtaBand title="Have a perspective to share?" description="Connect with ANITHIUM and follow our ongoing work and ideas." label="Connect on LinkedIn" href="https://www.linkedin.com/company/anithium/" />
  </PageLayout>;
}
