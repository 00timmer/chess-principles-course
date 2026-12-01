/* 《通向大师之路 6·残局教程》王兵残局一章：八课（用标准残局理论自己写的讲解）。
 * 所有王兵对王的结论都用 kpk.js 核对过；多兵局面用 Stockfish（tools/sfeval.js）核对过。 */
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

  /* =============================== 三条法则 =============================== */
  L['eg-three-rules'] = {
    title: Z('如何让兵前进：对抗挡路的王的三条法则', 'Escorting the pawn: three rules against a blocking king'),
    node: Z('护兵三法则', 'Three escort rules'),
    oneLine: Z('对方的王挡在兵前面时，按三条法则走：① 王走在兵的前面；② 抢对王；③ 从旁边迂回。兵最后才走。', 'When the enemy king blocks your pawn, follow three rules: ① your king goes in front of the pawn; ② take the opposition; ③ go around the side (outflank). The pawn moves last.'),
    blocks: [
      { t: 'p', html: Z(`王兵对王的残局里，兵自己走不过去：对方的王只要站在兵的正前方，兵就被堵死了。所以真正干活的是<b>我们的王</b>：它要先走到前面，把对方的王“推”开，给兵开出一条路。下面三条法则，就是推开对方王的标准方法。`, `In king and pawn vs king, the pawn cannot get through on its own: if the enemy king stands right in front of it, it is stuck. So the real worker is <b>our king</b>. It must go ahead and "push" the enemy king aside, clearing a road for the pawn. The three rules below are the standard technique for doing that.`) },
      { t: 'key', html: Z(`<b>护兵三法则</b><br>① <b>王在兵前</b>：王走到兵的前面（最好隔一两格），不要先推兵。<br>② <b>抢对王</b>：和对方的王面对面、中间隔一格，并且让对方先走。<br>③ <b>迂回</b>：对方的王被迫让开一边，我们的王就从另一边往前走。<br>兵什么时候走？当王已经开好路，或者需要用兵来“换一个回合”的时候。`, `<b>The three escort rules</b><br>① <b>King in front of the pawn</b>: walk your king ahead of the pawn (ideally a square or two), don't push the pawn first.<br>② <b>Take the opposition</b>: kings face each other with one square between, and the opponent must move.<br>③ <b>Outflank</b>: when the enemy king has to step to one side, your king goes forward on the other side.<br>When does the pawn move? When the king has cleared the way, or when you need a pawn move to "pass the turn".`) },
      { t: 'plain', html: Z(`想象你带着一个小朋友（兵）穿过挤满人的走廊，对面有个大个子（对方的王）挡路。你不会让小朋友走在前面去撞大个子，而是<b>自己走在前面</b>，和大个子面对面站着（对王），等他先挪一步，你马上从他让出的那一边挤过去（迂回）。小朋友跟在你身后就安全了。`, `Imagine leading a small child (the pawn) down a crowded hallway with a big man (the enemy king) blocking the way. You don't send the child first to bump into him. <b>You walk in front</b>, stand face to face with the big man (opposition), wait for him to shift, then squeeze past on the side he left open (outflank). The child follows safely behind you.`) },
      ...idea(Z('核心想法：王开路，兵跟上', 'Core idea: the king clears the road, the pawn follows'), [
        '让我们的王站到兵前面的关键格上，再让兵安全走到底。',
        '兵只能往前走、不能后退，也不能回头保护自己；王却能往任何方向走。所以先用王去争位置，兵的每一步留到最需要的时候。对王让对方先走，对方只能让开，我们就能前进。',
        '只要王站对位置，赢法是固定的，不用算很多步。',
        '如果先推兵，兵会把自己的王挡在后面，对方的王站到兵前面就变成和棋。兵的步数很宝贵，乱推就浪费了“换回合”的机会。',
        'Get our king onto a key square in front of the pawn, then walk the pawn home safely.',
        'A pawn only moves forward, can never go back, and can’t protect itself; the king moves in every direction. So use the king to fight for squares, and save each pawn move for when you really need it. With the opposition the opponent must move, so he has to step aside and we go forward.',
        'Once the king stands correctly, the winning method is fixed; you don’t need to calculate much.',
        'Push the pawn first and it blocks your own king; the enemy king sits in front of it and it is a draw. Pawn moves are precious: wasting them throws away your chance to "pass the turn".',
      ]),
      {
        t: 'board', title: Z('白先胜：三条法则一起用', 'White to move wins: all three rules together'), fen: '8/8/3k4/8/8/3K4/3P4/8 w - - 0 1',
        note: Z('白王 d3、兵 d2；黑王 d6 挡在前面。白方一步也不急着推兵。', 'White king d3, pawn d2; the black king on d6 blocks the way. White is in no hurry to push the pawn.'),
        moves: [
          ['Ke4', Z('法则①：王往前走，站到兵的前面。（也可以走 Kc4 或 Kd4。）黑方想用王继续挡住白王。', 'Rule ①: the king steps forward, ahead of the pawn. (Kc4 or Kd4 also work.) Black wants to keep blocking the white king.'), ['e-active-king']],
          ['Ke6', Z('黑方抢对王：两王面对面（e4–e6），轮到白走。', 'Black takes the opposition: the kings face each other (e4–e6) and it is White’s move.'), ['e-opposition']],
          ['d3', Z('法则②：用一步兵棋“换回合”！兵还在后面，所以这一步不影响王的位置，却把走棋的义务交给了黑方。这就是为什么兵不要早推：它留着当“备用的一步”。', 'Rule ②: use a pawn move to "pass the turn"! The pawn is still behind, so this doesn’t affect the kings, but now Black must move. This is why you don’t push early: the pawn is a spare move in reserve.'), ['eg-reserve']],
          ['Kd6', Z('黑方只能让开一边。', 'Black has to step to one side.')],
          ['Kd4', Z('又是对王（d4–d6），又轮到黑走。注意：不是 Kf5？那样黑王走 Kd5 就挡在兵前面了。', 'Opposition again (d4–d6), Black to move again. Not Kf5?, when …Kd5 puts the black king in front of the pawn.'), ['e-opposition']],
          ['Kc6', Z('黑王让到 c 线。', 'The black king steps to the c-file.')],
          ['Ke5', Z('法则③：迂回！黑王去了左边，白王就从右边往前走。', 'Rule ③: outflank! The black king went left, so the white king goes forward on the right.')],
          ['Kd7', Z('黑王赶回来，想重新挡住。', 'The black king hurries back to block again.')],
          ['Kd5', Z('再抢对王（d5–d7）。', 'Take the opposition again (d5–d7).'), ['e-opposition']],
          ['Ke7', ''],
          ['Kc6', Z('再迂回，这次从左边走。', 'Outflank again, this time on the left.')],
          ['Kd8', ''],
          ['Kd6', Z('白王到了第 6 横线，在兵的前面：这已经是一定能赢的位置（关键格）。', 'The white king reaches the 6th rank in front of the pawn: a certain win (a key square).'), ['e-keysquares']],
          ['Kc8', ''],
          ['Ke7', Z('王控制了 d6、d7、d8，兵的路全部打开。接下来兵一步步往前走，王在旁边照顾它（可以在下面的练习里自己走完）。', 'The king controls d6, d7 and d8: the road is open. Now the pawn walks forward with the king nearby (finish it yourself in the practice below).')],
        ],
      },
      {
        t: 'board', title: Z('反面：兵走在王前面，只能和棋', 'The other way round: pawn in front of the king is only a draw'), fen: '8/8/3k4/8/8/3P4/3K4/8 w - - 0 1',
        note: Z('同样的子，只是兵在 d3、王在 d2：兵挡住了自己的王。白方怎么走都是和棋。', 'Same pieces, but the pawn is on d3 and the king on d2: the pawn blocks its own king. White can’t win however he plays.'),
        moves: [
          ['Ke3', Z('白王想从旁边绕到前面。', 'The white king tries to come around to the front.')],
          ['Kd5', Z('黑王直接站到兵的正前方。白王被兵挡住，到不了 d4。', 'The black king plants itself right in front of the pawn. The white king can’t use d4.'), ['e-opposition']],
          ['d4', Z('白方只好推兵，但兵越往前，黑王越容易守。', 'White has to push, but the further the pawn goes, the easier Black’s defence becomes.')],
          ['Kd6', Z('黑王后退一格，准备抢对王。', 'The black king steps back, ready to take the opposition.')],
          ['Ke4', ''],
          ['Ke6', Z('抢对王！白王过不去。', 'Opposition! The white king can’t get past.'), ['e-opposition']],
          ['d5+', ''],
          ['Kd6', Z('站到兵的前面。之后和“对王”那一课一样：黑方一直站在兵前面或者抢对王，最后是逼和或者吃兵。', 'In front of the pawn. From here it’s just like the opposition lesson: Black keeps standing in front or taking the opposition, ending in stalemate or winning the pawn.'), ['e-opposition']],
        ],
      },
      { t: 'tip', html: Z(`实战里最常见的错误：<b>一看到通路兵就急着推</b>。在王兵残局里，先问自己：“我的王在兵前面了吗？” 如果没有，先走王。兵的每一步都要留着，它可能就是最后用来“换回合”的那一步。`, `The most common practical mistake: <b>pushing the passed pawn as soon as you see it</b>. In a pawn ending, first ask: "Is my king in front of the pawn?" If not, move the king. Keep every pawn move in reserve; it may be the one you need to pass the turn at the end.`) },
      { t: 'quiz', title: Z('小测验：黑方刚抢了对王', 'Quiz: Black just took the opposition'), fen: '8/8/4k3/8/4K3/8/3P4/8 w - - 0 1', prompt: Z('白先。黑王 e6 和白王 e4 面对面。白方怎样才能继续赢？', 'White to move. The kings face each other on e4 and e6. How does White keep the win?'), answers: 'kpk', ok: Z('对！d3 用兵“换回合”，或者 Kd4 走到兵的前面并且对着 d6，都还是赢。', 'Right! d3 passes the turn with the pawn, and Kd4 also keeps the king in front of the pawn; both still win.'), hint: Z('兵在 d2 还有一步“闲着”可以用；或者让王去站兵的前面。千万别走 d4。', 'The pawn on d2 has a spare move; or put the king in front of the pawn. Don’t play d4.') },
      { t: 'practice', title: Z('练习：用三条法则赢下来', 'Practice: win with the three rules'), fen: '8/8/3k4/8/8/3K4/3P4/8 w - - 0 1', you: 'w', goal: 'win', note: Z('对手是完美的防守。记住：王在前、抢对王、迂回；兵留着当“换回合”的一步。', 'The opponent defends perfectly. Remember: king in front, take the opposition, outflank; keep the pawn move to pass the turn.') },
    ],
    fey: {
      ask: [Z('为什么在王兵残局里要王走在兵前面，而不是兵走在前面？', 'Why should the king walk in front of the pawn, not the pawn in front of the king?'), Z('“抢对王”为什么有用？对方被迫走棋时会发生什么？', 'Why does taking the opposition help? What happens when the opponent is forced to move?'), Z('什么叫迂回？什么时候用？', 'What is outflanking, and when do you use it?'), Z('为什么兵在后面的时候，一步兵棋能帮你“换回合”？', 'Why can a pawn move, while the pawn is still behind, "pass the turn" for you?')],
      check: [Z('兵自己过不去，要王开路', 'The pawn can’t get through alone; the king clears the road'), Z('对王 = 面对面隔一格 + 对方走', 'Opposition = facing, one square apart, opponent to move'), Z('对方让开一边，我从另一边往前', 'He steps aside, I go forward on the other side'), Z('兵的步数是“备用的回合”，不要浪费', 'Pawn moves are spare tempi; don’t waste them')],
      listener: [Z('用“走廊里带小朋友过大个子”的比喻，给爸爸讲三条法则，再在棋盘上摆出第一个例子。', 'Use the "leading a child past a big man in a hallway" picture to explain the three rules to Dad, then set up the first example on a board.')],
    },
    cards: [
      [Z('护兵三法则是什么？', 'What are the three escort rules?'), Z('① 王在兵前；② 抢对王；③ 迂回。兵最后走，或者用来换回合。', '① King in front of the pawn; ② take the opposition; ③ outflank. The pawn moves last, or to pass the turn.')],
      [Z('为什么不能先推兵？', 'Why not push the pawn first?'), Z('兵会挡住自己的王，对方的王站到兵前面就和棋；而且浪费了以后“换回合”的那一步。', 'It blocks your own king, the enemy king sits in front and it’s a draw; and you waste the move you may need later to pass the turn.')],
      [Z('对方抢到对王时，进攻方还有什么办法？', 'When the defender has the opposition, what can the attacker do?'), Z('如果兵还在后面，可以走一步兵来换回合，把走棋的义务交给对方。', 'If the pawn is still behind, a pawn move passes the turn, so the opponent must move.')],
    ],
  };
  window.MAP_WHY['eg-three-rules'] = [Z('王在兵前，兵最后走', 'King in front, pawn last'), Z('抢对王，逼对方让开', 'Take the opposition, force him aside'), Z('对方让一边，从另一边迂回', 'He steps aside, outflank the other way')];

  /* =============================== 兵越多越容易赢 =============================== */
  L['eg-more-pawns'] = {
    title: Z('兵越多越容易赢', 'More pawns, easier win'),
    node: Z('多兵好赢', 'Extra pawns win'),
    oneLine: Z('多一个兵 = 多几步“闲着”可以换回合，还能让兵互相保护。所以王加两个兵对王几乎总是赢。', 'An extra pawn = spare moves to pass the turn, plus pawns that protect each other. So king and two pawns vs king is almost always a win.'),
    blocks: [
      { t: 'p', html: Z(`王单兵对王常常要看对王、看谁走棋，一步走错就和棋。可是只要多一个兵，事情就简单多了：<b>第二个兵给你备用的步数</b>，又能<b>和第一个兵互相保护</b>。对方只有一个王，它不能同时做两件事。`, `King and one pawn vs king often depends on the opposition and on who is to move; one slip and it’s a draw. With one more pawn, life gets much easier: <b>the second pawn gives you spare moves</b>, and <b>the two pawns can protect each other</b>. The defender has only a king, and it can’t do two jobs at once.`) },
      { t: 'plain', html: Z(`就像排队买票，两个人僵住了，谁先动谁吃亏。你口袋里多一张“跳过这一轮”的卡片（多出来的兵步），你就打出这张卡，让对方先动。兵越多，你的卡片越多。`, `It’s like two people stuck in a stand-off where whoever moves first loses. If you have an extra "skip a turn" card in your pocket (a spare pawn move), you play it and make the other person move first. More pawns, more cards.`) },
      ...idea(Z('核心想法：多出来的兵 = 备用步数 + 互相保护', 'Core idea: an extra pawn = spare moves + mutual protection'), [
        '用多出来的兵制造对方的“被迫走棋”（楚茨文克），或者让兵自己保护自己。',
        '王兵残局的胜负常常取决于谁必须走棋。多一个兵，就多一两步可以随时走的棋，能把走棋的义务推给对方。两个兵如果斜着连在一起，前面那个被后面那个保护，对方的王不能吃；吃后面那个，前面那个就冲去升变。',
        '很多单兵和棋的局面，多一个兵就变成必胜；你的王可以慢慢走过来，不用急。',
        '备用的兵步要算清楚：推太早就用完了。另外有极少数例外，比如两个兵叠在同一条边线（a 线或 h 线）上，对方的王躲在角落里还是和棋。',
        'Use the extra pawn to put the opponent in zugzwang, or let the pawns protect themselves.',
        'Pawn endings are often decided by who must move. An extra pawn gives you a move or two you can play at any time, handing the duty to move to the opponent. Two pawns linked diagonally protect each other: the front one is guarded so the king can’t take it; if the king takes the back one, the front one runs to promote.',
        'Many single-pawn draws become wins with one more pawn, and your king can come over calmly.',
        'Count the spare moves: push too early and they are gone. And there are rare exceptions, such as two pawns doubled on a rook’s file (a- or h-file) with the defending king in the corner, which is still a draw.',
      ]),
      {
        t: 'board', title: Z('多一个兵 = 多一步“闲着”', 'One extra pawn = one spare move'), fen: '8/4k3/8/4K3/4P3/8/7P/8 w - - 0 1',
        note: Z('先看没有 h2 兵的情况：白王 e5、兵 e4 对黑王 e7，轮到白走是和棋（黑方占着对王），轮到黑走白方就赢。现在多了一个 h2 兵——白方用它换回合。', 'First imagine it without the h2 pawn: king e5 and pawn e4 vs king e7, with White to move, is a draw (Black has the opposition); with Black to move, White wins. Now there is an extra pawn on h2, and White uses it to pass the turn.'),
        moves: [
          ['h3', Z('“闲着”！王和 e 兵都不动，只是把走棋的义务交给黑方。现在就是“黑方先走”的那个必输局面。', 'A waiting move! The king and e-pawn stay put; Black must move. This is the "Black to move" position that loses.'), ['eg-reserve', 'e-zugzwang']],
          ['Kd7', Z('黑王只能让开一边。', 'The black king must step aside.')],
          ['Kf6', Z('迂回：从另一边往前走。', 'Outflank on the other side.')],
          ['Kd6', Z('黑王想去攻击 e4 兵。', 'Black tries to attack the e4 pawn.')],
          ['e5+', Z('兵向前，还带将军。王在 f6 保护它。', 'The pawn advances with check, guarded by the king on f6.')],
          ['Kd7', ''],
          ['Kf7', Z('王控制 e7、e8，兵的路打开了。', 'The king controls e7 and e8; the road is open.')],
          ['Kd8', ''],
          ['e6', ''],
          ['Kc7', ''],
          ['e7', Z('下一步升变，黑方挡不住。h3 兵只走了一步，却决定了胜负。', 'Promotion next and Black can’t stop it. The h3 pawn moved just once, yet it decided the game.')],
        ],
      },
      {
        t: 'board', title: Z('互相保护的兵：王一个都吃不到', 'Pawns protecting each other: the king can’t take either'), fen: '8/8/4k3/4P3/5P2/8/8/K7 b - - 0 1',
        note: Z('白王远在 a1，可是 e5、f4 两个兵自己就能顶住。e5 有 f4 保护，黑王不能吃；黑王去吃 f4，e 兵就冲出去。', 'White’s king is far away on a1, but the e5 and f4 pawns hold on their own. e5 is protected by f4, so the king can’t take it; if the king takes f4, the e-pawn runs.'),
        moves: [
          ['Kf5', Z('黑方攻击没有保护的 f4 兵。', 'Black attacks the unprotected f4 pawn.')],
          ['Kb2', Z('白方根本不用管，王慢慢走过来。注意：<b>不要推兵</b>，推了兵就不再互相保护了。', 'White ignores it and brings the king over. Note: <b>don’t push the pawns</b>; once pushed, they stop protecting each other.'), ['e-active-king']],
          ['Kxf4', Z('黑方吃兵……', 'Black takes…')],
          ['e6', Z('……e 兵马上往前冲。黑王在 f4，离 e8 太远了，追不上（“兵的方块”）。', '…and the e-pawn runs at once. The king on f4 is too far from e8 to catch it (the square of the pawn).'), ['e-square']],
          ['Ke5', ''],
          ['e7', ''],
          ['Kf6', ''],
          ['e8=Q', Z('升变成后，白方赢。所以黑王只能在旁边干看着，等白王走过来。', 'A new queen, White wins. So the black king can only watch while White’s king arrives.')],
        ],
      },
      { t: 'key', html: Z(`① 多一个兵，就多了“换回合”的步数，单兵的和棋常常变成赢棋。<br>② 两个兵斜着连在一起，前面的有保护，后面的被吃，前面的就冲；对方的王只能看着。<br>③ 这时<b>不要乱推兵</b>，把自己的王走过来再说。<br>④ 王加两个兵对王几乎总是赢；要小心的例外：叠在 a 线或 h 线上的两个兵，对方的王在角落里。`, `① An extra pawn gives extra moves to pass the turn, so single-pawn draws often become wins.<br>② Two diagonally linked pawns: the front one is protected; if the back one is taken, the front one runs. The enemy king can only watch.<br>③ Then <b>don’t push carelessly</b>; bring your king first.<br>④ King and two pawns vs king is almost always a win. Watch the exception: two doubled pawns on the a- or h-file with the defending king in the corner.`) },
      { t: 'quiz', title: Z('小测验：要不要推兵？', 'Quiz: push or not?'), fen: '8/8/8/4Pk2/5P2/8/8/K7 w - - 0 1', prompt: Z('白先。黑王在 f5 攻击 f4 兵。白方最好怎么走？', 'White to move. The black king on f5 attacks f4. What is White’s best?'), answers: ['Ka2', 'Kb2', 'Kb1'], ok: Z('对！王往前走就行。黑王吃 f4，e 兵就冲到底；黑王不吃，白王就走过来帮忙。', 'Right! Just bring the king. If Black takes f4, the e-pawn runs home; if not, White’s king arrives to help.'), hint: Z('e6 会怎样？兵离开 e5 以后，两个兵还互相保护吗？', 'What happens after e6? Once the pawn leaves e5, do the two pawns still protect each other?') },
      { t: 'tip', html: Z(`实战中多一个兵的王兵残局，先做两件事：<b>数一数双方还有几步兵可以走</b>（备用步数），再看看<b>自己的兵能不能互相保护</b>。如果两样都占优，就把王慢慢走过去，不要急着推兵。`, `In a pawn ending a pawn up, first do two things: <b>count how many pawn moves each side has left</b> (spare moves), and see <b>whether your pawns can protect each other</b>. If you’re ahead on both, walk your king over calmly and don’t rush the pawns.`) },
    ],
    fey: {
      ask: [Z('为什么多一个兵，单兵和棋的局面就能变成赢棋？', 'Why can an extra pawn turn a single-pawn draw into a win?'), Z('两个斜着连在一起的兵，为什么对方的王一个都不能吃？', 'Why can’t the enemy king take either of two diagonally linked pawns?'), Z('什么时候多两个兵也赢不了？', 'When do two extra pawns still fail to win?')],
      check: [Z('备用的兵步可以把走棋义务交给对方', 'A spare pawn move hands the duty to move to the opponent'), Z('前面的有保护；吃后面的，前面的冲出“方块”', 'The front one is guarded; take the back one and the front one escapes the square'), Z('叠在 a/h 线上的两个兵，对方王在角落', 'Doubled rook pawns with the defending king in the corner')],
      listener: [Z('用“跳过这一轮”的卡片比喻，给爸爸讲为什么多一个兵就更容易赢。', 'Use the "skip a turn" card picture to explain to Dad why an extra pawn makes winning easier.')],
    },
    cards: [
      [Z('多出来的兵在王兵残局里有什么用？', 'What does an extra pawn do in a pawn ending?'), Z('提供备用步数（换回合、制造被迫走棋），还能和别的兵互相保护。', 'It gives spare moves (passing the turn, creating zugzwang), and it can protect other pawns.')],
      [Z('e5 + f4 两个兵、白王很远，黑王为什么拿它们没办法？', 'Pawns e5 + f4 with White’s king far away: why can’t the black king do anything?'), Z('e5 有 f4 保护不能吃；吃 f4，e 兵冲出去，黑王追不上。', 'e5 is protected by f4; if the king takes f4, the e-pawn runs and can’t be caught.')],
      [Z('王加两个兵对王的例外？', 'The exception to king and two pawns vs king?'), Z('两个兵叠在 a 线或 h 线上，对方的王守在角落：和棋。', 'Two doubled rook pawns with the defending king in the corner: a draw.')],
    ],
  };
  window.MAP_WHY['eg-more-pawns'] = [Z('多一个兵 = 多一步闲着', 'Extra pawn = a spare move'), Z('斜连的兵互相保护', 'Linked pawns guard each other'), Z('别急推兵，王先过来', 'Don’t rush; bring the king')];

  /* =============================== 移动隔挡 =============================== */
  L['eg-shoulder'] = {
    title: Z('移动隔挡：用王把对方的王挡在外面', 'Shouldering: keep the enemy king out with your king'),
    node: Z('移动隔挡', 'Shouldering'),
    oneLine: Z('王的身体也是一堵墙：把自己的王插到对方的王和兵的路线之间，对方的王只能绕远路，来不及了。', 'A king’s body is a wall: put your king between the enemy king and the pawn’s path, and the enemy king must take the long way round, arriving too late.'),
    blocks: [
      { t: 'p', html: Z(`两个王不能挨在一起，所以<b>一个王周围的八个格子，对方的王都不能进</b>。这让王变成了一块很大的“挡板”。“移动隔挡”（也叫“用肩膀顶”）就是：不急着推兵，先让王走到对方王要经过的路上，把它挡在外面，或者把它关在棋盘边上。`, `Two kings can never stand next to each other, so <b>the enemy king can’t enter any of the eight squares around your king</b>. That makes the king a big "shield". Shouldering means: don’t rush the pawn; first put your king on the route the enemy king needs, keeping it out or shutting it on the edge of the board.`) },
      { t: 'plain', html: Z(`打篮球时，你不用抢球，只要<b>用身体卡住位置</b>，对方就绕不过去。王也一样：它站在中间，对方的王就必须绕一大圈，而兵在这段时间里已经跑远了。`, `In basketball you don’t always go for the ball; you <b>box out with your body</b> and the opponent can’t get round. A king does the same: standing in the middle, it forces the enemy king on a long detour while the pawn runs away.`) },
      ...idea(Z('核心想法：用王的身体挡路', 'Core idea: block the road with your king’s body'), [
        '让对方的王到不了兵前面的格子（或升变格附近）。',
        '两王不能相邻，所以王控制的八个格子对方都不能走。王走到对方王和兵之间，对方的王就要多走好几步绕路；而兵只需要直走。几步的差距就是胜负。',
        '不用复杂计算，只要“站在中间”，兵就能自己走到底；也能把对方的王关在边上很久。',
        '王去挡路的时候兵没有走，要算清楚对方是不是能从另一边赶回来。挡错方向（让出了近路）就前功尽弃。',
        'Keep the enemy king away from the squares in front of the pawn (or near the queening square).',
        'Kings can’t be adjacent, so the eight squares your king controls are off-limits. Put your king between the enemy king and the pawn and the enemy king needs several extra moves to go round, while the pawn just walks straight. Those few moves decide the game.',
        'No heavy calculation: just "stand in the middle" and the pawn walks home; you can also keep the enemy king locked on the edge for a long time.',
        'While the king blocks, the pawn doesn’t move, so check whether the enemy king can come back the other way. Block from the wrong side (leaving him a short cut) and it all fails.',
      ]),
      {
        t: 'board', title: Z('白先胜：Kc6！把黑王挡在外面', 'White to move wins: Kc6! keeps the black king out'), fen: '8/4k3/8/3K4/P7/8/8/8 w - - 0 1',
        note: Z('a 兵是边兵：黑王只要能跑到 a8、b8 一带就是和棋。所以白方要做的事很清楚：别让黑王过去。', 'The a-pawn is a rook pawn: if the black king reaches the a8/b8 area it’s a draw. So White’s job is clear: don’t let the black king get there.'),
        moves: [
          ['Kc6', Z('移动隔挡！白王插在黑王和 a8 角落之间。黑王想走 d7–c8，可是 d7 和白王挨着，不能走。这是唯一能赢的一步。', 'Shouldering! The white king stands between the black king and the a8 corner. Black wants …Kd7–c8, but d7 is next to the white king, so it’s forbidden. This is the only winning move.'), ['e-rookpawn']],
          ['Kd8', Z('黑王从 d8 想去 c8。', 'Black tries to reach c8 via d8.')],
          ['Kb7', Z('白王继续挡：b7 控制 c8、a8，黑王永远进不了角落。', 'White keeps blocking: from b7 the king controls c8 and a8, so the black king can never reach the corner.')],
          ['Kd7', ''],
          ['a5', Z('现在兵可以放心走了。', 'Now the pawn can walk freely.')],
          ['Kd6', Z('黑王想从后面追兵。', 'Black tries to chase the pawn from behind.')],
          ['a6', ''],
          ['Kc5', ''],
          ['a7', Z('黑王追不上，下一步升变。', 'The king is too late; promotion next.')],
        ],
      },
      {
        t: 'board', title: Z('错误：先推兵 1.a5？只能和棋', 'Wrong: pushing first, 1.a5?, only draws'), fen: '8/4k3/8/3K4/P7/8/8/8 w - - 0 1',
        note: Z('同一个局面，白方先推兵。', 'Same position, but White pushes the pawn first.'),
        moves: [
          ['a5', Z('看起来很快，可是白王没去挡路。', 'It looks fast, but the white king hasn’t blocked the road.')],
          ['Kd7', Z('黑王直奔角落。', 'The black king heads straight for the corner.')],
          ['a6', ''],
          ['Kc7', ''],
          ['a7', ''],
          ['Kb7', Z('黑王到了，下一步吃掉 a7 兵，和棋。差别只有一步：白王有没有先挡在路上。', 'The king arrives and will take the a7 pawn: a draw. The difference was one move: whether the white king blocked the road first.'), ['e-rookpawn']],
        ],
      },
      {
        t: 'board', title: Z('把对方的王关在边上那一侧', 'Shut the enemy king out on its side of the board'), fen: '8/8/7k/8/3P4/8/6K1/8 w - - 0 1',
        note: Z('黑王在 h6，想往左边跑到 d 兵前面。白王每一步都站在黑王和兵的路线中间，把它关在右边。', 'The black king on h6 wants to run left to get in front of the d-pawn. Every white king move stands between the black king and the pawn’s path, keeping it on the right.'),
        moves: [
          ['Kf3', Z('唯一能赢的一步！白王往斜前方走，挡在黑王去 e5、e4 的路上。如果走 d5？黑王 Kg5–f6–e7 赶回来，是和棋。', 'The only winning move! The king steps diagonally forward, blocking the black king’s route via e5 and e4. After d5? instead, …Kg5–f6–e7 gets back in time: a draw.')],
          ['Kg5', Z('黑王想从 f5、f4 过去。', 'Black wants to get through via f5 or f4.')],
          ['Ke4', Z('又挡在中间：f5 被白王控制。', 'In the middle again: f5 is covered by the white king.')],
          ['Kf6', ''],
          ['Kd5', Z('继续用身体顶住，黑王只能从第 7 横线绕。', 'Keep boxing out; the black king must detour via the 7th rank.')],
          ['Ke7', ''],
          ['Kc6', Z('迂回到前面，黑王到不了兵的前面。', 'The king gets in front by outflanking; the black king can’t reach the square in front of the pawn.'), ['eg-three-rules']],
          ['Kd8', ''],
          ['Kd6', Z('白王站在兵前面的第 6 横线：必胜的位置。', 'The white king stands on the 6th rank in front of the pawn: a winning position.'), ['e-keysquares']],
        ],
      },
      { t: 'key', html: Z(`① 王周围的八个格子是“禁区”，对方的王进不来。<br>② 推兵之前先问：<b>对方的王要走哪条路？我的王能不能先站到那条路上？</b><br>③ 能把对方的王挡在一边或关在边上，兵就可以慢慢走。`, `① The eight squares around your king are a "no-go zone" for the enemy king.<br>② Before pushing, ask: <b>which road does the enemy king need, and can my king stand on it first?</b><br>③ Once the enemy king is kept to one side or shut on the edge, the pawn can walk at leisure.`) },
      { t: 'quiz', title: Z('小测验：先挡路还是先推兵？', 'Quiz: block first or push first?'), fen: '8/4k3/8/3K4/P7/8/8/8 w - - 0 1', prompt: Z('白先。怎样才能赢？', 'White to move. How do you win?'), answers: 'kpk', ok: Z('对！Kc6 把黑王挡在外面，黑王再也到不了 a8 角落。', 'Right! Kc6 keeps the black king out; it can never reach the a8 corner.'), hint: Z('黑王想走 d7、c8 去角落。哪一格能让 d7 变成禁区？', 'The black king wants d7 and c8 to reach the corner. Which square makes d7 off-limits?') },
      { t: 'practice', title: Z('练习：把黑王关在右边', 'Practice: keep the black king on the right'), fen: '8/8/7k/8/3P4/8/6K1/8 w - - 0 1', you: 'w', goal: 'win', note: Z('对手是完美的防守。每一步都让你的王站在黑王和 d 兵之间。', 'The opponent defends perfectly. Every move, keep your king between the black king and the d-pawn.') },
    ],
    fey: {
      ask: [Z('为什么一个王可以“挡住”另一个王？', 'Why can one king "block" another king?'), Z('在 a 兵的例子里，为什么 Kc6 能赢而 a5 只能和？', 'In the a-pawn example, why does Kc6 win but a5 only draw?'), Z('挡路的时候兵不动，这样不是浪费时间吗？为什么不是？', 'While the king blocks, the pawn stands still. Isn’t that a waste of time? Why not?')],
      check: [Z('两王不能相邻，王周围八格是禁区', 'Kings can’t be adjacent; the eight squares around a king are off-limits'), Z('Kc6 让 d7 变成禁区，黑王进不了角落', 'Kc6 makes d7 forbidden, so the black king can’t reach the corner'), Z('对方的王绕路要好几步，兵直走只要几步', 'The detour costs the enemy king several moves; the pawn only needs a few')],
      listener: [Z('用篮球“卡位”的比喻给爸爸讲移动隔挡，然后摆出 a 兵的例子，让爸爸试着走 a5，看看为什么不行。', 'Explain shouldering to Dad with the basketball "box out" picture, then set up the a-pawn example and let Dad try a5 to see why it fails.')],
    },
    cards: [
      [Z('什么是移动隔挡？', 'What is shouldering?'), Z('把自己的王插到对方王和兵（或升变格）之间，用王的身体把对方挡在外面。', 'Putting your king between the enemy king and the pawn (or queening square), using its body to keep the enemy out.')],
      [Z('为什么王能当“挡板”？', 'Why does a king work as a shield?'), Z('两王不能相邻，所以王周围的八个格子对方的王都不能进。', 'Kings can’t be adjacent, so the enemy king can’t enter the eight squares around yours.')],
      [Z('边兵（a/h 兵）残局里为什么特别要挡路？', 'Why is blocking especially important with a rook pawn?'), Z('对方的王只要进了角落就是和棋，所以要先把它挡在角落外面。', 'If the enemy king reaches the corner it’s a draw, so you must keep it out of the corner first.')],
    ],
  };
  window.MAP_WHY['eg-shoulder'] = [Z('王身边八格是禁区', 'Eight squares round a king are off-limits'), Z('先挡路，后推兵', 'Block first, push later'), Z('把对方的王关在一边', 'Lock the enemy king on one side')];

  /* =============================== 三角形等着 =============================== */
  L['eg-triangle'] = {
    title: Z('三角形等着（三角迂回）', 'Triangulation: losing a move with a triangle'),
    node: Z('三角形等着', 'Triangulation'),
    oneLine: Z('想让对方先走，可是兵已经不能动：就让王走一个小三角形，三步回到原位，对方却只能来回走两格，回合就换过来了。', 'You want the opponent to move but have no pawn moves left: walk your king around a small triangle and return in three moves, while the enemy king can only shuttle between two squares, so the turn switches.'),
    blocks: [
      { t: 'p', html: Z(`有时候局面完全对了，只差一件事：<b>轮到我走，而不是轮到对方走</b>。如果有备用的兵步，走一步兵就行；没有兵可以走怎么办？答案是用王“绕一圈”：王走 <b>三步</b> 回到原来的格子，而对方的王因为地方太小，只能走 <b>两步</b> 来回，于是回到同一个局面时，变成了对方走棋。`, `Sometimes everything is right except one thing: <b>it’s my move instead of the opponent’s</b>. With a spare pawn move you just play it; but what if no pawn can move? Walk the king around: it takes <b>three moves</b> to return to its square, while the enemy king, with too little room, can only shuttle back and forth in <b>two</b>. So when the same position comes back, it is the opponent’s turn.`) },
      { t: 'plain', html: Z(`两个人在操场上“对峙”。你绕着一个小三角走一圈回到原地（三步），对方只能在两个点之间来回踱步（两步一个来回）。走完一圈以后，大家都站回原位，但<b>脚步的节奏差了一拍</b>，轮到对方先迈步了。`, `Two people face off in a playground. You walk round a little triangle back to your spot (three steps), while the other person can only pace between two spots (two steps there and back). After your lap everyone is back in place, but <b>the rhythm is off by one beat</b>: now it’s the other person who must step first.`) },
      ...idea(Z('核心想法：用三步换两步，把走棋义务推给对方', 'Core idea: three moves against two, handing over the move'), [
        '回到同一个局面，但轮到对方走棋（让对方陷入被迫走棋）。',
        '三角形的三个顶点两两相邻，所以王可以走三步回到原地，而且每一步都还守着重要的格子。对方的王如果被边线、兵或我们的王挤住，没有自己的三角形可走，只能两格来回，节奏就比我们慢一拍。',
        '不用任何兵步就能“换回合”；局面里所有的好东西都保留着。',
        '对方必须真的没有空间。如果对方也能走三角形，或者有备用的兵步，三角形就没用。走三角形时每一步都不能放松对关键格的控制。',
        'Reach the same position, but with the opponent to move (putting him in zugzwang).',
        'The three corners of a triangle all touch each other, so the king can return in three moves while still guarding the important squares. If the enemy king is cramped by the edge, pawns or our king, it has no triangle of its own and can only shuttle between two squares: it falls one beat behind.',
        'You pass the turn without any pawn move, and every advantage in the position is kept.',
        'The defender must really lack space: if he can also triangulate, or has a spare pawn move, it doesn’t work. And every step of your triangle must keep control of the key squares.',
      ]),
      {
        t: 'board', title: Z('经典例子：白先，用三角形换回合', 'The classic example: White to move triangulates'), fen: '8/1p1k4/1P6/2PK4/8/8/8/8 w - - 0 1',
        note: Z('白王 d5，兵 b6、c5；黑王 d7，兵 b7。如果<b>轮到黑走</b>，黑王必须离开 c7、d7 的防线，白王就冲进 c6/d6 赢。可现在是白走。急着走 1.c6+？ Kc8 以后，白方就找不到清楚的赢法了（引擎也只给白方一点点优势）。', 'White: Kd5, pawns b6 and c5; Black: Kd7, pawn b7. If it were <b>Black to move</b>, the king would have to leave its c7/d7 guard and White’s king would break into c6/d6. But it’s White’s move. Rushing 1.c6+? Kc8 leaves White with no clear win (the engine gives only a small edge).'),
        marks: { g: ['d5', 'e5', 'd4'] },
        moves: [
          ['Ke5', Z('三角形第一步（d5–e5–d4 三个格子两两相邻）。白王仍然盯着 d6。黑方想保持“同步”。', 'Triangle, step one (d5, e5, d4 all touch each other). The king still eyes d6. Black wants to stay in step.'), ['e-zugzwang']],
          ['Kc6', Z('黑方最顽强的走法：Kc6 守住 c5 方向。（走 Kc8、Kd8、Ke7 都会让白王更快冲进来。）', 'Black’s most stubborn reply, eyeing c5. (…Kc8, …Kd8 or …Ke7 let the white king in even faster.)')],
          ['Kd4', Z('三角形第二步，同时保护 c5 兵。', 'Triangle, step two, also guarding the c5 pawn.')],
          ['Kd7', Z('黑王退回 d7，守住 c7、d6。（…Kb5 去吃 c5 也不行，白方会赢得更快。）', 'Black returns to d7, guarding c7 and d6. (…Kb5 hunting c5 loses even faster.)')],
          ['Kd5', Z('三角形完成！和开始的局面一模一样，但现在<b>轮到黑走</b>。白王走了三步，黑王只走了两步来回。', 'Triangle complete! Exactly the starting position, but now it’s <b>Black to move</b>. The white king took three moves, the black king two.'), ['e-zugzwang']],
          ['Kc8', Z('黑王被迫让开。', 'The black king is forced to give way.')],
          ['Ke6', Z('迂回，准备走进 d6、d7。', 'Outflanking, heading for d6 and d7.'), ['eg-three-rules']],
          ['Kd8', ''],
          ['Kd6', ''],
          ['Kc8', ''],
          ['Ke7', Z('白王一步步往里挤。', 'The white king squeezes in step by step.')],
          ['Kb8', ''],
          ['Kd7', ''],
          ['Ka8', ''],
          ['c6', Z('最后的突破：bxc6 以后 Kc7，b 兵就能升变；不吃的话 c7、c8 升变。', 'The final break: after …bxc6, Kc7 and the b-pawn promotes; otherwise c7 and c8 queen.'), ['eg-breakthrough']],
          ['bxc6', ''],
          ['Kc7', Z('黑王被关在角落，b6 兵马上 b7+、b8。白方赢。', 'The black king is boxed in the corner; b7+ and b8 follow. White wins.')],
        ],
      },
      {
        t: 'board', title: Z('为什么要“轮到黑走”：黑先就直接输', 'Why "Black to move" matters: with Black to move he simply loses'), fen: '8/1p1k4/1P6/2PK4/8/8/8/8 b - - 0 1',
        note: Z('同一个局面，换成黑先。黑王不管走哪里，都要让出 c6、d6 中的一个。这就是三角形想换来的局面。', 'Same position, Black to move. Wherever the black king goes, it gives up c6 or d6. This is the position the triangle is trying to reach.'),
        moves: [
          ['Kc8', Z('如果走 Ke7，白方 c6! bxc6 Kxc6，b 兵就冲过去了。', 'After …Ke7, c6! bxc6 Kxc6 and the b-pawn gets through.')],
          ['Kd6', Z('白王直接踩进 d6。注意现在还不能急着走 c6（那样白方就赢不了了），先让王继续往里挤。', 'The white king steps straight into d6. Don’t rush c6 yet (that throws the win away); keep squeezing with the king.')],
          ['Kd8', ''],
          ['Ke6', Z('换个方向迂回，准备走到 e7、d7。', 'Outflanking from the other side, heading for e7 and d7.')],
          ['Kc8', ''],
          ['Ke7', ''],
          ['Kb8', ''],
          ['Kd7', Z('白王占住 d7、控制 c7、c8，黑王被挤到角落。', 'The king takes d7, covering c7 and c8; the black king is pushed into the corner.')],
          ['Ka8', ''],
          ['c6', Z('现在才突破：bxc6 以后 Kc7，b 兵升变；不吃就 cxb7+ 或 c7。', 'Only now the break: after …bxc6, Kc7 and the b-pawn promotes; otherwise cxb7+ or c7.'), ['eg-breakthrough']],
          ['bxc6', ''],
          ['Kc7', Z('b7+ 以后 b8 升变，白方赢。', 'b7+ and b8 follow; White wins.')],
        ],
      },
      { t: 'key', html: Z(`三角迂回的使用条件：<br>① 你想要的局面已经找到了，只是<b>轮到你走</b>；<br>② 没有备用的兵步；<br>③ 对方的王<b>没有地方</b>走自己的三角形（被边线、兵或你的王挤住）。<br>做法：在三个两两相邻、都守住关键格的格子之间走一圈。`, `When to triangulate:<br>① you have reached the right position, except <b>it’s your move</b>;<br>② you have no spare pawn moves;<br>③ the enemy king has <b>no room</b> for its own triangle (cramped by the edge, pawns or your king).<br>How: walk round three mutually adjacent squares that all keep the key squares covered.`) },
      { t: 'quiz', title: Z('小测验：三角形的第二步', 'Quiz: the triangle’s second step'), fen: '8/1p6/1Pk5/2P1K3/8/8/8/8 w - - 0 1', prompt: Z('白先。白王走了 Ke5，黑王走了 Kc6，正在攻击 c5 兵。白方怎么继续三角形？', 'White to move. After Ke5 Kc6 the black king attacks c5. How does White continue the triangle?'), answers: ['Kd4'], ok: Z('对！Kd4 保护 c5，下一步 Kd5 就回到原位，轮到黑走。', 'Right! Kd4 guards c5, and Kd5 next returns to the start with Black to move.'), hint: Z('三角形是 d5–e5–?–d5。哪一格既挨着 e5 又挨着 d5，还能保护 c5？', 'The triangle is d5–e5–?–d5. Which square touches both e5 and d5 and also guards c5?') },
      { t: 'tip', html: Z(`实战提醒：当你觉得“局面明明很好，就是差一步”时，先找有没有备用兵步；没有的话，看看能不能用王走三角形。还要检查对方是不是也能走三角形，能的话就要换别的办法（比如对应格，见“远距离对王”）。`, `Practical tip: when you feel "the position is great, I’m just one tempo short", first look for a spare pawn move; if there is none, look for a king triangle. Check that the opponent can’t triangulate too; if he can, you need another method (such as corresponding squares; see "Distant opposition").`) },
    ],
    fey: {
      ask: [Z('什么时候需要“三角形等着”？', 'When do you need triangulation?'), Z('为什么我们的王走三步、对方的王走两步，回合就换过来了？', 'Why does three king moves against two switch the turn?'), Z('如果对方的王也有地方走三角形，会怎么样？', 'What if the enemy king also has room for a triangle?')],
      check: [Z('局面对了，只是轮到自己走；又没有兵可以走', 'The position is right but it’s your move, and you have no pawn moves'), Z('三角形三个格子两两相邻，三步回原位', 'The triangle’s squares all touch, so three moves bring you back'), Z('对方也能走三角形就没用', 'If the opponent can triangulate too, it doesn’t work')],
      listener: [Z('在家里地板上和爸爸玩：你走三角形，爸爸只能在两个点之间来回，数一数谁先“被迫迈步”。', 'Play it on the floor with Dad: you walk a triangle, he can only pace between two spots. Count who is forced to step first.')],
    },
    cards: [
      [Z('三角迂回的目的？', 'The purpose of triangulation?'), Z('回到同一个局面，但变成对方走棋，让对方陷入被迫走棋。', 'Reach the same position with the opponent to move, putting him in zugzwang.')],
      [Z('三角迂回为什么能成功？', 'Why does triangulation work?'), Z('我们的王三步回到原位，对方的王没有空间，只能两格来回，节奏慢一拍。', 'Our king returns in three moves; the cramped enemy king can only shuttle between two squares and falls a beat behind.')],
      [Z('经典例子（白 Kd5、b6、c5；黑 Kd7、b7）白方怎么走？', 'In the classic example (W Kd5, b6, c5; B Kd7, b7), how does White play?'), Z('Ke5、Kd4、Kd5 走三角形，回到原位轮到黑走；不要 c6+。', 'Ke5, Kd4, Kd5: a triangle back to the start with Black to move. Not c6+.')],
    ],
  };
  window.MAP_WHY['eg-triangle'] = [Z('局面对了，只差轮到对方走', 'Right position, wrong side to move'), Z('王走三步，对方只能两步', 'Three king moves vs two'), Z('对方没空间才有用', 'Works only if he is cramped')];

  /* =============================== 储存等着 =============================== */
  L['eg-reserve'] = {
    title: Z('储存等着：备用的兵步决定胜负', 'Reserve tempi: spare pawn moves decide zugzwang'),
    node: Z('储存等着', 'Reserve tempi'),
    oneLine: Z('两个王都“谁先动谁输”时，谁还有多余的兵步可以走，谁就赢。备用的兵步要省着用、要数清楚。', 'When both kings are in "whoever moves loses", the side with more spare pawn moves wins. Save your spare pawn moves and count them carefully.'),
    blocks: [
      { t: 'p', html: Z(`王兵残局里经常出现一种局面：<b>谁先走谁吃亏</b>（互相楚茨文克）。这时候王不能动，能救命的只有<b>别处的兵步</b>。我们把这些还能走、又不会坏事的兵步叫做“储存的等着”或“闲着”。双方把闲着一步一步用掉，最后谁先用完，谁就必须动王，谁就输。`, `Pawn endings often reach a position where <b>whoever moves loses</b> (mutual zugzwang). The kings can’t move, so the only lifeline is <b>pawn moves elsewhere</b>. Pawn moves that are available and harmless are called "reserve tempi" or "waiting moves". Both sides use them up one by one; whoever runs out first must move the king, and loses.`) },
      { t: 'plain', html: Z(`像两个人比赛“谁先眨眼”。每人手里有几颗“免眨眼”的糖，吃一颗就能多撑一轮。谁的糖先吃完，谁就得眨眼。所以比的不是谁厉害，而是<b>谁手里的糖多</b>，还有<b>别把糖浪费掉</b>。`, `Like a staring contest where each player holds a few "don’t blink" sweets; eating one buys an extra round. Whoever runs out first has to blink. It’s not about who’s stronger, but <b>who has more sweets</b>, and <b>not wasting them</b>.`) },
      ...idea(Z('核心想法：数清楚双方的闲着', 'Core idea: count both sides’ spare moves'), [
        '在“谁先走谁输”的局面里，让对方先用完可以走的兵步。',
        '王不能动的时候，每一步兵棋都是“过一回合”。如果双方的兵挡在一起（比如 h4 对 h5），就谁也走不了了。所以要算：我还有几步、对方还有几步，以及我的一步会不会让对方的兵也被挡住或者多出一步。',
        '只要数对了，最后被迫走王的一定是对方，自己就能吃兵或者冲进去。',
        '兵走过了就不能退回去。推错一格（比如一下走两格），就可能把自己的闲着用掉、或者送给对方一步闲着。',
        'In a "whoever moves loses" position, make the opponent run out of pawn moves first.',
        'When the kings can’t move, every pawn move passes a turn. Once pawns block each other (say h4 against h5), nobody can move them any more. So count: how many I have, how many he has, and whether my move blocks his pawn or gives him an extra one.',
        'Count correctly and the opponent is the one forced to move his king, so you win a pawn or break through.',
        'Pawns never go back. Push the wrong distance (e.g. two squares at once) and you can burn your own spare move or hand the opponent one.',
      ]),
      { t: 'p', html: Z(`先看下面的核心局面：白王 b5、黑王 d4，兵 c4 对 c5。白王攻击 c5，黑王攻击 c4，各自的兵都有王保护。<b>谁先走，谁的王就得离开，谁的兵就被吃掉</b>。黑先，白方赢；白先，黑方赢。`, `First look at the core position: White king b5, Black king d4, pawns c4 and c5. The white king attacks c5, the black king attacks c4, and each pawn is guarded by its king. <b>Whoever moves must step away and lose his pawn</b>. Black to move: White wins; White to move: Black wins.`) },
      {
        t: 'board', title: Z('“谁先走谁输”：黑先，白胜', '"Whoever moves loses": Black to move, White wins'), fen: '8/8/8/1Kp5/2Pk4/8/8/8 b - - 0 1',
        note: Z('黑方没有兵可以走，只能动王。', 'Black has no pawn move, so the king must move.'),
        marks: { r: ['c4', 'c5'] },
        moves: [
          ['Kd3', Z('黑王一离开，c5 兵就没人保护了。', 'As soon as the black king steps away, c5 is undefended.'), ['e-zugzwang']],
          ['Kxc5', Z('白方吃兵，下面是王兵对王，白王在兵前面，必胜。', 'White takes; now it’s king and pawn vs king with White’s king in front of the pawn: a sure win.'), ['eg-three-rules']],
          ['Kc3', ''],
          ['Kb5', Z('王护着兵往前走。', 'The king escorts the pawn forward.')],
        ],
      },
      {
        t: 'board', title: Z('白先：h3！比 h4 多留一步', 'White to move: h3! keeps one more move than h4'), fen: '8/8/7p/1Kp5/2Pk4/8/7P/8 w - - 0 1',
        note: Z('同样的核心，加上 h 线兵：白 h2，黑 h6。白方要走一步兵，把“轮到走”交给黑方，而且要让黑方的闲着先用完。', 'Same core, plus h-pawns: White h2, Black h6. White must make a pawn move to hand over the turn, and make sure Black runs out of spare moves first.'),
        moves: [
          ['h3', Z('只走一格！现在黑方只剩 …h5 一步闲着，白方还剩 h4 一步。', 'Just one square! Now Black has one spare move left (…h5), and White still has one (h4).'), ['e-zugzwang']],
          ['h5', Z('黑方用掉最后一步闲着。', 'Black uses his last spare move.')],
          ['h4', Z('白方也用掉最后一步，h 兵互相挡住。现在轮到黑走，而黑方已经没有兵可以动。', 'White uses his last one too; the h-pawns are now blocked. It’s Black’s move and he has no pawn move left.')],
          ['Kd3', Z('被迫走王，c5 兵掉了。', 'Forced to move the king; c5 falls.')],
          ['Kxc5', Z('白方赢。', 'White wins.')],
        ],
      },
      {
        t: 'board', title: Z('错误：h4？一下走两格，闲着用光了', 'Wrong: h4?, two squares at once wastes the spare move'), fen: '8/8/7p/1Kp5/2Pk4/8/7P/8 w - - 0 1',
        note: Z('白方一步走到 h4，看起来一样，其实少了一步。', 'White goes straight to h4. It looks the same but is one move short.'),
        moves: [
          ['h4', Z('白方用掉了全部的闲着……', 'White uses up all his spare moves at once…')],
          ['h5', Z('……黑方也用一步，h 兵挡住了。可是现在<b>轮到白走</b>！', '…Black uses one and the h-pawns lock. But now it’s <b>White to move</b>!'), ['e-zugzwang']],
          ['Ka5', Z('白王被迫离开，c4 兵没有保护。', 'The white king must step away, abandoning c4.')],
          ['Kxc4', Z('黑方吃兵，反而是黑方赢。同一个局面，只差一格兵步。', 'Black takes and Black is now winning. Same position, one pawn square’s difference.')],
        ],
      },
      { t: 'key', html: Z(`① 互相楚茨文克时，王不能动，<b>闲着（备用的兵步）决定胜负</b>。<br>② 先数：我有几步，对方有几步。兵挡在一起以后就没有闲着了。<br>③ <b>一次只走一格</b>能多留闲着；兵的第一步可以走两格，这既是一个选择，也是一个陷阱。<br>④ 没到最后关头，不要随便动“可能有用的”兵。`, `① In mutual zugzwang the kings can’t move, so <b>reserve tempi (spare pawn moves) decide</b>.<br>② Count: how many I have, how many he has. Blocked pawns give no more spare moves.<br>③ <b>Moving one square at a time</b> keeps more spare moves; a pawn’s optional double step is both a choice and a trap.<br>④ Until the critical moment, don’t move pawns that might be useful later.`) },
      { t: 'quiz', title: Z('小测验：黑方怎么用闲着？', 'Quiz: how does Black use his spare move?'), fen: '8/7p/8/1Kp5/2Pk4/7P/8/8 b - - 0 1', prompt: Z('黑先。核心局面还是“谁先走谁输”。白方 h 兵在 h3，黑方在 h7。黑方该走哪一步？', 'Black to move. The core is still "whoever moves loses". White’s h-pawn is on h3, Black’s on h7. What should Black play?'), answers: ['h6'], ok: Z('对！…h6 只走一格。白方 h4 以后，黑方还有 …h5，h 兵挡住，轮到白走，白方输。', 'Right! …h6, just one square. After h4, Black still has …h5; the pawns lock and White must move, so White loses.'), hint: Z('数一数：如果黑方走 …h5，白方 h4 以后轮到谁走？如果走 …h6 呢？', 'Count: after …h5 and h4, whose move is it? And after …h6?') },
      { t: 'tip', html: Z(`实战提醒：王兵残局里，<b>别为了“看起来积极”就推远处的兵</b>，尤其不要随手走两格。在换成王兵残局之前，先数一数双方各有几步闲着；这常常比子力还重要。`, `Practical tip: in pawn endings, <b>don’t push distant pawns just to look active</b>, and especially don’t casually use the double step. Before trading into a pawn ending, count each side’s spare moves; it often matters more than material.`) },
    ],
    fey: {
      ask: [Z('什么是“储存等着”（闲着）？为什么它在王兵残局里这么重要？', 'What is a reserve tempo (spare move), and why is it so important in pawn endings?'), Z('为什么 h3 能赢而 h4 会输？', 'Why does h3 win while h4 loses?'), Z('两个 h 兵挡在一起以后，还有闲着吗？', 'Once two h-pawns block each other, are there any spare moves left?')],
      check: [Z('谁先走谁输时，兵步就是“过一回合”', 'When whoever moves loses, a pawn move passes a turn'), Z('h3 留下 h4 这一步；h4 一下用光', 'h3 keeps h4 in reserve; h4 uses everything at once'), Z('兵挡住以后就不能再走了', 'Blocked pawns can’t move any more')],
      listener: [Z('用“谁先眨眼”和“免眨眼的糖”给爸爸讲闲着，再在棋盘上摆出 h3 和 h4 的对比。', 'Explain spare moves to Dad with the staring contest and the "don’t blink" sweets, then show him h3 versus h4 on a board.')],
    },
    cards: [
      [Z('互相楚茨文克时，什么决定胜负？', 'In mutual zugzwang, what decides the game?'), Z('谁的闲着（不坏事的兵步）多，谁就让对方先被迫走王。', 'Whoever has more spare (harmless) pawn moves forces the other to move his king first.')],
      [Z('为什么兵一次走一格常常比走两格好？', 'Why is moving a pawn one square often better than two?'), Z('走一格还留着下一步当闲着；走两格一次就用光了。', 'One square keeps the next step as a spare move; two squares uses it all at once.')],
      [Z('核心局面（白 Kb5 兵 c4，黑 Kd4 兵 c5）谁先走谁怎样？', 'In the core position (W Kb5, c4; B Kd4, c5), what happens to the side to move?'), Z('谁先走，谁的王就得离开，自己的兵被吃，谁就输。', 'Whoever moves must step away, loses his pawn and loses the game.')],
    ],
  };
  window.MAP_WHY['eg-reserve'] = [Z('谁先走谁输时，看闲着', 'In mutual zugzwang, count spare moves'), Z('一次走一格，多留一步', 'One square at a time saves a move'), Z('兵挡住就没有闲着了', 'Blocked pawns give no spare moves')];

  /* =============================== 远距离对王 =============================== */
  L['eg-distant-opp'] = {
    title: Z('远距离对王', 'Distant opposition'),
    node: Z('远距离对王', 'Distant opposition'),
    oneLine: Z('两个王在同一条线上、中间隔着单数个格子（3 个或 5 个），轮到对方走，你就占有远距离对王；走近以后它会变成普通的对王。', 'Kings on the same line with an odd number of squares between them (3 or 5), with the opponent to move: you have the distant opposition, and as the kings approach it turns into the ordinary opposition.'),
    blocks: [
      { t: 'p', html: Z(`普通的对王是两个王中间隔<b>一个</b>格子。可是在很多残局里，王还离得很远，就已经要开始“抢对王”了。规律很简单：<b>中间隔着单数个格子（1、3、5），轮到对方走，你就占有对王</b>。隔 3 个、5 个的叫“远距离对王”。只要你每一步都跟着保持单数，走近以后自然就是普通的对王。`, `The ordinary opposition has <b>one</b> square between the kings. But often the fight for it starts while the kings are still far apart. The rule is simple: <b>with an odd number of squares between the kings (1, 3, 5) and the opponent to move, you have the opposition</b>. With 3 or 5 squares between them it’s called the distant opposition. Keep the count odd move after move, and when the kings meet it becomes the ordinary opposition.`) },
      { t: 'plain', html: Z(`两个人在一条长走廊的两头往中间走，每人每次走一步。如果你一开始就让距离“对得上拍子”，那不管对方怎么走，最后在中间面对面时，<b>总是对方先要让路</b>。远距离对王就是早早把拍子对好。`, `Two people walk toward each other from the ends of a long hallway, one step at a time. If you set the distance "on the beat" from the start, then however he walks, when you meet in the middle <b>he is always the one who must step aside</b>. Distant opposition is getting the beat right early.`) },
      ...idea(Z('核心想法：从远处就把“拍子”对好', 'Core idea: get the rhythm right from far away'), [
        '王还很远的时候，就占住（远距离）对王，走近以后变成普通对王，再迂回进去。',
        '两个王每次各走一步，中间格子数的单双就决定了走近以后谁占对王。隔单数个格子、轮到对方走：对方往前，你也往前，距离还是单数；对方往旁边，你就跟到同一条线上。最后隔 1 格时，仍然轮到对方走。',
        '不用算很长的变化，只要数格子；早一步对好，后面就一直主动。',
        '对王只有在王的位置真的重要时才有用；还要看兵的关键格。复杂的局面里要用“对应格”（每个对方王的位置都有一个你该站的格子），远距离对王是其中最简单的一种。',
        'While the kings are still far apart, take the (distant) opposition; as they approach it becomes the ordinary opposition, then outflank.',
        'Each king moves one square per turn, so whether the number of squares between them is odd or even decides who gets the opposition up close. Odd number, opponent to move: if he comes forward you come forward and it stays odd; if he steps sideways you step onto the same line. When they are one square apart, it’s still his move.',
        'No long calculation, just counting squares; get it right early and you keep the initiative.',
        'The opposition only matters when king position really decides things; check the pawn’s key squares too. In complicated positions you need corresponding squares (for each square of the enemy king, there is one where yours belongs); the distant opposition is the simplest case of that.',
      ]),
      {
        t: 'board', title: Z('白先胜：Ke3！占远距离对王', 'White to move wins: Ke3! takes the distant opposition'), fen: '8/4k3/8/8/8/8/2P2K2/8 w - - 0 1',
        note: Z('白王 f2、兵 c2；黑王 e7。c2 兵的关键格是 b4、c4、d4。白王要先到那里，黑王要抢先挡住。', 'White king f2, pawn c2; black king e7. The key squares of the c2 pawn are b4, c4 and d4. White’s king must get there; Black’s king wants to block first.'),
        marks: { g: ['e4', 'e5', 'e6'] },
        moves: [
          ['Ke3', Z('唯一能赢的一步！e3 和 e7 在同一条线上，中间隔 e4、e5、e6 三个格子（单数），轮到黑走：白方占有远距离对王。（走 Ke2？中间是 4 个格子，黑王 …Ke6 就抢到对王，和棋。）', 'The only winning move! e3 and e7 are on the same file with three squares between them (e4, e5, e6: odd), Black to move: White has the distant opposition. (After Ke2?, with four squares between, …Ke6 grabs the opposition and draws.)'), ['e-opposition']],
          ['Ke6', Z('黑王往前，想挡住白王。', 'Black comes forward to block.')],
          ['Ke4', Z('白王也往前：远距离对王变成了普通对王（e4–e6），还是轮到黑走。', 'White comes forward too: the distant opposition becomes the ordinary one (e4–e6), still Black to move.'), ['e-opposition']],
          ['Kd6', Z('黑王必须让开。', 'Black must give way.')],
          ['Kd4', Z('白王站上关键格 d4，又和黑王面对面。', 'The white king steps onto the key square d4, again facing the black king.'), ['e-keysquares']],
          ['Kc6', ''],
          ['Kc4', Z('关键格 + 对王，王在兵的前面两格，必胜。接下来按“护兵三法则”赢。', 'Key square plus opposition, king two squares ahead of the pawn: a certain win. Finish with the three escort rules.'), ['eg-three-rules']],
        ],
      },
      {
        t: 'board', title: Z('错误：Ke2？让黑方抢到远距离对王', 'Wrong: Ke2? lets Black take the distant opposition'), fen: '8/4k3/8/8/8/8/2P2K2/8 w - - 0 1',
        note: Z('白王 e2 和黑王 e7 中间隔 4 个格子（双数）。', 'Between e2 and e7 there are four squares (even).'),
        moves: [
          ['Ke2', Z('隔 4 格，拍子不对。', 'Four squares between: the rhythm is wrong.')],
          ['Ke6', Z('黑方抢到远距离对王：e2–e6 中间隔 3 格，轮到白走。', 'Black takes the distant opposition: e2–e6 with three squares between, White to move.'), ['e-opposition']],
          ['Kd3', ''],
          ['Kd5', Z('现在是黑方占普通对王，白王进不了关键格，和棋。', 'Now Black has the ordinary opposition; the white king can’t reach a key square. Draw.')],
        ],
      },
      { t: 'key', html: Z(`① 两王在同一条直线或横线上，中间隔<b>单数</b>个格子（1、3、5），轮到对方走 = 你占有对王。<br>② 隔 3 个、5 个叫远距离对王；对方往前你也往前，对方往旁边你就跟到同一条线上，保持单数。<br>③ 走近以后它就变成普通对王，再用迂回冲进关键格。<br>④ 更复杂的局面用“对应格”：对方王每站一个格子，你都有一个固定的“对应”格子。`, `① Kings on the same file or rank with an <b>odd</b> number of squares between (1, 3, 5), opponent to move = you have the opposition.<br>② With 3 or 5 between it’s the distant opposition: if he advances you advance, if he steps sideways you step onto his line, keeping it odd.<br>③ Up close it becomes the ordinary opposition; then outflank onto the key squares.<br>④ In more complex positions use corresponding squares: for each square of the enemy king there is a fixed square where yours belongs.`) },
      { t: 'quiz', title: Z('小测验：找到远距离对王', 'Quiz: find the distant opposition'), fen: '5k2/8/8/8/8/2P3K1/8/8 w - - 0 1', prompt: Z('白先。白王 g3、兵 c3；黑王 f8。白方怎样才能赢？', 'White to move. White king g3, pawn c3; black king f8. How does White win?'), answers: 'kpk', ok: Z('对！Kf4：f4 和 f8 之间隔 3 个格子，轮到黑走，白方占远距离对王。', 'Right! Kf4: three squares between f4 and f8, Black to move, so White has the distant opposition.'), hint: Z('让白王和黑王在同一条直线上，中间隔单数个格子。', 'Put the kings on the same file with an odd number of squares between them.') },
      { t: 'practice', title: Z('练习：用远距离对王赢下来', 'Practice: win with the distant opposition'), fen: '8/4k3/8/8/8/8/2P2K2/8 w - - 0 1', you: 'w', goal: 'win', note: Z('对手是完美的防守。第一步就要数格子。', 'The opponent defends perfectly. Count the squares from the very first move.') },
    ],
    fey: {
      ask: [Z('什么是远距离对王？和普通对王有什么关系？', 'What is the distant opposition, and how is it related to the ordinary opposition?'), Z('为什么要“单数”个格子？', 'Why must the number of squares be odd?'), Z('在例子里，为什么 Ke3 能赢而 Ke2 只能和？', 'In the example, why does Ke3 win while Ke2 only draws?')],
      check: [Z('同一条线、隔单数格、对方走', 'Same line, odd number of squares between, opponent to move'), Z('两王每次各走一步，单双不变，走近就成普通对王', 'Each king moves one square per turn, so the parity holds and becomes the ordinary opposition up close'), Z('Ke3 隔 3 格，Ke2 隔 4 格', 'Ke3 leaves three squares between, Ke2 four')],
      listener: [Z('和爸爸在走廊两头玩“走近”的游戏，证明隔单数步的时候，最后总是对方先要让路。', 'Play the hallway game with Dad from opposite ends and show that, starting an odd number of squares apart, he is always the one who has to give way at the end.')],
    },
    cards: [
      [Z('怎么判断谁占有对王（包括远距离）？', 'How do you tell who has the opposition (including distant)?'), Z('两王同一条线，中间隔单数个格子，不轮到走棋的一方占有对王。', 'Kings on the same line with an odd number of squares between: the side NOT to move has it.')],
      [Z('占了远距离对王以后怎么保持？', 'How do you keep the distant opposition?'), Z('对方往前你也往前；对方往旁边你就跟到同一条线上，保持隔单数格。', 'If he advances, advance; if he steps sideways, step onto his line, keeping an odd number between.')],
      [Z('什么是对应格？', 'What are corresponding squares?'), Z('对方王的每一个位置，都有一个你的王必须站的格子；对王是其中最简单的一种。', 'For each position of the enemy king there is a square where your king must stand; the opposition is the simplest case.')],
    ],
  };
  window.MAP_WHY['eg-distant-opp'] = [Z('隔单数格、对方走 = 占对王', 'Odd squares between, him to move'), Z('走近后变成普通对王', 'Turns into ordinary opposition'), Z('早一步对好拍子', 'Set the rhythm early')];

  /* =============================== 兵和兵的互相保护 =============================== */
  L['eg-protected'] = {
    title: Z('兵和兵之间的互相保护', 'Pawns protecting each other'),
    node: Z('兵互相保护', 'Pawns guard each other'),
    oneLine: Z('有兵保护的通路兵，对方的王吃不到，只能一直看着它；分开的两个兵如果站对位置，王吃掉一个，另一个就冲去升变。', 'A protected passed pawn can’t be taken, so the enemy king must keep watching it; two separated pawns placed correctly defend each other: take one and the other runs to promote.'),
    blocks: [
      { t: 'p', html: Z(`王兵残局里，兵最怕的是被对方的王吃掉。可是兵可以<b>互相保护</b>：<br>• <b>受保护的通路兵</b>：前面没有对方的兵挡路，后面还有自己的兵斜着保护它。对方的王不能吃它（吃了就等于走进被攻击的格子），只能守在它前面。<br>• <b>分开的兵</b>：两个兵隔开几条线，对方的王去吃一个，另一个就离王太远，冲去升变。这叫“兵用对方王的距离保护自己”。`, `In pawn endings, the pawn’s worst enemy is the opposing king. But pawns can <b>protect each other</b>:<br>• <b>A protected passed pawn</b>: no enemy pawn in its way, and a friendly pawn guards it diagonally from behind. The enemy king can’t take it (that would be stepping onto an attacked square), so it has to stay in front of it.<br>• <b>Separated pawns</b>: two pawns several files apart. If the king takes one, the other is too far away and runs to promote. The pawns protect each other through distance.`) },
      { t: 'plain', html: Z(`像两个小朋友在操场两头，看门的大人（对方的王）只有一个。他去抓左边那个，右边那个就跑出校门了；他守着右边，左边的又跑了。所以大人只能站在中间干着急。受保护的通路兵就更简单：它身后站着一个保镖，大人根本碰不了它。`, `Like two kids at opposite ends of a playground with only one grown-up (the enemy king) on duty. Chase the one on the left and the one on the right runs out of the gate; guard the right and the left one escapes. So the grown-up just stands in the middle, stuck. A protected passed pawn is even simpler: it has a bodyguard behind it and nobody can touch it.`) },
      ...idea(Z('核心想法：让兵自己顶住对方的王', 'Core idea: let the pawns hold off the enemy king by themselves'), [
        '让兵在没有王帮忙的情况下也不会被吃掉，把对方的王拖住，自己的王去别处干活。',
        '王不能走进被兵攻击的格子，所以被保护的兵吃不到。对方的王只能挡在它前面，等于被“拴住”。分开的兵是靠距离：王吃掉一个后，另一个已经在王的“方块”外面了，追不上。',
        '我方的王有空去吃对方的兵、或者支持另一个兵；对方的王被拖着，什么也干不了。',
        '保护关系很容易被破坏：前面的兵或后面的兵乱走一步，保护就没了。还要检查对方的王是不是站在两个兵中间正好都够得着的位置（那时就要先让自己的王过来）。',
        'Make pawns that can’t be won even without king support, tying down the enemy king while your king works elsewhere.',
        'A king can’t step onto a square a pawn attacks, so a protected pawn can’t be taken; the enemy king must sit in front of it, tied down. Separated pawns rely on distance: once the king takes one, the other is outside the king’s square and can’t be caught.',
        'Your king is free to eat enemy pawns or support another pawn, while the enemy king is stuck doing nothing.',
        'The protection is fragile: one careless move by the front or back pawn breaks it. Also check whether the enemy king stands where it can reach both pawns; then bring your own king first.',
      ]),
      {
        t: 'board', title: Z('受保护的通路兵拖住对方的王', 'A protected passed pawn ties down the enemy king'), fen: '8/8/2k5/2P4p/1P2K2P/8/8/8 w - - 0 1',
        note: Z('白方 c5 兵有 b4 兵保护，是受保护的通路兵。黑王 c6 不能吃 c5，也不敢离开太远。白王可以放心去吃 h5。', 'White’s c5 pawn is protected by b4: a protected passed pawn. The black king can’t take c5 and can’t go far away. White’s king calmly goes for h5.'),
        moves: [
          ['Kf5', Z('白王去王翼吃兵，完全不用管后翼。', 'The white king heads for the kingside pawn and ignores the queenside.'), ['e-active-king']],
          ['Kd5', Z('黑王想去吃没有保护的 b4 兵。', 'Black goes after the unprotected b4 pawn.')],
          ['Kg5', ''],
          ['Kc4', ''],
          ['Kxh5', Z('白方吃掉 h5。', 'White wins the h5 pawn.')],
          ['Kxb4', Z('黑方吃掉 b4……', 'Black takes b4…')],
          ['c6', Z('……但 c 兵马上冲出去：黑王在 b4，c8 太远，追不上（兵的方块）。白方还有 h 兵，赢定了。', '…but the c-pawn runs at once: from b4 the king can’t catch it before c8 (the square of the pawn). White also keeps the h-pawn and wins easily.'), ['e-square']],
        ],
      },
      {
        t: 'board', title: Z('分开的两个兵：王吃一个，另一个升变', 'Two separated pawns: take one and the other queens'), fen: '8/3k4/2P2P2/8/8/8/8/K7 b - - 0 1',
        note: Z('白王远在 a1。c6、f6 两个兵中间隔着两条线（d、e），都在第 6 横线。黑王在中间，看起来两个都能吃。', 'White’s king is far away on a1. The c6 and f6 pawns have two files between them (d and e), both on the 6th rank. The black king is in the middle and seems able to take either.'),
        marks: { r: ['c6', 'f6'] },
        moves: [
          ['Kxc6', Z('黑王吃 c6……', 'The king takes c6…')],
          ['f7', Z('……f 兵马上往前。黑王在 c6，离 f8 太远（要走 d7–e7 两步，兵只要一步）。', '…and the f-pawn advances. From c6 the king is too far from f8 (it needs d7–e7, the pawn needs one move).'), ['e-square']],
          ['Kd7', ''],
          ['f8=Q', Z('升变。反过来先吃 f6，c 兵也一样冲过去。所以黑王只能在中间等，白王慢慢走过来。', 'Promotion. Taking f6 first fails the same way to the c-pawn. So the black king can only wait in the middle while White’s king walks over.')],
        ],
      },
      { t: 'key', html: Z(`① <b>受保护的通路兵</b>：对方的王吃不到，只能挡着它，相当于“一个兵拖住一个王”。<br>② <b>分开的兵</b>：王吃掉一个，另一个已经跑出王的方块。例子：c6 + f6 对王，王一个都不能吃。<br>③ 有了这样的兵，<b>别乱推它们</b>，把自己的王调到别处去赢。<br>④ 推兵前检查：推完以后它们还互相保护吗？`, `① <b>A protected passed pawn</b>: the enemy king can’t take it and must blockade it, so one pawn ties down a whole king.<br>② <b>Separated pawns</b>: take one and the other escapes the king’s square. Example: c6 + f6 against a lone king, which can take neither.<br>③ With such pawns, <b>don’t push them carelessly</b>; use your king to win elsewhere.<br>④ Before any push, check: will they still protect each other afterwards?`) },
      { t: 'quiz', title: Z('小测验：哪一步会破坏保护？', 'Quiz: which move breaks the protection?'), fen: '8/4k3/8/2P2P2/8/8/8/K7 w - - 0 1', prompt: Z('白先。白王很远，c5、f5 两个兵靠互相保护顶住黑王。走一步能保持赢的棋。', 'White to move. White’s king is far away; the c5 and f5 pawns hold the black king by protecting each other. Play a move that keeps the win.'), answers: ['c6', 'Ka2', 'Kb2', 'Kb1'], ok: Z('对！王走过来，或者推离黑王远的 c 兵都可以。只有 f6+? 不行：黑王直接吃掉它，剩下的 c 兵也会被追上。', 'Right! Bring the king, or push the c-pawn far from the black king. Only f6+? fails: the king just takes it, and then catches the c-pawn too.'), hint: Z('哪个兵离黑王最近？把它推到黑王旁边会怎样？', 'Which pawn is closest to the black king? What happens if you push it right next to the king?') },
      { t: 'tip', html: Z(`实战提醒：换子进入王兵残局之前，看一看谁会有<b>受保护的通路兵</b>。有它的一方常常是赢的：对方的王被拴住，你的王就能去另一边吃兵。如果对方有，你就要想办法提前把它的“保镖”兵换掉。`, `Practical tip: before trading into a pawn ending, see who will have a <b>protected passed pawn</b>. The side that has one is often winning: the enemy king is tied down and your king goes to eat pawns on the other wing. If the opponent will have one, try to trade off its "bodyguard" pawn early.`) },
    ],
    fey: {
      ask: [Z('为什么对方的王不能吃受保护的通路兵？', 'Why can’t the enemy king take a protected passed pawn?'), Z('c6 和 f6 两个兵，为什么黑王一个都不敢吃？', 'With pawns on c6 and f6, why doesn’t the black king dare take either?'), Z('有受保护的通路兵时，你的王应该去干什么？', 'When you have a protected passed pawn, what should your king do?')],
      check: [Z('王不能走进被兵攻击的格子', 'A king can’t step onto a square a pawn attacks'), Z('吃一个，另一个已经在王的方块外面', 'Take one and the other is already outside the king’s square'), Z('对方王被拴住，我的王去另一边吃兵', 'The enemy king is tied; my king eats pawns on the other wing')],
      listener: [Z('用“一个大人看两个小朋友”的比喻，给爸爸讲为什么分开的两个兵能自己保护自己。', 'Use the "one grown-up watching two kids" picture to explain to Dad why two separated pawns can protect themselves.')],
    },
    cards: [
      [Z('受保护的通路兵为什么强？', 'Why is a protected passed pawn strong?'), Z('对方的王吃不到它，只能挡在前面，一个兵就拖住了一个王。', 'The enemy king can’t take it and must blockade it, so one pawn ties down a whole king.')],
      [Z('分开的兵靠什么互相保护？', 'How do separated pawns protect each other?'), Z('靠距离：王吃掉一个，另一个已经跑出王的方块，追不上。', 'Distance: once the king takes one, the other is outside the king’s square and can’t be caught.')],
      [Z('有互相保护的兵时最常见的错误？', 'The most common mistake with mutually protecting pawns?'), Z('乱推兵，把保护关系破坏了（比如把兵推到对方王旁边送给它吃）。', 'Pushing carelessly and breaking the protection (e.g. pushing a pawn right next to the enemy king).')],
    ],
  };
  window.MAP_WHY['eg-protected'] = [Z('受保护的兵，王吃不到', 'A protected pawn can’t be taken'), Z('分开的兵：吃一个跑一个', 'Separated pawns: take one, the other runs'), Z('对方王被拴住，我的王去干活', 'Enemy king tied, mine goes to work')];

  /* =============================== 兵的突破 =============================== */
  L['eg-breakthrough'] = {
    title: Z('创造通路兵：兵的突破', 'Creating a passed pawn: the pawn breakthrough'),
    node: Z('兵的突破', 'Pawn breakthrough'),
    oneLine: Z('对方的兵挡在前面时，可以连着弃兵，把对方的兵引开，硬生生撞出一个通路兵。前提是对方的王离得远。', 'When enemy pawns block yours, you can sacrifice pawns one after another to drag the blockers away and force a passed pawn through. The condition: the enemy king is far away.'),
    blocks: [
      { t: 'p', html: Z(`三个兵对三个兵、面对面挡住，看起来谁也过不去。可是如果对方的王离得远，进攻方可以<b>先弃一个兵</b>，逼对方的兵去吃；再弃第二个，把另一个挡路的兵也引开；最后剩下的那个兵前面就空了，直接冲去升变。这就是“突破”。`, `Three pawns against three, face to face, look completely blocked. But if the enemy king is far away, the attacker can <b>sacrifice one pawn</b> to make an enemy pawn capture, then sacrifice a second to drag another blocker away; the last pawn then has an empty road and runs to promote. That is the breakthrough.`) },
      { t: 'plain', html: Z(`像橄榄球：前面三个对方的人挡着。你派第一个队友冲上去，引走一个防守的人；第二个队友再引走一个；第三个人就从空出来的缝里冲到底线。前两个人“牺牲”了，可是球进了。`, `Like rugby: three defenders stand in front. Your first teammate charges in and draws one defender away; the second draws another; the third runs through the gap to the line. Two teammates were "sacrificed", but you scored.`) },
      ...idea(Z('核心想法：弃兵把挡路的兵引开', 'Core idea: sacrifice pawns to drag the blockers away'), [
        '在对方的兵阵里撞出一个通路兵，让它比对方的王先跑到底线。',
        '兵只能斜着吃子。我们的兵冲到对方兵的斜前方，对方要么吃（那个兵就离开了原来挡路的线），要么不吃（我们的兵就吃过去）。连着弃两次，总有一个兵前面空了。关键是对方的王要在新通路兵的“方块”外面。',
        '不用王帮忙，就能凭空造出一个后，常常是决定性的。',
        '弃了两个兵，如果算错（对方的王够得着、或者轮到对方先走），就会白白丢兵，反而输。对方先走时还可以先走一步把结构锁住。',
        'Force a passed pawn through the enemy pawn chain and get it to the last rank before the enemy king arrives.',
        'Pawns capture diagonally. When our pawn steps diagonally in front of an enemy pawn, the enemy either captures (and that pawn leaves the file it was blocking) or doesn’t (and our pawn captures). After two such sacrifices one of our pawns has an empty road. The key: the enemy king must be outside the new passed pawn’s square.',
        'You make a new queen out of nothing, without the king’s help; it is often decisive.',
        'You give up two pawns; miscalculate (the king is close enough, or it’s the opponent’s move) and you lose them for nothing. With the move, the defender can often lock the structure first.',
      ]),
      {
        t: 'board', title: Z('经典突破：a5、b5、c5 对 a7、b7、c7，b6！', 'The classic: a5, b5, c5 vs a7, b7, c7, and b6!'), fen: '6k1/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1',
        note: Z('两个王都在 g 线，离后翼很远。白先。', 'Both kings are on the g-file, far from the queenside. White to move.'),
        marks: { g: ['b6'] },
        arrows: ['b5b6'],
        moves: [
          ['b6', Z('第一次弃兵！b6 兵同时攻击 a7 和 c7。黑方不吃的话，白方 bxa7 或 bxc7 就有一个兵直接冲去升变。', 'The first sacrifice! b6 attacks both a7 and c7. If Black doesn’t capture, bxa7 or bxc7 gives White a pawn that runs straight home.'), ['eg-breakthrough']],
          ['cxb6', Z('黑方用 c 兵吃。（如果 …axb6，白方就走 c6！bxc6 a6，a 兵冲过去。）', 'Black takes with the c-pawn. (After …axb6, c6! bxc6 a6 and the a-pawn runs.)')],
          ['a6', Z('第二次弃兵！a6 攻击 b7。黑方吃了，c 线就空了；不吃，白方 axb7 再升变。（…bxc5 则 axb7。）', 'The second sacrifice! a6 attacks b7. If Black takes, the c-file opens; if not, axb7 queens. (…bxc5 is met by axb7.)')],
          ['bxa6', Z('黑方吃掉。现在 c5 兵前面空了。', 'Black takes. Now nothing stands in front of the c5 pawn.')],
          ['c6', Z('通路兵出来了！c7、c8 只要两步，黑王在 g8 根本赶不到。', 'A passed pawn is born! It needs two more moves to c8, and the king on g8 can’t possibly get there.'), ['e-square']],
          ['a5', Z('黑方也有通路兵，可是慢了好几步。', 'Black has passed pawns too, but they are several moves slower.')],
          ['c7', ''],
          ['a4', ''],
          ['c8=Q+', Z('白方先升变，而且带将军，赢定了。', 'White queens first, with check, and wins.')],
        ],
      },
      {
        t: 'board', title: Z('对方的王太近：突破失败', 'When the enemy king is too close: the breakthrough fails'), fen: '1k6/ppp5/8/PPP5/8/8/8/6K1 w - - 0 1',
        note: Z('同样的兵，但黑王在 b8，就在兵的旁边。突破之前一定要先看对方的王在哪里。', 'Same pawns, but the black king is on b8, right next to them. Before any breakthrough, look where the enemy king is.'),
        moves: [
          ['b6', Z('还是同样的弃兵……', 'The same sacrifice…')],
          ['cxb6', ''],
          ['a6', ''],
          ['bxa6', ''],
          ['c6', Z('……通路兵出来了，可是黑王就在旁边。', '…the passed pawn appears, but the black king is right there.')],
          ['Kc7', Z('黑王直接挡住并且吃掉它。白方白白丢了三个兵，黑方大优（引擎认为黑方赢）。', 'The king blocks and will take it. White has thrown away pawns; Black is winning (the engine agrees).')],
        ],
      },
      { t: 'key', html: Z(`突破的检查清单：<br>① 对方的王在不在新通路兵的“方块”外面？<br>② 轮到谁走？（对方先走，常常可以先走一步把结构锁住，比如 …b6。）<br>③ 先弃中间的兵（b6!），让对方左右两边都难受。<br>④ 我的兵升变以后，对方的兵会不会也很快升变？数一数步数。`, `Breakthrough checklist:<br>① Is the enemy king outside the new passed pawn’s square?<br>② Whose move is it? (With the move, the defender can often lock things first, e.g. …b6.)<br>③ Sacrifice the middle pawn first (b6!) so both neighbours are hit.<br>④ After I queen, will the enemy pawns queen quickly too? Count the moves.`) },
      { t: 'quiz', title: Z('小测验：王翼的突破', 'Quiz: the kingside breakthrough'), fen: '1k6/5ppp/8/5PPP/8/8/8/1K6 w - - 0 1', prompt: Z('白先。这次兵在王翼，两个王都在后翼。白方怎样赢？', 'White to move. This time the pawns are on the kingside and both kings are on the queenside. How does White win?'), answers: ['g6'], ok: Z('对！g6！和 b6 是同一个想法：…hxg6 f6!，…fxg6 h6!，总有一个兵冲过去。王走过去或者 f6、h6 都不行。', 'Right! g6! is the same idea as b6: …hxg6 f6!, …fxg6 h6!, and one pawn always gets through. King moves, f6 or h6 don’t work.'), hint: Z('先弃中间的那个兵。', 'Sacrifice the middle pawn first.') },
      { t: 'tip', html: Z(`实战提醒：残局里双方的王都去了一边时，看看另一边的兵能不能突破。你的兵越靠前（第 5 横线），突破越有力；对方的兵如果已经被推到你兵的旁边，也要小心对方的突破。`, `Practical tip: when both kings have gone to one wing, check whether the pawns on the other wing can break through. The further advanced your pawns (5th rank), the stronger the break; if the enemy pawns are already close to yours, watch out for his breakthrough too.`) },
    ],
    fey: {
      ask: [Z('为什么 b6 弃兵以后，黑方怎么吃都挡不住？', 'After the b6 sacrifice, why can’t Black stop it however he captures?'), Z('突破之前最重要的检查是什么？', 'What is the most important check before a breakthrough?'), Z('为什么要先弃中间的兵？', 'Why sacrifice the middle pawn first?')],
      check: [Z('兵斜着吃，吃了就离开原来的线，前面空出来', 'Pawns capture diagonally; the capturer leaves its file and the road opens'), Z('对方的王要在新通路兵的方块外面', 'The enemy king must be outside the new passer’s square'), Z('中间的兵同时攻击左右两个兵', 'The middle pawn attacks both neighbours')],
      listener: [Z('在棋盘上摆好 a5、b5、c5 对 a7、b7、c7，让爸爸当黑方随便吃，演示每一种吃法白方都能升变。', 'Set up a5, b5, c5 vs a7, b7, c7, let Dad play Black and capture any way he likes, and show that White queens every time.')],
    },
    cards: [
      [Z('a5、b5、c5 对 a7、b7、c7（王都很远）白先怎么赢？', 'a5, b5, c5 vs a7, b7, c7 (kings far away), White to move: how to win?'), Z('1.b6！ …cxb6 2.a6! …bxa6 3.c6；…axb6 则 2.c6! …bxc6 3.a6。', '1.b6! …cxb6 2.a6! …bxa6 3.c6; or …axb6 2.c6! …bxc6 3.a6.')],
      [Z('突破什么时候不成立？', 'When does the breakthrough fail?'), Z('对方的王离得近（在通路兵的方块里），或者轮到对方先走、能先锁住结构。', 'When the enemy king is close (inside the passer’s square), or the opponent is to move and can lock the structure first.')],
      [Z('为什么突破常常先弃中间的兵？', 'Why does the breakthrough usually start with the middle pawn?'), Z('它同时攻击左右两个兵，对方无论用哪个吃，都会让出一条线。', 'It hits both neighbours, so whichever one captures, a file opens.')],
    ],
  };
  window.MAP_WHY['eg-breakthrough'] = [Z('连弃两兵，引开挡路的兵', 'Two sacrifices drag the blockers away'), Z('对方的王必须离得远', 'The enemy king must be far away'), Z('先弃中间的兵：b6！', 'Middle pawn first: b6!')];
})();
