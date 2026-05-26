"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    ShoppingBag, Phone, TrendingUp, CheckCircle2, XCircle,
    Monitor, Search, Megaphone, ShieldCheck, Target, Zap,
    MessageCircle, PenTool, Database, HelpCircle, BarChart3,
    Users2, MapPin, Layout, Code, Award, UserCheck, Package,
    ArrowRight, DollarSign, Workflow, FileText
} from "lucide-react";

export default function EcommerceSolutionsPage() {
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
                            <ShoppingBag className="w-4 h-4" />
                            <span>eCommerce Growth Solutions In Noida, Delhi NCR & India</span>
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-5xl">
                            Increase Sales, Improve Conversions & <span className="text-[#FE344C]">Scale Your eCommerce Brand</span> Online
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-8">
                            Launching an eCommerce store is easy. Building a profitable eCommerce brand is the real challenge. Today’s customers compare products, pricing, reviews, branding & shopping experience before making purchases. If your store is slow, untrusted or poorly marketed, customers leave within seconds.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help eCommerce businesses build high-converting online stores through conversion-focused UI/UX, performance marketing, influencer marketing, SEO, AEO & GEO strategies designed for long-term growth. Whether you are a Fashion Store, Beauty Brand, Electronics Store, D2C Brand, Furniture Store, Health & Wellness Brand, Jewelry Store, or Multi-Vendor Store — Scriza helps eCommerce brands improve visibility, increase sales & scale customer acquisition across India.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <ShoppingBag className="w-5 h-5" />
                                    <span>🛍️ Book Free eCommerce Consultation</span>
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
                            <Link href="/sales">
                                <button className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold py-4 px-8 rounded-full transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <TrendingUp className="w-5 h-5" />
                                    <span>📈 Increase Sales & Conversion Rate</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 border-t border-white/20 pt-8">
                            {[
                                "eCommerce Conversion Experts",
                                "SEO, AEO & GEO Optimized",
                                "Influencer Marketing Specialists",
                                "High-Converting Store Design",
                                "Performance Marketing Focused",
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
                                Running An eCommerce Store Is More Competitive Than Ever
                            </h2>
                            <p className="text-gray-600">
                                Today’s customers have unlimited shopping options online. Without proper conversion optimization & branding, most eCommerce stores lose potential customers daily.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
                            {[
                                "High website traffic but low sales", "Poor conversion rates",
                                "Cart abandonment issues", "Weak product presentation",
                                "Low trust & brand credibility", "High advertising costs with low ROI",
                                "Poor influencer marketing strategy", "Weak social media engagement",
                                "Slow-loading eCommerce websites", "Competitors scaling faster online"
                            ].map((challenge, i) => (
                                <div key={i} className="flex items-start space-x-3 bg-red-50/50 p-4 rounded-xl border border-red-100">
                                    <XCircle className="w-5 h-5 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700 font-medium text-sm md:text-base">{challenge}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-[#02154F] p-8 rounded-2xl text-white text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/absurdity.png')] opacity-5"></div>
                            <h3 className="text-2xl font-bold mb-4 relative z-10">That’s Where Scriza Helps eCommerce Brands Scale Faster</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 relative z-10">
                                {[
                                    "Increase online sales", "Improve conversion rates", "Reduce cart abandonment",
                                    "Build premium brand identity", "Create influencer-driven growth",
                                    "Improve customer experience", "Build scalable eCommerce systems"
                                ].map((item, i) => (
                                    <div key={i} className="bg-white/10 p-3 rounded-lg border border-white/10 flex items-center justify-center text-center">
                                        <span className="text-xs md:text-sm font-semibold text-gray-200">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: ECOMMERCE GROWTH PROCESS */}
                <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-black text-[#02154F]">Our eCommerce Growth Process</h2>
                            <p className="text-gray-600 mt-2">Step-By-Step Growth Strategy Built For Scaling Online Stores</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { title: "Store & Brand Analysis", icon: Search, desc: "We identify exact conversion leakage points by analyzing speed, UX, and competitor positioning." },
                                { title: "Conversion Optimization", icon: Target, desc: "Turn more visitors into buyers by refining product pages, checkout flows, and trust signals." },
                                { title: "Performance Marketing", icon: Megaphone, desc: "Scale sales through data-driven Meta, Google, and Shopping ad campaigns with high ROAS." },
                                { title: "Influencer Marketing", icon: Users2, desc: "Build trust and generate viral engagement through niche influencers and creators." },
                                { title: "SEO, AEO & GEO", icon: Search, desc: "Improve organic visibility across Google, AI Overviews, and AI-powered search engines." },
                                { title: "Retention & Scaling", icon: Workflow, desc: "Build long-term growth through email/WhatsApp automation, loyalty systems, and upselling." }
                            ].map((step, i) => (
                                <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                    <step.icon className="w-12 h-12 text-[#FE344C] mb-6" />
                                    <h4 className="text-xl font-bold text-[#02154F] mb-3">{step.title}</h4>
                                    <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 4: COMPLETE SOLUTIONS */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-black text-[#02154F]">Complete Digital Solutions For eCommerce</h2>
                        </div>

                        <div className="space-y-16">
                            {/* Website Dev */}
                            <div className="grid lg:grid-cols-2 gap-12 items-center">
                                <div>
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-4">eCommerce Website Development</h3>
                                    <p className="text-gray-600 mb-6">High-Converting stores designed for mobile, speed, and premium brand presentation. Features include secure payment gateways, order tracking, and optimized checkout journeys.</p>
                                    <ul className="space-y-3">
                                        {["Product Showcase Pages", "Secure Payment Integration", "WhatsApp Integration", "Order Tracking Systems", "Conversion-Focused UI/UX"].map((item, i) => (
                                            <li key={i} className="flex items-center space-x-2 font-medium text-gray-700"><CheckCircle2 className="w-5 h-5 text-[#FE344C]" /> <span>{item}</span></li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                                    <Code className="w-16 h-16 text-[#FE344C] mb-4" />
                                    <h4 className="font-bold text-[#02154F]">Scale your D2C or Multi-Vendor store with a platform built to convert.</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="bg-[#02154F] text-white py-20 text-center">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <h2 className="text-4xl font-black mb-6">Ready To Scale Your eCommerce Brand Online?</h2>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/consultation" className="bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full">🔥 Book Free eCommerce Consultation</Link>
                            <Link href="/contact" className="bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full">💬 Chat On WhatsApp</Link>
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}