// components/CartProvider.js
"use client";
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    try {
      const saved = typeof window !== "undefined" && localStorage.getItem("brand_cart");
      if (saved) setCart(JSON.parse(saved));
    } catch (err) {
      console.warn("Failed to parse saved cart:", err);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("brand_cart", JSON.stringify(cart));
      // update badge DOM (fallback for header)
      const badge = document.getElementById("cartBadge");
      if (badge) badge.textContent = cart.length;
    } catch (err) {
      console.warn("Failed to save cart:", err);
    }
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      // support quantities: if product already added, increase qty
      const found = prev.find((p) => p.id === product.id);
      if (!found) return [...prev, { ...product, qty: 1 }];
      return prev.map((p) => (p.id === product.id ? { ...p, qty: p.qty + 1 } : p));
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));
  const updateQty = (id, qty) => setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
