'use client'

import Link from 'next/link'
import { useCart } from '@/context/CartContext'

export default function Header() {
  const { getCartCount } = useCart()
  const cartCount = getCartCount()

  return (
    <header className="bg-red-600 text-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-3xl">🥟</span>
            <div>
              <h1 className="text-2xl font-bold">Golden Dragon</h1>
              <p className="text-xs text-red-100">Authentic Dim Sum</p>
            </div>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              href="/"
              className="hover:text-red-200 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/menu"
              className="hover:text-red-200 transition-colors font-medium"
            >
              Menu
            </Link>
            <Link
              href="/cart"
              className="relative hover:text-red-200 transition-colors font-medium flex items-center space-x-1"
            >
              <span>🛒</span>
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-900 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}

