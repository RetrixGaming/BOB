// pages/cart.js
"use client";

import { useEffect, useState } from "react";
import { useCart } from "../components/CartProvider";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, updateQty, clearCart } = useCart();
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const t = (cart || []).reduce((s, p) => s + (Number(p.price || 0) * (p.qty || 1)), 0);
    setTotal(t);
  }, [cart]);

  if (!cart || cart.length === 0) {
    return (
      <main className="min-h-screen pt-40 px-6 bg-black text-white">
        <h1 className="text-4xl font-serif text-gold mb-6">Your Cart</h1>
        <p className="text-white/70">Your cart is empty — explore our <Link href="/" className="text-gold">collections</Link>.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-40 px-6 bg-black text-white">
      <h1 className="text-4xl font-serif text-gold mb-6">Your Cart</h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((p) => (
            <div key={p.id} className="flex gap-4 items-center bg-white/5 p-4 rounded-lg">
              <img src={p.image || "/images/placeholder.png"} className="w-28 h-28 object-cover rounded" />
              <div className="flex-1">
                <h3 className="text-xl font-serif">{p.name}</h3>
                <p className="text-white/60">₹{p.price}</p>
                <div className="mt-3 flex items-center gap-3">
                  <button onClick={() => updateQty(p.id, Math.max(1, (p.qty || 1) - 1))} className="px-3 py-1 border rounded">-</button>
                  <span>{p.qty || 1}</span>
                  <button onClick={() => updateQty(p.id, (p.qty || 1) + 1)} className="px-3 py-1 border rounded">+</button>
                  <button onClick={() => removeFromCart(p.id)} className="ml-4 text-sm text-white/80 underline">Remove</button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold">₹{(Number(p.price || 0) * (p.qty || 1)).toFixed(0)}</p>
              </div>
            </div>
          ))}
        </div>

        <aside className="bg-white/5 p-6 rounded-lg">
          <h2 className="text-2xl font-serif mb-4">Order Summary</h2>
          <div className="flex justify-between text-white/80 mb-2"><span>Subtotal</span><span>₹{total.toFixed(0)}</span></div>
          <div className="flex justify-between text-white/80 mb-4"><span>Shipping</span><span>₹0</span></div>
          <div className="flex justify-between text-gold font-bold text-xl mb-6"><span>Total</span><span>₹{total.toFixed(0)}</span></div>

          <button className="w-full py-3 rounded-full bg-gold text-black font-semibold mb-3">Checkout</button>
          <button onClick={clearCart} className="w-full py-2 rounded-full border border-white/10">Clear Cart</button>
        </aside>
      </div>
    </main>
  );
}
