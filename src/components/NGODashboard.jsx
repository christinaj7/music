import { useState, useEffect } from 'react';
import './NGODashboard.css';

const API_URL = 'http://localhost:3001/api';

function NGODashboard({ ngo, onClose }) {
  const [foodListings, setFoodListings] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [messageForm, setMessageForm] = useState({
    subject: '',
    message: ''
  });
  const [messages, setMessages] = useState([]);
  const [showMessages, setShowMessages] = useState(false);

  useEffect(() => {
    fetchFood();
    fetchMessages();
  }, []);

  const fetchFood = async () => {
    try {
      const response = await fetch(`${API_URL}/food`);
      const data = await response.json();
      setFoodListings(data);
    } catch (error) {
      console.error('Error fetching food:', error);
    }
  };

  const fetchMessages = async () => {
    try {
      const response = await fetch(`${API_URL}/messages/ngo/${ngo.id}`);
      const data = await response.json();
      setMessages(data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleContactRestaurant = async (food) => {
    if (!messageForm.subject || !messageForm.message) {
      alert('Please fill in subject and message');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ngoId: ngo.id,
          restaurantId: food.restaurantId,
          foodId: food.id,
          subject: messageForm.subject,
          message: messageForm.message
        }),
      });
      
      if (response.ok) {
        alert('Message sent successfully!');
        setSelectedFood(null);
        setMessageForm({ subject: '', message: '' });
        fetchMessages();
      }
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleBulkCollect = async (foodIds) => {
    try {
      const response = await fetch(`${API_URL}/bulk-collect`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ngoId: ngo.id,
          foodIds,
          collectorInfo: {
            name: ngo.name,
            email: ngo.email,
            phone: ngo.phone
          },
          scheduledTime: new Date().toISOString()
        }),
      });
      
      const data = await response.json();
      alert(`Successfully scheduled ${data.length} collections!`);
      fetchFood();
    } catch (error) {
      console.error('Error bulk collecting:', error);
    }
  };

  return (
    <div className="ngo-dashboard-overlay">
      <div className="ngo-dashboard">
        <div className="dashboard-header">
          <div>
            <h2>NGO Dashboard</h2>
            <p className="ngo-name">{ngo.name}</p>
          </div>
          <div className="dashboard-actions">
            <button 
              className="messages-btn"
              onClick={() => setShowMessages(!showMessages)}
            >
              📧 Messages ({messages.filter(m => !m.read).length})
            </button>
            <button className="close-dashboard" onClick={onClose}>×</button>
          </div>
        </div>

        {showMessages && (
          <div className="messages-panel">
            <h3>Your Messages</h3>
            {messages.length === 0 ? (
              <p>No messages yet</p>
            ) : (
              <div className="messages-list">
                {messages.map(msg => (
                  <div key={msg.id} className={`message-item ${!msg.read ? 'unread' : ''}`}>
                    <div className="message-header">
                      <strong>{msg.subject}</strong>
                      <span className={`status-badge ${msg.status}`}>{msg.status}</span>
                    </div>
                    <p>{msg.message}</p>
                    <small>{new Date(msg.createdAt).toLocaleString()}</small>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="dashboard-content">
          <div className="dashboard-stats">
            <div className="stat-card">
              <h3>{ngo.collectionsCount}</h3>
              <p>Total Collections</p>
            </div>
            <div className="stat-card">
              <h3>{foodListings.length}</h3>
              <p>Available Food Items</p>
            </div>
            <div className="stat-card">
              <h3>{messages.length}</h3>
              <p>Messages Sent</p>
            </div>
          </div>

          <div className="food-listings-section">
            <h3>Available Food - Contact Restaurants</h3>
            <div className="food-list">
              {foodListings.map(food => (
                <div key={food.id} className="food-item-card">
                  <img src={food.image} alt={food.name} />
                  <div className="food-item-info">
                    <h4>{food.name}</h4>
                    <p className="restaurant-name">{food.restaurantName}</p>
                    <p className="food-quantity">🍽️ {food.quantity} servings</p>
                    <div className="food-actions">
                      <button 
                        className="contact-btn"
                        onClick={() => setSelectedFood(food)}
                      >
                        Contact Restaurant
                      </button>
                      <button 
                        className="bulk-select-btn"
                        onClick={() => handleBulkCollect([food.id])}
                      >
                        Schedule Collection
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {selectedFood && (
          <div className="contact-modal">
            <div className="contact-modal-content">
              <h3>Contact {selectedFood.restaurantName}</h3>
              <p>About: {selectedFood.name} ({selectedFood.quantity} servings)</p>
              <div className="form-group">
                <label>Subject *</label>
                <input
                  type="text"
                  value={messageForm.subject}
                  onChange={(e) => setMessageForm({...messageForm, subject: e.target.value})}
                  placeholder="e.g., Request for food collection"
                />
              </div>
              <div className="form-group">
                <label>Message *</label>
                <textarea
                  value={messageForm.message}
                  onChange={(e) => setMessageForm({...messageForm, message: e.target.value})}
                  placeholder="Introduce your NGO and explain your collection needs..."
                  rows="5"
                />
              </div>
              <div className="modal-actions">
                <button 
                  className="send-btn"
                  onClick={() => handleContactRestaurant(selectedFood)}
                >
                  Send Message
                </button>
                <button 
                  className="cancel-btn"
                  onClick={() => {
                    setSelectedFood(null);
                    setMessageForm({ subject: '', message: '' });
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default NGODashboard;

