import React from "react";

const features = [
  {
    title: "Fast Setup",
    desc: "Launch your site in minutes with ready templates.",
  },
  {
    title: "Responsive Design",
    desc: "Looks great on any device, mobile or desktop.",
  },
  {
    title: "Analytics Ready",
    desc: "Track user behavior and optimize easily.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div
            key={i}
            className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow hover:scale-105 transition transform"
          >
            <h3 className="text-2xl font-bold mb-2">{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
