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
  Award,
  LineChart,
  Layers
} from "lucide-react";

export default function GeoPage() {
  const services = [
    {
      title: "AI Visibility Optimization",
      desc: "Optimization strategies designed to improve brand visibility across AI-powered search platforms.",
      icon: Bot
    },
    {
      title: "Generative Search Content Structuring",
      desc: "Content optimization focused on helping AI systems understand & recommend your brand more effectively.",
      icon: LayoutTemplate
    },
    {
      title: "Semantic SEO Optimization",
      desc: "Advanced semantic optimization designed to improve contextual relevance & search understanding.",
      icon: BrainCircuit
    },
    {
      title: "Conversational Search Optimization",
      desc: "Human-focused content structuring optimized for conversational & question-based search behaviour.",
      icon: MessageSquare
    },
    {
      title: "Authority & Trust Signal Optimization",
      desc: "Digital authority building strategies focused on improving brand credibility across search ecosystems.",
      icon: Award
    },
    {
      title: "Entity & Brand Recognition Optimization",
      desc: "Optimization designed to strengthen your brand identity & digital entity recognition.",
      icon: Layers
    },
    {
      title: "AI-Friendly Website Architecture",
      desc: "Website structure optimization focused on improved indexing, understanding & content accessibility.",
      icon: Settings
    },
    {
      title: "GEO Performance Monitoring",
      desc: "Continuous optimization & monitoring designed to improve long-term discoverability.",
      icon: LineChart
    }
  ];

  const benefits = [
    "Future-Focused GEO Optimization",
    "SEO + AI Search Integration Strategy",
    "Human-Centered Content Structuring",
    "Premium Brand Positioning Approach",
    "Semantic & Conversational Search Optimization",
    "Long-Term Authority Building Strategy"
  ];

  const process = [
    {
      step: 1,
      title: "Brand & Visibility Analysis",
      desc: "We analyze your current digital presence, authority signals & search discoverability."
    },
    {
      step: 2,
      title: "GEO Strategy Planning",
      desc: "Our team creates structured optimization strategies focused on AI-driven & generative search systems."
    },
    {
      step: 3,
      title: "Content & Website Optimization",
      desc: "We optimize content, semantic structure, website hierarchy & trust signals for better AI understanding."
    },
    {
      step: 4,
      title: "Monitoring & Growth Optimization",
      desc: "Continuous optimization & monitoring help improve long-term discoverability & authority."
    }
  ];

  const industries = [
    "Luxury Brands",
    "Entrepreneurs & Personal Brands",
    "Real Estate Businesses",
    "Healthcare & Wellness Brands",
    "Educational Platforms",
    "E-commerce Businesses",
    "Corporate Companies",
    "High-End Service Providers",
    "Startups & Digital-First Brands",
    "Technology Businesses"
  ];

  const whyGeoMatters = [
    "Better future discoverability",
    "Stronger digital authority",
    "Increased trust perception",
    "Improved AI visibility",
    "Long-term organic positioning",
    "Higher competitive advantage"
  ];

  const geoHighlights = [
    "AI-Friendly Content Structure",
    "Semantic Keyword Optimization",
    "Conversational Search Optimization",
    "Human-Focused Content Experience",
    "Proper Heading Hierarchy",
    "Conversion-Focused User Flow"
  ];

  const geoFaqs = [
    {
      question: "What is Generative Engine Optimization?",
      answer: "Generative Engine Optimization (GEO) is the process of optimizing your digital presence for AI-powered search systems & generative search engines."
    },
    {
      question: "How is GEO different from SEO?",
      answer: "SEO focuses on traditional search rankings, while GEO focuses on helping brands become more discoverable within AI-generated answers & intelligent search systems."
    },
    {
      question: "Why is GEO important for modern businesses?",
      answer: "As AI-driven search experiences grow rapidly, businesses need future-ready optimization strategies to stay visible & competitive."
    },
    {
      question: "Can GEO improve brand authority?",
      answer: "Yes. GEO helps businesses strengthen authority, improve trust perception & increase discoverability within modern AI ecosystems."
    },
    {
      question: "Do you provide SEO + GEO strategies together?",
      answer: "Absolutely. At Scriza, we combine SEO, semantic optimization & GEO strategies for stronger long-term digital growth."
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
              <span>Premium Generative Engine Optimization</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Generative Engine Optimization That Helps Your Brand Stay <br className="hidden md:block" />
              <span className="text-[#FE344C]">Visible In The AI-Powered Future Of Search</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              The internet is changing faster than ever. Customers are no longer relying only on traditional search engines to discover businesses. Today, AI-powered platforms, generative search engines & intelligent recommendation systems are influencing how people find information, compare brands & make buying decisions. The businesses that appear consistently in AI-generated recommendations will become the most trusted brands of the future.
              <br className="hidden md:block" /><br className="hidden md:block" />
              At Scriza, we help businesses prepare for this shift through strategic Generative Engine Optimization (GEO) solutions designed to improve visibility across AI-driven search experiences. Our GEO strategies focus on helping brands build authority, improve discoverability & strengthen digital positioning within modern generative search ecosystems. For entrepreneurs, luxury brands & growth-focused businesses, this is not just another marketing service. It is future-ready digital positioning.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free GEO Consultation</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Request AI Visibility Audit</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Highlights Below CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><Bot className="w-5 h-5 text-[#FE344C] mr-2" /> AI Search Visibility Experts</div>
              <div className="flex items-center"><TrendingUp className="w-5 h-5 text-[#FE344C] mr-2" /> Future-Focused Growth Strategy</div>
              <div className="flex items-center"><Rocket className="w-5 h-5 text-[#FE344C] mr-2" /> GEO + SEO Integrated Optimization</div>
              <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> Premium Digital Positioning</div>
              <div className="flex items-center"><Award className="w-5 h-5 text-[#FE344C] mr-2" /> Authority & Trust Building Approach</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Service</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - WHAT IS GENERATIVE ENGINE OPTIMIZATION? */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                  <BrainCircuit className="w-4 h-4 fill-current" />
                  <span>The Future of Discoverability</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  GEO Is The Future Of <span className="text-[#FE344C]">Digital Discoverability</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Generative Engine Optimization (GEO) is the process of optimizing your brand, content & digital presence for AI-powered search systems and generative engines.
                </p>
                <p className="text-gray-600 mb-6 text-lg">
                  Unlike traditional search engines that display lists of websites, generative engines provide intelligent answers, recommendations & summaries directly to users. These systems analyze content quality, brand authority, semantic relevance, user trust signals, website structure, and contextual information.
                </p>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <p className="text-[#02154F] font-bold text-lg">
                    Businesses that optimize early for generative search ecosystems gain a major competitive advantage. At Scriza, our GEO strategies help businesses improve their chances of being discovered, referenced & recommended within modern AI-driven search experiences.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=80" 
                  alt="Generative Engine Optimization" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 - OUR GENERATIVE ENGINE OPTIMIZATION SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Strategic GEO Solutions Designed For <span className="text-[#FE344C]">Modern Businesses & Premium Brands</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              We combine SEO, semantic optimization, authority building & AI-focused content structuring to help businesses improve discoverability within generative search ecosystems.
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

        {/* SECTION 4 - WHY PREMIUM BRANDS & ENTREPRENEURS CHOOSE SCRIZA */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative order-last lg:order-first">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80" 
                  alt="GEO Authority" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div className="order-first lg:order-last">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Because The Future Of Search Belongs To <span className="text-[#FE344C]">Brands With Authority</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Luxury businesses, entrepreneurs & modern brands do not want outdated digital strategies. They want future-ready positioning. They want their business to appear credible, trusted & authoritative in the evolving AI-driven digital ecosystem.
                </p>
                <p className="text-gray-600 mb-8 text-lg">
                  At Scriza, we help businesses create digital presence that feels modern, intelligent & premium. We focus on building digital growth strategies that are not only optimized for search engines but also for the next generation of intelligent discovery systems.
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

        {/* SECTION 5 - HOW OUR GEO PROCESS WORKS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <Target className="w-4 h-4 fill-current" />
                <span>Our GEO Process</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Strategic Optimization Designed For <span className="text-[#FE344C]">The Future Of Search</span>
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

        {/* SECTION 6 - WHY GEO MATTERS FOR MODERN BUSINESSES */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Businesses That Adapt Early Will Lead <span className="text-[#FE344C]">The Future Of Digital Visibility</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Search behaviour is evolving rapidly. Users increasingly depend on AI-generated answers, recommendations & summaries instead of traditional search browsing.
                </p>
                <p className="text-[#02154F] font-bold text-lg mb-6">Businesses that invest in Generative Engine Optimization today gain:</p>
                <ul className="space-y-4 mb-8">
                  {whyGeoMatters.map((item, i) => (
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
                    GEO is not replacing SEO. It is expanding digital visibility into the next generation of intelligent search experiences. Businesses that prepare early will lead tomorrow’s search ecosystem.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-[#FE344C] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80" 
                  alt="GEO Importance" 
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
              GEO Solutions For Modern Businesses <span className="text-[#FE344C]">& Growth-Focused Brands</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              Our Generative Engine Optimization strategies are designed for businesses that want stronger authority, premium digital positioning & future-ready discoverability.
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

        {/* SECTION 8 - SEO & GEO FRIENDLY WEBSITE STRUCTURE */}
        <section className="py-20 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                SEO & GEO Optimized Content Designed For <span className="text-[#FE344C]">Visibility, Authority & Conversion</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
                This page is strategically structured using modern SEO, semantic optimization & Generative Engine Optimization principles. The content is designed to improve discoverability across both traditional search engines & AI-driven generative search systems while creating stronger emotional connection, trust & conversion opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {geoHighlights.map((hl, i) => (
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
          customFaqs={geoFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about Generative Engine Optimization and AI search discoverability."
        />

        {/* SECTION 10 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Position Your Brand For The <span className="text-[#FE344C]">Future Of AI-Powered Search?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Build stronger authority, improve AI discoverability & future-proof your digital presence with strategic Generative Engine Optimization solutions from Scriza.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your GEO Growth Strategy</span>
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
