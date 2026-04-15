import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import ContactContent from "@/components/site/ContactContent";

export const metadata: Metadata = {
  title: "Contact | eBliss Info Systems",
  description: "Request a quote, contact our team, and visit our Noida office location.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Contact"
        title="Request quote and consultation"
        description="Tell us about your goals. We will share a tailored solution approach with timelines and budget guidance."
      />
      <ContactContent />
    </main>
  );
}
