"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
    Utensils, Calendar, Phone, TrendingUp, CheckCircle2,
    Smartphone, Bike, Search, Megaphone, Instagram,
    Palette, MapPin, Target, Zap, MessageCircle
} from "lucide-react";

export default function RestaurantSolutionsPage() {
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
                            Restaurant & Food Business Digital Solutions In Noida & India
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight max-w-4xl">
                            Smart Digital Solutions That Help <span className="text-[#FE344C]">Restaurants Attract More Customers</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl font-light leading-relaxed mb-10">
                            In today’s competitive market, restaurants & food businesses need more than delicious food — they need strong branding, online visibility & modern digital experiences to attract customers and increase orders.
                        </p>
                        <p className="text-base text-gray-400 max-w-3xl mb-10">
                            At Scriza, we help restaurants, cafes, cloud kitchens & food brands grow through professional restaurant website development, food delivery integrations, local SEO, social media marketing & performance-driven advertising strategies. Whether you own a restaurant, cafe, bakery, cloud kitchen, fast food chain or fine dining business — our digital solutions are designed to help your food business increase visibility, attract customers & grow revenue across Noida, Delhi NCR & India.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Utensils className="w-5 h-5" />
                                    <span>Start Your Restaurant Project</span>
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
                                    <span>Increase Orders & Customers</span>
                                </button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 border-t border-white/20 pt-8">
                            {[
                                "Restaurant-Focused Digital Solutions",
                                "SEO & AI Search Optimized",
                                "High-Converting Restaurant Websites",
                                "Food Marketing Experts",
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

                {/* SECTION 2: WHY RESTAURANT BUSINESSES CHOOSE SCRIZA */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-6 leading-tight">
                                    We Help Food Businesses Increase Orders, Visibility & Customer Engagement
                                </h2>
                                <p className="text-gray-600 mb-8 text-lg">
                                    Today’s customers search online before choosing where to eat or order food. That’s why restaurants need:
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                    {[
                                        "Professional online presence",
                                        "Mobile-friendly restaurant websites",
                                        "Local SEO optimization",
                                        "Food delivery integration",
                                        "Strong social media presence",
                                        "Performance marketing campaigns"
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
                                <h3 className="text-2xl font-bold mb-6">At Scriza, we help food businesses:</h3>
                                <ul className="space-y-4">
                                    {[
                                        "Increase online orders",
                                        "Improve local visibility",
                                        "Attract nearby customers",
                                        "Build customer trust",
                                        "Increase repeat customers",
                                        "Strengthen restaurant branding"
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
                                Everything Your Restaurant Needs To Grow Online
                            </h2>
                            <div className="w-24 h-1 bg-[#FE344C] mx-auto"></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Web Dev */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Smartphone className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Restaurant Website Development</h3>
                                <p className="text-gray-600 text-sm mb-6">Modern, responsive & SEO-friendly restaurant websites designed to improve customer experience & increase orders.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Mobile-Friendly Design</li>
                                    <li>✔ Online Menu Display</li>
                                    <li>✔ Table Reservation System</li>
                                    <li>✔ WhatsApp Integration</li>
                                    <li>✔ Food Gallery Showcase</li>
                                    <li>✔ SEO-Friendly Structure</li>
                                    <li>✔ Fast Loading Performance</li>
                                </ul>
                            </div>

                            {/* Ordering Systems */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Bike className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Food Ordering & Delivery Solutions</h3>
                                <p className="text-gray-600 text-sm mb-6">Professional online food ordering systems integrated with modern customer experiences.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Online Food Ordering</li>
                                    <li>✔ Delivery Integration</li>
                                    <li>✔ QR Menu Systems</li>
                                    <li>✔ Secure Payment Gateway</li>
                                    <li>✔ Customer Order Tracking</li>
                                    <li>✔ Mobile Ordering Experience</li>
                                </ul>
                            </div>

                            {/* SEO */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Search className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Restaurant SEO Services</h3>
                                <p className="text-gray-600 text-sm mb-6">Improve your visibility on Google Search, Maps & AI-powered search platforms.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Local SEO Optimization</li>
                                    <li>✔ Google Business Profile Optimization</li>
                                    <li>✔ Restaurant Keyword Ranking</li>
                                    <li>✔ AEO & GEO Optimization</li>
                                    <li>✔ AI Search Visibility</li>
                                    <li>✔ Nearby Search Optimization</li>
                                </ul>
                            </div>

                            {/* Performance Marketing */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Megaphone className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Restaurant Performance Marketing</h3>
                                <p className="text-gray-600 text-sm mb-6">ROI-focused advertising campaigns designed to attract customers, increase reservations & improve online orders.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Google Ads</li>
                                    <li>✔ Instagram Ads</li>
                                    <li>✔ Facebook Ads</li>
                                    <li>✔ YouTube Promotions</li>
                                    <li>✔ Food Campaign Marketing</li>
                                    <li>✔ Retargeting Campaigns</li>
                                </ul>
                            </div>

                            {/* Social Media */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Instagram className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Social Media Marketing</h3>
                                <p className="text-gray-600 text-sm mb-6">Creative social media strategies designed to improve engagement & attract food lovers online.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Build food brand identity</li>
                                    <li>✔ Increase Instagram engagement</li>
                                    <li>✔ Promote offers & events</li>
                                    <li>✔ Improve customer interaction</li>
                                    <li>✔ Increase local reach</li>
                                </ul>
                            </div>

                            {/* Branding */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                                <Palette className="w-12 h-12 text-[#FE344C] mb-6" />
                                <h3 className="text-xl font-bold text-[#02154F] mb-3">Restaurant Branding & Creative Design</h3>
                                <p className="text-gray-600 text-sm mb-6">Professional restaurant branding solutions that make your food business look premium & memorable.</p>
                                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                                    <li>✔ Logo Design</li>
                                    <li>✔ Restaurant Menu Design</li>
                                    <li>✔ Food Packaging Design</li>
                                    <li>✔ Social Media Creatives</li>
                                    <li>✔ Promotional Graphics</li>
                                    <li>✔ Restaurant Brand Identity</li>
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
                                <h2 className="text-3xl font-black mb-6">Restaurant Growth Strategies Built Around Customer Behavior</h2>
                                <p className="text-gray-300 italic mb-8">"Good food creates satisfaction. Smart digital strategy brings customers to your restaurant."</p>

                                <h3 className="text-xl font-bold mb-4 text-[#FE344C]">At Scriza, our restaurant-focused solutions help businesses:</h3>
                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    {[
                                        "Increase food orders", "Improve local customer reach",
                                        "Build stronger online reputation", "Increase repeat customers",
                                        "Improve restaurant branding", "Generate better customer engagement"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center space-x-2">
                                            <Zap className="w-4 h-4 text-[#FE344C]" />
                                            <span className="text-sm">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-white/10 p-6 rounded-xl border border-white/20">
                                    <p className="font-semibold mb-2">Our experts combine:</p>
                                    <p className="text-[#FE344C] font-bold text-lg">Technology + Branding + Marketing + Customer psychology + Performance optimization</p>
                                    <p className="mt-2 text-sm text-gray-300">to create scalable restaurant growth strategies.</p>
                                </div>
                            </div>

                            {/* Section 5 Content */}
                            <div className="bg-white text-[#02154F] p-8 md:p-12 rounded-2xl shadow-xl">
                                <div className="flex items-center space-x-3 mb-6">
                                    <MapPin className="w-8 h-8 text-[#FE344C]" />
                                    <h2 className="text-2xl font-black">Restaurant Digital Marketing Agency In Noida</h2>
                                </div>
                                <p className="text-gray-600 mb-6 font-medium">
                                    Helping Restaurants Grow Across India. Scriza is a trusted restaurant digital solutions company in Noida helping food businesses improve visibility, increase customer engagement & grow online orders across India. We work with:
                                </p>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {[
                                        "Restaurants", "Cafes", "Cloud Kitchens", "Bakeries",
                                        "Fast Food Chains", "Fine Dining", "Food Delivery Brands", "Multi-Location Chains"
                                    ].map((item, i) => (
                                        <span key={i} className="bg-gray-100 text-gray-800 px-3 py-1.5 rounded-md text-sm font-semibold border border-gray-200">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-sm font-bold bg-[#02154F]/5 p-4 rounded-lg border border-[#02154F]/10">
                                    Whether you want better online visibility, more food orders or stronger restaurant branding — Scriza delivers complete restaurant-focused digital solutions.
                                </p>
                            </div>

                        </div>
                    </div>
                </section>

                {/* SECTION 6: WHO CAN BENEFIT & SECTION 7: WHY PREFER SCRIZA */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-6xl text-center">
                        <h2 className="text-3xl font-black text-[#02154F] mb-10">Who Can Benefit From Our Restaurant Solutions?</h2>
                        <div className="flex flex-wrap justify-center gap-4 mb-20">
                            {[
                                "Restaurants", "Cafes", "Cloud Kitchens", "Bakeries", "Food Trucks",
                                "Pizza Brands", "Sweet Shops", "Ice Cream Parlors", "Multi-Outlet Food Chains", "Fine Dining Businesses"
                            ].map((niche, i) => (
                                <div key={i} className="bg-white border-2 border-[#02154F] text-[#02154F] font-bold px-6 py-3 rounded-full hover:bg-[#02154F] hover:text-white transition-colors duration-300 shadow-sm">
                                    {niche}
                                </div>
                            ))}
                        </div>

                        <div className="bg-gray-50 rounded-3xl p-8 md:p-16 border border-gray-100">
                            <h2 className="text-3xl font-black text-[#02154F] mb-4">Why Restaurant Owners Prefer Scriza</h2>
                            <p className="text-lg text-gray-600 mb-10">More Than A Service Provider — Your Restaurant Growth Partner</p>
                            <p className="max-w-2xl mx-auto text-gray-500 mb-10">
                                Unlike traditional agencies, Scriza combines restaurant marketing, technology, branding & customer-focused strategies under one expert team.
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
                                {[
                                    "Dedicated Restaurant Marketing Experts",
                                    "High-Converting Restaurant Websites",
                                    "Better Food Branding Strategy",
                                    "Local SEO Expertise",
                                    "Faster Communication",
                                    "Transparent Reporting",
                                    "Long-Term Growth Support"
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
                        <h2 className="text-3xl md:text-4xl font-black mb-4">Our Restaurant Business Growth Process</h2>
                        <p className="text-gray-300 mb-16">Simple, Strategic & Performance-Oriented Workflow</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { step: "1", title: "Restaurant Business Analysis", desc: "We understand your food business, audience, competition & growth goals." },
                                { step: "2", title: "Strategy & Planning", desc: "Our experts create customized restaurant growth strategies according to your business requirements." },
                                { step: "3", title: "Design, Development & Marketing", desc: "We build optimized restaurant platforms & launch customer-focused campaigns." },
                                { step: "4", title: "Optimization & Scaling", desc: "Continuous monitoring, reporting & optimization for better restaurant growth & ROI." }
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
                                    q: "How can digital marketing help restaurants?",
                                    a: "Digital marketing helps restaurants improve visibility, attract nearby customers & increase online orders."
                                },
                                {
                                    q: "Does Scriza provide restaurant website development?",
                                    a: "Yes, Scriza develops professional restaurant websites with menu systems, online ordering & reservation features."
                                },
                                {
                                    q: "What restaurant marketing services do you provide?",
                                    a: "We provide SEO, social media marketing, branding, Google Ads, Meta Ads & lead generation solutions for restaurants."
                                },
                                {
                                    q: "Can Scriza help local restaurants grow online?",
                                    a: "Yes, we provide local SEO & restaurant marketing strategies designed for food businesses across India."
                                },
                                {
                                    q: "Do you provide restaurant digital solutions across India?",
                                    a: "Yes, Scriza provides restaurant-focused digital solutions across Noida, Delhi NCR & India."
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
                            Ready To Grow Your Restaurant Business Online?
                        </h2>
                        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
                            Let’s create powerful digital solutions that help your restaurant attract more customers, increase food orders & build a strong food brand online.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 mb-12">
                            <Link href="/consultation">
                                <button className="w-full sm:w-auto bg-[#02154F] hover:bg-gray-900 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Calendar className="w-5 h-5" />
                                    <span>Book Free Restaurant Consultation</span>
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
                                    <Utensils className="w-5 h-5" />
                                    <span>Start Your Restaurant Growth Journey</span>
                                </button>
                            </Link>
                        </div>

                        <div className="text-sm font-bold uppercase tracking-widest text-white/80 border-t border-white/20 pt-8 inline-block">
                            Restaurant-Focused Strategies • SEO & AI Search Optimized • Food Marketing Experts • Trusted Across India
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}