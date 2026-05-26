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
  Palette,
  Smartphone,
  Zap,
  Briefcase,
  MapPin,
  Image,
  Megaphone,
  Calendar,
  Play,
  Layers,
  Award,
  Check
} from "lucide-react";

export default function SocialMediaCreativesPage() {
  const services = [
    { 
      title: "Instagram Post Designs", 
      desc: "Professional & modern posts designed for engagement & branding.", 
      icon: Image 
    },
    { 
      title: "Promotional Creatives", 
      desc: "Creative promotional banners for offers, launches & marketing campaigns.", 
      icon: Megaphone 
    },
    { 
      title: "Festival & Event Designs", 
      desc: "Custom festive creatives & event-based social media posts.", 
      icon: Calendar 
    },
    { 
      title: "Story & Reel Covers", 
      desc: "Eye-catching story designs & reel thumbnails optimized for social media.", 
      icon: Play 
    },
    { 
      title: "Carousel Designs", 
      desc: "Informative & engaging carousel creatives for better audience interaction.", 
      icon: Layers 
    },
    { 
      title: "Branding Creatives", 
      desc: "Consistent branded designs that strengthen your online identity.", 
      icon: Award 
    }
  ];

  const benefits = [
    "Professional & Modern Designs",
    "Brand-Focused Creative Strategy",
    "Social Media Platform Optimization",
    "Fast Turnaround Time",
    "High Engagement Visuals",
    "Affordable Creative Packages"
  ];

  const process = [
    { 
      step: 1, 
      title: "Brand Understanding", 
      desc: "We understand your business, audience & branding requirements." 
    },
    { 
      step: 2, 
      title: "Creative Planning", 
      desc: "Our team prepares creative concepts & visual directions." 
    },
    { 
      step: 3, 
      title: "Design Creation", 
      desc: "Professional social media creatives are designed according to your brand style." 
    },
    { 
      step: 4, 
      title: "Delivery & Support", 
      desc: "Final creatives are delivered in ready-to-post formats." 
    }
  ];

  const industries = [
    "Real Estate", 
    "Restaurants & Cafes", 
    "Education", 
    "Healthcare", 
    "Fashion & Lifestyle", 
    "Startups & SMEs", 
    "Political Campaigns", 
    "E-commerce Brands", 
    "Corporate Businesses", 
    "Digital Agencies"
  ];

  const creativeFaqs = [
    {
      question: "Which platforms do you design for?",
      answer: "We create creatives for Instagram, Facebook, LinkedIn, YouTube & other major social media platforms."
    },
    {
      question: "Can you create festival & promotional creatives?",
      answer: "Yes, we design festive posts, promotional banners & campaign creatives."
    },
    {
      question: "Do you provide editable files?",
      answer: "Yes, editable source files can be provided on request."
    },
    {
      question: "Are the designs mobile optimized?",
      answer: "Absolutely. All creatives are optimized for mobile & social media viewing."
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
              <Sparkles className="w-4 h-4 fill-current animate-pulse" />
              <span>Premium Social Media Creatives</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Creative Social Media Designs That <br className="hidden md:block" />
              <span className="text-[#FE344C]">Build Brand Identity & Increase Engagement</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              At Scriza, we create modern, eye-catching & conversion-focused social media creatives that help businesses attract attention, build trust & grow faster online.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free Design Consultation</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Discuss Your Brand</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Highlights below CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><Palette className="w-5 h-5 text-[#FE344C] mr-2" /> Professional Creative Designs</div>
              <div className="flex items-center"><Smartphone className="w-5 h-5 text-[#FE344C] mr-2" /> Social Media Optimized</div>
              <div className="flex items-center"><Rocket className="w-5 h-5 text-[#FE344C] mr-2" /> Engagement Focused Content</div>
              <div className="flex items-center"><Zap className="w-5 h-5 text-[#FE344C] mr-2" /> Fast Delivery</div>
              <div className="flex items-center"><Briefcase className="w-5 h-5 text-[#FE344C] mr-2" /> Creative Branding Support</div>
              <div className="flex items-center"><MapPin className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Service</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - OUR SOCIAL MEDIA CREATIVE SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Creative Designs For <span className="text-[#FE344C]">Every Platform</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              We design impactful social media creatives that help businesses increase visibility, improve engagement & strengthen brand presence.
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
                  src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&auto=format&fit=crop&q=80" 
                  alt="Social Media Creative Designs" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Social Media Designs That <span className="text-[#FE344C]">Deliver Real Results</span>
                </h2>
                <p className="text-gray-600 mb-8 text-lg">
                  Our creatives are designed with branding, marketing & audience engagement in mind to help your business stand out online.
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

        {/* SECTION 4 - OUR CREATIVE PROCESS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <Palette className="w-4 h-4" />
                <span>Our Process</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Simple, Fast & Creative <span className="text-[#FE344C]">Workflow</span>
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
              Social Media Creative Solutions For <span className="text-[#FE344C]">Every Industry</span>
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

        {/* SECTION 6 - SOCIAL MEDIA CREATIVE PACKAGES */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Affordable Creative Packages <span className="text-[#FE344C]">For Every Business</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
                Choose the right package according to your branding & marketing goals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* Basic Package */}
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                <h3 className="text-2xl font-black text-[#02154F] mb-2">Basic Creative Package</h3>
                <div className="w-12 h-1 bg-[#FE344C] mb-6"></div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {[
                    "Social Media Post Designs",
                    "Basic Branding",
                    "HD Ready Files",
                    "Fast Delivery"
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-[#FE344C] shrink-0 mt-0.5" />
                      <span className="text-gray-600 font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Standard Package */}
              <div className="bg-[#02154F] rounded-3xl p-8 border border-[#02154F] shadow-2xl transform md:-translate-y-4 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FE344C] rounded-full blur-[60px] opacity-30 pointer-events-none"></div>
                <div className="inline-block bg-[#FE344C] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 w-max">Most Popular</div>
                <h3 className="text-2xl font-black text-white mb-2 relative z-10">Standard Creative Package</h3>
                <div className="w-12 h-1 bg-[#FE344C] mb-6 relative z-10"></div>
                <ul className="space-y-4 mb-8 flex-grow relative z-10">
                  {[
                    "Professional Creative Designs",
                    "Story & Reel Covers",
                    "Carousel Designs",
                    "Brand Consistency"
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-[#FE344C] shrink-0 mt-0.5" />
                      <span className="text-gray-200 font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Premium Package */}
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                <h3 className="text-2xl font-black text-[#02154F] mb-2">Premium Creative Package</h3>
                <div className="w-12 h-1 bg-[#FE344C] mb-6"></div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {[
                    "Advanced Creative Strategy",
                    "Custom Branding Designs",
                    "Priority Delivery",
                    "Dedicated Creative Support"
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-[#FE344C] shrink-0 mt-0.5" />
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
          customFaqs={creativeFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common questions about our social media creative design services, platforms, and deliverables."
        />

        {/* SECTION 8 - FINAL CTA */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Build A Strong <span className="text-[#FE344C]">Social Media Presence?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Get professional social media creatives that increase engagement & strengthen your brand identity.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your Creative Project</span>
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
