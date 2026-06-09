import React from "react";
import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#222_0%,#000_60%)]"></div>

      <div className="relative w-full max-w-lg">

        <div className="bg-zinc-900/70 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8">

          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-white text-black rounded-2xl flex items-center justify-center font-bold text-xl mx-auto mb-4">
              S
            </div>

            <h1 className="text-3xl font-bold text-white">
              Create Account
            </h1>

            <p className="text-zinc-500 mt-2">
              Start creating viral AI shorts today
            </p>
          </div>

          <form className="space-y-5">

            <div>
              <label className="text-sm text-zinc-400">
                Full Name
              </label>

              <input
                type="text"
                placeholder="John Doe"
                className="w-full mt-2 bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="text-sm text-zinc-400">
                Email Address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                className="w-full mt-2 bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="text-sm text-zinc-400">
                Password
              </label>

              <input
                type="password"
                placeholder="Create Password"
                className="w-full mt-2 bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="text-sm text-zinc-400">
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full mt-2 bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white outline-none focus:border-white"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:bg-zinc-200 transition"
            >
              Create Account
            </button>

          </form>

          <p className="text-center text-zinc-500 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-white font-medium"
            >
              Sign In
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Register;