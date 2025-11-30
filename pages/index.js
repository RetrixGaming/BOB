// pages/index.js
"use client";

import { useEffect, useState } from "react";
import Header from "../components/Header";
import { useCart } from "../components/CartProvider";

export default function Home() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  // Fix hydration
  useEffect(() => {
    setHydrated(true);
  }, []);

  // Load cart badge
  useEffect(() => {
    const badge = document.getElementById("cartBadge");
    const cart = JSON.parse(localStorage.getItem("brand_cart") || "[]");
    if (badge) badge.textContent = cart.length;
  }, []);

  // Fetch all products
  useEffect(() => {
    async function load() {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data.reverse()); // newest first
    }
    load();
  }, []);

  // Latest 9 products
  const latestProducts = products.slice(0, 9);

  return (
    <main className="bg-black text-white overflow-x-hidden scroll-smooth">

      {/* HEADER */}
      <Header />

      {/* HERO SECTION */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center">

        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90 backdrop-blur-sm"></div>

        {/* HERO TEXT */}
        <div className="relative z-10 animate-fadeInSlow">
          <h1 className="text-6xl md:text-7xl font-serif font-bold tracking-wide drop-shadow-xl animate-lift">
            Brand of Brands
          </h1>

          <p className="mt-4 text-2xl font-serif text-gold animate-fadeUp">
            By Tulika Khanna
          </p>

          <p className="mt-6 text-lg md:text-xl text-white/90 max-w-xl mx-auto drop-shadow animate-fadeUp delay-200">
            Curated Luxury. Designed with Passion.
          </p>

          <a
            href="#collections"
            className="mt-10 inline-block border border-gold text-gold px-10 py-3 rounded-full 
                       hover:bg-gold hover:text-black transition shadow-gold animate-fadeUp delay-300"
          >
            Explore Collection
          </a>

          <div className="mt-20 animate-bounce opacity-80">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 text-gold"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </section>

      {/* LATEST DESIGNS */}
      <section
        id="collections"
        className="py-24 bg-gradient-to-b from-black via-[#5a0616] to-[#35020d]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-4xl font-serif text-gold font-bold mb-14">
            Latest Designs
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {latestProducts.map((p, i) => (
              <div
                key={p.id}
                className="group rounded-2xl overflow-hidden bg-white/10 backdrop-blur-xl 
                           border border-white/10 shadow-lg hover:shadow-gold/20 
                           hover:border-gold transition-all duration-500 
                           opacity-0 animate-fadeUpSlow"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                <div className="overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-72 object-cover transform group-hover:scale-110 
                               transition-all duration-700"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-serif group-hover:text-gold transition">
                    {p.name}
                  </h3>
                  <p className="text-white/60 text-sm mt-1">{p.description}</p>

                  <p className="text-gold font-bold text-xl mt-3">₹{p.price}</p>

                  <button
                    onClick={() => addToCart(p)}
                    className="mt-4 w-full py-3 rounded-lg border border-gold text-gold 
                               hover:bg-gold hover:text-black transition font-semibold"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT THE BRAND */}
      <section className="py-32 bg-gradient-to-b from-black via-[#140006] to-black text-center">
        <h2 className="text-5xl font-serif text-gold mb-10 animate-fadeInSlow">
          The Brand Story
        </h2>

        <p className="max-w-4xl mx-auto text-white/80 text-lg leading-relaxed animate-fadeUp">
          Brand of Brands is a celebration of luxury, craftsmanship, and artistic expression.
          Each piece reflects timeless elegance & modern sophistication — curated with passion by Tulika Khanna.
        </p>

        <div className="mt-16 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">
          {[1, 2, 3].map((num, idx) => (
            <div
              key={idx}
              className="bg-white/10 backdrop-blur-xl p-6 rounded-xl border border-white/10 
                         animate-fadeUp hover:-translate-y-2 transition"
              style={{ animationDelay: `${idx * 200}ms` }}
            >
              <img src={`/about${num}.jpg`} className="rounded-xl mb-4" />
              <h3 className="text-gold text-2xl font-serif">
                {["Craftsmanship", "Philosophy", "Vision"][idx]}
              </h3>
              <p className="text-white/70 mt-2">
                {[
                  "Hand-designed pieces with precision & luxury detailing.",
                  "A blend of heritage and modern design philosophy.",
                  "A world where every piece carries a story of beauty.",
                ][idx]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-12 border-t border-white/10 text-center">
        <h3 className="text-xl font-serif text-gold mb-4">Connect With Us</h3>

        <div className="flex justify-center gap-6 text-white/70 text-2xl">
          <a href="#" className="hover:text-gold transition">Instagram</a>
          <a href="#" className="hover:text-gold transition">Facebook</a>
          <a href="#" className="hover:text-gold transition">Twitter</a>
          <a href="#" className="hover:text-gold transition">Support</a>
        </div>

        <p className="mt-6 text-white/40 text-sm">
          © {new Date().getFullYear()} Brand of Brands — All Rights Reserved
        </p>
      </footer>

    </main>
  );
}
