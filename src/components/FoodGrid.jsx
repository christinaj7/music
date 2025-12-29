import './FoodGrid.css';

function FoodGrid({ foods, onFoodClick, onSave, onCollect, savedFoods }) {
  if (foods.length === 0) {
    return (
      <div className="no-food">
        <p>🍽️ No food available at the moment. Check back soon!</p>
      </div>
    );
  }

  const formatTime = (timeString) => {
    const date = new Date(timeString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const getTimeUntilExpiry = (expiryTime) => {
    const now = new Date();
    const expiry = new Date(expiryTime);
    const hours = Math.floor((expiry - now) / (1000 * 60 * 60));
    if (hours < 0) return 'Expired';
    if (hours < 1) return 'Less than 1 hour';
    return `${hours} hours left`;
  };

  return (
    <div className="food-grid">
      {foods.map(food => {
        const isSaved = savedFoods.some(f => f.id === food.id);
        const timeLeft = getTimeUntilExpiry(food.expiryTime);
        
        return (
          <div key={food.id} className="food-card">
            <div 
              className="food-image"
              onClick={() => onFoodClick(food)}
              style={{ backgroundImage: `url(${food.image})` }}
            >
              <div className="food-badge">{food.category}</div>
              {timeLeft.includes('Expired') && (
                <div className="expired-badge">Expired</div>
              )}
            </div>
            <div className="food-info">
              <div className="food-header">
                <h3 className="food-name" onClick={() => onFoodClick(food)}>
                  {food.name}
                </h3>
                <button 
                  className={`save-btn ${isSaved ? 'saved' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (isSaved) {
                      // Remove saved - you'd need to implement this
                    } else {
                      onSave(food.id);
                    }
                  }}
                >
                  {isSaved ? '❤️' : '🤍'}
                </button>
              </div>
              <p className="food-restaurant">📍 {food.restaurantName}</p>
              <p className="food-description">{food.description}</p>
              <div className="food-details">
                <span className="food-quantity">🍽️ {food.quantity} servings</span>
                <span className="food-time">⏰ Pickup: {formatTime(food.pickupTime)}</span>
              </div>
              <div className="food-footer">
                <span className="time-left">{timeLeft}</span>
                <button 
                  className="collect-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onCollect(food);
                  }}
                >
                  Collect Now
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default FoodGrid;

