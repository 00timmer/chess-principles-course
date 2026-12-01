/* 由 principles-db.js 生成“棋理大全”的 5 课：每条原则 = 原则 / 为什么 / 怎么做 / 什么时候不适用。 */
(function () {
  const Z = (zh, en) => ({ zh, en });
  const CH = {
    opening: [Z('棋理大全 · 开局', 'Principles · Opening'), Z('开局 12 条', 'Opening: 12'), Z('开局的目标只有三个：抢中心、出子、王安全。下面每一条都是为这三个目标服务的。', 'The opening has three goals: the center, development, king safety. Every principle below serves them.')],
    middlegame: [Z('棋理大全 · 中局战略', 'Principles · Middlegame strategy'), Z('中局 20 条', 'Middlegame: 20'), Z('中局的问题是“我该干什么”。答案通常藏在兵形里：兵决定战场、弱点和子力的好位置。', 'The middlegame question is "what should I do?" The answer usually lies in the pawn structure: pawns decide the battlefield, the weaknesses and the good squares.')],
    tactics: [Z('棋理大全 · 战术与计算', 'Principles · Tactics & calculation'), Z('战术 8 条', 'Tactics: 8'), Z('1600 分的棋大多由战术决定。这 8 条是“不漏看”的习惯。', 'Most games at 1600 are decided by tactics. These 8 are the habits that stop oversights.')],
    endgame: [Z('棋理大全 · 残局', 'Principles · Endgame'), Z('残局 14 条', 'Endgame: 14'), Z('残局里子少，每一步都更“值钱”。王变成战斗力，兵变成最重要的子。', 'With few pieces, every endgame move counts more. The king becomes a fighter and pawns become the most important units.')],
    practical: [Z('棋理大全 · 实战与心态', 'Principles · Practical play'), Z('实战 8 条', 'Practical: 8'), Z('懂棋理还不够，还要在有时间压力、有输赢压力时用得出来。', 'Knowing principles isn’t enough; you must apply them under clock and result pressure.')],
    defense: [Z('棋理大全 · 防守', 'Principles · Defence'), Z('防守 8 条', 'Defence: 8'), Z('一位 1600 分学生的对局里，27% 的大失误是“赢棋送掉”，很多就是不会处理对方的反击。防守不是被动挨打，而是有方法的。', '27% of one 1600 student’s big mistakes threw away winning positions, often by mishandling counterplay. Defence isn’t passive suffering; it has methods.')],
    structures: [Z('棋理大全 · 兵形与计划', 'Principles · Pawn structures & plans'), Z('兵形 10 条', 'Structures: 10'), Z('兵形决定计划：认出结构，就知道该在哪里下棋、子力该放在哪里。', 'Structure decides the plan: recognize it and you know where to play and where your pieces belong.')],
    attack: [Z('棋理大全 · 进攻', 'Principles · Attack'), Z('进攻 7 条', 'Attack: 7'), Z('把优势变成胜利，靠的是有准备的进攻：先稳住中心、打开直线、拿掉防守者。', 'Turning an advantage into a win takes a prepared attack: secure the center, open lines, remove the defenders.')],
    calculation: [Z('棋理大全 · 计算方法', 'Principles · Calculation'), Z('计算 7 条', 'Calculation: 7'), Z('计算不只是“想得深”，更是“想得有条理”：候选着法、强迫着法、对方的最好应着、终点局面。', 'Calculation isn’t just thinking deep but thinking in order: candidates, forcing moves, their best reply, the final position.')],
    endtheory: [Z('棋理大全 · 残局理论', 'Principles · Endgame theory'), Z('残局理论 8 条', 'Endgame theory: 8'), Z('几个必须知道的理论局面：知道它们，残局就有了“目的地”。', 'A few positions you must know: they give every endgame a destination.')],
  };
  const L = window.LESSONS, WHY = (window.MAP_WHY = window.MAP_WHY || {});
  const H = { zh: ['原则', '为什么', '怎么做', '什么时候不适用'], en: ['Principle', 'Why', 'How', 'When it doesn’t apply'] };
  const HX = { zh: ['目标', '好处', '坏处 / 代价'], en: ['Goal', 'Benefit', 'Drawback / cost'] };
  const EX = window.PRINCIPLE_EXTRA || {};
  for (const [cat, list] of Object.entries(window.PRINCIPLES)) {
    const id = 'pr-' + cat, [title, node, one] = CH[cat];
    const blocks = [];
    list.forEach((p, k) => {
      const tbl = (lang) => {
        const a = p[lang], h = H[lang], x = EX[p.id] && EX[p.id][lang], hx = HX[lang];
        const row = (k, v, bold) => `<tr><th>${k}</th><td>${bold ? `<b>${v}</b>` : v}</td></tr>`;
        return `<table class="tbl why4">${row(h[0], a[0], true)}${x ? row(hx[0], x.goal) : ''}${row(h[1], a[1])}${x ? row(hx[1], x.benefit) + row(hx[2], x.cost) : ''}${row(h[2], a[2])}${row(h[3], a[3])}</table>`;
      };
      blocks.push({ t: 'h', pk: k, text: Z(`${k + 1}. ${p.must ? '⭐ ' : ''}${p.zh[0]}`, `${k + 1}. ${p.must ? '⭐ ' : ''}${p.en[0]}`) });
      blocks.push({ t: 'p', html: Z(tbl('zh') + (p.link ? `<p class="muted">→ <a href="#${p.link}">详细讲解：${'{{' + p.link + '}}'}</a></p>` : ''), tbl('en') + (p.link ? `<p class="muted">→ <a href="#${p.link}">Full lesson: ${'{{' + p.link + '}}'}</a></p>` : '')) });
    });
    L[id] = {
      title, node, oneLine: one, blocks,
      fey: {
        ask: [Z('挑三条你觉得最重要的原则，各用一句话讲出“为什么”。', 'Pick the three principles you find most important and explain each "why" in one sentence.'), Z('挑一条，说出它什么时候不适用，并举一个例子。', 'Pick one and say when it doesn’t apply, with an example.')],
        check: [Z('讲的是“为什么”，而不只是重复原则本身', 'You explained the why, not just repeated the rule'), Z('能说出例外，说明真的懂了', 'You can name an exception, which shows real understanding')],
        listener: [Z('让爸爸随便点一条，你不看屏幕讲出为什么。', 'Dad picks any principle; you explain the why without looking.')],
      },
      cards: list.map((p) => [Z(`为什么要“${p.zh[0]}”？什么时候不适用？`, `Why "${p.en[0]}"? When doesn’t it apply?`), Z(`${p.zh[1]}<br><b>例外：</b>${p.zh[3]}`, `${p.en[1]}<br><b>Exception:</b> ${p.en[3]}`)]),
    };
    WHY[id] = list.map((p) => Z((p.must ? '⭐ ' : '') + p.zh[0], (p.must ? '⭐ ' : '') + p.en[0]));
  }
})();
