"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const portfolioData = [
  {
    id: 1,
    category: "Website",
    badge: "Finance",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    title: "Finance Platform",
  },
  {
    id: 2,
    category: "Website",
    badge: "Artificial-Intelligence",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    title: "AI Assistant Dashboard",
  },
  {
    id: 3,
    category: "Website",
    badge: "Coworking-Space",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80",
    title: "Workspace Booking",
  },
  {
    id: 4,
    category: "Software",
    badge: "Fitness",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    title: "Fitness Tracking App",
  },
  {
    id: 5,
    category: "Software",
    badge: "Dashboard",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    title: "Analytics Dashboard",
  },
  {
    id: 6,
    category: "Software",
    badge: "Social Media",
    image: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=800&q=80",
    title: "Social Network App",
  },
  {
    id: 7,
    category: "Graphics",
    badge: "Logo Design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    title: "Corporate Identity",
  },
  {
    id: 8,
    category: "Graphics",
    badge: "Social Media",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
    title: "Social Media Poster",
  },
  {
    id: 9,
    category: "Graphics",
    badge: "Branding",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=800&q=80",
    title: "Brand Guidelines",
  },
];

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState("Website");

  const filteredProjects = portfolioData.filter(
    (project) => project.category === activeTab
  );

  return (
    <section className="pt-16 md:pt-24 pb-8 md:pb-12 bg-white relative">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#02154F] mb-4">
            Portfolio
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto font-light mb-8">
            Explore our latest projects and success stories
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {["Website", "Software", "Graphics"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-2.5 rounded-full font-semibold transition-all duration-300 ${activeTab === tab
                    ? "bg-[#02154F] text-white shadow-lg transform scale-105"
                    : "bg-white text-gray-600 border-2 border-gray-100 hover:border-[#02154F] hover:text-[#02154F]"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.slice(0, 3).map((project) => (
            <div
              key={project.id}
              className="relative rounded-3xl overflow-hidden shadow-md border border-gray-100 h-[450px] sm:h-[500px] flex flex-col bg-gray-50"
            >
              {/* Category Badge */}
              <div className="absolute top-5 left-5 z-10">
                <span className="inline-block bg-[#FE344C] text-white text-xs md:text-sm font-semibold px-4 py-1.5 rounded-full shadow-sm">
                  {project.badge}
                </span>
              </div>

              {/* Image Container */}
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top"
                />

                {/* Permanent Dark Blue Gradient Overlay (Always Visible) */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#02154F] via-[#02154F]/50 to-transparent opacity-100 flex items-end">

                  {/* Permanent Text Container (Always Visible at bottom) */}
                  <div className="p-6 w-full">
                    <h3 className="text-white font-bold text-xl md:text-2xl mb-3">
                      {project.title}
                    </h3>
                    {/* Red Accent Line */}
                    <div className="h-1 w-14 bg-[#FE344C] rounded-full"></div>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link href="/website-portfolio">
            <button className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#02154F] to-[#010b2a] hover:from-[#032382] hover:to-[#02154F] text-white font-bold py-3.5 px-8 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 text-lg group">
              <span>View All Portfolio</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
}