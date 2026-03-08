"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import {
  GitBranch,
  Play,
  Container,
  Boxes,
  Cloud,
  CheckCircle2,
} from "lucide-react"

const steps = [
  {
    step: 1,
    icon: GitBranch,
    title: "Source Code Management with Git",
    description:
      "Developers push code to a GitHub repository. The main branch is protected with branch rules. Feature branches are created for new work, and pull requests are submitted for code review before merging.",
    commands: [
      "git checkout -b feature/login",
      "git add . && git commit -m 'Add login feature'",
      "git push origin feature/login",
    ],
    color: "#f97316",
  },
  {
    step: 2,
    icon: Play,
    title: "CI/CD Pipeline with Jenkins",
    description:
      "Jenkins detects the code change via a webhook. It triggers the pipeline defined in a Jenkinsfile which runs build, test, and deployment stages automatically. Quality gates ensure only stable code proceeds.",
    commands: [
      "pipeline { agent any; stages { stage('Build') { ... } } }",
      "// Automated tests run on every commit",
      "// Build artifacts are archived on success",
    ],
    color: "#22c55e",
  },
  {
    step: 3,
    icon: Container,
    title: "Containerization with Docker",
    description:
      "The application is packaged into a Docker container using a multi-stage Dockerfile. The image is built with all dependencies included, ensuring consistent behavior across all environments from dev to production.",
    commands: [
      "docker build -t myapp:v1.0 .",
      "docker tag myapp:v1.0 registry/myapp:v1.0",
      "docker push registry/myapp:v1.0",
    ],
    color: "#06b6d4",
  },
  {
    step: 4,
    icon: Boxes,
    title: "Orchestration with Kubernetes",
    description:
      "Kubernetes pulls the Docker image and deploys it across the cluster. Deployments manage replicas, Services expose the application, and Ingress routes external traffic. Rolling updates ensure zero downtime.",
    commands: [
      "kubectl apply -f deployment.yaml",
      "kubectl apply -f service.yaml",
      "kubectl rollout status deployment/myapp",
    ],
    color: "#3b82f6",
  },
  {
    step: 5,
    icon: Cloud,
    title: "Cloud Deployment on AWS",
    description:
      "The Kubernetes cluster runs on AWS EKS (Elastic Kubernetes Service). Infrastructure is provisioned with Terraform, including VPC, subnets, security groups, and the EKS cluster itself. Logs flow to CloudWatch.",
    commands: [
      "terraform init && terraform plan",
      "terraform apply -auto-approve",
      "aws eks update-kubeconfig --name my-cluster",
    ],
    color: "#8b5cf6",
  },
]

export function ProjectExample() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="px-4 py-24 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="glass mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-primary">
            Hands-On
          </span>
          <h2 className="mb-4 text-balance text-4xl font-bold text-foreground md:text-5xl">
            Real <span className="text-primary">Project</span> Example
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            See how a web application is deployed end-to-end using Git, Jenkins,
            Docker, Kubernetes, and AWS.
          </p>
        </motion.div>

        <div className="relative space-y-6">
          {/* Timeline line */}
          <div className="absolute top-0 bottom-0 left-6 w-px bg-border md:left-8" />

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative flex gap-4 md:gap-6"
              >
                {/* Step number */}
                <div
                  className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl md:h-16 md:w-16"
                  style={{
                    backgroundColor: `${step.color}20`,
                    border: `1px solid ${step.color}40`,
                  }}
                >
                  <Icon className="h-6 w-6" style={{ color: step.color }} />
                </div>

                <div className="glass glow-border flex-1 rounded-2xl p-5 md:p-6">
                  <div className="mb-1 flex items-center gap-2">
                    <span
                      className="text-xs font-bold"
                      style={{ color: step.color }}
                    >
                      Step {step.step}
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>

                  {/* Code block */}
                  <div className="overflow-hidden rounded-xl bg-background/50">
                    <div className="flex items-center gap-1.5 border-b border-border px-4 py-2">
                      <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                      <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                      <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
                      <span className="ml-2 text-[10px] text-muted-foreground">
                        terminal
                      </span>
                    </div>
                    <div className="p-4">
                      {step.commands.map((cmd, j) => (
                        <div
                          key={j}
                          className="flex items-start gap-2 font-mono text-xs"
                        >
                          <span className="select-none text-primary">$</span>
                          <span className="text-muted-foreground">{cmd}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5">
                    <CheckCircle2
                      className="h-3.5 w-3.5"
                      style={{ color: step.color }}
                    />
                    <span className="text-xs text-muted-foreground">
                      Pipeline stage complete
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
