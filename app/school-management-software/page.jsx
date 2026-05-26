"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  Target,
  TrendingUp,
  Rocket,
  Check,
  Globe,
  LayoutTemplate,
  ShieldCheck,
  Settings,
  Users,
  BarChart3,
  BookOpen,
  ClipboardList,
  CreditCard,
  Calendar,
  Bell,
  Bus,
  Smartphone,
  GraduationCap
} from "lucide-react";

export default function SchoolManagementSoftwarePage() {
  const features = [
    {
      title: "Student Management System",
      desc: "Manage student records, admissions, attendance & academic details easily.",
      icon: Users
    },
    {
      title: "Online Admission Management",
      desc: "Simplify student admission & inquiry processes digitally.",
      icon: ClipboardList
    },
    {
      title: "Attendance Management",
      desc: "Track student & staff attendance with automated reports.",
      icon: Calendar
    },
    {
      title: "Fee Management System",
      desc: "Manage fee collection, receipts, due reminders & financial reports.",
      icon: CreditCard
    },
    {
      title: "Examination & Result Management",
      desc: "Create exams, manage marks & generate report cards digitally.",
      icon: BookOpen
    },
    {
      title: "Staff & Teacher Management",
      desc: "Handle teacher records, payroll & performance tracking efficiently.",
      icon: Target
    },
    {
      title: "Parent Communication Portal",
      desc: "Improve communication through notifications, updates & announcements.",
      icon: Bell
    },
    {
      title: "Mobile-Friendly Dashboard",
      desc: "Access school operations anytime from mobile, tablet or desktop.",
      icon: Smartphone
    }
  ];

  const whyChoose = [
    { title: "Education-Focused Software Development", desc: "Solutions designed specifically for schools & educational institutions." },
    { title: "Easy-To-Use Interface", desc: "Simple dashboard for administrators, teachers, students & parents." },
    { title: "Secure Cloud-Based Technology", desc: "Safe & scalable systems with secure data management." },
    { title: "Custom ERP Solutions", desc: "Customized modules according to school requirements." },
    { title: "PAN India Support", desc: "Serving schools, colleges & institutes across India." }
  ];

  const process = [
    { step: 1, title: "Requirement Analysis", desc: "Understanding school operations & management needs." },
    { step: 2, title: "ERP Planning", desc: "Creating software structure & feature planning." },
    { step: 3, title: "UI/UX & Development", desc: "Building modern, user-friendly school ERP systems." },
    { step: 4, title: "Testing & Deployment", desc: "Complete software testing & successful implementation." },
    { step: 5, title: "Training & Support", desc: "Providing training, maintenance & technical assistance." }
  ];

  const modules = [
    "Admission Management", "Attendance Management", "Fee & Billing Management",
    "Exam & Result Management", "Library Management", "Transport Management",
    "Staff Payroll Management", "Parent & Student Portal"
  ];

  const whoWeServe = [
    "Schools", "Colleges", "Coaching Institutes", "Universities",
    "Training Centers", "Educational Academies", "Online Learning Platforms", "Multi-Campus Institutions"
  ];

  const benefits = [
    "Automated Administrative Tasks", "Better Parent Communication",
    "Faster Fee Management", "Improved Student Tracking", "Time & Cost Saving Operations"
  ];

  const pageFaqs = [
    { question: "What is school management software?", answer: "School management software helps educational institutes manage students, fees, attendance & academic operations digitally." },
    { question: "Can parents access the software?", answer: "Yes, parent portals can be integrated for communication & updates." },
    { question: "Is the software suitable for small schools?", answer: "Yes, our solutions are suitable for both small schools & large institutions." },
    { question: "Can you develop custom school ERP software?", answer: "Yes, we provide customized ERP development according to institute requirements." },
    { question: "Do you provide support across India?", answer: "Yes, Scriza provides school management software services PAN India." }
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
              <GraduationCap className="w-4 h-4 animate-pulse" />
              <span>School Management Software</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              School Management Software That <br className="hidden md:block" />
              <span className="text-[#FE344C]">Simplifies Education Management</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              At Scriza, we develop smart, secure & user-friendly school management software designed for schools, colleges, coaching institutes & educational organizations. Manage admissions, attendance, fees, exams, staff & communication from one powerful platform.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300">
                  Get Free Software Demo
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Start Your School ERP</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
              <a href="https://wa.me/919116011899" target="_blank" rel="noopener noreferrer">
                <button className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>Talk To Education Experts</span>
                </button>
              </a>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><GraduationCap className="w-5 h-5 text-[#FE344C] mr-2" /> Complete School ERP Solution</div>
              <div className="flex items-center"><Users className="w-5 h-5 text-[#FE344C] mr-2" /> Student & Staff Management</div>
              <div className="flex items-center"><CreditCard className="w-5 h-5 text-[#FE344C] mr-2" /> Online Fee Management</div>
              <div className="flex items-center"><ShieldCheck className="w-5 h-5 text-[#FE344C] mr-2" /> Cloud-Based School Software</div>
              <div className="flex items-center"><Globe className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Education Support</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — WHY SCHOOLS NEED DIGITAL MANAGEMENT */}
        <section className="py-20 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&auto=format&fit=crop&q=80" alt="School Management" className="rounded-3xl shadow-2xl border border-gray-200 relative z-10" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Modern Education Requires <span className="text-[#FE344C]">Smart Management Systems</span>
                </h2>
                <p className="text-gray-600 mb-6 text-lg">Manual operations increase workload, create errors & slow down school administration. A professional school management system helps automate daily tasks, improve communication & manage academic operations efficiently.</p>
                <p className="text-gray-600 mb-6 text-lg">Scriza builds school software solutions that simplify administration while improving the experience for students, teachers & parents.</p>
                <p className="text-[#02154F] font-bold text-lg mb-6">BENEFITS OF SCHOOL SOFTWARE:</p>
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

        {/* SECTION 3 — SOFTWARE FEATURES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Complete School ERP <span className="text-[#FE344C]">Software Solution</span>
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
                Why Educational Institutes <span className="text-[#FE344C]">Choose Scriza</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChoose.map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0 mb-4">
                    <Check className="w-5 h-5" />
                  </div>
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
                Powerful Modules Included In <span className="text-[#FE344C]">School ERP</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {modules.map((mod, i) => (
                <div key={i} className="bg-gray-50 p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-3 hover:shadow-md hover:border-[#FE344C]/30 transition-all">
                  <div className="w-8 h-8 rounded-full bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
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
              School ERP Solutions <span className="text-[#FE344C]">For</span>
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
                Our School Software <span className="text-[#FE344C]">Development Process</span>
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

        {/* SECTION 8 — FAQ */}
        <FaqSection customFaqs={pageFaqs} customTitle="Frequently Asked" customHighlight="Questions" customSubtitle="Find answers to common queries about School Management Software." />

        {/* SECTION 9 — FINAL CTA */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Digitize Your School Management With <span className="text-[#FE344C]">Smart ERP Software</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Improve administration, communication & academic management with powerful school management software developed by Scriza.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Book Free ERP Demo</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Phone className="w-5 h-5" />
                  <span>Get Education Software Consultation</span>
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
