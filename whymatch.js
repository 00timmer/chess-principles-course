/* 把思维导图上的每条“为什么”对应到课程里最能解释它的那一段（按关键词重叠打分）。浏览器和 Node 都能用。 */
(function (root) {
  const zh = (v) => (v == null ? '' : typeof v === 'string' ? v : v.zh || '');
  const strip = (s) => s.replace(/<[^>]+>/g, ' ');
  function tokens(s) {
    s = strip(s);
    const out = new Set();
    for (const w of s.match(/[A-Za-z][A-Za-z0-9+#=\-]*|\d+/g) || []) if (w.length > 1 || /[a-h]/.test(w)) out.add(w.toLowerCase());
    const cjk = s.replace(/[^一-鿿]/g, '|').split('|').filter(Boolean);
    for (const seg of cjk) for (let i = 0; i < seg.length - 1; i++) out.add(seg.slice(i, i + 2));
    return out;
  }
  function blockText(b) {
    let t = zh(b.text) + ' ' + zh(b.html) + ' ' + zh(b.title) + ' ' + zh(b.note) + ' ' + zh(b.prompt) + ' ' + zh(b.q) + ' ' + zh(b.explain) + ' ' + zh(b.ok);
    for (const m of b.moves || []) t += ' ' + m[0] + ' ' + zh(m[1]);
    for (const o of b.options || []) t += ' ' + zh(o);
    return t;
  }
  // 人工校正：自动匹配不理想的条目（课 id#第几条 → 第几个块）
  const FIX = {
    'e-active-king#0': 1, 'e-active-king#1': 3, 'e-passed#0': 0, 'e-outside#1': 2, 'rules-pieces#0': 0, 'rules-pieces#1': 8,
    'rules-end#1': 2, 'b-squares#1': 0, 'b-knight#0': 0, 'b-knight#1': 0, 'b-replay#1': 0, 'pz-fork#2': 0, 'pz-mate#1': 0,
  };
  function locate(id, lesson, k, reason) {
    const i = id + '#' + k in FIX ? FIX[id + '#' + k] + (lesson._shift || 0) : match(lesson, reason);
    let step = 0;
    const b = lesson.blocks[i];
    if (b && b.t === 'board' && b.moves) {
      const want = tokens(zh(reason)); let best = 0;
      b.moves.forEach((m, j) => { const have = tokens(m[0] + ' ' + zh(m[1])); let sc = 0; for (const w of want) if (have.has(w)) sc += /^[a-z0-9]/.test(w) ? 2 : 1; if (sc > best) { best = sc; step = j + 1; } });
      if (best < 2) step = 0;
    }
    return { i, step };
  }
  function match(lesson, reason) {
    const want = tokens(zh(reason));
    let best = -1, bestScore = 0;
    lesson.blocks.forEach((b, i) => {
      if (b.t === 'h') return;
      const have = tokens(blockText(b));
      let sc = 0; for (const w of want) if (have.has(w)) sc += /^[a-z0-9]/.test(w) ? 2 : 1;
      if (b.t === 'key') sc *= 1.15;
      if (sc > bestScore) { bestScore = sc; best = i; }
    });
    return bestScore >= 2 ? best : -1;
  }
  const api = { match, locate };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.WhyMatch = api;
})(typeof window !== 'undefined' ? window : globalThis);
