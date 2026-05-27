'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'

const servicesList = [
  "Web Design", "Web Development", "Responsive Web Design", "Graphics Design", "Logo Design", "UI/UX Design", "Video Production", "Social Media Creatives", "Motion Graphics",
  "AI Automation Services", "AI transformation Services", "Agentic AI Services", "AI IVR Services",
  "Digital Marketing", "Lead Generation", "Social Media Marketing (SMM)", "Search Engine Optimisation (SEO)", "Answer Engine Optimisation (AEO)", "Generative Engine Optimisation (GEO)", "Search Engine Marketing (SEM)", "Pay Per Click(PPC)", "Conversion Rate Optimisation Specialist (CRO)", "Performance Marketing", "Influencer Marketing", "Branding Network", "Content Marketing", "Online Reputation Management",
  "Mobile App Development", "SaaS Development", "Hotel Management Software", "CRM Software", "School Management Software", "HRMS Management Software", "LMS Software", "E-Commerce Website", "Stock Management Software", "Hospital Management Software (HMS)", "Clinic Management Software", "Medical CRM", "HealthCare ERP", "Lab Management System (LMS/LIS)"
]

const sourceOptions = [
  "Facebook", "Instagram", "LinkedIn", "Friends", "Family", "Just Dial"
]

export default function RequestCallbackPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    company: '',
    website: '',
    requirements: '',
    source: '',
  })
  const [selectedServices, setSelectedServices] = useState([])
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Load reCAPTCHA script
  useEffect(() => {
    if (!window.grecaptcha) {
      const script = document.createElement('script')
      script.src = 'https://www.google.com/recaptcha/api.js'
      script.async = true
      script.defer = true
      script.onload = () => {
        setRecaptchaLoaded(true)
      }
      document.head.appendChild(script)
    } else {
      setRecaptchaLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (recaptchaLoaded && window.grecaptcha) {
      setTimeout(() => {
        try {
          const recaptchaElement = document.getElementById('callback-recaptcha')
          if (recaptchaElement && !recaptchaElement.hasChildNodes()) {
            window.callbackRecaptchaWidgetId = window.grecaptcha.render('callback-recaptcha', {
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

  const handleServiceToggle = (service) => {
    setSelectedServices(prev => 
      prev.includes(service) 
        ? prev.filter(s => s !== service)
        : [...prev, service]
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const recaptchaResponse = window.grecaptcha ? window.grecaptcha.getResponse(window.callbackRecaptchaWidgetId) : ''

      if (!recaptchaResponse) {
        alert('Please complete the reCAPTCHA verification.')
        setIsSubmitting(false)
        return
      }

      // Combine requirements with selected services and source for CRM submission
      let fullDescription = `Requirements: ${formData.requirements}\n\nSelected Services:\n${selectedServices.join(', ')}\n\nSource: ${formData.source}`
      if (formData.company) fullDescription += `\nCompany: ${formData.company}`
      if (formData.website) fullDescription += `\nWebsite: ${formData.website}`

      const crmFormData = new FormData()
      crmFormData.append('csrf_token_name', '264817a7f710d0a9bee8f8a43ccfcc05')
      crmFormData.append('key', '4113d9a5698e06f54b6e8a90d9c5b80d')
      crmFormData.append('name', formData.name)
      crmFormData.append('email', formData.email)
      crmFormData.append('phonenumber', formData.mobile)
      crmFormData.append('description', fullDescription)
      crmFormData.append('g-recaptcha-response', recaptchaResponse)

      // Submit to CRM
      await fetch('https://crm.scriza.in/forms/wtl/4113d9a5698e06f54b6e8a90d9c5b80d', {
        method: 'POST',
        body: crmFormData,
        mode: 'no-cors'
      })

      alert('Thank you! Your callback request has been submitted successfully. We will get back to you soon.')
      
      // Reset form
      setFormData({
        name: '', email: '', mobile: '', company: '', website: '', requirements: '', source: ''
      })
      setSelectedServices([])
      if (window.grecaptcha && window.callbackRecaptchaWidgetId !== undefined) {
        window.grecaptcha.reset(window.callbackRecaptchaWidgetId)
      }

    } catch (error) {
      console.error('Error submitting form:', error)
      alert('There was an error submitting your request. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F7FC]">
      <Header currentPage="request-callback" />

      <main className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Header Text */}
          <div className="text-center mb-12 space-y-4">
            <h3 className="text-[#FE344C] font-bold text-lg uppercase tracking-wider">Contact With Us</h3>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#02154F] tracking-tight">Tell us your requirements</h1>
          </div>

          <Card className="shadow-2xl border-0 overflow-hidden bg-white/90 backdrop-blur-sm">
            <CardContent className="p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-10">
                
                {/* 1. Contact Information */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Your Contact Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-semibold">Full Name*</Label>
                      <Input id="name" name="name" required value={formData.name} onChange={handleInputChange} placeholder="Enter your full name" className="bg-gray-50 focus:bg-white transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-semibold">Email Address*</Label>
                      <Input id="email" name="email" type="email" required value={formData.email} onChange={handleInputChange} placeholder="Enter your email address" className="bg-gray-50 focus:bg-white transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mobile" className="text-sm font-semibold">Phone Number*</Label>
                      <div className="flex">
                        <span className="inline-flex items-center px-4 rounded-l-md border border-r-0 border-gray-300 bg-gray-100 text-gray-600 font-medium">
                          +91
                        </span>
                        <Input id="mobile" name="mobile" required value={formData.mobile} onChange={handleInputChange} placeholder="Enter your phone number" className="rounded-l-none bg-gray-50 focus:bg-white transition-colors flex-1" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-sm font-semibold">Company Name <span className="text-gray-400 font-normal">(Optional)</span></Label>
                      <Input id="company" name="company" value={formData.company} onChange={handleInputChange} placeholder="Enter your company name" className="bg-gray-50 focus:bg-white transition-colors" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="website" className="text-sm font-semibold">Website URL <span className="text-gray-400 font-normal">(Optional)</span></Label>
                      <Input id="website" name="website" value={formData.website} onChange={handleInputChange} placeholder="https://example.com" className="bg-gray-50 focus:bg-white transition-colors" />
                    </div>
                  </div>
                </div>

                {/* 2. Services List */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Select Services</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-6">
                    {servicesList.map((service, index) => (
                      <div key={index} className="flex items-start space-x-3 group">
                        <Checkbox 
                          id={`service-${index}`} 
                          checked={selectedServices.includes(service)}
                          onCheckedChange={() => handleServiceToggle(service)}
                          className="mt-1 border-gray-300 text-[#FE344C] focus:ring-[#FE344C] data-[state=checked]:bg-[#FE344C] data-[state=checked]:border-[#FE344C]"
                        />
                        <Label 
                          htmlFor={`service-${index}`} 
                          className="text-sm font-medium text-gray-700 leading-tight group-hover:text-gray-900 cursor-pointer"
                        >
                          {service}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Source */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">How did you hear of us?</h2>
                  <div className="space-y-2">
                    <Select
                      value={formData.source}
                      onValueChange={(val) => setFormData(prev => ({...prev, source: val}))}
                      required
                    >
                      <SelectTrigger className="w-full bg-gray-50 focus:bg-white border-gray-300 focus:border-[#02154F] focus:ring-[#02154F]">
                        <SelectValue placeholder="---- Select Option ----" />
                      </SelectTrigger>
                      <SelectContent>
                        {sourceOptions.map((source, index) => (
                          <SelectItem key={index} value={source}>
                            {source}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* 4. Requirements Overview */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Brief Overview</h2>
                  <div className="space-y-2">
                    <Label htmlFor="requirements" className="text-sm font-semibold">Please share a brief overview of how we can help you?</Label>
                    <Textarea 
                      id="requirements" 
                      name="requirements" 
                      required 
                      value={formData.requirements} 
                      onChange={handleInputChange} 
                      placeholder="Tell us about your project, goals, or any specific requirements you have in mind..." 
                      className="min-h-[150px] bg-gray-50 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                {/* Submit Section */}
                <div className="pt-6 border-t flex flex-col items-center space-y-6">
                  <div className="w-full flex justify-center">
                    <div id="callback-recaptcha" className="transform scale-90 md:scale-100 origin-center"></div>
                  </div>
                  
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full md:w-auto min-w-[200px] bg-[#FE344C] hover:bg-[#C10724] text-white font-bold py-6 px-12 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-lg uppercase tracking-wider"
                  >
                    {isSubmitting ? 'Submitting...' : 'SUBMIT REQUEST'}
                  </Button>
                  <p className="text-sm text-gray-500 font-medium">100% Privacy Guaranteed. Your details are safe with us.</p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
