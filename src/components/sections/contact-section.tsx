import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 bg-brand py-20 text-white md:py-28">
      <div className="mx-auto flex max-w-[var(--content-width)] flex-col gap-8 px-[var(--page-gutter)] md:flex-row md:items-end md:justify-between">
        <div><Eyebrow light>Start something meaningful</Eyebrow><h2 className="mt-6 max-w-3xl text-5xl leading-[0.95] font-semibold tracking-[-0.065em] sm:text-7xl">Have a challenge<br />worth solving?</h2><p className="mt-6 max-w-lg text-sm leading-7 text-white/75">Tell us what you are exploring, building or trying to improve. Let&apos;s start with a conversation.</p></div>
        <a href="https://www.linkedin.com/company/anithium/" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-accent px-6 py-4 text-sm font-semibold text-dark transition-all hover:-translate-y-1 hover:bg-[#C4E64E] md:self-auto">Connect with us <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
