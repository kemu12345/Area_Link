// Donation routes - Get user donations
const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/auth");
const Donation = require("../models/Donation");
const Campaign = require("../models/Campaign");

// GET /api/donations/user - Get user's donations
router.get("/user", authenticate, async (req, res) => {
  try {
    const userId = req.user._id;
    
    // Get user's donations with campaign and NGO details
    const donations = await Donation.find({ donor: userId })
      .populate({
        path: 'campaign',
        populate: {
          path: 'ngo',
          select: 'organizationName'
        }
      })
      .sort({ createdAt: -1 });

    // Transform donations for frontend
    const transformedDonations = donations.map(donation => ({
      id: donation._id,
      campaign: donation.campaign?.title || "Unknown Campaign",
      organization: donation.campaign?.ngo?.organizationName || "Unknown Organization",
      amount: donation.amount,
      date: new Date(donation.createdAt).toLocaleDateString(),
      status: donation.status,
      paymentMethod: donation.paymentMethod
    }));

    res.json({
      success: true,
      donations: transformedDonations
    });

  } catch (error) {
    console.error("Get user donations error:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching donations"
    });
  }
});

module.exports = router;
