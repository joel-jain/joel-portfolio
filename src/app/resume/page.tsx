"use client";

import { motion } from "framer-motion";
import { Download, ExternalLink } from "lucide-react";
import Footer from "@/components/Footer";

const FadeIn = ({ children, delay = 0, className }: { children: React.ReactNode, delay?: number, className?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function ResumePage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-slate-200 selection:bg-emerald-500 selection:text-white">
      
      {/* --- HERO SECTION --- */}
      <section className="h-screen flex flex-col items-center justify-center px-6 relative">
        <div className="max-w-3xl text-center z-10">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="font-sans font-extrabold text-7xl md:text-9xl text-white mb-6 tracking-tighter"
      >
        MY RESUME
      </motion.h1>
          
          <FadeIn delay={0.2}>
            <p className="font-serif text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto mb-12">
              Here&apos;s a detailed overview of my skills, experience, and background.
            </p>
          </FadeIn>

          {/* Action Buttons */}
          <FadeIn delay={0.4} className="flex gap-4 justify-center flex-wrap">
            <a
              href="/Joel_s_Resume_1_.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              <ExternalLink size={20} />
              View Resume
            </a>
            
            <a
              href="/Joel_s_Resume_1_.pdf"
              download="Joel_Resume.pdf"
              className="inline-flex items-center gap-2 px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              <Download size={20} />
              Download
            </a>
          </FadeIn>
        </div>
      </section>

      {/* --- PDF VIEWER SECTION --- */}
      <section className="py-20 px-6 md:px-16">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Full Document</h2>
            <p className="text-gray-400">View the PDF embedded below or use the buttons above to download.</p>
          </FadeIn>

          <FadeIn delay={0.2} className="bg-slate-900 rounded-lg overflow-hidden shadow-2xl">
            <iframe
              src="/Joel_s_Resume_1_.pdf"
              className="w-full h-[800px] md:h-[1000px]"
              title="Joel's Resume"
            />
          </FadeIn>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <Footer />
    </main>
  );
}
