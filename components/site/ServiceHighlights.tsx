import AnimatedReveal from "@/components/site/AnimatedReveal";
import SectionTitle from "@/components/site/SectionTitle";
import { serviceHighlights } from "@/components/site/siteData";

export default function ServiceHighlights() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-14 md:px-8">
      <SectionTitle
        eyebrow="Core Strength"
        title="Built for mission-critical delivery"
        description="From strategy to operations, our teams combine domain expertise with practical execution discipline."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {serviceHighlights.map((item, index) => (
          <AnimatedReveal key={item.title} delay={index * 0.08}>
            <article className="glass-card h-full p-6">
              <p className="text-sm font-medium tracking-[0.18em] text-cyan-300">{item.icon}</p>
              <h3 className="mt-6 text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{item.description}</p>
            </article>
          </AnimatedReveal>
        ))}
      </div>
    </section>
  );
}
