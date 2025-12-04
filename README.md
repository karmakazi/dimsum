# 🥟 Golden Dragon Dim Sum - Delivery Website

A modern, responsive dim sum ordering website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Clean, modern design with responsive layout
- 🥟 Full menu with authentic dim sum items and images
- 🛒 Shopping cart functionality with quantity management
- 📦 Checkout flow with delivery information form
- ✅ Order confirmation page
- 🎯 Category filtering for easy menu navigation
- 💳 Order summary with tax and delivery fee calculations

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm or yarn

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                      # Next.js app directory
│   ├── page.tsx             # Homepage with hero and featured items
│   ├── menu/                # Menu page with filtering
│   ├── cart/                # Shopping cart page
│   ├── checkout/            # Checkout form
│   └── order-confirmation/  # Order success page
├── components/              # Reusable React components
│   ├── Header.tsx          # Navigation header with cart counter
│   ├── Footer.tsx          # Site footer
│   └── MenuItemCard.tsx    # Menu item display card
├── context/                # React Context for state management
│   └── CartContext.tsx     # Shopping cart state and functions
└── lib/                    # Data and utilities
    └── menuItems.ts        # Menu item data
```

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** React Context API
- **Images:** Next.js Image Component with Unsplash

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Features in Detail

### Menu
- 12 authentic dim sum items across multiple categories
- High-quality food images
- Category filtering (Dumplings, Buns, Rice Dishes, etc.)
- Add to cart functionality

### Shopping Cart
- View all selected items
- Adjust quantities
- Remove items
- Real-time price calculations
- Delivery fee and tax calculations

### Checkout
- Customer information form
- Delivery address
- Order summary
- Form validation

### Design
- Clean, modern interface
- Red and white color scheme (traditional Chinese colors)
- Fully responsive (mobile, tablet, desktop)
- Smooth transitions and hover effects
- Emoji icons for visual appeal

## Customization

### Updating Menu Items

Edit `lib/menuItems.ts` to add, remove, or modify menu items:

```typescript
{
  id: 'unique-id',
  name: 'Item Name',
  description: 'Item description',
  price: 6.99,
  image: 'image-url',
  category: 'Category'
}
```

### Changing Colors

Edit `tailwind.config.ts` to customize the color scheme.

## License

This project is open source and available for personal and commercial use.

## Contact

For questions or support, contact info@goldendragon.com

