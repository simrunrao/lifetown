# Lifetown 🏡

A cozy life-sim + town builder in the browser. Start as a baby, grow up, go to school,
get a job, fall in love, have kids, and spend your income building a town and decorating your home.
Surprise trivia quizzes pop up for a chance to win cash, rare outfits, rare furniture and exclusive buildings.

Also included:
- 42 careers you can actually play. Pick a school path (university majors, culinary, beauty, flight or trade school, police and fire academies, then medical, law or vet school). Every workday you play a shift:
  - Chefs, baristas, florists and bakers build customer orders.
  - Software engineers find and fix bugs.
  - Nurses, doctors, vets, police, firefighters, lawyers, pilots and more handle real-world scenarios.
  - Cashiers ring up groceries, accountants audit the books, teachers grade homework, journalists fact-check, designers match client briefs, DJs and pop stars perform.
  - Better shifts lead to raises, bonuses or promotions at your yearly review.
- A Day tab with a clock: groceries, cooking dinner, a garden you plant and water, 11 vacation spots and about 45 daily activities
- Random life events with choices, like robberies, scams, kitchen fires, job offers and more
- Cozy pixel-art characters
- Real friends you add by email or phone, who show up walking around your town and can send each other gifts
- A daily gift streak
- A bucket list of life goals that pay out rewards
- Seasons and weather
- A photo booth that saves PNGs
- Background music: built-in chiptunes, or your own Spotify playlists

Plain HTML/CSS/JS with no build step and no dependencies.

## Files
- `index.html`: the screens (login, character creation, game)
- `style.css`: all styling and animations
- `data.js`: outfits, furniture, buildings, jobs, foods, trivia questions (add more here!)
- `pixel.js`: pixel-art characters
- `avatar.js`: building drawings
- `game.js`: game logic, saving, login
- `careers.js`: content for the work shifts (customer orders, scenarios, bugs to fix, design briefs)
- `work.js`: schools, careers, the shift mini-games, yearly reviews
- `living.js`: the Day tab (activities, grocery store, cooking, garden, vacations, sleep)
- `events.js`: random life events and choices
- `social.js`: real friends, friend requests, gifts
- `extras.js`: daily gifts, bucket list, seasons/weather, photo booth
- `music.js`: chiptune player and Spotify connection
- `config.js`: your Supabase keys and Spotify Client ID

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

## Real friends (add by email or phone)
Run `supabase-friends.sql` in the **SQL Editor** once, the same way you ran `supabase.sql`.
This creates player profiles, friend requests and gifts. Every table is locked down: a player can only
see their own contact info, and searching for someone returns only a match on their exact email or phone number.
If nobody matches, the game offers to send an invite by text, email or share link.

## Spotify background music (optional)
The built-in chiptunes and pasting any Spotify link work with no setup. To let players pick from
**their own** playlists:
1. Go to developer.spotify.com → **Dashboard → Create app**. For "Which API/SDKs" tick **Web API**.
2. Add a **Redirect URI** that exactly matches your game address with a trailing slash,
   for example `https://lifetown.vercel.app/`.
3. Copy the app's **Client ID** into `SPOTIFY_CLIENT_ID` in `config.js`. There is no secret to set: the game uses PKCE.
4. New Spotify apps start in development mode, which only lets people you add under
   **User Management** (up to 25) connect. To open it to everyone, request an extension from Spotify.

Full songs play for players who are logged in to Spotify in that browser. Everyone else hears 30-second previews.
