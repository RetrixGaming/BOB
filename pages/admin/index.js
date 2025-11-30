"use client";

import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [authorized, setAuthorized] = useState(null); // null = loading

  useEffect(() => {
    const isAdmin = localStorage.getItem("is_admin");
    setAuthorized(isAdmin === "true");
  }, []);

  // FIX: show loading until check is complete
  if (authorized === null) {
    return <div className="p-10 text-white">Checking admin...</div>;
  }

  if (!authorized) {
    return <div className="p-10 text-white">Unauthorized...</div>;
  }

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-serif text-gold mb-10">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        <a
          href="/admin/upload"
          className="p-6 bg-white/10 backdrop-blur-xl border border-white/10 rounded-xl hover:bg-white/20 transition"
        >
          <h2 className="text-2xl text-gold font-serif mb-2">Upload Designs</h2>
        </a>

        <a
          href="/admin/products"
          className="p-6 bg-white/10 backdrop-blur-xl border border-white/10 rounded-xl hover:bg-white/20 transition"
        >
          <h2 className="text-2xl text-gold font-serif mb-2">Manage Products</h2>
        </a>

      </div>
    </main>
  );
}
