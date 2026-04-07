import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { getFeaturedProducts, getNewArrivals, categories } from "@/lib/data"

export default function HomePage() {
  const featuredProducts = getFeaturedProducts()
  const newArrivals = getNewArrivals()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-16 lg:py-24">
              <div className="text-center lg:text-left">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-balance">
                  Timeless elegance
                  <br />
                  meets modern design
                </h1>
                <p className="mt-6 text-lg text-muted-foreground max-w-md mx-auto lg:mx-0 text-pretty">
                  Discover our curated collection of contemporary essentials crafted for the modern wardrobe.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button size="lg" asChild>
                    <Link href="/shop">
                      Shop Collection
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="/shop?category=New">
                      New Arrivals
                    </Link>
                  </Button>
                </div>
              </div>
              
              {/* Hero image placeholder */}
              <div className="relative aspect-[4/5] lg:aspect-[3/4] bg-muted rounded-lg overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/30">
                  <span className="text-sm uppercase tracking-widest">Hero Image</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl lg:text-4xl tracking-tight">Shop by Category</h2>
              <p className="mt-3 text-muted-foreground">Explore our carefully curated collections</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
              {categories.filter(c => c !== "All").map((category) => (
                <Link
                  key={category}
                  href={`/shop?category=${category}`}
                  className="group relative aspect-[3/4] bg-muted rounded-lg overflow-hidden"
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs text-muted-foreground/40 uppercase tracking-wider">{category}</span>
                  </div>
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-foreground/60 to-transparent">
                    <h3 className="text-sm font-medium text-white tracking-wide uppercase">{category}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 lg:py-24 bg-card">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="font-serif text-3xl lg:text-4xl tracking-tight">Featured</h2>
                <p className="mt-2 text-muted-foreground">Our most coveted pieces</p>
              </div>
              <Button variant="ghost" asChild className="hidden sm:inline-flex">
                <Link href="/shop">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {featuredProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            <div className="mt-8 text-center sm:hidden">
              <Button variant="outline" asChild>
                <Link href="/shop">
                  View All Products
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* New Arrivals */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="font-serif text-3xl lg:text-4xl tracking-tight">New Arrivals</h2>
                <p className="mt-2 text-muted-foreground">Fresh additions to our collection</p>
              </div>
              <Button variant="ghost" asChild className="hidden sm:inline-flex">
                <Link href="/shop?category=New">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-16 lg:py-24 bg-muted">
          <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl lg:text-4xl tracking-tight">Stay Connected</h2>
            <p className="mt-4 text-muted-foreground text-pretty">
              Subscribe to receive exclusive offers, early access to new arrivals, and style inspiration.
            </p>
            <form className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                required
              />
              <Button type="submit" size="lg">
                Subscribe
              </Button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
