import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { useState } from "react";

import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-20 flex items-center justify-between">

            <Link
              to="/"
              className="text-3xl font-extrabold bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent"
            >
              Velora
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 text-slate-300">
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>

              <Link to="/about" className="hover:text-white transition">
                About
              </Link>

              <Link to="/pricing" className="hover:text-white transition">
                Pricing
              </Link>

              <Link to="/transfer" className="hover:text-white transition">
                Transfer
              </Link>
            </nav>

            {/* Desktop Buttons */}
            <div className="hidden md:flex gap-3">
              <Link to="/login">
                <button className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 transition">
                  Login
                </button>
              </Link>

              <Link to="/signup">
                <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition">
                  Get Started
                </button>
              </Link>
            </div>

            {/* Mobile Burger */}
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden text-white"
            >
              <Menu size={30} />
            </button>

          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}