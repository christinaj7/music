import './RestaurantGrid.css';

function RestaurantGrid({ restaurants, onRestaurantClick }) {
  if (restaurants.length === 0) {
    return (
      <div className="no-restaurants">
        <p>No restaurants found.</p>
      </div>
    );
  }

  return (
    <div className="restaurant-grid">
      {restaurants.map(restaurant => (
        <div 
          key={restaurant.id} 
          className="restaurant-card"
          onClick={() => onRestaurantClick(restaurant)}
        >
          <div 
            className="restaurant-image"
            style={{ backgroundImage: `url(${restaurant.image})` }}
          >
            <div className="restaurant-badge">
              {restaurant.availableFood} Available
            </div>
          </div>
          <div className="restaurant-info">
            <div className="restaurant-header">
              <h3 className="restaurant-name">{restaurant.name}</h3>
              <div className="restaurant-rating">
                ⭐ {restaurant.rating}
              </div>
            </div>
            <span className="restaurant-cuisine">{restaurant.cuisine}</span>
            <p className="restaurant-address">📍 {restaurant.address}</p>
            <div className="restaurant-footer">
              <span className="food-count">{restaurant.availableFood} items available</span>
              <button className="view-btn">View Food →</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default RestaurantGrid;

