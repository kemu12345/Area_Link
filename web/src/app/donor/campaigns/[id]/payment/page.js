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
  const [processingPayment, setProcessingPayment] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

    // Load Khalti checkout script
    const script = document.createElement('script');
    script.src = 'https://khalti.s3.ap-south-1.amazonaws.com/KhaltiCheckout/khalticheckout.js';
    script.async = true;
    document.body.appendChild(script);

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

  const initiateKhaltiPayment = async () => {
    if (amount < 1) {
      setError("Please enter a valid donation amount");
      setSuccess("");
      return;
    }

    // Clear previous messages
    setError("");
    setSuccess("");
    setProcessingPayment(true);

    try {
      const paymentData = {
        campaignId: params.id,
        amount: amount,
        paymentMethod: "khalti"
      };

      const response = await paymentsAPI.khalti(paymentData);

      if (response.success && response.data?.payment_url) {
        // Redirect to Khalti payment page
        window.location.href = response.data.payment_url;
      } else {
        // Handle API error response
        let errorMessage = "Payment failed. Please try again.";
        
        if (response.message) {
          errorMessage = response.message;
        }
        
        setError(errorMessage);
      }
    } catch (error) {
      console.error("Payment initiation error:", error);
      
      // Handle network or other errors
      let errorMessage = "Network error. Please check your connection and try again.";
      
      if (error.message.includes("Failed to fetch")) {
        errorMessage = "Unable to connect to payment service. Please try again later.";
      }
      
      setError(errorMessage);
    } finally {
      setProcessingPayment(false);
    }
  };

  const handleDonate = async () => {
    if (paymentMethod === "khalti") {
      await initiateKhaltiPayment();
    } else {
      // Handle other payment methods (Stripe placeholder)
      alert("Please use Khalti for now. Other payment methods coming soon.");
    }
  };

  // Check if returning from Khalti payment
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const transactionId = urlParams.get('transaction_id');
    const pidx = urlParams.get('pidx');
    
    if (transactionId && pidx) {
      // User is returning from Khalti payment
      verifyPayment(transactionId, pidx);
    }
  }, []);

  const verifyPayment = async (transactionId, pidx) => {
    try {
      setLoading(true);
      
      // Call the actual verification API endpoint
      const response = await fetch(`http://localhost:5000/api/payments/verify/${transactionId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          pidx: pidx,
          transaction_id: transactionId
        })
      });

      const data = await response.json();

      if (data.success) {
        alert(`Payment successful! Your donation of NPR ${data.data.amount} has been recorded.`);
        router.push(`/donor/campaigns/${params.id}`);
      } else {
        alert(`Payment verification failed: ${data.message}`);
        router.push(`/donor/campaigns/${params.id}`);
      }
    } catch (error) {
      console.error("Payment verification error:", error);
      alert("Payment verification failed. Please contact support.");
      router.push(`/donor/campaigns/${params.id}`);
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
            <p className="text-sm text-gray-500 mt-1">
              Organization: <span className="font-medium">{campaign?.organization}</span>
            </p>
          </div>

          {/* Error and Success Messages */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700"
            >
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-semibold">Payment Issue</p>
                  <p className="text-sm mt-1">{error}</p>
                  {error.includes("only needs NPR") && (
                    <p className="text-sm mt-2 text-red-600">
                      Please adjust your donation amount and try again.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700"
            >
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-semibold">Success</p>
                  <p className="text-sm mt-1">{success}</p>
                </div>
              </div>
            </motion.div>
          )}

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
              min="1"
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
                    <div className="text-sm text-gray-600">Mobile Wallet & Banking</div>
                    <div className="text-xs text-green-600 font-medium">✓ Recommended</div>
                  </div>
                </div>
              </button>
              <button
                onClick={() => setPaymentMethod("stripe")}
                className={`p-6 rounded-xl border-2 transition ${
                  paymentMethod === "stripe"
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300 opacity-60"
                }`}
                disabled
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                    S
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Stripe</div>
                    <div className="text-sm text-gray-600">Card Payment</div>
                    <div className="text-xs text-orange-600 font-medium">Coming Soon</div>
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
                <span className="text-gray-600">Organization</span>
                <span className="font-semibold text-gray-900">{campaign?.organization}</span>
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
            disabled={loading || processingPayment || amount < 1}
            whileHover={{ scale: (loading || processingPayment || amount < 1) ? 1 : 1.02 }}
            whileTap={{ scale: (loading || processingPayment || amount < 1) ? 1 : 0.98 }}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed text-lg"
          >
            {processingPayment ? "Redirecting to Khalti..." : 
             loading ? "Processing..." : 
             `Donate NPR ${amount.toLocaleString()}`}
          </motion.button>

          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
              <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 0116 0zm-3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 0l-2 2a1 1 0 001.414 1.414L9 12.414l2.293 2.293a1 1 0 001.414-1.414l-2-2z" clipRule="evenodd" />
              </svg>
              <span>Secure payment powered by Khalti</span>
            </div>
            <p className="text-center text-xs text-gray-500">
              Your donation is secure and will be processed through Khalti's trusted payment gateway.
              After successful payment, you will be redirected back to the campaign page.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

