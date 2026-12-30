/* Penutup & footer 3 bahasa, efek tombol, perjalanan 28 hari, video (ID/EN/ZH) */
(() => {
const $ = s => document.querySelector(s);
const L = () => document.documentElement.lang.slice(0, 2);
const t = (id, en, zh) => ({ id, en, zh })[L()] || id;
const panel = $('#catatan .dark-panel'), foot = $('footer'), oP = panel.innerHTML, oF = foot.innerHTML;
const src = '<span class="highlight">“Blueprint Bisnis Penetasan Telur Bebek (Edisi 2026 - Revisi)”</span>', by = '<span class="highlight">Agung Hanjaya, S.Pt</span>';
const P = (h, a, b) => `<h3 style="margin-bottom:8px">${h}</h3><p style="font-size:14px;line-height:1.65">${a}</p><p style="font-size:13.5px;line-height:1.6;margin-top:10px">${b}</p>`;

const box = (sec, cls) => { const d = document.createElement('div'); d.className = 'card extra ' + cls; const s = $('#' + sec); s.insertBefore(d, s.querySelector('.sec-pager')); return d; };
const trip = box('peta', 'trip'); let day = 1;
function stage() {
  const [icon, text] = day < 7 ? ['🥚', t('Embrio mulai berkembang. Jaga suhu stabil.', 'The embryo starts developing. Keep temperature steady.', '胚胎开始发育，保持温度稳定。')] : day < 14 ? ['🔦', t('Candling pertama: cari pembuluh darah.', 'First candling: look for veins.', '首次照蛋：寻找血管。')] : day < 25 ? ['🌱', t('Candling kedua & buka pre-order.', 'Second candling and pre-orders.', '二次照蛋并开放预订。')] : day < 28 ? ['🐣', t('Masuk hatcher: stop putar, naikkan RH.', 'Hatcher: stop turning, raise RH.', '移入出雏器：停止翻蛋，提高湿度。')] : ['🐥', t('Menetas! Saatnya grading.', 'Hatched! Time to grade.', '出壳啦！开始分级。')];
  trip.querySelector('.trip-icon').textContent = icon;
  trip.querySelector('output').textContent = `${t('Hari', 'Day', '第')} ${day}${L() === 'zh' ? '天' : ''} · ${text}`;
}
// Video YouTube dimuat hanya setelah diketuk (hemat kuota)
const VID = { candling: [['drcmqkXlrlc', ['Candling telur bebek hari 1–28', 'Duck egg candling, days 1–28', '鸭蛋照蛋 第1–28天']], ['kCUcAvqmiJw', ['Embrio bergerak di hari ke-14', 'Embryo moving on day 14', '第14天胚胎活动']]], dod: [['m85i1WBEw1A', ['Inkubasi & penetasan telur bebek', 'Incubating and hatching duck eggs', '鸭蛋孵化与出壳']]] };
const vids = Object.fromEntries(Object.keys(VID).map(k => [k, box(k, 'vids')]));
function render() {
  const i = { id: 0, en: 1, zh: 2 }[L()] || 0;
  panel.innerHTML = i === 0 ? oP : i === 1 ? P('Transparency and source credits', `The technical material, temperature/RH ranges, candling stages and basic economic assumptions follow ${src} by ${by}.`, 'All prices and costs are simulations based on Java hatchery centres in 2026, not a guarantee of market price or profit. Adjust to your supplier, climate, machine manual and local rules. For vaccination, poultry disease or advanced vent sexing, consult a local livestock expert or vet.') : P('透明说明与资料来源', `本手册的技术内容、温湿度范围、照蛋阶段和基本经济假设参考 ${by} 的 ${src}。`, '所有价格和成本均为基于2026年爪哇养殖中心的模拟数据，不保证市场价格或利润。请根据供应商、当地气候、机器说明书和法规调整。疫苗、禽病或进阶翻肛鉴别请咨询当地畜牧专家或兽医。');
  foot.innerHTML = i === 0 ? oF : `<strong>HATCH!</strong> — ${i === 1 ? 'Interactive Duck Hatching Playbook · Based on the blueprint by' : '鸭蛋孵化互动手册 · 内容依据'} <strong>Agung Hanjaya, S.Pt</strong> · 2026`;
  trip.innerHTML = `<h3>${t('Geser: perjalanan 28 hari', 'Slide: the 28-day journey', '滑动查看：28天旅程')}</h3><div class="trip-icon" aria-hidden="true"></div><input type="range" min="1" max="28" value="${day}" aria-label="${t('Hari ke', 'Day', '天数')}"><output></output>`;
  stage();
  Object.entries(vids).forEach(([k, d]) => d.innerHTML = `<h3>${t('Video ilustrasi', 'Videos', '示范视频')}</h3><div class="photos">${VID[k].map(([v, c]) => `<figure><button class="vid" data-v="${v}" aria-label="${t('Putar', 'Play', '播放')}: ${c[i]}"><img loading="lazy" src="https://i.ytimg.com/vi/${v}/hqdefault.jpg" alt=""><span>▶</span></button><figcaption>${c[i]} · <a href="https://www.youtube.com/watch?v=${v}" target="_blank" rel="noopener">YouTube</a></figcaption></figure>`).join('')}</div>${k === 'dod' ? `<a href="https://www.tiktok.com/discover/duck-egg-in-incubator" target="_blank" rel="noopener">${t('Lihat video serupa di TikTok', 'See similar videos on TikTok', '在TikTok观看类似视频')}</a>` : ''}`);
}
trip.addEventListener('input', e => { day = +e.target.value; stage(); });
document.addEventListener('click', e => {
  const v = e.target.closest('.vid');
  if (v) { const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.v}?autoplay=1`; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.title = 'YouTube'; f.className = 'vid'; return v.replaceWith(f); }
  // Umpan balik ketuk untuk semua tombol (.btn dan .candle-btn sudah punya efek)
  const b = e.target.closest('button:not(.btn):not(.candle-btn)');
  if (b && b.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) b.animate([{ scale: 1 }, { scale: .9 }, { scale: 1.05 }, { scale: 1 }], 320);
  const lang = e.target.closest('[data-lang]');
  if (lang) {
    const toast = $('#toast'); toast.textContent = { id: '🇮🇩 Bahasa Indonesia', en: '🇬🇧 English', zh: '🇨🇳 中文' }[lang.dataset.lang]; toast.classList.add('show');
    clearTimeout(toast.h); toast.h = setTimeout(() => toast.classList.remove('show'), 1800);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) $('.content').animate([{ opacity: .3 }, { opacity: 1 }], 350);
  }
});
new MutationObserver(render).observe(document.documentElement, { attributeFilter: ['lang'] });
render();
})();
