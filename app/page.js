"use client";

import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { Autoplay } from "swiper/modules";

import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useRouter } from "next/navigation";
import DemoBookingForm from "@/components/DemoBookingForm";

import {
  Star,
  ChevronLeft,
  ChevronRight,
  Badge,
  Users,
  ArrowRight,
} from "lucide-react";
import HeroHomeSection from "@/components/home/HeroHomeSection";
import ServicesSection from "@/components/home/ServicesSection";
import GrowthStorySection from "@/components/home/GrowthStorySection";
import PortfolioSection from "@/components/home/PortfolioSection";
import TechnologiesSection from "@/components/home/TechnologiesSection";
import IndustriesSection from "@/components/home/IndustriesSection";
import StatsSection from "@/components/home/StatsSection";
import ProcessSection from "@/components/home/ProcessSection";
import FaqSection from "@/components/home/FaqSection";

import { Button } from "@mui/material";

export default function App() {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);
  const [heroImageLoaded, setHeroImageLoaded] = useState(false);

  const [blogPosts, setBlogPosts] = useState([]);
  const [blogLoading, setBlogLoading] = useState(true);
  const [blogError, setBlogError] = useState(null);

  // const API_BASE_URL = 'http://192.168.22.205:5008/blog'
  const API_BASE_URL = "https://test.edu2all.in/blog";

  // Mobile detection for optimized rendering
  useEffect(() => {
    const updateViewportSettings = () => {
      setIsMobile(window.innerWidth < 768);
    };

    updateViewportSettings();
    window.addEventListener("resize", updateViewportSettings);
    return () => window.removeEventListener("resize", updateViewportSettings);
  }, []);

  // Preload hero background image

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setBlogLoading(true);
        const response = await fetch(`${API_BASE_URL}/api/blogs`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });


        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        console.log("Fetch response:", data);
        setBlogPosts(data.data || data);
        setBlogError(null);
      } catch (error) {
        console.error("Error fetching blogs:", error);
        setBlogError(error.message);
      } finally {
        setBlogLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const partners = [
    { name: "MalaniPay", logo: "/malanipay.svg" },
    { name: "DainikPay", logo: "/danikpay-removebg-preview.png" },
    { name: "Brightwood", logo: "/brighthood.png" },
    { name: "Blueray Fintech", logo: "/Blueray.png" },
    // { name: "White Pearl Digital", logo: "/whitepearl-removebg-preview.png" },
  ];

  const testimonials = [
    {
      id: 1,
      text: "The iOS mobile app built by Scriza really met my expectations. Their methodology is truly inspiring, they value clear and honest communications and never cease to amaze, even if there are last-minute change requirements from the client's end. Would highly recommend their services, especially for time-bound projects.",
      name: "Prasannan Janeya Reddy",
      position: "Client",
      rating: 5,
    },
    {
      id: 2,
      text: "I can confidently say that this is the beginning of a long-term association. Their project management skills are highly appreciable. They efficiently meet the set milestones and never compromise on quality. Small scale enterprises must get in touch with them to get huge growth insights.",
      name: "Chetan Prakash Tailor",
      position: "Business Owner",
      rating: 5,
    },
    {
      id: 3,
      text: "Scriza has a brilliant team of designers and developers. Their managers are extremely professional and I must say, very patient. They exceeded my expectations and delivered a code as per my business requirements. I have found my technology partner and will recommend their development services to everyone.",
      name: "Daware Janardan Sandu",
      position: "Technology Consultant",
      rating: 5,
    },
    {
      id: 4,
      text: "Scriza has done very well at serving us a high performing mobile app. Consistent customer support and the ability to keep the project on track is the reason I am writing this review. We hired them for a hedge fund management app and we are glad that we selected this development agency. Their professionalism, affordability and timeliness standards truly deserve 5-star ratings.",
      name: "Dinesh Kumar",
      position: "Financial Services",
      rating: 5,
    },
    {
      id: 5,
      text: "We hired Scriza for hotel management software. I would say, their project managers really impressed me. The entire team is so motivated to reach their fullest potential. They delivered a high-end looking project at a reasonable rate. Highly recommend it!",
      name: "Arvind Singh Chundawat",
      position: "Hospitality Industry",
      rating: 5,
    },
    {
      id: 6,
      text: "Scriza people understand what they are doing! They helped me to increase customer engagement levels on our website. Their top-notch development standards result in increased lead volumes. Further, their post-release support is remarkable, I don't think such a proficient team of technology experts is available elsewhere at this price. Will definitely get back to Scriza for my future projects.",
      name: "Shubham Debnath",
      position: "Digital Marketing",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header currentPage="home" />

      {/* Hero Section */}
      <HeroHomeSection />

      {/* What We Offer Section */}
      <ServicesSection />

      {/* Partners Section */}

      <section className="pt-12 md:pt-24 pb-6 md:pb-10 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1597733336794-12d05021d510?w=1920&auto=format&fit=crop&q=80&fm=webp)",
          }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 drop-shadow-lg">
              Achievement
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
              See our success in our numbers. We have come a long way with innovation & trust.
            </p>
          </div>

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
            className="pb-4 md:pb-6"
          >
            {partners.map((partner, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl hover:bg-white/20 transition-all duration-500 hover:scale-110 w-full h-32 md:h-40 flex items-center justify-center group overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    width="200"
                    height="100"
                    className="max-w-[80%] max-h-[80%] object-contain filter brightness-0 invert opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="pt-8 md:pt-12 pb-12 md:pb-20 bg-gray-50 relative">
        <div className="container mx-auto px-4">
          {/* ================= HEADING ================= */}
          <div className="flex flex-col items-center text-center mb-2 md:mb-4">
            <div className="inline-flex items-center space-x-2 bg-[#e6f4ea] border border-[#ceead6] text-[#137333] px-4 py-1.5 rounded-full mb-4 font-semibold text-sm">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <span>Trusted by 6438+ clients</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#02154F] mb-4">
              Our <span className="text-[#137333]">Clients</span>
            </h2>
            
            <div className="space-y-2 max-w-3xl mx-auto px-4">
              <p className="text-lg sm:text-xl text-gray-700 font-medium">
                We can't achieve success without our Client.
              </p>
              <p className="text-base sm:text-lg text-gray-600 font-light leading-relaxed">
                The best website design and development company in Noida, India is at your service now. At Scriza, we have completed projects on web development and website design for more than 6438+ clients.
              </p>
            </div>
          </div>

          {/* ================= NAV BUTTONS ================= */}
          <div className="flex justify-end gap-3 mb-2">
            <button className="testimonial-prev w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:bg-gray-100 transition">
              <ChevronLeft className="h-5 w-5 text-gray-700" />
            </button>
            <button className="testimonial-next w-10 h-10 rounded-full bg-white shadow flex items-center justify-center hover:bg-gray-100 transition">
              <ChevronRight className="h-5 w-5 text-gray-700" />
            </button>
          </div>

          {/* ================= SLIDER ================= */}
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={24}
            loop={true}
            autoplay={{
              delay: 1500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl: ".testimonial-prev",
              nextEl: ".testimonial-next",
            }}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <Card className="h-[400px] group hover:shadow-2xl transition-all duration-500 border-none bg-white rounded-2xl overflow-hidden card-hover">
                  <CardContent className="p-6 flex flex-col h-full">
                    {/* CONTENT */}
                    <div className="flex-1 space-y-4">
                      {/* Star Rating */}
                      <div className="flex items-center space-x-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-5 w-5 text-yellow-400 fill-current"
                          />
                        ))}
                      </div>

                      {/* Testimonial Text */}
                      <blockquote className="text-gray-600 leading-relaxed text-sm sm:text-base italic">
                        “{testimonial.text}”
                      </blockquote>
                    </div>

                    {/* AUTHOR */}
                    <div className="mt-6 pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-3">
                        <div className="w-14 h-14 rounded-2xl bg-[#02154F] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                          <span className="text-white font-bold text-xl">
                            {testimonial.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-sm md:text-base">
                            {testimonial.name}
                          </h4>
                          <p className="text-gray-600 text-xs md:text-sm">
                            {testimonial.position}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Growth Story Section */}
      <GrowthStorySection />

      {/* Portfolio Section */}
      <PortfolioSection />

      {/* Technologies Section */}
      <TechnologiesSection />

      {/* Industries Section */}
      <IndustriesSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Process Section */}
      <ProcessSection />

      {/* FAQ Section */}
      <FaqSection />



      {/* <Certification /> */}
      <Footer />
    </div>
  );
}
