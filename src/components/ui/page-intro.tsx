import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  note?: string;
};

export function PageIntro({ eyebrow, title, description, note }: PageIntroProps) {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)] pb-16 pt-20 md:pb-24 md:pt-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-7 max-w-5xl text-[clamp(3rem,7vw,6.8rem)] leading-[0.94] font-semibold tracking-[-0.075em]">{title}</h1>
        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">{description}</p>
          {note ? <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand md:text-right">{note}</p> : null}
        </div>
      </div>
    </section>
  );
}
