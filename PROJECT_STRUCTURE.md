# E-Commerce Frontend Application

A fully responsive e-commerce application built with React, Redux, and Tailwind CSS, inspired by Blinkit's design.

## Features

- User authentication (Login & Registration)
- Product browsing with categories
- Product search and filtering
- Shopping cart with Redux state management
- Product detail pages
- Order history
- User account management
- Fully responsive design (mobile, tablet, desktop)
- Lazy loading for optimal performance
- Toast notifications

## Tech Stack

- React 19.0.0
- Redux Toolkit 2.6.1
- Tailwind CSS 4.1.4
- React Toastify 11.0.5
- Lucide React (for icons)
- Vite (build tool)

## Color Theme

The application uses a customizable color theme defined in `src/index.css`:

- Primary: #1a4aaa
- Primary Light: #2b7fff
- Primary Lighter: #dbeafe
- Success: #16a34a

You can easily change these colors by modifying the CSS variables in the `:root` selector.

## Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   │
│   ├── cart/
│   │   └── Cart.jsx
│   │
│   ├── common/
│   │   ├── Header.jsx
│   │   ├── Loader.jsx
│   │   └── ProductCard.jsx
│   │
│   └── pages/
│       ├── AddToCart.jsx
│       ├── CategoryListingHome.jsx
│       ├── CategoryPage.jsx
│       ├── Home.jsx
│       ├── MostSellingProductHome.jsx
│       ├── MyAccount.jsx
│       ├── MyOrders.jsx
│       └── ProductViewPage.jsx
│
├── store/
│   ├── store.js
│   └── cartSlice.js
│
├── App.tsx
├── main.tsx
└── index.css
```

## Key Features

### Responsive Design
- Mobile: 3 products per row with horizontal scrolling
- Tablet: 3-4 products per row
- Desktop: 5-6 products per row
- All screens: Next/Previous navigation buttons on desktop

### Cart Management
- Redux-powered cart state
- Add/remove items
- Increment/decrement quantity
- Persistent cart sidebar
- Bill breakdown with delivery and handling charges

### Product Features
- Product cards with images
- Price display
- Add to cart functionality
- Product detail pages
- Similar products suggestions
- Category-based filtering

### User Features
- Login/Registration
- User account page
- Order history
- Profile management

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px
