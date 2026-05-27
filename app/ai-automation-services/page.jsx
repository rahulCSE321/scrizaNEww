"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Link from "next/link";
import {
    CheckCircle2, ArrowRight, Phone, Target, Rocket, Check, Globe,
    ShieldCheck, Users, BarChart3, Database, FileText, Smartphone,
    Bot, Settings, MessageSquare, Link as LinkIcon, Cpu, Zap, Layers
} from "lucide-react";

export default function AIAutomationServicesPage() {
    const features = [
        { title: "AI Workflow Automation", desc: "Automate repetitive business processes, approvals & operational workflows efficiently.", icon: Settings },
        { title: "AI Chatbot Development", desc: "Build intelligent AI chatbots for customer support, lead generation & business automation.", icon: Bot },
        { title: "CRM & Business Automation", desc: "Automate customer management, sales pipelines & communication workflows.", icon: Users },
        { title: "AI Data Processing Systems", desc: "Extract, organize & process large amounts of business data intelligently.", icon: Database },
        { title: "AI-Powered Customer Support", desc: "Improve customer interactions using AI assistants & automated support systems.", icon: MessageSquare },
        { title: "Document & Report Automation", desc: "Generate invoices, reports, summaries & business documents automatically.", icon: FileText },
        { title: "API & System Integrations", desc: "Connect AI automation tools with existing software, CRMs & third-party platforms.", icon: LinkIcon },
        { title: "Analytics & Performance Dashboard", desc: "Track automation performance, workflow efficiency & business insights in real time.", icon: BarChart3 }
    ];

    const whyChoose = [
        { title: "Business-Focused AI Solutions", desc: "AI automation systems designed according to your business operations & goals." },
        { title: "Scalable & Secure Technology", desc: "Reliable AI systems built using secure & cloud-based technologies." },
        { title: "User-Friendly Automation Systems", desc: "Simple dashboards & automation flows for teams, managers & business owners." },
        { title: "Custom AI Automation Development", desc: "Customized AI workflows & automation modules tailored to your requirements." },
        { title: "PAN India AI Support", desc: "Helping businesses across India automate operations with modern AI solutions." }
    ];

    const modules = [
        "AI Workflow Automation", "AI Chatbot & Virtual Assistant",
        "CRM & Sales Automation", "Email & Notification Automation",
        "Data Extraction & Processing", "Document & Invoice Automation",
        "API & Third-Party Integrations", "Analytics & Reporting Dashboard"
    ];

    const whoWeServe = [
        "Startups & Enterprises", "Healthcare Organizations", "E-Commerce Businesses", "Real Estate Companies",
        "Logistics & Operations Businesses", "Educational Institutions", "Customer Support Teams", "Multi-Branch Business Operations"
    ];

    const process = [
        { step: 1, title: "Requirement Analysis", desc: "Understanding business workflows, automation goals & operational challenges." },
        { step: 2, title: "Automation Strategy Planning", desc: "Creating AI automation architecture, workflows & integration planning." },
        { step: 3, title: "AI Development & Integration", desc: "Building secure, scalable & intelligent automation systems." },
        { step: 4, title: "Testing & Deployment", desc: "Complete testing, optimization & successful AI implementation." },
        { step: 5, title: "Maintenance & Support", desc: "Providing training, monitoring & continuous technical support." }
    ];

    const benefits = [
        "Faster Business Operations", "Reduced Manual Workload",
        "Improved Workflow Efficiency", "Better Customer Experience", "Smart Data Processing & Insights"
    ];

    const pageFaqs = [
        { question: "What are AI Automation Services?", answer: "AI Automation Services help businesses automate repetitive tasks, workflows, customer interactions & operational processes using artificial intelligence technologies." },
        { question: "Can AI automation integrate with existing software?", answer: "Yes, AI automation systems can be integrated with CRMs, ERPs, websites, mobile apps & third-party business tools." },
        { question: "Do you develop AI chatbots?", answer: "Yes, we build AI-powered chatbots & virtual assistants for customer support, lead generation & automation." },
        { question: "Is AI automation suitable for startups?", answer: "Yes, our AI automation solutions are scalable and suitable for startups, SMEs & large enterprises." },
        { question: "Do you provide AI automation services across India?", answer: "Yes, Scriza provides AI Automation development & support services PAN India." }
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
                            <Cpu className="w-4 h-4 animate-pulse" />
                            <span>AI Automation Services</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                            AI Automation Services That Transform <br className="hidden md:block" />
                            <span className="text-[#FE344C]">Business Operations</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
                            At Scriza, we provide advanced AI Automation Services designed to help businesses automate repetitive tasks, optimize workflows, improve customer experiences & increase operational efficiency. From AI-powered chatbots and workflow automation to intelligent data processing & custom AI solutions, we help organizations scale smarter with modern automation technologies.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300">Get Free AI Automation Consultation</button>
                            </Link>
                            <Link href="/request-callback">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <span>Start Your AI Automation Project</span><ArrowRight className="w-5 h-5" />
                                </button>
                            </Link>
                            {/* <a href="https://wa.me/919116011899" target="_blank" rel="noopener noreferrer">
                                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Phone className="w-5 h-5" /><span>Talk To AI Experts</span>
                                </button>
                            </a> */}
                        </div>
                        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
                            <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> End-to-End AI Automation Solutions</div>
                            <div className="flex items-center"><Layers className="w-5 h-5 text-[#FE344C] mr-2" /> Workflow & Business Process Automation</div>
                            <div className="flex items-center"><Bot className="w-5 h-5 text-[#FE344C] mr-2" /> AI Chatbots & Intelligent Assistants</div>
                            <div className="flex items-center"><ShieldCheck className="w-5 h-5 text-[#FE344C] mr-2" /> Secure Cloud-Based AI Systems</div>
                            <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India AI Technology Support</div>
                        </div>
                    </div>
                </section>

                {/* SECTION 2 — WHY AI AUTOMATION MATTERS */}
                <section className="py-20 bg-gray-50 border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="relative">
                                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                                <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop&q=80" alt="AI Automation Services" className="rounded-3xl shadow-2xl border border-gray-200 relative z-10" />
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                                    Smart AI Automation For <span className="text-[#FE344C]">Faster & Smarter Business Operations</span>
                                </h2>
                                <p className="text-gray-600 mb-6 text-lg">Manual processes, repetitive tasks & disconnected workflows can slow down business growth, increase operational costs & reduce productivity. Professional AI Automation Services help businesses streamline operations, automate routine activities & improve decision-making with intelligent systems.</p>
                                <p className="text-gray-600 mb-6 text-lg">Scriza AI Automation Services help startups, enterprises & growing businesses automate workflows while improving efficiency, accuracy & customer engagement using modern AI technologies.</p>
                                <p className="text-[#02154F] font-bold text-lg mb-6">BENEFITS OF AI AUTOMATION SERVICES:</p>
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

                {/* SECTION 3 — OUR AI AUTOMATION SERVICES FEATURES */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-7xl text-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                            Complete AI Automation <span className="text-[#FE344C]">Solutions</span>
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
                                Why Businesses Choose <span className="text-[#FE344C]">Scriza For AI Automation</span>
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

                {/* SECTION 5 — AI AUTOMATION MODULES */}
                <section className="py-20 bg-white border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                                Powerful AI Automation <span className="text-[#FE344C]">Modules Included</span>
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
                            AI Automation Solutions <span className="text-[#FE344C]">For</span>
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
                                Our AI Automation <span className="text-[#FE344C]">Development Process</span>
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
                            Advanced AI Automation Services For <span className="text-[#FE344C]">Modern Businesses</span>
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">Scriza provides advanced AI Automation Services for startups, enterprises & organizations looking to streamline operations and improve productivity through intelligent automation systems. Our AI solutions help automate workflows, customer support, document processing, CRM operations, data handling & business communications using scalable cloud-based technologies.</p>
                        <p className="text-lg text-gray-600 leading-relaxed">Whether you need AI chatbots, workflow automation, CRM integration or custom AI solutions, Scriza helps businesses reduce operational workload, improve efficiency & accelerate digital transformation with smart automation systems.</p>
                    </div>
                </section>

                {/* SECTION 9 — FAQ SECTION */}
                <FaqSection customFaqs={pageFaqs} customTitle="Frequently Asked" customHighlight="Questions" customSubtitle="Find answers to common queries about AI Automation Services." />

                {/* SECTION 10 — FINAL CTA SECTION */}
                <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
                    <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
                            Automate Your Business Operations With <span className="text-[#FE344C]">Smart AI Solutions</span>
                        </h2>
                        <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">Increase productivity, reduce manual work & streamline business workflows with advanced AI Automation Services developed by Scriza.</p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                                    <Rocket className="w-5 h-5" /><span>Book Free AI Automation Consultation</span>
                                </button>
                            </Link>
                            <Link href="/request-callback">
                                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                                    <Zap className="w-5 h-5" /><span>Get AI Strategy Consultation</span>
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