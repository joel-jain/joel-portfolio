"use client";

import { motion } from "framer-motion";
import { Home, User, Code, FileText, Mail, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Define the shape of a navigation item
interface NavItem {
  name: string;
  icon: LucideIcon;
  href: string;
  active?: boolean;
}

const navItems: NavItem[] = [
  { name: "Home", icon: Home, href: "/" },
  { name: "About", icon: User, href: "#about" }, // Placeholder for About section
  { name: "Projects", icon: Code, href: "#", active: true },
  { name: "Resume", icon: FileText, href: "/resume.pdf" }, // Link to your PDF later
];

export default function Navigation() {
  return (
    <nav className="fixed top-6 right-6 z-50 flex items-start gap-4">
      
      {/* 1. "Let's Talk" / Email Button */}
      <Link
        href="mailto:joel@example.com"
        className="group relative bg-emerald-600 text-white px-5 py-3 rounded-lg shadow-lg hover:bg-emerald-500 transition-all active:scale-95 flex flex-col items-center justify-center min-w-[80px]"
      >
        {/* Status Dot */}
        <span className="absolute top-2 right-2 w-2 h-2 bg-green-300 rounded-full animate-pulse" />
        
        <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-emerald-100 group-hover:text-white">
          OPEN TO
        </span>
        <span className="text-xs font-bold font-sans uppercase tracking-widest mt-0.5">
          WORK
        </span>
      </Link>

      {/* 2. The Navigation Dock */}
      <div className="flex gap-2 bg-[#0a0a0a]/90 backdrop-blur-xl p-2 rounded-lg border border-white/10 shadow-2xl">
        {navItems.map((item) => (
          <NavItemComponent key={item.name} item={item} />
        ))}
        
        {/* Separator line for Contact */}
        <div className="w-px bg-white/10 mx-1 my-2" />
        
        <NavItemComponent 
            item={{ name: "Contact", icon: Mail, href: "mailto:joel@example.com" }} 
        />
      </div>
    </nav>
  );
}

function NavItemComponent({ item }: { item: NavItem }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={item.href}
      className={cn(
        "relative p-3 rounded-md transition-all duration-300 flex items-center justify-center group",
        item.active 
          ? "bg-white/10 text-emerald-400 shadow-[inset_0_0_10px_rgba(16,185,129,0.1)]" 
          : "text-gray-400 hover:text-white hover:bg-white/5"
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <item.icon size={20} strokeWidth={1.5} />

      {/* Tooltip Animation - Now using Geist Mono (font-serif) */}
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10, scale: hovered ? 1 : 0.9 }}
        className="pointer-events-none absolute top-full mt-3 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-serif font-bold uppercase tracking-widest px-2 py-1 rounded shadow-xl whitespace-nowrap z-50"
      >
        {item.name}
        
        {/* Little triangle arrow pointing up */}
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-white" />
      </motion.div>
    </Link>
  );
}