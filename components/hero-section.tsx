"use client"

import { motion } from "framer-motion"
import { ArrowDown, GitBranch, Container, Cloud, Activity } from "lucide-react"

const floatingIcons = [
  { icon: GitBranch, delay: 0, x: -120, y: -80 },
  { icon: Container, delay: 0.3, x: 140, y: -60 },
  { icon: Cloud, delay: 0.6, x: -100, y: 60 },
  { icon: Activity, delay: 0.9, x: 120, y: 80 },
]

export function HeroSection({ onNavigate }: { onNavigate?: (id: string) => void }) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      {/* Floating icons */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {floatingIcons.map((item, i) => {
          const Icon = item.icon
          return (
            <motion.div
              key={i}
              className="glass absolute rounded-2xl p-3"
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 0.6,
                scale: 1,
                x: item.x,
                y: item.y,
              }}
              transition={{
                delay: item.delay + 0.5,
                duration: 0.8,
                type: "spring",
              }}
            >
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Icon className="h-6 w-6 text-primary" />
              </motion.div>
            </motion.div>
          )
        })}
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-primary">
            <Activity className="h-3.5 w-3.5" />
            Open Source Learning Platform
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mb-6 text-balance text-5xl font-bold tracking-tight text-foreground md:text-7xl"
        >
          Master{" "}
          <span className="text-primary">DevOps</span>
          <br />
          {"& Infrastructure"}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mb-10 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl"
        >
          Learn CI/CD pipelines, containerization, cloud infrastructure, and
          automation. Your comprehensive guide from beginner to advanced DevOps
          engineering.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            onClick={() => onNavigate?.("what-is-devops")}
            className="glass glow-border rounded-2xl px-8 py-3 font-semibold text-primary transition-all hover:scale-105 hover:bg-primary hover:text-primary-foreground"
          >
            Start Learning
          </button>
          <button
            onClick={() => onNavigate?.("quiz")}
            className="glass rounded-2xl px-8 py-3 font-semibold text-foreground transition-all hover:scale-105 hover:bg-glass-hover"
          >
            Take the Quiz
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="mx-auto h-5 w-5 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
