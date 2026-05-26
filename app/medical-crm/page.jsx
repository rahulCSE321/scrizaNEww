"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Link from "next/link";
import {
  CheckCircle2, ArrowRight, Phone, Target, TrendingUp, Rocket, Check, Globe,
  ShieldCheck, Settings, Users, BarChart3, Calendar, CreditCard,
  MessageCircle, Bell, FileText, MapPin, Heart, Zap, Database, Building2
} from "lucide-react";

export default function MedicalCrmPage() {
  const features = [
    { title: "Patient Lead Management", desc: "Track patient inquiries, consultations & appointment requests efficiently.", icon: Target },
    { title: "Appointment Scheduling System", desc: "Manage appointments, doctor availability & patient bookings easily.", icon: Calendar },
    { title: "Automated Follow-Up System", desc: "Send reminders, notifications & follow-up messages automatically.", icon: Bell },
    { title: "Patient Database Management", desc: "Store patient records, communication history & healthcare details securely.", icon: Database },
    { title: "Doctor & Staff Management", desc: "Manage healthcare teams, schedules & operational workflows.", icon: Users },
    { title: "WhatsApp & SMS Integration", desc: "Improve patient communication with instant notifications & reminders.", icon: MessageCircle },
    { title: "Reports & Analytics Dashboard", desc: "Track appointments, patient engagement & clinic performance insights.", icon: BarChart3 },
    { title: "Multi-Location Healthcare CRM", desc: "Manage multiple clinics or healthcare branches from one platform.", icon: Building2 }
  ];

  const whyChoose = [
    { title: "Healthcare Industry Expertise", desc: "CRM solutions designed specifically for medical & healthcare businesses." },
    { title: "User-Friendly Dashboard", desc: "Simple & efficient interface for staff, doctors & management teams." },
    { title: "Secure Cloud-Based Technology", desc: "Advanced data security for protecting patient information." },
    { title: "Custom CRM Development", desc: "Customized Medical CRM modules according to healthcare workflows." },
    { title: "PAN India CRM Support", desc: "Helping healthcare organizations across India improve patient management." }
  ];

  const modules = [
    "Patient Inquiry Management", "Appointment Booking System",
    "Automated Follow-Up Reminders", "WhatsApp & SMS Notifications",
    "Doctor Schedule Management", "Patient History Tracking",
    "Role-Based User Access", "Reports & Analytics Dashboard"
  ];

  const whoWeServe = [
    "Hospitals", "Clinics", "Dental Clinics", "Diagnostic Centers",
    "Pathology Labs", "Wellness Centers", "Healthcare Startups", "Multi-Specialty Healthcare Chains"
  ];

  const benefits = [
    "Faster Patient Follow-Ups", "Better Appointment Management",
    "Improved Patient Relationships", "Increased Patient Retention", "Higher Operational Efficiency"
  ];

  const conversionBenefits = [
    { title: "Never Miss Patient Follow-Ups", desc: "Automated reminders & communication systems help improve patient engagement.", icon: Bell },
    { title: "Increase Appointment Conversions", desc: "Manage inquiries & consultations more effectively with smart CRM workflows.", icon: TrendingUp },
    { title: "Improve Patient Experience", desc: "Provide faster responses & organized communication for better healthcare service.", icon: Heart },
    { title: "Centralized Patient Data", desc: "Access patient records, appointments & communication history from one dashboard.", icon: Database },
    { title: "Boost Healthcare Business Efficiency", desc: "Reduce manual management work & improve clinic productivity.", icon: Zap }
  ];

  const pageFaqs = [
    { question: "What is Medical CRM Software?", answer: "Medical CRM Software helps healthcare businesses manage patients, appointments, follow-ups & communication digitally." },
    { question: "Can the CRM automate patient reminders?", answer: "Yes, automated reminders & notifications can be integrated into the CRM system." },
    { question: "Is Medical CRM suitable for small clinics?", answer: "Yes, our CRM solutions are suitable for clinics, hospitals & healthcare startups." },
    { question: "Can WhatsApp integration be added?", answer: "Yes, WhatsApp, SMS & email integrations are available." },
    { question: "Do you provide Medical CRM services across India?", answer: "Yes, Scriza provides Medical CRM software development & support PAN India." }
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
              <Heart className="w-4 h-4 animate-pulse" />
              <span>Medical CRM Software</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Medical CRM Software That Helps Healthcare <br className="hidden md:block" />
              <span className="text-[#FE344C]">Businesses Manage Patients Better</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              At Scriza, we develop advanced Medical CRM Software designed for hospitals, clinics, doctors, diagnostic centers & healthcare organizations. Manage patient communication, appointments, follow-ups, leads & healthcare operations efficiently from one smart platform.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300">Get Free Medical CRM Demo</button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Start Your Medical CRM Project</span><ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <a href="https://wa.me/919116011899" target="_blank" rel="noopener noreferrer">
                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <Phone className="w-5 h-5" /><span>Talk To CRM Experts</span>
                </button>
              </a>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><Heart className="w-5 h-5 text-[#FE344C] mr-2" /> Healthcare-Focused CRM Solution</div>
              <div className="flex items-center"><Bell className="w-5 h-5 text-[#FE344C] mr-2" /> Patient Follow-Up Automation</div>
              <div className="flex items-center"><Calendar className="w-5 h-5 text-[#FE344C] mr-2" /> Appointment & Lead Management</div>
              <div className="flex items-center"><ShieldCheck className="w-5 h-5 text-[#FE344C] mr-2" /> Secure Cloud-Based CRM</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Healthcare Support</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — HIGH-CONVERSION INTRO */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=80" alt="Medical CRM" className="rounded-3xl shadow-2xl border border-gray-200 relative z-10" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Convert More Patient Inquiries <span className="text-[#FE344C]">Into Appointments</span>
                </h2>
                <p className="text-gray-600 mb-4 text-lg">Most healthcare businesses lose potential patients because follow-ups are delayed, communication is unmanaged & patient data is scattered across multiple systems.</p>
                <p className="text-gray-600 mb-4 text-lg">Scriza Medical CRM Software helps healthcare organizations automate patient communication, improve appointment management & increase patient retention through a centralized healthcare CRM platform.</p>
                <p className="text-gray-600 mb-6 text-lg">Whether you run a clinic, hospital, pathology lab or healthcare startup, our Medical CRM solution helps improve operational efficiency while creating better patient experiences.</p>
                <p className="text-[#02154F] font-bold text-lg mb-6">BENEFITS OF MEDICAL CRM SOFTWARE:</p>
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

        {/* SECTION 3 — CRM FEATURES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Complete Medical CRM <span className="text-[#FE344C]">Software Solution</span>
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
                Why Healthcare Businesses Choose <span className="text-[#FE344C]">Scriza Medical CRM</span>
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

        {/* SECTION 5 — MODULES */}
        <section className="py-20 bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Powerful Features Included In <span className="text-[#FE344C]">Medical CRM Software</span>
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
              Medical CRM Solutions <span className="text-[#FE344C]">For</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mt-12">
              {whoWeServe.map((ind, i) => (
                <div key={i} className="bg-white/10 hover:bg-[#FE344C] border border-white/20 py-3 px-6 rounded-full text-base font-bold shadow-lg backdrop-blur-sm transition-all duration-300 cursor-default">{ind}</div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7 — SEO CONTENT */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <h2 className="text-3xl md:text-4xl font-black text-[#02154F] mb-6">
              Best Medical CRM Software For <span className="text-[#FE344C]">Clinics & Healthcare Businesses</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">Scriza provides advanced Medical CRM Software solutions for hospitals, clinics, doctors & healthcare organizations looking to improve patient communication, automate follow-ups & manage appointments efficiently. Our cloud-based healthcare CRM platform helps healthcare businesses increase patient engagement, improve operational workflows & simplify healthcare management through one centralized system.</p>
            <p className="text-lg text-gray-600 leading-relaxed">Whether you need a Medical CRM for clinics, hospitals or healthcare startups, Scriza delivers scalable CRM solutions designed to improve patient retention, appointment scheduling & healthcare business growth.</p>
          </div>
        </section>

        {/* SECTION 8 — HIGH-CONVERSION BENEFITS */}
        <section className="py-20 bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                Why Medical CRM Is Important For <span className="text-[#FE344C]">Healthcare Growth</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {conversionBenefits.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div className="w-12 h-12 rounded-2xl bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0 mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-[#02154F] mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 9 — FAQ */}
        <FaqSection customFaqs={pageFaqs} customTitle="Frequently Asked" customHighlight="Questions" customSubtitle="Find answers to common queries about Medical CRM Software." />

        {/* SECTION 10 — FINAL CTA */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Grow Your Healthcare Business With <span className="text-[#FE344C]">Smart Medical CRM Software</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">Improve patient management, automate communication & increase appointment conversions with advanced Medical CRM Software developed by Scriza.</p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" /><span>Book Free Medical CRM Demo</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Phone className="w-5 h-5" /><span>Get Healthcare CRM Consultation</span>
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
