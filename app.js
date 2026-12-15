(() => {
  'use strict';
  const E = window.ChessEngine, KPK = window.KPK;
  const SECTIONS = window.SECTIONS, LESSONS = window.LESSONS, MINDMAP = window.MINDMAP;
  const $ = (s) => document.querySelector(s);
  const FILES = 'abcdefgh';
  const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
  const VS = '︎';
  const norm = (s) => s.replace(/[+#!?]/g, '');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const DAY = 86400000;

  /* ---------- 本机存储 ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } if (k === 'mastery-profiles' && window.__cloudDirty) window.__cloudDirty(); },
  };
  /* ---------- 存档：像游戏一样，每个人一个存档，进度互不影响 ---------- */
  const profiles = store.get('mastery-profiles', null) || (() => {
    // 第一次：把以前的进度变成“存档 1”
    const p = [{ id: 'p1', name: '存档 1', learner: store.get('mastery-learner', ''), created: Date.now(), last: Date.now() }];
    const old = store.get('mastery-progress', null); if (old) store.set('mastery-progress:p1', old);
    store.set('mastery-profiles', p); store.set('mastery-profile', 'p1');
    return p;
  })();
  let profId = store.get('mastery-profile', profiles[0] && profiles[0].id);
  if (!profiles.some((p) => p.id === profId)) { profId = profiles[0].id; store.set('mastery-profile', profId); }
  const profile = () => profiles.find((p) => p.id === profId);
  const PKEY = 'mastery-progress:' + profId;
  const prog = Object.assign({ solved: {}, visited: {}, fey: {}, cards: {}, collapsed: {} }, store.get(PKEY, {}));
  const saveProg = () => { prog._rev = Date.now(); store.set(PKEY, prog); const p = profile(); if (p) { p.last = Date.now(); store.set('mastery-profiles', profiles); } };

  /* ---------- 云端存档：在 claude.ai 里登录同一个账号的设备，看到同一份存档和进度 ----------
   * 存在这个 artifact 的数据库里、这个账号自己的私人区域（data/users/<id>/），别人打开链接看不到。
   * 每个存档一份文档（整个进度），再加一份 index（存档列表 + 删掉的存档）。
   * 打开时：每个存档比较“最后修改时间”，新的那份赢；本机改了以后几秒钟上传一次。
   * 公开版（GitHub）和没登录的设备没有数据库：照旧只存在本机。 */
  const cloud = { db: null, uid: null, state: 'local', at: 0, t: 0, busy: false, again: false, pend: null, deleted: [] };
  const isEmptyProg = (d) => !d || (!Object.keys(d.visited || {}).length && !Object.keys(d.srs || {}).length && !Object.keys(d.solved || {}).length);
  const cloudDoc = (id) => cloud.db.doc(`data/users/${cloud.uid}/${id}`);
  /* 两台设备的进度合在一起（不是整份谁新用谁）：读过的课、做过的题、复习卡、每天的记录都保留。
   * 复习卡：同一张卡用最后复习的那一份。清空过（_rsrs / _rall / _rl[课]）就把清空以前的旧数据去掉，免得又冒出来。 */
  const isObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
  function mergeDeep(n, o) { if (!isObj(n) || !isObj(o)) return n === undefined ? o : n; const r = { ...o }; for (const k of Object.keys(n)) r[k] = k in o ? mergeDeep(n[k], o[k]) : n[k]; return r; }
  const byKey = (n, o, pick) => { const r = { ...(o || {}) }; for (const k of Object.keys(n || {})) r[k] = k in r ? pick(n[k], r[k]) : n[k]; return r; };
  const unionBy = (n, o, key, pick) => { const m = new Map(); for (const x of o || []) m.set(key(x), x); for (const x of n || []) { const k = key(x); m.set(k, m.has(k) ? pick(x, m.get(k)) : x); } return [...m.values()]; };
  const maxRec = (a, b) => { const r = { ...b }; for (const k of Object.keys(a)) { const x = a[k], y = b[k]; r[k] = typeof x === 'number' && typeof y === 'number' ? Math.max(x, y) : Array.isArray(x) && Array.isArray(y) ? [...new Set([...y, ...x].map((v) => JSON.stringify(v)))].map((v) => JSON.parse(v)) : x; } return r; };
  function dropReset(X, T) { // 按另一边记下的“清空时间”去掉 X 里更早的数据
    const old = (X._rev || 0) < T.all, oldS = (X._rev || 0) < T.srs;
    if (T.srs) { X.srs = Object.fromEntries(Object.entries(X.srs || {}).filter(([, c]) => (c && c.last || 0) >= T.srs || (!c.last && !oldS))); if (oldS) { X.revlog = {}; X.cards = {}; } }
    if (T.all) {
      X.visited = Object.fromEntries(Object.entries(X.visited || {}).filter(([, t]) => typeof t === 'number' ? t >= T.all : !old));
      X.think = (X.think || []).filter((r) => (r.d || 0) >= T.all); X.reviews = (X.reviews || []).filter((r) => (r.at || r.id || 0) >= T.all);
      if (old) { X.solved = {}; X.fey = {}; X.days = {}; }
    }
    for (const [lid, t] of Object.entries(T.rl)) {
      if (X.visited && typeof X.visited[lid] === 'number' && X.visited[lid] < t) delete X.visited[lid];
      if ((X._rev || 0) < t) { if (X.fey) delete X.fey[lid]; if (X.solved) for (const k of Object.keys(X.solved)) if (k.startsWith(lid + '#')) delete X.solved[k]; }
    }
  }
  function mergeProg(a, b) {
    if (!isObj(a) || isEmptyProg(a)) return b; if (!isObj(b) || isEmptyProg(b)) return a;
    a = JSON.parse(JSON.stringify(a)); b = JSON.parse(JSON.stringify(b));
    const T = { srs: Math.max(a._rsrs || 0, b._rsrs || 0), all: Math.max(a._rall || 0, b._rall || 0), rl: byKey(a._rl, b._rl, Math.max) };
    dropReset(a, T); dropReset(b, T);
    const [N, O] = (a._rev || 0) >= (b._rev || 0) ? [a, b] : [b, a];
    const r = mergeDeep(N, O);
    r.srs = byKey(N.srs, O.srs, (x, y) => ((x && x.last) || 0) > ((y && y.last) || 0) || (((x && x.last) || 0) === ((y && y.last) || 0) && ((x && x.reps) || 0) >= ((y && y.reps) || 0)) ? x : y);
    r.revlog = byKey(N.revlog, O.revlog, maxRec); r.days = byKey(N.days, O.days, maxRec);
    r.visited = byKey(N.visited, O.visited, (x, y) => (typeof x === 'number' && typeof y === 'number' ? Math.min(x, y) : x));
    r.guess = byKey(N.guess, O.guess, (x, y) => Math.max(+x || 0, +y || 0));
    r.think = unionBy(N.think, O.think, (x) => x.d, (x) => x).sort((x, y) => (x.d || 0) - (y.d || 0)).slice(-200);
    r.reviews = unionBy(N.reviews, O.reviews, (x) => String(x.id), (x, y) => ((x.at || 0) >= (y.at || 0) ? x : y));
    if (isObj(N.gameGoals) && isObj(O.gameGoals)) r.gameGoals = N.gameGoals.d === O.gameGoals.d ? { ...N.gameGoals, items: unionBy(N.gameGoals.items, O.gameGoals.items, (x) => JSON.stringify(x), (x) => x) } : (N.gameGoals.d >= O.gameGoals.d ? N.gameGoals : O.gameGoals);
    for (const k of ['pzRating', 'revCfg', 'thinkType', 'thinkBudget', 'cards']) if (k in N) r[k] = N[k];
    r._rsrs = T.srs || undefined; r._rall = T.all || undefined; r._rl = Object.keys(T.rl).length ? T.rl : undefined;
    r._rev = Math.max(a._rev || 0, b._rev || 0);
    return JSON.parse(JSON.stringify(r));
  }
  window.__mergeProg = mergeProg; // 测试用
  const sameProg = (x, y) => JSON.stringify(x) === JSON.stringify(y);
  // 把合并的结果放进正在用的进度里（不刷新页面）
  function adoptProg(m) { for (const k of Object.keys(prog)) if (!(k in m)) delete prog[k]; Object.assign(prog, m); try { localStorage.setItem(PKEY, JSON.stringify(prog)); } catch (e) { /* ignore */ } }
  const metaOf = (x) => ({ id: x.id, name: x.name, learner: x.learner || '', created: x.created || 0, last: x.last || 0, askedWho: !!x.askedWho });
  async function cloudPush() {
    if (!cloud.db) return;
    if (cloud.busy) { cloud.again = true; return; }
    cloud.busy = true;
    try {
      // 先看云端的存档列表：别的设备新建的存档要留着，别的设备删掉的这里也删掉
      const idx = await cloudDoc('index').get();
      if (idx.exists) {
        const D = new Set([...cloud.deleted, ...(idx.data().deleted || [])]); cloud.deleted = [...D];
        for (const r of idx.data().profiles || []) if (!D.has(r.id) && !profiles.some((x) => x.id === r.id)) profiles.push({ ...r });
        for (const x of profiles.slice()) if (D.has(x.id) && x.id !== profId) profiles.splice(profiles.indexOf(x), 1);
        try { localStorage.setItem('mastery-profiles', JSON.stringify(profiles)); } catch (e) { /* ignore */ }
      }
      await cloudDoc('index').set({ profiles: profiles.map(metaOf), deleted: cloud.deleted.slice(-200), rev: Date.now() });
      let cur = store.get(PKEY, {});
      // 先把云端（别的设备）的进度合进来，再上传，谁的都不丢
      const there = await cloudDoc(profId).get();
      if (there.exists) { let o = null; try { o = JSON.parse(there.data().json); } catch (e) { /* ignore */ } if (o) { const m = mergeProg(cur, o); if (!sameProg(m, cur)) { m._rev = Date.now(); adoptProg(m); cur = m; } } }
      await cloudDoc(profId).set({ rev: cur._rev || 0, json: JSON.stringify(cur) });
      cloud.state = 'ok'; cloud.at = Date.now();
    } catch (err) { cloud.state = err && err.code === 'invalid_argument' ? 'toobig' : 'err'; }
    cloud.busy = false; showCloud();
    if (cloud.again) { cloud.again = false; window.__cloudDirty(); }
  }
  window.__cloudDirty = () => { if (!cloud.db) return; clearTimeout(cloud.t); cloud.t = setTimeout(cloudPush, cloud.kind === 'vault' ? 6000 : 4000); };
  // 公开版：关页面、切到别的应用前，把还没传的改动马上传上去
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && cloud.kind === 'vault' && cloud.t) { clearTimeout(cloud.t); cloud.t = 0; cloudPush(); } });
  function showCloud() { const el = document.getElementById('cloudSt'); if (el) el.innerHTML = cloudLine(); }
  function cloudLine() {
    const zh = lang === 'zh';
    if (cloud.state === 'ok' && cloud.kind === 'vault') return zh ? '☁️ 已同步：所有用家长密码解锁过的设备都用这份存档（加密保存）' : '☁️ Synced: every device unlocked with the parent password shares this save (encrypted)';
    if (cloud.state === 'ok') return zh ? '☁️ 已同步：登录同一个 claude.ai 账号的设备都能看到这个存档' : '☁️ Synced: any device signed in to the same claude.ai account sees this save';
    if (cloud.state === 'connecting') return zh ? '☁️ 正在同步…' : '☁️ Syncing…';
    if (cloud.state === 'toobig') return zh ? '⚠️ 存档太大，云端同步失败（本机的进度还在）' : '⚠️ Save too large to sync (progress on this device is kept)';
    if (cloud.state === 'err') return zh ? '⚠️ 暂时同步不了，稍后自动再试（本机的进度还在）' : '⚠️ Can’t sync right now; will retry (progress on this device is kept)';
    return window.claude ? (zh ? '📱 只存在这台设备：在 claude.ai 登录（右上角 Sign in）以后，多台设备就能用同一个存档' : '📱 On this device only: sign in to claude.ai (top right) to share saves across devices') : '';
  }
  // 公开版（GitHub）：用家长密码解锁过的设备，用 Cloudflare 上加密的保险箱同步（见 sync.js）
  async function vaultSyncDb() {
    let k = null; try { k = localStorage.getItem('vault-key'); } catch (e) { /* ignore */ }
    if (!k || !window.__vault || window.__vault.state !== 'open' || !window.VAULT_SYNC || !window.AI_URL || !window.crypto || !crypto.subtle) return null;
    try { return await window.VAULT_SYNC.make(k, window.AI_URL); } catch (e) { return null; }
  }
  async function cloudStart() {
    let db = null, user = null, uid = null;
    if (!window.claude || !window.claude.use) {
      db = await vaultSyncDb(); if (!db) return;
      cloud.kind = 'vault'; uid = 'box';
    } else {
    // 没登录 claude.ai 时，claude.ai 会在页面最下面盖一个 “Sign in to see this artifact's data” 的框：把底部标签栏抬到它上面
    try { [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]); } catch (err) { document.body.classList.add('signedout'); return; }
    try { uid = user && await user.id(); } catch (e) { /* 没登录 */ }
    if (!db || !uid) { document.body.classList.add('signedout'); showCloud(); return; }
    document.body.classList.remove('signedout');
    }
    cloud.db = db; cloud.uid = uid; cloud.state = 'connecting'; showCloud();
    let changed = false;
    const force = new Set(); // 本机这个编号的存档不算数（新设备自动建的空存档）：云端的一定要拿下来
    try {
      const idx = await cloudDoc('index').get();
      const R = idx.exists ? (idx.data().profiles || []) : [], D = new Set(idx.exists ? (idx.data().deleted || []) : []);
      cloud.deleted = [...D];
      const merged = R.filter((r) => !D.has(r.id)).map((r) => ({ ...r }));
      for (const l of profiles.slice()) {
        if (D.has(l.id)) { changed = true; continue; }
        const r = merged.find((x) => x.id === l.id), local = store.get('mastery-progress:' + l.id, {});
        if (r && (r.created || 0) !== (l.created || 0)) {
          // 两台设备各自建了同名编号的存档（比如都叫 p1）：本机这个是空的就不要了，否则换个编号保留
          if (isEmptyProg(local)) { force.add(l.id); changed = true; continue; }
          // 同一个人（同名或同一个学的人）在不同设备上的存档：合成一个，进度合在一起
          if ((l.learner && l.learner === r.learner) || l.name === r.name) { if ((l.last || 0) > (r.last || 0)) Object.assign(r, metaOf(l), { created: r.created }); changed = true; continue; }
          const nid = 'p' + (l.created || Date.now()); store.set('mastery-progress:' + nid, local); try { localStorage.removeItem('mastery-progress:' + l.id); } catch (e) { /* ignore */ }
          if (profId === l.id) store.set('mastery-profile', nid);
          merged.push({ ...l, id: nid }); changed = true; continue;
        }
        if (r) { if ((l.last || 0) > (r.last || 0)) Object.assign(r, metaOf(l)); else if (JSON.stringify(metaOf(r)) !== JSON.stringify(metaOf(l))) changed = true; continue; }
        if (isEmptyProg(local) && merged.length && l.id === 'p1' && /^(存档|Save) 1$/.test(l.name)) { force.add(l.id); changed = true; continue; } // 新设备上自动建的空存档
        merged.push(metaOf(l));
      }
      // 每个存档：云端更新就拿下来
      for (const m of merged) {
        const snap = await cloudDoc(m.id).get(); if (!snap.exists) continue;
        const local = store.get('mastery-progress:' + m.id, null);
        // 本机是空的（新设备刚打开时会自动存一次，时间比云端新，但什么都没有）就用云端的，不要拿空的盖掉
        let there = null; try { there = JSON.parse(snap.data().json); } catch (e) { continue; }
        const next = !local || force.has(m.id) || isEmptyProg(local) ? there : mergeProg(local, there);
        if (!sameProg(next, local)) { if (m.id === profId) { adoptProg(next); changed = true; } else store.set('mastery-progress:' + m.id, next); } // 正在用的存档：内存里的也换掉，免得旧的又被存回去
      }
      if (!merged.length) merged.push(...profiles.map(metaOf));
      if (changed || merged.length !== profiles.length) {
        store.set('mastery-profiles', merged);
        const want = store.get('mastery-profile', profId);
        if (!merged.some((p) => p.id === want)) store.set('mastery-profile', merged.slice().sort((a, b) => (b.last || 0) - (a.last || 0))[0].id);
        // 只自动刷新一次，避免来回刷新
        if (!sessionStorage.getItem('cloudReloaded')) { sessionStorage.setItem('cloudReloaded', '1'); location.reload(); return; }
        profiles.splice(0, profiles.length, ...merged);
      }
      sessionStorage.removeItem('cloudReloaded');
      cloud.state = 'ok'; cloud.at = Date.now(); showCloud();
      await cloudPush();
      // 别的设备改了这个存档：回到这个页面（切回来、解锁）时再拿新的，不打断正在做的事
      // 别的设备有新进度：马上合进来（不打断）；回到这个页面时再刷新显示
      cloudDoc(profId).onSnapshot((snap) => {
        if (!snap.exists || snap.metadata.hasPendingWrites) return; // 不比时间（两台设备的钟可能不准），直接合并，一样就什么都不做
        let o = null; try { o = JSON.parse(snap.data().json); } catch (e) { return; }
        const m = mergeProg(JSON.parse(JSON.stringify(prog)), o);
        if (!sameProg(m, prog)) { adoptProg(m); if (document.visibilityState !== 'visible') cloud.pend = true; }
      }, () => {});
      document.addEventListener('visibilitychange', async () => {
        if (document.visibilityState !== 'visible') return;
        if (cloud.db.poll) await cloud.db.poll(); // 公开版没有实时推送：回到页面时问一下
        if (!cloud.pend) return;
        cloud.pend = null; location.reload();
      });
    } catch (err) { cloud.state = 'err'; showCloud(); }
  }
  // 同时开了两个标签页（或两个窗口）时：另一个页面保存了进度，这里马上同步，避免旧数据把新数据盖掉
  window.addEventListener('storage', (e) => {
    if (e.key === 'mastery-profile' && e.newValue && JSON.parse(e.newValue) !== profId) { location.reload(); return; }
    if (e.key !== PKEY || !e.newValue) return;
    try { const fresh = JSON.parse(e.newValue); for (const k of Object.keys(prog)) if (!(k in fresh)) delete prog[k]; Object.assign(prog, fresh); } catch (err) { /* ignore */ }
  });

  /* ---------- 每天的学习记录（爸爸不在旁边时也知道他学了什么） ---------- */
  prog.days = prog.days || {};
  const dayRec = () => { const d = window.SRS.dayNum(Date.now()); return (prog.days[d] = prog.days[d] || { sec: 0, ls: [], ex: 0, rv: 0, rvok: 0, pz: 0, pzok: 0, th: 0, pg: 0, ex2: [] }); };
  const logDay = (k, n = 1) => { const r = dayRec(); r[k] = (r[k] || 0) + n; };
  // 只算真的在用的时间：页面在前台，而且 2 分钟内点过、滑过或按过键
  // 只算真的在学：真人的点击、按键、滚轮/触摸（页面自己滚动不算），页面在最前面并且有焦点，1 分钟内有操作
  let lastAct = 0;
  for (const ev of ['pointerdown', 'keydown', 'wheel', 'touchstart']) window.addEventListener(ev, (e) => { if (e.isTrusted) lastAct = Date.now(); }, { passive: true, capture: true });
  setInterval(() => { if (!document.hidden && document.hasFocus() && Date.now() - lastAct < 60000) { logDay('sec', 20); saveProg(); } }, 20000);

  /* ---------- 语言 ---------- */
  let lang = store.get('mastery-lang', 'zh');
  const T = (v) => (v == null ? '' : typeof v === 'string' ? v : (v[lang] != null ? v[lang] : v.zh || ''));
  const U = {
    stepOf: { zh: (a, b) => `第 ${a} / ${b} 步`, en: (a, b) => `Move ${a} / ${b}` },
    kb: { zh: ' · 键盘 ← → 也可以', en: ' · arrow keys work too' },
    demo: { zh: (n) => `棋盘演示 · ${n} 步`, en: (n) => `Board demo · ${n} moves` },
    diagram: { zh: '棋盘图示', en: 'Diagram' },
    quiz: { zh: '小测验：在棋盘上走出答案', en: 'Quiz: play the answer on the board' },
    practice: { zh: (c, g) => `实战练习 · 你执${c === 'w' ? '白' : '黑'} · 目标：${g === 'win' ? '获胜' : '守和'}`, en: (c, g) => `Practice · you play ${c === 'w' ? 'White' : 'Black'} · goal: ${g === 'win' ? 'win' : 'draw'}` },
    trainer: { zh: '训练器：点这里开始', en: 'Trainer: click to start' },
    freeSub: { zh: '自由走棋：双方轮流', en: 'Free play: both sides' },
    seeBoard: { zh: '题目局面 · 点这里在棋盘上看', en: 'Position · click to view on the board' },
    tryAgain: { zh: '再想想。', en: 'Think again.' },
    hint: { zh: '💡 提示', en: '💡 Hint' }, reset: { zh: '↺ 重来', en: '↺ Reset' }, undo: { zh: '↶ 悔棋', en: '↶ Undo' },
    blind: { zh: '🙈 盲棋', en: '🙈 Blind' }, peek: { zh: '👁 看棋子', en: '👁 Show' },
    yourTurn: { zh: '轮到你走', en: 'Your move' }, thinking: { zh: '电脑思考中…', en: 'Computer thinking…' },
    goalWin: { zh: '目标：把兵升变成后（获胜）', en: 'Goal: promote the pawn (win)' }, goalDraw: { zh: '目标：守住和棋', en: 'Goal: hold the draw' },
    staticNote: { zh: '看着这个局面回答问题。', en: 'Use this position to answer the question.' },
    freeNote: { zh: '点一个棋子看它能去哪里，双方轮流走。', en: 'Click a piece to see its moves; sides alternate.' },
    wrong: { zh: (s) => `${s} 不对，再试一次。`, en: (s) => `${s} is not it. Try again.` },
    wrongKpkW: { zh: '这一步之后已经赢不了了。', en: 'After this move the win is gone.' },
    wrongKpkD: { zh: '这一步之后就守不住了。', en: 'After this move the draw is lost.' },
    solvedBefore: { zh: '已经做对了，可以再试一次。', en: 'Already solved. Try again if you like.' },
    hintShown: { zh: '💡 黄色框标出了一步好棋。先想想它为什么好，再走。', en: '💡 The yellow frame marks a good move. Think about why before playing it.' },
    feyTitle: { zh: '🧠 费曼时间：讲出来，才算学会', en: '🧠 Feynman time: if you can explain it, you know it' },
    fey1: { zh: '第 1 步：不看上面的内容，用自己的话回答（写下来，或者说出来）', en: 'Step 1: without looking above, answer in your own words (write or say it)' },
    feyPh: { zh: '用自己的话写……（像讲给一个不会下棋的人听）', en: 'Write it in your own words… (as if to someone who doesn’t play chess)' },
    fey2: { zh: '第 2 步：对照要点，你讲到了吗？', en: 'Step 2: check yourself: did you cover these points?' },
    fey3: { zh: '第 3 步：讲给爸爸（或任何不会下棋的人）听', en: 'Step 3: explain it to Dad (or anyone who doesn’t play)' },
    feyOk: { zh: '👍 听的人听懂了', en: '👍 The listener understood' },
    feyNo: { zh: '🤔 没听懂', en: '🤔 They didn’t get it' },
    feyNoTip: { zh: '没关系，这正是费曼法的关键：回到上面，找出讲不清楚的地方，<b>用更简单的话和生活里的比喻</b>再讲一遍。', en: 'That’s fine; it’s the heart of the Feynman method. Go back, find the part you couldn’t explain, and retell it with <b>simpler words and an everyday analogy</b>.' },
    feyDone: { zh: (d) => `✅ 已经能讲出来了（${d}）`, en: (d) => `✅ Can explain it (${d})` },
    feyNeed: { zh: '先把第 2 步的要点都勾上。', en: 'Tick all the Step 2 points first.' },
    cardsAdded: { zh: (n) => `这一课的 ${n} 张“为什么”复习卡已加入复习。`, en: (n) => `${n} "why" review cards from this lesson are now in Review.` },
    todo: { zh: '等待原书页面照片', en: 'Waiting for book page photos' },
    noEn: { zh: '', en: '（This lesson is in Chinese only for now.）' },
    // 思维导图
    mapTitle: { zh: '学习思维导图', en: 'Learning mind map' },
    mapIntro: { zh: '从中心往外学。每一课后面是它的“为什么”：学完要能把这些讲出来。点分支可以折叠，点课名进入课程。<b>⭐ = 必须掌握</b>。颜色表示进度：', en: 'Learn from the center outward. After each lesson come its "whys": you should be able to explain them. Click a branch to fold it, a lesson to open it. <b>⭐ = must master</b>. Colors show progress:' },
    lg0: { zh: '还没学', en: 'Not started' }, lg1: { zh: '学过', en: 'Studied' }, lg2: { zh: '能讲出来', en: 'Can explain' },
    mapNext: { zh: '下一步建议：', en: 'Suggested next:' },
    mapDue: { zh: (n) => `🔁 今天有 ${n} 张卡要复习`, en: (n) => `🔁 ${n} cards due today` },
    mapStats: { zh: (a, b, c) => `已学 ${a} 课 · 能讲出来 ${b} 课 · 共 ${c} 课`, en: (a, b, c) => `${a} studied · ${b} can explain · ${c} total` },
    forDad: { zh: '爸爸', en: 'Dad' },
    // 复习
    revTitle: { zh: '复习：为什么？', en: 'Review: why?' },
    revIntro: { zh: '每张卡是一个“为什么”。<b>先大声说出答案</b>（像讲给爸爸听），再翻开对照。说得出来的卡会隔得越来越久才再出现，说不出来的明天还会出现。', en: 'Each card is a "why". <b>Say the answer out loud first</b> (as if explaining to Dad), then flip it. Cards you know come back less and less often; cards you miss come back tomorrow.' },
    revShow: { zh: '翻开答案', en: 'Show answer' },
    revAgain: { zh: '说不出来', en: 'Couldn’t say it' }, revHard: { zh: '说得磕磕绊绊', en: 'Shaky' }, revGood: { zh: '讲得清楚', en: 'Explained it clearly' },
    revNone: { zh: '今天没有要复习的卡了 🎉 去学一课新的，或者', en: 'Nothing due today 🎉 Learn a new lesson, or' },
    revAll: { zh: '把学过的卡全部过一遍', en: 'run through every studied card' },
    revLeft: { zh: (n) => `还剩 ${n} 张`, en: (n) => `${n} left` },
    revFrom: { zh: '来自：', en: 'From: ' },
    revEmpty: { zh: '还没有复习卡。先去思维导图里学一课吧。', en: 'No cards yet. Learn a lesson from the mind map first.' },
    // 训练器
    trColorQ: { zh: '这个格子是什么颜色？', en: 'What color is this square?' },
    light: { zh: '⬜ 浅色', en: '⬜ Light' }, dark: { zh: '⬛ 深色', en: '⬛ Dark' },
    trScore: { zh: (r, n, s) => `答对 ${r} / ${n} · 连对 ${s}`, en: (r, n, s) => `${r} / ${n} correct · streak ${s}` },
    trAvg: { zh: (t) => `平均 ${t} 秒`, en: (t) => `avg ${t}s` },
    trRight: { zh: '✅ 对', en: '✅ Correct' },
    trWrong: { zh: (x) => `❌ 不对，答案是 ${x}`, en: (x) => `❌ No, it’s ${x}` },
    trSquareQ: { zh: '点出这个格子：', en: 'Click this square:' },
    trFlip: { zh: '⇅ 换成黑方视角', en: '⇅ Switch to Black’s view' },
    trKnightQ: { zh: (a, b) => `马从 <b>${a}</b> 跳到 <b>${b}</b>，最少几步？`, en: (a, b) => `Fewest knight moves from <b>${a}</b> to <b>${b}</b>?` },
    trKnightA: { zh: (n, p) => `最少 ${n} 步，例如：${p}`, en: (n, p) => `${n} moves, e.g. ${p}` },
    next: { zh: '下一题 →', en: 'Next →' },
    trReplayIntro: { zh: '读下面的棋谱，在脑子里从开局摆起。准备好了就回答问题。', en: 'Read the moves and play them in your head from the start position. Answer when ready.' },
    trReplayQ: { zh: (s) => `现在 <b>${s}</b> 格上是什么？`, en: (s) => `What is on <b>${s}</b> now?` },
    empty: { zh: '空格', en: 'Empty' },
    lvl: { zh: ['短（6 步内）', '中（10 步内）', '长'], en: ['Short (≤6)', 'Medium (≤10)', 'Long'] },
    pc: { zh: { K: '白王', Q: '白后', R: '白车', B: '白象', N: '白马', P: '白兵', k: '黑王', q: '黑后', r: '黑车', b: '黑象', n: '黑马', p: '黑兵' }, en: { K: 'White king', Q: 'White queen', R: 'White rook', B: 'White bishop', N: 'White knight', P: 'White pawn', k: 'Black king', q: 'Black queen', r: 'Black rook', b: 'Black bishop', n: 'Black knight', p: 'Black pawn' } },
    // 练习结局
    over: {
      mate: { zh: '将杀！你赢了。', en: 'Checkmate! You win.' }, mated: { zh: '被将杀了。', en: 'Checkmated.' },
      stDraw: { zh: '逼和！你成功守住了和棋。', en: 'Stalemate! You held the draw.' }, stBad: { zh: '逼和了，只得到和棋。别把对方的王堵死却没有将军。', en: 'Stalemate: only a draw. Don’t box the king in without giving check.' },
      promo: { zh: '兵升变成后了，你赢了！', en: 'The pawn promoted. You win!' }, oppPromo: { zh: '对方的兵升变了，这盘守不住了。点“悔棋”回到失误前再试。', en: 'Their pawn promoted; the draw is gone. Use Undo to go back before the mistake.' },
      capDraw: { zh: '兵被吃掉了，和棋，你守住了！', en: 'The pawn is gone: draw. You held!' }, capBad: { zh: '兵被吃掉了，只剩两个王，和棋。', en: 'The pawn was captured: just two kings, a draw.' }, draw: { zh: '和棋。', en: 'Draw.' },
      blunderW: { zh: (s) => `⚠️ ${s} 是失误：赢棋变成了和棋。点“悔棋”再想想（王先走，兵后走；抢对王）。`, en: (s) => `⚠️ ${s} is a mistake: the win became a draw. Undo and think again (king first, pawn later; take the opposition).` },
      blunderD: { zh: (s) => `⚠️ ${s} 是失误：这一步之后守不住了。点“悔棋”（抢对王；被兵将军站兵正前方；直退）。`, en: (s) => `⚠️ ${s} is a mistake: the draw is lost. Undo (take the opposition; stand in front of the pawn when checked; retreat straight back).` },
    },
  };
  const t = (k, ...a) => { const v = U[k][lang]; return typeof v === 'function' ? v(...a) : v; };

  /* ---------- 核心思路表：把“目标/原理/好处/代价”插到课程最前面 ---------- */
  if (window.LESSON_TABLES) {
    const rowsOf = (x, lg) => {
      const H = lg === 'zh' ? ['目标', '原理（为什么）', '好处', '坏处 / 代价'] : ['Goal', 'Principle (why)', 'Benefit', 'Drawback / cost'];
      return `<table class="tbl why4">${[x.goal, x.why, x.benefit, x.cost].map((v, k) => `<tr><th>${H[k]}</th><td>${v ? (v[lg] || v.zh) : ''}</td></tr>`).join('')}</table>`;
    };
    for (const [lid, ideas] of Object.entries(window.LESSON_TABLES)) {
      const L = LESSONS[lid]; if (!L || L._shift) continue;
      const add = [{ t: 'h', text: { zh: '核心思路：目标 · 原理 · 好处 · 代价', en: 'Core ideas: goal · principle · benefit · cost' } }];
      for (const x of ideas) {
        if (x.title) add.push({ t: 'h', text: x.title });
        add.push({ t: 'p', html: { zh: rowsOf(x, 'zh'), en: rowsOf(x, 'en') } });
      }
      L.blocks = add.concat(L.blocks); L._shift = add.length;
      // 已做对的题目编号随之后移（只迁移一次）
      prog.shifted = prog.shifted || {};
      if (prog.shifted[lid] !== add.length) {
        const old = prog.shifted[lid] || 0, d = add.length - old, moved = {};
        for (const k of Object.keys(prog.solved)) { const m = k.match(/^(.+)#(\d+)$/); if (m && m[1] === lid) { moved[`${lid}#${+m[2] + d}`] = prog.solved[k]; delete prog.solved[k]; } }
        Object.assign(prog.solved, moved); prog.shifted[lid] = add.length; saveProg();
      }
    }
  }

  /* ---------- 错题本：把分析出的局面变成测验 ---------- */
  for (const [NBDATA, NBID] of [[window.EVAN_NOTEBOOK, 'ev-notebook'], [window.ELVIN_NOTEBOOK, 'el-notebook'], [window.EVAN_OTB_NOTEBOOK, 'ev-otb-notebook']]) {
    if (!NBDATA || !LESSONS[NBID]) continue;
    const TYPE = {
      'left-piece-hanging': { zh: '有一个子原来就被攻击，却没处理（漏看了对方的威胁）', en: 'a piece was already attacked and was left hanging (missed threat)', hz: '先看看：对方上一步在攻击你的哪个子？', he: 'First: which of your pieces did their last move attack?' },
      'hung-moved-piece': { zh: '把子走到了会被吃掉的格子', en: 'moved a piece to a square where it could be taken', hz: '走之前数一数：目标格被对方几个子攻击？', he: 'Before moving, count: how many enemy pieces attack the target square?' },
      'allowed-mate': { zh: '让对方有了将杀', en: 'allowed a mating attack', hz: '先做“王的 10 秒检查”：对方有哪些将军？', he: 'Run the 10-second king check: what checks does the opponent have?' },
      'missed-win': { zh: '本来大优，却走了一步让优势消失', en: 'was winning, but a move threw the advantage away', hz: '你本来是赢的局面。先找将军、吃子、威胁，有没有直接取胜的走法？', he: 'You were winning. Look for checks, captures, threats: is there a direct win?' },
      'positional/tactical': { zh: '一步战术或局面上的失误', en: 'a tactical or positional mistake', hz: '想想对方上一步的意图，再找将军、吃子、威胁。', he: 'Think about their last move’s idea, then checks, captures, threats.' },
    };
    const NB = LESSONS[NBID];
    // 按错误类型分组：每组前面加一个小标题，说明这一类错误和该练什么
    const GROUPS = [
      { key: (q) => q.type === 'left-piece-hanging', zh: '漏看对方的威胁', en: 'Missed the opponent’s threat', tz: '对方上一步攻击了你的一个子，你没处理。练：每步三问的第一问“他想干什么？”', te: 'His last move attacked one of your pieces and you didn’t deal with it. Train question one: “what does he want?”' },
      { key: (q) => q.type === 'hung-moved-piece', zh: '把子走到会被吃的格子', en: 'Moved a piece where it could be taken', tz: '走之前数一数：目标格被几个子攻击、几个子保护？', te: 'Before moving, count attackers and defenders of the target square.' },
      { key: (q) => q.type === 'allowed-mate', zh: '没看到对方的将杀', en: 'Missed a mating attack', tz: '每一步做“王的 10 秒检查”：对方有哪些将军？', te: 'Run the 10-second king check every move: what checks does he have?' },
      { key: (q) => q.type === 'missed-win', zh: '赢棋没赢下来', en: 'Let a winning position slip', tz: '大优时先看对方的反击，再找最简单的赢法。', te: 'When winning, look at his counterplay first, then the simplest win.' },
      { key: (q) => q.phase === 'endgame', zh: '残局技术', en: 'Endgame technique', tz: '残局三问：谁的王更积极？谁有通路兵？有没有楚茨文克？', te: 'Three endgame questions: whose king is more active? Who has a passer? Any zugzwang?' },
      { key: (q) => q.phase === 'opening', zh: '开局', en: 'Opening', tz: '先想开局的目标：中心、出子、王的安全。', te: 'Think of the opening goals: center, development, king safety.' },
      { key: () => true, zh: '中局的计算和判断', en: 'Middlegame calculation and judgement', tz: '先说出结构和双方的计划，再找将军、吃子、威胁。', te: 'Name the structure and both plans first, then checks, captures, threats.' },
    ];
    const grouped = GROUPS.map(() => []);
    NBDATA.forEach((q) => grouped[GROUPS.findIndex((g) => g.key(q))].push(q));
    let gi = 0;
    const ordered = [];
    grouped.forEach((list, i) => {
      if (!list.length) return;
      const G = GROUPS[i]; gi++;
      NB.blocks.push({ t: 'h', text: { zh: `${'①②③④⑤⑥⑦'[gi - 1]} ${G.zh}（${list.length} 题）`, en: `${gi}. ${G.en} (${list.length})` } }, { t: 'tip', html: { zh: G.tz, en: G.te } });
      list.forEach((q) => { ordered.push(q); pushQ(q, ordered.length - 1); });
    });
    function pushQ(q, k) {
      const ty = TYPE[q.type] || TYPE['positional/tactical'];
      const side = q.fen.split(' ')[1] === 'w';
      const meta = `${q.date || ''} · ${q.tc} · ${q.opening || ''}`;
      NB.blocks.push({
        t: 'quiz',
        title: { zh: `第 ${k + 1} 题 · ${q.date || ''} · 第 ${q.moveNo} 步`, en: `Puzzle ${k + 1} · ${q.date || ''} · move ${q.moveNo}` },
        fen: q.fen, answers: q.answers,
        prompt: { zh: `${meta}<br>你执${side ? '白' : '黑'}。当时你走了 <b>${q.played}</b>，这是一步失误：${ty.zh}${q.lowTime ? '（当时时间已经很紧）' : ''}。找一步更好的棋。${q.url ? ` <a href="${q.url}" target="_blank" rel="noopener">看原局</a>` : ''}`, en: `${meta}<br>You were ${side ? 'White' : 'Black'}. You played <b>${q.played}</b>, a mistake: ${ty.en}${q.lowTime ? ' (you were short on time)' : ''}. Find a better move.${q.url ? ` <a href="${q.url}" target="_blank" rel="noopener">Original game</a>` : ''}` },
        ok: { zh: `Stockfish 认可的好棋：${q.answers.join('、')}。用一句话写下：当时漏看了什么？`, en: `Engine-approved moves: ${q.answers.join(', ')}. In one sentence: what did you overlook back then?` },
        hint: { zh: ty.hz, en: ty.he },
      });
    }
  }

  // “今天”放在最前面（打开就看到），“资料库”放在最后：其他标签平时收起来
  if (!SECTIONS.some((x) => x.id === 'today')) SECTIONS.unshift({ id: 'today', name: { zh: '今天', en: 'Today' }, special: 'today' });
  if (!SECTIONS.some((x) => x.id === 'library')) SECTIONS.push({ id: 'library', name: { zh: '资料库', en: 'Library' }, special: 'library' });

  /* ---------- 课程索引 ---------- */
  const lessonSection = {}, lessonCrumb = {}, order = [], inSection = {};
  for (const S of SECTIONS) for (const c of S.chapters || []) for (const tp of c.topics) for (const l of tp.lessons) {
    if (!LESSONS[l]) continue;
    (inSection[l] = inSection[l] || {})[S.id] = c;
    // 一课出现在多个标签时，以“最后一次出现”的标签作为它的主标签（战略、残局等原始位置）
    lessonSection[l] = S.id; lessonCrumb[l] = [S, c];
    if (!order.includes(l)) order.push(l);
  }
  const nodeName = (lid) => T(LESSONS[lid].node || LESSONS[lid].title);

  const isTask = (b) => b.t === 'quiz' || b.t === 'practice' || b.t === 'choice';
  function lessonState(lid) {
    const L = LESSONS[lid];
    const f = prog.fey[lid];
    if (f && f.heard) return 'mastered';
    if (f && f.pending) return 'self';
    const tasks = L.blocks.map((b, i) => [b, i]).filter(([b]) => isTask(b));
    if (tasks.length && tasks.every(([, i]) => prog.solved[`${lid}#${i}`])) return 'done';
    return prog.visited[lid] ? 'seen' : '';
  }

  const st = { section: 'map', lesson: null, active: -1, P: null, blind: false };

  /* ---------- 路由 ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    // 从“今天”进来以后，点课里的链接（下一课、相关谜题、别的课）还留在“今天”模式，直到自己点顶上的标签
    const keep = !!(st.focus || st.fromToday);
    if (!h || h === 'today') return showSpecial('today');
    for (const sp of ['library', 'saves', 'log', 'board', 'masters', 'map', 'review', 'pregame', 'think', 'postgame']) if (h === sp) return showSpecial(sp, keep);
    if (LESSONS[h] && !st.lesson && st.section === 'pregame') { st.focus = { lid: h, kind: 'lesson', back: 'pregame', keepToday: keep }; return go(h, false); }
    if (LESSONS[h]) { if (keep && (!st.focus || st.focus.lid !== h)) st.focus = { lid: h, kind: 'lesson' }; return go(h, false); }
    const m = h.match(/^(.+)@(\d+)$/); if (m && LESSONS[m[1]]) { if (keep) st.focus = { lid: m[1], kind: 'lesson' }; return goPk(m[1], +m[2], false); }
    return showSpecial('today');
  }

  // 自己记一个页码：知道“返回/前进”还有没有页可去（左右滑动翻页要用）
  const hn = { cur: 0, top: 0 };
  try { const s0 = history.state && history.state.hn; if (typeof s0 === 'number') hn.cur = hn.top = s0; else history.replaceState({ hn: 0 }, ''); } catch (e) {}
  // 换页动画：往前走从右边滑进来，返回从左边滑进来（同一课里换一步不算换页）
  const pgOf = (h) => decodeURIComponent(h.replace(/^[^#]*#?/, '')).split('@')[0];
  let lastPg = pgOf(location.hash);
  function pageAnim(dir, newPg) {
    if (newPg === lastPg) return; lastPg = newPg;
    const m = document.querySelector('main.layout'); if (!m) return;
    m.style.transform = ''; m.style.opacity = '';
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    m.classList.remove('pg-r', 'pg-l'); void m.offsetWidth; m.classList.add(dir < 0 ? 'pg-l' : 'pg-r');
  }
  const updBack = () => document.body.classList.toggle('canback', hn.cur > 0 || (st.section && st.section !== 'today') || !!st.lesson);
  function pushNav(url) { hn.top = ++hn.cur; history.pushState({ hn: hn.cur }, '', url); pageAnim(1, pgOf(url.includes('#') ? url : '')); updBack(); }
  function goBack() { if (hn.cur > 0) history.back(); else if (st.section !== 'today' || st.lesson) showSpecial('today'); }
  window.__hn = hn;
  window.addEventListener('hashchange', () => {
    const s1 = history.state && history.state.hn, was = hn.cur;
    if (typeof s1 === 'number') hn.cur = s1;
    else { hn.top = ++hn.cur; try { history.replaceState({ hn: hn.cur }, ''); } catch (e) {} }
    pageAnim(hn.cur < was ? -1 : 1, pgOf(location.hash));
    route(); updBack();
  });
  function setHash(h) { if (decodeURIComponent(location.hash.slice(1)) !== h) pushNav('#' + h); }

  function showSpecial(id, fromToday) {
    st.focus = null; document.body.classList.remove('focus');
    st.fromToday = !!fromToday && id !== 'today';
    st.section = id; st.lesson = null; st.P = null; st.active = -1;
    document.body.classList.add('wide');
    if (id === 'today') { if (location.hash) pushNav(location.pathname + location.search); }
    else setHash(id);
    document.body.classList.remove('nav-open');
    renderTabs(); renderNav();
    hidePanel();
    if (id === 'today') renderToday(); else if (id === 'library') renderLibrary(); else if (id === 'saves') renderSaves(); else if (id === 'log') renderDad(); else if (id === 'board') renderBoardPage(); else if (id === 'masters') renderMasters(); else if (id === 'map') renderMap(); else if (id === 'pregame') renderPregame(); else if (id === 'think') renderThink(); else if (id === 'postgame') renderPostgame(); else renderReview();
    if (st.fromToday) todayBar();
    // 返回（手势或按钮）到今天、复习、资料库这些页：停在刚才滑到的地方
    window.scrollTo({ top: (st.specY || {})[id] || 0 });
  }

  function go(lid, push = true) {
    if (!LESSONS[lid]) return showSpecial('today');
    document.body.classList.remove('wide', 'nav-open');
    // 专心做题模式：从“今天”进来做 10 道题，只显示这一组，隐藏旁边的目录
    if (st.focus && st.focus.lid !== lid) st.focus = { lid, kind: 'lesson', back: st.focus.back, keepToday: st.focus.keepToday };
    if (!st.focus && st.fromToday) st.focus = { lid, kind: 'lesson' };
    st.fromToday = false;
    document.body.classList.toggle('focus', !!st.focus);
    st.lesson = lid; st.section = (inSection[lid] && inSection[lid][st.section]) ? st.section : (lessonSection[lid] || st.section);
    prog.visited[lid] = prog.visited[lid] || Date.now();
    { const r = dayRec(); if (!r.ls.includes(lid)) r.ls.push(lid); }
    saveProg();
    if (push) setHash(lid);
    renderTabs(); renderNav(); renderLesson();
    const first = LESSONS[lid].blocks.findIndex((b) => ['board', 'quiz', 'practice', 'trainer'].includes(b.t) || (b.t === 'choice' && b.fen));
    const at = (prog.pos || {})[lid];
    activate(at && LESSONS[lid].blocks[at.i] ? at.i : first, false);
    if (st.focus) focusBar();
    window.scrollTo({ top: at ? at.y : 0 });
    if (at && at.y > 200) resumeNote();
  }
  // 记住每一课看到哪里：当前那一块 + 滑到的位置（存在存档里，关掉再开也在）
  prog.pos = prog.pos || {};
  let posT = 0;
  window.addEventListener('scroll', () => { if (!st.lesson && st.section) (st.specY = st.specY || {})[st.section] = Math.round(window.scrollY); if (st.lesson) { clearTimeout(posT); posT = setTimeout(() => { prog.pos[st.lesson] = { i: st.active, y: Math.round(window.scrollY) }; saveProg(); }, 400); } }, { passive: true });
  function resumeNote() {
    const n = document.createElement('div'); n.className = 'resume';
    n.innerHTML = `${ZL('↩ 接着上次看到的地方', '↩ Picking up where you left off')} <button data-resumetop="1">${ZL('从头看', 'From the top')}</button>`;
    document.body.appendChild(n); setTimeout(() => n.remove(), 5000);
  }
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-resumetop]')) { window.scrollTo({ top: 0 }); e.target.closest('.resume').remove(); } });
  // 从“今天”打开的页面：顶上加一条“回到今天”，标签停在“今天”
  // 顶栏的高度（手机上会换行，高度不一样），让“回到今天”那一条贴在顶栏下面
  const setTopH = () => { const t = document.querySelector('.top'); if (t) document.documentElement.style.setProperty('--topH', t.offsetHeight + 'px'); };
  window.addEventListener('resize', setTopH); setTimeout(setTopH, 0);
  function todayBar(text, back) {
    let bar = document.getElementById('focusBar');
    if (!bar) { bar = document.createElement('div'); bar.id = 'focusBar'; bar.className = 'focusbar'; $('#lesson').prepend(bar); }
    const T0 = { review: ZL('🔁 今天的复习', '🔁 Today’s review'), think: ZL('⏱ 出声思考', '⏱ Think-aloud'), pregame: ZL('📣 赛前口诀', '📣 Pre-game'), postgame: ZL('✍ 赛后复盘', '✍ Post-game review'), board: ZL('♟ 棋盘', '♟ Board'), library: ZL('📚 资料库', '📚 Library'), masters: ZL('🏆 大师开局库', '🏆 Master openings'), map: ZL('🗺️ 思维导图', '🗺️ Mind map'), log: ZL('📊 学习记录', '📊 Study log'), saves: ZL('💾 存档', '💾 Saves') };
    const bk = back || 'today';
    bar.innerHTML = `<span>${text || T0[st.section] || ''}</span><button data-gosp="${bk}" ${bk !== 'today' ? 'data-keep="1"' : ''}>← ${bk === 'pregame' ? ZL('回到赛前准备', 'Back to pre-game') : ZL('回到今天', 'Back to Today')}</button>`;
  }
  function focusBar() {
    if (st.focus.kind === 'lesson') { const nx = nextLesson(); if (st.focus.back) { todayBar(`📖 ${esc(T(LESSONS[st.lesson].node || LESSONS[st.lesson].title))}`, st.focus.back); return; } todayBar(nx && nx.lid === st.lesson ? ZL(`📖 今天的新课 · 学完以后在最下面写下讲解（✍）`, `📖 Today’s lesson · when done, write your explanation at the bottom (✍)`) : `📖 ${esc(T(LESSONS[st.lesson].node || LESSONS[st.lesson].title))}`); return; }
    const done = (dayRec().pz || 0) - st.focus.start, goal = st.focus.goal || 10;
    let bar = document.getElementById('focusBar');
    if (!bar) { bar = document.createElement('div'); bar.id = 'focusBar'; bar.className = 'focusbar'; $('#lesson').prepend(bar); }
    // 只留谜题：把这一课的其他内容藏起来
    LESSONS[st.lesson].blocks.forEach((b, i) => { const el = document.getElementById('b' + i); if (el) el.style.display = b.t === 'trainer' ? '' : 'none'; });
    for (const sel of ['#fey', '.lesson .crumb', '.lesson .one', '.lesson .video', '.lesson h3', '.lesson .pager', '.lesson .reset-row']) document.querySelectorAll(sel).forEach((el) => { el.style.display = 'none'; });
    bar.innerHTML = `<span>🧩 ${st.focus.label ? `${st.focus.label}：<b>${Math.min(done, goal)} / ${goal}</b>` : ZL(`今天的谜题：<b>${Math.min(done, goal)} / ${goal}</b>`, `Today’s puzzles: <b>${Math.min(done, goal)} / ${goal}</b>`)}${done >= goal ? ' 🎉 ' + ZL('完成了！', 'Done!') : ' · ' + ZL('在右边（手机在下面）的棋盘上做题', 'solve on the board at the right (below on phones)')}</span><button data-gosp="${st.focus.back || 'today'}" ${st.focus.back ? 'data-keep="1"' : ''} class="${done >= goal ? 'pri' : ''}">← ${st.focus.back === 'pregame' ? ZL('回到赛前准备', 'Back to pre-game') : ZL('回到今天', 'Back to Today')}</button>`;
  }

  // 跳到一课里的某一条原则（棋理大全）
  function goPk(lid, k, push = true) {
    go(lid, false);
    if (push) setHash(`${lid}@${k}`);
    const i = LESSONS[lid].blocks.findIndex((b) => b.pk === k);
    const blk = document.getElementById('b' + i);
    if (blk) setTimeout(() => { blk.scrollIntoView({ behavior: 'smooth', block: 'start' }); blk.classList.add('flash'); setTimeout(() => blk.classList.remove('flash'), 2600); }, 60);
  }

  /* ---------- 顶栏 ---------- */
  function renderTabs() {
    const cur = st.focus || st.fromToday ? 'today' : st.lesson ? (lessonSection[st.lesson] && st.section) : st.section;
    const primary = ['today', 'review', ...(learner() ? [learner()] : LEARNERS.map(([id]) => id)), ...SECTIONS.filter((S) => S.tab).map((S) => S.id), 'library'];
    $('#tabs').innerHTML = SECTIONS.filter((S) => primary.includes(S.id) || S.id === cur).map((S) => {
      let badge = '';
      if (S.id === 'review') { const n = todayCount(); if (n) badge = `<span class="badge">${n}</span>`; }
      const icon = { today: '☀️', review: '🔁', library: '📚', map: '🗺️', pregame: '⏰' }[S.id] || (S.learner ? '👦' : '♞');
      return `<button data-sec="${S.id}" class="${S.id === cur ? 'on' : ''}"><span class="ti">${icon}</span><span class="tl">${T(S.name)}</span>${badge}</button>`;
    }).join('');
    // 窄屏标签放不下时，把当前标签滑到看得见的地方（只滑标签这一行，不动页面）
    const tb = $('#tabs'), on = tb.querySelector('.on');
    if (on && tb.scrollWidth > tb.clientWidth) { const l = on.offsetLeft - tb.offsetLeft, r = l + on.offsetWidth; if (l < tb.scrollLeft) tb.scrollLeft = l - 8; else if (r > tb.scrollLeft + tb.clientWidth) tb.scrollLeft = r - tb.clientWidth + 8; }
    $('#langBtn').textContent = lang === 'zh' ? 'EN' : '中文';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }
  $('#tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-sec]'); if (!b) return;
    const S = SECTIONS.find((x) => x.id === b.dataset.sec);
    st.focus = null; st.fromToday = false;
    if (S.special) return showSpecial(S.id);
    const first = S.chapters.flatMap((c) => c.topics.flatMap((tp) => tp.lessons)).find((l) => LESSONS[l]);
    st.section = S.id;
    if (first) go(first);
  });
  $('#langBtn').addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh'; store.set('mastery-lang', lang);
    if (st.lesson) { const a = st.active; renderTabs(); renderNav(); renderLesson(); activate(a, false); }
    else showSpecial(st.section);
  });
  // 字号：在 claude.ai 里双指缩放只能放大外面的页面，这里直接把字放大并重新排版，往下滑就能看到全部
  // 字号：A+ 一步一步放大，A− 一步一步缩小（最小 70%，可以一屏看到更多）
  const ZOOMS = [0.7, 0.85, 1, 1.15, 1.3, 1.5];
  const applyZoom = (z) => {
    document.documentElement.style.setProperty('--zoom', z);
    const up = $('#zoomBtn'), down = $('#zoomOut');
    // 按钮上只写 A− / A+（顶栏不挤）；当前大小写在提示里
    if (up) { up.title = `${lang === 'zh' ? '放大' : 'Larger'} (${Math.round(z * 100)}%)`; up.disabled = z === ZOOMS[ZOOMS.length - 1]; }
    if (down) { down.title = `${lang === 'zh' ? '缩小' : 'Smaller'} (${Math.round(z * 100)}%)`; down.disabled = z === ZOOMS[0]; }
  };
  let zoom = store.get('mastery-zoom', 1); if (!ZOOMS.includes(zoom)) zoom = 1; applyZoom(zoom);
  // 缩小（A−）以后重新载入一次页面（停在同一页），避免 iPad Safari 缩小后不重新画页面；放大直接生效
  const stepZoom = (d) => { const k = Math.max(0, Math.min(ZOOMS.length - 1, ZOOMS.indexOf(zoom) + d)); if (ZOOMS[k] === zoom) return; zoom = ZOOMS[k]; store.set('mastery-zoom', zoom); applyZoom(zoom); if (d < 0 || zoom < 1) setTimeout(() => location.reload(), 30); else if (typeof setTopH === 'function') setTimeout(setTopH, 0); };
  if ($('#zoomBtn')) $('#zoomBtn').addEventListener('click', () => stepZoom(1));
  if ($('#zoomOut')) $('#zoomOut').addEventListener('click', () => stepZoom(-1));
  // 双指放大/缩小：不让 Safari 把整个页面（连底部标签栏）一起放大，改成只放大内容的字号并重新排版
  {
    let pz = null;
    const badge = document.createElement('div'); badge.className = 'zoombadge'; document.body.appendChild(badge);
    const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const setZ = (z) => {
      if (z === zoom) return;
      const de = document.documentElement, r = scrollY / Math.max(1, de.scrollHeight);
      zoom = z; applyZoom(z); scrollTo(0, r * de.scrollHeight);
    };
    document.addEventListener('touchstart', (e) => { if (e.touches.length === 2) pz = { d: dist(e.touches) || 1, z0: zoom }; }, { passive: true });
    document.addEventListener('touchmove', (e) => {
      if (!pz || e.touches.length !== 2) return;
      e.preventDefault();
      const want = pz.z0 * dist(e.touches) / pz.d;
      let best = ZOOMS[0]; for (const z of ZOOMS) if (Math.abs(z - want) < Math.abs(best - want)) best = z;
      setZ(best);
      badge.textContent = `${lang === 'zh' ? '字号' : 'Text'} ${Math.round(zoom * 100)}%`; badge.classList.add('on');
    }, { passive: false });
    const end = () => {
      if (!pz) return; const z0 = pz.z0; pz = null;
      setTimeout(() => badge.classList.remove('on'), 500);
      if (zoom === z0) return;
      store.set('mastery-zoom', zoom);
      if (zoom < z0) setTimeout(() => location.reload(), 300); // 和 A− 一样：iPad 缩小后要重画一次
      else setTimeout(setTopH, 0);
    };
    document.addEventListener('touchend', (e) => { if (e.touches.length < 2) end(); }, { passive: true });
    document.addEventListener('touchcancel', end, { passive: true });
    for (const t of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(t, (e) => e.preventDefault(), { passive: false });
  }
  $('#homeBtn').addEventListener('click', () => { st.focus = null; showSpecial('today'); });
  // 公开版：孩子专属内容加了密。顶栏（⋯ 菜单里）放“🔒 孩子专属 / 🔓 锁上”，点了输入家长密码
  const zl = (zh, en) => (lang === 'zh' ? zh : en); // 这里比 ZL 定义得早，不能用 ZL
  function vaultDialog() {
    if (document.getElementById('vaultDlg')) return;
    const d = document.createElement('div'); d.id = 'vaultDlg'; d.className = 'vaultdlg';
    d.innerHTML = `<form class="vaultbox"><h3>🔒 ${zl('孩子专属内容', 'Each child’s own pages')}</h3>
      <p class="muted">${zl('输入家长密码。这台设备输入一次就会记住，以后不用再输。', 'Enter the parent password. This device remembers it, so you only type it once.')}</p>
      <input type="password" id="vaultPw" autocomplete="current-password" placeholder="${zl('家长密码', 'Parent password')}">
      <p class="vaulterr" id="vaultErr"></p>
      <div class="btns"><button type="submit" class="pri">${zl('打开', 'Unlock')}</button><button type="button" data-vaultx>${zl('取消', 'Cancel')}</button></div></form>`;
    document.body.appendChild(d);
    const f = d.querySelector('form'), pw = d.querySelector('#vaultPw'), er = d.querySelector('#vaultErr');
    setTimeout(() => pw.focus(), 50);
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-vaultx]')) d.remove(); });
    f.addEventListener('submit', async (e) => {
      e.preventDefault(); if (!pw.value) return;
      const b = f.querySelector('.pri'); b.disabled = true; er.textContent = zl('正在打开…', 'Unlocking…');
      try { await window.__vault.unlock(pw.value); } catch (err) { b.disabled = false; er.textContent = zl('密码不对，再试一次。', 'Wrong password, try again.'); pw.select(); }
    });
  }
  if (window.__vault && window.__vault.state !== 'none') {
    const vb = document.createElement('button'); vb.className = 'lang'; vb.id = 'vaultBtn';
    const open = window.__vault.state === 'open';
    vb.textContent = open ? zl('🔓 锁上', '🔓 Lock') : zl('🔒 孩子专属', '🔒 Child pages');
    vb.title = open ? zl('这台设备不再记住家长密码', 'Forget the parent password on this device') : zl('输入家长密码', 'Enter the parent password');
    $('#langBtn').before(vb);
    vb.addEventListener('click', () => { if (open) { if (confirm(zl('锁上以后，这台设备要重新输入家长密码才能看到孩子专属内容。确定吗？', 'After locking, this device needs the parent password again. Lock now?'))) window.__vault.lock(); } else vaultDialog(); });
  }
  document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href="#vault"]'); if (a) { e.preventDefault(); e.stopPropagation(); vaultDialog(); } }, true);

  // 手机/平板：顶栏左边的“‹ 返回”，右边的“⋯”收起 A− A+ EN 这些不常用的按钮
  $('#backBtn').addEventListener('click', () => goBack());
  $('#moreBtn').addEventListener('click', (e) => { e.stopPropagation(); document.querySelector('.top-r').classList.toggle('open'); });
  // iPad 上点空白处不会触发 click，所以用 pointerdown；点菜单里的链接/EN 照常生效后再关
  document.addEventListener('pointerdown', (e) => { const r = document.querySelector('.top-r.open'); if (r && !e.target.closest('.top-r, #moreBtn')) r.classList.remove('open'); }, true);
  document.addEventListener('click', (e) => { const r = document.querySelector('.top-r.open'); if (r && e.target.closest('#langBtn, .publink')) r.classList.remove('open'); });
  // 往下滚动时把顶栏藏起来，往上滚一点就出来（像 Safari 和 chess.com）
  { let ly = scrollY;
    addEventListener('scroll', () => {
      const y = scrollY, coarse = matchMedia('(pointer: coarse)').matches;
      if (Math.abs(y - ly) > 30) { const r = document.querySelector('.top-r.open'); if (r) r.classList.remove('open'); }
      if (!coarse || y < 80) document.body.classList.remove('hdr-hide');
      else if (y > ly + 6) document.body.classList.add('hdr-hide');
      else if (y < ly - 6) document.body.classList.remove('hdr-hide');
      ly = y;
    }, { passive: true }); }
  $('#menuBtn').addEventListener('click', () => document.body.classList.toggle('nav-open'));
  // 目录打开时，点目录以外的任何地方就关闭目录
  document.addEventListener('pointerdown', (e) => {
    if (!document.body.classList.contains('nav-open')) return;
    if (e.target.closest('#nav') || e.target.closest('#menuBtn')) return;
    document.body.classList.remove('nav-open');
  }, true);

  /* ---------- 左侧目录 ---------- */
  function renderNav() {
    const S = SECTIONS.find((x) => x.id === st.section);
    if (!S || !S.chapters) { $('#nav').innerHTML = quickNav(); return; }
    let h = quickNav() + `<div class="chap sec">${T(S.name)}</div>`;
    if (S.book) h += `<div class="bookname">${T(S.book)}</div>`;
    h += `<div class="legend">${lang === 'zh' ? '<span>空白 没看过</span><span>○ 看过</span><span>✓ 练习全做对</span><span>✍ 自己讲完了</span><span>★ 讲给爸爸听懂了</span>' : '<span>blank = not opened</span><span>○ opened</span><span>✓ all exercises solved</span><span>✍ self-explained</span><span>★ explained to Dad</span>'}</div>`;
    for (const c of S.chapters) {
      h += `<div class="chap">${esc(T(c.name))}</div>`;
      for (const tp0 of c.topics) {
        const tp = Object.assign({}, tp0, { lessons: tp0.lessons.filter((l) => LESSONS[l]) });
        const missing = tp0.lessons.filter((l) => !LESSONS[l]);
        if (missing.length) h += `<div class="todo"><span class="st">·</span>${lang === 'zh' ? `还有 ${missing.length} 课正在编写` : `${missing.length} more lessons in progress`}</div>`;
        if (!tp.lessons.length && !tp0.lessons.length) continue;
        if (!tp.lessons.length) { if (missing.length) continue; h += `<div class="todo" title="${t('todo')}"><span class="st">·</span>${esc(T(tp.title))}</div>`; continue; }
        if (tp.lessons.length > 1 && tp.title) h += `<div class="sub">${esc(T(tp.title))}</div>`;
        for (const l of tp.lessons) {
          const s = lessonState(l);
          const mark = s === 'mastered' ? '★' : s === 'self' ? '✍' : s === 'done' ? '✓' : s === 'seen' ? '○' : '';
          const label = tp.lessons.length > 1 || !tp.title ? T(LESSONS[l].title) : T(tp.title);
          h += `<a href="#${l}" data-l="${l}" class="${l === st.lesson ? 'on' : ''}"><span class="st s-${s}">${mark}</span>${esc(label)}</a>`;
          if (tp0.list) LESSONS[l].blocks.forEach((b) => { if (b.pk !== undefined) h += `<a href="#${l}@${b.pk}" data-l="${l}" data-pk="${b.pk}" class="pk">${esc(T(b.text))}</a>`; });
        }
      }
    }
    $('#nav').innerHTML = h;
  }
  // 目录最上面的快捷入口：思维导图、复习、赛前口诀（每张口诀卡都能直接跳过去）
  function quickNav() {
    const n = todayCount(), on = (id) => (!st.lesson && st.section === id ? 'on' : '');
    let h = `<div class="chap">${lang === 'zh' ? '快捷入口' : 'Shortcuts'}</div><div class="quick">`;
    h += `<a href="#today" class="${on('today')}"><span class="st">📅</span>${lang === 'zh' ? '今天学什么' : 'Today'}</a>`;
    h += `<a href="#log" class="${on('log')}"><span class="st">📊</span>${lang === 'zh' ? '我的学习记录' : 'My study log'}</a>`;
    h += `<a href="#saves" class="${on('saves')}"><span class="st">💾</span>${lang === 'zh' ? `存档：${esc((profile() || {}).name || '')}` : `Save: ${esc((profile() || {}).name || '')}`}</a>`;
    h += `<a href="#library" class="${on('library')}"><span class="st">📚</span>${lang === 'zh' ? '资料库（全部内容）' : 'Library (everything)'}</a>`;
    h += `<a href="#map" class="${on('map')}"><span class="st">🗺</span>${lang === 'zh' ? '思维导图' : 'Mind map'}</a>`;
    h += `<a href="#review" class="${on('review')}"><span class="st">🔁</span>${lang === 'zh' ? '复习' : 'Review'}${n ? `<span class="badge">${n}</span>` : ''}</a>`;
    h += `<a href="#think" class="${on('think')}"><span class="st">⏱</span>${lang === 'zh' ? '出声思考（限时练习）' : 'Think-aloud drill'}</a>`;
    h += `<a href="#postgame" class="${on('postgame')}"><span class="st">✍</span>${lang === 'zh' ? '赛后复盘' : 'Post-game review'}</a>`;
    if (window.MASTERS) h += `<a href="#masters" class="${on('masters')}"><span class="st">🏆</span>${lang === 'zh' ? '大师开局库' : 'Master library'}</a>`;
    h += `<a href="#board" class="${on('board')}"><span class="st">♟</span>${lang === 'zh' ? '棋盘（摆棋、走棋）' : 'Board (set up, play)'}</a>`;
    h += `<a href="#pregame" class="${on('pregame')}"><span class="st">📣</span>${lang === 'zh' ? '赛前口诀' : 'Pre-game rhymes'}</a>`;
    (window.PREGAME || []).forEach((c, i) => { h += `<a href="#pregame" data-pg="${i}" class="pk">${c.icon} ${esc(T(c.title))}</a>`; });
    return h + '</div>';
  }
  $('#nav').addEventListener('click', (e) => {
    if (e.target.closest('a')) { st.focus = null; st.fromToday = false; }
    const pg = e.target.closest('a[data-pg]');
    if (pg) {
      e.preventDefault();
      if (st.lesson || st.section !== 'pregame') showSpecial('pregame');
      document.body.classList.remove('nav-open');
      const card = document.querySelector(`[data-pgcard="${pg.dataset.pg}"]`);
      if (card) setTimeout(() => { card.scrollIntoView({ behavior: 'smooth', block: 'start' }); card.classList.add('flash'); setTimeout(() => card.classList.remove('flash'), 2600); }, 60);
      return;
    }
    if (e.target.closest('.quick a')) document.body.classList.remove('nav-open');
    const a = e.target.closest('a[data-l]'); if (!a) return;
    e.preventDefault();
    if (a.dataset.pk !== undefined) return goPk(a.dataset.l, +a.dataset.pk);
    go(a.dataset.l);
  });

  /* ---------- 思维导图 ---------- */
  function mapLeaves(br) { return br.children.map((c) => ({ id: c.replace('*', ''), must: c.endsWith('*') })).filter((x) => LESSONS[x.id]); }
  function renderMap() {
    const all = MINDMAP.children.flatMap(mapLeaves);
    const studied = all.filter((x) => lessonState(x.id)).length;
    const mastered = all.filter((x) => lessonState(x.id) === 'mastered').length;
    const next = all.find((x) => x.must && lessonState(x.id) !== 'mastered' && MINDMAP.children.find((b) => mapLeaves(b).some((y) => y.id === x.id)).who !== 'dad')
      || all.find((x) => lessonState(x.id) !== 'mastered');
    const due = todayCount();
    let h = `<h1>${t('mapTitle')}</h1><p>${t('mapIntro')} <span class="lg"><i class="dot s0"></i>${t('lg0')}</span> <span class="lg"><i class="dot s1"></i>${t('lg1')}</span> <span class="lg"><i class="dot s2"></i>${t('lg2')}</span></p>`;
    h += `<div class="mapbar"><span>${t('mapStats', studied, mastered, all.length)}</span>`;
    if (next) h += `<button class="pri" data-go="${next.id}">${t('mapNext')} ${esc(nodeName(next.id))} →</button>`;
    if (due) h += `<button data-review="1">${t('mapDue', due)}</button>`;
    h += `</div><div id="mm" class="mm"></div>`;
    $('#lesson').innerHTML = h;
    drawMindmap();
  }
  function stClass(lid) { const s = lessonState(lid); return s === 'mastered' ? 's2' : s ? 's1' : 's0'; }
  /* 横向树状思维导图：中心 → 分支 → 课 → 为什么。分支可以折叠。 */
  function drawMindmap() {
    const box = $('#mm'); if (!box) return;
    const WHY = window.MAP_WHY || {};
    const allOpen = MINDMAP.children.every((_, bi) => !prog.collapsed[bi]);
    let h = `<div class="mt-bar"><button class="btn" data-mmall="${allOpen ? 1 : 0}">${allOpen ? (lang === 'zh' ? '全部折叠' : 'Collapse all') : (lang === 'zh' ? '全部展开' : 'Expand all')}</button></div>`;
    h += `<div class="mt"><div class="mt-root"><span>${esc(T(MINDMAP.name))}</span></div><div class="mt-kids" style="--c:#8a7f72">`;
    MINDMAP.children.forEach((br, bi) => {
      const col = prog.collapsed[bi], leaves = mapLeaves(br);
      h += `<div class="mt-row mt-brrow" style="--c:${br.color}"><button class="mt-br" data-br="${bi}">${col ? '▸' : '▾'} ${esc(T(br.name))}${br.who === 'dad' ? ` <span class="who">${t('forDad')}</span>` : ''}${col ? ` <span class="cnt">${leaves.length}</span>` : ''}</button>`;
      if (!col) {
        h += '<div class="mt-kids">';
        for (const x of leaves) {
          const why = WHY[x.id] || [];
          h += `<div class="mt-row"><button class="mt-lesson ${stClass(x.id)}" data-go="${x.id}"><i class="dot ${stClass(x.id)}"></i>${x.must ? '⭐ ' : ''}${esc(nodeName(x.id))}</button>`;
          if (why.length) h += `<div class="mt-why">${why.map((w, k) => `<button class="mt-w" data-why="${x.id}|${k}" title="${lang === 'zh' ? '点击去课程里复习这一点' : 'Click to review this point in the lesson'}">${esc(T(w))} <span class="go">→</span></button>`).join('')}</div>`;
          h += '</div>';
        }
        h += '</div>';
      }
      h += '</div>';
    });
    h += '</div></div>';
    box.innerHTML = h;
  }
  window.addEventListener('resize', () => { if (st.section === 'map') drawMindmap(); });

  /* ---------- 赛前口诀 ---------- */
  st.quizMode = false;
  // 比赛前做什么：前一天 / 赛前 1 小时 / 两盘之间；这盘的目标从最近的复盘教训里选
  const PZ = (zh, en) => ({ zh, en });
  const PREP = {
    before: [PZ('只看要用的开局的<b>计划卡</b>（开局之后干什么），不学新开局、新课：{PC}', 'Read only the <b>plan cards</b> for the openings you’ll play; no new openings or lessons: {PC}'), PZ('知道对手的话：看看他常走的开局，再看一遍对应的计划卡', 'If you know the opponent: check his usual openings, reread the matching plan card'), PZ('准备好：记谱纸、笔、水、零食', 'Pack: scoresheet, pen, water, snacks'), PZ('早点睡', 'Sleep early')],
    hour: [
      PZ('<b>开赛前 60 分钟</b>（例如 10 点比赛，9:00）：做 8 道简单热身题（5–8 分钟，下面的按钮）', '<b>60 min before</b> (e.g. 9:00 for a 10:00 game): 8 easy warm-up puzzles (5–8 min, button below)'),
      PZ('<b>50 分钟前</b>（9:10）：念三张口诀（3 分钟）：<a href="#pregame" data-pgjump="0">① 每步三问</a> → <a href="#pregame" data-pgjump="2">🧭 思考流程</a> → <a href="#pregame" data-pgjump="6">⏱ 时间紧张书签</a>', '<b>50 min before</b> (9:10): read three rhymes (3 min): <a href="#pregame" data-pgjump="0">the three questions</a> → <a href="#pregame" data-pgjump="2">the thinking routine</a> → <a href="#pregame" data-pgjump="6">the time-trouble bookmark</a>'),
      PZ('<b>45 分钟前</b>（9:15）：看这盘要走的开局：执白看 <a href="#pregame" data-pgjump="12">♗ 卡塔兰</a>，执黑看 <a href="#pregame" data-pgjump="13">♞ 卡罗-康</a>；再看一眼它的<b>计划卡</b>（开局之后干什么）：{PC}', '<b>45 min before</b> (9:15): your opening: White <a href="#pregame" data-pgjump="12">Catalan</a>, Black <a href="#pregame" data-pgjump="13">Caro-Kann</a>; then its <b>plan card</b> (what to do after the opening): {PC}'),
      PZ('<b>40 分钟前</b>（9:20）：选好这盘的 1–2 个目标（下面），写在记谱纸的角上', '<b>40 min before</b> (9:20): pick 1–2 goals (below) and write them on the corner of the scoresheet'),
      PZ('<b>30 分钟前</b>（9:30）：<b>停止看棋</b>。上厕所、喝水、吃点东西；提前 10 分钟到座位，深呼吸三次', '<b>30 min before</b> (9:30): <b>stop studying</b>. Toilet, water, a snack; be seated 10 minutes early; three deep breaths'),
    ],
    between: [PZ('不要马上用引擎分析上一盘：写一句话就好，其他的留到赛后复盘', 'Don’t engine-analyse the last game now: one line, the rest goes in the post-game review'), PZ('吃点东西、喝水、休息', 'Eat, drink, rest'), PZ('看一眼下一个对手的开局', 'Glance at the next opponent’s openings'), PZ('对自己说：“上一盘已经结束了。”', 'Tell yourself: “The last game is over.”')],
  };
  const GOALS = [PZ('每一步先问：他想干什么？', 'Every move: what does he want?'), PZ('第 20 步、第 30 步看钟', 'Check the clock at moves 20 and 30'), PZ('走之前 5 秒安全检查', 'Five-second safety check before moving'), PZ('开局一完先说出计划', 'Name the plan as soon as the opening ends'), PZ('领先时先看对方的反击', 'When ahead, check his counterplay first'), PZ('长考最多三次，只给关键时刻', 'At most three long thinks, only at critical moments')];
  function pregamePrep() {
    const d = window.SRS.dayNum(Date.now()); prog.prep = prog.prep || {}; const pd = prog.prep[d] || {};
    const sel = (prog.gameGoals && prog.gameGoals.d === d) ? prog.gameGoals.items : [];
    const fromReviews = [...new Set(prog.reviews.slice().reverse().map((r) => (r.lesson || '').trim()).filter(Boolean))].slice(0, 4);
    // 计划卡的链接（打开那一课，看完可以回来）
    const PC = [['pc-catalan', ZL('♗ 卡塔兰（白）', '♗ Catalan (W)')], ['pc-carokann', ZL('♞ 卡罗-康（黑）', '♞ Caro-Kann (B)')], ['pc-kan', ZL('坎氏（黑）', 'Kan (B)')], ['pc-french', ZL('法兰西（黑）', 'French (B)')]].filter(([l]) => LESSONS[l]).map(([l, n]) => `<a href="#${l}" class="pclink">${n}</a>`).join(' ');
    const list = (k, items) => items.map((it, i) => `<label class="chk"><input type="checkbox" data-prep="${k}${i}" ${pd[k + i] ? 'checked' : ''}> ${T(it).replace('{PC}', PC)}</label>`).join('');
    let h = `<h2>${ZL('🏁 比赛前做什么', '🏁 Before the game')}</h2><p class="muted">${ZL('比赛前不学新东西，只做两件事：<b>热身</b>和<b>定目标</b>。', 'No new material before a game; just two things: <b>warm up</b> and <b>set goals</b>.')}</p>`;
    h += `<div class="prep"><details ${pd.open === 'before' ? 'open' : ''}><summary>${ZL('📅 比赛前一天（15–20 分钟）', '📅 The day before (15–20 min)')}</summary>${list('b', PREP.before)}</details>`;
    h += `<details open><summary>${ZL('⏰ 赛前 1 小时（10 分钟）', '⏰ One hour before (10 min)')}</summary>${list('h', PREP.hour)}<div class="btns"><button class="pri" data-warmup="1">🧩 ${ZL('开始 8 道热身题', 'Start 8 warm-up puzzles')}</button></div>`;
    h += `<div class="goals"><b>${ZL('这盘的目标（选 1–2 个，是“要做的动作”，不是“要赢”）', 'Goals for this game (pick 1–2: actions, not “win”)')}</b>`;
    if (fromReviews.length) h += `<div class="muted">${ZL('来自你最近复盘的教训：', 'From your recent reviews:')}</div><div class="pgchips">${fromReviews.map((g) => `<button data-goal="${esc(g)}" class="${sel.includes(g) ? 'on' : ''}">${esc(g)}</button>`).join('')}</div>`;
    h += `<div class="muted">${ZL('常用目标：', 'Common goals:')}</div><div class="pgchips">${GOALS.map((g) => { const t2 = T(g); return `<button data-goal="${esc(t2)}" class="${sel.includes(t2) ? 'on' : ''}">${esc(t2)}</button>`; }).join('')}</div>`;
    if (sel.length) h += `<div class="fb good">🎯 ${ZL('这盘的目标：', 'This game: ')}${sel.map(esc).join(ZL('；', '; '))}<br><span class="muted">${ZL('写在记谱纸角上。赛后复盘时会问你做到了没有。', 'Write them on the corner of your scoresheet. The post-game review will ask if you did them.')}</span></div>`;
    h += `</div></details>`;
    h += `<details><summary>${ZL('🔄 两盘之间（比赛日）', '🔄 Between rounds')}</summary>${list('t', PREP.between)}</details></div>`;
    return h;
  }
  function renderPregame() {
    const P = window.PREGAME || [];
    let h = `<h1>${lang === 'zh' ? '赛前口诀：下棋前 1 分钟' : 'Pre-game: one minute before you play'}</h1>`;
    h += `<p>${lang === 'zh' ? '每次下棋前，把这些口诀念一遍（最好念出声）。想考自己，就打开“考考自己”：只显示第一句，先背出后面的，再点开看对不对。' : 'Before every game, read these aloud. To test yourself, turn on Quiz mode: only the first line shows; recite the rest, then tap to check.'}</p>`;
    // 什么时候用哪一个：比赛中不是把口诀一个个过一遍，而是“看到某个情况，才想起那一句”
    const TRIG = [
      ['每一步（几秒钟）', 'Every move (a few seconds)', [0, 1]],
      ['关键时刻（对方威胁、要换子、要突破、局面复杂）', 'Critical moments (a threat, a trade, a break, a complex position)', [2]],
      ['棋盘上能吃子', 'A capture is possible', [9]],
      ['能换子', 'A trade is possible', [8]],
      ['前 10–12 步', 'Moves 1–12', [3, 4, 12, 13]],
      ['开局走完、不知道下一步干什么', 'Opening over, no idea what to do next', [5, 12, 13]],
      ['第 20 步、第 30 步看钟', 'Clock checks at moves 20 and 30', [6]],
      ['已经领先', 'You are ahead', [7]],
      ['后换掉了 / 子很少了', 'Queens off / few pieces left', [11]],
      ['对方王不安全、子没保护', 'His king is weak or pieces are loose', [10]],
      ['下完以后（再去“赛后复盘”填表）', 'After the game (then fill in “Post-game review”)', [14]],
    ];
    const pgName = (i) => (P[i] ? `<a href="#pregame" data-pgjump="${i}">${P[i].icon} ${esc(T(P[i].title))}</a>` : '');
    h += pregamePrep();
    h += `<h2>${ZL('📣 口诀', '📣 Rhymes')}</h2>`;
    h += `<div class="box key">${lang === 'zh' ? '<b>比赛中不是把这些口诀一个个过一遍。</b>每一步只做“每步三问”（几秒钟）；其他口诀都有自己的<b>触发时刻</b>：看到那个情况，才想起那一句。平时多念、多复习，到比赛时就会“看到就想起来”，不用去找。' : '<b>Don’t run through every rhyme during a game.</b> Every move gets only the three questions (a few seconds); each other rhyme has its own <b>trigger</b>: you recall that one line only when the situation appears. Recite and review them often so they pop up by themselves in games.'}</div>`;
    h += `<table class="tbl trig"><tr><th>${lang === 'zh' ? '什么时候' : 'When'}</th><th>${lang === 'zh' ? '想起哪一个' : 'Recall'}</th></tr>${TRIG.map(([z, e, ids]) => `<tr><td>${lang === 'zh' ? z : e}</td><td>${ids.map(pgName).join(' · ')}</td></tr>`).join('')}</table>`;
    h += `<div class="mapbar"><span></span><button class="${st.quizMode ? 'pri' : ''}" data-pgquiz="1">${st.quizMode ? (lang === 'zh' ? '✓ 考考自己（已打开）' : '✓ Quiz mode (on)') : (lang === 'zh' ? '考考自己' : 'Quiz mode')}</button></div>`;
    h += '<div class="pg-grid">';
    P.forEach((c, i) => {
      h += `<div class="pg-card" data-pgcard="${i}"><div class="pg-head"><span class="pg-ic">${c.icon}</span><b>${esc(T(c.title))}</b></div><ol class="pg-lines">`;
      c.lines.forEach((l, k) => { const ln = c.lineLinks && c.lineLinks[k]; h += `<li class="${st.quizMode && k > 0 ? 'hid' : ''}">${ln ? `<a href="#${ln}">${esc(T(l))} ›</a>` : esc(T(l))}</li>`; });
      h += `</ol><div class="pg-why ${st.quizMode ? 'hid' : ''}">💡 ${esc(T(c.why))}</div><a class="pg-link" href="#${c.link}">${lang === 'zh' ? '详细讲解 →' : 'Full lesson →'}</a></div>`;
    });
    h += '</div>';
    $('#lesson').innerHTML = h;
    if (st.fromToday) todayBar();
  }

  /* ---------- 复习（遗忘曲线 · 间隔重复，见 srs.js） ---------- */
  const SRS = window.SRS;
  const ZL = (zh, en) => (lang === 'zh' ? zh : en);
  // 网页里的弹窗（confirm/prompt）在有些地方会被浏览器挡掉，所以改成“按两次”：第一次按钮变成“再点一次确认”，5 秒内再点才执行
  const armed = {};
  function confirmTwice(btn, key) {
    if (armed[key] && Date.now() - armed[key] < 5000) { delete armed[key]; return true; }
    armed[key] = Date.now();
    btn.dataset.orig = btn.dataset.orig || btn.innerHTML;
    btn.innerHTML = ZL('⚠️ 再点一次确认（不能恢复）', '⚠️ Tap again to confirm (cannot undo)'); btn.classList.add('armed');
    setTimeout(() => { if (btn.isConnected && armed[key]) { btn.innerHTML = btn.dataset.orig; btn.classList.remove('armed'); delete armed[key]; } }, 5000);
    return false;
  }
  const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';
  const NO_REVIEW = new Set(['rules-pieces', 'rules-special', 'rules-end', 'notation']);
  prog.srs = prog.srs || {}; prog.revlog = prog.revlog || {};
  prog.revCfg = Object.assign({ newPerDay: 8 }, prog.revCfg || {});
  // 旧版复习卡（只有间隔天数）搬到新格式，进度不丢
  for (const [k, c] of Object.entries(prog.cards || {})) {
    if (!c || !c.due || prog.srs['qa:' + k]) continue;
    const ivl = Math.max(1, c.ivl || 1);
    prog.srs['qa:' + k] = { S: ivl, D: 5, reps: 1, lapses: 0, last: c.due - ivl * DAY, ivl, due: SRS.dayNum(c.due) };
  }

  const KIND = {
    pr: { icon: '📜', zh: '棋理卡', en: 'Principle card' },
    pos: { icon: '🔍', zh: '认局面', en: 'Spot the principle' },
    ch: { icon: '❓', zh: '选择题', en: 'Multiple choice' },
    mv: { icon: '♟', zh: '走一步', en: 'Find the move' },
    nb: { icon: '📕', zh: '错题本', en: 'Mistake notebook' },
    qa: { icon: '💬', zh: '为什么卡', en: 'Why card' },
    own: { icon: '📝', zh: '我复盘过的局面', en: 'My reviewed position' },
  };
  const GL = { zh: ['', '忘了', '模糊', '记得', '很熟'], en: ['', 'Forgot', 'Shaky', 'Got it', 'Easy'] };
  const LV = { zh: ['新卡', '学习中', '熟悉', '记牢了'], en: ['New', 'Learning', 'Familiar', 'Solid'] };
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmtIvl = (d) => (lang === 'zh' ? (d < 30 ? `${d} 天` : d < 365 ? `${Math.round(d / 30)} 个月` : '1 年') : (d < 30 ? `${d}d` : d < 365 ? `${Math.round(d / 30)}mo` : '1y'));
  const pct = (x) => `${Math.round(x * 100)}%`;

  let CARDS = null, PR_ALL = null;
  function cards() {
    if (CARDS) return CARDS;
    const out = [], PR = window.PRINCIPLES || {};
    PR_ALL = [];
    const byLink = {};
    for (const cat of Object.keys(PR)) {
      const PL = LESSONS['pr-' + cat]; if (!PL) continue;
      PR[cat].forEach((p, k) => {
        const i = PL.blocks.findIndex((b) => b.pk === k);
        if (i < 0) return;
        const pr = { cat, k, p };
        PR_ALL.push(pr);
        if (p.link && LESSONS[p.link]) (byLink[p.link] = byLink[p.link] || []).push(pr);
        out.push({ key: `pr:${cat}@${k}`, kind: 'pr', grp: cat, lid: 'pr-' + cat, pk: k, p, back: PL.blocks[i + 1] && PL.blocks[i + 1].html, unlock: ['pr-' + cat, p.link] });
      });
    }
    for (const [lid, prs] of Object.entries(byLink)) {
      if (NO_REVIEW.has(lid)) continue;
      LESSONS[lid].blocks.forEach((b, i) => {
        // 只有一两个子的教学示意图不适合“认局面”，至少要 5 个子
        if (b.t === 'board' && !b.free && (b.fen || E.START).split(' ')[0].replace(/[^a-zA-Z]/g, '').length >= 5) out.push({ key: `pos:${lid}#${i}`, kind: 'pos', grp: prs[0].cat, lid, b, prs, unlock: [lid] });
      });
    }
    const lids = [...order, ...Object.keys(LESSONS).filter((l) => !order.includes(l))];
    for (const lid of lids) {
      if (NO_REVIEW.has(lid) || /^pr-/.test(lid)) continue;
      const nb = /notebook$/.test(lid);
      LESSONS[lid].blocks.forEach((b, i) => {
        if (b.t === 'choice') out.push({ key: `ch:${lid}#${i}`, kind: 'ch', grp: 'ch', lid, b, unlock: [lid] });
        if (b.t === 'quiz' && b.fen && (Array.isArray(b.answers) || b.answers === 'mate')) {
          out.push(nb ? { key: `nb:${lid}:${b.fen}`, kind: 'nb', grp: lid, lid, b, unlock: [lid] } : { key: `mv:${lid}#${i}`, kind: 'mv', grp: 'mv', lid, b, unlock: [lid] });
        }
      });
      (LESSONS[lid].cards || []).forEach((c, k) => out.push({ key: `qa:${lid}#${k}`, kind: 'qa', grp: 'qa', lid, q: c[0], a: c[1], unlock: [lid] }));
    }
    // 自己复盘过的关键局面（贴了 FEN 和引擎好棋的）
    for (const r of prog.reviews || []) (r.moments || []).forEach((m, i) => {
      if (!m.fen || !m.best) return;
      try { E.parseFEN(m.fen); } catch (err) { return; }
      const answers = m.best.split(/[,，、\s]+/).filter(Boolean);
      out.push({ key: `own:${r.id}:${i}`, kind: 'own', grp: 'own', lid: 'postgame', unlock: [], b: { fen: m.fen, answers, title: { zh: `${r.date} ${r.event || ''} 第 ${m.move || '?'} 步`, en: `${r.date} ${r.event || ''} move ${m.move || '?'}` }, prompt: { zh: `你复盘过的局面（${r.date} ${esc(r.event || '')}，第 ${esc(m.move || '?')} 步）。当时你想：${esc(m.mine || '…')}<br>现在怎么走？`, en: `A position you reviewed (${r.date} ${esc(r.event || '')}, move ${esc(m.move || '?')}). Back then you thought: ${esc(m.mine || '…')}<br>What now?` }, ok: { zh: esc(m.engine || ''), en: esc(m.engine || '') } } });
    });
    return (CARDS = out);
  }
  // 自己的错题本（来自他自己的对局）：在他自己的存档里从第一天就进复习，不用先打开那一课
  const nbOwner = (lid) => { const own = SECTIONS.find((S) => S.learner && inSection[lid] && inSection[lid][S.id]); return own ? own.id : ''; };
  const unlocked = (c) => c.kind === 'own' || !!prog.srs[c.key] || (c.kind === 'nb' && learner() && nbOwner(c.lid) === learner()) || c.unlock.some((l) => l && prog.visited[l]);
  const todayLog = () => prog.revlog[SRS.dayNum(Date.now())] || { n: 0, ok: 0, nw: 0 };
  const mine = (c) => c.kind !== 'nb' || !learner() || nbOwner(c.lid) === learner();
  function dueCards() { const now = Date.now(); return cards().filter((c) => mine(c) && SRS.isDue(prog.srs[c.key], now)); }
  const freshCards = () => cards().filter((c) => mine(c) && !prog.srs[c.key] && unlocked(c));
  const newLeft = () => Math.max(0, prog.revCfg.newPerDay - todayLog().nw);
  const todayCount = () => dueCards().length + Math.min(newLeft(), freshCards().length);
  function cardLabel(c) {
    if (c.kind === 'pr') return T({ zh: c.p.zh[0], en: c.p.en[0] });
    if (c.kind === 'qa') return T(c.q);
    if (c.kind === 'ch') return T(c.b.q);
    return T(c.b.title) || T(LESSONS[c.lid].title);
  }

  // 新卡按种类轮流出（棋理、认局面、选择题、走棋……），混着练比一类一类练更能举一反三
  function pickNew(fresh, n) {
    const by = {}; for (const c of fresh) (by[c.kind] = by[c.kind] || []).push(c);
    const kinds = ['own', 'nb', 'pr', 'pos', 'ch', 'mv', 'qa'].filter((k) => by[k]);
    const out = [];
    for (let r = 0; out.length < n && kinds.some((k) => by[k].length); r++) for (const k of kinds) if (out.length < n && by[k].length) out.push(by[k].shift());
    return out;
  }
  const rv = { view: 'today', queue: null, again: new Set(), cs: null, day: -1 };
  function startSession(extra) {
    const due = shuffle(dueCards());
    const nw = pickNew(freshCards(), extra ? 10 : newLeft());
    // 新卡均匀插在旧卡中间
    const q = [...due], step = nw.length ? Math.max(1, Math.floor(due.length / nw.length)) : 1;
    nw.forEach((c, i) => q.splice(Math.min(q.length, (i + 1) * step + i), 0, c));
    rv.queue = q; rv.again = new Set(); rv.cs = null; rv.day = SRS.dayNum(Date.now());
  }

  function prepCard(c) {
    const cs = { flipped: false, picked: -1, result: null };
    if (c.kind === 'pos') {
      const b = c.b;
      let s = E.parseFEN(b.fen || E.START);
      const marks = {};
      if ((b.fen || E.START).startsWith(START_FEN) && (b.moves || []).length) {
        for (const mv of b.moves) { const m = E.legalMoves(s).find((x) => norm(E.san(s, x)) === norm(mv[0])); if (!m) break; s = E.makeMove(s, m); }
      } else {
        if (b.marks) for (const k of ['g', 'r', 'b']) for (const n of b.marks[k] || []) marks[E.sqIndex(n)] = k;
        if (b.showFrom) { const f = E.sqIndex(b.showFrom); E.legalMoves(s).filter((m) => m.from === f).forEach((m) => { marks[m.to] = 'g'; }); }
      }
      cs.s = s; cs.flip = !!b.flip; cs.marks = marks;
      const right = c.prs[0];
      const others = PR_ALL.filter((x) => x.p.link !== c.lid);
      const same = shuffle(others.filter((x) => x.cat === right.cat)).slice(0, 2);
      const diff = shuffle(others.filter((x) => x.cat !== right.cat)).slice(0, 4 - 1 - same.length);
      cs.opts = shuffle([right, ...same, ...diff]);
      cs.answer = cs.opts.indexOf(right);
    } else if (c.kind === 'ch') {
      cs.opts = c.b.options; cs.answer = c.b.answer;
      if (c.b.fen) { cs.s = E.parseFEN(c.b.fen); cs.flip = !!c.b.flip; cs.marks = {}; if (c.b.marks) for (const k of ['g', 'r', 'b']) for (const n of c.b.marks[k] || []) cs.marks[E.sqIndex(n)] = k; }
    } else if (c.kind === 'mv' || c.kind === 'nb' || c.kind === 'own') {
      cs.s = E.parseFEN(c.b.fen); cs.flip = cs.s.turn === 'b'; cs.sel = -1; cs.targets = []; cs.marks = {}; cs.last = null;
    }
    return cs;
  }

  function miniBoard(cs, clickable) {
    const s = cs.s, targets = new Set((cs.targets || []).map((m) => m.to));
    let h = `<div class="mini-wrap"><div class="board">`;
    for (let vi = 0; vi < 64; vi++) {
      const sq = cs.flip ? 63 - vi : vi, r = sq >> 3, f = sq & 7;
      const cls = ['sq', (r + f) % 2 ? 'dark' : 'light'];
      if (cs.last && (cs.last.from === sq || cs.last.to === sq)) cls.push('last');
      if (cs.sel === sq) cls.push('sel');
      if (clickable) cls.push('click');
      let inner = cs.marks && cs.marks[sq] ? `<span class="mk ${cs.marks[sq]}"></span>` : '';
      if (vi % 8 === 0) inner += `<span class="coord r">${8 - r}</span>`;
      if (vi >= 56) inner += `<span class="coord f">${FILES[f]}</span>`;
      const p = s.b[sq];
      if (p) inner += `<span class="pc ${p === p.toUpperCase() ? 'w' : 'b'}">${GLYPH[p.toLowerCase()]}${VS}</span>`;
      if (targets.has(sq)) inner += p ? '<span class="ring"></span>' : '<span class="dot"></span>';
      h += `<div class="${cls.join(' ')}" data-msq="${sq}">${inner}</div>`;
    }
    return h + '</div></div>';
  }

  function gradeBtns(c, gs) {
    const pv = SRS.preview(prog.srs[c.key], Date.now());
    const again = rv.again.has(c.key);
    return `<div class="btns gr">${gs.map((g) => `<button data-rg="${g}" class="g${g - 1}${g === 3 ? ' pri' : ''}">${GL[lang][g]}${again ? '' : `<small>${g === 1 ? ZL('明天', 'tomorrow') : fmtIvl(pv[g - 1])}</small>`}</button>`).join('')}</div>`;
  }
  function optsHTML(c, cs) {
    const label = (o) => (c.kind === 'pos' ? T({ zh: o.p.zh[0], en: o.p.en[0] }) : T(o));
    return `<div class="choice"><div class="opts">${cs.opts.map((o, k) => {
      const cl = cs.picked < 0 ? '' : k === cs.answer ? 'right' : k === cs.picked ? 'wrong' : '';
      return `<button data-ropt="${k}" class="${cl}" ${cs.picked >= 0 ? 'disabled' : ''}>${String.fromCharCode(65 + k)}. ${esc(label(o))}</button>`;
    }).join('')}</div></div>`;
  }

  function cardHTML(c) {
    const cs = rv.cs || (rv.cs = prepCard(c));
    const st0 = prog.srs[c.key];
    const tag = rv.again.has(c.key) ? ZL('再来一次', 'once more') : st0 ? ZL(`记忆保持率 ${pct(SRS.R(st0, Date.now()))}`, `recall ${pct(SRS.R(st0, Date.now()))}`) : ZL('新卡', 'new');
    let h = `<div class="rcard"><div class="rmeta">${KIND[c.kind].icon} ${ZL(KIND[c.kind].zh, KIND[c.kind].en)} · <span class="rtag">${tag}</span> · ${t('revLeft', rv.queue.length)}<br>${t('revFrom')}<a href="#${c.lid}">${c.lid === 'postgame' ? ZL('赛后复盘', 'Post-game review') : esc(T(LESSONS[c.lid].title))}</a></div>`;
    if (c.kind === 'pr') {
      h += `<div class="rq">“${esc(cardLabel(c))}”</div><p class="muted">${ZL('大声讲出来（像讲给爸爸听）：<b>目标</b>是什么？<b>为什么</b>？<b>好处</b>？<b>坏处 / 代价</b>？<b>什么时候不适用</b>？讲完再翻开对照。', 'Say it out loud (as if explaining to Dad): the <b>goal</b>? <b>why</b>? <b>benefit</b>? <b>cost</b>? <b>when it doesn’t apply</b>? Then flip to check.')}</p>`;
      if (cs.flipped) h += `<div class="ra">${linkify(T(c.back).replace(/\{\{([\w-]+)\}\}/g, (_, id) => (LESSONS[id] ? esc(T(LESSONS[id].title)) : id)), c.lid)}</div><p class="muted">${ZL('评分：每一项都讲到了 = 记得；漏了一两项 = 模糊；想不起来 = 忘了。', 'Grade: every row covered = Got it; missed one or two = Shaky; blank = Forgot.')}</p>${gradeBtns(c, [1, 2, 3, 4])}`;
      else h += `<div class="btns"><button data-flip="1" class="pri">${t('revShow')}</button></div>`;
    } else if (c.kind === 'qa') {
      h += `<div class="rq">${T(c.q)}</div>`;
      if (cs.flipped) h += `<div class="ra">${T(c.a)}</div>${gradeBtns(c, [1, 2, 3, 4])}`;
      else h += `<p class="muted">${ZL('先大声说出答案，再翻开。', 'Say your answer out loud first, then flip.')}</p><div class="btns"><button data-flip="1" class="pri">${t('revShow')}</button></div>`;
    } else if (c.kind === 'pos' || c.kind === 'ch') {
      if (cs.s) h += miniBoard(cs, false);
      h += `<div class="rq">${c.kind === 'pos' ? ZL('这个局面主要体现哪一条棋理？', 'Which principle does this position show?') : T(c.b.q)}</div>`;
      if (c.kind === 'pos' && !cs.said) {
        // 先不给选项：真实比赛里没有人告诉你用哪条棋理，要自己从局面里看出来
        h += `<p>${ZL('<b>先不看选项</b>，大声说出来：<br>① 这个局面<b>最重要的特点</b>是什么？（兵形、王的位置、开放线、哪个子好哪个子坏）<br>② 所以<b>应该怎么下</b>？用的是哪条棋理？', '<b>Before seeing options</b>, say out loud:<br>① What is the <b>most important feature</b> here? (pawn structure, king position, open files, good and bad pieces)<br>② So <b>what should you do</b>? Which principle is it?')}</p><div class="btns"><button data-rsaid="1" class="pri">${ZL('说好了，显示选项', 'Said it, show options')}</button></div>`;
        return h + '</div>';
      }
      h += optsHTML(c, cs);
      if (cs.picked >= 0) {
        const ok = cs.picked === cs.answer;
        h += `<div class="ra"><b>${ok ? '✅ ' + ZL('对！', 'Right!') : '❌ ' + ZL('不对。', 'Not quite.')}</b> `;
        if (c.kind === 'pos') {
          h += `<b>${esc(T(c.b.title))}</b>${c.b.note ? ' — ' + T(c.b.note) : ''}<br>${ZL('相关棋理：', 'Principle: ')}${c.prs.map((x) => `<a href="#pr-${x.cat}@${x.k}">${esc(T({ zh: x.p.zh[0], en: x.p.en[0] }))}</a>`).join('、')} · <a href="#${c.lid}">${ZL('看整课', 'Full lesson')} →</a>`;
        } else h += T(c.b.explain);
        h += '</div>';
        h += ok ? gradeBtns(c, [2, 3, 4]) : `<div class="btns gr"><button data-rg="1" class="pri">${ZL('下一张（这张明天再考）', 'Next (this one comes back tomorrow)')}</button></div>`;
      }
    } else {
      h += miniBoard(cs, !cs.result);
      h += `<div class="rq sm">${T(c.b.prompt)}</div>`;
      if (!cs.result) h += `<p class="muted">${ZL('在棋盘上走出你的答案（先点棋子，再点目标格）。想不出来就点“看答案”。', 'Play your answer on the board (tap a piece, then its square). Stuck? Tap “Show answer”.')}</p><div class="btns"><button data-rgiveup="1">${ZL('看答案', 'Show answer')}</button></div>`;
      else {
        const ans = Array.isArray(c.b.answers) ? c.b.answers.join(ZL('、', ', ')) : ZL('将杀', 'checkmate');
        h += `<div class="ra">${cs.result === 'ok' ? '✅ ' + ZL('对！', 'Right!') : `❌ ${cs.played ? ZL(`${esc(cs.played)} 不是最好的。`, `${esc(cs.played)} isn’t best.`) : ''}${ZL('答案：', 'Answer: ')}<b>${esc(ans)}</b>`} ${T(c.b.ok)}</div>`;
        h += cs.result === 'ok' ? gradeBtns(c, [2, 3, 4]) : `<div class="btns gr"><button data-rg="1" class="pri">${ZL('下一张（这张明天再考）', 'Next (this one comes back tomorrow)')}</button></div>`;
      }
    }
    return h + '</div>';
  }

  function todayHTML() {
    if (!rv.queue || rv.day !== SRS.dayNum(Date.now())) startSession();
    const lg = todayLog(), all = cards();
    let h = `<p class="rsum">${ZL(`今天已完成 <b>${lg.n}</b> 张${lg.n ? `（答对 ${pct(lg.ok / lg.n)}）` : ''} · 还剩 <b>${rv.queue.length}</b> 张`, `Done today: <b>${lg.n}</b>${lg.n ? ` (${pct(lg.ok / lg.n)} right)` : ''} · <b>${rv.queue.length}</b> left`)}</p>`;
    if (!all.some(unlocked)) return h + `<p class="muted">${t('revEmpty')}</p><button class="btn pri" data-sec-go="map">← ${t('mapTitle')}</button>`;
    if (!rv.queue.length) {
      const fr = freshCards().length;
      h += `<div class="rcard"><div class="rq">🎉 ${ZL('今天的复习做完了！', 'All done for today!')}</div><p>${ZL('明天再来。间隔一段时间、快要忘的时候再复习，记得最牢；今天多刷一遍旧卡效果不大。', 'Come back tomorrow. Reviewing just before you forget works best; drilling the same cards again today adds little.')}</p><div class="btns">`;
      if (fr) h += `<button data-rmore="1" class="pri">${ZL(`再学 10 张新卡（还有 ${fr} 张）`, `Learn 10 more new cards (${fr} available)`)}</button>`;
      h += `<button data-rview="stats">${ZL('看我的记忆曲线', 'See my memory curve')}</button></div>`;
      if (!fr) h += `<p class="muted">${ZL('新卡都学完了。去学新的一课，这课的卡会自动加进来。', 'No new cards left. Study a new lesson and its cards join automatically.')}</p>`;
      return h + '</div>';
    }
    return h + cardHTML(rv.queue[0]);
  }

  /* 记忆曲线和进度 */
  // 图表的坐标宽度跟屏幕一样宽，手机上字才不会被缩得太小
  const chartW = () => Math.round(Math.min(640, Math.max(320, (($('#lesson') || {}).clientWidth || 640) - 60)));
  function curveSVG() {
    const W = chartW(), H = W < 500 ? 200 : 230, L0 = 40, R0 = W < 500 ? 74 : 96, T0 = 14, B0 = 30, D = 60;
    const X = (d) => L0 + (d / D) * (W - L0 - R0), Y = (r) => T0 + (1 - r) * (H - T0 - B0);
    const once = [], rep = [], dots = [];
    for (let d = 0; d <= D; d += 0.5) once.push([d, SRS.retr(d, 3.5)]);
    const B = 1e12; // 模拟用的起点时间
    let c = SRS.next(null, 3, B), t0 = 0;
    rep.push([0, 1]);
    for (let d = 0.25; d <= D; d += 0.25) {
      if (d - t0 >= c.ivl) { const tr = t0 + c.ivl; rep.push([tr, SRS.retr(tr - t0, c.S)]); c = SRS.next(c, 3, B + tr * DAY); t0 = tr; dots.push(tr); rep.push([tr, 1]); }
      rep.push([d, SRS.retr(d - t0, c.S)]);
    }
    const path = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join(' ');
    let s = `<svg class="chart" data-curve="1" viewBox="0 0 ${W} ${H}" role="img" aria-label="${ZL('遗忘曲线', 'Forgetting curve')}">`;
    for (const r of [0, 0.5, 0.9, 1]) s += `<line class="grid${r === 0.9 ? ' tgt' : ''}" x1="${L0}" x2="${W - R0}" y1="${Y(r)}" y2="${Y(r)}"/><text class="ax" x="${L0 - 6}" y="${Y(r) + 4}" text-anchor="end">${pct(r)}</text>`;
    for (const d of [0, 7, 14, 30, 45, 60]) s += `<text class="ax" x="${X(d)}" y="${H - 10}" text-anchor="middle">${d}${ZL('天', 'd')}</text>`;
    s += `<path class="ln once" d="${path(once)}"/><path class="ln rep" d="${path(rep)}"/>`;
    for (const d of dots) if (d <= D) s += `<circle class="dt" cx="${X(d)}" cy="${Y(1)}" r="4"/>`;
    s += `<text class="lbl" x="${W - R0 + 6}" y="${Y(once[once.length - 1][1]) + 4}">${ZL('不复习', 'No review')}</text>`;
    s += `<text class="lbl" x="${W - R0 + 6}" y="${Y(rep[rep.length - 1][1]) + 4}">${ZL('按时复习', 'On schedule')}</text>`;
    s += `<line class="xh" x1="0" x2="0" y1="${T0}" y2="${H - B0}" style="display:none"/>`;
    s += `<rect class="hit" x="${L0}" y="${T0}" width="${W - L0 - R0}" height="${H - T0 - B0}" data-cx="${L0}" data-cw="${W - L0 - R0}" data-days="${D}"/></svg>`;
    rv.curve = { once, rep };
    return s;
  }
  function dueBarsSVG() {
    const now = Date.now(), d0 = SRS.dayNum(now), N = 14, cnt = new Array(N).fill(0);
    for (const c of cards()) { const s = prog.srs[c.key]; if (!s || !s.last) continue; const i = Math.max(0, s.due - d0); if (i < N) cnt[i]++; }
    const W = chartW(), H = 170, L0 = 34, T0 = 12, B0 = 28, max = Math.max(4, ...cnt);
    const bw = (W - L0) / N, Y = (v) => T0 + (1 - v / max) * (H - T0 - B0);
    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${ZL('未来 14 天每天要复习的卡数', 'Cards due over the next 14 days')}">`;
    const tick = Math.ceil(max / 4);
    for (let v = 0; v <= max; v += tick) s += `<line class="grid" x1="${L0}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}"/><text class="ax" x="${L0 - 6}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
    cnt.forEach((v, i) => {
      const x = L0 + i * bw + 3, w = bw - 6, y = Y(v), hh = H - B0 - y;
      const day = i === 0 ? ZL('今天', 'Today') : i === 1 ? ZL('明天', 'Tmrw') : new Date(now + i * DAY).toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en', { month: 'numeric', day: 'numeric' });
      if (v) s += `<path class="bar" d="M${x} ${H - B0}V${y + 4}a4 4 0 0 1 4 -4h${w - 8}a4 4 0 0 1 4 4V${H - B0}z"/>`;
      s += `<rect class="hit" x="${L0 + i * bw}" y="${T0}" width="${bw}" height="${H - T0 - B0}" data-tip="${esc(day)}: ${v} ${ZL('张', 'cards')}"/>`;
      if (i % (W < 500 ? 3 : 2) === 0) s += `<text class="ax" x="${L0 + i * bw + bw / 2}" y="${H - 9}" text-anchor="middle">${esc(day)}</text>`;
    });
    return s + `<line class="base" x1="${L0}" x2="${W}" y1="${H - B0}" y2="${H - B0}"/></svg>`;
  }
  function statsHTML() {
    const now = Date.now(), all = cards();
    const studied = all.filter((c) => prog.srs[c.key] && prog.srs[c.key].last);
    const solid = studied.filter((c) => SRS.level(prog.srs[c.key]) === 3).length;
    const avgR = studied.length ? studied.reduce((a, c) => a + SRS.R(prog.srs[c.key], now), 0) / studied.length : 0;
    let streak = 0; for (let d = SRS.dayNum(now) - (todayLog().n ? 0 : 1); prog.revlog[d] && prog.revlog[d].n; d--) streak++;
    const tile = (v, l) => `<div class="tile"><b>${v}</b><span>${l}</span></div>`;
    let h = `<div class="tiles">${tile(todayCount(), ZL('今天要复习', 'Due today'))}${tile(studied.length, ZL('正在记的卡', 'Cards in memory'))}${tile(solid, ZL('记牢了（30 天以上）', 'Solid (30+ days)'))}${tile(studied.length ? pct(avgR) : '–', ZL('现在平均记得', 'Average recall now'))}${tile(streak, ZL('连续复习天数', 'Day streak'))}</div>`;
    h += `<h2>${ZL('遗忘曲线：为什么要按时复习', 'The forgetting curve: why review on schedule')}</h2>`;
    h += `<p>${ZL('心理学家艾宾浩斯发现：学过的东西，如果不复习，几天之内就忘掉一大半（灰线）。但每次<b>在快要忘、还没忘的时候</b>复习一次，忘得就慢一些，下次可以隔更久（绿线）。这个 app 给每张卡算一个“记忆保持率”，降到 90% 那天就安排复习：一开始隔几天，后来隔几周、几个月。', 'Ebbinghaus found that without review we forget most of what we learn within days (gray). But each review <b>just before you forget</b> makes the memory decay more slowly, so the next gap can be longer (green). The app estimates each card’s recall and schedules it when it drops to 90%: days at first, then weeks, then months.')}</p>`;
    h += `<div class="chart-box"><div class="legend"><span><i class="sw once"></i>${ZL('学一次，不复习', 'Learned once, never reviewed')}</span><span><i class="sw rep"></i>${ZL('按时复习（● = 复习一次）', 'Reviewed on schedule (● = a review)')}</span></div>${curveSVG()}</div>`;
    h += `<p class="muted">${ZL('四个按钮怎么选：<b>忘了</b>（明天再来）· <b>模糊</b>（想了很久或只答对一半）· <b>记得</b>（答对了）· <b>很熟</b>（一下就答出来）。诚实地选，不要怕选“忘了”：选错了间隔会乱，反而记不牢。', 'Grading: <b>Forgot</b> (back tomorrow) · <b>Shaky</b> (slow or half right) · <b>Got it</b> · <b>Easy</b> (instant). Be honest: inflated grades stretch the gaps too far and you forget.')}</p>`;
    h += `<h2>${ZL('接下来 14 天', 'The next 14 days')}</h2><div class="chart-box">${dueBarsSVG()}</div>`;
    // 各类棋理掌握情况
    const PR = window.PRINCIPLES || {};
    const rows = [];
    for (const cat of Object.keys(PR)) if (LESSONS['pr-' + cat]) rows.push([cat, T(LESSONS['pr-' + cat].node || LESSONS['pr-' + cat].title)]);
    for (const k of ['ch', 'mv', 'qa', 'own']) rows.push([k, ZL(KIND[k].zh, KIND[k].en)]);
    for (const l of ['ev-notebook', 'ev-otb-notebook', 'el-notebook']) if (LESSONS[l] && (!learner() || nbOwner(l) === learner())) rows.push([l, T(LESSONS[l].title)]);
    const cols = [3, 2, 1, 0];
    h += `<h2>${ZL('每一类掌握得怎么样', 'Mastery by area')}</h2><p class="muted">${ZL('“全方位掌握”就是每一行都慢慢变深。哪一行浅，就多学那一类的课。', '“All-round mastery” means every row slowly darkens. Study more lessons in the lightest rows.')}</p>`;
    h += `<div class="legend">${cols.map((l) => `<span><i class="sw l${l}"></i>${LV[lang][l]}</span>`).join('')}<span><i class="sw lk"></i>${ZL('还没学到', 'Not unlocked')}</span></div><div class="mrows">`;
    for (const [g, name] of rows) {
      const cs = all.filter((c) => c.grp === g); if (!cs.length) continue;
      const n = [0, 0, 0, 0]; let lk = 0;
      for (const c of cs) { if (!unlocked(c)) lk++; else n[SRS.level(prog.srs[c.key])]++; }
      const seg = (v, cl, label) => (v ? `<i class="${cl}" style="flex:${v}" data-tip="${esc(name)} · ${label}: ${v}"></i>` : '');
      h += `<div class="mrow"><span class="mn">${esc(name)}</span><span class="mbar">${cols.map((l) => seg(n[l], 'l' + l, LV[lang][l])).join('')}${seg(lk, 'lk', ZL('还没学到', 'Not unlocked'))}</span><span class="mc">${n[3] + n[2]} / ${cs.length}</span></div>`;
    }
    h += '</div>';
    // 最需要加强的卡
    const weak = studied.filter((c) => prog.srs[c.key].lapses).sort((a, b) => prog.srs[b.key].lapses - prog.srs[a.key].lapses || SRS.R(prog.srs[a.key], now) - SRS.R(prog.srs[b.key], now)).slice(0, 8);
    if (weak.length) {
      h += `<h2>${ZL('最容易忘的卡', 'Cards you forget most')}</h2><p class="muted">${ZL('同一张卡忘了好几次，说明“为什么”还没真正懂。回到那一课，重新讲给爸爸听一遍。', 'Forgetting a card repeatedly means the “why” isn’t understood yet. Go back to the lesson and explain it to Dad again.')}</p><ul class="weak">`;
      for (const c of weak) h += `<li>${KIND[c.kind].icon} <a href="#${c.kind === 'pr' ? `${c.lid}@${c.pk}` : c.lid}">${esc(cardLabel(c).replace(/<[^>]+>/g, '').slice(0, 60))}</a> <span class="muted">· ${ZL(`忘了 ${prog.srs[c.key].lapses} 次`, `forgot ${prog.srs[c.key].lapses}×`)}</span></li>`;
      h += '</ul>';
    }
    h += `<h2>${ZL('设置', 'Settings')}</h2><div class="btns">${ZL('每天新卡：', 'New cards per day: ')}${[5, 8, 12, 20].map((n) => `<button data-rnew="${n}" class="${prog.revCfg.newPerDay === n ? 'on' : ''}">${n}</button>`).join('')}</div>`;
    h += `<h3>${ZL('重新开始', 'Start over')}</h3><div class="btns"><button data-rreset="review">${ZL('清空复习记录', 'Clear review records')}</button><button data-rreset="all" class="g0">${ZL('清空全部学习进度（给新的人用）', 'Clear all progress (for a new learner)')}</button></div>`;
    h += `<p class="muted">${ZL('“清空复习记录”只清复习卡的记忆数据，看过的课还在。“清空全部”会把看过的课、做过的练习、★ 讲给爸爸听、复习、出声思考和赛后复盘记录全部清掉，像第一次打开一样。', '“Clear review records” resets only the card memory data; studied lessons stay. “Clear all” wipes lessons seen, exercises, ★ explanations, review and think-aloud history, as on first launch.')}</p>`;
    h += `<p class="muted">${ZL('建议每天 10–15 分钟，先复习到期的卡，再学新卡。进度只存在这台设备的浏览器里，换设备会从头开始。', 'Aim for 10–15 minutes a day: due cards first, then new ones. Progress is saved in this browser only.')}</p>`;
    return h;
  }

  function renderReview() {
    let h = `<h1>${ZL('复习：跟遗忘曲线赛跑', 'Review: beat the forgetting curve')}</h1>` + whoBar();
    h += `<div class="rtabs"><button data-rview="today" class="${rv.view === 'today' ? 'on' : ''}">${ZL('今天复习', 'Today')}</button><button data-rview="stats" class="${rv.view === 'stats' ? 'on' : ''}">${ZL('记忆曲线和进度', 'Memory curve & progress')}</button></div>`;
    h += rv.view === 'stats' ? statsHTML() : todayHTML();
    h += '<div id="rvTip" class="rvtip" hidden></div>';
    $('#lesson').innerHTML = h;
    if (st.fromToday) todayBar();
  }
  function rgrade(g) {
    const c = rv.queue.shift(), now = Date.now();
    if (!rv.again.has(c.key)) {
      const old = prog.srs[c.key];
      prog.srs[c.key] = SRS.next(old, g, now);
      const d = SRS.dayNum(now), lg = prog.revlog[d] = prog.revlog[d] || { n: 0, ok: 0, nw: 0 };
      lg.n++; if (g > 1) lg.ok++; if (!old) lg.nw++;
      logDay('rv'); if (g > 1) logDay('rvok');
      // 忘了的卡：今天隔几张再来一次（不再改变间隔）
      if (g === 1) { rv.again.add(c.key); rv.queue.splice(Math.min(4, rv.queue.length), 0, c); }
      saveProg();
    }
    rv.cs = null; renderReview(); renderTabs();
    window.scrollTo({ top: 0 });
  }
  function rvClick(e) {
    const v = e.target.closest('[data-rview]'); if (v) { rv.view = v.dataset.rview; { renderReview(); return true; } }
    if (e.target.closest('[data-rmore]')) { startSession(true); { renderReview(); return true; } }
    const rs = e.target.closest('[data-rreset]');
    if (rs) {
      const all = rs.dataset.rreset === 'all';
      if (!confirmTwice(rs, 'reset-' + rs.dataset.rreset)) return true;
      prog.srs = {}; prog.revlog = {}; prog.cards = {}; prog._rsrs = Date.now();
      if (all) { prog.visited = {}; prog.solved = {}; prog.fey = {}; prog.think = []; prog.reviews = []; prog.days = {}; prog._rall = Date.now(); }
      CARDS = null;
      saveProg(); rv.queue = null; rv.cs = null; rv.view = 'today';
      renderReview(); renderTabs();
      return true;
    }
    const nw = e.target.closest('[data-rnew]'); if (nw) { prog.revCfg.newPerDay = +nw.dataset.rnew; saveProg(); rv.queue = null; { renderReview(); return true; } }
    if (e.target.closest('[data-flip]')) { rv.cs.flipped = true; { renderReview(); return true; } }
    const gr = e.target.closest('[data-rg]'); if (gr) { rgrade(+gr.dataset.rg); return true; }
    const op = e.target.closest('[data-ropt]'); if (op && rv.cs.picked < 0) { rv.cs.picked = +op.dataset.ropt; { renderReview(); return true; } }
    if (e.target.closest('[data-rsaid]')) { rv.cs.said = true; renderReview(); return true; }
    if (e.target.closest('[data-rgiveup]')) { rv.cs.result = 'no'; { renderReview(); return true; } }
    const sqEl = e.target.closest('[data-msq]');
    if (sqEl && rv.cs && rv.cs.sel !== undefined && !rv.cs.result) {
      const cs = rv.cs, sq = +sqEl.dataset.msq, c = rv.queue[0];
      const mv = cs.targets.find((m) => m.to === sq);
      if (mv) {
        const m = cs.targets.filter((x) => x.to === sq).find((x) => !x.promo || x.promo.toLowerCase() === 'q') || mv;
        const san = E.san(cs.s, m), after = E.makeMove(cs.s, m);
        const ok = c.b.answers === 'mate' ? E.status(after) === 'checkmate' : c.b.answers.some((a) => norm(a) === norm(san));
        cs.s = after; cs.last = m; cs.sel = -1; cs.targets = []; cs.result = ok ? 'ok' : 'no'; cs.played = san;
        { renderReview(); return true; }
      }
      const p = cs.s.b[sq];
      if (p && (p === p.toUpperCase() ? 'w' : 'b') === cs.s.turn) { cs.sel = sq; cs.targets = E.legalMoves(cs.s).filter((x) => x.from === sq); }
      else { cs.sel = -1; cs.targets = []; }
      { renderReview(); return true; }
    }
    return null;
  }
  // 图表悬停提示
  function rvHover(e) {
    const tip = document.getElementById('rvTip'); if (!tip) return;
    const svg = e.target.closest && e.target.closest('svg.chart');
    const xh = svg && svg.querySelector('.xh');
    if (xh) xh.style.display = 'none';
    let text = null;
    if (e.target.dataset && e.target.dataset.tip) text = e.target.dataset.tip;
    else if (svg && svg.dataset.curve && e.target.classList.contains('hit') && rv.curve) {
      const r = e.target, box = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
      const x = ((e.clientX - box.left) / box.width) * vb.width;
      const cx = +r.dataset.cx, cw = +r.dataset.cw, D = +r.dataset.days;
      const d = Math.max(0, Math.min(D, ((x - cx) / cw) * D));
      const near = (pts) => pts.reduce((a, p) => (Math.abs(p[0] - d) <= Math.abs(a[0] - d) ? p : a))[1];
      xh.setAttribute('x1', x); xh.setAttribute('x2', x); xh.style.display = '';
      text = ZL(`第 ${Math.round(d)} 天：不复习 ${pct(near(rv.curve.once))} · 按时复习 ${pct(near(rv.curve.rep))}`, `Day ${Math.round(d)}: no review ${pct(near(rv.curve.once))} · on schedule ${pct(near(rv.curve.rep))}`);
    }
    if (!text) { tip.hidden = true; return; }
    tip.textContent = text; tip.hidden = false;
    const W = window.innerWidth, tw = tip.offsetWidth;
    tip.style.left = Math.min(W - tw - 8, e.clientX + 12) + 'px'; tip.style.top = (e.clientY + 14) + 'px';
  }
  $('#lesson').addEventListener('pointermove', (e) => { if (st.section === 'review') rvHover(e); });
  $('#lesson').addEventListener('pointerleave', () => { const tip = document.getElementById('rvTip'); if (tip) tip.hidden = true; });


  /* ---------- 出声思考（限时）：孩子边想边说，爸爸按顺序点他说到的步骤，看有没有想多余的 ---------- */
  prog.think = prog.think || [];
  // 跟“思考流程”那一课的五步完全一样（口诀卡也是这五步）
  const TH_STEPS = [
    { k: 'opp', f: .14, zh: '① 他刚才想干什么？（将军、吃子、威胁）', en: '① What did he just do? (checks, captures, threats)' },
    { k: 'plan', f: .14, zh: '② 这个局面需要什么？（计划）', en: '② What does the position need? (plan)' },
    { k: 'cand', f: .18, zh: '③ 去掉坏棋，留 2–3 个候选', en: '③ Drop bad moves, keep 2–3 candidates' },
    { k: 'calc', f: .42, zh: '④ 只算强迫的棋，每条算一次', en: '④ Calculate forcing lines only, each once' },
    { k: 'safe', f: .12, zh: '⑤ 5 秒检查再走', en: '⑤ Five-second check, then move' },
  ];
  const TH_WASTE = [
    { k: 'deep', zh: '安静局面算得太深', en: 'Deep calculation in a quiet position' },
    { k: 'again', zh: '同一条变化又算一遍', en: 'Recalculated the same line' },
    { k: 'one', zh: '只看一步，没比较候选', en: 'Only one move, no comparison' },
    { k: 'silly', zh: '算对方不会走的棋', en: 'Analysed moves he won’t play' },
    { k: 'doubt', zh: '决定了又犹豫', en: 'Decided, then dithered' },
    { k: 'blank', zh: '发呆 / 想别的', en: 'Blank / off-topic' },
  ];
  const th = { phase: 'setup', type: prog.thinkType || 'mix', budget: prog.thinkBudget || 90, cs: null, pos: null, t0: 0, end: 0, log: [], waste: {}, timer: null };
  function thPick(type) {
    const pool = [];
    if (type === 'mix' || type === 'tac') {
      const seen = new Set();
      for (const list of Object.values(window.LICHESS_PUZZLES || {})) for (const p of list) if (p[3] >= 1400 && p[3] <= 2100 && !seen.has(p[0])) { seen.add(p[0]); pool.push({ kind: 'tac', p }); }
    }
    const quiet = [], nb = [];
    if (type === 'mix' || type === 'quiet') for (const [lid, Ls] of Object.entries(LESSONS)) {
      if (NO_REVIEW.has(lid) || !/^(st-|s-|eg-|e-|p-routine|p-count|pc-)/.test(lid)) continue;
      Ls.blocks.forEach((b) => { if (b.t === 'board' && b.fen && (b.moves || []).length && !b.fen.startsWith(START_FEN) && b.fen.split(' ')[0].replace(/[^a-zA-Z]/g, '').length >= 14) quiet.push({ kind: 'quiet', lid, b }); });
    }
    if (type === 'mix' || type === 'nb') for (const lid of ['ev-notebook', 'el-notebook', 'ev-otb-notebook']) if (LESSONS[lid]) LESSONS[lid].blocks.forEach((b) => { if (b.t === 'quiz') nb.push({ kind: 'nb', lid, b }); });
    // 混合：战术、安静局面、错题各占一部分，孩子不知道这一题有没有战术，跟实战一样
    const r = Math.random();
    let src = type === 'mix' ? (r < 0.4 ? pool : r < 0.8 ? quiet : nb) : type === 'tac' ? pool : type === 'quiet' ? quiet : nb;
    if (!src.length) src = pool.length ? pool : quiet.length ? quiet : nb;
    if (!src.length) return null;
    const x = src[Math.floor(Math.random() * src.length)];
    if (x.kind === 'tac') {
      let s = E.parseFEN(x.p[1]); const [first, sol] = x.p[2].split(' ');
      const m0 = E.legalMoves(s).find((m) => E.sqName(m.from) + E.sqName(m.to) + (m.promo ? m.promo.toLowerCase() : '') === first);
      s = E.makeMove(s, m0);
      const ms = E.legalMoves(s).find((m) => E.sqName(m.from) + E.sqName(m.to) + (m.promo ? m.promo.toLowerCase() : '') === sol);
      return { kind: 'tac', s, last: m0, best: [E.san(s, ms)], ref: ZL(`lichess 谜题 ${x.p[0]}（${x.p[3]} 分）`, `lichess puzzle ${x.p[0]} (${x.p[3]})`), url: `https://lichess.org/training/${x.p[0]}` };
    }
    if (x.kind === 'quiet') {
      const s = E.parseFEN(x.b.fen);
      return { kind: 'quiet', s, last: null, best: [x.b.moves[0][0]], lid: x.lid, ref: `${T(x.b.title) || ''}${x.b.note ? ' — ' + T(x.b.note) : ''}` };
    }
    return { kind: 'nb', s: E.parseFEN(x.b.fen), last: null, best: x.b.answers, lid: x.lid, ref: T(x.b.prompt) };
  }
  const mmss = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const thNow = () => (th.end || Date.now()) - th.t0;
  // 每一步的时间（按总时间分配）；返回 [{k, from, to}]（秒）
  const thPlan = () => { let a = 0; return TH_STEPS.map((s) => { const x = { k: s.k, from: a, to: a + s.f * th.budget }; a = x.to; return x; }); };
  const secs = (x) => Math.max(3, Math.round(x));
  function thTick() {
    if (st.section !== 'think' || th.phase !== 'run') { clearInterval(th.timer); th.timer = null; return; }
    const el = document.getElementById('thClock'); if (!el) return;
    const used = thNow(), left = th.budget * 1000 - used;
    el.textContent = left >= 0 ? mmss(left) : '+' + mmss(-left);
    el.className = 'th-clock' + (left < 0 ? ' over' : left < 15000 ? ' warn' : '');
    // 现在应该在哪一步：按时间表亮起那一步
    const t = used / 1000, cur = thPlan().find((x) => t < x.to) || { k: 'safe', to: th.budget };
    document.querySelectorAll('[data-thstep]').forEach((b) => b.classList.toggle('now', b.dataset.thstep === cur.k));
    const nw = document.getElementById('thNow');
    if (nw) { const s = TH_STEPS.find((x) => x.k === cur.k); nw.innerHTML = left >= 0 ? ZL(`现在应该在：<b>${T(s)}</b>（这一步还剩 ${Math.max(0, Math.ceil(cur.to - t))} 秒）`, `Now: <b>${T(s)}</b> (${Math.max(0, Math.ceil(cur.to - t))} s left for this step)`) : ZL('⏰ 超时了：马上做安全检查，然后走棋！', '⏰ Over time: blunder check now, then move!'); }
  }
  function thStart() {
    const pos = thPick(th.type);
    if (!pos) return;
    th.pos = pos; th.phase = 'run'; th.t0 = Date.now(); th.end = 0; th.log = []; th.waste = {}; th.prin = 0; th.played = null; th.verdict = null;
    th.cs = { s: pos.s, flip: pos.s.turn === 'b', sel: -1, targets: [], marks: {}, last: pos.last };
    renderThink();
    clearInterval(th.timer); th.timer = setInterval(thTick, 250); thTick();
  }
  function thFinish(san) {
    th.end = Date.now(); th.phase = 'done'; th.played = san;
    const okMove = san && th.pos.best.some((a) => norm(a) === norm(san));
    const rec = { d: Date.now(), kind: th.pos.kind, budget: th.budget, used: th.end - th.t0, steps: th.log.map((x) => x.k), waste: Object.assign({}, th.waste), prin: th.prin || 0, ok: th.pos.kind === 'quiet' ? null : !!okMove, played: san };
    prog.think.push(rec); if (prog.think.length > 200) prog.think.shift(); logDay('th'); saveProg();
    th.rec = rec;
    renderThink();
  }
  function thAdvice(rec) {
    const has = (k) => rec.steps.includes(k), out = [];
    const w = Object.values(rec.waste).reduce((a, b) => a + b, 0);
    if (!has('opp')) out.push(ZL('❗ 没有先看对方的威胁。他输掉的棋里，很多大错就是从这里开始的。下次第一句话就说：“他想干什么？”', '❗ Didn’t look at the threats first. Many of his big mistakes start here. Next time, first words: “What does he want?”'));
    else if (rec.steps[0] !== 'opp') out.push(ZL('先看对方、再想自己：顺序可以再调整一下。', 'Look at the opponent first, then at your own ideas.'));
    if (!has('cand')) out.push(ZL('没有列候选着法：只想到一步就走，容易错过更好的棋。', 'No candidate list: going with the first idea misses better moves.'));
    if (!has('safe')) out.push(ZL('走之前没有安全检查（走完以后，哪个子没保护？对方能将军或吃子吗？）。这一步只要 5 秒，能防住大部分漏看。', 'No blunder check (after the move, what’s undefended? any checks or captures for him?). Five seconds that prevent most oversights.'));
    if (rec.kind !== 'quiet' && !has('calc')) out.push(ZL('这一题有强迫着法（将军、吃子），需要第④步计算，他跳过了。', 'This position had forcing moves, so step ④ (calculation) was needed and he skipped it.'));
    if (rec.kind === 'quiet' && (has('calc') || rec.waste.deep)) out.push(ZL('这是安静局面，不需要深算：定好计划、比较两三步、安全检查，就可以走了。他的时间就是这样被用掉的。', 'Quiet position: no deep calculation needed. Plan, compare two or three moves, blunder check, play. This is where his clock goes.'));
    if (w >= 3) out.push(ZL(`多余的想法出现了 ${w} 次。把它们指给他看：哪一段可以省掉？`, `${w} wasted stretches. Point them out: which part could he skip?`));
    if (rec.used > rec.budget * 1000 * 1.5) out.push(ZL('超时很多。用“差不多就选安全的”：两步都不错时，选更安全的那步，别再比了。', 'Well over time. “Close enough? Pick the safe one”: when two moves are both fine, take the safer and stop comparing.'));
    if (!rec.prin && rec.kind === 'quiet') out.push(ZL('安静局面里没有说出任何棋理。问他：“这个局面兵形是什么样的？哪个子最差？”——计划就是从棋理里来的。', 'No principle named in a quiet position. Ask: “What’s the pawn structure? Which piece is worst?” Plans come from principles.'));
    if (!out.length) out.push(ZL('👍 流程完整，没有明显多余的想法。下次可以把时间再缩短一点。', '👍 Complete routine with no obvious waste. Try a shorter time next.'));
    return out;
  }
  function thHistory() {
    const H = prog.think.slice(-10).reverse();
    if (!H.length) return '';
    const n = prog.think.length, recent = prog.think.slice(-10);
    const rate = (k) => pct(recent.filter((r) => r.steps.includes(k)).length / recent.length);
    const avgW = (recent.reduce((a, r) => a + Object.values(r.waste).reduce((x, y) => x + y, 0), 0) / recent.length).toFixed(1);
    const prinRate = pct(recent.filter((r) => r.prin).length / recent.length);
    const onTime = pct(recent.filter((r) => r.used <= r.budget * 1000).length / recent.length);
    let h = `<h2>${ZL('最近的记录', 'Recent sessions')}</h2><p class="muted">${ZL(`一共练了 ${n} 次。最近 ${recent.length} 次：先看对方威胁 ${rate('opp')} · 列候选 ${rate('cand')} · 安全检查 ${rate('safe')} · 按时完成 ${onTime} · 自己说出棋理 ${prinRate} · 平均多余想法 ${avgW} 次`, `${n} sessions in all. Last ${recent.length}: threats first ${rate('opp')} · candidates ${rate('cand')} · blunder check ${rate('safe')} · on time ${onTime} · named a principle ${prinRate} · avg waste ${avgW}`)}</p>`;
    h += `<div class="tblwrap"><table class="tbl th-hist"><tr><th>${ZL('日期', 'Date')}</th><th>${ZL('类型', 'Type')}</th><th>${ZL('用时', 'Time')}</th><th>${ZL('说到的步骤', 'Steps said')}</th><th>💡</th><th>${ZL('多余', 'Waste')}</th><th>${ZL('结果', 'Result')}</th></tr>`;
    const KN = { tac: ZL('战术', 'Tactic'), quiet: ZL('安静', 'Quiet'), nb: ZL('错题', 'Own game') };
    for (const r of H) {
      const steps = TH_STEPS.map((s) => (r.steps.includes(s.k) ? s.zh[0] : '·')).join('');
      h += `<tr><td>${new Date(r.d).toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en', { month: 'numeric', day: 'numeric' })}</td><td>${KN[r.kind]}</td><td class="${r.used > r.budget * 1000 ? 'bad' : ''}">${mmss(r.used)} / ${mmss(r.budget * 1000)}</td><td class="mono">${steps}</td><td>${r.prin || 0}</td><td>${Object.values(r.waste).reduce((a, b) => a + b, 0)}</td><td>${r.ok == null ? '–' : r.ok ? '✅' : '❌'}</td></tr>`;
    }
    return h + '</table></div>';
  }
  function renderThink() {
    let h = `<h1>${ZL('出声思考：限时练习', 'Think aloud: timed drill')}</h1>`;
    if (th.phase === 'setup') {
      h += `<p>${ZL('看一个局面，<b>边想边把想的内容说出来</b>，时间到之前走出一步。爸爸不用懂棋：他每说到下面的一步，就点一下那个按钮（按他说的顺序点）；听到多余的想法，就点下面的红色按钮。做完以后，app 会告诉你们：他漏了哪一步、时间花在了哪里。', 'Look at a position and <b>say your thoughts out loud</b>, then make a move before time runs out. Dad doesn’t need to know chess: each time your child says one of the steps below, tap it (in the order he says them); tap a red button whenever you hear wasted thinking. Afterwards the app shows which steps he skipped and where the time went.')}</p>`;
      h += `<div class="box tip">${ZL('有三种局面混在一起：<b>有战术的</b>、<b>没有战术的安静局面</b>、<b>他自己输掉的棋</b>。他不知道这一题是哪一种，跟实战一样。安静局面里还在深算，就是浪费时间最多的地方。', 'Three kinds are mixed: <b>tactical</b>, <b>quiet (no tactic)</b>, and <b>his own lost games</b>. He doesn’t know which, just like a real game. Deep calculation in a quiet position is the biggest time sink.')}</div>`;
      const types = [['mix', ZL('混合（推荐）', 'Mixed (recommended)')], ['quiet', ZL('只要安静局面', 'Quiet only')], ['tac', ZL('只要战术', 'Tactics only')]];
      if (LESSONS['ev-notebook'] || LESSONS['el-notebook'] || LESSONS['ev-otb-notebook']) types.push(['nb', ZL('只要错题本', 'Own games only')]);
      h += `<div class="btns">${ZL('局面：', 'Positions: ')}${types.map(([k, l]) => `<button data-thtype="${k}" class="${th.type === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;
      h += `<div class="btns">${ZL('每步时间：', 'Time per move: ')}${[30, 60, 90, 120, 180].map((s) => `<button data-thbud="${s}" class="${th.budget === s ? 'on' : ''}">${s < 60 ? s + ZL(' 秒', 's') : s / 60 + ZL(' 分钟', ' min')}</button>`).join('')}</div>`;
      h += `<p class="muted">${ZL('参考：15+10 的快棋，平均每步大约 30–40 秒，关键的几步可以用 2–3 分钟。先从 90 秒开始，流程熟了再缩短。', 'Guide: in 15+10 rapid the average is ~30–40 s per move, with 2–3 min for a few critical moves. Start at 90 s and shorten once the routine is smooth.')}</p>`;
      h += `<div class="btns"><button class="pri big" data-thgo="1">▶ ${ZL('开始', 'Start')}</button></div>`;
      h += thHistory();
    } else {
      const P = th.pos, side = P.s.turn === 'w' ? ZL('白', 'White') : ZL('黑', 'Black');
      h += `<div class="th-top"><span class="th-side">${ZL(`轮到${side}走`, `${side} to move`)}${P.last ? ZL('（黄色是对方刚走的一步）', ' (yellow = his last move)') : ''}</span><span id="thClock" class="th-clock">${th.phase === 'done' ? mmss(th.rec.used) : ''}</span></div>`;
      h += `<div class="th-grid"><div>${miniBoard(th.cs, th.phase === 'run')}</div><div class="th-dad">`;
      if (th.phase === 'run') {
        h += `<div id="thNow" class="th-now"></div><div class="th-h">${ZL('爸爸：他说到哪一步就点哪一步（后面是这一步最多用几秒）', 'Dad: tap each step as he says it (max seconds per step)')}</div><div class="th-steps">`;
        h += TH_STEPS.map((s) => { const n = th.log.filter((x) => x.k === s.k).length; return `<button data-thstep="${s.k}" class="${n ? 'on' : ''}">${T(s)} <i>≤${secs(s.f * th.budget)}${ZL('秒', 's')}</i>${n ? ` <small>${mmss(th.log.find((x) => x.k === s.k).t)}</small>` : ''}</button>`; }).join('');
        h += `</div><div class="th-good"><button data-thprin="1">💡 ${ZL('他自己说出了一条棋理', 'He named a principle himself')}${th.prin ? ` <b>×${th.prin}</b>` : ''}</button></div>`;
        h += `<div class="th-h">${ZL('听到多余的想法就点', 'Tap when you hear wasted thinking')}</div><div class="th-waste">`;
        h += TH_WASTE.map((w) => `<button data-thwaste="${w.k}">${T(w)}${th.waste[w.k] ? ` <b>×${th.waste[w.k]}</b>` : ''}</button>`).join('');
        h += `</div><p class="muted">${ZL('双方都没有将军、吃子、威胁可走 → 是安静局面，<b>跳过④</b>，做完⑤检查就走棋。他想好了，就在棋盘上走出那一步，计时自动停止。', 'No checks, captures or threats for either side → quiet position: <b>skip ④</b>, do the ⑤ check and move. When he decides, he plays the move on the board and the clock stops.')}</p><div class="btns"><button data-thstop="1">${ZL('不走了，直接看结果', 'Stop and see result')}</button></div>`;
      } else {
        const r = th.rec;
        h += `<div class="th-res"><div class="th-h">${ZL('思考流程（按他说的顺序）', 'His thinking, in order')}</div><ol class="th-flow">`;
        if (!th.log.length) h += `<li class="muted">${ZL('（没有点任何步骤）', '(no steps tapped)')}</li>`;
        th.log.forEach((x) => { if (x.k === 'prin') { h += `<li class="g"><span class="mono">${mmss(x.t)}</span> 💡 ${ZL('自己说出了一条棋理', 'named a principle himself')}</li>`; return; } const s = TH_STEPS.find((y) => y.k === x.k), w = TH_WASTE.find((y) => y.k === x.k); h += `<li class="${w ? 'w' : ''}"><span class="mono">${mmss(x.t)}</span> ${w ? '✗ ' : ''}${T(s || w)}</li>`; });
        h += `<li><span class="mono">${mmss(r.used)}</span> ${r.played ? ZL(`走了 <b>${esc(r.played)}</b>`, `played <b>${esc(r.played)}</b>`) : ZL('没有走', 'no move')}</li></ol>`;
        // 每一步实际用了几秒（从上一次点按钮到这一次），和时间表比
        let prev = 0; const dur = [];
        th.log.forEach((x) => { const s = TH_STEPS.find((y) => y.k === x.k); if (s && !dur.some((d) => d.s === s)) dur.push({ s, sec: (x.t - prev) / 1000 }); prev = x.t; });
        if (dur.length) {
          h += `<div class="th-h">${ZL('每一步用了多久', 'Time per step')}</div><div class="th-dur">`;
          for (const d of dur) { const lim = secs(d.s.f * r.budget), over = d.sec > lim * 1.5; h += `<div class="${over ? 'bad' : ''}"><span>${T(d.s)}</span><b>${Math.round(d.sec)}${ZL('秒', 's')}</b><small>/ ${lim}${ZL('秒', 's')}${over ? ZL(' 太久', ' too long') : ''}</small></div>`; }
          h += `<div class="last"><span>${ZL('最后一步到走棋', 'Last step → move')}</span><b>${Math.round((r.used - prev) / 1000)}${ZL('秒', 's')}</b></div></div>`;
        }
        const missed = TH_STEPS.filter((s) => !r.steps.includes(s.k) && !(s.k === 'calc' && r.kind === 'quiet'));
        if (missed.length) h += `<p>${ZL('漏掉的步骤：', 'Skipped: ')}${missed.map((s) => `<span class="th-miss">${T(s)}</span>`).join(' ')}</p>`;
        h += `<p>${ZL('用时', 'Time')} <b class="${r.used > r.budget * 1000 ? 'bad' : ''}">${mmss(r.used)}</b> / ${mmss(r.budget * 1000)}</p>`;
        const best = P.best.join(ZL('、', ', '));
        if (P.kind === 'quiet') h += `<p>${ZL('这是<b>安静局面</b>（没有战术）。课里演示的计划走法：', 'This was a <b>quiet position</b> (no tactic). The lesson’s plan move: ')}<b>${esc(best)}</b>。${P.ref}${P.lid ? ` <a href="#${P.lid}">${ZL('看那一课', 'See the lesson')} →</a>` : ''}</p><p class="muted">${ZL('安静局面里，走一步合理的计划着法就够了，不一定要和推荐的一样。', 'In a quiet position any sensible plan move is fine; it needn’t match.')}</p>`;
        else h += `<p>${r.ok ? '✅ ' : '❌ '}${P.kind === 'tac' ? ZL('这一题<b>有战术</b>。', 'This one <b>had a tactic</b>. ') : ZL('这是<b>他自己输掉的棋</b>。', 'This was <b>from his own lost game</b>. ')}${ZL('最好的一步：', 'Best move: ')}<b>${esc(best)}</b>${P.url ? ` · <a href="${P.url}" target="_blank" rel="noopener">${P.ref}</a>` : P.lid ? ` · <a href="#${P.lid}">${ZL('错题本', 'Notebook')}</a>` : ''}</p>`;
        h += `<div class="box key"><ul>${thAdvice(r).map((x) => `<li>${x}</li>`).join('')}</ul></div>`;
        h += `<div class="btns"><button class="pri" data-thgo="1">${ZL('下一题', 'Next position')} →</button><button data-thset="1">${ZL('改设置 / 看记录', 'Settings / history')}</button></div>`;
        h += '</div>';
      }
      h += '</div></div>';
    }
    $('#lesson').innerHTML = h;
    if (th.phase === 'run') thTick();
    if (st.fromToday) todayBar();
  }
  function thClick(e) {
    const ty = e.target.closest('[data-thtype]'); if (ty) { th.type = prog.thinkType = ty.dataset.thtype; saveProg(); renderThink(); return true; }
    const bd = e.target.closest('[data-thbud]'); if (bd) { th.budget = prog.thinkBudget = +bd.dataset.thbud; saveProg(); renderThink(); return true; }
    if (e.target.closest('[data-thgo]')) { thStart(); return true; }
    if (e.target.closest('[data-thset]')) { th.phase = 'setup'; renderThink(); return true; }
    if (th.phase !== 'run') return false;
    const sp = e.target.closest('[data-thstep]'); if (sp) { th.log.push({ k: sp.dataset.thstep, t: thNow() }); renderThink(); return true; }
    if (e.target.closest('[data-thprin]')) { th.prin = (th.prin || 0) + 1; th.log.push({ k: 'prin', t: thNow() }); renderThink(); return true; }
    const wb = e.target.closest('[data-thwaste]'); if (wb) { const k = wb.dataset.thwaste; th.waste[k] = (th.waste[k] || 0) + 1; th.log.push({ k, t: thNow() }); renderThink(); return true; }
    if (e.target.closest('[data-thstop]')) { thFinish(null); return true; }
    const sq = e.target.closest('[data-msq]');
    if (sq) { const mv = tapSquare(th.cs, +sq.dataset.msq); if (mv) thFinish(mv.san); else renderThink(); return true; }
    return false;
  }
  // 小棋盘上点子走棋：先点自己的子，再点目标格；走成一步就返回这步棋
  function tapSquare(cs, sq) {
    const hit = cs.targets.filter((x) => x.to === sq);
    if (hit.length) {
      const m = hit.find((x) => !x.promo || x.promo.toLowerCase() === 'q') || hit[0];
      const san = E.san(cs.s, m), before = cs.s;
      cs.s = E.makeMove(cs.s, m); cs.last = m; cs.sel = -1; cs.targets = [];
      return { m, san, before, after: cs.s };
    }
    const p = cs.s.b[sq];
    if (p && (p === p.toUpperCase() ? 'w' : 'b') === cs.s.turn) { cs.sel = sq; cs.targets = E.legalMoves(cs.s).filter((x) => x.from === sq); }
    else { cs.sel = -1; cs.targets = []; }
    return null;
  }


  // 赛前热身题：8 道简单的战术题，只为了让眼睛进入状态
  LESSONS['pz-warmup'] = {
    title: { zh: '赛前热身：8 道简单题', en: 'Pre-game warm-up: 8 easy puzzles' }, node: { zh: '赛前热身', en: 'Warm-up' },
    blocks: [
      { t: 'p', html: { zh: '比赛前做几道<b>简单</b>的题：目的不是练难题，而是让眼睛先“找将军、吃子、威胁”，带着信心上场。做得快、做得对就好。', en: 'A few <b>easy</b> puzzles before the game: not hard training, just getting the eyes looking for checks, captures and threats, and going in confident.' } },
      { t: 'trainer', kind: 'puzzle', themes: ['mateIn1', 'hangingPiece', 'fork', 'pin', 'skewer', 'mateIn2'], maxRating: 1500, title: { zh: '热身题', en: 'Warm-up' } },
    ],
    cards: [],
  };
  // 计划卡后面接“大师范例对局”
  if (window.MASTERS) for (const [root, lid] of [['catalan', 'pc-catalan'], ['carokann', 'pc-carokann'], ['kan', 'pc-kan'], ['french', 'pc-french']]) if (LESSONS[lid]) LESSONS[lid].blocks.push({ t: 'tip', html: { zh: `🏆 <b>看大师怎么下</b>：<a href="#masters" data-mopen="${root}">大师开局库 · 范例对局 · 猜着法 →</a>`, en: `🏆 <b>See how masters play it</b>: <a href="#masters" data-mopen="${root}">master library · model games · guess the move →</a>` } });
  for (const lid of ['ev-time', 'p-routine', 'p-think']) if (LESSONS[lid]) LESSONS[lid].blocks.push({ t: 'tip', html: { zh: '⏱ <b>练起来</b>：<a href="#think">出声思考限时练习 →</a> 边想边说，爸爸按顺序点他说到的步骤，每一步都有时间，看他漏了哪一步、时间花在了哪里。', en: '⏱ <b>Practise it</b>: <a href="#think">timed think-aloud drill →</a> The player thinks out loud, Dad taps each step he says; every step has a time limit, showing what he skipped and where the time went.' } });

  /* ---------- 赛后复盘：先自己想、再开引擎，填一张固定格式的复盘表；可以复制给老师 ---------- */
  prog.reviews = prog.reviews || [];
  const PG_TYPES = [
    ['threat', '漏看对方威胁', 'Missed his threat'], ['hang', '子走到被吃的地方 / 数错', 'Hung a piece / miscounted'], ['calc', '计算错了', 'Miscalculated'],
    ['plan', '没有计划 / 计划不对', 'No plan / wrong plan'], ['convert', '赢棋没赢下来', 'Failed to convert'], ['endgame', '残局技术', 'Endgame technique'],
    ['opening', '开局不熟', 'Opening knowledge'], ['time', '时间紧张', 'Time trouble'], ['mood', '着急 / 心态', 'Rushed / mindset'],
  ];
  // “看到了，还是这样走”：原因不同，练法也不同
  const PG_WHY = [
    ['calc', '算了，但算错了，以为没事', 'Calculated it but got it wrong', '计算的问题：做“计算”谜题，算完用一句话说出结论，并且“假设对方走最好的棋”。', 'A calculation issue: do calculation puzzles, state the conclusion in one sentence, and assume his best reply.'],
    ['hope', '以为对方不会走 / 看不到', 'Hoped he wouldn’t see it', '“希望棋”：每一步都假设对方走最好的棋。对方看不到的棋，不能当作计划。', '“Hope chess”: always assume the best reply. A move he might miss is not a plan.'],
    ['rush', '着急，想快点走', 'Rushed, wanted to move', '冲动的问题：想好了先停 5 秒，做“5 秒检查”再落子；可以把手放在腿上再想。', 'An impulse issue: once decided, pause 5 seconds and do the safety check; sit on your hands.'],
    ['time', '时间不够了', 'Short of time', '时间管理的问题：看“时间口诀”和第 20、30 步的检查点；前面少用时间。', 'A clock issue: see the clock rhyme and the move-20/30 checkpoints; spend less earlier.'],
    ['greed', '太想赢 / 贪多吃', 'Too greedy / wanted more', '领先时的问题：先看对方的反击，再简化（“赢棋口诀”）。', 'A when-ahead issue: check counterplay first, then simplify (the “winning” rhyme).'],
    ['noalt', '找不到别的好棋', 'Couldn’t find anything better', '候选不够：第③步至少列 2–3 个候选，包括防守的棋和安静的棋。', 'Too few candidates: list at least 2–3 in step ③, including defensive and quiet moves.'],
    ['fear', '被对方吓到了 / 心里慌', 'Scared / nervous', '心态的问题：先确认威胁是不是真的（数一数），不要被假威胁吓到。', 'A mindset issue: check whether the threat is real (count) before reacting to it.'],
    ['lazy', '懒得再算一遍 / 觉得差不多', 'Didn’t bother to check again', '习惯的问题：关键时刻（对方有威胁、要换子）必须做完五步，不能跳。', 'A habit issue: at critical moments run all five steps; no skipping.'],
  ];
  // 问老师的问题模板：都要写出第几步、自己的想法，并问“为什么 / 怎么做”
  const PG_ASK = [
    ['判断：第 __ 步我觉得 __ 好，引擎说 __ 好。为什么 __ 更好？我漏看了什么？', 'Judgement: on move __ I thought __ was good; the engine says __. Why is it better? What did I miss?'],
    ['计划：开局走完（第 __ 步）以后，这个局面我应该定什么计划？我当时想的是 __。', 'Plan: after the opening (move __), what plan should I have? I was thinking __.'],
    ['选择：第 __ 步我在 __ 和 __ 之间犹豫了 __ 分钟。怎么更快地决定？', 'Choice: on move __ I spent __ minutes deciding between __ and __. How do I decide faster?'],
    ['开局：对方第 __ 步走了 __，我走了 __。这里更好的应对是什么？为什么？', 'Opening: on move __ he played __ and I replied __. What’s the better answer, and why?'],
    ['残局：第 __ 步换成这个残局对吗？这个残局应该怎么下？', 'Endgame: was trading into this ending on move __ right? How should it be played?'],
    ['习惯：我总是 __（例如：看到了还是走、时间不够）。有什么练习方法？', 'Habit: I keep __ (e.g. playing moves I know are risky, running short of time). How should I practise?'],
  ];
  const pgWhy = (k) => PG_WHY.find((x) => x[0] === k);
  const pgT = (k) => { const x = PG_TYPES.find((y) => y[0] === k); return x ? (lang === 'zh' ? x[1] : x[2]) : ''; };
  const pg = { edit: null };
  // 高质量复盘的七条标准（保存后打分）
  const PG_Q = [
    ['mine', '每个关键时刻都写了“我当时想了什么”（开引擎之前写）', 'Every key moment has “what I thought” (written before the engine)',
      '博特温尼克、德沃列茨基和尤苏波夫都要求学生<b>先自己分析、写下来</b>，再看别人的意见（现在就是引擎）。先开引擎只能看到“正确答案”，看不到自己的想法哪里断了。学习研究里也一样：先自己尝试回答再看答案（“生成效应”），记得更牢。', 'Botvinnik, Dvoretsky and Yusupov all had students <b>analyse and write it down first</b>, before outside opinion (today: the engine). Engine-first shows only the answer, not where your own thinking broke. Learning research agrees: attempting an answer before seeing it (the generation effect) makes it stick.'],
    ['why', '写的是“为什么错”（错误类型），不只是“应该走哪步”', 'Says WHY it went wrong (error type), not just the right move',
      '“应该走 Nf5”只对这一盘有用；“我漏看了对方的威胁”下一盘还用得上。德沃列茨基的训练方法就是先找出学生<b>反复出现的错误类型</b>，再针对它练。这也是“刻意练习”（艾利克森）的前提：先知道具体弱点。', '“Nf5 was better” helps only this game; “I missed his threat” helps the next one. Dvoretsky’s method starts by finding a student’s <b>recurring error types</b>, then training them. That’s also the precondition for deliberate practice (Ericsson): a specific weakness.'],
    ['pr', '每个错误都连到一条棋理或口诀', 'Every mistake is linked to a principle or rhyme',
      '具体的错误要和一般的规律连起来，下次在别的局面里才认得出（这就是“举一反三”）。德格鲁特等人对大师的研究发现：高手靠的是把局面和熟悉的模式连起来。', 'Linking a concrete mistake to a general rule is what lets you recognise it in a different position next time. De Groot’s studies of masters found strong players rely on connecting positions to familiar patterns.'],
    ['opp', '至少一个关键时刻写了对方的想法或对方的威胁', 'At least one moment notes the opponent’s idea or threat',
      '尼姆佐维奇和德沃列茨基都把“预防”（先想对方要干什么）当作最重要的习惯之一。我们分析过的实战对局里，漏看对方威胁正是一大类大错。复盘时只看自己，就练不到这个习惯。', 'Nimzowitsch and Dvoretsky treat prophylaxis (asking what the opponent wants) as a key habit, and missed threats are a big category in the real games we analysed. A review that only looks at your own moves never trains it.'],
    ['good', '写了一条自己下得好的地方', 'Names one thing done well',
      '博特温尼克强调复盘要<b>客观</b>：好的和坏的都要看。找到做对的地方，才知道哪些习惯要保持；只记错误，孩子容易泄气，复盘就坚持不下去。', 'Botvinnik stressed <b>objective</b> self-review: the good as well as the bad. Knowing what went right tells you which habits to keep, and a list of only mistakes is discouraging enough that kids stop reviewing.'],
    ['act', '一句话教训是下次能做的动作（不是“要小心”）', 'The lesson is an action for next time (not just “be careful”)',
      '心理学研究（戈尔维策的“如果…就…”计划）发现：“如果对方走完，我就先问他想干什么”这样具体的计划，比“要小心”这样的愿望有效得多。', 'Research on implementation intentions (Gollwitzer): a concrete “if he moves, I first ask what he wants” works far better than a wish like “be careful”.'],
    ['sawwhy', '“看到了还是走了”的地方，写清楚了当时为什么还是这样走', 'Where he saw it and played anyway, explains why',
      '“没看到”和“看到了还走”是两种不同的问题：前者要练视野和战术，后者是做决定的习惯（希望对方看不到、着急、贪）。海斯曼把“希望对方看不到”叫做“希望棋”。不分开，就会练错方向。', '“Didn’t see it” and “saw it but played it anyway” are different problems: the first needs vision and tactics, the second is a decision habit (hoping he misses it, rushing, greed). Heisman calls the hoping kind “hope chess”. Without separating them you train the wrong thing.'],
  ];
  function pgScore(r) {
    const ms = r.moments.filter((m) => m.move || m.mine || m.engine);
    const ok = {
      mine: ms.length >= 2 && ms.every((m) => (m.mine || '').trim().length >= 6),
      why: ms.length >= 1 && ms.every((m) => m.type),
      pr: ms.length >= 1 && ms.every((m) => (m.pr || '').trim()),
      opp: ms.some((m) => /他|对方|对手|威胁|opponent|threat|he /i.test((m.mine || '') + (m.engine || ''))),
      good: (r.good || '').trim().length >= 4,
      sawwhy: ms.every((m) => !(m.saw === 'yes' || m.saw === 'half') || (m.why && (m.whyText || '').trim().length >= 4)),
      act: (r.lesson || '').trim().length >= 8 && !/^(要|下次)?(更)?小心|^be careful/i.test((r.lesson || '').trim()),
    };
    return { ok, n: Object.values(ok).filter(Boolean).length };
  }
  const blankReview = () => ({ goals: (prog.gameGoals && window.SRS.dayNum(Date.now()) - prog.gameGoals.d <= 1 ? prog.gameGoals.items : []).map((g) => ({ g, done: null })), id: Date.now(), date: new Date().toISOString().slice(0, 10), event: '', opp: '', color: 'w', result: '', opening: '', book: '', link: '', clock: '', moments: [{}, {}, {}], good: '', lesson: '', rhyme: '', ask: '' });
  function pgText(r) {
    const L1 = [];
    const res = { '1': ZL('赢', 'win'), '0.5': ZL('和', 'draw'), '0': ZL('输', 'loss') }[r.result] || '';
    L1.push(`${r.date} ${r.event || ''} ${ZL('对', 'vs')} ${r.opp || '?'}（${r.color === 'w' ? ZL('执白', 'White') : ZL('执黑', 'Black')}，${res}）`);
    if (r.link) L1.push(r.link);
    if (r.opening) L1.push(`${ZL('开局', 'Opening')}：${r.opening}${r.book ? ZL(`（准备走到第 ${r.book} 步）`, ` (prep to move ${r.book})`) : ''}`);
    if (r.clock) L1.push(`${ZL('用时', 'Clock')}：${r.clock}`);
    if (r.firstMine) L1.push(`${ZL('我自己找的第一个错', 'My first-mistake guess')}：${ZL('第', 'move ')} ${r.firstMine} ${ZL('步', '')}${r.firstWhy ? '（' + r.firstWhy + '）' : ''}${r.firstEngine ? ` · ${ZL('引擎', 'engine')}：${r.firstEngine}` : ''}`);
    r.moments.forEach((m, i) => {
      if (!m.move && !m.mine) return;
      L1.push('', `${ZL('关键时刻', 'Key moment')} ${i + 1}${m.move ? ZL(`（第 ${m.move} 步）`, ` (move ${m.move})`) : ''}${m.type ? ' · ' + pgT(m.type) : ''}`);
      if (m.mine) L1.push(`  ${ZL('我当时想', 'My thinking')}：${m.mine}`);
      if (m.saw) L1.push(`  ${ZL('当时看到问题了吗', 'Saw the problem?')}：${{ no: ZL('没看到', 'no'), yes: ZL('看到了，还是走了', 'saw it, played anyway'), half: ZL('隐约觉得不对', 'sensed something') }[m.saw]}${m.why ? ' · ' + ZL(pgWhy(m.why)[1], pgWhy(m.why)[2]) : ''}${m.whyText ? ' · ' + m.whyText : ''}`);
      if (m.engine) L1.push(`  ${ZL('引擎说', 'Engine')}：${m.engine}`);
      if (m.pr) L1.push(`  ${ZL('相关棋理', 'Principle')}：${m.pr}`);
      if (m.teacher) L1.push(`  ${ZL('老师说', 'Teacher')}：${m.teacher}`);
    });
    if (r.good) L1.push('', `${ZL('下得好的地方', 'What went well')}：${r.good}`);
    if (r.lesson) L1.push(`${ZL('一句话教训', 'Lesson in one line')}：${r.lesson}`);
    if (r.rhyme) L1.push(`${ZL('下次想起哪一句口诀', 'Rhyme to recall next time')}：${r.rhyme}`);
    if (r.ask) L1.push('', `${ZL('想问老师', 'Questions for the teacher')}：${r.ask}`);
    if (r.teacherAll) L1.push(`${ZL('老师的建议', 'Teacher’s advice')}：${r.teacherAll}`);
    return L1.join('\n');
  }
  // 自己找的第一个错和引擎的比较：差 1 步以内算找到了
  const pgFirstHit = (r) => { const a = parseInt(r.firstMine, 10), b = parseInt(r.firstEngine, 10); return a && b ? Math.abs(a - b) <= 1 : null; };
  function pgFirstMsg(r) {
    const hit = pgFirstHit(r); if (hit === null) return '';
    return hit ? `<div class="fb good">✅ ${ZL('找对了！你自己找到的第一个错和引擎一样（差 1 步以内）。', 'Found it! Your first mistake matches the engine (within one move).')}</div>` : `<div class="fb info">${ZL(`你找的是第 ${esc(r.firstMine)} 步，引擎说是第 ${esc(r.firstEngine)} 步。${+r.firstEngine < +r.firstMine ? '真正的问题比你感觉到的<b>更早</b>：看看那一步之后，局面是怎么一点点变坏的。' : '你找的那一步其实还可以，问题出在<b>后面</b>：看看引擎说的那一步漏了什么。'}`, `You picked move ${esc(r.firstMine)}; the engine says ${esc(r.firstEngine)}. ${+r.firstEngine < +r.firstMine ? 'The real problem started <b>earlier</b> than you felt: see how things slowly got worse from there.' : 'Your move was actually fine; the problem came <b>later</b>: see what the engine’s move missed.'}`)}</div>`;
  }
  function renderPostgame() {
    let h = `<h1>${ZL('赛后复盘', 'Post-game review')}</h1>`;
    h += `<div class="box key">${ZL('<b>复盘流程（每盘慢棋和线下比赛都做，同一张表分三轮填）</b><table class="tbl pgflow"><tr><th>什么时候</th><th>做什么</th><th>多久</th></tr><tr><td>当天，赛后一两个小时内</td><td><b>① 自己复盘（不开引擎）</b>：在 chess.com 输入棋谱（关掉引擎），找 2–3 个关键时刻，写下当时的想法、当时看到问题没有。</td><td>15 分钟</td></tr><tr><td>当天或第二天</td><td><b>② 开引擎对照</b>：找第一个错；填引擎的意见、错误类型、相关棋理；写一句话教训；贴上 FEN 和好棋，这个局面就会进“复习”。</td><td>10 分钟</td></tr><tr><td>需要时（每月 1–2 盘）</td><td><b>③ 老师点评</b>：至少写一个问题，复制发给老师；老师讲完，把新的东西写在“老师说”里。</td><td>5 分钟</td></tr><tr><td>自动</td><td>复盘过的局面几天后、几周后在“复习”里再考一次。</td><td>–</td></tr><tr><td>每个月</td><td>看下面的“最常见的错误”和“看到了还走”，定下个月练什么。</td><td>10 分钟</td></tr></table>', '<b>Review flow (every slow or OTB game; one form, three rounds)</b><table class="tbl pgflow"><tr><th>When</th><th>What</th><th>Time</th></tr><tr><td>Same day, within an hour or two</td><td><b>① Own review (engine off)</b>: enter the game on chess.com with the engine off; pick 2–3 key moments; write what you thought and whether you saw the problem.</td><td>15 min</td></tr><tr><td>Same day or next</td><td><b>② Engine check</b>: find the first mistake; add the engine’s view, error type, principle; a one-line lesson; paste FEN and best move so it joins Review.</td><td>10 min</td></tr><tr><td>When needed (1–2 games a month)</td><td><b>③ Teacher</b>: write at least one question, copy it to the teacher; afterwards note what’s new under “Teacher says”.</td><td>5 min</td></tr><tr><td>Automatic</td><td>Reviewed positions come back in Review days and weeks later.</td><td>–</td></tr><tr><td>Monthly</td><td>Check “most common errors” and “saw it, played anyway” below to pick next month’s focus.</td><td>10 min</td></tr></table>')}</div>`;
    h += `<details class="pgq"><summary>${ZL('✅ 怎样才算高质量的复盘（七条标准）', '✅ What makes a high-quality review (seven standards)')}</summary><ol class="pgqlist">${PG_Q.map(([, z, e, wz, we]) => `<li><b>${ZL(z, e)}</b><div class="muted">${ZL('为什么：', 'Why: ')}${ZL(wz, we)}</div></li>`).join('')}</ol><p class="muted">${ZL('这七条不是某一本书里的“官方标准”，是把这些教练和研究的做法整理成可以检查的条目。', 'These seven aren’t an “official standard” from one book; they turn these coaches’ and researchers’ practices into checkable items.')}</p><p class="muted">${ZL('关键时刻怎么找：引擎标出的最大的错 + 自己觉得最难、想得最久的地方。大错往往在<b>早几步</b>就开始了（转折点），不要只看最后丢子的那一步。教训要写成动作：不写“要小心”，写“对方走完先问他想干什么”“领先时先换子”。', 'Finding key moments: the engine’s biggest error + where you found it hardest or thought longest. The real turning point is often <b>a few moves earlier</b> than the piece that dropped. Write lessons as actions: not “be careful” but “after his move, ask what he wants” or “when ahead, trade pieces”.')}</p></details>`;
    h += `<details class="pgq"><summary>${ZL('🔎 为什么要“找第一错”', '🔎 Why look for the first mistake')}</summary><p>${ZL('一盘输棋里常常有好几个错，但它们不一样重要。<b>第一个错</b>是局面从“还行”变成“变坏”的那一步（转折点）；后面的错多半是它的结果：局面已经难受、心里着急、时间也不够了，越走越乱。<br>① <b>价值最大</b>：如果第一个错没犯，后面那些错根本不会出现。<br>② <b>原因最真实</b>：犯第一个错时还很冷静，所以它反映的是真正的弱点（漏看、计划、残局知识），而不是慌乱。<br>③ <b>最容易找到规律</b>：每盘只记一个错，几盘以后就能看出同一类错反复出现，那就是要练的东西。<br>注意：第一个错不一定是丢子的那一步，常常早几步就开始了。开引擎时，看胜率曲线<b>第一次明显往下掉</b>的地方。', 'A lost game usually has several mistakes, but they are not equally important. The <b>first one</b> is where the position turned from fine to bad (the turning point); later mistakes are mostly its consequences: a worse position, nerves, less time, so things snowball.<br>① <b>Most valuable</b>: without the first mistake, the later ones never happen.<br>② <b>Most honest</b>: he was still calm, so it shows a real weakness (oversight, plan, endgame knowledge), not panic.<br>③ <b>Easiest to find patterns</b>: one mistake per game, and after a few games the repeating type stands out; that is what to train.<br>Note: the first mistake is often a few moves before the piece actually dropped. With the engine on, look for where the evaluation graph <b>first clearly drops</b>.')}</p></details>`;
    h += `<details class="pgq"><summary>${ZL('🎯 怎么知道他真的学会了（四个层次）', '🎯 How to know it is really learned (four levels)')}</summary><ol><li>${ZL('<b>讲得出</b>：能用自己的话把这个错误和对应的棋理讲给爸爸听（课后的“讲给爸爸听”★）。', '<b>Can explain</b>: tells Dad the mistake and the principle in his own words (the ★ “explain to Dad”).')}</li><li>${ZL('<b>认得出</b>：一周、一个月以后再看到这个局面，还能走对（下面每个关键时刻贴上 FEN 和引擎的好棋，它就会进“复习”，按遗忘曲线再考他）。', '<b>Recognises it</b>: finds the right move in the same position a week and a month later (paste the FEN and engine move below and it joins Review on the forgetting curve).')}</li><li>${ZL('<b>用得上</b>：在没有提示的局面里自己想到它：出声思考练习里的 💡“自己说出了一条棋理”。', '<b>Uses it unprompted</b>: brings it up in unlabelled positions: the 💡 “named a principle himself” in the think-aloud drill.')}</li><li>${ZL('<b>不再犯</b>：同一类错误在后面的复盘里越来越少（下面的“最常见的错误”），每 1–2 个月重新跑一次对局分析，看那一类大失误的比例有没有降下来。', '<b>Stops recurring</b>: that error type shrinks in later reviews (“most common errors” below); every 1–2 months re-run the game analysis to see if its share of big mistakes falls.')}</li></ol></details>`;
    if (pg.edit) {
      const r = pg.edit, v = (x) => esc(x || '');
      const inp = (k, ph, w) => `<input data-pgf="${k}" value="${v(r[k])}" placeholder="${ph}" ${w ? `style="width:${w}"` : ''}>`;
      h += `<div class="pgform"><div class="pgrow">${inp('date', 'YYYY-MM-DD', '9em')}${inp('event', ZL('比赛名称', 'Event'))}${inp('opp', ZL('对手', 'Opponent'))}</div>`;
      h += `<div class="pgrow"><select data-pgf="color"><option value="w" ${r.color === 'w' ? 'selected' : ''}>${ZL('执白', 'White')}</option><option value="b" ${r.color === 'b' ? 'selected' : ''}>${ZL('执黑', 'Black')}</option></select><select data-pgf="result"><option value="">${ZL('结果', 'Result')}</option>${[['1', ZL('赢', 'Win')], ['0.5', ZL('和', 'Draw')], ['0', ZL('输', 'Loss')]].map(([x, l]) => `<option value="${x}" ${r.result === x ? 'selected' : ''}>${l}</option>`).join('')}</select>${inp('opening', ZL('开局（例如：卡塔兰，封闭变化）', 'Opening (e.g. Catalan, closed)'))}${inp('book', ZL('准备走到第几步', 'Prep to move #'), '9em')}</div>`;
      h += `<div class="pgrow">${inp('link', ZL('chess.com 棋谱链接', 'chess.com game link'))}${inp('clock', ZL('用时：最长想了几分钟、在第几步；最后剩多少时间', 'Clock: longest think and where; time left at the end'))}</div>`;
      // 三轮：① 自己复盘（不开引擎）→ ② 开引擎对照 → ③ 老师点评。② 要等 ① 写完才出现，保证先自己想。
      const stg = r.stage || 1;
      const STEPS = [ZL('① 自己复盘（不开引擎）', '① Own review (engine off)'), ZL('② 开引擎对照', '② Engine check'), ZL('③ 老师点评（需要时）', '③ Teacher (when needed)')];
      h += `<div class="pgsteps">${STEPS.map((t2, i) => `<span class="${i + 1 < stg ? 'done' : i + 1 === stg ? 'on' : ''}">${i + 1 < stg ? '✓ ' : ''}${t2}</span>`).join('')}</div>`;
      if (stg === 1) h += `<div class="fb info">${ZL('第一轮<b>不要开引擎</b>：在 chess.com 输入棋谱时把引擎关掉。找 2–3 个关键时刻（自己觉得难、想得久、或者局面变坏的地方），写下当时的想法。', 'Round one: <b>engine off</b> (turn it off when entering the game on chess.com). Pick 2–3 key moments (hard, long thinks, or where things turned bad) and write what you thought.')}</div>`;
      if (stg === 2) h += `<div class="fb info">${ZL('第二轮：现在开引擎。先找<b>第一个错</b>（评分第一次明显往下掉的地方，可能比你选的关键时刻更早），每个时刻填上引擎的意见、错误类型和相关棋理。', 'Round two: engine on. First find the <b>first mistake</b> (where the evaluation first clearly drops, maybe earlier than your moments); fill in the engine’s view, error type and principle for each.')}</div>`;
      if (stg === 3) h += `<div class="fb info">${ZL('第三轮（需要时）：点“复制给老师”发过去；老师讲完以后，把新的东西写在“老师说”里，再更新一句话教训。', 'Round three (when needed): tap “Copy for teacher” and send it; after the teacher answers, write what’s new under “Teacher says” and update the lesson.')}</div>`;
      if ((r.goals || []).length) h += `<div class="pgm"><b>🎯 ${ZL('赛前定的目标，做到了吗？', 'Your pre-game goals: did you do them?')}</b>${r.goals.map((x, i) => `<div class="pgrow"><span style="flex:1">${esc(x.g)}</span><button data-pggoal="${i}|1" class="${x.done === true ? 'on' : ''}">✅ ${ZL('做到了', 'Yes')}</button><button data-pggoal="${i}|0" class="${x.done === false ? 'on' : ''}">❌ ${ZL('没做到', 'No')}</button></div>`).join('')}</div>`;
      // 贴上 chess.com 的 PGN：棋盘上点着法，自动填第几步和局面
      h += `<div class="pgm"><b>♟ ${ZL('贴上这盘棋（可选，推荐）', 'Paste the game (optional, recommended)')}</b><div class="muted">${ZL('chess.com 对局页 → 分享 → PGN → 复制，贴到下面。贴好以后，在棋盘上点着法，就能直接设成“关键时刻”或“第一个错”，不用自己抄 FEN。', 'chess.com game → Share → PGN → copy, paste below. Then tap moves on the board to set key moments or the first mistake, without copying FENs.')}</div><textarea data-pgf="pgn" data-pgre="1" rows="2" placeholder="${ZL('[Event ...] 1. d4 Nf6 2. c4 ...', '[Event ...] 1. d4 Nf6 2. c4 ...')}">${v(r.pgn)}</textarea>`;
      if ((r.pgn || '').trim()) {
        const G = readPgn(r.pgn);
        if (!G.sans.length) h += `<div class="fb bad">${ZL('读不出着法：检查一下 PGN 有没有复制完整。', 'No moves found: check the PGN was copied completely.')}</div>`;
        else {
          const view = Math.max(0, Math.min(G.sans.length - 1, r.view == null ? G.sans.length - 1 : r.view));
          const st0 = G.states[view], fm = +E.toFEN(G.states[0]).split(' ')[5] || 1, startW = G.states[0].turn === 'w';
          const moveNo = (i) => fm + Math.floor((i + (startW ? 0 : 1)) / 2);
          const cs = { s: st0, flip: r.color === 'b', marks: {}, last: view ? null : null };
          const nm = G.states.slice(0, 1).length && null;
          h += `<div class="mgrid"><div>${miniBoard(cs, false)}<div class="btns"><button data-pgview="${view - 1}">◀</button><button data-pgview="${view + 1}">▶</button></div></div><div>`;
          h += `<p>${ZL(`第 ${moveNo(view)} 步，${st0.turn === 'w' ? '白方' : '黑方'}要走：实际走了 <b>${esc(G.sans[view])}</b>`, `Move ${moveNo(view)}, ${st0.turn === 'w' ? 'White' : 'Black'} to play: actually played <b>${esc(G.sans[view])}</b>`)}</p>`;
          h += `<div class="btns"><button class="pri" data-pgmark="${view}">📌 ${ZL('设为关键时刻', 'Mark as key moment')}</button>${stg === 1 ? `<button data-pgfirstset="${moveNo(view)}">🔎 ${ZL('设为我猜的第一个错', 'Mark as my first-mistake guess')}</button>` : ''}</div>`;
          h += `<div class="mmoves">${G.sans.map((x, i) => `${(i + (startW ? 0 : 1)) % 2 === 0 ? `<span class="mn">${moveNo(i)}.</span>` : ''}<a href="#postgame" data-pgview="${i}" class="${i === view ? 'on' : ''}">${esc(x)}</a> `).join('')}</div>`;
          if (G.bad) h += `<div class="muted">${ZL(`读到第 ${G.sans.length} 着后有一步看不懂（${esc(G.bad)}），后面的没有显示。`, `Stopped after ${G.sans.length} moves at an unreadable move (${esc(G.bad)}).`)}</div>`;
          h += '</div></div>';
        }
      }
      h += '</div>';
      // 不看引擎，自己找第一个错；第二轮和引擎对照
      h += `<div class="pgm pgfirst"><b>🔎 ${ZL('第一个错（不看引擎，自己找）', 'The first mistake (find it yourself, engine off)')}</b><details><summary class="muted">${ZL('怎么找？五个方法', 'How? Five methods')}</summary><ol class="muted"><li>${ZL('<b>从感觉往回找</b>：从哪一步开始觉得局面不舒服、被动了？第一个错常常在那之前 1–3 步。', '<b>Work back from the feeling</b>: when did the position start to feel uncomfortable or passive? The first mistake is often 1–3 moves earlier.')}</li><li>${ZL('<b>对手的第一步好棋，往回退一步</b>：对手第一次走出威胁、得子、进攻的棋时，看你前一步：是不是你让他有了这步棋？', '<b>Opponent’s first strong move, one step back</b>: when he first got a threat, won material or attacked, look at your previous move: did it allow that?')}</li><li>${ZL('<b>计划断了的地方</b>：第一次说不出“这步棋是为了什么”的那一步。', '<b>Where the plan ran out</b>: the first move you can’t explain the purpose of.')}</li><li>${ZL('<b>第一次违反棋理</b>：开局同一个子走两次、推自己王前的兵、用好子换对方的坏子……', '<b>First broken principle</b>: the same piece twice in the opening, pushing pawns in front of your king, trading your good piece for his bad one…')}</li><li>${ZL('<b>看钟</b>：想了特别久或走得特别快的地方，错误最多。', '<b>Check the clock</b>: mistakes cluster at very long thinks and very fast moves.')}</li></ol></details><div class="pgrow"><input data-pgf="firstMine" value="${v(r.firstMine)}" placeholder="${ZL('我觉得是第几步', 'My guess: move #')}" style="width:9em" ${stg > 1 ? 'readonly' : ''}><input data-pgf="firstWhy" value="${v(r.firstWhy)}" placeholder="${ZL('为什么觉得是这一步？用了上面哪个方法？', 'Why this move? Which method?')}" ${stg > 1 ? 'readonly' : ''}></div>${stg >= 2 ? `<div class="pgrow"><input data-pgf="firstEngine" data-pgre="1" value="${v(r.firstEngine)}" placeholder="${ZL('引擎说的第一个错是第几步（评分第一次明显往下掉）', 'Engine’s first mistake: move # (first clear drop)')}" style="width:22em"></div>${pgFirstMsg(r)}` : ''}</div>`;
      r.moments.forEach((m, i) => {
        h += `<div class="pgm"><b>${ZL('关键时刻', 'Key moment')} ${i + 1}</b><div class="pgrow"><input data-pgm="${i}|move" value="${v(m.move)}" placeholder="${ZL('第几步', 'Move #')}" style="width:6em"></div>`;
        h += `<textarea data-pgm="${i}|mine" rows="2" placeholder="${ZL('我当时想了什么？为什么没走别的？（不开引擎写）', 'What did I think? Why not the alternatives? (engine off)')}" ${stg > 1 ? 'readonly' : ''}>${v(m.mine)}</textarea>`;
        h += `<div class="pgrow"><select data-pgm="${i}|saw" data-pgre="1"><option value="">${ZL('当时看到这个问题了吗？', 'Did you see the problem at the time?')}</option><option value="no" ${m.saw === 'no' ? 'selected' : ''}>${ZL('没看到', 'Didn’t see it')}</option><option value="yes" ${m.saw === 'yes' ? 'selected' : ''}>${ZL('看到了，但还是这样走了', 'Saw it, played it anyway')}</option><option value="half" ${m.saw === 'half' ? 'selected' : ''}>${ZL('隐约觉得不对，没细想', 'Sensed something, didn’t check')}</option></select></div>`;
        if (m.saw === 'yes' || m.saw === 'half') h += `<div class="pgwhy"><b>${ZL('为什么看到了还是这样走？（选最接近的一个，再用自己的话写）', 'Why play it anyway? (pick the closest, then explain in your own words)')}</b><div class="pgchips">${PG_WHY.map(([k, z, e]) => `<button data-pgwhy="${i}|${k}" class="${m.why === k ? 'on' : ''}">${ZL(z, e)}</button>`).join('')}</div>${m.why ? `<div class="fb info">🛠 ${ZL(pgWhy(m.why)[3], pgWhy(m.why)[4])}</div>` : ''}<textarea data-pgm="${i}|whyText" rows="2" placeholder="${ZL('用自己的话写：当时心里怎么想的？', 'In your own words: what went through your mind?')}">${v(m.whyText)}</textarea></div>`;
        if (stg >= 2) {
          h += `<div class="pgr2"><textarea data-pgm="${i}|engine" rows="2" placeholder="${ZL('引擎的好棋是什么？我漏了什么？', 'Engine move? What did I miss?')}">${v(m.engine)}</textarea><div class="pgrow"><select data-pgm="${i}|type"><option value="">${ZL('错误类型', 'Error type')}</option>${PG_TYPES.map(([k]) => `<option value="${k}" ${m.type === k ? 'selected' : ''}>${pgT(k)}</option>`).join('')}</select><input data-pgm="${i}|pr" value="${v(m.pr)}" placeholder="${ZL('相关棋理', 'Related principle')}" list="pgPr"></div><div class="pgrow"><input data-pgm="${i}|fen" value="${v(m.fen)}" placeholder="${ZL('（可选）这个局面的 FEN：chess.com 分析页 → 分享 → FEN', '(optional) FEN: chess.com analysis → Share → FEN')}"><input data-pgm="${i}|best" value="${v(m.best)}" placeholder="${ZL('引擎的好棋，例如 Nf5', 'Engine move, e.g. Nf5')}" style="width:9em"></div></div>`;
        }
        if (stg >= 3) h += `<textarea class="pgr3" data-pgm="${i}|teacher" rows="2" placeholder="${ZL('老师说（新的看法、你没想到的地方）', 'Teacher says (new ideas, what you missed)')}">${v(m.teacher)}</textarea>`;
        h += '</div>';
      });
      h += `<div class="btns"><button data-pgadd="1">+ ${ZL('再加一个关键时刻', 'Add a key moment')}</button></div>`;
      h += `<textarea data-pgf="good" rows="2" placeholder="${ZL('这盘我下得好的地方（一定要写一条）', 'What I did well (always write one)')}">${v(r.good)}</textarea>`;
      if (stg >= 2) {
        h += `<textarea data-pgf="lesson" rows="2" placeholder="${ZL('一句话教训：下次要做的一个动作', 'Lesson: one action for next time')}">${v(r.lesson)}</textarea>`;
        h += `<input data-pgf="rhyme" value="${v(r.rhyme)}" placeholder="${ZL('下次比赛想起哪一句口诀', 'Which rhyme to recall next time')}">`;
        h += `<div class="pgask"><b>${ZL('想问老师的问题（至少 1 个，最好 1–3 个，最重要的写在第一个）', 'Questions for the teacher (at least 1, ideally 1–3, most important first)')}</b><div class="muted">${ZL('好问题的三个条件：<b>说出第几步</b>；<b>说出自己当时的想法</b>；问“<b>为什么 / 怎么做</b>”，不是只问“对不对”。点下面的模板，再把空格填上：', 'A good question: <b>names the move</b>; <b>says what you thought</b>; asks <b>why / how</b>, not just “was it right?”. Tap a template, then fill the blanks:')}</div><div class="pgchips">${PG_ASK.map(([z, e], i) => `<button data-pgask="${i}">${ZL(z.split('：')[0], e.split(':')[0])}</button>`).join('')}</div><textarea data-pgf="ask" rows="3" placeholder="${ZL('例如：第 23 步我想换后，引擎说 Nxe4 更好。为什么换后不好？', 'e.g. On move 23 I wanted to trade queens; the engine prefers Nxe4. Why is the trade bad?')}">${v(r.ask)}</textarea></div>`;
      }
      if (stg >= 3) h += `<textarea class="pgr3" data-pgf="teacherAll" rows="2" placeholder="${ZL('老师的总体建议', 'Teacher’s overall advice')}">${v(r.teacherAll)}</textarea>`;
      const names = Object.values(window.PRINCIPLES || {}).flat().map((p) => T({ zh: p.zh[0], en: p.en[0] }));
      h += `<datalist id="pgPr">${names.map((n) => `<option value="${esc(n)}">`).join('')}</datalist>`;
      h += `<div class="btns"><button class="pri" data-pgsave="1">${ZL('保存', 'Save')}</button>`;
      if (stg === 1) h += `<button data-pgstage="2">${ZL('第一轮写完了，开引擎对照 →', 'Round one done: engine check →')}</button>`;
      if (stg === 2) h += `<button data-pgstage="3">${ZL('第二轮写完了；要给老师看 →', 'Round two done; send to teacher →')}</button>`;
      if (stg >= 2) h += `<button data-pgcopy="1">📋 ${ZL('复制给老师', 'Copy for teacher')}</button>`;
      h += `<button data-pgcancel="1">${ZL('取消', 'Cancel')}</button></div><div id="pgMsg" class="muted"></div></div>`;
    } else {
      h += `<div class="btns"><button class="pri big" data-pgnew="1">+ ${ZL('新的复盘', 'New review')}</button></div>`;
      const R = prog.reviews.slice().reverse();
      if (R.length) {
        // 看规律：所有复盘里最常见的错误类型
        const cnt = {}; prog.reviews.forEach((r) => r.moments.forEach((m) => { if (m.type) cnt[m.type] = (cnt[m.type] || 0) + 1; }));
        const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
        const ms = prog.reviews.flatMap((r) => r.moments).filter((m) => m.saw);
        if (ms.length) {
          const saw = ms.filter((m) => m.saw !== 'no').length, why = {};
          ms.forEach((m) => { if (m.why) why[m.why] = (why[m.why] || 0) + 1; });
          const wt = Object.entries(why).sort((a, b) => b[1] - a[1]);
          h += `<h2>${ZL('看到了，还是走了', 'Saw it, played it anyway')}</h2><p>${ZL(`${ms.length} 个关键时刻里，有 <b>${saw}</b> 个是“看到了（或觉得不对）还是走了”。`, `In ${ms.length} key moments, <b>${saw}</b> were “saw it (or sensed it) and played anyway”.`)} ${saw * 2 >= ms.length ? ZL('这说明问题多半不是“看不到”，而是<b>做决定</b>的习惯：下面最多的原因就是要改的。', 'So the problem is mostly <b>decision habits</b>, not vision: fix the top reason below.') : ZL('多数是“没看到”：继续练每步三问和战术谜题。', 'Mostly “didn’t see it”: keep training the three questions and tactics.')}</p>`;
          if (wt.length) h += `<ul>${wt.map(([k, n]) => `<li>${ZL(pgWhy(k)[1], pgWhy(k)[2])}：${n} ${ZL('次', '×')}<br><span class="muted">🛠 ${ZL(pgWhy(k)[3], pgWhy(k)[4])}</span></li>`).join('')}</ul>`;
        }
        const fr = prog.reviews.filter((r) => pgFirstHit(r) !== null);
        if (fr.length) { const hits = fr.filter((r) => pgFirstHit(r)).length; h += `<h2>${ZL('自己找第一个错', 'Finding the first mistake yourself')}</h2><p>${ZL(`${fr.length} 盘里有 <b>${hits}</b> 盘自己找对了（${pct(hits / fr.length)}）。这个比例越来越高，说明他判断局面的能力在进步。`, `Found it in <b>${hits}</b> of ${fr.length} games (${pct(hits / fr.length)}). A rising rate means his positional judgement is improving.`)}</p>`; }
        if (top.length) h += `<h2>${ZL('最常见的错误（来自所有复盘）', 'Most common errors (all reviews)')}</h2><div class="mrows">${top.map(([k, n]) => `<div class="mrow"><span class="mn">${esc(pgT(k))}</span><span class="mbar"><i class="l3" style="flex:${n}"></i><i style="flex:${Math.max(0, top[0][1] - n)}"></i></span><span class="mc">${n}</span></div>`).join('')}</div><p class="muted">${ZL('最多的那一类，就是下一周最该练的。', 'The top row is next week’s training focus.')}</p>`;
        h += `<h2>${ZL('复盘记录', 'Reviews')}</h2><ul class="pglist">${R.map((r) => `<li><a href="#postgame" data-pgopen="${r.id}">${esc(r.date)} · ${esc(r.event || '')} ${ZL('对', 'vs')} ${esc(r.opp || '?')} · ${r.result === '1' ? ZL('赢', 'W') : r.result === '0' ? ZL('输', 'L') : r.result === '0.5' ? ZL('和', 'D') : ''}</a>${` <span class="pgstage">${[ZL('① 自己复盘中', '① own review'), ZL('② 引擎对照中', '② engine check'), ZL('③ 可以给老师看', '③ ready for teacher')][(r.stage || 1) - 1]}${r.teacherAll || r.moments.some((m) => m.teacher) ? ZL(' · 老师已点评', ' · teacher reviewed') : ''}</span>`}${(() => { const q = pgScore(r); return ` <span class="pgstar" title="${ZL('复盘质量', 'Review quality')}">${'★'.repeat(q.n)}${'☆'.repeat(PG_Q.length - q.n)}</span>`; })()}${r.lesson ? `<br><span class="muted">💡 ${esc(r.lesson)}</span>` : ''}${(() => { const q = pgScore(r); const miss = PG_Q.filter(([k]) => !q.ok[k]); return miss.length ? `<br><span class="muted">${ZL('还可以补：', 'Could add: ')}${miss.map(([, z, e]) => ZL(z, e)).join(ZL('；', '; '))}</span>` : ''; })()}</li>`).join('')}</ul>`;
      } else h += `<p class="muted">${ZL('还没有复盘记录。下完下一盘慢棋，就来写第一张。', 'No reviews yet. After your next slow game, write the first one here.')}</p>`;
      h += `<p class="muted">${ZL('复盘记录只存在这台设备的浏览器里；“复制给老师”可以把一盘的复盘变成文字发出去。', 'Reviews are stored in this browser only; “Copy for teacher” turns one review into text you can send.')}</p>`;
    }
    $('#lesson').innerHTML = h;
    if (st.fromToday) todayBar();
  }
  function pgClick(e) {
    if (e.target.closest('[data-pgnew]')) { pg.edit = blankReview(); renderPostgame(); return true; }
    const op = e.target.closest('[data-pgopen]'); if (op) { e.preventDefault(); const r = prog.reviews.find((x) => String(x.id) === op.dataset.pgopen); if (r) { pg.edit = JSON.parse(JSON.stringify(r)); renderPostgame(); } return true; }
    if (e.target.closest('[data-pgcancel]')) { pg.edit = null; renderPostgame(); return true; }
    const wy = e.target.closest('[data-pgwhy]'); if (wy) { const [i, k] = wy.dataset.pgwhy.split('|'); pg.edit.moments[+i].why = k; renderPostgame(); return true; }
    const pgg = e.target.closest('[data-pggoal]'); if (pgg) { const [i, v2] = pgg.dataset.pggoal.split('|'); pg.edit.goals[+i].done = v2 === '1'; renderPostgame(); return true; }
    const pv = e.target.closest('[data-pgview]');
    if (pv) { e.preventDefault(); pg.edit.view = +pv.dataset.pgview; renderPostgame(); return true; }
    const pm = e.target.closest('[data-pgmark]');
    if (pm) {
      const G = readPgn(pg.edit.pgn), i = +pm.dataset.pgmark, st0 = G.states[i], fm = +E.toFEN(G.states[0]).split(' ')[5] || 1, startW = G.states[0].turn === 'w';
      const mv = String(fm + Math.floor((i + (startW ? 0 : 1)) / 2)), fen = E.toFEN(st0);
      let slot = pg.edit.moments.find((m) => !m.move && !m.mine && !m.fen);
      if (!slot) { slot = {}; pg.edit.moments.push(slot); }
      slot.move = mv; slot.fen = fen;
      renderPostgame(); return true;
    }
    const fs2 = e.target.closest('[data-pgfirstset]'); if (fs2) { pg.edit.firstMine = fs2.dataset.pgfirstset; renderPostgame(); return true; }
    const ak = e.target.closest('[data-pgask]');
    if (ak) { const tpl = ZL(PG_ASK[+ak.dataset.pgask][0], PG_ASK[+ak.dataset.pgask][1]); pg.edit.ask = (pg.edit.ask ? pg.edit.ask.trim() + '\n' : '') + (pg.edit.ask ? `${(pg.edit.ask.match(/\n/g) || []).length + 2}. ` : '1. ') + tpl; renderPostgame(); const ta = document.querySelector('[data-pgf="ask"]'); if (ta) { ta.focus(); ta.scrollIntoView({ block: 'center' }); } return true; }
    const sg = e.target.closest('[data-pgstage]');
    if (sg) {
      const to = +sg.dataset.pgstage, r = pg.edit, msg = document.getElementById('pgMsg');
      const ms = r.moments.filter((m) => m.move || m.mine);
      if (to === 2 && !parseInt(r.firstMine, 10)) { if (msg) msg.innerHTML = `<div class="fb bad">${ZL('先不看引擎，猜一猜第一个错是第几步（上面“第一个错”那一栏）。猜错没关系，猜才会进步。', 'First, without the engine, guess which move was the first mistake (the box above). Wrong guesses are fine; guessing is how you improve.')}</div>`; return true; }
      if (to === 2 && (ms.length < 1 || ms.some((m) => (m.mine || '').trim().length < 6))) { if (msg) msg.innerHTML = `<div class="fb bad">${ZL('先把每个关键时刻“我当时想了什么”写完（至少一句话）。', 'First write “what I thought” for each key moment (at least a sentence).')}</div>`; return true; }
      if (to === 3 && /__/.test(r.ask || '')) { if (msg) msg.innerHTML = `<div class="fb bad">${ZL('问题模板里还有 __ 没填。把第几步、你的想法填进去，老师才好回答。', 'The template still has __ blanks. Fill in the move and your thinking so the teacher can answer.')}</div>`; return true; }
      if (to === 3 && !(r.ask || '').trim()) { if (msg) msg.innerHTML = `<div class="fb bad">${ZL('至少写一个想问老师的问题。找不到问题，就从“这盘我最想不明白的一步”开始。', 'Write at least one question for the teacher. If none comes to mind, start from the move you understand least.')}</div>`; return true; }
      r.stage = to; renderPostgame(); return true;
    }
    if (e.target.closest('[data-pgadd]')) { pg.edit.moments.push({}); renderPostgame(); return true; }
    if (e.target.closest('[data-pgsave]')) {
      const i = prog.reviews.findIndex((x) => x.id === pg.edit.id);
      pg.edit.at = Date.now();
      if (i >= 0) prog.reviews[i] = pg.edit; else { prog.reviews.push(pg.edit); logDay('pg'); }
      saveProg(); pg.edit = null; CARDS = null; rv.queue = null; renderPostgame(); renderTabs(); return true;
    }
    if (e.target.closest('[data-pgcopy]') && (!(pg.edit.ask || '').trim() || /__/.test(pg.edit.ask))) { const msg = document.getElementById('pgMsg'); if (msg) msg.innerHTML = `<div class="fb bad">${ZL('先写至少一个想问老师的问题，再复制发给老师。', 'Write at least one question first, then copy it for the teacher.')}</div>`; return true; }
    if (e.target.closest('[data-pgcopy]')) {
      const txt = pgText(pg.edit), msg = document.getElementById('pgMsg');
      const done = () => { if (msg) msg.textContent = ZL('已复制，可以粘贴到微信或邮件里发给老师。', 'Copied: paste it into a message to the teacher.'); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, () => { if (msg) msg.innerHTML = `<textarea rows="8" style="width:100%">${esc(txt)}</textarea>`; });
      else if (msg) msg.innerHTML = `<textarea rows="8" style="width:100%">${esc(txt)}</textarea>`;
      return true;
    }
    return false;
  }
  function pgInput(e) {
    if (!pg.edit) return;
    const f = e.target.dataset.pgf, m = e.target.dataset.pgm;
    if (f) {
      pg.edit[f] = e.target.value;
      if (f === 'pgn' && e.type === 'change') { const G = readPgn(pg.edit.pgn); if (!pg.edit.event && G.h.Event && G.h.Event !== '?') pg.edit.event = G.h.Event; if (G.h.Date && /^\d{4}\.\d{2}\.\d{2}$/.test(G.h.Date)) pg.edit.date = G.h.Date.replace(/\./g, '-'); const res = { '1-0': pg.edit.color === 'w' ? '1' : '0', '0-1': pg.edit.color === 'b' ? '1' : '0', '1/2-1/2': '0.5' }[G.h.Result]; if (res && !pg.edit.result) pg.edit.result = res; pg.edit.view = null; }
      if (e.type === 'change' && e.target.dataset.pgre) renderPostgame();
    }
    if (m) { const [i, k] = m.split('|'); pg.edit.moments[+i][k] = e.target.value; if (e.type === 'change' && e.target.dataset.pgre) renderPostgame(); }
  }
  $('#lesson').addEventListener('input', (e) => { if (st.section === 'postgame') pgInput(e); });
  $('#lesson').addEventListener('change', (e) => {
    if (e.target.id === 'svPath') e.target.dataset.touched = '1';
    const sp = e.target.closest && e.target.closest('[data-svpathsel]');
    if (sp && st.section === 'saves') { const p = profiles.find((x) => x.id === sp.dataset.svpathsel); p.learner = sp.value; store.set('mastery-profiles', profiles); renderTabs(); renderSaves(); }
  });
  $('#lesson').addEventListener('change', (e) => { if (st.section === 'postgame') pgInput(e); });


  const Z = (zh, en) => ({ zh, en });
  /* ---------- 今天：每天打开就知道学什么（学习路线 + 今天的任务），以及资料库 ---------- */
  // 学习者来自课程里带 learner 的标签（私人版才有）
  const LEARNERS = SECTIONS.filter((S) => S.learner).map((S) => [S.id, S.learner]);
  const learner = () => { const x = (profile() || {}).learner || ''; return LEARNERS.some(([id]) => id === x) ? x : ''; };
  // 每页顶上：这是谁的存档、用谁的路线；新设备第一次打开（还没选人）就问“谁在学？”
  function whoBar() {
    const p = profile() || {}, who = learner(), name = (LEARNERS.find(([id]) => id === who) || [])[1];
    let h = `<div class="who">${who ? '👦' : '💾'} ${ZL('存档', 'Save')}：<b>${esc(p.name || '')}</b>${who ? ZL(`（<b>${name}</b> 的学习路线）`, ` (<b>${name}</b>’s path)`) : ZL('（通用学习路线）', ' (general path)')} <a href="#saves">${ZL('换存档 / 新存档', 'Switch / new save')} →</a><div class="muted cloudst" id="cloudSt">${cloudLine()}</div></div>`;
    if (!who && LEARNERS.length && !p.askedWho) h += `<div class="whoask"><b>${ZL('现在是谁在学？', 'Who is studying?')}</b> ${LEARNERS.map(([id, n]) => `<button class="pri" data-setwho="${id}">${esc(n)}</button>`).join(' ')} <button data-setwho="">${ZL('都不是（通用）', 'Neither (general)')}</button><div class="muted">${ZL('选了以后，今天的课、复习卡、错题本都只用他自己的。以后在“存档”里也能改。', 'After choosing, today’s lessons, review cards and notebook are all his own. You can change it later in Saves.')}</div></div>`;
    return h;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-setwho]'); if (!b) return;
    const p = profile(); if (!p) return;
    p.learner = b.dataset.setwho; p.askedWho = true;
    const n = (LEARNERS.find(([id]) => id === p.learner) || [])[1];
    if (n && /^(存档|Save) \d+$/.test(p.name)) p.name = n;
    store.set('mastery-profiles', profiles); CARDS = null; rv.queue = null; showSpecial(st.section === 'review' ? 'review' : 'today', st.fromToday);
  });
  // 学习路线：学习者自己那个标签的章节顺序（已经按他的弱点排好）；没有选人时，用“棋理”标签里的详细课
  function pathStages() {
    const S = SECTIONS.find((x) => x.id === (learner() || 'principles'));
    if (!S) return [];
    const chaps = learner() ? S.chapters : S.chapters.filter((c) => c.topics.some((tp) => !tp.list) && c.topics.some((tp) => tp.lessons.length));
    return chaps.map((c) => ({ name: c.name, lessons: [...new Set(c.topics.flatMap((tp) => (tp.list ? [] : tp.lessons)).filter((l) => LESSONS[l] && l !== 'refs' && !/-(report|notebook)$/.test(l)))] })).filter((s) => s.lessons.length);
  }
  function nextLesson() {
    for (const [si, s] of pathStages().entries()) for (const l of s.lessons) if (lessonState(l) !== 'mastered' && !(prog.fey[l] && prog.fey[l].pending)) return { lid: l, si };
    return null;
  }
  // 这一课相关的谜题组（课里的“🧩 相关战术谜题”链接）
  function puzzleFor(lid) {
    for (const b of LESSONS[lid].blocks) { const m = b.t === 'tip' && /🧩/.test(T(b.html) || '') && /href="#([\w-]+)"/.exec(T(b.html)); if (m && LESSONS[m[1]]) return m[1]; }
    return LESSONS['pz-mix'] ? 'pz-mix' : null;
  }
  // 资料库：分四组，组内按“学的顺序 / 用的顺序”排
  const LIB_GROUPS = [
    ['me', Z('孩子专属', 'For each child'), Z('按他自己的对局数据整理的内容。', 'Built from his own games.')],
    ['learn', Z('学棋内容', 'Chess content'), Z('大致按学习顺序：先棋理，再开局、中局战略、残局，战术谜题贯穿始终。', 'Roughly in study order: principles, openings, middlegame strategy, endgames; tactics throughout.')],
    ['tools', Z('练习工具', 'Practice tools'), Z('按使用的时间：赛前、平时、赛后。', 'By when you use them: before, between and after games.')],
    ['ref', Z('参考', 'Reference'), Z('查东西、看全貌的时候用。', 'For looking things up and the big picture.')],
  ];
  const LIB = [
    ...SECTIONS.filter((S) => S.learner).map((S) => ['me', S.id, '👦', S.name, S.blurb || S.name]),
    ...(window.__vault && window.__vault.state === 'locked' ? [['me', '#vault', '🔒', Z('孩子专属内容', 'Each child’s own pages'), Z('对局体检、错题本、按弱点排好的学习路线。要输入家长密码；这台设备输入一次就记住。', 'Game check-ups, mistake notebooks and weakness-ordered study paths. Needs the parent password; this device remembers it.')]] : []),
    ['learn', 'principles', '📜', Z('棋理', 'Principles'), Z('102 条棋理，每条有目标、为什么、好处、坏处和出处。先从这里打基础。', '102 principles, each with goal, why, benefit, cost and source. Build the foundation here.')],
    ['learn', 'openings', '♟', Z('开局', 'Openings'), Z('正在用的开局（每一步为什么）、开局之后的计划卡、对方很懂时怎么办。', 'His openings move by move, plan cards for after the opening, and what to do against prepared opponents.')],
    ['learn', '#masters', '🏆', Z('大师开局库', 'Master opening library'), Z('大师们在每个局面最常走什么、胜率多少；范例对局和“猜着法”训练。', 'What masters play in each position and how it scores; model games and guess-the-move training.')],
    ['learn', 'strategy', '🧭', Z('战略', 'Strategy'), Z('中局怎么定计划：好象坏象、开放线、弱格、中心、通路兵与孤兵。', 'Middlegame planning: good and bad bishops, open files, weak squares, the centre, passed and isolated pawns.')],
    ['learn', 'endgame', '♔', Z('残局', 'Endgames'), Z('从王兵残局到车残局、轻子残局：必须会的理论局面和技巧。', 'From king-and-pawn to rook and minor-piece endings: the must-know positions and techniques.')],
    ['learn', 'tactics', '🧩', Z('战术谜题', 'Tactics'), Z('2100 道 lichess 谜题：按棋理、按开局、按战术主题分组。', '2,100 lichess puzzles grouped by principle, opening and tactical theme.')],
    ['tools', 'pregame', '📣', Z('赛前口诀', 'Pre-game rhymes'), Z('比赛前 1 分钟念一遍；表格写着什么时候想起哪一句。', 'Read them a minute before a game; the table says which one to recall when.')],
    ['tools', '#think', '⏱', Z('出声思考', 'Think-aloud drill'), Z('限时练五步思考流程：漏了哪一步、时间花在哪里。每周 2–3 次。', 'Timed practice of the five-step routine: skipped steps and where time went. 2–3 times a week.')],
    ['tools', '#postgame', '✍', Z('赛后复盘', 'Post-game review'), Z('每盘慢棋、线下比赛以后填：关键时刻、错误类型、为什么看到了还这样走。', 'After every slow or OTB game: key moments, error types, why a seen mistake was still played.')],
    ['tools', '#board', '♟', Z('棋盘', 'Board'), Z('自由摆棋、从任意局面走棋。讲解时用来“摆一个例子给我看”。', 'Set up any position and play from it. For “show me an example” when explaining.')],
    ['tools', '#log', '📊', Z('我的学习记录', 'My study log'), Z('最近 7 天每天学了多久、做了什么。', 'Minutes and activity for the last 7 days.')],
    ['ref', 'map', '🗺', Z('思维导图', 'Mind map'), Z('整个课程的全貌：每一课和它的“为什么”。', 'The whole course at a glance with each lesson’s “why”.')],
    ['ref', '#refs', '📚', Z('参考书目', 'References'), Z('这些棋理出自哪些经典书，以及怎么检查它们是对的。', 'Which classic books the principles come from, and how they were checked.')],
    ['ref', 'rules', '📏', Z('规则', 'Rules'), Z('给爸爸的零基础规则课：棋子怎么走、特殊规则、记谱。', 'Rules from zero for Dad: how pieces move, special rules, notation.')],
    ['ref', 'blind', '🙈', Z('盲棋', 'Blindfold'), Z('不看棋盘也能想象局面：帮助计算。', 'Picture the board without seeing it: helps calculation.')],
  ].filter(([, id]) => id === '#vault' ? true : id === '#masters' ? !!window.MASTERS : id.startsWith('#') ? LESSONS[id.slice(1)] || ['#think', '#postgame', '#log', '#board'].includes(id) : SECTIONS.some((S) => S.id === id));
  for (const S of SECTIONS) if (!S.special && !LIB.some(([, id]) => id === S.id)) LIB.push(['ref', S.id, '📂', S.name, S.blurb || S.name]);
  function renderLibrary() {
    let h = `<h1>${ZL('资料库', 'Library')}</h1><p>${ZL('所有内容都在这里。每天学什么，看“今天”就够了；想查某一类内容时再来这里。', 'Everything lives here. For what to study each day, “Today” is enough; come here to look something up.')}</p>`;
    for (const [gid, gname, gdesc] of LIB_GROUPS) {
      const items = LIB.filter((x) => x[0] === gid); if (!items.length) continue;
      h += `<h2 class="libh">${esc(T(gname))}</h2><p class="muted">${esc(T(gdesc))}</p><div class="lib">`;
      for (const [, id, ic, name, desc] of items) h += `<a class="libc" href="#${id.startsWith('#') ? id.slice(1) : ''}" ${id.startsWith('#') ? '' : `data-libsec="${id}"`}><span class="lic">${ic}</span><b>${esc(T(name))}</b><span>${esc(T(desc))}</span></a>`;
      h += '</div>';
    }
    $('#lesson').innerHTML = h;
  }
  function renderToday() {
    const who = learner(), name = (LEARNERS.find(([id]) => id === who) || [])[1];
    const now = new Date();
    let h = `<h1>${ZL('今天学什么', 'What to study today')}</h1>`;
    h += whoBar();
    const stages = pathStages(), nx = nextLesson();
    const all = stages.flatMap((s) => s.lessons), done = all.filter((l) => lessonState(l) === 'mastered').length;
    const due = todayCount(), lg = todayLog(), reviewDone = !due && lg.n > 0;
    const thinkWeek = prog.think.filter((r) => Date.now() - r.d < 7 * DAY).length;
    const pz = nx && puzzleFor(nx.lid);
    const step = (ok, ic, title, body, btn) => `<li class="${ok ? 'ok' : ''}"><span class="tk">${ok ? '✓' : ic}</span><div><b>${title}</b><div class="muted">${body}</div>${btn || ''}</div></li>`;
    const mins = fmtMin(dayRec().sec), goal = 30;
    h += `<div class="tbar"><div class="tbar-in" style="width:${Math.min(100, (mins / goal) * 100)}%"></div><span>${ZL(`今天学了 ${mins} / ${goal} 分钟`, `${mins} / ${goal} minutes today`)}${mins >= goal ? ' 🎉' : ''}</span></div>`;
    h += `<p class="muted">${now.toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en', { month: 'long', day: 'numeric', weekday: 'long' })} · ${ZL('<b>从上往下做</b>，做完的会自动打勾。一共大约 30 分钟。', '<b>Work top to bottom</b>; finished items tick themselves. About 30 minutes in all.')}</p><ol class="today">`;
    h += step(reviewDone, '🔁', ZL(`复习${due ? ` ${due} 张卡` : ''}（5–10 分钟）`, `Review${due ? ` ${due} cards` : ''} (5–10 min)`), reviewDone ? ZL('今天的复习做完了。', 'Done for today.') : ZL('先复习：快要忘的东西先补上。', 'Review first: catch what you’re about to forget.'), reviewDone ? '' : `<button class="pri" data-gosp="review">${ZL('开始复习', 'Start review')} →</button>`);
    if (nx) {
      const L0 = LESSONS[nx.lid], st0 = lessonState(nx.lid);
      const what = st0 === 'done' ? ZL('练习都做对了，还差最后一步：在课尾<b>写下讲解、对照要点打勾</b>（✍）。', 'Exercises done. Last step: <b>write your explanation and tick the key points</b> at the end (✍).') : st0 === 'seen' ? ZL('上次看过了：把练习做完，再在课尾写下讲解。', 'Seen before: finish the exercises, then write your explanation at the end.') : ZL('读一遍、把棋盘上的着法走一遍、做练习，最后在课尾用自己的话<b>写下讲解、对照要点打勾</b>（✍）。写完就可以学下一课；爸爸有空时再讲给他听，拿到 ★。', 'Read it, step through the boards, do the exercises, then at the end <b>write your explanation and tick the key points</b> (✍). Then go on to the next lesson; explain it to Dad when he’s free to earn the ★.');
      h += step(false, '📖', ZL(`新课：${esc(T(L0.title))}（约 12 分钟）`, `New lesson: ${esc(T(L0.title))} (~12 min)`), `${ZL(`学习路线第 ${nx.si + 1} 段 · ${esc(T(stages[nx.si].name))}`, `Path stage ${nx.si + 1} · ${esc(T(stages[nx.si].name))}`)}<br>${what}`, `<button class="pri" data-golesson="${nx.lid}">${ZL('打开这一课', 'Open lesson')} →</button>`);
      if (pz && pz !== nx.lid) h += step(false, '🧩', ZL('做 10 道相关谜题（10 分钟）', '10 related puzzles (10 min)'), ZL(`${esc(T(LESSONS[pz].title))}。每题先说出和哪条棋理有关，再找着法。`, `${esc(T(LESSONS[pz].title))}. Name the principle first, then find the move.`), `<button data-gofocus="${pz}">${ZL('去做题', 'Go')} →</button>`);
    } else h += step(true, '📖', ZL('学习路线全部完成 🎉', 'Path complete 🎉'), ZL('每一课都讲给爸爸听过了。继续复习，并在资料库里挑想深入的内容。', 'Every lesson explained to Dad. Keep reviewing and pick deeper topics from the Library.'));
    const pend = Object.entries(prog.fey).filter(([l, f]) => f && f.pending && !f.heard && LESSONS[l]);
    if (pend.length) {
      // 爸爸的检查表：好的回答要讲到的要点（每课都有）+ 三个追问。不用懂棋：听他讲没讲到、具体不具体。
      const PROBES = [
        ['spec', '说得出<b>具体</b>的东西：第几步、哪个格子、哪个子、几个格子（不是“很重要”“要小心”这种空话）', 'Says something <b>specific</b>: a move number, square, piece or count (not “it’s important”, “be careful”)'],
        ['board', '能在棋盘上<b>摆一个例子</b>给你看，并走几步演示', 'Can <b>set up an example</b> on a board and play a few moves'],
        ['except', '能说出<b>什么时候不能这样做</b>（例外）', 'Can say <b>when it doesn’t apply</b> (the exception)'],
      ];
      const items = pend.map(([l, f]) => {
        const F = LESSONS[l].fey || {}, dc = f.dad || {};
        const keys = (F.check || []).map((c, k) => `<label class="chk"><input type="checkbox" data-dadkey="${l}|k${k}" ${dc['k' + k] ? 'checked' : ''}> ${esc(T(c))}</label>`).join('');
        const probes = PROBES.map(([pk, z, e2]) => `<label class="chk"><input type="checkbox" data-dadkey="${l}|${pk}" ${dc[pk] ? 'checked' : ''}> ${ZL(z, e2)}</label>`).join('');
        return `<div class="dadchk"><b>${esc(T(LESSONS[l].title))}</b><div class="dq">${ZL('① 先问他：', '① Ask: ')}${((F.ask || [])).map((q) => esc(T(q))).join(' / ')}</div><div class="dq">${ZL('② 听他讲，讲到哪一点就勾哪一点（这是标准答案的要点）：', '② Listen and tick each point he covers (the answer key):')}</div>${keys}<div class="dq">${ZL('③ 再追问三个问题：“举个具体例子？”“摆给我看？”“什么时候不能这样？”', '③ Then probe: “A concrete example?” “Show me on the board?” “When doesn’t it apply?”')}</div>${probes}<div class="btns"><button class="pri" data-dadok="${l}">👍 ${ZL('都讲到了 ★', 'All covered ★')}</button><button data-dadredo="${l}">🔁 ${ZL('再讲一遍', 'Again')}</button></div><div class="dadmsg muted" id="dm-${l}"></div></div>`;
      }).join('');
      h += step(false, '✋', ZL(`需要爸爸 5 分钟（爸爸不用懂棋）：讲 ${pend.length} 课给爸爸听`, `Needs Dad for 5 minutes (no chess needed): explain ${pend.length} lesson${pend.length > 1 ? 's' : ''}`), ZL('他合上屏幕讲，爸爸按下面的检查表听。<b>“没问题”“我懂了”不算</b>：要讲得出具体的东西、摆得出例子、说得出例外。', 'He closes the screen and explains; Dad listens with the checklist below. <b>“I get it” doesn’t count</b>: it must be specific, shown on a board, with the exception.') + items);
    }
    h += step(thinkWeek >= 2, '⏱', ZL(`出声思考 3 个局面（每周 2–3 次，这周已练 ${thinkWeek} 次）`, `Think aloud on 3 positions (2–3× a week; ${thinkWeek} this week)`), ZL('最好有爸爸听着按按钮；一个人练也可以：自己边说边点。', 'Best with Dad tapping the buttons; alone works too: say it and tap yourself.'), `<button data-gosp="think">${ZL('开始', 'Start')} →</button>`);
    h += `</ol><div class="btns"><button data-todaycopy="1">📋 ${ZL('学完了：复制今天的小结发给爸爸', 'Done: copy today’s summary for Dad')}</button><a class="btn" href="#log">📊 ${ZL('我的学习记录', 'My study log')}</a></div><div id="todayMsg" class="muted"></div><div class="today-more"><b>${ZL('有比赛的日子：', 'On game days:')}</b> ${ZL('赛前看', 'before:')} <a href="#pregame" data-gosp="pregame">📣 ${ZL('赛前口诀', 'pre-game rhymes')}</a> · ${ZL('赛后填', 'after:')} <a href="#postgame" data-gosp="postgame">✍ ${ZL('赛后复盘', 'post-game review')}</a>${prog.reviews.length ? ZL(`（已写 ${prog.reviews.length} 盘）`, ` (${prog.reviews.length} so far)`) : ''}</div>`;
    // 学习路线
    h += `<h2>${ZL('学习路线', 'Learning path')} <span class="muted">${ZL(`★ ${done} / ${all.length} 课`, `★ ${done} / ${all.length} lessons`)}</span></h2>`;
    h += `<p class="muted">${who ? ZL(`这是按 ${name} 自己的对局数据排的顺序：最该补的放在最前面。一课写完讲解（✍）就可以往下走；讲给爸爸听懂了是 ★。`, `Ordered from ${name}’s own game data: the biggest weaknesses first. Writing the explanation (✍) moves you on; explaining it to Dad earns the ★.`) : (LEARNERS.length ? ZL('这个存档用的是通用顺序。在“存档”里点“换路线”，换成某个孩子自己的路线，就会按他的弱点排序。', 'This save uses the general order. In Saves, use “Change path” to switch to a child’s own path, ordered by his weaknesses.') : ZL('按棋理课的顺序：开局、中局、残局、思考方法。', 'In principles order: opening, middlegame, endgame, thinking.'))}</p><div class="path">`;
    stages.forEach((s, si) => {
      const n = s.lessons.filter((l) => lessonState(l) === 'mastered').length;
      const open = nx ? si === nx.si : false;
      h += `<details class="stage ${n === s.lessons.length ? 'done' : ''}" ${open ? 'open' : ''}><summary><span class="sn">${si + 1}</span>${esc(T(s.name))}<span class="sc">${n}/${s.lessons.length}</span></summary><ul>`;
      for (const l of s.lessons) { const stt = lessonState(l); h += `<li class="${l === (nx && nx.lid) ? 'cur' : ''}"><span class="st s-${stt}">${stt === 'mastered' ? '★' : stt === 'self' ? '✍' : stt === 'done' ? '✓' : stt === 'seen' ? '○' : '·'}</span><a href="#${l}">${esc(T(LESSONS[l].title))}</a>${l === (nx && nx.lid) ? ` <b class="nowtag">${ZL('下一课', 'next')}</b>` : ''}</li>`; }
      h += '</ul></details>';
    });
    h += '</div>';
    h += `<details class="pgq"><summary>${ZL('📖 每一课怎么学（五步）', '📖 How to study each lesson (five steps)')}</summary><ol><li>${ZL('<b>学</b>：读一遍，把棋盘上的着法一步步走一遍。', '<b>Learn</b>: read it and step through every board.')}</li><li>${ZL('<b>讲</b>：合上屏幕，给爸爸讲目标、为什么、好处、坏处。讲清楚了点 ★。', '<b>Explain</b>: close the screen and tell Dad the goal, why, benefit and cost. Tap ★ when clear.')}</li><li>${ZL('<b>认</b>：做这一课的练习和相关谜题。', '<b>Recognise</b>: do the lesson’s exercises and its puzzles.')}</li><li>${ZL('<b>用</b>：下一盘慢棋，赛后复盘时找一找：哪一步用上了它？', '<b>Use</b>: play a slow game and, in the review, find where you used it.')}</li><li>${ZL('<b>记</b>：这一课的卡片会自动进“复习”，按遗忘曲线再考。', '<b>Remember</b>: its cards join Review automatically and come back on the forgetting curve.')}</li></ol><p class="muted">${ZL('爸爸不用懂棋：负责听他讲、问“为什么”、点按钮。', 'Dad doesn’t need to know chess: listen, ask “why”, tap the buttons.')}</p></details>`;
    h += `<p class="muted">${ZL('其他所有内容（棋理、开局、残局、谜题……）都在', 'Everything else (principles, openings, endgames, puzzles…) is in the')} <a href="#library">📚 ${ZL('资料库', 'Library')}</a>${ZL('。', '.')}</p>`;
    $('#lesson').innerHTML = h;
  }
  function todayClick(e) {
    const dk = e.target.closest('[data-dadkey]');
    if (dk) { const [l, k] = dk.dataset.dadkey.split('|'); const f = prog.fey[l]; f.dad = f.dad || {}; f.dad[k] = dk.checked; saveProg(); return false; }
    const ok = e.target.closest('[data-dadok]');
    if (ok) {
      const l = ok.dataset.dadok, f = prog.fey[l], F = LESSONS[l].fey || {}, dc = f.dad || {};
      const missKeys = (F.check || []).filter((_, k) => !dc['k' + k]).length, probes = ['spec', 'board', 'except'].filter((p) => dc[p]).length;
      if (missKeys || probes < 2) { const el = document.getElementById('dm-' + l); if (el) el.innerHTML = ZL(`还不能给 ★：${missKeys ? `还有 ${missKeys} 个要点没讲到；` : ''}${probes < 2 ? '三个追问至少要过两个；' : ''}点“再讲一遍”，让他回去看课再讲。`, `Not yet: ${missKeys ? `${missKeys} key point(s) missing; ` : ''}${probes < 2 ? 'at least two of the three probes needed; ' : ''}tap “Again” so he reviews the lesson and retells it.`); return true; }
      f.heard = Date.now(); delete f.pending; delete f.redo; saveProg(); renderToday(); renderTabs(); return true;
    }
    const rd = e.target.closest('[data-dadredo]');
    if (rd) {
      const f = prog.fey[rd.dataset.dadredo], F = LESSONS[rd.dataset.dadredo].fey || {}, dc = f.dad || {};
      const miss = (F.check || []).filter((_, k) => !dc['k' + k]).map((c) => T(c));
      const pm = { spec: ZL('要讲得具体', 'be specific'), board: ZL('要能摆出例子', 'show an example on the board'), except: ZL('要说出例外', 'name the exception') };
      const missP = Object.keys(pm).filter((p) => !dc[p]).map((p) => pm[p]);
      f.redoNote = [...miss, ...missP].join(ZL('；', '; '));
      delete f.pending; delete f.dad; f.redo = Date.now(); saveProg(); renderToday(); return true;
    }

    const g = e.target.closest('[data-gosp]'); if (g) { e.preventDefault(); showSpecial(g.dataset.gosp, g.dataset.gosp !== 'today'); return true; }
    const gf = e.target.closest('[data-gofocus]'); if (gf) { st.focus = { lid: gf.dataset.gofocus, kind: 'pz', start: dayRec().pz || 0 }; go(gf.dataset.gofocus); return true; }
    const gl = e.target.closest('[data-golesson]'); if (gl) { st.focus = { lid: gl.dataset.golesson, kind: 'lesson' }; go(gl.dataset.golesson); return true; }
    if (e.target.closest('[data-todaycopy]')) { copyText(daySummary(window.SRS.dayNum(Date.now())), document.getElementById('todayMsg')); return true; }
    return false;
  }
  // 存档页面
  const PATH_NAME = (x) => { const L = LEARNERS.find(([id]) => id === x); return L ? ZL(`${L[1]} 的学习路线`, `${L[1]}’s path`) : ZL('通用学习路线', 'General path'); };
  const sv = { form: false };
  function renderSaves() {
    let h = `<h1>💾 ${ZL('存档', 'Saves')}</h1><p>${ZL('像游戏存档一样：每个人一个存档，看过的课、★、复习卡、出声思考和赛后复盘记录都分开存。换存档就是换一个人的进度。', 'Like game saves: one per person. Lessons seen, ★, review cards, think-aloud and post-game records are kept separately. Switching saves switches whose progress you see.')}</p><div class="saves">`;
    for (const p of profiles) {
      const d = store.get('mastery-progress:' + p.id, {}) || {};
      const stars = Object.values(d.fey || {}).filter((f) => f && f.heard).length, seen = Object.keys(d.visited || {}).length, cards = Object.keys(d.srs || {}).length;
      const cur = p.id === profId;
      if (sv.renaming === p.id) { h += `<div class="save cur"><div class="pgrow"><input id="svRename" value="${esc(p.name)}"><button class="pri" data-svrenok="${p.id}">${ZL('保存名字', 'Save name')}</button><button data-svrencancel="1">${ZL('取消', 'Cancel')}</button></div></div>`; continue; }
      h += `<div class="save ${cur ? 'cur' : ''}"><div><b>${esc(p.name)}</b>${cur ? ` <span class="nowtag">${ZL('正在用', 'in use')}</span>` : ''}<div class="muted">${ZL(`看过 ${seen} 课 · ★ ${stars} · 复习卡 ${cards} 张`, `${seen} lessons seen · ★ ${stars} · ${cards} review cards`)}${p.last ? ' · ' + ZL('上次', 'last') + ' ' + new Date(p.last).toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en') : ''}</div></div><div class="btns">${cur ? '' : `<button class="pri" data-svload="${p.id}">${ZL('继续这个存档', 'Continue')}</button>`}<button data-svren="${p.id}">${ZL('改名', 'Rename')}</button>${LEARNERS.length ? `<label class="svpath">${ZL('学习路线：', 'Path: ')}<select data-svpathsel="${p.id}">${[...LEARNERS.map(([id]) => id), ''].map((x) => `<option value="${x}" ${(p.learner || '') === x ? 'selected' : ''}>${PATH_NAME(x)}</option>`).join('')}</select></label>` : ''}${cur ? '' : `<button data-svdel="${p.id}" class="g0">${ZL('删除', 'Delete')}</button>`}</div></div>`;
    }
    h += '</div>';
    if (sv.form) {
      h += `<div class="pgform"><h3>${ZL('新存档', 'New save')}</h3><input id="svName" placeholder="${ZL('名字', 'Name')}">`;
      if (LEARNERS.length) h += `<select id="svPath"><option value="">${ZL('通用学习路线（或者名字里写上孩子的名字，自动用他的路线）', 'General path (or put a child’s name in the save name to use his path)')}</option>${LEARNERS.map(([id, n]) => `<option value="${id}">${ZL(`${n} 的学习路线（按他的对局数据排序）`, `${n}’s path (ordered by his games)`)}</option>`).join('')}</select>`;
      h += `<div class="btns"><button class="pri" data-svcreate="1">${ZL('建立并开始', 'Create and start')}</button><button data-svcancel="1">${ZL('取消', 'Cancel')}</button></div></div>`;
    } else h += `<div class="btns"><button class="pri big" data-svnew="1">+ ${ZL('新存档', 'New save')}</button></div>`;
    if (LEARNERS.length) h += `<p class="muted">${ZL(`“学习路线”决定这个存档按什么顺序学：${LEARNERS.map(([, n]) => `按 ${n} 自己的弱点`).join('、')}，或者通用顺序。换路线不会清掉已经学过的进度，只是改变“下一课”是哪一课。`, `“Path” sets the order this save studies in: ${LEARNERS.map(([, n]) => `by ${n}’s weaknesses`).join(', ')}, or a general order. Changing it keeps all progress; it only changes which lesson comes next.`)}</p>`;
    h += `<p class="muted">${ZL('存档只存在这台设备的浏览器里。换手机或电脑，要在那台设备上重新建存档。', 'Saves live in this browser only. On another phone or computer, create the save there.')}</p>`;
    $('#lesson').innerHTML = h;
  }
  const switchTo = (id) => { store.set('mastery-profile', id); history.pushState(null, '', location.pathname + location.search); location.reload(); };
  function saveClick(e) {
    const ld = e.target.closest('[data-svload]'); if (ld) { switchTo(ld.dataset.svload); return true; }
    if (e.target.closest('[data-svnew]')) { sv.form = true; renderSaves(); const i = document.getElementById('svName'); if (i) i.focus(); return true; }
    if (e.target.closest('[data-svcancel]')) { sv.form = false; renderSaves(); return true; }
    if (e.target.closest('[data-svcreate]')) {
      const name = (document.getElementById('svName').value || '').trim() || ZL(`存档 ${profiles.length + 1}`, `Save ${profiles.length + 1}`);
      const pathEl = document.getElementById('svPath');
      const byName = LEARNERS.find(([, n]) => new RegExp(n, 'i').test(name));
      const p = { id: 'p' + Date.now(), name, learner: pathEl && pathEl.dataset.touched ? pathEl.value : byName ? byName[0] : pathEl ? pathEl.value : '', created: Date.now(), last: Date.now() };
      profiles.push(p); store.set('mastery-profiles', profiles); store.set('mastery-progress:' + p.id, {});
      switchTo(p.id); return true;
    }
    const rn = e.target.closest('[data-svren]');
    if (rn) { sv.renaming = rn.dataset.svren; renderSaves(); const i = document.getElementById('svRename'); if (i) { i.focus(); i.select(); } return true; }
    const rok = e.target.closest('[data-svrenok]');
    if (rok) { const p = profiles.find((x) => x.id === rok.dataset.svrenok); const n = (document.getElementById('svRename').value || '').trim(); if (n) { p.name = n; store.set('mastery-profiles', profiles); } sv.renaming = null; renderSaves(); renderNav(); return true; }
    if (e.target.closest('[data-svrencancel]')) { sv.renaming = null; renderSaves(); return true; }
    const pa = e.target.closest('[data-svpath]');
    if (pa) { const p = profiles.find((x) => x.id === pa.dataset.svpath); const opts = [...LEARNERS.map(([id]) => id), '']; p.learner = opts[(opts.indexOf(p.learner || '') + 1) % opts.length]; store.set('mastery-profiles', profiles); renderTabs(); renderSaves(); return true; }
    const dl = e.target.closest('[data-svdel]');
    if (dl) {
      const p = profiles.find((x) => x.id === dl.dataset.svdel);
      if (!confirmTwice(dl, 'del-' + p.id)) return true;
      cloud.deleted.push(p.id); if (cloud.db) cloudDoc(p.id).delete().catch(() => {});
      profiles.splice(profiles.indexOf(p), 1); store.set('mastery-profiles', profiles);
      try { localStorage.removeItem('mastery-progress:' + p.id); } catch (err) { /* ignore */ }
      renderSaves(); return true;
    }
    return false;
  }
  /* ---------- 搜索 + 问 AI：右下角一个浮动按钮，一个输入框 ----------
   * 打字时马上列出相关的课、棋理、分区；按回车（或 ➤）再让 AI 根据这些结果回答。
   * AI 通过 window.AI_URL（Cloudflare Worker 中转，NVIDIA 的钥匙只存在那里）。没有设置就只搜索。 */
  const ask = { q: '', hist: [], busy: false, built: false };
  // 历史：最近 30 次搜索 / 提问（连同 AI 的回答），存在这台设备上
  const askLog = () => store.get('ask-history') || [];
  function askRemember(q, a) {
    const L = askLog().filter((x) => x.q !== q); L.unshift({ q, a: a || (askLog().find((x) => x.q === q) || {}).a || null, d: Date.now() });
    store.set('ask-history', L.slice(0, 30));
  }
  function askIndex() {
    if (ask.built || !window.SEARCH) return; ask.built = true;
    const items = [];
    for (const [g, id, ic, name, desc] of LIB) {
      if (id === '#vault') continue;
      items.push({ id: 'lib:' + id, kind: 'lib', ic, title: name, one: desc, boost: g === 'me' ? 1.2 : 1.6 });
    }
    for (const [lid, L] of Object.entries(LESSONS)) {
      const S = SECTIONS.find((x) => x.id === lessonSection[lid]);
      const body = { zh: '', en: '' };
      for (const b of L.blocks || []) for (const k of ['zh', 'en']) { const v = b.text || b.html || b.title; if (v) body[k] += ' ' + (typeof v === 'object' ? v[k] || '' : v); }
      items.push({ id: lid, kind: 'lesson', ic: /^pz/.test(lid) ? '🧩' : '📖', title: L.title, sub: { zh: `${S ? S.name.zh : ''} ${L.node ? L.node.zh : ''}`, en: `${S ? S.name.en : ''} ${L.node ? L.node.en : ''}` }, one: L.oneLine, body });
    }
    for (const [cat, list] of Object.entries(window.PRINCIPLES || {})) list.forEach((p, k) => {
      if (!LESSONS['pr-' + cat]) return;
      items.push({ id: `pr-${cat}@${k}`, kind: 'pr', ic: '📜', title: { zh: p.zh[0], en: p.en[0] }, sub: LESSONS['pr-' + cat].title, one: { zh: p.zh[1], en: p.en[1] }, body: { zh: p.zh.slice(2).join(' '), en: p.en.slice(2).join(' ') }, boost: 0.9 });
    });
    SEARCH.build(items);
  }
  function askOpen() {
    askIndex();
    let box = document.getElementById('askBox');
    if (!box) {
      box = document.createElement('div'); box.id = 'askBox'; box.className = 'askbox';
      box.innerHTML = `<form class="askf"><input id="askIn" type="search" enterkeyhint="send" autocomplete="off"><button type="submit" class="pri" aria-label="send">➤</button><button type="button" class="askx" data-askx aria-label="close">×</button></form><div class="askbody" id="askBody"></div>`;
      document.body.appendChild(box);
      const inp = box.querySelector('#askIn');
      inp.addEventListener('input', () => { ask.q = inp.value; askRender(); });
      box.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); ask.q = inp.value.trim(); if (ask.q) askAI(ask.q); inp.blur(); });
      box.addEventListener('click', (e) => {
        if (e.target.closest('[data-askx]')) return askClose();
        const hq = e.target.closest('[data-askhist]');
        if (hq) { const x = askLog()[+hq.dataset.askhist]; if (!x) return; ask.q = x.q; inp.value = x.q; ask.hist = x.a ? [{ q: x.q, a: x.a }] : []; askRender(); return; }
        if (e.target.closest('[data-askclear]')) { if (confirm(ZL('清空搜索历史？', 'Clear history?'))) { store.set('ask-history', []); askRender(); } return; }
        if (e.target.closest('[data-asknew]')) { ask.q = ''; inp.value = ''; ask.hist = []; askRender(); inp.focus(); return; }
        const a = e.target.closest('[data-askgo]'); if (!a) return;
        e.preventDefault(); if (ask.q.trim()) askRemember(ask.q.trim()); askClose(); askGo(a.dataset.askgo);
      });
    }
    box.querySelector('#askIn').placeholder = ZL('搜索或提问：比如“让对方难受”“开局”“车残局怎么下”', 'Search or ask: e.g. “pressure”, “openings”, “rook endgames”');
    box.querySelector('#askIn').value = ask.q;
    document.body.classList.add('asking'); askRender();
    box.querySelector('#askIn').focus(); // 要在点按钮的同一下里聚焦，iPad 才会弹出键盘
  }
  function askClose() { document.body.classList.remove('asking'); }
  function askGo(id) {
    if (id.startsWith('lib:')) {
      const x = id.slice(4);
      if (x.startsWith('#')) { location.hash = x; return; }
      const S = SECTIONS.find((s) => s.id === x); if (!S) return;
      if (S.special) return showSpecial(x);
      const first = S.chapters.flatMap((c) => c.topics.flatMap((tp) => tp.lessons)).find((l) => LESSONS[l]);
      st.section = x; if (first) go(first); return;
    }
    location.hash = '#' + id;
  }
  const askHits = (q) => (q && window.SEARCH ? SEARCH.query(q, 30) : []);
  const askTitle = (it) => T(it.title);
  function askAnswerHTML(a) {
    // AI 的回答：转义，**粗体**，[[课的id]] 变成链接
    return esc(a).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[\[([\w@:#-]+)\]\]/g, (m, id) => {
      const it = id.startsWith('lib:') || id.includes('@') || LESSONS[id] ? (askHits(ask.hist.length ? ask.hist[ask.hist.length - 1].q : '').find((x) => x.id === id) || (LESSONS[id] ? { id, title: LESSONS[id].title } : null)) : null;
      return it ? `<a href="#" data-askgo="${esc(id)}">${esc(askTitle(it))}</a>` : '';
    }).replace(/\n/g, '<br>');
  }
  function askRender() {
    const body = document.getElementById('askBody'); if (!body) return;
    const q = ask.q.trim(), hits = askHits(q);
    let h = '';
    for (const t of ask.hist) h += `<div class="askq">${esc(t.q)}</div><div class="aska">${t.err ? `<span class="muted">${esc(t.err)}</span>` : t.a == null ? `<span class="muted">${ZL('AI 正在想…', 'Thinking…')}</span>` : askAnswerHTML(t.a)}</div>`;
    if (ask.hist.length) h = `<div class="askh"><button type="button" class="asknew" data-asknew>＋ ${ZL('新问题', 'New question')}</button></div>` + h;
    if (!q && !ask.hist.length) {
      h += `<p class="muted">${ZL('打字就会列出相关的内容；按回车，AI 会根据课程内容回答（很专业的问题会建议去问老师）。', 'Type to see matching pages; press Enter and the AI answers from the course (very technical questions: ask a coach).')}</p>`;
      const L = askLog();
      if (L.length) h += `<div class="askh">🕘 ${ZL('历史', 'History')} <button type="button" class="askclr" data-askclear>${ZL('清空', 'Clear')}</button></div>` + L.map((x, i) => `<button type="button" class="askhi" data-askhist="${i}"><span>${x.a ? '🤖' : '🔍'}</span>${esc(x.q)}<span class="muted">${new Date(x.d).toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en', { month: 'numeric', day: 'numeric' })}</span></button>`).join('');
    }
    if (q) {
      h += `<div class="askh">${ZL(`找到 ${hits.length} 个相关内容`, `${hits.length} matches`)}</div>`;
      if (!hits.length) h += `<p class="muted">${ZL('没找到。换个说法试试，或者按回车问 AI。', 'Nothing found. Try other words, or press Enter to ask the AI.')}</p>`;
      for (const it of hits) {
        const sn = SEARCH.snippet(T(it.one) + ' ' + T(it.body || ''), q);
        const where = it.kind === 'lib' ? ZL('分区', 'Section') : it.sub ? SEARCH.strip(T(it.sub)) : '';
        h += `<a href="#" class="askr" data-askgo="${esc(it.id)}"><span class="aic">${it.ic || '📖'}</span><span><b>${esc(askTitle(it))}</b>${where ? ` <span class="muted">· ${esc(where)}</span>` : ''}<span class="asks">${esc(sn.pre)}<mark>${esc(sn.mark)}</mark>${esc(sn.post)}</span></span></a>`;
      }
    }
    body.innerHTML = h;
  }
  async function askAI(q) {
    const hits = askHits(q).slice(0, 8);
    const turn = { q, a: null }; ask.hist.push(turn); if (ask.hist.length > 4) ask.hist.shift();
    askRemember(q);
    askRender(); document.getElementById('askBody').scrollTop = 0;
    if (/claudeusercontent|claude\.ai/.test(location.hostname)) { turn.err = ZL('私人版（claude.ai）不能连外面的 AI，要问 AI 请用 GitHub 版。下面是搜索结果。', 'The claude.ai version can’t reach the AI; use the GitHub version to ask. Search results below.'); return askRender(); }
    if (!window.AI_URL) { turn.err = ZL('AI 还没接上（需要先部署中转服务）。下面是搜索结果。', 'AI isn’t connected yet. Search results below.'); return askRender(); }
    try {
      const r = await fetch(window.AI_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({
        q, lang: /[\u3400-\u9fff]/.test(q) ? 'zh' : 'en', hits: hits.map((it) => ({ id: it.id, t: SEARCH.strip(askTitle(it)), s: SEARCH.strip(T(it.one)).slice(0, 160) })),
        history: ask.hist.slice(0, -1).filter((t) => t.a).map((t) => ({ q: t.q, a: t.a.slice(0, 600) })),
      }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.a) throw new Error(d.error || r.status);
      turn.a = d.a; askRemember(q, d.a);
    } catch (e) { turn.err = ZL('AI 暂时连不上，请稍后再试。下面是搜索结果。', 'Couldn’t reach the AI. Search results below.'); }
    askRender();
  }
  {
    const fab = document.createElement('button'); fab.id = 'askFab'; fab.className = 'askfab'; fab.setAttribute('aria-label', '搜索 / 问 AI'); fab.textContent = '🔍';
    fab.addEventListener('click', () => (document.body.classList.contains('asking') ? askClose() : askOpen()));
    document.body.appendChild(fab);
    // 点框外面任何地方就收起来
    document.addEventListener('pointerdown', (e) => { if (document.body.classList.contains('asking') && !e.target.closest('#askBox, #askFab')) askClose(); }, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') askClose(); if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); askOpen(); } });
  }
  function libClick(e) {
    const a = e.target.closest('[data-libsec]'); if (!a) return false;
    e.preventDefault();
    const id = a.dataset.libsec, S = SECTIONS.find((x) => x.id === id);
    if (S.special) { showSpecial(id); return true; }
    const first = S.chapters.flatMap((c) => c.topics.flatMap((tp) => tp.lessons)).find((l) => LESSONS[l]);
    st.section = id; if (first) go(first);
    return true;
  }



  /* ---------- 我的学习记录：自己学的时候，记下每天学了什么、学了多久 ---------- */
  const fmtMin = (sec) => Math.round((sec || 0) / 60);
  function daySummary(d) {
    const r = prog.days[d] || {}, date = new Date((d + 1) * DAY - 1).toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en', { month: 'numeric', day: 'numeric', weekday: 'short' });
    const L1 = [`${(profile() || {}).name || ''} ${date} ${ZL('学习小结', 'study summary')}`, `⏱ ${ZL('学了', 'Studied')} ${fmtMin(r.sec)} ${ZL('分钟', 'min')}`];
    if (r.rv) L1.push(`🔁 ${ZL('复习', 'Review')} ${r.rv} ${ZL('张，答对', 'cards, right')} ${pct(r.rvok / r.rv)}`);
    if ((r.ls || []).length) L1.push(`📖 ${ZL('看了', 'Opened')}：${r.ls.map((l) => T(LESSONS[l] ? (LESSONS[l].node || LESSONS[l].title) : l)).join(ZL('、', ', '))}`);
    if (r.ex) L1.push(`✅ ${ZL('课里的练习做对', 'Lesson exercises solved')} ${r.ex}`);
    if (r.pz) L1.push(`🧩 ${ZL('谜题', 'Puzzles')} ${r.pz} ${ZL('道，一次做对', 'solved, first try')} ${r.pzok}`);
    if (r.th) L1.push(`⏱ ${ZL('出声思考', 'Think-aloud')} ${r.th} ${ZL('个局面', 'positions')}`);
    if (r.pg) L1.push(`✍ ${ZL('赛后复盘', 'Post-game reviews')} ${r.pg}`);
    const pend = Object.entries(prog.fey).filter(([, f]) => f && f.pending && !f.heard).length;
    if (pend) L1.push(`📝 ${ZL(`有 ${pend} 课写好了讲解，等爸爸检查`, `${pend} written explanations waiting for Dad`)}`);
    return L1.join('\n');
  }
  function renderDad() {
    const d0 = window.SRS.dayNum(Date.now());
    let h = `<h1>📊 ${ZL('我的学习记录', 'My study log')}</h1><p class="muted">${ZL(`存档：${esc((profile() || {}).name || '')}。这里记下你每天学了什么、学了多久（只算真正在用的时间）。每周看一次：哪天没学、哪类练习做得少。`, `Save: ${esc((profile() || {}).name || '')}. What you studied each day and for how long (active time only). Check it weekly: which days you skipped, which practice you did least.`)}</p>`;
    // 最近 7 天
    h += `<h2>📅 ${ZL('最近 7 天', 'Last 7 days')}</h2><div class="tblwrap"><table class="tbl dad7"><tr><th>${ZL('日期', 'Date')}</th><th>${ZL('分钟', 'Min')}</th><th>${ZL('复习（对）', 'Review (right)')}</th><th>${ZL('看的课', 'Lessons')}</th><th>${ZL('练习', 'Exercises')}</th><th>${ZL('谜题（对）', 'Puzzles (right)')}</th><th>${ZL('出声思考', 'Think')}</th><th>${ZL('复盘', 'Reviews')}</th></tr>`;
    let tot = 0;
    for (let i = 0; i < 7; i++) {
      const d = d0 - i, r = prog.days[d] || {}, m = fmtMin(r.sec); tot += m;
      const date = new Date((d + 1) * DAY - 1).toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en', { month: 'numeric', day: 'numeric', weekday: 'short' });
      h += `<tr class="${m >= 25 ? 'good' : m ? '' : 'none'}"><td>${i === 0 ? ZL('今天', 'Today') : date}</td><td><b>${m}</b></td><td>${r.rv ? `${r.rv}（${pct(r.rvok / r.rv)}）` : '–'}</td><td>${(r.ls || []).map((l) => `<a href="#${l}">${esc(T(LESSONS[l] ? (LESSONS[l].node || LESSONS[l].title) : l))}</a>`).join('、') || '–'}</td><td>${r.ex || '–'}</td><td>${r.pz ? `${r.pz}（${r.pzok}）` : '–'}</td><td>${r.th || '–'}</td><td>${r.pg || '–'}</td></tr>`;
    }
    h += `</table></div><p class="muted">${ZL(`7 天一共 ${tot} 分钟（目标：每天 30 分钟，一周 210 分钟）。`, `${tot} minutes in 7 days (goal: 30 a day, 210 a week).`)}</p>`;
    // 学习路线进度
    const stages = pathStages(), nx = nextLesson();
    h += `<h2>🧭 ${ZL('学习路线进度', 'Path progress')}</h2><div class="mrows">`;
    stages.forEach((s2) => { const n = s2.lessons.filter((l) => lessonState(l) === 'mastered').length, p2 = s2.lessons.filter((l) => prog.fey[l] && prog.fey[l].pending && !prog.fey[l].heard).length; h += `<div class="mrow"><span class="mn">${esc(T(s2.name))}</span><span class="mbar"><i class="l3" style="flex:${n}"></i><i class="l1" style="flex:${p2}"></i><i class="l0" style="flex:${s2.lessons.length - n - p2}"></i></span><span class="mc">★ ${n}/${s2.lessons.length}</span></div>`; });
    h += `</div><div class="legend"><span><i class="sw l3"></i>${ZL('讲清楚了（★）', 'Explained (★)')}</span><span><i class="sw l1"></i>${ZL('自己讲完了，还没讲给爸爸听', 'Self-explained, not yet told Dad')}</span><span><i class="sw l0"></i>${ZL('还没学完', 'Not yet')}</span></div>`;
    if (nx) h += `<p>${ZL('下一课：', 'Next lesson: ')}<a href="#${nx.lid}">${esc(T(LESSONS[nx.lid].title))}</a></p>`;
    // 其他指标
    const studied = cards().filter((c) => prog.srs[c.key] && prog.srs[c.key].last);
    const avgR = studied.length ? studied.reduce((a, c) => a + SRS.R(prog.srs[c.key], Date.now()), 0) / studied.length : 0;
    const recent = prog.think.slice(-10);
    h += `<h2>📈 ${ZL('掌握情况', 'Mastery')}</h2><ul><li>${ZL(`复习卡：正在记 ${studied.length} 张，现在平均记得 ${studied.length ? pct(avgR) : '–'}。`, `Review: ${studied.length} cards in memory, average recall ${studied.length ? pct(avgR) : '–'}.`)} <a href="#review">${ZL('看记忆曲线', 'Memory curve')} →</a></li>`;
    if (recent.length) h += `<li>${ZL(`出声思考（最近 ${recent.length} 次）：安全检查 ${pct(recent.filter((r) => r.steps.includes('safe')).length / recent.length)}，自己说出棋理 ${pct(recent.filter((r) => r.prin).length / recent.length)}，按时完成 ${pct(recent.filter((r) => r.used <= r.budget * 1000).length / recent.length)}。`, `Think-aloud (last ${recent.length}): blunder check ${pct(recent.filter((r) => r.steps.includes('safe')).length / recent.length)}, named a principle ${pct(recent.filter((r) => r.prin).length / recent.length)}, on time ${pct(recent.filter((r) => r.used <= r.budget * 1000).length / recent.length)}.`)}</li>`;
    if (prog.reviews.length) h += `<li>${ZL(`赛后复盘：${prog.reviews.length} 盘。`, `Post-game reviews: ${prog.reviews.length}.`)} <a href="#postgame">${ZL('看最常见的错误', 'Most common errors')} →</a></li>`;
    h += '</ul>';
    h += `<div class="btns"><button data-dadcopy="1">📋 ${ZL('复制今天的小结（可以发给爸爸）', 'Copy today’s summary (to send Dad)')}</button></div><div id="dadMsg" class="muted"></div>`;
    $('#lesson').innerHTML = h;
  }
  function copyText(txt, el) {
    const done = () => { if (el) el.textContent = ZL('已复制，可以粘贴到微信里。', 'Copied: paste it into a message.'); };
    const show = () => { if (el) el.innerHTML = `<textarea rows="8" style="width:100%">${esc(txt)}</textarea>`; };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, show); else show();
  }
  function dadClick(e) {
    const ok = e.target.closest('[data-dadok]'); if (ok) { const f = prog.fey[ok.dataset.dadok]; f.heard = Date.now(); delete f.pending; delete f.redo; saveProg(); renderDad(); renderTabs(); return true; }
    const rd = e.target.closest('[data-dadredo]'); if (rd) { const f = prog.fey[rd.dataset.dadredo]; delete f.pending; f.redo = Date.now(); saveProg(); renderDad(); return true; }
    if (e.target.closest('[data-dadcopy]')) { copyText(daySummary(window.SRS.dayNum(Date.now())), document.getElementById('dadMsg')); return true; }
    return false;
  }

  /* ---------- 大师开局库 · 范例对局 · 猜着法（数据：lichess 大师对局库 + Stockfish，见 tools/masters*.js） ---------- */
  const MS = window.MASTERS || null;
  const ROOTNAME = {
    catalan: Z('卡塔兰（执白）', 'Catalan (White)'), carokann: Z('卡罗-康（执黑）', 'Caro-Kann (Black)'),
    kan: Z('西西里坎氏（执黑）', 'Sicilian Kan (Black)'), french: Z('法兰西（执黑）', 'French (Black)'),
  };
  const LABELNAME = { open: Z('开放式（黑方吃 c4）', 'Open (…dxc4)'), closed: Z('封闭式（黑方不吃 c4）', 'Closed (no …dxc4)'), classical: Z('古典变化（…Bf5）', 'Classical (…Bf5)'), advance: Z('前进变化', 'Advance variation'), main: Z('主变（Bd3）', 'Main line (Bd3)') };
  const PLANCARD = { catalan: 'pc-catalan', carokann: 'pc-carokann', kan: 'pc-kan', french: 'pc-french' };
  const mt = { root: null, path: [], game: null, ply: 0, mode: 'view', gs: null };
  const mkey = (s) => E.toFEN(s).split(' ').slice(0, 4).join(' ');
  const mUci = (s, u) => E.legalMoves(s).find((m) => E.sqName(m.from) + E.sqName(m.to) === u.slice(0, 4) && (!m.promo || m.promo.toLowerCase() === (u[4] || 'q')));
  const mRoot = () => MS.roots.find((r) => r.id === mt.root) || MS.roots[0];
  function mState() { const R = mRoot(); let s = E.parseFEN(R.fen), last = null; for (const u of mt.path) { const m = mUci(s, u); if (!m) break; last = m; s = E.makeMove(s, m); } return { s, last }; }
  // 学习者自己在这些局面走过的棋（只有私人版有）
  const meData = () => { const me = window.MASTERS_ME; const w = learner(); return me && w && me[w] ? me[w] : null; };
  function pathTo(targetKey) {
    // 在开局树里找一条从起点到这个局面的走法（广度优先）
    const R = mRoot(); const start = E.parseFEN(R.fen);
    const seen = new Set([mkey(start)]); const q = [[start, []]];
    while (q.length) {
      const [s, p] = q.shift(); const k = mkey(s); if (k === targetKey) return p;
      const node = MS.tree[k]; if (!node || p.length > 20) continue;
      for (const m of node.m) { const mv = mUci(s, m[1]); if (!mv) continue; const s2 = E.makeMove(s, mv), k2 = mkey(s2); if (seen.has(k2) || !MS.tree[k2] && k2 !== targetKey) continue; seen.add(k2); q.push([s2, [...p, m[1]]]); }
    }
    return null;
  }
  function wdbBar(w, d, b) {
    const t = w + d + b || 1;
    return `<span class="wdb" title="${ZL('白胜', 'White')} ${pct(w / t)} · ${ZL('和', 'Draw')} ${pct(d / t)} · ${ZL('黑胜', 'Black')} ${pct(b / t)}"><i class="w" style="flex:${w}">${w / t > 0.18 ? pct(w / t) : ''}</i><i class="d" style="flex:${d}">${d / t > 0.18 ? pct(d / t) : ''}</i><i class="b" style="flex:${b}">${b / t > 0.18 ? pct(b / t) : ''}</i></span>`;
  }
  function renderMasters() {
    let h = `<h1>${ZL('大师开局库', 'Master opening library')}</h1>`;
    if (!MS) { $('#lesson').innerHTML = h + `<p class="muted">${ZL('数据还没有加载。', 'Data not loaded.')}</p>`; return; }
    if (!mt.root) mt.root = MS.roots[0].id;
    h += `<p class="muted">${ZL(`数据来自 lichess 大师对局库（200 万盘以上大师级线下对局，下载于 ${MS.fetched.slice(0, 10)}）。每一步显示大师们最常走的棋、对局数和胜率。`, `From the lichess masters database (2M+ master over-the-board games, downloaded ${MS.fetched.slice(0, 10)}). Each step shows the most-played master moves, game counts and results.`)}</p>`;
    h += `<div class="rtabs">${MS.roots.map((r) => `<button data-mroot="${r.id}" class="${r.id === mt.root ? 'on' : ''}">${esc(T(ROOTNAME[r.id] || { zh: r.id, en: r.id }))}</button>`).join('')}</div>`;
    if (mt.game) { h += gameHTML(); $('#lesson').innerHTML = h; return; }
    const R = mRoot(), { s, last } = mState(), k = mkey(s), node = MS.tree[k], me = meData();
    const cs = { s, flip: R.side === 'b', marks: {}, last };
    // 走过的棋
    let crumbs = '', s0 = E.parseFEN(R.fen), mvn = +R.fen.split(' ')[5] || 1;
    const sanPath = [];
    for (const u of mt.path) { const m = mUci(s0, u); if (!m) break; sanPath.push((s0.turn === 'w' ? `${mvn}.` : (sanPath.length ? '' : `${mvn}…`)) + E.san(s0, m)); if (s0.turn === 'b') mvn++; s0 = E.makeMove(s0, m); }
    h += `<div class="mgrid"><div>${miniBoard(cs, false)}<div class="btns"><button data-mback="1" ${mt.path.length ? '' : 'disabled'}>◀ ${ZL('退一步', 'Back')}</button><button data-mhome="1" ${mt.path.length ? '' : 'disabled'}>⏮ ${ZL('回到起点', 'Start')}</button></div></div><div>`;
    h += `<div class="mline">${esc(T(ROOTNAME[R.id]))}${sanPath.length ? ' · ' + sanPath.join(' ') : ''}</div>`;
    if (node && node.o) h += `<div class="muted">${esc(node.o[0])} ${esc(node.o[1])}</div>`;
    if (!node) h += `<p class="muted">${ZL('这个局面之后大师对局太少，没有下载更多数据。', 'Too few master games after this position; no further data.')}</p>`;
    else {
      const tot = node.n[0] + node.n[1] + node.n[2];
      const mine = me && me[k];
      h += `<p class="muted">${ZL(`大师对局 ${tot.toLocaleString()} 盘`, `${tot.toLocaleString()} master games`)} ${wdbBar(...node.n)}</p>`;
      h += `<div class="tblwrap"><table class="tbl mtbl"><tr><th>${ZL('着法', 'Move')}</th><th>${ZL('盘数', 'Games')}</th><th>${ZL('白胜 / 和 / 黑胜', 'W / D / B')}</th><th>${ZL('平均等级分', 'Avg rating')}</th>${me ? `<th>${ZL('你走过', 'You played')}</th>` : ''}</tr>`;
      for (const m of node.m) {
        const g = m[2] + m[3] + m[4], my = mine && mine[m[0]];
        h += `<tr data-mmove="${m[1]}" class="click"><td><b>${esc(m[0])}</b></td><td>${g.toLocaleString()} <span class="muted">${pct(g / tot)}</span></td><td>${wdbBar(m[2], m[3], m[4])}</td><td>${m[5] || ''}</td>${me ? `<td>${my ? ZL(`${my[0]} 次，得分 ${pct(my[1] / my[0])}`, `${my[0]}×, ${pct(my[1] / my[0])}`) : ''}</td>` : ''}</tr>`;
      }
      h += '</table></div>';
      if (mine) {
        const others = Object.entries(mine).filter(([san]) => !node.m.some((m) => m[0] === san));
        if (others.length) h += `<div class="fb bad">⚠️ ${ZL('你在这里还走过大师们很少走的：', 'Here you also played moves masters rarely choose: ')}${others.map(([san, v]) => `<b>${esc(san)}</b>（${v[0]} ${ZL('次，得分', '×, score')} ${pct(v[1] / v[0])}）`).join('、')}</div>`;
      }
      h += `<p class="muted">${ZL('点表格里的一步，往下看。', 'Tap a move in the table to go deeper.')}</p>`;
    }
    h += '</div></div>';
    // 你和大师不一样的地方
    if (me) {
      const diffs = [];
      for (const [kk, mv] of Object.entries(me)) {
        const nd = MS.tree[kk]; if (!nd) continue;
        const tot = nd.n[0] + nd.n[1] + nd.n[2];
        for (const [san, v] of Object.entries(mv)) {
          const mm = nd.m.find((x) => x[0] === san), share = mm ? (mm[2] + mm[3] + mm[4]) / tot : 0;
          if (share < 0.08 && v[0] >= 2) diffs.push({ k: kk, san, n: v[0], sc: v[1] / v[0], top: nd.m[0] && nd.m[0][0], share });
        }
      }
      // 只留属于当前这个开局的局面
      const mineHere = diffs.map((d) => ({ ...d, p: pathTo(d.k) })).filter((d) => d.p).sort((a, b) => b.n - a.n).slice(0, 6);
      h += `<h2>${ZL('你和大师不一样的地方', 'Where you differ from the masters')}</h2>`;
      if (mineHere.length) h += `<p class="muted">${ZL('这些局面里，你常走的棋大师们很少走（少于 8%）。不一定是错的，但值得看看大师们为什么不走。', 'In these positions your usual move is rare among masters (under 8%). Not necessarily wrong, but worth seeing why they avoid it.')}</p><ul class="mdiff">${mineHere.map((d) => `<li><a href="#masters" data-mjump="${d.p.join(',')}">${ZL(`你走 <b>${esc(d.san)}</b>（${d.n} 次，得分 ${pct(d.sc)}）· 大师最常走 <b>${esc(d.top)}</b>`, `You: <b>${esc(d.san)}</b> (${d.n}×, ${pct(d.sc)}) · masters: <b>${esc(d.top)}</b>`)}</a></li>`).join('')}</ul>`;
      else h += `<p class="muted">${ZL('在这个开局里，你常走的棋和大师们一致。', 'In this opening your usual moves match the masters.')}</p>`;
    }
    // 范例对局
    const games = MS.games.filter((g) => g.root === mt.root);
    h += `<h2>${ZL('范例对局', 'Model games')}</h2><p class="muted">${ZL('都是大师用这个开局赢下来的真实对局。先“看对局”，再“猜着法”：自己当赢的那一方，每一步先猜再看大师怎么走。', 'Real master wins with this opening. First watch, then play “guess the move”: take the winning side and guess each move before seeing the master’s.')}${PLANCARD[mt.root] && LESSONS[PLANCARD[mt.root]] ? ` <a href="#${PLANCARD[mt.root]}">${ZL('先看计划卡', 'Plan card first')} →</a>` : ''}</p>`;
    h += `<div class="mgames">${games.map((g) => { const best = (prog.guess || {})[g.id]; return `<div class="mgame"><div><b>${esc(g.w.name)}</b> (${g.w.rating}) – <b>${esc(g.b.name)}</b> (${g.b.rating}) · ${g.year} · ${esc(g.result)}<div class="muted">${esc(g.event || '')} · ${esc(T(LABELNAME[g.label] || { zh: g.label, en: g.label }))} · ${Math.ceil(g.moves.length / 2)} ${ZL('回合', 'moves')}${best ? ' · ' + ZL(`猜着法最好成绩 ${best}%`, `best guess score ${best}%`) : ''}</div></div><div class="btns"><button data-mgame="${g.id}">${ZL('看对局', 'Watch')}</button><button class="pri" data-mguess="${g.id}">${ZL('猜着法', 'Guess the move')}</button></div></div>`; }).join('')}</div>`;
    $('#lesson').innerHTML = h;
    if (st.fromToday) todayBar();
  }
  // 对局查看 / 猜着法
  function gStates(g) { let s = E.parseFEN(E.START); const st = [{ s, m: null }]; for (const san of g.moves) { const m = E.legalMoves(s).find((x) => E.san(s, x) === san); if (!m) break; s = E.makeMove(s, m); st.push({ s, m }); } return st; }
  function evalTxt(cp) { return Math.abs(cp) >= 1400 ? (cp > 0 ? ZL('白方胜势', 'White winning') : ZL('黑方胜势', 'Black winning')) : (cp >= 0 ? '+' : '') + (cp / 100).toFixed(1); }
  function gameHTML() {
    const g = mt.game, st = gStates(g), sideW = g.side === 'w', winner = sideW ? g.w.name : g.b.name;
    const ply = Math.min(mt.ply, st.length - 1), cur = st[ply];
    let h = `<div class="btns"><button data-mclose="1">← ${ZL('回到开局库', 'Back to the library')}</button></div>`;
    h += `<h2>${esc(g.w.name)} – ${esc(g.b.name)} · ${g.year} · ${esc(g.result)}</h2>`;
    if (mt.mode === 'guess') {
      const gs = mt.gs;
      const cs = { s: cur.s, flip: !sideW, marks: {}, last: cur.m, sel: gs.sel === undefined ? -1 : gs.sel, targets: gs.targets || [] };
      h += `<div class="mgrid"><div>${miniBoard(cs, !gs.shown && !gs.done)}</div><div>`;
      h += `<div class="gscore">${ZL(`得分 ${gs.pts} / ${gs.max}`, `Score ${gs.pts} / ${gs.max}`)} · ${ZL(`和大师一样 ${gs.same} 步`, `matched ${gs.same}`)}</div>`;
      if (gs.done) {
        const p = gs.max ? Math.round((100 * gs.pts) / gs.max) : 0;
        h += `<div class="fb good">🏁 ${ZL(`猜完了！一共 ${gs.n} 步，和大师走得一样的有 ${gs.same} 步，得分 ${p}%。`, `Done! ${gs.n} moves, ${gs.same} matched the master, score ${p}%.`)}</div><p class="muted">${ZL('分数高低不重要，重要的是那些猜错的地方：大师为什么那样走？用的是哪条棋理？', 'The score matters less than the misses: why did the master play that? Which principle?')}</p><div class="btns"><button data-mguess="${g.id}">${ZL('再来一次', 'Again')}</button><button data-mgame="${g.id}">${ZL('看完整对局', 'Watch the game')}</button></div>`;
      } else if (gs.shown) {
        const r = gs.res;
        h += `<div class="fb ${r.pts === 3 ? 'good' : r.pts ? 'info' : 'bad'}">${r.msg}</div>`;
        h += `<div class="btns"><button class="pri" data-mnext="1">${ZL('下一步', 'Next')} →</button></div>`;
      } else {
        h += `<p><b>${ZL(`你是${sideW ? '白方' : '黑方'}（${esc(winner)}）。`, `You are ${sideW ? 'White' : 'Black'} (${esc(winner)}).`)}</b> ${ZL('先用五步想一想，再在棋盘上走出你的一步。', 'Think with the five steps, then play your move on the board.')}</p><p class="muted">${ZL(`第 ${Math.floor(ply / 2) + 1} 回合 · 对方刚走了 ${cur.m ? esc(E.san(st[ply - 1].s, cur.m)) : ''}`, `Move ${Math.floor(ply / 2) + 1} · opponent just played ${cur.m ? esc(E.san(st[ply - 1].s, cur.m)) : ''}`)}</p><p class="muted">${ZL('计分：和大师一样 3 分；引擎认为差不多好（差 0.3 以内）2 分；还可以（差 0.8 以内）1 分。', 'Scoring: same as the master 3; engine says nearly as good (within 0.3) 2; reasonable (within 0.8) 1.')}</p>`;
      }
      h += '</div></div>';
      return h;
    }
    const cs = { s: cur.s, flip: !sideW, marks: {}, last: cur.m };
    const keyAt = g.key.find((x) => x.ply === ply);
    h += `<div class="mgrid"><div>${miniBoard(cs, false)}<div class="btns"><button data-mply="0">⏮</button><button data-mply="${ply - 1}">◀</button><button data-mply="${ply + 1}">▶</button><button data-mply="${st.length - 1}">⏭</button></div><div class="muted">${ZL('引擎评分', 'Engine')}: ${evalTxt(g.ev[ply] || 0)}</div></div><div>`;
    if (keyAt) {
      const mover = (ply % 2 === 1) ? g.w.name : g.b.name;
      h += `<div class="fb info">🔑 ${ZL(`关键时刻：${esc(mover)} 走了 <b>${esc(g.moves[ply - 1])}</b>，评分变化 ${((keyAt.gain) / 100).toFixed(1)}。${keyAt.better ? `更好的是 <b>${esc(keyAt.better)}</b>。` : ''}看看 ${esc(winner)} 接下来怎么利用。`, `Key moment: ${esc(mover)} played <b>${esc(g.moves[ply - 1])}</b>, evaluation swing ${((keyAt.gain) / 100).toFixed(1)}.${keyAt.better ? ` Better was <b>${esc(keyAt.better)}</b>.` : ''} Watch how ${esc(winner)} exploits it.`)}</div>`;
    }
    h += `<div class="mmoves">`;
    for (let i = 0; i < g.moves.length; i++) {
      if (i % 2 === 0) h += `<span class="mn">${i / 2 + 1}.</span>`;
      const isKey = g.key.some((x) => x.ply === i + 1);
      h += `<a href="#masters" data-mply="${i + 1}" class="${i + 1 === ply ? 'on' : ''} ${isKey ? 'key' : ''}">${esc(g.moves[i])}</a> `;
    }
    h += `</div><p class="muted">${ZL('🔑 = 关键时刻：输的一方在这里走错，赢的一方抓住了机会。点着法跳到那一步。', '🔑 = key moment: the losing side went wrong here and the winner took the chance. Tap a move to jump there.')}</p>`;
    h += `<div class="btns"><button class="pri" data-mguess="${g.id}">${ZL('猜着法：自己当', 'Guess the move as')} ${esc(winner)}</button></div></div></div>`;
    return h;
  }
  function startGuess(g) {
    const plies = Object.keys(g.guess).map(Number).sort((a, b) => a - b);
    mt.game = g; mt.mode = 'guess'; mt.ply = plies[0] || 16;
    mt.gs = { plies, i: 0, pts: 0, max: 0, same: 0, n: 0, shown: false, done: !plies.length, sel: -1, targets: [] };
  }
  function guessMove(san) {
    const g = mt.game, gs = mt.gs, ply = mt.ply, master = g.moves[ply], list = g.guess[ply] || [];
    const best = list[0] ? list[0][1] : 0, mine = list.find((x) => x[0] === san);
    let pts = 0, msg;
    if (san === master) { pts = 3; gs.same++; msg = ZL(`✅ 和大师一样：<b>${esc(san)}</b>！`, `✅ Same as the master: <b>${esc(san)}</b>!`); }
    else if (mine && best - mine[1] <= 30) { pts = 2; msg = ZL(`👍 你走 <b>${esc(san)}</b>，大师走 <b>${esc(master)}</b>。引擎认为你的也差不多好（只差 ${((best - mine[1]) / 100).toFixed(1)}）。`, `👍 You: <b>${esc(san)}</b>, master: <b>${esc(master)}</b>. The engine rates yours nearly as good (−${((best - mine[1]) / 100).toFixed(1)}).`); }
    else if (mine && best - mine[1] <= 80) { pts = 1; msg = ZL(`🙂 你走 <b>${esc(san)}</b>，大师走 <b>${esc(master)}</b>。你的还可以（差 ${((best - mine[1]) / 100).toFixed(1)}）。想一想大师为什么那样走。`, `🙂 You: <b>${esc(san)}</b>, master: <b>${esc(master)}</b>. Yours is reasonable (−${((best - mine[1]) / 100).toFixed(1)}). Why did the master choose his?`); }
    else msg = ZL(`❌ 你走 <b>${esc(san)}</b>，大师走 <b>${esc(master)}</b>。${mine ? `引擎认为你的差了 ${((best - mine[1]) / 100).toFixed(1)}。` : '你的这步不在引擎的前五名里。'}先想：大师这一步的<b>目的</b>是什么？`, `❌ You: <b>${esc(san)}</b>, master: <b>${esc(master)}</b>. ${mine ? `The engine rates yours −${((best - mine[1]) / 100).toFixed(1)}.` : 'Yours isn’t in the engine’s top five.'} First ask: what is the master’s move <b>for</b>?`);
    if (list[0] && list[0][0] !== master && san !== list[0][0]) msg += `<br><span class="muted">${ZL(`（引擎最喜欢的是 ${esc(list[0][0])}）`, `(engine’s top choice: ${esc(list[0][0])})`)}</span>`;
    gs.pts += pts; gs.max += 3; gs.n++; gs.shown = true; gs.res = { pts, msg };
  }
  function guessNext() {
    const g = mt.game, gs = mt.gs;
    gs.i++; gs.shown = false; gs.sel = -1; gs.targets = [];
    if (gs.i >= gs.plies.length) {
      gs.done = true; mt.ply = gs.plies[gs.plies.length - 1] + 1;
      const p = gs.max ? Math.round((100 * gs.pts) / gs.max) : 0;
      prog.guess = prog.guess || {}; prog.guess[g.id] = Math.max(prog.guess[g.id] || 0, p); logDay('gm'); saveProg();
    } else mt.ply = gs.plies[gs.i];
  }
  function mastersClick(e) {
    const r = e.target.closest('[data-mroot]'); if (r) { mt.root = r.dataset.mroot; mt.path = []; mt.game = null; renderMasters(); return true; }
    const mv = e.target.closest('[data-mmove]'); if (mv) { mt.path.push(mv.dataset.mmove); renderMasters(); return true; }
    if (e.target.closest('[data-mback]')) { mt.path.pop(); renderMasters(); return true; }
    if (e.target.closest('[data-mhome]')) { mt.path = []; renderMasters(); return true; }
    const j = e.target.closest('[data-mjump]'); if (j) { e.preventDefault(); mt.path = j.dataset.mjump ? j.dataset.mjump.split(',') : []; renderMasters(); window.scrollTo({ top: 0, behavior: 'smooth' }); return true; }
    const gm = e.target.closest('[data-mgame]'); if (gm) { mt.game = MS.games.find((x) => x.id === gm.dataset.mgame); mt.mode = 'view'; mt.ply = (mt.game.key[0] || { ply: 0 }).ply; renderMasters(); window.scrollTo({ top: 0 }); return true; }
    const gu = e.target.closest('[data-mguess]'); if (gu) { startGuess(MS.games.find((x) => x.id === gu.dataset.mguess)); renderMasters(); window.scrollTo({ top: 0 }); return true; }
    if (e.target.closest('[data-mclose]')) { mt.game = null; renderMasters(); return true; }
    const pl = e.target.closest('[data-mply]'); if (pl) { e.preventDefault(); mt.ply = Math.max(0, Math.min(mt.game.moves.length, +pl.dataset.mply)); renderMasters(); return true; }
    if (e.target.closest('[data-mnext]')) { guessNext(); renderMasters(); return true; }
    const sq = e.target.closest('[data-msq]');
    if (sq && mt.game && mt.mode === 'guess' && !mt.gs.shown && !mt.gs.done) {
      const st = gStates(mt.game), cs = { s: st[mt.ply].s, sel: mt.gs.sel, targets: mt.gs.targets || [] };
      const res = tapSquare(cs, +sq.dataset.msq);
      if (res) guessMove(res.san); else { mt.gs.sel = cs.sel; mt.gs.targets = cs.targets; }
      renderMasters(); return true;
    }
    return false;
  }


  /* ---------- 棋盘：自由摆棋、从任意局面走棋（讲解时“摆一个例子给我看”） ---------- */
  const fb = { s: E.parseFEN(E.START), hist: [], flip: false, edit: false, pal: 'P', sel: -1, targets: [], last: null, msg: '' };
  const PAL = ['K', 'Q', 'R', 'B', 'N', 'P', 'k', 'q', 'r', 'b', 'n', 'p', 'x'];
  function fenFromBoard(b, turn) {
    let rows = [];
    for (let r = 0; r < 8; r++) { let row = '', e = 0; for (let f = 0; f < 8; f++) { const p = b[r * 8 + f]; if (!p) { e++; continue; } if (e) { row += e; e = 0; } row += p; } if (e) row += e; rows.push(row); }
    // 王和车在原位时保留易位权
    let c = '';
    if (b[60] === 'K' && b[63] === 'R') c += 'K'; if (b[60] === 'K' && b[56] === 'R') c += 'Q';
    if (b[4] === 'k' && b[7] === 'r') c += 'k'; if (b[4] === 'k' && b[0] === 'r') c += 'q';
    return `${rows.join('/')} ${turn} ${c || '-'} - 0 1`;
  }
  function renderBoardPage() {
    let h = `<h1>${ZL('棋盘：摆棋和走棋', 'Board: set up and play')}</h1><p class="muted">${ZL('讲解的时候用：“摆一个例子给我看”。可以从开局走，也可以自己摆一个局面再走。', 'For explaining: “set up an example and show me”. Play from the start, or set up any position and play from it.')}</p>`;
    const cs = { s: fb.s, flip: fb.flip, marks: {}, last: fb.last, sel: fb.sel, targets: fb.targets };
    h += `<div class="mgrid"><div class="bigboard">${miniBoard(cs, true)}</div><div>`;
    h += `<div class="rtabs"><button data-fbmode="play" class="${!fb.edit ? 'on' : ''}">♟ ${ZL('走棋', 'Play')}</button><button data-fbmode="edit" class="${fb.edit ? 'on' : ''}">✋ ${ZL('摆棋', 'Set up')}</button></div>`;
    if (fb.edit) {
      h += `<p class="muted">${ZL('先选一个子，再点格子放上去；选🧽再点格子就是拿掉。摆好以后选谁先走，点“开始走棋”。', 'Pick a piece, then tap squares to place it; pick 🧽 to remove. Choose who moves, then “Start playing”.')}</p><div class="pal">${PAL.map((p) => `<button data-fbpal="${p}" class="${fb.pal === p ? 'on' : ''}">${p === 'x' ? '🧽' : `<span class="pc ${p === p.toUpperCase() ? 'w' : 'b'}">${GLYPH[p.toLowerCase()]}${VS}</span>`}</button>`).join('')}</div>`;
      h += `<div class="btns"><button data-fbturn="w" class="${fb.s.turn === 'w' ? 'on' : ''}">${ZL('白方先走', 'White to move')}</button><button data-fbturn="b" class="${fb.s.turn === 'b' ? 'on' : ''}">${ZL('黑方先走', 'Black to move')}</button></div>`;
      h += `<div class="btns"><button data-fbclear="1">${ZL('清空棋盘', 'Clear board')}</button><button data-fbstart="1">${ZL('摆回开局', 'Start position')}</button><button class="pri" data-fbgo="1">▶ ${ZL('开始走棋', 'Start playing')}</button></div>`;
    } else {
      const st = E.status(fb.s);
      h += `<p><b>${fb.s.turn === 'w' ? ZL('白方走', 'White to move') : ZL('黑方走', 'Black to move')}</b>${st === 'checkmate' ? ' · ' + ZL('将杀！', 'Checkmate!') : st ? ' · ' + ZL('和棋', 'Draw') : E.inCheck(fb.s) ? ' · ' + ZL('将军', 'Check') : ''}</p>`;
      h += `<div class="mmoves fbmoves">${fb.hist.map((x, i) => `${i % 2 === 0 ? `<span class="mn">${i / 2 + 1}.</span>` : ''}${esc(x.san)} `).join('') || `<span class="muted">${ZL('点一个子，再点要去的格子。', 'Tap a piece, then its target square.')}</span>`}</div>`;
      h += `<div class="btns"><button data-fbundo="1" ${fb.hist.length ? '' : 'disabled'}>↶ ${ZL('悔一步', 'Undo')}</button><button data-fbflip="1">⇅ ${ZL('翻转棋盘', 'Flip')}</button><button data-fbstart="1">${ZL('回到开局', 'Start position')}</button></div>`;
    }
    h += `<div class="pgrow fbfen"><input id="fbFen" value="${esc(E.toFEN(fb.s))}"><button data-fbload="1">${ZL('用这个 FEN', 'Load FEN')}</button><button data-fbcopy="1">📋 ${ZL('复制 FEN', 'Copy FEN')}</button></div><div class="muted" id="fbMsg">${fb.msg || ZL('FEN 是记录一个局面的一行文字：chess.com 分析页“分享”里能复制，也能贴到这里。', 'FEN is one line describing a position: copy it from chess.com’s Share, or paste one here.')}</div>`;
    h += '</div></div>';
    $('#lesson').innerHTML = h; fb.msg = '';
    if (st.fromToday) todayBar();
  }
  function boardClick(e) {
    const md = e.target.closest('[data-fbmode]'); if (md) { fb.edit = md.dataset.fbmode === 'edit'; fb.sel = -1; fb.targets = []; renderBoardPage(); return true; }
    const pl = e.target.closest('[data-fbpal]'); if (pl) { fb.pal = pl.dataset.fbpal; renderBoardPage(); return true; }
    const tn = e.target.closest('[data-fbturn]'); if (tn) { fb.s = E.parseFEN(fenFromBoard(fb.s.b, tn.dataset.fbturn)); renderBoardPage(); return true; }
    if (e.target.closest('[data-fbclear]')) { fb.s = E.parseFEN('8/8/8/8/8/8/8/8 w - - 0 1'); fb.hist = []; fb.last = null; renderBoardPage(); return true; }
    if (e.target.closest('[data-fbstart]')) { fb.s = E.parseFEN(E.START); fb.hist = []; fb.last = null; fb.sel = -1; fb.targets = []; renderBoardPage(); return true; }
    if (e.target.closest('[data-fbgo]')) {
      const kings = fb.s.b.filter((p) => p === 'K').length === 1 && fb.s.b.filter((p) => p === 'k').length === 1;
      if (!kings) { fb.msg = `<span class="bad">${ZL('双方都要有一个王才能走棋。', 'Each side needs exactly one king.')}</span>`; renderBoardPage(); return true; }
      fb.s = E.parseFEN(fenFromBoard(fb.s.b, fb.s.turn)); fb.edit = false; fb.hist = []; fb.last = null; renderBoardPage(); return true;
    }
    if (e.target.closest('[data-fbundo]')) { const x = fb.hist.pop(); if (x) { fb.s = x.before; fb.last = fb.hist.length ? fb.hist[fb.hist.length - 1].m : null; } renderBoardPage(); return true; }
    if (e.target.closest('[data-fbflip]')) { fb.flip = !fb.flip; renderBoardPage(); return true; }
    if (e.target.closest('[data-fbload]')) {
      try { const s2 = E.parseFEN(document.getElementById('fbFen').value.trim()); if (!s2.b || s2.b.length !== 64) throw new Error('bad'); fb.s = s2; fb.hist = []; fb.last = null; fb.edit = false; fb.flip = s2.turn === 'b'; } catch (err) { fb.msg = `<span class="bad">${ZL('这个 FEN 看不懂，检查一下有没有复制完整。', 'That FEN can’t be read; check it was copied completely.')}</span>`; }
      renderBoardPage(); return true;
    }
    if (e.target.closest('[data-fbcopy]')) { copyText(E.toFEN(fb.s), document.getElementById('fbMsg')); return true; }
    const sq = e.target.closest('[data-msq]');
    if (sq) {
      const i = +sq.dataset.msq;
      if (fb.edit) { const b = fb.s.b.slice(); b[i] = fb.pal === 'x' ? null : (b[i] === fb.pal ? null : fb.pal); fb.s = E.parseFEN(fenFromBoard(b, fb.s.turn)); renderBoardPage(); return true; }
      if (E.status(fb.s)) return true;
      const cs = { s: fb.s, sel: fb.sel, targets: fb.targets };
      const res = tapSquare(cs, i);
      if (res) { fb.hist.push({ san: res.san, before: res.before, m: res.m }); fb.s = res.after; fb.last = res.m; fb.sel = -1; fb.targets = []; }
      else { fb.sel = cs.sel; fb.targets = cs.targets; }
      renderBoardPage(); return true;
    }
    return false;
  }
  // 从 PGN 读出着法（chess.com 的 PGN 里有 {[%clk]} 注释，也可能有变化），返回 { h, sans, states }
  function readPgn(txt) {
    const h = {}; txt.replace(/\[(\w+) "([^"]*)"\]/g, (_, k, v) => (h[k] = v));
    let body = txt.replace(/\[[^\]]*\]/g, ' ').replace(/\{[^}]*\}/g, ' ').replace(/;[^\n]*/g, ' ');
    let prev; do { prev = body; body = body.replace(/\([^()]*\)/g, ' '); } while (body !== prev);
    const toks = body.split(/\s+/).filter((t) => t && !/^\d+\.+$/.test(t) && !/^(1-0|0-1|1\/2-1\/2|\*)$/.test(t) && !/^\$\d+$/.test(t)).map((t) => t.replace(/^\d+\.+/, '')).filter((t) => /^[a-hKQRBNO]/.test(t));
    let s = h.FEN ? E.parseFEN(h.FEN) : E.parseFEN(E.START);
    const states = [s], sans = [];
    for (const t of toks) { const m = E.legalMoves(s).find((x) => norm(E.san(s, x)) === norm(t)); if (!m) break; sans.push(E.san(s, m)); s = E.makeMove(s, m); states.push(s); }
    return { h, sans, states, bad: sans.length < toks.length ? toks[sans.length] : null };
  }


  /* ---------- 交叉链接：提到别的概念时自动链接过去 ---------- */
  const XR = (() => {
    const list = [];
    for (const [lid, zhs, ens] of window.XREF || []) {
      for (const w of zhs) list.push({ w, lid, en: false });
      for (const w of ens) list.push({ w, lid, en: true });
    }
    list.sort((a, b) => b.w.length - a.w.length);
    const map = new Map(list.map((x) => [x.w.toLowerCase(), x.lid]));
    const reEsc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = list.length ? new RegExp(list.map((x) => (x.en ? `\\b${reEsc(x.w)}\\b` : reEsc(x.w))).join('|'), 'gi') : null;
    return { map, re };
  })();
  // 按课名找课：完全相同（标题或短名）优先；有“见…那一课”提示时，也接受标题里包含这个名字的课（取最短的标题）
  let NAMES = null;
  function lessonByName(name, hinted) {
    if (!NAMES) { NAMES = []; for (const [id, L] of Object.entries(LESSONS)) for (const v of [L.title, L.node]) if (v) for (const x of [v.zh, v.en]) if (x) NAMES.push([x.toLowerCase(), id]); }
    if (NAMES && !NAMES.pr) { NAMES.pr = 1; for (const [cat, list] of Object.entries(window.PRINCIPLES || {})) list.forEach((p, k) => { for (const x of [p.zh[0], p.en[0]]) NAMES.push([x.toLowerCase(), `pr-${cat}@${k}`]); }); }
    const n = name.toLowerCase().trim();
    const exact = NAMES.find(([x]) => x === n); if (exact) return exact[1];
    if (!hinted || n.length < 3) return null;
    const hits = NAMES.filter(([x]) => x.includes(n)).sort((a, b) => a[0].length - b[0].length);
    return hits.length ? hits[0][1] : null;
  }
  function linkify(html, curLid) {
    if (!html) return html;
    const used = new Set();
    let inA = 0;
    return String(html).split(/(<[^>]+>)/).map((part) => {
      if (part.startsWith('<')) { if (/^<a[\s>]/i.test(part)) inA++; else if (/^<\/a>/i.test(part)) inA = Math.max(0, inA - 1); return part; }
      if (inA) return part;
      const xr = (txt) => (XR.re ? txt.replace(XR.re, (m) => {
        const lid = XR.map.get(m.toLowerCase());
        if (!lid || lid === curLid || used.has(lid) || !LESSONS[lid]) return m;
        used.add(lid);
        return `<a class="xref" href="#${lid}" title="${esc(T(LESSONS[lid].title))}">${m}</a>`;
      }) : txt);
      // 引号里写的课名（比如：见“对付恩格伦弃兵”那一课）也变成链接
      const bits = part.split(/(“[^”]{2,40}”)/);
      return bits.map((b, k) => {
        if (k % 2 === 0) return xr(b);
        const name = b.slice(1, -1), after = bits[k + 1] || '', before = bits[k - 1] || '';
        const hinted = /^\s*(那一课|这一课|一课|课|标签|lesson)/i.test(after) || /(见|see( the)?)\s*$/i.test(before);
        const lid = lessonByName(name, hinted);
        const base = lid && lid.split('@')[0];
        if (!lid || base === curLid || !LESSONS[base]) return xr(b);
        used.add(lid);
        return `<a class="xref" href="#${lid}" title="${esc(T(LESSONS[base].title))}">${b}</a>`;
      }).join('');
    }).join('');
  }

  /* ---------- 课文 ---------- */
  function renderLesson() {
    const lid = st.lesson, L = LESSONS[lid];
    const [S, C] = (inSection[lid] && inSection[lid][st.section]) ? [SECTIONS.find((x) => x.id === st.section), inSection[lid][st.section]] : (lessonCrumb[lid] || [{}, {}]);
    const zhOnly = lang === 'en' && typeof L.title === 'string';
    let h = `<div class="crumb">${esc(T(S.name))} · ${esc(T(C.name))}</div><h1>${esc(T(L.title))}</h1>`;
    if (zhOnly) h += `<p class="muted">${t('noEn')}</p>`;
    if (L.oneLine) h += `<p class="one">${T(L.oneLine)}</p>`;
    L.blocks.forEach((b, i) => {
      const solved = prog.solved[`${lid}#${i}`];
      h += `<div class="blk" id="b${i}">`;
      switch (b.t) {
        case 'h': h += `<h3>${esc(T(b.text))}</h3>`; break;
        case 'p': { const x = T(b.html).replace(/\{\{([\w-]+)\}\}/g, (_, id) => (LESSONS[id] ? esc(T(LESSONS[id].title)) : id)); const y = linkify(x, lid); h += /<(table|p)[\s>]/.test(y) ? `<div class="pp">${y}</div>` : `<p>${y}</p>`; break; }
        case 'plain': case 'key': case 'tip': h += `<div class="box ${b.t} ${lang}">${linkify(T(b.html), lid)}</div>`; break;
        case 'board': h += card(i, '♟', T(b.title), b.free ? t('freeSub') : b.moves ? t('demo', b.moves.length) : t('diagram'), false); break;
        case 'quiz': h += card(i, '🧩', T(b.title), t('quiz'), solved); break;
        case 'practice': h += card(i, '🤖', T(b.title), t('practice', b.you, b.goal), solved); break;
        case 'trainer': h += card(i, '🎯', T(b.title), t('trainer'), false); break;
        case 'video': h += `<a class="video" href="${esc(b.url)}" target="_blank" rel="noopener">▶ ${esc(T(b.title))}<span>${esc(T(b.src || ''))}</span></a>`; break;
        case 'choice': {
          h += `<div class="choice" data-i="${i}">`;
          if (b.fen) h += card(i, '♟', t('seeBoard'), '', false);
          h += `<div class="q">${T(b.q)}</div><div class="opts">`;
          b.options.forEach((o, k) => { h += `<button data-opt="${k}" class="${solved && k === b.answer ? 'right' : ''}">${String.fromCharCode(65 + k)}. ${T(o)}</button>`; });
          h += `</div><div class="ex">${solved ? '✅ ' + T(b.explain) : ''}</div></div>`;
          break;
        }
      }
      h += '</div>';
    });
    const vids = (window.VIDEOS && window.VIDEOS[lid]) || [];
    if (vids.length) {
      h += `<h3>${lang === 'zh' ? '📺 推荐视频' : '📺 Recommended videos'}</h3>`;
      for (const k of vids) { const v = window.VIDEO_LIB[k]; if (v) h += `<a class="video" href="${esc(v[1])}" target="_blank" rel="noopener">▶ ${esc(v[0])}<span>${esc(v[2])}</span></a>`; }
    }
    if (L.fey) h += renderFey(lid, L.fey);
    const secObj = SECTIONS.find((x) => x.id === st.section);
    const secList = secObj && secObj.chapters ? secObj.chapters.flatMap((c) => c.topics.flatMap((tp) => tp.lessons)).filter((l) => LESSONS[l]) : [];
    const seq = secList.includes(lid) ? secList : order;
    const k = seq.indexOf(lid), prev = seq[k - 1], next = seq[k + 1];
    h += `<p class="muted reset-row"><button class="linkbtn" data-reset="${lid}">${lang === 'zh' ? '↺ 重置这一课的进度（符号改回空白）' : '↺ Reset this lesson’s progress (back to blank)'}</button></p>`;
    h += `<div class="pager">${prev ? `<button data-go="${prev}">← ${esc(T(LESSONS[prev].title))}</button>` : '<span></span>'}${next ? `<button data-go="${next}">${esc(T(LESSONS[next].title))} →</button>` : ''}</div>`;
    const panel = $('#boardPanel');
    if (panel.parentElement !== $('.layout')) $('.layout').appendChild(panel);
    $('#lesson').innerHTML = h;
    if (st.focus && st.focus.lid === st.lesson) setTimeout(focusBar, 0);
  }
  const card = (i, ic, title, sub, done) =>
    `<button class="card" data-card="${i}"><span class="ic">${ic}</span><span><span class="ct">${esc(title)}</span>${sub ? `<br><span class="cs">${sub}</span>` : ''}</span>${done ? '<span class="done">✓</span>' : ''}</button>`;

  function renderFey(lid, F) {
    const f = prog.fey[lid] || {};
    const checks = f.checks || [];
    let h = `<section class="fey" id="fey"><h3>${t('feyTitle')}</h3>`;
    h += `<div class="fstep"><b>${t('fey1')}</b><ol>${F.ask.map((q) => `<li>${T(q)}</li>`).join('')}</ol><textarea id="feyText" placeholder="${esc(t('feyPh'))}">${esc(f.text || '')}</textarea></div>`;
    h += `<div class="fstep"><b>${t('fey2')}</b>${F.check.map((c, k) => `<label class="chk"><input type="checkbox" data-fchk="${k}" ${checks[k] ? 'checked' : ''}> ${T(c)}</label>`).join('')}</div>`;
    h += `<div class="fstep"><b>${t('fey3')}</b><ul>${(F.listener || []).map((q) => `<li>${T(q)}</li>`).join('')}</ul>`;
    if (f.heard) h += `<div class="fb good">${t('feyDone', new Date(f.heard).toLocaleDateString())}</div><div class="btns"><button data-fey="undo">${lang === 'zh' ? '↺ 撤销（★ 改回没讲过）' : '↺ Undo (remove the ★)'}</button></div>`;
    else {
      if (f.pending) h += `<div class="fb info">${ZL(`✍ 自己讲完了（${new Date(f.pending).toLocaleDateString()}）。可以学下一课了。爸爸有空的时候，讲给他听，拿到 ★（“今天”页面会提醒）。`, `✍ Self-explained (${new Date(f.pending).toLocaleDateString()}). Go on to the next lesson. When Dad is free, explain it to him for the ★ (Today will remind you).`)}</div>`;
      if (f.redo) h += `<div class="fb bad">${ZL('🔁 爸爸说：再讲一遍。', '🔁 Dad says: explain it again.')}${f.redoNote ? ZL(' 还要补上：', ' Still missing: ') + esc(f.redoNote) : ''}${ZL('<br>回到上面再看一遍，<b>用具体的例子</b>（第几步、哪个格子），再写一次。', '<br>Re-read above and write it again <b>with a concrete example</b> (move, square).')}</div>`;
      h += `<div class="btns"><button class="pri" data-fey="ok">${t('feyOk')}</button><button data-fey="no">${t('feyNo')}</button><button data-fey="pend">✍ ${ZL('自己讲完了：写好了、要点都打勾了', 'Self-explained: written and all points ticked')}</button></div><div id="feyMsg"></div>`;
    }
    h += '</div>';
    const n = (LESSONS[lid].cards || []).length;
    if (n) h += `<p class="muted">🔁 ${t('cardsAdded', n)}</p>`;
    return h + '</section>';
  }

  $('#lesson').addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
    // “回到今天”这类按钮：课里、复习、出声思考等所有页面都要能用（“今天”页面自己的按钮由 todayClick 处理）
    const gsp = e.target.closest('[data-gosp]'); if (gsp && (st.lesson || st.section !== 'today')) { const kt = gsp.dataset.keep && st.focus && st.focus.keepToday; st.focus = null; document.body.classList.remove('focus'); return showSpecial(gsp.dataset.gosp, !!kt); }
    const mo = e.target.closest('[data-mopen]'); if (mo) { e.preventDefault(); mt.root = mo.dataset.mopen; mt.path = []; mt.game = null; return showSpecial('masters'); }
    const sg = e.target.closest('[data-sec-go]'); if (sg) return showSpecial(sg.dataset.secGo);
    if (e.target.closest('[data-review]')) return showSpecial('review');
    if (st.section === 'review' && !st.lesson && rvClick(e)) return;
    if (st.section === 'think' && !st.lesson && thClick(e)) return;
    if (st.section === 'today' && !st.lesson && todayClick(e)) return;
    if (st.section === 'library' && !st.lesson && libClick(e)) return;
    if (st.section === 'saves' && !st.lesson && saveClick(e)) return;
    if (st.section === 'log' && !st.lesson && dadClick(e)) return;
    if (st.section === 'board' && !st.lesson && boardClick(e)) return;
    if (st.section === 'masters' && !st.lesson && mastersClick(e)) return;
    if (st.section === 'postgame' && !st.lesson && pgClick(e)) return;
    const wy = e.target.closest('[data-why]');
    if (wy) {
      const [lid, k] = wy.dataset.why.split('|');
      const loc = window.WhyMatch ? window.WhyMatch.locate(lid, LESSONS[lid], +k, (window.MAP_WHY[lid] || [])[+k]) : { i: -1, step: 0 };
      go(lid);
      const blk = document.getElementById('b' + loc.i);
      if (blk) {
        const b = LESSONS[lid].blocks[loc.i];
        if (['board', 'quiz', 'practice', 'trainer'].includes(b.t)) { activate(loc.i, false); if (st.P && st.P.mode === 'example' && loc.step) { st.P.step = loc.step; renderPanel(); } }
        setTimeout(() => { blk.scrollIntoView({ behavior: 'smooth', block: 'center' }); blk.classList.add('flash'); setTimeout(() => blk.classList.remove('flash'), 2600); }, 60);
      }
      return;
    }
    if (e.target.closest('[data-pgquiz]')) { st.quizMode = !st.quizMode; return renderPregame(); }
    const pp = e.target.closest('[data-prep]'); if (pp) { const d = window.SRS.dayNum(Date.now()); prog.prep = prog.prep || {}; (prog.prep[d] = prog.prep[d] || {})[pp.dataset.prep] = pp.checked; saveProg(); return; }
    const gl2 = e.target.closest('[data-goal]');
    if (gl2) { const d = window.SRS.dayNum(Date.now()), g = gl2.dataset.goal; if (!prog.gameGoals || prog.gameGoals.d !== d) prog.gameGoals = { d, items: [] }; const it = prog.gameGoals.items; const k = it.indexOf(g); if (k >= 0) it.splice(k, 1); else { it.push(g); if (it.length > 2) it.shift(); } saveProg(); const y = window.scrollY; renderPregame(); window.scrollTo(0, y); return; }
    if (e.target.closest('[data-warmup]')) { st.focus = { lid: 'pz-warmup', kind: 'pz', start: dayRec().pz || 0, goal: 8, label: ZL('热身题', 'Warm-up'), back: 'pregame', keepToday: st.fromToday }; return go('pz-warmup'); }
    const pj = e.target.closest('[data-pgjump]');
    if (pj) { e.preventDefault(); const card = document.querySelector(`[data-pgcard="${pj.dataset.pgjump}"]`); if (card) { card.scrollIntoView({ block: 'start' }); card.classList.add('flash'); setTimeout(() => card.classList.remove('flash'), 2600); } return; }
    const pc = e.target.closest('[data-pgcard]');
    if (pc && !e.target.closest('a') && st.quizMode) { pc.querySelectorAll('.hid').forEach((x) => x.classList.remove('hid')); return; }
    const ma = e.target.closest('[data-mmall]');
    if (ma) { MINDMAP.children.forEach((_, bi) => { prog.collapsed[bi] = ma.dataset.mmall === '1'; }); saveProg(); return drawMindmap(); }
    const fo = e.target.closest('[data-focus]');
    if (fo) { const v = +fo.dataset.focus; st.mmFocus = v < 0 ? null : v; return drawMindmap(); }
    const br = e.target.closest('[data-br]');
    if (br) { const k = br.dataset.br; prog.collapsed[k] = !prog.collapsed[k]; saveProg(); return drawMindmap(); }
    const c = e.target.closest('[data-card]'); if (c) return activate(+c.dataset.card, true);
    const rs = e.target.closest('[data-reset]');
    if (rs) {
      const lid = rs.dataset.reset;
      if (!confirmTwice(rs, 'lesson-' + lid)) return;
      delete prog.visited[lid]; delete prog.fey[lid]; (prog._rl = prog._rl || {})[lid] = Date.now();
      for (const k of Object.keys(prog.solved)) if (k.startsWith(lid + '#')) delete prog.solved[k];
      saveProg(); renderLesson(); renderNav(); activate(st.active, false);
      return;
    }
    const fy = e.target.closest('[data-fey]');
    if (fy) {
      const F = LESSONS[st.lesson].fey, f = prog.fey[st.lesson] = prog.fey[st.lesson] || {};
      if (fy.dataset.fey === 'undo') { delete f.heard; saveProg(); renderLesson(); renderNav(); activate(st.active, false); document.getElementById('fey').scrollIntoView({ block: 'center' }); return; }
      if (fy.dataset.fey === 'no') { $('#feyMsg').innerHTML = `<div class="fb info">${t('feyNoTip')}</div>`; return; }
      if (fy.dataset.fey === 'pend') {
        if ((f.text || '').trim().length < 15) { $('#feyMsg').innerHTML = `<div class="fb bad">${ZL('先在第 1 步的框里用自己的话写下来（至少两三句）。', 'First write it in your own words in the step-1 box (at least two or three sentences).')}</div>`; return; }
        if (!F.check.every((_, k) => (f.checks || [])[k])) { $('#feyMsg').innerHTML = `<div class="fb bad">${ZL('再对照第 2 步的要点：每一条都讲到了，才打勾。都打勾以后再点。', 'Check against step 2: tick each point only if you covered it, then tap again.')}</div>`; return; }
        f.pending = Date.now(); delete f.redo; saveProg();
        renderLesson(); renderNav(); activate(st.active, false); document.getElementById('fey').scrollIntoView({ block: 'center' }); return;
      }
      const all = F.check.every((_, k) => (f.checks || [])[k]);
      if (!all) { $('#feyMsg').innerHTML = `<div class="fb bad">${t('feyNeed')}</div>`; return; }
      f.heard = Date.now(); delete f.pending; delete f.redo; saveProg();
      renderLesson(); renderNav(); activate(st.active, false);
      document.getElementById('fey').scrollIntoView({ block: 'center' });
      return;
    }
    const o = e.target.closest('[data-opt]');
    if (o) {
      const box = o.closest('.choice'), i = +box.dataset.i, b = LESSONS[st.lesson].blocks[i], k = +o.dataset.opt;
      box.querySelectorAll('[data-opt]').forEach((x) => x.classList.remove('wrong'));
      if (k === b.answer) {
        o.classList.add('right'); box.querySelector('.ex').innerHTML = '✅ ' + T(b.explain);
        prog.solved[`${st.lesson}#${i}`] = true; logDay('ex'); saveProg(); renderNav();
      } else { o.classList.add('wrong'); box.querySelector('.ex').innerHTML = t('tryAgain'); }
    }
  });
  $('#lesson').addEventListener('input', (e) => {
    if (!st.lesson) return;
    const f = prog.fey[st.lesson] = prog.fey[st.lesson] || {};
    if (e.target.id === 'feyText') { f.text = e.target.value; saveProg(); }
  });
  $('#lesson').addEventListener('change', (e) => {
    const k = e.target.dataset && e.target.dataset.fchk;
    if (k == null) return;
    const f = prog.fey[st.lesson] = prog.fey[st.lesson] || {};
    f.checks = f.checks || []; f.checks[+k] = e.target.checked; saveProg();
  });

  /* ---------- 棋盘面板 ---------- */
  const mobileMQ = window.matchMedia('(max-width: 820px)');
  function placePanel(i) {
    const panel = $('#boardPanel');
    if (mobileMQ.matches && i >= 0) {
      const anchor = document.querySelector(`.card[data-card="${i}"]`);
      if (anchor && anchor.nextElementSibling !== panel) anchor.after(panel);
    } else if (panel.parentElement !== $('.layout')) $('.layout').appendChild(panel);
  }
  mobileMQ.addEventListener('change', () => placePanel(st.active));
  function hidePanel() {
    const panel = $('#boardPanel');
    if (panel.parentElement !== $('.layout')) $('.layout').appendChild(panel); // 手机上棋盘在课文里，切换页面前先移回来
    panel.style.display = 'none';
  }

  function activate(i, scroll) {
    st.active = i; if (st.lesson && prog.pos) { prog.pos[st.lesson] = { i, y: Math.round(window.scrollY) }; }
    document.querySelectorAll('.card').forEach((c) => c.classList.toggle('on', +c.dataset.card === i));
    const b = i >= 0 && st.lesson ? LESSONS[st.lesson].blocks[i] : null;
    if (!b) { st.P = null; hidePanel(); return; }
    $('#boardPanel').style.display = '';
    placePanel(i);
    const s0 = E.parseFEN(b.fen || '8/8/8/8/8/8/8/8 w - - 0 1');
    const P = { b, i, s: s0, flip: !!b.flip, sel: -1, selMoves: [], last: null, hint: null, fb: null, lock: false, xMarks: null, xArrows: null };
    if (b.t === 'board' && b.free) { P.mode = 'free'; P.hist = [s0]; }
    else if (b.t === 'board') {
      P.mode = 'example'; P.states = [s0]; P.mv = [null]; P.sans = []; P.tags = [];
      let s = s0;
      for (const mv of b.moves || []) {
        const m = E.legalMoves(s).find((x) => norm(E.san(s, x)) === norm(mv[0]));
        if (!m) break;
        P.sans.push(E.san(s, m)); P.tags.push(mv[2] || []);
        s = E.makeMove(s, m); P.states.push(s); P.mv.push(m);
      }
      P.step = 0;
      if (b.showFrom) {
        const from = E.sqIndex(b.showFrom);
        P.xMarks = { g: E.legalMoves(s0).filter((m) => m.from === from).map((m) => m.to) };
      }
    } else if (b.t === 'quiz') {
      P.mode = 'quiz'; P.flip = s0.turn === 'b';
      if (prog.solved[`${st.lesson}#${i}`]) P.fb = ['good', t('solvedBefore')];
    } else if (b.t === 'practice') {
      P.mode = 'practice'; P.flip = b.you === 'b'; P.hist = [s0]; P.fb = ['info', T(b.note)];
      if (s0.turn !== b.you) setTimeout(() => computerMove(P), 500);
    } else if (b.t === 'choice') P.mode = 'static';
    else if (b.t === 'trainer') { P.mode = 'trainer'; P.tr = { kind: b.kind, n: 0, right: 0, streak: 0, times: [], level: 0 }; newQuestion(P); }
    st.P = P;
    $('#bpTitle').textContent = T(b.title) || t('seeBoard').split(' · ')[0];
    renderPanel();
    if (scroll && window.matchMedia('(max-width: 1180px)').matches) $('#boardPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const curState = (P) => (P.mode === 'example' ? P.states[P.step] : P.s);
  const xy = (sq, flip) => { let r = sq >> 3, f = sq & 7; if (flip) { r = 7 - r; f = 7 - f; } return [f + 0.5, r + 0.5]; };

  function drawBoard() {
    const P = st.P; if (!P) return;
    const hide = P.mode === 'trainer' && P.tr.hideBoard;
    $('.board-wrap').style.display = hide ? 'none' : '';
    if (hide) return;
    const s = curState(P);
    const first = P.mode !== 'example' || P.step === 0;
    const marks = {};
    if (first && P.b.marks) for (const c of ['g', 'r', 'b']) for (const n of P.b.marks[c] || []) marks[E.sqIndex(n)] = c;
    if (first && P.xMarks) for (const c of Object.keys(P.xMarks)) for (const q of P.xMarks[c]) marks[q] = c;
    const last = P.mode === 'example' ? P.mv[P.step] : P.last;
    const targets = new Map(P.selMoves.map((m) => [m.to, m]));
    const checkK = s.b.some(Boolean) && E.inCheck(s) ? E.kingSq(s.b, s.turn) : -1;
    const clickable = isInteractive(P);
    const hidePieces = (st.blind && P.mode === 'example' && !P.peek) || P.hidePieces;
    const noCoords = P.mode === 'trainer' && P.tr.kind === 'square';
    let h = '';
    for (let vi = 0; vi < 64; vi++) {
      const sq = P.flip ? 63 - vi : vi, r = sq >> 3, f = sq & 7;
      const cls = ['sq', (r + f) % 2 ? 'dark' : 'light'];
      if (last && (last.from === sq || last.to === sq)) cls.push('last');
      if (P.sel === sq) cls.push('sel');
      if (P.hint && (P.hint.from === sq || P.hint.to === sq)) cls.push('hint');
      if (sq === checkK && !hidePieces) cls.push('check');
      if (clickable) cls.push('click');
      let inner = '';
      if (marks[sq]) inner += `<span class="mk ${marks[sq]}"></span>`;
      if (!noCoords) {
        if (vi % 8 === 0) inner += `<span class="coord r">${8 - r}</span>`;
        if (vi >= 56) inner += `<span class="coord f">${FILES[f]}</span>`;
      }
      const p = s.b[sq];
      if (p && !hidePieces) inner += `<span class="pc ${p === p.toUpperCase() ? 'w' : 'b'}">${GLYPH[p.toLowerCase()]}${VS}</span>`;
      if (targets.has(sq)) inner += p ? '<span class="ring"></span>' : '<span class="dot"></span>';
      h += `<div class="${cls.join(' ')}" data-sq="${sq}">${inner}</div>`;
    }
    $('#board').innerHTML = h;
    let svg = '<defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="rgba(30,120,60,.85)"/></marker></defs>';
    const arrows = [...(first && P.b.arrows ? P.b.arrows : []), ...(P.xArrows || [])];
    for (const a of arrows) {
      const p1 = xy(E.sqIndex(a.slice(0, 2)), P.flip), p2 = xy(E.sqIndex(a.slice(2, 4)), P.flip);
      const dx = p2[0] - p1[0], dy = p2[1] - p1[1], len = Math.hypot(dx, dy);
      svg += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0] - (dx / len) * 0.3}" y2="${p2[1] - (dy / len) * 0.3}" stroke="rgba(30,120,60,.75)" stroke-width=".16" stroke-linecap="round" marker-end="url(#ah)"/>`;
    }
    $('#arrows').innerHTML = svg;
  }

  function isInteractive(P) {
    if (P.lock) return false;
    if (P.mode === 'quiz' || P.mode === 'free') return true;
    if (P.mode === 'practice') return !P.over && !P.thinking && P.s.turn === P.b.you;
    if (P.mode === 'trainer' && P.tr.kind === 'puzzle') return !P.tr.answered && !P.tr.busy && P.s.turn === P.tr.side;
    if (P.mode === 'trainer') return P.tr.kind === 'square' && !P.tr.answered;
    return false;
  }

  function tagChips(tags) {
    return (tags || []).filter((x) => LESSONS[x]).map((x) => `<button class="tag" data-go="${x}">#${esc(nodeName(x))}</button>`).join('');
  }

  function renderPanel() {
    const P = st.P; if (!P) return;
    drawBoard();
    let h = '';
    if (P.mode === 'example') {
      const n = P.states.length - 1;
      if (n > 0) h += `<div class="ctrl"><button data-step="first" ${P.step === 0 ? 'disabled' : ''}>⏮</button><button data-step="prev" ${P.step === 0 ? 'disabled' : ''}>◀</button><button data-step="next" ${P.step === n ? 'disabled' : ''}>▶</button><button data-step="last" ${P.step === n ? 'disabled' : ''}>⏭</button><button data-act="blind" class="${st.blind ? 'on' : ''}" title="${t('blind')}">🙈</button><span class="count">${t('stepOf', P.step, n)}<span class="kb">${t('kb')}</span><span class="kbt">${ZL(' · 左右滑棋盘也可以', ' · or swipe the board')}</span></span></div>`;
      const mv = P.step === 0 ? null : P.b.moves[P.step - 1];
      const note = P.step === 0 ? T(P.b.note) : T(mv[1]);
      const label = P.step === 0 ? '' : `<span class="mv">${moveNo(P, P.step - 1)}${P.sans[P.step - 1]}</span>`;
      h += `<div class="comment">${label}${linkify(note, st.lesson)}${P.step ? tagChips(P.tags[P.step - 1]) : ''}</div>`;
      if (st.blind && n > 0) h += `<div class="btns"><button data-act="peek">${P.peek ? '🙈' : t('peek')}</button></div>`;
      if (n > 0) {
        h += '<div class="moves">';
        P.sans.forEach((sn, k) => {
          const s = P.states[k];
          if (s.turn === 'w') h += `<span class="n">${s.full}.</span>`; else if (k === 0) h += `<span class="n">${s.full}...</span>`;
          h += `<button data-goto="${k + 1}" class="${P.step === k + 1 ? 'on' : ''}">${sn}</button>`;
        });
        h += '</div>';
      }
    } else if (P.mode === 'quiz') {
      h += `<div class="comment">${T(P.b.prompt)}</div>`;
      if (P.fb) h += `<div class="fb ${P.fb[0]}">${P.fb[1]}</div>`;
      h += `<div class="btns"><button data-act="hint">${t('hint')}</button><button data-act="reset">${t('reset')}</button></div>`;
    } else if (P.mode === 'practice') {
      const turnTxt = P.over ? '' : P.thinking ? t('thinking') : P.s.turn === P.b.you ? t('yourTurn') : '';
      h += `<div class="comment"><b>${P.b.goal === 'win' ? t('goalWin') : t('goalDraw')}</b>　${turnTxt}</div>`;
      if (P.fb && P.fb[1]) h += `<div class="fb ${P.fb[0]}">${P.fb[1]}</div>`;
      h += `<div class="btns"><button data-act="undo" ${P.hist.length > 1 && !P.thinking ? '' : 'disabled'}>${t('undo')}</button><button data-act="hint">${t('hint')}</button><button data-act="reset">${t('reset')}</button></div>`;
    } else if (P.mode === 'free') {
      h += `<div class="comment">${T(P.b.note) || t('freeNote')}</div><div class="btns"><button data-act="undo" ${P.hist.length > 1 ? '' : 'disabled'}>${t('undo')}</button><button data-act="reset">${t('reset')}</button></div>`;
    } else if (P.mode === 'static') {
      h += `<div class="comment">${t('staticNote')}</div>`;
    } else if (P.mode === 'trainer') h += trainerHTML(P);
    $('#bpBody').innerHTML = h;
  }
  const moveNo = (P, k) => { const s = P.states[k]; return s.turn === 'w' ? `${s.full}. ` : `${s.full}... `; };

  $('#bpBody').addEventListener('click', (e) => {
    const P = st.P; if (!P) return;
    const tg = e.target.closest('[data-go]'); if (tg) return go(tg.dataset.go);
    const sb = e.target.closest('[data-step]'); if (sb) return step(sb.dataset.step);
    const gb = e.target.closest('[data-goto]'); if (gb) { P.step = +gb.dataset.goto; return renderPanel(); }
    const tb = e.target.closest('[data-tr]'); if (tb) return trainerAnswer(P, tb.dataset.tr);
    const ab = e.target.closest('[data-act]'); if (!ab) return;
    const act = ab.dataset.act;
    if (act === 'reset') return activate(P.i, false);
    if (act === 'hint') return showHint(P);
    if (act === 'undo') return undo(P);
    if (act === 'blind') { st.blind = !st.blind; P.peek = false; return renderPanel(); }
    if (act === 'peek') { P.peek = !P.peek; return renderPanel(); }
    if (act === 'next') { newQuestion(P); return renderPanel(); }
    if (act === 'pzsol') return puzzleSolution(P);
    if (act === 'pzretry') { const pz = P.tr.pz; newQuestion(P, pz, true); return renderPanel(); }
    if (act === 'pzprev') { const pz = P.tr.prev.pop(); if (pz) { newQuestion(P, pz, true, true); return renderPanel(); } return; }
    if (act && act.startsWith('pzv')) { const tr = P.tr, n = tr.line.length - 1; const v = { pzv0: 0, pzvb: tr.view - 1, pzvf: tr.view + 1, pzve: n }[act]; tr.view = Math.max(0, Math.min(n, v)); P.s = tr.line[tr.view].s; P.last = tr.line[tr.view].m; P.hint = null; return renderPanel(); }
    if (act === 'pzhint') { const tr = P.tr; if (tr.busy || tr.answered) return; const m = uciMove(P.s, tr.moves[tr.k]); tr.failed = true; P.hint = m ? { from: m.from, to: -1 } : null; return renderPanel(); }
    if (act === 'flipview') { P.flip = !P.flip; return renderPanel(); }
    if (act.startsWith('lvl')) { P.tr.level = +act.slice(3); newQuestion(P); return renderPanel(); }
  });
  function step(dir) {
    const P = st.P; if (!P || P.mode !== 'example') return;
    const n = P.states.length - 1;
    P.step = dir === 'first' ? 0 : dir === 'prev' ? Math.max(0, P.step - 1) : dir === 'next' ? Math.min(n, P.step + 1) : n;
    renderPanel();
  }
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input,textarea')) return;
    if (e.key === 'ArrowRight') { step('next'); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { step('prev'); e.preventDefault(); }
  });

  /* ---------- 走棋 ---------- */
  $('#board').addEventListener('click', (e) => {
    const P = st.P; if (!P || !isInteractive(P)) return;
    const el = e.target.closest('[data-sq]'); if (!el) return;
    const sq = +el.dataset.sq;
    if (P.mode === 'trainer' && P.tr.kind !== 'puzzle') return trainerAnswer(P, sq);
    const s = P.s;
    if (P.sel >= 0) {
      const ms = P.selMoves.filter((m) => m.to === sq);
      if (ms.length) {
        const m = ms.find((x) => !x.promo || x.promo.toLowerCase() === 'q') || ms[0];
        P.sel = -1; P.selMoves = [];
        return userMove(P, m);
      }
    }
    const p = s.b[sq];
    if (p && E.colorOf(p) === s.turn) { P.sel = sq; P.selMoves = E.legalMoves(s).filter((m) => m.from === sq); }
    else { P.sel = -1; P.selMoves = []; }
    drawBoard();
  });

  const strongSide = (s) => (s.b.includes('P') ? 'w' : s.b.includes('p') ? 'b' : null);

  function userMove(P, m) {
    P.hint = null;
    if (P.mode === 'quiz') return quizMove(P, m);
    if (P.mode === 'practice') return practiceMove(P, m);
    if (P.mode === 'free') { P.s = E.makeMove(P.s, m); P.last = m; P.hist.push(P.s); return renderPanel(); }
    if (P.mode === 'trainer') return puzzleMove(P, m);
  }

  function quizOk(b, before, after, san) {
    if (b.answers === 'kpk') {
      const r = KPK.probe(after);
      return strongSide(before) === before.turn ? !!r && r.result === 'win' : !r || r.result === 'draw';
    }
    if (b.answers === 'mate') return E.status(after) === 'checkmate';
    return b.answers.some((a) => norm(a) === norm(san));
  }
  function quizMove(P, m) {
    const b = P.b, before = P.s, after = E.makeMove(before, m), san = E.san(before, m);
    const ok = quizOk(b, before, after, san);
    P.s = after; P.last = m; P.lock = true;
    if (ok) {
      P.fb = ['good', `✅ ${san}　${T(b.ok)}`];
      prog.solved[`${st.lesson}#${P.i}`] = true; logDay('ex'); saveProg(); renderNav(); markCardDone(P.i);
    } else {
      const extra = b.answers === 'kpk' ? (strongSide(before) === before.turn ? t('wrongKpkW') : t('wrongKpkD')) : '';
      P.fb = ['bad', `${t('wrong', san)} ${extra}`];
      setTimeout(() => { if (st.P !== P) return; P.s = before; P.last = null; P.lock = false; renderPanel(); }, 1300);
    }
    renderPanel();
  }
  function markCardDone(i) {
    const c = document.querySelector(`.card[data-card="${i}"]`);
    if (c && !c.querySelector('.done')) c.insertAdjacentHTML('beforeend', '<span class="done">✓</span>');
  }

  function evalFor(P, s) {
    const youStrong = strongSide(P.hist[0]) === P.b.you;
    const r = KPK.probe(s);
    if (!r) {
      if (s.b.includes(P.b.you === 'w' ? 'Q' : 'q')) return 'win';
      if (s.b.includes(P.b.you === 'w' ? 'q' : 'Q')) return 'lose';
      return 'draw';
    }
    if (r.result === 'draw') return 'draw';
    return youStrong ? 'win' : 'lose';
  }
  function practiceMove(P, m) {
    const before = P.s, after = E.makeMove(before, m), san = E.san(before, m);
    const was = evalFor(P, before), now = evalFor(P, after);
    P.s = after; P.last = m; P.hist.push(after); P.fb = null;
    if (P.b.goal === 'win' && was === 'win' && now !== 'win') P.fb = ['bad', U.over.blunderW[lang](san)];
    if (P.b.goal === 'draw' && was === 'draw' && now === 'lose') P.fb = ['bad', U.over.blunderD[lang](san)];
    if (checkOver(P)) return renderPanel();
    P.thinking = true; renderPanel();
    setTimeout(() => computerMove(P), 450);
  }
  function computerMove(P) {
    if (st.P !== P) return;
    P.thinking = false;
    if (P.over) return renderPanel();
    let m = KPK.bestMove(P.s) || E.legalMoves(P.s)[0];
    if (!m) { checkOver(P); return renderPanel(); }
    if (m.promo) m = Object.assign({}, m, { promo: m.p === 'P' ? 'Q' : 'q' });
    P.s = E.makeMove(P.s, m); P.last = m; P.hist.push(P.s);
    checkOver(P); renderPanel();
  }
  function checkOver(P) {
    const s = P.s, status = E.status(s), O = U.over;
    const youQ = s.b.includes(P.b.you === 'w' ? 'Q' : 'q'), oppQ = s.b.includes(P.b.you === 'w' ? 'q' : 'Q');
    const anyPawn = s.b.some((p) => p === 'P' || p === 'p');
    let key = null, good = false;
    if (status === 'checkmate') { good = s.turn !== P.b.you; key = good ? 'mate' : 'mated'; }
    else if (status === 'stalemate') { good = P.b.goal === 'draw'; key = good ? 'stDraw' : 'stBad'; }
    else if (youQ && P.b.goal === 'win') { good = true; key = 'promo'; }
    else if (oppQ) key = 'oppPromo';
    else if (!anyPawn) { good = P.b.goal === 'draw'; key = good ? 'capDraw' : 'capBad'; }
    else if (status) { good = P.b.goal === 'draw'; key = 'draw'; }
    if (!key) return false;
    P.over = true; P.fb = [good ? 'good' : 'bad', (good ? '🎉 ' : '') + O[key][lang]];
    if (good) { prog.solved[`${st.lesson}#${P.i}`] = true; logDay('ex'); saveProg(); renderNav(); markCardDone(P.i); }
    return true;
  }
  function undo(P) {
    if (P.mode === 'free') { if (P.hist.length > 1) { P.hist.pop(); P.s = P.hist[P.hist.length - 1]; P.last = null; P.sel = -1; P.selMoves = []; } return renderPanel(); }
    if (P.mode !== 'practice' || P.thinking || P.hist.length <= 1) return;
    P.hist.pop();
    while (P.hist.length > 1 && P.hist[P.hist.length - 1].turn !== P.b.you) P.hist.pop();
    P.s = P.hist[P.hist.length - 1]; P.last = null; P.over = false; P.fb = null; P.sel = -1; P.selMoves = [];
    if (P.s.turn !== P.b.you) { P.thinking = true; setTimeout(() => computerMove(P), 450); }
    renderPanel();
  }
  function showHint(P) {
    let m = null;
    if (P.mode === 'practice') {
      if (P.over || P.s.turn !== P.b.you) return;
      m = KPK.bestMove(P.s); P.fb = ['info', t('hintShown')];
    } else if (P.mode === 'quiz') {
      if (P.lock) return;
      P.fb = ['info', '💡 ' + T(P.b.hint)];
      const s = P.s;
      m = E.legalMoves(s).find((x) => { const a = E.makeMove(s, x); return quizOk(P.b, s, a, E.san(s, x)); });
      if (m) m = { from: m.from, to: -1 };
    }
    P.hint = m; renderPanel();
  }

  /* ---------- 盲棋训练器 ---------- */
  const rnd = (n) => Math.floor(Math.random() * n);
  const sqColorDark = (sq) => ((sq >> 3) + (sq & 7)) % 2 === 1;
  function knightPath(a, b) {
    const prev = new Array(64).fill(-2); prev[a] = -1; const q = [a];
    const D = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    while (q.length) {
      const x = q.shift(); if (x === b) break;
      for (const [dr, df] of D) {
        const r = (x >> 3) + dr, f = (x & 7) + df;
        if (r < 0 || r > 7 || f < 0 || f > 7) continue;
        const y = r * 8 + f; if (prev[y] !== -2) continue; prev[y] = x; q.push(y);
      }
    }
    const path = []; for (let x = b; x !== -1; x = prev[x]) path.unshift(x);
    return path;
  }
  function newQuestion(P, pz, retry, back) {
    const tr = P.tr; tr.answered = false; tr.msg = null; tr.t0 = Date.now();
    P.xMarks = null; P.xArrows = null; P.s = E.parseFEN('8/8/8/8/8/8/8/8 w - - 0 1'); P.hidePieces = false;
    if (tr.kind === 'puzzle') return newPuzzle(P, pz, retry, back);
    if (tr.kind === 'color') { tr.q = rnd(64); tr.hideBoard = true; }
    else if (tr.kind === 'square') { tr.q = rnd(64); tr.hideBoard = false; }
    else if (tr.kind === 'knight') {
      let a, b, p; do { a = rnd(64); b = rnd(64); p = knightPath(a, b); } while (a === b || p.length - 1 > 4);
      tr.q = [a, b]; tr.path = p; tr.hideBoard = true;
    } else if (tr.kind === 'replay') {
      const lines = window.REPLAY_LINES.map((l) => l.split(' '));
      const maxPly = [6, 10, 99][tr.level];
      const pool = lines.filter((l) => l.length <= maxPly || tr.level === 2);
      const line = pool[rnd(pool.length)];
      const plies = tr.level === 2 ? line.length : Math.min(line.length, maxPly);
      let s = E.parseFEN(E.START); const sans = [];
      for (const sn of line.slice(0, plies)) { const m = E.legalMoves(s).find((x) => norm(E.san(s, x)) === norm(sn)); if (!m) break; sans.push(E.san(s, m)); s = E.makeMove(s, m); }
      // 问一个“变化过”的格子更有意思
      const start = E.parseFEN(E.START).b;
      const changed = [...Array(64).keys()].filter((q) => start[q] !== s.b[q]);
      const q = changed.length ? changed[rnd(changed.length)] : rnd(64);
      const ans = s.b[q] || '';
      const opts = new Set([ans]);
      const pool2 = ['', 'P', 'N', 'B', 'Q', 'K', 'R', 'p', 'n', 'b', 'q', 'r'];
      while (opts.size < 4) opts.add(pool2[rnd(pool2.length)]);
      tr.q = q; tr.ans = ans; tr.opts = [...opts].sort(() => Math.random() - 0.5); tr.sans = sans; tr.pos = s; tr.hideBoard = true;
    }
  }
  const pcName = (p) => (p ? U.pc[lang][p] : t('empty'));
  function trainerHTML(P) {
    const tr = P.tr; let h = '';
    const avg = tr.times.length ? (tr.times.reduce((a, b) => a + b, 0) / tr.times.length / 1000).toFixed(1) : null;
    h += `<div class="trscore">${t('trScore', tr.right, tr.n, tr.streak)}${avg ? ' · ' + t('trAvg', avg) : ''}</div>`;
    if (tr.kind === 'puzzle') return h + puzzleHTML(P);
    if (tr.kind === 'color') {
      h += `<div class="trq">${t('trColorQ')}<div class="big">${E.sqName(tr.q)}</div></div><div class="btns">${tr.answered ? '' : `<button data-tr="light">${t('light')}</button><button data-tr="dark">${t('dark')}</button>`}</div>`;
    } else if (tr.kind === 'square') {
      h += `<div class="trq">${t('trSquareQ')} <span class="big inl">${E.sqName(tr.q)}</span></div><div class="btns"><button data-act="flipview">${t('trFlip')}</button></div>`;
    } else if (tr.kind === 'knight') {
      h += `<div class="trq">${t('trKnightQ', E.sqName(tr.q[0]), E.sqName(tr.q[1]))}</div><div class="btns">${tr.answered ? '' : [1, 2, 3, 4].map((n) => `<button data-tr="${n}">${n}</button>`).join('')}</div>`;
    } else if (tr.kind === 'replay') {
      h += `<div class="btns">${U.lvl[lang].map((x, k) => `<button data-act="lvl${k}" class="${tr.level === k ? 'on' : ''}">${x}</button>`).join('')}</div>`;
      h += `<div class="comment">${t('trReplayIntro')}<div class="replay">${tr.sans.map((s, k) => (k % 2 === 0 ? `<b>${k / 2 + 1}.</b>` : '') + s).join(' ')}</div></div>`;
      h += `<div class="trq">${t('trReplayQ', E.sqName(tr.q))}</div><div class="btns">${tr.answered ? '' : tr.opts.map((o) => `<button data-tr="${o || '-'}">${pcName(o)}</button>`).join('')}</div>`;
    }
    if (tr.msg) h += `<div class="fb ${tr.msg[0]}">${tr.msg[1]}</div>`;
    if (tr.answered) h += `<div class="btns"><button class="pri" data-act="next">${t('next')}</button></div>`;
    return h;
  }
  function trainerAnswer(P, a) {
    const tr = P.tr; if (tr.answered) return;
    let ok, right;
    if (tr.kind === 'color') { const d = sqColorDark(tr.q); ok = (a === 'dark') === d; right = d ? t('dark') : t('light'); }
    else if (tr.kind === 'square') {
      ok = +a === tr.q; right = E.sqName(tr.q);
      P.xMarks = ok ? { g: [tr.q] } : { r: [+a], g: [tr.q] };
    } else if (tr.kind === 'knight') {
      const n = tr.path.length - 1; ok = +a === n;
      const names = tr.path.map(E.sqName).join(' → ');
      right = n; tr.hideBoard = false;
      const b = new Array(64).fill(null); b[tr.q[0]] = 'N'; P.s = { b, turn: 'w', castle: '', ep: -1, half: 0, full: 1 };
      P.xMarks = { g: [tr.q[1]] };
      P.xArrows = tr.path.slice(1).map((q, k) => E.sqName(tr.path[k]) + E.sqName(q));
      tr.msg = [ok ? 'good' : 'bad', (ok ? t('trRight') + ' · ' : '') + t('trKnightA', n, names)];
    } else if (tr.kind === 'replay') {
      const ans = a === '-' ? '' : a; ok = ans === tr.ans; right = pcName(tr.ans);
      tr.hideBoard = false; P.s = tr.pos; P.xMarks = { g: [tr.q] };
    }
    tr.answered = true; tr.n++; if (ok) { tr.right++; tr.streak++; tr.times.push(Date.now() - tr.t0); } else tr.streak = 0;
    if (!tr.msg) tr.msg = ok ? ['good', t('trRight')] : ['bad', t('trWrong', right)];
    if (tr.kind === 'color') { tr.hideBoard = false; P.xMarks = { [ok ? 'g' : 'r']: [tr.q] }; }
    renderPanel();
  }

  /* ---------- lichess 主题谜题 ---------- */
  const THEME = {
    hangingPiece: ['没保护的子', 'Hanging piece'], trappedPiece: ['困住的子', 'Trapped piece'], fork: ['捉双', 'Fork'], doubleCheck: ['双将', 'Double check'],
    pin: ['牵制', 'Pin'], skewer: ['串击', 'Skewer'], discoveredAttack: ['闪击', 'Discovered attack'], defensiveMove: ['防守', 'Defensive move'],
    deflection: ['引离', 'Deflection'], attraction: ['引入', 'Attraction'], quietMove: ['安静的好棋', 'Quiet move'], intermezzo: ['中间着', 'Intermezzo'],
    backRankMate: ['底线杀', 'Back-rank mate'], mateIn1: ['一步杀', 'Mate in 1'], mateIn2: ['两步杀', 'Mate in 2'], mateIn3: ['三步杀', 'Mate in 3'],
    smotheredMate: ['闷杀', 'Smothered mate'], anastasiaMate: ['阿纳斯塔西亚杀', 'Anastasia’s mate'], arabianMate: ['阿拉伯杀', 'Arabian mate'], bodenMate: ['波登杀', 'Boden’s mate'],
    kingsideAttack: ['王翼进攻', 'Kingside attack'], opening: ['开局', 'Opening'], pawnEndgame: ['兵残局', 'Pawn endgame'], rookEndgame: ['车残局', 'Rook endgame'],
    zugzwang: ['楚茨文克', 'Zugzwang'], promotion: ['升变', 'Promotion'], middlegame: ['中局', 'Middlegame'], endgame: ['残局', 'Endgame'], short: ['短', 'Short'], long: ['长', 'Long'],
    capturingDefender: ['消除保护', 'Remove the defender'], xRayAttack: ['X 光', 'X-ray'], interference: ['拦截', 'Interference'], clearance: ['腾挪', 'Clearance'],
    'pr:kingCenter': ['王留在中心被罚', 'King stuck in the centre'], 'pr:activeKing': ['残局王出动', 'Active king'], 'pr:passedPush': ['推通路兵', 'Push the passed pawn'],
    'pr:rook7': ['车上第七横线', 'Rook to the 7th'], 'pr:early': ['开局前 12 步', 'First 12 moves'], 'pr:longDiag': ['大斜线', 'Long diagonal'],
    attackingF2F7: ['攻击 f7/f2', 'Attacking f7/f2'], exposedKing: ['暴露的王', 'Exposed king'], hookMate: ['钩子杀', 'Hook mate'], dovetailMate: ['燕尾杀', 'Dovetail mate'],
    doubleBishopMate: ['双象杀', 'Two-bishop mate'], advancedPawn: ['推进的兵', 'Advanced pawn'], bishopEndgame: ['象残局', 'Bishop endgame'], knightEndgame: ['马残局', 'Knight endgame'],
    queenEndgame: ['后残局', 'Queen endgame'], queenRookEndgame: ['后车残局', 'Queen & rook endgame'], underPromotion: ['底升变', 'Underpromotion'], enPassant: ['吃过路兵', 'En passant'],
    queensideAttack: ['后翼进攻', 'Queenside attack'], mateIn4: ['四步杀', 'Mate in 4'], mateIn5: ['五步杀', 'Mate in 5'], oneMove: ['一步', 'One move'], veryLong: ['很长', 'Very long'],
    castling: ['易位', 'Castling'], hangingPieces: ['没保护的子', 'Hanging piece'], doubleCheckmate: ['双将杀', 'Double checkmate'],
    crushing: ['大优', 'Crushing'], advantage: ['优势', 'Advantage'], mate: ['将杀', 'Mate'], sacrifice: ['弃子', 'Sacrifice'], equality: ['扳平', 'Equality'], master: ['大师对局', 'Master game'],
  };
  const themeName = (k) => (THEME[k] ? THEME[k][lang === 'zh' ? 0 : 1] : k);
  prog.pz = prog.pz || {}; prog.pzRating = prog.pzRating || 1600;
  const uciMove = (s, u) => E.legalMoves(s).find((m) => E.sqName(m.from) + E.sqName(m.to) === u.slice(0, 4) && (!m.promo || m.promo.toLowerCase() === (u[4] || 'q')));
  function newPuzzle(P, again, retry, back) {
    const tr = P.tr, LP = window.LICHESS_PUZZLES || {};
    tr.prev = tr.prev || [];
    if (tr.pz && !retry) tr.prev.push(tr.pz);
    tr.retry = !!retry;
    if (again) return startPuzzle(P, again);
    let pool = [...new Set((P.b.themes || Object.keys(LP)).flatMap((k) => LP[k] || []))];
    // 热身题：只要简单的（等级分不超过 maxRating），从最简单的开始
    if (P.b.maxRating) { pool = pool.filter((p) => p[3] <= P.b.maxRating); const fresh0 = pool.filter((p) => !(p[0] in prog.pz)).sort((a, b) => a[3] - b[3]); return startPuzzle(P, (fresh0.length ? fresh0 : pool)[rnd(Math.min(12, (fresh0.length ? fresh0 : pool).length))]); }
    if (!pool.length) { tr.msg = ['bad', 'puzzles.js missing']; return; }
    const fresh = pool.filter((p) => !(p[0] in prog.pz));
    const cand = (fresh.length ? fresh : pool).slice().sort((a, b) => Math.abs(a[3] - prog.pzRating) - Math.abs(b[3] - prog.pzRating));
    startPuzzle(P, cand[rnd(Math.min(8, cand.length))]);
  }
  function startPuzzle(P, pz) {
    const tr = P.tr;
    tr.pz = pz; tr.moves = pz[2].split(' '); tr.k = 0; tr.answered = false; tr.msg = null; tr.hideBoard = false; tr.failed = false;
    P.s = E.parseFEN(pz[1]); P.last = null; P.hint = null; P.sel = -1; P.selMoves = []; P.xMarks = null; P.xArrows = null;
    tr.side = E.opp(P.s.turn); P.flip = tr.side === 'b'; tr.busy = true;
    setTimeout(() => { if (st.P !== P || tr.pz !== pz) return; autoPlay(P); }, 600);
  }
  function autoPlay(P) {
    const tr = P.tr, m = uciMove(P.s, tr.moves[tr.k]);
    if (m) { P.s = E.makeMove(P.s, m); P.last = m; }
    tr.k++; tr.busy = false; tr.t0 = Date.now(); renderPanel();
  }
  function puzzleMove(P, m) {
    const tr = P.tr, want = tr.moves[tr.k], before = P.s, after = E.makeMove(before, m);
    const uci = E.sqName(m.from) + E.sqName(m.to) + (m.promo ? m.promo.toLowerCase() : '');
    const ok = uci === want || (tr.k === tr.moves.length - 1 && E.status(after) === 'checkmate');
    P.hint = null;
    if (!ok) {
      tr.failed = true; P.s = after; P.last = m; tr.busy = true;
      tr.msg = ['bad', lang === 'zh' ? `${E.san(before, m)} 不对。` : `${E.san(before, m)} is not it.`];
      renderPanel();
      setTimeout(() => { if (st.P !== P) return; P.s = before; P.last = null; tr.busy = false; renderPanel(); }, 1000);
      return;
    }
    P.s = after; P.last = m; tr.k++;
    if (tr.k >= tr.moves.length) return finishPuzzle(P, !tr.failed);
    tr.msg = ['good', lang === 'zh' ? '✅ 对！继续…' : '✅ Correct! Keep going…'];
    tr.busy = true; renderPanel();
    setTimeout(() => { if (st.P !== P) return; autoPlay(P); }, 450);
  }
  function finishPuzzle(P, clean) {
    const tr = P.tr; tr.answered = true;
    if (!tr.retry) {
      tr.n++;
      if (clean) { tr.right++; tr.streak++; tr.times.push(Date.now() - tr.t0); } else tr.streak = 0;
      prog.pz[tr.pz[0]] = clean ? 1 : 0; logDay('pz'); if (clean) logDay('pzok');
      if (st.focus) setTimeout(focusBar, 0);
      prog.pzRating = Math.max(1000, Math.min(2400, prog.pzRating + (clean ? 25 : -25)));
      saveProg();
    }
    // 整条答案，供 ⏮ ◀ ▶ ⏭ 逐步回看
    let s0 = E.parseFEN(tr.pz[1]); tr.line = [{ s: s0, m: null }];
    for (const u of tr.moves) { const m = uciMove(s0, u); if (!m) break; s0 = E.makeMove(s0, m); tr.line.push({ s: s0, m }); }
    tr.view = tr.line.length - 1;
    tr.msg = clean ? ['good', lang === 'zh' ? '🎉 解出来了！' : '🎉 Solved!'] : ['info', lang === 'zh' ? '这题有失误，答案已经走完。想一想：哪一步没想到？' : 'Solved with a slip; the solution is complete. Which move did you miss?'];
    renderPanel();
  }
  function puzzleSolution(P) {
    const tr = P.tr; if (tr.answered || tr.busy) return;
    tr.failed = true;
    const step = () => {
      if (st.P !== P || tr.k >= tr.moves.length) return finishPuzzle(P, false);
      const m = uciMove(P.s, tr.moves[tr.k]); if (m) { P.s = E.makeMove(P.s, m); P.last = m; } tr.k++; renderPanel(); setTimeout(step, 700);
    };
    tr.busy = true; step();
  }
  function puzzleHTML(P) {
    const tr = P.tr; if (!tr.pz) return tr.msg ? `<div class="fb bad">${tr.msg[1]}</div>` : '';
    const tags = tr.pz[4].split(' ').filter((k) => THEME[k] && !['short', 'long', 'master', 'advantage', 'crushing', 'middlegame', 'endgame', 'equality'].includes(k));
    let h = `<div class="comment">${tr.answered ? '' : (tr.busy && tr.k === 0 ? (lang === 'zh' ? '对方先走一步…' : 'Opponent moves first…') : (lang === 'zh' ? `轮到你（${tr.side === 'w' ? '白' : '黑'}方）：找最好的一步。` : `Your move (${tr.side === 'w' ? 'White' : 'Black'}): find the best move.`))}`;
    h += `<div class="pzmeta">${lang === 'zh' ? '题目等级分' : 'Puzzle rating'} ${tr.pz[3]} · ${tr.answered ? tags.map((k) => `<span class="tag">${themeName(k)}</span>`).join('') : (lang === 'zh' ? '主题做完后显示' : 'themes shown after solving')} · <a href="https://lichess.org/training/${tr.pz[0]}" target="_blank" rel="noopener">lichess</a></div></div>`;
    if (tr.msg) h += `<div class="fb ${tr.msg[0]}">${tr.msg[1]}</div>`;
    if (tr.answered && tr.line) {
      const n = tr.line.length - 1;
      h += `<div class="btns"><button data-act="pzv0" title="${lang === 'zh' ? '回到开始' : 'Start'}">⏮</button><button data-act="pzvb" title="${lang === 'zh' ? '上一步' : 'Back'}">◀</button><span class="muted" style="align-self:center">${lang === 'zh' ? `第 ${tr.view} / ${n} 步` : `Move ${tr.view} / ${n}`}</span><button data-act="pzvf" title="${lang === 'zh' ? '下一步' : 'Forward'}">▶</button><button data-act="pzve" title="${lang === 'zh' ? '最后' : 'End'}">⏭</button></div>`;
    }
    if (tr.retry && !tr.answered) h += `<p class="muted">${lang === 'zh' ? '重做这道题（不计分）' : 'Retrying (not scored)'}</p>`;
    h += `<div class="btns">${tr.answered ? `<button data-act="pzretry">↺ ${lang === 'zh' ? '再做一次' : 'Try again'}</button>${(tr.prev || []).length ? `<button data-act="pzprev">← ${lang === 'zh' ? '上一题' : 'Previous puzzle'}</button>` : ''}<button class="pri" data-act="next">${t('next')}</button>` : `<button data-act="pzhint">${t('hint')}</button><button data-act="pzsol">${lang === 'zh' ? '看答案' : 'Show solution'}</button>`}</div>`;
    h += `<p class="muted">${lang === 'zh' ? `你的谜题水平（本机估计）：${prog.pzRating} · 已做 ${Object.keys(prog.pz).length} 题` : `Your puzzle level (local estimate): ${prog.pzRating} · ${Object.keys(prog.pz).length} done`}</p>`;
    return h;
  }

  /* ---------- 启动 ---------- */
  renderTabs();
  route(); updBack();
  cloudStart();

  /* ---------- 触屏操作（参考 chess.com）：拖动棋子走棋；例子棋盘左右滑动看上一步/下一步 ----------
   * 拖动 = 先点起点格、再点终点格，所以所有棋盘（课文、复习、摆棋、大师库）都直接能用，走法规则不用改。 */
  (() => {
    let d = null;
    const keyOf = (el) => (el.dataset.sq != null ? ['data-sq', el.dataset.sq] : ['data-msq', el.dataset.msq]);
    const find = (attr, v) => document.querySelector(`[${attr}="${v}"]`);
    document.addEventListener('pointerdown', (e) => {
      if (e.button > 0 || d) return;
      const sq = e.target.closest && e.target.closest('.sq.click'); if (!sq || !sq.querySelector('.pc')) return;
      d = { x: e.clientX, y: e.clientY, key: keyOf(sq), on: false, ghost: null, size: sq.getBoundingClientRect().width };
    }, true);
    document.addEventListener('pointermove', (e) => {
      if (!d) return;
      if (!d.on) {
        if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return;
        const from = find(...d.key); if (!from) { d = null; return; }
        const pc = from.querySelector('.pc'); if (!pc) { d = null; return; }
        const g = document.createElement('div'); g.className = 'dragghost ' + (pc.classList.contains('w') ? 'w' : 'b');
        g.textContent = pc.textContent; g.style.width = g.style.height = d.size + 'px'; g.style.fontSize = getComputedStyle(pc).fontSize;
        from.click(); // 选中这个子，显示能走的格子
        document.body.appendChild(g); d.ghost = g; d.on = true;
        const f2 = find(...d.key); if (f2) f2.classList.add('dragfrom');
      }
      d.ghost.style.left = e.clientX + 'px'; d.ghost.style.top = e.clientY + 'px';
      e.preventDefault();
    }, { passive: false });
    const end = (e, cancel) => {
      if (!d) return;
      const was = d; d = null;
      if (!was.on) return;
      was.ghost.remove();
      const f2 = find(...was.key); if (f2) f2.classList.remove('dragfrom');
      if (cancel) return;
      const el = document.elementFromPoint(e.clientX, e.clientY), to = el && el.closest('[data-sq],[data-msq]');
      if (to && keyOf(to)[1] !== was.key[1] && keyOf(to)[0] === was.key[0]) to.click();
      window.__dragJustEnded = Date.now();
    };
    document.addEventListener('pointerup', (e) => end(e, false), true);
    document.addEventListener('pointercancel', (e) => end(e, true), true);
    // 拖完松手时浏览器还会补一个 click，挡掉，免得又选中/取消选中
    document.addEventListener('click', (e) => { if (window.__dragJustEnded && Date.now() - window.__dragJustEnded < 350 && e.isTrusted) { e.stopPropagation(); e.preventDefault(); window.__dragJustEnded = 0; } }, true);
    // 例子（能一步步看的棋盘）：在棋盘上左右滑动 = 上一步 / 下一步
    let sw = null;
    $('#boardPanel').addEventListener('pointerdown', (e) => { if (st.P && st.P.mode === 'example' && e.target.closest('.board-wrap')) sw = { x: e.clientX, y: e.clientY }; });
    $('#boardPanel').addEventListener('pointerup', (e) => {
      if (!sw) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y; sw = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 'next' : 'prev');
    });
    // 整个页面：向右滑 = 返回上一页，向左滑 = 前进（像手机一样）。棋盘、表格、标签栏上不算。
    const hint = document.createElement('div'); hint.className = 'swipehint'; document.body.appendChild(hint);
    const skip = (el) => {
      for (let n = el; n && n !== document.body; n = n.parentElement) {
        if (n.matches && n.matches('.board, .board-wrap, .mini-wrap, .tabs, input, textarea, select, .dragghost, svg')) return true;
        if (n.scrollWidth > n.clientWidth + 4) { const ox = getComputedStyle(n).overflowX; if (ox === 'auto' || ox === 'scroll') return true; }
      }
      return false;
    };
    let ps = null;
    const canBack = () => window.__hn.cur > 0 || st.section !== 'today' || !!st.lesson;
    const canFwd = () => window.__hn.cur < window.__hn.top;
    const hide = () => {
      hint.className = 'swipehint'; hint.style.transform = '';
      const mn = document.querySelector('main.layout');
      if (mn && mn.style.transform) { mn.style.transition = 'transform .2s, opacity .2s'; mn.style.transform = ''; mn.style.opacity = ''; setTimeout(() => { mn.style.transition = ''; }, 220); }
    };
    document.addEventListener('touchstart', (e) => {
      ps = null;
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      if (t.clientX < 22 || t.clientX > innerWidth - 22) return; // 屏幕边缘留给浏览器自己的返回手势
      if (skip(e.target)) return;
      ps = { x: t.clientX, y: t.clientY, t: Date.now(), dir: 0 };
    }, { passive: true });
    document.addEventListener('touchmove', (e) => {
      if (!ps) return;
      if (e.touches.length !== 1) { ps = null; hide(); return; }
      const t = e.touches[0], dx = t.clientX - ps.x, dy = t.clientY - ps.y;
      if (!ps.dir) {
        if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) { ps = null; return; } // 在上下滚动
        if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.5) ps.dir = dx > 0 ? 1 : -1; else return;
      }
      const ok = ps.dir > 0 ? canBack() : canFwd();
      const k = Math.min(1, Math.abs(dx) / 90);
      ps.ok = ok && k >= 1 && Math.sign(dx) === ps.dir;
      hint.className = 'swipehint on ' + (ps.dir > 0 ? 'l' : 'r') + (ok ? '' : ' no') + (ps.ok ? ' go' : '');
      hint.textContent = ps.dir > 0 ? '‹' : '›';
      const mn = document.querySelector('main.layout');
      if (mn && ok) { mn.style.transition = 'none'; mn.style.transform = `translateX(${dx * 0.25}px)`; mn.style.opacity = String(1 - Math.min(0.35, Math.abs(dx) / 600)); }
      hint.style.transform = `translateY(-50%) translateX(${ps.dir * (k * 56 - 56)}px) scale(${0.7 + 0.3 * k})`;
    }, { passive: true });
    const tend = () => {
      if (!ps) return; const p = ps; ps = null; hide();
      if (!p.dir || !p.ok || Date.now() - p.t > 1200) return;
      if (p.dir > 0) goBack(); else history.forward();
    };
    document.addEventListener('touchend', tend, { passive: true });
    document.addEventListener('touchcancel', () => { ps = null; hide(); }, { passive: true });
  })();
})();
