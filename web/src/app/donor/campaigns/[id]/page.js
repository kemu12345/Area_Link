"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import AidAssist from "@/components/AidAssist";
import { campaignsAPI } from "@/lib/api";
import { ErrorState, CampaignNotFoundState, LoadingState } from "@/components/ErrorStates";
import DonorNavbar from "@/components/DonorNavbar";

export default function CampaignDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);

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

    // Fetch campaign details from API
    const fetchCampaign = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await campaignsAPI.getById(params.id);
        
        if (response.success && response.campaign) {
          setCampaign(response.campaign);
        } else {
          // Campaign not found or API returned error
          setError('not_found');
        }
      } catch (error) {
        console.error("Error fetching campaign:", error);
        
        // Handle different types of errors
        if (error.message?.includes('Network Error') || error.code === 'NETWORK_ERROR') {
          setError('network');
        } else if (error.response?.status === 404) {
          setError('not_found');
        } else {
          setError('general');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCampaign();
  }, [params.id]);

  // Retry function for network errors
  const handleRetry = () => {
    fetchCampaign();
  };

  // Render appropriate state
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <LoadingState message="Loading campaign details..." />
        <AidAssist />
      </div>
    );
  }

  if (error === 'not_found') {
    return (
      <div className="min-h-screen bg-slate-50">
        <CampaignNotFoundState />
        <AidAssist />
      </div>
    );
  }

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
          title="Error Loading Campaign"
          message="We encountered an error while loading this campaign. Please try again or contact support if the problem persists."
          onRetry={handleRetry}
        />
        <AidAssist />
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="min-h-screen bg-slate-50">
        <CampaignNotFoundState />
        <AidAssist />
      </div>
    );
  }

  // Transform campaign data for display
  const transformedCampaign = {
    ...campaign,
    image: campaign.image 
      ? (campaign.image.startsWith('data:') ? campaign.image : (campaign.image.startsWith('http') ? campaign.image : `http://localhost:5000${campaign.image}`))
      : "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800",
    organization: campaign.ngo?.organizationName || "NGO",
    verified: campaign.ngo?.isVerified || false,
    date: new Date(campaign.createdAt).toLocaleDateString(),
    raised: campaign.raised || 0,
    goal: campaign.goal,
    donors: campaign.donors || 0,
  };

  const percentage = Math.round((transformedCampaign.raised / transformedCampaign.goal) * 100);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Professional Shared Navbar */}
      <DonorNavbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Link href="/donor/dashboard" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Campaigns
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Campaign Image */}
            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden">
              <img
                src={transformedCampaign.image}
                alt={transformedCampaign.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                transformedCampaign.urgency === 'HIGH' ? 'bg-red-100 text-red-700' :
                transformedCampaign.urgency === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              }`}>
                {transformedCampaign.urgency} Priority
              </div>
            </div>

            {/* Campaign Details */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center gap-3 mb-4">
                <h3 className="font-bold text-gray-900">{transformedCampaign.organization}</h3>
                {transformedCampaign.verified && (
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded">
                    ✓ Verified
                  </span>
                )}
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{transformedCampaign.title}</h1>
              
              <div className="flex items-center gap-6 text-sm text-gray-600 mb-6">
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {transformedCampaign.location}
                </span>
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {transformedCampaign.date}
                </span>
              </div>

              <div className="prose max-w-none text-gray-700">
                <p>{transformedCampaign.description}</p>
                {transformedCampaign.fullDescription && (
                  <div dangerouslySetInnerHTML={{ __html: transformedCampaign.fullDescription.replace(/\n/g, '<br>') }} />
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Donation Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Make a Donation</h2>
              
              {/* Progress */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-bold text-gray-900">
                    NPR {transformedCampaign.raised.toLocaleString()}
                  </span>
                  <span className="text-sm text-gray-600">
                    of NPR {transformedCampaign.goal.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className={`h-2.5 rounded-full ${
                      percentage >= 100 ? "bg-green-600" :
                      percentage >= 75 ? "bg-green-500" :
                      percentage >= 50 ? "bg-blue-500" :
                      "bg-blue-400"
                    }`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  {transformedCampaign.donors} donors • {percentage}% funded
                  {percentage >= 100 && (
                    <span className="ml-2 text-green-600 font-semibold">• Goal Reached!</span>
                  )}
                  {percentage >= 90 && percentage < 100 && (
                    <span className="ml-2 text-orange-600 font-semibold">• Almost there!</span>
                  )}
                </p>
              </div>

              {/* Donate Button */}
              {transformedCampaign.status === 'Completed' ? (
                <div className="w-full py-4 bg-gray-400 text-white font-semibold rounded-lg cursor-not-allowed opacity-75 text-center">
                  ✓ Campaign Completed
                </div>
              ) : (
                <button
                  onClick={() => router.push(`/donor/campaigns/${campaign._id}/payment`)}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Donate Now
                </button>
              )}
            </div>

            {/* Campaign Info */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4">Campaign Info</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Category</span>
                  <span className="font-medium">{transformedCampaign.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Urgency</span>
                  <span className={`font-medium ${
                    transformedCampaign.urgency === 'HIGH' ? 'text-red-600' :
                    transformedCampaign.urgency === 'MEDIUM' ? 'text-yellow-600' :
                    'text-green-600'
                  }`}>
                    {transformedCampaign.urgency}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className="font-medium text-green-600">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Aid Assist Chatbot */}
      <AidAssist />
    </div>
  );
}
