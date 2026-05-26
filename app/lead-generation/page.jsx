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
  Smartphone,
  Search,
  MonitorPlay,
  BarChart3,
  Check,
  Facebook,
  Instagram,
  Youtube,
  Globe,
  LayoutTemplate
} from "lucide-react";

export default function LeadGenerationPage() {
  const services = [
    {
      title: "Facebook Lead Generation",
      desc: "High-converting Facebook marketing campaigns designed to generate quality business enquiries.",
      icon: Facebook
    },
    {
      title: "Instagram Lead Campaigns",
      desc: "Creative Instagram marketing strategies focused on engagement, branding & lead conversion.",
      icon: Instagram
    },
    {
      title: "Google Ads Lead Generation",
      desc: "Targeted Google advertising campaigns that help businesses attract customers actively searching for services.",
      icon: Search
    },
    {
      title: "SEO Lead Generation",
      desc: "Organic SEO strategies designed to increase search visibility, website traffic & long-term lead generation.",
      icon: Globe
    },
    {
      title: "YouTube Marketing Campaigns",
      desc: "Video-based lead generation campaigns designed to increase reach, trust & audience engagement.",
      icon: MonitorPlay
    },
    {
      title: "Performance Marketing",
      desc: "Data-driven marketing campaigns optimized for better lead quality, lower acquisition costs & stronger ROI.",
      icon: BarChart3
    }
  ];

  const benefits = [
    "Organic & Paid Lead Generation Expertise",
    "Multi-Platform Marketing Strategy",
    "Audience Targeting Based On Business Goals",
    "Conversion-Focused Marketing Campaigns",
    "Better Lead Quality & Customer Engagement",
    "Performance Tracking & Optimization"
  ];

  const platforms = [
    {
      title: "Facebook Marketing",
      desc: "Generate enquiries through highly targeted Facebook advertising campaigns.",
      icon: Facebook
    },
    {
      title: "Instagram Marketing",
      desc: "Build engagement & attract customers through visual social media campaigns.",
      icon: Instagram
    },
    {
      title: "Google Search Ads",
      desc: "Reach customers actively searching for your products or services.",
      icon: Search
    },
    {
      title: "SEO & Organic Search",
      desc: "Improve long-term visibility & generate consistent organic leads from Google.",
      icon: TrendingUp
    },
    {
      title: "YouTube Marketing",
      desc: "Use video marketing to build trust, awareness & audience engagement.",
      icon: Youtube
    },
    {
      title: "Landing Page Optimization",
      desc: "Conversion-focused landing pages designed to improve lead capture performance.",
      icon: LayoutTemplate
    }
  ];

  const process = [
    {
      step: 1,
      title: "Business Research & Audience Analysis",
      desc: "We understand your business, target audience, competition & lead generation goals."
    },
    {
      step: 2,
      title: "Strategy Planning",
      desc: "Our team creates customized organic & paid marketing strategies based on your business objectives."
    },
    {
      step: 3,
      title: "Campaign Launch & Optimization",
      desc: "Lead generation campaigns are launched across selected platforms with continuous monitoring & optimization."
    },
    {
      step: 4,
      title: "Lead Tracking & Growth Improvement",
      desc: "Campaign performance is analyzed regularly to improve lead quality & maximize conversion opportunities."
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
    "Service-Based Businesses"
  ];

  const seoHighlights = [
    "SEO Optimized Content Structure",
    "Natural Keyword Placement",
    "Mobile Responsive Layout",
    "Fast Loading Content Experience",
    "Conversion-Focused User Flow",
    "Search Engine Friendly Architecture"
  ];

  const leadFaqs = [
    {
      question: "What types of lead generation services do you provide?",
      answer: "We provide organic & paid lead generation services through Facebook, Instagram, Google Ads, SEO, YouTube marketing & performance marketing."
    },
    {
      question: "Can you generate leads for local businesses?",
      answer: "Yes. We create customized lead generation strategies for local businesses, startups, SMEs & established brands."
    },
    {
      question: "Which platform is best for lead generation?",
      answer: "The best platform depends on your business type, target audience & goals. We help choose the right strategy based on your industry."
    },
    {
      question: "Do you focus on lead quality?",
      answer: "Absolutely. Our campaigns are optimized to generate targeted leads that are more likely to convert into customers."
    },
    {
      question: "How long does it take to see results?",
      answer: "Paid campaigns can generate faster results, while SEO & organic strategies usually provide long-term lead generation growth."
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
              <Target className="w-4 h-4 fill-current animate-pulse" />
              <span>Premium Lead Generation Services</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Lead Generation Strategies That Help Your Business Get <br className="hidden md:block" />
              <span className="text-[#FE344C]">More Customers, More Enquiries & More Sales</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              Getting traffic is easy. Getting quality leads that actually convert into customers is where most businesses struggle.
              <br className="hidden md:block" /><br className="hidden md:block" />
              At Scriza, we help businesses generate high-quality leads through powerful organic & paid marketing strategies designed to increase enquiries, improve conversions & accelerate business growth. From social media campaigns to search engine marketing, we create lead generation systems that bring real business opportunities — not just clicks.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free Lead Generation Consultation</span>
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
              <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> High-Quality Lead Generation</div>
              <div className="flex items-center"><TrendingUp className="w-5 h-5 text-[#FE344C] mr-2" /> Organic & Paid Marketing Experts</div>
              <div className="flex items-center"><Rocket className="w-5 h-5 text-[#FE344C] mr-2" /> Multi-Platform Growth Strategy</div>
              <div className="flex items-center"><Smartphone className="w-5 h-5 text-[#FE344C] mr-2" /> Social Media Lead Campaigns</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Conversion Focused Approach</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Service</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - OUR LEAD GENERATION SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Complete Lead Generation Solutions For <span className="text-[#FE344C]">Modern Businesses</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              We help businesses generate targeted leads using data-driven marketing strategies across multiple online platforms. Our approach focuses on attracting the right audience, improving customer engagement & increasing conversion opportunities.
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
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop&q=80" 
                  alt="Lead Generation Strategy" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Lead Generation Focused On <span className="text-[#FE344C]">Real Business Growth</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Many marketing campaigns generate traffic. But traffic alone does not grow a business. At Scriza, we focus on generating leads that are relevant, targeted & more likely to convert into real customers.
                </p>
                <p className="text-gray-600 mb-8 text-lg">
                  Our strategies combine audience targeting, creative marketing, landing page optimization & conversion psychology to help businesses improve enquiry quality & maximize marketing performance.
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

        {/* SECTION 4 - PLATFORMS WE USE FOR LEAD GENERATION */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Powerful Marketing Channels That Help Businesses <span className="text-[#FE344C]">Generate More Leads</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              We use multiple digital platforms strategically to help businesses reach the right audience at the right time.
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

        {/* SECTION 5 - OUR LEAD GENERATION PROCESS */}
        <section className="py-24 bg-gray-50 border-y border-gray-200 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <Target className="w-4 h-4 fill-current" />
                <span>Our Process</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Strategic Workflow Designed For <span className="text-[#FE344C]">Better Conversion</span>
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

        {/* SECTION 6 - INDUSTRIES WE SERVE */}
        <section className="py-20 bg-[#02154F] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
              Lead Generation Solutions For <span className="text-[#FE344C]">Every Industry</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              Our lead generation strategies are designed for businesses looking to increase enquiries, customer engagement & sales growth.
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

        {/* SECTION 7 - SEO FRIENDLY WEBSITE STRUCTURE */}
        <section className="py-20 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                SEO Optimized Lead Generation Page Designed For <span className="text-[#FE344C]">Better Visibility & Conversion</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
                This lead generation page is designed using SEO-friendly structure, strategic keyword placement & conversion-focused content hierarchy. The content is written naturally for both search engines & business audiences, helping improve Google discoverability while creating stronger user trust & engagement.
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

        {/* SECTION 8 - FAQ SECTION */}
        <FaqSection 
          customFaqs={leadFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about our lead generation strategies and marketing campaigns."
        />

        {/* SECTION 9 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Generate More Leads & <span className="text-[#FE344C]">Grow Your Business Faster?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Get strategic lead generation solutions designed to attract quality customers, increase enquiries & improve business growth.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your Lead Generation Campaign</span>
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
