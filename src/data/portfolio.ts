export interface PortfolioItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  founded: string; 
  color: string;
  link?: string;
  src: string; // <--- ADDED THIS FIELD
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "project-1",
    name: "WordClock Native",
    tagline: "Mobile Engineering • React Native",
    description: "A production-ready React Native app featuring a dynamic typographic grid and native Android widgets. Built with clean architecture and a complete CI/CD pipeline to automate builds. It re-imagines how we read time.",
    founded: "2024",
    color: "#eab308", // Yellow/Gold
    link: "https://github.com/joel-jain/WordClock-react-native",
    src: "/projects/wordclock.png" // <--- ADDED IMAGE PATH
  },
  {
    id: "project-2",
    name: "Geofencing Attendance",
    tagline: "System Architecture • Android",
    description: "A location-based attendance system designed to eliminate manual logs. It uses GPS geofencing to validate student presence within classroom boundaries, featuring real-time location tracking and an admin dashboard.",
    founded: "2024",
    color: "#10b981", // Emerald Green
    link: "https://github.com/joel-jain",
    src: "/projects/geofencing.png" // <--- ADDED IMAGE PATH
  },
  {
    id: "project-4",
    name: "Developer Portfolio",
    tagline: "Web Development • Next.js",
    description: "The interactive site you are visiting. Built to tell a cohesive story of growth. Features a custom magnetic cursor, smooth scroll physics, and a component-based architecture designed for performance and motion.",
    founded: "2025",
    color: "#f43f5e", // Rose
    link: "https://github.com/joel-jain/portfolio",
    src: "/projects/portfolio.png" // <--- ADDED IMAGE PATH
  },
];