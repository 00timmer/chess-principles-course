/* 执黑：法兰西防御前进变化（1.e4 e6 2.d4 d5 3.e5）。每一步为什么；对方的选择；陷阱。全部用 Stockfish 19 检查（评估为白方视角）。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const E = window.ChessEngine;
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const norm = (x) => x.replace(/[+#!?]/g, '');
  const pos = (line) => {
    let s = E.parseFEN(START);
    for (const san of line.split(/\s+/).filter(Boolean)) {
      const m = E.legalMoves(s).find((x) => norm(E.san(s, x)) === norm(san));
      if (!m) throw new Error('lessons-gen-french: illegal ' + san);
      s = E.makeMove(s, m);
    }
    return E.toFEN(s);
  };
  const why4 = (rows) => ({
    zh: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table>`,
    en: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[2]}</th><td>${r[3]}</td></tr>`).join('')}</table>`,
  });
  const idea = (t, a) => [
    { t: 'h', text: t },
    { t: 'p', html: why4([['目标', a[0], 'Goal', a[4]], ['原理（为什么能成立）', a[1], 'Principle (why it works)', a[5]], ['好处', a[2], 'Benefit', a[6]], ['代价 / 风险', a[3], 'Cost / risk', a[7]]]) },
  ];
  const BASE = 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6';

  window.LESSONS['o-french'] = {
    title: Z('执黑：法兰西防御前进变化（每一步为什么）', 'Black: the French Advance (why every move)'),
    node: Z('法兰西前进变化（黑）', 'French Advance (Black)'),
    oneLine: Z('白方 3.e5 建立 d4–e5 兵链、抢空间。黑方的全部计划就是两个字：<b>打链</b>。先用 …c5 打兵链的底部 d4，再用 …f6 打兵链的顶部 e5；…Nc6、…Qb6、…Nf5 都是为了一起压 d4。', 'With 3.e5 White builds the d4–e5 chain and grabs space. Black’s whole plan is <b>attack the chain</b>: first …c5 against its base d4, later …f6 against its head e5. …Nc6, …Qb6 and …Nf5 all pile on d4.'),
    blocks: [
      { t: 'key', html: Z('法兰西前进变化的一句话逻辑：<b>白方的兵链 d4–e5 给他空间，但兵链的底部 d4 只能靠子来保护 → 黑方用 …c5、…Nc6、…Qb6、…Nf5 四个子一起攻击 d4 → 白方守住 d4 就没空进攻，守不住就丢中心。</b>代价：黑方的白格象被自己的 e6、d5 兵关在里面（“法兰西的坏象”），所以要么用 …Bd7 慢慢放出来，要么用 …f6 打开局面。', 'The French Advance in one line: <b>the d4–e5 chain gives White space, but its base d4 can only be defended by pieces → Black attacks d4 with four units: …c5, …Nc6, …Qb6, …Nf5 → if White holds d4 he has no time to attack; if not, he loses the center.</b> The cost: Black’s light bishop is locked in by e6 and d5 (the “French bad bishop”), so free it slowly with …Bd7 or open the position with …f6.') },
      ...idea(Z('核心想法 1：…e6 + …d5（先让一步，再争中心）', 'Core idea 1: …e6 + …d5 (prepare, then challenge)'), [
        '用 d5 兵挑战白方的 e4 兵，而且 d5 永远有 e6 保护。', '<b>双方都要中心</b>：黑方不跟白方抢同一个格子（…e5），而是攻击白方的中心兵。e6 先撑住，d5 就不会被换成“孤兵”。', '结构非常稳：黑方的中心兵链 e6–d5 很难被打破。', '白格象被 e6 挡住，是法兰西最大的代价；白方 3.e5 以后黑方空间也比较小。',
        'Challenge White’s e4 pawn with …d5, with e6 always backing it up.', '<b>Both sides want the center</b>: instead of fighting for the same square (…e5), Black attacks White’s central pawn. With e6 in place first, d5 never becomes isolated.', 'A very solid structure: the e6–d5 chain is hard to break.', 'The light bishop is blocked by e6, the French’s biggest cost; after 3.e5 Black also has less space.']),
      ...idea(Z('核心想法 2：…c5 打兵链的底部', 'Core idea 2: …c5 hits the base of the chain'), [
        '攻击 d4，也就是白方兵链的底部。', '<b>兵链的底部没有兵保护</b>：d4 后面没有自己的兵，只能用 c3 兵和子来保护。打掉 d4，e5 就失去了支撑，变成一个孤零零的兵。', '黑方得到 c 线、给子力打开路线；白方被迫花步数守 d4。', '…c5 以后 c 线打开，黑方的王暂时留在中心，要小心白方的 Bb5+、d4–d5 这类手段。',
        'Attack d4, the base of White’s chain.', '<b>The base of a chain has no pawn behind it</b>: d4 can only be defended by c3 and pieces. Remove d4 and e5 loses its support and becomes a lonely pawn.', 'Black gets the c-file and lines for his pieces; White must spend moves defending d4.', 'After …c5 the c-file opens while Black’s king is still in the center: watch for Bb5+ and d4–d5 ideas.']),
      ...idea(Z('核心想法 3：…Nc6、…Qb6、…Nf5：子一起压 d4', 'Core idea 3: …Nc6, …Qb6, …Nf5 all press d4'), [
        '让攻击 d4 的子比保护 d4 的子多。', '<b>数一数</b>：c5 兵、c6 马、b6 后、f5 马四个攻击者；白方的保护者是 c3 兵、f3 马、有时还有 e3 象或 Be2–Nc2。谁多谁说了算。…Qb6 还顺便攻击 b2。', '白方的子都被绑在 d4 上，没空在王翼进攻；黑方随时可能赢 d4 兵。', '后到 b6 有点早，可能被 Na4、Be3、b4 带先手攻击；要计算白方 a3–b4 扩张的速度。',
        'Have more attackers on d4 than defenders.', '<b>Count</b>: the c5 pawn, c6 knight, b6 queen and f5 knight make four attackers; White’s defenders are c3, the f3 knight, sometimes Be3 or Be2–Nc2. More wins. …Qb6 also hits b2.', 'White’s pieces are tied to d4 with no time for a kingside attack; Black may win the d4 pawn at any moment.', 'The queen on b6 is a little early and can be hit with tempo by Na4, Be3 or b4; count how fast White’s a3–b4 expansion is.']),
      ...idea(Z('核心想法 4：…f6 打兵链的顶部', 'Core idea 4: …f6 hits the head of the chain'), [
        '换掉或攻击 e5，打开 f 线给车。', '兵链有两个“打”的地方：底部（d4，用 …c5）和顶部（e5，用 …f6）。<b>先打底部、再打顶部</b>是法兰西的标准顺序。', 'e5 一换掉，黑方的 e6 兵和白格象都活了，f 线也给车用。', '…f6 会让 e6 兵变弱、王翼变空；要先易位（常常短易位），子出完再走。',
        'Trade or attack e5 and open the f-file for the rook.', 'A chain has two places to hit: the base (d4, with …c5) and the head (e5, with …f6). <b>Base first, head second</b> is the standard French order.', 'Once e5 goes, Black’s e6 pawn and light bishop come alive and the rook gets the f-file.', '…f6 weakens e6 and the kingside; castle (usually short) and finish development first.']),
      ...idea(Z('核心想法 5：坏象怎么办', 'Core idea 5: what to do with the bad bishop'), [
        '让 c8 象有用，或者把它换掉。', '<b>坏象</b>就是被自己的兵挡住的象。法兰西的 c8 象在 e6、d5 后面，所以要么走 …Bd7（支持 …Rc8、…Nb4 这类后翼计划），要么用 …b6、…Ba6 换掉白方的好象。', '坏象变成“有用的守卫”，或者被换掉，黑方最大的结构问题就解决了。', '花步数调象，中心和王翼可能被白方先动手；不要为了换象浪费太多步。',
        'Make the c8 bishop useful, or trade it.', 'A <b>bad bishop</b> is blocked by its own pawns. The French c8 bishop sits behind e6 and d5, so play …Bd7 (supporting queenside play like …Rc8, …Nb4), or trade it with …b6 and …Ba6.', 'The bad bishop becomes a useful defender, or disappears, and Black’s main structural problem is solved.', 'Spending moves on the bishop lets White act first in the center or on the kingside; don’t waste too many moves on it.']),
      {
        t: 'board', title: Z('主线：5…Qb6 6.Be2 → …Nge7–f5 压 d4（Stockfish：约 +0.3，平衡）', 'Main line: 5…Qb6 6.Be2 → …Nge7–f5 on d4 (Stockfish: about +0.3, balanced)'), fen: START,
        note: Z('黑方最常见、最标准的下法。每一步都在问白方：d4 守得住吗？', 'The most common, most standard set-up. Every Black move asks White: can you hold d4?'),
        moves: [
          ['e4', ''], ['e6', Z('先撑住 d5。', 'Prepares …d5.'), ['p-contest']],
          ['d4', ''], ['d5', Z('挑战 e4。', 'Challenges e4.'), ['p-center']],
          ['e5', Z('白方：前进变化。抢空间，建立 d4–e5 兵链。', 'White: the Advance. Space, and a d4–e5 pawn chain.'), ['st-center']],
          ['c5', Z('<b>马上打兵链的底部 d4</b>。', '<b>Hit the base, d4, at once.</b>'), ['st-center']],
          ['c3', Z('白方用 c 兵保护 d4，准备 cxd4 时用兵吃回。', 'White guards d4 with the c-pawn, ready to recapture with a pawn.')],
          ['Nc6', Z('第二个攻击者。', 'A second attacker.')],
          ['Nf3', Z('白方第二个保护者。', 'White’s second defender.')],
          ['Qb6', Z('第三个攻击者，还攻击 b2。现在白方要小心：d4 被攻击 3 次。', 'A third attacker, hitting b2 too. d4 is now attacked three times.'), ['p-count']],
          ['Be2', Z('白方安静出子，准备易位。', 'White develops quietly and prepares to castle.')],
          ['cxd4', Z('先换掉，打开 c 线。', 'Trade first to open the c-file.')],
          ['cxd4', ''],
          ['Nge7', Z('马准备到 f5：<b>第四个攻击 d4 的子</b>。', 'The knight heads for f5: <b>a fourth attacker on d4</b>.')],
          ['Na3', Z('白方要用 Nc2 加强 d4（同时可以 Nb5）。', 'White wants Nc2 to reinforce d4 (and maybe Nb5).')],
          ['Nf5', Z('马到 f5，压 d4。', 'The knight lands on f5, pressing d4.')],
          ['Nc2', Z('白方保护者也凑够了：c2 马、f3 马、后。', 'White’s defenders are enough too: c2 knight, f3 knight, queen.')],
          ['Bd7', Z('白格象出来，准备 …Rc8 和 …Be7、…O-O，以后 …f6 打 e5。局面平衡（+0.3）。', 'The light bishop comes out, preparing …Rc8, …Be7, …O-O and later …f6 against e5. Balanced (+0.3).'), ['s-bishops']],
          ['O-O', ''],
          ['Rc8', Z('车占 c 线。黑方的计划：…Be7、…O-O、…f6。', 'The rook takes the c-file. Plan: …Be7, …O-O, …f6.'), ['s-files']],
        ],
      },
      { t: 'h', text: Z('对方的不同走法：怎么应对', 'White’s alternatives: how to answer') },
      {
        t: 'board', title: Z('变化①：6.a3（准备 b4 抢后翼）→ 6…Nh6! 或 6…c4', 'Deviation ①: 6.a3 (preparing b4) → 6…Nh6! or 6…c4'), fen: pos(BASE),
        note: Z('白方的想法：b4 把 c5 兵换掉或者把它推开，在后翼抢空间。黑方不能等。', 'White’s idea: b4, to trade off or push back the c5 pawn and grab queenside space. Black can’t just wait.'),
        moves: [
          ['a3', Z('准备 b4。', 'Prepares b4.')],
          ['Nh6', Z('<b>…Nh6!（Stockfish 的首选，+0.3）</b>：马走 h6–f5，<b>不挡住 f 兵</b>（以后还能 …f6），而且比 …Nge7 更快到 f5。如果白方 Bxh6，黑方用 g 兵吃回，得到 g 线和双象。', '<b>…Nh6! (Stockfish’s first choice, +0.3)</b>: the knight goes h6–f5 <b>without blocking the f-pawn</b> (…f6 stays possible), and reaches f5 faster than …Nge7. If Bxh6, recapture with the g-pawn for the g-file and the bishop pair.')],
          ['b4', Z('白方照计划推 b4。', 'White pushes b4 as planned.')],
          ['cxd4', Z('先换，再 …Nf5 压 d4（+0.2，平衡）。<b>另一个办法是 6…c4</b>：把后翼封住，b3 变成白方的洞，黑方马可以 …Na5–b3。', 'Trade, then …Nf5 against d4 (+0.2, level). <b>The other answer is 6…c4</b>: lock the queenside so b3 becomes a hole for a black knight via …Na5–b3.')],
        ],
      },
      {
        t: 'board', title: Z('变化②：6.Bd3 → 7…Bd7！（不要 7…Nxd4??）', 'Deviation ②: 6.Bd3 → 7…Bd7! (not 7…Nxd4??)'), fen: pos(BASE),
        note: Z('这是前进变化里最有名的陷阱。白方的象在 d3，看起来 d4 没保护，<b>其实是一个圈套</b>。', 'The most famous trap in the Advance. With the bishop on d3, d4 looks unprotected, <b>but it’s a snare</b>.'),
        moves: [
          ['Bd3', Z('象到 d3，d4 好像没人保护。', 'Bishop to d3; d4 looks undefended.')],
          ['cxd4', ''],
          ['cxd4', Z('现在如果 7…Nxd4?? 8.Nxd4 Qxd4 9.Bb5+! 是<b>闪击：象走开将军，后面的 d1 后就能吃掉 d4 的黑后</b>。Stockfish：白方 +9.3。', 'Now 7…Nxd4?? 8.Nxd4 Qxd4 9.Bb5+! is a <b>discovered attack: the bishop checks and the d1 queen takes the d4 queen</b>. Stockfish: White +9.3.'), ['pz-discovered']],
          ['Bd7', Z('<b>7…Bd7!</b> 先挡住 b5 这条斜线，以后再吃 d4（Stockfish 0.0）。', '<b>7…Bd7!</b> covers the b5 diagonal first; take d4 later (Stockfish 0.0).'), ['p-pressure']],
          ['O-O', Z('白方弃兵（米尔纳-巴里弃兵）：给你 d4，换快速出子。', 'White gambits (the Milner-Barry): he gives d4 for fast development.')],
          ['Nxd4', Z('现在吃是安全的：b5 已经被 d7 象看住了。', 'Now taking is safe: b5 is covered by the d7 bishop.')],
          ['Nxd4', ''], ['Qxd4', ''],
          ['Nc3', Z('白方出子领先，准备 Nb5、Re1、Qe2。', 'White leads in development, eyeing Nb5, Re1, Qe2.')],
          ['a6', Z('<b>…a6!</b> 先不让马到 b5（Stockfish：黑方 −0.7，好过白方）。…Qxe5 也可以（约 0.0），但白方 Re1 后黑方王在中心很危险，<b>拿不准就 …a6</b>。', '<b>…a6!</b> keeps the knight off b5 (Stockfish: −0.7, Black better). …Qxe5 is possible too (about 0.0), but after Re1 Black’s king in the center gets risky: <b>when unsure, …a6</b>.'), ['p-pressure']],
        ],
      },
      {
        t: 'board', title: Z('变化③：4.Nf3、4.dxc5、4.Qg4 → 黑方都很舒服', 'Deviation ③: 4.Nf3, 4.dxc5, 4.Qg4 → Black is comfortable'), fen: pos('e4 e6 d4 d5 e5'),
        note: Z('白方不走 4.c3 时，d4 没有兵保护，黑方的 …c5 计划更好用。', 'Without 4.c3, d4 has no pawn support, so Black’s …c5 plan works even better.'),
        moves: [
          ['c5', ''],
          ['dxc5', Z('白方放弃 d4，自己把兵链的底部换掉。', 'White gives up d4 himself, removing the base of his own chain.')],
          ['Bxc5', Z('黑方象出来并吃回兵，e5 兵现在没有兵保护了（Stockfish：−0.4，黑方好）。下一步 …Nc6、…Qc7、…f6 攻打 e5。<br>• 4.Nf3 cxd4：照样换掉 d4，然后 …Nc6、…Qb6（约 −0.1）。<br>• 4.Qg4?! cxd4：后太早出来，黑方 …Nc6、…Qc7 赢时间（−1.0）。', 'The bishop develops while recapturing, and e5 has no pawn support (Stockfish −0.4, Black better). Next …Nc6, …Qc7, …f6 against e5.<br>• 4.Nf3 cxd4: still trade on d4, then …Nc6, …Qb6 (about −0.1).<br>• 4.Qg4?! cxd4: an early queen; Black gains time with …Nc6, …Qc7 (−1.0).'), ['p-develop']],
        ],
      },
      { t: 'tip', html: Z('中局计划清单（执黑法兰西前进变化）：<br>① <b>数 d4</b>：攻击几个、保护几个？多一个就吃。<br>② <b>c 线</b>：…Rc8，和 …Nb4、…Bb5 配合打白方的后翼。<br>③ <b>…f6</b>：子出完、易位以后，打兵链的顶部。<br>④ <b>别让白方 f4–f5</b>：白方的进攻常常是 f4、f5、Qg4，看见 f 兵往前走，就要准备 …f6 或 …g6 挡住。<br>⑤ <b>残局</b>：如果 d4 兵最后孤立了，进入残局对黑方有利（孤兵是长期弱点）。', 'Middlegame checklist (Black, French Advance):<br>① <b>Count d4</b>: how many attackers, how many defenders? One more and you take it.<br>② <b>The c-file</b>: …Rc8, with …Nb4 and …Bb5 against White’s queenside.<br>③ <b>…f6</b>: once developed and castled, hit the head of the chain.<br>④ <b>Stop f4–f5</b>: White’s attack is often f4, f5, Qg4; when the f-pawn advances, prepare …f6 or …g6.<br>⑤ <b>Endgames</b>: if d4 ends up isolated, an endgame favours Black (an isolated pawn is a long-term weakness).') },
    ],
    fey: {
      ask: [Z('法兰西前进变化里，为什么说兵链的底部是 d4？为什么要先打它？', 'In the French Advance, why is d4 the base of the chain, and why hit it first?'), Z('6.Bd3 以后为什么不能马上 …Nxd4？', 'After 6.Bd3, why can’t Black take on d4 at once?'), Z('黑方的白格象为什么叫“坏象”？有哪两种办法？', 'Why is Black’s light bishop called “bad”, and what are the two remedies?')],
      check: [Z('d4 后面没有自己的兵保护；打掉它，e5 就没有支撑', 'No pawn stands behind d4; remove it and e5 loses its support'), Z('…Nxd4 Nxd4 Qxd4 以后 Bb5+ 闪将，白方的后吃掉黑方的后', 'After …Nxd4 Nxd4 Qxd4, Bb5+ is a discovered attack and White’s queen takes Black’s queen'), Z('被自己的 e6、d5 兵挡住；…Bd7 慢慢放出来，或者 …b6、…Ba6 换掉', 'Blocked by its own e6 and d5 pawns; free it with …Bd7, or trade it with …b6 and …Ba6')],
      listener: [Z('在棋盘上摆出 1.e4 e6 2.d4 d5 3.e5，给爸爸讲“兵链的底部和顶部”，并演示 6.Bd3 的陷阱。', 'Set up 1.e4 e6 2.d4 d5 3.e5, explain “the base and the head of the chain” to Dad, and show the 6.Bd3 trap.')],
    },
    cards: [
      [Z('法兰西前进变化黑方的总计划？', 'Black’s overall plan in the French Advance?'), Z('先 …c5 打底部 d4，…Nc6、…Qb6、…Nf5 一起压 d4；以后 …f6 打顶部 e5。', 'First …c5 against the base d4, with …Nc6, …Qb6, …Nf5 piling on; later …f6 against the head e5.')],
      [Z('5…Qb6 6.Bd3 cxd4 7.cxd4 之后黑方走什么？为什么？', 'After 5…Qb6 6.Bd3 cxd4 7.cxd4, what does Black play, and why?'), Z('7…Bd7！因为 7…Nxd4?? 8.Nxd4 Qxd4 9.Bb5+ 闪将丢后。', '7…Bd7! Because 7…Nxd4?? 8.Nxd4 Qxd4 9.Bb5+ wins the queen with a discovered attack.')],
      [Z('6.a3 时黑方的两个好办法？', 'Two good answers to 6.a3?'), Z('6…Nh6（马走 h6–f5，不挡 f 兵）或 6…c4（封住后翼，b3 成洞）。', '6…Nh6 (knight via h6 to f5, keeping the f-pawn free) or 6…c4 (lock the queenside, b3 becomes a hole).')],
    ],
  };
  (window.MAP_WHY = window.MAP_WHY || {})['o-french'] = [Z('…c5 打兵链的底部 d4', '…c5 hits the base, d4'), Z('…Nc6、…Qb6、…Nf5 一起压 d4', '…Nc6, …Qb6, …Nf5 pile on d4'), Z('…f6 打兵链的顶部 e5', '…f6 hits the head, e5'), Z('6.Bd3 后先 …Bd7，别 …Nxd4??', 'After 6.Bd3, …Bd7 first, not …Nxd4??')];
})();
