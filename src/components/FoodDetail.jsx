import './FoodDetail.css';

function FoodDetail({ food, onBack, onSave, onCollect, isSaved }) {
  if (!food) return null;

  const formatTime = (timeString) => {
    const date = new Date(timeString);
    return date.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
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
    <div className="food-detail">
      <button className="back-btn" onClick={onBack}>← Back to Listings</button>
      <div className="food-detail-content">
        <div className="food-detail-image">
          <img src={food.image} alt={food.name} />
          <div className="food-badge-large">{food.category}</div>
        </div>
        <div className="food-detail-info">
          <span className="detail-category">{food.restaurantName}</span>
          <h1 className="detail-name">{food.name}</h1>
          <p className="detail-description">{food.description}</p>
          
          <div className="detail-specs">
            <div className="spec">
              <span className="spec-icon">🍽️</span>
              <div>
                <span className="spec-label">Quantity</span>
                <span className="spec-value">{food.quantity} servings</span>
              </div>
            </div>
            <div className="spec">
              <span className="spec-icon">⏰</span>
              <div>
                <span className="spec-label">Pickup Time</span>
                <span className="spec-value">{formatTime(food.pickupTime)}</span>
              </div>
            </div>
            <div className="spec">
              <span className="spec-icon">⏳</span>
              <div>
                <span className="spec-label">Expires</span>
                <span className="spec-value">{formatTime(food.expiryTime)}</span>
              </div>
            </div>
          </div>

          <div className="time-warning">
            <span className="warning-icon">⚠️</span>
            <span>{getTimeUntilExpiry(food.expiryTime)}</span>
          </div>

          <div className="detail-actions">
            <button 
              className={`save-detail-btn ${isSaved ? 'saved' : ''}`}
              onClick={() => onSave(food.id)}
            >
              {isSaved ? '❤️ Saved' : '🤍 Save for Later'}
            </button>
            <button 
              className="collect-detail-btn"
              onClick={() => onCollect(food)}
            >
              🚚 Collect This Food
            </button>
          </div>

          <div className="impact-info">
            <h3>🌱 Environmental Impact</h3>
            <p>By collecting this food, you're helping reduce food waste and carbon emissions!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FoodDetail;

