'use client'

import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function VenuesFilterBar() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  // URL-driven state
  const categoryFromUrl = searchParams.get('sports') ?? ''
  const searchFromUrl = searchParams.get('search') ?? ''

  const [search, setSearch] = useState(searchFromUrl)

  // Keep local state in sync with URL
  useEffect(() => {
    setSearch(searchFromUrl)
  }, [searchFromUrl])

  // Updates query params in URL
  function updateParams(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString())

    Object.entries(updates).forEach(([key, value]) => {
      if (!value) {
        params.delete(key)
      } else {
        params.set(key, value)
      }
    })

    router.push(`${pathname}?${params.toString()}`)
  }

  // Debounce search updates
  useEffect(() => {
    const timeout = setTimeout(() => {
      updateParams({ search: search || null })
    }, 300)

    return () => clearTimeout(timeout)
  }, [search]) // no need for eslint-disable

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



// 'use client'
// import Link from 'next/link'
// import {usePathname, useRouter, useSearchParams} from 'next/navigation'
// import { useCallback } from 'react'

// export default function FilterBar(){
//     const searchParams = useSearchParams()
//     const sport = searchParams.get('sport') ///|| 'all'
//     // const search = searchParams.get('search')
 
//   // This will be logged on the server during the initial render
//   // and on the client on subsequent navigations.
//     console.log(sport)
 
//     return <>Search: {sport}</>
// }
// 'use client'
 
// export default function FilterBar() {
//   const router = useRouter()
//   const pathname = usePathname()
//   const searchParams = useSearchParams()
 
//   // Get a new searchParams string by merging the current
//   // searchParams with a provided key/value pair
//   const createQueryString = useCallback(
//     (name: string, value: string) => {
//       const params = new URLSearchParams(searchParams.toString())
//       params.set(name, value)
 
//       return params.toString()
//     },
//     [searchParams]
//   )
//     const search = searchParams.get('search')
//   console.log(search)

//   return (
//     <>
//       <p>Sort By</p>
 
//       {/* using useRouter */}
//       <div>
//         <button
//         onClick={() => {
//           // <pathname>?sort=asc
//           router.push(pathname + '?' + createQueryString('sort', 'asc'))
//         }}
//       >
//         ASC
//         </button>
//       </div>
      
 
//       {/* using <Link> */}
//       <div>
//         <Link
//         href={
//           // <pathname>?sort=desc
//           pathname + '?' + createQueryString('sort', 'desc')
//         }
//       >
//         DESC
//       </Link>
//       </div>
//     </>
//   )
// }