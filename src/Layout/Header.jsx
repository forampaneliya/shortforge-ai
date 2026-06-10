import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-xl border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-bold">
            S
          </div>

          <h1 className="font-bold text-xl sm:text-2xl text-white">
            ShortForge AI
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-zinc-300">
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

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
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

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="bg-black/95 backdrop-blur-xl border-t border-zinc-800 px-6 py-6 flex flex-col gap-5">
          <Link
            to="/features"
            className="text-zinc-300 hover:text-white"
            onClick={() => setIsOpen(false)}
          >
            Features
          </Link>

          <a
            href="#tools"
            className="text-zinc-300 hover:text-white"
            onClick={() => setIsOpen(false)}
          >
            Tools
          </a>

          <Link
            to="/pricing"
            className="text-zinc-300 hover:text-white"
            onClick={() => setIsOpen(false)}
          >
            Pricing
          </Link>

          <a
            href="#api"
            className="text-zinc-300 hover:text-white"
            onClick={() => setIsOpen(false)}
          >
            API
          </a>

          <a
            href="#blog"
            className="text-zinc-300 hover:text-white"
            onClick={() => setIsOpen(false)}
          >
            Blog
          </a>

          <hr className="border-zinc-800" />

          <Link
            to="/login"
            className="text-center border border-zinc-700 text-white py-3 rounded-xl"
            onClick={() => setIsOpen(false)}
          >
            Sign In
          </Link>

          <Link
            to="/start-free"
            className="bg-white text-black py-3 rounded-xl font-semibold text-center"
            onClick={() => setIsOpen(false)}
          >
            Start Free
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;