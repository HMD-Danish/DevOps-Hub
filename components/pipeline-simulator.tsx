"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  GitBranch,
  Hammer,
  TestTube,
  Container,
  Upload,
  Rocket,
  Globe,
  Activity,
  Play,
  RotateCcw,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Loader2,
  Zap,
  Trophy,
  SkipForward,
} from "lucide-react"

/* ---------- types ---------- */
type StageStatus = "pending" | "running" | "success" | "failed"
type Difficulty = "easy" | "medium" | "hard"

interface LogLine {
  text: string
  type: "info" | "success" | "error" | "warning" | "command"
}

interface PipelineStage {
  id: string
  label: string
  icon: React.ElementType
  button: string
  explanation: string
  codeExample: { filename: string; code: string }
  commands: string[]
  logs: LogLine[]
  productionNote: string
  failChance: Record<Difficulty, number>
}

/* ---------- data ---------- */
const stages: PipelineStage[] = [
  {
    id: "git-push",
    label: "Git Push",
    icon: GitBranch,
    button: "Push Code",
    explanation:
      "Developer writes code and pushes to GitHub. In real companies, a GitHub webhook triggers Jenkins or GitHub Actions to start the CI pipeline automatically.",
    codeExample: {
      filename: "app.js",
      code: `const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'Hello DevOps World' });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});`,
    },
    commands: [
      "git add .",
      'git commit -m "feat: add express server"',
      "git push origin main",
    ],
    logs: [
      { text: "Enumerating objects: 12, done.", type: "info" },
      { text: "Counting objects: 100% (12/12), done.", type: "info" },
      { text: "Writing objects: 100% (8/8), 1.02 KiB, done.", type: "info" },
      { text: "remote: Resolving deltas: 3, completed.", type: "info" },
      { text: "Code pushed to repository", type: "success" },
      { text: "Webhook triggered", type: "success" },
      { text: "CI pipeline started", type: "success" },
    ],
    productionNote:
      "GitHub webhook triggers the CI/CD pipeline. Branch protection rules ensure code review before merge.",
    failChance: { easy: 0, medium: 0.05, hard: 0.15 },
  },
  {
    id: "build",
    label: "Build",
    icon: Hammer,
    button: "Run Build",
    explanation:
      "The build stage compiles source code, bundles assets, and generates production-ready files. Dependencies are installed and the project is compiled.",
    codeExample: {
      filename: "package.json",
      code: `{
  "name": "devops-app",
  "version": "1.0.0",
  "scripts": {
    "build": "webpack --mode production",
    "start": "node dist/server.js",
    "test": "jest --coverage"
  },
  "dependencies": {
    "express": "^4.18.0",
    "webpack": "^5.88.0"
  }
}`,
    },
    commands: ["npm install", "npm run build"],
    logs: [
      { text: "Installing dependencies...", type: "info" },
      { text: "added 247 packages in 8.2s", type: "info" },
      { text: "Compiling source with webpack...", type: "info" },
      { text: "asset main.js 24.2 KiB [emitted] (minimized)", type: "info" },
      { text: "Generating dist/ folder...", type: "info" },
      { text: "Build completed successfully", type: "success" },
    ],
    productionNote:
      "Optimized production-ready files are generated. Tree-shaking removes unused code. Assets are minified and hashed for caching.",
    failChance: { easy: 0.05, medium: 0.15, hard: 0.25 },
  },
  {
    id: "test",
    label: "Run Tests",
    icon: TestTube,
    button: "Run Tests",
    explanation:
      "Unit tests and integration tests ensure the application works before deployment. A failing test stops the pipeline to prevent broken code from reaching production.",
    codeExample: {
      filename: "app.test.js",
      code: `const request = require('supertest');
const app = require('./app');

describe('API Endpoints', () => {
  test('GET / returns welcome message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Hello DevOps World');
  });

  test('Health check returns OK', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
  });
});`,
    },
    commands: ["npm test -- --coverage"],
    logs: [
      { text: "PASS  src/app.test.js", type: "info" },
      { text: "  API Endpoints", type: "info" },
      { text: "    GET / returns welcome message (24 ms)", type: "success" },
      { text: "    Health check returns OK (8 ms)", type: "success" },
      { text: "", type: "info" },
      { text: "Test Suites: 1 passed, 1 total", type: "success" },
      { text: "Tests:       5 passed, 5 total", type: "success" },
      { text: "Coverage:    94.2%", type: "success" },
      { text: "All tests passed", type: "success" },
    ],
    productionNote:
      "Tests must pass before deployment. Coverage thresholds (e.g., 80%) can be enforced. Failed tests halt the pipeline.",
    failChance: { easy: 0.05, medium: 0.2, hard: 0.35 },
  },
  {
    id: "docker-build",
    label: "Docker Build",
    icon: Container,
    button: "Build Docker Image",
    explanation:
      "The application is containerized using Docker. A Dockerfile defines the environment, ensuring consistent behavior across dev, staging, and production.",
    codeExample: {
      filename: "Dockerfile",
      code: `FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
HEALTHCHECK CMD curl -f http://localhost:3000/health
CMD ["node", "dist/server.js"]`,
    },
    commands: ["docker build -t myapp:1.0 .", "docker images | grep myapp"],
    logs: [
      { text: "[1/7] FROM node:18-alpine", type: "info" },
      { text: "[2/7] WORKDIR /app", type: "info" },
      { text: "[3/7] COPY package*.json ./", type: "info" },
      { text: "[4/7] RUN npm ci --only=production", type: "info" },
      { text: "[5/7] COPY . .", type: "info" },
      { text: "[6/7] RUN npm run build", type: "info" },
      { text: "[7/7] CMD [\"node\", \"dist/server.js\"]", type: "info" },
      { text: "Successfully built a1b2c3d4e5f6", type: "success" },
      { text: "Tagged myapp:1.0 (148MB)", type: "success" },
    ],
    productionNote:
      "Multi-stage builds keep images small. The final image only contains runtime dependencies, not build tools.",
    failChance: { easy: 0, medium: 0.1, hard: 0.2 },
  },
  {
    id: "push-registry",
    label: "Push to Registry",
    icon: Upload,
    button: "Push Image",
    explanation:
      "The Docker image is tagged and pushed to a container registry (Docker Hub, AWS ECR, GCR). This makes it available for deployment across any environment.",
    codeExample: {
      filename: ".github/workflows/push.yml",
      code: `- name: Push to Docker Hub
  run: |
    docker tag myapp:1.0 mydockerhub/myapp:1.0
    docker tag myapp:1.0 mydockerhub/myapp:latest
    echo "$DOCKER_PASSWORD" | docker login -u "$DOCKER_USER" --password-stdin
    docker push mydockerhub/myapp:1.0
    docker push mydockerhub/myapp:latest`,
    },
    commands: [
      "docker tag myapp:1.0 mydockerhub/myapp:1.0",
      "docker push mydockerhub/myapp:1.0",
    ],
    logs: [
      { text: "The push refers to repository [mydockerhub/myapp]", type: "info" },
      { text: "Pushing layer 1/4: sha256:a1b2c3... 32MB", type: "info" },
      { text: "Pushing layer 2/4: sha256:d4e5f6... 8MB", type: "info" },
      { text: "Pushing layer 3/4: sha256:g7h8i9... 52MB", type: "info" },
      { text: "Pushing layer 4/4: sha256:j0k1l2... 2MB", type: "info" },
      { text: "1.0: digest: sha256:abc123... size: 1584", type: "success" },
      { text: "Image pushed to registry", type: "success" },
    ],
    productionNote:
      "Images are versioned with tags. The registry acts as a source of truth for deployable artifacts.",
    failChance: { easy: 0, medium: 0.08, hard: 0.15 },
  },
  {
    id: "deploy",
    label: "Deploy to K8s",
    icon: Rocket,
    button: "Deploy",
    explanation:
      "Kubernetes applies the deployment manifest, pulling the image from the registry and spinning up pods. Rolling updates ensure zero downtime.",
    codeExample: {
      filename: "deployment.yaml",
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp
  labels:
    app: myapp
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: myapp
  template:
    metadata:
      labels:
        app: myapp
    spec:
      containers:
      - name: myapp
        image: mydockerhub/myapp:1.0
        ports:
        - containerPort: 3000
        resources:
          requests:
            memory: "128Mi"
            cpu: "250m"
          limits:
            memory: "256Mi"
            cpu: "500m"`,
    },
    commands: ["kubectl apply -f deployment.yaml", "kubectl get pods -w"],
    logs: [
      { text: "deployment.apps/myapp configured", type: "info" },
      { text: "Waiting for rollout to finish...", type: "info" },
      { text: "myapp-7d8f9b6c4-x2k9p  0/1  ContainerCreating  0  2s", type: "info" },
      { text: "myapp-7d8f9b6c4-x2k9p  1/1  Running            0  8s", type: "success" },
      { text: "myapp-7d8f9b6c4-m4n7q  1/1  Running            0  10s", type: "success" },
      { text: "myapp-7d8f9b6c4-a1b2c  1/1  Running            0  12s", type: "success" },
      { text: "3 pods running successfully", type: "success" },
      { text: "Rollout complete", type: "success" },
    ],
    productionNote:
      "Rolling updates replace pods one at a time. If a new pod fails health checks, the rollout is automatically rolled back.",
    failChance: { easy: 0, medium: 0.12, hard: 0.25 },
  },
  {
    id: "production",
    label: "Production",
    icon: Globe,
    button: "Go Live",
    explanation:
      "The application is now live and accessible to users. A load balancer distributes traffic across the running pods. SSL/TLS encryption is handled at the ingress level.",
    codeExample: {
      filename: "ingress.yaml",
      code: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: myapp-ingress
  annotations:
    cert-manager.io/cluster-issuer: "letsencrypt-prod"
spec:
  tls:
  - hosts:
    - app.production-server.com
    secretName: myapp-tls
  rules:
  - host: app.production-server.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: myapp-service
            port:
              number: 80`,
    },
    commands: [
      "kubectl apply -f ingress.yaml",
      "curl -s https://app.production-server.com/health",
    ],
    logs: [
      { text: "Ingress configured", type: "info" },
      { text: "SSL certificate issued by Let's Encrypt", type: "success" },
      { text: "DNS propagation complete", type: "success" },
      { text: "", type: "info" },
      { text: 'Application accessible at:', type: "info" },
      { text: "https://app.production-server.com", type: "success" },
      { text: "", type: "info" },
      { text: '{"status":"healthy","version":"1.0","uptime":"0d 0h 2m"}', type: "success" },
    ],
    productionNote:
      "Users can now access the application. CDN caching, SSL termination, and DDoS protection are handled at the edge.",
    failChance: { easy: 0, medium: 0.05, hard: 0.1 },
  },
  {
    id: "monitoring",
    label: "Monitoring",
    icon: Activity,
    button: "View Metrics",
    explanation:
      "Prometheus collects real-time metrics, Grafana visualizes dashboards, and alerting rules notify engineers of anomalies. Logging with ELK stack provides observability.",
    codeExample: {
      filename: "prometheus-rules.yaml",
      code: `groups:
- name: myapp-alerts
  rules:
  - alert: HighCPUUsage
    expr: container_cpu_usage > 0.8
    for: 5m
    labels:
      severity: warning
    annotations:
      summary: "High CPU usage detected"

  - alert: PodRestartLoop
    expr: rate(kube_pod_container_status_restarts[15m]) > 0
    labels:
      severity: critical
    annotations:
      summary: "Pod restart loop detected"`,
    },
    commands: [
      "kubectl top pods",
      "curl -s localhost:9090/api/v1/query?query=up",
    ],
    logs: [
      { text: "Collecting metrics from /metrics endpoint...", type: "info" },
      { text: "", type: "info" },
      { text: "--- Live Metrics Dashboard ---", type: "info" },
      { text: "CPU Usage:      45% [|||||||||         ]", type: "success" },
      { text: "Memory Usage:   312MB / 768MB", type: "success" },
      { text: "Requests/sec:   127 req/s", type: "success" },
      { text: "Response Time:  23ms (p99: 89ms)", type: "success" },
      { text: "Error Rate:     0.02%", type: "success" },
      { text: "Active Pods:    3/3 healthy", type: "success" },
      { text: "", type: "info" },
      { text: "All systems operational", type: "success" },
      { text: "Pipeline complete - deployment verified", type: "success" },
    ],
    productionNote:
      "Grafana dashboards show real-time performance. Alerts fire to Slack/PagerDuty when thresholds are breached. Logs are aggregated via Fluentd.",
    failChance: { easy: 0, medium: 0.05, hard: 0.08 },
  },
]

/* ---------- helpers ---------- */
const statusColor = (s: StageStatus) => {
  switch (s) {
    case "pending":
      return "text-muted-foreground"
    case "running":
      return "text-yellow-400"
    case "success":
      return "text-emerald-400"
    case "failed":
      return "text-red-500"
  }
}

const statusBg = (s: StageStatus) => {
  switch (s) {
    case "pending":
      return "bg-muted-foreground/20"
    case "running":
      return "bg-yellow-400/20"
    case "success":
      return "bg-emerald-400/20"
    case "failed":
      return "bg-red-500/20"
  }
}

const statusIcon = (s: StageStatus) => {
  switch (s) {
    case "pending":
      return null
    case "running":
      return <Loader2 className="h-4 w-4 animate-spin text-yellow-400" />
    case "success":
      return <CheckCircle2 className="h-4 w-4 text-emerald-400" />
    case "failed":
      return <XCircle className="h-4 w-4 text-red-500" />
  }
}

/* ---------- component ---------- */
export function PipelineSimulator() {
  const [stageStatuses, setStageStatuses] = useState<StageStatus[]>(
    stages.map(() => "pending")
  )
  const [activeStage, setActiveStage] = useState(0)
  const [difficulty, setDifficulty] = useState<Difficulty>("medium")
  const [terminalLogs, setTerminalLogs] = useState<LogLine[]>([
    { text: "DevOps Live Lab v1.0 - CI/CD Pipeline Simulator", type: "info" },
    { text: '  Type "start" or click a stage to begin.', type: "info" },
    { text: "", type: "info" },
  ])
  const [isRunning, setIsRunning] = useState(false)
  const [score, setScore] = useState(0)
  const [completedStages, setCompletedStages] = useState(0)
  const [showDetail, setShowDetail] = useState<string | null>(null)
  const termRef = useRef<HTMLDivElement>(null)

  // auto scroll terminal
  useEffect(() => {
    if (termRef.current) {
      termRef.current.scrollTop = termRef.current.scrollHeight
    }
  }, [terminalLogs])

  const addLog = useCallback((line: LogLine) => {
    setTerminalLogs((prev) => [...prev, line])
  }, [])

  const addLogs = useCallback(
    async (lines: LogLine[], commands: string[]) => {
      // print commands first
      for (const cmd of commands) {
        addLog({ text: `$ ${cmd}`, type: "command" })
        await new Promise((r) => setTimeout(r, 350))
      }
      addLog({ text: "", type: "info" })
      // print log lines one by one
      for (const line of lines) {
        addLog(line)
        await new Promise((r) => setTimeout(r, 180 + Math.random() * 200))
      }
    },
    [addLog]
  )

  const runStage = useCallback(
    async (idx: number) => {
      if (isRunning) return
      if (idx > 0 && stageStatuses[idx - 1] !== "success") return

      const stage = stages[idx]
      setIsRunning(true)
      setActiveStage(idx)
      setShowDetail(stage.id)

      // mark running
      setStageStatuses((prev) => {
        const n = [...prev]
        n[idx] = "running"
        return n
      })

      addLog({ text: "", type: "info" })
      addLog({
        text: `====== Stage ${idx + 1}: ${stage.label} ======`,
        type: "info",
      })

      await addLogs(stage.logs, stage.commands)

      // random failure check
      const fail = Math.random() < stage.failChance[difficulty]

      if (fail) {
        addLog({ text: "", type: "info" })
        addLog({
          text: `FAILURE: ${stage.label} stage failed!`,
          type: "error",
        })
        addLog({
          text: "Pipeline halted. Fix the issue and retry.",
          type: "error",
        })
        setStageStatuses((prev) => {
          const n = [...prev]
          n[idx] = "failed"
          return n
        })
      } else {
        addLog({ text: "", type: "info" })
        addLog({
          text: `${stage.label} completed successfully.`,
          type: "success",
        })
        const points =
          difficulty === "easy" ? 10 : difficulty === "medium" ? 20 : 35
        setScore((s) => s + points)
        setCompletedStages((c) => c + 1)
        setStageStatuses((prev) => {
          const n = [...prev]
          n[idx] = "success"
          return n
        })
      }

      setIsRunning(false)
    },
    [isRunning, stageStatuses, difficulty, addLog, addLogs]
  )

  const runAll = useCallback(async () => {
    for (let i = 0; i < stages.length; i++) {
      if (stageStatuses[i] === "success") continue
      await new Promise<void>((resolve) => {
        const run = async () => {
          await runStage(i)
          resolve()
        }
        run()
      })
      // check if failed
      await new Promise((r) => setTimeout(r, 100))
      const current = stageStatuses[i]
      if (current === "failed") break
    }
  }, [stageStatuses, runStage])

  const resetPipeline = useCallback(() => {
    setStageStatuses(stages.map(() => "pending"))
    setActiveStage(0)
    setTerminalLogs([
      { text: "Pipeline reset. Ready to run.", type: "info" },
      { text: "", type: "info" },
    ])
    setScore(0)
    setCompletedStages(0)
    setShowDetail(null)
    setIsRunning(false)
  }, [])

  const retryStage = useCallback(
    (idx: number) => {
      setStageStatuses((prev) => {
        const n = [...prev]
        n[idx] = "pending"
        return n
      })
      addLog({ text: "", type: "info" })
      addLog({ text: `Retrying ${stages[idx].label}...`, type: "warning" })
      setTimeout(() => runStage(idx), 300)
    },
    [addLog, runStage]
  )

  const allDone = completedStages === stages.length

  return (
    <section className="px-4 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Zap className="h-4 w-4" />
            Interactive Pipeline Simulator
          </div>
          <h2 className="text-balance text-4xl font-bold text-foreground lg:text-5xl">
            DevOps Live Lab
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Simulate a real CI/CD pipeline step-by-step. Push code, build, test,
            containerize, deploy to Kubernetes, and monitor -- just like in
            production.
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 flex flex-wrap items-center justify-center gap-3"
        >
          {/* Difficulty */}
          <div className="glass flex items-center gap-1 rounded-full p-1">
            {(["easy", "medium", "hard"] as Difficulty[]).map((d) => (
              <button
                key={d}
                onClick={() => !isRunning && setDifficulty(d)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-all ${
                  difficulty === d
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          {/* Action buttons */}
          <button
            onClick={() => {
              const next = stageStatuses.findIndex((s) => s !== "success")
              if (next >= 0) runStage(next)
            }}
            disabled={isRunning || allDone}
            className="glass glow-border flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-primary transition-all hover:scale-105 hover:bg-primary hover:text-primary-foreground disabled:opacity-40 disabled:hover:scale-100"
          >
            {isRunning ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Play className="h-4 w-4" />
            )}
            {isRunning ? "Running..." : "Run Next Stage"}
          </button>

          <button
            onClick={runAll}
            disabled={isRunning || allDone}
            className="glass flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-foreground transition-all hover:scale-105 hover:bg-glass-hover disabled:opacity-40 disabled:hover:scale-100"
          >
            <SkipForward className="h-4 w-4" />
            Run All
          </button>

          <button
            onClick={resetPipeline}
            className="glass flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-foreground transition-all hover:scale-105 hover:bg-glass-hover"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>

          {/* Score */}
          <div className="glass flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-foreground">
            <Trophy className="h-4 w-4 text-primary" />
            Score: {score}
          </div>
        </motion.div>

        {/* Pipeline visualization */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 overflow-x-auto"
        >
          <div className="flex items-center justify-center gap-1 pb-2 min-w-max px-4">
            {stages.map((stage, idx) => {
              const Icon = stage.icon
              const status = stageStatuses[idx]
              const isActive = activeStage === idx
              return (
                <div key={stage.id} className="flex items-center">
                  <button
                    onClick={() => {
                      setShowDetail(stage.id)
                      setActiveStage(idx)
                    }}
                    className={`group relative flex flex-col items-center gap-2 rounded-2xl p-3 transition-all duration-300 ${
                      isActive
                        ? "glass glow-border scale-105"
                        : "glass-hover"
                    }`}
                    style={{ minWidth: 90 }}
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all ${statusBg(
                        status
                      )} ${isActive ? "ring-2 ring-primary/50" : ""}`}
                    >
                      {statusIcon(status) ?? (
                        <Icon
                          className={`h-5 w-5 ${statusColor(status)}`}
                        />
                      )}
                    </div>
                    <span
                      className={`text-xs font-medium ${
                        isActive ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {stage.label}
                    </span>
                    {/* progress dot */}
                    {status === "success" && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-400"
                      />
                    )}
                    {status === "failed" && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500"
                      />
                    )}
                  </button>
                  {idx < stages.length - 1 && (
                    <ChevronRight
                      className={`mx-0.5 h-4 w-4 flex-shrink-0 ${
                        stageStatuses[idx] === "success"
                          ? "text-emerald-400"
                          : "text-muted-foreground/40"
                      }`}
                    />
                  )}
                </div>
              )
            })}
          </div>

          {/* Progress bar */}
          <div className="mx-auto mt-4 h-2 max-w-3xl overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-400"
              animate={{
                width: `${(completedStages / stages.length) * 100}%`,
              }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Main content: detail panel + terminal */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Detail Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass glow-border rounded-2xl p-6"
          >
            <AnimatePresence mode="wait">
              {showDetail ? (
                <motion.div
                  key={showDetail}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {(() => {
                    const stageIdx = stages.findIndex(
                      (s) => s.id === showDetail
                    )
                    const stage = stages[stageIdx]
                    const status = stageStatuses[stageIdx]
                    if (!stage) return null

                    return (
                      <div className="flex flex-col gap-5">
                        {/* Stage header */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-xl ${statusBg(
                                status
                              )}`}
                            >
                              <stage.icon
                                className={`h-5 w-5 ${statusColor(status)}`}
                              />
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-foreground">
                                {stage.label}
                              </h3>
                              <span
                                className={`text-xs font-medium capitalize ${statusColor(
                                  status
                                )}`}
                              >
                                {status}
                              </span>
                            </div>
                          </div>

                          {/* Action button */}
                          {status === "pending" &&
                          (stageIdx === 0 ||
                            stageStatuses[stageIdx - 1] === "success") ? (
                            <button
                              onClick={() => runStage(stageIdx)}
                              disabled={isRunning}
                              className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:scale-105 disabled:opacity-40"
                            >
                              <Play className="h-3.5 w-3.5" />
                              {stage.button}
                            </button>
                          ) : status === "failed" ? (
                            <button
                              onClick={() => retryStage(stageIdx)}
                              disabled={isRunning}
                              className="flex items-center gap-2 rounded-full bg-red-500 px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:scale-105 disabled:opacity-40"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              Retry
                            </button>
                          ) : null}
                        </div>

                        {/* Explanation */}
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {stage.explanation}
                        </p>

                        {/* Code example */}
                        <div className="overflow-hidden rounded-xl border border-glass-border">
                          <div className="flex items-center gap-2 bg-[#161b22] px-4 py-2 text-xs font-medium text-gray-400">
                            <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
                            <span className="ml-2">
                              {stage.codeExample.filename}
                            </span>
                          </div>
                          <pre className="scrollbar-none overflow-x-auto bg-[#0d1117] p-4 text-xs leading-relaxed text-[#e6edf3]">
                            <code>{stage.codeExample.code}</code>
                          </pre>
                        </div>

                        {/* Commands */}
                        <div>
                          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            Commands
                          </h4>
                          <div className="flex flex-col gap-1">
                            {stage.commands.map((cmd, i) => (
                              <code
                                key={i}
                                className="rounded-lg bg-[#0d1117] px-3 py-1.5 font-mono text-xs text-[#e6edf3]"
                              >
                                $ {cmd}
                              </code>
                            ))}
                          </div>
                        </div>

                        {/* Production note */}
                        <div className="flex items-start gap-2 rounded-xl bg-accent/50 p-3">
                          <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                          <p className="text-xs leading-relaxed text-accent-foreground">
                            <span className="font-semibold">
                              Production Note:{" "}
                            </span>
                            {stage.productionNote}
                          </p>
                        </div>
                      </div>
                    )
                  })()}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex h-full items-center justify-center py-20 text-center text-muted-foreground"
                >
                  <div>
                    <Rocket className="mx-auto mb-4 h-12 w-12 text-muted-foreground/40" />
                    <p className="text-lg font-medium">
                      Select a stage to begin
                    </p>
                    <p className="mt-1 text-sm">
                      Click on any pipeline stage above
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col overflow-hidden rounded-2xl border border-glass-border"
          >
            {/* Terminal header */}
            <div className="flex items-center gap-2 bg-[#161b22] px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-yellow-500" />
              <span className="h-3 w-3 rounded-full bg-emerald-500" />
              <span className="ml-3 font-mono text-xs text-gray-400">
                pipeline-terminal
              </span>
            </div>
            {/* Terminal body */}
            <div
              ref={termRef}
              className="terminal-body flex-1 overflow-y-auto bg-[#0d1117] p-4 font-mono text-xs leading-relaxed"
              style={{ minHeight: 400, maxHeight: 560 }}
            >
              {terminalLogs.map((line, idx) => (
                <div key={idx} className={`terminal-line-${line.type}`}>
                  {line.text}
                </div>
              ))}
              {isRunning && (
                <span className="inline-block h-3.5 w-1.5 animate-pulse bg-emerald-400" />
              )}
            </div>
          </motion.div>
        </div>

        {/* Completion banner */}
        <AnimatePresence>
          {allDone && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className="glass glow-border mt-8 rounded-2xl p-8 text-center"
            >
              <Trophy className="mx-auto mb-4 h-12 w-12 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">
                Pipeline Complete!
              </h3>
              <p className="mt-2 text-muted-foreground">
                All {stages.length} stages passed on{" "}
                <span className="font-semibold capitalize text-primary">
                  {difficulty}
                </span>{" "}
                difficulty. Final score:{" "}
                <span className="font-bold text-foreground">{score}</span>{" "}
                points.
              </p>
              <button
                onClick={resetPipeline}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:scale-105"
              >
                <RotateCcw className="h-4 w-4" />
                Run Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
