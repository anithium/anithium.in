import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a href="#" className="brand-lockup footer-brand">
          <Image src="/images/anithium-symbol-white.svg" alt="" width={26} height={26} />
          <span>ANITHIUM</span>
        </a>
        <p>Build Smarter. Secure Better. Engineer What’s Next.</p>
        <a href="https://www.linkedin.com/company/anithium/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
        <span>© {new Date().getFullYear()} ANITHIUM</span>
      </div>
    </footer>
  );
}
