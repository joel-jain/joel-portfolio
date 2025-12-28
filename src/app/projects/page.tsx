// src/app/projects/page.tsx
"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import PortfolioItemComponent from "@/components/PortfolioItem";
import Footer from "@/components/Footer";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";

export default function ProjectsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-applause-dark flex flex-col">
      {/* This Hero is the "JOEL / Developer" text */}
      <Hero />
      
      <section className="mt-10 border-b border-white/10 mb-20">
        {PORTFOLIO_ITEMS.map((item) => (
          <PortfolioItemComponent 
            key={item.id} 
            item={item} 
            isOpen={expandedId === item.id}
            onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
          />
        ))}
      </section>

      <Footer />
    </main>
  );
}