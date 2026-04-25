const express = require("express");
const { body, validationResult } = require("express-validator");
const Notes = require("../models/Notes");
const authenticateToken = require("../middleware/auth");

const router = express.Router();



//get all from all users
// Get notes from all users (public/admin)
router.get("/allusers", async (req, res) => {
  try {
    const notes = await Notes.find(); // no user filter
    res.json(notes);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error");
  }
});


// GET all notes (protected)
router.get("/", authenticateToken, async (req, res) => {
  try {
    const userNotes = await Notes.find({ user: req.user.id });
    res.json(userNotes);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});



// POST create a new note (protected)
router.post(
  "/",
  authenticateToken,
  [
    body("title")
      .isLength({ min: 5 })
      .withMessage("Title must be at least 5 characters long"),
    body("description")
      .isLength({ min: 5 })
      .withMessage("Description must be at least 5 characters long"),
    body("tag")
      .optional()
      .isLength({ min: 3 })
      .withMessage("Tag must be at least 3 characters long"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, tag } = req.body;

    try {
      const note = await Notes.create({
        title,
        description,
        tag,
        user: req.user.id,  // ✅ ObjectId reference
        name: req.user.name // ✅ store users name for convenience
      });

      res.status(201).json(note);
    } catch (err) {
      console.error(err.message);
      res.status(500).send("Server Error");
    }
  }
);
router.put(
  "/:id",
  authenticateToken,

  async (req, res) => {
    const { title, description, tag } = req.body;
    console.log(req.body)
    try {
      // Build updated note object
      const newNote = {};
      if (title) newNote.title = title;
      if (description) newNote.description = description;
      if (tag) newNote.tag = tag;
      console.log(newNote)
      // Find note by ID
      let note = await Notes.findById(req.params.id);
      if (!note) {
        return res.status(404).json({ error: "Note not found" });
      }

      // Ensure the user owns this note
      if (note.user.toString() !== req.user.id) {
        return res.status(401).json({ error: "Not authorized" });
      }

      // Update note
      note = await Notes.findByIdAndUpdate(
        req.params.id,
        { $set: newNote },
        { new: true } // return updated doc
      );

      res.json(note);
    } catch (err) {
      console.error(err.message);
      res.status(500).send("Server Error");
    }
  }
);
// DELETE user by ID (protected)
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const deletedUser = await Notes.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json({ message: "User deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete user" });
  }
});
module.exports = router;
