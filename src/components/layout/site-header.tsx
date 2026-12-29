import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/ui/brand-mark";

const navigation = [
  { label: "Capabilities", href: "/capabilities" },
  { label: "Work", href: "/work" },
  { label: "Products", href: "/products" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" }
];

export function SiteHeader() {
  return (
    <>
      <a href="#main-content" className="sr-only z-[100] rounded-full bg-accent px-5 py-3 text-sm font-semibold text-dark focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to main content</a>
      <header className="relative z-50 border-b border-border/80 bg-background">
        <div className="mx-auto flex max-w-[var(--content-width)] items-center justify-between px-[var(--page-gutter)] py-4">
          <Link href="/" aria-label="ANITHIUM home" className="group inline-flex items-center gap-3">
            <BrandMark priority className="size-10 object-contain transition-transform duration-300 group-hover:rotate-[-5deg]" />
            <span className="text-[13px] font-bold tracking-[0.2em]">ANITHIUM<span className="text-brand">.</span></span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 xl:flex">
            {navigation.map((item) => <Link key={item.href} href={item.href} className="text-[13px] font-medium text-muted transition-colors hover:text-brand">{item.label}</Link>)}
          </nav>
          <Link href="/contact" className="hidden items-center gap-2 rounded-full bg-brand px-5 py-3 text-[13px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-strong sm:inline-flex">Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <details className="group relative xl:hidden">
            <summary aria-label="Open or close navigation menu" aria-controls="mobile-navigation" className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-border text-foreground transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand [&::-webkit-details-marker]:hidden"><Menu size={19} aria-hidden="true" className="group-open:hidden" /><X size={19} aria-hidden="true" className="hidden group-open:block" /></summary>
            <nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute right-0 top-14 flex w-[min(19rem,calc(100vw-2.5rem))] flex-col gap-1 rounded-2xl border border-border bg-surface p-3 shadow-xl">
              {navigation.map((item) => <Link key={item.href} href={item.href} className="rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-brand-soft">{item.label}</Link>)}
              <Link href="/approach" className="rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-brand-soft">Our approach</Link>
              <Link href="/contact" className="mt-1 flex items-center justify-between rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white">Start a conversation <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
