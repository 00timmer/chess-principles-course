/* 间隔重复（遗忘曲线）调度器 —— 简化版 FSRS 模型
 * 每张卡记住两个数：
 *   S（稳定性，天）：过了 S 天，还能想起来的概率正好降到 90%
 *   D（难度，1–10）：越难的卡，每次复习后 S 涨得越慢
 * 遗忘曲线：R(t) = (1 + t / (9·S))^-1   （t = 离上次复习过了几天）
 * 每次复习后：
 *   想起来了 → S 变大（隔得越久才想起来，S 涨得越多 = “难一点的复习记得更牢”）
 *   忘了     → S 变小，明天再来
 * 下次复习安排在 R 降到 90% 的那天（也就是 t = S），快忘还没忘的时候复习最有效。
 */
(function (root) {
  'use strict';
  const DAY = 86400000;
  const RETAIN = 0.9;               // 目标保持率
  const S0 = [0, 0.4, 1.5, 3.5, 8]; // 第一次评分后的初始稳定性：1 忘了 2 模糊 3 记得 4 很熟
  const MAX_S = 365;

  // “一天”从凌晨 4 点算起，这样晚上 11 点复习也算当天
  const dayNum = (ms) => Math.floor((ms - new Date(ms).getTimezoneOffset() * 60000 - 4 * 3600000) / DAY);

  const retr = (t, S) => Math.pow(1 + Math.max(0, t) / (9 * S), -1);
  // 保持率降到 r 需要的天数
  const daysTo = (r, S) => 9 * S * (1 / r - 1);

  function R(c, now) {
    if (!c || !c.last) return 0;
    return retr((now - c.last) / DAY, c.S);
  }

  function next(c, g, now) {
    const n = Object.assign({ reps: 0, lapses: 0 }, c || {});
    if (!c || !c.last) {
      n.S = S0[g];
      n.D = Math.min(10, Math.max(1, 5 - (g - 3) * 1.5));
    } else {
      const r = R(c, now);
      if (g === 1) {
        n.lapses++;
        n.S = Math.max(0.3, Math.min(c.S, 0.25 * c.S * Math.exp((1 - r) * 0.8)));
      } else {
        const hard = g === 2 ? 0.4 : 1, easy = g === 4 ? 1.8 : 1;
        const grow = Math.exp(1.5) * (11 - c.D) / 10 * Math.pow(c.S, -0.15) * (Math.exp((1 - r) * 3) - 1) * hard * easy;
        n.S = Math.min(MAX_S, c.S * (1 + Math.max(0.05, grow)));
      }
      n.D = Math.min(10, Math.max(1, c.D - 0.8 * (g - 3) + 0.1 * (5 - c.D)));
    }
    n.reps++;
    n.last = now;
    // 下次复习：保持率降到 90% 的那天；忘了 → 明天
    const ivl = g === 1 ? 1 : Math.max(1, Math.round(daysTo(RETAIN, n.S)));
    n.ivl = ivl;
    n.due = dayNum(now) + ivl;
    return n;
  }

  // 给评分按钮显示“下次是几天后”
  const preview = (c, now) => [1, 2, 3, 4].map((g) => next(c, g, now).ivl);

  // 记忆等级：0 新卡 1 学习中（S<7 天）2 熟悉（7–30 天）3 记牢了（≥30 天）
  const level = (c) => (!c || !c.last ? 0 : c.S < 7 ? 1 : c.S < 30 ? 2 : 3);

  const isDue = (c, now) => !!c && !!c.last && c.due <= dayNum(now);

  root.SRS = { DAY, RETAIN, dayNum, retr, R, next, preview, level, isDue, daysTo };
  if (typeof module !== 'undefined') module.exports = root.SRS;
})(typeof window !== 'undefined' ? window : globalThis);
