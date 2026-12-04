"use client";
import { useEffect } from "react";

export default function AdminLayout({ children }) {
  useEffect(() => {
    // Apply Admin theme to body for global scrollbar styling
    document.body.classList.add("theme-admin");
    return () => document.body.classList.remove("theme-admin");
  }, []);

  return (
    <div className="min-h-screen theme-admin transition-colors duration-300">
      {children}
    </div>
  );
}
