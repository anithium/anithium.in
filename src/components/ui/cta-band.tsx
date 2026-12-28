import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type CtaBandProps = {
  eyebrow?: string;
  title: string;
  description: string;
  label?: string;
  href?: string;
};

export function CtaBand({ eyebrow = "Start a conversation", title, description, label = "Get in touch", href = "/contact" }: CtaBandProps) {
  return (
    <section className="bg-brand py-16 text-white md:py-20">
      <div className="mx-auto flex max-w-[var(--content-width)] flex-col gap-8 px-[var(--page-gutter)] md:flex-row md:items-end md:justify-between">
        <div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">{eyebrow}</p><h2 className="mt-5 max-w-2xl text-4xl leading-[1] font-semibold tracking-[-0.06em] sm:text-5xl">{title}</h2><p className="mt-5 max-w-xl text-sm leading-7 text-white/75">{description}</p></div>
        <Link href={href} className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-accent px-6 py-4 text-sm font-semibold text-dark transition-transform hover:-translate-y-1 hover:bg-[#C4E64E] md:self-auto">{label}<ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
