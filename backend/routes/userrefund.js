const express = require("express");
const router = express.Router();
const User = require("../models/user");

// GET /api/user/:id - get user info by ID
router.get("/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId).select("email walletBalance");
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // return user email and wallet balance (convert to dollars if stored in cents)
    res.json({
      email: user.email,
      walletBalance: user.walletBalance, // assuming stored as dollars
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
