import { WorkPageContent } from "@/components/work-page-content"
import { FloatingDock } from "@/components/floating-dock"
import { CustomCursor } from "@/components/custom-cursor"
import { ParticleBackground } from "@/components/particle-background"

export default function WorkPage() {
  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <CustomCursor />
      <ParticleBackground />
      <WorkPageContent />
      <FloatingDock />
    </main>
  )
}
