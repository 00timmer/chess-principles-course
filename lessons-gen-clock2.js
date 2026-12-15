/* 书签：时间紧张怎么办。把散在几课里的方法（时间管理、钟表检查点、思考流程的省时技巧、想对方的棋、赢棋书签）按顺序串成一张卡，每一步都链接到详细讲解。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const A = (id, zh, en) => Z(`<a href="#${id}">${zh} →</a>`, `<a href="#${id}">${en} →</a>`);
  const links = (arr) => ({ t: 'p', html: Z(`📖 详细讲解：${arr.map(([id, zh, en]) => A(id, zh, en).zh).join('　')}`, `📖 Full lessons: ${arr.map(([id, zh, en]) => A(id, zh, en).en).join('  ')}`) });

  window.LESSONS['p-clock'] = {
    title: Z('书签：时间紧张怎么办', 'Bookmark: what to do when time is short'),
    node: Z('时间紧张', 'Short of time'),
    oneLine: Z('时间紧张时，好棋也会走成坏棋：手一快，就漏看威胁；手一慢，就超时。时间紧张时目标变了：<b>不是找最好的棋，是找安全的棋</b>。按顺序做：<b>① 第 20、30 步看钟 → ② 低于检查点就进入省时模式 → ③ 只做最短的检查 → ④ 选安全简单的棋 → ⑤ 用对方的时间和加秒</b>。最好的办法是不让时间紧张发生：开局快、长考少。',
      'Short of time, good players make bad moves: rush and you miss a threat; dawdle and you lose on time. The goal changes: <b>not the best move, but a safe one</b>. In order: <b>① check the clock at moves 20 and 30 → ② below the checkpoint, switch to saving mode → ③ do only the shortest check → ④ choose safe, simple moves → ⑤ use his time and the increment</b>. Best of all, don’t get there: play the opening fast and think long rarely.'),
    blocks: [
      { t: 'key', html: Z(
        '<b>📌 书签：时间紧张怎么办</b>（打印出来放在棋盘边）<br>'
        + '① <b>第 20、30 步看钟</b>：第 20 步至少剩一半时间。<br>'
        + '② <b>低于检查点：省时模式</b>：接下来 5 步，每步不超过 30 秒，除非对方有直接威胁。<br>'
        + '③ <b>只做最短的检查</b>（10 秒）：他刚走的子打谁？他有没有将军、吃子？我的王安全吗？<br>'
        + '④ <b>选安全的棋，不找最好的</b>：不丢子、不给将军、局面简单。领先就换子，算不清的弃子不走。<br>'
        + '⑤ <b>用对方的时间和加秒</b>：他想的时候你也想；有加秒时，简单的棋快走，把秒攒起来。<br>'
        + '<span class="muted">预防最好：开局按口诀快走，长考最多三次（先问关不关键），开局一走完就说出计划。</span>',
        '<b>📌 Bookmark: what to do when time is short</b> (print it and keep it by the board)<br>'
        + '① <b>Check the clock at moves 20 and 30</b>: at move 20 at least half your time should be left.<br>'
        + '② <b>Below the checkpoint: saving mode</b>: the next 5 moves get at most 30 seconds each, unless he has a direct threat.<br>'
        + '③ <b>Only the shortest check</b> (10 seconds): what does the piece he moved hit? Any check or capture for him? Is my king safe?<br>'
        + '④ <b>Safe moves, not best moves</b>: don’t drop material, don’t allow checks, keep it simple. Ahead? Trade. Unclear sacrifice? Don’t.<br>'
        + '⑤ <b>Use his time and the increment</b>: think while he thinks; with an increment, play simple moves fast and bank the seconds.<br>'
        + '<span class="muted">Prevention is best: play the opening fast by the rhymes, think long at most three times (ask “is it critical?” first), and say your plan as soon as the opening ends.</span>') },
      { t: 'plain', html: Z('像考试快交卷了：剩 5 分钟时不去做最难的那道附加题，而是把会做的题<b>检查一遍、写对</b>。分数主要丢在“会做但写错”，不是“不会做”。',
        'Like the end of an exam: with 5 minutes left you don’t attempt the hardest bonus question; you <b>check and finish the ones you know</b>. Most marks are lost on “knew it but got it wrong”, not on “didn’t know”.') },

      { t: 'h', text: Z('① 第 20、30 步看钟', '① Check the clock at moves 20 and 30') },
      { t: 'p', html: Z('时间不是一下子没的，是一步一步慢慢花掉的。只在两个时刻看钟就够了：<b>第 20 步至少剩一半</b>，第 30 步还要剩下够走完残局的时间。每种时限的检查点（比如 15+10、30 分钟、25+10）都列在详细讲解的表里。',
        'Time doesn’t vanish all at once; it drains move by move. Two glances are enough: <b>at move 20 at least half should be left</b>, and at move 30 enough to play the endgame. The checkpoints for each time control (15+10, 30 minutes, 25+10…) are in the table in the full lesson.') },
      links([['ev-time', '时间管理（钟表检查点的表）', 'Time management (the checkpoint table)']]),

      { t: 'h', text: Z('② 低于检查点：省时模式', '② Below the checkpoint: saving mode') },
      { t: 'p', html: Z('低于检查点，不要慌，也不要突然乱走。进入<b>省时模式</b>：接下来 5 步，每步不超过 30 秒。只有对方有<b>直接威胁</b>（将军、吃子、捉双）时才多想。安静的棋按棋理走：子往中间、车上开放线、王留透气孔。',
        'Below the checkpoint, don’t panic and don’t start playing randomly. Switch to <b>saving mode</b>: at most 30 seconds a move for the next 5 moves. Think longer only when he has a <b>direct threat</b> (check, capture, fork). Quiet moves follow principles: pieces to the center, rooks to open files, air for the king.') },
      { t: 'choice', q: Z('15+10 的棋，第 20 步你只剩 6 分钟（检查点是 10 分钟），对方没有威胁。怎么办？', 'In 15+10, at move 20 you have only 6 minutes (the checkpoint is 10). He has no threats. What now?'),
        options: [Z('慢慢想，把这一步想清楚再说', 'Take your time and get this move exactly right'), Z('进入省时模式：接下来 5 步，每步不超过 30 秒，按计划和棋理走', 'Saving mode: next 5 moves at most 30 seconds each, following your plan and principles'), Z('越来越快，每步 2 秒', 'Go faster and faster, 2 seconds a move')],
        answer: 1, explain: Z('没有威胁的安静局面，用棋理和计划就能走得又快又不差；省下的时间留给后面的关键时刻。每步 2 秒会漏看威胁。', 'In a quiet position, principles and your plan give fast, decent moves; the saved time goes to later critical moments. Two seconds a move will miss threats.') },
      links([['p-routine', '思考流程（技巧 2：安静的棋用棋理判断）', 'Thinking routine (technique 2: judge quiet moves by principle)'], ['p-plan', '书签：开局走完怎么定计划', 'Bookmark: making a plan']]),

      { t: 'h', text: Z('③ 只做最短的检查（10 秒）', '③ Only the shortest check (10 seconds)') },
      { t: 'p', html: Z('时间紧张时，深算省掉，但<b>检查不能省</b>：大多数时间紧张的大错，不是算错，而是没看对方的威胁。只问三句：<br>• 他刚走的子打到谁？<br>• 我走完，他有没有将军、吃子？<br>• 我的王安全吗（底线、对方的后离王多近）？',
        'Short of time, skip deep calculation but <b>never the check</b>: most time-trouble blunders aren’t miscalculations but missed threats. Ask only three things:<br>• What does the piece he just moved hit?<br>• After my move, does he have a check or capture?<br>• Is my king safe (back rank, how close is his queen)?') },
      links([['p-opp', '书签：想对方的棋（一看、二找）', 'Bookmark: his moves (look, search)'], ['ev-time', '王的 10 秒检查', 'The 10-second king check']]),

      { t: 'h', text: Z('④ 选安全的棋，不找最好的', '④ Safe moves, not best moves') },
      { t: 'p', html: Z('时间少的时候，<b>“不输”比“赢得漂亮”重要</b>：<br>• 两步差不多，选更简单的；<br>• 算不清的弃子、复杂的组合：不走；<br>• 领先时换子，局面越简单越好赢；<br>• 落后时也别乱冲，对方也可能时间紧张，先稳住。',
        'Short of time, <b>“not losing” beats “winning beautifully”</b>:<br>• two moves about equal: take the simpler;<br>• unclear sacrifices, complicated combinations: skip them;<br>• ahead: trade, the simpler the easier to win;<br>• behind: don’t lash out; he may be short of time too, so steady first.') },
      { t: 'choice', q: Z('你只剩 1 分钟。有两步：一步是漂亮的弃后，你觉得能杀王但算不清；一步是简单地保护你的马。选哪个？', 'You have 1 minute left. Two moves: a beautiful queen sacrifice you think mates but can’t calculate, or simply protecting your knight. Which?'),
        options: [Z('弃后，赢得漂亮', 'The queen sacrifice: win beautifully'), Z('保护马，安全第一', 'Protect the knight: safety first')],
        answer: 1, explain: Z('算不清的弃子，在 1 分钟里多半会算错；算错了就直接输。保护马以后局面还在，还有加秒和下一步。', 'A sacrifice you can’t calculate will usually go wrong in one minute, and then you lose at once. After protecting the knight the game goes on, with the increment and another move to come.') },
      links([['p-win', '书签：领先了怎么赢下来', 'Bookmark: winning a won position'], ['p-routine', '思考流程（技巧 5：选更安全的）', 'Thinking routine (technique 5: take the safer move)']]),

      { t: 'h', text: Z('⑤ 用对方的时间和加秒', '⑤ Use his time and the increment') },
      { t: 'p', html: Z('对方在想的时候，你的钟是停的：这时候猜他最可能的 2 步，想好怎么回答。他一走，你几秒就能走。<br>有加秒（比如 +10）时，每走一步就多 10 秒：<b>简单的棋（唯一的吃回、计划好的棋）马上走</b>，加秒就慢慢攒起来了。没有加秒时，更要早点省时间。',
        'While he thinks, your clock is stopped: guess his 2 likeliest moves and prepare answers, so when he moves you need only seconds.<br>With an increment (say +10), every move adds 10 seconds: <b>play simple moves (forced recaptures, planned moves) at once</b> and the seconds pile up. Without an increment, start saving earlier.') },
      links([['p-routine', '思考流程（技巧 6、7）', 'Thinking routine (techniques 6 and 7)']]),

      { t: 'h', text: Z('预防：不让时间紧张发生', 'Prevention: don’t get short of time') },
      { t: 'p', html: Z(`时间紧张常常在开局和中局开始时就埋下了：开局想太久、中局开始不知道干什么、同一步想好几遍。<br>• <b>开局按口诀快走</b>（${A('pr-opening', '开局原则', '').zh}）；<br>• <b>开局一走完就说出计划</b>（${A('p-plan', '定计划书签', '').zh}），后面的棋就快了；<br>• <b>长考最多三次</b>，先问“这一步关不关键”（${A('ev-time', '哪些是关键时刻', '').zh}）；<br>• <b>每条线只算一次</b>（${A('p-routine', '思考流程技巧 4', '').zh}）。`,
        `Time trouble is usually planted in the opening and early middlegame: thinking too long in the opening, not knowing what to do after it, recalculating the same line.<br>• <b>Play the opening fast by the rhymes</b> (${A('pr-opening', '', 'opening principles').en});<br>• <b>say your plan as soon as the opening ends</b> (${A('p-plan', '', 'planning bookmark').en}) and later moves get quicker;<br>• <b>three long thinks at most</b>, after asking “is it critical?” (${A('ev-time', '', 'critical moments').en});<br>• <b>each line once</b> (${A('p-routine', '', 'routine technique 4').en}).`) },
      { t: 'tip', html: Z('练习方法：下一盘 rapid 时，在记谱纸的第 20 行和第 30 行画一个小钟。走到那里，看一眼钟，把剩下的时间写在旁边。下完以后和检查点比一比。',
        'Practice: in your next rapid game, draw a small clock on lines 20 and 30 of the scoresheet. When you get there, glance at the clock and write the time next to it. Afterwards compare with the checkpoints.') },
    ],
    fey: {
      ask: [Z('时间紧张时，下棋的目标有什么变化？', 'When short of time, how does the goal change?'), Z('什么是“省时模式”？什么时候进入？', 'What is “saving mode” and when do you switch to it?'), Z('时间紧张时哪一步不能省？', 'Which step can’t be skipped when short of time?')],
      check: [Z('从“找最好的棋”变成“找安全的棋”', 'From “the best move” to “a safe move”'), Z('第 20 或 30 步低于检查点时，接下来 5 步每步不超过 30 秒，除非对方有直接威胁', 'Below the checkpoint at move 20 or 30: next 5 moves at most 30 seconds each, unless he has a direct threat'), Z('最短的检查：他刚走的子打谁、他有没有将军吃子、我的王安全吗', 'The shortest check: what his moved piece hits, any check or capture for him, is my king safe')],
      listener: [Z('用“考试快交卷”讲给爸爸：为什么剩 5 分钟时不做附加题？对应书签的哪一步？', 'Explain with “the end of an exam”: why skip the bonus question with 5 minutes left, and which step does that match?')],
    },
    cards: [
      [Z('时间紧张书签？', 'Time-trouble bookmark?'), Z('① 第 20、30 步看钟 ② 低于检查点：每步 ≤30 秒 ③ 只做最短的检查：他打谁、他有将军吃子吗、我的王安全吗 ④ 选安全的棋，不找最好的 ⑤ 用对方的时间和加秒', '① clock at moves 20 and 30 ② below checkpoint: ≤30 seconds a move ③ shortest check: what he hits, his checks/captures, my king ④ safe moves, not best ⑤ use his time and the increment')],
      [Z('只剩 1 分钟，算不清的漂亮弃子走不走？', '1 minute left: play a beautiful sacrifice you can’t calculate?'), Z('不走。选简单安全的棋。', 'No. Choose the simple, safe move.')],
    ],
  };
  (window.MAP_WHY = window.MAP_WHY || {})['p-clock'] = [Z('第 20 步至少剩一半', 'At move 20, half the time left'), Z('低于检查点：每步 30 秒', 'Below checkpoint: 30 seconds a move'), Z('时间少：找安全的棋', 'Short of time: find a safe move')];
})();
