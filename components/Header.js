"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Bars3Icon, XMarkIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import CATEGORIES from "./categories";
import { useCart } from "./CartProvider";

export default function Header() {
  const { cart } = useCart();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  // Make header translucent when scrolling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Convert your categories.js format into sidebar-friendly format
  const sidebarCategories = CATEGORIES.map((cat) => ({
    title: cat.title,
    subcategories: cat.items?.flatMap((item) =>
      Array.isArray(item.children) ? item.children : []
    ),
  }));

  return (
    <>
      {/* HEADER */}
      <header
        className={`fixed top-0 w-full flex items-center justify-between px-6 py-5 z-50 transition-all duration-300 ${
          scrolled ? "bg-black/40 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        {/* BUTTON — OPEN SIDEBAR */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="text-white hover:text-gold icon-animate"
        >
          <Bars3Icon className="w-9 h-9" />
        </button>

        {/* LOGO */}
        <Link href="/" className="font-serif text-4xl text-white tracking-wide">
          Brand of Brands
        </Link>

        {/* RIGHT ICONS */}
        <div className="flex items-center gap-8 text-white text-2xl">

          {/* SEARCH */}
          <button
            onClick={() => setSearchOpen(true)}
            className="relative icon-animate group"
          >
            🔍
            <span
              className="absolute left-1/2 -bottom-2 h-[2px] bg-gold w-0 transition-all duration-300 group-hover:w-8"
              style={{ transform: "translateX(-50%)" }}
            />
          </button>

          {/* ACCOUNT */}
          <button
            onClick={() => setAccountOpen(true)}
            className="icon-animate hover:text-gold"
          >
            👤
          </button>

          {/* CART */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative icon-animate hover:text-gold"
          >
            👜
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-gold text-black text-xs px-2 rounded-full">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </header>

{/* ====================== SEARCH DROPDOWN ====================== */}
{searchOpen && (
  <>
    <div
      className="
        fixed top-0 left-0 w-full z-[999]
        bg-black/50 backdrop-blur-2xl
        border-b border-white/10
        animate-drawer-down
        shadow-[0_0_40px_rgba(212,175,55,0.15)]
      "
      style={{
        boxShadow: "0 0 50px rgba(212,175,55,0.2), inset 0 0 40px rgba(255,255,255,0.04)"
      }}
    >
      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-6">
          <span className="text-white/60 tracking-wider text-sm">SEARCH</span>

          <button
            onClick={() => setSearchOpen(false)}
            className="text-white hover:text-gold icon-animate"
          >
            <XMarkIcon className="w-8 h-8" />
          </button>
        </div>

        {/* SEARCH INPUT */}
        <div
          className="
            relative w-full
            bg-white/5
            border border-white/10
            rounded-xl
            backdrop-blur-xl
            px-6 py-4
            shadow-[inset_0_0_20px_rgba(255,255,255,0.06)]
            hover:shadow-[inset_0_0_25px_rgba(212,175,55,0.15)]
            transition-all duration-300
          "
        >
          <input
            type="text"
            placeholder="Search for products, categories, collections..."
            className="w-full bg-transparent text-white text-xl outline-none placeholder-white/40"
          />

          {/* Glowing gold highlight bar */}
          <span className="absolute left-0 bottom-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-60" />
        </div>

        {/* QUICK SUGGESTIONS */}
        <div className="mt-6 flex gap-6 text-white/60 text-sm">
          <span className="hover:text-gold cursor-pointer transition">Handbags</span>
          <span className="hover:text-gold cursor-pointer transition">Shoes</span>
          <span className="hover:text-gold cursor-pointer transition">Jewellery</span>
          <span className="hover:text-gold cursor-pointer transition">Beauty</span>
        </div>
      </div>
    </div>

    {/* BACKDROP */}
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-md z-[998]"
      onClick={() => setSearchOpen(false)}
    />
  </>
)}


      {/* ====================== SIDEBAR (LEFT) ====================== */}
      {sidebarOpen && (
        <>
          <div
            className="fixed top-0 left-0 h-full w-80 bg-black/60 backdrop-blur-2xl z-[999] p-6 animate-drawer-right"
          >
            {/* SIDEBAR HEADER */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-serif">Menu</h2>
              <button onClick={() => setSidebarOpen(false)} className="text-white hover:text-gold">
                <XMarkIcon className="w-7 h-7" />
              </button>
            </div>

            {/* CATEGORY LIST */}
            <div className="flex flex-col gap-5">
              {sidebarCategories.map((cat) => (
                <div key={cat.title}>
                  <button
                    onClick={() =>
                      setExpanded(expanded === cat.title ? null : cat.title)
                    }
                    className="w-full flex justify-between text-left text-lg text-white/80 hover:text-gold"
                  >
                    {cat.title}
                    <ChevronRightIcon
                      className={`w-5 h-5 transition-transform ${
                        expanded === cat.title ? "rotate-90 text-gold" : ""
                      }`}
                    />
                  </button>

                  {/* SUBCATEGORIES */}
                  {expanded === cat.title && (
                    <div className="ml-4 mt-2 flex flex-col gap-2 animate-subFadeUp">
                      {cat.subcategories?.map((sub, i) => (
                        <Link
                          href={`/category/${cat.title}/${sub}`}
                          key={i}
                          className="text-white/60 hover:text-gold text-sm"
                        >
                          • {sub}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* WISHLIST */}
            <div className="mt-10 border-t border-white/10 pt-4">
              <Link href="/wishlist" className="text-white/80 hover:text-gold text-lg">
                ❤️ Wishlist
              </Link>
            </div>
          </div>

          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[998]"
            onClick={() => setSidebarOpen(false)}
          />
        </>
      )}

      {/* ====================== CART DRAWER (RIGHT) ====================== */}
{cartOpen && (
  <>
    <div
      className="
        fixed top-0 right-0 h-full w-96
        glass-drawer z-[999] p-6
        animate-drawer-right
        drawer-full-sm
      "
    >
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl text-gold font-serif">Your Cart</h3>
        <button
          onClick={() => setCartOpen(false)}
          className="text-white hover:text-gold icon-animate"
        >
          <XMarkIcon className="w-8 h-8" />
        </button>
      </div>

      {/* CART ITEMS */}
      <div className="overflow-y-auto max-h-[calc(100%-200px)] pr-2">
        {cart.length === 0 ? (
          <p className="text-white/60 text-center mt-20">
            Your cart is empty.
          </p>
        ) : (
          cart.map((item, index) => (
            <div
              key={index}
              className="
                flex items-center gap-4
                mb-4 pb-4
                border-b border-white/10
              "
            >
              <img
                src={item.image}
                className="w-20 h-20 rounded object-cover"
              />

              <div className="flex-1">
                <p className="text-white text-lg">{item.name}</p>
                <p className="text-gold text-sm mt-1">
                  ₹{item.price}
                </p>

                <p className="text-white/60 text-xs mt-1">
                  Qty: {item.qty || 1}
                </p>
              </div>

              <p className="text-white/90">
                ₹{(item.price * (item.qty || 1)).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>

      {/* CART FOOTER — TOTAL + CHECKOUT */}
      {cart.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/10">
          {/* SUBTOTAL */}
          <div className="flex justify-between text-white/80 text-lg mb-4">
            <span>Subtotal:</span>
            <span className="text-gold">
              ₹
              {cart
                .reduce(
                  (sum, item) =>
                    sum + item.price * (item.qty || 1),
                  0
                )
                .toLocaleString()}
            </span>
          </div>

          {/* CHECKOUT BUTTON */}
          <button
            className="
              w-full py-4 rounded-full
              bg-gold text-black
              font-semibold text-lg
              hover:bg-white hover:text-black
              transition-all duration-300
              shadow-[0_0_15px_rgba(212,175,55,0.5)]
            "
          >
            Proceed to Checkout →
          </button>
        </div>
      )}
    </div>

    {/* BACKDROP */}
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[998]"
      onClick={() => setCartOpen(false)}
    />
  </>
)}

      {/* ====================== ACCOUNT DRAWER (RIGHT) ====================== */}
      {accountOpen && (
        <>
          <div className="fixed top-0 right-0 h-full w-80 glass-drawer z-[999] p-6 animate-drawer-right">

            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl text-gold font-serif">Account</h3>
              <button onClick={() => setAccountOpen(false)} className="text-white hover:text-gold">
                <XMarkIcon className="w-8 h-8" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <Link href="/signin" className="hover:text-gold">Sign In</Link>
              <Link href="/signup" className="hover:text-gold">Create Account</Link>
              <Link href="/orders" className="hover:text-gold">My Orders</Link>
            </div>
          </div>

          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[998]"
            onClick={() => setAccountOpen(false)}
          />
        </>
      )}
    </>
  );
}
