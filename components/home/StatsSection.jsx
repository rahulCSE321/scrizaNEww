"use client";

import { useEffect, useState, useRef } from "react";
import { Briefcase, Users, TrendingUp, Globe } from "lucide-react";

function Counter({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTime = null;
    let animationFrame;
    
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing out function for smoother stop
      const easeOut = 1 - Math.pow(1 - percentage, 3);
      setCount(Math.floor(easeOut * end));
      
      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function StatsSection() {
  const stats = [
    {
      id: 1,
      icon: Briefcase,
      end: 500,
      suffix: "+",
      label: "Projects Delivered",
    },
    {
      id: 2,
      icon: Users,
      end: 100,
      suffix: "+",
      label: "In-House Experts",
    },
    {
      id: 3,
      icon: TrendingUp,
      end: 200,
      suffix: "+",
      label: "Happy Clients",
    },
    {
      id: 4,
      icon: Globe,
      end: 15,
      suffix: "+",
      label: "Countries Served",
    },
  ];

  return (
    <section className="py-20 bg-[#02154F] relative overflow-hidden">
      {/* Background Subtle Gradient/Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#02154F] to-[#010b2a] opacity-90" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10 text-center text-white">
        {/* Header */}
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Trusted by Businesses Worldwide
        </h2>
        <p className="text-base md:text-lg text-gray-300 max-w-4xl mx-auto mb-16 leading-relaxed">
          Over the last 11+ years, we've helped businesses design and build websites, software platforms, and digital products across multiple industries worldwide.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="flex items-center justify-center sm:justify-start p-4 border-l-2 border-[#FE344C]"
              >
                <div className="flex items-center space-x-4 md:space-x-6 text-left">
                  {/* Icon Box */}
                  <div className="bg-white text-[#FE344C] rounded-2xl p-3 md:p-4 shadow-lg shrink-0">
                    <Icon className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2.5} />
                  </div>

                  {/* Text Content */}
                  <div>
                    <h3 className="text-3xl md:text-5xl font-black mb-1 tracking-tight">
                      <Counter end={stat.end} />{stat.suffix}
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base font-medium uppercase tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Text */}
        <p className="text-sm md:text-base text-gray-400 font-medium tracking-wide">
          From startups to enterprise companies, businesses trust Scriza to build scalable digital platforms.
        </p>
      </div>
    </section>
  );
}
