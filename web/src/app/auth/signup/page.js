"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function SignupPage() {
  const [role, setRole] = useState("donor");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  // Donor form state
  const [donorData, setDonorData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  // NGO form state
  const [ngoData, setNgoData] = useState({
    organizationName: "",
    email: "",
    phone: "",
    panNumber: "",
    panPhoto: null,
    password: "",
    confirmPassword: "",
  });

  const handleDonorChange = (e) => {
    setDonorData({ ...donorData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleNgoChange = (e) => {
    if (e.target.name === "panPhoto") {
      setNgoData({ ...ngoData, panPhoto: e.target.files[0] });
    } else {
      setNgoData({ ...ngoData, [e.target.name]: e.target.value });
    }
    setError("");
  };

  const validateDonorForm = () => {
    if (!donorData.name || !donorData.email || !donorData.phone || !donorData.password) {
      return "All fields are required";
    }
    if (donorData.password.length < 6) {
      return "Password must be at least 6 characters";
    }
    if (donorData.password !== donorData.confirmPassword) {
      return "Passwords do not match";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorData.email)) {
      return "Please enter a valid email address";
    }
    return null;
  };

  const validateNgoForm = () => {
    if (!ngoData.organizationName || !ngoData.email || !ngoData.phone || !ngoData.panNumber || !ngoData.password) {
      return "All fields are required";
    }
    if (!ngoData.panPhoto) {
      return "Please upload PAN card photo";
    }
    if (ngoData.password.length < 6) {
      return "Password must be at least 6 characters";
    }
    if (ngoData.password !== ngoData.confirmPassword) {
      return "Passwords do not match";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ngoData.email)) {
      return "Please enter a valid email address";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = role === "donor" ? validateDonorForm() : validateNgoForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      
      if (role === "donor") {
        formData.append("role", "donor");
        formData.append("name", donorData.name);
        formData.append("email", donorData.email);
        formData.append("phone", donorData.phone);
        formData.append("password", donorData.password);
      } else {
        formData.append("role", "ngo");
        formData.append("organizationName", ngoData.organizationName);
        formData.append("email", ngoData.email);
        formData.append("phone", ngoData.phone);
        formData.append("panNumber", ngoData.panNumber);
        formData.append("panPhoto", ngoData.panPhoto);
        formData.append("password", ngoData.password);
      }

      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        body: formData,
      });

            const data = await response.json();

            if (!response.ok) {
              throw new Error(data.message || "Signup failed");
            }

            if (role === "ngo" && data.requiresVerification) {
              setSuccess("Account created! Your documents have been submitted for verification. You will receive an email notification once your account is verified by the admin. You can login after verification.");
              setTimeout(() => {
                router.push("/auth/login");
              }, 5000);
            } else {
              setSuccess("Account created successfully! Redirecting to login...");
              setTimeout(() => {
                router.push("/auth/login");
              }, 2000);
            }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-8 md:p-12"
      >
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">
            Join AidLink
          </h2>
          <p className="text-gray-600">
            Connect with those who need help most
          </p>
        </div>

        {/* ROLE SWITCH */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-6 flex rounded-xl bg-slate-100 p-1.5 mb-8"
        >
          <motion.button
            type="button"
            onClick={() => {
              setRole("donor");
              setError("");
              setSuccess("");
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-200 ${
              role === "donor"
                ? "bg-white shadow-md text-blue-600 scale-105"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Donor
          </motion.button>
          <motion.button
            type="button"
            onClick={() => {
              setRole("ngo");
              setError("");
              setSuccess("");
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-200 ${
              role === "ngo"
                ? "bg-white shadow-md text-green-600 scale-105"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            NGO
          </motion.button>
        </motion.div>

        {/* ERROR/SUCCESS MESSAGES */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
            {success}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {role === "donor" ? (
            <>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={donorData.name}
                  onChange={handleDonorChange}
                  placeholder="John Doe"
                  className="w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={donorData.email}
                  onChange={handleDonorChange}
                  placeholder="john@example.com"
                  className="w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={donorData.phone}
                  onChange={handleDonorChange}
                  placeholder="+977 98XXXXXXXX"
                  className="w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  name="password"
                  value={donorData.password}
                  onChange={handleDonorChange}
                  placeholder="••••••••"
                  className="w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={donorData.confirmPassword}
                  onChange={handleDonorChange}
                  placeholder="••••••••"
                  className="w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition bg-white"
                  required
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Organization Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="organizationName"
                  value={ngoData.organizationName}
                  onChange={handleNgoChange}
                  placeholder="ABC Foundation"
                  className="w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={ngoData.email}
                  onChange={handleNgoChange}
                  placeholder="contact@organization.com"
                  className="w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={ngoData.phone}
                  onChange={handleNgoChange}
                  placeholder="+977 98XXXXXXXX"
                  className="w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  PAN Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="panNumber"
                  value={ngoData.panNumber}
                  onChange={handleNgoChange}
                  placeholder="ABCDE1234F"
                  className="w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  PAN Card Photo <span className="text-red-500">*</span>
                </label>
                <div className="mt-1 flex items-center gap-4">
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:bg-slate-50 transition">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <svg
                        className="w-10 h-10 mb-3 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        />
                      </svg>
                      <p className="mb-2 text-sm text-gray-500">
                        <span className="font-semibold">Click to upload</span> or drag and drop
                      </p>
                      <p className="text-xs text-gray-500">PNG, JPG, PDF (MAX. 5MB)</p>
                    </div>
                    <input
                      type="file"
                      name="panPhoto"
                      onChange={handleNgoChange}
                      accept="image/*,.pdf"
                      className="hidden"
                      required
                    />
                  </label>
                </div>
                {ngoData.panPhoto && (
                  <p className="mt-2 text-sm text-green-600">
                    ✓ {ngoData.panPhoto.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  name="password"
                  value={ngoData.password}
                  onChange={handleNgoChange}
                  placeholder="••••••••"
                  className="w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={ngoData.confirmPassword}
                  onChange={handleNgoChange}
                  placeholder="••••••••"
                  className="w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition bg-white"
                  required
                />
              </div>
            </>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.02 }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 py-4 text-white font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating Account..." : `Register as ${role === "donor" ? "Donor" : "NGO"}`}
          </motion.button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-600">
          Already have an account?{" "}
            <Link
            href="./login"
            className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition"
          >
            Login here
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
