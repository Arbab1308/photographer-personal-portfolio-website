import { ContactPageContent } from "@/components/contact-page-content"
import { FloatingDock } from "@/components/floating-dock"
import { CustomCursor } from "@/components/custom-cursor"
import { ParticleBackground } from "@/components/particle-background"

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <CustomCursor />
      <ParticleBackground />
      <ContactPageContent />
      <FloatingDock />
    </main>
  )
}
