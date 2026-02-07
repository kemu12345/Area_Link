"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import AidAssist from "@/components/AidAssist";
import DonorNavbar from "@/components/DonorNavbar";

export default function DonorProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [donations, setDonations] = useState([]);
  const [activeTab, setActiveTab] = useState("donations");
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/auth/login");
      return;
    }
    
    const user = JSON.parse(userData);
    
    // Prevent admin users from accessing donor pages
    if (user.role === "admin") {
      router.push("/admin/dashboard");
      return;
    }
    
    // Only allow donors to access this page
    if (user.role !== "donor") {
      router.push("/auth/login");
      return;
    }
    
    setUser(user);
    setFormData({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || ""
    });

    // Mock donations data
    setDonations([
      {
        id: 1,
        campaign: "Emergency Food Relief for Flood Victims",
        organization: "Hope Foundation Nepal",
        amount: 1000,
        date: "12/20/2025",
        status: "Completed"
      },
      {
        id: 2,
        campaign: "School Supplies for Children",
        organization: "Child Education Trust",
        amount: 500,
        date: "12/15/2025",
        status: "Completed"
      }
    ]);
  }, [router]);

  const handleProfileUpdate = () => {
    // Basic validation
    if (!formData.name || !formData.email) {
      setMessage({ type: 'error', text: 'Name and email are required' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return;
    }

    // Update user data in localStorage (in a real app, this would be an API call)
    const updatedUser = { ...user, ...formData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    setMessage({ type: 'success', text: 'Profile updated successfully!' });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handlePasswordChange = () => {
    // Basic validation
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      setMessage({ type: 'error', text: 'All password fields are required' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters long' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      return;
    }

    // In a real app, you would validate current password and update via API
    setMessage({ type: 'success', text: 'Password changed successfully!' });
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setShowPasswordForm(false);
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Professional Shared Navbar */}
      <DonorNavbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 mb-6 text-white"
        >
          <div className="flex items-center gap-6">
            <div className="w-28 h-28 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-4xl font-bold border-4 border-white/30">
              {user.name?.charAt(0).toUpperCase() || "D"}
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">{user.name || "Donor"}</h1>
              <p className="text-blue-100 mb-4 text-lg">{user.email}</p>
              <div className="flex items-center gap-8">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3">
                  <div className="text-3xl font-bold">{donations.length}</div>
                  <div className="text-blue-100 text-sm">Total Donations</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3">
                  <div className="text-3xl font-bold">
                    NPR {donations.reduce((sum, d) => sum + d.amount, 0).toLocaleString()}
                  </div>
                  <div className="text-blue-100 text-sm">Total Contributed</div>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition shadow-lg"
            >
              {isEditing ? "Cancel" : "Edit Profile"}
            </button>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab("donations")}
              className={`px-6 py-4 font-semibold transition ${
                activeTab === "donations"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              My Donations
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`px-6 py-4 font-semibold transition ${
                activeTab === "settings"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Settings
            </button>
          </div>

          {/* Donations Tab */}
          {activeTab === "donations" && (
            <div className="p-6">
              {donations.length > 0 ? (
                <div className="space-y-4">
                  {donations.map((donation) => (
                    <div
                      key={donation.id}
                      className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 mb-1">
                            {donation.campaign}
                          </h3>
                          <p className="text-gray-600 mb-2">{donation.organization}</p>
                          <p className="text-sm text-gray-500">Donated on {donation.date}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600 mb-1">
                            NPR {donation.amount.toLocaleString()}
                          </div>
                          <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full">
                            {donation.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500 mb-4">No donations yet</p>
                  <Link
                    href="/donor/dashboard"
                    className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
                  >
                    Browse Campaigns
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="p-6">
              {message.text && (
                <div className={`mb-6 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                  {message.text}
                </div>
              )}
              
              <div className="space-y-8">
                {/* Profile Information Section */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Personal Information
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
                      />
                    </div>
                    <button 
                      onClick={handleProfileUpdate}
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg"
                    >
                      Update Profile
                    </button>
                  </div>
                </div>

                {/* Password Change Section */}
                <div className="border-t pt-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Security Settings
                  </h3>
                  {!showPasswordForm ? (
                    <button 
                      onClick={() => setShowPasswordForm(true)}
                      className="px-6 py-3 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition shadow-lg"
                    >
                      Change Password
                    </button>
                  ) : (
                    <div className="space-y-4 bg-gray-50 p-6 rounded-lg">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Current Password
                        </label>
                        <input
                          type="password"
                          value={passwordData.currentPassword}
                          onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                          className="w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-gray-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          New Password
                        </label>
                        <input
                          type="password"
                          value={passwordData.newPassword}
                          onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                          className="w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-gray-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Confirm New Password
                        </label>
                        <input
                          type="password"
                          value={passwordData.confirmPassword}
                          onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                          className="w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-gray-900 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition bg-white"
                        />
                      </div>
                      <div className="flex gap-3">
                        <button 
                          onClick={handlePasswordChange}
                          className="px-6 py-3 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition shadow-lg"
                        >
                          Update Password
                        </button>
                        <button 
                          onClick={() => {
                            setShowPasswordForm(false);
                            setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
                          }}
                          className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <AidAssist />
    </div>
  );
}

