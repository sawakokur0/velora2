import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { X } from "lucide-react";

export default function MobileMenu({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/60 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Menu */}
          <motion.div
            className="fixed top-0 right-0 h-screen w-72 bg-slate-950 border-l border-slate-800 z-50 p-6"
            initial={{ x: 300 }}
            animate={{ x: 0 }}
            exit={{ x: 300 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-xl font-bold text-white">
                Menu
              </h2>

              <button
                onClick={onClose}
                className="text-slate-400 hover:text-white"
              >
                <X size={28} />
              </button>
            </div>

            <nav className="flex flex-col gap-6 text-lg">
              <Link
                to="/"
                onClick={onClose}
                className="text-slate-300 hover:text-white"
              >
                Home
              </Link>

              <Link
                to="/about"
                onClick={onClose}
                className="text-slate-300 hover:text-white"
              >
                About
              </Link>

              <Link
                to="/pricing"
                onClick={onClose}
                className="text-slate-300 hover:text-white"
              >
                Pricing
              </Link>

              <Link
                to="/transfer"
                onClick={onClose}
                className="text-slate-300 hover:text-white"
              >
                Transfer
              </Link>
            </nav>

            <div className="mt-10 flex flex-col gap-3">
              <Link to="/login" onClick={onClose}>
                <button className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 transition">
                  Login
                </button>
              </Link>

              <Link to="/signup" onClick={onClose}>
                <button className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition">
                  Get Started
                </button>
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}