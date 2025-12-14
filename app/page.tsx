import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { GalleryPreview } from "@/components/gallery-preview"
import { ContactPreview } from "@/components/contact-preview"
import { FloatingDock } from "@/components/floating-dock"
import { CustomCursor } from "@/components/custom-cursor"
import { ParticleBackground } from "@/components/particle-background"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <CustomCursor />
      <ParticleBackground />
      <HeroSection />
      <AboutSection />
      <GalleryPreview />
      <ContactPreview />
      <FloatingDock />
    </main>
  )
}
