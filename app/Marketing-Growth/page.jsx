"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Link from "next/link";
import {
    CheckCircle2, ArrowRight, Phone, Target, Rocket, Check, Globe,
    ShieldCheck, Users, Search, MousePointerClick, Share2, FileText, TrendingUp, BarChart, MessageCircle
} from "lucide-react";

export default function MarketingGrowthServicesPage() {
    const features = [
        { title: "SEO, AEO & GEO Services", desc: "Improve your visibility on Google Search, AI search engines & voice search platforms with modern SEO strategies.", icon: Search },
        { title: "Performance Marketing", desc: "ROI-focused advertising campaigns designed to generate high-quality leads & sales.", icon: MousePointerClick },
        { title: "Social Media Marketing", desc: "Build a strong online presence through strategic social media marketing & creative content management.", icon: Share2 },
        { title: "Lead Generation Services", desc: "Generate targeted business inquiries through optimized marketing funnels & performance campaigns.", icon: Users },
        { title: "Content Marketing", desc: "SEO-friendly & conversion-focused content designed to improve rankings, trust & engagement.", icon: FileText },
        { title: "Brand Growth Strategy", desc: "Customized digital growth strategies designed according to your business goals, audience & industry competition.", icon: TrendingUp },
    ];

    const whyChoose = [
        { title: "Dedicated Marketing Experts", desc: "A seasoned team focused on better campaign optimization and continuous performance tracking." },
        { title: "Transparent & Fast Communication", desc: "Clear, transparent reporting and direct communication so you always know your ROI." },
        { title: "Multi-Platform Expertise", desc: "Complete support covering SEO, performance marketing, and diverse paid advertising channels." },
        { title: "Long-Term Growth Strategy", desc: "We combine strategy, creativity & performance marketing under one experienced team for sustainable scaling." },
        { title: "ROI-Focused Execution", desc: "We skip the vanity metrics and focus purely on generating leads, conversions, and revenue." }
    ];

    const modules = [
        "Conversion Optimization", "Audience Behavior Analysis",
        "AI Search Visibility", "ROI-Focused Campaigns",
        "Customer Engagement", "Multi-Platform Marketing",
        "Performance Tracking", "Business Growth Strategy"
    ];

    const whoWeServe = [
        "Startups", "eCommerce Brands", "Real Estate Companies", "Educational Institutes",
        "Healthcare Businesses", "Restaurants & Cafes", "SaaS Companies", "Coaches & Consultants",
        "Corporate Businesses", "Local Service Providers"
    ];

    const process = [
        { step: 1, title: "Business & Competitor Research", desc: "We analyze your market, competitors & audience behavior." },
        { step: 2, title: "Growth Strategy Planning", desc: "Our experts create customized marketing strategies aligned with your business goals." },
        { step: 3, title: "Campaign Launch & Optimization", desc: "We launch SEO, paid ads & social media campaigns optimized for performance." },
        { step: 4, title: "Reporting & Scaling", desc: "Continuous tracking, analytics & optimization for better ROI & business growth." }
    ];

    const benefits = [
        "Increase qualified leads", "Improve customer engagement",
        "Boost online visibility", "Generate higher conversions",
        "Build strong brand authority", "Improve return on investment (ROI)"
    ];

    const pageFaqs = [
        { question: "What marketing services does Scriza provide?", answer: "Scriza provides SEO, AEO, GEO, performance marketing, Meta Ads, Google Ads, social media marketing, content marketing & lead generation services." },
        { question: "What is AEO & GEO optimization?", answer: "AEO (Answer Engine Optimization) helps businesses appear in AI-generated answers, while GEO (Generative Engine Optimization) improves visibility in AI-powered search platforms like ChatGPT & Gemini." },
        { question: "Do you provide local SEO services?", answer: "Yes, Scriza provides local SEO solutions for businesses in Noida, Delhi NCR & across India." },
        { question: "How does performance marketing help businesses?", answer: "Performance marketing helps businesses generate measurable results such as leads, sales & conversions through targeted paid campaigns." },
        { question: "Do you manage social media accounts?", answer: "Yes, we provide complete social media management including content creation, posting strategy & engagement optimization." }
    ];

    return (
        <div className="min-h-screen flex flex-col font-sans bg-gray-50">
            <Header />
            <main className="flex-grow pb-12">

                {/* SECTION 1 — HERO */}
                <section className="bg-[#02154F] text-white py-20 md:py-28 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>
                    <div className="container mx-auto px-4 relative z-10 max-w-6xl text-center">
                        <div className="inline-flex items-center space-x-2 bg-[#FE344C]/20 text-[#FE344C] px-4 py-1.5 rounded-full mb-6 font-semibold text-sm border border-[#FE344C]/30 shadow-[0_0_15px_rgba(254,52,76,0.2)]">
                            <TrendingUp className="w-4 h-4 animate-pulse" />
                            <span>Marketing & Growth Solutions in Noida, Delhi NCR & India</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                            Marketing & Growth Solutions That Generate <br className="hidden md:block" />
                            <span className="text-[#FE344C]">Real Business Results</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
                            At Scriza, we help startups, local businesses & growing brands increase visibility, generate qualified leads & scale revenue through data-driven digital marketing strategies. From SEO and performance marketing to paid advertising, social media growth & lead generation — we create growth-focused marketing systems designed for measurable business success.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <span>Start Growing Your Business</span><ArrowRight className="w-5 h-5" />
                                </button>
                            </Link>
                            <Link href="/services">
                                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                                    <span>View Marketing Solutions</span>
                                </button>
                            </Link>
                            <Link href="/request-callback">
                                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Phone className="w-5 h-5" /><span>Book Free Consultation</span>
                                </button>
                            </Link>
                        </div>
                        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
                            <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> ROI-Focused Marketing Strategies</div>
                            <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> SEO, AEO & GEO Optimization</div>
                            <div className="flex items-center"><Users className="w-5 h-5 text-[#FE344C] mr-2" /> Lead Generation Focused Campaigns</div>
                            <div className="flex items-center"><ShieldCheck className="w-5 h-5 text-[#FE344C] mr-2" /> Trusted By Businesses Across India</div>
                        </div>
                    </div>
                </section>

                {/* SECTION 2 — WHY BUSINESSES CHOOSE SCRIZA */}
                <section className="py-20 bg-gray-50 border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="relative">
                                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80" alt="Marketing & Growth Solutions" className="rounded-3xl shadow-2xl border border-gray-200 relative z-10" />
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                                    We Focus On Growth, Leads & <span className="text-[#FE344C]">Long-Term Success</span>
                                </h2>
                                <p className="text-gray-600 mb-6 text-lg">Most marketing agencies focus only on impressions & vanity metrics. At Scriza, we focus on measurable business outcomes that help companies grow faster.</p>
                                <p className="text-[#02154F] font-bold text-lg mb-6">OUR MARKETING STRATEGIES ARE DESIGNED TO:</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                                    {benefits.map((item, i) => (
                                        <div key={i} className="flex items-center space-x-2 bg-white py-3 px-4 rounded-lg border border-gray-100 shadow-sm">
                                            <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0" />
                                            <span className="text-sm font-semibold text-[#02154F]">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="bg-[#FE344C]/10 border border-[#FE344C]/20 rounded-2xl p-6 text-center">
                                    <p className="text-[#02154F] font-bold mb-4">🚀 Want Marketing Strategies That Actually Generate Results?</p>
                                    <Link href="/request-callback">
                                        <button className="bg-[#02154F] hover:bg-[#0a2370] text-white font-bold py-3 px-6 rounded-full transition-all duration-300">
                                            👉 Book Free Marketing Consultation
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3 — OUR MARKETING & GROWTH SERVICES */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-7xl text-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                            Complete Digital Marketing Solutions For <span className="text-[#FE344C]">Modern Businesses</span>
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                            {features.map((feature, index) => {
                                const Icon = feature.icon;
                                return (
                                    <div key={index} className="group bg-gray-50 p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                                        <div className="relative z-10 w-16 h-16 shrink-0 rounded-2xl bg-white border border-gray-200 group-hover:bg-[#FE344C] group-hover:border-[#FE344C] transition-colors duration-500 flex items-center justify-center text-[#02154F] group-hover:text-white mb-6 shadow-sm">
                                            <Icon className="w-8 h-8" strokeWidth={1.5} />
                                        </div>
                                        <div className="relative z-10">
                                            <h3 className="text-lg font-bold text-[#02154F] mb-3 group-hover:text-[#FE344C] transition-colors duration-300">{feature.title}</h3>
                                            <p className="text-gray-600 text-sm font-light leading-relaxed">{feature.desc}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* SECTION 4 & 7 — WHY CHOOSE SCRIZA */}
                <section className="py-20 bg-gray-50 border-y border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                                More Than A Marketing Agency — <span className="text-[#FE344C]">Your Long-Term Growth Partner</span>
                            </h2>
                            <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">Unlike freelancers or traditional agencies, Scriza combines strategy, creativity & performance marketing under one experienced team.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {whyChoose.map((item, i) => (
                                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="w-10 h-10 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0 mb-4"><Check className="w-5 h-5" /></div>
                                    <h3 className="text-xl font-bold text-[#02154F] mb-2">{item.title}</h3>
                                    <p className="text-gray-600">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 4 (Data-Driven Marketing) mapped to MODULES style */}
                <section className="py-20 bg-white border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-4">
                                Data-Driven Marketing Built For <span className="text-[#FE344C]">Real Growth</span>
                            </h2>
                            <p className="text-lg text-gray-600">Good marketing creates visibility. Smart marketing generates revenue.</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {modules.map((mod, i) => (
                                <div key={i} className="bg-gray-50 p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-3 hover:shadow-md hover:border-[#FE344C]/30 transition-all">
                                    <div className="w-8 h-8 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0"><BarChart className="w-4 h-4" /></div>
                                    <span className="text-[#02154F] font-semibold">{mod}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 6 & 9 — WHO CAN BENEFIT / INDUSTRIES WE SERVE */}
                <section className="py-20 bg-[#02154F] text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
                    <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
                            Marketing Solutions For Multiple Industries <span className="text-[#FE344C]">Across India</span>
                        </h2>
                        <div className="flex flex-wrap justify-center gap-4 mt-12">
                            {whoWeServe.map((ind, i) => (
                                <div key={i} className="bg-white/10 hover:bg-[#FE344C] border border-white/20 py-3 px-6 rounded-full text-base font-bold shadow-lg backdrop-blur-sm transition-all duration-300 cursor-default">{ind}</div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 8 — OUR MARKETING PROCESS */}
                <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
                    <div className="container mx-auto px-4 max-w-7xl relative z-10">
                        <div className="text-center mb-20">
                            <h2 className="text-4xl md:text-5xl font-black text-[#02154F] mb-6">
                                Our Marketing <span className="text-[#FE344C]">Process</span>
                            </h2>
                            <p className="text-lg text-gray-600 mb-6">Simple, Transparent & Performance-Oriented Workflow</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {process.map((p, i) => (
                                <div key={i} className="bg-gray-50 rounded-3xl p-6 border border-gray-100 relative overflow-hidden group hover:-translate-y-2 transition-all duration-300 hover:shadow-xl text-center">
                                    <div className="text-6xl font-black text-[#02154F]/5 absolute -top-4 -right-2 group-hover:text-[#FE344C]/10 transition-colors">0{p.step}</div>
                                    <div className="w-12 h-12 rounded-2xl bg-[#02154F] text-white flex items-center justify-center font-black text-xl mb-4 shadow-md group-hover:bg-[#FE344C] transition-colors relative z-10 mx-auto">{p.step}</div>
                                    <h3 className="text-base font-bold text-[#02154F] mb-2 group-hover:text-[#FE344C] transition-colors relative z-10">{p.title}</h3>
                                    <p className="text-gray-600 text-sm font-light relative z-10">{p.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 5 — SEO CONTENT SECTION */}
                <section className="py-20 bg-gray-50 border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-5xl text-center">
                        <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-6">
                            Digital Marketing Agency in Noida <span className="text-[#FE344C]">Helping Businesses Grow Across India</span>
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">Scriza is a trusted Marketing & Growth agency in Noida providing SEO, performance marketing, lead generation & digital growth solutions for startups, local businesses & enterprises across India. We help businesses increase website traffic, generate quality leads, improve Google rankings, and build stronger online presence.</p>
                        <p className="text-lg text-gray-600 leading-relaxed">Whether you are launching a new business or scaling an existing brand, Scriza provides modern marketing solutions designed for long-term growth and scaling digital growth effectively.</p>
                    </div>
                </section>

                {/* SECTION 10 — FAQ SECTION */}
                <FaqSection customFaqs={pageFaqs} customTitle="Frequently Asked" customHighlight="Questions" customSubtitle="Find answers to common queries about our Marketing & Growth Solutions." />

                {/* SECTION 11 — FINAL HIGH CONVERSION CTA */}
                <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
                    <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
                            Ready To Grow Your <span className="text-[#FE344C]">Business Online?</span>
                        </h2>
                        <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">Let’s create powerful marketing strategies that help your business increase visibility, generate quality leads & scale faster.</p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10">
                            <Link href="/request-callback">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                                    <Rocket className="w-5 h-5" /><span>Book Free Consultation</span>
                                </button>
                            </Link>
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                                    <Phone className="w-5 h-5" /><span>Request Callback</span>
                                </button>
                            </Link>
                            <a href="https://wa.me/919116011899" target="_blank" rel="noopener noreferrer">
                                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                                    <MessageCircle className="w-5 h-5" /><span>Chat On WhatsApp</span>
                                </button>
                            </a>
                        </div>
                        <p className="text-gray-400 font-medium text-sm md:text-base">
                            No Hidden Charges • Dedicated Marketing Experts • ROI-Focused Campaigns • Trusted Across India
                        </p>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}