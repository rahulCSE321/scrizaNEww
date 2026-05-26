"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    ShoppingBag, Calendar, Phone, TrendingUp, CheckCircle2,
    MonitorSmartphone, ShoppingCart, Search, Megaphone,
    Share2, Palette, MapPin, Target, Zap, MessageCircle
} from "lucide-react";

export default function RetailSolutionsPage() {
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
                            Retail Industry Digital Solutions In Noida & India
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-4xl">
                            Smart Digital Solutions For <span className="text-[#FE344C]">Modern Retail Businesses</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-10">
                            In today’s competitive market, retail businesses need more than just products — they need strong branding, modern technology & performance-driven marketing to attract customers and increase sales.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help retail businesses build a powerful online presence through professional website development, retail marketing, branding, eCommerce solutions & customer-focused digital experiences. Whether you own a retail store, supermarket, fashion brand, electronics shop, lifestyle business or multi-location retail chain — our solutions are designed to help your business grow faster across Noida, Delhi NCR & India.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <ShoppingBag className="w-5 h-5" />
                                    <span>Start Your Retail Project</span>
                                </button>
                            </Link>
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Calendar className="w-5 h-5" />
                                    <span>Book Free Consultation</span>
                                </button>
                            </Link>
                            <Link href="/services">
                                <button className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold py-4 px-8 rounded-full transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <TrendingUp className="w-5 h-5" />
                                    <span>Grow Your Retail Sales</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 border-t border-white/20 pt-8">
                            {[
                                "Retail-Focused Digital Solutions",
                                "SEO & AI Search Optimized",
                                "High-Converting Retail Websites",
                                "Performance Marketing Experts",
                                "Trusted By Growing Businesses Across India"
                            ].map((point, i) => (
                                <div key={i} className="flex items-start space-x-2 text-sm text-gray-300 font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span>{point}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 2: WHY RETAIL BUSINESSES CHOOSE SCRIZA */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-6 leading-tight">
                                    We Help Retail Brands Attract More Customers & Increase Sales
                                </h2>
                                <p className="text-gray-600 mb-8 text-lg">
                                    Modern customers search online before visiting stores or making purchases. That’s why retail businesses need:
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                    {[
                                        "Strong online visibility",
                                        "Professional branding",
                                        "Fast & mobile-friendly websites",
                                        "High-converting eCommerce experiences",
                                        "Local SEO optimization",
                                        "Performance marketing strategies"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-2 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                            <Target className="w-5 h-5 text-[#FE344C]" />
                                            <span className="text-sm font-semibold text-gray-800">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-[#02154F] p-8 md:p-12 rounded-2xl text-white shadow-xl relative">
                                <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#FE344C] rounded-full opacity-20 blur-xl"></div>
                                <h3 className="text-2xl font-bold mb-6">At Scriza, we create retail-focused digital solutions that help businesses:</h3>
                                <ul className="space-y-4">
                                    {[
                                        "Increase customer engagement",
                                        "Improve online sales",
                                        "Generate store inquiries",
                                        "Build brand trust",
                                        "Improve local visibility",
                                        "Grow long-term customer loyalty"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-center space-x-3">
                                            <div className="bg-[#FE344C] rounded-full p-1">
                                                <CheckCircle2 className="w-4 h-4 text-white" />
                                            </div>
                                            <span className="font-medium text-lg text-gray-200">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: COMPLETE DIGITAL SOLUTIONS */}
                <section className="py-20 bg-gray-50 border-t border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-black text-[#02154F] mb-4">
                                Everything Your Retail Brand Needs To Grow Online
                            </h2>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Web Dev */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <MonitorSmartphone className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Retail Website Development</h3>
                                <p className="text-gray-600 text-sm mb-6">Modern, responsive & SEO-friendly retail websites designed to improve customer experience & conversions.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Mobile-Friendly Design</li>
                                    <li>✔ Fast Loading Speed</li>
                                    <li>✔ Product Showcase Pages</li>
                                    <li>✔ Store Information Integration</li>
                                    <li>✔ SEO-Friendly Structure</li>
                                    <li>✔ Conversion-Focused UI</li>
                                </ul>
                            </div>

                            {/* eCommerce */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <ShoppingCart className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">eCommerce Development</h3>
                                <p className="text-gray-600 text-sm mb-6">Professional online store development solutions for retail businesses looking to sell products online.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Product Management</li>
                                    <li>✔ Secure Payment Integration</li>
                                    <li>✔ Inventory Management</li>
                                    <li>✔ Shopping Cart Optimization</li>
                                    <li>✔ Mobile Commerce Experience</li>
                                    <li>✔ Customer-Friendly Checkout</li>
                                </ul>
                            </div>

                            {/* SEO */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Search className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Retail SEO Services</h3>
                                <p className="text-gray-600 text-sm mb-6">Improve your retail business visibility on Google Search, Maps & AI-powered search platforms.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Local SEO Optimization</li>
                                    <li>✔ Product Keyword Ranking</li>
                                    <li>✔ AI Search Visibility</li>
                                    <li>✔ Google Business Profile</li>
                                    <li>✔ SEO Content Strategy</li>
                                    <li>✔ AEO & GEO Optimization</li>
                                </ul>
                            </div>

                            {/* Performance Marketing */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Megaphone className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Retail Performance Marketing</h3>
                                <p className="text-gray-600 text-sm mb-6">ROI-focused advertising campaigns designed to increase sales, footfall & customer inquiries.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Google Ads</li>
                                    <li>✔ Meta Ads</li>
                                    <li>✔ Instagram Advertising</li>
                                    <li>✔ YouTube Promotions</li>
                                    <li>✔ Retargeting Campaigns</li>
                                    <li>✔ Seasonal Campaign Marketing</li>
                                </ul>
                            </div>

                            {/* Social Media */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Share2 className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Social Media Marketing</h3>
                                <p className="text-gray-600 text-sm mb-6">Creative social media campaigns designed to increase customer engagement & brand awareness.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Build online communities</li>
                                    <li>✔ Promote products effectively</li>
                                    <li>✔ Increase customer interaction</li>
                                    <li>✔ Improve social engagement</li>
                                    <li>✔ Run promotional campaigns</li>
                                </ul>
                            </div>

                            {/* Branding */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Palette className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Retail Branding & Design</h3>
                                <p className="text-gray-600 text-sm mb-6">Professional branding solutions that make your retail business look trusted & premium.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Logo Design</li>
                                    <li>✔ Store Branding</li>
                                    <li>✔ Product Packaging Design</li>
                                    <li>✔ Social Media Creatives</li>
                                    <li>✔ Promotional Graphics</li>
                                    <li>✔ Retail Campaign Designs</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 4: WHY STRATEGIES DELIVER & SECTION 5: AGENCY IN NOIDA */}
                <section className="py-20 bg-[#02154F] text-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                            {/* Section 4 Content */}
                            <div>
                                <h2 className="text-3xl font-black mb-6">Retail Growth Strategies Built Around Customer Behavior</h2>
                                <p className="text-gray-300 italic mb-8">"Good marketing creates visibility. Smart retail strategy increases customer purchases."</p>

                                <h3 className="text-xl font-bold mb-4 text-[#FE344C]">At Scriza, our solutions help businesses:</h3>
                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    {[
                                        "Improve customer trust", "Increase repeat purchases",
                                        "Enhance shopping experience", "Improve online visibility",
                                        "Generate more store visits", "Increase conversion rates"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-2">
                                            <Zap className="w-4 h-4 text-[#FE344C]" />
                                            <span className="text-sm">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-white/10 p-6 rounded-xl border border-white/20">
                                    <p className="font-semibold mb-2">Our team combines:</p>
                                    <p className="text-[#FE344C] font-bold text-lg">Technology + Marketing + Branding + Consumer psychology + Performance optimization</p>
                                    <p className="mt-2 text-sm text-gray-300">to create scalable retail growth solutions.</p>
                                </div>
                            </div>

                            {/* Section 5 Content */}
                            <div className="bg-white text-[#02154F] p-8 md:p-12 rounded-2xl shadow-xl">
                                <div className="flex items-center space-x-3 mb-6">
                                    <MapPin className="w-8 h-8 text-[#FE344C]" />
                                    <h2 className="text-2xl font-black">Retail Digital Marketing Agency In Noida</h2>
                                </div>
                                <p className="text-gray-600 mb-6 font-medium">
                                    Helping Retail Businesses Grow Across India. Scriza is a trusted retail digital solutions company in Noida helping retail brands improve visibility, customer engagement & online sales across India. We work with:
                                </p>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {[
                                        "Fashion Stores", "Grocery Businesses", "Electronics Shops",
                                        "Lifestyle Brands", "Beauty & Cosmetic", "Furniture Businesses",
                                        "Multi-Location Chains", "Local Retail Shops"
                                    ].map((item, i) => (
                                        <span key={i} className="bg-gray-100 text-gray-800 px-3 py-1.5 rounded-md text-sm font-semibold border border-gray-200">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-sm font-bold bg-[#02154F]/5 p-4 rounded-lg border border-[#02154F]/10">
                                    Whether you want to increase store traffic, improve eCommerce sales or build a stronger retail brand — Scriza delivers complete retail-focused digital solutions.
                                </p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* SECTION 6: WHO CAN BENEFIT & SECTION 7: WHY PREFER SCRIZA */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl text-center">
                        <h2 className="text-3xl font-black text-[#02154F] mb-10">Who Can Benefit From Our Retail Solutions?</h2>
                        <div className="flex flex-wrap justify-center gap-4 mb-20">
                            {[
                                "Fashion Retail Brands", "Grocery Stores", "Electronics Shops",
                                "Cosmetic Businesses", "Furniture Stores", "Sports Retailers",
                                "Footwear Brands", "Jewelry Businesses", "Lifestyle Stores", "Multi-Brand Retail Chains"
                            ].map((niche, i) => (
                                <div key={i} className="bg-white border-2 border-[#02154F] text-[#02154F] font-bold px-6 py-3 rounded-full hover:bg-[#02154F] hover:text-white transition-colors duration-300 shadow-sm">
                                    {niche}
                                </div>
                            ))}
                        </div>

                        <div className="bg-gray-50 rounded-3xl p-8 md:p-16 border border-gray-100">
                            <h2 className="text-3xl font-black text-[#02154F] mb-4">Why Retail Brands Prefer Scriza</h2>
                            <p className="text-lg text-gray-600 mb-10">More Than A Service Provider — Your Retail Growth Partner</p>
                            <p className="max-w-2xl mx-auto text-gray-500 mb-10">
                                Unlike traditional agencies, Scriza combines retail marketing, branding, development & technology under one team.
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
                                {[
                                    "Dedicated Retail Marketing Experts",
                                    "Retail-Focused SEO Strategies",
                                    "High-Converting Website Design",
                                    "Better Customer Experience",
                                    "Faster Communication",
                                    "Transparent Growth Reporting",
                                    "Long-Term Business Support"
                                ].map((benefit, i) => (
                                    <div key={i} className="flex flex-col items-center text-center space-y-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                        <CheckCircle2 className="w-8 h-8 text-[#FE344C]" />
                                        <span className="font-semibold text-gray-800 text-sm">{benefit}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 8: PROCESS */}
                <section className="py-20 bg-[#02154F] text-white">
                    <div className="container mx-auto px-4 max-w-6xl text-center">
                        <h2 className="text-3xl md:text-4xl font-black mb-4">Our Retail Business Growth Process</h2>
                        <p className="text-gray-300 mb-16">Simple, Strategic & Performance-Oriented Workflow</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { step: "1", title: "Retail Business Analysis", desc: "We understand your products, audience, competitors & market positioning." },
                                { step: "2", title: "Strategy & Planning", desc: "Our experts create customized retail growth strategies according to your business goals." },
                                { step: "3", title: "Design, Development & Marketing", desc: "We build optimized digital experiences & launch growth-focused campaigns." },
                                { step: "4", title: "Optimization & Scaling", desc: "Continuous tracking, marketing optimization & performance improvements for better ROI." }
                            ].map((process, i) => (
                                <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors text-left relative overflow-hidden">
                                    <div className="text-6xl font-black text-white/5 absolute -right-2 -top-4">{process.step}</div>
                                    <div className="w-12 h-12 bg-[#FE344C] rounded-full flex items-center justify-center font-bold text-xl mb-6 relative z-10">
                                        {process.step}
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 relative z-10">{process.title}</h3>
                                    <p className="text-gray-400 text-sm relative z-10">{process.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 9: FAQ */}
                <section className="py-20 bg-gray-50">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <h2 className="text-3xl font-black text-[#02154F] text-center mb-12">Frequently Asked Questions</h2>
                        <div className="space-y-6">
                            {[
                                {
                                    q: "How can digital marketing help retail businesses?",
                                    a: "Digital marketing helps retail businesses improve visibility, attract customers, increase sales & build long-term brand trust."
                                },
                                {
                                    q: "Does Scriza provide eCommerce development for retail businesses?",
                                    a: "Yes, Scriza develops professional eCommerce websites & online stores for retail brands across India."
                                },
                                {
                                    q: "What retail marketing services do you provide?",
                                    a: "We provide SEO, performance marketing, social media marketing, branding, website development & lead generation services for retail businesses."
                                },
                                {
                                    q: "Can Scriza help local retail stores grow online?",
                                    a: "Yes, we provide local SEO & marketing strategies designed specifically for local retail businesses."
                                },
                                {
                                    q: "Do you provide retail solutions across India?",
                                    a: "Yes, Scriza provides retail-focused digital solutions for businesses across Noida, Delhi NCR & India."
                                }
                            ].map((faq, i) => (
                                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                    <h3 className="text-lg font-bold text-[#02154F] mb-2">{faq.q}</h3>
                                    <p className="text-gray-600">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 10: FINAL CTA */}
                <section className="py-24 bg-gradient-to-br from-[#FE344C] to-[#d12437] text-white text-center">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                            Ready To Grow Your Retail Business Online?
                        </h2>
                        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
                            Let’s create powerful retail-focused digital solutions that help your business attract more customers, increase sales & build a strong brand presence.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#02154F] hover:bg-gray-900 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Calendar className="w-5 h-5" />
                                    <span>Book Free Retail Consultation</span>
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
                                    <ShoppingBag className="w-5 h-5" />
                                    <span>Start Your Retail Growth Journey</span>
                                </button>
                            </Link>
                        </div>

                        <div className="text-sm font-bold uppercase tracking-widest text-white/80 border-t border-white/20 pt-8 inline-block">
                            Retail-Focused Strategies • SEO & AI Search Optimized • Dedicated Growth Experts • Trusted Across India
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}