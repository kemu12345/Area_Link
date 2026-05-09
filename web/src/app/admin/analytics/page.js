"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { adminAPI } from "@/lib/api";
import AdminNavbar from "@/components/AdminNavbar";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Bar, Pie, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function AdminAnalyticsPage() {
  const router = useRouter();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activityPage, setActivityPage] = useState(0);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData || JSON.parse(userData).role !== "admin") {
      router.push("/auth/login");
      return;
    }

    fetchAnalytics();
  }, [router]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAnalytics();
      
      if (response.success && response.analytics) {
        setAnalytics(response.analytics);
      }
    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  // Chart data preparation
  const monthlyDonationsData = analytics?.monthlyDonations ? {
    labels: analytics.monthlyDonations.map(m => m.month),
    datasets: [
      {
        label: 'Donations (NPR)',
        data: analytics.monthlyDonations.map(m => m.amount),
        backgroundColor: 'rgba(34, 197, 94, 0.6)',
        borderColor: 'rgba(34, 197, 94, 1)',
        borderWidth: 1,
      },
    ],
  } : null;

  const categoryData = analytics?.categoryDistribution ? {
    labels: analytics.categoryDistribution.map(c => c._id),
    datasets: [
      {
        label: 'Number of Campaigns',
        data: analytics.categoryDistribution.map(c => c.count),
        backgroundColor: [
          'rgba(59, 130, 246, 0.6)',
          'rgba(239, 68, 68, 0.6)',
          'rgba(245, 158, 11, 0.6)',
          'rgba(168, 85, 247, 0.6)',
          'rgba(236, 72, 153, 0.6)',
          'rgba(14, 165, 233, 0.6)',
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(239, 68, 68, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(168, 85, 247, 1)',
          'rgba(236, 72, 153, 1)',
          'rgba(14, 165, 233, 1)',
        ],
        borderWidth: 1,
      },
    ],
  } : null;

  const ngoPerformanceData = analytics?.ngoPerformance ? {
    labels: analytics.ngoPerformance.slice(0, 5).map(n => n.organizationName),
    datasets: [
      {
        label: 'Total Raised (NPR)',
        data: analytics.ngoPerformance.slice(0, 5).map(n => n.totalRaised),
        backgroundColor: 'rgba(168, 85, 247, 0.6)',
        borderColor: 'rgba(168, 85, 247, 1)',
        borderWidth: 1,
      },
    ],
  } : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-gray-400">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!analytics) return null;

  return (
    <div className="min-h-screen bg-gray-900">
      <AdminNavbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-white mb-8">Analytics & Reports</h1>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Donations", value: `NPR ${analytics.totalDonations.toLocaleString()}`, color: "purple" },
            { label: "Total Campaigns", value: analytics.totalCampaigns.toLocaleString(), color: "blue" },
            { label: "Total Donors", value: analytics.totalDonors.toLocaleString(), color: "green" },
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
            <h3 className="text-xl font-bold text-gray-300 mb-4">Monthly Donations Trend</h3>
            {monthlyDonationsData ? (
              <div className="h-64">
                <Bar 
                  data={monthlyDonationsData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        labels: {
                          color: '#9CA3AF'
                        }
                      }
                    },
                    scales: {
                      y: {
                        ticks: {
                          color: '#9CA3AF',
                          callback: function(value) {
                            return 'NPR ' + value.toLocaleString();
                          }
                        },
                        grid: {
                          color: '#374151'
                        }
                      },
                      x: {
                        ticks: {
                          color: '#9CA3AF'
                        },
                        grid: {
                          color: '#374151'
                        }
                      }
                    }
                  }}
                />
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No donation data available</p>
            )}
          </div>

          <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700">
            <h3 className="text-xl font-bold text-gray-300 mb-4">Campaign Categories</h3>
            {categoryData ? (
              <div className="h-64">
                <Pie 
                  data={categoryData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'right',
                        labels: {
                          color: '#9CA3AF',
                          padding: 20
                        }
                      }
                    }
                  }}
                />
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No category data available</p>
            )}
          </div>
        </div>

        {/* Additional Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700">
            <h3 className="text-xl font-bold text-gray-300 mb-4">Top NGOs Performance</h3>
            {ngoPerformanceData ? (
              <div className="h-64">
                <Bar 
                  data={ngoPerformanceData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    indexAxis: 'y',
                    plugins: {
                      legend: {
                        labels: {
                          color: '#9CA3AF'
                        }
                      }
                    },
                    scales: {
                      y: {
                        ticks: {
                          color: '#9CA3AF'
                        },
                        grid: {
                          color: '#374151'
                        }
                      },
                      x: {
                        ticks: {
                          color: '#9CA3AF',
                          callback: function(value) {
                            return 'NPR ' + (value / 1000).toFixed(0) + 'K';
                          }
                        },
                        grid: {
                          color: '#374151'
                        }
                      }
                    }
                  }}
                />
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No NGO performance data available</p>
            )}
          </div>

          <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700">
            <h3 className="text-xl font-bold text-gray-300 mb-4">Top Campaigns</h3>
            <div className="space-y-4">
              {analytics.topCampaigns && analytics.topCampaigns.length > 0 ? (
                analytics.topCampaigns.map((campaign, index) => {
                  const percentage = campaign.goal > 0 ? (campaign.raised / campaign.goal) * 100 : 0;
                  return (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-300 truncate">
                          {campaign.title}
                        </span>
                        <span className="text-sm text-gray-600">
                          NPR {campaign.raised.toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>{campaign.ngo?.organizationName || 'Unknown NGO'}</span>
                        <span>{percentage.toFixed(1)}% funded</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-500 text-center py-8">No campaigns available</p>
              )}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-300">Recent Activity</h3>
            {analytics.recentActivity && analytics.recentActivity.length > 5 && (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setActivityPage(prev => Math.max(0, prev - 1))}
                  disabled={activityPage === 0}
                  className="p-2 rounded-lg bg-gray-700 text-gray-400 hover:bg-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <span className="text-sm text-gray-500 font-medium px-2">
                  Page {activityPage + 1} of {Math.ceil(analytics.recentActivity.length / 5)}
                </span>
                <button 
                  onClick={() => setActivityPage(prev => Math.min(Math.ceil(analytics.recentActivity.length / 5) - 1, prev + 1))}
                  disabled={activityPage >= Math.ceil(analytics.recentActivity.length / 5) - 1}
                  className="p-2 rounded-lg bg-gray-700 text-gray-400 hover:bg-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </div>
          <div className="space-y-3">
            {analytics.recentActivity && analytics.recentActivity.length > 0 ? (
              analytics.recentActivity
                .slice(activityPage * 5, (activityPage + 1) * 5)
                .map((activity, index) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={activity._id || index} 
                    className="flex items-center justify-between py-3 border-b border-gray-700 last:border-0"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="text-sm text-gray-300">
                          <span className="font-semibold">{activity.donor?.name || 'Anonymous'}</span> donated to 
                          <span className="font-semibold ml-1">{activity.campaign?.title || 'Unknown Campaign'}</span>
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(activity.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-green-600">
                      NPR {activity.amount.toLocaleString()}
                    </span>
                  </motion.div>
                ))
            ) : (
              <p className="text-gray-500 text-center py-8">No recent activity</p>
            )}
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

