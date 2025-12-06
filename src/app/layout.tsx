import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import SmoothScroll from "@/components/SmoothScroll";
import Navigation from "@/components/Navigation";

// 1. Configure the Geist Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 2. Update Metadata for YOU
export const metadata: Metadata = {
  title: "Joel | Developer Portfolio",
  description: "Personal portfolio of Joel, CSE Student & Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(
        geistSans.variable, 
        geistMono.variable, 
        // 3. Update selection color to Emerald
        "bg-[#0a0a0a] text-slate-200 antialiased selection:bg-emerald-500 selection:text-white"
      )}>
        <SmoothScroll>
          <Navigation />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}