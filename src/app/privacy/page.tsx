import type { Metadata } from "next";
import Link from "next/link";
import { PageLayout } from "@/components/layout/page-layout";
import { PageIntro } from "@/components/ui/page-intro";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Learn how ANITHIUM handles information submitted through its website contact form.",
  alternates: { canonical: "https://anithium.com/privacy" },
  openGraph: {
    type: "website",
    title: "Privacy | ANITHIUM",
    description: "How ANITHIUM handles information submitted through its website contact form.",
    url: "https://anithium.com/privacy"
  },
  robots: { index: true, follow: true }
};

const sections = [
  {
    title: "Information you provide",
    body: "When you use our contact form, we ask for your name, email address, the topic of your enquiry and your message. Company name is optional. Please do not include passwords, payment details or other sensitive personal information in the form."
  },
  {
    title: "How we use it",
    body: "We use the information you submit to understand and respond to your enquiry, communicate about a potential project and maintain the conversation related to your request. We do not use contact-form submissions to send unrelated marketing messages."
  },
  {
    title: "Email delivery",
    body: "When the contact form is configured and operational, submissions are sent to ANITHIUM through the Resend email delivery service. The information is also available to the authorised people who access the receiving email account. Resend processes the message to provide email delivery under its own terms and privacy practices."
  },
  {
    title: "Security and retention",
    body: "The form uses server-side validation and transport protections. No online service can guarantee absolute security. Enquiry messages may remain in the receiving mailbox and related backups for as long as needed to manage the conversation and legitimate business records. A fixed deletion schedule has not been published."
  },
  {
    title: "Your choices",
    body: "You can choose not to use the contact form and contact us through our public LinkedIn page instead. If you want to ask about a message you previously sent or request that we correct or delete information we hold, contact us through LinkedIn and identify the enquiry so we can locate it."
  },
  {
    title: "Changes to this notice",
    body: "We may update this notice when the website or its data practices change. The current version will be published on this page."
  }
];

export default function PrivacyPage() {
  return (
    <PageLayout>
      <PageIntro
        eyebrow="Privacy / Website information"
        title={<>Your information.<br /><span className="text-brand">Handled with care.</span></>}
        description="This notice explains what information the ANITHIUM website contact form asks for and how an enquiry is handled."
        note="Last updated · 29 December 2026"
      />
      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto grid max-w-[var(--content-width)] gap-12 px-[var(--page-gutter)] md:grid-cols-[0.45fr_1.55fr]">
          <aside className="h-fit md:sticky md:top-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">At a glance</p>
            <p className="mt-4 text-sm leading-7 text-muted">We collect only the details you choose to submit through the enquiry form, and use them to respond to that enquiry.</p>
          </aside>
          <div className="border-t border-border">
            {sections.map((section, index) => (
              <article key={section.title} className="border-b border-border py-8 md:py-10">
                <p className="text-xs font-semibold tracking-[0.15em] text-brand">0{index + 1}</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.045em]">{section.title}</h2>
                <p className="mt-4 max-w-3xl text-sm leading-8 text-muted">{section.body}</p>
              </article>
            ))}
            <p className="mt-8 text-xs leading-6 text-muted">Questions about this notice? <Link href="https://www.linkedin.com/company/anithium/" target="_blank" rel="noreferrer" className="font-semibold text-brand underline underline-offset-4">Contact ANITHIUM on LinkedIn</Link>.</p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
