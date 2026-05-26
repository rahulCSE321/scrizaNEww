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
  Search,
  Check,
  Globe,
  LayoutTemplate,
  Settings,
  Bot,
  MessageSquare,
  Mic,
  BrainCircuit,
  Sparkles,
  Award
} from "lucide-react";

export default function AeoPage() {
  const services = [
    {
      title: "AI Search Visibility Optimization",
      desc: "Optimization strategies designed to improve your brand visibility across AI-powered search experiences.",
      icon: Bot
    },
    {
      title: "Featured Snippet Optimization",
      desc: "Content structuring focused on increasing chances of appearing in featured answers & search highlights.",
      icon: LayoutTemplate
    },
    {
      title: "Conversational Content Strategy",
      desc: "Human-focused content optimized for natural language search queries & AI interpretation.",
      icon: MessageSquare
    },
    {
      title: "Voice Search Optimization",
      desc: "Optimization techniques designed for voice-based search behaviour & conversational discovery.",
      icon: Mic
    },
    {
      title: "Authority Building Strategy",
      desc: "Digital authority optimization focused on trust, credibility & premium brand positioning.",
      icon: Award
    },
    {
      title: "Semantic SEO Optimization",
      desc: "Advanced keyword & topic structuring designed to improve contextual search relevance.",
      icon: BrainCircuit
    },
    {
      title: "Knowledge Panel & Brand Entity Optimization",
      desc: "Optimization strategies focused on improving brand recognition & digital identity across search ecosystems.",
      icon: Target
    },
    {
      title: "AI-Friendly Website Structure",
      desc: "Website architecture & content hierarchy optimized for modern search engine understanding.",
      icon: Settings
    }
  ];

  const benefits = [
    "AI & Future Search Focused Optimization",
    "Premium Brand Positioning Strategy",
    "Human-Centered Content Structuring",
    "Authority & Trust Building Approach",
    "SEO + AEO Integrated Growth Strategy",
    "Long-Term Organic Visibility Solutions"
  ];

  const process = [
    {
      step: 1,
      title: "Brand & Search Presence Analysis",
      desc: "We analyze your digital visibility, search presence, authority signals & business positioning."
    },
    {
      step: 2,
      title: "AI Search & Content Strategy Planning",
      desc: "Our team creates structured content & optimization strategies focused on conversational & AI-driven search behaviour."
    },
    {
      step: 3,
      title: "Website & Authority Optimization",
      desc: "We optimize website structure, content hierarchy, semantic signals & authority-building elements."
    },
    {
      step: 4,
      title: "Visibility Monitoring & Growth Optimization",
      desc: "Performance is monitored continuously to improve discoverability, trust signals & long-term visibility."
    }
  ];

  const industries = [
    "Luxury Brands",
    "Entrepreneurs & Personal Brands",
    "Real Estate Businesses",
    "Healthcare & Wellness Brands",
    "Educational Platforms",
    "Corporate Businesses",
    "High-End Service Providers",
    "E-commerce Brands",
    "Startups & Growth-Focused Companies",
    "Digital-First Businesses"
  ];

  const whyAeoMatters = [
    "Stronger digital authority",
    "Better organic discoverability",
    "Higher trust perception",
    "More premium brand positioning",
    "Increased customer attention",
    "Long-term competitive advantage"
  ];

  const aeoHighlights = [
    "AI Search Friendly Content Structure",
    "Conversational Search Optimization",
    "Semantic Keyword Placement",
    "Proper Heading Hierarchy",
    "Human-Focused Content Experience",
    "Conversion-Focused User Flow"
  ];

  const aeoFaqs = [
    {
      question: "What is Answer Engine Optimization?",
      answer: "Answer Engine Optimization (AEO) is the process of optimizing your digital presence so your business can appear in AI-generated answers, voice searches & modern search experiences."
    },
    {
      question: "How is AEO different from traditional SEO?",
      answer: "SEO focuses on search engine rankings, while AEO focuses on helping your business become the trusted answer users receive through AI & conversational search platforms."
    },
    {
      question: "Why is AEO important for modern businesses?",
      answer: "Search behaviour is changing rapidly. More users now depend on AI-driven search experiences, making Answer Engine Optimization important for long-term visibility."
    },
    {
      question: "Can AEO improve brand authority?",
      answer: "Yes. Strong Answer Engine Optimization helps businesses improve digital trust, authority perception & premium positioning."
    },
    {
      question: "Do you provide both SEO & AEO services?",
      answer: "Absolutely. At Scriza, we combine SEO & AEO strategies for stronger long-term digital growth."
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
              <span>Premium Answer Engine Optimization</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Answer Engine Optimization That Helps Your Brand <br className="hidden md:block" />
              <span className="text-[#FE344C]">Become The Trusted Answer Online</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              Search is changing. People are no longer only searching on Google. Today, customers ask questions directly to AI platforms, voice assistants & answer engines before making business decisions. The brands that appear as the trusted answer are the brands that earn attention, trust & customers.
              <br className="hidden md:block" /><br className="hidden md:block" />
              At Scriza, we help businesses optimize their digital presence for the future of search through strategic Answer Engine Optimization (AEO). Our AEO strategies are designed to help your business appear in AI-generated answers, voice searches, featured snippets & intelligent search experiences across modern platforms. For luxury brands, entrepreneurs & growth-focused businesses, visibility alone is not enough. You need authority. You need trust. You need digital positioning that makes your brand feel premium, credible & impossible to ignore. That is exactly where Scriza helps businesses lead.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free AEO Strategy Consultation</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Request AI Search Audit</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Highlights Below CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><Bot className="w-5 h-5 text-[#FE344C] mr-2" /> AI Search Optimization Experts</div>
              <div className="flex items-center"><TrendingUp className="w-5 h-5 text-[#FE344C] mr-2" /> Future-Focused Organic Visibility</div>
              <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> Authority & Brand Positioning Strategy</div>
              <div className="flex items-center"><Rocket className="w-5 h-5 text-[#FE344C] mr-2" /> SEO + AEO Integrated Approach</div>
              <div className="flex items-center"><Award className="w-5 h-5 text-[#FE344C] mr-2" /> Premium Digital Growth Solutions</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Service</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - WHAT IS ANSWER ENGINE OPTIMIZATION? */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                  <BrainCircuit className="w-4 h-4 fill-current" />
                  <span>The Future of Search</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  The Future Of Search Is About Answers, <span className="text-[#FE344C]">Not Just Rankings</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Traditional SEO helps businesses rank on search engines. Answer Engine Optimization helps businesses <span className="font-bold text-[#02154F]">become the answer</span>.
                </p>
                <p className="text-gray-600 mb-6 text-lg">
                  Modern users now search differently. They ask questions directly through AI platforms, voice assistants, chat-based search tools, smart search engines, featured snippet systems, and conversational search experiences.
                </p>
                <p className="text-gray-600 text-lg mb-8">
                  Instead of scrolling through multiple websites, users now expect instant, trusted answers. AEO helps your business structure content, authority & digital signals in a way that increases the chances of your brand being selected as the recommended answer.
                </p>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <p className="text-[#02154F] font-bold text-lg">
                    For modern businesses, this is not just marketing. It is digital positioning.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80" 
                  alt="Answer Engine Optimization" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 - OUR ANSWER ENGINE OPTIMIZATION SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Strategic AEO Solutions Designed For <span className="text-[#FE344C]">Modern Brands & Entrepreneurs</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              At Scriza, we combine advanced SEO strategies, content structuring, authority optimization & AI-focused search techniques to help businesses build stronger discoverability in the evolving search ecosystem.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-12">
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

        {/* SECTION 4 - WHY ENTREPRENEURS & PREMIUM BRANDS CHOOSE SCRIZA */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative order-last lg:order-first">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop&q=80" 
                  alt="AEO Positioning" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div className="order-first lg:order-last">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Because Modern Visibility Is About <span className="text-[#FE344C]">Trust, Authority & Positioning</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Luxury clients, entrepreneurs & premium brands do not want average digital marketing. They want strategic visibility. They want their business to look authoritative. They want customers to trust their brand instantly. They want digital positioning that reflects the quality of their business.
                </p>
                <p className="text-gray-600 mb-8 text-lg">
                  At Scriza, we do not simply optimize websites. We help businesses build a stronger digital presence designed for the future of intelligent search. Our Answer Engine Optimization strategies are created for businesses that want premium online positioning, higher authority perception, better discoverability, long-term organic visibility, stronger customer trust & competitive digital advantage.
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

        {/* SECTION 5 - HOW OUR AEO PROCESS WORKS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <Target className="w-4 h-4 fill-current" />
                <span>Our AEO Process</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Strategic Optimization Designed For <span className="text-[#FE344C]">Long-Term Digital Authority</span>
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

        {/* SECTION 6 - WHY AEO MATTERS FOR THE FUTURE OF BUSINESS */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Businesses That Become The Trusted Answer <span className="text-[#FE344C]">Will Lead The Future</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Search behaviour is evolving rapidly. Customers are increasingly depending on AI-driven answers instead of traditional search browsing.
                </p>
                <p className="text-[#02154F] font-bold text-lg mb-6">Businesses that adapt early will gain:</p>
                <ul className="space-y-4 mb-8">
                  {whyAeoMatters.map((item, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0">
                        <Check className="w-5 h-5" />
                      </div>
                      <span className="text-gray-700 font-medium text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <p className="text-gray-600 text-lg">
                    AEO is not replacing SEO. It is the next evolution of search visibility. Businesses that invest in Answer Engine Optimization today are preparing for the future of digital growth.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-[#FE344C] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop&q=80" 
                  alt="Future of Search" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 - INDUSTRIES WE SERVE */}
        <section className="py-20 bg-[#02154F] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
              AEO Solutions For Growth-Focused Businesses <span className="text-[#FE344C]">& Modern Brands</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              Our Answer Engine Optimization strategies are ideal for businesses that want premium digital positioning & long-term organic authority.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {industries.map((ind, i) => (
                <div key={i} className="bg-white/10 hover:bg-[#FE344C] border border-white/20 py-3 px-6 rounded-full text-base font-bold shadow-lg backdrop-blur-sm transition-all duration-300 cursor-default">
                  {ind}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8 - SEO FRIENDLY WEBSITE STRUCTURE */}
        <section className="py-20 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                SEO & AEO Optimized Website Content Designed For <span className="text-[#FE344C]">Better Visibility & Conversion</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
                This page is strategically structured using modern SEO & Answer Engine Optimization principles. The content is designed to improve discoverability across both traditional search engines & AI-driven search systems while creating stronger emotional connection, authority & conversion opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aeoHighlights.map((hl, i) => (
                <div key={i} className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex items-start space-x-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#02154F] mb-1">{hl}</h3>
                    <p className="text-gray-500 text-sm font-light">Built following optimal accessibility and marketing frameworks.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9 - FAQ SECTION */}
        <FaqSection 
          customFaqs={aeoFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about our Answer Engine Optimization strategies and digital discoverability."
        />

        {/* SECTION 10 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Position Your Brand As <span className="text-[#FE344C]">The Trusted Answer Online?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Build stronger authority, improve discoverability & prepare your business for the future of intelligent search with strategic Answer Engine Optimization solutions from Scriza.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your AEO Growth Strategy</span>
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
