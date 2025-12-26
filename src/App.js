import React, { useState, useEffect } from 'react';
import './App.css';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Checkout from './components/Checkout';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [view, setView] = useState('products'); // 'products', 'cart', 'checkout'
  const [sessionId] = useState(Math.random().toString(36).substr(2, 9));

  const API_URL = 'http://localhost:5000/api';

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/products`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchCart = async () => {
    try {
      const response = await fetch(`${API_URL}/cart/${sessionId}`);
      const data = await response.json();
      setCart(data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const addToCart = async (product) => {
    try {
      const response = await fetch(`${API_URL}/cart/${sessionId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product, quantity: 1 })
      });
      const data = await response.json();
      setCart(data);
      alert('Added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const updateCartItem = async (productId, quantity) => {
    try {
      const response = await fetch(`${API_URL}/cart/${sessionId}/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity })
      });
      const data = await response.json();
      setCart(data);
    } catch (error) {
      console.error('Error updating cart:', error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const response = await fetch(`${API_URL}/cart/${sessionId}/${productId}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      setCart(data);
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const clearCart = async () => {
    try {
      const response = await fetch(`${API_URL}/cart/${sessionId}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      setCart(data);
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  const placeOrder = async (customerInfo) => {
    try {
      const orderData = {
        ...customerInfo,
        items: cart.items.map(item => ({
          productId: item.product.id || item.product._id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity
        })),
        totalAmount: cart.total
      };

      const response = await fetch(`${API_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      const data = await response.json();
      await clearCart();
      return data;
    } catch (error) {
      console.error('Error placing order:', error);
      throw error;
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🛒 E-Commerce Store</h1>
        <nav>
          <button onClick={() => setView('products')}>Products</button>
          <button onClick={() => setView('cart')}>
            Cart ({cart.items.length})
          </button>
        </nav>
      </header>

      <main className="App-main">
        {view === 'products' && (
          <ProductList products={products} addToCart={addToCart} />
        )}
        {view === 'cart' && (
          <Cart
            cart={cart}
            updateCartItem={updateCartItem}
            removeFromCart={removeFromCart}
            onCheckout={() => setView('checkout')}
          />
        )}
        {view === 'checkout' && (
          <Checkout
            cart={cart}
            placeOrder={placeOrder}
            onBack={() => setView('cart')}
            onSuccess={() => setView('products')}
          />
        )}
      </main>
    </div>
  );
}

export default App;
