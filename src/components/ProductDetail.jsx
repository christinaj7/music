import './ProductDetail.css';

function ProductDetail({ product, onBack, onAddToCart }) {
  return (
    <div className="product-detail">
      <button className="back-btn" onClick={onBack}>← Back to Products</button>
      <div className="product-detail-content">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-detail-info">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-name">{product.name}</h1>
          <div className="detail-rating">
            <span className="stars">{'⭐'.repeat(Math.floor(product.rating))}</span>
            <span className="rating-text">({product.rating}) • {product.reviews} reviews</span>
          </div>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="detail-description">{product.description}</p>
          <div className="detail-actions">
            <button 
              className="detail-add-cart"
              onClick={() => onAddToCart(product.id)}
              disabled={!product.inStock}
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
          <div className="detail-features">
            <div className="feature">
              <span className="feature-icon">✨</span>
              <span>Premium Quality</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🚚</span>
              <span>Free Shipping</span>
            </div>
            <div className="feature">
              <span className="feature-icon">↩️</span>
              <span>Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;

