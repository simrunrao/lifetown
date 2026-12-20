/* ================= REAL FRIENDS (other players, found by email or phone) =================
   Needs cloud mode (Supabase). Tables & functions: see supabase.sql. */
window.REAL_FRIENDS = [];
let PENDING_IN = [], PENDING_OUT = [], PROFILES = {}, socialTimer = null, myContact = { email: '', phone: '' }, lastProfileKey = '';
const digits = s => String(s || '').replace(/\D/g, '');
const inviteLink = () => location.origin + location.pathname;

async function socialInit() {
  if (!CLOUD || !USER) return;
  const { data: { user } } = await sb.auth.getUser();
  if (user?.email) { myContact.email = user.email.toLowerCase(); await sb.from('contacts').upsert({ user_id: USER, email: myContact.email }); }
  const { data: c } = await sb.from('contacts').select('phone').eq('user_id', USER).maybeSingle();
  myContact.phone = c?.phone || '';
  await syncProfile(true);
  await loadSocial();
  await claimGifts();
  clearInterval(socialTimer);
  socialTimer = setInterval(async () => { if (USER && document.visibilityState === 'visible') { await loadSocial(); await claimGifts(); } }, 90000);
}
async function syncProfile(force) {
  if (!CLOUD || !USER || !S) return;
  const avatar = { look: S.look, outfit: S.outfit, age: S.age, town: S.townName, gen: S.gen, job: S.job ? jobTitle() : null };
  const key = JSON.stringify(avatar) + S.name;
  if (!force && key === lastProfileKey) return;
  lastProfileKey = key;
  await sb.from('profiles').upsert({ user_id: USER, name: `${S.name} ${S.fam}`, avatar, updated_at: new Date().toISOString() });
}
async function loadSocial() {
  if (!CLOUD || !USER) return;
  const { data: rows, error } = await sb.from('friendships').select('*');
  if (error) { console.error(error); return; }
  const ids = [...new Set(rows.map(r => r.requester === USER ? r.addressee : r.requester))];
  PROFILES = {};
  if (ids.length) { const { data: ps } = await sb.from('profiles').select('user_id,name,avatar').in('user_id', ids); (ps || []).forEach(p => PROFILES[p.user_id] = p); }
  const prof = id => PROFILES[id] || { user_id: id, name: 'Lifetown player', avatar: { look: { skin: SKINS[1], hairC: HAIR_COLORS[1], hair: 'short', eyes: EYE_COLORS[0] }, outfit: STARTER_OUTFIT, age: 20 } };
  const before = REAL_FRIENDS.map(f => f.user_id).join();
  window.REAL_FRIENDS = rows.filter(r => r.status === 'accepted').map(r => ({ ...prof(r.requester === USER ? r.addressee : r.requester), fid: r.id }));
  PENDING_IN = rows.filter(r => r.status === 'pending' && r.addressee === USER).map(r => ({ ...prof(r.requester), fid: r.id }));
  PENDING_OUT = rows.filter(r => r.status === 'pending' && r.requester === USER).map(r => ({ ...prof(r.addressee), fid: r.id }));
  if (REAL_FRIENDS.length) S.flags.realfriend = 1;
  if (before !== REAL_FRIENDS.map(f => f.user_id).join()) townNPCs = [];
  if (PENDING_IN.length) document.querySelector('#tabs [data-tab="people"]')?.classList.add('ping');
  else document.querySelector('#tabs [data-tab="people"]')?.classList.remove('ping');
  if (tab === 'people') renderView();
}
const pview = f => ({ look: f.avatar.look, outfit: f.avatar.outfit, age: f.avatar.age ?? 20, happy: 85 });

function renderRealFriends(el) {
  if (!el) return;
  if (!CLOUD) { el.innerHTML = `<h3>📱 Real friends</h3><p class="muted">Adding real friends needs online accounts. (The game owner turns this on by adding Supabase keys in <code>config.js</code>.)</p>`; return; }
  const row = (f, btns, sub) => `<div class="pcard">${avatarSVG(pview(f), { w: 60 })}<div class="pinfo"><b>${esc(f.name)}</b><small>${sub}</small><div class="pbtns">${btns}</div></div></div>`;
  el.innerHTML = `<h3>📱 Real friends <small>${REAL_FRIENDS.length}</small></h3>
    <p class="muted small">Add friends who play Lifetown by their email or phone number. Not playing yet? Send them an invite!</p>
    <form class="add-friend" id="addFriendForm"><input id="friendQ" placeholder="Friend's email or phone number" autocomplete="off"/><button class="btn pink" type="submit">➕ Add</button></form>
    ${PENDING_IN.length ? `<h4>💌 Friend requests</h4><div class="plist">${PENDING_IN.map(f => row(f, `<button class="btn sm pink" data-acc="${f.fid}">✅ Accept</button><button class="btn sm soft" data-dec="${f.fid}">Decline</button>`, 'wants to be friends')).join('')}</div>` : ''}
    <div class="plist">${REAL_FRIENDS.map(f => row(f, `<button class="btn sm" data-rf="${f.user_id}">👋 Visit</button><button class="btn sm pink" data-gift="${f.user_id}">🎁 Send gift</button>`, `Age ${f.avatar.age ?? '?'} · ${esc(f.avatar.town || 'somewhere')}${f.avatar.job ? ' · ' + esc(f.avatar.job) : ''}`)).join('') || '<p class="muted small">No real friends yet.</p>'}</div>
    ${PENDING_OUT.length ? `<p class="muted small">⏳ Waiting on: ${PENDING_OUT.map(f => esc(f.name)).join(', ')}</p>` : ''}
    <details class="mycontact"><summary>📇 How friends can find you</summary>
      <p class="small">Email: <b>${esc(myContact.email || '…')}</b></p>
      <form id="phoneForm" class="add-friend"><input id="myPhone" type="tel" placeholder="Add your phone number (optional)" value="${esc(myContact.phone)}"/><button class="btn sm" type="submit">Save</button></form>
      <p class="muted small">Only people who already know your email or number can find you. They see your character's name and look — never your email or number.</p>
    </details>
    <div class="pbtns"><button class="btn soft" id="inviteBtn">💌 Invite someone</button></div>`;
  el.querySelector('#addFriendForm').onsubmit = e => { e.preventDefault(); addRealFriend(el.querySelector('#friendQ').value.trim()); };
  el.querySelector('#phoneForm').onsubmit = async e => {
    e.preventDefault(); const ph = digits(el.querySelector('#myPhone').value);
    if (ph && ph.length < 7) return toast('That phone number looks too short.');
    const { error } = await sb.from('contacts').upsert({ user_id: USER, phone: ph || null });
    if (error) return toast('Couldn\'t save: ' + esc(error.message));
    myContact.phone = ph; toast(ph ? '📇 Phone saved — friends can find you by it now.' : 'Phone removed.');
  };
  el.querySelector('#inviteBtn').onclick = () => inviteModal('');
  el.querySelectorAll('[data-acc]').forEach(b => b.onclick = async () => { const { error } = await sb.from('friendships').update({ status: 'accepted' }).eq('id', b.dataset.acc); if (error) return toast(esc(error.message)); S.flags.realfriend = 1; confetti(60); sfx('win'); toast('🤝 You\'re now friends!'); await loadSocial(); refresh(); });
  el.querySelectorAll('[data-dec]').forEach(b => b.onclick = async () => { await sb.from('friendships').delete().eq('id', b.dataset.dec); await loadSocial(); });
  el.querySelectorAll('[data-rf]').forEach(b => b.onclick = () => realFriendModal(REAL_FRIENDS.find(f => f.user_id === b.dataset.rf)));
  el.querySelectorAll('[data-gift]').forEach(b => b.onclick = () => sendGift(REAL_FRIENDS.find(f => f.user_id === b.dataset.gift)));
}

async function addRealFriend(q) {
  if (!q) return toast('Type an email or phone number first.');
  const isEmail = q.includes('@');
  if (isEmail && !/^\S+@\S+\.\S+$/.test(q)) return toast('That email doesn\'t look right.');
  if (!isEmail && digits(q).length < 7) return toast('That phone number looks too short.');
  if (isEmail && q.toLowerCase() === myContact.email) return toast('That\'s you! 😄');
  const { data, error } = await sb.rpc('find_player', { q });
  if (error) { console.error(error); return toast('Couldn\'t search right now: ' + esc(error.message)); }
  const found = data?.[0];
  if (!found) return inviteModal(q);
  const { data: existing } = await sb.from('friendships').select('*').or(`and(requester.eq.${USER},addressee.eq.${found.user_id}),and(requester.eq.${found.user_id},addressee.eq.${USER})`);
  const ex = existing?.[0];
  if (ex?.status === 'accepted') return toast(`You're already friends with ${esc(found.name)}!`);
  if (ex && ex.requester === found.user_id) { await sb.from('friendships').update({ status: 'accepted' }).eq('id', ex.id); confetti(60); sfx('win'); toast(`🤝 You and ${esc(found.name)} are now friends!`); S.flags.realfriend = 1; await loadSocial(); return refresh(); }
  if (ex) return toast('Request already sent — waiting for them to accept.');
  modal({
    title: '🔎 Found them!', body: `<div class="meet">${avatarSVG(pview(found), { w: 90 })}<div><p><b>${esc(found.name)}</b></p><small class="muted">Age ${found.avatar?.age ?? '?'} · ${esc(found.avatar?.town || '')}</small></div></div>`,
    buttons: [{ t: 'Cancel', cls: 'soft' }, {
      t: '💌 Send friend request', cls: 'pink', fn: async () => {
        const { error } = await sb.from('friendships').insert({ requester: USER, addressee: found.user_id });
        if (error) return toast('Couldn\'t send: ' + esc(error.message));
        sfx('good'); toast(`💌 Friend request sent to ${esc(found.name)}!`); loadSocial();
      }
    }],
  });
}

function inviteModal(q) {
  const isEmail = q.includes('@'), ph = digits(q);
  const msg = `Come play Lifetown with me! Grow up, build a town and answer trivia for prizes 🏡✨ ${inviteLink()}${myContact.email ? `  (Add me with ${myContact.email})` : ''}`;
  const mail = `mailto:${isEmail ? encodeURIComponent(q) : ''}?subject=${encodeURIComponent('Play Lifetown with me!')}&body=${encodeURIComponent(msg)}`;
  const sms = `sms:${!isEmail && ph ? ph : ''}${/iPhone|iPad|Mac/.test(navigator.userAgent) ? '&' : '?'}body=${encodeURIComponent(msg)}`;
  modal({
    title: q ? '🤔 Not on Lifetown yet' : '💌 Invite a friend',
    body: `${q ? `<p>Nobody has joined with <b>${esc(q)}</b> yet — invite them! Once they sign up, add them again.</p>` : '<p>Send your friends a link to the game.</p>'}
      <div class="invite-btns"><a class="btn pink" href="${mail}" target="_blank">📧 Email invite</a><a class="btn pink" href="${sms}">💬 Text invite</a>
      ${navigator.share ? '<button class="btn" id="shareInv">📤 Share…</button>' : ''}<button class="btn soft" id="copyInv">🔗 Copy link</button></div>`,
    buttons: [{ t: 'Done', cls: 'soft' }],
    onOpen: el => {
      el.querySelector('#shareInv')?.addEventListener('click', () => navigator.share({ title: 'Lifetown', text: msg, url: inviteLink() }).catch(() => { }));
      el.querySelector('#copyInv').onclick = () => navigator.clipboard?.writeText(msg).then(() => toast('🔗 Invite copied!'));
    },
  });
}

function realFriendModal(f) {
  if (!f) return;
  modal({
    title: `📱 ${esc(f.name.split(' ')[0])}`,
    body: `<div class="meet">${avatarSVG(pview(f), { w: 110 })}<div><p><b>${esc(f.name)}</b></p><p class="small">🎂 Age ${f.avatar.age ?? '?'}<br>🏙️ Lives in ${esc(f.avatar.town || '?')}${f.avatar.gen > 1 ? ` (gen ${f.avatar.gen})` : ''}<br>${f.avatar.job ? '💼 ' + esc(f.avatar.job) : '🌱 Living life'}</p></div></div>
      <p class="chat-line">"${pick(['Hiii! Love your outfit!', 'Want to trade trivia tips?', 'Come see my town sometime!', 'Best friends forever 💗'])}"</p>`,
    buttons: [{ t: 'Bye 👋', cls: 'soft' }, { t: '🎁 Send a gift', cls: 'pink', fn: () => { setTimeout(() => sendGift(f), 0); } }],
  });
}

function sendGift(f) {
  if (!f) return;
  const max = Math.max(0, Math.floor(S.money));
  modal({
    title: `🎁 Gift for ${esc(f.name.split(' ')[0])}`,
    body: `<p class="muted">Send some of your money — they'll get it next time they play.</p>
      <div class="gift-amts">${[50, 200, 1000, 5000].map(a => `<button class="chip" data-amt="${a}" ${a > max ? 'disabled' : ''}>${fmt(a)}</button>`).join('')}</div>
      <label class="lbl">Amount<input id="giftAmt" type="number" min="1" max="${max}" value="${Math.min(200, max)}"/></label>
      <label class="lbl">Note (optional)<input id="giftNote" maxlength="80" placeholder="Happy birthday! 🎂"/></label>`,
    buttons: [{ t: 'Cancel', cls: 'soft' }, {
      t: '💌 Send', cls: 'pink', fn: () => {
        const amt = Math.floor(+document.getElementById('giftAmt').value), note = document.getElementById('giftNote').value.trim();
        if (!(amt >= 1)) { toast('Pick an amount!'); return false; }
        if (amt > S.money) { toast('💸 You don\'t have that much!'); return false; }
        S.money -= amt; save(); renderHUD();
        sb.from('gifts').insert({ from_id: USER, to_id: f.user_id, amount: amt, note: note || null }).then(({ error }) => {
          if (error) { S.money += amt; refresh(); return toast('Gift failed: ' + esc(error.message)); }
          S.flags.sentgift = 1; sfx('coin'); confetti(40); toast(`💌 Sent ${fmt(amt)} to ${esc(f.name.split(' ')[0])}!`); log(`💌 Sent ${fmt(amt)} to ${f.name}.`); refresh();
        });
      }
    }],
    onOpen: el => el.querySelectorAll('[data-amt]').forEach(b => b.onclick = () => { el.querySelector('#giftAmt').value = b.dataset.amt; }),
  });
}

async function claimGifts() {
  if (!CLOUD || !USER || !S) return;
  const { data, error } = await sb.from('gifts').select('*').eq('to_id', USER).eq('claimed', false).order('created_at');
  if (error || !data?.length) return;
  data.forEach(gf => {
    const from = PROFILES[gf.from_id]?.name || 'A friend';
    modal({
      title: '💌 You got a gift!', cls: 'giftmodal',
      body: `<p style="font-size:56px;margin:0">🎁</p><p><b>${esc(from)}</b> sent you <b>${fmt(gf.amount)}</b>!</p>${gf.note ? `<p class="chat-line">"${esc(gf.note)}"</p>` : ''}`,
      buttons: [{
        t: 'Open it! ✨', cls: 'pink', fn: () => {
          sb.from('gifts').update({ claimed: true }).eq('id', gf.id).eq('claimed', false).select('id').then(({ data: upd }) => {
            if (!upd?.length) return;
            addMoney(gf.amount); confetti(80); log(`💌 ${from} sent you ${fmt(gf.amount)}.`); refresh();
          });
        }
      }],
    });
  });
}
