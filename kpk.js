/* 王兵对王（KPK）完美解：用逆向迭代把所有局面算出胜/和。
 * 用于：① 校验教程里的例子 ② 让学习者对抗“永不犯错”的防守方。
 * 统一换算成“白方有兵”的视角；黑方有兵的局面会镜像处理。
 */
(function (root) {
  'use strict';
  const E = root.ChessEngine || (typeof require !== 'undefined' ? require('./engine.js') : null);

  const adj = (a, b) => Math.max(Math.abs((a >> 3) - (b >> 3)), Math.abs((a & 7) - (b & 7))) <= 1;
  const KG = [-9, -8, -7, -1, 1, 7, 8, 9];
  function kSteps(sq) {
    const out = [];
    for (const d of KG) {
      const t = sq + d;
      if (t < 0 || t > 63) continue;
      if (Math.abs((t & 7) - (sq & 7)) > 1) continue;
      out.push(t);
    }
    return out;
  }
  const STEPS = Array.from({ length: 64 }, (_, i) => kSteps(i));
  // 白兵（在 p 格）攻击的格子
  const pawnAtt = (p) => {
    const r = (p >> 3) - 1, f = p & 7, out = [];
    if (r >= 0) { if (f > 0) out.push(r * 8 + f - 1); if (f < 7) out.push(r * 8 + f + 1); }
    return out;
  };
  const idx = (t, wk, bk, p) => (((t * 64 + wk) * 64 + bk) * 64 + p);

  let table = null; // 0 = 和（或非法），n>0 = 白胜，n 越小越快

  function valid(t, wk, bk, p) {
    const pr = p >> 3;
    if (pr < 1 || pr > 6) return false;
    if (wk === bk || wk === p || bk === p) return false;
    if (adj(wk, bk)) return false;
    if (t === 0 && pawnAtt(p).includes(bk)) return false; // 白走时黑王不能正被将军
    return true;
  }

  // 白兵升变后（黑方走）的结果：是否白胜
  function promoWins(wk, bk, q) {
    if (adj(bk, q) && !adj(wk, q)) return false; // 黑王吃后
    const b = new Array(64).fill(null);
    b[wk] = 'K'; b[bk] = 'k'; b[q] = 'Q';
    const s = { b, turn: 'b', castle: '', ep: -1, half: 0, full: 1 };
    return E.legalMoves(s).length > 0 || E.inCheck(s); // 无子可动且未被将 = 逼和
  }

  function build() {
    if (table) return table;
    const T = new Uint16Array(2 * 64 * 64 * 64);
    let changed = true, iter = 0;
    while (changed) {
      changed = false; iter++;
      const upd = [];
      for (let wk = 0; wk < 64; wk++) for (let bk = 0; bk < 64; bk++) for (let p = 8; p < 56; p++) {
        // 白方走
        if (valid(0, wk, bk, p) && !T[idx(0, wk, bk, p)]) {
          let win = false;
          for (const t of STEPS[wk]) {
            if (t === p || t === bk || adj(t, bk)) continue;
            const v = T[idx(1, t, bk, p)];
            if (v && v < iter) { win = true; break; }
          }
          if (!win) {
            const one = p - 8;
            if (one !== wk && one !== bk) {
              if (one < 8) win = iter === 1 && promoWins(wk, bk, one);
              else { const v = T[idx(1, wk, bk, one)]; if (v && v < iter) win = true; }
              const two = p - 16;
              if (!win && (p >> 3) === 6 && two !== wk && two !== bk) {
                const v = T[idx(1, wk, bk, two)]; if (v && v < iter) win = true;
              }
            }
          }
          if (win) upd.push(idx(0, wk, bk, p));
        }
        // 黑方走
        if (valid(1, wk, bk, p) && !T[idx(1, wk, bk, p)]) {
          let any = false, allWin = true;
          const att = pawnAtt(p);
          for (const t of STEPS[bk]) {
            if (t === wk || adj(t, wk) || att.includes(t)) continue;
            any = true;
            if (t === p) { allWin = false; break; } // 吃掉没有保护的兵
            const v = T[idx(0, wk, t, p)];
            if (!(v && v < iter)) { allWin = false; break; }
          }
          if (any && allWin) upd.push(idx(1, wk, bk, p));
        }
      }
      for (const i of upd) { T[i] = iter; changed = true; }
    }
    table = T;
    return T;
  }

  /** 把局面换算成白方有兵的视角。返回 null 表示不是 KPK。 */
  function normalize(s) {
    const pcs = [];
    s.b.forEach((p, i) => { if (p) pcs.push([p, i]); });
    if (pcs.length !== 3) return null;
    const P = pcs.find(([p]) => p === 'P' || p === 'p');
    if (!P) return null;
    const white = P[0] === 'P';
    const m = (sq) => (white ? sq : sq ^ 56);
    const wk = m(s.b.indexOf(white ? 'K' : 'k'));
    const bk = m(s.b.indexOf(white ? 'k' : 'K'));
    if (wk < 0 || bk < 0) return null;
    const t = (s.turn === 'w') === white ? 0 : 1;
    return { t, wk, bk, p: m(P[1]), white };
  }

  /** 'win'（有兵方胜）| 'draw' | null（不是 KPK）；dtw = 剩余的“半回合层数”估计 */
  function probe(s) {
    const n = normalize(s);
    if (!n) return null;
    if (!valid(n.t, n.wk, n.bk, n.p)) return { result: 'draw', dtw: 0 };
    const v = build()[idx(n.t, n.wk, n.bk, n.p)];
    return { result: v ? 'win' : 'draw', dtw: v };
  }

  /** 给当前走棋方挑最佳着法（有兵方走最快的赢法，防守方尽量拖或守和） */
  function bestMove(s) {
    const moves = E.legalMoves(s);
    if (!moves.length) return null;
    const n = normalize(s);
    if (!n) return null;
    const strongToMove = n.t === 0;
    let best = null, bestKey = Infinity;
    for (const m of moves) {
      const ns = E.makeMove(s, m);
      let key;
      if (m.promo) {
        if (m.promo.toLowerCase() !== 'q') continue;
        key = strongToMove ? 0 : 1e9;
      } else {
        const r = probe(ns);
        if (!r) key = strongToMove ? 1e9 : -1e9; // 兵被吃 → 和棋
        else if (r.result === 'draw') key = strongToMove ? 1e8 : -1e8;
        else key = strongToMove ? r.dtw : -r.dtw;
      }
      key += Math.random() * 0.01;
      if (key < bestKey) { bestKey = key; best = m; }
    }
    return best || moves[0];
  }

  const api = { probe, bestMove, build };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.KPK = api;
})(typeof window !== 'undefined' ? window : globalThis);
