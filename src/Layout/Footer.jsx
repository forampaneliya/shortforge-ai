import React from "react";
import {
  FaYoutube,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 py-20">
        
        {/* Top Section */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-bold">
                S
              </div>

              <h2 className="text-2xl font-bold text-white">
                ShortForge AI
              </h2>
            </div>

            <p className="text-zinc-500 leading-relaxed">
              Transform long-form videos into viral Shorts, Reels and TikToks
              using advanced AI automation.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-zinc-900 hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center"
              >
                <FaYoutube size={18} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-zinc-900 hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-zinc-900 hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center"
              >
                <FaXTwitter size={18} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-zinc-900 hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center"
              >
                <FaLinkedin size={18} />
              </a>

            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Product
            </h3>

            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-zinc-500 hover:text-white transition"
                >
                  AI Shorts Generator
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-zinc-500 hover:text-white transition"
                >
                  Background Remover
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-zinc-500 hover:text-white transition"
                >
                  Noise Cancellation
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-zinc-500 hover:text-white transition"
                >
                  Auto Captions
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Resources
            </h3>

            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-zinc-500 hover:text-white transition"
                >
                  Blog
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-zinc-500 hover:text-white transition"
                >
                  Documentation
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-zinc-500 hover:text-white transition"
                >
                  API
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-zinc-500 hover:text-white transition"
                >
                  Help Center
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Stay Updated
            </h3>

            <p className="text-zinc-500 mb-5">
              Get product updates and AI content creation tips.
            </p>

            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white outline-none focus:border-white"
              />

              <button className="bg-white text-black py-3 rounded-xl font-semibold hover:bg-zinc-200 transition">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zinc-900 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-zinc-600 text-sm">
              © 2026 ShortForge AI. All rights reserved.
            </p>

            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-zinc-600 hover:text-white transition"
              >
                Privacy Policy
              </a>

              <a
                href="#"
                className="text-zinc-600 hover:text-white transition"
              >
                Terms of Service
              </a>

              <a
                href="#"
                className="text-zinc-600 hover:text-white transition"
              >
                Cookies
              </a>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;