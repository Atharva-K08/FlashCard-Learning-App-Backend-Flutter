const {
  createFlashcardSrv,
  getAllFlashcardsSrv,
  getUserFlashcardsSrv,
  deleteFlashcardSrv,
} = require("../services/flashcard.service");

// CREATE
module.exports.createFlashcard = async (req, res, next) => {
  try {
    const { title, subject, description } = req.body;

    const flashcard = await createFlashcardSrv({
      userId: req.user.id,
      title,
      subject,
      description,
      image: req.file ? req.file.filename : "",
    });

    res.status(201).json({
      success: true,
      message: "Flashcard created",
      flashcard,
    });
  } catch (err) {
    next(err);
  }
};

//GET ALL
module.exports.getAllFlashcards = async (req, res, next) => {
  try {
    const flashcards = await getAllFlashcardsSrv();

    res.status(200).json({
      success: true,
      flashcards,
    });
  } catch (err) {
    next(err);
  }
};

// GET USER FLASHCARDS
module.exports.getUserFlashcards = async (req, res, next) => {
  try {
    const flashcards = await getUserFlashcardsSrv(req.user.id);

    res.status(200).json({
      success: true,
      flashcards,
    });
  } catch (err) {
    next(err);
  }
};

// DELETE
module.exports.deleteFlashcard = async (req, res, next) => {
  try {
    await deleteFlashcardSrv(req.params.id);

    res.status(200).json({
      success: true,
      message: "Flashcard deleted",
    });
  } catch (err) {
    next(err);
  }
};