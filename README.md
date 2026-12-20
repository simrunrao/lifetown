# Lifetown 🏡

A cozy life-sim + town builder in the browser. Start as a baby, grow up, go to school,
get a job, fall in love, have kids, and spend your income building a town and decorating your home.
Surprise trivia quizzes pop up for a chance to win cash, rare outfits, rare furniture and exclusive buildings.

Plain HTML/CSS/JS with no build step and no dependencies.

## Files
- `index.html`: the screens (login, character creation, game)
- `style.css`: all styling and animations
- `data.js`: outfits, furniture, buildings, jobs, foods, trivia questions (add more here!)
- `avatar.js`: SVG drawing for characters and buildings
- `game.js`: game logic, saving, login

## Run locally
Open `index.html` in a browser, or run `npx serve .` in this folder.

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. On vercel.com, click **Add New → Project**, pick the repo, keep Framework Preset **Other**, and click Deploy.
   (Or with the CLI: `npx vercel` from inside this folder.)

## Accounts & cloud saves (Supabase)
With Supabase set up, players sign up with email + password and their save follows them to any device.
Without it, the game still works, but accounts and saves stay in one browser.

One-time setup (about 5 minutes, free tier is fine):
1. Create a project at supabase.com.
2. Open **SQL Editor → New query**, paste everything from `supabase.sql`, and click **Run**.
   This makes the `saves` table and locks it so each player can only touch their own save.
3. Open **Project Settings → API** and copy the **Project URL** and the **anon / publishable** key
   into `config.js`. (These are meant to be public. Never use the `service_role` / secret key here.)
4. After your first Vercel deploy, open **Authentication → URL Configuration** and set **Site URL**
   to your Vercel address (for example `https://lifetown.vercel.app`). This makes the
   confirmation and password-reset emails link back to your game.
5. Optional: to let people play right after signing up without confirming their email, turn off
   **Confirm email** under **Authentication → Sign In / Providers → Email**.

How saving works: every change saves instantly to the browser, then syncs to Supabase about 1.5 seconds
later (and again when the tab is hidden or closed). When a player logs in, the newer copy wins.
If Supabase can't be reached, the player sees a notice and the game keeps a copy on the device and retries.
