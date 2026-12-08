import AboutSection from "./components/sections/about/AboutSection.jsx";
import ContactSection from "./components/sections/contact/ContactSection.jsx";
import ExperienceSection from "./components/sections/experience/ExperienceSection.jsx";
import HeroSection from "./components/sections/hero/HeroSection.jsx";
import ProjectsSection from "./components/sections/projects/ProjectsSection.jsx";
import SkillsSection from "./components/sections/skills/SkillsSection.jsx";
import SiteFooter from "./components/layout/SiteFooter.jsx";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import useScrollReveal from "./hooks/useScrollReveal.js";

function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen overflow-hidden bg-page text-text">
      <div className="relative overflow-hidden bg-[radial-gradient(ellipse_at_77%_36%,rgba(201,255,79,0.07),transparent_37%),linear-gradient(132deg,#08090b_0%,#0e1014_56%,#090a0d_100%)] text-text">
        <SiteHeader />
        <HeroSection />
      </div>
      <main>
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
