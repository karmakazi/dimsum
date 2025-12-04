import Link from 'next/link'
import Image from 'next/image'
import MenuItemCard from '@/components/MenuItemCard'
import { menuItems } from '@/lib/menuItems'

export default function Home() {
  const featuredItems = menuItems.slice(0, 6)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Authentic Dim Sum
              <br />
              Delivered Fresh
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-red-50">
              Experience the authentic taste of Cantonese dim sum, handcrafted daily
              and delivered to your doorstep.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/menu"
                className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-50 transition-colors"
              >
                Order Now
              </Link>
              <Link
                href="/menu"
                className="bg-red-800 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-900 transition-colors border-2 border-white"
              >
                View Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🥟</div>
              <h3 className="text-xl font-bold mb-2">Handmade Daily</h3>
              <p className="text-gray-600">
                Every dumpling is crafted by our expert chefs using traditional methods
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🚚</div>
              <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Fresh dim sum delivered hot to your door within 30-45 minutes
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-2">Authentic Recipes</h3>
              <p className="text-gray-600">
                Time-honored recipes passed down through generations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu Items */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Dishes</h2>
            <p className="text-xl text-gray-600">
              Our most popular dim sum selections
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredItems.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-block bg-red-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-colors"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-red-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-xl mb-8 text-red-50">
            Enjoy authentic dim sum in the comfort of your home
          </p>
          <Link
            href="/menu"
            className="inline-block bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-50 transition-colors"
          >
            Start Your Order
          </Link>
        </div>
      </section>
    </div>
  )
}

