# LUXE JEWELS — Premium Jewellery E-Commerce

A full-featured luxury jewellery e-commerce frontend built with React + Vite, featuring a premium white & gold aesthetic inspired by fine jewellery brands.

## ✨ Features

- **8 Pages**: Home, Products, Product Detail, Cart, Checkout, Login, Signup, Wishlist
- **Context API**: Cart & Wishlist state management  
- **Zod Validation**: Checkout, Login & Signup forms
- **React Hot Toast**: Notifications for cart/wishlist actions
- **React Router DOM**: Client-side routing
- **Skeleton Loading**: Smooth loading states
- **Image Zoom**: Product gallery with zoom on hover
- **Search**: Real-time product search in navbar
- **Filters**: Category, price range, metal type, rating, occasion
- **Sorting**: Price, popularity, new arrivals, rating
- **30 Products**: Complete mock dataset

## 🎨 Design

- **Palette**: White, Cream, Gold (`#c9a84c`)
- **Fonts**: Cormorant Garamond (display) + Jost (body) + Cinzel (accent)
- **Animations**: Scroll-reveal, hover transitions, hero slider
- **Fully Responsive**: Mobile, tablet, desktop

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:5173`

## 📁 Structure

```
src/
├── components/     # Navbar, Footer, ProductCard, CartItem, WishlistItem, FilterSidebar
├── context/        # CartContext, WishlistContext
├── data/           # products.js (30 products)
├── pages/          # All 8 pages
└── index.css       # Global styles + Tailwind
```

## 📦 Tech Stack

| Library | Version | Purpose |
|---------|---------|---------|
| React | 18 | UI Framework |
| Vite | 5 | Build Tool |
| Tailwind CSS | 3 | Styling |
| React Router DOM | 6 | Routing |
| Zod | 3 | Form Validation |
| React Hot Toast | 2 | Notifications |
| Lucide React | 0.344 | Icons |
