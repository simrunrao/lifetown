/* The Day tab: daily activities, grocery store, fridge & cooking, garden, vacations, sleep. */

const GROCERY = [
  { id: 'tomato', n: 'Tomatoes', e: '🍅', p: 2.5, cat: 'produce' }, { id: 'lettuce', n: 'Lettuce', e: '🥬', p: 2, cat: 'produce' }, { id: 'carrot', n: 'Carrots', e: '🥕', p: 1.5, cat: 'produce' },
  { id: 'potato', n: 'Potatoes', e: '🥔', p: 1.75, cat: 'produce' }, { id: 'onion', n: 'Onions', e: '🧅', p: 1.25, cat: 'produce' }, { id: 'avocado', n: 'Avocado', e: '🥑', p: 2.25, cat: 'produce' },
  { id: 'cucumber', n: 'Cucumber', e: '🥒', p: 1.5, cat: 'produce' }, { id: 'strawberry', n: 'Strawberries', e: '🍓', p: 3.5, cat: 'produce' }, { id: 'banana', n: 'Bananas', e: '🍌', p: 1.25, cat: 'produce' },
  { id: 'basil', n: 'Basil', e: '🌿', p: 2, cat: 'produce' }, { id: 'corn', n: 'Corn', e: '🌽', p: 1.5, cat: 'produce' }, { id: 'pumpkin', n: 'Pumpkin', e: '🎃', p: 4, cat: 'produce' },
  { id: 'pasta', n: 'Pasta', e: '🍝', p: 1.75, cat: 'pantry' }, { id: 'rice', n: 'Rice', e: '🍚', p: 2.5, cat: 'pantry' }, { id: 'flour', n: 'Flour', e: '🌾', p: 2, cat: 'pantry' },
  { id: 'sugar', n: 'Sugar', e: '🍬', p: 1.75, cat: 'pantry' }, { id: 'nori', n: 'Nori', e: '🟩', p: 3, cat: 'pantry' }, { id: 'tortilla', n: 'Tortillas', e: '🫓', p: 2.25, cat: 'pantry' },
  { id: 'bread', n: 'Bread', e: '🍞', p: 2.75, cat: 'pantry' }, { id: 'milk', n: 'Milk', e: '🥛', p: 2.5, cat: 'dairy' }, { id: 'egg', n: 'Eggs', e: '🥚', p: 3, cat: 'dairy' },
  { id: 'cheese', n: 'Cheese', e: '🧀', p: 3.75, cat: 'dairy' }, { id: 'butter', n: 'Butter', e: '🧈', p: 2.5, cat: 'dairy' }, { id: 'chicken', n: 'Chicken', e: '🍗', p: 6, cat: 'protein' },
  { id: 'salmon', n: 'Salmon', e: '🐟', p: 8, cat: 'protein' }, { id: 'tofu', n: 'Tofu', e: '⬜', p: 2.75, cat: 'protein' },
];
const G = Object.fromEntries(GROCERY.map(g => [g.id, g]));
const RECIPES = [
  { id: 'salad', cold: 1, n: 'Garden Salad', e: '🥗', need: ['lettuce', 'tomato', 'cucumber'], h: 5, j: 2 },
  { id: 'pasta', n: 'Spaghetti Pomodoro', e: '🍝', need: ['pasta', 'tomato', 'basil'], h: 2, j: 5 },
  { id: 'stirfry', n: 'Veggie Stir-fry', e: '🥘', need: ['rice', 'carrot', 'onion'], h: 4, j: 3 },
  { id: 'pancakes', n: 'Fluffy Pancakes', e: '🥞', need: ['flour', 'egg', 'milk'], h: 0, j: 6 },
  { id: 'omelette', n: 'Cheesy Omelette', e: '🍳', need: ['egg', 'cheese', 'onion'], h: 3, j: 3 },
  { id: 'tacos', n: 'Chicken Tacos', e: '🌮', need: ['tortilla', 'chicken', 'tomato'], h: 2, j: 5 },
  { id: 'bowl', n: 'Salmon Rice Bowl', e: '🍱', need: ['rice', 'salmon', 'avocado'], h: 5, j: 4 },
  { id: 'sushi', cold: 1, n: 'Homemade Sushi', e: '🍣', need: ['rice', 'nori', 'salmon', 'cucumber'], h: 5, j: 6 },
  { id: 'pizza', n: 'Margherita Pizza', e: '🍕', need: ['flour', 'tomato', 'cheese', 'basil'], h: 0, j: 7 },
  { id: 'shortcake', cold: 1, n: 'Strawberry Shortcake', e: '🍰', need: ['flour', 'sugar', 'strawberry', 'milk'], h: -1, j: 8 },
  { id: 'soup', n: 'Pumpkin Soup', e: '🥣', need: ['pumpkin', 'onion', 'milk'], h: 5, j: 4 },
  { id: 'roast', n: 'Crispy Roast Potatoes', e: '🥔', need: ['potato', 'butter'], h: 2, j: 3 },
  { id: 'grilled', n: 'Grilled Cheese', e: '🥪', need: ['bread', 'cheese', 'butter'], h: -1, j: 5 },
  { id: 'banana', n: 'Banana Bread', e: '🍌', need: ['banana', 'flour', 'sugar', 'egg'], h: 0, j: 6 },
  { id: 'chowder', n: 'Corn Chowder', e: '🌽', need: ['corn', 'potato', 'milk'], h: 3, j: 4 },
  { id: 'tofu', n: 'Crispy Tofu & Rice', e: '🍛', need: ['tofu', 'rice', 'onion'], h: 5, j: 3 },
];
const CROPS = {
  lettuce: { n: 'Lettuce', e: '🥬', days: 1, seed: 2 }, basil: { n: 'Basil', e: '🌿', days: 1, seed: 2 }, carrot: { n: 'Carrots', e: '🥕', days: 2, seed: 3 },
  tomato: { n: 'Tomatoes', e: '🍅', days: 2, seed: 3 }, potato: { n: 'Potatoes', e: '🥔', days: 2, seed: 3 }, strawberry: { n: 'Strawberries', e: '🍓', days: 3, seed: 5 },
  corn: { n: 'Corn', e: '🌽', days: 3, seed: 4 }, pumpkin: { n: 'Pumpkin', e: '🎃', days: 4, seed: 6 }, sunflower: { n: 'Sunflowers', e: '🌻', days: 2, seed: 3, flower: true },
  rose: { n: 'Roses', e: '🌹', days: 3, seed: 6, flower: true },
};
const SOUVENIRS = { souv_tent: ['Mini Tent', '⛺'], souv_shell: ['Seashell', '🐚'], souv_liberty: ['Statue Model', '🗽'], souv_eiffel: ['Eiffel Model', '🗼'], souv_amphora: ['Roman Amphora', '🏺'], souv_lantern: ['Paper Lantern', '🏮'], souv_lei: ['Flower Lei', '🌺'], souv_bell: ['Alpine Cowbell', '🔔'], souv_elephant: ['Carved Elephant', '🐘'], souv_rock: ['Volcano Rock', '🌋'], souv_anchor: ['Ship Anchor', '⚓'] };
Object.entries(SOUVENIRS).forEach(([k, [n, e]]) => { FURNITURE[k] = { n, e, p: 0, souv: true }; FURN_FX[k] = [`${e} Brings back vacation memories.`, 'happy', 3]; });

const VACATIONS = [
  { id: 'camp', n: 'Lakeside Camping', e: '🏕️', cost: 300, sky: 'linear-gradient(#ffb88c,#8fd3ff 60%,#6fbf73 60%)', art: '🌲⛺🔥🌲', souv: 'souv_tent', acts: [['🍡', 'Roast marshmallows', 'Perfectly golden. You ate nine.', { happy: 4 }], ['🛶', 'Canoe at sunrise', 'Mist on the lake, loons calling. Magical.', { health: 3, happy: 3 }], ['✨', 'Stargaze', 'You saw a shooting star and made a wish.', { happy: 5 }]] },
  { id: 'beach', n: 'Beach Weekend', e: '🏖️', cost: 800, sky: 'linear-gradient(#8fd3ff,#bfeaff 55%,#ffe2a8 55%)', art: '🌴⛱️🌊🐚', souv: 'souv_shell', acts: [['🏰', 'Build a sandcastle', 'It had a moat AND a drawbridge.', { happy: 4 }], ['🏄', 'Surf lesson', 'You stood up on the board! For two seconds!', { health: 4, happy: 3 }], ['🦞', 'Sunset seafood dinner', 'Golden hour and garlic butter.', { happy: 5 }]] },
  { id: 'nyc', n: 'New York City', e: '🗽', cost: 2500, sky: 'linear-gradient(#ffd1dc,#c9d6ff)', art: '🏙️🚕🗽🥨', souv: 'souv_liberty', acts: [['🎭', 'See a Broadway show', 'You cried during the big number.', { happy: 6 }], ['🌳', 'Picnic in Central Park', 'Bagels, sunshine and a dog parade.', { happy: 4, health: 2 }], ['🖼️', 'Art museum day', 'Thousands of years of art in one building.', { smarts: 4 }]] },
  { id: 'paris', n: 'Paris', e: '🗼', cost: 3500, sky: 'linear-gradient(#ffd6e8,#d8c8ff)', art: '🗼🥐🎨🌹', souv: 'souv_eiffel', acts: [['🌃', 'Eiffel Tower at night', 'It sparkled on the hour. Unreal.', { happy: 6 }], ['🥐', 'Croissant crawl', 'Five bakeries. Zero regrets.', { happy: 5, health: -1 }], ['🖼️', 'The Louvre', 'The Mona Lisa is smaller than you thought!', { smarts: 4 }]] },
  { id: 'rome', n: 'Rome', e: '🏛️', cost: 3200, sky: 'linear-gradient(#ffe0b5,#ffc2a8)', art: '🏛️🍝🍨⛲', souv: 'souv_amphora', acts: [['🏟️', 'Colosseum tour', '2,000 years of history under your feet.', { smarts: 4 }], ['🍨', 'Gelato tasting', 'Pistachio wins. Every time.', { happy: 5 }], ['🪙', 'Toss a coin in a fountain', 'Legend says you\'ll return to Rome.', { happy: 4 }]] },
  { id: 'tokyo', n: 'Tokyo', e: '🗾', cost: 4500, sky: 'linear-gradient(#ffd1e6,#bcd7ff)', art: '🌸🗼🍣🎮', souv: 'souv_lantern', acts: [['🌸', 'Cherry blossom picnic', 'Pink petals floating into your tea.', { happy: 6 }], ['🍣', 'Sushi breakfast at the market', 'The freshest fish of your life.', { happy: 5, health: 2 }], ['🕹️', 'Arcade marathon', 'You won a giant plushie!', { happy: 5 }]] },
  { id: 'hawaii', n: 'Hawaii', e: '🌺', cost: 3000, sky: 'linear-gradient(#ffcf9e,#7fd6e8 60%,#3fb3c9 60%)', art: '🌺🐢🌋🍍', souv: 'souv_lei', acts: [['🐢', 'Snorkel with sea turtles', 'One swam right next to you!', { happy: 6, health: 2 }], ['🔥', 'Luau feast', 'Fire dancers and fresh pineapple.', { happy: 5 }], ['🌋', 'Volcano hike', 'Steam vents and a sea of black lava.', { health: 4, smarts: 2 }]] },
  { id: 'alps', n: 'Swiss Alps', e: '🏔️', cost: 4000, sky: 'linear-gradient(#cfe8ff,#f4f8ff 60%,#ffffff 60%)', art: '🏔️⛷️🧀🚞', souv: 'souv_bell', acts: [['⛷️', 'Ski the slopes', 'You only fell over… eleven times.', { health: 4, happy: 3 }], ['🫕', 'Cheese fondue night', 'Bread, melted cheese, crackling fire.', { happy: 6 }], ['🚞', 'Scenic train ride', 'Glaciers, waterfalls and tiny villages.', { happy: 5 }]] },
  { id: 'safari', n: 'Safari', e: '🦒', cost: 5000, sky: 'linear-gradient(#ffb36b,#ffe08a 60%,#d9b46a 60%)', art: '🦒🐘🦁🌅', souv: 'souv_elephant', acts: [['🌅', 'Sunrise game drive', 'A lion yawned twenty feet from your jeep!', { happy: 7 }], ['🐘', 'Visit an elephant sanctuary', 'You helped feed a baby elephant.', { happy: 6, smarts: 2 }], ['🎈', 'Hot-air balloon', 'Floating over herds of wildebeest.', { happy: 6 }]] },
  { id: 'iceland', n: 'Iceland', e: '🌌', cost: 4200, sky: 'linear-gradient(#1b2350,#3a5aa8 55%,#7ee0c3)', art: '🌌🧊♨️🐎', souv: 'souv_rock', acts: [['🌌', 'Chase the northern lights', 'Green ribbons danced across the sky.', { happy: 8 }], ['♨️', 'Soak in a hot spring', 'Steamy, blue and impossibly relaxing.', { health: 4, looks: 2 }], ['🧊', 'Glacier hike', 'Ancient blue ice crunching under crampons.', { health: 4, smarts: 2 }]] },
  { id: 'cruise', n: 'Island Cruise', e: '🛳️', cost: 2800, sky: 'linear-gradient(#9ee7ff,#4fb7e8 58%,#2d8cc9 58%)', art: '🛳️🏝️🐬🍹', souv: 'souv_anchor', acts: [['🏊', 'Lounge on the pool deck', 'Sunshine, waterslides, repeat.', { happy: 5 }], ['🏝️', 'Island day trip', 'White sand and dolphins at the pier.', { happy: 6, health: 2 }], ['🍽️', 'Captain\'s dinner', 'You dressed up and danced till midnight.', { happy: 5, looks: 2 }]] },
];
const TRAVEL_EVENTS = [
  { q: '🧳 The airline lost your luggage!', o: [['🛍️ Buy new clothes ($200)', () => { addMoney(-200); addStat('looks', 3); return 'New outfits! Honestly an upgrade.'; }], ['😩 Wait it out', () => { addStat('happy', -4); return 'It arrived on your last day. Of course.'; }]] },
  { q: '⏳ Your flight is delayed 5 hours.', o: [['🗺️ Explore the airport', () => { addStat('happy', 2); return 'You found an amazing noodle shop at Gate 22.'; }], ['💺 Upgrade to first class ($500)', () => { addMoney(-500); addStat('happy', 8); return 'Warm cookies and a lie-flat seat!'; }]] },
  { q: '🏡 A friendly local invites you to family dinner.', o: [['😊 Accept!', () => { addStat('happy', 6); addStat('smarts', 2); return 'Best meal of the trip, and new pen pals.'; }], ['🙏 Politely decline', () => 'You grabbed takeout and turned in early.']] },
  { q: '🎨 A street artist offers to paint your portrait.', o: [['🖼️ Sure! ($40)', () => { addMoney(-40); addStat('happy', 4); addStat('looks', 1); return 'It\'s gorgeous. You\'re framing it the second you get home.'; }], ['No thanks', () => 'You snapped a selfie instead.']] },
  { q: '🤢 That street food isn\'t sitting right…', o: [['🛏️ Rest at the hotel', () => { addStat('happy', -3); addStat('health', -2); return 'You lost a day, but you\'re OK.'; }], ['🩺 See a doctor ($120)', () => { addMoney(-120); addStat('health', 2); return 'Medicine worked fast. Back to exploring!'; }]] },
  { q: '👜 Someone grabs at your bag in a crowd!', o: [['✋ Grab it back', () => { if (Math.random() < .6) { addStat('happy', 3); return 'You held on tight. They ran off empty-handed!'; } addMoney(-150); addStat('health', -3); return 'They got away with $150 and you scraped your hand.'; }], ['🫥 Let it go', () => { addMoney(-150); return 'You lost $150, but stayed safe.'; }]] },
];

const ACT_CATS = { self: '✨ Self-care', social: '💬 Social', out: '🗺️ Out & about', learn: '📚 Learn', hobby: '🎨 Hobbies', chore: '🧹 Chores', earn: '💵 Side hustles' };
const DAY_ACTS = [
  { id: 'stroller', cat: 'out', e: '👶', n: 'Stroller walk', age: [0, 4], t: 1, fx: { happy: 2 }, r: ['You pointed at every dog.', 'Ducks! So many ducks!'] },
  { id: 'peekaboo', cat: 'social', e: '🙈', n: 'Peekaboo', age: [0, 4], t: 1, fx: { happy: 2, smarts: 1 }, r: ['You giggled so hard you hiccuped.'] },
  { id: 'blocks', cat: 'hobby', e: '🧱', n: 'Stack blocks', age: [1, 4], t: 1, fx: { smarts: 2 }, r: ['A tower taller than you!'] },
  { id: 'skincare', cat: 'self', e: '🧴', n: 'Skincare routine', age: [12, 120], t: 1, fx: { looks: 2 }, r: ['Glowing ✨', 'A sheet mask and a podcast.'] },
  { id: 'bath', cat: 'self', e: '🛁', n: 'Bubble bath', age: [4, 120], t: 1, fx: { happy: 2, health: 1 }, r: ['Bubbles up to your chin.', 'You made a bubble beard.'] },
  { id: 'yoga', cat: 'self', e: '🧘', n: 'Morning yoga', age: [12, 120], t: 1, fx: { health: 2, happy: 1 }, r: ['Downward dog, upward mood.', 'You finally touched your toes!'] },
  { id: 'journal', cat: 'self', e: '📓', n: 'Journal', age: [9, 120], t: 1, fx: { happy: 2 }, r: ['Three pages of feelings. Lighter now.', 'You wrote a list of things you\'re grateful for.'] },
  { id: 'nap', cat: 'self', e: '😴', n: 'Power nap', age: [5, 120], t: 2, fx: { health: 2 }, r: ['Twenty minutes became two hours.', 'You woke up refreshed!'] },
  { id: 'call', cat: 'social', e: '📞', n: 'Call your parents', age: [18, 90], t: 1, fx: { happy: 2 }, r: ['Mom asked if you\'re eating enough.', 'Dad told the same joke again. You laughed anyway.'] },
  { id: 'playdate', cat: 'social', e: '🧸', n: 'Playdate', age: [5, 12], t: 2, fx: { happy: 4 }, friends: 4, r: ['You built a blanket fort together.', 'Tag, hide-and-seek, then snacks.'] },
  { id: 'gamenight', cat: 'social', e: '🎲', n: 'Board game night', age: [12, 120], t: 3, cost: 15, fx: { happy: 4 }, friends: 5, r: ['You won Monopoly. Friendships were tested.', 'Lots of laughing and one flipped table.'] },
  { id: 'brunch', cat: 'social', e: '🥂', n: 'Brunch with friends', age: [18, 120], t: 2, cost: 25, fx: { happy: 3 }, friends: 6, r: ['Bottomless pancakes and gossip.', 'You stayed three hours.'] },
  { id: 'dinnerparty', cat: 'social', e: '🍷', n: 'Host a dinner party', age: [21, 120], t: 4, cost: 60, fx: { happy: 5 }, friends: 8, ev: .12, r: ['Everyone asked for your recipe.', 'The playlist was a hit.'] },
  { id: 'karaoke', cat: 'social', e: '🎤', n: 'Karaoke night', age: [14, 120], t: 3, cost: 20, fx: { happy: 4 }, friends: 3, ev: .12, evTag: 'night', r: ['You absolutely nailed that power ballad.', 'A duet with a stranger. Iconic.'] },
  { id: 'volunteer', cat: 'social', e: '🐾', n: 'Volunteer at the shelter', age: [10, 120], t: 3, fx: { happy: 4, smarts: 1 }, r: ['You walked six very happy dogs.', 'A kitten fell asleep in your lap.'] },
  { id: 'market', cat: 'out', e: '🧺', n: 'Farmers market', age: [12, 120], t: 2, cost: 15, fx: { happy: 2 }, give: 2, r: ['Fresh produce for the fridge!', 'You tried a free sample of everything.'] },
  { id: 'museum', cat: 'out', e: '🏛️', n: 'Museum', age: [6, 120], t: 2, cost: 18, fx: { smarts: 3 }, r: ['Dinosaur bones are SO big.', 'You learned about ancient Egypt.'] },
  { id: 'hike', cat: 'out', e: '🥾', n: 'Go hiking', age: [8, 85], t: 4, fx: { health: 4, happy: 2 }, ev: .12, evTag: 'outdoors', r: ['The view at the top was worth it.', 'You spotted a deer!'] },
  { id: 'beach', cat: 'out', e: '🏖️', n: 'Beach day', age: [4, 120], t: 5, fx: { happy: 4, looks: 1 }, ev: .08, evTag: 'outdoors', r: ['Sun, sand, and a perfect wave.', 'You found a sand dollar!'] },
  { id: 'bowling', cat: 'out', e: '🎳', n: 'Bowling', age: [7, 120], t: 2, cost: 15, fx: { happy: 3 }, r: ['STRIKE!', 'Gutter ball… then a spare!'] },
  { id: 'concert', cat: 'out', e: '🎸', n: 'Concert', age: [14, 120], t: 4, cost: 80, fx: { happy: 6 }, ev: .14, evTag: 'night', r: ['You screamed every lyric.', 'The encore was unreal.'] },
  { id: 'thrift', cat: 'out', e: '🧥', n: 'Thrift shopping', age: [13, 120], t: 2, cost: 20, fx: { happy: 2 }, special: 'thrift', r: ['You found a vintage gem.'] },
  { id: 'bike', cat: 'out', e: '🚲', n: 'Bike ride', age: [6, 85], t: 1, fx: { health: 3 }, r: ['Wind in your hair!', 'You raced a squirrel and lost.'] },
  { id: 'picnic', cat: 'out', e: '🧺', n: 'Picnic in the park', age: [4, 120], t: 2, cost: 10, fx: { happy: 3 }, r: ['Sandwiches taste better outside.', 'An ant stole a grape. Respect.'] },
  { id: 'nightout', cat: 'out', e: '🌃', n: 'Night out downtown', age: [18, 70], t: 4, cost: 50, fx: { happy: 5, health: -2 }, ev: .3, evTag: 'night', r: ['You danced until your feet hurt.', 'Late-night tacos were the highlight.'] },
  { id: 'course', cat: 'learn', e: '💻', n: 'Online course', age: [15, 120], t: 2, cost: 30, fx: { smarts: 4 }, r: ['You earned a certificate!', 'Module 3 complete.'] },
  { id: 'language', cat: 'learn', e: '🗣️', n: 'Language practice', age: [8, 120], t: 1, fx: { smarts: 2 }, r: ['¡Muy bien!', 'Your streak is on fire.'] },
  { id: 'read', cat: 'learn', e: '📖', n: 'Read a book', age: [6, 120], t: 2, fx: { smarts: 2, happy: 1 }, r: ['You couldn\'t put it down.', 'That plot twist!'] },
  { id: 'chess', cat: 'learn', e: '♟️', n: 'Chess club', age: [7, 120], t: 2, fx: { smarts: 3 }, r: ['Checkmate in 12 moves.', 'You learned a new opening.'] },
  { id: 'homework', cat: 'learn', e: '✏️', n: 'Do homework', age: [5, 17], t: 2, fx: { smarts: 3, happy: -1 }, r: ['Done before dinner!', 'Long division defeated.'] },
  { id: 'paint', cat: 'hobby', e: '🎨', n: 'Paint', age: [5, 120], t: 2, fx: { happy: 3 }, special: 'paint', r: ['A dreamy watercolor.', 'Happy little trees.'] },
  { id: 'bake', cat: 'hobby', e: '🍪', n: 'Bake cookies', age: [8, 120], t: 2, fx: { happy: 4 }, special: 'bake', r: ['The house smells amazing.'] },
  { id: 'knit', cat: 'hobby', e: '🧶', n: 'Knit', age: [9, 120], t: 2, fx: { happy: 2 }, r: ['Half a scarf!', 'You made a tiny hat for your plant.'] },
  { id: 'games', cat: 'hobby', e: '🎮', n: 'Video games', age: [6, 120], t: 2, fx: { happy: 3, smarts: -1 }, r: ['Boss defeated!', 'Just one more level…'] },
  { id: 'instrument', cat: 'hobby', e: '🎹', n: 'Practice music', age: [6, 120], t: 1, fx: { happy: 2, smarts: 1 }, r: ['You played it all the way through!', 'Scales, scales, scales.'] },
  { id: 'pottery', cat: 'hobby', e: '🏺', n: 'Pottery class', age: [12, 120], t: 3, cost: 35, fx: { happy: 3 }, r: ['A slightly lopsided, perfect mug.', 'The wheel spun, you spun.'] },
  { id: 'dance', cat: 'hobby', e: '💃', n: 'Dance class', age: [6, 90], t: 1, cost: 20, fx: { health: 2, looks: 1 }, r: ['You nailed the routine!', 'Two left feet… getting better.'] },
  { id: 'photo', cat: 'hobby', e: '📷', n: 'Photo walk', age: [10, 120], t: 2, fx: { happy: 2 }, r: ['Golden hour magic.', 'A pigeon posed like a model.'] },
  { id: 'fort', cat: 'hobby', e: '🏰', n: 'Build a pillow fort', age: [4, 12], t: 2, fx: { happy: 4 }, r: ['A fort with a secret tunnel!'] },
  { id: 'clean', cat: 'chore', e: '🧽', n: 'Deep clean the house', age: [10, 120], t: 2, fx: { happy: 2 }, r: ['Everything sparkles.', 'You found $5 in the couch!'] },
  { id: 'laundry', cat: 'chore', e: '🧺', n: 'Laundry', age: [12, 120], t: 1, fx: { looks: 1 }, r: ['Fresh, warm, folded.', 'You lost one sock. Classic.'] },
  { id: 'diy', cat: 'chore', e: '🔨', n: 'DIY repairs', age: [16, 120], t: 3, cost: 25, fx: { smarts: 2, happy: 1 }, r: ['The leaky faucet is fixed!', 'You hung a shelf. It\'s level-ish.'] },
  { id: 'walkdog', cat: 'chore', e: '🐕', n: 'Walk the dog', age: [6, 120], t: 1, fx: { health: 2, happy: 3 }, need: () => hasPet('dog'), r: ['Sniffed every single tree.', 'Zoomies at the park!'] },
  { id: 'sell', cat: 'earn', e: '🏷️', n: 'Sell old stuff online', age: [13, 120], t: 2, pay: [20, 120], r: ['Someone bought your old lamp.', 'Your vintage jacket sold fast!'] },
  { id: 'petsit', cat: 'earn', e: '🐈', n: 'Pet-sit for a neighbor', age: [11, 120], t: 2, pay: [25, 60], fx: { happy: 2 }, r: ['The cat ignored you, then loved you.'] },
  { id: 'tutor', cat: 'earn', e: '🧑‍🏫', n: 'Tutor a student', age: [15, 120], t: 2, pay: [40, 90], minSmarts: 60, r: ['They finally got fractions!'] },
  { id: 'freelance', cat: 'earn', e: '💼', n: 'Freelance gig', age: [18, 120], t: 4, pay: [150, 500], minSmarts: 55, r: ['The client loved it!', 'Delivered ahead of deadline.'] },
];
const hasPet = k => (S.pets || []).some(p => p.kind === k) || !!S.owned.furn[k] || Object.values(S.home).some(r => r.items.some(i => i.id === k));

MIGRATIONS.push(() => { S.fridge ||= { egg: 2, milk: 1, flour: 1, bread: 1, cheese: 1 }; S.garden ||= { plots: Array(6).fill(null) }; S.flags.trips ||= {}; S.seeds ||= { lettuce: 2, tomato: 2 }; });

/* ---------- helpers ---------- */
const late = () => hourNow() >= 23 || hourNow() < 6;
function applyFx(fx, at) { Object.entries(fx || {}).forEach(([k, v]) => addStat(k, v, at)); }
function fxChips(fx) { return Object.entries(fx || {}).filter(([, v]) => v).map(([k, v]) => `<span class="${v > 0 ? 'pos' : 'neg'}">${v > 0 ? '+' : ''}${v}${STAT_ICON[k]}</span>`).join(''); }
const fridgeCount = () => Object.values(S.fridge).reduce((a, b) => a + b, 0);

/* ---------- Day tab ---------- */
let actCat = 'self';
function renderDay(v) {
  const t = dayState(), h = hourNow(), si = window.seasonInfo?.() || {}, kid = S.age < 18, baby = S.age < 5;
  const acts = DAY_ACTS.filter(a => S.age >= a.age[0] && S.age <= a.age[1]);
  const cats = Object.keys(ACT_CATS).filter(c => acts.some(a => a.cat === c));
  if (!cats.includes(actCat)) actCat = cats[0];
  const greet = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  const job = S.job && jobOf(S.job.id), prog = S.edu.cur && PROGRAMS[S.edu.cur.id];
  const plan = [];
  if (job) plan.push(`<button class="plan ${t.work ? 'done' : ''}" data-do="work"><i>${t.work ? '✅' : job.e}</i><b>${t.work ? 'Worked today' : 'Go to work'}</b><small>${esc(shiftLabel(job))}</small></button>`);
  if (prog) plan.push(`<button class="plan ${t.cls ? 'done' : ''}" data-do="class"><i>${t.cls ? '✅' : prog.e}</i><b>${t.cls ? 'Went to class' : 'Go to class'}</b><small>${prog.n}</small></button>`);
  if (!prog && S.age >= 5 && S.age < 18) plan.push(`<button class="plan ${t.school ? 'done' : ''}" data-do="school"><i>${t.school ? '✅' : '🏫'}</i><b>${t.school ? 'Went to school' : 'Go to school'}</b><small>${S.age < 14 ? 'Elementary/Middle' : 'High'} school · 6h</small></button>`);
  if (S.age >= 10) plan.push(`<button class="plan ${t.cooked ? 'done' : ''}" data-do="cook"><i>${t.cooked ? '✅' : '🍳'}</i><b>${t.cooked ? 'Dinner done' : 'Cook dinner'}</b><small>${t.cooked ? esc(t.cooked) : fridgeCount() + ' items in the fridge'}</small></button>`);
  plan.push(`<button class="plan sleep" data-do="sleep"><i>🛏️</i><b>Sleep</b><small>${late() || h >= 21 ? 'Bedtime! Wake at 7:00' : 'Skip to tomorrow 7:00'}</small></button>`);
  const g = S.garden.plots;
  v.innerHTML = `<div class="day">
    <div class="card day-hero ${isNight() ? 'night' : ''}"><div class="dh-av bob">${avatarSVG(me(), { w: 84 })}</div>
      <div class="dh-txt"><small>${si.e || ''} ${si.title || ''}</small><h2>${greet}, ${esc(S.name)}!</h2><p class="muted">It's <b>${clockStr()}</b>. ${late() ? 'It\'s really late. Time for bed!' : baby ? 'Your parents planned a cozy day.' : 'What do you want to do today?'}</p></div>
      <div class="plans">${plan.join('')}</div></div>
    ${S.age >= 10 ? `<div class="card kitchen-card"><div class="kc-head"><h3>🧊 Fridge</h3><div><button class="btn sm" id="groBtn">🛒 Grocery store</button> <button class="btn sm pink" id="cookBtn" ${t.cooked ? 'disabled' : ''}>🍳 Cook</button>${S.age >= 18 && S.money < 300 && S.flags.foodbank !== S.day ? ' <button class="btn sm soft" id="fbBtn">🥫 Food bank</button>' : ''}</div></div>
      <div class="fridge">${Object.entries(S.fridge).filter(([, c]) => c > 0).map(([k, c]) => `<span title="${G[k]?.n || CROPS[k]?.n || k}">${G[k]?.e || CROPS[k]?.e || '❔'}<b>${c}</b></span>`).join('') || '<p class="muted small">Empty! Time for a grocery run.</p>'}</div>
      <p class="muted small">${cookable().length ? `You can make: ${cookable().map(r => r.e + ' ' + r.n).slice(0, 3).join(', ')}${cookable().length > 3 ? '…' : ''}` : 'Buy ingredients to unlock recipes.'}</p></div>` : ''}
    ${S.age >= 5 ? `<div class="card garden-card"><div class="kc-head"><h3>🌱 Garden</h3><div><button class="btn sm" id="waterBtn">💧 Water all</button></div></div>
      <div class="garden">${g.map((p, n) => plotHTML(p, n)).join('')}</div><p class="muted small">Water each day so crops grow overnight. Rainy days water for you. Buy seeds at the grocery store.</p></div>` : ''}
    <div class="card acts-card"><h3>🎯 Things to do today <small>${Object.keys(t.acts).length} done</small></h3>
      <div class="chips cat-chips">${cats.map(c => `<button class="chip ${c === actCat ? 'sel' : ''}" data-cat="${c}">${ACT_CATS[c]}</button>`).join('')}</div>
      <div class="dacts">${acts.filter(a => a.cat === actCat).map(a => { const done = t.acts[a.id], lock = (a.need && !a.need()) || (a.minSmarts && S.stats.smarts < a.minSmarts); return `<button class="dact ${done ? 'done' : ''}" data-a="${a.id}" ${done || lock || late() ? 'disabled' : ''}><i>${done ? '✅' : a.e}</i><b>${a.n}</b><small>⏱ ${a.t}h${a.cost && !kid ? ` · ${fmt(a.cost)}` : ''}${a.pay ? ` · earn ${fmt(a.pay[0])}–${fmt(a.pay[1])}` : ''}${lock ? (a.minSmarts ? ` · needs 🧠${a.minSmarts}` : ' · needs a pet') : ''}</small><span class="fx">${fxChips(a.fx)}</span></button>`; }).join('')}</div></div>
    ${S.age >= 6 ? `<div class="card vac-card"><h3>✈️ Vacations ${kid ? '<small>Family trip, once a year, on your parents!</small>' : ''}</h3>
      <div class="postcards">${VACATIONS.map(d => `<button class="postcard ${S.flags.trips[d.id] ? 'been' : ''}" data-v="${d.id}"><div class="pc-art" style="background:${d.sky}"><span>${d.art}</span></div><b>${d.e} ${d.n}</b><small>${kid ? 'Family trip' : fmt(d.cost)}${S.flags.trips[d.id] ? ' · 📍 visited' : ''}</small></button>`).join('')}</div></div>` : ''}
  </div>`;
  const on = (sel, fn) => { const e = v.querySelector(sel); if (e) e.onclick = fn; };
  on('#groBtn', grocery); on('#cookBtn', cookMenu);
  on('#fbBtn', () => { S.flags.foodbank = S.day; ['pasta', 'tomato', 'basil'].forEach(k => S.fridge[k] = (S.fridge[k] || 0) + 1); passTime(60); sfx('pop'); toast('🥫 The food bank gave you pasta, a tomato and basil. Enough for dinner!'); refresh(); });
  on('#waterBtn', ev => { let n = 0; S.garden.plots.forEach(p => { if (p && p.w !== S.day && p.g < CROPS[p.c].days) { p.w = S.day; n++; } }); if (!n) return toast('🌱 Nothing needs water right now.'); markYear('garden'); sfx('pop'); floatText(ev, `💧×${n}`, 'good'); refresh(); });
  v.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { actCat = b.dataset.cat; sfx('tap'); renderDay(v); });
  v.querySelectorAll('[data-a]').forEach(b => b.onclick = ev => doAct(DAY_ACTS.find(a => a.id === b.dataset.a), ev));
  v.querySelectorAll('[data-v]').forEach(b => b.onclick = () => vacation(VACATIONS.find(d => d.id === b.dataset.v)));
  v.querySelectorAll('[data-plot]').forEach(b => b.onclick = ev => plotClick(+b.dataset.plot, ev));
  v.querySelectorAll('[data-do]').forEach(b => b.onclick = () => ({ work: () => t.work ? toast('✅ Already worked today!') : goToWork(), class: () => attendClass(), school: () => goToSchool(), cook: () => t.cooked ? toast('🍽️ You already had dinner.') : cookMenu(), sleep })[b.dataset.do]());
}

function goToSchool() {
  const t = dayState(), h = hourNow();
  if (t.school) return toast('✅ Already went today!');
  if (h >= 16 || h < 6) return toast('🏫 School\'s out for the day. Go tomorrow morning!');
  t.school = 1; passTime(360); markYear('school'); addStat('smarts', rnd(1, 3)); sfx('pop');
  const r = pick(['📝 Pop quiz! You knew every answer.', '🧪 Science lab: something fizzed.', '⚽ Gym class: you scored a goal!', '🎨 Art class was the best part.', '🍕 Pizza day in the cafeteria!', '😴 History was… long.', '📚 You finished a group project.']);
  toast(r); log(r);
  if (S.friends.length) pick(S.friends).rel = clamp(pick(S.friends).rel + 3);
  if (Math.random() < .25) setTimeout(() => quiz('🏫 Teacher\'s bonus question!'), 500);
  refresh();
}
function doAct(a, ev) {
  const t = dayState(), kid = S.age < 18;
  if (t.acts[a.id]) return;
  if (late()) return toast('😴 Too late. Get some sleep!');
  const cost = kid ? 0 : a.cost || 0;
  if (cost && S.money < cost) { sfx('bad'); return toast('💸 Not enough money!'); }
  if (cost) addMoney(-cost, ev);
  t.acts[a.id] = 1; S.flags.acts = (S.flags.acts || 0) + 1; passTime(a.t * 60);
  applyFx(a.fx, ev); let r = pick(a.r);
  markYear({ learn: 'learn', chore: 'productive', earn: 'productive', social: 'friend' }[a.cat] || 'did');
  if ((a.fx?.health || 0) >= 2) markYear('fit');
  if (a.friends && S.friends.length) S.friends.forEach(f => f.rel = clamp(f.rel + a.friends));
  if (a.pay) { const m = rnd(a.pay[0], a.pay[1]); addMoney(m, ev); r += ` +${fmt(m)}`; }
  if (a.give) { const got = shuffle(GROCERY.filter(g => g.cat === 'produce')).slice(0, a.give); got.forEach(g => S.fridge[g.id] = (S.fridge[g.id] || 0) + 1); r += ` Got ${got.map(g => g.e).join('')}`; }
  if (a.special === 'thrift' && Math.random() < .35) { const k = pick(Object.keys(OUTFITS).filter(k => !OUTFITS[k].rare && !S.owned.outfit.includes(k))); if (k) { S.owned.outfit.push(k); r = `You found a ${OUTFITS[k].n} for $3! (In your closet)`; } }
  if (a.special === 'paint' && S.age >= 14 && Math.random() < .2) { const m = rnd(50, 400); addMoney(m); r = `Someone bought your painting for ${fmt(m)}!`; }
  if (a.special === 'bake') { if (['flour', 'sugar', 'egg'].every(k => S.fridge[k] > 0)) { ['flour', 'sugar', 'egg'].forEach(k => S.fridge[k]--); r = 'Warm chocolate-chip cookies, from scratch!'; S.friends.forEach(f => f.rel = clamp(f.rel + 3)); } else { if (!kid) addMoney(-8); r = 'No flour or sugar, so you used a box mix ($8). Still yum!'; } }
  sfx('pop'); toast(`${a.e} ${r}`); log(`${a.e} ${r}`);
  if (a.ev && Math.random() < a.ev && window.lifeEvent) setTimeout(() => window.lifeEvent(a.evTag), 400);
  refresh();
}
function sleep() {
  if (modalOpen) return;
  const early = !late() && hourNow() < 21;
  if (hourNow() >= 6) passTime(1440 - S.clock + 7 * 60); else passTime(7 * 60 - S.clock);
  addStat('health', early ? 1 : 2); addStat('happy', 1); sfx('good');
  toast(`☀️ Good morning! Day ${S.day}.`); refresh();
}

/* ---------- grocery ---------- */
function grocery() {
  const cart = {}; let cat = 'produce';
  const cats = { produce: '🥕 Produce', pantry: '🥫 Pantry', dairy: '🥛 Dairy & eggs', protein: '🍗 Protein', seeds: '🌱 Seeds' };
  const price = k => CROPS[k.replace('seed_', '')] && k.startsWith('seed_') ? CROPS[k.slice(5)].seed : G[k].p;
  const total = () => Object.entries(cart).reduce((s, [k, n]) => s + price(k) * n, 0);
  modal({
    title: '🛒 Lifetown Market', cls: 'wide grocery',
    body: `<div class="chips gro-cats"></div><div class="gro-grid"></div><div class="cart"><div class="cart-items"></div><b class="cart-total"></b></div>`,
    buttons: [{ t: 'Leave', cls: 'soft' }, { t: '💳 Checkout', cls: 'pink', fn: () => {
      const tot = Math.round(total() * 100) / 100; if (!tot) { toast('🛒 Your cart is empty!'); return false; }
      const kid = S.age < 18; if (!kid && S.money < tot) { toast('💸 Not enough money!'); sfx('bad'); return false; }
      if (!kid) addMoney(-tot);
      Object.entries(cart).forEach(([k, n]) => { if (k.startsWith('seed_')) S.seeds = { ...(S.seeds || {}), [k.slice(5)]: ((S.seeds || {})[k.slice(5)] || 0) + n }; else S.fridge[k] = (S.fridge[k] || 0) + n; });
      sfx('coin'); toast(`🛍️ Bought ${Object.values(cart).reduce((a, b) => a + b, 0)} items${kid ? ' (Mom paid!)' : ` for ${fmt2(tot)}`}`); log(`🛒 Went grocery shopping.`); markYear('groceries');
    } }],
    onOpen: el => {
      const draw = () => {
        el.querySelector('.gro-cats').innerHTML = Object.entries(cats).map(([k, l]) => `<button class="chip ${k === cat ? 'sel' : ''}" data-c="${k}">${l}</button>`).join('');
        const items = cat === 'seeds' ? Object.entries(CROPS).map(([k, c]) => ({ id: 'seed_' + k, e: c.e, n: c.n + ' seeds', p: c.seed, sub: `${c.days} day${c.days > 1 ? 's' : ''} to grow` })) : GROCERY.filter(g => g.cat === cat).map(g => ({ ...g, sub: S.fridge[g.id] ? `Have ${S.fridge[g.id]}` : '' }));
        el.querySelector('.gro-grid').innerHTML = items.map(it => `<button class="gro ${cart[it.id] ? 'in' : ''}" data-k="${it.id}"><i>${it.e}</i><b>${it.n}</b><small>${fmt2(it.p)}${it.sub ? ' · ' + it.sub : ''}</small>${cart[it.id] ? `<em>${cart[it.id]}</em>` : ''}</button>`).join('');
        el.querySelector('.cart-items').innerHTML = Object.entries(cart).map(([k, n]) => `<button class="ci" data-rm="${k}" title="Remove one">${k.startsWith('seed_') ? '🌱' + CROPS[k.slice(5)].e : G[k].e}<small>×${n}</small></button>`).join('') || '<span class="muted small">Tap items to add them to your cart</span>';
        el.querySelector('.cart-total').textContent = `Total ${fmt2(total())}${S.age < 18 ? ' · parents pay' : ''}`;
        el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { cat = b.dataset.c; draw(); });
        el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { cart[b.dataset.k] = (cart[b.dataset.k] || 0) + 1; sfx('pop'); draw(); });
        el.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { const k = b.dataset.rm; if (--cart[k] <= 0) delete cart[k]; draw(); });
      };
      draw();
    },
  });
}

/* ---------- cooking ---------- */
const cookable = () => RECIPES.filter(r => r.need.every(k => S.fridge[k] > 0));
function cookMenu() {
  if (S.age < 10) return toast('🧑‍🍳 A grown-up has to help you cook!');
  if (dayState().cooked) return toast('🍽️ You already had dinner today.');
  const can = cookable();
  modal({
    title: '🍳 What\'s for dinner?', cls: 'wide',
    body: `<div class="recipes">${RECIPES.map(r => { const ok = r.need.every(k => S.fridge[k] > 0); return `<button class="recipe ${ok ? '' : 'locked'}" data-r="${r.id}" ${ok ? '' : 'disabled'}><i>${r.e}</i><b>${r.n}</b><span class="need">${r.need.map(k => `<em class="${S.fridge[k] > 0 ? 'have' : ''}">${G[k].e}</em>`).join('')}</span><small>${fxChips({ health: r.h, happy: r.j })}</small></button>`; }).join('')}</div>
      ${can.length ? '' : '<p class="muted">You don\'t have ingredients for anything yet. Hit the 🛒 grocery store or harvest your garden!</p>'}`,
    buttons: [{ t: 'Never mind', cls: 'soft' }, { t: '🛒 Grocery store', fn: () => setTimeout(grocery, 30) }],
    onOpen: (el, close) => el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { close(); setTimeout(() => cook(RECIPES.find(r => r.id === b.dataset.r)), 30); }),
  });
}
function cook(r) {
  const decoys = shuffle(GROCERY.filter(g => !r.need.includes(g.id))).slice(0, 3);
  const tiles = shuffle([...r.need.map(k => G[k]), ...decoys]);
  let added = [], oops = 0, heat = null;
  modal({
    cls: 'mg-modal',
    body: `<div class="mg cookmg"><div class="mg-top"><span class="mg-title">🍳 <b>${r.n}</b></span><span class="mg-prog">Step 1 of 2</span></div>
      <div class="mg-body"><p class="ck-step">Add the right ingredients to the pan</p>
        <div class="pan-wrap"><div class="pan"><div class="pan-in"></div><div class="steam">♨️</div></div></div>
        <div class="ck-tiles">${tiles.map(g => `<button class="ing" data-g="${g.id}"><i>${g.e}</i>${g.n}</button>`).join('')}</div></div></div>`,
    buttons: [],
    onOpen: (el, close) => {
      const body = el.querySelector('.mg-body'), pan = el.querySelector('.pan-in');
      el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
        const k = b.dataset.g; b.disabled = true;
        if (!r.need.includes(k)) { oops++; b.classList.add('wrong'); sfx('bad'); toast(`🤔 ${G[k].n} doesn't belong in ${r.n}!`); return; }
        added.push(k); pan.insertAdjacentHTML('beforeend', `<span class="drop">${G[k].e}</span>`); sfx('pop');
        if (added.length === r.need.length) setTimeout(stepHeat, 500);
      });
      const stepHeat = () => {
        el.querySelector('.mg-prog').textContent = 'Step 2 of 2';
        const L = r.cold ? ['too soon', 'perfect', 'overdone', 'Mix it until it\'s just right!', '🥢 Done!'] : ['raw', 'golden', 'burnt', 'Stop the heat when it\'s perfectly golden!', '🔥 Stop!'];
        body.innerHTML = `<p class="ck-step">${L[3]}</p><div class="pan-wrap"><div class="${r.cold ? 'bowl' : 'pan'} cooking"><div class="pan-in">${added.map(k => `<span>${G[k].e}</span>`).join('')}</div></div></div>
          <div class="heat ${r.cold ? 'cold' : ''}"><div class="hz raw">${L[0]}</div><div class="hz gold">${L[1]}</div><div class="hz burnt">${L[2]}</div><div class="needle"></div></div><button class="btn big pink" id="ckStop">${L[4]}</button>`;
        let x = 0, dir = 1, raf;
        const nd = body.querySelector('.needle');
        const loop = () => { x += dir * 1.3; if (x > 100 || x < 0) { dir *= -1; x = clamp(x, 0, 100); } nd.style.left = x + '%'; raf = requestAnimationFrame(loop); };
        loop();
        body.querySelector('#ckStop').onclick = () => { cancelAnimationFrame(raf); heat = x >= 40 && x <= 62 ? 1 : x >= 32 && x <= 70 ? .5 : 0; finish(); };
      };
      const finish = () => {
        const stars = clamp(3 - oops - (heat === 1 ? 0 : heat ? 1 : 2), 0, 3);
        r.need.forEach(k => S.fridge[k]--);
        const t = dayState(); t.cooked = `${r.e} ${r.n} ${'⭐'.repeat(stars)}`; passTime(60); markYear('cook');
        const mult = [.3, .6, 1, 1.4][stars];
        const fx = { health: Math.round(r.h * mult) + 1, happy: Math.round(r.j * mult) };
        applyFx(fx); if (stars === 3) { S.flags.chef3 = 1; confetti(50); sfx('win'); } else sfx(stars ? 'good' : 'bad');
        const fam = [S.partner && S.partner.status !== 'dating' ? S.partner.name.split(' ')[0] : null, ...S.kids.filter(k => S.age - k.born < 18).map(k => k.name.split(' ')[0])].filter(Boolean);
        if (fam.length) { if (S.partner) S.partner.rel = clamp(S.partner.rel + 2 + stars * 2); }
        log(`${r.e} Cooked ${r.n} ${'⭐'.repeat(stars) || '(a little burnt)'}${fam.length ? ' for the family' : ''}.`);
        body.innerHTML = `<div class="shift-done"><div class="plate"><span>${r.e}</span></div><div class="sd-stars">${[0, 1, 2].map(i => `<span class="${i < stars ? 'on' : ''}" style="animation-delay:${i * .18}s">★</span>`).join('')}</div>
          <h3>${['Edible… mostly.', 'Not bad!', 'Delicious!', 'Chef\'s kiss! 🤌'][stars]}</h3><p>${fam.length ? `You ate with ${fam.join(', ')}. ${stars >= 2 ? 'Everyone asked for seconds!' : 'They were polite about it.'}` : ['Takeout might have been safer.', 'Simple but satisfying.', 'A cozy dinner for one.', 'Restaurant quality, at home!'][stars]}</p>
          <div class="fxrow">${fxChips(fx)}</div><button class="btn pink big" id="ckOk">Yum ✨</button></div>`;
        body.querySelector('#ckOk').onclick = () => close();
      };
    },
  });
}

/* ---------- garden ---------- */
function plotHTML(p, n) {
  if (!p) return `<button class="plot empty" data-plot="${n}"><span>＋</span><small>Plant</small></button>`;
  const c = CROPS[p.c], ripe = p.g >= c.days, wet = p.w === S.day || (window.weatherOf?.(S.day) === 'rain');
  const icon = ripe ? c.e : p.g === 0 ? '🌱' : p.g / c.days < .67 ? '🌿' : '🪴';
  return `<button class="plot ${ripe ? 'ripe' : ''} ${wet ? 'wet' : ''}" data-plot="${n}"><span class="${ripe ? 'bounce' : ''}">${icon}</span><small>${ripe ? 'Harvest!' : `${c.n} · ${p.g}/${c.days}`}</small>${!ripe && !wet ? '<em>💧</em>' : ''}</button>`;
}
function plotClick(n, ev) {
  const p = S.garden.plots[n];
  if (!p) {
    const seeds = Object.entries(S.seeds || {}).filter(([, c]) => c > 0);
    if (!seeds.length) return modal({ title: '🌱 No seeds yet', body: '<p>Buy seeds in the <b>🌱 Seeds</b> aisle at the grocery store.</p>', buttons: [{ t: 'OK', cls: 'soft' }, { t: '🛒 Go shopping', cls: 'pink', fn: () => setTimeout(grocery, 30) }] });
    return modal({ title: '🌱 What will you plant?', body: `<div class="seed-pick">${seeds.map(([k, c]) => `<button class="gro" data-s="${k}"><i>${CROPS[k].e}</i><b>${CROPS[k].n}</b><small>×${c} · ${CROPS[k].days}d</small></button>`).join('')}</div>`, buttons: [{ t: 'Cancel', cls: 'soft' }],
      onOpen: (el, close) => el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const k = b.dataset.s; S.seeds[k]--; S.garden.plots[n] = { c: k, g: 0, w: S.day }; sfx('pop'); toast(`🌱 Planted ${CROPS[k].n}, and watered it!`); close(); }) });
  }
  const c = CROPS[p.c];
  if (p.g >= c.days) {
    const n2 = rnd(2, 3); S.garden.plots[n] = null; S.flags.harvest = 1;
    if (c.flower) { addStat('happy', 4, ev); const m = n2 * 6; addMoney(m); toast(`${c.e} Harvested ${c.n}! Kept a bouquet and sold the rest for ${fmt(m)}.`); }
    else { S.fridge[p.c] = (S.fridge[p.c] || 0) + n2; floatText(ev, `+${n2} ${c.e}`, 'good'); toast(`${c.e} Harvested ${n2} ${c.n.toLowerCase()}! (In your fridge)`); }
    sfx('coin'); markYear('garden'); log(`🧺 Harvested ${c.n.toLowerCase()} from the garden.`); return refresh();
  }
  if (p.w === S.day) return toast(`💧 ${c.n} already watered today. It grows overnight!`);
  p.w = S.day; markYear('garden'); sfx('pop'); floatText(ev, '💧', 'good'); refresh();
}
function gardenNewDay() {
  const rainy = window.weatherOf?.(S.day - 1) === 'rain';
  S.garden?.plots.forEach(p => { if (p && p.g < CROPS[p.c].days && (p.w === S.day - 1 || rainy)) p.g++; });
}
window.yearEndExtras = () => { S.garden?.plots.forEach(p => { if (p) p.g = CROPS[p.c].days; }); };

/* ---------- vacations ---------- */
let onVacation = false;
function vacation(d) {
  const kid = S.age < 18;
  if (kid && S.used.famvac) return toast('🧳 One family trip a year! Ask again after your birthday.');
  if (!kid && S.money < d.cost) { sfx('bad'); return toast(`💸 ${d.n} costs ${fmt(d.cost)}. Keep saving!`); }
  modal({
    title: `${d.e} ${d.n}`, body: `<div class="pc-art big" style="background:${d.sky}"><span>${d.art}</span></div><p>${kid ? 'Your family is heading off on a trip!' : `A 3-day trip for <b>${fmt(d.cost)}</b>.`} You'll do two activities, maybe have an adventure, and bring home a souvenir.</p>`,
    buttons: [{ t: 'Not now', cls: 'soft' }, { t: '✈️ Let\'s go!', cls: 'pink', fn: () => { setTimeout(() => trip(d), 30); } }],
  });
}
function trip(d) {
  const kid = S.age < 18; if (kid) S.used.famvac = 1; else addMoney(-d.cost);
  onVacation = true; let picks = 0, total = {}; const story = [];
  const add = fx => Object.entries(fx).forEach(([k, v]) => total[k] = (total[k] || 0) + v);
  modal({
    cls: 'mg-modal trip',
    body: `<div class="mg"><div class="trip-art" style="background:${d.sky}"><span>${d.art}</span><b>${d.e} ${d.n}</b></div><div class="mg-body"></div></div>`,
    buttons: [],
    onOpen: (el, close) => {
      const body = el.querySelector('.mg-body');
      const acts = () => {
        body.innerHTML = `<p class="ck-step">${picks ? 'Day 2' : 'Day 1'} · Pick ${picks ? 'one more' : 'an activity'}</p><div class="trip-acts">${d.acts.map((a, n) => `<button class="tact ${story.some(s => s.n === n) ? 'done' : ''}" data-n="${n}" ${story.some(s => s.n === n) ? 'disabled' : ''}><i>${a[0]}</i><b>${a[1]}</b></button>`).join('')}</div><div class="trip-log">${story.map(s => `<p>${s.t}</p>`).join('')}</div>`;
        body.querySelectorAll('.tact').forEach(b => b.onclick = () => {
          const a = d.acts[+b.dataset.n]; let fx = { ...a[3] }, txt = `${a[0]} ${a[2]}`;
          if (Math.random() < .12) { fx = { happy: 1, health: -2 }; txt = `${a[0]} ${pick(['It rained the whole time, but you made the best of it.', 'You got a little sunburned, oops.', 'Super crowded, but still fun.'])}`; }
          applyFx(fx); add(fx); story.push({ n: +b.dataset.n, t: txt + ` <span class="fxrow">${fxChips(fx)}</span>` }); picks++; sfx('good');
          if (picks < 2) acts(); else setTimeout(Math.random() < .65 ? adventure : end, 300);
        });
      };
      const adventure = () => {
        const e = pick(TRAVEL_EVENTS);
        body.innerHTML = `<p class="ck-step">Day 3 · Plot twist!</p><p class="big-q">${e.q}</p><div class="trip-acts">${e.o.map((o, n) => `<button class="tact" data-n="${n}"><b>${o[0]}</b></button>`).join('')}</div>`;
        body.querySelectorAll('.tact').forEach(b => b.onclick = () => { const r = e.o[+b.dataset.n][1](); story.push({ t: `🎲 ${r}` }); sfx('pop'); end(); });
      };
      const end = () => {
        const first = !S.flags.trips[d.id]; S.flags.trips[d.id] = (S.flags.trips[d.id] || 0) + 1; S.flags.vacation = 1;
        if (first) { S.owned.furn[d.souv] = (S.owned.furn[d.souv] || 0) + 1; }
        addStat('happy', 4); add({ happy: 4 });
        onVacation = false; passTime(2 * 1440);
        log(`${d.e} Vacation in ${d.n}!`); confetti(60); sfx('win');
        body.innerHTML = `<div class="shift-done"><h3>Home sweet home 🏡</h3><div class="trip-log">${story.map(s => `<p>${s.t}</p>`).join('')}</div>
          ${first ? `<div class="souv"><span>${FURNITURE[d.souv].e}</span><div><small>Souvenir</small><b>${FURNITURE[d.souv].n}</b><small>Added to your Home inventory</small></div></div>` : ''}
          <div class="fxrow">${fxChips(total)}</div><button class="btn pink big" id="tOk">Unpack ✨</button></div>`;
        body.querySelector('#tOk').onclick = () => close();
      };
      acts();
    },
  });
}

/* ---------- hooks ---------- */
const _prevNewDay = window.onNewDay || (typeof onNewDay === 'function' ? onNewDay : null);
window.onNewDay = () => {
  _prevNewDay?.(); gardenNewDay();
  if (!onVacation && !S.jail && S.age >= 8 && Math.random() < .22 && window.lifeEvent) setTimeout(() => window.lifeEvent(), 1500);
  if (tab === 'day') renderView();
};
window.renderDay = renderDay;

GOALS.push(
  { id: 'study', e: '📜', n: 'Graduate from any school or academy', test: () => S.edu.done.length > 0 },
  { id: 'shift3', e: '🌟', n: 'Earn 3 stars on a work shift', test: () => S.flags.perfectShift },
  { id: 'outstanding', e: '🏆', n: 'Get an Outstanding annual review', test: () => S.flags.outstanding },
  { id: 'chef', e: '👩‍🍳', n: 'Cook a 3-star dinner', test: () => S.flags.chef3 },
  { id: 'harvest', e: '🧺', n: 'Harvest something you grew', test: () => S.flags.harvest },
  { id: 'globe', e: '🌍', n: 'Visit 3 vacation spots', test: () => Object.keys(S.flags.trips || {}).length >= 3 },
  { id: 'busy', e: '🗓️', n: 'Do 25 daily activities', test: () => (S.flags.acts || 0) >= 25 },
  { id: 'brave', e: '🦸', n: 'Face down a robber', test: () => S.flags.robbed },
);
