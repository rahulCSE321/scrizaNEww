"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Link from "next/link";
import {
    CheckCircle2, ArrowRight, Phone, Target, Rocket, Check, Globe,
    ShieldCheck, Users, Briefcase, Palette, Layout, Video, PenTool, Image as ImageIcon
} from "lucide-react";

export default function DesignCreativeServicesPage() {
    const features = [
        { title: "Website Design Services", desc: "Mobile responsive, fast loading, user-friendly layouts & SEO-ready structure.", icon: Layout },
        { title: "UI/UX Design Services", desc: "Mobile App UI, Dashboard UI, SaaS UI & Website User Experience design.", icon: Users },
        { title: "Graphic Design Services", desc: "Social Media Creatives, Marketing Banners, Business Graphics & Promotional Designs.", icon: ImageIcon },
        { title: "Branding & Identity Design", desc: "Logo Design, Brand Guidelines, Typography & Brand Color Systems.", icon: Palette },
        { title: "Video Production Services", desc: "Brand Videos, Promotional Ads, Product Videos & Corporate Videos.", icon: Video },
        { title: "Social Media Creative Design", desc: "Creatives optimized for Instagram, Facebook, LinkedIn & paid advertising campaigns.", icon: PenTool },
        { title: "Motion Graphics & Animation", desc: "Modern motion graphics & animated content that make your brand look interactive.", icon: Rocket },
    ];

    const whyChoose = [
        { title: "Dedicated Creative Team", desc: "Professional creative support with faster communication and scalable design support." },
        { title: "Strategy-Driven Creative Solutions", desc: "Designs built with conversion psychology, user engagement strategy and clear call-to-actions." },
        { title: "Mobile-Friendly & Modern Designs", desc: "5000+ creative projects delivered with mobile-first experience and fast-loading UI design." },
        { title: "Consistent Brand Identity", desc: "Build long-term brand recognition and make businesses look professional & premium." },
        { title: "Business-Oriented Creative Strategy", desc: "Every project is designed to increase customer trust, engagement & conversions." }
    ];

    const modules = [
        "Website Design", "UI/UX Design",
        "Graphic Design", "Branding & Identity",
        "Video Production", "Social Media Creatives",
        "Motion Graphics", "Animation"
    ];

    const whoWeServe = [
        "Startups", "Real Estate Companies", "Restaurants & Cafes", "Healthcare Businesses",
        "Educational Institutes", "eCommerce Brands", "Corporate Companies", "Personal Brands",
        "Coaches & Consultants", "SaaS & Tech Companies", "Local Businesses"
    ];

    const process = [
        { step: 1, title: "Business Understanding", desc: "We understand your business goals, audience, competitors & branding requirements." },
        { step: 2, title: "Creative Strategy & Research", desc: "Our team creates strategic design concepts aligned with your brand vision." },
        { step: 3, title: "Design & Optimization", desc: "We build modern, high-quality & SEO-friendly creative assets optimized for performance." },
        { step: 4, title: "Feedback & Final Delivery", desc: "We deliver refined creatives with revisions, support & implementation guidance." }
    ];

    const benefits = [
        "Increase customer trust", "Improve brand identity",
        "Enhance user experience", "Increase engagement & conversions", "Make businesses look professional & premium", "Build long-term brand recognition"
    ];

    const pageFaqs = [
        { question: "What design services does Scriza offer?", answer: "Scriza offers website design, UI/UX design, graphic design, branding, motion graphics, social media creatives & video production services." },
        { question: "Why is professional UI/UX design important?", answer: "Professional UI/UX design improves user experience, increases engagement & helps businesses generate better conversions." },
        { question: "Does Scriza provide branding services for startups?", answer: "Yes, Scriza helps startups create complete brand identities including logos, brand colors, typography & visual branding systems." },
        { question: "Is your website design SEO-friendly?", answer: "Yes, all our website designs are created with SEO-friendly structure, mobile responsiveness & performance optimization." },
        { question: "Do you provide creative services across India?", answer: "Yes, Scriza provides creative & branding services for businesses across Noida, Delhi NCR & all major cities in India." },
        { question: "How long does a creative project take?", answer: "Project timelines depend on complexity & requirements, but most creative projects are delivered within a few business days." }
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
                            <Palette className="w-4 h-4 animate-pulse" />
                            <span>Design & Creative Services in Noida, Delhi NCR & India</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                            Creative Designs That Build Trust, Engagement & <br className="hidden md:block" />
                            <span className="text-[#FE344C]">Business Growth</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
                            Your brand deserves more than ordinary visuals. At Scriza, we create modern, conversion-focused & SEO-friendly creative solutions that help businesses attract attention, build credibility & generate more leads. From website design and UI/UX to branding, graphics, video production & social media creatives — our team builds high-performing visual experiences designed for modern businesses.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <span>Start Your Project</span><ArrowRight className="w-5 h-5" />
                                </button>
                            </Link>
                            <Link href="/case-studies">
                                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                                    <span>View Portfolio</span>
                                </button>
                            </Link>
                            <Link href="/request-callback">
                                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Phone className="w-5 h-5" /><span>Book Free Consultation</span>
                                </button>
                            </Link>
                        </div>
                        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
                            <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Conversion-Focused UI Strategy</div>
                            <div className="flex items-center"><Briefcase className="w-5 h-5 text-[#FE344C] mr-2" /> Mobile-Friendly & Modern Designs</div>
                            <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> SEO-Friendly Design Structure</div>
                            <div className="flex items-center"><ShieldCheck className="w-5 h-5 text-[#FE344C] mr-2" /> Fast Turnaround Time</div>
                        </div>
                    </div>
                </section>

                {/* SECTION 2 — WHY DESIGN MATTERS */}
                <section className="py-20 bg-gray-50 border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="relative">
                                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                                <img src="https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&auto=format&fit=crop&q=80" alt="Design & Creative Services" className="rounded-3xl shadow-2xl border border-gray-200 relative z-10" />
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                                    We Don’t Just Design — We Create <span className="text-[#FE344C]">Business Impact</span>
                                </h2>
                                <p className="text-gray-600 mb-6 text-lg">Most creative agencies focus only on visuals. At Scriza, we combine creativity, branding strategy, UI/UX psychology & conversion-focused design to help businesses grow online.</p>
                                <p className="text-[#02154F] font-bold text-lg mb-6">OUR CREATIVE SOLUTIONS ARE BUILT TO:</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {benefits.map((item, i) => (
                                        <div key={i} className="flex items-center space-x-2 bg-white py-3 px-4 rounded-lg border border-gray-100 shadow-sm">
                                            <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0" />
                                            <span className="text-sm font-semibold text-[#02154F]">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3 — OUR CREATIVE SERVICES FEATURES */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-7xl text-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                            Professional Creative Solutions For <span className="text-[#FE344C]">Modern Businesses</span>
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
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

                {/* SECTION 4 — WHY CHOOSE SCRIZA */}
                <section className="py-20 bg-gray-50 border-y border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                                Why Businesses Prefer <span className="text-[#FE344C]">Scriza Over Freelancers</span>
                            </h2>
                            <p className="text-lg text-gray-600 mb-6">Unlike individual freelancers, Scriza provides a complete creative ecosystem for businesses.</p>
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

                {/* SECTION 5 — CREATIVE MODULES */}
                <section className="py-20 bg-white border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                                Complete Design & <span className="text-[#FE344C]">Creative Services</span>
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {modules.map((mod, i) => (
                                <div key={i} className="bg-gray-50 p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-3 hover:shadow-md hover:border-[#FE344C]/30 transition-all">
                                    <div className="w-8 h-8 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0"><Check className="w-4 h-4" /></div>
                                    <span className="text-[#02154F] font-semibold">{mod}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 6 — WHO WE SERVE */}
                <section className="py-20 bg-[#02154F] text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
                    <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
                            Industries We Serve <span className="text-[#FE344C]">Across India</span>
                        </h2>
                        <div className="flex flex-wrap justify-center gap-4 mt-12">
                            {whoWeServe.map((ind, i) => (
                                <div key={i} className="bg-white/10 hover:bg-[#FE344C] border border-white/20 py-3 px-6 rounded-full text-base font-bold shadow-lg backdrop-blur-sm transition-all duration-300 cursor-default">{ind}</div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 7 — CREATIVE PROCESS */}
                <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
                    <div className="container mx-auto px-4 max-w-7xl relative z-10">
                        <div className="text-center mb-20">
                            <h2 className="text-4xl md:text-5xl font-black text-[#02154F] mb-6">
                                Our Creative <span className="text-[#FE344C]">Process</span>
                            </h2>
                            <p className="text-lg text-gray-600 mb-6">Simple, Transparent & Result-Oriented Workflow</p>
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

                {/* SECTION 8 — SEO CONTENT SECTION */}
                <section className="py-20 bg-gray-50 border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-5xl text-center">
                        <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-6">
                            Creative Agency in Noida For <span className="text-[#FE344C]">Modern Businesses</span>
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">Scriza is a trusted Design & Creative Agency in Noida providing professional branding, UI/UX & creative solutions for startups, local businesses & growing companies across India. We help businesses create strong brand identity, professional online presence, conversion-focused user experience and better audience engagement.</p>
                        <p className="text-lg text-gray-600 leading-relaxed">Whether you need a complete brand transformation or ongoing creative support, our team delivers scalable creative solutions according to your business goals. Good visuals attract attention, smart designs convert visitors into customers.</p>
                    </div>
                </section>

                {/* SECTION 9 — FAQ SECTION */}
                <FaqSection customFaqs={pageFaqs} customTitle="Frequently Asked" customHighlight="Questions" customSubtitle="Find answers to common queries about Design & Creative Services." />

                {/* SECTION 10 — FINAL CTA SECTION */}
                <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
                    <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
                            Ready to Build a <span className="text-[#FE344C]">Professional Brand Presence?</span>
                        </h2>
                        <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">Let’s create modern, high-converting & business-focused creative solutions for your brand.</p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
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
                                    <Phone className="w-5 h-5" /><span>Chat On WhatsApp</span>
                                </button>
                            </a>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}
