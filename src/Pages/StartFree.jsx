import React from "react";
import { Link } from "react-router-dom";

function StartFree() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-20">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#222_0%,#000_60%)]"></div>

      <div className="relative max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <span className="px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900 text-sm text-zinc-300">
            Free Trial • No Credit Card Required
          </span>

          <h1 className="text-5xl lg:text-6xl font-bold mt-8 leading-tight">
            Create Viral Shorts
            <br />
            With AI
          </h1>

          <p className="text-zinc-500 text-lg mt-6">
            Transform YouTube videos into Shorts, Reels and TikToks in
            seconds. Generate captions, hooks, hashtags and thumbnails
            automatically.
          </p>

          <div className="mt-10 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-green-500">✓</span>
              <span>10 Free AI Shorts</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-green-500">✓</span>
              <span>Auto Captions & Subtitles</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-green-500">✓</span>
              <span>Background Noise Removal</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-green-500">✓</span>
              <span>AI Thumbnail Generator</span>
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="bg-zinc-900/70 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8">

          <h2 className="text-3xl font-bold mb-2">
            Start Free Today
          </h2>

          <p className="text-zinc-500 mb-8">
            Join thousands of creators growing with AI.
          </p>

          <form className="space-y-5">

            <div>
              <label className="text-sm text-zinc-400">
                Full Name
              </label>

              <input
                type="text"
                placeholder="John Doe"
                className="w-full mt-2 bg-black border border-zinc-800 rounded-xl px-4 py-3 outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="text-sm text-zinc-400">
                Email Address
              </label>

              <input
                type="email"
                placeholder="john@example.com"
                className="w-full mt-2 bg-black border border-zinc-800 rounded-xl px-4 py-3 outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="text-sm text-zinc-400">
                Password
              </label>

              <input
                type="password"
                placeholder="Create Password"
                className="w-full mt-2 bg-black border border-zinc-800 rounded-xl px-4 py-3 outline-none focus:border-white"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:bg-zinc-200 transition"
            >
              Start Free
            </button>

          </form>

          <p className="text-center text-zinc-500 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-white hover:underline"
            >
              Sign In
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
}

export default StartFree;