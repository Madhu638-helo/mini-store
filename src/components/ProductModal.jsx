import React from "react";

export default function ProductModal({ product, onClose, onAdd }) {
  // Safety check: if no product selected, don’t render anything
  if (!product) return null;

  return (
    <>
      {/* 🔲 Background Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999999]"
      ></div>

      {/* 💬 Modal Box */}
      <div className="fixed inset-0 z-[1000000] flex justify-center items-center transition-all duration-300">
        <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative">
          {/* ❌ Close Button */}
          <button
            onClick={onClose}
            className="absolute top-2 right-3 text-gray-500 hover:text-black text-2xl"
          >
            &times;
          </button>

          {/* 🖼 Product Details */}
          <img
            src={product.image}
            alt={product.title}
            className="w-40 h-40 mx-auto object-contain mb-4"
          />
          <h2 className="text-xl font-semibold text-center mb-2">
            {product.title}
          </h2>
          <p className="text-gray-600 text-center mb-4">{product.description}</p>
          <p className="text-lg font-bold text-center text-gray-800 mb-4">
            ${product.price}
          </p>

          {/* 🛒 Add to Cart Button */}
          <div className="flex justify-center">
            <button
              onClick={() => {
                onAdd(product);
                onClose();
              }}
              className="bg-gray-900 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}