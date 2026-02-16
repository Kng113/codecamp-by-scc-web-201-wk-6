'use client'

import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { useEffect, useState, useCallback } from 'react'

export default function VenuesFilterBar() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  // URL-driven state
  const categoryFromUrl = searchParams.get('sports') ?? ''
  const searchFromUrl = searchParams.get('search') ?? ''

  const [search, setSearch] = useState(searchFromUrl)

  // Keep local state synced with URL
  useEffect(() => {
    setSearch(searchFromUrl)
  }, [searchFromUrl])

  // Stable update function
  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString())

      Object.entries(updates).forEach(([key, value]) => {
        if (!value) {
          params.delete(key)
        } else {
          params.set(key, value)
        }
      })

      const newUrl = `${pathname}?${params.toString()}`
      router.push(newUrl, { scroll: false })
    },
    [searchParams, pathname, router]
  )

  // Debounced search update
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (search !== searchFromUrl) {
        updateParams({ search: search || null })
      }
    }, 300)

    return () => clearTimeout(timeout)
  }, [search, searchFromUrl, updateParams])

  return (
    <div className="flex flex-wrap gap-3 items-center">
      {/* Search input */}
      <input
        type="text"
        placeholder="Search venues…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded px-3 py-2 w-64"
      />

      {/* Category filter */}
      <select
        value={categoryFromUrl}
        onChange={(e) =>
          updateParams({ sports: e.target.value || null })
        }
        className="border rounded px-3 py-2"
      >
        <option value="">All venues</option>
        <option value="futsal">Futsal</option>
        <option value="basketball">Basketball</option>
        <option value="pickleball">Pickleball</option>
        <option value="badminton">Badminton</option>
      </select>
    </div>
  )
}