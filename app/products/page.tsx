import type { Metadata } from "next";
import PageHeader from "@/components/site/PageHeader";
import ProductsCatalog from "@/components/site/ProductsCatalog";
import CtaBanner from "@/components/site/CtaBanner";

export const metadata: Metadata = {
  title: "Products | eBliss Info Systems",
  description: "Explore rental and enterprise product categories including laptops, servers, CCTV, and software.",
};

export default function ProductsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Products"
        title="Hardware and software catalog for every business stage"
        description="Dynamic categories to quickly discover products for rental, expansion, or modernization programs."
      />
      <ProductsCatalog />
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <CtaBanner title="Need pricing for bulk or rental orders?" primaryLabel="Request Pricing" />
      </div>
    </main>
  );
}
