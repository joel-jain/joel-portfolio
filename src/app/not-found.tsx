"use client";

import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <main className="h-screen w-full bg-[#0a0a0a] flex flex-col items-center justify-center relative overflow-hidden selection:bg-emerald-500 selection:text-white">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* --- CONTENT --- */}
      <div className="z-10 text-center flex flex-col items-center justify-center">
        
        {/* 1. Ghost White 404 Text */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-0"
        >
          {/* Base Layer */}
          <h1 className="font-sans font-black text-[12rem] md:text-[20rem] leading-none text-white/5 select-none">
            404
          </h1>
          
          {/* White Glow Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
             <h1 className="font-sans font-black text-[12rem] md:text-[20rem] leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10 mix-blend-overlay">
              404
            </h1>
          </div>
        </motion.div>

        {/* 2. HOLLOW "ERROR" TEXT (Outline Only) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="relative z-10 mt-[-4rem] md:mt-[-7rem]"
        >
          {/* Updates:
              - text-transparent: Removes the fill.
              - style={{ WebkitTextStroke: ... }}: Adds the emerald outline.
          */}
          <h2 
            className="font-sans font-black text-[5rem] md:text-[12rem] leading-none text-transparent select-none tracking-tighter"
            style={{ WebkitTextStroke: "2px #10b981" }}
          >
            E R R O R
          </h2>
        </motion.div>
        
      </div>

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-10" 
           style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)', backgroundSize: '100px 100px' }} 
      />
    </main>
  );
}