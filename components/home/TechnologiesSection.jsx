"use client";

import { useState } from "react";

const techData = {
  "Front End": [
    { name: "Angular.JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angularjs/angularjs-original.svg" },
    { name: "React JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
    { name: "Jquery", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jquery/jquery-original.svg" },
    { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
    { name: "Node.JS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" }
  ],
  "CMS": [
    { name: "WordPress", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-original.svg" },
    { name: "Magento", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/magento/magento-original.svg" },
    { name: "Shopify", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/shopify/shopify-original.svg" }
  ],
  "Mobile": [
    { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg" },
    { name: "React Native", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    { name: "Apple", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apple/apple-original.svg" },
    { name: "Android", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg" }
  ],
  "Database": [
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" }
  ],
  "Framework": [
    { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
    { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" },
    { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg" }
  ]
};

export default function TechnologiesSection() {
  const [activeTab, setActiveTab] = useState("Front End");
  const categories = Object.keys(techData);

  return (
    <section className="pt-8 md:pt-12 pb-16 md:pb-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#02154F] mb-4">
            Technologies we work with
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
            Websites work smarter & look impressive with the growth of technologies used in website design and development. There are many programming languages, packages as well as techniques deployed in creating amazing functionalities of applications & websites. Technology is constantly changing with the demands of website design and development.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center items-center border-b border-gray-200 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-4 text-base sm:text-lg font-bold transition-colors duration-300 relative ${
                activeTab === category
                  ? "text-[#FE344C]"
                  : "text-[#02154F] hover:text-[#FE344C]"
              }`}
            >
              {category}
              {activeTab === category && (
                <span className="absolute bottom-[-1px] left-0 w-full h-0.5 bg-[#FE344C]"></span>
              )}
            </button>
          ))}
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 justify-center min-h-[160px]">
          {techData[activeTab].map((tech, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-6 flex flex-col items-center justify-center space-y-4 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-transparent hover:border-gray-100 group"
            >
              <div className="h-16 w-16 relative flex items-center justify-center">
                <img
                  src={tech.icon}
                  alt={tech.name}
                  className="max-h-full max-w-full object-contain filter group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <span className="text-gray-700 font-medium text-sm text-center">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
