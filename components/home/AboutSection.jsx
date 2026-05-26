"use client";

import { memo, useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Smartphone, Monitor, Settings, CreditCard } from "lucide-react";

/* ================= STATIC DATA ================= */

const SKILLS = [
  {
    title: "Custom Software Development",
    percent: 92,
    icon: Code,
  },
  {
    title: "Application Development",
    percent: 90,
    icon: Smartphone,
  },
  {
    title: "Software Development",
    percent: 88,
    icon: Monitor,
  },
  {
    title: "ERP Development",
    percent: 85,
    icon: Settings,
  },
  {
    title: "Fintech Software Development",
    percent: 87,
    icon: CreditCard,
  },
];

const AboutSection = () => {
  const handleScroll = useCallback(() => {
    document
      .getElementById("specialized-services")
      ?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section id="about" className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">

          {/* ================= LEFT ================= */}
          <div className="space-y-6 md:space-y-8">
            <div className="space-y-3 md:space-y-4">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#02154F] leading-tight">
                Who We Are
              </h2>

              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#02154F] via-[#C10724] to-[#FE344C] bg-clip-text text-transparent">
                Powering Software. Passionate about Technology.
              </h3>

              <p className="leading-relaxed text-sm sm:text-base text-gray-600">
                If you're looking for a top software development company that
                can be trusted to deliver high-quality, innovative solutions
                at a reasonable price, you've come to the right place. Scriza
                is the best software development company in the industry.
              </p>
            </div>

            {/* ================= SKILLS ================= */}
            <div className="space-y-4 md:space-y-6">
              {SKILLS.map(({ title, percent, icon: Icon }) => (
                <div key={title} className="flex items-center space-x-6 group">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#02154F] flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-500">
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="text-[16px] md:text-[18px] font-semibold text-gray-900">
                      {title}
                    </h4>

                    <div className="w-full bg-gray-100 rounded-full h-2.5 mt-2">
                      <div
                        className="h-2.5 rounded-full bg-[#02154F] transition-all duration-1000 ease-out"
                        style={{ width: `${percent}%` }}
                      />
                    </div>

                    <span className="text-xs md:text-sm text-gray-600 mt-1">
                      {percent}%
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <Button
              size="lg"
              onClick={handleScroll}
              className="bg-[#02154F] text-white hover:bg-[#02154F]/90 shadow-lg hover:shadow-xl transition-all duration-500 rounded-full px-8 py-6 font-bold group"
            >
              <span className="relative z-10 flex items-center">
                Discover More
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </div>

          {/* ================= RIGHT ================= */}
          <div className="relative mt-12 lg:mt-0 px-4 md:px-0">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#02154F] via-[#C10724] to-[#FE344C] rounded-3xl opacity-20 blur-2xl animate-pulse" />
            <Image
              src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=1200&auto=format&fit=crop&q=80&fm=webp"
              alt="Technology Innovation"
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(AboutSection);
