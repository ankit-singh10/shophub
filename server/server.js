const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
const corsOptions = {
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
};
app.use(cors(corsOptions));
app.use(express.json());

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Database file path
const DB_PATH = path.join(__dirname, 'data', 'db.json');

// Helper function to read database
async function readDB() {
  try {
    const data = await fs.readFile(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    throw error;
  }
}

// Helper function to write database
async function writeDB(data) {
  try {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing database:', error);
    throw error;
  }
}

// API Routes

// Root API endpoint
app.get('/api', (req, res) => {
  res.json({
    message: 'ShopHub API',
    version: '1.0.0',
    endpoints: {
      products: {
        'GET /api/products': 'Get all products (supports ?category, ?search, ?sort)',
        'GET /api/products/:id': 'Get single product',
        'POST /api/products': 'Create new product',
        'PUT /api/products/:id': 'Update product',
        'DELETE /api/products/:id': 'Delete product'
      },
      categories: {
        'GET /api/categories': 'Get all categories'
      },
      deals: {
        'GET /api/deals': 'Get deals information'
      },
      stats: {
        'GET /api/stats': 'Get statistics'
      },
      contact: {
        'POST /api/contact': 'Submit contact form'
      },
      newsletter: {
        'POST /api/newsletter': 'Subscribe to newsletter'
      },
      health: {
        'GET /api/health': 'Health check'
      }
    }
  });
});

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const db = await readDB();
    const { category, search, sort } = req.query;
    
    let products = db.products;
    
    // Filter by category
    if (category && category !== 'all') {
      products = products.filter(p => p.category === category);
    }
    
    // Search
    if (search) {
      products = products.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    // Sort
    if (sort === 'price-asc') {
      products.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      products.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      products.sort((a, b) => b.rating - a.rating);
    }
    
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get single product
app.get('/api/products/:id', async (req, res) => {
  try {
    const db = await readDB();
    const product = db.products.find(p => p.id === parseInt(req.params.id));
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Create new product
app.post('/api/products', async (req, res) => {
  try {
    const db = await readDB();
    const newProduct = {
      id: db.products.length > 0 ? Math.max(...db.products.map(p => p.id)) + 1 : 1,
      ...req.body,
      reviews: 0,
      rating: 0
    };
    
    db.products.push(newProduct);
    await writeDB(db);
    
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// Update product
app.put('/api/products/:id', async (req, res) => {
  try {
    const db = await readDB();
    const index = db.products.findIndex(p => p.id === parseInt(req.params.id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    db.products[index] = { ...db.products[index], ...req.body };
    await writeDB(db);
    
    res.json(db.products[index]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// Delete product
app.delete('/api/products/:id', async (req, res) => {
  try {
    const db = await readDB();
    const index = db.products.findIndex(p => p.id === parseInt(req.params.id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    db.products.splice(index, 1);
    await writeDB(db);
    
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// Get all categories
app.get('/api/categories', async (req, res) => {
  try {
    const db = await readDB();
    res.json(db.categories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// Get deals information
app.get('/api/deals', async (req, res) => {
  try {
    const db = await readDB();
    res.json(db.deals);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch deals' });
  }
});

// Get statistics
app.get('/api/stats', async (req, res) => {
  try {
    const db = await readDB();
    res.json(db.stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Contact form submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    // Here you would typically save to database or send email
    console.log('Contact form submission:', { name, email, subject, message });
    
    res.json({ message: 'Message sent successfully!' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Newsletter subscription
app.post('/api/newsletter', async (req, res) => {
  try {
    const { email } = req.body;
    
    // Here you would typically save to database
    console.log('Newsletter subscription:', email);
    
    res.json({ message: 'Successfully subscribed!' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to subscribe' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
});

module.exports = app;
