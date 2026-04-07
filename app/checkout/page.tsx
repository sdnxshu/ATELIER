"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronLeft, Lock, CreditCard, Truck, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCart } from "@/components/cart-provider"

type CheckoutStep = "information" | "shipping" | "payment" | "confirmation"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, subtotal, clearCart } = useCart()
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("information")
  const [isProcessing, setIsProcessing] = useState(false)
  
  // Form state
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
    phone: "",
    shippingMethod: "standard",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvc: "",
  })

  const shipping = formData.shippingMethod === "express" ? 15 : subtotal >= 150 ? 0 : 10
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const updateForm = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleContinue = () => {
    if (currentStep === "information") {
      setCurrentStep("shipping")
    } else if (currentStep === "shipping") {
      setCurrentStep("payment")
    } else if (currentStep === "payment") {
      setIsProcessing(true)
      // Simulate payment processing
      setTimeout(() => {
        setIsProcessing(false)
        setCurrentStep("confirmation")
        clearCart()
      }, 2000)
    }
  }

  const steps: { key: CheckoutStep; label: string }[] = [
    { key: "information", label: "Information" },
    { key: "shipping", label: "Shipping" },
    { key: "payment", label: "Payment" },
  ]

  const currentStepIndex = steps.findIndex(s => s.key === currentStep)

  if (items.length === 0 && currentStep !== "confirmation") {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-serif text-2xl mb-4">Your bag is empty</h1>
          <p className="text-muted-foreground mb-8">Add some items to your bag to checkout.</p>
          <Button asChild>
            <Link href="/shop">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    )
  }

  if (currentStep === "confirmation") {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="font-serif text-3xl mb-4">Thank you for your order!</h1>
          <p className="text-muted-foreground mb-2">Order #ATL{Date.now().toString().slice(-8)}</p>
          <p className="text-muted-foreground mb-8">
            We&apos;ve sent a confirmation email to {formData.email || "your email address"}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link href="/shop">Continue Shopping</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/">Return Home</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="font-serif text-xl tracking-[0.2em]">
              ATELIER
            </Link>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="h-4 w-4" />
              Secure Checkout
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Back link */}
        <Link 
          href="/shop" 
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Back to Shop
        </Link>

        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          {/* Main Content */}
          <div className="lg:col-span-7">
            {/* Steps Indicator */}
            <nav className="mb-8">
              <ol className="flex items-center gap-2 text-sm">
                {steps.map((step, index) => (
                  <li key={step.key} className="flex items-center">
                    <button
                      onClick={() => index < currentStepIndex && setCurrentStep(step.key)}
                      disabled={index >= currentStepIndex}
                      className={`${
                        index <= currentStepIndex
                          ? "text-foreground"
                          : "text-muted-foreground"
                      } ${index < currentStepIndex ? "hover:underline cursor-pointer" : ""}`}
                    >
                      {step.label}
                    </button>
                    {index < steps.length - 1 && (
                      <ChevronLeft className="h-4 w-4 mx-2 rotate-180 text-muted-foreground" />
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            {/* Information Step */}
            {currentStep === "information" && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-lg font-medium mb-4">Contact Information</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateForm("email", e.target.value)}
                        placeholder="your@email.com"
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone (optional)</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => updateForm("phone", e.target.value)}
                        placeholder="(555) 555-5555"
                        className="mt-1.5"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-medium mb-4">Shipping Address</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => updateForm("firstName", e.target.value)}
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => updateForm("lastName", e.target.value)}
                          className="mt-1.5"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="address">Address</Label>
                      <Input
                        id="address"
                        value={formData.address}
                        onChange={(e) => updateForm("address", e.target.value)}
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="apartment">Apartment, suite, etc. (optional)</Label>
                      <Input
                        id="apartment"
                        value={formData.apartment}
                        onChange={(e) => updateForm("apartment", e.target.value)}
                        className="mt-1.5"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) => updateForm("city", e.target.value)}
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <Label htmlFor="state">State</Label>
                        <Input
                          id="state"
                          value={formData.state}
                          onChange={(e) => updateForm("state", e.target.value)}
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <Label htmlFor="zipCode">ZIP Code</Label>
                        <Input
                          id="zipCode"
                          value={formData.zipCode}
                          onChange={(e) => updateForm("zipCode", e.target.value)}
                          className="mt-1.5"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <Button size="lg" className="w-full" onClick={handleContinue}>
                  Continue to Shipping
                </Button>
              </div>
            )}

            {/* Shipping Step */}
            {currentStep === "shipping" && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-lg font-medium mb-4">Shipping Method</h2>
                  <div className="space-y-3">
                    <label className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${
                      formData.shippingMethod === "standard" ? "border-primary bg-primary/5" : "border-border hover:border-foreground/30"
                    }`}>
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          value="standard"
                          checked={formData.shippingMethod === "standard"}
                          onChange={(e) => updateForm("shippingMethod", e.target.value)}
                          className="accent-primary"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <Truck className="h-4 w-4" />
                            <span className="font-medium">Standard Shipping</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-0.5">5-7 business days</p>
                        </div>
                      </div>
                      <span className="font-medium">{subtotal >= 150 ? "FREE" : "$10.00"}</span>
                    </label>

                    <label className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${
                      formData.shippingMethod === "express" ? "border-primary bg-primary/5" : "border-border hover:border-foreground/30"
                    }`}>
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          value="express"
                          checked={formData.shippingMethod === "express"}
                          onChange={(e) => updateForm("shippingMethod", e.target.value)}
                          className="accent-primary"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <Truck className="h-4 w-4" />
                            <span className="font-medium">Express Shipping</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-0.5">2-3 business days</p>
                        </div>
                      </div>
                      <span className="font-medium">$15.00</span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" size="lg" className="flex-1" onClick={() => setCurrentStep("information")}>
                    Back
                  </Button>
                  <Button size="lg" className="flex-1" onClick={handleContinue}>
                    Continue to Payment
                  </Button>
                </div>
              </div>
            )}

            {/* Payment Step */}
            {currentStep === "payment" && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-lg font-medium mb-4">Payment</h2>
                  <div className="p-4 border border-border rounded-lg space-y-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CreditCard className="h-4 w-4" />
                      Credit Card
                    </div>
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        value={formData.cardNumber}
                        onChange={(e) => updateForm("cardNumber", e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cardName">Name on Card</Label>
                      <Input
                        id="cardName"
                        value={formData.cardName}
                        onChange={(e) => updateForm("cardName", e.target.value)}
                        className="mt-1.5"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input
                          id="expiry"
                          value={formData.expiry}
                          onChange={(e) => updateForm("expiry", e.target.value)}
                          placeholder="MM / YY"
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvc">CVC</Label>
                        <Input
                          id="cvc"
                          value={formData.cvc}
                          onChange={(e) => updateForm("cvc", e.target.value)}
                          placeholder="123"
                          className="mt-1.5"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" size="lg" className="flex-1" onClick={() => setCurrentStep("shipping")}>
                    Back
                  </Button>
                  <Button size="lg" className="flex-1" onClick={handleContinue} disabled={isProcessing}>
                    {isProcessing ? "Processing..." : `Pay $${total.toFixed(2)}`}
                  </Button>
                </div>

                <p className="text-xs text-muted-foreground text-center">
                  This is a demo checkout. No real payment will be processed.
                </p>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5 mt-12 lg:mt-0">
            <div className="bg-card rounded-lg border border-border p-6 sticky top-8">
              <h2 className="text-lg font-medium mb-6">Order Summary</h2>
              
              <ul className="divide-y divide-border mb-6">
                {items.map((item) => (
                  <li key={`${item.product.id}-${item.size}-${item.color.name}`} className="py-4 flex gap-4">
                    <div className="w-16 h-20 bg-muted rounded flex-shrink-0 relative">
                      <span className="absolute -top-2 -right-2 w-5 h-5 bg-muted-foreground text-card text-xs rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium truncate">{item.product.name}</h3>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {item.color.name} / {item.size}
                      </p>
                    </div>
                    <p className="text-sm font-medium">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax (estimated)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border flex justify-between">
                <span className="font-medium">Total</span>
                <span className="text-xl font-medium">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
