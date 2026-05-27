"use client";

import { memo, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CtaSection = () => {
  const handleClick = useCallback(() => {
    window.location.href = "/request-callback";
  }, []);

  return (
    <section className="py-10 mb-12 w-[94vw] m-auto border rounded-[15px] text-white bg-gradient-to-r from-[#02154F] to-[#FE344C]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-4xl font-bold">
                Don't wait another minute!
              </h2>
              <p className="text-[16px]">
                Call us today to schedule a free consultation with one of our
                experts.
              </p>
            </div>

            <Button
              size="lg"
              onClick={handleClick}
              className="bg-[#FE344C] text-white hover:opacity-90 px-12"
            >
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(CtaSection);
