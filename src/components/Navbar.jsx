import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 p-4 shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-extrabold text-yellow-400">
          MyApp
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          <Link
            to="/"
            className="text-yellow-400 font-semibold hover:text-yellow-300 transition-colors duration-300"
          >
            Calculator
          </Link>
          <Link
            to="/calendar"
            className="text-yellow-400 font-semibold hover:text-yellow-300 transition-colors duration-300"
          >
            Calendar
          </Link>
          <Link
            to="/Todo"
            className="text-yellow-400 font-semibold hover:text-yellow-300 transition-colors duration-300"
          >
            Todo
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-yellow-400 focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu with slide animation */}
      <div
        className={`md:hidden overflow-hidden transition-max-h duration-500 ease-in-out ${
          isOpen ? "max-h-60" : "max-h-0"
        }`}
      >
        <div className="flex flex-col space-y-2 mt-2 text-center">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="text-yellow-400 font-semibold hover:text-yellow-300 transition-colors duration-300"
          >
            Calculator
          </Link>
          <Link
            to="/calendar"
            onClick={() => setIsOpen(false)}
            className="text-yellow-400 font-semibold hover:text-yellow-300 transition-colors duration-300"
          >
            Calendar
          </Link>
          <Link
            to="/Todo"
            onClick={() => setIsOpen(false)}
            className="text-yellow-400 font-semibold hover:text-yellow-300 transition-colors duration-300"
          >
            Todo
          </Link>
        </div>
      </div>
    </nav>
  );
}
