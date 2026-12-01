/* 课程内容。
 * 块类型：
 *  h        小标题                      {t:'h', text}
 *  p        段落（可含 HTML）            {t:'p', html}
 *  plain    “大白话”比喻框               {t:'plain', html}
 *  key      “记住”要点框                 {t:'key', html}
 *  tip      “实战提醒”（给 1600 分棋手） {t:'tip', html}
 *  board    棋盘例子（可一步步播放）      {t:'board', title, fen, note, moves:[[san, 注释]], marks:{g:[],r:[],b:[]}, arrows:['e2e4'], flip}
 *  quiz     走一步的小测验               {t:'quiz', title, fen, prompt, answers:['Kd5'] | 'kpk', ok, hint, marks}
 *  practice 和“完美防守/进攻”的电脑练习（仅限王兵对王） {t:'practice', title, fen, you:'w'|'b', goal:'win'|'draw', note}
 *  choice   选择题                       {t:'choice', q, options:[], answer, explain, fen?}
 */
window.LESSONS = {
  /* ======================= 入门 ======================= */
  notation: {
    title: '怎样看棋谱和符号',
    oneLine: '棋谱就是“棋子字母 + 目标格子”。学会它，书上的每一步你都能在棋盘上摆出来。',
    blocks: [
      { t: 'h', text: '1. 每个格子都有名字' },
      { t: 'p', html: '棋盘竖着的 8 条线叫<b>直线</b>（也叫列），用字母 <b>a–h</b> 表示，从白方的左手边开始数；横着的 8 条线叫<b>横线</b>（也叫行），用数字 <b>1–8</b> 表示，白方在 1、2 横线，黑方在 7、8 横线。直线字母 + 横线数字 = 格子名字，例如 <b>e4</b>。' },
      { t: 'plain', html: '就像电影院座位：“e 列 4 排”。棋盘四边都印着字母和数字，找不到就看边上。' },
      { t: 'h', text: '2. 棋子用一个大写字母表示' },
      { t: 'p', html: '<table class="tbl"><tr><th>字母</th><th>棋子</th><th>大约价值</th></tr><tr><td>K</td><td>王 King</td><td>无价（残局里约等于 3–4 个兵的战斗力）</td></tr><tr><td>Q</td><td>后 Queen</td><td>9</td></tr><tr><td>R</td><td>车 Rook</td><td>5</td></tr><tr><td>B</td><td>象 Bishop</td><td>3</td></tr><tr><td>N</td><td>马 Knight</td><td>3</td></tr><tr><td>（不写）</td><td>兵 Pawn</td><td>1</td></tr></table>兵不写字母：只写 <b>e4</b> 就表示“兵走到 e4”。' },
      { t: 'h', text: '3. 一步棋怎么写' },
      { t: 'p', html: '<b>Nf3</b> = 马走到 f3；<b>Bxb5</b> = 象吃掉 b5 上的子（x 表示吃）；<b>exd5</b> = e 线的兵吃掉 d5 的子；<b>O-O</b> = 短易位，<b>O-O-O</b> = 长易位；<b>e8=Q</b> = 兵升变成后。<br>前面的数字是回合数：<b>1.e4 e5</b> 表示第 1 回合白走 e4、黑走 e5。只写黑方的一步时用省略号：<b>1...e5</b>。' },
      {
        t: 'board', title: '跟着棋谱摆一遍', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        note: '这是开局的标准摆法。点 ▶ 一步一步看，每一步下面都有“这一步的写法是什么意思”。',
        moves: [
          ['e4', '“e4”没有字母 → 是兵。白方 e 线的兵走到 e4（第一步兵可以走两格）。'],
          ['e5', '黑方的 e 兵走到 e5。'],
          ['Nf3', 'N = 马。马走到 f3，同时攻击 e5 兵。'],
          ['Nc6', '黑马走到 c6，保护 e5 兵。'],
          ['Bb5', 'B = 象。白象走到 b5。'],
          ['a6', '黑方 a 兵走一格到 a6，赶象。'],
          ['Ba4', '象退到 a4。'],
          ['Nf6', '黑马走到 f6。'],
          ['O-O', 'O-O = 短易位：王向 h 线车的方向走两格到 g1，车跳到王的另一边 f1。'],
        ],
      },
      { t: 'quiz', title: '小测验：摆出“1.Nf3”', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', prompt: '在右边棋盘上走出 <b>Nf3</b>：先点一下要走的棋子，再点目标格。', answers: ['Nf3'], ok: '对！N 是马，f3 是目标格。', hint: 'N 是马。白方的马在 b1 和 g1，哪一个能跳到 f3？' },
      { t: 'h', text: '4. 书里常用的符号' },
      { t: 'p', html: '<table class="tbl"><tr><td><b>+</b></td><td>将军</td><td><b>#</b></td><td>将杀（赢了）</td></tr><tr><td><b>++</b></td><td>双将</td><td><b>=</b></td><td>局面均势</td></tr><tr><td><b>!</b></td><td>好棋</td><td><b>!!</b></td><td>妙着（很难想到）</td></tr><tr><td><b>?</b></td><td>软着、错误</td><td><b>??</b></td><td>大错</td></tr><tr><td><b>!?</b></td><td>值得注意的着法</td><td><b>?!</b></td><td>有疑问的着法</td></tr><tr><td><b>±</b></td><td>白方稍优</td><td><b>∓</b></td><td>黑方稍优</td></tr><tr><td><b>+−</b></td><td>白方胜势</td><td><b>−+</b></td><td>黑方胜势</td></tr></table>' },
      { t: 'choice', q: '“Rxe7+” 是什么意思？', options: ['马吃掉 e7 的子，并将军', '车吃掉 e7 的子，并将军', '车走到 e7，将杀'], answer: 1, explain: 'R = 车，x = 吃，e7 = 目标格，+ = 将军。将杀要写 #。' },
    ],
  },

  howto: {
    title: '这套课程怎么用',
    oneLine: '每课都按“一句话 → 大白话 → 棋盘演示 → 记住 → 动手练”的顺序走。',
    blocks: [
      { t: 'p', html: '这套课程把《通向大师之路》第 5 册（战略）和第 6 册（残局）的重点拆成小课。每课的结构：' },
      { t: 'p', html: '<ol><li><b>一句话</b>：这一课到底在讲什么。</li><li><b>大白话</b>（米色框）：用生活里的比喻解释，不会下棋也能懂。</li><li><b>棋盘演示</b>：点左边的“棋盘卡片”，右边的大棋盘就会显示这个局面，用 ◀ ▶ 一步一步看，每一步都有解释。</li><li><b>记住</b>（绿色框）：必须背下来的规则。</li><li><b>实战提醒</b>（蓝色框）：1600 分左右最常犯的错。</li><li><b>小测验 / 实战练习</b>：自己在棋盘上走。王兵残局的练习对手是“完美电脑”：它是把所有王兵对王的局面都算过一遍的程序，永远不会犯错。</li></ol>' },
      { t: 'tip', html: '学习建议：每天只学 1 课，先把“记住”框里的话<b>用自己的话讲一遍</b>，再做练习。王兵残局一定要和电脑练到“闭着眼都能赢/守和”为止，后面的车兵残局、象兵残局全都建立在它上面。' },
      { t: 'p', html: '<span class="muted">说明：左侧目录对应原书目录。已经有内容的课可以点开；灰色的条目在等原书页面的照片，拍给我就能补上。现在的课程内容是按目录主题、用标准残局理论写的，所有局面和变化都用程序逐步校验过。</span>' },
    ],
  },

  /* ======================= 残局 · 第一章 ======================= */
  'e-active-king': {
    title: { zh: '残局知识：积极的王', en: "Endgame basics: the active king" },
    oneLine: { zh: '中局里王要躲起来，残局里王要冲出去，它是一个很强的进攻棋子。', en: "In the middlegame the king hides; in the endgame the king charges out. It becomes a strong attacking piece." },
    blocks: [
      { t: 'p', html: { zh: '一盘棋大致分三段：<b>开局</b>（出子）→ <b>中局</b>（大部分子还在，互相攻杀）→ <b>残局</b>（子换得差不多了，通常只剩王、兵和一两个子）。', en: "A game has roughly three stages: <b>the opening</b> (develop your pieces) → <b>the middlegame</b> (most pieces still on the board, both sides attacking) → <b>the endgame</b> (most pieces traded off; usually only kings, pawns and one or two pieces are left)." } },
      { t: 'plain', html: { zh: '中局像打仗时的“总司令”：棋盘上到处是敌人的后和车，司令出门就会被打，所以要躲在易位后的城堡里。<br>到了残局，敌人的后和车都没了，危险基本消失，这时司令就该亲自上阵：王每步只能走一格，但它<b>能走所有方向、能吃子、能保护兵</b>，相当于一个小号的后。', en: "In the middlegame the king is like the “commander-in-chief” in a war: enemy queens and rooks are everywhere, and if the commander steps outside he gets shot, so he hides in the castle he built by castling.<br>In the endgame the enemy queens and rooks are gone and the danger is mostly over, so now the commander should go fight himself. The king moves only one square at a time, but it <b>can move in every direction, capture, and protect pawns</b> — it is like a small queen." } },
      {
        t: 'board', title: { zh: '角落的王 vs 中心的王（角落）', en: "King in the corner vs king in the center (corner)" }, fen: '8/8/8/8/8/8/8/K7 w - - 0 1',
        note: { zh: '王在 a1 角落：只能控制 3 个格子（绿色）。', en: "King on a1 in the corner: it controls only 3 squares (green)." }, marks: { g: ['a2', 'b1', 'b2'] },
      },
      {
        t: 'board', title: { zh: '角落的王 vs 中心的王（中心）', en: "King in the corner vs king in the center (center)" }, fen: '8/8/8/8/4K3/8/8/8 w - - 0 1',
        note: { zh: '王在 e4 中心：控制 8 个格子，而且离棋盘任何地方都只有 3–4 步。', en: "King on e4 in the center: it controls 8 squares, and it is only 3–4 moves from anywhere on the board." }, marks: { g: ['d3', 'e3', 'f3', 'd4', 'f4', 'd5', 'e5', 'f5'] },
      },
      { t: 'key', html: { zh: '进入残局的第一件事：<b>把王走向中心</b>，或者走向“要战斗的地方”（对方的兵、自己的通路兵旁边）。王越靠近战场，越有用。', en: "The first thing to do when the endgame starts: <b>bring your king to the center</b>, or to “where the fight is” (next to the enemy pawns, or next to your own passed pawn). The closer the king is to the battle, the more useful it is." } },
      { t: 'h', text: { zh: '经典例子：会“走斜线”的王（列蒂的著名排局）', en: "Classic example: the king that walks diagonally (Réti's famous study)" } },
      { t: 'p', html: { zh: '白方的王在 h8 角落，看上去离两个兵都很远：黑兵 h5 跑向 h1，白兵 c6 要被黑王吃掉。似乎白方必输——但白王能<b>同时做两件事</b>。', en: "The white king is in the h8 corner and looks far from both pawns: the black h5 pawn is running to h1, and the white c6 pawn is about to be eaten by the black king. White seems lost — but the white king can <b>do two jobs at once</b>." } },
      { t: 'plain', html: { zh: '王走斜线和走直线一样快：从 h8 走到 h4 要 4 步，走“之”字形斜线也是 4 步。所以王可以斜着走，<b>一边追黑兵，一边靠近自己的兵</b>，一次走路，两个目标。', en: "A king walking diagonally is just as fast as walking straight: from h8 to h4 takes 4 moves, and a zig-zag diagonal route also takes 4 moves. So the king can walk diagonally, <b>chasing the black pawn while also getting closer to its own pawn</b> — one walk, two goals." } },
      {
        t: 'board', title: { zh: '列蒂排局：白先和棋', en: "Réti study: White to move and draw" }, fen: '7K/8/k1P5/7p/8/8/8/8 w - - 0 1',
        note: { zh: '白先。白王看起来追不上 h 兵，也帮不了 c 兵。', en: "White to move. The white king seems unable to catch the h-pawn or to help the c-pawn." },
        moves: [
          ['Kg7', { zh: '王先往斜线走。它仍然在追 h 兵（离 h 线越来越近）。', en: "The king starts walking diagonally. It is still chasing the h-pawn (getting closer to the h-file)." }],
          ['h4', { zh: '黑兵往前跑。', en: "The black pawn runs forward." }],
          ['Kf6', { zh: '继续斜走：既靠近 h 兵，也靠近 c6 兵。', en: "Keep going diagonally: closer to the h-pawn and closer to the c6 pawn at the same time." }],
          ['Kb6', { zh: '黑王去吃 c6 兵。', en: "The black king goes to eat the c6 pawn." }],
          ['Ke5', { zh: '关键！现在白王有两个选择：如果黑王吃掉 c6，白王就转身去 f4 追上 h 兵；如果黑方继续推 h 兵，白王就去 d6 保护 c 兵升变。', en: "Key move! Now the white king has two choices: if the black king takes c6, the white king turns to f4 and catches the h-pawn; if Black keeps pushing the h-pawn, the white king goes to d6 to protect the c-pawn as it promotes." }],
          ['h3', { zh: '黑方选择继续推兵。', en: "Black chooses to keep pushing the pawn." }],
          ['Kd6', { zh: '白王赶到 c 兵旁边。', en: "The white king arrives next to the c-pawn." }],
          ['h2', ''],
          ['c7', { zh: 'c 兵前进，有王保护。', en: "The c-pawn moves forward, protected by its king." }],
          ['Kb7', ''],
          ['Kd7', { zh: '保护 c7 兵和升变格 c8。', en: "Protects the c7 pawn and the promotion square c8." }],
          ['h1=Q', { zh: '黑兵升变成后……', en: "The black pawn promotes to a queen…" }],
          ['c8=Q+', { zh: '白兵也升变成后，双方各有一后，和棋。白王用一次斜线行军救回了“必输”的棋。', en: "The white pawn promotes to a queen too. Each side has one queen: a draw. With one diagonal march the white king saved a “lost” position." }],
        ],
      },
      { t: 'tip', html: { zh: '1600 分常见的毛病：换到残局后，王还待在 g1 不动，结果对方的王先冲到中心，一个一个吃兵。<b>每次换后之后，问自己：“我的王该去哪里？”</b>', en: "A common habit at 1600: after trading into an endgame, the king just sits on g1, and the opponent's king rushes to the center first and eats the pawns one by one. <b>Every time the queens come off, ask yourself: “Where should my king go?”</b>" } },
      { t: 'choice', q: { zh: '残局里，王最好待在哪里？', en: "In the endgame, where is the best place for the king?" }, options: [{ zh: '躲在角落里，最安全', en: "Hiding in the corner, where it's safest" }, { zh: '靠近中心或战斗发生的地方', en: "Near the center, or near where the fight is happening" }, { zh: '站在自己的兵后面不动', en: "Standing still behind its own pawns" }], answer: 1, explain: { zh: '残局里危险少了，王是重要的战斗力量。中心的王控制格子最多，到哪里都快。', en: "In the endgame there is less danger, and the king is an important fighting piece. A king in the center controls the most squares and can get anywhere quickly." } },
    ],
  },

  'e-passed': {
    title: { zh: '通路兵', en: "Passed pawns" },
    oneLine: { zh: '前面没有对方的兵能挡它或吃它的兵，叫通路兵，它是残局里最大的财富。', en: "A pawn with no enemy pawn in front of it that can block it or capture it is called a passed pawn. It is the biggest treasure in the endgame." },
    blocks: [
      { t: 'p', html: { zh: '<b>通路兵</b>：在这个兵前进的路上，<b>本直线和左右相邻两条直线</b>上，都没有对方的兵。也就是说：没有敌兵挡在它前面，也没有敌兵能在它前进时把它吃掉。', en: "<b>Passed pawn</b>: on the path this pawn will walk, there are no enemy pawns <b>on its own file or on the two files next to it</b>. In other words: no enemy pawn stands in front of it, and no enemy pawn can capture it as it moves forward." } },
      { t: 'plain', html: { zh: '把兵想成要回家的小孩，“家”就是对方底线（到了就能变成后）。普通的兵路上有“拦路的人”（对面的兵）。通路兵的路上一个拦路的人都没有，只要没人用棋子去追它，它就能一路走回家。', en: "Think of the pawn as a child walking home; “home” is the opponent's back rank (once it gets there it can become a queen). An ordinary pawn has “people blocking the road” (the pawns across from it). A passed pawn has nobody blocking its road at all — as long as no piece chases it, it can walk all the way home." } },
      {
        t: 'board', title: { zh: '找出通路兵', en: "Find the passed pawn" }, fen: '6k1/5ppp/8/P7/8/8/5PPP/6K1 w - - 0 1',
        note: { zh: 'a5 兵（绿色）是通路兵：a 线和 b 线上都没有黑兵。它的升变之路是蓝色格子。f/g/h 三个兵互相顶住，都不是通路兵。', en: "The a5 pawn (green) is a passed pawn: there are no black pawns on the a-file or the b-file. Its road to promotion is the blue squares. The f/g/h pawns block each other, so none of them is a passed pawn." },
        marks: { g: ['a5'], b: ['a6', 'a7', 'a8'] }, arrows: ['a5a8'],
        moves: [
          ['a6', { zh: '通路兵向前。', en: "The passed pawn moves forward." }],
          ['Kf8', { zh: '黑王必须去追它，于是离开了自己的兵。', en: "The black king has to chase it, so it leaves its own pawns." }],
          ['a7', ''],
          ['Ke7', { zh: '黑王追不上了。', en: "The black king can't catch it." }],
          ['a8=Q', { zh: '升变成后。黑王离得太远：这就是“正方形法则”，后面一课会教你一眼算出来。', en: "It promotes to a queen. The black king is too far away: this is the “rule of the square”, and a later lesson will teach you to see it at a glance." }],
        ],
      },
      { t: 'key', html: { zh: '通路兵的三个用处：<br>① 它自己可能升变成后；<br>② 就算升不了变，对方也得派一个子（经常是王）专门看住它，<b>等于牵制住对方一个子</b>；<br>③ 它越往前走越危险，对方越难受。<br>谚语：“<b>通路兵必须向前推</b>。”', en: "Three uses of a passed pawn:<br>① It may promote to a queen by itself;<br>② Even if it can't promote, the opponent has to send a piece (often the king) just to watch it — <b>it ties down one enemy piece</b>;<br>③ The further it advances, the more dangerous it gets and the more uncomfortable the opponent feels.<br>The saying goes: “<b>Passed pawns must be pushed</b>.”" } },
      { t: 'choice', q: { zh: '下面局面中，白方哪个兵是通路兵？', en: "In the position below, which white pawn is a passed pawn?" }, fen: '6k1/5ppp/1p6/3P4/P7/8/6PP/6K1 w - - 0 1', options: [{ zh: 'a4 兵', en: "The a4 pawn" }, { zh: 'd5 兵', en: "The d5 pawn" }, { zh: 'g2 兵', en: "The g2 pawn" }], answer: 1, explain: { zh: 'd5：c、d、e 三条直线上都没有黑兵，所以是通路兵。a4 不是，因为 b6 的黑兵在它旁边那条线上，a4 走到 a5 时会被 b6 兵吃掉。g2 前面有黑兵挡着。', en: "d5: there are no black pawns on the c, d or e files, so it is a passed pawn. a4 is not, because the black pawn on b6 is on the file next to it — when a4 moves to a5, the b6 pawn can capture it. g2 has a black pawn in front of it blocking the way." } },
      { t: 'tip', html: { zh: '计算兵残局时，先数一数：<b>谁有通路兵？谁的通路兵离升变格更近？</b>这一步往往就能决定胜负。', en: "When working out a pawn endgame, start by counting: <b>Who has a passed pawn? Whose passed pawn is closer to its promotion square?</b> This step alone often decides the game." } },
    ],
  },

  'e-zugzwang': {
    title: { zh: '楚茨文克（被迫走棋）', en: "Zugzwang (forced to move)" },
    oneLine: { zh: '有时候“轮到你走”反而是坏事：随便走哪一步都会让局面变坏，这叫楚茨文克。', en: "Sometimes “it's your move” is actually bad news: every move you make makes your position worse. This is called zugzwang." },
    blocks: [
      { t: 'p', html: { zh: '<b>楚茨文克</b>（Zugzwang，德语“被迫走棋”）：轮到某一方走棋，但他<b>每一步都会让自己的局面变差</b>。国际象棋不允许“跳过不走”，所以他只能硬着头皮走一步坏棋。', en: "<b>Zugzwang</b> (German for “compulsion to move”): it is one side's turn, but <b>every move makes their own position worse</b>. Chess doesn't allow you to “skip a turn”, so they have no choice but to play a bad move." } },
      { t: 'plain', html: { zh: '像两个人在窄桥上对峙，谁先动一下谁就掉下去。如果规则允许“原地不动”，两个人都会选择不动；可是象棋规则规定<b>必须走</b>，所以轮到谁，谁就倒霉。', en: "Like two people facing each other on a narrow bridge: whoever moves first falls off. If the rules allowed “standing still”, both would stand still; but the rules of chess say you <b>must move</b>, so whoever's turn it is, loses out." } },
      {
        t: 'board', title: { zh: '互相楚茨文克：白先，白输', en: "Mutual zugzwang: White to move, White loses" }, fen: '8/8/8/2Kp4/3Pk3/8/8/8 w - - 0 1',
        note: { zh: '两个王都站在对方兵的旁边。白王 c5 保护 d4、攻击 d5；黑王 e4 保护 d5、攻击 d4。现在谁走都不舒服。', en: "Both kings stand next to the enemy pawn. The white king on c5 protects d4 and attacks d5; the black king on e4 protects d5 and attacks d4. Whoever has to move is in trouble." },
        marks: { r: ['d4', 'd5'] },
        moves: [
          ['Kb5', { zh: '白王想“随便走一步等着”，但只要它离开 c5，就保护不了 d4 了。（c4 被 d5 兵控制，不能去。）', en: "The white king wants to “make any move and wait”, but as soon as it leaves c5 it can no longer protect d4. (c4 is controlled by the d5 pawn, so it can't go there.)" }],
          ['Kxd4', { zh: '黑王吃掉 d4 兵。黑方的 d 兵变成通路兵，而且有王保护，黑方赢定了。', en: "The black king eats the d4 pawn. Black's d-pawn is now a passed pawn protected by its king, and Black will surely win." }],
        ],
      },
      {
        t: 'board', title: { zh: '同一个局面：黑先，黑输', en: "Same position: Black to move, Black loses" }, fen: '8/8/8/2Kp4/3Pk3/8/8/8 b - - 0 1',
        note: { zh: '完全一样的位置，只是轮到黑方走。黑王也找不到一个既能保护 d5、又合法的格子（e5 被 d4 兵控制）。', en: "Exactly the same position, only now it's Black's turn. The black king also can't find a legal square that still protects d5 (e5 is controlled by the d4 pawn)." },
        marks: { r: ['d4', 'd5'] },
        moves: [
          ['Kf3', { zh: '黑王只好离开。', en: "The black king has to step away." }],
          ['Kxd5', { zh: '白王吃 d5，变成王兵对王。白王在兵前面，白方必胜。', en: "The white king takes d5, and it becomes king and pawn vs king. The white king is in front of its pawn, so White wins." }],
        ],
      },
      { t: 'key', html: { zh: '在兵残局里，“<b>多出一步闲着</b>”（一个可以随便走、又不损坏局面的兵步或王步）常常决定胜负：谁手里有闲着，谁就能把对方逼进楚茨文克。后面学到的“对王”“三角形等着”“储存等着”，本质上都是在争夺这一步。', en: "In pawn endgames, “<b>one extra spare move</b>” (a pawn or king move you can make without spoiling your position) often decides the game: whoever has the spare move can push the opponent into zugzwang. The “opposition”, “triangulation” and “saving a tempo” you will learn later are all, at heart, fights over this one move." } },
      { t: 'choice', q: { zh: '“楚茨文克”指的是：', en: "“Zugzwang” means:" }, options: [{ zh: '被将军了，必须应将', en: "You are in check and must get out of it" }, { zh: '轮到你走，可是走哪一步都会变坏', en: "It's your move, but every move makes things worse" }, { zh: '无路可走又没被将军，算和棋', en: "You have no legal moves and are not in check, so it's a draw" }], answer: 1, explain: { zh: '第一个是“将军”，第三个是“逼和”。楚茨文克的重点是：<b>不走最好，可必须走</b>。', en: "The first one is “check”, and the third one is “stalemate”. The point of zugzwang is: <b>it would be best not to move, but you have to</b>." } },
    ],
  },

  /* ======================= 残局 · 第二章 ======================= */
  'e-opposition': {
    title: { zh: '对王（王单兵对王·一）', en: "The opposition (king and pawn vs king, part 1)" },
    oneLine: { zh: '两个王面对面、中间隔一格时，不用走棋的一方占便宜，这叫“占有对王”。', en: "When the two kings face each other with one square between them, the side that does NOT have to move has the advantage. This is called “having the opposition”." },
    blocks: [
      { t: 'p', html: { zh: '王单兵对王（一方只有王和一个兵，另一方只有王）是所有残局的地基。能不能赢，几乎全看<b>两个王的位置</b>，而判断王的位置，第一个工具就是<b>对王</b>。', en: "King and pawn vs king (one side has only a king and one pawn, the other side only a king) is the foundation of all endgames. Whether you can win depends almost entirely on <b>where the two kings stand</b>, and the first tool for judging the kings' positions is <b>the opposition</b>." } },
      {
        t: 'board', title: { zh: '什么是对王', en: "What is the opposition?" }, fen: '8/8/4k3/8/4K3/8/8/8 w - - 0 1',
        note: { zh: '两个王在同一条直线上，中间只隔一格（e5，红色）。两个王都不能踩进对方王旁边的格子，所以 e5 谁都去不了。现在轮到白走，那么<b>黑方占有对王</b>：白王只能往旁边让开，黑王就可以前进。', en: "The two kings are on the same file with exactly one square between them (e5, red). Neither king may step onto a square next to the other king, so neither can go to e5. It is White's turn now, so <b>Black has the opposition</b>: the white king has to step aside, and then the black king can move forward." },
        marks: { r: ['e5'] },
      },
      { t: 'plain', html: { zh: '两个人在狭窄的走廊里面对面，中间空一步的距离。<b>谁先动，谁就得往旁边让</b>。所以“对王”的意思是：<b>形成面对面、并且让对方先走</b>。', en: "Two people face each other in a narrow hallway, one step apart. <b>Whoever moves first has to step aside</b>. So “the opposition” means: <b>stand face to face, and make the other side move first</b>." } },
      { t: 'key', html: { zh: '<b>占有对王</b> = 两个王面对面（同一直线或横线，中间隔一格），并且<b>轮到对方走棋</b>。<br>进攻方占有对王 → 能把王往前挤；防守方占有对王 → 能把对方王挡在外面。', en: "<b>Having the opposition</b> = the two kings face each other (on the same file or rank, one square apart) and <b>it is the opponent's turn to move</b>.<br>If the attacker has the opposition → he can push his king forward; if the defender has the opposition → he can keep the enemy king out." } },
      { t: 'h', text: { zh: '防守方：用对王守和', en: "The defender: drawing with the opposition" } },
      {
        t: 'board', title: { zh: '黑先：黑方用对王守和', en: "Black to move: Black draws with the opposition" }, fen: '8/8/4k3/8/8/4K3/4P3/8 b - - 0 1',
        note: { zh: '白王 e3、兵 e2；黑王 e6。轮到黑走，黑方立刻抢对王。', en: "White king e3, pawn e2; black king e6. Black to move, and Black grabs the opposition at once." },
        moves: [
          ['Ke5', { zh: '抢对王！两王面对面（e3–e5），轮到白走。', en: "Take the opposition! The kings face each other (e3–e5), and it's White's turn." }],
          ['Kd3', { zh: '白王想从旁边绕过去……', en: "The white king tries to go around from the side…" }],
          ['Kd5', { zh: '黑王马上跟过去，再次形成对王。', en: "The black king follows right away and takes the opposition again." }],
          ['e4+', { zh: '白方只好用兵来“换一个回合”，兵将军。', en: "White has to use a pawn move to “change whose turn it is”: the pawn gives check." }],
          ['Ke5', { zh: '规则一：被兵将军时，王走到<b>兵的正前方</b>。', en: "Rule 1: when a pawn checks you, put your king <b>directly in front of the pawn</b>." }],
          ['Ke3', ''],
          ['Ke6', { zh: '规则二：白王后退时，黑王也<b>直着往后退</b>（不往旁边），准备下一步再抢对王。', en: "Rule 2: when the white king steps back, the black king also steps <b>straight back</b> (not to the side), ready to take the opposition again next move." }],
          ['Kf4', ''],
          ['Kf6', { zh: '又是对王。', en: "The opposition again." }],
          ['e5+', ''],
          ['Ke6', { zh: '还是站到兵的正前方。', en: "Again, stand directly in front of the pawn." }],
          ['Ke4', ''],
          ['Ke7', { zh: '直退。', en: "Straight back." }],
          ['Kf5', ''],
          ['Kf7', { zh: '对王。', en: "Opposition." }],
          ['e6+', ''],
          ['Ke7', { zh: '兵的正前方。', en: "Directly in front of the pawn." }],
          ['Ke5', ''],
          ['Ke8', { zh: '直退到底线，这一步非常关键（如果走 Kd8 或 Kf8 就会输）。', en: "Step straight back to the back rank. This move is very important (Kd8 or Kf8 would lose)." }],
          ['Kf6', ''],
          ['Kf8', { zh: '对王！', en: "Opposition!" }],
          ['e7+', ''],
          ['Ke8', ''],
          ['Ke6', { zh: '黑方无路可走、又没被将军：<b>逼和</b>。黑方守住了！', en: "Black has no legal move and is not in check: <b>stalemate</b>. Black has held the draw!" }],
        ],
      },
      { t: 'key', html: { zh: '防守方三句口诀：<br>① 能抢对王就抢对王；<br>② 被兵将军，就站到兵的正前方；<br>③ 对方王后退，你就直退，不要往旁边退。', en: "The defender's three rules:<br>① If you can take the opposition, take it;<br>② If a pawn checks you, stand directly in front of the pawn;<br>③ If the enemy king steps back, step straight back too — not to the side." } },
      { t: 'h', text: { zh: '进攻方：自己占有对王就能赢', en: "The attacker: win by having the opposition yourself" } },
      {
        t: 'board', title: { zh: '白先：白方占对王获胜', en: "White to move: White takes the opposition and wins" }, fen: '8/8/4k3/8/8/4K3/4P3/8 w - - 0 1',
        note: { zh: '同样的局面，这次轮到白走。白方先抢对王，结果就完全不同。', en: "Same position, but this time it's White's turn. White takes the opposition first, and the result is completely different." },
        moves: [
          ['Ke4', { zh: '白方抢到对王（e4–e6，轮到黑走）。', en: "White takes the opposition (e4–e6, Black to move)." }],
          ['Kd6', { zh: '黑王只能让开。', en: "The black king has to step aside." }],
          ['Kf5', { zh: '白王从另一边往前走（叫<b>迂回</b>）。', en: "The white king moves forward on the other side (this is called <b>outflanking</b>)." }],
          ['Ke7', ''],
          ['Ke5', { zh: '再次对王，又轮到黑走。', en: "The opposition again, and again it's Black's turn." }],
          ['Kf7', ''],
          ['Kd6', { zh: '白王走到第 6 横线，兵在它后面。到这里已经是必胜了。', en: "The white king reaches the 6th rank with its pawn behind it. This is already a sure win." }],
          ['Kf6', ''],
          ['e4', { zh: '现在才推兵。<b>先让王开路，兵再跟上</b>。', en: "Only now push the pawn. <b>The king clears the way first, the pawn follows</b>." }],
          ['Kf7', ''],
          ['e5', ''],
          ['Ke8', ''],
          ['Ke6', { zh: '王在兵的前面保护。', en: "The king protects from in front of the pawn." }],
          ['Kf8', ''],
          ['Kd7', { zh: '控制升变格 e8。', en: "Controls the promotion square e8." }],
          ['Kf7', ''],
          ['e6+', ''],
          ['Kf8', ''],
          ['e7+', ''],
          ['Kf7', ''],
          ['e8=Q+', { zh: '升变成功！', en: "Promotion!" }],
        ],
      },
      { t: 'key', html: { zh: '进攻方的核心：<b>王走在兵的前面开路</b>，用对王把对方王一步步挤开；兵留在后面当“闲着”，必要时走一步来改变谁先走。', en: "The attacker's key idea: <b>the king walks in front of the pawn to clear the way</b>, using the opposition to push the enemy king aside step by step; the pawn stays behind as a “spare move”, and moves when needed to change whose turn it is." } },
      { t: 'practice', title: { zh: '实战练习①：你执白，赢下来', en: "Practice ①: you play White — win it" }, fen: '8/8/4k3/8/8/4K3/4P3/8 w - - 0 1', you: 'w', goal: 'win', note: { zh: '对手是完美防守。如果你走了一步把赢棋变成和棋，程序会马上提醒你，可以悔棋重来。', en: "Your opponent defends perfectly. If you make a move that turns a win into a draw, the program will warn you right away and you can take it back and try again." } },
      { t: 'practice', title: { zh: '实战练习②：你执黑，守和', en: "Practice ②: you play Black — hold the draw" }, fen: '8/8/4k3/8/8/4K3/4P3/8 b - - 0 1', you: 'b', goal: 'draw', note: { zh: '对手是完美进攻。用三句口诀守住。', en: "Your opponent attacks perfectly. Use the three rules to hold." } },
      { t: 'tip', html: { zh: '实战里最常见的错误：进攻方<b>急着推兵</b>。兵一冲到前面，王落在后面，对方王一挡就是和棋。记住：<b>王先走，兵后走</b>。', en: "The most common mistake in real games: the attacker <b>rushes to push the pawn</b>. Once the pawn runs ahead and the king is left behind, the enemy king just blocks it and it's a draw. Remember: <b>king first, pawn second</b>." } },
    ],
  },

  'e-keysquares': {
    title: { zh: '关键格（王单兵对王·二）', en: "Key squares (king and pawn vs king, part 2)" },
    oneLine: { zh: '每个兵前面都有几个“关键格”，进攻方的王只要踩上去，不管谁先走都能赢。', en: "Every pawn has a few “key squares” in front of it. If the attacker's king steps onto one, it wins no matter whose turn it is." },
    blocks: [
      { t: 'p', html: { zh: '对王要一步步算，比较累。<b>关键格</b>是更快的办法：不用算到最后，只要看<b>进攻方的王能不能走到某几个格子</b>。', en: "Counting the opposition move by move is tiring. <b>Key squares</b> are a faster method: you don't need to calculate to the end, just check <b>whether the attacker's king can reach certain squares</b>." } },
      { t: 'plain', html: { zh: '把升变想成攻占一座城。城门前有 3 个“桥头堡”（关键格）。只要你的王站上任何一个桥头堡，城就一定能攻下来，后面的细节都是技术活。', en: "Think of promoting as capturing a city. In front of the city gate there are 3 “bridgeheads” (key squares). As soon as your king stands on any one of them, the city will surely fall; the rest is just technique." } },
      { t: 'key', html: { zh: '关键格怎么找（兵不在边线上时）：<br>① 兵在第 2、3、4 横线：关键格是<b>兵前方隔一格的那一行</b>的 3 个格子（本线 + 左右两线）。例：兵 e4 → d6、e6、f6。<br>② 兵过了河（第 5、6 横线）：再加上<b>紧挨着兵前面那一行</b>的 3 个格子。例：兵 e5 → d6、e6、f6、d7、e7、f7。<br>③ 进攻方的王占据任意一个关键格（并且兵不会马上被吃）→ <b>必胜</b>，与谁先走无关。', en: "How to find the key squares (when the pawn is not on the edge of the board):<br>① Pawn on the 2nd, 3rd or 4th rank: the key squares are the 3 squares <b>two ranks in front of the pawn</b> (its own file + the files on each side). Example: pawn e4 → d6, e6, f6.<br>② Pawn across the middle (5th or 6th rank): add the 3 squares <b>on the rank right in front of the pawn</b>. Example: pawn e5 → d6, e6, f6, d7, e7, f7.<br>③ If the attacker's king stands on any key square (and the pawn can't be captured right away) → <b>a sure win</b>, no matter who moves first." } },
      {
        t: 'board', title: { zh: '兵在 e4：关键格 d6、e6、f6', en: "Pawn on e4: key squares d6, e6, f6" }, fen: '8/8/8/8/4P3/8/8/4K3 w - - 0 1',
        note: { zh: '绿色的 3 个格子就是关键格。白王只要走到其中一个，白方就必胜。', en: "The 3 green squares are the key squares. As soon as the white king reaches one of them, White wins." }, marks: { g: ['d6', 'e6', 'f6'] },
      },
      {
        t: 'board', title: { zh: '兵在 e2：关键格 d4、e4、f4', en: "Pawn on e2: key squares d4, e4, f4" }, fen: '8/8/8/8/8/8/4P3/4K3 w - - 0 1',
        note: { zh: '兵还在后面时，关键格离兵也是“隔一行”：d4、e4、f4。兵越靠后，关键格越容易够到，但对方王也越容易回防。', en: "When the pawn is still far back, the key squares are also “one rank apart” from the pawn: d4, e4, f4. The further back the pawn, the easier the key squares are to reach — but also the easier it is for the enemy king to come back and defend." }, marks: { g: ['d4', 'e4', 'f4'] },
      },
      {
        t: 'board', title: { zh: '兵在 e5：关键格变成 6 个', en: "Pawn on e5: now there are 6 key squares" }, fen: '8/8/8/4P3/8/8/8/4K3 w - - 0 1',
        note: { zh: '兵过了第 4 横线后，紧挨着的 d6、e6、f6 和再往前的 d7、e7、f7 都是关键格。', en: "Once the pawn has passed the 4th rank, the squares right in front of it (d6, e6, f6) and the next row (d7, e7, f7) are all key squares." }, marks: { g: ['d6', 'e6', 'f6', 'd7', 'e7', 'f7'] },
      },
      { t: 'p', html: { zh: '这些规则我都用“完美电脑”逐个格子核对过：白王站在关键格上，黑王放在任何合法位置、不论谁先走，都是白胜（只要黑方不能立刻吃掉没有保护的兵）。', en: "I checked these rules square by square with a “perfect computer”: with the white king on a key square, the black king on any legal square, and either side to move, White always wins (as long as Black can't immediately capture an unprotected pawn)." } },
      { t: 'h', text: { zh: '关键格和对王的关系', en: "Key squares and the opposition" } },
      { t: 'p', html: { zh: '进攻方的目标：<b>把王送到关键格</b>。防守方的目标：<b>不让对方的王踏上关键格</b>，而防守的办法正是上一课学的对王。两课其实是一件事的两面。', en: "The attacker's goal: <b>get the king to a key square</b>. The defender's goal: <b>stop the enemy king from stepping onto a key square</b> — and the way to defend is exactly the opposition from the last lesson. The two lessons are really two sides of the same thing." } },
      { t: 'quiz', title: { zh: '小测验：一步踩上关键格', en: "Quiz: step onto a key square in one move" }, fen: '8/8/4k3/8/8/4K3/4P3/8 w - - 0 1', prompt: { zh: '白先。兵在 e2，关键格是 d4、e4、f4。走一步能赢的棋。', en: "White to move. The pawn is on e2, and the key squares are d4, e4, f4. Play one move that wins." }, answers: 'kpk', ok: { zh: '正确！白王已经站上了关键格，后面照着“王开路、兵跟上”的方法就能赢。', en: "Correct! The white king is already on a key square. From here, just follow “king clears the way, pawn follows” and you will win." }, hint: { zh: '白王 e3 离 d4、e4、f4 都只有一步。', en: "The white king on e3 is only one step from d4, e4 and f4." } },
      { t: 'tip', html: { zh: '实战用法：对方只剩王、你还有王和兵的时候，<b>先找关键格，再看谁的王先到</b>。如果你的王能先到，别犹豫，直接走过去；如果到不了，再看能不能用兵的“闲着”去抢对王。', en: "How to use it in a game: when the opponent has only a king and you have a king and a pawn, <b>first find the key squares, then see whose king gets there first</b>. If your king can get there first, don't hesitate — just walk there. If it can't, see if you can use a spare pawn move to win the opposition." } },
    ],
  },

  'e-square': {
    title: { zh: '正方形法则', en: "The rule of the square" },
    oneLine: { zh: '不用一步步数，画一个正方形就知道王追不追得上兵。', en: "No need to count move by move: draw a square and you'll know whether the king can catch the pawn." },
    blocks: [
      { t: 'p', html: { zh: '对方的王离得很远，你的兵直接往前冲，对方的王追得上吗？一步步数很容易数错。<b>正方形法则</b>让你一眼看出来。', en: "The enemy king is far away and your pawn just runs forward. Can the enemy king catch it? Counting move by move, it's easy to make a mistake. <b>The rule of the square</b> lets you see it at a glance." } },
      { t: 'key', html: { zh: '<b>画法</b>：从兵所在的格子到它的升变格画一条线，以这条线为一条边，向棋盘中间画出一个正方形。<br><b>判断</b>：如果轮到防守方走，而他的王<b>能走进这个正方形</b>（或已经在里面），就追得上；否则追不上。', en: "<b>How to draw it</b>: draw a line from the pawn's square to its promotion square. Using this line as one side, draw a square toward the middle of the board.<br><b>How to judge</b>: if it is the defender's turn and his king <b>can step into this square</b> (or is already inside it), he can catch the pawn; otherwise he can't." } },
      { t: 'plain', html: { zh: '兵每走一步，正方形就缩小一圈。王只要一直待在“缩小中的正方形”里，最后就会正好挡在兵前面。如果王一开始就在框外，它永远追不进来。', en: "Every time the pawn moves, the square shrinks by one row. As long as the king stays inside the “shrinking square”, it will end up right in front of the pawn. If the king starts outside the box, it can never get in." } },
      {
        t: 'board', title: { zh: '兵 h4 的正方形：黑先，追得上', en: "The square of the h4 pawn: Black to move, the king catches it" }, fen: '8/8/8/8/2k4P/8/8/K7 b - - 0 1',
        note: { zh: '兵 h4 到 h8 共 5 格，正方形是 d4–h4–h8–d8（蓝色）。黑王在 c4，正好在框外一步，但现在轮到黑走，可以走进去。', en: "From h4 to h8 is 5 squares, so the square is d4–h4–h8–d8 (blue). The black king on c4 is just one step outside the box, but it's Black's turn, so it can step in." },
        marks: { b: ['d4', 'e4', 'f4', 'g4', 'h4', 'd5', 'e5', 'f5', 'g5', 'h5', 'd6', 'e6', 'f6', 'g6', 'h6', 'd7', 'e7', 'f7', 'g7', 'h7', 'd8', 'e8', 'f8', 'g8', 'h8'] },
        moves: [
          ['Kd5', { zh: '黑王走进正方形。', en: "The black king steps into the square." }],
          ['h5', { zh: '兵走一步，正方形缩小成 e5–h8。', en: "The pawn moves one step, and the square shrinks to e5–h8." }],
          ['Ke6', { zh: '王仍然在新的正方形里。', en: "The king is still inside the new square." }],
          ['h6', ''],
          ['Kf7', ''],
          ['h7', ''],
          ['Kg7', ''],
          ['h8=Q+', ''],
          ['Kxh8', { zh: '追上了，和棋。', en: "Caught it — a draw." }],
        ],
      },
      {
        t: 'board', title: { zh: '同一局面：白先，追不上', en: "Same position: White to move, the king can't catch it" }, fen: '8/8/8/8/2k4P/8/8/K7 w - - 0 1',
        note: { zh: '轮到白走，兵先前进一步，正方形立刻缩成 e5–h8，黑王 c4 再也走不进去了。', en: "It's White's turn, so the pawn moves first and the square shrinks at once to e5–h8. The black king on c4 can no longer step into it." },
        marks: { b: ['e5', 'f5', 'g5', 'h5', 'e6', 'f6', 'g6', 'h6', 'e7', 'f7', 'g7', 'h7', 'e8', 'f8', 'g8', 'h8'] },
        moves: [
          ['h5', { zh: '正方形变成 e5–h8。', en: "The square becomes e5–h8." }],
          ['Kd5', { zh: '黑王差一步。', en: "The black king is one step short." }],
          ['h6', ''],
          ['Ke6', ''],
          ['h7', ''],
          ['Kf7', ''],
          ['h8=Q', { zh: '升变成功。', en: "Promotion." }],
        ],
      },
      { t: 'key', html: { zh: '<b>两个特别提醒</b>：<br>① 兵在第 2 横线时，第一步可以走两格，所以要<b>从第 3 横线开始画正方形</b>。<br>② 正方形法则只算“王和兵赛跑”。如果路上有别的棋子挡路，或者兵能被其他子吃掉，要另外算。', en: "<b>Two special reminders</b>:<br>① A pawn on the 2nd rank can move two squares on its first move, so <b>draw the square starting from the 3rd rank</b>.<br>② The rule of the square only counts a “race between king and pawn”. If other pieces are in the way, or the pawn can be captured by another piece, you need to calculate separately." } },
      { t: 'quiz', title: { zh: '小测验：黑先，追上它', en: "Quiz: Black to move — catch it" }, fen: '8/8/8/8/2k4P/8/8/K7 b - - 0 1', prompt: { zh: '轮到黑走。走一步，让黑王追得上 h 兵。', en: "Black to move. Play one move so that the black king can catch the h-pawn." }, answers: 'kpk', ok: { zh: '对！黑王走进了正方形。', en: "Right! The black king has stepped into the square." }, hint: { zh: '正方形是 d4–h4–h8–d8。黑王必须走进这个框里，而且要走进兵下一步之后还会在的那部分。', en: "The square is d4–h4–h8–d8. The black king must step into this box — and into the part that will still be inside the square after the pawn's next move." } },
      { t: 'tip', html: { zh: '实战中最常用的场景：计算“兵对兵赛跑”或者“要不要换成兵残局”时，先用正方形法则看一眼，能省掉大量计算，也能避免“以为追得上、结果差一步”的悲剧。', en: "The most common use in real games: when calculating a “pawn race”, or deciding “should I trade into a pawn endgame?”, take a quick look with the rule of the square first. It saves a lot of calculation and avoids the tragedy of “I thought I could catch it, but I was one step short.”" } },
    ],
  },

  'e-rookpawn': {
    title: { zh: '边线兵：守住角落最安全', en: "Rook pawns: the corner is the safest place to defend" },
    oneLine: { zh: 'a 兵或 h 兵最难赢：防守方的王只要钻进升变格的角落，通常就是和棋。', en: "An a-pawn or h-pawn is the hardest to win with: if the defending king gets into the corner of the promotion square, it is usually a draw." },
    blocks: [
      { t: 'p', html: { zh: '边线兵（a 线或 h 线的兵）比其他兵<b>弱得多</b>。原因：它只有一侧，进攻方的王没法从两边绕；而防守方的王躲进角落以后，进攻方很容易把对方<b>逼和</b>。', en: "A rook pawn (a pawn on the a-file or h-file) is <b>much weaker</b> than other pawns. Why: it has only one side, so the attacking king can't go around both ways; and once the defending king hides in the corner, it is very easy for the attacker to <b>stalemate</b> it by accident." } },
      { t: 'plain', html: { zh: '中间的兵像走在宽马路上，王可以从左边或右边护送它。边线兵是贴着墙走：墙那一侧没有路，对方的王往墙角一缩，你的王既挤不进去，又不能把它堵死，一堵死就是逼和。', en: "A pawn in the middle walks on a wide road, and the king can escort it from the left or the right. A rook pawn walks along a wall: there's no road on the wall side. The enemy king tucks itself into the corner, and your king can neither squeeze in nor box it in — boxing it in completely is stalemate." } },
      {
        t: 'board', title: { zh: '防守方的王在角落：和棋', en: "The defending king is in the corner: a draw" }, fen: '7k/8/6K1/7P/8/8/8/8 w - - 0 1',
        note: { zh: '白方王兵都很积极，但黑王已经在 h8 角落。不管白方怎么走都赢不了。', en: "White's king and pawn are both very active, but the black king is already in the h8 corner. Whatever White does, it can't win." },
        moves: [
          ['Kh6', { zh: '白王贴上去。', en: "The white king moves up close." }],
          ['Kg8', { zh: '黑王在 g8、h8 两格之间来回走。', en: "The black king shuffles back and forth between g8 and h8." }],
          ['Kg6', ''],
          ['Kh8', ''],
          ['h6', ''],
          ['Kg8', ''],
          ['h7+', ''],
          ['Kh8', ''],
          ['Kh6', { zh: '黑王无路可走，又没被将军：逼和。', en: "The black king has no legal move and is not in check: stalemate." }],
        ],
      },
      { t: 'key', html: { zh: '① 防守方：拿到边线兵残局时，<b>把王送到升变格所在的角落</b>（h 兵就去 h8，a 兵就去 a8），然后在角落里来回走，基本就是和棋。<br>② 进攻方：边线兵的关键格只有两个，比如 h 兵是 <b>g7 和 g8</b>（a 兵是 b7 和 b8）。你的王必须抢先站到那里，把对方的王挡在角落外面，才能赢。', en: "① The defender: in a rook-pawn endgame, <b>send your king to the corner of the promotion square</b> (h8 against an h-pawn, a8 against an a-pawn), then shuffle back and forth in the corner. It's basically a draw.<br>② The attacker: a rook pawn has only two key squares, for example <b>g7 and g8</b> for an h-pawn (b7 and b8 for an a-pawn). Your king must get there first and keep the enemy king out of the corner to win." } },
      {
        t: 'board', title: { zh: '进攻方抢到 g7：能赢', en: "The attacker gets to g7 first: a win" }, fen: '8/6K1/8/4k2P/8/8/8/8 w - - 0 1',
        note: { zh: '白王已经站在 g7，把黑王挡在 h8 角落外面，h 兵可以一路走到底。', en: "The white king already stands on g7, keeping the black king out of the h8 corner, so the h-pawn can walk all the way." },
        marks: { g: ['g7', 'g8'] },
        moves: [
          ['h6', ''],
          ['Kf5', ''],
          ['h7', ''],
          ['Kg5', ''],
          ['h8=Q', { zh: '升变成功。', en: "Promotion." }],
        ],
      },
      { t: 'practice', title: { zh: '实战练习：你执黑，躲进角落守和', en: "Practice: you play Black — hide in the corner and draw" }, fen: '8/8/8/5k2/8/8/P7/1K6 b - - 0 1', you: 'b', goal: 'draw', note: { zh: '白方有 a 兵。黑王要赶到 a8 角落（或者至少挡住 b7、b8）。', en: "White has an a-pawn. The black king must hurry to the a8 corner (or at least guard b7 and b8)." } },
      { t: 'tip', html: { zh: '这条规则在更复杂的残局里也非常有用：比如你少一个子，但能把局面变成“对方只剩边线兵 + 和兵颜色不对的象”，或者“只剩边线兵”，往往就能守和。<b>落后时，想办法把对方的好兵换掉，只留边线兵。</b>', en: "This rule is also very useful in more complicated endgames: for example, if you're a piece down but can reach a position where “the opponent has only a rook pawn plus a bishop of the wrong color for the pawn”, or “only a rook pawn”, you can often hold the draw. <b>When you're behind, try to trade off the opponent's good pawns and leave only a rook pawn.</b>" } },
    ],
  },

  'e-outside': {
    title: { zh: '外部通路兵的优势', en: "The power of an outside passed pawn" },
    oneLine: { zh: '离对方主力（尤其是王）很远的通路兵，可以当“诱饵”把对方的王引走。', en: "A passed pawn far away from the enemy's main forces (especially the king) can be used as “bait” to lure the enemy king away." },
    blocks: [
      { t: 'p', html: { zh: '<b>外部通路兵</b>：离其他兵很远、在棋盘边上那一侧的通路兵。它最大的用处不一定是升变，而是<b>把对方的王引开</b>。', en: "<b>Outside passed pawn</b>: a passed pawn far from the other pawns, out on the side of the board. Its biggest use is not always to promote, but to <b>lure the enemy king away</b>." } },
      { t: 'plain', html: { zh: '像足球里的“声东击西”：你在左路带球，对方的守门员不得不跑过去扑，右边的球门就空了。外部通路兵就是左路那个球，对方的王一扑过去，你的王就去另一边“进球”（吃兵）。', en: "Like a fake-out in soccer: you dribble down the left wing, the goalkeeper has to run over to stop you, and the goal on the right is left empty. The outside passed pawn is the ball on the left — as soon as the enemy king rushes over, your king goes to the other side to “score” (eat pawns)." } },
      {
        t: 'board', title: { zh: '诱饵战术', en: "The bait trick" }, fen: '8/6pp/3k4/8/P2K4/8/6PP/8 w - - 0 1',
        note: { zh: '兵的数量是 3 对 2，但真正的优势是白方的 a 兵是外部通路兵。黑方的两个兵在王翼，离 a 兵很远。', en: "In pawn count it's 3 vs 2, but White's real advantage is that the a-pawn is an outside passed pawn. Black's two pawns are on the kingside, far from the a-pawn." },
        marks: { g: ['a4'] },
        moves: [
          ['a5', { zh: '推外部通路兵。', en: "Push the outside passed pawn." }],
          ['Kc6', { zh: '黑王必须去追，否则 a 兵升变。', en: "The black king must chase it, or the a-pawn will promote." }],
          ['a6', ''],
          ['Kb6', ''],
          ['a7', ''],
          ['Kxa7', { zh: '黑王吃掉了 a 兵，可它现在在棋盘最左边。', en: "The black king eats the a-pawn, but now it is on the far left edge of the board." }],
          ['Ke5', { zh: '白王早就往另一边出发了。', en: "The white king has already set off for the other side." }],
          ['Kb6', ''],
          ['Ke6', { zh: '注意路线：f6、h6 被 g7 兵控制，g6 被 h7 兵控制，所以白王要从 f7 进去。', en: "Watch the route: f6 and h6 are controlled by the g7 pawn, and g6 by the h7 pawn, so the white king gets in through f7." }],
          ['Kc6', ''],
          ['Kf7', ''],
          ['Kd6', ''],
          ['Kxg7', { zh: '白王吃掉黑兵。', en: "The white king eats a black pawn." }],
          ['Ke6', ''],
          ['Kxh7', { zh: '黑方的兵全没了，白方剩下两个兵，轻松获胜。', en: "Black's pawns are all gone and White has two pawns left: an easy win." }],
        ],
      },
      { t: 'key', html: { zh: '兵残局判断法：如果双方兵数相等，但<b>你有外部通路兵、对方没有</b>，你通常占大优势。用它把对方王引开，你的王去吃对方另一侧的兵。', en: "How to judge a pawn endgame: if both sides have the same number of pawns but <b>you have an outside passed pawn and the opponent doesn't</b>, you usually have a big advantage. Use it to lure the enemy king away while your king eats the pawns on the other side." } },
      { t: 'choice', q: { zh: '外部通路兵最主要的作用常常是：', en: "The most important job of an outside passed pawn is often:" }, options: [{ zh: '自己一定能升变', en: "It is sure to promote by itself" }, { zh: '把对方的王引到远处，让自己的王去另一边吃兵', en: "To lure the enemy king far away, so your own king can eat pawns on the other side" }, { zh: '保护自己的王', en: "To protect your own king" }], answer: 1, explain: { zh: '就算它最后被吃掉，也已经完成了任务：它把对方的王引开了。', en: "Even if it gets captured in the end, it has already done its job: it lured the enemy king away." } },
      { t: 'tip', html: { zh: '中局准备换成残局时，数一数双方兵的分布：比如“后翼我 3 对 2、王翼 3 对 3”，那我能在后翼制造外部通路兵，这样的兵残局往往值得换。', en: "When you are about to trade from the middlegame into an endgame, count how the pawns are spread out: for example, “queenside I have 3 vs 2, kingside 3 vs 3” — then I can make an outside passed pawn on the queenside, and that pawn endgame is often worth trading into." } },
    ],
  },

  /* ======================= 战略 ======================= */
  's-bishops': {
    title: { zh: '好象和坏象', en: "Good bishop and bad bishop" },
    oneLine: { zh: '自己的兵站在和象同色的格子上，象就被自己人挡住了，这叫“坏象”。', en: "When your own pawns stand on squares of the same color as your bishop, the bishop is blocked by its own side. This is called a “bad bishop”." },
    blocks: [
      { t: 'p', html: { zh: '每方有两个象：一个只能走白格，一个只能走黑格。兵一旦固定在某种颜色的格子上，就会影响同色的象：', en: "Each side has two bishops: one can only move on light squares, the other only on dark squares. Once pawns get fixed on squares of one color, they affect the bishop of that color:" } },
      { t: 'key', html: { zh: '<b>坏象</b>：自己的（尤其是中心的、被固定住的）兵大多站在<b>和这个象同色</b>的格子上。象被自己的兵挡住，活动范围小。<br><b>好象</b>：自己的兵站在<b>和象不同色</b>的格子上，象的斜线是通的。', en: "<b>Bad bishop</b>: most of your own pawns (especially fixed central pawns) stand on squares of <b>the same color as this bishop</b>. The bishop is blocked by its own pawns and has little room.<br><b>Good bishop</b>: your pawns stand on squares of <b>the other color</b>, so the bishop's diagonals are open." } },
      { t: 'plain', html: { zh: '象像只能走某种颜色地砖的人。如果你家的家具（兵）全都摆在白色地砖上，那个只能走白砖的人在家里就寸步难行，这就是坏象。家具摆在黑砖上，他就畅通无阻，那是好象。', en: "A bishop is like a person who can only walk on tiles of one color. If all the furniture in your house (the pawns) is placed on the white tiles, the person who can only walk on white tiles can hardly move at all — that's a bad bishop. If the furniture is on the dark tiles, he can walk freely — that's a good bishop." } },
      {
        t: 'board', title: { zh: '法兰西防御：黑方的 c8 象是坏象', en: "French Defense: Black's c8 bishop is a bad bishop" }, fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        note: { zh: '从开局开始摆，看黑方的象是怎么变“坏”的。', en: "Start from the opening position and watch how Black's bishop turns “bad”." },
        moves: [
          ['e4', ''],
          ['e6', { zh: '黑兵走到 e6（白格）。', en: "The black pawn goes to e6 (a light square)." }],
          ['d4', ''],
          ['d5', { zh: '黑兵走到 d5（也是白格）。', en: "The black pawn goes to d5 (also a light square)." }],
          ['e5', { zh: '白兵推到 e5，中心被锁住了。现在黑方的 e6、d5 两个兵都固定在白格上，c8 的白格象被它们挡在里面，这就是坏象。', en: "White pushes the pawn to e5 and the center is locked. Now Black's e6 and d5 pawns are both fixed on light squares, and the light-squared bishop on c8 is shut in behind them. That's a bad bishop." }],
          ['b6', { zh: '黑方的典型对策：准备把坏象从另一条斜线调出来……', en: "Black's typical plan: get ready to bring the bad bishop out along a different diagonal…" }],
          ['Nf3', ''],
          ['Ba6', { zh: '……用它去换掉白方的好象。', en: "…and use it to trade off White's good bishop." }],
          ['Bxa6', ''],
          ['Nxa6', { zh: '坏象换掉了。黑方摆脱了一个长期的负担。', en: "The bad bishop has been traded off. Black got rid of a long-term burden." }],
        ],
      },
      { t: 'choice', q: { zh: '在上面的法兰西结构里（黑兵 d5、e6，白兵 d4、e5），黑方哪个象是坏象？', en: "In the French structure above (black pawns d5, e6; white pawns d4, e5), which black bishop is the bad bishop?" }, options: [{ zh: 'c8 的白格象', en: "The light-squared bishop on c8" }, { zh: 'f8 的黑格象', en: "The dark-squared bishop on f8" }], answer: 0, explain: { zh: '黑方被锁住的中心兵 d5、e6 都在白格上，所以白格象被挡住，是坏象。黑格象的斜线不受自己兵的影响。', en: "Black's locked central pawns d5 and e6 are both on light squares, so the light-squared bishop is blocked: it's the bad bishop. The dark-squared bishop's diagonals are not affected by its own pawns." } },
      {
        t: 'board', title: { zh: '残局里的好象对坏象', en: "Good bishop vs bad bishop in the endgame" }, fen: '8/4b3/3k4/1p1p1p2/1P1P1P2/3KB3/8/8 w - - 0 1',
        note: { zh: '白兵 b4、d4、f4 全在黑格，白方的黑格象被自己的兵挡住，是坏象，而且黑方的兵都在白格上，它什么也攻击不到。黑方的黑格象是好象：它可以攻击白方黑格上的兵（比如 b4），白方的象却只能被动保护。黑方占优（∓）。', en: "White's pawns on b4, d4 and f4 are all on dark squares, so White's dark-squared bishop is blocked by its own pawns — a bad bishop — and since Black's pawns are all on light squares, it can't attack anything. Black's dark-squared bishop is a good bishop: it can attack White's pawns on dark squares (b4, for example), while White's bishop can only defend passively. Black is better (∓)." },
        marks: { r: ['b4', 'd4', 'f4'], g: ['b5', 'd5', 'f5'] },
      },
      { t: 'key', html: { zh: '对付坏象的三种办法：<br>① <b>换掉它</b>（像法兰西里的 …b6、…Ba6）；<br>② <b>把它调到兵链外面</b>，让它从外面发挥作用（比如 c8 象经 d7–e8–h5）；<br>③ <b>改变兵的颜色</b>，用兵的突破（如 …c5、…f6）打开局面。<br>反过来：<b>自己的兵尽量放在和自己的象不同色的格子上</b>。', en: "Three ways to deal with a bad bishop:<br>① <b>Trade it off</b> (like …b6 and …Ba6 in the French);<br>② <b>Bring it outside the pawn chain</b> so it works from the outside (for example the c8 bishop via d7–e8–h5);<br>③ <b>Change the color of the pawns</b> with a pawn break (like …c5 or …f6) to open the position.<br>And the other way round: <b>put your own pawns on squares of the opposite color to your bishop</b>." } },
      { t: 'tip', html: { zh: '1600 分常见问题：随手把所有兵都推到和自己唯一剩下的象同色的格子上，进入残局才发现象成了“大兵”。<b>只剩一个象时，兵要放在它的反色格子上。</b>另外注意：坏象虽然进攻差，但常常是很好的防守者（能保护同色格上的兵），不要白白送掉。', en: "A common problem at 1600: carelessly pushing all your pawns onto squares the same color as your only remaining bishop, then finding in the endgame that the bishop has become a “big pawn”. <b>When you have only one bishop left, put your pawns on squares of the opposite color.</b> Also note: a bad bishop is poor at attacking but is often a very good defender (it can protect pawns on its own color), so don't just give it away." } },
    ],
  },

  's-files': {
    title: { zh: '开放直线和第七横线', en: "Open files and the seventh rank" },
    oneLine: { zh: '车需要“开放的路”：没有兵的直线就是车的高速公路，终点是对方的第七横线。', en: "Rooks need an “open road”: a file with no pawns is the rook's highway, and the destination is the opponent's seventh rank." },
    blocks: [
      { t: 'key', html: { zh: '<b>开放直线</b>：一条直线上<b>双方都没有兵</b>。<br><b>半开放直线</b>：只有对方的兵、没有自己的兵（对你来说是半开放的）。<br>车放在开放直线上最有力；放在半开放直线上，可以给对方那个兵施压。', en: "<b>Open file</b>: a file with <b>no pawns from either side</b>.<br><b>Half-open file</b>: only enemy pawns, none of your own (it is half-open for you).<br>A rook is strongest on an open file; on a half-open file it can put pressure on the enemy pawn there." } },
      { t: 'plain', html: { zh: '车像一辆大卡车，只能走直路。兵就是路障：有自己兵挡着的路，卡车开不出去。<b>开放直线</b>是一条没有任何路障的高速公路，卡车可以一路开进对方家里。', en: "A rook is like a big truck that can only drive in straight lines. Pawns are roadblocks: if your own pawn blocks the road, the truck can't get out. An <b>open file</b> is a highway with no roadblocks at all, and the truck can drive straight into the enemy's home." } },
      {
        t: 'board', title: { zh: '占领开放线，冲向第七横线', en: "Take the open file and charge to the seventh rank" }, fen: '2r3k1/pp3ppp/8/8/8/8/PP3PPP/3R2K1 w - - 0 1',
        note: { zh: 'c 线和 d 线都没有兵，是开放直线。白车已经在 d 线上，轮到白走。', en: "The c-file and the d-file have no pawns, so they are open files. The white rook is already on the d-file, and it's White's turn." },
        marks: { b: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8'] },
        moves: [
          ['Rd7', { zh: '车沿开放的 d 线冲到第七横线（对白方来说是对方的“次底线”）。它从侧面攻击 b7 和 f7 的兵，而这些兵还在原位，没法用兵互相保护。', en: "The rook charges down the open d-file to the seventh rank (for White, the opponent's “second-to-last rank”). It attacks the b7 and f7 pawns from the side, and since these pawns are still on their starting squares, they can't protect each other with pawns." }],
          ['b6', { zh: '黑方保住了 b 兵……', en: "Black saves the b-pawn…" }],
          ['Rxa7', { zh: '……但 a7 兵没人保护了，白车白吃一个兵。', en: "…but now nobody protects the a7 pawn, and the white rook wins a pawn for free." }],
        ],
      },
      { t: 'key', html: { zh: '<b>第七横线</b>（对黑方是第二横线，书中叫“次底线”）是车的最佳去处：<br>① 对方很多兵还在原位，车从侧面一个个吃；<br>② 对方的王常常被困在底线；<br>③ 两个车都上了第七横线（俗称“双猪”），威力巨大，常常直接杀王。', en: "<b>The seventh rank</b> (for Black it is the second rank; books call it the “second-to-last rank”) is the best place for a rook:<br>① Many enemy pawns are still on their starting squares, and the rook eats them one by one from the side;<br>② The enemy king is often trapped on the back rank;<br>③ With both rooks on the seventh rank (nicknamed “pigs on the seventh”), the power is huge and often mates the king directly." } },
      { t: 'choice', q: { zh: '一条直线上只有对方的兵、没有自己的兵，这条线对你来说是：', en: "A file that has only enemy pawns and none of your own is, for you:" }, options: [{ zh: '开放直线', en: "An open file" }, { zh: '半开放直线', en: "A half-open file" }, { zh: '封闭直线', en: "A closed file" }], answer: 1, explain: { zh: '半开放直线。你的车放在这里可以给对方那个兵施加压力（比如反复攻击一个落后兵）。', en: "A half-open file. Your rook placed here can put pressure on that enemy pawn (for example, attacking a backward pawn again and again)." } },
      { t: 'tip', html: { zh: '下棋时养成一个习惯：车出动之前先问“<b>哪条线会被打开？</b>”。车最好提前放在<b>将要被打开</b>的直线上，而不是等线开了再去抢。', en: "Build a habit when you play: before bringing out a rook, ask “<b>Which file will open up?</b>”. It is best to put the rook on the file that <b>is going to open</b> ahead of time, rather than rushing for it after it opens." } },
    ],
  },

  's-pawns': {
    title: { zh: '弱兵：孤兵、叠兵、落后兵', en: "Weak pawns: isolated, doubled and backward pawns" },
    oneLine: { zh: '不能被别的兵保护的兵是“弱兵”，对手会集中力量攻击它，也会占领它前面的格子。', en: "A pawn that can't be protected by another pawn is a “weak pawn”. The opponent will gang up to attack it, and will also occupy the square in front of it." },
    blocks: [
      { t: 'p', html: { zh: '兵只能向前走，不能后退，所以兵的结构一旦定下来就很难改变。有三种常见的“病兵”：', en: "Pawns can only move forward, never back, so once the pawn structure is set it is very hard to change. There are three common kinds of “sick pawns”:" } },
      { t: 'h', text: { zh: '1. 孤兵', en: "1. Isolated pawn" } },
      { t: 'p', html: { zh: '<b>孤兵</b>：左右两条相邻直线上都没有自己的兵。它永远得不到兵的保护，只能靠棋子来保护。', en: "<b>Isolated pawn</b>: there are no pawns of your own on either of the two neighboring files. It can never be protected by a pawn — only by pieces." } },
      {
        t: 'board', title: { zh: '孤立的 d4 兵', en: "The isolated d4 pawn" }, fen: 'r1bq1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQ1RK1 w - - 0 1',
        note: { zh: '白方 d4 兵（红色）是孤兵：c 线和 e 线上都没有白兵。它前面的 d5 格（绿色）永远不会被白兵攻击，是黑方棋子（尤其是马）的好位置。', en: "White's d4 pawn (red) is an isolated pawn: there are no white pawns on the c-file or the e-file. The d5 square in front of it (green) can never be attacked by a white pawn, so it's a great spot for Black's pieces (especially a knight)." },
        marks: { r: ['d4'], g: ['d5'] },
      },
      { t: 'plain', html: { zh: '孤兵像一个没有队友的士兵，只能靠“大人”（棋子）来保护。而它前面那个格子是一块“安全区”：对方的马跳进去，没有兵能把它赶走。', en: "An isolated pawn is like a soldier with no teammates: it can only be protected by the “grown-ups” (the pieces). And the square in front of it is a “safe zone”: if an enemy knight jumps in there, no pawn can chase it away." } },
      { t: 'key', html: { zh: '孤兵的两面性：<br>弱点：需要棋子保护；前面的格子成为对方的据点；进入残局时更弱。<br>优点（中局）：给自己的棋子更多空间，旁边的半开放线给车用，常常可以用来进攻。<br><b>拥有孤兵的一方要在中局主动出击；对付孤兵的一方要先封锁（占据它前面的格子），再换子进入残局。</b>', en: "The two faces of an isolated pawn:<br>Weaknesses: it needs pieces to protect it; the square in front becomes an outpost for the opponent; it gets weaker in the endgame.<br>Strengths (in the middlegame): it gives your pieces more space, the half-open files next to it are good for rooks, and it can often be used to attack.<br><b>The side with the isolated pawn should go on the attack in the middlegame; the side playing against it should first blockade it (occupy the square in front of it), then trade pieces and head for the endgame.</b>" } },
      { t: 'h', text: { zh: '2. 叠兵', en: "2. Doubled pawns" } },
      {
        t: 'board', title: { zh: 'c 线上的叠兵', en: "Doubled pawns on the c-file" }, fen: '4k3/ppp2ppp/8/8/8/2P5/P1P2PPP/4K3 w - - 0 1',
        note: { zh: '白方 c2、c3 两个兵站在同一条直线上（红色）：后面那个被前面那个挡住，两个兵也不能互相保护。', en: "White's c2 and c3 pawns stand on the same file (red): the back one is blocked by the front one, and the two pawns can't protect each other." },
        marks: { r: ['c2', 'c3'] },
      },
      { t: 'p', html: { zh: '<b>叠兵</b>：同一条直线上有两个自己的兵。它们的问题是不能互相保护、前进困难，在残局里经常“两个兵只顶一个兵用”。不过叠兵也常带来一条半开放线，有时并不算坏，要看具体局面。', en: "<b>Doubled pawns</b>: two of your own pawns on the same file. Their problems: they can't protect each other and they find it hard to advance; in the endgame, “two pawns often only count as one”. But doubled pawns also often bring a half-open file, so sometimes they aren't bad at all — it depends on the position." } },
      { t: 'h', text: { zh: '3. 落后兵', en: "3. Backward pawn" } },
      {
        t: 'board', title: { zh: '黑方的 d6 落后兵', en: "Black's backward pawn on d6" }, fen: '4k3/pp3ppp/3p4/4p3/4P3/8/PPP2PPP/4K3 w - - 0 1',
        note: { zh: '黑方 d6 兵（红色）：旁边的 e 兵已经走到 e5，c 线上没有兵，所以没有兵能保护 d6。它想前进到 d5，但 d5（绿色）被白方 e4 兵控制。d6 兵被“留在后面”，而 d5 成了白方棋子的据点。', en: "Black's d6 pawn (red): the e-pawn next to it has already gone to e5, and there's no pawn on the c-file, so no pawn can protect d6. It wants to advance to d5, but d5 (green) is controlled by White's e4 pawn. The d6 pawn is “left behind”, and d5 has become an outpost for White's pieces." },
        marks: { r: ['d6'], g: ['d5'] },
      },
      { t: 'key', html: { zh: '<b>落后兵</b>：相邻直线上的兵都已经走到它前面，它自己又不能安全地前进。它通常站在半开放线上，被对方的车正面攻击。<br><b>对付落后兵的口诀</b>：先<b>控制并占领它前面的格子</b>（让它永远动不了），再<b>用车在半开放线上攻击它</b>。', en: "<b>Backward pawn</b>: the pawns on the neighboring files have all moved ahead of it, and it can't safely advance itself. It usually stands on a half-open file and gets attacked head-on by the enemy rooks.<br><b>The rule against a backward pawn</b>: first <b>control and occupy the square in front of it</b> (so it can never move), then <b>attack it with rooks on the half-open file</b>." } },
      { t: 'choice', q: { zh: '下列哪种描述是“孤兵”？', en: "Which description is an “isolated pawn”?" }, options: [{ zh: '同一条直线上有两个自己的兵', en: "Two of your own pawns on the same file" }, { zh: '左右两条相邻直线上都没有自己的兵', en: "No pawns of your own on either of the two neighboring files" }, { zh: '相邻的兵都已经走在它前面，它不能安全前进', en: "The neighboring pawns have all moved ahead of it, and it can't safely advance" }], answer: 1, explain: { zh: '第一个是叠兵，第三个是落后兵。孤兵是“旁边没有队友”。', en: "The first one is doubled pawns, the third one is a backward pawn. An isolated pawn is one with “no teammates beside it”." } },
      { t: 'tip', html: { zh: '中局随手吃子之前，先看一眼兵形：<b>吃完以后我的兵会不会变成孤兵、叠兵？</b>为了半个兵的“小便宜”而让兵形长期变坏，到残局往往要还回去。', en: "Before grabbing material carelessly in the middlegame, take a look at the pawn structure first: <b>After I capture, will my pawns become isolated or doubled?</b> If you let your pawn structure get worse for good just to win “half a pawn”, you often have to give it back in the endgame." } },
    ],
  },
};
