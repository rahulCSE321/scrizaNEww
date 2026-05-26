"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    Shield, Phone, TrendingUp, CheckCircle2, XCircle,
    Monitor, Search, Megaphone, ShieldCheck, Target, Zap,
    MessageCircle, PenTool, Database, HelpCircle, ArrowRight,
    MapPin, Layout, Code, Server, UserCheck, Linkedin, Cpu
} from "lucide-react";

export default function CybersecuritySolutionsPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans bg-gray-50">
            <Header />

            <main className="flex-grow">

                {/* SECTION 1: HERO */}
                <section className="bg-[#03091e] text-white py-20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-15"></div>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[160px] opacity-15 pointer-events-none"></div>

                    <div className="container mx-auto px-4 relative z-10 max-w-6xl">
                        <span className="inline-block bg-[#FE344C]/10 text-[#FE344C] font-bold px-4 py-1.5 rounded-full text-xs md:text-sm mb-6 border border-[#FE344C]/30 uppercase tracking-widest flex items-center w-fit space-x-2">
                            <Shield className="w-4 h-4 text-[#FE344C]" />
                            <span>Cybersecurity Digital Solutions In Noida, Delhi NCR & India</span>
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-5xl">
                            Build Trust, Generate Security Leads & <span className="text-[#FE344C]">Grow Your Cybersecurity Business</span> Online
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-8">
                            Today’s businesses search online before choosing a cybersecurity company, IT security consultant, or managed security service provider. If your business is not visible, trusted, and professionally presented, clients choose competitors who appear more authoritative digitally.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help cybersecurity businesses build a powerful digital presence through high-converting cybersecurity websites, technical SEO, branding, lead generation, and performance-driven growth strategies. Whether you are a Cybersecurity Company, IT Security Consultant, SOC Service Provider, Ethical Hacking Firm, Cloud Security Company, Data Protection Service Provider, Network Security Company, or Managed Security Services Provider (MSSP) — Scriza helps you improve visibility, build authority, and generate high-quality B2B leads across Noida, Delhi NCR, and India.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-12">
                            <Link href="/consultation" className="w-full sm:w-auto">
                                <button className="w-full bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Shield className="w-5 h-5" />
                                    <span>🛡️ Book Free Cybersecurity Consultation</span>
                                </button>
                            </Link>
                            <Link href="/callback" className="w-full sm:w-auto">
                                <button className="w-full bg-white hover:bg-gray-100 text-[#03091e] font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Phone className="w-5 h-5 text-[#03091e]" />
                                    <span>Request Callback</span>
                                </button>
                            </Link>
                            <Link href="https://wa.me/yourwhatsappnumber" className="w-full sm:w-auto">
                                <button className="w-full bg-[#25D366] hover:bg-[#1ebe57] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <MessageCircle className="w-5 h-5" />
                                    <span>Chat On WhatsApp</span>
                                </button>
                            </Link>
                            <Link href="/leads" className="w-full sm:w-auto">
                                <button className="w-full bg-transparent border-2 border-white/30 hover:bg-white/10 text-white font-bold py-4 px-8 rounded-full transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <TrendingUp className="w-5 h-5 text-[#FE344C]" />
                                    <span>Generate More Security Leads</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 border-t border-white/10 pt-8">
                            {[
                                "Cybersecurity Industry Focused",
                                "SEO, AEO & GEO Optimized",
                                "High-Converting Website Design",
                                "B2B Lead Generation Experts",
                                "Technical Branding & UI/UX",
                                "Trusted Across India"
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
                            <h2 className="text-3xl md:text-4xl font-black text-[#03091e] mb-4">
                                Growing A Cybersecurity Business Online Is More Competitive Than Ever
                            </h2>
                            <p className="text-gray-600">
                                Today’s enterprise buyers compare cybersecurity providers online before requesting high-value security consultations, penetration tests, or virtual CISO operations.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
                            {[
                                "Low B2B inquiries despite strong technical expertise",
                                "Poor Google visibility for highly technical cybersecurity keywords",
                                "Weak online authority, certification display & trust signals",
                                "Outdated or highly technical websites that don’t convert corporate leads",
                                "Difficulty explaining complex cybersecurity architectures clearly",
                                "High marketing competition from established cybersecurity brands",
                                "Weak automated B2B lead generation systems",
                                "Low organic engagement on LinkedIn & professional digital platforms",
                                "Poor conversion rates from paid ad campaigns on search channels",
                                "Losing enterprise-level leads to digitally stronger competitors"
                            ].map((challenge, i) => (
                                <div key={i} className="flex items-start space-x-3 bg-red-50/60 p-4 rounded-xl border border-red-100">
                                    <XCircle className="w-5 h-5 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700 font-medium text-sm md:text-base">{challenge}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-[#03091e] p-8 rounded-2xl text-white text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid.png')] opacity-5"></div>
                            <h3 className="text-2xl font-bold mb-4 relative z-10">That’s Where Scriza Helps Cybersecurity Businesses Grow Faster</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 relative z-10">
                                {[
                                    "Generate qualified leads", "Improve Google & AI reach",
                                    "Build robust branding", "Create trust-focused UX",
                                    "Clarify secure service decks", "Build secure websites",
                                    "Scale corporate pipelines"
                                ].map((item, i) => (
                                    <div key={i} className="bg-white/5 p-3 rounded-lg border border-white/10 flex items-center justify-center text-center">
                                        <span className="text-xs md:text-sm font-semibold text-gray-300">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: WHY MODERN BUSINESSES TRUST DIGITAL-FIRST CYBERSECURITY BRANDS */}
                <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl font-black text-[#03091e] mb-6">
                                    Your Online Presence Influences Security Buying Decisions
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    A strong digital presence builds confidence before businesses even request a high-stakes security consultation. Today's enterprise leaders look for teams that present zero risk from the start.
                                </p>
                                <div className="space-y-3">
                                    {[
                                        "Appear reliably across Google Search & AI answer spaces",
                                        "Maintain professional, fast & completely secure websites",
                                        "Clearly explain enterprise cybersecurity service models",
                                        "Showcase official compliance, certifications & threat knowledge",
                                        "Maintain premium thought-leadership and digital authority",
                                        "Respond rapidly to emergency or standard security inquiries"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-3 text-sm md:text-base font-semibold text-gray-800">
                                            <ShieldCheck className="w-5 h-5 text-[#FE344C] flex-shrink-0" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                                <h3 className="text-xl font-bold text-[#03091e] mb-6">At Scriza, we help cybersecurity businesses build:</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { title: "Better Client Trust", desc: "Showcasing technical precision and protocol knowledge that matches standard compliance demands." },
                                        { title: "Stronger Online Authority", desc: "Establishing your technical consulting framework as the definitive absolute over local alternatives." },
                                        { title: "Higher Lead Conversion", desc: "Optimizing communication funnels to transform generic discovery visitors into contract prospects." },
                                        { title: "Long-Term Brand Credibility", desc: "Positioning your defense or auditing ecosystem as an unshakeable partner for commercial infrastructure." }
                                    ].map((block, i) => (
                                        <div key={i} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                            <h4 className="font-bold text-[#03091e] text-sm mb-1">{block.title}</h4>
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
                            <h2 className="text-3xl md:text-5xl font-black text-[#03091e] mb-4">
                                Complete Digital Solutions For Cybersecurity Businesses
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">Everything Your Cybersecurity Business Needs To Grow Online</p>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto mt-4"></div>
                        </div>

                        <div className="space-y-16">
                            {/* Solution 1: Web Dev */}
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                                <div className="lg:col-span-1">
                                    <Code className="w-12 h-12 text-[#FE344C] mb-4" />
                                    <h3 className="text-2xl font-bold text-[#03091e] mb-3">Cybersecurity Website Development</h3>
                                    <p className="text-gray-600 text-sm mb-4">High-Converting Cybersecurity Websites Designed To Generate B2B Leads. We build web portals using secure standards that immediately validate operational stability.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#03091e] mb-3">Looking For A Professional Cybersecurity Website?</p>
                                        <Link href="/contact" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Talk To Our Cybersecurity Website Experts
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { t: "Optimization Architecture", l: ["Mobile responsiveness across devices", "Fast loading performance profiles", "Security-focused enterprise UI/UX", "B2B lead conversion channels", "Technical SEO optimization layer", "Trust & authority building frameworks"] },
                                        { t: "Features Include", l: ["Cybersecurity Service Pages", "Consultation Inquiry Forms", "WhatsApp Integration", "Google Maps Integration", "Blog & Threat Intelligence Sections", "SEO-Friendly Structure", "SSL & Security Best Practices", "Conversion-Focused UI/UX Elements"] }
                                    ].map((group, idx) => (
                                        <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100">
                                            <h4 className="font-bold text-[#03091e] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">{group.t}</h4>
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
                                    <h3 className="text-2xl font-bold text-[#03091e] mb-3">Cybersecurity SEO, AEO & GEO Services</h3>
                                    <p className="text-gray-600 text-sm mb-4">Improve Your Visibility On Google & AI Search Platforms. Dominate search listings when CIOs and technical stakeholders verify local protective defense teams.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#03091e] mb-3">Want More Cybersecurity Leads From Google Search?</p>
                                        <Link href="/seo-consultation" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Book Free Cybersecurity SEO Consultation
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#03091e] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Target Visibility Channels</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Google Search Results</li>
                                            <li>✔ AI Overviews & Summaries</li>
                                            <li>✔ ChatGPT & Gemini Discovery</li>
                                            <li>✔ Voice Search Integrations</li>
                                            <li>✔ Featured Snippets Layouts</li>
                                            <li>✔ B2B Security Search Queries</li>
                                        </ul>
                                        <div className="mt-4 pt-3 border-t border-gray-100 text-xs italic text-gray-500">
                                            Target Phrases: “Best cybersecurity company”, “Managed security services provider”, “Cloud security solutions”, “Cybersecurity consultant near me”
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#03091e] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Our SEO Services Include</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Cybersecurity SEO Optimization</li>
                                            <li>✔ Comprehensive Technical SEO</li>
                                            <li>✔ Cybersecurity Keyword Research</li>
                                            <li>✔ Intent Content Strategy</li>
                                            <li>✔ AEO & GEO Engineering Solutions</li>
                                            <li>✔ LinkedIn Professional SEO</li>
                                            <li>✔ Schema Markup Implementation</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Solution 3: Marketing, LinkedIn, Branding & Systems */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Megaphone className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#03091e] mb-3">Cybersecurity Performance Marketing</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Reach More Businesses Through Smart B2B Advertising Campaigns built directly for targeted enterprise acquisition tracks.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Google Ads, LinkedIn Ads, & Meta Ad Networks</li>
                                        <li>✔ Retargeting Funnels for Enterprise Stakeholders</li>
                                        <li>✔ Optimized Security Consultation Pipelines</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Linkedin className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#03091e] mb-3">LinkedIn & Content Marketing</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Build Authority Through Professional Content & Thought Leadership. Communicate threat landscape intelligence to build industry respect.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Cybersecurity Blogs & System Explainers</li>
                                        <li>✔ Awareness Posts & LinkedIn Industry Updates</li>
                                        <li>✔ B2B Educational Threat Advisories</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <PenTool className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#03091e] mb-3">Cybersecurity Branding & Creative Design</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Create A Powerful Cybersecurity Brand Identity. Corporate perceptions dictate enterprise contract scale parameters immediately.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Corporate Security Logos & Complete Brand Architecture</li>
                                        <li>✔ Brochure Layouts & Technical Presentation Designs</li>
                                        <li>✔ Social Media Asset Styling & Security Creatives</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Database className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#03091e] mb-3">Lead Management & Automation</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Simplify B2B Lead Management & Consultation Workflows. Route commercial inquiries straight into reliable digital ecosystems seamlessly.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ CRM Integration & Multi-Channel WhatsApp Automation</li>
                                        <li>✔ Lead Tracking Systems & Automated Consultation Bookings</li>
                                        <li>✔ High-Tier Enterprise Lead Pipeline Optimization</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 5: WHY CYBERSECURITY BUSINESSES CHOOSE SCRIZA */}
                <section className="py-20 bg-[#03091e] text-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-black mb-6">
                                    Digital Solutions Built Around Trust, Authority & B2B Growth
                                </h2>
                                <p className="text-gray-300 mb-8">
                                    Cybersecurity marketing is not just about raw visibility — it is about establishing unassailable technical credibility. Unlike typical marketing groups, we build funnels engineered for technical risk evaluation profiles.
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        "B2B cybersecurity buyer psychology",
                                        "Enterprise lead generation",
                                        "Technical SEO for cybersecurity",
                                        "Authority-based marketing systems",
                                        "Conversion-focused security design",
                                        "Cybersecurity branding strategy"
                                    ].map((point, i) => (
                                        <div key={i} className="flex items-center space-x-2">
                                            <Target className="w-5 h-5 text-[#FE344C]" />
                                            <span className="text-sm font-medium">{point}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                                <h3 className="text-xl font-bold mb-6">Our cybersecurity-focused strategies help businesses:</h3>
                                <ul className="space-y-4">
                                    {[
                                        "Build stronger enterprise buyer confidence",
                                        "Improve digital visibility across global networks",
                                        "Increase the count of qualified B2B contract leads",
                                        "Improve industry authority & tech thought leadership",
                                        "Create premium, high-trust cybersecurity branding",
                                        "Build highly scalable, reliable lead acquisition tracks"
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
                            <h2 className="text-3xl md:text-4xl font-black text-[#03091e] mb-4">
                                Cybersecurity Digital Agency In Noida
                            </h2>
                            <p className="text-gray-600">
                                Helping Cybersecurity Businesses Grow Across India. Scriza is a premier digital solutions partner in Noida helping specialized information protection brands expand organic search weight, LinkedIn positioning, and regional client pipelines.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 mb-12">
                            <h3 className="text-xl font-bold text-[#03091e] mb-6 text-center">Who Can Benefit From Our Cybersecurity Solutions?</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {[
                                    { name: "Cybersecurity Startups", icon: Zap }, { name: "MSSP Companies", icon: UserCheck },
                                    { name: "SOC Providers", icon: Server }, { name: "Ethical Hacking Firms", icon: Database },
                                    { name: "Cloud Security Providers", icon: Cpu }, { name: "IT Security Consultants", icon: Monitor },
                                    { name: "Network Security Teams", icon: Server }, { name: "Data Protection Brands", icon: ShieldCheck },
                                    { name: "Enterprise Security Brands", icon: Code }, { name: "B2B Security Entities", icon: MapPin }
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
                                <h2 className="text-3xl font-black text-[#03091e] mb-4">
                                    More Than A Service Provider
                                </h2>
                                <p className="text-gray-600 mb-8 font-medium">Your Long-Term Cybersecurity Growth Partner</p>
                                <div className="space-y-4">
                                    {[
                                        "Dedicated Cybersecurity Marketing Experts",
                                        "High-Converting, Authority-Focused Layouts",
                                        "Deep SEO, AEO & GEO Technical Optimization",
                                        "B2B Lead Generation Strategy Expertise",
                                        "Better Ongoing Conversion Pipeline Setups",
                                        "Fast, Clear Communication & Project Management",
                                        "Transparent Analytical Performance Reporting",
                                        "Long-Term Multi-Channel Digital Growth Support"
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
                                <h2 className="text-3xl font-black text-[#03091e] mb-4">
                                    Our Cybersecurity Growth Process
                                </h2>
                                <p className="text-gray-600 mb-8 font-medium">Simple, Strategic & Performance-Focused Workflow</p>
                                <div className="space-y-6">
                                    {[
                                        { step: "1", title: "Cybersecurity Business Analysis", desc: "We study your unique target audiences, technical compliance certifications & commercial target matrices." },
                                        { step: "2", title: "Strategy & Planning", desc: "Our specialists outline specific organic search positions and outbound lead blueprints mapped around your technical strengths." },
                                        { step: "3", title: "Design, Development & Marketing", desc: "We launch updated high-end landers, educational threat content networks, and launch targeted B2B funnels." },
                                        { step: "4", title: "Optimization & Scaling", desc: "Ongoing structural optimization to increase high-value quote request quality and digital discovery profiles." },
                                        { step: "5", title: "Long-Term Digital Support", desc: "We continuous protect and scale your online visibility, brand authority, and enterprise pipeline counts." }
                                    ].map((process, i) => (
                                        <div key={i} className="flex items-start space-x-4">
                                            <div className="w-10 h-10 rounded-full bg-[#03091e] text-white flex items-center justify-center font-bold flex-shrink-0 shadow-md">
                                                {process.step}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-[#03091e] text-lg">{process.title}</h4>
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
                            <h2 className="text-3xl md:text-4xl font-black text-[#03091e] mb-4">Frequently Asked Questions</h2>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto mt-4"></div>
                        </div>
                        <div className="space-y-4">
                            {[
                                { q: "Why is digital marketing important for cybersecurity businesses?", a: "Digital marketing helps cybersecurity businesses improve visibility, generate enterprise leads & build stronger industry trust online." },
                                { q: "Does Scriza provide cybersecurity website development?", a: "Yes, Scriza develops professional cybersecurity websites with consultation systems, trust-focused UI & SEO-friendly structure." },
                                { q: "What is cybersecurity SEO?", a: "Cybersecurity SEO improves your visibility on Google Search & AI-powered search platforms when businesses search for cybersecurity services online." },
                                { q: "What are AEO & GEO in cybersecurity marketing?", a: "AEO helps cybersecurity businesses appear in AI-generated answers & featured snippets, while GEO improves visibility in AI-powered search platforms like ChatGPT & Gemini." },
                                { q: "Can Scriza help cybersecurity businesses generate more B2B leads?", a: "Yes, we provide cybersecurity-focused SEO, LinkedIn marketing & lead generation strategies designed to improve inquiry quality & enterprise conversions." },
                                { q: "Do you provide cybersecurity digital solutions across India?", a: "Yes, Scriza provides cybersecurity-focused digital solutions across Noida, Delhi NCR & India." }
                            ].map((faq, i) => (
                                <div key={i} className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                                    <h4 className="font-bold text-[#03091e] flex items-center space-x-2 mb-2">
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
                <section className="bg-[#03091e] py-20 text-white text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-15"></div>
                    <div className="container mx-auto px-4 max-w-5xl relative z-10">
                        <h2 className="text-4xl md:text-5xl font-black mb-6">
                            Ready To Grow Your Cybersecurity Business Online?
                        </h2>
                        <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto font-light">
                            Let’s create professional digital solutions that help your cybersecurity business improve visibility, build authority & generate more enterprise leads.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
                            <Link href="/consultation" className="w-full sm:w-auto">
                                <button className="w-full bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <span className="text-lg">🔥 Book Free Cybersecurity Consultation</span>
                                </button>
                            </Link>
                            <Link href="/callback" className="w-full sm:w-auto">
                                <button className="w-full bg-white hover:bg-gray-100 text-[#03091e] font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Phone className="w-5 h-5 text-[#03091e]" />
                                    <span>Request Callback</span>
                                </button>
                            </Link>
                            <Link href="https://wa.me/yourwhatsappnumber" className="w-full sm:w-auto">
                                <button className="w-full bg-[#25D366] hover:bg-[#1ebe57] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <MessageCircle className="w-5 h-5" />
                                    <span>Chat On WhatsApp</span>
                                </button>
                            </Link>
                        </div>

                        <Link href="/start">
                            <button className="text-white border-b border-[#FE344C] pb-1 hover:text-[#FE344C] transition-colors flex items-center justify-center space-x-2 mx-auto mb-16 text-lg font-bold">
                                <span>🛡️ Start Growing Your Cybersecurity Business</span>
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </Link>

                        <div className="border-t border-white/10 pt-10">
                            <h4 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-6">Why Businesses Trust Scriza</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8 text-left text-xs md:text-sm font-medium text-gray-300">
                                {[
                                    "Cybersecurity Industry Focused", "SEO, AEO & GEO Optimized",
                                    "B2B Lead Generation Experts", "Dedicated Support Team",
                                    "Technical Branding Specialists", "Trusted Across India"
                                ].map((trust, i) => (
                                    <div key={i} className="flex items-center space-x-2 justify-center lg:justify-start">
                                        <CheckCircle2 className="w-4 h-4 text-[#FE344C]" />
                                        <span>{trust}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs text-gray-600 font-bold tracking-widest uppercase">
                                Cybersecurity Growth Solutions • Technical SEO Experts • B2B Lead Generation Specialists • Long-Term Digital Growth Partner
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}