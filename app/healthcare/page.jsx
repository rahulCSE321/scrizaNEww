"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    Stethoscope, Calendar, Phone, TrendingUp, CheckCircle2, XCircle,
    Monitor, Search, Megaphone, HeartHandshake, MapPin, Target, Zap,
    MessageCircle, Activity, ShieldCheck, AlertCircle
} from "lucide-react";

export default function HealthcareSolutionsPage() {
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
                            Healthcare Digital Solutions In Noida, Delhi NCR & India
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-5xl">
                            Increase Patient Appointments, <span className="text-[#FE344C]">Build Trust & Grow</span> Your Healthcare Business Online
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-8">
                            Today’s patients search online before booking an appointment, visiting a clinic or choosing a healthcare provider. If your healthcare business is not visible, trusted & professionally presented online, patients often choose competitors who are.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help healthcare businesses create modern, patient-focused digital experiences that improve visibility, strengthen trust & increase patient appointments. From healthcare website development and local SEO to patient engagement systems, branding & healthcare marketing — our solutions are designed specifically for hospitals, clinics & healthcare providers across Noida, Delhi NCR & India.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <HeartHandshake className="w-5 h-5" />
                                    <span>Book Free Healthcare Consultation</span>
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
                            <Link href="/appointments">
                                <button className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold py-4 px-8 rounded-full transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <TrendingUp className="w-5 h-5" />
                                    <span>Increase Patient Appointments</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 border-t border-white/20 pt-8">
                            {[
                                "Healthcare-Focused Digital Solutions",
                                "SEO, AEO & GEO Optimized",
                                "Patient-Centered Website Design",
                                "Google & Local Search Visibility",
                                "Fast & Mobile-Friendly Platforms",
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

                {/* SECTION 2: COMMON CHALLENGES HEALTHCARE BUSINESSES FACE */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-4">
                                Growing A Healthcare Business Is More Competitive Than Ever
                            </h2>
                            <p className="text-gray-600">
                                Today’s patients compare clinics, hospitals & healthcare providers online before making decisions. Many healthcare businesses struggle with structural digital bottlenecks:
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
                            {[
                                "Low patient inquiries despite quality services",
                                "Poor visibility on Google & Maps",
                                "Outdated or slow healthcare websites",
                                "Weak online trust & branding",
                                "Competitors ranking higher online",
                                "Difficulty managing appointments & inquiries",
                                "Low social media engagement",
                                "Poor patient communication systems",
                                "Weak local SEO visibility",
                                "Losing patients to digitally stronger competitors"
                            ].map((challenge, i) => (
                                <div key={i} className="flex items-start space-x-3 bg-red-50/50 p-4 rounded-xl border border-red-100">
                                    <XCircle className="w-5 h-5 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700 font-medium text-sm md:text-base">{challenge}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-[#02154F] p-8 rounded-2xl text-white text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/absurdity.png')] opacity-5"></div>
                            <h3 className="text-2xl font-bold mb-4 relative z-10">That’s Where Scriza Helps Healthcare Providers Grow Smarter</h3>
                            <p className="text-gray-300 max-w-2xl mx-auto mb-6 text-sm relative z-10">
                                We bridge the gap between quality medical practice and digital patient discoverability through deliberate performance marketing and search strategy.
                            </p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                                {[
                                    "Build patient trust online", "Improve local SEO rankings",
                                    "Increase appointment bookings", "Create professional healthcare branding",
                                    "Improve patient communication", "Build modern patient-friendly websites",
                                    "Generate long-term digital growth"
                                ].map((item, i) => (
                                    <div key={i} className="bg-white/10 p-3 rounded-lg border border-white/10 flex items-center justify-center text-center">
                                        <span className="text-xs md:text-sm font-semibold text-gray-200">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: WHY MODERN PATIENTS TRUST DIGITAL-FIRST HEALTHCARE BRANDS */}
                <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl font-black text-[#02154F] mb-6">
                                    Your Online Presence Influences Patient Decisions
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    A professional digital experience creates confidence before a patient even visits your clinic or hospital. Modern patients are highly systematic and are much more likely to trust healthcare providers who:
                                </p>
                                <div className="space-y-3">
                                    {[
                                        "Appear on Google Search & Maps",
                                        "Have professional websites",
                                        "Provide easy appointment booking",
                                        "Share healthcare information online",
                                        "Respond quickly to inquiries",
                                        "Maintain strong online reputation"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-3 text-sm md:text-base font-semibold text-gray-800">
                                            <ShieldCheck className="w-5 h-5 text-[#FE344C] flex-shrink-0" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                                <h3 className="text-xl font-bold text-[#02154F] mb-6">At Scriza, we explicitly help healthcare providers engineer:</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { title: "Better Patient Experience", desc: "Seamless navigation, crisp clinic outlines, and streamlined click actions." },
                                        { title: "Stronger Online Credibility", desc: "Verified patient social proof structures and explicit compliance documentation visibility." },
                                        { title: "Higher Patient Engagement", desc: "Interactive content systems that capture visitor query intent instantaneously." },
                                        { title: "Long-Term Brand Trust", desc: "Cohesive healthcare positioning strategies across global modern networks." }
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

                {/* SECTION 4: COMPLETE DIGITAL SOLUTIONS FOR HEALTHCARE PROVIDERS */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-black text-[#02154F] mb-4">
                                Complete Digital Solutions For Healthcare Providers
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">Everything Your Healthcare Business Needs To Grow Online</p>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto mt-4"></div>
                        </div>

                        <div className="space-y-16">

                            {/* Solution 1: Web Dev */}
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                                <div className="lg:col-span-1">
                                    <Monitor className="w-12 h-12 text-[#FE344C] mb-4" />
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Healthcare Website Development</h3>
                                    <p className="text-gray-600 text-sm mb-4">Patient-Friendly Healthcare Websites Designed To Increase Appointments. We create modern platforms optimized for conversion metrics.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Looking For A Professional Healthcare Website?</p>
                                        <Link href="/contact" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Talk To Our Website Experts
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { t: "Optimization Focus", l: ["Mobile responsiveness", "Fast loading performance", "Appointment conversion", "Local SEO ranking", "Better patient experience", "Easy navigation & accessibility"] },
                                        { t: "Features Include", l: ["Online Appointment Booking", "Doctor Profile Pages", "Treatment & Service Pages", "WhatsApp Integration", "Google Maps Integration", "Multi-Location Support", "SEO-Friendly Structure", "Secure Contact Forms"] }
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
                                    <h3 className="text-2xl font-bold text-[#02154F] mb-3">Healthcare SEO, AEO & GEO Services</h3>
                                    <p className="text-gray-600 text-sm mb-4">Improve Your Visibility On Google & AI Search Platforms. We position you directly within modern generative query environments.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#02154F] mb-3">Want More Patients From Google Search?</p>
                                        <Link href="/seo-consultation" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Book Free SEO Consultation
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Target Search Channels</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Google Search Results</li>
                                            <li>✔ Google Maps</li>
                                            <li>✔ AI Overviews</li>
                                            <li>✔ ChatGPT & Gemini Discovery</li>
                                            <li>✔ Voice Search Results</li>
                                            <li>✔ Featured Snippets</li>
                                        </ul>
                                        <div className="mt-4 pt-3 border-t border-gray-100 text-xs italic text-gray-500">
                                            Targeting terms like: "Best dentist near me", "Clinic in Noida", "Skin specialist near me"
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#02154F] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">SEO Services Include</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Local SEO Optimization</li>
                                            <li>✔ Medical Keyword Research</li>
                                            <li>✔ Technical SEO</li>
                                            <li>✔ Healthcare Content Optimization</li>
                                            <li>✔ AEO (Answer Engine Optimization)</li>
                                            <li>✔ GEO (Generative Engine Optimization)</li>
                                            <li>✔ Google Business Profile Optimization</li>
                                            <li>✔ Schema Markup Implementation</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Grid block for remainder solutions */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Performance Marketing */}
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <Megaphone className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#02154F] mb-2">Healthcare Performance Marketing</h4>
                                    <p className="text-gray-600 text-sm mb-4">Reach More Patients Through Smart Advertising Campaigns designed to increase appointments, patient inquiries, and local visibility across major platforms:</p>
                                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                                        <div>✔ Google Ads</div>
                                        <div>✔ Meta Ads</div>
                                        <div>✔ Instagram Promotions</div>
                                        <div>✔ YouTube Campaigns</div>
                                        <div>✔ Retargeting Campaigns</div>
                                        <div>✔ Local Awareness</div>
                                    </div>
                                </div>

                                {/* Social Media */}
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <Activity className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#02154F] mb-2">Social Media Marketing</h4>
                                    <p className="text-gray-600 text-sm mb-4">Build Patient Trust Through Professional Social Media Presence. Healthcare marketing should feel educational, trustworthy & human across Instagram, Facebook, LinkedIn, and YouTube:</p>
                                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                                        <div>✔ Share Awareness Content</div>
                                        <div>✔ Improve Patient Engagement</div>
                                        <div>✔ Build Online Credibility</div>
                                        <div>✔ Increase Local Visibility</div>
                                        <div>✔ Educational Campaigns</div>
                                    </div>
                                </div>

                                {/* Branding */}
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <Stethoscope className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#02154F] mb-2">Healthcare Branding & Creative Design</h4>
                                    <p className="text-gray-600 text-sm mb-4">Create A Professional & Trustworthy Healthcare Brand. Your design patterns directly impact absolute downstream baseline patient confidence:</p>
                                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                                        <div>✔ Healthcare Logo Design</div>
                                        <div>✔ Clinic Branding</div>
                                        <div>✔ Hospital Brochure Design</div>
                                        <div>✔ Patient Education Creatives</div>
                                        <div>✔ Social Media Creative Design</div>
                                        <div>✔ Healthcare Brand Identity</div>
                                    </div>
                                </div>

                                {/* Management Systems */}
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <CheckCircle2 className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#02154F] mb-2">Appointment & Patient Management Solutions</h4>
                                    <p className="text-gray-600 text-sm mb-4">Simplify Appointment Booking & Patient Communication. We help healthcare businesses manage patient inquiries efficiently through smart custom software setups:</p>
                                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                                        <div>✔ Appointment Systems</div>
                                        <div>✔ CRM Integration</div>
                                        <div>✔ WhatsApp Automation</div>
                                        <div>✔ Lead Tracking Systems</div>
                                        <div>✔ Automated Follow-Ups</div>
                                        <div>✔ Patient Inquiry Controls</div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* SECTION 5: WHY HEALTHCARE PROVIDERS CHOOSE SCRIZA & SECTION 6: AGENCY IN NOIDA */}
                <section className="py-20 bg-[#02154F] text-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                            {/* Section 5 Content */}
                            <div>
                                <h2 className="text-3xl font-black mb-6">Human-Centered Healthcare Marketing That Builds Trust</h2>
                                <p className="text-gray-300 italic mb-8">"Healthcare marketing is not only about promotion — it is about patient trust, empathy & communication."</p>

                                <h3 className="text-xl font-bold mb-4 text-[#FE344C]">At Scriza, our strategic insights help healthcare brands:</h3>
                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    {[
                                        "Build stronger patient relationships", "Improve online healthcare credibility",
                                        "Increase patient confidence", "Generate more appointment inquiries",
                                        "Improve local patient reach", "Create long-term healthcare growth"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-2">
                                            <Zap className="w-4 h-4 text-[#FE344C]" />
                                            <span className="text-sm">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-white/10 p-6 rounded-xl border border-white/20">
                                    <p className="font-semibold mb-2 text-sm text-[#FE344C] uppercase tracking-wider">Unlike generic agencies, we inherently parse:</p>
                                    <p className="font-bold text-base text-white">
                                        Healthcare patient behavior • Ethical healthcare communication • Healthcare SEO & local visibility • Patient trust psychology • Healthcare user experience • Conversion-focused healthcare websites
                                    </p>
                                </div>
                            </div>

                            {/* Section 6 Content: AGENCY IN NOIDA */}
                            <div className="bg-white text-[#02154F] p-8 md:p-12 rounded-2xl shadow-xl">
                                <div className="flex items-center space-x-3 mb-6">
                                    <MapPin className="w-8 h-8 text-[#FE344C]" />
                                    <h2 className="text-2xl font-black">Healthcare Digital Agency In Noida</h2>
                                </div>
                                <p className="text-gray-600 mb-6 font-medium">
                                    Helping Healthcare Providers Grow Across India. Scriza is a trusted healthcare digital solutions company in Noida helping clinics, hospitals & healthcare brands improve visibility, patient communication & appointment growth across India. We work with:
                                </p>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {[
                                        "Hospitals", "Clinics", "Dentists", "Diagnostic Labs",
                                        "Physiotherapy Clinics", "Wellness Centers", "Skin & Hair Clinics", "Multi-Speciality Healthcare"
                                    ].map((item, i) => (
                                        <span key={i} className="bg-gray-100 text-gray-800 px-3 py-1.5 rounded-md text-xs font-bold border border-gray-200">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-xs font-semibold bg-[#02154F]/5 p-4 rounded-lg border border-[#02154F]/10 text-gray-700">
                                    Whether you need more patient appointments, better Google visibility, a healthcare website, healthcare branding, performance marketing, or patient engagement systems — Scriza provides complete healthcare-focused digital solutions under one cohesive team.
                                </p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* SECTION 7: WHO CAN BENEFIT & SECTION 8: WHY PREFER SCRIZA */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl text-center">
                        <h2 className="text-3xl font-black text-[#02154F] mb-10">Who Can Benefit From Our Healthcare Solutions?</h2>
                        <div className="flex flex-wrap justify-center gap-4 mb-20">
                            {[
                                "Hospitals", "Clinics", "Dental Clinics", "Diagnostic Centers", "Physiotherapy Clinics",
                                "Wellness Brands", "Ayurvedic Clinics", "Skin & Cosmetic Clinics", "Multi-Speciality Hospitals", "Healthcare Startups"
                            ].map((niche, i) => (
                                <div key={i} className="bg-white border-2 border-[#02154F] text-[#02154F] font-bold px-6 py-3 rounded-full hover:bg-[#02154F] hover:text-white transition-colors duration-300 text-sm shadow-sm">
                                    {niche}
                                </div>
                            ))}
                        </div>

                        <div className="bg-gray-50 rounded-3xl p-8 md:p-16 border border-gray-100">
                            <h2 className="text-3xl font-black text-[#02154F] mb-4">Why Healthcare Providers Prefer Scriza</h2>
                            <p className="text-lg text-gray-600 mb-10 font-medium">More Than A Service Provider — Your Long-Term Healthcare Growth Partner</p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
                                {[
                                    "Dedicated Healthcare Marketing Experts",
                                    "Patient-Focused Website Design",
                                    "SEO, AEO & GEO Optimization",
                                    "Local Healthcare Visibility Strategy",
                                    "Better Appointment Conversion System",
                                    "Faster Communication & Support",
                                    "Transparent Reporting",
                                    "Long-Term Digital Growth Support"
                                ].map((benefit, i) => (
                                    <div key={i} className="flex flex-col items-center text-center space-y-3 bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                                        <CheckCircle2 className="w-8 h-8 text-[#FE344C]" />
                                        <span className="font-bold text-gray-800 text-xs md:text-sm">{benefit}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 9: OUR HEALTHCARE GROWTH PROCESS */}
                <section className="py-20 bg-[#02154F] text-white">
                    <div className="container mx-auto px-4 max-w-6xl text-center">
                        <h2 className="text-3xl md:text-4xl font-black mb-4">Our Healthcare Business Growth Process</h2>
                        <p className="text-gray-300 mb-16">Simple, Ethical & Performance-Focused Workflow</p>

                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                            {[
                                { step: "1", title: "Healthcare Business Analysis", desc: "We understand your healthcare services, audience & business goals." },
                                { step: "2", title: "Strategy & Planning", desc: "Our experts create customized healthcare growth strategies according to your requirements." },
                                { step: "3", title: "Design, Development & Marketing", desc: "We build optimized healthcare platforms & launch patient-focused campaigns." },
                                { step: "4", title: "Optimization & Growth", desc: "Continuous monitoring & optimization for better patient engagement & appointment growth." },
                                { step: "5", title: "Long-Term Digital Support", desc: "We help healthcare businesses continuously improve visibility, trust & digital performance." }
                            ].map((process, i) => (
                                <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-colors text-left relative overflow-hidden">
                                    <div className="text-6xl font-black text-white/5 absolute -right-2 -top-4">{process.step}</div>
                                    <div className="w-10 h-10 bg-[#FE344C] rounded-full flex items-center justify-center font-bold text-base mb-4 relative z-10">
                                        {process.step}
                                    </div>
                                    <h3 className="text-lg font-bold mb-2 relative z-10">{process.title}</h3>
                                    <p className="text-gray-400 text-xs leading-relaxed relative z-10">{process.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 10: FREQUENTLY ASKED QUESTIONS */}
                <section className="py-20 bg-gray-50">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <h2 className="text-3xl font-black text-[#02154F] text-center mb-12">Frequently Asked Questions</h2>
                        <div className="space-y-6">
                            {[
                                {
                                    q: "Why is digital marketing important for healthcare businesses?",
                                    a: "Digital marketing helps healthcare providers improve visibility, build patient trust & increase appointment bookings through modern digital channels."
                                },
                                {
                                    q: "Does Scriza provide healthcare website development?",
                                    a: "Yes, Scriza develops professional healthcare websites with appointment systems, patient-friendly UI & SEO-friendly structure."
                                },
                                {
                                    q: "What is healthcare SEO?",
                                    a: "Healthcare SEO improves your visibility on Google Search, Google Maps & AI-powered search platforms when patients search for healthcare services online."
                                },
                                {
                                    q: "What are AEO & GEO in healthcare marketing?",
                                    a: "AEO (Answer Engine Optimization) helps healthcare businesses appear in AI-generated answers & featured snippets, while GEO (Generative Engine Optimization) improves visibility in AI search engines like ChatGPT, Gemini & Perplexity."
                                },
                                {
                                    q: "Can Scriza help clinics rank higher on Google?",
                                    a: "Yes, we provide healthcare-focused local SEO strategies designed to improve Google rankings for clinics, hospitals & healthcare providers."
                                },
                                {
                                    q: "Do you provide healthcare digital solutions across India?",
                                    a: "Yes, Scriza provides healthcare-focused digital solutions across Noida, Delhi NCR & India."
                                }
                            ].map((faq, i) => (
                                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                    <h3 className="text-lg font-bold text-[#02154F] mb-2">{faq.q}</h3>
                                    <p className="text-gray-600 text-sm md:text-base">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 11: FINAL HIGH CONVERSION CTA */}
                <section className="py-24 bg-gradient-to-br from-[#FE344C] to-[#d12437] text-white text-center">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                            Ready To Build A Trusted Healthcare Brand Online?
                        </h2>
                        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
                            Let’s create patient-focused digital solutions that help your healthcare business improve visibility, increase appointments & build long-term patient trust.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#02154F] hover:bg-gray-900 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Calendar className="w-5 h-5" />
                                    <span>Book Free Healthcare Consultation</span>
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
                                    <Stethoscope className="w-5 h-5" />
                                    <span>Start Your Healthcare Growth Journey</span>
                                </button>
                            </Link>
                        </div>

                        <div className="bg-black/10 border border-white/20 p-6 rounded-2xl max-w-3xl mx-auto mb-8">
                            <p className="font-bold text-sm uppercase tracking-wider text-[#02154F] mb-3">Why Businesses Trust Scriza</p>
                            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold text-white">
                                <span>✔ Healthcare-Focused Strategies</span>
                                <span>✔ SEO, AEO & GEO Optimized</span>
                                <span>✔ Ethical Healthcare Marketing</span>
                                <span>✔ Dedicated Support Team</span>
                                <span>✔ Patient-Centered Design Approach</span>
                                <span>✔ Trusted By Businesses Across India</span>
                            </div>
                        </div>

                        <div className="text-xs font-bold uppercase tracking-widest text-white/80 border-t border-white/20 pt-8 inline-block">
                            Patient-Focused Digital Solutions • Local SEO Experts • Healthcare Branding Specialists • Long-Term Growth Partner
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}