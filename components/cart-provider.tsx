"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { Product } from "@/lib/data"

export interface CartItem {
  product: Product
  quantity: number
  size: string
  color: { name: string; hex: string }
}

interface CartContextType {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (productId: string, size: string, colorName: string) => void
  updateQuantity: (productId: string, size: string, colorName: string, quantity: number) => void
  clearCart: () => void
  itemCount: number
  subtotal: number
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart))
      } catch (e) {
        console.error("Failed to parse cart:", e)
      }
    }
    setIsHydrated(true)
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("cart", JSON.stringify(items))
    }
  }, [items, isHydrated])

  const addItem = (newItem: CartItem) => {
    setItems(currentItems => {
      const existingIndex = currentItems.findIndex(
        item => 
          item.product.id === newItem.product.id && 
          item.size === newItem.size && 
          item.color.name === newItem.color.name
      )

      if (existingIndex > -1) {
        const updatedItems = [...currentItems]
        updatedItems[existingIndex].quantity += newItem.quantity
        return updatedItems
      }

      return [...currentItems, newItem]
    })
    setIsOpen(true)
  }

  const removeItem = (productId: string, size: string, colorName: string) => {
    setItems(currentItems => 
      currentItems.filter(
        item => !(item.product.id === productId && item.size === size && item.color.name === colorName)
      )
    )
  }

  const updateQuantity = (productId: string, size: string, colorName: string, quantity: number) => {
    if (quantity < 1) {
      removeItem(productId, size, colorName)
      return
    }

    setItems(currentItems =>
      currentItems.map(item =>
        item.product.id === productId && item.size === size && item.color.name === colorName
          ? { ...item, quantity }
          : item
      )
    )
  }

  const clearCart = () => {
    setItems([])
  }

  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0)

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      itemCount,
      subtotal,
      isOpen,
      setIsOpen,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
