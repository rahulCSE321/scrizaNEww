'use client'

import React from 'react'
import Link from 'next/link'
import { Home, PhoneCall, MessageCircle, ClipboardCheck } from 'lucide-react'

const MobileStickyNav = () => {
  return (
    <div className="fixed bottom-6 left-4 right-4 z-[99999] md:hidden bg-white/95 backdrop-blur-md rounded-3xl p-3 shadow-[0_12px_40px_rgba(0,0,0,0.15)] border border-gray-100/80 flex items-center justify-between gap-2.5">
      
      {/* Home Tab */}
      <Link href="/" className="flex-1">
        <div className="bg-white hover:bg-gray-50 active:scale-95 transition-all rounded-2xl py-2.5 px-1 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-gray-100/50 flex flex-col items-center justify-center text-center">
          <Home className="w-5.5 h-5.5 text-[#FE344C] mb-1" />
          <span className="text-[11px] font-black text-gray-700 tracking-tight leading-tight">Home</span>
        </div>
      </Link>

      {/* Call Tab */}
      <a href="tel:+918447380102" className="flex-1">
        <div className="bg-white hover:bg-gray-50 active:scale-95 transition-all rounded-2xl py-2.5 px-1 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-gray-100/50 flex flex-col items-center justify-center text-center">
          <PhoneCall className="w-5.5 h-5.5 text-[#FE344C] mb-1" />
          <span className="text-[11px] font-black text-gray-700 tracking-tight leading-tight">Call</span>
        </div>
      </a>

      {/* Chat Tab */}
      <a href="https://wa.me/918447380102" target="_blank" rel="noopener noreferrer" className="flex-1">
        <div className="bg-white hover:bg-gray-50 active:scale-95 transition-all rounded-2xl py-2.5 px-1 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-gray-100/50 flex flex-col items-center justify-center text-center">
          <MessageCircle className="w-5.5 h-5.5 text-[#25D366] mb-1" strokeWidth={2.5} />
          <span className="text-[11px] font-black text-gray-700 tracking-tight leading-tight">Chat</span>
        </div>
      </a>

      {/* Get FREE Audit Tab (Solid CTA) */}
      <Link href="/request-callback" className="flex-[1.5]">
        <div className="bg-[#FE344C] hover:bg-[#d82a3f] active:scale-95 transition-all rounded-2xl py-2.5 px-2 shadow-[0_4px_16px_rgba(254,52,76,0.3)] border border-[#FE344C]/10 flex flex-col items-center justify-center text-center text-white">
          <ClipboardCheck className="w-5.5 h-5.5 text-white mb-1" />
          <span className="text-[11px] font-black tracking-tight leading-tight uppercase">Get FREE Audit</span>
        </div>
      </Link>

    </div>
  )
}

export default MobileStickyNav
