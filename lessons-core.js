/* 双语核心课程：规则（给爸爸）、棋理、开局、盲棋。
 * 每课都有 fey（费曼学习：讲出来）和 cards（复习卡：为什么？）。
 * 文字字段可以是字符串（只有中文）或 {zh, en}。
 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const L = window.LESSONS;

  /* =============================== 规则入门 =============================== */
  L['rules-pieces'] = {
    title: Z(`棋子怎么走`, `How the pieces move`),
    node: Z(`棋子走法`, `Piece moves`),
    oneLine: Z(`6 种棋子，每种只有一条走法规则。记住规则，再记住它“值多少”。`, `Six kinds of pieces, each with one rule. Learn the rule, then learn what each piece is worth.`),
    blocks: [
      { t: 'p', html: Z(`开局时每方 16 个子：1 王、1 后、2 车、2 象、2 马、8 兵。<b>白方先走</b>，双方轮流，每次只走一步。目标是<b>将死</b>对方的王（让它被攻击、又无处可逃）。`, `Each side starts with 16 pieces: 1 king, 1 queen, 2 rooks, 2 bishops, 2 knights, 8 pawns. <b>White moves first</b>, then the sides alternate, one move at a time. The goal is to <b>checkmate</b> the enemy king (attack it so it has no escape).`) },
      { t: 'board', title: Z(`王：每次一格，任何方向`, `King: one square, any direction`), fen: '8/8/8/8/3K4/8/8/8 w - - 0 1', showFrom: 'd4', note: Z(`绿色是王能去的格子。王不能走到被对方攻击的格子上。`, `Green = where the king can go. The king may never step onto an attacked square.`) },
      { t: 'board', title: Z(`后：横、竖、斜，格数不限`, `Queen: straight or diagonal, any distance`), fen: '8/8/8/8/3Q4/8/8/8 w - - 0 1', showFrom: 'd4', note: Z(`后 = 车 + 象，最强的棋子，约值 9 个兵。`, `Queen = rook + bishop. The strongest piece, worth about 9 pawns.`) },
      { t: 'board', title: Z(`车：横、竖，格数不限`, `Rook: straight lines, any distance`), fen: '8/8/8/8/3R4/8/8/8 w - - 0 1', showFrom: 'd4', note: Z(`车约值 5 个兵。不能跳过别的棋子。`, `A rook is worth about 5 pawns. It cannot jump over pieces.`) },
      { t: 'board', title: Z(`象：斜线，格数不限`, `Bishop: diagonals, any distance`), fen: '8/8/8/8/3B4/8/8/8 w - - 0 1', showFrom: 'd4', note: Z(`象一辈子只走一种颜色的格子。约值 3 个兵。`, `A bishop stays on one color forever. Worth about 3 pawns.`) },
      { t: 'board', title: Z(`马：走“日”字，可以跳`, `Knight: an L-shape, and it jumps`), fen: '8/8/8/8/3N4/8/8/8 w - - 0 1', showFrom: 'd4', note: Z(`两格直走 + 一格横走（像汉字“日”的对角）。马是唯一能跳过其他棋子的子。约值 3 个兵。`, `Two squares straight, then one sideways (an "L"). The only piece that jumps over others. Worth about 3 pawns.`) },
      { t: 'board', title: Z(`兵：直走、斜吃`, `Pawn: moves straight, captures diagonally`), fen: '4k3/8/8/8/8/2p1p3/3P4/4K3 w - - 0 1', showFrom: 'd2', note: Z(`兵只能向前。第一次可以走一格或两格（d3、d4）；吃子是<b>斜前方</b>一格（c3、e3 的黑兵）。兵不能后退。`, `Pawns only go forward. On its first move a pawn may go one or two squares (d3, d4). It captures one square <b>diagonally forward</b> (the black pawns on c3, e3). Pawns never move backward.`) },
      { t: 'plain', html: Z(`车像只走直路的卡车，象像只走斜路的人，后两种都会，马像会跳的青蛙，王是行动不便的老国王，兵是只能往前冲的小兵，冲到底就能“升官”。`, `The rook is a truck that only drives straight; the bishop walks only diagonally; the queen can do both; the knight is a frog that hops; the king is an old king who takes one slow step; the pawn is a foot soldier who only marches forward, and gets promoted if it reaches the end.`) },
      { t: 'key', html: Z(`价值（大约）：兵 1 · 马 3 · 象 3 · 车 5 · 后 9 · 王 无价。<br>为什么要记价值？因为<b>交换</b>时要算账：用 3 分的马换 5 分的车，你赚了 2 分。`, `Values (roughly): pawn 1 · knight 3 · bishop 3 · rook 5 · queen 9 · king priceless.<br>Why learn values? For <b>trades</b>: giving a 3-point knight for a 5-point rook earns you 2 points.`) },
      { t: 'board', title: Z(`自己走走看`, `Try it yourself`), fen: START, free: true, note: Z(`点一个棋子，会显示它能去的格子（圆点），再点圆点就走过去。双方轮流走，随便试。`, `Click a piece to see its moves (dots), then click a dot to move. White and Black alternate. Play around.`) },
      { t: 'quiz', title: Z(`小测验：走一步马`, `Quiz: move a knight`), fen: START, prompt: Z(`白方的 g1 马可以跳到哪里？走一步。`, `Where can the g1 knight jump? Make the move.`), answers: ['Nf3', 'Nh3'], ok: Z(`对！马能跳过兵。`, `Right! The knight jumps over the pawns.`), hint: Z(`马走“日”字：从 g1 往前两格再横一格。`, `L-shape: two squares up from g1, then one to the side.`) },
    ],
    fey: {
      ask: [Z(`马和象最大的区别是什么？`, `What is the biggest difference between a knight and a bishop?`), Z(`兵怎么走？怎么吃子？两者有什么不同？`, `How does a pawn move? How does it capture? Why is that unusual?`), Z(`为什么后比车值钱？`, `Why is a queen worth more than a rook?`)],
      check: [Z(`马走日字并且能跳；象只走斜线、只走一种颜色`, `Knight: L-shape and jumps; bishop: diagonals only, one color`), Z(`兵直走、斜吃、不能后退，第一步可走两格`, `Pawn: straight forward, captures diagonally, never back, two squares on its first move`), Z(`后 = 车 + 象，能去的格子最多`, `Queen = rook + bishop, it controls the most squares`)],
      listener: [Z(`让爸爸随便指一个棋子，你说出它怎么走、值几分。`, `Dad points at any piece; you say how it moves and what it is worth.`)],
    },
    cards: [
      [Z(`为什么马被叫作“唯一会跳的子”？这有什么用？`, `Why is the knight "the only jumper", and why does it matter?`), Z(`其他子都会被挡住，马可以跳过去。所以在兵很多、很拥挤的局面里，马特别有用。`, `Every other piece can be blocked; the knight hops over. So in crowded positions full of pawns, knights are especially useful.`)],
      [Z(`棋子的大致价值？`, `Rough piece values?`), Z(`兵1 马3 象3 车5 后9。交换时用它来算账。`, `Pawn 1, knight 3, bishop 3, rook 5, queen 9. Use them to judge trades.`)],
    ],
  };

  L['rules-special'] = {
    title: Z(`特殊走法：王车易位、吃过路兵、升变`, `Special moves: castling, en passant, promotion`),
    node: Z(`特殊走法`, `Special moves`),
    oneLine: Z(`三条特殊规则。最重要的是王车易位：一步棋让王躲进城堡、让车出来。`, `Three special rules. The most important is castling: one move that tucks the king away and brings a rook out.`),
    blocks: [
      { t: 'h', text: Z(`1. 王车易位（Castling）`, `1. Castling`) },
      { t: 'p', html: Z(`王向一个车的方向走<b>两格</b>，那个车跳到王的另一边。这是唯一一次能同时动两个子的走法。<br><b>短易位 O-O</b>（king side）：王 e1→g1，车 h1→f1。王和车之间只有 2 个格子，所以叫“短”。<br><b>长易位 O-O-O</b>（queen side，long castle）：王 e1→c1，车 a1→d1。王和车之间有 3 个格子（b、c、d），所以叫“长”。`, `The king moves <b>two squares</b> toward a rook, and that rook jumps to the king's other side. It is the only move that moves two pieces.<br><b>Short castling O-O</b> (king side): king e1→g1, rook h1→f1. Only 2 squares between king and rook, hence "short".<br><b>Long castling O-O-O</b> (queen side): king e1→c1, rook a1→d1. There are 3 squares between them (b, c, d), hence "long".`) },
      { t: 'board', title: Z(`短易位和长易位`, `Short and long castling`), fen: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1', note: Z(`点 ▶：白方短易位，黑方长易位。`, `Press ▶: White castles short, Black castles long.`), moves: [['O-O', Z(`短易位：王到 g1，车到 f1。`, `Short castling: king to g1, rook to f1.`)], ['O-O-O', Z(`长易位：黑王到 c8，车到 d8。车直接站上了中间的 d 线。`, `Long castling: king to c8, rook to d8. The rook lands right on the central d-file.`)]] },
      { t: 'key', html: Z(`易位的 4 个条件：<br>① 王和这个车<b>都没动过</b>；<br>② 它们之间<b>没有棋子</b>；<br>③ 王<b>现在没被将军</b>；<br>④ 王<b>经过的格子和到达的格子</b>都没被对方攻击。<br>（车被攻击、或者车经过的格子被攻击，都没关系。）`, `4 conditions for castling:<br>① the king and that rook have <b>never moved</b>;<br>② <b>nothing stands</b> between them;<br>③ the king is <b>not in check right now</b>;<br>④ the squares the king <b>passes through and lands on</b> are not attacked.<br>(It is fine if the rook is attacked or passes an attacked square.)`) },
      { t: 'plain', html: Z(`易位像国王搬进城堡、同时把守门的大炮推出来。一步棋做两件事，所以开局时非常划算。`, `Castling is the king moving into his castle while the cannon (rook) rolls out to the front. One move, two jobs, which is why it is such a good deal in the opening.`) },
      { t: 'quiz', title: Z(`小测验：哪边能易位？`, `Quiz: which side can you castle?`), fen: '4kr2/8/8/8/8/8/8/R3K2R w KQ - 0 1', prompt: Z(`黑车控制着 f 线（包括 f1）。白方现在能走哪种易位？走出来。`, `The black rook controls the f-file (including f1). Which castling is legal for White now? Play it.`), answers: ['O-O-O'], ok: Z(`对！短易位时王要经过 f1，而 f1 被黑车攻击，所以不行；长易位可以。`, `Correct! Short castling would take the king through f1, which the rook attacks, so it is illegal. Long castling is fine.`), hint: Z(`先点王，看它能去哪些格子。`, `Click the king and see where it can go.`) },
      { t: 'quiz', title: Z(`小测验：长易位`, `Quiz: castle long`), fen: 'r3k2r/pppq1ppp/2npbn2/4p3/4P3/2NPBN2/PPPQ1PPP/R3K2R w KQkq - 0 1', prompt: Z(`走<b>长易位</b>（O-O-O）：先点王，再点 c1。`, `Castle <b>long</b> (O-O-O): click the king, then c1.`), answers: ['O-O-O'], ok: Z(`王到 c1，车到 d1。`, `King to c1, rook to d1.`), hint: Z(`长易位是往 a1 车那一边。`, `Long castling goes toward the a1 rook.`) },
      { t: 'h', text: Z(`2. 吃过路兵（En passant）`, `2. En passant`) },
      { t: 'board', title: Z(`吃过路兵`, `En passant`), fen: '4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1', note: Z(`白兵在 e5。黑兵从 d7 一步走两格到 d5，“路过”了 d6。`, `White pawn on e5. Black's pawn jumps two squares d7→d5, passing through d6.`), moves: [['d5', Z(`黑兵走两格，停在白兵旁边。`, `Black's pawn moves two squares and lands beside White's pawn.`)], ['exd6', Z(`白兵可以像它只走了一格那样，斜吃到 d6，把 d5 的兵拿掉。这个权利<b>只有紧接着的这一步</b>有效。`, `White may capture as if it had moved only one square: exd6, removing the d5 pawn. This is allowed <b>only on the very next move</b>.`)]] },
      { t: 'h', text: Z(`3. 升变（Promotion）`, `3. Promotion`) },
      { t: 'board', title: Z(`兵升变`, `Promotion`), fen: '4k3/1P6/8/8/8/8/8/4K3 w - - 0 1', note: Z(`兵走到对方底线时，必须马上变成后、车、象或马（几乎都选后）。`, `A pawn that reaches the last rank must become a queen, rook, bishop or knight (almost always a queen).`), moves: [['b8=Q+', Z(`b 兵升变成后，还顺便将军。`, `The pawn becomes a queen, with check.`)]] },
    ],
    fey: {
      ask: [Z(`长易位和短易位有什么区别？为什么叫“长”？`, `What is the difference between long and short castling? Why "long"?`), Z(`什么情况下不能易位？`, `When are you not allowed to castle?`), Z(`为什么开局要尽快易位？`, `Why castle early?`)],
      check: [Z(`短：王到 g 线；长：王到 c 线，中间格子多一个`, `Short: king to g-file; long: king to c-file, one more square between`), Z(`王/车动过、中间有子、正被将军、王经过的格子被攻击 → 不能`, `Can't if king/rook moved, pieces between, in check, or king passes an attacked square`), Z(`一步两用：王安全 + 车出来`, `One move, two jobs: king safe + rook developed`)],
      listener: [Z(`爸爸问：“王被将军时能不能用易位逃跑？”（不能！）`, `Dad asks: "Can you escape check by castling?" (No!)`)],
    },
    cards: [
      [Z(`长易位 O-O-O 的王和车各到哪里？`, `In O-O-O, where do the king and rook go?`), Z(`白王 e1→c1，车 a1→d1（黑方：e8→c8，a8→d8）。`, `White king e1→c1, rook a1→d1 (Black: e8→c8, a8→d8).`)],
      [Z(`易位的 4 个条件？`, `The 4 conditions for castling?`), Z(`王车没动过；中间无子；没被将军；王经过/到达的格子不被攻击。`, `King and rook unmoved; nothing between; not in check; king doesn't pass through or land on an attacked square.`)],
      [Z(`吃过路兵什么时候可以吃？`, `When can you capture en passant?`), Z(`对方的兵一步走两格、停在你的兵旁边后，你<b>紧接着的下一步</b>可以吃。`, `Only on the move <b>immediately after</b> an enemy pawn jumps two squares and lands beside your pawn.`)],
    ],
  };

  L['rules-end'] = {
    title: Z(`将军、将杀、逼和`, `Check, checkmate, stalemate`),
    node: Z(`胜负与和棋`, `Win & draw`),
    oneLine: Z(`王被攻击叫将军；逃不掉叫将杀（输）；没被攻击却无路可走叫逼和（和棋）。`, `King attacked = check; no escape = checkmate (loss); not attacked but no legal move = stalemate (draw).`),
    blocks: [
      { t: 'key', html: Z(`被将军时只有 3 种解法：<br>① <b>走开</b>：王走到安全的格子；<br>② <b>吃掉</b>：吃掉正在将军的子；<br>③ <b>挡住</b>：在中间放一个子（对马的将军不能挡）。<br>三种都做不到 → <b>将杀</b>，输棋。`, `When in check there are only 3 answers:<br>① <b>Move</b> the king to a safe square;<br>② <b>Capture</b> the checking piece;<br>③ <b>Block</b> by putting a piece in between (impossible against a knight).<br>If none works → <b>checkmate</b>, game over.`) },
      { t: 'board', title: Z(`底线将杀`, `Back-rank mate`), fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1', note: Z(`黑王被自己的三个兵堵住了。`, `Black's king is boxed in by its own pawns.`), moves: [['Ra8#', Z(`车到 a8 将军。王走不开（兵挡着）、吃不掉、也挡不住：将杀！`, `Ra8 check. The king can't move (its pawns), can't capture, can't block: checkmate!`)]] },
      { t: 'board', title: Z(`逼和：和棋`, `Stalemate: a draw`), fen: '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1', note: Z(`轮到黑走。黑王没有被将军，但 g8、g7、h7 都被攻击，它一步也走不了，黑方也没有其他棋子。这叫<b>逼和</b>，算和棋！白方多一个后却没赢。`, `Black to move. The king is NOT in check, but g8, g7 and h7 are all attacked, so it cannot move, and Black has no other pieces. That is <b>stalemate</b>, a draw! White was a whole queen up and did not win.`), marks: { r: ['g8', 'g7', 'h7'] } },
      { t: 'p', html: Z(`其他和棋：双方都没有足够的子力将杀（比如只剩两个王）；同一局面出现 3 次；连续 50 回合没有吃子也没有动兵；双方同意和棋。`, `Other draws: neither side has enough material to mate (e.g. only kings left); the same position occurs 3 times; 50 moves in a row with no capture and no pawn move; or both players agree.`) },
      { t: 'quiz', title: Z(`小测验：一步将杀`, `Quiz: mate in one`), fen: 'k7/8/1K6/8/8/8/7Q/8 w - - 0 1', prompt: Z(`白先，一步将杀黑王。`, `White to move: checkmate in one.`), answers: 'mate', ok: Z(`将杀！白王挡住了 a7、b7，后负责将军。`, `Checkmate! White's king covers a7 and b7, the queen gives check.`), hint: Z(`白王已经控制了 a7、b7。后需要从远处攻击第 8 横线。`, `The white king already covers a7 and b7. The queen must attack the 8th rank.`) },
    ],
    fey: {
      ask: [Z(`将杀和逼和有什么区别？`, `What is the difference between checkmate and stalemate?`), Z(`被将军时有哪三种解法？`, `What are the three ways to get out of check?`)],
      check: [Z(`将杀：被将军且无解 → 输`, `Checkmate: in check with no escape → loss`), Z(`逼和：没被将军但无路可走 → 和`, `Stalemate: not in check but no legal move → draw`), Z(`走开、吃掉、挡住`, `Move, capture, block`)],
      listener: [Z(`爸爸问：“快赢的时候要注意什么？”（别把对方逼和！）`, `Dad asks: "What should you watch out for when you're winning?" (Don't stalemate!)`)],
    },
    cards: [
      [Z(`被将军的三种解法？`, `Three ways out of check?`), Z(`走开、吃掉、挡住（马的将军挡不住）。`, `Move away, capture, block (a knight's check can't be blocked).`)],
      [Z(`逼和是什么？结果是？`, `What is stalemate, and what is the result?`), Z(`轮到走棋的一方没被将军、却没有合法着法。和棋。`, `The side to move is not in check but has no legal move. A draw.`)],
    ],
  };

  /* notation 课改成双语版（覆盖旧版） */
  L.notation = {
    title: Z(`怎样看棋谱和符号`, `Reading chess notation`),
    node: Z(`棋谱`, `Notation`),
    oneLine: Z(`棋谱 = 棋子字母 + 目标格子。学会它，书上的每一步你都能摆出来。`, `Notation = piece letter + destination square. With it you can replay any game from a book.`),
    blocks: [
      { t: 'p', html: Z(`竖线叫<b>直线</b>（a–h，从白方左手边开始），横线叫<b>横线</b>（1–8，白方在 1、2 横线）。直线字母 + 横线数字 = 格子名字，例如 <b>e4</b>。`, `Columns are <b>files</b> (a–h, starting at White's left), rows are <b>ranks</b> (1–8, White starts on ranks 1–2). File letter + rank number = square name, e.g. <b>e4</b>.`) },
      { t: 'plain', html: Z(`像电影院座位：“e 列 4 排”。`, `Like a cinema seat: "row 4, seat e".`) },
      { t: 'p', html: Z(`<table class="tbl"><tr><th>字母</th><th>棋子</th></tr><tr><td>K</td><td>王</td></tr><tr><td>Q</td><td>后</td></tr><tr><td>R</td><td>车</td></tr><tr><td>B</td><td>象</td></tr><tr><td>N</td><td>马</td></tr><tr><td>（不写）</td><td>兵</td></tr></table><b>Nf3</b> 马到 f3；<b>Bxb5</b> 象吃 b5（x = 吃）；<b>exd5</b> e 兵吃 d5；<b>O-O</b> 短易位；<b>O-O-O</b> 长易位；<b>e8=Q</b> 升变成后；<b>+</b> 将军；<b>#</b> 将杀。<br><b>1.e4 e5</b> = 第 1 回合白走 e4、黑走 e5；只写黑方一步时写 <b>1...e5</b>。`, `<table class="tbl"><tr><th>Letter</th><th>Piece</th></tr><tr><td>K</td><td>King</td></tr><tr><td>Q</td><td>Queen</td></tr><tr><td>R</td><td>Rook</td></tr><tr><td>B</td><td>Bishop</td></tr><tr><td>N</td><td>Knight</td></tr><tr><td>(none)</td><td>Pawn</td></tr></table><b>Nf3</b> knight to f3; <b>Bxb5</b> bishop captures on b5 (x = captures); <b>exd5</b> e-pawn captures on d5; <b>O-O</b> short castle; <b>O-O-O</b> long castle; <b>e8=Q</b> promotes to a queen; <b>+</b> check; <b>#</b> mate.<br><b>1.e4 e5</b> = move 1, White plays e4, Black e5; a Black move alone is written <b>1...e5</b>.`) },
      { t: 'board', title: Z(`跟着棋谱摆一遍`, `Follow the notation`), fen: START, note: Z(`点 ▶ 一步步看每个写法的意思。`, `Press ▶ to see what each move's notation means.`), moves: [['e4', Z(`没有字母 → 兵走到 e4。`, `No letter → a pawn goes to e4.`)], ['e5', ''], ['Nf3', Z(`N = 马，到 f3。`, `N = knight, to f3.`)], ['Nc6', ''], ['Bb5', Z(`B = 象，到 b5。`, `B = bishop, to b5.`)], ['a6', ''], ['Bxc6', Z(`x = 吃：象吃掉 c6 的马。`, `x = captures: the bishop takes the knight on c6.`)], ['dxc6', Z(`d 线的兵吃回来。`, `The d-pawn recaptures.`)], ['O-O', Z(`短易位。`, `Short castling.`)]] },
      { t: 'quiz', title: Z(`小测验：摆出 1.d4`, `Quiz: play 1.d4`), fen: START, prompt: Z(`走出 <b>d4</b>。`, `Play <b>d4</b>.`), answers: ['d4'], ok: Z(`对：没有字母就是兵。`, `Right: no letter means a pawn.`), hint: Z(`没有字母 → 是兵。哪个兵能到 d4？`, `No letter → a pawn. Which pawn can reach d4?`) },
      { t: 'p', html: Z(`书中符号：<b>!</b> 好棋 · <b>!!</b> 妙着 · <b>?</b> 错误 · <b>??</b> 大错 · <b>!?</b> 值得注意 · <b>?!</b> 有疑问 · <b>=</b> 均势 · <b>±</b> 白稍优 · <b>∓</b> 黑稍优 · <b>+−</b> 白胜势 · <b>−+</b> 黑胜势。`, `Book symbols: <b>!</b> good · <b>!!</b> brilliant · <b>?</b> mistake · <b>??</b> blunder · <b>!?</b> interesting · <b>?!</b> dubious · <b>=</b> equal · <b>±</b> White better · <b>∓</b> Black better · <b>+−</b> White winning · <b>−+</b> Black winning.`) },
    ],
    fey: {
      ask: [Z(`“Bxe5+” 是什么意思？`, `What does "Bxe5+" mean?`)],
      check: [Z(`象吃掉 e5 的子，并且将军`, `Bishop captures on e5, giving check`)],
      listener: [Z(`让爸爸念一步棋谱，你在棋盘上摆出来。`, `Dad reads a move aloud; you play it on the board.`)],
    },
    cards: [[Z(`O-O 和 O-O-O 分别是什么？`, `What are O-O and O-O-O?`), Z(`短易位和长易位。`, `Short and long castling.`)]],
  };

  /* =============================== 棋理 · 开局原则 =============================== */
  L['p-center'] = {
    title: Z(`控制中心`, `Control the center`),
    node: Z(`控制中心`, `Center`),
    oneLine: Z(`中心四格（d4、e4、d5、e5）是棋盘的十字路口：谁控制中心，谁的棋子更有力量、行动更快。`, `The four center squares (d4, e4, d5, e5) are the crossroads of the board: whoever controls them has stronger, faster pieces.`),
    blocks: [
      { t: 'h', text: Z(`为什么？拆成三个“因为”`, `Why? Three reasons`) },
      { t: 'p', html: Z(`<b>因为①：棋子在中心能去的格子更多。</b>同一匹马，放在中心控制 8 个格子，放在角落只有 2 个。`, `<b>Reason 1: pieces in the center reach more squares.</b> The same knight controls 8 squares in the center but only 2 in the corner.`) },
      { t: 'board', title: Z(`中心的马：8 个格子`, `Centralized knight: 8 squares`), fen: '8/8/8/8/3N4/8/8/8 w - - 0 1', showFrom: 'd4', note: Z(`马在 d4 控制 8 格。`, `A knight on d4 controls 8 squares.`) },
      { t: 'board', title: Z(`角落的马：2 个格子`, `Knight in the corner: 2 squares`), fen: '8/8/8/8/8/8/8/N7 w - - 0 1', showFrom: 'a1', note: Z(`马在 a1 只控制 2 格。俗话说“马在边上，愁死对方”是反话，原话是“<b>马在边上，前途渺茫</b>”。`, `On a1 the knight controls only 2. As the saying goes: "<b>A knight on the rim is dim.</b>"`) },
      { t: 'p', html: Z(`<b>因为②：中心离哪里都近。</b>战斗可能发生在王翼，也可能在后翼，站在中心的子两边都能很快赶到。<br><b>因为③：中心的兵能占空间、赶走对方的子。</b>兵最便宜，被兵攻击的马或象必须走开，等于对方白白浪费一步。`, `<b>Reason 2: the center is close to everything.</b> The fight may break out on either wing; central pieces reach both quickly.<br><b>Reason 3: central pawns grab space and kick enemy pieces.</b> Pawns are the cheapest units; a knight attacked by a pawn must move, so the opponent loses time.`) },
      { t: 'plain', html: Z(`中心像城市的市中心十字路口：开店开在这里，四面八方的客人都能很快到；开在郊区角落，没人来。棋子也一样。`, `The center is like downtown: a shop at the main crossroads gets customers from every direction; a shop in a far corner gets nobody. Pieces are the same.`) },
      { t: 'board', title: Z(`反面例子：不管中心`, `Bad example: ignoring the center`), fen: START, note: Z(`白方走了两步边兵，黑方占领中心。`, `White plays two edge-pawn moves; Black takes the center.`), moves: [['a4', Z(`边兵，对中心毫无作用。`, `An edge pawn: does nothing for the center.`)], ['e5', Z(`黑兵占中心。`, `Black occupies the center.`)], ['h4', Z(`又一步没用的棋。`, `Another useless move.`)], ['d5', Z(`黑方两个兵并排站在中心，叫“兵中心”。白方的马如果出到 c3 或 f3，很快会被 …d4 或 …e4 赶走。`, `Black now has two pawns side by side in the center (a "pawn center"). If White develops a knight to c3 or f3, it can be kicked by …d4 or …e4.`)]] },
      { t: 'key', html: Z(`控制中心有两种方法：<br>① <b>用兵占领</b>：e4、d4（黑方 e5、d5）；<br>② <b>用子瞄准</b>：马到 f3/c3，象瞄向中心，即使没站在中心，也在“管”中心。<br>开局第一步 1.e4 或 1.d4 就是在抢中心。`, `Two ways to control the center:<br>① <b>Occupy</b> it with pawns: e4, d4 (Black: e5, d5);<br>② <b>Aim</b> pieces at it: knights to f3/c3, bishops pointing at the center. They "control" it without standing on it.<br>1.e4 or 1.d4 on move one is already a fight for the center.`) },
      { t: 'tip', html: Z(`对手如果不占中心（比如乱走边兵），别跟着乱走：<b>你就大胆把 e4、d4 都占上</b>，再出子。中心多一个兵 = 空间多、子更活。`, `If your opponent ignores the center (random edge moves), don't copy them: <b>grab both e4 and d4</b>, then develop. An extra central pawn = more space and more active pieces.`) },
    ],
    fey: {
      ask: [Z(`为什么马放在中心比放在边上好？用一个数字说明。`, `Why is a knight better in the center than on the edge? Use a number.`), Z(`控制中心有哪两种方法？`, `What are the two ways to control the center?`), Z(`为什么用兵去赶对方的马很划算？`, `Why is kicking a knight with a pawn a good deal?`)],
      check: [Z(`中心的马控制 8 格，角落只有 2 格`, `Center knight: 8 squares; corner: 2`), Z(`中心离两翼都近，哪边打仗都赶得到`, `The center is close to both wings`), Z(`兵占中心能赶走对方的子，让对方浪费步数`, `Central pawns kick enemy pieces and waste their time`), Z(`可以用兵占，也可以用子瞄`, `Occupy with pawns or aim with pieces`)],
      listener: [Z(`爸爸问：“那为什么不先把旁边的兵推上去？”你要能回答。`, `Dad asks: "Why not push the side pawns first?" You should be able to answer.`)],
    },
    cards: [
      [Z(`为什么要控制中心？（三点）`, `Why control the center? (3 reasons)`), Z(`① 中心的子控制的格子多；② 离两翼都近；③ 中心兵能占空间、赶走对方的子。`, `① central pieces control more squares; ② they're close to both wings; ③ central pawns gain space and kick enemy pieces.`)],
      [Z(`“马在边上”怎么样？为什么？`, `"A knight on the rim is…"? Why?`), Z(`前途渺茫（dim）：边上的马能去的格子少一半以上。`, `…dim: an edge knight has less than half the squares of a central one.`)],
    ],
  };

  L['p-develop'] = {
    title: Z(`快速出子`, `Develop quickly`),
    node: Z(`快速出子`, `Development`),
    oneLine: Z(`开局的每一步都尽量让一个新的子（马、象）参加战斗。没出来的子等于不存在。`, `In the opening, each move should bring a new piece (knight or bishop) into play. A piece still at home might as well not exist.`),
    blocks: [
      { t: 'h', text: Z(`为什么？`, `Why?`) },
      { t: 'p', html: Z(`<b>因为①：下棋就是比“兵力”。</b>在打仗的地方，谁参战的子多，谁就赢。待在家里的子帮不上忙。<br><b>因为②：一步棋只能动一个子。</b>“步数”（又叫<b>先手、tempo</b>）是开局最宝贵的资源。浪费一步，对方就多一个子出来。<br><b>因为③：子出来了，才能易位、才能连接双车。</b>`, `<b>Reason 1: chess is a battle of forces.</b> Where the fight happens, the side with more pieces involved wins. Pieces at home don't help.<br><b>Reason 2: each move moves only one piece.</b> Moves (called <b>tempo</b>) are the most valuable resource in the opening. Waste one and your opponent gets an extra piece out.<br><b>Reason 3: only once pieces are out can you castle and connect your rooks.</b>`) },
      { t: 'plain', html: Z(`像两队打篮球：一队 5 个人都上场，另一队有 3 个人还坐在板凳上换鞋。不用看技术，人数就决定了结果。`, `Like basketball: one team has all 5 players on court, the other still has 3 on the bench tying their shoes. Skill hardly matters; numbers decide.`) },
      { t: 'board', title: Z(`数一数：谁出子多？`, `Count: who has developed more?`), fen: START, note: Z(`黑方走了两步“没出子”的兵步，看看结果。`, `Black plays two pawn moves that develop nothing. Watch what happens.`), moves: [['e4', ''], ['e5', ''], ['Nf3', Z(`出子，同时攻击 e5 兵。`, `Develops and attacks e5.`), ['p-develop']], ['Nc6', Z(`出子，保护 e5。`, `Develops and defends e5.`)], ['Bc4', Z(`出子，瞄准 f7。`, `Develops, aiming at f7.`)], ['a6', Z(`没出子。`, `Develops nothing.`)], ['Nc3', ''], ['h6', Z(`又没出子。`, `Develops nothing again.`)], ['d4', Z(`白方 3 个子已经出来，马上要易位并打开中心；黑方只有 1 个马出来。中心一打开，黑王还在 e8，很危险。`, `White has 3 pieces out and is about to castle and open the center; Black has 1 knight out. Once the center opens, Black's king on e8 is in danger.`), ['p-center']]] },
      { t: 'key', html: Z(`开局清单（大约前 10 步）：<br>① 两个马、两个象都出来（通常<b>先马后象</b>：马的好位置比较固定，象要看兵的位置再决定）；<br>② 易位；<br>③ 后往前挪一格，让两个车连起来（“连车”）；<br>④ 不要挡住自己的兵和其他子的路（比如别把象放在 d3 挡住 d 兵）。`, `Opening checklist (roughly the first 10 moves):<br>① both knights and both bishops out (usually <b>knights before bishops</b>: a knight's best square is clear early; a bishop's depends on the pawns);<br>② castle;<br>③ move the queen up one square so the rooks see each other ("connect the rooks");<br>④ don't block your own pawns or pieces (e.g. a bishop on d3 blocking the d-pawn).`) },
      { t: 'tip', html: Z(`在 chess.com 复盘时，每盘棋看一眼第 10 步：<b>我出了几个子？对方出了几个？我易位了吗？</b>如果总是比对方少，问题就在开局。`, `When reviewing on chess.com, check move 10 of every game: <b>how many pieces did I develop? How many did they? Did I castle?</b> If you're always behind, the problem is your opening.`) },
    ],
    fey: {
      ask: [Z(`为什么说“没出来的子等于不存在”？`, `Why is an undeveloped piece "as good as missing"?`), Z(`什么叫“先手 / tempo”？为什么宝贵？`, `What is a tempo, and why is it valuable?`), Z(`为什么一般先出马、后出象？`, `Why knights before bishops, usually?`)],
      check: [Z(`战斗看参战子力的多少`, `Fights are won by the number of pieces involved`), Z(`一步只能动一个子，浪费一步对方就多出一个子`, `One move = one piece; a wasted move gives the opponent an extra piece`), Z(`马的好位置固定，象要看兵形`, `A knight's best square is clear; a bishop's depends on pawns`), Z(`目标：马象出来、易位、连车`, `Goal: minor pieces out, castle, connect rooks`)],
      listener: [Z(`用“篮球人数”的比喻讲给爸爸听，再问他：“如果你是教练，会让队员坐在板凳上吗？”`, `Explain using the basketball analogy, then ask Dad: "If you were the coach, would you leave players on the bench?"`)],
    },
    cards: [
      [Z(`开局前 10 步的清单？`, `The opening checklist for the first ~10 moves?`), Z(`马象出来、易位、连车；别挡路，别浪费步数。`, `Minor pieces out, castle, connect rooks; don't block, don't waste moves.`)],
      [Z(`为什么要快速出子？`, `Why develop quickly?`), Z(`战斗看参战的子多少；一步只能动一个子，步数宝贵；出子后才能易位连车。`, `Fights depend on how many pieces take part; each move moves one piece so tempo is precious; development enables castling and connected rooks.`)],
    ],
  };

  L['p-king'] = {
    title: Z(`王的安全与易位`, `King safety & castling`),
    node: Z(`王的安全`, `King safety`),
    oneLine: Z(`中局里，留在中心的王最危险。开局要尽早易位，把王藏进“城堡”。`, `In the middlegame, a king left in the center is in the most danger. Castle early and tuck it into its "castle".`),
    blocks: [
      { t: 'h', text: Z(`为什么王不能留在中心？`, `Why not leave the king in the center?`) },
      { t: 'p', html: Z(`<b>因为①：中心的直线（d 线、e 线）最先被打开。</b>中心兵一换掉，对方的车和后就能沿着直线直接冲向 e1/e8。<br><b>因为②：易位一步两用。</b>王躲进角落，同时车从角落出来，靠近中心。<br><b>因为③：易位后两个车能连起来</b>，互相保护，一起控制开放线。`, `<b>Reason 1: the central files (d and e) open first.</b> Once central pawns are traded, enemy rooks and queen charge straight at e1/e8.<br><b>Reason 2: castling does two jobs.</b> The king hides in the corner and the rook comes toward the center.<br><b>Reason 3: after castling the rooks connect</b>, protecting each other and controlling open files together.`) },
      { t: 'board', title: Z(`王留在中心的惩罚（列加尔杀法）`, `Punishing a king in the center (Légal's mate)`), fen: START, note: Z(`一个经典短局。黑方出子慢、王在 e8，白方用弃后打开局面。`, `A classic miniature. Black develops slowly with the king on e8, and White sacrifices the queen to break through.`), moves: [['e4', ''], ['e5', ''], ['Nf3', ''], ['d6', ''], ['Bc4', Z(`象瞄准 f7：f7 只有黑王保护，是黑方最弱的格子。`, `The bishop aims at f7, defended only by the king: Black's weakest square.`)], ['Bg4', Z(`黑象牵制白马（马走开，白后就被吃）。`, `Black's bishop pins the knight (if it moves, the queen falls).`)], ['Nc3', ''], ['g6', Z(`浪费一步，没出子。`, `A wasted move; no development.`), ['p-develop']], ['Nxe5', Z(`惊人！马走开，把后送给对方。`, `Shock! The knight moves away, offering the queen.`)], ['Bxd1', Z(`黑方贪吃后……`, `Black greedily takes the queen…`)], ['Bxf7+', Z(`象吃 f7 将军。`, `Bishop takes f7 with check.`)], ['Ke7', Z(`王只能走到 e7。`, `The king's only move is e7.`)], ['Nd5#', Z(`将杀！黑王被自己没出来的子困住。三个小子打败了一个后，因为它们都在战斗，黑方的子都还在家。`, `Checkmate! Black's king is trapped by its own undeveloped pieces. Three minor pieces beat a queen because they were all in the fight, and Black's pieces were all at home.`), ['p-king']]] },
      { t: 'key', html: Z(`<b>短易位</b>（O-O）：只需出 2 个子（马、象）就能走，更快、王更安全，<b>大多数时候用它</b>。<br><b>长易位</b>（O-O-O）：要出 3 个子（马、象、后），王在 c1 稍微暴露（a2 兵没人保护），但车直接到 d1 中心线，更有攻击性。常用于双方<b>异侧易位</b>、互相用兵冲击对方王的对攻局面。（详细比较见下一课“长易位还是短易位？”）<br>易位后：<b>别随便推王前面的兵</b>（f、g、h 兵），因为兵不能后退，推出去就留下空洞。`, `<b>Short castling</b> (O-O): needs only 2 pieces developed (knight, bishop); faster and safer. <b>Use it most of the time.</b><br><b>Long castling</b> (O-O-O): needs 3 pieces (knight, bishop, queen); the king on c1 is a bit exposed (a2 unprotected), but the rook lands on the central d-file, so it is more aggressive. Common when the sides castle on <b>opposite wings</b> and storm each other with pawns. (Full comparison in the next lesson, "Castle long or short?".)<br>After castling: <b>don't push the pawns in front of your king</b> (f, g, h) carelessly. Pawns can't go back, and every push leaves holes.`) },
      { t: 'quiz', title: Z(`小测验：按原则走`, `Quiz: follow the principle`), fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 1 5', prompt: Z(`白方的马和象已经出来了。按照本课的原则，现在最该做什么？走出来。`, `White's knight and bishop are out. Following this lesson's principle, what should White do now? Play it.`), answers: ['O-O'], ok: Z(`对！王躲进城堡，车也出来了。`, `Yes! The king is safe and the rook comes into play.`), hint: Z(`王还在 e1……`, `The king is still on e1…`) },
    ],
    fey: {
      ask: [Z(`为什么中局里王不能留在中心？`, `Why must the king not stay in the center in the middlegame?`), Z(`长易位和短易位，各有什么好处和坏处？`, `Pros and cons of long vs short castling?`), Z(`易位后为什么不要乱推王前的兵？`, `After castling, why not push the pawns in front of your king?`)],
      check: [Z(`中心直线最先打开，车后会冲过来`, `Central files open first; rooks and queen come charging`), Z(`易位一步两用：王安全 + 车出来`, `Castling: king safe + rook out`), Z(`短：快、安全；长：车上中线、更攻击，但王稍暴露`, `Short: fast & safe; long: rook to center, aggressive, king a bit exposed`), Z(`兵不能后退，推了就留空洞`, `Pawns can't go back; pushes leave holes`)],
      listener: [Z(`给爸爸摆一遍列加尔杀法，讲清楚：为什么白方送后还能赢？`, `Show Dad Légal's mate and explain: how could White give up the queen and still win?`)],
    },
    cards: [
      [Z(`为什么要尽早易位？`, `Why castle early?`), Z(`中心线最先打开，王在中心危险；易位一步两用；易位后车能连起来。`, `Central files open first so a central king is in danger; castling does two jobs; rooks connect afterward.`)],
      [Z(`什么时候考虑长易位？`, `When to consider long castling?`), Z(`后已出动、想让车直接到 d 线、准备异侧易位对攻时。`, `When the queen is out, you want the rook on d1 at once, and you're ready for an opposite-side attack.`)],
      [Z(`列加尔杀法说明了什么？`, `What does Légal's mate teach?`), Z(`出子比子力更重要：三个参战的小子打败了没出来的一整支军队，贪吃后的一方被将杀。`, `Development beats material: three active minor pieces beat an undeveloped army; the greedy side got mated.`)],
    ],
  };

  L['p-tempo'] = {
    title: Z(`不浪费步数`, `Don't waste moves`),
    node: Z(`不浪费步数`, `Tempo`),
    oneLine: Z(`开局里三种最常见的浪费：过早出后、同一个子走好几次、贪吃兵。`, `The three most common ways to waste time in the opening: bringing the queen out early, moving one piece many times, and grabbing pawns.`),
    blocks: [
      { t: 'h', text: Z(`为什么过早出后不好？`, `Why is an early queen bad?`) },
      { t: 'p', html: Z(`后最值钱（9 分）。它一出来，对方就用便宜的马、象、兵去攻击它，<b>每攻击一次都是在出子</b>，而你的后只能一次次逃跑。结果：对方出子越来越多，你一直在走后。`, `The queen is the most valuable piece (9). Once it comes out, the opponent attacks it with cheap knights, bishops and pawns, <b>developing with every attack</b>, while your queen keeps running away. Result: they keep developing, you keep moving the queen.`) },
      { t: 'plain', html: Z(`像派国王的保镖队长一个人冲到敌营：敌人随便派个小兵过去追，他就得跑。小兵都上前线了，队长还在到处躲。`, `It's like sending your best general alone into enemy territory: any private can chase him, so he runs, and meanwhile the enemy's whole army marches forward.`) },
      { t: 'board', title: Z(`早出后被“先手出子”`, `Early queen, punished by gaining tempo`), fen: START, note: Z(`白方很早出后，想走“四步杀”（学者杀）。看黑方怎么一边防守、一边出子。`, `White brings the queen out early, hoping for Scholar's Mate. Watch Black defend while developing.`), moves: [['e4', ''], ['e5', ''], ['Qh5', Z(`后过早出来，威胁 Qxe5+ 和 Bc4 后的 Qxf7#。`, `The queen comes out early, threatening Qxe5+ and, after Bc4, Qxf7#.`)], ['Nc6', Z(`出子 + 保护 e5。`, `Develops and guards e5.`), ['p-develop']], ['Bc4', Z(`威胁 Qxf7# 将杀！`, `Threatens Qxf7# mate!`)], ['g6', Z(`挡住后的斜线，同时攻击白后。`, `Blocks the queen's diagonal and attacks the queen.`)], ['Qf3', Z(`后第二次走动，又威胁 f7。`, `The queen's second move, again eyeing f7.`)], ['Nf6', Z(`出子并挡住 f 线，f7 安全了。`, `Develops and blocks the f-file; f7 is safe.`), ['p-develop']], ['Ne2', ''], ['Bg7', Z(`黑方马、马、象都出来了，马上就能易位；白后走了 2 次，还挡住了 g1 马最好的格子 f3。黑方很舒服。`, `Black has two knights and a bishop out and can castle next. White's queen has moved twice and is sitting on f3, the knight's best square. Black is comfortable.`), ['p-tempo']]] },
      { t: 'quiz', title: Z(`小测验：挡住学者杀`, `Quiz: stop Scholar's Mate`), fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', prompt: Z(`黑先。白方威胁 Qxf7# 将杀。走一步挡住它。`, `Black to move. White threatens Qxf7# checkmate. Stop it.`), answers: ['g6', 'Qe7', 'Qf6'], ok: Z(`守住了！最好的是 …g6：既挡住威胁，又攻击白后（带先手）。`, `Defended! The best is …g6: it blocks the threat and attacks the queen (with tempo).`), hint: Z(`f7 被后和象一起攻击。要么挡住后的斜线，要么多保护 f7 一次。`, `f7 is attacked by queen and bishop. Either block the queen's diagonal or defend f7 once more.`) },
      { t: 'key', html: Z(`三条“不浪费”：<br>① <b>后不要过早出动</b>（先出马象）；<br>② <b>同一个子不要连走好几次</b>，除非吃子或者有很好的理由；<br>③ <b>不要贪吃边上的兵</b>，特别是用后去吃：吃一个兵往往要花两三步，对方趁机出子攻王。<br>反过来：<b>对方犯这些错时，用“带威胁的出子”惩罚他</b>，每攻击他的后一次，你就多出一个子。`, `Three rules for not wasting time:<br>① <b>don't bring the queen out early</b> (knights and bishops first);<br>② <b>don't move the same piece over and over</b> unless capturing or for a very good reason;<br>③ <b>don't grab edge pawns</b>, especially with the queen: it often costs two or three moves while the opponent develops and attacks.<br>And the flip side: <b>when the opponent does these things, punish them by developing with threats.</b> Each attack on their queen is a free developing move for you.`) },
    ],
    fey: {
      ask: [Z(`为什么早出后反而会吃亏？讲出“先手”的道理。`, `Why does an early queen backfire? Explain using tempo.`), Z(`对方早出后，你应该怎么做？`, `What should you do when the opponent brings the queen out early?`)],
      check: [Z(`后值钱，被便宜的子攻击就得跑`, `The queen is valuable, so cheap attackers force it to run`), Z(`对方每攻击一次都在出子，你的后一直在逃`, `Each attack develops their piece while your queen just runs`), Z(`应对：一边防守一边出子，用带威胁的出子赶后`, `Answer: defend while developing; chase the queen with developing threats`)],
      listener: [Z(`用“将军独闯敌营”的比喻讲给爸爸听。`, `Explain it to Dad with the "general alone in enemy territory" analogy.`)],
    },
    cards: [
      [Z(`开局三种浪费步数？`, `Three ways to waste time in the opening?`), Z(`过早出后、同一子多次走、贪吃兵。`, `Early queen, moving one piece repeatedly, pawn-grabbing.`)],
      [Z(`对方 2.Qh5 早出后，黑方怎么办？`, `After 2.Qh5, how should Black respond?`), Z(`…Nc6 保护 e5；白象到 c4 后走 …g6 挡斜线并攻后，然后 …Nf6 出子。`, `…Nc6 guards e5; after Bc4, …g6 blocks and attacks the queen, then …Nf6 develops.`)],
    ],
  };

  /* =============================== 棋理 · 思考方法 =============================== */
  L['p-think'] = {
    title: Z(`每步三问`, `Three questions before every move`),
    node: Z(`每步三问`, `3 questions`),
    oneLine: Z(`每走一步前问三个问题：①对方上一步想干什么？②我有没有将军、吃子、威胁？③我走完后，有没有子没人保护？`, `Before every move ask: ① What does my opponent's last move want? ② Do I have any checks, captures or threats? ③ After my move, is any piece left unprotected?`),
    blocks: [
      { t: 'p', html: Z(`为什么这一课最重要？因为 1600 分左右的棋，<b>大多数是被“漏看”决定的</b>：没看到对方的威胁、白丢一个子、错过对方送的子。高深的战略还没用上，棋就结束了。三个问题把“运气”变成“习惯”。`, `Why is this the most important lesson? Because at around 1600, <b>most games are decided by oversights</b>: missing a threat, hanging a piece, or missing a free piece. The game ends before deep strategy matters. Three questions turn luck into habit.`) },
      { t: 'plain', html: Z(`像过马路：左看、右看、再左看。不是因为你不会走路，是因为一次没看就可能出事。下棋每一步都在“过马路”。`, `Like crossing the road: look left, look right, look left again. Not because you can't walk, but because skipping it once can be a disaster. Every chess move is a road crossing.`) },
      { t: 'h', text: Z(`问题①：对方上一步想干什么？`, `Question ①: what does their last move want?`) },
      { t: 'quiz', title: Z(`小测验：看出威胁`, `Quiz: spot the threat`), fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4', prompt: Z(`黑先。白马刚跳到 g5，它想干什么？找到最好的应对。`, `Black to move. White's knight just jumped to g5. What does it want? Find the best reply.`), answers: ['d5', 'Bc5'], ok: Z(`对！白马和白象一起攻击 f7（威胁 Nxf7，同时打后和车）。…d5 挡住象的斜线并反击中心，这是主流走法。（…Bc5 是更凶险的反击。）`, `Right! The knight and bishop both hit f7 (threatening Nxf7, forking queen and rook). …d5 blocks the bishop and strikes the center; it is the main line. (…Bc5 is a wild counterattack.)`), hint: Z(`数一数：谁在攻击 f7？谁在保护 f7？`, `Count: who attacks f7? who defends it?`) },
      { t: 'h', text: Z(`问题②：我有没有将军、吃子、威胁？`, `Question ②: checks, captures, threats?`) },
      { t: 'p', html: Z(`按这个顺序找：<b>将军 → 吃子 → 威胁</b>。将军最强迫（对方必须应），所以先看。很多战术（捉双、闪击、牵制）都从这里被发现。`, `Search in this order: <b>checks → captures → threats</b>. Checks are the most forcing (they must be answered), so look at them first. Most tactics (forks, discovered attacks, pins) are found this way.`) },
      { t: 'quiz', title: Z(`小测验：先看将军`, `Quiz: look at checks first`), fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1', prompt: Z(`白先。把白马的每个将军都看一遍，哪一个最好？`, `White to move. Look at every knight check. Which one is best?`), answers: ['Nc7'], ok: Z(`捉双！马将军，同时攻击 a8 车。王必须走开，然后白马吃车。`, `A fork! The knight checks the king and attacks the a8 rook. The king must move, then the knight takes the rook.`), hint: Z(`马有两个将军：Nc7+ 和 Nf6+。哪一个还同时攻击别的子？`, `The knight has two checks: Nc7+ and Nf6+. Which one also attacks something else?`) },
      { t: 'h', text: Z(`问题③：走完后，有没有子没人保护？`, `Question ③: after my move, is anything loose?`) },
      { t: 'p', html: Z(`没人保护的子是战术的“靶子”（英文谚语 Loose Pieces Drop Off：没保护的子会掉）。走之前看一眼：<b>我要走的子离开后，原来它保护的子还安全吗？走到的新格子安全吗？</b>`, `Unprotected pieces are targets for tactics ("Loose Pieces Drop Off"). Before moving, check: <b>when this piece leaves, is what it was protecting still safe? Is its new square safe?</b>`) },
      { t: 'choice', q: Z(`下面哪个习惯最能减少“白丢子”？`, `Which habit best prevents hanging pieces?`), options: [Z(`走得更快`, `Play faster`), Z(`每一步走完前，检查有没有子没人保护`, `Before every move, check for unprotected pieces`), Z(`多背开局`, `Memorize more openings`)], answer: 1, explain: Z(`第三问就是专门干这个的。开局背得再多，丢一个子就白背了。`, `That is exactly question ③. All the opening memorization in the world is wasted if you hang a piece.`) },
      { t: 'tip', html: Z(`在 chess.com 上，用<b>10 分钟或更长</b>的棋练习这个习惯（快棋没时间想）。每盘赛后找出“我漏看了什么”，并写下来。`, `On chess.com, practise this habit in <b>10-minute or longer</b> games (blitz leaves no time). After each game, find "what did I miss?" and write it down.`) },
    ],
    fey: {
      ask: [Z(`每步三问是哪三问？为什么是这个顺序？`, `What are the three questions, and why in that order?`), Z(`为什么先看将军，再看吃子和威胁？`, `Why look at checks before captures and threats?`)],
      check: [Z(`①对方想干什么 ②将军/吃子/威胁 ③有没有子没人保护`, `① their idea ② checks/captures/threats ③ loose pieces`), Z(`将军最强迫，对方必须应`, `Checks are most forcing`), Z(`低等级的棋大多输在漏看`, `Most club games are lost to oversights`)],
      listener: [Z(`用“过马路左右看”的比喻讲给爸爸，再让爸爸在你下棋时监督：每步你说出三问的答案。`, `Use the road-crossing analogy with Dad, then have him watch you play and say your three answers aloud each move.`)],
    },
    cards: [
      [Z(`每步三问？`, `The three questions?`), Z(`①对方上一步想干什么？②我有没有将军、吃子、威胁？③走完后有没有子没人保护？`, `① What does their last move want? ② Any checks, captures, threats? ③ Anything left unprotected?`)],
      [Z(`为什么要先找将军？`, `Why look for checks first?`), Z(`将军最强迫，对方没有选择，所以最容易算清楚，也最容易藏着战术。`, `Checks are the most forcing: no choice for the opponent, easiest to calculate, often hide tactics.`)],
    ],
  };

  L['p-count'] = {
    title: Z(`子力价值和“数一数”`, `Piece values & counting`),
    node: Z(`数一数`, `Counting`),
    oneLine: Z(`能不能吃？先数：攻击它的子几个，保护它的子几个，再算交换完谁赚。`, `Can I take it? Count attackers and defenders, then work out who comes out ahead after the trades.`),
    blocks: [
      { t: 'key', html: Z(`数一数的方法：<br>① 数<b>攻击者</b>和<b>保护者</b>的数量；<br>② 攻击者多于保护者，一般能赢下它；<br>③ 但还要看<b>价值</b>：用便宜的子先吃。用 3 分的马去吃 1 分的兵，如果被吃回来，就亏了 2 分。`, `How to count:<br>① count <b>attackers</b> and <b>defenders</b>;<br>② more attackers than defenders usually wins the target;<br>③ but check <b>values</b>: capture with the cheapest piece first. If your 3-point knight takes a 1-point pawn and gets recaptured, you lose 2 points.`) },
      { t: 'choice', fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', q: Z(`白方能用 Nxe5 白吃 e5 兵吗？`, `Can White win the e5 pawn with Nxe5?`), options: [Z(`能，白赚一个兵`, `Yes, a free pawn`), Z(`不能：e5 有 c6 马保护，Nxe5 Nxe5 之后白方用马换了兵，亏 2 分`, `No: the c6 knight defends e5; after Nxe5 Nxe5 White has traded a knight for a pawn, losing 2 points`)], answer: 1, explain: Z(`攻击者 1 个（f3 马），保护者 1 个（c6 马）。1 对 1，而且先吃的是值钱的马，所以亏。`, `One attacker (f3 knight), one defender (c6 knight). 1 vs 1, and the first capture is made by a knight, so it loses material.`) },
      { t: 'quiz', title: Z(`小测验：白吃的子`, `Quiz: a free piece`), fen: '4k3/8/8/3b4/8/8/8/3RK3 w - - 0 1', prompt: Z(`白先。有一个子没人保护。吃掉它。`, `White to move. One piece is unprotected. Take it.`), answers: ['Rxd5'], ok: Z(`黑象没有任何保护，车白吃一个象。`, `The bishop had no defender; the rook wins it for free.`), hint: Z(`d 线上有什么？`, `What is on the d-file?`) },
      { t: 'p', html: Z(`常见交换的“账”：象 ≈ 马（基本平等）；车换马/象 = 赚约 2 分（叫“得半子/得质”）；后换两个车 ≈ 平等；三个小子 ≈ 一个后。`, `Typical trade arithmetic: bishop ≈ knight (equal); rook for knight/bishop = about +2 (called "winning the exchange"); queen for two rooks ≈ equal; three minor pieces ≈ queen.`) },
      { t: 'tip', html: Z(`价值只是参考：一个在中心很活跃的马，可能比一个被自己兵挡死的坏象更有用（见战略课“好象和坏象”）。`, `Values are a guide: an active central knight can be worth more than a bishop blocked by its own pawns (see the strategy lesson on good and bad bishops).`) },
    ],
    fey: {
      ask: [Z(`怎么判断一个子能不能吃？`, `How do you decide whether you can take a piece?`), Z(`为什么要用最便宜的子先吃？`, `Why capture with the cheapest piece first?`)],
      check: [Z(`数攻击者和保护者`, `Count attackers and defenders`), Z(`攻击者多一般能赢`, `More attackers usually wins`), Z(`便宜的子先吃，被吃回来也不亏`, `Cheapest first, so a recapture doesn't cost you`)],
      listener: [Z(`用“打架时人数多的一方赢，但先上的人要是最不怕受伤的”讲给爸爸。`, `Tell Dad: "In a brawl, the bigger group wins, but the first to go in should be the one who can most afford to get hurt."`)],
    },
    cards: [
      [Z(`“数一数”怎么数？`, `How does counting work?`), Z(`数攻击者和保护者；攻击者多才去吃；用最便宜的子先吃。`, `Count attackers vs defenders; capture only with more attackers; cheapest piece first.`)],
      [Z(`“得质（the exchange）”是什么意思？`, `What is "winning the exchange"?`), Z(`用马或象换掉对方的车，约赚 2 分。`, `Trading a knight or bishop for a rook, gaining about 2 points.`)],
    ],
  };

  L['p-trade'] = {
    title: Z(`换子的原则`, `When to trade pieces`),
    node: Z(`换子原则`, `Trading`),
    oneLine: Z(`换不换子，看换完以后对谁有利：领先就换，落后别换；对方最活跃的子要换掉；进攻时别换掉自己的进攻主力。`, `To trade or not depends on who benefits afterward: trade when ahead, avoid trades when behind; trade off the opponent's most active piece; don't trade your own attackers when you're attacking.`),
    blocks: [
      { t: 'key', html: Z(`五条换子原则：<br>① <b>子力领先时，多换子</b>（尤其换后）：子越少，你多出的那一点越明显，对方越难反击。<br>② <b>子力落后时，避免换子</b>：留着子，保留复杂和反击的机会。<br>③ <b>对方的子比你的活跃、或者正在攻击你的王 → 把它换掉。</b><br>④ <b>你在进攻时，别换掉自己的进攻主力</b>（尤其是后）。<br>⑤ <b>空间少、被挤压的一方，换子能减压</b>；空间多的一方要避免换子。`, `Five trading rules:<br>① <b>When ahead in material, trade pieces</b> (especially queens): fewer pieces make your extra material count more and leave less counterplay.<br>② <b>When behind, avoid trades</b>: keep pieces to keep complications and chances.<br>③ <b>If an enemy piece is more active than yours, or attacking your king → trade it off.</b><br>④ <b>When you are attacking, don't trade your attackers</b> (especially your queen).<br>⑤ <b>The cramped side benefits from trades</b>; the side with more space should avoid them.`) },
      { t: 'plain', html: Z(`像两支球队都换人：你领先 3 比 0 时，场上人越少越好守；你落后时，要保留进攻球员拼一拼。对方最厉害的前锋冲进你的禁区？最简单的办法是用你的一个人把他“换下场”。`, `Like substitutions: leading 3–0, fewer players on the field is easier to hold; trailing, you keep your attackers to chase the game. The opponent's star striker loose in your penalty box? The simplest fix is to take him off the field together with one of yours.`) },
      { t: 'h', text: Z(`例子：对方的后冲进了你的阵营，你又吃不掉它`, `Example: the enemy queen invades and you can't capture it`) },
      { t: 'p', html: Z(`对方的后杀进来，到处吃兵、打你的子，你又没有子能直接吃掉它。处理方法：<br>1. <b>提出换后</b>：把自己的后放到和它对顶的位置（双方的后互相攻击），对方要么换，要么退；<br>2. <b>用便宜的子带先手赶它</b>（车、马、象攻击它，同时自己出子）；<br>3. <b>先保护好被它攻击的子</b>，最好一步同时做到。`, `The enemy queen gets in, picks off pawns and hits your pieces, and nothing can take it. What to do:<br>1. <b>Offer a queen trade</b>: put your queen where the two queens attack each other. They must trade or retreat;<br>2. <b>Chase it with cheaper pieces, gaining tempo</b> (attack it with rook/knight/bishop while developing);<br>3. <b>Protect what it is attacking</b>, ideally all in one move.`) },
      { t: 'quiz', title: Z(`小测验：赶走入侵的后`, `Quiz: deal with the invading queen`), fen: 'r2q1rk1/pQ3ppp/2n1pn2/8/8/2N2N2/PP3PPP/R4RK1 b - - 0 1', prompt: Z(`黑先。子力相等。白后冲到 b7，攻击 c6 马和 a8 车（a8 现在有后保护）。走一步：既提出换后，又保护 c6 马。`, `Black to move, material is equal. White's queen on b7 attacks the c6 knight and a8 rook (a8 is currently defended by the queen). Find one move that offers a queen trade AND protects c6.`), answers: ['Qb6', 'Qc8', 'Qc7', 'Qd7'], ok: Z(`对！黑后和白后“对顶”，同时保护了 c6 马；a8 车由 f8 车保护。白方要么换后（入侵结束），要么后退。（…Qb6、…Qc7、…Qc8、…Qd7 都是这个思路。）`, `Yes! The queens now face each other and c6 is protected; the f8 rook guards a8. White must trade queens (invasion over) or retreat. (…Qb6, …Qc7, …Qc8 and …Qd7 all share this idea.)`), hint: Z(`把黑后放到一个既能攻击 b7、又挨着 c6 的格子。`, `Put your queen on a square that attacks b7 and touches c6.`) },
      { t: 'tip', html: Z(`实战口诀：<b>“领先就简化，落后就搅浑。”</b>每次想换子前问一句：<b>换完以后，剩下的局面对谁更好？</b>`, `Rule of thumb: <b>"Ahead? Simplify. Behind? Complicate."</b> Before every trade ask: <b>after the trade, whose position is better?</b>`) },
    ],
    fey: {
      ask: [Z(`为什么领先时要换子？`, `Why trade when you're ahead?`), Z(`对方的后冲进来了、你又吃不掉，有哪几种办法？`, `The enemy queen invades and you can't take it: what are your options?`), Z(`什么时候不应该换后？`, `When should you NOT trade queens?`)],
      check: [Z(`子少了，多出的子力更明显，对方反击机会少`, `Fewer pieces: your extra material counts more, less counterplay`), Z(`提出换后、用便宜子带先手赶、先保护被攻击的子`, `Offer a queen trade, chase with cheaper pieces with tempo, defend the targets`), Z(`落后时、自己在进攻时，不换后`, `Not when behind, and not when you're the one attacking`)],
      listener: [Z(`用“球队换人”的比喻讲给爸爸：为什么领先 3 比 0 时希望场上人少？`, `Use the substitution analogy: why would a team leading 3–0 want fewer players on the field?`)],
    },
    cards: [
      [Z(`领先和落后时分别怎么对待换子？`, `How do you treat trades when ahead vs behind?`), Z(`领先：多换子，简化成好赢的残局。落后：避免换子，保留复杂。`, `Ahead: trade, simplify into a winning endgame. Behind: avoid trades, keep it complicated.`)],
      [Z(`对方的后入侵、吃不掉，怎么办？`, `Invading enemy queen you can't capture: what now?`), Z(`提出换后（让双方后对顶）；或者用便宜的子带先手赶它；同时保护被攻击的子。`, `Offer a queen trade (queens facing each other), or chase it with cheaper pieces with tempo, while defending the attacked pieces.`)],
      [Z(`哪一个子最值得换掉？`, `Which enemy piece is most worth trading off?`), Z(`对方最活跃的子、正在攻击你王的子、或者比你同类子更好的子（例如对方的好象换你的坏象）。`, `Their most active piece, the one attacking your king, or one better than your equivalent (e.g. their good bishop for your bad one).`)],
    ],
  };

  L['p-pressure'] = {
    title: Z(`让对方难受：先手、限制、预防`, `Make your opponent uncomfortable`),
    node: Z(`让对方难受`, `Pressure`),
    oneLine: Z(`好棋不只想“我要干什么”，还要想“不让对方干他想干的”。三个武器：带着威胁出子、限制对方的子、提前预防对方的计划。`, `Good moves aren't only about your plan, but also about stopping theirs. Three weapons: develop with threats, restrict their pieces, prevent their plan in advance.`),
    blocks: [
      { t: 'h', text: Z(`武器①：带着威胁出子（抢先手）`, `Weapon ①: develop with a threat (gain tempo)`) },
      { t: 'p', html: Z(`你出子的同时攻击对方的东西，对方就必须花一步去应付，<b>等于你多走了一步</b>。`, `If your developing move also attacks something, the opponent must spend a move responding. <b>You effectively gain a move.</b>`) },
      { t: 'board', title: Z(`西班牙开局：每一步都带着问题`, `Ruy Lopez: every move asks a question`), fen: START, note: Z(`看白方每一步都“问”黑方一个问题。`, `Watch how each White move asks Black a question.`), moves: [['e4', ''], ['e5', ''], ['Nf3', Z(`出子 + 攻击 e5 兵。黑方必须应。`, `Develops + attacks e5. Black must respond.`), ['p-pressure']], ['Nc6', Z(`出子 + 保护 e5。`, `Develops + defends e5.`)], ['Bb5', Z(`出子 + 攻击 e5 的保护者（c6 马）。压力加一层。`, `Develops + attacks e5's defender (the c6 knight). Another layer of pressure.`), ['p-pressure']]] },
      { t: 'h', text: Z(`武器②：限制对方的子`, `Weapon ②: restrict their pieces`) },
      { t: 'p', html: Z(`找出对方最想去的格子，提前控制它。比如对方的象想走到 g4 牵制你的马，你走 <b>h3</b>，它就去不了。对方的子没有好格子，就会互相挡路，越走越难受。`, `Find the square the opponent's piece most wants, and take it away. If their bishop wants g4 to pin your knight, <b>h3</b> stops it. Pieces with no good squares get in each other's way, and the position gets more and more uncomfortable.`) },
      { t: 'board', title: Z(`h3：不让对方的象来牵制`, `h3: no pin on g4`), fen: START, note: Z(`意大利开局的慢变化。`, `A slow Italian Game line.`), moves: [['e4', ''], ['e5', ''], ['Nf3', ''], ['Nc6', ''], ['Bc4', ''], ['Bc5', ''], ['c3', Z(`准备 d4 抢中心。`, `Prepares d4 to take the center.`), ['p-center']], ['Nf6', ''], ['d3', ''], ['d6', ''], ['O-O', ''], ['O-O', ''], ['h3', Z(`预防！黑方的 c8 象最想去 g4 牵制 f3 马，现在去不了了；黑马也不能跳到 g4。`, `Prevention! Black's c8 bishop wanted g4 to pin the f3 knight; now it can't, and no black knight can use g4 either.`), ['p-pressure']]] },
      { t: 'h', text: Z(`武器③：预防（先问“对方想干什么”）`, `Weapon ③: prophylaxis (ask "what do they want?")`) },
      { t: 'p', html: Z(`每当局面安静、没有直接战术时，问自己：<b>“如果对方能连走两步，他会走什么？”</b>找到他的计划，然后用一步棋让这个计划变得不可能或者不划算。这就是“每步三问”第一问的升级版。`, `When the position is quiet, ask: <b>"If my opponent could make two moves in a row, what would they play?"</b> Find their plan, then make one move that kills it or makes it bad. It's an upgraded version of question ① from "Three questions".`) },
      { t: 'key', html: Z(`让对方难受 = 三件事：<br>① 出子时尽量<b>带威胁</b>，让对方被迫应对；<br>② 控制对方子<b>最想去的格子</b>；<br>③ 安静时想一想<b>对方的计划</b>，提前堵上。<br>对方越难受，越容易犯错。`, `Making them uncomfortable = three things:<br>① develop <b>with threats</b> so they must react;<br>② take away their pieces' <b>best squares</b>;<br>③ in quiet moments, figure out <b>their plan</b> and block it in advance.<br>The more uncomfortable they are, the more likely they'll go wrong.`) },
    ],
    fey: {
      ask: [Z(`“带着威胁出子”为什么等于多走一步？`, `Why does "developing with a threat" gain a move?`), Z(`h3 这种“小步”为什么不算浪费步数？`, `Why is a small move like h3 not a waste of time?`), Z(`“如果对方能连走两步”这个问题有什么用？`, `What is the "two moves in a row" question for?`)],
      check: [Z(`对方必须花一步应对，你的出子是“免费”的`, `They must spend a move answering, so your development is free`), Z(`h3 阻止了对方最好的计划（象到 g4 牵制），值一步`, `h3 kills their best plan (pin on g4), so it's worth a move`), Z(`帮你找到对方的计划，然后预防`, `It reveals their plan so you can prevent it`)],
      listener: [Z(`用生活比喻讲给爸爸：比如下象棋像谈判，你一边提要求（威胁）一边做事（出子）……`, `Explain with an everyday analogy, e.g. negotiating: you make demands (threats) while getting your own work done (development)…`)],
    },
    cards: [
      [Z(`让对方难受的三个武器？`, `Three weapons for making the opponent uncomfortable?`), Z(`带威胁出子（抢先手）、限制对方的子、预防对方的计划。`, `Develop with threats (tempo), restrict their pieces, prevent their plan.`)],
      [Z(`意大利开局中白方 h3 的作用？`, `What does h3 do in the slow Italian?`), Z(`不让黑象到 g4 牵制 f3 马，也不让黑马跳 g4。`, `Stops …Bg4 pinning the f3 knight, and stops knights jumping to g4.`)],
    ],
  };

  /* =============================== 开局实战 =============================== */
  L['o-italian'] = {
    title: Z(`白方：意大利开局（每一步为什么）`, `White: the Italian Game (why every move)`),
    node: Z(`意大利开局（白）`, `Italian (White)`),
    oneLine: Z(`意大利开局把所有开局原则串在一起：抢中心、快出子、瞄准 f7、尽快易位，然后用 c3 + d4 再抢中心。`, `The Italian strings every opening principle together: take the center, develop fast, aim at f7, castle quickly, then use c3 + d4 to grab more center.`),
    blocks: [
      {
        t: 'board', title: Z(`主线：慢意大利（Giuoco Pianissimo）`, `Main line: the slow Italian (Giuoco Pianissimo)`), fen: START, note: Z(`每一步下面写着“为什么”，以及它用到了哪条棋理（点彩色标签可以跳过去复习）。`, `Each move explains why, and which principle it uses (click a tag to review it).`),
        moves: [
          ['e4', Z(`占中心，同时打开后和 f1 象的路。`, `Occupies the center and opens lines for the queen and f1 bishop.`), ['p-center']],
          ['e5', Z(`黑方也占中心。`, `Black also claims the center.`)],
          ['Nf3', Z(`出子 + 攻击 e5（带威胁）。`, `Develops + attacks e5 (with a threat).`), ['p-develop', 'p-pressure']],
          ['Nc6', Z(`出子 + 保护 e5。`, `Develops + defends e5.`)],
          ['Bc4', Z(`出子，瞄准 f7：开局时 f7 只有黑王保护，是黑方最弱的格子。`, `Develops, aiming at f7: early on, f7 is defended only by the king, Black's weakest square.`), ['p-develop']],
          ['Bc5', Z(`黑方同样瞄准白方的 f2。`, `Black mirrors, aiming at f2.`)],
          ['c3', Z(`为 d4 做准备：d4 有 c3 兵保护后，就能把黑方的 e5 兵和 c5 象赶走。也给 c4 象留了退路（c2）。`, `Prepares d4: backed by c3, d4 will challenge e5 and hit the c5 bishop. It also gives the c4 bishop a retreat (c2).`), ['p-center', 'p-pressure']],
          ['Nf6', Z(`出子 + 攻击 e4。`, `Develops + attacks e4.`)],
          ['d3', Z(`保护 e4。这是“慢意大利”：先稳住，易位，再找机会走 d4。`, `Defends e4. This is the slow Italian: secure everything, castle, then look for d4.`)],
          ['d6', ''],
          ['O-O', Z(`易位，王安全。`, `Castles: king safe.`), ['p-king']],
          ['O-O', ''],
          ['Re1', Z(`车到 e 线：保护 e4，将来 d4 打开中心时车已经在中心线上。`, `Rook to the e-file: guards e4, and is already on a central file when d4 opens the center.`)],
          ['a6', Z(`黑方给象准备退路。`, `Black makes room for the bishop.`)],
          ['Bb3', Z(`提前退象，躲开 …Na5 或 …d5 的攻击。`, `Retreats in advance, avoiding …Na5 or …d5 hitting it.`), ['p-tempo']],
          ['Ba7', ''],
          ['h3', Z(`预防 …Bg4 牵制。下一步计划：Nbd2–f1–g3 把马调到王翼，然后在合适时机走 d4。`, `Stops …Bg4. Next plan: Nbd2–f1–g3 to bring the knight to the kingside, then play d4 at the right moment.`), ['p-pressure']],
        ],
      },
      { t: 'h', text: Z(`对手不走主线怎么办？`, `What if the opponent deviates?`) },
      { t: 'p', html: Z(`背棋谱的问题就在这里：对方一变，你就不会了。所以要记住<b>每一步的目的</b>：我要中心、要出子、要易位、要瞄准 f7、要准备 d4。对方怎么走，你都按这些目的找棋。下面是最常见的几种变化。`, `This is the problem with memorizing: when they deviate, you're lost. So remember <b>the purpose of each move</b>: center, development, castle, f7, prepare d4. Whatever they play, look for moves that serve these goals. Here are the most common deviations.`) },
      { t: 'board', title: Z(`变化①：3…Nf6（双马防御）→ 稳稳地 4.d3`, `Deviation ①: 3…Nf6 (Two Knights) → calm 4.d3`), fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3', note: Z(`黑方第 3 步出马攻击 e4。`, `Black's third move develops the knight and attacks e4.`), moves: [['Nf6', ''], ['d3', Z(`保护 e4，和主线一样的结构和计划。（4.Ng5 攻击 f7 很凶，但如果你没背熟后面的变化，容易出事。）`, `Defends e4: the same structure and plans as the main line. (4.Ng5 attacking f7 is sharp, but risky if you haven't studied it.)`), ['p-center']], ['Be7', ''], ['O-O', ''], ['O-O', ''], ['Re1', ''], ['d6', ''], ['c3', Z(`又回到熟悉的计划：c3、h3、Nbd2、d4。`, `Back to the familiar plan: c3, h3, Nbd2, d4.`)]] },
      { t: 'board', title: Z(`变化②：3…Be7（消极）→ 马上 4.d4`, `Deviation ②: 3…Be7 (passive) → 4.d4 at once`), fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3', note: Z(`黑象走到 e7，很被动，不攻击任何东西。`, `The bishop on e7 is passive and attacks nothing.`), moves: [['Be7', ''], ['d4', Z(`对方消极，你就积极：马上用 d4 抢中心，不用准备 c3 了。`, `They are passive, so be active: take the center with d4 right away, no need for c3.`), ['p-center']], ['exd4', ''], ['Nxd4', Z(`白方中心更大，出子更快。`, `White has more center and faster development.`)]] },
      { t: 'board', title: Z(`变化③：2…d6（菲利多尔）→ 3.d4`, `Deviation ③: 2…d6 (Philidor) → 3.d4`), fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2', note: Z(`黑方用兵保护 e5，但挡住了自己 f8 象的路。`, `Black defends e5 with a pawn but blocks the f8 bishop.`), moves: [['d6', ''], ['d4', Z(`立刻挑战中心。`, `Challenge the center at once.`), ['p-center']], ['exd4', ''], ['Nxd4', ''], ['Nf6', ''], ['Nc3', Z(`出子保护 e4。白方空间大、出子快。`, `Develops and guards e4. White has more space and faster development.`), ['p-develop']]] },
      { t: 'board', title: Z(`变化④：2…Nf6（俄罗斯防御）与陷阱`, `Deviation ④: 2…Nf6 (Petrov) and a trap`), fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2', note: Z(`黑方不保护 e5，反过来攻击 e4。白方吃 e5，如果黑方马上吃回 e4，就会掉进陷阱。`, `Black doesn't defend e5 but attacks e4. White takes e5; if Black instantly grabs e4, there's a trap.`), moves: [['Nf6', ''], ['Nxe5', ''], ['Nxe4', Z(`错！应该先走 …d6 赶走白马，再吃 e4。`, `Mistake! Black should first kick the knight with …d6, then take e4.`)], ['Qe2', Z(`后攻击 e4 马。黑马如果走开……`, `The queen attacks the e4 knight. If it simply retreats…`)], ['Nf6', ''], ['Nc6+', Z(`闪击！马跳开露出后的将军（e 线），同时马攻击 d8 黑后。白方赢后。`, `Discovered check! The knight jumps away, the queen checks along the e-file, and the knight attacks the black queen. White wins the queen.`), ['p-think']]] },
      { t: 'key', html: Z(`意大利开局的“目的清单”：<br>① e4 + Nf3 + Bc4：中心、出子、瞄准 f7；<br>② c3 + d4：用兵抢中心，把黑方的子赶走；<br>③ O-O + Re1：王安全，车上中线；<br>④ h3：不让黑方在 g4 牵制；<br>⑤ 对方消极（Be7、d6）→ 马上 d4；对方凶（Nf6 攻 e4）→ d3 稳住再说。`, `The Italian "purpose list":<br>① e4 + Nf3 + Bc4: center, development, aim at f7;<br>② c3 + d4: grab the center with pawns, kick Black's pieces;<br>③ O-O + Re1: king safe, rook on a central file;<br>④ h3: no pins on g4;<br>⑤ if they're passive (Be7, d6) → d4 at once; if they're aggressive (Nf6 hitting e4) → d3, stay solid first.`) },
      { t: 'tip', html: Z(`对 1…c5（西西里）、1…e6（法兰西）、1…c6（卡罗-康）这些不走 1…e5 的防御，先用原则应对：中心、出子、易位。`, `Against 1…c5 (Sicilian), 1…e6 (French), 1…c6 (Caro-Kann) and other non-1…e5 defenses, use principles first: center, development, castling. `) },
    ],
    fey: {
      ask: [Z(`白方第 3 步为什么把象放在 c4？`, `Why does White put the bishop on c4 on move 3?`), Z(`c3 有哪两个作用？`, `What two jobs does c3 do?`), Z(`黑方走 3…Be7 时，为什么白方可以马上走 d4？`, `Why can White play d4 at once against 3…Be7?`), Z(`俄罗斯防御的陷阱里，为什么 Nc6+ 能赢后？`, `In the Petrov trap, why does Nc6+ win the queen?`)],
      check: [Z(`c4 象出子并瞄准最弱的 f7`, `Bc4 develops and eyes the weak f7`), Z(`c3：支持 d4 + 给象留退路`, `c3: supports d4 + gives the bishop a retreat`), Z(`对方消极就积极抢中心`, `When they're passive, grab the center`), Z(`闪击：马走开露出后的将军，同时马攻击黑后`, `Discovered check: knight moves, queen checks, knight hits the queen`)],
      listener: [Z(`不看屏幕，把主线前 6 步摆给爸爸看，每一步都说出“为什么”。`, `Without looking at the screen, set up the first 6 moves for Dad and say "why" for each one.`)],
    },
    cards: [
      [Z(`意大利开局白方的整体计划？`, `White's overall plan in the Italian?`), Z(`出子、易位、Re1、h3，然后 c3 + d4 抢中心（或者 Nbd2–f1–g3 调马）。`, `Develop, castle, Re1, h3, then c3 + d4 for the center (or Nbd2–f1–g3).`)],
      [Z(`为什么 f7 是黑方开局最弱的格子？`, `Why is f7 Black's weakest square in the opening?`), Z(`开局时 f7 只有黑王保护。`, `Early on, only the king defends it.`)],
      [Z(`2…Nf6 3.Nxe5 之后，黑方正确的走法？`, `After 2…Nf6 3.Nxe5, Black's correct move?`), Z(`3…d6！先赶走马再吃 e4。直接 3…Nxe4? 4.Qe2 有陷阱。`, `3…d6! Kick the knight first, then take e4. 3…Nxe4? 4.Qe2 is a trap.`)],
    ],
  };

  L['o-black-e4'] = {
    title: Z(`黑方：应对 1.e4（走 1…e5）`, `Black vs 1.e4 (with 1…e5)`),
    node: Z(`黑方对 1.e4`, `Black vs 1.e4`),
    oneLine: Z(`黑方用和白方一样的原则：占中心、出子、易位。关键是认出白方的每个“威胁”，用带先手的方法应对。`, `Black uses the same principles: center, development, castle. The key is recognizing each White threat and answering with tempo.`),
    blocks: [
      { t: 'board', title: Z(`对意大利：镜像出子`, `Against the Italian: mirror development`), fen: START, note: Z(`黑方和白方一样出子，下得很稳。`, `Black develops just like White: solid and simple.`), moves: [['e4', ''], ['e5', Z(`占中心，打开 f8 象和后的路。`, `Center, and opens the f8 bishop and queen.`), ['p-center']], ['Nf3', ''], ['Nc6', Z(`保护 e5，同时出子。`, `Defends e5 while developing.`), ['p-develop']], ['Bc4', ''], ['Bc5', Z(`象瞄准白方的 f2。`, `The bishop eyes f2.`)], ['c3', Z(`白方准备 d4。`, `White prepares d4.`)], ['Nf6', Z(`攻击 e4，带先手出子。`, `Attacks e4: development with tempo.`), ['p-pressure']], ['d3', ''], ['d6', Z(`加固 e5，给 c8 象开路。`, `Supports e5 and opens the c8 bishop.`)], ['O-O', ''], ['O-O', Z(`易位。`, `Castle.`), ['p-king']], ['Re1', ''], ['a6', Z(`给象准备退路 a7。`, `Prepares the bishop's retreat to a7.`)], ['Bb3', ''], ['Ba7', Z(`象退到 a7，白方 d4 时也不会被兵攻击。双方都很舒服。`, `The bishop sits on a7, safe from a later d4. Both sides are comfortable.`)]] },
      { t: 'board', title: Z(`对“炸肝攻击”的威胁：4.Ng5`, `Against the Fried Liver threat: 4.Ng5`), fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4', note: Z(`黑方走了 3…Nf6，白方用马和象一起攻击 f7。`, `After 3…Nf6, White attacks f7 with knight and bishop.`), moves: [['Ng5', Z(`威胁 Nxf7，同时攻击黑后和 h8 车。`, `Threatens Nxf7, forking queen and h8 rook.`)], ['d5', Z(`挡住 c4 象的斜线，同时攻击中心。`, `Blocks the c4 bishop's diagonal and hits the center.`), ['p-think']], ['exd5', ''], ['Na5', Z(`关键！不要用马吃回 d5（…Nxd5? 白方 Nxf7! 或 d4，黑王很危险）。…Na5 带先手攻击 c4 象。`, `Key! Don't recapture with the knight (…Nxd5? allows Nxf7! or d4 with a dangerous attack). …Na5 attacks the c4 bishop with tempo.`), ['p-pressure']], ['Bb5+', ''], ['c6', ''], ['dxc6', ''], ['bxc6', ''], ['Be2', ''], ['h6', Z(`赶走 g5 马。`, `Kicks the g5 knight.`)], ['Nf3', ''], ['e4', Z(`又赶马！黑方少一个兵，但每一步都带先手，出子大大领先。这就是“让对方难受”。`, `Kicks the knight again! Black is a pawn down, but every move comes with tempo and Black is far ahead in development. That's how you make the opponent uncomfortable.`), ['p-pressure']]] },
      { t: 'board', title: Z(`对西班牙开局：3…a6`, `Against the Ruy Lopez: 3…a6`), fen: START, note: Z(`白象攻击 c6 马（e5 的保护者）。`, `The bishop attacks the c6 knight (e5's defender).`), moves: [['e4', ''], ['e5', ''], ['Nf3', ''], ['Nc6', ''], ['Bb5', ''], ['a6', Z(`问象：你要换掉马，还是退？`, `Asks the bishop: trade or retreat?`), ['p-pressure']], ['Ba4', ''], ['Nf6', Z(`出子 + 攻击 e4。`, `Develops + attacks e4.`)], ['O-O', ''], ['Be7', Z(`出子，准备易位。`, `Develops, prepares castling.`)], ['Re1', ''], ['b5', ''], ['Bb3', ''], ['d6', ''], ['c3', ''], ['O-O', Z(`黑方出子完成、王安全，这是西班牙主线的标准局面。`, `Black is developed and castled: a standard Ruy Lopez position.`), ['p-king']]] },
      { t: 'board', title: Z(`西班牙换马变化：别怕“丢”e5`, `Ruy Exchange: don't fear losing e5`), fen: 'r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4', note: Z(`白象换掉马后，e5 看似没人保护。`, `After the bishop takes the knight, e5 looks undefended.`), moves: [['Bxc6', ''], ['dxc6', Z(`用 d 兵吃，打开 c8 象和后的路。`, `Recapture with the d-pawn, opening the c8 bishop and queen.`)], ['Nxe5', Z(`白方吃 e5……`, `White grabs e5…`)], ['Qd4', Z(`捉双！后同时攻击 e5 马和 e4 兵。`, `A fork! The queen hits both the e5 knight and the e4 pawn.`), ['p-think']], ['Nf3', ''], ['Qxe4+', Z(`吃回兵，还将军。`, `Wins the pawn back, with check.`)]] },
      { t: 'key', html: Z(`黑方要点：<br>① 1…e5、…Nc6、…Nf6/…Bc5：中心 + 出子；<br>② 白方攻击 f7 时（Ng5）：…d5！挡斜线、反击中心；<br>③ 白象 b5 攻击马：…a6 问它；<br>④ 白方早出后（Qh5）：…Nc6、…g6、…Nf6，一边防守一边出子（见“不浪费步数”）。`, `Black's key points:<br>① 1…e5, …Nc6, …Nf6/…Bc5: center + development;<br>② when White hits f7 (Ng5): …d5! blocks and counterattacks;<br>③ when the bishop pins on b5: ask it with …a6;<br>④ early queen (Qh5): …Nc6, …g6, …Nf6, defending while developing (see "Don't waste moves").`) },
    ],
    fey: {
      ask: [Z(`白方 4.Ng5 攻击 f7 时，黑方为什么走 …d5，而不是用别的子保护 f7？`, `When White plays 4.Ng5, why …d5 instead of just defending f7?`), Z(`5…Na5 为什么比 5…Nxd5 好？`, `Why is 5…Na5 better than 5…Nxd5?`), Z(`西班牙换马后白方吃 e5，黑方怎么拿回来？`, `In the Ruy Exchange, how does Black win back e5?`)],
      check: [Z(`…d5 挡住 c4 象，同时反击中心`, `…d5 blocks the c4 bishop and counterattacks`), Z(`…Na5 带先手攻象，不让白方继续攻 f7`, `…Na5 hits the bishop with tempo, stopping the f7 attack`), Z(`…Qd4 捉双 e5 马和 e4 兵`, `…Qd4 forks the e5 knight and e4 pawn`)],
      listener: [Z(`给爸爸摆炸肝攻击的威胁，问他：“f7 被几个子攻击？几个子保护？”`, `Show Dad the Fried Liver threat and ask him: "How many pieces attack f7? How many defend it?"`)],
    },
    cards: [
      [Z(`3…Nf6 4.Ng5 之后黑方走什么？`, `After 3…Nf6 4.Ng5, what does Black play?`), Z(`4…d5 5.exd5 Na5！（不要 5…Nxd5）`, `4…d5 5.exd5 Na5! (not 5…Nxd5)`)],
      [Z(`西班牙换马变化 5.Nxe5 之后？`, `Ruy Exchange after 5.Nxe5?`), Z(`5…Qd4！捉双，拿回兵。`, `5…Qd4! A fork that regains the pawn.`)],
    ],
  };

  L['o-black-d4'] = {
    title: Z(`黑方：应对 1.d4`, `Black vs 1.d4`),
    node: Z(`黑方对 1.d4`, `Black vs 1.d4`),
    oneLine: Z(`用 1…d5 稳稳占住中心，…e6 支持它；对付伦敦体系，用 …c5 + …Qb6 攻击白方最弱的 b2。`, `Hold the center with 1…d5 and support it with …e6; against the London, hit White's weak b2 with …c5 and …Qb6.`),
    blocks: [
      { t: 'board', title: Z(`后翼弃兵拒绝（QGD）`, `Queen's Gambit Declined`), fen: START, note: Z(`最稳健的应对之一。`, `One of the most solid replies.`), moves: [['d4', ''], ['d5', Z(`占中心。`, `Claims the center.`), ['p-center']], ['c4', Z(`白方“弃”c 兵，想把黑方 d5 兵引开。`, `White "offers" the c-pawn to lure the d5 pawn away.`)], ['e6', Z(`用 e 兵支持 d5，守住中心。缺点：c8 象被挡在里面（坏象的典型来源）。`, `Supports d5 with the e-pawn and holds the center. Downside: the c8 bishop is shut in (a classic bad bishop).`), ['p-center']], ['Nc3', ''], ['Nf6', ''], ['Bg5', Z(`白象牵制 f6 马。`, `White pins the f6 knight.`)], ['Be7', Z(`解除牵制，准备易位。`, `Breaks the pin, prepares castling.`)], ['e3', ''], ['O-O', Z(`易位。`, `Castle.`), ['p-king']], ['Nf3', ''], ['h6', Z(`问象：换还是退？`, `Asks the bishop: trade or retreat?`), ['p-pressure']], ['Bh4', ''], ['b6', Z(`准备 …Bb7：把“坏象”从另一条斜线调出来，解决 QGD 最大的问题。`, `Prepares …Bb7: bringing the "bad bishop" out on another diagonal, solving the QGD's main problem.`), ['s-bishops']]] },
      { t: 'board', title: Z(`陷阱：别想守住弃兵`, `Trap: don't try to keep the gambit pawn`), fen: START, note: Z(`黑方吃了 c4 兵，然后硬要守住它。`, `Black takes on c4 and then tries hard to keep the pawn.`), moves: [['d4', ''], ['d5', ''], ['c4', ''], ['dxc4', Z(`吃兵本身没问题（后翼弃兵接受）。`, `Taking is fine (Queen's Gambit Accepted).`)], ['e3', Z(`白方准备 Bxc4 拿回兵。`, `White prepares Bxc4 to win it back.`)], ['b5', Z(`贪！想用兵守住多的兵。`, `Greedy! Trying to hold the extra pawn with pawns.`), ['p-tempo']], ['a4', ''], ['c6', ''], ['axb5', ''], ['cxb5', ''], ['Qf3', Z(`后沿长斜线直接攻击 a8 车，黑方会丢车。守弃兵只会打乱自己的阵型。`, `The queen hits the a8 rook down the long diagonal, and Black loses the rook. Clinging to the gambit pawn wrecked Black's position.`), ['p-think']]] },
      { t: 'board', title: Z(`对伦敦体系：…c5 + …Qb6`, `Against the London: …c5 + …Qb6`), fen: START, note: Z(`伦敦体系很多人爱用：Bf4、e3、c3，然后不管对手走什么都一样摆。黑方要找它的弱点。`, `The London is popular: Bf4, e3, c3, the same setup against everything. Black should target its weak spot.`), moves: [['d4', ''], ['d5', ''], ['Bf4', Z(`象早早出来了，可是它离开 c1 后，b2 兵就少了保护。`, `The bishop comes out early, but once it leaves c1, b2 loses a defender.`)], ['Nf6', ''], ['e3', ''], ['c5', Z(`挑战 d4，打开后到 b6 的路。`, `Challenges d4 and opens the queen's path to b6.`), ['p-center']], ['c3', ''], ['Nc6', ''], ['Nd2', ''], ['Qb6', Z(`攻击 b2！白方必须花时间保护它，不能按自己的计划舒舒服服地摆。这就是“让对方难受”。`, `Hits b2! White must spend time defending it instead of calmly following the setup. That's making them uncomfortable.`), ['p-pressure']]] },
      { t: 'key', html: Z(`黑方对 1.d4 的要点：<br>① 1…d5 占中心，2.c4 后 …e6 支持；<br>② 解决 c8 坏象：…b6 + …Bb7，或者 …dxc4 + …c5；<br>③ 吃了弃兵不要硬守，正常出子；<br>④ 对伦敦体系：…c5、…Nc6、…Qb6 攻击 b2。`, `Black's key points vs 1.d4:<br>① 1…d5 for the center, …e6 to support it after 2.c4;<br>② fix the bad c8 bishop: …b6 + …Bb7, or …dxc4 + …c5;<br>③ if you take the gambit pawn, don't cling to it; just develop;<br>④ vs the London: …c5, …Nc6, …Qb6 hitting b2.`) },
    ],
    fey: {
      ask: [Z(`QGD 里黑方最大的问题是哪个子？怎么解决？`, `What is Black's biggest problem piece in the QGD, and how is it fixed?`), Z(`为什么吃了 c4 兵以后不要用 …b5 守？`, `Why not defend the c4 pawn with …b5?`), Z(`对伦敦体系为什么走 …Qb6？`, `Why …Qb6 against the London?`)],
      check: [Z(`c8 象被 e6、d5 挡住；…b6 + …Bb7`, `The c8 bishop is blocked by e6/d5; …b6 + …Bb7`), Z(`守兵浪费步数、打开斜线，Qf3 抓车`, `Holding it wastes time and opens the diagonal; Qf3 wins the rook`), Z(`Bf4 离开后 b2 弱，攻击它让白方难受`, `After Bf4 leaves, b2 is weak; hitting it makes White uncomfortable`)],
      listener: [Z(`给爸爸解释“弃兵”是什么意思，为什么对方愿意送一个兵。`, `Explain to Dad what a "gambit" is, and why someone would give a pawn away.`)],
    },
    cards: [
      [Z(`QGD 中 c8 坏象怎么解决？`, `How do you fix the bad c8 bishop in the QGD?`), Z(`…b6 + …Bb7，或者 …dxc4 后走 …c5 打开斜线。`, `…b6 + …Bb7, or …dxc4 followed by …c5 to open lines.`)],
      [Z(`黑方对伦敦体系的典型反击？`, `Black's typical counter vs the London?`), Z(`…c5、…Nc6、…Qb6 攻击 b2。`, `…c5, …Nc6, …Qb6 hitting b2.`)],
    ],
  };

  /* =============================== 盲棋 =============================== */
  L['b-why'] = {
    title: Z(`盲棋怎么练：路线图`, `Blindfold chess: the training path`),
    node: Z(`盲棋路线`, `Blindfold path`),
    oneLine: Z(`盲棋不是天赋，是一步步练出来的“脑中棋盘”。先认格子，再想象线路，再跟踪棋谱，最后才盲下整盘。`, `Blindfold chess isn't a gift; it's a "board in your head" built step by step: squares first, then lines, then following games, and only then playing whole games.`),
    blocks: [
      { t: 'p', html: Z(`为什么练盲棋？它训练<b>工作记忆</b>和<b>空间想象</b>。对下棋本身也有直接帮助：计算时，你本来就要在脑子里“走”好几步。`, `Why train blindfold? It builds <b>working memory</b> and <b>spatial visualization</b>. It also helps your chess directly: calculating means "moving" pieces in your head anyway.`) },
      { t: 'key', html: Z(`需要先掌握：① 规则；② 棋谱记法（能读写 e4、Nf3）。<br>然后按 5 级往上练，每天 5–10 分钟：<br><b>第 1 级</b> 格子颜色：听到 “e4”，不看棋盘说出深色还是浅色；<br><b>第 2 级</b> 找格子：没有坐标的棋盘上点出格子；<br><b>第 3 级</b> 线路：想象马的走法、象的斜线（“马从 b1 到 f5 要几步？”）；<br><b>第 4 级</b> 跟踪棋谱：只看/听棋谱，在脑中摆出局面，回答“某格上是什么子”；<br><b>第 5 级</b> 盲下：先只盲一方，从很少的子开始（比如王兵残局），再到整盘。`, `Prerequisites: ① the rules; ② notation (read and write e4, Nf3).<br>Then climb 5 levels, 5–10 minutes a day:<br><b>Level 1</b> square colors: hear "e4" and say light or dark without looking;<br><b>Level 2</b> find squares on a board with no coordinates;<br><b>Level 3</b> lines: imagine knight paths and bishop diagonals ("how many moves from b1 to f5?");<br><b>Level 4</b> follow notation: read or hear moves, keep the position in your head, answer "what is on this square?";<br><b>Level 5</b> play blind: start blind against a few pieces (e.g. king-and-pawn endings), then whole games.`) },
      { t: 'plain', html: Z(`像学开车：先认路标（格子），再记几条常走的路（斜线、马步），然后坐在副驾驶跟着导航在脑中想象路线（跟踪棋谱），最后才自己闭眼……（当然开车不能闭眼）。`, `Like learning to drive somewhere new: first learn the street names (squares), then a few common routes (diagonals, knight hops), then follow a route in your head from the passenger seat (following notation), and only then drive it yourself.`) },
      { t: 'tip', html: Z(`小技巧：<br>• 每个格子说出声来（“e4，浅色”）；<br>• 记住几条“地标”：a1 深色、h1 浅色；d1 白后站在浅色格（“后站同色格”）；两条长对角线 a1–h8（全深色）、h1–a8（全浅色）；<br>• 任何课程里的棋盘演示都可以点 🙈 变成盲棋模式：只看棋谱一步步走，最后再看答案。<br>• 第 5 级可以在 lichess 上开盲棋模式（免费），或者和爸爸用口述的方式下。`, `Tips:<br>• say every square aloud ("e4, light");<br>• memorize landmarks: a1 dark, h1 light; White's queen starts on a light square ("queen on her color"); the long diagonals a1–h8 (all dark) and h1–a8 (all light);<br>• every board demo in this course has a 🙈 button that hides the pieces: follow the notation, then check;<br>• for level 5, lichess has a free blindfold mode, or play Dad by calling out moves.`) },
    ],
    fey: {
      ask: [Z(`盲棋的 5 个等级是什么？为什么是这个顺序？`, `What are the 5 levels, and why that order?`)],
      check: [Z(`颜色 → 找格子 → 线路 → 跟踪棋谱 → 盲下`, `Colors → squares → lines → following notation → playing`), Z(`先打地基（格子），再盖楼（局面）`, `Foundation (squares) before building (positions)`)],
      listener: [Z(`两个人互相出题：一个说格子名，另一个闭眼说颜色。`, `Two people quiz each other: one names a square, the other (eyes closed) says its color.`)],
    },
    cards: [
      [Z(`怎样不看棋盘判断格子颜色？`, `How do you tell a square's color without looking?`), Z(`把字母换成数字（a=1…h=8），加上行数：和是偶数 → 深色，奇数 → 浅色。例：e4 = 5+4 = 9 → 浅色。`, `Turn the letter into a number (a=1…h=8) and add the rank: even = dark, odd = light. e4 = 5+4 = 9 → light.`)],
      [Z(`两条长对角线分别是什么颜色？`, `What colors are the two long diagonals?`), Z(`a1–h8 全是深色，h1–a8 全是浅色。`, `a1–h8 all dark, h1–a8 all light.`)],
    ],
  };
  L['b-colors'] = {
    title: Z(`第 1 级：格子颜色`, `Level 1: square colors`), node: Z(`格子颜色`, `Square colors`),
    oneLine: Z(`听到格子名，不看棋盘说出颜色。目标：20 题全对、平均每题 3 秒以内。`, `Hear a square, say its color without looking. Goal: 20/20 at under 3 seconds each.`),
    blocks: [
      { t: 'key', html: Z(`规则：a=1, b=2 … h=8，加上行数。<b>偶数 = 深色，奇数 = 浅色。</b>`, `Rule: a=1, b=2 … h=8, plus the rank. <b>Even = dark, odd = light.</b>`) },
      { t: 'trainer', kind: 'color', title: Z(`练习：说出颜色`, `Drill: name the color`) },
    ],
    cards: [],
  };
  L['b-squares'] = {
    title: Z(`第 2 级：找格子`, `Level 2: find the square`), node: Z(`找格子`, `Find squares`),
    oneLine: Z(`在没有坐标的棋盘上点出格子。先从白方视角练，熟练后切换到黑方视角。`, `Click squares on a board with no coordinates. Start from White's side, then switch to Black's.`),
    blocks: [{ t: 'trainer', kind: 'square', title: Z(`练习：点出格子`, `Drill: click the square`) }],
    cards: [],
  };
  L['b-knight'] = {
    title: Z(`第 3 级：马的路线`, `Level 3: knight routes`), node: Z(`马的路线`, `Knight routes`),
    oneLine: Z(`不看棋盘，想出马从一格到另一格最少要几步。答完会在棋盘上显示一条路线。`, `Without looking, work out the fewest knight moves between two squares. The board then shows a route.`),
    blocks: [{ t: 'trainer', kind: 'knight', title: Z(`练习：马要几步？`, `Drill: how many knight moves?`) }],
    cards: [],
  };
  L['b-replay'] = {
    title: Z(`第 4 级：跟踪棋谱`, `Level 4: follow the moves`), node: Z(`跟踪棋谱`, `Follow moves`),
    oneLine: Z(`只看棋谱，在脑子里摆出局面，然后回答“这个格子上现在是什么”。`, `Read the moves only, keep the position in your head, then answer "what is on this square now?"`),
    blocks: [{ t: 'trainer', kind: 'replay', title: Z(`练习：脑中摆棋`, `Drill: board in your head`) }],
    cards: [],
  };

  /* =============================== 给已有中文课加上费曼和复习卡 =============================== */
  const add = (id, obj) => { if (L[id]) Object.assign(L[id], obj); };
  add('e-active-king', {
    node: Z(`积极的王`, `Active king`),
    fey: { ask: [Z(`为什么中局要藏王、残局却要让王冲出去？`, `Why hide the king in the middlegame but activate it in the endgame?`), Z(`列蒂排局里，白王为什么走斜线？`, `In the Réti study, why does the king walk diagonally?`)], check: [Z(`残局危险少，王是战斗力量`, `Fewer dangers in the endgame, so the king becomes a fighter`), Z(`斜走和直走一样快，可以同时接近两个目标`, `Diagonal is as fast as straight, so it approaches two targets at once`)], listener: [Z(`用“总司令亲自上阵”讲给爸爸听。`, `Explain the "general joins the battle" idea to Dad.`)] },
    cards: [[Z(`残局第一件事是什么？`, `First thing to do in an endgame?`), Z(`把王走向中心或战场。`, `Bring the king to the center or the action.`)]],
  });
  add('e-passed', {
    node: Z(`通路兵`, `Passed pawn`),
    fey: { ask: [Z(`怎么判断一个兵是不是通路兵？`, `How do you tell if a pawn is passed?`), Z(`就算通路兵升不了变，它有什么用？`, `What use is a passed pawn even if it can't promote?`)], check: [Z(`本线和相邻两线前面都没有对方的兵`, `No enemy pawns ahead on its file or the two neighbouring files`), Z(`牵制住对方一个子（常常是王）`, `It ties down an enemy piece (often the king)`)], listener: [Z(`用“回家路上没有拦路人”讲给爸爸。`, `Use the "nobody blocking the road home" picture.`)] },
    cards: [[Z(`通路兵的定义？`, `Definition of a passed pawn?`), Z(`前进路上，本直线和左右相邻直线都没有对方的兵。`, `No enemy pawns in front of it on its own file or adjacent files.`)]],
  });
  add('e-zugzwang', {
    node: Z(`楚茨文克`, `Zugzwang`),
    fey: { ask: [Z(`楚茨文克是什么？为什么在兵残局里特别常见？`, `What is zugzwang, and why is it common in pawn endings?`)], check: [Z(`必须走棋，但每一步都变坏`, `You must move, but every move makes it worse`), Z(`兵残局子少，选择少，“闲着”很宝贵`, `Few pieces, few options; spare moves are precious`)], listener: [Z(`用“窄桥对峙”讲给爸爸。`, `Use the "standoff on a narrow bridge" picture.`)] },
    cards: [[Z(`楚茨文克的意思？`, `What does zugzwang mean?`), Z(`轮到你走，可是走哪一步都会变坏。`, `It's your move, and every move makes things worse.`)]],
  });
  add('e-opposition', {
    node: Z(`对王`, `Opposition`),
    fey: { ask: [Z(`什么叫“占有对王”？`, `What does "having the opposition" mean?`), Z(`防守方的三句口诀是什么？`, `What are the defender's three rules?`), Z(`进攻方为什么要“王先走，兵后走”？`, `Why should the attacker move the king before the pawn?`)], check: [Z(`两王面对面隔一格，并且轮到对方走`, `Kings face each other one square apart, and it's the opponent's move`), Z(`抢对王；被兵将军站兵正前方；直退`, `Take the opposition; when checked by the pawn, stand in front of it; retreat straight back`), Z(`王在前面开路，兵留着当“闲着”`, `The king clears the way; the pawn is kept as a spare move`)], listener: [Z(`用“走廊里两个人面对面，谁先动谁让路”讲给爸爸。`, `Use the "two people facing off in a corridor" picture.`)] },
    cards: [[Z(`防守王兵残局的三句口诀？`, `The defender's three rules in K+P vs K?`), Z(`抢对王；被兵将军时站到兵的正前方；对方王后退时直退。`, `Take the opposition; when the pawn checks, stand right in front of it; when their king steps back, retreat straight back.`)], [Z(`“占有对王”是什么意思？`, `What does "having the opposition" mean?`), Z(`两王同线相对、中间隔一格，并且轮到对方走。`, `Kings on the same line one square apart, with the opponent to move.`)]],
  });
  add('e-keysquares', {
    node: Z(`关键格`, `Key squares`),
    fey: { ask: [Z(`兵在 e4 时关键格是哪几个？兵在 e5 呢？`, `Which are the key squares for a pawn on e4? On e5?`), Z(`关键格和对王有什么关系？`, `How are key squares related to the opposition?`)], check: [Z(`e4：d6 e6 f6；e5：再加 d7 e7 f7`, `e4: d6 e6 f6; e5: plus d7 e7 f7`), Z(`进攻方抢关键格，防守方用对王挡住`, `The attacker fights for key squares; the defender blocks them with the opposition`)], listener: [Z(`用“城门前的桥头堡”讲给爸爸。`, `Use the "bridgeheads in front of the castle gate" picture.`)] },
    cards: [[Z(`兵在第 2–4 横线时，关键格在哪？`, `Key squares for a pawn on ranks 2–4?`), Z(`兵前方隔一行的 3 个格子（本线和左右两线）。`, `The three squares two ranks ahead (its file and both neighbours).`)]],
  });
  add('e-square', {
    node: Z(`正方形法则`, `Rule of the square`),
    fey: { ask: [Z(`正方形怎么画？怎么判断？`, `How do you draw the square, and how do you use it?`), Z(`兵在第 2 横线时要注意什么？`, `What changes when the pawn is on its second rank?`)], check: [Z(`兵到升变格为一边画正方形；防守方走时能进框就追得上`, `Side = pawn to queening square; if the defending king can step in (on its move), it catches the pawn`), Z(`从第 3 横线开始画（兵能走两格）`, `Draw it from the third rank (the pawn can jump two)`)], listener: [Z(`让爸爸随便摆王和兵，你画正方形判断追不追得上。`, `Dad places a king and pawn anywhere; you judge with the square.`)] },
    cards: [[Z(`正方形法则怎么用？`, `How does the rule of the square work?`), Z(`以兵到升变格为边画正方形，轮到防守方时王能走进框就追得上。`, `Draw a square with the pawn's path to promotion as one side; if the defending king can enter it on its move, it catches the pawn.`)]],
  });
  add('e-rookpawn', {
    node: Z(`边线兵`, `Rook pawn`),
    fey: { ask: [Z(`为什么边线兵最难赢？`, `Why is a rook pawn the hardest to win with?`)], check: [Z(`只有一侧可以绕，防守王躲角落，容易逼和`, `Only one side to go around; the defending king hides in the corner; stalemate tricks`)], listener: [Z(`用“贴着墙走”的比喻讲给爸爸。`, `Use the "walking along a wall" picture.`)] },
    cards: [[Z(`边线兵残局，防守方怎么守和？`, `How does the defender draw against a rook pawn?`), Z(`把王送进升变格所在的角落，来回走。`, `Get the king into the promotion corner and shuffle there.`)]],
  });
  add('e-outside', {
    node: Z(`外部通路兵`, `Outside passer`),
    fey: { ask: [Z(`外部通路兵的主要作用？`, `What is the main job of an outside passed pawn?`)], check: [Z(`把对方的王引开，自己的王去另一边吃兵`, `Decoy the enemy king, then your king eats pawns on the other side`)], listener: [Z(`用“声东击西”讲给爸爸。`, `Use the "feint left, strike right" picture.`)] },
    cards: [[Z(`外部通路兵为什么厉害？`, `Why is an outside passed pawn strong?`), Z(`它能把对方的王引到远处，让你的王去另一边吃兵。`, `It decoys the enemy king far away while your king raids the other side.`)]],
  });
  add('s-bishops', {
    node: Z(`好象坏象`, `Good/bad bishop`),
    fey: { ask: [Z(`怎么判断一个象是好象还是坏象？`, `How do you tell a good bishop from a bad one?`), Z(`对付坏象的三种办法？`, `Three ways to deal with a bad bishop?`)], check: [Z(`看自己固定的兵站在哪种颜色上`, `Look at which color your fixed pawns stand on`), Z(`换掉它、调到兵链外、改变兵的颜色`, `Trade it, reroute it outside the pawn chain, change the pawn colors`)], listener: [Z(`用“家具摆在地砖上”讲给爸爸。`, `Use the "furniture on floor tiles" picture.`)] },
    cards: [[Z(`坏象的定义？`, `Definition of a bad bishop?`), Z(`自己的固定兵大多在和它同色的格子上，被自己的兵挡住。`, `Most of your fixed pawns are on its color, so your own pawns block it.`)], [Z(`只剩一个象时，兵放在什么颜色？`, `With one bishop left, where do your pawns go?`), Z(`放在和象相反颜色的格子上。`, `On squares of the opposite color to the bishop.`)]],
  });
  add('s-files', {
    node: Z(`开放线`, `Open files`),
    fey: { ask: [Z(`开放直线和半开放直线有什么区别？`, `Open file vs half-open file?`), Z(`为什么车喜欢第七横线？`, `Why do rooks love the seventh rank?`)], check: [Z(`开放：双方都没兵；半开放：只有对方的兵`, `Open: no pawns; half-open: only enemy pawns`), Z(`从侧面吃原位的兵，困住底线的王`, `It eats unmoved pawns from the side and traps the king on the back rank`)], listener: [Z(`用“卡车走没有路障的高速公路”讲给爸爸。`, `Use the "truck on a highway with no roadblocks" picture.`)] },
    cards: [[Z(`车最好放在哪里？`, `Where do rooks belong?`), Z(`开放线上，最终冲到对方第七横线。`, `On open files, heading for the opponent's seventh rank.`)]],
  });
  add('s-pawns', {
    node: Z(`弱兵`, `Weak pawns`),
    fey: { ask: [Z(`孤兵、叠兵、落后兵分别是什么？`, `What are isolated, doubled, and backward pawns?`), Z(`对付落后兵的口诀？`, `How do you attack a backward pawn?`)], check: [Z(`孤兵：旁边线没自己的兵；叠兵：同一线两个；落后兵：邻兵都在前面、自己不能前进`, `Isolated: no friendly pawns on neighbouring files; doubled: two on one file; backward: neighbours advanced, it can't safely advance`), Z(`先占它前面的格子，再用车在半开放线攻击`, `Occupy the square in front, then attack it with rooks on the half-open file`)], listener: [Z(`用“没有队友的士兵”讲给爸爸。`, `Use the "soldier without teammates" picture.`)] },
    cards: [[Z(`孤兵的强弱两面？`, `Strengths and weaknesses of an isolated pawn?`), Z(`弱：要子保护、前面格子成对方据点、残局更弱。强：空间大、半开放线、适合中局进攻。`, `Weak: needs piece protection, the square in front becomes an enemy outpost, worse in endgames. Strong: space, half-open files, good for middlegame attacks.`)]],
  });

  /* =============================== 盲棋 · 跟踪棋谱的题库 =============================== */
  window.REPLAY_LINES = [
    'e4 e5 Nf3 Nc6 Bc4 Bc5',
    'd4 d5 c4 e6 Nc3 Nf6',
    'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6',
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6',
    'e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6',
    'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 Qb6',
    'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5',
    'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#',
    'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6',
    'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6',
  ];
})();
