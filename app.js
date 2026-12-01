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
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } },
  };
  const prog = Object.assign({ solved: {}, visited: {}, fey: {}, cards: {}, collapsed: {} }, store.get('mastery-progress', {}));
  const saveProg = () => store.set('mastery-progress', prog);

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
  for (const [NBDATA, NBID] of [[window.EVAN_NOTEBOOK, 'ev-notebook'], [window.ELVIN_NOTEBOOK, 'el-notebook']]) {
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
    const tasks = L.blocks.map((b, i) => [b, i]).filter(([b]) => isTask(b));
    if (tasks.length && tasks.every(([, i]) => prog.solved[`${lid}#${i}`])) return 'done';
    return prog.visited[lid] ? 'seen' : '';
  }

  const st = { section: 'map', lesson: null, active: -1, P: null, blind: false };

  /* ---------- 路由 ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === 'review') return showSpecial('review');
    if (h === 'pregame') return showSpecial('pregame');
    if (LESSONS[h]) return go(h, false);
    const m = h.match(/^(.+)@(\d+)$/); if (m && LESSONS[m[1]]) return goPk(m[1], +m[2], false);
    return showSpecial('map');
  }
  window.addEventListener('hashchange', route);
  function setHash(h) { if (decodeURIComponent(location.hash.slice(1)) !== h) history.pushState(null, '', '#' + h); }

  function showSpecial(id) {
    st.section = id; st.lesson = null; st.P = null; st.active = -1;
    document.body.classList.add('wide');
    if (id === 'map') { if (location.hash) history.pushState(null, '', location.pathname + location.search); }
    else setHash(id);
    renderTabs(); $('#nav').innerHTML = '';
    hidePanel();
    if (id === 'map') renderMap(); else if (id === 'pregame') renderPregame(); else renderReview();
    window.scrollTo({ top: 0 });
  }

  function go(lid, push = true) {
    if (!LESSONS[lid]) return showSpecial('map');
    document.body.classList.remove('wide', 'nav-open');
    st.lesson = lid; st.section = (inSection[lid] && inSection[lid][st.section]) ? st.section : (lessonSection[lid] || st.section);
    prog.visited[lid] = prog.visited[lid] || Date.now(); saveProg();
    if (push) setHash(lid);
    renderTabs(); renderNav(); renderLesson();
    const first = LESSONS[lid].blocks.findIndex((b) => ['board', 'quiz', 'practice', 'trainer'].includes(b.t) || (b.t === 'choice' && b.fen));
    activate(first, false);
    window.scrollTo({ top: 0 });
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
    $('#tabs').innerHTML = SECTIONS.map((S) => {
      let badge = '';
      if (S.id === 'review') { const n = dueCards().length; if (n) badge = `<span class="badge">${n}</span>`; }
      return `<button data-sec="${S.id}" class="${S.id === st.section ? 'on' : ''}">${T(S.name)}${badge}</button>`;
    }).join('');
    $('#langBtn').textContent = lang === 'zh' ? 'EN' : '中文';
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }
  $('#tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-sec]'); if (!b) return;
    const S = SECTIONS.find((x) => x.id === b.dataset.sec);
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
  $('#homeBtn').addEventListener('click', () => showSpecial('map'));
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
    if (!S || !S.chapters) { $('#nav').innerHTML = ''; return; }
    let h = `<div class="chap sec">${T(S.name)}</div>`;
    if (S.book) h += `<div class="bookname">${T(S.book)}</div>`;
    h += `<div class="legend">${lang === 'zh' ? '<span>空白 没看过</span><span>○ 看过</span><span>✓ 练习全做对</span><span>★ 讲给爸爸听懂了</span>' : '<span>blank = not opened</span><span>○ opened</span><span>✓ all exercises solved</span><span>★ explained to Dad</span>'}</div>`;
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
          const mark = s === 'mastered' ? '★' : s === 'done' ? '✓' : s === 'seen' ? '○' : '';
          const label = tp.lessons.length > 1 || !tp.title ? T(LESSONS[l].title) : T(tp.title);
          h += `<a href="#${l}" data-l="${l}" class="${l === st.lesson ? 'on' : ''}"><span class="st s-${s}">${mark}</span>${esc(label)}</a>`;
          if (tp0.list) LESSONS[l].blocks.forEach((b) => { if (b.pk !== undefined) h += `<a href="#${l}@${b.pk}" data-l="${l}" data-pk="${b.pk}" class="pk">${esc(T(b.text))}</a>`; });
        }
      }
    }
    $('#nav').innerHTML = h;
  }
  $('#nav').addEventListener('click', (e) => {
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
    const due = dueCards().length;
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
  function renderPregame() {
    const P = window.PREGAME || [];
    let h = `<h1>${lang === 'zh' ? '赛前口诀：下棋前 1 分钟' : 'Pre-game: one minute before you play'}</h1>`;
    h += `<p>${lang === 'zh' ? '每次下棋前，把这些口诀念一遍（最好念出声）。想考自己，就打开“考考自己”：只显示第一句，先背出后面的，再点开看对不对。' : 'Before every game, read these aloud. To test yourself, turn on Quiz mode: only the first line shows; recite the rest, then tap to check.'}</p>`;
    h += `<div class="mapbar"><span></span><button class="${st.quizMode ? 'pri' : ''}" data-pgquiz="1">${st.quizMode ? (lang === 'zh' ? '✓ 考考自己（已打开）' : '✓ Quiz mode (on)') : (lang === 'zh' ? '考考自己' : 'Quiz mode')}</button></div>`;
    h += '<div class="pg-grid">';
    P.forEach((c, i) => {
      h += `<div class="pg-card" data-pgcard="${i}"><div class="pg-head"><span class="pg-ic">${c.icon}</span><b>${esc(T(c.title))}</b></div><ol class="pg-lines">`;
      c.lines.forEach((l, k) => { h += `<li class="${st.quizMode && k > 0 ? 'hid' : ''}">${esc(T(l))}</li>`; });
      h += `</ol><div class="pg-why ${st.quizMode ? 'hid' : ''}">💡 ${esc(T(c.why))}</div><a class="pg-link" href="#${c.link}">${lang === 'zh' ? '详细讲解 →' : 'Full lesson →'}</a></div>`;
    });
    h += '</div>';
    $('#lesson').innerHTML = h;
  }

  /* ---------- 复习（间隔重复） ---------- */
  function allCards() {
    const out = [];
    for (const lid of order) {
      if (!prog.visited[lid]) continue;
      (LESSONS[lid].cards || []).forEach((c, k) => out.push({ key: `${lid}#${k}`, lid, q: c[0], a: c[1] }));
    }
    return out;
  }
  function dueCards() { const now = Date.now(); return allCards().filter((c) => !prog.cards[c.key] || prog.cards[c.key].due <= now); }
  const rv = { queue: null, flipped: false };
  function renderReview(all) {
    if (!rv.queue || all !== undefined) { rv.queue = all ? allCards() : dueCards(); rv.queue.sort(() => Math.random() - 0.5); rv.flipped = false; }
    let h = `<h1>${t('revTitle')}</h1><p>${t('revIntro')}</p>`;
    const total = allCards().length;
    if (!total) h += `<p class="muted">${t('revEmpty')}</p><button class="btn pri" data-sec-go="map">← ${t('mapTitle')}</button>`;
    else if (!rv.queue.length) h += `<p>${t('revNone')} <button class="btn" data-review-all="1">${t('revAll')}</button></p>`;
    else {
      const c = rv.queue[0];
      h += `<div class="rcard"><div class="rmeta">${t('revFrom')}<a href="#${c.lid}">${esc(T(LESSONS[c.lid].title))}</a> · ${t('revLeft', rv.queue.length)}</div><div class="rq">${T(c.q)}</div>`;
      if (rv.flipped) h += `<div class="ra">${T(c.a)}</div><div class="btns"><button data-grade="0" class="g0">${t('revAgain')}</button><button data-grade="1" class="g1">${t('revHard')}</button><button data-grade="2" class="g2 pri">${t('revGood')}</button></div>`;
      else h += `<div class="btns"><button data-flip="1" class="pri">${t('revShow')}</button></div>`;
      h += '</div>';
    }
    $('#lesson').innerHTML = h;
  }
  function grade(g) {
    const c = rv.queue.shift();
    const s = prog.cards[c.key] || { ivl: 0 };
    if (g === 0) { s.ivl = 0; s.due = Date.now() + DAY; rv.queue.splice(Math.min(3, rv.queue.length), 0, c); }
    else if (g === 1) { s.ivl = Math.max(1, Math.round((s.ivl || 1) * 1.3)); s.due = Date.now() + s.ivl * DAY; }
    else { s.ivl = s.ivl ? Math.round(s.ivl * 2.5) : 3; s.due = Date.now() + s.ivl * DAY; }
    prog.cards[c.key] = s; saveProg();
    rv.flipped = false; renderReview(); renderTabs();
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
    else h += `<div class="btns"><button class="pri" data-fey="ok">${t('feyOk')}</button><button data-fey="no">${t('feyNo')}</button></div><div id="feyMsg"></div>`;
    h += '</div>';
    const n = (LESSONS[lid].cards || []).length;
    if (n) h += `<p class="muted">🔁 ${t('cardsAdded', n)}</p>`;
    return h + '</section>';
  }

  $('#lesson').addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
    const sg = e.target.closest('[data-sec-go]'); if (sg) return showSpecial(sg.dataset.secGo);
    if (e.target.closest('[data-review]')) return showSpecial('review');
    if (e.target.closest('[data-review-all]')) return renderReview(true);
    if (e.target.closest('[data-flip]')) { rv.flipped = true; return renderReview(); }
    const gr = e.target.closest('[data-grade]'); if (gr) return grade(+gr.dataset.grade);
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
      if (!confirm(lang === 'zh' ? '把这一课的进度清空？（看过、练习、费曼讲解都会清掉，符号改回空白）' : 'Clear this lesson’s progress? (visited, exercises and the Feynman check are all cleared)')) return;
      delete prog.visited[lid]; delete prog.fey[lid];
      for (const k of Object.keys(prog.solved)) if (k.startsWith(lid + '#')) delete prog.solved[k];
      saveProg(); renderLesson(); renderNav(); activate(st.active, false);
      return;
    }
    const fy = e.target.closest('[data-fey]');
    if (fy) {
      const F = LESSONS[st.lesson].fey, f = prog.fey[st.lesson] = prog.fey[st.lesson] || {};
      if (fy.dataset.fey === 'undo') { delete f.heard; saveProg(); renderLesson(); renderNav(); activate(st.active, false); document.getElementById('fey').scrollIntoView({ block: 'center' }); return; }
      if (fy.dataset.fey === 'no') { $('#feyMsg').innerHTML = `<div class="fb info">${t('feyNoTip')}</div>`; return; }
      const all = F.check.every((_, k) => (f.checks || [])[k]);
      if (!all) { $('#feyMsg').innerHTML = `<div class="fb bad">${t('feyNeed')}</div>`; return; }
      f.heard = Date.now(); saveProg();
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
        prog.solved[`${st.lesson}#${i}`] = true; saveProg(); renderNav();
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
    st.active = i;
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
      if (n > 0) h += `<div class="ctrl"><button data-step="first" ${P.step === 0 ? 'disabled' : ''}>⏮</button><button data-step="prev" ${P.step === 0 ? 'disabled' : ''}>◀</button><button data-step="next" ${P.step === n ? 'disabled' : ''}>▶</button><button data-step="last" ${P.step === n ? 'disabled' : ''}>⏭</button><button data-act="blind" class="${st.blind ? 'on' : ''}" title="${t('blind')}">🙈</button><span class="count">${t('stepOf', P.step, n)}<span class="kb">${t('kb')}</span></span></div>`;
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
      prog.solved[`${st.lesson}#${P.i}`] = true; saveProg(); renderNav(); markCardDone(P.i);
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
    if (good) { prog.solved[`${st.lesson}#${P.i}`] = true; saveProg(); renderNav(); markCardDone(P.i); }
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
    const pool = [...new Set((P.b.themes || Object.keys(LP)).flatMap((k) => LP[k] || []))];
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
      prog.pz[tr.pz[0]] = clean ? 1 : 0;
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
  route();
})();
