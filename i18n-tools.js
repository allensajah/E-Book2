/* Terjemahan kalkulator & checklist + bantuan layar HP. Format kamus: Indonesia|English|中文 */
(() => {
const DICT = `Bab 08 Modal &amp; Biaya|Chapter 08 Costs|第08章 成本
Preset:|Presets:|预设：
Pesimis (60%)|Pessimistic (60%)|保守 (60%)
Moderat (75%)|Moderate (75%)|适中 (75%)
Optimis (85%)|Optimistic (85%)|乐观 (85%)
Pedaging (Unsexed)|Meat (unsexed)|肉鸭（不分公母）
Petelur (Sexed)|Layer (sexed)|蛋鸭（分公母）
Pedaging|Meat|肉鸭
Petelur|Layer|蛋鸭
Telur masuk mesin (butir)|Eggs set (pcs)|入孵蛋数（枚）
Daya tetas (%)|Hatch rate (%)|孵化率 (%)
Afkir / cacat (%)|Culls / defects (%)|淘汰率 (%)
Harga jual DOD (Rp/ekor)|Duckling price (Rp/head)|雏鸭售价（Rp/只）
Harga DOD Betina (Rp/ekor)|Female duckling price (Rp)|母雏价格 (Rp)
Harga DOD Jantan (Rp/ekor)|Male duckling price (Rp)|公雏价格 (Rp)
Rasio Betina (%)|Female ratio (%)|母雏比例 (%)
Telur infertil terjual (butir)|Infertile eggs sold (pcs)|售出无精蛋（枚）
Harga telur infertil (Rp/butir)|Infertile egg price (Rp)|无精蛋单价 (Rp)
Biaya operasional (Rp)|Operating cost (Rp)|运营成本 (Rp)
Upah operator / batch (Rp)|Operator wage / batch (Rp)|每批人工费 (Rp)
Isi 0 jika belum menggaji diri|Enter 0 if you don't pay yourself yet|暂不给自己发工资请填0
Total investasi awal / mesin + backup + alat (Rp)|Initial investment: machine, backup, tools (Rp)|初始投资：机器、备用电源、工具 (Rp)
Estimasi Laba Bersih / Batch|Estimated net profit / batch|每批预计净利润
Margin|Margin|利润率
DOD Menetas|Hatched|出雏数
Layak Jual Grade A|Saleable Grade A|可售A级
Total Pendapatan|Total revenue|总收入
HPP / DOD Layak Jual|Cost per saleable duckling|每只可售雏成本
BEP Unit (Tanpa Infertil)|Break-even (no infertile)|保本量（不含无精蛋）
BEP Unit (Dgn Infertil)|Break-even (with infertile)|保本量（含无精蛋）
Payback Period|Payback period|回本周期
Est. ROI Tahunan (12 batch)|Est. yearly ROI (12 batches)|预计年回报率（12批）
Belum balik modal|Not yet paid back|尚未回本
Negatif|Negative|负值
+ Simpan Skenario ke Tabel Banding|+ Save scenario to compare|+ 保存方案对比
Bersihkan Perbandingan|Clear comparison|清空对比
Perbandingan Biaya vs Pendapatan|Cost vs revenue|成本与收入对比
Sensitivitas Laba terhadap Daya Tetas (55%–90%)|Profit sensitivity to hatch rate (55%–90%)|利润对孵化率的敏感性 (55%–90%)
Tabel Perbandingan Skenario Tersimpan|Saved scenarios|已保存方案
Label|Label|名称
Segmen|Segment|类型
Tetas|Hatch|孵化率
Layak Jual|Saleable|可售
Pendapatan|Revenue|收入
Laba|Profit|利润
Rugi|Loss|亏损
Payback|Payback|回本
Biaya|Cost|成本
Omzet|Revenue|营业额
Skenario ini masih rugi. Evaluasi ulang daya tetas, harga telur tetas, harga jual DOD, atau efisiensi biaya operasional.|This scenario loses money. Review hatch rate, egg price, duckling price or operating costs.|该方案亏损。请重新评估孵化率、种蛋价格、雏鸭售价或运营成本。
Tipis namun positif. Jika terjadi gagal panen ringan atau kenaikan harga telur, margin langsung tergerus.|Thin but positive. A weak hatch or dearer eggs would quickly erode the margin.|利润微薄但为正。孵化稍差或蛋价上涨就会侵蚀利润。
Skenario ditambahkan ke tabel perbandingan|Scenario added|方案已添加
Tabel perbandingan dibersihkan|Comparison cleared|对比表已清空
Semua|All|全部
Belum|To do|未完成
Selesai|Done|已完成
Reset|Reset|重置
← Kalender Batch|← Batch calendar|← 批次日历
Tidak ada tugas pada filter ini.|No tasks in this filter.|此筛选下没有任务。
Checklist direset ke 0%|Checklist reset to 0%|清单已重置
Fase 1 · Pra-Setting & Persiapan|Phase 1 · Preparation|阶段1 · 入孵前准备
Fase 2 · Setter & Candling (Hari 1–24)|Phase 2 · Setter & candling (days 1–24)|阶段2 · 孵化与照蛋（第1–24天）
Fase 3 · Hatcher & Grading (Hari 25–28)|Phase 3 · Hatcher & grading (days 25–28)|阶段3 · 出雏与分级（第25–28天）
Fase 4 · Pengiriman & Evaluasi Bisnis|Phase 4 · Delivery & review|阶段4 · 发货与经营复盘
Cek ruangan 25–28°C, ventilasi segar, dan bebas tikus/serangga.|Check room is 25–28°C, ventilated, free of rats and insects.|检查室温25–28°C、通风良好、无鼠虫。
Cuci rak mesin dengan deterjen, semprot desinfektan, keringkan.|Wash trays with detergent, disinfect and dry.|用清洁剂清洗蛋架，消毒并晾干。
Kalibrasi mesin kosong minimal 24 jam + validasi termometer presisi.|Run the empty machine 24+ hours and verify with a precision thermometer.|空机运行至少24小时，并用精密温度计校验。
Cek backup daya (inverter/aki penuh atau genset siap pakai).|Check backup power (charged inverter/battery or generator).|检查备用电源（逆变器/蓄电池充满或发电机待命）。
Seleksi bobot telur seragam 60–75 g, kerabang mulus bebas retak.|Select uniform 60–75 g eggs with smooth, uncracked shells.|挑选60–75克、蛋壳光滑无裂纹的种蛋。
Pre-heating telur 4–6 jam di suhu ruang sebelum masuk mesin.|Let eggs sit at room temperature 4–6 hours before setting.|入孵前在室温下预温4–6小时。
Hari 1: catat tanggal setting, suhu (37,5–37,8°C), dan RH (55–60%).|Day 1: record set date, temperature (37.5–37.8°C) and RH (55–60%).|第1天：记录入孵日期、温度(37.5–37.8°C)和湿度(55–60%)。
Hari 2–6: pastikan motor pemutar otomatis bekerja tiap 3–4 jam.|Days 2–6: confirm auto-turner runs every 3–4 hours.|第2–6天：确认自动翻蛋每3–4小时运行。
Hari 7: candling pertama; pisahkan telur clear untuk dijual cepat.|Day 7: first candling; pull clear eggs and sell quickly.|第7天：首次照蛋；挑出无精蛋尽快出售。
Hari 7–24: lakukan cooling 15–30 menit/hari + misting tipis air hangat.|Days 7–24: cool 15–30 min daily and mist lightly with warm water.|第7–24天：每天凉蛋15–30分钟并喷少量温水。
Hari 14: candling kedua; buang blood ring dalam kantong tertutup.|Day 14: second candling; bag and discard blood rings.|第14天：二次照蛋；血环蛋装袋封口丢弃。
Hari 14: hubungi buyer & buka pre-order dengan DP 20–30%.|Day 14: contact buyers and open pre-orders with 20–30% deposit.|第14天：联系买家，收20–30%定金开放预订。
Hari 18–21: cek kebersihan baki air & kondisi air cell.|Days 18–21: check water tray hygiene and air cells.|第18–21天：检查水盘卫生和气室状况。
Hari 24: candling akhir; pastikan kantung udara miring jelas.|Day 24: final candling; air cell should be clearly slanted.|第24天：末次照蛋；气室应明显倾斜。
Hari 25: lapisi baki hatcher dengan alas antiselip.|Day 25: line hatcher trays with non-slip liner.|第25天：出雏盘铺防滑垫。
Hari 25: stop turning, set suhu 37,0–37,2°C & RH 70–80%.|Day 25: stop turning; set 37.0–37.2°C and RH 70–80%.|第25天：停止翻蛋；温度37.0–37.2°C，湿度70–80%。
Hari 26–27: jaga pintu mesin rapat (jangan sering dibuka).|Days 26–27: keep the door shut.|第26–27天：保持机门关闭。
Hari 28: biarkan bulu kering 80–90% sebelum panen DOD.|Day 28: let down dry 80–90% before collecting.|第28天：绒毛干燥80–90%后再取雏。
Lakukan grading Grade A & vent sexing (khusus segmen petelur).|Grade A sorting and vent sexing (layer market only).|A级分选与翻肛鉴别（仅蛋鸭）。
Kemas boks berventilasi & kirim DOD <48 jam pasca-tetas.|Pack in ventilated boxes and ship within 48 hours.|用透气箱包装，出雏后48小时内发运。
Konfirmasi pelunasan, foto/video kondisi DOD saat serah terima.|Confirm final payment; photo/video ducklings at handover.|确认尾款；交接时拍照/录像。
Catat daya tetas riil, afkir, omzet, HPP & evaluasi pemasok telur.|Record hatch rate, culls, revenue, unit cost; review supplier.|记录实际孵化率、淘汰、营业额、成本并评估供应商。
Berapa lama mesin tetas sebaiknya dinyalakan kosong untuk kalibrasi sebelum telur masuk?|How long should an empty incubator run for calibration before setting eggs?|入孵前，空机校准应运行多久？
2 jam cukup asal panas|2 hours is enough if hot|热了运行2小时即可
12 jam semalaman|12 hours overnight|过夜12小时
Minimal 24 jam & dibanding termometer presisi|At least 24 hours, checked against a precision thermometer|至少24小时，并与精密温度计对比
48 jam dengan wadah air penuh|48 hours with full water trays|装满水盘运行48小时
Kalibrasi kosong minimal 24 jam dengan termometer pembanding mencegah selisih suhu 0,5°C yang bisa merusak embrio.|A 24-hour empty run with a reference thermometer prevents a 0.5°C gap that can damage embryos.|用参照温度计空机运行至少24小时，可避免0.5°C偏差损伤胚胎。
Telur bebek yang baru tiba dari pemasok sebaiknya diapakan sebelum masuk mesin?|What should you do with duck eggs just arrived from a supplier?|刚从供应商运到的鸭蛋，入孵前应如何处理？
Direndam air hangat agar bersih|Soak in warm water to clean|用温水浸泡清洗
Disimpan terbalik ujung lancip di atas|Store pointed end up|尖端朝上存放
Dibersihkan kering & pre-heating 4–6 jam|Dry-clean and pre-warm 4–6 hours|干式清洁并预温4–6小时
Langsung dimasukkan ke mesin panas 38°C|Put straight into a 38°C incubator|直接放入38°C孵化机
Merendam telur merusak kutikula pelindung. Pre-heating 4–6 jam mencegah thermal shock dan pengembunan.|Soaking damages the protective cuticle. Pre-warming prevents thermal shock and condensation.|浸泡会破坏蛋壳保护膜。预温4–6小时可防止温差应激和结露。
Pada candling hari ke-14 kamu melihat lingkaran merah pekat tanpa gerak embrio. Apa itu & tindakannya?|At day-14 candling you see a dark red ring and no movement. What is it and what do you do?|第14天照蛋看到深红色血环且无胎动，这是什么？应怎么办？
Embrio sehat, lanjutkan pendinginan|Healthy embryo, keep cooling|健康胚胎，继续凉蛋
Blood ring (mati dini) — segera pisahkan & buang|Blood ring (early death): remove and discard|血环（早期死胚）——立即挑出丢弃
Clear (infertil) — jual jadi telur asin|Clear (infertile): sell for salted eggs|无精蛋——做咸蛋出售
Siap pindah ke baki hatcher besok|Ready for the hatcher tomorrow|明天即可移入出雏盘
Blood ring adalah embrio mati dini. Jika dibiarkan di mesin, telur dapat membusuk, bocor, bahkan meledak dan mencemari batch.|A blood ring is an early-dead embryo. Left inside, it can rot, leak or burst and contaminate the batch.|血环是早期死亡的胚胎，留在机内会腐败、渗漏甚至爆裂，污染整批。
Apa aturan paling kritis pada fase hatcher (hari ke-25 sampai 28)?|What is the most critical rule in the hatcher phase (days 25–28)?|出雏阶段（第25–28天）最关键的规则是什么？
Terus putar telur tiap 2 jam|Keep turning every 2 hours|继续每2小时翻蛋
Turunkan RH ke 40% agar cepat kering|Lower RH to 40% to dry faster|湿度降到40%以便快干
Stop turning, suhu 37,0–37,2°C, RH 70–80%, tutup rapat|Stop turning, 37.0–37.2°C, RH 70–80%, keep closed|停止翻蛋，37.0–37.2°C，湿度70–80%，关紧机门
Buka pintu tiap 3 jam untuk cek pipping|Open every 3 hours to check pipping|每3小时开门查看啄壳
Membuka pintu di fase hatcher bikin RH anjlok seketika dan selaput mengering, memicu DOD mati di cangkang.|Opening the door drops RH instantly and dries the membrane, causing dead-in-shell.|开门会使湿度骤降、壳膜变干，导致胚胎死在壳内。
Studi kasus: Banyak DOD menetas terlalu cepat (hari ke-25) dengan kondisi pusar basah. Dugaan paling kuat?|Case: many ducklings hatch early (day 25) with wet navels. Most likely cause?|案例：许多雏鸭提前（第25天）出壳且脐部潮湿，最可能的原因是？
Suhu rata-rata mesin terlalu tinggi|Average temperature too high|机内平均温度过高
Alas baki hatcher terlalu licin|Hatcher liner too slippery|出雏盘垫太滑
Rasio pejantan di kandang indukan kurang|Too few drakes in the breeder pen|种鸭群公鸭太少
Misting dilakukan pakai air hangat|Misting with warm water|用温水喷雾
Suhu rata-rata terlalu tinggi mempercepat waktu tetas namun membuat penyerapan kuning telur belum sempurna (pusar basah).|High average temperature speeds hatching before the yolk is fully absorbed.|平均温度过高会使出雏提前，卵黄尚未完全吸收（脐部潮湿）。
Apa fungsi alas bertekstur / antiselip pada lantai baki hatcher?|What is the non-slip liner in hatcher trays for?|出雏盘上的防滑垫有什么作用？
Mempercepat proses pengeringan bulu|Dries down faster|加快绒毛干燥
Mencegah kaki DOD pengkor / mengangkang|Prevents splayed legs|防止雏鸭劈腿
Menahan bau limbah cangkang|Holds shell odour|阻挡蛋壳异味
Menjaga telur tidak terguncang saat diputar|Stops eggs shaking while turning|防止翻蛋时震动
Lantai baki licin membuat kaki anak bebek baru menetas tidak memiliki pijakan sehingga rentan spraddle leg (pengkor).|A slippery floor gives new ducklings no grip, so they are prone to spraddle leg.|底面光滑使刚出壳的雏鸭无法站稳，容易劈腿。
Kapan waktu terbaik membuka pre-order dan mengunci DP 20–30%?|When is the best time to open pre-orders with a 20–30% deposit?|何时开放预订并收取20–30%定金最合适？
Sebelum beli mesin tetas|Before buying the incubator|买孵化机之前
Hari ke-1 sebelum candling|Day 1, before candling|第1天照蛋之前
Sekitar hari ke-14 setelah candling kedua|Around day 14, after the second candling|第14天左右，二次照蛋之后
Hari ke-29 setelah semua DOD terjual|Day 29, after all ducklings are sold|第29天雏鸭全部售完后
Setelah candling kedua (hari ke-14), jumlah embrio hidup sudah jauh lebih terprediksi sehingga kuota pre-order realistis.|After day 14 the number of live embryos is predictable, so the quota is realistic.|二次照蛋后活胚数量更可预测，预订名额更切合实际。
Hitungan cepat: Biaya operasional + upah Rp4.000.000, telur masuk 1.000, daya tetas 75% (750 menetas), afkir 4% (720 layak jual). Berapa HPP per DOD layak jual?|Quick maths: operating cost + wages Rp4,000,000, 1,000 eggs, 75% hatch (750), 4% culls (720 saleable). Cost per saleable duckling?|速算：运营成本加工资Rp4,000,000，入孵1,000枚，孵化率75%（750只），淘汰4%（可售720只）。每只可售雏成本？
HPP per DOD layak jual = Rp4.000.000 ÷ 720 ekor = Rp5.556. Menghitung HPP dari unit layak jual (bukan sekadar menetas) lebih akurat untuk menentukan harga!|Rp4,000,000 ÷ 720 = Rp5,556. Use saleable units, not just hatched ones, to set your price.|Rp4,000,000 ÷ 720 = Rp5,556。按可售数量计算成本，定价更准确。
Selesai!|Finished!|完成！
Lihat Hasil Akhir →|See results →|查看结果 →
Soal Berikutnya →|Next question →|下一题 →
Pilih satu jawaban terbaik.|Pick the best answer.|请选择最佳答案。
Ingin menguji ulang?|Want to try again?|想再测一次吗？
Ulangi Quiz|Retake quiz|重新测验
Siap Eksekusi Batch Pertama!|Ready for your first batch!|可以开始第一批了！
Fondasi Solid — Review Ulang Bagian Terlewat|Solid base: review what you missed|基础扎实，复习遗漏部分
Coba Baca Lagi Bab 02–09 Ya!|Reread chapters 02–09!|请重读第02–09章！
Gunakan Kalkulator Bisnis Pro dan Checklist 22 Tugas saat kamu mulai menjalankan batch pertamamu.|Use the calculator and checklist when you run your first batch.|开始第一批时，请使用计算器和清单。`;
const map = new Map(DICT.split('\n').map(l => { const [id, en, zh] = l.replace('&amp;', '&').split('|'); return [id, { en, zh }]; }));
const RE = [
 [/^Soal (\d+) dari (\d+)$/, 'Question $1 of $2', '第 $1 题，共 $2 题'],
 [/^Skor: (\d+)$/, 'Score: $1', '得分：$1'],
 [/^Skor Akhir: (.*)$/, 'Final score: $1', '最终得分：$1'],
 [/^(\d+) dari (\d+) tugas selesai \((\d+)%\)$/, '$1 of $2 tasks done ($3%)', '已完成 $1/$2 项 ($3%)'],
 [/^([\d.]+) ekor$/, '$1 head', '$1 只'],
 [/^([\d,]+) batch \(~([\d,]+) bln\)$/, '$1 batches (~$2 mo)', '$1 批（约$2个月）'],
 [/^([\d,]+) batch$/, '$1 batches', '$1 批'],
 [/^([\d.]+) jt$/, '$1 M', '$1 百万'],
 [/^Skenario #(\d+)$/, 'Scenario #$1', '方案 #$1'],
 [/^Sehat! Dengan daya tetas ([\d.]+)%.*margin ([\d.]+)%.*$/, 'Healthy! At a $1% hatch rate, margin could reach $2% per batch (after your costs and wages).', '状况良好！孵化率$1%时，每批利润率可达$2%（已扣除成本和工资）。'],
 [/^Preset \w+ \((\d+)% tetas\) diterapkan$/, 'Preset applied ($1% hatch)', '已应用预设（孵化率$1%）']];
const lang = () => document.documentElement.lang.slice(0, 2);
const state = new WeakMap();
function one(n) {
  if (n.parentElement.closest('.section-head, .sec-pager')) return;
  let s = state.get(n);
  if (!s || s.out !== n.nodeValue) s = { src: n.nodeValue };
  const key = s.src.trim(), L = lang();
  let t = map.get(key)?.[L];
  if (!t && L !== 'id') { const r = RE.find(r => r[0].test(key)); if (r) t = key.replace(r[0], r[L === 'en' ? 1 : 2]); }
  const f = key.match(/^(Benar!|Kurang tepat\.) (.*)$/);
  if (f && L !== 'id' && map.has(f[2])) t = { en: ['Correct! ', 'Not quite. '], zh: ['回答正确！', '不太对。'] }[L][f[1] === 'Benar!' ? 0 : 1] + map.get(f[2])[L];
  s.out = t ? s.src.replace(key, () => t) : s.src;
  state.set(n, s);
  if (n.nodeValue !== s.out) n.nodeValue = s.out;
}
const roots = ['#simulasi', '#checklist', '#toast', '#quiz'].map(q => document.querySelector(q));
const run = () => roots.forEach(root => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while (w.nextNode()) one(w.currentNode); });
const obs = new MutationObserver(run);
roots.forEach(r => obs.observe(r, { childList: true, subtree: true, characterData: true }));
new MutationObserver(run).observe(document.documentElement, { attributeFilter: ['lang'] });
run();

// HP: keyboard angka + ringkasan laba tetap terlihat saat mengisi kalkulator
const calc = document.querySelector('#simulasi'), live = document.createElement('div');
live.id = 'liveProfit'; live.hidden = true; document.body.append(live);
const show = () => { live.textContent = document.querySelector('.calc-hero-kpi small').textContent + ': ' + document.querySelector('#rProfit').textContent; };
calc.querySelectorAll('input[type=number]').forEach(i => i.inputMode = 'numeric');
calc.addEventListener('focusin', e => { if (e.target.matches('input')) { show(); live.hidden = false; } });
calc.addEventListener('focusout', () => { live.hidden = true; });
calc.addEventListener('input', show);
})();
