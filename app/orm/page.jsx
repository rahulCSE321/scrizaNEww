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
  Target,
  TrendingUp,
  Rocket,
  Check,
  Globe,
  LayoutTemplate,
  Lightbulb,
  MessageSquare,
  ShieldCheck,
  Star,
  ThumbsUp,
  Search,
  Users
} from "lucide-react";

export default function OrmPage() {
  const services = [
    {
      title: "Google Review Management",
      desc: "We help improve your brand ratings & manage customer feedback professionally.",
      icon: Star
    },
    {
      title: "Negative Review Handling",
      desc: "Strategic response management to reduce negative impact on your business image.",
      icon: MessageSquare
    },
    {
      title: "Search Engine Reputation Management",
      desc: "Push positive brand content higher on Google search results.",
      icon: Search
    },
    {
      title: "Social Media Reputation Monitoring",
      desc: "Track & manage brand mentions across social media platforms.",
      icon: Target
    },
    {
      title: "Brand Image Building",
      desc: "Create positive online presence through strategic content & digital branding.",
      icon: LayoutTemplate
    },
    {
      title: "Customer Trust Optimization",
      desc: "Improve credibility that helps increase inquiries, leads & conversions.",
      icon: ThumbsUp
    }
  ];

  const benefits = [
    "Experienced Reputation Experts",
    "Transparent Reputation Monitoring",
    "Fast Response Management",
    "SEO + ORM Combined Strategy",
    "PAN India Service Support"
  ];

  const process = [
    {
      step: 1,
      title: "Reputation Analysis",
      desc: "We analyze your online presence, reviews & search visibility."
    },
    {
      step: 2,
      title: "Strategy Planning",
      desc: "Custom ORM strategy according to your business goals."
    },
    {
      step: 3,
      title: "Reputation Improvement",
      desc: "Review management, content optimization & trust building."
    },
    {
      step: 4,
      title: "Continuous Monitoring",
      desc: "Regular monitoring to maintain positive online reputation."
    }
  ];

  const industries = [
    "Healthcare Clinics",
    "Real Estate Businesses",
    "Restaurants & Cafes",
    "Educational Institutes",
    "Startups & SMEs",
    "E-commerce Brands",
    "Corporate Companies",
    "Personal Brands & Influencers"
  ];

  const whyMatters = [
    "Improve Google Ratings",
    "Manage Negative Reviews",
    "Increase Customer Trust",
    "Build Positive Brand Presence",
    "Protect Brand Image Online"
  ];

  const results = [
    "Better Google Ratings",
    "Increased Customer Trust",
    "Higher Conversion Rates",
    "Improved Brand Credibility",
    "Strong Online Presence",
    "More Business Inquiries"
  ];

  const pageFaqs = [
    {
      question: "What is Online Reputation Management?",
      answer: "ORM helps businesses manage reviews, ratings, search results & overall online brand image."
    },
    {
      question: "Can ORM improve Google ratings?",
      answer: "Yes, proper ORM strategies help improve customer trust & online ratings over time."
    },
    {
      question: "Do you manage negative reviews?",
      answer: "Yes, we professionally manage and respond to negative feedback to reduce brand damage."
    },
    {
      question: "Is ORM important for local businesses?",
      answer: "Absolutely. Most customers check online reviews before contacting a business."
    },
    {
      question: "Do you provide ORM services across India?",
      answer: "Yes, Scriza provides online reputation management services PAN India."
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
              <ShieldCheck className="w-4 h-4 fill-current animate-pulse" />
              <span>Premium ORM Services</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Protect Your Brand Reputation & <br className="hidden md:block" />
              <span className="text-[#FE344C]">Build Customer Trust Online</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              At Scriza, we help businesses manage, improve & strengthen their online reputation across Google, social media, review platforms & search results. Build trust, attract more customers & grow your brand credibility across India.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free Reputation Audit</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Improve Brand Image</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <a href="https://wa.me/919116011899" target="_blank" rel="noopener noreferrer">
                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>Talk to ORM Expert</span>
                </button>
              </a>
            </div>

            {/* Trust Highlights Below CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><Star className="w-5 h-5 text-[#FE344C] mr-2" /> Google Reputation Management</div>
              <div className="flex items-center"><ThumbsUp className="w-5 h-5 text-[#FE344C] mr-2" /> Review & Rating Improvement</div>
              <div className="flex items-center"><ShieldCheck className="w-5 h-5 text-[#FE344C] mr-2" /> Negative Content Monitoring</div>
              <div className="flex items-center"><Users className="w-5 h-5 text-[#FE344C] mr-2" /> Social Media Reputation Control</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India ORM Services</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - WHY ONLINE REPUTATION MATTERS */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80" 
                  alt="Online Reputation" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Your Online Reputation Decides <span className="text-[#FE344C]">Customer Trust</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Before customers contact your business, they search online. Negative reviews, poor ratings or harmful content can reduce trust & affect sales.
                </p>
                <p className="text-gray-600 mb-6 text-lg">
                  Scriza helps businesses maintain a positive digital image by improving reviews, monitoring online mentions & building strong brand credibility across search engines and social platforms.
                </p>
                <p className="text-[#02154F] font-bold text-lg mb-6">WE HELP YOU:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {whyMatters.map((item, i) => (
                    <div key={i} className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">{item}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 - OUR ORM SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Complete Online Reputation Management <span className="text-[#FE344C]">Solutions</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div key={index} className="group bg-gray-50 p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    <div className="relative z-10 w-16 h-16 shrink-0 rounded-2xl bg-white border border-gray-200 group-hover:bg-[#FE344C] group-hover:border-[#FE344C] transition-colors duration-500 flex items-center justify-center text-[#02154F] group-hover:text-white mb-6 shadow-sm group-hover:shadow-lg">
                      <Icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    <div className="relative z-10">
                      <h3 className="text-xl font-bold text-[#02154F] mb-3 group-hover:text-[#FE344C] transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 text-sm font-light leading-relaxed">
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
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Why Businesses Trust Scriza For <span className="text-[#FE344C]">ORM Services</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#02154F] mb-2">{benefit}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5 - INDUSTRIES WE SERVE */}
        <section className="py-20 bg-[#02154F] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
              ORM Solutions For <span className="text-[#FE344C]">Every Industry</span>
            </h2>

            <div className="flex flex-wrap justify-center gap-4 mt-12">
              {industries.map((ind, i) => (
                <div key={i} className="bg-white/10 hover:bg-[#FE344C] border border-white/20 py-3 px-6 rounded-full text-base font-bold shadow-lg backdrop-blur-sm transition-all duration-300 cursor-default">
                  {ind}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6 - PROCESS SECTION */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Our Reputation Management <span className="text-[#FE344C]">Process</span>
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

        {/* SECTION 7 - RESULTS SECTION */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                What You Can Achieve With <span className="text-[#FE344C]">ORM</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((res, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center space-x-3">
                  <TrendingUp className="w-6 h-6 text-[#FE344C]" />
                  <span className="text-[#02154F] font-bold text-lg">{res}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8 - FAQ SECTION */}
        <FaqSection 
          customFaqs={pageFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about Online Reputation Management."
        />

        {/* SECTION 9 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Build A Positive Brand Image That <span className="text-[#FE344C]">Customers Trust</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Your reputation directly impacts your business growth. Let Scriza help you create a strong, trusted & professional online presence.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Grow Your Brand Reputation</span>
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
