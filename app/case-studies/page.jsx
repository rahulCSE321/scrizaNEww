'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { HelpCircle, CheckSquare, ArrowRight, Star, ChevronDown } from 'lucide-react'
import Link from 'next/link'

const portfolioData = [
  {
    id: 1,
    category: "Custom Software Development",
    industry: "FinTech & NBFC",
    title: "Custom Insurance Commission Software | Case Study",
    description: "Built a custom software solution to automate commission tracking, improve accuracy, and bring transparency across insurance operations.",
    technologies: [".NET Core", "ASP.NET", "MSSQL Server", "REST APIs", "Cloud Hosting"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    countryCode: "IN",
    countryName: "India",
    flag: "🇮🇳"
  },
  {
    id: 2,
    category: "Custom Software Development",
    industry: "Manufacturing",
    title: "Custom ERP for Tailoring Business | Case Study",
    description: "Custom ERP software for tailoring business in India to automate inventory, order management, and operations. Improve efficiency with business automation software.",
    technologies: ["Laravel", "Vue.js", "MySQL", "AWS"],
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
    countryCode: "IN",
    countryName: "India",
    flag: "🇮🇳"
  },
  {
    id: 3,
    category: "Website Development",
    industry: "Manufacturing",
    title: "Smart Workspace Booking for Enterprises",
    description: "Built a scalable, mobile-optimized platform for seamless coworking space booking, facility management, and community engagement.",
    technologies: ["Node.JS", "Angular.JS"],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    countryCode: "IN",
    countryName: "India",
    flag: "🇮🇳"
  },
  {
    id: 4,
    category: "Website Development",
    industry: "FinTech & NBFC",
    title: "Digital Transformation for MSME Lending Platform",
    description: "Developed a scalable digital lending platform with real-time analytics and seamless integrations to streamline MSME loan processing.",
    technologies: ["Laravel", "HTML"],
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80",
    countryCode: "IN",
    countryName: "India",
    flag: "🇮🇳"
  },
  {
    id: 5,
    category: "Custom Software Development",
    industry: "HealthCare",
    title: "Fertility Care Platform for Patient Management",
    description: "Developed a secure, AI-enabled, mobile-first fertility care platform that simplifies patient journeys while ensuring empathy, transparency, and clinical precision.",
    technologies: ["React Native"],
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    countryCode: "IN",
    countryName: "India",
    flag: "🇮🇳"
  },
  {
    id: 6,
    category: "Mobile App Development",
    industry: "HealthCare",
    title: "Personalized Fitness and Nutrition Mobile Platform",
    description: "Built a mobile fitness app with personalized workouts, expert nutrition, and social features to boost engagement and healthy habits.",
    technologies: ["React Native"],
    image: "https://images.unsplash.com/photo-1526502844887-a2f0c78a0d24?w=800&q=80",
    countryCode: "IN",
    countryName: "India",
    flag: "🇮🇳"
  },
  {
    id: 7,
    category: "Custom Software Development",
    industry: "Fitness",
    title: "All-in-One Sports & Fitness Booking Platform",
    description: "A multi-role mobile app connecting users, vendors, and admins to book gyms, courts, and community games with real-time bookings, flexible subscriptions, and seamless management.",
    technologies: ["Laravel"],
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&q=80",
    countryCode: "NP",
    countryName: "Nepal",
    flag: "🇳🇵"
  },
  {
    id: 8,
    category: "Ecommerce Development",
    industry: "ECommerce",
    title: "Home & Lifestyle E-Commerce Platform",
    description: "Created a responsive e-commerce website that simplifies product discovery, streamlines operations, and boosts conversions for a growing home & lifestyle brand.",
    technologies: ["Laravel"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    countryCode: "IN",
    countryName: "India",
    flag: "🇮🇳"
  },
  {
    id: 9,
    category: "Custom Software Development",
    industry: "ECommerce",
    title: "LinkedIn Content & Lead Management Platform",
    description: "Developed a scalable web and mobile SaaS platform that streamlines LinkedIn content management, lead tracking, and post scheduling to boost productivity and team collaboration.",
    technologies: ["Laravel"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
    countryCode: "US",
    countryName: "United States",
    flag: "🇺🇸"
  },
  {
    id: 10,
    category: "CRM Development",
    industry: "ECommerce",
    title: "Custom Internal CRM & Workflow Automation Platform",
    description: "Developed a custom in-house CRM and workflow management platform that centralizes lead tracking, automates tasks, and enhances team collaboration for improved sales and service efficiency.",
    technologies: ["Laravel"],
    image: "https://images.unsplash.com/photo-1552581230-c0152862b946?w=800&q=80",
    countryCode: "IN",
    countryName: "India",
    flag: "🇮🇳"
  }
]

export default function CaseStudiesPage() {
  const [selectedCountry, setSelectedCountry] = useState('All')
  const [selectedIndustry, setSelectedIndustry] = useState('All')
  const [selectedProjectType, setSelectedProjectType] = useState('All')
  const [visibleCount, setVisibleCount] = useState(6)

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  })
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Fetch lists dynamically for filters
  const countries = ['All', ...new Set(portfolioData.map(item => item.countryName))]
  const industries = ['All', ...new Set(portfolioData.map(item => item.industry))]
  const projectTypes = ['All', ...new Set(portfolioData.map(item => item.category))]

  // Filter functionality
  const filteredCaseStudies = portfolioData.filter(item => {
    const matchCountry = selectedCountry === 'All' || item.countryName === selectedCountry
    const matchIndustry = selectedIndustry === 'All' || item.industry === selectedIndustry
    const matchProjectType = selectedProjectType === 'All' || item.category === selectedProjectType
    return matchCountry && matchIndustry && matchProjectType
  })

  // Load reCAPTCHA script lazily
  useEffect(() => {
    if (!window.grecaptcha) {
      const script = document.createElement('script')
      script.src = 'https://www.google.com/recaptcha/api.js'
      script.async = true
      script.defer = true
      script.onload = () => setRecaptchaLoaded(true)
      document.head.appendChild(script)
    } else {
      setRecaptchaLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (recaptchaLoaded && window.grecaptcha) {
      setTimeout(() => {
        try {
          const recaptchaElement = document.getElementById('casestudy-recaptcha')
          if (recaptchaElement && !recaptchaElement.hasChildNodes()) {
            window.casestudyRecaptchaWidgetId = window.grecaptcha.render('casestudy-recaptcha', {
              'sitekey': '6Ld0UkUpAAAAAAHjf-OaTQg_Uo6WlhmamS65b8Ls'
            })
          }
        } catch (error) {
          console.log('reCAPTCHA already rendered or error:', error)
        }
      }, 100)
    }
  }, [recaptchaLoaded])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const recaptchaResponse = window.grecaptcha ? window.grecaptcha.getResponse(window.casestudyRecaptchaWidgetId) : ''

      if (!recaptchaResponse) {
        alert('Please complete the reCAPTCHA verification.')
        setIsSubmitting(false)
        return
      }

      const fullDescription = `Message from Case Studies Page:\n${formData.message}`

      const crmFormData = new FormData()
      crmFormData.append('csrf_token_name', '264817a7f710d0a9bee8f8a43ccfcc05')
      crmFormData.append('key', '4113d9a5698e06f54b6e8a90d9c5b80d')
      crmFormData.append('name', formData.name)
      crmFormData.append('email', formData.email)
      crmFormData.append('phonenumber', formData.phone)
      crmFormData.append('description', fullDescription)
      crmFormData.append('g-recaptcha-response', recaptchaResponse)

      await fetch('https://crm.scriza.in/forms/wtl/4113d9a5698e06f54b6e8a90d9c5b80d', {
        method: 'POST',
        body: crmFormData,
        mode: 'no-cors'
      })

      alert('Thank you! Your inquiry has been submitted successfully.')
      setFormData({ name: '', phone: '', email: '', message: '' })
      if (window.grecaptcha && window.casestudyRecaptchaWidgetId !== undefined) {
        window.grecaptcha.reset(window.casestudyRecaptchaWidgetId)
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('There was an error submitting your request. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-[#02154F]">
      <Header currentPage="portfolio" />

      {/* Hero Breadcrumbs */}
      <section className="pt-4 pb-4 bg-gradient-to-b from-blue-50/50 to-transparent">
        <div className="container mx-auto px-4 max-w-7xl">

          <div className="max-w-4xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none mb-6">
              Software Development Case Studies <br className="hidden md:block"/>
              <span className="text-[#FE344C]">| Web & Mobile App Projects Delivered</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed mb-4">
              At Scriza, we deliver custom software solutions for startups, enterprises, and NBFCs worldwide. Our team specializes in web development, mobile applications, SaaS platforms, and enterprise system integrations.
            </p>
            <p className="text-base md:text-lg text-gray-500 font-light leading-relaxed">
              Explore how we helped businesses build scalable web and mobile applications with real results and proven ROI.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="pb-6 bg-transparent relative z-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="bg-white rounded-2xl shadow-xl shadow-gray-100/50 border border-gray-100 p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <span className="text-lg font-bold text-[#02154F] tracking-wide shrink-0">Filter By:</span>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              {/* Country Filter */}
              <div className="relative group">
                <select
                  value={selectedCountry}
                  onChange={(e) => { setSelectedCountry(e.target.value); setVisibleCount(6); }}
                  className="w-full bg-gray-50 border-2 border-gray-100 focus:border-[#FE344C] hover:bg-gray-100/50 text-[#02154F] font-bold py-3 px-5 rounded-xl appearance-none transition-all outline-none text-sm cursor-pointer"
                >
                  <option value="All">All Countries</option>
                  {countries.filter(c => c !== 'All').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none transition-transform group-hover:translate-y-[-40%]" />
              </div>

              {/* Industry Filter */}
              <div className="relative group">
                <select
                  value={selectedIndustry}
                  onChange={(e) => { setSelectedIndustry(e.target.value); setVisibleCount(6); }}
                  className="w-full bg-gray-50 border-2 border-gray-100 focus:border-[#FE344C] hover:bg-gray-100/50 text-[#02154F] font-bold py-3 px-5 rounded-xl appearance-none transition-all outline-none text-sm cursor-pointer"
                >
                  <option value="All">All Industries</option>
                  {industries.filter(i => i !== 'All').map(i => (
                    <option key={i} value={i}>{i}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none transition-transform group-hover:translate-y-[-40%]" />
              </div>

              {/* Project Type Filter */}
              <div className="relative group">
                <select
                  value={selectedProjectType}
                  onChange={(e) => { setSelectedProjectType(e.target.value); setVisibleCount(6); }}
                  className="w-full bg-gray-50 border-2 border-gray-100 focus:border-[#FE344C] hover:bg-gray-100/50 text-[#02154F] font-bold py-3 px-5 rounded-xl appearance-none transition-all outline-none text-sm cursor-pointer"
                >
                  <option value="All">All Project Types</option>
                  {projectTypes.filter(p => p !== 'All').map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none transition-transform group-hover:translate-y-[-40%]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="pb-12">
        <div className="container mx-auto px-4 max-w-7xl">
          {filteredCaseStudies.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
              <p className="text-xl text-gray-500 font-medium">No case studies found matching the selected filters.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredCaseStudies.slice(0, visibleCount).map((item) => (
                <Link
                  href={`/case-studies/${item.id}`}
                  key={item.id}
                  className="bg-white rounded-3xl shadow-xl shadow-gray-100/40 border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-gray-200/50 hover:-translate-y-1 transition-all duration-300 flex flex-col lg:flex-row items-stretch cursor-pointer group"
                >
                  {/* Left Column: Image Area */}
                  <div className="w-full lg:w-[40%] min-h-[200px] sm:min-h-[250px] relative overflow-hidden shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Badge Flag Overlay */}
                    <div className="absolute top-6 left-6 z-10 flex items-center space-x-2 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-lg border border-gray-100/50">
                      <span className="text-lg leading-none">{item.flag}</span>
                      <span className="text-xs font-black text-[#02154F] uppercase tracking-wider">{item.countryCode} dashboard</span>
                    </div>
                  </div>

                  {/* Right Column: Content */}
                  <div className="p-6 md:p-8 flex flex-col justify-center flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      {/* Sub-Badges */}
                      <div className="flex flex-wrap gap-2.5">
                        <span className="bg-blue-50 text-[#02154F] border border-blue-100 text-xs font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                          {item.category}
                        </span>
                        <span className="bg-[#FE344C]/5 text-[#FE344C] border border-[#FE344C]/10 text-xs font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                          {item.industry}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl font-black text-[#02154F] tracking-tight leading-tight group-hover:text-[#FE344C] transition-colors mb-4">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 text-base leading-relaxed font-medium mb-6">
                      {item.description}
                    </p>

                    {/* Tech Stack & Button Area */}
                    <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {item.technologies.slice(0, 3).map(tech => (
                          <span
                            key={tech}
                            className="border border-gray-200 text-gray-600 px-3 py-1 rounded-full text-xs font-semibold"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center space-x-2 text-[#FE344C] font-black text-sm uppercase tracking-wider group-hover:text-[#d82a3f] transition-all">
                        <span>View Study</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Load More Button */}
          {filteredCaseStudies.length > visibleCount && (
            <div className="text-center mt-12">
              <Button
                onClick={() => setVisibleCount(prev => prev + 4)}
                className="bg-white border-2 border-gray-200 hover:border-[#FE344C] hover:bg-gray-50 text-[#02154F] hover:text-[#FE344C] font-bold py-6 px-10 rounded-full transition-all duration-300 transform hover:scale-105 shadow-sm text-base"
              >
                Load More
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Planning a Similar Project Section */}
      <section className="pb-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="bg-gradient-to-r from-[#117a54] to-[#1da875] text-white rounded-3xl shadow-xl shadow-emerald-950/10 p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1),transparent)]" />
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-1">Planning a Similar Project?</h3>
              <p className="text-emerald-50 text-base font-medium">Talk to our experts for a free consultation</p>
            </div>
            <Link href="/request-callback" className="relative z-10">
              <Button className="bg-white hover:bg-emerald-50 text-[#117a54] font-black py-4 px-8 rounded-full shadow-lg transition-all hover:scale-105 text-sm uppercase tracking-wider">
                Schedule Free Call
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
