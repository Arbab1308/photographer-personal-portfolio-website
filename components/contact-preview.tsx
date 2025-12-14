"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import Link from "next/link"
import { ArrowRight, MessageCircle, MapPin } from "lucide-react"

const WHATSAPP_NUMBER = "9303795369"

export function ContactPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isButtonHovered, setIsButtonHovered] = useState(false)
  const [isWhatsAppHovered, setIsWhatsAppHovered] = useState(false)

  return (
    <section id="contact" className="relative py-32 px-6 z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground">GET IN TOUCH</span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mt-4 mb-8">Let&apos;s Create Together</h2>

          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-6">
            Have a special occasion coming up? Whether it&apos;s your dream wedding, a memorable pre-wedding shoot, or a
            family celebration, I&apos;d love to be part of your story.
          </p>

          {/* Location Info */}
          <div className="flex items-center justify-center gap-2 mb-12">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <span className="font-mono text-sm text-muted-foreground">Based in Raipur & Bemetara</span>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            {/* WhatsApp Quick Contact */}
            <motion.a
              href={`https://wa.me/91${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I'm interested in your photography services.")}`}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setIsWhatsAppHovered(true)}
              onMouseLeave={() => setIsWhatsAppHovered(false)}
              className="relative inline-flex items-center gap-3 px-8 py-4 border border-[#25D366]/50 rounded-full overflow-hidden group"
            >
              <motion.span
                className="absolute inset-0 bg-[#25D366]"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: isWhatsAppHovered ? 1 : 0, opacity: isWhatsAppHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                style={{ borderRadius: "9999px" }}
              />
              <MessageCircle
                className={`relative z-10 w-5 h-5 transition-colors duration-300 ${isWhatsAppHovered ? "text-white" : "text-[#25D366]"}`}
              />
              <span
                className={`relative z-10 font-mono text-sm tracking-widest transition-colors duration-300 ${isWhatsAppHovered ? "text-white" : "text-foreground"}`}
              >
                WHATSAPP
              </span>
            </motion.a>

            {/* Contact Page Button */}
            <Link href="/contact">
              <motion.div
                onMouseEnter={() => setIsButtonHovered(true)}
                onMouseLeave={() => setIsButtonHovered(false)}
                className="relative inline-flex items-center gap-3 px-8 py-4 border border-foreground/30 rounded-full overflow-hidden group cursor-pointer"
              >
                <motion.span
                  className="absolute inset-0 bg-foreground"
                  initial={{ x: "-100%" }}
                  animate={{ x: isButtonHovered ? "0%" : "-100%" }}
                  transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                />
                <span
                  className={`relative z-10 font-mono text-sm tracking-widest transition-colors duration-300 ${isButtonHovered ? "text-background" : "text-foreground"}`}
                >
                  BOOK A SESSION
                </span>
                <ArrowRight
                  className={`relative z-10 w-4 h-4 transition-all duration-300 ${isButtonHovered ? "text-background translate-x-1" : "text-foreground"}`}
                />
              </motion.div>
            </Link>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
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
