"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import AnimatedReveal from "@/components/site/AnimatedReveal";
import SectionTitle from "@/components/site/SectionTitle";
import { portfolioItems } from "@/components/site/siteData";

const tabs = ["All", "Rentals", "Cloud", "Security", "Software"] as const;

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");

  const filtered = useMemo(() => {
    if (activeTab === "All") return portfolioItems;
    return portfolioItems.filter((item) => item.category === activeTab);
  }, [activeTab]);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-14 md:px-8">
      <SectionTitle
        eyebrow="Portfolio"
        title="Result-oriented projects across key domains"
        description="Explore selected engagements delivered for rentals, cloud adoption, cybersecurity, and software enablement."
      />

      <div className="mt-8 flex flex-wrap gap-3">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              type="button"
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                isActive
                  ? "border-cyan-300 bg-cyan-300/15 text-cyan-100"
                  : "border-white/15 text-slate-300 hover:border-white/40 hover:text-white"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item, index) => (
          <AnimatedReveal key={item.title} delay={index * 0.06}>
            <article className="group overflow-hidden rounded-2xl border border-white/15 bg-slate-950/45">
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={720}
                  height={460}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="space-y-3 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">{item.category}</p>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-slate-300">{item.summary}</p>
              </div>
            </article>
          </AnimatedReveal>
        ))}
      </div>
    </section>
  );
}
