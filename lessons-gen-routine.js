/* 思考流程：怎么想得又快又准。8 个省时间的技巧 + 固定的 5 步流程 + 一个用 Stockfish 检查过的例子（封闭卡塔兰第 9 步）。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const why4 = (rows) => ({
    zh: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table>`,
    en: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[2]}</th><td>${r[3]}</td></tr>`).join('')}</table>`,
  });
  // a = [怎么做, 为什么, 好处, 代价, how, why, benefit, cost]
  const tech = (t, a) => [
    { t: 'h', text: t },
    { t: 'p', html: why4([['怎么做', a[0], 'How', a[4]], ['为什么省时间', a[1], 'Why it saves time', a[5]], ['好处', a[2], 'Benefit', a[6]], ['代价 / 注意', a[3], 'Cost / watch out', a[7]]]) },
  ];
  const EX = 'r1bq1rk1/p2nbppp/1pp1pn2/3p4/2PP4/5NP1/PPQNPPBP/R1B2RK1 w - - 0 9';

  window.LESSONS['p-routine'] = {
    title: Z('思考流程：怎么想得又快又准', 'A thinking routine: fast and accurate'),
    node: Z('思考流程', 'Thinking routine'),
    oneLine: Z('想得慢，常常不是算得慢，而是<b>没有固定的思考顺序</b>：什么都看、算过的又重算、每一步都想找完美的棋。强手用一个固定的流程：先定计划、只算强迫的棋、每条线只算一次、差不多就走。普通局面 30 秒一步，把时间留给真正的关键时刻。', 'Slow thinking is often not slow calculation but <b>no fixed order of thought</b>: looking at everything, recalculating lines, wanting a perfect move every time. Strong players follow a routine: plan first, calculate only forcing moves, each line once, and play when moves are about equal. Ordinary positions take 30 seconds; the time goes to the real critical moments.'),
    blocks: [
      { t: 'key', html: Z('<b>五步思考流程</b>（打印出来贴在桌上）：<br>① <b>他刚才想干什么？</b>（有没有威胁：将军、吃子、攻击）<br>② <b>这个局面需要什么？</b>（定计划：兵的突破？调一个子？防守？）<br>③ <b>先排除</b>：用“数一数”和棋理去掉坏棋，只留 2–3 个候选<br>④ <b>只算强迫的棋</b>：将军、吃子、威胁；每条线只算一次，算到安静就停<br>⑤ <b>5 秒检查再走</b>：走完以后，对方有哪些将军和吃子？有没有子没保护？',
        '<b>The five-step routine</b> (print it and keep it by the board):<br>① <b>What did he just do?</b> (any threat: check, capture, attack)<br>② <b>What does the position need?</b> (a plan: a pawn break? bring a piece over? defend?)<br>③ <b>Rule out first</b>: use counting and principles to drop bad moves; keep 2–3 candidates<br>④ <b>Calculate only forcing moves</b>: checks, captures, threats; each line once, stop when it’s quiet<br>⑤ <b>5-second check, then move</b>: after my move, what checks and captures does he have? Is any piece loose?') },
      { t: 'p', html: Z('为什么这样快？因为每一步都有<b>终点</b>：第 ② 步把候选从 10 个变成 2–3 个；第 ④ 步只深算对方回答有限的着法；“每条线只算一次”去掉了重复。省下的时间，留给一盘棋里 2–3 个真正的关键时刻（见“时间管理”一课的长考预算）。', 'Why is this fast? Every step has an <b>end point</b>: step ② cuts 10 candidates to 2–3; step ④ calculates deeply only moves with few replies; “each line once” removes repetition. The time saved goes to the 2–3 truly critical moments of a game (see the long-think budget in the “Time management” lesson).') },

      { t: 'h', text: Z('8 个省时间的技巧', 'Eight time-saving techniques') },
      ...tech(Z('技巧 1：先定计划，再算棋', 'Technique 1: plan first, then calculate'), [
        '看着法之前，先用一句话回答：<b>这个局面需要什么？</b>（推哪个兵突破、哪个子最差要调、对方的威胁要不要先挡）', '计划一清楚，适合它的着法只有 2–3 个，不用把 10 个着法都想一遍。', '候选少了，想得快；走出来的棋也有方向，不是东一步西一步。', '计划要跟着局面变：对方走了意外的棋，先回到第 ① 步。',
        'Before looking at moves, answer in one sentence: <b>what does this position need?</b> (which pawn break, which piece is worst, does his threat come first)', 'With a clear plan only 2–3 moves fit, instead of thinking through 10.', 'Fewer candidates, faster thinking, and moves with a direction rather than random ones.', 'The plan follows the position: after a surprise, go back to step ①.']),
      ...tech(Z('技巧 2：只深算强迫的棋，安静的棋用棋理判断', 'Technique 2: calculate forcing moves deeply; judge quiet moves by principles'), [
        '将军、吃子、威胁：要算，因为对方的回答很少，算得清楚。出子、调子这类安静的棋：<b>不用算 5 步</b>，用棋理判断：子更活跃了吗？王安全吗？有没有让出好格子？', '安静的棋后面，对方有几十种回答，算是算不完的；强迫的棋后面，对方只有两三种回答。', '把计算花在“算得清楚、而且算错代价大”的地方。', '安静的棋也要做第 ⑤ 步的安全检查：它会不会让一个子没保护？',
        'Checks, captures, threats: calculate them, because his replies are few and clear. Quiet moves like developing or improving a piece: <b>don’t calculate 5 moves deep</b>; judge by principle: is the piece more active? Is the king safe? Does it give him a good square?', 'After a quiet move he has dozens of replies and you can never finish; after a forcing move he has two or three.', 'Calculation goes where it is clear and where mistakes are costly.', 'Quiet moves still get the step-⑤ safety check: does it leave something loose?']),
      ...tech(Z('技巧 3：先排除，再计算', 'Technique 3: rule out first, calculate second'), [
        '用最快的方法先把坏棋去掉：① “数一数”（会不会丢子）；② 棋理（是不是违反了基本原则，比如开局早出后、无故推王前的兵）。剩下的才去算。', '排除只要几秒钟，计算要几分钟。先排除，要算的就少了。', '不会在明显的坏棋上浪费时间。', '棋理有例外：如果一步“违反原则”的棋带直接威胁，还是要算一下。',
        'Drop bad moves the fastest way first: ① counting (does it lose material?); ② principles (does it break a basic rule, like an early queen or pushing pawns in front of your king for no reason?). Calculate only what’s left.', 'Ruling out takes seconds; calculating takes minutes. Rule out first and less is left to calculate.', 'No time wasted on obviously bad moves.', 'Principles have exceptions: if a “principle-breaking” move carries a direct threat, calculate it anyway.']),
      ...tech(Z('技巧 4：每条线只算一次，算到安静就停', 'Technique 4: each line once, stop when it’s quiet'), [
        '一条变化算完以后，用一句话评估（子力、王的安全、谁的子活跃），记住结论，<b>不再回头重算</b>。算到没有将军、吃子、直接威胁时就停。', '很多时间花在“再确认一次”上：同一条线算了两三遍，结论没变。', '思考有终点，时间能预估。', '如果真的不放心，就在第 ⑤ 步做 5 秒检查，而不是整条线重算。',
        'After calculating a line, judge it in one sentence (material, king safety, whose pieces are active), keep the conclusion, and <b>don’t recalculate it</b>. Stop when no checks, captures or direct threats remain.', 'Much time goes on “checking once more”: the same line two or three times with the same result.', 'Thinking has an end and a predictable cost.', 'If you’re really unsure, use the 5-second check in step ⑤ rather than recalculating the whole line.']),
      ...tech(Z('技巧 5：两步差不多时，选更安全的那个', 'Technique 5: when two moves are close, take the safer one'), [
        '如果两个候选看起来差不多好，<b>不要再花 5 分钟比较</b>：选更安全、更简单、更符合计划的那个，马上走。', '两步看起来差不多，通常真的差不多（Stockfish 里常常只差 0.1–0.2）。再想也很难分出来。', '省下一大块时间；也不容易因为想太多而选了更冒险的棋。', '如果其中一步是强迫的（带将军、吃子），先确认它不是直接赢棋。',
        'If two candidates look about equal, <b>don’t spend 5 more minutes comparing</b>: pick the safer, simpler one that fits the plan, and play it.', 'Moves that look equal usually are (often within 0.1–0.2 for Stockfish). More thought rarely separates them.', 'Saves a big chunk of time, and avoids overthinking into the riskier move.', 'If one of them is forcing (check, capture), first make sure it doesn’t simply win.']),
      ...tech(Z('技巧 6：唯一的棋、计划好的棋，马上走', 'Technique 6: only moves and planned moves, play at once'), [
        '必须吃回的子、唯一能救子的棋：马上走。上一步已经算好的变化，对方走了你预料的那一步：<b>不用重算</b>，做 5 秒检查就走。', '这些棋的答案在之前已经想过了，再想一次是重复劳动。', '一盘棋里有很多这种棋，每步省一点，加起来很多。', '对方走的不是你预料的那一步，就要停下来，回到第 ① 步。',
        'A forced recapture, the only move that saves a piece: play it at once. A line you calculated last move, and he played the expected reply: <b>don’t recalculate</b>; do the 5-second check and move.', 'The answer was already worked out; thinking again is repeated work.', 'There are many such moves in a game; a little saved each time adds up.', 'If he didn’t play what you expected, stop and go back to step ①.']),
      ...tech(Z('技巧 7：在对方的时间里想', 'Technique 7: think on his time'), [
        '对方在想的时候，猜他最可能的 2 步，并想好怎么回答。他一走，如果在你猜的里面，第 ①–④ 步已经做完了。', '对方的时间是免费的，你的钟不走。', '常常一半的思考都在对方的时间里完成。', '不要预先走棋（premove）；他走了别的，就重新开始。',
        'While he thinks, guess his 2 likeliest moves and prepare your answers. If he plays one, steps ①–④ are already done.', 'His time is free; your clock doesn’t run.', 'Often half your thinking happens on his time.', 'No premoves; if he plays something else, start again.']),
      ...tech(Z('技巧 8：走之前 5 秒安全检查', 'Technique 8: a 5-second safety check before moving'), [
        '选好着法、手还没碰棋子之前，最后看一次：<b>走完以后，对方有哪些将军和吃子？我有没有子没保护（走完数自己）？</b>', '大多数大失误不是算错，而是最后没看这一眼。5 秒钟能挡住它们。', '想得快也不会出大错：快和准可以同时做到。', '5 秒就是 5 秒：只看将军、吃子和没保护的子，不要在这里重新开始想。',
        'With the move chosen, before touching the piece, look once more: <b>after it, what checks and captures does he have? Is any piece of mine loose (count your own)?</b>', 'Most big mistakes aren’t miscalculations but skipping this last look. Five seconds stops them.', 'You can be fast and still not blunder: speed and accuracy together.', 'Five seconds means five: only checks, captures and loose pieces; don’t restart the whole think here.']),

      { t: 'h', text: Z('例子：同一个局面，两种想法', 'Example: one position, two ways of thinking') },
      {
        t: 'board', title: Z('封闭卡塔兰第 9 步：用五步流程想（Stockfish：e4 最好，+0.4）', 'Closed Catalan, move 9: the five-step routine (Stockfish: e4 is best, +0.4)'),
        fen: EX,
        note: Z('白方走。黑方刚走了 …b6。<br><b>慢的想法</b>（约 8 分钟）：b3？a4？h3？Rd1？Ne5？b4？e4？每一步都往下算 4–5 步，算完又回头比较……最后还是不确定。<br><b>五步流程</b>（约 2 分钟）：<br>① 他想干什么？…b6 准备 …Bb7，<b>没有威胁</b>。<br>② 局面需要什么？黑方用 c6、d5、e6 筑墙堵住长斜线，<b>计划：用 e4 推倒墙</b>（见“卡塔兰”一课）。<br>③ 排除：b3、a4、h3 和计划无关，去掉。候选：<b>e4</b>，或者先 Rd1 支持。<br>④ 只算 e4 之后黑方的强迫回答（每条只算一次）：…dxe4 Nxe4 Nxe4 Qxe4，白后到中心（约 +0.6）；…Nxe4 Nxe4 dxe4 Qxe4，一样（+0.6）；…dxc4 Nxc4（+0.4）；…Bb7 e5（+0.8）。都不差，而且 e4 格攻击 2 次、保护 2 次，不会白丢兵。<br>⑤ 5 秒检查：e4 之后黑方的吃子都算过了，没有将军，没有子没保护。<b>走 e4。</b>',
          'White to move; Black just played …b6.<br><b>The slow way</b> (about 8 minutes): b3? a4? h3? Rd1? Ne5? b4? e4? Each calculated 4–5 moves deep, then compared again… and still unsure.<br><b>The five-step routine</b> (about 2 minutes):<br>① What does he want? …b6 prepares …Bb7: <b>no threat</b>.<br>② What does the position need? Black has walled off the long diagonal with c6, d5, e6: <b>plan: knock the wall down with e4</b> (see the Catalan lesson).<br>③ Rule out: b3, a4, h3 have nothing to do with the plan; drop them. Candidates: <b>e4</b>, or Rd1 first.<br>④ Calculate only Black’s forcing replies to e4, each once: …dxe4 Nxe4 Nxe4 Qxe4, queen centralised (about +0.6); …Nxe4 Nxe4 dxe4 Qxe4, the same (+0.6); …dxc4 Nxc4 (+0.4); …Bb7 e5 (+0.8). All fine, and e4 is attacked twice and defended twice, so the pawn isn’t lost.<br>⑤ 5-second check: Black’s captures after e4 are all covered, no checks, nothing loose. <b>Play e4.</b>'),
        moves: [
          ['e4', Z('计划的那一步：推倒黑方的墙，打开长斜线和中心。', 'The planned move: knock down Black’s wall, opening the center and the long diagonal.'), ['p-contest']],
          ['dxe4', Z('黑方最自然的回答。', 'Black’s most natural reply.')],
          ['Nxe4', Z('吃回（唯一的棋，马上走：技巧 6）。', 'Recapture (an obvious move, played at once: Technique 6).')],
          ['Nxe4', ''],
          ['Qxe4', Z('白后站在中心，长斜线打开了。Stockfish 约 +0.6，白方舒服。整个过程只深算了强迫的变化。', 'The queen stands in the center and the long diagonal is open. Stockfish about +0.6: White is comfortable. Only the forcing lines were calculated deeply.'), ['p-center']],
        ],
      },
      { t: 'tip', html: Z('练习方法：每天下完一盘 rapid，挑一步你想了很久的棋，用五步流程重新想一遍，看看哪一步可以省时间（是不是没先定计划？是不是同一条线算了好几遍？）。', 'Practice: after each rapid game, pick one move you thought about for a long time and redo it with the five-step routine. Which step would have saved time (no plan first? the same line calculated several times?)') },
    ],
    fey: {
      ask: [Z('五步思考流程是哪五步？', 'What are the five steps of the routine?'), Z('为什么安静的棋不用算 5 步？', 'Why don’t quiet moves need calculating 5 moves deep?'), Z('两步差不多好的时候怎么办？', 'What do you do when two moves are about equal?')],
      check: [Z('他想干什么 → 局面需要什么 → 先排除 → 只算强迫的棋 → 5 秒检查', 'What does he want → what does the position need → rule out → calculate forcing moves → 5-second check'), Z('安静的棋后面对方有几十种回答，算不完；用棋理判断就够了', 'After a quiet move he has dozens of replies, impossible to finish; judging by principles is enough'), Z('选更安全、更符合计划的那个，马上走', 'Pick the safer one that fits the plan, and play it')],
      listener: [Z('拿例子里的局面讲给爸爸听：先说“慢的想法”，再用五步流程想一遍，说出每一步省了什么时间。', 'Use the example position with Dad: describe the slow way first, then go through the five steps, saying what time each step saves.')],
    },
    cards: [
      [Z('五步思考流程？', 'The five-step routine?'), Z('① 他想干什么 ② 局面需要什么（计划）③ 先排除 ④ 只算强迫的棋，每条线一次 ⑤ 5 秒检查再走', '① What does he want ② what does the position need (plan) ③ rule out ④ calculate forcing moves, each line once ⑤ 5-second check, then move')],
      [Z('哪些棋要深算，哪些不用？', 'Which moves need deep calculation, which don’t?'), Z('将军、吃子、威胁要算；安静的棋用棋理判断。', 'Checks, captures, threats: calculate. Quiet moves: judge by principles.')],
      [Z('“每条线只算一次”是什么意思？', 'What does “each line once” mean?'), Z('算完一条变化就记住结论，不回头重算；不放心就用 5 秒检查。', 'Calculate a line, keep the conclusion, don’t recalculate; if unsure, use the 5-second check.')],
    ],
  };
  (window.MAP_WHY = window.MAP_WHY || {})['p-routine'] = [Z('先定计划，候选只留 2–3 个', 'Plan first; keep 2–3 candidates'), Z('只深算将军、吃子、威胁', 'Calculate only checks, captures, threats'), Z('每条线只算一次，算到安静就停', 'Each line once; stop when quiet'), Z('差不多就选安全的，5 秒检查再走', 'Close call: take the safer; 5-second check')];
})();
