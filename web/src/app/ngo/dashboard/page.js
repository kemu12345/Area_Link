"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { campaignsAPI } from "@/lib/api";
import AidAssist from "@/components/AidAssist";
import NGONavbar from "@/components/NGONavbar";

export default function NGODashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    activeCampaigns: 0,
    totalRaised: 0,
    totalDonors: 0,
  });
  const [recentCampaigns, setRecentCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/auth/login");
      return;
    }
    
    const user = JSON.parse(userData);
    
    // Prevent admin users from accessing NGO pages
    if (user.role === "admin") {
      router.push("/admin/dashboard");
      return;
    }
    
    if (user.role !== "ngo") {
      // Redirect to appropriate dashboard based on role
      if (user.role === "donor") {
        router.push("/donor/dashboard");
      } else {
        router.push("/auth/login");
      }
      return;
    }
    
    setUser(user);
    fetchNGOStats();
  }, [router]);

  const fetchNGOStats = async () => {
    try {
      setLoading(true);
      const response = await campaignsAPI.getMyStats();
      
      if (response.success && response.stats) {
        setStats({
          activeCampaigns: response.stats.activeCampaigns || 0,
          totalRaised: response.stats.totalRaised || 0,
          totalDonors: response.stats.totalDonors || 0,
        });
        setRecentCampaigns(response.stats.recentCampaigns || []);
      }
    } catch (error) {
      console.error("Error fetching NGO stats:", error);
      // Set default values on error
      setStats({
        activeCampaigns: 0,
        totalRaised: 0,
        totalDonors: 0,
      });
      setRecentCampaigns([]);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-green-50">
      {/* Professional Shared Navbar */}
      <NGONavbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 via-green-700 to-green-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {user.organizationName}!</h1>
          <p className="text-xl opacity-90">Manage your campaigns and track your impact</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mb-4"></div>
            <p className="text-gray-600">Loading your dashboard...</p>
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[
                { label: "Active Campaigns", value: stats.activeCampaigns, icon: "📊", color: "green" },
                { label: "Total Raised", value: `NPR ${stats.totalRaised.toLocaleString()}`, icon: "💰", color: "emerald" },
                { label: "Total Donors", value: stats.totalDonors, icon: "❤️", color: "teal" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-xl shadow-lg p-6 border border-green-100"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-3xl">{stat.icon}</span>
                    <span className={`text-2xl font-bold ${
                      stat.color === "green" ? "text-green-600" :
                      stat.color === "emerald" ? "text-green-600" :
                      stat.color === "teal" ? "text-green-600" :
                      "text-green-600"
                    }`}>
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <Link
                    href="/ngo/campaigns/create"
                    className="block w-full px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition text-center"
                  >
                    Create New Campaign
                  </Link>
                  <Link
                    href="/ngo/campaigns"
                    className="block w-full px-6 py-3 border-2 border-green-600 text-green-600 rounded-lg font-semibold hover:bg-green-50 transition text-center"
                  >
                    Manage Campaigns
                  </Link>
                  <Link
                    href="/ngo/impact/create"
                    className="block w-full px-6 py-3 border-2 border-green-600 text-green-600 rounded-lg font-semibold hover:bg-green-50 transition text-center"
                  >
                    Post Impact Update
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Campaigns</h2>
                {recentCampaigns.length > 0 ? (
                  <div className="space-y-4">
                    {recentCampaigns.map((campaign) => {
                      const percentage = Math.round((campaign.raised / campaign.goal) * 100);
                      return (
                        <div key={campaign.id} className="border border-green-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-gray-900">{campaign.title}</h3>
                            <span className={`px-2 py-1 text-xs font-semibold rounded ${
                              campaign.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                            }`}>
                              {campaign.status}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                            <div
                              className="h-2 rounded-full bg-green-600"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-sm text-gray-600">
                            <span>NPR {campaign.raised.toLocaleString()} / {campaign.goal.toLocaleString()}</span>
                            <span>{campaign.donors} donors</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No campaigns yet</p>
                )}
              </motion.div>
            </div>
          </>
        )}
      </div>

      <AidAssist />
    </div>
  );
}

