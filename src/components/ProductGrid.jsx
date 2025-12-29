import './ProductGrid.css';

function ProductGrid({ products, onProductClick, onAddToCart }) {
  if (products.length === 0) {
    return (
      <div className="no-products">
        <p>No products found. Try a different search or category.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <div 
            className="product-image"
            onClick={() => onProductClick(product)}
            style={{ backgroundImage: `url(${product.image})` }}
          >
            {!product.inStock && <div className="out-of-stock">Out of Stock</div>}
          </div>
          <div className="product-info">
            <span className="product-category">{product.category}</span>
            <h3 className="product-name" onClick={() => onProductClick(product)}>
              {product.name}
            </h3>
            <div className="product-rating">
              <span className="stars">{'⭐'.repeat(Math.floor(product.rating))}</span>
              <span className="rating-text">({product.rating})</span>
            </div>
            <div className="product-footer">
              <span className="product-price">${product.price.toFixed(2)}</span>
              <button 
                className="add-to-cart-btn"
                onClick={() => onAddToCart(product.id)}
                disabled={!product.inStock}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;

