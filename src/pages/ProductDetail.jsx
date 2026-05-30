import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProducts } from "../lib/api";

export function ProductDetail({ onAddToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts().then(data => {
      const found = data.find(p => p.id.toString() === id);
      setProduct(found);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="container" style={{paddingTop: '4rem'}}>Loading...</div>;
  if (!product) return <div className="container" style={{paddingTop: '4rem'}}>Product not found. <Link to="/">Go back</Link></div>;

  return (
    <main className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
        <div>
          <img 
            src={product.image_url} 
            alt={product.name} 
            style={{ width: '100%', borderRadius: 'var(--radius-lg)', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }} 
          />
        </div>
        <div>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(135deg, #f8fafc, #94a3b8)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
            {product.name}
          </h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
            {product.description}
          </p>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2rem' }}>
            ${product.price.toFixed(2)}
          </div>
          <button 
            className="btn-primary" 
            style={{ width: '100%', fontSize: '1.25rem', padding: '1.25rem' }}
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}
