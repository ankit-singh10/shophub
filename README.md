# ShopHub E-commerce Website

A fully functional full-stack e-commerce website built with React, React Router, and Node.js/Express.

## Features

- ✅ **Full-stack application with REST API**
- ✅ **Dynamic data fetching from backend database**
- ✅ Complete shopping cart functionality
- ✅ Multi-page routing with React Router
- ✅ Separate pages for Home, Products, Categories, Deals, About, and Contact
- ✅ Product filtering (All, New Arrivals, Best Sellers, On Sale)
- ✅ Real-time countdown timer for deals
- ✅ Active navigation highlighting
- ✅ Responsive design for mobile/tablet
- ✅ Contact form with API integration
- ✅ Newsletter subscription
- ✅ Product quick view
- ✅ Notification system
- ✅ Loading states and error handling
- ✅ CRUD operations for products

## Tech Stack

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Fetch API** - HTTP requests
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **JSON File** - Database storage

## Project Structure

```
sample-website/
├── server/                    # Backend API
│   ├── data/
│   │   └── db.json           # JSON database
│   ├── server.js             # Express server
│   ├── package.json
│   └── README.md             # API documentation
├── src/                       # Frontend React app
│   ├── pages/
│   │   ├── Home.js
│   │   ├── ProductsPage.js
│   │   ├── CategoriesPage.js
│   │   ├── DealsPage.js
│   │   ├── AboutPage.js
│   │   └── ContactPage.js
│   ├── components/
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── Categories.js
│   │   ├── Products.js
│   │   ├── Deals.js
│   │   ├── About.js
│   │   ├── Contact.js
│   │   ├── Newsletter.js
│   │   ├── Footer.js
│   │   ├── CartModal.js
│   │   └── Notification.js
│   ├── services/
│   │   └── api.js            # API service layer
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install frontend dependencies:**
```bash
npm install
```

2. **Install backend dependencies:**
```bash
cd server
npm install
cd ..
```

### Running the Application

You need to run both frontend and backend servers:

#### Terminal 1 - Backend API Server
```bash
cd server
npm start
```
Backend runs on: **http://localhost:5000**

#### Terminal 2 - Frontend React App
```bash
npm start
```
Frontend runs on: **http://localhost:3000**

The React app will automatically proxy API requests to the backend server.

## API Endpoints

See [server/README.md](server/README.md) for complete API documentation.

### Quick Reference:
- `GET /api/products` - Get all products
- `GET /api/categories` - Get categories
- `GET /api/deals` - Get deal information
- `GET /api/stats` - Get statistics
- `POST /api/contact` - Submit contact form
- `POST /api/newsletter` - Subscribe to newsletter

## Available Scripts

### Frontend
- `npm start` - Runs the React app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm eject` - Ejects from Create React App (one-way operation)

### Backend
- `cd server && npm start` - Starts the Express API server
- `cd server && node server.js` - Alternative way to start server

## Components Overview

### Header
- Sticky navigation bar
- Shopping cart with item count
- Search and user account buttons
- Smooth scrolling to sections

### Products
- 8 featured products
- Filter by category (New, Bestsellers, Sale)
- Add to cart functionality
- Quick view feature

### Shopping Cart
- Add/remove products
- Quantity tracking
- Real-time total calculation
- Modal interface

### Deals
- Live countdown timer
- Flash sale section
- Dynamic time updates

### Contact
- Form with validation
- Contact information
- Email submission

## State Management

The app uses React's built-in `useState` and `useEffect` hooks for state management:
- Cart state managed in main App component
- Props passed down to child components
- Event handlers for cart operations

## Styling

- CSS Variables for theming
- Responsive grid layouts
- Smooth animations and transitions
- Mobile-first approach

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

Built with ❤️ using React
