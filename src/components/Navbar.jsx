import React from "react";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <header className="fixed w-full z-50 bg-white dark:bg-gray-800 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-6">
        <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
          MyStartup
        </div>
        <nav className="space-x-4">
          <a href="#features" className="hover:text-indigo-500">
            Features
          </a>
          <a href="#pricing" className="hover:text-indigo-500">
            Pricing
          </a>
          <a href="#contact" className="hover:text-indigo-500">
            Contact
          </a>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-4 px-2 py-1 border rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {darkMode ? "Light" : "Dark"}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
