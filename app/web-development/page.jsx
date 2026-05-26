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
  Phone,
} from "lucide-react";
import Map from "@/components/Map";
export default function SpecialOfferPage() {
  // const handleConsultationSubmit = async (formData) => {
  //   try {
  //     const response = await fetch("/api/contact", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         ...formData,
  //         type: "free-consultation",
  //         message: `Special Offer Consultation Request: ${formData.projectDescription}`,
  //       }),
  //     });

  //     if (response.ok) {
  //       alert("Thank you! Your free consultation has been booked.");
  //     } else {
  //       alert("Something went wrong. Please try again.");
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     alert("Something went wrong. Please try again.");
  //   }
  // };

  const offerBenefits = [
    {
      icon: <BadgePercent className="h-6 w-6" />,
      title: "25% OFF Custom Software Development",
      description:
        "Save big on high-quality, fully customized software built for your business.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Free Consultation (No Obligation)",
      description:
        "Talk directly with our experts about your idea, goals, and challenges.",
    },
    {
      icon: <Headphones className="h-6 w-6" />,
      title: "24/7 Ongoing Support",
      description:
        "We’re always available to help, fix, or improve your software.",
    },
  ];

  const idealFor = [
    "Startups building an MVP or mobile/web app",
    "Businesses needing automation or internal tools",
    "Companies replacing outdated software",
    "Entrepreneurs with a new software idea",
  ];

  const processSteps = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Book a Free Consultation",
      description: "Share your idea, problem, or business requirements.",
    },
    {
      icon: <Rocket className="h-6 w-6" />,
      title: "Get a Custom Plan",
      description:
        "We design the best solution tailored specifically for your business.",
    },
    {
      icon: <Headphones className="h-6 w-6" />,
      title: "We Build & Support It",
      description:
        "Launch confidently and enjoy long-term 24/7 technical support.",
    },
  ];

  const whyChooseUs = [
    "100% Custom Software Development",
    "Experienced Development Team",
    "Transparent Pricing",
    "On-Time Delivery",
    "24/7 Technical Support",
    "Long-Term Partnership",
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
    px-4
    py-4
    text-white
    overflow-hidden
  "
      >
        {/* BACKGROUND IMAGE (BOTTOM LAYER) */}
        <img
          src="/Banner2.png"
          alt="Hero Background"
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
      opacity-10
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
        "
            />

            {/* HEADING */}
            <h1 className="font-bold mb-0 text-[28px] sm:text-[32px] md:text-[40px]">
              Special offer
              <br />
              <span className="block text-[32px] sm:text-[44px] md:text-[60px]">
                Limited Time Only
              </span>
            </h1>

            {/* SUBTEXT */}
            <p className="mb-8 text-white/90 text-[16px] sm:text-[18px] md:text-[22px] lg:text-[30px]">
              Build powerful custom software with expert guidance
              <br />
              <span className="block text-white/80">
                now with exclusive savings.
              </span>
            </p>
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
                {
                  label: "Custom Software Development",
                  value: "customeSoftwareDevelopment",
                },
                {
                  label: "Custom Web Development",
                  value: "CustomWebDevelopment",
                },

                { label: "Eccomerse", value: "eccomerse" },
              ]}
            />
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="py-10 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            What You Get When You Sign Up Today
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

      {/* WHO THIS IS FOR + DISCOUNT */}

      <section className="py-4 sm:py-20 bg-white">
        <div className="container mx-auto px-4 space-y-20">
          {/* ================= TOP SECTION ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT — WHO THIS IS FOR */}
            <div className="bg-gray-50 rounded-2xl p-8  border">
              <h2 className="text-3xl font-bold mb-6">Who This Is For</h2>

              <p className="text-gray-700 mb-4 text-[18px]">
                This service is perfect if you are:
              </p>

              <div className="space-y-4">
                {idealFor.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-[#02154F] mt-1 shrink-0" />
                    <span className="text-gray-700 text-[16px]">{item}</span>
                  </div>
                ))}
              </div>

              <p className="text-gray-700 mt-6 text-[16px]">
                If your business needs software that actually works the way you
                do — this is for you.
              </p>
            </div>
            {/* Right — IMAGE */}
            <div className="flex justify-center lg:justify-start ">
              {/* <img
                src="/webwhothisisfor1.png"
                alt="Who This Is For"
                className="w-full max-w-md lg:max-w-full rounded-2xl object-cover"
              /> */}
              <img
                src="/webwhothisisfor1.png"
                alt="Who This Is For"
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

          {/* ================= BOTTOM SECTION ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT — IMAGE */}
            <div className="flex justify-center lg:justify-end">
              <img
                src="/web-discount.png"
                alt="Limited Time Discount"
                className=" w-full max-w-md lg:max-w-full max-h-[420px] object-contain mx-auto"
              />
            </div>

            {/* RIGHT — DISCOUNT CONTENT */}
            <div className="bg-gray-50 rounded-2xl p-8 border">
              <h2 className="text-3xl font-bold mb-4">
                Don’t Miss the 25% Discount
              </h2>

              <p className="text-gray-700 mb-4 text-[18px]">
                This offer is available for a limited time only.
              </p>

              <p className="text-gray-700 mb-6 text-[18px]">
                Book your free consultation today and lock in your savings.
              </p>

              <ul className="space-y-3 mb-8">
                {["Free consultation", "25% discount", "No commitment"].map(
                  (item, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-[#02154F]" />
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>

              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-[#02154F] to-[#FE344C] text-white"
                onClick={() =>
                  document
                    .getElementById("consultation-section")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Get My Free Consultation
                <Send className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="py-10 sm:py-20 bg-[#F69053]">
        <div className="container mx-auto px-4">
          {/* Heading */}
          <h2 className="text-3xl font-bold text-center mb-12 text-white">
            How It Works
            <span className="block text-white/90">(Simple & Fast)</span>
          </h2>

          {/* Steps */}
          <div className="grid md:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="
            bg-white rounded-2xl p-8 border shadow-lg
            transition-all duration-300
            hover:-translate-y-1 hover:shadow-xl
          "
              >
                <div
                  className="
            w-12 h-12 mb-4 rounded-lg
            bg-gradient-to-br from-[#02154F] to-[#FE344C]
            text-white flex items-center justify-center
          "
                >
                  {step.icon}
                </div>

                <h3 className="text-[18px] font-semibold mb-3 text-gray-900">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-[16px]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-10 sm:py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-[#02154F]" />
                <span className="text-gray-700 text-[16px]">{item}</span>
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

      <Map />
      {/* <Footer />
      <ChatWidget /> */}
    </div>
  );
}
