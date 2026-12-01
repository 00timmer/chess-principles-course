/* 残局教程 第三章（兵对大子）+ 第四章（车兵残局）。
 * 所有胜负结论都用 Stockfish 检查过（node tools/sfeval.js）。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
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
  const W = window.MAP_WHY;

  /* =============================== 马对兵 =============================== */
  L['eg-n-vs-p'] = {
    title: Z(`马对兵：马最好站在兵的前面`, `Knight vs pawn: the knight belongs in front of the pawn`),
    node: Z(`马对兵`, `Knight vs pawn`),
    oneLine: Z(`马走得慢，但它很会“堵门”：只要马控制住兵前面的格子（最好是升变格），一般就能守住。最怕的是边兵（a、h 兵）走到第七横线——马在棋盘边上能去的格子太少。`, `A knight is slow, but it is a good door-blocker: if it controls a square in front of the pawn (ideally the promotion square), it usually holds. Its nightmare is a rook pawn (a- or h-pawn) on the 7th rank: at the edge of the board the knight has too few squares.`),
    blocks: [
      { t: 'p', html: Z(`马一次只能跳一下，而且每跳一次，它控制的格子颜色就变一次。所以马追兵时常常“差一步”。但马有两个法宝：<b>将军赢得一步棋</b>（对方必须先应将），和<b>捉双</b>（兵刚变后，马同时将军并攻击新后）。`, `A knight jumps once per move, and every jump changes the colour of the squares it controls. So a knight chasing a pawn is often “one move short”. But it has two magic tricks: <b>checks that gain a move</b> (the opponent must answer the check first), and <b>forks</b> (the moment the pawn becomes a queen, the knight checks the king and hits the new queen).`) },
      ...idea(Z(`核心想法：马站在兵的前面`, `Core idea: the knight stands in front of the pawn`), [
        `让马控制兵要走的格子，最好是升变格。`,
        `兵只能直走，路线是固定的。马从前面看着这条路，兵每往前一步都要先问“马答不答应”。而且对方的王想赶走马时，马常常可以<b>将军着</b>跳开，再跳回来。`,
        `不用王帮忙也能拖住兵；自己的王有时间赶回来。`,
        `碰到<b>边兵</b>就不灵了：a1、h1 这种角落格，马只能从两个格子控制它，对方的王一站过去就全挡住了。`,
        `Make the knight control the squares the pawn must cross, ideally the promotion square.`,
        `A pawn only goes straight, so its road is fixed. From in front, the knight watches that road, and every pawn step needs the knight's “permission”. When the enemy king tries to chase it, the knight can often jump away <b>with check</b> and come back.`,
        `It holds the pawn without help, giving your own king time to return.`,
        `It fails against a <b>rook pawn</b>: a corner square like a1 or h1 can be controlled from only two squares, and the enemy king can cover both.`,
      ]),
      {
        t: 'board', title: Z(`马在兵前：王赶不走它`, `Knight in front: the king can't chase it away`), fen: '8/8/8/8/8/2k5/2p5/2N4K b - - 0 1',
        note: Z(`白马在 c1，正好站在 c2 兵的升变格上。白王在很远的 h1，但没关系。黑先。`, `The white knight sits on c1, the very square the c2-pawn wants. The white king is far away on h1, but it doesn't matter. Black to move.`),
        marks: { g: ['c1'] },
        moves: [
          ['Kb2', Z(`黑王攻击马，想把它赶走。`, `The black king attacks the knight to drive it away.`)],
          ['Nd3+', Z(`马<b>将军着</b>跳开！黑方必须先应将，没时间升变。马在 d3 仍然看着 c1。`, `The knight jumps away <b>with check</b>! Black must answer the check and has no time to promote. From d3 the knight still watches c1.`), ['eg-n-vs-p']],
          ['Kc3', Z(`黑王又去攻击马。`, `The black king attacks the knight again.`)],
          ['Nc1', Z(`马跳回 c1 堵门。黑王怎么转也没用。`, `Back to c1 to block the door. The black king can circle all day.`)],
          ['Kd2', ''],
          ['Na2', Z(`被攻击就换一个仍然控制 c1、又不挨着黑王的格子（a2，或者将军的 Nb3+）。`, `When attacked, it moves to another square that still covers c1 and isn't next to the black king (a2, or Nb3+ with check).`)],
          ['c1=Q+', Z(`黑方只好硬升变……`, `Black can only force the promotion…`)],
          ['Nxc1', Z(`……马吃掉新后。和棋。`, `…and the knight takes the new queen. Draw.`)],
        ],
      },
      {
        t: 'board', title: Z(`边兵到第七横线：马救不了`, `A rook pawn on the 7th: the knight can't save it`), fen: '8/8/8/8/5N2/8/pk6/7K w - - 0 1',
        note: Z(`黑王 b2 保护 a2 兵。要控制 a1，马只能站在 <b>b3 或 c2</b>，可这两个格子都挨着黑王。白先也没用。`, `The black king on b2 guards the a2-pawn. To control a1 the knight must stand on <b>b3 or c2</b>, and both squares are next to the black king. Even with White to move, nothing works.`),
        marks: { r: ['b3', 'c2'], g: ['a1'] },
        moves: [
          ['Nd3+', Z(`将军，想下一步跳到 b3 或 c2。`, `Check, hoping to reach b3 or c2 next.`)],
          ['Kc3', Z(`黑王顺便攻击马。现在 b3、c2 全被黑王看住。`, `The black king attacks the knight; now b3 and c2 are both covered by the king.`)],
          ['Nc1', Z(`马能吃 a2 吗？不能，它现在只是“看着” a2，并不控制 a1。`, `The knight eyes a2 but still does not control a1.`)],
          ['a1=Q', Z(`升变成功，黑方赢了。<b>同样的局面换成 c 兵就是和棋</b>（见下一个例子）。`, `Promotion. Black wins. <b>The same picture with a c-pawn is a draw</b> (next example).`), ['e-rookpawn']],
        ],
      },
      {
        t: 'board', title: Z(`换成 c 兵：捉双救命`, `With a c-pawn: a fork saves the day`), fen: '8/8/8/8/5N2/8/1kp5/7K w - - 0 1',
        note: Z(`和上一题几乎一样，只是兵在 c2。c1 是中间的格子，马有更多路能看到它。白方甚至可以先走王，用<b>捉双</b>来守。`, `Almost the same, but the pawn is on c2. c1 is not a corner, so the knight has more ways to reach it. White can even make a king move and rely on a <b>fork</b>.`),
        moves: [
          ['Kg2', Z(`看起来像送给黑方升变……`, `It looks like letting Black promote…`)],
          ['c1=Q', ''],
          ['Nd3+', Z(`捉双！马同时将军 b2 王、攻击 c1 后。`, `Fork! The knight checks the b2-king and hits the c1-queen.`), ['pr-tactics']],
          ['Kb1', ''],
          ['Nxc1', Z(`吃掉后。只剩王对王，和棋。（直接 1.Ne2 或 1.Nd3+ 也和。）`, `The queen is gone; king vs king is a draw. (1.Ne2 or 1.Nd3+ draw directly too.)`)],
        ],
      },
      { t: 'plain', html: Z(`马像守门员：站在球门前，球（兵）就很难进。可是如果球门在墙角（边兵），守门员只能站在两个位置，对方一个人（王）就能把这两个位置都挡住。`, `The knight is like a goalkeeper: standing in front of the goal, the ball (the pawn) has a hard time getting in. But if the goal is in a corner (rook pawn), the keeper has only two spots to stand on, and one opponent (the king) can block both.`) },
      { t: 'quiz', title: Z(`小测验：用将军赢一步`, `Quiz: gain a move with check`), fen: 'K7/8/8/4N3/8/1p6/3k4/8 w - - 0 1', prompt: Z(`白先。b3 兵要冲到 b1，马离得太远。只有一步能和棋，找出来。`, `White to move. The b3-pawn wants b1 and the knight seems too far. Only one move draws. Find it.`), answers: ['Nc4+'], ok: Z(`对！Nc4+ 将军，黑方得先走王（比如 Kc3），然后 Na3! 看住 b1 和 c2。如果黑王攻击马，马就 Nb1+ 或 Na3+ 将军着来回跳。走 1.Kb7 这类王步就慢了一步，黑方升变赢棋。`, `Right! Nc4+ is check, so Black must move the king (e.g. Kc3), and then Na3! covers b1 and c2. If the king attacks the knight, it hops between Nb1+ and Na3+ with check. A king move like 1.Kb7 is one move too slow and Black queens.`), hint: Z(`马离 b1 差一步。哪一步能让黑方“白白浪费”一步？`, `The knight is one move short of b1. Which move forces Black to waste a move?`) },
      { t: 'key', html: Z(`马对兵三句话：<br>① 马要站到<b>兵的前面</b>，控制升变格或它前面的格子；<br>② 差一步时，找<b>将军</b>来赢一步，找<b>捉双</b>来对付刚升变的后；<br>③ <b>边兵到了第七横线、对方王在旁边</b>，马通常守不住。`, `Knight vs pawn in three lines:<br>① Put the knight <b>in front of the pawn</b>, covering the promotion square or a square before it;<br>② When one move short, look for a <b>check</b> to gain a move, and a <b>fork</b> against the new queen;<br>③ A <b>rook pawn on the 7th with its king beside it</b> usually beats the knight.`) },
      { t: 'tip', html: Z(`实战里，最常见的是让马离兵太远，等兵冲起来才去追。规则：<b>对方有通路兵时，先数马要几步才能到兵的前面</b>，如果不够，就要提前用王去拦。`, `In games, the usual mistake is leaving the knight far away and chasing the pawn too late. Rule: <b>when the opponent has a passed pawn, count how many jumps the knight needs to get in front of it</b>; if it's not enough, send the king early.`) },
    ],
    fey: {
      ask: [Z(`为什么马最好站在兵的前面，而不是后面？`, `Why should the knight stand in front of the pawn, not behind it?`), Z(`为什么边兵到第七横线时马守不住？`, `Why can't the knight stop a rook pawn on the 7th?`), Z(`“将军赢一步”是什么意思？`, `What does “gaining a move with check” mean?`)],
      check: [Z(`兵的路线固定，前面堵住就过不去；被赶时还能将军着跳开`, `The pawn's road is fixed; block it from the front, and jump away with check if chased`), Z(`角落格只能从两个格子控制，对方王一个人就挡住了`, `A corner square is covered from only two squares, and the king covers both`), Z(`对方必须先应将，等于少走一步，你多出一步`, `The opponent must answer the check, so you gain a move`)],
      listener: [Z(`摆出“c 兵 + 马捉双”的例子给爸爸看，让爸爸先猜 1.Kg2 会不会输，再揭晓。`, `Set up the c-pawn fork example for Dad. Let him guess whether 1.Kg2 loses, then reveal the fork.`)],
    },
    cards: [
      [Z(`马对兵，马该站在哪里？为什么？`, `Knight vs pawn: where should the knight stand? Why?`), Z(`兵的前面，控制升变格。兵只能直走，马堵住路就过不去；王来赶时马可以将军着跳开再回来。`, `In front of the pawn, covering the promotion square. The pawn only goes straight, so a blocked road stops it; if the king chases, the knight jumps away with check and returns.`)],
      [Z(`为什么边兵在第七横线常常能赢马？`, `Why does a rook pawn on the 7th often beat a knight?`), Z(`升变格在角落，马只能从两个格子控制它（如 a1 只能从 b3、c2），对方王站在 b2 就把两个格子都看住了。`, `The promotion square is a corner that the knight can reach from only two squares (a1 from b3 or c2), and a king on b2 covers both.`)],
      [Z(`马差一步追不上兵怎么办？`, `The knight is one move short. What now?`), Z(`找将军赢一步，或者让对方升变后用马捉双（将军 + 攻击新后）。`, `Look for a check to gain a move, or let the pawn promote and fork the king and the new queen.`)],
    ],
  };
  W['eg-n-vs-p'] = [Z(`马站兵前，堵住升变格`, `Knight in front, block the queening square`), Z(`将军赢一步，捉双吃新后`, `Check to gain a move, fork the new queen`), Z(`边兵第七横线马守不住`, `A rook pawn on the 7th beats the knight`)];

  /* =============================== 象对兵 =============================== */
  L['eg-b-vs-p'] = {
    title: Z(`象对兵：控制兵路上的一个格子`, `Bishop vs pawn: control one square on its road`),
    node: Z(`象对兵`, `Bishop vs pawn`),
    oneLine: Z(`象能从棋盘另一头一步赶到，只要它占住一条斜线，控制兵要经过的某一个格子，兵就过不去。两个连在一起冲到第三（对白方来说第六）横线的兵，象就要马上行动，否则拦不住。`, `A bishop can arrive from the other side of the board in one move. Once it sits on a diagonal that controls one square on the pawn's road, the pawn is stuck. Against two connected pawns that are far advanced, the bishop must act at once or it will be too late.`),
    blocks: [
      { t: 'p', html: Z(`象和马不同：象<b>走得远</b>，一步就能横跨棋盘；而且象控制的是一整条斜线，对方的王很难把它“赶走”，因为象可以在同一条斜线上换个位置，继续看着那个格子。`, `A bishop is unlike a knight: it is <b>long-range</b> and crosses the board in one move. It controls a whole diagonal, so the enemy king can hardly chase it off: the bishop just slides to another square on the same diagonal and keeps watching.`) },
      ...idea(Z(`核心想法：象只要看住兵路上的一个格子`, `Core idea: the bishop only needs one square on the pawn's road`), [
        `让象站到一条斜线上，控制兵要走过的某一格（不一定是升变格）。`,
        `兵必须一格一格往前走，路上任何一格被象控制，兵走过去就被吃。象在长斜线上，对方王赶它时它只要沿着这条斜线挪一挪就行。`,
        `象几乎不会“来不及”：它一步就能从远处赶到；自己的王可以去做别的事。`,
        `象只能管<b>一种颜色</b>的格子；兵路上的格子一半是黑格一半是白格，所以要找对颜色的那一格。对方有两个兵时，象可能顾不过来。`,
        `Put the bishop on a diagonal that controls one square of the pawn's road (not necessarily the promotion square).`,
        `A pawn must step through every square of its road; if any one of them is covered, the pawn is captured when it arrives. On a long diagonal, if the king chases the bishop it simply slides along the same line.`,
        `A bishop is rarely too late: it arrives from far away in one move, and your king is free for other work.`,
        `A bishop covers <b>one colour</b> only; the pawn's road alternates colours, so pick the right square. Against two pawns the bishop can get overloaded.`,
      ]),
      {
        t: 'board', title: Z(`象守住 h5–d1 斜线`, `The bishop holds the h5–d1 diagonal`), fen: '8/8/8/8/8/3p4/2k5/5B1K b - - 0 1',
        note: Z(`黑兵 d3 有王支持，白王在 h1 很远。白象只要看住 d1（白格），就不怕。黑先。`, `The d3-pawn is supported by its king; the white king is far away on h1. The white bishop just needs to watch d1 (a light square). Black to move.`),
        marks: { g: ['d1', 'e2', 'f3', 'g4', 'h5'] },
        moves: [
          ['d2', Z(`兵冲到第二横线，离升变只差一步。`, `The pawn reaches the 2nd rank, one step from queening.`)],
          ['Be2', Z(`象到 e2，控制 d1。黑王想赶它？象可以沿着 e2–f3–g4–h5 这条线挪动，一直看着 d1。`, `The bishop goes to e2 and covers d1. If the black king tries to chase it, it slides along e2–f3–g4–h5 and keeps watching d1.`), ['eg-b-vs-p']],
          ['d1=Q+', Z(`黑方没有别的办法让兵前进，只能硬升变。`, `Black has no other way to advance, so it promotes anyway.`)],
          ['Bxd1+', Z(`象吃掉新后。和棋。`, `The bishop takes the new queen. Draw.`)],
          ['Kxd1', ''],
        ],
      },
      {
        t: 'board', title: Z(`远距离 + 将军：一步就赶到`, `Long range + check: arriving in one move`), fen: 'k6K/8/8/1B6/8/5pp1/8/8 w - - 0 1',
        note: Z(`黑方 f3、g3 两个连兵已经很靠前，白王 h8 帮不上忙。随便走一步（比如 1.Kg7）黑方就会冲 g2 升变。白方只有一步能救。`, `Black's connected f3/g3 pawns are far advanced and the white king on h8 can't help. A random move (say 1.Kg7) lets Black push …g2 and queen. White has exactly one saving move.`),
        marks: { r: ['f3', 'g3'] },
        moves: [
          ['Bc6+', Z(`<b>将军！</b>象从 b5 跳到 c6，同时将军 a8 的王、并瞄准 f3。黑方先要应将，白方等于多走了一步。`, `<b>Check!</b> From b5 to c6 the bishop checks the a8-king and aims at f3. Black must answer the check, so White effectively gains a move.`), ['eg-n-vs-p']],
          ['Ka7', ''],
          ['Bxf3', Z(`吃掉 f3 兵，而且象在 f3 正好看住 g2。`, `Takes the f3-pawn, and from f3 the bishop also covers g2.`)],
          ['g2', Z(`黑方冲兵……`, `Black pushes…`)],
          ['Bxg2', Z(`……象吃掉。只剩王和象对王，象不能将死，和棋。`, `…and the bishop takes. King and bishop vs king cannot mate: a draw.`)],
        ],
      },
      { t: 'quiz', title: Z(`小测验：两兵冲到第三横线`, `Quiz: two pawns on the 3rd rank`), fen: 'k6K/8/8/8/8/4pp2/8/2B5 w - - 0 1', prompt: Z(`白先。黑方 e3、f3 两个连兵，下一步就要冲。白方只有一步能和棋。`, `White to move. Black's e3 and f3 pawns are about to advance. Only one move draws.`), answers: ['Bxe3'], ok: Z(`对！马上 Bxe3 吃掉一个兵，象在 e3 又看住了 f2。只要慢一步（例如 1.Kg7 e2 2.Bd2 f2），两个兵就一个换掉象、另一个升变。`, `Right! Bxe3 at once removes one pawn, and from e3 the bishop covers f2. One tempo slower (e.g. 1.Kg7 e2 2.Bd2 f2) and one pawn deflects the bishop while the other queens.`), hint: Z(`两个连兵冲到这么远，等一步都不行。能不能马上吃掉一个？`, `With pawns this far advanced you can't wait even one move. Can you take one right now?`) },
      { t: 'plain', html: Z(`象像一个站在高楼上的狙击手：它不用跑到路口，只要从远处看着路上的一个点，谁经过那个点就被“打掉”。但它只能看一种颜色的格子，两个人同时从两条路冲过来时，它可能只顾得上一个。`, `A bishop is like a sniper on a tall building: it doesn't run to the crossing, it just watches one point of the road from afar, and whoever steps there is taken. But it sees only one colour, and if two runners charge down two roads at once, it may only cover one.`) },
      { t: 'key', html: Z(`象对兵：<br>① 找兵路上<b>和象同颜色</b>的格子，用一条斜线看住它；<br>② 对方王来赶，就<b>沿着同一条斜线</b>换个位置；<br>③ 两个连兵冲得很远时，<b>马上吃一个</b>或马上用将军赢一步，晚一步就拦不住。`, `Bishop vs pawn:<br>① Find a square on the pawn's road <b>of your bishop's colour</b> and watch it from a diagonal;<br>② If the king chases you, <b>slide along the same diagonal</b>;<br>③ Against two far-advanced connected pawns, <b>take one immediately</b> or gain a move with check: one move late is too late.`) },
      { t: 'tip', html: Z(`实战中，先问自己：<b>对方兵要经过的格子里，哪一格是我象的颜色？</b>然后看象一步能不能到那条斜线。这比“追着兵跑”快得多。`, `In a game, first ask: <b>which square on the pawn's road is my bishop's colour?</b> Then see if the bishop can reach that diagonal in one move. That's much faster than chasing the pawn.`) },
    ],
    fey: {
      ask: [Z(`为什么象不需要站在兵的正前方？`, `Why doesn't the bishop need to stand right in front of the pawn?`), Z(`对方王来赶象时，象怎么办？`, `What does the bishop do when the king chases it?`), Z(`为什么两个冲远的连兵对象很危险？`, `Why are two far-advanced connected pawns dangerous for a bishop?`)],
      check: [Z(`兵每一格都要经过，看住任何一格就够`, `The pawn must pass every square; covering any one is enough`), Z(`沿着同一条斜线挪动，继续看着那一格`, `Slide along the same diagonal and keep watching the square`), Z(`象吃一个时，另一个就冲过去；象只顾得上一个`, `While the bishop takes one, the other runs; it can only cover one`)],
      listener: [Z(`给爸爸摆 f3、g3 两兵的局面，让他找 1.Bc6+，然后解释“将军赢一步”。`, `Show Dad the f3/g3 position, let him look for 1.Bc6+, then explain “gaining a move with check”.`)],
    },
    cards: [
      [Z(`象怎样拦住一个兵？`, `How does a bishop stop a pawn?`), Z(`用一条斜线看住兵路上一个和象同颜色的格子；王来赶就沿斜线挪位置。`, `Watch one square of the pawn's road (your bishop's colour) from a diagonal; if chased, slide along it.`)],
      [Z(`对方两个连兵冲到你的第三横线，象应该怎么办？`, `Two connected enemy pawns reach your 3rd rank. What should the bishop do?`), Z(`马上吃掉一个，或用将军赢一步再吃；等一步，一个兵引开象，另一个就升变。`, `Take one at once, or gain a move with check first; wait one move and one pawn deflects the bishop while the other queens.`)],
    ],
  };
  W['eg-b-vs-p'] = [Z(`看住兵路上同色的一格`, `Watch one square of your colour on its road`), Z(`被赶就沿斜线挪`, `If chased, slide along the diagonal`), Z(`两个冲远的兵要马上吃`, `Take far-advanced pawns at once`)];

  /* =============================== 车对兵 =============================== */
  L['eg-r-vs-p'] = {
    title: Z(`车对兵：切断、从后面看、数步数`, `Rook vs pawn: cut off, attack from behind, count moves`),
    node: Z(`车对兵`, `Rook vs pawn`),
    oneLine: Z(`车一般能赢一个兵，但前提是自己的王能及时赶回来。所以要数步数：我的王几步到兵前？对方的兵几步升变？差一步，结果就从赢变成和。`, `A rook usually beats a lone pawn, but only if your king gets back in time. So count: how many moves for my king to reach the pawn, how many for the pawn to promote? One move either way changes a win into a draw.`),
    blocks: [
      { t: 'p', html: Z(`车对兵时，车自己吃不掉一个有王保护的兵。真正吃兵的是<b>车 + 王</b>。车的工作是：① 从后面或从旁边看住兵；② <b>切断</b>对方的王，让它不能过来帮忙。王的工作是：尽快走到兵的前面。对方的王则会用身体挡住你的王（叫“<b>挡王</b>”，就像篮球里用肩膀卡位）。`, `A rook alone can't win a pawn that its king protects. The pawn is won by <b>rook + king</b>. The rook's jobs: ① watch the pawn from behind or from the side; ② <b>cut off</b> the enemy king so it can't help. The king's job: reach the front of the pawn as fast as possible. The enemy king will use its body to block yours (“<b>shouldering</b>”, like boxing out in basketball).`) },
      ...idea(Z(`核心想法：车切断，王赶来`, `Core idea: the rook cuts off, the king comes`), [
        `用车拦住对方的王，同时让自己的王最快地赶到兵前面。`,
        `兵在王的保护下，车不能直接吃；只有自己的王赶来，才能多一个攻击者。车从后面看兵时，兵越往前走，车的控制越长；车切断对方王，对方的王就不能挡住你的王。`,
        `王一到兵前，兵就是死的；车可以安心看着升变格。`,
        `如果<b>用车乱将军</b>，常常是把对方的王赶到它想去的地方；而且王走远一步，就可能整整慢一步，变成和棋。`,
        `Hold the enemy king back with the rook while your own king reaches the front of the pawn by the shortest route.`,
        `A pawn protected by its king can't be taken by the rook alone; your king must arrive as a second attacker. A rook behind a pawn controls more squares the further the pawn goes; a rook that cuts off the enemy king stops it from shouldering your king.`,
        `Once your king is in front of the pawn, the pawn is lost; the rook can relax and guard the promotion square.`,
        `<b>Aimless rook checks</b> often drive the enemy king exactly where it wants to go, and one wasted king step can turn the win into a draw.`,
      ]),
      {
        t: 'board', title: Z(`王先走！车已经看住了升变格`, `King first! The rook already guards the queening square`), fen: '8/8/8/2K5/8/3pk3/8/7R w - - 0 1',
        note: Z(`白车在 h1，已经控制了整条第一横线（包括 d1）。所以车不用动，白王要马上走向兵。`, `The rook on h1 already controls the whole 1st rank (including d1). So the rook stays put and the white king must head for the pawn at once.`),
        marks: { g: ['d1'] },
        moves: [
          ['Kc4', Z(`王向兵靠近。注意走 c4 而不是 d4：d4 挨着黑王 e3，不能走。`, `The king approaches. c4, not d4: d4 is next to the black king on e3.`), ['e-active-king']],
          ['d2', ''],
          ['Kc3', Z(`王攻击 d2 兵。黑王要保护它。`, `The king attacks d2. Black must defend it.`)],
          ['Ke2', Z(`黑王保护 d2……`, `The black king defends d2…`)],
          ['Rh2+', Z(`……现在将军有用了：沿第二横线将军，黑王一离开，d2 兵就没人保护。`, `…and now a check is useful: along the 2nd rank, so when the king steps away d2 is undefended.`)],
          ['Ke3', ''],
          ['Rxd2', Z(`吃兵。车 + 王对王，必胜。`, `Pawn gone. King and rook vs king is a win.`)],
        ],
      },
      {
        t: 'board', title: Z(`错误：乱将军把王送到兵前面`, `Wrong: checks that help the enemy king`), fen: '8/8/8/2K5/8/3pk3/8/7R w - - 0 1',
        note: Z(`同一个局面，白方先将军。看看为什么这会把赢棋变成和棋。`, `Same position, but White starts with a check. Watch how it throws away the win.`),
        moves: [
          ['Rh3+', Z(`看起来很积极，其实是在帮黑王往前走。`, `Looks active, but it pushes the black king forward.`)],
          ['Ke2', Z(`黑王正好走到兵的旁边，挡在白王和兵之间（挡王）。`, `The black king steps right next to its pawn, shouldering the white king away.`)],
          ['Kd4', ''],
          ['d2', ''],
          ['Rh2+', ''],
          ['Ke1', ''],
          ['Ke3', Z(`白方想 Rh1 将死……`, `White hopes for Rh1 mate…`)],
          ['d1=N+', Z(`<b>升变成马并将军！</b>白王要躲开，马就逃出来了。车对马，基本和棋。`, `<b>Promotion to a knight, with check!</b> The king must move and the knight escapes. Rook vs knight is basically a draw.`), ['eg-r-vs-p']],
        ],
      },
      {
        t: 'board', title: Z(`两个连兵冲到第三横线：车拦不住`, `Two connected pawns on the 3rd rank beat the rook`), fen: '7K/8/8/7k/8/2pp4/8/4R3 w - - 0 1',
        note: Z(`两边的王都很远。黑方 c3、d3 两个连兵已经冲到白方的第三横线（对黑方来说是“第六横线”）。白车怎么走都拦不住。`, `Both kings are far away. Black's connected c3/d3 pawns are on White's 3rd rank (Black's “6th”). Whatever the rook does, it can't stop them.`),
        marks: { r: ['c3', 'd3'] },
        moves: [
          ['Re5+', Z(`先将军，把黑王赶远一点。`, `A check first, pushing the black king a bit further.`)],
          ['Kg4', ''],
          ['Rc5', Z(`车攻击 c 兵。`, `The rook attacks the c-pawn.`)],
          ['c2', Z(`兵往前走，同时互相照应。`, `The pawns advance, covering each other.`)],
          ['Rc3', ''],
          ['d2', Z(`现在 c2、d2 都只差一步。车只能吃一个。`, `Now both c2 and d2 are one step away. The rook can take only one.`)],
          ['Rxc2', ''],
          ['d1=Q', Z(`另一个升变。黑方胜。所以<b>车要在连兵还没冲到这么远之前就去拦</b>。`, `The other one queens. Black wins. So <b>the rook must stop connected pawns before they get this far</b>.`), ['e-passed']],
        ],
      },
      { t: 'quiz', title: Z(`小测验：先走王还是先将军？`, `Quiz: king move or check?`), fen: '8/8/8/2K5/8/3pk3/8/7R w - - 0 1', prompt: Z(`白先，能赢。走出赢棋的一步。`, `White to move and win. Play the winning move.`), answers: ['Kc4', 'Kb4'], ok: Z(`对！王马上向兵靠近（Kc4 或 Kb4）。车已经看住第一横线，不需要动。将军（Rh3+）或者让车离开（Rh2）都只能和棋。`, `Right! The king heads for the pawn at once (Kc4 or Kb4). The rook already guards the 1st rank and needn't move. Checking (Rh3+) or moving the rook (Rh2) only draws.`), hint: Z(`车已经在做它的工作了。谁还没开始工作？`, `The rook is already doing its job. Who hasn't started working yet?`) },
      { t: 'choice', q: Z(`把白王从 b6 换到 b8（白先：白王 b8、白车 h1；黑王 e4、黑兵 d4）。结果是？`, `Move the white king from b6 to b8 (White to move: Kb8, Rh1 vs Ke4, d4-pawn). What's the result?`), fen: '1K6/8/8/8/3pk3/8/8/7R w - - 0 1', options: [Z(`白胜`, `White wins`), Z(`和棋`, `Draw`), Z(`黑胜`, `Black wins`)], answer: 1, explain: Z(`和棋。白王在 b6 时 1.Kb5 就能及时赶到（Stockfish：白胜）；在 b8 时多远了两步，黑王护着兵冲下来，白方只能用车换兵。车对兵就是这样：<b>一两步之差决定胜负</b>，下之前一定要数。`, `Draw. With the king on b6, 1.Kb5 arrives in time (Stockfish: White wins); from b8 it is two steps further, the pawn runs down with its king, and White must give the rook for it. That's rook vs pawn: <b>one or two moves decide everything</b>, so count before you move.`) },
      { t: 'plain', html: Z(`车像一道栅栏，王像去抓人的警察。栅栏（车）把逃犯的保镖（对方的王）拦在外面，警察（你的王）走过去抓人（兵）。如果警察不走路，只是一直用栅栏拍桌子（乱将军），保镖就会跑去站在门口挡住警察。`, `The rook is a fence and the king is the police officer. The fence keeps the bodyguard (the enemy king) out while the officer (your king) walks over to arrest the runner (the pawn). If the officer just stands there banging the fence (pointless checks), the bodyguard runs to the door and blocks him.`) },
      { t: 'key', html: Z(`车对兵：<br>① 车<b>切断</b>对方的王，或从<b>后面</b>看着兵；<br>② 自己的王<b>马上</b>走向兵的前面，不要浪费步；<br>③ 将军前先问：<b>这步将军把对方的王赶到哪里去了？</b><br>④ 两个连兵冲到你的第三横线、王都离得远，车通常拦不住。`, `Rook vs pawn:<br>① The rook <b>cuts off</b> the enemy king, or watches the pawn <b>from behind</b>;<br>② Your king heads for the front of the pawn <b>immediately</b>; don't waste moves;<br>③ Before checking ask: <b>where does this check send the enemy king?</b><br>④ Two connected pawns on your 3rd rank, with both kings far away, usually beat a lone rook.`) },
      { t: 'tip', html: Z(`当对方兵快要升变、你只剩车时，记得黑方还可以升变成<b>马</b>（像上面的 d1=N+）。下棋时把这种“低升变”也算进去。`, `When the pawn is about to promote and you only have a rook, remember the opponent can promote to a <b>knight</b> (like …d1=N+ above). Include underpromotion in your calculation.`) },
    ],
    fey: {
      ask: [Z(`车对兵时，为什么车自己吃不掉兵？`, `Why can't the rook win the pawn by itself?`), Z(`为什么不应该随便用车将军？`, `Why shouldn't you check with the rook aimlessly?`), Z(`什么时候两个兵能赢一个车？`, `When can two pawns beat a rook?`)],
      check: [Z(`兵有王保护，必须自己的王也赶来`, `The king protects the pawn; your king must come too`), Z(`将军会把对方王赶到兵旁边挡住你的王`, `Checks drive the enemy king next to its pawn, where it shoulders yours`), Z(`两个连兵冲到你的第三横线、王都离得远`, `Two connected pawns on your 3rd rank with both kings far away`)],
      listener: [Z(`摆出 Kc4 和 Rh3+ 两个版本给爸爸看，让他自己说出“为什么将军反而不好”。`, `Show Dad the Kc4 and Rh3+ versions and let him explain why the check is worse.`)],
    },
    cards: [
      [Z(`车对兵，车和王各自做什么？`, `Rook vs pawn: what do the rook and king each do?`), Z(`车切断对方王或从后面看兵；王最快地走到兵前面。`, `The rook cuts off the enemy king or watches from behind; the king races to the front of the pawn.`)],
      [Z(`为什么车对兵时乱将军常常变和棋？`, `Why do aimless checks often draw rook vs pawn?`), Z(`将军把对方王赶到兵旁边，它就用身体挡住你的王（挡王），你的王晚到一步。`, `They drive the enemy king next to its pawn, where it shoulders your king, which then arrives a move too late.`)],
      [Z(`两个连兵什么时候能赢车？`, `When do two connected pawns beat a rook?`), Z(`冲到你的第三横线、两边的王都离得远时：车吃一个，另一个就升变。`, `When they reach your 3rd rank and both kings are far away: the rook takes one, the other queens.`)],
    ],
  };
  W['eg-r-vs-p'] = [Z(`车切断，王快去兵前`, `Rook cuts off, king races in front`), Z(`乱将军帮对方王挡位`, `Aimless checks help the enemy king`), Z(`差一步就从赢变和`, `One move turns a win into a draw`)];

  /* =============================== 后对兵 =============================== */
  L['eg-q-vs-p'] = {
    title: Z(`后对第七横线的兵：一般能赢，象兵和边兵小心逼和`, `Queen vs pawn on the 7th: usually wins, but beware stalemate with bishop and rook pawns`),
    node: Z(`后对兵`, `Queen vs pawn`),
    oneLine: Z(`对方兵冲到第七横线、王在旁边保护，你只有后。中心兵和马兵（b、d、e、g）：用将军把对方的王逼到兵的前面，每逼一次就让自己的王走近一步，一定能赢。象兵和边兵（a、c、f、h）：对方有逼和的妙招，如果你的王很远，就只能和。`, `The enemy pawn is on the 7th with its king beside it, and you have only a queen. Against a centre or knight pawn (b, d, e, g): use checks to force the king in front of its pawn, and each time bring your own king one step closer. That always wins. Against a bishop or rook pawn (a, c, f, h) the defender has a stalemate trick, and if your king is far away it's only a draw.`),
    blocks: [
      { t: 'p', html: Z(`后很强，可是只用后不能吃掉一个有王保护的兵。窍门是：<b>把对方的王逼到兵的正前方</b>。这时兵被自己的王挡住，不能升变，黑方必须花一步把王让开——白方就用这一步让<b>自己的王走近一步</b>。重复几次，白王到了，就能吃兵或将死。`, `A queen is strong, but on its own it can't take a pawn guarded by its king. The trick: <b>force the enemy king in front of its own pawn</b>. Now the pawn is blocked by its own king and can't promote, so Black must spend a move getting the king out of the way — and White uses that move to bring <b>the white king one step closer</b>. Repeat, and once the king arrives the pawn falls or the king is mated.`) },
      ...idea(Z(`核心想法：逼王挡兵，抢一步让王走近`, `Core idea: force the king in front, use the tempo to bring your king`), [
        `用将军和“盯住”把对方的王赶到兵的前面，然后走自己的王。`,
        `王站在兵前面时，兵不能动，黑方必须先把王移开才能升变；这一步“空档”就是白王前进的时间。`,
        `对 b、d、e、g 兵，这个办法每次都有效，后 + 王一定能赢。`,
        `对 a、c、f、h 兵，黑王可以躲到角落：吃兵就是<b>逼和</b>（黑方无子可动又没被将军）。白王离得远时只能和；白王够近，才能用别的办法赢。`,
        `Use checks and pins to drive the enemy king in front of its pawn, then move your own king.`,
        `With the king in front, the pawn can't move; Black must step the king away before promoting. That gap is the time your king needs to advance.`,
        `Against b-, d-, e- and g-pawns this works every time: queen and king win.`,
        `Against a-, c-, f- and h-pawns the black king can hide in the corner, where taking the pawn would be <b>stalemate</b> (no legal move, not in check). With your king far away it's a draw; only a nearby king finds another way to win.`,
      ]),
      {
        t: 'board', title: Z(`d 兵：逼王挡兵，白王一步步走近`, `d-pawn: force the king in front, walk your king in`), fen: 'K7/8/8/8/8/8/3pk3/7Q w - - 0 1',
        note: Z(`黑王 e2 保护 d2 兵，白王在 a8 很远。白方先用将军把黑王逼到 d1。`, `The black king on e2 guards d2; the white king on a8 is far away. White first uses checks to drive the black king to d1.`),
        marks: { g: ['d1'] },
        moves: [
          ['Qe4+', Z(`将军，同时看住 d 兵前面的路。`, `Check, while watching the pawn's road.`)],
          ['Kf1', ''],
          ['Qf3+', ''],
          ['Ke1', ''],
          ['Qe3+', Z(`黑王只剩 d1 可去（如果走 Kf1，白后就吃掉 d2）。`, `The black king can only go to d1 (if Kf1, the queen takes d2).`)],
          ['Kd1', Z(`<b>黑王站到了兵的前面</b>，兵被自己的王挡住了！`, `<b>The black king now stands in front of its own pawn</b>, blocking it!`)],
          ['Kb7', Z(`白方抓住这一步空档：王走近一步。`, `White uses the free move: the king steps closer.`), ['e-active-king']],
          ['Kc2', Z(`黑王让开，准备升变。`, `The black king steps aside to prepare promotion.`)],
          ['Qe2', Z(`盯住 d 兵（钉住它，不让它走到 d1）。`, `The queen pins the pawn so it can't reach d1.`)],
          ['Kc1', ''],
          ['Qc4+', ''],
          ['Kb2', ''],
          ['Qd3', ''],
          ['Kc1', ''],
          ['Qc3+', ''],
          ['Kd1', Z(`又被逼回兵的前面。`, `Forced back in front of the pawn again.`)],
          ['Kc6', Z(`白王又近一步。这样重复下去，白王走到 e2、d2 附近，就能吃兵或将死（Stockfish：白方必胜）。`, `Another step closer. Repeat this and the white king reaches the pawn, winning it or mating (Stockfish: forced win).`)],
        ],
      },
      {
        t: 'board', title: Z(`c 兵：躲进角落的逼和妙招`, `c-pawn: the stalemate trick in the corner`), fen: 'K7/8/8/8/8/8/1kp5/6Q1 w - - 0 1',
        note: Z(`同样的办法，换成 c 兵。白王还是很远。`, `Same method, but against a c-pawn. The white king is still far away.`),
        moves: [
          ['Qd4+', ''],
          ['Kb1', ''],
          ['Qb4+', ''],
          ['Ka1', Z(`<b>妙招！</b>黑王不去 c1 挡兵，而是躲进角落，把 c2 兵扔在那里。`, `<b>The trick!</b> Instead of stepping in front of the pawn, the king hides in the corner and leaves c2 hanging.`)],
          ['Qc3+', ''],
          ['Kb1', ''],
          ['Qb3+', ''],
          ['Ka1', Z(`现在白方没有“空档”可以走王：c2 兵随时要升变。`, `White gets no free move to bring the king: the c-pawn threatens to queen.`)],
          ['Qxc2', Z(`吃掉兵——黑方一步棋也没有，也没被将军：<b>逼和</b>！和棋。`, `Taking the pawn leaves Black with no legal move and not in check: <b>stalemate</b>! A draw.`), ['e-zugzwang']],
        ],
      },
      {
        t: 'board', title: Z(`a 兵：王一进角落就逼和`, `a-pawn: once the king is in the corner, it's stalemate`), fen: 'K7/6Q1/8/8/8/8/p7/1k6 w - - 0 1',
        note: Z(`边兵更简单：黑王直接躲到 a1，兵挡在它前面也没关系。`, `A rook pawn is even simpler: the king hides on a1 right behind its pawn.`),
        moves: [
          ['Qg1+', ''],
          ['Kb2', ''],
          ['Qd4+', ''],
          ['Kb1', ''],
          ['Qb4+', ''],
          ['Ka1', Z(`黑王进角落，兵在 a2 也不能动。`, `The king is in the corner and the a2-pawn can't move either.`)],
          ['Kb7', Z(`白方想走王靠近，可是黑方已经无棋可走：<b>逼和</b>。白方只能继续将军，永远赢不了。`, `White tries to bring the king, but Black has no legal move: <b>stalemate</b>. White can only keep checking, never winning.`)],
        ],
      },
      { t: 'quiz', title: Z(`小测验：白王够近就能赢 c 兵`, `Quiz: with the king nearby, the c-pawn loses`), fen: '8/8/8/8/2K5/8/1kp5/6Q1 w - - 0 1', prompt: Z(`白王在 c4，离得很近。走一步赢棋（提示：把兵钉住，或用将军把王逼开）。`, `The white king on c4 is close. Play a winning move (hint: pin the pawn, or drive the king away with checks).`), answers: ['Qg2', 'Qf2', 'Qh2', 'Qb6+', 'Qd4+', 'Qg7+'], ok: Z(`对！比如 1.Qg2 沿第二横线钉住 c2 兵，然后 Qd2、白王走到 b3，黑方就算升变也会被将死。白王近，逼和陷阱就失效了。`, `Right! For example 1.Qg2 pins the c2-pawn along the 2nd rank, then Qd2 and the king comes to b3; even if Black promotes, it gets mated. With the king close, the stalemate trap no longer works.`), hint: Z(`后和兵、黑王在同一条横线上能做什么？`, `What can the queen do along the rank where the pawn and king stand?`) },
      { t: 'choice', q: Z(`黑兵在第二横线（快升变），黑王在旁边保护，白方只有后，白王很远。哪种兵白方<b>一定能赢</b>？`, `A black pawn on the 2nd rank (about to queen), guarded by its king; White has only a queen and the king is far away. Against which pawn does White <b>always win</b>?`), options: [Z(`a 兵`, `a-pawn`), Z(`c 兵`, `c-pawn`), Z(`d 兵`, `d-pawn`), Z(`f 兵`, `f-pawn`)], answer: 2, explain: Z(`d 兵。中心兵和马兵（b、d、e、g）没有逼和的角落可躲，白方可以一次次把王逼到兵前面，然后走近。a、c、f、h 兵有逼和妙招，白王远时是和棋。`, `The d-pawn. Centre and knight pawns (b, d, e, g) have no stalemate corner, so White repeatedly forces the king in front and walks in. a-, c-, f- and h-pawns have the stalemate trick, so with the white king far away it's a draw.`) },
      { t: 'plain', html: Z(`想象对方的王是一个保镖，兵是他保护的人。后把保镖逼到门口，正好挡住门（兵走不出去），保镖要让开门得花时间——你的王就趁这个时间往前走。可是如果门在墙角（象兵、边兵），保镖可以躲进一个让你“动不了手”的位置：你一抓人，比赛就变成平局（逼和）。`, `Imagine the enemy king is a bodyguard and the pawn is the person he protects. The queen forces the bodyguard to stand in the doorway, blocking his own client (the pawn can't move); stepping aside costs him time, and your king walks in. But when the door is in a corner (bishop or rook pawn), the bodyguard can hide where you “can't touch him”: if you grab the client, the game is a tie (stalemate).`) },
      { t: 'key', html: Z(`后对第七横线的兵：<br>① <b>b、d、e、g 兵</b>：将军把王逼到兵前，每逼一次走一步王，必胜；<br>② <b>a、c、f、h 兵</b>：黑王躲角落，吃兵就逼和；白王远是和棋，白王近才有办法赢；<br>③ 吃兵之前，先看看对方还有没有棋可走。`, `Queen vs pawn on the 7th:<br>① <b>b-, d-, e-, g-pawns</b>: check the king in front of the pawn, step your king closer each time: a sure win;<br>② <b>a-, c-, f-, h-pawns</b>: the king hides in the corner and taking the pawn is stalemate; with your king far it's a draw, only a nearby king can win;<br>③ Before taking the pawn, check whether the opponent still has a legal move.`) },
      { t: 'tip', html: Z(`在兵的赛跑里（你升变后、对方的兵也快升变时），先看对方兵是什么兵、你的王在哪里，再决定要不要换掉别的棋子进入这种残局。`, `In pawn races (you queen while their pawn is about to queen too), check which pawn it is and where your king is before deciding to enter this ending.`) },
    ],
    fey: {
      ask: [Z(`为什么要把对方的王逼到兵的前面？`, `Why force the enemy king in front of its pawn?`), Z(`为什么象兵和边兵常常能和？`, `Why do bishop and rook pawns often draw?`), Z(`什么是逼和？`, `What is stalemate?`)],
      check: [Z(`兵被自己的王挡住，对方要花一步让开，你的王趁机走近`, `The pawn is blocked by its own king; stepping aside costs a move, and your king advances`), Z(`王能躲进角落，吃兵就让对方无棋可走`, `The king hides in the corner, so taking the pawn leaves no legal move`), Z(`没被将军，但一步合法的棋都没有，算和棋`, `Not in check but no legal move: a draw`)],
      listener: [Z(`摆出 c 兵的例子，让爸爸当白方去吃 c2 兵，看他会不会掉进逼和陷阱，然后讲为什么。`, `Set up the c-pawn example, let Dad play White and grab c2, see if he falls into the stalemate, then explain why.`)],
    },
    cards: [
      [Z(`后对第七横线的 d 兵，怎么赢？`, `Queen vs a d-pawn on the 7th: how do you win?`), Z(`将军把王逼到兵前（d1），兵被挡住，对方要花一步让开，你用这一步把王走近；重复到王赶到。`, `Check the king onto d1 in front of the pawn; it must spend a move stepping aside, and you use that move to bring your king. Repeat until it arrives.`)],
      [Z(`为什么后对 c 兵、a 兵常常是和棋？`, `Why are the c-pawn and a-pawn often drawn against a queen?`), Z(`黑王可以躲进角落 a1：c 兵时吃兵就逼和，a 兵时王本身就无棋可走；白王远就没有时间走近。`, `The king hides on a1: with a c-pawn taking it is stalemate, with an a-pawn Black is already stuck; with the white king far there's no free move to bring it.`)],
    ],
  };
  W['eg-q-vs-p'] = [Z(`逼王挡兵，抢步走王`, `King in front of pawn, gain a tempo`), Z(`象兵边兵有逼和陷阱`, `Bishop/rook pawns: stalemate trap`), Z(`白王近才能赢象兵`, `Only a nearby king beats them`)];

  /* =============================== 鲁辛纳 =============================== */
  L['eg-lucena'] = {
    title: Z(`鲁辛纳局面：搭桥`, `The Lucena position: building a bridge`),
    node: Z(`鲁辛纳（搭桥）`, `Lucena (bridge)`),
    oneLine: Z(`车兵对车最重要的赢棋局面。你的兵在第七横线，王在兵前面的升变格上，对方的王被你的车切断。办法：先把对方王再赶远一列，然后把车放到第四横线“搭桥”，王出来时用车挡住对方车的将军。`, `The most important winning position in rook endings. Your pawn is on the 7th, your king on the queening square in front of it, and the enemy king is cut off by your rook. Method: push the enemy king one more file away, put your rook on the 4th rank to “build a bridge”, and when your king walks out, block the checks with your rook.`),
    blocks: [
      { t: 'p', html: Z(`在鲁辛纳局面里，白方的困难是：白王挡在自己兵的前面，兵走不了；白王一走出来，黑车就从后面、从旁边不停地将军。<b>搭桥</b>就是提前把车放到合适的横线上，等王走出来时，用车挡住将军——这时候黑方再也没法将军了。`, `In the Lucena, White's problem is that the king stands in front of its own pawn, so the pawn can't move; and as soon as the king steps out, the black rook checks it endlessly. <b>Building a bridge</b> means placing the rook on the right rank in advance, so when the king comes out the rook can block the checks — and then the checks are over.`) },
      ...idea(Z(`核心想法：车到第四横线搭桥`, `Core idea: rook to the 4th rank to build a bridge`), [
        `让王从兵前走出来，又不被无限将军，最后升变。`,
        `黑车只能从直线或横线将军。王走到第五/第六横线时，车在第四横线正好可以插到王和黑车之间挡住将军；挡住以后黑方只能用车换车，兵就升变了。先用 Rd1+ 把黑王再赶远一列，是为了不让它回来攻击车或挡住兵。`,
        `这是一个固定的、每次都能用的赢法；学会以后，车兵对车的很多局面都知道往哪里走。`,
        `对方王必须已经被切断；如果对方王就在兵旁边、或者兵是边兵，鲁辛纳的办法就不一定行。`,
        `Get the king out from in front of the pawn without endless checks, then promote.`,
        `The black rook can only check along files and ranks. When your king reaches the 5th/6th rank, a rook on the 4th rank can step between the king and the checking rook; after that Black can only trade rooks, and the pawn queens. The first Rd1+ pushes the black king one more file away so it can't come back to attack the rook or the pawn.`,
        `A fixed method that works every time; once learned, you know where to go in many rook-and-pawn endings.`,
        `The enemy king must already be cut off; if it is next to the pawn, or the pawn is a rook pawn, the Lucena method may not work.`,
      ]),
      {
        t: 'board', title: Z(`鲁辛纳：一步一步搭桥`, `Lucena: building the bridge step by step`), fen: '1K6/1P1k4/8/8/8/8/r7/2R5 w - - 0 1',
        note: Z(`白王 b8 在兵前，白车 c1 把黑王挡在 c 列另一边；黑车在 a 列，白王不能从 a7 出来。`, `White's king on b8 is in front of the pawn, the c1-rook keeps the black king beyond the c-file, and the black rook on the a-file stops the king from leaving via a7.`),
        marks: { g: ['b8', 'b7'] },
        arrows: ['c1d1'],
        moves: [
          ['Rd1+', Z(`第一步：将军，把黑王再赶远一列。如果黑王留在 d7、c7 附近，白王一出来它就会回来。`, `Step 1: check, pushing the black king one more file away. Left near d7/c7, it would come back as soon as the white king walks out.`), ['eg-rook-active']],
          ['Ke7', ''],
          ['Rd4', Z(`第二步：<b>车到第四横线搭桥</b>！现在先不急着出王，桥已经搭好了。`, `Step 2: <b>rook to the 4th rank: the bridge</b>! The king hasn't left yet, but the bridge is ready.`), ['eg-lucena']],
          ['Ra1', Z(`黑方等着，准备将军。`, `Black waits, ready to check.`)],
          ['Kc7', Z(`第三步：王出来了。`, `Step 3: the king walks out.`)],
          ['Rc1+', Z(`黑车开始将军。`, `The checks begin.`)],
          ['Kb6', ''],
          ['Rb1+', ''],
          ['Kc6', Z(`王继续向车那边走，靠近第四横线。`, `The king keeps heading toward the rook and the 4th rank.`)],
          ['Rc1+', ''],
          ['Kb5', ''],
          ['Rb1+', ''],
          ['Rb4', Z(`<b>桥搭成了！</b>车挡住将军。黑方没有将军了，只能 Rxb4+ Kxb4，然后兵升变。白方胜（Stockfish：将死）。`, `<b>The bridge is complete!</b> The rook blocks the check. Black has no more checks; Rxb4+ Kxb4 and the pawn queens. White wins (Stockfish: forced mate).`)],
        ],
      },
      {
        t: 'board', title: Z(`同样的方法：e 兵`, `The same method with an e-pawn`), fen: '4K3/4P1k1/8/8/8/8/3r4/5R2 w - - 0 1',
        note: Z(`白王 e8，兵 e7；白车 f1 切断黑王；黑车在 d 列挡住白王从 d7 出来。方法完全一样：将军赶王，车到第四横线，王出来，挡将军。`, `King e8, pawn e7; the f1-rook cuts off the black king; the black rook on the d-file stops the king from leaving via d7. Exactly the same method: check the king away, rook to the 4th, walk out, block the checks.`),
        moves: [
          ['Rg1+', Z(`把黑王赶到 h 列，离 f7、f8 远一点。`, `Drives the black king to the h-file, away from f7 and f8.`)],
          ['Kh7', ''],
          ['Rg4', Z(`搭桥：车到第四横线。`, `The bridge: rook to the 4th rank.`)],
          ['Rf2', Z(`黑车改到 f 列，挡住 f7。`, `The black rook switches to the f-file to cover f7.`)],
          ['Kd7', Z(`那么王从另一边（d7）出来。`, `So the king leaves on the other side (d7).`)],
          ['Rd2+', ''],
          ['Ke6', ''],
          ['Re2+', ''],
          ['Kf6', ''],
          ['Rf2+', ''],
          ['Ke5', ''],
          ['Re2+', ''],
          ['Re4', Z(`车挡住将军，桥搭成。兵就要升变。`, `The rook blocks; bridge complete. The pawn will queen.`)],
        ],
      },
      { t: 'choice', q: Z(`白方已经走了 1.Rd1+ Ke7。下一步哪一步是“搭桥”？`, `After 1.Rd1+ Ke7, which move “builds the bridge”?`), fen: '1K6/1P2k3/8/8/8/8/r7/3R4 w - - 2 2', options: ['Rd4', 'Rd7+', 'Ra1'], answer: 0, explain: Z(`Rd4。车到第四横线，等王走到第五横线时就能挡住将军。Rd7+ 会被 Kxd7 吃掉；Ra1 用车换车，只剩王兵对王，Stockfish 判断是和棋。`, `Rd4. On the 4th rank the rook can block the checks once the king reaches the 5th. Rd7+ is captured by Kxd7; Ra1 trades rooks into a drawn king-and-pawn ending (Stockfish: 0.00).`) },
      { t: 'plain', html: Z(`王想出门，可是门外有人一直扔石头（将军）。聪明的办法不是硬冲，而是先在半路放好一块挡板（第四横线的车）。王走到挡板那里，往后一躲，石头就打不着了。`, `The king wants to leave the house, but someone outside keeps throwing stones (checks). The smart way is not to run blindly, but first to set up a shield halfway (the rook on the 4th rank). The king walks to the shield, ducks behind it, and the stones can't reach him.`) },
      { t: 'key', html: Z(`鲁辛纳三步：<br>① <b>车将军</b>，把对方王再赶远一列；<br>② <b>车到第四横线</b>（搭桥）；<br>③ <b>王走出来</b>，向车那一侧走，最后用车挡住将军。`, `The Lucena in three steps:<br>① <b>Check with the rook</b> to push the enemy king one more file away;<br>② <b>Rook to the 4th rank</b> (the bridge);<br>③ <b>Walk the king out</b> toward the rook, then block the last check with the rook.`) },
      { t: 'tip', html: Z(`车兵残局里，如果你能走到鲁辛纳局面，就已经赢了。所以在更早的局面里，你的目标就是：<b>把对方王切断，让自己的王走到兵前面</b>。`, `In a rook ending, reaching the Lucena means you have won. So earlier on, your goal is: <b>cut off the enemy king and get your own king in front of the pawn</b>.`) },
    ],
    fey: {
      ask: [Z(`为什么第一步要先用车将军？`, `Why check with the rook first?`), Z(`为什么车要放在第四横线？`, `Why put the rook on the 4th rank?`), Z(`鲁辛纳局面需要什么条件？`, `What conditions does the Lucena need?`)],
      check: [Z(`把对方王赶远，它就不能回来攻击车或挡住兵`, `The enemy king is pushed away, so it can't come back to attack the rook or block the pawn`), Z(`王走到第五横线时，车能插到中间挡住将军`, `When the king reaches the 5th rank, the rook can step in and block the check`), Z(`兵在第七、王在兵前、对方王被切断、不是边兵`, `Pawn on the 7th, king in front, enemy king cut off, not a rook pawn`)],
      listener: [Z(`不看屏幕，把鲁辛纳的三步给爸爸摆出来，并说出每一步“为什么”。`, `Without looking, set up the Lucena for Dad and play the three steps, saying why for each one.`)],
    },
    cards: [
      [Z(`鲁辛纳局面的赢法？`, `How do you win the Lucena?`), Z(`① 车将军把对方王赶远一列；② 车到第四横线搭桥；③ 王走出来，用车挡住将军。`, `① Check the enemy king one more file away; ② rook to the 4th rank; ③ walk the king out and block the checks with the rook.`)],
      [Z(`为什么叫“搭桥”？`, `Why is it called “building a bridge”?`), Z(`车在第四横线像一座桥：王走过来躲在它后面，对方的车就再也将不到了。`, `The rook on the 4th is like a bridge: the king walks over and hides behind it, and the enemy rook can't check any more.`)],
    ],
  };
  W['eg-lucena'] = [Z(`先赶对方王远一列`, `First push the enemy king a file away`), Z(`车到第四横线搭桥`, `Rook to the 4th: the bridge`), Z(`王出来，车挡将军`, `King walks out, rook blocks checks`)];

  /* =============================== 菲利多尔 =============================== */
  L['eg-philidor'] = {
    title: Z(`菲利多尔局面：第三横线防守`, `The Philidor position: third-rank defence`),
    node: Z(`菲利多尔（第三横线）`, `Philidor (3rd rank)`),
    oneLine: Z(`防守方的王在兵前面时，把车放在自己的第三横线（黑方是第六横线），不让对方的王走上来。等对方把兵推上来，车马上跑到最后面，从后面不停地将军。`, `When the defending king is in front of the pawn, put your rook on your own third rank (Black's 6th), so the enemy king can't come up. When the pawn advances, the rook goes all the way back and checks from behind.`),
    blocks: [
      { t: 'p', html: Z(`鲁辛纳是进攻方的“赢法”，菲利多尔是防守方的“和法”。关键在于：<b>对方的王不能走到第六横线</b>。只要白王上不去，黑王就能一直待在兵前面。白方想让王上去，就只能先推兵；而兵一推上来，白王就没有“屋顶”可以躲将军了。`, `The Lucena is the attacker's winning method; the Philidor is the defender's drawing method. The key: <b>the enemy king must not reach the 6th rank</b>. As long as the white king stays below, the black king stays in front of the pawn. To get the king up, White has to push the pawn first — and once the pawn has advanced, the white king has no “roof” to hide under from checks.`) },
      ...idea(Z(`核心想法：车守第三横线，兵一来就到底线后面将军`, `Core idea: rook on the 3rd rank, then check from behind`), [
        `不让对方的王走到第六横线；兵推上来后，从后面无限将军。`,
        `王在兵前面守住升变格；车在第六横线挡住白王。白方推 e6 时，e6 兵占住了白王本来可以躲的格子，白王身后就空了，黑车从 1、2 横线一直将军，白王躲不开。`,
        `一个简单、固定的和棋办法，黑方少一个兵也能守住。`,
        `一定要<b>等兵推上来再离开</b>第六横线；车太早离开或者一直被动地待在底线，白王就会上来，局面会输。`,
        `Keep the enemy king off the 6th rank; once the pawn advances, check from behind forever.`,
        `The king in front guards the queening square; the rook on the 6th keeps the white king out. When White plays e6, the pawn takes away the white king's shelter, so the black rook can check from the 1st/2nd rank and the king can't hide.`,
        `A simple, fixed drawing method that holds even a pawn down.`,
        `<b>Wait for the pawn to advance before leaving</b> the 6th rank. Leave too early, or sit passively on the back rank, and the white king comes up; then you can lose.`,
      ]),
      {
        t: 'board', title: Z(`菲利多尔：先守第六横线，再从后面将军`, `Philidor: hold the 6th rank, then check from behind`), fen: '4k3/1R6/r7/4PK2/8/8/8/8 w - - 0 1',
        note: Z(`黑王 e8 在兵前，黑车 a6 守住第六横线：白王不能去 d6、e6、f6。`, `The black king on e8 is in front of the pawn and the a6-rook guards the 6th rank: the white king can't go to d6, e6 or f6.`),
        marks: { r: ['d6', 'e6', 'f6'] },
        moves: [
          ['Rh7', Z(`白方等一步，看黑方会不会犯错。`, `White waits to see whether Black errs.`)],
          ['Rb6', Z(`黑车只在第六横线上走来走去，<b>绝不离开</b>。`, `The black rook just shuffles along the 6th rank, <b>never leaving it</b>.`), ['eg-philidor']],
          ['e6', Z(`白方只能推兵，才能让王有路走。`, `White's only try is to push the pawn so the king has a path.`)],
          ['Rb1', Z(`<b>现在</b>车马上跑到最后面！白王想上 f6/d6，可是 e6 兵挡住了它的“屋顶”，它躲不开后面来的将军。`, `<b>Now</b> the rook runs to the far end! The white king wants f6/d6, but the e6-pawn has taken away its roof, so it can't hide from checks from behind.`)],
          ['Kf6', ''],
          ['Rf1+', ''],
          ['Ke5', Z(`白王躲不开，只好往回走。`, `The king can't escape and has to go back.`)],
          ['Re1+', ''],
          ['Kd6', ''],
          ['Rd1+', Z(`继续将军。白王无处躲，和棋（Stockfish：0.00）。`, `More checks. The king has no shelter: a draw (Stockfish: 0.00).`)],
        ],
      },
      {
        t: 'board', title: Z(`错误：车被动地待在底线`, `Wrong: the rook sits passively on the back rank`), fen: '3rk3/7R/4K3/4P3/8/8/8/8 b - - 0 1',
        note: Z(`白王已经上了第六横线，黑车在 d8 紧挨着自己的王，没有空间从侧面将军。白方威胁 Rh8 将死。`, `The white king has reached the 6th rank and the black rook on d8 is stuck next to its king, with no room to check from the side. White threatens Rh8 mate.`),
        moves: [
          ['Kf8', Z(`躲开将死。`, `Avoids the mate.`)],
          ['Rh8+', Z(`车将军……`, `A check…`)],
          ['Kg7', ''],
          ['Rxd8', Z(`……吃掉黑车。白方胜。这就是为什么车要在王上来<b>之前</b>就守住第六横线。`, `…and the black rook falls. White wins. That's why the rook must guard the 6th rank <b>before</b> the king comes up.`)],
        ],
      },
      { t: 'quiz', title: Z(`小测验：白兵推到 e6 了`, `Quiz: the pawn has reached e6`), fen: '4k3/7R/1r2P3/5K2/8/8/8/8 b - - 0 2', prompt: Z(`黑先。白方刚推了 e6，威胁 Kf6。黑车该去哪里？`, `Black to move. White has just played e6, threatening Kf6. Where does the black rook go?`), answers: ['Rb1', 'Rb2', 'Rb3', 'Rb4'], ok: Z(`对！车到后面（第一到第四横线都行），准备从后面将军。白王没有屋顶可躲，和棋。如果车留在第六横线或者王乱走（Kd8/Kf8），白方 Kf6 以后就会赢。`, `Right! The rook goes back (anywhere on ranks 1–4) to check from behind. The white king has no shelter: a draw. If the rook stays on the 6th or the king moves (Kd8/Kf8), White wins after Kf6.`), hint: Z(`兵已经推上来了，现在是离开第六横线的时候。`, `The pawn has advanced: now is the time to leave the 6th rank.`) },
      { t: 'quiz', title: Z(`小测验：最后的机会`, `Quiz: the last chance`), fen: '1r2k3/7R/4K3/4P3/8/8/8/8 b - - 0 1', prompt: Z(`黑先。白方威胁 Rh8 将死。只有一步能和棋。`, `Black to move. White threatens Rh8 mate. Only one move draws.`), answers: ['Rb6+'], ok: Z(`对！Rb6+ 将军，车回到第六横线，把白王赶下去。车离王有距离，才能从侧面将军；其他着法都输。`, `Right! Rb6+ checks and puts the rook back on the 6th rank, pushing the king down. The rook is far enough from the king to check from the side; every other move loses.`), hint: Z(`黑车能不能一边将军一边回到第六横线？`, `Can the rook give check and return to the 6th rank at the same time?`) },
      { t: 'plain', html: Z(`想象白王要爬梯子上屋顶（第六横线）。黑车守在梯子顶上，白王上不去。白方只好先把兵推上去占位，可是这样兵就把屋顶的“遮阳伞”拆掉了：白王一上去，黑车就从后面一直打它，它没地方躲。`, `Imagine the white king climbing a ladder to the roof (the 6th rank). The black rook guards the top, so the king can't get up. White pushes the pawn up first — but that tears down the only sunshade on the roof: the moment the king climbs up, the rook hits it from behind and it has nowhere to hide.`) },
      { t: 'key', html: Z(`菲利多尔两步：<br>① 王在兵前，<b>车守第三横线</b>（黑方第六横线），等着；<br>② 对方<b>推兵到第六横线后</b>，车马上去<b>底线方向从后面将军</b>。`, `The Philidor in two steps:<br>① King in front of the pawn, <b>rook on your 3rd rank</b> (Black's 6th), and wait;<br>② <b>Once the pawn reaches the 6th</b>, the rook goes back and <b>checks from behind</b>.`) },
      { t: 'tip', html: Z(`实战中防守车兵残局，最常见的错误是车太被动（一直待在底线守王）。记住：<b>车要有距离才有将军</b>，车贴着自己的王几乎没用。`, `The most common defensive mistake in rook endings is a passive rook (glued to the back rank). Remember: <b>a rook needs distance to give checks</b>; a rook next to its own king is almost useless.`) },
    ],
    fey: {
      ask: [Z(`为什么车要守在第六横线？`, `Why does the rook guard the 6th rank?`), Z(`为什么要等兵推上来才让车离开？`, `Why wait for the pawn to advance before the rook leaves?`), Z(`为什么车贴着自己的王会输？`, `Why does a rook glued to its king lose?`)],
      check: [Z(`不让白王上去，黑王就能一直站在兵前`, `The white king can't come up, so the black king stays in front`), Z(`兵推上来就拆掉了白王的屋顶，后面将军就躲不开`, `The advanced pawn removes the king's shelter, so checks from behind can't be escaped`), Z(`没有距离就不能从侧面将军，白王上来后会将死`, `Without distance it can't check from the side, and the king comes in to mate`)],
      listener: [Z(`和爸爸下菲利多尔局面：爸爸执白想赢，你执黑守和，下完讲为什么车先在第六横线、后去底线。`, `Play the Philidor against Dad: he takes White and tries to win, you defend. Afterwards explain why the rook first stays on the 6th, then goes back.`)],
    },
    cards: [
      [Z(`菲利多尔防守怎么做？`, `How does the Philidor defence work?`), Z(`王在兵前，车守第六横线不让白王上来；白兵推到第六横线后，车去后面从后方将军。`, `King in front of the pawn, rook on the 6th keeps the white king out; when the pawn reaches the 6th, the rook goes back and checks from behind.`)],
      [Z(`为什么白兵推到 e6 后，车就能从后面将军守和？`, `Why can the rook draw by checking from behind after e6?`), Z(`e6 兵占住了白王可以躲的格子，白王没有屋顶，躲不开从后面来的将军。`, `The e6-pawn takes the king's shelter square, so it has no roof and can't escape checks from behind.`)],
    ],
  };
  W['eg-philidor'] = [Z(`车守第六横线挡王`, `Rook on the 6th keeps the king out`), Z(`兵推上来再去后面将军`, `When the pawn advances, check from behind`), Z(`车贴着王太被动会输`, `A passive rook next to the king loses`)];

  /* =============================== 车要积极 =============================== */
  L['eg-rook-active'] = {
    title: Z(`车要积极：长边防守，切断对方的王`, `Active rooks: long-side defence and cutting off the king`),
    node: Z(`车要积极`, `Active rook`),
    oneLine: Z(`车兵残局里车的位置比多一个兵还重要。防守时：王去兵的短边，车去长边，离得越远越能将军。进攻时：用车把对方的王隔开两列，就常常能赢。`, `In rook endings, where the rook stands can matter more than a pawn. Defending: king to the short side of the pawn, rook to the long side, as far away as possible so it can check. Attacking: cut the enemy king off by two files and you usually win.`),
    blocks: [
      { t: 'p', html: Z(`兵把棋盘分成两边：一边列数少，叫<b>短边</b>；一边列数多，叫<b>长边</b>。例如 d 兵：a、b、c 三列是短边，e、f、g、h 四列是长边。防守的车要从侧面将军，就需要<b>和对方王至少隔开三列</b>——不然对方的王走几步就能顶到车跟前，将军就没了。所以防守方的王应该让出长边给车。`, `A pawn splits the board in two: the side with fewer files is the <b>short side</b>, the other the <b>long side</b>. For a d-pawn, files a–c are the short side and e–h the long side. A defending rook checking from the side needs <b>at least three files between it and the enemy king</b>; otherwise the king walks up to the rook and the checks run out. So the defending king should leave the long side to the rook.`) },
      ...idea(Z(`核心想法：车要有距离，王要被切断`, `Core idea: rooks need distance; kings get cut off`), [
        `防守：车站在长边，从远处侧面将军。进攻：车切断对方王，让它离兵至少两列。`,
        `车离对方王越远，对方王越难靠近它，车就能一直将军；对方王被隔开两列，回来挡兵要走很多步，你的王和兵就有时间前进。`,
        `防守方能守住看起来很危险的局面；进攻方能把“多一个兵”真正变成胜利。`,
        `车站在远处时，就不在自己的王身边帮忙；如果防守方王和车站错了边（王在长边、车在短边），常常就输了。`,
        `Defending: rook on the long side, checking from a distance. Attacking: cut the enemy king off at least two files from the pawn.`,
        `The further the rook is from the enemy king, the harder it is for the king to approach, so the checks keep coming. A king cut off by two files needs many moves to get back, giving your king and pawn time to advance.`,
        `The defender holds positions that look dangerous; the attacker turns an extra pawn into a real win.`,
        `A distant rook isn't next to its own king to help; and if the defender gets the sides wrong (king on the long side, rook on the short side), it usually loses.`,
      ]),
      {
        t: 'board', title: Z(`正确：王在短边，车在长边`, `Right: king on the short side, rook on the long side`), fen: '2k5/4R3/3K4/3P4/8/8/8/7r b - - 0 1',
        note: Z(`d 兵的短边是 a–c 列，黑王 c8 在短边；黑车在 h 列，离 d 兵隔着 e、f、g 三列。`, `For the d-pawn, files a–c are the short side; the black king on c8 is there, and the rook on the h-file has e, f and g between it and the pawn.`),
        marks: { g: ['h1'] },
        moves: [
          ['Rh6+', Z(`从远处将军。`, `Check from a distance.`)],
          ['Re6', Z(`白车只能挡住。`, `White has to block with the rook.`)],
          ['Rh2', Z(`车回到远处，继续等着将军。`, `The rook backs off to stay distant and ready to check.`)],
          ['Re8+', ''],
          ['Kb7', ''],
          ['Kd7', ''],
          ['Rh7+', Z(`白王一离开车的保护就被将军。车离得远，白王怎么走都靠不近它。和棋（Stockfish：0.00）。`, `As soon as the white king leaves, the checks come. The rook is so far away that the king can't approach it. Draw (Stockfish: 0.00).`), ['eg-rook-active']],
        ],
      },
      {
        t: 'board', title: Z(`错误：王在长边，车只能在短边`, `Wrong: king on the long side, rook on the short side`), fen: '5k2/1R6/3K4/3P4/8/8/8/r7 b - - 0 1',
        note: Z(`这次黑王在 f8（长边），黑车只能在 a 列（短边）将军，离 d 兵只隔 b、c 两列。`, `This time the black king is on f8 (the long side), so the rook must check from the a-file (the short side), only b and c between it and the pawn.`),
        marks: { r: ['a1'] },
        moves: [
          ['Ra6+', Z(`将军……`, `A check…`)],
          ['Kd7', Z(`白王往前走，黑车再将军，白王就去 c 列靠近车；车离得太近，将军很快就没了。`, `The king steps forward; further checks just let the king walk toward the rook on the c-file, and they soon run out.`)],
          ['Kf7', ''],
          ['d6', Z(`兵推上来，白方胜势（Stockfish：约 +5）。`, `The pawn advances and White is winning (Stockfish: about +5).`)],
        ],
      },
      {
        t: 'board', title: Z(`进攻：切断两列就能赢`, `Attacking: a two-file cut-off wins`), fen: '7r/8/6k1/8/3P4/2K5/8/5R2 w - - 0 1',
        note: Z(`白车在 f 列，把黑王挡在 g、h 列：离 d 兵隔着 e、f 两列。白王带着兵往前走。（如果黑王在 f6、白车在 e 列——只隔一列——Stockfish 判断是和棋。）`, `The rook on the f-file keeps the black king on the g/h-files, two files (e and f) from the d-pawn. White's king escorts the pawn. (With the king on f6 and the rook on the e-file — only one file — Stockfish says draw.)`),
        marks: { r: ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8'] },
        moves: [
          ['d5', Z(`兵先走。`, `The pawn goes first.`)],
          ['Rd8', Z(`黑车从前面挡兵。`, `The black rook blocks from in front.`)],
          ['Kd4', Z(`王护着兵前进。`, `The king escorts the pawn.`), ['e-active-king']],
          ['Rc8', ''],
          ['d6', Z(`兵冲到第六横线，黑王还在 g 列，赶不回来。白方胜势（Stockfish：约 +6.7）。`, `The pawn reaches the 6th while the black king is still stuck on the g-file. White is winning (Stockfish: about +6.7).`)],
        ],
      },
      { t: 'choice', q: Z(`你防守一个 e 兵的车兵残局，你的王应该去哪边？`, `You are defending against an e-pawn in a rook ending. Which side should your king go to?`), options: [Z(`短边（f、g、h 列），把长边留给车`, `The short side (f–h files), leaving the long side to the rook`), Z(`长边（a–d 列），让车在短边`, `The long side (a–d files), with the rook on the short side`), Z(`哪边都一样`, `It doesn't matter`)], answer: 0, explain: Z(`短边。e 兵的长边是 a–d 四列，车在 a 列离兵最远，将军时对方王靠不近；王在短边还能挡住兵。反过来，车在 h 列离兵只隔 f、g 两列，将军很快就没了。`, `The short side. For an e-pawn the long side is files a–d; a rook on the a-file is as far as possible, so the enemy king can't approach it, while your king still blocks on the short side. The other way round, a rook on the h-file has only f and g between it and the pawn, and its checks quickly run out.`) },
      { t: 'plain', html: Z(`车像一根长竹竿：站得远，才能一直“戳”到对方；站得太近，对方一步就抓住竹竿。所以防守时，把空间大的一边（长边）留给竹竿，自己（王）站在小的一边。`, `A rook is like a long pole: from far away you can keep poking; too close, and the opponent simply grabs it. So when defending, give the big side (the long side) to the pole, and stand (with your king) on the small side.`) },
      { t: 'key', html: Z(`车要积极：<br>① 防守：<b>王去短边，车去长边</b>，车和对方王至少隔三列；<br>② 进攻：<b>用车切断对方王</b>，隔开两列通常就能赢；<br>③ 车比多一个兵更重要：被动的车常常输，积极的车少一兵也能守。`, `Active rooks:<br>① Defending: <b>king to the short side, rook to the long side</b>, with at least three files between the rook and the enemy king;<br>② Attacking: <b>cut the enemy king off</b>; a two-file cut-off usually wins;<br>③ Activity can matter more than a pawn: passive rooks often lose, active rooks often hold a pawn down.`) },
      { t: 'tip', html: Z(`下车兵残局时，每一步先问自己：<b>我的车在攻击东西或切断王吗？还是只在守东西？</b>如果车只在守，想想能不能让王或兵去守，把车解放出来。`, `In every rook ending, ask: <b>is my rook attacking something or cutting off the king, or is it just guarding?</b> If it's only guarding, see whether the king or a pawn can take over the guard and free the rook.`) },
    ],
    fey: {
      ask: [Z(`什么是长边、短边？`, `What are the long side and the short side?`), Z(`为什么防守的车要离对方王远一点？`, `Why should the defending rook be far from the enemy king?`), Z(`为什么切断两列比一列好？`, `Why is a two-file cut-off better than one?`)],
      check: [Z(`兵把棋盘分两边，列数少的是短边，多的是长边`, `The pawn splits the board: fewer files = short side, more = long side`), Z(`离得远，对方王靠不近，将军不会断`, `From afar the king can't approach, so the checks never stop`), Z(`对方王要走更多步才回来，你的兵来得及前进`, `The king needs more moves to return, so your pawn has time to advance`)],
      listener: [Z(`摆出“王在短边”和“王在长边”两个局面，让爸爸自己当黑方将军，体会哪一个将军能一直将下去。`, `Set up the short-side and long-side positions and let Dad check as Black, to feel which one keeps checking.`)],
    },
    cards: [
      [Z(`防守车兵残局，王和车各去哪一边？为什么？`, `Defending a rook ending: which side for king and rook? Why?`), Z(`王去短边，车去长边。车离对方王越远，越能一直从侧面将军。`, `King to the short side, rook to the long side. The further the rook is from the enemy king, the longer it can check from the side.`)],
      [Z(`进攻时，对方王被切断几列通常能赢？`, `Attacking: how many files of cut-off usually wins?`), Z(`两列。对方王回来太慢，你的王护着兵前进；只隔一列常常是和棋。`, `Two files. The enemy king returns too slowly while your king escorts the pawn; a one-file cut-off is often only a draw.`)],
    ],
  };
  W['eg-rook-active'] = [Z(`王去短边，车去长边`, `King short side, rook long side`), Z(`车有距离才能一直将军`, `A rook needs distance to check`), Z(`切断两列通常能赢`, `A two-file cut-off usually wins`)];

  /* =============================== 车和多兵 =============================== */
  L['eg-rook-multi'] = {
    title: Z(`车和多兵残局：车在通路兵后面`, `Rook endings with several pawns: rooks behind passed pawns`),
    node: Z(`车和多兵`, `Rook + several pawns`),
    oneLine: Z(`车应该站在通路兵的后面（不管是自己的还是对方的）：兵越往前走，车控制的路越长。车站在兵前面就被“卡住”了。还有一句俗话“所有车兵残局都是和棋”：多一个兵常常不够赢，因为防守的车很会捣乱。`, `Rooks belong behind passed pawns (yours or the opponent's): the further the pawn goes, the more squares the rook controls. A rook in front of the pawn gets stuck. And there's the old saying “all rook endings are drawn”: an extra pawn is often not enough, because the defending rook is so good at making trouble.`),
    blocks: [
      { t: 'p', html: Z(`为什么车要在兵后面？车在兵<b>后面</b>，兵每往前一步，车的路就变长一格，车还能随时保护兵；车在兵<b>前面</b>，兵每往前一步，车的空间就变小，最后车被困在角落，只能守着不动。对方的车如果在你兵的前面挡着，它就被“拴住”了，你的王就可以去别的地方吃兵。`, `Why behind? A rook <b>behind</b> a pawn gets a longer road with every pawn step and keeps protecting it. A rook <b>in front</b> loses space with every step and ends up stuck in the corner, only able to guard. If the enemy rook is blockading your pawn from in front, it is tied down, and your king can go and eat pawns elsewhere.`) },
      ...idea(Z(`核心想法：车站在通路兵的后面`, `Core idea: the rook goes behind the passed pawn`), [
        `把车放在通路兵的后面，让对方的车只能在前面挡兵。`,
        `兵越走越远，后面的车控制的格子越多；对方的车在前面挡，就被拴住不能动，对方等于少了一个子。`,
        `你的王有空去另一边攻击；对方的车和王都很被动。`,
        `车站在后面也会“只顾着兵”；如果对方的王很快能来挡兵，或者你的王离得太远，这个优势可能不够赢。`,
        `Put your rook behind the passed pawn, so the enemy rook can only blockade from in front.`,
        `The further the pawn goes, the more squares the rook behind it controls; the enemy rook in front is tied down, as if Black were a piece short.`,
        `Your king is free to attack on the other side; the enemy rook and king are passive.`,
        `Even from behind, your rook is busy with the pawn; if the enemy king can blockade quickly or your king is far away, the edge may not be enough to win.`,
      ]),
      {
        t: 'board', title: Z(`车在兵后面：黑车被拴住`, `Rook behind the pawn: the black rook is tied down`), fen: 'r5k1/5ppp/8/P7/8/8/5PPP/R5K1 w - - 0 1',
        note: Z(`白车 a1 在 a 兵后面，黑车 a8 在前面挡。王翼兵一样多。`, `The white rook on a1 is behind the a-pawn; the black rook on a8 blockades. Equal pawns on the kingside.`),
        marks: { g: ['a1'], r: ['a8'] },
        moves: [
          ['a6', Z(`兵往前走，白车的路更长了。`, `The pawn advances, the white rook's road gets longer.`), ['e-passed']],
          ['Kf8', ''],
          ['a7', Z(`现在黑车被钉死在 a8，一动兵就升变。`, `Now the black rook is frozen on a8: if it moves, the pawn queens.`)],
          ['Ke7', Z(`黑王只好亲自来挡兵……`, `The black king has to come over to stop the pawn…`)],
          ['Kf1', Z(`……白王趁机走向另一边。`, `…while the white king heads for the other side.`), ['e-active-king']],
          ['Kd7', ''],
          ['Ke2', ''],
          ['Kc6', ''],
          ['Ke3', ''],
          ['Kb7', ''],
          ['Kf4', Z(`黑王在 a 兵旁边，白王在王翼。黑方只能 Rxa7 Rxa7+ Kxa7 换成兵残局，白王先吃到王翼兵。白方胜势（Stockfish：约 +5）。`, `The black king is tied to the a-pawn, the white king is on the kingside. Black's only try is Rxa7 Rxa7+ Kxa7, and in the pawn ending the white king eats the kingside first. White is winning (Stockfish: about +5).`), ['e-outside']],
        ],
      },
      {
        t: 'board', title: Z(`车在兵前面：被动，赢不了`, `Rook in front of the pawn: passive, no win`), fen: 'R7/P4pkp/6p1/8/8/8/r4PPP/6K1 w - - 0 1',
        note: Z(`这次白车在 a8，站在自己兵的<b>前面</b>；黑车在 a2 从后面看着兵，黑王在 g7 守着 h7、f7（白车走开，Rxa7 就吃兵）。同样多一个兵，Stockfish 只给白方很小的优势（约 +0.4 到 +0.8），远远不是赢棋。`, `Now the white rook is on a8, <b>in front</b> of its own pawn; the black rook on a2 watches it from behind, and the black king on g7 guards f7 and h7 (if the white rook leaves, …Rxa7). Same extra pawn, but Stockfish sees only a small edge (about +0.4 to +0.8), far from a win.`),
        marks: { r: ['a8'], g: ['a2'] },
        moves: [
          ['Kf1', Z(`白王想过来帮忙……`, `The white king tries to come and help…`)],
          ['Ra1+', Z(`……黑车从后面将军赶走它。`, `…but the black rook drives it back with checks from behind.`)],
          ['Ke2', ''],
          ['Ra2+', Z(`白王一走近 a 兵，就会被一直将军；白王走开，白车又不能离开 a8。白方很难有进展。`, `Whenever the king approaches the pawn it gets checked; and the white rook can't leave a8. White can hardly make progress.`), ['pr-defense']],
        ],
      },
      { t: 'choice', q: Z(`你有一个 a 线通路兵。你的车应该放在哪里？`, `You have a passed a-pawn. Where should your rook go?`), options: [Z(`兵的后面（比如 a1）`, `Behind the pawn (e.g. a1)`), Z(`兵的前面（比如 a8）`, `In front of the pawn (e.g. a8)`), Z(`兵的旁边，横着保护它`, `Beside it, protecting from the side`)], answer: 0, explain: Z(`兵的后面。兵越走越远，车的路越长，对方的车只能在前面挡，被拴住。车在兵前面，自己被兵挡住，变成被动的车。上面两个例子：车在后面 Stockfish 约 +5，车在前面只有约 +0.5。`, `Behind it. The further the pawn goes, the longer the rook's road, and the enemy rook is tied to blockading. In front, your rook is blocked by its own pawn and becomes passive. In the two examples above: rook behind ≈ +5 for Stockfish, rook in front only ≈ +0.5.`) },
      { t: 'h', text: Z(`“所有车兵残局都是和棋”`, `“All rook endings are drawn”`) },
      { t: 'p', html: Z(`这是一句玩笑话，但有道理：车兵残局里，<b>多一个兵常常不够赢</b>。原因有三个：① 防守的车很灵活，可以从后面、侧面一直将军或攻击兵；② 兵都在同一边时（比如 4 兵对 3 兵都在王翼），防守的王很容易挡住；③ 进攻方的车常常要去保护兵，变得被动。例如：白方 e3、f2、g3、h2 对黑方 f7、g6、h7，各有一个车，Stockfish 的评分只有约 +0.1，基本是和棋。<br>所以：<b>多兵的一方</b>要让车积极、把车放到通路兵后面、尽量换掉对方的兵；<b>少兵的一方</b>不要急着换车（兵残局常常输），要让车积极、去捣乱。`, `It's a joke, but it has a point: in rook endings, <b>an extra pawn is often not enough</b>. Three reasons: ① the defending rook is flexible and keeps checking or attacking pawns from behind or the side; ② when all pawns are on one side (e.g. 4 vs 3 on the kingside), the defending king easily blocks them; ③ the attacker's rook often has to guard pawns and becomes passive. For example, White e3, f2, g3, h2 against Black f7, g6, h7, one rook each: Stockfish gives only about +0.1, basically a draw.<br>So: <b>the side with the extra pawn</b> should keep the rook active, put it behind passed pawns, and trade pawns of the opponent's where possible; <b>the side a pawn down</b> should not rush to trade rooks (pawn endings are often lost) and should keep the rook active and annoying.`) },
      { t: 'board', title: Z(`4 兵对 3 兵在同一边：基本和棋`, `4 vs 3 on the same side: basically a draw`), fen: '2r3k1/5p1p/6p1/8/8/4P1P1/5P1P/3R2K1 w - - 0 1', note: Z(`白方多一个 e 兵，可是所有兵都在王翼，黑王就在旁边。Stockfish 评分约 +0.1。白方不能换掉车，黑方也不该急着换车——没有车的兵残局，多一个兵的一方常常能赢。`, `White has an extra e-pawn, but every pawn is on the kingside where the black king stands guard. Stockfish: about +0.1. White can't make much of it — and Black shouldn't rush to trade rooks, because in the pawn ending the extra pawn often wins.`), marks: { g: ['e3'] } },
      { t: 'plain', html: Z(`车兵残局像拔河：多一个兵就是多一个人，可是对方的车像一个特别有力气的大个子，只要它站对位置（积极、在兵后面），少一个人也拉得住。所以车站在哪里，比多不多一个兵更重要。`, `A rook ending is like tug-of-war: an extra pawn is an extra person on your side, but the enemy rook is an unusually strong player; if it stands in the right spot (active, behind the pawn), the short team still holds. So where the rook stands matters more than the extra pawn.`) },
      { t: 'key', html: Z(`车和多兵：<br>① <b>车在通路兵后面</b>（自己的兵和对方的兵都一样）；<br>② <b>车的积极性常常值一个兵</b>：宁可少一个兵，也要车积极；<br>③ 多一个兵、兵都在同一边，常常是和棋；少兵的一方不要急着换车。`, `Rooks with several pawns:<br>① <b>Rooks behind passed pawns</b> (yours and the opponent's);<br>② <b>Rook activity is often worth a pawn</b>: better a pawn down with an active rook than a pawn up with a passive one;<br>③ An extra pawn with all pawns on one side is often a draw; the side a pawn down shouldn't rush to trade rooks.`) },
      { t: 'tip', html: Z(`1600 分棋手的残局失误里很多是车太被动（只在守兵）。实战口诀：<b>车往后、车要动、车不随便换</b>。少兵时尤其要记住：换掉车进入兵残局，常常就是输。`, `Many endgame mistakes at this level come from passive rooks that only guard pawns. Practical motto: <b>rook behind, rook active, don't trade rooks lightly</b>. When a pawn down, remember: trading into a pawn ending often loses.`) },
    ],
    fey: {
      ask: [Z(`为什么车要放在通路兵后面而不是前面？`, `Why put the rook behind a passed pawn instead of in front?`), Z(`为什么说“所有车兵残局都是和棋”？`, `Why do people say “all rook endings are drawn”?`), Z(`少一个兵时，为什么不该急着换车？`, `When a pawn down, why not rush to trade rooks?`)],
      check: [Z(`兵越走车的路越长；对方车在前面挡就被拴住`, `The further the pawn goes, the longer the rook's road; the blockading rook is tied down`), Z(`防守的车很灵活，多一个兵常常不够赢`, `The defending rook is flexible, so an extra pawn often isn't enough`), Z(`兵残局里多一个兵常常能赢，车是你最好的防守者`, `In a pawn ending an extra pawn often wins; the rook is your best defender`)],
      listener: [Z(`摆出“车在后”和“车在前”两个 a 兵局面，问爸爸哪个白方更舒服，然后用“兵越走车的路越长”解释。`, `Set up the rook-behind and rook-in-front a-pawn positions, ask Dad which feels better for White, then explain with “the further the pawn goes, the longer the rook's road”.`)],
    },
    cards: [
      [Z(`通路兵和车：车应该在哪里？为什么？`, `Passed pawn and rook: where should the rook be? Why?`), Z(`在兵后面。兵越往前车的路越长；对方车在前面挡就被拴住，变成被动的子。`, `Behind it. The further the pawn goes, the longer the rook's road; the blockading enemy rook is tied down and passive.`)],
      [Z(`“所有车兵残局都是和棋”是什么意思？`, `What does “all rook endings are drawn” mean?`), Z(`多一个兵常常赢不了：防守的车很会捣乱，兵在同一边时王容易挡住。所以车的积极性比多一个兵更重要。`, `An extra pawn often isn't enough: the defending rook makes trouble, and pawns on one side are easy for the king to block. So rook activity matters more than a pawn.`)],
      [Z(`少一个兵的车兵残局，要不要换车？`, `A pawn down in a rook ending: trade rooks?`), Z(`一般不要。换成兵残局，多兵的一方常常能赢；留着车，积极地捣乱，常常能守和。`, `Usually not. In the pawn ending the extra pawn often wins; keep your rook active and annoying, and you often draw.`)],
    ],
  };
  W['eg-rook-multi'] = [Z(`车在通路兵后面`, `Rook behind the passed pawn`), Z(`车的积极性值一个兵`, `Rook activity is worth a pawn`), Z(`少兵时别急着换车`, `A pawn down: don't trade rooks`)];
})();
