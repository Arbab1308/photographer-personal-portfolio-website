"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const previewImages = [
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
    src: "/cinematic-photography-person-silhouette-golden-hou.jpg",
    title: "GOLDEN HOUR",
    category: "Cinematic",
  },
]

export function GalleryPreview() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [isButtonHovered, setIsButtonHovered] = useState(false)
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
          className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground">SELECTED WORK</span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mt-4">The Gallery</h2>
          </div>

          {/* View Gallery Button */}
          <Link href="/work">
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
                VIEW GALLERY
              </span>
              <ArrowRight
                className={`relative z-10 w-4 h-4 transition-all duration-300 ${isButtonHovered ? "text-background translate-x-1" : "text-foreground"}`}
              />
            </motion.div>
          </Link>
        </motion.div>

        {/* Preview Grid - 4 images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {previewImages.map((image, index) => (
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
                <h3 className="font-serif text-xl mt-1">{image.title}</h3>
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
