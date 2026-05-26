"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Counter from "@/components/Counter";
import Link from "next/link";
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  MonitorSmartphone,
  LayoutTemplate,
  ShoppingCart,
  TabletSmartphone,
  MousePointerClick,
  Code2,
  Palette,
  Globe,
  Store,
  RefreshCcw,
  Search,
  Zap,
  Lock,
  MessageCircle,
  FormInput,
  LineChart,
  Target,
  Share2,
  Navigation,
  Star,
  Settings,
  Rocket,
  HeadphonesIcon,
  TrendingDown,
  MonitorOff,
  Clock,
  SearchX,
  UserX,
  ShieldAlert,
  Frown,
  Phone
} from "lucide-react";

export default function WebDesignServicePage() {
  const commonProblems = [
    { text: "No leads or inquiries", icon: TrendingDown },
    { text: "Outdated website design", icon: MonitorOff },
    { text: "Slow loading speed", icon: Clock },
    { text: "Poor mobile experience", icon: TabletSmartphone },
    { text: "Not ranking on Google", icon: SearchX },
    { text: "Visitors leave without contacting", icon: UserX },
    { text: "Weak branding & trust signals", icon: ShieldAlert },
    { text: "Confusing user experience", icon: Frown }
  ];

  const services = [
    { title: "Business Website Design", desc: "Professional business websites designed to improve credibility, generate inquiries & grow your brand online.", icon: Globe },
    { title: "Corporate Website Design", desc: "Modern corporate websites with premium UI/UX, scalable architecture & professional branding.", icon: LayoutTemplate },
    { title: "Ecommerce Website Design", desc: "Conversion-focused ecommerce websites designed to increase online sales & customer trust.", icon: ShoppingCart },
    { title: "Responsive Website Design", desc: "Mobile-first responsive websites optimized for all devices & screen sizes.", icon: TabletSmartphone },
    { title: "Landing Page Design Services", desc: "High-converting landing pages designed for Google Ads, Meta Ads & lead generation campaigns.", icon: MousePointerClick },
    { title: "Custom Website Development", desc: "Tailor-made websites built specifically for your business requirements.", icon: Code2 },
    { title: "UI/UX Website Design", desc: "Modern user-friendly website designs focused on engagement & customer experience.", icon: Palette },
    { title: "WordPress Website Development", desc: "SEO-friendly & easy-to-manage WordPress websites for businesses of all sizes.", icon: Search },
    { title: "Shopify Website Development", desc: "Scalable Shopify ecommerce stores optimized for online selling & customer experience.", icon: Store },
    { title: "Website Redesign Services", desc: "Upgrade your outdated website into a modern, fast & conversion-focused platform.", icon: RefreshCcw }
  ];

  const whyTrust = [
    "Conversion-Focused Website Design",
    "SEO-Friendly Website Structure",
    "Mobile First Development",
    "Fast Loading Performance",
    "User Experience Optimization",
    "Premium UI/UX Design",
    "Dedicated Support Team",
    "Google Ads Ready Landing Pages",
    "Lead Generation Focused Strategy",
    "Scalable & Secure Development"
  ];

  const features = [
    { name: "Mobile Responsive", icon: TabletSmartphone },
    { name: "SEO Friendly", icon: Search },
    { name: "Fast Loading", icon: Zap },
    { name: "Secure Architecture", icon: Lock },
    { name: "WhatsApp Chat", icon: MessageCircle },
    { name: "Lead Capture", icon: FormInput },
    { name: "Google Analytics", icon: LineChart },
    { name: "Conversion Ops", icon: Target },
    { name: "Social Media", icon: Share2 },
    { name: "User Navigation", icon: Navigation },
    { name: "Premium UI/UX", icon: Star },
    { name: "Easy Admin", icon: Settings },
    { name: "Performance Ops", icon: Zap },
    { name: "Growth Strategy", icon: Rocket }
  ];

  const process = [
    { step: 1, title: "Requirement", desc: "Understanding goals, audience & expectations." },
    { step: 2, title: "Research & Planning", desc: "Competitor analysis & structure planning." },
    { step: 3, title: "UI/UX Design", desc: "Creating visually appealing layouts." },
    { step: 4, title: "Development", desc: "Building secure, optimized websites." },
    { step: 5, title: "Testing", desc: "Speed, responsiveness & SEO checks." },
    { step: 6, title: "Launch", desc: "Deploying with complete QA checks." },
    { step: 7, title: "Support", desc: "Ongoing maintenance & growth assistance." }
  ];

  const industries = [
    "Corporate Website Design", "Retail Website Design", "Manufacturing Website Design", "Restaurant Website Design", "Healthcare Website Design", "Legal Website Design", "Automotive Website Design", "Real Estate Website Design",
    "Hospitality Website Design", "Entertainment Website Design", "Sports Website Design", "Fashion Website Design", "SaaS Website Design", "Cybersecurity Website Design", "Finance Website Design", "Ecommerce Website Design",
    "School & College Website Design", "Enterprise Website Design", "Travel Website Design", "NGO Website Design", "Construction Website Design", "Interior Design Website Design", "Salon & Spa Website Design",
    "Gym & Fitness Website Design", "Medical Clinic Website Design", "Doctor Website Design", "Event Website Design", "News Portal Website Design", "Logistics Website Design", "Consultancy Website Design"
  ];

  const webDesignFaqs = [
    {
      question: "How much does website design cost in India?",
      answer: "Website pricing depends on design requirements, number of pages, features & functionality. Scriza offers flexible website packages for startups, businesses & enterprises."
    },
    {
      question: "How long does it take to design a website?",
      answer: "Most business websites are completed within 1–4 weeks depending on project complexity."
    },
    {
      question: "Will my website be mobile responsive?",
      answer: "Yes. All Scriza websites are fully responsive & optimized for mobile devices."
    },
    {
      question: "Do you create SEO-friendly websites?",
      answer: "Yes. We build SEO-friendly websites optimized for Google indexing, speed & search visibility."
    },
    {
      question: "Can you redesign my existing website?",
      answer: "Absolutely. We specialize in transforming outdated websites into modern & high-performing digital platforms."
    },
    {
      question: "Do you provide ecommerce website development?",
      answer: "Yes. We develop ecommerce websites using Shopify, WooCommerce & custom technologies."
    },
    {
      question: "Will I get support after the website launch?",
      answer: "Yes. We provide ongoing support, maintenance & website growth assistance."
    },
    {
      question: "Can you create landing pages for ads?",
      answer: "Yes. We create high-converting landing pages for Google Ads, Meta Ads & lead generation campaigns."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <Header />

      <main className="flex-grow pb-12">
        {/* SECTION 1 - HERO */}
        <section className="bg-[#02154F] text-white py-16 md:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="container mx-auto px-4 relative z-10 max-w-6xl text-center">
            <div className="inline-flex items-center space-x-2 bg-[#FE344C]/20 text-[#FE344C] px-4 py-1.5 rounded-full mb-6 font-semibold text-sm border border-[#FE344C]/30">
              <Star className="w-4 h-4 fill-current" />
              <span>Premium Web Design Service</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              We Design Websites That Build Trust, <br className="hidden md:block" />
              <span className="text-[#FE344C]">Generate Leads & Increase Sales</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              Your website is more than just a digital presence — it’s the first impression of your business. At Scriza, we create modern, fast-loading & conversion-focused websites that help businesses attract customers, build credibility & grow online.
              <br className="hidden md:block" /><br className="hidden md:block" />
              Whether you are a startup, local business, ecommerce brand or enterprise company, our websites are designed to turn visitors into customers.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center">
                  Start Your Project
                </button>
              </Link>
              <Link href="/request-callback">

                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>View Portfolio</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              {/* */}
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> <Counter end={6438} />+ Clients Served</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> SEO Friendly Websites</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Mobile Optimized</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Fast Loading Performance</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Services</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - Problems */}
        <section className="py-24 bg-[#010a26] relative overflow-hidden">
          {/* Subtle warning glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FE344C]/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/30 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-bold text-sm uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4" />
                <span>The Problem</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                Is Your Current Website <span className="text-[#FE344C]">Losing Customers?</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
                Many businesses invest heavily in websites but still struggle to generate leads because their website is not designed strategically.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              {/* Left Column - Problems List */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
                {commonProblems.map((problem, i) => {
                  const PIcon = problem.icon;
                  return (
                    <div key={i} className="flex items-center space-x-4 bg-[#FE344C]/10 border border-[#FE344C]/30 p-4 rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-[#FE344C]/20">
                      <div className="bg-[#FE344C] p-2.5 rounded-lg text-white shadow-md shadow-[#FE344C]/20 shrink-0">
                        <PIcon className="w-6 h-6" strokeWidth={2} />
                      </div>
                      <span className="text-white font-medium text-lg leading-tight">{problem.text}</span>
                    </div>
                  );
                })}
              </div>

              {/* Right Column - Text & CTA */}
              <div className="lg:col-span-5 flex flex-col justify-center h-full">
                <div className="relative mb-10 group">
                  <div className="absolute inset-0 bg-[#FE344C] rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                  <img 
                    src="/images/website_analysis_illustration.png" 
                    alt="Website Analysis Dashboard" 
                    className="w-full object-cover rounded-3xl border border-white/10 relative z-10 transform transition-transform duration-700 group-hover:scale-[1.02] shadow-2xl"
                  />
                </div>

                <h3 className="text-3xl font-black text-white mb-6 leading-tight">Stop losing traffic. <br/><span className="text-[#FE344C]">Start converting.</span></h3>
                <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                  At Scriza, we transform outdated websites into high-performance digital platforms designed for visibility, customer trust & business growth.
                </p>
                <Link href="/request-callback">
                  <button className="bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-5 px-10 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.3)] transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-3 w-full sm:w-auto justify-center text-lg">
                    <Rocket className="w-6 h-6" />
                    <span>Get Free Website Analysis</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>


        {/* SECTION 3 - Services Grid (Premium) */}
        <section className="py-20 bg-gradient-to-b from-white to-[#FAFAFA]">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Professional Website Design <span className="text-[#FE344C]">Services in India</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              We provide custom website design & development services tailored to your business goals, target audience & industry requirements.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div key={index} className="group bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(254,52,76,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col sm:flex-row items-start sm:space-x-6 relative overflow-hidden text-left">
                    {/* Hover decorative background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    
                    {/* Icon Box */}
                    <div className="relative z-10 w-16 h-16 shrink-0 rounded-2xl bg-[#02154F]/5 group-hover:bg-[#FE344C] transition-colors duration-500 flex items-center justify-center text-[#02154F] group-hover:text-white mb-6 sm:mb-0 shadow-sm group-hover:shadow-lg">
                      <Icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    
                    {/* Content */}
                    <div className="relative z-10 flex-grow">
                      <h3 className="text-xl md:text-2xl font-bold text-[#02154F] mb-3 group-hover:text-[#FE344C] transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 font-light leading-relaxed mb-4">
                        {service.desc}
                      </p>
                      <div className="inline-flex items-center space-x-2 text-sm font-bold text-[#02154F] group-hover:text-[#FE344C] transition-colors duration-300 cursor-pointer">
                        <span>Explore Service</span>
                        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4 & 5 - Trust & Features (Side by side on desktop) */}
        <section className="py-20 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16">

              {/* Trust */}
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Why Businesses Across India <span className="text-[#FE344C]">Trust Scriza</span>
                </h2>
                <p className="text-gray-600 mb-8">
                  At Scriza, we don’t just create beautiful websites. We build websites that help businesses generate leads, improve customer trust & increase conversions.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2 mb-8">
                  {whyTrust.map((item, i) => (
                    <div key={i} className="flex items-center space-x-2 bg-gray-50 py-2 px-3 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0" />
                      <span className="text-sm font-semibold text-[#02154F]">{item}</span>
                    </div>
                  ))}
                </div>
                <Link href="/contact">
                  <button className="w-full sm:w-auto bg-gradient-to-r from-[#FE344C] to-[#C10724] hover:from-[#d12437] hover:to-[#a0061e] text-white font-bold py-3 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                    <HeadphonesIcon className="w-5 h-5" />
                    <span>Talk to Our Website Experts Today</span>
                  </button>
                </Link>
              </div>

              {/* Features Dense Wrap */}
              <div className="bg-[#02154F] rounded-3xl p-8 lg:p-10 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#FE344C] rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/3"></div>
                <h3 className="text-2xl font-bold mb-4 relative z-10">High Performing Features</h3>
                <p className="text-gray-300 text-sm mb-8 relative z-10">
                  Every website we design is built using modern standards, user experience principles & SEO best practices.
                </p>
                <div className="flex flex-wrap gap-3 relative z-10">
                  {features.map((feat, i) => {
                    const FIcon = feat.icon;
                    return (
                      <div key={i} className="flex items-center space-x-2 bg-white/10 border border-white/20 backdrop-blur-sm py-2 px-4 rounded-full">
                        <FIcon className="w-4 h-4 text-[#FE344C]" />
                        <span className="text-xs font-semibold tracking-wide uppercase">{feat.name}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 6 - Process Flow */}
        <section className="py-24 bg-[#FAFAFA] border-t border-gray-100 overflow-hidden relative">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>Our Process</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Our Website <span className="text-[#FE344C]">Development Process</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed">
                We follow a structured & transparent process to ensure your project is delivered successfully, on time, and beyond expectations.
              </p>
            </div>

            <div className="relative max-w-5xl mx-auto mt-16">
              {/* Vertical connecting line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gray-200 transform md:-translate-x-1/2 rounded-full hidden md:block"></div>

              <div className="space-y-12">
                {process.map((p, i) => {
                  const isEven = i % 2 === 0;
                  return (
                    <div key={i} className={`relative flex flex-col md:flex-row items-start md:items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                      
                      {/* Timeline Node (Desktop) */}
                      <div className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white border-4 border-[#02154F] rounded-full z-10 items-center justify-center font-black text-xl text-[#02154F] shadow-lg transition-colors group-hover:border-[#FE344C] group-hover:text-[#FE344C]">
                        0{p.step}
                      </div>

                      {/* Content Card */}
                      <div className={`w-full md:w-1/2 ${isEven ? 'md:pl-16' : 'md:pr-16'} group`}>
                        <div className="bg-white rounded-3xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(254,52,76,0.12)] border border-gray-100 hover:border-[#FE344C]/30 transition-all duration-300 relative overflow-hidden group-hover:-translate-y-2 flex flex-col">
                          
                          {/* Watermark Number */}
                          <span className="absolute -bottom-4 -right-2 text-[100px] font-black text-gray-50 opacity-80 group-hover:text-[#FE344C]/5 transition-colors duration-500 z-0 pointer-events-none leading-none">
                            0{p.step}
                          </span>

                          <div className="relative z-10">
                            {/* Mobile Step Indicator */}
                            <div className="md:hidden w-14 h-14 rounded-2xl bg-[#02154F] text-white flex items-center justify-center font-black text-xl mb-6 shadow-md group-hover:bg-[#FE344C] transition-colors">
                              0{p.step}
                            </div>
                            
                            <h4 className="text-2xl font-bold text-[#02154F] mb-3 group-hover:text-[#FE344C] transition-colors leading-tight">
                              {p.title}
                            </h4>
                            <p className="text-gray-600 text-lg leading-relaxed font-medium">
                              {p.desc}
                            </p>
                          </div>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 - Growth CTA */}
        <section className="py-16 bg-[#FE344C] text-white text-center">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">Websites Designed for Real Business Growth</h2>
            <p className="text-white/90 text-lg mb-8 font-light">
              We have helped startups, local businesses, ecommerce brands & enterprises build modern websites that improve online visibility, customer engagement & lead generation.
            </p>
            <Link href="/#portfolio">
              <button className="bg-white text-[#FE344C] hover:bg-gray-100 font-bold py-3 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105">
                View Our Portfolio
              </button>
            </Link>
          </div>
        </section>

        {/* SECTION 8 - Industries Dense Wrap */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-6xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-4">
              Industry-Specific Website Solutions
            </h2>
            <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
              We create custom websites designed according to your industry, audience behavior & business goals.
            </p>

            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {industries.map((ind, i) => (
                <div key={i} className="bg-gray-50 hover:bg-[#02154F] hover:text-white text-gray-700 transition-colors duration-300 cursor-default border border-gray-200 py-1.5 px-4 rounded-full text-sm font-medium">
                  {ind}
                </div>
              ))}
            </div>

            <Link href="/request-callback">
              <button className="bg-gradient-to-r from-[#02154F] to-[#010b2a] hover:from-[#031d6b] hover:to-[#02154F] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 w-full sm:w-auto">
                📍 Looking for Industry-Specific Website Solutions? Contact Scriza Today.
              </button>
            </Link>
          </div>
        </section>

        {/* FAQ Section */}
        <FaqSection 
          customFaqs={webDesignFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common questions about our website design process, pricing, and services."
        />

        {/* SECTION 9 - Final CTA */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready to Build a Website That Actually <span className="text-[#FE344C]">Grows Your Business?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-4 max-w-3xl mx-auto font-light leading-relaxed">
              Your website should not just look good — it should help your business generate leads, build trust & increase sales.
            </p>
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              At Scriza, we create modern, SEO-friendly & conversion-focused websites designed for long-term business growth.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <MessageCircle className="w-5 h-5" />
                  <span>Talk to Our Experts</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Phone className="w-5 h-5" />
                  <span>Request Callback</span>
                </button>
              </Link>
            </div>

            {/* Contact Information */}
            <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12">
              <a href="mailto:sales@scriza.in" className="flex items-center space-x-3 group hover:-translate-y-1 transition-transform">
                <div className="bg-white/10 p-3 rounded-full group-hover:bg-[#FE344C]/20 transition-colors">
                  <span className="text-2xl">📧</span>
                </div>
                <span className="text-gray-200 font-medium text-lg">sales@scriza.in</span>
              </a>
              <a href="tel:+919116011899" className="flex items-center space-x-3 group hover:-translate-y-1 transition-transform">
                <div className="bg-white/10 p-3 rounded-full group-hover:bg-[#FE344C]/20 transition-colors">
                  <span className="text-2xl">📞</span>
                </div>
                <span className="text-gray-200 font-medium text-lg">+91-9116011899</span>
              </a>
              <a href="https://scriza.in" target="_blank" rel="noreferrer" className="flex items-center space-x-3 group hover:-translate-y-1 transition-transform">
                <div className="bg-white/10 p-3 rounded-full group-hover:bg-[#FE344C]/20 transition-colors">
                  <span className="text-2xl">🌐</span>
                </div>
                <span className="text-gray-200 font-medium text-lg">Scriza Technologies</span>
              </a>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
