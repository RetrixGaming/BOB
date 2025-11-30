// pages/admin/products.js
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", description: "", image: "", category: "" });

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("brand_products") || "[]");
      setProducts(Array.isArray(saved) ? saved : []);
    } catch {
      setProducts([]);
    }
  }, []);

  function saveToStorage(newProducts) {
    localStorage.setItem("brand_products", JSON.stringify(newProducts));
    setProducts(newProducts);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const id = Date.now();
    const p = {
      id,
      name: form.name || `Product ${id}`,
      price: Number(form.price || 0),
      description: form.description || "",
      image: form.image || "/images/placeholder.png",
      category: form.category ? form.category.split(",").map(s => s.trim()) : [],
      createdAt: new Date().toISOString(),
    };
    const updated = [p, ...products];
    saveToStorage(updated);
    setForm({ name: "", price: "", description: "", image: "", category: "" });
  }

  function removeProduct(id) {
    const cleaned = products.filter((p) => p.id !== id);
    saveToStorage(cleaned);
  }

  return (
    <main className="min-h-screen pt-20 px-6 bg-black text-white">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-serif text-gold">Admin — Products</h1>
          <Link href="/" className="text-gold">Back to site</Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full p-3 rounded bg-white/5" />
          <input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="Price" className="w-full p-3 rounded bg-white/5" />
          <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="Image URL" className="w-full p-3 rounded bg-white/5" />
          <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Categories (comma separated)" className="w-full p-3 rounded bg-white/5" />
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" className="w-full p-3 rounded bg-white/5" />
          <button className="px-6 py-3 bg-gold text-black rounded">Add Product</button>
        </form>

        <div className="space-y-4">
          {products.map((p) => (
            <div key={p.id} className="flex items-center justify-between bg-white/5 p-4 rounded">
              <div className="flex items-center gap-4">
                <img src={p.image} className="w-20 h-20 object-cover rounded" />
                <div>
                  <div className="font-bold">{p.name}</div>
                  <div className="text-white/60">₹{p.price}</div>
                </div>
              </div>
              <div>
                <button onClick={() => removeProduct(p.id)} className="px-3 py-1 border rounded">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
