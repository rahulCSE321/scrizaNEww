"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Certification from "@/components/Certification";

// 1. Move your hardcoded portfolio items into an array with an added 'category' attribute
const portfolioProjects = [
  {
    id: 1,
    category: "Website",
    tag: "WHITE PEARL DIGITAL",
    title: "IT Solutions Website",
    description: "Modern responsive website for IT solutions company",
    imgSrc: "/whitePearl.jpg",
    isAppImage: false,
  },
  {
    id: 2,
    category: "Website",
    tag: "MOBILE BANKING",
    title: "Mobile Banking App",
    description: "Secure mobile banking application with intuitive design",
    imgSrc: "/blurayfintech.jpg",
    isAppImage: true,
  },
  {
    id: 3,
    category: "Website",
    tag: "MALANIPAY",
    title: "Payment Solution",
    description: "Fast and secure payment solution with advanced features",
    imgSrc: "/Malanipay.jpg",
    isAppImage: true,
  },
  {
    id: 4,
    category: "Logo",
    tag: "SCRIZA BRANDING",
    title: "Minimalist Corporate Logo",
    description: "Modern vector logo design for technological firms",
    imgSrc: "/portfolio.png", // Replace with your actual logo project image path
    isAppImage: false,
  },
  {
    id: 5,
    category: "Logo",
    tag: "FINTECH IDENTITY",
    title: "Financial Services Emblem",
    description: "Clean, memorable brand identity system for modern fintechs",
    imgSrc: "/portfolio.png", // Replace with your actual logo project image path
    isAppImage: false,
  },
];

export default function PortfolioPage() {
  // 2. State configuration to manage the active selection filter
  const [activeTab, setActiveTab] = useState("Website");

  // 3. Simple filter computation run on every render cycle
  const filteredProjects = portfolioProjects.filter(
    (project) => project.category === activeTab
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">
      <Header currentPage="portfolio" />

      {/* Hero Section */}
      <section className="relative w-full overflow-hidden">
        <div className="w-full">
          <img
            src="/portfolio.png"
            alt="Portfolio"
            className="w-full h-auto max-h-[500px] object-contain object-center bg-gray-100"
          />
        </div>
      </section>

      {/* Portfolio Projects Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">

          {/* Section Header Text */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Our Portfolio
            </h1>
            <p className="text-gray-600">
              Showcasing our latest projects and digital solutions
            </p>
          </div>

          {/* 4. Filter Tab Switcher UI Controls */}
          <div className="flex items-center justify-center gap-4 mb-12">
            {["Website", "Logo"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-2 rounded-full font-semibold border transition-all duration-300 tracking-wide text-sm ${activeTab === tab
                    ? "bg-[#02154F] text-white border-[#02154F] shadow-md"
                    : "bg-white text-gray-600 border-gray-200 hover:border-[#02154F] hover:text-[#02154F]"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* 5. Dynamic Portfolio Grid layout mapping filtered results */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Image Container with matching dynamic sizes */}
                <div className="p-6 flex items-center justify-center min-h-[280px]">
                  <div className="bg-white rounded-lg shadow-lg p-3 flex items-center justify-center">
                    <img
                      src={project.imgSrc}
                      alt={project.title}
                      className={
                        project.isAppImage
                          ? "w-auto h-48 rounded object-contain"
                          : "w-full h-auto rounded object-contain"
                      }
                    />
                  </div>
                </div>

                {/* Content Descriptions */}
                <div className="p-6 border-t border-gray-50 flex-grow flex flex-col justify-between">
                  <div>
                    {project.tag && (
                      <div className="text-black font-semibold text-xs mb-2 tracking-wider">
                        {project.tag}
                      </div>
                    )}
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Fallback Display if target section collection is empty */}
          {filteredProjects.length === 0 && (
            <div className="text-center text-gray-400 py-12 text-sm">
              No items discovered under this category yet.
            </div>
          )}

        </div>
      </section>

      <Footer />
    </div>
  );
}