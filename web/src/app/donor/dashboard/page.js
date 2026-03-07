"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ErrorState, LoadingState } from "@/components/ErrorStates";
import AidAssist from "@/components/AidAssist";
import DonorNavbar from "@/components/DonorNavbar";

export default function DonorDashboard() {
  const [user, setUser] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedUrgency, setSelectedUrgency] = useState("All Urgency");
  const router = useRouter();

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
    
    // Fetch campaigns from API - Both Active and Completed campaigns for donors
    const fetchCampaigns = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch("http://localhost:5000/api/campaigns");
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success && data.campaigns) {
          // Transform API response to match frontend format
          const transformedCampaigns = data.campaigns.map((campaign) => ({
            id: campaign._id,
            image: campaign.image 
              ? (campaign.image.startsWith('data:') ? campaign.image : (campaign.image.startsWith('http') ? campaign.image : `http://localhost:5000${campaign.image}`))
              : "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800",
            urgency: campaign.urgency,
            organization: campaign.ngo?.organizationName || "NGO",
            verified: campaign.ngo?.isVerified || false,
            title: campaign.title,
            location: campaign.location,
            date: new Date(campaign.createdAt).toLocaleDateString(),
            description: campaign.description,
            raised: campaign.raised || 0,
            goal: campaign.goal,
            donors: campaign.donors || 0,
            category: campaign.category,
            status: campaign.status || "Active", // Add status field
          }));
          
          setCampaigns(transformedCampaigns);
          
          // If no campaigns found, show empty state
          if (transformedCampaigns.length === 0) {
            setError('no_campaigns');
          }
        } else {
          // API returned success but no campaigns
          setCampaigns([]);
          setError('no_campaigns');
        }
      } catch (error) {
        console.error("Error fetching campaigns:", error);
        
        // Handle different types of errors more specifically
        if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
          setError('network');
        } else if (error.message?.includes('Network Error') || error.name === 'TypeError') {
          setError('network');
        } else if (error.message?.includes('HTTP error! status 404')) {
          setError('no_campaigns');
        } else if (error.message?.includes('HTTP error! status 500')) {
          setError('general');
        } else {
          setError('general');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, [router]);

  // Retry function for network errors
  const handleRetry = () => {
    fetchCampaigns();
  };

  // Filter campaigns based on search and filters
  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         campaign.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         campaign.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "All Categories" || campaign.category === selectedCategory;
    const matchesUrgency = selectedUrgency === "All Urgency" || campaign.urgency === selectedUrgency;
    
    return matchesSearch && matchesCategory && matchesUrgency;
  });

  // Calculate statistics
  const stats = {
    activeCampaigns: campaigns.length,
    totalDonors: campaigns.reduce((sum, c) => sum + c.donors, 0),
    urgentNeeds: campaigns.filter((c) => c.urgency === "HIGH").length,
    locationsServed: new Set(campaigns.map((c) => c.location)).size,
  };

  // Get urgency color
  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case "HIGH":
        return "bg-red-100 text-red-700";
      case "MEDIUM":
        return "bg-yellow-100 text-yellow-700";
      case "LOW":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  // Render error states
  if (error === 'network') {
    return (
      <div className="min-h-screen bg-slate-50">
        <ErrorState
          title="Connection Error"
          message="Unable to connect to our servers. Please check your internet connection and try again."
          onRetry={handleRetry}
        />
        <AidAssist />
      </div>
    );
  }

  if (error === 'general') {
    return (
      <div className="min-h-screen bg-slate-50">
        <ErrorState
          title="Error Loading Campaigns"
          message="We encountered an error while loading campaigns. Please try again or contact support if the problem persists."
          onRetry={handleRetry}
        />
        <AidAssist />
      </div>
    );
  }

  if (error === 'no_campaigns') {
    // Don't return early - continue to render the full dashboard with empty campaigns
    setCampaigns([]);
    setError(null);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <LoadingState message="Loading campaigns..." />
        <AidAssist />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Professional Shared Navbar */}
      <DonorNavbar />

      {/* Welcome Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold mb-4">
              Welcome back, {user?.name || "Donor"}! 🎉
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Your generosity is changing lives. Explore active campaigns and make a difference today.
            </p>
            
            {/* Stats Cards */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            >
              {[
                { icon: "🎯", label: "Active Campaigns", value: stats.activeCampaigns, colorClass: "text-yellow-300" },
                { icon: "👥", label: "Total Donors", value: stats.totalDonors, colorClass: "text-green-300" },
                { icon: "🚨", label: "Urgent Needs", value: stats.urgentNeeds, colorClass: "text-red-300" },
                { icon: "📍", label: "Locations", value: stats.locationsServed, colorClass: "text-blue-300" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className={`text-2xl font-bold ${stat.colorClass}`}>{stat.value}</div>
                  <div className="text-sm text-blue-100">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg p-4 flex flex-col md:flex-row gap-4 border border-gray-200"
        >
          <div className="flex-1 relative">
            <svg
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search campaigns, NGOs, or locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border-2 border-gray-200 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
            />
          </div>
          <div className="flex gap-4">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 rounded-lg border-2 border-gray-200 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
            >
              <option>All Categories</option>
              <option>Disaster Relief</option>
              <option>Education</option>
              <option>Healthcare</option>
              <option>Environment</option>
            </select>
            <select
              value={selectedUrgency}
              onChange={(e) => setSelectedUrgency(e.target.value)}
              className="px-4 py-3 rounded-lg border-2 border-gray-200 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
            >
              <option>All Urgency</option>
              <option>HIGH</option>
              <option>MEDIUM</option>
              <option>LOW</option>
            </select>
          </div>
        </motion.div>
      </div>

      {/* Campaigns Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-12">
        {filteredCampaigns.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No active campaigns</h3>
            <p className="text-gray-600">There are no active campaigns at the moment. Check back soon to see new opportunities to make a difference!</p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredCampaigns.map((campaign) => {
            const percentage = Math.round((campaign.raised / campaign.goal) * 100);
            const isCompleted = campaign.status === 'Completed';
            return (
              <motion.div
                key={campaign.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={campaign.image}
                    alt={campaign.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${getUrgencyColor(campaign.urgency)}`}>
                    {campaign.urgency}
                  </div>
                  {isCompleted && (
                    <div className="absolute top-3 left-3 px-3 py-1 bg-green-600 text-white rounded-full text-xs font-semibold">
                      ✓ Completed
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-gray-900">{campaign.organization}</h3>
                    {campaign.verified && (
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded">
                        Verified
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{campaign.title}</h4>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {campaign.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {campaign.date}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{campaign.description}</p>
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-lg font-bold text-gray-900">
                        NPR {campaign.raised.toLocaleString()}
                      </span>
                      <span className="text-sm text-gray-600">
                        of NPR {campaign.goal.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(percentage, 100)}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className={`h-2.5 rounded-full ${
                          percentage >= 100 ? "bg-green-600" :
                          percentage >= 75 ? "bg-green-500" :
                          percentage >= 50 ? "bg-blue-500" :
                          "bg-blue-400"
                        }`}
                      />
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      {campaign.donors} donors • {percentage}% funded
                      {percentage >= 100 && (
                        <span className="ml-2 text-green-600 font-semibold">• Goal Reached!</span>
                      )}
                    </p>
                  </div>
                  <Link
                    href={`/donor/campaigns/${campaign.id}`}
                    className="block w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg text-center"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            );
          })}
          </motion.div>
        )}
      </div>

      {/* Aid Assist Chatbot */}
      <AidAssist />
    </div>
  );
}
