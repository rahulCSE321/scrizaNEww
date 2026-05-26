
"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Link from "next/link";
import {
    CheckCircle2, ArrowRight, Phone, Target, TrendingUp, Rocket, Check, Globe,
    ShieldCheck, Users, BarChart3, Calendar, CreditCard,
    ClipboardList, FileText, Smartphone, Microscope, TestTube, Database, Activity,
    Package
} from "lucide-react";

export default function LaboratoryManagementSoftwarePage() {
    const features = [
        { title: "Patient Registration Management", desc: "Manage patient records, appointments & diagnostic details securely.", icon: Users },
        { title: "Test & Sample Management", desc: "Track lab tests, sample collection & diagnostic workflows efficiently.", icon: TestTube },
        { title: "Report Generation System", desc: "Generate pathology & diagnostic reports quickly and accurately.", icon: FileText },
        { title: "Billing & Invoice Management", desc: "Automate laboratory billing, payments & GST invoicing.", icon: CreditCard },
        { title: "Doctor & Referral Management", desc: "Manage doctors, referrals & commission tracking efficiently.", icon: Activity },
        { title: "Inventory & Reagent Management", desc: "Track laboratory stock, medicines & testing materials in real time.", icon: Package },
        { title: "Online Report Access", desc: "Allow patients & doctors to access reports digitally anytime.", icon: Globe },
        { title: "Reports & Analytics Dashboard", desc: "Access operational reports, lab performance & business insights instantly.", icon: BarChart3 }
    ];

    const whyChoose = [
        { title: "Healthcare-Focused Development", desc: "Software solutions designed specifically for pathology & diagnostic labs." },
        { title: "User-Friendly Dashboard", desc: "Simple interface for laboratory staff, doctors & administrators." },
        { title: "Secure Cloud-Based Technology", desc: "Advanced security systems for protecting patient & laboratory data." },
        { title: "Custom Laboratory Software Solutions", desc: "Customized modules according to lab workflow & operational needs." },
        { title: "PAN India Software Support", desc: "Helping diagnostic centers across India digitize laboratory operations." }
    ];

    const modules = [
        "Patient Registration Management", "Pathology Test Management",
        "Billing & Invoice System", "Sample Collection Tracking",
        "Doctor Referral Management", "Inventory & Stock Management",
        "Online Report Delivery", "Reports & Analytics Dashboard"
    ];

    const whoWeServe = [
        "Pathology Labs", "Diagnostic Centers", "Medical Laboratories", "Hospital Laboratories",
        "Blood Testing Centers", "Healthcare Startups", "Research Laboratories", "Multi-Branch Diagnostic Chains"
    ];

    const process = [
        { step: 1, title: "Requirement Analysis", desc: "Understanding laboratory workflow & operational requirements." },
        { step: 2, title: "Software Planning", desc: "Creating lab management modules & operational structure." },
        { step: 3, title: "UI/UX & Development", desc: "Building secure, scalable & easy-to-use laboratory software." },
        { step: 4, title: "Testing & Deployment", desc: "Complete software testing & successful implementation." },
        { step: 5, title: "Training & Support", desc: "Providing onboarding, maintenance & technical support." }
    ];

    const benefits = [
        "Faster Report Generation", "Better Patient Record Management",
        "Automated Billing Operations", "Reduced Manual Errors", "Improved Laboratory Efficiency"
    ];

    const pageFaqs = [
        { question: "What is Laboratory Management Software?", answer: "Laboratory Management Software helps labs manage patients, tests, reports, billing & laboratory operations digitally." },
        { question: "Can the software generate pathology reports?", answer: "Yes, the software supports automated report generation & online report access." },
        { question: "Is the software suitable for small pathology labs?", answer: "Yes, our solutions are suitable for both small labs & large diagnostic centers." },
        { question: "Can inventory management be integrated?", answer: "Yes, stock & reagent inventory management modules can be integrated." },
        { question: "Do you provide laboratory software services across India?", answer: "Yes, Scriza provides Laboratory Management Software development & support PAN India." }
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
                            <Microscope className="w-4 h-4 animate-pulse" />
                            <span>Laboratory Management Software</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                            Laboratory Management Software That Simplifies <br className="hidden md:block" />
                            <span className="text-[#FE344C]">Lab Operations</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
                            At Scriza, we develop advanced Laboratory Management Software designed for pathology labs, diagnostic centers, medical laboratories & healthcare organizations. Manage patient records, test reports, billing, inventory & laboratory operations efficiently from one smart platform.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300">Get Free Lab Software Demo</button>
                            </Link>
                            <Link href="/request-callback">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <span>Start Your Laboratory Project</span><ArrowRight className="w-5 h-5" />
                                </button>
                            </Link>
                            <a href="https://wa.me/919116011899" target="_blank" rel="noopener noreferrer">
                                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                                    <Phone className="w-5 h-5" /><span>Talk To Lab Software Experts</span>
                                </button>
                            </a>
                        </div>
                        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
                            <div className="flex items-center"><CheckCircle2 className="w-5 h-5 text-[#FE344C] mr-2" /> Complete Laboratory Management Solution</div>
                            <div className="flex items-center"><TestTube className="w-5 h-5 text-[#FE344C] mr-2" /> Pathology & Diagnostic Management</div>
                            <div className="flex items-center"><FileText className="w-5 h-5 text-[#FE344C] mr-2" /> Billing & Report Automation</div>
                            <div className="flex items-center"><ShieldCheck className="w-5 h-5 text-[#FE344C] mr-2" /> Secure Cloud-Based Lab Software</div>
                            <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Healthcare Support</div>
                        </div>
                    </div>
                </section>

                {/* SECTION 2 — WHY LABORATORY SOFTWARE MATTERS */}
                <section className="py-20 bg-gray-50 border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="relative">
                                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                                <img src="https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&auto=format&fit=crop&q=80" alt="Laboratory Management" className="rounded-3xl shadow-2xl border border-gray-200 relative z-10" />
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                                    Smart Laboratory Management For <span className="text-[#FE344C]">Faster & Accurate Operations</span>
                                </h2>
                                <p className="text-gray-600 mb-6 text-lg">Manual laboratory processes can create reporting delays, billing errors & difficulty managing patient records. A professional Laboratory Management Software helps automate workflows while improving accuracy, efficiency & patient service.</p>
                                <p className="text-gray-600 mb-6 text-lg">Scriza Laboratory Management Software helps pathology labs & diagnostic centers manage operations smoothly while simplifying report generation, billing & patient management.</p>
                                <p className="text-[#02154F] font-bold text-lg mb-6">BENEFITS OF LAB MANAGEMENT SOFTWARE:</p>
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

                {/* SECTION 3 — OUR LABORATORY MANAGEMENT SOFTWARE FEATURES */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4 max-w-7xl text-center">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                            Complete Laboratory Management <span className="text-[#FE344C]">Software Solution</span>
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
                                Why Diagnostic Centers Choose <span className="text-[#FE344C]">Scriza Lab Software</span>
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

                {/* SECTION 5 — SOFTWARE MODULES */}
                <section className="py-20 bg-white border-b border-gray-200">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                                Powerful Modules Included In <span className="text-[#FE344C]">Laboratory Software</span>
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
                            Laboratory Software Solutions <span className="text-[#FE344C]">For</span>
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
                                Our Laboratory Software <span className="text-[#FE344C]">Development Process</span>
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
                            Advanced Laboratory Management Software For <span className="text-[#FE344C]">Diagnostic Centers</span>
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">Scriza provides advanced Laboratory Management Software solutions for pathology labs, diagnostic centers & healthcare organizations looking to automate lab operations. Our cloud-based lab software helps manage patient registration, pathology testing, billing, reports, doctor referrals & inventory efficiently through one centralized platform.</p>
                        <p className="text-lg text-gray-600 leading-relaxed">Whether you operate a small pathology lab or a large diagnostic center, Scriza laboratory software helps improve operational efficiency, reporting accuracy & patient management with scalable digital solutions.</p>
                    </div>
                </section>

                {/* SECTION 9 — FAQ SECTION */}
                <FaqSection customFaqs={pageFaqs} customTitle="Frequently Asked" customHighlight="Questions" customSubtitle="Find answers to common queries about Laboratory Management Software." />

                {/* SECTION 10 — FINAL CTA SECTION */}
                <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
                    <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
                            Digitize Your Laboratory Operations With <span className="text-[#FE344C]">Smart Lab Software</span>
                        </h2>
                        <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">Improve reporting, automate lab workflows & manage diagnostic operations efficiently with advanced Laboratory Management Software developed by Scriza.</p>
                        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                                    <Rocket className="w-5 h-5" /><span>Book Free Lab Software Demo</span>
                                </button>
                            </Link>
                            <Link href="/request-callback">
                                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                                    <Phone className="w-5 h-5" /><span>Get Lab Software Consultation</span>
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

