
"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Link from "next/link";
import {
    CheckCircle2, ArrowRight, Phone, Target, Rocket, Check, Globe,
    ShieldCheck, Users, BarChart3, Database, FileText, Cpu, Zap,
    GitMerge, Eye, Network, Smartphone, HelpCircle
} from "lucide-react";

export default function AgenticAIServicesPage() {
    const features = [
        { title: "Autonomous AI Agent Development", desc: "Build intelligent AI agents capable of performing tasks independently.", icon: Cpu },
        { title: "Multi-Agent Workflow Systems", desc: "Create collaborative AI agents that work together to automate business processes.", icon: Network },
        { title: "AI Research & Decision Systems", desc: "Develop AI agents that analyze data, research information & make smart decisions.", icon: Target },
        { title: "AI-Powered Virtual Assistants", desc: "Deploy intelligent assistants for customer support, operations & internal workflows.", icon: Users },
        { title: "Workflow Automation Agents", desc: "Automate repetitive workflows, approvals, monitoring & task execution.", icon: GitMerge },
        { title: "AI Integration & API Connectivity", desc: "Connect AI agents with CRMs, ERPs, databases & third-party platforms.", icon: Database },
        { title: "Real-Time Monitoring & Learning", desc: "Enable AI systems to monitor workflows & continuously improve performance.", icon: Eye },
        { title: "Analytics & Performance Dashboard", desc: "Track AI agent activity, workflow performance & operational insights in real time.", icon: BarChart3 }
    ];

    const whyChoose = [
        { title: "Advanced AI Agent Expertise", desc: "Specialized development of autonomous & intelligent AI systems." },
        { title: "Scalable & Secure Infrastructure", desc: "Reliable cloud-based AI systems built for enterprise scalability & security." },
        { title: "Custom AI Agent Development", desc: "Customized AI agent workflows tailored according to business operations." },
        { title: "Modern AI Technologies", desc: "Using advanced LLMs, automation frameworks & intelligent orchestration systems." },
        { title: "PAN India AI Support", desc: "Helping businesses across India adopt intelligent autonomous AI solutions." }
    ];

    const modules = [
        "Autonomous AI Agents", "Multi-Agent Collaboration Systems",
        "AI Workflow Automation", "AI Research & Analysis Agents",
        "AI Chatbots & Virtual Assistants", "API & Business Tool Integrations",
        "Real-Time Monitoring Systems", "AI Analytics & Reporting Dashboard"
    ];

    const whoWeServe = [
        "Startups & Enterprises", "E-Commerce Businesses", "Healthcare Organizations", "SaaS & Technology Companies",
        "Customer Support Operations", "Financial Service Businesses", "Logistics & Operations Teams", "Multi-Department Enterprises"
    ];

    const process = [
        { step: 1, title: "Requirement Analysis", desc: "Understanding business workflows, automation goals & operational challenges." },
        { step: 2, title: "AI Agent Architecture Planning", desc: "Designing AI agent workflows, decision systems & integrations." },
        { step: 3, title: "AI Agent Development", desc: "Building intelligent, autonomous & scalable AI agents." },
        { step: 4, title: "Testing & Deployment", desc: "Complete testing, optimization & successful AI implementation." },
        { step: 5, title: "Monitoring & Support", desc: "Continuous AI monitoring, maintenance & performance improvements." }
    ];

    const benefits = [
        "Intelligent Task Automation", "Faster Decision-Making",
        "Reduced Operational Workload", "Autonomous Workflow Execution", "Improved Business Efficiency"
    ];

    const pageFaqs = [
        { question: "What are Agentic AI Services?", answer: "Agentic AI Services involve building autonomous AI systems capable of making decisions, executing tasks & automating workflows intelligently." },
        { question: "Can AI agents integrate with existing business software?", answer: "Yes, AI agents can integrate with CRMs, ERPs, APIs, databases & third-party business tools." },
        { question: "What industries can use Agentic AI?", answer: "Agentic AI solutions can be used across healthcare, e-commerce, finance, logistics, SaaS & enterprise operations." },
        { question: "Can AI agents automate customer support?", answer: "Yes, AI-powered virtual assistants & chatbots can automate customer interactions & support workflows." },
        { question: "Do you provide Agentic AI services across India?", answer: "Yes, Scriza provides Agentic AI development & support services PAN India." }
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
                            <span>Agentic AI Services</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                            Agentic AI Services That Automate <br className="hidden md:block" />
                            <span className="text-[#FE344C]">Intelligent Decision-Making</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
                            At Scriza, we provide advanced Agentic AI Services designed to help businesses build autonomous AI systems capable of performing tasks, making decisions & executing workflows intelligently with minimal human intervention. From AI agents and autonomous assistants to multi-agent workflows & business automation systems, we help organizations unlock next-generation AI-powered operations.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300">Get Free Agentic AI Consultation</button>
                            </Link>
                            <Link href="/request-callback">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <span>Start Your Agentic AI Project</span><ArrowRight className="w-5 h-5" />
                                </button>
                            </Link>
                            {/* <a href="https://wa.me/919116011899" target="_blank" rel="noopener noreferrer">
                                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Phone className="w-5 h-5" /><span>Talk To AI Agent Experts</span>
                                </button>
                            </a> */}
                        </div>
                        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
                            <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Autonomous AI Agent Development</div>
                            <div className="flex items-center"><Network className="w-5 h-5 text-[#FE344C] mr-2" /> Multi-Agent Workflow Automation</div>
                            <div className="flex items-center"><Target className="w-5 h-5 text-[#FE344C] mr-2" /> AI Decision-Making Systems</div>
                            <div className="flex items-center"><ShieldCheck className="w-5 h-5 text-[#FE344C] mr-2" /> Secure & Scalable AI Infrastructure</div>
                            <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India AI Technology Support</div>
                        </div>
                    </div>
                </section>

                {/* SECTION 2 — WHY AGENTIC AI MATTERS */}
                <section className="py-20 bg-gray-50 border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="relative">
                                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                                <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80" alt="Agentic AI Systems" className="rounded-3xl shadow-2xl border border-gray-200 relative z-10" />
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                                    Intelligent AI Agents For <span className="text-[#FE344C]">Smarter Business Operations</span>
                                </h2>
                                <p className="text-gray-600 mb-6 text-lg">Traditional automation systems follow predefined workflows and often lack adaptability. Agentic AI systems can analyze information, make decisions, execute tasks & continuously optimize workflows autonomously using advanced artificial intelligence models.</p>
                                <p className="text-gray-600 mb-6 text-lg">Scriza Agentic AI Services help businesses create intelligent AI agents capable of automating operations, handling complex workflows & improving productivity through autonomous decision-making systems.</p>
                                <p className="text-[#02154F] font-bold text-lg mb-6">BENEFITS OF AGENTIC AI SERVICES:</p>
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

                {/* SECTION 3 — OUR AGENTIC AI SERVICES FEATURES */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-7xl text-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                            Complete Agentic AI <span className="text-[#FE344C]">Solutions</span>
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
                                Why Businesses Choose <span className="text-[#FE344C]">Scriza For Agentic AI</span>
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

                {/* SECTION 5 — AGENTIC AI MODULES */}
                <section className="py-20 bg-white border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                                Powerful Agentic AI <span className="text-[#FE344C]">Modules Included</span>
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
                            Agentic AI Solutions <span className="text-[#FE344C]">For</span>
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
                                Our Agentic AI <span className="text-[#FE344C]">Development Process</span>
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
                            Advanced Agentic AI Services For <span className="text-[#FE344C]">Intelligent Business Automation</span>
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">Scriza provides advanced Agentic AI Services for businesses looking to automate operations using intelligent autonomous AI systems. Our AI agent solutions help organizations streamline workflows, automate decision-making, improve customer interactions & optimize business processes through next-generation AI technologies.</p>
                        <p className="text-lg text-gray-600 leading-relaxed">Whether you need autonomous AI assistants, workflow automation agents or multi-agent AI systems, Scriza helps businesses build scalable, secure & intelligent AI ecosystems designed for future-ready digital operations.</p>
                    </div>
                </section>

                {/* SECTION 9 — FAQ SECTION */}
                <FaqSection customFaqs={pageFaqs} customTitle="Frequently Asked" customHighlight="Questions" customSubtitle="Find answers to common queries about Agentic AI Services." />

                {/* SECTION 10 — FINAL CTA SECTION */}
                <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
                    <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
                            Build Intelligent Autonomous AI Systems <span className="text-[#FE344C]">For Your Business</span>
                        </h2>
                        <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">Automate workflows, improve efficiency & scale operations with advanced Agentic AI Services developed by Scriza.</p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                                    <Rocket className="w-5 h-5" /><span>Book Free Agentic AI Consultation</span>
                                </button>
                            </Link>
                            <Link href="/request-callback">
                                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                                    <Zap className="w-5 h-5" /><span>Get AI Agent Strategy Consultation</span>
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