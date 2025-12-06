"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-[60vh] flex flex-col items-center justify-center text-center px-4">
      {/* Top Label - Now Monospaced (font-serif maps to mono in our css) */}
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="font-serif text-xs md:text-sm tracking-[0.2em] text-emerald-500 mb-6 uppercase"
      >
    
        Designer | Developer
      </motion.span>

      {/* Main Title - Now Bold Sans-Serif */}
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="font-sans font-extrabold text-7xl md:text-9xl text-white mb-6 tracking-tighter"
      >
        JOEL
      </motion.h1>

      {/* Subtitle */}
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-gray-400 text-lg md:text-xl max-w-lg font-light"
      >
        Building digital experiences with code and creativity.
      </motion.p>
    </section>
  );
}