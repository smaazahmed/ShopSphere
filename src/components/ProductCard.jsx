import { Link } from "react-router-dom";

export function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image_url} alt={product.name} />
      </Link>
      <Link to={`/product/${product.id}`}>
        <h3>{product.name}</h3>
      </Link>
      <p>{product.description}</p>
      <div className="card-footer">
        <div className="price">${product.price.toFixed(2)}</div>
        <button className="btn-add" onClick={() => onAddToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
