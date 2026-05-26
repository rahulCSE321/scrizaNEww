"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/home/FaqSection";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Phone,
  Sparkles,
  Rocket,
  Palette,
  Smartphone,
  Zap,
  Briefcase,
  MapPin,
  Film,
  Megaphone,
  Play,
  Layers,
  Award,
  Video,
  Check
} from "lucide-react";

export default function MotionGraphicsPage() {
  const services = [
    {
      title: "Social Media Motion Graphics",
      desc: "Animated reels, stories & short-form visuals designed to stop scrolling & increase engagement.",
      icon: Film
    },
    {
      title: "Promotional Motion Videos",
      desc: "Creative promotional videos for offers, campaigns, launches & brand marketing.",
      icon: Megaphone
    },
    {
      title: "Logo Animation",
      desc: "Premium animated logo reveals that give your brand a modern & professional identity.",
      icon: Sparkles
    },
    {
      title: "Explainer Motion Videos",
      desc: "Simplify complex products, services & business ideas through engaging animated storytelling.",
      icon: Video
    },
    {
      title: "Typography Animation",
      desc: "Creative text-based motion graphics designed for impactful communication & promotions.",
      icon: Layers
    },
    {
      title: "Corporate Motion Graphics",
      desc: "Professional animated visuals for presentations, branding & business communication.",
      icon: Briefcase
    }
  ];

  const benefits = [
    "Motion Graphics Designed For Modern Brands",
    "Visual Storytelling Focused On Engagement",
    "Social Media & Mobile Optimized Content",
    "Creative Direction Based On Your Brand Identity",
    "Fast Turnaround With Professional Quality",
    "Modern Visual Effects & Smooth Animations"
  ];

  const process = [
    {
      step: 1,
      title: "Understanding Your Brand",
      desc: "We learn about your business, audience, goals & creative requirements."
    },
    {
      step: 2,
      title: "Concept & Storyboarding",
      desc: "Our creative team plans motion concepts, visual flow & storytelling direction."
    },
    {
      step: 3,
      title: "Motion Design & Animation",
      desc: "We create engaging motion graphics using professional animation techniques & modern visual effects."
    },
    {
      step: 4,
      title: "Final Delivery & Optimization",
      desc: "Your motion graphics are optimized for social media, ads & digital platforms before final delivery."
    }
  ];

  const industries = [
    "Real Estate",
    "Education",
    "Healthcare",
    "E-commerce",
    "Fashion & Lifestyle",
    "Restaurants & Cafes",
    "Startups & SMEs",
    "Corporate Businesses",
    "Political Campaigns",
    "Digital Brands"
  ];

  const seoHighlights = [
    "SEO Optimized Website Structure",
    "Proper Heading Hierarchy",
    "Fast Loading Content Layout",
    "Mobile Responsive Sections",
    "Conversion-Focused Content",
    "User-Friendly Browsing Experience"
  ];

  const motionFaqs = [
    {
      question: "What types of motion graphics do you create?",
      answer: "We create social media animations, promotional videos, logo animations, explainer videos, typography animations & branded motion graphics."
    },
    {
      question: "Are motion graphics useful for social media marketing?",
      answer: "Yes. Motion graphics help brands grab attention faster, improve engagement & communicate more effectively across social media platforms."
    },
    {
      question: "Can you create custom animated concepts?",
      answer: "Absolutely. Every motion graphic project is customized according to your brand style, goals & campaign requirements."
    },
    {
      question: "Which platforms are your motion graphics optimized for?",
      answer: "Our motion graphics are optimized for Instagram, Facebook, YouTube, websites, ads & other digital platforms."
    },
    {
      question: "Do you provide fast delivery?",
      answer: "Yes, we offer quick turnaround timelines while maintaining professional creative quality."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <Header />

      <main className="flex-grow pb-12">
        {/* SECTION 1 - HERO SECTION */}
        <section className="bg-[#02154F] text-white py-20 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none"></div>

          <div className="container mx-auto px-4 relative z-10 max-w-6xl text-center">
            <div className="inline-flex items-center space-x-2 bg-[#FE344C]/20 text-[#FE344C] px-4 py-1.5 rounded-full mb-6 font-semibold text-sm border border-[#FE344C]/30 shadow-[0_0_15px_rgba(254,52,76,0.2)]">
              <Film className="w-4 h-4 animate-spin-slow text-[#FE344C]" />
              <span>Premium Motion Design Services</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Motion Graphics That Make Your Brand Look <br className="hidden md:block" />
              <span className="text-[#FE344C]">Modern, Premium & Impossible To Ignore</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-10 leading-relaxed font-light">
              At Scriza, we create powerful motion graphics & animated visuals that help brands capture attention, communicate faster & leave a lasting impression.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Free Creative Consultation</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-xl transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            {/* Trust Highlights Below CTA */}
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 pt-8 border-t border-white/10 text-sm md:text-base font-medium text-gray-300">
              <div className="flex items-center"><Film className="w-5 h-5 text-[#FE344C] mr-2" /> Professional Motion Graphics</div>
              <div className="flex items-center"><Sparkles className="w-5 h-5 text-[#FE344C] mr-2" /> Premium Animated Visuals</div>
              <div className="flex items-center"><Smartphone className="w-5 h-5 text-[#FE344C] mr-2" /> Social Media Optimized</div>
              <div className="flex items-center"><Rocket className="w-5 h-5 text-[#FE344C] mr-2" /> Engagement Focused Content</div>
              <div className="flex items-center"><Zap className="w-5 h-5 text-[#FE344C] mr-2" /> Fast Delivery</div>
              <div className="flex items-center"><MapPin className="w-5 h-5 text-[#FE344C] mr-2" /> PAN India Service</div>
            </div>
          </div>
        </section>

        {/* SECTION 2 - OUR MOTION GRAPHICS SERVICES */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
              Creative Motion Design Solutions For <span className="text-[#FE344C]">Modern Businesses</span>
            </h2>
            <p className="text-lg text-gray-600 mb-16 max-w-3xl mx-auto font-light leading-relaxed">
              We create motion graphics that not only look visually attractive but also help businesses improve engagement, branding & audience communication.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div key={index} className="group bg-gray-50 p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    <div className="relative z-10 w-20 h-20 shrink-0 rounded-full bg-white border border-gray-200 group-hover:bg-[#FE344C] group-hover:border-[#FE344C] transition-colors duration-500 flex items-center justify-center text-[#02154F] group-hover:text-white mb-6 shadow-sm group-hover:shadow-lg">
                      <Icon className="w-10 h-10" strokeWidth={1.5} />
                    </div>
                    <div className="relative z-10">
                      <h3 className="text-xl md:text-2xl font-bold text-[#02154F] mb-3 group-hover:text-[#FE344C] transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 font-light leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3 - WHY BUSINESSES CHOOSE SCRIZA */}
        <section className="py-20 bg-gray-50 border-y border-gray-200">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#02154F] rounded-3xl blur-2xl opacity-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80" 
                  alt="Motion Graphics Production" 
                  className="rounded-3xl shadow-2xl border border-gray-200 relative z-10"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6 leading-tight">
                  Motion Graphics Designed For <span className="text-[#FE344C]">Branding, Engagement & Business Growth</span>
                </h2>
                <p className="text-gray-600 mb-8 text-lg">
                  Great motion design is not just about animation. It’s about creating visuals that connect with audiences, improve brand perception & help businesses communicate more effectively.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-2 mb-10">
                  {benefits.map((item, i) => (
                    <div key={i} className="flex items-center space-x-2 bg-white py-3 px-4 rounded-lg border border-gray-100 shadow-sm">
                      <CheckCircle2 className="w-5 h-5 text-[#FE344C] shrink-0" />
                      <span className="text-sm font-semibold text-[#02154F]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 - OUR CREATIVE PROCESS */}
        <section className="py-24 bg-white border-b border-gray-100 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C]/5 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className="text-center mb-20">
              <div className="inline-flex items-center space-x-2 bg-[#FE344C]/10 border border-[#FE344C]/20 text-[#FE344C] px-5 py-2 rounded-full mb-6 font-semibold text-sm">
                <Play className="w-4 h-4 fill-current" />
                <span>Our Motion Process</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#02154F] mb-6">
                Simple, Creative & Professional <span className="text-[#FE344C]">Workflow</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((p, i) => (
                <div key={i} className="bg-gray-50 rounded-3xl p-8 border border-gray-100 relative overflow-hidden group hover:-translate-y-2 transition-all duration-300 hover:shadow-xl">
                  <div className="text-6xl font-black text-[#02154F]/5 absolute -top-4 -right-2 group-hover:text-[#FE344C]/10 transition-colors">
                    0{p.step}
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-[#02154F] text-white flex items-center justify-center font-black text-xl mb-6 shadow-md group-hover:bg-[#FE344C] transition-colors relative z-10">
                    {p.step}
                  </div>
                  <h3 className="text-xl font-bold text-[#02154F] mb-3 group-hover:text-[#FE344C] transition-colors relative z-10">{p.title}</h3>
                  <p className="text-gray-600 font-light relative z-10">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5 - INDUSTRIES WE SERVE */}
        <section className="py-20 bg-[#02154F] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FE344C] rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
          <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
              Motion Graphics Solutions For <span className="text-[#FE344C]">Every Industry</span>
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
              Our creative solutions are designed for startups, brands & businesses looking to create stronger digital presence & audience engagement.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {industries.map((ind, i) => (
                <div key={i} className="bg-white/10 hover:bg-[#FE344C] border border-white/20 py-3 px-6 rounded-full text-base font-bold shadow-lg backdrop-blur-sm transition-all duration-300 cursor-default">
                  {ind}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6 - SEO FRIENDLY CONTENT STRUCTURE */}
        <section className="py-20 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#02154F] mb-6">
                SEO Optimized Motion Graphics Website Designed For <span className="text-[#FE344C]">Better Visibility & Conversion</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
                This page is designed using SEO-friendly structure, strategic content hierarchy & conversion-focused sections to improve search visibility as well as user engagement. The content is written naturally for both search engines & real users, helping businesses build trust while improving online discoverability.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {seoHighlights.map((hl, i) => (
                <div key={i} className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex items-start space-x-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-[#FE344C]/10 text-[#FE344C] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#02154F] mb-1">{hl}</h3>
                    <p className="text-gray-500 text-sm font-light">Built following optimal accessibility and marketing frameworks.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7 - FAQ SECTION */}
        <FaqSection 
          customFaqs={motionFaqs}
          customTitle="Frequently Asked"
          customHighlight="Questions"
          customSubtitle="Get detailed insights about our professional motion design capabilities and workflow."
        />

        {/* SECTION 8 - FINAL CTA SECTION */}
        <section className="py-20 bg-gradient-to-br from-[#02154F] to-[#010a26] text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FE344C] rounded-full blur-[120px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>

          <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              Ready To Make Your Brand More Engaging With <span className="text-[#FE344C]">Creative Motion Graphics?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              Create visually powerful content that captures attention, improves branding & helps your business stand out online.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-[#FE344C] hover:bg-[#d12437] text-white font-bold py-4 px-8 rounded-full shadow-[0_0_20px_rgba(254,52,76,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Rocket className="w-5 h-5" />
                  <span>Start Your Motion Project</span>
                </button>
              </Link>
              <Link href="/request-callback">
                <button className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#02154F] font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg">
                  <Phone className="w-5 h-5" />
                  <span>Book Free Consultation</span>
                </button>
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
