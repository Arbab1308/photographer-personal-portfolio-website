"use client"

import type React from "react"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { MessageCircle, Instagram, Mail, MapPin, Phone, Calendar, User, Home, PartyPopper, Send } from "lucide-react"

const WHATSAPP_NUMBER = "9303795369"
const EMAIL = "lakshyaparmar@xyzphotography.com"
const WHATSAPP_MESSAGE = encodeURIComponent("Hi! I'm interested in your photography services.")

const OCCASION_OPTIONS = [
  "Wedding",
  "Pre-Wedding Shoot",
  "Engagement",
  "Birthday",
  "Anniversary",
  "Corporate Event",
  "Fashion Shoot",
  "Portrait Session",
  "Other",
]

export function ContactPageContent() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isWhatsAppHovered, setIsWhatsAppHovered] = useState(false)
  const [isEmailHovered, setIsEmailHovered] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    bookingDate: "",
    occasion: "",
    contactNumber: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitHovered, setIsSubmitHovered] = useState(false)

  const whatsappLink = `https://wa.me/91${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

  const emailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent("Photography Inquiry - XYZ Photography")}&body=${encodeURIComponent("Hi Lakshya,\n\nI'm interested in your photography services.\n\n")}`

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Create WhatsApp message with form data
    const bookingMessage = encodeURIComponent(
      `Hi! I'd like to book a photography session with XYZ Photography.\n\n` +
        `Name: ${formData.name}\n` +
        `Address: ${formData.address}\n` +
        `Booking Date: ${formData.bookingDate}\n` +
        `Occasion: ${formData.occasion}\n` +
        `Contact Number: ${formData.contactNumber}`,
    )

    // Redirect to WhatsApp with form details
    window.open(`https://wa.me/91${WHATSAPP_NUMBER}?text=${bookingMessage}`, "_blank")

    setIsSubmitting(false)
  }

  return (
    <section className="relative py-32 px-6 z-10 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground">GET IN TOUCH</span>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl mt-4">Let&apos;s Create</h1>
          <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl text-muted-foreground">Together</h2>
          <p className="text-muted-foreground mt-8 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind? Whether it&apos;s a wedding, pre-wedding shoot, or any special moment, XYZ
            Photography is here to capture your story. Let&apos;s connect and bring your vision to life.
          </p>
        </motion.div>

        {/* Booking Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mb-16"
        >
          <div className="p-8 md:p-12 rounded-2xl border border-border/50 bg-secondary/30 backdrop-blur-sm">
            <div className="mb-8">
              <h3 className="font-serif text-3xl mb-2">Book a Session</h3>
              <p className="font-mono text-sm text-muted-foreground tracking-wide">
                Fill in your details and I&apos;ll get back to you shortly
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="font-mono text-xs tracking-widest text-muted-foreground flex items-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    NAME
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border/50 text-foreground placeholder:text-muted-foreground/50 font-mono text-sm focus:outline-none focus:border-foreground/50 transition-colors duration-300"
                  />
                </div>

                {/* Contact Number Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="contactNumber"
                    className="font-mono text-xs tracking-widest text-muted-foreground flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    CONTACT NUMBER
                  </label>
                  <input
                    type="tel"
                    id="contactNumber"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleInputChange}
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border/50 text-foreground placeholder:text-muted-foreground/50 font-mono text-sm focus:outline-none focus:border-foreground/50 transition-colors duration-300"
                  />
                </div>
              </div>

              {/* Address Field */}
              <div className="space-y-2">
                <label
                  htmlFor="address"
                  className="font-mono text-xs tracking-widest text-muted-foreground flex items-center gap-2"
                >
                  <Home className="w-4 h-4" />
                  ADDRESS
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  placeholder="Your full address"
                  className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border/50 text-foreground placeholder:text-muted-foreground/50 font-mono text-sm focus:outline-none focus:border-foreground/50 transition-colors duration-300"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Booking Date Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="bookingDate"
                    className="font-mono text-xs tracking-widest text-muted-foreground flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    BOOKING DATE
                  </label>
                  <input
                    type="date"
                    id="bookingDate"
                    name="bookingDate"
                    value={formData.bookingDate}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border/50 text-foreground font-mono text-sm focus:outline-none focus:border-foreground/50 transition-colors duration-300 [color-scheme:dark]"
                  />
                </div>

                {/* Occasion Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="occasion"
                    className="font-mono text-xs tracking-widest text-muted-foreground flex items-center gap-2"
                  >
                    <PartyPopper className="w-4 h-4" />
                    OCCASION
                  </label>
                  <select
                    id="occasion"
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border/50 text-foreground font-mono text-sm focus:outline-none focus:border-foreground/50 transition-colors duration-300 appearance-none cursor-pointer"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23888'%3E%3Cpath strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 12px center",
                      backgroundSize: "20px",
                    }}
                  >
                    <option value="" disabled>
                      Select an occasion
                    </option>
                    {OCCASION_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                onMouseEnter={() => setIsSubmitHovered(true)}
                onMouseLeave={() => setIsSubmitHovered(false)}
                className="relative w-full md:w-auto px-8 py-4 rounded-lg border border-border/50 overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-foreground"
                  initial={{ x: "-100%" }}
                  animate={{ x: isSubmitHovered ? "0%" : "-100%" }}
                  transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                />
                <span
                  className={`relative z-10 font-mono text-sm tracking-widest flex items-center justify-center gap-3 transition-colors duration-300 ${isSubmitHovered ? "text-background" : "text-foreground"}`}
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? "SENDING..." : "SEND BOOKING REQUEST"}
                </span>
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Main Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {/* WhatsApp Card */}
          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            onMouseEnter={() => setIsWhatsAppHovered(true)}
            onMouseLeave={() => setIsWhatsAppHovered(false)}
            className="relative group p-8 md:p-12 rounded-2xl border border-border/50 bg-secondary/30 backdrop-blur-sm overflow-hidden"
          >
            {/* Background Fill Animation */}
            <motion.div
              className="absolute inset-0 bg-[#25D366]"
              initial={{ y: "100%" }}
              animate={{ y: isWhatsAppHovered ? "0%" : "100%" }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            />

            <div className="relative z-10">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-colors duration-300 ${
                  isWhatsAppHovered ? "bg-white/20" : "bg-[#25D366]/20"
                }`}
              >
                <MessageCircle
                  className={`w-8 h-8 transition-colors duration-300 ${
                    isWhatsAppHovered ? "text-white" : "text-[#25D366]"
                  }`}
                />
              </div>

              <h3
                className={`font-serif text-3xl mb-2 transition-colors duration-300 ${
                  isWhatsAppHovered ? "text-white" : "text-foreground"
                }`}
              >
                Chat on WhatsApp
              </h3>
              <p
                className={`font-mono text-sm tracking-wide mb-4 transition-colors duration-300 ${
                  isWhatsAppHovered ? "text-white/80" : "text-muted-foreground"
                }`}
              >
                Quick responses, usually within an hour
              </p>
              <span
                className={`font-mono text-xs tracking-widest transition-colors duration-300 ${
                  isWhatsAppHovered ? "text-white/60" : "text-muted-foreground"
                }`}
              >
                +91 {WHATSAPP_NUMBER}
              </span>
            </div>

            {/* Arrow indicator */}
            <motion.div
              className="absolute top-8 right-8"
              animate={{ x: isWhatsAppHovered ? 5 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <svg
                className={`w-6 h-6 transition-colors duration-300 ${
                  isWhatsAppHovered ? "text-white" : "text-muted-foreground"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.div>
          </motion.a>

          <motion.a
            href={emailLink}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            onMouseEnter={() => setIsEmailHovered(true)}
            onMouseLeave={() => setIsEmailHovered(false)}
            className="relative group p-8 md:p-12 rounded-2xl border border-border/50 bg-secondary/30 backdrop-blur-sm overflow-hidden"
          >
            {/* Background Fill Animation */}
            <motion.div
              className="absolute inset-0 bg-foreground"
              initial={{ y: "100%" }}
              animate={{ y: isEmailHovered ? "0%" : "100%" }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            />

            <div className="relative z-10">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-colors duration-300 ${
                  isEmailHovered ? "bg-background/20" : "bg-foreground/10"
                }`}
              >
                <Mail
                  className={`w-8 h-8 transition-colors duration-300 ${
                    isEmailHovered ? "text-background" : "text-foreground"
                  }`}
                />
              </div>

              <h3
                className={`font-serif text-3xl mb-2 transition-colors duration-300 ${
                  isEmailHovered ? "text-background" : "text-foreground"
                }`}
              >
                Send an Email
              </h3>
              <p
                className={`font-mono text-sm tracking-wide mb-4 transition-colors duration-300 ${
                  isEmailHovered ? "text-background/80" : "text-muted-foreground"
                }`}
              >
                For detailed inquiries and bookings
              </p>
              <span
                className={`font-mono text-xs tracking-widest transition-colors duration-300 ${
                  isEmailHovered ? "text-background/60" : "text-muted-foreground"
                }`}
              >
                {EMAIL}
              </span>
            </div>

            {/* Arrow indicator */}
            <motion.div
              className="absolute top-8 right-8"
              animate={{ x: isEmailHovered ? 5 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <svg
                className={`w-6 h-6 transition-colors duration-300 ${
                  isEmailHovered ? "text-background" : "text-muted-foreground"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.div>
          </motion.a>
        </div>

        {/* Info Cards - Updated with business details and locations */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20"
        >
          {/* Phone */}
          <div className="p-6 rounded-xl border border-border/30 bg-secondary/20">
            <Phone className="w-5 h-5 text-muted-foreground mb-4" />
            <h4 className="font-mono text-xs tracking-widest text-muted-foreground mb-2">PHONE</h4>
            <p className="font-serif text-lg">+91 {WHATSAPP_NUMBER}</p>
          </div>

          {/* Location */}
          <div className="p-6 rounded-xl border border-border/30 bg-secondary/20">
            <MapPin className="w-5 h-5 text-muted-foreground mb-4" />
            <h4 className="font-mono text-xs tracking-widest text-muted-foreground mb-2">LOCATIONS</h4>
            <p className="font-serif text-lg">Raipur & Bemetara</p>
          </div>

          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-xl border border-border/30 bg-secondary/20 hover:bg-secondary/40 transition-colors duration-300"
          >
            <Instagram className="w-5 h-5 text-muted-foreground mb-4" />
            <h4 className="font-mono text-xs tracking-widest text-muted-foreground mb-2">INSTAGRAM</h4>
            <p className="font-serif text-lg">@xyzphotography</p>
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex justify-center gap-8"
        >
          {["Instagram", "Facebook", "YouTube"].map((platform) => (
            <a
              key={platform}
              href="#"
              className="font-mono text-sm tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {platform}
            </a>
          ))}
        </motion.div>

        {/* Footer - Updated business name */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-32 pt-8 border-t border-border/30"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="font-mono text-xs text-muted-foreground">
              © 2025 XYZ Photography. All rights reserved.
            </span>
            <span className="font-mono text-xs text-muted-foreground">Crafted with passion</span>
          </div>
        </motion.footer>
      </div>
    </section>
  )
}
