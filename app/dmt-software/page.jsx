"use client";

import { Button } from "@/components/ui/button";
import DemoBookingForm from "@/components/DemoBookingForm";

import {
  CheckCircle,
  Users,
  Rocket,
  Headphones,
  Send,
  ShieldCheck,
  Wallet,
  Banknote,
  Phone,
} from "lucide-react";
import Map from "@/components/Map";

export default function DMTSoftwarePage() {
  // const handleConsultationSubmit = async (formData) => {
  //     try {
  //         const response = await fetch("/api/contact", {
  //             method: "POST",
  //             headers: { "Content-Type": "application/json" },
  //             body: JSON.stringify({
  //                 ...formData,
  //                 type: "free-consultation",
  //                 message: `Special Offer Consultation Request: ${formData.projectDescription}`,
  //             }),
  //         });

  //         if (response.ok) {
  //             alert("Thank you! Your free consultation has been booked.");
  //         } else {
  //             alert("Something went wrong. Please try again.");
  //         }
  //     } catch (error) {
  //         console.error(error);
  //         alert("Something went wrong. Please try again.");
  //     }
  // };
  const handleDemoSubmit = async (formData) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          type: "demo",
          phone: formData.mobile,
          message: `AI/ML Services Demo Request - Selected Option: ${formData.option}`,
        }),
      });

      if (response.ok) {
        alert("Thank you! We will get back to you soon.");
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };
  return (
    <div className="min-h-screen bg-background">
      <section
        id="hero"
        className="
    relative
   
    flex
    flex-col
    lg:flex-row
    justify-between
    items-center
    sm:px-6
    text-white
    overflow-hidden
     py-10
  "
      >
        {/* BACKGROUND IMAGE (BOTTOM LAYER) */}
        <img
          src="/Banner2.png"
          alt="DMT Hero Background"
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
      opacity-15
      z-[1]
    "
        />

        {/* CONTENT (TOP LAYER) */}
        <div className="relative z-10 flex flex-col lg:flex-row w-full justify-between items-center">
          {/* LEFT CONTENT */}
          <div className="container max-w-4xl text-center lg:text-left group">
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
          group-hover:scale-110 group-hover:drop-shadow-lg
          cursor-pointer
        "
            />

            {/* HEADING */}
            <h1 className="text-[24px] sm:text-[40px] font-bold mb-2">
              🇮🇳 DMT Software for India
              <span className="block text-[32px] sm:text-[40px]">
                Up to 25% OFF
              </span>
            </h1>

            {/* SUBTEXT */}
            <p className="text-[20px] sm:text-[24px] mb-2">
              Start Your Domestic Money Transfer Business Today
            </p>

            <p className="text-[16px] sm:text-[18px] text-white/90 mb-4">
              Instant IMPS Transfers • Pan-India • 24/7 Support • Free Demo
            </p>

            {/* CTA — hidden on mobile */}
            {/* <Button
                            size="lg"
                            className="hidden md:inline-flex bg-white text-[#02154F] hover:bg-white/90"
                            onClick={() =>
                                document
                                    .getElementById("lead-form")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                        >
                            Get Free DMT Demo
                            <Send className="ml-2 h-5 w-5" />
                        </Button> */}
          </div>

          {/* RIGHT FORM */}
          <div
            id="lead-form"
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
                
                { label: "DMT Software", value: "DmtSoftware" },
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

      {/* ================= INTRO ================= */}

      <section className="py-10 sm:py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-6">
            Offer Fast & Secure Money Transfer to Your Customers
          </h2>

          <p className="text-gray-700 text-[18px] text-center mb-12">
            Looking to start or grow a Domestic Money Transfer (DMT) business?
            Our India-ready DMT software enables instant bank transfers with
            high success rates and strong security.
          </p>

          {/* BOXES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Instant IMPS Transfers",
                desc: "Fast IMPS-based bank transfers with high success rates.",
              },
              {
                title: "24/7 Availability",
                desc: "Works round the clock, including weekends & holidays.",
              },
              {
                title: "High Commission",
                desc: "Earn attractive commissions on every transaction.",
              },
              {
                title: "Easy for Retailers",
                desc: "Simple, user-friendly system for agents & retailers.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 shadow-md border text-center hover:shadow-lg transition"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#02154F] to-[#FE344C] text-white flex items-center justify-center">
                  <CheckCircle className="h-6 w-6" />
                </div>

                <h3 className="font-semibold text-[18px] mb-2">{item.title}</h3>

                <p className="text-gray-600 text-[15px]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= OFFER ================= */}

      <section className="py-10 sm:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          {/* Heading */}
          <h2 className="text-4xl font-bold text-center mb-4">
            Limited-Time Offer
            <span className="text-[#FE344C]"> Up to 25% OFF</span>
          </h2>

          <p className="text-center text-gray-600 text-[17px] mb-14">
            Exclusive benefits designed to help you start and grow your DMT
            business faster.
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Up to 25% Discount on DMT Software Setup",
              "Free Live Demo & Consultation",
              "Quick Onboarding & Training",
              "24/7 Indian Technical Support",
            ].map((item, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-7 text-center border shadow-md
                     transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#02154F]/10 to-[#FE344C]/10 opacity-0 group-hover:opacity-100 transition" />

                {/* Icon */}
                <div
                  className="relative z-10 w-14 h-14 mx-auto mb-5 rounded-xl
                          bg-gradient-to-br from-[#02154F] to-[#FE344C]
                          text-white flex items-center justify-center"
                >
                  <Headphones className="h-6 w-6" />
                </div>

                {/* Text */}
                <p className="relative z-10 text-gray-700 font-medium text-[16px]">
                  {item}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <Button
              size="lg"
              className="px-10 bg-gradient-to-r from-[#02154F] to-[#FE344C] text-white
                   hover:scale-105 transition-transform duration-300"
            >
              Claim Free Demo & Discount
              <Send className="ml-2 h-5 w-5" />
            </Button>

            <p className="text-sm text-gray-500 mt-4">
              Limited-time offer. No commitment required.
            </p>
          </div>
        </div>
      </section>

      {/* ================= WHO CAN USE ================= */}

      <section className="py-10 sm:py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT SIDE — IMAGE */}
            <div className="flex justify-center lg:justify-start">
              <img
                src="/dmtwhocanusethis.png"
                alt="DMT Software Users"
                className="
      w-full
      max-w-md
      sm:max-w-lg
      lg:max-w-full
      max-h-[280px]
      sm:max-h-[360px]
      lg:max-h-[420px]
      object-contain
      rounded-2xl
    "
              />
            </div>

            {/* RIGHT SIDE — CONTENT */}
            <div>
              {/* Heading */}
              <h2 className="text-4xl font-bold mb-4 text-center lg:text-left">
                Who Can Use This DMT Software?
              </h2>

              <p className="text-gray-600 text-[18px] mb-10 text-center lg:text-left">
                Perfect for individuals and businesses looking to earn daily
                commissions.
              </p>

              {/* Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  "Mobile Recharge & Kirana Stores",
                  "Retailers & Agents",
                  "CSC / Digital Seva Kendras",
                  "Distributors & Master Distributors",
                  "Cyber Cafes & Small Businesses",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="
                group bg-gray-50 rounded-2xl p-6 border shadow-sm
                flex items-center space-x-4
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-lg
              "
                  >
                    {/* Icon */}
                    <div
                      className="
                  w-12 h-12 rounded-xl
                  bg-gradient-to-br from-[#02154F] to-[#FE344C]
                  text-white flex items-center justify-center
                "
                    >
                      <Users className="h-6 w-6" />
                    </div>

                    {/* Text */}
                    <span className="text-gray-800 font-medium text-[16px]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Footer text */}
              <p className="text-gray-700 mt-12 text-[18px] font-medium text-center lg:text-left">
                Low investment. Daily earning opportunity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}

      <section className="py-10 sm:py-20 bg-[#F69053]">
        <div className="container mx-auto px-4">
          {/* Heading */}
          <h2 className="text-4xl font-bold text-center mb-4">
            Key Features of Our DMT Software
          </h2>

          <p className="text-center text-gray-600 text-[18px] mb-14">
            Everything you need to run a fast, secure, and profitable DMT
            business.
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Instant IMPS Money Transfer",
              "Bank Account to Bank Account Transfer",
              "Easy Sender Registration & KYC",
              "Secure Beneficiary Management",
              "Real-Time Transaction Status",
              "Wallet & Ledger Reports",
              "Retailer, Distributor & Admin Panels",
              "Web + Android App Support",
              "Secure & Encrypted APIs",
            ].map((item, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-6 border shadow-sm
                     transition-all duration-300
                     hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#02154F]/10 to-[#FE344C]/10 opacity-0 group-hover:opacity-100 transition" />

                <div className="relative z-10 flex items-start space-x-4">
                  {/* Icon */}
                  <div
                    className="w-10 h-10 rounded-lg
                            bg-gradient-to-br from-[#02154F] to-[#FE344C]
                            text-white flex items-center justify-center shrink-0"
                  >
                    <CheckCircle className="h-5 w-5" />
                  </div>

                  {/* Text */}
                  <span className="text-gray-800 font-medium text-[16px] leading-snug">
                    {item}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BANKS ================= */}

      <section className="relative py-16 sm:py-24 overflow-hidden bg-white">
        {/* BACKGROUND IMAGE */}
        <img
          src="/bankbg.png"
          alt="Support Bank Background"
          className="
      absolute inset-0
      w-full h-full
      object-cover object-center
      opacity-100
      pointer-events-none
    "
        />

        {/* OPTIONAL OVERLAY (for readability) */}
        <div className="absolute inset-0 bg-white/80" />

        {/* CONTENT */}
        <div className="relative z-10 container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT SIDE — IMAGE */}
            <div className="flex justify-center lg:justify-start">
              <img
                src="/bankimage1.png"
                alt="Supported Banks Illustration"
                className="
            w-full
            max-w-md
            lg:max-w-full
            sm:h-[500px]
            object-contain
          "
              />
            </div>

            {/* RIGHT SIDE — CONTENT */}
            <div className="text-center lg:text-left">
              <h2 className="text-6xl font-bold mb-4">
                Support Bank{" "}
                <span className="block text-[#F69053] text-5xl mt-2">
                  (Pan – India)
                </span>
              </h2>

              <p className="text-gray-700 text-[18px] mb-6 max-w-xl">
                Send money securely to all Major Indian Banks with high success
                rates.
              </p>

              <p className="text-gray-900 font-medium">
                Reliable • Secure • Nationwide Coverage
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section className="py-4 sm:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          {/* Heading */}
          <h2 className="text-4xl font-bold text-center mb-4">How It Works</h2>

          <p className="text-center text-gray-600 text-[18px] mb-14">
            Start transferring money in just three simple steps.
          </p>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                step: "01",
                title: "Register Sender",
                desc: "Quick registration with basic details.",
              },
              {
                step: "02",
                title: "Add Beneficiary",
                desc: "Safely add bank account information.",
              },
              {
                step: "03",
                title: "Transfer Money",
                desc: "Instant IMPS transfer to bank account.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 border shadow-sm
                     transition-all duration-300
                     hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Step number */}
                <span
                  className="absolute -top-4 left-6
                           bg-gradient-to-r from-[#02154F] to-[#FE344C]
                           text-white text-sm font-semibold
                           px-4 py-1 rounded-full shadow"
                >
                  Step {item.step}
                </span>

                {/* Icon */}
                <div
                  className="w-14 h-14 mb-6 rounded-xl
                          bg-gradient-to-br from-[#02154F] to-[#FE344C]
                          text-white flex items-center justify-center"
                >
                  <Rocket className="h-6 w-6" />
                </div>

                <h3 className="text-[18px] font-semibold mb-3">{item.title}</h3>

                <p className="text-gray-600 text-[15px]">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Footer */}
          <p className="text-center mt-4 text-gray-700 text-[18px] font-medium">
            Fast, simple, and reliable.
          </p>
        </div>
      </section>

      {/* ================= SECURITY ================= */}

      <section className="py-10 sm:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT SIDE — CONTENT */}
            <div>
              {/* Heading */}
              <h2 className="text-4xl font-bold mb-4 text-center lg:text-left">
                Security & Compliance
              </h2>

              <p className="text-gray-600 text-[18px] mb-12 text-center lg:text-left">
                Built with enterprise-grade security to protect every
                transaction.
              </p>

              {/* Security Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  "Secure & encrypted transactions",
                  "Reliable API integrations",
                  "Transparent transaction reports",
                  "High uptime & monitoring",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="
                group bg-white rounded-2xl p-6 border shadow-sm
                flex items-center space-x-4
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-lg
              "
                  >
                    {/* Icon */}
                    <div
                      className="
                  w-12 h-12 rounded-xl
                  bg-gradient-to-br from-[#02154F] to-[#FE344C]
                  text-white flex items-center justify-center
                "
                    >
                      <ShieldCheck className="h-6 w-6" />
                    </div>

                    {/* Text */}
                    <span className="text-gray-800 font-medium text-[16px]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Footer trust line */}
              <p className="mt-14 text-gray-700 text-[18px] font-medium text-center lg:text-left">
                Built for trust and long-term business.
              </p>
            </div>

            {/* RIGHT SIDE — IMAGE */}
            <div className="flex justify-center lg:justify-end">
              <img
                src="/dmtsecurity.png"
                alt="Security & Compliance"
                className="
    w-full
    max-w-md
    sm:max-w-lg
    lg:max-w-full
    max-h-[260px]
    sm:max-h-[340px]
    lg:max-h-[420px]
    rounded-2xl
    object-contain
  "
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="py-10 sm:py-20 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE — CENTERED CONTENT */}
          <div className="flex flex-col justify-center items-center text-center">
            <h2 className="text-4xl font-bold mb-6 leading-tight">
              Start Your DMT Business Today
            </h2>

            <p className="text-[18px] text-gray-700 max-w-md mb-8">
              Offer instant money transfer services and earn daily commissions
              with confidence.
            </p>

            <div className="w-20 h-1 bg-gradient-to-r from-[#02154F] to-[#FE344C] rounded-full" />
          </div>

          {/* RIGHT SIDE — FORM */}
          <div className="rounded-2xl">
            <div
              id="consultation-form"
              className="
                    w-full
                    max-w-full
                    sm:max-w-full
                    md:max-w-[80%]
                    lg:max-w-[80%]
                    mx-auto
                    px-2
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
          </div>
        </div>
      </section>
      <Map />
    </div>
  );
}
