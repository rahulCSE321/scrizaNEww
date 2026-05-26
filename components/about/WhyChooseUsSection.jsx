"use client";

import Image from "next/image";
import { memo } from "react";
import { CheckCircle } from "lucide-react";

// Move static data outside component
const WHY_CHOOSE_US = [
   "We're committed to providing the highest quality products and services possible",
    "We use agile development methods to make sure our clients' needs come first",
    "We pride ourselves on being flexible, so you can rely on us to roll with the punches (and keep rolling)",
    "Our team works hard to ensure that every member of your team is well-versed in the project and invested in its success",
    "We're focused on delivering results—so you won't have to worry about whether or not we'll get things done",
    "You won't want to leave once it's done: We treat every client like family, so there's no doubt that we'll be working with each other again in the future!",
];

const WhyChooseUsSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Image Section */}
          <div className="relative">
            <Image
              src="https://images.unsplash.com/photo-1597733336794-12d05021d510?w=1200&auto=format&fit=crop&q=80&fm=webp"
              alt="Why Choose Scriza"
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="rounded-lg shadow-2xl w-full h-auto object-cover"
            />

            {/* Badge */}
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-lg shadow-lg">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#02154F]">
                  100%
                </div>
                <div className="text-sm text-gray-600">
                  Client Satisfaction
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-4xl font-bold text-gray-900 leading-tight">
                Why Choose Scriza?
              </h2>

              <p className="text-[18px] font-semibold text-[#FE344C]">
                We're not just a software company. We're the solution to your
                problem.
              </p>

              <p className="text-[16px] text-gray-600 leading-relaxed">
                We know you have a lot of options when it comes to choosing a
                software development company. That's why we're excited to
                share the six reasons why Scriza is your best option:
              </p>
            </div>

            <div className="space-y-4">
              {WHY_CHOOSE_US.map((reason) => (
                <div key={reason} className="flex items-start space-x-4">
                  <div className="w-6 h-6 rounded-full bg-[#02154F] flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                  <p className="text-gray-600 text-[16px] leading-relaxed">
                    {reason}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default memo(WhyChooseUsSection);
