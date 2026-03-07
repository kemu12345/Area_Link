"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { impactAPI } from "@/lib/api";
import AidAssist from "@/components/AidAssist";
import NGONavbar from "@/components/NGONavbar";

export default function NGOImpactFeedPage() {
  const router = useRouter();
  const [impactPosts, setImpactPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [editingPost, setEditingPost] = useState(null);
  const [editContent, setEditContent] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null);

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
    
    setUser(user);
    fetchImpactPosts();
  }, [router]);

  // Real-time polling for updates
  useEffect(() => {
    const interval = setInterval(() => {
      fetchImpactPosts();
    }, 30000); // Poll every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const fetchImpactPosts = async () => {
    try {
      const userData = localStorage.getItem("user");
      if (!userData || JSON.parse(userData).role !== "ngo") {
        router.push("/auth/login");
        return;
      }

      const response = await impactAPI.getMyPosts();
      if (response.success) {
        setImpactPosts(response.impactPosts);
      } else {
        setError(response.message || "Failed to load impact posts");
      }
    } catch (error) {
      console.error("Error fetching impact posts:", error);
      setError("Failed to load impact posts");
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      const response = await impactAPI.delete(postId);
      if (response.success) {
        setImpactPosts(impactPosts.filter(post => post._id !== postId));
        setDeleteConfirm(null);
        alert("Impact post deleted successfully");
      } else {
        setError(response.message || "Failed to delete impact post");
      }
    } catch (error) {
      console.error("Error deleting impact post:", error);
      setError("Failed to delete impact post");
    }
  };

  const handleEditPost = (post) => {
    setEditingPost(post._id);
    setEditContent(post.content);
  };

  const handleSaveEdit = async (postId) => {
    try {
      const response = await impactAPI.update(postId, editContent);
      if (response.success) {
        setImpactPosts(impactPosts.map(post => 
          post._id === postId 
            ? { ...post, content: editContent }
            : post
        ));
        setEditingPost(null);
        setEditContent("");
        alert("Impact post updated successfully");
      } else {
        setError(response.message || "Failed to update impact post");
      }
    } catch (error) {
      console.error("Error updating impact post:", error);
      setError("Failed to update impact post");
    }
  };

  const formatDate = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading impact posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NGONavbar />

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Create Post Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6"
        >
          <div className="flex items-center space-x-3">
            {/* Profile Picture */}
            {user?.profilePicture ? (
              <img
                src={user.profilePicture}
                alt="Profile"
                className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
              />
            ) : (
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-lg">
                  {user?.organizationName?.charAt(0) || "N"}
                </span>
              </div>
            )}
            <Link
              href="/ngo/impact/create"
              className="flex-1 bg-gray-100 hover:bg-gray-200 rounded-full px-4 py-3 text-gray-600 hover:text-gray-800 transition-colors cursor-pointer"
            >
              Share your impact update...
            </Link>
          </div>
        </motion.div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {/* Impact Posts Feed */}
        <AnimatePresence>
          {impactPosts.length > 0 ? (
            impactPosts.map((post) => (
              <motion.div
                key={post._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`bg-white rounded-xl shadow-sm border border-gray-200 mb-6 ${
                  editingPost === post._id ? 'p-6' : ''
                }`}
              >
                {/* Delete Confirmation Modal */}
                {deleteConfirm === post._id && (
                  <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-md flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-6 max-w-md mx-4">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        Are you sure you want to delete this impact post?
                      </h3>
                      <p className="text-gray-600 mb-6">
                        This action cannot be undone. All likes and comments on this post will be permanently deleted.
                      </p>
                      <div className="flex gap-3 justify-end">
                        <button
                          onClick={() => setDeleteConfirm(null)}
                          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                        >
                          No, Keep Post
                        </button>
                        <button
                          onClick={() => handleDeletePost(post._id)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                        >
                          Yes, Delete Post
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Post Header */}
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {/* Profile Picture */}
                      {user?.profilePicture ? (
                        <img
                          src={user.profilePicture}
                          alt="Profile"
                          className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold">
                            {user?.organizationName?.charAt(0) || "N"}
                          </span>
                        </div>
                      )}
                      <div>
                        <div className="font-semibold text-gray-900">
                          {user?.organizationName || "Your NGO"}
                        </div>
                        <div className="text-sm text-gray-500">
                          {formatDate(post.createdAt)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEditPost(post)}
                        className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(post._id)}
                        className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Post Content */}
                <div className="p-4">
                  {editingPost === post._id ? (
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Edit Impact Post</h3>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Update Caption</label>
                        <textarea
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          placeholder="Share your impact story..."
                          rows={6}
                          className="w-full px-4 py-3 border-2 border-gray-400 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-black placeholder-gray-700 shadow-lg outline-none resize-vertical"
                        />
                        <p className="text-sm text-gray-500 mt-2">
                          Note: Images cannot be changed. Only the caption can be updated.
                        </p>
                      </div>
                      
                      {/* Show existing images */}
                      {post.images && post.images.length > 0 && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Current Images</label>
                          <div className={`grid gap-2 ${
                            post.images.length === 1 ? 'grid-cols-1' :
                            post.images.length === 2 ? 'grid-cols-2' :
                            'grid-cols-3'
                          }`}>
                            {post.images.map((image, idx) => (
                              <div key={idx} className={`relative ${
                                post.images.length === 1 ? 'col-span-1' :
                                post.images.length === 2 && idx === 0 ? 'col-span-2 row-span-2' :
                                post.images.length === 3 && idx === 0 ? 'col-span-2 row-span-2' :
                                ''
                              }`}>
                                <img
                                  src={`http://localhost:5000${image}`}
                                  alt={`Impact image ${idx + 1}`}
                                  className="w-full h-full object-cover rounded-lg opacity-75"
                                  style={{ minHeight: '150px' }}
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      <div className="flex gap-3 justify-end">
                        <button
                          onClick={() => {
                            setEditingPost(null);
                            setEditContent("");
                          }}
                          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveEdit(post._id)}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                        >
                          Save Changes
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-gray-700 whitespace-pre-wrap mb-4">{post.content}</p>
                      
                      {/* Images */}
                      {post.images && post.images.length > 0 && (
                        <div className={`grid gap-2 mb-4 ${
                          post.images.length === 1 ? 'grid-cols-1' :
                          post.images.length === 2 ? 'grid-cols-2' :
                          'grid-cols-3'
                        }`}>
                          {post.images.map((image, idx) => (
                            <div key={idx} className={`relative ${
                              post.images.length === 1 ? 'col-span-1' :
                              post.images.length === 2 && idx === 0 ? 'col-span-2 row-span-2' :
                              post.images.length === 3 && idx === 0 ? 'col-span-2 row-span-2' :
                              ''
                            }`}>
                              <img
                                src={`http://localhost:5000${image}`}
                                alt={`Impact image ${idx + 1}`}
                                className="w-full h-full object-cover rounded-lg"
                                style={{ minHeight: '200px' }}
                              />
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Engagement Bar */}
                      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <div className="flex items-center space-x-1">
                          <div className="flex -space-x-1">
                            {post.likes && post.likes.slice(0, 3).map((like, idx) => (
                              <div
                                key={idx}
                                className="w-6 h-6 bg-red-500 rounded-full border-2 border-white flex items-center justify-center"
                              >
                                {like.user?.profilePicture ? (
                                  <img
                                    src={like.user.profilePicture}
                                    alt="Profile"
                                    className="w-full h-full rounded-full object-cover"
                                  />
                                ) : (
                                  <span className="text-white text-xs font-semibold">
                                    {like.user?.name?.charAt(0) || "D"}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                          {post.likesCount > 0 && (
                            <span className="text-sm text-gray-600 ml-2">
                              {post.likesCount} {post.likesCount === 1 ? 'like' : 'likes'}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          {post.commentsCount > 0 && (
                            <span>{post.commentsCount} {post.commentsCount === 1 ? 'comment' : 'comments'}</span>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center justify-around mt-3 pt-3 border-t border-gray-100">
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                          <span>Like</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                          <span>Comment</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m9.032 4.026a9.001 9.001 0 01-7.432 0m9.032-4.026A9.001 9.001 0 0112 3c-4.474 0-8.268 3.12-9.032 7.326m0 0A9.001 9.001 0 0012 21c4.474 0 8.268-3.12 9.032-7.326" />
                          </svg>
                          <span>Share</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center"
            >
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No impact posts yet</h3>
              <p className="text-gray-500 mb-6">Share your first impact update to show donors the difference they're making</p>
              <Link
                href="/ngo/impact/create"
                className="inline-block px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
              >
                Share Your First Impact
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AidAssist />
    </div>
  );
}

