"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRight, Send } from "lucide-react";

export default function DemoBookingForm({
  onSubmit,
  title = "Enquiry Now",
  showApiServices = true,
  customWidth,
  customMargin,
  selectOptions,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phonenumber: "",
    description: "",
    source: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false);
  const [recaptchaRendered, setRecaptchaRendered] = useState(false);

  /* ================== LOAD RECAPTCHA ================== */
  useEffect(() => {
    if (!window.grecaptcha) {
      const script = document.createElement("script");
      script.src = "https://www.google.com/recaptcha/api.js";
      script.async = true;
      script.defer = true;
      script.onload = () => setRecaptchaLoaded(true);
      document.head.appendChild(script);
    } else {
      setRecaptchaLoaded(true);
    }
  }, []);

  /* ================== RENDER RECAPTCHA ================== */
  useEffect(() => {
    if (recaptchaLoaded && !recaptchaRendered && window.grecaptcha) {
      setTimeout(() => {
        try {
          const el = document.getElementById("sidebar-recaptcha");
          if (el && !el.hasChildNodes()) {
            window.sidebarRecaptchaWidgetId = window.grecaptcha.render(
              "sidebar-recaptcha",
              {
                sitekey: "6Ld0UkUpAAAAAAHjf-OaTQg_Uo6WlhmamS65b8Ls",
              }
            );
            setRecaptchaRendered(true);
          }
        } catch (err) {
          console.log("reCAPTCHA error:", err);
        }
      }, 500);
    }
  }, [recaptchaLoaded, recaptchaRendered]);

  /* ================== HANDLERS ================== */
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const recaptchaResponse =
        window.grecaptcha && window.sidebarRecaptchaWidgetId !== undefined
          ? window.grecaptcha.getResponse(window.sidebarRecaptchaWidgetId)
          : "";

      const crmFormData = new FormData();
      crmFormData.append("csrf_token_name", "264817a7f710d0a9bee8f8a43ccfcc05");
      crmFormData.append("key", "4113d9a5698e06f54b6e8a90d9c5b80d");
      crmFormData.append("name", formData.name);
      crmFormData.append("email", formData.email);
      crmFormData.append("phonenumber", formData.phonenumber);
      crmFormData.append("description", formData.description + (formData.source ? ` | Source: ${formData.source}` : ""));
      crmFormData.append("g-recaptcha-response", recaptchaResponse);

      await fetch(
        "https://crm.scriza.in/forms/wtl/4113d9a5698e06f54b6e8a90d9c5b80d",
        {
          method: "POST",
          body: crmFormData,
          mode: "no-cors",
        }
      );

      alert(
        "Thank you! Your demo request has been submitted successfully. We will get back to you soon."
      );

      setFormData({
        name: "",
        email: "",
        phonenumber: "",
        description: "",
        source: "",
      });

      if (window.grecaptcha && window.sidebarRecaptchaWidgetId !== undefined) {
        window.grecaptcha.reset(window.sidebarRecaptchaWidgetId);
      }

      if (onSubmit) {
        onSubmit({
          name: formData.name,
          email: formData.email,
          mobile: formData.phonenumber,
          option: formData.description,
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("There was an error submitting your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ================== DEFAULT OPTIONS (BACKWARD COMPATIBLE) ================== */
  const defaultSelectOptions = [
    // Design & Creative
    { label: "Web Design", value: "Web Design" },
    { label: "Logo Design", value: "Logo Design" },
    { label: "UI/UX Design", value: "UI/UX Design" },
    { label: "Video Production", value: "Video Production" },
    { label: "Social Media Creatives", value: "Social Media Creatives" },
    { label: "Motion Graphics", value: "Motion Graphics" },
    
    // AI Services
    { label: "AI Automation Services", value: "AI Automation Services" },
    { label: "AI Transformation Services", value: "AI Transformation Services" },
    { label: "Agentic AI Services", value: "Agentic AI Services" },
    { label: "AI IVR Services", value: "AI IVR Services" },

    // Marketing & Growth
    { label: "Digital Marketing", value: "Digital Marketing" },
    { label: "Lead Generation", value: "Lead Generation" },
    { label: "Social Media Marketing (SMM)", value: "Social Media Marketing" },
    { label: "Search Engine Optimisation (SEO)", value: "SEO" },
    { label: "Answer Engine Optimisation (AEO)", value: "AEO" },
    { label: "Generative Engine Optimisation (GEO)", value: "GEO" },
    { label: "Search Engine Marketing (SEM)", value: "SEM" },
    { label: "Conversion Rate Optimisation (CRO)", value: "CRO" },
    { label: "Performance Marketing", value: "Performance Marketing" },
    { label: "Influencer Marketing", value: "Influencer Marketing" },
    { label: "Branding Network", value: "Branding Network" },
    { label: "Content Marketing", value: "Content Marketing" },
    { label: "Online Reputation Management", value: "Online Reputation Management" },

    // Custom Software Development
    { label: "Custom Software Development", value: "Custom Software Development" },
    { label: "Mobile App Development", value: "Mobile App Development" },
    { label: "SaaS Development", value: "SaaS Development" },
    { label: "Hotel Management Software", value: "Hotel Management Software" },
    { label: "CRM Software", value: "CRM Software" },
    { label: "School Management Software", value: "School Management Software" },
    { label: "HRMS Management Software", value: "HRMS Management Software" },
    { label: "Learning Management System", value: "Learning Management System" },
    { label: "E-Commerce Website", value: "E-Commerce Website" },
    { label: "Stock Management Software", value: "Stock Management Software" },
    { label: "Hospital Management Software", value: "Hospital Management Software" },
    { label: "Clinic Management Software", value: "Clinic Management Software" },
    { label: "Medical CRM", value: "Medical CRM" },
    { label: "HealthCare ERP", value: "HealthCare ERP" },
    { label: "Lab Management System", value: "Lab Management System" },
  ];

  const finalSelectOptions =
    Array.isArray(selectOptions) && selectOptions.length > 0
      ? selectOptions
      : defaultSelectOptions;

  const apiServices = [
    "Bank Account Verification API",
    "UPI Verification API",
    "Company Verification API",
    "DIN Verification API",
    "Udyog Aadhaar Verification API",
    "Aadhaar Verification API",
    "Voter ID Verification API",
    "PAN Card Validation API",
    "Driving Licence Verification API",
    "Advanced API for Vehicle RC Verification",
    "Aadhaar Validation API",
  ];

  /* ================== UI (UNCHANGED) ================== */
  return (
    <div
      className="lg:col-span-1"
      style={
        customWidth
          ? {
            width: customWidth,
            margin: customMargin,
            marginTop: "30px",
            marginBottom: "50px",
          }
          : {}
      }
    >
      <div className="sticky top-24 space-y-6">
        <Card id="demo-section" className="bg-white shadow-xl border-none rounded-2xl">
          <CardHeader className="text-center pb-6 bg-gradient-to-r from-[#02154F]/5 via-[#C10724]/5 to-[#FE344C]/5 rounded-t-2xl">
            <CardTitle className="text-3xl font-black text-[#02154F]">
              {title}
            </CardTitle>
          </CardHeader>

          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name*
                </label>
                <Input
                  name="name"
                  value={formData.name}
                  placeholder="Enter your name"
                  onChange={handleInputChange}
                  required
                  className="border-gray-300 focus:border-[#02154F] focus:ring-[#02154F]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email*
                </label>
                <Input
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="border-gray-300 focus:border-[#02154F] focus:ring-[#02154F]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Number*
                </label>
                <Input
                  name="phonenumber"
                  type="number"
                  placeholder="Enter mobile number"
                  value={formData.phonenumber}
                  onChange={handleInputChange}
                  required
                  className="border-gray-300 focus:border-[#02154F] focus:ring-[#02154F]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Services*
                </label>
                <Select
                  value={formData.description}
                  onValueChange={(value) =>
                    handleSelectChange("description", value)
                  }
                  required
                >
                  <SelectTrigger className="border-gray-300 focus:border-[#02154F] focus:ring-[#02154F]">
                    <SelectValue placeholder="---- Select Services ----" />
                  </SelectTrigger>

                  <SelectContent>
                    {finalSelectOptions.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  How did you hear of us?*
                </label>
                <Select
                  value={formData.source}
                  onValueChange={(value) =>
                    handleSelectChange("source", value)
                  }
                  required
                >
                  <SelectTrigger className="border-gray-300 focus:border-[#02154F] focus:ring-[#02154F]">
                    <SelectValue placeholder="---- Select Option ----" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="Facebook">Facebook</SelectItem>
                    <SelectItem value="Instagram">Instagram</SelectItem>
                    <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                    <SelectItem value="Friends">Friends</SelectItem>
                    <SelectItem value="Family">Family</SelectItem>
                    <SelectItem value="Just Dial">Just Dial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="text-center text-sm text-gray-600 py-2">
                100% Privacy. We Don't Share Your Data.
              </div>

              <Button
                type="submit"
                className="w-full bg-[#02154F] text-white hover:bg-[#02154F]/90 h-12 rounded-xl font-bold shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Enquiry Now"}
              </Button>
            </form>
          </CardContent>
        </Card>
        {/* 
        {showApiServices && (
          <Card className="bg-white shadow-lg border border-gray-100">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900">
                API Verification Services
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              {apiServices.map((service, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm text-gray-700">{service}</span>
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </div>
              ))}
            </CardContent>
          </Card>
        )} */}
      </div>
    </div>
  );
}
