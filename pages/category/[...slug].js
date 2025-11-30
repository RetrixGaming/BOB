// pages/category/[...slug].js
"use client";

import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard";
import { useCart } from "../../components/CartProvider";

export default function DynamicCategory() {
  const router = useRouter();
  const { slug } = router.query;

  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);

  // Build full category name from slug
  const categoryName = slug
    ? slug.map(s => s.replace(/-/g, " ")).join(" / ")
    : "";

  // Top-level segment (women, men, accessories, etc.)
  const top = slug?.[0]?.toLowerCase() || "";

  // FIXED BACKGROUND MAPPING (No more self-reference bug)
  const bgMap = {
    women: "bg-gradient-to-b from-[#4d0a1a] via-[#5a0616] to-[#1a0006]",
    men: "bg-gradient-to-b from-[#0c0c0c] via-[#111] to-[#1a1400]",
    accessories: "bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#0c0c0c]",
    shoes: "bg-gradient-to-b from-[#2a000f] via-[#380014] to-black",
    bags: "bg-gradient-to-b from-[#1d0010] via-[#300012] to-black",
    beauty: "bg-gradient-to-b from-[#2b0020] via-[#3c001f] to-black",
    collections: "bg-gradient-to-b from-black via-[#1a0006] to-black",
    default: "bg-gradient-to-b from-black via-[#1a0006] to-black",
  };

  const bgClass = bgMap[top] || bgMap.default;

  // Load product data
  useEffect(() => {
    async function load() {
      if (!slug) return;

      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data || []);
    }
    load();
  }, [slug]);

  if (!slug) return null;

  // Filter products by category chain
  const needle = categoryName.toLowerCase();

  const filtered = products.filter((p) => {
    if (Array.isArray(p.category)) {
      return p.category.some((c) => c.toLowerCase().includes(needle));
    }
    return String(p.category || "").toLowerCase().includes(needle);
  });

  return (
    <main className={`${bgClass} min-h-screen pt-40 px-6 text-white transition-all duration-700`}>
      {/* TITLE SECTION */}
      <div className="text-center animate-fadeInSlow">
        <h1 className="text-5xl md:text-6xl font-serif text-gold font-bold tracking-wide">
          {categoryName}
        </h1>

        <p className="mt-4 text-white/70 max-w-2xl mx-auto text-lg">
          Explore premium {categoryName} curated with elegance and craftsmanship.
        </p>

        <div className="w-24 h-[2px] bg-gold mx-auto mt-4 opacity-70"></div>
      </div>

      {/* PRODUCT GRID */}
      <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14 pb-32 animate-fadeUp">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center mt-20">
            <h2 className="text-3xl text-gold font-serif mb-4">Nothing Here Yet</h2>
            <p className="text-white/60">This collection is being curated.</p>
          </div>
        ) : (
          filtered.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={() => addToCart(p)} />
          ))
        )}
      </div>
    </main>
  );
}
