import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { LEGAL_UPDATED, formatLongDate } from "@/lib/legal-dates";

export const metadata: Metadata = {
  title: "About Sumly",
  description: "Learn how Sumly builds fast, privacy-first online calculators and browser utilities.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LegalPage title="About Sumly" updated={formatLongDate(LEGAL_UPDATED.privacy)}>
      <p>
        Sumly is a collection of free, fast, privacy-first calculators, converters, and browser
        utilities built for everyday work across finance, marketing, design, development, health,
        and document workflows.
      </p>

      <h2>Built to run in your browser</h2>
      <ul>
        <li>Calculations, file conversions, and PDF edits run locally on your device.</li>
        <li>No account sign-up, no paywalls, and no server-side storage of your files or inputs.</li>
        <li>Every tool is designed to load fast and work cleanly on desktop and mobile.</li>
      </ul>
    </LegalPage>
  );
}
