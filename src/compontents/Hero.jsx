import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-cyan-400 font-semibold tracking-wider">
              GLOBAL PAYMENTS PLATFORM
            </span>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mt-5 mb-6">
              Global Payments
              <br />
              Without The
              <br />
              Complexity
            </h1>

            <p className="text-slate-400 text-lg max-w-xl mb-8">
              Move money internationally with transparent pricing,
              instant tracking and enterprise-grade security.
            </p>

            <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-8 py-4 rounded-2xl transition">
              Start Transfer
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8"
          >
            <h3 className="text-xl font-semibold mb-6">
              Live Transfer
            </h3>

            <div className="space-y-5">

              <div className="bg-slate-800 rounded-2xl p-5">
                <p className="text-slate-400 mb-2">
                  USD → EUR
                </p>

                <h2 className="text-3xl font-bold">
                  €921.30
                </h2>
              </div>

              <div className="bg-slate-800 rounded-2xl p-5">
                <p className="text-slate-400 mb-2">
                  Exchange Rate
                </p>

                <h2 className="text-2xl font-bold">
                  1 USD = 0.92 EUR
                </h2>
              </div>

              <div className="bg-slate-800 rounded-2xl p-5">
                <p className="text-slate-400 mb-2">
                  Status
                </p>

                <h2 className="text-green-400 text-2xl font-bold">
                  Delivered
                </h2>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}