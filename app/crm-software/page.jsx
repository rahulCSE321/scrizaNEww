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
  MessageCircle,
  Database,
  Zap,
  LineChart,
  Bell,
  GitMerge,
  Smartphone
} from "lucide-react";

export default function CrmSoftwarePage() {
  const features = [
    {
      title: "Lead Management System",
      desc: "Track, organize & manage leads from multiple sources easily.",
      icon: Target
    },
    {
      title: "Sales Pipeline Management",
      desc: "Monitor every stage of your sales process in one dashboard.",
      icon: GitMerge
    },
    {
      title: "Customer Database Management",
      desc: "Store customer details, communication history & interactions securely.",
      icon: Database
    },
    {
      title: "Follow-Up & Task Automation",
      desc: "Automate reminders, follow-ups & sales activities.",
      icon: Bell
    },
    {
      title: "Team & Employee Management",
      desc: "Assign leads, monitor team performance & manage workflows.",
      icon: Users
    },
    {
      title: "Reports & Analytics Dashboard",
      desc: "Track sales performance, conversions & business insights.",
      icon: BarChart3
    },
    {
      title: "WhatsApp & Email Integration",
      desc: "Connect CRM with communication platforms for faster customer engagement.",
      icon: MessageCircle
    },
    {
      title: "Mobile-Friendly CRM Access",
      desc: "Access customer data & manage sales anytime from any device.",
      icon: Smartphone
    }
  ];

  const whyChoose = [
    { title: "Custom CRM Development", desc: "CRM software tailored according to your business workflow." },
    { title: "Easy-To-Use Interface", desc: "Simple & user-friendly dashboard for teams & management." },
    { title: "Scalable Cloud Technology", desc: "Secure CRM systems built for future business growth." },
    { title: "Automation-Focused Solutions", desc: "Reduce manual work with smart automation features." },
    { title: "PAN India Support", desc: "Serving startups, SMEs & enterprises across India." }
  ];

  const process = [
    { step: 1, title: "Business Requirement Analysis", desc: "Understanding your sales process & customer management workflow." },
    { step: 2, title: "CRM Planning & Strategy", desc: "Designing CRM modules & automation structure." },
    { step: 3, title: "UI/UX & Software Development", desc: "Building fast, secure & user-friendly CRM systems." },
    { step: 4, title: "Testing & Deployment", desc: "Quality testing & successful CRM implementation." },
    { step: 5, title: "Training & Support", desc: "Providing technical support & software maintenance." }
  ];

  const industries = [
    "Real Estate Businesses", "Healthcare & Clinics", "Education & Coaching",
    "Finance & Insurance", "eCommerce Businesses", "Marketing Agencies",
    "Travel & Hospitality", "Startups & Enterprises"
  ];

  const advancedFeatures = [
    "Lead Capture Automation", "Sales Funnel Tracking", "Call & Activity Logs",
    "Role-Based Access Control", "Notification & Reminder System", "API Integration Support",
    "Custom Reports & Dashboards", "Multi-User Management"
  ];

  const benefits = [
    "Better Lead Tracking", "Improved Customer Relationships",
    "Faster Sales Follow-Ups", "Increased Team Productivity", "Higher Sales Conversions"
  ];

  const pageFaqs = [
    { question: "What is CRM software?", answer: "CRM software helps businesses manage leads, customers, sales & communication efficiently." },
    { question: "Can CRM software automate follow-ups?", answer: "Yes, CRM systems can automate reminders, follow-ups & sales tasks." },
    { question: "Is the CRM customizable?", answer: "Yes, we develop CRM solutions according to your business requirements." },
    { question: "Can CRM improve sales performance?", answer: "Yes, CRM software helps organize sales activities & improve conversion rates." },
    { question: "Do you provide CRM software services across India?", answer: "Yes, Scriza provides CRM software development & support PAN India." }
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
              <Database className="w-4 h-4 animate-pulse" />
              <span>Smart CRM Software</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              CRM Software That Helps You <br className="hidden md:block" />
              <span className="text-[#FE344C]">Manage Leads & Increase Sales</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              At Scriza, we develop smart, scalable & easy-to-use CRM software that helps businesses manage customers, track leads, automate follow-ups & improve sales performance. Build stronger customer relationships and grow your business with powerful CRM solutions.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300">
                  Get Free CRM Demo
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Start Your CRM Project</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <a href="https://wa.me/919116011899" target="_blank" rel="noopener noreferrer">
                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>Talk To CRM Experts</span>
                </button>
              </a>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> Lead Management System</div>
              <div className="flex items-center"><Zap className="w-5 h-5 text-[#FE344C] mr-2" /> Sales & Follow-Up Automation</div>
              <div className="flex items-center"><ShieldCheck className="w-5 h-5 text-[#FE344C] mr-2" /> Cloud-Based CRM Platform</div>
              <div className="flex items-center"><Settings className="w-5 h-5 text-[#FE344C] mr-2" /> Custom CRM Solutions</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India CRM Support</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — WHY CRM MATTERS */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop&q=80" alt="CRM Sales Growth" className="rounded-3xl shadow-2xl border border-gray-200 relative z-10" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Manage Customers Better & <span className="text-[#FE344C]">Grow Your Business Faster</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">Without a proper CRM system, businesses often lose leads, miss follow-ups & struggle to manage customer communication effectively.</p>
                <p className="text-gray-600 mb-6 text-lg">Scriza CRM software helps organize your sales process, improve team productivity & create better customer experiences through smart automation & centralized management.</p>
                <p className="text-[#02154F] font-bold text-lg mb-6">BENEFITS OF CRM SOFTWARE:</p>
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

        {/* SECTION 3 — CRM FEATURES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Complete CRM Software <span className="text-[#FE344C]">Solution</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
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
                Why Businesses Choose <span className="text-[#FE344C]">Scriza CRM Solutions</span>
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

        {/* SECTION 5 — INDUSTRIES */}
        <section className="py-20 bg-[#02154F] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
              CRM Software For <span className="text-[#FE344C]">Every Industry</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mt-12">
              {industries.map((ind, i) => (
                <div key={i} className="bg-white/10 hover:bg-[#FE344C] border border-white/20 py-3 px-6 rounded-full text-base font-bold shadow-lg backdrop-blur-sm transition-all duration-300 cursor-default">{ind}</div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6 — DEVELOPMENT PROCESS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-[#02154F] mb-6">
                Our CRM Software <span className="text-[#FE344C]">Development Process</span>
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

        {/* SECTION 7 — ADVANCED FEATURES */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Powerful Features Included In <span className="text-[#FE344C]">CRM Software</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {advancedFeatures.map((feat, i) => (
                <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-3 hover:shadow-md hover:border-[#FE344C]/30 transition-all">
                  <div className="w-8 h-8 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-[#02154F] font-semibold">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8 — FAQ */}
        <FaqSection customFaqs={pageFaqs} customTitle="Frequently Asked" customHighlight="Questions" customSubtitle="Find answers to common queries about CRM Software Development." />

        {/* SECTION 9 — FINAL CTA */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Simplify Customer Management & <span className="text-[#FE344C]">Increase Sales</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Grow your business with smart CRM software designed to improve lead management, customer engagement & sales performance.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Book Free CRM Demo</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Phone className="w-5 h-5" />
                  <span>Talk To CRM Experts</span>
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
