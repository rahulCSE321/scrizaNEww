"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    Car, Calendar, Phone, TrendingUp, CheckCircle2, XCircle,
    Monitor, Search, Megaphone, ShieldCheck, MapPin, Zap,
    MessageCircle, Settings, Wrench, ShieldAlert
} from "lucide-react";

export default function AutomotiveSolutionsPage() {
    return (
        <div className="min-h-screen flex flex-col font-sans bg-gray-50">
            <Header />

            <main className="flex-grow">

                {/* SECTION 1: HERO */}
                <section className="bg-[#0B0F19] text-white py-20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fiber.png')] opacity-20"></div>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[150px] opacity-15 pointer-events-none"></div>

                    <div className="container mx-auto px-4 relative z-10 max-w-6xl">
                        <span className="inline-block bg-[#FE344C]/20 text-[#FE344C] font-bold px-4 py-1.5 rounded-full text-sm mb-6 border border-[#FE344C]/30 uppercase tracking-wider">
                            Automotive Digital Solutions In Noida, Delhi NCR & India
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-5xl">
                            Drive More Customers, <span className="text-[#FE344C]">Increase Inquiries</span> & Grow Your Automotive Business Online
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-8">
                            Today’s customers search online before visiting an automobile showroom, service center, dealership or automotive business. If your automotive business is not visible, trusted & professionally presented online, customers often choose competitors who appear stronger digitally.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help automotive businesses build a modern digital presence through professional automotive websites, local SEO, lead generation, branding & performance-driven marketing solutions. Whether you run a Car Dealership, Bike Showroom, Auto Repair Center, Car Service Station, Spare Parts Business, EV Brand, Car Rental Company, or Automotive Accessories Store — Scriza helps automotive businesses improve visibility, build trust & generate more customer inquiries across Noida, Delhi NCR & India.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Car className="w-5 h-5" />
                                    <span>Book Free Automotive Consultation</span>
                                </button>
                            </Link>
                            <Link href="/callback">
                                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#0B0F19] font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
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
                                    <span>Generate More Customer Inquiries</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 border-t border-white/10 pt-8">
                            {[
                                "Automotive Industry-Focused Digital Solutions",
                                "SEO, AEO & GEO Optimized",
                                "High-Converting Automotive Website Design",
                                "Local SEO & Google Visibility Experts",
                                "Customer-Focused User Experience",
                                "Trusted By Businesses Across India"
                            ].map((point, i) => (
                                <div key={i} className="flex items-start space-x-2 text-xs md:text-sm text-gray-400 font-medium">
                                    <CheckCircle2 className="w-4 h-4 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span>{point}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 2: COMMON CHALLENGES AUTOMOTIVE BUSINESSES FACE */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl md:text-4xl font-black text-[#0B0F19] mb-4">
                                Growing An Automotive Business Is More Competitive Than Ever
                            </h2>
                            <p className="text-gray-600">
                                Today’s customers compare dealerships, service centers & automotive brands online before making buying decisions. Many legacy auto operators face severe digital road blocks:
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
                            {[
                                "Low customer inquiries despite quality services",
                                "Poor Google visibility & Maps ranking",
                                "Outdated or slow automotive websites",
                                "Weak online trust & branding",
                                "Competitors appearing higher on Google",
                                "Difficulty generating consistent leads",
                                "Poor local SEO performance",
                                "Low social media engagement",
                                "Weak customer communication systems",
                                "Losing customers to digitally stronger competitors"
                            ].map((challenge, i) => (
                                <div key={i} className="flex items-start space-x-3 bg-red-50/50 p-4 rounded-xl border border-red-100">
                                    <XCircle className="w-5 h-5 text-[#FE344C] mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700 font-medium text-sm md:text-base">{challenge}</span>
                                </div>
                            ))}
                        </div>

                        <div className="bg-[#0B0F19] p-8 rounded-2xl text-white text-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-thread.png')] opacity-10"></div>
                            <h3 className="text-2xl font-bold mb-4 relative z-10">That’s Where Scriza Helps Automotive Businesses Grow Smarter</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 relative z-10">
                                {[
                                    "Improve local Google visibility", "Generate more showroom & service inquiries",
                                    "Build stronger customer trust", "Create professional automotive branding",
                                    "Improve online customer experience", "Build modern high-converting websites",
                                    "Create scalable digital growth systems"
                                ].map((item, i) => (
                                    <div key={i} className="bg-white/5 p-3 rounded-lg border border-white/10 flex items-center justify-center text-center">
                                        <span className="text-xs md:text-sm font-semibold text-gray-300">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3: WHY MODERN CUSTOMERS TRUST DIGITAL-FIRST AUTOMOTIVE BRANDS */}
                <section className="py-20 bg-gray-50 border-t border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl font-black text-[#0B0F19] mb-6">
                                    Your Online Presence Influences Buying Decisions
                                </h2>
                                <p className="text-gray-600 mb-8">
                                    A strong digital presence builds customer confidence before they even visit your showroom or service center. Modern automotive consumers rely on platforms that offer maximum transparency and convenience:
                                </p>
                                <div className="space-y-3">
                                    {[
                                        "Appear on Google Search & Maps",
                                        "Have professional websites",
                                        "Showcase services & vehicles clearly",
                                        "Respond quickly to inquiries",
                                        "Maintain strong online reputation",
                                        "Provide easy contact & booking systems"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-3 text-sm md:text-base font-semibold text-gray-800">
                                            <ShieldCheck className="w-5 h-5 text-[#FE344C] flex-shrink-0" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                                <h3 className="text-xl font-bold text-[#0B0F19] mb-6">At Scriza, we systematically help automotive businesses build:</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { title: "Better Customer Engagement", desc: "Build immediate interactive validation modules for high-intent auto shoppers." },
                                        { title: "Stronger Online Credibility", desc: "Deploy technical verification standards that emphasize authentic capability indices." },
                                        { title: "Higher Inquiry Conversion", desc: "Actionable funnel pipelines mapped specifically to test-drive and maintenance intents." },
                                        { title: "Long-Term Automotive Brand Authority", desc: "Establish multi-channel dominance that keeps your bays full and inventory moving." }
                                    ].map((block, i) => (
                                        <div key={i} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                            <h4 className="font-bold text-[#0B0F19] text-sm mb-1">{block.title}</h4>
                                            <p className="text-xs text-gray-500">{block.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 4: COMPLETE DIGITAL SOLUTIONS FOR AUTOMOTIVE BUSINESSES */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-black text-[#0B0F19] mb-4">
                                Complete Digital Solutions For Automotive Businesses
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">Everything Your Automotive Business Needs To Grow Online</p>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto mt-4"></div>
                        </div>

                        <div className="space-y-16">

                            {/* Solution 1: Web Dev */}
                            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                                <div className="lg:col-span-1">
                                    <Monitor className="w-12 h-12 text-[#FE344C] mb-4" />
                                    <h3 className="text-2xl font-bold text-[#0B0F19] mb-3">Automotive Website Development</h3>
                                    <p className="text-gray-600 text-sm mb-4">Professional Automotive Websites Designed To Generate Leads. We construct custom high-performance digital showrooms optimized for immediate multi-device intent conversion.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#0B0F19] mb-3">Looking For A Professional Automotive Website?</p>
                                        <Link href="/contact" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Talk To Our Automotive Website Experts
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { t: "Optimization Focus", l: ["Mobile responsiveness", "Fast loading performance", "Customer inquiry conversion", "Local SEO ranking", "Better user experience", "Professional automotive branding"] },
                                        { t: "Features Include", l: ["Vehicle Showcase Pages", "Service Booking Forms", "WhatsApp Integration", "Google Maps Integration", "Automotive Service Pages", "SEO-Friendly Structure", "Secure Contact Forms", "Multi-Location Support"] }
                                    ].map((group, idx) => (
                                        <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100">
                                            <h4 className="font-bold text-[#0B0F19] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">{group.t}</h4>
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
                                    <h3 className="text-2xl font-bold text-[#0B0F19] mb-3">Automotive SEO, AEO & GEO Services</h3>
                                    <p className="text-gray-600 text-sm mb-4">Improve Visibility On Google & AI Search Platforms. We index your branches organically within natural language systems and localized directories.</p>
                                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mt-6">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Micro CTA</p>
                                        <p className="text-sm font-semibold text-[#0B0F19] mb-3">Want More Automotive Leads From Google Search?</p>
                                        <Link href="/seo-consultation" className="inline-block text-[#FE344C] font-bold text-xs uppercase tracking-wider hover:underline">
                                            👉 Book Free Automotive SEO Consultation
                                        </Link>
                                    </div>
                                </div>
                                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#0B0F19] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Target Visibility Channels</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Google Search Results</li>
                                            <li>✔ Google Maps</li>
                                            <li>✔ AI Overviews</li>
                                            <li>✔ ChatGPT & Gemini Discovery</li>
                                            <li>✔ Voice Search Results</li>
                                            <li>✔ Featured Snippets</li>
                                        </ul>
                                        <div className="mt-4 pt-3 border-t border-gray-100 text-xs italic text-gray-500">
                                            Capturing localized terms: "Best car service center near me", "Car dealership in Noida", "Bike showroom near me", "Best auto repair shop"
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-xl border border-gray-100">
                                        <h4 className="font-bold text-[#0B0F19] border-b border-gray-100 pb-2 mb-3 text-sm uppercase tracking-wide">Our SEO Services Include</h4>
                                        <ul className="space-y-1.5 text-xs md:text-sm text-gray-700 font-medium">
                                            <li>✔ Local SEO Optimization</li>
                                            <li>✔ Automotive Keyword Research</li>
                                            <li>✔ Technical SEO</li>
                                            <li>✔ Automotive Content Optimization</li>
                                            <li>✔ AEO (Answer Engine Optimization)</li>
                                            <li>✔ GEO (Generative Engine Optimization)</li>
                                            <li>✔ Google Business Profile Optimization</li>
                                            <li>✔ Schema Markup Implementation</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Grid block for secondary solutions */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Performance Marketing */}
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <Megaphone className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#0B0F19] mb-2">Automotive Performance Marketing</h4>
                                    <p className="text-gray-600 text-sm mb-4">Reach More Customers Through Smart Advertising Campaigns. We execute aggressive, conversion-centric acquisition setups structured to escalate multi-channel bookings:</p>
                                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                                        <div>✔ Google Ads</div>
                                        <div>✔ Meta Ads</div>
                                        <div>✔ Instagram Promotions</div>
                                        <div>✔ YouTube Campaigns</div>
                                        <div>✔ Retargeting Campaigns</div>
                                        <div>✔ Local Automotive Ads</div>
                                    </div>
                                </div>

                                {/* Social Media */}
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <Wrench className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#0B0F19] mb-2">Social Media Marketing For Automotive</h4>
                                    <p className="text-gray-600 text-sm mb-4">Build Customer Trust Through Strong Social Media Presence. Automotive engagement must be highly interactive, dynamic, and community-focused across platforms:</p>
                                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                                        <div>✔ Showcase Vehicles & Services</div>
                                        <div>✔ Improve Customer Engagement</div>
                                        <div>✔ Build Stronger Automotive Branding</div>
                                        <div>✔ Increase Local Visibility</div>
                                        <div>✔ Promote Offers & Campaigns</div>
                                    </div>
                                </div>

                                {/* Branding */}
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <Settings className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#0B0F19] mb-2">Automotive Branding & Creative Design</h4>
                                    <p className="text-gray-600 text-sm mb-4">Create A Powerful Automotive Brand Identity. Your visual presence dictates long-term trust parameters across all regional consumer pathways:</p>
                                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                                        <div>✔ Automotive Logo Design</div>
                                        <div>✔ Showroom Branding</div>
                                        <div>✔ Promotional Creatives</div>
                                        <div>✔ Automotive Brochure Design</div>
                                        <div>✔ Social Media Creatives</div>
                                        <div>✔ Brand Identity Design</div>
                                    </div>
                                </div>

                                {/* Lead Management & Booking Systems */}
                                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                    <CheckCircle2 className="w-10 h-10 text-[#FE344C] mb-4" />
                                    <h4 className="text-xl font-bold text-[#0B0F19] mb-2">Lead Management & Booking Systems</h4>
                                    <p className="text-gray-600 text-sm mb-4">Simplify Customer Inquiry & Booking Management. We sync operations with modern tracking software setups to minimize lead drop-off rates:</p>
                                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-gray-700">
                                        <div>✔ Service Booking Systems</div>
                                        <div>✔ CRM Integration</div>
                                        <div>✔ WhatsApp Automation</div>
                                        <div>✔ Lead Tracking Systems</div>
                                        <div>✔ Automated Follow-Ups</div>
                                        <div>✔ Inquiry Solutions</div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* SECTION 5: WHY AUTOMOTIVE BUSINESSES CHOOSE SCRIZA & SECTION 6: AGENCY IN NOIDA */}
                <section className="py-20 bg-[#0B0F19] text-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                            {/* Section 5 Content */}
                            <div>
                                <h2 className="text-3xl font-black mb-6">Digital Solutions Built Around Customer Experience & Business Growth</h2>
                                <p className="text-gray-400 italic mb-8">"Automotive marketing is not just about visibility — it is about trust, presentation & customer experience."</p>

                                <h3 className="text-xl font-bold mb-4 text-[#FE344C]">Our automotive strategies empower operators to systematically:</h3>
                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    {[
                                        "Build stronger customer confidence", "Improve online automotive authority",
                                        "Increase inquiry generation", "Improve local visibility",
                                        "Build long-term customer trust", "Create better customer communication systems"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-2">
                                            <Zap className="w-4 h-4 text-[#FE344C]" />
                                            <span className="text-sm text-gray-300">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                                    <p className="font-semibold mb-2 text-sm text-[#FE344C] uppercase tracking-wider">Engineered around modern auto-consumer intent metrics:</p>
                                    <p className="font-bold text-base text-gray-200">
                                        Automotive customer behavior • Local automotive SEO • Lead generation strategy • Conversion-focused automotive websites • Customer trust psychology • Automotive branding consistency
                                    </p>
                                </div>
                            </div>

                            {/* Section 6 Content: AGENCY IN NOIDA */}
                            <div className="bg-white text-[#0B0F19] p-8 md:p-12 rounded-2xl shadow-xl">
                                <div className="flex items-center space-x-3 mb-6">
                                    <MapPin className="w-8 h-8 text-[#FE344C]" />
                                    <h2 className="text-2xl font-black">Automotive Digital Agency In Noida</h2>
                                </div>
                                <p className="text-gray-600 mb-6 font-medium">
                                    Helping Automotive Businesses Grow Across India. Scriza is a trusted automotive digital solutions company in Noida helping dealerships, service centers & automotive brands improve visibility, customer engagement & lead generation across India. We systematically support:
                                </p>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {[
                                        "Car Dealerships", "Bike Showrooms", "Auto Repair Centers", "EV Brands",
                                        "Car Rental Companies", "Automotive Accessories Businesses", "Spare Parts Suppliers", "Multi-Location Automotive Brands"
                                    ].map((item, i) => (
                                        <span key={i} className="bg-gray-100 text-gray-800 px-3 py-1.5 rounded-md text-xs font-bold border border-gray-200">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-xs font-semibold bg-[#0B0F19]/5 p-4 rounded-lg border border-[#0B0F19]/10 text-gray-700">
                                    Whether you require more customer inquiries, better Google rankings, a professional automotive website, specialized branding, lead management automation, or robust local SEO services — Scriza provides complete automotive-focused digital solutions managed under one execution roof.
                                </p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* SECTION 7: WHO CAN BENEFIT & SECTION 8: WHY PREFER SCRIZA */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl text-center">
                        <h2 className="text-3xl font-black text-[#0B0F19] mb-10">Who Can Benefit From Our Automotive Solutions?</h2>
                        <div className="flex flex-wrap justify-center gap-4 mb-20">
                            {[
                                "Car Dealerships", "Bike Showrooms", "EV Businesses", "Car Service Centers", "Auto Repair Shops",
                                "Automotive Accessories Stores", "Spare Parts Businesses", "Car Rental Services", "Truck & Commercial Vehicle Dealers", "Multi-Location Automotive Brands"
                            ].map((niche, i) => (
                                <div key={i} className="bg-white border-2 border-[#0B0F19] text-[#0B0F19] font-bold px-6 py-3 rounded-full hover:bg-[#0B0F19] hover:text-white transition-colors duration-300 text-sm shadow-sm">
                                    {niche}
                                </div>
                            ))}
                        </div>

                        <div className="bg-gray-50 rounded-3xl p-8 md:p-16 border border-gray-100">
                            <h2 className="text-3xl font-black text-[#0B0F19] mb-4">Why Automotive Businesses Prefer Scriza</h2>
                            <p className="text-lg text-gray-600 mb-10 font-medium">More Than A Service Provider — Your Long-Term Automotive Growth Partner</p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
                                {[
                                    "Dedicated Automotive Marketing Experts",
                                    "Professional Automotive Website Design",
                                    "SEO, AEO & GEO Optimization",
                                    "Local Automotive Visibility Strategy",
                                    "Better Inquiry Conversion Systems",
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

                {/* SECTION 9: OUR AUTOMOTIVE BUSINESS GROWTH PROCESS */}
                <section className="py-20 bg-[#0B0F19] text-white">
                    <div className="container mx-auto px-4 max-w-6xl text-center">
                        <h2 className="text-3xl md:text-4xl font-black mb-4">Our Automotive Business Growth Process</h2>
                        <p className="text-gray-400 mb-16">Simple, Strategic & Performance-Focused Workflow</p>

                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                            {[
                                { step: "1", title: "Automotive Business Analysis", desc: "We understand your automotive services, audience & business goals." },
                                { step: "2", title: "Strategy & Planning", desc: "Our experts create customized automotive growth strategies according to your requirements." },
                                { step: "3", title: "Design, Development & Marketing", desc: "We build optimized automotive platforms & launch customer-focused campaigns." },
                                { step: "4", title: "Optimization & Growth", desc: "Continuous monitoring & optimization for better lead generation & online visibility." },
                                { step: "5", title: "Long-Term Digital Support", desc: "We help automotive businesses continuously improve trust, visibility & digital performance." }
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
                        <h2 className="text-3xl font-black text-[#0B0F19] text-center mb-12">Frequently Asked Questions</h2>
                        <div className="space-y-6">
                            {[
                                {
                                    q: "Why is digital marketing important for automotive businesses?",
                                    a: "Digital marketing helps automotive businesses improve visibility, generate more customer inquiries & build stronger online trust."
                                },
                                {
                                    q: "Does Scriza provide automotive website development?",
                                    a: "Yes, Scriza develops professional automotive websites with vehicle showcase systems, service booking & SEO-friendly structure."
                                },
                                {
                                    q: "What is automotive SEO?",
                                    a: "Automotive SEO improves your visibility on Google Search, Google Maps & AI-powered search platforms when customers search for automotive services online."
                                },
                                {
                                    q: "What are AEO & GEO in automotive marketing?",
                                    a: "AEO helps automotive businesses appear in AI-generated answers & featured snippets, while GEO improves visibility in AI-powered search platforms like ChatGPT & Gemini."
                                },
                                {
                                    q: "Can Scriza help automotive businesses rank higher on Google?",
                                    a: "Yes, we provide automotive-focused local SEO strategies designed to improve Google rankings for dealerships & service centers."
                                },
                                {
                                    q: "Do you provide automotive digital solutions across India?",
                                    a: "Yes, Scriza provides automotive-focused digital solutions across Noida, Delhi NCR & India."
                                }
                            ].map((faq, i) => (
                                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                    <h3 className="text-lg font-bold text-[#0B0F19] mb-2">{faq.q}</h3>
                                    <p className="text-gray-600 text-sm md:text-base">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 11: FINAL HIGH-CONVERSION CTA */}
                <section className="py-24 bg-gradient-to-br from-[#FE344C] to-[#d12437] text-white text-center">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                            Ready To Grow Your Automotive Business Online?
                        </h2>
                        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
                            Let’s create professional digital solutions that help your automotive business improve visibility, generate more customer inquiries & build long-term customer trust.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#0B0F19] hover:bg-black text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Calendar className="w-5 h-5" />
                                    <span>Book Free Automotive Consultation</span>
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
                                    <Car className="w-5 h-5" />
                                    <span>Start Growing Your Automotive Business</span>
                                </button>
                            </Link>
                        </div>

                        <div className="bg-black/10 border border-white/20 p-6 rounded-2xl max-w-3xl mx-auto mb-8">
                            <p className="font-bold text-sm uppercase tracking-wider text-[#0B0F19] mb-3">Why Businesses Trust Scriza</p>
                            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold text-white">
                                <span>✔ Automotive Industry-Focused Strategies</span>
                                <span>✔ SEO, AEO & GEO Optimized</span>
                                <span>✔ Dedicated Support Team</span>
                                <span>✔ Customer-Focused Design Approach</span>
                                <span>✔ Local SEO & Lead Generation Experts</span>
                                <span>✔ Trusted By Businesses Across India</span>
                            </div>
                        </div>

                        <div className="text-xs font-bold uppercase tracking-widest text-white/80 border-t border-white/20 pt-8 inline-block">
                            Automotive Digital Growth Solutions • Local SEO Experts • Lead Generation Specialists • Long-Term Growth Partner
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}