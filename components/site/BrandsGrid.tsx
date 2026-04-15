import AnimatedReveal from "@/components/site/AnimatedReveal";
import SectionTitle from "@/components/site/SectionTitle";
import { brands } from "@/components/site/siteData";

export default function BrandsGrid() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8 md:py-10">
      <SectionTitle
        eyebrow="Brands"
        title="Technology ecosystem we deliver and support"
        description="Certified partnerships and implementation capabilities across infrastructure, security, and productivity platforms."
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        {brands.map((brand, index) => (
          <AnimatedReveal key={brand} delay={index * 0.05}>
            <div className="glass-card flex h-28 items-center justify-center p-4 text-center text-xl font-semibold tracking-wide text-white">
              {brand}
            </div>
          </AnimatedReveal>
        ))}
      </div>
    </section>
  );
}
