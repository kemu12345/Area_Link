"use client";
import { useEffect } from "react";

export default function DonorLayout({ children }) {
  useEffect(() => {
    // Apply donor theme to body for global scrollbar styling
    document.body.classList.add("theme-donor");
    return () => document.body.classList.remove("theme-donor");
  }, []);

  return (
    <div className="min-h-screen theme-donor transition-colors duration-300">
      {children}
    </div>
  );
}
