"use client";

import { useEffect, useState } from "react";
import { useCart } from "../components/CartProvider";
import ProductCard from "../components/ProductCard";

export default function CatalogPage() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);

  // Load all products
  useEffect(() => {
    async function loadProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();

        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          console.warn("API returned non-array:", data);
          setProducts([]);
        }
      } catch (err) {
        console.error("Failed to load products:", err);
      }
    }
    loadProducts();
  }, []);

  // Pull category from query string
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get("cat");
      if (cat) setSelectedCategory(cat);
    }
  }, []);

  const isNewArrivals = selectedCategory.toLowerCase().includes("new");

  // Safe category matching
  const matchesCategory = (p, cat) => {
    if (!cat || cat === "All") return true;
    if (isNewArrivals) return false;

    const needle = cat.toLowerCase();

    if (Array.isArray(p.category)) {
      return p.category.some(c => String(c).toLowerCase().includes(needle));
    }

    return String(p.category || "").toLowerCase().includes(needle);
  };

  // Safely compute new arrivals
  const latestProducts = [...products]
    .sort((a, b) => {
      const da = new Date(a.createdAt || 0).getTime();
      const db = new Date(b.createdAt || 0).getTime();
      return db - da;
    })
    .slice(0, 10);

  const filteredProducts = isNewArrivals
    ? latestProducts
    : products.filter((p) => matchesCategory(p, selectedCategory));

  // Background theme per category
  const resolveBackground = (cat = "") => {
    const key = cat.toLowerCase();

    if (key.includes("women"))
      return "bg-gradient-to-b from-[#4d0a1a] via-[#5a0616] to-[#1a0006]";
    if (key.includes("men"))
      return "bg-gradient-to-b from-[#0c0c0c] via-[#111] to-[#1a1400]";
    if (key.includes("accessories"))
      return "bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#0c0c0c]";
    if (key.includes("new"))
      return "bg-gradient-to-b from-[#2b0020] via-[#3c001f] to-black";

    return "bg-gradient-to-b from-black via-[#1a0006] to-black";
  };

  const backdrop = resolveBackground(selectedCategory);

  return (
    <main className={`${backdrop} min-h-screen pt-40 px-8 text-white transition-all duration-700`}>
      {/* Category Title */}
      <div className="text-center animate-fadeInSlow">
        <h1 className="text-5xl md:text-6xl font-serif text-gold font-bold">
          {!hydrated ? "Loading..." : selectedCategory}
        </h1>

        <p className="mt-4 text-white/70">
          {isNewArrivals
            ? "Latest uploads — curated for you"
            : `Showing premium ${selectedCategory} collection`}
        </p>

        <div className="w-20 h-[2px] bg-gold mx-auto mt-4 opacity-70"></div>
      </div>

      {/* Product Grid */}
      <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16 pb-20">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full text-center">
            <h2 className="text-4xl font-serif text-gold mb-4">Nothing Here Yet</h2>
            <p className="text-white/60">This category is being curated. Check back soon.</p>
            <div className="mt-10 flex justify-center">
              <div className="w-6 h-6 rounded-full bg-gold animate-ping opacity-70"></div>
            </div>
          </div>
        ) : (
          filteredProducts.map((p) => (
            <ProductCard key={p.id || p._id} product={p} onAdd={addToCart} />
          ))
        )}
      </div>
    </main>
  );
}
