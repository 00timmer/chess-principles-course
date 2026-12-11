/* 书签：领先了怎么赢下来。把散在几课里的方法（想对方的棋、防守谜题、换子、转换、多子残局、思考流程技巧 5）按顺序串成一张卡，每一步都链接到详细讲解。练习局面用 Stockfish 检查过。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const A = (id, zh, en) => Z(`<a href="#${id}">${zh} →</a>`, `<a href="#${id}">${en} →</a>`);
  const link = (id, zh, en) => ({ t: 'p', html: Z(`📖 详细讲解：${A(id, zh, en).zh}`, `📖 Full lesson: ${A(id, zh, en).en}`) });
  const links = (arr) => ({ t: 'p', html: Z(`📖 详细讲解：${arr.map(([id, zh, en]) => A(id, zh, en).zh).join('　')}`, `📖 Full lessons: ${arr.map(([id, zh, en]) => A(id, zh, en).en).join('  ')}`) });

  window.LESSONS['p-win'] = {
    title: Z('书签：领先了怎么赢下来', 'Bookmark: how to win a won position'),
    node: Z('赢下来', 'Winning it'),
    oneLine: Z('领先以后最常见的输法，不是被对方下赢，而是<b>自己一步送掉</b>：只想着进攻，没看对方的反击。领先时的目标变了：不是“赢得最快”，而是<b>“不给对方任何机会”</b>。按顺序做五件事：<b>① 先看他的反击 → ② 挡一个，再看第二个 → ③ 王留透气孔 → ④ 换子不换兵 → ⑤ 没反击了，再慢慢赢</b>。',
      'The most common way to lose a won game isn’t being outplayed but <b>throwing it away in one move</b>: thinking only about attacking and missing his counterplay. When you’re ahead the goal changes: not “win fastest” but <b>“give him no chances”</b>. Five things, in order: <b>① look at his counterplay first → ② stop one threat, then look for a second → ③ give your king air → ④ trade pieces, not pawns → ⑤ once he has no counterplay, win slowly</b>.'),
    blocks: [
      { t: 'key', html: Z(
        '<b>📌 书签：领先了怎么赢下来</b>（打印出来放在棋盘边）<br>'
        + '<b>什么时候用：</b>你多一个子、多两个兵，或者对方的王很危险。<br>'
        + '① <b>先看他的反击</b>（每一步）：他有没有将军、吃子、捉双、底线杀？领先时，对方只剩这一个希望。<br>'
        + '② <b>挡一个，再看第二个</b>：对方常常有两个威胁。挡完第一个，再问一次“还有吗？”<br>'
        + '③ <b>王留透气孔</b>：底线的王走一步 h3 或 g3，王身边别让子全部走开。<br>'
        + '④ <b>换子不换兵</b>：子越少，他越没法反击；他的后冲进来，就提出换后。兵留着，最后要靠它升变。<br>'
        + '⑤ <b>没反击了，再慢慢赢</b>：最差的子先调好，王走到中心，在另一边做出第二个弱点。两步都能赢时，选更简单、更安全的那步。',
        '<b>📌 Bookmark: how to win a won position</b> (print it and keep it by the board)<br>'
        + '<b>When:</b> you’re a piece or two pawns up, or his king is in real danger.<br>'
        + '① <b>His counterplay first</b> (every move): any check, capture, fork or back-rank mate for him? When you’re ahead, that’s his only hope.<br>'
        + '② <b>Stop one, then look for a second</b>: he often has two threats. After stopping the first, ask again: “anything else?”<br>'
        + '③ <b>Give your king air</b>: a back-rank king gets h3 or g3; don’t let every piece leave the king.<br>'
        + '④ <b>Trade pieces, not pawns</b>: fewer pieces, less counterplay; if his queen invades, offer a queen trade. Keep pawns: one of them will queen.<br>'
        + '⑤ <b>No counterplay? Win slowly</b>: fix your worst piece, bring the king to the center, create a second weakness on the other side. If two moves both win, take the simpler, safer one.') },
      { t: 'plain', html: Z('像踢足球领先 3 比 0：这时候不用再拼命进球，<b>先把门守好</b>，稳稳地传球，等对方急了出错。最怕的是全队都冲上去进攻，被对方一个反击把球打进。',
        'Like leading 3–0 in football: you don’t need to chase more goals; <b>guard your goal first</b>, keep the ball, and wait for him to get desperate. The danger is everyone rushing forward and conceding on one counterattack.') },

      { t: 'h', text: Z('① 先看他的反击（每一步）', '① Look at his counterplay first (every move)') },
      { t: 'p', html: Z('领先以后，对方不会再按正常的方法下棋，他会找<b>一切能翻盘的棋</b>：将军、捉双、底线杀、长将、牵制。所以领先时，“想对方的棋”的第二步（二找）<b>每一步都要做</b>，不能因为“我已经赢了”就跳过。<br>走之前问一句：<b>“如果我是他，现在最想走哪一步？”</b>',
        'Once you’re ahead he stops playing normally and looks for <b>anything that can turn it around</b>: checks, forks, back-rank mates, perpetual check, pins. So when you’re ahead, step ② of “his moves” (search) must be done <b>every single move</b>, never skipped because “I’ve already won”.<br>Before moving, ask: <b>“If I were him, what would I most like to play now?”</b>') },
      links([['p-opp', '书签：想对方的棋', 'Bookmark: his moves'], ['pz-defend', '防守与安静的好棋（谜题）', 'Defence and quiet moves (puzzles)']]),

      { t: 'h', text: Z('② 挡一个，再看第二个', '② Stop one, then look for a second') },
      { t: 'p', html: Z('对方落后时常常同时准备两个威胁，比如一边打你的子，一边准备将军。挡住第一个以后，<b>再看一次</b>：他还有没有别的将军、吃子？很多“白丢”就丢在这里：第一个威胁挡住了，以为没事了，第二个没看到。',
        'When behind, he often prepares two threats at once, say attacking a piece while preparing a check. After stopping the first, <b>look once more</b>: any other checks or captures? Many games are thrown away exactly here: the first threat is stopped, you relax, and you miss the second.') },
      link('pz-defend', '防守与安静的好棋（谜题）', 'Defence and quiet moves (puzzles)'),

      { t: 'h', text: Z('③ 王留透气孔', '③ Give your king air') },
      { t: 'p', html: Z('领先的一方最常被翻盘的方式之一是<b>底线杀</b>：王在 g1，前面 f2、g2、h2 三个兵把王关住，对方的车或后冲到第一横线，就是杀。有空的时候走一步 <b>h3（或 g3）</b>，给王留一个“透气孔”。这一步很慢，但领先时慢一点没关系。',
        'One of the commonest ways a winning side gets turned over is the <b>back-rank mate</b>: king on g1 boxed in by f2, g2, h2, and an enemy rook or queen lands on the first rank. When you have a spare moment, play <b>h3 (or g3)</b> to give the king air. It’s slow, but when you’re ahead, slow is fine.') },
      { t: 'quiz', title: Z('练习：大优，先看他的反击', 'Practice: winning, but look at his counterplay first'), fen: '4r1k1/1p3ppp/8/4q3/8/PB6/2Q2PPP/3R2K1 w - - 0 1',
        prompt: Z('白先。白方多一个象，大优（Stockfish 约 +7）。白后很想冲到 c7 吃兵。先别急：黑方有什么威胁？走一步安全的好棋。', 'White to move. White is a bishop up and winning (Stockfish about +7). The queen would love to go to c7 and grab pawns. Not so fast: what does Black threaten? Play a safe, good move.'),
        answers: ['Qd2', 'h4', 'Qc1', 'h3', 'Bc4', 'g3', 'Qb1', 'Qd3', 'g4', 'Rf1', 'Qc4', 'f3', 'f4'],
        ok: Z('对！黑方威胁 …Qe1+！Rxe1 Rxe1#，底线杀。h3、g3、h4（给王透气孔）、Qd2、Qc1（看住 e1）、Bc4（以后能挡在 f1）都可以，Stockfish 都在 +6 以上。如果贪吃走 Qc7，黑方 …Qe1+ 两步杀；走 Rd7 冲上第七横线，…Qe1# 一步杀：大优一下子变成输棋。',
          'Right! Black threatens …Qe1+! Rxe1 Rxe1#, a back-rank mate. h3, g3, h4 (air for the king), Qd2, Qc1 (guarding e1) or Bc4 (ready to block on f1) all work, all +6 or more for Stockfish. Greedy Qc7 runs into …Qe1+ and mate in two; Rd7 to the seventh allows …Qe1# at once: a winning position turned into a loss.'),
        hint: Z('白车在 d1 守着第一横线。如果黑后冲到 e1 将军，白车吃掉它以后，黑车会走到哪里？', 'The d1 rook guards the first rank. If Black’s queen checks on e1 and the rook takes it, where does Black’s rook go?') },
      link('pr-tactics', '棋理大全 · 战术（底线）', 'Principles · Tactics (back rank)'),

      { t: 'h', text: Z('④ 换子不换兵', '④ Trade pieces, not pawns') },
      { t: 'p', html: Z('领先时，子越少，对方能反击的子就越少，你多出来的那点就越明显。<br>• <b>先换他最活跃的子</b>：正在威胁你的那个。<br>• <b>他的后冲进来，就提出换后</b>：把自己的后挡在他的后面前。后没了，大多数将军和杀王的机会也没了。<br>• <b>兵留着</b>：最后要靠兵升变；把兵都换光，常常就和棋了。<br>• <b>别换成异色格象残局</b>：多一两个兵也常常赢不了。',
        'When ahead, fewer pieces means fewer pieces for his counterplay, and your extra material counts for more.<br>• <b>Trade his most active piece first</b>: the one threatening you.<br>• <b>If his queen invades, offer a queen trade</b>: put your queen in front of his. Without queens most checks and mating ideas vanish.<br>• <b>Keep pawns</b>: you’ll win by queening one; trade them all and it’s often a draw.<br>• <b>Avoid opposite-coloured bishops</b>: even one or two extra pawns often aren’t enough.') },
      { t: 'choice', q: Z('你多一个车，大优。对方的后冲到你王的旁边，不停地找将军。最好的计划是？', 'You’re a rook up and winning. His queen has come next to your king and keeps looking for checks. Best plan?'),
        options: [Z('不管它，继续去吃他的兵', 'Ignore it and keep grabbing pawns'), Z('把自己的后挡在他的后面前，提出换后', 'Put your queen in front of his and offer a queen trade'), Z('让王一直往棋盘另一边跑', 'Keep running the king to the other side')],
        answer: 1, explain: Z('换掉后，他就没有长将和杀王的机会了，你多出的车会很容易赢。不管它去吃兵，最怕的就是被长将成和棋，或者漏看一个杀。', 'With queens off he has no perpetual or mating chances, and the extra rook wins easily. Grabbing pawns risks a perpetual-check draw or a missed mate.') },
      links([['p-trade', '换子：什么时候换', 'Trading: when to trade'], ['eg-transition', '转换：什么时候换成残局', 'Transitions into the ending']]),

      { t: 'h', text: Z('⑤ 没反击了，再慢慢赢', '⑤ No counterplay? Win slowly') },
      { t: 'p', html: Z('前四步做完，对方没有威胁了，这时候<b>不用着急</b>。领先的一方时间站在你这边：<br>• 先把<b>最差的子</b>调到好位置；<br>• 残局里<b>王走到中心</b>，它是很强的子；<br>• 只有一个弱点，对方守得住；在<b>另一边再做出第二个弱点</b>，他就顾不过来了；<br>• 两步都能赢时，选<b>更简单、更安全</b>的那步，不用找最快的杀法。<br>着急的代价是给对方反击；不着急的代价只是多走几步。',
        'With steps ①–④ done and no threats left, <b>there’s no hurry</b>. Time is on the winning side:<br>• move your <b>worst piece</b> to a good square;<br>• in the ending, <b>bring the king to the center</b>; it’s a strong piece;<br>• one weakness can be defended; <b>create a second one on the other side</b> and he can’t cover both;<br>• if two moves both win, play the <b>simpler, safer</b> one; you don’t need the fastest mate.<br>Hurrying costs you counterplay; not hurrying only costs a few extra moves.') },
      { t: 'choice', q: Z('你多一个兵，子也比对方好，对方没有任何威胁。下面哪个想法最好？', 'You’re a pawn up with better pieces, and he has no threats at all. Which idea is best?'),
        options: [Z('马上把兵往前冲，越快越好', 'Push the pawn forward right away, as fast as possible'), Z('先把最差的子调好、王走到中心，再在另一边做出第二个弱点', 'Improve your worst piece, centralise the king, then create a second weakness on the other side'), Z('把所有的兵都换掉，局面越简单越好', 'Trade off all the pawns; the simpler the better')],
        answer: 1, explain: Z('没反击时，时间站在你这边：先改善，再开第二条战线。兵冲得太早，子还没跟上，兵容易被吃；兵都换光了，多出来的那点也就没了。', 'Without counterplay, time is on your side: improve first, then open a second front. Rush the pawn before your pieces support it and it gets picked off; trade all the pawns and your extra one disappears.') },
      links([['eg-multi', '多子残局：双象、空间、第二弱点', 'Endings with several pieces: the second weakness'], ['p-routine', '思考流程（技巧 5：选更安全的）', 'Thinking routine (technique 5: take the safer move)']]),

      { t: 'h', text: Z('它和其他书签是什么关系？', 'How it fits with the other bookmarks') },
      { t: 'p', html: Z(`“领先了”是一种特别的时刻，用这张书签；每一步要做的“想对方的棋”（${A('p-opp', '书签：想对方的棋', '').zh}）在领先时更不能省，第 ① 步就是它。领先时还要看钟：别因为想“最漂亮的赢法”用光时间，简单安全的棋走得也快。`,
        `“Being ahead” is a special moment, and this bookmark is for it; the every-move habit of “his moves” (${A('p-opp', '', 'bookmark: his moves').en}) matters even more then, and step ① is exactly that. Watch the clock too: don’t burn your time looking for the prettiest win; simple, safe moves are also quick.`) },
      { t: 'tip', html: Z('练习方法：和爸爸或电脑从一个大优的局面下到底（比如多一个车），每一步先说出“他的反击是什么”，再走。赢下来不算完：数一数中间有几步差点给了对方机会。',
        'Practice: play out a clearly winning position (say a rook up) against Dad or the computer. Before every move, say aloud “what’s his counterplay?”, then move. Winning isn’t the end: count how many moves nearly gave him a chance.') },
    ],
    fey: {
      ask: [Z('领先以后，下棋的目标有什么变化？', 'When you’re ahead, how does the goal change?'), Z('赢棋书签的五步是什么？', 'What are the five steps of the winning bookmark?'), Z('领先时为什么要换子、却不换兵？', 'When ahead, why trade pieces but not pawns?')],
      check: [Z('从“赢得最快”变成“不给对方任何机会”', 'From “win fastest” to “give him no chances”'), Z('先看他的反击 → 挡一个再看第二个 → 王留透气孔 → 换子不换兵 → 没反击了再慢慢赢', 'His counterplay first → stop one, look for a second → king air → trade pieces not pawns → no counterplay, win slowly'), Z('子少了对方没法反击，多出的那点更明显；兵要留着升变', 'Fewer pieces, less counterplay and the extra material counts more; pawns are kept to queen')],
      listener: [Z('用“足球领先 3 比 0”讲给爸爸：领先时为什么先守门？对应书签的哪几步？', 'Explain with “leading 3–0 in football”: why guard the goal first, and which steps does it match?')],
    },
    cards: [
      [Z('赢棋书签：领先了怎么赢下来？', 'Winning bookmark: how to win a won position?'), Z('① 先看他的反击（将、吃、捉双、底线）② 挡一个，再看第二个 ③ 王留透气孔 ④ 换子不换兵，他的后进来就换后 ⑤ 没反击了，再慢慢赢（最差的子、王到中心、第二个弱点）', '① His counterplay first (checks, captures, forks, back rank) ② stop one, look for a second ③ king air ④ trade pieces not pawns; his queen invades, offer a trade ⑤ no counterplay, win slowly (worst piece, king to center, second weakness)')],
      [Z('领先时，两步都能赢，选哪一步？', 'Ahead, two moves both win: which one?'), Z('更简单、更安全的那一步，不用找最快的。', 'The simpler, safer one; you don’t need the fastest.')],
    ],
  };
  (window.MAP_WHY = window.MAP_WHY || {})['p-win'] = [Z('领先时先看他的反击', 'Ahead: his counterplay first'), Z('换子不换兵，他的后进来就换后', 'Trade pieces not pawns; offer a queen trade'), Z('没反击了，再慢慢赢', 'No counterplay, then win slowly')];
})();
