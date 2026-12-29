import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";
import { CtaBand } from "@/components/ui/cta-band";
import { ProductArtwork } from "@/components/products/product-artwork";
import { getProduct, products } from "@/content/products/products";
import { siteConfig } from "@/config/site";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  const canonical = `${siteConfig.url}/products/${product.slug}`;
  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title: `${product.name} | ANITHIUM`,
      description: product.summary,
      siteName: siteConfig.name,
      images: [{ url: siteConfig.assets.socialPreview, width: 1200, height: 630, alt: `${product.name} by ANITHIUM` }]
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | ANITHIUM`,
      description: product.summary,
      images: [siteConfig.assets.socialPreview]
    }
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const variant = product.slug === "anithium-social" ? "social" : "motion";

  return (
    <PageLayout>
      <PageIntro eyebrow={`Products / ${product.category}`} title={<>{product.name.split(" ").slice(0, -1).join(" ")}<br /><span className="text-brand">{product.name.split(" ").slice(-1)}</span></>} description={product.summary} note={product.status} />
      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]">
          <div className="overflow-hidden rounded-[1.5rem] border border-border bg-background p-4 sm:p-8"><ProductArtwork variant={variant} className="mx-auto block h-auto w-full max-w-4xl" /></div>
          <div className="mt-14 grid gap-12 md:grid-cols-[0.7fr_1.3fr]">
            <aside className="h-fit rounded-2xl border border-border bg-background p-7"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">Product status</p><p className="mt-4 text-2xl font-semibold tracking-[-0.05em]">{product.status}</p><p className="mt-4 text-sm leading-7 text-muted">{product.nextStep}</p><Link href="/products" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand"><ArrowLeft size={16} /> All products</Link></aside>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">The idea</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">A more considered way to work.</h2><p className="mt-6 max-w-3xl text-sm leading-8 text-muted">{product.description}</p>
              <div className="mt-12 border-t border-border pt-8"><h3 className="text-xs font-semibold uppercase tracking-[0.16em]">Areas of focus</h3><ul className="mt-5 grid gap-3 sm:grid-cols-2">{product.focus.map((item) => <li key={item} className="flex items-start gap-3 border-b border-border py-3 text-sm"><Check size={17} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />{item}</li>)}</ul></div>
              <div className="mt-12 border-t border-border pt-8"><h3 className="text-xs font-semibold uppercase tracking-[0.16em]">Design principles</h3><ol className="mt-5 space-y-4">{product.principles.map((item, index) => <li key={item} className="grid grid-cols-[2rem_1fr] gap-3 text-sm leading-7 text-muted"><span className="text-xs font-semibold text-brand">0{index + 1}</span><span>{item}</span></li>)}</ol></div>
              <Link href="/contact" className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-strong">Discuss this product direction <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Follow the work as it develops." description="We will share product milestones and availability through the ANITHIUM LinkedIn page." label="Follow ANITHIUM" href="https://www.linkedin.com/company/anithium/" />
    </PageLayout>
  );
}
