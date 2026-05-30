import { useEffect, useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { fetchProducts } from "../lib/api";

export function Home({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts().then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  return (
    <main>
      <section className="hero">
        <h2>Elevate Your Lifestyle</h2>
        <p>Discover a curated collection of premium products from top vendors worldwide. Experience quality like never before.</p>
        <a href="#trending" className="btn-primary">Explore Collection</a>
      </section>

      <div className="container" id="trending">
        <h3 className="section-title">Trending Products</h3>
        {loading ? (
          <p>Loading products...</p>
        ) : (
          <div className="product-grid">
            {products.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
