import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import { useCart } from "../context/CartContext";

export default function ProductList() {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null); // for modal
  const [query, setQuery] = useState(""); // for search
  const [category, setCategory] = useState("all"); // for filter
  const { addToCart } = useCart();

  // Fetch products
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((r) => r.json())
      .then((json) => setData(json))
      .catch(() => console.error("Failed to load products"));
  }, []);

  // Filter + Search logic
  const filtered = data.filter((item) => {
    const matchesQuery = item.title
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesCategory =
      category === "all" || item.category === category;
    return matchesQuery && matchesCategory;
  });
  console.log("Rendering modal for:", selected);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-xl font-semibold mb-4">Products</h2>

      {/* Search + Filter */}
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Search products..."
          className="border p-2 flex-1 rounded"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          className="border p-2 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
          <option value="jewelery">Jewelry</option>
          <option value="electronics">Electronics</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <ProductCard
            key={p.id}
            p={p}
            onOpen={() => {
              console.log("Selected product:", p);
              setSelected(p);
            }}
            onAdd={addToCart}
          />
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <>
          {console.log("Modal opened for:", selected.title)}
          <ProductModal
            product={selected}
            onClose={() => setSelected(null)}
            onAdd={addToCart}
          />
        </>
      )}
    </div>
  );
}