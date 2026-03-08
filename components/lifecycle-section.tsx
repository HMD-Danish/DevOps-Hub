"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import {
  ClipboardList,
  Code2,
  Hammer,
  TestTube,
  GitMerge,
  Rocket,
  Activity,
  MessageSquare,
} from "lucide-react"

const stages = [
  {
    icon: ClipboardList,
    label: "Plan",
    color: "#ef4444",
    description:
      "Define requirements, track tasks, and plan sprints using project management tools like Jira. This phase involves gathering stakeholder input and creating a product roadmap.",
  },
  {
    icon: Code2,
    label: "Develop",
    color: "#f97316",
    description:
      "Write application code collaboratively using version control systems like Git. Developers work on feature branches and submit pull requests for review.",
  },
  {
    icon: Hammer,
    label: "Build",
    color: "#eab308",
    description:
      "Compile source code into deployable artifacts using build tools like Maven or Gradle. This phase packages the application and resolves dependencies.",
  },
  {
    icon: TestTube,
    label: "Test",
    color: "#22c55e",
    description:
      "Run automated unit, integration, and end-to-end tests to catch bugs early. Quality gates ensure only stable code moves forward in the pipeline.",
  },
  {
    icon: GitMerge,
    label: "Integrate",
    color: "#06b6d4",
    description:
      "Merge code changes frequently into a shared repository. Continuous Integration servers automatically validate each merge with build and test cycles.",
  },
  {
    icon: Rocket,
    label: "Deploy",
    color: "#3b82f6",
    description:
      "Release the application to staging or production environments using automated deployment pipelines. Blue-green or canary strategies minimize risk.",
  },
  {
    icon: Activity,
    label: "Monitor",
    color: "#8b5cf6",
    description:
      "Track application performance, resource usage, and errors in real time using tools like Prometheus and Grafana. Set up alerts for anomalies.",
  },
  {
    icon: MessageSquare,
    label: "Feedback",
    color: "#ec4899",
    description:
      "Gather user feedback and operational metrics to inform the next planning cycle. This closes the loop, enabling continuous improvement.",
  },
]

export function LifecycleSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeStage, setActiveStage] = useState(0)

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
            SDLC Flow
          </span>
          <h2 className="mb-4 text-balance text-4xl font-bold text-foreground md:text-5xl">
            DevOps <span className="text-primary">Lifecycle</span>
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            The DevOps lifecycle is a continuous loop of planning, building,
            testing, deploying, and monitoring software.
          </p>
        </motion.div>

        {/* Circular Lifecycle Diagram */}
        <div className="mb-12 flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Circle diagram */}
          <div className="relative mx-auto w-full max-w-md flex-shrink-0">
            <svg viewBox="0 0 400 400" className="w-full">
              {stages.map((stage, i) => {
                const angle = (i / stages.length) * Math.PI * 2 - Math.PI / 2
                const cx = 200 + Math.cos(angle) * 150
                const cy = 200 + Math.sin(angle) * 150
                const isActive = i === activeStage

                return (
                  <g key={stage.label}>
                    {/* Connection line to next */}
                    {i < stages.length && (
                      <line
                        x1={cx}
                        y1={cy}
                        x2={
                          200 +
                          Math.cos(
                            ((i + 1) / stages.length) * Math.PI * 2 -
                              Math.PI / 2
                          ) *
                            150
                        }
                        y2={
                          200 +
                          Math.sin(
                            ((i + 1) / stages.length) * Math.PI * 2 -
                              Math.PI / 2
                          ) *
                            150
                        }
                        stroke={stage.color}
                        strokeWidth="1.5"
                        strokeOpacity="0.3"
                        strokeDasharray="4 4"
                      />
                    )}
                    {/* Node */}
                    <motion.circle
                      cx={cx}
                      cy={cy}
                      r={isActive ? 32 : 26}
                      fill={isActive ? stage.color : "transparent"}
                      stroke={stage.color}
                      strokeWidth="2"
                      className="cursor-pointer"
                      onClick={() => setActiveStage(i)}
                      whileHover={{ scale: 1.15 }}
                      animate={{
                        r: isActive ? 32 : 26,
                        fill: isActive ? stage.color : "transparent",
                      }}
                      transition={{ duration: 0.3 }}
                    />
                    <text
                      x={cx}
                      y={cy + 1}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="pointer-events-none select-none text-[11px] font-bold"
                      fill={isActive ? "#ffffff" : stage.color}
                    >
                      {stage.label}
                    </text>
                  </g>
                )
              })}
              {/* Center infinity symbol */}
              <text
                x="200"
                y="200"
                textAnchor="middle"
                dominantBaseline="central"
                className="text-2xl font-bold"
                fill="var(--primary)"
              >
                {"∞"}
              </text>
            </svg>
          </div>

          {/* Detail panel */}
          <div className="flex-1">
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="glass glow-border rounded-2xl p-6 md:p-8"
            >
              <div className="mb-4 flex items-center gap-4">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${stages[activeStage].color}20` }}
                >
                  {(() => {
                    const Icon = stages[activeStage].icon
                    return (
                      <Icon
                        className="h-7 w-7"
                        style={{ color: stages[activeStage].color }}
                      />
                    )
                  })()}
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Stage {activeStage + 1} of {stages.length}
                  </p>
                  <h3
                    className="text-2xl font-bold"
                    style={{ color: stages[activeStage].color }}
                  >
                    {stages[activeStage].label}
                  </h3>
                </div>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                {stages[activeStage].description}
              </p>

              <div className="mt-6 flex gap-2">
                {stages.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStage(i)}
                    className="h-2 flex-1 rounded-full transition-all"
                    style={{
                      backgroundColor:
                        i === activeStage ? s.color : "var(--border)",
                    }}
                    aria-label={`Go to ${s.label} stage`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
