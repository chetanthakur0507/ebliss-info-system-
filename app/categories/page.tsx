import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import IndustryIoTContent from "@/components/site/IndustryIoTContent";
import CtaBanner from "@/components/site/CtaBanner";

export const metadata: Metadata = {
  title: "Industry IoT | eBliss Info Systems",
  description: "Smart factory strategy, IoT architecture, use cases, and ROI metrics for manufacturing businesses.",
};

export default function CategoriesPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Categories"
        title="Industry and IoT transformation"
        description="Built for manufacturing and operations-heavy teams aiming for measurable smart-factory outcomes."
      />
      <IndustryIoTContent />
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <CtaBanner title="Plan your smart factory roadmap" primaryLabel="Book IoT Consultation" />
      </div>
    </main>
  );
}
