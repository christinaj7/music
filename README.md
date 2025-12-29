# 🍽️ FoodSave - Leftover Food Collection Website

A beautiful, modern website that connects restaurants with people to collect leftover food and reduce waste.

## Features

- 🏪 Browse restaurants by cuisine type
- 🍽️ View available leftover food listings
- ❤️ Save food items for later
- 🚚 Collect food with easy booking system
- 🔍 Search food and restaurants
- 📱 Fully responsive design
- 🌱 Track environmental impact

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: JSON file storage

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

### Option 1: Run both frontend and backend together
```bash
npm run dev:all
```

### Option 2: Run separately

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

## API Endpoints

- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get single restaurant
- `GET /api/food` - Get all food listings (with filters)
- `GET /api/food/:id` - Get single food listing
- `GET /api/categories` - Get all food categories
- `POST /api/food/:id/save` - Save food for later
- `GET /api/saved` - Get saved foods
- `DELETE /api/saved/:id` - Remove saved food
- `POST /api/collect` - Collect food
- `GET /api/collections` - Get collection history

## Project Structure

```
├── server.js          # Backend server
├── data/              # Database storage
├── src/
│   ├── components/    # React components
│   ├── App.jsx        # Main app component
│   └── main.jsx       # Entry point
└── package.json       # Dependencies
```

## Features Overview

### For Users
- Browse available leftover food from restaurants
- Filter by restaurant or category
- Save favorite items
- Easy collection booking system
- Track environmental impact

### For Restaurants
- List leftover food items
- Reduce food waste
- Connect with community
- Track collections

## Design Highlights

- 🎨 Vibrant color scheme (warm oranges, greens for sustainability)
- ✨ Smooth animations and transitions
- 🌈 Gradient backgrounds and effects
- 💫 Modern glassmorphism design
- 📱 Fully responsive layout

Help reduce food waste and make a positive impact! 🌱
