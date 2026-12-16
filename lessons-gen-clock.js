/* 时间管理训练：根据 一位 1600 分学生最近 9 个月 rapid 对局的钟表数据（chess.com 的 %clk），加上可操作的训练方法。插进“时间管理和防守将杀”一课。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const L = window.LESSONS['ev-time'];
  if (!L) return;
  const why4 = (rows) => ({
    zh: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table>`,
    en: `<table class="tbl why4">${rows.map((r) => `<tr><th>${r[2]}</th><td>${r[3]}</td></tr>`).join('')}</table>`,
  });
  // a = [怎么练, 为什么有效, 好处, 代价, how, why, benefit, cost]
  const method = (t, a) => [
    { t: 'h', text: t },
    { t: 'p', html: why4([['怎么练', a[0], 'How', a[4]], ['为什么有效', a[1], 'Why it works', a[5]], ['好处', a[2], 'Benefit', a[6]], ['代价 / 注意', a[3], 'Cost / watch out', a[7]]]) },
  ];
  const tbl = (rows) => `<table class="tbl">${rows.map((r, i) => `<tr>${r.map((c) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</table>`;

  const blocks = [
    { t: 'h', text: Z('二、时间都花在哪里（数据）', '2. Where one 1600 student’s time actually goes (data)') },
    { t: 'p', html: Z(`一位 1600 分学生的数据：2026 年 3 月到 11 月的 107 局 rapid（主要是 30 分钟、15+10、25+10），从每一步的钟表记录算出来：${tbl([
      ['', '30 分钟（42 局）', '15+10（43 局）', '25+10（22 局）'],
      ['第 10 步剩下', '92%', '99%', '97%'],
      ['第 20 步剩下', '<b>49%</b>', '<b>47%</b>', '<b>45%</b>'],
      ['第 30 步剩下', '<b>16%</b>', '<b>14%</b>', '<b>6%</b>'],
      ['钟一度低于 10% 的对局', '21 / 42', '29 / 43', '14 / 22'],
      ['长考（一步用掉 8% 以上）发生在第 11–20 步', '53 次', '93 次', '39 次'],
    ])}<b>结论很清楚：开局一点也不慢</b>（前 10 步只用了约 10% 的时间），<b>时间全花在第 11–20 步</b>：开局结束、要自己定计划的时候，一步接一步地长考。到第 30 步只剩一点点，后面的残局就只能靠运气。`,
    `One 1600 student’s data: 107 rapid games from March to November 2026 (mostly 30 min, 15+10, 25+10), computed from the clock on every move:${tbl([
      ['', '30 min (42)', '15+10 (43)', '25+10 (22)'],
      ['Left at move 10', '92%', '99%', '97%'],
      ['Left at move 20', '<b>49%</b>', '<b>47%</b>', '<b>45%</b>'],
      ['Left at move 30', '<b>16%</b>', '<b>14%</b>', '<b>6%</b>'],
      ['Games where the clock dropped below 10%', '21 / 42', '29 / 43', '14 / 22'],
      ['Long thinks (8%+ of the clock on one move) at moves 11–20', '53', '93', '39'],
    ])}<b>The picture is clear: the opening isn’t slow</b> (only about 10% used in the first 10 moves). <b>The time goes on moves 11–20</b>: once the opening ends and he must make his own plan, he thinks long, move after move. By move 30 almost nothing is left, and the endgame is played on luck.`) },
    { t: 'key', html: Z('所以训练的重点不是“下快一点”，而是：<br>① <b>开局结束时，已经知道计划</b>（不用在第 11–20 步从头想）；<br>② <b>长考只给关键时刻</b>，每盘有“长考预算”；<br>③ <b>按检查点看钟</b>，早一点发现自己慢了；<br>④ <b>时间不够时有固定的应对</b>。', 'So the goal isn’t “play faster”. It is:<br>① <b>know the plan when the opening ends</b> (no thinking from scratch at moves 11–20);<br>② <b>save long thinks for critical moments</b>, with a budget per game;<br>③ <b>check the clock at checkpoints</b>, to notice early when you’re behind;<br>④ <b>have a fixed routine for time trouble</b>.') },

    { t: 'h', text: Z('三、钟表检查点（打印出来贴在桌上）', '3. Clock checkpoints (print and keep by the board)') },
    { t: 'p', html: Z(`${tbl([
      ['时限', '第 10 步', '第 20 步', '第 30 步', '第 40 步'],
      ['30 分钟（无加秒）', '≥ 27 分', '<b>≥ 20 分</b>', '<b>≥ 12 分</b>', '≥ 6 分'],
      ['15+10', '≥ 14 分', '<b>≥ 10 分</b>', '<b>≥ 7 分</b>', '≥ 5 分'],
      ['25+10', '≥ 23 分', '<b>≥ 16 分</b>', '<b>≥ 11 分</b>', '≥ 7 分'],
    ])}有加秒（+10）时，每走一步都会加 10 秒，所以后面不用剩太多；没有加秒（30 分钟）时，<b>一定要留到第 40 步还有 6 分钟</b>，否则残局会超时。<br>在第 20 步和第 30 步看一眼钟：<b>低于检查点，就进入“省时模式”</b>：接下来的 5 步，每步不超过 30 秒，除非对方有直接威胁。`,
    `${tbl([
      ['Time control', 'Move 10', 'Move 20', 'Move 30', 'Move 40'],
      ['30 min (no increment)', '≥ 27 min', '<b>≥ 20 min</b>', '<b>≥ 12 min</b>', '≥ 6 min'],
      ['15+10', '≥ 14 min', '<b>≥ 10 min</b>', '<b>≥ 7 min</b>', '≥ 5 min'],
      ['25+10', '≥ 23 min', '<b>≥ 16 min</b>', '<b>≥ 11 min</b>', '≥ 7 min'],
    ])}With an increment (+10) every move adds 10 seconds, so less needs to be kept; with no increment (30 min) <b>keep 6 minutes for move 40</b>, or the endgame is lost on time.<br>Glance at the clock at moves 20 and 30: <b>below the checkpoint, switch to “saving mode”</b>: the next 5 moves get at most 30 seconds each, unless he has a direct threat.`) },

    { t: 'h', text: Z('四、9 种训练方法', '4. Nine training methods') },
    ...method(Z('方法 1：每个开局准备“开局之后的计划”', 'Method 1: prepare the plan that follows each opening'), [
      '为自己的每个开局写下<b>三个关键词的计划</b>，比如卡塔兰：“Rc1–Rd1 占线、Ne5 打 c6、e4 推中心”；西西里坎氏：“…Qc7 控 e5、…b5 后翼、…d5 突破”。每次开局结束，先念一遍再走。', '他的长考集中在第 11–20 步，正是开局刚结束、要自己定计划的时候。<b>计划提前准备好，这段时间就不用从头想</b>。', '第 11–20 步可以省下一大半时间；计划也更有方向。', '计划是“方向”不是“着法”：对方走了意外的棋，仍然要想；不要硬走准备好的计划。',
      'For each opening write a <b>three-keyword plan</b>, e.g. Catalan: “Rc1–Rd1 on the files, Ne5 hitting c6, e4 in the center”; Sicilian Kan: “…Qc7 on e5, …b5 on the queenside, the …d5 break”. When the opening ends, say it before moving.', 'His long thinks cluster at moves 11–20, exactly when the opening ends and he must invent a plan. <b>With the plan ready, he doesn’t start from zero</b>.', 'Saves most of the time spent at moves 11–20, and the play gets a clearer direction.', 'A plan is a direction, not moves: after a surprise he still has to think; don’t force a prepared plan.']),
    ...method(Z('方法 2：长考预算：每盘最多 3 次', 'Method 2: a long-think budget: three per game'), [
      '规定每盘最多 3 次“长考”（30 分钟棋 3 分钟以上、15+10 棋 1.5 分钟以上）。长考之前先问：<b>这是关键时刻吗？</b>（对方有威胁、要不要换子、兵的突破、要进残局、对方走了意外的棋）不是，就 30 秒内走。', '时间像零花钱：<b>大钱只花在大东西上</b>。他现在是在每个中局着法上都花大钱。', '关键时刻真的有时间想；普通着法不再拖时间。', '刚开始会觉得“没想完就走了”。没关系：普通局面里，第二好的棋通常也够好。',
      'Allow at most 3 long thinks per game (3+ minutes in 30-minute games, 1.5+ in 15+10). Before one, ask: <b>is this a critical moment?</b> (a threat, a trade decision, a pawn break, going into an endgame, a surprise move). If not, move within 30 seconds.', 'Time is pocket money: <b>spend big only on big things</b>. Right now he spends big on every middlegame move.', 'Real time for the moments that matter; ordinary moves stop draining the clock.', 'At first it feels like moving before finishing. Fine: in ordinary positions the second-best move is usually good enough.']),
    ...method(Z('方法 3：两三个候选，算到安静就停', 'Method 3: two or three candidates, stop when it’s quiet'), [
      '每次想棋：先列出<b>2–3 个候选着法</b>，每个算到局面安静（没有将军、吃子、直接威胁）为止，然后比较、选一个。<b>不要一直找“更好的”</b>；两步差不多时，选更安全的那个。', '长考常常不是算得深，而是<b>在很多着法之间来回犹豫</b>。限定候选数量，思考就有终点。', '想得更有条理，时间可以预估；也减少“想了很久却走了第一个想到的棋”。', '候选太少可能漏掉好棋：先做“每步三问”（将军、吃子、威胁），再选候选。',
      'Every think: list <b>2–3 candidate moves</b>, calculate each until the position is quiet (no checks, captures or direct threats), compare, choose. <b>Don’t keep hunting for something better</b>; when two moves are close, pick the safer.', 'Long thinks are often not deep calculation but <b>wavering between many moves</b>. A fixed candidate list gives the think an end point.', 'More organised thinking with a predictable cost; fewer cases of “thought for ages, then played my first idea”.', 'Too few candidates can miss the best move: run the three questions (checks, captures, threats) first, then choose candidates.']),
    ...method(Z('方法 4：在对方的时间里想', 'Method 4: think on the opponent’s time'), [
      '对方在想的时候，不要看别的地方。做两件事：① 猜他最可能走的 2 步；② 想好我对每一步的回答。他一走，如果在你猜的里面，<b>马上检查一遍再走</b>。', '对方想的时间是“免费”的。用来准备回答，自己的钟就不用走。', '常常能省下一半的思考时间，尤其在对方想得久的时候。', '不要“预先走棋”（premove）：对方走了别的，你的准备就要放下，重新做每步三问。',
      'While he thinks, don’t look away. Do two things: ① guess his 2 most likely moves; ② prepare your answer to each. If he plays one of them, <b>check once and move</b>.', 'His thinking time is free. Use it to prepare, and your own clock doesn’t run.', 'Often saves half the thinking time, especially when he thinks long.', 'No premoves: if he plays something else, drop the preparation and run the three questions again.']),
    ...method(Z('方法 5：限时谜题，练“一眼看出来”', 'Method 5: timed puzzles to build instant recognition'), [
      '每天 10 道谜题，<b>每题限 30 秒</b>（用手机计时，或在 chess.com 做 Puzzle Rush）。30 秒没找到就看答案，记住图形。再每周做一次“慢题”（不限时，练计算）。', '计算慢，常常是因为<b>图形认不出来</b>，每次都从头算。认识的图形越多，想得越快。', '战术更快更准；中局里能更快排除坏棋。', '只做快题会让人着急乱走：快题练认图形，慢题练计算，两种都要。',
      '10 puzzles a day, <b>30 seconds each</b> (phone timer, or Puzzle Rush on chess.com). Not found in 30 s? Look at the answer and remember the pattern. Once a week, do slow puzzles (untimed, for calculation).', 'Slow thinking often comes from <b>not recognising patterns</b> and calculating from scratch. The more patterns, the faster the thinking.', 'Faster, more accurate tactics; bad moves are ruled out sooner in the middlegame.', 'Only fast puzzles breeds rushing: fast ones train recognition, slow ones train calculation; do both.']),
    ...method(Z('方法 6：时间不够时的固定套路', 'Method 6: a fixed routine for time trouble'), [
      '钟低于 2 分钟（或 10%）时，<b>只做这四件事</b>：① 先看对方有没有将军和吃子；② 走<b>安全的棋</b>，不找最好的；③ 让所有的子都有保护；④ 不开新的战线、不主动弃子。能换子就换（局面简单了，走得更快）。', '时间紧张时的大失误几乎都是漏看对方的威胁或者子没保护。一个固定的套路，比临时想更可靠。', '不会在最后几分钟把赢棋送掉；超时的局数会明显减少。', '套路是保命，不是赢棋：时间多的时候，不要用它代替思考。',
      'Below 2 minutes (or 10%), <b>do only these four things</b>: ① first look for his checks and captures; ② play a <b>safe move</b>, not the best; ③ keep every piece protected; ④ open no new fronts and sacrifice nothing. Trade when you can (simpler positions are quicker to play).', 'Time-trouble blunders are almost always missed threats or loose pieces. A fixed routine is more reliable than improvising.', 'Fewer won games thrown away in the last minutes, and far fewer losses on time.', 'The routine is for survival, not for winning: with time on the clock, don’t let it replace thinking.']),
    ...method(Z('方法 7：训练对局：给自己加一条规则', 'Method 7: training games with one extra rule'), [
      '每周下 3 盘 15+10 当训练，每盘只练一条规则：比如“第 20 步至少剩 10 分钟”或“长考不超过 3 次”。下完记下：<b>第 20 步剩几分钟？长考了几次？</b>', '规则一次只练一条，才容易变成习惯；记录下来，才知道自己有没有进步。', '一个月就能看到第 20、30 步剩下的时间变多。', '训练对局的成绩不重要：为了练规则输掉一盘也没关系。',
      'Each week play 3 games of 15+10 as training, each with one rule: e.g. “at least 10 minutes left at move 20” or “no more than 3 long thinks”. Afterwards write down: <b>time left at move 20? number of long thinks?</b>', 'One rule at a time becomes a habit; writing it down shows whether it’s working.', 'Within a month, more time left at moves 20 and 30.', 'The result of a training game doesn’t matter: losing one while practising the rule is fine.']),
    ...method(Z('方法 8：偶尔下快一点的棋，但不拿它分析', 'Method 8: play some faster games, but don’t analyse them'), [
      '每周 1–2 次 10+5：目的只是练“快速做决定”和“时间不够时的套路”。<b>分析和错题本只用 rapid</b>，因为快棋没时间想，失误不代表真实的判断。', '在快棋里，“不够完美也要走”是被逼出来的；这个感觉带回慢棋，长考就会少。', '决定变快；也更熟悉时间紧张时的感觉，不会慌。', '快棋下太多会养成随手走的习惯：每周最多两次，而且不要把快棋当成主要的比赛。',
      '1–2 games of 10+5 a week, purely to practise quick decisions and the time-trouble routine. <b>Use only rapid games for analysis and the mistake notebook</b>: fast games don’t show real judgement.', 'In faster games, “move even if it’s not perfect” is forced on you; bring that feeling back to rapid and long thinks shrink.', 'Quicker decisions, and familiarity with time pressure so it doesn’t cause panic.', 'Too many fast games breed careless moves: at most twice a week, never the main event.']),
    ...method(Z('方法 9：复盘时看钟', 'Method 9: review the clock, not just the moves'), [
      '每盘输掉的 rapid，复盘时看三件事：① 第 20 步剩几分钟？② 最长的一次想了多久、在第几步？那是关键时刻吗？③ 大错发生时还剩多少时间？（错题本里标了“当时时间已经很紧”的题，就是这一类。）', '只看着法，看不到时间问题；<b>把时间写下来，问题就看得见</b>。', '一个月后能清楚看到：时间是不是还在第 11–20 步被用光。', '多花几分钟复盘；可以只看输掉的棋。',
      'For each lost rapid game, check three things: ① time left at move 20? ② the longest think: how long, on which move, and was it critical? ③ time left at the big mistake? (Notebook puzzles marked “you were short on time” are exactly these.)', 'Looking only at moves hides the time problem; <b>write the times down and it becomes visible</b>.', 'After a month you can clearly see whether time is still burning at moves 11–20.', 'A few extra minutes of review; losses only is enough.']),

    { t: 'h', text: Z('五、每周训练计划（建议）', '5. A weekly plan (suggested)') },
    { t: 'p', html: Z(tbl([
      ['', '内容', '时间'],
      ['每天', '10 道限时谜题（每题 30 秒）', '10 分钟'],
      ['每天', '比赛前念一遍“赛前口诀”里的时间口诀和自己开局的三个关键词', '1 分钟'],
      ['每周 3 次', '15+10 训练对局，每盘练一条规则（检查点 / 长考预算）', '各 40 分钟'],
      ['每周 1–2 次', '10+5，只练快速决定和时间不够时的套路', '各 20 分钟'],
      ['每周 1 次', '复盘：输掉的 rapid 看钟（第 20 步、最长的长考、大错时的时间）', '20 分钟'],
      ['每周 1 次', '慢题（不限时）或错题本', '20 分钟'],
    ]), tbl([
      ['', 'What', 'Time'],
      ['Daily', '10 timed puzzles (30 s each)', '10 min'],
      ['Daily', 'Before playing: the clock rhyme from “Pre-game” and your opening’s three keywords', '1 min'],
      ['3× a week', '15+10 training games, one rule each (checkpoints / long-think budget)', '40 min each'],
      ['1–2× a week', '10+5, only for quick decisions and the time-trouble routine', '20 min each'],
      ['Weekly', 'Review lost rapid games by the clock (move 20, longest think, time at the big mistake)', '20 min'],
      ['Weekly', 'Slow (untimed) puzzles or the mistake notebook', '20 min'],
    ])) },
    { t: 'tip', html: Z('爸爸可以帮的忙：每盘 rapid 下完，只问两个问题：<b>“第 20 步剩几分钟？”“哪一步想得最久，那是关键时刻吗？”</b>写在本子上。一个月后对比，就知道训练有没有用。', 'How Dad can help: after each rapid game ask just two questions: <b>“How much time was left at move 20?” “Which move took longest, and was it a critical moment?”</b> Write the answers down. Compare after a month to see if the training works.') },
  ];

  const k = L.blocks.findIndex((b) => b.t === 'h' && b.text && b.text.zh.startsWith('二、'));
  if (k >= 0) L.blocks[k] = { t: 'h', text: Z('六、防守将杀：先看王', '6. Defending mates: king first') };
  L.blocks.splice(k >= 0 ? k : L.blocks.length, 0, ...blocks);
  L.title = Z('时间管理：训练方法和防守将杀', 'Time management: training methods & defending mates');
  L.cards.push(
    [Z('时间主要花在哪里？', 'Where does one 1600 student’s time mostly go?'), Z('第 11–20 步：开局结束、要自己定计划的时候。第 20 步只剩不到一半，第 30 步只剩 6–16%。', 'Moves 11–20: when the opening ends and he must make a plan. Under half the clock is left at move 20, and 6–16% at move 30.')],
    [Z('每盘最多几次长考？长考之前先问什么？', 'How many long thinks per game, and what do you ask first?'), Z('最多 3 次；先问“这是关键时刻吗？”（威胁、换子、突破、进残局、意外的棋）', 'At most 3; ask “is this a critical moment?” (threat, trade, break, endgame, surprise)')],
    [Z('时间不够时的四件事？', 'The four things in time trouble?'), Z('先看对方将军吃子；走安全的棋；所有子有保护；不开新战线、能换就换。', 'Check his checks and captures; play safe; keep pieces protected; no new fronts, trade when possible.')],
  );
  L.fey.ask.push(Z('时间为什么总在第 11–20 步用完？用哪两种方法解决？', 'Why does one 1600 student’s time run out at moves 11–20, and which two methods fix it?'));
  L.fey.check.push(Z('开局结束要自己定计划；方法 1（准备开局之后的计划）和方法 2（长考预算）', 'He has to invent a plan when the opening ends; Method 1 (prepare the post-opening plan) and Method 2 (long-think budget)'));
  (window.MAP_WHY = window.MAP_WHY || {})['ev-time'] = [Z('时间都花在第 11–20 步：提前准备开局之后的计划', 'Time goes at moves 11–20: prepare the post-opening plan'), Z('每盘最多 3 次长考，只给关键时刻', 'At most 3 long thinks, only for critical moments'), Z('第 20、30 步按检查点看钟', 'Check the clock at moves 20 and 30'), Z('时间不够：安全、保护、简化', 'Time trouble: safe, protected, simplify')];
})();
