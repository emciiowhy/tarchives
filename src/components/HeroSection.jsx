import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center py-32 px-6 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 overflow-hidden">
      {/* Floating gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-200/40 via-transparent to-transparent dark:from-yellow-600/20 blur-3xl"></div>

      {/* Animated headline */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight"
      >
        Discover Your Style, <br /> Define Your Glow ✨
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl"
      >
        Explore curated collections of premium beauty and lifestyle essentials.
      </motion.p>

      {/* CTA button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-8 px-6 py-3 bg-gradient-to-r from-gray-900 to-gray-700 text-white font-semibold rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2"
        onClick={() => window.scrollTo({ top: 600, behavior: "smooth" })}
      >
        <ShoppingBag className="w-5 h-5" />
        Shop Now
      </motion.button>
    </section>
  );
}
