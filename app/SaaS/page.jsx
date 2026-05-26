"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    Cpu, Phone, TrendingUp, CheckCircle2, XCircle,
    Monitor, Search, Megaphone, ShieldCheck, Target, Zap,
    MessageCircle, PenTool, Database, HelpCircle, ArrowRight,
    MapPin, Layout, Code, Server, UserCheck
} from "lucide-react";

export default function SaasSolutionsPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans bg-gray-50">
            <Header />

            <main className="flex-grow">

                {/* SECTION 1: HERO */}
                <section className="bg-[#02154F] text-white py-20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>

                    <div className="container mx-auto px-4 relative z-10 max-w-6xl">
                        <span className="inline-block bg-[#FE344C]/20 text-[#FE344C] font-bold px-4 py-1.5 rounded-full text-sm mb-6 border border-[#FE344C]/30 uppercase tracking-wider flex items-center w-fit space-x-2">
                            <Cpu className="w-4 h-4" />
                            <span>SaaS Digital Solutions In Noida, Delhi NCR & India</span>
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-5xl">
                            Scale Your SaaS Business With <span className="text-[#FE344C]">Smart Digital Growth</span> & High-Converting Technology Solutions
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-8">
                            In today’s competitive SaaS market, having a great software product is not enough. Your SaaS business needs strong branding, high-converting user experience, SEO visibility & scalable growth systems to attract users and increase subscriptions.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help SaaS companies build a powerful digital presence through SaaS website development, UI/UX design, SEO, AEO, GEO, product branding & performance-driven marketing strategies. Whether you are a SaaS Startup, B2B SaaS Company, CRM Platform, HRMS Software Brand, ERP Solution Provider, AI SaaS Platform, Cloud-Based Software Company, or Subscription-Based Tech Business — Scriza helps SaaS businesses improve visibility, generate qualified leads & scale user growth across Noida, Delhi NCR & India.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Monitor className="w-5 h-5" />
                                    <span>Book Free SaaS Consultation</span>
                                </button>
                            </Link>
                            <Link href="/callback">
                                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Phone className="w-5 h-5" />
                                    <span>Request Callback</span>
                                </button>
                            </Link>
                            <Link href="https://wa.me/yourwhatsappnumber">
                                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe57] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <MessageCircle className="w-5 h-5" />
                                    <span>Chat On WhatsApp</span>
                                </button>
                            </Link>
                            <Link href="/leads">
                                <button className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold py-4 px-8 rounded-full transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <TrendingUp className="w-5 h-5" />
                                    <span>Increase SaaS Leads & Subscriptions</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 border-t border-white/20 pt-8">
                            {[
                                "SaaS Industry-Focused",
                                "SEO, AEO & GEO Optimized",
                                "High-Converting Web Design",
                                "SaaS UI/UX Specialists",
                                "Lead Generation Driven",
                                "Trusted By Tech Startups"
                            ].map((point, i) => (
                                <div key={i} className="flex items-start space-x-2 text-xs md:text-sm text-gray-300 font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span>{point}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 2: COMMON CHALLENGES */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-4">
                                Scaling A SaaS Business Online Is More Competitive Than Ever
                            </h2>
                            <p className="text-gray-600">
                                Today’s users compare SaaS platforms online before booking demos, starting trials, or purchasing subscriptions. Without a strong digital growth strategy, SaaS businesses often struggle to scale consistently.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
                            {[
                                "Low demo bookings despite strong software features",
                                "Poor Google & AI search visibility",
                                "Weak SaaS branding & positioning",
                                "High customer acquisition cost (CAC)",
                                "Low website conversion rates",
                                "Poor onboarding experience",
                                "Weak product UI/UX architecture",
                                "Competitors ranking higher online",
                                "Low organic traffic & lead generation",
                                "Difficulty building customer trust online"
                            ].map((challenge, i) => (
                                <div key={i} className="flex items-start space-x-3 bg-red-50/50 p-4 rounded-xl border border-red-100">
                                    <XCircle className="w-5 h-5 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700 font-medium text-sm md:text-base">{challenge}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-[#02154F] p-8 rounded-2xl text-white text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/absurdity.png')] opacity-5"></div>
                            <h3 className="text-2xl font-bold mb-4 relative z-10">That’s Where Scriza Helps SaaS Brands Grow Faster</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 relative z-10">
                                {[
                                    "Generate high-quality leads", "Improve Google & AI reach",
                                    "Increase demo bookings", "Create modern tech branding",
                                    "Refine onboarding flows", "Build high-converting sites",
                                    "Scale acquisition architecture"
                                ].map((item, i) => (
                                    <div key={i} className="bg-white/10 p-3 rounded-lg border border-white/10 flex items-center justify-center text-center">
                                        <span className="text-xs md:text-sm font-semibold text-gray-200">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: WHY MODERN USERS TRUST DIGITAL-FIRST SAAS BRANDS */}
                <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl font-black text-[#02154F] mb-6">
                                    Your Online Presence Influences User Decisions
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    A strong digital experience builds confidence before users even request a demo or register for a free trial. Today’s software users trust SaaS businesses that:
                                </p>
                                <div className="space-y-3">
                                    {[
                                        "Appear on Google Search & AI engines seamlessly",
                                        "Have modern, secure & professional websites",
                                        "Clearly explain software features & visual values",
                                        "Provide clear & smooth onboarding paths",
                                        "Showcase verified testimonials & enterprise case studies",
                                        "Maintain strong online brand credibility"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-3 text-sm md:text-base font-semibold text-gray-800">
                                            <ShieldCheck className="w-5 h-5 text-[#FE344C] flex-shrink-0" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                                <h3 className="text-xl font-bold text-[#02154F] mb-6">At Scriza, we help SaaS businesses build:</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { title: "Better User Engagement", desc: "Interactive presentation layers that clearly connect product features to user business value." },
                                        { title: "Stronger Online Authority", desc: "Clean deployment frameworks designed to project market leadership and technical superiority." },
                                        { title: "Higher Signup Conversion", desc: "Streamlined conversion pathways engineered to boost free trial and high-tier demo metrics." },
                                        { title: "Long-Term SaaS Brand Trust", desc: "Positioning your application suite as the benchmark choice across regional and global spaces." }
                                    ].map((block, i) => (
                                        <div key={i} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                            <h4 className="font-bold text-[#02154F] text-sm mb-1">{block.title}</h4>
                                            <p className="text-xs text-gray-500">{block.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 4: COMPLETE DIGITAL SOLUTIONS */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-black text-[#02154F] mb-4">
                                Complete Digital Solutions For SaaS Businesses
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">Everything Your SaaS Business Needs To Scale Online</p>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto mt-4"></div>
                        </div>

                        <div className="space-y-16">
                            {/* Solution 1: SaaS Web Dev */}
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                                <div className="lg:col-span-1">
                                    <Code className="w-12 h-12 text-[#FE344C] mb-4" />
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">SaaS Website Development</h3>
                                    <p className="text-gray-600 text-sm mb-4">High-Converting SaaS Websites Designed To Increase Signups. We build technical marketing environments optimized for product demonstration conversion paths.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Looking For A High-Converting SaaS Website?</p>
                                        <Link href="/contact" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Talk To Our SaaS Website Experts
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { t: "Optimization Focus", l: ["Mobile responsiveness", "Fast loading performance", "Demo & trial conversion", "SEO ranking structure", "SaaS UI/UX optimization", "User-focused experience"] },
                                        { t: "Features Include", l: ["SaaS Landing Pages", "Feature Showcase Sections", "Demo Booking Forms", "Pricing Architecture Grid", "Product Walkthrough Blocks", "SEO-Friendly Structure", "Secure Contact Elements", "Conversion-Focused UI/UX"] }
                                    ].map((group, idx) => (
                                        <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100">
                                            <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">{group.t}</h4>
                                            <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                                {group.l.map((li, lIdx) => <li key={lIdx}>✔ {li}</li>)}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Solution 2: SEO, AEO & GEO */}
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                                <div className="lg:col-span-1">
                                    <Search className="w-12 h-12 text-[#FE344C] mb-4" />
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">SaaS SEO, AEO & GEO Services</h3>
                                    <p className="text-gray-600 text-sm mb-4">Improve Your Visibility On Google & AI Search Platforms. Claim vital positioning models where enterprise buyers run platform discoveries.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Want More SaaS Leads From Google Search?</p>
                                        <Link href="/seo-consultation" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Book Free SaaS SEO Consultation
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Target Visibility Channels</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Google Search Results</li>
                                            <li>✔ AI Overviews (SGE)</li>
                                            <li>✔ ChatGPT & Gemini Discovery</li>
                                            <li>✔ Voice Search Systems</li>
                                            <li>✔ Featured Snippets</li>
                                            <li>✔ SaaS Comparison Frameworks</li>
                                        </ul>
                                        <div className="mt-4 pt-3 border-t border-gray-100 text-xs italic text-gray-500">
                                            Search paths: “Best HRMS software”, “CRM software for startups”, “Project management SaaS platform”, “AI automation tools”
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Our SEO Services Include</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Technical & SaaS Optimization</li>
                                            <li>✔ Detailed Keyword Research</li>
                                            <li>✔ Content Framework Strategies</li>
                                            <li>✔ AEO & GEO Architecture Execution</li>
                                            <li>✔ SaaS Blog Deep Tuning</li>
                                            <li>✔ Schema Markup Injection</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Solution 3: Performance, UI/UX, Branding & Systems */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Megaphone className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">SaaS Performance Marketing</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Reach More Qualified Users Through Smart Advertising Campaigns configured for demo signups, lower CAC indices, and enterprise lead capture funnels.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Google Ads & Data-Driven LinkedIn Campaigns</li>
                                        <li>✔ Meta Retargeting & Specialized Funnels</li>
                                        <li>✔ Scalable Product Lead Generation Pipelines</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Layout className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">SaaS UI/UX Design Services</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Improve Product Experience & User Engagement. Application layout structures directly govern retention and long term MRR expansion metrics.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ SaaS Dashboard & Comprehensive Web App Layouts</li>
                                        <li>✔ Onboarding Flows & Mobile App UI Setups</li>
                                        <li>✔ Design Systems & Product Experience Optimization</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <PenTool className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">SaaS Branding & Creative Design</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Create A Professional SaaS Brand Identity. Ensure product interfaces reflect market leadership parameters cleanly.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ SaaS Logo & Complete Tech Brand Identity</li>
                                        <li>✔ Premium Product Walkthroughs & Pitch Deck Systems</li>
                                        <li>✔ Social Media Creatives & Full UI Asset Uniformity</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Database className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Lead Management & Automation</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Simplify Lead Generation & User Management. Incorporate enterprise backend communication channels smoothly.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Comprehensive CRM Integration & Email Automation</li>
                                        <li>✔ Lead Tracking & Strategic WhatsApp Automations</li>
                                        <li>✔ Follow-Up Systems & Multi-Step User Funnel Tuning</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 5: WHY SAAS BUSINESSES CHOOSE SCRIZA */}
                <section className="py-20 bg-[#02154F] text-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-black mb-6">
                                    Digital Solutions Built Around SaaS Growth & User Experience
                                </h2>
                                <p className="text-gray-300 mb-8">
                                    SaaS marketing is not just about visibility — it is about trust, onboarding mechanics & conversion optimization. Unlike generic agencies, we work inside conversion architectures suited for software ecosystems.
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        "SaaS user psychology",
                                        "Product-led growth strategy",
                                        "Conversion-focused design",
                                        "SaaS onboarding optimization",
                                        "Technical SaaS SEO systems",
                                        "B2B software marketing logic"
                                    ].map((point, i) => (
                                        <div key={i} className="flex items-center space-x-2">
                                            <Target className="w-5 h-5 text-[#FE344C]" />
                                            <span className="text-sm font-medium">{point}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white/10 p-8 rounded-2xl border border-white/20">
                                <h3 className="text-xl font-bold mb-6">Our SaaS-focused strategies help businesses:</h3>
                                <ul className="space-y-4">
                                    {[
                                        "Build stronger user confidence",
                                        "Improve SaaS visibility online",
                                        "Increase demo bookings & signups",
                                        "Improve user onboarding experiences",
                                        "Create premium SaaS branding footprints",
                                        "Build highly scalable acquisition tracks"
                                    ].map((benefit, i) => (
                                        <li key={i} className="flex items-start space-x-3">
                                            <CheckCircle2 className="w-5 h-5 text-[#FE344C] mt-0.5" />
                                            <span className="text-gray-200">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 6 & 7: AGENCY IN NOIDA & WHO CAN BENEFIT */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-4">
                                SaaS Digital Agency In Noida
                            </h2>
                            <p className="text-gray-600">
                                Helping SaaS Businesses Grow Across India. Scriza is a trusted technology marketing company in Noida helping cloud infrastructures map pipeline lead tracking, product conversion systems, and search authority.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 mb-12">
                            <h3 className="text-xl font-bold text-[#02154F] mb-6 text-center">Who Can Benefit From Our SaaS Solutions?</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {[
                                    { name: "SaaS Startups", icon: Zap }, { name: "HRMS Platforms", icon: UserCheck },
                                    { name: "CRM Providers", icon: Server }, { name: "ERP Providers", icon: Database },
                                    { name: "AI SaaS Businesses", icon: Cpu }, { icon: Monitor, name: "Productivity Tools" },
                                    { name: "Cloud Platforms", icon: Server }, { name: "FinTech SaaS Brands", icon: ShieldCheck },
                                    { name: "Subscription Software", icon: Code }, { name: "Multi-Product Brands", icon: MapPin }
                                ].map((type, i) => (
                                    <div key={i} className="bg-white p-3 rounded-lg border border-gray-200 text-center shadow-sm flex flex-col items-center justify-center space-y-1">
                                        <type.icon className="w-4 h-4 text-[#FE344C]" />
                                        <span className="text-xs md:text-sm font-semibold text-gray-700">{type.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 8 & 9: WHY PREFER SCRIZA & PROCESS */}
                <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                            {/* Section 8 */}
                            <div>
                                <h2 className="text-3xl font-black text-[#02154F] mb-4">
                                    More Than A Service Provider
                                </h2>
                                <p className="text-gray-600 mb-8 font-medium">Your Long-Term SaaS Growth Partner</p>
                                <div className="space-y-4">
                                    {[
                                        "Dedicated SaaS Marketing Experts",
                                        "High-Converting SaaS Website Layouts",
                                        "SEO, AEO & GEO Digital Tuning",
                                        "Technical SaaS UI/UX Architecture Expertise",
                                        "Better Product Signup Conversion Blueprints",
                                        "Fast Communication Frameworks",
                                        "Transparent Pipeline Analytics Reporting",
                                        "Long-Term Digital Growth Support"
                                    ].map((perk, i) => (
                                        <div key={i} className="flex items-center space-x-3 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                            <Zap className="w-5 h-5 text-[#FE344C] flex-shrink-0" />
                                            <span className="text-gray-800 font-semibold text-sm">{perk}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Section 9 */}
                            <div>
                                <h2 className="text-3xl font-black text-[#02154F] mb-4">
                                    Our SaaS Business Growth Process
                                </h2>
                                <p className="text-gray-600 mb-8 font-medium">Simple, Strategic & Performance-Focused Workflow</p>
                                <div className="space-y-6">
                                    {[
                                        { step: "1", title: "SaaS Business Analysis", desc: "We map your product capabilities, specific target demographics & ultimate pipeline scaling objectives." },
                                        { step: "2", title: "Strategy & Planning", desc: "Our specialists outline custom tech-acquisition campaigns built directly around product-led models." },
                                        { step: "3", title: "Design, Development & Marketing", desc: "We implement optimized landers, high-end dashboard mockups, and launch active acquisition funnels." },
                                        { step: "4", title: "Optimization & Scaling", desc: "Continuous metric adjustments to lower CAC, elevate LTV tracking points, and build search footprints." },
                                        { step: "5", title: "Long-Term Digital Support", desc: "Helping your product stack scale with steady feature promotions, layout tuning, and ongoing support." }
                                    ].map((process, i) => (
                                        <div key={i} className="flex items-start space-x-4">
                                            <div className="w-10 h-10 rounded-full bg-[#02154F] text-white flex items-center justify-center font-bold flex-shrink-0 shadow-md">
                                                {process.step}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-[#02154F] text-lg">{process.title}</h4>
                                                <p className="text-sm text-gray-600">{process.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 10: FAQS */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-4">Frequently Asked Questions</h2>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto mt-4"></div>
                        </div>
                        <div className="space-y-4">
                            {[
                                { q: "Why is digital marketing important for SaaS businesses?", a: "Digital marketing helps SaaS businesses improve visibility, generate more qualified leads & increase subscriptions online." },
                                { q: "Does Scriza provide SaaS website development?", a: "Yes, Scriza develops high-converting SaaS websites with demo booking systems, feature showcase sections & SEO-friendly structure." },
                                { q: "What is SaaS SEO?", a: "SaaS SEO improves your visibility on Google Search & AI-powered search platforms when users search for software solutions online." },
                                { q: "What are AEO & GEO in SaaS marketing?", a: "AEO helps SaaS businesses appear in AI-generated answers & featured snippets, while GEO improves visibility in AI-powered search platforms like ChatGPT & Gemini." },
                                { q: "Can Scriza help SaaS businesses generate more demo bookings?", a: "Yes, we provide SaaS-focused SEO, advertising & conversion optimization strategies designed to improve signup & demo conversion rates." },
                                { q: "Do you provide SaaS digital solutions across India?", a: "Yes, Scriza provides SaaS-focused digital solutions across Noida, Delhi NCR & India." }
                            ].map((faq, i) => (
                                <div key={i} className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                                    <h4 className="font-bold text-[#02154F] flex items-center space-x-2 mb-2">
                                        <HelpCircle className="w-5 h-5 text-[#FE344C]" />
                                        <span>{faq.q}</span>
                                    </h4>
                                    <p className="text-gray-600 text-sm ml-7">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 11: FINAL CTA */}
                <section className="bg-[#02154F] py-20 text-white text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
                    <div className="container mx-auto px-4 max-w-5xl relative z-10">
                        <h2 className="text-4xl md:text-5xl font-black mb-6">
                            Ready To Scale Your SaaS Business Online?
                        </h2>
                        <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto font-light">
                            Let’s create high-performing digital solutions that help your SaaS business improve visibility, attract qualified users & increase subscriptions.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <span className="text-lg">🔥 Book Free SaaS Consultation</span>
                                </button>
                            </Link>
                            <Link href="/callback">
                                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Phone className="w-5 h-5" />
                                    <span>Request Callback</span>
                                </button>
                            </Link>
                            <Link href="https://wa.me/yourwhatsappnumber">
                                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe57] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <MessageCircle className="w-5 h-5" />
                                    <span>Chat On WhatsApp</span>
                                </button>
                            </Link>
                        </div>

                        <Link href="/start">
                            <button className="text-white border-b border-[#FE344C] pb-1 hover:text-[#FE344C] transition-colors flex items-center justify-center space-x-2 mx-auto mb-16 text-lg font-bold">
                                <span>🚀 Start Growing Your SaaS Business</span>
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </Link>

                        <div className="border-t border-white/20 pt-10">
                            <h4 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-6">Why Businesses Trust Scriza</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8 text-left text-xs md:text-sm font-medium text-gray-300">
                                {[
                                    "SaaS Industry-Focused", "SEO, AEO & GEO Optimized",
                                    "SaaS Growth & UI/UX Experts", "Dedicated Support Team",
                                    "Conversion-Focused SaaS Systems", "Trusted Across India"
                                ].map((trust, i) => (
                                    <div key={i} className="flex items-center space-x-2 justify-center lg:justify-start">
                                        <CheckCircle2 className="w-4 h-4 text-[#FE344C]" />
                                        <span>{trust}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs text-gray-500 font-bold tracking-widest uppercase">
                                SaaS Growth Solutions • Technical SEO Experts • User Acquisition Specialists • Long-Term Digital Growth Partner
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}