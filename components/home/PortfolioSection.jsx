"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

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
              className="group relative rounded-2xl overflow-hidden shadow-lg border border-gray-100 h-[500px] flex flex-col bg-gray-50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-block bg-gradient-to-r from-[#FE344C] to-[#C10724] text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-md">
                  {project.badge}
                </span>
              </div>

              {/* Image Container with Scroll on Hover */}
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-[5000ms] ease-linear group-hover:object-bottom"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#02154F]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-bold text-xl mb-2">{project.title}</h3>
                    <div className="h-1 w-12 bg-[#FE344C] rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link href="/portfolio">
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
