"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, RefreshCcw, Zap, Users, TrendingUp } from "lucide-react"

const benefits = [
  {
    icon: Zap,
    title: "Faster Delivery",
    description:
      "Automate build, test, and deployment processes to release software quickly and reliably.",
  },
  {
    icon: RefreshCcw,
    title: "Continuous Feedback",
    description:
      "Monitor production systems and gather real-time feedback to improve quality continuously.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Break down silos between development and operations teams for seamless communication.",
  },
  {
    icon: TrendingUp,
    title: "Scalability",
    description:
      "Infrastructure as Code and orchestration tools enable effortless horizontal and vertical scaling.",
  },
]

const comparison = [
  {
    traditional: "Manual deployments",
    devops: "Automated CI/CD pipelines",
  },
  {
    traditional: "Siloed teams",
    devops: "Cross-functional collaboration",
  },
  {
    traditional: "Infrequent releases",
    devops: "Continuous delivery",
  },
  {
    traditional: "Reactive monitoring",
    devops: "Proactive observability",
  },
  {
    traditional: "Manual testing",
    devops: "Automated test suites",
  },
]

function AnimatedCard({
  children,
  delay = 0,
}: {
  children: React.ReactNode
  delay?: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  )
}

export function WhatIsDevOps() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="px-4 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="glass mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-primary">
            Foundation
          </span>
          <h2 className="mb-4 text-balance text-4xl font-bold text-foreground md:text-5xl">
            What is <span className="text-primary">DevOps</span>?
          </h2>
          <p className="mx-auto max-w-3xl text-pretty text-lg text-muted-foreground">
            DevOps is a set of practices that combines software development (Dev)
            and IT operations (Ops). It aims to shorten the development lifecycle
            and deliver high-quality software continuously.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon
            return (
              <AnimatedCard key={benefit.title} delay={i * 0.1}>
                <div className="glass glow-border glass-hover group h-full rounded-2xl p-6 transition-all hover:scale-[1.02]">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </AnimatedCard>
            )
          })}
        </div>

        {/* Comparison Table */}
        <AnimatedCard delay={0.2}>
          <div className="glass glow-border rounded-2xl p-6 md:p-8">
            <h3 className="mb-6 text-center text-2xl font-bold text-foreground">
              Traditional vs DevOps Model
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="pb-4 text-left text-sm font-semibold text-muted-foreground">
                      Traditional
                    </th>
                    <th className="pb-4 text-center text-sm font-semibold text-muted-foreground">
                      &nbsp;
                    </th>
                    <th className="pb-4 text-right text-sm font-semibold text-primary">
                      DevOps
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, i) => (
                    <tr key={i} className="border-b border-border/50 last:border-0">
                      <td className="py-4 text-left text-sm text-muted-foreground">
                        {row.traditional}
                      </td>
                      <td className="py-4 text-center">
                        <ArrowRight className="mx-auto h-4 w-4 text-primary" />
                      </td>
                      <td className="py-4 text-right text-sm font-medium text-foreground">
                        {row.devops}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </AnimatedCard>
      </div>
    </section>
  )
}
