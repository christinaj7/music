import { useState, useEffect } from 'react';
import './Analytics.css';

const API_URL = 'http://localhost:3001/api';

function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await fetch(`${API_URL}/analytics`);
      const data = await response.json();
      setAnalytics(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="analytics-loading">Loading analytics...</div>;
  }

  if (!analytics) {
    return null;
  }

  return (
    <div className="analytics-section">
      <div className="analytics-header">
        <h2>Impact Analytics</h2>
        <p>Track our collective impact on reducing food waste</p>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card primary">
          <div className="card-icon">🍽️</div>
          <div className="card-content">
            <h3>{analytics.totalMealsSaved.toLocaleString()}</h3>
            <p>Meals Saved</p>
          </div>
        </div>

        <div className="analytics-card success">
          <div className="card-icon">🌱</div>
          <div className="card-content">
            <h3>{analytics.totalCO2Reduced}T</h3>
            <p>CO₂ Reduced</p>
          </div>
        </div>

        <div className="analytics-card info">
          <div className="card-icon">🏪</div>
          <div className="card-content">
            <h3>{analytics.totalRestaurants}</h3>
            <p>Partner Restaurants</p>
          </div>
        </div>

        <div className="analytics-card warning">
          <div className="card-icon">🤝</div>
          <div className="card-content">
            <h3>{analytics.totalNGOs}</h3>
            <p>NGO Partners</p>
          </div>
        </div>
      </div>

      <div className="weekly-chart">
        <h3>Weekly Progress</h3>
        <div className="chart-container">
          {analytics.weeklyStats.map((week, index) => (
            <div key={index} className="chart-bar-wrapper">
              <div className="chart-bar-container">
                <div 
                  className="chart-bar"
                  style={{ height: `${(week.meals / 250) * 100}%` }}
                >
                  <span className="bar-value">{week.meals}</span>
                </div>
              </div>
              <span className="bar-label">{week.week}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Analytics;

