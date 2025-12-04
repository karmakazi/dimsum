import Link from 'next/link'

export default function OrderConfirmationPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
            <div className="text-6xl">✅</div>
          </div>
          <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
          <p className="text-xl text-gray-600 mb-2">
            Thank you for your order!
          </p>
          <p className="text-lg text-gray-500">
            Your delicious dim sum is being prepared and will arrive in 30-45 minutes.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">What's Next?</h2>
          <div className="space-y-4 text-left">
            <div className="flex items-start gap-4">
              <div className="text-3xl">👨‍🍳</div>
              <div>
                <h3 className="font-bold">We're preparing your order</h3>
                <p className="text-gray-600 text-sm">
                  Our expert chefs are handcrafting your dim sum with care
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-3xl">🚚</div>
              <div>
                <h3 className="font-bold">On the way</h3>
                <p className="text-gray-600 text-sm">
                  Our delivery driver will bring your order hot and fresh
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-3xl">🎉</div>
              <div>
                <h3 className="font-bold">Enjoy!</h3>
                <p className="text-gray-600 text-sm">
                  Savor authentic dim sum in the comfort of your home
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-gray-600">
            A confirmation email has been sent to your inbox.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/"
              className="bg-red-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-colors"
            >
              Return Home
            </Link>
            <Link
              href="/menu"
              className="bg-gray-200 text-gray-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-300 transition-colors"
            >
              Order Again
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

