"use client";

import { CheckSquare, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const industries = [
  {
    title: "Logistics",
    description: "Fleet management systems, route optimization, warehouse management, and real-time tracking solutions."
  },
  {
    title: "Fintech",
    description: "Digital payment platforms, mobile banking, investment apps, and financial management solutions."
  },
  {
    title: "NBFC",
    description: "Loan management systems, digital lending platforms, credit assessment tools and compliance solutions."
  },
  {
    title: "Healthcare",
    description: "Patient management systems, telemedicine platforms and medical data analytics."
  },
  {
    title: "E-commerce",
    description: "Custom online storefronts, inventory management systems, secure payment gateways, and shopping cart integrations."
  },
  {
    title: "Education",
    description: "E-learning platforms, student information systems, virtual classrooms, and educational mobile applications."
  }
];

export default function IndustriesSection() {
  return (
    <section className="py-16 md:py-24 bg-[#FAFAFA] relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        {/* Header Elements - Flex layout to push navigation to the right */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-4 py-1.5 rounded-full mb-6 font-semibold text-sm">
              <div className="w-2 h-2 rounded-full bg-[#FE344C] animate-pulse"></div>
              <span>Our Expertise</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#02154F] mb-6">
              Industries We <span className="text-[#FE344C]">Serve</span>
            </h2>
            
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl font-light leading-relaxed">
              Delivering specialized software solutions across diverse sectors with deep industry expertise.
            </p>
          </div>

          {/* Carousel Navigation Buttons */}
          <div className="flex gap-3 shrink-0 self-start md:self-end">
            <button className="industry-prev w-12 h-12 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-gray-50 active:scale-95 transition-all text-gray-700 hover:border-[#FE344C]/30 hover:text-[#FE344C]">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button className="industry-next w-12 h-12 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-gray-50 active:scale-95 transition-all text-gray-700 hover:border-[#FE344C]/30 hover:text-[#FE344C]">
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Carousel Slider */}
        <div className="mb-16 -mx-4 px-4 overflow-visible">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl: ".industry-prev",
              nextEl: ".industry-next",
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {industries.map((industry, index) => (
              <SwiperSlide key={index} className="h-auto">
                <div className="bg-white rounded-2xl p-8 h-full min-h-[220px] shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col hover:border-[#FE344C]/30 group hover:-translate-y-1">
                  <h3 className="text-[#02154F] font-bold text-xl mb-4 group-hover:text-[#FE344C] transition-colors duration-300">
                    {industry.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed font-light flex-grow">
                    {industry.description}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Footer Elements */}
        <div className="text-center flex flex-col items-center pt-8 border-t border-gray-200">
          <p className="text-gray-600 mb-8 font-medium">
            Don't see your industry? We work across many more sectors.
          </p>
          <Link href="/pricing">
            <button className="flex items-center justify-center space-x-2 bg-[#FE344C] hover:bg-[#d82a3f] text-white font-bold py-4 px-8 rounded-full shadow-xl shadow-[#FE344C]/30 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-base md:text-lg">
              <CheckSquare className="w-5 h-5" strokeWidth={2.5} />
              <span>Choose Package</span>
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
}
