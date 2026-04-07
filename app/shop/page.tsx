"use client"

import { useState, useMemo, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Filter, SlidersHorizontal, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { products, categories, sizes, colors } from "@/lib/data"

type SortOption = "featured" | "newest" | "price-asc" | "price-desc"

export default function ShopPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const [filterOpen, setFilterOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<SortOption>("featured")
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500])

  // Initialize from URL params
  useEffect(() => {
    const category = searchParams.get("category")
    if (category) {
      if (category === "New") {
        setSelectedCategory("All")
      } else {
        setSelectedCategory(category)
      }
    }
  }, [searchParams])

  const filteredProducts = useMemo(() => {
    let filtered = [...products]

    // Filter by "New" arrivals if URL param
    const urlCategory = searchParams.get("category")
    if (urlCategory === "New") {
      filtered = filtered.filter(p => p.isNew)
    }

    // Category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }

    // Size filter
    if (selectedSizes.length > 0) {
      filtered = filtered.filter(p => 
        p.sizes.some(size => selectedSizes.includes(size))
      )
    }

    // Color filter
    if (selectedColors.length > 0) {
      filtered = filtered.filter(p => 
        p.colors.some(color => selectedColors.includes(color.name))
      )
    }

    // Price filter
    filtered = filtered.filter(p => 
      p.price >= priceRange[0] && p.price <= priceRange[1]
    )

    // Sort
    switch (sortBy) {
      case "newest":
        filtered = filtered.filter(p => p.isNew).concat(filtered.filter(p => !p.isNew))
        break
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "featured":
      default:
        filtered = filtered.filter(p => p.isFeatured).concat(filtered.filter(p => !p.isFeatured))
    }

    return filtered
  }, [selectedCategory, selectedSizes, selectedColors, sortBy, priceRange, searchParams])

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    )
  }

  const toggleColor = (color: string) => {
    setSelectedColors(prev => 
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    )
  }

  const clearFilters = () => {
    setSelectedCategory("All")
    setSelectedSizes([])
    setSelectedColors([])
    setPriceRange([0, 500])
    router.push("/shop")
  }

  const hasActiveFilters = selectedCategory !== "All" || selectedSizes.length > 0 || selectedColors.length > 0 || priceRange[0] > 0 || priceRange[1] < 500

  const pageTitle = searchParams.get("category") === "New" ? "New Arrivals" : "Shop All"

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <div className="bg-card border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            <h1 className="font-serif text-3xl lg:text-4xl tracking-tight">{pageTitle}</h1>
            <p className="mt-2 text-muted-foreground">
              {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-8">
            <Button
              variant="outline"
              onClick={() => setFilterOpen(!filterOpen)}
              className="lg:hidden"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
              {hasActiveFilters && (
                <span className="ml-2 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                  !
                </span>
              )}
            </Button>

            <div className="hidden lg:flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Filters:</span>
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear all
                </Button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-muted-foreground hidden sm:inline">
                Sort by:
              </label>
              <div className="relative">
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none bg-card border border-border rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="lg:grid lg:grid-cols-4 lg:gap-12">
            {/* Filters Sidebar - Desktop */}
            <aside className="hidden lg:block space-y-8">
              {/* Categories */}
              <div>
                <h3 className="text-sm font-medium tracking-wide mb-4">CATEGORY</h3>
                <ul className="space-y-2">
                  {categories.map((category) => (
                    <li key={category}>
                      <button
                        onClick={() => setSelectedCategory(category)}
                        className={`text-sm transition-colors ${
                          selectedCategory === category 
                            ? "text-foreground font-medium" 
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="text-sm font-medium tracking-wide mb-4">SIZE</h3>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={`px-3 py-1.5 text-sm border rounded transition-colors ${
                        selectedSizes.includes(size)
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:border-foreground"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div>
                <h3 className="text-sm font-medium tracking-wide mb-4">COLOR</h3>
                <div className="flex flex-wrap gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => toggleColor(color.name)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        selectedColors.includes(color.name)
                          ? "ring-2 ring-offset-2 ring-primary"
                          : "hover:scale-110"
                      }`}
                      style={{ backgroundColor: color.hex, borderColor: color.hex === "#ffffff" ? "#e5e5e5" : color.hex }}
                      title={color.name}
                      aria-label={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-sm font-medium tracking-wide mb-4">PRICE</h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full accent-primary"
                  />
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Mobile Filters Drawer */}
            {filterOpen && (
              <>
                <div 
                  className="fixed inset-0 bg-foreground/20 z-40 lg:hidden"
                  onClick={() => setFilterOpen(false)}
                  aria-hidden="true"
                />
                <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-card z-50 lg:hidden overflow-y-auto">
                  <div className="sticky top-0 bg-card border-b border-border px-4 py-4 flex items-center justify-between">
                    <h2 className="font-medium">Filters</h2>
                    <Button variant="ghost" size="icon" onClick={() => setFilterOpen(false)}>
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                  
                  <div className="p-4 space-y-8">
                    {/* Categories */}
                    <div>
                      <h3 className="text-sm font-medium tracking-wide mb-4">CATEGORY</h3>
                      <ul className="space-y-2">
                        {categories.map((category) => (
                          <li key={category}>
                            <button
                              onClick={() => setSelectedCategory(category)}
                              className={`text-sm transition-colors ${
                                selectedCategory === category 
                                  ? "text-foreground font-medium" 
                                  : "text-muted-foreground hover:text-foreground"
                              }`}
                            >
                              {category}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Sizes */}
                    <div>
                      <h3 className="text-sm font-medium tracking-wide mb-4">SIZE</h3>
                      <div className="flex flex-wrap gap-2">
                        {sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => toggleSize(size)}
                            className={`px-3 py-1.5 text-sm border rounded transition-colors ${
                              selectedSizes.includes(size)
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border hover:border-foreground"
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Colors */}
                    <div>
                      <h3 className="text-sm font-medium tracking-wide mb-4">COLOR</h3>
                      <div className="flex flex-wrap gap-3">
                        {colors.map((color) => (
                          <button
                            key={color.name}
                            onClick={() => toggleColor(color.name)}
                            className={`w-8 h-8 rounded-full border-2 transition-all ${
                              selectedColors.includes(color.name)
                                ? "ring-2 ring-offset-2 ring-primary"
                                : ""
                            }`}
                            style={{ backgroundColor: color.hex, borderColor: color.hex === "#ffffff" ? "#e5e5e5" : color.hex }}
                            title={color.name}
                            aria-label={color.name}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="sticky bottom-0 bg-card border-t border-border p-4 flex gap-3">
                    <Button variant="outline" className="flex-1" onClick={clearFilters}>
                      Clear
                    </Button>
                    <Button className="flex-1" onClick={() => setFilterOpen(false)}>
                      Apply
                    </Button>
                  </div>
                </div>
              </>
            )}

            {/* Products Grid */}
            <div className="lg:col-span-3">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-muted-foreground mb-4">No products found</p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
