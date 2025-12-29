import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>🍽️ FoodSave</h3>
          <p>Rescuing food, reducing waste, and building a sustainable future one meal at a time.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#restaurants">Restaurants</a></li>
            <li><a href="#food">Available Food</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#impact">Our Impact</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>For Restaurants</h4>
          <ul>
            <li><a href="#partner">Partner With Us</a></li>
            <li><a href="#how-it-works">How It Works</a></li>
            <li><a href="#benefits">Benefits</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Connect</h4>
          <div className="social-links">
            <a href="#instagram">Instagram</a>
            <a href="#facebook">Facebook</a>
            <a href="#twitter">Twitter</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 FoodSave. Making a difference, one meal at a time. 🌱</p>
      </div>
    </footer>
  );
}

export default Footer;
