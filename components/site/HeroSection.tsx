"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import AnimatedReveal from "@/components/site/AnimatedReveal";

const ThreeHeroScene = dynamic(() => import("@/components/site/ThreeHeroScene"), {
  ssr: false,
});

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-20 pt-16 md:pt-24">
      <div className="absolute -left-20 top-12 h-80 w-80 rounded-full bg-cyan-500/20 blur-[100px]" />
      <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 md:grid-cols-2 md:items-center md:px-8">
        <AnimatedReveal className="space-y-8">
          <p className="text-xs uppercase tracking-[0.26em] text-cyan-300">Corporate IT Services + Rental + Solutions</p>
          <h1 className="text-balance text-4xl font-semibold leading-tight text-white md:text-6xl">
            Grow Quickly. Spend Wisely.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
            Enterprise-grade IT rentals and digital transformation services for startups, SMEs, retail, and manufacturing organizations.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="button-primary">
              Get Started
            </Link>
            <Link href="/products" className="button-ghost">
              View Products
            </Link>
          </div>
        </AnimatedReveal>

        <AnimatedReveal delay={0.12}>
          <ThreeHeroScene />
        </AnimatedReveal>
      </div>
    </section>
  );
}
