/* 对方很懂你的开局时怎么办；对方下得很舒服时怎么让他不舒服。
 * 所有变化都用 Stockfish 19 检查过（评估写在注释里，白方视角）。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const E = window.ChessEngine;
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const norm = (x) => x.replace(/[+#!?]/g, '');
  const pos = (line) => {
    let s = E.parseFEN(START);
    for (const san of line.split(/\s+/).filter(Boolean)) {
      const m = E.legalMoves(s).find((x) => norm(E.san(s, x)) === norm(san));
      if (!m) throw new Error('lessons-gen-prepared: illegal ' + san + ' in ' + line);
      s = E.makeMove(s, m);
    }
    return E.toFEN(s);
  };
  const why4 = (rows) => ({
    zh: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table>`,
    en: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[2]}</th><td>${r[3]}</td></tr>`).join('')}</table>`,
  });
  // a = [目标, 原理, 好处, 代价, goal, principle, benefit, cost]
  const idea = (t, a) => [
    { t: 'h', text: t },
    { t: 'p', html: why4([['目标', a[0], 'Goal', a[4]], ['原理（为什么能成立）', a[1], 'Principle (why it works)', a[5]], ['好处', a[2], 'Benefit', a[6]], ['代价 / 风险', a[3], 'Cost / risk', a[7]]]) },
  ];
  const L = window.LESSONS;

  /* ======================= 卡塔兰：懂行的黑方 ======================= */
  const cat = [
    { t: 'h', text: Z('对方很懂卡塔兰时：他会怎么让你不舒服？', 'When Black knows the Catalan well: how he tries to make you uncomfortable') },
    { t: 'p', html: Z('懂行的对手知道卡塔兰靠两件事：<b>g2 象的长斜线</b>，以及<b>出子领先后把 c4 兵拿回来</b>。所以他的办法只有两类：<br>① <b>死守多吃的 c4 兵</b>（…a6、…b5），让你的“弃兵”真的变成少一个兵；<br>② <b>用兵把长斜线堵死</b>（…c6、…b6、…Bb7），让你的象“打在墙上”。<br>应对的思路不是硬走原来的计划，而是问：<b>他为了阻止我，付出了什么？</b>守兵的一方出子慢、后翼兵推远了会有空洞；堵斜线的一方子挤在一起、中心不能动。你的目标不变（中心、长斜线、王安全），只是换一条路去达到。',
      'A well-prepared opponent knows the Catalan rests on two things: <b>the g2 bishop’s long diagonal</b> and <b>regaining the c4 pawn after leading in development</b>. So he has only two kinds of plan:<br>① <b>hold on to the extra c4 pawn</b> (…a6, …b5) so your “gambit” really costs a pawn;<br>② <b>wall off the diagonal with pawns</b> (…c6, …b6, …Bb7) so your bishop bites on granite.<br>Don’t force your usual plan. Ask: <b>what did he pay to stop me?</b> Holding the pawn costs development and leaves holes behind the advanced queenside pawns; walling the diagonal leaves his pieces cramped and his center immobile. Your goals stay the same (center, long diagonal, king safety); you just reach them another way.') },
    {
      t: 'board', title: Z('懂行的黑方①：…a6、…b5 死守 c4 → Ne5、b3 撬开（Stockfish：白方 +0.8）', 'Prepared Black ①: …a6, …b5 holds c4 → Ne5 and b3 pry it open (Stockfish: White +0.8)'),
      fen: pos('d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3'),
      note: Z('黑方知道白方想拿回 c4，所以准备用兵链守住它。', 'Black knows White wants c4 back, so he builds a pawn chain to keep it.'),
      moves: [
        ['a6', Z('黑方准备 …b5 守住 c4 兵。', 'Black prepares …b5 to keep the c4 pawn.')],
        ['O-O', Z('不着急拿兵，先易位。王安全以后，再慢慢撬他的兵。', 'No hurry for the pawn: castle first. With the king safe, pry the pawns loose later.'), ['p-king']],
        ['b5', Z('兵链 b5–c4 守住多的兵。<b>代价</b>：a6、b5、c4 都离开了家，c6 格和 a8 车都在长斜线上，没有兵能保护 c6。', 'The b5–c4 chain holds the extra pawn. <b>The price</b>: a6, b5 and c4 have all left home; c6 and the a8 rook sit on the long diagonal, and no pawn can guard c6.')],
        ['Ne5', Z('马跳到 e5，和 g2 象一起瞄准 c6 和 a8。黑方守兵，白方打<b>他留下的空洞</b>。', 'The knight jumps to e5 and, with the g2 bishop, eyes c6 and a8. Black guards the pawn; White hits <b>the holes he left</b>.'), ['st-weak-squares']],
        ['c6', Z('黑方用 c6 挡住长斜线，同时保护 b5。', 'Black blocks the diagonal with …c6, also guarding b5.')],
        ['b3', Z('<b>撬兵链的底部</b>：c4 一被换掉，b5、c6 就失去支撑，后翼的线全部打开。', '<b>Hit the base of the chain</b>: once c4 goes, b5 and c6 lose their support and the queenside opens.'), ['st-center']],
        ['cxb3', Z('黑方吃了，可是 c6 兵现在只靠 b7 兵和 b8 马保护。', 'Black takes, but c6 is now held only by the b7 pawn and the b8 knight.')],
        ['Nxc6', Z('马吃 c6！如果 …Nxc6，Bxc6+ 将军同时攻击 a8 车（捉双），白方赢半子还多兵。', 'Nxc6! If …Nxc6, Bxc6+ checks and hits the a8 rook (a fork), winning the exchange plus a pawn.'), ['pz-fork']],
        ['Qb6', Z('黑方不敢吃马。', 'Black dares not take the knight.')],
        ['Na5', Z('马退到 a5，下一步 Qxb3 / axb3 拿回兵。白方子力活跃，长斜线畅通。<b>结论：他守住了兵，却丢掉了局面。</b>', 'The knight drops to a5; next Qxb3 or axb3 regains the pawn. White’s pieces are active and the diagonal is open. <b>He kept the pawn for a moment and lost the position.</b>')],
      ],
    },
    {
      t: 'board', title: Z('懂行的黑方②：…c6、…b6、…Bb7 筑墙（封闭卡塔兰）→ e4、e5 抢空间（+0.7）', 'Prepared Black ②: the …c6, …b6, …Bb7 wall (Closed Catalan) → e4 and e5 grab space (+0.7)'),
      fen: pos('d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O'),
      note: Z('黑方不吃 c4，而是用 c6、d5、e6 筑一堵墙，让 g2 象没东西可看。', 'Black doesn’t take on c4; he builds a c6–d5–e6 wall so the g2 bishop has nothing to look at.'),
      moves: [
        ['c6', Z('长斜线被 c6、d5 两个兵堵住。', 'The c6 and d5 pawns block the diagonal.')],
        ['Qc2', Z('后到 c2：支持 e4，同时看着 c 线。', 'Queen to c2: supports e4 and watches the c-file.')],
        ['Nbd7', ''],
        ['Nbd2', Z('马也支持 e4。<b>墙挡住了斜线，那就把墙推倒：用 e4 打开中心。</b>', 'This knight supports e4 too. <b>If a wall blocks the diagonal, knock it down: open the center with e4.</b>'), ['p-contest']],
        ['b6', Z('黑方准备 …Bb7，想把白格象也放出来。', 'Black prepares …Bb7 to free his light bishop.')],
        ['e4', Z('中心突破！现在 d5 兵受到 c4、e4 两个兵的攻击。', 'The central break! d5 is now hit by both c4 and e4.'), ['st-center']],
        ['Bb7', ''],
        ['e5', Z('推过去抢空间：f6 马被赶走，黑方王翼没有马保护，子更挤了。白方在王翼有空间，可以准备进攻。', 'Push on for space: the f6 knight is kicked away, Black’s kingside loses its knight, and his pieces are even more cramped. White has room to build a kingside attack.'), ['pr-attack']],
        ['Ne8', ''],
        ['cxd5', Z('换掉 c4 兵，打开 c 线，用车占住它（Rc1）。白方空间大，计划多（Stockfish +0.7）。', 'Trade on d5 to open the c-file and take it with a rook (Rc1). White has more space and more plans (Stockfish +0.7).'), ['s-files']],
      ],
    },
    {
      t: 'board', title: Z('懂行的黑方③：斯拉夫 1…d5 2.c4 c6 → 接受“平稳的长棋”（约 +0.3）', 'Prepared Black ③: the Slav 1…d5 2.c4 c6 → accept a long, quiet game (about +0.3)'),
      fen: START,
      note: Z('懂行的黑方知道卡塔兰最怕被“堵住”，所以走斯拉夫：c6 先撑住 d5。白方得不到大优，但也不需要——目标是一盘<b>更了解结构的人会赢</b>的长棋。', 'A prepared Black knows the Catalan dislikes being blocked, so he plays the Slav: …c6 props up d5 first. White gets no big edge, and doesn’t need one: the goal is a long game won by <b>whoever understands the structure better</b>.'),
      moves: [
        ['d4', ''], ['d5', ''], ['c4', ''],
        ['c6', Z('斯拉夫：c6 撑住 d5，交换后也有兵吃回。', 'The Slav: …c6 supports d5 so he can always recapture.')],
        ['Nf3', ''], ['Nf6', ''],
        ['g3', Z('照样走侧翼象。', 'Fianchetto anyway.')],
        ['dxc4', Z('黑方吃兵，准备 …b5 守住。', 'Black takes, planning …b5 to hold it.')],
        ['Bg2', Z('先出子，不着急。', 'Develop first; no hurry.'), ['p-develop']],
        ['b5', Z('兵链 b5–c4 守兵。', 'The b5–c4 chain holds the pawn.')],
        ['a4', Z('<b>还是撬兵链的底部（这里是 b5）</b>：a4 攻击 b5，逼黑方决定。<b>Qb3 换后</b>的想法在这里没用：Stockfish 说黑方 …Qb6 换后后完全平等，所以别指望“陷阱”，按结构下。', '<b>Again hit the chain (here b5)</b>: a4 attacks b5 and makes Black decide. The <b>Qb3</b> idea doesn’t work here: Stockfish says …Qb6 trading queens is completely equal, so don’t count on tricks; play the structure.'), ['st-center']],
        ['Bb7', ''],
        ['O-O', Z('易位，接下来 Ne5、b3 或 axb5 打开后翼。局面平稳（+0.3），比的是谁更懂计划。', 'Castle; next Ne5, b3 or axb5 opens the queenside. Quiet (+0.3): the player who understands the plans wins.'), ['p-king']],
      ],
    },
    { t: 'tip', html: Z('一句话记住：<b>他守兵，你打他留下的洞（Ne5、b3、a4）；他筑墙，你推倒墙（e4、e5）；他平稳，你比他更懂计划。</b>', 'One line to remember: <b>if he hoards the pawn, hit the holes he left (Ne5, b3, a4); if he builds a wall, knock it down (e4, e5); if he keeps it quiet, out-plan him.</b>') },
  ];

  /* ======================= 卡罗-康：懂行的白方 ======================= */
  const ck = [
    { t: 'h', text: Z('对方很懂卡罗-康时：他会怎么让你不舒服？', 'When White knows the Caro-Kann well: how he tries to make you uncomfortable') },
    { t: 'p', html: Z('懂行的白方知道卡罗-康的命根子是<b>白格象先出门</b>（…Bf5）和<b>稳固的 d5</b>。所以他的办法是：<br>① <b>用兵追打你的 f5 象</b>（g4、h4、h5），想把它困住或逼它浪费步数；<br>② <b>不让你舒服地下 …c5</b>（快速出子、压住 d4）；<br>③ <b>走你没准备过的冷门</b>（3.f3 幻想变例）。<br>对付的总原则：<b>他在侧翼推兵，你就在中心反击（…c5）</b>。侧翼兵推得越远，他的中心和王就越空。',
      'A prepared White knows the Caro-Kann lives on <b>getting the light bishop out first</b> (…Bf5) and <b>a solid d5</b>. So he will:<br>① <b>chase your f5 bishop with pawns</b> (g4, h4, h5) to trap it or make it waste moves;<br>② <b>stop …c5 from being comfortable</b> (fast development, pressure on d4);<br>③ <b>pick a sideline you haven’t prepared</b> (3.f3, the Fantasy).<br>The rule: <b>when he pushes flank pawns, hit back in the center (…c5)</b>. The further those pawns go, the emptier his center and king become.') },
    {
      t: 'board', title: Z('懂行的白方①：前进变化 g4 追象 → …c5 中心反击（Stockfish：约 0.0）', 'Prepared White ①: the Advance with g4 chasing the bishop → …c5 central counter (Stockfish: about 0.0)'),
      fen: pos('e4 c6 d4 d5 e5 Bf5'),
      note: Z('白方用兵追 f5 象，想抢空间、把象逼进角落。', 'White chases the f5 bishop with pawns, grabbing space and pushing it into a corner.'),
      moves: [
        ['Nc3', ''],
        ['e6', Z('象已经出来了，现在补 e6 是安全的。', 'The bishop is already out, so …e6 is now safe.')],
        ['g4', Z('白方：追象！', 'White: chase the bishop!')],
        ['Bg6', Z('象退到 g6，仍然在好斜线上。', 'The bishop drops to g6, still on a good diagonal.')],
        ['Nge2', Z('白方准备 h4–h5 困住象。', 'White prepares h4–h5 to trap it.')],
        ['c5', Z('<b>中心反击！</b>白方的兵都在王翼，d4 却只有一个兵守。侧翼进攻就要用中心反击来对付。', '<b>Strike the center!</b> White’s pawns are all on the kingside, and d4 has only one defender. Meet a flank attack with a central counter.'), ['st-center', 'p-contest']],
        ['h4', Z('白方继续：威胁 h5 困象。', 'White goes on: h5 would trap the bishop.')],
        ['h5', Z('<b>…h5 先挡住</b>：h 兵不能前进，象就不会被困。', '<b>…h5 stops it first</b>: the h-pawn can’t advance, so the bishop can’t be trapped.')],
        ['Nf4', Z('马攻击 g6 象和 h5 兵。', 'The knight hits the g6 bishop and h5.')],
        ['Bh7', Z('象退到 h7，安全。', 'The bishop goes to h7, safe.')],
        ['Nxh5', Z('白方吃了一个兵……', 'White grabs a pawn…')],
        ['Nc6', Z('……可是黑方出子并加压 d4（c5、Nc6，下一步 …Qb6）。白方的王翼兵推空了，王翼已经不适合易位。Stockfish：完全平衡（−0.1）。<b>他推兵追你的象，你用中心压力让他付出代价。</b>', '…but Black develops and piles on d4 (…c5, …Nc6, next …Qb6). White’s kingside pawns are spent, so castling short is no longer safe. Stockfish: dead level (−0.1). <b>He spent pawn moves chasing your bishop; make him pay in the center.</b>'), ['p-develop']],
      ],
    },
    {
      t: 'board', title: Z('懂行的白方②：4.h4 → 4…h5!（不要走 …h6）', 'Prepared White ②: 4.h4 → 4…h5! (not …h6)'),
      fen: pos('e4 c6 d4 d5 e5 Bf5'),
      note: Z('白方马上用 h 兵追象。这里有一个具体的细节必须记住。', 'White chases the bishop with the h-pawn at once. One concrete detail matters here.'),
      moves: [
        ['h4', Z('威胁 g4、h5 困住 f5 象。', 'Threatens g4 and h5 to trap the f5 bishop.')],
        ['h5', Z('<b>…h5!</b> 把 h 兵挡住，g4 也走不了（g4 会被 hxg4 吃掉）。如果走 …h6，白方 g4 就来了（Stockfish：…h6 +0.5，…h5 只有 +0.2）。<b>代价</b>：g5 格变弱，白方马可能跳到 g5，但象安全了。', '<b>…h5!</b> blocks the h-pawn, and g4 no longer works (…hxg4). After …h6 White plays g4 (Stockfish: …h6 +0.5, …h5 only +0.2). <b>The price</b>: g5 becomes a hole a white knight may use, but the bishop is safe.')],
        ['c4', Z('白方换个方向：攻击 d5。', 'White switches targets: d5.')],
        ['e6', Z('补 e6，象已经在外面了。', '…e6, with the bishop already outside.')],
        ['Nc3', ''],
        ['Ne7', Z('马去 e7（不去 f6，因为 e5 兵控制 f6），准备 …Nf5 或 …dxc4 后 …Nd5。局面平衡（+0.3）。', 'Knight to e7 (not f6, which e5 controls), heading for f5, or d5 after …dxc4. Balanced (+0.3).'), ['p-develop']],
      ],
    },
    {
      t: 'board', title: Z('懂行的白方③：短系统 Nf3、Be2、Be3 → …c5、…Qb6、…Nc6 压 d4（+0.5）', 'Prepared White ③: the Short System Nf3, Be2, Be3 → …c5, …Qb6, …Nc6 on d4 (+0.5)'),
      fen: pos('e4 c6 d4 d5 e5 Bf5'),
      note: Z('现在最流行的前进变化：白方不追象，而是安静出子，用 Be3 保护 d4，让黑方的 …c5 没有效果。', 'Today’s most popular Advance: White doesn’t chase the bishop; he develops quietly and guards d4 with Be3 so …c5 achieves less.'),
      moves: [
        ['Nf3', ''], ['e6', ''], ['Be2', ''],
        ['c5', Z('照样打兵链的底部 d4。', '…c5 anyway: hit the base, d4.'), ['st-center']],
        ['Be3', Z('白方用象保护 d4。', 'White guards d4 with the bishop.')],
        ['Qb6', Z('后同时攻击 d4 和 b2。', 'The queen hits d4 and b2 at once.')],
        ['Nc3', Z('白方出马，故意不保护 b2：他在等你吃。', 'White develops and leaves b2 hanging on purpose: he wants you to take it.')],
        ['Nc6', Z('<b>先出子，不吃 b2！</b>Stockfish：现在 …Qxb2 是 +0.8（白方有 Na4、Rb1 追打后的机会），…Nc6 只有 +0.5。c5、Nc6、Qb6 三个子一起压 d4，这才是卡罗-康的计划。', '<b>Develop; don’t grab b2!</b> Stockfish: …Qxb2 now is +0.8 (White gets Na4 and Rb1 against the queen), …Nc6 only +0.5. …c5, …Nc6 and …Qb6 all pressing d4 is the real Caro-Kann plan.'), ['p-develop', 'p-count']],
      ],
    },
    {
      t: 'board', title: Z('懂行的白方④：幻想变例 3.f3 → 3…e6 稳稳应对（约 0.0）', 'Prepared White ④: the Fantasy 3.f3 → 3…e6, calm and solid (about 0.0)'),
      fen: pos('e4 c6 d4'),
      note: Z('冷门武器：白方用 f3 撑住 e4，想要一个大中心。很多黑方背了 3…dxe4 4.fxe4 e5 的尖锐谱，可是白方准备得更多（7.Bc4 后 +0.7）。最简单是不进他的准备。', 'A surprise weapon: f3 props up e4 for a big center. Many Black players memorise the sharp 3…dxe4 4.fxe4 e5, but White has prepared more (+0.7 after 7.Bc4). The simplest is to stay out of his preparation.'),
      moves: [
        ['d5', ''],
        ['f3', Z('幻想变例。', 'The Fantasy Variation.')],
        ['e6', Z('<b>不吃 e4，走 …e6 稳住 d5</b>。f3 让白方的王翼变弱（e3、g3 白格），而且 g1 马不能去 f3。', '<b>Don’t take on e4; play …e6 to hold d5.</b> f3 weakens White’s kingside (e3, g3) and takes f3 from the g1 knight.')],
        ['Nc3', ''],
        ['Bb4', Z('牵制 c3 马，间接压 e4。', 'Pins the c3 knight and indirectly presses e4.'), ['pz-pin']],
        ['Bf4', ''],
        ['Ne7', Z('马去 e7，准备 …c5 或 …dxe4。局面平衡（0.0）：<b>他的冷门没给他任何东西</b>。', 'Knight to e7, preparing …c5 or …dxe4. Level (0.0): <b>his surprise gained nothing</b>.'), ['p-develop']],
      ],
    },
    { t: 'tip', html: Z('一句话记住：<b>他追你的象，你就 …h5 挡住、…c5 打中心；他安静出子，你三个子压 d4，不贪 b2；他走冷门，你走最稳的那一步（…e6），不进他准备好的变化。</b>', 'One line to remember: <b>if he chases your bishop, block with …h5 and hit the center with …c5; if he develops quietly, aim three pieces at d4 and don’t grab b2; if he springs a sideline, play the most solid move (…e6) and stay out of his preparation.</b>') },
  ];

  if (L['ev-catalan']) {
    L['ev-catalan'].blocks.push(...cat);
    L['ev-catalan'].cards.push(
      [Z('懂卡塔兰的黑方用 …a6、…b5 死守 c4，怎么办？', 'Black holds c4 with …a6, …b5 in the Catalan. What now?'), Z('Ne5 和 g2 象一起打 c6、a8；b3 或 a4 撬兵链，他守住兵却丢掉局面。', 'Ne5 with the g2 bishop hits c6 and a8; b3 or a4 breaks the chain. He keeps the pawn and loses the position.')],
      [Z('黑方用 …c6、…b6、…Bb7 把长斜线堵死，怎么办？', 'Black walls off the diagonal with …c6, …b6, …Bb7. What now?'), Z('Qc2、Nbd2 准备 e4 推倒墙；e5 抢空间，cxd5 打开 c 线。', 'Qc2 and Nbd2 prepare e4 to knock the wall down; e5 grabs space; cxd5 opens the c-file.')],
    );
  }
  if (L['ev-carokann']) {
    L['ev-carokann'].blocks.push(...ck);
    L['ev-carokann'].cards.push(
      [Z('卡罗-康前进变化，白方用 g4、h4 追你的象，怎么办？', 'Caro-Kann Advance: White chases your bishop with g4 and h4. What now?'), Z('象退 g6/h7，…h5 挡住 h 兵，最重要的是马上 …c5 打中心。', 'Retreat to g6/h7, block the h-pawn with …h5, and above all strike the center with …c5 at once.')],
      [Z('4.h4 时走 …h5 还是 …h6？为什么？', 'Against 4.h4, …h5 or …h6? Why?'), Z('…h5！…h6 之后白方 g4 就能追象；…h5 让 g4 走不了。代价是 g5 格变弱。', '…h5! After …h6, g4 chases the bishop; …h5 stops g4. The price is a weak g5.')],
      [Z('短系统里白方故意不保护 b2，要不要吃？', 'Short System: White leaves b2 hanging. Take it?'), Z('先别吃：…Nc6 出子压 d4。马上 …Qxb2 会被 Na4、Rb1 追后。', 'Not yet: …Nc6 develops and presses d4. An immediate …Qxb2 lets Na4 and Rb1 hunt the queen.')],
    );
  }

  /* ======================= 通用课：对方很懂 / 对方很舒服 ======================= */
  L['o-prepared'] = {
    title: Z('对方很懂你的开局、下得很舒服时：怎么让他不舒服', 'When the opponent knows your opening and feels comfortable: how to make him uncomfortable'),
    node: Z('让对方不舒服', 'Make him uncomfortable'),
    oneLine: Z('开局不是背谱，而是目标。他知道你的走法，也只能挡住你一个目标，而且挡的时候一定付出了代价。下得“舒服”的一方，是计划在顺利进行的一方；你的工作就是给他出难题。', 'An opening is goals, not memorised moves. He can know your moves and still only block one goal at a time, and blocking always costs him something. The comfortable side is the one whose plan is running smoothly; your job is to give him problems.'),
    blocks: [
      { t: 'key', html: Z('对方阻止你的计划时，问四个问题：<br>① <b>他想阻止我哪个目标？</b>（中心？出子？王安全？某条线、某个象？）<br>② <b>他为此付出了什么？</b>（出子慢、王没易位、兵推远了留下空洞、子挤在一起）<br>③ <b>我的目标能换一条路达到吗？</b>（Plan B：同样的目标，不同的走法）<br>④ <b>有没有直接惩罚他的战术？</b>（将军、吃子、威胁）',
        'When the opponent blocks your plan, ask four questions:<br>① <b>Which of my goals is he stopping?</b> (center, development, king safety, a file, a bishop?)<br>② <b>What did it cost him?</b> (slow development, king not castled, holes behind advanced pawns, cramped pieces)<br>③ <b>Can I reach my goal another way?</b> (plan B: same goal, different moves)<br>④ <b>Is there a tactic that punishes him right now?</b> (checks, captures, threats)') },
      { t: 'p', html: Z('“对方下得很舒服”是什么意思？就是<b>他的每一步都是他想走的</b>：你没有威胁他，没有改变局面，他只要照计划走就行。这时候继续“正常出子”是不够的——你要主动给他出问题。下面是 8 个办法，每个都有目标、原理、好处和代价。',
        'What does “he’s comfortable” mean? <b>Every move he makes is one he wanted to make</b>: you aren’t threatening anything or changing the position, so he just follows his plan. More “normal development” won’t fix it. You have to give him problems. Here are 8 ways, each with its goal, principle, benefit and cost.') },
      ...idea(Z('办法 1：用兵突破，改变兵形', 'Way 1: change the pawn structure with a pawn break'), [
        '让他准备好的计划作废。', '<b>兵形决定计划</b>。他的子都放在适合现在兵形的格子上；兵形一变（…c5、e4、f5 这样的突破），那些格子就不好了，他要重新想。', '他必须离开“熟悉的路”，开始花时间计算；你的子往往因为开线而变活跃。', '突破会开线，开的线对双方都有用。<b>先出完子、王易位，再突破</b>；没准备好就突破，常常是自己先吃亏。',
        'Make his prepared plan obsolete.', '<b>The pawn structure decides the plan.</b> His pieces sit on squares that suit today’s structure; change it with a break (…c5, e4, f5) and those squares go wrong, so he has to think again.', 'He leaves familiar territory and has to calculate; your pieces often get active as lines open.', 'A break opens lines for both sides. <b>Finish development and castle first</b>; an unprepared break usually backfires.']),
      ...idea(Z('办法 2：预防，先拿走他想走的那一步', 'Way 2: prophylaxis, take away the move he wants'), [
        '让他的最佳计划落空。', '每一步先问：<b>“如果轮到他走，他最想走什么？”</b>然后先不让他走（比如卡罗-康里用 …h5 挡住 h5、g4）。', '他只能走次一等的计划，而次一等的计划往往不顺手、不熟悉。', '预防的一步不发展自己的子；如果他根本没有好计划，预防就浪费了一步。',
        'Make his best plan fail.', 'Before each move ask: <b>“If it were his move, what would he most like to play?”</b> Then stop it (for example …h5 against h5 and g4 in the Caro-Kann).', 'He must settle for a second-best plan, which is usually clumsier and less familiar.', 'A prophylactic move doesn’t develop your pieces; if he had no good plan anyway, it wastes a tempo.']),
      ...idea(Z('办法 3：抢走他最好的格子，换掉他最好的子', 'Way 3: take his best square, trade his best piece'), [
        '拆掉让他舒服的那个“支点”。', '舒服的局面通常靠一两个特别好的子（一个前哨马、一个长斜线的象）。用兵控制那个格子，或者用差一点的子去换它。', '他剩下的子都比较普通，局面一下子没那么舒服了。', '如果你用自己的好子去换他的坏子，就是帮他。<b>换子要换他最好的，留你最好的。</b>',
        'Remove the support his comfort rests on.', 'A comfortable position usually rests on one or two great pieces (an outpost knight, a long-diagonal bishop). Control that square with a pawn, or trade a lesser piece for it.', 'His remaining pieces are ordinary, and suddenly the position is less comfortable.', 'Trading your good piece for his bad one helps him. <b>Trade his best piece; keep yours.</b>']),
      ...idea(Z('办法 4：制造不平衡', 'Way 4: create imbalances'), [
        '让局面不再“对称、平稳”。', '对称的局面谁都舒服，因为双方都知道该干什么。<b>不平衡</b>（兵形不一样、象换马、异侧易位）逼双方都要动脑，懂计划的人占便宜。', '他准备好的“标准答案”不再适用；你的思考能力有了用武之地。', '不平衡也让你输的机会变多。领先时不需要；落后或者想赢更强的对手时才用。',
        'Stop the position being symmetrical and calm.', 'Symmetry is comfortable for both sides because both know what to do. <b>Imbalances</b> (different pawn structures, bishop for knight, opposite-side castling) force both players to think, and the one who understands plans gains.', 'His prepared “standard answers” stop working, and your thinking starts to count.', 'Imbalance also raises your chances of losing. When you are already better you don’t need it; use it when behind or when you must beat a stronger player.']),
      ...idea(Z('办法 5：在他子少的那一边下棋', 'Way 5: play where he has fewer pieces'), [
        '在局部形成“我多他少”。', '数一数：他的子都在后翼，就去王翼；他的子都在王翼，就去后翼。<b>哪里我的子比他多，哪里就能打开局面。</b>', '他必须把子调过来，调动的路上会花步数、会犯错。', '你的子也要能快速调过去；如果你的子也离得很远，就先调子再进攻。',
        'Get local superiority: more of mine than his.', 'Count pieces: if his are on the queenside, play on the kingside, and vice versa. <b>Wherever I have more pieces, I can open the position.</b>', 'He must bring pieces across, spending moves and making mistakes on the way.', 'Your own pieces must be able to get there fast; if they are far away too, regroup first.']),
      ...idea(Z('办法 6：保持紧张，不随便换', 'Way 6: keep the tension; don’t trade lightly'), [
        '不给他“透气”。', '空间小、子被挤住的一方最想换子：每换一对，他就松一口气。<b>他被挤住时，避免换子</b>；兵的对峙（比如 d4 对 d5）也不要急着先吃。', '他的问题一直存在，迟早要犯错。', '保持紧张需要更多计算；如果他换子能得到好处（比如换掉你唯一的好子），就要算清楚。',
        'Don’t let him breathe.', 'A cramped side wants trades: each one relieves the pressure. <b>When he is cramped, avoid trades</b>, and don’t be the first to resolve pawn tension (such as d4 against d5).', 'His problems stay on the board, and sooner or later he goes wrong.', 'Keeping tension takes more calculation; if a trade helps him (say it removes your only good piece), you must calculate it.']),
      ...idea(Z('办法 7：每一步都提一个问题', 'Way 7: ask a question with every move'), [
        '让他没有“自由的一步”。', '如果你的棋带一个小威胁（攻击一个子、一个兵、一个格子），他就必须先回答，不能继续他的计划。<b>不舒服 = 一直在回答问题。</b>', '他的计划被打断，还要花时间想；1600 分左右，被连续提问的人最容易漏看。', '威胁必须有用。只是为了“将军”而将军、把子走到不好的格子上，等于浪费步数。',
        'Give him no free moves.', 'If your move carries a small threat (attacking a piece, a pawn, a square), he must answer it before continuing his plan. <b>Uncomfortable = always answering questions.</b>', 'His plan gets interrupted and he burns time; at around 1600, a player under constant questions is the one who blunders.', 'The threat must be useful. Checks for their own sake, or putting pieces on bad squares, waste moves.']),
      ...idea(Z('办法 8：走他没准备过的路，用好时间', 'Way 8: leave his preparation, and use the clock'), [
        '把比赛从“比记忆”变成“比理解”。', '他很懂你的主线，就走一个<b>同样合理但不一样的走法</b>（卡塔兰换一个出子顺序、卡罗-康换一个变化）。熟悉的局面你快走，他出谱时你想慢一点没关系。', '他的准备派不上用场，开始花时间；你在钟上领先，后面关键时刻有时间想。', '换走法前你自己要懂它的目标；只换着法不懂计划，比走主线更糟。',
        'Turn the game from a memory contest into an understanding contest.', 'If he knows your main line well, choose a <b>different but equally sound move</b> (another Catalan move order, another Caro-Kann line). Play familiar positions quickly; take your time once he’s out of his book.', 'His preparation is wasted and he starts using time; you lead on the clock and can think at the critical moments.', 'You must know the new line’s goals first; changing moves without understanding the plan is worse than the main line.']),
      { t: 'h', text: Z('反过来：当你自己下得不舒服时', 'The other way round: when you are the uncomfortable one') },
      { t: 'p', html: Z('不要慌，也不要为了“舒服”去送兵、乱推兵。按顺序做：<br>① <b>先把子出完、王易位</b>：不舒服常常只是因为子还没出来。<br>② <b>找一个兵突破</b>：卡罗-康的 …c5、…f6，卡塔兰的 e4。<br>③ <b>换掉他最活跃的子</b>：被挤住时，换子是透气的好办法。<br>④ <b>耐心</b>：不舒服不等于输棋。很多不舒服的局面，Stockfish 只差 0.5；真正输掉，往往是因为着急乱走。',
        'Don’t panic, and don’t throw pawns forward just to feel better. In order:<br>① <b>Finish development and castle</b>: discomfort is often just undeveloped pieces.<br>② <b>Find a pawn break</b>: …c5 or …f6 in the Caro-Kann, e4 in the Catalan.<br>③ <b>Trade his most active piece</b>: when cramped, trades let you breathe.<br>④ <b>Be patient</b>: uncomfortable is not lost. Many uncomfortable positions are only half a pawn worse for Stockfish; games are usually lost by rushing.') },
      { t: 'tip', html: Z('看具体例子：卡塔兰和卡罗-康两课的最后都有“对方很懂这个开局时”一节，每一步都用 Stockfish 检查过。', 'Concrete examples: the Catalan and Caro-Kann lessons each end with a “when he knows this opening well” section, every move checked by Stockfish.') },
    ],
    fey: {
      ask: [Z('对方挡住你的计划时，你要问哪四个问题？', 'When he blocks your plan, which four questions do you ask?'), Z('“对方下得很舒服”是什么意思？举一个让他不舒服的办法，并说出它的代价。', 'What does “he’s comfortable” mean? Name one way to make him uncomfortable and its cost.'), Z('为什么被挤住的一方喜欢换子？', 'Why does the cramped side like trades?')],
      check: [Z('目标、代价、Plan B、战术', 'Goal, cost, plan B, tactics'), Z('他的每一步都是他想走的；比如用兵突破，代价是开线对双方都有用', 'Every move is one he wanted; e.g. a pawn break, whose cost is that open lines help both sides'), Z('每换一对子，空间小的问题就小一点', 'Each trade eases the lack of space')],
      listener: [Z('给爸爸讲：卡罗-康里白方用 g4、h4 追你的象，你为什么不只是逃，而是要 …c5 打中心？', 'Explain to Dad: in the Caro-Kann, when White chases your bishop with g4 and h4, why don’t you just run, but hit the center with …c5?')],
    },
    cards: [
      [Z('对方阻止你的计划时，四个问题是什么？', 'The four questions when he blocks your plan?'), Z('他挡我哪个目标？他付出了什么？我能换条路达到吗？有没有战术？', 'Which goal is he stopping? What did it cost him? Can I get there another way? Is there a tactic?')],
      [Z('让对方不舒服的 8 个办法？', '8 ways to make him uncomfortable?'), Z('兵突破、预防、抢格子换好子、制造不平衡、在他子少的一边下、保持紧张、每步提问题、走他没准备的路', 'Pawn break, prophylaxis, take his square / trade his best piece, imbalance, play where he is weaker, keep tension, ask questions, leave his preparation')],
      [Z('自己下得不舒服时按什么顺序做？', 'When you’re the uncomfortable one, in what order?'), Z('出完子易位 → 找兵突破 → 换掉他最活跃的子 → 耐心', 'Develop and castle → find a break → trade his most active piece → be patient')],
    ],
  };

  const W = (window.MAP_WHY = window.MAP_WHY || {});
  W['o-prepared'] = [Z('他挡一个目标，就一定付出代价', 'Blocking one goal always costs him something'), Z('兵突破让他的计划作废', 'A pawn break makes his plan obsolete'), Z('预防：先拿走他想走的那步', 'Prophylaxis: take away the move he wants'), Z('被挤住的一方想换子：别给他透气', 'The cramped side wants trades: don’t let him breathe'), Z('每一步都提一个问题', 'Ask a question with every move')];
  if (W['ev-catalan']) W['ev-catalan'].push(Z('他守 c4：Ne5、b3 打他的洞；他筑墙：e4、e5 推倒', 'He holds c4: Ne5, b3 hit the holes; he builds a wall: e4, e5 knock it down'));
  if (W['ev-carokann']) W['ev-carokann'].push(Z('他追象：…h5 挡住，…c5 打中心', 'He chases the bishop: …h5 blocks, …c5 hits the center'));
})();
