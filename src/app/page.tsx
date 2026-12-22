import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { EducationSection } from "@/components/EducationSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { EventsSection } from "@/components/EventsSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { InvolvementSection } from "@/components/InvolvementSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#060a13] text-slate-200">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <EventsSection />
        <CertificationsSection />
        <InvolvementSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
