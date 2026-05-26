"use client";

import { 
  ClipboardList, 
  PenTool, 
  Code2, 
  TestTube2, 
  Rocket, 
  HeadphonesIcon,
  CheckCircle2
} from "lucide-react";

export default function ProcessSection() {
  const processes = [
    {
      num: "01",
      title: "Requirement Analysis",
      icon: ClipboardList,
      items: ["Business analysis", "Target users", "Requirements", "Project scope"]
    },
    {
      num: "02",
      title: "UI/UX Design Process",
      icon: PenTool,
      items: ["Wireframing", "UI Design", "Prototyping", "User testing"]
    },
    {
      num: "03",
      title: "Application Development",
      icon: Code2,
      items: ["Code quality", "Version control", "Best practices", "Testing integration"]
    },
    {
      num: "04",
      title: "Quality Testing Process",
      icon: TestTube2,
      items: ["Functional tests", "Performance", "Security", "Device testing"]
    },
    {
      num: "05",
      title: "Application Deployment",
      icon: Rocket,
      items: ["Store submission", "App review", "ASO optimization", "Launch process"]
    },
    {
      num: "06",
      title: "Support and Scaling",
      icon: HeadphonesIcon,
      items: ["Bug fixes", "Updates", "Scaling", "Support"]
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-[#FAFAFA] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#02154F]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Header Elements */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm shadow-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>Our Process</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6 tracking-tight">
            How We <span className="text-[#FE344C]">Work</span>
          </h2>
          
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed">
            A reliable agile development process to deliver scalable and high-performance websites.
          </p>
        </div>

        {/* Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {processes.map((process) => {
            const Icon = process.icon;
            return (
              <div 
                key={process.num} 
                className="bg-white rounded-3xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(254,52,76,0.12)] border border-gray-100 hover:border-[#FE344C]/30 transition-all duration-300 group relative overflow-hidden flex flex-col group-hover:-translate-y-1 cursor-default"
              >
                {/* Background Watermark Number */}
                <span className="absolute -top-6 -right-4 text-[120px] font-black text-gray-50 opacity-60 group-hover:text-[#FE344C]/5 transition-colors duration-500 z-0 select-none pointer-events-none">
                  {process.num}
                </span>

                <div className="relative z-10 flex-grow flex flex-col">
                  {/* Icon & Title Row */}
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-[#02154F] text-white flex items-center justify-center group-hover:bg-[#FE344C] transition-colors duration-300 shadow-md shrink-0">
                      <Icon className="w-7 h-7" strokeWidth={2} />
                    </div>
                    <h3 className="text-xl font-bold text-[#02154F] group-hover:text-[#FE344C] transition-colors duration-300 leading-snug">
                      {process.title}
                    </h3>
                  </div>

                  {/* List Items Box */}
                  <div className="bg-gray-50 group-hover:bg-[#FE344C]/5 rounded-2xl p-5 transition-colors duration-300 border border-gray-100 group-hover:border-[#FE344C]/20 flex-grow mt-auto">
                    <ul className="grid grid-cols-1 gap-3">
                      {process.items.map((item, i) => (
                        <li key={i} className="flex items-start text-gray-700 group-hover:text-gray-900 transition-colors duration-300">
                          <CheckCircle2 className="w-4 h-4 text-[#FE344C] shrink-0 mt-0.5 mr-3" strokeWidth={3} />
                          <span className="text-sm font-medium leading-tight">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
