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
  MapPin,
  FileText,
  BarChart3,
  LineChart,
  Zap
} from "lucide-react";

export default function SeoPage() {
  const services = [
    {
      title: "Website SEO Optimization",
      desc: "Complete website optimization designed to improve search engine visibility, speed & user experience.",
      icon: Globe
    },
    {
      title: "On-Page SEO",
      desc: "Optimization of website pages, content structure, keywords, meta tags & internal linking for better rankings.",
      icon: LayoutTemplate
    },
    {
      title: "Technical SEO",
      desc: "Advanced technical optimization focused on website performance, indexing, crawlability & search engine accessibility.",
      icon: Settings
    },
    {
      title: "Local SEO Services",
      desc: "Local SEO strategies designed to improve visibility in local Google searches & Google Maps.",
      icon: MapPin
    },
    {
      title: "SEO Content Strategy",
      desc: "SEO-focused content planning designed to improve keyword rankings & organic traffic growth.",
      icon: FileText
    },
    {
      title: "Keyword Research & Competitor Analysis",
      desc: "Detailed keyword research & market analysis focused on attracting targeted search traffic.",
      icon: Search
    },
    {
      title: "Google Business Profile Optimization",
      desc: "Optimization of your Google Business presence to improve local discoverability & customer trust.",
      icon: Target
    },
    {
      title: "SEO Performance Tracking",
      desc: "Continuous SEO monitoring, reporting & optimization designed for long-term growth.",
      icon: LineChart
    }
  ];

  const benefits = [
    "SEO Strategies Designed For Long-Term Growth",
    "Keyword Research Focused On Targeted Traffic",
    "Technical & On-Page SEO Expertise",
    "SEO Friendly Content Optimization",
    "Better Website Visibility & User Experience",
    "Transparent Reporting & Continuous Improvement"
  ];

  const process = [
    {
      step: 1,
      title: "Website SEO Audit",
      desc: "We analyze your website performance, technical issues, keyword opportunities & current search visibility."
    },
    {
      step: 2,
      title: "Keyword & Competitor Research",
      desc: "Our team identifies targeted keywords & studies competitor strategies to create an effective SEO plan."
    },
    {
      step: 3,
      title: "SEO Optimization & Content Improvements",
      desc: "We optimize your website structure, pages, content & technical SEO elements according to search engine best practices."
    },
    {
      step: 4,
      title: "Tracking, Reporting & SEO Growth",
      desc: "SEO performance is monitored continuously to improve rankings, traffic & conversion opportunities."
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

  const whySeoImportant = [
    "Increase search visibility",
    "Generate consistent organic traffic",
    "Build customer trust",
    "Improve website credibility",
    "Generate quality leads",
    "Reduce dependency on paid advertising",
    "Create long-term digital growth"
  ];

  const seoHighlights = [
    "SEO Optimized Website Structure",
    "Proper Heading Hierarchy",
    "Natural Keyword Placement",
    "Mobile Responsive Content Layout",
    "Fast Loading User Experience",
    "Conversion-Focused Website Flow"
  ];

  const seoFaqs = [
    {
      question: "What SEO services do you provide?",
      answer: "We provide website SEO, on-page SEO, technical SEO, local SEO, SEO content optimization, keyword research & Google Business Profile optimization."
    },
    {
      question: "How long does SEO take to show results?",
      answer: "SEO is a long-term strategy. Results depend on competition, website condition & industry, but most businesses start seeing improvements over time with consistent optimization."
    },
    {
      question: "Can SEO help generate more leads?",
      answer: "Yes. SEO helps businesses attract targeted visitors actively searching for services or products online, which increases lead generation opportunities."
    },
    {
      question: "Do you provide local SEO services?",
      answer: "Absolutely. We help local businesses improve visibility on Google Search & Google Maps."
    },
    {
      question: "Will you provide SEO performance reports?",
      answer: "Yes, we provide regular SEO reports, keyword tracking & optimization insights."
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
              <span>Premium SEO Services</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              SEO Services That Help Your Business Rank Higher, <br className="hidden md:block" />
              <span className="text-[#FE344C]">Get More Traffic & Generate Consistent Leads</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              Most customers search on Google before choosing a business. If your website is not appearing in search results, your competitors are getting the traffic, leads & customers that could have been yours.
              <br className="hidden md:block" /><br className="hidden md:block" />
              At Scriza, we provide result-driven SEO services designed to improve your Google rankings, increase organic website traffic & help your business generate long-term growth. Our SEO strategies focus on more than just rankings. We help businesses build online visibility, customer trust & sustainable lead generation through smart search engine optimization techniques. Whether you are a local business, startup or growing brand — our SEO solutions are designed to help your business get discovered online.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free SEO Audit</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Request SEO Strategy</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Highlights Below CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><TrendingUp className="w-5 h-5 text-[#FE344C] mr-2" /> Organic Growth Focused SEO</div>
              <div className="flex items-center"><Rocket className="w-5 h-5 text-[#FE344C] mr-2" /> Higher Google Ranking Strategies</div>
              <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> Targeted Traffic Generation</div>
              <div className="flex items-center"><Search className="w-5 h-5 text-[#FE344C] mr-2" /> Technical & On-Page SEO Experts</div>
              <div className="flex items-center"><LineChart className="w-5 h-5 text-[#FE344C] mr-2" /> Long-Term SEO Growth Approach</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India SEO Services</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - OUR SEO SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Complete SEO Solutions Designed For <span className="text-[#FE344C]">Long-Term Business Growth</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              SEO is not only about ranking keywords. It’s about helping the right customers find your business at the right time. At Scriza, we create strategic SEO campaigns designed to improve visibility, increase website traffic & generate better conversion opportunities.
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

        {/* SECTION 3 - WHY BUSINESSES CHOOSE SCRIZA FOR SEO SERVICES */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1432888622747-4eb9a8f2c1d9?w=800&auto=format&fit=crop&q=80" 
                  alt="SEO Strategy" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  SEO Strategies Focused On <span className="text-[#FE344C]">Visibility, Trust & Business Growth</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Many SEO agencies focus only on rankings. But rankings alone do not grow a business. At Scriza, our SEO strategies are designed to help businesses attract targeted visitors who are actively searching for products or services online.
                </p>
                <p className="text-gray-600 mb-8 text-lg">
                  We focus on improving not only search engine rankings but also website performance, user experience & conversion opportunities.
                  <br/><br/>
                  <span className="font-bold text-[#02154F]">Our goal is simple:</span> Help your business become more visible, more trusted & easier to discover on Google.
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

        {/* SECTION 4 - WHAT MAKES OUR SEO PROCESS DIFFERENT */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <Zap className="w-4 h-4 fill-current" />
                <span>Our SEO Process</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Strategic SEO Process Designed For <span className="text-[#FE344C]">Better Rankings & Better Results</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
                Successful SEO requires more than basic optimization. It needs strategy, consistency & continuous improvement. At Scriza, we use a structured SEO process designed to improve visibility, increase traffic & strengthen your digital presence over time.
              </p>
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

        {/* SECTION 5 - TYPES OF BUSINESSES WE HELP */}
        <section className="py-20 bg-[#02154F] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
              SEO Solutions For Businesses <span className="text-[#FE344C]">Across Multiple Industries</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              Our SEO services are designed for businesses that want better online visibility, stronger branding & consistent organic growth.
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

        {/* SECTION 6 - WHY SEO IS IMPORTANT FOR YOUR BUSINESS */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Strong SEO Helps Businesses Build <span className="text-[#FE344C]">Long-Term Online Growth</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Customers trust businesses that appear on Google. A properly optimized website helps your business in multiple ways:
                </p>
                <ul className="space-y-4 mb-8">
                  {whySeoImportant.map((item, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0">
                        <Check className="w-5 h-5" />
                      </div>
                      <span className="text-gray-700 font-medium text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[#02154F] font-semibold text-lg bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  SEO is not a short-term marketing trick. It’s a long-term investment in your business visibility & online authority.
                </p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-[#FE344C] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80" 
                  alt="SEO Importance" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 - SEO FRIENDLY WEBSITE STRUCTURE */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                SEO Optimized Website Content Designed For <span className="text-[#FE344C]">Better Visibility & Conversion</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
                This SEO service page is structured with proper heading hierarchy, strategic keyword placement & user-focused content flow. The content is written naturally to improve both search engine discoverability & customer engagement while maintaining a professional, trustworthy brand tone.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {seoHighlights.map((hl, i) => (
                <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 flex items-start space-x-4 shadow-sm hover:shadow-md transition-shadow">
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
          customFaqs={seoFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about our search engine optimization services and processes."
        />

        {/* SECTION 9 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Improve Your Google Rankings & <span className="text-[#FE344C]">Grow Organically?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Get strategic SEO solutions designed to increase visibility, attract targeted traffic & help your business grow consistently online.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your SEO Growth Journey</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Phone className="w-5 h-5" />
                  <span>Book Free SEO Consultation</span>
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
