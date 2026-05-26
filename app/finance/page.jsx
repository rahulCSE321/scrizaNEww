
"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    Cpu, Phone, TrendingUp, CheckCircle2, XCircle,
    Monitor, Search, Megaphone, ShieldCheck, Target, Zap,
    MessageCircle, PenTool, Database, HelpCircle, ArrowRight,
    MapPin, Layout, Code, Server, UserCheck, Landmark, DollarSign,
    Briefcase, FileText, Award, BarChart3, Users2, Workflow
} from "lucide-react";

export default function FinanceSolutionsPage() {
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
                            <Landmark className="w-4 h-4" />
                            <span>Finance & Financial Services Digital Solutions In Noida, Delhi NCR & India</span>
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-5xl">
                            Build Trust, Generate Financial Leads & <span className="text-[#FE344C]">Grow Your Finance Business</span> Online
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-8">
                            Today’s customers search online before choosing a financial advisor, loan consultant, investment company or finance service provider. If your finance business is not visible, trusted & professionally presented online, potential clients often choose competitors who appear more credible digitally.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help finance businesses build strong digital presence through high-converting finance websites, local SEO, branding, lead generation & performance-driven marketing strategies. Whether you are a Financial Advisor, Loan Consultant, CA Firm, Insurance Company, Investment Advisor, FinTech Startup, Tax Consultant, or Wealth Management Company — Scriza helps finance businesses improve visibility, build customer trust & generate high-quality financial leads across Noida, Delhi NCR & India.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <BarChart3 className="w-5 h-5" />
                                    <span>📊 Book Free Finance Business Consultation</span>
                                </button>
                            </Link>
                            <Link href="/callback">
                                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Phone className="w-5 h-5" />
                                    <span>📞 Request Callback</span>
                                </button>
                            </Link>
                            <Link href="https://wa.me/yourwhatsappnumber">
                                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe57] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <MessageCircle className="w-5 h-5" />
                                    <span>💬 Chat On WhatsApp</span>
                                </button>
                            </Link>
                            <Link href="/leads">
                                <button className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold py-4 px-8 rounded-full transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <TrendingUp className="w-5 h-5" />
                                    <span>💰 Generate More Financial Leads</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 border-t border-white/20 pt-8">
                            {[
                                "Finance Industry-Focused Digital Solutions",
                                "SEO, AEO & GEO Optimized",
                                "High-Converting Finance Website Design",
                                "Lead Generation Focused Strategies",
                                "Trust & Authority-Based Branding",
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

                {/* SECTION 2: COMMON CHALLENGES FINANCE BUSINESSES FACE */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-4">
                                Growing A Finance Business Online Is More Competitive Than Ever
                            </h2>
                            <p className="text-gray-600">
                                Today’s customers compare financial service providers online before making inquiries or investments. Without a strong digital presence, finance businesses often struggle to build trust & attract quality clients consistently.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
                            {[
                                "Low client inquiries despite strong financial expertise",
                                "Poor Google visibility for finance services",
                                "Weak online trust & credibility",
                                "Outdated or unprofessional finance websites",
                                "Difficulty generating qualified financial leads",
                                "High competition from established financial brands",
                                "Weak local SEO performance",
                                "Poor social media engagement",
                                "Difficulty explaining financial services clearly",
                                "Losing clients to digitally stronger competitors"
                            ].map((challenge, i) => (
                                <div key={i} className="flex items-start space-x-3 bg-red-50/50 p-4 rounded-xl border border-red-100">
                                    <XCircle className="w-5 h-5 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700 font-medium text-sm md:text-base">{challenge}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-[#02154F] p-8 rounded-2xl text-white text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/absurdity.png')] opacity-5"></div>
                            <h3 className="text-2xl font-bold mb-4 relative z-10">That’s Where Scriza Helps Finance Businesses Grow Faster</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 relative z-10">
                                {[
                                    "Generate high-quality financial leads", "Improve Google & AI visibility",
                                    "Build stronger financial branding", "Create trust-focused digital experiences",
                                    "Improve client communication", "Build high-converting finance websites",
                                    "Create scalable lead generation systems"
                                ].map((item, i) => (
                                    <div key={i} className="bg-white/10 p-3 rounded-lg border border-white/10 flex items-center justify-center text-center">
                                        <span className="text-xs md:text-sm font-semibold text-gray-200">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: WHY MODERN CUSTOMERS TRUST DIGITAL-FIRST FINANCE BRANDS */}
                <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl font-black text-[#02154F] mb-6">
                                    Your Online Presence Influences Financial Decisions
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    A strong digital presence builds customer confidence before they even contact your business. Today’s customers trust finance businesses that:
                                </p>
                                <div className="space-y-3">
                                    {[
                                        "Appear on Google Search & Maps",
                                        "Have professional & secure websites",
                                        "Clearly explain financial services",
                                        "Respond quickly to inquiries",
                                        "Maintain strong online credibility",
                                        "Share informative financial content"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-3 text-sm md:text-base font-semibold text-gray-800">
                                            <ShieldCheck className="w-5 h-5 text-[#FE344C] flex-shrink-0" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                                <h3 className="text-xl font-bold text-[#02154F] mb-6">At Scriza, we help finance businesses build:</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { title: "Better customer trust", desc: "Interactive features and presentation layers that display transparent, secure credentials." },
                                        { title: "Stronger online authority", desc: "Rank high for competitive industry keywords and positioning matrices." },
                                        { title: "Higher inquiry conversion", desc: "Seamless contact architectures designed to maximize financial lead capture profiles." },
                                        { title: "Long-term financial brand credibility", desc: "Setting your consultancy, practice, or brand as a verified local benchmark." }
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

                {/* SECTION 4: COMPLETE DIGITAL SOLUTIONS FOR FINANCE BUSINESSES */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-black text-[#02154F] mb-4">
                                Complete Digital Solutions For Finance Businesses
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">Everything Your Finance Business Needs To Grow Online</p>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto mt-4"></div>
                        </div>

                        <div className="space-y-16">
                            {/* Solution 1: Finance Website Dev */}
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                                <div className="lg:col-span-1">
                                    <Code className="w-12 h-12 text-[#FE344C] mb-4" />
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Finance Website Development</h3>
                                    <p className="text-gray-600 text-sm mb-4">Professional Finance Websites Designed To Generate Leads. We construct digital web layers focused heavily on mobile scaling and verified visibility paths.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Looking For A Professional Finance Website?</p>
                                        <Link href="/contact" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Talk To Our Finance Website Experts
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { t: "Optimization Focus", l: ["Mobile responsiveness", "Fast loading performance", "Lead inquiry conversion", "SEO ranking", "Trust & credibility building", "User-focused experience"] },
                                        { t: "Features Include", l: ["Financial Service Pages", "Consultation Booking Forms", "WhatsApp Integration", "Google Maps Integration", "Blog & Resource Sections", "SEO-Friendly Structure", "Secure Contact Forms", "Conversion-Focused UI/UX"] }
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

                            {/* Solution 2: Finance SEO, AEO & GEO */}
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                                <div className="lg:col-span-1">
                                    <Search className="w-12 h-12 text-[#FE344C] mb-4" />
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Finance SEO, AEO & GEO Services</h3>
                                    <p className="text-gray-600 text-sm mb-4">Improve Your Visibility On Google & AI Search Platforms. We position your platforms right where prospective buyers make local financial service decisions.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Want More Financial Leads From Google Search?</p>
                                        <Link href="/seo-consultation" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Book Free Finance SEO Consultation
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Target Search Placements</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Google Search Results</li>
                                            <li>✔ Google Maps</li>
                                            <li>✔ AI Overviews</li>
                                            <li>✔ ChatGPT & Gemini Discovery</li>
                                            <li>✔ Voice Search Results</li>
                                            <li>✔ Featured Snippets</li>
                                        </ul>
                                        <div className="mt-4 pt-3 border-t border-gray-100 text-xs italic text-gray-500">
                                            Customers query phrases like: “Best financial advisor near me”, “Loan consultant in Noida”, “CA firm near me”, “Investment advisor in Delhi NCR”
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Our SEO Engine Includes</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Local SEO Optimization</li>
                                            <li>✔ Finance Keyword Research</li>
                                            <li>✔ Technical SEO</li>
                                            <li>✔ Financial Content Optimization</li>
                                            <li>✔ AEO (Answer Engine Optimization)</li>
                                            <li>✔ GEO (Generative Engine Optimization)</li>
                                            <li>✔ Google Business Profile Optimization</li>
                                            <li>✔ Schema Markup Implementation</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Remaining Solutions: Grid layout */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                                    <Megaphone className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#02154F] mb-2">Finance Performance Marketing</h4>
                                    <p className="text-gray-600 text-sm mb-4">Reach More Clients Through Smart Advertising Campaigns designed to scale financial inquiries, consultation bookings, brand visibility, and lead quality.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 text-xs text-gray-700 font-medium space-y-1">
                                        <p className="font-bold text-[#02154F] mb-1">Platforms We Manage:</p>
                                        <p>• Google Ads & Meta Ads</p>
                                        <p>• LinkedIn Ads & YouTube Campaigns</p>
                                        <p>• Retargeting & Financial Awareness Campaigns</p>
                                    </div>
                                </div>

                                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                                    <Users2 className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#02154F] mb-2">Social Media Marketing For Finance</h4>
                                    <p className="text-gray-600 text-sm mb-4">Finance marketing should feel trustworthy, educational & professional. We help businesses share strategic financial awareness content and scale online authority across LinkedIn, Instagram, Facebook, and YouTube.</p>
                                </div>

                                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                                    <PenTool className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#02154F] mb-2">Finance Branding & Creative Design</h4>
                                    <p className="text-gray-600 text-sm mb-4">Your branding directly impacts customer confidence & trust. We create a trusted financial brand identity via Logo Design, Corporate Branding, Financial Brochures, Social Media Creatives, and complete Presentation architectures.</p>
                                </div>

                                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                                    <Workflow className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#02154F] mb-2">Lead Management & CRM Solutions</h4>
                                    <p className="text-gray-600 text-sm mb-4">Simplify Financial Inquiry & Client Management. We seamlessly integrate systems using CRM Integration, WhatsApp Automation, Lead Tracking Systems, Automated Follow-Ups, and Booking workflows.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 5: WHY FINANCE BUSINESSES CHOOSE SCRIZA */}
                <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-10"></div>
                    <div className="container mx-auto px-4 max-w-6xl relative z-10">
                        <div className="max-w-3xl mx-auto text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-black mb-4">Digital Solutions Built Around Trust, Authority & Lead Generation</h2>
                            <p className="text-gray-400">Finance marketing is not just about visibility — it is about trust, credibility & customer confidence.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-[#FE344C]">At Scriza, our finance-focused strategies help businesses:</h3>
                                {[
                                    "Build stronger customer trust",
                                    "Improve financial visibility online",
                                    "Increase qualified lead generation",
                                    "Improve local search presence",
                                    "Create premium financial branding",
                                    "Build long-term business credibility"
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center space-x-3 text-gray-300 font-medium">
                                        <CheckCircle2 className="w-5 h-5 text-[#FE344C] flex-shrink-0" />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                                <h3 className="text-lg font-bold mb-4 text-white">Unlike generic agencies, we understand:</h3>
                                <ul className="space-y-2 text-sm text-gray-300">
                                    <li>📈 Financial customer psychology</li>
                                    <li>🤝 Trust-based finance marketing</li>
                                    <li>💻 Conversion-focused finance websites</li>
                                    <li>📍 Local SEO for finance businesses</li>
                                    <li>🎨 Financial branding strategy</li>
                                    <li>🎯 Lead generation optimization</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 6: FINANCE DIGITAL AGENCY IN NOIDA */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-5xl text-center">
                        <MapPin className="w-12 h-12 text-[#FE344C] mx-auto mb-4" />
                        <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-6">Helping Finance Businesses Grow Across India</h2>
                        <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
                            Scriza is a trusted finance digital solutions company in Noida helping financial advisors, consultants & finance brands improve visibility, customer engagement & lead generation across India. We work closely with Financial Advisors, CA Firms, Loan Consultants, Insurance Companies, Investment Advisors, Wealth Management Firms, FinTech Startups, and Tax Consultants.
                        </p>
                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 inline-block text-left max-w-2xl mx-auto">
                            <p className="font-bold text-[#02154F] mb-2 text-center">Whether your company needs:</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-700 font-medium">
                                <div>✔ More financial leads</div>
                                <div>✔ Better Google rankings</div>
                                <div>✔ A professional finance website</div>
                                <div>✔ Financial branding</div>
                                <div>✔ Lead automation systems</div>
                                <div>✔ Finance marketing campaigns</div>
                            </div>
                        </div>
                        <p className="text-gray-500 text-xs mt-4">Scriza provides complete finance-focused digital solutions under one expert team.</p>
                    </div>
                </section>

                {/* SECTION 7: WHO CAN BENEFIT FROM OUR FINANCE SOLUTIONS? */}
                <section className="py-16 bg-gray-50 border-t border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <h3 className="text-2xl font-black text-center text-[#02154F] mb-12">Our finance digital services are ideal for:</h3>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                            {[
                                "Financial Advisors", "CA Firms", "Tax Consultants", "Loan Consultants", "Insurance Companies",
                                "Wealth Management Firms", "FinTech Businesses", "Investment Advisory Firms", "Accounting Companies", "Multi-Location Financial Brands"
                            ].map((item, i) => (
                                <div key={i} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center">
                                    <DollarSign className="w-6 h-6 text-[#FE344C] mb-2" />
                                    <span className="text-sm font-bold text-[#02154F]">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 8: WHY FINANCE BUSINESSES PREFER SCRIZA */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-black text-[#02154F]">More Than A Service Provider — Your Long-Term Financial Growth Partner</h2>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto mt-4"></div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { title: "Dedicated Finance Marketing Experts", icon: UserCheck },
                                { title: "Professional Finance Website Design", icon: Layout },
                                { title: "SEO, AEO & GEO Optimization", icon: Search },
                                { title: "Local Financial Visibility Strategy", icon: MapPin },
                                { title: "Better Lead Conversion Systems", icon: Target },
                                { title: "Faster Communication & Support", icon: Zap },
                                { title: "Transparent Reporting", icon: FileText },
                                { title: "Long-Term Digital Growth Support", icon: Award }
                            ].map((box, i) => (
                                <div key={i} className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex items-start space-x-4">
                                    <box.icon className="w-8 h-8 text-[#FE344C] flex-shrink-0" />
                                    <div>
                                        <h4 className="font-bold text-[#02154F] text-sm md:text-base leading-snug">{box.title}</h4>
                                        <p className="text-xs text-gray-500 mt-1">Engineered to bring sustainable, compliant scaling paths.</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 9: OUR FINANCE BUSINESS GROWTH PROCESS */}
                <section className="py-20 bg-gray-50 border-t border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-black text-[#02154F]">Simple, Strategic & Performance-Focused Workflow</h2>
                            <p className="text-gray-600 mt-2">Our Finance Business Growth Process</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
                            {[
                                { step: "1", title: "Finance Business Analysis", desc: "We understand your services, audience & business goals thoroughly." },
                                { step: "2", title: "Strategy & Planning", desc: "Our experts create customized finance growth strategies according to your requirements." },
                                { step: "3", title: "Design, Development & Marketing", desc: "We build optimized finance platforms & launch customer-focused campaigns." },
                                { step: "4", title: "Optimization & Growth", desc: "Continuous monitoring & optimization for better lead generation & online visibility." },
                                { step: "5", title: "Long-Term Digital Support", desc: "We help finance businesses continuously improve trust, visibility & digital performance." }
                            ].map((proc, i) => (
                                <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative">
                                    <span className="absolute top-4 right-4 text-3xl font-black text-gray-100">{proc.step}</span>
                                    <h4 className="font-bold text-[#02154F] text-base mb-2 relative z-10 pr-6">{proc.title}</h4>
                                    <p className="text-xs text-gray-500 leading-relaxed">{proc.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 10: FREQUENTLY ASKED QUESTIONS */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <div className="text-center mb-16">
                            <HelpCircle className="w-12 h-12 text-[#FE344C] mx-auto mb-4" />
                            <h2 className="text-3xl font-black text-[#02154F]">Frequently Asked Questions</h2>
                        </div>
                        <div className="space-y-6">
                            {[
                                { q: "Why is digital marketing important for finance businesses?", a: "Digital marketing helps finance businesses improve visibility, generate more qualified leads & build stronger customer trust online where modern consumer searches begin." },
                                { q: "Does Scriza provide finance website development?", a: "Yes, Scriza develops professional finance websites complete with consultation booking systems, secure UI layers, and highly optimized, SEO-friendly framework setups." },
                                { q: "What is finance SEO?", a: "Finance SEO explicitly tunes your visibility architecture on Google Search and AI platforms so you appear prominently when clients search for local financial products and advisors." },
                                { q: "What are AEO & GEO in finance marketing?", a: "AEO (Answer Engine Optimization) helps finance businesses rank in structured AI responses and featured snippets. GEO (Generative Engine Optimization) handles branding discoveries inside model engines like ChatGPT and Gemini." },
                                { q: "Can Scriza help finance businesses generate more leads?", a: "Yes, we deploy focused advertising frameworks, high-impact landing structures, and local search components built intentionally to capture higher premium inquiries and organic conversions." },
                                { q: "Do you provide finance digital solutions across India?", a: "Yes, Scriza provides complete finance-focused digital solutions and ongoing campaign management across Noida, Delhi NCR, and all major commercial regions in India." }
                            ].map((faq, i) => (
                                <div key={i} className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                    <h4 className="font-bold text-[#02154F] text-base mb-2 flex items-start">
                                        <span className="text-[#FE344C] font-black mr-2">Q.</span>
                                        <span>{faq.q}</span>
                                    </h4>
                                    <p className="text-sm text-gray-600 pl-6 leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 11: FINAL HIGH-CONVERSION CTA */}
                <section className="bg-[#02154F] text-white py-20 relative overflow-hidden text-center border-t-4 border-[#FE344C]">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div className="container mx-auto px-4 relative z-10 max-w-4xl">
                        <h2 className="text-3xl md:text-5xl font-black mb-6">Ready To Grow Your Finance Business Online?</h2>
                        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10 font-light">
                            Let’s create professional digital solutions that help your finance business improve visibility, build trust & generate more qualified financial leads.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Zap className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                                    <span>🔥 Book Free Finance Consultation</span>
                                </button>
                            </Link>
                            <Link href="/callback">
                                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Phone className="w-5 h-5" />
                                    <span>📞 Request Callback</span>
                                </button>
                            </Link>
                            <Link href="https://wa.me/yourwhatsappnumber">
                                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe57] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <MessageCircle className="w-5 h-5" />
                                    <span>💬 Chat On WhatsApp</span>
                                </button>
                            </Link>
                            <Link href="/start">
                                <button className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold py-4 px-8 rounded-full transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <DollarSign className="w-5 h-5" />
                                    <span>💰 Start Growing Your Finance Business</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 border-t border-white/20 pt-8 max-w-3xl mx-auto mb-8">
                            {[
                                "Finance Industry-Focused Strategies",
                                "SEO, AEO & GEO Optimized",
                                "Lead Generation Experts",
                                "Dedicated Support Team",
                                "Trust-Based Branding Specialists",
                                "Trusted By Businesses Across India"
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col items-center text-center space-y-1">
                                    <CheckCircle2 className="w-4 h-4 text-[#FE344C]" />
                                    <span className="text-[10px] md:text-xs text-gray-300 font-medium leading-tight">{item}</span>
                                </div>
                            ))}
                        </div>

                        <p className="text-xs uppercase tracking-widest text-gray-400 font-bold border-t border-white/10 pt-6">
                            Finance Growth Solutions • Local SEO Experts • Financial Lead Generation Specialists • Long-Term Digital Growth Partner
                        </p>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}

