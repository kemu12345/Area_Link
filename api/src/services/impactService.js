// Impact service - handles all impact post business logic
const ImpactPost = require("../models/ImpactPost");
const {
  createLikeNotification,
  createCommentNotification,
} = require("./notificationService");
const { deleteImpactImages } = require("../utils/fileUtil");
const fs = require("fs");

// Get all impact posts for donors (public view)
const getAllImpactPosts = async (search, ngoId) => {
  try {
    const query = {};

    if (ngoId) {
      query.ngo = ngoId;
    }

    let impactPosts = await ImpactPost.find(query)
      .populate("ngo", "organizationName email verified")
      .populate("likes.user", "name firstName lastName")
      .populate("comments.user", "name firstName lastName")
      .sort({ createdAt: -1 });

    // Apply text search if provided
    if (search) {
      impactPosts = impactPosts.filter(
        (post) =>
          post.content.toLowerCase().includes(search.toLowerCase()) ||
          post.ngo.organizationName
            .toLowerCase()
            .includes(search.toLowerCase()),
      );
    }

    return {
      success: true,
      impactPosts,
    };
  } catch (error) {
    console.error("Get impact posts error:", error);
    throw new Error("Error fetching impact posts");
  }
};

// Get impact posts for specific NGO (NGO's own posts)
const getNGOImpactPosts = async (ngoId) => {
  try {
    const impactPosts = await ImpactPost.find({ ngo: ngoId })
      .populate("likes.user", "name firstName lastName")
      .populate("comments.user", "name firstName lastName")
      .sort({ createdAt: -1 });

    return {
      success: true,
      impactPosts,
    };
  } catch (error) {
    console.error("Get NGO impact posts error:", error);
    throw new Error("Error fetching NGO impact posts");
  }
};

// Get single impact post by ID
const getImpactPostById = async (id) => {
  try {
    const impactPost = await ImpactPost.findById(id)
      .populate("ngo", "organizationName email verified")
      .populate("likes.user", "name firstName lastName")
      .populate("comments.user", "name firstName lastName");

    if (!impactPost) {
      throw new Error("Impact post not found");
    }

    return {
      success: true,
      impactPost,
    };
  } catch (error) {
    console.error("Get impact post error:", error);
    throw error;
  }
};

// Validate NGO permissions for impact post operations
const validateNGOPermissions = (user) => {
  if (user.role !== "ngo") {
    throw new Error("Only NGOs can create impact posts");
  }

  if (!user.isVerified) {
    throw new Error(
      "Your NGO account must be verified by admin to create impact posts. Please wait for verification.",
    );
  }
};

// Process impact post images - save file paths instead of base64
const processImpactImages = async (files) => {
  if (!files || files.length === 0) {
    return [];
  }

  const imagePaths = files.map((file) => {
    // Return the relative path that can be accessed via API
    return `/uploads/impact/${file.filename}`;
  });

  return imagePaths;
};

// Prepare impact post data
const prepareImpactData = (userId, impactData, images) => {
  return {
    ngo: userId,
    content: impactData.content,
    images: images,
  };
};

// Create new impact post
const createImpactPost = async (userId, impactData, imageFiles) => {
  try {
    // Process images
    const images = await processImpactImages(imageFiles);

    // Prepare data
    const impactDataToSave = prepareImpactData(userId, impactData, images);

    // Create impact post
    const impactPost = new ImpactPost(impactDataToSave);
    const savedImpactPost = await impactPost.save();
    await savedImpactPost.populate([
      { path: "ngo", select: "organizationName email verified" },
    ]);

    return {
      success: true,
      message: "Impact post created successfully!",
      impactPost: savedImpactPost,
    };
  } catch (error) {
    console.error("Create impact post error:", error);
    throw error;
  }
};

// Check if user can update/delete impact post
const checkImpactPostOwnership = async (postId, userId, userRole) => {
  const impactPost = await ImpactPost.findById(postId);

  if (!impactPost) {
    throw new Error("Impact post not found");
  }

  // Check permissions
  if (userRole !== "admin" && impactPost.ngo.toString() !== userId.toString()) {
    throw new Error("Not authorized to modify this impact post");
  }

  return impactPost;
};

// Update impact post
const updateImpactPost = async (
  postId,
  userId,
  userRole,
  updateData,
  imageFiles,
) => {
  try {
    // Check ownership
    const impactPost = await checkImpactPostOwnership(postId, userId, userRole);

    // For impact posts, we only allow updating content, not images
    // Images should remain as they were originally uploaded
    const dataToUpdate = {
      content: updateData.content,
    };

    // Update impact post
    const updatedImpactPost = await ImpactPost.findByIdAndUpdate(
      postId,
      dataToUpdate,
      { new: true, runValidators: true },
    ).populate([
      { path: "ngo", select: "organizationName email verified" },
      { path: "likes.user", select: "name firstName lastName" },
      { path: "comments.user", select: "name firstName lastName" },
    ]);

    return {
      success: true,
      message: "Impact post updated successfully",
      impactPost: updatedImpactPost,
    };
  } catch (error) {
    console.error("Update impact post error:", error);
    throw error;
  }
};

// Delete impact post
const deleteImpactPost = async (postId, userId, userRole) => {
  try {
    // Check ownership and get post details
    const impactPost = await checkImpactPostOwnership(postId, userId, userRole);

    // Delete images from filesystem
    if (impactPost.images && impactPost.images.length > 0) {
      await deleteImpactImages(impactPost.images);
    }

    // Delete impact post
    await ImpactPost.findByIdAndDelete(postId);

    return {
      success: true,
      message: "Impact post deleted successfully",
    };
  } catch (error) {
    console.error("Delete impact post error:", error);
    throw error;
  }
};

// Like/unlike impact post
const toggleLikeImpactPost = async (postId, userId) => {
  try {
    const impactPost = await ImpactPost.findById(postId);
    if (!impactPost) {
      throw new Error("Impact post not found");
    }

    const existingLikeIndex = impactPost.likes.findIndex(
      (like) => like.user.toString() === userId.toString(),
    );

    if (existingLikeIndex > -1) {
      // Unlike
      impactPost.likes.splice(existingLikeIndex, 1);
      impactPost.likesCount = Math.max(0, impactPost.likesCount - 1);
    } else {
      // Like
      impactPost.likes.push({ user: userId });
      impactPost.likesCount += 1;

      // Create notification for NGO (only when liking, not unliking)
      try {
        await createLikeNotification(impactPost.ngo, postId, userId);
      } catch (notificationError) {
        console.error("Failed to create like notification:", notificationError);
        // Don't fail the like operation if notification fails
      }
    }

    await impactPost.save();
    await impactPost.populate("likes.user", "name firstName lastName");

    return {
      success: true,
      message: existingLikeIndex > -1 ? "Post unliked" : "Post liked",
      liked: existingLikeIndex === -1,
      likesCount: impactPost.likesCount,
      likes: impactPost.likes,
    };
  } catch (error) {
    console.error("Toggle like error:", error);
    throw error;
  }
};

// Add comment to impact post
const addCommentToImpactPost = async (postId, userId, content) => {
  try {
    const impactPost = await ImpactPost.findById(postId);
    if (!impactPost) {
      throw new Error("Impact post not found");
    }

    impactPost.comments.push({ user: userId, content });
    impactPost.commentsCount += 1;

    // Create notification for NGO
    try {
      await createCommentNotification(impactPost.ngo, postId, userId);
    } catch (notificationError) {
      console.error(
        "Failed to create comment notification:",
        notificationError,
      );
      // Don't fail the comment operation if notification fails
    }

    await impactPost.save();
    await impactPost.populate("comments.user", "name firstName lastName");

    const newComment = impactPost.comments[impactPost.comments.length - 1];

    return {
      success: true,
      message: "Comment added successfully",
      comment: newComment,
      commentsCount: impactPost.commentsCount,
    };
  } catch (error) {
    console.error("Add comment error:", error);
    throw error;
  }
};

// Delete comment from impact post
const deleteCommentFromImpactPost = async (
  postId,
  commentId,
  userId,
  userRole,
) => {
  try {
    const impactPost = await ImpactPost.findById(postId);
    if (!impactPost) {
      throw new Error("Impact post not found");
    }

    const comment = impactPost.comments.id(commentId);
    if (!comment) {
      throw new Error("Comment not found");
    }

    // Check permissions (user can delete their own comment, NGO can delete any comment on their post, admin can delete any comment)
    const canDelete =
      comment.user.toString() === userId.toString() ||
      impactPost.ngo.toString() === userId.toString() ||
      userRole === "admin";

    if (!canDelete) {
      throw new Error("Not authorized to delete this comment");
    }

    impactPost.comments.pull(commentId);
    impactPost.commentsCount = Math.max(0, impactPost.commentsCount - 1);

    await impactPost.save();

    return {
      success: true,
      message: "Comment deleted successfully",
      commentsCount: impactPost.commentsCount,
    };
  } catch (error) {
    console.error("Delete comment error:", error);
    throw error;
  }
};

module.exports = {
  getAllImpactPosts,
  getNGOImpactPosts,
  getImpactPostById,
  validateNGOPermissions,
  createImpactPost,
  updateImpactPost,
  deleteImpactPost,
  toggleLikeImpactPost,
  addCommentToImpactPost,
  deleteCommentFromImpactPost,
};
