import { useTheme } from "../../context/ThemeContext";
import LandingNavbar from "./LandingNavbar";
import HeroSection from "./HeroSection";
import PlatformOverview from "./PlatformOverview";
import FeaturesSection from "./FeaturesSection";
import ProductShowcase from "./ProductShowcase";
import WorkflowSection from "./WorkflowSection";
import RoleExperience from "./RoleExperience";
import FAQSection from "./FAQSection";
import FinalCTA from "./FinalCTA";
import LandingFooter from "./LandingFooter";

export default function LandingPage() {
  const { darkMode } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-[#0C0D0E] text-[#F1F2F3]" : "bg-[#F4F4F3] text-[#202122]"
      }`}
    >
      {/* Sticky Top Navigation */}
      <LandingNavbar />

      <main className="relative isolate overflow-hidden">
        {/* Background gradient */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-20 ${
            darkMode
              ? "bg-linear-to-br from-[#0C0D0E] via-[#18191B] to-[#0C0D0E]"
              : "bg-linear-to-br from-white via-[#F4F4F3] to-[#D5D7D8]"
          }`}
        />

        {/* Architectural grid overlay */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 bg-size-[64px_64px] mask-[linear-gradient(to_bottom,black,transparent_90%)] ${
            darkMode
              ? "bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)]"
              : "bg-[linear-gradient(to_right,#20212209_1px,transparent_1px),linear-gradient(to_bottom,#20212209_1px,transparent_1px)]"
          }`}
        />

        {/* Ambient metallic glow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -right-40 -top-48 -z-10 size-[650px] rounded-full blur-[140px] ${
            darkMode ? "bg-[#C5C9CD]/10" : "bg-white/90"
          }`}
        />

        {/* Cohesive Sections Container */}
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* 01 - Hero & Platform Preview */}
          <HeroSection />

          {/* 02 - Platform Overview */}
          <PlatformOverview />

          {/* 03 - Platform Capabilities (Features Bento) */}
          <FeaturesSection />

          {/* 04 - Product Showcase */}
          <ProductShowcase />

          {/* 05 - The Process / Workflow */}
          <WorkflowSection />

          {/* 06 - Role-Based Experience */}
          <RoleExperience />

          {/* 07 - FAQ Section */}
          <FAQSection />

          {/* 08 - Final Institutional Call to Action */}
          <FinalCTA />
        </div>
      </main>

      {/* 09 - Institutional Footer */}
      <LandingFooter />
    </div>
  );
}
