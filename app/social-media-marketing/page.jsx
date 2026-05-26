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
  LayoutTemplate,
  Share2,
  Megaphone,
  Palette,
  Briefcase,
  Play
} from "lucide-react";

export default function SocialMediaMarketingPage() {
  const services = [
    {
      title: "Social Media Management",
      desc: "Professional management of your social media accounts with consistent posting, branding & audience engagement.",
      icon: Smartphone
    },
    {
      title: "Content Strategy & Planning",
      desc: "Creative content planning designed to improve audience interaction & strengthen brand communication.",
      icon: Target
    },
    {
      title: "Social Media Creative Design",
      desc: "Professional post designs, reels & visual creatives optimized for engagement & branding.",
      icon: Palette
    },
    {
      title: "Facebook & Instagram Marketing",
      desc: "Targeted marketing campaigns designed to increase reach, engagement & lead generation.",
      icon: Megaphone
    },
    {
      title: "Reel & Short Video Marketing",
      desc: "High-engagement short-form content strategies designed for modern social media platforms.",
      icon: Play
    },
    {
      title: "Paid Social Media Advertising",
      desc: "Performance-focused advertising campaigns optimized for conversions, leads & business growth.",
      icon: BarChart3
    }
  ];

  const benefits = [
    "Professional Social Media Branding",
    "Creative Content Designed For Engagement",
    "Consistent Posting & Audience Communication",
    "Organic & Paid Marketing Expertise",
    "Social Media Growth Focused Strategy",
    "Performance Tracking & Optimization"
  ];

  const platforms = [
    {
      title: "Instagram Marketing",
      desc: "Build stronger engagement & brand visibility with creative Instagram strategies.",
      icon: Instagram
    },
    {
      title: "Facebook Marketing",
      desc: "Generate reach, engagement & customer enquiries through Facebook marketing campaigns.",
      icon: Facebook
    },
    {
      title: "YouTube Marketing",
      desc: "Strengthen audience trust through video marketing & branded content strategies.",
      icon: Youtube
    },
    {
      title: "LinkedIn Marketing",
      desc: "Professional branding & B2B marketing solutions designed for business growth.",
      icon: Briefcase
    },
    {
      title: "Google Business Profile Management",
      desc: "Improve local visibility & customer trust with optimized Google Business presence.",
      icon: Globe
    },
    {
      title: "Social Media Advertising",
      desc: "Run highly targeted ad campaigns designed to improve conversions & lead generation.",
      icon: Megaphone
    }
  ];

  const process = [
    {
      step: 1,
      title: "Brand & Audience Understanding",
      desc: "We understand your business goals, target audience & social media requirements."
    },
    {
      step: 2,
      title: "Content & Marketing Strategy",
      desc: "Our team creates customized social media strategies focused on branding & engagement."
    },
    {
      step: 3,
      title: "Content Creation & Campaign Execution",
      desc: "Professional creatives, reels & campaigns are designed & managed across platforms."
    },
    {
      step: 4,
      title: "Performance Monitoring & Optimization",
      desc: "Campaigns & audience engagement are continuously tracked for better growth & performance."
    }
  ];

  const industries = [
    "Real Estate",
    "Education",
    "Healthcare",
    "Restaurants & Cafes",
    "E-commerce Brands",
    "Fashion & Lifestyle",
    "Startups & SMEs",
    "Corporate Businesses",
    "Political Campaigns",
    "Local Businesses"
  ];

  const seoHighlights = [
    "SEO Optimized Website Structure",
    "Proper Heading Hierarchy",
    "Natural Keyword Placement",
    "Mobile Responsive Content Layout",
    "Fast Loading User Experience",
    "Conversion-Focused Content Strategy"
  ];

  const socialMediaFaqs = [
    {
      question: "What social media marketing services do you provide?",
      answer: "We provide social media management, content creation, social media advertising, branding, reels marketing & audience engagement strategies."
    },
    {
      question: "Which platforms do you manage?",
      answer: "We manage Instagram, Facebook, LinkedIn, YouTube & other major social media platforms."
    },
    {
      question: "Can social media marketing help generate leads?",
      answer: "Yes. Strategic social media marketing helps businesses improve visibility, build trust & generate quality customer enquiries."
    },
    {
      question: "Do you create social media creatives & reels?",
      answer: "Absolutely. We create professional social media creatives, reels & branding content optimized for engagement."
    },
    {
      question: "How often do you post content?",
      answer: "Posting frequency depends on your business goals & marketing strategy."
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
              <Share2 className="w-4 h-4 fill-current animate-pulse" />
              <span>Premium Social Media Marketing</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Social Media Marketing That Helps Your Brand Build <br className="hidden md:block" />
              <span className="text-[#FE344C]">Trust, Increase Engagement & Generate Real Business Growth</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              Today, your customers spend more time on social media than anywhere else. But simply posting content is not enough.
              <br className="hidden md:block" /><br className="hidden md:block" />
              To grow online, businesses need strong branding, engaging content, strategic marketing & consistent audience communication. At Scriza, we help businesses build powerful social media presence through professional social media marketing & management strategies designed to increase visibility, strengthen brand identity & generate quality leads. Whether you want more engagement, better branding or higher conversions — our social media marketing solutions are focused on delivering measurable business growth.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free Social Media Consultation</span>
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
              <div className="flex items-center"><Smartphone className="w-5 h-5 text-[#FE344C] mr-2" /> Professional Social Media Management</div>
              <div className="flex items-center"><Rocket className="w-5 h-5 text-[#FE344C] mr-2" /> Engagement & Growth Focused Strategy</div>
              <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> Content & Branding Experts</div>
              <div className="flex items-center"><TrendingUp className="w-5 h-5 text-[#FE344C] mr-2" /> Organic & Paid Marketing Solutions</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Consistent Audience Engagement</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Service</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - OUR SOCIAL MEDIA MARKETING SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Complete Social Media Marketing Solutions For <span className="text-[#FE344C]">Modern Businesses</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              We help brands create stronger digital presence through creative content, audience targeting & strategic social media management. Our social media marketing strategies are designed to help businesses increase engagement, improve brand visibility & attract quality customers.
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
                  src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop&q=80" 
                  alt="Social Media Branding" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Social Media Strategies Designed For <span className="text-[#FE344C]">Branding, Engagement & Growth</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  Successful social media marketing is not only about creating posts. It’s about building trust, improving visibility & creating meaningful audience connections.
                </p>
                <p className="text-gray-600 mb-8 text-lg">
                  At Scriza, we combine branding, creative storytelling & performance marketing strategies to help businesses grow faster across social media platforms. Our focus is to create content & campaigns that not only look professional but also help businesses improve engagement, enquiries & customer trust.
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

        {/* SECTION 4 - PLATFORMS WE MANAGE */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Strategic Social Media Marketing <span className="text-[#FE344C]">Across Major Platforms</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              We help businesses grow across multiple social media platforms using platform-specific marketing strategies.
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

        {/* SECTION 5 - OUR SOCIAL MEDIA MANAGEMENT PROCESS */}
        <section className="py-24 bg-gray-50 border-y border-gray-200 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <Share2 className="w-4 h-4 fill-current" />
                <span>Our Process</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Simple, Strategic & <span className="text-[#FE344C]">Growth-Focused Workflow</span>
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
              Social Media Marketing Solutions For <span className="text-[#FE344C]">Every Industry</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              Our social media marketing strategies are designed for businesses that want stronger branding, better engagement & long-term digital growth.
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
                SEO Optimized Social Media Marketing Page Designed For <span className="text-[#FE344C]">Better Visibility & Conversion</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
                This social media marketing page is structured using SEO-friendly content hierarchy, natural keyword placement & conversion-focused user flow. The content is designed to improve online discoverability while helping visitors quickly understand your services, trust your expertise & take action.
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
          customFaqs={socialMediaFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about our social media management and marketing strategies."
        />

        {/* SECTION 9 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Build A Stronger Social Media Presence <span className="text-[#FE344C]">For Your Business?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Grow your brand with professional social media marketing strategies designed to increase engagement, improve visibility & generate real business growth.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your Social Media Growth</span>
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
