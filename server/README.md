# ShopHub API Documentation

Backend API server for ShopHub e-commerce application.

## 🚀 Quick Start

```bash
cd server
npm install
npm start
```

Server runs on: **http://localhost:5000**

## 📁 Database

The application uses a JSON file-based database located at `server/data/db.json`.

## 🔌 API Endpoints

### Products

#### Get All Products
```
GET /api/products
```

Query Parameters:
- `category` - Filter by category (new, bestsellers, sale)
- `search` - Search in name and description
- `sort` - Sort by price-asc, price-desc, or rating

Example:
```bash
curl http://localhost:5000/api/products?category=new&sort=price-asc
```

#### Get Single Product
```
GET /api/products/:id
```

#### Create Product
```
POST /api/products
Content-Type: application/json

{
  "name": "Product Name",
  "price": 99.99,
  "icon": "🎁",
  "badge": "NEW",
  "category": "new",
  "description": "Product description",
  "stock": 50
}
```

#### Update Product
```
PUT /api/products/:id
Content-Type: application/json

{
  "price": 89.99,
  "stock": 40
}
```

#### Delete Product
```
DELETE /api/products/:id
```

### Categories

#### Get All Categories
```
GET /api/categories
```

### Deals

#### Get Deals Information
```
GET /api/deals
```

### Statistics

#### Get Stats
```
GET /api/stats
```

Returns:
```json
{
  "customers": "10K+",
  "products": "1500+",
  "brands": "50+",
  "satisfaction": "99%"
}
```

### Contact

#### Submit Contact Form
```
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Question",
  "message": "Message content"
}
```

### Newsletter

#### Subscribe to Newsletter
```
POST /api/newsletter
Content-Type: application/json

{
  "email": "user@example.com"
}
```

### Health Check

#### Check Server Status
```
GET /api/health
```

## 🛠️ Technology Stack

- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **JSON** - File-based database

## 📊 Data Structure

### Product Object
```json
{
  "id": 1,
  "name": "Product Name",
  "price": 29.99,
  "originalPrice": 39.99,
  "icon": "👕",
  "badge": "NEW",
  "badgeType": "new",
  "category": "new",
  "rating": 5,
  "reviews": 124,
  "description": "Product description",
  "stock": 50
}
```

### Category Object
```json
{
  "id": 1,
  "icon": "👕",
  "name": "Fashion",
  "items": "250+",
  "description": "Category description"
}
```

## 🔄 Frontend Integration

The React frontend is configured to proxy API requests:

```javascript
// In package.json
"proxy": "http://localhost:5000"

// API calls in React
fetch('/api/products')
  .then(res => res.json())
  .then(data => console.log(data));
```

## 🧪 Testing API

Using curl:
```bash
# Get all products
curl http://localhost:5000/api/products

# Get filtered products
curl http://localhost:5000/api/products?category=sale

# Create product
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product","price":99.99,"icon":"🎁","category":"new","stock":10}'

# Subscribe to newsletter
curl -X POST http://localhost:5000/api/newsletter \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
```

## 🔒 Error Handling

All endpoints return appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `404` - Not Found
- `500` - Server Error

Error response format:
```json
{
  "error": "Error message"
}
```

## 📝 Notes

- The database is automatically saved after each write operation
- Product IDs are auto-incremented
- All endpoints support JSON format
- CORS is enabled for all origins in development
