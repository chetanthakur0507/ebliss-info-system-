import type { Metadata } from "next";
import HeroSection from "@/components/site/HeroSection";
import ServiceHighlights from "@/components/site/ServiceHighlights";
import AboutPreview from "@/components/site/AboutPreview";
import PortfolioSection from "@/components/site/PortfolioSection";
import CtaBanner from "@/components/site/CtaBanner";

export const metadata: Metadata = {
	title: "Home | eBliss Info Systems",
	description:
		"Grow quickly and spend wisely with premium IT rental, CRM, IoT, cloud, and security solutions.",
};

export default function HomePage() {
	return (
		<main>
			<HeroSection />
			<ServiceHighlights />
			<AboutPreview />
			<PortfolioSection />
			<div className="mx-auto w-full max-w-7xl px-4 md:px-8">
				<CtaBanner />
			</div>
		</main>
	);
}
