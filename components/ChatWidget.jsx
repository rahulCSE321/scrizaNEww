"use client";

import React, { useState, useEffect } from "react";
import { Phone, X, MessageSquare, Send } from "lucide-react";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("chatbot_closed") === "true") return;

    // Show notification badge after 2 seconds
    const notifTimer = setTimeout(() => {
      setShowNotification(true);
    }, 2000);

    // Automatically open chatbot popup after 4 seconds
    const openTimer = setTimeout(() => {
      setIsOpen(true);
    }, 4000);

    return () => {
      clearTimeout(notifTimer);
      clearTimeout(openTimer);
    };
  }, []);

  const handleClose = (e) => {
    e.stopPropagation();
    setIsOpen(false);
    sessionStorage.setItem("chatbot_closed", "true");
  };

  const handleToggle = (e) => {
    e.stopPropagation();
    const newState = !isOpen;
    setIsOpen(newState);
    if (!newState) {
      setShowNotification(false);
      sessionStorage.setItem("chatbot_closed", "true");
    } else {
      sessionStorage.removeItem("chatbot_closed");
    }
  };

  const getWhatsAppLink = (text) => {
    const defaultText = text || "Hi Scriza, I would like to inquire about your services.";
    return `https://wa.me/919116011899?text=${encodeURIComponent(defaultText)}`;
  };

  return (
    <>
      {/* CSS Styles injection for animations */}
      <style jsx global>{`
        @keyframes ripple-red {
          0% {
            box-shadow: 0 0 0 0 rgba(254, 52, 76, 0.4), 0 0 0 10px rgba(254, 52, 76, 0.2);
          }
          100% {
            box-shadow: 0 0 0 15px rgba(254, 52, 76, 0), 0 0 0 30px rgba(254, 52, 76, 0);
          }
        }
        @keyframes ripple-green {
          0% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.4), 0 0 0 10px rgba(37, 211, 102, 0.2);
          }
          100% {
            box-shadow: 0 0 0 15px rgba(37, 211, 102, 0), 0 0 0 30px rgba(37, 211, 102, 0);
          }
        }
        @keyframes wiggle-periodic {
          0%, 80%, 100% {
            transform: scale(1) rotate(0deg);
          }
          83% {
            transform: scale(1.1) rotate(-15deg);
          }
          86% {
            transform: scale(1.1) rotate(15deg);
          }
          89% {
            transform: scale(1.1) rotate(-10deg);
          }
          92% {
            transform: scale(1.1) rotate(10deg);
          }
          95% {
            transform: scale(1.1) rotate(-5deg);
          }
          98% {
            transform: scale(1.1) rotate(5deg);
          }
        }
        .animate-ripple-red {
          animation: ripple-red 2s infinite;
        }
        .animate-ripple-green {
          animation: ripple-green 2s infinite;
        }
        .animate-wiggle-periodic {
          animation: wiggle-periodic 6s ease-in-out infinite;
        }
      `}</style>

      {/* LEFT SIDE: 24x7 Call Support */}
      <div className="fixed left-6 bottom-6 md:bottom-6 max-md:bottom-28 z-[9999] hidden md:block">
        <div className="relative">
          {/* Blinkable background light */}
          <div className="absolute inset-0 bg-[#FE344C] rounded-full animate-ping opacity-75"></div>
          <a
            href="tel:+918447380102"
            className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#02154F] text-white hover:bg-[#FE344C] shadow-[0_4px_24px_rgba(2,21,79,0.4)] transition-all duration-300 group hover:scale-105 active:scale-95 animate-ripple-red"
            title="Call 24/7 Support"
          >
            <Phone className="w-6 h-6 md:w-7 md:h-7 animate-bounce" />

            {/* Label appearing on hover on desktop */}
            <span className="absolute left-16 bg-[#02154F] text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-lg border border-white/10">
              24/7 Call Support
            </span>
          </a>
        </div>
      </div>

      {/* RIGHT SIDE: WhatsApp Chat Button & Chatbot Panel */}
      <div className="fixed right-6 bottom-6 md:bottom-6 max-md:bottom-28 z-[9999] hidden md:flex flex-col items-end">
        {/* Chatbot Popup panel */}
        <div
          className={`mb-4 w-[350px] bg-white rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden transition-all duration-300 transform origin-bottom-right ${isOpen ? "scale-100 opacity-100 translate-y-0" : "scale-95 opacity-0 translate-y-10 pointer-events-none"
            }`}
        >
          {/* Header styled with modern design */}
          <div className="bg-[#02154F] px-5 py-4 flex items-center justify-between text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FE344C]/25 rounded-full blur-2xl pointer-events-none"></div>

            <div className="flex items-center space-x-3 relative z-10">
              <div className="relative w-10 h-10 rounded-full bg-gradient-to-tr from-[#FE344C] to-[#C10724] flex items-center justify-center font-bold text-white shadow-md border border-white/10">
                S
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#25D366] rounded-full border-2 border-[#02154F] animate-pulse"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm tracking-wide">Scriza Support</h4>
                <p className="text-[10px] text-gray-300 font-light flex items-center gap-1">
                  <span>●</span> Online • Typically replies instantly
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="text-white/70 hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/10 relative z-10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body content (Chat Interface style) */}
          <div className="p-5 bg-gray-50/50 space-y-4 rounded-b-3xl pb-6">
            {/* Chat Bubble from Scriza */}
            <div className="flex flex-col space-y-1 items-start max-w-[85%]">
              <span className="text-[10px] text-gray-400 font-medium ml-1">Scriza Support</span>
              <div className="bg-white p-3.5 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 text-gray-800 text-sm leading-relaxed">
                <p className="font-semibold mb-1">Hi 👋, we are Scriza.</p>
                <p className="text-gray-600 font-light">We're online now — how can we help you grow your business?</p>
              </div>
            </div>

            {/* Quick action chips */}
            <div className="space-y-2 pt-2">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider ml-1">Choose an option</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={getWhatsAppLink("Hi Scriza, I would like to discuss a new project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-[#FE344C] hover:text-white text-gray-700 text-xs font-semibold py-2 px-3 rounded-full border border-gray-200 hover:border-[#FE344C] transition-all duration-300 shadow-sm"
                >
                  🚀 Discuss a Project
                </a>
                <a
                  href={getWhatsAppLink("Hi Scriza, I want to get a free quote for my business.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-[#FE344C] hover:text-white text-gray-700 text-xs font-semibold py-2 px-3 rounded-full border border-gray-200 hover:border-[#FE344C] transition-all duration-300 shadow-sm"
                >
                  💰 Get a Free Quote
                </a>
                <a
                  href={getWhatsAppLink("Hi Scriza, I have a general inquiry about your services.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-[#FE344C] hover:text-white text-gray-700 text-xs font-semibold py-2 px-3 rounded-full border border-gray-200 hover:border-[#FE344C] transition-all duration-300 shadow-sm"
                >
                  ❓ General Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Floating WhatsApp Action Button */}
        <div className="relative">
          {/* Blinkable background light */}
          <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-75"></div>
          <button
            type="button"
            onClick={handleToggle}
            className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] text-white hover:bg-[#1ebd5a] shadow-[0_4px_24px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-105 active:scale-95 animate-wiggle-periodic animate-ripple-green"
            title="Chat on WhatsApp"
          >
            {isOpen ? (
              <X className="w-6 h-6 md:w-7 md:h-7" />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 448 512"
                className="w-7 h-7 md:w-8 md:h-8 fill-current"
              >
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
              </svg>
            )}

            {/* Notification Badge */}
            {showNotification && !isOpen && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-5 w-5 bg-[#FE344C] text-[10px] font-black items-center justify-center text-white">
                  1
                </span>
              </span>
            )}
          </button>
        </div>
      </div>
    </>
  );
}