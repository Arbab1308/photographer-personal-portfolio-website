"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const name = "LAKSHYA PARMAR"
  const subtitle = "Visual Storyteller"

  const letterVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.05,
        duration: 0.8,
        ease: [0.6, 0.01, 0.05, 0.95],
      },
    }),
  }

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center px-6 z-10">
      <AnimatePresence>
        {mounted && (
          <div className="text-center">
            {/* Main Name */}
            <div className="overflow-hidden mb-4">
              <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-medium tracking-tight">
                {name.split("").map((char, i) => (
                  <motion.span
                    key={i}
                    custom={i}
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    className="inline-block"
                    style={{ marginRight: char === " " ? "0.3em" : "0" }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </h1>
            </div>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="overflow-hidden"
            >
              <p className="font-mono text-sm sm:text-base tracking-[0.3em] text-muted-foreground uppercase">
                {subtitle}
              </p>
            </motion.div>

            {/* Decorative Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.2, duration: 1.2, ease: [0.6, 0.01, 0.05, 0.95] }}
              className="w-24 h-px bg-foreground/30 mx-auto mt-8"
            />

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="absolute bottom-12 left-1/2 -translate-x-1/2"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2, ease: "easeInOut" }}
                className="flex flex-col items-center gap-2"
              >
                <span className="font-mono text-xs tracking-widest text-muted-foreground">SCROLL</span>
                <div className="w-px h-8 bg-gradient-to-b from-foreground/50 to-transparent" />
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
