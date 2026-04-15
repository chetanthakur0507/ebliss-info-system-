"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import AnimatedReveal from "@/components/site/AnimatedReveal";
import SectionTitle from "@/components/site/SectionTitle";
import { products } from "@/components/site/siteData";

const categories = [
  "All",
  "Laptops",
  "Desktops",
  "Servers",
  "Printers",
  "CCTV",
  "Firewall",
  "Software License",
] as const;

export default function ProductsCatalog() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");

  const visibleProducts = useMemo(() => {
    if (activeCategory === "All") return products;
    return products.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8 md:py-10">
      <SectionTitle
        eyebrow="Products"
        title="Dynamic product catalog for flexible IT operations"
        description="Browse rental-ready and procurement-ready hardware and software categories."
      />

      <div className="mt-8 flex flex-wrap gap-3">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              type="button"
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                isActive
                  ? "border-cyan-300 bg-cyan-300/15 text-cyan-100"
                  : "border-white/15 text-slate-300 hover:border-white/35 hover:text-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visibleProducts.map((item, index) => (
          <AnimatedReveal key={item.name} delay={index * 0.05}>
            <article className="glass-card h-full overflow-hidden p-0">
              <Image
                src={item.image}
                alt={item.name}
                width={860}
                height={520}
                className="h-48 w-full object-cover"
              />
              <div className="space-y-3 p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-cyan-300">{item.category}</p>
                <h3 className="text-xl font-semibold text-white">{item.name}</h3>
                <p className="text-sm text-slate-300">{item.description}</p>
              </div>
            </article>
          </AnimatedReveal>
        ))}
      </div>
    </section>
  );
}
