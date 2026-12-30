/* Logbook harian, pengingat kalender, game candling, galeri foto (ID/EN/ZH) */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const t = (id, en, zh) => ({ id, en, zh })[document.documentElement.lang.slice(0, 2)] || id;
const box = sec => { const d = document.createElement('div'); d.className = 'card extra'; const s = $('#' + sec); s.insertBefore(d, $('.sec-pager', s)); return d; };
const save = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
const KEY = 'hatch_log_v1';
let log = []; try { log = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(log)); } catch {} };

const cal = box('kalender'), book = box('kalender'), game = box('candling');

function calendar() {
  cal.innerHTML = `<h3>${t('Pengingat kalender HP', 'Phone calendar reminders', '手机日历提醒')}</h3><p>${t('Pilih tanggal setting di atas, unduh, lalu buka berkasnya di aplikasi kalender.', 'Choose the setting date above, download, then open the file in your calendar app.', '先在上方选择入孵日期，下载后用日历应用打开。')}</p><button class="btn btn-primary">${t('Unduh pengingat (.ics)', 'Download reminders (.ics)', '下载提醒 (.ics)')}</button>`;
  $('button', cal).onclick = () => {
    const v = $('#batchDate').value; if (!v) return $('#batchDate').focus();
    const name = $('#batchName').value.replace(/[,;\\\n]/g, ' ');
    const ev = [[1, t('Setting telur', 'Set eggs', '入孵')], [7, t('Candling pertama', 'First candling', '第一次照蛋')], [14, t('Candling kedua & buka pre-order', 'Second candling & pre-orders', '二照并开放预订')], [24, t('Candling akhir', 'Final candling', '末次照蛋')], [25, t('Pindah ke hatcher', 'Move to hatcher', '移入出雏器')], [28, t('Panen DOD', 'Harvest ducklings', '出雏')]];
    const body = ev.map(([d, s]) => { const day = new Date(v + 'T00:00:00Z'); day.setUTCDate(day.getUTCDate() + d - 1); const ymd = day.toISOString().slice(0, 10).replace(/-/g, '');
      return ['BEGIN:VEVENT', `UID:hatch-${v}-${d}@hatch`, `DTSTAMP:${ymd}T000000Z`, `DTSTART;VALUE=DATE:${ymd}`, `SUMMARY:HATCH H${d}: ${s} (${name})`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${s}`, 'TRIGGER:PT7H', 'END:VALARM', 'END:VEVENT'].join('\r\n'); });
    save('hatch-jadwal.ics', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//HATCH//ID', ...body, 'END:VCALENDAR'].join('\r\n'), 'text/calendar');
  };
}

const target = d => d < 25 ? [37.5, 37.8, 55, 60] : [37.0, 37.2, 70, 80];
function chart() {
  const x = d => 30 + (d - 1) * 11, y = v => 130 - (Math.min(39, Math.max(36, v)) - 36) * 40;
  const band = (a, b, lo, hi) => `<rect x="${x(a)}" y="${y(hi)}" width="${x(b) - x(a)}" height="${y(lo) - y(hi)}" fill="var(--ok)" opacity=".25"/>`;
  return `<svg viewBox="0 0 340 145" width="100%" role="img" aria-label="${t('Grafik suhu', 'Temperature chart', '温度图')}">${band(1, 24, 37.5, 37.8)}${band(25, 28, 37, 37.2)}${[36, 37, 38, 39].map(v => `<text x="2" y="${y(v) + 3}" font-size="9" fill="var(--muted)">${v}°</text>`).join('')}<polyline fill="none" stroke="var(--warn)" stroke-width="2" points="${log.map(r => x(r.d) + ',' + y(r.s)).join(' ')}"/>${log.map(r => `<circle cx="${x(r.d)}" cy="${y(r.s)}" r="3" fill="var(--warn)"/>`).join('')}<text x="30" y="143" font-size="9" fill="var(--muted)">H1</text><text x="320" y="143" font-size="9" fill="var(--muted)">H28</text></svg>`;
}
function logbook() {
  const L = [t('Hari', 'Day', '天'), t('Suhu °C', 'Temp °C', '温度 °C'), 'RH %', t('Afkir', 'Culled', '淘汰')];
  const last = log[log.length - 1]; let note = t('Belum ada catatan.', 'No entries yet.', '暂无记录。');
  if (last) { const [a, b, c, d] = target(last.d); const bad = last.s < a || last.s > b || last.h < c || last.h > d;
    note = bad ? `⚠️ ${t('Hari', 'Day', '第')} ${last.d}: ${t('di luar target', 'outside target', '超出目标')} (${a}–${b}°C, RH ${c}–${d}%). <a href="#trouble">${t('Buka diagnosa', 'Open diagnosis', '打开诊断')}</a>` : `✅ ${t('Catatan terakhir sesuai target.', 'Latest entry is on target.', '最新记录达标。')}`; }
  book.innerHTML = `<h3>${t('Logbook harian', 'Daily logbook', '每日记录')}</h3><div class="log-form">${['d', 's', 'h', 'a'].map((k, i) => `<label>${L[i]}<input data-k="${k}" type="number" inputmode="decimal" step="${k === 's' ? '0.1' : '1'}"></label>`).join('')}</div><button class="btn btn-primary" data-do="add">${t('Simpan catatan', 'Save entry', '保存记录')}</button> <button class="btn btn-ghost" data-do="csv">${t('Ekspor CSV', 'Export CSV', '导出 CSV')}</button> <button class="btn btn-ghost" data-do="del">${t('Hapus terakhir', 'Delete last', '删除最后一条')}</button><p role="status">${note}</p>${chart()}<div class="table-wrap"><table><thead><tr>${L.map(l => `<th>${l}</th>`).join('')}</tr></thead><tbody>${log.map(r => `<tr><td>${r.d}</td><td>${r.s}</td><td>${r.h}</td><td>${r.a}</td></tr>`).join('')}</tbody></table></div>`;
}
book.onclick = e => {
  const act = e.target.closest('[data-do]')?.dataset.do; if (!act) return;
  if (act === 'csv') return save('hatch-logbook.csv', 'hari,suhu,rh,afkir\n' + log.map(r => [r.d, r.s, r.h, r.a].join()).join('\n'), 'text/csv');
  if (act === 'del') log.pop();
  else { const el = [...book.querySelectorAll('input')], [d, s, h, a] = el.map(i => +i.value);
    const bad = !Number.isInteger(d) || d < 1 || d > 28 ? 0 : s < 30 || s > 45 ? 1 : h < 1 || h > 100 ? 2 : -1;
    if (bad >= 0) return el[bad].focus();
    log = log.filter(r => r.d !== d).concat({ d, s, h, a }).sort((p, q) => p.d - q.d); }
  store(); logbook();
};

let answer, score = 0, total = 0;
const sim = $('#candling .candling-sim');
function quizUI(on, msg = '') {
  sim.classList.toggle('guess', on);
  const opts = [['h7-clear', t('H-7 Clear', 'Day 7 clear', '第7天 无精')], ['h7-fertile', t('H-7 Fertil', 'Day 7 fertile', '第7天 受精')], ['h14-ok', t('H-14 Sehat', 'Day 14 healthy', '第14天 正常')], ['h14-ring', 'Blood ring'], ['h24-ready', t('H-24 Siap hatcher', 'Day 24 ready', '第24天 可出雏')]];
  game.innerHTML = `<h3>${t('Game: Tebak Candling', 'Game: Guess the candling', '游戏：照蛋猜一猜')}</h3><p role="status">${msg} ${t('Skor', 'Score', '得分')}: ${score}/${total}</p>${on ? opts.map(o => `<button class="btn btn-ghost" data-a="${o[0]}">${o[1]}</button> `).join('') : `<button class="btn btn-primary" data-new>${t('Telur acak', 'Random egg', '随机出题')}</button>`}`;
}
game.onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.a) { total++; const ok = b.dataset.a === answer; if (ok) score++; return quizUI(false, ok ? '✅ ' + t('Benar!', 'Correct!', '答对了！') : '❌ ' + t('Belum tepat, lihat penjelasan di atas.', 'Not quite, see the explanation above.', '不对，请看上方说明。')); }
  const all = document.querySelectorAll('.candle-btn'), pick = all[Math.floor(Math.random() * all.length)];
  answer = pick.dataset.candle; pick.click(); quizUI(true); sim.scrollIntoView({ block: 'start' });
};

// Foto berlisensi terbuka dari Wikimedia Commons
const PHOTOS = [['candling', 'CDC PHIL 10147 – candling, non-fertile egg.jpg', 'CDC', ['Telur ayam infertil', 'Infertile chicken egg', '无精鸡蛋']], ['candling', 'CDC PHIL 10149 – fertilized egg, 11 days old.jpg', 'CDC', ['Telur ayam fertil, 11 hari', 'Fertile chicken egg, day 11', '受精鸡蛋（11天）']], ['ruang', 'Egg incubator.jpg', 'Vyperx1', ['Contoh mesin tetas', 'An egg incubator', '孵化机示例']], ['dod', 'Anas platyrhynchos (Mallard) duckling swimming.jpg', 'PumpkinSky', ['Anak bebek mallard', 'Mallard duckling', '绿头鸭雏鸟']]];
const figs = {};
PHOTOS.forEach(([sec]) => figs[sec] ||= box(sec));
function gallery() {
  Object.entries(figs).forEach(([sec, d]) => d.innerHTML = `<div class="photos">${PHOTOS.filter(p => p[0] === sec).map(([, f, by, c]) => { const n = encodeURIComponent(f.replace(/ /g, '_')); return `<figure><img loading="lazy" src="https://commons.wikimedia.org/wiki/Special:FilePath/${n}?width=640" alt="${t(...c)}"><figcaption>${t(...c)} · <a href="https://commons.wikimedia.org/wiki/File:${n}" target="_blank" rel="noopener">${by}, Wikimedia Commons</a></figcaption></figure>`; }).join('')}</div>${sec === 'candling' ? `<a href="https://www.tiktok.com/search?q=candling%20telur%20bebek" target="_blank" rel="noopener">${t('Cari video candling di TikTok', 'Find candling videos on TikTok', '在TikTok查找照蛋视频')}</a>` : ''}`);
}
const all = () => { calendar(); logbook(); quizUI(false); gallery(); };
new MutationObserver(all).observe(document.documentElement, { attributeFilter: ['lang'] });
all();
})();
