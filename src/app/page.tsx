"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="h-screen w-full bg-[#0a0a0a] overflow-hidden flex relative">
      
      {/* --- LEFT SIDE: TEXT CONTENT --- */}
      <div className="w-full md:w-1/2 h-full flex flex-col justify-center px-8 md:px-16 z-20 relative">
        
        {/* Branding Top Left */}
        <div className="absolute top-8 left-8 md:left-16">
          <span className="font-sans font-bold text-xl tracking-tighter text-white">
            JOEL.
          </span>
        </div>

        {/* MASSIVE HELLO TEXT */}
        <div className="flex flex-col leading-none select-none">
          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-sans font-black text-[clamp(8rem,18vw,16rem)] text-white tracking-tighter drop-shadow-2xl"
          >
            HE
          </motion.h1>
          
          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="font-sans font-black text-[clamp(8rem,18vw,16rem)] text-white tracking-tighter flex items-baseline"
          >
            LLO<span className="text-emerald-500 text-[0.5em]">.</span>
          </motion.h1>
        </div>

        {/* (Deleted "Scroll Down" indicator here) */}
        
      </div>

      {/* --- RIGHT SIDE: IMAGE --- */}
      <div className="absolute right-0 top-0 w-full md:w-1/2 h-full z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative w-full h-full bg-gradient-to-br from-[#111] to-[#050505] flex items-end justify-center"
        >
            {/* UNCOMMENT THIS WHEN YOU HAVE THE IMAGE */}
            { <Image 
               src="/joel_nobg_hgrad.png" 
               alt="Joel"
               fill
               className="object-cover object-bottom md:object-contain"
               priority
            /> }


        </motion.div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none z-0" />
      
    </main>
  );
}