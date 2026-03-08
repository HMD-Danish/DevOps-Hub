"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import {
  Users,
  Target,
  Briefcase,
  DollarSign,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react"

const whoCanEnter = [
  "Software developers wanting to expand into operations",
  "System administrators looking to modernize their skills",
  "IT professionals seeking career growth",
  "Fresh graduates with a passion for automation",
  "QA engineers interested in CI/CD and test automation",
  "Network engineers moving to cloud infrastructure",
]

const requiredSkills = [
  { skill: "Linux & CLI", level: 90 },
  { skill: "Networking", level: 75 },
  { skill: "Git & CI/CD", level: 85 },
  { skill: "Docker & K8s", level: 80 },
  { skill: "Cloud (AWS/Azure)", level: 80 },
  { skill: "Scripting (Bash/Python)", level: 70 },
  { skill: "Monitoring", level: 65 },
  { skill: "IaC (Terraform)", level: 70 },
]

const jobRoles = [
  {
    title: "DevOps Engineer",
    desc: "Build and maintain CI/CD pipelines and infrastructure",
    salary: "$90K - $150K",
  },
  {
    title: "SRE (Site Reliability Engineer)",
    desc: "Ensure reliability, scalability, and performance of services",
    salary: "$110K - $170K",
  },
  {
    title: "Cloud Engineer",
    desc: "Design and manage cloud infrastructure on AWS/Azure/GCP",
    salary: "$100K - $160K",
  },
  {
    title: "Platform Engineer",
    desc: "Build internal developer platforms for self-service",
    salary: "$120K - $180K",
  },
  {
    title: "Infrastructure Engineer",
    desc: "Manage servers, networking, and infrastructure at scale",
    salary: "$95K - $145K",
  },
  {
    title: "Release Manager",
    desc: "Coordinate and manage software release processes",
    salary: "$85K - $130K",
  },
]

export function CareerSection() {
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
            Careers
          </span>
          <h2 className="mb-4 text-balance text-4xl font-bold text-foreground md:text-5xl">
            DevOps <span className="text-primary">Career</span> Path
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            Explore career opportunities, required skills, and salary ranges in
            the DevOps ecosystem.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Who Can Enter */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass glow-border rounded-2xl p-6"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                Who Can Enter DevOps?
              </h3>
            </div>
            <ul className="space-y-3">
              {whoCanEnter.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <ArrowUpRight className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Required Skills */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass glow-border rounded-2xl p-6"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                Required Skills
              </h3>
            </div>
            <div className="space-y-4">
              {requiredSkills.map((item, i) => (
                <motion.div
                  key={item.skill}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
                >
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">
                      {item.skill}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.level}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-border">
                    <motion.div
                      className="h-full rounded-full bg-primary"
                      initial={{ width: 0 }}
                      animate={
                        isInView ? { width: `${item.level}%` } : { width: 0 }
                      }
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Job Roles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Briefcase className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground">
              Job Roles & Salary Overview
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {jobRoles.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="glass glow-border glass-hover group rounded-2xl p-5 transition-all hover:scale-[1.02]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="font-semibold text-foreground">{role.title}</h4>
                  <GraduationCap className="h-4 w-4 text-primary" />
                </div>
                <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
                  {role.desc}
                </p>
                <div className="flex items-center gap-1.5">
                  <DollarSign className="h-4 w-4 text-primary" />
                  <span className="text-sm font-bold text-primary">
                    {role.salary}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
