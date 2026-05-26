"use client";

import { memo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Plane, Zap, Code, Hotel, GraduationCap, Smartphone, Monitor, Settings, CreditCard } from "lucide-react";


/* ================= STATIC DATA ================= */

const SPECIALIZED_SERVICES = [
  {
    icon: <TrendingUp className="h-6 w-6" />,
    title: "Fintech Software Development",
    description:
      "Our expertise in fintech software development can help you build an app that will make your business run more efficiently and effectively.",
    color: "from-[#02154F] to-[#02154F]/80",
    route: "/fintech-software",
  },
  {
    icon: <Plane className="h-6 w-6" />,
    title: "Travel Software Development",
    description:
      "We develop, implement and maintain travel software applications for online booking, inventory management, and reservation functionality for the travel industry.",
    color: "from-[#02154F] to-[#02154F]/80",
    route: "/travel-software",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Recharge Portal Development",
    description:
      "We develop recharge portals that allow you to boost your business and take it to new heights!",
    color: "from-[#02154F] to-[#02154F]/80",
    route: "/recharge-software-application",
  },
  {
    icon: <Hotel className="h-6 w-6" />,
    title: "Hotel Management Software",
    description:
      "We have the expertise to develop an online hotel booking software that's easy to use and integrated with your existing back-end systems.",
    color: "from-[#02154F] to-[#02154F]/80",
    route: "/hotel-management-software",
  },
  {
    icon: <GraduationCap className="h-6 w-6" />,
    title: "School Management Software",
    description:
      "We're the best in the business at developing school software. We can create a custom management system for your school.",
    color: "from-[#02154F] to-[#02154F]/80",
    route: "/school-management-software",
  },
  {
    icon: <CreditCard className="h-6 w-6" />,
    title: "Banking API Integration",
    description:
      "We're the banking API integrator that can help you connect your system with other banks' systems seamlessly.",
    color: "from-[#02154F] to-[#02154F]/80",
    route: "/api-intregation",
  },
];

/* ================= COMPONENT ================= */

const SpecializedServicesSection = () => {
  const router = useRouter();

  const handleNavigate = useCallback(
    (route) => {
      router.push(route);
    },
    [router]
  );

  return (
    <section
      id="specialized-services"
      className="relative py-12 md:py-24 bg-white"
    >
      <div className="container mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-16 md:mb-24 max-w-5xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#02154F] mb-6 leading-tight">
            Expert Software Development Services
            <br className="hidden sm:block" />
            Tailored to Your Business Needs
          </h2>
          <div className="mt-8 h-1 w-32 bg-gradient-to-r from-[#02154F] via-[#C10724] to-[#FE344C] mx-auto rounded-full" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SPECIALIZED_SERVICES.map((service) => (
            <div
              key={service.title}
              className="group hover:shadow-[0_20px_60px_-15px_rgba(2,21,79,0.15)] transition-all duration-500 bg-white border border-[#02154F]/5 rounded-2xl shadow-sm overflow-hidden card-hover"
            >
              {/* Icon Header */}
              <div className="p-6 pb-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg border-2 border-white/50 bg-gradient-to-br ${service.color} mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <div className="text-white">{service.icon}</div>
                </div>

                <h3 className="text-xl md:text-2xl font-black text-[#02154F] mb-4 leading-tight group-hover:text-[#FE344C] transition-colors duration-300">
                  {service.title}
                </h3>
              </div>

              {/* Content */}
              <div className="px-6 pb-6">
                <p className="text-slate-600 leading-relaxed mb-6 text-sm md:text-base">
                  {service.description}
                </p>

                <Button
                  variant="link"
                  className="p-0 h-auto text-[#02154F] font-bold text-sm md:text-base hover:text-[#FE344C] transition-colors group/btn"
                  onClick={() => handleNavigate(service.route)}
                  type="button"
                >
                  Explore Service
                  <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-2 transition-transform duration-300" />
                </Button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default memo(SpecializedServicesSection);
