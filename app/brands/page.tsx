import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import BrandsGrid from "@/components/site/BrandsGrid";
import CtaBanner from "@/components/site/CtaBanner";

export const metadata: Metadata = {
  title: "Brands | eBliss Info Systems",
  description: "Explore our trusted technology brand ecosystem for infrastructure, security, and cloud delivery.",
};

export default function BrandsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Brands"
        title="Trusted technology alliances"
        description="We deliver and support solutions from global OEMs and software leaders."
      />
      <BrandsGrid />
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <CtaBanner title="Looking for a specific OEM stack?" primaryLabel="Talk to an Expert" />
      </div>
    </main>
  );
}
