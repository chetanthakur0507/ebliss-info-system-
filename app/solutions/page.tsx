import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import SolutionsContent from "@/components/site/SolutionsContent";
import CtaBanner from "@/components/site/CtaBanner";

export const metadata: Metadata = {
  title: "Solutions | eBliss Info Systems",
  description: "CRM, IoT, cloud migration, and security solutions for modern businesses.",
};

export default function SolutionsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Solutions"
        title="Enterprise solutions tailored for growth and resilience"
        description="Accelerate digital initiatives with structured delivery models across CRM, IoT, cloud, and cybersecurity."
      />
      <SolutionsContent />
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <CtaBanner />
      </div>
    </main>
  );
}
