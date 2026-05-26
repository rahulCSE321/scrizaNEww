"use client"

import Image from 'next/image'

export default function Certification() {
  return (
    <section className="py-8 md:py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#02154F] mb-4 leading-tight">
            Our <span className="text-[#FE344C]">Certifications</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4 font-light">
            Trusted and certified to deliver quality software solutions with industry-standard compliance.
          </p>
          <div className="mt-8 h-1 w-32 bg-gradient-to-r from-[#02154F] via-[#C10724] to-[#FE344C] mx-auto rounded-full" />
        </div>

        <div className="flex justify-center">
          <div className="bg-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 md:p-8 w-full">
            <div className="relative w-full h-auto">
              <Image
                src="/certification.png"
                alt="Scriza Certification - ISO Certified Company"
                width={1200}
                height={1200}
                className="w-full h-auto object-contain rounded-lg"
                priority
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-6 md:mt-8">
          <p className="text-xs md:text-sm text-gray-500 italic px-4">
            Certified for quality management and information security standards
          </p>
        </div>
      </div>
    </section>
  )
}