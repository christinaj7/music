import { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RestaurantGrid from './components/RestaurantGrid';
import FoodGrid from './components/FoodGrid';
import FoodDetail from './components/FoodDetail';
import CollectionModal from './components/CollectionModal';
import NGODashboard from './components/NGODashboard';
import Analytics from './components/Analytics';
import Footer from './components/Footer';

const API_URL = 'http://localhost:3001/api';

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [foodListings, setFoodListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [selectedFood, setSelectedFood] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedFoods, setSavedFoods] = useState([]);
  const [showCollectionModal, setShowCollectionModal] = useState(false);
  const [collectionFood, setCollectionFood] = useState(null);
  const [view, setView] = useState('restaurants'); // 'restaurants' or 'food'
  const [loading, setLoading] = useState(true);
  const [showNGODashboard, setShowNGODashboard] = useState(false);
  const [selectedNGO, setSelectedNGO] = useState(null);
  const [ngos, setNGOs] = useState([]);
  const [showAnalytics, setShowAnalytics] = useState(false);

  useEffect(() => {
    fetchRestaurants();
    fetchFood();
    fetchCategories();
    fetchSavedFoods();
    fetchNGOs();
  }, []);

  useEffect(() => {
    fetchFood();
  }, [selectedCategory, selectedRestaurant, searchQuery]);

  const fetchRestaurants = async () => {
    try {
      const response = await fetch(`${API_URL}/restaurants`);
      const data = await response.json();
      setRestaurants(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
      setLoading(false);
    }
  };

  const fetchFood = async () => {
    try {
      let url = `${API_URL}/food`;
      const params = [];
      if (selectedCategory !== 'All') params.push(`category=${selectedCategory}`);
      if (selectedRestaurant) params.push(`restaurantId=${selectedRestaurant}`);
      if (searchQuery) params.push(`search=${searchQuery}`);
      if (params.length > 0) url += '?' + params.join('&');
      
      const response = await fetch(url);
      const data = await response.json();
      setFoodListings(data);
    } catch (error) {
      console.error('Error fetching food:', error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_URL}/categories`);
      const data = await response.json();
      setCategories(['All', ...data]);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchSavedFoods = async () => {
    try {
      const response = await fetch(`${API_URL}/saved`);
      const data = await response.json();
      setSavedFoods(data);
    } catch (error) {
      console.error('Error fetching saved foods:', error);
    }
  };

  const saveFood = async (foodId) => {
    try {
      const response = await fetch(`${API_URL}/food/${foodId}/save`, {
        method: 'POST',
      });
      const data = await response.json();
      setSavedFoods(data);
    } catch (error) {
      console.error('Error saving food:', error);
    }
  };

  const removeSavedFood = async (foodId) => {
    try {
      const response = await fetch(`${API_URL}/saved/${foodId}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      setSavedFoods(data);
    } catch (error) {
      console.error('Error removing saved food:', error);
    }
  };

  const collectFood = async (foodId, collectorInfo) => {
    try {
      const response = await fetch(`${API_URL}/collect`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ foodId, collectorInfo }),
      });
      const data = await response.json();
      await fetchFood();
      await fetchSavedFoods();
      setShowCollectionModal(false);
      setCollectionFood(null);
      alert('Food collected successfully! Thank you for reducing waste! 🌱');
      return data;
    } catch (error) {
      console.error('Error collecting food:', error);
    }
  };

  const handleCollectClick = (food) => {
    setCollectionFood(food);
    setShowCollectionModal(true);
  };

  const fetchNGOs = async () => {
    try {
      const response = await fetch(`${API_URL}/ngos`);
      const data = await response.json();
      setNGOs(data);
    } catch (error) {
      console.error('Error fetching NGOs:', error);
    }
  };

  const handleNGOLogin = (ngo) => {
    setSelectedNGO(ngo);
    setShowNGODashboard(true);
  };

  return (
    <div className="app">
      <Navbar 
        savedCount={savedFoods.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        view={view}
        onViewChange={setView}
      />
      
      {!selectedFood ? (
        <>
          <Hero />
          <div className="container">
            <div className="view-toggle">
              <button 
                className={`toggle-btn ${view === 'restaurants' ? 'active' : ''}`}
                onClick={() => setView('restaurants')}
              >
                🏪 Restaurants
              </button>
              <button 
                className={`toggle-btn ${view === 'food' ? 'active' : ''}`}
                onClick={() => setView('food')}
              >
                🍽️ Available Food
              </button>
            </div>

            {view === 'restaurants' && (
              <>
                <div className="categories-filter">
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedCategory(category);
                        setSelectedRestaurant(null);
                      }}
                    >
                      {category}
                    </button>
                  ))}
                </div>
                
                {loading ? (
                  <div className="loading">Loading restaurants...</div>
                ) : (
                  <RestaurantGrid 
                    restaurants={restaurants}
                    onRestaurantClick={(restaurant) => {
                      setSelectedRestaurant(restaurant.id);
                      setView('food');
                    }}
                  />
                )}
              </>
            )}

            {view === 'food' && (
              <>
                <div className="categories-filter">
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
                
                {selectedRestaurant && (
                  <button 
                    className="clear-filter-btn"
                    onClick={() => {
                      setSelectedRestaurant(null);
                      setSelectedCategory('All');
                    }}
                  >
                    ✕ Clear Filter
                  </button>
                )}
                
                <FoodGrid 
                  foods={foodListings}
                  onFoodClick={setSelectedFood}
                  onSave={saveFood}
                  onCollect={handleCollectClick}
                  savedFoods={savedFoods}
                />
              </>
            )}
          </div>
        </>
      ) : (
        <FoodDetail 
          food={selectedFood}
          onBack={() => setSelectedFood(null)}
          onSave={saveFood}
          onCollect={handleCollectClick}
          isSaved={savedFoods.some(f => f.id === selectedFood.id)}
        />
      )}

      <CollectionModal
        isOpen={showCollectionModal}
        onClose={() => {
          setShowCollectionModal(false);
          setCollectionFood(null);
        }}
        food={collectionFood}
        onCollect={collectFood}
      />

      {showNGODashboard && selectedNGO && (
        <NGODashboard
          ngo={selectedNGO}
          onClose={() => {
            setShowNGODashboard(false);
            setSelectedNGO(null);
          }}
        />
      )}

      {showAnalytics && <Analytics />}

      <div className="floating-actions">
        <button 
          className="floating-btn analytics-btn"
          onClick={() => setShowAnalytics(!showAnalytics)}
          title="View Analytics"
        >
          📊 Analytics
        </button>
        <div className="ngo-dropdown">
          <button 
            className="floating-btn ngo-btn"
            title="NGO Portal"
          >
            🤝 NGO Portal
          </button>
          <div className="ngo-dropdown-menu">
            {ngos.map(ngo => (
              <button
                key={ngo.id}
                className="ngo-option"
                onClick={() => handleNGOLogin(ngo)}
              >
                {ngo.name}
                {ngo.verified && <span className="verified-badge">✓</span>}
              </button>
            ))}
            <button className="ngo-option register">
              + Register New NGO
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;
