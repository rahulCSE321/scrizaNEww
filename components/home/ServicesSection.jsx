"use client";

import { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Palette, Code, TrendingUp, CheckCircle2, Sparkles } from "lucide-react";

/* ================= STATIC DATA ================= */
const SERVICES = [
  {
    category: "Design & Creative",
    badge: "Creative",
    icon: <Palette className="h-6 w-6" />,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format&fit=crop&q=80",
    description: "Crafting beautiful, intuitive digital experiences.",
    href: "/design-creative-services",
    childServices: [
      "Website Design",
      "Graphic Design",
      "UI/UX Design",
      "Branding & Identity",
      "Video Production",
      "Social Media Creatives",
      "Motion Graphics"
    ]
  },
  {
    category: "Development & Technology",
    badge: "Popular",
    icon: <Code className="h-6 w-6" />,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
    description: "Building robust, scalable applications and systems.",
    href: "/development-technology-services",
    childServices: [
      "Mobile App Development",
      "eCommerce App Development",
      "Custom Software Development",
      "Web Application Development",
      "ERP/CRM Solutions",
      "API Integrations",
      "SaaS Development"
    ]
  },
  {
    category: "Marketing & Growth",
    badge: "High-Demand",
    icon: <TrendingUp className="h-6 w-6" />,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80",
    description: "Data-driven strategies to scale your business.",
    href: "/Marketing-Growth",
    childServices: [
      "Digital Marketing",
      "Performance Marketing",
      "SEO, AEO, GEO Services",
      "Meta Ads",
      "Google Ads",
      "Lead Generation",
      "Social Media Management",
      "Content Marketing"
    ]
  }
];

/* ================= COMPONENT ================= */

const ServicesSection = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#02154F] via-[#C10724] to-[#FE344C]" />
      <div className="container mx-auto px-4 max-w-7xl">

        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#02154F] mb-4 leading-tight">
            What We Offer
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4 font-light">
            Empowering global enterprises with disruptive technology and
            future-ready digital transformation strategies.
          </p>
          <div className="mt-6 h-1 w-24 bg-gradient-to-r from-[#02154F] via-[#C10724] to-[#FE344C] mx-auto rounded-full" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <Card
              key={index}
              className="flex flex-col group hover:shadow-2xl transition-all duration-500 border-gray-100 bg-white rounded-2xl overflow-hidden"
            >
              {/* Card Image Header */}
              <CardHeader className="relative h-56 p-0 overflow-hidden shrink-0">
                <Image
                  src={service.image}
                  alt={service.category}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />

                {/* Top Badges & Icons */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-[#FE344C] hover:bg-[#FE344C]/90 text-white font-bold tracking-wider uppercase shadow-lg px-3 py-1 text-xs">
                    <Sparkles className="w-3 h-3 mr-1 inline-block" /> {service.badge}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg text-[#02154F]">
                  {service.icon}
                </div>
              </CardHeader>

              <CardContent className="flex flex-col flex-grow p-6">
                {/* Title and Description */}
                <CardTitle className="text-2xl font-bold text-[#02154F] mb-2">
                  {service.category}
                </CardTitle>
                <CardDescription className="text-gray-600 mb-6 font-medium">
                  {service.description}
                </CardDescription>

                {/* Child Services Box */}
                <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-5 mb-8 flex-grow">
                  <h4 className="text-xs font-bold text-[#02154F] uppercase tracking-wider mb-3">
                    Child Services Included
                  </h4>
                  <ul className="grid grid-cols-1 gap-2">
                    {service.childServices.map((child, i) => (
                      <li key={i} className="flex items-start text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-[#FE344C] mr-2 shrink-0 mt-0.5" />
                        <span className="leading-tight">{child}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Buttons Bottom */}
                <div className="flex flex-row gap-2.5 mt-auto w-full items-stretch">
                  <Link href={service.href} className="flex-1">
                    <Button variant="outline" className="w-full h-11 border-gray-300 text-gray-700 hover:text-[#02154F] hover:border-[#02154F] font-bold text-[11px] sm:text-xs md:text-sm whitespace-nowrap px-1.5 flex items-center justify-center gap-1">
                      View Details
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Button>
                  </Link>
                  <Link href="/request-callback" className="flex-1">
                    <Button className="w-full h-11 bg-[#FE344C] hover:bg-[#C10724] text-white shadow-md hover:shadow-lg font-bold text-[11px] sm:text-xs md:text-sm whitespace-nowrap px-1.5 flex items-center justify-center">
                      Book Free Appointment
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default memo(ServicesSection);
