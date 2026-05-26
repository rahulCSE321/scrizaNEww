"use client";

import Image from "next/image";
import { memo, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const AboutIntroSection = () => {
  const handleContactClick = useCallback(() => {
    window.location.href = "/#contact";
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-4xl font-bold text-gray-900 leading-tight">
                We build software that works like the world around you.
              </h2>

              <div className="space-y-4 text-[16px] text-gray-600 leading-relaxed">
                <p>
                  We at Scriza are experts in software development, starting
                  from scratch and building it from the ground up. We
                  understand that not all projects are the same, and that's
                  why we take the time to get to know you and your project
                  before we begin.
                </p>
                <p>
                  We've seen it all—horror stories about projects that went
                  south because of poor communication, inadequate planning, or
                  simply not enough time. That's why we're here: to make sure
                  that doesn't happen to you.
                </p>
              </div>
            </div>

            <Button
              size="lg"
              onClick={handleContactClick}
              className="bg-gradient-to-r from-[#02154F] to-[#FE344C] text-white hover:opacity-90"
            >
              Contact Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Image Section */}
          <div className="relative">
            <Image
              src="/tech.avif"
              alt="Software Development"
              width={600}
              height={400}
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="rounded-lg w-full h-auto object-cover"
            />

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#FE344C] rounded-full opacity-20" />
            <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#02154F] rounded-full opacity-20" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(AboutIntroSection);
