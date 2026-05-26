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
  Smartphone,
  Apple,
  Settings,
  ShieldCheck,
  Zap,
  Layers,
  Code,
  ShoppingCart
} from "lucide-react";

export default function MobileAppDevPage() {
  const services = [
    {
      title: "Android App Development",
      desc: "Custom Android applications designed for speed, performance & scalability.",
      icon: Smartphone
    },
    {
      title: "iOS App Development",
      desc: "Professional iPhone & iPad applications with premium user experience.",
      icon: Apple
    },
    {
      title: "Cross Platform App Development",
      desc: "Single app solution for both Android & iOS platforms.",
      icon: Layers
    },
    {
      title: "UI/UX App Design",
      desc: "Modern, attractive & easy-to-use mobile app interfaces.",
      icon: LayoutTemplate
    },
    {
      title: "Business App Development",
      desc: "Custom apps for startups, SMEs, enterprises & service businesses.",
      icon: Target
    },
    {
      title: "eCommerce App Development",
      desc: "Mobile shopping applications with secure payment integration.",
      icon: ShoppingCart
    },
    {
      title: "Maintenance & Support",
      desc: "Regular updates, bug fixing & app performance optimization.",
      icon: Settings
    }
  ];

  const benefits = [
    "Better Customer Engagement",
    "Faster Business Access",
    "Increased Brand Visibility",
    "Improved User Experience",
    "Higher Customer Retention"
  ];

  const whyChoose = [
    {
      title: "User-Friendly App Experience",
      desc: "Apps designed for smooth navigation & better customer interaction."
    },
    {
      title: "Fast & Secure Development",
      desc: "Performance-focused mobile applications with advanced security."
    },
    {
      title: "Scalable Technology Solutions",
      desc: "Apps developed for future growth & business expansion."
    },
    {
      title: "Dedicated Development Team",
      desc: "Experienced designers, developers & project support experts."
    },
    {
      title: "PAN India Service Support",
      desc: "Helping businesses across India build successful mobile applications."
    }
  ];

  const process = [
    {
      step: 1,
      title: "Requirement Analysis",
      desc: "Understanding your business goals & app requirements."
    },
    {
      step: 2,
      title: "UI/UX Design",
      desc: "Creating user-friendly app layouts & experiences."
    },
    {
      step: 3,
      title: "App Development",
      desc: "Building secure, scalable & high-performance applications."
    },
    {
      step: 4,
      title: "Testing & Launch",
      desc: "Quality testing, optimization & successful app deployment."
    },
    {
      step: 5,
      title: "Ongoing Support",
      desc: "Continuous maintenance & future upgrades."
    }
  ];

  const industries = [
    "eCommerce Businesses",
    "Healthcare & Clinics",
    "Education & Coaching",
    "Food Delivery Services",
    "Real Estate Companies",
    "Travel & Tourism",
    "Finance & Payment Businesses",
    "Startups & Enterprises"
  ];

  const appFeatures = [
    "Push Notifications",
    "Secure Login System",
    "Payment Gateway Integration",
    "Real-Time Chat Features",
    "GPS & Location Services",
    "Admin Dashboard",
    "API Integrations",
    "Cloud Data Management"
  ];

  const pageFaqs = [
    {
      question: "Which platforms do you develop apps for?",
      answer: "We develop Android, iOS & cross-platform mobile applications."
    },
    {
      question: "Can you build custom business apps?",
      answer: "Yes, we create fully customized apps according to your business needs."
    },
    {
      question: "How much time does app development take?",
      answer: "Project timelines depend on features, complexity & app requirements."
    },
    {
      question: "Do you provide app maintenance services?",
      answer: "Yes, we offer regular maintenance, updates & technical support."
    },
    {
      question: "Do you provide mobile app development services across India?",
      answer: "Yes, Scriza provides app development services PAN India."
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
              <Smartphone className="w-4 h-4 fill-current animate-pulse" />
              <span>Premium App Development</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Mobile App Development That <br className="hidden md:block" />
              <span className="text-[#FE344C]">Helps Businesses Grow Faster</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              At Scriza, we build fast, secure & user-friendly mobile applications for startups, businesses & enterprises. From Android to iOS apps, we create scalable mobile solutions designed to increase engagement, improve customer experience & grow your business digitally.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free App Consultation</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Start Your Mobile App</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <a href="https://wa.me/919116011899" target="_blank" rel="noopener noreferrer">
                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>Talk To App Experts</span>
                </button>
              </a>
            </div>

            {/* Trust Highlights Below CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><Smartphone className="w-5 h-5 text-[#FE344C] mr-2" /> Android & iOS App Development</div>
              <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> Custom Business Applications</div>
              <div className="flex items-center"><LayoutTemplate className="w-5 h-5 text-[#FE344C] mr-2" /> UI/UX Focused Design</div>
              <div className="flex items-center"><ShieldCheck className="w-5 h-5 text-[#FE344C] mr-2" /> Scalable & Secure Apps</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Development Support</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - WHY MOBILE APPS MATTER */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop&q=80" 
                  alt="Mobile App Value" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Your Customers Are On Mobile — <span className="text-[#FE344C]">Your Business Should Be Too</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  A professional mobile application helps businesses connect with customers faster, improve user experience & increase customer engagement.
                </p>
                <p className="text-gray-600 mb-6 text-lg">
                  Whether you want an eCommerce app, business app, service app or startup application, Scriza develops modern mobile apps that deliver performance & business growth.
                </p>
                <p className="text-[#02154F] font-bold text-lg mb-6">BENEFITS OF MOBILE APPS:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {benefits.map((item, i) => (
                    <div key={i} className="flex items-center space-x-2"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /><span className="text-gray-700">{item}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 - OUR MOBILE APP DEVELOPMENT SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Complete Mobile App <span className="text-[#FE344C]">Development Solutions</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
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

        {/* SECTION 4 - WHY CHOOSE SCRIZA */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Why Businesses Choose Scriza For <span className="text-[#FE344C]">Mobile App Development</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChoose.map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0 mb-4">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#02154F] mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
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
              Mobile Apps For <span className="text-[#FE344C]">Every Industry</span>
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

        {/* SECTION 6 - DEVELOPMENT PROCESS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Our Mobile App Development <span className="text-[#FE344C]">Process</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {process.map((p, i) => (
                <div key={i} className="bg-gray-50 rounded-3xl p-6 border border-gray-100 relative overflow-hidden group hover:-translate-y-2 transition-all duration-300 hover:shadow-xl">
                  <div className="text-6xl font-black text-[#02154F]/5 absolute -top-4 -right-2 group-hover:text-[#FE344C]/10 transition-colors">
                    0{p.step}
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-[#02154F] text-white flex items-center justify-center font-black text-xl mb-4 shadow-md group-hover:bg-[#FE344C] transition-colors relative z-10">
                    {p.step}
                  </div>
                  <h3 className="text-lg font-bold text-[#02154F] mb-2 group-hover:text-[#FE344C] transition-colors relative z-10">{p.title}</h3>
                  <p className="text-gray-600 text-sm font-light relative z-10">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7 - FEATURES SECTION */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Features We Integrate Into <span className="text-[#FE344C]">Mobile Apps</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {appFeatures.map((res, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center space-x-3">
                  <Settings className="w-6 h-6 text-[#FE344C]" />
                  <span className="text-[#02154F] font-bold text-lg">{res}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8 - FAQ SECTION */}
        <FaqSection 
          customFaqs={pageFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common queries about Mobile App Development."
        />

        {/* SECTION 9 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Turn Your Business Idea Into A <span className="text-[#FE344C]">Powerful Mobile App</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Grow your business with a modern, scalable & high-performing mobile application developed by Scriza.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your App Project</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Phone className="w-5 h-5" />
                  <span>Get Free Consultation</span>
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
