import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";
import { CtaBand } from "@/components/ui/cta-band";
import { articles } from "@/content/insights/articles";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Insights",
  description: "Notes and perspectives from ANITHIUM on software engineering, applied AI and dependable systems.",
  alternates: { canonical: `${siteConfig.url}/insights` },
  openGraph: {
    title: "Insights | ANITHIUM",
    description: "Field notes on engineering, systems and applied AI.",
    url: `${siteConfig.url}/insights`,
    type: "website"
  }
};

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC"
});

export default function InsightsPage() {
  const [featured, ...moreArticles] = articles;

  return <PageLayout>
    <PageIntro eyebrow="Insights / Notes from the work" title={<>Ideas, systems<br />and <span className="text-brand">better questions.</span></>} description="Perspectives on software engineering, applied AI, product thinking and the details that make digital systems dependable." note="Field notes / ANITHIUM" />

    {featured ? <section aria-labelledby="featured-insight" className="bg-brand text-white">
      <div className="mx-auto grid max-w-[var(--content-width)] gap-10 px-[var(--page-gutter)] py-14 md:grid-cols-[minmax(0,1fr)_18rem] md:items-end md:py-20">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/65">Latest field note · {featured.category}</p>
          <h2 id="featured-insight" className="mt-6 max-w-4xl text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.98] font-semibold tracking-[-0.07em]">{featured.title}</h2>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">{featured.excerpt}</p>
        </div>
        <div className="flex flex-col gap-5 border-t border-white/20 pt-5 md:items-start">
          <p className="text-xs text-white/65">{dateFormatter.format(new Date(`${featured.publishedAt}T00:00:00Z`))} <span className="px-2">·</span> {featured.readTime}</p>
          <Link href={`/insights/${featured.slug}`} className="inline-flex min-h-12 items-center justify-between gap-8 border-b border-white/50 pb-3 text-sm font-semibold transition-colors hover:border-white">
            Read the article <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section> : null}

    <section aria-labelledby="more-insights" className="bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">The journal</p><h2 id="more-insights" className="mt-3 text-3xl font-semibold tracking-[-0.05em]">More perspectives</h2></div>
          <p className="text-xs text-muted">{articles.length} {articles.length === 1 ? "article" : "articles"} / Updated as we learn</p>
        </div>
        <div className="border-t border-border">
          {moreArticles.map((article, index) => <article key={article.slug} className="grid gap-5 border-b border-border py-8 md:grid-cols-[5rem_minmax(0,1fr)_auto] md:items-start md:py-10">
            <span className="pt-1 text-xs font-semibold tracking-[0.15em] text-brand">{String(index + 2).padStart(2, "0")}</span>
            <div>
              <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"><span>{article.category}</span><span aria-hidden="true">·</span><span className="inline-flex items-center gap-1"><Clock3 size={12} aria-hidden="true" />{article.readTime}</span><span aria-hidden="true">·</span><time dateTime={article.publishedAt}>{dateFormatter.format(new Date(`${article.publishedAt}T00:00:00Z`))}</time></div>
              <h3 className="mt-4 max-w-3xl text-2xl font-semibold tracking-[-0.045em] sm:text-3xl"><Link href={`/insights/${article.slug}`} className="transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">{article.title}</Link></h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">{article.excerpt}</p>
            </div>
            <Link href={`/insights/${article.slug}`} aria-label={`Read ${article.title}`} className="grid size-11 place-items-center rounded-full border border-border text-brand transition-all hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"><ArrowUpRight size={18} aria-hidden="true" /></Link>
          </article>)}
        </div>
      </div>
    </section>
    <CtaBand title="Have a perspective to share?" description="Connect with ANITHIUM and follow our ongoing work and ideas." label="Connect on LinkedIn" href="https://www.linkedin.com/company/anithium/" />
  </PageLayout>;
}
