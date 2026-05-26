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
  PenTool,
  FileText,
  FileEdit,
  Share2,
  Users,
  Search
} from "lucide-react";

export default function ContentMarketingPage() {
  const services = [
    {
      title: "Website Content Writing",
      desc: "Professional website content designed to improve trust, branding & conversions.",
      icon: LayoutTemplate
    },
    {
      title: "SEO Content Marketing",
      desc: "Search engine optimized content designed to improve organic visibility & keyword rankings.",
      icon: Search
    },
    {
      title: "Blog & Article Writing",
      desc: "Informative & engaging blogs designed to increase audience trust & website traffic.",
      icon: FileText
    },
    {
      title: "Social Media Content",
      desc: "Creative content strategies for Instagram, Facebook, LinkedIn & digital platforms.",
      icon: Share2
    },
    {
      title: "Brand Storytelling",
      desc: "Human-centered storytelling that helps businesses create emotional audience connection.",
      icon: Users
    },
    {
      title: "Content Strategy Planning",
      desc: "Strategic content planning designed for long-term marketing & branding growth.",
      icon: Lightbulb
    }
  ];

  const benefits = [
    "Human-Centered Content Strategy",
    "SEO Friendly Content Structure",
    "Better Audience Engagement",
    "Stronger Brand Communication",
    "Organic Visibility Focused Approach",
    "Long-Term Content Growth Strategy"
  ];

  const process = [
    {
      step: 1,
      title: "Business & Audience Understanding",
      desc: "We understand your business goals, audience & content requirements."
    },
    {
      step: 2,
      title: "Content Strategy Planning",
      desc: "Our team creates content strategies focused on branding, SEO & audience engagement."
    },
    {
      step: 3,
      title: "Content Creation & Optimization",
      desc: "Professional content is created with SEO optimization & brand positioning."
    },
    {
      step: 4,
      title: "Publishing & Growth Improvement",
      desc: "Content performance is monitored to improve visibility & audience interaction."
    }
  ];

  const contentTypes = [
    {
      title: "WEBSITE CONTENT",
      desc: "SEO-friendly website content designed to improve trust & conversions.",
      icon: LayoutTemplate
    },
    {
      title: "BLOG CONTENT",
      desc: "Search-optimized blogs designed to increase organic traffic.",
      icon: FileText
    },
    {
      title: "SOCIAL MEDIA CONTENT",
      desc: "Creative content strategies designed for engagement & branding.",
      icon: Share2
    },
    {
      title: "MARKETING CONTENT",
      desc: "Promotional content designed for campaigns & lead generation.",
      icon: TrendingUp
    },
    {
      title: "BRAND CONTENT",
      desc: "Professional storytelling focused on brand identity & authority.",
      icon: MessageSquare
    },
    {
      title: "EDUCATIONAL CONTENT",
      desc: "Informative content designed to build audience trust & expertise.",
      icon: Lightbulb
    }
  ];

  const industries = [
    "Real Estate",
    "Education",
    "Healthcare",
    "Fashion & Lifestyle",
    "Restaurants & Cafes",
    "E-commerce Businesses",
    "Startups & SMEs",
    "Corporate Companies",
    "Technology Businesses",
    "Service-Based Brands"
  ];

  const whyMatters = [
    "build trust faster",
    "improve organic visibility",
    "increase customer engagement",
    "strengthen brand authority",
    "improve SEO performance",
    "generate better leads",
    "create long-term audience connection"
  ];

  const seoHighlights = [
    "SEO Optimized Content Structure",
    "Natural Keyword Placement",
    "Mobile Responsive Layout",
    "Fast Loading User Experience",
    "Human-Friendly Readability",
    "Conversion-Focused Website Flow"
  ];

  const pageFaqs = [
    {
      question: "What is Content Marketing?",
      answer: "Content Marketing is a strategy focused on creating valuable content to attract, engage & convert customers."
    },
    {
      question: "Can content marketing improve SEO?",
      answer: "Yes. SEO-friendly content helps businesses improve search visibility & organic traffic growth."
    },
    {
      question: "What types of content do you create?",
      answer: "We create website content, blogs, SEO content, social media content, branding content & marketing content."
    },
    {
      question: "Is content marketing important for startups?",
      answer: "Absolutely. Strong content helps startups build trust, authority & audience connection faster."
    },
    {
      question: "Do you provide content strategy planning?",
      answer: "Yes, we provide complete content strategy & content marketing support."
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
              <PenTool className="w-4 h-4 fill-current animate-pulse" />
              <span>Premium Content Marketing</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Content Marketing That Builds Trust, Improves Visibility <br className="hidden md:block" />
              <span className="text-[#FE344C]">& Helps Your Business Grow Organically</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              People do not connect with businesses through ads alone. They connect through valuable content, meaningful communication & strong brand storytelling.
              <br className="hidden md:block" /><br className="hidden md:block" />
              At Scriza, we help businesses grow through strategic content marketing solutions designed to improve audience engagement, strengthen brand authority & generate long-term organic growth. From website content to social media campaigns, we create content that not only looks professional but also helps businesses attract, engage & convert customers.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free Content Strategy</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Request Content Consultation</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Highlights Below CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><PenTool className="w-5 h-5 text-[#FE344C] mr-2" /> Strategic Content Marketing</div>
              <div className="flex items-center"><TrendingUp className="w-5 h-5 text-[#FE344C] mr-2" /> SEO & Organic Growth Focused</div>
              <div className="flex items-center"><Rocket className="w-5 h-5 text-[#FE344C] mr-2" /> Brand Authority Building</div>
              <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> Audience Engagement Strategy</div>
              <div className="flex items-center"><Lightbulb className="w-5 h-5 text-[#FE344C] mr-2" /> Creative & Human-Centered</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Service</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - OUR CONTENT MARKETING SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Strategic Content Solutions Designed <span className="text-[#FE344C]">For Modern Businesses</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              At Scriza, we create content that helps businesses communicate clearly, build trust & improve digital visibility. Our content strategies are designed to attract the right audience while supporting branding, SEO & business growth goals.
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
                  src="https://images.unsplash.com/photo-1455390582262-044cdead27d8?w=800&auto=format&fit=crop&q=80" 
                  alt="Content Strategy" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Content Marketing Focused On <span className="text-[#FE344C]">Trust, Visibility & Business Growth</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  In today’s digital world, customers trust businesses that provide valuable & meaningful content.
                </p>
                <p className="text-[#02154F] font-bold text-lg mb-6">At Scriza, we focus on creating content that:</p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">improves customer trust</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">strengthens brand authority</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">increases engagement</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">supports SEO growth</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">improves online visibility</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">creates conversion opportunities</span></div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-8">
                  <p className="text-gray-600">
                    We believe content should not feel robotic or overly promotional. It should feel <span className="font-bold text-[#02154F]">human, professional, emotionally engaging,</span> and <span className="font-bold text-[#02154F]">valuable</span> to the audience.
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

        {/* SECTION 4 - OUR CONTENT MARKETING PROCESS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <FileEdit className="w-4 h-4 fill-current" />
                <span>Our Content Workflow</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Simple, Strategic & <span className="text-[#FE344C]">Growth-Focused Workflow</span>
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

        {/* SECTION 5 - TYPES OF CONTENT WE CREATE */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Content Solutions For <span className="text-[#FE344C]">Multiple Digital Platforms</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12">
              {contentTypes.map((type, index) => {
                const Icon = type.icon;
                return (
                  <div key={index} className="group bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(254,52,76,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col sm:flex-row items-start sm:space-x-6 relative overflow-hidden text-left">
                    <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    <div className="relative z-10 w-16 h-16 shrink-0 rounded-2xl bg-[#02154F]/5 group-hover:bg-[#FE344C] transition-colors duration-500 flex items-center justify-center text-[#02154F] group-hover:text-white mb-6 sm:mb-0 shadow-sm group-hover:shadow-lg">
                      <Icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    <div className="relative z-10 flex-grow">
                      <h3 className="text-xl font-bold text-[#02154F] mb-3 group-hover:text-[#FE344C] transition-colors duration-300 tracking-wide">
                        {type.title}
                      </h3>
                      <p className="text-gray-600 font-light leading-relaxed">
                        {type.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6 - WHY CONTENT MARKETING MATTERS */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Valuable Content Builds <span className="text-[#FE344C]">Long-Term Business Growth</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Modern customers research businesses before making decisions. Strong content marketing helps businesses:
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
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <p className="text-[#02154F] font-bold text-lg">
                    Good content does not only attract traffic. It builds relationships.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-[#FE344C] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&auto=format&fit=crop&q=80" 
                  alt="Content Value" 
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
              Content Marketing Solutions For <span className="text-[#FE344C]">Multiple Industries</span>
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

        {/* SECTION 8 - SEO FRIENDLY WEBSITE STRUCTURE */}
        <section className="py-20 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                SEO Optimized Content Marketing Page Designed For <span className="text-[#FE344C]">Better Visibility & Conversion</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
                This content marketing page is structured using SEO-friendly hierarchy, natural keyword placement & user-focused content flow. The content is designed to improve discoverability while helping visitors trust your expertise & understand your value clearly.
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
          customFaqs={pageFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about Content Marketing and building organic authority."
        />

        {/* SECTION 10 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Grow Your Brand With <span className="text-[#FE344C]">Strategic Content Marketing?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Build stronger audience trust, improve visibility & create long-term business growth with professional content marketing solutions from Scriza.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your Content Strategy</span>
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
