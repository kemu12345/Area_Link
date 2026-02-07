const express = require("express");
const router = express.Router();
const Donation = require("../models/Donation");
const Campaign = require("../models/Campaign");
const authenticate = require("../middleware/auth");

// POST /api/donations - Create donation
router.post("/", authenticate, async (req, res) => {
  try {
    const { campaignId, amount, paymentMethod, paymentId } = req.body;

    if (!campaignId || !amount || !paymentMethod || !paymentId) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const campaign = await Campaign.findById(campaignId);
    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    if (campaign.status !== "Active") {
      return res.status(400).json({
        success: false,
        message: "Campaign is not active",
      });
    }

    const donation = new Donation({
      donor: req.user._id,
      campaign: campaignId,
      amount: parseInt(amount),
      paymentMethod,
      paymentId,
      status: "Completed",
      donorName: req.user.name || req.user.organizationName,
      donorEmail: req.user.email,
    });

    await donation.save();

    // Update campaign raised amount and donor count
    campaign.raised += parseInt(amount);
    campaign.donors += 1;
    await campaign.save();

    res.status(201).json({
      success: true,
      message: "Donation recorded successfully",
      donation,
    });
  } catch (error) {
    console.error("Create donation error:", error);
    res.status(500).json({
      success: false,
      message: "Error processing donation",
    });
  }
});

// GET /api/donations/user/:userId - Get user's donations
router.get("/user/:userId", authenticate, async (req, res) => {
  try {
    // Check if user is viewing their own donations or is admin
    if (
      req.user._id.toString() !== req.params.userId &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    const donations = await Donation.find({ donor: req.params.userId })
      .populate("campaign", "title organizationName")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      donations,
    });
  } catch (error) {
    console.error("Get donations error:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching donations",
    });
  }
});

// GET /api/donations/campaign/:campaignId - Get campaign donations (NGO or Admin)
router.get("/campaign/:campaignId", authenticate, async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.campaignId);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: "Campaign not found",
      });
    }

    // Check if user is NGO owner or admin
    if (
      req.user.role !== "admin" &&
      campaign.ngo.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    const donations = await Donation.find({ campaign: req.params.campaignId })
      .populate("donor", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      donations,
    });
  } catch (error) {
    console.error("Get campaign donations error:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching donations",
    });
  }
});

module.exports = router;

