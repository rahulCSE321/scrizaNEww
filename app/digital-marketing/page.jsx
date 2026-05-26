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
  Rocket,
  TrendingUp,
  Search,
  Target,
  Sparkles,
  FileText,
  BarChart3,
  Smartphone,
  Check,
  Globe
} from "lucide-react";

export default function DigitalMarketingServicePage() {
  const services = [
    {
      title: "Social Media Marketing",
      desc: "Creative & strategic social media marketing designed to improve engagement, reach & brand visibility.",
      icon: Smartphone
    },
    {
      title: "Search Engine Optimization (SEO)",
      desc: "SEO strategies focused on improving Google rankings, organic traffic & online discoverability.",
      icon: Search
    },
    {
      title: "Google Ads Management",
      desc: "Targeted Google advertising campaigns designed to generate quality leads & maximize ROI.",
      icon: Target
    },
    {
      title: "Facebook & Instagram Ads",
      desc: "High-converting paid advertising campaigns optimized for audience targeting & lead generation.",
      icon: Sparkles
    },
    {
      title: "Content Marketing",
      desc: "Engaging content strategies designed to strengthen branding & audience communication.",
      icon: FileText
    },
    {
      title: "Performance Marketing",
      desc: "Data-driven marketing campaigns focused on conversions, sales & measurable business results.",
      icon: BarChart3
    }
  ];

  const benefits = [
    "Marketing Strategies Designed For Business Growth",
    "Targeted Campaigns For Better Lead Quality",
    "SEO & Performance Focused Approach",
    "Social Media & Paid Ads Expertise",
    "Conversion-Focused Marketing Strategy",
    "Transparent Reporting & Support"
  ];

  const process = [
    {
      step: 1,
      title: "Business & Audience Research",
      desc: "We understand your business goals, target audience & marketing requirements."
    },
    {
      step: 2,
      title: "Strategy Planning",
      desc: "Our team creates customized digital marketing strategies according to your business objectives."
    },
    {
      step: 3,
      title: "Campaign Execution",
      desc: "We launch & manage marketing campaigns across digital platforms with performance optimization."
    },
    {
      step: 4,
      title: "Tracking & Growth Optimization",
      desc: "Campaign performance is continuously monitored & optimized for better results."
    }
  ];

  const industries = [
    "Real Estate",
    "Education",
    "Healthcare",
    "E-commerce",
    "Fashion & Lifestyle",
    "Restaurants & Cafes",
    "Startups & SMEs",
    "Corporate Businesses",
    "Political Campaigns",
    "Local Businesses"
  ];

  const seoHighlights = [
    "SEO Optimized Content Structure",
    "Proper Heading Hierarchy",
    "Mobile Responsive Layout",
    "Conversion-Focused Website Sections",
    "User-Friendly Content Flow",
    "Fast Loading & Optimized Experience"
  ];

  const marketingFaqs = [
    {
      question: "What digital marketing services do you provide?",
      answer: "We provide SEO, social media marketing, Google Ads, Facebook & Instagram ads, performance marketing & content marketing services."
    },
    {
      question: "Can digital marketing help generate more leads?",
      answer: "Yes. Strategic digital marketing helps businesses attract targeted audiences, improve visibility & generate quality leads online."
    },
    {
      question: "Do you work with small businesses & startups?",
      answer: "Absolutely. Our digital marketing solutions are designed for startups, SMEs & growing businesses."
    },
    {
      question: "How long does digital marketing take to show results?",
      answer: "Results depend on the marketing strategy, competition & goals. Some campaigns show faster results while SEO usually takes longer for long-term growth."
    },
    {
      question: "Do you provide performance reports?",
      answer: "Yes, we provide transparent reporting & campaign performance insights."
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
              <TrendingUp className="w-4 h-4 text-[#FE344C]" />
              <span>Result-Driven Digital Marketing</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Digital Marketing That Helps Your Business Reach More People, <br className="hidden md:block" />
              <span className="text-[#FE344C]">Generate Better Leads & Grow Faster</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              In today’s competitive online market, simply having a business is not enough. Your customers are already searching online — and the brands that appear first, communicate better & build trust faster are the ones that grow. At Scriza, we provide result-driven digital marketing solutions designed to help businesses increase visibility, attract quality customers & build long-term online growth.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free Marketing Consultation</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Request Marketing Strategy</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Highlights Below CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><TrendingUp className="w-5 h-5 text-[#FE344C] mr-2" /> Performance Focused Marketing</div>
              <div className="flex items-center"><Rocket className="w-5 h-5 text-[#FE344C] mr-2" /> Lead Generation Strategies</div>
              <div className="flex items-center"><Smartphone className="w-5 h-5 text-[#FE344C] mr-2" /> Social Media Marketing Experts</div>
              <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> Targeted Advertising Campaigns</div>
              <div className="flex items-center"><Sparkles className="w-5 h-5 text-[#FE344C] mr-2" /> Growth Focused Approach</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Service</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - OUR SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Complete Digital Marketing Solutions For <span className="text-[#FE344C]">Modern Businesses</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              We help brands grow online through strategic marketing campaigns, audience targeting & conversion-focused digital strategies. Whether your goal is generating leads, improving brand awareness or increasing sales — our digital marketing services are designed to deliver measurable business growth.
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
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80" 
                  alt="Digital Marketing Campaign Management" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Marketing Strategies Focused On <span className="text-[#FE344C]">Real Business Growth</span>
                </h2>
                <p className="text-gray-600 mb-8 text-lg">
                  Successful digital marketing is not just about running ads. It’s about understanding audience behavior, building trust & creating strategies that help businesses grow consistently. At Scriza, we combine creativity, performance marketing & data-driven strategies to help brands achieve stronger online presence & better customer engagement.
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
                <TrendingUp className="w-4 h-4" />
                <span>Our Marketing Workflow</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Simple, Strategic & Growth-Focused <span className="text-[#FE344C]">Workflow</span>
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
              Digital Marketing Solutions For <span className="text-[#FE344C]">Every Industry</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              Our marketing strategies are designed for businesses that want stronger online visibility, better customer engagement & long-term growth.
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

        {/* SECTION 6 - SEO FRIENDLY WEBSITE STRUCTURE */}
        <section className="py-20 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                SEO Optimized Digital Marketing Page Designed For <span className="text-[#FE344C]">Better Visibility & Conversion</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
                This digital marketing service page is designed with SEO-friendly structure, strategic keyword placement & conversion-focused content to improve online visibility and user experience. The content is written naturally for both users & search engines, helping businesses build trust while improving discoverability on Google.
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
                    <p className="text-gray-500 text-sm font-light">Built following standard optimization and marketing frameworks.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7 - FAQ SECTION */}
        <FaqSection 
          customFaqs={marketingFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about our digital marketing, advertising strategies, and performance campaigns."
        />

        {/* SECTION 8 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Grow Your Business With <span className="text-[#FE344C]">Strategic Digital Marketing?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Build stronger online visibility, attract better customers & grow faster with result-driven digital marketing solutions.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your Marketing Journey</span>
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
