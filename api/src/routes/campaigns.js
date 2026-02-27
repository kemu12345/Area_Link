// Campaign routes - defines API endpoints for campaigns
const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/auth");
const { campaignUpload } = require("../middleware/upload");
const {
  getAllCampaignsController,
  getCampaignByIdController,
  createCampaignController,
  updateCampaignController,
  deleteCampaignController,
  getMyStatsController,
} = require("../controllers/campaignController");

// GET /api/campaigns - Get all campaigns (public)
router.get("/", getAllCampaignsController);

// GET /api/campaigns/my-stats - Get NGO's statistics
router.get("/my-stats", authenticate, getMyStatsController);

// GET /api/campaigns/:id - Get single campaign
router.get("/:id", getCampaignByIdController);

// POST /api/campaigns - Create campaign (NGO only)
router.post("/", authenticate, campaignUpload.single("image"), createCampaignController);

// PUT /api/campaigns/:id - Update campaign (NGO owner or Admin)
router.put("/:id", authenticate, campaignUpload.single("image"), updateCampaignController);

// DELETE /api/campaigns/:id - Delete campaign
router.delete("/:id", authenticate, deleteCampaignController);

module.exports = router;

