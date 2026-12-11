/* 书签：想对方的棋——不用猜全部。把散在几课里的方法（每步三问①②、预防、在对方时间里想）按顺序串成一张卡，每一步都链接到详细讲解。例子用 Stockfish 检查过。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const A = (id, zh, en) => Z(`<a href="#${id}">${zh} →</a>`, `<a href="#${id}">${en} →</a>`);
  const link = (id, zh, en) => ({ t: 'p', html: Z(`📖 详细讲解：${A(id, zh, en).zh}`, `📖 Full lesson: ${A(id, zh, en).en}`) });

  window.LESSONS['p-opp'] = {
    title: Z('书签：想对方的棋（不用猜全部）', 'Bookmark: thinking about his moves (without guessing them all)'),
    node: Z('想对方的棋', 'His moves'),
    oneLine: Z('对方能走的棋常常有 30 多个，全部想一遍既想不完，也浪费时间。大师也不这样想。只按顺序筛四次：<b>① 他刚走的子想干什么 → ② 他有没有凶棋 → ③ 他的计划是什么 → ④ 在他的时间里猜两步</b>。前两步加起来不到 20 秒。',
      'He often has 30+ legal moves. Thinking about all of them is impossible and wastes your clock; masters don’t do it either. Filter four times, in order: <b>① what does the piece he just moved want → ② does he have any forcing moves → ③ what is his plan → ④ on his time, guess two moves</b>. Steps ① and ② together take under 20 seconds.'),
    blocks: [
      { t: 'key', html: Z(
        '<b>📌 书签：想对方的棋</b>（打印出来放在棋盘边）<br>'
        + '① <b>一看</b>（5 秒）：他刚走的那个子，现在打到谁？让开了哪条线？原来保护的子还有保护吗？<br>'
        + '② <b>二找</b>（10 秒）：我想走的这步走完，他有没有<b>将军、吃子、捉双</b>？没有，就不用再怕。<br>'
        + '③ <b>三想</b>（只在局面安静时）：如果他能连走两步，他会走什么？那就是他的计划，提前堵上。<br>'
        + '④ <b>四猜</b>（他的时间，不花你的钟）：猜他最可能的 2 步，想好怎么回答。<br>'
        + '<span class="muted">其他几十步安静的棋：不用想。它们伤不到你，下一步再应付也来得及。</span>',
        '<b>📌 Bookmark: thinking about his moves</b> (print it and keep it by the board)<br>'
        + '① <b>Look</b> (5 seconds): the piece he just moved — what does it hit now? What line did it open? Is what it used to guard still guarded?<br>'
        + '② <b>Search</b> (10 seconds): after the move I want to play, does he have a <b>check, a capture or a fork</b>? If not, stop worrying.<br>'
        + '③ <b>Think</b> (only in quiet positions): if he could move twice in a row, what would he play? That’s his plan; block it early.<br>'
        + '④ <b>Guess</b> (on his time, free for you): his 2 likeliest moves, and your answers.<br>'
        + '<span class="muted">The dozens of other quiet moves: ignore them. They can’t hurt you, and you can deal with them next move.</span>') },
      { t: 'p', html: Z('为什么只看这几种？因为<b>只有强迫的棋（将军、吃子、威胁）能马上伤到你</b>。安静的棋（出子、调子、推兵）最快也要两步才变成威胁，到那时第 ① 步会看到它。所以不用把对方每一步都想一遍：先筛掉安静的棋，剩下的通常只有 2–3 步。',
        'Why only these? Because <b>only forcing moves (checks, captures, threats) can hurt you right away</b>. A quiet move (developing, regrouping, a pawn push) needs at least two moves to become a threat, and step ① will catch it then. So you don’t think through every move he has: filter out the quiet ones first, and usually only 2–3 are left.') },
      { t: 'plain', html: Z('像过马路：你不用记住街上每一辆车，只看<b>正朝你开过来的那几辆</b>。停着的车、开走的车，都不用管。',
        'Like crossing the road: you don’t track every car in the street, only <b>the few heading toward you</b>. Parked cars and cars driving away don’t matter.') },

      { t: 'h', text: Z('① 一看：他刚走的子想干什么？（5 秒）', '① Look: what does the piece he just moved want? (5 seconds)') },
      { t: 'p', html: Z('只看他<b>刚走的那一个子</b>，问三个问题：<br>• 它现在<b>打到</b>了我的哪个子？<br>• 它走开以后，<b>让开了哪条线</b>（后面的车、象、后能打过来吗）？<br>• 它原来<b>保护</b>的东西，现在还有保护吗？<br>这三问能抓住大多数威胁。',
        'Look only at <b>the one piece he just moved</b> and ask:<br>• What does it <b>hit</b> now?<br>• By moving, <b>what line did it open</b> (can a rook, bishop or queen behind it now reach me)?<br>• What was it <b>guarding</b>, and is that still guarded?<br>These three catch most threats.') },
      { t: 'quiz', title: Z('练习：他刚走的子想干什么？', 'Practice: what does the piece he just moved want?'), fen: 'r1bqk2r/pppp1ppp/2n2n2/8/1b1NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 3 6',
        prompt: Z('白先。黑象刚走到 b4。只看这一个子：它打到谁？想干什么？找一步好的应对。', 'White to move. Black’s bishop just went to b4. Look only at that piece: what does it hit, and what does it want? Find a good reply.'),
        answers: ['Nxc6', 'f3', 'Qd3', 'Bg5'],
        ok: Z('对！象钉住了 c3 马，c3 马就保护不了 e4 兵了，黑方想走 …Nxe4。Nxc6（Stockfish 最好）、f3、Qd3 都处理了这个威胁。像 Be2 这样“没看对方”的棋，会白丢 e4 兵（Stockfish 约 −1）。',
          'Right! The bishop pins the c3 knight, so the knight no longer really guards e4, and Black wants …Nxe4. Nxc6 (Stockfish’s best), f3 and Qd3 all deal with it. A move like Be2 that ignores him just drops the e4 pawn (Stockfish about −1).'),
        hint: Z('b4 象打到 c3 马。c3 马原来在保护哪个兵？', 'The bishop on b4 hits the c3 knight. Which pawn was that knight guarding?') },
      link('p-think', '每步三问（问题①）', 'Three questions (question ①)'),

      { t: 'h', text: Z('② 二找：我走完，他有没有凶棋？（10 秒）', '② Search: after my move, does he have a forcing move? (10 seconds)') },
      { t: 'p', html: Z('选好自己想走的棋以后，<b>换到对方那边坐一下</b>，只找三种棋：<b>将军 → 吃子 → 捉双/威胁</b>（这和“每步三问”第二问一样，只是站在他那边看）。找不到，就放心走；找到了，就换一步。',
        'Once you’ve picked your move, <b>sit on his side of the board for a moment</b> and look for only three kinds of moves: <b>checks → captures → forks/threats</b> (question ② of the three questions, seen from his side). Find none: play it. Find one: pick another move.') },
      { t: 'quiz', title: Z('练习：站在对方那边找凶棋', 'Practice: find his forcing move from his side'), fen: 'r1bqkbnr/pppp1ppp/8/4N3/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 4',
        prompt: Z('白方刚吃了 e5 兵（Nxe5），看起来白赚一个兵。现在你坐到黑方那边：黑方有什么凶棋？', 'White just took on e5 (Nxe5) and seems to win a pawn. Now sit on Black’s side: what forcing move does Black have?'),
        answers: ['Qg5'],
        ok: Z('对！…Qg5 同时打 e5 马和 g2 兵（后面还有 g2 吃完打 h1 车）。这是一个捉双，Stockfish 认为黑方占优（约 −0.7）。如果白方走 Nxe5 之前先做“二找”，就会看到这一步。',
          'Right! …Qg5 hits the e5 knight and the g2 pawn at once (and after …Qxg2 the h1 rook too). A fork; Stockfish gives Black the edge (about −0.7). If White had done step ② before Nxe5, he’d have seen it.'),
        hint: Z('黑后能不能一步同时打两个白方的东西？看看 g5 格。', 'Can Black’s queen hit two White things in one move? Look at g5.') },
      link('p-count', '数一数：攻击和保护（走完数自己）', 'Counting attackers and defenders (count your own after moving)'),

      { t: 'h', text: Z('③ 三想：他能连走两步，会走什么？（只在局面安静时）', '③ Think: if he could move twice, what would he play? (only in quiet positions)') },
      { t: 'p', html: Z('前两步都没发现威胁、局面很安静时，才问这一句。答案就是<b>他的计划</b>：比如他的象想到 g4 牵制我的马、他的马想跳到我阵地里的一个好格子、他想推某个兵打开线。找到以后，用一步棋让这个计划做不成（比如 h3 不让象去 g4）。<br>局面不安静（有将军、吃子、威胁）时，跳过这一步，先处理威胁。',
        'Ask this only when steps ① and ② found no threat and the position is quiet. The answer is <b>his plan</b>: his bishop wants g4 to pin my knight, his knight wants a good square in my camp, he wants to push a pawn to open a line. Once you find it, make one move that stops it (like h3 so the bishop can’t reach g4).<br>When the position isn’t quiet (checks, captures, threats), skip this step and deal with the threat first.') },
      link('p-pressure', '让对方难受：先手、限制、预防（看武器③）', 'Making them uncomfortable (see weapon ③)'),

      { t: 'h', text: Z('④ 四猜：在他的时间里猜两步（不花你的钟）', '④ Guess: two moves, on his time (your clock doesn’t run)') },
      { t: 'p', html: Z('对方在想的时候，你的钟是停的。这时候猜他<b>最可能走的 2 步</b>（通常是：最凶的那一步，和最自然的那一步），并想好怎么回答。他走了你猜到的那一步，第 ① 步就已经做完了，可以很快走棋。他走了别的，就从第 ① 步开始。<br>只猜 2 步，不要猜 10 步：猜太多，等于又回到“什么都想”。',
        'While he thinks, your clock is stopped. Guess <b>his 2 likeliest moves</b> (usually the most dangerous one and the most natural one) and prepare your answers. If he plays one, step ① is already done and you can move quickly. If not, start from step ①.<br>Guess 2, not 10: guessing too many puts you back to “thinking about everything”.') },
      link('p-routine', '思考流程：怎么想得又快又准（技巧 7）', 'A thinking routine (technique 7)'),

      { t: 'h', text: Z('它和其他课是什么关系？', 'How it fits with the other lessons') },
      { t: 'p', html: Z(`这张书签只管“<b>对方</b>”。完整的一步棋是这样连起来的：<br>
        <b>想对方</b>（这张书签 ①②③）→ <b>想自己</b>：局面需要什么、候选两三个（${A('p-routine', '思考流程', '').zh}）→ <b>能吃子时</b>：先数一数（${A('p-count', '数一数', '').zh}）→ <b>能换子时</b>：领先换子、落后留子（${A('p-trade', '换子', '').zh}）→ <b>走之前</b>：5 秒检查，走完谁没保护（${A('p-think', '每步三问③', '').zh}）。`,
        `This bookmark only covers <b>his</b> side. A whole move fits together like this:<br>
        <b>His moves</b> (this bookmark ①②③) → <b>my move</b>: what the position needs, two or three candidates (${A('p-routine', '', 'thinking routine').en}) → <b>a capture is possible</b>: count first (${A('p-count', '', 'counting').en}) → <b>a trade is possible</b>: trade when ahead, keep pieces when behind (${A('p-trade', '', 'trading').en}) → <b>before moving</b>: 5-second check, is anything loose (${A('p-think', '', 'question ③').en}).`) },
      { t: 'tip', html: Z('练习方法：下一盘 rapid，每一步都小声说出“一看、二找”的答案（比如“他的象打我的马，没有凶棋”）。说得出来，才是真的看了。下完以后告诉爸爸：哪一步是“二找”救了你，或者哪一步没做“二找”出了问题。',
        'Practice: in one rapid game, quietly say your answers to “look” and “search” on every move (e.g. “his bishop hits my knight; no forcing moves”). If you can say it, you really looked. Afterwards tell Dad which move “search” saved, or which move went wrong because you skipped it.') },
    ],
    fey: {
      ask: [Z('对方能走的棋那么多，为什么只需要想几种？', 'He has so many moves; why do you only need to think about a few?'), Z('书签的四步是什么？哪两步每一步都要做？', 'What are the four steps? Which two do you do every move?'), Z('什么时候才做第 ③ 步？', 'When do you do step ③?')],
      check: [Z('只有将军、吃子、威胁能马上伤到你；安静的棋要两步才变成威胁，到时第 ① 步会看到', 'Only checks, captures and threats hurt you right away; a quiet move needs two moves to become a threat, and step ① catches it then'), Z('一看他刚走的子、二找他的凶棋、三想他的计划、四在他的时间里猜两步；①② 每步都做', 'Look at the piece he moved, search his forcing moves, think about his plan, guess two moves on his time; ① and ② every move'), Z('局面安静、①② 都没发现威胁的时候', 'When the position is quiet and ①② found no threat')],
      listener: [Z('用“过马路”讲给爸爸：为什么不用看街上每一辆车？对应书签的哪一步？', 'Explain to Dad with “crossing the road”: why don’t you watch every car, and which step does that match?')],
    },
    cards: [
      [Z('想对方的棋：书签四步？', 'Thinking about his moves: the four steps?'), Z('① 一看：他刚走的子打谁、让开哪条线、原来保护的还在吗 ② 二找：我走完他有没有将军、吃子、捉双 ③ 三想（安静时）：他能连走两步会走啥 ④ 四猜：他的时间里猜 2 步', '① Look: what the moved piece hits, what line it opened, what it stopped guarding ② Search: after my move, any check, capture or fork for him ③ Think (when quiet): if he moved twice, what would he play ④ Guess: 2 moves on his time')],
      [Z('为什么不用把对方每一步都想一遍？', 'Why not think through every one of his moves?'), Z('只有强迫的棋能马上伤到你；安静的棋下一步再应付也来得及。全部想一遍只会浪费时间。', 'Only forcing moves hurt you right away; quiet ones can be dealt with next move. Thinking through all of them only wastes time.')],
    ],
  };
  (window.MAP_WHY = window.MAP_WHY || {})['p-opp'] = [Z('只看他刚走的子', 'Look only at the piece he just moved'), Z('只找他的将军、吃子、捉双', 'Search only his checks, captures, forks'), Z('安静时想他的计划', 'In quiet positions, think about his plan')];
})();
