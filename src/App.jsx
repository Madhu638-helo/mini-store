// src/App.jsx
import React from "react";
import { useCart } from "./context/CartContext";
import { CartProvider } from "./context/CartContext";  // ✅ Import the provider
import ProductList from "./components/ProductList";     // ✅ Product listing
import Cart from "./context/Cart";                   // ✅ Cart component

function Header() {
  const { cart } = useCart();
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className="sticky top-0 bg-white/70 backdrop-blur border-b px-4 py-3 flex justify-between items-center z-50">
      <h1 className="text-xl font-bold">🛍 Mini Store</h1>
      <span className="font-medium text-gray-700">
        Cart: {itemCount} items
      </span>
    </header>
  );
}

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />         {/* 🛒 Shows item count */}
        <ProductList />    {/* 📦 Lists all products */}
        <Cart />           {/* 🧾 Shows added items */}
      </div>
    </CartProvider>
  );
}