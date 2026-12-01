/* 棋理的出处：每一条棋理对应讲过它的经典书（只到书和章节主题，不写页码）。
 * 在“棋理大全”每条原则的表格里加一行“出处”，并生成“参考书目”一课。
 * 有争议的名言写“常被认为出自……”。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const L = window.LESSONS, PR = window.PRINCIPLES || {};
  // 书目
  const REFS = {
    lasker96: { au: 'Emanuel Lasker', ti: 'Common Sense in Chess', yr: 1896, zh: '拉斯克《国际象棋常识》', topic: Z('开局的基本规则', 'basic opening rules') },
    laskerM: { au: 'Emanuel Lasker', ti: 'Lasker’s Manual of Chess', yr: 1925, zh: '拉斯克《国际象棋教程》', topic: Z('斯坦尼茨的局面原则、实战心理', 'Steinitz’s positional principles, practical psychology') },
    capa: { au: 'José Raúl Capablanca', ti: 'Chess Fundamentals', yr: 1921, zh: '卡帕布兰卡《国际象棋基础》', topic: Z('残局先学、王的作用、换子、象和兵的颜色', 'endings first, the king, exchanges, bishops and pawn colours') },
    nimzo: { au: 'Aron Nimzowitsch', ti: 'My System', yr: 1925, zh: '尼姆佐维奇《我的体系》', topic: Z('开放线、第七横线、前哨、兵链、封锁、预防、孤兵', 'open files, the 7th rank, outposts, pawn chains, blockade, prophylaxis, the isolated pawn') },
    tarrasch: { au: 'Siegbert Tarrasch', ti: 'The Game of Chess', yr: 1931, zh: '塔拉什《国际象棋》', topic: Z('车在通路兵后面、拥挤局面要换子', 'rooks behind passed pawns, exchanging when cramped') },
    fineI: { au: 'Reuben Fine', ti: 'The Ideas Behind the Chess Openings', yr: 1943, zh: '法恩《开局背后的思想》', topic: Z('中心、出子、开局的目的', 'the centre, development, the aims of the opening') },
    fineE: { au: 'Reuben Fine', ti: 'Basic Chess Endings', yr: 1941, zh: '法恩《基本残局》', topic: Z('残局的一般规则、各类残局', 'general endgame rules, every type of ending') },
    kotov: { au: 'Alexander Kotov', ti: 'Think Like a Grandmaster', yr: 1971, zh: '科托夫《像大师一样思考》', topic: Z('候选着法、分析树、每条变化只算一次', 'candidate moves, the analysis tree, examine each line once') },
    nunn: { au: 'John Nunn', ti: 'Secrets of Practical Chess', yr: 1998, zh: '纳恩《实战国际象棋的秘密》', topic: Z('“没保护的子会掉”（LPDO）、实战决策、时间', '“Loose pieces drop off” (LPDO), practical decisions, the clock') },
    heisman: { au: 'Dan Heisman', ti: 'A Guide to Chess Improvement', yr: 2010, zh: '海斯曼《国际象棋进步指南》', topic: Z('将军吃子威胁、数一数、安全检查、时间管理、复盘', 'checks-captures-threats, counting, the safety check, time management, reviewing games') },
    silmanR: { au: 'Jeremy Silman', ti: 'How to Reassess Your Chess (4th ed.)', yr: 2010, zh: '西尔曼《重新评估你的棋》', topic: Z('不平衡：轻子、空间、弱点、改善最差的子', 'imbalances: minor pieces, space, weaknesses, improving the worst piece') },
    silmanE: { au: 'Jeremy Silman', ti: 'Silman’s Complete Endgame Course', yr: 2007, zh: '西尔曼《残局全教程》', topic: Z('按等级分排的残局：对王、关键格、正方形、卢塞纳、菲利多尔', 'endings by rating: opposition, key squares, the square, Lucena, Philidor') },
    dvor: { au: 'Mark Dvoretsky', ti: 'Dvoretsky’s Endgame Manual', yr: 2003, zh: '德沃列茨基《残局手册》', topic: Z('理论残局、车残局、堡垒、积极防守', 'theoretical endings, rook endings, fortresses, active defence') },
    shere: { au: 'Mikhail Shereshevsky', ti: 'Endgame Strategy', yr: 1985, zh: '舍列舍夫斯基《残局战略》', topic: Z('两个弱点原则、不要着急、王的积极性', 'the principle of two weaknesses, “do not hurry”, king activity') },
    villa: { au: 'Jesús de la Villa', ti: '100 Endgames You Must Know', yr: 2008, zh: '德拉维拉《必须知道的 100 个残局》', topic: Z('必会的理论局面', 'the theoretical positions everyone must know') },
    vukovic: { au: 'Vladimir Vuković', ti: 'The Art of Attack in Chess', yr: 1965, zh: '武科维奇《进攻的艺术》', topic: Z('攻王的条件、经典象弃 Bxh7+、王在中心、打开线路', 'conditions for attack, the classic Bxh7+ sacrifice, the king in the centre, opening lines') },
    soltisD: { au: 'Andrew Soltis', ti: 'The Art of Defense in Chess', yr: 1975, zh: '索尔提斯《防守的艺术》', topic: Z('积极防守、反击、换掉进攻子', 'active defence, counterattack, exchanging attackers') },
    soltisP: { au: 'Andrew Soltis', ti: 'Pawn Structure Chess', yr: 1976, zh: '索尔提斯《兵形与计划》', topic: Z('常见兵形和对应的计划', 'common pawn structures and their plans') },
    kmoch: { au: 'Hans Kmoch', ti: 'Pawn Power in Chess', yr: 1959, zh: '克莫赫《兵的力量》', topic: Z('兵的种类、叠兵、多兵、兵的突破', 'pawn types, doubled pawns, majorities, pawn breaks') },
    flores: { au: 'Mauricio Flores Rios', ti: 'Chess Structures: A Grandmaster Guide', yr: 2015, zh: '弗洛雷斯·里奥斯《兵形：特级大师指南》', topic: Z('孤兵、悬兵、卡尔斯巴德、马罗齐等兵形', 'IQP, hanging pawns, Carlsbad, Maróczy and other structures') },
    yusupov: { au: 'Artur Yusupov', ti: 'Build Up Your Chess (series)', yr: 2008, zh: '尤苏波夫《提高你的棋》系列', topic: Z('基础战术：双击、牵制、透气孔、引离', 'basic tactics: forks, pins, luft, deflection') },
    lichess: { au: 'lichess.org', ti: 'Puzzle database (CC0)', yr: 2026, zh: 'lichess 谜题数据库（公有领域）', topic: Z('所有战术谜题都来自这里，按主题挑选', 'all tactics puzzles come from here, chosen by theme') },
    sf: { au: 'Stockfish team', ti: 'Stockfish 19 chess engine', yr: 2026, zh: 'Stockfish 19 引擎', topic: Z('课里每一个例子局面和着法都用它检查过', 'every example position and move in the lessons was checked with it') },
  };
  // 每条原则 → [书, 说明]
  const S = (...xs) => xs.map((x) => (typeof x === 'string' ? [x] : x));
  const often = (who, whoEn) => Z(`常被认为出自${who}`, `usually attributed to ${whoEn}`);
  const SRC = {
    o1: S('fineI', 'nimzo'), o2: S('lasker96', 'fineI'), o3: S('lasker96'), o4: S('fineI', 'lasker96'), o5: S('lasker96', 'fineI'),
    o6: S('lasker96'), o7: S('fineI', 'heisman'), o8: S('lasker96', 'fineI'), o9: S('fineI'), o10: S('fineI'), o11: S('heisman'), o12: S('fineI', 'laskerM'),
    m1: S('soltisP', 'silmanR'), m2: S('nimzo'), m3: S('nimzo', 'fineI'), m4: S('vukovic'), m5: S('nimzo'), m6: S('nimzo', 'silmanR'), m7: S('silmanR'),
    m8: S('silmanR'), m9: S('capa'), m10: S('nimzo', 'silmanR'), m11: S('capa', 'fineE'), m12: S('tarrasch', 'silmanR'), m13: S('silmanR'),
    m14: S('nimzo'), m15: S('vukovic'), m16: S(['nimzo', often('尼姆佐维奇（也有人说是塔塔科维）', 'Nimzowitsch (sometimes Tartakower)')]), m17: S('silmanR'),
    m18: S('kmoch', 'soltisP'), m19: S(['laskerM', often('拉斯克', 'Emanuel Lasker')]), m20: S('vukovic'),
    t1: S('heisman'), t2: S(['nunn', Z('纳恩的“LPDO”：没保护的子会掉', 'Nunn’s “LPDO”: loose pieces drop off')]), t3: S('yusupov'), t4: S('heisman'), t5: S('yusupov'), t6: S('yusupov'), t7: S('heisman'), t8: S('yusupov'),
    e1: S('capa', 'fineE'), e2: S('nimzo'), e3: S(['tarrasch', Z('“塔拉什法则”', 'the “Tarrasch rule”')]), e4: S('fineE', 'silmanE'), e5: S('fineE', 'silmanE'), e6: S('dvor', 'silmanE'), e7: S('silmanE', 'villa'),
    e8: S('villa', 'silmanE'), e9: S('capa', 'fineE'), e10: S('shere', 'dvor'), e11: S('shere'), e12: S('fineE', 'capa'), e13: S('fineE', 'dvor'), e14: S('dvor'),
    r1: S('heisman', 'kotov'), r2: S('nunn', 'heisman'), r3: S('nunn'), r4: S('laskerM'), r5: S('heisman'), r6: S('heisman'), r7: S('heisman'), r8: S('heisman'),
    d1: S('soltisD'), d2: S('soltisD', 'dvor'), d3: S('soltisD'), d4: S('heisman'), d5: S('vukovic', 'soltisD'), d6: S('soltisD'), d7: S('dvor'), d8: S('heisman'),
    st1: S('nimzo', 'flores'), st2: S('nimzo', 'flores'), st3: S('flores', 'soltisP'), st4: S('flores'), st5: S('flores', 'soltisP'), st6: S('nimzo'), st7: S('soltisP', 'kmoch'),
    st8: S('kmoch'), st9: S('capa', 'shere'), st10: S('fineI', 'vukovic'),
    a1: S('vukovic'), a2: S('vukovic'), a3: S('vukovic'), a4: S('vukovic'), a5: S('vukovic', 'dvor'), a6: S('vukovic'), a7: S('vukovic', 'nunn'),
    c1: S('kotov'), c2: S('kotov', 'nunn'), c3: S('heisman'), c4: S('kotov'), c5: S('kotov'), c6: S(['kotov', Z('科托夫：每条变化只检查一次', 'Kotov: examine each line only once')]), c7: S('nunn', 'heisman'),
    et1: S('villa', 'dvor'), et2: S('villa', 'dvor'), et3: S('dvor', 'silmanE'), et4: S('dvor', 'villa'), et5: S('villa', 'dvor'),
    et6: S(['fineE', often('博特温尼克（“马残局就是兵残局”）', 'Botvinnik (“knight endings are pawn endings”)')]), et7: S('villa', 'dvor'), et8: S('dvor'),
  };
  const lang = (o, l) => (o ? o[l] : '');
  const cite = (id, l) => { const r = REFS[id]; return l === 'zh' ? `${r.zh}（${r.yr}）` : `${r.au}, <i>${r.ti}</i> (${r.yr})`; };
  const srcHTML = (pid, l) => (SRC[pid] || []).map(([id, note]) => cite(id, l) + (note ? (l === 'zh' ? `：${note.zh}` : `: ${note.en}`) : '')).join(l === 'zh' ? '；' : '; ');
  // 1. 在“棋理大全”每条原则的表格里加一行“出处”
  for (const cat of Object.keys(PR)) {
    const Lx = L['pr-' + cat]; if (!Lx) continue;
    PR[cat].forEach((p, k) => {
      const i = Lx.blocks.findIndex((b) => b.pk === k);
      const tb = Lx.blocks[i + 1];
      if (i < 0 || !tb || !tb.html || !SRC[p.id]) return;
      for (const l of ['zh', 'en']) {
        tb.html[l] = tb.html[l].replace('</table>', `<tr><th>${l === 'zh' ? '出处' : 'Source'}</th><td class="src">${srcHTML(p.id, l)}</td></tr></table>`);
      }
    });
  }
  // 2. 参考书目一课
  const used = {};
  for (const [pid, xs] of Object.entries(SRC)) for (const [id] of xs) (used[id] = used[id] || []).push(pid);
  const pname = {}; for (const [cat, list] of Object.entries(PR)) list.forEach((p, k) => { pname[p.id] = { cat, k, zh: p.zh[0], en: p.en[0] }; });
  // 按出版年份排序（最早的在前）
  const rows = (l) => Object.entries(REFS).sort((a, b) => a[1].yr - b[1].yr).map(([id, r]) => {
    const ps = (used[id] || []).map((pid) => pname[pid]).filter(Boolean);
    const list = ps.map((p) => `<a href="#pr-${p.cat}@${p.k}">${l === 'zh' ? p.zh : p.en}</a>`).join(l === 'zh' ? '、' : ', ');
    return `<tr><td><b>${r.au}</b><br><i>${r.ti}</i>（${r.yr}）${l === 'zh' ? `<br><span class="muted">${r.zh}</span>` : ''}</td><td>${lang(r.topic, l)}${list ? `<br><span class="muted">${l === 'zh' ? '对应的棋理：' : 'Principles: '}</span>${list}` : ''}</td></tr>`;
  }).join('');
  L['refs'] = {
    title: Z('参考书目：这些棋理从哪里来', 'References: where these principles come from'),
    node: Z('参考书目', 'References'),
    oneLine: Z('每一条棋理都能在经典书里找到；例子都用 Stockfish 检查过；请老师审核。', 'Every principle can be found in classic books; every example was checked with Stockfish; teachers, please review.'),
    blocks: [
      { t: 'p', html: Z('这个课程里的棋理<b>不是新发明的</b>，都是国际象棋教学里流传了一百多年的经验。每条原则在“棋理大全”的表格最后一行写了<b>出处</b>：哪一本经典书专门讲过它。这一页列出所有的书。', 'The principles here <b>aren’t new inventions</b>: they are more than a century of chess-teaching experience. The last row of every table in the principles reference names its <b>source</b>: a classic book that teaches it. This page lists every book.') },
      { t: 'key', html: Z('<b>怎么保证正确：三层检查</b><br>① <b>书</b>：每条原则都对应至少一本经典书（下表）。出处只写到书和章节主题，不写页码；说法有争议的名言写“常被认为出自……”。<br>② <b>引擎</b>：课里每一个例子局面、每一步推荐的棋，都用 Stockfish 19 检查过（程序自动检查 240 个局面，全部通过）；战术谜题来自 lichess，每题的答案都是唯一的。<br>③ <b>老师</b>：原则都是“经验规则”，总有例外，每条表格里都有一行“什么时候不适用”。请老师重点看这一行，发现说得不准的地方告诉我们，我们马上改。', '<b>How correctness is checked: three layers</b><br>① <b>Books</b>: every principle is matched to at least one classic book (table below), cited to book and topic, without page numbers; disputed quotes say “usually attributed to…”.<br>② <b>Engine</b>: every example position and recommended move was checked with Stockfish 19 (240 positions verified automatically); tactics puzzles come from lichess, each with a unique solution.<br>③ <b>Teacher</b>: principles are rules of thumb with exceptions, and every table has a “when it doesn’t apply” row. Teachers, please check that row especially and tell us anything inaccurate.') },
      { t: 'p', html: { zh: `<table class="tbl refs"><tr><th>书</th><th>讲什么 · 对应的棋理</th></tr>${rows('zh')}</table>`, en: `<table class="tbl refs"><tr><th>Book</th><th>Topics · principles</th></tr>${rows('en')}</table>` } },
      { t: 'tip', html: Z('想深入学某一条，就去读它出处里的那本书。按水平推荐的读书顺序：先读<b>卡帕布兰卡《国际象棋基础》</b>和<b>西尔曼《残局全教程》</b>，再读<b>尼姆佐维奇《我的体系》</b>和<b>科托夫《像大师一样思考》</b>。', 'To go deeper on a principle, read the book in its source row. Suggested order: <b>Capablanca’s <i>Chess Fundamentals</i></b> and <b>Silman’s <i>Complete Endgame Course</i></b> first, then <b>Nimzowitsch’s <i>My System</i></b> and <b>Kotov’s <i>Think Like a Grandmaster</i></b>.') },
    ],
    fey: { ask: [Z('挑一条你最常用的棋理：它出自哪本书？那位棋手为什么这么说？', 'Pick the principle you use most: which book is it from, and why did that player say it?')], check: [Z('能说出至少三本经典书和它们讲什么', 'You can name at least three classic books and what they teach')], listener: [Z('问他：这条原则什么时候不适用？', 'Ask: when does this principle not apply?')] },
    cards: [],
  };
  window.PR_SOURCES = { REFS, SRC };
})();
