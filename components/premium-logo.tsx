"use client"

import { FlaskConical, Zap, Brain } from "lucide-react"

interface PremiumLogoProps {
  collapsed?: boolean
  className?: string
}

export function PremiumLogo({ collapsed = false, className }: PremiumLogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-chart-2/20 rounded-lg blur-sm" />
        <div className="relative bg-gradient-to-br from-primary to-chart-2 p-2 rounded-lg">
          <FlaskConical className="h-5 w-5 text-white" />
          <Zap className="absolute -top-1 -right-1 h-3 w-3 text-yellow-300" />
          <Brain className="absolute -bottom-1 -left-1 h-3 w-3 text-cyan-300" />
        </div>
      </div>
      {!collapsed && (
        <div className="flex flex-col">
          <span className="font-bold text-lg bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            E-Tongue
          </span>
          <span className="text-xs text-muted-foreground font-medium">AI Analytics</span>
        </div>
      )}
    </div>
  )
}
