import React from "react";

const plans = [
  {
    name: "Basic",
    price: "$10/mo",
    features: ["1 Landing Page", "Basic Support"],
  },
  {
    name: "Pro",
    price: "$30/mo",
    features: ["5 Landing Pages", "Priority Support"],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "$100/mo",
    features: ["Unlimited Pages", "24/7 Support"],
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-white dark:bg-gray-800">
      <h2 className="text-4xl font-bold text-center mb-12">Pricing</h2>
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`p-6 rounded-lg shadow hover:scale-105 transition transform ${
              plan.highlight
                ? "border-2 border-indigo-600"
                : "bg-gray-50 dark:bg-gray-700"
            }`}
          >
            <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
            <p className="text-3xl font-bold mb-4">{plan.price}</p>
            <ul className="mb-6 space-y-2">
              {plan.features.map((f, idx) => (
                <li key={idx}>{f}</li>
              ))}
            </ul>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition">
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
