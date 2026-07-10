import HeroSection from "@/sections/HeroSection";
import AboutSection from "@/sections/AboutSection";
import SkillsSection from "@/sections/SkillsSection";
import ExperienceSection from "@/sections/ExperienceSection";
import ContactSection from "@/sections/ContactSection";

export default function App() {
  return (
    <div className="relative min-h-screen">
      <div className="noise-overlay" />
      <div className="glow-bottom" />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />

        <footer className="py-12 px-6 text-center relative z-10">
          <p className="text-[#8a8580] text-sm">
            &copy; {new Date().getFullYear()} Alex Chen. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}
