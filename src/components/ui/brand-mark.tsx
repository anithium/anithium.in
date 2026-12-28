import type { SVGProps } from "react";

type BrandMarkProps = SVGProps<SVGSVGElement> & { title?: string };

export function BrandMark({ title = "ANITHIUM mark", ...props }: BrandMarkProps) {
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label={title} fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="1" y="1" width="62" height="62" rx="31" fill="#102321" />
      <path d="M17 44.5 30.4 17h3.2L47 44.5h-8.3l-6.7-14.8-6.8 14.8H17Z" fill="#F3F1EA" />
      <path d="M27.2 36.2h10.1l-2.6 5.3h-10l2.5-5.3Z" fill="#D6F36A" />
    </svg>
  );
}
