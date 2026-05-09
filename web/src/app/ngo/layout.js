"use client";
import { useEffect } from "react";

export default function NGOLayout({ children }) {
  useEffect(() => {
    // Apply NGO theme to body for global scrollbar styling
    document.body.classList.add("theme-ngo");
    return () => document.body.classList.remove("theme-ngo");
  }, []);

  return (
    <div className="min-h-screen theme-ngo transition-colors duration-300">
      {children}
    </div>
  );
}
