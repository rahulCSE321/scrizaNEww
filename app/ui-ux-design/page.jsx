"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Counter from "@/components/Counter";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  ShoppingCart,
  LayoutTemplate,
  Code2,
  Palette,
  Globe,
  MessageCircle,
  Target,
  Share2,
  Navigation,
  Star,
  Rocket,
  TrendingDown,
  MonitorOff,
  UserX,
  ShieldAlert,
  Frown,
  Phone,
  Sparkles,
  TabletSmartphone,
  MousePointerClick,
  Layers
} from "lucide-react";

export default function UiUxDesignServicePage() {
  const commonProblems = [
    { text: "Confusing Navigation", icon: Navigation },
    { text: "Poor Mobile Experience", icon: MonitorOff },
    { text: "Outdated Interface Design", icon: Palette },
    { text: "Low User Engagement", icon: UserX },
    { text: "Weak Visual Hierarchy", icon: Layers },
    { text: "Poor Conversion Flow", icon: TrendingDown }
  ];

  const designImpact = [
    "Improve User Engagement",
    "Increase Conversion Rates",
    "Reduce Bounce Rate",
    "Improve Customer Trust",
    "Create Smooth User Journeys",
    "Build Premium Brand Experience"
  ];

  const services = [
    { title: "Website UI/UX Design", desc: "Modern website interfaces designed for engagement, usability & business growth.", icon: Globe },
    { title: "Mobile App UI/UX Design", desc: "Smooth & user-friendly mobile app experiences optimized for modern users.", icon: TabletSmartphone },
    { title: "Dashboard UI Design", desc: "Clean, organized & interactive dashboard interfaces for SaaS & business platforms.", icon: LayoutTemplate },
    { title: "Landing Page UI Design", desc: "Conversion-focused landing page designs for Google Ads & Meta Ads campaigns.", icon: MousePointerClick },
    { title: "Ecommerce UI/UX Design", desc: "User-focused ecommerce experiences designed to improve online sales & customer trust.", icon: ShoppingCart },
    { title: "Wireframe & Prototype Design", desc: "Interactive wireframes & prototypes focused on user journey optimization.", icon: Code2 }
  ];

  const whyTrust = [
    "Modern & Premium Design Style",
    "Conversion-Focused UI Strategy",
    "Mobile-First Design Approach",
    "User Experience Optimization",
    "Interactive & Clean Layouts",
    "Fast & Responsive Interfaces",
    "Industry-Specific Design Solutions",
    "Business Growth Focused Approach"
  ];

  const process = [
    { step: 1, title: "Requirement Discussion", desc: "Understanding business goals & user expectations." },
    { step: 2, title: "Research & Planning", desc: "Analyzing competitors, audience behavior & user journey." },
    { step: 3, title: "Wireframe Creation", desc: "Building structured layout & navigation flow." },
    { step: 4, title: "UI Design", desc: "Creating visually modern & engaging interfaces." },
    { step: 5, title: "Testing & Optimization", desc: "Improving usability, responsiveness & user interaction." },
    { step: 6, title: "Final Delivery", desc: "Delivering optimized UI/UX assets ready for development." }
  ];

  const industries = [
    "SaaS Platforms", "Ecommerce Brands", "Healthcare Platforms", "Education Platforms", 
    "Real Estate Businesses", "Finance Applications", "Startup Products", "Enterprise Solutions", 
    "Travel Platforms", "Food Delivery Apps"
  ];

  const uiuxFaqs = [
    {
      question: "How much does UI/UX design cost?",
      answer: "UI/UX design pricing depends on project scope, number of screens, complexity & design requirements. Scriza offers flexible packages for startups, businesses & enterprises."
    },
    {
      question: "Do you design both websites & mobile apps?",
      answer: "Yes. We provide UI/UX design services for websites, mobile applications, dashboards, SaaS platforms & ecommerce solutions."
    },
    {
      question: "Will the UI/UX design be mobile responsive?",
      answer: "Absolutely. All our UI/UX designs are optimized for mobile, tablet & desktop experiences."
    },
    {
      question: "Do you provide wireframes & prototypes?",
      answer: "Yes. We create wireframes, user flows & interactive prototypes to improve user experience before development."
    },
    {
      question: "Can you redesign our existing UI/UX?",
      answer: "Yes. We specialize in redesigning outdated interfaces into modern, user-friendly & conversion-focused experiences."
    },
    {
      question: "Why choose Scriza for UI/UX design?",
      answer: "Scriza focuses on modern design strategy, user experience optimization & conversion-focused interfaces that help businesses improve engagement & growth."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <Header />

      <main className="flex-grow pb-12">
        {/* SECTION 1 - HERO SECTION */}
        <section className="bg-[#02154F] text-white py-20 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>

          <div className="container mx-auto px-4 relative z-10 max-w-6xl text-center">
            <div className="inline-flex items-center space-x-2 bg-[#FE344C]/20 text-[#FE344C] px-4 py-1.5 rounded-full mb-6 font-semibold text-sm border border-[#FE344C]/30 shadow-[0_0_15px_rgba(254,52,76,0.2)]">
              <Sparkles className="w-4 h-4 fill-current" />
              <span>Premium UI/UX Design Services</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              UI/UX Design Services That Improve <br className="hidden md:block" />
              <span className="text-[#FE344C]">User Experience & Increase Conversions</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              A great design is not just about visuals — it’s about creating smooth user experiences that help businesses engage users, build trust & increase conversions.
              <br className="hidden md:block" /><br className="hidden md:block" />
              At Scriza, we create modern, user-focused & conversion-driven UI/UX designs for websites, mobile apps & digital platforms.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free UI/UX Consultation</span>
                </button>
              </Link>
              <Link href="/#portfolio">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>View Design Portfolio</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center text-white font-bold"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Trusted By <Counter end={6438} />+ Businesses Across India</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Modern UI/UX Design</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> User-Centered Experience</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Mobile Responsive Layouts</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Conversion-Focused Design</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Interactive & Clean Interfaces</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Services</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - WHY UI/UX DESIGN MATTERS */}
        <section className="py-24 bg-[#010a26] relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FE344C]/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/30 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-bold text-sm uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4" />
                <span>Why UI/UX Design Matters</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                Poor User Experience <span className="text-[#FE344C]">Reduces Conversions</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
                Even a good product can lose customers if the design experience feels confusing, outdated or difficult to use.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              {/* Left Column - Benefits */}
              <div className="lg:col-span-5 flex flex-col justify-center h-full">
                <div className="relative mb-8 group">
                  <div className="absolute inset-0 bg-[#FE344C] rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&auto=format&fit=crop&q=80" 
                    alt="Design Impact" 
                    className="w-full h-[350px] object-cover rounded-3xl border border-white/10 relative z-10 transform transition-transform duration-700 group-hover:scale-[1.02] shadow-2xl"
                  />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">A professionally designed UI/UX helps businesses:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {designImpact.map((benefit, i) => (
                    <div key={i} className="flex items-center space-x-3 bg-white/5 p-3 rounded-lg border border-white/10">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0" />
                      <span className="text-sm font-semibold text-gray-200">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column - Problems List & CTA */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
                <h3 className="text-2xl font-bold text-white mb-4">COMMON DESIGN PROBLEMS</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {commonProblems.map((problem, i) => {
                    const PIcon = problem.icon;
                    return (
                      <div key={i} className="group flex items-center space-x-4 bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-[#FE344C] hover:border-[#FE344C] transition-all duration-300">
                        <div className="bg-white/10 p-2.5 rounded-lg text-[#FE344C] group-hover:text-white group-hover:bg-white/20 transition-colors shrink-0">
                          <PIcon className="w-6 h-6" strokeWidth={2} />
                        </div>
                        <span className="text-gray-300 group-hover:text-white font-medium text-lg leading-tight transition-colors">{problem.text}</span>
                      </div>
                    );
                  })}
                </div>
                <Link href="/request-callback">
                  <button className="bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-5 px-10 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.3)] transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-3 w-full sm:w-auto justify-center text-lg">
                    <Target className="w-6 h-6" />
                    <span>Request Free UI/UX Analysis</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 - OUR UI/UX DESIGN SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Professional UI/UX <span className="text-[#FE344C]">Design Solutions</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div key={index} className="group bg-gray-50 p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    <div className="relative z-10 w-20 h-20 shrink-0 rounded-full bg-white border border-gray-200 group-hover:bg-[#FE344C] group-hover:border-[#FE344C] transition-colors duration-500 flex items-center justify-center text-[#02154F] group-hover:text-white mb-6 shadow-sm group-hover:shadow-lg">
                      <Icon className="w-10 h-10" strokeWidth={1.5} />
                    </div>
                    <div className="relative z-10">
                      <h3 className="text-xl md:text-2xl font-bold text-[#02154F] mb-3 group-hover:text-[#FE344C] transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 font-light leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4 - WHY CHOOSE SCRIZA */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop&q=80" 
                  alt="Team Designing UI" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Why Choose Scriza For <span className="text-[#FE344C]">UI/UX Design?</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2 mb-10">
                  {whyTrust.map((item, i) => (
                    <div key={i} className="flex items-center space-x-2 bg-white py-3 px-4 rounded-lg border border-gray-100 shadow-sm">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0" />
                      <span className="text-sm font-semibold text-[#02154F]">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-[#02154F] p-6 rounded-2xl border-l-4 border-[#FE344C]">
                  <h4 className="text-white font-black text-xl mb-2">RESULT-FOCUSED DESIGN</h4>
                  <p className="text-gray-300">We design interfaces that not only look modern but also improve user engagement & business performance.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 - UI/UX DESIGN PACKAGES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Flexible UI/UX <span className="text-[#FE344C]">Design Packages</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {/* Basic Package */}
              <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                <h3 className="text-2xl font-black text-[#02154F] mb-2">Basic Package</h3>
                <div className="w-12 h-1 bg-[#FE344C] mb-6"></div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {[
                    "Modern UI Design", "Responsive Layout", "Essential Screens", 
                    "Clean User Interface", "Mobile Friendly Design"
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0 mt-0.5" />
                      <span className="text-gray-600 font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                  <p className="text-sm text-gray-500 font-bold uppercase mb-1">Best For:</p>
                  <p className="text-[#02154F] font-bold">Startups & small businesses</p>
                </div>
              </div>

              {/* Standard Package */}
              <div className="bg-[#02154F] rounded-3xl p-8 border border-[#02154F] shadow-2xl transform md:-translate-y-4 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FE344C] rounded-full blur-[60px] opacity-30 pointer-events-none"></div>
                <div className="inline-block bg-[#FE344C] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 w-max">Most Popular</div>
                <h3 className="text-2xl font-black text-white mb-2 relative z-10">Standard Package</h3>
                <div className="w-12 h-1 bg-[#FE344C] mb-6 relative z-10"></div>
                <ul className="space-y-4 mb-8 flex-grow relative z-10">
                  {[
                    "Premium UI/UX Design", "Interactive User Flow", "Wireframe & Prototyping", 
                    "Responsive Design System", "Conversion-Focused Layouts"
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0 mt-0.5" />
                      <span className="text-gray-200 font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-white/10 p-4 rounded-xl border border-white/20 relative z-10 backdrop-blur-sm">
                  <p className="text-sm text-gray-400 font-bold uppercase mb-1">Best For:</p>
                  <p className="text-white font-bold">Growing businesses & digital brands</p>
                </div>
              </div>

              {/* Premium Package */}
              <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                <h3 className="text-2xl font-black text-[#02154F] mb-2">Premium Package</h3>
                <div className="w-12 h-1 bg-[#FE344C] mb-6"></div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {[
                    "Advanced UI/UX Strategy", "Complete Design System", "High-End User Experience", 
                    "Custom Interactive Elements", "Full Brand Consistency", "Enterprise-Level Design Flow"
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0 mt-0.5" />
                      <span className="text-gray-600 font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                  <p className="text-sm text-gray-500 font-bold uppercase mb-1">Best For:</p>
                  <p className="text-[#02154F] font-bold">SaaS platforms, enterprises & premium brands</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Link href="/contact">
                <button className="bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-10 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 inline-flex items-center space-x-2 text-lg">
                  <Phone className="w-5 h-5" />
                  <span>Request Custom Pricing</span>
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 6 - OUR DESIGN PROCESS */}
        <section className="py-24 bg-[#FAFAFA] border-y border-gray-200 overflow-hidden relative">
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
                Our UI/UX <span className="text-[#FE344C]">Design Process</span>
              </h2>
            </div>

            <div className="relative max-w-5xl mx-auto">
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gray-200 transform md:-translate-x-1/2 rounded-full hidden md:block"></div>

              <div className="space-y-12">
                {process.map((p, i) => {
                  const isEven = i % 2 === 0;
                  return (
                    <div key={i} className={`relative flex flex-col md:flex-row items-start md:items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                      <div className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white border-4 border-[#02154F] rounded-full z-10 items-center justify-center font-black text-xl text-[#02154F] shadow-lg transition-colors group-hover:border-[#FE344C] group-hover:text-[#FE344C]">
                        0{p.step}
                      </div>

                      <div className={`w-full md:w-1/2 ${isEven ? 'md:pl-16' : 'md:pr-16'} group`}>
                        <div className="bg-white rounded-3xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(254,52,76,0.12)] border border-gray-100 hover:border-[#FE344C]/30 transition-all duration-300 relative overflow-hidden group-hover:-translate-y-2 flex flex-col">
                          <span className="absolute -bottom-4 -right-2 text-[100px] font-black text-gray-50 opacity-80 group-hover:text-[#FE344C]/5 transition-colors duration-500 z-0 pointer-events-none leading-none">
                            0{p.step}
                          </span>
                          <div className="relative z-10">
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

        {/* SECTION 7 - INDUSTRIES WE SERVE */}
        <section className="py-20 bg-[#02154F] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-12">
              UI/UX Solutions For <span className="text-[#FE344C]">Multiple Industries</span>
            </h2>

            <div className="flex flex-wrap justify-center gap-4">
              {industries.map((ind, i) => (
                <div key={i} className="bg-white/10 hover:bg-[#FE344C] border border-white/20 py-3 px-6 rounded-full text-base font-bold shadow-lg backdrop-blur-sm transition-all duration-300 cursor-default">
                  {ind}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8 - SEO CONTENT SECTION */}
        <section className="py-16 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-[#02154F] mb-6">UI/UX Design Company in India</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Scriza is a leading UI/UX design company in India offering modern, user-focused & conversion-driven design solutions for websites, mobile apps & digital platforms.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our team creates intuitive user experiences, responsive layouts & premium interfaces designed to improve engagement, usability & customer satisfaction.
            </p>
            <p className="text-gray-600 leading-relaxed font-semibold">
              From website UI design & mobile app UX to landing page design & SaaS dashboard interfaces, we help businesses create digital experiences that users love.
            </p>
          </div>
        </section>

        {/* SECTION 9 - INTERNAL SEO LINKS */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-[#02154F]">Explore Our Design Solutions</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 text-center">
              {[
                "Website UI Design", "Mobile App UI/UX Design", "Landing Page Design", "Dashboard UI Design", 
                "Wireframe Design", "Prototype Design", "Responsive UI Design", "Conversion-Focused UI Design", 
                "SaaS UI/UX Design", "Modern Web Interface Design", "User Experience Design", "Interactive UI Design", 
                "Ecommerce UI/UX Design", "Mobile Responsive Design", "Premium UI Design Services"
              ].map((link, i) => (
                <a key={i} href="#" className="hover:text-[#FE344C] font-medium">{link}</a>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FaqSection 
          customFaqs={uiuxFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common questions about our UI/UX design packages, processes, and delivery."
        />

        {/* SECTION 10 - FINAL CTA */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Create Better <span className="text-[#FE344C]">User Experiences?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-4 max-w-3xl mx-auto font-light leading-relaxed">
              Your design should not just look attractive — it should help users engage, trust & convert more effectively.
            </p>
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              At Scriza, we create modern UI/UX designs focused on usability, performance & business growth.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <MessageCircle className="w-5 h-5" />
                  <span>Talk To Our UI/UX Experts</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Phone className="w-5 h-5" />
                  <span>Request Callback</span>
                </button>
              </Link>
            </div>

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
