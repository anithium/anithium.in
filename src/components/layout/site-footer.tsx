import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/ui/brand-mark";

const footerLinks = [
  { label: "Capabilities", href: "/capabilities" },
  { label: "Work", href: "/work" },
  { label: "Products", href: "/products" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Our approach", href: "/approach" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" }
];

export function SiteFooter() {
  return (
    <footer className="bg-dark text-[#F3F1EA]">
      <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]">
        <div className="grid gap-12 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
          <div>
            <div className="flex items-center gap-3"><BrandMark variant="light" className="size-11 object-contain" /><span className="text-sm font-bold tracking-[0.2em]">ANITHIUM</span></div>
            <p className="mt-7 text-[11px] font-semibold tracking-[0.22em] text-[#A9C0B6]">INDEPENDENT TECHNOLOGY PRACTICE</p>
            <h2 className="mt-6 max-w-2xl text-5xl leading-[0.98] font-semibold tracking-[-0.065em] sm:text-7xl">Have a good<br />problem to solve<span className="text-accent">?</span></h2>
            <a href="https://www.linkedin.com/company/anithium/" target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-dark transition-transform hover:-translate-y-1">Connect with ANITHIUM <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="flex flex-col justify-end md:items-end">
            <p className="max-w-sm text-sm leading-7 text-[#B6C9C1] md:text-right">Engineering services and independent products, brought together by curiosity, clarity and care for the details.</p>
            <nav aria-label="Footer navigation" className="mt-8 grid w-full grid-cols-2 gap-x-8 gap-y-4 border-t border-dark-border pt-6 sm:grid-cols-3 md:max-w-md md:justify-items-end">
              {footerLinks.map((link) => <Link key={link.label} href={link.href} className="text-sm text-[#F3F1EA] transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">{link.label}</Link>)}
              <Link href="https://www.linkedin.com/company/anithium/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-[#F3F1EA] transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></Link>
            </nav>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dark-border py-6 text-[11px] text-[#A9C0B6]">
          <span>© {new Date().getFullYear()} ANITHIUM. All rights reserved.</span>
          <span>Made with intent. · anithium.com</span>
        </div>
      </div>
    </footer>
  );
}
