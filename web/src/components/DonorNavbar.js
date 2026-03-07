"use client";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DonorNavbar() {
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
      "px-4 py-2 font-medium transition-all duration-200 relative";
    return isActive(path)
      ? `${baseClass} text-blue-600`
      : `${baseClass} text-gray-600 hover:text-blue-600`;
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/donor/dashboard"
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all duration-200">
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
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
              AidLink
            </h1>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {["/donor/dashboard", "/donor/stories", "/donor/profile"].map(
              (path) => (
                <div key={path} className="relative">
                  <Link href={path} className={getNavLinkClass(path)}>
                    {path.split("/")[2].charAt(0).toUpperCase() +
                      path
                        .split("/")[2]
                        .slice(1)
                        .replace("stories", "Impact Stories")}
                    {isActive(path) && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                      />
                    )}
                  </Link>
                </div>
              ),
            )}
          </nav>

          {/* User Actions */}
          <div className="flex items-center gap-4">
            {user && (
              <div className="hidden sm:flex items-center gap-3 text-right">
                {/* Profile Picture */}
                {user.profilePicture ? (
                  <img
                    src={user.profilePicture}
                    alt="Profile"
                    className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
                  />
                ) : (
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-700 rounded-full flex items-center justify-center text-white font-bold text-sm border-2 border-gray-200">
                    {user.name?.charAt(0).toUpperCase() || "D"}
                  </div>
                )}
                
                <div className="flex flex-col">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                    Donor Account
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    {user.name || "User"}
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={() => setShowLogoutConfirm(true)}
              className="px-4 py-2 text-gray-600 hover:text-red-600 font-medium transition-all duration-200 hover:bg-red-50 rounded-xl flex items-center gap-2 border border-transparent hover:border-red-100"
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
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* LOGOUT CONFIRMATION MODAL */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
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
                    d="M12 15v2m0 0v2m0-2h2m-2 0h-2m3.342-11.035a5 5 0 01.096 7.039m-9.176 0a5 5 0 01.096-7.039m7.92 10.367a11.963 11.963 0 01-3.18 1.028m-2.28 0a11.963 11.963 0 01-3.18-1.028"
                  />
                </svg>
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Logging out?
              </h2>
              <p className="text-gray-500 mb-8">
                Are you sure you want to end your session? You'll need to login
                again to make further donations.
              </p>

              <div className="flex flex-col gap-2">
                <button
                  onClick={handleLogout}
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-red-200"
                >
                  Yes, Log me out
                </button>
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="w-full py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl font-bold transition-all"
                >
                  Stay Logged In
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
