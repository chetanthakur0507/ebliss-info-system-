import Image from "next/image";
import AnimatedReveal from "@/components/site/AnimatedReveal";
import SectionTitle from "@/components/site/SectionTitle";
import { solutions } from "@/components/site/siteData";

export default function SolutionsContent() {
  return (
    <section className="mx-auto w-full max-w-7xl space-y-16 px-4 py-6 md:px-8 md:py-10">
      <SectionTitle
        eyebrow="Solutions"
        title="From CRM acceleration to IoT transformation"
        description="Purpose-built programs with clear scope, measurable KPIs, and industry-tested implementation patterns."
      />

      {solutions.map((solution, index) => (
        <AnimatedReveal
          key={solution.slug}
          className="grid gap-6 rounded-3xl border border-white/12 bg-slate-950/40 p-5 md:grid-cols-[1.15fr_1fr] md:p-8"
          delay={index * 0.05}
        >
          <div className="space-y-5">
            <h3 className="text-2xl font-semibold text-white md:text-3xl">{solution.title}</h3>
            <p className="text-sm leading-relaxed text-slate-300 md:text-base">{solution.summary}</p>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="text-sm uppercase tracking-[0.18em] text-cyan-300">Features</h4>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {solution.features.map((feature) => (
                    <li key={feature}>- {feature}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm uppercase tracking-[0.18em] text-cyan-300">Process (4 Steps)</h4>
                <ol className="mt-3 space-y-2 text-sm text-slate-300">
                  {solution.process.map((step, idx) => (
                    <li key={step}>{idx + 1}. {step}</li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="rounded-2xl border border-cyan-300/25 bg-cyan-400/5 p-4 text-sm text-cyan-100">
              <strong>Case Study:</strong> {solution.caseStudy}
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-[0.18em] text-cyan-300">Tech Stack</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {solution.techStack.map((tech) => (
                  <span key={tech} className="rounded-full border border-white/20 px-3 py-1 text-xs text-slate-200">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/15">
            <Image
              src={solution.image}
              alt={solution.title}
              width={920}
              height={920}
              className="h-full min-h-[260px] w-full object-cover"
            />
          </div>
        </AnimatedReveal>
      ))}
    </section>
  );
}
