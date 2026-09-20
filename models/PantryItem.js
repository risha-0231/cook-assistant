// models/PantryItem.js
// Each item belongs to exactly one user (userId), so people never see
// each other's groceries.

const mongoose = require('mongoose');

const pantryItemSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, lowercase: true },
  quantity: { type: Number, required: true },
  unit: { type: String, required: true },
  expiryDate: { type: String, required: true }, // stored as "YYYY-MM-DD" to keep things simple
});

module.exports = mongoose.model('PantryItem', pantryItemSchema);
