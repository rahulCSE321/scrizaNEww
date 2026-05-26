"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    Scale, Calendar, Phone, TrendingUp, CheckCircle2, XCircle,
    Monitor, Search, Megaphone, ShieldCheck, MapPin, Target, Zap,
    MessageCircle, Briefcase, Landmark, AlertCircle
} from "lucide-react";

export default function LegalSolutionsPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans bg-gray-50">
            <Header />

            <main className="flex-grow">

                {/* SECTION 1: HERO */}
                <section className="bg-[#02154F] text-white py-20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>

                    <div className="container mx-auto px-4 relative z-10 max-w-6xl">
                        <span className="inline-block bg-[#FE344C]/20 text-[#FE344C] font-bold px-4 py-1.5 rounded-full text-sm mb-6 border border-[#FE344C]/30 uppercase tracking-wider">
                            Legal & Law Firm Digital Solutions In Noida & India
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-5xl">
                            Build Trust, <span className="text-[#FE344C]">Generate Legal Leads</span> & Grow Your Law Practice Online
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-8">
                            Today, clients search online before choosing a lawyer, advocate or legal consultant. If your legal business does not appear professional, visible & trustworthy online, potential clients often choose competitors who are easier to find and connect with.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help legal professionals build a strong digital presence through professional law firm websites, legal SEO, branding, lead generation & client-focused digital solutions. Whether you are an Advocate, Law Firm, Legal Consultant, Corporate Lawyer, Property Lawyer, Divorce Lawyer, Tax Consultant, or Legal Startup — Scriza helps legal businesses create modern, trustworthy & SEO-optimized digital experiences that improve visibility, client trust & inquiry generation across Noida, Delhi NCR & India.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Scale className="w-5 h-5" />
                                    <span>Book Free Legal Business Consultation</span>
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
                                    <span>Generate More Legal Inquiries</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 border-t border-white/20 pt-8">
                            {[
                                "Legal Industry-Focused Digital Solutions",
                                "SEO, AEO & GEO Optimized",
                                "Professional Law Firm Website Design",
                                "Local SEO & Google Visibility",
                                "Client-Centered User Experience",
                                "Trusted By Businesses Across India"
                            ].map((point, i) => (
                                <div key={i} className="flex items-start space-x-2 text-xs md:text-sm text-gray-300 font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span>{point}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 2: COMMON CHALLENGES LEGAL BUSINESSES FACE */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-4">
                                Growing A Legal Practice Online Is More Competitive Than Ever
                            </h2>
                            <p className="text-gray-600">
                                Today’s clients compare lawyers & law firms online before making decisions. Many legal businesses struggle with common digital visibility challenges:
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
                            {[
                                "Low client inquiries despite strong legal expertise",
                                "Poor Google visibility for legal services",
                                "Outdated or unprofessional law firm websites",
                                "Weak online trust & authority",
                                "Competitors ranking higher online",
                                "Difficulty generating consistent legal leads",
                                "Low engagement on social media",
                                "Poor local SEO visibility",
                                "Weak branding & online reputation",
                                "Losing clients to digitally stronger law firms"
                            ].map((challenge, i) => (
                                <div key={i} className="flex items-start space-x-3 bg-red-50/50 p-4 rounded-xl border border-red-100">
                                    <XCircle className="w-5 h-5 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700 font-medium text-sm md:text-base">{challenge}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-[#02154F] p-8 rounded-2xl text-white text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/absurdity.png')] opacity-5"></div>
                            <h3 className="text-2xl font-bold mb-4 relative z-10">That’s Where Scriza Helps Legal Businesses Grow Smarter</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 relative z-10">
                                {[
                                    "Build stronger client trust", "Improve Google & Maps visibility",
                                    "Generate qualified legal inquiries", "Create professional legal branding",
                                    "Improve client communication", "Build high-converting legal websites",
                                    "Create long-term digital growth systems"
                                ].map((item, i) => (
                                    <div key={i} className="bg-white/10 p-3 rounded-lg border border-white/10 flex items-center justify-center text-center">
                                        <span className="text-xs md:text-sm font-semibold text-gray-200">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: WHY MODERN CLIENTS TRUST DIGITAL-FIRST LAW FIRMS */}
                <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl font-black text-[#02154F] mb-6">
                                    Your Online Presence Influences Client Decisions
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    A professional digital presence creates confidence before a client even contacts your law firm. Today’s clients place their trust in legal practices that establish modern brand transparency:
                                </p>
                                <div className="space-y-3">
                                    {[
                                        "Appear on Google Search",
                                        "Have professional websites",
                                        "Explain legal services clearly",
                                        "Respond quickly to inquiries",
                                        "Maintain strong online reputation",
                                        "Provide easy consultation booking"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-3 text-sm md:text-base font-semibold text-gray-800">
                                            <ShieldCheck className="w-5 h-5 text-[#FE344C] flex-shrink-0" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                                <h3 className="text-xl font-bold text-[#02154F] mb-6">At Scriza, we systematically help legal businesses construct:</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { title: "Better Online Credibility", desc: "Build industry authority with precise technical and legal standard profiles." },
                                        { title: "Stronger Client Engagement", desc: "Interactive touchpoints that simplify user communication paths." },
                                        { title: "Higher Inquiry Conversion", desc: "Conversion pathways customized to turn immediate user search intent into consultations." },
                                        { title: "Long-Term Legal Brand Authority", desc: "Cohesive market presence and educational frameworks that grow long-term recognition." }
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

                {/* SECTION 4: COMPLETE DIGITAL SOLUTIONS FOR LEGAL BUSINESSES */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-black text-[#02154F] mb-4">
                                Complete Digital Solutions For Legal Businesses
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">Everything Your Law Firm Needs To Grow Online</p>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto mt-4"></div>
                        </div>

                        <div className="space-y-16">

                            {/* Solution 1: Web Dev */}
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                                <div className="lg:col-span-1">
                                    <Monitor className="w-12 h-12 text-[#FE344C] mb-4" />
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Law Firm Website Development</h3>
                                    <p className="text-gray-600 text-sm mb-4">Professional Legal Websites Designed To Build Trust & Generate Inquiries. We build modern legal infrastructure optimized across core performance and layout indices.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Looking For A Professional Law Firm Website?</p>
                                        <Link href="/contact" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Talk To Our Legal Website Experts
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { t: "Optimization Focus", l: ["Mobile responsiveness", "Fast loading performance", "Consultation conversion", "Local SEO ranking", "Better user experience", "Professional legal branding"] },
                                        { t: "Features Include", l: ["Lawyer Profile Pages", "Legal Service Pages", "Consultation Booking Forms", "WhatsApp Integration", "Google Maps Integration", "SEO-Friendly Structure", "Secure Contact Forms", "Multi-Location Support"] }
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
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Legal SEO, AEO & GEO Services</h3>
                                    <p className="text-gray-600 text-sm mb-4">Improve Your Visibility On Google & AI Search Platforms. We integrate your practice natively inside advanced engine landscapes.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Want More Legal Clients From Google Search?</p>
                                        <Link href="/seo-consultation" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Book Free Legal SEO Consultation
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Target Visibility Channels</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Google Search Results</li>
                                            <li>✔ Google Maps</li>
                                            <li>✔ AI Overviews</li>
                                            <li>✔ ChatGPT & Gemini Discovery</li>
                                            <li>✔ Voice Search Results</li>
                                            <li>✔ Featured Snippets</li>
                                        </ul>
                                        <div className="mt-4 pt-3 border-t border-gray-100 text-xs italic text-gray-500">
                                            Optimizing phrases like: "Best lawyer near me", "Divorce lawyer in Noida", "Property lawyer near me", "Corporate legal consultant"
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Our SEO Services Include</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Local SEO Optimization</li>
                                            <li>✔ Legal Keyword Research</li>
                                            <li>✔ Technical SEO</li>
                                            <li>✔ Legal Content Optimization</li>
                                            <li>✔ AEO (Answer Engine Optimization)</li>
                                            <li>✔ GEO (Generative Engine Optimization)</li>
                                            <li>✔ Google Business Profile Optimization</li>
                                            <li>✔ Schema Markup Implementation</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Grid block for secondary solutions */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Performance Marketing */}
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <Megaphone className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#02154F] mb-2">Legal Performance Marketing</h4>
                                    <p className="text-gray-600 text-sm mb-4">Reach More Potential Clients Through Smart Advertising. We design ethical, professional & conversion-focused campaigns to improve inquiries and bookings across key platforms:</p>
                                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                                        <div>✔ Google Ads</div>
                                        <div>✔ Meta Ads</div>
                                        <div>✔ YouTube Campaigns</div>
                                        <div>✔ Retargeting Campaigns</div>
                                        <div>✔ Local Legal Advertising</div>
                                        <div>✔ Awareness Campaigns</div>
                                    </div>
                                </div>

                                {/* Social Media */}
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <Briefcase className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#02154F] mb-2">Social Media Marketing For Legal Businesses</h4>
                                    <p className="text-gray-600 text-sm mb-4">Build Trust Through Professional Legal Branding. Legal marketing should feel trustworthy, informative & professional across major corporate and consumer networks:</p>
                                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                                        <div>✔ Build Online Authority</div>
                                        <div>✔ Share Legal Awareness Content</div>
                                        <div>✔ Improve Client Engagement</div>
                                        <div>✔ Increase Local Visibility</div>
                                        <div>✔ Build Stronger Legal Branding</div>
                                    </div>
                                </div>

                                {/* Branding */}
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <Landmark className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#02154F] mb-2">Legal Branding & Creative Design</h4>
                                    <p className="text-gray-600 text-sm mb-4">Create A Professional & Trustworthy Legal Brand. Your core design guidelines directly influence early-stage prospective client confidence indicators:</p>
                                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                                        <div>✔ Law Firm Logo Design</div>
                                        <div>✔ Corporate Legal Branding</div>
                                        <div>✔ Legal Brochure Design</div>
                                        <div>✔ Professional Social Creatives</div>
                                        <div>✔ Legal Awareness Creatives</div>
                                        <div>✔ Complete Brand Identity Design</div>
                                    </div>
                                </div>

                                {/* Lead Management & Consultation Systems */}
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <CheckCircle2 className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#02154F] mb-2">Lead Management & Consultation Systems</h4>
                                    <p className="text-gray-600 text-sm mb-4">Simplify Inquiry Handling & Client Communication. We deploy modern software solutions to track workflows and follow up with case prospects effortlessly:</p>
                                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                                        <div>✔ Booking Systems</div>
                                        <div>✔ CRM Integration</div>
                                        <div>✔ WhatsApp Automation</div>
                                        <div>✔ Lead Tracking Systems</div>
                                        <div>✔ Automated Follow-Ups</div>
                                        <div>✔ Inquiry Management Solutions</div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* SECTION 5: WHY LEGAL BUSINESSES CHOOSE SCRIZA & SECTION 6: AGENCY IN NOIDA */}
                <section className="py-20 bg-[#02154F] text-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                            {/* Section 5 Content */}
                            <div>
                                <h2 className="text-3xl font-black mb-6">Digital Solutions Built Around Trust, Authority & Client Experience</h2>
                                <p className="text-gray-300 italic mb-8">"Legal marketing is not about aggressive promotion — it is about professionalism, credibility & trust."</p>

                                <h3 className="text-xl font-bold mb-4 text-[#FE344C]">At Scriza, our strategic legal frameworks enable firms to:</h3>
                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    {[
                                        "Build stronger client confidence", "Improve online legal authority",
                                        "Increase consultation inquiries", "Improve local visibility",
                                        "Build long-term legal reputation", "Create better client communication systems"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-2">
                                            <Zap className="w-4 h-4 text-[#FE344C]" />
                                            <span className="text-sm">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-white/10 p-6 rounded-xl border border-white/20">
                                    <p className="font-semibold mb-2 text-sm text-[#FE344C] uppercase tracking-wider">Unlike traditional generic agencies, we analyze:</p>
                                    <p className="font-bold text-base text-white">
                                        Legal client behavior • Trust-building psychology • Ethical legal marketing • Local SEO for legal services • Conversion-focused legal websites • Professional legal branding
                                    </p>
                                </div>
                            </div>

                            {/* Section 6 Content: AGENCY IN NOIDA */}
                            <div className="bg-white text-[#02154F] p-8 md:p-12 rounded-2xl shadow-xl">
                                <div className="flex items-center space-x-3 mb-6">
                                    <MapPin className="w-8 h-8 text-[#FE344C]" />
                                    <h2 className="text-2xl font-black">Legal Digital Agency In Noida</h2>
                                </div>
                                <p className="text-gray-600 mb-6 font-medium">
                                    Helping Law Firms & Legal Professionals Grow Across India. Scriza is a trusted legal digital solutions company in Noida helping advocates, law firms & legal consultants improve visibility, client communication & inquiry growth across India. We partner with:
                                </p>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {[
                                        "Law Firms", "Independent Advocates", "Corporate Lawyers", "Property Lawyers",
                                        "Divorce Lawyers", "Tax Consultants", "Legal Advisors", "Multi-Speciality Legal Firms"
                                    ].map((item, i) => (
                                        <span key={i} className="bg-gray-100 text-gray-800 px-3 py-1.5 rounded-md text-xs font-bold border border-gray-200">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-xs font-semibold bg-[#02154F]/5 p-4 rounded-lg border border-[#02154F]/10 text-gray-700">
                                    Whether you need more legal inquiries, better Google rankings, a professional law firm website, legal branding, lead generation systems, or local SEO services — Scriza provides complete legal-focused digital solutions under one expert team.
                                </p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* SECTION 7: WHO CAN BENEFIT & SECTION 8: WHY PREFER SCRIZA */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl text-center">
                        <h2 className="text-3xl font-black text-[#02154F] mb-10">Who Can Benefit From Our Legal Solutions?</h2>
                        <div className="flex flex-wrap justify-center gap-4 mb-20">
                            {[
                                "Advocates", "Law Firms", "Corporate Lawyers", "Property Lawyers", "Tax Consultants",
                                "Divorce Lawyers", "Legal Advisors", "Intellectual Property Consultants", "Legal Startups", "Multi-Practice Legal Firms"
                            ].map((niche, i) => (
                                <div key={i} className="bg-white border-2 border-[#02154F] text-[#02154F] font-bold px-6 py-3 rounded-full hover:bg-[#02154F] hover:text-white transition-colors duration-300 text-sm shadow-sm">
                                    {niche}
                                </div>
                            ))}
                        </div>

                        <div className="bg-gray-50 rounded-3xl p-8 md:p-16 border border-gray-100">
                            <h2 className="text-3xl font-black text-[#02154F] mb-4">Why Legal Professionals Prefer Scriza</h2>
                            <p className="text-lg text-gray-600 mb-10 font-medium">More Than A Service Provider — Your Long-Term Legal Growth Partner</p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
                                {[
                                    "Dedicated Legal Marketing Experts",
                                    "Professional Law Firm Website Design",
                                    "SEO, AEO & GEO Optimization",
                                    "Local Legal Visibility Strategy",
                                    "Better Consultation Conversion Systems",
                                    "Faster Communication & Support",
                                    "Transparent Reporting",
                                    "Long-Term Digital Growth Support"
                                ].map((benefit, i) => (
                                    <div key={i} className="flex flex-col items-center text-center space-y-3 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                                        <CheckCircle2 className="w-8 h-8 text-[#FE344C]" />
                                        <span className="font-bold text-gray-800 text-xs md:text-sm">{benefit}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 9: OUR LEGAL BUSINESS GROWTH PROCESS */}
                <section className="py-20 bg-[#02154F] text-white">
                    <div className="container mx-auto px-4 max-w-6xl text-center">
                        <h2 className="text-3xl md:text-4xl font-black mb-4">Our Legal Business Growth Process</h2>
                        <p className="text-gray-300 mb-16">Simple, Professional & Performance-Focused Workflow</p>

                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                            {[
                                { step: "1", title: "Legal Business Analysis", desc: "We understand your legal services, audience & business goals." },
                                { step: "2", title: "Strategy & Planning", desc: "Our experts create customized legal growth strategies according to your requirements." },
                                { step: "3", title: "Design, Development & Marketing", desc: "We build optimized legal platforms & launch professional client-focused campaigns." },
                                { step: "4", title: "Optimization & Growth", desc: "Continuous monitoring & optimization for better inquiry generation & online visibility." },
                                { step: "5", title: "Long-Term Digital Support", desc: "We help legal businesses continuously improve trust, authority & digital performance." }
                            ].map((process, i) => (
                                <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-colors text-left relative overflow-hidden">
                                    <div className="text-6xl font-black text-white/5 absolute -right-2 -top-4">{process.step}</div>
                                    <div className="w-10 h-10 bg-[#FE344C] rounded-full flex items-center justify-center font-bold text-base mb-4 relative z-10">
                                        {process.step}
                                    </div>
                                    <h3 className="text-lg font-bold mb-2 relative z-10">{process.title}</h3>
                                    <p className="text-gray-400 text-xs leading-relaxed relative z-10">{process.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 10: FREQUENTLY ASKED QUESTIONS */}
                <section className="py-20 bg-gray-50">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <h2 className="text-3xl font-black text-[#02154F] text-center mb-12">Frequently Asked Questions</h2>
                        <div className="space-y-6">
                            {[
                                {
                                    q: "Why is digital marketing important for legal businesses?",
                                    a: "Digital marketing helps legal professionals improve visibility, build trust & generate more consultation inquiries through modern digital channels."
                                },
                                {
                                    q: "Does Scriza provide law firm website development?",
                                    a: "Yes, Scriza develops professional legal websites with consultation systems, lawyer profiles & SEO-friendly structure."
                                },
                                {
                                    q: "What is legal SEO?",
                                    a: "Legal SEO improves your visibility on Google Search, Google Maps & AI-powered search platforms when clients search for legal services online."
                                },
                                {
                                    q: "What are AEO & GEO in legal marketing?",
                                    a: "AEO helps legal businesses appear in AI-generated answers & featured snippets, while GEO improves visibility in AI-powered search platforms like ChatGPT & Gemini."
                                },
                                {
                                    q: "Can Scriza help law firms rank higher on Google?",
                                    a: "Yes, we provide legal-focused local SEO strategies designed to improve Google rankings for law firms & advocates."
                                },
                                {
                                    q: "Do you provide legal digital solutions across India?",
                                    a: "Yes, Scriza provides legal-focused digital solutions across Noida, Delhi NCR & India."
                                }
                            ].map((faq, i) => (
                                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                    <h3 className="text-lg font-bold text-[#02154F] mb-2">{faq.q}</h3>
                                    <p className="text-gray-600 text-sm md:text-base">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 11: FINAL HIGH-CONVERSION CTA */}
                <section className="py-24 bg-gradient-to-br from-[#FE344C] to-[#d12437] text-white text-center">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                            Ready To Build A Trusted Legal Brand Online?
                        </h2>
                        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
                            Let’s create professional digital solutions that help your legal business improve visibility, generate more client inquiries & build long-term trust.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#02154F] hover:bg-gray-900 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Calendar className="w-5 h-5" />
                                    <span>Book Free Legal Consultation</span>
                                </button>
                            </Link>
                            <Link href="/callback">
                                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#FE344C] font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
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
                            <Link href="/start">
                                <button className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold py-4 px-8 rounded-full transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Scale className="w-5 h-5" />
                                    <span>Start Growing Your Legal Business</span>
                                </button>
                            </Link>
                        </div>

                        <div className="bg-black/10 border border-white/20 p-6 rounded-2xl max-w-3xl mx-auto mb-8">
                            <p className="font-bold text-sm uppercase tracking-wider text-[#02154F] mb-3">Why Businesses Trust Scriza</p>
                            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold text-white">
                                <span>✔ Legal Industry-Focused Strategies</span>
                                <span>✔ SEO, AEO & GEO Optimized</span>
                                <span>✔ Professional & Ethical Marketing</span>
                                <span>✔ Dedicated Support Team</span>
                                <span>✔ Trust-Centered Design Approach</span>
                                <span>✔ Trusted By Businesses Across India</span>
                            </div>
                        </div>

                        <div className="text-xs font-bold uppercase tracking-widest text-white/80 border-t border-white/20 pt-8 inline-block">
                            Professional Legal Branding • Local SEO Experts • Client-Focused Digital Solutions • Long-Term Growth Partner
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}