// components/ProductCard.js
"use client";

import { useState, useEffect } from "react";

export default function ProductCard({ product = {}, onAdd }) {
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("wishlist") || "[]");
      setLiked(Boolean(product?.id && saved.some((i) => i?.id === product.id)));
      // update wishlist count DOM
      const countNode = document.getElementById("wishlistCount");
      if (countNode) countNode.textContent = saved.length;
    } catch {
      setLiked(false);
    }
  }, [product?.id]);

  function toggleWishlist(e) {
    e?.stopPropagation();
    try {
      let saved = JSON.parse(localStorage.getItem("wishlist") || "[]");
      if (liked) {
        saved = saved.filter((i) => i?.id !== product.id);
      } else {
        if (!saved.some((i) => i?.id === product.id)) saved.push(product);
      }
      localStorage.setItem("wishlist", JSON.stringify(saved));
      setLiked(!liked);
      const countNode = document.getElementById("wishlistCount");
      if (countNode) countNode.textContent = saved.length;
    } catch (err) {
      console.warn("Wishlist error:", err);
    }
  }

  const shortDesc = product?.description ? product.description.substring(0, 60) + (product.description.length > 60 ? "..." : "") : "";

  return (
    <div className="group relative rounded-3xl overflow-hidden cursor-pointer bg-white/10 backdrop-blur-xl border border-white/10 shadow transition-all duration-700">
      <button onClick={toggleWishlist} className="absolute top-4 right-4 text-2xl z-20" aria-label="wishlist-toggle">
        <span className={liked ? "text-gold" : "text-white/60"}>{liked ? "❤️" : "🤍"}</span>
      </button>

      <div className="overflow-hidden">
        <img src={product.image || "/images/placeholder.png"} alt={product.name || "Product"} className="w-full h-64 object-cover rounded-t-3xl group-hover:scale-110 transition-transform duration-700" />
      </div>

      <div className="p-5 relative z-10">
        <h2 className="text-2xl font-serif group-hover:text-gold transition">{product.name || "Untitled"}</h2>
        <p className="text-white/60 mt-1 text-sm">{shortDesc}</p>
        <p className="text-gold font-bold mt-3 text-lg">{typeof product.price === "number" ? `₹${product.price}` : product.price || "—"}</p>

        {onAdd && (
          <button onClick={() => onAdd(product)} className="mt-4 w-full py-3 rounded-full bg-gold text-black font-semibold shadow-lg">
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
