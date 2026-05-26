"use client";

import Image from "next/image";
import { memo, useMemo } from "react";
import { Badge } from "@/components/ui/badge";

const HeroSection = () => {
  const bgImage = useMemo(
    () =>
      "https://images.unsplash.com/photo-1606836591695-4d58a73eba1e?w=1920&auto=format&fit=crop&q=80&fm=webp",
    []
  );

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bgImage}
          alt="About background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <Badge
              variant="outline"
              className="text-white border-white text-lg px-6 py-2"
            >
              About
            </Badge>

            <h1 className="text-5xl lg:text-5xl font-bold text-white leading-tight">
              We Core Your
              <span className="block text-[#FE344C]">Future</span>
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(HeroSection);
