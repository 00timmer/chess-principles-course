/* 搜索：在所有课、棋理、资料库分区里找内容。中文按词和两个字一组来匹配，再加上常用的同义词
 * （“别人”=“对方”=“对手”，“开局”=opening …），所以“让别人难受在哪儿”也能找到“让对方难受”那一课。
 * 用法：SEARCH.build(items) 一次；SEARCH.query(q) 返回排好序的结果。item = {id, kind, title:{zh,en}, sub, one, body, boost} */
(function () {
  const STOP = ['在哪儿', '在哪里', '在哪', '哪儿', '哪里', '怎么样', '怎么办', '请问', '我想', '我要', '想要', '想找', '想看', '要看', '一下', '内容', '部分', '页面',
    '的', '了', '吗', '呢', '吧', '啊', '找', '看',
    'where', 'what', 'how', 'is', 'are', 'the', 'a', 'an', 'to', 'do', 'i', 'in', 'of', 'find', 'for', 'about', 'my', 'me', 'page', 'section', 'can', 'show'];
  const SYN = [
    ['别人', '对方', '对手', 'opponent'], ['难受', '压力', 'pressure', '限制', 'squeeze'], ['开局', 'opening', 'openings'], ['残局', 'endgame', 'endgames', 'ending', 'endings'],
    ['中局', 'middlegame'], ['战术', 'tactics', 'tactic'], ['谜题', 'puzzle', 'puzzles', '做题'], ['战略', 'strategy', 'strategic'], ['计划', 'plan', 'plans'],
    ['棋理', 'principle', 'principles', '原则'], ['时间', 'clock', 'time', '超时', '用时'], ['计算', 'calculation', 'calculate', '算棋'], ['复习', 'review'],
    ['规则', 'rules', 'rule'], ['王车易位', 'castling', 'castle', '易位'], ['将杀', 'mate', 'checkmate', '杀王'], ['防守', 'defense', 'defence', 'defend', 'defending'],
    ['进攻', 'attack', 'attacking', '攻王'], ['交换', 'trade', 'trading', 'exchange', '换子', '兑子'], ['卡罗-康', '卡罗康', 'caro-kann', 'carokann'],
    ['卡塔兰', 'catalan'], ['法兰西', '法国', 'french'], ['西西里', 'sicilian'], ['坎恩', 'kan'], ['错题', '错题本', 'notebook', 'mistakes'], ['盲棋', 'blindfold'],
    ['比赛', 'tournament', 'otb', '线下'], ['赛前', 'pre-game', 'pregame', '口诀'], ['复盘', '赛后', 'post-game', 'postgame'], ['思维导图', 'mind map', 'mindmap'],
    ['孤兵', 'isolated', 'iqp'], ['通路兵', 'passed pawn', 'passed'], ['弱格', 'weak square', 'weak squares', 'outpost', '前哨'], ['中心', 'center', 'centre'],
    ['先手', 'initiative', 'tempo'], ['预防', 'prophylaxis', 'prophylactic'], ['对王', 'opposition'], ['捉双', 'fork', 'forks'], ['牵制', 'pin', 'pins'], ['串击', 'skewer'],
    ['漏子', 'blunder', 'hanging', '挂子'], ['思考', 'thinking', 'think', '思路'], ['大师', 'master', 'masters'], ['视频', 'video', 'videos'], ['书', 'book', 'books', '参考书目', 'references'],
  ];
  const CJK = /[㐀-鿿]/;
  const strip = (s) => String(s || '').replace(/\{\{[\w-]+\}\}/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
  const T2 = (o) => (o && typeof o === 'object' ? `${o.zh || ''} ${o.en || ''}` : String(o || ''));
  let ITEMS = [];

  function build(items) {
    ITEMS = items.map((it) => ({ ...it, _t: strip(T2(it.title)).toLowerCase(), _s: strip(T2(it.sub)).toLowerCase(), _o: strip(T2(it.one)).toLowerCase(), _b: strip(T2(it.body)).toLowerCase() }));
  }
  const synOf = (w) => SYN.find((g) => g.includes(w));

  // 把问题拆成几个“概念”：每个概念有几种写法（同义词），匹配到任何一种都算
  function parse(q) {
    let s = ' ' + String(q || '').toLowerCase().replace(/[，。？！、；：“”‘’（）《》,.?!;:()"'`]/g, ' ') + ' ';
    for (const w of [...STOP].sort((a, b) => b.length - a.length)) s = CJK.test(w) ? s.split(w).join(' ') : s.replace(new RegExp(`\\s${w}(?=\\s)`, 'g'), ' ');
    const toks = s.split(/\s+/).filter((t) => t && (CJK.test(t) || t.length > 1));
    const main = [], extra = [], soft = [];
    for (const t of toks) {
      const g = synOf(t);
      if (g) { main.push({ alts: g, w: 3 }); continue; }
      // 整个词，以及把里面的同义词换一换（让别人难受 → 让对方难受）
      const variants = new Set([t]);
      for (const grp of SYN) for (const m of grp) if (CJK.test(m) && t.includes(m) && m !== t) {
        for (const v of [...variants]) for (const r of grp) if (CJK.test(r)) variants.add(v.split(m).join(r));
        if (!extra.some((x) => x.alts === grp)) extra.push({ alts: grp, w: 2 });
      }
      main.push({ alts: [...variants], w: 3 });
      if (CJK.test(t) && t.length > 2) for (let i = 0; i + 2 <= t.length; i++) soft.push({ alts: [t.slice(i, i + 2)], w: 0.6 });
    }
    return { main, extra, soft, raw: toks.join('') };
  }

  const F = [['_t', 10], ['_s', 5], ['_o', 3], ['_b', 1]];
  function hit(it, alts) { let best = 0; for (const [f, w] of F) { if (w <= best) break; if (alts.some((a) => it[f].includes(a))) best = w; } return best; }

  function query(q, limit = 40) {
    const P = parse(q); const req = [...P.main, ...P.extra];
    if (!req.length) return [];
    const out = [];
    for (const it of ITEMS) {
      let sc = 0, got = 0, mainHit = false;
      for (const c of P.main) { const h = hit(it, c.alts); if (h) { sc += h * c.w; got++; mainHit = true; } }
      for (const c of P.extra) { const h = hit(it, c.alts); if (h) { sc += h * c.w; got++; } }
      for (const c of P.soft) { const h = hit(it, c.alts); if (h) sc += h * c.w; }
      if (!sc) continue;
      // 主要的词都对上了才排前面；只对上一两个字的排后面
      const cov = P.main.length && P.main.every((c) => hit(it, c.alts)) ? 1 : got / req.length;
      sc *= 0.25 + 0.75 * cov * cov;
      if (mainHit && P.main.length === 1 && P.main[0].alts.some((a) => it._t.split(/[\s：:·（(]/).includes(a))) sc += 40; // 标题就是这个词
      sc *= it.boost || 1;
      out.push({ it, sc });
    }
    out.sort((a, b) => b.sc - a.sc);
    return out.slice(0, limit).map((x) => x.it);
  }

  // 结果下面那一行：从正文里找到匹配的地方，前后各取一段
  function snippet(text, q, n = 46) {
    const P = parse(q), s = strip(text), low = s.toLowerCase();
    const alts = [...P.main, ...P.extra, ...P.soft].flatMap((c) => c.alts).sort((a, b) => b.length - a.length);
    let at = -1, len = 0;
    for (const a of alts) { const i = low.indexOf(a); if (i >= 0) { at = i; len = a.length; break; } }
    if (at < 0) return { pre: s.slice(0, n * 2), mark: '', post: '' };
    const a0 = Math.max(0, at - n);
    return { pre: (a0 ? '…' : '') + s.slice(a0, at), mark: s.slice(at, at + len), post: s.slice(at + len, at + len + n) + (at + len + n < s.length ? '…' : '') };
  }

  window.SEARCH = { build, query, parse, snippet, strip, size: () => ITEMS.length };
})();
