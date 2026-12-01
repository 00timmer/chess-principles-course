/* 更多战术谜题主题：每课 = 是什么 + 为什么能成立 + 怎么找 + lichess 主题谜题（CC0）。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const L = window.LESSONS;
  const pz = (id, node, title, one, themes, explain, look, f) => {
    L[id] = {
      title, node, oneLine: one,
      blocks: [
        { t: 'p', html: explain },
        { t: 'key', html: look },
        { t: 'trainer', kind: 'puzzle', themes, title: Z(`练习：${title.zh}`, `Drill: ${title.en}`) },
        { t: 'tip', html: Z(`做完一题，用 ⏮ ◀ ▶ 把答案一步步走回去，讲出每一步为什么；没做对就点“↺ 再做一次”。`, `After each puzzle, step back through the answer with ⏮ ◀ ▶ and say why each move works; if you missed it, press “↺ Try again”.`) },
      ],
      fey: { ask: f[0], check: f[1], listener: [Z(`做出一道题后摆给爸爸看：先让他找，再讲这个战术为什么成立。`, `After solving one, show Dad: let him look first, then explain why the tactic works.`)] },
      cards: f[2],
    };
    const W = (window.MAP_WHY = window.MAP_WHY || {});
    W[id] = [f[1][0], f[2][0][1]];
  };
  const q = (zh, en) => Z(zh, en);

  /* ---------- 战术手段 ---------- */
  pz('pz-deflection', Z('引离', 'Deflection'), Z('引离：把防守者引开', 'Deflection: lure the defender away'),
    Z('对方某个子在“站岗”（保护一个子、一个格子或底线）。逼它离开岗位，它保护的东西就垮了。', 'An enemy piece is on guard duty (protecting a piece, a square or the back rank). Force it away and what it guarded collapses.'),
    ['deflection'],
    Z('<b>为什么能成立</b>：一个子一次只能站在一个地方。如果它同时有两份工作（<b>超载</b>），你给它第三件事做（用一个子去换、或者将军），它只能放弃原来的工作。<br>常见：后保护底线，用车去换后；车保护一个子，用兵攻击车。', '<b>Why it works</b>: a piece can only be in one place. If it has two jobs (<b>overloaded</b>), give it another (a capture, a check) and it must abandon the first.<br>Typical: the queen guards the back rank, so offer a rook to pull it off; a rook guards a piece, so hit the rook with a pawn.'),
    Z('怎么找：<br>① 对方哪个子<b>在保护重要的东西</b>？<br>② 它是不是<b>同时保护两样</b>？<br>③ 我能不能用一步<b>强迫它离开</b>（吃子、将军、送子）？', 'How to spot it:<br>① which enemy piece <b>guards something important</b>?<br>② is it <b>guarding two things at once</b>?<br>③ can I <b>force it to leave</b> in one move (capture, check, offer)?'),
    [[q('引离是什么？为什么能成立？', 'What is deflection, and why does it work?')], [q('逼防守者离开它的岗位；因为一个子一次只能在一个地方', 'Forcing a defender off its post; a piece can only be in one place at a time')], [[q('什么叫“超载”的子？', 'What is an overloaded piece?'), q('同时要保护两样东西的子：给它第三件事，它就顾不过来', 'One guarding two things at once: give it a third job and something falls')]]]);

  pz('pz-attraction', Z('引入', 'Attraction'), Z('引入：把对方的子（常常是王）引到坏格子', 'Attraction (decoy): pull a piece, often the king, onto a bad square'),
    Z('故意送一个子，逼对方吃到一个格子上；在那个格子上，它会被捉双、被将杀或者挡住自己。', 'Sacrifice something so the enemy must capture onto a square where it gets forked, mated or blocks its own pieces.'),
    ['attraction'],
    Z('<b>为什么能成立</b>：对方吃子是被迫的（不吃就丢东西或被将杀），所以你能<b>决定他的子站在哪里</b>。王被引到 f7、h7、或者和后在同一条线上，后面的捉双、将杀就成立了。', '<b>Why it works</b>: the capture is forced (refusing loses material or gets mated), so you <b>decide where his piece stands</b>. Once the king is dragged to f7 or h7, or into line with the queen, the follow-up fork or mate works.'),
    Z('怎么找：<br>① 先想“<b>如果他的王（后）在 X 格，我有捉双 / 将杀</b>”；<br>② 再问：<b>能不能送一个子，逼它到 X 格</b>？<br>③ 算清楚：送掉的子要拿回来更多。', 'How to spot it:<br>① first think “<b>if his king (queen) were on X, I’d have a fork / mate</b>”;<br>② then ask: <b>can I sacrifice to force it onto X</b>?<br>③ check that you win back more than you gave.'),
    [[q('引入和引离有什么不同？', 'Attraction vs deflection?')], [q('引入是把子拉到坏格子；引离是把子从好格子赶走', 'Attraction drags a piece onto a bad square; deflection drives it off a good one')], [[q('引入的第一步怎么想？', 'How do you start looking for attraction?'), q('先想：如果他的王/后在某格，我有什么战术？再想办法逼它去', 'First: if his king/queen stood on some square, what tactic would I have? Then find a way to force it there')]]]);

  pz('pz-remove-defender', Z('消除保护', 'Removing the defender'), Z('消除保护：先吃掉保护者', 'Removing the defender: capture the guard first'),
    Z('想吃的子有保护？先把保护它的那个子吃掉（或换掉），目标就变成没保护的了。', 'The target is defended? Capture (or trade off) the defender first, and the target hangs.'),
    ['capturingDefender'],
    Z('<b>为什么能成立</b>：保护是一条“链”：A 保护 B。拿掉 A，B 就没人管了。很多时候你用车换马、用象换马都“亏”，但下一步吃到的东西更多。', '<b>Why it works</b>: protection is a chain, A guards B. Remove A and B is undefended. Trading a rook for a knight looks like a loss, but the next capture wins more.'),
    Z('怎么找：<br>① 找一个<b>只有一个保护者</b>的目标（数一数）；<br>② 看那个保护者能不能<b>被吃掉或换掉</b>；<br>③ 算总账：两步加起来是不是赚的。', 'How to spot it:<br>① find a target with <b>only one defender</b> (count);<br>② can that defender be <b>captured or traded off</b>?<br>③ add up both captures: is it a net gain?'),
    [[q('什么时候用“消除保护”？', 'When do you remove the defender?')], [q('目标只有一个保护者，而这个保护者能被吃掉或换掉时', 'When the target has a single defender that can be captured or traded')], [[q('消除保护的总账怎么算？', 'How do you add up a remove-the-defender combination?'), q('把两步加起来：换掉保护者花的 + 吃到目标赚的', 'Add both steps: what removing the guard costs plus what the target gains')]]]);

  pz('pz-xray', Z('X 光攻击', 'X-ray'), Z('X 光攻击：隔着一个子的攻击和保护', 'X-ray: attacking and defending through a piece'),
    Z('车、象、后的力量能“穿过”一个子：前面的子一被换掉，后面的子立刻在同一条线上起作用。', 'A rook, bishop or queen’s power goes “through” a piece: once the front piece is exchanged, the one behind acts along the same line at once.'),
    ['xRayAttack'],
    Z('<b>为什么能成立</b>：数“谁保护几次”时，要把<b>同一条线上排在后面</b>的车、后也算上（叠车、后在车后面）。对方看起来保护够了，其实你的 X 光多一次。', '<b>Why it works</b>: when counting attackers and defenders, include rooks and queens <b>lined up behind</b> (doubled rooks, a queen behind a rook). He looks well defended, but your x-ray adds one more.'),
    Z('怎么找：<br>① 看每条打开的直线、斜线：<b>有没有两个同方向的子排成一排</b>？<br>② 换子时，<b>后面那个子</b>是不是会接着吃？<br>③ 底线上尤其常见：车换车，后面的后接着将杀。', 'How to spot it:<br>① on each open file or diagonal: <b>are two of your pieces lined up?</b><br>② in a trade, does <b>the piece behind</b> recapture next?<br>③ very common on the back rank: rook takes rook, and the queen behind mates.'),
    [[q('X 光是什么？', 'What is an x-ray?')], [q('隔着一个子的攻击或保护；前面的子换掉后，后面的子接着在同一条线上起作用', 'Attacking or defending through a piece: once the front one is traded, the one behind acts on the same line')], [[q('数“攻击几次、保护几次”时，X 光怎么算？', 'How do x-rays count when you count attackers and defenders?'), q('同一条线上排在后面的车、后也要算一次', 'Rooks and queens lined up behind count too')]]]);

  pz('pz-interference', Z('拦截', 'Interference'), Z('拦截：在两个对方子之间插一个子', 'Interference: cut the line between two enemy pieces'),
    Z('对方的两个子靠一条线互相联系（比如车保护车、象保护后）。在中间放一个子，线断了，联系就没了。', 'Two enemy pieces depend on a line (a rook guarding a rook, a bishop guarding the queen). Put a piece in between, the line is cut, and the connection is gone.'),
    ['interference'],
    Z('<b>为什么能成立</b>：车、象、后的保护是“隔空”的，中间不能有子。你插进去的子哪怕会被吃，对方吃它也要花一步，或者吃了以后线还是断的。', '<b>Why it works</b>: rooks, bishops and queens defend at a distance, which needs an empty line. Even if your piece can be taken, taking it costs him a move, or the line stays blocked.'),
    Z('怎么找：<br>① 对方的长线子在<b>保护什么</b>？中间隔着哪些空格？<br>② 我能不能<b>放一个子</b>到那条线的中间（最好带威胁）？<br>③ 插进去以后，被保护的东西还安全吗？', 'How to spot it:<br>① what are his long-range pieces <b>guarding</b>, and through which empty squares?<br>② can I <b>drop a piece</b> onto that line (ideally with a threat)?<br>③ once it’s there, is the guarded target still safe?'),
    [[q('拦截为什么能成立？', 'Why does interference work?')], [q('长线子的保护需要中间是空的，插一个子就把保护切断了', 'Long-range protection needs an empty line; a piece in the middle cuts it')], [[q('拦截要在哪里放子？', 'Where do you place the piece for interference?'), q('放在对方两个互相联系的子之间的那条线上', 'On the line between two enemy pieces that depend on each other')]]]);

  pz('pz-clearance', Z('腾挪', 'Clearance'), Z('腾挪：让开格子或线，给另一个子用', 'Clearance: vacate a square or line for another piece'),
    Z('自己的子挡住了自己最好的那一步。先把它走开（最好带威胁），后面的子就能用那个格子或那条线。', 'Your own piece is blocking your best move. Move it away first (ideally with a threat), and another piece can use that square or line.'),
    ['clearance'],
    Z('<b>为什么能成立</b>：有时最好的格子被自己的子占着。腾挪的那一步如果<b>带将军或吃子</b>，对方没时间防守下一步，等于你连走两步。', '<b>Why it works</b>: sometimes the best square is occupied by your own piece. If the clearing move <b>checks or captures</b>, he has no time to stop the follow-up, as if you moved twice.'),
    Z('怎么找：<br>① 想一想：<b>如果这个子不在这里</b>，我有什么好棋？<br>② 让它走开的那一步，<b>能不能带一个威胁</b>？<br>③ 和闪击很像：区别是腾挪的重点是“让出位置”。', 'How to spot it:<br>① ask: <b>if this piece weren’t here</b>, what would I have?<br>② can the move that clears it <b>carry a threat</b>?<br>③ close to a discovered attack; the point of clearance is freeing the square.'),
    [[q('腾挪的第一个问题是什么？', 'What is the first question for clearance?')], [q('如果我这个子不在这里，我有什么好棋？', 'If this piece of mine weren’t here, what would I have?')], [[q('腾挪和闪击有什么区别？', 'Clearance vs discovered attack?'), q('闪击重点是走开的子露出攻击；腾挪重点是让出格子或线给另一个子', 'Discovery is about the line revealed; clearance is about freeing a square or line for another piece')]]]);

  pz('pz-sacrifice', Z('弃子', 'Sacrifices'), Z('弃子：送一个子，换来更大的东西', 'Sacrifices: give material to get more'),
    Z('弃子不是“送礼”，而是一笔投资：送掉的子要换回将杀、更多的子，或者打不赢也挡不住的进攻。', 'A sacrifice isn’t a gift; it’s an investment that must buy mate, more material, or an attack that can’t be stopped.'),
    ['sacrifice'],
    Z('<b>为什么能成立</b>：子力的价值只是平均数。在具体局面里，<b>时间、王的安全、子的活跃</b>可能比一个子更值钱。<br><b>坏处</b>：算错了就是少一个子。所以弃子之前要算到“<b>局面安静</b>”为止，或者确定对方的王已经守不住。', '<b>Why it works</b>: piece values are averages. In a concrete position, <b>time, king safety and activity</b> can be worth more than a piece.<br><b>The risk</b>: miscalculate and you’re just a piece down. Calculate until the position is <b>quiet</b>, or until you’re sure his king can’t be defended.'),
    Z('怎么找：<br>① 先看<b>强迫的着法</b>：弃子后是将军或者吃子吗？<br>② 对方<b>必须吃</b>吗？不吃会怎样？<br>③ 吃了以后，我的下一步强不强（将杀？捉双？吃回更多？）', 'How to spot it:<br>① look at <b>forcing moves</b>: does the sacrifice check or capture?<br>② <b>must</b> he take? What if he doesn’t?<br>③ after he takes, how strong is my next move (mate? fork? winning back more)?'),
    [[q('什么样的弃子是对的？', 'When is a sacrifice correct?')], [q('送掉的子能换回将杀、更多子力，或者挡不住的进攻；要算到局面安静', 'When it buys mate, more material or an unstoppable attack; calculate until things are quiet')], [[q('弃子的代价是什么？', 'What is the cost of a sacrifice?'), q('算错了就少一个子，而且常常没有回头路', 'If you miscalculate you are simply a piece down, usually with no way back')]]]);

  pz('pz-f7', Z('攻击 f7 / f2', 'Attacking f7/f2'), Z('攻击 f7 / f2：开局里最弱的格子', 'Attacking f7/f2: the weakest square in the opening'),
    Z('开局时 f7（白方是 f2）只有王一个保护者。象和马、后一起瞄准它，常常能赢兵、赢子甚至将杀。', 'In the opening f7 (f2 for White) is guarded only by the king. Bishop, knight and queen aiming at it often win a pawn, a piece or even mate.'),
    ['attackingF2F7'],
    Z('<b>为什么</b>：e、d 兵走出去以后，<b>f7 只靠王保护</b>，而王又不能离开太远。所以意大利开局的 Bc4、Ng5，很多开局陷阱都打这里。<br>反过来：执黑时也要记得自己的 f7（易位以后车会来保护它）。', '<b>Why</b>: once the e- and d-pawns advance, <b>f7 is guarded only by the king</b>, which can’t go far. That’s why the Italian’s Bc4 and Ng5, and many opening traps, aim there.<br>The other way round: watch your own f7 as Black (castling brings a rook to help guard it).'),
    Z('怎么找：<br>① 开局里先数一数：<b>几个子在攻击 f7，几个在保护</b>？<br>② 吃 f7 的时候是不是<b>带将军</b>，或者把王引出来？<br>③ 王被引到 f7 以后，有没有捉双（马跳 e5、g5）？', 'How to spot it:<br>① in the opening, count: <b>how many attack f7, how many defend</b>?<br>② does the capture on f7 <b>give check</b> or drag the king out?<br>③ with the king on f7, is there a fork (a knight on e5 or g5)?'),
    [[q('为什么开局时 f7 最弱？', 'Why is f7 the weakest square in the opening?')], [q('它只有王保护，而王离不开', 'Only the king guards it, and the king can’t leave')], [[q('执黑时怎么保护 f7？', 'How do you protect f7 as Black?'), q('早易位（车到 f8），不让马跳 g5，注意 Bc4 + Qh5/Qf3 的组合', 'Castle early (rook to f8), stop Ng5, watch for Bc4 with Qh5/Qf3')]]]);

  pz('pz-double-check', Z('双将', 'Double check'), Z('双将：两个子同时将军', 'Double check: two pieces give check at once'),
    Z('走开的子将军，它让开的线上另一个子也将军。双将挡不住、也吃不掉两个，王只能自己走。', 'The moving piece gives check, and the line it opens gives a second check. You can’t block both or capture both, so the king must move.'),
    ['doubleCheck'],
    Z('<b>为什么这么强</b>：普通将军有三种应法：吃、挡、走王。双将<b>只剩“走王”</b>一种。所以双将的那个子可以站在任何地方，哪怕被保护的格子上也没关系。', '<b>Why it’s so strong</b>: a normal check has three answers: capture, block, move the king. Double check leaves <b>only a king move</b>, so the checking piece can stand anywhere, even on a defended square.'),
    Z('怎么找：<br>① 先找<b>闪击</b>：我的车、象、后前面有没有挡着的自己的子，后面对着对方的王？<br>② 走开的那个子<b>能不能也将军</b>？<br>③ 王能走的格子少的时候，双将常常就是将杀。', 'How to spot it:<br>① look for a <b>discovery</b>: is one of my pieces blocking my rook/bishop/queen from the enemy king?<br>② can the moving piece <b>also give check</b>?<br>③ when the king has few squares, double check is often mate.'),
    [[q('为什么双将只能走王？', 'Why can double check only be met by a king move?')], [q('两个子同时将军，挡一个吃一个都不够', 'Two pieces check at once; blocking or capturing one isn’t enough')], [[q('双将是从哪种战术来的？', 'Which tactic does double check come from?'), q('闪击：走开的子将军，露出的线也将军', 'A discovered attack: the moving piece checks and so does the line it opens')]]]);

  pz('pz-skewer', Z('串击', 'Skewers'), Z('串击：先打贵的，再吃后面的', 'Skewers: hit the valuable piece, take the one behind'),
    Z('车、象、后攻击一条线上前面的贵子（常常是王或后），它走开以后，后面的子被吃掉。', 'A rook, bishop or queen attacks a valuable piece in front (often king or queen); when it moves away, the piece behind is taken.'),
    ['skewer'],
    Z('<b>为什么能成立</b>：前面的子太贵（王必须走），不能不走；它一走，就把后面的子“让”给你。残局里车、后的串击（将军后吃车）特别常见。', '<b>Why it works</b>: the front piece is too valuable to stay (a king must move); when it goes, it hands you the one behind. In endgames, rook and queen skewers (check, then take the rook) are very common.'),
    Z('怎么找：<br>① 对方的<b>王和后、王和车</b>是不是在同一条直线或斜线上？<br>② 我能不能<b>从外面</b>沿着这条线攻击？<br>③ 残局里特别注意：王和车在同一条横线或斜线上。', 'How to spot it:<br>① are his <b>king and queen, or king and rook</b>, on one line?<br>② can I attack along that line <b>from outside</b>?<br>③ in endgames especially: king and rook on the same rank or diagonal.'),
    [[q('串击和牵制的区别？', 'Skewer vs pin?')], [q('串击：前面贵、后面便宜；牵制：前面便宜、后面贵', 'Skewer: valuable in front; pin: valuable behind')], [[q('残局里最常见的串击是什么？', 'The most common endgame skewer?'), q('车或后将军，王走开后吃掉同一条线上的车（或后）', 'A rook or queen checks, and after the king moves takes the rook (or queen) on the same line')]]]);

  pz('pz-quiet', Z('安静的好棋', 'Quiet moves'), Z('安静的好棋：不将军也不吃子的最强一步', 'Quiet moves: the best move is neither a check nor a capture'),
    Z('有时候最强的一步不将军、不吃子，而是安静地堵住对方的出路或者准备一个无法阻止的威胁。', 'Sometimes the strongest move neither checks nor captures; it quietly cuts off escape or sets up an unstoppable threat.'),
    ['quietMove'],
    Z('<b>为什么难</b>：我们习惯先找将军和吃子（这是对的），所以安静的好棋最容易漏看。它的特点是：<b>对方没有好的应法</b>，因为你的威胁太多，或者他的子全被堵住了。', '<b>Why it’s hard</b>: we rightly look at checks and captures first, so quiet moves are easy to miss. Their signature: <b>he has no good reply</b>, because your threats are too many or his pieces are boxed in.'),
    Z('怎么找：<br>① 将军和吃子都不行时，问：<b>我想要的那个战术，现在差哪一步？</b><br>② 能不能<b>先堵住对方王或子的出路</b>？<br>③ 能不能走一步<b>同时制造两个威胁</b>？', 'How to spot it:<br>① when checks and captures fail, ask: <b>what one move is my tactic missing?</b><br>② can I <b>cut off his king’s or piece’s escape</b> first?<br>③ can one move <b>create two threats</b>?'),
    [[q('为什么安静的好棋容易漏看？', 'Why are quiet moves easy to miss?')], [q('因为我们先找将军和吃子，而它两样都不是', 'Because we look at checks and captures first, and it’s neither')], [[q('找不到将军吃子时，怎么找安静的好棋？', 'No checks or captures work: how do you find a quiet move?'), q('问自己：我想要的战术差哪一步？先堵出路，或者一步造两个威胁', 'Ask what one move your tactic lacks; cut off escapes, or make two threats in one move')]]]);

  pz('pz-intermezzo', Z('中间着', 'Intermezzo'), Z('中间着：先走一步更强的，再吃回', 'Intermezzo: insert a stronger move before recapturing'),
    Z('对方以为你会马上吃回，你却先走一步带威胁的棋（常常是将军），等他应完再吃回。', 'He expects you to recapture at once, but you first play a forcing move (often a check), and recapture after he answers.'),
    ['intermezzo'],
    Z('<b>为什么能成立</b>：被吃的子一般跑不掉，所以吃回可以<b>晚一步</b>。中间插的那一步如果是将军或者大威胁，对方必须先应，你就白赚一步。<br><b>防守时也一样</b>：对方“吃子”以后，先看看自己有没有中间着。', '<b>Why it works</b>: the piece to be recaptured usually can’t escape, so recapturing can wait <b>one move</b>. If the inserted move is a check or a big threat, he must answer it, and you gain a tempo.<br><b>In defence too</b>: when he captures, look for your own in-between move first.'),
    Z('怎么找：<br>① 准备吃回之前，<b>停一下</b>：有没有将军或者更大的威胁？<br>② 吃回的那个子<b>跑得掉吗</b>？跑不掉，就可以先走中间着。<br>③ 对方吃子时也问：他是不是留了中间着给我？', 'How to spot it:<br>① before recapturing, <b>pause</b>: is there a check or a bigger threat?<br>② can the piece you’re about to take <b>run away</b>? If not, the intermezzo is free.<br>③ when he captures, ask whether he left you an in-between move.'),
    [[q('什么时候可以先不吃回？', 'When can you delay a recapture?')], [q('被吃的子跑不掉，而且你有将军或更大的威胁时', 'When the piece can’t escape and you have a check or bigger threat')], [[q('中间着的“中间”指什么？', 'What is the “in-between” in an intermezzo?'), q('在对方以为的“吃—吃回”之间，插一步强迫的棋', 'A forcing move slipped between the capture and the expected recapture')]]]);

  /* ---------- 攻王 ---------- */
  pz('pz-exposed-king', Z('暴露的王', 'Exposed king'), Z('暴露的王：王前面的兵没了', 'Exposed king: the pawn shield is gone'),
    Z('王前面的兵被打掉或者推得太远，王就“没有屋顶”了。后、车、象从各个方向来将军，常常一路追到将杀。', 'With its pawn shield gone or pushed too far, the king has no roof. Queen, rooks and bishops check from every side, often all the way to mate.'),
    ['exposedKing'],
    Z('<b>为什么</b>：王最怕的是<b>没有兵挡着</b>。一个暴露的王，你的每个子都能“带先手”接近它。攻王的口诀：<b>将军、靠近、再将军</b>，每一步都让对方没时间反击。', '<b>Why</b>: a king’s worst enemy is <b>having no pawns in front</b>. Against an exposed king every piece of yours approaches with tempo. Attack it like this: <b>check, close in, check again</b>, so he never has time to hit back.'),
    Z('怎么找：<br>① 对方王前面<b>还有几个兵</b>？有没有直线、斜线直通到王？<br>② 我有<b>几个子</b>能马上参加进攻？（至少三个）<br>③ 先找能带将军靠近王的着法。', 'How to spot it:<br>① <b>how many pawns</b> still shield his king? Do any open lines lead to it?<br>② <b>how many pieces</b> can join the attack right now (at least three)?<br>③ look first for moves that approach with check.'),
    [[q('什么叫“暴露的王”？为什么危险？', 'What is an exposed king, and why is it dangerous?')], [q('王前面没有兵挡着；对方的子都能带先手靠近它', 'No pawns in front; every enemy piece can approach with tempo')], [[q('攻打暴露的王的口诀？', 'The rule for attacking an exposed king?'), q('将军、靠近、再将军；至少三个子参加', 'Check, close in, check again; bring at least three pieces')]]]);

  pz('pz-kingside', Z('王翼进攻', 'Kingside attack'), Z('王翼进攻：对易位后的王下手', 'Kingside attack: going after the castled king'),
    Z('对方短易位以后，g7、h7、f7 这几个格子是进攻的目标。车、后、象、马一起来，兵也能冲上去打开线。', 'After he castles short, g7, h7 and f7 are the targets. Rooks, queen, bishops and knights join in, and pawns can storm forward to open lines.'),
    ['kingsideAttack'],
    Z('<b>为什么能成立</b>：进攻成功要<b>进攻的子比防守的子多</b>。常见手段：Bxh7+（希腊礼物）、后到 h5/g4、车提到第三横线再横过去、兵推 h4–h5 打开 h 线。', '<b>Why it works</b>: an attack succeeds when <b>attackers outnumber defenders</b>. Typical tools: Bxh7+ (the Greek gift), queen to h5/g4, a rook lift along the third rank, h4–h5 to open the h-file.'),
    Z('怎么找：<br>① 数一数：王附近<b>我几个子，他几个子</b>？<br>② 有没有<b>弃子打开王前面的兵</b>（Bxh7+、Nxf7、Rxg7）？<br>③ 弃完以后，后能不能马上进来？', 'How to spot it:<br>① count: near the king, <b>how many of mine, how many of his</b>?<br>② is there a <b>sacrifice that rips open the pawn cover</b> (Bxh7+, Nxf7, Rxg7)?<br>③ after it, can the queen come in at once?'),
    [[q('王翼进攻成功的条件是什么？', 'What makes a kingside attack work?')], [q('进攻的子比防守的子多', 'More attackers than defenders')], [[q('说出两种打开王前面兵的弃子。', 'Name two sacrifices that open the king’s pawn cover.'), q('Bxh7+（希腊礼物）、Rxg7 / Nxf7 等', 'Bxh7+ (the Greek gift), Rxg7, Nxf7 and so on')]]]);

  pz('pz-patterns2', Z('更多杀法', 'More mating patterns'), Z('更多杀法图形：钩子杀、燕尾杀、双象杀', 'More mating patterns: hook, dovetail, two bishops'),
    Z('再认识三种常见的杀法图形。认出图形，就不用从头算。', 'Three more common mating patterns. Recognising the picture saves calculating from scratch.'),
    ['hookMate', 'dovetailMate', 'doubleBishopMate'],
    Z('<b>钩子杀</b>：车在王旁边将军，马保护车，兵保护马（像一个钩子）。<br><b>燕尾杀</b>：后贴着王斜着将军，王后面两个斜格被自己的子堵住（像燕子尾巴）。<br><b>双象杀</b>：两个象在相邻的两条斜线上，把王逼死在角落或边上。', '<b>Hook mate</b>: a rook checks next to the king, guarded by a knight, which is guarded by a pawn (a hook).<br><b>Dovetail mate</b>: the queen checks diagonally right next to the king, and the two squares behind are blocked by the king’s own pieces (a swallow’s tail).<br><b>Two-bishop mate</b>: two bishops on neighbouring diagonals trap the king on the edge or in the corner.'),
    Z('练法：每题先说出<b>这是哪种图形</b>，再走。做完以后，在空棋盘上把这个图形摆出来，讲给爸爸听。', 'How to drill: <b>name the pattern</b> before moving. Afterwards, set up the pattern on an empty board and explain it to Dad.'),
    [[q('描述钩子杀和燕尾杀的样子。', 'Describe the hook mate and the dovetail mate.')], [q('钩子：车将军，马保护车，兵保护马；燕尾：后贴着王斜将，王后面两格被自己的子堵住', 'Hook: rook checks, knight guards it, pawn guards the knight; dovetail: queen checks diagonally next to the king, two squares behind blocked by his own pieces')], [[q('为什么要记杀法图形？', 'Why learn mating patterns?'), q('认出图形比从头计算快得多，快棋里尤其重要', 'Recognising a picture is far faster than calculating, especially in fast games')]]]);

  pz('pz-queenside', Z('后翼进攻', 'Queenside attack'), Z('后翼进攻：异侧易位和后翼的战术', 'Queenside attack: opposite castling and queenside tactics'),
    Z('对方长易位，或者后翼有弱点时，进攻就在后翼：b 线、c 线打开，后和车直扑 a7、b7、c7。', 'When he castles long, or his queenside is weak, the attack goes there: open the b- and c-files and aim queen and rooks at a7, b7, c7.'),
    ['queensideAttack'],
    Z('<b>为什么</b>：长易位的王（c8 / c1）旁边 a7、b7 常常只有王保护，而且 b、c 线很容易被打开。异侧易位时，<b>谁先打开对方王前面的线，谁就赢</b>。', '<b>Why</b>: a king castled long (c8/c1) often has a7 and b7 guarded only by the king, and the b- and c-files open easily. With opposite-side castling, <b>whoever opens lines at the enemy king first usually wins</b>.'),
    Z('怎么找：<br>① 对方王在哪边？那一边<b>哪条线能打开</b>？<br>② b7、a7、c7 谁在保护？<br>③ 能不能弃子打开 b 线或 c 线？', 'How to spot it:<br>① which side is his king on, and <b>which file can open</b>?<br>② who guards b7, a7, c7?<br>③ can a sacrifice open the b- or c-file?'),
    [[q('异侧易位时最重要的是什么？', 'What matters most with opposite-side castling?')], [q('比速度：谁先打开对方王前面的线', 'Speed: who opens lines at the enemy king first')], [[q('长易位的王最弱的格子是哪些？', 'The weakest squares around a king castled long?'), q('a7、b7（白方是 a2、b2），常常只有王保护', 'a7 and b7 (a2, b2 for White), often guarded only by the king')]]]);

  /* ---------- 残局 ---------- */
  pz('pz-pawn-end', Z('兵残局', 'Pawn endings'), Z('兵残局谜题', 'Pawn endgame puzzles'),
    Z('兵残局里一步就决定输赢：对王、关键格、正方形法则、突破，都要算得很准。', 'In pawn endings one tempo decides everything: opposition, key squares, the rule of the square, breakthroughs all need exact counting.'),
    ['pawnEndgame'],
    Z('<b>为什么最难</b>：兵残局没有“差不多”：要么赢，要么和，要么输。所以每一步都要<b>数步数</b>：谁的兵先升变？王能不能赶到？', '<b>Why it’s hardest</b>: pawn endings have no “roughly”: win, draw or lose. Every move needs <b>counting</b>: whose pawn queens first? Can the king get there?'),
    Z('怎么找：<br>① 先用<b>正方形法则</b>看兵和王的赛跑；<br>② 王对王时想<b>对王</b>和<b>关键格</b>；<br>③ 多个兵时找<b>突破</b>（牺牲一个兵，让另一个冲过去）。', 'How to spot it:<br>① use the <b>rule of the square</b> for pawn-vs-king races;<br>② king against king: think <b>opposition</b> and <b>key squares</b>;<br>③ several pawns: look for a <b>breakthrough</b> (give one pawn so another runs through).'),
    [[q('兵残局为什么每一步都要数？', 'Why count every move in pawn endings?')], [q('一步之差就是赢、和、输的区别', 'One tempo is the difference between win, draw and loss')], [[q('兵残局的三个工具？', 'Three tools for pawn endings?'), q('正方形法则、对王与关键格、兵的突破', 'Rule of the square, opposition and key squares, the breakthrough')]]]);

  pz('pz-rook-end', Z('车残局', 'Rook endings'), Z('车残局谜题', 'Rook endgame puzzles'),
    Z('实战中最常见的残局。车要积极，车在通路兵后面，切断对方的王，小心串击。', 'The most common endgame in practice. Active rook, rook behind the passed pawn, cut off the enemy king, beware of skewers.'),
    ['rookEndgame'],
    Z('<b>关键</b>：车残局里车的<b>积极性</b>比一个兵还重要。常见战术：车将军后串击吃车、用车切断王、鲁辛纳“搭桥”、在长边从远处将军。', '<b>The key</b>: in rook endings <b>activity</b> is worth more than a pawn. Common tactics: check and skewer the rook, cutting off the king, Lucena’s bridge, checking from the long side.'),
    Z('怎么找：<br>① 有没有<b>将军后吃车</b>的串击？<br>② 对方的王能不能被<b>切断</b>在一条线之外？<br>③ 通路兵能不能用<b>搭桥</b>升变？', 'How to spot it:<br>① is there a <b>check-and-skewer</b> of the rook?<br>② can his king be <b>cut off</b> beyond a file or rank?<br>③ can the passer promote by <b>building a bridge</b>?'),
    [[q('车残局最重要的原则？', 'The most important rook-ending principle?')], [q('车要积极，车放在通路兵后面', 'Keep the rook active, behind the passed pawn')], [[q('车残局里最常见的战术？', 'The most common rook-ending tactic?'), q('将军后串击，吃掉同一条线上的车', 'A check that skewers the rook on the same line')]]]);

  pz('pz-minor-end', Z('象和马残局', 'Bishop & knight endings'), Z('象残局和马残局谜题', 'Bishop and knight endgame puzzles'),
    Z('象喜欢开放、两边都有兵的局面；马喜欢封闭、兵在一边的局面。马残局像兵残局，一步就能决定。', 'Bishops like open positions with pawns on both wings; knights like closed positions with pawns on one side. Knight endings behave like pawn endings: one tempo can decide.'),
    ['bishopEndgame', 'knightEndgame'],
    Z('<b>象</b>：一次能管两边，但只管一种颜色的格子；把兵放在<b>和象不同颜色</b>的格子上。<br><b>马</b>：走得慢，对付边线兵最难；马要尽快到通路兵的前面。', '<b>Bishop</b>: covers both wings but only one colour; put your pawns on <b>the other colour</b>.<br><b>Knight</b>: slow, worst against rook pawns; get it in front of the passed pawn early.'),
    Z('怎么找：<br>① 象残局：对方的兵在哪种颜色？我的象能不能<b>从远处挡住</b>通路兵？<br>② 马残局：<b>马几步能到兵前面</b>？有没有马的捉双？<br>③ 别忘了王：残局里王是一个强子。', 'How to spot it:<br>① bishop endings: what colour are his pawns on? Can my bishop <b>stop the passer from afar</b>?<br>② knight endings: <b>how many moves to get in front of the pawn</b>? Any knight fork?<br>③ don’t forget the king: it’s a strong piece in the endgame.'),
    [[q('象残局里，自己的兵应该放在什么颜色的格子上？', 'In bishop endings, what colour should your pawns stand on?')], [q('和自己的象不同的颜色', 'The opposite colour to your bishop')], [[q('马最怕哪种通路兵？', 'Which passed pawn does a knight fear most?'), q('边线兵（a、h 兵），马在边上走不开', 'A rook pawn (a- or h-file): the knight is clumsy on the edge')]]]);

  pz('pz-queen-end', Z('后残局', 'Queen endings'), Z('后残局与后车残局谜题', 'Queen and queen-and-rook endgame puzzles'),
    Z('后残局里将军特别多：要找长将求和，也要找“将军—捉双”赢子。王的安全仍然最重要。', 'Queen endings are full of checks: look for perpetual check to draw, and check-plus-fork to win material. King safety still comes first.'),
    ['queenEndgame', 'queenRookEndgame'],
    Z('<b>为什么特别</b>：后能从很远的地方将军，所以<b>王躲在兵后面</b>的一方更安全。落后时找<b>长将</b>；领先时先把王藏好，再推兵。', '<b>What’s special</b>: the queen checks from far away, so <b>the king hidden behind pawns</b> is safer. When behind, look for <b>perpetual check</b>; when ahead, tuck your king away before pushing.'),
    Z('怎么找：<br>① 先看<b>所有将军</b>：有没有将军同时攻击一个子（捉双）？<br>② 落后时：能不能<b>一直将军</b>？<br>③ 有没有将军后<b>串击</b>吃后的机会？', 'How to spot it:<br>① look at <b>every check</b>: does one also attack a piece (a fork)?<br>② when behind: can I <b>check forever</b>?<br>③ is there a check that <b>skewers</b> the queen?'),
    [[q('后残局里落后的一方找什么？', 'In queen endings, what does the side behind look for?')], [q('长将求和', 'A perpetual check to draw')], [[q('后残局里谁的王更安全？', 'Whose king is safer in a queen ending?'), q('躲在兵后面、不容易被将军的那一方', 'The one hidden behind pawns, hard to check')]]]);

  pz('pz-promotion', Z('推进的兵与升变', 'Advanced pawns & promotion'), Z('推进的兵与升变（含底升变、吃过路兵）', 'Advanced pawns and promotion (incl. underpromotion, en passant)'),
    Z('兵走到第六、第七横线时就像一个强子：对方要花一个子去挡它。升变前后常有战术：引离挡兵的子、升变成马将军、吃过路兵。', 'A pawn on the 6th or 7th rank is like a strong piece: the opponent must spend a piece stopping it. Tactics cluster around promotion: deflect the blocker, promote to a knight with check, en passant.'),
    ['advancedPawn', 'promotion', 'underPromotion', 'enPassant'],
    Z('<b>为什么</b>：快升变的兵<b>把对方的子绑住</b>。常见手段：弃子引离挡兵的子；升变时如果升后会逼和或者升马能将军捉双，就<b>底升变</b>；对方的兵刚冲两格经过你的兵旁边，可以<b>吃过路兵</b>。', '<b>Why</b>: a pawn about to queen <b>ties down</b> enemy pieces. Common ideas: sacrifice to deflect the blocker; <b>underpromote</b> when a queen would stalemate or a knight gives a forking check; capture <b>en passant</b> when his pawn just jumped two squares past yours.'),
    Z('怎么找：<br>① 谁在挡我的兵？能不能<b>引离</b>它？<br>② 升变时<b>四种选择都想一想</b>：后、车、象、马；<br>③ 对方的兵刚走两步吗？想到<b>吃过路兵</b>。', 'How to spot it:<br>① who blocks my pawn, and can I <b>deflect</b> it?<br>② at promotion, <b>consider all four</b>: queen, rook, bishop, knight;<br>③ did his pawn just move two squares? Think <b>en passant</b>.'),
    [[q('什么时候升变成马而不是后？', 'When do you promote to a knight instead of a queen?')], [q('升马能将军捉双，或者升后会逼和时', 'When a knight gives a forking check, or a queen would stalemate')], [[q('推进的兵为什么像一个强子？', 'Why is an advanced pawn like a strong piece?'), q('它快升变，对方必须用一个子一直看着它', 'It’s about to queen, so the opponent must keep a piece watching it')]]]);

  pz('pz-zugzwang', Z('楚茨文克', 'Zugzwang'), Z('楚茨文克谜题：让对方“不得不走坏棋”', 'Zugzwang puzzles: make him move into trouble'),
    Z('有时候最强的一步是“等一步”：对方每一种走法都会让局面变坏。', 'Sometimes the strongest move is a waiting move: every move the opponent has makes things worse.'),
    ['zugzwang'],
    Z('<b>为什么能成立</b>：下棋不能“跳过”。如果对方所有的子都站在最好的位置，<b>让他走一步</b>，他就只能放弃某个好位置。残局里特别常见（对王、三角形等着）。', '<b>Why it works</b>: you can’t pass. If all his pieces are on their best squares, <b>making him move</b> forces him to give one of them up. Very common in endgames (opposition, triangulation).'),
    Z('怎么找：<br>① 先问：<b>如果轮到对方走，他有什么好棋？</b><br>② 如果他没有好棋，我就找一步<b>不改变局面的等着</b>（王走一步、兵走一步）；<br>③ 王兵残局里想到<b>对王</b>和<b>三角形</b>。', 'How to spot it:<br>① ask: <b>if it were his move, what good move would he have?</b><br>② if none, find a <b>waiting move that changes nothing</b> (a king or pawn step);<br>③ in king-and-pawn endings think <b>opposition</b> and <b>triangulation</b>.'),
    [[q('楚茨文克是什么意思？', 'What does zugzwang mean?')], [q('轮到走棋反而吃亏：每一步都让局面变坏', 'Having to move is a disadvantage: every move makes things worse')], [[q('怎么判断能不能用楚茨文克？', 'How do you tell if zugzwang is possible?'), q('问：如果轮到他走，他有好棋吗？没有，就找一步等着', 'Ask: if it were his move, would he have a good move? If not, find a waiting move')]]]);

  /* ---------- 开局 ---------- */
  pz('pz-opening', Z('开局陷阱', 'Opening tactics'), Z('开局战术与陷阱', 'Opening tactics and traps'),
    Z('开局里的战术：对方出子慢、王没易位、f7 没保护、后走得太早，都会被惩罚。', 'Tactics in the opening: slow development, an uncastled king, a weak f7 or an early queen all get punished.'),
    ['opening'],
    Z('<b>为什么开局就有战术</b>：开局里很多子还没出来，<b>王在中心、子没保护</b>。违反开局原则（后太早出来、一个子走两次、贪兵）的一方，常常马上被罚。<br>反过来：做这些题也是在练<b>自己不要掉进陷阱</b>。', '<b>Why tactics already in the opening</b>: many pieces are undeveloped, <b>the king is in the centre and pieces are loose</b>. Whoever breaks opening principles (early queen, moving a piece twice, pawn grabbing) often gets punished at once.<br>The other way round: these puzzles also teach you <b>not to fall into traps</b>.'),
    Z('怎么找：<br>① 对方的<b>王还在中心吗</b>？e 线打开了吗？<br>② 有没有<b>没保护的子</b>（特别是刚出来的马和象）？<br>③ 对方的后是不是出来太早，能不能<b>带先手攻击它</b>？', 'How to spot it:<br>① is his <b>king still in the centre</b>, and is the e-file open?<br>② any <b>undefended pieces</b> (especially freshly developed knights and bishops)?<br>③ did his queen come out early, and can I <b>attack it with tempo</b>?'),
    [[q('开局陷阱最常打哪三个地方？', 'The three most common targets of opening traps?')], [q('中心的王（e 线）、f7/f2、早出来的后和没保护的子', 'The king in the centre (e-file), f7/f2, an early queen and loose pieces')], [[q('怎样避免自己掉进开局陷阱？', 'How do you avoid falling into opening traps?'), q('按原则下：先出子、早易位、后别早出来、每步先问对方想干什么', 'Follow the principles: develop, castle early, keep the queen home, and ask what he wants every move')]]]);
})();
