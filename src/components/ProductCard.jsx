export default function ProductCard({ p, onAdd }) {
  return (
    <div className="bg-white border rounded-lg shadow-md overflow-hidden flex flex-col justify-between">
      {/* 🖼 Product Image + Info */}
      <div className="p-4 text-center">
        <img
          src={p.image}
          alt={p.title}
          className="h-40 mx-auto object-contain mb-3"
        />
        <h2 className="text-md font-semibold">{p.title}</h2>
        <p className="text-gray-500 text-sm mb-2">{p.category}</p>
        <p className="text-blue-600 font-semibold">${p.price}</p>
      </div>

      {/* 🛒 Add to Cart Button */}
      <div className="flex justify-center pb-4">
        <button
          onClick={() => onAdd(p)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}