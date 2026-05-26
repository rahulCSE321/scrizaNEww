"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Counter from "@/components/Counter";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  ShoppingCart,
  LayoutTemplate,
  Code2,
  Palette,
  Globe,
  Store,
  RefreshCcw,
  Search,
  Zap,
  Lock,
  MessageCircle,
  FormInput,
  LineChart,
  Target,
  Share2,
  Navigation,
  Star,
  Settings,
  Rocket,
  HeadphonesIcon,
  TrendingDown,
  MonitorOff,
  Clock,
  SearchX,
  UserX,
  ShieldAlert,
  Frown,
  Phone,
  PenTool,
  Image as ImageIcon,
  Type,
  ImageOff,
  MapPin,
  Sparkles,
  CheckSquare,
  Award
} from "lucide-react";

export default function LogoDesignServicePage() {
  const portfolioHighlights = [
    "Minimalist Logo Design",
    "Corporate Brand Identity",
    "Startup Logo Design",
    "Ecommerce Branding",
    "Luxury Brand Logos",
    "Typography Logo Concepts"
  ];

  const commonProblems = [
    { text: "Generic Logo Concepts", icon: Frown },
    { text: "Weak Brand Identity", icon: UserX },
    { text: "Outdated Design Style", icon: MonitorOff },
    { text: "Poor Typography Selection", icon: Type },
    { text: "Low Quality Graphics", icon: ImageOff },
    { text: "No Premium Brand Feel", icon: ShieldAlert },
    { text: "Weak Color Psychology", icon: Palette },
    { text: "Not Optimized For Social Media", icon: Share2 }
  ];

  const logoImpact = [
    "Look More Professional",
    "Create Strong First Impressions",
    "Improve Brand Recognition",
    "Build Customer Trust",
    "Increase Social Media Visibility",
    "Stand Out From Competitors",
    "Improve Marketing Consistency",
    "Create Long-Term Brand Value"
  ];

  const services = [
    { title: "Business Logo Design", desc: "Professional logo designs created to improve brand identity, customer trust & business visibility.", icon: Globe },
    { title: "Startup Logo Design", desc: "Modern branding concepts designed for startups, entrepreneurs & growing businesses.", icon: Rocket },
    { title: "Corporate Logo Design", desc: "Premium corporate logo solutions focused on professionalism & strong brand positioning.", icon: LayoutTemplate },
    { title: "Minimalist Logo Design", desc: "Clean, elegant & modern logo styles designed for contemporary brands.", icon: PenTool },
    { title: "Ecommerce Brand Logo Design", desc: "Conversion-focused branding solutions optimized for ecommerce stores & digital businesses.", icon: ShoppingCart },
    { title: "Typography Logo Design", desc: "Creative text-based logo concepts designed for memorable brand recognition.", icon: Type },
    { title: "Icon & Symbol Logo Design", desc: "Custom symbol-based logos that make your business visually recognizable.", icon: ImageIcon },
    { title: "Social Media Brand Identity", desc: "Logo designs optimized for Instagram, Facebook, YouTube & digital branding platforms.", icon: Share2 },
    { title: "Rebranding Logo Design", desc: "Transform your outdated branding into a modern & premium visual identity.", icon: RefreshCcw },
    { title: "Complete Brand Identity Design", desc: "Complete branding packages including logo design, typography, color palette & visual brand guidelines.", icon: Palette }
  ];

  const whyTrust = [
    "100% Custom Logo Concepts",
    "Modern & Premium Design Style",
    "Strategic Branding Approach",
    "Industry-Specific Creativity",
    "High Resolution Source Files",
    "Social Media Optimized Designs",
    "Fast Turnaround Time",
    "Revision Support Available",
    "Business-Focused Branding",
    "Premium Color Psychology"
  ];

  const process = [
    { step: 1, title: "Brand Discussion", desc: "Understanding your business goals, audience & branding vision." },
    { step: 2, title: "Research & Strategy", desc: "Analyzing competitors, industry trends & branding direction." },
    { step: 3, title: "Concept Creation", desc: "Designing creative logo concepts based on your business identity." },
    { step: 4, title: "Design Refinement", desc: "Improving selected concepts with typography, color psychology & visual balance." },
    { step: 5, title: "Finalization", desc: "Preparing high-quality logo files optimized for all platforms." },
    { step: 6, title: "Delivery & Support", desc: "Providing final files with branding guidance & support." }
  ];

  const industries = [
    "Restaurant Logo Design", "Real Estate Logo Design", "Healthcare Brand Design", "School & Institute Branding", 
    "Fashion Brand Logo Design", "Salon & Beauty Branding", "Gym & Fitness Logo Design", "Travel Company Branding", 
    "Tech Startup Logo Design", "Finance Company Branding", "Construction Business Branding", "Interior Design Branding", 
    "Legal Firm Logo Design", "Digital Agency Branding", "NGO Branding Solutions", "Event Company Branding", 
    "Hospitality Brand Identity", "Ecommerce Store Branding"
  ];

  const locations = [
    "Noida", "Delhi", "Mumbai", "Bangalore", "Hyderabad", "Pune", "Chennai", "Ahmedabad", "Jaipur", "Kolkata"
  ];

  const logoFaqs = [
    {
      question: "How much does logo design cost in India?",
      answer: "Logo pricing depends on design style, complexity, branding requirements & number of concepts. Scriza offers flexible logo design packages for startups, businesses & enterprises."
    },
    {
      question: "How many logo concepts will I receive?",
      answer: "The number of concepts depends on your selected package. We provide multiple creative concepts for better selection."
    },
    {
      question: "Will I receive source files?",
      answer: "Yes. We provide high-resolution logo files along with vector/source formats."
    },
    {
      question: "Can you redesign my existing logo?",
      answer: "Absolutely. We specialize in transforming outdated logos into modern & premium brand identities."
    },
    {
      question: "Will my logo work on social media?",
      answer: "Yes. All logos are optimized for websites, social media, print & digital branding platforms."
    },
    {
      question: "Do you provide complete branding solutions?",
      answer: "Yes. We offer logo design, brand identity, social media branding & complete visual identity solutions."
    },
    {
      question: "How long does logo design take?",
      answer: "Most logo projects are completed within 2–7 working days depending on complexity & revisions."
    },
    {
      question: "Why should I choose Scriza for logo design?",
      answer: "Scriza focuses on modern branding, creativity & business-driven design strategies that help businesses build memorable & professional brand identities."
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
              <Sparkles className="w-4 h-4 fill-current" />
              <span>Professional Logo Design Services</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Professional Logo Design Services <br className="hidden md:block" />
              <span className="text-[#FE344C]">That Build Strong Brands</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              Your logo is the first thing customers notice about your business. A professional logo helps your brand look trustworthy, memorable & premium from the very first impression.
              <br className="hidden md:block" /><br className="hidden md:block" />
              At Scriza, we create modern, custom & conversion-focused logo designs that help businesses stand out, build credibility & create a powerful brand identity. Whether you are a startup, local business, ecommerce brand or growing company, we design logos that connect with customers & strengthen your brand presence.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free Logo Consultation</span>
                </button>
              </Link>
              <Link href="/#portfolio">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>View Logo Portfolio</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center text-white font-bold"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Trusted By <Counter end={6438} />+ Businesses Across India</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> 100% Custom Logo Design</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Modern & Professional Branding</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Social Media Ready Files</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> High Resolution Source Files</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Fast Delivery & Support</div>
              <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Services</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - LOGO PORTFOLIO PREVIEW */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-6xl text-center">
            <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-6">Modern Logo Designs Created For Real Businesses</h2>
            <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
              We create unique logo identities designed for startups, local businesses, ecommerce brands & modern companies across multiple industries.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {portfolioHighlights.map((highlight, index) => (
                <div key={index} className="flex items-center space-x-2 bg-gray-50 border border-gray-100 py-3 px-6 rounded-full">
                  <CheckCircle2 className="w-5 h-5 text-[#FE344C]" />
                  <span className="text-[#02154F] font-bold text-sm md:text-base">{highlight}</span>
                </div>
              ))}
            </div>
            <Link href="/#portfolio">
              <button className="bg-[#02154F] text-white hover:bg-[#031d6b] font-bold py-4 px-10 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 inline-flex items-center space-x-2 text-lg">
                <Rocket className="w-5 h-5" />
                <span>Explore Full Logo Portfolio</span>
              </button>
            </Link>
          </div>
        </section>

        {/* SECTION 3 - WHY MOST BUSINESS LOGOS FAIL */}
        <section className="py-24 bg-[#010a26] relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FE344C]/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/30 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-bold text-sm uppercase tracking-wider">
                <ShieldAlert className="w-4 h-4" />
                <span>Why Most Business Logos Fail</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                Is Your Current Logo <span className="text-[#FE344C]">Hurting Your Brand Image?</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
                Many businesses struggle to build customer trust because their logo looks outdated, generic or unprofessional. Even if your products or services are excellent, a weak logo can reduce credibility & make your business easier to ignore.
              </p>
              <div className="mt-6 text-gray-300 font-medium text-lg">
                Your logo should create: <span className="text-white font-bold">trust</span>, <span className="text-white font-bold">recognition</span>, <span className="text-white font-bold">professionalism</span>, and <span className="text-white font-bold">brand recall</span> — not confusion.
              </div>
            </div>
            
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              {/* Left Column - Problems List */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
                {commonProblems.map((problem, i) => {
                  const PIcon = problem.icon;
                  return (
                    <div key={i} className="group flex items-center space-x-4 bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-[#FE344C] hover:border-[#FE344C] transition-all duration-300">
                      <div className="bg-white/10 p-2.5 rounded-lg text-[#FE344C] group-hover:text-white group-hover:bg-white/20 transition-colors shrink-0">
                        <PIcon className="w-6 h-6" strokeWidth={2} />
                      </div>
                      <span className="text-gray-300 group-hover:text-white font-medium text-lg leading-tight transition-colors">{problem.text}</span>
                    </div>
                  );
                })}
              </div>

              {/* Right Column - Text & CTA */}
              <div className="lg:col-span-5 flex flex-col justify-center h-full">
                <div className="relative mb-10 group">
                  <div className="absolute inset-0 bg-[#FE344C] rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&auto=format&fit=crop&q=80" 
                    alt="Brand Value Problem" 
                    className="w-full h-[400px] object-cover rounded-3xl border border-white/10 relative z-10 transform transition-transform duration-700 group-hover:scale-[1.02] shadow-2xl"
                  />
                </div>

                <h3 className="text-3xl font-black text-white mb-6 leading-tight">STOP LOSING <br/><span className="text-[#FE344C]">BRAND VALUE</span></h3>
                <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                  At Scriza, we create strategic logo identities designed to improve customer trust, business visibility & long-term brand recognition.
                </p>
                <Link href="/request-callback">
                  <button className="bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-5 px-10 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.3)] transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-3 w-full sm:w-auto justify-center text-lg">
                    <Phone className="w-6 h-6" />
                    <span>Request Free Logo Analysis</span>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 - WHY A PROFESSIONAL LOGO MATTERS */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="w-full md:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&auto=format&fit=crop&q=80" 
                  alt="Brand Trust Impact" 
                  className="rounded-3xl shadow-[0_0_40px_rgba(254,52,76,0.15)] border border-gray-100"
                />
              </div>
              <div className="w-full md:w-1/2">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 text-[#02154F]">
                  A Professional Logo Builds <span className="text-[#FE344C]">Customer Trust Faster</span>
                </h2>
                <p className="text-xl text-gray-600 mb-8 font-light">
                  Your logo is the foundation of your brand identity. A professionally designed logo helps your business:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {logoImpact.map((benefit, i) => (
                    <div key={i} className="flex items-center space-x-3 bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0" />
                      <span className="text-sm font-bold text-[#02154F]">{benefit}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-[#02154F] text-white p-6 rounded-2xl shadow-lg border-l-4 border-[#FE344C]">
                  <p className="font-bold text-lg mb-2">Strong brands are remembered. Weak branding gets ignored.</p>
                  <p className="text-gray-300">Your logo directly affects how customers perceive your business online.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 - PROFESSIONAL LOGO DESIGN SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Professional Logo Design <span className="text-[#FE344C]">Services in India</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              We provide creative, modern & business-focused logo design solutions tailored to your industry, audience & branding goals.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div key={index} className="group bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(254,52,76,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col sm:flex-row items-start sm:space-x-6 relative overflow-hidden text-left">
                    <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    <div className="relative z-10 w-16 h-16 shrink-0 rounded-2xl bg-[#02154F]/5 group-hover:bg-[#FE344C] transition-colors duration-500 flex items-center justify-center text-[#02154F] group-hover:text-white mb-6 sm:mb-0 shadow-sm group-hover:shadow-lg">
                      <Icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    <div className="relative z-10 flex-grow">
                      <h3 className="text-xl md:text-2xl font-bold text-[#02154F] mb-3 group-hover:text-[#FE344C] transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 font-light leading-relaxed mb-4">
                        {service.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6 - LOGO DESIGN PACKAGES */}
        <section className="py-20 bg-gray-50 border-t border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Affordable Logo Design Packages <span className="text-[#FE344C]">For Every Business</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
                Whether you are a startup, growing business or established company, we offer flexible logo design solutions tailored to your branding goals & business requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {/* Basic Package */}
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col">
                <h3 className="text-2xl font-black text-[#02154F] mb-2">Basic Logo Package</h3>
                <div className="w-12 h-1 bg-[#FE344C] mb-6"></div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {[
                    "Professional Logo Design", "Multiple Creative Concepts", "High Resolution PNG Files", 
                    "Transparent Background Files", "Social Media Compatible Design", "Fast Delivery Support"
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0 mt-0.5" />
                      <span className="text-gray-600 font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <p className="text-sm text-gray-500 font-bold uppercase mb-1">Best For:</p>
                  <p className="text-[#02154F] font-bold">Startups, local businesses & personal brands</p>
                </div>
              </div>

              {/* Standard Package */}
              <div className="bg-[#02154F] rounded-3xl p-8 border border-[#02154F] shadow-2xl transform md:-translate-y-4 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FE344C] rounded-full blur-[60px] opacity-30 pointer-events-none"></div>
                <div className="inline-block bg-[#FE344C] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 w-max">Most Popular</div>
                <h3 className="text-2xl font-black text-white mb-2 relative z-10">Standard Logo Package</h3>
                <div className="w-12 h-1 bg-[#FE344C] mb-6 relative z-10"></div>
                <ul className="space-y-4 mb-8 flex-grow relative z-10">
                  {[
                    "Premium Logo Concepts", "Vector Source Files", "Typography Selection", 
                    "Brand Color Suggestions", "Print Ready Design Files", "Social Media Branding Support", "Enhanced Brand Consistency"
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0 mt-0.5" />
                      <span className="text-gray-200 font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-white/10 p-4 rounded-xl border border-white/20 relative z-10 backdrop-blur-sm">
                  <p className="text-sm text-gray-400 font-bold uppercase mb-1">Best For:</p>
                  <p className="text-white font-bold">Growing businesses, ecommerce brands & professional companies</p>
                </div>
              </div>

              {/* Premium Package */}
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col">
                <h3 className="text-2xl font-black text-[#02154F] mb-2">Premium Brand Identity</h3>
                <div className="w-12 h-1 bg-[#FE344C] mb-6"></div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {[
                    "Complete Brand Identity Design", "Premium Custom Logo Design", "Logo Usage Guidelines", 
                    "Typography & Color System", "Social Media Branding Kit", "Business Card Branding", 
                    "High Resolution Source Files", "Full Brand Consistency Strategy"
                  ].map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0 mt-0.5" />
                      <span className="text-gray-600 font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <p className="text-sm text-gray-500 font-bold uppercase mb-1">Best For:</p>
                  <p className="text-[#02154F] font-bold">Corporate businesses, premium brands & enterprises</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Link href="/contact">
                <button className="bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-10 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 inline-flex items-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Request Custom Pricing & Consultation</span>
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 7 - WHY BUSINESSES CHOOSE SCRIZA */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Why Businesses Across India <span className="text-[#FE344C]">Trust Scriza For Logo Design</span>
                </h2>
                <p className="text-gray-600 mb-8 text-lg">
                  At Scriza, we don’t just create logos — we build visual identities designed to improve brand recognition, customer trust & long-term business growth.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2 mb-10">
                  {whyTrust.map((item, i) => (
                    <div key={i} className="flex items-center space-x-2 bg-gray-50 py-2 px-3 rounded-lg border border-gray-100">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0" />
                      <span className="text-sm font-semibold text-[#02154F]">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-[#02154F] mb-8">
                  <h4 className="text-[#02154F] font-black text-xl mb-2">RESULT-FOCUSED BRANDING</h4>
                  <p className="text-gray-600">Our goal is simple — create logo designs that make your business look premium, trustworthy & memorable.</p>
                </div>
                <Link href="/contact">
                  <button className="w-full sm:w-auto bg-gradient-to-r from-[#02154F] to-[#010a26] hover:from-[#031d6b] hover:to-[#02154F] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                    <Rocket className="w-5 h-5" />
                    <span>Talk To Our Branding Experts Today</span>
                  </button>
                </Link>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-[#FE344C] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1542744094-24638ea0b3b5?w=800&auto=format&fit=crop&q=80" 
                  alt="Team Designing Logo" 
                  className="rounded-3xl shadow-2xl border border-gray-100 relative z-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8 - CLIENT TESTIMONIALS */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-6xl text-center">
            <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-4">Businesses Love Working With Scriza</h2>
            <p className="text-xl text-gray-600 mb-12">See what our clients say about our logo design services.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Scriza created a modern logo that completely improved our brand image.",
                "Professional communication, premium concepts & fast delivery.",
                "Our social media branding looks much stronger after the logo redesign.",
                "Highly recommended for startups looking for premium branding."
              ].map((testi, index) => (
                <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                  <div className="flex space-x-1 mb-6 text-[#FE344C]">
                    {[1, 2, 3, 4, 5].map((star) => <Star key={star} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-[#02154F] font-bold text-lg leading-relaxed">"{testi}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 10 - OUR LOGO DESIGN PROCESS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>Our Process</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Our Professional <span className="text-[#FE344C]">Logo Design Process</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed">
                We follow a structured branding process to ensure every logo aligns perfectly with your business identity & customer perception.
              </p>
            </div>

            <div className="relative max-w-5xl mx-auto mt-16">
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
                        <div className="bg-gray-50 rounded-3xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(254,52,76,0.12)] border border-gray-100 hover:border-[#FE344C]/30 transition-all duration-300 relative overflow-hidden group-hover:-translate-y-2 flex flex-col bg-white">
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

        {/* SECTION 11 - INDUSTRIES WE SERVE */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-4">
              Industry-Specific Logo Design Solutions
            </h2>
            <p className="text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
              We create logo designs tailored according to your industry, customer psychology & business positioning.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {industries.map((ind, i) => (
                <div key={i} className="bg-white hover:bg-[#FE344C] hover:text-white text-gray-700 transition-colors duration-300 cursor-default border border-gray-200 py-2 px-5 rounded-full text-sm font-bold shadow-sm">
                  {ind}
                </div>
              ))}
            </div>

            <Link href="/contact">
              <button className="bg-[#02154F] hover:bg-[#031d6b] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 w-full sm:w-auto">
                📍 Looking For Industry-Specific Logo Design? Contact Scriza Today.
              </button>
            </Link>
          </div>
        </section>

        {/* SECTION 12 - SEO CONTENT SECTION */}
        <section className="py-16 bg-white border-y border-gray-100">
          <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-[#02154F] mb-6">Professional Logo Design Company in India</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Scriza is a leading logo design company in India offering custom, modern & professional branding solutions for startups, businesses & enterprises. We create strategic logo identities designed to improve customer trust, business recognition & visual brand consistency.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              From minimalist logo design & startup branding to ecommerce logo design & corporate brand identity, our team focuses on creativity, branding psychology & modern visual communication.
            </p>
            <p className="text-gray-600 leading-relaxed font-semibold">
              If you are looking for a professional logo design agency in India that combines creativity, strategy & premium branding, Scriza is your trusted branding partner.
            </p>
          </div>
        </section>

        {/* SECTION 13 & 14 - SEO LINKS & LOCATIONS */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-bold text-[#02154F] mb-6 border-b border-gray-200 pb-3">Explore Our Branding Solutions</h3>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                  {[
                    "Business Logo Design Services", "Startup Logo Design", "Corporate Logo Design", "Minimalist Logo Design", 
                    "Modern Logo Design", "Luxury Brand Logo Design", "Custom Brand Identity Design", "Typography Logo Design", 
                    "Ecommerce Branding Solutions", "Social Media Branding Services", "Professional Branding Solutions", 
                    "Visual Identity Design", "Creative Logo Design", "Premium Branding Services", "Digital Brand Identity", 
                    "Business Branding Solutions", "Graphic Design Services", "Brand Strategy Solutions", 
                    "Conversion-Focused Branding", "Modern Visual Identity Services"
                  ].map((link, i) => (
                    <a key={i} href="#" className="hover:text-[#FE344C]">{link}</a>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#02154F] mb-6 border-b border-gray-200 pb-3">Logo Design Services Across India</h3>
                <p className="text-gray-600 text-sm mb-4">Scriza provides professional logo design services across major cities & business hubs in India.</p>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-8">
                  {locations.map(loc => (
                    <a key={loc} href="#" className="hover:text-[#FE344C]">Logo Design Company in {loc}</a>
                  ))}
                </div>
                <Link href="/contact">
                  <button className="bg-[#02154F] text-white hover:bg-[#FE344C] font-bold py-3 px-6 rounded-lg transition-colors duration-300 w-full text-center">
                    📞 Looking For Professional Logo Designers Near You? Contact Scriza Today.
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FaqSection 
          customFaqs={logoFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Find answers to common questions about our logo design packages, processes, and delivery."
        />

        {/* SECTION 15 - FINAL CTA */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Build A Brand <span className="text-[#FE344C]">Customers Remember?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-4 max-w-3xl mx-auto font-light leading-relaxed">
              Your logo should not just look attractive — it should help your business build trust, recognition & long-term brand value.
            </p>
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              At Scriza, we create modern, memorable & conversion-focused logo designs designed for real business growth.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <MessageCircle className="w-5 h-5" />
                  <span>Talk To Our Branding Experts</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Phone className="w-5 h-5" />
                  <span>Request Callback</span>
                </button>
              </Link>
            </div>

            <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12">
              <a href="mailto:sales@scriza.in" className="flex items-center space-x-3 group hover:-translate-y-1 transition-transform">
                <div className="bg-white/10 p-3 rounded-full group-hover:bg-[#FE344C]/20 transition-colors">
                  <span className="text-2xl">📧</span>
                </div>
                <span className="text-gray-200 font-medium text-lg">sales@scriza.in</span>
              </a>
              <a href="tel:+919116011899" className="flex items-center space-x-3 group hover:-translate-y-1 transition-transform">
                <div className="bg-white/10 p-3 rounded-full group-hover:bg-[#FE344C]/20 transition-colors">
                  <span className="text-2xl">📞</span>
                </div>
                <span className="text-gray-200 font-medium text-lg">+91-9116011899</span>
              </a>
              <a href="https://scriza.in" target="_blank" rel="noreferrer" className="flex items-center space-x-3 group hover:-translate-y-1 transition-transform">
                <div className="bg-white/10 p-3 rounded-full group-hover:bg-[#FE344C]/20 transition-colors">
                  <span className="text-2xl">🌐</span>
                </div>
                <span className="text-gray-200 font-medium text-lg">Scriza Technologies</span>
              </a>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
