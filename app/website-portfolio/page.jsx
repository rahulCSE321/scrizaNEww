"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function PortfolioPage() {
    // Replicating the exact alternating block structure from the reference image,
    // integrated with the brand colors: Navy Blue (#02154F) and Crimson Red (#FE344C).
    const projects = [
        {
            id: 1,
            title: "E-Commerce Ecosystem",
            description: "We designed a complete conversion-first digital storefront engineered for high speed, custom product personalization, and regional filtering.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80",
            link: "#",
        },
        {
            id: 2,
            title: "Healthcare Provider Portal",
            description: "We developed a secure, intuitive web application dashboard constructed to centralize patient metrics and automate appointment scheduling.",
            image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&auto=format&fit=crop&q=80",
            link: "#",
        },
        {
            id: 3,
            title: "Real Estate Lead Funnel",
            description: "Custom built high-converting landing pages combined with CRM integrations to deliver a seamless property browsing and lead capture experience.",
            image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&auto=format&fit=crop&q=80",
            link: "#",
        },
        {
            id: 4,
            title: "Logistics SaaS Platform",
            description: "An enterprise-grade interface designed to track fleet telematics in real-time, featuring complex data visualization and reporting tools.",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80",
            link: "#",
        },
        {
            id: 5,
            title: "Financial Tech Dashboard",
            description: "We created a clean, modern banking interface that simplifies complex financial data into easily digestible analytics and transaction flows.",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&auto=format&fit=crop&q=80",
            link: "#",
        },
        {
            id: 6,
            title: "Educational LMS App",
            description: "A complete learning management system featuring video integration, progress tracking, and interactive student-teacher communication portals.",
            image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80",
            link: "#",
        },
        {
            id: 7,
            title: "Corporate Brand Identity",
            description: "A full digital transformation for a leading corporate firm, including a responsive corporate website, optimized SEO architecture, and brand guidelines.",
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop&q=80",
            link: "#",
        },
        {
            id: 8,
            title: "Local Services Directory",
            description: "A localized search and discovery platform built with robust geolocation features, advanced filtering, and instant booking capabilities.",
            image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80",
            link: "#",
        }
    ];

    return (
        <div className="min-h-screen flex flex-col font-sans bg-white">
            <Header />

            <main className="flex-grow">
                {/* Top Header Bar - Replicating the dark strip in the image */}
                <div className="bg-[#02154F] text-white py-6 text-center shadow-md">
                    <h1 className="text-2xl md:text-3xl font-semibold tracking-wide">
                        Our Web Design & Growth Project Portfolio
                    </h1>
                </div>

                {/* Portfolio Grid Container */}
                <div className="container mx-auto px-4 py-16 max-w-[1200px] space-y-16">
                    {projects.map((project, index) => {
                        // Alternating logic: Even indexes have image on left, red box on right.
                        // Odd indexes have navy box on left, image on right.
                        const isEven = index % 2 === 0;

                        return (
                            <div key={project.id} className="flex flex-col md:flex-row shadow-sm hover:shadow-md transition-shadow duration-300">

                                {isEven ? (
                                    // LAYOUT A: Image Left, Red Box Right
                                    <>
                                        <div className="w-full md:w-[65%] h-[300px] md:h-[450px]">
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover object-top border border-gray-100"
                                            />
                                        </div>
                                        <div className="w-full md:w-[35%] bg-[#FE344C] text-white p-8 md:p-12 flex flex-col justify-center">
                                            <h2 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
                                                {project.title}
                                            </h2>
                                            <p className="text-sm md:text-base leading-relaxed mb-8 text-white/90">
                                                {project.description}
                                            </p>
                                            <div>
                                                <Link href={project.link}>
                                                    <button className="bg-white text-[#FE344C] px-6 py-3 text-sm font-bold border-2 border-white hover:bg-transparent hover:text-white transition-colors duration-300">
                                                        View Website
                                                    </button>
                                                </Link>
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    // LAYOUT B: Navy Box Left, Image Right
                                    <>
                                        {/* On mobile, text box drops below image. On desktop, it is on the left. */}
                                        <div className="w-full md:w-[35%] bg-[#02154F] text-white p-8 md:p-12 flex flex-col justify-center order-2 md:order-1">
                                            <h2 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
                                                {project.title}
                                            </h2>
                                            <p className="text-sm md:text-base leading-relaxed mb-8 text-gray-300">
                                                {project.description}
                                            </p>
                                            <div>
                                                <Link href={project.link}>
                                                    <button className="bg-white text-[#02154F] px-6 py-3 text-sm font-bold border-2 border-white hover:bg-transparent hover:text-white transition-colors duration-300">
                                                        View Website
                                                    </button>
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="w-full md:w-[65%] h-[300px] md:h-[450px] order-1 md:order-2">
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover object-top border border-gray-100"
                                            />
                                        </div>
                                    </>
                                )}

                            </div>
                        );
                    })}
                </div>
            </main>

            <Footer />
        </div>
    );
}