"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { impactAPI } from "@/lib/api";
import AidAssist from "@/components/AidAssist";
import NGONavbar from "@/components/NGONavbar";

export default function CreateImpactPostPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    content: "",
    images: []
  });
  const [campaigns, setCampaigns] = useState(null); // Not needed anymore
  const [loading, setLoading] = useState(false);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [error, setError] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files);
      
      // Check if files are images
      const imageFiles = files.filter(file => file.type.startsWith('image/'));
      
      if (imageFiles.length === 0) {
        setError("Please upload only image files");
        return;
      }
      
      // Check total images limit
      if (formData.images.length + imageFiles.length > 5) {
        setError("You can only upload a maximum of 5 photos");
        return;
      }
      
      // Create previews
      const newPreviews = imageFiles.map(file => URL.createObjectURL(file));
      setImagePreviews([...imagePreviews, ...newPreviews]);
      
      setFormData({ ...formData, images: [...formData.images, ...imageFiles] });
      setError(""); // Clear any previous error
    }
  };

  useEffect(() => {
    // Just verify user is NGO, no need to fetch campaigns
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
  }, [router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    
    // Check total images limit
    if (formData.images.length + files.length > 5) {
      setError("You can only upload a maximum of 5 photos");
      return;
    }
    
    // Create previews
    const newPreviews = files.map(file => URL.createObjectURL(file));
    setImagePreviews([...imagePreviews, ...newPreviews]);
    
    setFormData({ ...formData, images: [...formData.images, ...files] });
    setError(""); // Clear any previous error
  };

  const removeImage = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    
    // Revoke object URL to avoid memory leaks
    URL.revokeObjectURL(imagePreviews[index]);
    
    setFormData({ ...formData, images: newImages });
    setImagePreviews(newPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formDataToSend = new FormData();
      
      // Add form fields
      Object.keys(formData).forEach(key => {
        if (key !== 'images') {
          if (formData[key]) {
            formDataToSend.append(key, formData[key]);
          }
        }
      });

      // Add images
      formData.images.forEach((image, index) => {
        formDataToSend.append(`images`, image);
      });

      const response = await impactAPI.create(formDataToSend);
      
      if (response.success) {
        alert("Impact post created successfully!");
        router.push("/ngo/impact");
      } else {
        setError(response.message || "Failed to create impact post");
      }
    } catch (error) {
      console.error("Error creating impact post:", error);
      setError(error.message || "Failed to create impact post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-green-50">
      {/* Professional Shared Navbar */}
      <NGONavbar />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Share Your Impact</h1>
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Caption *
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                required
                rows={6}
                placeholder="Share what your NGO has accomplished with the donations..."
                className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition bg-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Upload Photos
              </label>
              <div 
                className={`border-2 ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-dashed border-gray-300'} rounded-xl p-8 text-center transition-colors`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="hidden"
                  id="images-upload"
                  disabled={formData.images.length >= 5}
                />
                <label
                  htmlFor="images-upload"
                  className={`cursor-pointer flex flex-col items-center ${formData.images.length >= 5 ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <svg className="w-12 h-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-gray-600 font-semibold mb-2">
                    {dragActive ? 'Drop photos here' : formData.images.length >= 5 ? 'Maximum 5 photos' : 'Click to upload or drag and drop'}
                  </span>
                  <span className="text-sm text-gray-500">PNG, JPG up to 5MB each • Max 5 photos</span>
                </label>
                
                {imagePreviews.length > 0 && (
                  <div className="mt-6">
                    <div className="text-sm text-gray-600 mb-3">{imagePreviews.length} photo(s) selected</div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                      {imagePreviews.map((preview, idx) => (
                        <div key={idx} className="relative group">
                          <img
                            src={preview}
                            alt={`Preview ${idx + 1}`}
                            className="w-full h-24 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(idx)}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                          <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                            #{idx + 1}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 px-6 py-3 border-2 border-green-600 text-green-600 rounded-xl font-semibold hover:bg-green-50 transition"
              >
                Cancel
              </button>
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition shadow-lg hover:shadow-xl disabled:opacity-50"
              >
                {loading ? "Posting..." : "Share Impact"}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>

      <AidAssist />
    </div>
  );
}

