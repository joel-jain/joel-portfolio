"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight, X } from "lucide-react";
import type { PortfolioItem } from "@/data/portfolio";

interface Props {
  item: PortfolioItem;
  isOpen: boolean;
  onClick: () => void;
}

export default function PortfolioItemComponent({ item, isOpen, onClick }: Props) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="border-t border-white/10 overflow-hidden">
      <div
        className="group relative w-full cursor-pointer h-32 md:h-40"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
      >
        {/* Hover Background: Emerald Green */}
        {!isOpen && (
          <motion.div
            className="absolute inset-0 bg-applause-blue z-0"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ originY: 1 }}
          />
        )}

        <div className={cn("absolute inset-0 z-0 transition-colors duration-300", isOpen ? "bg-white" : "bg-transparent")} />

        <div className="relative z-10 flex items-center justify-between px-6 md:px-10 h-full">
          {/* UPDATED: Title is now Sans, Bold, Tighter */}
          <h2 className={cn("text-4xl md:text-6xl font-sans font-bold tracking-tighter z-20 shrink-0 transition-colors duration-300", isOpen ? "text-black" : "text-white")}>
            {item.name}
          </h2>

          <div className="flex-1 flex items-center justify-end relative h-full overflow-hidden ml-10">
            {isOpen ? (
               <div className="flex items-center justify-center w-12 h-12 rounded-full border border-black/10 text-black hover:bg-black hover:text-white transition-colors">
                  <X size={24} />
               </div>
            ) : (
              <>
                <div className={cn("absolute right-0 transition-all duration-300 transform", isHovered ? "opacity-0 translate-y-[-10px]" : "opacity-100")}>
                  {/* UPDATED: Tagline uses Mono font (font-serif) */}
                  <p className="hidden md:block text-xs font-serif text-gray-400 uppercase tracking-widest text-right">
                    {item.tagline}
                  </p>
                </div>

                <div className={cn("absolute inset-0 flex items-center transition-opacity duration-300", isHovered ? "opacity-100" : "opacity-0")}>
                  <motion.div
                    className="flex whitespace-nowrap text-white/90 font-mono font-bold uppercase tracking-widest text-sm"
                    animate={{ x: isHovered ? [0, -1000] : 0 }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                  >
                    {[...Array(10)].map((_, i) => (
                      <span key={i} className="mx-6">{item.tagline}</span>
                    ))}
                  </motion.div>
                </div>

                <div className={cn("hidden md:flex ml-6 h-10 w-10 bg-white items-center justify-center rounded-lg shadow-lg transition-all duration-300 transform", isHovered ? "scale-100 opacity-100" : "scale-50 opacity-0")}>
                  <ArrowRight className="text-black w-5 h-5" />
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} 
            className="overflow-hidden bg-white"
          >
            <div className="px-6 md:px-10 pb-12 pt-4 border-t border-black/5">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                <div className="md:col-span-3 space-y-6">
                   <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Year</h4>
                      {/* UPDATED: Date uses Mono font */}
                      <p className="text-xl font-serif text-black">{item.founded}</p>
                   </div>
                   <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Info</h4>
                      <p className="text-sm text-gray-600 leading-relaxed font-sans">{item.description}</p>
                   </div>
                </div>

                <div className="md:col-span-9">
                   <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                      {[1, 2, 3].map((i) => (
                        <div 
                          key={i} 
                          className="min-w-[250px] h-[350px] rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-inner"
                          style={{ backgroundColor: item.color }}
                        >
                          Screen {i}
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}