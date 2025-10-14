import React, { useState } from "react";
import { useCart } from "./CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        🛒 Your cart is empty
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !address) {
      alert("Please fill all fields!");
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      clearCart();
      setShowCheckout(false);
      setSubmitted(false);
      setName("");
      setEmail("");
      setAddress("");
      alert("✅ Order placed successfully!");
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-6 mt-8">
      <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between border-b py-4"
        >
          <div className="flex items-center gap-4">
            <img
              src={item.image}
              alt={item.title}
              className="w-20 h-20 object-contain"
            />
            <div>
              <h3 className="font-semibold text-gray-800">{item.title}</h3>
              <p className="text-gray-600">${item.price}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQty(item.id, item.qty - 1)}
              className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              -
            </button>
            <span>{item.qty}</span>
            <button
              onClick={() => updateQty(item.id, item.qty + 1)}
              className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              +
            </button>
            <button
              onClick={() => removeFromCart(item.id)}
              className="ml-2 text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="text-right mt-4">
        <p className="font-semibold text-lg">Total: ${total.toFixed(2)}</p>
        <button
          onClick={clearCart}
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 mr-2"
        >
          Clear Cart
        </button>
        <button
          onClick={() => setShowCheckout(true)}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
        >
          Place Order
        </button>
      </div>

      {/* Inline Checkout Form (No extra file) */}
      {showCheckout && (
        <div className="mt-6 p-4 border-t border-gray-300">
          <h3 className="text-xl font-semibold mb-4 text-center">Checkout</h3>

          {submitted ? (
            <div className="text-green-600 text-center font-semibold">
              ✅ Order placed successfully!
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="max-w-md mx-auto flex flex-col gap-3"
            >
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border p-2 rounded"
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border p-2 rounded"
              />
              <textarea
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="border p-2 rounded"
              />
              <div className="flex justify-center gap-3 mt-2">
                <button
                  type="submit"
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Confirm Order
                </button>
                <button
                  type="button"
                  onClick={() => setShowCheckout(false)}
                  className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}