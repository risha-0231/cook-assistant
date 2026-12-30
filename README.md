# Cook Asssistant API (MongoDB + Login)

A REST API where each user has their own private pantry, recipes, and
recipe suggestions - substitutes are shared/public knowledge. 
Built with Express, MongoDB (via Mongoose), and JWT-based login.

## What's new in this version
- **MongoDB instead of SQLite** - your data lives in the cloud (MongoDB
  Atlas), not a local file, so multiple people can use the app from
  different devices.
- **Login system** - each person signs up with an email/password. Their
  pantry and recipes are private to them. Substitutes stay public/shared,
  since they're general cooking knowledge, not personal data.

## Requirements
- Node.js (v18+)
- A free MongoDB Atlas account: https://www.mongodb.com/cloud/atlas/register

## Step 1: Get a MongoDB connection string

1. Sign up / log in to MongoDB Atlas.
2. Create a free (M0) cluster.
3. Under "Database Access," create a database user (username + password).
4. Under "Network Access," allow access from anywhere (0.0.0.0/0) — fine
   for learning/testing, not recommended for production.
5. Click "Connect" on your cluster → "Drivers" → copy the connection
   string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/
   ```

## Step 2: Set up your environment variables

1. In the project folder, copy `.env.example` to a new file called `.env`.
2. Paste your connection string into `MONGO_URI`, filling in your real
   username and password.
3. Set `JWT_SECRET` to any long random string you make up yourself (this
   is used to sign login tokens — keep it secret, never share it).

Your `.env` should look something like:
```
MONGO_URI=mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/pantry-tracker?retryWrites=true&w=majority
JWT_SECRET=a7f8d9e2b1c4a6f3d8e9b2c1a4f7d8e9
PORT=3000
```

**Never commit your real `.env` file to GitHub** — it contains secrets.
`.gitignore` is already set up to exclude it.

## Step 3: Seed the starter substitutes (required — there's no other way to add them)

```bash
npm run seed
```

This fills the shared `Substitute` collection with ~65 common, verified
cooking substitutes (egg, buttermilk, brown sugar, butter, cheeses, oils,
spices, and more). **There is no "add substitute" button or endpoint in
this app anymore** — substitutes can only come from this seed list. That
was a deliberate choice: letting any logged-in user add substitutes meant
someone could submit a false or joke entry (e.g. claiming salt substitutes
for sugar) that everyone else would then see and trust. Keeping this list
curated and seed-only avoids that. It's safe to run `npm run seed` more
than once — it skips any pair that's already in the database.

## Step 4: Install and run

```bash
npm install
npm start
```

You should see:
```
Connected to MongoDB
Pantry Tracker API listening at http://localhost:3000
```

Visit `http://localhost:3000` — sign up with an email/password, then
you'll see the pantry/recipe forms.

## How authentication works (read this to understand the code)

1. **Sign up** (`POST /auth/signup`): you send an email + password. The
   server hashes the password with bcrypt (so the real password is never
   stored anywhere) and creates a `User`. It sends back a **JWT** — a
   signed token proving who you are.
2. **The frontend stores that token** (`localStorage`) and attaches it to
   every request that needs it, as an `Authorization: Bearer <token>`
   header.
3. **Protected routes** (`/pantry`, `/recipes`) run through
   `middleware/auth.js` first. It checks the token is valid, and if so,
   reads the user's id out of it and attaches it as `req.userId` — every
   route after that only touches data belonging to that `userId`.
4. **Public routes** (`/auth/*`, `/substitutes`) skip that middleware
   entirely — no token needed.

This is the same shape as password-protected apps you use every day —
just the minimum version needed to actually work.

## Endpoints

| Method | Route | Auth needed? | Purpose |
|---|---|---|---|
| POST | /auth/signup | No | Create an account, get a token |
| POST | /auth/login | No | Log in, get a token |
| GET | /pantry | Yes | List your pantry items |
| POST | /pantry | Yes | Add a grocery item |
| DELETE | /pantry/:id | Yes | Remove one of your items |
| GET | /pantry/expiring-soon | Yes | Your items expiring soon |
| GET | /substitutes/:ingredient | No | Look up a substitute |
| GET | /recipes | Yes | List your recipes |
| POST | /recipes | Yes | Add a recipe |
| GET | /recipes/suggest | Yes | Recipes you can make right now |

## Project structure

```
pantry-api/
├── server.js              # entry point — connects to MongoDB, wires up auth + routes
├── db.js                  # MongoDB connection (Mongoose)
├── seed.js                # run once (npm run seed) to pre-fill common substitutes
├── .env.example           # template for your own .env (copy this, don't edit directly)
├── models/
│   ├── User.js             # email + hashed password
│   ├── PantryItem.js       # belongs to a userId
│   ├── Substitute.js       # shared/global, no userId
│   └── Recipe.js           # belongs to a userId
├── middleware/
│   └── auth.js             # checks the JWT, attaches req.userId
├── routes/
│   ├── auth.js              # signup, login
│   ├── pantry.js            # protected — scoped to req.userId
│   ├── substitutes.js       # public — shared data
│   └── recipes.js           # protected — scoped to req.userId
├── public/
│   └── index.html          # frontend — login form + pantry/recipe forms
└── package.json
```

## A note on testing

Every file here has been syntax-checked, and the authentication logic
(password hashing, comparing, token signing/verifying, and rejecting bad
tokens) has been tested directly and works correctly. The actual database
read/write behavior against a **real MongoDB Atlas cluster** has not been
tested end-to-end, since that requires your own live cluster to connect
to — please test the full signup → add item → suggest recipe flow
yourself once your `.env` is set up, and let me know if anything doesn't
behave as expected.

## Deploying so others can access it (optional next step)

Right now this only runs on your own machine. To let other people use it
from their own devices, you'd deploy this server to a host like Render or
Railway (both have free tiers), and put the same `MONGO_URI` and
`JWT_SECRET` into that host's environment variable settings. Ask if you'd
like a walkthrough for this when you're ready.
