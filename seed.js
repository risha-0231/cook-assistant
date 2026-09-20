// seed.js
// Run this once (npm run seed) to fill the shared Substitute collection
// with common, verified cooking substitutes, so people can look things up
// immediately. There's no "add substitute" endpoint in this app anymore -
// this list is the only way substitutes get added, which keeps the data
// reliable (no one can submit a false/joke substitute through the API).
// Safe to run more than once - it skips any pair that already exists.

require('dotenv').config();
const connectDB = require('./db');
const Substitute = require('./models/Substitute');

const substitutes = [
  { ingredient: 'egg', substituteFor: 'mashed banana' },
  { ingredient: 'egg', substituteFor: 'flax seed + water' },
  { ingredient: 'egg', substituteFor: 'unsweetened applesauce' },
  { ingredient: 'egg', substituteFor: 'silken tofu' },
  { ingredient: 'buttermilk', substituteFor: 'milk + lemon juice' },
  { ingredient: 'buttermilk', substituteFor: 'milk + vinegar' },
  { ingredient: 'buttermilk', substituteFor: 'plain yogurt + water' },
  { ingredient: 'brown sugar', substituteFor: 'white sugar + molasses' },
  { ingredient: 'brown sugar', substituteFor: 'white sugar + maple syrup' },
  { ingredient: 'white sugar', substituteFor: 'honey' },
  { ingredient: 'white sugar', substituteFor: 'maple syrup' },
  { ingredient: 'powdered sugar', substituteFor: 'white sugar + cornstarch, blended' },
  { ingredient: 'butter', substituteFor: 'vegetable oil' },
  { ingredient: 'butter', substituteFor: 'margarine' },
  { ingredient: 'butter', substituteFor: 'coconut oil' },
  { ingredient: 'sour cream', substituteFor: 'plain yogurt' },
  { ingredient: 'sour cream', substituteFor: 'cottage cheese, blended' },
  { ingredient: 'heavy cream', substituteFor: 'milk + butter' },
  { ingredient: 'heavy cream', substituteFor: 'evaporated milk' },
  { ingredient: 'milk', substituteFor: 'water + powdered milk' },
  { ingredient: 'milk', substituteFor: 'soy milk' },
  { ingredient: 'milk', substituteFor: 'oat milk' },
  { ingredient: 'milk', substituteFor: 'almond milk' },
  { ingredient: 'cornstarch', substituteFor: 'all-purpose flour' },
  { ingredient: 'cornstarch', substituteFor: 'arrowroot powder' },
  { ingredient: 'baking powder', substituteFor: 'baking soda + cream of tartar' },
  { ingredient: 'baking soda', substituteFor: 'baking powder' },
  { ingredient: 'vanilla extract', substituteFor: 'maple syrup' },
  { ingredient: 'vanilla extract', substituteFor: 'almond extract' },
  { ingredient: 'lemon juice', substituteFor: 'vinegar' },
  { ingredient: 'lemon juice', substituteFor: 'lime juice' },
  { ingredient: 'garlic clove', substituteFor: 'garlic powder' },
  { ingredient: 'onion', substituteFor: 'onion powder' },
  { ingredient: 'shallot', substituteFor: 'onion' },
  { ingredient: 'breadcrumbs', substituteFor: 'crushed crackers' },
  { ingredient: 'breadcrumbs', substituteFor: 'crushed cornflakes' },
  { ingredient: 'yeast', substituteFor: 'baking powder' },
  { ingredient: 'ketchup', substituteFor: 'tomato paste + sugar + vinegar' },
  { ingredient: 'mayonnaise', substituteFor: 'plain yogurt' },
  { ingredient: 'mayonnaise', substituteFor: 'sour cream' },
  { ingredient: 'red wine', substituteFor: 'grape juice + vinegar' },
  { ingredient: 'white wine', substituteFor: 'chicken broth + vinegar' },
  { ingredient: 'cocoa powder', substituteFor: 'melted dark chocolate' },
  { ingredient: 'chocolate chips', substituteFor: 'chopped chocolate bar' },
  { ingredient: 'cream cheese', substituteFor: 'greek yogurt' },
  { ingredient: 'parmesan cheese', substituteFor: 'pecorino romano' },
  { ingredient: 'mozzarella', substituteFor: 'provolone' },
  { ingredient: 'ricotta cheese', substituteFor: 'cottage cheese' },
  { ingredient: 'olive oil', substituteFor: 'vegetable oil' },
  { ingredient: 'vegetable oil', substituteFor: 'melted butter' },
  { ingredient: 'soy sauce', substituteFor: 'worcestershire sauce' },
  { ingredient: 'balsamic vinegar', substituteFor: 'red wine vinegar + sugar' },
  { ingredient: 'white vinegar', substituteFor: 'apple cider vinegar' },
  { ingredient: 'cumin', substituteFor: 'coriander powder' },
  { ingredient: 'cinnamon', substituteFor: 'nutmeg' },
  { ingredient: 'fresh ginger', substituteFor: 'ginger powder' },
  { ingredient: 'fresh basil', substituteFor: 'dried basil' },
  { ingredient: 'fresh parsley', substituteFor: 'dried parsley' },
  { ingredient: 'rice', substituteFor: 'quinoa' },
  { ingredient: 'pasta', substituteFor: 'rice noodles' },
  { ingredient: 'all-purpose flour', substituteFor: 'whole wheat flour' },
  { ingredient: 'bread flour', substituteFor: 'all-purpose flour' },
  { ingredient: 'coconut milk', substituteFor: 'heavy cream' },
  { ingredient: 'peanut butter', substituteFor: 'almond butter' },
  { ingredient: 'honey', substituteFor: 'maple syrup' },
  { ingredient: 'maple syrup', substituteFor: 'honey' },
];

async function seed() {
  await connectDB();

  let addedCount = 0;

  for (const sub of substitutes) {
    const exists = await Substitute.findOne(sub);
    if (!exists) {
      await Substitute.create(sub);
      addedCount++;
    }
  }

  console.log(`Seeding done. Added ${addedCount} new substitute(s), skipped ${substitutes.length - addedCount} already present.`);
  process.exit(0);
}

seed();
