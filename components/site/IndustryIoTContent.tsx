import Image from "next/image";
import AnimatedReveal from "@/components/site/AnimatedReveal";
import SectionTitle from "@/components/site/SectionTitle";
import { iotLayers, iotUseCases, roiMetrics } from "@/components/site/siteData";

export default function IndustryIoTContent() {
  return (
    <section className="mx-auto w-full max-w-7xl space-y-12 px-4 py-8 md:px-8 md:py-10">
      <AnimatedReveal className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div className="space-y-4">
          <SectionTitle
            eyebrow="Industry IoT"
            title="Smart factory programs that convert data into action"
            description="Unify industrial telemetry, maintenance workflows, and executive dashboards through a secure IoT architecture."
          />
          <p className="text-sm text-slate-300 md:text-base">
            We integrate OT + IT systems to deliver resilient, measurable smart-factory outcomes for manufacturing leaders.
          </p>
        </div>

        <Image
          src="/IoT-BVZ2iHFo.jpg"
          alt="Smart factory"
          width={980}
          height={660}
          className="h-[320px] w-full rounded-3xl border border-white/15 object-cover"
        />
      </AnimatedReveal>

      <AnimatedReveal>
        <h3 className="text-2xl font-semibold text-white md:text-3xl">IoT Architecture (4 Layers)</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {iotLayers.map((layer) => (
            <article key={layer.title} className="glass-card p-5">
              <h4 className="text-lg font-semibold text-cyan-100">{layer.title}</h4>
              <p className="mt-2 text-sm text-slate-300">{layer.description}</p>
            </article>
          ))}
        </div>
      </AnimatedReveal>

      <AnimatedReveal className="grid gap-6 md:grid-cols-2">
        <div className="glass-card p-6">
          <h3 className="text-xl font-semibold text-white">Use Cases</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {iotUseCases.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-xl font-semibold text-white">ROI Metrics</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {roiMetrics.map((metric) => (
              <div key={metric.label} className="rounded-xl border border-white/15 bg-slate-900/45 p-4">
                <p className="text-2xl font-semibold text-cyan-200">{metric.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.12em] text-slate-300">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedReveal>
    </section>
  );
}
