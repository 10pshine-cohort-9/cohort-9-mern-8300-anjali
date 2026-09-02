const express = require("express");
const db = require("../config/db");
const authenticate = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/me", authenticate, async (req, res) => {
  try {
    const userId = req.user.userId;

    const [users] = await db.query(
      "SELECT id, name, email, created_at FROM users WHERE id = ?",
      [userId]
    );

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user: users[0],
    });
  } catch (error) {
    console.error("Get current user error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

module.exports = router;