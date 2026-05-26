"use client";

import { useState } from "react";
import { HelpCircle, ChevronDown, CheckSquare } from "lucide-react";
import Link from "next/link";

const defaultFaqs = [
  {
    question: "What services does Scriza offer?",
    answer: "Scriza is a leading software development company offering website development, mobile app development, and custom software development services tailored for startups, SMEs, and enterprises."
  },
  {
    question: "What is your development process for web and mobile app projects?",
    answer: "We follow an agile development process that includes requirement analysis, UI/UX design, development, quality testing, deployment, and ongoing support to ensure high-quality and timely delivery."
  },
  {
    question: "What engagement models do you offer for software development projects?",
    answer: "We offer flexible engagement models including Fixed-Price, Time & Material, and Dedicated Team models to suit your specific project requirements and budget constraints."
  },
  {
    question: "How much does software or mobile app development cost?",
    answer: "The cost varies significantly depending on the project's complexity, features, platform, and engagement model. We provide detailed, customized quotes after understanding your specific requirements during our initial consultation."
  },
  {
    question: "How long does it take to develop a website or mobile application?",
    answer: "A simple website might take 4-6 weeks, while complex mobile applications or enterprise software can take several months. We provide a clear timeline during the project scoping phase."
  },
  {
    question: "Do you work with startups and enterprises for software development?",
    answer: "Yes, we partner with businesses of all sizes. We help startups build MVPs and scale their ideas, and we assist enterprises in digital transformation and building complex scalable platforms."
  },
  {
    question: "What technologies do you use for web and app development?",
    answer: "We utilize modern tech stacks including React, Next.js, Node.js, Angular, Python, Flutter, and React Native to build robust, scalable, and secure digital solutions."
  },
  {
    question: "Do you provide post-launch support and maintenance services?",
    answer: "Absolutely. We offer comprehensive post-launch support, regular maintenance, performance monitoring, and updates to ensure your digital product continues to operate smoothly."
  }
];

export default function FaqSection({
  customFaqs,
  customTitle = "Frequently Asked",
  customHighlight = "Questions",
  customSubtitle = "Everything you need to know about our services, processes, and how we can accelerate your digital growth."
}) {
  const displayFaqs = customFaqs || defaultFaqs;
  const [openIndex, setOpenIndex] = useState(0); // First one open by default

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-gray-50 relative overflow-visible">
      {/* Background Decorative Pattern */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FE344C]/5 rounded-bl-[150px] pointer-events-none opacity-50 blur-3xl"></div>
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Heading & FAQs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Header Elements */}
            <div className="mb-10 w-full">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-bold text-sm tracking-wide shadow-sm">
                <HelpCircle className="w-4 h-4" />
                <span>Got Questions?</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6 tracking-tight">
                {customTitle} <br className="hidden md:block" />
                <span className="text-[#FE344C]">{customHighlight}</span>
              </h2>
              
              <p className="text-lg sm:text-xl text-gray-600 font-medium max-w-2xl leading-relaxed">
                {customSubtitle}
              </p>
            </div>

            {/* FAQ Accordion */}
            <div className="space-y-4 w-full mb-12">
              {displayFaqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div 
                    key={index} 
                    className={`bg-white border-2 rounded-2xl overflow-hidden transition-all duration-500 shadow-sm ${
                      isOpen ? "border-[#FE344C] shadow-md shadow-[#FE344C]/10" : "border-gray-100 hover:border-[#FE344C]/30 hover:shadow-sm"
                    }`}
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none"
                    >
                      <h3 className={`text-lg md:text-xl font-black transition-colors duration-300 pr-8 ${
                        isOpen ? "text-[#FE344C]" : "text-[#02154F]"
                      }`}>
                        {faq.question}
                      </h3>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen ? "bg-[#FE344C] text-white rotate-180" : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                      }`}>
                        <ChevronDown className="w-5 h-5" strokeWidth={2.5} />
                      </div>
                    </button>
                    
                    <div 
                      className={`overflow-hidden transition-all duration-500 ease-in-out ${
                        isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="p-6 md:p-8 pt-0 text-gray-600 text-base md:text-lg font-medium leading-relaxed">
                        <div className="border-t border-gray-100 pt-6">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="flex flex-col items-start pt-8 border-t border-gray-200 w-full">
              <h3 className="text-xl md:text-2xl font-black text-[#02154F] mb-6">
                Ready to bring your vision to life?
              </h3>
              <Link href="/pricing">
                <button className="flex items-center justify-center space-x-2 bg-[#FE344C] hover:bg-[#d82a3f] text-white font-bold py-4 px-8 rounded-full shadow-xl shadow-[#FE344C]/30 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-base md:text-lg">
                  <CheckSquare className="w-5 h-5" strokeWidth={2.5} />
                  <span>Choose Package</span>
                </button>
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN: Image (Sticky) */}
          <div className="lg:col-span-5 hidden lg:block sticky top-28 self-start z-10">
            <div className="relative group">
              <div className="absolute inset-0 bg-[#FE344C] rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className="bg-white p-2 rounded-3xl shadow-2xl relative z-10 border border-gray-100 transform transition-transform duration-700 group-hover:scale-[1.02]">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=80" 
                  alt="Customer Support and FAQ" 
                  className="rounded-2xl object-cover h-[700px] w-full"
                />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100 flex items-center space-x-4 animate-bounce hover:animate-none">
                  <div className="bg-[#e6f4ea] p-3 rounded-full text-[#137333]">
                    <HelpCircle className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Support Team</p>
                    <p className="text-[#02154F] font-black text-xl">24/7 Available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
