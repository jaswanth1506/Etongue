"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Bell, Search, User, LogOut, SettingsIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { useRealTimeData, useSearchData } from "@/hooks/use-real-time-data"

interface DashboardHeaderProps {
  title: string
  description?: string
}

export function DashboardHeader({ title, description }: DashboardHeaderProps) {
  const { data: realTimeData, isLoading: dataLoading, error: dataError } = useRealTimeData()
  const { searchResults, isSearching, search } = useSearchData()
  const [searchQuery, setSearchQuery] = useState("")
  const [showResults, setShowResults] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const searchResultsRef = useRef<HTMLDivElement>(null)

  const handleSearch = (value: string) => {
    setSearchQuery(value)
    search(value)
    setShowResults(value.length > 0)
  }

  const handleLogout = () => {
    console.log("[v0] User logging out...")
    // Here you would implement actual logout logic
    alert("Logout functionality would be implemented here")
  }

  const handleProfile = () => {
    console.log("[v0] Opening profile...")
    alert("Profile page would open here")
  }

  const handleSettings = () => {
    console.log("[v0] Opening settings...")
    window.location.href = "/settings"
  }

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setShowResults(false)
      searchInputRef.current?.blur()
    }
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchResultsRef.current && !searchResultsRef.current.contains(event.target as Node)) {
        setShowResults(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  if (dataLoading) {
    return (
      <header
        className="flex h-16 items-center justify-between border-b border-border bg-card px-6"
        role="banner"
        aria-label="Dashboard header loading"
      >
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-xl font-semibold text-foreground">{title}</h1>
            {description && <p className="text-sm text-muted-foreground">{description}</p>}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-64 h-10 bg-muted animate-pulse rounded-md" aria-label="Loading search" />
          <div className="w-8 h-8 bg-muted animate-pulse rounded-md" aria-label="Loading notifications" />
          <div className="w-20 h-8 bg-muted animate-pulse rounded-md" aria-label="Loading user menu" />
        </div>
      </header>
    )
  }

  if (dataError) {
    return (
      <header
        className="flex h-16 items-center justify-between border-b border-border bg-card px-6"
        role="banner"
        aria-label="Dashboard header with error"
      >
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-xl font-semibold text-foreground">{title}</h1>
            {description && <p className="text-sm text-muted-foreground">{description}</p>}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-sm text-destructive" role="alert">
            Error loading data
          </p>
        </div>
      </header>
    )
  }

  const alertCount = (realTimeData?.alerts || []).length

  return (
    <header
      className="flex h-16 items-center justify-between border-b border-border bg-card px-6"
      role="banner"
      aria-label="Dashboard header"
    >
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-xl font-semibold text-foreground">{title}</h1>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative w-64" ref={searchResultsRef}>
          <label htmlFor="global-search" className="sr-only">
            Search samples, suppliers, and data
          </label>
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id="global-search"
            ref={searchInputRef}
            placeholder="Search samples, suppliers..."
            className="pl-10 bg-background focus:ring-2 focus:ring-primary focus:ring-offset-2"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => setShowResults(searchQuery.length > 0)}
            onKeyDown={handleSearchKeyDown}
            aria-expanded={showResults}
            aria-haspopup="listbox"
            aria-autocomplete="list"
            role="combobox"
            aria-describedby="search-description"
          />
          <div id="search-description" className="sr-only">
            Search for samples, suppliers, and other data. Use arrow keys to navigate results.
          </div>
          {showResults && (
            <div
              className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-lg z-50 max-h-60 overflow-auto"
              role="listbox"
              aria-label="Search results"
            >
              {isSearching ? (
                <div className="p-3 text-sm text-muted-foreground" role="status" aria-live="polite">
                  Searching...
                </div>
              ) : searchResults.length > 0 ? (
                searchResults.map((result, index) => (
                  <div
                    key={index}
                    className="p-3 hover:bg-accent cursor-pointer border-b border-border last:border-b-0 focus:bg-accent focus:outline-none"
                    role="option"
                    tabIndex={0}
                    aria-selected={false}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        // Handle result selection
                        setShowResults(false)
                      }
                    }}
                  >
                    <div className="font-medium text-sm">{result.name}</div>
                    <div className="text-xs text-muted-foreground capitalize">{result.type}</div>
                  </div>
                ))
              ) : (
                <div className="p-3 text-sm text-muted-foreground" role="status">
                  No results found
                </div>
              )}
            </div>
          )}
        </div>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="relative focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label={`Notifications${alertCount > 0 ? ` (${alertCount} unread)` : ""}`}
              aria-describedby="notification-count"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              {alertCount > 0 && (
                <Badge
                  className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs bg-destructive"
                  id="notification-count"
                  aria-label={`${alertCount} unread notifications`}
                >
                  {alertCount}
                </Badge>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80" aria-label="Notifications menu">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {(realTimeData?.alerts || []).length === 0 ? (
              <DropdownMenuItem disabled>
                <span className="text-muted-foreground">No new notifications</span>
              </DropdownMenuItem>
            ) : (
              (realTimeData?.alerts || []).map((alert) => (
                <DropdownMenuItem
                  key={alert.id}
                  className="flex flex-col items-start gap-1 p-3 focus:bg-accent"
                  role="menuitem"
                  aria-describedby={`alert-${alert.id}`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        alert.type === "critical"
                          ? "bg-destructive"
                          : alert.type === "warning"
                            ? "bg-yellow-500"
                            : "bg-chart-2"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-medium">
                      {alert.type === "critical"
                        ? "Critical Alert"
                        : alert.type === "warning"
                          ? "Warning"
                          : "Information"}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground" id={`alert-${alert.id}`}>
                    {alert.message}
                  </span>
                  <span className="text-xs text-muted-foreground">{alert.time}</span>
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center gap-2 focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="User account menu"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              <span className="hidden md:inline">Dr. Smith</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" aria-label="User account menu">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleProfile} className="cursor-pointer focus:bg-accent" role="menuitem">
              <User className="h-4 w-4 mr-2" aria-hidden="true" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleSettings} className="cursor-pointer focus:bg-accent" role="menuitem">
              <SettingsIcon className="h-4 w-4 mr-2" aria-hidden="true" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogout}
              className="cursor-pointer text-destructive focus:bg-accent focus:text-destructive"
              role="menuitem"
            >
              <LogOut className="h-4 w-4 mr-2" aria-hidden="true" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
