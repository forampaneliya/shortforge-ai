import React from "react";
import {
  Sparkles,
  Video,
  Mic,
  Image,
  Languages,
  Share2,
  Wand2,
  PlayCircle,
} from "lucide-react";
import Header from "../Layout/Header";
import Footer from "../Layout/Footer";

function Features() {
  const features = [
    {
      icon: <Video size={32} />,
      title: "AI Shorts Generator",
      desc: "Convert long YouTube videos into engaging viral shorts automatically.",
    },
    {
      icon: <Mic size={32} />,
      title: "Noise Cancellation",
      desc: "Remove unwanted background noise and improve voice clarity.",
    },
    {
      icon: <Image size={32} />,
      title: "Background Remover",
      desc: "Remove image backgrounds instantly using AI technology.",
    },
    {
      icon: <Languages size={32} />,
      title: "Multi-Language Captions",
      desc: "Generate captions in multiple languages automatically.",
    },
    {
      icon: <Wand2 size={32} />,
      title: "AI Hook Generator",
      desc: "Create attention-grabbing hooks that increase retention.",
    },
    {
      icon: <Sparkles size={32} />,
      title: "Thumbnail Generator",
      desc: "Generate professional thumbnails optimized for clicks.",
    },
    {
      icon: <PlayCircle size={32} />,
      title: "Auto Highlight Detection",
      desc: "AI finds the most engaging moments from your videos.",
    },
    {
      icon: <Share2 size={32} />,
      title: "Social Media Publishing",
      desc: "Publish directly to YouTube Shorts, TikTok and Instagram.",
    },
  ];

  return (
    <>
    <Header/>
    <div className="min-h-screen bg-black text-white">

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <span className="text-sm tracking-[4px] text-zinc-400 uppercase">
            Features
          </span>

          <h1 className="text-5xl md:text-7xl font-bold mt-6">
            Powerful AI Tools
          </h1>

          <p className="text-zinc-500 text-xl mt-6 max-w-3xl mx-auto">
            Everything you need to create viral content faster,
            smarter and more efficiently.
          </p>

        </div>
      </section>

      {/* Features Grid */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-white transition duration-300 hover:-translate-y-2"
              >
                <div className="mb-5 text-white">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  {feature.title}
                </h3>

                <p className="text-zinc-500">
                  {feature.desc}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-zinc-950 px-6">
        <div className="max-w-6xl mx-auto">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div>
              <h2 className="text-5xl font-bold mb-8">
                Why Creators Choose ShortForge
              </h2>

              <div className="space-y-5">

                <div className="flex gap-4">
                  <span>✓</span>
                  <span>Save hours of manual editing</span>
                </div>

                <div className="flex gap-4">
                  <span>✓</span>
                  <span>Increase engagement with AI hooks</span>
                </div>

                <div className="flex gap-4">
                  <span>✓</span>
                  <span>Generate captions automatically</span>
                </div>

                <div className="flex gap-4">
                  <span>✓</span>
                  <span>Publish across multiple platforms</span>
                </div>

                <div className="flex gap-4">
                  <span>✓</span>
                  <span>Improve audio quality instantly</span>
                </div>

              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
              <img
                src="https://picsum.photos/800/600"
                alt="Features"
                className="rounded-2xl w-full"
              />
            </div>

          </div>

        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">

          <div className="grid md:grid-cols-4 gap-8 text-center">

            <div>
              <h3 className="text-5xl font-bold">2M+</h3>
              <p className="text-zinc-500 mt-2">
                Shorts Generated
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold">50K+</h3>
              <p className="text-zinc-500 mt-2">
                Active Creators
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold">100M+</h3>
              <p className="text-zinc-500 mt-2">
                Views Generated
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold">99.9%</h3>
              <p className="text-zinc-500 mt-2">
                Uptime
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
    <Footer/>
    
    </>
  );
}

export default Features;