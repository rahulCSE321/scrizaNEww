"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  Target,
  TrendingUp,
  Rocket,
  Check,
  Globe,
  LayoutTemplate,
  ShieldCheck,
  Settings,
  Users,
  BarChart3,
  ShoppingCart,
  CreditCard,
  Package,
  Truck,
  Search,
  Smartphone,
  Store
} from "lucide-react";

export default function EcommercePage() {
  const services = [
    { title: "Custom Online Store Development", desc: "Professional online stores designed according to your business requirements.", icon: Store },
    { title: "Multi-Vendor eCommerce Platforms", desc: "Marketplace solutions for businesses managing multiple sellers & vendors.", icon: Users },
    { title: "Mobile-Friendly Shopping Experience", desc: "Responsive web applications optimized for mobile, tablet & desktop users.", icon: Smartphone },
    { title: "Payment Gateway Integration", desc: "Secure online payment systems for smooth customer transactions.", icon: CreditCard },
    { title: "Product & Inventory Management", desc: "Manage products, categories, stock & pricing efficiently.", icon: Package },
    { title: "Order & Delivery Management", desc: "Track customer orders, shipping & delivery status easily.", icon: Truck },
    { title: "SEO Optimized eCommerce Websites", desc: "Search-engine-friendly online stores designed for better Google visibility.", icon: Search },
    { title: "Maintenance & Technical Support", desc: "Continuous updates, monitoring & support for smooth business operations.", icon: Settings }
  ];

  const whyChoose = [
    { title: "High-Quality Store Design", desc: "Modern, attractive & conversion-focused online shopping experiences." },
    { title: "Fast & Secure Technology", desc: "Performance-driven web applications with advanced security features." },
    { title: "Business-Focused Solutions", desc: "eCommerce platforms developed to improve sales & customer engagement." },
    { title: "Scalable Development", desc: "Online stores designed for future business growth & expansion." },
    { title: "PAN India Service Support", desc: "Helping businesses across India build successful online stores." }
  ];

  const features = [
    "Product Management System", "Shopping Cart & Checkout",
    "Secure Payment Integration", "Customer Account Management",
    "Order Tracking System", "Coupon & Discount Features",
    "Analytics & Sales Reports", "Admin Dashboard Management"
  ];

  const industries = [
    "Fashion & Clothing Stores", "Electronics Businesses", "Grocery & FMCG Brands",
    "Furniture & Home Decor", "Beauty & Cosmetic Brands", "Healthcare & Pharmacy Stores",
    "Food & Beverage Businesses", "Startups & Retail Brands"
  ];

  const process = [
    { step: 1, title: "Business Requirement Analysis", desc: "Understanding your products, customers & business goals." },
    { step: 2, title: "Store Planning & UI/UX Design", desc: "Creating modern shopping layouts & user experiences." },
    { step: 3, title: "Web Application Development", desc: "Building secure & scalable eCommerce platforms." },
    { step: 4, title: "Testing & Launch", desc: "Quality testing & successful online store deployment." },
    { step: 5, title: "Maintenance & Growth Support", desc: "Continuous technical support & performance optimization." }
  ];

  const benefits = [
    "Sell Products 24/7", "Reach More Customers Online",
    "Increase Business Revenue", "Improve Customer Experience", "Build Brand Credibility"
  ];

  const pageFaqs = [
    { question: "What is an eCommerce web application?", answer: "An eCommerce web application is an online platform where businesses can sell products or services digitally." },
    { question: "Can you build custom online stores?", answer: "Yes, we develop fully customized eCommerce websites according to business requirements." },
    { question: "Is the online store mobile-friendly?", answer: "Yes, all our eCommerce applications are optimized for mobile, tablet & desktop devices." },
    { question: "Do you integrate payment gateways?", answer: "Yes, we integrate secure payment systems for smooth online transactions." },
    { question: "Do you provide eCommerce development services across India?", answer: "Yes, Scriza provides eCommerce web application development & support PAN India." }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <Header />
      <main className="flex-grow pb-12">

        {/* SECTION 1 — HERO */}
        <section className="bg-[#02154F] text-white py-20 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>
          <div className="container mx-auto px-4 relative z-10 max-w-6xl text-center">
            <div className="inline-flex items-center space-x-2 bg-[#FE344C]/20 text-[#FE344C] px-4 py-1.5 rounded-full mb-6 font-semibold text-sm border border-[#FE344C]/30 shadow-[0_0_15px_rgba(254,52,76,0.2)]">
              <ShoppingCart className="w-4 h-4 animate-pulse" />
              <span>eCommerce Development</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              eCommerce Web Applications That <br className="hidden md:block" />
              <span className="text-[#FE344C]">Increase Sales & Grow Your Business</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              At Scriza, we create high-quality, fast & scalable eCommerce web applications designed for startups, retailers, brands & business owners. Build a powerful online store that delivers smooth shopping experiences, increases customer trust & helps grow your sales across India.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300">
                  Get Free eCommerce Consultation
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Start Your Online Store</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <a href="https://wa.me/919116011899" target="_blank" rel="noopener noreferrer">
                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>Talk To eCommerce Experts</span>
                </button>
              </a>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><Store className="w-5 h-5 text-[#FE344C] mr-2" /> Custom eCommerce Web Applications</div>
              <div className="flex items-center"><Smartphone className="w-5 h-5 text-[#FE344C] mr-2" /> Mobile-Friendly Online Stores</div>
              <div className="flex items-center"><CreditCard className="w-5 h-5 text-[#FE344C] mr-2" /> Secure Payment Integration</div>
              <div className="flex items-center"><Search className="w-5 h-5 text-[#FE344C] mr-2" /> SEO Optimized Websites</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Development Support</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — WHY ECOMMERCE MATTERS */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&auto=format&fit=crop&q=80" alt="eCommerce Shopping" className="rounded-3xl shadow-2xl border border-gray-200 relative z-10" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Your Customers Shop Online — <span className="text-[#FE344C]">Your Business Should Too</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">Modern customers prefer online shopping because it is fast, convenient & accessible anytime. Without a professional online store, businesses miss opportunities to generate sales & build brand visibility.</p>
                <p className="text-gray-600 mb-6 text-lg">Scriza develops modern eCommerce web applications that help business owners sell products online, manage operations efficiently & create better shopping experiences for customers.</p>
                <p className="text-[#02154F] font-bold text-lg mb-6">BENEFITS OF eCOMMERCE WEB APPLICATIONS:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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

        {/* SECTION 3 — SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Complete eCommerce Web Application <span className="text-[#FE344C]">Solutions</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div key={index} className="group bg-gray-50 p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    <div className="relative z-10 w-16 h-16 shrink-0 rounded-2xl bg-white border border-gray-200 group-hover:bg-[#FE344C] group-hover:border-[#FE344C] transition-colors duration-500 flex items-center justify-center text-[#02154F] group-hover:text-white mb-6 shadow-sm">
                      <Icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    <div className="relative z-10">
                      <h3 className="text-lg font-bold text-[#02154F] mb-3 group-hover:text-[#FE344C] transition-colors duration-300">{service.title}</h3>
                      <p className="text-gray-600 text-sm font-light leading-relaxed">{service.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4 — WHY CHOOSE SCRIZA */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Why Businesses Choose Scriza For <span className="text-[#FE344C]">eCommerce Development</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChoose.map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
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

        {/* SECTION 5 — FEATURES */}
        <section className="py-20 bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Powerful Features Included In <span className="text-[#FE344C]">eCommerce Applications</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feat, i) => (
                <div key={i} className="bg-gray-50 p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-3 hover:shadow-md hover:border-[#FE344C]/30 transition-all">
                  <div className="w-8 h-8 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  <span className="text-[#02154F] font-semibold">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6 — INDUSTRIES */}
        <section className="py-20 bg-[#02154F] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
              eCommerce Solutions For <span className="text-[#FE344C]">Every Business</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mt-12">
              {industries.map((ind, i) => (
                <div key={i} className="bg-white/10 hover:bg-[#FE344C] border border-white/20 py-3 px-6 rounded-full text-base font-bold shadow-lg backdrop-blur-sm transition-all duration-300 cursor-default">{ind}</div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7 — PROCESS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-[#02154F] mb-6">
                Our eCommerce <span className="text-[#FE344C]">Development Process</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {process.map((p, i) => (
                <div key={i} className="bg-gray-50 rounded-3xl p-6 border border-gray-100 relative overflow-hidden group hover:-translate-y-2 transition-all duration-300 hover:shadow-xl text-center">
                  <div className="text-6xl font-black text-[#02154F]/5 absolute -top-4 -right-2 group-hover:text-[#FE344C]/10 transition-colors">0{p.step}</div>
                  <div className="w-12 h-12 rounded-2xl bg-[#02154F] text-white flex items-center justify-center font-black text-xl mb-4 shadow-md group-hover:bg-[#FE344C] transition-colors relative z-10 mx-auto">{p.step}</div>
                  <h3 className="text-base font-bold text-[#02154F] mb-2 group-hover:text-[#FE344C] transition-colors relative z-10">{p.title}</h3>
                  <p className="text-gray-600 text-sm font-light relative z-10">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8 — SEO CONTENT */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-6">
              High-Quality eCommerce Web Applications For <span className="text-[#FE344C]">Modern Businesses</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Scriza provides advanced eCommerce web application development services for startups, retailers, wholesalers & business owners looking to sell products online. Our custom online stores are designed with modern UI/UX, secure payment systems, mobile responsiveness & SEO-friendly architecture to help businesses increase online sales & customer engagement.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Whether you need a small online store or a large multi-vendor marketplace, Scriza delivers scalable eCommerce solutions designed for business growth & long-term digital success.
            </p>
          </div>
        </section>

        {/* SECTION 9 — FAQ */}
        <FaqSection customFaqs={pageFaqs} customTitle="Frequently Asked" customHighlight="Questions" customSubtitle="Find answers to common queries about eCommerce Web Application Development." />

        {/* SECTION 10 — FINAL CTA */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Launch A Powerful Online Store <span className="text-[#FE344C]">With Scriza</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Grow your business online with high-quality eCommerce web applications designed to increase sales, improve customer experience & build your brand digitally.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Book Free eCommerce Consultation</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Phone className="w-5 h-5" />
                  <span>Build Your eCommerce Platform</span>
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
