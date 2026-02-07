"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import AdminNavbar from "@/components/AdminNavbar";

export default function AdminAnalyticsPage() {
  const router = useRouter();
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData || JSON.parse(userData).role !== "admin") {
      router.push("/auth/login");
      return;
    }

    // Mock analytics data
    setAnalytics({
      totalDonations: 2500000,
      totalCampaigns: 32,
      activeCampaigns: 28,
      totalDonors: 1250,
      totalNGOs: 45,
      verifiedNGOs: 42,
      topCampaigns: [
        { name: "Emergency Food Relief", amount: 850000 },
        { name: "School Supplies", amount: 450000 },
        { name: "Medical Equipment", amount: 320000 }
      ],
      donationsByMonth: [
        { month: "Oct", amount: 500000 },
        { month: "Nov", amount: 800000 },
        { month: "Dec", amount: 1200000 }
      ]
    });
  }, [router]);

  if (!analytics) return null;

  return (
    <div className="min-h-screen bg-gray-900">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-white mb-8">Analytics & Reports</h1>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Donations", value: `NPR ${(analytics.totalDonations / 1000000).toFixed(1)}M`, color: "purple" },
            { label: "Total Campaigns", value: analytics.totalCampaigns, color: "blue" },
            { label: "Total Donors", value: analytics.totalDonors, color: "green" },
            { label: "Verified NGOs", value: `${analytics.verifiedNGOs}/${analytics.totalNGOs}`, color: "orange" }
          ].map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700"
            >
              <div className={`text-3xl font-bold mb-2 ${
                metric.color === "purple" ? "text-purple-600" :
                metric.color === "blue" ? "text-blue-600" :
                metric.color === "green" ? "text-green-600" :
                "text-orange-600"
              }`}>
                {metric.value}
              </div>
              <div className="text-sm text-gray-600">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700">
            <h3 className="text-xl font-bold text-gray-300 mb-4">Top Campaigns</h3>
            <div className="space-y-4">
              {analytics.topCampaigns.map((campaign, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-300">{campaign.name}</span>
                    <span className="text-sm text-gray-600">NPR {campaign.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-gray-600"
                      style={{ width: `${(campaign.amount / analytics.totalDonations) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700">
            <h3 className="text-xl font-bold text-gray-300 mb-4">Donations by Month</h3>
            <div className="space-y-4">
              {analytics.donationsByMonth.map((month, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-300">{month.month}</span>
                    <span className="text-sm text-gray-600">NPR {month.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-blue-600"
                      style={{ width: `${(month.amount / Math.max(...analytics.donationsByMonth.map(m => m.amount))) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Export Options */}
        <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700">
          <h3 className="text-xl font-bold text-gray-300 mb-4">Export Reports</h3>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition">
              Export Donations Report
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
              Export Campaign Report
            </button>
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition">
              Export User Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

