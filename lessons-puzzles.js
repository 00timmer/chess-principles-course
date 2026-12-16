/* 战术谜题课：每课一个主题 = 讲清楚 + lichess 主题谜题训练。谜题数据在 puzzles.js（lichess，CC0）。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const L = window.LESSONS;
  const pz = (id, node, title, one, themes, explain, look, fey) => {
    L[id] = {
      title, node, oneLine: one,
      blocks: [
        { t: 'p', html: explain },
        { t: 'key', html: look },
        { t: 'trainer', kind: 'puzzle', themes, title: Z(`练习：${title.zh}`, `Drill: ${title.en}`) },
        { t: 'tip', html: Z(`谜题会根据你的成绩自动调难度（做对 +25，做错 −25）。<b>不要猜</b>：每题先说出“我要用哪个战术、为什么能成立”，再走。`, `Difficulty adapts to your results (+25 when solved, −25 when missed). <b>Don't guess</b>: before moving, say which tactic you're using and why it works.`) },
      ],
      fey: { ask: fey.ask, check: fey.check, listener: [Z(`做出一道题后，摆给爸爸看：先让他找，再讲给他听这个战术为什么成立。`, `After solving one, show Dad: let him look first, then explain why the tactic works.`)] },
      cards: fey.cards,
    };
  };

  pz('pz-hanging', Z(`没保护的子`, `Hanging pieces`), Z(`没保护的子与困住的子`, `Hanging & trapped pieces`),
    Z(`最简单、最常见的赢子方法：吃掉对方没有保护的子；或者把对方的子困住，让它无路可逃。`, `The simplest, most common way to win material: take an unprotected piece, or trap a piece so it has no escape.`),
    ['hangingPiece', 'trappedPiece'],
    Z(`<b>没保护的子</b>：被攻击、却没有自己的子保护。<b>困住的子</b>：被攻击，而它能去的格子全都不安全（常见：象被兵困在 a7/h7，马在边上）。一位 1600 分学生的大失误里有 11% 是“把子走到会被吃的格子”，这一课既练进攻，也练眼睛。`, `<b>Hanging</b>: attacked and not defended. <b>Trapped</b>: attacked, and every square it could go to is unsafe (typical: a bishop trapped on a7/h7, a knight on the rim). 11% of one 1600 student’s big mistakes were moving a piece to a square where it could be taken, so this drill trains both attack and eyesight.`),
    Z(`怎么找：<br>① 扫一遍对方每个子：<b>谁没有保护？</b><br>② 对方的子能去哪里？如果<b>所有格子都不安全</b>，就去攻击它。<br>③ 反过来问自己：我的哪个子没保护？`, `How to spot it:<br>① scan every enemy piece: <b>which one is undefended?</b><br>② where can each enemy piece go? If <b>every square is unsafe</b>, attack it.<br>③ then ask the same about your own pieces.`),
    { ask: [Z(`没保护的子和困住的子有什么区别？`, `Hanging vs trapped: what's the difference?`)], check: [Z(`没保护：被攻击却没人保护；困住：被攻击并且无处可逃`, `Hanging: attacked, no defender; trapped: attacked, nowhere to run`)], cards: [[Z(`什么叫“困住的子”？`, `What is a trapped piece?`), Z(`被攻击，并且它能去的格子都不安全，跑不掉。`, `It's attacked and every square it could go to is unsafe, so it can't escape.`)]] });

  pz('pz-fork', Z(`捉双`, `Forks`), Z(`捉双（一子攻两子）`, `Forks (one piece, two targets)`),
    Z(`一个子同时攻击两个目标，对方只能救一个。马最擅长，因为它的攻击不能被挡住。`, `One piece attacks two targets at once; the opponent can only save one. Knights are best at it because their attacks can't be blocked.`),
    ['fork', 'doubleCheck'],
    Z(`捉双为什么能赢子？因为<b>对方一步棋只能做一件事</b>（还记得“一步只能动一个子”吗）。目标通常是：王 + 一个子（将军捉双最强，因为必须先应将）、后 + 车、两个没保护的子。`, `Why does a fork win material? Because <b>the opponent can only do one thing per move</b> (remember: one move, one piece). Typical targets: king + a piece (a forking check is strongest, since the check must be answered), queen + rook, or two undefended pieces.`),
    Z(`怎么找：<br>① 找对方<b>两个值钱或没保护的子</b>；<br>② 问：有没有一个格子能同时攻击它们？<b>马的“日”字、后的直线加斜线、兵的两个斜前方</b>最常用；<br>③ 那个格子安全吗？不安全也可能值得（被吃了但对方丢更多）。`, `How to spot it:<br>① find <b>two valuable or undefended enemy pieces</b>;<br>② ask: is there one square that hits both? <b>Knight L-shapes, queen lines + diagonals, and a pawn's two diagonal attacks</b> are the usual forks;<br>③ is that square safe? Even if not, it may be worth it if they lose more.`),
    { ask: [Z(`捉双为什么能赢子？`, `Why does a fork win material?`), Z(`哪种捉双最厉害？`, `Which fork is strongest?`)], check: [Z(`对方一步只能救一个`, `The opponent can only save one per move`), Z(`带将军的捉双，因为必须先应将`, `A forking check, since check must be answered first`)], cards: [[Z(`为什么“将军 + 捉双”特别厉害？`, `Why is a forking check so strong?`), Z(`对方必须先应将，没有时间救另一个子。`, `The opponent must answer the check and has no time to save the other piece.`)]] });

  pz('pz-pin', Z(`牵制与串击`, `Pins & skewers`), Z(`牵制与串击（一条线上的两个子）`, `Pins & skewers (two pieces on one line)`),
    Z(`车、象、后沿着一条线攻击两个子：前面的不敢走（牵制），或者前面的必须走开、露出后面的（串击）。`, `A rook, bishop or queen attacks two pieces on one line: the front piece can't move (pin), or it must move and expose the one behind (skewer).`),
    ['pin', 'skewer'],
    Z(`<b>牵制</b>：前面的子便宜、后面的子贵（比如马在前、后在后，或者后面是王）。前面的子一走，后面的就被吃，所以它“被钉住了”。<br><b>串击</b>：正好反过来：前面的子贵（常常是王或后），它必须走开，后面便宜一些的子就被吃掉。`, `<b>Pin</b>: the front piece is cheaper and the back one more valuable (e.g. knight in front of the queen, or of the king). If the front piece moves, the back one falls, so it's "pinned".<br><b>Skewer</b>: the reverse. The front piece is more valuable (often the king or queen); it must move, and the cheaper piece behind is taken.`),
    Z(`怎么找：<br>① 看对方的王和后：<b>它们和别的子是不是在同一条直线或斜线上？</b><br>② 被牵制的子<b>不能算作保护者</b>（数一数时要扣掉它）；<br>③ 对被牵制的子“加压”：用兵去攻击它，它跑不了。`, `How to spot it:<br>① look at the enemy king and queen: <b>are they on a line or diagonal with another piece?</b><br>② a pinned piece <b>doesn't count as a defender</b> (subtract it when counting);<br>③ pile up on the pinned piece: attack it with a pawn, it can't run.`),
    { ask: [Z(`牵制和串击有什么区别？`, `Pin vs skewer?`), Z(`为什么被牵制的子不能算保护者？`, `Why doesn't a pinned piece count as a defender?`)], check: [Z(`牵制：前便宜后贵；串击：前贵后便宜`, `Pin: cheap in front; skewer: valuable in front`), Z(`它一动，后面的子就丢了（或者根本不能动）`, `If it moves, the piece behind is lost (or it legally can't)`)], cards: [[Z(`牵制和串击的区别？`, `Pin vs skewer?`), Z(`牵制：前面的子便宜、不敢动；串击：前面的子贵、必须走开，露出后面的子。`, `Pin: the cheaper front piece can't move; skewer: the valuable front piece must move, exposing the one behind.`)]] });

  pz('pz-discovered', Z(`闪击`, `Discovered attacks`), Z(`闪击（让开一条线）`, `Discovered attacks (clearing a line)`),
    Z(`一个子走开，露出后面车/象/后的攻击。走开的那个子还能自己再攻击一个目标，一步棋两个威胁。`, `One piece moves away, unmasking an attack by the rook/bishop/queen behind it, and the moving piece can make its own threat too: two threats in one move.`),
    ['discoveredAttack', 'deflection', 'attraction'],
    Z(`闪击像“声东击西”：对方盯着走动的那个子，却忘了后面那条线。最厉害的是<b>闪将</b>：露出的线是将军，走开的子可以去吃任何东西。本课也包括<b>引离</b>（把保护者引开）和<b>引入</b>（把对方的王或后引到坏格子）。`, `A discovered attack is a feint: the opponent watches the moving piece and forgets the line behind it. The strongest is <b>discovered check</b>: the unmasked line gives check, so the moving piece can grab anything. This drill also includes <b>deflection</b> (luring a defender away) and <b>attraction</b> (luring the king or queen onto a bad square).`),
    Z(`怎么找：<br>① 找<b>你自己的车/象/后前面挡着的自己的子</b>（一组“炮台”）；<br>② 那条线后面有什么？对方的王或后最好；<br>③ 挡路的子走开时，能不能<b>再制造一个威胁</b>（将军、吃子、捉双）？`, `How to spot it:<br>① find <b>your own rook/bishop/queen with one of your pieces in front</b> (a "battery");<br>② what's at the end of that line? The enemy king or queen is ideal;<br>③ when the blocker moves, can it <b>create a second threat</b> (check, capture, fork)?`),
    { ask: [Z(`闪击为什么常常一步棋有两个威胁？`, `Why does a discovered attack often make two threats at once?`)], check: [Z(`露出的线是一个威胁，走开的子自己又是一个威胁`, `The unmasked line is one threat; the moving piece makes another`)], cards: [[Z(`什么是闪将？`, `What is a discovered check?`), Z(`一个子走开，露出后面子力对王的将军；走开的子可以同时去吃别的子。`, `A piece moves and unmasks check from the piece behind it; the moving piece can capture something at the same time.`)]] });

  pz('pz-defend', Z(`防守与安静的好棋`, `Defence & quiet moves`), Z(`防守、中间着与安静的好棋`, `Defensive moves, in-between moves, quiet moves`),
    Z(`不是每个好棋都是将军或吃子。有时最好的棋是一步防守、一步“中间着”，或者一步看起来很安静却阻止了一切的棋。`, `Not every good move is a check or capture. Sometimes the best move is a defence, an in-between move, or a quiet move that stops everything.`),
    ['defensiveMove', 'intermezzo', 'quietMove'],
    Z(`1600 分学生的失误里最多的一类是“本来大优，却走了一步让优势消失”（29%）。很多时候是因为<b>只想着进攻，没看到对方的反击</b>。这类谜题专门练：先挡住对方的威胁，再继续赢。<b>中间着</b>：对方以为你会马上吃回，你却先走一步更强的威胁（比如将军），再吃回。`, `One of One 1600 student’s most common big mistakes (29%) was throwing away a winning position, often because he <b>only looked at his own attack and missed the counterattack</b>. These puzzles train exactly that: stop their threat first, then keep winning. An <b>intermezzo</b>: the opponent expects you to recapture immediately, but you first play a stronger threat (e.g. a check), then recapture.`),
    Z(`怎么找：<br>① 先问“每步三问”第一问：<b>对方威胁什么？</b><br>② 能不能用一步棋<b>同时</b>防守和制造威胁？<br>③ 准备吃回之前，看一眼：<b>有没有更强的将军或威胁可以先走？</b>`, `How to spot it:<br>① ask question one: <b>what is the opponent threatening?</b><br>② can one move defend <b>and</b> threaten?<br>③ before recapturing, check: <b>is there a stronger check or threat to play first?</b>`),
    { ask: [Z(`什么是“中间着”？`, `What is an intermezzo?`), Z(`为什么大优的时候还要先想防守？`, `Why think about defence even when winning?`)], check: [Z(`不马上吃回，先走一步更强的威胁`, `Don't recapture at once; play a stronger threat first`), Z(`对方落后时会拼命找反击，漏看一次就可能前功尽弃`, `A losing opponent hunts for counterplay; missing it once can throw everything away`)], cards: [[Z(`大优时最常见的翻车原因？`, `Most common way to blow a winning position?`), Z(`只顾自己进攻，没看对方的反击（将军、吃子、杀棋威胁）。`, `Focusing only on your attack and missing their counterplay (checks, captures, mating threats).`)]] });

  pz('pz-mate', Z(`杀棋`, `Mates`), Z(`一步杀、两步杀、三步杀`, `Mate in 1, 2, 3`),
    Z(`杀棋题练两件事：进攻时找到将杀，防守时提前看到对方的将杀。一位 1600 分学生最近 10 个月有 9 局慢棋是被将杀的。`, `Mate puzzles train two things: finding mates when attacking, and seeing the opponent's mates in advance. 9 of one 1600 student’s rapid losses in 9 months were checkmates.`),
    ['mateIn1', 'mateIn2', 'mateIn3'],
    Z(`将杀的配方：<b>将军 + 王无处可逃 + 将军的子吃不掉、挡不住</b>。多步杀通常是先用将军或弃子把王赶到坏位置，或者先拿掉一个防守者。`, `The recipe for mate: <b>check + no escape squares + the checking piece can't be captured or blocked</b>. Longer mates usually drive the king onto a bad square with checks or sacrifices, or first remove a defender.`),
    Z(`怎么找：<br>① 先看<b>所有将军</b>（包括弃子将军），按“最强迫”的顺序；<br>② 看对方王<b>周围的格子</b>：哪些被我控制、哪些被它自己的子堵住？<br>③ 两步杀：第一步常常是<b>弃子把王引出来</b>，或者<b>吃掉唯一的防守者</b>。`, `How to spot it:<br>① look at <b>every check</b> (sacrificial ones too), most forcing first;<br>② study the <b>squares around their king</b>: which do I control, which are blocked by their own pieces?<br>③ in mate-in-2, the first move is often <b>a sacrifice that drags the king out</b> or <b>removes the only defender</b>.`),
    { ask: [Z(`将杀的三个条件是什么？`, `The three conditions for checkmate?`)], check: [Z(`被将军；王无路可逃；将军的子吃不掉也挡不住`, `In check; no escape square; the checker can't be captured or blocked`)], cards: [[Z(`找杀棋时先看什么？`, `What do you look at first when hunting for mate?`), Z(`所有的将军，包括弃子将军，从最强迫的开始。`, `Every check, including sacrificial ones, starting with the most forcing.`)]] });

  pz('pz-patterns', Z(`经典杀法`, `Mating patterns`), Z(`经典杀法图形`, `Classic mating patterns`),
    Z(`底线杀、闷杀、阿纳斯塔西亚杀、阿拉伯杀、波登杀：认识这些“图形”，实战中一眼就能看出来。`, `Back-rank, smothered, Anastasia's, Arabian, Boden's: learn the pictures and you'll spot them instantly in games.`),
    ['backRankMate', 'smotheredMate', 'anastasiaMate', 'arabianMate', 'bodenMate'],
    Z(`<b>底线杀</b>：王被自己的兵堵在底线，车或后在底线将军。<b>闷杀</b>：王被自己的子团团围住，马将军。<b>阿纳斯塔西亚杀</b>：马控制王的出口，车沿边线将杀。<b>阿拉伯杀</b>：车和马配合，把王杀在角落。<b>波登杀</b>：两个象从交叉的两条斜线将杀（常见于长易位的王）。`, `<b>Back-rank</b>: the king is stuck behind its own pawns and a rook/queen checks on the back rank. <b>Smothered</b>: the king is surrounded by its own pieces and a knight checks. <b>Anastasia's</b>: a knight covers the escape squares while a rook mates along the edge. <b>Arabian</b>: rook and knight mate the king in the corner. <b>Boden's</b>: two bishops mate on crossing diagonals (often against a long-castled king).`),
    Z(`练法：做每一题时，先说出<b>这是哪种图形</b>，再走。认出图形，比计算快得多，快棋里尤其重要。`, `How to drill: before moving, <b>name the pattern</b>. Recognizing a picture is far faster than calculating, which matters most in blitz.`),
    { ask: [Z(`说出 3 种杀法图形，并描述它们的样子。`, `Name 3 mating patterns and describe what they look like.`)], check: [Z(`例如：底线杀（兵挡住王，车在底线将军）、闷杀（马将军，王被自己的子围住）……`, `E.g. back-rank (pawns trap the king, rook checks on the back rank), smothered (knight checks, king surrounded by own pieces)…`)], cards: [[Z(`闷杀是什么样子？`, `What does a smothered mate look like?`), Z(`王被自己的子围得动不了，马将军（马的将军挡不住）。`, `The king is boxed in by its own pieces and a knight gives check (which can't be blocked).`)], [Z(`怎样预防底线杀？`, `How do you prevent back-rank mate?`), Z(`安静时走 h3（或 …h6）给王留出口，或者让一个车守住底线。`, `In a quiet moment play h3 (or …h6) to give the king air, or keep a rook guarding the back rank.`)]] });

  pz('pz-endgame', Z(`残局谜题`, `Endgame puzzles`), Z(`残局谜题：兵残局、车残局、升变`, `Endgame puzzles: pawn, rook, promotion`),
    Z(`一位 1600 分学生将近一半的大失误（28 次里 13 次）发生在残局。这一组题把残局课（对王、关键格、正方形、楚茨文克）用到实战局面里。`, `Half of one 1600 student’s big mistakes (13 of 28) happened in endgames. These puzzles apply the endgame lessons (opposition, key squares, the square, zugzwang) to real positions.`),
    ['pawnEndgame', 'rookEndgame', 'zugzwang', 'promotion'],
    Z(`残局里每一步都更“值钱”：子少了，一步错棋很难补回来。做题前先想：<b>这是哪一种残局？我学过的哪条规则能用上？</b>（对王？关键格？正方形法则？积极的王？）`, `In the endgame every move counts more: with few pieces, a mistake is hard to repair. Before each puzzle ask: <b>what kind of ending is this, and which rule I've learned applies?</b> (opposition? key squares? the square? active king?)`),
    Z(`残局三问：<br>① <b>谁的王更积极？</b>能不能先把王走上去？<br>② <b>谁有通路兵？</b>谁的兵先升变（正方形法则）？<br>③ 有没有<b>楚茨文克</b>：让对方必须走一步坏棋？`, `Three endgame questions:<br>① <b>whose king is more active?</b> Can I bring mine forward first?<br>② <b>who has a passed pawn?</b> Whose pawn queens first (rule of the square)?<br>③ is there a <b>zugzwang</b> that forces them into a bad move?`),
    { ask: [Z(`残局三问是什么？`, `What are the three endgame questions?`)], check: [Z(`王的积极性、通路兵和赛跑、楚茨文克`, `King activity, passed pawns and races, zugzwang`)], cards: [[Z(`残局三问？`, `The three endgame questions?`), Z(`谁的王更积极？谁有通路兵、谁先升变？有没有楚茨文克？`, `Whose king is more active? Who has a passer and who queens first? Is there a zugzwang?`)]] });

  pz('pz-mix', Z(`混合练习`, `Mixed`), Z(`混合练习（所有主题）`, `Mixed drill (all themes)`),
    Z(`实战里不会告诉你“这是捉双题”。混合练习最接近实战：先自己判断是哪种战术。`, `In a real game nobody tells you "this is a fork". Mixed puzzles are closest to real play: first work out which tactic it is.`),
    null,
    Z(`每天的建议：先做 5–10 道主题题（针对最近练的主题），再做 5–10 道混合题。做混合题时，走之前<b>先说出主题</b>，答完再看提示的主题对不对。`, `Daily suggestion: 5–10 themed puzzles (the theme you're working on), then 5–10 mixed. In mixed puzzles, <b>name the theme before moving</b>, then compare with the themes shown after solving.`),
    Z(`混合题按“每步三问”来做：对方想干什么？我有没有将军、吃子、威胁？走完以后我的子都安全吗？`, `Solve mixed puzzles with the three questions: what do they want? any checks, captures, threats? after my move, is everything safe?`),
    { ask: [Z(`做混合题时，你是怎样判断用哪种战术的？`, `How do you decide which tactic to use in a mixed puzzle?`)], check: [Z(`先找对方的弱点（没保护的子、王的位置、同一条线上的子），再匹配战术`, `Find the weakness first (loose pieces, king position, pieces on one line), then match a tactic`)], cards: [] });
})();
