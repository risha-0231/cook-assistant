// models/Substitute.js
// Substitutes are general cooking knowledge (egg -> banana), not personal
// data, so this is shared across everyone - no userId here on purpose.

const mongoose = require('mongoose');

const substituteSchema = new mongoose.Schema({
  ingredient: { type: String, required: true, lowercase: true },
  substituteFor: { type: String, required: true },
});

module.exports = mongoose.model('Substitute', substituteSchema);
