"use client"

import { useState, useEffect, useRef } from "react"

// Simulate real-time data updates
export function useRealTimeData() {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const initializationRef = useRef(false)

  const [data, setData] = useState({
    activeTests: 3,
    suppliers: 15,
    authenticityRate: 87.3,
    totalSamples: 2847,
    recentTests: [
      { id: "TUL-2024-001", herb: "Turmeric", supplier: "Himalayan Herbs", status: "authentic", confidence: 94.2 },
      { id: "ASH-2024-002", herb: "Ashwagandha", supplier: "Kerala Spices", status: "adulterated", confidence: 89.7 },
      { id: "GIN-2024-003", herb: "Ginseng", supplier: "Mountain Botanicals", status: "authentic", confidence: 96.1 },
    ],
    alerts: [
      { id: 1, type: "critical", message: "Sample TUL-2024-001 flagged for potential adulteration", time: "2 min ago" },
      { id: 2, type: "warning", message: "Supplier quality score dropped below threshold", time: "15 min ago" },
      { id: 3, type: "info", message: "New batch of samples received for testing", time: "1 hour ago" },
      { id: 4, type: "warning", message: "RF sensor calibration required", time: "2 hours ago" },
      { id: 5, type: "info", message: "NIR spectrum analysis completed", time: "3 hours ago" },
    ],
    suppliersList: [
      { name: "Himalayan Herbs Co.", score: 96.2, samples: 234, authenticity: 98.1 },
      { name: "Kerala Spices Ltd.", score: 89.4, samples: 189, authenticity: 91.2 },
      { name: "Mountain Botanicals", score: 94.7, samples: 156, authenticity: 95.8 },
      { name: "Organic Valley", score: 87.3, samples: 143, authenticity: 89.4 },
      { name: "Pure Botanics", score: 92.1, samples: 167, authenticity: 93.7 },
      { name: "Nature's Best", score: 88.9, samples: 134, authenticity: 90.2 },
      { name: "Green Earth Co.", score: 91.5, samples: 178, authenticity: 94.1 },
      { name: "Herbal Solutions", score: 85.7, samples: 123, authenticity: 87.9 },
      { name: "Premium Herbs", score: 93.8, samples: 198, authenticity: 95.4 },
      { name: "Traditional Remedies", score: 86.2, samples: 145, authenticity: 88.6 },
      { name: "Botanical Extracts", score: 90.3, samples: 156, authenticity: 92.1 },
      { name: "Natural Wellness", score: 89.7, samples: 167, authenticity: 91.8 },
      { name: "Ayurvedic Herbs", score: 94.1, samples: 189, authenticity: 96.2 },
      { name: "Organic Essentials", score: 87.9, samples: 134, authenticity: 89.7 },
      { name: "Herbal Harmony", score: 91.2, samples: 145, authenticity: 93.4 },
    ],
  })

  useEffect(() => {
    if (initializationRef.current) return

    const initializeData = async () => {
      try {
        initializationRef.current = true
        console.log("[v0] Initializing dashboard data...")
        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000))
        setIsLoading(false)
        console.log("[v0] Dashboard data loaded successfully")
      } catch (err) {
        console.error("[v0] Error loading dashboard data:", err)
        setError("Failed to load dashboard data")
        setIsLoading(false)
      }
    }

    initializeData()

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    intervalRef.current = setInterval(() => {
      if (!isLoading && initializationRef.current) {
        setData((prev) => ({
          ...prev,
          activeTests: Math.max(1, prev.activeTests + Math.floor(Math.random() * 3) - 1),
          alerts:
            prev.alerts.length > 0 && Math.random() > 0.9
              ? [
                  ...prev.alerts,
                  {
                    id: Date.now(),
                    type: "info" as const,
                    message: "New test result available",
                    time: "Just now",
                  },
                ]
              : prev.alerts,
          authenticityRate: Math.max(70, Math.min(99, prev.authenticityRate + (Math.random() - 0.5) * 0.5)),
        }))
      }
    }, 5000)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [isLoading])

  return { data, isLoading, error }
}

export function useSearchData() {
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const search = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }

    setIsSearching(true)

    searchTimeoutRef.current = setTimeout(() => {
      const mockResults = [
        { type: "sample", id: "TUL-2024-001", name: "Turmeric Sample", supplier: "Himalayan Herbs" },
        { type: "supplier", id: "himalayan-herbs", name: "Himalayan Herbs Co.", score: 96.2 },
        { type: "herb", id: "turmeric", name: "Turmeric (Curcuma longa)", samples: 234 },
      ].filter(
        (item) =>
          item.name.toLowerCase().includes(query.toLowerCase()) ||
          (item.supplier && item.supplier.toLowerCase().includes(query.toLowerCase())),
      )

      setSearchResults(mockResults)
      setIsSearching(false)
    }, 300)
  }

  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current)
      }
    }
  }, [])

  return { searchResults, isSearching, search }
}
