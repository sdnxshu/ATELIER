"use client"

import { useState, useEffect, useRef } from "react"
import { X, Search } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { searchProducts, type Product } from "@/lib/data"

interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Product[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      inputRef.current?.focus()
    } else {
      setQuery("")
      setResults([])
    }
  }, [open])

  useEffect(() => {
    if (query.length > 1) {
      setResults(searchProducts(query))
    } else {
      setResults([])
    }
  }, [query])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false)
      }
    }

    if (open) {
      document.addEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [open, onOpenChange])

  if (!open) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-foreground/20 z-50"
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />
      
      {/* Dialog */}
      <div className="fixed inset-x-4 top-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:top-20 md:w-full md:max-w-2xl bg-card rounded-lg shadow-xl z-50">
        <div className="p-4">
          <div className="flex items-center gap-3">
            <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" />
            <Input
              ref={inputRef}
              type="search"
              placeholder="Search for products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 border-0 bg-transparent focus-visible:ring-0 text-lg placeholder:text-muted-foreground"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
              aria-label="Close search"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {results.length > 0 && (
          <div className="border-t border-border max-h-96 overflow-y-auto">
            <ul className="divide-y divide-border">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/product/${product.id}`}
                    onClick={() => onOpenChange(false)}
                    className="flex items-center gap-4 px-4 py-4 hover:bg-muted transition-colors"
                  >
                    <div className="w-16 h-20 bg-muted rounded flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium truncate">{product.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{product.category}</p>
                      <p className="text-sm font-medium mt-1">${product.price}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {query.length > 1 && results.length === 0 && (
          <div className="border-t border-border p-8 text-center">
            <p className="text-muted-foreground">No results found for &ldquo;{query}&rdquo;</p>
          </div>
        )}
      </div>
    </>
  )
}
