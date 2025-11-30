// pages/signup.js
"use client";

import { useState } from "react";
import { useRouter } from "next/router";

export default function SignUp() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSignUp(e) {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("brand_users") || "[]");

    const exists = users.find((u) => u.email === email);
    if (exists) {
      setError("An account with this email already exists.");
      return;
    }

    const newUser = { name, email, password, role: "user" };
    users.push(newUser);

    localStorage.setItem("brand_users", JSON.stringify(users));
    localStorage.setItem("brand_user", JSON.stringify(newUser));

    router.push("/");
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-[#160007] to-black flex items-center justify-center px-6">
      <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-10 rounded-xl max-w-md w-full shadow-xl animate-fadeInSlow">
        
        <h1 className="text-4xl font-serif text-center text-gold mb-8">Create Account</h1>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <form onSubmit={handleSignUp} className="space-y-6">
          
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 bg-black/40 border border-white/20 text-white rounded-lg"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 bg-black/40 border border-white/20 text-white rounded-lg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 bg-black/40 border border-white/20 text-white rounded-lg"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-gold text-black p-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-white/60 mt-6">
          Already have an account?{" "}
          <a href="/signin" className="text-gold hover:underline">
            Sign In
          </a>
        </p>
      </div>
    </main>
  );
}
