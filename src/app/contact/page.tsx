import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { LEGAL_UPDATED, formatLongDate } from "@/lib/legal-dates";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach the Sumly team for bug reports, tool requests, or privacy inquiries.",
  alternates: { canonical: "/contact" },
};

const contact = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@sumly.cc";

export default function ContactPage() {
  return (
    <LegalPage title="Contact" updated={formatLongDate(LEGAL_UPDATED.contact)}>
      <p>
        Have a question, found a bug, or want to suggest a new calculator or utility? Reach out
        anytime.
      </p>

      <h2>Email</h2>
      <p>
        You can contact us at <a href={`mailto:${contact}`}>{contact}</a>.
      </p>

      <h2>Bug reports &amp; feedback</h2>
      <p>
        When reporting an issue with a tool, please include the tool URL, your browser, and the
        inputs you used so we can reproduce and fix it quickly.
      </p>
    </LegalPage>
  );
}
