import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import AboutContent from "@/components/site/AboutContent";
import CtaBanner from "@/components/site/CtaBanner";

export const metadata: Metadata = {
  title: "About | eBliss Info Systems",
  description: "Discover our mission, vision, team, and achievements across 15+ years of IT delivery.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="About"
        title="Driven by trust, built on execution"
        description="Learn about our mission, leadership, and delivery culture powering enterprise transformation."
      />
      <AboutContent />
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <CtaBanner title="Want to collaborate with our team?" primaryLabel="Start a Conversation" />
      </div>
    </main>
  );
}
