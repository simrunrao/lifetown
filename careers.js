/* Content for the work-shift mini-games. Every engine reads its config from here. */

/* ---------- ORDER BUILDER (chef, barista, florist…) ---------- */
const ORDER_CFG = {
  sushi: { place: 'Sushi counter', board: 'board', verb: 'Serve', bases: { nigiri: ['🍚', 'Nigiri'], maki: ['🍥', 'Maki roll'], hand: ['🌯', 'Hand roll'] },
    adds: { salmon: ['🐟', 'Salmon'], tuna: ['🍣', 'Tuna'], shrimp: ['🦐', 'Shrimp'], crab: ['🦀', 'Crab'], avocado: ['🥑', 'Avocado'], cucumber: ['🥒', 'Cucumber'], tamago: ['🥚', 'Tamago'], roe: ['🔴', 'Roe'], scallion: ['🌱', 'Scallion'] }, max: 3 },
  coffee: { place: 'Coffee bar', board: 'cup', verb: 'Hand over', bases: { espresso: ['☕', 'Espresso'], matcha: ['🍵', 'Matcha'], chai: ['🫖', 'Chai'] },
    adds: { milk: ['🥛', 'Oat milk'], ice: ['🧊', 'Ice'], mocha: ['🍫', 'Mocha'], honey: ['🍯', 'Honey'], hazel: ['🌰', 'Hazelnut'], foam: ['☁️', 'Foam'], cream: ['🍦', 'Whipped cream'], caramel: ['🍮', 'Caramel'] }, max: 3 },
  cake: { place: 'Bakery case', board: 'stand', verb: 'Box it', bases: { cupcake: ['🧁', 'Cupcake'], layer: ['🎂', 'Layer cake'], donut: ['🍩', 'Donut'] },
    adds: { berry: ['🍓', 'Strawberry'], choc: ['🍫', 'Chocolate'], lemon: ['🍋', 'Lemon glaze'], sprinkle: ['✨', 'Sprinkles'], cherry: ['🍒', 'Cherry'], coconut: ['🥥', 'Coconut'], blue: ['🫐', 'Blueberry'], flower: ['🌸', 'Sugar flower'] }, max: 3 },
  pizza: { place: 'Pizza oven', board: 'peel', verb: 'Bake & serve', bases: { thin: ['🫓', 'Thin crust'], deep: ['🍞', 'Deep dish'] },
    adds: { cheese: ['🧀', 'Mozzarella'], mush: ['🍄', 'Mushroom'], pepper: ['🫑', 'Pepper'], olive: ['🫒', 'Olive'], pine: ['🍍', 'Pineapple'], chili: ['🌶️', 'Chili'], basil: ['🌿', 'Basil'], onion: ['🧅', 'Onion'], tomato: ['🍅', 'Tomato'] }, max: 4 },
  bouquet: { place: 'Flower studio', board: 'vase', verb: 'Wrap it', bases: { ribbon: ['🎀', 'Ribbon wrap'], vase: ['🏺', 'Vase'], basket: ['🧺', 'Basket'] },
    adds: { rose: ['🌹', 'Rose'], tulip: ['🌷', 'Tulip'], sun: ['🌻', 'Sunflower'], daisy: ['🌼', 'Daisy'], lav: ['🪻', 'Lavender'], blossom: ['🌸', 'Blossom'], hibiscus: ['🌺', 'Hibiscus'], green: ['🌿', 'Greenery'] }, max: 3 },
  lemonade: { place: 'Lemonade stand', board: 'cup', verb: 'Pour', bases: { classic: ['🍋', 'Classic'], pink: ['🍓', 'Pink lemonade'] },
    adds: { ice: ['🧊', 'Ice'], mint: ['🍃', 'Mint'], honey: ['🍯', 'Honey'], berry: ['🫐', 'Berries'] }, max: 2 },
  diner: { place: 'Diner counter', board: 'tray', verb: 'Serve', bases: { burger: ['🍔', 'Burger'], hotdog: ['🌭', 'Hot dog'], sandwich: ['🥪', 'Sandwich'] },
    adds: { fries: ['🍟', 'Fries'], soda: ['🥤', 'Soda'], shake: ['🥛', 'Milkshake'], cheese: ['🧀', 'Cheese'], lettuce: ['🥬', 'Lettuce'], tomato: ['🍅', 'Tomato'], pickle: ['🥒', 'Pickles'] }, max: 3 },
};

/* ---------- CASES: scenario → best action. a[0] is correct. ---------- */
const CASES = {
  nurse: { label: 'Patient', room: 'ward', items: [
    { who: 'Mr. Patel, day 1 after surgery', vit: 'HR 118 · BP 88/54 · pale & clammy', q: 'What do you do first?', a: ['Check the dressing for bleeding and alert the doctor now', 'Give a sleeping pill so he can rest', 'Encourage a walk down the hall', 'Recheck vitals tomorrow morning'], why: 'Fast heart rate + low blood pressure after surgery can mean bleeding or shock. Escalate right away.' },
    { who: 'Ms. Rivera, diabetic', vit: 'Glucose 52 · shaky, sweaty, confused', q: 'She can still swallow. Best action?', a: ['Give fast-acting sugar like juice, then recheck', 'Give her usual insulin dose', 'Let her sleep it off', 'Hold all food until the doctor visits'], why: 'Low blood sugar needs quick sugar (the "rule of 15"), then a recheck in 15 minutes.' },
    { who: 'Visitor in the hallway', vit: 'Clutching throat · can\'t speak or cough', q: 'They\'re choking. What now?', a: ['Give abdominal thrusts (the Heimlich)', 'Hand them a glass of water', 'Have them lie down flat', 'Wait for it to pass'], why: 'Someone who can\'t cough or speak has a blocked airway. Abdominal thrusts can clear it.' },
    { who: 'Med pass at 9:00', vit: 'Two patients named J. Smith on the floor', q: 'Before giving medication you…', a: ['Check two identifiers: name and date of birth', 'Just ask "Are you Mr. Smith?"', 'Go by the room number', 'Trust the color of the wristband'], why: 'Two identifiers keeps the right med going to the right person.' },
    { who: 'Mrs. Chen', vit: 'Chart: allergy to penicillin · new order: amoxicillin', q: 'What do you do?', a: ['Hold the medication and contact the prescriber', 'Give half the dose', 'Give it with an antihistamine', 'Give it, the doctor must know'], why: 'Amoxicillin is a penicillin. Hold it and clarify. Nurses are the last safety check.' },
    { who: 'Mr. Okafor, 84, fall risk', vit: 'It\'s 2 a.m. · he needs the bathroom', q: 'Best response?', a: ['Help him walk there and keep the call light in reach', 'Tell him to hold it until morning', 'Raise all rails and leave', 'Let him go alone so he stays independent'], why: 'Assisting prevents falls, which are a big risk for older patients at night.' },
    { who: 'Jada, 9', vit: 'Nosebleed for 5 minutes', q: 'How do you help?', a: ['Sit up, lean forward, pinch the soft part of the nose', 'Tilt her head back', 'Have her lie flat', 'Have her blow her nose hard'], why: 'Leaning forward stops blood going down the throat. Steady pressure for ~10 minutes.' },
    { who: 'Mr. Russo, 61', vit: 'Chest pain spreading to left arm · sweating', q: 'What\'s the priority?', a: ['Call the rapid response team and get an ECG', 'Give an antacid and let him rest', 'Have him walk it off', 'Note it for the morning team'], why: 'These are classic heart attack warning signs. Time matters.' },
    { who: 'Entering room 12', vit: 'Patient with a stomach bug', q: 'Before you touch anything:', a: ['Clean your hands and put on gloves', 'Just put on gloves', 'Nothing, you washed this morning', 'Cough into your hand'], why: 'Hand hygiene is the #1 way to stop infections spreading.' },
  ] },
  doctor: { label: 'Patient', room: 'clinic', items: [
    { who: 'Leo, 7', vit: 'Fever · stiff neck · bothered by light · rash that won\'t fade', q: 'Most likely?', a: ['Possible meningitis: emergency treatment now', 'A common cold', 'Seasonal allergies', 'Sunburn'], why: 'Fever + stiff neck + non-fading rash is a red flag for meningitis.' },
    { who: 'Ms. Grant, 70', vit: 'Face drooping · arm weak · slurred speech', q: 'What do you do?', a: ['Treat as a stroke: urgent brain scan', 'Send home to rest', 'Prescribe migraine pills', 'Refer to a dentist'], why: 'Face, Arms, Speech, Time (FAST). Every minute counts in a stroke.' },
    { who: 'Sam, 15', vit: 'Always thirsty · peeing a lot · losing weight', q: 'Best first test?', a: ['Check blood sugar for diabetes', 'An X-ray of the chest', 'An eye exam', 'A hearing test'], why: 'Thirst, frequent urination and weight loss are classic diabetes signs.' },
    { who: 'Ava, 12, has asthma', vit: 'Wheezing · short of breath', q: 'Treatment?', a: ['A rescue inhaler (bronchodilator)', 'Cough syrup', 'Antibiotics', 'A sleeping pill'], why: 'A bronchodilator opens the airways quickly during an asthma attack.' },
    { who: 'Marco, 22', vit: 'Pain in lower RIGHT belly · fever · nausea', q: 'Most likely?', a: ['Appendicitis: get a surgical consult', 'Indigestion', 'A pulled muscle', 'Just gas'], why: 'Lower-right pain with fever and nausea is the textbook sign of appendicitis.' },
    { who: 'Mr. Hill', vit: 'Runny nose · sore throat · 2 days · wants antibiotics', q: 'You…', a: ['Explain antibiotics don\'t treat viruses; rest & fluids', 'Prescribe strong antibiotics', 'Order an MRI', 'Prescribe sleeping pills'], why: 'Colds are viral. Unneeded antibiotics cause side effects and resistance.' },
    { who: 'Zoe, 19, ate a cookie', vit: 'Hives · swollen lips · trouble breathing', q: 'Immediately give:', a: ['Epinephrine for anaphylaxis', 'An antacid', 'An ice pack', 'Nothing, monitor'], why: 'Severe allergic reactions (anaphylaxis) need epinephrine right away.' },
    { who: 'Jen, 30, runner', vit: 'Rolled ankle · swollen · can walk', q: 'Advice?', a: ['Rest, ice, compression and elevation', 'Run on it to loosen it', 'A cast for 3 months', 'Heat and hard massage'], why: 'Mild sprains heal well with RICE.' },
  ] },
  vet: { label: 'Patient', room: 'vet', items: [
    { who: '🐕 Biscuit the beagle', vit: 'Ate a whole chocolate bar an hour ago', q: 'What do you do?', a: ['Treat quickly: chocolate is toxic to dogs', 'Nothing, dogs love chocolate', 'Give more food to dilute it', 'Wait a week and see'], why: 'Chocolate contains theobromine, which is poisonous to dogs.' },
    { who: '🐈 Mochi, male cat', vit: 'Straining in the litter box · nothing comes out', q: 'This is…', a: ['A possible urinary blockage: emergency', 'Normal cat behavior', 'A sign he needs a new toy', 'Only a diet issue, no rush'], why: 'Blocked male cats can become critically ill within a day.' },
    { who: '🐇 Clover the rabbit', vit: 'Hasn\'t eaten in 24 hours', q: 'How serious?', a: ['Serious: check for gut stasis today', 'Not serious, rabbits fast', 'Give chocolate as a treat', 'Wait a few days'], why: 'Rabbits\' guts must keep moving. Not eating is an emergency.' },
    { who: '🐕 Duke, big dog', vit: 'Swollen belly · retching but nothing comes up', q: 'Likely problem?', a: ['Bloat (twisted stomach): emergency surgery', 'Ate too fast, it\'ll pass', 'Fleas', 'Needs a bath'], why: 'Bloat (GDV) is life-threatening and common in large, deep-chested dogs.' },
    { who: '🐈 Luna', vit: 'Chewed on a lily bouquet', q: 'You should…', a: ['Treat right away: lilies damage cats\' kidneys', 'Do nothing, lilies are safe', 'Give her milk', 'Just trim her claws'], why: 'Even pollen from lilies can cause kidney failure in cats.' },
    { who: '🐶 Pepper, puppy', vit: '7 weeks old · first visit', q: 'What does Pepper need?', a: ['Start the puppy vaccine series', 'Adult rabies booster only', 'Nothing until age 2', 'A diet of only meat'], why: 'Puppies start their vaccine series at around 6–8 weeks.' },
    { who: '🐕 Rocky', vit: 'Rescued from a hot car · panting hard', q: 'How do you cool him?', a: ['Cool water (not ice) and a fan, gradually', 'Ice bath immediately', 'Wrap him in a warm blanket', 'Make him run it off'], why: 'Gradual cooling is safer. Ice can constrict blood vessels and trap heat.' },
  ] },
  police: { label: 'Call', room: 'street', items: [
    { who: 'Lost child at the fair', vit: 'Crying · can\'t find parents', q: 'Best approach?', a: ['Stay with them, get a description, announce over the speakers', 'Tell them to keep looking', 'Drive them to the station right away', 'Ask them to wait by the exit alone'], why: 'Keeping the child safe and visible while broadcasting reunites families fastest.' },
    { who: 'Noise complaint', vit: 'Two neighbors shouting on a lawn', q: 'You arrive. First?', a: ['Calmly separate them and hear each side', 'Arrest both immediately', 'Shout louder to take control', 'Leave, it\'s not a crime'], why: 'De-escalation and listening resolve most disputes safely.' },
    { who: 'Suspicious package', vit: 'Unattended bag at the train station', q: 'You…', a: ['Clear the area and call the bomb squad; don\'t touch', 'Open it to check', 'Kick it away from people', 'Take it to lost and found'], why: 'Never handle suspicious items. Create distance and call specialists.' },
    { who: 'Stolen bike report', vit: 'Owner has the serial number', q: 'Most useful step?', a: ['File a report with the serial and check resale listings', 'Tell them bikes are never found', 'Search every garage on the street', 'Buy them a new bike'], why: 'Serial numbers let police match recovered or resold bikes to owners.' },
    { who: 'Older man wandering', vit: 'Confused · in slippers · 11 p.m.', q: 'What do you do?', a: ['Check he\'s OK, look for ID or a medical bracelet, get him home', 'Give him a ticket', 'Tell him to go home', 'Ignore it'], why: 'He may have memory loss. His safety comes first.' },
    { who: 'Traffic stop', vit: 'Car going 20 over the limit', q: 'At the window you…', a: ['Introduce yourself and explain why you stopped them', 'Demand they get out immediately', 'Lecture them for ten minutes', 'Wave and leave'], why: 'Clear, respectful communication keeps stops calm and safe.' },
  ] },
  fire: { label: 'Call', room: 'fire', items: [
    { who: 'Kitchen fire', vit: 'A pan of oil is on fire', q: 'Best way to put it out?', a: ['Turn off the heat and cover it with a lid', 'Throw water on it', 'Carry the pan outside', 'Fan the flames'], why: 'Water makes grease fires explode. Smother them instead.' },
    { who: 'Smoky hallway', vit: 'Thick smoke · need to get out', q: 'How do you move?', a: ['Stay low, under the smoke', 'Stand tall and run', 'Open every door you pass', 'Wait for the smoke to clear'], why: 'Cleaner air is near the floor.' },
    { who: 'Electrical fire', vit: 'Sparks from a wall outlet', q: 'Use:', a: ['Cut the power, then a CO₂ / Class C extinguisher', 'A bucket of water', 'A wet towel', 'A fan'], why: 'Water conducts electricity. Cut power and use the right extinguisher.' },
    { who: 'Person on fire', vit: 'Their sleeve caught a candle', q: 'Tell them to:', a: ['Stop, drop and roll', 'Run to the bathroom', 'Wave their arms', 'Blow on it'], why: 'Running feeds the flames with oxygen. Rolling smothers them.' },
    { who: 'Beeping alarm', vit: 'CO alarm · family has headaches', q: 'First action?', a: ['Get everyone outside into fresh air', 'Open one window and stay', 'Change the batteries', 'Go back to sleep'], why: 'Carbon monoxide is invisible and deadly. Get out, then investigate.' },
    { who: 'Cat in a tree', vit: 'Scared kitten · 20 feet up', q: 'How do you help?', a: ['Use a ladder and bring it down in a carrier', 'Shake the tree', 'Throw treats at it', 'Spray it with the hose'], why: 'Calm and steady. A carrier keeps a scared cat (and you) safe.' },
  ] },
  mechanic: { label: 'Car', room: 'garage', items: [
    { who: '🚗 2015 hatchback', vit: 'Loud squeal when braking', q: 'Likely fix?', a: ['Replace worn brake pads', 'New tires', 'Change the oil', 'A new radio'], why: 'Pads have a metal wear indicator that squeals when they\'re thin.' },
    { who: '🚙 SUV', vit: 'Won\'t start · rapid clicking sound', q: 'Check first:', a: ['The battery', 'The windshield wipers', 'The seat belts', 'The air freshener'], why: 'Clicking without cranking usually means a weak or dead battery.' },
    { who: '🚐 Van', vit: 'Steam from the hood · temp gauge maxed', q: 'What\'s happening?', a: ['Overheating: check coolant once it cools', 'Low tire pressure', 'Too much gas', 'Normal in winter'], why: 'Never open a hot radiator. Low coolant or a leak is a common cause.' },
    { who: '🚗 Sedan', vit: 'Drifts to the left on a straight road', q: 'Check:', a: ['Tire pressure and wheel alignment', 'The horn', 'The headlights', 'The cup holders'], why: 'Uneven tire pressure or bad alignment makes cars pull.' },
    { who: '🚕 Taxi', vit: 'Check-engine light · gas cap is loose', q: 'Simplest fix?', a: ['Tighten the gas cap and clear the code', 'Replace the engine', 'Ignore the light forever', 'New paint job'], why: 'A loose cap triggers an evaporative leak code. Super common!' },
    { who: '🛻 Pickup', vit: 'Oil is low and black · 10,000 miles since service', q: 'It needs:', a: ['An oil and filter change', 'New windows', 'A new muffler', 'Nothing'], why: 'Old oil stops protecting the engine.' },
  ] },
  electric: { label: 'Job', room: 'house', items: [
    { who: 'Kitchen remodel', vit: 'Outlet right next to the sink', q: 'Install:', a: ['A GFCI (ground-fault) outlet', 'A regular outlet', 'An extension cord', 'No outlet cover'], why: 'GFCIs cut power instantly if current leaks, which protects people near water.' },
    { who: 'Replacing a light', vit: 'About to touch the wires', q: 'First:', a: ['Shut off the breaker and test the wires are dead', 'Work fast with the power on', 'Wear rubber boots and go', 'Just flip the wall switch'], why: 'Always kill power and verify with a tester.' },
    { who: 'Tripping breaker', vit: 'Space heater + microwave on one circuit', q: 'Cause?', a: ['The circuit is overloaded: split the loads', 'The breaker is lucky', 'Bad light bulbs', 'Too many outlet covers'], why: 'High-wattage appliances together exceed the circuit\'s rating.' },
    { who: 'Flickering lights', vit: 'Only in one room', q: 'Check for:', a: ['A loose wire connection', 'Haunted house', 'Wrong paint color', 'Too much furniture'], why: 'Loose connections cause flicker and can overheat.' },
    { who: 'Burning smell', vit: 'Coming from an outlet · it\'s warm', q: 'Do what?', a: ['Cut power and replace it: fire hazard', 'Plug in an air freshener', 'Ignore it', 'Tape over it'], why: 'Heat and burning smells mean arcing or failing parts.' },
    { who: 'Wiring 101', vit: 'Bare copper / green wire', q: 'This wire is the…', a: ['Ground', 'Hot', 'Neutral', 'Decoration'], why: 'Bare or green is ground; it carries fault current safely away.' },
  ] },
  sitter: { label: 'Moment', room: 'home', items: [
    { who: 'Milo, 6', vit: 'Wants candy right before dinner', q: 'You say…', a: ['"After dinner! Want some apple slices now?"', '"Sure, eat the whole bag"', '"No food tonight"', 'Ignore him'], why: 'Kind, firm, and offering an alternative works best.' },
    { who: 'Toddler Rosie', vit: 'Reaching for the hot stove', q: 'Do what?', a: ['Move her away and keep kids out while cooking', 'Let her learn the hard way', 'Yell and keep cooking', 'Give her a spoon to help'], why: 'Burn prevention: keep little ones away from heat.' },
    { who: 'Finn, 8', vit: 'Scraped knee on the sidewalk', q: 'First aid:', a: ['Rinse with clean water and put on a bandage', 'Rub dirt on it', 'Ignore it', 'Pour juice on it'], why: 'Clean the wound, then cover it to keep germs out.' },
    { who: 'Knock at the door', vit: 'A stranger says they know the parents', q: 'You…', a: ['Don\'t open it; call the parents', 'Let them in', 'Send a kid to open it', 'Open it a little'], why: 'Never open the door to someone the parents didn\'t tell you about.' },
    { who: 'Baby June', vit: 'Crying · fed 20 minutes ago', q: 'Try:', a: ['Check the diaper, burp her, rock gently', 'Give her soda', 'Leave the room for an hour', 'Turn up the TV'], why: 'Diapers, burps and soothing solve most crying.' },
    { who: 'Bedtime', vit: 'Kids beg to stay up "just one more hour"', q: 'You…', a: ['Follow the parents\' routine: story, then lights out', 'Let them stay up all night', 'Bribe them with cake', 'Go to sleep yourself'], why: 'Sticking to the routine keeps parents\' trust.' },
  ] },
  marketing: { label: 'Brief', room: 'office', items: [
    { who: 'New bubble tea shop', vit: 'Target: teens and college students', q: 'Best channel?', a: ['Short videos on social media', 'Newspaper ads', 'Fax blasts', 'Radio at 3 a.m.'], why: 'Go where the audience already spends time.' },
    { who: 'A/B test results', vit: 'Ad A: 2% clicks · Ad B: 6% clicks', q: 'Next move?', a: ['Shift more budget to Ad B', 'Keep them equal forever', 'Delete both', 'Shift budget to Ad A'], why: 'Data says B performs 3× better.' },
    { who: 'Angry viral post', vit: 'A customer got a moldy muffin', q: 'Respond by…', a: ['Apologizing publicly and fixing it fast', 'Deleting their comments', 'Arguing with them', 'Saying nothing'], why: 'Owning mistakes quickly protects trust.' },
    { who: 'Sunscreen launch', vit: 'When do you launch?', q: 'Pick a season:', a: ['Late spring, before summer', 'Mid-winter', 'Right after summer ends', 'Doesn\'t matter'], why: 'Launch before demand peaks.' },
    { who: 'Influencer deal', vit: 'They want to hide that the post is paid', q: 'You…', a: ['Require clear disclosure like #ad', 'Agree to hide it', 'Pay extra to hide it', 'Post fake reviews too'], why: 'Paid posts must be disclosed. It\'s the law in many countries.' },
    { who: 'Email campaign', vit: 'Open rate dropped by half', q: 'Test first:', a: ['The subject line', 'The font in the footer', 'The office plants', 'The company logo color'], why: 'Subject lines decide whether emails get opened.' },
  ] },
  finance: { label: 'Client', room: 'office', items: [
    { who: 'Priya, 25', vit: 'Wants to save for retirement', q: 'Recommend:', a: ['Invest regularly in a diversified index fund', 'Put it all in one hot stock', 'Keep it under the mattress', 'Buy lottery tickets'], why: 'Diversified, regular investing harnesses decades of compound growth.' },
    { who: 'Omar', vit: '$4,000 credit card debt at 24% · $1,000 savings', q: 'Priority?', a: ['Pay down the high-interest debt', 'Invest the savings in crypto', 'Buy a new TV', 'Ignore the card'], why: '24% interest costs more than most investments earn.' },
    { who: 'Tess', vit: 'No emergency savings', q: 'Rule of thumb fund:', a: ['3–6 months of expenses', '1 week of expenses', '10 years of expenses', 'None needed'], why: 'An emergency fund covers job loss or surprise bills.' },
    { who: 'Kai', vit: 'An offer "guarantees 50% monthly returns"', q: 'Your advice?', a: ['That\'s almost surely a scam: avoid it', 'Invest everything now', 'Borrow money to invest more', 'Tell all your friends'], why: 'Guaranteed sky-high returns are a classic fraud red flag.' },
    { who: 'Bea', vit: 'All savings in her employer\'s stock', q: 'Suggest:', a: ['Diversify to reduce risk', 'Buy even more', 'Sell everything and buy gold bars', 'Nothing'], why: 'If the company struggles, she could lose her job AND savings.' },
    { who: 'Quick math', vit: '$1,000 at 10% interest for 2 years, compounded yearly', q: 'Ends at:', a: ['$1,210', '$1,200', '$1,100', '$2,000'], why: '1000 × 1.1 × 1.1 = 1210. Interest earns interest!' },
  ] },
  law: { label: 'Case', room: 'court', items: [
    { who: 'Client just arrested', vit: 'Police want to question them', q: 'Advise them:', a: ['They can stay silent and have a lawyer present', 'Tell the police everything', 'Run away', 'Make up an alibi'], why: 'The right to remain silent and to counsel protects the accused.' },
    { who: 'In court', vit: 'Opposing witness says "My friend told me she saw him do it."', q: 'You say:', a: ['"Objection, hearsay."', '"Objection, I don\'t like it."', 'Nothing', '"Can I testify instead?"'], why: 'Repeating what someone else said outside court is generally hearsay.' },
    { who: 'Cross-examination', vit: 'The witness\'s timeline changed from their earlier statement', q: 'You…', a: ['Point out the inconsistency to the jury', 'Ignore it', 'Apologize to the witness', 'Ask for a lunch break'], why: 'Inconsistencies affect credibility.' },
    { who: 'Your client', vit: 'Wants you to help them lie under oath', q: 'You:', a: ['Refuse; lawyers can\'t help commit perjury', 'Help write the lie', 'Pretend you didn\'t hear', 'Charge extra'], why: 'Lawyers have a duty of honesty to the court.' },
    { who: 'Phone contract', vit: 'Signed by a 12-year-old', q: 'Generally:', a: ['Minors usually can\'t be held to most contracts', 'It\'s fully binding forever', 'The parents must go to jail', 'The phone company owns the kid'], why: 'Most places let minors cancel contracts they signed.' },
    { who: 'Direct exam', vit: 'Opposing counsel asks their own witness "You saw the red car, didn\'t you?"', q: 'Object:', a: ['"Objection, leading the witness."', '"Objection, too loud."', '"Objection, I\'m hungry."', 'No objection'], why: 'Leading questions (suggesting the answer) aren\'t allowed on direct examination.' },
  ] },
  pilot: { label: 'Flight', room: 'cockpit', items: [
    { who: 'Takeoff', vit: 'Bird strike · one engine fails', q: 'First priority?', a: ['Fly the plane: keep control, then run the checklist', 'Make a cabin announcement', 'Check the weather radar', 'Order coffee'], why: 'Aviate, navigate, communicate, in that order.' },
    { who: 'Cruise', vit: 'Turbulence reported ahead', q: 'You…', a: ['Turn on the seatbelt sign and slow to turbulence speed', 'Speed up to get through it fast', 'Do nothing', 'Turn off the lights'], why: 'Secured passengers and the right speed reduce injuries and stress.' },
    { who: 'Taxiing', vit: 'Tower: "Hold short of runway 27."', q: 'Meaning:', a: ['Stop before the runway and wait', 'Take off immediately', 'Cross the runway', 'Turn around'], why: 'Hold short = do not enter the runway.' },
    { who: 'Approach', vit: 'Long delay · fuel getting low', q: 'You…', a: ['Tell controllers your fuel state and ask for priority', 'Keep circling silently', 'Turn off an engine to save fuel', 'Land on a highway'], why: 'Controllers can only help if they know.' },
    { who: 'Mid-flight', vit: 'A passenger collapses', q: 'Best action?', a: ['Ask for medical professionals aboard and consider diverting', 'Keep flying and hope', 'Dim the cabin lights', 'Serve snacks'], why: 'Onboard help plus a nearby airport can save a life.' },
    { who: 'Landing', vit: 'Strong crosswind from the right', q: 'Technique:', a: ['Angle the nose into the wind, straighten at touchdown', 'Land sideways', 'Close your eyes', 'Go much faster'], why: 'Crabbing into the wind keeps you on the runway centerline.' },
  ] },
  space: { label: 'Mission', room: 'space', items: [
    { who: 'Space station alarm', vit: 'CO₂ levels rising', q: 'Check:', a: ['The CO₂ scrubber', 'The window blinds', 'The snack drawer', 'The music player'], why: 'Scrubbers remove the carbon dioxide crew members breathe out.' },
    { who: 'Spacewalk', vit: 'Fixing a solar panel', q: 'Always:', a: ['Stay clipped to a safety tether', 'Unclip to move faster', 'Take off your helmet for a better view', 'Go alone without telling anyone'], why: 'Tethers keep you from floating away.' },
    { who: 'Science demo', vit: 'You squeeze water out of a pouch', q: 'It forms:', a: ['Floating spheres', 'A puddle on the floor', 'Ice cubes instantly', 'Steam'], why: 'Without gravity, surface tension pulls water into balls.' },
    { who: 'Debris strike', vit: 'Power drops 40%', q: 'Priority?', a: ['Reroute power to life support first', 'Keep the TV on', 'Ignore it', 'Open the hatch'], why: 'Air, water and temperature control come first.' },
    { who: 'Crew health', vit: 'Why exercise 2 hours a day?', q: 'Because:', a: ['Muscles and bones weaken in microgravity', 'To get a tan', 'It\'s boring otherwise', 'To make the station spin'], why: 'Without gravity\'s load, astronauts lose bone and muscle mass.' },
    { who: 'Re-entry', vit: 'Capsule heading home', q: 'The heat shield protects against:', a: ['Extreme heat from compressed air', 'Space spiders', 'Cold', 'Radio noise'], why: 'Air in front of the capsule gets compressed and heats to thousands of degrees.' },
  ] },
};

/* ---------- CODE: find the bug line, pick the fix. bug = line index. fix[0] correct. ---------- */
const CODE = {
  swe: [
    { t: 'Cart total skips the first item', test: 'total([5, 10]) → 10, expected 15', code: ['function total(prices) {', '  let sum = 0;', '  for (let i = 1; i < prices.length; i++) {', '    sum += prices[i];', '  }', '  return sum;', '}'], bug: 2, fix: ['  for (let i = 0; i < prices.length; i++) {', '  for (let i = 1; i <= prices.length; i++) {', '  for (let i = 2; i < prices.length; i++) {'] },
    { t: 'Every user is an admin!', test: 'isAdmin({ role: "guest" }) → true', code: ['function isAdmin(user) {', "  if (user.role = 'admin') {", '    return true;', '  }', '  return false;', '}'], bug: 1, fix: ["  if (user.role === 'admin') {", "  if (user.role == 'guest') {", "  if (!user.role = 'admin') {"] },
    { t: 'Tax shows up as text', test: 'addTax(10) → "101.00", expected 11', code: ['function addTax(price) {', '  const tax = price * 0.1;', '  return price + tax.toFixed(2);', '}'], bug: 2, fix: ['  return Number((price + tax).toFixed(2));', '  return price + tax + "";', '  return price.toFixed(2) + tax;'] },
    { t: 'Profile page crashes', test: 'TypeError: res.json is not a function', code: ['async function loadUser(id) {', "  const res = fetch('/api/users/' + id);", '  const data = await res.json();', '  return data;', '}'], bug: 1, fix: ["  const res = await fetch('/api/users/' + id);", "  const res = fetch('/api/users/');", "  const res = await res.json();"] },
    { t: 'Greeting never appears', test: 'ReferenceError: messsage is not defined', code: ['function greet(name) {', "  const message = 'Hi, ' + name + '!';", '  return messsage;', '}'], bug: 2, fix: ['  return message;', '  return name;', "  return 'messsage';"] },
    { t: 'Leaderboard shows wrong lowest score', test: 'Prints 100, expected 3', code: ['const scores = [100, 25, 3];', 'scores.sort();', 'console.log(scores[0]); // lowest'], bug: 1, fix: ['scores.sort((a, b) => a - b);', 'scores.reverse();', 'scores.sort((a, b) => b - a);'] },
    { t: 'Average crashes', test: "NameError: name 'num' is not defined", code: ['def average(nums):', '    if len(nums) == 0:', '        return 0', '    return sum(nums) / len(num)'], bug: 3, fix: ['    return sum(nums) / len(nums)', '    return sum(num) / len(nums)', '    return len(nums) / sum(nums)'] },
  ],
  game: [
    { t: 'Player falls through the floor', test: 'y grows downward on screen', code: ['function update(player) {', '  player.vy += GRAVITY;', '  player.y += player.vy;', '  if (player.y < FLOOR_Y) {', '    player.y = FLOOR_Y;', '    player.vy = 0;', '  }', '}'], bug: 3, fix: ['  if (player.y > FLOOR_Y) {', '  if (player.y == 0) {', '  if (player.vy < 0) {'] },
    { t: 'Coins give double points', test: 'collectCoin() → +20, expected +10', code: ['function collectCoin(coin) {', '  score += 10;', '  score += 10;', '  coin.remove();', '}'], bug: 2, fix: ['  // (delete this duplicate line)', '  score -= 10;', '  score *= 2;'] },
    { t: 'Game never ends at zero HP', test: 'hp = 0 but no game over', code: ['function takeDamage(amount) {', '  hp = hp - amount;', '  if (hp = 0) gameOver();', '}'], bug: 2, fix: ['  if (hp <= 0) gameOver();', '  if (hp > 0) gameOver();', '  if (hp = -1) gameOver();'] },
    { t: 'Runs faster on fast computers', test: '144 fps players move 2.4× faster', code: ['function move(dt) {', '  x += speed;', '}'], bug: 1, fix: ['  x += speed * dt;', '  x += speed * 2;', '  x = speed;'] },
    { t: 'Game freezes when a wave starts', test: 'Infinite loop detected', code: ['function spawnWave() {', '  for (let i = 0; i < 5; i--) {', '    enemies.push(new Enemy());', '  }', '}'], bug: 1, fix: ['  for (let i = 0; i < 5; i++) {', '  for (let i = 5; i < 5; i--) {', '  while (true) {'] },
    { t: 'Infinite jumping in mid-air', test: 'Players fly by spamming jump', code: ['function jump() {', '  player.vy = -12;', '}'], bug: 1, fix: ['  if (player.onGround) player.vy = -12;', '  player.vy = -24;', '  player.vy = 12;'] },
  ],
  data: [
    { t: 'Everyone got upgraded!', test: 'Only user 42 should be "pro"', code: ['UPDATE users', "SET plan = 'pro';"], bug: 1, fix: ["SET plan = 'pro' WHERE id = 42;", "SET plan = 'free';", "SET id = 42;"] },
    { t: 'Average age crashes', test: "TypeError: + for 'int' and 'NoneType'", code: ['ages = [21, 34, None, 40]', 'avg = sum(ages) / len(ages)'], bug: 1, fix: ['avg = mean([a for a in ages if a is not None])', 'avg = sum(ages) / 0', 'avg = len(ages)'] },
    { t: 'Conversion rate looks tiny', test: 'Shows 0.05% but the real rate is 5%', code: ['rate = signups / visitors', 'print(f"{rate}%")'], bug: 1, fix: ['print(f"{rate * 100}%")', 'print(f"{rate / 100}%")', 'print(rate + "%")'] },
    { t: 'Customer count query errors', test: 'ERROR: city must appear in GROUP BY', code: ['SELECT city, COUNT(*)', 'FROM customers;'], bug: 1, fix: ['FROM customers GROUP BY city;', 'FROM city;', 'FROM customers ORDER BY 1;'] },
    { t: 'Orders matched to wrong people', test: 'Order #7 shows customer #7', code: ['SELECT o.id, c.name', 'FROM orders o', 'JOIN customers c ON o.id = c.id;'], bug: 2, fix: ['JOIN customers c ON o.customer_id = c.id;', 'JOIN customers c ON c.id = c.id;', 'JOIN orders c ON o.id = c.id;'] },
    { t: 'Median is wrong', test: 'median([9, 1, 5]) → 1, expected 5', code: ['def median(xs):', '    mid = len(xs) // 2', '    return xs[mid]'], bug: 2, fix: ['    return sorted(xs)[mid]', '    return xs[0]', '    return max(xs)'] },
  ],
};

/* ---------- GRADE: quick ✓ / ✗ ---------- */
const NEWS = [
  ['Octopuses have three hearts.', true], ['Honey found in ancient Egyptian tombs was still edible.', true], ['Bananas are berries, but strawberries aren\'t.', true],
  ['A day on Venus is longer than its year.', true], ['Sharks existed before trees.', true], ['Wombat poop is cube-shaped.', true],
  ['The Eiffel Tower gets slightly taller in summer heat.', true], ['Sloths can hold their breath longer than dolphins.', true],
  ['Goldfish only have a 3-second memory.', false], ['The Great Wall of China is visible from the Moon with the naked eye.', false],
  ['Lightning never strikes the same place twice.', false], ['Humans only use 10% of their brains.', false], ['Bulls get angry at the color red.', false],
  ['Bats are completely blind.', false], ['Cracking your knuckles causes arthritis.', false], ['Chameleons change color mainly to match their background.', false],
];
const SPELL = [['receive', 'recieve'], ['necessary', 'neccessary'], ['separate', 'seperate'], ['definitely', 'definately'], ['believe', 'beleive'], ['calendar', 'calender'], ['tomorrow', 'tommorow'], ['friend', 'freind'], ['library', 'libary'], ['beautiful', 'beautifull'], ['February', 'Febuary'], ['science', 'sciense']];

/* ---------- DESIGN: pick 3 things that match the brief's tags ---------- */
const DESIGN = {
  outfit: { pick: 3, title: 'Style the customer', items: [['👗', 'Floral sundress', ['summer', 'cute']], ['🧥', 'Wool coat', ['winter', 'classy']], ['👖', 'Ripped jeans', ['casual', 'edgy']], ['🕶️', 'Sunglasses', ['summer', 'edgy']], ['👠', 'Heels', ['classy', 'party']], ['🧣', 'Scarf', ['winter', 'cozy']], ['👟', 'Sneakers', ['casual', 'sporty']], ['🩳', 'Shorts', ['summer', 'sporty']], ['🧢', 'Cap', ['sporty', 'casual']], ['💍', 'Sparkly ring', ['party', 'classy']], ['🧶', 'Chunky sweater', ['cozy', 'winter']], ['👔', 'Blazer', ['classy']], ['🥾', 'Combat boots', ['edgy', 'winter']], ['👙', 'Swimsuit', ['summer']], ['💄', 'Bold lipstick', ['party', 'edgy']]],
    briefs: [['"Beach trip next week!"', ['summer']], ['"Job interview tomorrow. Help!"', ['classy']], ['"Cozy cabin weekend."', ['cozy', 'winter']], ['"Going to a rock concert!"', ['edgy', 'party']], ['"Gym, then errands."', ['sporty', 'casual']]] },
  fashion: { pick: 3, swatch: true, title: 'Pick the collection palette', items: [['#f7c6d0', 'Blush', ['pastel', 'soft']], ['#bdeccf', 'Mint', ['pastel', 'fresh']], ['#d9c6f2', 'Lilac', ['pastel', 'soft']], ['#b5562b', 'Rust', ['warm', 'earthy']], ['#d9a62e', 'Mustard', ['warm']], ['#2f5d46', 'Forest', ['earthy', 'dark']], ['#ff2d95', 'Hot pink', ['bold', 'neon']], ['#1e6bff', 'Electric blue', ['bold', 'neon']], ['#b6ff3b', 'Lime', ['neon', 'fresh']], ['#34343c', 'Charcoal', ['dark', 'minimal']], ['#f7efdc', 'Cream', ['soft', 'minimal']], ['#7a3e2b', 'Cocoa', ['earthy', 'warm']]],
    briefs: [['"A dreamy spring collection."', ['pastel']], ['"Cozy autumn knits."', ['warm', 'earthy']], ['"Neon festival looks!"', ['neon', 'bold']], ['"Quiet, minimal luxury."', ['minimal', 'soft']]] },
  painting: { pick: 3, swatch: true, title: 'Mix your palette', items: [['#8fd3ff', 'Sky blue', ['calm', 'cool']], ['#1f2f6b', 'Navy', ['night', 'calm']], ['#2bb3a6', 'Teal', ['cool', 'fresh']], ['#ff8a3d', 'Sunset orange', ['warm', 'energetic']], ['#f2c14e', 'Gold', ['warm']], ['#d62839', 'Crimson', ['energetic', 'warm']], ['#c9b6ff', 'Lavender', ['dreamy', 'calm']], ['#ffb3d1', 'Rose', ['dreamy']], ['#a7a9b4', 'Silver', ['night', 'cool']], ['#141414', 'Ink black', ['night']], ['#7ed957', 'Spring green', ['fresh']], ['#fff36b', 'Lemon', ['fresh', 'energetic']]],
    briefs: [['Commission: "A calm seaside morning"', ['calm', 'cool']], ['Commission: "A fiery city sunset"', ['warm', 'energetic']], ['Commission: "A starry night"', ['night']], ['Commission: "A dreamy fairy garden"', ['dreamy', 'fresh']]] },
  hair: { pick: 2, title: 'Pick the cut & color', items: [['✂️', 'Pixie cut', ['short', 'bold']], ['💁', 'Long layers', ['long', 'soft']], ['🌀', 'Bouncy curls', ['curly', 'playful']], ['🩷', 'Pastel pink dye', ['playful', 'pastel']], ['🖤', 'Jet black gloss', ['bold', 'sleek']], ['🌊', 'Beach waves', ['soft', 'long']], ['✨', 'Glossy blowout', ['sleek', 'long']], ['🎀', 'Braids', ['playful', 'long']], ['🪒', 'Undercut', ['bold', 'short']], ['🍯', 'Honey highlights', ['soft']]],
    briefs: [['"Low-maintenance and edgy, please."', ['short', 'bold']], ['"Soft and romantic for my wedding."', ['soft', 'long']], ['"Something fun for a festival!"', ['playful']], ['"Sleek and professional."', ['sleek']]] },
  ux: { pick: 3, title: 'Pick the app features', items: [['🔠', 'Large text', ['accessible', 'simple']], ['🦊', 'Cute mascot', ['fun']], ['🌿', 'Soft colors', ['calm']], ['🔘', 'One big button per screen', ['simple', 'accessible']], ['⌨️', 'Keyboard shortcuts', ['powerful']], ['🎛️', 'Advanced sliders', ['powerful']], ['🏆', 'Badges & rewards', ['fun']], ['🔊', 'Screen-reader labels', ['accessible']], ['🌙', 'Dark mode', ['calm', 'powerful']], ['🎉', 'Confetti animations', ['fun']], ['🫧', 'Breathing animation', ['calm']], ['📊', 'Detailed charts', ['powerful']]],
    briefs: [['Client: "A banking app for grandparents."', ['accessible', 'simple']], ['Client: "A math game for kids."', ['fun', 'simple']], ['Client: "A pro photo editor."', ['powerful']], ['Client: "A meditation app."', ['calm']]] },
  arch: { pick: 3, title: 'Pick the design features', items: [['🌞', 'Skylights', ['bright', 'eco']], ['☀️', 'Solar panels', ['eco']], ['🏡', 'Big backyard', ['family', 'outdoor']], ['🛗', 'Elevator & ramps', ['accessible']], ['🔥', 'Fireplace nook', ['cozy']], ['🪟', 'Floor-to-ceiling windows', ['bright', 'modern']], ['🛏️', 'Extra bedrooms', ['family']], ['🌿', 'Green roof', ['eco', 'outdoor']], ['🚪', 'Wide doorways', ['accessible']], ['🧱', 'Exposed brick', ['modern', 'cozy']], ['🛝', 'Built-in playroom', ['family']], ['🪵', 'Reclaimed wood', ['eco', 'cozy']]],
    briefs: [['Client: "Family of five plus a dog."', ['family', 'outdoor']], ['Client: "An eco-friendly cabin."', ['eco', 'cozy']], ['Client: "A downtown loft for an artist."', ['bright', 'modern']], ['Client: "A home we can age in."', ['accessible']]] },
};

/* ---------- SORT: put each item in the right bin ---------- */
const SORT = {
  books: { title: 'Shelve the returns', bins: [['📕', '000–299', 'General & religion'], ['📗', '300–599', 'Society & science'], ['📘', '600–999', 'Tech, arts & history']],
    gen: () => { const topics = [[13, 'Encyclopedias'], [158, 'Self-help'], [292, 'Myths'], [332, 'Money'], [398, 'Fairy tales'], [523, 'Stars'], [599, 'Mammals'], [641, 'Cooking'], [741, 'Comics'], [796, 'Sports'], [811, 'Poetry'], [973, 'US history'], [551, 'Weather'], [372, 'Teaching'], [4, 'Computers'], [910, 'Travel']]; const t = pick(topics); const n = t[0] + Math.random() * .9; return { e: '📚', l: `${n.toFixed(1).padStart(5, '0')}`, s: t[1], bin: n < 300 ? 0 : n < 600 ? 1 : 2 }; } },
  mail: { title: 'Sort the mail', bins: [['🌸', 'Blossom St'], ['🌳', 'Oak Ave'], ['🌊', 'Bay Rd'], ['⭐', 'Star Ln']],
    gen: () => { const b = rnd(0, 3); return { e: pick(['✉️', '📦', '💌', '📨']), l: `${rnd(1, 99)} ${['Blossom St', 'Oak Ave', 'Bay Rd', 'Star Ln'][b]}`, s: pick(FIRST) + ' ' + pick(LAST), bin: b }; } },
  dogs: { title: 'Walk every dog home', bins: [['🟥', 'Red house'], ['🟦', 'Blue house'], ['🟩', 'Green house'], ['🟨', 'Yellow house']],
    gen: () => { const b = rnd(0, 3); return { e: pick(['🐕', '🐩', '🦮', '🐶']), l: pick(['Biscuit', 'Noodle', 'Waffles', 'Pepper', 'Mochi', 'Bean', 'Ziggy', 'Pickles', 'Maple', 'Tofu']), s: `${['🟥 red', '🟦 blue', '🟩 green', '🟨 yellow'][b]} collar`, bin: b }; } },
  farm: { title: 'Pack the harvest', bins: [['🍎', 'Fruit crate'], ['🥕', 'Veggie crate'], ['🥚', 'Dairy & eggs']],
    gen: () => { const all = [['🍎', 'Apples', 0], ['🍐', 'Pears', 0], ['🍑', 'Peaches', 0], ['🍇', 'Grapes', 0], ['🍓', 'Strawberries', 0], ['🍒', 'Cherries', 0], ['🥕', 'Carrots', 1], ['🥦', 'Broccoli', 1], ['🥬', 'Lettuce', 1], ['🌽', 'Corn', 1], ['🥔', 'Potatoes', 1], ['🧅', 'Onions', 1], ['🥚', 'Eggs', 2], ['🥛', 'Milk', 2], ['🧀', 'Cheese', 2], ['🧈', 'Butter', 2]]; const t = pick(all); return { e: t[0], l: t[1], s: 'fresh today', bin: t[2] }; } },
};

const TIMING = {
  photo: { title: 'Snap the perfect shot', icon: '📷', subj: ['🦋', '🐦', '💃', '🐕', '🌅'], verb: 'Snap!', hit: ['Gorgeous shot!', 'Frame-worthy!', 'The client loves it!'], miss: ['Blurry…', 'Eyes closed!', 'Missed it!'] },
  reps: { title: 'Coach the perfect rep', icon: '🏋️', subj: ['🏋️', '🤸', '🚴', '🧘', '🏃'], verb: 'Lift!', hit: ['Perfect form!', 'Client PR!', 'Strong!'], miss: ['Wobbly!', 'Too early!', 'Rest a sec…'] },
  shot: { title: 'Take the shot', icon: '🏀', subj: ['🏀', '⚽', '🎾', '🏐', '🥅'], verb: 'Shoot!', hit: ['SWISH!', 'Crowd goes wild!', 'Highlight reel!'], miss: ['Off the rim…', 'Air ball!', 'Blocked!'] },
};
