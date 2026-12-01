/* 开局之后的计划卡：每个开局一张。典型兵形（棋盘）+ 三个关键词的计划（目标/为什么/好处/代价）+ 子的最好位置 + 关键突破 + 对方想干什么。
 * 典型局面都用 Stockfish 19 检查过（评估为白方视角）。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const why4 = (rows) => ({
    zh: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table>`,
    en: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[2]}</th><td>${r[3]}</td></tr>`).join('')}</table>`,
  });
  const plan = (t, a) => [
    { t: 'h', text: t },
    { t: 'p', html: why4([['目标', a[0], 'Goal', a[4]], ['为什么', a[1], 'Why', a[5]], ['好处', a[2], 'Benefit', a[6]], ['代价 / 小心', a[3], 'Cost / careful', a[7]]]) },
  ];
  const facts = (rows) => ({ t: 'p', html: why4(rows) });
  const card = (id, o) => {
    window.LESSONS[id] = {
      title: o.title, node: o.node, oneLine: o.one,
      blocks: [
        { t: 'key', html: o.three },
        { t: 'board', title: o.boardTitle, fen: START, note: o.boardNote, moves: o.moves },
        facts(o.facts),
        ...o.plans.flatMap((p) => plan(p[0], p[1])),
        { t: 'tip', html: o.tip },
      ],
      fey: {
        ask: [Z('不看卡片，说出这个开局之后的三个关键词，并解释每一个“为什么”。', 'Without looking, say the three keywords for after this opening and explain each “why”.'), Z('对方最想干什么？你怎么提前挡住？', 'What does the opponent most want, and how do you stop it in advance?')],
        check: [o.checkThree, o.checkOpp],
        listener: [Z('下一盘这个开局的 rapid，开局结束时把三个关键词小声念一遍，下完告诉爸爸：第 20 步剩几分钟？', 'Next rapid game in this opening, whisper the three keywords when the opening ends; afterwards tell Dad how much time was left at move 20.')],
      },
      cards: o.cards,
    };
    (window.MAP_WHY = window.MAP_WHY || {})[id] = o.why;
  };

  /* ---------------- 卡塔兰（白） ---------------- */
  card('pc-catalan', {
    title: Z('计划卡：卡塔兰（执白）', 'Plan card: Catalan (White)'), node: Z('计划卡·卡塔兰', 'Plan card: Catalan'),
    one: Z('开局结束时念三个词：<b>占线、打 b5、马跳 e5</b>。黑方想用 …c5 解放、换掉长斜线上的象。', 'When the opening ends, say three words: <b>files, hit b5, knight to e5</b>. Black wants the freeing …c5 and to trade the long-diagonal bishops.'),
    three: Z('三个关键词：<br>① <b>占线</b>：Rc1、Rd1，车对着 c7 和 d 线<br>② <b>打 b5</b>：a4 撬黑方后翼的兵<br>③ <b>马跳 e5</b>：Ne5 和 g2 象一起打 c6、a8；时机好就 e4 推中心', 'Three keywords:<br>① <b>Files</b>: Rc1, Rd1, rooks on c7 and the d-file<br>② <b>Hit b5</b>: a4 undermines Black’s queenside pawns<br>③ <b>Knight to e5</b>: Ne5 with the g2 bishop hits c6 and a8; e4 in the center when the time is right'),
    boardTitle: Z('典型局面：开放式卡塔兰（Stockfish +0.2，黑方走）', 'Typical position: Open Catalan (Stockfish +0.2, Black to move)'),
    boardNote: Z('第 10 步以后最常见的样子：黑方用 …a6、…b5 抢了后翼空间，c7 兵落在半开放的 c 线上。', 'The usual picture after move 10: Black has grabbed queenside space with …a6 and …b5, and c7 sits on the half-open c-file.'),
    moves: [['d4', ''], ['Nf6', ''], ['c4', ''], ['e6', ''], ['g3', ''], ['d5', ''], ['Bg2', ''], ['Be7', ''], ['Nf3', ''], ['O-O', ''], ['O-O', ''], ['dxc4', Z('黑方吃 c4。', 'Black takes c4.')], ['Qc2', Z('不着急，用后拿回。', 'No hurry: the queen will regain it.')], ['a6', ''], ['Qxc4', ''], ['b5', Z('黑方带先手赶后，抢后翼空间。', 'Black gains queenside space with tempo.')], ['Qc2', ''], ['Bb7', Z('黑方的象也来争长斜线。', 'Black’s bishop contests the long diagonal.'), ['st-long-diag']], ['Bd2', Z('典型局面。白方的计划：Rc1、a4、Ne5。黑方现在想 …Be4（Stockfish 首选）换后或换象，和 …c5 解放。', 'The typical position. White’s plan: Rc1, a4, Ne5. Black now wants …Be4 (Stockfish’s choice) to trade, and the freeing …c5.')]],
    facts: [
      ['兵形', '白方：d4 一个中心兵，c 线是白方的半开放线。黑方：a6、b5 推出去了，c7 落后在 c 线上。', 'Structure', 'White: one central pawn on d4; the c-file is half-open for White. Black: a6 and b5 advanced, c7 lagging on the c-file.'],
      ['子的最好位置', '车 c1、d1；后 c2；象 g2（长斜线）、d2–a5 或 f4（打 c7）；马 e5、c3。', 'Best squares', 'Rooks c1, d1; queen c2; bishops g2 (long diagonal), d2–a5 or f4 (against c7); knights e5, c3.'],
      ['关键突破', '白方：a4（撬 b5）、e4（中心）。黑方：…c5（解放）。', 'Key breaks', 'White: a4 (against b5), e4 (center). Black: …c5 (freeing).'],
      ['对方想干什么', '…c5 打开局面、…Nbd7、…Rc8，用 …Be4 或 …Bd5 换掉 g2 象（长斜线就没了）。', 'What he wants', '…c5 to open up, …Nbd7, …Rc8, and …Be4 or …Bd5 to trade off the g2 bishop (and with it the long diagonal).'],
      ['小心', '别让 …c5 舒服地走出来：c 线上的车和 Ba5/Bf4 都在盯着 c7、c5。g2 象不要随便换。', 'Careful', 'Don’t let …c5 come easily: the c-file rook and Ba5/Bf4 watch c7 and c5. Don’t trade the g2 bishop lightly.'],
    ],
    plans: [
      [Z('① 占线：Rc1、Rd1', '① Files: Rc1, Rd1'), ['车占住 c 线和 d 线。', 'c 线是白方的半开放线，c7 是黑方落后的兵；d 线对着 d7、d8。<b>车喜欢开放的线</b>。', 'c7 被压住，黑方的 …c5 很难走；车随时可以进到第七横线。', '车离开王翼，要先确定王安全；黑方 …Rc8 也会来争 c 线。', 'Take the c- and d-files with the rooks.', 'The c-file is half-open for White and c7 is Black’s backward pawn; the d-file points at d7 and d8. <b>Rooks love open files</b>.', 'c7 is held down and …c5 becomes hard; a rook can reach the seventh rank.', 'Rooks leave the kingside, so the king must be safe; Black will contest the c-file with …Rc8.']],
      [Z('② 打 b5：a4', '② Hit b5: a4'), ['用 a 兵攻击 b5，把黑方后翼的兵撬开。', '<b>打兵链的底部</b>：黑方的 a6–b5 推出去以后，后面的 c6、c5 都是空洞；a4 逼黑方决定，a 线也会打开。', '黑方的后翼变弱，白方的车和马有了目标。', 'a4 之后 b4 格变弱，黑马可能跳 …Nb4；先算一下。', 'Attack b5 with the a-pawn and pry Black’s queenside open.', '<b>Hit the base of the chain</b>: once a6–b5 have advanced, c6 and c5 behind them are holes; a4 forces a decision and may open the a-file.', 'Black’s queenside weakens and White’s rooks and knights get targets.', 'After a4, b4 weakens and a knight may jump to …Nb4; calculate first.']],
      [Z('③ 马跳 e5（时机好就 e4）', '③ Knight to e5 (and e4 when the time is right)'), ['马到 e5，和 g2 象一起打 c6、a8；条件好时推 e4 占中心。', '马在 e5 是<b>前哨</b>，黑方的 d6、f6 兵都不在，很难赶走它；长斜线 + e5 马，黑方的后翼就很难守。', '黑方的子被绑在后翼，白方中心和王翼都有空间。', 'e4 推出去以后 d4 要有保护；马离开 f3，王翼少了一个保护者。', 'Knight to e5, hitting c6 and a8 together with the g2 bishop; push e4 in the center when conditions are right.', 'A knight on e5 is an <b>outpost</b>: with no black pawns on d6 or f6 it is hard to dislodge; long diagonal plus Ne5 makes Black’s queenside hard to hold.', 'Black’s pieces are tied to the queenside while White has space in the center and on the kingside.', 'After e4, d4 must stay protected; with the knight off f3 the kingside has one defender fewer.']],
    ],
    tip: Z('更多：<a href="#ev-catalan">卡塔兰每一步为什么</a> · <a href="#st-long-diag">大斜线上的搏杀</a> · <a href="#pzl-ev-catalan">卡塔兰实战谜题</a> · <a href="#o-prepared">对方很懂你的开局时</a>', 'More: <a href="#ev-catalan">The Catalan move by move</a> · <a href="#st-long-diag">The long diagonal</a> · <a href="#pzl-ev-catalan">Catalan puzzles</a> · <a href="#o-prepared">When he knows your opening</a>'),
    checkThree: Z('占线（Rc1、Rd1）、打 b5（a4）、马跳 e5（时机好就 e4）', 'Files (Rc1, Rd1), hit b5 (a4), knight to e5 (and e4)'),
    checkOpp: Z('…c5 解放、换掉 g2 象；用 c 线的车和 Ba5/Bf4 盯住 c7、c5', '…c5 to free himself, trading the g2 bishop; watch c7/c5 with the c-file rook and Ba5/Bf4'),
    cards: [[Z('卡塔兰开局之后的三个关键词？', 'Three keywords after the Catalan?'), Z('占线（Rc1、Rd1）、打 b5（a4）、马跳 e5（时机好就 e4）。', 'Files (Rc1, Rd1), hit b5 (a4), knight to e5 (and e4 when ready).')]],
    why: [Z('占线：Rc1、Rd1 压 c7', 'Files: Rc1, Rd1 on c7'), Z('打 b5：a4 撬后翼', 'Hit b5: a4 against the queenside'), Z('马跳 e5，时机好就 e4', 'Knight to e5; e4 when ready')],
  });

  /* ---------------- 卡罗-康（黑） ---------------- */
  card('pc-carokann', {
    title: Z('计划卡：卡罗-康（执黑）', 'Plan card: Caro-Kann (Black)'), node: Z('计划卡·卡罗-康', 'Plan card: Caro-Kann'),
    one: Z('开局结束时念三个词：<b>王先安全、…c5 打中心、不怕进残局</b>。白方想要空间和王翼进攻。', 'When the opening ends, say three words: <b>king safe first, …c5 at the center, happy to reach an endgame</b>. White wants space and a kingside attack.'),
    three: Z('三个关键词：<br>① <b>王先安全</b>：…Qc7，然后 …O-O-O 或 …O-O（看白方的兵往哪边推）<br>② <b>…c5 打中心</b>：挑战白方唯一的中心兵 d4<br>③ <b>不怕进残局</b>：卡罗-康的兵形很健康，白方推远的 h 兵在残局里是弱点', 'Three keywords:<br>① <b>King safe first</b>: …Qc7, then …O-O-O or …O-O (depending on where White’s pawns advance)<br>② <b>…c5 at the center</b>: challenge White’s only central pawn, d4<br>③ <b>Happy in an endgame</b>: Black’s structure is healthy, and White’s advanced h-pawn becomes a weakness'),
    boardTitle: Z('典型局面：古典变化（Stockfish +0.3，白方走）', 'Typical position: the Classical (Stockfish +0.3, White to move)'),
    boardNote: Z('3.Nc3 dxe4 4.Nxe4 Bf5 是最常见的主线。很多对局都会走到这个局面：白方长易位、h 兵推到 h5，黑方结构非常稳。', '3.Nc3 dxe4 4.Nxe4 Bf5 is the main line, and many games reach this position: White castles long with the h-pawn on h5; Black is very solid.'),
    moves: [['e4', ''], ['c6', ''], ['d4', ''], ['d5', ''], ['Nc3', ''], ['dxe4', ''], ['Nxe4', ''], ['Bf5', Z('白格象先出来（卡罗-康的灵魂）。', 'The light bishop comes out first (the soul of the Caro-Kann).'), ['s-bishops']], ['Ng3', ''], ['Bg6', ''], ['h4', Z('白方用 h 兵追象。', 'White chases the bishop with the h-pawn.')], ['h6', ''], ['Nf3', ''], ['Nd7', ''], ['h5', ''], ['Bh7', ''], ['Bd3', ''], ['Bxd3', Z('换掉白方的好象。', 'Trade off White’s good bishop.')], ['Qxd3', ''], ['e6', ''], ['Bd2', ''], ['Ngf6', ''], ['O-O-O', Z('白方长易位，准备在王翼进攻或 c4、d5 突破。', 'White castles long, preparing kingside play or the c4/d5 breaks.')], ['Be7', Z('典型局面。黑方的计划：…Qc7、…O-O-O 或 …O-O，然后 …c5。', 'The typical position. Black’s plan: …Qc7, …O-O-O or …O-O, then …c5.')]],
    facts: [
      ['兵形', '黑方：c6、e6 两个兵，没有 d 兵，结构很健康。白方：d4 一个中心兵，h5 兵推得很远。', 'Structure', 'Black: pawns c6 and e6, no d-pawn, a healthy structure. White: one central pawn on d4, the h-pawn far up on h5.'],
      ['子的最好位置', '后 c7（控制 e5、f4）；马 f6、d5、b6；象 e7（或 d6 换掉白方的象）；车 d8。', 'Best squares', 'Queen c7 (covering e5, f4); knights f6, d5, b6; bishop e7 (or d6 to trade White’s bishop); rook d8.'],
      ['关键突破', '黑方：…c5（打 d4），有时 …e5。白方：c4、d5（打开中心对着黑王），Ne4、Kb1。', 'Key breaks', 'Black: …c5 (against d4), sometimes …e5. White: c4, d5 (opening the center at Black’s king), Ne4, Kb1.'],
      ['对方想干什么', '用空间优势进攻：Ne4–Nxf6 换掉黑方的防守马，Qe2、Ne5，或者 d5 突破。', 'What he wants', 'Attack with his space: Ne4 and Nxf6 to remove the defending knight, Qe2, Ne5, or the d5 break.'],
      ['小心', '王易位之前不要急着 …c5（王还在中心）；白方的 h5 兵让 …g6 打开 h 线，长易位后要算。', 'Careful', 'Don’t rush …c5 before castling (the king is still in the center); with White’s pawn on h5, …g6 opens the h-file, so calculate before castling long.'],
    ],
    plans: [
      [Z('① 王先安全：…Qc7、易位', '① King safe first: …Qc7 and castle'), ['完成出子，把王放到安全的一边。', '卡罗-康的黑方空间比较小，白方常常想进攻。<b>先让王安全，再打中心</b>：王还在中心时打开局面，吃亏的是黑方。', '白方的进攻失去目标；黑方可以放心地走 …c5。', '长易位要算 h 线和白方的 c4、d5；短易位要看白方王翼的兵有没有推上来。', 'Finish development and put the king on the safe side.', 'Black has less space and White often wants to attack. <b>King safe first, then strike the center</b>: opening up with the king in the middle hurts Black.', 'White’s attack loses its target, and …c5 can follow safely.', 'Castling long: calculate the h-file and White’s c4/d5. Castling short: check whether White’s kingside pawns are coming.']],
      [Z('② …c5 打中心', '② …c5 at the center'), ['用 c 兵挑战 d4，换掉白方唯一的中心兵。', '白方的空间来自 d4；d4 一换掉，白方的子就没有支撑，黑方的子也活了（c 线、d 线打开）。<b>对方不占中心，你就去拿</b>。', '局面变平衡，黑方得到开放线；常常进入对黑方有利的结构。', '…c5 之后 d4–d5 推进要算清楚；王一定要先安全。', 'Challenge d4 with the c-pawn and trade off White’s only central pawn.', 'White’s space comes from d4; once it goes, White’s pieces lose their support and Black’s pieces come alive (the c- and d-files open).', 'A balanced position with open files for Black, often a favourable structure.', 'Calculate the d4–d5 push after …c5; the king must be safe first.']],
      [Z('③ 不怕进残局', '③ Happy in an endgame'), ['局面平稳时，可以换后、进残局。', '黑方的兵形健康（没有孤兵、叠兵），白方推到 h5 的兵在残局里离家太远、很难保护。<b>结构好的一方喜欢残局</b>。', '不用怕白方的进攻；残局里黑方常常更舒服。', '进残局前数一数：子力相等吗？白方的王会不会更快冲到中心？', 'When things are calm, trade queens and head for the endgame.', 'Black’s pawns are healthy (no isolated or doubled pawns) while White’s h5 pawn is far from home and hard to defend. <b>The side with the better structure likes endgames</b>.', 'No fear of White’s attack, and Black is often more comfortable in the ending.', 'Before trading down, count: is material equal? Will White’s king reach the center faster?']],
    ],
    tip: Z('更多：<a href="#ev-carokann">卡罗-康每一步为什么</a> · <a href="#pzl-ev-carokann">卡罗-康实战谜题</a> · <a href="#o-prepared">对方很懂你的开局时</a> · <a href="#eg-transition">什么时候换成残局</a>', 'More: <a href="#ev-carokann">The Caro-Kann move by move</a> · <a href="#pzl-ev-carokann">Caro-Kann puzzles</a> · <a href="#o-prepared">When he knows your opening</a> · <a href="#eg-transition">When to trade into an endgame</a>'),
    checkThree: Z('王先安全（…Qc7、易位）、…c5 打中心、不怕进残局', 'King safe first (…Qc7, castle), …c5 at the center, happy in an endgame'),
    checkOpp: Z('用空间进攻、Nxf6 换掉防守的马、d5 突破；先让王安全', 'Attack with space, Nxf6 to remove the defender, the d5 break; get the king safe first'),
    cards: [[Z('卡罗-康开局之后的三个关键词？', 'Three keywords after the Caro-Kann?'), Z('王先安全（…Qc7、易位）、…c5 打中心、不怕进残局。', 'King safe first (…Qc7, castle), …c5 at the center, happy in an endgame.')]],
    why: [Z('王先安全：…Qc7、易位', 'King safe first: …Qc7, castle'), Z('…c5 打白方唯一的中心兵', '…c5 hits White’s only central pawn'), Z('结构健康，不怕残局', 'Healthy structure: happy in endgames')],
  });

  /* ---------------- 西西里坎氏（黑） ---------------- */
  card('pc-kan', {
    title: Z('计划卡：西西里坎氏（执黑）', 'Plan card: Sicilian Kan (Black)'), node: Z('计划卡·坎氏', 'Plan card: Kan'),
    one: Z('开局结束时念三个词：<b>后翼扩张、c 线压、等时机突破</b>。白方想 f4–f5 或 e5 进攻王翼。', 'When the opening ends, say three words: <b>queenside expansion, c-file pressure, wait for the break</b>. White wants f4–f5 or e5 against the kingside.'),
    three: Z('三个关键词：<br>① <b>后翼扩张</b>：…b5、…Bb7，象对着 e4<br>② <b>c 线压</b>：…Nbd7、…Rc8，压 c3、c2<br>③ <b>等时机突破</b>：准备好了再 …d5（或 …b4 赶走 c3 马）；在那之前，…Qc7 一直看住 e5', 'Three keywords:<br>① <b>Queenside expansion</b>: …b5, …Bb7, bishop aimed at e4<br>② <b>c-file pressure</b>: …Nbd7, …Rc8 against c3 and c2<br>③ <b>Wait for the break</b>: …d5 (or …b4 to kick the c3 knight) once ready; until then …Qc7 keeps watching e5'),
    boardTitle: Z('典型局面：“小中心”（Stockfish +0.3，白方走）', 'Typical position: the “small center” (Stockfish +0.3, White to move)'),
    boardNote: Z('黑方的 d6、e6 两个兵组成“小中心”（和舍维宁根结构一样）。白方中心空间大，黑方有半开放的 c 线。', 'Black’s d6 and e6 pawns form the “small center” (the Scheveningen structure). White has central space; Black has the half-open c-file.'),
    moves: [['e4', ''], ['c5', ''], ['Nf3', ''], ['e6', ''], ['d4', ''], ['cxd4', Z('换掉白方的 d 兵：黑方得到半开放的 c 线。', 'Trade off White’s d-pawn: Black gets the half-open c-file.')], ['Nxd4', ''], ['a6', Z('坎氏：…a6 不让白子到 b5，准备 …b5。', 'The Kan: …a6 keeps White off b5 and prepares …b5.')], ['Nc3', ''], ['Qc7', Z('后控制 e5，防白方 e4–e5。', 'The queen covers e5 against e4–e5.')], ['Bd3', ''], ['Nf6', ''], ['O-O', ''], ['Bc5', ''], ['Nb3', ''], ['Be7', ''], ['f4', Z('白方准备 e5 或 f5 进攻王翼。', 'White prepares e5 or f5 against the kingside.')], ['d6', Z('典型局面。黑方的计划：…b5、…Bb7、…Nbd7、…Rc8。Stockfish 认为白方最好的是 a4，正是为了阻止 …b5。', 'The typical position. Black’s plan: …b5, …Bb7, …Nbd7, …Rc8. Stockfish’s best for White is a4, precisely to stop …b5.')]],
    facts: [
      ['兵形', '黑方：d6、e6 “小中心”，c 线半开放。白方：e4 兵，中心空间大，d 线半开放（对着 d6）。', 'Structure', 'Black: the d6/e6 small center, half-open c-file. White: the e4 pawn, more central space, half-open d-file (aimed at d6).'],
      ['子的最好位置', '后 c7；象 b7（对着 e4）、e7；马 d7、f6（或 c6）；车 c8、d8。', 'Best squares', 'Queen c7; bishops b7 (at e4), e7; knights d7, f6 (or c6); rooks c8, d8.'],
      ['关键突破', '黑方：…d5（打开中心）、…b4（赶走 c3 马，e4 失去保护）。白方：e5、f5、a4（阻止 …b5）。', 'Key breaks', 'Black: …d5 (opening the center), …b4 (kicking the c3 knight so e4 loses a defender). White: e5, f5, a4 (stopping …b5).'],
      ['对方想干什么', '王翼进攻：f4–f5、e5，Qf3 或 Qe1–g3，车到 f 线。', 'What he wants', 'A kingside attack: f4–f5, e5, Qf3 or Qe1–g3, rooks on the f-file.'],
      ['小心', 'e5 推进是白方最危险的手段：…Qc7 和 …Nbd7 一直要看住 e5；…d5 没准备好就走会让中心垮掉。', 'Careful', 'The e5 push is White’s most dangerous idea: …Qc7 and …Nbd7 must keep watching e5; an unprepared …d5 can collapse the center.'],
    ],
    plans: [
      [Z('① 后翼扩张：…b5、…Bb7', '① Queenside expansion: …b5, …Bb7'), ['在后翼抢空间，象到 b7 对着 e4。', '白方的子都去王翼进攻，后翼人少：<b>在对方子少的那一边下棋</b>。b7 象压 e4，白方的中心就要分心去守。', '黑方有自己的计划，不只是挨打；…b4 还能赶走 c3 马。', '白方 a4 会撬 b5：准备好用 …b4 或 …bxa4 回答；推得太快，后翼兵可能变弱。', 'Gain queenside space and put the bishop on b7 against e4.', 'White’s pieces head for the kingside, leaving the queenside thin: <b>play where he has fewer pieces</b>. The b7 bishop pressing e4 forces White to defend his center.', 'Black has his own plan rather than just defending; …b4 can also kick the c3 knight.', 'White’s a4 will hit b5: be ready with …b4 or …bxa4; advancing too fast can weaken the queenside pawns.']],
      [Z('② c 线压：…Nbd7、…Rc8', '② c-file pressure: …Nbd7, …Rc8'), ['车占半开放的 c 线，压 c3、c2。', '…cxd4 换来的半开放 c 线是西西里黑方最重要的“礼物”：<b>车喜欢开放的线</b>。', 'c3 马被压住，…b4 之后更难受；有时 …Rxc3 弃半子打掉白方的结构。', '车去后翼，王翼的防守少了：先看白方的 f5、e5 威胁。', 'Put a rook on the half-open c-file against c3 and c2.', 'The half-open c-file from …cxd4 is the Sicilian’s main gift to Black: <b>rooks love open files</b>.', 'The c3 knight is pinned down, worse after …b4; sometimes …Rxc3 (an exchange sacrifice) wrecks White’s structure.', 'With rooks on the queenside the kingside has fewer defenders: check White’s f5 and e5 threats first.']],
      [Z('③ 等时机突破：…d5 或 …b4', '③ Wait for the break: …d5 or …b4'), ['子都准备好以后，用 …d5 打开中心，或者 …b4 赶走保护 e4 的马。', '“小中心”平时很稳，但只守不打会被挤死。<b>突破要在子准备好以后</b>：攻击 d5 的子比白方守的多（数一数），王也安全了。', '时机对了，黑方的子一下子全部活跃起来，白方的王翼进攻也会停下来。', '太早 …d5 会让 e6、d5 变成目标；先数一数，再走。', 'Once the pieces are ready, open the center with …d5, or kick the knight that guards e4 with …b4.', 'The small center is solid, but pure defence gets squeezed. <b>Break only when ready</b>: more pieces covering d5 than White has attacking it (count), with the king safe.', 'At the right moment all of Black’s pieces spring to life and White’s kingside attack stalls.', 'An early …d5 turns e6 and d5 into targets: count first, then push.']],
    ],
    tip: Z('更多：<a href="#ev-kan">坎氏每一步为什么</a> · <a href="#pzl-ev-kan">坎氏实战谜题</a> · <a href="#st-center">兵中心、破坏中心和侧翼进攻</a> · <a href="#p-count">数一数</a>', 'More: <a href="#ev-kan">The Kan move by move</a> · <a href="#pzl-ev-kan">Kan puzzles</a> · <a href="#st-center">Pawn centers and flank attacks</a> · <a href="#p-count">Counting</a>'),
    checkThree: Z('后翼扩张（…b5、…Bb7）、c 线压（…Nbd7、…Rc8）、等时机突破（…d5 或 …b4）', 'Queenside expansion (…b5, …Bb7), c-file pressure (…Nbd7, …Rc8), wait for the break (…d5 or …b4)'),
    checkOpp: Z('王翼进攻 f4–f5、e5；用 …Qc7、…Nbd7 看住 e5', 'Kingside attack with f4–f5 and e5; watch e5 with …Qc7 and …Nbd7'),
    cards: [[Z('坎氏开局之后的三个关键词？', 'Three keywords after the Kan?'), Z('后翼扩张（…b5、…Bb7）、c 线压（…Nbd7、…Rc8）、等时机突破（…d5 或 …b4）。', 'Queenside expansion (…b5, …Bb7), c-file pressure (…Nbd7, …Rc8), wait for the break (…d5 or …b4).')]],
    why: [Z('后翼扩张：…b5、…Bb7 压 e4', 'Queenside expansion: …b5, …Bb7 at e4'), Z('c 线压：…Rc8', 'c-file pressure: …Rc8'), Z('准备好再 …d5 / …b4；…Qc7 看住 e5', '…d5 / …b4 when ready; …Qc7 watches e5')],
  });

  /* ---------------- 法兰西前进变化（黑） ---------------- */
  card('pc-french', {
    title: Z('计划卡：法兰西前进变化（执黑）', 'Plan card: French Advance (Black)'), node: Z('计划卡·法兰西', 'Plan card: French'),
    one: Z('开局结束时念三个词：<b>数 d4、占 c 线、最后 …f6</b>。白方想赶走 f5 马、在王翼进攻。', 'When the opening ends, say three words: <b>count d4, take the c-file, …f6 last</b>. White wants to chase the f5 knight and attack on the kingside.'),
    three: Z('三个关键词：<br>① <b>数 d4</b>：…Nc6、…Qb6、…Nf5 一起压，攻击者多于保护者就吃<br>② <b>占 c 线</b>：…Rc8，配合 …Nb4、…Bb5<br>③ <b>最后 …f6</b>：子出完、易位以后，打兵链的顶部 e5', 'Three keywords:<br>① <b>Count d4</b>: …Nc6, …Qb6, …Nf5 together; take when attackers outnumber defenders<br>② <b>Take the c-file</b>: …Rc8, with …Nb4 and …Bb5<br>③ <b>…f6 last</b>: once developed and castled, hit the head of the chain, e5'),
    boardTitle: Z('典型局面：…Nf5 压 d4（Stockfish +0.4，白方走）', 'Typical position: …Nf5 against d4 (Stockfish +0.4, White to move)'),
    boardNote: Z('白方 d4–e5 兵链，黑方 d5–e6 兵链。黑方的子全部对着 d4。', 'White’s d4–e5 chain against Black’s d5–e6 chain. All Black’s pieces aim at d4.'),
    moves: [['e4', ''], ['e6', ''], ['d4', ''], ['d5', ''], ['e5', ''], ['c5', Z('马上打兵链的底部 d4。', 'Hit the base, d4, at once.'), ['st-center']], ['c3', ''], ['Nc6', ''], ['Nf3', ''], ['Qb6', ''], ['Be2', ''], ['cxd4', ''], ['cxd4', ''], ['Nge7', ''], ['Na3', ''], ['Nf5', Z('马到 f5：第四个攻击 d4 的子。', 'The knight on f5: the fourth attacker of d4.')], ['Nc2', ''], ['Bd7', ''], ['O-O', ''], ['Rc8', Z('典型局面。黑方的计划：…Be7、…O-O，以后 …f6。', 'The typical position. Black’s plan: …Be7, …O-O, later …f6.'), ['s-files']]],
    facts: [
      ['兵形', '白方：d4–e5 兵链（空间大）。黑方：d5–e6 兵链，c 线打开了。', 'Structure', 'White: the d4–e5 chain (space). Black: the d5–e6 chain, with the c-file open.'],
      ['子的最好位置', '马 f5、c6；后 b6；车 c8；象 d7（以后 b5 换掉白方的好象）、e7；王 g8。', 'Best squares', 'Knights f5, c6; queen b6; rook c8; bishops d7 (later b5 to trade White’s good bishop), e7; king g8.'],
      ['关键突破', '黑方：…f6（打 e5）。白方：g4 赶走 f5 马、f4–f5、Bd3 换掉 f5 马。', 'Key breaks', 'Black: …f6 (against e5). White: g4 to kick the f5 knight, f4–f5, Bd3 to trade it.'],
      ['对方想干什么', '守住 d4（Nc2、Be3），然后赶走或换掉 f5 马，在王翼进攻。', 'What he wants', 'Hold d4 (Nc2, Be3), then chase or trade the f5 knight and attack on the kingside.'],
      ['小心', '6.Bd3 那一类局面里别急着 …Nxd4（Bb5+ 闪击丢后）；…f6 太早，e6 会变弱、王会危险。', 'Careful', 'In 6.Bd3-type positions don’t rush …Nxd4 (Bb5+ wins the queen with a discovery); an early …f6 weakens e6 and exposes the king.'],
    ],
    plans: [
      [Z('① 数 d4', '① Count d4'), ['让攻击 d4 的子比保护它的多。', 'd4 是白方兵链的底部，只能靠子来保护。<b>数一数</b>：攻击者多就吃，一样多就再加一个（…Nf5、…Qb6、…Nc6、…Bb4+ 换掉保护者）。', '白方的子都被绑在 d4，没空进攻；d4 一丢，e5 也就没有支撑了。', '数之前先看陷阱（Bb5+ 闪击）；后在 b6 可能被 Na4、Be3 带先手赶。', 'Have more attackers on d4 than defenders.', 'd4 is the base of the chain and can only be defended by pieces. <b>Count</b>: more attackers, take; equal, add one more (…Nf5, …Qb6, …Nc6, or …Bb4+ to trade a defender).', 'White’s pieces are tied to d4 with no time to attack; once d4 falls, e5 has no support.', 'Check for traps before counting (the Bb5+ discovery); the b6 queen can be hit with tempo by Na4 or Be3.']],
      [Z('② 占 c 线', '② Take the c-file'), ['车到 c8，配合 …Nb4、…Bb5 在后翼找机会。', '…cxd4 之后 c 线打开了，<b>车喜欢开放的线</b>；c 线对着 c2、c3，是白方后翼的软肋。', '多一条进攻的路线；…Bb5 还能换掉白方的白格象（黑方坏象的好办法）。', '车去后翼，王翼少一个守卫：先看白方的王翼进攻。', 'Rook to c8, with …Nb4 and …Bb5 for queenside chances.', 'After …cxd4 the c-file is open: <b>rooks love open files</b>, and it points at c2 and c3, White’s soft spot.', 'An extra line of attack; …Bb5 can also trade White’s light bishop (a good cure for the French bad bishop).', 'A rook on the queenside means one fewer kingside defender: check White’s kingside play first.']],
      [Z('③ 最后 …f6', '③ …f6 last'), ['子出完、易位以后，用 …f6 打兵链的顶部 e5。', '兵链有两个“打”的地方：先底部（d4），后顶部（e5）。e5 一换掉，e6 兵和白格象都活了，f 线给车用。', '黑方的子全部活跃起来，局面打开对黑方有利。', '太早 …f6 会让 e6 变弱、王危险；一定要先易位。', 'With development done and the king castled, hit the head of the chain with …f6.', 'A chain has two targets: base first (d4), head second (e5). Once e5 goes, the e6 pawn and the light bishop come alive and the rook gets the f-file.', 'All Black’s pieces become active, and an open position favours Black.', 'An early …f6 weakens e6 and endangers the king: castle first.']],
    ],
    tip: Z('更多：<a href="#o-french">法兰西前进变化每一步为什么</a> · <a href="#pzl-o-french">法兰西实战谜题</a> · <a href="#st-center">兵链</a> · <a href="#p-count">数一数</a>', 'More: <a href="#o-french">The French Advance move by move</a> · <a href="#pzl-o-french">French puzzles</a> · <a href="#st-center">Pawn chains</a> · <a href="#p-count">Counting</a>'),
    checkThree: Z('数 d4（…Nc6、…Qb6、…Nf5）、占 c 线（…Rc8）、最后 …f6', 'Count d4 (…Nc6, …Qb6, …Nf5), take the c-file (…Rc8), …f6 last'),
    checkOpp: Z('守住 d4、赶走或换掉 f5 马、王翼进攻；先数 d4 并小心 Bb5+', 'Hold d4, chase or trade the f5 knight, attack on the kingside; count d4 first and watch for Bb5+'),
    cards: [[Z('法兰西前进变化之后的三个关键词？', 'Three keywords after the French Advance?'), Z('数 d4（…Nc6、…Qb6、…Nf5）、占 c 线（…Rc8）、最后 …f6。', 'Count d4 (…Nc6, …Qb6, …Nf5), take the c-file (…Rc8), …f6 last.')]],
    why: [Z('数 d4：攻击多于保护就吃', 'Count d4: take when attackers outnumber defenders'), Z('占 c 线：…Rc8、…Bb5', 'Take the c-file: …Rc8, …Bb5'), Z('子出完、易位后 …f6', '…f6 after developing and castling')],
  });
})();
