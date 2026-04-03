import React, { useState, useEffect } from "react";
import { useCart } from "./context/CartContext";
import { CartProvider } from "./context/CartContext";
import ProductList from "./components/ProductList";
import Cart from "./context/Cart";

function Header() {
  const { cart } = useCart();
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px",
      background: "white",
      borderBottom: "1px solid #ddd"
    }}>
      <h1>🛍️ Mini Store</h1>
      <span>Cart: {itemCount} items</span>
    </header>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) {
    return (
      <div className="splash">
        <h1>🛍️ Mini Store</h1>
      </div>
    );
  }

  return (
    <CartProvider>
      <div>
        <Header />
        <ProductList />
        <Cart />
      </div>
    </CartProvider>
  );
}