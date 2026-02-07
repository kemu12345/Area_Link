// Impact routes - defines API endpoints for impact posts
const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/auth");
const { impactUpload } = require("../middleware/upload");
const {
  getAllImpactPostsController,
  getMyImpactPostsController,
  getImpactPostByIdController,
  createImpactPostController,
  updateImpactPostController,
  deleteImpactPostController,
  toggleLikeImpactPostController,
  addCommentToImpactPostController,
  deleteCommentFromImpactPostController,
} = require("../controllers/impactController");

// GET /api/impact - Get all impact posts (public for donors)
router.get("/", getAllImpactPostsController);

// GET /api/impact/my-posts - Get NGO's own impact posts (NGO only)
router.get("/my-posts", authenticate, getMyImpactPostsController);

// GET /api/impact/:id - Get single impact post
router.get("/:id", getImpactPostByIdController);

// POST /api/impact - Create impact post (NGO only)
router.post("/", authenticate, impactUpload.array("images", 5), createImpactPostController);

// PUT /api/impact/:id - Update impact post (NGO owner or Admin) - Content only
router.put("/:id", authenticate, updateImpactPostController);

// DELETE /api/impact/:id - Delete impact post
router.delete("/:id", authenticate, deleteImpactPostController);

// POST /api/impact/:id/like - Toggle like on impact post
router.post("/:id/like", authenticate, toggleLikeImpactPostController);

// POST /api/impact/:id/comments - Add comment to impact post
router.post("/:id/comments", authenticate, addCommentToImpactPostController);

// DELETE /api/impact/:postId/comments/:commentId - Delete comment from impact post
router.delete("/:postId/comments/:commentId", authenticate, deleteCommentFromImpactPostController);

module.exports = router;
