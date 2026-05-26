"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    Hotel, Phone, TrendingUp, CheckCircle2, XCircle,
    Monitor, Search, Megaphone, ShieldCheck, Target, Zap,
    MessageCircle, BedDouble, Utensils, Coffee, PenTool,
    Database, HelpCircle, ArrowRight, MapPin // <-- Added MapPin here
} from "lucide-react";

export default function HospitalitySolutionsPage() {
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
                            <Hotel className="w-4 h-4" />
                            <span>Hospitality Digital Solutions In Noida, Delhi NCR & India</span>
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-5xl">
                            Increase Bookings, <span className="text-[#FE344C]">Build Guest Trust</span> & Grow Your Hospitality Business Online
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-8">
                            Today’s customers search online before booking hotels, resorts, restaurants or hospitality services. If your hospitality business is not visible, trusted & professionally presented online, guests often choose competitors who appear stronger digitally.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help hospitality businesses build a premium digital presence through high-converting websites, local SEO, branding, booking systems & performance-driven marketing strategies. Whether you run a Hotel, Resort, Cafe, Restaurant, Banquet Hall, Luxury Stay, Homestay, or Hospitality Brand — Scriza helps you improve visibility, increase bookings & create memorable guest experiences.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <BedDouble className="w-5 h-5" />
                                    <span>Book Free Hospitality Consultation</span>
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
                                    <span>Increase Guest Bookings</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 border-t border-white/20 pt-8">
                            {[
                                "Hospitality Industry-Focused Solutions",
                                "SEO, AEO & GEO Optimized",
                                "High-Converting Hospitality Websites",
                                "Google & Maps Visibility Experts",
                                "Booking & Lead Generation Focused",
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

                {/* SECTION 2: COMMON CHALLENGES */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-4">
                                Growing A Hospitality Business Online Is More Competitive Than Ever
                            </h2>
                            <p className="text-gray-600">
                                Today’s guests compare hotels, restaurants & hospitality brands online before making bookings. Without a strong digital presence, hospitality businesses lose potential guests every day.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
                            {[
                                "Low booking inquiries despite quality services",
                                "Poor Google & Maps visibility",
                                "Outdated or slow hospitality websites",
                                "Weak online trust & branding",
                                "High advertising costs with low ROI",
                                "Poor social media engagement",
                                "Competitors ranking higher online",
                                "Difficulty managing guest inquiries & bookings",
                                "Weak local SEO performance",
                                "Losing customers to digitally stronger competitors"
                            ].map((challenge, i) => (
                                <div key={i} className="flex items-start space-x-3 bg-red-50/50 p-4 rounded-xl border border-red-100">
                                    <XCircle className="w-5 h-5 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700 font-medium text-sm md:text-base">{challenge}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-[#02154F] p-8 rounded-2xl text-white text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/absurdity.png')] opacity-5"></div>
                            <h3 className="text-2xl font-bold mb-4 relative z-10">That’s Where Scriza Helps Hospitality Businesses Grow Faster</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 relative z-10">
                                {[
                                    "Increase direct bookings", "Improve Google visibility",
                                    "Build stronger guest trust", "Create premium branding",
                                    "Improve guest experience online", "Build high-converting websites",
                                    "Create scalable booking systems"
                                ].map((item, i) => (
                                    <div key={i} className="bg-white/10 p-3 rounded-lg border border-white/10 flex items-center justify-center text-center">
                                        <span className="text-xs md:text-sm font-semibold text-gray-200">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: WHY MODERN GUESTS TRUST DIGITAL-FIRST BRANDS */}
                <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl font-black text-[#02154F] mb-6">
                                    Your Online Presence Influences Guest Booking Decisions
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    A strong digital experience builds guest confidence before they even visit your property. Today’s guests trust hospitality businesses that:
                                </p>
                                <div className="space-y-3">
                                    {[
                                        "Appear on Google Search & Maps",
                                        "Have modern & premium websites",
                                        "Showcase rooms, food & services professionally",
                                        "Respond quickly to inquiries",
                                        "Maintain strong online reputation",
                                        "Provide smooth booking experiences"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-3 text-sm md:text-base font-semibold text-gray-800">
                                            <ShieldCheck className="w-5 h-5 text-[#FE344C] flex-shrink-0" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                                <h3 className="text-xl font-bold text-[#02154F] mb-6">At Scriza, we help hospitality businesses build:</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { title: "Better Guest Engagement", desc: "Interactive digital experiences that keep potential guests excited." },
                                        { title: "Stronger Online Credibility", desc: "Professional showcases that build immediate trust in your property." },
                                        { title: "Higher Booking Conversion", desc: "Optimized user journeys turning casual browsers into confirmed bookings." },
                                        { title: "Long-Term Brand Authority", desc: "Establishing your brand as a top choice in the hospitality market." }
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
                                Complete Digital Solutions For Hospitality Businesses
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">Everything Your Hospitality Business Needs To Grow Online</p>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto mt-4"></div>
                        </div>

                        <div className="space-y-16">
                            {/* Solution 1: Web Dev */}
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                                <div className="lg:col-span-1">
                                    <Monitor className="w-12 h-12 text-[#FE344C] mb-4" />
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Hospitality Website Development</h3>
                                    <p className="text-gray-600 text-sm mb-4">Premium Hospitality Websites Designed To Increase Bookings. We create modern platforms optimized for performance and visual appeal.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Looking For A Premium Hospitality Website?</p>
                                        <Link href="/contact" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Talk To Our Website Experts
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { t: "Optimization Focus", l: ["Mobile responsiveness", "Fast loading performance", "Booking inquiry conversion", "Local SEO ranking", "Premium user experience", "Professional property presentation"] },
                                        { t: "Features Include", l: ["Room & Service Showcase Pages", "Booking Inquiry Forms", "WhatsApp Integration", "Google Maps Integration", "Food & Gallery Sections", "SEO-Friendly Structure", "Multi-Location Support"] }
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
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Hospitality SEO, AEO & GEO Services</h3>
                                    <p className="text-gray-600 text-sm mb-4">Improve Your Visibility On Google & AI Search Platforms. Be the first choice when guests are planning stays and dining.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Want More Hospitality Bookings From Google?</p>
                                        <Link href="/seo-consultation" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Book Free SEO Consultation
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
                                            Search terms: “Best hotel near me”, “Luxury resort in Noida”, “Banquet hall near me”, “Best cafe in Delhi NCR”
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Our SEO Services Include</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Local SEO Optimization</li>
                                            <li>✔ Hospitality Keyword Research</li>
                                            <li>✔ Technical SEO</li>
                                            <li>✔ Hospitality Content Optimization</li>
                                            <li>✔ AEO (Answer Engine Optimization)</li>
                                            <li>✔ GEO (Generative Engine Optimization)</li>
                                            <li>✔ Google Business Profile Optimization</li>
                                            <li>✔ Schema Markup Implementation</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Solution 3: Ads, Social, Branding & CRM */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Megaphone className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Performance Marketing</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Reach More Guests Through Smart Advertising Campaigns designed to increase hotel bookings, restaurant reservations & brand visibility.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Google Ads & Meta Ads</li>
                                        <li>✔ Instagram & YouTube Promotions</li>
                                        <li>✔ Retargeting Campaigns</li>
                                        <li>✔ Seasonal Hospitality Campaigns</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <MessageCircle className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Social Media Marketing</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Build Guest Trust Through a Strong Social Media Presence. Hospitality marketing should feel premium, welcoming & visually engaging.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Showcase rooms & experiences professionally</li>
                                        <li>✔ Increase guest engagement</li>
                                        <li>✔ Promote events & offers</li>
                                        <li>✔ Platforms: Instagram, Facebook, YouTube, LinkedIn</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <PenTool className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Hospitality Branding & Design</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Create A Premium Hospitality Brand Identity. Your branding directly impacts guest trust & booking decisions.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Hospitality Logo Design</li>
                                        <li>✔ Hotel & Resort Branding</li>
                                        <li>✔ Menu & Brochure Design</li>
                                        <li>✔ Complete Brand Identity Design</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Database className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Booking Management & CRM</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Simplify Guest Inquiry & Booking Management. We help hospitality businesses manage bookings efficiently through modern digital systems.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ CRM Integration & WhatsApp Automation</li>
                                        <li>✔ Booking Inquiry Systems</li>
                                        <li>✔ Lead Tracking Systems</li>
                                        <li>✔ Automated Follow-Ups</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 5: WHY HOSPITALITY BUSINESSES CHOOSE SCRIZA */}
                <section className="py-20 bg-[#02154F] text-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-black mb-6">
                                    Digital Solutions Built Around Guest Experience & Booking Growth
                                </h2>
                                <p className="text-gray-300 mb-8">
                                    Hospitality marketing is not just about visibility — it is about experience, presentation & trust. Unlike generic agencies, we deeply understand customer experience optimization.
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        "Guest booking psychology",
                                        "Hospitality lead generation",
                                        "Conversion-focused websites",
                                        "Local SEO for hospitality businesses",
                                        "Hospitality branding strategy",
                                        "Customer experience optimization"
                                    ].map((point, i) => (
                                        <div key={i} className="flex items-center space-x-2">
                                            <Target className="w-5 h-5 text-[#FE344C]" />
                                            <span className="text-sm font-medium">{point}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white/10 p-8 rounded-2xl border border-white/20">
                                <h3 className="text-xl font-bold mb-6">Our hospitality-focused strategies help businesses:</h3>
                                <ul className="space-y-4">
                                    {[
                                        "Build stronger guest confidence",
                                        "Improve online hospitality visibility",
                                        "Increase direct bookings",
                                        "Improve local search presence",
                                        "Create premium hospitality branding",
                                        "Build long-term guest loyalty"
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
                                Hospitality Digital Agency In Noida
                            </h2>
                            <p className="text-gray-600">
                                Helping Hospitality Businesses Grow Across India. Scriza is a trusted digital solutions company helping hotels, restaurants & hospitality brands improve visibility, bookings & customer engagement.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 mb-12">
                            <h3 className="text-xl font-bold text-[#02154F] mb-6 text-center">Who Can Benefit From Our Hospitality Solutions?</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {[
                                    { name: "Hotels", icon: Hotel }, { name: "Resorts", icon: BedDouble },
                                    { name: "Cafes", icon: Coffee }, { name: "Restaurants", icon: Utensils },
                                    { name: "Banquet Halls", icon: Hotel }, { name: "Homestays", icon: BedDouble },
                                    { name: "Event Venues", icon: Target }, { name: "Luxury Stay Brands", icon: Hotel },
                                    { name: "Hospitality Chains", icon: Monitor }, { name: "Multi-Location", icon: MapPin }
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
                                <p className="text-gray-600 mb-8 font-medium">Your Long-Term Hospitality Growth Partner</p>
                                <div className="space-y-4">
                                    {[
                                        "Dedicated Hospitality Marketing Experts",
                                        "Premium Hospitality Website Design",
                                        "SEO, AEO & GEO Optimization",
                                        "Local Hospitality Visibility Strategy",
                                        "Better Booking Conversion Systems",
                                        "Faster Communication & Support",
                                        "Transparent Reporting",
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
                                    Our Hospitality Growth Process
                                </h2>
                                <p className="text-gray-600 mb-8 font-medium">Simple, Strategic & Performance-Focused Workflow</p>
                                <div className="space-y-6">
                                    {[
                                        { step: "1", title: "Hospitality Business Analysis", desc: "We understand your services, audience & business goals." },
                                        { step: "2", title: "Strategy & Planning", desc: "Our experts create customized hospitality growth strategies according to your requirements." },
                                        { step: "3", title: "Design, Development & Marketing", desc: "We build optimized hospitality platforms & launch guest-focused campaigns." },
                                        { step: "4", title: "Optimization & Growth", desc: "Continuous monitoring & optimization for better booking generation & online visibility." },
                                        { step: "5", title: "Long-Term Digital Support", desc: "We help hospitality businesses continuously improve trust, visibility & booking performance." }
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
                                { q: "Why is digital marketing important for hospitality businesses?", a: "Digital marketing helps hospitality businesses improve visibility, generate more bookings & build stronger guest trust online." },
                                { q: "Does Scriza provide hospitality website development?", a: "Yes, Scriza develops premium hospitality websites with booking systems, service showcase sections & SEO-friendly structure." },
                                { q: "What is hospitality SEO?", a: "Hospitality SEO improves your visibility on Google Search, Google Maps & AI-powered search platforms when guests search for hospitality services online." },
                                { q: "What are AEO & GEO in hospitality marketing?", a: "AEO helps hospitality businesses appear in AI-generated answers & featured snippets, while GEO improves visibility in AI-powered search platforms like ChatGPT & Gemini." },
                                { q: "Can Scriza help hospitality businesses generate more bookings?", a: "Yes, we provide hospitality-focused SEO, advertising & booking generation strategies designed to improve inquiry quality & conversions." },
                                { q: "Do you provide hospitality digital solutions across India?", a: "Yes, Scriza provides hospitality-focused digital solutions across Noida, Delhi NCR & India." }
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
                            Ready To Increase Bookings & Grow Your Hospitality Business?
                        </h2>
                        <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto font-light">
                            Let’s create premium digital solutions that help your hospitality business improve visibility, attract guests & increase bookings.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <span className="text-lg">🔥 Book Free Hospitality Consultation</span>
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
                                <span>🏨 Start Growing Your Hospitality Business</span>
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </Link>

                        <div className="border-t border-white/20 pt-10">
                            <h4 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-6">Why Businesses Trust Scriza</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8 text-left text-xs md:text-sm font-medium text-gray-300">
                                {[
                                    "Hospitality Industry-Focused", "SEO, AEO & GEO Optimized",
                                    "Booking & Lead Gen Experts", "Dedicated Support Team",
                                    "Premium Branding Specialists", "Trusted Across India"
                                ].map((trust, i) => (
                                    <div key={i} className="flex items-center space-x-2 justify-center lg:justify-start">
                                        <CheckCircle2 className="w-4 h-4 text-[#FE344C]" />
                                        <span>{trust}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs text-gray-500 font-bold tracking-widest uppercase">
                                Hospitality Growth Solutions • Local SEO Experts • Booking Generation Specialists • Long-Term Digital Partner
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}