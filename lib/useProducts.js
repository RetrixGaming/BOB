// lib/useProducts.js
"use client";
import { useEffect, useState } from "react";

export default function useProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const saved = typeof window !== "undefined" && localStorage.getItem("brand_products");
        if (saved) {
          const parsed = JSON.parse(saved);
          if (mounted) setProducts(Array.isArray(parsed) ? parsed : []);
          return;
        }
      } catch (err) {
        console.warn("brand_products parse failed", err);
      }

      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (mounted) setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.warn("Failed to fetch /api/products", err);
        if (mounted) setProducts([]);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  return { products, setProducts };
}
