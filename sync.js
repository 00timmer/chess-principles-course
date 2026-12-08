/* 公开版（GitHub）的跨设备同步：用家长密码解锁过的设备，自动用同一份进度。
 * 存在 Cloudflare（AI 中转同一个 Worker 的 /sync），每台设备用“解锁的钥匙”算出：
 *   ① 一个保险箱编号（别人没有密码就算不出来）；② 一把加密钥匙。
 * 上传的只是加密后的乱码，Cloudflare 那边也看不懂内容。
 * 用法：VAULT_SYNC.make(钥匙base64, 网址) → 一个和 claude.ai 数据库一样用法的小对象（doc(path).get/set/delete/onSnapshot）。 */
(function () {
  const te = new TextEncoder(), td = new TextDecoder();
  const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const toB64 = (u) => { u = new Uint8Array(u); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(s); };
  const hex = (u) => [...new Uint8Array(u)].map((x) => x.toString(16).padStart(2, '0')).join('');

  async function make(rawB64, url) {
    const C = crypto.subtle, base = await C.importKey('raw', b64(rawB64), 'HKDF', false, ['deriveBits', 'deriveKey']);
    const H = (info) => ({ name: 'HKDF', hash: 'SHA-256', salt: te.encode('chess-sync-v1'), info: te.encode(info) });
    const box = hex(await C.deriveBits(H('box-id'), base, 256));
    const key = await C.deriveKey(H('enc'), base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    const endpoint = String(url).replace(/\/+$/, '') + '/sync';
    async function call(body) {
      const r = await fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ box, ...body }) });
      if (!r.ok) { const e = new Error('sync ' + r.status); e.code = r.status === 413 ? 'invalid_argument' : 'http'; throw e; }
      return r.json();
    }
    async function enc(obj) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const gz = await new Response(new Blob([te.encode(JSON.stringify(obj))]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();
      return toB64(iv) + '.' + toB64(await C.encrypt({ name: 'AES-GCM', iv }, key, gz));
    }
    async function dec(s) {
      const [iv, ct] = s.split('.');
      const gz = await C.decrypt({ name: 'AES-GCM', iv: b64(iv) }, key, b64(ct));
      return JSON.parse(await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
    }
    const snap = (d) => ({ exists: d != null, data: () => d, metadata: { hasPendingWrites: false } });
    const watchers = [];
    const doc = (path) => {
      const id = String(path).split('/').pop();
      return {
        async get() { const r = await call({ op: 'get', id }); return snap(r.v ? await dec(r.v) : null); },
        async set(obj) { await call({ op: 'set', id, v: await enc(obj) }); },
        async delete() { await call({ op: 'del', id }); },
        onSnapshot(cb) { watchers.push({ id, cb }); return () => {}; },
      };
    };
    // 没有实时推送：回到页面时、以及页面开着时每分钟看一次
    async function poll() { for (const w of watchers) { try { w.cb(await doc(w.id).get()); } catch (e) { /* 下次再试 */ } } }
    setInterval(() => { if (document.visibilityState === 'visible') poll(); }, 60000);
    return { doc, poll, kind: 'vault', box };
  }
  window.VAULT_SYNC = { make };
})();
