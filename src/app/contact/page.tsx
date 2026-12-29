import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Linkedin } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a conversation with ANITHIUM about software engineering, applied AI or digital product development.",
  alternates: { canonical: `${siteConfig.url}/contact` },
  openGraph: { title: "Contact | ANITHIUM", description: "Start a conversation about engineering, applied AI or digital products.", url: `${siteConfig.url}/contact`, type: "website" }
};

export default function ContactPage() {
  return (
    <PageLayout>
      <PageIntro
        eyebrow="Contact / Start a conversation"
        title={<>Every good project<br />starts with a <span className="text-brand">conversation.</span></>}
        description="Tell us what you are thinking about, what you are trying to solve or where your current system is getting in the way."
        note="No pitch deck required."
      />
      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-[var(--content-width)] gap-12 px-[var(--page-gutter)] lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <aside>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">Reach ANITHIUM</p>
            <h2 className="mt-5 max-w-lg text-3xl font-semibold tracking-[-0.05em]">A little context is a good place to begin.</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted">Share a few details about your idea, product or technical challenge. We will use them to understand the conversation before replying.</p>
            <Link href="https://www.linkedin.com/company/anithium/" target="_blank" rel="noreferrer" className="group mt-8 inline-flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 transition-colors hover:border-brand">
              <Linkedin size={18} className="text-brand" aria-hidden="true" />
              <span className="text-sm font-semibold">Prefer LinkedIn?</span>
              <ArrowUpRight size={16} className="text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </aside>
          <div className="rounded-3xl border border-border bg-background p-6 sm:p-9">
            <ContactForm />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
