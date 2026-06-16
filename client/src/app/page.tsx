import HeroSection from "@/components/HeroSection";
import CoursesPreview from "@/components/CoursesPreview";
import ChallengesPreview from "@/components/ChallengesPreview";
import HackathonsPreview from "@/components/HackathonsPreview";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CoursesPreview />
      <ChallengesPreview />
      <HackathonsPreview />
      <CTASection />
      <Footer />
    </>
  );
}
