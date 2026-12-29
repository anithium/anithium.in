import Image from "next/image";

type BrandMarkProps = {
  className?: string;
  title?: string;
  variant?: "dark" | "light";
};

export function BrandMark({ className, title = "ANITHIUM", variant = "dark" }: BrandMarkProps) {
  const src = variant === "light" ? "/brand/anithium-symbol-light.svg" : "/brand/anithium-symbol.svg";

  return <Image src={src} width={48} height={48} alt={title} className={className} priority />;
}
