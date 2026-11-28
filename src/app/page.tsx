
import Navbar from "@/components/landing/navbar";
import HeroSection from "@/components/landing/sections/hero-section";
import ProblemSection from "@/components/landing/sections/problem-section";
import StatisticsSection from "@/components/landing/sections/statistics-section";
import SolutionSection from "@/components/landing/sections/solution-section";
import HowItWorksSection from "@/components/landing/sections/how-it-works-section";
import FeaturesSection from "@/components/landing/sections/features-section";
import VideoSection from "@/components/landing/sections/video-section";
import TechnologySection from "@/components/landing/sections/technology-section";
import CTASection from "@/components/landing/sections/cta-section";
import Footer from "@/components/landing/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <StatisticsSection />
      <SolutionSection />
      <HowItWorksSection />
      <FeaturesSection />
      <VideoSection />
      <TechnologySection />
      <CTASection />
      <Footer />
    </main>
  );
}
