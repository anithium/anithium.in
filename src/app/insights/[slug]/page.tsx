import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { CtaBand } from "@/components/ui/cta-band";
import { Eyebrow } from "@/components/ui/eyebrow";
import { articles } from "@/content/insights/articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article ? { title: article.title, description: article.excerpt } : {};
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  return <PageLayout>
    <article className="bg-background">
      <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)] pb-20 pt-10 md:pb-28 md:pt-16">
        <Link href="/insights" className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition-colors hover:text-brand"><ArrowLeft size={14} aria-hidden="true" /> All insights</Link>
        <header className="mt-14 max-w-4xl">
          <Eyebrow>{article.category} / {article.readTime}</Eyebrow>
          <h1 className="mt-7 text-[clamp(2.8rem,6.5vw,6rem)] leading-[0.96] font-semibold tracking-[-0.075em]">{article.title}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">{article.excerpt}</p>
          <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">{new Date(`${article.publishedAt}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · ANITHIUM</p>
        </header>
        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="max-w-3xl space-y-7">{article.paragraphs.map((paragraph, index) => <p key={index} className="text-base leading-8 text-foreground/85">{paragraph}</p>)}</div>
          <aside className="h-fit rounded-2xl bg-brand-soft p-6"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">Key takeaways</p><ul className="mt-5 space-y-4">{article.takeaways.map((item) => <li key={item} className="border-t border-brand/15 pt-3 text-sm leading-6 text-foreground">{item}</li>)}</ul></aside>
        </div>
      </div>
    </article>
    <CtaBand title="Build with intention." description="Explore how ANITHIUM approaches engineering, applied AI and independent products." label="Explore capabilities" href="/capabilities" />
  </PageLayout>;
}
