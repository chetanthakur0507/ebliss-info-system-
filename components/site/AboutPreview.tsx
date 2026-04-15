import Image from "next/image";
import Link from "next/link";
import AnimatedReveal from "@/components/site/AnimatedReveal";
import SectionTitle from "@/components/site/SectionTitle";

export default function AboutPreview() {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-16 md:grid-cols-2 md:items-center md:px-8">
      <AnimatedReveal>
        <Image
          src="/ourmission-CZSD-Nws.png"
          alt="Our mission"
          width={920}
          height={640}
          className="h-[340px] w-full rounded-3xl border border-white/15 object-cover md:h-[430px]"
        />
      </AnimatedReveal>

      <AnimatedReveal delay={0.08} className="space-y-6">
        <SectionTitle
          eyebrow="About Us"
          title="15+ years of trusted technology execution"
          description="We help organizations modernize operations with strategic consulting, reliable rentals, and managed services."
        />
        <p className="text-sm leading-relaxed text-slate-300 md:text-base">
          Our multidisciplinary team brings together cloud engineers, CRM consultants, cybersecurity experts, and IoT specialists. We design practical, scalable systems that create business value quickly.
        </p>
        <Link href="/about" className="button-ghost inline-flex">
          Learn More
        </Link>
      </AnimatedReveal>
    </section>
  );
}
