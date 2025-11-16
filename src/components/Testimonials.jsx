import React from "react";
import { testimonials } from "../data/testimonials";
import { motion } from "framer-motion";

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-100 dark:bg-gray-700">
      <h2 className="text-4xl font-bold text-center mb-12">Testimonials</h2>
      <div className="max-w-4xl mx-auto space-y-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            className="p-6 bg-white dark:bg-gray-800 rounded shadow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            <p className="mb-2">"{t.quote}"</p>
            <p className="font-bold">- {t.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
