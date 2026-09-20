// routes/recipes.js
// Protected routes - requireAuth runs first, so req.userId is available.
// Recipes belong to whoever created them. Substitutes stay global/shared
// (imported from the Substitute model) since they're general knowledge.

const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');
const PantryItem = require('../models/PantryItem');
const Substitute = require('../models/Substitute');

// GET /recipes - list only the logged-in user's recipes
router.get('/', async (req, res) => {
  const recipes = await Recipe.find({ userId: req.userId });
  res.json(recipes);
});

// POST /recipes - add a new recipe for the logged-in user
// body: { name, requiredItems: ["milk", "flour", "egg"] }
router.post('/', async (req, res) => {
  const { name, requiredItems } = req.body;

  if (!name || !Array.isArray(requiredItems) || requiredItems.length === 0) {
    return res.status(400).json({
      error: 'name is required, and requiredItems must be a non-empty array of ingredient names',
    });
  }

  const newRecipe = await Recipe.create({
    userId: req.userId,
    name,
    requiredItems: requiredItems.map((i) => i.toLowerCase()),
  });

  res.status(201).json(newRecipe);
});

// GET /recipes/suggest - recipes THIS USER can make right now
// Same logic as before: check pantry, fall back to substitutes, rank by
// how many soon-to-expire items each recipe uses. Only difference is every
// lookup is scoped to req.userId now (except substitutes, which are shared).
router.get('/suggest', async (req, res) => {
  const days = parseInt(req.query.days) || 3;

  const pantryItems = await PantryItem.find({ userId: req.userId });
  const pantryNames = pantryItems.map((item) => item.name.toLowerCase());

  const allSubstitutes = await Substitute.find({}); // shared across everyone

  const today = new Date();
  const cutoff = new Date();
  cutoff.setDate(today.getDate() + days);
  const expiringSoonNames = pantryItems
    .filter((item) => new Date(item.expiryDate) <= cutoff)
    .map((item) => item.name.toLowerCase());

  const recipes = await Recipe.find({ userId: req.userId });

  const suggestions = [];

  for (const recipe of recipes) {
    let canMake = true;
    let expiringItemsUsed = 0;

    for (const required of recipe.requiredItems) {
      const haveDirectly = pantryNames.includes(required);

      if (haveDirectly) {
        if (expiringSoonNames.includes(required)) {
          expiringItemsUsed++;
        }
        continue;
      }

      const substituteOptions = allSubstitutes
        .filter((sub) => sub.ingredient === required)
        .map((sub) => sub.substituteFor.toLowerCase());

      const haveSubstitute = substituteOptions.some((sub) => pantryNames.includes(sub));

      if (!haveSubstitute) {
        canMake = false;
        break;
      }
    }

    if (canMake) {
      suggestions.push({
        id: recipe._id,
        name: recipe.name,
        requiredItems: recipe.requiredItems,
        expiringItemsUsed,
      });
    }
  }

  suggestions.sort((a, b) => b.expiringItemsUsed - a.expiringItemsUsed);

  res.json(suggestions);
});

module.exports = router;
