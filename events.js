/* BitLife-style life events: a situation, a few choices, and a random outcome for each choice.
   fx keys: money, happy, health, smarts, looks, perf (job), rel (partner), friends (all friends), newFriend, flag, loseJob, pet, salaryX */

const LE = [
  // ---------- childhood ----------
  { id: 'bully', age: [6, 13], mood: 'storm', e: '😠', title: 'Snack thief', text: 'A kid at school keeps taking your snack at recess.', o: [
    ['🙋', 'Tell a teacher', [[1, 'The teacher had a word with them. Your snacks are safe!', { happy: 3 }]]],
    ['💪', 'Stand up to them', [[.6, 'You looked them in the eye and said "No." They backed off!', { happy: 5, looks: 1 }], [.4, 'It turned into a shoving match. Detention for both of you.', { happy: -4, health: -2 }]]],
    ['🍪', 'Offer to share', [[.5, 'Turns out they were just hungry. Now you\'re friends!', { happy: 4, newFriend: 1 }], [.5, 'They took the snack AND laughed. Rude.', { happy: -3 }]]]] },
  { id: 'vase', age: [6, 14], mood: 'home', e: '🏺', title: 'Oops!', text: 'You knocked over Mom\'s favorite vase. It\'s in pieces.', o: [
    ['🙇', 'Confess right away', [[1, 'Mom sighed… then hugged you for being honest.', { happy: 1, smarts: 1 }]]],
    ['🐈', 'Blame the cat', [[.5, 'Mom found a shard in your sock. Grounded for a week!', { happy: -6 }], [.5, 'The cat got blamed. You feel kind of bad.', { happy: -1 }]]],
    ['🧴', 'Glue it back together', [[.4, 'Flawless repair. Nobody ever knew.', { happy: 3, smarts: 1 }], [.6, 'It looked like a jigsaw puzzle. Busted.', { happy: -4 }]]]] },
  { id: 'scifair', age: [8, 17], mood: 'magic', e: '🔬', title: 'Science fair!', text: 'The science fair is next week. What will you make?', o: [
    ['🌋', 'A baking-soda volcano', [[.7, 'It erupted perfectly. Honorable mention!', { smarts: 3, happy: 3 }], [.3, 'It erupted on the judge. Oops.', { happy: -2 }]]],
    ['🤖', 'A tiny robot', [[.4, 'It rolled across the stage. FIRST PLACE! +$100 prize', { smarts: 6, happy: 6, money: 100 }], [.6, 'It spun in circles, but the judges loved the effort.', { smarts: 4 }]]],
    ['🌱', 'Plants and music', [[1, 'Turns out plants seem to like jazz. Who knew!', { smarts: 3, happy: 2 }]]]] },
  { id: 'tree', age: [6, 12], mood: 'nature', e: '🌳', title: 'Double dare', text: 'Your friends dare you to climb to the highest branch of the big oak.', o: [
    ['🧗', 'Climb it!', [[.7, 'You made it! The view was incredible.', { happy: 5 }], [.3, 'A branch snapped. Broken arm, cool cast though.', { health: -12, happy: -3 }]]],
    ['🙅', 'Nope', [[1, 'Smart choice. You threw acorns instead.', { happy: -1, smarts: 1 }]]]] },
  { id: 'scholar', age: [16, 19], mood: 'money', e: '📝', title: 'Scholarship!', text: 'Your counselor says you could apply for a $8,000 scholarship. It needs an essay by Friday.', o: [
    ['✍️', 'Write an amazing essay', [[s => S.stats.smarts / 120, 'You WON the scholarship! +$8,000', { money: 8000, happy: 8 }], [s => 1 - S.stats.smarts / 120, 'Didn\'t win, but the essay helped your writing.', { smarts: 3 }]]],
    ['🛋️', 'Skip it', [[1, 'You watched TV instead. Hmm.', { happy: 1 }]]]] },
  // ---------- teens ----------
  { id: 'party', age: [14, 19], mood: 'night', e: '🎉', title: 'The party', text: 'You\'re invited to a party where older kids are drinking.', o: [
    ['🥤', 'Go, but stay sober', [[1, 'You danced, laughed, and drove a friend home safely.', { happy: 4 }]]],
    ['🍺', 'Join in', [[.5, 'Wild night. Rough morning.', { happy: 3, health: -4 }], [.5, 'Your parents found out. Grounded for a month!', { happy: -8, health: -2 }]]],
    ['🏠', 'Stay home', [[1, 'FOMO is real, but you slept great.', { happy: -2, health: 1 }]]]] },
  { id: 'viral', age: [13, 50], mood: 'magic', e: '📱', title: 'You went viral', text: 'A video of you tripping into a fountain has 2 million views.', o: [
    ['😎', 'Lean into it', [[.5, 'You made it a meme. Brands are DMing you! +$600', { happy: 6, looks: 3, money: 600 }], [.5, 'The jokes got old fast.', { happy: -3 }]]],
    ['🙏', 'Ask people to take it down', [[1, 'Most did. It blew over in a week.', { happy: -1 }]]],
    ['📵', 'Delete all your apps', [[1, 'A peaceful week offline. Honestly great.', { happy: 3, smarts: 1 }]]]] },
  { id: 'dent', age: [16, 30], mood: 'city', e: '🚗', title: 'Fender bender', text: 'You dented a parked car while backing out. Nobody saw.', o: [
    ['📝', 'Leave a note', [[1, 'The owner called and thanked you. Repair: $400.', { money: -400, happy: 2 }]]],
    ['💨', 'Drive away', [[.6, 'Nothing happened… but it bugs you.', { happy: -3 }], [.4, 'Caught on camera! Fine and repairs: $1,200.', { money: -1200, happy: -6 }]]]] },
  // ---------- danger ----------
  { id: 'robbery', age: [14, 95], tags: ['night'], mood: 'danger', e: '🥷', title: 'Robbery!', text: 'Walking home, someone steps out of an alley: "Wallet. Now."', o: [
    ['👛', 'Hand it over', [[1, 'You lost some cash, but you\'re safe. That\'s what matters.', { money: s => -Math.min(Math.max(S.money, 0), rnd(80, 400)), happy: -5, flag: 'robbed' }]]],
    ['🥊', 'Fight back', [[s => .25 + S.stats.health / 300, 'You knocked the robber down and they ran off! Neighbors are calling you a hero.', { happy: 8, looks: 2, flag: 'robbed' }], [s => .75 - S.stats.health / 300, 'They shoved you hard and ran. ER visit: $1,200.', { health: -18, money: -1200, happy: -8, flag: 'robbed' }]]],
    ['🏃', 'Run!', [[.6, 'You sprinted to a busy street. Safe, and out of breath.', { health: 1, flag: 'robbed' }], [.4, 'You tripped. They grabbed your wallet and your knee is scraped.', { health: -6, money: s => -Math.min(Math.max(S.money, 0), 200), flag: 'robbed' }]]],
    ['📣', 'Yell for help', [[.55, 'Lights flicked on and the robber bolted!', { happy: 3, flag: 'robbed' }], [.45, 'They snatched your phone and fled. New phone: $800.', { money: -800, happy: -5, flag: 'robbed' }]]]] },
  { id: 'burglar', age: [20, 95], mood: 'danger', e: '🚪', title: 'Break-in', text: 'You come home to find your front door forced open.', o: [
    ['🚓', 'Back away and call the police', [[.5, 'Police caught them a block away. Your stuff is back!', { happy: 3 }], [.5, 'They took your TV and laptop. Insurance covered most: −$300.', { money: -300, happy: -4 }]]],
    ['🔦', 'Go in and check', [[.4, 'You startled the burglar out the back window!', { happy: 4, flag: 'robbed' }], [.3, 'Nobody there, but you were terrified.', { happy: -3 }], [.3, 'They knocked you over on the way out.', { health: -15, happy: -6 }]]]] },
  { id: 'door', age: [18, 95], mood: 'mystery', e: '🔔', title: 'Knock knock', text: 'Someone at the door says they\'re from the gas company and need to come in. No ID badge.', o: [
    ['📞', 'Ask for ID and call the company', [[1, 'The company had no one in your area. They left fast. Smart!', { smarts: 2, happy: 2 }]]],
    ['🚪', 'Let them in', [[.4, 'They were legit and fixed a leak!', { happy: 1 }], [.6, 'They distracted you and stole your jewelry box. −$900', { money: -900, happy: -8 }]]],
    ['🙅', 'Don\'t open the door', [[1, 'They wandered off. Better safe than sorry.', { happy: 1 }]]]] },
  { id: 'phish', age: [14, 95], mood: 'mystery', e: '📧', title: 'Urgent email', text: '"Your bank account is LOCKED! Click here and enter your password to unlock."', o: [
    ['🖱️', 'Click the link', [[1, 'It was a scam. They drained some of your account before the bank froze it.', { money: s => -Math.min(Math.max(S.money, 0), rnd(300, 2000)), happy: -6 }]]],
    ['🚩', 'Report it as phishing', [[1, 'Your bank thanked you. That link was a scam.', { smarts: 3 }]]],
    ['☎️', 'Call the bank\'s real number', [[1, 'Your account was fine. Scam dodged!', { smarts: 2, happy: 1 }]]]] },
  { id: 'scamcall', age: [18, 95], mood: 'mystery', e: '☎️', title: 'Scary phone call', text: '"This is the tax office. You owe money. Pay now in gift cards or be arrested!"', o: [
    ['🎁', 'Buy the gift cards', [[1, 'Real tax offices never ask for gift cards. That money is gone.', { money: -1000, happy: -7 }]]],
    ['📴', 'Hang up', [[1, 'Click. Scam blocked.', { smarts: 1, happy: 1 }]]],
    ['😈', 'Waste their time', [[1, 'You kept them on the line for 40 minutes talking about your cat. Legendary.', { happy: 5 }]]]] },
  { id: 'crash', age: [17, 95], mood: 'city', e: '💥', title: 'Rear-ended!', text: 'A driver bumps into you at a red light. Nobody\'s hurt.', o: [
    ['🤝', 'Swap insurance calmly', [[1, 'Their insurance paid. You covered a $250 deductible.', { money: -250 }]]],
    ['😡', 'Yell at them', [[1, 'You felt worse afterwards. Same paperwork.', { happy: -4, money: -250 }]]],
    ['🤕', 'Fake a neck injury for cash', [[.35, 'You got a $5,000 settlement… and a guilty conscience.', { money: 5000, happy: -2 }], [.65, 'The insurer had dashcam video. Fraud fine: $3,000.', { money: -3000, happy: -10 }]]]] },
  { id: 'kitchenfire', age: [18, 95], mood: 'danger', e: '🔥', title: 'Kitchen fire!', text: 'A pan of oil bursts into flames on the stove!', o: [
    ['🧯', 'Grab the extinguisher', [[.75, 'Out in seconds! Just a scorched wall. −$200', { money: -200, happy: 2 }], [.25, 'It spread to the cabinets before you got it. −$4,000', { money: -4000, happy: -5 }]]],
    ['🫕', 'Cover it with a lid', [[1, 'Smothered! Perfect fire safety.', { smarts: 2, happy: 3 }]]],
    ['💧', 'Throw water on it', [[1, 'WHOOSH! Water makes grease fires explode. Burns and damage: −$5,000.', { health: -15, money: -5000, happy: -8 }]]]] },
  { id: 'quake', age: [6, 95], mood: 'storm', e: '🌍', title: 'Earthquake!', text: 'The ground starts shaking hard!', o: [
    ['🛡️', 'Drop, cover, hold on', [[1, 'You stayed under the table until it stopped. Safe!', { smarts: 1 }]]],
    ['🏃', 'Run outside', [[.6, 'You made it out, shaken up.', { happy: -2 }], [.4, 'Something fell on you on the way out.', { health: -10 }]]]] },
  { id: 'flood', age: [20, 95], mood: 'storm', e: '🌧️', title: 'Flooded basement', text: 'A huge storm flooded your basement.', o: [
    ['🪣', 'Pump it out yourself', [[1, 'Exhausting, but cheap. −$300', { money: -300, health: -3 }]]],
    ['👷', 'Call professionals', [[1, 'Fast, thorough, expensive. −$2,000', { money: -2000 }]]],
    ['🤷', 'Ignore it', [[1, 'Mold grew. Cleanup: −$4,000, plus a cough.', { money: -4000, health: -5 }]]]] },
  { id: 'lost', age: [10, 85], tags: ['outdoors'], mood: 'nature', e: '🧭', title: 'Lost on the trail', text: 'You took a wrong turn and the sun is setting.', o: [
    ['📍', 'Stay put and call for help', [[1, 'Rangers found you in an hour. Embarrassing, but safe.', { happy: -1 }]]],
    ['🏞️', 'Follow the stream downhill', [[.7, 'It led you to a road. Phew!', { health: -2 }], [.3, 'You slipped on a rock and twisted your ankle.', { health: -8 }]]],
    ['⛰️', 'Climb up for signal', [[.5, 'One bar! Help is on the way.', { happy: 1 }], [.5, 'You slid down a slope. Bruised all over.', { health: -10 }]]]] },
  { id: 'bear', age: [12, 85], tags: ['outdoors'], mood: 'nature', e: '🐻', title: 'Bear!', text: 'A black bear wanders right into your picnic spot.', o: [
    ['🙌', 'Make yourself big and back away', [[1, 'The bear grabbed your sandwich and wandered off. You\'re fine!', { happy: 2, smarts: 1 }]]],
    ['🏃', 'Run!', [[.5, 'It chased you a few steps, then went for the food.', { health: -3, happy: -3 }], [.5, 'You fell running away. Scraped and terrified.', { health: -12, happy: -5 }]]],
    ['😵', 'Play dead', [[.5, 'It sniffed you and left. Your heart is still pounding.', { happy: -3 }], [.5, 'It nosed through your stuff for 20 minutes. Never again.', { happy: -6 }]]]] },
  // ---------- money ----------
  { id: 'wallet', age: [10, 95], mood: 'money', e: '👛', title: 'Found wallet', text: 'You find a wallet on the sidewalk with $300 cash inside.', o: [
    ['📬', 'Return it to the owner', [[.6, 'They cried and insisted on a $50 reward!', { money: 50, happy: 6 }], [.4, 'They said thanks. You feel great.', { happy: 5 }]]],
    ['💵', 'Keep the cash', [[.8, '+$300. The guilt lingers.', { money: 300, happy: -3 }], [.2, 'A security camera caught you. Awkward! You returned it.', { happy: -8 }]]],
    ['👮', 'Turn it in to the police', [[1, 'The officer said not many people do that.', { happy: 4 }]]]] },
  { id: 'lotto', age: [18, 95], mood: 'money', e: '🎟️', title: 'Feeling lucky?', text: 'The lottery jackpot is huge this week. A ticket is $20.', o: [
    ['🍀', 'Buy a ticket', [[.004, 'YOU WON THE JACKPOT! +$1,000,000!!!', { money: 1000000, happy: 30 }], [.1, 'Three numbers matched! +$500', { money: 480, happy: 5 }], [.896, 'Not a single number. −$20', { money: -20, happy: -1 }]]],
    ['🙅', 'Skip it', [[1, 'Your $20 is safe and sound.', {}]]]] },
  { id: 'inherit', age: [25, 95], mood: 'money', e: '📜', title: 'An inheritance', text: 'A great-aunt you barely knew left you something in her will.', o: [
    ['✉️', 'Open the envelope', [[.5, 'A check for a surprising amount of money!', { money: s => rnd(5, 40) * 1000, happy: 8 }], [.3, 'An old painting… appraised at $20,000!', { money: 20000, happy: 8 }], [.2, 'Her collection of 600 spoons. Charming!', { happy: 3 }]]],
    ['💝', 'Donate it to charity', [[1, 'A children\'s hospital got a new playroom in her name.', { happy: 10 }]]]] },
  { id: 'startup', age: [22, 60], mood: 'money', e: '🚚', title: 'Food truck dreams', text: 'A friend wants you to co-found a taco truck. They need $10,000.', need: () => S.money >= 10000, o: [
    ['🌮', 'Invest $10,000', [[.4, 'Lines around the block! Your share: +$40,000', { money: 30000, happy: 10 }], [.25, 'It broke even. Fun summer, though.', { happy: 3 }], [.35, 'The truck broke down for good. −$10,000', { money: -10000, happy: -8 }]]],
    ['🙏', 'Wish them luck', [[1, 'You promised to be their first customer.', {}]]]] },
  { id: 'coin', age: [18, 70], mood: 'money', e: '🪙', title: 'To the moon?', text: 'A coworker swears a new meme coin will 100× by Friday. "Put in $2k!"', need: () => S.money >= 2000, o: [
    ['🚀', 'YOLO $2,000', [[.12, 'It actually mooned! +$20,000', { money: 18000, happy: 12 }], [.88, 'It went to zero overnight.', { money: -2000, happy: -6 }]]],
    ['🧠', 'Hard pass', [[1, 'The coin crashed the next week. Good call.', { smarts: 2 }]]]] },
  { id: 'rent', age: [18, 90], mood: 'home', e: '🏠', title: 'Rent hike', text: 'Your landlord wants to raise the rent by $200 a month.', need: () => S.age >= 18, o: [
    ['🗣️', 'Negotiate', [[s => .3 + S.stats.smarts / 250, 'You pointed out the broken heater. They dropped the increase!', { happy: 3 }], [s => .7 - S.stats.smarts / 250, 'They wouldn\'t budge. −$2,400 this year.', { money: -2400, happy: -2 }]]],
    ['📦', 'Move somewhere cheaper', [[1, 'Smaller place, but cozy. Moving cost −$800.', { money: -800, happy: -2 }]]],
    ['💸', 'Just pay it', [[1, '−$2,400 this year.', { money: -2400 }]]]] },
  { id: 'audit', age: [25, 90], mood: 'storm', e: '🧾', title: 'Tax audit', text: 'The tax office wants to review your last three years.', need: () => !!S.job, o: [
    ['👓', 'Hire an accountant', [[1, 'They sorted it all out. −$1,500, zero stress.', { money: -1500 }]]],
    ['🗂️', 'Handle it yourself', [[s => S.stats.smarts / 100, 'Your records were perfect. Audit closed!', { smarts: 2, happy: 3 }], [s => 1 - S.stats.smarts / 100, 'You missed some forms. Penalty: −$3,000', { money: -3000, happy: -5 }]]]] },
  // ---------- work ----------
  { id: 'credit', age: [20, 65], mood: 'city', e: '💡', title: 'Stolen idea', text: 'In a meeting, a coworker presents YOUR idea as theirs.', need: () => S.job && !jobOf(S.job.id).part, o: [
    ['🤫', 'Talk to them privately', [[1, 'They apologized and credited you in the next email.', { perf: 5, happy: 2 }]]],
    ['📣', 'Tell the boss', [[.6, 'Your boss had seen your early notes. Respect +100.', { perf: 10 }], [.4, 'It came off as petty.', { perf: -5, happy: -2 }]]],
    ['😶', 'Let it go', [[1, 'It still stings.', { happy: -4 }]]]] },
  { id: 'lie', age: [20, 65], mood: 'city', e: '🤥', title: 'An awkward ask', text: 'Your boss asks you to tell a client their order is "on the way." It hasn\'t been made yet.', need: () => S.job && !jobOf(S.job.id).part, o: [
    ['🙅', 'Refuse', [[.5, 'Your boss respected your honesty.', { perf: 5, happy: 2 }], [.5, 'Your boss was annoyed for weeks.', { perf: -10 }]]],
    ['🤐', 'Tell the lie', [[.75, 'It worked out. You feel gross though.', { perf: 5, happy: -4 }], [.25, 'The client found out. Huge mess.', { perf: -20, happy: -6 }]]],
    ['💡', 'Suggest an honest update', [[1, 'The client appreciated the transparency and stayed!', { perf: 8, smarts: 1 }]]]] },
  { id: 'layoffs', age: [22, 65], mood: 'storm', e: '📉', title: 'Layoff rumors', text: 'Everyone\'s whispering about layoffs next month.', need: () => S.job && !jobOf(S.job.id).part, o: [
    ['💪', 'Work extra hard', [[1, 'Late nights, but your manager noticed.', { perf: 12, health: -3 }]]],
    ['📄', 'Polish your résumé', [[1, 'Ready for anything.', { smarts: 2 }]]],
    ['🙈', 'Ignore it', [[.7, 'The rumors were wrong. Phew.', {}], [.3, 'Your whole team was laid off.', { loseJob: 1, happy: -10 }]]]] },
  { id: 'poach', age: [22, 65], mood: 'money', e: '🤝', title: 'Job offer!', text: 'A rival company offers you the same job for 30% more pay.', need: () => S.job && !jobOf(S.job.id).part, o: [
    ['✍️', 'Take it', [[1, 'New badge, new desk, bigger paycheck!', { salaryX: 1.3, happy: 5, newJob: 1 }]]],
    ['🃏', 'Use it to negotiate', [[.6, 'Your boss matched half of it. +15% raise!', { salaryX: 1.15, happy: 4 }], [.4, 'Your boss called your bluff. Awkward.', { perf: -8 }]]],
    ['🫡', 'Stay loyal', [[1, 'Your boss found out and was touched.', { perf: 10, happy: 1 }]]]] },
  { id: 'jury', age: [21, 80], mood: 'city', e: '⚖️', title: 'Jury duty', text: 'You\'ve been summoned for jury duty.', o: [
    ['🧑‍⚖️', 'Serve', [[1, 'A fascinating trial. You helped deliver justice.', { smarts: 3, perf: -3 }]]],
    ['🤒', 'Make an excuse', [[.5, 'Excused!', {}], [.5, 'The judge didn\'t buy it. Fined $500.', { money: -500, happy: -3 }]]]] },
  // ---------- health ----------
  { id: 'lump', age: [25, 95], mood: 'home', e: '🩺', title: 'Something feels off', text: 'You\'ve had a strange pain for two weeks.', o: [
    ['🏥', 'See a doctor now', [[.8, 'Nothing serious. Peace of mind: −$300.', { money: -300, happy: 4 }], [.2, 'They caught something early. Treatment went well.', { money: -1500, health: -6 }]]],
    ['⏳', 'Wait and see', [[.6, 'It went away on its own.', {}], [.4, 'It got worse. Hospital stay: −$5,000.', { money: -5000, health: -20, happy: -6 }]]]] },
  { id: 'poison', age: [6, 95], mood: 'home', e: '🤢', title: 'Bad sushi', text: 'Something you ate last night was definitely not fresh.', o: [
    ['🛏️', 'Rest and drink water', [[1, 'Two miserable days, then back to normal.', { health: -5, happy: -3 }]]],
    ['🏥', 'Go to urgent care', [[1, 'IV fluids and you felt better fast. −$400', { money: -400, health: -1 }]]],
    ['⭐', 'Write a one-star review', [[1, 'Very satisfying. Still sick, though.', { health: -5, happy: 1 }]]]] },
  // ---------- social & love ----------
  { id: 'celeb', age: [10, 95], mood: 'magic', e: '🌟', title: 'Celebrity sighting', text: 'A famous pop singer just walked into your favorite café!', o: [
    ['🤳', 'Ask for a selfie', [[.8, 'They were SO nice. Best day ever.', { happy: 8 }], [.2, 'Their bodyguard waved you off.', { happy: -2 }]]],
    ['😌', 'Play it cool', [[1, 'You nodded. They nodded back. Iconic.', { happy: 3, looks: 1 }]]],
    ['🎵', 'Hand them your demo', [[.05, 'They LOVED it and invited you to the studio! +$10,000', { money: 10000, happy: 15 }], [.95, 'They smiled politely and put it in their pocket.', { happy: 1 }]]]] },
  { id: 'elevator', age: [14, 95], mood: 'city', e: '🛗', title: 'Stuck!', text: 'The elevator jolts to a stop between floors. It\'s just you and a stranger.', o: [
    ['💬', 'Make small talk', [[1, 'Two hours later you\'re basically best friends.', { happy: 4, newFriend: 1 }]]],
    ['😱', 'Panic', [[1, 'The stranger had to calm YOU down.', { happy: -4 }]]],
    ['🔘', 'Press every button', [[1, 'It started moving again! Coincidence? Probably.', { happy: 2 }]]]] },
  { id: 'secret', age: [12, 95], mood: 'mystery', e: '🤫', title: 'A big secret', text: 'Your best friend confesses they cheated on an important exam.', need: () => S.friends.length > 0, o: [
    ['🤐', 'Keep it secret', [[1, 'They trust you even more now.', { friends: 6, happy: -1 }]]],
    ['🗣️', 'Tell someone', [[1, 'They found out it was you. The friendship cooled.', { friends: -15, smarts: 1 }]]],
    ['💛', 'Encourage them to come clean', [[.6, 'They did, and thanked you later.', { friends: 8, happy: 3 }], [.4, 'They got defensive and stopped talking to you for a while.', { friends: -6 }]]]] },
  { id: 'ex', age: [18, 60], mood: 'love', e: '💬', title: 'Late-night text', text: 'Your ex texts at midnight: "I miss you."', o: [
    ['🚫', 'Block them', [[1, 'Growth! 💅', { happy: 2 }]]],
    ['💌', s => S.partner ? 'Tell your partner' : 'Give it another shot', [[s => S.partner ? 1 : .5, s => S.partner ? 'Your partner appreciated your honesty.' : 'Second time\'s the charm! You\'re talking again.', { rel: 6, happy: 4 }], [s => S.partner ? 0 : .5, 'Same old problems. You remembered why it ended.', { happy: -6 }]]],
    ['🤫', 'Reply secretly', [[.6, 'Nothing came of it, but you feel guilty.', { happy: -3, rel: -5 }], [.4, s => S.partner ? 'Your partner saw the texts. Huge fight.' : 'It got messy. Lesson learned.', { rel: -25, happy: -8 }]]]] },
  { id: 'kidwall', age: [24, 80], mood: 'home', e: '🖍️', title: 'Call from school', text: 'Your child got caught drawing a giant dragon on the school wall.', need: () => S.kids.some(k => S.age - k.born >= 6 && S.age - k.born < 18), o: [
    ['🚫', 'Ground them', [[1, 'They scrubbed the wall. Lesson learned.', { happy: -1 }]]],
    ['🗣️', 'Talk it through', [[1, 'They apologized to the principal on their own.', { happy: 3 }]]],
    ['🎨', 'Sign them up for art class ($300)', [[1, 'They\'re channeling it into real art now!', { money: -300, happy: 5 }]]]] },
  { id: 'shoplift', age: [14, 95], mood: 'city', e: '🍼', title: 'A tough moment', text: 'You see a tired parent slip baby formula into their coat at the store.', o: [
    ['💳', 'Quietly pay for it', [[1, 'You paid at the register. They mouthed "thank you."', { money: -30, happy: 7 }]]],
    ['🙋', 'Tell the store', [[1, 'Security talked to them. You\'re not sure how you feel.', { happy: -2 }]]],
    ['👀', 'Look away', [[1, 'You think about it all evening.', { happy: -1 }]]]] },
  { id: 'dog', age: [6, 95], mood: 'nature', e: '🐶', title: 'Lost pup', text: 'A muddy dog with a collar follows you for three blocks.', o: [
    ['📞', 'Call the number on the tag', [[1, 'The owner rushed over in tears and gave you a reward!', { money: s => S.age < 18 ? 20 : 100, happy: 6 }]]],
    ['🏠', 'Keep it', [[.5, 'The owner tracked it down. Awkward.', { happy: -5 }], [.5, 'No one claimed it. You have a dog now! 🐕', { pet: 'dog', happy: 8 }]]],
    ['🚶', 'Keep walking', [[1, 'Its sad eyes haunt you.', { happy: -2 }]]]] },
  { id: 'recipe', age: [16, 95], mood: 'magic', e: '🎥', title: 'Cooking clip blows up', text: 'Your 30-second recipe video hit a million views!', o: [
    ['📺', 'Start a cooking channel', [[1, 'Sponsors called! +$1,500', { money: 1500, happy: 6, looks: 1 }]]],
    ['🙂', 'Enjoy the moment', [[1, 'Strangers keep recognizing you at the grocery store.', { happy: 4 }]]]] },
];

const MOODS = { storm: ['#7f8fb8', '#c4cde6'], home: ['#ffc8b5', '#ffe9dc'], magic: ['#c9a7ff', '#ffd6f0'], nature: ['#7fcf9a', '#d8f5d0'], money: ['#ffd36e', '#fff2c4'], night: ['#3a3567', '#8a6fc9'], city: ['#a7c4e8', '#e4eefb'], danger: ['#ff8a6b', '#ffd2b5'], mystery: ['#6f6a9e', '#c8c2ef'], love: ['#ff9cc2', '#ffe1ee'] };
const val = (x, d) => typeof x === 'function' ? x(S) : x ?? d;

function lifeEvent(tag) {
  if (!S) return;
  S.seenEv ||= [];
  const ok = e => S.age >= e.age[0] && S.age <= e.age[1] && (!e.need || e.need()) && !S.seenEv.includes(e.id);
  let pool = LE.filter(e => ok(e) && (tag ? e.tags?.includes(tag) : !e.tags || Math.random() < .5));
  if (!pool.length) pool = LE.filter(ok);
  if (!pool.length) { S.seenEv = []; return; }
  const e = pick(pool); S.seenEv.push(e.id); if (S.seenEv.length > 14) S.seenEv.shift();
  const [c1, c2] = MOODS[e.mood] || MOODS.home;
  modal({
    cls: 'ev-modal',
    body: `<div class="ev-art" style="background:linear-gradient(160deg,${c1},${c2})"><span class="ev-e">${e.e}</span><div class="ev-me">${avatarSVG(me(), { w: 70 })}</div></div>
      <div class="ev-body"><small class="ev-kicker">Life happens · age ${S.age}</small><h2>${e.title}</h2><p class="ev-text">${e.text}</p>
      <div class="ev-opts">${e.o.map((o, n) => `<button class="ev-opt" data-n="${n}"><i>${o[0]}</i><span>${esc(val(o[1]))}</span></button>`).join('')}</div></div>`,
    buttons: [],
    onOpen: (el, close) => el.querySelectorAll('.ev-opt').forEach(b => b.onclick = () => {
      const opt = e.o[+b.dataset.n], outs = opt[2];
      const ws = outs.map(x => Math.max(0, val(x[0], 0))); let r = Math.random() * ws.reduce((a, c) => a + c, 0), pickN = 0;
      for (; pickN < outs.length - 1; pickN++) { r -= ws[pickN]; if (r <= 0) break; }
      const out = outs[pickN], text = val(out[1]), chips = applyEvFx(out[2]);
      log(`${e.e} ${e.title}: ${text}`);
      const good = (out[2].happy || 0) + (out[2].health || 0) + (val(out[2].money, 0) > 0 ? 5 : val(out[2].money, 0) < 0 ? -5 : 0) >= 0;
      sfx(good ? 'good' : 'bad'); if ((val(out[2].money, 0)) >= 100000) confetti(150);
      el.querySelector('.ev-body').innerHTML = `<small class="ev-kicker">You chose: ${opt[0]} ${esc(val(opt[1]))}</small><h2>${good ? 'Phew!' : 'Oof.'}</h2><p class="ev-text">${text}</p><div class="fxrow">${chips}</div><button class="btn pink big" id="evOk">Continue</button>`;
      el.querySelector('.ev-me').classList.add(good ? 'jump' : 'shake');
      el.querySelector('#evOk').onclick = () => close();
    }),
  });
}
function applyEvFx(fx) {
  const chips = [];
  const m = val(fx.money, 0);
  if (m) { addMoney(m); chips.push(`<span class="${m > 0 ? 'pos' : 'neg'}">${m > 0 ? '+' : ''}${fmt(m)}</span>`); }
  ['happy', 'health', 'smarts', 'looks'].forEach(k => { if (fx[k]) { addStat(k, fx[k]); chips.push(`<span class="${fx[k] > 0 ? 'pos' : 'neg'}">${fx[k] > 0 ? '+' : ''}${fx[k]}${STAT_ICON[k]}</span>`); } });
  if (fx.perf && S.job) { S.job.perf = clamp(S.job.perf + fx.perf); chips.push(`<span class="${fx.perf > 0 ? 'pos' : 'neg'}">${fx.perf > 0 ? '+' : ''}${fx.perf} 📈 work</span>`); }
  if (fx.rel && S.partner) { S.partner.rel = clamp(S.partner.rel + fx.rel); chips.push(`<span class="${fx.rel > 0 ? 'pos' : 'neg'}">${fx.rel > 0 ? '+' : ''}${fx.rel} 💞 ${esc(S.partner.name.split(' ')[0])}</span>`); }
  if (fx.friends && S.friends.length) { S.friends.forEach(f => f.rel = clamp(f.rel + fx.friends)); chips.push(`<span class="${fx.friends > 0 ? 'pos' : 'neg'}">${fx.friends > 0 ? '+' : ''}${fx.friends} 🤝 friends</span>`); }
  if (fx.newFriend) { const f = npc(); f.rel = 45; S.friends.push(f); chips.push(`<span class="pos">🤝 New friend: ${esc(f.name.split(' ')[0])}</span>`); }
  if (fx.pet) { if (window.addPet && PET_KINDS[fx.pet]) window.addPet(fx.pet); else S.owned.furn[fx.pet] = (S.owned.furn[fx.pet] || 0) + 1; chips.push(`<span class="pos">🐾 New pet! (💘 Love → Pets)</span>`); }
  if (fx.salaryX && S.job) { S.job.salary = Math.round(S.job.salary * fx.salaryX); if (fx.newJob) { S.job.perf = 50; S.job.years = 0; } chips.push(`<span class="pos">💼 Salary now ${fmt(S.job.salary)}</span>`); }
  if (fx.loseJob && S.job) { S.job = null; chips.push('<span class="neg">📦 Lost your job</span>'); }
  if (fx.flag) S.flags[fx.flag] = 1;
  return chips.join('');
}
window.lifeEvent = lifeEvent;
