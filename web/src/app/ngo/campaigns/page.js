"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import AidAssist from "@/components/AidAssist";
import NGONavbar from "@/components/NGONavbar";

export default function ManageCampaignsPage() {
  const router = useRouter();
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [formData, setFormData] = useState({});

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
      router.push("/auth/login");
      return;
    }

    // Fetch NGO's campaigns from API
    const fetchCampaigns = async () => {
      try {
        const user = JSON.parse(userData);
        const token = localStorage.getItem("token");
        const response = await fetch(`http://localhost:5000/api/campaigns?ngoId=${user._id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        
        if (data.success && data.campaigns) {
          const ngoCampaigns = data.campaigns.map((campaign) => ({
            id: campaign._id,
            title: campaign.title,
            description: campaign.description,
            fullDescription: campaign.fullDescription,
            category: campaign.category,
            location: campaign.location,
            urgency: campaign.urgency,
            goal: campaign.goal,
            raised: campaign.raised || 0,
            donors: campaign.donors || 0,
            status: campaign.status,
            date: new Date(campaign.createdAt).toLocaleDateString(),
          }));
          setCampaigns(ngoCampaigns);
          return;
        }
      } catch (error) {
        console.error("Error fetching campaigns:", error);
      }
      // Fallback to mock data
      setCampaigns([
      {
        id: 1,
        title: "Emergency Food Relief for Flood Victims",
        description: "Providing essential food supplies to families affected by recent floods",
        category: "Emergency Relief",
        location: "Kathmandu, Nepal",
        urgency: "HIGH",
        goal: 500000,
        raised: 320000,
        donors: 234,
        status: "Active",
        date: "12/15/2025"
      },
      {
        id: 2,
        title: "School Supplies for Children",
        description: "Essential educational materials for underprivileged children",
        category: "Education",
        location: "Pokhara, Nepal",
        urgency: "MEDIUM",
        goal: 150000,
        raised: 95000,
        donors: 127,
        status: "Active",
        date: "12/10/2025"
      },
      {
        id: 3,
        title: "Medical Equipment for Clinic",
        description: "Life-saving medical equipment for rural health clinic",
        category: "Healthcare",
        location: "Biratnagar, Nepal",
        urgency: "HIGH",
        goal: 800000,
        raised: 410000,
        donors: 189,
        status: "Pending",
        date: "12/05/2025"
      }
    ]);
    };
    
    fetchCampaigns();
  }, [router]);

  // Handle delete campaign
  const handleDeleteCampaign = async (campaignId) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/campaigns/${campaignId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      const data = await response.json();
      
      if (data.success) {
        setCampaigns(campaigns.filter(c => c.id !== campaignId));
        setDeleteConfirm(null);
        alert("Campaign deleted successfully!");
      } else {
        alert(data.message || "Failed to delete campaign");
      }
    } catch (error) {
      console.error("Error deleting campaign:", error);
      alert("Error deleting campaign. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle edit campaign
  const handleEditCampaign = (campaign) => {
    setEditingCampaign(campaign.id);
    setFormData({
      title: campaign.title,
      description: campaign.description,
      fullDescription: campaign.fullDescription || campaign.description,
      category: campaign.category,
      location: campaign.location,
      urgency: campaign.urgency,
      goal: campaign.goal,
    });
  };

  // Handle save edit
  const handleSaveEdit = async (campaignId) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/campaigns/${campaignId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setCampaigns(campaigns.map(c => 
          c.id === campaignId 
            ? { ...c, ...formData }
            : c
        ));
        setEditingCampaign(null);
        setFormData({});
        alert("Campaign updated successfully!");
      } else {
        alert(data.message || "Failed to update campaign");
      }
    } catch (error) {
      console.error("Error updating campaign:", error);
      alert("Error updating campaign. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-green-50">
      {/* Professional Shared Navbar */}
      <NGONavbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Manage Campaigns</h1>

        <div className="space-y-4">
          {campaigns.map((campaign) => {
            const percentage = Math.round((campaign.raised / campaign.goal) * 100);
            return (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-white rounded-xl shadow-lg border border-green-100 ${
                  editingCampaign === campaign.id ? 'p-8' : 'p-6'
                }`}
              >
                {/* Delete Confirmation Modal */}
                {deleteConfirm === campaign.id && (
                  <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-md flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 max-w-md mx-4">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        Are you sure you want to delete this campaign?
                      </h3>
                      <p className="text-gray-600 mb-6">
                        This action cannot be undone. All campaign data and donations will be permanently deleted.
                      </p>
                      <div className="flex gap-3 justify-end">
                        <button
                          onClick={() => setDeleteConfirm(null)}
                          disabled={loading}
                          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition disabled:opacity-50"
                        >
                          No, Keep Campaign
                        </button>
                        <button
                          onClick={() => handleDeleteCampaign(campaign.id)}
                          disabled={loading}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition disabled:opacity-50"
                        >
                          {loading ? "Deleting..." : "Yes, Delete Campaign"}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Edit Mode */}
                {editingCampaign === campaign.id ? (
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Edit Campaign</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Title</label>
                        <input
                          type="text"
                          value={formData.title}
                          onChange={(e) => setFormData({...formData, title: e.target.value})}
                          className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-black placeholder-gray-700 shadow-lg outline-none"
                          disabled
                          style={{ backgroundColor: '#f3f4f6', cursor: 'not-allowed' }}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({...formData, category: e.target.value})}
                          className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-black shadow-lg outline-none"
                          disabled
                          style={{ backgroundColor: '#f3f4f6', cursor: 'not-allowed' }}
                        >
                          <option value="Disaster Relief">Disaster Relief</option>
                          <option value="Education">Education</option>
                          <option value="Healthcare">Healthcare</option>
                          <option value="Basic Needs">Basic Needs</option>
                          <option value="Infrastructure">Infrastructure</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                        <input
                          type="text"
                          value={formData.location}
                          onChange={(e) => setFormData({...formData, location: e.target.value})}
                          className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-black placeholder-gray-700 shadow-lg outline-none"
                          disabled
                          style={{ backgroundColor: '#f3f4f6', cursor: 'not-allowed' }}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Goal Amount (NPR)</label>
                        <input
                          type="number"
                          value={formData.goal || ''}
                          onChange={(e) => setFormData({...formData, goal: e.target.value ? parseInt(e.target.value) || 0 : ''})}
                          className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-black placeholder-gray-700 shadow-lg outline-none"
                          disabled
                          style={{ backgroundColor: '#f3f4f6', cursor: 'not-allowed' }}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Urgency</label>
                        <select
                          value={formData.urgency}
                          onChange={(e) => setFormData({...formData, urgency: e.target.value})}
                          className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-black shadow-lg outline-none"
                        >
                          <option value="LOW">Low</option>
                          <option value="MEDIUM">Medium</option>
                          <option value="HIGH">High</option>
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Short Description</label>
                      <input
                        type="text"
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-black placeholder-gray-700 shadow-lg outline-none"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Description</label>
                      <textarea
                        value={formData.fullDescription}
                        onChange={(e) => setFormData({...formData, fullDescription: e.target.value})}
                        rows={4}
                        className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-black placeholder-gray-700 shadow-lg outline-none resize-vertical"
                      />
                    </div>
                    
                    <div className="flex gap-3 justify-end">
                      <button
                        onClick={() => setEditingCampaign(null)}
                        disabled={loading}
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition disabled:opacity-50"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleSaveEdit(campaign.id)}
                        disabled={loading}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50"
                      >
                        {loading ? "Saving..." : "Save Changes"}
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Normal View */
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{campaign.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">{campaign.description}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>📍 {campaign.location}</span>
                          <span>📁 {campaign.category}</span>
                          <span>🔥 {campaign.urgency}</span>
                          <span>📅 Created on {campaign.date}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                          campaign.status === "Active" ? "bg-green-100 text-green-700" :
                          campaign.status === "Pending" ? "bg-yellow-100 text-yellow-700" :
                          "bg-gray-100 text-gray-700"
                        }`}>
                          {campaign.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-bold text-gray-900">
                          NPR {campaign.raised.toLocaleString()}
                        </span>
                        <span className="text-sm text-gray-600">
                          of NPR {campaign.goal.toLocaleString()} ({percentage}%)
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full bg-green-600"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">{campaign.donors} donors</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditCampaign(campaign)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        >
                          Edit Campaign
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(campaign.id)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                        >
                          Delete Campaign
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <AidAssist />
    </div>
  );
}

