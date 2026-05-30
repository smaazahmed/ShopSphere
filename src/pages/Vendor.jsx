import { useState, useEffect } from "react";
import { fetchProducts, createProduct, updateProduct, deleteProduct } from "../lib/api";

export function Vendor({ userEmail }) {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '', price: '', stock: '', image_url: '' });
  const [editingId, setEditingId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  useEffect(() => {
    fetchProducts().then(allProducts => {
      // Filter by the logged-in vendor's email
      const myProducts = allProducts.filter(p => p.vendor_email === userEmail);
      setProducts(myProducts);
    });
  }, [userEmail]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleEdit = (product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      stock: product.stock || '',
      image_url: product.image_url
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteProduct(id);
      const allProducts = await fetchProducts();
      setProducts(allProducts.filter(p => p.vendor_email === userEmail));
      alert("Product deleted successfully!");
    } catch (error) {
      alert("Failed to delete product.");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', price: '', stock: '', image_url: '' });
    setIsModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const productPayload = { 
        name: formData.name, 
        description: formData.description, 
        price: parseFloat(formData.price), 
        image_url: formData.image_url, 
        vendor_email: userEmail 
      };

      if (editingId) {
        await updateProduct(editingId, productPayload);
        alert("Product updated successfully!");
      } else {
        await createProduct(productPayload);
        alert("Product created successfully!");
      }

      setFormData({ name: '', description: '', price: '', stock: '', image_url: '' });
      setEditingId(null);
      setIsModalOpen(false);
      // Refetch
      const allProducts = await fetchProducts();
      setProducts(allProducts.filter(p => p.vendor_email === userEmail));
    } catch (error) {
      alert("Failed to save product.");
    }
  };

  return (
    <main className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <section style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 className="section-title" style={{ marginBottom: 0 }}>Your Products</h2>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>+ Add New Product</button>
      </section>

      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCancel}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleCancel}>&times;</button>
            <h2 style={{ marginBottom: '1.5rem' }}>{editingId ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ color: 'var(--color-text-muted)' }}>Name:</label>
                <input type="text" name="name" required value={formData.name} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }} />
              </div>
              <div>
                <label style={{ color: 'var(--color-text-muted)' }}>Description:</label>
                <textarea name="description" required rows="3" value={formData.description} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}></textarea>
              </div>
              <div>
                <label style={{ color: 'var(--color-text-muted)' }}>Price (USD):</label>
                <input type="number" name="price" min="0" step="0.01" required value={formData.price} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }} />
              </div>
              <div>
                <label style={{ color: 'var(--color-text-muted)' }}>Image URL:</label>
                <input type="url" name="image_url" placeholder="https://..." required value={formData.image_url} onChange={handleChange} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }} />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                  {editingId ? 'Update Product' : 'Save Product'}
                </button>
                <button type="button" onClick={handleCancel} className="btn-secondary" style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', background: 'transparent', color: 'white', cursor: 'pointer' }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <section>
        {products.length === 0 ? (
          <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>
            You have 0 products. Add some products above to get started!
          </p>
        ) : (
          <div className="product-grid">
            {products.map(p => (
              <div key={p.id} className="product-card">
                <img src={p.image_url} alt={p.name} />
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <div className="card-footer">
                  <div className="price">${p.price.toFixed(2)}</div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn-add" onClick={() => handleEdit(p)}>Edit</button>
                    <button className="btn-add" style={{ background: 'var(--color-error, #ff4444)' }} onClick={() => handleDelete(p.id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
