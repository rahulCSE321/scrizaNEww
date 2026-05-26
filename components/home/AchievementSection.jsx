"use client";

import { memo } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";


// Lazy-load Swiper (BIG mobile win)
const Swiper = dynamic(() => import("swiper/react").then(m => m.Swiper), {
  ssr: false,
});
const SwiperSlide = dynamic(
  () => import("swiper/react").then(m => m.SwiperSlide),
  { ssr: false }
);


const PARTNERS = [
  { name: "MalaniPay", logo: "/malanipay.svg" },
  { name: "DainikPay", logo: "/danikpay-removebg-preview.png" },
  { name: "Brightwood", logo: "/brighthood.png" },
  { name: "Blueray Fintech", logo: "/Blueray.png" },
  { name: "White Pearl Digital", logo: "/whitepearl-removebg-preview.png" },
];

import { Navigation } from "swiper/modules";

const AchievementSection = () => {
  return (
    <section className="relative py-12 md:py-20 overflow-hidden">
      {/* ===== Background Image (Optimized) ===== */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1597733336794-12d05021d510?w=1920&auto=format&fit=crop&q=80&fm=webp"
          alt="Achievements background"
          fill
          priority={false}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#02154F]/95 via-[#C10724]/60 to-[#FE344C]/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 drop-shadow-lg">
            Achievement
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
            See our success in our numbers.
          </p>
          <p className="text-base sm:text-lg md:text-xl text-white/80 max-w-1xl mx-auto">
            We have come a long way in the last few years...
          </p>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={20}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 4 },
          }}
          className="pb-10"
        >
          {PARTNERS.map((partner) => (
            <SwiperSlide key={partner.name}>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl hover:bg-white/20 transition-all duration-500 hover:scale-105 w-full h-32 md:h-40 flex items-center justify-center group overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Image
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  width={200}
                  height={100}
                  loading="lazy"
                  className="object-contain max-w-[80%] max-h-[80%] brightness-0 invert opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default memo(AchievementSection);
