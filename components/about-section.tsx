"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useInView } from "framer-motion"
import { MapPin } from "lucide-react"

const services = ["Wedding", "Pre-Wedding", "Portrait", "Fashion", "Events"]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % services.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="about" className="relative py-32 px-6 z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          {/* Left Column */}
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground">ABOUT</span>
            <h2 className="font-serif text-4xl sm:text-5xl mt-4 mb-8">The Vision</h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Namaste! I&apos;m Lakshya Parmar, a passionate photographer dedicated to capturing life&apos;s most
              precious moments. I own <span className="text-foreground font-medium">XYZ Photography</span>, specializing
              in wedding and portrait photography that tells your unique story through stunning visuals preserving
              emotions, traditions, and celebrations.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              From grand Indian weddings with their vibrant colors and rich customs, to intimate pre-wedding shoots and
              heartfelt family portraits, I bring creativity and heart to every frame. My mission is to create timeless
              memories that you and your loved ones will cherish for generations.
            </p>

            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span className="font-mono text-sm">Based in Raipur & Bemetara</span>
            </div>
          </div>

          {/* Right Column - Services */}
          <div className="relative">
            <div className="mb-8">
              <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground">I SHOOT</span>
            </div>

            {/* Rotating Text */}
            <div className="relative h-24 overflow-hidden">
              {services.map((service, index) => (
                <motion.div
                  key={service}
                  initial={{ y: 100, opacity: 0 }}
                  animate={{
                    y: currentIndex === index ? 0 : currentIndex > index ? -100 : 100,
                    opacity: currentIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.5, ease: [0.6, 0.01, 0.05, 0.95] }}
                  className="absolute inset-0"
                >
                  <span className="font-serif text-6xl sm:text-7xl md:text-8xl font-medium text-foreground/90">
                    {service}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Progress Dots */}
            <div className="flex gap-2 mt-8">
              {services.map((_, index) => (
                <button key={index} onClick={() => setCurrentIndex(index)} className="group p-1">
                  <div
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      currentIndex === index ? "bg-foreground w-6" : "bg-foreground/30 group-hover:bg-foreground/50"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="grid grid-cols-3 gap-8 mt-16"
            >
              {[
                { value: "12+", label: "Years" },
                { value: "500+", label: "Projects" },
                { value: "50+", label: "Awards" },
              ].map((stat, index) => (
                <div key={index}>
                  <div className="font-serif text-3xl sm:text-4xl">{stat.value}</div>
                  <div className="font-mono text-xs tracking-widest text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
