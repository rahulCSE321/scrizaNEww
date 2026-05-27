'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Breadcrumb } from '@/components/Breadcrumb'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  Menu,
  X,
  Mail,
  Phone,
  ChevronDown,
  Sparkles,
  Zap,
  ArrowRight,
  Home,
  Globe
} from 'lucide-react'

export default function ModernHeader({ currentPage = "home" }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])


  const getNavLinkClass = (page) => {
    const baseClass = "relative text-gray-700 hover:text-[#02154F] transition-all duration-300 font-medium group"
    const activeClass = "text-[#02154F]"

    return currentPage === page ? `${baseClass} ${activeClass}` : baseClass
  }

  const handleDropdownHover = (dropdown) => {
    setActiveDropdown(dropdown)
  }

  const handleDropdownLeave = () => {
    setActiveDropdown(null)
  }

  const handleMobileLinkClick = () => {
    setIsMenuOpen(false)
    setActiveDropdown(null)
  }


  function formatSegmentTitle(segment) {
    if (!segment) return ''
    return segment
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .replace(/\bUi Ux\b/i, 'UI/UX')
      .replace(/\bAi\b/g, 'AI')
  }

  const coreServiceSlugs = new Set([
    'custom-software-development',
    'website-design-service',
    'software-development-service',
    'application-development-service',
    'digital-marketing-service',
  ])

  const standaloneSlugs = new Set([
    'about',
    'contact',
  ])

  const labelOverrides = {
    about: 'About Us',
    contact: 'Contact Us',
    'website-design-service': 'Website Design',
    'software-development-service': 'Software Development',
    'application-development-service': 'Application Development',
    'digital-marketing-service': 'Digital Marketing',
    'custom-software-development': 'Custom Software Development',
  }

  function getDisplayLabel(slug) {
    if (!slug) return ''
    if (labelOverrides[slug]) return labelOverrides[slug]
    return formatSegmentTitle(slug)
  }

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#02154F] text-white py-2 text-xs sm:text-sm hidden sm:block">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3 sm:space-x-6">
              <div className="flex items-center space-x-1 sm:space-x-2">
                <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="truncate">sales@scriza.in</span>
              </div>
              <div className="flex items-center space-x-1 sm:space-x-2">
                <Phone className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="truncate">+91 911 6011 899</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-500 ${isScrolled
        ? 'bg-white/80 backdrop-blur-2xl shadow-xl border-b border-[#02154F]/10'
        : 'bg-white/90 backdrop-blur-xl shadow-sm border-b border-gray-100'
        }`}>
        <div className="container mx-auto px-4 relative">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-4 group">
              <div className="relative">
                <img
                  src="/scrizaNewLogo.png"
                  alt="Scriza Logo"
                  className="relative h-12 sm:h-12 md:h-12 lg:h-10 w-auto transition-all duration-500 group-hover:scale-110 drop-shadow-sm group-hover:drop-shadow-md cursor-pointer"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <NavLink href="/" page="home" currentPage={currentPage}>
                Home
              </NavLink>

              <NavLink href="/about" page="about" currentPage={currentPage}>
                About Us
              </NavLink>

              {/* Services Dropdown */}
              <div
                className="group"
                onMouseEnter={() => handleDropdownHover('services')}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="flex items-center space-x-1 text-gray-700 hover:text-[#02154F] transition-all duration-300 font-medium group relative">
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === 'services' ? 'rotate-180' : ''
                    }`} />
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#02154F] via-[#C10724] to-[#FE344C] transition-all duration-300 group-hover:w-full"></div>
                </button>

                {/* Dropdown Menu */}
                <div className={`absolute top-full left-4 right-4 transition-all duration-500 ${activeDropdown === 'services'
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible translate-y-4'
                  }`}>
                  <div className="bg-white border border-gray-100 rounded-lg shadow-2xl overflow-hidden">
                    <div className="grid grid-cols-3 gap-6 p-6 pb-4">
                      {/* Col 1 */}
                      <div className="space-y-4">
                        <ServiceCategory title="Design And Creative">
                          <ServiceLink href="/web-design">Web Design</ServiceLink>
                          <ServiceLink href="/logo-design">Logo Design</ServiceLink>
                          <ServiceLink href="/ui-ux-design">UI/UX Design</ServiceLink>
                          <ServiceLink href="/video-production">Video Production</ServiceLink>
                          <ServiceLink href="/social-media-creatives">Social Media Creatives</ServiceLink>
                          <ServiceLink href="/motion-graphics">Motion Graphics</ServiceLink>
                        </ServiceCategory>

                        <ServiceCategory title="AI Services">
                          <ServiceLink href="/ai-automation-services">AI Automation Services</ServiceLink>
                          <ServiceLink href="/ai-transformation-services">AI transformation Services</ServiceLink>
                          <ServiceLink href="/agentic-ai-services">Agentic AI Services</ServiceLink>
                          <ServiceLink href="/ai-ivr-development">AI IVR Services</ServiceLink>
                        </ServiceCategory>
                      </div>

                      {/* Col 2 */}
                      <div className="space-y-4">
                        <ServiceCategory title="Marketing & Growth">
                          <ServiceLink href="/digital-marketing">Digital Marketing</ServiceLink>
                          <ServiceLink href="/lead-generation">Lead Generation</ServiceLink>
                          <ServiceLink href="/social-media-marketing">Social Media Marketing (SMM)</ServiceLink>

                          <ServiceLink href="/seo">Search Engine Optimisation (SEO)</ServiceLink>
                          <ServiceLink href="/aeo">Answer Engine Optimisation (AEO)</ServiceLink>
                          <ServiceLink href="/geo">Generative Engine Optimisation (GEO)</ServiceLink>
                          <ServiceLink href="/sem">Search Engine Marketing (SEM)</ServiceLink>
                          <ServiceLink href="/cro-specialist">Conversion Rate Optimisation Specialist (CRO)</ServiceLink>
                          <ServiceLink href="/performance-marketing">Performance Marketing</ServiceLink>

                          <ServiceLink href="/influencer-marketing">Influencer Marketing</ServiceLink>
                          <ServiceLink href="/branding-network">Branding Network</ServiceLink>
                          <ServiceLink href="/content-marketing">Content Marketing</ServiceLink>
                          <ServiceLink href="/orm">Online Reputation Management</ServiceLink>
                        </ServiceCategory>
                      </div>

                      {/* Col 3 */}
                      <div className="space-y-4">
                        <ServiceCategory title="Custom Software Development">
                          <ServiceLink href="/mobile-app-development">Mobile App Development</ServiceLink>
                          <ServiceLink href="/saas-development">SaaS Development</ServiceLink>
                          <ServiceLink href="/hotel-management-software">Hotel Management Software</ServiceLink>
                          <ServiceLink href="/crm-software">CRM Software</ServiceLink>
                          <ServiceLink href="/school-management-software">School Management Software</ServiceLink>
                          <ServiceLink href="/hrms-software">HRMS Management Software</ServiceLink>
                          <ServiceLink href="/lms-software">Learning Management System</ServiceLink>
                          <ServiceLink href="/ecommerce-development">E-Commerce Website</ServiceLink>
                          <ServiceLink href="/stock-management-software">Stock Management Software</ServiceLink>
                          <ServiceLink href="/hospital-management-software">Hospital Management Software (HMS)</ServiceLink>
                          <ServiceLink href="/clinic-management-software">Clinic Management Software</ServiceLink>
                          <ServiceLink href="/medical-crm">Medical CRM</ServiceLink>
                          <ServiceLink href="/healthcare-erp">HealthCare ERP</ServiceLink>
                          <ServiceLink href="/lab-management-system">Lab Management System (LMS/LIS)</ServiceLink>
                        </ServiceCategory>
                      </div>
                    </div>

                    {/* Bottom Banner */}
                    <div className="bg-[#03081e] border-t border-white/5 text-white p-6 flex flex-col md:flex-row items-center justify-between mt-4 relative overflow-hidden rounded-b-lg shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                      {/* Premium Mesh Background Lights */}
                      <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#FE344C]/10 rounded-full blur-[60px] pointer-events-none animate-pulse"></div>
                      <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-[#02154F]/30 rounded-full blur-[60px] pointer-events-none animate-pulse"></div>

                      {/* Shiny bar animation */}
                      <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[45deg] animate-shine"></div>

                      <div className="relative z-10 flex items-center space-x-3 mb-4 md:mb-0">
                        <div className="flex items-center justify-center bg-white/5 p-2 rounded-lg border border-white/10 backdrop-blur-sm">
                          <Sparkles className="w-6 h-6 text-[#FFDF00] animate-pulse" />
                        </div>
                        <div>
                          <h3 className="text-xl md:text-2xl font-extrabold tracking-wider bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                            FREE ESTIMATE & CONSULTATION
                          </h3>
                          <p className="text-[11px] text-gray-400 tracking-[0.15em] font-medium uppercase mt-0.5">Start your digital transformation journey today</p>
                        </div>
                      </div>

                      <a href="tel:+919116011899" className="flex items-center space-x-4 relative z-10 bg-[#060B1E] px-6 py-3 rounded-full border animate-border-blink hover:bg-white/5 transition-all duration-500 backdrop-blur-md group/btn cursor-pointer">
                        <div className="relative flex items-center justify-center bg-[#FE344C] text-white p-2.5 rounded-full shadow-[0_0_15px_rgba(254,52,76,0.4)] group-hover/btn:scale-110 transition-transform duration-300">
                          <Phone className="w-5 h-5 text-white rotate-12" />
                        </div>
                        <div className="flex flex-col">
                          <div className="flex items-center space-x-2 mb-0.5">
                            <span className="relative flex h-2.5 w-2.5">
                              <span className="animate-ping-fast absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                            </span>
                            <span className="text-[10px] font-bold tracking-[0.2em] text-[#FE344C] uppercase text-left group-hover/btn:text-red-400 transition-colors">Lets Talk</span>
                          </div>
                          <span className="text-xl md:text-2xl font-extrabold animate-blink-text tracking-widest">+91 911 6011 899</span>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Expertise Dropdown */}
              <div
                className="group"
                onMouseEnter={() => handleDropdownHover('expertise')}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="flex items-center space-x-1 text-gray-700 hover:text-[#02154F] transition-all duration-300 font-medium group relative">
                  <span>Expertise</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === 'expertise' ? 'rotate-180' : ''
                    }`} />
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#02154F] via-[#C10724] to-[#FE344C] transition-all duration-300 group-hover:w-full"></div>
                </button>

                {/* Dropdown Menu */}
                <div className={`absolute top-full left-4 right-4 transition-all duration-500 ${activeDropdown === 'expertise'
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible translate-y-4'
                  }`}>
                  <div className="bg-white border border-gray-100 rounded-lg shadow-2xl overflow-hidden">
                    <div className="grid grid-cols-3 gap-6 p-6">
                      {/* Col 1: Industries (1-8) */}
                      <div className="space-y-4">
                        <ServiceCategory title="Industries">
                          <ExpertiseLink href="/retail">Retail</ExpertiseLink>
                          <ExpertiseLink href="/manufacturing">Manufacturing</ExpertiseLink>
                          <ExpertiseLink href="/restaurant">Restaurant</ExpertiseLink>
                          <ExpertiseLink href="/healthcare">Healthcare</ExpertiseLink>
                          <ExpertiseLink href="/legal">Legal</ExpertiseLink>
                          <ExpertiseLink href="/automotive">Automotive</ExpertiseLink>
                          <ExpertiseLink href="/real-estate">Real Estate</ExpertiseLink>
                          <ExpertiseLink href="/tour-and-travel">Tour & Travel</ExpertiseLink>
                        </ServiceCategory>
                      </div>

                      {/* Col 2: Industries (9-16) */}
                      <div className="space-y-4">
                        <ServiceCategory title="&nbsp;">
                          <ExpertiseLink href="/hospitality">Hospitality</ExpertiseLink>
                          <ExpertiseLink href="/entertainment">Entertainment</ExpertiseLink>
                          <ExpertiseLink href="/sports">Sports</ExpertiseLink>
                          <ExpertiseLink href="/fashion">Fashion</ExpertiseLink>
                          <ExpertiseLink href="/SaaS">SaaS</ExpertiseLink>
                          <ExpertiseLink href="/cybersecurity">Cybersecurity</ExpertiseLink>
                          <ExpertiseLink href="/finance">Finance</ExpertiseLink>
                          <ExpertiseLink href="/ecommerce">E-commerce</ExpertiseLink>
                        </ServiceCategory>
                      </div>

                      {/* Col 3: Locations */}
                      <div className="space-y-4">
                        <ServiceCategory title="Growth Solutions">
                          <ExpertiseLink href="/locations/austin">SEO Services</ExpertiseLink>
                          <ExpertiseLink href="/locations/dallas">Website Development</ExpertiseLink>
                          <ExpertiseLink href="/locations/houston">Social Media Marketing</ExpertiseLink>
                          <ExpertiseLink href="/locations/san-antonio">Google Ads Management</ExpertiseLink>
                          <ExpertiseLink href="/locations/miami">Lead Generation</ExpertiseLink>
                          <ExpertiseLink href="/locations/tampa">eCommerce Store</ExpertiseLink>
                        </ServiceCategory>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Portfolio Dropdown */}
              <div
                className="relative group"
                onMouseEnter={() => handleDropdownHover('portfolio')}
                onMouseLeave={handleDropdownLeave}
              >
                <button className="flex items-center space-x-1 text-gray-700 hover:text-[#02154F] transition-all duration-300 font-medium group">
                  <span>Portfolio</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === 'portfolio' ? 'rotate-180' : ''
                    }`} />
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#02154F] via-[#C10724] to-[#FE344C] transition-all duration-300 group-hover:w-full"></div>
                </button>

                {/* Dropdown Menu */}
                <div className={`absolute top-full left-1/2 transform -translate-x-1/2 w-[250px] transition-all duration-500 ${activeDropdown === 'portfolio'
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible translate-y-4'
                  }`}>
                  <div className="bg-white border border-gray-100 rounded-lg shadow-2xl overflow-hidden p-6">
                    <ul className="space-y-4 list-none">
                      <ExpertiseLink href="/website-portfolio">Website portfolio</ExpertiseLink>
                      <ExpertiseLink href="/logo-portfolio">Logo portfolio</ExpertiseLink>
                      {/* <ExpertiseLink href="/our-works">Our Works</ExpertiseLink> */}
                      <ExpertiseLink href="/case-studies">Case Studies</ExpertiseLink>
                      <ExpertiseLink href="/testimonials">Testimonials</ExpertiseLink>
                    </ul>
                  </div>
                </div>
              </div>

              <NavLink href="/contact" page="contact" currentPage={currentPage}>
                Contact Us
              </NavLink>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-3">
              <Link href="/request-callback">
                <Button
                  className="bg-[#02154F] text-white hover:bg-[#02154F]/90 hover:shadow-2xl hover:scale-105 transition-all duration-500 relative overflow-hidden group border-none"
                  type="button"
                >
                  <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[45deg] animate-shine"></div>
                  <div className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                  <span className="relative flex items-center space-x-2 z-10">
                    <span className="font-bold tracking-wide"> Request Callback</span>
                    <Sparkles className="h-4 w-4 animate-pulse" />
                  </span>
                </Button>
              </Link>

              <Link href="/pricing">
                <Button
                  className="animate-blink-bg text-white hover:shadow-2xl hover:scale-105 transition-all duration-500 relative overflow-hidden group border-none"
                  type="button"
                >
                  <div className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                  <span className="relative flex items-center space-x-2 z-10">
                    <span className="font-bold tracking-wide"> Choose Package</span>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-r from-[#02154F]/10 via-[#C10724]/10 to-[#FE344C]/10 hover:shadow-inner transition-all duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
            >
              <div className="relative">
                {isMenuOpen ? (
                  <X className="h-6 w-6 text-[#02154F] rotate-90 transition-transform duration-300" />
                ) : (
                  <Menu className="h-6 w-6 text-[#02154F] transition-transform duration-300" />
                )}
              </div>
            </button>
          </div>

          {/* Enhanced Mobile Menu */}
          <div className={`lg:hidden transition-all duration-500 ${isMenuOpen
            ? 'max-h-[calc(100vh-5rem)] opacity-100 visible overflow-y-auto'
            : 'max-h-0 opacity-0 invisible overflow-hidden'
            }`}>
            <div className="py-6 border-t border-gray-200/50 bg-gradient-to-b from-transparent to-gray-50/50">
              <nav className="flex flex-col space-y-4">
                <MobileNavLink href="/" page="home" currentPage={currentPage}>
                  Home
                </MobileNavLink>
                <MobileNavLink href="/about" page="about" currentPage={currentPage}>
                  About Us
                </MobileNavLink>

                {/* Mobile Services Dropdown */}
                <div className="w-full">
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === 'services' ? null : 'services')}
                    className="flex items-center justify-between w-full text-gray-700 hover:text-[#02154F] transition-colors py-3 px-4 rounded-lg font-medium text-left"
                    type="button"
                  >
                    <span>Services</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === 'services' ? 'rotate-180' : ''
                      }`} />
                  </button>

                  {/* Mobile Services Content */}
                  <div className={`overflow-hidden transition-all duration-300 ${activeDropdown === 'services' ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                    <div className="pl-4 pr-4 pb-4 space-y-6 mt-2">
                      <div className="space-y-4">
                        <ServiceCategory title="Design And Creative">
                          <ServiceLink href="/web-design" onClick={handleMobileLinkClick}>Web Design</ServiceLink>
                          <ServiceLink href="/logo-design" onClick={handleMobileLinkClick}>Logo Design</ServiceLink>
                          <ServiceLink href="/ui-ux-design" onClick={handleMobileLinkClick}>UI/UX Design</ServiceLink>
                          <ServiceLink href="/video-production" onClick={handleMobileLinkClick}>Video Production</ServiceLink>
                          <ServiceLink href="/social-media-creatives" onClick={handleMobileLinkClick}>Social Media Creatives</ServiceLink>
                          <ServiceLink href="/motion-graphics" onClick={handleMobileLinkClick}>Motion Graphics</ServiceLink>
                        </ServiceCategory>

                        <ServiceCategory title="AI Services">
                          <ServiceLink href="/ai-automation-services" onClick={handleMobileLinkClick}>AI Automation Services</ServiceLink>
                          <ServiceLink href="/ai-transformation-services" onClick={handleMobileLinkClick}>AI transformation Services</ServiceLink>
                          <ServiceLink href="/agentic-ai-services" onClick={handleMobileLinkClick}>Agentic AI Services</ServiceLink>
                          <ServiceLink href="/ai-ivr-development" onClick={handleMobileLinkClick}>AI IVR Services</ServiceLink>
                        </ServiceCategory>

                        <ServiceCategory title="Marketing & Growth">
                          <ServiceLink href="/digital-marketing" onClick={handleMobileLinkClick}>Digital Marketing</ServiceLink>
                          <ServiceLink href="/lead-generation" onClick={handleMobileLinkClick}>Lead Generation</ServiceLink>
                          <ServiceLink href="/social-media-marketing" onClick={handleMobileLinkClick}>Social Media Marketing (SMM)</ServiceLink>
                          <ServiceLink href="/seo" onClick={handleMobileLinkClick}>Search Engine Optimisation (SEO)</ServiceLink>
                          <ServiceLink href="/aeo" onClick={handleMobileLinkClick}>Answer Engine Optimisation (AEO)</ServiceLink>
                          <ServiceLink href="/geo" onClick={handleMobileLinkClick}>Generative Engine Optimisation (GEO)</ServiceLink>
                          <ServiceLink href="/sem" onClick={handleMobileLinkClick}>Search Engine Marketing (SEM)</ServiceLink>
                          <ServiceLink href="/cro-specialist" onClick={handleMobileLinkClick}>Conversion Rate Optimisation Specialist (CRO)</ServiceLink>
                          <ServiceLink href="/performance-marketing" onClick={handleMobileLinkClick}>Performance Marketing</ServiceLink>
                          <ServiceLink href="/influencer-marketing" onClick={handleMobileLinkClick}>Influencer Marketing</ServiceLink>
                          <ServiceLink href="/branding-network" onClick={handleMobileLinkClick}>Branding Network</ServiceLink>
                          <ServiceLink href="/content-marketing" onClick={handleMobileLinkClick}>Content Marketing</ServiceLink>
                          <ServiceLink href="/orm" onClick={handleMobileLinkClick}>Online Reputation Management</ServiceLink>
                        </ServiceCategory>

                        <ServiceCategory title="Custom Software Development">
                          <ServiceLink href="/mobile-app-development" onClick={handleMobileLinkClick}>Mobile App Development</ServiceLink>
                          <ServiceLink href="/saas-development" onClick={handleMobileLinkClick}>SaaS Development</ServiceLink>
                          <ServiceLink href="/hotel-management-software" onClick={handleMobileLinkClick}>Hotel Management Software</ServiceLink>
                          <ServiceLink href="/crm-software" onClick={handleMobileLinkClick}>CRM Software</ServiceLink>
                          <ServiceLink href="/school-management-software" onClick={handleMobileLinkClick}>School Management Software</ServiceLink>
                          <ServiceLink href="/hrms-software" onClick={handleMobileLinkClick}>HRMS Management Software</ServiceLink>
                          <ServiceLink href="/lms-software" onClick={handleMobileLinkClick}>Learning Management System</ServiceLink>
                          <ServiceLink href="/ecommerce-development" onClick={handleMobileLinkClick}>E-Commerce Website</ServiceLink>
                          <ServiceLink href="/stock-management-software" onClick={handleMobileLinkClick}>Stock Management Software</ServiceLink>
                          <ServiceLink href="/hospital-management-software" onClick={handleMobileLinkClick}>Hospital Management Software (HMS)</ServiceLink>
                          <ServiceLink href="/clinic-management-software" onClick={handleMobileLinkClick}>Clinic Management Software</ServiceLink>
                          <ServiceLink href="/medical-crm" onClick={handleMobileLinkClick}>Medical CRM</ServiceLink>
                          <ServiceLink href="/healthcare-erp" onClick={handleMobileLinkClick}>HealthCare ERP</ServiceLink>
                          <ServiceLink href="/lab-management-system" onClick={handleMobileLinkClick}>Lab Management System (LMS/LIS)</ServiceLink>
                        </ServiceCategory>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile Expertise Dropdown */}
                <div className="w-full">
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === 'expertise' ? null : 'expertise')}
                    className="flex items-center justify-between w-full text-gray-700 hover:text-[#02154F] transition-colors py-3 px-4 rounded-lg font-medium text-left"
                    type="button"
                  >
                    <span>Expertise</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === 'expertise' ? 'rotate-180' : ''
                      }`} />
                  </button>

                  {/* Mobile Expertise Content */}
                  <div className={`overflow-hidden transition-all duration-300 ${activeDropdown === 'expertise' ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                    <div className="pl-4 pr-4 pb-4 space-y-6 mt-2">
                      <div className="space-y-4">
                        <ServiceCategory title="Industries">
                          <ExpertiseLink href="/retail" onClick={handleMobileLinkClick}>Retail</ExpertiseLink>
                          <ExpertiseLink href="/manufacturing" onClick={handleMobileLinkClick}>Manufacturing</ExpertiseLink>
                          <ExpertiseLink href="/restaurant" onClick={handleMobileLinkClick}>Restaurant</ExpertiseLink>
                          <ExpertiseLink href="/healthcare" onClick={handleMobileLinkClick}>Healthcare</ExpertiseLink>
                          <ExpertiseLink href="/legal" onClick={handleMobileLinkClick}>Legal</ExpertiseLink>
                          <ExpertiseLink href="/automotive" onClick={handleMobileLinkClick}>Automotive</ExpertiseLink>
                          <ExpertiseLink href="/real-estate" onClick={handleMobileLinkClick}>Real Estate</ExpertiseLink>
                          <ExpertiseLink href="/tour-and-travel" onClick={handleMobileLinkClick}>Tour & Travel</ExpertiseLink>
                          <ExpertiseLink href="/hospitality" onClick={handleMobileLinkClick}>Hospitality</ExpertiseLink>
                          <ExpertiseLink href="/entertainment" onClick={handleMobileLinkClick}>Entertainment</ExpertiseLink>
                          <ExpertiseLink href="/sports" onClick={handleMobileLinkClick}>Sports</ExpertiseLink>
                          <ExpertiseLink href="/fashion" onClick={handleMobileLinkClick}>Fashion</ExpertiseLink>
                          <ExpertiseLink href="/SaaS" onClick={handleMobileLinkClick}>SaaS</ExpertiseLink>
                          <ExpertiseLink href="/cybersecurity" onClick={handleMobileLinkClick}>Cybersecurity</ExpertiseLink>
                          <ExpertiseLink href="/finance" onClick={handleMobileLinkClick}>Finance</ExpertiseLink>
                          <ExpertiseLink href="/ecommerce" onClick={handleMobileLinkClick}>E-commerce</ExpertiseLink>
                        </ServiceCategory>

                        <ServiceCategory title="Growth Solutions">
                          <ExpertiseLink href="/locations/austin" onClick={handleMobileLinkClick}>SEO Services</ExpertiseLink>
                          <ExpertiseLink href="/locations/dallas" onClick={handleMobileLinkClick}>Website Development</ExpertiseLink>
                          <ExpertiseLink href="/locations/houston" onClick={handleMobileLinkClick}>Social Media Marketing</ExpertiseLink>
                          <ExpertiseLink href="/locations/san-antonio" onClick={handleMobileLinkClick}>Google Ads Management</ExpertiseLink>
                          <ExpertiseLink href="/locations/miami" onClick={handleMobileLinkClick}>Lead Generation</ExpertiseLink>
                          <ExpertiseLink href="/locations/tampa" onClick={handleMobileLinkClick}>eCommerce Store</ExpertiseLink>
                        </ServiceCategory>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile Portfolio Dropdown */}
                <div className="w-full">
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === 'portfolio' ? null : 'portfolio')}
                    className="flex items-center justify-between w-full text-gray-700 hover:text-[#02154F] transition-colors py-3 px-4 rounded-lg font-medium text-left"
                    type="button"
                  >
                    <span>Portfolio</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeDropdown === 'portfolio' ? 'rotate-180' : ''
                      }`} />
                  </button>

                  {/* Mobile Portfolio Content */}
                  <div className={`overflow-hidden transition-all duration-300 ${activeDropdown === 'portfolio' ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                    <div className="pl-4 pr-4 pb-4 space-y-4 mt-2">
                      <ul className="space-y-3 list-none">
                        <ExpertiseLink href="/website-portfolio" onClick={handleMobileLinkClick}>Website portfolio</ExpertiseLink>
                        <ExpertiseLink href="/logo-portfolio" onClick={handleMobileLinkClick}>Logo portfolio</ExpertiseLink>
                        {/* <ExpertiseLink href="/our-works" onClick={handleMobileLinkClick}>Our Works</ExpertiseLink> */}
                        <ExpertiseLink href="/case-studies" onClick={handleMobileLinkClick}>Case Studies</ExpertiseLink>
                        <ExpertiseLink href="/testimonials" onClick={handleMobileLinkClick}>Testimonials</ExpertiseLink>
                      </ul>
                    </div>
                  </div>
                </div>

                <MobileNavLink href="/contact" page="contact" currentPage={currentPage}>
                  Contact Us
                </MobileNavLink>

                <div className="pt-6 border-t border-gray-200/50">
                  <Link href="/request-callback" onClick={() => setIsMenuOpen(false)} className="block w-full">
                    <Button
                      className="w-full bg-[#02154F] text-white hover:bg-[#02154F]/90 hover:shadow-lg transition-all duration-500 font-bold"
                      type="button"
                    >
                      <span className="flex items-center justify-center space-x-2">
                        <span>Get Free Demo</span>
                        <Sparkles className="h-4 w-4" />
                      </span>
                    </Button>
                  </Link>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Global Breadcrumb Bar (hidden on home) */}
      {pathname !== '/' && (() => {
        const segments = pathname.split('/').filter(Boolean)
        const isBlog = segments[0] === 'blogs'

        let items = [
          {
            label: 'Home',
            href: '/',
            icon: <Home className="h-4 w-4" style={{ color: '#02154F' }} />
          }
        ]

        // ✅ BLOGS: show exact deeper path
        if (isBlog) {
          let accumulatedPath = ''

          const blogCrumbs = segments.map((segment, index) => {
            accumulatedPath += `/${segment}`

            return {
              label: getDisplayLabel(segment),
              href: index < segments.length - 1 ? accumulatedPath : undefined
            }
          })

          items = [...items, ...blogCrumbs]
        }
        // ✅ CASE STUDIES
        else if (segments[0] === 'case-studies') {
          items = [
            ...items,
            {
              label: 'Case Studies',
              href: segments.length > 1 ? '/case-studies' : undefined
            }
          ]
        }
        // ✅ NON-BLOGS: keep your existing logic
        else {
          const last = segments[segments.length - 1]

          const middleCrumb = coreServiceSlugs.has(last)
            ? { label: 'Core Services' }
            : standaloneSlugs.has(last)
              ? null
              : { label: 'Services' }

          items = [
            ...items,
            ...(middleCrumb ? [middleCrumb] : []),
            { label: getDisplayLabel(last) }
          ]
        }

        return (
          <div className="bg-gray-50 border-b border-gray-200">
            <div className="container mx-auto px-4 py-3">
              <Breadcrumb items={items} />
            </div>
          </div>
        )
      })()}

    </>
  )
}

// Enhanced Nav Link Component
function NavLink({ href, children }) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link
      href={href}
      className={`relative text-gray-700 hover:text-[#02154F] transition-all duration-300 font-medium group ${isActive ? 'text-[#02154F] font-semibold' : ''
        }`}
    >
      <span className="relative z-10">{children}</span>
      <div className={`absolute bottom-0 left-0 h-0.5 bg-[#02154F] transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'
        }`}></div>
    </Link>
  )
}

// Mobile Nav Link Component
function MobileNavLink({ href, children, onClick }) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`relative py-3 px-4 rounded-lg transition-all duration-300 font-medium ${isActive
        ? 'text-[#02154F] font-semibold bg-[#02154F]/5'
        : 'text-gray-700 hover:text-[#02154F] hover:bg-gray-50'
        }`}
    >
      {children}
      {isActive && (
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-[#02154F] rounded-r"></div>
      )}
    </Link>
  )
}

// Dropdown Section Component
function ServiceCategory({ title, children }) {
  return (
    <div className="mb-4 last:mb-0">
      <h3 className="font-bold text-gray-900 text-[15px] mb-2 pb-1.5 border-b border-gray-100 uppercase tracking-wide">
        {title}
      </h3>
      <ul className="space-y-1.5 list-none">
        {children}
      </ul>
    </div>
  )
}

// Dropdown Link Component
function ServiceLink({ href, children, onClick }) {
  return (
    <li>
      <Link
        href={href}
        onClick={onClick}
        className="text-gray-700 hover:text-[#02154F] text-sm font-medium transition-all duration-300 flex items-start group py-0.5"
      >
        <svg className="w-4 h-4 text-[#EB5A3B] flex-shrink-0 mr-2 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
        </svg>
        <span>{children}</span>
      </Link>
    </li>
  )
}

// Expertise Link Component
function ExpertiseLink({ href, children, onClick }) {
  return (
    <li>
      <Link
        href={href}
        onClick={onClick}
        className="text-gray-700 hover:text-[#02154F] text-sm font-medium transition-all duration-300 block py-0.5"
      >
        {children}
      </Link>
    </li>
  )
}
