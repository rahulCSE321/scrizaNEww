"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Link from "next/link";
import {
    CheckCircle2, ArrowRight, Phone, Target, Rocket, Check, Globe,
    ShieldCheck, Users, BarChart3, Database, Mic, PhoneForwarded,
    Languages, CalendarCheck, PhoneOutgoing, Speech, Zap, Headset
} from "lucide-react";

export default function AIIVRDevelopmentServicesPage() {
    const features = [
        { title: "AI Voice Bot Development", desc: "Build intelligent voice assistants capable of handling customer conversations naturally.", icon: Mic },
        { title: "Smart Call Routing System", desc: "Automatically route calls to the right department or support agent intelligently.", icon: PhoneForwarded },
        { title: "Multilingual IVR Solutions", desc: "Support customers in multiple regional & international languages.", icon: Languages },
        { title: "AI Appointment Booking System", desc: "Automate appointment scheduling, confirmations & reminders through voice systems.", icon: CalendarCheck },
        { title: "CRM & API Integration", desc: "Connect AI IVR systems with CRMs, ERPs & business software platforms.", icon: Database },
        { title: "Outbound Call Automation", desc: "Automate reminders, notifications, surveys & marketing calls efficiently.", icon: PhoneOutgoing },
        { title: "Speech Recognition & NLP", desc: "Enable human-like voice interactions using advanced speech processing technologies.", icon: Speech },
        { title: "Real-Time Analytics Dashboard", desc: "Track call performance, customer interactions & IVR analytics in real time.", icon: BarChart3 }
    ];

    const whyChoose = [
        { title: "Advanced Voice AI Expertise", desc: "Specialized AI voice automation systems built for modern customer communication." },
        { title: "Scalable Cloud-Based Infrastructure", desc: "Reliable & scalable AI IVR systems designed for growing businesses." },
        { title: "Customized IVR Solutions", desc: "Tailored AI IVR workflows according to industry-specific requirements." },
        { title: "Seamless System Integrations", desc: "Easy integration with existing software, CRMs & communication platforms." },
        { title: "PAN India Technical Support", desc: "Helping businesses across India automate customer communication with AI IVR systems." }
    ];

    const modules = [
        "AI Voice Bot System", "Smart Call Routing",
        "Multilingual IVR Support", "Appointment Booking Automation",
        "CRM & ERP Integrations", "Outbound Call Automation",
        "Speech Recognition Engine", "Analytics & Reporting Dashboard"
    ];

    const whoWeServe = [
        "Healthcare Organizations", "E-Commerce Businesses", "Banking & Financial Services", "Real Estate Companies",
        "Educational Institutions", "Logistics & Delivery Businesses", "Customer Support Centers", "Multi-Branch Enterprises"
    ];

    const process = [
        { step: 1, title: "Requirement Analysis", desc: "Understanding customer communication workflows & business requirements." },
        { step: 2, title: "IVR Flow Planning", desc: "Designing intelligent IVR workflows, voice interactions & automation logic." },
        { step: 3, title: "AI IVR Development", desc: "Building scalable, secure & AI-powered voice automation systems." },
        { step: 4, title: "Testing & Deployment", desc: "Complete testing, optimization & successful IVR implementation." },
        { step: 5, title: "Maintenance & Support", desc: "Providing monitoring, updates & continuous technical support." }
    ];

    const benefits = [
        "24/7 Automated Customer Support", "Faster Call Resolution",
        "Reduced Support Costs", "Intelligent Call Routing", "Improved Customer Experience"
    ];

    const pageFaqs = [
        { question: "What is AI IVR Development?", answer: "AI IVR Development involves creating intelligent voice response systems that automate customer communication using artificial intelligence & speech recognition technologies." },
        { question: "Can AI IVR support multiple languages?", answer: "Yes, AI IVR systems can support multilingual voice interactions based on business requirements." },
        { question: "Can the AI IVR integrate with CRM systems?", answer: "Yes, AI IVR solutions can integrate with CRMs, ERPs & third-party business platforms." },
        { question: "Is AI IVR suitable for small businesses?", answer: "Yes, AI IVR systems are scalable and suitable for startups, SMEs & large enterprises." },
        { question: "Do you provide AI IVR development services across India?", answer: "Yes, Scriza provides AI IVR development & support services PAN India." }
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
                            <Headset className="w-4 h-4 animate-pulse" />
                            <span>AI IVR Development Services</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                            AI IVR Development Services That Automate <br className="hidden md:block" />
                            <span className="text-[#FE344C]">Customer Communication</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
                            At Scriza, we provide advanced AI IVR Development Services designed to help businesses automate inbound & outbound customer communication using intelligent voice automation systems. From AI-powered IVR solutions and voice bots to multilingual customer support automation, we help organizations improve customer experiences while reducing operational workload.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300">Get Free AI IVR Consultation</button>
                            </Link>
                            <Link href="/request-callback">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <span>Start Your AI IVR Project</span><ArrowRight className="w-5 h-5" />
                                </button>
                            </Link>
                            {/* <a href="https://wa.me/919116011899" target="_blank" rel="noopener noreferrer">
                                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Phone className="w-5 h-5" /><span>Talk To AI Voice Automation Experts</span>
                                </button>
                            </a> */}
                        </div>
                        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
                            <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> AI-Powered IVR Development</div>
                            <div className="flex items-center"><Mic className="w-5 h-5 text-[#FE344C] mr-2" /> Intelligent Voice Bot Solutions</div>
                            <div className="flex items-center"><Languages className="w-5 h-5 text-[#FE344C] mr-2" /> Multilingual Call Automation</div>
                            <div className="flex items-center"><ShieldCheck className="w-5 h-5 text-[#FE344C] mr-2" /> Secure Cloud-Based IVR Systems</div>
                            <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India AI IVR Support</div>
                        </div>
                    </div>
                </section>

                {/* SECTION 2 — WHY AI IVR MATTERS */}
                <section className="py-20 bg-gray-50 border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="relative">
                                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                                <img src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=800&auto=format&fit=crop&q=80" alt="AI IVR Systems" className="rounded-3xl shadow-2xl border border-gray-200 relative z-10" />
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                                    Smart AI IVR Systems For <span className="text-[#FE344C]">Faster Customer Support</span>
                                </h2>
                                <p className="text-gray-600 mb-6 text-lg">Traditional IVR systems often frustrate customers with rigid menu structures & slow responses. AI IVR solutions use artificial intelligence, speech recognition & natural language processing to deliver faster, smarter & more human-like customer interactions.</p>
                                <p className="text-gray-600 mb-6 text-lg">Scriza AI IVR Development Services help businesses automate customer support, lead handling, appointment booking & call routing while improving communication efficiency & customer satisfaction.</p>
                                <p className="text-[#02154F] font-bold text-lg mb-6">BENEFITS OF AI IVR DEVELOPMENT:</p>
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

                {/* SECTION 3 — OUR AI IVR DEVELOPMENT FEATURES */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-7xl text-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                            Complete AI IVR <span className="text-[#FE344C]">Solutions</span>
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
                                Why Businesses Choose <span className="text-[#FE344C]">Scriza For AI IVR Development</span>
                            </h2>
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

                {/* SECTION 5 — AI IVR MODULES */}
                <section className="py-20 bg-white border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                                Powerful AI IVR <span className="text-[#FE344C]">Modules Included</span>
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
                            AI IVR Solutions <span className="text-[#FE344C]">For</span>
                        </h2>
                        <div className="flex flex-wrap justify-center gap-4 mt-12">
                            {whoWeServe.map((ind, i) => (
                                <div key={i} className="bg-white/10 hover:bg-[#FE344C] border border-white/20 py-3 px-6 rounded-full text-base font-bold shadow-lg backdrop-blur-sm transition-all duration-300 cursor-default">{ind}</div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 7 — DEVELOPMENT PROCESS */}
                <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
                    <div className="container mx-auto px-4 max-w-7xl relative z-10">
                        <div className="text-center mb-20">
                            <h2 className="text-4xl md:text-5xl font-black text-[#02154F] mb-6">
                                Our AI IVR <span className="text-[#FE344C]">Development Process</span>
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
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
                            Advanced AI IVR Development Services For <span className="text-[#FE344C]">Intelligent Voice Automation</span>
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">Scriza provides advanced AI IVR Development Services for businesses looking to automate customer communication using intelligent voice systems. Our AI-powered IVR solutions help organizations improve customer support, automate call routing, enable multilingual interactions & streamline communication workflows through scalable cloud-based technologies.</p>
                        <p className="text-lg text-gray-600 leading-relaxed">Whether you need AI voice bots, automated appointment booking systems or smart customer support automation, Scriza helps businesses build intelligent IVR ecosystems designed for efficient & modern communication experiences.</p>
                    </div>
                </section>

                {/* SECTION 9 — FAQ SECTION */}
                <FaqSection customFaqs={pageFaqs} customTitle="Frequently Asked" customHighlight="Questions" customSubtitle="Find answers to common queries about AI IVR Development Services." />

                {/* SECTION 10 — FINAL CTA SECTION */}
                <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
                    <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
                            Automate Customer Communication With <span className="text-[#FE344C]">Intelligent AI IVR Systems</span>
                        </h2>
                        <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">Improve customer support, automate call handling & streamline communication workflows with advanced AI IVR Development Services developed by Scriza.</p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                                    <Rocket className="w-5 h-5" /><span>Book Free AI IVR Consultation</span>
                                </button>
                            </Link>
                            <Link href="/request-callback">
                                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                                    <Zap className="w-5 h-5" /><span>Get AI Voice Automation Consultation</span>
                                </button>
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}