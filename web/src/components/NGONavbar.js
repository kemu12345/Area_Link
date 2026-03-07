"use client";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Notifications from "./Notifications";

export default function NGONavbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);

  // State for logout confirmation
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/auth/login");
  };

  const isActive = (path) => pathname === path;

  const getNavLinkClass = (path) => {
    const baseClass =
      "px-4 py-2 font-medium transition-all duration-200 relative text-sm uppercase tracking-wide";
    return isActive(path)
      ? `${baseClass} text-green-600`
      : `${baseClass} text-gray-500 hover:text-green-600`;
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/ngo/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl flex items-center justify-center group-hover:shadow-lg transition-all duration-300">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-800 bg-clip-text text-transparent">
              AidLink
            </h1>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {[
              { name: "Dashboard", path: "/ngo/dashboard" },
              { name: "Campaigns", path: "/ngo/campaigns" },
              { name: "Impact Stories", path: "/ngo/impact" },
              { name: "Profile", path: "/ngo/profile" },
            ].map((link) => (
              <div key={link.path} className="relative">
                <Link href={link.path} className={getNavLinkClass(link.path)}>
                  {link.name}
                  {isActive(link.path) && (
                    <motion.div
                      layoutId="ngoNav"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-green-600 rounded-full"
                    />
                  )}
                </Link>
              </div>
            ))}
          </nav>

          {/* User Actions */}
          <div className="flex items-center gap-4">
            {user && (
              <div className="hidden lg:flex items-center gap-3 text-right border-r border-gray-200 pr-4">
                {/* Profile Picture */}
                {user.profilePicture ? (
                  <img
                    src={user.profilePicture}
                    alt="Profile"
                    className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
                  />
                ) : (
                  <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-700 rounded-full flex items-center justify-center text-white font-bold text-sm border-2 border-gray-200">
                    {user.organizationName?.charAt(0).toUpperCase() || "N"}
                  </div>
                )}
                
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-[0.15em] text-gray-400 font-bold">
                    Organization Account
                  </span>
                  <span className="text-sm font-bold text-gray-900 leading-tight">
                    {user.organizationName || user.name || "NGO Partner"}
                  </span>
                </div>
              </div>
            )}

            <Link
              href="/ngo/campaigns/create"
              className="px-4 py-2 bg-green-600 text-white text-sm font-bold rounded-xl hover:bg-green-700 transition-all flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span>Create</span>
            </Link>

            {/* Notifications */}
            <Notifications />

            <button
              onClick={() => setShowLogoutConfirm(true)}
              className="px-4 py-2 text-gray-500 hover:text-red-600 font-bold text-sm transition-all duration-200 hover:bg-red-50 rounded-xl flex items-center gap-2"
            >
              <span className="hidden sm:inline">Logout</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* LOGOUT CONFIRMATION MODAL */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 10 }}
              className="bg-white rounded-[2rem] p-8 max-w-sm w-full text-center shadow-2xl border border-gray-100"
            >
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
              </div>

              <h2 className="text-xl font-extrabold text-gray-900 mb-2">
                Logout?
              </h2>
              <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                You are about to sign out of your organization account. Ensure
                all your campaign progress is saved.
              </p>

              <div className="flex flex-col gap-2">
                <button
                  onClick={handleLogout}
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition-all"
                >
                  Yes, Sign me out
                </button>
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="w-full py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl font-bold transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
