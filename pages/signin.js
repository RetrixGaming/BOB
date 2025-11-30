// pages/signin.js
"use client";

import { useState } from "react";
import { useRouter } from "next/router";

export default function SignIn() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSignIn(e) {
    e.preventDefault();

    // OWNER LOGIN (ADMIN)
   if (email === "owner@gmail.com" && password === "owner@321") {
  localStorage.setItem(
    "brand_user",
    JSON.stringify({ email, role: "admin" })
  );
  localStorage.setItem("is_admin", "true");
  router.push("/admin");
  setTimeout(() => window.location.reload(), 50);
  return;
  }
 

    // NORMAL USER LOGIN
    const users = JSON.parse(localStorage.getItem("brand_users") || "[]");
    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      setError("Invalid email or password");
      return;
    }

    localStorage.setItem("brand_user", JSON.stringify(found));
    localStorage.removeItem("is_admin");  // NORMAL USERS NOT ADMIN
    router.push("/");
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-[#140006] to-black flex items-center justify-center px-6">
      <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-10 rounded-xl max-w-md w-full shadow-xl animate-fadeInSlow">
        
        <h1 className="text-4xl font-serif text-gold text-center mb-8">Sign In</h1>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <form onSubmit={handleSignIn} className="space-y-6">
          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 bg-black/40 text-white border border-white/20 rounded-lg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 bg-black/40 text-white border border-white/20 rounded-lg"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-gold text-black p-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-white/60 mt-6">
          Don't have an account?{" "}
          <a href="/signup" className="text-gold hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </main>
  );
}
