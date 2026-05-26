"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function TestimonialsPage() {
    // Replicating the detailed multi-card structural layout from screencapture-austinwebanddesign-testimonials-2026-05-26-12_19_02.jpg
    // Integrated cleanly with your brand codes: Navy Blue (#02154F) and Crimson Red (#FE344C).
    const testimonials = [
        {
            id: 1,
            quote: "The absolute best web design experience we've ever had. They understood our brand identity perfectly and delivered a high-performance system that doubled our weekly inquiries.",
            author: "Marcus Vance",
            company: "Vance Realty Group",
            projectLink: "View Live Website",
        },
        {
            id: 2,
            quote: "Professional, timely, and incredibly skilled. They restructured our enterprise e-commerce platform without a single minute of unexpected down-time. Highly recommended!",
            author: "Sarah Kapoor",
            company: "Vastra Outfits India",
            projectLink: "Read Case Study",
        },
        {
            id: 3,
            quote: "From search engine optimization architecture to custom UI patterns, their strategic approach changed how we acquire high-ticket customers completely.",
            author: "Dr. Arvind Mehta",
            company: "MedCare Hospital Networks",
            projectLink: "View Live Website",
        },
        {
            id: 4,
            quote: "They designed a completely streamlined operational flow for our tracking dashboard. Our fleet dispatching teams have seen a massive jump in processing efficiency.",
            author: "Rajesh Sekaran",
            company: "LogiTech Solutions",
            projectLink: "Read Case Study",
        },
        {
            id: 5,
            quote: "Incredible attention to conversion design details. The custom landing page funnels they structured delivered a 4x reduction in our customer acquisition cost overnight.",
            author: "Elena Rostova",
            company: "Apex Learning Systems",
            projectLink: "View Live Website",
        },
        {
            id: 6,
            quote: "Our local organic discovery presence expanded dramatically within three months of setting up their SEO architecture strategy. True absolute masters of their craft.",
            author: "Nikhil Chawla",
            company: "The Green Hub",
            projectLink: "Read Case Study",
        },
        {
            id: 7,
            quote: "The interface logic they structured is clean, reliable, and exceptionally quick. Our customer conversion metrics scaled upwards almost immediately after deployment.",
            author: "Ananya Iyer",
            company: "FinTech Digital Pay",
            projectLink: "View Live Website",
        },
        {
            id: 8,
            quote: "We're absolutely thrilled with our complete corporate rebrand. They seamlessly handled our UI designs, technical asset deployment, and multi-channel launch roadmap.",
            author: "David Miller",
            company: "Miller Corporate Advisory",
            projectLink: "Read Case Study",
        }
    ];

    return (
        <div className="min-h-screen flex flex-col font-sans bg-gray-50">
            <Header />

            <main className="flex-grow">
                {/* Top Header Bar - Replicating the exact dark structural strip in the reference image */}
                <div className="bg-[#02154F] text-white py-6 text-center shadow-md">
                    <h1 className="text-2xl md:text-3xl font-semibold tracking-wide">
                        All The Smiles
                    </h1>
                </div>

                {/* Intro Section Header */}
                <div className="container mx-auto px-4 py-14 text-center max-w-3xl">
                    <span className="text-xs uppercase tracking-widest text-gray-500 font-bold block mb-2">
                        Trusted Partnerships
                    </span>
                    <h2 className="text-4xl font-serif italic text-gray-900 mb-6">
                        Client Stories
                    </h2>
                    <div className="w-16 h-0.5 bg-[#FE344C] mx-auto"></div>
                </div>

                {/* 2-Column Structured Testimonials Grid */}
                <div className="container mx-auto px-4 pb-20 max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {testimonials.map((t) => (
                            <div
                                key={t.id}
                                className="bg-white p-8 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between min-h-[220px]"
                            >
                                {/* Review Message Text */}
                                <p className="text-gray-700 text-sm md:text-base leading-relaxed italic mb-6">
                                    "{t.quote}"
                                </p>

                                {/* Bottom Card Attributes Footer */}
                                <div className="flex items-end justify-between border-t border-gray-100 pt-4 mt-auto">
                                    <div>
                                        <h4 className="text-[#02154F] font-bold text-sm md:text-base">
                                            {t.author}
                                        </h4>
                                        <p className="text-gray-500 text-xs font-medium">
                                            {t.company}
                                        </p>
                                    </div>
                                    <div>
                                        <Link href="#" className="text-[#FE344C] text-xs font-bold uppercase tracking-wider hover:underline transition-all">
                                            {t.projectLink} →
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mid-Page Corporate Philosophy Callout - Replicating Dark Section */}
                <section className="bg-[#02154F] text-white py-16 text-center">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <h2 className="text-2xl md:text-4xl font-bold tracking-wide mb-4">
                            We Built Our Company By Providing Value
                        </h2>
                        <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto mb-8 font-light">
                            Our core corporate focus is always engineered around delivering tangible return metrics, reliable systems deployment, and transparent workflow operations.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/portfolio">
                                <button className="bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-3 px-8 text-sm uppercase tracking-wider transition-colors">
                                    Our Portfolio
                                </button>
                            </Link>
                            <Link href="/contact">
                                <button className="bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-3 px-8 text-sm uppercase tracking-wider transition-colors">
                                    Contact Us
                                </button>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Pre-Footer Action Banner - Replicating Red Layout Bar */}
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