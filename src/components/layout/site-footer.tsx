import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const footerLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/anithium/", external: true },
  { label: "Capabilities", href: "/#capabilities", external: false },
  { label: "Products", href: "/#products", external: false },
  { label: "Contact", href: "/#contact", external: false }
];

export function SiteFooter() {
  return (
    <footer className="bg-dark text-[#F3F1EA]">
      <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]">
        <div className="grid gap-12 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A9C0B6]">ANITHIUM / INDEPENDENT TECHNOLOGY PRACTICE</p>
            <h2 className="mt-6 max-w-2xl text-5xl leading-[0.98] font-semibold tracking-[-0.065em] sm:text-7xl">
              Have a good<br />problem to solve<span className="text-accent">?</span>
            </h2>
            <a href="https://www.linkedin.com/company/anithium/" target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-dark transition-transform hover:-translate-y-1">
              Connect with Anithium <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="flex flex-col justify-end md:items-end">
            <p className="max-w-sm text-sm leading-7 text-[#B6C9C1] md:text-right">
              Engineering services and independent products, brought together by curiosity, clarity and care for the details.
            </p>
            <nav aria-label="Footer navigation" className="mt-8 grid grid-cols-2 gap-x-10 gap-y-4 md:justify-items-end">
              {footerLinks.map((link) => (
                <Link key={link.label} href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined} className="text-sm text-[#F3F1EA] transition-colors hover:text-accent">
                  {link.label}{link.external ? " ↗" : ""}
                </Link>
              ))}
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
