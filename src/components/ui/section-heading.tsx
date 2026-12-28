import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  light?: boolean;
};

export function SectionHeading({ eyebrow, title, description, light = false }: SectionHeadingProps) {
  return (
    <div>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`mt-5 max-w-3xl text-3xl leading-[1.04] font-semibold tracking-[-0.06em] sm:text-5xl ${light ? "text-[#F3F1EA]" : "text-foreground"}`}>{title}</h2>
      {description ? <p className={`mt-5 max-w-2xl text-sm leading-7 ${light ? "text-[#B6C9C1]" : "text-muted"}`}>{description}</p> : null}
    </div>
  );
}
