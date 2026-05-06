import HeroSection from "../components/home/HeroSection";
import IntroSection from "../components/home/IntroSection";
import RoadmapSection from "../components/home/RoadmapSection";
import CommunityStatsSection from "../components/home/CommunityStatsSection";
import ProjectsSection from "../components/home/ProjectsSection";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <HeroSection />
        <IntroSection />
        <RoadmapSection />
        <CommunityStatsSection />
        <ProjectsSection />
      </main>

      <Footer />
    </div>
  );
}

