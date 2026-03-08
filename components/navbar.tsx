"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "next-themes"
import {
  Sun,
  Moon,
  Menu,
  X,
  Server,
  BookOpen,
  Workflow,
  Wrench,
  Route,
  Brain,
  Rocket,
  Briefcase,
  Home,
  Network,
  FlaskConical,
} from "lucide-react"

const navLinks = [
  { label: "Home", id: "home", icon: Home },
  { label: "DevOps", id: "what-is-devops", icon: BookOpen },
  { label: "Lifecycle", id: "lifecycle", icon: Workflow },
  { label: "Tools", id: "tools", icon: Wrench },
  { label: "Architecture", id: "architecture", icon: Network },
  { label: "Roadmap", id: "roadmap", icon: Route },
  { label: "Quiz", id: "quiz", icon: Brain },
  { label: "Lab", id: "live-lab", icon: FlaskConical },
  { label: "Project", id: "project", icon: Rocket },
  { label: "Career", id: "career", icon: Briefcase },
]

export function Navbar({
  activeSection,
  onSectionChange,
}: {
  activeSection: string
  onSectionChange: (id: string) => void
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleNav = (id: string) => {
    setMobileOpen(false)
    onSectionChange(id)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 bg-transparent"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
          {/* Logo */}
          <button
            onClick={() => handleNav("home")}
            className="flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Server className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground">
              DevOps<span className="text-primary">Hub</span>
            </span>
          </button>

          {/* Desktop Nav - Glass Pill Items */}
          <div className="hidden items-center gap-2 lg:flex">
            {navLinks.map((link) => {
              const Icon = link.icon
              const isActive = activeSection === link.id
              return (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`group relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "glass-pill-active"
                      : "glass-pill"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 transition-colors ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`} />
                  <span className={`whitespace-nowrap transition-colors ${isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full glass-pill-glow"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Theme toggle + Mobile menu */}
          <div className="flex items-center gap-2">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="glass-pill flex h-9 w-9 items-center justify-center rounded-full transition-all hover:scale-105"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 text-foreground" />
                ) : (
                  <Moon className="h-4 w-4 text-foreground" />
                )}
              </button>
            )}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="glass-pill flex h-9 w-9 items-center justify-center rounded-full lg:hidden"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? (
                <X className="h-4 w-4 text-foreground" />
              ) : (
                <Menu className="h-4 w-4 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass glow-border fixed top-16 right-4 left-4 z-50 rounded-2xl p-3 lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const Icon = link.icon
                const isActive = activeSection === link.id
                return (
                  <button
                    key={link.id}
                    onClick={() => handleNav(link.id)}
                    className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition-all ${
                      isActive
                        ? "glass-pill-active glass-pill-glow"
                        : "glass-pill"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                    <span className={isActive ? "text-foreground" : "text-muted-foreground"}>{link.label}</span>
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
