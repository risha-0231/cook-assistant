// routes/pantry.js
// Protected routes - requireAuth (in server.js) runs before every route
// here, so req.userId is always available and every query is scoped to it.

const express = require('express');
const router = express.Router();
const PantryItem = require('../models/PantryItem');

// GET /pantry - list only the logged-in user's items
router.get('/', async (req, res) => {
  const items = await PantryItem.find({ userId: req.userId });
  res.json(items);
});

// GET /pantry/expiring-soon?days=3 - only this user's items expiring soon
router.get('/expiring-soon', async (req, res) => {
  const days = parseInt(req.query.days) || 3;

  const today = new Date();
  const cutoff = new Date();
  cutoff.setDate(today.getDate() + days);

  const items = await PantryItem.find({ userId: req.userId });
  const expiringSoon = items.filter((item) => new Date(item.expiryDate) <= cutoff);

  res.json(expiringSoon);
});

// POST /pantry - add a new grocery item for the logged-in user
// body: { name, quantity, unit, expiryDate }
router.post('/', async (req, res) => {
  const { name, quantity, unit, expiryDate } = req.body;

  if (!name || quantity == null || !unit || !expiryDate) {
    return res.status(400).json({
      error: 'name, quantity, unit, and expiryDate are all required',
    });
  }

  const newItem = await PantryItem.create({
    userId: req.userId,
    name,
    quantity,
    unit,
    expiryDate,
  });

  res.status(201).json(newItem);
});

// DELETE /pantry/:id - remove an item, but only if it belongs to this user
router.delete('/:id', async (req, res) => {
  const deleted = await PantryItem.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId, // this line is what stops you deleting someone else's item
  });

  if (!deleted) {
    return res.status(404).json({ error: 'No pantry item found with that id' });
  }

  res.json({ message: 'Item removed', id: req.params.id });
});

module.exports = router;
