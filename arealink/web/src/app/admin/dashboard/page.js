"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { adminAPI } from "@/lib/api";
import AdminNavbar from "@/components/AdminNavbar";

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalNGOs: 0,
    pendingVerifications: 0,
    activeCampaigns: 0,
    totalDonations: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/auth/login");
      return;
    }
    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== "admin") {
      // Redirect to appropriate dashboard based on role
      if (parsedUser.role === "donor") {
        router.push("/donor/dashboard");
      } else if (parsedUser.role === "ngo") {
        router.push("/ngo/dashboard");
      } else {
        router.push("/auth/login");
      }
      return;
    }
    setUser(parsedUser);
    fetchAnalytics();
  }, [router]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAnalytics();
      
      if (response.success && response.analytics) {
        setStats({
          totalUsers: response.analytics.totalUsers || 0,
          totalNGOs: response.analytics.totalNGOs || 0,
          pendingVerifications: response.analytics.pendingVerifications || 0,
          activeCampaigns: response.analytics.activeCampaigns || 0,
          totalDonations: response.analytics.totalDonations || 0
        });
      }
    } catch (error) {
      console.error("Error fetching analytics:", error);
      // Set default values on error
      setStats({
        totalUsers: 0,
        totalNGOs: 0,
        pendingVerifications: 0,
        activeCampaigns: 0,
        totalDonations: 0
      });
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-900">
      <AdminNavbar />

      <div className="bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-xl opacity-90">Manage and monitor the Area Link platform</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
            <p className="text-gray-400">Loading dashboard analytics...</p>
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
              {[
                { label: "Total Users", value: stats.totalUsers.toLocaleString(), icon: "👥", color: "gray" },
                { label: "Total NGOs", value: stats.totalNGOs.toLocaleString(), icon: "🏢", color: "slate" },
                { label: "Pending Verifications", value: stats.pendingVerifications.toLocaleString(), icon: "⏳", color: "zinc" },
                { label: "Active Campaigns", value: stats.activeCampaigns.toLocaleString(), icon: "📊", color: "stone" },
                { label: "Total Donations", value: `NPR ${stats.totalDonations.toLocaleString()}`, icon: "💰", color: "neutral" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700"
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className={`text-2xl font-bold mb-1 ${
                    stat.color === "gray" ? "text-gray-300" :
                    stat.color === "slate" ? "text-slate-300" :
                    stat.color === "zinc" ? "text-zinc-300" :
                    stat.color === "stone" ? "text-stone-300" :
                    "text-neutral-300"
                  }`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-6">
              <Link href="/admin/verify" className="bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition border border-gray-700">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-white mb-2">Verify NGOs</h3>
                <p className="text-gray-400">Review and verify NGO registrations</p>
              </Link>
              <Link href="/admin/campaigns" className="bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition border border-gray-700">
                <div className="text-4xl mb-4">📋</div>
                <h3 className="text-xl font-bold text-white mb-2">Manage Campaigns</h3>
                <p className="text-gray-400">Monitor and manage donation campaigns</p>
              </Link>
              <Link href="/admin/analytics" className="bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition border border-gray-700">
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-xl font-bold text-white mb-2">View Analytics</h3>
                <p className="text-gray-400">Platform statistics and reports</p>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
