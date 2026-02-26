const flashcardModel = require("../model/flashcard.model");


// Create Flashcard
module.exports.createFlashcardSrv = async (data) => {
  return await flashcardModel.create(data);
};

// Get All Flashcards
module.exports.getAllFlashcardsSrv = async () => {
  return await flashcardModel.find().populate("userId", "name email");
};

// Get Flashcards by User
module.exports.getUserFlashcardsSrv = async (userId) => {
  return await flashcardModel.find({ userId });
};

// Delete Flashcard
module.exports.deleteFlashcardSrv = async (id) => {
  return await flashcardModel.findByIdAndDelete(id);
};