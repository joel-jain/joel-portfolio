"use client";

import { motion, useScroll } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Code, BookOpen, Layers, Target } from "lucide-react";
import Footer from "@/components/Footer"; 

// Animation Helper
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

export default function AboutPage() {
  const containerRef = useRef(null);
  // We track scroll for the container, though we aren't using the value explicitly for parallax in this version
  useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <main ref={containerRef} className="bg-applause-dark min-h-screen text-slate-200 selection:bg-emerald-500 selection:text-white">
      
      {/* --- HERO SECTION --- */}
      <section className="h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">        
        <div className="max-w-3xl text-center z-10">
          <FadeIn>
            <h1 className="font-sans font-bold text-4xl md:text-6xl tracking-tighter mb-8 text-white">
              I did not start with clarity. <br />
              <span className="text-gray-500">I started with questions.</span>
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <p className="font-serif text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
              My journey into Computer Science wasn&apos;t a straight line. It has been a quiet process of breaking things down, sitting with confusion, and slowly rebuilding my understanding—one concept at a time.
            </p>
          </FadeIn>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 flex flex-col items-center gap-4 opacity-50"
        >
          <span className="text-[10px] font-serif uppercase tracking-widest text-gray-500">The Journey</span>
          <div className="h-12 w-px bg-linear-to-b from-gray-500 to-transparent" />
        </motion.div>
      </section>


      {/* --- TIMELINE SECTION --- */}
      <section className="py-32 px-6 md:px-20 max-w-5xl mx-auto">
        <FadeIn className="mb-16">
          <h2 className="font-serif text-sm text-emerald-500 tracking-widest uppercase mb-4">01 / The Early Phase</h2>
          <h3 className="font-sans font-bold text-3xl md:text-4xl text-white">Embracing the Struggle</h3>
        </FadeIn>

        <div className="relative border-l border-white/10 ml-3 md:ml-6 space-y-20">
          
          {/* Milestone 1 */}
          <div className="relative pl-12 md:pl-16">
            <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-emerald-900 border border-emerald-500" />
            <FadeIn>
              <div className="flex flex-col gap-2">
                <span className="font-serif text-xs text-gray-500">The Beginning</span>
                <h4 className="font-sans text-xl font-bold text-white">The Fog of Confusion</h4>
                <p className="font-serif text-gray-400 leading-relaxed mt-2 max-w-xl">
                  Like many, I entered engineering with excitement that quickly turned into intimidation. The concepts didn&apos;t click immediately. I faced backlogs and moments of genuine self-doubt. I realized that talent wasn&apos;t going to save me—I needed a system.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Milestone 2 */}
          <div className="relative pl-12 md:pl-16">
            <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-emerald-900 border border-emerald-500" />
            <FadeIn>
              <div className="flex flex-col gap-2">
                <span className="font-serif text-xs text-gray-500">The Pivot</span>
                <h4 className="font-sans text-xl font-bold text-white">Discipline Over Motivation</h4>
                <p className="font-serif text-gray-400 leading-relaxed mt-2 max-w-xl">
                  I stopped waiting to feel &quot;ready.&quot; I started waking up early, before the noise of the day. I forced myself to learn the fundamentals I had skipped. It wasn&apos;t about being the fastest coder in the room; it was about being the most consistent one.
                </p>
              </div>
            </FadeIn>
          </div>

        </div>
      </section>


      {/* --- GROWTH SECTION --- */}
      <section className="py-32 px-6 bg-[#0f0f0f]">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="mb-20">
            <h2 className="font-serif text-sm text-emerald-500 tracking-widest uppercase mb-4">02 / Building & Understanding</h2>
            <h3 className="font-sans font-bold text-3xl md:text-4xl text-white max-w-2xl">
              I learn best by taking things apart and teaching others how to put them back together.
            </h3>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
            
            {/* Story Block 1 */}
            <FadeIn delay={0.1}>
              <div className="group">
                <div className="mb-6 p-4 w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-emerald-500">
                  <Code size={24} />
                </div>
                <h4 className="font-sans text-2xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">Android Development</h4>
                <p className="font-serif text-gray-400 leading-relaxed">
                  I fell in love with the tangibility of mobile apps. Seeing code turn into a usable interface on my phone was the spark I needed. I dove into Android development, building small tools to fix my own problems.
                </p>
              </div>
            </FadeIn>

            {/* Story Block 2 */}
            <FadeIn delay={0.2}>
              <div className="group">
                <div className="mb-6 p-4 w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-emerald-500">
                  <BookOpen size={24} />
                </div>
                <h4 className="font-sans text-2xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">Learning by Teaching</h4>
                <p className="font-serif text-gray-400 leading-relaxed">
                  As an INFJ, I naturally look for depth. I realized that if I couldn&apos;t explain a concept to a peer, I didn&apos;t truly understand it. Mentoring others became my most effective study method.
                </p>
              </div>
            </FadeIn>

            {/* Story Block 3 - Final Year Project */}
            <FadeIn delay={0.3} className="md:col-span-2 mt-8 p-8 border border-white/5 rounded-2xl bg-applause-dark">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-1">
                   <h4 className="font-sans text-2xl font-bold text-white mb-2">Geofencing Attendance System</h4>
                   <span className="font-serif text-xs text-emerald-500 uppercase tracking-widest">Final Year Project</span>
                   <p className="font-serif text-gray-400 leading-relaxed mt-6">
                     My capstone project. I wanted to solve a real logistics problem—student attendance. 
                     By leveraging GPS Geofencing, I built a system that automates attendance marking, removing the need for manual logs. 
                     It taught me how to architect a full system, handle real-time location data, and solve edge cases in the real world.
                   </p>
                </div>
                <div className="w-full md:w-1/3 h-32 md:h-auto bg-emerald-900/10 rounded-lg border border-emerald-500/20 flex items-center justify-center">
                   <Target className="text-emerald-500/50" size={48} />
                </div>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>


      {/* --- MINDSET SECTION --- */}
      <section className="py-40 px-6 max-w-3xl mx-auto text-center">
        <FadeIn>
          <Layers className="mx-auto text-emerald-500 mb-8" size={32} />
          <blockquote className="font-serif text-2xl md:text-3xl text-gray-300 leading-relaxed italic">
            &quot;I prefer depth over noise. I would rather understand one concept fundamentally than memorize ten concepts superficially.&quot;
          </blockquote>
          <div className="mt-8 font-sans text-sm font-bold tracking-widest uppercase text-gray-600">My Philosophy</div>
        </FadeIn>
      </section>


      {/* --- PRESENT & FUTURE SECTION --- */}
      <section className="py-32 px-6 md:px-20 max-w-6xl mx-auto border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          
          {/* Present */}
          <FadeIn>
            <h2 className="font-serif text-sm text-emerald-500 tracking-widest uppercase mb-6">03 / The Present</h2>
            <h3 className="font-sans font-bold text-3xl text-white mb-6">Clearing the Path</h3>
            <p className="font-serif text-gray-400 leading-relaxed mb-6">
              Right now, my focus is singular: closing the gaps. I am actively working on clearing my remaining backlogs and solidifying my understanding of Core Engineering subjects.
            </p>
            <ul className="space-y-4">
               <li className="flex items-center gap-4 text-sm font-sans text-gray-300">
                 <div className="w-full max-w-[100px] h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div className="w-[85%] h-full bg-emerald-500" />
                 </div>
                 <span>Practical Application</span>
               </li>
               <li className="flex items-center gap-4 text-sm font-sans text-gray-300">
                 <div className="w-full max-w-[100px] h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div className="w-[90%] h-full bg-emerald-500" />
                 </div>
                 <span>Problem Solving</span>
               </li>
            </ul>
          </FadeIn>

          {/* Future */}
          <FadeIn delay={0.2}>
            <h2 className="font-serif text-sm text-emerald-500 tracking-widest uppercase mb-6">04 / The Future</h2>
            <h3 className="font-sans font-bold text-3xl text-white mb-6">Building Useful Things</h3>
            <p className="font-serif text-gray-400 leading-relaxed">
              I am moving towards a career in Software Engineering where I can build systems that help people. I am not looking for shortcuts. I am looking for problems that are worth solving and a team that values thoughtful, resilient code.
            </p>
            <div className="mt-8 pt-8 border-t border-white/10">
               <p className="font-mono text-xs text-gray-500">INTERESTS</p>
               <div className="flex flex-wrap gap-3 mt-4">
                  {["System Architecture", "Mobile Engineering", "Open Source", "Tech Writing"].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 font-sans">
                      {tag}
                    </span>
                  ))}
               </div>
            </div>
          </FadeIn>

        </div>
      </section>


      {/* --- FINAL CLOSING --- */}
      <section className="h-[50vh] flex flex-col items-center justify-center text-center px-4">
        <FadeIn>
          <p className="font-serif text-lg text-gray-500 mb-6">This is not the end of the story.</p>
          <h2 className="font-sans font-bold text-3xl md:text-5xl text-white">
            It is the part where things <br /> start to make sense.
          </h2>
        </FadeIn>
      </section>

      <Footer />
    </main>
  );
}