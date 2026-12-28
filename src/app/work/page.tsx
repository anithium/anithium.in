import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Share2, Clapperboard } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";
import { CtaBand } from "@/components/ui/cta-band";

export const metadata: Metadata = { title: "Work", description: "Explore the independent products and engineering work taking shape at ANITHIUM." };

const explorations = [
  { name: "Anithium Social", label: "SOCIAL WORKFLOW PLATFORM", description: "A workspace for planning, scheduling and understanding social content, with publishing workflows designed to work together.", status: "In development", icon: Share2, href: "/products" },
  { name: "Anithium Motion Studio", label: "MOTION CONTENT WORKSPACE", description: "A motion-led creative workspace exploring how ideas and scripts can become expressive visual stories.", status: "In development", icon: Clapperboard, href: "/products" }
];

export default function WorkPage() {
  return <PageLayout>
    <PageIntro eyebrow="Work / What we're making" title={<>Ideas become<br /><span className="text-brand">real systems.</span></>} description="Our work is grounded in the process of making: understanding a problem, exploring a direction and engineering a useful product. This page will grow as public case studies are ready to share." note="Selected in-house explorations" />
    <section className="bg-surface py-16 md:py-24"><div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]"><div className="mb-10 max-w-2xl"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">Currently in development</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em]">Products from our own workbench.</h2></div><div className="grid gap-5 lg:grid-cols-2">{explorations.map(({ icon: Icon, ...item }, index) => <Link key={item.name} href={item.href} className="group overflow-hidden rounded-[1.5rem] border border-border bg-background"><div className={`relative flex min-h-64 items-center justify-between overflow-hidden p-9 ${index === 0 ? "bg-brand-soft text-foreground" : "bg-accent text-foreground"}`}><span className="absolute -right-12 -top-20 size-64 rounded-full border border-current/15" /><span className="absolute -right-2 -top-10 size-48 rounded-full border border-current/15" /><Icon size={76} strokeWidth={1.1} className="relative transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105" aria-hidden="true" /><span className="relative rounded-full border border-current/25 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.15em]">{item.status}</span></div><div className="p-8"><p className="text-[9px] font-semibold tracking-[0.2em] text-brand">{item.label}</p><h3 className="mt-3 flex items-center justify-between text-2xl font-semibold tracking-[-0.04em]">{item.name}<ArrowUpRight size={19} className="text-brand transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" /></h3><p className="mt-4 text-sm leading-7 text-muted">{item.description}</p></div></Link>)}</div><p className="mt-10 max-w-2xl text-xs leading-6 text-muted">We only publish detailed project stories when the work, context and outcomes can be shared accurately and with permission. No placeholder client logos or invented metrics.</p></div></section>
    <CtaBand title="Have a challenge we should explore?" description="Tell us about the product, platform or system you have in mind." />
  </PageLayout>;
}
