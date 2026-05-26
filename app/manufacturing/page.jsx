"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    Factory, Calendar, Phone, TrendingUp, CheckCircle2,
    Monitor, Database, Users, Search, Megaphone,
    Palette, MapPin, Target, Zap, MessageCircle, Settings
} from "lucide-react";

export default function ManufacturingSolutionsPage() {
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
                            Manufacturing Industry Digital Solutions In Noida & India
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-4xl">
                            Smart Digital Solutions For <span className="text-[#FE344C]">Modern Manufacturing Businesses</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-10">
                            Modern manufacturing businesses need more than production capacity — they need strong digital presence, operational efficiency & modern technology to stay competitive in today’s market.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help manufacturing companies build powerful digital systems through professional website development, industrial branding, ERP solutions, lead generation & performance-driven marketing strategies. Whether you are a machinery manufacturer, industrial supplier, factory owner, product manufacturer or B2B manufacturing company — our solutions are designed to help your business attract clients, improve operations & generate long-term growth across Noida, Delhi NCR & India.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Factory className="w-5 h-5" />
                                    <span>Start Your Manufacturing Project</span>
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
                                    <span>Generate More Industrial Leads</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 border-t border-white/20 pt-8">
                            {[
                                "Manufacturing-Focused Digital Solutions",
                                "SEO & AI Search Optimized",
                                "High-Converting Industrial Websites",
                                "B2B Lead Generation Experts",
                                "Trusted By Businesses Across India"
                            ].map((point, i) => (
                                <div key={i} className="flex items-start space-x-2 text-sm text-gray-300 font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span>{point}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 2: WHY MANUFACTURING BUSINESSES CHOOSE SCRIZA */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-6 leading-tight">
                                    We Help Manufacturers Build Strong Digital Presence & Generate B2B Leads
                                </h2>
                                <p className="text-gray-600 mb-8 text-lg">
                                    Today, buyers, distributors & industrial clients search online before contacting manufacturers or suppliers. That’s why manufacturing businesses need:
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                    {[
                                        "Professional online presence",
                                        "SEO-friendly industrial websites",
                                        "Strong branding & credibility",
                                        "B2B lead generation systems",
                                        "ERP & automation solutions",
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
                                <h3 className="text-2xl font-bold mb-6">At Scriza, we help manufacturing businesses:</h3>
                                <ul className="space-y-4">
                                    {[
                                        "Increase industrial inquiries",
                                        "Improve online visibility",
                                        "Build client trust",
                                        "Generate B2B leads",
                                        "Improve operational efficiency",
                                        "Strengthen market positioning"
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

                {/* SECTION 3: COMPLETE DIGITAL SOLUTIONS FOR MANUFACTURING */}
                <section className="py-20 bg-gray-50 border-t border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-black text-[#02154F] mb-4">
                                Everything Your Manufacturing Business Needs To Scale
                            </h2>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Web Dev */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Monitor className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Manufacturing Website Development</h3>
                                <p className="text-gray-600 text-sm mb-6">Professional, responsive & SEO-friendly manufacturing websites designed to showcase products, services & industrial capabilities.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Mobile-Friendly Design</li>
                                    <li>✔ Product & Machinery Showcase</li>
                                    <li>✔ Company Profile Pages</li>
                                    <li>✔ Inquiry Forms</li>
                                    <li>✔ SEO-Friendly Structure</li>
                                    <li>✔ High-Speed Performance</li>
                                </ul>
                            </div>

                            {/* ERP & CRM */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Database className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">ERP & CRM Solutions For Manufacturers</h3>
                                <p className="text-gray-600 text-sm mb-6">Automate operations & improve workflow management with custom ERP & CRM systems.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Manage inventory</li>
                                    <li>✔ Track production processes</li>
                                    <li>✔ Handle customer inquiries</li>
                                    <li>✔ Improve reporting systems</li>
                                    <li>✔ Centralize operations</li>
                                    <li>✔ Improve team productivity</li>
                                </ul>
                            </div>

                            {/* B2B Lead Gen */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Users className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">B2B Lead Generation Services</h3>
                                <p className="text-gray-600 text-sm mb-6">Performance-focused lead generation strategies designed for industrial businesses & manufacturers.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Generate qualified industrial leads</li>
                                    <li>✔ Reach distributors & buyers</li>
                                    <li>✔ Improve inquiry conversion</li>
                                    <li>✔ Increase business visibility</li>
                                    <li>✔ Build long-term client relationships</li>
                                </ul>
                            </div>

                            {/* SEO */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Search className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Manufacturing SEO Services</h3>
                                <p className="text-gray-600 text-sm mb-6">Improve your visibility on Google Search, Maps & AI-powered search platforms.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Industrial SEO Optimization</li>
                                    <li>✔ Local SEO</li>
                                    <li>✔ Technical SEO</li>
                                    <li>✔ AEO & GEO Optimization</li>
                                    <li>✔ AI Search Visibility</li>
                                    <li>✔ Product Keyword Ranking</li>
                                </ul>
                            </div>

                            {/* Performance Marketing */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Megaphone className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Industrial Performance Marketing</h3>
                                <p className="text-gray-600 text-sm mb-6">ROI-focused advertising campaigns designed to attract business clients, dealers & industrial buyers.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Google Ads</li>
                                    <li>✔ LinkedIn Marketing</li>
                                    <li>✔ Meta Ads</li>
                                    <li>✔ YouTube Advertising</li>
                                    <li>✔ Retargeting Campaigns</li>
                                    <li>✔ Industrial Brand Promotion</li>
                                </ul>
                            </div>

                            {/* Branding */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Palette className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Branding & Creative Design</h3>
                                <p className="text-gray-600 text-sm mb-6">Professional branding solutions that make manufacturing businesses look trusted, modern & credible.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Logo Design</li>
                                    <li>✔ Company Profile Design</li>
                                    <li>✔ Product Catalog Design</li>
                                    <li>✔ Industrial Brochure Design</li>
                                    <li>✔ Social Media Creatives</li>
                                    <li>✔ Corporate Branding</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 4: WHY OUR STRATEGIES PERFORM BETTER */}
                <section className="py-20 bg-[#02154F] text-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                            {/* Section 4 Content */}
                            <div>
                                <h2 className="text-3xl font-black mb-6">Industrial Growth Strategies Built For Long-Term Success</h2>
                                <p className="text-gray-300 italic mb-8">"Good visibility attracts attention. Smart digital strategy generates industrial business opportunities."</p>

                                <h3 className="text-xl font-bold mb-4 text-[#FE344C]">At Scriza, our manufacturing-focused solutions help businesses:</h3>
                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    {[
                                        "Improve industrial credibility", "Generate more B2B inquiries",
                                        "Increase online authority", "Improve operational efficiency",
                                        "Build stronger customer trust", "Scale business growth effectively"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-2">
                                            <Settings className="w-4 h-4 text-[#FE344C]" />
                                            <span className="text-sm">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-white/10 p-6 rounded-xl border border-white/20">
                                    <p className="font-semibold mb-2">Our experts combine:</p>
                                    <p className="text-[#FE344C] font-bold text-lg">Technology + Marketing + Automation + Branding + Industrial business strategy</p>
                                    <p className="mt-2 text-sm text-gray-300">to create scalable manufacturing growth systems.</p>
                                </div>
                            </div>

                            {/* Section 5 Content: AGENCY IN NOIDA */}
                            <div className="bg-white text-[#02154F] p-8 md:p-12 rounded-2xl shadow-xl">
                                <div className="flex items-center space-x-3 mb-6">
                                    <MapPin className="w-8 h-8 text-[#FE344C]" />
                                    <h2 className="text-2xl font-black">Manufacturing Digital Agency In Noida</h2>
                                </div>
                                <p className="text-gray-600 mb-6 font-medium">
                                    Helping Manufacturing Companies Grow Across India. Scriza is a trusted digital solutions company in Noida helping manufacturing businesses improve visibility, automate operations & generate industrial leads across India. We work with:
                                </p>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {[
                                        "Machinery Manufacturers", "Industrial Equipment Suppliers", "Product Manufacturers",
                                        "Packaging Companies", "Textile Manufacturers", "Electronics Manufacturers",
                                        "Chemical Industries", "Automotive Manufacturers"
                                    ].map((item, i) => (
                                        <span key={i} className="bg-gray-100 text-gray-800 px-3 py-1.5 rounded-md text-sm font-semibold border border-gray-200">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-sm font-bold bg-[#02154F]/5 p-4 rounded-lg border border-[#02154F]/10">
                                    Whether you want better online visibility, ERP implementation or industrial lead generation — Scriza delivers complete growth-focused digital solutions for manufacturing companies.
                                </p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* SECTION 6: WHO CAN BENEFIT & SECTION 7: WHY PREFER SCRIZA */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl text-center">
                        <h2 className="text-3xl font-black text-[#02154F] mb-10">Who Can Benefit From Our Manufacturing Solutions?</h2>
                        <div className="flex flex-wrap justify-center gap-4 mb-20">
                            {[
                                "Machinery Manufacturers", "Industrial Factories", "Product Manufacturers",
                                "Packaging Companies", "Electronics Industries", "Textile Manufacturers",
                                "Automotive Businesses", "Chemical Industries", "Industrial Suppliers", "B2B Manufacturing Companies"
                            ].map((niche, i) => (
                                <div key={i} className="bg-white border-2 border-[#02154F] text-[#02154F] font-bold px-6 py-3 rounded-full hover:bg-[#02154F] hover:text-white transition-colors duration-300 shadow-sm">
                                    {niche}
                                </div>
                            ))}
                        </div>

                        <div className="bg-gray-50 rounded-3xl p-8 md:p-16 border border-gray-100">
                            <h2 className="text-3xl font-black text-[#02154F] mb-4">Why Manufacturers Prefer Scriza</h2>
                            <p className="text-lg text-gray-600 mb-10">More Than A Service Provider — Your Industrial Growth Partner</p>
                            <p className="max-w-2xl mx-auto text-gray-500 mb-10">
                                Unlike traditional agencies, Scriza combines industrial technology, branding, development & marketing under one experienced team.
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
                                {[
                                    "Dedicated Industrial Marketing Experts",
                                    "B2B Lead Generation Strategy",
                                    "ERP & Automation Expertise",
                                    "High-Converting Industrial Websites",
                                    "Faster Communication",
                                    "Transparent Reporting",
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
                        <h2 className="text-3xl md:text-4xl font-black mb-4">Our Manufacturing Business Growth Process</h2>
                        <p className="text-gray-300 mb-16">Simple, Strategic & Performance-Oriented Workflow</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { step: "1", title: "Manufacturing Business Analysis", desc: "We understand your products, operations, market competition & industrial goals." },
                                { step: "2", title: "Strategy & Planning", desc: "Our experts create customized manufacturing growth strategies according to your business requirements." },
                                { step: "3", title: "Development, Branding & Marketing", desc: "We build optimized digital systems & launch performance-driven campaigns." },
                                { step: "4", title: "Optimization & Scaling", desc: "Continuous monitoring, reporting & optimization for better industrial growth & ROI." }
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
                                    q: "How can digital marketing help manufacturing businesses?",
                                    a: "Digital marketing helps manufacturing businesses improve visibility, attract industrial buyers & generate qualified B2B leads."
                                },
                                {
                                    q: "Does Scriza provide ERP solutions for manufacturers?",
                                    a: "Yes, Scriza provides custom ERP & CRM solutions designed for manufacturing operations & workflow management."
                                },
                                {
                                    q: "What services do you provide for manufacturing companies?",
                                    a: "We provide website development, ERP solutions, SEO, branding, lead generation & performance marketing for manufacturing businesses."
                                },
                                {
                                    q: "Can Scriza help local manufacturing companies grow online?",
                                    a: "Yes, we provide local SEO & industrial marketing strategies designed for manufacturing businesses across India."
                                },
                                {
                                    q: "Do you provide manufacturing digital solutions across India?",
                                    a: "Yes, Scriza provides manufacturing-focused digital solutions across Noida, Delhi NCR & India."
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
                            Ready To Scale Your Manufacturing Business Digitally?
                        </h2>
                        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
                            Let’s create powerful digital solutions that help your manufacturing business generate industrial leads, improve operations & build a stronger market presence.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#02154F] hover:bg-gray-900 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Calendar className="w-5 h-5" />
                                    <span>Book Free Manufacturing Consultation</span>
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
                                    <Factory className="w-5 h-5" />
                                    <span>Start Your Industrial Growth Journey</span>
                                </button>
                            </Link>
                        </div>

                        <div className="text-sm font-bold uppercase tracking-widest text-white/80 border-t border-white/20 pt-8 inline-block">
                            Manufacturing-Focused Strategies • SEO & AI Search Optimized • ERP & Automation Experts • Trusted Across India
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}