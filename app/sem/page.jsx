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
  RefreshCcw
} from "lucide-react";

export default function SemPage() {
  const services = [
    {
      title: "Google Ads Management",
      desc: "Professional Google Ads campaign setup, management & optimization designed for better performance.",
      icon: Search
    },
    {
      title: "Search Ads Campaigns",
      desc: "Targeted search advertising campaigns focused on attracting high-intent customers.",
      icon: Target
    },
    {
      title: "Display Advertising",
      desc: "Strategic display campaigns designed to increase brand visibility & audience awareness.",
      icon: Presentation
    },
    {
      title: "YouTube Advertising",
      desc: "Video advertising campaigns designed to improve engagement, reach & customer trust.",
      icon: MonitorPlay
    },
    {
      title: "Remarketing Campaigns",
      desc: "Retargeting strategies designed to reconnect with previous website visitors & improve conversions.",
      icon: RefreshCcw
    },
    {
      title: "Landing Page Optimization",
      desc: "Conversion-focused landing page optimization designed to improve lead generation performance.",
      icon: LayoutTemplate
    },
    {
      title: "Keyword Research & Audience Targeting",
      desc: "Advanced keyword & audience analysis focused on attracting relevant traffic.",
      icon: Globe
    },
    {
      title: "SEM Performance Tracking",
      desc: "Continuous campaign monitoring, optimization & reporting designed for long-term advertising performance.",
      icon: LineChart
    }
  ];

  const benefits = [
    "High-Intent Audience Targeting",
    "Conversion-Focused Ad Campaigns",
    "Better Lead Quality & Customer Reach",
    "Google Ads Optimization Expertise",
    "ROI Focused Advertising Strategy",
    "Transparent Reporting & Continuous Optimization"
  ];

  const process = [
    {
      step: 1,
      title: "Business & Audience Research",
      desc: "We analyze your business goals, target audience, competition & campaign objectives."
    },
    {
      step: 2,
      title: "Campaign Strategy Planning",
      desc: "Our team creates customized search marketing strategies focused on visibility & conversions."
    },
    {
      step: 3,
      title: "Campaign Launch & Optimization",
      desc: "Ads are launched across selected platforms with continuous optimization for better performance."
    },
    {
      step: 4,
      title: "Tracking, Reporting & Scaling",
      desc: "Campaign performance is monitored regularly to improve ROI, lead quality & business growth."
    }
  ];

  const platforms = [
    {
      title: "Google Search Ads",
      desc: "Reach customers actively searching for your services or products.",
      icon: Search
    },
    {
      title: "Google Display Network",
      desc: "Increase brand visibility through visual display advertising campaigns.",
      icon: Presentation
    },
    {
      title: "YouTube Advertising",
      desc: "Build awareness & customer trust through strategic video advertising.",
      icon: MonitorPlay
    },
    {
      title: "Google Shopping Ads",
      desc: "Promote products directly within Google search experiences.",
      icon: Target
    },
    {
      title: "Remarketing Campaigns",
      desc: "Reconnect with users who previously interacted with your website or ads.",
      icon: RefreshCcw
    },
    {
      title: "Performance Marketing Campaigns",
      desc: "Data-driven advertising strategies designed to maximize ROI & conversion rates.",
      icon: BarChart3
    }
  ];

  const industries = [
    "Real Estate Businesses",
    "Educational Institutes",
    "Healthcare & Clinics",
    "Restaurants & Cafes",
    "E-commerce Websites",
    "Fashion & Lifestyle Brands",
    "Local Service Providers",
    "Startups & SMEs",
    "Corporate Businesses",
    "Digital Brands"
  ];

  const whySemMatters = [
    "Increase visibility instantly",
    "Generate targeted leads",
    "Improve conversion opportunities",
    "Reach customers actively searching online",
    "Strengthen brand awareness",
    "Increase sales & enquiries",
    "Scale business growth faster"
  ];

  const seoHighlights = [
    "SEO Optimized Content Structure",
    "Natural Keyword Placement",
    "Proper Heading Hierarchy",
    "Mobile Responsive Content Layout",
    "Fast Loading User Experience",
    "Conversion-Focused Website Flow"
  ];

  const semFaqs = [
    {
      question: "What is Search Engine Marketing?",
      answer: "Search Engine Marketing (SEM) is a paid marketing strategy that helps businesses appear prominently in search engine results through targeted advertising campaigns."
    },
    {
      question: "What platforms do you use for SEM campaigns?",
      answer: "We manage campaigns across Google Search, Display Network, YouTube, Shopping Ads & remarketing platforms."
    },
    {
      question: "Can SEM help generate more leads?",
      answer: "Yes. SEM helps businesses reach high-intent audiences actively searching for products or services online."
    },
    {
      question: "Do you optimize campaigns regularly?",
      answer: "Absolutely. We continuously monitor & optimize campaigns for better performance, lead quality & ROI."
    },
    {
      question: "How quickly can SEM generate results?",
      answer: "Paid search campaigns can start generating visibility, traffic & leads shortly after campaign launch."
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
              <Search className="w-4 h-4 fill-current animate-pulse" />
              <span>Premium SEM Solutions</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Search Engine Marketing That Helps Your Business <br className="hidden md:block" />
              <span className="text-[#FE344C]">Reach The Right Customers At The Right Time</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              Every day, thousands of potential customers search online for products & services. The question is — are they finding your business or your competitors?
              <br className="hidden md:block" /><br className="hidden md:block" />
              At Scriza, we provide result-driven Search Engine Marketing (SEM) solutions designed to help businesses increase visibility, generate quality leads & maximize conversions through strategic paid search campaigns. Our SEM strategies focus on attracting high-intent customers who are already searching for what your business offers. Whether your goal is lead generation, sales growth, local visibility or brand awareness — our search engine marketing campaigns are designed to deliver measurable business results.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free SEM Consultation</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Request Campaign Strategy</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Highlights Below CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> High-Intent Customer Targeting</div>
              <div className="flex items-center"><TrendingUp className="w-5 h-5 text-[#FE344C] mr-2" /> Google Ads & Search Experts</div>
              <div className="flex items-center"><Rocket className="w-5 h-5 text-[#FE344C] mr-2" /> Conversion Focused Campaigns</div>
              <div className="flex items-center"><BarChart3 className="w-5 h-5 text-[#FE344C] mr-2" /> ROI Driven Advertising Strategy</div>
              <div className="flex items-center"><LineChart className="w-5 h-5 text-[#FE344C] mr-2" /> Performance Optimization Experts</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India SEM Services</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - OUR SEARCH ENGINE MARKETING SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Strategic SEM Solutions Designed For <span className="text-[#FE344C]">Better Visibility, Leads & Conversions</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              Search Engine Marketing is more than simply running ads. It’s about showing your business to the right audience at the exact moment they are searching. At Scriza, we create intelligent SEM campaigns focused on improving visibility, increasing lead quality & maximizing return on investment.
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

        {/* SECTION 3 - WHY BUSINESSES CHOOSE SCRIZA FOR SEM SERVICES */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80" 
                  alt="Search Engine Marketing ROI" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Search Marketing Strategies Focused On <span className="text-[#FE344C]">Growth, Performance & ROI</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Many businesses spend money on advertising without getting meaningful results. At Scriza, we focus on creating strategic SEM campaigns that are designed to improve lead quality, reduce wasted ad spend & increase conversion opportunities.
                </p>
                <p className="text-gray-600 mb-8 text-lg">
                  Our approach combines smart targeting, compelling ad strategy, conversion optimization & continuous performance analysis. We do not believe in running random ads. We build search marketing systems designed for sustainable business growth.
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

        {/* SECTION 4 - OUR SEARCH ENGINE MARKETING PROCESS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <BarChart3 className="w-4 h-4 fill-current" />
                <span>Our SEM Workflow</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Strategic Workflow Designed For <span className="text-[#FE344C]">Better Advertising Results</span>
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

        {/* SECTION 5 - PLATFORMS WE USE FOR SEARCH ENGINE MARKETING */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Multi-Platform SEM Strategies Designed For <span className="text-[#FE344C]">Maximum Visibility</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              We use strategic advertising across major search & digital platforms to help businesses generate better results.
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

        {/* SECTION 6 - WHY SEARCH ENGINE MARKETING MATTERS FOR YOUR BUSINESS */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Reach Customers Exactly When They Are <span className="text-[#FE344C]">Ready To Take Action</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Search Engine Marketing helps businesses connect with customers who already have buying intent.
                </p>
                <p className="text-[#02154F] font-bold text-lg mb-6">A strong SEM strategy helps your business:</p>
                <ul className="space-y-4 mb-8">
                  {whySemMatters.map((item, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0">
                        <Check className="w-5 h-5" />
                      </div>
                      <span className="text-gray-700 font-medium text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <p className="text-gray-600 text-lg">
                    Unlike traditional marketing, SEM allows businesses to target the right audience with measurable performance insights.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-[#FE344C] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1432888622747-4eb9a8f2c1d9?w=800&auto=format&fit=crop&q=80" 
                  alt="Search Engine Marketing Value" 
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
              SEM Solutions For Businesses <span className="text-[#FE344C]">Across Multiple Industries</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              Our search engine marketing strategies are designed for businesses that want stronger visibility, higher conversions & scalable growth.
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
                SEO Optimized SEM Page Designed For <span className="text-[#FE344C]">Better Visibility & Conversion</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
                This Search Engine Marketing page is structured using SEO-friendly content hierarchy, natural keyword placement & conversion-focused messaging. The content is designed to improve discoverability while helping visitors understand your expertise, trust your strategies & take action confidently.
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

        {/* SECTION 9 - FAQ SECTION */}
        <FaqSection 
          customFaqs={semFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about Search Engine Marketing and paid search strategies."
        />

        {/* SECTION 10 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Generate More Leads With <span className="text-[#FE344C]">Strategic Search Engine Marketing?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Reach high-intent customers, improve conversions & grow your business faster with result-driven Search Engine Marketing solutions from Scriza.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your SEM Growth Strategy</span>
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
