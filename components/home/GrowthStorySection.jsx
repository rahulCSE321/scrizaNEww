"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Calendar, Phone, CheckSquare } from "lucide-react";


export default function GrowthStorySection() {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      
      // Format: Thursday, 14 May 2026 at 02:14:19 pm
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
      
      const dayName = days[now.getDay()];
      const date = now.getDate();
      const monthName = months[now.getMonth()];
      const year = now.getFullYear();
      
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const seconds = now.getSeconds().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'pm' : 'am';
      
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      const formattedHours = hours.toString().padStart(2, '0');
      
      setCurrentTime(`${dayName}, ${date} ${monthName} ${year} at ${formattedHours}:${minutes}:${seconds} ${ampm}`);
    };

    updateTime(); // Initial call
    const intervalId = setInterval(updateTime, 1000); // Update every second
    
    return () => clearInterval(intervalId);
  }, []);

  return (
    <section className="py-10 md:py-14 bg-[#02154F] relative overflow-hidden">
      {/* Subtle background pattern or gradient could go here */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#02154F] to-[#010b2a] opacity-90" />
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <h3 className="text-[#FE344C] font-bold text-lg md:text-xl uppercase tracking-wider mb-3">
          Ready to start your project?
        </h3>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-6 drop-shadow-md">
          Let's Build Your Growth Story Together
        </h2>
        
        <p className="text-lg md:text-2xl text-white font-medium max-w-4xl mx-auto leading-relaxed mb-10">
          It's <span className="text-[#FFD100] font-bold tabular-nums inline-block min-w-[280px] sm:min-w-[340px] text-center">{currentTime || "loading..."}</span> – the best time to take your business online! Choose the right package and chat directly with our web experts on WhatsApp.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          {/* Choose Package Button */}
          <Link href="/pricing" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-[#FE344C] hover:bg-[#d82a3f] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 text-lg">
              <CheckSquare className="w-5 h-5" />
              <span>Choose Package</span>
            </button>
          </Link>

          {/* Schedule a Call (Desktop) */}
          <Link href="/request-callback" className="w-full sm:w-auto hidden md:block">
            <button className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 text-lg">
              <Calendar className="w-5 h-5" />
              <span>Schedule a Call</span>
            </button>
          </Link>

          {/* Chat on WhatsApp (Mobile) */}
          <a href="https://wa.me/919116011899" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto block md:hidden">
            <button className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 text-lg">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="w-6 h-6 fill-current">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
              </svg>
              <span>Chat on WhatsApp</span>
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}
