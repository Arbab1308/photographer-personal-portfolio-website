"use client"

import { useState, useRef } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import Image from "next/image"

const categories = [
  { id: "all", label: "All Work" },
  { id: "wedding", label: "Wedding" },
  { id: "pre-wedding", label: "Pre-Wedding" },
  { id: "casual", label: "Casual Shoots" },
  { id: "portrait", label: "Portraits" },
  { id: "fashion", label: "Fashion" },
]

const workItems = [
  {
    src: "/elegant-wedding-photography-bride-and-groom.jpg",
    title: "ETERNAL VOWS",
    category: "wedding",
    description: "A timeless celebration of love",
  },
  {
    src: "/romantic-pre-wedding-couple-photoshoot-sunset.jpg",
    title: "GOLDEN PROMISE",
    category: "pre-wedding",
    description: "Sunset romance in the hills",
  },
  {
    src: "/casual-outdoor-photography-friends-laughing.jpg",
    title: "PURE JOY",
    category: "casual",
    description: "Candid moments of happiness",
  },
  {
    src: "/dramatic-portrait-photography-artistic-lighting.jpg",
    title: "SILENT ECHO",
    category: "portrait",
    description: "The art of expression",
  },
  {
    src: "/fashion-photography-model-editorial-style.jpg",
    title: "VOGUE NOIR",
    category: "fashion",
    description: "High fashion editorial",
  },
  {
    src: "/indian-wedding-photography-traditional-ceremony.jpg",
    title: "SACRED UNION",
    category: "wedding",
    description: "Traditional ceremonies captured",
  },
  {
    src: "/pre-wedding-photoshoot-beach-romantic.jpg",
    title: "SEASIDE DREAMS",
    category: "pre-wedding",
    description: "Love by the ocean",
  },
  {
    src: "/casual-street-photography-urban-lifestyle.jpg",
    title: "URBAN STORIES",
    category: "casual",
    description: "City life captured naturally",
  },
  {
    src: "/minimalist-portrait-studio-black-white.jpg",
    title: "ESSENCE",
    category: "portrait",
    description: "Minimalist studio work",
  },
  {
    src: "/fashion-photography-outdoor-natural-light-model.jpg",
    title: "GOLDEN HOUR",
    category: "fashion",
    description: "Natural light fashion",
  },
  {
    src: "/wedding-reception-photography-dancing-celebration.jpg",
    title: "CELEBRATION",
    category: "wedding",
    description: "The joy of reception",
  },
  {
    src: "/pre-wedding-palace-heritage-photoshoot-couple.jpg",
    title: "ROYAL AFFAIR",
    category: "pre-wedding",
    description: "Heritage palace session",
  },
]

export function WorkPageContent() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const filteredWork =
    activeCategory === "all" ? workItems : workItems.filter((item) => item.category === activeCategory)

  return (
    <section className="relative py-32 px-6 z-10 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground">PORTFOLIO</span>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl mt-4">My Work</h1>
          <p className="text-muted-foreground mt-6 max-w-2xl leading-relaxed">
            Every frame tells a story. From intimate weddings to bold fashion editorials, explore the moments I&apos;ve
            had the privilege to capture.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-16"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`relative px-6 py-3 font-mono text-xs tracking-widest rounded-full border transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-foreground text-background border-foreground"
                  : "bg-transparent text-muted-foreground border-border/50 hover:border-foreground/50 hover:text-foreground"
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredWork.map((item, index) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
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
                  src={item.src || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content */}
                <motion.div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                    {categories.find((c) => c.id === item.category)?.label}
                  </span>
                  <h3 className="font-serif text-2xl mt-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
                </motion.div>

                {/* Border Animation */}
                <motion.div className="absolute inset-0 border border-foreground/0 group-hover:border-foreground/20 transition-colors duration-500 rounded-sm" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredWork.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <p className="text-muted-foreground font-mono text-sm">No work found in this category yet.</p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
