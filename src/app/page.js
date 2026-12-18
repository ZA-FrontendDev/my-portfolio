import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import EmailSection from "./components/EmailSection";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import PortfolioMotion from "./components/PortfolioMotion";
import TechStackSection from "./components/TechStackSection";

export default function Home() {
  return (
    <PortfolioMotion>
    <main className="portfolio flex min-h-screen flex-col overflow-hidden">
      <Navbar />
      <HeroSection />
      <div className="portfolio-content mx-auto px-6 sm:px-10 lg:px-16 py-4 w-full max-w-[1280px]">
        <AboutSection />
        <TechStackSection />
        <Experience />
        <ProjectsSection />
        <EmailSection />
      </div>
      <Footer />
    </main>
    </PortfolioMotion>
  );
}
