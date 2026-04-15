import Link from "next/link";
import AnimatedReveal from "@/components/site/AnimatedReveal";

type CtaBannerProps = {
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export default function CtaBanner({
  title = "Ready to scale your business?",
  description = "Talk to our solution architects and get a tailored roadmap in under 48 hours.",
  primaryHref = "/contact",
  primaryLabel = "Request Quote",
  secondaryHref = "/products",
  secondaryLabel = "View Products",
}: CtaBannerProps) {
  return (
    <AnimatedReveal className="my-20 rounded-3xl border border-white/15 bg-[linear-gradient(120deg,rgba(30,144,255,0.28),rgba(0,212,255,0.1),rgba(10,15,44,0.72))] p-8 shadow-[0_20px_80px_rgba(4,8,24,0.55)] md:p-12">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="space-y-3">
          <h3 className="text-2xl font-semibold text-white md:text-3xl">{title}</h3>
          <p className="max-w-2xl text-sm text-slate-200 md:text-base">{description}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href={primaryHref} className="button-primary">
            {primaryLabel}
          </Link>
          <Link href={secondaryHref} className="button-ghost">
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </AnimatedReveal>
  );
}
