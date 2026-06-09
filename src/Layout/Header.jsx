import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-xl border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-bold">
            S
          </div>

          <h1 className="font-bold text-2xl text-white">
            ShortForge AI
          </h1>
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-10 text-zinc-300">
          <Link to="/features" className="hover:text-white transition">
            Features
          </Link>

          <a href="#tools" className="hover:text-white transition">
            Tools
          </a>

          <Link to="/pricing" className="hover:text-white transition">
            Pricing
          </Link>

          <a href="#api" className="hover:text-white transition">
            API
          </a>

          <a href="#blog" className="hover:text-white transition">
            Blog
          </a>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="text-zinc-300 hover:text-white transition"
          >
            Sign In
          </Link>

          <Link
            to="/start-free"
            className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-zinc-200 transition"
          >
            Start Free
          </Link>

        </div>

      </div>
    </header>
  );
}

export default Header;