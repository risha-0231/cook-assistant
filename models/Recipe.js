// models/Recipe.js
// Each recipe belongs to the user who added it.

const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  requiredItems: { type: [String], required: true }, // stored as a real array now, no more comma-joining
});

module.exports = mongoose.model('Recipe', recipeSchema);
