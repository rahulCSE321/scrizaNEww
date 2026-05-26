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
  MousePointerClick,
  Smartphone,
  Eye,
  Filter
} from "lucide-react";

export default function CroPage() {
  const services = [
    {
      title: "Website Conversion Audit",
      desc: "Detailed analysis of your website performance, user behaviour & conversion barriers.",
      icon: Search
    },
    {
      title: "Landing Page Optimization",
      desc: "Conversion-focused landing page improvements designed to increase enquiries & lead generation.",
      icon: LayoutTemplate
    },
    {
      title: "User Experience (UX) Optimization",
      desc: "Website experience improvements focused on smoother navigation & better customer interaction.",
      icon: MousePointerClick
    },
    {
      title: "Call-To-Action Optimization",
      desc: "Strategic CTA placement & messaging designed to improve customer actions.",
      icon: Target
    },
    {
      title: "Funnel Optimization",
      desc: "Optimization of customer journey & sales funnel to reduce drop-offs & improve conversions.",
      icon: Filter
    },
    {
      title: "Mobile Conversion Optimization",
      desc: "Mobile-friendly optimization strategies designed to improve conversions across all devices.",
      icon: Smartphone
    },
    {
      title: "A/B Testing & Performance Analysis",
      desc: "Testing different design & content variations to identify better-performing conversion strategies.",
      icon: RefreshCcw
    },
    {
      title: "Heatmap & User Behaviour Analysis",
      desc: "Advanced user behaviour tracking to understand how visitors interact with your website.",
      icon: Eye
    }
  ];

  const benefits = [
    "Conversion-Focused Website Optimization",
    "Better User Experience & Engagement",
    "Landing Page Performance Improvements",
    "Data-Driven CRO Strategies",
    "Higher Lead & Sales Opportunities",
    "Continuous Testing & Optimization"
  ];

  const process = [
    {
      step: 1,
      title: "Website & User Behaviour Analysis",
      desc: "We analyze your website performance, user flow, visitor behaviour & conversion challenges."
    },
    {
      step: 2,
      title: "CRO Strategy Planning",
      desc: "Our team creates customized optimization strategies focused on improving user experience & conversions."
    },
    {
      step: 3,
      title: "Website & Funnel Optimization",
      desc: "We optimize landing pages, CTAs, website structure & customer journey flow."
    },
    {
      step: 4,
      title: "Testing, Monitoring & Performance Improvement",
      desc: "Continuous testing & performance monitoring help improve conversion results over time."
    }
  ];

  const industries = [
    "Real Estate Businesses",
    "Educational Institutes",
    "Healthcare & Clinics",
    "E-commerce Websites",
    "Restaurants & Cafes",
    "Fashion & Lifestyle Brands",
    "Corporate Businesses",
    "Startups & SMEs",
    "Local Service Providers",
    "Digital Brands"
  ];

  const whyCroMatters = [
    "Generate more leads from existing traffic",
    "Improve sales performance",
    "Increase customer trust",
    "Reduce bounce rates",
    "Improve website engagement",
    "Maximize marketing ROI",
    "Create scalable business growth"
  ];

  const seoHighlights = [
    "SEO Optimized Content Structure",
    "Proper Heading Hierarchy",
    "Natural Keyword Placement",
    "Mobile Responsive User Experience",
    "Fast Loading Website Layout",
    "Conversion-Focused Content Strategy"
  ];

  const croFaqs = [
    {
      question: "What is Conversion Rate Optimization?",
      answer: "Conversion Rate Optimization (CRO) is the process of improving website performance to increase the number of visitors who take action."
    },
    {
      question: "Can CRO improve lead generation?",
      answer: "Yes. CRO strategies help businesses improve enquiries, form submissions, sales & customer engagement."
    },
    {
      question: "What is included in your CRO services?",
      answer: "We provide website audits, landing page optimization, CTA optimization, funnel analysis, user behaviour tracking & A/B testing."
    },
    {
      question: "Is CRO useful for e-commerce websites?",
      answer: "Absolutely. CRO helps e-commerce businesses improve sales performance & reduce cart abandonment."
    },
    {
      question: "Do you provide ongoing optimization?",
      answer: "Yes, we continuously monitor, test & optimize website performance for better conversion results."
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
              <Zap className="w-4 h-4 fill-current animate-pulse" />
              <span>Premium CRO Services</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Conversion Rate Optimization That Turns <br className="hidden md:block" />
              <span className="text-[#FE344C]">More Visitors Into Real Customers</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              Getting website traffic is important. But traffic alone does not grow a business. If your website is getting visitors but not generating enough enquiries, leads or sales, the real problem is usually conversion.
              <br className="hidden md:block" /><br className="hidden md:block" />
              At Scriza, we help businesses improve website performance through strategic Conversion Rate Optimization (CRO) solutions designed to increase leads, improve customer actions & maximize business growth. Our CRO strategies focus on understanding user behaviour, improving customer experience & optimizing every important step of the conversion journey. Because sometimes small improvements in user experience can create massive business growth.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free CRO Audit</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Request Conversion Strategy</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Highlights Below CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><TrendingUp className="w-5 h-5 text-[#FE344C] mr-2" /> Conversion Focused Optimization</div>
              <div className="flex items-center"><Eye className="w-5 h-5 text-[#FE344C] mr-2" /> User Behaviour Analysis Experts</div>
              <div className="flex items-center"><Rocket className="w-5 h-5 text-[#FE344C] mr-2" /> Higher Lead & Sales Potential</div>
              <div className="flex items-center"><BarChart3 className="w-5 h-5 text-[#FE344C] mr-2" /> Data-Driven Growth Strategy</div>
              <div className="flex items-center"><MousePointerClick className="w-5 h-5 text-[#FE344C] mr-2" /> Better User Experience Optimization</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India CRO Services</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - WHAT IS CONVERSION RATE OPTIMIZATION? */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                  <LineChart className="w-4 h-4 fill-current" />
                  <span>Better Traffic Utilization</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  CRO Helps Businesses Get Better Results <span className="text-[#FE344C]">From Existing Traffic</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Conversion Rate Optimization (CRO) is the process of improving your website, landing pages & customer journey to increase the percentage of visitors who take action.
                </p>
                <p className="text-gray-600 mb-6 text-lg">
                  That action could be:
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Filling out a form</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Calling your business</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Booking a consultation</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Sending an enquiry</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Making a purchase</span></div>
                  <div className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">Subscribing to a service</span></div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <p className="text-[#02154F] font-bold text-lg">
                    Instead of spending more money only on traffic generation, CRO helps businesses improve the performance of existing traffic. The result? Better conversions. Better lead quality. Better return on investment.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80" 
                  alt="Conversion Rate Optimization" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 - OUR CONVERSION RATE OPTIMIZATION SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Strategic CRO Solutions Designed For <span className="text-[#FE344C]">Better User Experience & Higher Conversions</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              At Scriza, we analyze how users interact with your website and identify opportunities to improve engagement, trust & conversions. Our optimization strategies are focused on helping businesses reduce drop-offs, improve user experience & increase customer actions.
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

        {/* SECTION 4 - WHY BUSINESSES CHOOSE SCRIZA FOR CRO SERVICES */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative order-last lg:order-first">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80" 
                  alt="CRO Strategy" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div className="order-first lg:order-last">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Because Better Traffic Means Nothing <span className="text-[#FE344C]">Without Better Conversion</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Many businesses focus only on getting more website visitors. But if visitors are not converting into leads or customers, growth becomes expensive & unsustainable.
                </p>
                <p className="text-gray-600 mb-8 text-lg">
                  At Scriza, we focus on helping businesses improve the performance of their website by understanding customer psychology, user behaviour & decision-making patterns. We optimize websites not just for appearance — but for action.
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

        {/* SECTION 5 - OUR CRO PROCESS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <RefreshCcw className="w-4 h-4 fill-current" />
                <span>Our CRO Process</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Strategic Optimization Designed For <span className="text-[#FE344C]">Better Business Performance</span>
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

        {/* SECTION 6 - WHY CRO MATTERS FOR BUSINESS GROWTH */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Better Conversion Creates <span className="text-[#FE344C]">Better Business Results</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Conversion Rate Optimization helps businesses maximize the value of their existing traffic. Instead of spending more money only on advertising, CRO helps improve the effectiveness of your website & marketing efforts.
                </p>
                <p className="text-[#02154F] font-bold text-lg mb-6">A strong CRO strategy helps businesses:</p>
                <ul className="space-y-4 mb-8">
                  {whyCroMatters.map((item, i) => (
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
                    For growing businesses, CRO is not optional anymore. It is essential for sustainable digital growth.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-[#FE344C] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&auto=format&fit=crop&q=80" 
                  alt="CRO Value" 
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
              CRO Solutions For Businesses <span className="text-[#FE344C]">Across Multiple Industries</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              Our Conversion Rate Optimization strategies are designed for businesses that want stronger performance, better lead generation & higher conversion opportunities.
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
                SEO Optimized CRO Page Designed For <span className="text-[#FE344C]">Better Visibility & Conversion</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
                This Conversion Rate Optimization page is structured using SEO-friendly content hierarchy, natural keyword placement & conversion-focused messaging. The content is designed to improve discoverability while helping visitors understand your expertise, trust your strategy & take action confidently.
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
          customFaqs={croFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about Conversion Rate Optimization and website performance improvement."
        />

        {/* SECTION 10 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Turn More Website Visitors <span className="text-[#FE344C]">Into Customers?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Improve your website performance, increase conversions & grow your business faster with strategic Conversion Rate Optimization solutions from Scriza.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your CRO Growth Strategy</span>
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
