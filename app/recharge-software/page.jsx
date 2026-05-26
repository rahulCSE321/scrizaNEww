"use client";

import { Button } from "@/components/ui/button";
import DemoBookingForm from "@/components/DemoBookingForm";

import {
  CheckCircle,
  Users,
  Rocket,
  Headphones,
  BadgePercent,
  Send,
  Smartphone,
  Tv,
  Zap,
  Wallet,
  ShieldCheck,
  BarChart,
  Phone,
} from "lucide-react";
import Map from "@/components/Map";

export default function RechargeSoftwarePage() {
  const handleConsultationSubmit = async (formData) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          type: "free-consultation",
          message: `Special Offer Consultation Request: ${formData.projectDescription}`,
        }),
      });

      if (response.ok) {
        alert("Thank you! Your free consultation has been booked.");
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    }
  };

  const offerBenefits = [
    {
      icon: <BadgePercent className="h-6 w-6" />,
      title: "25% OFF Recharge Software Setup",
      description:
        "Launch your recharge & BBPS business in India at a discounted setup cost.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Free Live Demo (Hindi / English)",
      description: "Experience real-time mobile, DTH, FASTag & BBPS recharges.",
    },
    {
      icon: <Headphones className="h-6 w-6" />,
      title: "24/7 Indian Technical Support",
      description: "Dedicated India-based support team for smooth operations.",
    },
  ];

  const services = [
    "Prepaid & Postpaid Mobile Recharge",
    "DTH Recharge (All Indian Operators)",
    "FASTag Recharge",
    "Electricity, Gas, Water (BBPS)",
    "Wallet & Commission System",
  ];

  const whoShouldUse = [
    "Recharge retailers (Mobile shops, Kirana stores)",
    "Distributors & Master Distributors",
    "CSC / Digital Seva Centers",
    "Cyber Cafes & Travel Agencies",
    "Entrepreneurs starting recharge business in India",
  ];

  const features = [
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "Real-Time Recharge & Bill Payment",
    },
    {
      icon: <Wallet className="h-6 w-6" />,
      title: "Wallet System & Transaction Reports",
    },
    {
      icon: <BarChart className="h-6 w-6" />,
      title: "Commission & Margin Management",
    },
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: "Secure & High Uptime Servers",
    },
    {
      icon: <Tv className="h-6 w-6" />,
      title: "Web + Android App Support",
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Fast & Secure API Integration",
    },
  ];

  const steps = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Request Free Demo",
      description: "See live recharge & bill payment system.",
    },
    {
      icon: <Rocket className="h-6 w-6" />,
      title: "Setup & Customization",
      description: "Panels, commissions & branding configured.",
    },
    {
      icon: <Headphones className="h-6 w-6" />,
      title: "Go Live & Start Earning",
      description: "Start business with full 24/7 support.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* HERO SECTION */}

      <section
        id="hero-section"
        className="
    relative
    
    flex
    flex-col
    lg:flex-row
    justify-between
    items-center
    px-4 sm:px-6
    text-white
    overflow-hidden
     py-10
  "
      >
        {/* BACKGROUND IMAGE (BOTTOM LAYER) */}
        <img
          src="/Banner2.png"
          alt="Recharge Software Background"
          className="
      absolute inset-0
      w-full h-full
      object-cover object-center
      opacity-100
      z-0
      pointer-events-none
    "
        />

        {/* GRADIENT OVERLAY (MIDDLE LAYER) */}
        <div
          className="
      absolute inset-0
      bg-gradient-to-r
      from-[#02154F]
      to-[#FE344C]
      opacity-20
      z-[1]
    "
        />

        {/* CONTENT (TOP LAYER) */}
        <div className="relative z-10 flex flex-col lg:flex-row w-full justify-between items-center">
          {/* LEFT CONTENT */}
          <div className="container px-4 max-w-4xl text-center lg:text-left">
            {/* PHONE */}
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-3 pl-4 text-white/90">
              <Phone className="h-4 w-4" />
              <a
                href="tel:+91 9116011899"
                className="text-sm sm:text-base font-medium hover:underline"
              >
                +91 911 6011 899
              </a>
            </div>

            {/* LOGO */}
            <img
              src="/footerLogo.png"
              alt="Scriza Logo"
              className="
          h-14 sm:h-18 md:h-20 lg:h-40
          w-auto
          mb-2
          mx-auto lg:mx-0
          transition-all duration-500
          cursor-pointer
        "
            />

            {/* HEADING */}
            <h1 className="text-[24px] sm:text-[38px] md:text-[32px] font-bold mb-4">
              🇮🇳 Recharge Software Application for India
              <br />
              <span className="block text-[24px] sm:text-[56px] md:text-[64px]">
                Get 25% Off
              </span>
            </h1>

            {/* SUBTEXT */}
            <p className="text-[16px] sm:text-[22px] md:text-[26px] mb-4">
              Start & Grow Your Recharge Business in India
            </p>

            <p className="text-[16px] sm:text-[18px] text-white/90 mb-8">
              Mobile • DTH • FASTag • Electricity • BBPS
              <br />
              Free Demo • 24/7 Support • Pan-India Operators
            </p>

            {/* CTA — hidden on mobile */}
            {/* <Button
              size="lg"
              className="hidden md:inline-flex bg-white text-[#02154F] hover:bg-white/90"
              onClick={() =>
                document
                  .getElementById("consultation-form")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Get Free Demo Now
              <Send className="ml-2 h-5 w-5" />
            </Button> */}
          </div>

          {/* RIGHT FORM */}
          <div
            id="consultation-form"
            className="
        w-full
        md:max-w-[80%]
        lg:max-w-[40%]
        mx-auto
        px-2 sm:px-4 lg:px-0
        py-2
      "
          >
            <DemoBookingForm
              title="Get Free Consultation"
              showApiServices={false}
              selectOptions={[
                { label: "Recharge Software", value: "Recharge Software" },

                { label: "AEPS Software", value: "AEPS Software" },
                {
                  label: "MultiRecharge Software",
                  value: "MultiRecharge Software",
                },
                { label: "B2B and B2C Portal", value: "B2B and B2C Portal" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* LIMITED TIME OFFER */}
      <section className="py-10 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Limited-Time Offer for India
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {offerBenefits.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg border text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#02154F] to-[#FE344C] text-white flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="text-[18px] font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-600 text-[16px]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES + WHO SHOULD USE */}

      <section className="py-10 sm:py-20 bg-white">
        <div className="container mx-auto px-4 space-y-20">
          {/* ================= TOP: SERVICES ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT — IMAGE */}
            <div className="flex justify-center lg:justify-start">
              <img
                src="/recharge-services.png"
                alt="Recharge & BBPS Services"
                className="
      w-full
      max-w-md lg:max-w-full
      max-h-[420px]
      object-contain
      mx-auto
    "
              />
            </div>

            {/* RIGHT — CONTENT */}
            <div>
              <h2 className="text-3xl font-bold mb-6 text-center lg:text-left">
                Recharge & BBPS Services
              </h2>

              <div className="space-y-4">
                {services.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-[#02154F]" />
                    <span className="text-gray-700 text-[16px]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ================= BOTTOM: WHO SHOULD USE ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT — CONTENT */}
            <div className="bg-gray-50 rounded-2xl p-4 sm:p-8 shadow-md border">
              <h2 className="text-3xl font-bold mb-6 text-center lg:text-left">
                Who Should Use This Software?
              </h2>

              <div className="space-y-4">
                {whoShouldUse.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-[#02154F] mt-1" />
                    <span className="text-gray-700 text-[16px]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — IMAGE */}
            <div className="flex justify-center lg:justify-end">
              <img
                src="/recharge-use.png"
                alt="Who Should Use This Software"
                className="
      w-full
      max-w-md lg:max-w-full
      max-h-[420px]
      object-contain
      mx-auto
    "
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-10 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Powerful Features Built for Indian Market
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow border flex items-center space-x-4"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#02154F] to-[#FE344C] text-white flex items-center justify-center">
                  {feature.icon}
                </div>
                <span className="font-medium">{feature.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-4 sm:py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 shadow border"
              >
                <div className="w-12 h-12 mb-4 rounded-lg bg-gradient-to-br from-[#02154F] to-[#FE344C] text-white flex items-center justify-center">
                  {step.icon}
                </div>
                <h3 className="text-[18px] font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600 text-[16px]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div
        id="consultation-form"
        className="
            w-full
            max-w-full
            sm:max-w-full
    md:max-w-[80%]
    lg:max-w-[40%]
            mx-auto
            
            sm:px-4
            lg:px-0
            py-2
          "
      >
        <DemoBookingForm
          title="Get Free Consultation"
          showApiServices={false}
        />
      </div>

      <Map />
    </div>
  );
}
