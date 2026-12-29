import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";
import { CtaBand } from "@/components/ui/cta-band";
import { ProductArtwork } from "@/components/products/product-artwork";
import { products } from "@/content/products/products";

export const metadata: Metadata = {
  title: "Work",
  description: "Explore the independent products and engineering work taking shape at ANITHIUM.",
  alternates: { canonical: "https://anithium.com/work" },
  openGraph: {
    type: "website",
    title: "Work | ANITHIUM",
    description: "Independent products and engineering work taking shape at ANITHIUM.",
    url: "https://anithium.com/work",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "ANITHIUM — Engineering What Comes Next" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Work | ANITHIUM",
    description: "Independent products and engineering work taking shape at ANITHIUM.",
    images: ["/og-image.svg"]
  }
};

export default function WorkPage() {
  return (
    <PageLayout>
      <PageIntro
        eyebrow="Work / What we're making"
        title={<>Ideas become<br /><span className="text-brand">real systems.</span></>}
        description="Our work is grounded in the process of making: understanding a problem, exploring a direction and engineering a useful product. This page grows as public case studies are ready to share."
        note="Selected in-house explorations"
      />

      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]">
          <div className="mb-12 grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">The workbench</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">Products shaped by real workflows.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-muted md:justify-self-end">
              These are active product explorations, not client case studies. Each one is built around a specific creative or operational problem.
            </p>
          </div>

          <div className="space-y-8">
            {products.map((product, index) => {
              const variant = product.slug === "anithium-social" ? "social" : "motion";
              return (
                <article key={product.slug} className="overflow-hidden border border-border bg-background">
                  <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
                    <Link
                      href={`/products/${product.slug}`}
                      aria-label={`Explore ${product.name}`}
                      className={`group flex min-h-72 items-center justify-center overflow-hidden p-5 sm:p-8 ${index === 0 ? "bg-[#E5EDE6]" : "bg-[#DCE8DF]"}`}
                    >
                      <ProductArtwork
                        variant={variant}
                        className="block h-auto w-full max-w-[560px] transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      />
                    </Link>

                    <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                            0{index + 1} / {product.category}
                          </span>
                          <span className="rounded-full border border-border px-3 py-1.5 text-[10px] font-semibold text-muted">
                            {product.status}
                          </span>
                        </div>
                        <h3 className="mt-8 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">{product.name}</h3>
                        <p className="mt-5 max-w-xl text-sm leading-7 text-muted">{product.description}</p>
                        <ul className="mt-7 grid gap-x-6 sm:grid-cols-2">
                          {product.focus.map((item) => (
                            <li key={item} className="border-t border-border py-3 text-xs leading-6 text-foreground">{item}</li>
                          ))}
                        </ul>
                      </div>
                      <Link
                        href={`/products/${product.slug}`}
                        className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-strong"
                      >
                        Explore product direction
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-10 max-w-2xl border-l-2 border-brand pl-5 text-xs leading-6 text-muted">
            We publish detailed project stories only when the work, context and outcomes can be shared accurately and with permission. No placeholder client logos or invented metrics.
          </p>
        </div>
      </section>

      <CtaBand
        title="Have a challenge we should explore?"
        description="Tell us about the product, platform or system you have in mind."
      />
    </PageLayout>
  );
}
