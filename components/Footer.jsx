"use client";

import { memo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  FileText,
  Linkedin,
  Instagram,
  Facebook
} from "lucide-react";

const CERTIFICATIONS = [
  { src: "/ISO-9001-15.png", label: "QMS220756" },
  { src: "/trust-seal.png", label: "" },
  { src: "/ddd.png", label: "ISMS220754" },
];

const SEO_LOCATIONS = [
  "Website design company in Greater noida",
  "Website designers company in noida Sector 62",
  "Website designers company in noida Sector 63",
  "Website design company in Ghaziabad",
  "Website design company in USA",
  "Website Design Company in Bangalore",
  "Website design company in UAE",
  "Website design company in Saudi Arabia",
  "Website design company in Delhi",
  "Website design company in faridabaad",
  "Website design company in Gurugram",
  "Website design company in Noida near me",
  "Website design company in Delhi near me",
  "Website design company in Lucknow",
  "Website design company near Me"
];

const SEO_GROUPS = [
  {
    title: "FRONT END",
    links: [
      "Web Design", "Responsive + Mobile Websites", "Graphic Design", "Logo Design", "Custom Web Design", "Configure email with Outlook"
    ]
  },
  {
    title: "WEB & APP DEVELOPMENT",
    links: [
      "Web Development", "PHP Development", "Ecommerce Development", "Wordpress Development", "Joomla Development", "Interspire Development", "App Development", "Software Development", "Android App Development"
    ]
  },
  {
    title: "INTEGRATED MARKETING",
    links: [
      "Digital Marketing", "SEO Consulting", "PPC Advertising", "Content Marketing", "Social Media Marketing", "Web Analytics", " Reputation Management", "Content Writing", "Online Reputation Management"
    ]
  },
  {
    title: "WEB PORTAL",
    links: [
      "News Portal", "Property Portal", "Classified Portal", "Matrimonial Portal", "On Line Chat", "Financial Portal", "Article posting", "Advertisement Portal", "Health portal"
    ]
  },
  {
    title: "SOFTWARE DEVELOPMENT",
    links: [
      "Billing Software", "Online Test", "Security Management Software", "Inventory Management Software", "OMR Solution", "CRM", "eLearning Module", "Construction Company Software", "School/College ERP Software", "School Management System ERP", "DMS Software", "HRMS", "Doctor Patient Booking", "GST Software"
    ]
  }
];

const Footer = () => {
  // Load Razorpay embed button js lazily
  useEffect(() => {
    if (document.getElementById("razorpay-embed-btn-js")) return;

    const script = document.createElement("script");
    script.id = "razorpay-embed-btn-js";
    script.src = "https://cdn.razorpay.com/static/embed_btn/bundle.js";
    script.defer = true;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <footer id="contact" className="bg-[#08080c] text-white pt-16 pb-28 md:pb-8 border-t border-gray-900">
      <div className="container mx-auto px-4 max-w-7xl">

        {/* ================= TOP BLOCK: Logo & Call to Actions ================= */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 pb-12 border-b border-gray-800/80">
          <div className="max-w-2xl">
            <Image
              src="/scrizaNewLogo.png"
              alt="Scriza Logo"
              width={160}
              height={80}
              className="mb-6 drop-shadow-sm brightness-110 filter invert grayscale brightness-200"
              priority={false}
              loading="lazy"
            />
            <p className="text-gray-400 text-base leading-relaxed">
              Transforming ideas into powerful digital solutions. Your trusted partner for innovative software development.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link href="/request-callback">
              <button className="bg-[#FE344C] hover:bg-[#d82a3f] text-white font-bold py-3.5 px-8 rounded-xl shadow-lg shadow-[#FE344C]/20 transition-all duration-300 transform hover:-translate-y-0.5">
                Start Your Project
              </button>
            </Link>
            <Link href="/case-studies">
              <button className="border border-[#FE344C] text-[#FE344C] hover:bg-[#FE344C] hover:text-white font-bold py-3.5 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5">
                View Case Studies
              </button>
            </Link>
          </div>
        </div>

        {/* ================= MIDDLE GRID: 5 COLUMNS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 py-16">

          {/* Column 1: Digital Marketing */}
          <div>
            <h4 className="text-base font-bold text-[#FE344C] tracking-wide mb-6 uppercase">
              Digital Marketing
            </h4>
            <ul className="space-y-3.5 text-sm text-gray-400 font-medium">
              <li><Link href="/digital-marketing-service" className="hover:text-[#FE344C] transition-colors">SEO Services</Link></li>
              <li><Link href="/digital-marketing-service" className="hover:text-[#FE344C] transition-colors">Social Media Marketing</Link></li>
              <li><Link href="/digital-marketing-service" className="hover:text-[#FE344C] transition-colors">Pay Per Click Services</Link></li>
              <li><Link href="#" className="hover:text-[#FE344C] transition-colors">AEO Services</Link></li>
              <li><Link href="/application-development-service" className="hover:text-[#FE344C] transition-colors">Hire detective experts</Link></li>
              <li><Link href="/request-callback" className="hover:text-[#FE344C] transition-colors">Lead Generation</Link></li>
              <li><Link href="/request-callback" className="hover:text-[#FE344C] transition-colors">Performance Marketing</Link></li>
              <li><Link href="/request-callback" className="hover:text-[#FE344C] transition-colors">CRO Expert</Link></li>
            </ul>

            {/* Social Icons Row */}
            <div className="flex items-center gap-2.5 mt-8">
              <Link href="https://www.facebook.com" className="w-8 h-8 rounded-full border border-gray-800 bg-[#0e0e13] flex items-center justify-center text-gray-400 hover:text-white hover:border-[#FE344C] transition-all">
                <Facebook className="h-4 w-4" />
              </Link>
              <Link href="https://x.com/scrizaofficial" className="w-8 h-8 rounded-full border border-gray-800 bg-[#0e0e13] flex items-center justify-center text-gray-400 hover:text-white hover:border-[#FE344C] transition-all">
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </Link>
              <Link href="https://www.linkedin.com/company/scriza/" className="w-8 h-8 rounded-full border border-gray-800 bg-[#0e0e13] flex items-center justify-center text-gray-400 hover:text-white hover:border-[#FE344C] transition-all">
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link href="https://www.instagram.com/scrizaofficial" className="w-8 h-8 rounded-full border border-gray-800 bg-[#0e0e13] flex items-center justify-center text-gray-400 hover:text-white hover:border-[#FE344C] transition-all">
                <Instagram className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Column 2: Our Packages */}
          <div>
            <h4 className="text-base font-bold text-[#FE344C] tracking-wide mb-6 uppercase">
              Our Packages
            </h4>
            <ul className="space-y-3.5 text-sm text-gray-400 font-medium">
              <li><Link href="/digital-marketing-service" className="hover:text-[#FE344C] transition-colors">SEO Service Package</Link></li>
              <li><Link href="#" className="hover:text-[#FE344C] transition-colors">Social Media Marketing Packages</Link></li>
              <li><Link href="#" className="hover:text-[#FE344C] transition-colors">PPC service Package</Link></li>
              <li><Link href="#" className="hover:text-[#FE344C] transition-colors">Static Website Package</Link></li>
              <li><Link href="/digital-marketing-service" className="hover:text-[#FE344C] transition-colors">Dynamic Website Package</Link></li>
              <li><Link href="/website-design-service" className="hover:text-[#FE344C] transition-colors">E-commerce Website Package</Link></li>
              <li><Link href="/digital-marketing-service" className="hover:text-[#FE344C] transition-colors">Logo Design Package</Link></li>
              <li><Link href="/digital-marketing-service" className="hover:text-[#FE344C] transition-colors">Mobile App Development Package</Link></li>
            </ul>
          </div>

          {/* Column 3: Website Development */}
          <div>
            <h4 className="text-base font-bold text-[#FE344C] tracking-wide mb-6 uppercase">
              Software Development
            </h4>
            <ul className="space-y-3.5 text-sm text-gray-400 font-medium">
              <li><Link href="/website-design-service" className="hover:text-[#FE344C] transition-colors">School Management Software</Link></li>
              <li><Link href="/custom-software-development" className="hover:text-[#FE344C] transition-colors">HRMS Management Software</Link></li>
              <li><Link href="/custom-software-development" className="hover:text-[#FE344C] transition-colors">Hotel Management Software</Link></li>
              <li><Link href="/custom-software-development" className="hover:text-[#FE344C] transition-colors">eCommerce Software</Link></li>
              <li><Link href="/custom-software-development" className="hover:text-[#FE344C] transition-colors">CRM Software</Link></li>
              <li><Link href="/website-design-service" className="hover:text-[#FE344C] transition-colors">Learning Management Software</Link></li>
              <li><Link href="/website-design-service" className="hover:text-[#FE344C] transition-colors">Stock Management Software</Link></li>
              <li><Link href="/website-design-service" className="hover:text-[#FE344C] transition-colors">Hospital Management Software</Link></li>
              <li><Link href="/website-design-service" className="hover:text-[#FE344C] transition-colors">Clinic Management Software</Link></li>
              <li><Link href="/website-design-service" className="hover:text-[#FE344C] transition-colors">Medical CRM</Link></li>
              <li><Link href="/website-design-service" className="hover:text-[#FE344C] transition-colors">Healthcare ERP</Link></li>
              <li><Link href="/website-design-service" className="hover:text-[#FE344C] transition-colors">Lab Management System</Link></li>
              <li><Link href="/website-design-service" className="hover:text-[#FE344C] transition-colors">SaaS Development</Link></li>



            </ul>
          </div>

          {/* Column 4: Resources */}
          <div>
            <h4 className="text-base font-bold text-[#FE344C] tracking-wide mb-6 uppercase">
              Resources
            </h4>
            <ul className="space-y-3.5 text-sm text-gray-400 font-medium mb-6">
              <li><Link href="#" className="hover:text-[#FE344C] transition-colors">Careers</Link></li>
              <li><Link href="/case-studies" className="hover:text-[#FE344C] transition-colors">Portfolio</Link></li>
              <li><Link href="#" className="hover:text-[#FE344C] transition-colors">Testimonial</Link></li>
              <li><Link href="/refund-and-cancellation-policy" className="hover:text-[#FE344C] transition-colors">Refund Policy</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#FE344C] transition-colors">Privacy Policies</Link></li>
              <li><Link href="/term-conditions" className="hover:text-[#FE344C] transition-colors">Terms & Conditions</Link></li>
            </ul>

            {/* Payment Options */}
            <div className="space-y-2 max-w-[160px]">
              {/* <a href="https://pages.razorpay.com/pl_M2E6TrtiJ1qrX5/view" target="_blank" rel="noopener noreferrer" className="w-full block">
                <div className="bg-[#FFC439] hover:bg-[#e2ad30] text-[#003087] font-black py-2 px-4 rounded-md flex items-center justify-center space-x-1 transition-colors cursor-pointer text-sm">
                  <span className="italic font-extrabold text-[#003087]">Pay</span>
                  <span className="italic font-extrabold text-[#0079C1]">Pal</span>
                </div>
              </a>
              <a href="https://pages.razorpay.com/pl_M2E6TrtiJ1qrX5/view" target="_blank" rel="noopener noreferrer" className="w-full block">
                <div className="bg-gradient-to-r from-[#1c7b54] to-[#2ca373] hover:from-[#155d3e] hover:to-[#22835b] text-white font-bold py-2 px-4 rounded-md flex items-center justify-center transition-colors cursor-pointer text-sm">
                  Make Payment
                </div>
              </a> */}
            </div>
          </div>

          {/* Column 5: Offices */}
          <div>
            <h4 className="text-base font-bold text-[#FE344C] tracking-wide mb-4 uppercase">
              India Office:
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400 font-medium mb-6">
              <li className="flex items-start gap-2">
                <MapPin className="h-4.5 w-4.5 text-[#FE344C] shrink-0 mt-0.5" />
                <span>Ground Floor, Logix Park (Supreme Work), A-4-5, A Block, Sector 16, Noida, Uttar Pradesh 201301</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#FE344C] shrink-0" />
                <span>9116011899</span>
              </li>
              {/* <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#FE344C] shrink-0" />
                <span>(+91) 8447 380 102</span>
              </li> */}
              {/* <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#FE344C] shrink-0" />
                <a href="mailto:sales@scriza.in" className="hover:text-[#FE344C] transition-colors">Email Us</a>
              </li> */}
            </ul>

            {/* <h4 className="text-base font-bold text-[#FE344C] tracking-wide mb-4 uppercase">
              US Office:
            </h4> */}
            {/* <ul className="space-y-2.5 text-sm text-gray-400 font-medium">
              <li className="flex items-start gap-2">
                <MapPin className="h-4.5 w-4.5 text-[#FE344C] shrink-0 mt-0.5" />
                <span>455 waterhaven lane, Alpharetta, GA 30004, USA</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#FE344C] shrink-0" />
                <span>+1 (218) 325-7810</span>
              </li>
            </ul> */}
          </div>

        </div>

        {/* ================= TRUST / EXTRA ROW (Certifications & docs) ================= */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 py-8 border-t border-gray-800/80">
          <div>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#02154F] via-[#C10724] to-[#FE344C] px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 hover:shadow-[0_0_20px_rgba(193,7,36,0.3)] hover:-translate-y-0.5"
            >
              Choose Package
            </Link>
          </div>
          <div className="flex items-center gap-6">
            {CERTIFICATIONS.map((cert, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="relative w-[60px] h-[60px] overflow-hidden opacity-85 hover:opacity-100 transition-opacity">
                  <Image
                    src={cert.src}
                    alt={cert.label || "Certification Badge"}
                    fill
                    sizes="60px"
                    loading="lazy"
                    className="object-contain filter invert brightness-200"
                  />
                </div>
                {cert.label && (
                  <span className="mt-1 text-[8px] font-semibold text-gray-500">
                    {cert.label}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ================= EXTRA LINKS DIVIDER (SEO Keyword Links) ================= */}
        <div className="border-t border-gray-800/80 py-8 space-y-4">

          {/* Location Links */}
          <div className="text-left text-xs md:text-[13px] leading-relaxed text-gray-400 font-medium">
            {SEO_LOCATIONS.map((loc, index) => (
              <span key={loc}>
                <Link href="#" className="hover:text-[#FE344C] transition-colors">{loc}</Link>
                {index < SEO_LOCATIONS.length - 1 && <span className="mx-2 text-gray-800">|</span>}
              </span>
            ))}
          </div>

          {/* Grouped SEO Links */}
          {SEO_GROUPS.map((group) => (
            <div key={group.title} className="text-left text-xs md:text-[13px] leading-relaxed text-gray-400 font-medium">
              <span className="font-bold text-gray-300 mr-2 uppercase">{group.title}:</span>
              {group.links.map((link, idx) => (
                <span key={link}>
                  <Link href="#" className="hover:text-[#FE344C] transition-colors">{link}</Link>
                  {idx < group.links.length - 1 && <span className="mx-2 text-gray-800">|</span>}
                </span>
              ))}
            </div>
          ))}

        </div>

        {/* ================= BOTTOM ROW: Copyright & Socials ================= */}
        <div className="border-t border-gray-800/80 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm md:text-base text-gray-400">
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <span>© 2022 - 2026 Scriza Private Limited. All Rights Reserved.</span>
            <div className="flex flex-wrap justify-center gap-3 text-xs md:text-sm">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <span className="text-gray-800">|</span>
              <Link href="/term-conditions" className="hover:text-white transition-colors">Terms</Link>
              <span className="text-gray-800">|</span>
              <Link href="/refund-and-cancellation-policy" className="hover:text-white transition-colors">Refund Policy</Link>
              <span className="text-gray-800">|</span>
              <Link href="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-400 font-semibold text-xs md:text-sm uppercase tracking-wider">Follow us on:</span>
            <div className="flex items-center gap-2">
              <Link href="https://www.linkedin.com/company/scriza/" className="w-9 h-9 rounded-lg border border-gray-800 bg-[#0e0e13] flex items-center justify-center text-gray-400 hover:text-white hover:border-[#FE344C] transition-all">
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link href="https://www.instagram.com/scrizaofficial" className="w-9 h-9 rounded-lg border border-gray-800 bg-[#0e0e13] flex items-center justify-center text-gray-400 hover:text-white hover:border-[#FE344C] transition-all">
                <Instagram className="h-4 w-4" />
              </Link>
              <Link href="https://x.com/scrizaofficial" className="w-9 h-9 rounded-lg border border-gray-800 bg-[#0e0e13] flex items-center justify-center text-gray-400 hover:text-white hover:border-[#FE344C] transition-all">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default memo(Footer);
