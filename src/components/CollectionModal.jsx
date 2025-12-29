import { useState } from 'react';
import './CollectionModal.css';

function CollectionModal({ isOpen, onClose, food, onCollect }) {
  const [collectorInfo, setCollectorInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });

  if (!isOpen || !food) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (collectorInfo.name && collectorInfo.email) {
      onCollect(food.id, collectorInfo);
      setCollectorInfo({ name: '', email: '', phone: '' });
    } else {
      alert('Please fill in at least name and email');
    }
  };

  return (
    <>
      <div className="modal-overlay" onClick={onClose}></div>
      <div className="collection-modal">
        <button className="close-modal" onClick={onClose}>×</button>
        <h2>Collect Food</h2>
        <div className="modal-food-info">
          <img src={food.image} alt={food.name} />
          <div>
            <h3>{food.name}</h3>
            <p>{food.restaurantName}</p>
            <p className="food-quantity">🍽️ {food.quantity} servings</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="collection-form">
          <div className="form-group">
            <label>Your Name *</label>
            <input
              type="text"
              value={collectorInfo.name}
              onChange={(e) => setCollectorInfo({...collectorInfo, name: e.target.value})}
              required
              placeholder="Enter your name"
            />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              value={collectorInfo.email}
              onChange={(e) => setCollectorInfo({...collectorInfo, email: e.target.value})}
              required
              placeholder="your.email@example.com"
            />
          </div>
          <div className="form-group">
            <label>Phone (Optional)</label>
            <input
              type="tel"
              value={collectorInfo.phone}
              onChange={(e) => setCollectorInfo({...collectorInfo, phone: e.target.value})}
              placeholder="(555) 123-4567"
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="confirm-collect-btn">
              Confirm Collection
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default CollectionModal;

