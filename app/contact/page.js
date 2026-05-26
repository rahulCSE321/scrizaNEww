"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import Certification from "@/components/Certification";
import { BreadcrumbLight } from "@/components/Breadcrumb"; // Import the breadcrumb component
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Building,
  Star,
  Globe,
  Menu,
  X,
  Shield,
  Award,
  Send,
  Home,
} from "lucide-react";
import DemoBookingForm from "@/components/DemoBookingForm";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });

  const breadcrumbItems = [
    {
      label: "Home",
      href: "/",
      icon: <Home className="h-4 w-4" />,
    },
    {
      label: "Contact Us",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header currentPage="contact" />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1600880292203-757bb62b4baf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjB0ZWFtfGVufDB8fHxibHVlfDE3NTM5NDYxNDR8MA&ixlib=rb-4.1.0&q=85)",
          }}
        >
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <Badge
                variant="outline"
                className="text-white border-white text-lg px-6 py-2"
              >
                Contact
              </Badge>
              {/* <div className="flex justify-center">
                <BreadcrumbLight items={breadcrumbItems} />
              </div> */}
              <h1 className="text-5xl lg:text-5xl font-bold text-white leading-tight">
                Have questions -
                <span className="block" style={{ color: "#FE344C" }}>
                  Contact Us
                </span>
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Form */}
            <DemoBookingForm title="Enquiry Now" showApiServices={false} />

            {/* Map/Image Placeholder */}
            <div className="relative">
              <div className="bg-gradient-to-br from-[#02154F]/10 to-[#FE344C]/10 rounded-lg p-8 h-full min-h-[600px] flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 rounded-full bg-[#02154F] flex items-center justify-center mx-auto">
                    <MapPin className="h-12 w-12 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Visit Our Office
                  </h2>
                  <p className="text-gray-600 max-w-md">
                    Ground Floor, Logix Park (Supreme Work), A-4-5, A Block,
                    Sector 16, Noida, Uttar Pradesh 201301
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Head Office */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-white">
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 rounded-full bg-[#02154F]/10 flex items-center justify-center mx-auto mb-4">
                  <Building className="h-8 w-8" style={{ color: "#02154F" }} />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Head office
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-600 leading-relaxed">
                  Ground Floor, Logix Park (Supreme Work), A-4-5, A Block,
                  Sector 16, Noida, Uttar Pradesh 201301
                </CardDescription>
              </CardContent>
            </Card>

            {/* Email Us */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-white">
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 rounded-full bg-[#FE344C]/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8" style={{ color: "#FE344C" }} />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Email us
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-600 text-lg">
                  <a
                    href="mailto:sales@scriza.in"
                    className="hover:text-[#FE344C] transition-colors"
                  >
                    sales@scriza.in
                  </a>
                </CardDescription>
              </CardContent>
            </Card>

            {/* Call Us */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-white">
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 rounded-full bg-[#02154F]/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8" style={{ color: "#02154F" }} />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Call us
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-600 text-lg">
                  <a
                    href="tel:+919116011899"
                    className="hover:text-[#02154F] transition-colors"
                  >
                    Sales :- +91-9116011899
                  </a>
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* <Certification /> */}
      <Footer />
      <ChatWidget />
    </div>
  );
}
