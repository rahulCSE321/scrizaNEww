"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Phone,
  Sparkles,
  Rocket,
  Video,
  Clapperboard,
  Smartphone,
  Users,
  Package,
  Camera,
  Wand2,
  PlayCircle
} from "lucide-react";

export default function VideoProductionServicePage() {
  const services = [
    { title: "Promotional Videos", desc: "Showcase your products, services & brand story with engaging promotional content.", icon: PlayCircle },
    { title: "Social Media Reels", desc: "Short-form reels optimized for Instagram, Facebook, YouTube Shorts & ads.", icon: Smartphone },
    { title: "Corporate Videos", desc: "Professional business videos for presentations, company profiles & branding.", icon: Users },
    { title: "Product Videos", desc: "Highlight product features with visually attractive demonstration videos.", icon: Package },
    { title: "Event Coverage", desc: "Capture corporate events, launches, seminars & special occasions professionally.", icon: Camera },
    { title: "Motion Graphics & Animation", desc: "Creative animations & motion graphics that make your content stand out.", icon: Wand2 }
  ];

  const benefits = [
    "Professional Cinematic Quality",
    "Creative Script & Concept Support",
    "Mobile & Social Media Optimized",
    "Fast Editing & Delivery",
    "Experienced Creative Team",
    "Affordable Production Packages"
  ];

  const process = [
    { step: 1, title: "Strategy & Planning", desc: "We understand your goals, audience & content requirements." },
    { step: 2, title: "Script & Concept", desc: "Our creative team prepares engaging concepts & storytelling ideas." },
    { step: 3, title: "Production & Shooting", desc: "Professional filming with high-quality equipment & creative direction." },
    { step: 4, title: "Editing & Delivery", desc: "We edit, optimize & deliver ready-to-publish videos." }
  ];

  const industries = [
    "Real Estate", "Education", "Restaurants & Cafes", "Healthcare", "E-commerce", 
    "Startups & SMEs", "Corporate Businesses", "Fashion & Lifestyle", "Political Campaigns", "Digital Brands"
  ];

  const videoFaqs = [
    {
      question: "How long does video production take?",
      answer: "Project timelines depend on the type & complexity of the video. Most projects are completed within a few days."
    },
    {
      question: "Do you create reels for social media?",
      answer: "Yes, we create engaging reels & short videos optimized for Instagram, Facebook & YouTube Shorts."
    },
    {
      question: "Can you help with scripting?",
      answer: "Absolutely. Our team can assist with concepts, scripting & creative direction."
    },
    {
      question: "Do you provide PAN India services?",
      answer: "Yes, we provide video production & editing services across India."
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
              <Clapperboard className="w-4 h-4 fill-current" />
              <span>Premium Video Production Services</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              We Create Videos That Capture Attention, <br className="hidden md:block" />
              <span className="text-[#FE344C]">Build Trust & Drive Results</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              At Scriza, we produce high-quality, engaging & conversion-focused videos that help brands connect with audiences, increase visibility & grow faster online.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free Video Consultation</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Highlights */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Professional Video Production</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Reels & Social Media Videos</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Brand Promotion Videos</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Cinematic Editing</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Fast Delivery</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Service</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - OUR VIDEO PRODUCTION SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Complete Video Solutions For <span className="text-[#FE344C]">Modern Businesses</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              From concept to final delivery, we create powerful videos designed to boost engagement, generate leads & strengthen your brand identity.
            </p>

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

        {/* SECTION 3 - WHY BUSINESSES CHOOSE SCRIZA */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&auto=format&fit=crop&q=80" 
                  alt="Video Editing & Production" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Creative Videos <span className="text-[#FE344C]">Backed By Strategy</span>
                </h2>
                <p className="text-gray-600 mb-8 text-lg">
                  We focus on storytelling, branding & audience engagement to create videos that not only look great but also deliver real business impact.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2 mb-10">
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

        {/* SECTION 4 - OUR PROCESS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <Video className="w-4 h-4" />
                <span>Our Workflow</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Simple, Fast & Professional <span className="text-[#FE344C]">Workflow</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((p, i) => (
                <div key={i} className="bg-gray-50 rounded-3xl p-8 border border-gray-100 relative overflow-hidden group hover:-translate-y-2 transition-all duration-300 hover:shadow-xl">
                  <div className="text-6xl font-black text-[#02154F]/5 absolute -top-4 -right-2 group-hover:text-[#FE344C]/10 transition-colors">
                    0{p.step}
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-[#02154F] text-white flex items-center justify-center font-black text-xl mb-6 shadow-md group-hover:bg-[#FE344C] transition-colors relative z-10">
                    {p.step}
                  </div>
                  <h3 className="text-xl font-bold text-[#02154F] mb-3 group-hover:text-[#FE344C] transition-colors relative z-10">{p.title}</h3>
                  <p className="text-gray-600 font-light relative z-10">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5 - INDUSTRIES WE SERVE */}
        <section className="py-20 bg-[#02154F] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-12">
              Video Production Solutions For <span className="text-[#FE344C]">Every Industry</span>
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

        {/* SECTION 6 - VIDEO PRODUCTION PACKAGES */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Flexible Video Production Packages <span className="text-[#FE344C]">For Every Business</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
                Choose the perfect package according to your branding & marketing goals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* Basic Package */}
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                <h3 className="text-2xl font-black text-[#02154F] mb-2">Basic Video Package</h3>
                <div className="w-12 h-1 bg-[#FE344C] mb-6"></div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {["Short Promotional Video", "Basic Editing", "Background Music", "HD Delivery"].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0 mt-0.5" />
                      <span className="text-gray-600 font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Standard Package */}
              <div className="bg-[#02154F] rounded-3xl p-8 border border-[#02154F] shadow-2xl transform md:-translate-y-4 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FE344C] rounded-full blur-[60px] opacity-30 pointer-events-none"></div>
                <div className="inline-block bg-[#FE344C] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 w-max">Most Popular</div>
                <h3 className="text-2xl font-black text-white mb-2 relative z-10">Standard Video Package</h3>
                <div className="w-12 h-1 bg-[#FE344C] mb-6 relative z-10"></div>
                <ul className="space-y-4 mb-8 flex-grow relative z-10">
                  {["Professional Shoot", "Advanced Editing", "Motion Graphics", "Social Media Optimized"].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0 mt-0.5" />
                      <span className="text-gray-200 font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Premium Package */}
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                <h3 className="text-2xl font-black text-[#02154F] mb-2">Premium Video Package</h3>
                <div className="w-12 h-1 bg-[#FE344C] mb-6"></div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {["Cinematic Video Production", "Drone Shots (Optional)", "Creative Direction", "Multi-Platform Delivery", "Priority Support"].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0 mt-0.5" />
                      <span className="text-gray-600 font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 - FAQ Section */}
        <FaqSection 
          customFaqs={videoFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common questions about our video production timelines and processes."
        />

        {/* SECTION 8 - FINAL CTA */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Grow Your Brand With <span className="text-[#FE344C]">Professional Videos?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Create impactful videos that attract attention, build trust & increase conversions.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your Project</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Phone className="w-5 h-5" />
                  <span>Book Free Consultation</span>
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
