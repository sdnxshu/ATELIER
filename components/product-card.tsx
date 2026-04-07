"use client"

import Link from "next/link"
import type { Product } from "@/lib/data"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`} className="group">
      <div className="relative aspect-[3/4] bg-muted rounded-lg overflow-hidden mb-4">
        {/* Product image placeholder - in production would use actual images */}
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/40">
          <span className="text-xs uppercase tracking-wider">{product.category}</span>
        </div>
        
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="inline-flex items-center px-2 py-1 text-xs font-medium tracking-wide bg-primary text-primary-foreground rounded">
              NEW
            </span>
          )}
          {product.originalPrice && (
            <span className="inline-flex items-center px-2 py-1 text-xs font-medium tracking-wide bg-accent text-accent-foreground rounded">
              SALE
            </span>
          )}
        </div>
      </div>
      
      <div>
        <h3 className="text-sm font-medium text-foreground group-hover:text-foreground/80 transition-colors">
          {product.name}
        </h3>
        
        {/* Colors */}
        <div className="flex items-center gap-1.5 mt-2">
          {product.colors.slice(0, 4).map((color) => (
            <span
              key={color.name}
              className="w-3 h-3 rounded-full border border-border"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
          {product.colors.length > 4 && (
            <span className="text-xs text-muted-foreground">+{product.colors.length - 4}</span>
          )}
        </div>
        
        {/* Price */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-sm font-medium">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
