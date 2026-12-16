/* 书签：进入残局怎么下。把 30 多课残局按实战顺序串成一张卡，每一步都链接到详细讲解。王兵练习由 kpk 表格检查（唯一赢法 Kb2）。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const A = (id, zh, en) => Z(`<a href="#${id}">${zh} →</a>`, `<a href="#${id}">${en} →</a>`);
  const links = (arr) => ({ t: 'p', html: Z(`📖 详细讲解：${arr.map(([id, zh, en]) => A(id, zh, en).zh).join('　')}`, `📖 Full lessons: ${arr.map(([id, zh, en]) => A(id, zh, en).en).join('  ')}`) });
  const KP = '8/8/8/4k3/8/8/2P5/2K5 w - - 0 1';

  window.LESSONS['p-end'] = {
    title: Z('书签：进入残局怎么下', 'Bookmark: how to play the endgame'),
    node: Z('残局书签', 'Endgame bookmark'),
    oneLine: Z('后换掉、子变少以后，下法和中局不一样了：<b>王从“要保护的”变成“最强的子之一”</b>，每一个兵都可能变成后，一步错常常就没有回头路。按顺序做：<b>① 换进残局前先算 → ② 王走到中间 → ③ 找通路兵、推通路兵 → ④ 车要积极 → ⑤ 关键时刻用规则算 → ⑥ 领先不要急</b>。',
      'Once queens are off and pieces are few, the game changes: <b>the king goes from “something to protect” to one of your strongest pieces</b>, every pawn might queen, and one mistake is often final. In order: <b>① calculate before trading into the ending → ② king to the center → ③ find and push a passed pawn → ④ active rooks → ⑤ use the rules at key moments → ⑥ don’t hurry when ahead</b>.'),
    blocks: [
      { t: 'key', html: Z(
        '<b>📌 书签：进入残局怎么下</b>（打印出来放在棋盘边）<br>'
        + '<b>什么时候用：</b>后换掉了，或者每边只剩一两个子。<br>'
        + '① <b>换进残局前先算</b>：换完以后谁好？兵残局没有子能救错误，要算清楚再换。<br>'
        + '② <b>王走到中间</b>：残局里王是很强的子，第一件事就是让它走出来。<br>'
        + '③ <b>找通路兵、推通路兵</b>：没有就用兵的突破造一个；外部通路兵最值钱。<br>'
        + '④ <b>车要积极</b>：车在通路兵后面（自己的和对方的都一样）；切断对方的王；别让车被动挨打。<br>'
        + '⑤ <b>关键时刻用规则</b>：正方形（王追得上兵吗？）、对王、关键格。<br>'
        + '⑥ <b>领先不要急</b>：先把王和子放好，再在另一边做出第二个弱点。时间紧时，按规则走，不乱算。',
        '<b>📌 Bookmark: how to play the endgame</b> (print it and keep it by the board)<br>'
        + '<b>When:</b> queens are off, or each side has only one or two pieces left.<br>'
        + '① <b>Calculate before trading in</b>: who is better after the trade? In a pawn ending no piece can fix a mistake, so calculate before you trade.<br>'
        + '② <b>King to the center</b>: in the ending the king is a strong piece; the first job is to bring it out.<br>'
        + '③ <b>Find and push a passed pawn</b>: none? Make one with a pawn break; an outside passer is worth the most.<br>'
        + '④ <b>Active rooks</b>: rooks behind passed pawns (yours and his); cut off his king; don’t let your rook be tied down.<br>'
        + '⑤ <b>Rules at key moments</b>: the square (can the king catch the pawn?), opposition, key squares.<br>'
        + '⑥ <b>Don’t hurry when ahead</b>: place the king and pieces first, then create a second weakness on the other side. Short of time, follow the rules instead of calculating wildly.') },
      { t: 'plain', html: Z('像一场球赛的最后几分钟：场上人少了，每个人都更重要，守门员（王）也可以冲上去帮忙。谁把人站对了位置，谁就赢。',
        'Like the last minutes of a football match: fewer players, so each one matters more, and even the goalkeeper (the king) can join the attack. Whoever has their players in the right places wins.') },

      { t: 'h', text: Z('① 换进残局前先算', '① Calculate before trading into the ending') },
      { t: 'p', html: Z('很多残局不是在残局里输的，是在<b>换进残局的那一步</b>就决定了。换子前问：<b>换完以后谁的王更积极？谁有通路兵？兵是谁的多？</b><br>• 领先时：换子不换兵，换进能赢的残局；<br>• 落后时：留着子，或者换成容易守和的残局（比如异色格象）；<br>• 要换进兵残局，一定先算清楚：兵残局里没有子能救错误。',
        'Many endgames are decided not in the ending but <b>on the move that trades into it</b>. Before trading, ask: <b>after it, whose king is more active? Who has a passed pawn? Who has more pawns?</b><br>• Ahead: trade pieces, not pawns, into an ending you can win;<br>• Behind: keep pieces, or trade into an ending that’s easy to hold (e.g. opposite-coloured bishops);<br>• Before entering a pawn ending, calculate it: no piece can rescue a mistake there.') },
      links([['eg-transition', '转换：什么时候换成残局', 'Transitions: when to trade into an ending'], ['eg-bishop-opp', '异色格象残局', 'Opposite-coloured bishops']]),

      { t: 'h', text: Z('② 王走到中间', '② King to the center') },
      { t: 'p', html: Z('中局里王要躲起来；后换掉以后，对方没法杀王了，<b>王就要出来打仗</b>。王走到中心，可以去支持自己的兵、吃对方的兵、挡住对方的通路兵。残局开始时，先问一句：<b>我的王能不能往前走一步？</b>',
        'In the middlegame the king hides; with queens off there’s no mate to fear, so <b>the king comes out to fight</b>. In the center it can support your pawns, win his pawns and block his passed pawn. At the start of the ending ask: <b>can my king step forward?</b>') },
      { t: 'quiz', title: Z('练习：王先走还是兵先走？', 'Practice: king first or pawn first?'), fen: KP,
        prompt: Z('白先。白方多一个兵。只有一步能赢，其他都是和棋。是哪一步？', 'White to move and a pawn up. Only one move wins; everything else draws. Which?'),
        answers: 'kpk',
        ok: Z('对！Kb2：王走到兵的前面去，抢关键格（b4、c4、d4）。兵先走（c4、c3）或者王走错方向，黑王就能挡在兵前面，变成和棋。<b>王在前，兵在后</b>。',
          'Right! Kb2: the king goes ahead of the pawn toward the key squares (b4, c4, d4). Push the pawn first (c4, c3) or send the king the wrong way and Black’s king blocks the pawn: a draw. <b>King in front, pawn behind.</b>'),
        hint: Z('兵不要先动。白王要走到兵的前面，往哪边走能离关键格更近，又不被黑王挡住？', 'Don’t move the pawn yet. The king must get in front of it: which way gets nearer the key squares without being blocked?') },
      { t: 'practice', title: Z('练习：把它下赢', 'Practice: win it'), fen: KP, you: 'w', goal: 'win', note: Z('对手是完美的防守。王在前、抢对王；兵留着当“换回合”的一步。', 'The opponent defends perfectly. King in front, take the opposition; keep the pawn move to gain a tempo.') },
      links([['e-active-king', '积极的王', 'The active king'], ['eg-shoulder', '移动隔挡', 'Shouldering']]),

      { t: 'h', text: Z('③ 找通路兵、推通路兵', '③ Find and push a passed pawn') },
      { t: 'p', html: Z('残局里最重要的东西是<b>通路兵</b>：前面没有对方的兵挡着，能一直走到底变成后。<br>• 有通路兵：推它，用王和车支持它；<br>• 没有：用兵的突破造一个（几个兵对少的兵，先推没有对面兵的那个）；<br>• <b>外部通路兵</b>（离王远的那一边）最值钱：对方的王去挡它，你的王就去吃另一边的兵。',
        'The most important thing in an ending is a <b>passed pawn</b>: nothing in front of it, so it can run all the way and queen.<br>• Have one: push it, support it with king and rook;<br>• Don’t: make one with a pawn break (in a majority, push the pawn with no opposite number first);<br>• An <b>outside passed pawn</b> (far from the kings) is worth the most: his king goes to stop it while yours eats the pawns on the other side.') },
      links([['e-passed', '通路兵', 'Passed pawns'], ['e-outside', '外部通路兵', 'The outside passed pawn'], ['eg-breakthrough', '兵的突破', 'Pawn breakthroughs']]),

      { t: 'h', text: Z('④ 车要积极', '④ Active rooks') },
      { t: 'p', html: Z('车残局是最常见的残局。三条最重要的规则：<br>• <b>车在通路兵后面</b>：自己的通路兵，车在后面推着它；对方的通路兵，车在后面追着它。<br>• <b>切断对方的王</b>：用车占一条直线或横线，让对方的王过不来。<br>• <b>车要积极，不要被动</b>：车被拴在守一个兵上，比少一个兵更糟糕。',
        'Rook endings are the most common endings. Three key rules:<br>• <b>Rooks behind passed pawns</b>: behind your own to push it, behind his to chase it.<br>• <b>Cut off his king</b>: take a file or rank so his king can’t cross.<br>• <b>Active, not passive</b>: a rook tied to guarding a pawn is worse than a pawn down.') },
      { t: 'choice', q: Z('车残局，你有一个往前走的通路兵。你的车最好放在哪里？', 'Rook ending: you have a passed pawn heading up the board. Where is your rook best?'),
        options: [Z('在兵的前面，挡着它', 'In front of the pawn, blocking it'), Z('在兵的后面，推着它', 'Behind the pawn, pushing it'), Z('在兵的旁边，保护它', 'Beside the pawn, protecting it')],
        answer: 1, explain: Z('车在后面时，兵每往前走一步，车管的格子就更多；车在前面，兵走得越远，车越没地方去。', 'From behind, the rook controls more squares with every step the pawn takes; from in front, the further the pawn goes, the less room the rook has.') },
      links([['eg-rook-multi', '车在通路兵后面', 'Rooks behind passed pawns'], ['eg-rook-active', '车要积极', 'Active rooks'], ['eg-lucena', '鲁辛纳局面', 'Lucena'], ['eg-philidor', '菲利多尔局面', 'Philidor']]),

      { t: 'h', text: Z('⑤ 关键时刻用规则算', '⑤ Use the rules at key moments') },
      { t: 'p', html: Z('王兵残局很多时候不用一步一步算，用<b>规则</b>就能马上知道结果：<br>• <b>正方形法则</b>：对方的兵往前冲，我的王追得上吗？画一个正方形就知道。<br>• <b>对王</b>：两个王面对面、中间隔一格，<b>不用走的一方</b>占便宜。<br>• <b>关键格</b>：攻方的王走到关键格，兵就一定能升变。<br>时间紧张时，规则比计算快得多。',
        'King-and-pawn endings often need no move-by-move calculation; the <b>rules</b> give the answer at once:<br>• <b>The square</b>: can my king catch his running pawn? Draw the square.<br>• <b>Opposition</b>: kings face to face with one square between; the side <b>not</b> to move has the edge.<br>• <b>Key squares</b>: if the attacking king reaches a key square, the pawn queens.<br>Short of time, rules are far faster than calculation.') },
      links([['e-square', '正方形法则', 'The rule of the square'], ['e-opposition', '对王', 'Opposition'], ['e-keysquares', '关键格', 'Key squares'], ['pz-pawn-end', '兵残局谜题', 'Pawn ending puzzles'], ['pz-rook-end', '车残局谜题', 'Rook ending puzzles']]),

      { t: 'h', text: Z('⑥ 领先不要急', '⑥ Don’t hurry when ahead') },
      { t: 'p', html: Z(`残局里领先时，对方常常已经没有反击了，<b>时间站在你这边</b>。先把王和子放到最好的位置，再在另一边做出第二个弱点。急着推兵，兵常常被吃掉；急着换光兵，常常变成和棋。<br>时间紧张时更要按规则走：王往中间、车在通路兵后面，不去算复杂的变化（${A('p-clock', '时间紧张书签', '').zh}）。`,
        `Ahead in an ending, he often has no counterplay left, so <b>time is on your side</b>. Put the king and pieces on their best squares first, then create a second weakness on the other side. Rush the pawn and it gets picked off; trade off all the pawns and it’s often a draw.<br>Short of time, follow the rules even more: king to the center, rook behind the passer, no complicated lines (${A('p-clock', '', 'time-trouble bookmark').en}).`) },
      links([['eg-multi', '多子残局：第二个弱点', 'Endings with several pieces: the second weakness'], ['p-win', '书签：领先了怎么赢下来', 'Bookmark: winning a won position']]),

      { t: 'tip', html: Z('练习方法：每次下完一盘进了残局的棋，回头找<b>后换掉的那一步</b>，问三个问题：我的王第几步才走出来？有没有通路兵？车是积极的还是被动的？',
        'Practice: after every game that reached an ending, go back to <b>the move the queens came off</b> and ask: on which move did my king come out? Was there a passed pawn? Was my rook active or passive?') },
    ],
    fey: {
      ask: [Z('残局和中局最大的不同是什么？', 'What is the biggest difference between the ending and the middlegame?'), Z('残局书签的六步是什么？', 'What are the six steps of the endgame bookmark?'), Z('车残局里车为什么要在通路兵后面？', 'In rook endings, why does the rook belong behind the passed pawn?')],
      check: [Z('王从要保护的变成最强的子之一；每个兵都可能变后；错一步常常没有回头路', 'The king becomes a strong piece; every pawn might queen; one mistake is often final'), Z('先算再换 → 王到中间 → 通路兵 → 车积极 → 用规则 → 领先不急', 'Calculate before trading → king to the center → passed pawn → active rooks → rules → don’t hurry'), Z('在后面时兵走得越远车管得越多；在前面时车越来越没地方去', 'Behind, the rook covers more as the pawn advances; in front, it runs out of room')],
      listener: [Z('用“球赛最后几分钟守门员也冲上去”讲给爸爸：为什么残局里王要出来？', 'Explain with “the goalkeeper joins the attack in the last minutes”: why does the king come out in the ending?')],
    },
    cards: [
      [Z('残局书签六步？', 'The six endgame steps?'), Z('① 换进残局前先算 ② 王走到中间 ③ 找通路兵、推通路兵 ④ 车要积极：在通路兵后面、切断王 ⑤ 用规则：正方形、对王、关键格 ⑥ 领先不要急', '① calculate before trading in ② king to the center ③ find and push a passed pawn ④ active rooks: behind passers, cut off the king ⑤ rules: square, opposition, key squares ⑥ don’t hurry when ahead')],
      [Z('王兵对王，王先走还是兵先走？', 'King and pawn vs king: king first or pawn first?'), Z('王先走到兵的前面，抢关键格；兵留着当换回合的一步。', 'King first, in front of the pawn toward the key squares; keep the pawn move to gain a tempo.')],
    ],
  };
  (window.MAP_WHY = window.MAP_WHY || {})['p-end'] = [Z('残局里王是强子', 'In the ending the king is strong'), Z('车在通路兵后面', 'Rooks behind passed pawns'), Z('换进兵残局前先算', 'Calculate before entering a pawn ending')];
})();
