// pages/wishlist.js
"use client";

import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../components/CartProvider";

export default function WishlistPage() {
  const [items, setItems] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("wishlist") || "[]");
      setItems(Array.isArray(saved) ? saved : []);
      const countNode = document.getElementById("wishlistCount");
      if (countNode) countNode.textContent = (saved || []).length;
    } catch {
      setItems([]);
    }
  }, []);

  if (!items || items.length === 0) {
    return (
      <main className="min-h-screen pt-40 px-6 bg-black text-white">
        <h1 className="text-4xl font-serif text-gold mb-6">Your Wishlist</h1>
        <p className="text-white/70">No items yet — add favorites by clicking the ♥ on products.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-40 px-6 bg-black text-white">
      <h1 className="text-4xl font-serif text-gold mb-6">Your Wishlist</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((p) => (
          <div key={p.id}>
            <ProductCard product={p} onAdd={addToCart} />
          </div>
        ))}
      </div>
    </main>
  );
}
