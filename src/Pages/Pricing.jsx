import React from "react";
import Header from "../Layout/Header";
import Footer from "../Layout/Footer";

function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      description: "Perfect for beginners and creators.",
      features: [
        "10 AI Shorts / Month",
        "Auto Captions",
        "720p Export",
        "Basic Templates",
        "Email Support",
      ],
      button: "Get Started",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$19",
      description: "Best for content creators and influencers.",
      features: [
        "Unlimited AI Shorts",
        "AI Hook Generator",
        "AI Thumbnail Generator",
        "1080p Export",
        "Priority Support",
      ],
      button: "Start Pro",
      highlighted: true,
    },
    {
      name: "Agency",
      price: "$49",
      description: "For teams and agencies.",
      features: [
        "Everything in Pro",
        "Multiple Workspaces",
        "Team Collaboration",
        "Custom Branding",
        "API Access",
      ],
      button: "Contact Sales",
      highlighted: false,
    },
  ];

  return (
    <>
      <Header />

      <div className="min-h-screen bg-black text-white pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-20">
            <span className="text-zinc-400 uppercase tracking-[4px] text-sm">
              Pricing Plans
            </span>

            <h1 className="text-5xl md:text-7xl font-bold mt-6">
              Simple Pricing
            </h1>

            <p className="text-zinc-500 text-lg mt-6 max-w-2xl mx-auto">
              Choose the perfect plan for your content creation journey.
              Upgrade anytime as your audience grows.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-3xl border p-8 transition duration-300 hover:-translate-y-2 ${
                  plan.highlighted
                    ? "bg-white text-black border-white scale-105"
                    : "bg-zinc-900 border-zinc-800"
                }`}
              >
                {plan.highlighted && (
                  <div className="mb-5">
                    <span className="bg-black text-white px-4 py-1 rounded-full text-sm">
                      Most Popular
                    </span>
                  </div>
                )}

                <h3 className="text-3xl font-bold">{plan.name}</h3>

                <p
                  className={`mt-3 ${
                    plan.highlighted
                      ? "text-zinc-700"
                      : "text-zinc-500"
                  }`}
                >
                  {plan.description}
                </p>

                <div className="mt-8 mb-8">
                  <span className="text-5xl font-bold">
                    {plan.price}
                  </span>

                  {plan.price !== "Free" && (
                    <span className="text-lg">/month</span>
                  )}
                </div>

                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3"
                    >
                      <span>✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-xl font-semibold transition ${
                    plan.highlighted
                      ? "bg-black text-white hover:bg-zinc-800"
                      : "bg-white text-black hover:bg-zinc-200"
                  }`}
                >
                  {plan.button}
                </button>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div className="mt-28">
            <h2 className="text-4xl font-bold text-center mb-12">
              Frequently Asked Questions
            </h2>

            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <h3 className="font-semibold text-xl mb-2">
                  Can I cancel anytime?
                </h3>

                <p className="text-zinc-500">
                  Yes, you can upgrade, downgrade or cancel your
                  subscription at any time.
                </p>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <h3 className="font-semibold text-xl mb-2">
                  Do you offer a free trial?
                </h3>

                <p className="text-zinc-500">
                  Yes, the Starter plan is completely free to get
                  started.
                </p>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <h3 className="font-semibold text-xl mb-2">
                  Can I use generated shorts commercially?
                </h3>

                <p className="text-zinc-500">
                  Yes, all paid plans include commercial usage
                  rights.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Pricing;