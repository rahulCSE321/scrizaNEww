'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Star, Heart, CheckCircle2, AlertCircle, Building2, MapPin, Briefcase } from 'lucide-react'
import Link from 'next/link'

const detailedCaseStudies = {
  1: {
    category: "Custom Software Development",
    industry: "FinTech & NBFC",
    title: "Custom Insurance Commission Software | Case Study",
    description: "Built a custom software solution to automate commission tracking, improve accuracy, and bring transparency across insurance operations.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    countryCode: "IN",
    flag: "🇮🇳",
    clientLoc: "Mumbai, India",
    clientIndustry: "Insurance & FinTech",
    projectType: "Custom Software Development",
    aboutClient: "Our client is a prominent financial and insurance service provider managing thousands of sub-agents, multiple insurance products, and massive monthly policy volumes. They act as a bridge between major insurance companies and end customers, requiring meticulous calculation and distribution of commission payouts.",
    projectOverview: "This project involved developing a scalable web-based CRM and automated commission engine. The system integrates with major insurance providers' APIs to fetch policy data, apply complex multi-level commission structures, and distribute real-time payouts to agents with complete audit logs.",
    challenge: "The client relied heavily on manual spreadsheets and offline record keeping to calculate split commissions for sub-agents. With growing business, this led to calculation errors, payment delays, lack of real-time earnings visibility, and frequent disputes with agents.",
    challengesList: [
      "Manual and error-prone commission calculations across multiple insurance providers",
      "Lack of real-time visibility into agent commission tiers and performance metrics",
      "Inability to automatically calculate multi-level split commissions",
      "Data duplication and lack of central logging for policy updates",
      "Clawback handling during policy cancellations or updates was extremely complex to trace",
      "High administrative overhead and slow turnaround times during cycle closures"
    ],
    solutionsList: [
      "Designed and deployed a high-performance commission automation engine",
      "Created an interactive agent portal showing real-time earnings and sales history",
      "Implemented automated policy updates via API integrations",
      "Developed a custom rules-engine to manage multi-tier and split commission calculations",
      "Built a secure audit trail logging every modification to financial records",
      "Integrated automated email & WhatsApp alerts for payout settlements and policy renewals"
    ],
    results: "The automated system completely eliminated manual errors, resulting in 100% calculation accuracy. Payout processing times dropped from 15 business days to under 30 minutes. Operational overhead was cut by 60%, and agent satisfaction metrics improved significantly due to instant payout transparency."
  },
  2: {
    category: "Custom Software Development",
    industry: "Manufacturing",
    title: "Custom ERP for Tailoring Business | Case Study",
    description: "Custom ERP software for tailoring business in India to automate inventory, order management, and operations. Improve efficiency with business automation software.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
    countryCode: "IN",
    flag: "🇮🇳",
    clientLoc: "New Delhi, India",
    clientIndustry: "Manufacturing & Retail",
    projectType: "Custom ERP Development",
    aboutClient: "A premium bespoke tailoring and apparel manufacturing brand with multiple physical showrooms and a large production unit, catering to custom fashion styling and bulk uniform orders.",
    projectOverview: "We designed and implemented a custom ERP solution that unites front-of-house showrooms with back-of-house production units. The system tracks raw material inventory, records custom sizing templates, schedules fabric cutting and stitching, and manages dispatch logistics.",
    challenge: "Showroom executives used physical registers to log customer measurements, which frequently led to communication gaps with the production unit. Fabric inventory was untracked, causing delayed deliveries, high fabric wastage, and customer dissatisfaction.",
    challengesList: [
      "Lack of centralized storage for customer sizing and measurement logs",
      "Poor tracking of raw materials and fabric rolls in warehouses",
      "Inability to monitor production stages (cutting, stitching, quality check) in real time",
      "Miscommunication between tailoring staff and physical retail showrooms",
      "Manual order routing causing delays in bespoke deliveries"
    ],
    solutionsList: [
      "Developed a central database for customer measurement profiles with revision history",
      "Integrated a barcode-enabled inventory management system for fabric rolls",
      "Built a production dashboard allowing real-time tracking of order stages",
      "Implemented showroom-to-factory messaging and alerts",
      "Designed a client-facing SMS portal to share real-time order status updates"
    ],
    results: "Order turnaround time improved by 40%. Raw material waste decreased by 25% due to optimized cutting suggestions. The bespoke brand was able to scale its operations to three new physical outlets without needing extra back-office coordinators."
  },
  3: {
    category: "Website Development",
    industry: "Manufacturing",
    title: "Smart Workspace Booking for Enterprises",
    description: "Built a scalable, mobile-optimized platform for seamless coworking space booking, facility management, and community engagement.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    countryCode: "IN",
    flag: "🇮🇳",
    clientLoc: "Bangalore, India",
    clientIndustry: "Real Estate & Co-working",
    projectType: "Web & Mobile App Development",
    aboutClient: "An premium workspace provider with premium coworking spaces across India's metro cities, catering to freelancers, startups, and large enterprise clients.",
    projectOverview: "A next-generation coworking platform featuring a sleek web app for room and seat booking, interactive floor plan selections, automated invoice generation, and a community social network.",
    challenge: "The booking process was handled manually via phone calls and emails. Double-bookings of meeting rooms were common, and generating monthly billing reports for enterprise clients took days of tedious calculation.",
    challengesList: [
      "No real-time visibility of available hot desks and meeting rooms",
      "Manual booking confirmation system leading to scheduling conflicts",
      "Inefficient tracking of ancillary services like tea/coffee, printing, and parking",
      "Tedious manual invoicing for corporate and individual members"
    ],
    solutionsList: [
      "Created dynamic visual floor-plans showing real-time seat availability",
      "Integrated secure payment gateways with recurring subscriptions",
      "Designed automated invoicing and billing software",
      "Added booking capabilities for ancillary services directly within the user app",
      "Built an administrative portal to manage check-ins, guest entries, and events"
    ],
    results: "Double-bookings were reduced to zero. Desk utilization rate increased by 35% due to flexible hourly bookings. Admin time spent on monthly billing reports was slashed from 5 days to 15 seconds."
  },
  4: {
    category: "Website Development",
    industry: "FinTech & NBFC",
    title: "Digital Transformation for MSME Lending Platform",
    description: "Developed a scalable digital lending platform with real-time analytics and seamless integrations to streamline MSME loan processing.",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80",
    countryCode: "IN",
    flag: "🇮🇳",
    clientLoc: "Chennai, India",
    clientIndustry: "Banking & NBFC",
    projectType: "Web App Development",
    aboutClient: "A progressive non-banking financial company (NBFC) specializing in fast-track business loans and credit services for Micro, Small, and Medium Enterprises (MSMEs).",
    projectOverview: "An advanced digital lending suite that automates the loan origination, KYC verification, credit scoring, underwriting review, and disbursement process.",
    challenge: "Traditional document processing was slow and relied on physical submissions. Business owners faced weeks of waiting for loan approvals, resulting in loss of immediate capital benefits.",
    challengesList: [
      "High drop-off rates due to complex physical document requirements",
      "Manual credit verification processes delaying decision-making",
      "Inability to track the live status of loan applications",
      "Lack of centralized data dashboards for underwriting officers"
    ],
    solutionsList: [
      "Built a secure upload portal for digital KYC and bank statement parsing",
      "Integrated third-party APIs for credit bureau scoring and tax verification",
      "Designed a real-time tracking tracker for applicants",
      "Created a task-oriented underwriting dashboard for fast loan reviews"
    ],
    results: "Loan approval times dropped from 14 business days to under 48 hours. Completed applications jumped by 75% thanks to the intuitive self-service portal, helping the client scale their loan portfolio exponentially."
  },
  5: {
    category: "Custom Software Development",
    industry: "HealthCare",
    title: "Fertility Care Platform for Patient Management",
    description: "Developed a secure, AI-enabled, mobile-first fertility care platform that simplifies patient journeys while ensuring empathy, transparency, and clinical precision.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    countryCode: "IN",
    flag: "🇮🇳",
    clientLoc: "Pune, India",
    clientIndustry: "Healthcare & Biotech",
    projectType: "Custom Software Development",
    aboutClient: "A leading chain of boutique fertility clinics providing personalized medical services, IVF treatments, and continuous prenatal counseling.",
    projectOverview: "A patient management system featuring encrypted medical record storage, real-time consultation scheduling, patient cycle tracking, and clinical analytics dashboards.",
    challenge: "The sensitive nature of fertility treatments requires deep patient trust and clear timeline tracking. Standard clinical management software failed to provide the personalized tracking patients needed.",
    challengesList: [
      "Fragmented communication during complex IVF timelines",
      "Poor tracking of test results and cycle medications",
      "Need for top-tier data privacy matching HIPAA regulations",
      "Inefficient scheduling for multiple doctors and scanning facilities"
    ],
    solutionsList: [
      "Built a highly secure, encrypted patient portal with visual calendar tracking",
      "Developed custom medical analytics tools for doctors to predict cycle outcomes",
      "Integrated secure video consultations and real-time chat",
      "Designed automatic SMS reminders for medication schedules"
    ],
    results: "Patient treatment compliance reached an all-time high of 98%. Patient onboarding satisfaction increased by 50% and administrative scheduling conflicts were minimized entirely."
  },
  6: {
    category: "Mobile App Development",
    industry: "HealthCare",
    title: "Personalized Fitness and Nutrition Mobile Platform",
    description: "Built a mobile fitness app with personalized workouts, expert nutrition, and social features to boost engagement and healthy habits.",
    image: "https://images.unsplash.com/photo-1526502844887-a2f0c78a0d24?w=800&q=80",
    countryCode: "IN",
    flag: "🇮🇳",
    clientLoc: "Hyderabad, India",
    clientIndustry: "Wellness & Lifestyle",
    projectType: "Mobile App Development",
    aboutClient: "A fast-growing fitness startup offering virtual training, custom diet programs, and holistic lifestyle coaching to global subscribers.",
    projectOverview: "A React Native app featuring custom workout videos, automated meal planning based on caloric goals, a built-in step counter, and interactive community message boards.",
    challenge: "Users were dropping off fitness programs due to a lack of gamification, complex manual calorie logging, and static PDF workout files.",
    challengesList: [
      "Low app retention and high monthly subscription churn",
      "Complicated step-by-step calorie and water intake entry",
      "Lack of social/community support to motivate users",
      "Slow video loading speeds for fitness routines"
    ],
    solutionsList: [
      "Created a gamified achievement structure with badges and streaks",
      "Integrated automated calorie estimates using AI search",
      "Built custom chat-groups and community challenge boards",
      "Implemented high-performance CDN-based video streaming"
    ],
    results: "Monthly user retention rate increased by 45%. Average daily active screen time jumped from 4 minutes to 22 minutes, leading to a substantial boost in subscription renewals."
  },
  7: {
    category: "Custom Software Development",
    industry: "Fitness",
    title: "All-in-One Sports & Fitness Booking Platform",
    description: "A multi-role mobile app connecting users, vendors, and admins to book gyms, courts, and community games with real-time bookings, flexible subscriptions, and seamless management.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&q=80",
    countryCode: "NP",
    flag: "🇳🇵",
    clientLoc: "Kathmandu, Nepal",
    clientIndustry: "Sports & Recreation",
    projectType: "Custom Software Development",
    aboutClient: "A progressive sports tech company looking to centralize court and turf bookings, coach hire services, and community sports events across Nepal.",
    projectOverview: "An interactive, multi-role mobile application that connects sports enthusiasts with local turfs, gyms, badminton courts, and fitness centers.",
    challenge: "Turf owners suffered from empty slots during weekdays and overbookings during weekends. Users had to place multiple calls to find available courts in nearby areas.",
    challengesList: [
      "No centralized listing of sports venues and open slots",
      "Inefficient manual turf booking management systems",
      "Lack of flexible subscription options for frequent players",
      "Lack of digital payment integration for sport bookings"
    ],
    solutionsList: [
      "Designed a real-time venue locator with dynamic time-slot calendars",
      "Created an easy-to-use vendor app for venue managers to update slots",
      "Integrated popular digital wallets for immediate online bookings",
      "Built a 'Find a Game' module to match solo players with teams"
    ],
    results: "Venue slot occupancy rate increased by 65%. Over 20,000 active bookings were processed in the first three months, transforming community sports coordination in Nepal."
  },
  8: {
    category: "Ecommerce Development",
    industry: "ECommerce",
    title: "Home & Lifestyle E-Commerce Platform",
    description: "Created a responsive e-commerce website that simplifies product discovery, streamlines operations, and boosts conversions for a growing home & lifestyle brand.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    countryCode: "IN",
    flag: "🇮🇳",
    clientLoc: "Mumbai, India",
    clientIndustry: "Home Decor & E-Commerce",
    projectType: "E-Commerce Development",
    aboutClient: "An elegant home furnishings and lifestyle brand that crafts premium artisanal home decor and curated designer objects.",
    projectOverview: "A high-conversion e-commerce storefront with immersive item imagery, personalized recommendation algorithms, real-time inventory tracking, and swift checkouts.",
    challenge: "Their previous website was slow on mobile devices, leading to high cart abandonment rates and slow product discovery pages.",
    challengesList: [
      "High checkout drop-off rates on mobile web browsers",
      "Slow search and product filter loads on large categories",
      "Discrepancies in warehouse stock levels and online availability",
      "Lack of personalized product recommendations"
    ],
    solutionsList: [
      "Developed a mobile-first responsive frontend architecture",
      "Integrated elastic search for instantaneous product filtering",
      "Connected live warehouse inventory management systems",
      "Built a smart 'Shop the Look' recommendation slider"
    ],
    results: "Mobile conversion rates surged by 55%, and overall page loading speeds decreased by 60%. Cart abandonment rates fell from 78% down to 34%."
  },
  9: {
    category: "Custom Software Development",
    industry: "ECommerce",
    title: "LinkedIn Content & Lead Management Platform",
    description: "Developed a scalable web and mobile SaaS platform that streamlines LinkedIn content management, lead tracking, and post scheduling to boost productivity and team collaboration.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
    countryCode: "US",
    flag: "🇺🇸",
    clientLoc: "New York, USA",
    clientIndustry: "SaaS & Digital Marketing",
    projectType: "Custom SaaS Development",
    aboutClient: "A prominent B2B digital marketing and branding agency managing multiple executive LinkedIn accounts to generate sales leads.",
    projectOverview: "A custom SaaS application designed to schedule content, analyze target audience engagement, organize inbound messages, and track sales leads.",
    challenge: "Manual B2B lead generation via LinkedIn was inefficient. Account managers struggled to collaborate on copywriting, schedule posts, and organize lead pipelines.",
    challengesList: [
      "No centralized tool to write, review, and schedule LinkedIn posts",
      "Difficulties monitoring team members' inbound lead messages",
      "No metrics measuring post performance across multiple client profiles",
      "Time-consuming data transfers to B2B CRM databases"
    ],
    solutionsList: [
      "Developed a visual post scheduling calendar with approval workflows",
      "Built a consolidated inbox tracking conversations with prospects",
      "Created analytics dashboards measuring impressions, comments, and clicks",
      "Integrated direct sync options with HubSpot and Salesforce CRMs"
    ],
    results: "B2B lead generation activities improved by 80% due to streamlined collaboration. Client accounts saw a 120% increase in content reach within the first 60 days."
  },
  10: {
    category: "CRM Development",
    industry: "ECommerce",
    title: "Custom Internal CRM & Workflow Automation Platform",
    description: "Developed a custom in-house CRM and workflow management platform that centralizes lead tracking, automates tasks, and enhances team collaboration for improved sales and service efficiency.",
    image: "https://images.unsplash.com/photo-1552581230-c0152862b946?w=800&q=80",
    countryCode: "IN",
    flag: "🇮🇳",
    clientLoc: "Noida, India",
    clientIndustry: "Services & E-Commerce",
    projectType: "CRM & Workflow Development",
    aboutClient: "An fast-growing service agency with sales, account management, and support teams coordinating customer interactions.",
    projectOverview: "An interactive, custom internal CRM that centralizes lead tracking, customer support tickets, project milestones, and contract renewals with role-based access.",
    challenge: "The agency used separate tools for lead collection, task tracking, and customer invoicing, creating massive data silos and delayed service deliveries.",
    challengesList: [
      "Data silos leading to miscommunications across departments",
      "Slow response times for inbound sales queries",
      "Manual and delayed invoicing updates for completed projects",
      "Lack of operational performance reporting for management teams"
    ],
    solutionsList: [
      "Unified sales leads, billing, and task tracking into a single CRM",
      "Implemented automated routing algorithms for new inquiries",
      "Created automatic invoicing generators and renewal alerts",
      "Designed a real-time administrative operations report"
    ],
    results: "Sales response times plummeted from 12 hours to 8 minutes. Invoicing delays were completely solved, and team operational productivity metrics rose by 35%."
  }
}

export default function DetailedCaseStudyPage() {
  const params = useParams()
  const router = useRouter()
  const [caseStudy, setCaseStudy] = useState(null)
  
  // Form states
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  })
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const studyId = params.id
    if (studyId && detailedCaseStudies[studyId]) {
      setCaseStudy(detailedCaseStudies[studyId])
    } else {
      // fallback to first study if invalid ID
      setCaseStudy(detailedCaseStudies[1])
    }
  }, [params.id])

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
          const recaptchaElement = document.getElementById('details-recaptcha')
          if (recaptchaElement && !recaptchaElement.hasChildNodes()) {
            window.detailsRecaptchaWidgetId = window.grecaptcha.render('details-recaptcha', {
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
      const recaptchaResponse = window.grecaptcha ? window.grecaptcha.getResponse(window.detailsRecaptchaWidgetId) : ''

      if (!recaptchaResponse) {
        alert('Please complete the reCAPTCHA verification.')
        setIsSubmitting(false)
        return
      }

      const fullDescription = `Message from Case Study Details Page (${caseStudy?.title}):\n${formData.message}`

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
      if (window.grecaptcha && window.detailsRecaptchaWidgetId !== undefined) {
        window.grecaptcha.reset(window.detailsRecaptchaWidgetId)
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('There was an error submitting your request. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-lg font-bold text-gray-500">Loading Case Study...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 text-[#02154F]">
      <Header currentPage="portfolio" />

      {/* Dynamic Hero Section */}
      <section className="pt-16 pb-8 bg-gradient-to-b from-[#FE344C]/5 to-transparent relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap gap-3 items-center">
                <span className="bg-[#FE344C] text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                  {caseStudy.industry}
                </span>
                <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
                  <span className="text-base leading-none">{caseStudy.flag}</span>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">{caseStudy.countryCode}</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#02154F] leading-tight tracking-tight">
                {caseStudy.title}
              </h1>

              <p className="text-lg text-gray-600 font-medium leading-relaxed">
                {caseStudy.description}
              </p>

              {/* Dynamic Project Details Grid */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex items-center space-x-2 text-gray-400 mb-1">
                    <MapPin className="w-3 h-3 text-[#FE344C]" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Loc</span>
                  </div>
                  <p className="font-extrabold text-sm text-[#02154F]">{caseStudy.clientLoc}</p>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex items-center space-x-2 text-gray-400 mb-1">
                    <Building2 className="w-3 h-3 text-[#FE344C]" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Industry</span>
                  </div>
                  <p className="font-extrabold text-sm text-[#02154F]">{caseStudy.clientIndustry}</p>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex items-center space-x-2 text-gray-400 mb-1">
                    <Briefcase className="w-3 h-3 text-[#FE344C]" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Type</span>
                  </div>
                  <p className="font-extrabold text-sm text-[#02154F] leading-tight">{caseStudy.projectType}</p>
                </div>
              </div>

              <div className="pt-2">
                <Link href="/request-callback">
                  <Button className="bg-[#FE344C] hover:bg-[#d82a3f] text-white font-black py-4 px-8 rounded-full shadow-xl shadow-[#FE344C]/25 transition-all text-sm uppercase tracking-wider">
                    Start Your Project
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Mockup Image */}
            <div className="lg:col-span-5 relative group">
              <div className="absolute inset-0 bg-[#FE344C] rounded-3xl blur-3xl opacity-15 pointer-events-none" />
              <div className="bg-white p-2 rounded-3xl border border-gray-100 shadow-xl relative z-10">
                <img
                  src={caseStudy.image}
                  alt={caseStudy.title}
                  className="rounded-2xl w-full h-[250px] object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Details Section */}
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-7xl">
          <Card className="bg-white border border-gray-100 shadow-lg shadow-gray-200/40 rounded-3xl overflow-hidden">
            <CardContent className="p-6 md:p-8 space-y-6">
              
              {/* About Client */}
              <div className="space-y-2">
                <h2 className="text-xl font-black text-[#02154F] border-l-4 border-[#FE344C] pl-3">About Our Client</h2>
                <p className="text-gray-600 text-sm leading-relaxed font-medium">
                  {caseStudy.aboutClient}
                </p>
              </div>

              {/* The Project */}
              <div className="space-y-2">
                <h2 className="text-xl font-black text-[#02154F] border-l-4 border-[#FE344C] pl-3">The Project</h2>
                <p className="text-gray-600 text-sm leading-relaxed font-medium">
                  {caseStudy.projectOverview}
                </p>
              </div>

              {/* Challenge */}
              <div className="space-y-2">
                <h2 className="text-xl font-black text-[#02154F] border-l-4 border-[#FE344C] pl-3">Challenge</h2>
                <p className="text-gray-600 text-sm leading-relaxed font-medium">
                  {caseStudy.challenge}
                </p>
              </div>

              {/* Key Challenges List */}
              <div className="space-y-4">
                <h3 className="text-lg font-black text-[#02154F] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-[#FE344C]" />
                  <span>Key challenges included:</span>
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {caseStudy.challengesList.map((ch, idx) => (
                    <li key={idx} className="flex items-start space-x-3 bg-red-50/50 p-3 rounded-xl border border-red-100/50">
                      <span className="text-[#FE344C] font-bold text-xs shrink-0 mt-0.5">•</span>
                      <span className="text-gray-600 text-xs font-semibold leading-normal">{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Our Solution */}
              <div className="space-y-4">
                <h3 className="text-lg font-black text-[#02154F] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#117a54]" />
                  <span>Our Solution</span>
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {caseStudy.solutionsList.map((sol, idx) => (
                    <li key={idx} className="flex items-start space-x-3 bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/50">
                      <span className="text-[#117a54] font-bold text-xs shrink-0 mt-0.5">✓</span>
                      <span className="text-gray-600 text-xs font-semibold leading-normal">{sol}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Results */}
              <div className="space-y-2">
                <h2 className="text-xl font-black text-[#02154F] border-l-4 border-[#117a54] pl-3">Results</h2>
                <p className="text-gray-600 text-sm leading-relaxed font-medium">
                  {caseStudy.results}
                </p>
              </div>

              {/* Back Button */}
              <div className="pt-4 border-t border-gray-100">
                <Button 
                  onClick={() => router.push('/case-studies')}
                  className="bg-white border-2 border-gray-200 hover:border-[#FE344C] hover:bg-gray-50 text-[#02154F] hover:text-[#FE344C] font-black py-2 px-6 rounded-full transition-all flex items-center gap-2 text-xs shadow-sm"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Prev Out</span>
                </Button>
              </div>

            </CardContent>
          </Card>
        </div>
      </section>

      {/* Planning a Similar Project Section */}
      <section className="py-6">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="bg-gradient-to-r from-[#117a54] to-[#1da875] text-white rounded-3xl shadow-xl shadow-emerald-950/10 p-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1),transparent)]" />
            <div className="relative z-10">
              <h3 className="text-xl md:text-2xl font-black tracking-tight mb-0.5">Planning a Similar Project?</h3>
              <p className="text-emerald-50 text-sm font-medium">Talk to our experts for a free consultation</p>
            </div>
            <Link href="/request-callback" className="relative z-10">
              <Button className="bg-white hover:bg-emerald-50 text-[#117a54] font-black py-3 px-6 rounded-full shadow-lg transition-all hover:scale-105 text-xs uppercase tracking-wider">
                Schedule Free Call
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Results at a Glance Section */}
      <section className="py-12 bg-slate-100 relative">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-10 space-y-2">
            <span className="text-[#117a54] font-black text-[10px] uppercase tracking-widest bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full">
              Key Metrics
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#02154F]">
              Results at a <span className="text-[#117a54]">Glance</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {/* Stat 1 */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-md flex flex-col items-center justify-center text-center">
              <p className="text-2xl font-black text-[#02154F] mb-1">11+</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Years Together</p>
            </div>

            {/* Stat 2 */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-md flex flex-col items-center justify-center text-center">
              <p className="text-2xl font-black text-[#02154F] mb-1">100+</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Professional Team</p>
            </div>

            {/* Stat 3 */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-md flex flex-col items-center justify-center text-center">
              <p className="text-2xl font-black text-[#02154F] mb-1">500+</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Projects Delivered</p>
            </div>

            {/* Stat 4 */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-md flex flex-col items-center justify-center text-center">
              <p className="text-2xl font-black text-[#02154F] mb-1">15+</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Countries</p>
            </div>
          </div>
        </div>
      </section>



      <Footer />
    </div>
  )
}
