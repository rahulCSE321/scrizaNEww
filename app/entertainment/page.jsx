"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    Film, Phone, TrendingUp, CheckCircle2, XCircle,
    Monitor, Search, Megaphone, ShieldCheck, Target, Zap,
    MessageCircle, PenTool, Database, HelpCircle, ArrowRight,
    MapPin, Music, Video, Gamepad2, Mic2, Users, PlayCircle, Tv
} from "lucide-react";

export default function EntertainmentSolutionsPage() {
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
                            <Film className="w-4 h-4" />
                            <span>Entertainment Digital Solutions In Noida, Delhi NCR & India</span>
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-5xl">
                            Increase Audience Engagement, <span className="text-[#FE344C]">Build Brand Visibility</span> & Grow Your Entertainment Business Online
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-8">
                            Today’s audience discovers entertainment brands online before attending events, booking services or engaging with content. If your entertainment business is not visible, engaging & professionally presented online, audiences often choose competitors who appear more active digitally.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help entertainment businesses build premium digital presence through creative branding, high-converting websites, social media growth, event promotions & performance-driven marketing strategies. Whether you run an Event Management Company, Music Brand, Production House, Artist Management Agency, DJ Business, Gaming Brand, OTT Platform, or Entertainment Startup — Scriza helps you increase visibility, audience engagement & booking inquiries.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <PlayCircle className="w-5 h-5" />
                                    <span>Book Free Entertainment Consultation</span>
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
                                    <span>Increase Audience Engagement</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 border-t border-white/20 pt-8">
                            {[
                                "Entertainment Industry-Focused",
                                "SEO, AEO & GEO Optimized",
                                "Creative Website Design",
                                "Social Media Growth Experts",
                                "Audience Engagement Focused",
                                "Trusted By Brands Across India"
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
                                Growing An Entertainment Brand Online Is More Competitive Than Ever
                            </h2>
                            <p className="text-gray-600">
                                Today’s audiences compare entertainment brands online before engaging, attending events or booking services. Without a strong digital presence, entertainment businesses lose audience engagement every day.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
                            {[
                                "Low audience engagement despite quality content",
                                "Poor social media reach & visibility",
                                "Outdated or slow entertainment websites",
                                "Weak online branding & audience trust",
                                "High promotional costs with low ROI",
                                "Competitors gaining more online attention",
                                "Poor event promotion performance",
                                "Difficulty generating bookings & inquiries",
                                "Weak video & content marketing strategy",
                                "Losing audience attention to digitally stronger competitors"
                            ].map((challenge, i) => (
                                <div key={i} className="flex items-start space-x-3 bg-red-50/50 p-4 rounded-xl border border-red-100">
                                    <XCircle className="w-5 h-5 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700 font-medium text-sm md:text-base">{challenge}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-[#02154F] p-8 rounded-2xl text-white text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/absurdity.png')] opacity-5"></div>
                            <h3 className="text-2xl font-bold mb-4 relative z-10">That’s Where Scriza Helps Entertainment Businesses Grow Faster</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 relative z-10">
                                {[
                                    "Increase audience engagement", "Improve online visibility",
                                    "Build stronger branding", "Generate event inquiries",
                                    "Improve social media", "Build creative websites",
                                    "Create scalable growth systems"
                                ].map((item, i) => (
                                    <div key={i} className="bg-white/10 p-3 rounded-lg border border-white/10 flex items-center justify-center text-center">
                                        <span className="text-xs md:text-sm font-semibold text-gray-200">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: WHY MODERN AUDIENCES TRUST DIGITAL-FIRST BRANDS */}
                <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl font-black text-[#02154F] mb-6">
                                    Your Online Presence Influences Audience Attention
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    A strong digital presence builds excitement before audiences even interact with your brand. Today’s audiences trust entertainment brands that:
                                </p>
                                <div className="space-y-3">
                                    {[
                                        "Appear active on social media",
                                        "Have modern & creative websites",
                                        "Share engaging content consistently",
                                        "Respond quickly to inquiries",
                                        "Maintain strong online reputation",
                                        "Create immersive digital experiences"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-3 text-sm md:text-base font-semibold text-gray-800">
                                            <ShieldCheck className="w-5 h-5 text-[#FE344C] flex-shrink-0" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                                <h3 className="text-xl font-bold text-[#02154F] mb-6">At Scriza, we help entertainment businesses build:</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { title: "Better Audience Engagement", desc: "Interactive digital experiences that keep your audience captivated." },
                                        { title: "Stronger Online Credibility", desc: "Professional portfolios and showcases that build immediate trust." },
                                        { title: "Higher Booking Conversion", desc: "Optimized funnels turning fans and viewers into confirmed bookings." },
                                        { title: "Long-Term Brand Authority", desc: "Establishing your brand as a leading voice in the entertainment industry." }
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
                                Complete Digital Solutions For Entertainment Businesses
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">Everything Your Entertainment Brand Needs To Grow Online</p>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto mt-4"></div>
                        </div>

                        <div className="space-y-16">
                            {/* Solution 1: Web Dev */}
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                                <div className="lg:col-span-1">
                                    <Monitor className="w-12 h-12 text-[#FE344C] mb-4" />
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Entertainment Website Development</h3>
                                    <p className="text-gray-600 text-sm mb-4">Creative Entertainment Websites Designed To Increase Engagement & Bookings. We create modern platforms optimized for visual appeal.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Looking For A Creative Entertainment Website?</p>
                                        <Link href="/contact" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Talk To Our Website Experts
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { t: "Optimization Focus", l: ["Mobile responsiveness", "Fast loading performance", "Booking inquiry conversion", "Audience engagement", "Premium visual experience", "Creative brand presentation"] },
                                        { t: "Features Include", l: ["Event Showcase Pages", "Artist & Service Profiles", "Booking Inquiry Forms", "WhatsApp Integration", "Gallery & Video Sections", "SEO-Friendly Structure", "Multi-Platform Integration"] }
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
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Entertainment SEO, AEO & GEO</h3>
                                    <p className="text-gray-600 text-sm mb-4">Improve Your Visibility On Google & AI Search Platforms. Be the first choice when audiences search for entertainment services.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Want More Entertainment Leads From Google?</p>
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
                                            Search terms: “Best event company near me”, “DJ services in Noida”, “Production house near me”, “Entertainment company in Delhi NCR”
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Our SEO Services Include</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Local SEO Optimization</li>
                                            <li>✔ Entertainment Keyword Research</li>
                                            <li>✔ Technical SEO</li>
                                            <li>✔ Entertainment Content Optimization</li>
                                            <li>✔ AEO (Answer Engine Optimization)</li>
                                            <li>✔ GEO (Generative Engine Optimization)</li>
                                            <li>✔ Google Business Profile Optimization</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Solution 3: Ads, Social, Branding & CRM */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Megaphone className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Performance Marketing</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Reach More Audiences Through Smart Advertising Campaigns designed to increase event bookings, ticket sales & content reach.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Google Ads & Meta Ads</li>
                                        <li>✔ Instagram & YouTube Campaigns</li>
                                        <li>✔ Influencer Promotions</li>
                                        <li>✔ Retargeting Campaigns</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <MessageCircle className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Social Media Marketing</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Build Audience Attention Through a Powerful Social Media Presence. Entertainment marketing should feel exciting & creative.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Create viral-ready content</li>
                                        <li>✔ Increase audience interaction</li>
                                        <li>✔ Promote events & launches</li>
                                        <li>✔ Platforms: Instagram, YouTube, X (Twitter)</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <PenTool className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Branding & Creative Design</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Create A Memorable Entertainment Brand Identity. Your branding directly impacts audience attention & brand recall.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Entertainment Logo Design</li>
                                        <li>✔ Event Branding & Posters</li>
                                        <li>✔ Social Media & Video Creatives</li>
                                        <li>✔ Complete Brand Identity Design</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Database className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Booking Management & Lead Systems</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Simplify Booking Inquiries & Audience Communication. Manage leads efficiently through modern digital systems.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ CRM & WhatsApp Automation</li>
                                        <li>✔ Booking Inquiry Systems</li>
                                        <li>✔ Lead Tracking Systems</li>
                                        <li>✔ Audience Management Solutions</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 5: WHY ENTERTAINMENT BUSINESSES CHOOSE SCRIZA */}
                <section className="py-20 bg-[#02154F] text-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-black mb-6">
                                    Digital Solutions Built Around Audience Psychology & Brand Growth
                                </h2>
                                <p className="text-gray-300 mb-8">
                                    Entertainment marketing is not just about visibility — it is about engagement, excitement & audience connection. Unlike generic agencies, we deeply understand social media growth systems.
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        "Audience engagement psychology",
                                        "Entertainment content strategy",
                                        "Social media growth systems",
                                        "Conversion-focused websites",
                                        "Entertainment branding strategy",
                                        "Viral marketing optimization"
                                    ].map((point, i) => (
                                        <div key={i} className="flex items-center space-x-2">
                                            <Target className="w-5 h-5 text-[#FE344C]" />
                                            <span className="text-sm font-medium">{point}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white/10 p-8 rounded-2xl border border-white/20">
                                <h3 className="text-xl font-bold mb-6">Our entertainment strategies help businesses:</h3>
                                <ul className="space-y-4">
                                    {[
                                        "Build stronger audience trust",
                                        "Improve online entertainment visibility",
                                        "Increase booking inquiries",
                                        "Improve audience engagement",
                                        "Create premium entertainment branding",
                                        "Build long-term digital authority"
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
                                Entertainment Digital Agency In Noida
                            </h2>
                            <p className="text-gray-600">
                                Helping Entertainment Businesses Grow Across India. Scriza is a trusted digital solutions company helping entertainment brands improve visibility, audience engagement & booking generation.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 mb-12">
                            <h3 className="text-xl font-bold text-[#02154F] mb-6 text-center">Who Can Benefit From Our Entertainment Solutions?</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {[
                                    { name: "Event Management", icon: Users }, { name: "Music Brands", icon: Music },
                                    { name: "Production Houses", icon: Film }, { name: "Artist Agencies", icon: Mic2 },
                                    { name: "DJ & Live Biz", icon: Music }, { name: "Gaming Brands", icon: Gamepad2 },
                                    { name: "OTT & Media", icon: Tv }, { name: "Entertainment Startups", icon: Video },
                                    { name: "Influencer Brands", icon: Tv }, { name: "Multi-Location", icon: MapPin }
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
                                <p className="text-gray-600 mb-8 font-medium">Your Long-Term Entertainment Growth Partner</p>
                                <div className="space-y-4">
                                    {[
                                        "Dedicated Entertainment Marketing Experts",
                                        "Creative Entertainment Website Design",
                                        "SEO, AEO & GEO Optimization",
                                        "Audience Growth Strategy",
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
                                    Our Entertainment Growth Process
                                </h2>
                                <p className="text-gray-600 mb-8 font-medium">Simple, Creative & Performance-Focused Workflow</p>
                                <div className="space-y-6">
                                    {[
                                        { step: "1", title: "Entertainment Business Analysis", desc: "We understand your services, audience & brand goals." },
                                        { step: "2", title: "Strategy & Planning", desc: "Our experts create customized entertainment growth strategies according to your requirements." },
                                        { step: "3", title: "Design, Development & Marketing", desc: "We build optimized platforms & launch audience-focused campaigns." },
                                        { step: "4", title: "Optimization & Growth", desc: "Continuous monitoring & optimization for better engagement & booking generation." },
                                        { step: "5", title: "Long-Term Digital Support", desc: "We help businesses continuously improve visibility, audience growth & digital performance." }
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
                                { q: "Why is digital marketing important for entertainment businesses?", a: "Digital marketing helps entertainment businesses improve visibility, increase audience engagement & generate more bookings online." },
                                { q: "Does Scriza provide entertainment website development?", a: "Yes, Scriza develops creative entertainment websites with booking systems, gallery sections & SEO-friendly structure." },
                                { q: "What is entertainment SEO?", a: "Entertainment SEO improves your visibility on Google Search, Google Maps & AI-powered search platforms when audiences search for entertainment services online." },
                                { q: "What are AEO & GEO in entertainment marketing?", a: "AEO helps entertainment businesses appear in AI-generated answers & featured snippets, while GEO improves visibility in AI-powered search platforms like ChatGPT & Gemini." },
                                { q: "Can Scriza help entertainment businesses increase audience engagement?", a: "Yes, we provide entertainment-focused SEO, social media growth & advertising strategies designed to improve engagement & bookings." },
                                { q: "Do you provide entertainment digital solutions across India?", a: "Yes, Scriza provides entertainment-focused digital solutions across Noida, Delhi NCR & India." }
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
                            Ready To Grow Your Entertainment Brand Online?
                        </h2>
                        <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto font-light">
                            Let’s create premium digital solutions that help your entertainment business improve visibility, increase audience engagement & generate more bookings.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <span className="text-lg">🔥 Book Free Entertainment Consultation</span>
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
                                <span>🎬 Start Growing Your Entertainment Brand</span>
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </Link>

                        <div className="border-t border-white/20 pt-10">
                            <h4 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-6">Why Businesses Trust Scriza</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8 text-left text-xs md:text-sm font-medium text-gray-300">
                                {[
                                    "Entertainment Industry-Focused", "SEO, AEO & GEO Optimized",
                                    "Audience Engagement Experts", "Dedicated Support Team",
                                    "Creative Branding Specialists", "Trusted Across India"
                                ].map((trust, i) => (
                                    <div key={i} className="flex items-center space-x-2 justify-center lg:justify-start">
                                        <CheckCircle2 className="w-4 h-4 text-[#FE344C]" />
                                        <span>{trust}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs text-gray-500 font-bold tracking-widest uppercase">
                                Entertainment Growth Solutions • Local SEO Experts • Audience Engagement Specialists • Long-Term Digital Partner
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}