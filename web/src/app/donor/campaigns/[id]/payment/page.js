"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { paymentsAPI, campaignsAPI } from "@/lib/api";
import DonorNavbar from "@/components/DonorNavbar";

export default function PaymentPage() {
  const params = useParams();
  const router = useRouter();
  const [amount, setAmount] = useState(500);
  const [paymentMethod, setPaymentMethod] = useState("khalti");
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(false);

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

    // Fetch campaign details from API
    const fetchCampaign = async () => {
      try {
        const response = await campaignsAPI.getById(params.id);
        if (response.success) {
          setCampaign({
            id: response.campaign._id,
            title: response.campaign.title,
            organization: response.campaign.ngo?.organizationName || "NGO",
          });
          return;
        }
      } catch (error) {
        console.error("Error fetching campaign:", error);
      }
      // Fallback
      setCampaign({
        id: params.id,
        title: "Emergency Food Relief for Flood Victims",
        organization: "Hope Foundation Nepal",
      });
    };
    fetchCampaign();
  }, [params.id]);

  const handleDonate = async () => {
    setLoading(true);
    try {
      const paymentData = {
        campaignId: params.id,
        amount,
        paymentMethod: paymentMethod,
        token: `mock_${Date.now()}`, // Replace with actual payment token
        paymentIntentId: paymentMethod === "stripe" ? `pi_${Date.now()}` : undefined,
      };

      const response = paymentMethod === "khalti" 
        ? await paymentsAPI.khalti(paymentData)
        : await paymentsAPI.stripe(paymentData);

      if (response.success) {
        alert(`Payment of NPR ${amount} processed successfully!`);
        router.push(`/donor/campaigns/${params.id}`);
      }
    } catch (error) {
      alert(`Payment failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Professional Shared Navbar */}
      <DonorNavbar />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <div className="mb-8">
            <Link href={`/donor/campaigns/${params.id}`} className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
              Back to Campaign
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Donation</h1>
            <p className="text-gray-600">
              Supporting: <span className="font-semibold">{campaign?.title}</span>
            </p>
          </div>

          {/* Donation Amount */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Enter Donation Amount (NPR)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
              className="w-full rounded-xl border-2 border-gray-200 px-4 py-4 text-2xl font-bold text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
              placeholder="500"
            />
            <div className="flex gap-3 mt-3">
              {[500, 1000, 2500, 5000, 10000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setAmount(amt)}
                  className={`flex-1 px-4 py-2 rounded-lg font-semibold transition ${
                    amount === amt
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  NPR {amt}
                </button>
              ))}
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Select Payment Method
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setPaymentMethod("khalti")}
                className={`p-6 rounded-xl border-2 transition ${
                  paymentMethod === "khalti"
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                    K
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Khalti</div>
                    <div className="text-sm text-gray-600">Mobile Wallet</div>
                  </div>
                </div>
              </button>
              <button
                onClick={() => setPaymentMethod("stripe")}
                className={`p-6 rounded-xl border-2 transition ${
                  paymentMethod === "stripe"
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                    S
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Stripe</div>
                    <div className="text-sm text-gray-600">Card Payment</div>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <h3 className="font-semibold text-gray-900 mb-4">Donation Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Campaign</span>
                <span className="font-semibold text-gray-900">{campaign?.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Donation Amount</span>
                <span className="font-semibold text-gray-900">NPR {amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method</span>
                <span className="font-semibold text-gray-900 capitalize">{paymentMethod}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex justify-between">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-lg font-bold text-blue-600">NPR {amount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Donate Button */}
          <motion.button
            onClick={handleDonate}
            disabled={loading || amount < 1}
            whileHover={{ scale: loading || amount < 1 ? 1 : 1.02 }}
            whileTap={{ scale: loading || amount < 1 ? 1 : 0.98 }}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed text-lg"
          >
            {loading ? "Processing..." : `Donate NPR ${amount.toLocaleString()}`}
          </motion.button>

          <p className="text-center text-sm text-gray-500 mt-6">
            Your donation is secure and will be processed securely through {paymentMethod === "khalti" ? "Khalti" : "Stripe"}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

