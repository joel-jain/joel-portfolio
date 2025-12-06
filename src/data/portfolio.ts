export interface PortfolioItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  founded: string; // Changed from "Founded" to "Year" in context
  color: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "project-1",
    name: "AI Vision",
    tagline: "Python based object detection system.",
    description: "A machine learning project that identifies objects in real-time using OpenCV and TensorFlow. Designed to help visually impaired individuals navigate their surroundings.",
    founded: "2024",
    color: "#3b82f6", // Blue
  },
  {
    id: "project-2",
    name: "CryptoDash",
    tagline: "Real-time cryptocurrency tracking dashboard.",
    description: "A responsive React application fetching live market data from CoinGecko API. Features include interactive charts, portfolio tracking, and price alerts.",
    founded: "2023",
    color: "#10b981", // Emerald Green
  },
  {
    id: "project-3",
    name: "EduManage",
    tagline: "Comprehensive student management system.",
    description: "Full-stack web application built with Next.js and PostgreSQL. streamlining attendance, grading, and communication between faculty and students.",
    founded: "2022",
    color: "#e11d48", // Rose Red
  },
];