import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clapperboard, Share2 } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";
import { CtaBand } from "@/components/ui/cta-band";

export const metadata: Metadata = { title: "Products", description: "Discover independent software products being developed by ANITHIUM." };

const products = [
  { name: "Anithium Social", category: "SOCIAL WORKFLOW PLATFORM", description: "A focused workspace for social publishing — bringing content planning, scheduling and performance insights into a connected workflow.", status: "In development", icon: Share2, features: ["Content calendar and planning", "Connected social account workflows", "Publishing and scheduling", "Performance insights"] },
  { name: "Anithium Motion Studio", category: "MOTION CONTENT WORKSPACE", description: "A creative environment for making motion-led content, with an emphasis on kinetic typography, visual storytelling and repeatable production workflows.", status: "In development", icon: Clapperboard, features: ["Motion-led visual templates", "Typography and transition systems", "Audio and visual asset workflows", "Repeatable content production"] }
];

export default function ProductsPage() {
  return <PageLayout>
    <PageIntro eyebrow="Products / Built in-house" title={<>Tools for the way<br /><span className="text-brand">work is changing.</span></>} description="We develop independent products alongside our engineering practice. Each begins with a workflow worth improving and grows through real use and iteration." note="Anithium product workbench" />
    <section className="bg-surface py-16 md:py-24"><div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]">{products.map(({ icon: Icon, ...product }, index) => <article key={product.name} className="grid gap-8 border-t border-border py-10 md:grid-cols-[0.8fr_1.2fr] md:py-14"><div><span className="text-xs font-semibold tracking-[0.16em] text-brand">0{index + 1} / PRODUCT</span><div className={`mt-7 grid size-16 place-items-center rounded-2xl ${index === 0 ? "bg-brand-soft text-brand" : "bg-accent text-dark"}`}><Icon size={30} strokeWidth={1.4} aria-hidden="true" /></div><p className="mt-7 text-[9px] font-semibold tracking-[0.2em] text-brand">{product.category}</p><h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em]">{product.name}</h2><span className="mt-5 inline-flex rounded-full border border-border px-3 py-1.5 text-[10px] font-semibold text-muted">{product.status}</span></div><div><p className="max-w-2xl text-base leading-8 text-muted">{product.description}</p><h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.15em]">Product direction</h3><ul className="mt-4 grid gap-3 sm:grid-cols-2">{product.features.map((feature) => <li key={feature} className="border-t border-border py-3 text-sm text-foreground">{feature}</li>)}</ul></div></article>)}</div></section>
    <CtaBand title="Interested in what we're building?" description="Follow our progress and product updates through the ANITHIUM LinkedIn page." label="Follow on LinkedIn" href="https://www.linkedin.com/company/anithium/" />
  </PageLayout>;
}
