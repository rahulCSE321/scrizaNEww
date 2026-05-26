"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { CheckCircle2, Lock, User, Mail, Phone, Megaphone, X } from "lucide-react";

export default function PricingPage() {
  const [selectedPackage, setSelectedPackage] = useState(null);

  const digitalMarketingPackages = [
    {
      title: "Social Media Marketing",
      subtitle: "Creative, Consistent & Conversion-Focused",
      color: "primary",
      features: [
        { text: "15-18 High-Quality Creative Posts.", blurred: false },
        { text: "Competitor Analysis.", blurred: false },
        { text: "Paid Meta Ads.", blurred: false },
        { text: "Strategy & Content Calendar.", blurred: false },
        { text: "Monthly Insights & ROI Reports", blurred: true },
        { text: "Social Media Manager Support.", blurred: true },
      ],
    },
    {
      title: "Google Ads/PPC Ads",
      subtitle: "From Clicks to Customers",
      color: "secondary",
      features: [
        { text: "Ads Account Setup & Audit.", blurred: false },
        { text: "Advanced Keyword Research.", blurred: false },
        { text: "Conversion Tracking.", blurred: false },
        { text: "Audience Targeting Strategies.", blurred: false },
        { text: "Daily Campaign Monitoring", blurred: true },
        { text: "Ads Specialist Support", blurred: true },
      ],
    },
    {
      title: "Search Engine Optmization(SEO)",
      subtitle: "From Keywords to Conversions",
      color: "accent",
      features: [
        { text: "Free Website Audit.", blurred: false },
        { text: "Keyword Research & Strategy.", blurred: false },
        { text: "Competitor Analysis & Reporting.", blurred: false },
        { text: "High-Quality Backlink Building.", blurred: false },
        { text: "On-Page SEO Optimization.", blurred: true },
        { text: "Monthly Performance & Ranking Reports.", blurred: true },
      ],
    },
  ];

  const websitePackages = [
    {
      title: "Starter Static Website",
      subtitle: "Perfect for Small Businesses",
      color: "primary",
      features: [
        { text: "Delivery Within 3 Working Days.", blurred: false },
        { text: "FREE Web Hosting & SSL for 1 year.", blurred: false },
        { text: "1 Week FREE Support After Deployment.", blurred: false },
        { text: "Responsive Design.", blurred: false },
        { text: "Basic SEO Setup.", blurred: true },
        { text: "Browser Compatibility Testing.", blurred: true },
        { text: "Google Page Speed Optimized.", blurred: true },
      ],
    },
    {
      title: "Dynamic Website",
      subtitle: "Best for Growing Businesses",
      color: "secondary",
      features: [
        { text: "Unlimited Dynamic Web Pages Website.", blurred: false },
        { text: "FREE Web Hosting & SSL for 1 year.", blurred: false },
        { text: "1 Week FREE Support After Deployment.", blurred: false },
        { text: "Responsive Design.", blurred: false },
        { text: "Basic SEO Setup.", blurred: true },
        { text: "Browser Compatibility Testing.", blurred: true },
        { text: "Google Page Speed Optimized.", blurred: true },
      ],
    },
    {
      title: "E-Commerce Website",
      subtitle: "Ideal for Online Stores",
      color: "accent",
      features: [
        { text: "Add & Manage Unlimited Store Products.", blurred: false },
        { text: "Shopping Cart System.", blurred: false },
        { text: "Easy Checkout System.", blurred: false },
        { text: "Secure Payment Gateway Integration.", blurred: false },
        { text: "Basic SEO Setup.", blurred: true },
        { text: "Browser Compatibility Testing.", blurred: true },
        { text: "Google Page Speed Optimized.", blurred: true },
      ],
    },
  ];

  const specialPackages = [
    {
      title: "Spa Packages",
      subtitle: "Perfect for Small Businesses",
      color: "primary",
      features: [
        { text: "Performance Insights Report.", blurred: false },
        { text: "Social Media Setup (Instagram & Facebook).", blurred: false },
        { text: "Social Media Management.", blurred: false },
        { text: "Content Strategy & Planning.", blurred: false },
        { text: "Basic SEO Setup.", blurred: true },
        { text: "Browser Compatibility Testing.", blurred: true },
        { text: "Google Page Speed Optimized.", blurred: true },
      ],
    },
  ];

  const PackageCard = ({ pkg }) => {
    let headerBgClass = "";
    let headerTextClass = "text-white";
    let headerSubTextClass = "text-white/90";

    // Using brand colors:
    // primary: #02154F (Navy Blue)
    // secondary: #FE344C (Red)
    // accent: #FFDF00 (Yellow)
    if (pkg.color === "primary") {
      headerBgClass = "bg-[#02154F]";
    } else if (pkg.color === "secondary") {
      headerBgClass = "bg-[#FE344C]";
    } else if (pkg.color === "accent") {
      headerBgClass = "bg-[#FFDF00]";
      headerTextClass = "text-[#02154F]";
      headerSubTextClass = "text-[#02154F]/80";
    }

    return (
      <div className="bg-white rounded-xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col h-full border border-gray-100 transition-all duration-300 hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.15)] hover:-translate-y-1">
        <div className={`p-6 text-center ${headerBgClass} flex flex-col justify-center min-h-[110px]`}>
          <h3 className={`text-[19px] font-bold ${headerTextClass} mb-1.5`}>{pkg.title}</h3>
          <p className={`text-[13.5px] font-medium ${headerSubTextClass}`}>{pkg.subtitle}</p>
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <ul className="space-y-4 mb-8 flex-grow">
            {pkg.features.map((feature, idx) => (
              <li
                key={idx}
                className={`flex items-start ${
                  feature.blurred ? "blur-[4px] opacity-60 select-none pointer-events-none" : ""
                }`}
              >
                <div className="bg-[#02154F] rounded-full p-[2px] mr-3 mt-0.5 flex-shrink-0">
                  <CheckCircle2 className="w-[14px] h-[14px] text-white" strokeWidth={3} />
                </div>
                <span className="text-[13px] text-gray-700 leading-snug font-medium">{feature.text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto">
            <p className="text-[14px] font-bold text-center mb-4 text-[#02154F]">
              Want to know what's inside our hidden plans?
            </p>
            <button
              onClick={() => setSelectedPackage(pkg)}
              className="bg-[#02154F] text-white rounded-full py-2.5 px-6 flex items-center justify-center space-x-2 font-semibold hover:bg-[#FE344C] transition-colors shadow-md hover:shadow-lg w-max mx-auto group"
            >
              <Lock className="w-4 h-4 group-hover:scale-110 transition-transform" strokeWidth={2.5} />
              <span>Unlock Full Packages</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  const Section = ({ title, subtitle, packages }) => (
    <div className="mb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#02154F] mb-3">{title}</h2>
        <p className="text-[15px] text-gray-600">{subtitle}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {packages.map((pkg, idx) => (
          <PackageCard key={idx} pkg={pkg} />
        ))}
      </div>
    </div>
  );

  const PackageUnlockModal = ({ pkg, onClose }) => {
    const [name, setName] = useState("");
    const router = require("next/navigation").useRouter();

    if (!pkg) return null;

    const handleSubmit = (e) => {
      e.preventDefault();
      if (name) {
        router.push(`/pricing/plans?package=${encodeURIComponent(pkg.title)}&name=${encodeURIComponent(name)}`);
      }
    };

    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop matching the brand color #02154F */}
        <div 
          className="absolute inset-0 bg-[#02154F]"
          onClick={onClose}
        ></div>
        
        {/* Modal Content */}
        <div className="relative z-10 w-full max-w-4xl flex flex-col items-center animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="text-center mb-8 px-4 w-full">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Get Full <span className="text-[#FFDF00]">{pkg.title}</span> Package Details
            </h2>
            <p className="text-white/90 text-sm sm:text-base font-medium max-w-2xl mx-auto">
              Fill in your details and we'll send your complete package info instantly — pricing, features & offers.
            </p>
          </div>

          {/* Form Box */}
          <div className="bg-[#f8f9fb] rounded-2xl w-full p-6 sm:p-10 shadow-2xl relative">
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="text-[15px] font-bold text-[#02154F]">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="h-[18px] w-[18px] text-[#FE344C]" strokeWidth={2.5} />
                    </div>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name" 
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#02154F] focus:ring-2 focus:ring-[#02154F]/20 bg-white outline-none transition-all shadow-sm text-sm"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label className="text-[15px] font-bold text-[#02154F]">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-[18px] w-[18px] text-[#FE344C]" strokeWidth={2.5} />
                    </div>
                    <input 
                      type="email" 
                      required
                      placeholder="Enter your email" 
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#02154F] focus:ring-2 focus:ring-[#02154F]/20 bg-white outline-none transition-all shadow-sm text-sm"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label className="text-[15px] font-bold text-[#02154F]">Phone Number</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Phone className="h-[18px] w-[18px] text-[#FE344C]" strokeWidth={2.5} />
                    </div>
                    <input 
                      type="tel" 
                      required
                      placeholder="Enter your phone" 
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#02154F] focus:ring-2 focus:ring-[#02154F]/20 bg-white outline-none transition-all shadow-sm text-sm"
                    />
                  </div>
                </div>

                {/* Source */}
                <div className="space-y-2">
                  <label className="text-[15px] font-bold text-[#02154F]">How did you hear about us?</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Megaphone className="h-[18px] w-[18px] text-[#FE344C]" strokeWidth={2.5} />
                    </div>
                    <select required className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#02154F] focus:ring-2 focus:ring-[#02154F]/20 bg-white outline-none transition-all shadow-sm appearance-none text-gray-700 text-sm cursor-pointer">
                      <option value="">-- Select Source --</option>
                      <option value="Google">Google</option>
                      <option value="Social Media">Social Media</option>
                      <option value="Friend/Referral">Friend/Referral</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-8 flex flex-col items-center justify-center space-y-4">
                <button 
                  type="submit"
                  className="bg-[#FE344C] hover:bg-[#d6283b] text-white font-bold py-3.5 px-8 rounded-full flex items-center space-x-2 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <Mail className="w-5 h-5" />
                  <span>Get My Full Package Info</span>
                </button>
                <p className="text-[13px] font-bold text-gray-500">
                  We respect your privacy. No spam — Only package details in your inbox.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#fafafb] font-sans selection:bg-blue-100">
      <Header currentPage="pricing" />

      <main className="py-20 px-4">
        <Section
          title="Digital Marketing Packages"
          subtitle="Ads That Work While You Sleep."
          packages={digitalMarketingPackages}
        />

        <Section
          title="Website Packages"
          subtitle="No More Website Worries. Say Goodbye to Website Concerns."
          packages={websitePackages}
        />

        <Section
          title="Special Packages"
          subtitle="Exclusive Packages Crafted Just for You ✨."
          packages={specialPackages}
        />
      </main>

      <Footer />
      <ChatWidget />

      {/* Package Unlock Modal */}
      {selectedPackage && (
        <PackageUnlockModal 
          pkg={selectedPackage} 
          onClose={() => setSelectedPackage(null)} 
        />
      )}
    </div>
  );
}
