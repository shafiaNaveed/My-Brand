import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-gradient-to-br from-black via-gray-900 to-black backdrop-blur-lg shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide text-white hover:text-cyan-400 transition"
        >
          MyBrand
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-white font-medium">

          <li>
            <Link to="/" className="hover:text-cyan-400 transition">
              Home
            </Link>
          </li>

          <li>
            <Link to="/about" className="hover:text-cyan-400 transition">
              About
            </Link>
          </li>

          <li>
            <Link to="/services" className="hover:text-cyan-400 transition">
              Services
            </Link>
          </li>

          <li>
            <Link to="/contact" className="hover:text-cyan-400 transition">
              Contact
            </Link>
          </li>

          <button className="bg-cyan-400 text-black px-4 py-1 rounded-full hover:bg-cyan-300 transition transform hover:scale-105">
            Login
          </button>
        </ul>

        {/* Mobile Icon */}
        <div
          className="md:hidden text-white cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center bg-black/15 text-white space-y-6 py-6">

          <li className="hover:text-cyan-400">
            <Link to="/" onClick={() => setOpen(false)}>
              Home
            </Link>
          </li>

          <li className="hover:text-cyan-400">
            <Link to="/about" onClick={() => setOpen(false)}>
              About
            </Link>
          </li>

          <li className="hover:text-cyan-400">
            <Link to="/services" onClick={() => setOpen(false)}>
              Services
            </Link>
          </li>

          <li className="hover:text-cyan-400">
            <Link to="/contact" onClick={() => setOpen(false)}>
              Contact
            </Link>
          </li>

          <button className="bg-cyan-400 text-black px-6 py-2 rounded-full">
            Login
          </button>

        </ul>
      </div>
    </nav>
  );
}  