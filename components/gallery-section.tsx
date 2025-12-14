"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

const galleryImages = [
  {
    src: "/fashion-photography-model-in-dramatic-lighting-bla.jpg",
    title: "VOGUE NOIR",
    category: "Fashion",
  },
  {
    src: "/street-photography-urban-city-night-neon-lights.jpg",
    title: "CITY PULSE",
    category: "Street",
  },
  {
    src: "/portrait-photography-woman-dramatic-shadows-artist.jpg",
    title: "SILENT ECHO",
    category: "Portrait",
  },
  {
    src: "/editorial-fashion-photography-high-contrast-moody.jpg",
    title: "EDITORIAL",
    category: "Fashion",
  },
  {
    src: "/cinematic-photography-person-silhouette-golden-hou.jpg",
    title: "GOLDEN HOUR",
    category: "Cinematic",
  },
  {
    src: "/minimalist-portrait-photography-studio-lighting.jpg",
    title: "ESSENCE",
    category: "Portrait",
  },
]

export function GallerySection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="gallery" className="relative py-32 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground">SELECTED WORK</span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mt-4">The Gallery</h2>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative aspect-[3/4] overflow-hidden bg-secondary rounded-sm cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Spotlight Effect */}
              <motion.div
                className="absolute inset-0 z-10 pointer-events-none"
                animate={{
                  background:
                    hoveredIndex === index
                      ? "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.06), transparent 40%)"
                      : "none",
                }}
              />

              {/* Image */}
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content */}
              <motion.div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <span className="font-mono text-xs tracking-widest text-muted-foreground">{image.category}</span>
                <h3 className="font-serif text-2xl mt-1">{image.title}</h3>
              </motion.div>

              {/* Border Animation */}
              <motion.div className="absolute inset-0 border border-foreground/0 group-hover:border-foreground/20 transition-colors duration-500 rounded-sm" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
