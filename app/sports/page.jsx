"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    Trophy, Phone, TrendingUp, CheckCircle2, XCircle,
    Monitor, Search, Megaphone, ShieldCheck, Target, Zap,
    MessageCircle, PenTool, Database, HelpCircle, ArrowRight,
    MapPin, Dumbbell, Activity, Calendar, Users
} from "lucide-react";

export default function SportsSolutionsPage() {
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
                            <Trophy className="w-4 h-4" />
                            <span>Sports & Fitness Digital Solutions In Noida, Delhi NCR & India</span>
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-5xl">
                            Increase Memberships, <span className="text-[#FE344C]">Build Strong Sports Branding</span> & Grow Your Sports Business Online
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-8">
                            Today’s customers search online before joining a gym, sports academy, fitness center or sports brand. If your sports business is not visible, trusted & professionally presented online, potential customers often choose competitors who appear stronger digitally.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help sports & fitness businesses build powerful digital presence through high-converting websites, local SEO, branding, lead generation & performance-driven marketing strategies. Whether you run a Sports Academy, Gym, Fitness Center, Cricket Academy, Football Academy, Sports Club, Yoga Studio, Personal Training Brand, or Sports Equipment Business — Scriza helps you improve visibility, increase memberships & build long-term brand authority.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Activity className="w-5 h-5" />
                                    <span>Book Free Sports Business Consultation</span>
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
                            <Link href="/memberships">
                                <button className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold py-4 px-8 rounded-full transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <TrendingUp className="w-5 h-5" />
                                    <span>Increase Memberships & Inquiries</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 border-t border-white/20 pt-8">
                            {[
                                "Sports Industry-Focused",
                                "SEO, AEO & GEO Optimized",
                                "High-Converting Website Design",
                                "Google & Maps Visibility Experts",
                                "Membership & Lead Generation",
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
                                Growing A Sports Business Online Is More Competitive Than Ever
                            </h2>
                            <p className="text-gray-600">
                                Today’s customers compare gyms, academies & sports brands online before joining or making inquiries. Without a strong digital presence, sports businesses lose potential members every day.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
                            {[
                                "Low membership inquiries despite quality training",
                                "Poor Google & Maps visibility",
                                "Outdated or slow sports websites",
                                "Weak online branding & trust",
                                "High advertising costs with low ROI",
                                "Poor social media engagement",
                                "Competitors ranking higher online",
                                "Difficulty generating consistent leads",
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
                            <h3 className="text-2xl font-bold mb-4 relative z-10">That’s Where Scriza Helps Sports Businesses Grow Faster</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 relative z-10">
                                {[
                                    "Increase membership inquiries", "Improve Google visibility",
                                    "Build stronger customer trust", "Create premium sports branding",
                                    "Improve online member experience", "Build high-converting websites",
                                    "Create scalable lead systems"
                                ].map((item, i) => (
                                    <div key={i} className="bg-white/10 p-3 rounded-lg border border-white/10 flex items-center justify-center text-center">
                                        <span className="text-xs md:text-sm font-semibold text-gray-200">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: WHY MODERN CUSTOMERS TRUST DIGITAL-FIRST BRANDS */}
                <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl font-black text-[#02154F] mb-6">
                                    Your Online Presence Influences Membership Decisions
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    A strong digital presence builds confidence before customers even visit your academy or fitness center. Today’s customers trust sports businesses that:
                                </p>
                                <div className="space-y-3">
                                    {[
                                        "Appear on Google Search & Maps",
                                        "Have modern & professional websites",
                                        "Showcase facilities & training clearly",
                                        "Respond quickly to inquiries",
                                        "Maintain strong online reputation",
                                        "Provide easy registration & contact systems"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-3 text-sm md:text-base font-semibold text-gray-800">
                                            <ShieldCheck className="w-5 h-5 text-[#FE344C] flex-shrink-0" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                                <h3 className="text-xl font-bold text-[#02154F] mb-6">At Scriza, we help sports businesses build:</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { title: "Better Customer Engagement", desc: "Motivating digital experiences that keep your athletes and members aligned." },
                                        { title: "Stronger Online Credibility", desc: "Polished asset displays and team credentials that validate your quality." },
                                        { title: "Higher Inquiry Conversion", desc: "Intuitive lead paths designed to maximize program and membership inquiries." },
                                        { title: "Long-Term Sports Authority", desc: "Positioning your facility as the premier center within your local region." }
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
                                Complete Digital Solutions For Sports Businesses
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">Everything Your Sports Business Needs To Grow Online</p>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto mt-4"></div>
                        </div>

                        <div className="space-y-16">
                            {/* Solution 1: Web Dev */}
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                                <div className="lg:col-span-1">
                                    <Monitor className="w-12 h-12 text-[#FE344C] mb-4" />
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Sports Website Development</h3>
                                    <p className="text-gray-600 text-sm mb-4">High-Converting Sports Websites Designed To Increase Memberships. We construct modern frameworks structured for local ranking and registrations.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Looking For A Professional Sports Website?</p>
                                        <Link href="/contact" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Talk To Our Sports Website Experts
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { t: "Optimization Focus", l: ["Mobile responsiveness", "Fast loading performance", "Membership inquiry conversion", "Local SEO ranking", "Better user experience", "Professional sports branding"] },
                                        { t: "Features Include", l: ["Training Program Pages", "Membership Inquiry Forms", "WhatsApp Integration", "Google Maps Integration", "Gallery & Achievement Sections", "SEO-Friendly Structure", "Multi-Location Support"] }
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
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Sports SEO, AEO & GEO Services</h3>
                                    <p className="text-gray-600 text-sm mb-4">Improve Your Visibility On Google & AI Search Platforms. Claim top rank positions for highly valuable search paths.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Want More Membership Leads From Google?</p>
                                        <Link href="/seo-consultation" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Book Free Sports SEO Consultation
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
                                            Search terms: “Best gym near me”, “Cricket academy in Noida”, “Football coaching near me”, “Fitness center in Delhi NCR”
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Our SEO Services Include</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Local SEO Optimization</li>
                                            <li>✔ Sports Keyword Research</li>
                                            <li>✔ Technical SEO</li>
                                            <li>✔ Sports Content Optimization</li>
                                            <li>✔ AEO & GEO Optimization</li>
                                            <li>✔ Google Business Profile Management</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Solution 3: Ads, Social, Branding & CRM */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Megaphone className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Sports Performance Marketing</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Reach More Customers Through Smart Advertising Campaigns designed to boost membership registrations, program leads, & training inquiries.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Google Ads & Meta Ads Management</li>
                                        <li>✔ Instagram Promotions & YouTube Campaigns</li>
                                        <li>✔ Retargeting & Seasonal Sports Campaigns</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Dumbbell className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Social Media Marketing</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Build a Strong Sports Community Through Social Media. Keep your target market motivated, energized, & highly interactive.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Showcase facilities & achievements</li>
                                        <li>✔ Promote active tournaments & seasonal offers</li>
                                        <li>✔ Platforms: Instagram, Facebook, YouTube, LinkedIn</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <PenTool className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Sports Branding & Creative Design</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Create A Powerful Sports Brand Identity. Your branding assets directly govern customer trust metrics & membership growth paths.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Sports Logo & Academy Branding</li>
                                        <li>✔ Promotional & Social Media Creatives</li>
                                        <li>✔ Complete Brand Identity Systems</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Database className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Lead Management & Membership Systems</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Simplify Inquiry & Membership Management. Maintain efficient backend logging systems to secure incoming sign-ups.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ CRM Integration & WhatsApp Automation</li>
                                        <li>✔ Membership Inquiry & Tracking Frameworks</li>
                                        <li>✔ Automated Tracking & Follow-Up Systems</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 5: WHY SPORTS BUSINESSES CHOOSE SCRIZA */}
                <section className="py-20 bg-[#02154F] text-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-black mb-6">
                                    Digital Solutions Built Around Sports Growth & Customer Experience
                                </h2>
                                <p className="text-gray-300 mb-8">
                                    Sports marketing is not just about visibility — it is about trust, motivation & community engagement. Unlike generic agencies, we build around regional athletic and conversion intent parameters.
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        "Sports customer psychology",
                                        "Membership lead generation",
                                        "Conversion-focused websites",
                                        "Local SEO for sports centers",
                                        "Sports branding strategy",
                                        "Community engagement focus"
                                    ].map((point, i) => (
                                        <div key={i} className="flex items-center space-x-2">
                                            <Target className="w-5 h-5 text-[#FE344C]" />
                                            <span className="text-sm font-medium">{point}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white/10 p-8 rounded-2xl border border-white/20">
                                <h3 className="text-xl font-bold mb-6">Our sports-focused strategies help businesses:</h3>
                                <ul className="space-y-4">
                                    {[
                                        "Build stronger customer confidence",
                                        "Improve online sports visibility",
                                        "Increase membership inquiries",
                                        "Improve local search presence",
                                        "Create premium sports branding",
                                        "Build long-term customer loyalty"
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
                                Sports Digital Agency In Noida
                            </h2>
                            <p className="text-gray-600">
                                Helping Sports Businesses Grow Across India. Scriza is a trusted sports digital solutions company in Noida helping gyms, academies & sports brands improve visibility, memberships & customer engagement.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 mb-12">
                            <h3 className="text-xl font-bold text-[#02154F] mb-6 text-center">Who Can Benefit From Our Sports Solutions?</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {[
                                    { name: "Sports Academies", icon: Trophy }, { name: "Gyms & Fitness", icon: Dumbbell },
                                    { name: "Cricket Academies", icon: Activity }, { name: "Football Academies", icon: Target },
                                    { name: "Yoga Studios", icon: Activity }, { name: "Martial Arts", icon: ShieldCheck },
                                    { name: "Personal Trainers", icon: Users }, { name: "Sports Clubs", icon: Calendar },
                                    { name: "Equipment Biz", icon: Monitor }, { name: "Multi-Location Fitness", icon: MapPin }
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
                                <p className="text-gray-600 mb-8 font-medium">Your Long-Term Sports Growth Partner</p>
                                <div className="space-y-4">
                                    {[
                                        "Dedicated Sports Marketing Experts",
                                        "Professional Sports Website Design",
                                        "SEO, AEO & GEO Optimization",
                                        "Local Sports Visibility Strategy",
                                        "Better Membership Conversion Systems",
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
                                    Our Sports Business Growth Process
                                </h2>
                                <p className="text-gray-600 mb-8 font-medium">Simple, Strategic & Performance-Focused Workflow</p>
                                <div className="space-y-6">
                                    {[
                                        { step: "1", title: "Sports Business Analysis", desc: "We understand your services, audience & business goals." },
                                        { step: "2", title: "Strategy & Planning", desc: "Our experts create customized sports growth strategies according to your requirements." },
                                        { step: "3", title: "Design, Development & Marketing", desc: "We build optimized sports platforms & launch customer-focused campaigns." },
                                        { step: "4", title: "Optimization & Growth", desc: "Continuous monitoring & optimization for better membership generation & online visibility." },
                                        { step: "5", title: "Long-Term Digital Support", desc: "We help sports businesses continuously improve trust, visibility & digital performance." }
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
                                { q: "Why is digital marketing important for sports businesses?", a: "Digital marketing helps sports businesses improve visibility, increase memberships & build stronger customer trust online." },
                                { q: "Does Scriza provide sports website development?", a: "Yes, Scriza develops professional sports websites with membership systems, training showcase sections & SEO-friendly structure." },
                                { q: "What is sports SEO?", a: "Sports SEO improves your visibility on Google Search, Google Maps & AI-powered search platforms when customers search for sports & fitness services online." },
                                { q: "What are AEO & GEO in sports marketing?", a: "AEO helps sports businesses appear in AI-generated answers & featured snippets, while GEO improves visibility in AI-powered search platforms like ChatGPT & Gemini." },
                                { q: "Can Scriza help sports academies generate more inquiries?", a: "Yes, we provide sports-focused SEO, advertising & membership generation strategies designed to improve inquiry quality & conversions." },
                                { q: "Do you provide sports digital solutions across India?", a: "Yes, Scriza provides sports-focused digital solutions across Noida, Delhi NCR & India." }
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
                            Ready To Grow Your Sports Business Online?
                        </h2>
                        <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto font-light">
                            Let’s create powerful digital solutions that help your sports business improve visibility, attract more members & build long-term customer trust.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <span className="text-lg">🔥 Book Free Sports Consultation</span>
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
                                <span>🏆 Start Growing Your Sports Business</span>
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </Link>

                        <div className="border-t border-white/20 pt-10">
                            <h4 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-6">Why Businesses Trust Scriza</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8 text-left text-xs md:text-sm font-medium text-gray-300">
                                {[
                                    "Sports Industry-Focused", "SEO, AEO & GEO Optimized",
                                    "Membership & Lead Generation", "Dedicated Support Team",
                                    "Sports Branding Specialists", "Trusted Across India"
                                ].map((trust, i) => (
                                    <div key={i} className="flex items-center space-x-2 justify-center lg:justify-start">
                                        <CheckCircle2 className="w-4 h-4 text-[#FE344C]" />
                                        <span>{trust}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs text-gray-500 font-bold tracking-widest uppercase">
                                Sports Growth Solutions • Local SEO Experts • Membership Generation Specialists • Long-Term Digital Growth Partner
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}