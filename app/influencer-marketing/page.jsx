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
  BarChart3,
  MonitorPlay,
  Presentation,
  LineChart,
  RefreshCcw,
  Zap,
  ShoppingCart,
  Users,
  Lightbulb,
  MousePointerClick,
  Handshake,
  Instagram,
  Youtube,
  Video,
  ShoppingBag,
  Eye
} from "lucide-react";

export default function InfluencerMarketingPage() {
  const services = [
    {
      title: "Instagram Influencer Marketing",
      desc: "Boost engagement & brand visibility through powerful Instagram collaborations.",
      icon: Instagram
    },
    {
      title: "YouTube Influencer Campaigns",
      desc: "Build trust & audience attention with video-based creator promotions.",
      icon: Youtube
    },
    {
      title: "Product Promotion Campaigns",
      desc: "Promote your products through authentic influencer storytelling.",
      icon: ShoppingBag
    },
    {
      title: "Brand Awareness Campaigns",
      desc: "Increase online visibility & strengthen customer trust.",
      icon: Eye
    },
    {
      title: "Reel & Short Video Promotions",
      desc: "High-engagement short-form content optimized for modern social media trends.",
      icon: Video
    },
    {
      title: "Influencer Campaign Management",
      desc: "Complete strategy, influencer coordination & campaign execution support.",
      icon: LayoutTemplate
    }
  ];

  const benefits = [
    "Authentic Influencer Collaborations",
    "Better Audience Engagement",
    "Creative Campaign Strategy",
    "Targeted Niche Marketing",
    "Stronger Brand Visibility",
    "End-To-End Campaign Management"
  ];

  const process = [
    {
      step: 1,
      title: "Brand Understanding",
      desc: "We understand your business goals, audience & campaign objectives."
    },
    {
      step: 2,
      title: "Influencer Selection",
      desc: "Our team finds influencers that align with your brand identity."
    },
    {
      step: 3,
      title: "Campaign Execution",
      desc: "We manage campaign planning, content coordination & promotions."
    },
    {
      step: 4,
      title: "Performance Tracking",
      desc: "Campaign performance is monitored to improve engagement & results."
    }
  ];

  const industries = [
    "Fashion & Lifestyle",
    "Restaurants & Cafes",
    "Real Estate",
    "Beauty & Wellness",
    "E-commerce Brands",
    "Startups & SMEs",
    "Technology Brands",
    "Healthcare Businesses",
    "Educational Platforms",
    "Personal Brands"
  ];

  const whyMatters = [
    "improve engagement",
    "increase visibility",
    "strengthen brand trust",
    "attract targeted audiences",
    "create stronger social proof"
  ];

  const seoHighlights = [
    "SEO Optimized Content Structure",
    "Mobile Responsive Layout",
    "Natural Keyword Placement",
    "Fast Loading User Experience",
    "Conversion-Focused Content",
    "User-Friendly Website Flow"
  ];

  const pageFaqs = [
    {
      question: "What platforms do you provide influencer marketing for?",
      answer: "We provide influencer campaigns for Instagram, YouTube, Facebook & other major social media platforms."
    },
    {
      question: "Do you work with micro influencers?",
      answer: "Yes, we work with both micro influencers & premium creators based on campaign goals."
    },
    {
      question: "Can influencer marketing help increase sales?",
      answer: "Absolutely. Influencer marketing improves visibility, engagement & customer trust, which helps increase conversions."
    },
    {
      question: "Do you manage complete campaigns?",
      answer: "Yes, we provide complete influencer campaign planning & management support."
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
              <Handshake className="w-4 h-4 fill-current animate-pulse" />
              <span>Premium Influencer Marketing</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Influencer Marketing That Builds Trust <br className="hidden md:block" />
              <span className="text-[#FE344C]">& Grows Your Brand Faster</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              People trust creators more than traditional ads. At Scriza, we help businesses grow through strategic influencer marketing campaigns designed to increase visibility, engagement & customer trust.
              <br className="hidden md:block" /><br className="hidden md:block" />
              From Instagram reels to YouTube promotions, we connect your brand with the right influencers to create authentic campaigns that deliver real business impact.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free Consultation</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Start Influencer Campaign</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Highlights Below CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><TrendingUp className="w-5 h-5 text-[#FE344C] mr-2" /> Brand Awareness Focused</div>
              <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> Targeted Audience Reach</div>
              <div className="flex items-center"><Rocket className="w-5 h-5 text-[#FE344C] mr-2" /> Instagram & YouTube Campaigns</div>
              <div className="flex items-center"><Handshake className="w-5 h-5 text-[#FE344C] mr-2" /> Trusted Influencer Network</div>
              <div className="flex items-center"><Lightbulb className="w-5 h-5 text-[#FE344C] mr-2" /> Creative Campaign Strategy</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Service</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - OUR INFLUENCER MARKETING SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Strategic Influencer Campaigns Designed <span className="text-[#FE344C]">For Modern Brands</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              We help businesses collaborate with influencers that match their audience, industry & brand identity.
            </p>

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

        {/* SECTION 3 - WHY BUSINESSES CHOOSE SCRIZA */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop&q=80" 
                  alt="Influencer Marketing Strategy" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Influencer Marketing That Feels <span className="text-[#FE344C]">Real, Not Promotional</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  At Scriza, we focus on authentic influencer collaborations that help businesses create meaningful audience connections.
                </p>
                <p className="text-[#02154F] font-bold text-lg mb-6">Our campaigns are designed to:</p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {whyMatters.map((item, i) => (
                    <div key={i} className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700 capitalize">{item}</span></div>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2 mt-8">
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
                <Users className="w-4 h-4 fill-current" />
                <span>Our Simple Workflow</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Simple & Strategic Influencer <span className="text-[#FE344C]">Marketing Workflow</span>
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
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
              Influencer Marketing Solutions For <span className="text-[#FE344C]">Multiple Industries</span>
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

        {/* SECTION 6 - SEO FRIENDLY WEBSITE STRUCTURE */}
        <section className="py-20 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                SEO Optimized Influencer Marketing Page Designed For <span className="text-[#FE344C]">Better Visibility & Conversion</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
                This page is designed using SEO-friendly structure, natural keyword placement & conversion-focused content flow to improve visibility and user engagement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {seoHighlights.map((hl, i) => (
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

        {/* SECTION 7 - FAQ SECTION */}
        <FaqSection 
          customFaqs={pageFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about Influencer Marketing and authentic brand growth."
        />

        {/* SECTION 8 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Grow Your Brand With <span className="text-[#FE344C]">Influencer Marketing?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Build stronger audience trust & increase visibility with strategic influencer marketing solutions from Scriza.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your Campaign</span>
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
