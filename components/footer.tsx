"use client"

import Link from "next/link"
import { ArrowUpRight, Mail, MessageCircle, Linkedin, MapPin, Clock } from "lucide-react"
import CircularText from "./circular-text"

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/abhijit-surain/",
    icon: Linkedin,
    color: "hover:text-[#0077B5]"
  },
  {
    name: "WhatsApp", 
    href: "https://wa.me/917595946055",
    icon: MessageCircle,
    color: "hover:text-[#25D366]"
  },
  {
    name: "Email",
    href: "mailto:abhifreelance121@gmail.com",
    icon: Mail,
    color: "hover:text-[#FF9FFC]"
  }
]

const navigationLinks = [
  { name: "About", href: "/about" },
  { name: "Work", href: "/work" },
  { name: "Connect", href: "/connect" },
  { name: "Contact", href: "/contact" }
]

const services = [
  "Web Design",
  "Frontend Development", 
  "UI/UX Design",
  "Data Analytics",
  "Motion Design",
  "Performance Optimization"
]

export default function Footer() {
  return (
    <footer className="relative mt-12 sm:mt-16 md:mt-20 overflow-hidden">
      {/* Glassmorphism Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent backdrop-blur-sm" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-8 left-8 w-24 h-24 bg-[#5227FF]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-12 right-12 w-32 h-32 bg-[#FF9FFC]/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-[#8B5CF6]/20 rounded-full blur-2xl animate-pulse delay-500" />
      </div>

      <div className="relative z-10 px-4 py-10 md:py-12">
        <div className="max-w-[95%] mx-auto">
          
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-8">
            
            {/* Brand & CTA Section */}
            <div className="lg:col-span-4 space-y-4">
              <div className="space-y-3">
                <Link
                  href="/"
                  className="inline-block hover:scale-105 transition-transform duration-300"
                >
                  <img 
                    src="/images/logo.png" 
                    alt="Logo" 
                    className="h-12 md:h-14 w-auto object-contain"
                  />
                </Link>
                
                <div className="space-y-2">
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white leading-tight">
                    Ready to build something{" "}
                    <span className="bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] bg-clip-text text-transparent">
                      extraordinary?
                    </span>
                  </h3>
                  <p className="text-white/70 text-base leading-relaxed max-w-md">
                    Let's transform your vision into a digital experience that captivates and converts.
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] text-white rounded-full font-medium hover:scale-105 transition-all duration-300 shadow-lg shadow-[#5227FF]/25 group animate-gradient text-base"
                >
                  Start Your Project
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Navigation & Info */}
            <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
              
              {/* Navigation */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-white/90 uppercase tracking-wider">
                  Navigation
                </h4>
                <nav className="space-y-2">
                  {navigationLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="block text-base text-white/70 hover:text-white hover:translate-x-2 transition-all duration-300 group flex items-center"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] mr-0 group-hover:mr-3 transition-all duration-300" />
                      {link.name}
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Services */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-white/90 uppercase tracking-wider">
                  Services
                </h4>
                <div className="space-y-2">
                  {services.map((service) => (
                    <div key={service} className="flex items-center gap-2 group">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#FF9FFC] to-[#5227FF] group-hover:scale-150 transition-transform duration-300" />
                      <span className="text-white/70 group-hover:text-white transition-colors duration-300 text-sm">
                        {service}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-3 col-span-2 md:col-span-1">
                <h4 className="text-sm font-semibold text-white/90 uppercase tracking-wider">
                  Get in Touch
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white/70">
                    <MapPin className="w-4 h-4 text-[#FF9FFC]" />
                    <span className="text-sm">India (Working Globally)</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/70">
                    <Clock className="w-4 h-4 text-[#5227FF]" />
                    <span className="text-sm">Available for Projects</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_6px_rgba(74,222,128,0.5)]" />
                    <span className="text-sm text-white/60 uppercase tracking-wider">Online Now</span>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex gap-3 pt-1">
                  {socialLinks.map((social) => {
                    const Icon = social.icon
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target={social.href.startsWith('mailto') ? undefined : "_blank"}
                        rel={social.href.startsWith('mailto') ? undefined : "noopener noreferrer"}
                        className={`p-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/70 hover:bg-white/20 hover:border-white/40 hover:scale-110 transition-all duration-300 ${social.color}`}
                        aria-label={social.name}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Circular Text Animation - Repositioned */}
            <div className="lg:col-span-2 flex justify-center lg:justify-end items-start pt-2">
              <div className="hover:scale-110 transition-transform duration-500 cursor-pointer">
                <CircularText
                  text="CRAFT•CODE•PERFORM•INNOVATE•"
                  onHover="slowDown"
                  spinDuration={25}
                  className="text-white/60 scale-90 md:scale-100 lg:scale-110"
                />
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-white/10 pt-5">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3 pr-16 sm:pr-20">
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
                <p className="text-sm text-white/50 tracking-wider">
                  © {new Date().getFullYear()} Abhijit Surain. All rights reserved.
                </p>
                <div className="flex items-center gap-4 text-sm text-white/40">
                  <Link href="/connect#legal" className="hover:text-white/70 transition-colors">
                    Privacy Policy
                  </Link>
                  <Link href="/connect#legal" className="hover:text-white/70 transition-colors">
                    Terms of Service
                  </Link>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-sm text-white/40 uppercase tracking-wider">
                  Built with passion in India
                </span>
                <div className="w-1 h-1 rounded-full bg-white/20" />
                <span className="text-sm text-white/40">
                  Next.js & TypeScript
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
