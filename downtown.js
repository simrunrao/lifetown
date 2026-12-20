/* ================= DOWNTOWN: public places you can walk into from the Town tab ================= */

const FORTUNES = ['A surprise is waiting for you at the grocery store.', 'Someone in town is thinking about you right now.', 'Your next trivia answer will be lucky.', 'Water your plants. Trust me.', 'Big money is coming… eventually.', 'Love is closer than you think. Check Sparkd.', 'Avoid the back alley this week. 👀', 'A pet will choose you soon.'];
const free = () => S.age < 18;
const go2 = (t, sub) => (close) => { close(); if (sub) sub(); setTimeout(() => go(t), 30); };
function hangWith(ev, fx, msg) {
  const f = S.partner || pick(S.friends); if (!f) { toast('🤝 Make some friends first! Try the park.'); return false; }
  f.rel = clamp(f.rel + rnd(6, 12)); applyFx(fx, ev); markYear(S.partner === f ? 'love' : 'friend'); sfx('good');
  const line = `${msg} with ${f.name.split(' ')[0]}!`; toast(line); log(line); return true;
}
const VENUES = {
  park: { n: 'Central Park', e: '🌳', wall: '#8fd18a', roof: '#4fa94f', bg: ['#8fd18a', '#e9ffe0'], art: '🌳 🦆 🪁 🌷 ⛲', sub: 'Fresh air and friendly faces', spots: () => [
    { e: '🦆', n: 'Feed the ducks', tag: 'Free', once: 'ducks', fn: ev => spotDo(ev, { hrs: .5, fx: { happy: 3 }, r: ['🦆 A duck followed you all the way to the fountain.', '🦆 The geese got aggressive. You ran.'] }) },
    { e: '🛝', n: 'Playground', tag: 'Kids', lock: () => S.age > 12 ? 'You\'re too big for the slide!' : '', once: 'play', fn: ev => spotDo(ev, { fx: { happy: 4, health: 2 }, mark: 'fit', r: ['🛝 You went down the big slide 20 times.', '🛝 You made a friend on the swings!'] }) },
    { e: '🏃', n: 'Jog the trail', tag: '1h', lock: () => S.age < 8 ? 'Ages 8+' : '', once: 'jog', fn: ev => spotDo(ev, { fx: { health: 4 }, mark: 'fit', r: ['🏃 Personal best!', '🏃 You passed a man walking a cat.'] }) },
    { e: '🧘', n: 'Yoga on the lawn', tag: '1h', lock: () => S.age < 12 ? 'Ages 12+' : '', once: 'yoga', fn: ev => spotDo(ev, { fx: { health: 2, happy: 2 }, mark: 'fit', r: ['🧘 Namaste.', '🧘 A butterfly landed on you mid-pose.'] }) },
    { e: '🧺', n: 'Picnic', tag: '$10', once: 'picnic', fn: ev => spotDo(ev, { cost: 10, hrs: 2, fx: { happy: 4 }, r: ['🧺 Sandwiches taste better outside.'] }) },
    { e: '🪁', n: 'Fly a kite', tag: '$5', once: 'kite', fn: ev => spotDo(ev, { cost: 5, fx: { happy: 3 }, r: ['🪁 It flew so high!', '🪁 It got stuck in a tree. Classic.'] }) },
    { e: '♟️', n: 'Chess tables', tag: '1h', lock: () => S.age < 6 ? 'Ages 6+' : '', once: 'chess', fn: ev => spotDo(ev, { fx: { smarts: 3 }, mark: 'learn', r: ['♟️ You beat a retired grandmaster. (He might have let you win.)', '♟️ Checkmate in 14 moves!'] }) },
    { e: '🐕', n: 'Dog park', tag: 'Bring your dog', lock: () => !(S.pets || []).some(p => p.kind === 'dog') ? 'You need a dog' : '', once: 'dogpark', fn: ev => { S.pets.filter(p => p.kind === 'dog').forEach(p => { p.joy = clamp(p.joy + 15); p.bond = clamp(p.bond + 5); }); markYear('pet'); return spotDo(ev, { fx: { happy: 4 }, r: ['🐕 Your dog made five new friends.', '🐕 Zoomies!!!'] }); } },
    { e: '🍦', n: 'Ice cream truck', tag: '$4', fn: ev => spotDo(ev, { cost: 4, hrs: .25, fx: { happy: 2 }, r: ['🍦 Strawberry, with sprinkles.', '🍦 It melted down your arm. Worth it.'] }) },
    { e: '🎸', n: 'Busk for tips', tag: 'Earn', lock: () => S.age < 13 ? 'Ages 13+' : '', once: 'busk', fn: ev => { const m = Math.round(rnd(5, 40) * (S.stats.happy + S.stats.looks) / 100); addMoney(m, ev); markYear('productive'); return spotDo(ev, { hrs: 2, fx: { happy: 2 }, r: [`🎸 You played for an hour. +${fmt(m)} in your guitar case.`] }); } },
    { e: '👋', n: 'Meet someone', tag: 'Make a friend', fn: (ev, close) => { close(); const p = npc(); setTimeout(() => chatNPC(p), 30); } },
  ] },
  mall: { n: 'Sunny Mall', e: '🛍️', wall: '#ffc7dd', roof: '#ff6fa3', bg: ['#ffc7dd', '#fff0f6'], art: '🛍️ 👗 💎 🍦 🎠', sub: 'Three floors of fun', spots: () => [
    { e: '👗', n: 'Fashion boutique', tag: 'Clothes', fn: go2('shop', () => { shopCat = 'fashion'; }) },
    { e: '🛋️', n: 'Home store', tag: 'Furniture', fn: go2('shop', () => { shopCat = 'furniture'; }) },
    { e: '💇', n: 'Hair salon', tag: '$40 blowout', once: 'salon', fn: ev => spotDo(ev, { cost: 40, fx: { looks: 4 }, r: ['💇 Your hair has never looked better.', '💇 The stylist talked the whole time, but wow.'] }) },
    { e: '💎', n: 'Jewelry counter', tag: () => S.partner ? '$400 gift' : 'Window shop', fn: ev => S.partner ? (S.money < 400 ? (toast('💸 Not enough money!'), false) : (addMoney(-400, ev), S.partner.rel = clamp(S.partner.rel + 14), markYear('love'), toast(`💎 ${S.partner.name.split(' ')[0]} gasped when they saw it!`), true)) : spotDo(ev, { hrs: .5, fx: { happy: 1 }, r: ['💎 So sparkly. So expensive.'] }) },
    { e: '🧸', n: 'Toy store', tag: '$25 teddy', lock: () => S.age > 14 ? '' : '', fn: ev => { if (!free() && S.money < 25) return toast('💸 Not enough money!'), false; if (!free()) addMoney(-25, ev); S.owned.furn.teddy = (S.owned.furn.teddy || 0) + 1; toast('🧸 A new teddy bear! (Home → inventory)'); } },
    { e: '🍔', n: 'Food court', tag: 'Eat', fn: (ev, close) => { close(); setTimeout(() => mealModal(true), 30); } },
    { e: '🛼', n: 'Roller rink', tag: '$10', once: 'rink', fn: ev => spotDo(ev, { cost: 10, fx: { happy: 4, health: 2 }, mark: 'fit', r: ['🛼 You only fell twice!', '🛼 Couples skate song came on…'] }) },
    { e: '📸', n: 'Photo booth', tag: 'Say cheese', fn: (ev, close) => { close(); setTimeout(() => window.photoBooth?.(), 30); } },
    { e: '🕹️', n: 'Game Corner', tag: 'Tickets & prizes', fn: (ev, close) => { close(); setTimeout(gameCorner, 30); } },
  ] },
  bowl: { n: 'Lucky Strike Lanes', e: '🎳', wall: '#c9d0ff', roof: '#5b6bd1', bg: ['#3b3f8f', '#9aa6ff'], art: '🎳 🎱 🍟 🏆', sub: 'Shoes included', spots: () => [
    { e: '🎳', n: 'Bowl a game', tag: free() ? 'Free' : '$15', fn: (ev, close) => { if (!free() && S.money < 15) return toast('💸 $15 please!'), false; if (!free()) addMoney(-15); passTime(60); close(); setTimeout(() => runGame('bowling', { back: () => venue('bowl'), onEnd: (s, i) => { if (i.raw >= 80) { S.flags.bowl = 1; return ['🏆 Personal best!']; } return []; } }), 30); } },
    { e: '👫', n: 'Bowl with someone', tag: () => S.partner ? `with ${S.partner.name.split(' ')[0]}` : S.friends.length ? 'with a friend' : 'Need a friend', once: 'bowlf', fn: ev => hangWith(ev, { happy: 5 }, '🎳 Bowling night') },
    { e: '🏆', n: 'League night', tag: 'Win $500', lock: () => S.age < 16 ? 'Ages 16+' : '', once: 'league', fn: (ev, close) => { close(); setTimeout(() => runGame('bowling', { title: 'League night', again: false, back: () => venue('bowl'), onEnd: (s, i) => { if (i.raw >= 75) { addMoney(500); S.flags.bowl = 1; return ['<span class="pos">🏆 League champs! +$500</span>']; } return ['Better luck next week.']; } }), 30); } },
    { e: '🍟', n: 'Snack bar', tag: '$8', fn: ev => spotDo(ev, { cost: 8, hrs: .5, fx: { happy: 2, health: -1 }, r: ['🍟 Chili cheese fries. No regrets.'] }) },
    { e: '🧸', n: 'Claw machine', tag: '$2', fn: ev => { if (!free() && S.money < 2) return toast('💸 $2!'), false; if (!free()) addMoney(-2, ev); const r = Math.random(); if (r < .01) { S.owned.furn.unicorn = (S.owned.furn.unicorn || 0) + 1; confetti(); toast('🦄 NO WAY. You won the ✨ Unicorn Plush!'); } else if (r < .2) { S.owned.furn.teddy = (S.owned.furn.teddy || 0) + 1; sfx('win'); toast('🧸 Got one! A teddy bear.'); } else { sfx('bad'); toast('🫳 So close… it slipped.'); } } },
  ] },
  fair: { n: 'Starlight Fair', e: '🎡', wall: '#ffe29a', roof: '#ff6f91', bg: ['#ff9cc2', '#ffe29a'], art: '🎡 🎢 🎠 🍭 🎪', sub: 'Rides, games and cotton candy', spots: () => [
    { e: '🎢', n: 'Roller coaster', tag: '$8', lock: () => S.age < 7 ? 'Too short to ride!' : '', fn: ev => spotDo(ev, { cost: 8, fx: { happy: 6 }, r: () => Math.random() < .15 ? (addStat('health', -2), '🤢 Third time in a row was a mistake.') : pick(['🎢 AAAAAA!! Again!', '🎢 You screamed the whole way. Loved it.']) }) },
    { e: '🎠', n: 'Carousel', tag: '$4', fn: ev => spotDo(ev, { cost: 4, hrs: .5, fx: { happy: 3 }, r: ['🎠 You picked the unicorn, obviously.'] }) },
    { e: '👻', n: 'Haunted house', tag: '$6', lock: () => S.age < 6 ? 'Too scary!' : '', once: 'haunt', fn: ev => spotDo(ev, { cost: 6, fx: { happy: 4 }, r: () => S.partner ? (S.partner.rel = clamp(S.partner.rel + 6), `👻 ${S.partner.name.split(' ')[0]} grabbed your hand the whole time.`) : pick(['👻 A zombie jumped out and you punched the air.', '👻 You were braver than you thought!']) }) },
    { e: '⭕', n: 'Ring toss', tag: 'Win tickets', fn: (ev, close) => { close(); setTimeout(() => runGame('ringtoss', { tickets: true, back: () => venue('fair') }), 30); } },
    { e: '🔨', n: 'Bop-a-mole', tag: 'Win tickets', fn: (ev, close) => { close(); setTimeout(() => runGame('whack', { tickets: true, back: () => venue('fair') }), 30); } },
    { e: '🎡', n: 'Ferris wheel', tag: '$5', fn: ev => spotDo(ev, { cost: 5, fx: { happy: 4 }, r: () => S.partner ? (S.partner.rel = clamp(S.partner.rel + 8), markYear('love'), `🎡 A kiss at the very top with ${S.partner.name.split(' ')[0]}. 💋`) : '🎡 You could see the whole town!' }) },
    { e: '🍭', n: 'Cotton candy', tag: '$4', fn: ev => spotDo(ev, { cost: 4, hrs: .25, fx: { happy: 3, health: -1 }, r: ['🍭 Pink and fluffy. Sticky fingers forever.'] }) },
    { e: '🔮', n: 'Fortune teller', tag: '$10', once: 'fortune', fn: ev => spotDo(ev, { cost: 10, hrs: .5, fx: { happy: 1 }, r: () => '🔮 "' + pick(FORTUNES) + '"' }) },
  ] },
  pool: { n: 'Splash Beach Club', e: '🏊', wall: '#bfe9ff', roof: '#3fa9e0', bg: ['#5fd0ff', '#d8f6ff'], art: '🏊 🌊 🏖️ 🍹 🦩', sub: 'Pool, sand and sun', spots: () => [
    { e: '🏊', n: 'Swim laps', tag: '1h', lock: () => S.age < 5 ? 'Floaties only!' : '', once: 'swim', fn: ev => spotDo(ev, { fx: { health: 4 }, mark: 'fit', r: ['🏊 Twenty laps!', '🏊 You raced a stranger and won.'] }) },
    { e: '💦', n: 'Cannonball contest', tag: 'Win $50', once: 'cannon', fn: ev => { const w = Math.random() < .3; if (w) addMoney(50, ev); return spotDo(ev, { fx: { happy: 4 }, r: [w ? '💦 BIGGEST SPLASH! You won $50!' : '💦 Great splash… but a kid in a shark hat won.'] }); } },
    { e: '☀️', n: 'Sunbathe', tag: '2h', once: 'sun', fn: ev => spotDo(ev, { hrs: 2, fx: Math.random() < .15 ? { health: -2 } : { looks: 2, happy: 2 }, r: ['☀️ Golden!', '☀️ You fell asleep and woke up with a funny tan line.'] }) },
    { e: '🏄', n: 'Surf lesson', tag: '$40', lock: () => S.age < 10 ? 'Ages 10+' : '', once: 'surf', fn: ev => spotDo(ev, { cost: 40, hrs: 2, fx: { health: 3, happy: 4 }, mark: 'fit', r: ['🏄 You stood up! For two whole seconds!', '🏄 Wipeout… then a perfect wave.'] }) },
    { e: '🍹', n: 'Smoothie bar', tag: '$7', fn: ev => spotDo(ev, { cost: 7, hrs: .25, fx: { health: 1, happy: 2 }, r: ['🍹 Mango-pineapple bliss.'] }) },
  ] },
  club: { n: 'Neon Nights Club', e: '🪩', wall: '#3a3567', roof: '#ff4fd8', bg: ['#2b1d4f', '#ff4fd8'], art: '🪩 🎧 💃 🍸 ✨', sub: '18+ · open late', age: 18, spots: () => [
    { e: '🪩', n: 'Hit the dance floor', tag: 'Rhythm game', night: true, fn: (ev, close) => { close(); setTimeout(() => runGame('club', { back: () => venue('club') }), 30); } },
    { e: '💘', n: 'Meet someone', tag: 'Get their number', night: true, once: 'clubmeet', fn: (ev, close) => { close(); setTimeout(clubMeet, 30); } },
    { e: '🍸', n: 'VIP booth', tag: '$200', night: true, once: 'vip', fn: ev => spotDo(ev, { cost: 200, hrs: 2, fx: { happy: 6, looks: 1 }, r: ['🍸 Bottle service and a view of the whole floor.', '🍸 A celebrity waved at you!'] }) },
    { e: '🎤', n: 'Karaoke room', tag: '$20', night: true, fn: ev => spotDo(ev, { cost: 20, hrs: 2, fx: { happy: 5 }, r: ['🎤 Your power ballad brought the house down.'] }) },
  ] },
  casino: { n: 'Starlight Casino', e: '🎰', wall: '#2b1d4f', roof: '#f5c84c', age: 18, open: () => casino() },
  arcade: { n: 'Game Corner', e: '🕹️', wall: '#d6c7ff', roof: '#5b3fd1', open: () => gameCorner() },
  theater: { n: 'Velvet Theater', e: '🎭', wall: '#ffd1e0', roof: '#8a3b5c', bg: ['#8a3b5c', '#ffd1e0'], art: '🎭 🎬 🍿 🎤', sub: 'Shows, movies and open mic', spots: () => [
    { e: '🎭', n: 'Watch a play', tag: '$25', once: 'play', fn: ev => spotDo(ev, { cost: 25, hrs: 3, fx: { happy: 5, smarts: 1 }, r: ['🎭 A standing ovation. You cried a little.', '🎭 A musical! You\'ll be humming it for weeks.'] }) },
    { e: '🎬', n: 'Catch a movie', tag: '$12', once: 'movie', fn: ev => spotDo(ev, { cost: 12, hrs: 2, fx: { happy: 4 }, r: ['🎬 What a twist!', '🎬 The popcorn was the real star.'] }) },
    { e: '🎤', n: 'Open-mic comedy', tag: 'Brave?', lock: () => S.age < 13 ? 'Ages 13+' : '', once: 'mic', fn: (ev, close) => { close(); setTimeout(openMic, 30); } },
    { e: '🍿', n: 'Popcorn', tag: '$6', fn: ev => spotDo(ev, { cost: 6, hrs: .2, fx: { happy: 2 }, r: ['🍿 Extra butter.'] }) },
  ] },
  shelter: { n: 'Paws & Whiskers', e: '🐾', wall: '#d8f5d0', roof: '#5cb85c', open: () => { loveTab = 'pets'; go('love'); } },
  cityhall: { n: 'City Hall', e: '🏛️', wall: '#eef1f6', roof: '#8a96b0', bg: ['#a7b4cf', '#f5f7fb'], art: '🏛️ 📜 🗳️ ⚖️', sub: () => S.mayor ? `🎖️ Mayor ${S.name}'s office` : 'Paperwork, but make it cute', spots: () => [
    { e: '📝', n: 'Adoption agency', tag: 'Grow your family', fn: go2('love', () => { loveTab = 'adopt'; }) },
    { e: '💍', n: 'Courthouse wedding', tag: '$150, quick & sweet', lock: () => S.partner?.status !== 'engaged' ? 'Get engaged first' : '', fn: go2('love', () => { wedPlan().venue = 0; loveTab = 'wedding'; }) },
    { e: '🪪', n: 'Change your name', tag: '$50', lock: () => S.age < 18 ? 'Ages 18+' : '', fn: (ev, close) => { close(); setTimeout(renameMe, 30); } },
    { e: '🗳️', n: 'Run for mayor', tag: '$10,000 campaign', lock: () => S.mayor ? 'You ARE the mayor!' : S.age < 25 ? 'Ages 25+' : S.jail || S.fugitive ? 'Not with your record…' : S.flags.ran === S.age ? 'Next election: next year' : '', fn: (ev, close) => { close(); setTimeout(runForMayor, 30); } },
    { e: '🎉', n: 'Throw a town festival', tag: 'Mayor only', lock: () => !S.mayor ? 'Only the mayor can' : S.flags.fest === S.age ? 'Once a year' : '', fn: ev => { S.flags.fest = S.age; S.friends.forEach(f => f.rel = clamp(f.rel + 8)); confetti(120); sfx('win'); return spotDo(ev, { hrs: 4, fx: { happy: 8 }, r: [`🎉 The whole town partied in the square. ${S.townName} loves you!`] }); } },
  ] },
  police: { n: 'Police Station', e: '🚓', wall: '#cfe0ff', roof: '#3d6fd1', bg: ['#5a8fd8', '#e4eefb'], art: '🚓 👮 🚨 🐕‍🦺', sub: 'Serve and protect', spots: () => [
    { e: '🙋', n: 'Turn yourself in', tag: 'Fugitives only', lock: () => !S.fugitive ? 'You\'re not wanted (good!)' : '', fn: (ev, close) => { close(); const y = rnd(1, 3); setTimeout(() => modal({ title: '🙋 You turned yourself in', body: `<p>The judge respected your honesty: just <b>${y} year${y > 1 ? 's' : ''}</b>.</p>`, buttons: [{ t: 'OK', fn: () => { S.fugitive = null; setTimeout(() => goToJail(y, { n: 'Escaping custody' }), 30); } }] }), 30); } },
    { e: '🚓', n: 'Ride-along', tag: 'Kids love it', lock: () => S.age < 6 || S.age > 15 ? 'Ages 6–15' : '', once: 'ride', fn: ev => spotDo(ev, { hrs: 2, fx: { happy: 6 }, r: ['🚓 They let you turn on the siren!'] }) },
    { e: '📢', n: 'Report a crime', tag: 'Be a hero', once: 'report', fn: ev => { const reward = Math.random() < .3 ? 100 : 0; if (reward) addMoney(reward, ev); return spotDo(ev, { hrs: .5, fx: { happy: 2 }, r: [reward ? '📢 Your tip cracked the case! +$100 reward.' : '📢 They said they\'d look into it.'] }); } },
    { e: '🐕‍🦺', n: 'Pet the K-9', tag: 'Good boy', once: 'k9', fn: ev => spotDo(ev, { hrs: .2, fx: { happy: 3 }, r: ['🐕‍🦺 Officer Biscuit gave you a high five.'] }) },
  ] },
  bank: { n: 'Lifetown Bank', e: '🏦', wall: '#fff6dc', roof: '#c9a14c', bg: ['#c9a14c', '#fff6dc'], art: '🏦 💰 💳 📈', sub: 'Your money, working for you', age: 13, spots: () => [
    { e: '📈', n: 'Invest', tag: 'Stocks & crypto', fn: go2('money', () => { moneyTab = 'invest'; }) },
    { e: '🏦', n: 'Loans', tag: '8% interest', fn: go2('money', () => { moneyTab = 'invest'; }) },
    { e: '🏡', n: 'Mortgages & homes', tag: 'Buy or build', fn: go2('money', () => { moneyTab = 'house'; }) },
    { e: '🏘️', n: 'Real estate office', tag: 'Be a landlord', fn: go2('money', () => { moneyTab = 'land'; }) },
  ] },
  airport: { n: 'Lifetown Airport', e: '✈️', wall: '#e4f3ff', roof: '#5aa0e6', bg: ['#8fd3ff', '#e4f3ff'], art: '✈️ 🧳 🌍 🛫', sub: 'Where to next?', spots: () => [
    { e: '🏖️', n: 'Book a vacation', tag: 'Day tab', fn: (ev, close) => { close(); setTimeout(() => { go('day'); setTimeout(() => document.querySelector('.vac-card')?.scrollIntoView({ behavior: 'smooth' }), 120); }, 30); } },
    { e: '🌍', n: 'Move to a new city', tag: 'One-way ticket', lock: () => S.age < 18 ? 'Ages 18+' : '', fn: go2('money', () => { moneyTab = 'move'; }) },
    { e: '🛍️', n: 'Duty-free', tag: '$30 perfume', fn: ev => spotDo(ev, { cost: 30, hrs: .5, fx: { looks: 2 }, r: ['🛍️ You smell like a million dollars.'] }) },
  ] },
  store: { n: 'Corner Store', e: '🏪', wall: '#e9ffe0', roof: '#5cb85c', bg: ['#9be38f', '#f0ffe8'], art: '🏪 🎟️ 🍬 🥤', sub: 'Snacks and scratch-offs', spots: () => [
    { e: '🎟️', n: 'Scratch-off ticket', tag: '$5', lock: () => S.age < 18 ? 'Ages 18+' : '', fn: (ev, close) => { if (S.money < 5) return toast('💸 $5!'), false; addMoney(-5); close(); setTimeout(scratchCard, 30); } },
    { e: '🎰', n: 'Mega Lottery', tag: '$20 · 1 in 5,000 for $1M', lock: () => S.age < 18 ? 'Ages 18+' : '', fn: ev => { if (S.money < 20) return toast('💸 $20!'), false; addMoney(-20, ev); const r = Math.random(); if (r < 1 / 5000) { addMoney(1000000); S.flags.jackpot = 1; confetti(250); sfx('win'); log('🎰 WON THE MEGA LOTTERY! $1,000,000!'); modal({ title: '🎰 JACKPOT!!!', body: '<div style="font-size:80px">💰</div><p>You won <b>$1,000,000</b>!</p>', buttons: [{ t: '🤑🤑🤑' }] }); } else if (r < .04) { addMoney(100, ev); toast('🎟️ Matched 3 numbers! +$100'); } else toast('🎟️ Not a winner. Maybe next time…'); } },
    { e: '🍬', n: 'Candy', tag: '$2', fn: ev => spotDo(ev, { cost: 2, hrs: .1, fx: { happy: 2 }, r: ['🍬 Sour gummies. Face = scrunched.'] }) },
    { e: '🥤', n: 'Slushie', tag: '$3', fn: ev => spotDo(ev, { cost: 3, hrs: .1, fx: { happy: 2 }, r: ['🥤 Brain freeze!!'] }) },
    { e: '📰', n: 'Magazine', tag: '$6', fn: ev => spotDo(ev, { cost: 6, hrs: .5, fx: { smarts: 1, looks: 1 }, r: ['📰 "10 Hairstyles for Fall." You\'re inspired.'] }) },
  ] },
  alley: { n: 'Back Alley', e: '🗑️', wall: '#6a6480', roof: '#3a3550', open: () => window.crimeMenu?.() },
};
const DOWNTOWN = ['park', 'mall', 'bowl', 'fair', 'arcade', 'pool', 'theater', 'shelter', 'store', 'cityhall', 'bank', 'police', 'airport', 'club', 'casino', 'alley'];

function venue(id) {
  const V = VENUES[id];
  if (V.age && S.age < V.age) { sfx('bad'); return toast(`🚫 ${V.n} is ${V.age}+ only.`); }
  if (S.jail) return toast('🔒 You can\'t leave prison!');
  if (V.open) { markYear('venue'); return V.open(); }
  markYear('venue');
  scene({ title: `${V.e} ${V.n}`, sub: typeof V.sub === 'function' ? V.sub() : V.sub, bg: V.bg, art: V.art, spots: V.spots() });
}
function parkVisit() { if (S.age < 3) { addStat('happy', 4); toast('🦆 You watched the ducks from your stroller!'); return; } venue('park'); }
function renderDowntown(el) {
  if (!el) return;
  el.innerHTML = `<div class="dt-head"><h3>🚏 Downtown</h3><small class="muted">Tap a place to go inside</small></div><div class="strip">${DOWNTOWN.map(id => {
    const V = VENUES[id], lock = V.age && S.age < V.age;
    return `<button class="store ${lock ? 'lock' : ''} ${id === 'alley' ? 'alley' : ''}" data-v="${id}" style="--w:${V.wall};--r:${V.roof}"><span class="awn"></span><span class="sign">${V.e}</span><span class="win2"></span><span class="door"></span><b>${V.n}</b>${lock ? `<em>${V.age}+</em>` : ''}</button>`;
  }).join('')}</div>`;
  el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { sfx('tap'); b.classList.add('poke'); setTimeout(() => venue(b.dataset.v), 120); });
}

/* ---------- little extras ---------- */
function clubMeet() {
  const c = candidate();
  modal({ title: '💘 Someone catches your eye…', body: `<div class="meet">${avatarSVG(npcView(c), { w: 100 })}<div><p><b>${esc(c.name)}</b>, ${npcAge(c)}</p><div class="ints">${c.ints.map(i => intChip(i, S.love.likes.includes(i))).join('')}</div></div></div>`,
    buttons: [{ t: 'Just dance', cls: 'soft' }, { t: '📱 Ask for their number', cls: 'pink', fn: () => { if (Math.random() < .35 + S.stats.looks / 200) { c.chem = 30; c.msgs = 0; c.msgDay = -1; S.love.matches.unshift(c); sfx('win'); toast(`📱 Got ${esc(c.name.split(' ')[0])}'s number! Chat in 💘 Love.`); } else { sfx('bad'); toast('🙃 "I\'m here with friends, sorry!"'); } } }] });
}
function openMic() {
  const jokes = [['🥸', 'Observational: "Why do we press harder on the remote when the batteries are dying?"', S.stats.smarts], ['🤪', 'Silly: "I told my plant a joke. It didn\'t laugh. Tough crowd, very green."', S.stats.happy], ['😏', 'Self-roast: "My love life is like my Wi-Fi. Weak signal, lots of buffering."', S.stats.looks]];
  modal({ title: '🎤 Open mic night', body: '<p>The spotlight hits you. Pick your opener:</p>', buttons: jokes.map(j => ({ t: j[0] + ' ' + j[1].split(':')[0], fn: () => {
    const kill = Math.random() < .3 + j[2] / 160; passTime(120); markYear('venue');
    if (kill) { addStat('happy', 7); S.flags.comedy = 1; const gig = Math.random() < .2; if (gig) addMoney(500); sfx('win'); confetti(40); setTimeout(() => modal({ title: '😂 You KILLED!', body: `<p>${esc(j[1].split(': ')[1])}</p><p>The crowd roared.${gig ? ' A talent scout paid you <b>$500</b> to open their show!' : ''}</p>`, buttons: [{ t: '🎤 *mic drop*' }] }), 30); }
    else { addStat('happy', -3); sfx('bad'); setTimeout(() => modal({ title: '🦗 Crickets…', body: `<p>${esc(j[1].split(': ')[1])}</p><p>Someone coughed. A glass clinked. You left the stage quickly.</p>`, buttons: [{ t: '😅 Bye' }] }), 30); }
  } })) });
}
function renameMe() {
  modal({ title: '🪪 New name', body: `<label class="lbl">First name<input id="newName" maxlength="16" value="${esc(S.name)}"/></label>`, buttons: [{ t: 'Cancel', cls: 'soft' }, { t: 'Make it official ($50)', cls: 'pink', fn: () => { const n = $('#newName').value.trim(); if (!n) return false; if (S.money < 50) { toast('💸 $50!'); return false; } addMoney(-50); log(`🪪 Changed name from ${S.name} to ${n}.`); S.name = n.slice(0, 16); toast(`🪪 Hello, ${esc(S.name)}!`); } }] });
}
function runForMayor() {
  if (S.money < 10000) return toast('💸 Campaigns cost $10,000.');
  const plat = [['🌳', 'More parks and trees'], ['💸', 'Lower taxes'], ['🎉', 'A festival every month'], ['📚', 'Better schools']];
  modal({ title: '🗳️ Run for mayor of ' + esc(S.townName), body: '<p>Pick your campaign promise. Charm, smarts, followers and your town\'s level all help.</p>', buttons: plat.map(p => ({ t: p[0] + ' ' + p[1], fn: () => {
    addMoney(-10000); S.flags.ran = S.age; passTime(240);
    const ch = clamp(.08 + (S.social?.followers || 0) / 200000 + townStats().level * .03 + S.stats.looks / 500 + S.stats.smarts / 500 + S.friends.length * .01, .05, .85);
    const win = Math.random() < ch;
    if (win) { S.mayor = { since: S.age }; S.flags.mayor = 1; log(`🎖️ Elected mayor of ${S.townName}!`); confetti(200); sfx('win'); }
    else { addStat('happy', -6); sfx('bad'); log('🗳️ Lost the mayoral election.'); }
    setTimeout(() => modal({ title: win ? '🎖️ You won!' : '🗳️ You lost the election', body: win ? `<p>"${p[1]}!" The people loved it. You're the new <b>Mayor of ${esc(S.townName)}</b>, earning $70,000 a year.</p>` : `<p>You got ${rnd(18, 45)}% of the vote. Try again next year!</p>`, buttons: [{ t: win ? '🎖️ Thank you, citizens' : 'Next time…' }] }), 30);
  } })) });
}
function scratchCard() {
  const r = Math.random(), win = r < .002 ? '💎' : r < .03 ? '🍀' : r < .12 ? '⭐' : r < .3 ? '🍒' : null;
  const PAY = { '💎': 10000, '🍀': 500, '⭐': 50, '🍒': 5 }, syms = Object.keys(PAY);
  const cells = win ? shuffle([win, win, win, ...shuffle(syms.filter(s => s !== win)).slice(0, 3)]) : (() => { let a; do { a = Array.from({ length: 6 }, () => pick(syms)); } while (syms.some(s => a.filter(x => x === s).length >= 3)); return a; })();
  let n = 0;
  modal({ title: '🎟️ Scratch-off', body: `<p class="muted small">Match 3 to win! 💎 $10,000 · 🍀 $500 · ⭐ $50 · 🍒 $5</p><div class="scratch">${cells.map((c, i) => `<button class="scr" data-i="${i}"><span>${c}</span></button>`).join('')}</div><p class="scr-res"></p>`, buttons: [{ t: 'Done', cls: 'soft' }],
    onOpen: el => el.querySelectorAll('.scr').forEach(b => b.onclick = () => {
      if (b.classList.contains('off')) return; b.classList.add('off'); sfx('tap'); n++;
      if (n === 6) { const res = el.querySelector('.scr-res'); if (win) { addMoney(PAY[win]); sfx('win'); confetti(win === '💎' ? 200 : 40); res.innerHTML = `🎉 Three ${win}! You won <b>${fmt(PAY[win])}</b>!`; log(`🎟️ Won ${fmt(PAY[win])} on a scratch-off.`); } else { sfx('bad'); res.textContent = 'No match. Better luck next time!'; } save(); renderHUD(); }
    }) });
}

window.renderDowntown = renderDowntown;
window.venue = venue;
