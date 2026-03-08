"use client"

import { useState, useCallback } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { WhatIsDevOps } from "@/components/what-is-devops"
import { LifecycleSection } from "@/components/lifecycle-section"
import { ToolsSection } from "@/components/tools-section"
import { ArchitectureSection } from "@/components/architecture-section"
import { RoadmapSection } from "@/components/roadmap-section"
import { QuizSection } from "@/components/quiz-section"
import { ProjectExample } from "@/components/project-example"
import { CareerSection } from "@/components/career-section"
import { PipelineSimulator } from "@/components/pipeline-simulator"
import { Footer } from "@/components/footer"

const sections: Record<string, React.ComponentType<{ onNavigate?: (id: string) => void }>> = {
  home: HeroSection,
  "what-is-devops": WhatIsDevOps,
  lifecycle: LifecycleSection,
  tools: ToolsSection,
  architecture: ArchitectureSection,
  roadmap: RoadmapSection,
  quiz: QuizSection,
  "live-lab": PipelineSimulator,
  project: ProjectExample,
  career: CareerSection,
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("home")

  const handleSectionChange = useCallback((id: string) => {
    setActiveSection(id)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const ActiveComponent = sections[activeSection]

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <Navbar activeSection={activeSection} onSectionChange={handleSectionChange} />
      <div className="pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <ActiveComponent onNavigate={handleSectionChange} />
          </motion.div>
        </AnimatePresence>
      </div>
      <Footer />
    </main>
  )
}
