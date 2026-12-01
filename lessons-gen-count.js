/* “保护两次”是什么意思：数攻击者和保护者（交换链）。插进“子力价值和数一数”一课。所有局面用 Stockfish 19 检查过。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const L = window.LESSONS['p-count'];
  if (!L) return;
  const why4 = (rows) => ({
    zh: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table>`,
    en: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[2]}</th><td>${r[3]}</td></tr>`).join('')}</table>`,
  });
  const idea = (t, a) => [
    { t: 'h', text: t },
    { t: 'p', html: why4([['原则', a[0], 'Principle', a[5]], ['为什么', a[1], 'Why', a[6]], ['好处', a[2], 'Benefit', a[7]], ['坏处 / 例外', a[3], 'Drawback / exception', a[8]], ['相关的课', a[4], 'Related', a[9]]]) },
  ];

  const blocks = [
    { t: 'h', text: Z('“保护两次”是什么意思？', 'What does “defended twice” mean?') },
    { t: 'plain', html: Z('<b>“保护”</b>：如果对方吃掉我的这个子，我有一个子可以马上吃回来。<br><b>“保护两次”</b>：有<b>两个</b>我的子可以吃回来。<br><b>“攻击两次”</b>：对方有<b>两个</b>子能吃它。<br><br>为什么要数？因为吃子常常不是“一下子”，而是<b>在同一个格子上轮流吃</b>：你吃、我吃回、你再吃、我再吃回……像两队人排队上场，每吃一次，各自少一个人。<b>谁的人先用完，最后一个吃的就是另一方</b>，最后站在那个格子上的子就留下来了。<br>所以“数一数”就是在动手之前先算：<b>这一串吃下来，我是赚还是亏？</b>',
        '<b>“Defended”</b>: if the opponent captures this piece, one of my pieces can capture back at once.<br><b>“Defended twice”</b>: <b>two</b> of my pieces can capture back.<br><b>“Attacked twice”</b>: <b>two</b> of his pieces can capture it.<br><br>Why count? Because a capture is often not one move but <b>a sequence of captures on the same square</b>: you take, I take back, you take again, I take back again… like two queues taking turns, each capture costing one unit from a queue. <b>Whoever runs out first lets the other side make the last capture</b>, and the piece left standing on that square stays.<br>So “counting” means working out before you start: <b>after the whole sequence, do I gain or lose?</b>') },
    { t: 'key', html: Z('数一数的三步：<br>① <b>数</b>：这个格子被几个子攻击、几个子保护？<br>② <b>比数量</b>：攻击者比保护者多，一般能赢下它；一样多，一般吃不到；保护者多，更吃不到。<br>③ <b>比价值</b>：从<b>最便宜</b>的子开始吃，而且每一步都问：“我用来吃的子，比我吃到的子贵吗？”如果保护者是<b>兵</b>，用任何子去吃通常都亏。',
        'Three steps of counting:<br>① <b>Count</b>: how many pieces attack this square, and how many defend it?<br>② <b>Compare numbers</b>: more attackers than defenders usually wins it; equal usually doesn’t; more defenders certainly doesn’t.<br>③ <b>Compare values</b>: capture with the <b>cheapest</b> piece first, and at each step ask “is the piece I capture with worth more than what I take?” If a defender is a <b>pawn</b>, capturing with any piece usually loses.') },
    { t: 'h', text: Z('快速判断：不用一步步算的方法', 'Quick judgement: no need to calculate every step') },
    { t: 'plain', html: Z('实战里不用每次都把整串吃子摆出来。先用这<b>两句话</b>判断，九成的情况就够了：<br><br><b>第一句：小吃大，放心拿。</b>用便宜的子吃一个一样贵或更贵的子（兵吃马、马吃车、象吃马），<b>不用数</b>，直接吃：就算被吃回来，你也不亏。<br><br><b>第二句：大吃小，先数人。</b>用贵的子去吃便宜的子（马吃兵、车吃象）时，要同时满足两个条件才能吃：<br>① <b>人比他多</b>（攻击者多于保护者）；<br>② <b>他的保护者里，没有比你第一个吃的子更便宜的</b>（特别是：<b>有兵保护，就别碰</b>）。<br>两个条件都满足，一串吃下来你一定不亏；少一个，就先别吃。',
      'In a game you don’t need to lay out the whole capture sequence every time. These <b>two sentences</b> settle nine cases out of ten:<br><br><b>One: small takes big, just take it.</b> Capturing an equal or more valuable piece with a cheaper one (pawn takes knight, knight takes rook, bishop takes knight) needs <b>no counting</b>: even if it’s recaptured, you don’t lose.<br><br><b>Two: big takes small, count heads first.</b> Capturing a cheaper piece with a more valuable one (knight takes pawn, rook takes bishop) needs both:<br>① <b>more attackers than defenders</b>;<br>② <b>none of his defenders is cheaper than your first capturing piece</b> (above all: <b>if a pawn defends it, leave it</b>).<br>With both, the sequence can’t lose for you; missing one, don’t take yet.') },
    { t: 'key', html: Z('吃子口诀（记住这 8 句）：<br>① <b>小吃大，放心拿</b><br>② <b>大吃小，先数人</b><br>③ <b>人多才能吃，一样多别动</b><br>④ <b>便宜先上，贵的压阵</b><br>⑤ <b>兵来守，别伸手</b><br>⑥ <b>钉住的不算，忙着的不算</b>（被牵制的、超载的子不算保护者）<br>⑦ <b>叠在后面的也算</b>（排成一排的车和后）<br>⑧ <b>一样多：加一个，或拿掉一个</b><br>还有一句给自己：<b>走完数自己</b>：刚走的子，攻击几次、保护几次？',
      'Capture rhymes (8 lines to remember):<br>① <b>Small takes big: just take</b><br>② <b>Big takes small: count first</b><br>③ <b>Take only with more; equal, don’t</b><br>④ <b>Cheapest first, big ones last</b><br>⑤ <b>A pawn defends it? Hands off</b><br>⑥ <b>Pinned doesn’t count, busy doesn’t count</b> (pinned and overloaded pieces aren’t defenders)<br>⑦ <b>Stacked pieces count too</b> (rooks and queen on one line)<br>⑧ <b>Equal: add one, or take one away</b><br>And one for yourself: <b>after you move, count your own</b>: the piece you moved, how many attack it and defend it?') },
    { t: 'p', html: Z('<b>“二二三三”怎么看</b>：只看数字时，<b>2 对 1、3 对 2</b>（攻击多一个）才可能吃；<b>2 对 2、3 对 3</b>（一样多）一般吃不到，因为最后一口是对方的。但数字只是第一步：第二步一定要看价值（口诀 ①②⑤）。', '<b>Reading “2 vs 2, 3 vs 3”</b>: by numbers alone, <b>2 vs 1 or 3 vs 2</b> (one more attacker) may win it; <b>2 vs 2 or 3 vs 3</b> (equal) usually doesn’t, because the last capture is his. But numbers are only step one; step two is always value (rhymes ①②⑤).') },
    {
      t: 'board', title: Z('例 1：攻击 2 次，保护 1 次 → 白赚一个兵', 'Example 1: attacked twice, defended once → White wins a pawn'),
      fen: '3r2k1/5ppp/7b/3p4/8/2N5/P4PPP/3R2K1 w - - 0 1',
      note: Z('d5 兵被白方的 c3 马和 d1 车攻击（2 次），只被黑方的 d8 车保护（1 次）。', 'd5 is attacked by the c3 knight and the d1 rook (twice) and defended only by the d8 rook (once).'),
      marks: { r: ['d5'] },
      moves: [
        ['Nxd5', Z('白马先吃（便宜的子先吃）。现在黑方要不要吃回？', 'The knight takes first (cheapest first). Should Black recapture?'), ['p-count']],
        ['Rxd5', Z('如果黑车吃回马……', 'If the rook takes the knight…')],
        ['Rxd5', Z('……白车再吃黑车。算账：白方给了马（3），得到兵和车（1+5=6），<b>赚 3</b>。所以黑方其实不会吃回，白方白赚一个兵（Stockfish 确认）。', '…the white rook takes the rook. The bill: White gave a knight (3) and got a pawn and a rook (1+5=6), <b>+3</b>. So Black won’t recapture, and White simply wins a pawn (Stockfish agrees).')],
      ],
    },
    {
      t: 'board', title: Z('例 2：攻击 2 次，保护 2 次 → 不能吃', 'Example 2: attacked twice, defended twice → don’t take'),
      fen: '3r2k1/5ppp/5n2/3p4/8/2N5/P4PPP/3R2K1 w - - 0 1',
      note: Z('和例 1 一样，只是黑方多了 f6 马，也保护 d5。现在 2 对 2。', 'Same as Example 1, but the f6 knight also defends d5. Now it’s 2 against 2.'),
      marks: { r: ['d5'] },
      moves: [
        ['Nxd5', Z('白方硬吃……', 'White takes anyway…')],
        ['Nxd5', Z('黑马吃回。白方已经用马（3）换了兵（1），<b>亏 2</b>。', 'The knight recaptures. White has traded a knight (3) for a pawn (1): <b>−2</b>.')],
        ['Rxd5', Z('如果白车继续吃……', 'If the rook goes on…')],
        ['Rxd5', Z('……黑车最后吃。黑方的人“后用完”，所以最后一口是黑方的。白方一共亏了一个马（Stockfish：约 −5）。<b>一样多，就别吃。</b>', '…the black rook makes the last capture. Black’s queue lasted longer, so Black gets the last bite. White is a whole piece down (Stockfish: about −5). <b>Equal numbers: don’t take.</b>')],
      ],
    },
    {
      t: 'board', title: Z('例 3：攻击 2 次，保护 1 次，但保护者是兵 → 还是亏', 'Example 3: attacked twice, defended once, but by a pawn → still a loss'),
      fen: '1n4k1/5ppp/4p2b/3p4/8/1BN5/PP3PPP/6K1 w - - 0 1',
      note: Z('d5 被 c3 马和 b3 象攻击 2 次，只被 e6 兵保护 1 次。数量上白方多，可是……', 'd5 is attacked by the c3 knight and the b3 bishop, and defended only by the e6 pawn. White has more attackers, but…'),
      marks: { r: ['d5'] },
      moves: [
        ['Nxd5', Z('马吃兵……', 'The knight takes…')],
        ['exd5', Z('兵吃回马：便宜的兵换掉了值钱的马。', 'The pawn takes the knight: a cheap pawn for an expensive knight.')],
        ['Bxd5', Z('象再吃兵。算账：白方给了马（3），得到两个兵（2），<b>亏 1</b>（Stockfish：从 −0.2 变成 −2.3）。<b>数量多不够，还要比价值：被兵保护的子最难吃。</b>', 'The bishop takes the pawn. The bill: White gave a knight (3) for two pawns (2): <b>−1</b> (Stockfish: from −0.2 to −2.3). <b>Numbers aren’t enough; compare values. A piece defended by a pawn is the hardest to win.</b>')],
      ],
    },
    {
      t: 'board', title: Z('例 4：被牵制的子不算保护者 → 白赚一个兵', 'Example 4: a pinned piece doesn’t count as a defender → White wins a pawn'),
      fen: '4k3/8/2n5/1B2p3/8/5N1b/8/4K3 w - - 0 1',
      note: Z('e5 兵看起来被 c6 马保护，可是 c6 马被 b5 象<b>牵制</b>在王前面：它一走，王就被将军，所以它不能吃。', 'e5 looks defended by the c6 knight, but the knight is <b>pinned</b> to the king by the b5 bishop: if it moved the king would be in check, so it can’t capture.'),
      marks: { r: ['e5'], g: ['c6'] },
      moves: [
        ['Nxe5', Z('白马吃兵。c6 马不能吃回（那样白象就将军了，这是不合法的着法）。保护者实际上是 0 个，白方赚兵。', 'The knight takes. The c6 knight can’t recapture (it would expose its king to check, which is illegal). There are really zero defenders: White wins the pawn.'), ['pz-pin']],
      ],
    },
    {
      t: 'choice', fen: '3r2k1/5ppp/5n2/3p4/8/2N5/P4PPP/3R2K1 w - - 0 1',
      q: Z('（例 2 的局面）白方攻击 d5 两次，黑方保护两次。白方要怎样才能赢下 d5？', '(Example 2’s position) White attacks d5 twice and Black defends it twice. What would let White win d5?'),
      options: [Z('现在就吃，先下手为强', 'Take now: strike first'), Z('先加第三个攻击者（比如 Bg2–d5 方向的象、e4 兵），或者先赶走 / 换掉 f6 马（一个保护者）', 'First add a third attacker (a bishop on the long diagonal, an e4 pawn), or first chase away / trade the f6 knight (one defender)'), Z('永远赢不了', 'It can never be won')],
      answer: 1,
      explain: Z('数量一样时，有两个办法：<b>多加一个攻击者</b>，或者<b>减少一个保护者</b>（赶走、换掉、牵制它）。这就是“对弱点加压”和“消除保护”。', 'When the numbers are equal there are two ways: <b>add an attacker</b>, or <b>remove a defender</b> (chase it, trade it, pin it). That is “pile up on the weakness” and “remove the defender”.'),
    },
    { t: 'choice', fen: '1n4k1/5ppp/4p2b/3p4/8/1BN5/PP3PPP/6K1 w - - 0 1', q: Z('快速判断：Nxd5 能吃吗？（d5 被 c3 马、b3 象攻击，被 e6 兵保护）', 'Quick check: can White play Nxd5? (d5 is attacked by the c3 knight and b3 bishop, defended by the e6 pawn)'),
      options: [Z('能，攻击 2 次、保护 1 次，人多', 'Yes: two attackers, one defender'), Z('不能：大吃小要两个条件，这里有兵保护（兵来守，别伸手）', 'No: big takes small needs both conditions, and a pawn defends it (hands off)')], answer: 1,
      explain: Z('人数够了，但保护者是兵，比白方第一个吃的马便宜，第二个条件不满足。', 'Enough attackers, but the defender is a pawn, cheaper than the knight: condition two fails.') },
    { t: 'choice', fen: '4k3/8/2n5/1B2p3/8/5N1b/8/4K3 w - - 0 1', q: Z('快速判断：Nxe5 能吃吗？（e5 看起来被 c6 马保护）', 'Quick check: can White play Nxe5? (e5 looks defended by the c6 knight)'),
      options: [Z('不能：1 对 1，大吃小', 'No: one against one, big takes small'), Z('能：c6 马被 b5 象钉住，不算保护者（钉住的不算），所以是 1 对 0', 'Yes: the c6 knight is pinned by the b5 bishop and doesn’t count (pinned doesn’t count), so it’s one against zero')], answer: 1,
      explain: Z('先把“钉住的”扣掉，再数：攻击 1、保护 0，直接吃。', 'Subtract the pinned piece first, then count: one attacker, zero defenders. Take it.') },
    { t: 'choice', fen: '3r2k1/5ppp/7b/3p4/8/2N5/P4PPP/3R2K1 w - - 0 1', q: Z('快速判断：Nxd5 能吃吗？（攻击：c3 马、d1 车；保护：d8 车）', 'Quick check: can White play Nxd5? (attackers: c3 knight, d1 rook; defender: d8 rook)'),
      options: [Z('能：人多（2 对 1），而且他的保护者（车）不比我的马便宜', 'Yes: more attackers (2 vs 1), and his defender (a rook) is not cheaper than my knight'), Z('不能：一样会被吃回来', 'No: it will be taken back')], answer: 0,
      explain: Z('大吃小的两个条件都满足：人多、保护者不比马便宜。所以黑方吃回反而亏，白赚一个兵。', 'Both conditions hold: more attackers, and the defender isn’t cheaper than the knight. Recapturing would cost Black more, so White wins a pawn.') },
    { t: 'h', text: Z('和“数一数”相关的棋理', 'Principles related to counting') },
    ...idea(Z('1. 便宜的子先吃', '1. Capture with the cheapest piece first'), [
      '同一个格子上有好几个子能吃时，先用最便宜的（兵 → 马/象 → 车 → 后）。', '如果对方吃回来，你丢掉的是最便宜的那个，损失最小。', '交换链里每一步都不亏。', '有时候先用贵的子吃能带将军或者威胁，那就要具体算。', '见“没保护的子与困住的子”、“捉双”',
      'When several pieces can capture on a square, use the cheapest first (pawn → knight/bishop → rook → queen).', 'If he recaptures, you lose your cheapest piece: the smallest loss.', 'Each step of the sequence stays sound.', 'Sometimes capturing with a bigger piece first comes with a check or threat; then calculate concretely.', 'See “Hanging & trapped pieces”, “Forks”']),
    ...idea(Z('2. 被兵保护的子最结实', '2. A piece defended by a pawn is the most solid'), [
      '想让一个子（或一个格子）安全，最好用兵保护；想攻击对方的子，先找没有兵保护的。', '兵最便宜：用任何子去吃一个被兵保护的东西，兵吃回来就亏了（例 3）。', '前哨马、强格，都是“有自己的兵保护、对方的兵赶不走”的格子。', '兵只能往前保护斜前方两格；兵推出去以后，后面的格子就没人保护了（变成弱格）。', '见“弱格和强格”',
      'To make a piece or square safe, defend it with a pawn; when attacking, look for pieces with no pawn defence.', 'The pawn is the cheapest: capturing anything a pawn defends loses when the pawn recaptures (Example 3).', 'Outposts and strong squares are exactly squares your pawns defend and his pawns can’t attack.', 'A pawn only defends the two squares diagonally ahead; once pawns advance, the squares behind become weak.', 'See “Weak and strong squares”']),
    ...idea(Z('3. 被牵制的子、超载的子不算保护者', '3. Pinned and overloaded pieces don’t count as defenders'), [
      '数保护者时，把<b>被牵制</b>（一走王就被将军）和<b>超载</b>（同时在保护两样东西）的子扣掉。', '被牵制的子不能离开；超载的子一离开，它保护的另一样东西就丢了。', '能发现“看起来有保护、其实没有”的目标（例 4）。', '牵制的“后面”如果不是王（比如是后），被牵制的子仍然可以走，只是走了会丢后面的子，要算。', '见“牵制与串击”、“引离：把防守者引开”',
      'When counting defenders, subtract <b>pinned</b> pieces (moving would expose the king) and <b>overloaded</b> pieces (already guarding something else).', 'A pinned piece can’t leave; an overloaded one abandons its other job if it does.', 'Finds targets that look defended but aren’t (Example 4).', 'If the piece behind the pin isn’t the king (say, a queen), the pinned piece can still move, at the cost of what’s behind: calculate.', 'See “Pins & skewers”, “Deflection”']),
    ...idea(Z('4. 排成一排的车和后都算（X 光）', '4. Rooks and queens lined up all count (x-ray)'), [
      '同一条直线上叠在一起的两个车（或车和后），都算攻击者 / 保护者，即使后面那个被前面那个挡着。', '前面的子吃完以后，后面的子马上就能在同一条线上吃。', '叠车的威力就是“攻击两次”：把车叠在半开放线上，对着对方的弱兵。', '数的时候别忘了对方也可能有叠在后面的子。', '见“X 光攻击”、“开放直线和第七横线”',
      'Two rooks (or rook and queen) stacked on a file both count as attackers/defenders, even though the front one blocks the back one.', 'Once the front piece has captured, the one behind captures on the same line.', 'That’s the power of doubled rooks: “attack twice” down a half-open file at a weak pawn.', 'Remember he may have pieces stacked behind too.', 'See “X-ray”, “Open files and the seventh rank”']),
    ...idea(Z('5. 一样多时：加一个攻击者，或者去掉一个保护者', '5. Equal numbers: add an attacker or remove a defender'), [
      '攻击和保护一样多时，不要硬吃。要么<b>再加一个攻击者</b>，要么<b>赶走、换掉或牵制一个保护者</b>。', '多出来的那一个，就决定了最后一口是谁的。', '对弱点慢慢加压，对方要用越来越多的子去守，别的地方就空了。', '对方也会加保护者：比谁加得快。加不过时就换个目标。', '见“消除保护：先吃掉保护者”、“让对方难受：先手、限制、预防”',
      'When attackers and defenders are equal, don’t force it. Either <b>add another attacker</b> or <b>chase, trade or pin a defender</b>.', 'The extra unit decides who gets the last capture.', 'Pressure on a weakness ties more and more of his pieces to defence, leaving other places empty.', 'He can add defenders too: it’s a race. If you can’t win it, switch targets.', 'See “Removing the defender”, “Make him uncomfortable”']),
    ...idea(Z('6. 反过来：每一步都检查自己的子', '6. The other way round: check your own pieces every move'), [
      '走完一步之前，问自己：<b>我刚走的子，被攻击几次、保护几次？</b>我原来的子，有没有因为这一步少了一个保护者？', '很多大失误不是算错，而是把子走到了“攻击多于保护”的格子上。', '错题本里“把子走到会被吃的格子”这一类，就是缺这一步。', '要花几秒钟；时间很紧时，至少检查刚走的那个子。', '见“每步三问”',
      'Before finishing a move ask: <b>how many times is the piece I just moved attacked, and defended?</b> Did this move take a defender away from another piece?', 'Many big mistakes aren’t miscalculation but moving a piece to a square where attackers outnumber defenders.', 'The “moved a piece where it could be taken” group in one 1600 student’s notebook is exactly this missing step.', 'It costs a few seconds; in time trouble, at least check the piece you just moved.', 'See “Three questions”']),
  ];

  L.blocks.splice(1, 0, ...blocks);
  L.cards.push(
    [Z('“保护两次”是什么意思？为什么要数？', 'What does “defended twice” mean, and why count?'), Z('有两个子能吃回来。吃子常常是一串轮流吃，谁的子先用完，最后一口就是对方的；数一数就知道这一串吃下来是赚还是亏。', 'Two pieces can recapture. Captures come in sequences; whoever runs out first gives the other side the last capture. Counting tells you whether the whole sequence gains or loses.')],
    [Z('攻击多于保护，就一定能赢下吗？', 'More attackers than defenders: always a win?'), Z('不一定：还要比价值。保护者是兵、或者你先用贵的子吃，可能反而亏。', 'Not always: compare values. If a defender is a pawn, or you capture with an expensive piece first, you may lose.')],
    [Z('吃子的两句话快速判断？', 'The two-sentence quick check for captures?'), Z('小吃大，放心拿；大吃小，先数人：人比他多，而且他的保护者里没有比你第一个吃的子更便宜的（有兵保护就别碰）。', 'Small takes big: just take. Big takes small: count first: more attackers, and no defender cheaper than your first capturer (a pawn defending means hands off).')],
    [Z('哪些子数保护者时要扣掉？', 'Which defenders don’t count?'), Z('被牵制的子、超载的子（同时保护两样东西）。', 'Pinned pieces and overloaded pieces (already guarding something else).')],
  );
  L.fey.ask.push(Z('给爸爸讲：“保护两次”是什么意思？为什么例 3 里攻击 2 次、保护 1 次，白方吃了还是亏？', 'Explain to Dad: what does “defended twice” mean? Why does White still lose in Example 3, with two attackers against one defender?'));
  L.fey.check.push(Z('有两个子能吃回来；因为保护者是兵，马换兵亏了，最后两个兵换一个马还是亏 1 分', 'Two pieces can recapture; the defender is a pawn, so knight-for-pawn loses, and two pawns for a knight is still −1'));
  (window.MAP_WHY = window.MAP_WHY || {})['p-count'] = [Z('保护两次 = 两个子能吃回来', 'Defended twice = two pieces can recapture'), Z('攻击多于保护才能吃；一样多就别吃', 'Capture only with more attackers; equal means don’t'), Z('便宜的子先吃；被兵保护的最结实', 'Cheapest first; pawn-defended is most solid'), Z('被牵制、超载的子不算保护者', 'Pinned and overloaded pieces don’t count')];
})();
