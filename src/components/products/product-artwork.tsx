import type { SVGProps } from "react";

type ProductArtworkProps = SVGProps<SVGSVGElement> & { variant: "social" | "motion" };

export function ProductArtwork({ variant, ...props }: ProductArtworkProps) {
  if (variant === "social") {
    return (
      <svg viewBox="0 0 560 360" role="img" aria-label="Abstract illustration of a social publishing calendar" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="34" y="28" width="492" height="304" rx="22" fill="#FFFEFA" stroke="#B7C9BF" />
        <path d="M34 82H526" stroke="#D5DED7" />
        <circle cx="62" cy="55" r="5" fill="#176B63" /><circle cx="80" cy="55" r="5" fill="#D6F36A" /><circle cx="98" cy="55" r="5" fill="#D5DED7" />
        <rect x="62" y="108" width="108" height="194" rx="12" fill="#E7EEE8" />
        <rect x="80" y="129" width="72" height="8" rx="4" fill="#176B63" opacity=".65" />
        <rect x="80" y="150" width="55" height="6" rx="3" fill="#A7B9AE" />
        <rect x="80" y="181" width="72" height="34" rx="7" fill="#D6F36A" />
        <rect x="80" y="226" width="72" height="34" rx="7" fill="#FFFEFA" stroke="#D5DED7" />
        <rect x="80" y="271" width="72" height="15" rx="5" fill="#176B63" opacity=".15" />
        {Array.from({ length: 3 }).map((_, row) => Array.from({ length: 4 }).map((__, col) => {
          const x = 190 + col * 78;
          const y = 108 + row * 62;
          return <g key={`${row}-${col}`}><rect x={x} y={y} width="66" height="50" rx="8" fill={row === 1 && col === 2 ? "#D6F36A" : "#F3F1EA"} stroke="#D5DED7" /><path d={`M${x + 10} ${y + 13}h22`} stroke="#176B63" strokeWidth="3" strokeLinecap="round" /><path d={`M${x + 10} ${y + 23}h40`} stroke="#A7B9AE" strokeWidth="3" strokeLinecap="round" /></g>;
        }))}
        <rect x="346" y="238" width="150" height="64" rx="12" fill="#102321" />
        <circle cx="369" cy="260" r="8" fill="#D6F36A" /><path d="M389 257h84M389 270h56" stroke="#F3F1EA" strokeWidth="5" strokeLinecap="round" opacity=".75" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label="Abstract illustration of a kinetic typography motion workspace" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="34" y="28" width="492" height="304" rx="22" fill="#102321" />
      <circle cx="440" cy="102" r="76" stroke="#52716A" strokeWidth="1.5" /><circle cx="440" cy="102" r="49" stroke="#52716A" strokeWidth="1.5" />
      <path d="M76 76h58M76 91h32" stroke="#A9C0B6" strokeWidth="4" strokeLinecap="round" />
      <text x="76" y="190" fill="#F3F1EA" fontFamily="Arial,sans-serif" fontSize="76" fontWeight="700" letterSpacing="-7">MOVE</text>
      <text x="80" y="249" fill="#D6F36A" fontFamily="Arial,sans-serif" fontSize="58" fontWeight="700" letterSpacing="-5">WITH</text>
      <text x="80" y="300" fill="#F3F1EA" fontFamily="Arial,sans-serif" fontSize="58" fontWeight="700" letterSpacing="-5">MEANING.</text>
      <path d="M352 185h118M352 202h83M352 219h98" stroke="#52716A" strokeWidth="5" strokeLinecap="round" />
      <rect x="76" y="314" width="408" height="6" rx="3" fill="#34504A" /><rect x="76" y="314" width="170" height="6" rx="3" fill="#D6F36A" />
      <path d="M246 307v20M350 307v20M424 307v20" stroke="#A9C0B6" strokeWidth="2" />
    </svg>
  );
}
