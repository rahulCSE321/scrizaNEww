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
  MousePointerClick
} from "lucide-react";

export default function PerformanceMarketingPage() {
  const services = [
    {
      title: "Google Ads Management",
      desc: "Target high-intent customers actively searching for your products or services through strategic Google advertising campaigns.",
      icon: Search
    },
    {
      title: "Facebook & Instagram Ads",
      desc: "High-converting social media advertising campaigns designed to increase engagement, leads & sales.",
      icon: Users
    },
    {
      title: "Lead Generation Campaigns",
      desc: "Performance-focused campaigns optimized for generating quality business enquiries & customer leads.",
      icon: Target
    },
    {
      title: "E-commerce Performance Marketing",
      desc: "Sales-driven advertising strategies designed for online stores & product-based businesses.",
      icon: ShoppingCart
    },
    {
      title: "Remarketing Campaigns",
      desc: "Reconnect with previous website visitors & improve conversion opportunities through strategic retargeting.",
      icon: RefreshCcw
    },
    {
      title: "Landing Page Optimization",
      desc: "Conversion-focused landing page optimization designed to improve ad performance & customer actions.",
      icon: LayoutTemplate
    },
    {
      title: "YouTube Advertising",
      desc: "Video advertising campaigns designed to increase reach, trust & audience engagement.",
      icon: MonitorPlay
    },
    {
      title: "Marketing Analytics & Reporting",
      desc: "Performance tracking & campaign analysis designed to improve ROI & business growth continuously.",
      icon: LineChart
    }
  ];

  const benefits = [
    "Performance Marketing Focused On ROI",
    "Sales & Conversion Driven Strategy",
    "Google & Meta Advertising Expertise",
    "Better Audience Targeting & Optimization",
    "Continuous Campaign Monitoring",
    "Transparent Reporting & Performance Insights"
  ];

  const process = [
    {
      step: 1,
      title: "Business & Market Analysis",
      desc: "We understand your business goals, target audience, industry competition & growth opportunities."
    },
    {
      step: 2,
      title: "Marketing Strategy Planning",
      desc: "Our team creates customized advertising strategies focused on conversions, sales & scalability."
    },
    {
      step: 3,
      title: "Campaign Launch & Optimization",
      desc: "Campaigns are launched across selected platforms with continuous optimization for better performance."
    },
    {
      step: 4,
      title: "Reporting & Growth Scaling",
      desc: "We track campaign performance, analyze customer behaviour & scale campaigns based on results."
    }
  ];

  const platforms = [
    {
      title: "Google Search Ads",
      desc: "Reach customers actively searching for products & services online.",
      icon: Search
    },
    {
      title: "Facebook Advertising",
      desc: "Generate leads, engagement & brand visibility through targeted Facebook campaigns.",
      icon: Users
    },
    {
      title: "Instagram Marketing",
      desc: "Drive audience attention & customer engagement with visually powerful ad campaigns.",
      icon: MousePointerClick
    },
    {
      title: "YouTube Advertising",
      desc: "Increase trust, awareness & reach through strategic video marketing.",
      icon: MonitorPlay
    },
    {
      title: "Display Advertising",
      desc: "Improve brand visibility across websites, apps & digital platforms.",
      icon: Presentation
    },
    {
      title: "Remarketing Campaigns",
      desc: "Reconnect with previous visitors & increase conversion opportunities.",
      icon: RefreshCcw
    }
  ];

  const industries = [
    "Real Estate",
    "Education",
    "Healthcare",
    "E-commerce",
    "Restaurants & Cafes",
    "Fashion & Lifestyle",
    "Local Businesses",
    "Startups & SMEs",
    "Corporate Businesses",
    "Service-Based Companies"
  ];

  const whyMatters = [
    "track results accurately",
    "optimize campaigns continuously",
    "generate targeted leads",
    "increase sales opportunities",
    "improve marketing ROI",
    "scale business growth faster"
  ];

  const seoHighlights = [
    "SEO Optimized Website Structure",
    "Proper Heading Hierarchy",
    "Natural Keyword Placement",
    "Mobile Responsive Content Layout",
    "Fast Loading User Experience",
    "Conversion-Focused User Flow"
  ];

  const pageFaqs = [
    {
      question: "What is Performance Marketing?",
      answer: "Performance Marketing is a digital marketing approach where campaigns are optimized based on measurable results such as leads, sales, clicks & conversions."
    },
    {
      question: "Which platforms do you use for performance marketing?",
      answer: "We manage campaigns across Google Ads, Facebook, Instagram, YouTube & other digital advertising platforms."
    },
    {
      question: "Can performance marketing help startups grow?",
      answer: "Absolutely. Performance marketing helps startups generate visibility, leads & sales with measurable growth strategies."
    },
    {
      question: "Do you optimize campaigns regularly?",
      answer: "Yes. We continuously monitor & optimize campaigns to improve ROI, lead quality & conversion performance."
    },
    {
      question: "Do you provide performance reports?",
      answer: "Yes, we provide transparent campaign reporting & performance analysis regularly."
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
              <TrendingUp className="w-4 h-4 fill-current animate-pulse" />
              <span>Premium Performance Marketing</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Performance Marketing That Helps Businesses <br className="hidden md:block" />
              <span className="text-[#FE344C]">Generate More Leads, Sales & Better ROI</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              Running ads is easy. Generating profitable results consistently is where real growth happens. At Scriza, we provide result-driven Performance Marketing solutions designed to help startups, growing brands & established businesses increase sales, generate quality leads & maximize marketing ROI.
              <br className="hidden md:block" /><br className="hidden md:block" />
              From Google Ads to social media advertising, our campaigns are built around one goal — measurable business growth. Based in Noida Sector 16, Scriza helps businesses across India scale faster with strategic, data-driven & conversion-focused marketing campaigns.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free Marketing Audit</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Request Growth Strategy</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Highlights Below CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><TrendingUp className="w-5 h-5 text-[#FE344C] mr-2" /> ROI Focused Marketing Campaigns</div>
              <div className="flex items-center"><Rocket className="w-5 h-5 text-[#FE344C] mr-2" /> Sales & Lead Generation Experts</div>
              <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> Google & Social Ads Specialists</div>
              <div className="flex items-center"><BarChart3 className="w-5 h-5 text-[#FE344C] mr-2" /> Data-Driven Growth Strategy</div>
              <div className="flex items-center"><Zap className="w-5 h-5 text-[#FE344C] mr-2" /> Conversion Focused Campaign Management</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> Serving Businesses Across India</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - OUR PERFORMANCE MARKETING SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Strategic Marketing Solutions Designed For <span className="text-[#FE344C]">Real Business Growth</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              At Scriza, we create performance marketing campaigns focused on attracting the right audience, improving conversions & increasing business revenue. Our marketing strategies are designed for businesses that want measurable growth instead of vanity metrics.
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

        {/* SECTION 3 - WHY BUSINESSES CHOOSE SCRIZA */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80" 
                  alt="Performance Marketing Growth" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Because Every Marketing Rupee Should <span className="text-[#FE344C]">Deliver Real Results</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Many businesses spend heavily on advertising without getting meaningful returns. At Scriza, we focus on building strategic marketing systems designed to generate measurable business outcomes.
                </p>
                <p className="text-[#02154F] font-bold text-lg mb-6">Our approach focuses on:</p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Lead quality</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Sales growth</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Customer acquisition</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Conversion optimization</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Long-term scalability</span></div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-8">
                  <p className="text-gray-600">
                    Every campaign is planned carefully to help businesses improve performance while controlling advertising costs effectively.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2">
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

        {/* SECTION 4 - OUR PERFORMANCE MARKETING PROCESS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <BarChart3 className="w-4 h-4 fill-current" />
                <span>Our Marketing Workflow</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Strategic Workflow Designed For <span className="text-[#FE344C]">Better Results</span>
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

        {/* SECTION 5 - PLATFORMS WE USE */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Multi-Platform Advertising Strategies Designed <span className="text-[#FE344C]">For Maximum Growth</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              We use strategic paid marketing across major digital platforms to help businesses reach high-intent audiences.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {platforms.map((platform, index) => {
                const Icon = platform.icon;
                return (
                  <div key={index} className="group bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(254,52,76,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col sm:flex-row items-start sm:space-x-6 relative overflow-hidden text-left">
                    <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    <div className="relative z-10 w-16 h-16 shrink-0 rounded-2xl bg-[#02154F]/5 group-hover:bg-[#FE344C] transition-colors duration-500 flex items-center justify-center text-[#02154F] group-hover:text-white mb-6 sm:mb-0 shadow-sm group-hover:shadow-lg">
                      <Icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    <div className="relative z-10 flex-grow">
                      <h3 className="text-xl md:text-2xl font-bold text-[#02154F] mb-3 group-hover:text-[#FE344C] transition-colors duration-300">
                        {platform.title}
                      </h3>
                      <p className="text-gray-600 font-light leading-relaxed mb-4">
                        {platform.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6 - PERFORMANCE MARKETING FOR STARTUPS & GROWING BUSINESSES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Scalable Marketing Solutions Designed For <span className="text-[#FE344C]">Business Growth</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Startups & growing businesses need marketing strategies that are:
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Measurable</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Scalable</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Cost-effective</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Conversion-focused</span></div>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <p className="text-gray-600 text-lg">
                    At Scriza, we help businesses build performance marketing systems that support sustainable growth instead of temporary spikes. Whether you are launching a startup, scaling an existing business or increasing online sales — our strategies are designed to help you grow faster with smarter advertising.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-[#FE344C] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&auto=format&fit=crop&q=80" 
                  alt="Startup Growth Marketing" 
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
              Performance Marketing Solutions For <span className="text-[#FE344C]">Multiple Industries</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              Our campaigns are designed for businesses that want stronger visibility, higher conversions & long-term business growth.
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

        {/* SECTION 8 - WHY PERFORMANCE MARKETING MATTERS */}
        <section className="py-20 bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-6">
                  Smart Advertising Helps Businesses <span className="text-[#FE344C]">Grow Faster</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Traditional marketing often makes it difficult to measure real business impact. Performance marketing changes that. With strategic performance marketing, businesses can:
                </p>
                <ul className="space-y-4 mb-8">
                  {whyMatters.map((item, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0">
                        <Check className="w-5 h-5" />
                      </div>
                      <span className="text-gray-700 font-medium text-lg capitalize">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm border-l-4 border-l-[#FE344C]">
                  <p className="text-[#02154F] font-bold text-lg">
                    The biggest advantage? You can make data-driven decisions instead of guessing what works.
                  </p>
                </div>
              </div>
              <div className="flex-1 relative w-full h-full min-h-[300px]">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80" 
                  alt="Marketing ROI" 
                  className="rounded-2xl shadow-xl w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 9 - SEO FRIENDLY WEBSITE STRUCTURE */}
        <section className="py-20 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                SEO Optimized Performance Marketing Page Designed For <span className="text-[#FE344C]">Better Visibility & Conversion</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
                This page is structured using SEO-friendly content hierarchy, natural keyword placement & conversion-focused messaging. The content is designed to improve Google discoverability while helping visitors understand your expertise, trust your strategy & take action confidently.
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

        {/* SECTION 10 - FAQ SECTION */}
        <FaqSection 
          customFaqs={pageFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about Performance Marketing and ROI-driven advertising."
        />

        {/* SECTION 11 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Scale Your Business With <span className="text-[#FE344C]">Strategic Performance Marketing?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Generate better leads, improve sales & grow your business faster with result-driven performance marketing solutions from Scriza.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your Growth Campaign</span>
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
