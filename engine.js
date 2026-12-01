/* 国际象棋规则引擎 + 简单 AI（无依赖，可在浏览器和 Node 中使用）
 * 棋盘索引：sq = 行 * 8 + 列，行 0 = 第 8 行（黑方底线），列 0 = a 列。
 * 棋子：大写 = 白方，小写 = 黑方（KQRBNP / kqrbnp）。
 */
(function (root) {
  'use strict';

  const FILES = 'abcdefgh';
  const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  const MATE = 100000;

  const sqName = (i) => FILES[i & 7] + (8 - (i >> 3));
  const sqIndex = (n) => (8 - parseInt(n[1], 10)) * 8 + FILES.indexOf(n[0]);
  const colorOf = (p) => (p ? (p === p.toUpperCase() ? 'w' : 'b') : null);
  const opp = (c) => (c === 'w' ? 'b' : 'w');
  const onBoard = (r, f) => r >= 0 && r < 8 && f >= 0 && f < 8;

  const KN = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  const KG = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  const DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  const ORTH = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function parseFEN(fen) {
    const [pl, turn, cas, ep, h, f] = fen.trim().split(/\s+/);
    const b = new Array(64).fill(null);
    let i = 0;
    for (const ch of pl) {
      if (ch === '/') continue;
      if (/\d/.test(ch)) i += +ch;
      else b[i++] = ch;
    }
    return {
      b,
      turn: turn || 'w',
      castle: cas && cas !== '-' ? cas : '',
      ep: ep && ep !== '-' ? sqIndex(ep) : -1,
      half: +h || 0,
      full: +f || 1,
    };
  }

  function toFEN(s) {
    let out = '';
    for (let r = 0; r < 8; r++) {
      let e = 0;
      for (let f = 0; f < 8; f++) {
        const p = s.b[r * 8 + f];
        if (!p) e++;
        else {
          if (e) { out += e; e = 0; }
          out += p;
        }
      }
      if (e) out += e;
      if (r < 7) out += '/';
    }
    return `${out} ${s.turn} ${s.castle || '-'} ${s.ep >= 0 ? sqName(s.ep) : '-'} ${s.half} ${s.full}`;
  }

  /** 格子 sq 是否被 by 方攻击 */
  function attacked(b, sq, by) {
    const r = sq >> 3, f = sq & 7, w = by === 'w';
    const pr = w ? r + 1 : r - 1, P = w ? 'P' : 'p';
    if (pr >= 0 && pr < 8) {
      if (f > 0 && b[pr * 8 + f - 1] === P) return true;
      if (f < 7 && b[pr * 8 + f + 1] === P) return true;
    }
    const N = w ? 'N' : 'n', K = w ? 'K' : 'k', B = w ? 'B' : 'b', R = w ? 'R' : 'r', Q = w ? 'Q' : 'q';
    for (const [dr, df] of KN) {
      const rr = r + dr, ff = f + df;
      if (onBoard(rr, ff) && b[rr * 8 + ff] === N) return true;
    }
    for (const [dr, df] of KG) {
      const rr = r + dr, ff = f + df;
      if (onBoard(rr, ff) && b[rr * 8 + ff] === K) return true;
    }
    for (const [dr, df] of DIAG) {
      let rr = r + dr, ff = f + df;
      while (onBoard(rr, ff)) {
        const p = b[rr * 8 + ff];
        if (p) { if (p === B || p === Q) return true; break; }
        rr += dr; ff += df;
      }
    }
    for (const [dr, df] of ORTH) {
      let rr = r + dr, ff = f + df;
      while (onBoard(rr, ff)) {
        const p = b[rr * 8 + ff];
        if (p) { if (p === R || p === Q) return true; break; }
        rr += dr; ff += df;
      }
    }
    return false;
  }

  const kingSq = (b, c) => b.indexOf(c === 'w' ? 'K' : 'k');
  function inCheck(s, c = s.turn) {
    const k = kingSq(s.b, c);
    return k >= 0 && attacked(s.b, k, opp(c));
  }

  function pseudoMoves(s) {
    const b = s.b, c = s.turn, w = c === 'w', out = [];
    for (let sq = 0; sq < 64; sq++) {
      const p = b[sq];
      if (!p || colorOf(p) !== c) continue;
      const t = p.toLowerCase(), r = sq >> 3, f = sq & 7;

      if (t === 'p') {
        const dr = w ? -1 : 1, r1 = r + dr, last = w ? 0 : 7, start = w ? 6 : 1;
        const push = (to, cap) => {
          if ((to >> 3) === last) {
            for (const pr of 'qrbn') out.push({ from: sq, to, p, cap, promo: w ? pr.toUpperCase() : pr });
          } else out.push({ from: sq, to, p, cap });
        };
        if (r1 >= 0 && r1 < 8) {
          if (!b[r1 * 8 + f]) {
            push(r1 * 8 + f, null);
            const r2 = r + 2 * dr;
            if (r === start && !b[r2 * 8 + f]) out.push({ from: sq, to: r2 * 8 + f, p, cap: null, flag: 'double' });
          }
          for (const df of [-1, 1]) {
            const ff = f + df;
            if (ff < 0 || ff > 7) continue;
            const to = r1 * 8 + ff, q = b[to];
            if (q && colorOf(q) !== c) push(to, q);
            else if (!q && to === s.ep) out.push({ from: sq, to, p, cap: w ? 'p' : 'P', flag: 'ep' });
          }
        }
        continue;
      }

      if (t === 'n' || t === 'k') {
        for (const [dr, df] of t === 'n' ? KN : KG) {
          const rr = r + dr, ff = f + df;
          if (!onBoard(rr, ff)) continue;
          const to = rr * 8 + ff, q = b[to];
          if (!q || colorOf(q) !== c) out.push({ from: sq, to, p, cap: q || null });
        }
      } else {
        const dirs = t === 'b' ? DIAG : t === 'r' ? ORTH : DIAG.concat(ORTH);
        for (const [dr, df] of dirs) {
          let rr = r + dr, ff = f + df;
          while (onBoard(rr, ff)) {
            const to = rr * 8 + ff, q = b[to];
            if (q) {
              if (colorOf(q) !== c) out.push({ from: sq, to, p, cap: q });
              break;
            }
            out.push({ from: sq, to, p, cap: null });
            rr += dr; ff += df;
          }
        }
      }

      if (t === 'k' && s.castle) {
        const cs = s.castle;
        if (w && sq === 60) {
          if (cs.includes('K') && !b[61] && !b[62] && b[63] === 'R' &&
              !attacked(b, 60, 'b') && !attacked(b, 61, 'b') && !attacked(b, 62, 'b'))
            out.push({ from: 60, to: 62, p, cap: null, flag: 'castle' });
          if (cs.includes('Q') && !b[59] && !b[58] && !b[57] && b[56] === 'R' &&
              !attacked(b, 60, 'b') && !attacked(b, 59, 'b') && !attacked(b, 58, 'b'))
            out.push({ from: 60, to: 58, p, cap: null, flag: 'castle' });
        } else if (!w && sq === 4) {
          if (cs.includes('k') && !b[5] && !b[6] && b[7] === 'r' &&
              !attacked(b, 4, 'w') && !attacked(b, 5, 'w') && !attacked(b, 6, 'w'))
            out.push({ from: 4, to: 6, p, cap: null, flag: 'castle' });
          if (cs.includes('q') && !b[3] && !b[2] && !b[1] && b[0] === 'r' &&
              !attacked(b, 4, 'w') && !attacked(b, 3, 'w') && !attacked(b, 2, 'w'))
            out.push({ from: 4, to: 2, p, cap: null, flag: 'castle' });
        }
      }
    }
    return out;
  }

  function makeMove(s, m) {
    const b = s.b.slice();
    const w = colorOf(m.p) === 'w';
    b[m.from] = null;
    b[m.to] = m.promo || m.p;
    if (m.flag === 'ep') b[m.to + (w ? 8 : -8)] = null;
    if (m.flag === 'castle') {
      if (m.to === 62) { b[61] = b[63]; b[63] = null; }
      else if (m.to === 58) { b[59] = b[56]; b[56] = null; }
      else if (m.to === 6) { b[5] = b[7]; b[7] = null; }
      else if (m.to === 2) { b[3] = b[0]; b[0] = null; }
    }
    let c = s.castle;
    if (c) {
      if (m.p === 'K') c = c.replace(/[KQ]/g, '');
      if (m.p === 'k') c = c.replace(/[kq]/g, '');
      for (const sq of [m.from, m.to]) {
        if (sq === 63) c = c.replace('K', '');
        if (sq === 56) c = c.replace('Q', '');
        if (sq === 7) c = c.replace('k', '');
        if (sq === 0) c = c.replace('q', '');
      }
    }
    return {
      b,
      turn: opp(s.turn),
      castle: c,
      ep: m.flag === 'double' ? (m.from + m.to) / 2 : -1,
      half: m.p === 'P' || m.p === 'p' || m.cap ? 0 : s.half + 1,
      full: s.full + (s.turn === 'b' ? 1 : 0),
    };
  }

  function legalMoves(s) {
    return pseudoMoves(s).filter((m) => {
      const ns = makeMove(s, m);
      const k = kingSq(ns.b, s.turn);
      return k < 0 || !attacked(ns.b, k, ns.turn);
    });
  }

  /** null = 对局继续；否则 'checkmate' | 'stalemate' | 'fifty' | 'insufficient' */
  function status(s) {
    if (!legalMoves(s).length) return inCheck(s) ? 'checkmate' : 'stalemate';
    if (s.half >= 100) return 'fifty';
    const rest = s.b.filter((p) => p && p !== 'K' && p !== 'k');
    if (!rest.length) return 'insufficient';
    if (rest.length === 1 && /[nbNB]/.test(rest[0])) return 'insufficient';
    return null;
  }

  function san(s, m) {
    let str;
    if (m.flag === 'castle') str = (m.to & 7) === 6 ? 'O-O' : 'O-O-O';
    else {
      const P = m.p.toUpperCase();
      str = '';
      if (P !== 'P') {
        str += P;
        const amb = legalMoves(s).filter((o) => o.p === m.p && o.to === m.to && o.from !== m.from);
        if (amb.length) {
          const sameF = amb.some((o) => (o.from & 7) === (m.from & 7));
          const sameR = amb.some((o) => (o.from >> 3) === (m.from >> 3));
          if (!sameF) str += FILES[m.from & 7];
          else if (!sameR) str += 8 - (m.from >> 3);
          else str += sqName(m.from);
        }
      }
      if (m.cap) {
        if (P === 'P') str += FILES[m.from & 7];
        str += 'x';
      }
      str += sqName(m.to);
      if (m.promo) str += '=' + m.promo.toUpperCase();
    }
    const ns = makeMove(s, m);
    if (inCheck(ns)) str += status(ns) === 'checkmate' ? '#' : '+';
    return str;
  }

  /* ---------------- AI ---------------- */
  // 位置分表（白方视角，索引 0 = a8）。来源思路：Simplified Evaluation Function。
  const PST = {
    p: [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5,
      0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
    n: [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30,
      -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
    b: [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10,
      -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
    r: [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5,
      -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
    q: [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5,
      0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
    k: [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30,
      -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20],
    kEnd: [-50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30,
      -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50],
  };

  function evaluate(s) {
    let score = 0, nonPawn = 0;
    for (const p of s.b) if (p && !/[pPkK]/.test(p)) nonPawn += VAL[p.toLowerCase()];
    const endgame = nonPawn <= 1600;
    for (let sq = 0; sq < 64; sq++) {
      const p = s.b[sq];
      if (!p) continue;
      const t = p.toLowerCase(), w = p !== t;
      const idx = w ? sq : sq ^ 56;
      const table = t === 'k' && endgame ? PST.kEnd : PST[t];
      const v = VAL[t] + table[idx];
      score += w ? v : -v;
    }
    return s.turn === 'w' ? score : -score;
  }

  const orderScore = (m) => (m.cap ? 10 * VAL[m.cap.toLowerCase()] - VAL[m.p.toLowerCase()] : 0) + (m.promo ? 800 : 0);
  const order = (ms) => ms.sort((a, b) => orderScore(b) - orderScore(a));

  function quiesce(s, alpha, beta, qd) {
    const stand = evaluate(s);
    if (stand >= beta) return stand;
    if (stand > alpha) alpha = stand;
    if (qd >= 4) return alpha;
    const caps = order(legalMoves(s).filter((m) => m.cap || m.promo));
    for (const m of caps) {
      const v = -quiesce(makeMove(s, m), -beta, -alpha, qd + 1);
      if (v >= beta) return v;
      if (v > alpha) alpha = v;
    }
    return alpha;
  }

  function search(s, depth, alpha, beta, ply) {
    if (depth <= 0) return quiesce(s, alpha, beta, 0);
    const moves = legalMoves(s);
    if (!moves.length) return inCheck(s) ? -MATE + ply : 0;
    order(moves);
    for (const m of moves) {
      const v = -search(makeMove(s, m), depth - 1, -beta, -alpha, ply + 1);
      if (v >= beta) return v;
      if (v > alpha) alpha = v;
    }
    return alpha;
  }

  /** 返回最佳走法。opts.depth 搜索深度；opts.noise 随机扰动（越大越“随便”） */
  function bestMove(s, opts = {}) {
    const depth = opts.depth || 2, noise = opts.noise || 0;
    const moves = order(legalMoves(s));
    if (!moves.length) return null;
    let best = null, bestV = -Infinity;
    for (const m of moves) {
      const alpha = noise ? -Infinity : bestV;
      let v = -search(makeMove(s, m), depth - 1, -Infinity, -alpha, 1);
      if (noise) v += (Math.random() - 0.5) * noise;
      if (v > bestV) { bestV = v; best = m; }
    }
    return best;
  }

  function perft(s, d) {
    if (d === 0) return 1;
    let n = 0;
    for (const m of legalMoves(s)) n += perft(makeMove(s, m), d - 1);
    return n;
  }

  const api = {
    START: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    parseFEN, toFEN, sqName, sqIndex, colorOf, opp,
    legalMoves, makeMove, inCheck, status, san, kingSq, attacked,
    evaluate, bestMove, perft,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ChessEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
