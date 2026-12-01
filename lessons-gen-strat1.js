/* 《通向大师之路 5·战略教程》第 2–7 章：异色格象、阻断、象与马、双象、大斜线。
 * 内容按通用的战略理论用自己的话写成；所有局面和着法都用 Stockfish 检查过。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const L = window.LESSONS;
  const why4 = (rows) => ({
    zh: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table>`,
    en: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[2]}</th><td>${r[3]}</td></tr>`).join('')}</table>`,
  });
  const GOAL = ['目标', 'Goal'], PRIN = ['原理（为什么能成立）', 'Principle (why it works)'], GOOD = ['好处', 'Benefit'], COST = ['代价 / 风险', 'Cost / risk'];
  const idea = (t, a) => [
    { t: 'h', text: t },
    { t: 'p', html: why4([[GOAL[0], a[0], GOAL[1], a[4]], [PRIN[0], a[1], PRIN[1], a[5]], [GOOD[0], a[2], GOOD[1], a[6]], [COST[0], a[3], COST[1], a[7]]]) },
  ];
  window.MAP_WHY = window.MAP_WHY || {};

  /* =============================== 异色格象 =============================== */
  L['st-opp-bishops'] = {
    title: Z(`异色格象的战斗`, `Opposite-colored bishops`),
    node: Z(`异色格象`, `Opposite bishops`),
    oneLine: Z(`一方的象走白格，另一方的象走黑格，两只象永远碰不到对方。中局里这对<b>进攻方</b>有利（他的象攻击的格子，对方的象守不住）；残局里却常常是<b>和棋</b>（防守方把兵挡在自己象的颜色上，进攻方的象也拿它没办法）。`, `One bishop lives on light squares, the other on dark squares, so they can never meet. In the middlegame this favors the <b>attacker</b> (the defender's bishop cannot guard the squares the attacker's bishop hits); in the endgame it is often a <b>draw</b> (the defender blocks the pawns on his bishop's color, and the attacker's bishop can't touch them).`),
    blocks: [
      { t: 'plain', html: Z(`想象两个保安，一个只能在白色地砖上走，一个只能在黑色地砖上走。小偷如果从黑色地砖进来，白地砖保安怎么跑都拦不住他——这就是中局：进攻方好像多了一个子。可是到了残局，防守方把门（兵）放在自己能看住的颜色上，进攻方的保安也打不开这扇门——所以常常和棋。`, `Picture two guards: one can only walk on white tiles, the other only on black tiles. If a thief comes in over the black tiles, the white-tile guard can never stop him: that's the middlegame, where the attacker is as good as a piece up. But in the endgame the defender puts his doors (pawns) on the color his own guard can watch, and the other guard can never open them, which is why so many of these endings are drawn.`) },
      ...idea(Z(`核心想法 1：中局——异色格象帮助进攻方`, `Core idea 1: middlegame — opposite bishops help the attacker`), [
        `用自己的象去攻击对方王周围<b>和它同颜色</b>的格子。`,
        `对方的象走另一种颜色，它<b>永远保护不了</b>这些格子；进攻时我的象等于“多出来的一个子”。`,
        `攻击更容易成功；对方常常只能用兵去挡，从而产生新的弱点。`,
        `如果进攻失败、子力大量交换进入残局，异色格象又会帮防守方守和。所以进攻方<b>要保留后和车</b>。`,
        `Aim your bishop at the squares around the enemy king that are <b>its own color</b>.`,
        `The enemy bishop lives on the other color, so it can <b>never defend</b> those squares; in an attack your bishop works like an extra piece.`,
        `Attacks succeed more easily; the defender often has to block with pawns, creating new weaknesses.`,
        `If the attack fizzles and pieces get traded into an ending, opposite bishops help the defender draw. So the attacker should <b>keep the queens and rooks on</b>.`]),
      {
        t: 'board', title: Z(`中局：黑格大斜线上的进攻`, `Middlegame: attack on the long dark diagonal`),
        fen: 'r2q1rk1/pp3p1p/4b1p1/3p4/8/2B5/PPPQ1PPP/R4RK1 w - - 0 1',
        note: Z(`子力完全相等，但白象（黑格）和黑象（白格）颜色不同。黑王周围的 f6、g7、h6 都是<b>黑格</b>，黑方的 e6 象一个都保护不了。引擎：白方明显占优（约 +1.7）。`, `Material is completely equal, but White's bishop is dark-squared and Black's is light-squared. The squares around Black's king, f6, g7 and h6, are all <b>dark</b>, and the e6 bishop can't defend any of them. Engine: White is clearly better (about +1.7).`),
        moves: [
          ['Qd4', Z(`后和 c3 象排成一条线（“炮台”），直接威胁 Qg7# 杀棋。黑方的白格象帮不上忙。`, `Queen and c3 bishop line up on one diagonal (a "battery"), threatening Qg7# at once. Black's light-squared bishop can't help.`), ['st-opp-bishops', 'pr-attack']],
          ['f6', Z(`黑方唯一好的防守：用兵挡住斜线。（1…Qf6? 想换后反而被 2.Qxf6 之后几步杀。）代价：e6 象和 e 线变弱，王前也松了。`, `Black's only good defense: block the diagonal with a pawn. (1…Qf6? hoping to trade queens actually loses to 2.Qxf6 and mate soon.) The price: the e6 bishop and the e-file get weak, and the king's cover loosens.`)],
          ['Rae1', Z(`车占 e 线，攻击 e6 象。进攻方把<b>重子都带进来</b>，而不是急着换子。`, `The rook takes the e-file and hits the e6 bishop. The attacker <b>brings in the heavy pieces</b> instead of rushing to trade.`), ['s-files']],
          ['Bf7', Z(`黑象退到 f7 去保护王。注意：它依然只能保护白格。`, `The bishop retreats to f7 to shelter the king. Note: it still only guards light squares.`)],
          ['Qf4', Z(`后转到 f4，盯住 f6、h6 这些黑格，同时准备 Re7 侵入。白方继续施压（引擎约 +1.8）。黑方的象在自己王旁边，却帮不了黑格的忙。`, `The queen swings to f4, eyeing the dark squares f6 and h6 and preparing Re7. White keeps the pressure (engine about +1.8). Black's bishop stands next to its king but can't help on the dark squares.`), ['p-pressure']],
        ],
        marks: { r: ['f6', 'g7', 'h6'] }, arrows: ['c3g7'],
      },
      { t: 'quiz', title: Z(`小测验：挡住杀棋`, `Quiz: stop the mate`), fen: 'r2q1rk1/pp3p1p/4b1p1/3p4/3Q4/2B5/PPP2PPP/R4RK1 b - - 1 1', prompt: Z(`白方刚走 Qd4，威胁 Qg7# 。轮到黑方：走一步挡住杀棋，而且不丢子。`, `White just played Qd4, threatening Qg7#. Black to move: stop the mate without losing material.`), answers: ['f6'], ok: Z(`对！只有用兵挡。…Qf6 看起来也挡住了，但 Qxf6 之后黑方会被杀。白格象完全帮不上忙——这就是异色格象在中局的问题。`, `Right! Only the pawn block works. …Qf6 looks like it blocks too, but after Qxf6 Black gets mated. The light-squared bishop can't help at all: that's the middlegame problem with opposite bishops.`), hint: Z(`哪个子能站到 d4 和 g7 之间？象不行，它走白格。`, `Which unit can step between d4 and g7? Not the bishop: it lives on light squares.`) },
      ...idea(Z(`核心想法 2：残局——异色格象常常和棋`, `Core idea 2: endgame — opposite bishops are drawish`), [
        `防守方把王和象放在对方通路兵的前面，把兵<b>挡在自己象的颜色</b>上。`,
        `进攻方的象走另一种颜色，<b>赶不走</b>挡在前面的象，也<b>吃不到</b>那些格子上的东西。兵过不去，就赢不了。`,
        `少一个兵、甚至少两个兵，常常也能守和。`,
        `如果进攻方有两个<b>离得很远</b>的通路兵（比如 a 兵和 g 兵），防守方的王和象可能顾不过来，这时也会输。`,
        `The defender puts king and bishop in front of the passed pawns, blocking them <b>on his own bishop's color</b>.`,
        `The attacker's bishop lives on the other color, so it can't <b>chase away</b> the blockading bishop or <b>attack</b> anything on those squares. The pawns can't advance, so there is no win.`,
        `Even a pawn down, often even two pawns down, the defender can hold.`,
        `If the attacker has two passed pawns <b>far apart</b> (say an a-pawn and a g-pawn), the defending king and bishop may not cover both, and the ending can be lost.`]),
      {
        t: 'board', title: Z(`残局：多两个兵也赢不了`, `Endgame: two pawns up and still no win`),
        fen: '8/5k2/8/2b5/2P1P3/2KB4/8/8 w - - 0 1',
        note: Z(`白方多两个兵！但白象走白格、黑象走黑格。引擎：0.00，和棋。（如果把黑象换成白格象，比如放在 a6，引擎给白方约 +7.5，基本赢定。颜色决定了一切。）`, `White is two pawns up! But White's bishop is light-squared and Black's is dark-squared. Engine: 0.00, a draw. (Put Black's bishop on a light square instead, e.g. a6, and the engine gives White about +7.5, basically winning. The color decides everything.)`),
        moves: [
          ['Kb3', Z(`白王想绕到 b5、c6，帮 c 兵前进。`, `White's king heads for b5 and c6 to help the c-pawn.`), ['e-active-king']],
          ['Ke6', Z(`黑王走向中心，目标是 d4、e5 这些<b>黑格</b>——它和象要站在同一种颜色上互相配合。`, `Black's king heads for the center, aiming at the <b>dark squares</b> d4 and e5, so king and bishop can work together on one color.`)],
          ['Ka4', ''],
          ['Ke5', Z(`黑王在 e5 正好挡住 e 兵（e5 是黑格，白象赶不走它）。`, `The king on e5 blocks the e-pawn (e5 is dark, so White's bishop can't kick it away).`), ['st-blockade']],
          ['Kb5', ''],
          ['Kd4', Z(`黑王冲进 d4，攻击 c4 和 e4，同时保护 c5 象。黑方的子全在黑格上，白象只能干瞪眼。白方的两个兵都走不动：c5 被象占着，e5 被王控制。和棋。`, `The king jumps into d4, hitting c4 and e4 while guarding the c5 bishop. All Black's pieces stand on dark squares where White's bishop can't touch them. Neither pawn can move: c5 is occupied by the bishop and e5 is covered by the king. A draw.`), ['st-blockade']],
        ],
        marks: { b: ['c5', 'd4', 'e5'] },
      },
      { t: 'choice', fen: '8/5k2/b7/8/2P1P3/2KB4/8/8 w - - 0 1', q: Z(`同样多两个兵，但这次黑象在 a6（白格，和白象同色）。结果会怎样？`, `Same two extra pawns, but now Black's bishop is on a6 (light squares, the same color as White's). What happens?`), options: [Z(`还是和棋，因为有象`, `Still a draw, because Black has a bishop`), Z(`白方基本赢定：白象可以和黑象争夺同样的格子，把它赶走或者换掉`, `White is basically winning: White's bishop can fight for the same squares, kicking or trading Black's bishop`)], answer: 1, explain: Z(`同色象可以互相挡、互相换。白象一来，黑象就站不住了，兵可以前进。引擎约 +7.5。异色格象的“魔法”只在颜色不同的时候才有。`, `Same-colored bishops can block and trade each other. Once White's bishop arrives, Black's bishop can't hold its post and the pawns advance. Engine about +7.5. The "magic" only works when the colors differ.`) },
      { t: 'h', text: Z(`在自己象的颜色上作战`, `Play on your bishop's color`) },
      { t: 'p', html: Z(`一个简单的规则：<b>进攻时，在自己象的颜色上进攻；防守时，在自己象的颜色上设防。</b>上面两个例子都是这条规则：白方用黑格象打黑格（f6、g7、h6）；黑方用黑格象和王守住黑格（c5、d4、e5）。`, `One simple rule: <b>attack on your bishop's color, and defend on your bishop's color.</b> Both examples above follow it: White's dark-squared bishop attacks dark squares (f6, g7, h6); Black's dark-squared bishop and king hold dark squares (c5, d4, e5).`) },
      { t: 'key', html: Z(`✅ 记住：<b>中局：异色格象 = 进攻方多一个子</b>，所以想进攻就留着后和车。<b>残局：异色格象 = 和棋味很浓</b>，所以落后一两个兵时，想办法换成异色格象残局；领先时要避免。`, `✅ Remember: <b>middlegame: opposite bishops = the attacker has an extra piece</b>, so keep queens and rooks if you're attacking. <b>Endgame: opposite bishops = very drawish</b>, so when you're a pawn or two down, steer toward an opposite-bishop ending; when you're ahead, avoid it.`) },
      { t: 'tip', html: Z(`🎯 实战提醒：在卡罗-康里，如果你少了一个兵，看看能不能把子换成异色格象残局——这是最常见的“救命办法”之一。反过来，执白下卡塔兰时如果多了兵，<b>不要</b>随便换掉子力让局面变成异色格象残局。换子之前先问：“换完以后，剩下的象是不是异色的？”`, `🎯 Practical tip: in the Caro-Kann, if you're a pawn down, look for trades that reach an opposite-bishop ending; it's one of the most common rescues. The other way round, if you're a pawn up with the Catalan, <b>don't</b> trade into an opposite-bishop ending. Before trading, ask: "After this, will the remaining bishops be on opposite colors?"`) },
    ],
    fey: {
      ask: [Z(`为什么异色格象在中局帮助进攻方？`, `Why do opposite bishops help the attacker in the middlegame?`), Z(`为什么白方多两个兵还是和棋？`, `Why is White two pawns up and still drawing?`), Z(`“在自己象的颜色上作战”是什么意思？`, `What does "play on your bishop's color" mean?`)],
      check: [Z(`对方的象保护不了我的象攻击的格子`, `The enemy bishop can't defend the squares my bishop attacks`), Z(`防守方把兵挡在自己象的颜色上，进攻方的象碰不到`, `The defender blocks on his own bishop's color, where the attacking bishop can't reach`), Z(`进攻和防守都用自己象控制的那种颜色`, `Attack and defend on the color your bishop controls`)],
      listener: [Z(`用两种颜色的地砖和两个保安，给爸爸讲为什么中局和残局的结论正好相反。`, `Use the two-color tiles and two guards to explain to Dad why the middlegame and endgame verdicts are opposite.`)],
    },
    cards: [
      [Z(`异色格象在中局对谁有利？为什么？`, `Who do opposite bishops favor in the middlegame, and why?`), Z(`进攻方。他的象攻击的格子，对方的象永远保护不了，好像多一个子。`, `The attacker. The squares his bishop attacks can never be defended by the other bishop, like having an extra piece.`)],
      [Z(`异色格象残局为什么常常和棋？`, `Why are opposite-bishop endings often drawn?`), Z(`防守方把兵挡在自己象的颜色上，进攻方的象赶不走、吃不到，兵就过不去。`, `The defender blocks the pawns on his bishop's color; the attacking bishop can't chase or attack there, so the pawns can't pass.`)],
      [Z(`少一个兵时，异色格象有什么用？`, `How do opposite bishops help when you're a pawn down?`), Z(`换成异色格象残局，常常能守和。`, `Trade into an opposite-bishop ending: you can often hold the draw.`)],
    ],
  };
  window.MAP_WHY['st-opp-bishops'] = [Z(`中局：进攻方像多一个子`, `Middlegame: attacker has an extra piece`), Z(`残局：兵被挡住，常常和棋`, `Endgame: pawns blocked, often drawn`), Z(`在自己象的颜色上作战`, `Play on your bishop's color`)];

  /* =============================== 阻断 =============================== */
  L['st-blockade'] = {
    title: Z(`阻断：挡住对方的兵`, `The blockade: stopping a pawn in its tracks`),
    node: Z(`阻断`, `Blockade`),
    oneLine: Z(`对方的通路兵或孤兵想往前冲。最好的办法是在它<b>正前方</b>放一个子，让它动不了。挡兵最好的子是<b>马</b>。步骤是：先限制（不让它往前走），再阻断（放一个子在它前面），最后消灭（围攻这个动不了的兵）。`, `An enemy passed pawn or isolated pawn wants to advance. The best answer is to park a piece <b>directly in front</b> of it so it can't move. The best blockader is a <b>knight</b>. The order is: restrain it (keep it from moving), blockade it (put a piece in front), then destroy it (pile up on the frozen pawn).`),
    blocks: [
      { t: 'plain', html: Z(`兵就像一辆只能往前开的车。只要在车头前面停一辆车，它就再也开不动了，你可以绕过去慢慢收拾它。马是最好的“挡路车”：它停在兵前面不会被兵吃掉，而且站在那里还能跳着攻击别的地方。`, `A pawn is like a car that can only drive forward. Park another car right in front of it and it's stuck for good, and you can walk around and deal with it later. The knight is the best "parked car": the pawn can't capture it, and from there it can still hop out to attack other things.`) },
      ...idea(Z(`核心想法 1：在兵的正前方放一个子`, `Core idea 1: put a piece directly in front of the pawn`), [
        `让对方的通路兵或孤兵<b>停在原地</b>。`,
        `兵只能直着往前走，前面的格子被占了，它就走不了。被挡住的兵不但没有威胁，还<b>挡住了对方自己的子</b>（比如车在它后面就没用了）。`,
        `对方最大的“武器”变成了废物，甚至变成弱点；你的阻断子站在一个安全的好格子上。`,
        `阻断子被“绑”在那一格。如果对方能赶走它（比如用兵攻击它），阻断就失败了。所以要先确认那一格<b>对方的兵攻击不到</b>。`,
        `Freeze the enemy passed pawn or isolated pawn <b>where it stands</b>.`,
        `A pawn only moves straight ahead; if the square in front is occupied, it can't move. A blockaded pawn is not only harmless, it also <b>gets in the way of its own pieces</b> (a rook behind it becomes useless).`,
        `The opponent's biggest weapon becomes dead weight, even a weakness; your blockader sits on a safe, strong square.`,
        `The blockader is tied to that square. If the opponent can kick it (e.g. attack it with a pawn), the blockade breaks. So first check that the square <b>can't be attacked by enemy pawns</b>.`]),
      ...idea(Z(`核心想法 2：最好的阻断子是马`, `Core idea 2: the best blockader is a knight`), [
        `用马（而不是后或车）去挡兵。`,
        `马跳着走，站在兵前面<b>不会失去活动力</b>：它照样能攻击周围 8 个格子。后、车价值太高，被小兵和小子骚扰时只能逃；象站在兵前面会挡住自己一半的斜线。`,
        `马在兵前面的格子常常是一个完美的<b>前哨据点</b>（对方兵赶不走它）。`,
        `如果对方有同颜色的象，可能用象换掉你的马；所以要准备第二个子接替阻断。`,
        `Blockade with a knight (rather than a queen or rook).`,
        `The knight hops, so standing in front of a pawn <b>costs it no activity</b>: it still covers its 8 squares. Queens and rooks are too valuable and get chased by small pieces; a bishop in front of a pawn blocks half of its own diagonal.`,
        `The square in front of an isolated pawn is often a perfect <b>outpost</b> (no enemy pawn can chase the knight away).`,
        `If the opponent has a bishop of the right color, he may trade off your knight; have a second piece ready to take over the blockade.`]),
      {
        t: 'board', title: Z(`卡罗-康潘诺夫变例：黑马挡住白方的孤兵`, `Caro-Kann Panov: Black's knight blockades White's isolated pawn`), fen: START,
        note: Z(`这是 执黑会遇到的局面。白方得到一个孤兵（d4），黑方要做的就是：挡住它，然后慢慢围攻它。`, `You meet this as Black. White gets an isolated pawn on d4; Black's job: blockade it, then slowly besiege it.`),
        moves: [
          ['e4', ''], ['c6', Z(`卡罗-康：准备 …d5。`, `Caro-Kann: preparing …d5.`), ['ev-carokann']], ['d4', ''], ['d5', ''],
          ['exd5', Z(`交换变例。`, `The Exchange.`)], ['cxd5', ''],
          ['c4', Z(`潘诺夫攻击：白方攻击 d5，愿意接受一个孤兵，换来空间和活跃的子力。`, `The Panov Attack: White hits d5 and accepts an isolated pawn in return for space and active pieces.`)],
          ['Nf6', ''], ['Nc3', ''], ['e6', Z(`黑方支持 d5，打开 f8 象。`, `Black supports d5 and opens the f8 bishop.`)], ['Nf3', ''], ['Be7', ''],
          ['cxd5', Z(`白方换兵。现在 d4 兵左右都没有 c、e 兵——它是<b>孤兵</b>。`, `White trades. Now d4 has no c- or e-pawn beside it: it's an <b>isolated pawn</b>.`), ['s-pawns']],
          ['Nxd5', Z(`用马吃回！马站在孤兵<b>正前方</b>的 d5：白方的兵赶不走它（c、e 兵都没了），d4 兵也走不了。这就是阻断。（…exd5 也可以，但那样结构就对称了，黑方没有这个漂亮的阻断格。）`, `Recapture with the knight! It sits <b>directly in front</b> of the isolated pawn on d5: no white pawn can kick it (there are no c- or e-pawns), and d4 can't move. That's a blockade. (…exd5 is also playable, but the structure becomes symmetrical and Black loses this lovely blockade square.)`), ['st-blockade']],
          ['Bd3', Z(`白方的计划：用子力进攻王翼，因为孤兵给了白方空间和开放线。`, `White's plan: attack on the kingside using the space and open lines the isolated pawn gives.`)],
          ['Nc6', Z(`黑方第一步“限制 + 消灭”：c6 马攻击 d4。`, `Black's first step toward "restrain and destroy": the c6 knight hits d4.`), ['p-pressure']],
          ['O-O', ''], ['O-O', ''],
          ['Re1', Z(`白方把车放到 e 线，准备进攻。`, `White puts a rook on the e-file, preparing an attack.`)],
          ['Bf6', Z(`象到 f6：第三个攻击 d4 的子（马 c6、象 f6，再加上以后的 …Qd6 或车到 d 线）。d5 马挡着，d4 兵既不能走也越来越难守。局面大致平衡（引擎约 +0.3），黑方有清楚的长期目标。`, `The bishop on f6 adds another attacker on d4 (knight c6, bishop f6, later the queen or a rook on the d-file). With the d5 knight in front, the d4 pawn can't move and gets harder to defend. Roughly balanced (engine about +0.3), and Black has a clear long-term target.`), ['st-blockade', 'p-pressure']],
        ],
        marks: { g: ['d5'], r: ['d4'] },
      },
      { t: 'quiz', title: Z(`小测验：用哪个子吃回？`, `Quiz: recapture with what?`), fen: 'rnbqk2r/pp2bppp/4pn2/3P4/3P4/2N2N2/PP3PPP/R1BQKB1R b KQkq - 0 7', prompt: Z(`白方刚走 cxd5。黑方吃回，并让一个子<b>阻断</b>白方的 d4 孤兵。`, `White just played cxd5. Recapture so that a piece <b>blockades</b> White's isolated d4 pawn.`), answers: ['Nxd5'], ok: Z(`对！马到 d5，站在孤兵正前方，白方没有兵能赶走它。`, `Yes! The knight lands on d5, right in front of the isolated pawn, and no white pawn can kick it.`), hint: Z(`哪个子站到 d5 最舒服，而且不会把结构变成对称的？`, `Which piece is happiest on d5, without making the structure symmetrical?`) },
      ...idea(Z(`核心想法 3：先限制，再阻断，最后消灭`, `Core idea 3: restrain, then blockade, then destroy`), [
        `按顺序处理对方的兵：先不让它往前走，再把它“钉死”，最后吃掉它。`,
        `一个能走的兵很危险（它会把你的子赶走、打开线路）。<b>先控制它前面的格子</b>，它就不能走；<b>再放一个子在它前面</b>，它就永远不能走；动不了的兵就只能被动挨打，你可以把更多的子对准它。`,
        `顺序对了，你不用冒险，对方的兵从“武器”变成“包袱”。`,
        `太早去吃兵（还没挡住它）反而可能让它冲过来；阻断子站好以后，也不要急着挪开它。`,
        `Handle the enemy pawn in order: stop it from moving, nail it down, then win it.`,
        `A pawn that can move is dangerous (it kicks your pieces and opens lines). <b>First control the square in front</b> so it can't move; <b>then park a piece there</b> so it never moves; a frozen pawn can only wait to be attacked, and you can aim more and more pieces at it.`,
        `Done in this order, you take no risks and the enemy pawn turns from a weapon into a burden.`,
        `Grabbing at the pawn too early (before it's blockaded) can let it break free; and once the blockader is in place, don't hurry to move it.`]),
      {
        t: 'board', title: Z(`孤兵的另一面：白方阻断、再施压`, `The other side: White blockades, then piles up`),
        fen: 'r4rk1/pp1qbppp/4bn2/3p4/3N4/2N3P1/PP2PPBP/R2Q1RK1 w - - 0 1',
        note: Z(`现在是黑方有 d5 孤兵（典型的塔拉什防御 + 白方 g3，非常像卡塔兰）。白马已经站在 d4 阻断。白方稍好（引擎约 +0.5）：长期、没风险的优势。`, `Now Black has the isolated d5 pawn (a typical Tarrasch structure with White's g3, very Catalan-like). White's knight already blockades on d4. White is slightly better (engine about +0.5): a long-term, risk-free edge.`),
        moves: [
          ['Qb3', Z(`后同时打 b7 和 d5（隔着 c3 马也加强了对 d5 的压力）。Bg2 也盯着 d5——卡塔兰的象在这里非常好用。`, `The queen hits b7 and adds to the pressure on d5. The g2 bishop also eyes d5: the Catalan bishop is perfect here.`), ['p-pressure', 'st-long-diag']],
          ['Bc5', Z(`黑方想用象攻击 d4 马，赶走阻断子。`, `Black wants to hit the d4 knight with the bishop and remove the blockader.`)],
          ['Rad1', Z(`车加强 d4 马。阻断子有保护，就不怕被换。`, `The rook backs up the d4 knight. A protected blockader doesn't fear being traded.`), ['s-files']],
          ['Qe7', ''],
          ['e3', Z(`把 d4 马牢牢支撑住：现在即使黑方 …Bxd4，白方也能 exd4 吃回，局面依然稳固。这是“限制”——黑方的 d 兵永远别想走到 d4。`, `Now the d4 knight is rock-solid: even after …Bxd4, White recaptures exd4 and stays solid. That's the "restrain" step: Black's d-pawn will never reach d4.`), ['st-blockade']],
          ['Rad8', ''],
          ['Rd2', Z(`准备 Rfd1，双车压 d 线。白方慢慢把子对准 d5——“消灭”阶段开始了。白方的优势不大（约 +0.4），但黑方只能被动防守。`, `Preparing Rfd1 to double on the d-file. White slowly aims everything at d5: the "destroy" stage begins. The edge is small (about +0.4), but Black can only defend passively.`), ['p-pressure']],
        ],
        marks: { g: ['d4'], r: ['d5'] },
      },
      { t: 'key', html: Z(`✅ 记住：对付通路兵、孤兵，三步走：<b>限制 → 阻断 → 消灭</b>。最好的阻断子是<b>马</b>，而且阻断格要选对方兵<b>赶不走</b>的格子。`, `✅ Remember: against a passed or isolated pawn, three steps: <b>restrain → blockade → destroy</b>. The best blockader is a <b>knight</b>, on a square enemy pawns <b>can't attack</b>.`) },
      { t: 'tip', html: Z(`🎯 实战提醒：执黑下卡罗-康遇到潘诺夫攻击（4.c4），白方会得到 d4 孤兵。你的口诀：<b>马到 d5 挡住，再用 …Nc6、…Bf6、…Qd6 / 车到 d 线一起打 d4</b>。孤兵在残局里通常是弱点，所以多换子对你有利。执白下卡塔兰遇到黑方孤兵时则反过来：马到 d4，Bg2 盯住 d5。`, `🎯 Practical tip: as Black in the Caro-Kann against the Panov (4.c4), White gets an isolated d4 pawn. Your recipe: <b>knight to d5 to blockade, then hit d4 with …Nc6, …Bf6, …Qd6 or a rook on the d-file</b>. An isolated pawn is usually a weakness in the endgame, so trading pieces helps you. As White in the Catalan against Black's isolated pawn it's the mirror image: knight to d4, and Bg2 aims at d5.`) },
    ],
    fey: {
      ask: [Z(`为什么要在兵的正前方放子，而不是在旁边？`, `Why put a piece directly in front of the pawn, not beside it?`), Z(`为什么马是最好的阻断子？`, `Why is the knight the best blockader?`), Z(`“先限制，再阻断，最后消灭”——为什么顺序很重要？`, `"Restrain, blockade, destroy": why does the order matter?`)],
      check: [Z(`兵只能直着走，前面被占就动不了`, `A pawn only moves straight ahead; occupy the square and it's stuck`), Z(`马跳着走，挡在前面也不失去活动力，而且兵赶不走它`, `A knight hops, so it loses no activity in front, and the pawn can't chase it`), Z(`能走的兵会赶走你的子；先挡住，才能安全地吃它`, `A mobile pawn kicks your pieces; freeze it first, then win it safely`)],
      listener: [Z(`用“只能往前开的车”给爸爸讲阻断，然后在棋盘上摆出潘诺夫的 7…Nxd5。`, `Explain the blockade to Dad with the "car that only drives forward", then show 7…Nxd5 from the Panov on the board.`)],
    },
    cards: [
      [Z(`阻断是什么？`, `What is a blockade?`), Z(`在对方通路兵或孤兵的正前方放一个子，让它动不了。`, `Parking a piece directly in front of an enemy passed or isolated pawn so it can't move.`)],
      [Z(`为什么马最适合阻断？`, `Why is the knight the best blockader?`), Z(`它挡在前面也照样能跳着攻击；兵赶不走它；后和车太贵，象会挡住自己的斜线。`, `It still attacks from there; the pawn can't chase it; queens and rooks are too valuable, and a bishop blocks its own diagonal.`)],
      [Z(`卡罗-康潘诺夫里，黑方怎样对付 d4 孤兵？`, `Caro-Kann Panov: how does Black handle the d4 isolated pawn?`), Z(`马到 d5 阻断，再用 …Nc6、…Bf6、后和车一起攻击 d4；多换子。`, `Knight to d5 to blockade, then hit d4 with …Nc6, …Bf6, queen and rooks; trade pieces.`)],
    ],
  };
  window.MAP_WHY['st-blockade'] = [Z(`兵前面被占就动不了`, `A pawn can't move past a piece`), Z(`马挡路还能跳着攻击`, `A blockading knight stays active`), Z(`先限制、再阻断、后消灭`, `Restrain, blockade, then destroy`)];

  /* =============================== 象优于马 =============================== */
  L['st-b-over-n'] = {
    title: Z(`象优于马的局面`, `When the bishop beats the knight`),
    node: Z(`象 > 马`, `Bishop > knight`),
    oneLine: Z(`象是“远射手”，马是“短跑选手”。棋盘越<b>开放</b>、兵分布在<b>两翼</b>，象就越强：它一步就能从一边跑到另一边，马却要跳好几步；而且开放的局面里马找不到安稳的<b>前哨据点</b>。`, `The bishop is a long-range shooter; the knight is a short-distance runner. The more <b>open</b> the board and the more the pawns are spread over <b>both wings</b>, the stronger the bishop: it crosses the board in one move while the knight needs several hops, and in open positions the knight finds no safe <b>outpost</b>.`),
    blocks: [
      { t: 'plain', html: Z(`象像一个拿着长枪的人，站在远处就能打到；马像一个只会跳格子的小孩，每次只能跳到旁边。如果战场很大、敌人分在两头，长枪手站在中间两边都能打，小孩却要来回跑，累死也赶不上。`, `The bishop is like someone with a long spear who can hit from far away; the knight is like a kid who can only hop to nearby squares. If the battlefield is big and the enemies are at both ends, the spearman stands in the middle and covers both, while the kid runs back and forth and never catches up.`) },
      ...idea(Z(`核心想法 1：开放局面 + 两翼都有兵 → 象更好`, `Core idea 1: open board + pawns on both wings → the bishop is better`), [
        `让局面保持开放，在两边都制造目标。`,
        `象的威力和斜线长度成正比；开放的局面斜线长。兵在两翼时，象可以<b>同时照顾两边</b>（一边防守，一边进攻），马一次只能管一个地方。`,
        `马要么去守一边、丢了另一边，要么来回跑浪费时间；象的一方常常靠王的活跃和象的远程控制取胜。`,
        `如果兵都在一边、局面封闭，象的长处就没了；所以不要随便把兵推到象的同色格上，把自己的象变“坏”。`,
        `Keep the position open and create targets on both sides.`,
        `A bishop's power grows with the length of its diagonals, and open positions have long diagonals. With pawns on both wings, the bishop can <b>look after both sides at once</b> (defend one, attack the other); the knight can only be in one place.`,
        `The knight either guards one side and loses the other, or wastes time running back and forth; the bishop side often wins with an active king plus long-range control.`,
        `If all pawns are on one side or the position is closed, the bishop's advantage disappears; and don't put your own pawns on your bishop's color, making it "bad".`]),
      {
        t: 'board', title: Z(`残局：象和王一起把马赶走`, `Endgame: king and bishop drive the knight away`),
        fen: '8/1p3ppp/p3k3/3n4/8/P3K1P1/1P2BP1P/8 w - - 0 1',
        note: Z(`兵的数量相等，两翼都有兵，中心完全开放。白方先走。引擎：白方明显占优（约 +2.5～3）。`, `Equal pawns, pawns on both wings, a wide-open center. White to move. Engine: White is clearly better (about +2.5 to +3).`),
        moves: [
          ['Kd4', Z(`王先占中心！不让黑王走到 e5。在开放的残局里，王是重要的进攻子。（如果走 1.Kd3，黑方 …Ke5 抢到中心，白方的优势就只剩一点点。）`, `King to the center first! It stops Black's king from reaching e5. In open endings the king is an attacking piece. (After 1.Kd3, Black plays …Ke5, takes the center, and White's edge almost vanishes.)`), ['e-active-king']],
          ['Nf6', Z(`黑马不想被 Bc4 钉住，只好离开中心。`, `Black's knight doesn't want to be pinned by Bc4, so it leaves the center.`)],
          ['Bc4+', Z(`象从远处将军，同时赶走黑王。象一步就从王翼跑到后翼——马做不到。`, `The bishop checks from afar and pushes the king back. In one move it crossed from one wing to the other; a knight can't do that.`), ['s-bishops']],
          ['Ke7', ''],
          ['f4', Z(`用兵拿走马的 e5、g5 两个格子。马在开放局面里本来就缺好格子，现在更少了。`, `The pawn takes e5 and g5 away from the knight. Knights already lack good squares in open positions; now even fewer.`), ['s-pawns']],
          ['Ne8', Z(`马只能退到后面。`, `The knight has to retreat.`)],
          ['Kc5', Z(`白王冲向后翼，准备 Kb6 吃 b7 兵。黑方的马离得太远。`, `The king marches to the queenside, heading for Kb6 and the b7 pawn. Black's knight is too far away.`), ['e-active-king']],
          ['Nd6', ''],
          ['Bd5', Z(`象站在 d5：同时盯着 b7 和 f7 两个兵。一只象管两边，马只能管一边。白方优势明显（约 +2.9）。`, `The bishop on d5 eyes both b7 and f7 at the same time. One bishop covers both wings; the knight covers one. White is clearly better (about +2.9).`), ['st-b-over-n']],
        ],
        marks: { r: ['e5', 'g5'] },
      },
      { t: 'quiz', title: Z(`小测验：第一步怎么走？`, `Quiz: the first move`), fen: '8/1p3ppp/p3k3/3n4/8/P3K1P1/1P2BP1P/8 w - - 0 1', prompt: Z(`同一个局面。只有一步能保持白方的大优势。找出来。`, `Same position. Only one move keeps White's big advantage. Find it.`), answers: ['Kd4'], ok: Z(`对！王抢占 d4，黑王就到不了 e5。引擎：Kd4 约 +2.5，Kd3 只有约 +0.5。`, `Yes! The king grabs d4 so Black's king can't reach e5. Engine: Kd4 about +2.5, Kd3 only about +0.5.`), hint: Z(`谁先占领中心，谁就赢得这场“王的赛跑”。`, `Whoever takes the center first wins the "king race".`) },
      ...idea(Z(`核心想法 2：马没有前哨据点就很弱`, `Core idea 2: a knight without outposts is weak`), [
        `不给马留下对方兵赶不走的好格子。`,
        `马的威力来自<b>近距离的好位置</b>；如果它跳到哪里都会被兵赶走，它就只能退回去。用兵控制马想去的格子（比如上例中的 f4），马就“无家可归”。`,
        `马越来越被动，最后连保护自己的兵都做不到。`,
        `推兵去控制格子也会留下新的空格；推之前先想清楚这些空格马能不能用。`,
        `Leave the knight no squares that enemy pawns can't attack.`,
        `A knight's strength comes from <b>good squares close to the action</b>; if every square it reaches gets attacked by a pawn, it must retreat. Control its target squares with pawns (like f4 above) and the knight becomes "homeless".`,
        `The knight gets more and more passive, until it can't even protect its own pawns.`,
        `Pushing a pawn to control squares also leaves new holes behind; before pushing, check whether the knight could use them.`]),
      {
        t: 'board', title: Z(`两翼作战：象一边追兵，一边打兵`, `Two wings: the bishop attacks one side while the a-pawn runs`),
        fen: '8/8/3nk1p1/4p2p/P6P/4KBP1/8/8 w - - 0 1',
        note: Z(`白方有一个远离的 a 通路兵，黑方的 e 通路兵被白王挡住。马要同时追 a 兵、守 g6，做不到。引擎：白方胜势（约 +5）。`, `White has a far-away passed a-pawn; Black's passed e-pawn is stopped by White's king. The knight must chase the a-pawn and guard g6 at the same time, which it can't. Engine: White is winning (about +5).`),
        moves: [
          ['Be4', Z(`象攻击 g6 兵。同时它也从远处帮助 a 兵（b7、a8 都在它的斜线上）。`, `The bishop attacks g6, and from afar it also supports the a-pawn (b7 and a8 lie on its diagonal).`), ['s-bishops']],
          ['Nf5+', Z(`马挡住象的斜线并将军——但这样它离 a 兵更远了。`, `The knight blocks the bishop's line with check, but now it's even farther from the a-pawn.`)],
          ['Kf3', ''],
          ['Nd4+', ''],
          ['Kf2', Z(`王躲开将军，同时挡住 e 兵。`, `The king steps out of check while still stopping the e-pawn.`)],
          ['Kf6', ''],
          ['a5', Z(`a 兵开始冲。`, `The a-pawn starts running.`), ['e-passed']],
          ['Nb5', Z(`马好不容易赶回来挡兵……`, `The knight finally rushes back to stop it…`)],
          ['a6', Z(`……可是象控制着 b7、a8，马很难单独挡住 a 兵；而另一边黑方的兵也需要保护。白方胜势（约 +6）。`, `…but the bishop controls b7 and a8, so the knight can hardly stop the a-pawn alone, while Black's kingside pawns also need help. White is winning (about +6).`), ['st-b-over-n']],
        ],
        arrows: ['e4a8'],
      },
      { t: 'key', html: Z(`✅ 记住：<b>开放局面 + 两翼都有兵 + 长斜线 = 象好</b>；马没有前哨据点就会被象和兵赶来赶去。拥有象的一方：打开局面、在两边制造目标、用兵拿走马的好格子。`, `✅ Remember: <b>open position + pawns on both wings + long diagonals = the bishop is better</b>; a knight without outposts gets chased around by bishop and pawns. With the bishop: open the game, create targets on both sides, and take the knight's good squares away with pawns.`) },
      { t: 'tip', html: Z(`🎯 实战提醒：卡塔兰的 g2 象就是一只“开放局面的象”。中心一旦打开（比如 e4 突破或 …dxc4 之后），它的威力会成倍增加。所以在卡塔兰里，<b>不要轻易用 g2 象换黑方的马</b>，除非能得到具体的好处。换子前问：“换完以后，局面是开放还是封闭？剩下的是象还是马？”`, `🎯 Practical tip: the Catalan's g2 bishop is an "open-position bishop". Once the center opens (after e4 or …dxc4) its power multiplies. So in the Catalan, <b>don't casually trade the g2 bishop for a knight</b> unless you gain something concrete. Before trading, ask: "Afterwards, is the position open or closed, and am I left with a bishop or a knight?"`) },
    ],
    fey: {
      ask: [Z(`为什么开放局面对象有利？`, `Why does an open position favor the bishop?`), Z(`为什么“兵在两翼”对马不利？`, `Why are pawns on both wings bad for the knight?`), Z(`什么叫“马没有前哨据点”？`, `What does "a knight without outposts" mean?`)],
      check: [Z(`斜线长，象能从远处控制更多格子`, `Long diagonals let the bishop control more from afar`), Z(`象一步跨过全盘，马要跳好几步，两边顾不过来`, `The bishop crosses the board in one move; the knight needs several hops and can't cover both sides`), Z(`马去哪里都会被兵赶走，只能退回去`, `Wherever it goes a pawn chases it away, so it must retreat`)],
      listener: [Z(`用“长枪手和跳格子小孩”给爸爸讲象和马，然后在残局例子里摆出 1.Kd4 和 2.Bc4+。`, `Explain bishop vs knight to Dad with the "spearman and the hopping kid", then show 1.Kd4 and 2.Bc4+ in the endgame example.`)],
    },
    cards: [
      [Z(`什么样的局面象比马好？`, `When is the bishop better than the knight?`), Z(`局面开放、兵在两翼、有长斜线，马没有前哨据点。`, `Open position, pawns on both wings, long diagonals, and no outposts for the knight.`)],
      [Z(`为什么兵在两翼时象更强？`, `Why is the bishop stronger with pawns on both wings?`), Z(`象站在中间就能两边都管；马一次只能管一边，来回跑浪费时间。`, `From the middle the bishop covers both sides; the knight covers one side and wastes time running back and forth.`)],
      [Z(`拥有象的一方怎样对付马？`, `How does the bishop side handle the knight?`), Z(`打开局面，用兵拿走马的好格子，在两翼都制造目标。`, `Open the position, take the knight's good squares with pawns, and create targets on both wings.`)],
    ],
  };
  window.MAP_WHY['st-b-over-n'] = [Z(`开放局面斜线长`, `Open board, long diagonals`), Z(`象一步跨两翼，马要跳好几步`, `Bishop crosses wings in one move`), Z(`马没有据点就被赶来赶去`, `No outpost, the knight gets chased`)];

  /* =============================== 马优于象 =============================== */
  L['st-n-over-b'] = {
    title: Z(`马优于象的局面`, `When the knight beats the bishop`),
    node: Z(`马 > 象`, `Knight > bishop`),
    oneLine: Z(`中心<b>封闭</b>、兵互相顶住时，象的斜线被挡住，马却能跳过兵。如果马还有一个对方兵赶不走的<b>前哨据点</b>，而对方的象又是被自己的兵挡住的<b>坏象</b>（兵都固定在象的同色格上），马就比象强。`, `When the center is <b>closed</b> and pawns are locked, the bishop's diagonals are blocked but the knight jumps over pawns. If the knight also has an <b>outpost</b> no enemy pawn can attack, and the enemy bishop is a <b>bad bishop</b> (its own pawns fixed on its color), the knight is stronger.`),
    blocks: [
      { t: 'plain', html: Z(`在一个堆满箱子的仓库里，拿长枪的人（象）被箱子挡住，哪里都打不到；会跳的小孩（马）却能从箱子上跳过去。如果小孩还找到一个没人能赶走他的箱子顶（前哨据点），他就能站在上面到处捣乱。`, `In a warehouse full of boxes, the spearman (bishop) is blocked everywhere, but the hopping kid (knight) jumps over the boxes. If the kid also finds a box-top nobody can chase him off (an outpost), he can stand there and cause trouble everywhere.`) },
      ...idea(Z(`核心想法 1：封闭中心 + 前哨据点 → 马更好`, `Core idea 1: closed center + an outpost → the knight is better`), [
        `把局面保持封闭，把马放在对方兵赶不走的格子上（前哨据点）。`,
        `兵互相顶住时，象的长斜线被兵挡住；马跳着走，<b>不怕兵挡路</b>。前哨据点上的马只能用子去换，<b>对方的兵赶不走它</b>。`,
        `马在据点上同时攻击很多格子，对方的子活动越来越困难。`,
        `如果局面突然被打开，象会重新变强；所以拥有马的一方<b>不要主动打开局面</b>。`,
        `Keep the position closed and put the knight on a square enemy pawns can't attack (an outpost).`,
        `With pawns locked, the bishop's long diagonals are blocked by pawns; the knight jumps, so <b>blocked lines don't bother it</b>. A knight on an outpost can only be removed by a piece trade, <b>never chased by a pawn</b>.`,
        `From its outpost the knight covers many squares, and the enemy pieces find it harder and harder to move.`,
        `If the position suddenly opens, the bishop comes back to life; so the knight side <b>shouldn't open the position itself</b>.`]),
      ...idea(Z(`核心想法 2：坏象——兵固定在象的同色格上`, `Core idea 2: the bad bishop — pawns fixed on the bishop's color`), [
        `让对方的兵固定在<b>他的象的颜色</b>上，把他的象变成“坏象”。`,
        `象只能走一种颜色。如果自己的兵都站在这种颜色上，象的路就被自己的兵堵死了，它只能在兵后面<b>当兵的保镖</b>。而另一种颜色的格子（比如黑象对应的白格）就没人管，变成对方子力的据点。`,
        `对方的象几乎没用；另一种颜色的格子变成你的马和王的通道。`,
        `坏象也能防守自己的兵，所以不容易一下子赢；需要耐心，用王和马慢慢制造第二个弱点或<b>楚茨文克</b>（对方没有好棋可走）。`,
        `Get the enemy pawns fixed on <b>his bishop's color</b>, turning it into a "bad bishop".`,
        `A bishop moves on one color only. If its own pawns stand on that color, its paths are blocked by its own pawns, and it can only act as <b>a bodyguard for those pawns</b>. The other color (light squares, for a dark-squared bishop) is left undefended and becomes a home for enemy pieces.`,
        `The enemy bishop is nearly useless, and the squares of the other color become highways for your knight and king.`,
        `A bad bishop can still defend its pawns, so the win doesn't come at once; be patient and use king and knight to create a second weakness or <b>zugzwang</b> (the opponent has no good move).`]),
      {
        t: 'board', title: Z(`卡罗-康推进变例：为什么象要在 …e6 之前出去`, `Caro-Kann Advance: why the bishop gets out before …e6`), fen: START,
        note: Z(`黑方的中心兵 c6、d5、e6 都在<b>白格</b>上。如果 c8 象（白格象）被关在里面，它就是坏象。卡罗-康的设计就是先把它放出来。`, `Black's center pawns c6, d5 and e6 are all on <b>light squares</b>. If the c8 bishop (light-squared) were shut in, it would be bad. The Caro-Kann is designed to get it out first.`),
        moves: [
          ['e4', ''], ['c6', ''], ['d4', ''], ['d5', ''],
          ['e5', Z(`推进变例：白方封闭中心，抢空间。白方的 d4、e5 兵在<b>黑格</b>上——这让白方自己的黑格象（c1）有点“坏”。`, `The Advance: White closes the center and grabs space. White's d4 and e5 pawns are on <b>dark squares</b>, which makes White's own dark-squared bishop (c1) a little "bad".`), ['ev-carokann']],
          ['Bf5', Z(`在 …e6 关门之前，先把白格象放出来！它在 f5 是一只活跃的“好象”。`, `Get the light-squared bishop out before …e6 shuts the door! On f5 it's an active "good bishop".`), ['st-n-over-b', 's-bishops']],
          ['Nf3', ''],
          ['e6', Z(`现在才走 …e6：兵链 c6–d5–e6 在白格上，但白格象已经在外面了。`, `Only now …e6: the chain c6–d5–e6 is on light squares, but the light bishop is already outside.`)],
          ['Be2', ''],
          ['c5', Z(`黑方用 …c5 攻击 d4，打击白方兵链的根部。`, `Black hits d4 with …c5, attacking the base of White's chain.`), ['s-pawns']],
          ['Be3', Z(`局面平衡偏白一点（引擎约 +0.5）。对比法兰西防御（1.e4 e6 2.d4 d5 3.e5）：那里 c8 象被 e6 兵关在里面，常常是黑方最头疼的子。`, `About balanced, slightly better for White (engine about +0.5). Compare the French (1.e4 e6 2.d4 d5 3.e5): there the c8 bishop is locked behind e6 and is often Black's biggest headache.`)],
        ],
        marks: { b: ['c6', 'd5', 'e6'] }, arrows: ['f5b1'],
      },
      {
        t: 'board', title: Z(`残局：好马对坏象`, `Endgame: good knight vs bad bishop`),
        fen: '3b4/5k2/1p1p2p1/2pNp2p/2P1P2P/3K2P1/1P3P2/8 w - - 0 1',
        note: Z(`黑方所有的兵（b6、c5、d6、e5、g6、h5）都在<b>黑格</b>上，黑象也是黑格象：典型的坏象。白马站在 d5——一个黑方的兵永远赶不走的据点（c、e 兵都已经过去了）。引擎：白方明显占优（约 +1.5）。`, `All Black's pawns (b6, c5, d6, e5, g6, h5) are on <b>dark squares</b>, and the bishop is dark-squared too: a classic bad bishop. White's knight sits on d5, an outpost no black pawn can ever attack (the c- and e-pawns are already past it). Engine: White is clearly better (about +1.5).`),
        moves: [
          ['Ke3', Z(`不急！白方没有必要打开局面。先把王走到好位置，看黑方能做什么。`, `No hurry! White doesn't need to open anything. Improve the king first and see what Black can do.`), ['e-active-king']],
          ['Ke6', ''],
          ['Kf3', Z(`白方可以慢慢等。黑象被自己的兵包围，几乎动不了。`, `White can just wait. The black bishop is surrounded by its own pawns and can hardly move.`)],
          ['Kd7', ''],
          ['Kg2', Z(`又一步“等着”。白方不用做任何冒险的事，因为黑方没有任何计划。`, `Another waiting move. White takes no risks because Black has no plan at all.`)],
          ['Kc6', ''],
          ['Nc3', Z(`马从 d5 转向 b5，瞄准 d6 和 a7、c7 这些格子。`, `The knight reroutes toward b5, eyeing d6 and the squares around it.`), ['st-n-over-b']],
          ['b5', Z(`黑方想用 …b5 打开局面，让象活过来……`, `Black tries …b5 to open things up and free the bishop…`)],
          ['Nxb5', Z(`……但这只是丢了一个兵。白方多兵，优势扩大（约 +2）。马可以去任何颜色的格子，象只能看着自己的兵。`, `…but it just loses a pawn. White is a pawn up and the edge grows (about +2). The knight reaches squares of both colors; the bishop can only watch its own pawns.`), ['st-n-over-b']],
        ],
        marks: { g: ['d5'], r: ['b6', 'c5', 'd6', 'e5', 'g6', 'h5'] },
      },
      { t: 'choice', fen: '3b4/5k2/1p1p2p1/2pNp2p/2P1P2P/3K2P1/1P3P2/8 w - - 0 1', q: Z(`同一个残局，白方先走。哪个计划更好？`, `Same ending, White to move. Which plan is better?`), options: [Z(`1.f4，打开局面进攻`, `1.f4, opening the position to attack`), Z(`1.Ke3，保持封闭，慢慢改善王的位置`, `1.Ke3, keeping it closed and slowly improving the king`)], answer: 1, explain: Z(`1.f4? exf4 2.gxf4 之后黑象可以 …Bxh4，一下子就活了，引擎 0.00。1.Ke3 保持封闭，引擎约 +1.6。<b>有马对坏象时，不要帮对方打开局面。</b>`, `1.f4? exf4 2.gxf4 lets the bishop come alive with …Bxh4, engine 0.00. 1.Ke3 keeps it closed, engine about +1.6. <b>With a knight against a bad bishop, don't open the position for your opponent.</b>`) },
      { t: 'key', html: Z(`✅ 记住：<b>封闭中心 + 前哨据点 + 对方坏象 = 马好</b>。拥有马的一方要保持封闭、把马放到据点、耐心等待；不要自己把局面打开。还要记住反过来：不要把自己的兵都放在自己象的颜色上。`, `✅ Remember: <b>closed center + outpost + enemy bad bishop = the knight is better</b>. With the knight, keep it closed, plant the knight on the outpost and be patient; don't open the position yourself. And the reverse: don't put all your pawns on your own bishop's color.`) },
      { t: 'tip', html: Z(`🎯 实战提醒：卡罗-康里你的兵常在白格（c6、d5、e6），所以<b>白格象一定要在 …e6 之前出去</b>；如果它没出去，就想办法把它换掉。另外，白方推进变例的 d4、e5 兵在黑格上，白方的黑格象常常是“坏象”——把你的马放到 d5、f5 这些白格上，它们是很好的据点。`, `🎯 Practical tip: in the Caro-Kann your pawns often stand on light squares (c6, d5, e6), so <b>the light-squared bishop must get out before …e6</b>; if it can't, try to trade it. Also, in the Advance, White's d4 and e5 pawns are on dark squares, so White's dark-squared bishop is often "bad": put your knights on light squares like d5 and f5, which make good outposts.`) },
    ],
    fey: {
      ask: [Z(`为什么封闭的局面对马有利？`, `Why does a closed position favor the knight?`), Z(`什么是“坏象”？为什么它坏？`, `What is a "bad bishop", and why is it bad?`), Z(`有好马对坏象时，为什么不要打开局面？`, `With a good knight vs a bad bishop, why not open the position?`)],
      check: [Z(`象的斜线被兵挡住，马能跳过兵`, `Pawns block the bishop's lines; the knight jumps over them`), Z(`自己的兵站在象的颜色上，把象的路堵死了`, `Its own pawns stand on its color and block its paths`), Z(`一打开，象就有了长斜线，重新变强`, `Opening gives the bishop long diagonals again`)],
      listener: [Z(`用“仓库里的箱子”给爸爸讲马为什么在封闭局面更好，再指出卡罗-康里哪个象可能变坏、为什么先走 …Bf5。`, `Use the "warehouse full of boxes" to explain to Dad why knights like closed positions, then point out which Caro-Kann bishop could turn bad and why …Bf5 comes first.`)],
    },
    cards: [
      [Z(`什么样的局面马比象好？`, `When is the knight better than the bishop?`), Z(`中心封闭、马有前哨据点、对方的象被自己的兵挡住（坏象）。`, `Closed center, an outpost for the knight, and an enemy bishop blocked by its own pawns (a bad bishop).`)],
      [Z(`什么叫前哨据点？`, `What is an outpost?`), Z(`对方的兵永远赶不走的好格子，通常有自己的兵保护。`, `A good square that no enemy pawn can ever attack, usually protected by your own pawn.`)],
      [Z(`卡罗-康里为什么 …Bf5 要在 …e6 之前？`, `Caro-Kann: why …Bf5 before …e6?`), Z(`兵 c6、d5、e6 都在白格；象如果被关在里面就是坏象，所以先放出来。`, `The pawns c6, d5, e6 are on light squares; shut inside, the bishop would be bad, so it gets out first.`)],
    ],
  };
  window.MAP_WHY['st-n-over-b'] = [Z(`封闭中心挡住象的斜线`, `Closed center blocks the bishop`), Z(`马在据点上赶不走`, `An outposted knight can't be chased`), Z(`兵在象的同色格 = 坏象`, `Pawns on its color = bad bishop`)];

  /* =============================== 双象 =============================== */
  L['st-bishop-pair'] = {
    title: Z(`双象优势`, `The bishop pair`),
    node: Z(`双象`, `Bishop pair`),
    oneLine: Z(`有两只象的一方能同时控制白格和黑格，在开放局面里非常强，这是一个<b>小而持久</b>的优势。用法：<b>打开局面</b>，用兵限制对方的马。对付法：<b>保持封闭</b>、<b>换掉其中一只象</b>、给马找<b>据点</b>。`, `The side with both bishops controls light and dark squares at once and is very strong in open positions: a <b>small but lasting</b> advantage. To use it: <b>open the position</b> and restrict the enemy knights with pawns. To fight it: <b>keep things closed</b>, <b>trade one of the bishops</b>, and find <b>outposts</b> for your knights.`),
    blocks: [
      { t: 'plain', html: Z(`一只象只能管一半的格子，两只象合起来就能管<b>所有</b>格子，就像两个保安一个管白地砖、一个管黑地砖，整栋楼都看住了。对手只要换掉其中一个，就又只剩“半栋楼”了。`, `One bishop covers only half the squares; two bishops together cover <b>all</b> of them, like two guards, one for white tiles and one for black, watching the whole building. Trade one of them and you're back to "half a building".`) },
      ...idea(Z(`核心想法 1：怎样用好双象`, `Core idea 1: how to use the bishop pair`), [
        `打开局面，让两只象都有长斜线；用兵拿走对方马的好格子。`,
        `两只象<b>互相补位</b>：一个管白格、一个管黑格，对方的子躲到哪种颜色都会被盯住。局面越开放，斜线越长，双象越强。马需要据点，<b>用兵控制据点</b>（比如 b4、f4），马就站不住。`,
        `一个长期优势：越往残局走往往越明显，对方很难找到安全的位置。`,
        `这个优势<b>不大</b>（引擎常常只给 +0.2～+0.5），需要耐心；推兵限制马的时候也可能留下自己的弱点。`,
        `Open the position so both bishops get long diagonals; take the knights' good squares away with pawns.`,
        `The two bishops <b>cover for each other</b>: one rules the light squares, one the dark, so enemy pieces are watched on either color. The more open the board, the longer the diagonals, the stronger the pair. Knights need outposts; <b>control those squares with pawns</b> (e.g. b4, f4) and the knights can't settle.`,
        `A long-term edge that often grows as the game heads into the endgame; the opponent struggles to find safe squares.`,
        `The edge is <b>small</b> (engines often give only +0.2 to +0.5) and needs patience; pawn pushes that restrict knights can also create weaknesses of your own.`]),
      {
        t: 'board', title: Z(`残局：保留双象，用兵赶走马`, `Endgame: keep the pair, push the knight back with pawns`),
        fen: '4k3/p2nbppp/1p6/8/8/4BB2/PP3PPP/4K3 b - - 0 1',
        note: Z(`白方有双象，黑方是象 + 马，兵数相等，局面开放。黑方先走。引擎：白方小优（约 +0.2）——双象的优势不大，但很持久。`, `White has the bishop pair; Black has bishop + knight, equal pawns, an open board. Black to move. Engine: White is slightly better (about +0.2). The pair's edge is small but long-lasting.`),
        moves: [
          ['Bc5', Z(`黑方的标准对策：<b>主动提出换象</b>。只要换掉一只白象，双象就没了。`, `Black's standard remedy: <b>offer a bishop trade</b>. Trade one white bishop and the pair is gone.`), ['p-trade']],
          ['Bd2', Z(`白方不换！保留双象。（2.Bxc5 也可以，但白方的优势会更小，约 +0.1。）`, `White declines! Keep the pair. (2.Bxc5 is fine too, but White's edge shrinks to about +0.1.)`), ['st-bishop-pair']],
          ['Bd4', Z(`黑象占中心。`, `Black's bishop centralizes.`)],
          ['b4', Z(`兵到 b4：拿走马的 c5 格。用兵限制马，正是双象一方的典型手段。`, `The pawn to b4 takes c5 away from the knight. Restricting knights with pawns is exactly what the bishop-pair side wants.`), ['s-pawns']],
          ['Ne5', Z(`马跳到中心，想找好格子（也威胁 …Nxf3+ 换掉一只象）。`, `The knight jumps to the center looking for a good square (and threatens …Nxf3+ to kill the pair).`)],
          ['Be2', Z(`象让开，不给马换掉它的机会。双象保住了。`, `The bishop steps aside so the knight can't trade it off. The pair survives.`)],
          ['Ke7', ''],
          ['f4', Z(`再推一个兵，把马从 e5 赶走。马在开放局面里没有据点，只能后退。白方保持小而持久的优势（约 +0.2）。`, `Another pawn push kicks the knight off e5. In an open position the knight has no outpost and must retreat. White keeps a small, lasting edge (about +0.2).`), ['st-b-over-n']],
          ['Nd7', ''],
        ],
        marks: { r: ['c5', 'e5'] },
      },
      ...idea(Z(`核心想法 2：怎样对付双象`, `Core idea 2: how to fight the bishop pair`), [
        `让双象发挥不出来：保持局面封闭、换掉其中一只象、给自己的马找据点。`,
        `双象的力量来自<b>开放的斜线</b>和<b>两种颜色都能管</b>。把中心兵固定住，斜线就短了；换掉一只象，就只剩一种颜色；马站在据点上，象赶不走它（只能用象去换，那样双象也没了）。`,
        `对方的长期优势被抵消；你的马可能比他剩下的象更有用。`,
        `一直守在封闭局面里比较被动；如果对方成功打开局面，双象会很危险，所以要提前准备。`,
        `Stop the pair from working: keep it closed, trade one bishop, find outposts for your knights.`,
        `The pair's power comes from <b>open diagonals</b> and <b>covering both colors</b>. Fix the central pawns and the diagonals stay short; trade one bishop and only one color is covered; a knight on an outpost can't be chased by a bishop (only traded for it, which also ends the pair).`,
        `The opponent's long-term edge is neutralized, and your knight may become more useful than his remaining bishop.`,
        `Sitting in a closed position is a bit passive; if the opponent manages to open the position, the pair becomes dangerous, so prepare in advance.`]),
      {
        t: 'board', title: Z(`卡罗-康两马变例：黑方主动给出双象`, `Caro-Kann Two Knights: Black hands over the bishop pair`), fen: START,
        note: Z(`执黑可能遇到。黑方用 …Bxf3 换掉白马，白方得到双象。为什么黑方愿意？因为黑方的中心很稳、局面比较封闭，而且出子很快。`, `You may meet this as Black. Black trades …Bxf3 and White gets the pair. Why is Black willing? The center is solid, the position fairly closed, and Black develops fast.`),
        moves: [
          ['e4', ''], ['c6', ''],
          ['Nf3', ''], ['d5', ''],
          ['Nc3', Z(`两马变例：白方先出子，不急着走 d4。`, `The Two Knights: White develops first and delays d4.`)],
          ['Bg4', Z(`黑象出去，钉住 f3 马。`, `The bishop comes out and pins the f3 knight.`), ['ev-carokann']],
          ['h3', Z(`白方问象：换还是退？`, `White asks the bishop: trade or retreat?`)],
          ['Bxf3', Z(`黑方换掉！白方得到双象。黑方换来的是：出子快，而且白后在 f3 不太舒服。`, `Black trades! White gets the pair. In return Black develops quickly, and the queen on f3 is a bit awkward.`), ['p-trade']],
          ['Qxf3', ''],
          ['e6', Z(`兵链 c6–d5–e6：<b>保持中心稳定、半封闭</b>，让白方的双象没有长斜线。`, `The c6–d5–e6 chain: <b>keep the center stable and semi-closed</b> so White's bishops get no long diagonals.`), ['st-bishop-pair']],
          ['d3', ''], ['Nf6', ''],
          ['Be2', ''],
          ['Nbd7', Z(`马准备去 e5 或 c5 之类的好格子；黑方的子很和谐。`, `The knight eyes good squares like e5 or c5; Black's pieces are harmonious.`)],
          ['O-O', ''],
          ['Bc5', Z(`黑象站到活跃的斜线上，准备短易位。`, `The bishop takes an active diagonal; Black is ready to castle.`)],
          ['Qg3', ''],
          ['O-O', Z(`引擎约 +0.2：白方双象只是一个很小的优势。黑方的计划：保持中心稳定，有机会就用 …Bd4 / …Bb4 之类的走法换掉一只白象。`, `Engine about +0.2: White's pair is only a tiny edge. Black's plan: keep the center stable and, when possible, trade off one white bishop.`), ['st-bishop-pair']],
        ],
      },
      { t: 'choice', q: Z(`你执黑，白方有双象，你有象 + 马。下面哪个计划最<b>不</b>好？`, `You're Black: White has the bishop pair, you have bishop + knight. Which plan is the <b>worst</b>?`), options: [Z(`主动换兵、打开中心`, `Trade pawns and open the center`), Z(`保持中心兵稳定`, `Keep the central pawns stable`), Z(`找机会换掉一只白象`, `Look for a chance to trade one white bishop`), Z(`给马找一个兵赶不走的据点`, `Find an outpost for the knight`)], answer: 0, explain: Z(`打开中心正是双象最想要的：斜线变长，两只象一起发威。另外三个都是对付双象的好办法。`, `Opening the center is exactly what the pair wants: longer diagonals and both bishops working. The other three are good anti-pair plans.`) },
      { t: 'key', html: Z(`✅ 记住：<b>有双象：打开局面，用兵赶马，不要轻易换掉一只象。对付双象：保持封闭，换掉一只象，给马找据点。</b>双象是小优势，赢它要靠耐心。`, `✅ Remember: <b>with the pair: open the position, push the knights back with pawns, don't give up a bishop lightly. Against the pair: keep it closed, trade one bishop, find outposts for your knights.</b> The pair is a small edge that wins through patience.`) },
      { t: 'tip', html: Z(`🎯 实战提醒：执黑下卡罗-康两马变例，走 …Bxf3 之后白方有双象，这是正常的，不要慌。你的口诀：<b>c6–d5–e6 稳住中心，快出子，找机会换一只象</b>。执白下卡塔兰时如果你得到双象（比如黑方用马换了你的象），就想办法用 e4 打开中心。`, `🎯 Practical tip: as Black in the Caro-Kann Two Knights, after …Bxf3 White has the pair; that's normal, don't panic. Your recipe: <b>hold the center with c6–d5–e6, develop fast, look to trade a bishop</b>. As White in the Catalan, if you get the pair (say Black trades a knight for your bishop), look to open the center with e4.`) },
    ],
    fey: {
      ask: [Z(`为什么两只象比“象 + 马”强？`, `Why are two bishops stronger than bishop + knight?`), Z(`有双象时为什么要打开局面？`, `With the pair, why open the position?`), Z(`对付双象的三个办法是什么？`, `What are three ways to fight the pair?`)],
      check: [Z(`一只管白格、一只管黑格，所有格子都能管`, `One covers light, one dark: every square is covered`), Z(`开放局面斜线长，两只象一起发威`, `Open positions give long diagonals for both bishops`), Z(`保持封闭、换掉一只象、马找据点`, `Keep it closed, trade one bishop, outposts for knights`)],
      listener: [Z(`用“两个保安一个管白地砖、一个管黑地砖”给爸爸讲双象，再说说为什么“换掉一只”就能破解。`, `Explain the pair to Dad with "two guards, one for white tiles and one for black", then explain why trading one breaks it.`)],
    },
    cards: [
      [Z(`双象的优势来自哪里？`, `Where does the bishop pair's strength come from?`), Z(`两种颜色的格子都能管，在开放局面斜线长。`, `Covering both colors, and long diagonals in open positions.`)],
      [Z(`有双象一方的计划？`, `The bishop-pair side's plan?`), Z(`打开局面，用兵拿走马的好格子，不轻易换掉象。`, `Open the position, take the knights' squares with pawns, don't give up a bishop lightly.`)],
      [Z(`怎样对付双象？`, `How do you fight the bishop pair?`), Z(`保持封闭、换掉一只象、给马找据点。`, `Keep it closed, trade one bishop, find outposts for your knights.`)],
    ],
  };
  window.MAP_WHY['st-bishop-pair'] = [Z(`两只象管住所有颜色`, `Two bishops cover both colors`), Z(`有双象：打开局面`, `With the pair: open it up`), Z(`对付它：封闭、换一只象`, `Against it: close, trade one`)];

  /* =============================== 大斜线 =============================== */
  L['st-long-diag'] = {
    title: Z(`大斜线上的搏杀`, `Battles on the long diagonals`),
    node: Z(`大斜线`, `Long diagonals`),
    oneLine: Z(`a1–h8 和 h1–a8 是棋盘上最长的两条斜线，每条 8 格，穿过中心。侧翼象（g3 + Bg2 或 b3 + Bb2）就站在它们上面，从远处压住中心和对方的 b7 / g7。双方都走侧翼象时，谁控制了大斜线，谁就占上风。`, `a1–h8 and h1–a8 are the two longest diagonals, 8 squares each, crossing the center. A fianchettoed bishop (g3 + Bg2 or b3 + Bb2) sits on one and presses the center and the enemy's b7 / g7 from afar. When both sides fianchetto, whoever controls the long diagonal gets the upper hand.`),
    blocks: [
      { t: 'plain', html: Z(`大斜线就像一条穿过城市中心的高速公路。侧翼象是停在高速入口的狙击手：平时被中心的“车流”（兵）挡着，一旦路空了，它一眼就能看到对面城墙的角落（a8 或 h8）。所以双方都抢着在这条路上放自己的狙击手。`, `The long diagonal is like a highway through the city center. A fianchettoed bishop is a sniper at the on-ramp: usually traffic (pawns) in the center blocks its view, but once the road clears, it sees straight to the far corner (a8 or h8). That's why both sides fight to put their own sniper on that road.`) },
      ...idea(Z(`核心想法 1：侧翼象站在大斜线上`, `Core idea 1: the fianchettoed bishop on the long diagonal`), [
        `用 g3 + Bg2（或 b3 + Bb2）把象放在最长的斜线上。`,
        `大斜线穿过中心（d5、e4 或 d4、e5），一直通到对方的角落。即使中间有兵挡着，象也在“排队等候”：中心一旦打开，它马上攻击 b7、a8（或 g7、h8）。它同时还在王前面保护王。`,
        `长期压力：对方后翼（或王翼）的子很难出来；我的王也很安全。`,
        `多花一步棋；如果这只象被换掉，王周围的格子（h3、f3 或 h6、f6）会变弱。`,
        `Put the bishop on the longest diagonal with g3 + Bg2 (or b3 + Bb2).`,
        `The long diagonal crosses the center (d5 and e4, or d4 and e5) all the way to the enemy corner. Even with pawns in the way, the bishop is "waiting in line": the moment the center opens it hits b7 and a8 (or g7 and h8). It also shields its own king.`,
        `Long-term pressure: the enemy queenside (or kingside) pieces struggle to develop, and your king is safe.`,
        `It costs a move, and if the bishop is traded the squares around your king (h3, f3 or h6, f6) weaken.`]),
      {
        t: 'board', title: Z(`卡塔兰：马一跳开，大斜线就通了`, `Catalan: the knight jumps, the diagonal opens`), fen: START,
        note: Z(`开放式卡塔兰里，黑方想用 …b5 守住多吃的 c4 兵。可是 b7 兵一走，a8 车就暴露在大斜线上了。`, `In the Open Catalan, Black tries to keep the extra c4 pawn with …b5. But once the b-pawn leaves b7, the a8 rook stands exposed on the long diagonal.`),
        moves: [
          ['d4', ''], ['Nf6', ''], ['c4', ''], ['e6', ''],
          ['g3', Z(`卡塔兰：准备侧翼象。`, `The Catalan: preparing the fianchetto.`), ['ev-catalan']],
          ['d5', ''],
          ['Bg2', Z(`象到大斜线，隔着 f3、e4、d5 瞄准 b7 和 a8。`, `The bishop takes the long diagonal, eyeing b7 and a8 through f3, e4 and d5.`), ['st-long-diag']],
          ['dxc4', Z(`黑方吃兵，同时 d5 兵离开了大斜线——斜线更通了。`, `Black grabs the pawn; with the d5 pawn gone, the diagonal is even clearer.`)],
          ['Nf3', ''],
          ['b5', Z(`黑方想用 …b5 保住 c4 兵。这步棋很冒险：b7 空了，大斜线上 c6、b7 都没有兵，a8 车直接对着 g2 象，只隔着 f3 马。`, `Black tries to hold c4 with …b5. Risky: b7 is now empty, so c6 and b7 are clear, and the a8 rook faces the g2 bishop with only the f3 knight in between.`)],
          ['Ne5', Z(`马跳开，大斜线一下子通了：白方威胁 Bxa8 吃车！同时马还瞄着 c4、c6。这就是“闪击”的思路——前面的子一走开，后面的象就开火。`, `The knight jumps away and the diagonal opens: White threatens Bxa8! The knight also eyes c4 and c6. That's the discovered-attack idea: the front piece moves, the bishop behind it fires.`), ['st-long-diag', 'p-pressure']],
          ['Nd5', Z(`黑方必须挡住斜线（马回到 d5）。`, `Black must block the diagonal (knight back to d5).`)],
          ['O-O', Z(`白方从容易位。黑方的 d5 马被钉在斜线上，c4、b5 兵都很弱，白方稍好（引擎约 +0.6）。`, `White calmly castles. Black's d5 knight is stuck blocking the diagonal, and the c4 and b5 pawns are weak. White is somewhat better (engine about +0.6).`), ['p-king']],
        ],
        arrows: ['g2a8'], marks: { r: ['a8'] },
      },
      { t: 'quiz', title: Z(`小测验：打开大斜线`, `Quiz: open the long diagonal`), fen: 'rnbqkb1r/p1p2ppp/4pn2/1p6/2pP4/5NP1/PP2PPBP/RNBQK2R w KQkq b6 0 6', prompt: Z(`黑方刚走 …b5。白方走一步，让 g2 象直接威胁 a8 车。`, `Black just played …b5. Make one move so the g2 bishop directly threatens the a8 rook.`), answers: ['Ne5'], ok: Z(`对！马一跳开，Bg2 就对准 a8。马在 e5 还很活跃。`, `Yes! The knight jumps aside and Bg2 aims straight at a8. The knight is also active on e5.`), hint: Z(`哪个子挡在 g2 象和 a8 车之间？让它跳到一个有用的格子。`, `Which piece stands between the g2 bishop and the a8 rook? Move it to a useful square.`) },
      ...idea(Z(`核心想法 2：双方都走侧翼象——抢大斜线`, `Core idea 2: opposing fianchettos — fight for the diagonal`), [
        `用自己的侧翼象去<b>对抗</b>对方的侧翼象，争夺大斜线的控制权。`,
        `两只象在同一条斜线上面对面，谁的斜线被挡、谁先被换掉，谁就吃亏。常见手段：在斜线中间放子（比如 …Ne4）挡住对方的象，或者主动提出换象。`,
        `成功控制大斜线后，对方的 b7 / g7 和角落一直受压。`,
        `换掉自己的侧翼象会让王前的格子变弱；如果交换后对方的后能占领这些弱格，就很危险。`,
        `<b>Oppose</b> the enemy fianchetto with your own and fight for the diagonal.`,
        `When two bishops face each other on one diagonal, whoever gets blocked or traded off first is worse off. Typical tools: put a piece in the middle of the diagonal (like …Ne4) to block the enemy bishop, or offer a bishop trade.`,
        `Win control of the diagonal and the enemy's b7 / g7 and corner stay under pressure.`,
        `Trading your own fianchettoed bishop weakens the squares in front of your king; if the enemy queen can occupy them afterwards, that's dangerous.`]),
      {
        t: 'board', title: Z(`后翼印度：两只侧翼象面对面`, `Queen's Indian: two fianchettoed bishops face off`), fen: START,
        note: Z(`白方 Bg2、黑方 …Bb7，两只象在同一条 h1–a8 大斜线上对峙，中间的 e4 是争夺焦点。`, `White's Bg2 and Black's …Bb7 stare at each other along the same h1–a8 diagonal; the e4 square in between is the focal point.`),
        moves: [
          ['d4', ''], ['Nf6', ''], ['c4', ''], ['e6', ''], ['Nf3', ''],
          ['b6', Z(`黑方准备 …Bb7，用自己的侧翼象对抗白方未来的 Bg2。`, `Black prepares …Bb7 to oppose White's future Bg2 with a fianchetto of his own.`)],
          ['g3', Z(`白方也走侧翼象。`, `White fianchettoes too.`)],
          ['Bb7', Z(`黑象控制 e4、d5，盯着 g2 和 h1。`, `Black's bishop controls e4 and d5 and eyes g2 and h1.`), ['st-long-diag']],
          ['Bg2', Z(`两只象在同一条斜线上面对面。`, `The two bishops now face each other on one diagonal.`)],
          ['Be7', ''], ['O-O', ''], ['O-O', ''],
          ['Nc3', Z(`白方准备 Qc2 和 e4，把大斜线的中间格子拿下来。`, `White prepares Qc2 and e4 to take over the middle of the diagonal.`), ['p-center']],
          ['Ne4', Z(`黑方抢先占 e4！马站在大斜线中间，挡住白方 g2 象，同时让 b7 象的视线延伸到 f3。`, `Black occupies e4 first! The knight sits in the middle of the diagonal, blocking White's g2 bishop while the b7 bishop's line reaches f3.`), ['st-long-diag']],
          ['Qc2', Z(`白方攻击 e4 马。`, `White attacks the e4 knight.`)],
          ['Nxc3', Z(`黑方换掉 c3 马，减少白方对 e4 的控制。`, `Black trades off the c3 knight, reducing White's grip on e4.`), ['p-trade']],
          ['Qxc3', Z(`局面大致平衡（引擎约 +0.2）。白方的下一个目标还是：Rd1、b3、Bb2，或者推 e4 让 g2 象重新打通斜线；黑方想 …d6、…Nd7、…Bf6，继续抢大斜线。`, `Roughly balanced (engine about +0.2). White's next goals: Rd1, b3, Bb2, or e4 to reopen the g2 bishop's diagonal; Black aims for …d6, …Nd7, …Bf6 to keep fighting for it.`), ['ev-catalan']],
        ],
        arrows: ['g2a8', 'b7h1'],
      },
      { t: 'choice', q: Z(`卡塔兰里，黑方的马跳到 f3 附近，你可以用 g2 象把它换掉。一般来说应该怎么想？`, `In the Catalan, Black's knight comes near your king and you could trade your g2 bishop for it. What's the general rule?`), options: [Z(`马很烦人，马上换掉`, `The knight is annoying, trade it at once`), Z(`除非能得到具体的好处（比如赢子），否则保留 g2 象：它既压大斜线，又保护王`, `Unless you win something concrete, keep the g2 bishop: it presses the long diagonal and guards the king`)], answer: 1, explain: Z(`g2 象是卡塔兰的“灵魂”：它从远处压住 b7、a8，又在王前面守住 f3、h3 这些白格。换掉它，长期压力和王的安全都会受损。`, `The g2 bishop is the soul of the Catalan: it presses b7 and a8 from afar and guards the light squares f3 and h3 in front of your king. Trade it and you lose both the long-term pressure and king safety.`) },
      { t: 'key', html: Z(`✅ 记住：<b>侧翼象站在大斜线上，从远处压住中心和对方的角落。</b>斜线上的子一走开，象就开火（闪击）。双方都走侧翼象时，抢斜线中间的格子（e4 / d5）。<b>不要轻易换掉自己的侧翼象</b>，它也是王的保镖。`, `✅ Remember: <b>a fianchettoed bishop on the long diagonal presses the center and the enemy corner from afar.</b> When a piece on the diagonal moves away, the bishop fires (a discovered attack). With opposing fianchettos, fight for the middle squares (e4 / d5). <b>Don't casually trade your fianchettoed bishop</b>: it's also your king's bodyguard.`) },
      { t: 'tip', html: Z(`🎯 实战提醒：下卡塔兰时，每当黑方的 b 兵离开 b7（比如 …b5 或 …b6），马上看一看：<b>大斜线上 c6、b7、a8 有什么？我能不能把 f3 马跳开，让 Bg2 开火？</b>常见的就是 Ne5 或 Ng5 之后 Bxa8 / Bxc6。反过来，黑方走 …Bb7 来对抗时，你的计划是 Rd1、e4，把斜线重新打开。`, `🎯 Practical tip: in the Catalan, whenever Black's b-pawn leaves b7 (…b5 or …b6), look at once: <b>what stands on c6, b7, a8? Can I move the f3 knight so Bg2 fires?</b> Ne5 or Ng5 followed by Bxa8 / Bxc6 is the common pattern. When Black opposes with …Bb7, your plan is Rd1 and e4 to reopen the diagonal.`) },
    ],
    fey: {
      ask: [Z(`为什么叫“大斜线”？侧翼象站在上面有什么好处？`, `Why "long diagonal"? What does a fianchettoed bishop gain there?`), Z(`卡塔兰里 …b5 之后，为什么 Ne5 很厉害？`, `In the Catalan after …b5, why is Ne5 strong?`), Z(`双方都走侧翼象时，争的是什么？`, `With opposing fianchettos, what is the fight about?`)],
      check: [Z(`最长的斜线，穿过中心通到对方角落；象还保护王`, `The longest diagonal, through the center to the enemy corner; the bishop also guards the king`), Z(`马跳开后，Bg2 直接攻击 a8 车`, `With the knight gone, Bg2 hits the a8 rook directly`), Z(`抢斜线中间的格子（e4、d5），挡住对方的象`, `The middle squares (e4, d5), to block the enemy bishop`)],
      listener: [Z(`用“高速公路上的狙击手”给爸爸讲大斜线，然后摆出卡塔兰 5…b5 6.Ne5，让爸爸自己找出象在威胁什么。`, `Use the "sniper on the highway" to explain the long diagonal to Dad, then set up the Catalan 5…b5 6.Ne5 and let him find what the bishop threatens.`)],
    },
    cards: [
      [Z(`侧翼象为什么强？`, `Why is a fianchettoed bishop strong?`), Z(`站在最长的斜线上，从远处压住中心和对方角落，还保护自己的王。`, `It stands on the longest diagonal, pressing the center and enemy corner from afar while guarding its own king.`)],
      [Z(`卡塔兰里黑方 b 兵离开 b7 后，要注意什么？`, `In the Catalan, once Black's b-pawn leaves b7, what should you look for?`), Z(`大斜线可能通了：把 f3 马跳开（Ne5 / Ng5），让 Bg2 攻击 c6、a8。`, `The diagonal may be open: move the f3 knight (Ne5 / Ng5) so Bg2 hits c6 or a8.`)],
      [Z(`为什么不要随便换掉 g2 象？`, `Why not casually trade the g2 bishop?`), Z(`它既压大斜线，又守住王前的白格；换掉后两样都没了。`, `It both presses the diagonal and guards the light squares in front of the king; trade it and you lose both.`)],
    ],
  };
  window.MAP_WHY['st-long-diag'] = [Z(`最长的斜线穿过中心`, `Longest diagonal crosses the center`), Z(`马跳开，象开火`, `Knight moves, bishop fires`), Z(`g2 象也是王的保镖`, `The g2 bishop guards the king`)];
})();
