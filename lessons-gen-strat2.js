/* 《通向大师之路 5·战略教程》第 8–12 章：开放线攻王、弱格、弱格群、通路兵与孤兵、中心。
 * 所有局面和推荐着法都用 Stockfish 检查过（评估都是白方视角）。 */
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

  /* ========================= 第八章 开放直线和攻王 ========================= */
  L['st-files-attack'] = {
    title: Z(`开放直线：叠车、前哨和攻王`, `Open files: doubled rooks, outposts and attacking the king`),
    node: Z(`开放线攻王`, `Files & attack`),
    oneLine: Z(`开放直线是车的高速公路：两个车叠在一起去抢它，用马在线上占一个有兵保护的前哨，等对方的王还在中心时，这条路就直通王的家门口。`, `An open file is a highway for rooks: double them to win it, plant a pawn-supported knight outpost on it, and if the enemy king is still in the center, the highway leads straight to its front door.`),
    blocks: [
      { t: 'p', html: Z(`上一课（开放直线和第七横线）讲了：车要放在<b>没有兵挡路</b>的直线上。这一课讲三件更进一步的事：<br>① 两个车都想要同一条线时，谁赢？<br>② 对方把线上的入口都守住了，怎么办？<br>③ 怎样用开放线去<b>攻王</b>？`, `The previous lesson (open files and the seventh rank) said: rooks belong on files with <b>no pawns in the way</b>. This lesson goes three steps further:<br>① when both sides want the same file, who wins it?<br>② what if the opponent guards every entry square on it?<br>③ how do you use an open file to <b>attack the king</b>?`) },
      { t: 'plain', html: Z(`想象一条没有红绿灯的大马路通向对方的家。两辆卡车（两个车）一前一后开过去，比一辆车有力得多：前面那辆被拦住，后面那辆马上补上。如果在路中间再建一个“检查站”（马的前哨），对方的车就过不来了。`, `Picture a big road with no traffic lights leading to the enemy's house. Two trucks (two rooks) driving one behind the other are much stronger than one: if the front one is stopped, the back one takes over at once. Build a "checkpoint" in the middle of the road (a knight outpost) and the enemy's trucks can't get through.`) },
      ...idea(Z(`核心想法 1：叠车抢开放线`, `Core idea 1: double rooks to win the open file`), [`把两个车放在同一条开放直线上，赢下这条线的控制权，然后冲进第七横线。`, `直线上的争夺是“数数”：哪一方在这条线上的子多，哪一方最后吃。两个车一前一后互相保护，对方单车挡不住；车冲到第七横线后能从侧面吃还在原位的兵，还能把王困在底线。`, `得到一条长期的进攻通道；对方的子要花时间去堵入口，变得被动。`, `车离开了自己的底线，自己的王也可能出现“底线弱点”；如果对方也叠车，交换后可能什么都得不到。`, `Put both rooks on the same open file, win control of it, then break into the seventh rank.`, `A fight for a file is a counting game: whoever has more pieces on it gets the last capture. Two rooks in a row protect each other, so a single enemy rook can't hold them; a rook on the seventh attacks pawns still on their home squares from the side and traps the king on the back rank.`, `A lasting attacking channel; the opponent's pieces have to spend time plugging the entry squares and become passive.`, `Rooks leave your own back rank, so your king may get a back-rank weakness; if the opponent doubles too, the trades may leave nothing.`]),
      {
        t: 'board', title: Z(`抢 c 线：车上第七横线，再叠车`, `Winning the c-file: rook to the seventh, then double`), fen: 'r4rk1/pp3ppp/4pn2/3p4/3P4/4PN2/PP3PPP/2R2RK1 w - - 0 1',
        note: Z(`子力完全相等，c 线是唯一的开放直线。白方先走，车已经在 c 线上，黑方的两个车还没上线。（Stockfish：白方稍好，约 +0.2。）`, `Material is equal and the c-file is the only open file. White moves first; the white rook is already on it while Black's rooks are not. (Stockfish: White slightly better, about +0.2.)`),
        marks: { b: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'] },
        moves: [
          ['Rc7', Z(`抢先冲进第七横线！车攻击 b7，也压住黑方整个第七横线。`, `Into the seventh rank first! The rook hits b7 and presses on Black's whole second rank.`), ['s-files']],
          ['Rab8', Z(`黑方：最好的防守，用车保护 b7。（如果 1…b6，2.Rfc1 叠车，白方明显更好，约 +1.4。）`, `Black's best defence: guard b7 with the rook. (If 1…b6, 2.Rfc1 doubles and White is clearly better, about +1.4.)`)],
          ['Rfc1', Z(`叠车：第二个车站到 c 线上，在后面支援 c7 车。现在 c 线上白方 2 个车，黑方 0 个。`, `Doubling: the second rook joins the c-file behind the c7 rook. Now White has 2 rooks on the file and Black has none.`), ['s-files']],
          ['Rfc8', Z(`黑方想用车去“抢回”c 线——这是错误！黑方的底线没有“透气孔”（f7、g7、h7 兵都在原位）。正确的是 2…Ne8，用马挡住 c7、d6，局面大致平衡。`, `Black tries to contest the c-file with a rook. This is a mistake! Black's back rank has no air (f7, g7, h7 are unmoved). Correct was 2…Ne8, guarding c7 and d6, roughly level.`)],
          ['Rxc8+', Z(`换车，带将军。`, `Trade rooks with check.`)],
          ['Rxc8', ''],
          ['Rxc8+', Z(`叠车的好处：白方在 c 线上多一个车，所以“最后一个吃”的是白方。`, `This is the point of doubling: White has one more rook on the file, so White makes the last capture.`)],
          ['Ne8', Z(`只能用马挡。`, `The only block is the knight.`)],
          ['Rxe8#', Z(`底线杀。开放线 + 底线弱点 = 致命。`, `Back-rank mate. Open file + back-rank weakness = deadly.`), ['pz-mate']],
        ],
      },
      ...idea(Z(`核心想法 2：开放线上的前哨据点`, `Core idea 2: an outpost on the open file`), [`在开放直线上找一个对方兵赶不走、自己兵能保护的格子（如 c5、d5、e5），把马放进去。`, `对方的车想沿这条线前进，一定要经过这个格子；马站在那里就像路障，自己却不会被兵赶走。即使对方用子来换马，自己用兵吃回后，这个兵常常变成保护通路兵或者继续堵住线。`, `马在前哨上攻击对方阵营深处的格子；对方的车在这条线上失去作用；自己的车在马后面随时准备上来。`, `需要对方的兵已经推过去（不能再赶马）；如果对方有象或马能换掉前哨的马，要算清楚换了以后的结构。`, `Find a square on the open file that enemy pawns can't attack and your pawn can defend (like c5, d5, e5) and put a knight there.`, `Any enemy rook advancing along the file must pass that square; the knight is a roadblock that no pawn can kick. If the opponent trades a piece for it, your pawn recaptures and often becomes a protected passed pawn or keeps blocking the file.`, `The knight hits squares deep in the enemy camp; the enemy rooks lose their file; your own rooks wait behind the knight.`, `It only works if the enemy pawns have already advanced past (so they can't kick it); if they have a bishop or knight to trade it off, check the structure after the trade.`]),
      {
        t: 'board', title: Z(`c5 前哨：马挡在开放线上`, `The c5 outpost: a knight blocking the open file`), fen: '2r2rk1/1b3ppp/p3pn2/1p1p4/3P4/1N2PN2/PP3PPP/2R2RK1 w - - 0 1',
        note: Z(`黑方走过 …a6 和 …b5，这样 c5 格再也不能被黑兵攻击，而 c5 正好在开放的 c 线上。（和卡塔兰里黑方走 …a6、…b5 后的情况一样！）`, `Black has played …a6 and …b5, so c5 can never be attacked by a black pawn, and c5 sits right on the open c-file. (Exactly what happens in the Catalan after Black's …a6 and …b5!)`),
        marks: { g: ['c5', 'e5'] },
        moves: [
          ['Nc5', Z(`马跳进前哨：攻击 b7 象和 a6 兵，同时挡住黑方 c8 车的路。d4 兵保护它，黑兵赶不走它。（Stockfish：白方好，约 +1.0。）`, `The knight jumps into the outpost: it hits the b7 bishop and a6, and blocks the c8 rook. The d4 pawn supports it and no black pawn can kick it. (Stockfish: White better, about +1.0.)`), ['ev-catalan']],
          ['Rc7', Z(`黑方：保护 b7，准备 …Rfc8 叠车，想以后用 …Nd7 换掉 c5 马。`, `Black guards b7 and prepares …Rfc8, planning …Nd7 later to trade the c5 knight.`)],
          ['Ne5', Z(`第二个马进入另一个前哨 e5（也是 d4 兵保护的格子）。两匹马都站在黑兵赶不走的格子上，白方占优（约 +1.2）。`, `The second knight takes another outpost, e5 (also supported by d4). Both knights stand where no black pawn can reach them, and White is better (about +1.2).`), ['p-pressure']],
        ],
      },
      ...idea(Z(`核心想法 3：用开放线攻击中心的王`, `Core idea 3: open files against a king stuck in the center`), [`对方的王还没易位，就打开 d 线或 e 线，把车放上去直冲王。`, `王在中心时，挡在它前面的只有 d、e 兵。这两个兵一换掉，d 线、e 线就是直通王的路；车在开放线上从远处就能将军、牵制。`, `往往能直接杀王，或者用牵制赢子。`, `要先出子、先易位，否则打开中心对自己也危险；常常要弃子才能把线打开，必须算清楚。`, `If the enemy king hasn't castled, open the d- or e-file and put rooks on it, aimed at the king.`, `A king in the center is shielded only by its d- and e-pawns. Once they're gone, those files lead straight to the king, and rooks on them can check and pin from far away.`, `Often a direct mating attack, or winning material through pins.`, `Develop and castle first, or opening the center hurts you too; often you must sacrifice to open lines, so calculate.`]),
      {
        t: 'board', title: Z(`经典：“歌剧院对局”（莫菲，1858）`, `Classic: the "Opera Game" (Morphy, 1858)`), fen: START,
        note: Z(`白方出子快、早易位；黑方的王一直留在 e8。看白方怎样用开放的 d 线杀王。（黑方好几步都不是好棋，这正是要学的地方。）`, `White develops fast and castles; Black's king stays on e8. Watch how White uses the open d-file to mate. (Several Black moves are poor, which is exactly the lesson.)`),
        moves: [
          ['e4', ''], ['e5', ''], ['Nf3', ''], ['d6', ''], ['d4', Z(`挑战中心。`, `Challenges the center.`), ['p-center']], ['Bg4', ''],
          ['dxe5', ''], ['Bxf3', Z(`黑方用象换马，白方出子更领先了。`, `Black gives up the bishop for the knight, which only helps White's development.`)], ['Qxf3', ''], ['dxe5', Z(`d 线已经完全开放了，而黑王还在 e8。`, `The d-file is now fully open, and Black's king is still on e8.`)],
          ['Bc4', Z(`出象，瞄准 f7。白方威胁 Qxf7#。`, `Develops and aims at f7; White threatens Qxf7#.`)], ['Nf6', ''], ['Qb3', Z(`后同时攻击 f7 和 b7。`, `The queen hits f7 and b7 at once.`)], ['Qe7', ''],
          ['Nc3', Z(`不贪 b7 兵，先出子。（Stockfish：白方已经大优。）`, `Ignores the b7 pawn and develops first. (Stockfish: White is already much better.)`)], ['c6', ''], ['Bg5', Z(`牵制 f6 马。白方的子全部出动，黑方的后翼子力还在家。`, `Pins the f6 knight. All of White's pieces are out; Black's queenside is still asleep.`)], ['b5', Z(`黑方想赶走 c4 象——但这一步又打开了后翼。`, `Black wants to kick the c4 bishop, but this opens the queenside further.`)],
          ['Nxb5', Z(`弃马！目的就是打开线，让车冲向王。Stockfish 认为这步是最强的（约 +5）。`, `A knight sacrifice! The point is to open lines for the rooks. Stockfish rates it the strongest move (about +5).`), ['pz-patterns']], ['cxb5', ''], ['Bxb5+', Z(`将军，同时牵制。`, `Check, and a pin.`)], ['Nbd7', ''],
          ['O-O-O', Z(`易位 = 车一步就到开放的 d 线上，三个子一起压 d7。`, `Castling puts the rook straight onto the open d-file; three pieces now hit d7.`), ['s-files']], ['Rd8', ''],
          ['Rxd7', Z(`用车换掉防守的马，继续撕开 d 线。`, `The rook takes the defending knight, ripping the d-file open.`)], ['Rxd7', ''],
          ['Rd1', Z(`第二个车马上补到 d 线上（叠车的思想）。`, `The second rook immediately joins the d-file (the doubling idea).`), ['s-files']], ['Qe6', ''],
          ['Bxd7+', ''], ['Nxd7', ''], ['Qb8+', Z(`弃后！把马引开。`, `A queen sacrifice! It deflects the knight.`), ['pz-patterns']], ['Nxb8', ''],
          ['Rd8#', Z(`开放的 d 线上，车杀王。王留在中心的代价。`, `Mate by the rook on the open d-file. The price of leaving the king in the center.`), ['pz-mate']],
        ],
      },
      { t: 'quiz', title: Z(`叠车的力量`, `The power of doubled rooks`), fen: '4r1k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1', prompt: Z(`e 线上白方两个车、黑方一个车。白先走，一步杀。`, `White has two rooks on the e-file, Black one. White to move: mate in one.`), answers: 'mate', ok: Z(`Rxe8#！白方在 e 线上的子比黑方多，所以最后一个吃的是白方；黑王又被自己的兵关在底线。`, `Rxe8#! White has more pieces on the e-file, so White makes the last capture, and Black's king is shut in by its own pawns.`), hint: Z(`数一数 e 线上双方各有几个子。`, `Count the pieces each side has on the e-file.`) },
      { t: 'key', html: Z(`① <b>开放线争夺 = 数数</b>：线上子多的一方赢；所以要<b>叠车</b>。<br>② 车要有<b>入口</b>（通常是第七横线）；入口全被堵住，就在线上占一个<b>有兵保护的前哨</b>，放马。<br>③ 对方王在中心时，<b>打开 d、e 线</b>，车直冲王；但前提是自己先出子、先易位。<br>④ 进攻之前看一眼自己的底线：车都走了，自己的王有没有“透气孔”？`, `① <b>A file fight is counting</b>: more pieces on the file wins it, so <b>double rooks</b>.<br>② Rooks need an <b>entry square</b> (usually on the seventh rank); if every entry is blocked, plant a <b>pawn-supported outpost</b> on the file and put a knight there.<br>③ When the enemy king is in the center, <b>open the d- and e-files</b> and aim the rooks at it, but only after you've developed and castled.<br>④ Before attacking, glance at your own back rank: with the rooks gone, does your king have air?`) },
      { t: 'tip', html: Z(`下卡塔兰时最常见的就是 c 线：黑方吃 c4 或走 …c5 以后 c 线会打开。习惯是 <b>Rc1 先放好，再把另一个车放到 d1 或 c 线</b>。黑方走了 …a6、…b5 以后，c5 是你的马的前哨（Nb3–c5 或 Nd2–b3–c5）。执黑卡罗-康时也反过来想：c 线是你的，…Rc8 先上。`, `In the Catalan it's usually the c-file: after Black takes on c4 or plays …c5, the c-file opens. Habit: <b>put a rook on c1 first, then the other on d1 or the c-file</b>. After Black's …a6 and …b5, c5 is an outpost for your knight (Nb3–c5 or Nd2–b3–c5). As Black in the Caro-Kann think the other way round: the c-file is yours, get …Rc8 in early.`) },
    ],
    fey: {
      ask: [Z(`两方都想要同一条开放线时，为什么叠车的一方能赢？`, `When both sides want the same open file, why does the side that doubles rooks win it?`), Z(`对方把开放线的入口全守住了，前哨马有什么用？`, `If every entry on the open file is guarded, what does an outpost knight do?`), Z(`为什么对方的王留在中心时，要打开 d 线或 e 线？`, `Why open the d- or e-file when the enemy king stays in the center?`)],
      check: [Z(`线上子多的一方最后一个吃`, `More pieces on the file = the last capture`), Z(`马挡住对方的车，又不会被兵赶走`, `The knight blocks enemy rooks and can't be kicked by pawns`), Z(`只有 d、e 兵挡着王；打开后车直冲王`, `Only the d- and e-pawns shield the king; open them and the rooks hit it`), Z(`先出子、先易位再开线；看好自己的底线`, `Develop and castle before opening lines; watch your own back rank`)],
      listener: [Z(`爸爸问：“车为什么非要两个排在一起？一个不行吗？”用“卡车”的比喻给他讲。`, `Dad asks: "Why do the rooks have to line up? Isn't one enough?" Explain with the truck picture.`)],
    },
    cards: [
      [Z(`为什么要叠车？`, `Why double rooks?`), Z(`开放线的争夺是数数：两个车互相保护，线上子多的一方最后一个吃，赢下这条线。`, `A file fight is counting: two rooks protect each other, and the side with more pieces on the file makes the last capture and owns it.`)],
      [Z(`开放线上的前哨马为什么强？`, `Why is an outpost knight on an open file strong?`), Z(`兵赶不走它，它挡住对方的车，还攻击对方阵营深处的格子。`, `No pawn can kick it, it blocks the enemy rooks, and it hits squares deep in the enemy camp.`)],
      [Z(`对方王在中心时为什么要开 d、e 线？`, `Why open the d/e-files against a king in the center?`), Z(`王前面只有 d、e 兵；兵一没，车就能从远处将军、牵制，直接攻王。`, `Only the d- and e-pawns shield it; once they're gone, rooks check and pin from afar.`)],
    ],
  };
  window.MAP_WHY['st-files-attack'] = [Z(`叠车：线上子多的赢`, `Doubling: more pieces win the file`), Z(`前哨马挡住对方的车`, `An outpost knight blocks enemy rooks`), Z(`王在中心就开 d、e 线`, `King in the center: open d/e-files`)];

  /* ========================= 第九章 弱格和强格 ========================= */
  L['st-weak-squares'] = {
    title: Z(`弱格和强格`, `Weak squares and strong squares`),
    node: Z(`弱格（洞）`, `Holes`),
    oneLine: Z(`兵只能往前走，所以兵走过去以后，它身后斜前方的格子就永远没有兵能保护了。这种格子叫“弱格”（洞），对方的马最喜欢跳进去长期驻扎。`, `Pawns only move forward, so once a pawn passes a square, no pawn can ever guard it again. Such a square is a "weak square" (a hole), and the enemy's knights love to settle there for good.`),
    blocks: [
      { t: 'p', html: Z(`<b>弱格（洞）</b>：在自己这一半棋盘上，<b>任何一个自己的兵都不可能再去攻击</b>的格子。<br><b>强格</b>：反过来，对你来说是一个对方兵赶不走、你的兵能保护的格子，也就是你的子的好据点。<br>同一个格子，对一方是弱格，对另一方就是强格。`, `<b>Weak square (hole)</b>: a square in your half of the board that <b>none of your pawns can ever attack again</b>.<br><b>Strong square</b>: the flip side: a square the enemy pawns can't attack and your pawn can support, a great post for your pieces.<br>The same square is weak for one side and strong for the other.`) },
      { t: 'plain', html: Z(`兵像只能往前走的门卫。门卫走到前面去了，他身后的门就再也没人看守，小偷（对方的马）可以住进来，而且赶不走。所以推兵之前要想：<b>我推了这个兵，哪个门就没人看了？</b>`, `Pawns are guards who can only walk forward. Once a guard walks ahead, the door behind him is never watched again, and a burglar (an enemy knight) can move in for good. So before pushing a pawn, ask: <b>which door will nobody guard after this push?</b>`) },
      ...idea(Z(`核心想法 1：弱格是怎样产生的`, `Core idea 1: how holes are created`), [`看懂哪一步兵会制造弱格，自己少走这种兵步，对方走了就去利用。`, `一个格子只能被旁边两条直线上的兵保护（比如 d5 只能被 c 兵、e 兵保护）。这两个兵都走过去、换掉或不存在时，这个格子就成了洞。兵不能后退，所以洞是<b>永久的</b>。`, `永久的弱点是战略计划的最好目标：你有好几十步的时间慢慢调马过去。`, `制造洞的兵步常常也有好处（抢空间、控制别的格子、出象），所以不是绝对不能走，而是要算清楚代价。`, `Learn which pawn moves create holes: avoid them yourself, and use them when the opponent makes them.`, `A square can only be guarded by pawns on the two neighboring files (d5 only by c- and e-pawns). Once both have advanced past it, been traded or are missing, the square is a hole. Pawns can't go back, so a hole is <b>permanent</b>.`, `A permanent weakness is the best target for a plan: you have dozens of moves to bring a knight there.`, `Hole-making pawn moves often have upsides (space, control of other squares, freeing a bishop), so they aren't forbidden; just weigh the price.`]),
      {
        t: 'board', title: Z(`西西里纳道夫：…e5 换来空间，留下 d5 洞`, `Sicilian Najdorf: …e5 gains space but leaves a hole on d5`), fen: START,
        note: Z(`黑方的 c 兵已经换掉了，再走 …e5，d5 格就没有黑兵能保护了。双方整盘棋都会围着 d5 打。`, `Black's c-pawn is already traded; after …e5 no black pawn can ever guard d5. The whole game will revolve around d5.`),
        marks: { g: ['d5'] },
        moves: [
          ['e4', ''], ['c5', ''], ['Nf3', ''], ['d6', ''], ['d4', ''], ['cxd4', Z(`黑方用 c 兵换掉白方的 d 兵——从这一刻起，黑方只剩 e 兵能保护 d5。`, `Black trades the c-pawn for White's d-pawn; from now on only Black's e-pawn can guard d5.`)], ['Nxd4', ''], ['Nf6', ''], ['Nc3', ''], ['a6', ''], ['Be2', ''],
          ['e5', Z(`黑方：赶走中心的马，抢空间。代价：e 兵走过了 d5，<b>d5 成了永久的洞</b>。`, `Black kicks the central knight and gains space. The price: the e-pawn has passed d5, and <b>d5 is now a permanent hole</b>.`), ['s-pawns']],
          ['Nb3', ''], ['Be7', ''], ['O-O', ''], ['O-O', Z(`局面大致平衡（Stockfish 约 +0.2）。白方的计划：Be3（或 Bg5 换掉守 d5 的 f6 马）、Nd5 占洞；黑方的计划：…Be6、…Nbd7–f6 守住 d5，再用 …d5 一步把洞“填掉”。`, `Roughly level (Stockfish about +0.2). White's plan: Be3 (or Bg5 to trade the f6 knight that guards d5) and Nd5 into the hole. Black's plan: …Be6, …Nbd7–f6 to hold d5, and ideally …d5 to fill the hole.`), ['p-pressure']],
        ],
      },
      ...idea(Z(`核心想法 2：用马占领弱格`, `Core idea 2: occupy the hole with a knight`), [`把马放进对方的洞里，最好再用自己的兵保护它。`, `马的力量来自位置：在洞里它不会被兵赶走，只能被对方的子换掉。马是短腿的子，最需要一个稳定的落脚点；而象在洞里常常被对方的兵挡住视线，所以“洞配马”最合适。`, `马在洞里能长期攻击对方阵营的好几个格子；对方要么一直防守，要么用一个好子去换它。`, `调马到洞里可能要好几步；如果对方有同色的象或马能换掉它，优势会变小。`, `Put a knight into the enemy hole, ideally backed by your own pawn.`, `A knight's strength is its square: in a hole no pawn can kick it, only a piece can trade it off. The short-legged knight needs a stable base more than any piece; a bishop in a hole is often blocked by pawns, so knights fit holes best.`, `The knight hits several squares in the enemy camp for a long time; the opponent must defend forever or give up a good piece for it.`, `Getting the knight there can take several moves; if the opponent can trade it off with a bishop or knight of the right color, the edge shrinks.`]),
      {
        t: 'board', title: Z(`荷兰石墙：…f5 + …d5 留下 e5 洞`, `Dutch Stonewall: …f5 + …d5 leave a hole on e5`), fen: START,
        note: Z(`白方走 g3、Bg2 的侧翼象体系，和 卡塔兰几乎一样。黑方用 f5、e6、d5、c6 筑起“石墙”，可是 e5 格再也没有黑兵能保护。`, `White uses the g3/Bg2 fianchetto, almost exactly the Catalan setup. Black builds a "stone wall" with f5, e6, d5, c6, but no black pawn can ever guard e5 again.`),
        marks: { g: ['e5'] },
        moves: [
          ['d4', ''], ['f5', Z(`黑方：f 兵抢 e4。代价：f 兵以后不能再保护 e5。`, `Black: the f-pawn grabs e4. The price: it can never guard e5 again.`)], ['g3', ''], ['Nf6', ''], ['Bg2', ''], ['e6', ''], ['Nf3', ''],
          ['d5', Z(`石墙完成：d5 + f5 牢牢控制 e4。但 d 兵也走过了 e5 旁边——<b>e5 是洞</b>。`, `The wall is complete: d5 + f5 clamp e4. But the d-pawn has also passed e5's neighbor file: <b>e5 is a hole</b>.`), ['s-pawns']],
          ['O-O', ''], ['Bd6', Z(`黑方：象守住 e5，这是石墙里黑方最好的子。`, `Black: the bishop guards e5; it's Black's best piece in the Stonewall.`)], ['c4', ''], ['c6', ''], ['b3', ''],
          ['Qe7', Z(`黑方：阻止 Ba3 换掉守 e5 的象（Ba3 现在会被 …Bxa3 …Qxa3 吃掉）。`, `Black stops Ba3 trading off the e5 guard (Ba3 now loses to …Bxa3 and …Qxa3).`)],
          ['Bb2', ''], ['O-O', ''],
          ['Ne5', Z(`马跳进洞里！d4 兵保护它，黑方没有兵能赶走它。马在 e5 压住 d7、f7、c6、g6。局面大致平衡（Stockfish 约 +0.2），但白方的计划非常清楚，黑方要用 …Nbd7 去换这匹马。`, `The knight jumps into the hole! The d4 pawn supports it and no black pawn can kick it. From e5 it eyes d7, f7, c6 and g6. Roughly level (Stockfish about +0.2), but White's plan is crystal clear, and Black must aim …Nbd7 to trade it.`), ['ev-catalan']],
        ],
      },
      {
        t: 'board', title: Z(`强马对坏象：d5 洞里的马`, `Good knight vs bad bishop: a knight in the d5 hole`), fen: '5k2/pp2bppp/3p4/3Np3/4P3/8/PPP2PPP/5K2 w - - 0 1',
        note: Z(`只剩马对象，兵数相等。马站在 d5 洞里，黑象被自己的 d6、e5 兵（都在黑格）挡住了。Stockfish：白方好一些（约 +0.5）。`, `Only knight vs bishop, equal pawns. The knight sits in the d5 hole; the black bishop is blocked by its own d6 and e5 pawns (both on dark squares). Stockfish: White somewhat better (about +0.5).`),
        marks: { g: ['d5'], r: ['d6', 'e5'] },
        moves: [
          ['Ke2', Z(`残局里王要走到中心。`, `In the endgame the king heads for the center.`)], ['Bd8', Z(`黑方：象想换个斜线出来（…Bb6 或 …Ba5）。`, `Black: the bishop looks for a new diagonal (…Bb6 or …Ba5).`)],
          ['Kd3', ''], ['Ke8', ''], ['Kc4', Z(`王也利用 d5 马控制的格子往前走，目标 b5、d5 后面的黑兵。马永远在那里，黑方不能动摇它。`, `The king advances using the squares the knight covers, eyeing b5 and the pawns behind d5. The knight sits there forever; Black can't shake it.`), ['s-bishops']], ['Kd7', ''],
        ],
      },
      { t: 'choice', fen: '5k2/pp2bppp/3p4/4p3/4P3/2N5/PPP2PPP/5K2 w - - 0 1', q: Z(`白马在 c3。哪个格子是黑方的“洞”，白马最应该去？`, `The white knight is on c3. Which square is Black's hole, the best home for the knight?`), options: [Z(`d5`, `d5`), Z(`f5`, `f5`), Z(`b5`, `b5`)], answer: 0, explain: Z(`d5：黑方的 c 兵已经没了，e 兵在 e5，已经走过去了，没有任何黑兵能再攻击 d5。f5 会被 …g6 赶走；b5 会被 …a6 赶走，它们都不是洞。`, `d5: Black has no c-pawn, and the e-pawn has already passed to e5, so no black pawn can ever attack d5. f5 can be hit by …g6 and b5 by …a6, so they aren't holes.`) },
      { t: 'key', html: Z(`① <b>洞 = 自己的兵永远打不到的格子</b>；它由兵的前进或交换产生，而且是永久的。<br>② 判断方法：看这个格子<b>旁边两条直线</b>上，自己还有没有兵在它<b>后面</b>。<br>③ 对方的洞：<b>用马去占</b>，最好有兵保护。<br>④ 自己的洞：用子守住它，或者想办法换掉能占领它的对方的马。`, `① <b>A hole = a square your pawns can never hit</b>; pawn advances or trades create it, and it's permanent.<br>② How to check: on the <b>two neighboring files</b>, do you still have a pawn <b>behind</b> that square?<br>③ An enemy hole: <b>occupy it with a knight</b>, ideally pawn-supported.<br>④ Your own hole: guard it with pieces, or trade off the enemy knight that wants it.`) },
      { t: 'tip', html: Z(`下卡罗-康时你的兵常在 c6、d5、e6：这时 e5 和 c5 是白方想要的格子（白方的推进变化里 e5 兵站在那里）。你的计划 …c5、…f6 就是去“打掉”白方的据点。下卡塔兰时反过来：黑方走了 …a6、…b5 后，<b>c5、c6 就是洞</b>，把马调过去。每次对方推兵，都问一句：“哪个格子没人看了？”`, `In the Caro-Kann your pawns often sit on c6, d5, e6: then e5 and c5 are the squares White wants (in the Advance the e5 pawn lives there). Your …c5 and …f6 breaks are how you knock out White's posts. In the Catalan it's the other way: after Black's …a6 and …b5, <b>c5 and c6 are holes</b>, so send a knight there. Every time the opponent pushes a pawn, ask: "Which square is nobody guarding now?"`) },
    ],
    fey: {
      ask: [Z(`为什么洞是“永久”的弱点？`, `Why is a hole a "permanent" weakness?`), Z(`为什么占洞的最好是马，而不是象？`, `Why is a knight, not a bishop, the best piece for a hole?`), Z(`纳道夫里黑方明知道 …e5 会留下 d5 洞，为什么还要走？`, `In the Najdorf, Black knows …e5 leaves a hole on d5. Why play it anyway?`)],
      check: [Z(`兵不能后退，走过去就再也打不到那个格子`, `Pawns can't go back; once past, they can never hit that square`), Z(`马需要稳定的落脚点，在洞里只能被子换掉`, `A knight needs a stable base; in a hole only a piece can trade it`), Z(`为了空间和赶走中心的马，代价换好处`, `For space and to kick the central knight: a price for a benefit`), Z(`看旁边两条线上后面有没有自己的兵`, `Check the two neighboring files for a pawn behind the square`)],
      listener: [Z(`爸爸问：“兵往前走不是好事吗？怎么会变弱？”用“门卫”的比喻讲给他听。`, `Dad asks: "Isn't pushing a pawn forward good? How can it make things weaker?" Use the guard picture.`)],
    },
    cards: [
      [Z(`什么是洞（弱格）？`, `What is a hole (weak square)?`), Z(`自己的兵再也打不到的格子。因为兵不能后退，所以它永远是弱点。`, `A square your pawns can never attack again; pawns can't go back, so it stays weak forever.`)],
      [Z(`为什么洞最适合马？`, `Why do holes suit knights best?`), Z(`马腿短，需要稳定的据点；在洞里兵赶不走它，只能拿一个子去换。`, `Knights are short-range and need a stable base; in a hole no pawn can kick it, so the opponent must spend a piece.`)],
      [Z(`推兵之前要问什么？`, `What should you ask before pushing a pawn?`), Z(`“推了以后，哪个格子没有兵看守了？对方的马能不能住进去？”`, `"After this push, which square is no longer guarded by a pawn? Can an enemy knight live there?"`)],
    ],
  };
  window.MAP_WHY['st-weak-squares'] = [Z(`兵不能后退，洞是永久的`, `Pawns can't go back: holes are permanent`), Z(`马在洞里赶不走`, `A knight in a hole can't be kicked`), Z(`推兵前先看哪个格子没人守`, `Before a push, see what goes unguarded`)];

  /* ========================= 第十章 如何利用弱格群 ========================= */
  L['st-weak-complex'] = {
    title: Z(`弱格群：一种颜色的格子全变弱`, `Weak color complexes: when one color goes weak`),
    node: Z(`弱格群`, `Color complex`),
    oneLine: Z(`王前面的侧翼象被换掉以后，王周围那种颜色的格子（比如 f6、g7、h6）就没有守卫了。对方用同色的后、象、马钻进这些格子，就能直接攻王。`, `Once the fianchetto bishop in front of the king is traded, the squares of its color around the king (like f6, g7, h6) lose their guard. The opponent's queen, bishop and knight slip into those squares and attack the king directly.`),
    blocks: [
      { t: 'p', html: Z(`上一课的“洞”是一个格子。<b>弱格群</b>是一整片同颜色的弱格，通常出现在：自己的兵都站在一种颜色上，而守那种颜色的象又被换掉了。最常见、最危险的是：黑方走了 …g6、…Bg7（侧翼象），然后 g7 象被换掉，<b>f6、g7、h6 一片黑格</b>就空了。`, `A "hole" in the last lesson was one square. A <b>weak color complex</b> is a whole group of weak squares of one color. It usually appears when your pawns stand on one color and the bishop guarding the other color is traded. The most common and dangerous case: Black plays …g6 and …Bg7 (a fianchetto), then the g7 bishop is traded, and <b>the dark squares f6, g7, h6</b> are left empty.`) },
      { t: 'plain', html: Z(`王的房子有黑白两种颜色的地砖。g6、f7、h7 兵守住的是白色地砖；黑色地砖本来由 g7 的象看着。象一走（被换掉），所有黑色地砖都没人看了，对方的后可以直接站到 h6、g7 上，像小偷住进了你的客厅。`, `The king's house has light and dark floor tiles. The pawns on g6, f7, h7 cover the light tiles; the dark tiles were watched by the bishop on g7. Once the bishop leaves (is traded), every dark tile is unguarded, and the enemy queen can stand on h6 or g7 like a burglar sitting in your living room.`) },
      ...idea(Z(`核心想法 1：换掉守卫的象，再用后占领弱格`, `Core idea 1: trade the guarding bishop, then occupy with the queen`), [`用自己同色的象（常常是 Bh6）去换掉对方的侧翼象，然后后、马、h 兵一起冲向黑格。`, `侧翼象是王的“保安”，它守着和自己同色的所有格子。换掉以后，这些格子只能靠后或马来守，而它们常常离得太远。g6 兵又挡不住 h 兵的冲击：h4–h5 换掉 g6 兵，h 线一开就直通王。`, `后能站上 h6，威胁 Qg7# 或 Qxh7#；对方要不停地防守，往往防不住。`, `用来换的象是你自己的好子；后冲得太前，如果对方在中心反击，后可能被困或被赶走。`, `Trade your same-colored bishop (often Bh6) for the fianchetto bishop, then send the queen, knights and the h-pawn at the dark squares.`, `The fianchetto bishop is the king's bodyguard for every square of its color. Once it's gone, those squares can only be covered by the queen or a knight, usually too far away. And the g6 pawn can't stop the h-pawn: h4–h5 breaks it, and the h-file leads straight to the king.`, `The queen lands on h6 threatening Qg7# or Qxh7#; the opponent has to defend nonstop and often can't.`, `The bishop you trade is a good piece of yours; a queen that rushes forward can get trapped or chased if the opponent strikes in the center.`]),
      {
        t: 'board', title: Z(`皮尔茨防御的 Bh6：换掉黑方的“保安”`, `Pirc with Bh6: trading off Black's bodyguard`), fen: START,
        note: Z(`白方用 Be3、Qd2、Bh6 去换黑方的 g7 象。看黑方怎样用中心反击来防守。`, `White uses Be3, Qd2 and Bh6 to trade the g7 bishop. Watch how Black defends with a central counterstrike.`),
        marks: { r: ['f6', 'g7', 'h6'] },
        moves: [
          ['e4', ''], ['d6', ''], ['d4', ''], ['Nf6', ''], ['Nc3', ''], ['g6', Z(`黑方准备侧翼象。g6 兵在白格上，黑格要靠象来守。`, `Black prepares the fianchetto. The g6 pawn sits on a light square, so the dark squares depend on the bishop.`)], ['Be3', Z(`白方的黑格象出来，准备和后一起去 h6。`, `White's dark-squared bishop comes out, heading for h6 with the queen.`)], ['Bg7', ''],
          ['Qd2', Z(`后在象后面排成一条线：下一步 Bh6 换象，后直接吃回到 h6。`, `The queen lines up behind the bishop: next Bh6 trades and the queen recaptures on h6.`)],
          ['O-O', Z(`黑方易位到王翼。（Stockfish 更喜欢先走 …c6，不急着易位。）`, `Black castles kingside. (Stockfish prefers …c6 first, not rushing to castle.)`), ['p-king']],
          ['Bh6', Z(`换掉黑方的侧翼象！`, `Trade off Black's fianchetto bishop!`), ['p-trade']], ['Bxh6', ''],
          ['Qxh6', Z(`后站在 h6，黑格 g7、f6 都没有守卫了。白方稍好（约 +1.0）。`, `The queen sits on h6; g7 and f6 are unguarded. White is better (about +1.0).`)],
          ['e5', Z(`黑方最好的防守：马上在中心反击！白方的后跑到了边上，黑方就去打开中心。`, `Black's best defence: strike in the center at once! White's queen has gone to the edge, so Black opens the middle.`), ['p-center']],
          ['Nf3', ''], ['exd4', ''], ['Nxd4', ''],
          ['Qe7', Z(`黑后攻击 e4，也守住 f6、g7 一带的黑格。白方仍然好一些（约 +1.0），但黑方的反击让白方不能只顾进攻。`, `Black's queen hits e4 and also covers the dark squares near f6 and g7. White is still somewhat better (about +1.0), but Black's counterplay means White can't think only of attack.`)],
        ],
      },
      {
        t: 'board', title: Z(`黑格被打穿：h 兵 + 后`, `Breaking through on the dark squares: h-pawn + queen`), fen: 'r2q1rk1/pp1bpp1p/2np1npQ/8/3NP2P/2N2P2/PPP3P1/2KR1B1R w - - 0 1',
        note: Z(`龙式西西里型的局面：黑方的 g7 象已经被换掉了，白后站在 h6，h 兵准备冲。白方异侧易位在 c1。Stockfish：白方大优（约 +5）。`, `A Dragon-type position: Black's g7 bishop has already been traded, White's queen is on h6 and the h-pawn is ready to charge. White has castled on the other side (c1). Stockfish: White is winning (about +5).`),
        marks: { r: ['f6', 'g7', 'h6', 'h8'] },
        moves: [
          ['Nxc6', Z(`先换掉 c6 马：否则黑方会走 …Ne5，用马来帮忙守王翼。`, `First trade the c6 knight: otherwise Black plays …Ne5 to help defend the kingside.`), ['p-trade']], ['Bxc6', ''],
          ['h5', Z(`h 兵冲过来，要打开 h 线。如果 …Nxh5，g4 把马赶走，h 线就打开了。`, `The h-pawn charges to open the h-file. If …Nxh5, g4 chases the knight and the h-file opens.`)], ['Qa5', Z(`黑方想在后翼反击。`, `Black tries for counterplay on the queenside.`)],
          ['hxg6', Z(`换掉 g6 兵。如果 …hxg6，Qh8# 直接杀：h 线开了，h8 是黑格，没人守。`, `Takes on g6. If …hxg6, Qh8# at once: the h-file is open and h8 is an unguarded dark square.`), ['pz-mate']],
          ['fxg6', Z(`只能用 f 兵吃，但这样 a2–g8 斜线也打开了。`, `Black must take with the f-pawn, but that opens the a2–g8 diagonal too.`)],
          ['Bc4+', Z(`将军！白象从另一条线冲进来。`, `Check! White's bishop joins from the other diagonal.`)], ['Rf7', ''],
          ['Bxf7+', Z(`吃掉车，攻击继续。白方大优（约 +5）。`, `Wins the rook and the attack goes on. White is winning (about +5).`)],
        ],
      },
      { t: 'quiz', title: Z(`黑格杀王`, `Mate on the dark squares`), fen: '5rk1/pp3p1p/5BpQ/q7/8/8/PPP2PPP/6K1 w - - 0 1', prompt: Z(`黑方没有黑格象，f6、g7、h8 都是弱格。白先走，一步杀。`, `Black has no dark-squared bishop, so f6, g7 and h8 are weak. White to move: mate in one.`), answers: 'mate', ok: Z(`Qg7#！后站在 g7，f6 象保护它。黑方没有任何子能守住黑格。`, `Qg7#! The queen lands on g7, protected by the f6 bishop. Black has nothing left to guard the dark squares.`), hint: Z(`后要站到一个被象保护的黑格上。`, `The queen goes to a dark square protected by the bishop.`) },
      ...idea(Z(`核心想法 2：怎样防守弱格群`, `Core idea 2: how to defend a weak color complex`), [`不让对方换掉自己的侧翼象；换掉了就用别的子补上那种颜色，并在中心反击。`, `弱格群的问题是“没人守那种颜色”。所以：① 尽量保住象（对方 Bh6 时可以考虑 …Bh8 躲开，或者先不易位）；② 把马放到 f6、后放到 e7/f8，用子去守黑格；③ 对方的后跑到 h6 边上时，用 …e5、…c5、…d5 打开中心，让对方的后和王都难受。`, `保住王的安全；对方的子都在边上，中心反击常常最有效。`, `子被绑在防守上，自己的进攻会慢；如果中心打不开，可能被慢慢压死。`, `Don't let the fianchetto bishop be traded; if it is, cover that color with other pieces and strike back in the center.`, `The problem with a color complex is "nobody guards that color". So: ① keep the bishop if you can (against Bh6, consider …Bh8 or delaying castling); ② put a knight on f6 and the queen on e7/f8 to cover the dark squares; ③ when the enemy queen goes to h6 on the edge, open the center with …e5, …c5 or …d5 so the queen and king both feel it.`, `The king stays safe; with the enemy pieces out on the wing, a central counterstrike is often the best answer.`, `Your pieces are tied to defence and your own attack slows down; if the center won't open, you can be squeezed.`]),
      { t: 'quiz', title: Z(`卡塔兰的警告：白格群`, `A Catalan warning: the light squares`), fen: 'r5k1/pp3ppp/8/8/6n1/6Pq/PP1Q1P1P/R4RK1 b - - 0 1', prompt: Z(`白方的 g2 象已经被换掉了，f3、g2、h3 白格都没人守。黑先走，一步杀。`, `White's g2 bishop has been traded, so f3, g2 and h3 are unguarded light squares. Black to move: mate in one.`), answers: 'mate', ok: Z(`…Qxh2#！g4 马保护后，白王的 f1 被自己的车占着。这就是为什么卡塔兰里不要随便把 g2 象换掉。`, `…Qxh2#! The g4 knight protects the queen, and f1 is blocked by White's own rook. That's why you don't casually trade the g2 bishop in the Catalan.`), hint: Z(`哪个格子被马保护，又紧挨着白王？`, `Which square next to the white king is protected by the knight?`) },
      { t: 'key', html: Z(`① 侧翼象是王的保安：<b>换掉它，王周围那种颜色的格子就成了弱格群</b>。<br>② 进攻方：用<b>同色的象换掉</b>它（Bh6），再用<b>后 + 马 + h 兵</b>冲进弱格。<br>③ 防守方：<b>保住象</b>、用子补守那种颜色、在<b>中心反击</b>。<br>④ 自己的兵都在一种颜色上时，另一种颜色就是潜在的弱格群。`, `① The fianchetto bishop is the king's bodyguard: <b>trade it and the squares of its color become a weak complex</b>.<br>② Attacker: <b>trade it with your same-colored bishop</b> (Bh6), then send <b>queen + knight + h-pawn</b> into the weak squares.<br>③ Defender: <b>keep the bishop</b>, cover that color with pieces, and <b>strike in the center</b>.<br>④ When all your pawns stand on one color, the other color is a potential weak complex.`) },
      { t: 'tip', html: Z(`你的卡塔兰里 g2 象就是白王的保安：<b>不要随便拿它去换马</b>，否则 f3、h3 一片白格会变弱（看上面那道题）。如果黑方用 …Bh3 来换它，先想一想：换掉以后你的白格守得住吗？守不住就考虑 Bh1 把象留下来。反过来，对手走 …g6 侧翼象时，你的 Qd2 + Bh6 就是现成的攻王计划。`, `In your Catalan the g2 bishop is the white king's bodyguard: <b>don't casually trade it for a knight</b>, or the light squares f3 and h3 weaken (see the puzzle above). If Black aims …Bh3 to trade it, first ask whether your light squares will hold without it; if not, consider Bh1 to keep the bishop. And when your opponent fianchettoes with …g6, Qd2 + Bh6 is a ready-made attacking plan.`) },
    ],
    fey: {
      ask: [Z(`为什么换掉侧翼象以后，王周围会出现一片弱格？`, `Why does trading the fianchetto bishop create a whole group of weak squares around the king?`), Z(`进攻方为什么要用“同色”的象去换？`, `Why must the attacker use a bishop of the same color for the trade?`), Z(`防守方为什么常常要在中心反击？`, `Why does the defender often strike back in the center?`)],
      check: [Z(`g6、f7、h7 兵守白格，黑格只靠象`, `The pawns cover light squares; only the bishop covered the dark ones`), Z(`只有同色的象才能和它互换`, `Only a bishop of the same color can trade with it`), Z(`对方的后和子都去了边上，中心空了`, `The enemy queen and pieces went to the wing, leaving the center`), Z(`后 + 马 + h 兵是攻弱格群的组合`, `Queen + knight + h-pawn is the attacking team`)],
      listener: [Z(`爸爸问：“只是少了一个象，为什么王就危险了？”用“地砖”的比喻讲。`, `Dad asks: "It's only one bishop missing. Why is the king in danger?" Use the floor-tile picture.`)],
    },
    cards: [
      [Z(`什么是弱格群？`, `What is a weak color complex?`), Z(`一整片同颜色的弱格：自己的兵在另一种颜色上，而守这种颜色的象又没了。`, `A whole group of weak squares of one color: your pawns stand on the other color and the bishop that guarded this color is gone.`)],
      [Z(`为什么卡塔兰里不要随便换掉 g2 象？`, `Why not casually trade the g2 bishop in the Catalan?`), Z(`它守着王周围的白格（f3、g2、h3）；换掉后对方的后和马能钻进来，比如 …Qh3 + …Ng4。`, `It guards the light squares around the king (f3, g2, h3); without it the enemy queen and knight slip in, e.g. …Qh3 + …Ng4.`)],
      [Z(`对方后冲到 h6 时，防守方的好办法是什么？为什么？`, `When the enemy queen reaches h6, what's a good defence and why?`), Z(`在中心反击（…e5、…c5）：对方的子都在边上，中心一打开，他们来不及回防。`, `Strike in the center (…e5, …c5): the enemy pieces are out on the edge and can't get back in time.`)],
    ],
  };
  window.MAP_WHY['st-weak-complex'] = [Z(`侧翼象是王的保安`, `The fianchetto bishop guards the king`), Z(`同色象换掉后，后马钻进来`, `Trade it, then queen and knight invade`), Z(`防守：保象、中心反击`, `Defend: keep the bishop, hit the center`)];

  /* ========================= 第十一章 通路兵与中心孤兵 ========================= */
  L['st-passed-iqp'] = {
    title: Z(`通路兵与中心孤兵`, `Passed pawns and the isolated queen's pawn`),
    node: Z(`通路兵/孤兵`, `Passer & IQP`),
    oneLine: Z(`通路兵前面没有对方的兵挡，越往前越值钱，所以有的一方要推，对方要“堵”。中心孤兵（d 兵孤立）在中局给你空间和进攻机会，到了残局却是弱点：有孤兵的一方要趁中局进攻，对付它的一方要先堵住、再换子。`, `A passed pawn has no enemy pawns in front, so it gets more valuable the further it goes: its owner pushes, the opponent blockades. An isolated queen's pawn (IQP) gives space and attacking chances in the middlegame but becomes a weakness in the endgame: its owner should attack in the middlegame, while the other side blockades first and then trades pieces.`),
    blocks: [
      { t: 'p', html: Z(`<b>通路兵</b>：前面和左右两条直线上都没有对方的兵，没有兵能挡它或吃它。<br><b>中心孤兵（IQP）</b>：d 兵孤立（c、e 线上都没有自己的兵）。它是从很多开局里来的：执黑的<b>卡罗-康潘诺夫进攻</b>（1.e4 c6 2.d4 d5 3.exd5 cxd5 4.c4）里白方常常有孤兵；<b>卡塔兰</b>和后翼弃兵里黑方走 …c5 换兵后也常出现。`, `<b>Passed pawn</b>: no enemy pawns in front of it on its own file or the two neighboring files, so no pawn can stop or capture it.<br><b>Isolated queen's pawn (IQP)</b>: a d-pawn with no friendly pawns on the c- or e-files. It comes from many openings: in the <b>Caro-Kann Panov Attack</b> (1.e4 c6 2.d4 d5 3.exd5 cxd5 4.c4), which you meet as Black, White often gets an IQP; in the <b>Catalan</b> and Queen's Gambit it also appears after Black's …c5 trades.`) },
      { t: 'plain', html: Z(`通路兵像一个越跑越快的小孩：越往前，越接近变成“后”。对方最好的办法是在它面前站一个人（<b>封锁</b>）。孤兵像一个站在路中间的国王卫兵：它帮你占地盘，但没有队友帮它，要一直有大人（棋子）守着。`, `A passed pawn is like a kid who runs faster the further he goes: every step brings him closer to becoming a queen. The opponent's best answer is to stand right in front of him (a <b>blockade</b>). An IQP is like a lone guard standing in the middle of the road: he holds ground for you, but with no teammates, grown-ups (pieces) must protect him all the time.`) },
      ...idea(Z(`核心想法 1：通路兵——推，还是堵？`, `Core idea 1: the passed pawn: push or blockade?`), [`有通路兵的一方：有子支持时就推，把对方的子逼退；对方：用子站在它正前方封锁它。`, `兵越往前，对方越需要花子力看住它（一个快升变的兵要牵制一个整子）。封锁时最好用<b>马</b>：马站在兵前面，不怕兵（兵只能向前，碰不到正前方），还能同时跳出去攻击别的格子；用后去堵就太浪费了，后会被小子赶来赶去。`, `推得动的通路兵是一个“自己会走的威胁”；封锁好的通路兵则变成一块死木头，还挡住自己子力的路。`, `推兵太早、没有子支持，兵会被吃掉；封锁的子被绑在那个格子上，不能去别处。`, `The owner pushes it when pieces support it, driving enemy pieces back; the opponent blockades by placing a piece right in front of it.`, `The further a pawn goes, the more force the opponent must spend watching it (a pawn near promotion ties down a whole piece). The best blockader is a <b>knight</b>: right in front of the pawn it's safe from it (pawns can't capture straight ahead) and it still hops out to hit other squares; blockading with the queen is a waste, as minor pieces will chase it around.`, `A mobile passer is a threat that walks by itself; a well-blockaded passer becomes dead wood that even blocks its own pieces.`, `Pushing too early without support loses the pawn; a blockader is tied to its square and can't help elsewhere.`]),
      { t: 'choice', q: Z(`对方在 d5 有一个通路兵。用哪个子站在 d6 封锁它最好？`, `Your opponent has a passed pawn on d5. Which piece is the best blockader on d6?`), options: [Z(`马`, `A knight`), Z(`后`, `The queen`), Z(`车`, `A rook`)], answer: 0, explain: Z(`马。兵不能吃正前方的子，所以马在 d6 很安全，还能同时攻击 b5、c4、e4、f5 等格子。后和车价值高，被对方的小子一攻击就得走开，封锁就断了；而且大子站在那里只是浪费。`, `The knight. A pawn can't capture straight ahead, so the knight is safe on d6, and it still hits b5, c4, e4, f5 and more. The queen or a rook is too valuable: as soon as a minor piece attacks it, it must leave and the blockade breaks. It also wastes a big piece.`) },
      ...idea(Z(`核心想法 2：有孤兵的一方——中局进攻，伺机 d4–d5`, `Core idea 2: the IQP side attacks in the middlegame and looks for d4–d5`), [`利用孤兵带来的空间和开放线，在王翼进攻；条件合适时用 d4–d5 突破，打开所有线。`, `孤兵控制 e5、c5，给马一个好前哨（Ne5）；两边的 c、e 线半开放，车很好用；后 + 象排在 b1–h7 斜线上（Bc2 + Qd3）威胁 h7。d5 突破的时机是：对方的子还没有站稳，打开中心后自己的子更活跃。`, `子力活跃、进攻快；d5 突破常常一下子把对方的弱点全暴露出来。`, `如果子都被换掉了，孤兵就是残局里的一个弱兵，被对方慢慢吃掉。所以<b>有孤兵的一方不爱换子</b>。`, `Use the space and open files the IQP gives to attack on the kingside; when the moment is right, break with d4–d5 and open everything.`, `The IQP controls e5 and c5, giving the knight a great outpost (Ne5); the half-open c- and e-files suit the rooks; queen + bishop line up on b1–h7 (Bc2 + Qd3) to hit h7. Time the d5 break for when the enemy pieces aren't settled and opening the center makes your pieces more active.`, `Active pieces and a fast attack; the d5 break often exposes all of the opponent's weaknesses at once.`, `If the pieces get traded, the IQP is just a weak pawn in the endgame that gets picked off. So <b>the IQP side avoids trades</b>.`]),
      {
        t: 'board', title: Z(`卡罗-康潘诺夫进攻：白方的孤兵`, `Caro-Kann Panov Attack: White's IQP`), fen: START,
        note: Z(`执黑会遇到的结构。白方 d4 孤兵，黑方要盯住 d5 格。`, `A structure you meet as Black. White has the d4 IQP; Black must watch d5.`),
        marks: { r: ['d4'], g: ['d5'] },
        moves: [
          ['e4', ''], ['c6', ''], ['d4', ''], ['d5', ''], ['exd5', ''], ['cxd5', ''],
          ['c4', Z(`潘诺夫进攻：白方用 c 兵攻击 d5。`, `The Panov Attack: White hits d5 with the c-pawn.`), ['ev-carokann']], ['Nf6', ''], ['Nc3', ''], ['e6', ''], ['Nf3', ''], ['Be7', ''],
          ['cxd5', ''], ['Nxd5', Z(`黑方用马吃回，马站在 d5——<b>孤兵正前方的封锁格</b>。现在 d4 兵孤立了。`, `Black recaptures with the knight, which sits on d5, <b>the blockade square right in front of the IQP</b>. d4 is now isolated.`), ['s-pawns']],
          ['Bd3', Z(`象瞄准 h7。`, `The bishop aims at h7.`)], ['Nc6', Z(`黑方：攻击 d4，让白方的子一直要保护它。`, `Black hits d4 so White's pieces must keep guarding it.`), ['p-pressure']], ['O-O', ''], ['O-O', ''],
          ['Re1', Z(`车上 e 线，支持以后的 d5 突破，也让 Ne5 更有力。`, `The rook takes the e-file, supporting a later d5 break and Ne5.`)], ['Nf6', Z(`黑方：马回 f6 保护王翼（守 h7），但这样 d5 格暂时没人站了。`, `Black brings the knight back to f6 to guard the kingside (h7), but now nobody occupies d5 for the moment.`)],
          ['a3', ''], ['b6', Z(`黑方：准备 …Bb7，让象也盯住 d5。`, `Black prepares …Bb7, adding the bishop's eye on d5.`)], ['Bc2', ''], ['Bb7', ''],
          ['Qd3', Z(`后 + 象排成一条线瞄准 h7，威胁以后 d5 或 Bg5 拿掉 f6 马再 Qxh7#。白方稍好（约 +0.9）。黑方正确的回应是 …g6，挡住这条斜线。`, `Queen + bishop line up on h7, threatening d5 or Bg5 to remove the f6 knight and then Qxh7#. White is a bit better (about +0.9). Black's right reply is …g6, blocking the diagonal.`), ['p-pressure']],
        ],
      },
      { t: 'quiz', title: Z(`找突破`, `Find the break`), fen: '2rq1rk1/pb2bppp/1pn1pn2/8/3P4/P1NQ1N2/1PB2PPP/R1B1R1K1 w - - 0 1', prompt: Z(`黑方刚走了 …Rc8，没有走 …g6。白先走：孤兵的经典突破是哪一步？`, `Black just played …Rc8 instead of …g6. White to move: what is the IQP's classic break?`), answers: ['d5'], ok: Z(`d5！d5 一推，e 线、对角线一起打开。如果 …exd5，Bg5 威胁拿掉 f6 马后 Qxh7#，白方大优（Stockfish 约 +1.8）。`, `d5! The push opens the e-file and the diagonals at once. If …exd5, Bg5 threatens to remove the f6 knight and mate on h7. White is clearly better (Stockfish about +1.8).`), hint: Z(`孤兵自己往前走一步，会打开哪些线？`, `If the IQP itself steps forward, which lines open?`) },
      {
        t: 'board', title: Z(`d5 突破之后：线全部打开`, `After the d5 break: every line opens`), fen: '2rq1rk1/pb2bppp/1pn1pn2/8/3P4/P1NQ1N2/1PB2PPP/R1B1R1K1 w - - 0 1',
        note: Z(`接着上一题。看看黑方吃兵以后会发生什么。`, `Continuing the quiz. See what happens if Black takes the pawn.`),
        moves: [
          ['d5', Z(`突破！孤兵自己“消失”，换来白方所有子的活跃。`, `The break! The IQP gives itself up in exchange for activity for every white piece.`)],
          ['exd5', Z(`黑方吃兵——这是错的。更好的是 …Na5，但白方仍然大优（约 +1.6）。`, `Black takes, which is wrong. …Na5 was better, but White is still clearly better (about +1.6).`)],
          ['Bg5', Z(`牵制 f6 马。威胁 Bxf6 拿掉守卫，再 Qxh7#。`, `Pins the f6 knight, threatening Bxf6 to remove the defender and then Qxh7#.`), ['pz-patterns']],
          ['g6', Z(`黑方只好挡住 h7 这条斜线。`, `Black has to block the diagonal to h7.`)],
          ['Rxe7', Z(`弃半子！e 线已经打开，车吃掉 e7 象，去掉 f6 马的第二个保护者。`, `An exchange sacrifice! The e-file is open; the rook takes the e7 bishop, removing the f6 knight's second defender.`), ['s-files']],
          ['Qxe7', ''],
          ['Nxd5', Z(`马带着攻击跳进中心：攻击黑后，同时 f6 被三个子攻击。白方大优（Stockfish 约 +3.3）。`, `The knight leaps into the center with tempo: it attacks the queen and f6 is now hit three times. White is winning (Stockfish about +3.3).`), ['p-pressure']],
        ],
      },
      ...idea(Z(`核心想法 3：对付孤兵——先堵，再换子`, `Core idea 3: against the IQP, blockade first, then trade`), [`在孤兵正前方（d5）站一个子（最好是马），然后一个一个换掉子力，进入残局。`, `孤兵自己不能被兵保护，它前面的格子也永远不会被白兵攻击，所以 d5 是黑方的完美据点。子越少，孤兵带来的进攻力越小，它的弱点（需要子来保护）越明显。`, `堵住以后，d5 突破就不存在了；进入残局后孤兵常常是一个长期的目标。`, `防守方前期要小心王翼（h7 的威胁）；如果换子换得太慢，有孤兵的一方可能先攻进来。`, `Put a piece (ideally a knight) right in front of the IQP on d5, then trade pieces one by one into an endgame.`, `No pawn can protect the IQP, and no white pawn can ever attack the square in front of it, so d5 is a perfect post for Black. The fewer pieces remain, the less attacking power the IQP gives and the more its weakness (needing pieces to guard it) shows.`, `With d5 blockaded the break is gone; in the endgame the IQP is often a long-term target.`, `Early on, the defender must watch the kingside (the h7 threat); if trades come too slowly, the IQP side may break through first.`]),
      {
        t: 'board', title: Z(`残局里的孤兵：马堵住 d5`, `The IQP in the endgame: a knight blockades d5`), fen: '6k1/pp3ppp/4pn2/8/3P4/5N2/PP3PPP/6K1 w - - 0 1',
        note: Z(`只剩马对马。白方的 d4 孤兵没有兵保护，黑方要把马放到 d5。Stockfish：大致平衡，黑方稍舒服（约 −0.1）：只有黑方有机会去赢，白方要小心防守。`, `Only knight vs knight. White's d4 IQP has no pawn support, and Black wants a knight on d5. Stockfish: roughly level, Black a little more comfortable (about −0.1): only Black can play for a win, and White has to defend carefully.`),
        marks: { r: ['d4'], g: ['d5'] },
        moves: [
          ['Kf1', Z(`残局里王要往中心走。`, `In the endgame the king heads for the center.`)],
          ['Kf8', ''], ['Ke2', ''],
          ['Nd5', Z(`马站到孤兵正前方：<b>封锁</b>。白兵永远赶不走它，它还能跳到 b4、c3、f4 去骚扰。`, `The knight lands right in front of the IQP: <b>the blockade</b>. No white pawn can ever kick it, and it can hop to b4, c3 or f4 to harass.`), ['s-pawns']],
          ['g3', ''],
          ['f6', Z(`黑方用兵控制 e5，不让白马跳进来；下一步王走 …Ke7–d6，靠近孤兵。孤兵需要白方的子一直守着，黑方则可以慢慢调动。`, `Black takes e5 away from the white knight; next the king walks …Ke7–d6 toward the IQP. White's pieces must keep guarding d4 while Black maneuvers at leisure.`), ['p-pressure']],
        ],
      },
      { t: 'key', html: Z(`① 通路兵：<b>自己的——有子支持就推；对方的——用马在正前方封锁</b>。<br>② 有孤兵的一方：<b>中局进攻</b>（Ne5、Bc2 + Qd3 瞄 h7、车上 e 线），<b>伺机 d4–d5 突破</b>，<b>少换子</b>。<br>③ 对付孤兵的一方：<b>先占 d5（最好是马），再多换子</b>，在残局里攻击孤兵。<br>④ 王翼防守的一招：对方的 Bc2 + Qd3 排成一线时，走 …g6 挡住。`, `① Passed pawns: <b>yours, push it when supported; theirs, blockade it with a knight right in front</b>.<br>② The IQP side: <b>attack in the middlegame</b> (Ne5, Bc2 + Qd3 at h7, rooks on the e-file), <b>look for the d4–d5 break</b>, <b>avoid trades</b>.<br>③ The side against the IQP: <b>occupy d5 first (ideally with a knight), then trade pieces</b> and attack the pawn in the endgame.<br>④ A kingside defence trick: when Bc2 + Qd3 line up, …g6 blocks the diagonal.`) },
      { t: 'tip', html: Z(`执黑遇到潘诺夫进攻时，你就是“对付孤兵”的一方：<b>马站 d5、…Nc6 攻击 d4、…b6 + …Bb7 也盯 d5</b>；看到白方 Bc2 + Qd3 排成一线，马上 …g6；能换子就换（特别是换掉白方的 c2/d3 象和 e5 马），进入残局你就更舒服。执白卡塔兰里如果你自己有孤兵，就反过来：别急着换子，找 d5 突破的时机。`, `As Black against the Panov you're the side playing against the IQP: <b>knight on d5, …Nc6 hitting d4, …b6 + …Bb7 also eyeing d5</b>; the moment White lines up Bc2 + Qd3, play …g6; trade pieces when you can (especially White's c2/d3 bishop and an e5 knight), and the endgame will favor you. In your Catalan, if you end up with the IQP yourself, flip it: don't rush trades, and look for the d5 break.`) },
    ],
    fey: {
      ask: [Z(`为什么封锁通路兵最好用马，而不是后？`, `Why is a knight, not the queen, the best blockader of a passed pawn?`), Z(`有孤兵的一方为什么不喜欢换子？`, `Why does the IQP side dislike trades?`), Z(`d4–d5 突破为什么会让对方难受？`, `Why does the d4–d5 break hurt the opponent?`), Z(`对付孤兵为什么要先占 d5？`, `Why occupy d5 first against the IQP?`)],
      check: [Z(`兵吃不到正前方的马；后会被小子赶走`, `A pawn can't take the knight in front; a queen gets chased by minor pieces`), Z(`子少了，进攻力没了，孤兵只剩弱点`, `Fewer pieces = no attack left, only the weakness`), Z(`一推就打开 e 线和斜线，子力一下子活了`, `It opens the e-file and diagonals, activating every piece`), Z(`d5 是孤兵前面的格子，白兵永远打不到，占了就没有突破`, `d5 is in front of the IQP, no white pawn can hit it, and holding it kills the break`)],
      listener: [Z(`爸爸问：“孤兵到底是好还是坏？”你要能说出“中局”和“残局”两种答案。`, `Dad asks: "Is the isolated pawn good or bad?" Give both answers: middlegame and endgame.`)],
    },
    cards: [
      [Z(`孤兵什么时候是好兵、什么时候是坏兵？`, `When is the IQP good, and when is it bad?`), Z(`中局子多时是好兵：空间大、线开、能进攻、有 d5 突破；残局子少时是坏兵：没有兵保护，被慢慢吃掉。`, `Good in the middlegame with many pieces: space, open lines, attack, the d5 break. Bad in the endgame: no pawn can protect it, and it gets picked off.`)],
      [Z(`对付孤兵的口诀是什么？为什么？`, `What's the motto against the IQP? Why?`), Z(`“先堵后换”：d5 站马让它不能突破，再换子让它失去进攻力、只剩弱点。`, `"Blockade, then trade": a knight on d5 stops the break, and trades remove its attacking power, leaving only the weakness.`)],
      [Z(`为什么通路兵要“推”？`, `Why should you push a passed pawn?`), Z(`越往前越接近升变，对方要花越多子力看住它；推得动的通路兵是自己会走的威胁。`, `Each step brings it closer to queening and ties down more enemy force; a mobile passer is a threat that walks by itself.`)],
    ],
  };
  window.MAP_WHY['st-passed-iqp'] = [Z(`通路兵：自己推，对方用马堵`, `Passer: push yours, knight-block theirs`), Z(`孤兵中局进攻，残局变弱`, `IQP: attack early, weak late`), Z(`对付孤兵：先堵 d5 再换子`, `Vs IQP: blockade d5, then trade`)];

  /* ========================= 第十二章 中心的意义 ========================= */
  L['st-center'] = {
    title: Z(`中心的意义：兵中心、破坏中心和侧翼进攻`, `The center: pawn centers, breaking them, and wing attacks`),
    node: Z(`中心战略`, `Center strategy`),
    oneLine: Z(`中心的兵给你空间，可它也是对方的靶子：对方可以用兵去撞它的根，也可以先让你占、再用子从远处去压它。谁控制中心，谁就能决定侧翼进攻能不能成功。`, `Central pawns give you space, but they're also a target: the opponent can hit their base with pawn breaks, or let you take the center and then press on it from afar with pieces. Whoever controls the center decides whether a wing attack can work.`),
    blocks: [
      { t: 'p', html: Z(`入门课（控制中心）讲了中心为什么重要。这一课讲更深的三件事：<br>① <b>兵中心</b>（比如 e4 + d4）有什么好处和坏处；<br>② 怎样<b>破坏</b>对方的兵中心（兵的突破、子的压力）；<br>③ 中心和侧翼的关系：<b>中心不稳，不要在侧翼进攻</b>；对方王还在中心时，<b>打开中心</b>。`, `The beginner lesson (control the center) explained why the center matters. This lesson goes deeper:<br>① the pros and cons of a <b>pawn center</b> (like e4 + d4);<br>② how to <b>break</b> an enemy pawn center (pawn breaks, piece pressure);<br>③ the center vs the wings: <b>don't attack on a wing while the center is unstable</b>; and when the enemy king is still in the center, <b>open the center</b>.`) },
      { t: 'plain', html: Z(`兵中心像一堵大墙：墙后面的人（你的子）很安全，地方也大。但墙也挡住了你自己的路，而且墙的“地基”（最后面那个兵）被打掉，整堵墙就会松动。对方有两种办法：用锤子（兵）直接砸地基，或者站远一点用弓箭（象、马、车）一直射它，等它自己倒。`, `A pawn center is like a big wall: the people behind it (your pieces) are safe and have room. But the wall also blocks your own way, and if its "foundation" (the rearmost pawn) is knocked out, the whole wall wobbles. The opponent has two methods: smash the foundation with a hammer (a pawn), or stand back and keep shooting arrows (bishops, knights, rooks) until it falls.`) },
      ...idea(Z(`核心想法 1：用兵去撞兵链的“根”`, `Core idea 1: hit the base of the pawn chain with a pawn`), [`对方兵链（如 d4–e5）向前推进后，用自己的兵去攻击它最后面的兵（根），让整条链失去支撑。`, `兵链里前面的兵靠后面的兵保护；最后面的那个兵（根）只能靠子来保护。打掉根，前面的兵就成了没有保护的兵，同时线会被打开。`, `对方的空间优势变成弱点；被打开的半开放线给自己的车用。`, `突破需要准备（子要先到位）；中心打开时，自己的王也要安全。`, `When the opponent's chain (like d4–e5) has advanced, attack its rearmost pawn (the base) with a pawn so the whole chain loses its support.`, `In a chain each front pawn is protected by the one behind; the rearmost pawn (the base) can only be protected by pieces. Knock out the base and the front pawns are unprotected, and lines open.`, `The opponent's space turns into a weakness, and the half-open files that appear are for your rooks.`, `Breaks need preparation (pieces in place first), and your own king must be safe when the center opens.`]),
      {
        t: 'board', title: Z(`卡罗-康推进变化：…c5 撞 d4 根`, `Caro-Kann Advance: …c5 hits the d4 base`), fen: START,
        note: Z(`常见开局。白方推 e5 建立兵链 d4–e5，黑方的计划就是撞它的根 d4。`, `A key opening. White pushes e5 to build the d4–e5 chain; Black's plan is to hit its base, d4.`),
        marks: { r: ['d4'], b: ['e5'] },
        moves: [
          ['e4', ''], ['c6', ''], ['d4', ''], ['d5', ''],
          ['e5', Z(`白方抢空间，建立兵链 d4–e5。e5 兵由 d4 保护，d4 就是“根”。`, `White grabs space with the d4–e5 chain. e5 is protected by d4, so d4 is the base.`), ['p-center']],
          ['Bf5', Z(`黑方先把白格象放到兵链外面，然后再走 …e6（不然象会被关在里面）。`, `Black first gets the light-squared bishop outside the pawn chain, then plays …e6 (otherwise the bishop is shut in).`), ['ev-carokann']],
          ['Nf3', ''], ['e6', ''], ['Be2', ''],
          ['c5', Z(`撞根！黑方的 c 兵攻击 d4。这一步卡罗-康里多花了一步（c6–c5），但它直接打击白方兵链的地基。`, `Hitting the base! Black's c-pawn attacks d4. It costs an extra tempo in the Caro-Kann (c6 then c5), but it strikes at the foundation of White's chain.`), ['p-center']],
          ['O-O', ''], ['Nc6', Z(`马也来攻击 d4。`, `The knight joins the attack on d4.`), ['p-pressure']],
          ['c3', Z(`白方用 c 兵保护根。`, `White protects the base with the c-pawn.`)], ['cxd4', ''], ['cxd4', ''],
          ['Nge7', Z(`下一步 …Nf5，第三个子攻击 d4；以后还有 …Qb6。局面平衡（Stockfish 约 +0.3）。黑方以后还可以走 …f6，从另一边去撞 e5。`, `Next …Nf5 adds a third attacker on d4, with …Qb6 to come. Level (Stockfish about +0.3). Later Black can also play …f6 to hit e5 from the other side.`), ['p-pressure']],
        ],
      },
      ...idea(Z(`核心想法 2：让对方占中心，再用子去压（超现代思想）`, `Core idea 2: let them take the center, then press it with pieces (the hypermodern idea)`), [`开局不急着用兵占中心，而是让对方的兵先上来，然后用侧翼象、马和兵的突破从远处攻击这些中心兵。`, `大的兵中心需要保护；保护它的子会变得被动。如果对方的兵中心没有足够的子支持，它就是一组要一直被保护的“目标”。远处的象（比如 g7 象瞄着长斜线）不会被中心兵直接赶走。`, `对方的中心变成负担；中心兵一被换掉或推得太前，你的子立刻就活了。`, `如果对方的中心有足够子力支持、又推得动（比如 d5、e5 推过来），你的子会被挤得没有地方。所以“压中心”一定要马上跟着兵的突破（…c5、…e5）。`, `Don't rush to occupy the center with pawns in the opening; let the opponent's pawns come forward, then attack them from afar with fianchettoed bishops, knights and pawn breaks.`, `A big pawn center needs protecting, and the pieces protecting it become passive. Without enough support it's just a set of targets that must be defended forever. A distant bishop (say on g7 on the long diagonal) can't be kicked by those center pawns.`, `The opponent's center becomes a burden; once it's traded off or over-extended, your pieces spring to life.`, `If the center is well supported and can advance (d5, e5 rolling forward), your pieces get squeezed. So pressure on the center must be followed by pawn breaks (…c5, …e5).`]),
      {
        t: 'board', title: Z(`格林菲尔德防御：让白方占中心，再用 …c5 和 g7 象压它`, `Grünfeld Defence: let White take the center, then hit it with …c5 and the g7 bishop`), fen: START,
        note: Z(`白方得到漂亮的 c3–d4–e4 兵中心，黑方则用子和 …c5 从侧面去打它。`, `White gets a beautiful c3–d4–e4 center; Black attacks it from the sides with pieces and …c5.`),
        marks: { r: ['d4'] },
        moves: [
          ['d4', ''], ['Nf6', ''], ['c4', ''], ['g6', Z(`准备侧翼象瞄准长斜线（会压住 d4）。`, `Prepares a fianchetto aimed down the long diagonal (at d4).`), ['s-bishops']], ['Nc3', ''], ['d5', ''],
          ['cxd5', ''], ['Nxd5', ''], ['e4', Z(`白方带先手赶走马，建立大中心。`, `White kicks the knight with tempo and builds a big center.`), ['p-center']], ['Nxc3', ''], ['bxc3', Z(`白方的中心 c3、d4、e4 很漂亮，但需要一直保护 d4。`, `White's c3–d4–e4 center looks great, but d4 must be guarded all the time.`)],
          ['Bg7', Z(`象在长斜线上，隔着 c3 瞄准 d4 和 a1 车。`, `The bishop on the long diagonal eyes d4 (and the a1 rook behind c3).`), ['s-bishops']], ['Nf3', ''],
          ['c5', Z(`兵的突破：直接撞 d4。超现代思想 = <b>子压 + 兵撞</b>，两者一起。`, `The pawn break: hit d4 directly. The hypermodern idea = <b>piece pressure + a pawn break</b>, together.`), ['p-center']],
          ['Rb1', Z(`白方的车上 b 线，攻击 b7，也让 a1 车不再被 g7 象瞄着。`, `White's rook goes to the b-file, hitting b7 and stepping off the g7 bishop's diagonal.`)], ['O-O', ''], ['Be2', ''],
          ['Nc6', Z(`第三个子攻击 d4。白方必须决定：守，还是推？`, `A third piece attacks d4. White must decide: defend it or push past?`), ['p-pressure']],
          ['d5', Z(`白方推过去，用空间换取 d4 的压力。现在黑方的马要找新的格子（…Ne5）。局面平衡（Stockfish 约 +0.4）：兵中心和子的压力各有道理。`, `White pushes past, trading the d4 tension for space. Black's knight must find a new square (…Ne5). Level (Stockfish about +0.4): both the pawn center and the piece pressure make sense.`), ['p-center']],
        ],
      },
      ...idea(Z(`核心想法 3：中心不稳，别在侧翼进攻；侧翼进攻，就在中心反击`, `Core idea 3: don't attack on a wing while the center is unstable; meet a wing attack in the center`), [`先确定中心是稳的（封闭或者由自己控制），再去侧翼进攻；反过来，对方在侧翼进攻时，你在中心反击。`, `侧翼进攻要把子和兵调到边上，中心就空了。如果中心还能被打开，对方一突破，你的王和子都会在错误的地方（王还在中心、子在边上）。`, `中心稳了以后，侧翼进攻可以放心地推兵；对方在侧翼冒进时，中心突破常常立刻扭转局面。`, `等中心稳定要花时间；而中心反击需要对方的中心真的有破绽。`, `Make sure the center is stable (closed, or under your control) before attacking on a wing; conversely, answer the opponent's wing attack in the center.`, `A wing attack sends pieces and pawns to the edge and leaves the center bare. If the center can still be opened, one break and your king and pieces are in the wrong places (king in the middle, pieces on the edge).`, `With the center secure, you can push wing pawns without fear; when the opponent over-reaches on a wing, a central break often turns the game around at once.`, `Stabilizing the center takes time, and a central counter only works if the enemy center really has a crack.`]),
      {
        t: 'board', title: Z(`h 兵进攻 vs 中心反击`, `An h-pawn attack vs a central counterstrike`), fen: 'rnbq1rk1/pp2pp1p/2pp1npQ/8/3PP3/2N5/PPP2PPP/R3KBNR w KQ - 0 8',
        note: Z(`皮尔茨防御里白方已经换掉 g7 象、后在 h6，白王还在 e1。Stockfish：白方好（约 +1.5，最好是先 O-O-O）。`, `A Pirc where White has traded the g7 bishop and the queen is on h6, but White's king is still on e1. Stockfish: White is better (about +1.5; best is O-O-O first).`),
        moves: [
          ['h4', Z(`白方急着冲 h 兵。这步还可以（约 +1.2），但王还在中心。`, `White rushes the h-pawn. Still decent (about +1.2), but the king is still in the center.`)],
          ['e5', Z(`黑方马上在中心反击！这就是对付侧翼进攻的正确办法。`, `Black strikes in the center at once! This is the right answer to a wing attack.`), ['p-center']],
          ['O-O-O', Z(`对！白方先把王送走，车到 d 线上支持中心。白方保持优势（约 +1.2）。如果贪攻 9.h5?，黑方 9…exd4! 打开中心，c3 马被攻击，接着 …Ng4 赶走 h6 后，局面反而是黑方好（约 −0.9）。`, `Right! White gets the king out first and puts a rook on the d-file to support the center, keeping the edge (about +1.2). If White greedily plays 9.h5?, then 9…exd4! opens the center, hits the c3 knight, and …Ng4 chases the queen from h6; Black is then better (about −0.9).`), ['p-king']],
        ],
      },
      { t: 'choice', q: Z(`对方的王还在 e8 没有易位，你已经易位、子都出来了。你最应该做什么？`, `The enemy king is still on e8, uncastled; you have castled and developed. What should you do most?`), options: [Z(`用 d 兵或 e 兵突破，打开中心`, `Break with the d- or e-pawn to open the center`), Z(`把中心封闭起来，慢慢下`, `Close the center and play slowly`), Z(`推边兵 a4、h4`, `Push the edge pawns a4 and h4`)], answer: 0, explain: Z(`打开中心！王在中心只有 d、e 兵挡着；你出子领先，线一开，你的车、后马上能冲向王，对方却来不及易位。（看“开放直线：叠车、前哨和攻王”那一课里的歌剧院对局。）封闭中心等于给对方时间易位。`, `Open the center! A king in the middle is shielded only by its d- and e-pawns; you're ahead in development, so once lines open your rooks and queen hit the king before it can castle. (See the Opera Game in the open-files lesson.) Closing the center just gives them time to castle.`) },
      { t: 'key', html: Z(`① 兵中心 = 空间，但也是<b>靶子</b>；兵链最弱的是<b>根</b>（最后面的兵）。<br>② 破坏中心两种方法：<b>兵撞根</b>（…c5 打 d4，…f6 打 e5）和<b>子从远处压</b>（侧翼象、马）；两者要配合。<br>③ <b>中心不稳，不在侧翼进攻</b>；对方侧翼进攻，你就<b>中心反击</b>。<br>④ 对方王留在中心，你出子领先：<b>打开中心</b>。`, `① A pawn center = space, but also a <b>target</b>; the weakest pawn of a chain is its <b>base</b> (the rearmost pawn).<br>② Two ways to break a center: <b>a pawn hitting the base</b> (…c5 vs d4, …f6 vs e5) and <b>pieces pressing from afar</b> (fianchettoed bishops, knights); combine them.<br>③ <b>Don't attack on a wing while the center is unstable</b>; when they attack on a wing, <b>strike in the center</b>.<br>④ Enemy king still in the center and you're ahead in development: <b>open the center</b>.`) },
      { t: 'tip', html: Z(`卡罗-康推进变化里最重要的两步是 <b>…c5</b>（撞 d4 根）和以后的 <b>…f6</b>（撞 e5）；别让白方舒舒服服地守住兵链。执白卡塔兰时，你的 c4 + d4 就是兵中心：黑方会用 …c5 或 …e5 来撞它，你要让子（Nf3、Bg2、Qc2、Rd1）都去支持中心，必要时推 d5 抢空间。还有：自己的王没易位之前，别急着开中心。`, `In the Caro-Kann Advance the two key moves are <b>…c5</b> (hitting the d4 base) and later <b>…f6</b> (hitting e5); don't let White hold the chain comfortably. In your Catalan, c4 + d4 is your pawn center: Black will hit it with …c5 or …e5, so keep your pieces (Nf3, Bg2, Qc2, Rd1) supporting it, and push d5 for space when needed. And: don't open the center before your own king has castled.`) },
    ],
    fey: {
      ask: [Z(`为什么要撞兵链的“根”，而不是撞前面的兵？`, `Why hit the base of a pawn chain rather than its front pawn?`), Z(`超现代思想为什么故意让对方先占中心？`, `Why does the hypermodern idea deliberately let the opponent take the center?`), Z(`为什么中心不稳时不要在侧翼进攻？`, `Why not attack on a wing while the center is unstable?`), Z(`对方王在中心时，为什么要打开中心？`, `Why open the center when the enemy king is still there?`)],
      check: [Z(`根只能靠子保护，打掉它整条链都松了`, `Only pieces can protect the base; knock it out and the chain wobbles`), Z(`大中心要一直被保护，子会变被动，成了靶子`, `A big center needs constant protection, making pieces passive: it's a target`), Z(`子都去了边上，中心一开王和子都在错的地方`, `Pieces go to the edge; when the center opens, king and pieces are misplaced`), Z(`王只有 d、e 兵挡着，线开了车后直冲王`, `Only the d- and e-pawns shield the king; open lines let rooks and queen in`)],
      listener: [Z(`爸爸问：“占中心不是好事吗？为什么有人故意不占？”用“墙和弓箭”的比喻讲。`, `Dad asks: "Isn't taking the center good? Why would anyone avoid it?" Use the wall-and-arrows picture.`)],
    },
    cards: [
      [Z(`兵链最弱的是哪个兵？为什么？`, `Which pawn of a chain is weakest, and why?`), Z(`最后面的“根”：前面的兵都靠它保护，而它自己只能靠子保护。`, `The rearmost "base": the pawns in front rely on it, but it can only be protected by pieces.`)],
      [Z(`超现代思想一句话是什么？`, `The hypermodern idea in one sentence?`), Z(`先让对方占中心，再用侧翼象、马从远处压它，并用兵的突破（…c5、…e5）把它打掉。`, `Let them take the center, then press it from afar with fianchettoed bishops and knights, and break it with pawn moves (…c5, …e5).`)],
      [Z(`对方在侧翼进攻时，为什么要在中心反击？`, `Why counter in the center when the opponent attacks on a wing?`), Z(`对方的子和兵都去了边上，中心空了；中心一打开，他的王和子都来不及回来。`, `Their pieces and pawns have gone to the edge, leaving the center bare; once it opens, their king and pieces can't get back in time.`)],
    ],
  };
  window.MAP_WHY['st-center'] = [Z(`兵中心是空间也是靶子`, `A pawn center is space and a target`), Z(`撞根：兵链最弱在后面`, `Hit the base: chains are weakest at the back`), Z(`侧翼进攻，中心反击`, `Meet a wing attack in the center`)];
})();
