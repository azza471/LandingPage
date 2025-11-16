import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-4xl font-bold text-center mb-12">Contact</h2>
      <form className="max-w-3xl mx-auto space-y-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-4 rounded border border-gray-300 dark:border-gray-600 focus:border-indigo-500 outline-none"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-4 rounded border border-gray-300 dark:border-gray-600 focus:border-indigo-500 outline-none"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-4 rounded border border-gray-300 dark:border-gray-600 focus:border-indigo-500 outline-none"
        ></textarea>
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-3 rounded hover:bg-indigo-700 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
