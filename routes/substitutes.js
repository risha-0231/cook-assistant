// routes/substitutes.js
// Public, read-only routes - no login required. There's no POST route
// here on purpose: substitutes are only added via seed.js, so people
// can't submit false/joke substitutes through the API.

const express = require('express');
const router = express.Router();
const Substitute = require('../models/Substitute');

// GET /substitutes/:ingredient - what can replace this ingredient
router.get('/:ingredient', async (req, res) => {
  const ingredient = req.params.ingredient.toLowerCase();
  const matches = await Substitute.find({ ingredient });

  if (matches.length === 0) {
    return res.status(404).json({ error: `No substitutes found for "${ingredient}"` });
  }

  res.json(matches);
});

module.exports = router;
