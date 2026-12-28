import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";

export default function NotFound() {
  return <PageLayout>
    <section className="grid min-h-[65vh] place-items-center px-[var(--page-gutter)] py-24 text-center">
      <div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">404 / Page not found</p><h1 className="mt-6 text-6xl font-semibold tracking-[-0.08em] sm:text-8xl">Wrong turn.</h1><p className="mx-auto mt-6 max-w-md text-sm leading-7 text-muted">The page may have moved, or the address may not be right. Let&apos;s get you back on track.</p><Link href="/" className="mt-9 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"><ArrowLeft size={16} aria-hidden="true" /> Back to home</Link></div>
    </section>
  </PageLayout>;
}
