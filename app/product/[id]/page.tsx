"use client"

import { useState } from "react"
import { use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronLeft, Minus, Plus, Heart, Truck, RefreshCcw, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { useCart } from "@/components/cart-provider"
import { getProductById, products } from "@/lib/data"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = use(params)
  const product = getProductById(resolvedParams.id)
  
  const { addItem } = useCart()
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || { name: "", hex: "" })
  const [selectedSize, setSelectedSize] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)

  if (!product) {
    notFound()
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    if (!selectedSize) {
      return
    }

    addItem({
      product,
      quantity,
      size: selectedSize,
      color: selectedColor,
    })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <Link 
              href="/shop" 
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back to Shop
            </Link>
          </nav>

          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/30">
                  <span className="text-sm uppercase tracking-wider">{product.category}</span>
                </div>
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && (
                    <span className="inline-flex items-center px-3 py-1 text-xs font-medium tracking-wide bg-primary text-primary-foreground rounded">
                      NEW
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="inline-flex items-center px-3 py-1 text-xs font-medium tracking-wide bg-accent text-accent-foreground rounded">
                      SALE
                    </span>
                  )}
                </div>
              </div>
              
              {/* Thumbnail Images */}
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImageIndex(index)}
                      className={`w-20 h-24 bg-muted rounded-lg overflow-hidden border-2 transition-colors ${
                        activeImageIndex === index ? "border-primary" : "border-transparent"
                      }`}
                    >
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground/30">
                        <span className="text-[10px]">{index + 1}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="mt-8 lg:mt-0">
              <div className="sticky top-24">
                {/* Category */}
                <p className="text-sm text-muted-foreground tracking-wide uppercase">
                  {product.category}
                </p>
                
                {/* Title */}
                <h1 className="mt-2 font-serif text-3xl lg:text-4xl tracking-tight">
                  {product.name}
                </h1>
                
                {/* Price */}
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-2xl font-medium">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-lg text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  {product.description}
                </p>

                {/* Color Selection */}
                <div className="mt-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium tracking-wide">COLOR</h3>
                    <span className="text-sm text-muted-foreground">{selectedColor.name}</span>
                  </div>
                  <div className="mt-3 flex gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`w-10 h-10 rounded-full border-2 transition-all ${
                          selectedColor.name === color.name
                            ? "ring-2 ring-offset-2 ring-primary"
                            : "hover:scale-110"
                        }`}
                        style={{ 
                          backgroundColor: color.hex, 
                          borderColor: color.hex === "#ffffff" ? "#e5e5e5" : color.hex 
                        }}
                        aria-label={color.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                <div className="mt-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium tracking-wide">SIZE</h3>
                    <button className="text-sm text-muted-foreground underline hover:text-foreground transition-colors">
                      Size Guide
                    </button>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 text-sm border rounded-lg transition-colors ${
                          selectedSize === size
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border hover:border-foreground"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  {!selectedSize && (
                    <p className="mt-2 text-sm text-muted-foreground">Please select a size</p>
                  )}
                </div>

                {/* Quantity */}
                <div className="mt-8">
                  <h3 className="text-sm font-medium tracking-wide mb-3">QUANTITY</h3>
                  <div className="inline-flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-muted transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-6 text-sm font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-muted transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex gap-4">
                  <Button
                    size="lg"
                    className="flex-1"
                    onClick={handleAddToCart}
                    disabled={!selectedSize}
                  >
                    Add to Bag
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <Heart className={`h-5 w-5 ${isWishlisted ? "fill-current text-accent" : ""}`} />
                  </Button>
                </div>

                {/* Features */}
                <div className="mt-10 pt-8 border-t border-border space-y-4">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Truck className="h-5 w-5" />
                    <span>Free shipping on orders over $150</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <RefreshCcw className="h-5 w-5" />
                    <span>Free returns within 30 days</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Shield className="h-5 w-5" />
                    <span>Secure checkout</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="mt-24 pt-16 border-t border-border">
              <h2 className="font-serif text-2xl lg:text-3xl tracking-tight mb-8">You May Also Like</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {relatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
