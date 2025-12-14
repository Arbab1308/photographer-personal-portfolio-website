"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Home, Images, User, Mail } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const dockItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Images, label: "Work", href: "/work" },
  { icon: User, label: "About", href: "/#about" },
  { icon: Mail, label: "Contact", href: "/contact" },
]

export function FloatingDock() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const pathname = usePathname()

  const handleClick = (href: string) => {
    // Handle anchor links on the same page
    if (href.startsWith("/#")) {
      const element = document.querySelector(href.substring(1))
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.8, ease: [0.6, 0.01, 0.05, 0.95] }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="flex items-center gap-2 px-4 py-3 bg-secondary/80 backdrop-blur-xl border border-border/50 rounded-full shadow-2xl">
        {dockItems.map((item, index) => {
          const Icon = item.icon
          const isHovered = hoveredIndex === index
          const isActive = pathname === item.href || (item.href === "/" && pathname === "/")

          return (
            <Link key={item.label} href={item.href} onClick={() => handleClick(item.href)}>
              <motion.div
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`relative flex items-center justify-center p-3 rounded-full transition-colors duration-200 ${
                  isActive ? "bg-foreground/20" : "hover:bg-foreground/10"
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-foreground text-background text-xs font-mono rounded whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                <Icon
                  className={`w-5 h-5 transition-colors duration-200 ${
                    isActive ? "text-foreground" : isHovered ? "text-foreground" : "text-muted-foreground"
                  }`}
                />
              </motion.div>
            </Link>
          )
        })}
      </div>
    </motion.nav>
  )
}
