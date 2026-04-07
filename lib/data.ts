export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  description: string
  category: string
  colors: { name: string; hex: string }[]
  sizes: string[]
  images: string[]
  isNew?: boolean
  isFeatured?: boolean
}

export const categories = [
  "All",
  "Tops",
  "Bottoms",
  "Outerwear",
  "Dresses",
  "Accessories"
]

export const sizes = ["XS", "S", "M", "L", "XL", "XXL"]

export const colors = [
  { name: "Black", hex: "#1a1a1a" },
  { name: "White", hex: "#ffffff" },
  { name: "Navy", hex: "#1e3a5f" },
  { name: "Beige", hex: "#d4c5b5" },
  { name: "Olive", hex: "#5c6b4e" },
  { name: "Burgundy", hex: "#722f37" },
]

export const products: Product[] = [
  {
    id: "1",
    name: "Oversized Wool Blend Coat",
    price: 289,
    originalPrice: 349,
    description: "A timeless oversized coat crafted from a luxurious wool blend. Features a notch lapel, dropped shoulders, and a relaxed silhouette that effortlessly layers over any outfit. The perfect statement piece for transitional weather.",
    category: "Outerwear",
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Beige", hex: "#d4c5b5" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: ["/products/coat-1.jpg", "/products/coat-1-alt.jpg"],
    isNew: true,
    isFeatured: true,
  },
  {
    id: "2",
    name: "Relaxed Cashmere Sweater",
    price: 195,
    description: "Soft, lightweight cashmere in a relaxed fit. Features ribbed trim at the neckline, cuffs, and hem. A versatile essential that transitions seamlessly from day to night.",
    category: "Tops",
    colors: [
      { name: "Beige", hex: "#d4c5b5" },
      { name: "Navy", hex: "#1e3a5f" },
      { name: "Olive", hex: "#5c6b4e" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: ["/products/sweater-1.jpg"],
    isFeatured: true,
  },
  {
    id: "3",
    name: "High-Waisted Tailored Trousers",
    price: 145,
    description: "Impeccably tailored high-waisted trousers in a classic straight leg silhouette. Crafted from premium stretch wool for comfort and structure. Features side pockets and a concealed zip closure.",
    category: "Bottoms",
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Navy", hex: "#1e3a5f" },
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    images: ["/products/trousers-1.jpg"],
    isFeatured: true,
  },
  {
    id: "4",
    name: "Silk Button-Down Shirt",
    price: 175,
    description: "A refined button-down shirt in flowing silk. Features a relaxed fit, classic collar, and mother-of-pearl buttons. The perfect blend of sophistication and comfort.",
    category: "Tops",
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Black", hex: "#1a1a1a" },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: ["/products/shirt-1.jpg"],
    isNew: true,
  },
  {
    id: "5",
    name: "Midi Slip Dress",
    price: 165,
    originalPrice: 210,
    description: "An effortlessly elegant slip dress in luxurious satin. Features a bias cut for a flattering drape, adjustable straps, and a subtle cowl neckline. Perfect for evening or layered under knitwear.",
    category: "Dresses",
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Burgundy", hex: "#722f37" },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: ["/products/dress-1.jpg"],
    isFeatured: true,
  },
  {
    id: "6",
    name: "Structured Leather Tote",
    price: 325,
    description: "A sophisticated leather tote with clean lines and impeccable craftsmanship. Features an interior zip pocket, magnetic closure, and reinforced handles for everyday durability.",
    category: "Accessories",
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Beige", hex: "#d4c5b5" },
    ],
    sizes: ["One Size"],
    images: ["/products/bag-1.jpg"],
    isNew: true,
  },
  {
    id: "7",
    name: "Cropped Wool Cardigan",
    price: 155,
    description: "A beautifully crafted cropped cardigan in soft wool. Features a relaxed fit, V-neckline, and horn buttons. An elevated layering piece for any wardrobe.",
    category: "Tops",
    colors: [
      { name: "Beige", hex: "#d4c5b5" },
      { name: "Black", hex: "#1a1a1a" },
      { name: "Navy", hex: "#1e3a5f" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: ["/products/cardigan-1.jpg"],
  },
  {
    id: "8",
    name: "Wide-Leg Linen Pants",
    price: 125,
    description: "Relaxed wide-leg pants in breathable linen. Features an elasticated waist, side pockets, and a flowing silhouette. Perfect for warm weather sophistication.",
    category: "Bottoms",
    colors: [
      { name: "White", hex: "#ffffff" },
      { name: "Olive", hex: "#5c6b4e" },
      { name: "Beige", hex: "#d4c5b5" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: ["/products/pants-1.jpg"],
  },
  {
    id: "9",
    name: "Quilted Bomber Jacket",
    price: 245,
    description: "A modern take on the classic bomber, featuring quilted panels and a sleek silhouette. Crafted with premium materials for warmth without bulk.",
    category: "Outerwear",
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Olive", hex: "#5c6b4e" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: ["/products/bomber-1.jpg"],
    isNew: true,
  },
  {
    id: "10",
    name: "Merino Wool Scarf",
    price: 85,
    description: "A luxuriously soft merino wool scarf with fringed edges. Generous proportions allow for multiple styling options. An essential cold-weather accessory.",
    category: "Accessories",
    colors: [
      { name: "Beige", hex: "#d4c5b5" },
      { name: "Navy", hex: "#1e3a5f" },
      { name: "Burgundy", hex: "#722f37" },
    ],
    sizes: ["One Size"],
    images: ["/products/scarf-1.jpg"],
  },
  {
    id: "11",
    name: "Wrap Maxi Dress",
    price: 195,
    description: "An elegant wrap dress in flowing crepe. Features a flattering V-neckline, adjustable waist tie, and graceful maxi length. Transitions effortlessly from day to evening.",
    category: "Dresses",
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Navy", hex: "#1e3a5f" },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: ["/products/dress-2.jpg"],
  },
  {
    id: "12",
    name: "Ribbed Turtleneck",
    price: 95,
    description: "A classic ribbed turtleneck in soft cotton blend. Features a slim fit and elevated ribbed texture. A wardrobe essential that pairs with everything.",
    category: "Tops",
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "White", hex: "#ffffff" },
      { name: "Beige", hex: "#d4c5b5" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: ["/products/turtleneck-1.jpg"],
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "All") return products
  return products.filter(p => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.isFeatured)
}

export function getNewArrivals(): Product[] {
  return products.filter(p => p.isNew)
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(p => 
    p.name.toLowerCase().includes(lowercaseQuery) ||
    p.description.toLowerCase().includes(lowercaseQuery) ||
    p.category.toLowerCase().includes(lowercaseQuery)
  )
}
