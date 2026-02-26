const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth.middleware");
const flashcardController = require("../controller/flashcard.controller");

const multer = require("multer");


const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Create flashcard (with image)
router.post("/", auth, upload.single("image"), flashcardController.createFlashcard);

// Get all flashcards
router.get("/", flashcardController.getAllFlashcards);

// Get logged in user flashcards
router.get("/my", auth, flashcardController.getUserFlashcards);

//  Delete
router.delete("/:id", auth, flashcardController.deleteFlashcard);

module.exports = router;