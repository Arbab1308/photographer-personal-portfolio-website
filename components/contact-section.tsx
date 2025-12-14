"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isHovered, setIsHovered] = useState(false)

  const email = "lakshyaparmar@photography.com"

  return (
    <section id="contact" className="relative py-32 px-6 z-10 min-h-screen flex items-center">
      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground">GET IN TOUCH</span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mt-4 mb-8">Let&apos;s Create Together</h2>

          <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-12">
            Have a special occasion coming up? Whether it&apos;s your dream wedding, a memorable pre-wedding shoot, or a
            family celebration, I&apos;d love to be part of your story. Let&apos;s connect and create something
            beautiful together.
          </p>

          {/* Magnetic Button */}
          <motion.a
            href={`mailto:${email}`}
            className="relative inline-flex items-center justify-center px-12 py-5 border border-foreground/30 rounded-full overflow-hidden group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              className="absolute inset-0 bg-foreground"
              initial={{ y: "100%" }}
              animate={{ y: isHovered ? "0%" : "100%" }}
              transition={{ duration: 0.3 }}
            />
            <span
              className={`relative font-mono text-sm tracking-widest transition-colors duration-300 ${isHovered ? "text-background" : "text-foreground"}`}
            >
              SAY HELLO
            </span>
          </motion.a>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex justify-center gap-8 mt-16"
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

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-8"
          >
            <a
              href={`mailto:${email}`}
              className="font-mono text-xs tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {email}
            </a>
          </motion.div>
        </motion.div>

        {/* Footer - Updated name */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-32 pt-8 border-t border-border/30"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="font-mono text-xs text-muted-foreground">© 2025 Lakshya Parmar. All rights reserved.</span>
            <span className="font-mono text-xs text-muted-foreground">Crafted with passion</span>
          </div>
        </motion.footer>
      </div>
    </section>
  )
}
