import AnimatedReveal from "@/components/site/AnimatedReveal";
import SectionTitle from "@/components/site/SectionTitle";
import { achievements, teamMembers } from "@/components/site/siteData";

export default function AboutContent() {
  return (
    <section className="mx-auto w-full max-w-7xl space-y-10 px-4 py-8 md:px-8 md:py-10">
      <AnimatedReveal className="glass-card p-7 md:p-10">
        <SectionTitle
          eyebrow="Company"
          title="Technology partner for growth-focused businesses"
          description="eBliss Info Systems delivers enterprise IT services, rental infrastructure, and transformation consulting with accountability and speed."
        />

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-white/15 bg-slate-900/45 p-5">
            <h3 className="text-xl font-semibold text-white">Mission</h3>
            <p className="mt-2 text-sm text-slate-300">
              Empower organizations with reliable digital infrastructure and practical solutions that improve operational performance.
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-slate-900/45 p-5">
            <h3 className="text-xl font-semibold text-white">Vision</h3>
            <p className="mt-2 text-sm text-slate-300">
              Become the most trusted strategic IT partner for ambitious companies across India and global growth markets.
            </p>
          </div>
        </div>
      </AnimatedReveal>

      <AnimatedReveal>
        <h3 className="text-2xl font-semibold text-white md:text-3xl">Leadership Team</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {teamMembers.map((member) => (
            <article key={member.name} className="glass-card p-5">
              <p className="text-lg font-semibold text-white">{member.name}</p>
              <p className="mt-2 text-sm text-cyan-200">{member.role}</p>
            </article>
          ))}
        </div>
      </AnimatedReveal>

      <AnimatedReveal>
        <h3 className="text-2xl font-semibold text-white md:text-3xl">Achievements</h3>
        <ul className="mt-5 grid gap-3 text-sm text-slate-300 md:grid-cols-2">
          {achievements.map((item) => (
            <li key={item} className="rounded-xl border border-white/15 bg-slate-900/45 p-4">
              {item}
            </li>
          ))}
        </ul>
      </AnimatedReveal>
    </section>
  );
}
