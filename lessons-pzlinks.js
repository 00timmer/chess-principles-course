/* 把战术谜题接到棋理课和开局课上：每课最后加一组“相关谜题”（lichess，按主题或按开局挑选）。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const L = window.LESSONS;
  // [课, 谜题主题, 说明]
  const LINKS = [
    // 开局原则
    ['p-center', ['op:Italian_Game', 'op:Queens_Gambit_Declined', 'opening'], Z('开局阶段的实战题：看谁控制了中心，谁的子更快出来。', 'Opening-phase puzzles: notice who controls the center and whose pieces are out first.')],
    ['p-contest', ['op:French_Defense', 'op:Caro-Kann_Defense', 'op:Slav_Defense'], Z('这几个开局都是“双方争中心”：做题时先说出中心的兵形。', 'These openings are all central fights: name the center structure before solving.')],
    ['p-develop', ['opening', 'attackingF2F7'], Z('出子慢、王还在中心的一方，最容易被开局战术打中。', 'The side that develops slowly with the king still in the center is the one hit by opening tactics.')],
    ['p-king', ['exposedKing', 'attackingF2F7', 'backRankMate'], Z('王不安全会怎样？这些题里都有一个暴露的王或者弱的 f7、底线。', 'What happens when the king is unsafe? Each puzzle has an exposed king, a weak f7 or a weak back rank.')],
    ['p-castle', ['kingsideAttack', 'queensideAttack'], Z('易位以后的进攻：短易位的王怎么被攻，长易位的王怎么被攻。', 'Attacks after castling: how a short-castled king and a long-castled king get attacked.')],
    ['p-tempo', ['opening', 'attackingF2F7'], Z('浪费步数的一方常常在开局就被罚。', 'The side that wastes tempi often gets punished in the opening.')],
    ['pr-opening', ['opening', 'attackingF2F7', 'op:Italian_Game'], Z('把开局 12 条用到实战题里：每题先说“谁违反了哪条原则”。', 'Apply the 12 opening principles: for each puzzle, first say who broke which principle.')],
    // 思考方法
    ['p-think', null, Z('混合题：每题都先做“每步三问”。', 'Mixed puzzles: run the three questions first every time.')],
    ['p-count', ['hangingPiece', 'capturingDefender'], Z('数一数：攻击几次、保护几次？', 'Count: how many attackers, how many defenders?')],
    ['p-trade', ['pawnEndgame', 'rookEndgame'], Z('换子以后的残局：换对了就是赢棋残局。', 'Endgames after trades: the right trade gives a winning ending.')],
    ['p-pressure', ['defensiveMove', 'quietMove'], Z('预防和防守：先看对方想干什么。', 'Prophylaxis and defence: first see what he wants.')],
    // 棋理大全
    ['pr-middlegame', ['quietMove', 'kingsideAttack', 'xRayAttack'], Z('中局的战术常常来自好的计划：子放对了，战术自己会出现。', 'Middlegame tactics grow out of good plans: put the pieces right and tactics appear.')],
    ['pr-tactics', null, Z('混合题：自己判断是哪种战术。', 'Mixed puzzles: decide which tactic it is yourself.')],
    ['pr-endgame', ['pawnEndgame', 'rookEndgame', 'advancedPawn'], Z('残局原则的实战题。', 'Endgame principles in real positions.')],
    ['pr-practical', ['defensiveMove', 'intermezzo'], Z('实战里最常见的：大优时先看对方的反击。', 'The most common practical skill: look at his counterplay when you’re winning.')],
    ['pr-defense', ['defensiveMove', 'intermezzo', 'quietMove'], Z('防守题：找挡住威胁、同时不丢东西的一步。', 'Defence puzzles: find the move that stops the threat without losing anything.')],
    ['pr-structures', ['op:French_Defense', 'op:Caro-Kann_Defense', 'op:Queens_Gambit_Declined'], Z('这些开局的兵形（兵链、孤兵、卡尔斯巴德）里出现的战术。', 'Tactics from the structures of these openings (pawn chains, IQPs, Carlsbad).')],
    ['pr-attack', ['kingsideAttack', 'exposedKing', 'sacrifice'], Z('攻王题：数一数进攻的子和防守的子。', 'Attack puzzles: count attackers against defenders.')],
    ['pr-calculation', ['mateIn3', 'mateIn4', 'sacrifice'], Z('需要算好几步的题：先列候选着法，再一条条算。', 'Puzzles that need several moves: list candidates, then calculate each.')],
    ['pr-endtheory', ['rookEndgame', 'pawnEndgame', 'zugzwang'], Z('理论局面在实战里的样子。', 'What the theoretical positions look like in real games.')],
    // 开局课
    ['ev-catalan', ['op:Catalan_Opening'], Z('全部来自真实的卡塔兰对局（lichess）：长斜线、c4 兵、后翼的战术。', 'All from real Catalan games (lichess): long-diagonal, c4-pawn and queenside tactics.')],
    ['ev-carokann', ['op:Caro-Kann_Defense'], Z('全部来自真实的卡罗-康对局：f5 象、d5 兵、前进变化里的战术。', 'All from real Caro-Kann games: tactics around the f5 bishop, d5, and the Advance.')],
    ['ev-kan', ['op:Sicilian_Defense_Kan_Variation'], Z('全部来自真实的西西里坎氏变例对局。', 'All from real Sicilian Kan games.')],
    ['ev-englund', ['op:Englund_Gambit'], Z('全部来自真实的恩格伦弃兵对局。', 'All from real Englund Gambit games.')],
    ['o-italian', ['op:Italian_Game'], Z('全部来自真实的意大利开局对局：f7、e 线、中心推进的战术。', 'All from real Italian games: f7, the e-file and central-break tactics.')],
    ['o-black-d4', ['op:Queens_Gambit_Declined', 'op:Slav_Defense', 'op:Kings_Indian_Defense'], Z('对 1.d4 的几种防御里的实战题。', 'Puzzles from defences against 1.d4.')],
    ['o-prepared', ['op:Catalan_Opening', 'op:Caro-Kann_Defense', 'quietMove'], Z('懂行的对手也会犯错：从你的开局里找战术机会。', 'Prepared opponents still err: find the tactics in your own openings.')],
  ];
  // 两个只按开局的谜题组（没有对应的开局课）
  const EXTRA = [
    ['pzl-french', Z('谜题：法兰西防御', 'Puzzles: French Defence'), ['op:French_Defense'], Z('全部来自真实的法兰西防御对局：兵链、…c5、…f6 突破里的战术。', 'All from real French games: tactics around the pawn chain and the …c5 / …f6 breaks.')],
    ['pzl-london', Z('谜题：伦敦体系', 'Puzzles: London System'), ['op:London_System'], Z('全部来自真实的伦敦体系对局。', 'All from real London System games.')],
    ['pzl-slav', Z('谜题：斯拉夫防御', 'Puzzles: Slav Defence'), ['op:Slav_Defense'], Z('全部来自真实的斯拉夫对局。', 'All from real Slav games.')],
  ];
  const P = window.LICHESS_PUZZLES || {};
  const has = (themes) => !themes || themes.some((t) => (P[t] || []).length);
  const OPEN = new Set(['ev-catalan', 'ev-carokann', 'ev-kan', 'ev-englund', 'o-italian', 'o-black-d4', 'o-prepared']);
  const ids = { principles: [], openings: [] };
  const mk = (id, title, themes, note, parent) => {
    L[id] = {
      title, node: Z(title.zh.replace('谜题：', ''), title.en.replace('Puzzles: ', '')),
      oneLine: note,
      blocks: [
        { t: 'p', html: Z(`${note.zh}${parent ? `<br>→ 先复习这一课：<a href="#${parent}">${L[parent].title.zh}</a>` : ''}`, `${note.en}${parent ? `<br>→ Review the lesson first: <a href="#${parent}">${L[parent].title.en}</a>` : ''}`) },
        { t: 'key', html: Z('做题方法：走之前先说出<b>这题和哪条棋理有关</b>（中心？出子？王的安全？兵形？），再找将军、吃子、威胁。', 'How to solve: before moving, say <b>which principle this puzzle is about</b> (center? development? king safety? structure?), then look for checks, captures, threats.') },
        { t: 'trainer', kind: 'puzzle', themes, title: Z(`练习：${title.zh.replace('谜题：', '')}`, `Drill: ${title.en.replace('Puzzles: ', '')}`) },
      ],
      fey: {
        ask: [Z('这组题里，哪条棋理出现得最多？举一道题当例子。', 'Which principle shows up most in these puzzles? Give one as an example.')],
        check: [Z('能把题目和棋理连起来：不只是“找到了”，还说得出“为什么会有这个战术”', 'You link puzzle and principle: not just “found it”, but why the tactic exists')],
        listener: [Z('做出一道题后讲给爸爸听：这一题违反了哪条棋理，所以被战术惩罚？', 'After solving one, tell Dad: which principle was broken, so that a tactic punished it?')],
      },
      cards: [],
    };
    (window.MAP_WHY = window.MAP_WHY || {})[id] = [note, Z('先说出和哪条棋理有关，再找战术', 'Name the principle first, then find the tactic')];
  };
  for (const [lid, themes, note] of LINKS) {
    const Ls = L[lid]; if (!Ls || !has(themes)) continue;
    const id = 'pzl-' + lid;
    mk(id, Z(`谜题：${Ls.node ? Ls.node.zh : Ls.title.zh}`, `Puzzles: ${Ls.node ? Ls.node.en : Ls.title.en}`), themes, note, lid);
    Ls.blocks.push({ t: 'tip', html: Z(`🧩 <b>相关战术谜题</b>：<a href="#${id}">做一组和这一课有关的谜题 →</a>`, `🧩 <b>Related puzzles</b>: <a href="#${id}">a puzzle set for this lesson →</a>`) });
    ids[OPEN.has(lid) ? 'openings' : 'principles'].push(id);
  }
  for (const [id, title, themes, note] of EXTRA) { if (!has(themes)) continue; mk(id, title, themes, note, null); ids.openings.push(id); }
  window.PZ_LINK_IDS = ids;
})();
