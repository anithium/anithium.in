import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { CtaBand } from "@/components/ui/cta-band";
import { Eyebrow } from "@/components/ui/eyebrow";
import { articles } from "@/content/insights/articles";
import { siteConfig } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC"
});

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};

  const canonical = `${siteConfig.url}/insights/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: article.title,
      description: article.excerpt,
      siteName: siteConfig.name,
      images: [{ url: siteConfig.assets.socialPreview, width: 1200, height: 630, alt: article.title }],
      publishedTime: new Date(`${article.publishedAt}T00:00:00Z`).toISOString(),
      authors: [siteConfig.name]
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [siteConfig.assets.socialPreview]
    }
  };
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const canonical = `${siteConfig.url}/insights/${article.slug}`;
  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: new Date(`${article.publishedAt}T00:00:00Z`).toISOString(),
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: { "@type": "ImageObject", url: `${siteConfig.url}${siteConfig.assets.symbol}` }
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    image: `${siteConfig.url}${siteConfig.assets.socialPreview}`
  }).replace(/</g, "\\u003c");

  const related = articles
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 2);

  return <PageLayout>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
    <article className="bg-background">
      <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)] pb-20 pt-10 md:pb-28 md:pt-16">
        <Link href="/insights" className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"><ArrowLeft size={14} aria-hidden="true" /> All insights</Link>
        <header className="mt-12 max-w-4xl border-b border-border pb-10 md:mt-16 md:pb-14">
          <Eyebrow>{article.category} / Field note</Eyebrow>
          <h1 className="mt-7 text-[clamp(2.8rem,6.5vw,6rem)] leading-[0.96] font-semibold tracking-[-0.075em]">{article.title}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">{article.excerpt}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
            <span>ANITHIUM</span><span className="inline-flex items-center gap-1.5 text-muted"><Clock3 size={12} aria-hidden="true" />{article.readTime}</span>
            <time dateTime={article.publishedAt} className="text-muted">{dateFormatter.format(new Date(`${article.publishedAt}T00:00:00Z`))}</time>
          </div>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-20">
          <div className="max-w-3xl">
            <div className="space-y-7 md:space-y-8">{article.paragraphs.map((paragraph, index) => <p key={index} className="text-base leading-[1.95] text-foreground/85 md:text-[1.0625rem]">{paragraph}</p>)}</div>
            <div className="mt-12 border-t border-border pt-6"><Link href="/insights" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"><ArrowLeft size={15} aria-hidden="true" /> Back to all insights</Link></div>
          </div>
          <aside className="h-fit border-t-2 border-brand pt-5 lg:sticky lg:top-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Key takeaways</p>
            <ul className="mt-5 space-y-4">{article.takeaways.map((item, index) => <li key={item} className="flex gap-3 border-b border-border pb-4 text-sm leading-6 text-foreground"><span className="font-mono text-[10px] text-brand">0{index + 1}</span><span>{item}</span></li>)}</ul>
          </aside>
        </div>
      </div>
    </article>

    {related.length ? <section aria-labelledby="related-insights" className="border-t border-border bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]">
        <div className="flex items-end justify-between gap-4"><div><Eyebrow>Keep exploring</Eyebrow><h2 id="related-insights" className="mt-4 text-3xl font-semibold tracking-[-0.05em]">Related perspectives</h2></div><Link href="/insights" className="hidden items-center gap-2 text-xs font-semibold text-brand hover:underline sm:inline-flex">All insights <ArrowRight size={14} aria-hidden="true" /></Link></div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {related.map((item, index) => <Link key={item.slug} href={`/insights/${item.slug}`} className="group flex min-h-52 flex-col justify-between border border-border bg-background p-6 transition-colors hover:border-brand/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand md:p-8">
            <div className="flex items-center justify-between gap-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted"><span>{item.category} / {item.readTime}</span><span className="font-mono text-brand">0{index + 1}</span></div>
            <div className="mt-10 flex items-end justify-between gap-5"><h3 className="max-w-sm text-2xl font-semibold tracking-[-0.05em] transition-colors group-hover:text-brand">{item.title}</h3><ArrowRight className="mb-1 shrink-0 text-brand transition-transform group-hover:translate-x-1" size={18} aria-hidden="true" /></div>
          </Link>)}
        </div>
      </div>
    </section> : null}
    <CtaBand title="Build with intention." description="Explore how ANITHIUM approaches engineering, applied AI and independent products." label="Explore capabilities" href="/capabilities" />
  </PageLayout>;
}
