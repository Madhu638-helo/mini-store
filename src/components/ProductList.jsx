import { useState } from "react";
import ProductCard from "./ProductCard";
import { useCart } from "../context/CartContext";

export default function ProductList() {
  const [data] = useState([
    {
      id: 1,
      title: "Men T-Shirt",
      price: 499,
      category: "men",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },
    {
      id: 2,
      title: "Men Jacket",
      price: 1999,
      category: "men",
      image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
    },
    {
      id: 3,
      title: "Women Dress",
      price: 999,
      category: "women",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d"
    },
    {
      id: 4,
      title: "Women Handbag",
      price: 799,
      category: "women",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3"
    },
    {
      id: 5,
      title: "Gold Necklace",
      price: 2999,
      category: "jewellery",
      image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0"
    },
    {
      id: 6,
      title: "Silver Ring",
      price: 499,
      category: "jewellery",
      image: "https://images.unsplash.com/photo-1588444650700-6c2b5c91d8cb"
    },
    {
      id: 7,
      title: "Laptop",
      price: 45000,
      category: "electronics",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    },
    {
      id: 8,
      title: "Headphones",
      price: 1999,
      category: "electronics",
      image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd"
    }
  ]);

  const { addToCart } = useCart();

  return (
    <div className="products">
      <h2>🛍 Products</h2>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {data.map((p) => (
          <ProductCard key={p.id} p={p} onAdd={addToCart} />
        ))}
      </div>
    </div>
  );
}