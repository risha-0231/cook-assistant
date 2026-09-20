// server.js
// Entry point - connects to MongoDB, sets up Express, mounts routes.

require('dotenv').config(); // loads variables from .env into process.env

const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const requireAuth = require('./middleware/auth');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

// Auth routes are public - you need these BEFORE you have a token
app.use('/auth', require('./routes/auth'));

// Substitutes stay public - general cooking knowledge, not personal data
app.use('/substitutes', require('./routes/substitutes'));

// Pantry and recipes are protected - requireAuth runs first on every
// request to these routes, checking the JWT before the route code runs
app.use('/pantry', requireAuth, require('./routes/pantry'));
app.use('/recipes', requireAuth, require('./routes/recipes'));

async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Cook Assistant API listening at http://localhost:${PORT}`);
  });
}

start();
