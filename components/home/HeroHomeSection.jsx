"use client";

import { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DemoBookingForm from "@/components/DemoBookingForm";

const HeroHomeSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] lg:min-h-[80svh] sm:pb-16 flex items-center overflow-hidden"
    >
      {/* ================= Background Image (LCP) ================= */}
      <Image
        src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80"
        alt="Corporate Office Background"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* ================= Single Optimized Overlay ================= */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />

      {/* ================= Content ================= */}
      <div className="relative z-10 container mx-auto px-4 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center max-w-7xl mx-auto">
          
          {/* Left Column: Text Content */}
          <div className="text-left space-y-6">
            <Badge
              variant="outline"
              className="text-white border-white/30 bg-white/10 backdrop-blur-md shadow-2xl text-sm md:text-base px-6 py-2 rounded-full font-bold uppercase tracking-widest inline-block"
            >
              Scriza Private Limited
            </Badge>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight drop-shadow-2xl">
              Innovative Software
              <span className="block italic font-light tracking-tighter opacity-90">Solutions</span>
            </h1>

            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white/90 tracking-tight">
              Collaborate. Innovate. Build.
            </h2>

            <p className="text-lg md:text-xl text-white/80 max-w-2xl font-light leading-relaxed">
              We architect cutting-edge digital experiences and high-performance software
              to propel your business into the future of global innovation.
            </p>

            {/* ================= CTA ================= */}
            <div className="flex justify-start pt-8">
              <Link href="/about">
                <Button className="bg-[#FE344C] text-white hover:bg-[#C10724] shadow-lg hover:shadow-xl transition-all duration-500 px-10 py-7 text-lg md:text-xl font-bold rounded-full group">
                  <span className="relative z-10 flex items-center">
                    Discover More
                    <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="w-full max-w-md mx-auto lg:max-w-none lg:mr-0">
            <DemoBookingForm title="Contact With Us" showApiServices={false} />
          </div>

        </div>
      </div>
    </section>
  );
};

export default memo(HeroHomeSection);
