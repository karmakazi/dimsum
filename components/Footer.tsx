export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
              <span className="text-2xl">🥟</span>
              <span>Golden Dragon</span>
            </h3>
            <p className="text-gray-400">
              Serving authentic dim sum with love and tradition since 1995.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>📞 (555) 123-4567</li>
              <li>📧 info@goldendragon.com</li>
              <li>📍 123 Chinatown Street, San Francisco, CA</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Hours</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Monday - Friday: 10am - 9pm</li>
              <li>Saturday - Sunday: 9am - 10pm</li>
              <li>Delivery available during all hours</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500">
          <p>&copy; 2024 Golden Dragon Dim Sum. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

