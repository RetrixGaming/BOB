// components/MegaMenu.js
"use client";

import CATEGORIES from "./categories";

export default function MegaMenu({ type = "" }) {
  // find the matching top-level category (case-insensitive)
  const cat = CATEGORIES.find(
    (c) => String(c.title).toLowerCase() === String(type).toLowerCase()
  );

  // if we have a category, collect all children strings (flatten)
  const items = cat
    ? cat.items.flatMap((it) => (Array.isArray(it.children) ? it.children : []))
    : [];

  // fallback small-cap menu if empty
  const fallback = items.length === 0 && [
    "New Arrivals",
    "Featured",
    "Best Sellers",
  ];

  const renderList = items.length ? items : fallback;

  return (
    <div
      className="
        w-full
        bg-black/70 backdrop-blur-xl
        border-t border-white/10
        shadow-2xl
        animate-megaFade
        pt-6 pb-10
      "
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-gold text-2xl font-serif mb-4 animate-megaSlide">
          {type}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {renderList.map((item, index) => (
            <a
              key={index}
              href={`/catalog?cat=${encodeURIComponent(item)}`}
              className="
                block py-2 text-white/80 font-light 
                hover:text-gold transition 
                animate-subFadeUp
              "
              style={{ animationDelay: `${index * 60}ms` }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
