import { ArrowUpRight, Clapperboard, Share2 } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";

const products = [
  { name: "Anithium Social", category: "SOCIAL WORKFLOW PLATFORM", description: "A workspace for planning, scheduling and understanding social content — bringing publishing workflows into one considered experience.", status: "In development", icon: Share2, code: "AS / 01", tone: "bg-[#DCEAE3] text-[#172B2A]" },
  { name: "Anithium Motion Studio", category: "MOTION CONTENT WORKSPACE", description: "A creative workspace focused on turning ideas and scripts into expressive, motion-led visual stories.", status: "In development", icon: Clapperboard, code: "AM / 02", tone: "bg-[#D6F36A] text-[#172B2A]" }
];

export function ProductsSection() {
  return (
    <section id="products" className="scroll-mt-20 bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[var(--content-width)] px-[var(--page-gutter)]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div><Eyebrow>Beyond client work</Eyebrow><h2 className="mt-5 max-w-2xl text-4xl leading-[1.02] font-semibold tracking-[-0.06em] sm:text-6xl">We build things<br />we want to <span className="text-brand">use ourselves.</span></h2></div>
          <p className="max-w-sm text-sm leading-7 text-muted">Alongside engineering services, we explore and develop our own tools — shaped by hands-on problems, experiments and everyday workflows.</p>
        </div>
        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <article key={product.code} className="group overflow-hidden rounded-[1.5rem] border border-border bg-surface">
                <div className={`relative flex min-h-[16rem] items-center justify-between overflow-hidden p-8 sm:p-10 ${product.tone}`}>
                  <span className="absolute -right-8 -top-20 size-64 rounded-full border border-current/15" />
                  <span className="absolute -right-1 -top-12 size-48 rounded-full border border-current/15" />
                  <div className="relative z-10"><p className="text-[10px] font-semibold tracking-[0.2em] opacity-70">{product.code}</p><Icon size={76} strokeWidth={1.1} className="mt-12 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105" aria-hidden="true" /></div>
                  <span className="absolute bottom-8 right-8 rounded-full border border-current/25 px-4 py-2 text-[10px] font-semibold tracking-[0.12em]">{product.status}</span>
                </div>
                <div className="p-8 sm:p-10">
                  <p className="text-[9px] font-semibold tracking-[0.2em] text-brand">{product.category}</p>
                  <div className="mt-3 flex items-start justify-between gap-4"><h3 className="text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">{product.name}</h3><ArrowUpRight size={20} className="mt-1 shrink-0 text-brand transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" /></div>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-muted">{product.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
