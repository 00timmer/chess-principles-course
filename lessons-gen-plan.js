/* 书签：开局走完怎么定计划。把散在几课里的方法（兵形与计划、中心、开放线、弱格、好象坏象、弱兵、计划卡、思考流程）按顺序串成一张卡，每一步都链接到详细讲解。例子局面和思考流程一课相同，用 Stockfish 检查过。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const A = (id, zh, en) => Z(`<a href="#${id}">${zh} →</a>`, `<a href="#${id}">${en} →</a>`);
  const links = (arr) => ({ t: 'p', html: Z(`📖 详细讲解：${arr.map(([id, zh, en]) => A(id, zh, en).zh).join('　')}`, `📖 Full lessons: ${arr.map(([id, zh, en]) => A(id, zh, en).en).join('  ')}`) });
  const EX = 'r1bq1rk1/p2nbppp/1pp1pn2/3p4/2PP4/5NP1/PPQNPPBP/R1B2RK1 w - - 0 9';

  window.LESSONS['p-plan'] = {
    title: Z('书签：开局走完怎么定计划', 'Bookmark: making a plan after the opening'),
    node: Z('定计划', 'Making a plan'),
    oneLine: Z('开局走完、子都出来了，常常不知道下一步干什么，于是乱走或者一步一步慢慢算。计划不是猜出来的，是<b>看出来的</b>：按顺序看四样东西，<b>① 有没有威胁 → ② 兵（在哪边下棋、推哪个兵）→ ③ 我最差的子 → ④ 他的弱点</b>，最后<b>⑤ 用一句话说出计划</b>，只在符合计划的 2–3 步里选。',
      'After the opening, with the pieces out, you often don’t know what to do, so you drift or calculate move by move. A plan isn’t guessed, it’s <b>seen</b>: look at four things in order, <b>① any threats → ② the pawns (which side to play on, which pawn to push) → ③ my worst piece → ④ his weaknesses</b>, then <b>⑤ say the plan in one sentence</b> and choose only among the 2–3 moves that fit it.'),
    blocks: [
      { t: 'key', html: Z(
        '<b>📌 书签：开局走完怎么定计划</b>（打印出来放在棋盘边）<br>'
        + '<b>什么时候用：</b>子都出来了、王易位了，双方都没有直接威胁，你不知道下一步干什么。<br>'
        + '① <b>先看威胁</b>（5 秒）：双方有没有将军、吃子、捉双？有，先处理；没有，才定计划。<br>'
        + '② <b>看兵</b>：兵决定在哪边下棋。中心被兵顶住了，就去侧翼；找<b>兵的突破</b>：推哪个兵去撞他的兵？<br>'
        + '③ <b>找我最差的子</b>：哪个子最没事干？车上开放线，马进好格子，坏象换掉或者放到兵外面。<br>'
        + '④ <b>找他的弱点</b>：弱兵（孤兵、叠兵、落后兵）、弱格、王前面少兵。把子对准它。<br>'
        + '⑤ <b>一句话说出计划</b>：“我在 ___ 边，用 ___ 去 ___。”然后只在符合计划的 2–3 步里选。',
        '<b>📌 Bookmark: making a plan after the opening</b> (print it and keep it by the board)<br>'
        + '<b>When:</b> pieces out, kings castled, no direct threats, and you don’t know what to do next.<br>'
        + '① <b>Threats first</b> (5 seconds): any checks, captures, forks for either side? If yes, deal with them; if not, make a plan.<br>'
        + '② <b>Look at the pawns</b>: they decide where to play. Center locked? Go to the wing. Find the <b>pawn break</b>: which pawn hits his pawns?<br>'
        + '③ <b>Find my worst piece</b>: which piece has nothing to do? Rooks to open files, knights to good squares, a bad bishop traded or placed outside the pawns.<br>'
        + '④ <b>Find his weaknesses</b>: weak pawns (isolated, doubled, backward), weak squares, missing pawns in front of his king. Aim your pieces there.<br>'
        + '⑤ <b>Say the plan in one sentence</b>: “On the ___ side, I’ll use ___ to ___.” Then choose only among the 2–3 moves that fit.') },
      { t: 'plain', html: Z('像去一个没去过的地方：不是每到一个路口都随便拐，而是先看地图（兵形），定好目的地（他的弱点），再看谁还没上车（最差的子）。路线定了，每个路口怎么走就很快了。',
        'Like going somewhere new: you don’t turn at random at each corner; you look at the map (the pawns), choose a destination (his weakness), and check who isn’t on the bus yet (your worst piece). With the route set, each corner is quick.') },

      { t: 'h', text: Z('① 先看威胁（5 秒）', '① Threats first (5 seconds)') },
      { t: 'p', html: Z('计划是给“安静的局面”用的。对方有凶棋时，先处理威胁；自己有战术时，先走战术。用“想对方的棋”的一看、二找，几秒钟就够了。', 'Plans are for quiet positions. If he has a forcing move, deal with it first; if you have a tactic, play it first. “Look” and “search” from the his-moves bookmark take a few seconds.') },
      links([['p-opp', '书签：想对方的棋', 'Bookmark: his moves']]),

      { t: 'h', text: Z('② 看兵：在哪边下棋、推哪个兵', '② The pawns: which side, which pawn to push') },
      { t: 'p', html: Z('兵走得最慢、改不回来，所以<b>兵形决定计划</b>：<br>• <b>中心被兵顶住（封闭）</b>：中间过不去，就到侧翼去下棋。一般往你兵链“指向”的那一边进攻。<br>• <b>中心开放</b>：子力最重要，抢开放线，让子活跃起来。<br>• <b>找兵的突破</b>：推一个兵去撞对方的兵，把他的兵形打开或弄弱，比如卡塔兰里的 e4、卡罗-康里的 …c5。',
        'Pawns are slow and can’t move back, so <b>the pawn structure decides the plan</b>:<br>• <b>Center locked</b>: you can’t get through the middle, so play on a wing, usually the side your pawn chain “points” to.<br>• <b>Center open</b>: pieces matter most; grab open files and activate everything.<br>• <b>Find the pawn break</b>: push a pawn into his pawns to open or weaken his structure, like e4 in the Catalan or …c5 in the Caro-Kann.') },
      { t: 'choice', q: Z('中心的兵互相顶住了（比如白兵 d4、e5，黑兵 d5、e6），谁也过不去。你该在哪里下棋？', 'The center pawns are locked (say White d4, e5 vs Black d5, e6) and nobody can get through. Where should you play?'),
        options: [Z('继续在中心推兵', 'Keep pushing pawns in the center'), Z('到侧翼去，用兵突破对方的兵链', 'Go to a wing and break his pawn chain with a pawn'), Z('什么都不做，等对方先动', 'Do nothing and wait for him to move')],
        answer: 1, explain: Z('中心封闭时，战斗在侧翼。用兵去撞对方兵链（比如黑方 …c5、…f6），把线打开，子才能进来。', 'With the center locked, the fight is on the wings. Hit his chain with a pawn (e.g. …c5 or …f6 for Black) to open lines for your pieces.') },
      links([['pr-structures', '棋理大全 · 兵形与计划', 'Principles · Structures and plans'], ['st-center', '中心的意义：兵中心、破坏中心和侧翼进攻', 'The center: pawn centers and wing attacks']]),

      { t: 'h', text: Z('③ 找我最差的子', '③ Find my worst piece') },
      { t: 'p', html: Z('看一遍自己的子，问：<b>哪个子最没事干？</b>把它调到好位置，常常就是最好的计划（“一个子不好，整个队伍就不好”）。<br>• <b>车</b>：放到开放线（没有兵的直线），终点是对方的第七横线。<br>• <b>马</b>：跳到对方兵赶不走的好格子（前哨、弱格）。<br>• <b>坏象</b>（被自己同色格的兵挡住）：换掉它，或者把它放到兵链外面去。',
        'Go over your pieces and ask: <b>which one has nothing to do?</b> Improving it is often the best plan (“one bad piece makes the whole team bad”).<br>• <b>Rooks</b>: onto open files (no pawns), heading for his seventh rank.<br>• <b>Knights</b>: to good squares his pawns can’t chase them from (outposts, weak squares).<br>• <b>A bad bishop</b> (blocked by your own pawns on its colour): trade it, or bring it outside the pawn chain.') },
      links([['s-files', '开放直线和第七横线', 'Open files and the seventh rank'], ['st-weak-squares', '弱格和强格', 'Weak and strong squares'], ['s-bishops', '好象和坏象', 'Good and bad bishops']]),

      { t: 'h', text: Z('④ 找他的弱点', '④ Find his weaknesses') },
      { t: 'p', html: Z('计划要有<b>目标</b>。对方的弱点就是目标：<br>• <b>弱兵</b>：孤兵、叠兵、落后兵，不能被别的兵保护，用子去围攻它；<br>• <b>弱格</b>：他的兵再也保护不了的格子，让你的马跳进去；<br>• <b>王前面少兵</b>：把子都对准那一边。<br>只有一个弱点，他可能守得住；你在另一边再做出第二个，他就顾不过来了。',
        'A plan needs a <b>target</b>, and his weaknesses are the targets:<br>• <b>Weak pawns</b>: isolated, doubled, backward, with no pawn to protect them; gang up on them;<br>• <b>Weak squares</b>: squares his pawns can never guard again; put a knight there;<br>• <b>Missing pawns in front of his king</b>: aim your pieces at that side.<br>One weakness he may hold; create a second on the other side and he can’t cover both.') },
      links([['s-pawns', '弱兵：孤兵、叠兵、落后兵', 'Weak pawns: isolated, doubled, backward'], ['st-weak-squares', '弱格和强格', 'Weak and strong squares'], ['eg-multi', '第二个弱点', 'The second weakness']]),

      { t: 'h', text: Z('⑤ 一句话说出计划', '⑤ Say the plan in one sentence') },
      { t: 'p', html: Z('把 ②③④ 的答案连成一句话：<b>“我在 ___ 边，用 ___ 去 ___。”</b>比如“我在中心，用 e4 推倒他的墙，让长斜线上的象活起来”。<br>说得出来，候选着法就只剩 2–3 步：和计划无关的棋（这里推一个兵、那里动一下后）先去掉。不要每一步都换一个计划，一个计划至少坚持几步。',
        'Join the answers to ②③④ in one sentence: <b>“On the ___ side, I’ll use ___ to ___.”</b> For example: “In the center, I’ll push e4 to knock down his wall and free my long-diagonal bishop.”<br>Once you can say it, only 2–3 candidate moves are left: drop moves unrelated to the plan (a random pawn push here, a queen shuffle there). Don’t change plans every move; stick with one for several moves.') },
      {
        t: 'board', title: Z('例子：用书签定计划（封闭卡塔兰第 9 步，Stockfish：e4 最好）', 'Example: making a plan with the bookmark (Closed Catalan, move 9; Stockfish: e4 is best)'),
        fen: EX,
        note: Z('白方走。黑方刚走了 …b6。<br>① <b>威胁？</b>…b6 准备 …Bb7，没有威胁。<br>② <b>兵：</b>黑方用 c6、d5、e6 筑了一道墙，挡住白方 g2 象的长斜线。白方的突破是 <b>e4</b>：用兵去撞 d5。<br>③ <b>最差的子：</b>g2 象被 d5 挡住；c1 象也还没出来。墙一打开，它们都会活起来。<br>④ <b>他的弱点：</b>…b6 以后，黑方的 c6 兵和长斜线 a8–h1 都更难守。<br>⑤ <b>一句话：</b>“我在中心，用 e4 推倒他的墙，让长斜线上的象活起来。”候选只剩 <b>e4</b>，或者先 Rd1 支持它。',
          'White to move; Black just played …b6.<br>① <b>Threats?</b> …b6 prepares …Bb7; no threat.<br>② <b>Pawns:</b> Black has built a wall with c6, d5, e6 that blocks White’s g2 bishop. White’s break is <b>e4</b>, hitting d5.<br>③ <b>Worst piece:</b> the g2 bishop is blocked by d5, and the c1 bishop isn’t out yet. Open the wall and both come alive.<br>④ <b>His weaknesses:</b> after …b6 the c6 pawn and the long a8–h1 diagonal are harder for Black to hold.<br>⑤ <b>One sentence:</b> “In the center, I’ll push e4 to knock down his wall and free the long-diagonal bishop.” The candidates are just <b>e4</b>, or Rd1 first to support it.'),
        moves: [
          ['e4', Z('计划的那一步：推倒黑方的墙。', 'The planned move: knock down Black’s wall.'), ['p-contest']],
          ['dxe4', Z('黑方最自然的回答。', 'Black’s most natural reply.')],
          ['Nxe4', Z('吃回。', 'Recapture.')],
          ['Nxe4', ''],
          ['Qxe4', Z('白后站在中心，长斜线打开了。Stockfish 约 +0.6，白方舒服。计划完成，下一个计划从 ① 重新开始。', 'The queen stands in the center and the long diagonal is open. Stockfish about +0.6; White is comfortable. Plan done; the next one starts again from ①.')],
        ],
      },
      links([['p-routine', '思考流程（第 ② 步：局面需要什么）', 'Thinking routine (step ②: what does the position need?)']]),

      { t: 'h', text: Z('你自己的开局：计划卡', 'Your own openings: plan cards') },
      { t: 'p', html: Z(`常下的开局，计划可以提前准备好。计划卡写好了每个开局走完以后“兵是什么样、推哪个兵、子放哪里”：${A('pc-catalan', '卡塔兰', '').zh}　${A('pc-carokann', '卡罗-康', '').zh}　${A('pc-kan', '西西里坎氏', '').zh}　${A('pc-french', '法兰西前进变化', '').zh}`,
        `For openings you play often, the plan can be prepared in advance. The plan cards say what the pawns look like, which pawn to push and where the pieces go: ${A('pc-catalan', '', 'Catalan').en}  ${A('pc-carokann', '', 'Caro-Kann').en}  ${A('pc-kan', '', 'Sicilian Kan').en}  ${A('pc-french', '', 'French Advance').en}`) },
      { t: 'tip', html: Z('练习方法：每盘 rapid 开局走完时（大约第 10–12 步），停 1 分钟，小声说出“一句话计划”。下完以后看一看：计划做到了吗？是哪一步开始忘了计划的？',
        'Practice: in each rapid game, when the opening ends (around move 10–12), stop for a minute and quietly say your one-sentence plan. Afterwards check: did you carry it out? On which move did you forget it?') },
    ],
    fey: {
      ask: [Z('定计划的书签是哪五步？', 'What are the five steps of the planning bookmark?'), Z('为什么说“兵形决定计划”？', 'Why does the pawn structure decide the plan?'), Z('“一句话计划”有什么用？', 'What is the one-sentence plan for?')],
      check: [Z('先看威胁 → 看兵 → 找我最差的子 → 找他的弱点 → 一句话说出计划', 'Threats → pawns → my worst piece → his weaknesses → the plan in one sentence'), Z('兵走得慢、改不回来，它决定在哪边下棋、哪里有弱点、子该放哪里', 'Pawns are slow and can’t go back; they decide which side to play on, where the weaknesses are and where pieces belong'), Z('说得出来，候选着法就只剩 2–3 步，和计划无关的棋都去掉', 'Once said, only 2–3 candidates remain and unrelated moves drop out')],
      listener: [Z('用“去一个没去过的地方”讲给爸爸：地图、目的地、还没上车的人，分别对应书签的哪一步？', 'Explain with “going somewhere new”: which steps are the map, the destination and the person not on the bus yet?')],
    },
    cards: [
      [Z('定计划书签：开局走完不知道干什么？', 'Planning bookmark: opening over, what now?'), Z('① 先看威胁 ② 看兵：在哪边下、推哪个兵 ③ 找我最差的子：车上开放线、马进好格子 ④ 找他的弱点：弱兵、弱格、王前少兵 ⑤ 一句话：“我在 ___ 边，用 ___ 去 ___”', '① Threats first ② pawns: which side, which break ③ my worst piece: rooks to open files, knights to good squares ④ his weaknesses: weak pawns, weak squares, missing king pawns ⑤ one sentence: “On the ___ side, I’ll use ___ to ___”')],
      [Z('中心被兵顶住了，在哪里下棋？', 'Center locked: where do you play?'), Z('到侧翼，用兵去撞对方的兵链，把线打开。', 'On a wing: hit his pawn chain with a pawn to open lines.')],
    ],
  };
  (window.MAP_WHY = window.MAP_WHY || {})['p-plan'] = [Z('兵形决定在哪边下棋', 'Pawns decide which side to play on'), Z('先调最差的子', 'Improve your worst piece first'), Z('一句话说出计划', 'Say the plan in one sentence')];
})();
