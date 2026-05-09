"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Notifications from "./Notifications";

export default function NGONavbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const dropdownRef = useRef(null);

  // Initialize Theme and User
  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) setUser(JSON.parse(userData));

    const checkDarkMode = () => {
      const isDark = document.documentElement.classList.contains("dark");
      setIsDarkMode(isDark);
    };

    // Initialize from localStorage
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDarkMode(true);
    } else if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
      setIsDarkMode(false);
    } else {
      checkDarkMode();
    }

    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      observer.disconnect();
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDarkMode = () => {
    const isDark = document.documentElement.classList.contains("dark");
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/auth/login");
  };

  const isActive = (path) => pathname === path;

  const getNavLinkClass = (path) => {
    const baseClass = "px-4 py-2 font-bold transition-all duration-200 relative text-sm uppercase tracking-wide";
    return isActive(path)
      ? `${baseClass} text-green-600 dark:text-green-400`
      : `${baseClass} text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white`;
  };

  return (
    <>
      <header className="bg-white/80 dark:bg-[#0f172a]/80 backdrop-blur-lg shadow-sm border-b border-gray-100 dark:border-slate-800/60 sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <Link href="/ngo/dashboard" className="flex items-center gap-3 group">
              <span className="relative inline-flex items-end gap-0 select-none">
                <span className="text-2xl font-black tracking-tight text-blue-700 dark:text-blue-500 transition-colors">
                  Aid
                </span>
                <span className="relative text-2xl font-black tracking-tight text-green-600 dark:text-green-400 transition-colors">
                  Link
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 rounded-full bg-gradient-to-r from-green-500 to-blue-500 opacity-60" />
                </span>
              </span>
            </Link>

            {/* Center Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {[
                { name: "Dashboard", path: "/ngo/dashboard" },
                { name: "Campaigns", path: "/ngo/campaigns" },
                { name: "Impact Stories", path: "/ngo/impact" }
              ].map((link) => (
                <div key={link.path} className="relative">
                  <Link href={link.path} className={getNavLinkClass(link.path)}>
                    {link.name}
                    {isActive(link.path) && (
                      <motion.div layoutId="navIndicator" className="absolute bottom-0 left-4 right-4 h-0.5 bg-green-600 dark:bg-green-400 rounded-full" />
                    )}
                  </Link>
                </div>
              ))}
            </nav>

            {/* Right Section: Create, Notifications, Dropdown */}
            <div className="flex items-center gap-4">
              
              {/* Notifications */}
              <Notifications />

              {/* User Dropdown */}
              {user && (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-3 p-1.5 pr-3 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 transition-all border border-transparent dark:border-slate-700/50"
                    aria-label="User menu"
                    aria-expanded={isDropdownOpen}
                  >
                    {user.profilePicture ? (
                      <img src={user.profilePicture} alt="Profile" className="w-9 h-9 rounded-full object-cover border-2 border-white dark:border-slate-800 shadow-sm" />
                    ) : (
                      <div className="w-9 h-9 bg-gradient-to-br from-green-600 to-emerald-700 rounded-full flex items-center justify-center text-white font-black text-sm shadow-sm ring-2 ring-white dark:ring-slate-800">
                        {user.organizationName?.charAt(0).toUpperCase() || "N"}
                      </div>
                    )}
                    <div className="hidden lg:flex flex-col text-left">
                      <span className="text-[10px] uppercase tracking-[0.15em] text-gray-400 dark:text-slate-500 font-black leading-none mb-0.5">
                        NGO Account
                      </span>
                      <span className="text-sm font-bold text-gray-900 dark:text-white leading-none">
                         {user.organizationName || user.name || "NGO Partner"}
                      </span>
                    </div>
                    <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-3 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-[0_10px_40px_rgb(0,0,0,0.08)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-gray-100 dark:border-slate-700 overflow-hidden transform origin-top-right z-50 transition-colors"
                      >
                        <div className="p-2 space-y-1">
                          
                          {/* Mobile Header (Only visible on small screens to show who is logged in) */}
                          <div className="lg:hidden p-3 mb-2 border-b border-gray-100 dark:border-slate-800">
                            <span className="block text-[10px] uppercase tracking-[0.15em] text-gray-400 dark:text-slate-500 font-bold mb-1">Signed in as</span>
                            <span className="block text-sm font-black text-gray-900 dark:text-white truncate">
                              {user.organizationName || user.name || "NGO Partner"}
                            </span>
                          </div>

                          {/* Profile Link */}
                          <Link href="/ngo/profile" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-gray-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors" onClick={() => setIsDropdownOpen(false)}>
                            <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                            </div>
                            Organization Profile
                          </Link>
                          
                          {/* Dark Mode Toggle */}
                          <div className="flex items-center justify-between px-4 py-2.5 text-sm font-bold text-gray-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer" onClick={(e) => { e.stopPropagation(); toggleDarkMode(); }}>
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 border border-gray-200 dark:border-slate-700">
                                {isDarkMode ? (
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                                ) : (
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                                )}
                              </div>
                              Dark Mode
                            </div>
                            <button type="button" className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${isDarkMode ? 'bg-green-600' : 'bg-gray-300'}`}>
                              <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${isDarkMode ? 'translate-x-5' : 'translate-x-0'}`} />
                            </button>
                          </div>
                          
                          <div className="border-t border-gray-100 dark:border-slate-800 my-1"></div>

                          {/* Logout Form/Button */}
                          <button onClick={() => { setIsDropdownOpen(false); setShowLogoutConfirm(true); }} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors">
                             <div className="w-8 h-8 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-600">
                               <svg className="w-4 h-4 mt-0.5 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                             </div>
                             Sign Out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

            </div>
          </div>
        </div>
      </header>

      {/* LOGOUT CONFIRMATION MODAL - Moved outside header for true centering */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 dark:bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="bg-white dark:bg-[#1e293b] rounded-[2rem] p-8 max-w-sm w-full text-center shadow-2xl border border-gray-100 dark:border-slate-700">
              <div className="w-16 h-16 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-500 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m0 0v2m0-2h2m-2 0h-2m3.342-11.035a5 5 0 01.096 7.039m-9.176 0a5 5 0 01.096-7.039m7.92 10.367a11.963 11.963 0 01-3.18 1.028m-2.28 0a11.963 11.963 0 01-3.18-1.028" /></svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Signing out?</h2>
              <p className="text-gray-500 dark:text-slate-400 mb-8 font-medium">Are you sure you want to end your session? You'll need to login again to manage your campaigns.</p>
              <div className="flex flex-col gap-2">
                <button onClick={handleLogout} className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-red-200 dark:shadow-none">Yes, Sign me out</button>
                <button onClick={() => setShowLogoutConfirm(false)} className="w-full py-3.5 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-300 rounded-xl font-bold transition-all border border-transparent dark:border-slate-700">Stay Signed In</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
