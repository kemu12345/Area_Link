"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { impactAPI } from "@/lib/api";
import AidAssist from "@/components/AidAssist";
import DonorNavbar from "@/components/DonorNavbar";

export default function StoriesPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedNgo, setSelectedNgo] = useState("");
  const [commentInputs, setCommentInputs] = useState({});
  const [showComments, setShowComments] = useState({});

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
    fetchStories();
  }, [router]);

  const fetchStories = async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (selectedNgo) params.ngoId = selectedNgo;

      const response = await impactAPI.getAll(params);
      if (response.success) {
        // Check if current user has liked each post
        const storiesWithLikeStatus = response.impactPosts.map(story => ({
          ...story,
          isLiked: story.likes?.some(like => like.user._id === JSON.parse(localStorage.getItem("user"))._id) || false
        }));
        setStories(storiesWithLikeStatus);
      }
    } catch (error) {
      console.error("Error fetching stories:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStories();
  }, [search, selectedNgo]);

  // Real-time polling for updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (!search && !selectedNgo) {
        // Only auto-refresh when no filters are applied
        fetchStories();
      }
    }, 30000); // Poll every 30 seconds

    return () => clearInterval(interval);
  }, [search, selectedNgo]);

  const handleLike = async (postId) => {
    try {
      const response = await impactAPI.toggleLike(postId);
      if (response.success) {
        setStories(stories.map(story => 
          story._id === postId 
            ? { 
                ...story, 
                likesCount: response.likesCount,
                isLiked: response.liked,
                likes: response.likes
              }
            : story
        ));
      }
    } catch (error) {
      console.error("Error liking post:", error);
    }
  };

  const handleComment = async (postId) => {
    const content = commentInputs[postId];
    if (!content || content.trim() === "") return;

    try {
      const response = await impactAPI.addComment(postId, content.trim());
      if (response.success) {
        setStories(stories.map(story => 
          story._id === postId 
            ? { 
                ...story, 
                commentsCount: response.commentsCount,
                comments: [...(story.comments || []), response.comment]
              }
            : story
        ));
        setCommentInputs({ ...commentInputs, [postId]: "" });
      }
    } catch (error) {
      console.error("Error adding comment:", error);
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

  const getUniqueNgos = () => {
    const ngos = [...new Map(stories.filter(story => story && story.ngo).map(story => [story.ngo._id, story.ngo])).values()];
    return ngos;
  };

  const toggleComments = (postId) => {
    setShowComments(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading impact stories...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <DonorNavbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-12">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Impact Stories</h1>
            <p className="text-xl opacity-90">
              See how your donations are making a real difference in people's lives.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search Stories</label>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by content or NGO..."
                className="w-full rounded-lg border-2 border-gray-400 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-black placeholder-gray-700 shadow-lg outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by NGO</label>
              <select
                value={selectedNgo}
                onChange={(e) => setSelectedNgo(e.target.value)}
                className="w-full rounded-lg border-2 border-gray-400 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-black shadow-lg outline-none"
              >
                <option value="">All NGOs</option>
                {getUniqueNgos().map((ngo) => (
                  <option key={ngo._id} value={ngo._id}>
                    {ngo.organizationName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Stories Feed */}
        <AnimatePresence>
          {stories.length > 0 ? (
            stories.filter(story => story && story.ngo).map((story) => (
              <motion.div
                key={story._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6"
              >
                {/* Post Header */}
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {story.ngo?.organizationName?.charAt(0) || "N"}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">
                        {story.ngo?.organizationName || "Unknown NGO"}
                      </div>
                      <div className="text-sm text-gray-500">
                        {formatDate(story.createdAt)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Post Content */}
                <div className="p-4">
                  <p className="text-gray-700 whitespace-pre-wrap mb-4">{story.content}</p>
                  
                  {/* Images */}
                  {story.images && story.images.length > 0 && (
                    <div className={`grid gap-2 mb-4 ${
                      story.images.length === 1 ? 'grid-cols-1' :
                      story.images.length === 2 ? 'grid-cols-2' :
                      'grid-cols-3'
                    }`}>
                      {story.images.map((image, idx) => (
                        <div key={idx} className={`relative ${
                          story.images.length === 1 ? 'col-span-1' :
                          story.images.length === 2 && idx === 0 ? 'col-span-2 row-span-2' :
                          story.images.length === 3 && idx === 0 ? 'col-span-2 row-span-2' :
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
                        {story.likes && story.likes.slice(0, 3).map((like, idx) => (
                          <div
                            key={idx}
                            className="w-6 h-6 bg-red-500 rounded-full border-2 border-white flex items-center justify-center"
                          >
                            <span className="text-white text-xs font-semibold">
                              {like.user?.name?.charAt(0) || "D"}
                            </span>
                          </div>
                        ))}
                      </div>
                      {story.likesCount > 0 && (
                        <span className="text-sm text-gray-600 ml-2">
                          {story.likesCount} {story.likesCount === 1 ? 'like' : 'likes'}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      {story.commentsCount > 0 && (
                        <button 
                          onClick={() => toggleComments(story._id)}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {story.commentsCount} {story.commentsCount === 1 ? 'comment' : 'comments'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-around mt-3 pt-3 border-t border-gray-100">
                    <button
                      onClick={() => handleLike(story._id)}
                      className={`flex items-center space-x-2 transition-colors ${
                        story.isLiked ? 'text-red-600' : 'text-gray-600 hover:text-red-600'
                      }`}
                    >
                      <svg className="w-6 h-6" fill={story.isLiked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      <span>{story.isLiked ? 'Liked' : 'Like'}</span>
                    </button>
                    <button 
                      onClick={() => toggleComments(story._id)}
                      className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors"
                    >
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

                  {/* Comments Section */}
                  {showComments[story._id] && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-gray-100"
                    >
                      {/* Existing Comments */}
                      {story.comments && story.comments.length > 0 && (
                        <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                          {story.comments.map((comment) => (
                            <div key={comment._id} className="flex space-x-3">
                              <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center flex-shrink-0">
                                <span className="text-white text-xs font-semibold">
                                  {comment.user?.name?.charAt(0) || "D"}
                                </span>
                              </div>
                              <div className="flex-1">
                                <div className="bg-gray-100 rounded-lg p-3">
                                  <div className="font-semibold text-sm text-gray-900">
                                    {comment.user?.name || "Donor"}
                                  </div>
                                  <p className="text-gray-700 text-sm">{comment.content}</p>
                                </div>
                                <div className="text-xs text-gray-500 mt-1">
                                  {formatDate(comment.createdAt)}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Add Comment */}
                      <div className="flex space-x-3">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs font-semibold">
                            {user?.name?.charAt(0) || "D"}
                          </span>
                        </div>
                        <div className="flex-1 flex space-x-2">
                          <input
                            type="text"
                            value={commentInputs[story._id] || ""}
                            onChange={(e) => setCommentInputs({ ...commentInputs, [story._id]: e.target.value })}
                            placeholder="Write a comment..."
                            className="flex-1 rounded-full border-2 border-gray-400 px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-black placeholder-gray-700 shadow-lg outline-none"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                handleComment(story._id);
                              }
                            }}
                          />
                          <button
                            onClick={() => handleComment(story._id)}
                            className="bg-blue-600 text-white rounded-full px-4 py-2 text-sm font-semibold hover:bg-blue-700 transition-colors"
                          >
                            Post
                          </button>
                        </div>
                      </div>
                    </motion.div>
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
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No impact stories yet</h3>
              <p className="text-gray-500">NGOs haven't shared any impact updates yet. Check back later!</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AidAssist />
    </div>
  );
}

