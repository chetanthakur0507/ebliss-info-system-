import AnimatedReveal from "@/components/site/AnimatedReveal";

type PageHeaderProps = {
  title: string;
  description: string;
  eyebrow: string;
};

export default function PageHeader({ title, description, eyebrow }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden pb-10 pt-16 md:pb-14 md:pt-20">
      <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[110px]" />
      <AnimatedReveal className="mx-auto w-full max-w-7xl space-y-4 px-4 md:px-8">
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">{eyebrow}</p>
        <h1 className="max-w-4xl text-balance text-4xl font-semibold text-white md:text-6xl">{title}</h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-300 md:text-lg">{description}</p>
      </AnimatedReveal>
    </section>
  );
}
