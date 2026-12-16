// 公开版的启动程序：按顺序载入课程脚本。
// 孩子专属的内容加了密（vault.json）。这台设备输入过家长密码，就用记住的钥匙解开，载入完整版；否则载入公开版。
// 钥匙只存在这台设备的浏览器里（localStorage），“锁上”就删掉。
(function () {
  const PUB = ["engine.js", "kpk.js", "lessons.js", "lessons-core.js", "lessons-evan.js", "lessons-puzzles.js", "puzzles.js", "mindmap-why.js", "lessons-puzzles2.js", "principles-db.js", "principles-db2.js", "principles-x1.js", "principles-x2.js", "principles-x3.js", "lessons-principles.js", "lessons-repertoire.js", "lessons-gen-contest.js", "lessons-gen-castle.js", "lessons-gen-kp.js", "lessons-gen-rook.js", "lessons-gen-minor.js", "lessons-gen-strat1.js", "lessons-gen-strat2.js", "lessons-gen-prepared.js", "lessons-gen-french.js", "lessons-gen-clock.js", "lessons-gen-count.js", "lessons-gen-routine.js", "lessons-gen-opp.js", "lessons-gen-win.js", "lessons-gen-plan.js", "lessons-gen-clock2.js", "lessons-gen-endbm.js", "lessons-gen-plancards.js", "lessons-pzlinks.js", "tables-c.js", "tables-d.js", "references.js", "xref.js", "whymatch.js", "pregame.js", "course.js", "videos.js", "masters.js", "srs.js", "search.js", "sync.js", "ai-config.js", "app.js"];
  const VER = '202612151906';
  const KEY = 'vault-key';
  const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const toB64 = (u) => btoa(String.fromCharCode(...new Uint8Array(u)));
  async function getVault() { const r = await fetch('vault.json?v=' + VER); if (!r.ok) throw new Error('no vault'); return r.json(); }
  async function decrypt(v, raw) {
    const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
    const gz = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(v.iv) }, key, b64(v.data));
    const txt = await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
    return JSON.parse(txt);
  }
  async function deriveRaw(v, pass) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveBits']);
    return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: b64(v.salt), iterations: v.iter }, base, 256);
  }
  const store = { get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }, set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* ignore */ } }, del() { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } } };
  // 给页面用：输入密码解锁 / 锁上
  window.__vault = {
    state: 'none',
    async unlock(pass) {
      const v = await getVault(); const raw = await deriveRaw(v, pass);
      await decrypt(v, raw); // 密码不对会在这里出错
      store.set(toB64(raw)); location.reload();
    },
    lock() { store.del(); location.reload(); },
  };
  function load(order, files) {
    for (const f of order) {
      const s = document.createElement('script'); s.async = false;
      s.src = files[f] != null ? URL.createObjectURL(new Blob([files[f]], { type: 'text/javascript' })) : f + '?v=' + VER;
      document.body.appendChild(s);
    }
  }
  (async () => {
    let has = false;
    try { const r = await fetch('vault.json?v=' + VER, { method: 'HEAD' }); has = r.ok; } catch (e) { /* ignore */ }
    window.__vault.state = has ? 'locked' : 'none';
    const k = store.get();
    if (has && k) {
      try { const p = await decrypt(await getVault(), b64(k)); window.__vault.state = 'open'; return load(p.order, p.files); }
      catch (e) { store.del(); window.__vault.state = 'locked'; } // 密码换过了：要重新输入
    }
    load(PUB, {});
  })();
  if (typeof module !== 'undefined') module.exports = { decrypt, deriveRaw };
})();
