"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { adminAPI } from "@/lib/api";
import AdminNavbar from "@/components/AdminNavbar";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminImpactPage() {
  const router = useRouter();
  const [impactPosts, setImpactPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Professional Modal State
  const [confirmingDelete, setConfirmingDelete] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData || JSON.parse(userData).role !== "admin") {
      router.push("/auth/login");
      return;
    }
    fetchImpactPosts();
  }, [router]);

  const fetchImpactPosts = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getImpactPosts();
      if (response.success && response.impactPosts) {
        const transformed = response.impactPosts.map((post) => ({
          id: post._id,
          content: post.content,
          organization: post.ngo?.organizationName || "Unknown NGO",
          ngoEmail: post.ngo?.email || "unknown@example.com",
          ngoVerified: post.ngo?.verified || false,
          images: post.images || [],
          likesCount: post.likesCount || 0,
          commentsCount: post.commentsCount || 0,
          createdAt: post.createdAt,
        }));
        setImpactPosts(transformed);
      }
    } catch (error) {
      toast.error("Failed to load impact posts from server");
    } finally {
      setLoading(false);
    }
  };

  const executeDelete = async () => {
    if (!confirmingDelete) return;

    try {
      const response = await adminAPI.deleteImpactPost(confirmingDelete.id);
      if (response.success) {
        setImpactPosts(impactPosts.filter((post) => post.id !== confirmingDelete.id));
        toast.success("Impact post deleted successfully");
      } else {
        toast.error(response.message || "Failed to delete");
      }
    } catch (error) {
      toast.error("Server error during deletion");
    } finally {
      setConfirmingDelete(null);
    }
  };

  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + "...";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  if (loading)
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
          <p>Loading impact posts...</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <AdminNavbar />
      <ToastContainer theme="dark" position="bottom-right" />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Manage Impact Posts</h1>
            <p className="text-gray-400">Monitor and manage impact posts created by NGOs</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-4 py-2 bg-gray-800 rounded-lg border border-gray-700">
              <span className="text-gray-400 text-sm">Total Posts: </span>
              <span className="text-white font-bold">{impactPosts.length}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {impactPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-xl"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-xl font-bold text-white">
                      {post.organization}
                    </h3>
                    {post.ngoVerified && (
                      <span className="bg-blue-900/30 text-blue-400 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-800 uppercase">
                        Verified NGO
                      </span>
                    )}
                  </div>
                  
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {truncateContent(post.content)}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-400 mb-3">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      {post.likesCount} Likes
                    </span>
                    <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      {post.commentsCount} Comments
                    </span>
                    <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {formatDate(post.createdAt)}
                    </span>
                  </div>

                  {post.images && post.images.length > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400">Images:</span>
                      <span className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">
                        {post.images.length} attached
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex lg:flex-col items-start lg:items-end gap-3">
                  <div className="text-xs text-gray-400">
                    {post.ngoEmail}
                  </div>
                  <button
                    onClick={() => setConfirmingDelete(post)}
                    className="px-5 py-2 bg-red-600/10 text-red-500 border border-red-600/20 rounded-xl hover:bg-red-600 hover:text-white transition-all font-bold text-sm"
                  >
                    Delete Post
                  </button>
                </div>
              </div>
            </motion.div>
          ))}

          {impactPosts.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-300 mb-2">No Impact Posts</h3>
              <p className="text-gray-500">No impact posts have been created by NGOs yet.</p>
            </div>
          )}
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
                Delete Impact Post?
              </h2>
              <p className="text-gray-400 mb-8">
                Are you sure you want to delete the impact post by{" "}
                <span className="text-white font-semibold">
                  {confirmingDelete.organization}
                </span>
                ? This action cannot be undone.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={executeDelete}
                  className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition"
                >
                  Delete Post
                </button>
                <button
                  onClick={() => setConfirmingDelete(null)}
                  className="px-6 py-3 bg-gray-700 text-gray-300 rounded-xl font-semibold hover:bg-gray-600 transition"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
