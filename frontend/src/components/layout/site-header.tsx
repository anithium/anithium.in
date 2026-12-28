import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import MobileNav from "@/components/layout/mobile-nav";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#" className="brand-lockup" aria-label="ANITHIUM home">
          <Image src="/images/anithium-symbol-white.svg" alt="" width={34} height={34} priority />
          <span>ANITHIUM</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#capabilities">Capabilities</a>
          <a href="#approach">Approach</a>
          <a href="#about">About</a>
        </nav>
        <a href="#contact" className="header-cta">Let's talk <ArrowUpRight size={15} /></a>
        <MobileNav />
      </div>
    </header>
  );
}
