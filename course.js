/* 课程结构：分区（顶部标签）、每区的目录，以及思维导图。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const topics = (ids) => ids.map((id) => ({ lessons: [id] }));

  window.SECTIONS = [
    { id: 'map', name: Z('思维导图', 'Mind map'), special: 'map' },
    { id: 'review', name: Z('复习', 'Review'), special: 'review' },
    { id: 'pregame', name: Z('赛前口诀', 'Pre-game'), special: 'pregame' },
    ...(window.LESSONS['ev-report'] ? [{
      id: 'evan', name: Z('开局实战', 'Repertoire'),
      chapters: [
        { name: Z('来自他最近 9 个月的 114 局 rapid', 'From his last 9 months: 114 rapid games'), topics: topics(['ev-notebook']) },
        { name: Z('① 时间紧张时出错（60% 的大失误，13 局超时）', '① Mistakes in time trouble (60% of big mistakes, 13 losses on time)'), topics: topics(['ev-time', 'p-routine', 'pc-catalan', 'pc-kan', 'pc-carokann', 'pz-mix']) },
        { name: Z('② 赢棋没赢下来（27% 的大失误）', '② Throwing away won positions (27% of big mistakes)'), topics: topics(['pz-defend', 'pr-defense', 'p-pressure', 'p-trade', 'eg-transition']) },
        { name: Z('③ 残局（一半的大失误）', '③ Endgames (half the big mistakes)'), topics: topics(['pr-endgame', 'e-active-king', 'e-opposition', 'e-keysquares', 'e-square', 'eg-rook-active', 'pz-pawn-end', 'pz-rook-end']) },
        { name: Z('④ 漏看威胁、子走到被吃的格子（17%）', '④ Missed threats, pieces left en prise (17%)'), topics: topics(['p-think', 'p-count', 'pz-hanging', 'pz-mate', 'pzl-p-king', 'pz-patterns']) },
        { name: Z('⑤ 他的开局（执黑只得 47%）', '⑤ His openings (only 47% as Black)'), topics: topics(['pc-catalan', 'pc-kan', 'pc-carokann', 'ev-catalan', 'ev-carokann', 'o-prepared', 'ev-kan', 'ev-englund']) },
      ],
    }] : []),
    {
      id: 'rules', name: Z('规则', 'Rules'),
      chapters: [{ name: Z('零基础：爸爸从这里开始', 'From zero (Dad starts here)'), topics: topics(['rules-pieces', 'rules-special', 'rules-end', 'notation']) }],
    },
    {
      id: 'principles', name: Z('棋理', 'Principles'),
      chapters: [
        { name: Z('出处和检查方法', 'Sources & checking'), topics: topics(['refs']) },
        { name: (window.LESSONS['pr-opening'] || {}).node || Z('opening', 'opening'), topics: [{ lessons: ['pr-opening'], list: true }] },
        { name: (window.LESSONS['pr-middlegame'] || {}).node || Z('middlegame', 'middlegame'), topics: [{ lessons: ['pr-middlegame'], list: true }] },
        { name: (window.LESSONS['pr-tactics'] || {}).node || Z('tactics', 'tactics'), topics: [{ lessons: ['pr-tactics'], list: true }] },
        { name: (window.LESSONS['pr-endgame'] || {}).node || Z('endgame', 'endgame'), topics: [{ lessons: ['pr-endgame'], list: true }] },
        { name: (window.LESSONS['pr-practical'] || {}).node || Z('practical', 'practical'), topics: [{ lessons: ['pr-practical'], list: true }] },
        { name: (window.LESSONS['pr-defense'] || {}).node || Z('defense', 'defense'), topics: [{ lessons: ['pr-defense'], list: true }] },
        { name: (window.LESSONS['pr-structures'] || {}).node || Z('structures', 'structures'), topics: [{ lessons: ['pr-structures'], list: true }] },
        { name: (window.LESSONS['pr-attack'] || {}).node || Z('attack', 'attack'), topics: [{ lessons: ['pr-attack'], list: true }] },
        { name: (window.LESSONS['pr-calculation'] || {}).node || Z('calculation', 'calculation'), topics: [{ lessons: ['pr-calculation'], list: true }] },
        { name: (window.LESSONS['pr-endtheory'] || {}).node || Z('endtheory', 'endtheory'), topics: [{ lessons: ['pr-endtheory'], list: true }] },
        { name: Z('—— 以下是详细课 ——', '—— Full lessons below ——'), topics: [] },
        { name: Z('开局原则', 'Opening principles'), topics: topics(['p-center', 'p-contest', 'p-develop', 'p-king', 'p-castle', 'p-tempo']) },
        { name: Z('中局原则（详细课在“战略”标签）', 'Middlegame principles (full lessons in Strategy)'), topics: topics(['st-center', 's-bishops', 'st-b-over-n', 'st-n-over-b', 'st-bishop-pair', 'st-opp-bishops', 's-files', 'st-files-attack', 's-pawns', 'st-passed-iqp', 'st-weak-squares', 'st-blockade']) },
        { name: Z('残局原则（详细课在“残局”标签）', 'Endgame principles (full lessons in Endgame)'), topics: topics(['e-active-king', 'e-passed', 'e-zugzwang', 'e-opposition', 'e-keysquares', 'e-square', 'eg-rook-active', 'eg-rook-multi', 'eg-multi', 'eg-transition']) },
        { name: Z('思考方法', 'How to think'), topics: topics(['p-think', 'p-routine', 'p-count', 'p-trade', 'p-pressure', 'ev-time']) },
      ],
    },
    {
      id: 'tactics', name: Z('战术谜题', 'Tactics'),
      chapters: [
        { name: Z('跟棋理相关的谜题', 'Puzzles by principle'), topics: topics((window.PZ_LINK_IDS || {}).principles || []) },
        { name: Z('按开局练', 'Puzzles by opening'), topics: topics((window.PZ_LINK_IDS || {}).openings || []) },
        { name: Z('先练最常见的失误', 'Most common mistakes first'), topics: topics(['pz-hanging', 'pz-defend', 'pz-mate', 'pz-endgame']) },
        { name: Z('基本战术', 'Core tactics'), topics: topics(['pz-fork', 'pz-pin', 'pz-skewer', 'pz-discovered', 'pz-double-check', 'pz-remove-defender', 'pz-deflection', 'pz-attraction', 'pz-xray', 'pz-interference', 'pz-clearance', 'pz-intermezzo', 'pz-quiet', 'pz-sacrifice']) },
        { name: Z('攻王与杀法', 'Attacking the king & mates'), topics: topics(['pz-f7', 'pz-exposed-king', 'pz-kingside', 'pz-queenside', 'pz-patterns', 'pz-patterns2']) },
        { name: Z('残局谜题', 'Endgame puzzles'), topics: topics(['pz-pawn-end', 'pz-rook-end', 'pz-minor-end', 'pz-queen-end', 'pz-promotion', 'pz-zugzwang']) },
        { name: Z('开局', 'Opening'), topics: topics(['pz-opening']) },
        { name: Z('综合', 'Mixed'), topics: topics(['pz-mix']) },
      ],
    },
    {
      id: 'openings', name: Z('开局', 'Openings'),
      chapters: [
        { name: Z('正在用的开局（每一步为什么）', 'Current repertoire (why every move)'), topics: topics(['ev-catalan', 'ev-carokann', 'o-prepared']) },
        { name: Z('开局之后的计划卡（下棋前看一眼）', 'Plan cards for after the opening (glance before playing)'), topics: topics(['pc-catalan', 'pc-carokann', 'pc-kan', 'pc-french']) },
        { name: Z('开局原则：先懂为什么', 'Opening principles: the why first'), topics: topics(['pr-opening', 'p-center', 'p-contest', 'p-develop', 'p-king', 'p-castle', 'p-tempo']) },
        { name: Z('其他开局与应对', 'Other openings and replies'), topics: topics(['o-italian', 'o-black-e4', 'o-black-d4', 'o-french', 'ev-kan', 'ev-englund']) },
        { name: Z('开局之后：结构与计划', 'After the opening: structures and plans'), topics: topics(['st-center', 'st-long-diag', 'st-passed-iqp', 'pr-structures']) },
      ],
    },
    {
      id: 'strategy', name: Z('战略', 'Strategy'), book: Z('《通向大师之路 5 · 战略教程》', 'Comprehensive Chess Course 5: Strategy'),
      chapters: [
        { name: Z('第一章 好象和坏象', 'Ch. 1 Good and bad bishops'), topics: [{ lessons: ['s-bishops'] }] },
        { name: Z('第二章 异色格象的战斗', 'Ch. 2 Opposite-colored bishops'), topics: [{ lessons: ['st-opp-bishops'] }] },
        { name: Z('第三章 阻断', 'Ch. 3 Blockade'), topics: [{ lessons: ['st-blockade'] }] },
        { name: Z('第四章 象优于马的局面', 'Ch. 4 When the bishop beats the knight'), topics: [{ lessons: ['st-b-over-n'] }] },
        { name: Z('第五章 马优于象的局面', 'Ch. 5 When the knight beats the bishop'), topics: [{ lessons: ['st-n-over-b'] }] },
        { name: Z('第六章 双象优势', 'Ch. 6 The bishop pair'), topics: [{ lessons: ['st-bishop-pair'] }] },
        { name: Z('第七章 大斜线上的搏杀', 'Ch. 7 Fights on the long diagonal'), topics: [{ lessons: ['st-long-diag'] }] },
        { name: Z('第八章 开放直线和开放斜线', 'Ch. 8 Open files and diagonals'), topics: [{ lessons: ['s-files', 'st-files-attack'] }] },
        { name: Z('第九章 弱格和强格', 'Ch. 9 Weak and strong squares'), topics: [{ lessons: ['st-weak-squares'] }] },
        { name: Z('第十章 如何利用弱格群', 'Ch. 10 Exploiting a weak color complex'), topics: [{ lessons: ['st-weak-complex'] }] },
        { name: Z('第十一章 弱兵和强兵', 'Ch. 11 Weak and strong pawns'), topics: [{ lessons: ['s-pawns', 'st-passed-iqp'] }] },
        { name: Z('第十二章 中心的意义', 'Ch. 12 The center'), topics: [{ lessons: ['st-center'] }] },
      ],
    },
    {
      id: 'endgame', name: Z('残局', 'Endgame'), book: Z('《通向大师之路 6 · 残局教程》', 'Comprehensive Chess Course 6: Endgames'),
      chapters: [
        { name: Z('第一章 什么是残局？', 'Ch. 1 What is an endgame?'), topics: [{ lessons: ['e-active-king', 'e-passed', 'e-zugzwang'] }] },
        { name: Z('第二章 王兵残局 · 王的位置', 'Ch. 2 King and pawn endings · king position'), topics: [{ lessons: ['e-opposition', 'e-keysquares', 'e-square', 'eg-three-rules', 'eg-more-pawns', 'e-rookpawn', 'eg-shoulder', 'eg-triangle', 'eg-reserve', 'eg-distant-opp'] }] },
        { name: Z('第二章 王兵残局 · 通路兵', 'Ch. 2 King and pawn endings · passed pawns'), topics: [{ lessons: ['e-outside', 'eg-protected', 'eg-breakthrough'] }] },
        { name: Z('第三章 兵对大子残局', 'Ch. 3 Pawns against pieces'), topics: [{ lessons: ['eg-n-vs-p', 'eg-b-vs-p', 'eg-r-vs-p', 'eg-q-vs-p'] }] },
        { name: Z('第四章 车兵残局', 'Ch. 4 Rook endings'), topics: [{ lessons: ['eg-lucena', 'eg-philidor', 'eg-rook-active', 'eg-rook-multi'] }] },
        { name: Z('第五章 马兵残局', 'Ch. 5 Knight endings'), topics: [{ lessons: ['eg-knight'] }] },
        { name: Z('第六章 象兵残局', 'Ch. 6 Bishop endings'), topics: [{ lessons: ['eg-bishop-same', 'eg-bishop-opp'] }] },
        { name: Z('第七章 马对象', 'Ch. 7 Knight vs bishop'), topics: [{ lessons: ['eg-n-vs-b'] }] },
        { name: Z('第八章 后兵残局', 'Ch. 8 Queen endings'), topics: [{ lessons: ['eg-queen'] }] },
        { name: Z('第九章 车对轻子、后对多子', 'Ch. 9 Rook vs minor piece, queen vs pieces'), topics: [{ lessons: ['eg-basic-mates', 'eg-r-vs-minor'] }] },
        { name: Z('第十章 多子残局', 'Ch. 10 Endings with several pieces'), topics: [{ lessons: ['eg-multi'] }] },
        { name: Z('第十一章 转换', 'Ch. 11 Transitions'), topics: [{ lessons: ['eg-transition'] }] },
      ],
    },
    {
      id: 'blind', name: Z('盲棋', 'Blindfold'),
      chapters: [{ name: Z('五级训练', 'Five levels'), topics: topics(['b-why', 'b-colors', 'b-squares', 'b-knight', 'b-replay']) }],
    },
  ];

  /* 思维导图：中心 → 分支 → 课。must = 必须掌握（⭐），who = 适合谁 */
  window.MINDMAP = {
    name: Z('下好国际象棋', 'Playing good chess'),
    children: [
      { name: Z('开局实战', 'Repertoire'), color: '#c23b5a', children: ['ev-catalan*', 'ev-carokann*', 'o-prepared*', 'o-french', 'pc-catalan*', 'pc-kan*', 'pc-carokann*', 'pc-french', 'ev-time*', 'ev-kan', 'ev-englund'] },
      { name: Z('棋理大全', 'Principles library'), color: '#5b4b8a', children: ['pr-opening*', 'pr-middlegame*', 'pr-tactics*', 'pr-endgame*', 'pr-practical*', 'pr-defense*', 'pr-structures', 'pr-attack', 'pr-calculation*', 'pr-endtheory'] },
      { name: Z('规则', 'Rules'), color: '#8a7f72', who: 'dad', children: ['rules-pieces', 'rules-special', 'rules-end', 'notation'] },
      { name: Z('开局原则', 'Opening principles'), color: '#c0622f', children: ['p-center*', 'p-contest*', 'p-develop*', 'p-king*', 'p-castle*', 'p-tempo*'] },
      { name: Z('思考方法', 'How to think'), color: '#b8892a', children: ['p-think*', 'p-routine*', 'p-count*', 'p-trade*', 'p-pressure'] },
      { name: Z('战术谜题', 'Tactics'), color: '#a5522c', children: ['pz-hanging*', 'pz-defend*', 'pz-mate*', 'pz-endgame*', 'pz-fork', 'pz-pin', 'pz-skewer', 'pz-discovered', 'pz-double-check', 'pz-remove-defender', 'pz-deflection', 'pz-attraction', 'pz-xray', 'pz-interference', 'pz-clearance', 'pz-intermezzo', 'pz-quiet', 'pz-sacrifice', 'pz-f7', 'pz-exposed-king', 'pz-kingside', 'pz-queenside', 'pz-patterns', 'pz-patterns2', 'pz-pawn-end', 'pz-rook-end', 'pz-minor-end', 'pz-queen-end', 'pz-promotion', 'pz-zugzwang', 'pz-opening', 'pz-mix'] },
      { name: Z('开局实战', 'Openings'), color: '#4f8a3c', children: ['o-italian', 'o-black-e4', 'o-black-d4'] },
      { name: Z('中局战略', 'Strategy'), color: '#2f7a8a', children: ['s-bishops', 'st-opp-bishops', 'st-blockade', 'st-b-over-n', 'st-n-over-b', 'st-bishop-pair', 'st-long-diag', 's-files', 'st-files-attack', 'st-weak-squares', 'st-weak-complex', 's-pawns', 'st-passed-iqp', 'st-center*'] },
      { name: Z('残局', 'Endgame'), color: '#3f5fa8', children: ['e-active-king*', 'e-passed', 'e-zugzwang', 'e-opposition*', 'e-keysquares*', 'e-square*', 'eg-three-rules', 'eg-more-pawns', 'e-rookpawn', 'eg-shoulder', 'eg-triangle*', 'eg-reserve', 'eg-distant-opp', 'e-outside', 'eg-protected', 'eg-breakthrough*', 'eg-n-vs-p', 'eg-b-vs-p', 'eg-r-vs-p*', 'eg-q-vs-p', 'eg-lucena*', 'eg-philidor*', 'eg-rook-active*', 'eg-rook-multi', 'eg-knight', 'eg-bishop-same', 'eg-bishop-opp', 'eg-n-vs-b', 'eg-queen', 'eg-basic-mates*', 'eg-r-vs-minor', 'eg-multi', 'eg-transition'] },
      { name: Z('盲棋', 'Blindfold'), color: '#7a4f9a', who: 'dad', children: ['b-why', 'b-colors', 'b-squares', 'b-knight', 'b-replay'] },
    ],
  };
})();
