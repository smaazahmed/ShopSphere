export function Cart({ cart, onRemoveFromCart, onClearCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    alert('Payment Successful! Thank you for your order.');
    onClearCart();
  };

  return (
    <main className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <h2 className="section-title">Your Cart</h2>
      
      {cart.length === 0 ? (
        <p style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>Your cart is currently empty.</p>
      ) : (
        <>
          <div className="product-grid">
            {cart.map((item) => (
              <div key={item.id} className="product-card">
                <img src={item.image_url} alt={item.name} />
                <h3>{item.name}</h3>
                <div className="card-footer" style={{ marginTop: '1rem' }}>
                  <div className="price">${item.price.toFixed(2)} &times; {item.quantity}</div>
                  <button className="btn-add" onClick={() => onRemoveFromCart(item.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ marginTop: '3rem', textAlign: 'right', borderTop: '1px solid var(--color-border)', paddingTop: '2rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              Total: ${total.toFixed(2)}
            </div>
            <button className="btn-primary" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </main>
  );
}
