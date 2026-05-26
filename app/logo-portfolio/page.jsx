"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function LogoPortfolioPage() {
    // Mock data representing the logos seen in the reference image.
    // Note the varied background colors to match the exact visual style.
    const logos = [
        { id: 1, client: "Alpine Tree", img: "https://api.iconify.design/mdi:pine-tree.svg?color=%23000", bgColor: "bg-white" },
        { id: 2, client: "MSD Solutions", img: "https://api.iconify.design/mdi:alpha-m-box.svg?color=%2302154f", bgColor: "bg-white" },
        { id: 3, client: "Tax Pro", img: "https://api.iconify.design/mdi:chart-bar.svg?color=%233b82f6", bgColor: "bg-white" },
        { id: 4, client: "Wood Works", img: "https://api.iconify.design/mdi:wood.svg?color=%233e2723", bgColor: "bg-[#D5B895]" },
        { id: 5, client: "Culinary Chef", img: "https://api.iconify.design/mdi:chef-hat.svg?color=%23000", bgColor: "bg-white" },
        { id: 6, client: "Texas Shield", img: "https://api.iconify.design/mdi:shield-star.svg?color=%23FE344C", bgColor: "bg-white" },
        { id: 7, client: "Shutter Studio", img: "https://api.iconify.design/mdi:camera-iris.svg?color=%23fff", bgColor: "bg-[#2a2a2a]" },
        { id: 8, client: "OTH Sun", img: "https://api.iconify.design/mdi:white-balance-sunny.svg?color=%2360a5fa", bgColor: "bg-white" },
        { id: 9, client: "Plumbing Pros", img: "https://api.iconify.design/mdi:wrench.svg?color=%2302154f", bgColor: "bg-white" },
        { id: 10, client: "The Bridge", img: "https://api.iconify.design/mdi:bridge.svg?color=%23fff", bgColor: "bg-[#333333]" },
        { id: 11, client: "Water Crown", img: "https://api.iconify.design/mdi:crown.svg?color=%230284c7", bgColor: "bg-[#D0E4F5]" },
        { id: 12, client: "Vintage Goods", img: "https://api.iconify.design/mdi:brightness-5.svg?color=%23fff", bgColor: "bg-[#F2C779]" },
        { id: 13, client: "Hawk Light", img: "https://api.iconify.design/mdi:bird.svg?color=%23000", bgColor: "bg-white" },
        { id: 14, client: "Golden Crown", img: "https://api.iconify.design/mdi:crown-outline.svg?color=%23fbbf24", bgColor: "bg-[#1a1a1a]" },
        { id: 15, client: "InSpire", img: "https://api.iconify.design/mdi:leaf.svg?color=%2384cc16", bgColor: "bg-white" },
        { id: 16, client: "Color Wheel", img: "https://api.iconify.design/mdi:palette.svg?color=%23e11d48", bgColor: "bg-white" },
        { id: 17, client: "Galleria", img: "https://api.iconify.design/mdi:google-circles-extended.svg?color=%2302154f", bgColor: "bg-white" },
        { id: 18, client: "Precision Tech", img: "https://api.iconify.design/mdi:crosshairs-gps.svg?color=%23000", bgColor: "bg-white" },
    ];

    return (
        <div className="min-h-screen flex flex-col font-sans bg-white">
            <Header />

            <main className="flex-grow">
                {/* Top Header Bar */}
                <div className="bg-[#02154F] text-white py-4 text-center">
                    <h1 className="text-xl md:text-2xl font-normal tracking-wide">
                        Logo Portfolio
                    </h1>
                </div>

                {/* Top Intro Text & Buttons */}
                <div className="container mx-auto px-4 py-12 text-center max-w-3xl">
                    <h2 className="text-3xl font-serif italic text-gray-800 mb-4">
                        Logo Project Portfolio
                    </h2>
                    <p className="text-gray-600 mb-1">Do you need a custom logo for your business?</p>
                    <p className="text-gray-600 mb-6">Contact us today for a free consultation and quote.</p>

                    <div className="flex items-center justify-center gap-3">
                        <Link href="/services/logo-design">
                            <button className="bg-[#FE344C] hover:bg-[#d12437] text-white px-6 py-2 text-sm font-medium transition-colors">
                                Learn More
                            </button>
                        </Link>
                        <Link href="/contact">
                            <button className="bg-[#FE344C] hover:bg-[#d12437] text-white px-6 py-2 text-sm font-medium transition-colors">
                                Contact Us
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Logo Grid */}
                <div className="container mx-auto px-4 pb-12 max-w-6xl">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {logos.map((logo) => (
                            <div key={logo.id} className="flex flex-col border border-gray-200">
                                {/* Logo Display Area */}
                                <div className={`h-48 w-full flex items-center justify-center p-8 ${logo.bgColor}`}>
                                    {/* Using Iconify SVGs as placeholders for the actual logos */}
                                    <img
                                        src={logo.img}
                                        alt={`${logo.client} Logo`}
                                        className="w-16 h-16 object-contain opacity-80"
                                    />
                                </div>
                                {/* Dark Client Name Bar */}
                                <div className="bg-[#02154F] text-white text-center py-2.5 text-xs font-semibold tracking-wider">
                                    {logo.client}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Outro Text & Buttons */}
                <div className="container mx-auto px-4 py-12 text-center max-w-3xl">
                    <h2 className="text-3xl font-serif italic text-gray-800 mb-6">
                        Logo Project Portfolio
                    </h2>
                    <div className="flex items-center justify-center gap-3">
                        <Link href="/services/logo-design">
                            <button className="bg-[#FE344C] hover:bg-[#d12437] text-white px-6 py-2 text-sm font-medium transition-colors">
                                Learn More
                            </button>
                        </Link>
                        <Link href="/contact">
                            <button className="bg-[#FE344C] hover:bg-[#d12437] text-white px-6 py-2 text-sm font-medium transition-colors">
                                Contact Us
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Pre-Footer Red CTA Banner */}
                <div className="bg-[#FE344C] py-8 border-b-4 border-[#02154F]">
                    <div className="container mx-auto px-4 max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">
                        <h3 className="text-white text-xl md:text-2xl font-medium tracking-wide">
                            Want To Learn More About Our Website Design Packages?
                        </h3>
                        <Link href="/packages">
                            <button className="bg-[#02154F] hover:bg-gray-900 text-white px-8 py-3 text-sm font-medium whitespace-nowrap transition-colors">
                                Learn More
                            </button>
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}