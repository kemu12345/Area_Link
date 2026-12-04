// Khalti Payment Routes - Clean and minimal
const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/auth");
const KhaltiService = require("../services/khaltiService");

// Initiate Khalti payment
router.post("/khalti", authenticate, async (req, res) => {
  try {
    const { campaignId, amount } = req.body;

    if (!campaignId || !amount) {
      return res.status(400).json({
        success: false,
        message: "Campaign ID and amount are required"
      });
    }

    const result = await KhaltiService.initiatePayment(campaignId, amount, req.user);
    res.json(result);

  } catch (error) {
    console.error("Payment initiation error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Payment initiation failed"
    });
  }
});

// Verify Khalti payment
router.post("/verify/:transactionId", async (req, res) => {
  try {
    const { transactionId } = req.params;
    const { pidx } = req.body;

    if (!pidx) {
      return res.status(400).json({
        success: false,
        message: "Missing pidx"
      });
    }

    const result = await KhaltiService.verifyPayment(transactionId, pidx, req.user || null);
    res.json(result);

  } catch (error) {
    console.error("Payment verification error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Payment verification failed"
    });
  }
});

module.exports = router;
