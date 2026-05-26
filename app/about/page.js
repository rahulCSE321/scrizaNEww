"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

import HeroSection from "@/components/about/HeroSection";
import AboutIntroSection from "@/components/about/AboutIntroSection";
import ValuesSection from "@/components/about/ValuesSection";
import MissionVisionSection from "@/components/about/MissionVisionSection";
import WhyChooseUsSection from "@/components/about/WhyChooseUsSection";
import CtaSection from "@/components/about/CtaSection";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header currentPage="about" />

      {/* Hero Section - Optimized */}
      <HeroSection />

      {/* Main About Section - Optimized */}
      <AboutIntroSection />

      {/* Mission, Vision Section */}
      <MissionVisionSection />

      {/* Values Section */}
      <ValuesSection />

      {/* Why Choose Scriza Section - Optimized */}
      <WhyChooseUsSection />
      {/* CTA Section */}
      <CtaSection />

      {/* <Certification /> */}
      <Footer />
      <ChatWidget />
    </div>
  );
}
