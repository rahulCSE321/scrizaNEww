"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { CheckCircle, CheckCircle2, Star, Gem, Trophy, Check } from "lucide-react";

function PlansContent() {
  const searchParams = useSearchParams();
  const packageName = searchParams.get("package") || "Social Media Marketing";
  const name = searchParams.get("name") || "Valued Client";

  const plans = [
    {
      name: "Basic Plan",
      price: "16,999",
      icon: Star,
      color: "#02154F",
      features: [
        "Facebook, Instagram Platform",
        "Social Media Audit for All Platforms",
        "Basic 8 to 10 Creative Design Per Month",
        "1 Revision per Post",
        "5 to 6 Reels Per Month",
        "Basic Content Calendar Creation",
        "Monthly Performance Report",
        "Trending-Based Creative Posts",
        "Description, Hashtag Research & Optimization",
        "AI-Powered Creative",
        "Profile Optimization",
        "Meta Business Suite (Setup)",
        "Ad Manager (Setup)",
        "Paid Ad Campaign (Setup & Manage FB/IG Ads)",
        "Only 2 Ads Campaign Setup",
        "Audience Targeting",
        "Ad Budget Management",
        "Audience Research",
        "Best ROI",
        "Campaign Objectives",
        "All the festival posters are included",
      ],
    },
    {
      name: "Standard Plan",
      price: "22,999",
      icon: Gem,
      color: "#02154F",
      features: [
        "Facebook, Instagram & Google Business Profile",
        "Social Media Audit for All Platforms",
        "Standard 10 to 12 Creative Design Per Month",
        "3 Revision per Post",
        "8 to 10 Reels Per Month",
        "Standard Content Calendar Creation",
        "Weekly Performance Report",
        "Trending-Based Creative Posts",
        "Description, Hashtag Research & Optimization",
        "AI-Powered Creative",
        "Profile Optimization",
        "Meta Business Suite (Setup)",
        "Ad Manager (Setup)",
        "Paid Ad Campaign (Setup & Manage FB/IG Ads)",
        "3 Ads Campaign Setup",
        "Audience Targeting",
        "Ad Budget Management",
        "Audience Research",
        "ROI Funnel Strategy",
        "Campaign Objectives",
        "Brand Health Check Across All Platforms",
        "Competitor & Market Research",
        "Community Building",
        "Analytics, Performance Monitoring",
        "Remarketing",
        "Pixel Setup",
        "Ads A/B Testing",
        "Conversion & ROI Tracking",
        "Strategy & Planning",
        "High Conversion",
      ],
    },
    {
      name: "Premium Plan",
      price: "49,999",
      icon: Trophy,
      color: "#02154F",
      features: [
        "Facebook, Instagram, Google Business Profile & YouTube",
        "Social Media Audit for All Platforms",
        "Premium 12 to 15 Creative Design Per Month",
        "3 Revision per Post",
        "12 to 15 Reels Per Month",
        "2 shoots (camera shoot) - 5 hours",
        "Premium Content Calendar Creation",
        "YouTube SEO",
        "5 to 6 videos for YouTube",
        "Weekly Performance Report",
        "Trending-Based Creative Posts",
        "Festival & National Day Posts",
        "Description, Hashtag Research & Optimization",
        "AI-Powered Creative",
        "Profile Optimization",
        "Meta Business Suite (Setup)",
        "Ad Manager (Setup)",
        "Paid Ad Campaign",
        "5 Ads Campaign Setup",
        "Audience Targeting",
        "Ad Budget Management",
        "Audience Research",
        "ROI Funnel Strategy",
        "Campaign Objectives",
        "Community Building",
        "Analytics, Performance Monitoring",
        "Remarketing",
        "Pixel Setup",
        "Ads A/B Testing",
        "Conversion & ROI Tracking",
        "Ad Creative Design Images & Videos",
        "Strategy & Planning",
        "High Conversion",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#fafafb] font-sans selection:bg-blue-100 flex flex-col">
      {/* Top Header Banner matching the screenshot layout but using brand colors */}
      <div className="bg-[#02154F] text-white py-12 px-4 relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FE344C]/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FE344C]/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
          <div className="bg-white rounded-full p-2 mb-6 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            <CheckCircle className="w-10 h-10 text-[#02154F]" strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Thank You, <span className="text-[#FFDF00]">{name}</span>
          </h1>
          <p className="text-sm md:text-[15.5px] text-white/90 max-w-2xl mx-auto leading-relaxed font-medium">
            We truly appreciate your interest in our <span className="text-[#FFDF00] font-bold">{packageName}</span> package. You're just one step away from transforming your business digitally. 🚀
          </p>
        </div>
      </div>

      <div className="flex-grow pb-20 px-4 mt-8 md:mt-12">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-[0_4px_30px_-4px_rgba(0,0,0,0.08)] p-6 md:p-10 border border-gray-100">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#02154F] mb-3">Choose Your Perfect Plan</h2>
            <p className="text-[14.5px] text-gray-600 font-medium">
              Choose the plan that fits your vision — and let's build your digital success story together!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {plans.map((plan, idx) => {
              const Icon = plan.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-white rounded-2xl border-2 border-gray-100 shadow-sm overflow-hidden flex flex-col transition-all duration-300 hover:border-[#02154F]/30 hover:shadow-lg relative group"
                >
                  {/* Card Header */}
                  <div className="p-6 text-center border-b border-gray-100 flex flex-col items-center">
                    <div className="w-12 h-12 bg-[#02154F]/5 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#02154F]/10 transition-colors">
                      <Icon className="w-6 h-6 text-[#02154F]" strokeWidth={2} />
                    </div>
                    <h3 className="text-xl font-bold text-[#02154F] mb-3">{plan.name}</h3>
                    <div className="bg-[#f4f7f9] text-[#02154F] font-bold py-2.5 px-6 rounded-full inline-block text-[15px] shadow-sm">
                      {plan.price} + GST/Month
                    </div>
                  </div>

                  {/* Card Features List */}
                  <div className="p-6 flex-grow flex flex-col">
                    <ul className="space-y-3.5 mb-8 flex-grow">
                      {plan.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start">
                          <div className="mt-[3px] mr-3 flex-shrink-0 bg-[#02154F]/10 rounded-full p-0.5">
                            <Check className="w-3.5 h-3.5 text-[#02154F]" strokeWidth={3} />
                          </div>
                          <span className="text-[13px] text-gray-700 font-medium leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Footer Actions */}
                    <div className="mt-auto flex flex-col items-center">
                      <div className="w-full bg-[#FFDF00]/20 border border-[#FFDF00]/40 rounded-lg p-3 text-center mb-5">
                        <span className="text-[13px] font-bold text-[#02154F]">Campaign charge not included.</span>
                      </div>
                      
                      <button className="w-full bg-[#FE344C] hover:bg-[#d6283b] text-white font-bold py-3 px-4 rounded-full flex items-center justify-center space-x-2 transition-all shadow-md hover:shadow-lg">
                        <CheckCircle2 className="w-4 h-4" strokeWidth={2.5} />
                        <span>Select {plan.name}</span>
                      </button>
                      
                      <p className="text-xs text-gray-500 mt-4 font-medium">One of our experts will contact you soon.</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PlansPage() {
  return (
    <div className="min-h-screen bg-[#fafafb] font-sans selection:bg-blue-100 flex flex-col">
      <Header currentPage="pricing" />
      <main className="flex-grow flex flex-col">
        <Suspense fallback={<div className="flex-grow flex items-center justify-center min-h-[50vh]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#02154F]"></div></div>}>
          <PlansContent />
        </Suspense>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
