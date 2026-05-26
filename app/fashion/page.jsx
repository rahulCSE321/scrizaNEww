"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    ShoppingBag, Phone, TrendingUp, CheckCircle2, XCircle,
    Monitor, Search, Megaphone, ShieldCheck, Target, Zap,
    MessageCircle, PenTool, Database, HelpCircle, ArrowRight,
    MapPin, Heart, Sparkles, Layers, Eye
} from "lucide-react";

export default function FashionSolutionsPage() {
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
                            <Sparkles className="w-4 h-4" />
                            <span>Fashion & Apparel Digital Solutions In Noida, Delhi NCR & India</span>
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-5xl">
                            Build A Fashion Brand That <span className="text-[#FE344C]">Attracts Customers</span>, Increases Sales & Stands Out Online
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-8">
                            Today’s customers discover fashion brands online before making purchases. If your fashion business is not visually attractive, trusted & professionally presented online, customers often choose competitors with a stronger digital presence.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help fashion brands build premium digital experiences through high-converting fashion websites, branding, eCommerce development, social media growth & performance-driven marketing strategies. Whether you run a Clothing Brand, Fashion Boutique, Designer Label, Streetwear Brand, Luxury Fashion Brand, Ethnic Wear Business, Footwear Brand, or Fashion Accessories Store — Scriza helps you increase visibility, attract customers & build long-term brand authority.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <ShoppingBag className="w-5 h-5" />
                                    <span>Book Free Fashion Business Consultation</span>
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
                            <Link href="/sales-growth">
                                <button className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold py-4 px-8 rounded-full transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <TrendingUp className="w-5 h-5" />
                                    <span>Increase Fashion Sales & Visibility</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 border-t border-white/20 pt-8">
                            {[
                                "Fashion Industry-Focused",
                                "SEO, AEO & GEO Optimized",
                                "Premium Website Design",
                                "Social Media & Branding Experts",
                                "eCommerce Growth Focused",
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
                                Growing A Fashion Brand Online Is More Competitive Than Ever
                            </h2>
                            <p className="text-gray-600">
                                Today’s customers compare fashion brands online before purchasing products. Without a strong digital presence, fashion businesses lose valuable customers and revenue opportunities every single day.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
                            {[
                                "Low online sales despite quality products",
                                "Weak social media engagement",
                                "Poor Google visibility",
                                "Outdated or slow fashion websites",
                                "Weak online branding & presentation",
                                "High advertising costs with low ROI",
                                "Poor customer trust & retention",
                                "Competitors growing faster online",
                                "Difficulty building premium brand image",
                                "Losing customers to visually stronger brands"
                            ].map((challenge, i) => (
                                <div key={i} className="flex items-start space-x-3 bg-red-50/50 p-4 rounded-xl border border-red-100">
                                    <XCircle className="w-5 h-5 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700 font-medium text-sm md:text-base">{challenge}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-[#02154F] p-8 rounded-2xl text-white text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/absurdity.png')] opacity-5"></div>
                            <h3 className="text-2xl font-bold mb-4 relative z-10">That’s Where Scriza Helps Fashion Brands Grow Faster</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 relative z-10">
                                {[
                                    "Increase online sales", "Build premium brand identity",
                                    "Improve social reach", "Create optimized eCommerce",
                                    "Improve customer engagement", "Build stronger branding",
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

                {/* SECTION 3: WHY MODERN CUSTOMERS TRUST DIGITAL-FIRST BRANDS */}
                <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl font-black text-[#02154F] mb-6">
                                    Your Online Presence Influences Buying Decisions
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    A strong digital experience builds customer confidence before they even purchase from your brand. Today’s fashion customers trust brands that:
                                </p>
                                <div className="space-y-3">
                                    {[
                                        "Have premium websites",
                                        "Showcase products professionally",
                                        "Maintain active social media presence",
                                        "Respond quickly to inquiries",
                                        "Share engaging visual content",
                                        "Provide smooth online shopping experience"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-3 text-sm md:text-base font-semibold text-gray-800">
                                            <ShieldCheck className="w-5 h-5 text-[#FE344C] flex-shrink-0" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                                <h3 className="text-xl font-bold text-[#02154F] mb-6">At Scriza, we help fashion businesses build:</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { title: "Better Customer Engagement", desc: "Interactive digital experiences that convert occasional browsers into fans." },
                                        { title: "Stronger Online Credibility", desc: "Aspirational layout frameworks that mirror high-end fashion standards." },
                                        { title: "Higher Sales Conversion", desc: "Streamlined modern checkout paths engineered to maximize cart values." },
                                        { title: "Long-Term Brand Authority", desc: "Securing your brand's unique narrative and space in a busy online arena." }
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
                                Complete Digital Solutions For Fashion Brands
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">Everything Your Fashion Business Needs To Grow Online</p>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto mt-4"></div>
                        </div>

                        <div className="space-y-16">
                            {/* Solution 1: Web Dev & eCommerce */}
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                                <div className="lg:col-span-1">
                                    <Monitor className="w-12 h-12 text-[#FE344C] mb-4" />
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Fashion Website & eCommerce Development</h3>
                                    <p className="text-gray-600 text-sm mb-4">Premium Fashion Websites Designed To Increase Online Sales. Optimized fully for product layout aesthetics and conversion performance.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Looking For A Premium Fashion Website?</p>
                                        <Link href="/contact" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Talk To Our Fashion Website Experts
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { t: "Optimization Focus", l: ["Mobile responsiveness", "Fast loading performance", "Fashion product presentation", "Shopping experience optimization", "Premium visual design", "Conversion-focused UI/UX"] },
                                        { t: "Features Include", l: ["Product Showcase Pages", "Shopping Cart Integration", "Secure Payment Gateway", "WhatsApp Integration", "Size & Variant Management", "SEO-Friendly Structure", "Secure Checkout System", "Mobile Commerce Optimization"] }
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
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Fashion SEO, AEO & GEO Services</h3>
                                    <p className="text-gray-600 text-sm mb-4">Improve Your Visibility On Google & AI Search Platforms. Claim vital rankings where shoppers actively query retail solutions.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Want More Fashion Customers From Google?</p>
                                        <Link href="/seo-consultation" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Book Free Fashion SEO Consultation
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Target Visibility Channels</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Google Search Results</li>
                                            <li>✔ Google Shopping Visibility</li>
                                            <li>✔ AI Overviews</li>
                                            <li>✔ ChatGPT & Gemini Discovery</li>
                                            <li>✔ Voice Search Results</li>
                                            <li>✔ Featured Snippets</li>
                                        </ul>
                                        <div className="mt-4 pt-3 border-t border-gray-100 text-xs italic text-gray-500">
                                            Search terms: “Best clothing brand near me”, “Fashion boutique in Noida”, “Women’s fashion store online”, “Streetwear brand in India”
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Our SEO Services Include</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Local SEO Optimization</li>
                                            <li>✔ Fashion Keyword Research</li>
                                            <li>✔ Technical SEO & Content Tuning</li>
                                            <li>✔ AEO (Answer Engine Optimization)</li>
                                            <li>✔ GEO (Generative Engine Optimization)</li>
                                            <li>✔ Google Business Profile Optimization</li>
                                            <li>✔ Schema Markup Implementation</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Solution 3: Ads, Social, Branding & Management */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Megaphone className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Fashion Performance Marketing</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Reach More Fashion Buyers Through Smart Advertising Campaigns configured for online product sales, scale traffic, and checkout return value optimization.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Google Ads & Meta Ads Management</li>
                                        <li>✔ Instagram Promotions & YouTube Ad Funnels</li>
                                        <li>✔ Influencer Collaborations & Retargeting Setup</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Eye className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Social Media Marketing</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Build A Fashion Brand Customers Love To Follow. Keep your marketing output consistently stylish, premium, aspirational & highly active.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Create premium visual assets & collection launches</li>
                                        <li>✔ Form secure online community interaction paths</li>
                                        <li>✔ Platforms: Instagram, Facebook, Pinterest, YouTube</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <PenTool className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Fashion Branding & Creative Design</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Create A Premium Fashion Brand Identity. Asset layouts built to positively govern customer trust and long term luxury appeal metrics.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ Fashion Logo & Premium Packaging Design</li>
                                        <li>✔ Product Branding & Creative Campaigns</li>
                                        <li>✔ Social Media & Full Identity Assets</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                                    <Database className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h3 className="text-xl font-bold text-[#02154F] mb-3">Customer & Order Management</h3>
                                    <p className="text-sm text-gray-600 mb-4 flex-grow">Simplify Customer Experience & Online Order Management. Structure backend flow protocols using top digital architecture systems.</p>
                                    <ul className="space-y-1 text-sm text-gray-700 font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                                        <li>✔ CRM Integration & WhatsApp Automation</li>
                                        <li>✔ Order Tracking & Continuous Lead Systems</li>
                                        <li>✔ Automated Follow-Ups & Engagement Solutions</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 5: WHY FASHION BRANDS CHOOSE SCRIZA */}
                <section className="py-20 bg-[#02154F] text-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-black mb-6">
                                    Digital Solutions Built Around Fashion Psychology & Brand Growth
                                </h2>
                                <p className="text-gray-300 mb-8">
                                    Fashion marketing is not just about visibility — it is about presentation, emotion & customer experience. Unlike generic agencies, we operate directly within aesthetic alignment parameters.
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        "Fashion buying psychology",
                                        "Fashion brand storytelling",
                                        "eCommerce conversion metrics",
                                        "Social media growth strategy",
                                        "Fashion branding aesthetics",
                                        "Influencer & trend marketing"
                                    ].map((point, i) => (
                                        <div key={i} className="flex items-center space-x-2">
                                            <Target className="w-5 h-5 text-[#FE344C]" />
                                            <span className="text-sm font-medium">{point}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white/10 p-8 rounded-2xl border border-white/20">
                                <h3 className="text-xl font-bold mb-6">Our fashion-focused strategies help businesses:</h3>
                                <ul className="space-y-4">
                                    {[
                                        "Build stronger customer trust",
                                        "Improve online fashion visibility",
                                        "Increase product sales",
                                        "Improve social media presence",
                                        "Create premium fashion branding",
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
                                Fashion Digital Agency In Noida
                            </h2>
                            <p className="text-gray-600">
                                Helping Fashion Brands Grow Across India. Scriza is a trusted fashion digital solutions partner helping apparel houses master visibility, web architecture layout setups, and online conversions.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 mb-12">
                            <h3 className="text-xl font-bold text-[#02154F] mb-6 text-center">Who Can Benefit From Our Fashion Solutions?</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {[
                                    { name: "Clothing Brands", icon: ShoppingBag }, { name: "Fashion Boutiques", icon: Heart },
                                    { name: "Designer Labels", icon: Sparkles }, { name: "Streetwear Brands", icon: Layers },
                                    { name: "Luxury Fashion", icon: Sparkles }, { name: "Footwear Brands", icon: Layers },
                                    { name: "Accessories Stores", icon: ShoppingBag }, { name: "Jewelry Brands", icon: Heart },
                                    { name: "Designer Wear", icon: Monitor }, { name: "Multi-Location Brands", icon: MapPin }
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
                                <p className="text-gray-600 mb-8 font-medium">Your Long-Term Fashion Growth Partner</p>
                                <div className="space-y-4">
                                    {[
                                        "Dedicated Fashion Marketing Experts",
                                        "Premium Fashion Website Design",
                                        "SEO, AEO & GEO Optimization",
                                        "Fashion eCommerce Architecture Expertise",
                                        "Better Sales Conversion Systems",
                                        "Faster Communication & Support",
                                        "Transparent Analytical Reporting",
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
                                    Our Fashion Business Growth Process
                                </h2>
                                <p className="text-gray-600 mb-8 font-medium">Simple, Creative & Performance-Focused Workflow</p>
                                <div className="space-y-6">
                                    {[
                                        { step: "1", title: "Fashion Brand Analysis", desc: "We understand your products, target audience profiles & specific brand growth benchmarks." },
                                        { step: "2", title: "Strategy & Planning", desc: "Our specialists outline highly targeted retail traction plans optimized for scaling catalogs." },
                                        { step: "3", title: "Design, Development & Marketing", desc: "We deploy premium web layouts, checkout frameworks & launch target digital sales funnels." },
                                        { step: "4", title: "Optimization & Growth", desc: "Continuous metric tracking to boost conversion returns and search market visibility footprints." },
                                        { step: "5", title: "Long-Term Digital Support", desc: "Assisting apparel brands with ongoing development, layout tuning, and marketing iteration." }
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
                                { q: "Why is digital marketing important for fashion brands?", a: "Digital marketing helps fashion businesses improve visibility, increase online sales & build stronger customer engagement." },
                                { q: "Does Scriza provide fashion website development?", a: "Yes, Scriza develops premium fashion websites & eCommerce stores with SEO-friendly structure & mobile optimization." },
                                { q: "What is fashion SEO?", a: "Fashion SEO improves your visibility on Google Search, Google Shopping & AI-powered search platforms when customers search for fashion products online." },
                                { q: "What are AEO & GEO in fashion marketing?", a: "AEO helps fashion brands appear in AI-generated answers & featured snippets, while GEO improves visibility in AI-powered search platforms like ChatGPT & Gemini." },
                                { q: "Can Scriza help fashion brands increase online sales?", a: "Yes, we provide fashion-focused SEO, advertising & eCommerce growth strategies designed to improve sales & customer engagement." },
                                { q: "Do you provide fashion digital solutions across India?", a: "Yes, Scriza provides fashion-focused digital solutions across Noida, Delhi NCR & India." }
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
                            Ready To Grow Your Fashion Brand Online?
                        </h2>
                        <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto font-light">
                            Let’s create premium digital solutions that help your fashion business improve visibility, attract customers & increase online sales.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <span className="text-lg">🔥 Book Free Fashion Consultation</span>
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
                                <span>👗 Start Growing Your Fashion Brand</span>
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </Link>

                        <div className="border-t border-white/20 pt-10">
                            <h4 className="text-sm uppercase tracking-widest text-gray-400 font-bold mb-6">Why Businesses Trust Scriza</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8 text-left text-xs md:text-sm font-medium text-gray-300">
                                {[
                                    "Fashion Industry-Focused", "SEO, AEO & GEO Optimized",
                                    "eCommerce & Branding Experts", "Dedicated Support Team",
                                    "Premium Design Specialists", "Trusted Across India"
                                ].map((trust, i) => (
                                    <div key={i} className="flex items-center space-x-2 justify-center lg:justify-start">
                                        <CheckCircle2 className="w-4 h-4 text-[#FE344C]" />
                                        <span>{trust}</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs text-gray-500 font-bold tracking-widest uppercase">
                                Fashion Growth Solutions • Local SEO Experts • eCommerce Growth Specialists • Long-Term Digital Growth Partner
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}