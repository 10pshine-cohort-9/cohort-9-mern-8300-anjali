
const express = require("express");
const db = require("../config/db");
const authenticate = require("../middleware/auth.middleware");

const router = express.Router();


// =====================================================
// CREATE NOTE
// POST /notes
// =====================================================

router.post("/", authenticate, async (req, res) => {
  try {
    const { title, content } = req.body;
    const userId = req.user.userId;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title is required",
      });
    }

    const [result] = await db.query(
      `INSERT INTO notes (user_id, title, content)
       VALUES (?, ?, ?)`,
      [userId, title.trim(), content || ""]
    );

    const [notes] = await db.query(
      `SELECT id, user_id, title, content, created_at, updated_at
       FROM notes
       WHERE id = ?`,
      [result.insertId]
    );

    return res.status(201).json({
      success: true,
      message: "Note created successfully",
      note: notes[0],
    });

  } catch (error) {
    console.error("Create note error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});


// =====================================================
// GET ALL NOTES
// GET /notes
// =====================================================

router.get("/", authenticate, async (req, res) => {
  try {
    const userId = req.user.userId;

    const [notes] = await db.query(
      `SELECT id, user_id, title, content, created_at, updated_at
       FROM notes
       WHERE user_id = ?
       ORDER BY updated_at DESC`,
      [userId]
    );

    return res.status(200).json({
      success: true,
      notes,
    });

  } catch (error) {
    console.error("Get notes error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});


// =====================================================
// GET SINGLE NOTE
// GET /notes/:id
// =====================================================

router.get("/:id", authenticate, async (req, res) => {
  try {
    const userId = req.user.userId;
    const noteId = req.params.id;

    const [notes] = await db.query(
      `SELECT id, user_id, title, content, created_at, updated_at
       FROM notes
       WHERE id = ? AND user_id = ?`,
      [noteId, userId]
    );

    if (notes.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    return res.status(200).json({
      success: true,
      note: notes[0],
    });

  } catch (error) {
    console.error("Get single note error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});


// =====================================================
// UPDATE NOTE
// PUT /notes/:id
// =====================================================

router.put("/:id", authenticate, async (req, res) => {
  try {
    const { title, content } = req.body;
    const userId = req.user.userId;
    const noteId = req.params.id;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title is required",
      });
    }

    const [result] = await db.query(
      `UPDATE notes
       SET title = ?, content = ?
       WHERE id = ? AND user_id = ?`,
      [
        title.trim(),
        content || "",
        noteId,
        userId,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    const [notes] = await db.query(
      `SELECT id, user_id, title, content, created_at, updated_at
       FROM notes
       WHERE id = ? AND user_id = ?`,
      [noteId, userId]
    );

    return res.status(200).json({
      success: true,
      message: "Note updated successfully",
      note: notes[0],
    });

  } catch (error) {
    console.error("Update note error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});


// =====================================================
// DELETE NOTE
// DELETE /notes/:id
// =====================================================

router.delete("/:id", authenticate, async (req, res) => {
  try {
    const userId = req.user.userId;
    const noteId = req.params.id;

    const [result] = await db.query(
      `DELETE FROM notes
       WHERE id = ? AND user_id = ?`,
      [noteId, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });

  } catch (error) {
    console.error("Delete note error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});


module.exports = router;
