"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import {
  ClipboardList,
  GitBranch,
  Hammer,
  Play,
  Container,
  Boxes,
  FileCode2,
  Cloud,
  Activity,
} from "lucide-react"

type Tool = {
  name: string
  description: string
  usage: string
  stage: string
}

type ToolCategory = {
  category: string
  icon: typeof ClipboardList
  color: string
  tools: Tool[]
}

const toolCategories: ToolCategory[] = [
  {
    category: "Planning",
    icon: ClipboardList,
    color: "#ef4444",
    tools: [
      {
        name: "Jira",
        description:
          "Project management tool for tracking tasks, bugs, and sprints in agile development workflows.",
        usage: "Used by teams to plan sprints, assign tasks, and track project progress through the planning phase.",
        stage: "Planning",
      },
    ],
  },
  {
    category: "Version Control",
    icon: GitBranch,
    color: "#f97316",
    tools: [
      {
        name: "Git",
        description:
          "Distributed version control system for tracking changes in source code during development.",
        usage: "Every developer uses Git to manage code history, create branches, and collaborate on features.",
        stage: "Development",
      },
      {
        name: "GitHub",
        description:
          "Cloud-based Git hosting platform with collaboration features like pull requests and code reviews.",
        usage: "Hosts repositories, enables team collaboration through PRs, and integrates with CI/CD pipelines.",
        stage: "Development",
      },
    ],
  },
  {
    category: "Build",
    icon: Hammer,
    color: "#eab308",
    tools: [
      {
        name: "Maven",
        description:
          "Build automation tool primarily for Java projects, managing dependencies and project lifecycle.",
        usage: "Compiles code, resolves dependencies, runs tests, and packages applications into deployable artifacts.",
        stage: "Build",
      },
      {
        name: "Gradle",
        description:
          "Flexible build tool supporting multiple languages with Groovy/Kotlin DSL configuration.",
        usage: "Handles complex build logic, supports incremental builds, and integrates with CI servers.",
        stage: "Build",
      },
    ],
  },
  {
    category: "CI/CD",
    icon: Play,
    color: "#22c55e",
    tools: [
      {
        name: "Jenkins",
        description:
          "Open-source automation server for building, testing, and deploying software continuously.",
        usage: "Orchestrates the entire CI/CD pipeline with thousands of plugins for integration with any tool.",
        stage: "Integration & Deployment",
      },
      {
        name: "GitHub Actions",
        description:
          "CI/CD platform built into GitHub for automating build, test, and deployment workflows.",
        usage: "Define workflows in YAML files that trigger on events like pushes, PRs, or scheduled crons.",
        stage: "Integration & Deployment",
      },
    ],
  },
  {
    category: "Containerization",
    icon: Container,
    color: "#06b6d4",
    tools: [
      {
        name: "Docker",
        description:
          "Platform for building, shipping, and running applications inside lightweight, portable containers.",
        usage: "Packages applications with all dependencies for consistent environments from development to production.",
        stage: "Build & Deployment",
      },
    ],
  },
  {
    category: "Orchestration",
    icon: Boxes,
    color: "#3b82f6",
    tools: [
      {
        name: "Kubernetes",
        description:
          "Container orchestration platform for automating deployment, scaling, and management of containerized apps.",
        usage: "Manages clusters of containers at scale, handles load balancing, self-healing, and rolling updates.",
        stage: "Deployment & Operations",
      },
    ],
  },
  {
    category: "Infrastructure as Code",
    icon: FileCode2,
    color: "#8b5cf6",
    tools: [
      {
        name: "Terraform",
        description:
          "Infrastructure as Code tool for provisioning and managing cloud infrastructure declaratively.",
        usage: "Define infrastructure in HCL files, plan changes, and apply them consistently across environments.",
        stage: "Infrastructure",
      },
      {
        name: "Ansible",
        description:
          "Agentless configuration management and automation tool using YAML playbooks.",
        usage: "Automates server configuration, application deployment, and orchestration without installing agents.",
        stage: "Configuration",
      },
    ],
  },
  {
    category: "Cloud",
    icon: Cloud,
    color: "#ec4899",
    tools: [
      {
        name: "AWS",
        description:
          "Amazon Web Services is the leading cloud platform offering 200+ services for compute, storage, and more.",
        usage: "Hosts applications on EC2, stores data in S3, manages databases with RDS, and much more.",
        stage: "Infrastructure & Deployment",
      },
      {
        name: "Azure",
        description:
          "Microsoft cloud platform with deep integration for enterprise workloads and .NET applications.",
        usage: "Provides VMs, Kubernetes service (AKS), DevOps pipelines, and enterprise identity management.",
        stage: "Infrastructure & Deployment",
      },
    ],
  },
  {
    category: "Monitoring",
    icon: Activity,
    color: "#f43f5e",
    tools: [
      {
        name: "Prometheus",
        description:
          "Open-source monitoring system with a time-series database and powerful query language (PromQL).",
        usage: "Collects metrics from services, stores them efficiently, and triggers alerts based on conditions.",
        stage: "Monitoring",
      },
      {
        name: "Grafana",
        description:
          "Visualization and analytics platform for creating dashboards from various data sources.",
        usage: "Creates beautiful real-time dashboards to visualize metrics from Prometheus and other sources.",
        stage: "Monitoring",
      },
    ],
  },
]

export function ToolsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState(0)
  const [activeTool, setActiveTool] = useState(0)

  const currentCategory = toolCategories[activeCategory]
  const currentTool = currentCategory.tools[activeTool]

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
            Toolchain
          </span>
          <h2 className="mb-4 text-balance text-4xl font-bold text-foreground md:text-5xl">
            DevOps <span className="text-primary">Tools</span> by Stage
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            Explore the essential tools used at each stage of the DevOps
            pipeline and understand how they fit together.
          </p>
        </motion.div>

        {/* Category Pills */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {toolCategories.map((cat, i) => {
            const Icon = cat.icon
            return (
              <button
                key={cat.category}
                onClick={() => {
                  setActiveCategory(i)
                  setActiveTool(0)
                }}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                  i === activeCategory
                    ? "text-primary-foreground"
                    : "glass text-muted-foreground hover:text-foreground"
                }`}
                style={
                  i === activeCategory
                    ? { backgroundColor: cat.color }
                    : undefined
                }
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{cat.category}</span>
              </button>
            )
          })}
        </div>

        {/* Tool Detail */}
        <motion.div
          key={`${activeCategory}-${activeTool}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass glow-border rounded-2xl p-6 md:p-8"
        >
          <div className="flex flex-col gap-8 md:flex-row">
            <div className="flex-1">
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: `${currentCategory.color}20`,
                  }}
                >
                  {(() => {
                    const Icon = currentCategory.icon
                    return (
                      <Icon
                        className="h-6 w-6"
                        style={{ color: currentCategory.color }}
                      />
                    )
                  })()}
                </div>
                <div>
                  <p
                    className="text-sm font-medium"
                    style={{ color: currentCategory.color }}
                  >
                    {currentCategory.category}
                  </p>
                  <h3 className="text-2xl font-bold text-foreground">
                    {currentTool.name}
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="mb-1 text-sm font-semibold text-foreground">
                    What it does
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {currentTool.description}
                  </p>
                </div>
                <div>
                  <h4 className="mb-1 text-sm font-semibold text-foreground">
                    Why it is used
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {currentTool.usage}
                  </p>
                </div>
                <div>
                  <h4 className="mb-1 text-sm font-semibold text-foreground">
                    Where it fits in SDLC
                  </h4>
                  <span
                    className="inline-flex rounded-lg px-3 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: `${currentCategory.color}20`,
                      color: currentCategory.color,
                    }}
                  >
                    {currentTool.stage}
                  </span>
                </div>
              </div>
            </div>

            {/* Tool selector within category */}
            {currentCategory.tools.length > 1 && (
              <div className="flex flex-row gap-2 md:flex-col">
                {currentCategory.tools.map((tool, i) => (
                  <button
                    key={tool.name}
                    onClick={() => setActiveTool(i)}
                    className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                      i === activeTool
                        ? "text-primary-foreground"
                        : "glass text-muted-foreground hover:text-foreground"
                    }`}
                    style={
                      i === activeTool
                        ? { backgroundColor: currentCategory.color }
                        : undefined
                    }
                  >
                    {tool.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
