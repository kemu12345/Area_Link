"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { adminAPI } from "@/lib/api";
import AdminNavbar from "@/components/AdminNavbar";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminCampaignsPage() {
  const router = useRouter();
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  // Professional Modal State
  const [confirmingDelete, setConfirmingDelete] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData || JSON.parse(userData).role !== "admin") {
      router.push("/auth/login");
      return;
    }
    fetchCampaigns();
  }, [router]);

  const fetchCampaigns = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getCampaigns();
      if (response.success && response.campaigns) {
        const transformed = response.campaigns.map((c) => ({
          id: c._id,
          title: c.title,
          organization: c.ngo?.organizationName || "Unknown",
          raised: c.raised || 0,
          goal: c.goal,
          donors: c.donors || 0,
          status: c.status,
          verified: c.verified || false,
        }));
        setCampaigns(transformed);
      }
    } catch (error) {
      toast.error("Failed to load campaigns from server");
    } finally {
      setLoading(false);
    }
  };

  const executeDelete = async () => {
    if (!confirmingDelete) return;

    try {
      const response = await adminAPI.deleteCampaign(confirmingDelete.id);
      if (response.success) {
        setCampaigns(campaigns.filter((c) => c.id !== confirmingDelete.id));
        toast.success("Campaign deleted successfully");
      } else {
        toast.error(response.message || "Failed to delete");
      }
    } catch (error) {
      toast.error("Server error during deletion");
    } finally {
      setConfirmingDelete(null);
    }
  };

  const filteredCampaigns =
    filter === "all" ? campaigns : campaigns.filter((c) => c.status === filter);

  if (loading)
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <AdminNavbar />
      <ToastContainer theme="dark" position="bottom-right" />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Manage Campaigns</h1>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-700 rounded-lg bg-gray-800 text-gray-300 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Campaigns</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        <div className="space-y-4">
          {filteredCampaigns.map((campaign) => {
            const percentage = Math.min(
              Math.round((campaign.raised / campaign.goal) * 100),
              100,
            );
            return (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-xl"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl font-bold">{campaign.title}</h3>
                      {campaign.verified && (
                        <span className="bg-blue-900/30 text-blue-400 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-800 uppercase">
                          Verified
                        </span>
                      )}
                    </div>
                    <p className="text-gray-500 text-sm mb-3">
                      by {campaign.organization}
                    </p>
                    <div className="flex items-center gap-4 text-xs font-medium text-gray-400">
                      <span>{campaign.donors} Donors</span>
                      <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                      <span>
                        NPR {campaign.raised.toLocaleString()} raised of{" "}
                        {campaign.goal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span
                      className={`px-3 py-1 text-xs font-bold rounded-full ${
                        campaign.status === "Active"
                          ? "bg-green-900/30 text-green-400"
                          : "bg-yellow-900/30 text-yellow-400"
                      }`}
                    >
                      {campaign.status}
                    </span>
                    <button
                      onClick={() => setConfirmingDelete(campaign)}
                      className="px-5 py-2 bg-red-600/10 text-red-500 border border-red-600/20 rounded-xl hover:bg-red-600 hover:text-white transition-all font-bold text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-5 w-full bg-gray-700/50 rounded-full h-1.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    className="bg-gradient-to-r from-blue-600 to-indigo-500 h-full"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* PROFESSIONAL CONFIRMATION CARD */}
      <AnimatePresence>
        {confirmingDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-800 border border-gray-700 rounded-3xl p-8 max-w-md w-full shadow-2xl text-center"
            >
              <div className="w-20 h-20 bg-red-600/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Delete Campaign?
              </h2>
              <p className="text-gray-400 mb-8">
                Are you sure you want to delete{" "}
                <span className="text-white font-semibold">
                  "{confirmingDelete.title}"
                </span>
                ? This will permanently remove all donation history for this
                campaign.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setConfirmingDelete(null)}
                  className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 rounded-2xl font-bold transition"
                >
                  Cancel
                </button>
                <button
                  onClick={executeDelete}
                  className="flex-1 py-3 bg-red-600 hover:bg-red-500 rounded-2xl font-bold text-white transition shadow-lg shadow-red-900/20"
                >
                  Delete Now
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
