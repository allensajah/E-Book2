/* Cadangan: teks yang belum punya terjemahan manual diterjemahkan mesin (Google, butuh internet). */
(() => {
const root = document.querySelector('.content');
const SKIP = '.section-head, .sec-pager, .hero-meta, .hero h1, .hero-lead, .hero-actions, .hero-avatar, .stats-strip, .extra, .dark-panel, #simulasi, #checklist, #quiz, script, style, code';
const state = new WeakMap(), queue = new Set(), failed = new Set();
let cache = {}, busy = false;
try { cache = JSON.parse(localStorage.getItem('hatch_mt_v1')) || {}; } catch {}
const lang = () => document.documentElement.lang.slice(0, 2);

async function ask(text, tl) {
  const r = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=id&tl=${tl === 'zh' ? 'zh-CN' : tl}&dt=t&q=${encodeURIComponent(text)}`);
  if (!r.ok) throw new Error(r.status);
  return (await r.json())[0].map(x => x[0]).join('');
}
async function flush() {
  if (busy || !queue.size) return;
  busy = true;
  while (queue.size) {
    const tl = [...queue][0].slice(0, 2), keys = []; let size = 0;
    for (const k of queue) { if (k.slice(0, 2) !== tl) continue; if (keys.length && size + k.length > 1200) break; keys.push(k); size += k.length; }
    try {
      let out = (await ask(keys.map(k => k.slice(3)).join('\n'), tl)).split('\n');
      if (out.length !== keys.length) { out = []; for (const k of keys) out.push(await ask(k.slice(3), tl)); }
      keys.forEach((k, i) => cache[k] = out[i].trim());
    } catch {
      keys.forEach(k => failed.add(k));
      const toast = document.querySelector('#toast');
      toast.textContent = tl === 'zh' ? '部分内容翻译失败，请检查网络' : 'Some text could not be translated. Check your connection.';
      toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3000);
    }
    keys.forEach(k => queue.delete(k));
    run();
  }
  busy = false;
  try { localStorage.setItem('hatch_mt_v1', JSON.stringify(cache)); } catch {}
}
function one(node) {
  if (node.parentElement.closest(SKIP)) return;
  let s = state.get(node);
  if (!s || s.out !== node.nodeValue) s = { src: node.nodeValue };
  const tl = lang(), pre = node.parentElement.closest('pre');
  const tr = line => {
    const core = line.trim();
    if (!/[A-Za-z]{2}/.test(core)) return line;
    const key = tl + '|' + core;
    if (cache[key]) return line.replace(core, () => cache[key]);
    if (!failed.has(key)) queue.add(key);
    return line;
  };
  s.out = tl === 'id' ? s.src : pre ? s.src.split('\n').map(tr).join('\n') : tr(s.src.replace(/\s+/g, ' '));
  state.set(node, s);
  if (node.nodeValue !== s.out) node.nodeValue = s.out;
}
function run() {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) one(w.currentNode);
  flush();
}
let timer;
const later = () => { clearTimeout(timer); timer = setTimeout(run, 60); };
new MutationObserver(later).observe(root, { childList: true, subtree: true, characterData: true });
new MutationObserver(() => { failed.clear(); run(); }).observe(document.documentElement, { attributeFilter: ['lang'] });
run();
})();
