"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { CheckCircle2, XCircle, Trophy, RotateCcw } from "lucide-react"

type Question = {
  question: string
  options: string[]
  correct: number
  explanation: string
}

const quizData: Record<string, Question[]> = {
  Beginner: [
    { question: "What does CI stand for in CI/CD?", options: ["Continuous Integration", "Continuous Installation", "Code Inspection", "Central Intelligence"], correct: 0, explanation: "CI stands for Continuous Integration - the practice of automatically integrating code changes frequently." },
    { question: "Which tool is used for version control?", options: ["Docker", "Git", "Kubernetes", "Terraform"], correct: 1, explanation: "Git is the most widely used distributed version control system for tracking changes in source code." },
    { question: "What is Docker primarily used for?", options: ["Monitoring", "Containerization", "Load Balancing", "DNS Management"], correct: 1, explanation: "Docker packages applications into lightweight, portable containers that run consistently across environments." },
    { question: "What does CD stand for in CI/CD?", options: ["Continuous Delivery/Deployment", "Code Deployment", "Central Distribution", "Change Detection"], correct: 0, explanation: "CD stands for Continuous Delivery (or Deployment) - automating the release process after integration." },
    { question: "Which operating system is most commonly used for servers?", options: ["Windows", "macOS", "Linux", "Android"], correct: 2, explanation: "Linux powers the vast majority of servers due to its stability, security, and open-source nature." },
    { question: "What is a Dockerfile?", options: ["A database schema", "Instructions to build a Docker image", "A network configuration", "A log file"], correct: 1, explanation: "A Dockerfile contains instructions for building a Docker image layer by layer." },
    { question: "What protocol does HTTPS use?", options: ["FTP", "SSH", "TLS/SSL", "SMTP"], correct: 2, explanation: "HTTPS uses TLS/SSL encryption to secure HTTP communications." },
    { question: "What is a pull request?", options: ["Downloading code", "A request to merge code changes", "A server restart", "A database query"], correct: 1, explanation: "A pull request is a proposal to merge code changes into a branch, enabling code review." },
    { question: "Which command creates a new Git branch?", options: ["git push", "git branch", "git merge", "git clone"], correct: 1, explanation: "The 'git branch' command creates a new branch for isolated development." },
    { question: "What is YAML commonly used for in DevOps?", options: ["Styling web pages", "Configuration files", "Database queries", "Image processing"], correct: 1, explanation: "YAML is the standard format for CI/CD pipeline configs, Kubernetes manifests, and Ansible playbooks." },
    { question: "What is a container registry?", options: ["A server room", "A storage for container images", "A monitoring tool", "A CI/CD pipeline"], correct: 1, explanation: "A container registry stores and distributes Docker container images." },
    { question: "What does DNS stand for?", options: ["Data Network Service", "Domain Name System", "Dynamic Node Scaling", "Distributed Network Stack"], correct: 1, explanation: "DNS (Domain Name System) translates human-readable domain names to IP addresses." },
    { question: "Which command starts a Docker container?", options: ["docker build", "docker run", "docker push", "docker pull"], correct: 1, explanation: "The 'docker run' command creates and starts a new container from an image." },
    { question: "What is the purpose of a load balancer?", options: ["Store data", "Distribute network traffic", "Write code", "Monitor logs"], correct: 1, explanation: "A load balancer distributes incoming traffic across multiple servers for reliability and performance." },
    { question: "What is SSH used for?", options: ["Web browsing", "Secure remote server access", "Sending emails", "File compression"], correct: 1, explanation: "SSH (Secure Shell) provides encrypted remote access to servers and systems." },
    { question: "What is an API?", options: ["A programming language", "Application Programming Interface", "A deployment tool", "A testing framework"], correct: 1, explanation: "An API defines how software components communicate and interact with each other." },
    { question: "What does the 'git clone' command do?", options: ["Deletes a repository", "Copies a repository locally", "Merges branches", "Creates a tag"], correct: 1, explanation: "Git clone creates a local copy of a remote repository." },
    { question: "What is a microservice?", options: ["A small server", "An independently deployable service", "A tiny database", "A monitoring agent"], correct: 1, explanation: "A microservice is a small, independently deployable service that focuses on a specific business capability." },
    { question: "What file format do Docker Compose files use?", options: ["JSON", "XML", "YAML", "TOML"], correct: 2, explanation: "Docker Compose files use YAML format to define multi-container applications." },
    { question: "What is the default port for HTTP?", options: ["443", "22", "80", "3000"], correct: 2, explanation: "HTTP uses port 80 by default, while HTTPS uses port 443." },
  ],
  Intermediate: [
    { question: "What is Kubernetes primarily used for?", options: ["Version control", "Container orchestration", "Code compilation", "Database management"], correct: 1, explanation: "Kubernetes automates deployment, scaling, and management of containerized applications." },
    { question: "What is Infrastructure as Code (IaC)?", options: ["Writing HTML", "Managing infrastructure through code", "Coding interviews", "Manual server setup"], correct: 1, explanation: "IaC manages and provisions infrastructure through machine-readable configuration files." },
    { question: "What is a Kubernetes Pod?", options: ["A deployment tool", "The smallest deployable unit", "A monitoring metric", "A network protocol"], correct: 1, explanation: "A Pod is the smallest deployable unit in Kubernetes, containing one or more containers." },
    { question: "What does Terraform use to define infrastructure?", options: ["Python", "HCL", "Java", "SQL"], correct: 1, explanation: "Terraform uses HashiCorp Configuration Language (HCL) to define infrastructure declaratively." },
    { question: "What is a Jenkins pipeline?", options: ["A data stream", "An automated CI/CD workflow", "A network cable", "A Docker volume"], correct: 1, explanation: "A Jenkins pipeline defines the entire CI/CD process as code using Jenkinsfile." },
    { question: "What is blue-green deployment?", options: ["Color-coding logs", "Running two production environments", "A monitoring strategy", "A Git branching model"], correct: 1, explanation: "Blue-green deployment maintains two identical environments, switching traffic between them for zero-downtime releases." },
    { question: "What is Prometheus used for?", options: ["Building containers", "Metrics collection and monitoring", "Code deployment", "Version control"], correct: 1, explanation: "Prometheus collects and stores metrics as time-series data for monitoring and alerting." },
    { question: "What is a Helm chart?", options: ["A Grafana dashboard", "A Kubernetes package manager format", "A Docker image", "A CI/CD template"], correct: 1, explanation: "Helm charts are packages of pre-configured Kubernetes resources for easy deployment." },
    { question: "What is canary deployment?", options: ["Deploying to all servers at once", "Gradually rolling out to a small subset first", "Deploying in a test environment only", "Rolling back deployments"], correct: 1, explanation: "Canary deployment releases changes to a small subset of users before full rollout to minimize risk." },
    { question: "What is an Ansible playbook?", options: ["A test script", "A YAML-based automation configuration", "A Docker compose file", "A Kubernetes manifest"], correct: 1, explanation: "Ansible playbooks are YAML files defining automation tasks for configuration management." },
    { question: "What is a Docker volume?", options: ["A container's CPU allocation", "Persistent storage for containers", "A network bridge", "A log file"], correct: 1, explanation: "Docker volumes provide persistent data storage that persists beyond the container lifecycle." },
    { question: "What does 'kubectl apply' do?", options: ["Deletes resources", "Applies configuration to Kubernetes", "Builds Docker images", "Runs tests"], correct: 1, explanation: "kubectl apply creates or updates Kubernetes resources based on configuration files." },
    { question: "What is a service mesh?", options: ["A network cable", "Infrastructure layer for service-to-service communication", "A monitoring tool", "A load balancer"], correct: 1, explanation: "A service mesh handles service-to-service communication with features like observability and security." },
    { question: "What is GitOps?", options: ["Using Git for version control", "Using Git as single source of truth for infrastructure", "GitHub's CI/CD service", "A Git branching strategy"], correct: 1, explanation: "GitOps uses Git repositories as the single source of truth for declarative infrastructure and applications." },
    { question: "What is a Kubernetes Namespace?", options: ["A DNS record", "A virtual cluster within a cluster", "A container image", "A monitoring dashboard"], correct: 1, explanation: "Namespaces provide logical isolation and resource organization within a Kubernetes cluster." },
    { question: "What is a reverse proxy?", options: ["A VPN", "A server that forwards client requests to backend servers", "A firewall", "A DNS server"], correct: 1, explanation: "A reverse proxy sits between clients and servers, forwarding requests and providing load balancing, caching, and security." },
    { question: "What tool visualizes Prometheus metrics?", options: ["Jenkins", "Grafana", "Ansible", "Docker"], correct: 1, explanation: "Grafana creates dashboards and visualizations from Prometheus and other data sources." },
    { question: "What is a rolling update in Kubernetes?", options: ["Updating all pods simultaneously", "Gradually replacing pods with new versions", "Rolling back to previous version", "Scheduling updates for later"], correct: 1, explanation: "Rolling updates gradually replace old pod instances with new ones, ensuring zero-downtime deployments." },
    { question: "What is Docker Compose used for?", options: ["Building single containers", "Defining multi-container applications", "Monitoring containers", "Securing containers"], correct: 1, explanation: "Docker Compose defines and runs multi-container Docker applications using a YAML file." },
    { question: "What is a CI/CD artifact?", options: ["A bug report", "A deployable output from the build process", "A Git commit", "A test result"], correct: 1, explanation: "Artifacts are the deployable outputs (JARs, Docker images, binaries) produced by CI/CD pipelines." },
  ],
  Advanced: [
    { question: "What is a Kubernetes Operator?", options: ["A human administrator", "A custom controller extending Kubernetes API", "A monitoring tool", "A deployment script"], correct: 1, explanation: "Operators are custom controllers that encode operational knowledge to manage complex applications on Kubernetes." },
    { question: "What is chaos engineering?", options: ["Writing messy code", "Deliberately injecting failures to test resilience", "Random deployments", "Unplanned downtime"], correct: 1, explanation: "Chaos engineering intentionally introduces failures to verify that systems can withstand turbulent conditions." },
    { question: "What is a sidecar pattern?", options: ["A motorcycle accessory", "Deploying a helper container alongside the main container", "A branching strategy", "A testing technique"], correct: 1, explanation: "The sidecar pattern deploys a secondary container alongside the main container in a pod to add functionality like logging or proxying." },
    { question: "What is eBPF used for in observability?", options: ["Building containers", "Kernel-level tracing and monitoring", "Writing playbooks", "Managing Git repos"], correct: 1, explanation: "eBPF enables high-performance kernel-level observability, networking, and security without kernel modifications." },
    { question: "What is a custom resource definition (CRD) in Kubernetes?", options: ["A Docker image", "An extension of the Kubernetes API", "A Helm chart", "A config map"], correct: 1, explanation: "CRDs extend the Kubernetes API, allowing you to define custom resource types for your applications." },
    { question: "What is immutable infrastructure?", options: ["Infrastructure that never changes after deployment", "Infrastructure you cannot access", "Static websites", "Read-only file systems"], correct: 0, explanation: "Immutable infrastructure is never modified after deployment; changes require replacing the entire component." },
    { question: "What is a service level objective (SLO)?", options: ["A coding standard", "A target value for service reliability", "A deployment schedule", "A team meeting"], correct: 1, explanation: "SLOs define target reliability levels (like 99.95% uptime) that guide operational decisions and error budgets." },
    { question: "What is policy as code?", options: ["Coding policies in Python", "Defining organizational policies in machine-readable code", "A compliance database", "Manual policy checks"], correct: 1, explanation: "Policy as Code defines security and compliance rules in code (OPA, Sentinel) for automated enforcement." },
    { question: "What is the difference between horizontal and vertical scaling?", options: ["Speed vs storage", "Adding more machines vs upgrading existing ones", "Width vs height", "Network vs compute"], correct: 1, explanation: "Horizontal scaling adds more instances; vertical scaling increases the resources of existing instances." },
    { question: "What is a distributed tracing system?", options: ["A GPS tracker", "A system tracking requests across microservices", "A logging framework", "A network scanner"], correct: 1, explanation: "Distributed tracing tracks request flows across microservices to identify bottlenecks and failures (e.g., Jaeger, Zipkin)." },
    { question: "What is zero-trust security?", options: ["No security at all", "Never trust, always verify every access request", "Free security tools", "Open source software only"], correct: 1, explanation: "Zero-trust security requires verification of every access request regardless of network location." },
    { question: "What is a multi-stage Docker build?", options: ["Building multiple containers", "Using multiple FROM statements to optimize image size", "Deploying to multiple environments", "Testing in multiple stages"], correct: 1, explanation: "Multi-stage builds use multiple FROM statements to create optimized, smaller final images by discarding build dependencies." },
    { question: "What is an error budget in SRE?", options: ["Money for fixing bugs", "Acceptable amount of downtime based on SLOs", "A testing quota", "A deployment limit"], correct: 1, explanation: "Error budgets define how much downtime or errors are acceptable, balancing reliability with feature velocity." },
    { question: "What is a DaemonSet in Kubernetes?", options: ["A background process", "Ensures a pod runs on every node", "A security daemon", "A monitoring agent"], correct: 1, explanation: "DaemonSets ensure that a copy of a pod runs on every (or selected) node in the cluster." },
    { question: "What is AIOps?", options: ["AI for operations", "AI for coding", "Automated infrastructure optimization", "AI for testing"], correct: 0, explanation: "AIOps uses AI and machine learning to enhance IT operations including automated anomaly detection and incident response." },
    { question: "What is a StatefulSet in Kubernetes?", options: ["A static web page", "Manages stateful applications with persistent identity", "A configuration file", "A network policy"], correct: 1, explanation: "StatefulSets manage stateful applications, providing stable network identities and persistent storage for each pod." },
    { question: "What is platform engineering?", options: ["Building physical platforms", "Designing internal developer platforms for self-service", "Platform game development", "Hardware engineering"], correct: 1, explanation: "Platform engineering designs and builds internal developer platforms (IDPs) to improve developer productivity and self-service." },
    { question: "What is supply chain security in DevOps?", options: ["Physical security", "Securing the entire software delivery pipeline", "Logistics management", "Package tracking"], correct: 1, explanation: "Supply chain security protects the entire software delivery pipeline from code to deployment against vulnerabilities and tampering." },
    { question: "What is FinOps?", options: ["Financial operations", "Cloud financial management practice", "Financial software", "Accounting automation"], correct: 1, explanation: "FinOps is the practice of bringing financial accountability to cloud spending, optimizing costs across teams." },
    { question: "What is a Golden Signal in monitoring?", options: ["A positive alert", "Key metrics: latency, traffic, errors, saturation", "A success indicator", "A deployment approval"], correct: 1, explanation: "The four Golden Signals (latency, traffic, errors, saturation) are the core metrics for monitoring distributed systems." },
  ],
}

export function QuizSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [difficulty, setDifficulty] = useState<string>("Beginner")
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [finished, setFinished] = useState(false)

  const questions = quizData[difficulty]
  const question = questions[currentQ]

  const handleSelect = (idx: number) => {
    if (selected !== null) return
    setSelected(idx)
    if (idx === question.correct) {
      setScore((s) => s + 1)
    }
    setShowResult(true)
  }

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((q) => q + 1)
      setSelected(null)
      setShowResult(false)
    } else {
      setFinished(true)
    }
  }

  const restart = () => {
    setCurrentQ(0)
    setSelected(null)
    setScore(0)
    setShowResult(false)
    setFinished(false)
  }

  const changeDifficulty = (d: string) => {
    setDifficulty(d)
    restart()
  }

  const percentage = Math.round((score / questions.length) * 100)

  return (
    <section className="px-4 py-24 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="glass mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-primary">
            Test Yourself
          </span>
          <h2 className="mb-4 text-balance text-4xl font-bold text-foreground md:text-5xl">
            DevOps <span className="text-primary">Quiz</span>
          </h2>
          <p className="text-pretty text-lg text-muted-foreground">
            Test your DevOps knowledge with 20 questions at each difficulty
            level.
          </p>
        </motion.div>

        {/* Difficulty Tabs */}
        <div className="mb-8 flex justify-center gap-2">
          {Object.keys(quizData).map((d) => (
            <button
              key={d}
              onClick={() => changeDifficulty(d)}
              className={`rounded-xl px-5 py-2 text-sm font-medium transition-all ${
                d === difficulty
                  ? "bg-primary text-primary-foreground"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Quiz Card */}
        <div className="glass glow-border rounded-2xl p-6 md:p-8">
          {finished ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <Trophy className="mx-auto mb-4 h-16 w-16 text-primary" />
              <h3 className="mb-2 text-3xl font-bold text-foreground">
                Quiz Complete!
              </h3>
              <p className="mb-2 text-lg text-muted-foreground">
                {difficulty} Level
              </p>
              <div className="mb-6">
                <p className="text-5xl font-bold text-primary">{percentage}%</p>
                <p className="text-muted-foreground">
                  {score} out of {questions.length} correct
                </p>
              </div>
              <p className="mb-6 text-muted-foreground">
                {percentage >= 80
                  ? "Excellent work! You have a strong understanding of DevOps concepts."
                  : percentage >= 50
                    ? "Good effort! Keep studying to strengthen your knowledge."
                    : "Keep learning! Review the DevOps concepts and try again."}
              </p>
              <button
                onClick={restart}
                className="glass glow-border inline-flex items-center gap-2 rounded-2xl px-6 py-3 font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
              >
                <RotateCcw className="h-4 w-4" />
                Try Again
              </button>
            </motion.div>
          ) : (
            <>
              {/* Progress */}
              <div className="mb-6 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Question {currentQ + 1} of {questions.length}
                </span>
                <span className="text-sm font-medium text-primary">
                  Score: {score}
                </span>
              </div>
              <div className="mb-6 h-2 overflow-hidden rounded-full bg-border">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${((currentQ + 1) / questions.length) * 100}%`,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Question */}
              <motion.div
                key={`${difficulty}-${currentQ}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="mb-6 text-lg font-semibold text-foreground">
                  {question.question}
                </h3>

                <div className="space-y-3">
                  {question.options.map((opt, i) => {
                    let optionStyle =
                      "glass glass-hover text-foreground cursor-pointer"
                    if (showResult) {
                      if (i === question.correct) {
                        optionStyle =
                          "bg-green-500/20 border-green-500/50 text-foreground"
                      } else if (i === selected && i !== question.correct) {
                        optionStyle =
                          "bg-red-500/20 border-red-500/50 text-foreground"
                      } else {
                        optionStyle = "glass opacity-50 text-muted-foreground"
                      }
                    }
                    return (
                      <button
                        key={i}
                        onClick={() => handleSelect(i)}
                        disabled={showResult}
                        className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${optionStyle}`}
                      >
                        <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-border text-xs font-bold text-foreground">
                          {String.fromCharCode(65 + i)}
                        </span>
                        {opt}
                        {showResult && i === question.correct && (
                          <CheckCircle2 className="ml-auto h-5 w-5 flex-shrink-0 text-green-500" />
                        )}
                        {showResult &&
                          i === selected &&
                          i !== question.correct && (
                            <XCircle className="ml-auto h-5 w-5 flex-shrink-0 text-red-500" />
                          )}
                      </button>
                    )
                  })}
                </div>

                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4"
                  >
                    <div className="glass rounded-xl p-4">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        <span className="font-semibold text-foreground">
                          Explanation:{" "}
                        </span>
                        {question.explanation}
                      </p>
                    </div>
                    <button
                      onClick={nextQuestion}
                      className="mt-4 w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
                    >
                      {currentQ < questions.length - 1
                        ? "Next Question"
                        : "See Results"}
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
