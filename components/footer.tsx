"use client"

import { Server } from "lucide-react"

export function Footer() {
  return (
    <footer className="glass border-t border-border px-4 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Server className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-base font-bold text-foreground">
              DevOps<span className="text-primary">Hub</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Built for learning DevOps, Infrastructure, and Cloud technologies.
          </p>
          <p className="text-xs text-muted-foreground">
            {"DevOps Infrastructure Hub"} &middot; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}
