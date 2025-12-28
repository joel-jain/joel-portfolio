"use client";

import { motion } from "framer-motion";
import { Home, User, Code, FileText, Mail, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // <--- Import this
import { useState } from "react";
import { cn } from "@/lib/utils";

interface NavItem {
  name: string;
  icon: LucideIcon;
  href: string;
}

const navItems: NavItem[] = [
  { name: "Home", icon: Home, href: "/" },
  
  // UPDATE THIS LINE: change href from "#about" to "/about"
  { name: "About", icon: User, href: "/about" }, 
  
  { name: "Projects", icon: Code, href: "/projects" },
  { name: "Resume", icon: FileText, href: "/resume.pdf" },
];
export default function Navigation() {
  const pathname = usePathname(); // <--- Get current URL path

  return (
    <nav className="fixed top-6 right-6 z-50 flex items-start gap-4">
      
      {/* Status / Email Button */}
      <Link
        href="mailto:joeljain14@gmail.com"
        className="group relative bg-emerald-600 text-white px-5 py-3 rounded-lg shadow-lg hover:bg-emerald-500 transition-all active:scale-95 flex flex-col items-center justify-center min-w-[80px]"
      >
        <span className="absolute top-2 right-2 w-2 h-2 bg-green-300 rounded-full animate-pulse" />
        <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-emerald-100 group-hover:text-white">
          Open to
        </span>
        <span className="text-xs font-bold font-sans uppercase tracking-widest mt-0.5">
          Work
        </span>
      </Link>

      {/* Navigation Dock */}
      <div className="flex gap-2 bg-[#0a0a0a]/90 backdrop-blur-xl p-2 rounded-lg border border-white/10 shadow-2xl">
        {navItems.map((item) => {
          // 2. Determine active state dynamically
          const isActive = pathname === item.href;
          
          return (
            <NavItemComponent 
              key={item.name} 
              item={item} 
              isActive={isActive} // <--- Pass it down
            />
          );
        })}
        
        <div className="w-px bg-white/10 mx-1 my-2" />
        
        <NavItemComponent 
            item={{ name: "Contact", icon: Mail, href: "mailto:joel@example.com" }} 
            isActive={false}
        />
      </div>
    </nav>
  );
}

// 3. Update Component to use the prop
function NavItemComponent({ item, isActive }: { item: NavItem, isActive: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={item.href}
      className={cn(
        "relative p-3 rounded-md transition-all duration-300 flex items-center justify-center group",
        isActive 
          ? "bg-white/10 text-emerald-400 shadow-[inset_0_0_10px_rgba(16,185,129,0.1)]" 
          : "text-gray-400 hover:text-white hover:bg-white/5"
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <item.icon size={20} strokeWidth={1.5} />

      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10, scale: hovered ? 1 : 0.9 }}
        className="pointer-events-none absolute top-full mt-3 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-serif font-bold uppercase tracking-widest px-2 py-1 rounded shadow-xl whitespace-nowrap z-50"
      >
        {item.name}
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 border-l-4 border-r-4 border-b-4 border-l-transparent border-r-transparent border-b-white" />
      </motion.div>
    </Link>
  );
}