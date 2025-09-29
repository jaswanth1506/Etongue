"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { PremiumLogo } from "@/components/premium-logo"
import { useRealTimeData } from "@/hooks/use-real-time-data"
import {
  BarChart3,
  FlaskConical,
  Search,
  Brain,
  FileText,
  History,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  Users,
  AlertTriangle,
} from "lucide-react"

const navigation = [
  {
    name: "Overview",
    href: "/",
    icon: BarChart3,
    description: "Analytics & supplier tracking",
  },
  {
    name: "Live Testing",
    href: "/testing",
    icon: FlaskConical,
    description: "Real-time herb analysis",
  },
  {
    name: "Data Explorer",
    href: "/explorer",
    icon: Search,
    description: "Search & filter samples",
  },
  {
    name: "Model Insights",
    href: "/insights",
    icon: Brain,
    description: "SHAP analysis & comparisons",
  },
  {
    name: "Reports",
    href: "/reports",
    icon: FileText,
    description: "Generate PDF/Excel reports",
  },
  {
    name: "History & Audit",
    href: "/history",
    icon: History,
    description: "Past samples & audit logs",
  },
]

interface DashboardSidebarProps {
  className?: string
}

export function DashboardSidebar({ className }: DashboardSidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const { data: realTimeData, isLoading } = useRealTimeData()

  const quickStats = [
    {
      name: "Active Tests",
      value: isLoading ? "..." : realTimeData?.activeTests?.toString() || "0",
      icon: Activity,
      color: "text-chart-1",
    },
    {
      name: "Suppliers",
      value: isLoading ? "..." : realTimeData?.suppliers?.length?.toString() || "0",
      icon: Users,
      color: "text-chart-2",
    },
    {
      name: "Alerts",
      value: isLoading ? "..." : realTimeData?.alerts?.length?.toString() || "0",
      icon: AlertTriangle,
      color: "text-destructive",
    },
  ]

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300",
        collapsed ? "w-16" : "w-64",
        className,
      )}
      role="navigation"
      aria-label="Main navigation"
      aria-expanded={!collapsed}
    >
      {/* Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-sidebar-border">
        <PremiumLogo collapsed={collapsed} />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8 p-0 text-sidebar-foreground hover:bg-sidebar-accent focus:ring-2 focus:ring-primary focus:ring-offset-2"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          aria-controls="sidebar-content"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <ScrollArea className="flex-1" id="sidebar-content">
        <div className="p-4 space-y-6">
          {/* Quick Stats */}
          {!collapsed && (
            <section className="space-y-3" aria-labelledby="quick-stats-heading">
              <h3
                id="quick-stats-heading"
                className="text-xs font-medium text-sidebar-foreground/70 uppercase tracking-wider"
              >
                Quick Stats
              </h3>
              <div className="space-y-2" role="list" aria-label="Dashboard statistics">
                {quickStats.map((stat) => (
                  <div
                    key={stat.name}
                    className="flex items-center gap-3 p-2 rounded-lg bg-sidebar-accent/50 hover:bg-sidebar-accent/70 transition-colors cursor-pointer focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
                    role="listitem"
                    tabIndex={0}
                    aria-label={`${stat.name}: ${stat.value}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        // Handle stat click if needed
                      }
                    }}
                  >
                    <stat.icon className={cn("h-4 w-4", stat.color)} aria-hidden="true" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-sidebar-foreground">{stat.value}</p>
                      <p className="text-xs text-sidebar-foreground/70 truncate">{stat.name}</p>
                    </div>
                    {!isLoading && (
                      <div
                        className="h-2 w-2 rounded-full bg-green-400 animate-pulse"
                        aria-label="Live data indicator"
                        title="Data is updating in real-time"
                      />
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Navigation */}
          <section className="space-y-3" aria-labelledby="main-navigation-heading">
            {!collapsed && (
              <h3
                id="main-navigation-heading"
                className="text-xs font-medium text-sidebar-foreground/70 uppercase tracking-wider"
              >
                Navigation
              </h3>
            )}
            <nav className="space-y-1" role="list" aria-label="Main navigation menu">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                      isActive
                        ? "bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    )}
                    role="listitem"
                    aria-current={isActive ? "page" : undefined}
                    aria-label={collapsed ? `${item.name}: ${item.description}` : undefined}
                    title={collapsed ? `${item.name}: ${item.description}` : undefined}
                  >
                    <item.icon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                    {!collapsed && (
                      <div className="flex-1 min-w-0">
                        <p className="truncate">{item.name}</p>
                        <p className="text-xs opacity-70 truncate">{item.description}</p>
                      </div>
                    )}
                  </Link>
                )
              })}
            </nav>
          </section>
        </div>
      </ScrollArea>

      {/* Footer */}
      <footer className="p-4 border-t border-sidebar-border">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
            "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
          )}
          aria-label={collapsed ? "Settings: Configure dashboard preferences" : undefined}
          title={collapsed ? "Settings: Configure dashboard preferences" : undefined}
        >
          <Settings className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          {!collapsed && <span>Settings</span>}
        </Link>
      </footer>
    </aside>
  )
}
