// components/AdminLayout.js
"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";

export default function AdminLayout({ children }) {
  const { data: session } = useSession();
  const isOwner = session?.user?.role === "owner";

  if (!session || !isOwner) {
    return <p className="text-white p-10">Unauthorized...</p>;
  }

  return (
    <div className="min-h-screen flex bg-black text-white">
      {/* SIDEBAR */}
      <aside className="w-72 bg-black/40 backdrop-blur-xl border-r border-white/10 p-6 flex flex-col">
        <h1 className="text-2xl font-serif text-gold mb-8">Admin Panel</h1>

        <nav className="space-y-4">
          <Link href="/admin" className="block hover:text-gold">Dashboard</Link>
          <Link href="/admin/products" className="block hover:text-gold">Products</Link>
          <Link href="/admin/sales" className="block hover:text-gold">Sales</Link>
          <Link href="/admin/customers" className="block hover:text-gold">Customers</Link>
          <Link href="/admin/email" className="block hover:text-gold">Email Customers</Link>
          <Link href="/admin/settings" className="block hover:text-gold">Settings</Link>
          <Link href="/" className="block hover:text-gold mt-8 text-lg">⬅ Back to Home</Link>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-10">
        {children}
      </main>
    </div>
  );
}
