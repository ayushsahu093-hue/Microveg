# MicroVeg Frontend

React + Vite frontend for the MicroVeg vegetable e-commerce storefront.

## Tech Stack

- React 18 (JavaScript / JSX)
- Vite
- React Router DOM
- Tailwind CSS v3 (`@tailwindcss/forms`)
- React Context API + `localStorage` (`microveg_cart_v1`)

## Folder Structure

```text
frontend/
├── public/               # Static favicon assets
├── src/
│   ├── assets/images/    # Local product and banner images
│   ├── components/       # Reusable UI components (cart, catalog, common)
│   ├── config/           # Configurable delivery locations
│   ├── contexts/         # CartContext and StoreUIContext providers
│   ├── data/             # Static product catalog and storefront content
│   ├── layouts/          # Shared header, navigation, search, and footer shells
│   ├── pages/            # Route-level page components
│   ├── styles/           # Tailwind entry and Material Symbols CSS
│   ├── App.jsx           # Router and context providers
│   └── main.jsx          # Application entry point
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Getting Started

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
5. Preview the production build:
   ```bash
   npm run preview
   ```

## Available Routes

- `/` — Storefront Homepage
- `/shop` — All Vegetables Collection
- `/category/:slug` — Category-filtered Collection
- `/product/:id` — Product Details
- `/checkout` — Checkout & Order Confirmation Modal
- `/account` — My Account (Coming Soon placeholder)
- `/orders` — My Orders (Coming Soon placeholder)
