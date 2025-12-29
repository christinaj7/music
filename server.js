import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database file path
const dbPath = path.join(__dirname, 'data', 'food.json');

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'));
}

// Initialize database with sample restaurants and food listings
const initializeDatabase = () => {
  if (!fs.existsSync(dbPath)) {
    const initialData = {
      restaurants: [
        {
          id: 1,
          name: "Bella Italia",
          cuisine: "Italian",
          address: "123 Main Street, Downtown",
          phone: "(555) 123-4567",
          rating: 4.7,
          image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600",
          availableFood: 5
        },
        {
          id: 2,
          name: "Sakura Sushi",
          cuisine: "Japanese",
          address: "456 Oak Avenue, Midtown",
          phone: "(555) 234-5678",
          rating: 4.9,
          image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600",
          availableFood: 3
        },
        {
          id: 3,
          name: "Taco Fiesta",
          cuisine: "Mexican",
          address: "789 Elm Street, Uptown",
          phone: "(555) 345-6789",
          rating: 4.5,
          image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600",
          availableFood: 7
        },
        {
          id: 4,
          name: "Burger Palace",
          cuisine: "American",
          address: "321 Pine Road, Westside",
          phone: "(555) 456-7890",
          rating: 4.6,
          image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
          availableFood: 4
        },
        {
          id: 5,
          name: "Spice Garden",
          cuisine: "Indian",
          address: "654 Maple Drive, Eastside",
          phone: "(555) 567-8901",
          rating: 4.8,
          image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
          availableFood: 6
        },
        {
          id: 6,
          name: "Le Bistro",
          cuisine: "French",
          address: "987 Cedar Lane, Riverside",
          phone: "(555) 678-9012",
          rating: 4.7,
          image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600",
          availableFood: 2
        }
      ],
      foodListings: [
        {
          id: 1,
          restaurantId: 1,
          restaurantName: "Bella Italia",
          name: "Margherita Pizza",
          description: "Fresh pizza slices - 8 pieces available",
          quantity: 8,
          category: "Main Course",
          pickupTime: "2024-01-15T20:00:00",
          expiryTime: "2024-01-16T12:00:00",
          image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
          status: "available",
          price: 0,
          saved: false
        },
        {
          id: 2,
          restaurantId: 1,
          restaurantName: "Bella Italia",
          name: "Caesar Salad",
          description: "Fresh Caesar salad bowls - 5 servings",
          quantity: 5,
          category: "Salad",
          pickupTime: "2024-01-15T19:30:00",
          expiryTime: "2024-01-16T10:00:00",
          image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400",
          status: "available",
          price: 0,
          saved: false
        },
        {
          id: 3,
          restaurantId: 2,
          restaurantName: "Sakura Sushi",
          name: "Sushi Platter",
          description: "Assorted sushi rolls - 12 pieces",
          quantity: 12,
          category: "Main Course",
          pickupTime: "2024-01-15T21:00:00",
          expiryTime: "2024-01-16T14:00:00",
          image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
          status: "available",
          price: 0,
          saved: false
        },
        {
          id: 4,
          restaurantId: 2,
          restaurantName: "Sakura Sushi",
          name: "Miso Soup",
          description: "Fresh miso soup - 4 bowls",
          quantity: 4,
          category: "Soup",
          pickupTime: "2024-01-15T20:30:00",
          expiryTime: "2024-01-16T11:00:00",
          image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400",
          status: "available",
          price: 0,
          saved: false
        },
        {
          id: 5,
          restaurantId: 3,
          restaurantName: "Taco Fiesta",
          name: "Taco Platter",
          description: "Assorted tacos - 10 pieces",
          quantity: 10,
          category: "Main Course",
          pickupTime: "2024-01-15T20:00:00",
          expiryTime: "2024-01-16T13:00:00",
          image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",
          status: "available",
          price: 0,
          saved: false
        },
        {
          id: 6,
          restaurantId: 3,
          restaurantName: "Taco Fiesta",
          name: "Guacamole & Chips",
          description: "Fresh guacamole with tortilla chips",
          quantity: 3,
          category: "Appetizer",
          pickupTime: "2024-01-15T19:45:00",
          expiryTime: "2024-01-16T09:00:00",
          image: "https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=400",
          status: "available",
          price: 0,
          saved: false
        },
        {
          id: 7,
          restaurantId: 4,
          restaurantName: "Burger Palace",
          name: "Burger Combo",
          description: "Burgers with fries - 6 combos",
          quantity: 6,
          category: "Main Course",
          pickupTime: "2024-01-15T21:30:00",
          expiryTime: "2024-01-16T15:00:00",
          image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400",
          status: "available",
          price: 0,
          saved: false
        },
        {
          id: 8,
          restaurantId: 4,
          restaurantName: "Burger Palace",
          name: "Onion Rings",
          description: "Crispy onion rings - 4 servings",
          quantity: 4,
          category: "Side Dish",
          pickupTime: "2024-01-15T21:00:00",
          expiryTime: "2024-01-16T14:00:00",
          image: "https://images.unsplash.com/photo-1626087925861-e090d6c5b8e5?w=400",
          status: "available",
          price: 0,
          saved: false
        },
        {
          id: 9,
          restaurantId: 5,
          restaurantName: "Spice Garden",
          name: "Butter Chicken",
          description: "Delicious butter chicken - 5 servings",
          quantity: 5,
          category: "Main Course",
          pickupTime: "2024-01-15T20:15:00",
          expiryTime: "2024-01-16T12:00:00",
          image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400",
          status: "available",
          price: 0,
          saved: false
        },
        {
          id: 10,
          restaurantId: 5,
          restaurantName: "Spice Garden",
          name: "Naan Bread",
          description: "Fresh naan bread - 8 pieces",
          quantity: 8,
          category: "Bread",
          pickupTime: "2024-01-15T20:00:00",
          expiryTime: "2024-01-16T10:00:00",
          image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
          status: "available",
          price: 0,
          saved: false
        },
        {
          id: 11,
          restaurantId: 6,
          restaurantName: "Le Bistro",
          name: "Croissants",
          description: "Fresh baked croissants - 10 pieces",
          quantity: 10,
          category: "Bakery",
          pickupTime: "2024-01-15T19:00:00",
          expiryTime: "2024-01-16T08:00:00",
          image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
          status: "available",
          price: 0,
          saved: false
        },
        {
          id: 12,
          restaurantId: 6,
          restaurantName: "Le Bistro",
          name: "French Onion Soup",
          description: "Classic French onion soup - 4 bowls",
          quantity: 4,
          category: "Soup",
          pickupTime: "2024-01-15T20:00:00",
          expiryTime: "2024-01-16T11:00:00",
          image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400",
          status: "available",
          price: 0,
          saved: false
        }
      ],
      collections: [],
      savedFoods: [],
      ngos: [
        {
          id: 1,
          name: "Community Food Rescue",
          email: "contact@cfr.org",
          phone: "(555) 111-2222",
          address: "100 Charity Lane, Downtown",
          description: "Serving meals to homeless communities",
          verified: true,
          collectionsCount: 45
        },
        {
          id: 2,
          name: "Food for All Foundation",
          email: "info@ffaf.org",
          phone: "(555) 222-3333",
          address: "200 Hope Street, Midtown",
          description: "Distributing food to families in need",
          verified: true,
          collectionsCount: 32
        }
      ],
      messages: [],
      analytics: {
        totalMealsSaved: 1234,
        totalCO2Reduced: 2.5,
        totalRestaurants: 6,
        totalNGOs: 2,
        weeklyStats: [
          { week: "Week 1", meals: 180, co2: 0.36 },
          { week: "Week 2", meals: 210, co2: 0.42 },
          { week: "Week 3", meals: 195, co2: 0.39 },
          { week: "Week 4", meals: 225, co2: 0.45 }
        ]
      }
    };
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
  }
};

// Helper functions
const readDatabase = () => {
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { restaurants: [], foodListings: [], collections: [], savedFoods: [] };
  }
};

const writeDatabase = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// Initialize database on server start
initializeDatabase();

// API Routes

// Get all restaurants
app.get('/api/restaurants', (req, res) => {
  const db = readDatabase();
  res.json(db.restaurants);
});

// Get single restaurant
app.get('/api/restaurants/:id', (req, res) => {
  const db = readDatabase();
  const restaurant = db.restaurants.find(r => r.id === parseInt(req.params.id));
  
  if (!restaurant) {
    return res.status(404).json({ error: 'Restaurant not found' });
  }
  
  res.json(restaurant);
});

// Get all food listings
app.get('/api/food', (req, res) => {
  const db = readDatabase();
  const { restaurantId, category, search } = req.query;
  
  let foodListings = db.foodListings.filter(f => f.status === 'available');
  
  if (restaurantId) {
    foodListings = foodListings.filter(f => f.restaurantId === parseInt(restaurantId));
  }
  
  if (category) {
    foodListings = foodListings.filter(f => f.category === category);
  }
  
  if (search) {
    const searchLower = search.toLowerCase();
    foodListings = foodListings.filter(f => 
      f.name.toLowerCase().includes(searchLower) ||
      f.description.toLowerCase().includes(searchLower) ||
      f.restaurantName.toLowerCase().includes(searchLower)
    );
  }
  
  res.json(foodListings);
});

// Get single food listing
app.get('/api/food/:id', (req, res) => {
  const db = readDatabase();
  const food = db.foodListings.find(f => f.id === parseInt(req.params.id));
  
  if (!food) {
    return res.status(404).json({ error: 'Food listing not found' });
  }
  
  res.json(food);
});

// Get categories
app.get('/api/categories', (req, res) => {
  const db = readDatabase();
  const categories = [...new Set(db.foodListings.map(f => f.category))];
  res.json(categories);
});

// Save food for later
app.post('/api/food/:id/save', (req, res) => {
  const db = readDatabase();
  const foodId = parseInt(req.params.id);
  const food = db.foodListings.find(f => f.id === foodId);
  
  if (!food) {
    return res.status(404).json({ error: 'Food listing not found' });
  }
  
  if (!db.savedFoods.find(f => f.id === foodId)) {
    db.savedFoods.push(food);
  }
  
  writeDatabase(db);
  res.json(db.savedFoods);
});

// Get saved foods
app.get('/api/saved', (req, res) => {
  const db = readDatabase();
  res.json(db.savedFoods);
});

// Remove saved food
app.delete('/api/saved/:id', (req, res) => {
  const db = readDatabase();
  db.savedFoods = db.savedFoods.filter(f => f.id !== parseInt(req.params.id));
  writeDatabase(db);
  res.json(db.savedFoods);
});

// Collect food
app.post('/api/collect', (req, res) => {
  const db = readDatabase();
  const { foodId, collectorInfo } = req.body;
  
  const food = db.foodListings.find(f => f.id === foodId);
  if (!food) {
    return res.status(404).json({ error: 'Food listing not found' });
  }
  
  const collection = {
    id: Date.now(),
    foodId,
    food: { ...food },
    collectorInfo,
    collectionTime: new Date().toISOString(),
    status: 'collected'
  };
  
  db.collections.push(collection);
  food.status = 'collected';
  db.savedFoods = db.savedFoods.filter(f => f.id !== foodId);
  
  writeDatabase(db);
  res.json(collection);
});

// Get collections
app.get('/api/collections', (req, res) => {
  const db = readDatabase();
  res.json(db.collections);
});

// NGO Routes
app.get('/api/ngos', (req, res) => {
  const db = readDatabase();
  res.json(db.ngos);
});

app.get('/api/ngos/:id', (req, res) => {
  const db = readDatabase();
  const ngo = db.ngos.find(n => n.id === parseInt(req.params.id));
  if (!ngo) {
    return res.status(404).json({ error: 'NGO not found' });
  }
  res.json(ngo);
});

app.post('/api/ngos', (req, res) => {
  const db = readDatabase();
  const newNGO = {
    id: Date.now(),
    ...req.body,
    verified: false,
    collectionsCount: 0
  };
  db.ngos.push(newNGO);
  writeDatabase(db);
  res.json(newNGO);
});

// Message Routes - NGO to Restaurant
app.post('/api/messages', (req, res) => {
  const db = readDatabase();
  const { ngoId, restaurantId, foodId, message, subject } = req.body;
  
  const newMessage = {
    id: Date.now(),
    ngoId,
    restaurantId,
    foodId,
    subject,
    message,
    status: 'pending',
    createdAt: new Date().toISOString(),
    read: false
  };
  
  db.messages.push(newMessage);
  writeDatabase(db);
  res.json(newMessage);
});

app.get('/api/messages/restaurant/:restaurantId', (req, res) => {
  const db = readDatabase();
  const messages = db.messages.filter(m => m.restaurantId === parseInt(req.params.restaurantId));
  res.json(messages);
});

app.get('/api/messages/ngo/:ngoId', (req, res) => {
  const db = readDatabase();
  const messages = db.messages.filter(m => m.ngoId === parseInt(req.params.ngoId));
  res.json(messages);
});

app.put('/api/messages/:id/read', (req, res) => {
  const db = readDatabase();
  const message = db.messages.find(m => m.id === parseInt(req.params.id));
  if (message) {
    message.read = true;
    writeDatabase(db);
  }
  res.json(message);
});

app.put('/api/messages/:id/status', (req, res) => {
  const db = readDatabase();
  const message = db.messages.find(m => m.id === parseInt(req.params.id));
  if (message) {
    message.status = req.body.status; // 'accepted', 'rejected', 'pending'
    writeDatabase(db);
  }
  res.json(message);
});

// Analytics Routes
app.get('/api/analytics', (req, res) => {
  const db = readDatabase();
  res.json(db.analytics);
});

app.get('/api/analytics/restaurant/:id', (req, res) => {
  const db = readDatabase();
  const restaurantId = parseInt(req.params.id);
  const restaurantCollections = db.collections.filter(c => c.food.restaurantId === restaurantId);
  
  const analytics = {
    totalCollections: restaurantCollections.length,
    totalMealsDonated: restaurantCollections.reduce((sum, c) => sum + c.food.quantity, 0),
    averagePerWeek: Math.round(restaurantCollections.length / 4),
    categories: {}
  };
  
  restaurantCollections.forEach(c => {
    const category = c.food.category;
    analytics.categories[category] = (analytics.categories[category] || 0) + c.food.quantity;
  });
  
  res.json(analytics);
});

// Bulk Collection Request
app.post('/api/bulk-collect', (req, res) => {
  const db = readDatabase();
  const { ngoId, foodIds, collectorInfo, scheduledTime } = req.body;
  
  const collections = foodIds.map(foodId => {
    const food = db.foodListings.find(f => f.id === foodId);
    if (!food || food.status !== 'available') {
      return null;
    }
    
    food.status = 'scheduled';
    return {
      id: Date.now() + Math.random(),
      foodId,
      food: { ...food },
      collectorInfo,
      ngoId,
      scheduledTime,
      collectionTime: null,
      status: 'scheduled'
    };
  }).filter(c => c !== null);
  
  db.collections.push(...collections);
  writeDatabase(db);
  res.json(collections);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`🍽️  Food Collection website backend is ready!`);
});
