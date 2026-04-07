import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="font-serif text-2xl tracking-[0.2em] mb-4">ATELIER</h2>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Timeless elegance meets contemporary design. Crafted for the modern individual.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-sm font-medium tracking-wide mb-4">SHOP</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/shop?category=Tops" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Tops
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Bottoms" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Bottoms
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Outerwear" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Outerwear
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Dresses" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Dresses
                </Link>
              </li>
              <li>
                <Link href="/shop?category=Accessories" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-sm font-medium tracking-wide mb-4">HELP</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Customer Service
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-sm font-medium tracking-wide mb-4">ABOUT</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Press
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-primary-foreground/60">
              &copy; {new Date().getFullYear()} ATELIER. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-xs text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-xs text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
