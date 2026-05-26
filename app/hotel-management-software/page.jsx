"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  Target,
  TrendingUp,
  Rocket,
  Check,
  Globe,
  LayoutTemplate,
  ShieldCheck,
  Settings,
  Users,
  BarChart3,
  Calendar,
  BedDouble,
  ClipboardList,
  CreditCard,
  Smartphone,
  Building2,
  Utensils
} from "lucide-react";

export default function HotelManagementSoftwarePage() {
  const features = [
    {
      title: "Online Booking Management",
      desc: "Manage room bookings, reservations & availability in real time.",
      icon: Calendar
    },
    {
      title: "Front Desk Management",
      desc: "Simplify guest check-in, check-out & reception operations.",
      icon: ClipboardList
    },
    {
      title: "Room Management System",
      desc: "Track room availability, occupancy & housekeeping status easily.",
      icon: BedDouble
    },
    {
      title: "Billing & Invoice Management",
      desc: "Generate GST invoices, payment records & financial reports automatically.",
      icon: CreditCard
    },
    {
      title: "Customer & Guest Management",
      desc: "Maintain guest records, booking history & communication details.",
      icon: Users
    },
    {
      title: "Multi-Property Management",
      desc: "Manage multiple hotels or properties from one dashboard.",
      icon: Building2
    },
    {
      title: "Reports & Analytics",
      desc: "Track occupancy, revenue, bookings & hotel performance insights.",
      icon: BarChart3
    },
    {
      title: "Mobile-Friendly Dashboard",
      desc: "Access hotel operations anytime from mobile, tablet or desktop.",
      icon: Smartphone
    }
  ];

  const whyChoose = [
    {
      title: "Hospitality-Focused Development",
      desc: "Software built specifically for hotels & hospitality businesses."
    },
    {
      title: "Booking Growth Strategy",
      desc: "Systems designed to improve direct bookings & guest retention."
    },
    {
      title: "User-Friendly Interface",
      desc: "Easy-to-manage dashboard for hotel staff & management teams."
    },
    {
      title: "Secure & Scalable Technology",
      desc: "Reliable cloud-based software with advanced data security."
    },
    {
      title: "PAN India Software Support",
      desc: "Serving hotels, resorts & hospitality brands across India."
    }
  ];

  const process = [
    { step: 1, title: "Requirement Discussion", desc: "Understanding your hotel operations & business workflow." },
    { step: 2, title: "Software Planning", desc: "Creating customized software structure & modules." },
    { step: 3, title: "UI/UX Design & Development", desc: "Building modern, easy-to-use hotel management systems." },
    { step: 4, title: "Testing & Deployment", desc: "Complete testing & successful software implementation." },
    { step: 5, title: "Training & Support", desc: "Staff training, maintenance & ongoing technical support." }
  ];

  const modules = [
    "Reservation Management", "Channel Management", "Guest Check-In/Check-Out",
    "Housekeeping Management", "Restaurant & POS Integration", "Billing & GST Reports",
    "Staff Management", "Analytics Dashboard"
  ];

  const industries = [
    "Hotels", "Resorts", "Guest Houses", "Hostels",
    "Service Apartments", "Vacation Rentals", "Boutique Hotels", "Luxury Hospitality Brands"
  ];

  const benefits = [
    "Faster Booking Management", "Better Guest Experience",
    "Automated Billing System", "Reduced Manual Work", "Increased Direct Bookings"
  ];

  const pageFaqs = [
    { question: "What is hotel management software?", answer: "Hotel management software helps hotels manage bookings, guests, billing & operations digitally." },
    { question: "Can the software handle online bookings?", answer: "Yes, the software supports online reservation & booking management." },
    { question: "Is the software suitable for small hotels?", answer: "Yes, our solutions are designed for both small hotels & large hospitality businesses." },
    { question: "Do you provide custom hotel software development?", answer: "Yes, we develop customized hotel management systems according to business needs." },
    { question: "Do you provide support across India?", answer: "Yes, Scriza provides hotel software development & support PAN India." }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <Header />
      <main className="flex-grow pb-12">

        {/* SECTION 1 — HERO */}
        <section className="bg-[#02154F] text-white py-20 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>
          <div className="container mx-auto px-4 relative z-10 max-w-6xl text-center">
            <div className="inline-flex items-center space-x-2 bg-[#FE344C]/20 text-[#FE344C] px-4 py-1.5 rounded-full mb-6 font-semibold text-sm border border-[#FE344C]/30 shadow-[0_0_15px_rgba(254,52,76,0.2)]">
              <BedDouble className="w-4 h-4 animate-pulse" />
              <span>Hotel Management Software</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Hotel Management Software That Simplifies <br className="hidden md:block" />
              <span className="text-[#FE344C]">Operations & Increases Bookings</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              At Scriza, we develop smart, scalable & user-friendly hotel management software designed for hotels, resorts, hostels & hospitality businesses. Manage bookings, guests, billing & operations from one powerful platform while improving customer experience & increasing direct bookings.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300">
                  Get Free Demo
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Start Your Hotel Software</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <a href="https://wa.me/919116011899" target="_blank" rel="noopener noreferrer">
                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>Talk To Hospitality Experts</span>
                </button>
              </a>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><ClipboardList className="w-5 h-5 text-[#FE344C] mr-2" /> Complete Hotel Management System</div>
              <div className="flex items-center"><Calendar className="w-5 h-5 text-[#FE344C] mr-2" /> Online Booking Integration</div>
              <div className="flex items-center"><CreditCard className="w-5 h-5 text-[#FE344C] mr-2" /> Smart Billing & Reports</div>
              <div className="flex items-center"><ShieldCheck className="w-5 h-5 text-[#FE344C] mr-2" /> Cloud-Based Hotel Software</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Hospitality Solutions</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — WHY HOTELS NEED SMART SOFTWARE */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=80"
                  alt="Hotel Operations"
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Modern Hotels Need <span className="text-[#FE344C]">Smart Digital Management</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Manual operations slow down hotel growth, create booking errors & affect customer experience. A professional hotel management system helps automate daily operations, improve guest management & increase booking efficiency.
                </p>
                <p className="text-gray-600 mb-6 text-lg">
                  Scriza develops hotel software solutions that help hospitality businesses operate smoothly while delivering better guest experiences.
                </p>
                <p className="text-[#02154F] font-bold text-lg mb-6">BENEFITS OF HOTEL SOFTWARE:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {benefits.map((item, i) => (
                    <div key={i} className="flex items-center space-x-2 bg-white py-3 px-4 rounded-lg border border-gray-100 shadow-sm">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0" />
                      <span className="text-sm font-semibold text-[#02154F]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — SOFTWARE FEATURES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Complete Hotel Management <span className="text-[#FE344C]">Software Solution</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Every feature you need to run a modern hospitality business — all in one platform.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="group bg-gray-50 p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    <div className="relative z-10 w-16 h-16 shrink-0 rounded-2xl bg-white border border-gray-200 group-hover:bg-[#FE344C] group-hover:border-[#FE344C] transition-colors duration-500 flex items-center justify-center text-[#02154F] group-hover:text-white mb-6 shadow-sm">
                      <Icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    <div className="relative z-10">
                      <h3 className="text-lg font-bold text-[#02154F] mb-3 group-hover:text-[#FE344C] transition-colors duration-300">{feature.title}</h3>
                      <p className="text-gray-600 text-sm font-light leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4 — WHY CHOOSE SCRIZA */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Why Hotels Choose <span className="text-[#FE344C]">Scriza Software Solutions</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChoose.map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0 mb-4">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#02154F] mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5 — SOFTWARE MODULES */}
        <section className="py-20 bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Powerful Modules Included In <span className="text-[#FE344C]">Hotel Software</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {modules.map((mod, i) => (
                <div key={i} className="bg-gray-50 p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-3 hover:shadow-md hover:border-[#FE344C]/30 transition-all">
                  <div className="w-8 h-8 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-[#02154F] font-semibold">{mod}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6 — INDUSTRIES */}
        <section className="py-20 bg-[#02154F] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
              Hospitality Businesses <span className="text-[#FE344C]">We Work With</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mt-12">
              {industries.map((ind, i) => (
                <div key={i} className="bg-white/10 hover:bg-[#FE344C] border border-white/20 py-3 px-6 rounded-full text-base font-bold shadow-lg backdrop-blur-sm transition-all duration-300 cursor-default">{ind}</div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7 — DEVELOPMENT PROCESS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-[#02154F] mb-6">
                Our Hotel Software <span className="text-[#FE344C]">Development Process</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {process.map((p, i) => (
                <div key={i} className="bg-gray-50 rounded-3xl p-6 border border-gray-100 relative overflow-hidden group hover:-translate-y-2 transition-all duration-300 hover:shadow-xl text-center">
                  <div className="text-6xl font-black text-[#02154F]/5 absolute -top-4 -right-2 group-hover:text-[#FE344C]/10 transition-colors">0{p.step}</div>
                  <div className="w-12 h-12 rounded-2xl bg-[#02154F] text-white flex items-center justify-center font-black text-xl mb-4 shadow-md group-hover:bg-[#FE344C] transition-colors relative z-10 mx-auto">{p.step}</div>
                  <h3 className="text-base font-bold text-[#02154F] mb-2 group-hover:text-[#FE344C] transition-colors relative z-10">{p.title}</h3>
                  <p className="text-gray-600 text-sm font-light relative z-10">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8 — FAQ */}
        <FaqSection
          customFaqs={pageFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about Hotel Management Software."
        />

        {/* SECTION 9 — FINAL CTA */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Upgrade Your Hotel Operations With <span className="text-[#FE344C]">Smart Software</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Improve guest experience, simplify management & generate more bookings with powerful hotel management software by Scriza.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Book Free Demo</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Phone className="w-5 h-5" />
                  <span>Get Hospitality Software Consultation</span>
                </button>
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
