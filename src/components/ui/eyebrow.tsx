import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  light?: boolean;
};

export function Eyebrow({ children, light = false }: EyebrowProps) {
  return (
    <p className={`inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] ${light ? "text-white/90" : "text-brand"}`}>
      <span className={`size-1.5 rounded-full ${light ? "bg-accent" : "bg-brand"}`} aria-hidden="true" />
      {children}
    </p>
  );
}
