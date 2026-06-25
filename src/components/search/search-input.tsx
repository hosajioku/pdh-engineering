'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'

export function SearchInput() {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`)
      setIsOpen(false)
      setQuery('')
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 rounded-lg hover:bg-background-alt transition-colors"
        aria-label="Open search"
      >
        <Search className="size-5 text-text-secondary" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-xl mx-4">
            <form onSubmit={handleSubmit} className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-text-secondary" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services, projects, products..."
                className="w-full rounded-xl border border-border-medium bg-white pl-12 pr-12 py-4 text-body-lg text-text-primary shadow-xl focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-background-alt transition-colors"
                aria-label="Close search"
              >
                <X className="size-5 text-text-secondary" />
              </button>
            </form>
            <p className="mt-3 text-caption text-white/60 text-center">
              Press Enter to search or Esc to close
            </p>
          </div>
        </div>
      )}
    </>
  )
}
