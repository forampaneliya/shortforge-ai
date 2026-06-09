import React from "react";
import Header from "../Layout/Header";
import Footer from "../Layout/Footer";

export default function Home() {
  return (
    <>
    <Header/>
    <div className="bg-black text-white min-h-screen">
      {/* Hero */}
     <section className="pt-40 pb-20 text-center max-w-7xl mx-auto px-6">

  <span className="text-sm tracking-[4px] text-zinc-400 uppercase">
    AI Video Automation Platform
  </span>

  <h1 className="text-6xl md:text-8xl font-bold mt-8 leading-none">
    1 Video,
    <br />
    10 Viral Shorts.
  </h1>

  <p className="text-zinc-500 text-xl mt-8 max-w-3xl mx-auto">
    Turn YouTube videos into Shorts,
    Reels and TikToks automatically.
  </p>

  <div className="max-w-3xl mx-auto mt-12 bg-zinc-900 rounded-full p-2 flex flex-col md:flex-row gap-2">

    <input
      type="text"
      placeholder="Paste YouTube URL..."
      className="flex-1 bg-transparent px-6 outline-none"
    />

    <button className="bg-white text-black px-8 py-4 rounded-full font-semibold">
      Generate Shorts
    </button>

  </div>

</section>
{/* Generated Shorts */}
<section className="py-24 px-6">
  <div className="max-w-7xl mx-auto">

    <div className="text-center mb-16">
      <h2 className="text-5xl font-bold">
        AI Generated Viral Shorts
      </h2>
      <p className="text-zinc-500 mt-4">
        Our AI finds the most engaging moments automatically.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">

      {[1,2,3].map((item) => (
        <div
          key={item}
          className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-white transition"
        >
          <img
            src={`https://picsum.photos/400/700?random=${item}`}
            alt=""
            className="w-full h-[500px] object-cover"
          />

          <div className="p-5">
            <h3 className="font-semibold text-lg">
              Viral Gaming Clip #{item}
            </h3>

            <p className="text-zinc-500 text-sm mt-2">
              Generated automatically from a long video.
            </p>
          </div>
        </div>
      ))}

    </div>
  </div>
</section>
{/* AI Tools */}
<section className="py-24 px-6 bg-zinc-950">
  <div className="max-w-7xl mx-auto">

    <h2 className="text-center text-5xl font-bold mb-16">
      Everything Powered By AI
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

      {[
        "AI Shorts Generator",
        "Background Remover",
        "Noise Cancellation",
        "Auto Captions",
      ].map((tool) => (
        <div
          key={tool}
          className="bg-black border border-zinc-800 rounded-3xl p-8 hover:border-white transition"
        >
          <h3 className="text-xl font-semibold mb-3">
            {tool}
          </h3>

          <p className="text-zinc-500">
            Generate professional content in seconds using AI.
          </p>
        </div>
      ))}
    </div>

  </div>
</section>
{/* Advanced Features */}
<section className="py-24 px-6 bg-zinc-950">
  <div className="max-w-7xl mx-auto">

    <div className="grid lg:grid-cols-2 gap-16 items-center">

      <div>
        <h2 className="text-5xl font-bold mb-8">
          More Than Just Shorts
        </h2>

        <div className="space-y-5">

          <div className="flex gap-3">
            <span>✓</span>
            <span>AI Hook Generator</span>
          </div>

          <div className="flex gap-3">
            <span>✓</span>
            <span>AI Thumbnail Generator</span>
          </div>

          <div className="flex gap-3">
            <span>✓</span>
            <span>AI Hashtag Generator</span>
          </div>

          <div className="flex gap-3">
            <span>✓</span>
            <span>AI Title Generator</span>
          </div>

          <div className="flex gap-3">
            <span>✓</span>
            <span>Multi-Language Captions</span>
          </div>

          <div className="flex gap-3">
            <span>✓</span>
            <span>Auto Social Publishing</span>
          </div>

        </div>
      </div>

      <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8">
        <img
          src="https://picsum.photos/800/600"
          alt=""
          className="rounded-2xl"
        />
      </div>

    </div>

  </div>
</section>
<section className="py-16 border-y border-zinc-900">
  <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

    <div>
      <h3 className="text-4xl font-bold">2M+</h3>
      <p className="text-zinc-500">Shorts Generated</p>
    </div>

    <div>
      <h3 className="text-4xl font-bold">50K+</h3>
      <p className="text-zinc-500">Creators</p>
    </div>

    <div>
      <h3 className="text-4xl font-bold">100M+</h3>
      <p className="text-zinc-500">Views Generated</p>
    </div>

    <div>
      <h3 className="text-4xl font-bold">99.9%</h3>
      <p className="text-zinc-500">Uptime</p>
    </div>

  </div>
</section>
    </div>
    <Footer/>
    </>
  );
}