
(() => {
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
  const fmtRp = n => (n < 0 ? '-Rp ' : 'Rp ') + Math.round(Math.abs(n)).toLocaleString('id-ID');
  const fmtNum = n => Math.round(n).toLocaleString('id-ID');

  // Toast helper
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  // ===== 1. THREE-MODE THEME SWITCHER =====
  const THEME_KEY = 'hatch_theme_v2';
  function applyTheme(theme) {
    const valid = ['cerah', 'biasa', 'gelap'].includes(theme) ? theme : 'biasa';
    document.documentElement.setAttribute('data-theme', valid);
    $$('[data-set-theme]').forEach(btn => btn.classList.toggle('active', btn.dataset.setTheme === valid));
    try { localStorage.setItem(THEME_KEY, valid); } catch {}
  }
  const savedTheme = (() => { try { return localStorage.getItem(THEME_KEY); } catch { return null; } })();
  applyTheme(savedTheme || 'biasa');
  $$('[data-set-theme]').forEach(btn => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.setTheme);
      const labels = { cerah: 'Mode Cerah aktif', biasa: 'Mode Biasa aktif', gelap: 'Mode Gelap aktif (nyaman saat candling)' };
      toast(labels[btn.dataset.setTheme]);
    });
  });

  // ===== 2. MOBILE DRAWER, READING PROGRESS & SCROLLSPY =====
  const sidebar = $('#sidebar');
  const backdrop = $('#backdrop');
  const openDrawer = () => { sidebar.classList.add('open'); backdrop.classList.add('open'); };
  const closeDrawer = () => { sidebar.classList.remove('open'); backdrop.classList.remove('open'); };
  $('#menuBtn').addEventListener('click', openDrawer);
  $('#sidebarClose').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  $$('.nav-link').forEach(a => a.addEventListener('click', () => { if (window.innerWidth <= 900) closeDrawer(); }));

  function updateReadProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    $('#readProgress').style.width = pct.toFixed(1) + '%';
  }
  window.addEventListener('scroll', updateReadProgress, { passive: true });
  updateReadProgress();

  const sections = $$('main section[id]');
  const navLinks = $$('.nav-link');
  const activeLabel = $('#activeSectionLabel');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(l => {
          const isMatch = l.getAttribute('href') === '#' + id;
          l.classList.toggle('active', isMatch);
          if (isMatch && activeLabel) activeLabel.textContent = l.textContent.replace(/^(\d+|✦|K|✓|\?|i)\s*/, '').trim();
        });
      }
    });
  }, { rootMargin: '-25% 0px -65% 0px', threshold: 0 });
  sections.forEach(s => spy.observe(s));

  // ===== 3. GENERIC TABS =====
  $$('.tabs[data-tabgroup]').forEach(group => {
    const name = group.dataset.tabgroup;
    $$('.tab-btn', group).forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.tab-btn', group).forEach(b => b.classList.toggle('active', b === btn));
        $$(`.tab-panel[data-tabgroup="${name}"]`).forEach(p => p.classList.toggle('active', p.dataset.panel === btn.dataset.tab));
      });
    });
  });

  // ===== 4. EGG ANATOMY INTERACTIVE (BAB 3) =====
  const anatomyNotes = {
    air: '<strong>Posisi Ujung Tumpul:</strong> Kantung udara berada di ujung tumpul telur. Jika telur ditaruh terbalik (ujung lancip di atas), posisi embrio berisiko sungsang sehingga sulit mematuk cangkang di hari ke-27.',
    weight: '<strong>Bobot Ideal 60–75 gram:</strong> Telur terlalu kecil menghasilkan DOD mini yang kalah bersaing di kandang; telur jumbo sering bermasalah karena ruang udara atau kuning telur ganda (double yolk).',
    shell: '<strong>Cek Kerabang &amp; Retak Rambut:</strong> Telur dengan retak halus tidak boleh masuk mesin karena bakteri mudah menembus dan menyebabkan telur meledak/membusuk di hari ke-14.',
    age: '<strong>Umur Simpan Maksimal 5–7 Hari:</strong> Simpan pada suhu sejuk 18–22°C. Setiap tambahan hari di atas hari ke-7 biasanya menurunkan daya tetas secara bertahap.',
    preheat: '<strong>Pre-heating 4–6 Jam:</strong> Diamkan telur di suhu ruang penetasan sebelum masuk mesin agar tidak mengalami <em>thermal shock</em> dan berembun. Jangan merendam telur karena merusak lapisan pelindung kutikula.'
  };
  $$('.anatomy-item').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.anatomy-item').forEach(b => b.classList.toggle('active', b === btn));
      const ring = $('#anat-ring');
      ring.setAttribute('cx', btn.dataset.cx);
      ring.setAttribute('cy', btn.dataset.cy);
      ring.setAttribute('r', btn.dataset.r);
      $('#anat-crack').setAttribute('opacity', btn.dataset.anat === 'shell' ? '1' : '0.2');
      $('#anatomyNote').innerHTML = anatomyNotes[btn.dataset.anat];
    });
  });

  // ===== 5. TIMELINE 28 HARI INTERAKTIF (BAB 4) =====
  const phases = [
    { d: 'H 01–06', s: 'Setter Awal', title: 'Hari 1–6 · Adaptasi & Pembentukan Awal', fase: 'Setter', temp: '37,5–37,8°C', rh: '55–60%', turn: '3–6× / hari', points: ['Jaga pintu mesin tertutup rapat; suhu dan RH harus sangat stabil.', 'Pastikan rak ayun/roller bergerak otomatis tiap 3–4 jam tanpa tersendat.', 'Catat suhu termometer pembanding pagi dan malam di logbook.'] },
    { d: 'H 07', s: 'Candling 1', title: 'Hari 7 · Candling Pertama & Mulai Cooling', fase: 'Setter', temp: '37,5–37,8°C', rh: '55–60%', turn: '3–6× / hari', points: ['Lakukan peneropongan di ruang gelap; pisahkan telur clear (infertil).', 'Telur clear hari ke-7 dapat dijual cepat sebagai bahan telur asin/konsumsi.', 'Mulai rutinitas cooling 15–30 menit/hari + misting tipis air hangat.'] },
    { d: 'H 08–13', s: 'Pertumbuhan', title: 'Hari 8–13 · Cooling Rutin & Kontrol RH', fase: 'Setter', temp: '37,5–37,8°C', rh: '55–60%', turn: '3–6× / hari', points: ['Pantau penyusutan air cell agar tidak terlalu kecil (tanda RH terlalu tinggi).', 'Jaga ventilasi ruangan tetap segar—embrio mulai butuh oksigen lebih tinggi.', 'Semprot air hangat tipis setelah cooling selesai sebelum pintu ditutup.'] },
    { d: 'H 14', s: 'Candling 2', title: 'Hari 14 · Candling Kedua & Buka Pre-Order!', fase: 'Setter', temp: '37,5–37,8°C', rh: '55–60%', turn: '3–6× / hari', points: ['Keluarkan telur blood ring (embrio mati dini) agar tidak busuk/meledak.', 'Hitung sisa telur hidup sebagai dasar prediksi hasil panen DOD.', 'Mulai kontak buyer & buka pre-order dengan DP minimal 20–30%.'] },
    { d: 'H 15–20', s: 'Penguatan', title: 'Hari 15–20 · Cooling Stabil & Kebersihan', fase: 'Setter', temp: '37,5–37,8°C', rh: '55–60%', turn: '3–6× / hari', points: ['Lanjutkan cooling 15–30 menit/hari (telur makin hangat karena metabolisme embrio).', 'Pastikan baki air bersih bebas lumut; isi dengan air bersih hangat.', 'Siapkan boks DOD, alas antiselip hatcher, dan konfirmasi jadwal kirim ke buyer.'] },
    { d: 'H 21–23', s: 'Pra-Akhir', title: 'Hari 21–23 · Evaluasi Air Cell & Ventilasi', fase: 'Setter', temp: '37,5–37,8°C', rh: '55–60%', turn: '3–6× / hari', points: ['Cek kestabilan suhu—kelebihan panas fase akhir meningkatkan risiko pusar basah.', 'Pastikan inverter/aki backup terisi penuh untuk mengamankan fase kritis hatcher.', 'Periksa baki tetas (hatcher) sudah disanitasi dan diberi alas bertekstur/antiselip.'] },
    { d: 'H 24', s: 'Candling Akhir', title: 'Hari 24 · Candling Akhir Sebelum Transfer', fase: 'Akhir Setter', temp: '37,5–37,8°C', rh: '55–60%', turn: 'Hari terakhir', points: ['Telur hidup akan tampak gelap terisi penuh dengan kantung udara miring jelas.', 'Buang telur yang berhenti berkembang atau berbau tidak sedap.', 'Finalisasi estimasi jumlah DOD dengan buyer yang sudah DP.'] },
    { d: 'H 25', s: 'Lockdown', title: 'Hari 25 · Pindah Hatcher & Stop Turning', fase: 'Hatcher', temp: '37,0–37,2°C', rh: '70–80%', turn: 'HENTIKAN', points: ['Pindahkan telur datar ke baki tetas beralas antiselip.', 'Matikan motor pemutar (turning) dan naikkan RH ke 70–80%.', 'Turunkan suhu sedikit ke 37,0–37,2°C lalu tutup rapat pintu mesin.'] },
    { d: 'H 26–28', s: 'Panen DOD', title: 'Hari 26–28 · Pipping hingga Panen Grade A', fase: 'Hatcher', temp: '37,0–37,2°C', rh: '70–80%', turn: 'HENTIKAN', points: ['Hari 26–27: JANGAN membuka pintu mesin agar RH tidak anjlok & selaput tak mengering.', 'Hari 28: biarkan DOD di mesin sampai bulu kering 80–90% (±6–12 jam pasca-tetas).', 'Lakukan grading Grade A, vent sexing (jika petelur), dan kirim <48 jam.'] }
  ];
  const pStrip = $('#phaseStrip');
  const pDetail = $('#phaseDetail');
  function renderPhase(idx) {
    const p = phases[idx];
    $$('.phase-btn', pStrip).forEach((b, i) => b.classList.toggle('active', i === idx));
    pDetail.innerHTML = `
      <div class="phase-detail-main">
        <h3 style="font-size:18px;">${p.title}</h3>
        <span class="tag ${p.fase === 'Hatcher' ? 'info' : ''}">${p.fase}</span>
      </div>
      <div class="phase-metric"><small>Suhu Ideal</small><strong>${p.temp}</strong></div>
      <div class="phase-metric"><small>Kelembapan RH</small><strong>${p.rh}</strong></div>
      <div class="phase-metric"><small>Pemutaran</small><strong>${p.turn}</strong></div>
      <div class="phase-metric"><small>Jadwal</small><strong>${p.d}</strong></div>
      <div class="phase-detail-text"><ul>${p.points.map(t => `<li>${t}</li>`).join('')}</ul></div>
    `;
  }
  phases.forEach((p, i) => {
    const b = document.createElement('button');
    b.className = 'phase-btn';
    b.innerHTML = `<strong>${p.d}</strong><small>${p.s}</small>`;
    b.addEventListener('click', () => renderPhase(i));
    pStrip.appendChild(b);
  });
  renderPhase(0);

  // ===== 6. CANDLING SIMULATOR (BAB 5) =====
  const candleData = {
    'h7-clear': {
      badge: 'HARI 7 · INFERTIL',
      grad: 'url(#eggGlowClear)',
      airD: 'M74 64 Q120 76 166 64 L166 28 L74 28 Z',
      pattern: `<circle cx="120" cy="148" r="34" fill="#ffe17d" opacity="0.45"/>`,
      title: 'Clear / Infertil (Telur Kosong)',
      desc: 'Seluruh isi telur tampak terang jernih kekuningan tanpa titik gelap embrio atau jaringan pembuluh darah halus.',
      action: '<strong>Tindakan Wajib:</strong> Pisahkan dari mesin hari ke-7. Telur <em>clear</em> umumnya masih layak dijual cepat sebagai telur konsumsi atau bahan telur asin sebelum membusuk.'
    },
    'h7-fertile': {
      badge: 'HARI 7 · FERTIL SEHAT',
      grad: 'url(#eggGlowFertile)',
      airD: 'M74 64 Q120 76 166 64 L166 28 L74 28 Z',
      pattern: `
        <g stroke="#5e0d08" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.88">
          <path d="M122 134 C104 128, 92 118, 78 122"/>
          <path d="M122 134 C140 124, 152 116, 168 124"/>
          <path d="M122 134 C102 146, 86 156, 72 172"/>
          <path d="M122 134 C144 148, 156 162, 166 184"/>
          <path d="M122 134 C118 156, 110 176, 102 198"/>
          <path d="M122 134 C132 152, 138 174, 140 198"/>
          <path d="M104 128 C98 110, 94 102, 92 94"/>
          <path d="M142 124 C148 106, 152 98, 154 92"/>
        </g>
        <circle cx="122" cy="134" r="9" fill="#2b0704"/>
        <circle cx="124" cy="132" r="2.5" fill="#8f2414"/>`,
      title: 'Fertil Normal (Pola Jaring Laba-laba)',
      desc: 'Terlihat satu titik gelap embrio dengan serabut pembuluh darah halus menyebar seperti jaring laba-laba. Embrio hidup kadang tampak bergerak tipis.',
      action: '<strong>Tindakan:</strong> Pertahankan di mesin! Tandai di logbook dan mulai rutinitas <em>cooling</em> 15–30 menit/hari + <em>misting</em> tipis.'
    },
    'h14-ok': {
      badge: 'HARI 14 · EMBRIO SEHAT',
      grad: 'url(#eggGlowFertile)',
      airD: 'M64 78 Q120 96 176 78 L176 28 L64 28 Z',
      pattern: `
        <ellipse cx="120" cy="156" rx="46" ry="54" fill="#2e0905" opacity="0.72"/>
        <g stroke="#3d0805" stroke-width="2.2" fill="none" opacity="0.85">
          <path d="M84 118 Q106 96 126 106"/>
          <path d="M158 116 Q138 96 118 104"/>
          <path d="M74 162 Q64 140 78 116"/>
          <path d="M168 164 Q176 140 162 118"/>
        </g>`,
      title: 'Embrio Sehat Hari ke-14',
      desc: 'Lebih dari separuh telur tampak gelap oleh tubuh embrio yang berkembang pesat, dikelilingi pembuluh darah kuat. Kantung udara membesar proporsional di ujung tumpul.',
      action: '<strong>Tindakan:</strong> Hitung total telur sehat hari ke-14 — ini angka dasar paling akurat untuk membuka <strong>pre-order &amp; DP 20–30%</strong> ke buyer!'
    },
    'h14-ring': {
      badge: 'HARI 14 · MATI DINI',
      grad: 'url(#eggGlowClear)',
      airD: 'M68 70 Q120 82 172 70 L172 28 L68 28 Z',
      pattern: `
        <ellipse cx="120" cy="148" rx="48" ry="38" fill="none" stroke="#8a1414" stroke-width="5.5" opacity="0.9"/>
        <circle cx="102" cy="146" r="5" fill="#4f0b0b"/>
        <circle cx="144" cy="160" r="3" fill="#4f0b0b" opacity="0.6"/>`,
      title: 'Blood Ring (Cincin Darah — Mati Dini)',
      desc: 'Pembuluh darah putus dan menggumpal membentuk lingkaran merah gelap tanpa pergerakan embrio. Biasanya dipicu suhu berlebih, tidak pre-heating, atau kontaminasi bakteri.',
      action: '<strong>Tindakan Wajib:</strong> Segera pisahkan dan buang di kantong tertutup! Telur <em>blood ring</em> bisa membusuk, mengeluarkan gas, dan meledak mencemari seluruh mesin.'
    },
    'h24-ready': {
      badge: 'HARI 24 · SIAP HATCHER',
      grad: 'url(#eggGlowDark)',
      airD: 'M56 88 Q112 118 184 72 L184 28 L56 28 Z',
      pattern: `
        <path d="M52 94 Q112 124 188 78 L188 232 L52 232 Z" fill="#120907" opacity="0.93"/>
        <path d="M76 92 Q108 106 138 88" stroke="#ffe1a0" stroke-width="2" fill="none" opacity="0.7"/>`,
      title: 'Penuh &amp; Kantung Udara Miring',
      desc: 'Hampir seluruh badan telur gelap padat terisi tubuh bebek. Kantung udara di ujung tumpul tampak besar dan sedikit miring (<em>draw-down</em>)—tanda paruh siap menembus selaput udara.',
      action: '<strong>Tindakan:</strong> Siap dipindahkan ke baki <em>hatcher</em> pada Hari ke-25! Hentikan pemutaran, turunkan suhu ke 37,0–37,2°C, dan naikkan RH ke 70–80%.'
    }
  };
  function renderCandle(key) {
    const d = candleData[key];
    $$('.candle-btn').forEach(b => b.classList.toggle('active', b.dataset.candle === key));
    $('#candleBadge').textContent = d.badge;
    $('#cEggBody').setAttribute('fill', d.grad);
    $('#cAirCell').setAttribute('d', d.airD);
    $('#cPattern').innerHTML = d.pattern;
    $('#candleTitle').innerHTML = d.title;
    $('#candleDesc').innerHTML = d.desc;
    $('#candleAction').innerHTML = d.action;
  }
  $$('.candle-btn').forEach(b => b.addEventListener('click', () => renderCandle(b.dataset.candle)));
  renderCandle('h7-clear');

  // ===== 7. TROUBLESHOOTER INTERAKTIF (BAB 7) =====
  const symptoms = [
    { id: 'clear', label: 'Banyak telur clear (infertil)', meta: 'TERDETEKSI H-7', urgency: 'Tinggi · Hulu', uClass: 'warn', causes: ['Rasio pejantan di kandang indukan kurang ideal.', 'Telur disimpan >7 hari sebelum masuk mesin.', 'Telur terguncang keras saat pengiriman dari pemasok.'], fixes: ['Pisahkan segera & jual cepat sebagai telur konsumsi/asin.', 'Lakukan audit pemasok atau ganti supplier untuk batch berikutnya.', 'Minta kemasan tray kokoh & peredam guncangan, serta catat tanggal panen.'] },
    { id: 'ring', label: 'Blood ring (cincin darah)', meta: 'TERDETEKSI H-7–14', urgency: 'Kritis · Sanitasi/Suhu', uClass: 'danger', causes: ['Suhu mesin terlalu tinggi atau fluktuatif.', 'Telur tidak melalui pre-heating 4–6 jam (thermal shock).', 'Kontaminasi bakteri dari cangkang kotor atau ruang lembap tak bersih.'], fixes: ['Keluarkan & buang telur blood ring dalam kantong tertutup.', 'Kalibrasi ulang panel mesin dengan termometer presisi independen.', 'Perketat desinfeksi rak sebelum setting & bersihkan telur kering saja (jangan direndam).'] },
    { id: 'dis', label: 'DOD mati di cangkang (DIS)', meta: 'HARI 26–28', urgency: 'Kritis · Hatcher', uClass: 'danger', causes: ['RH hatcher turun di bawah 70% sehingga selaput lengket mengering.', 'Pintu mesin terlalu sering dibuka sejak hari ke-25.', 'Cooling & misting selama hari 7–24 kurang optimal.'], fixes: ['Tutup rapat pintu hatcher sampai masa pipping selesai.', 'Tambah luas permukaan wadah air / cek fungsi humidifier hatcher.', 'Pastikan target RH 70–80% tercapai stabil sejak transfer hari 25.'] },
    { id: 'wet', label: 'Menetas terlalu cepat & pusar basah', meta: 'HARI 25–26', urgency: 'Sedang · Kalibrasi', uClass: 'warn', causes: ['Suhu rata-rata mesin terlalu tinggi (selisih +0,3–0,5°C).', 'Sensor termostat tidak akurat dibanding tengah rak.'], fixes: ['Sortir ketat: jangan masukkan DOD pusar basah ke boks Grade A.', 'Evaluasi penurunan setting suhu sekitar 0,2–0,3°C pada batch berikutnya.', 'Verifikasi suhu menggunakan minimal 2 titik ukur di dalam mesin.'] },
    { id: 'late', label: 'Menetas terlambat / lemah', meta: 'DI ATAS H-28', urgency: 'Sedang · Suhu/Listrik', uClass: 'warn', causes: ['Suhu rata-rata terlalu rendah sepanjang fase setter.', 'Pernah terjadi listrik padam lama tanpa backup.', 'Telur awal terlalu lama disimpan sebelum setting.'], fixes: ['Cek akurasi sensor & distribusi kipas/elemen pemanas.', 'Siapkan backup inverter + aki atau genset mini.', 'Tunggu hingga hari 29–30 untuk telur yang masih berbunyi/pipping.'] },
    { id: 'leg', label: 'Kaki pengkor / mengangkang', meta: 'PASCA-TETAS', urgency: 'Cepat · Mekanis', uClass: 'info', causes: ['Lantai baki hatcher terlalu licin sehingga kaki DOD tidak punya tumpuan.', 'Suhu ekstrem/fluktuasi saat fase akhir juga memperparah.'], fixes: ['Lapisi dasar baki tetas dengan alas antiselip atau kertas bertekstur.', 'Pisahkan DOD cacat dari pengiriman Grade A untuk jaga reputasi.', 'Evaluasi stabilitas suhu di minggu terakhir inkubasi.'] }
  ];
  const symGrid = $('#symptomGrid');
  const diagCard = $('#diagCard');
  function renderDiag(id) {
    const s = symptoms.find(x => x.id === id);
    $$('.symptom-btn', symGrid).forEach(b => b.classList.toggle('active', b.dataset.sym === id));
    diagCard.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
        <h3 style="font-size:20px;">${s.label}</h3>
        <span class="tag ${s.uClass}">${s.urgency}</span>
      </div>
      <div class="diag-cols">
        <div class="diag-box"><h4>Kemungkinan Penyebab Utama</h4><ul>${s.causes.map(c => `<li>${c}</li>`).join('')}</ul></div>
        <div class="diag-box"><h4>Evaluasi &amp; Tindakan Perbaikan</h4><ul>${s.fixes.map(f => `<li>${f}</li>`).join('')}</ul></div>
      </div>
    `;
  }
  symptoms.forEach(s => {
    const b = document.createElement('button');
    b.className = 'symptom-btn';
    b.dataset.sym = s.id;
    b.innerHTML = `<strong>${s.label}</strong><small>${s.meta}</small>`;
    b.addEventListener('click', () => renderDiag(s.id));
    symGrid.appendChild(b);
  });
  renderDiag('clear');

  // ===== 8. MODAL & SKALA (BAB 8) =====
  const scales = {
    500: {
      label: '500 butir',
      mesin: 'Rp 2.800.000–3.800.000', backup: 'Rp 1.200.000–1.800.000', alat: 'Rp 400.000',
      rows: [
        ['Telur tetas', 1545000, '515 butir × Rp3.000 (+3% susut)'],
        ['Listrik (est.)', 130000, 'Rata-rata 100–160 W selama 28 hari'],
        ['Sanitasi & desinfektan', 70000, 'Antiseptik, sabun, pembersih'],
        ['Boks DOD', 60000, '4 boks × Rp15.000'],
        ['Penyusutan & cadangan', 120000, 'Perawatan & susut alat']
      ]
    },
    1000: {
      label: '1.000 butir',
      mesin: 'Rp 4.500.000–6.500.000', backup: 'Rp 1.500.000–2.500.000', alat: 'Rp 500.000',
      rows: [
        ['Telur tetas', 3090000, '1.030 butir × Rp3.000 (+3% susut)'],
        ['Listrik (est.)', 200000, 'Rata-rata 150–250 W selama 28 hari'],
        ['Sanitasi & desinfektan', 100000, 'Antiseptik, sabun, pembersih'],
        ['Boks DOD', 120000, '8 boks × Rp15.000'],
        ['Penyusutan & cadangan', 180000, 'Perawatan & susut alat']
      ]
    },
    2000: {
      label: '2.000 butir',
      mesin: 'Rp 8.500.000–11.500.000', backup: 'Rp 2.200.000–3.500.000', alat: 'Rp 800.000',
      rows: [
        ['Telur tetas', 6180000, '2.060 butir × Rp3.000 (+3% susut)'],
        ['Listrik (est.)', 350000, 'Rata-rata 250–400 W selama 28 hari'],
        ['Sanitasi & desinfektan', 160000, 'Antiseptik, sabun, pembersih'],
        ['Boks DOD', 240000, '16 boks × Rp15.000'],
        ['Penyusutan & cadangan', 300000, 'Perawatan & susut alat']
      ]
    }
  };
  const segColors = ['#0f6b47', '#e58a3a', '#3282a8', '#7fa843', '#8c9c93'];
  function renderScale(k) {
    const sc = scales[k];
    $$('#scaleTabs .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.scale === String(k)));
    $('#scaleBarTitle').textContent = sc.label;
    $('#scaleCards').innerHTML = `
      <div class="card"><h3>Investasi Awal (CapEx)</h3>
        <div style="font-size:13.5px; display:flex; flex-direction:column; gap:8px; margin-top:10px;">
          <div style="display:flex; justify-content:space-between; gap:10px;"><span>Mesin tetas otomatis</span><strong class="mono">${sc.mesin}</strong></div>
          <div style="display:flex; justify-content:space-between; gap:10px;"><span>Backup daya (aki/genset)</span><strong class="mono">${sc.backup}</strong></div>
          <div style="display:flex; justify-content:space-between; gap:10px;"><span>Peralatan pendukung</span><strong class="mono">${sc.alat}</strong></div>
        </div>
      </div>
      <div class="card"><h3>Catatan Efisiensi</h3>
        <p>Untuk memasukkan <strong>${sc.label}</strong> prima ke mesin, siapkan tambahan pembelian <strong>3%</strong> guna menutup risiko telur retak kirim atau sortir awal. Skala yang lebih besar menurunkan porsi biaya listrik &amp; penyusutan per butir.</p>
      </div>
    `;
    const total = sc.rows.reduce((a, r) => a + r[1], 0);
    $('#scaleTotalTag').textContent = 'Total ' + fmtRp(total);
    $('#costStackedBar').innerHTML = sc.rows.map((r, i) => `<div class="stacked-seg" style="width:${(r[1]/total*100).toFixed(2)}%; background:${segColors[i]}" title="${r[0]}: ${(r[1]/total*100).toFixed(1)}%"></div>`).join('');
    $('#costStackedLegend').innerHTML = sc.rows.map((r, i) => `<span><i class="legend-dot" style="background:${segColors[i]}"></i>${r[0]} <strong>${(r[1]/total*100).toFixed(1)}%</strong></span>`).join('');
    $('#opexTbody').innerHTML = sc.rows.map(r => `<tr><td>${r[0]}</td><td class="td-num">${fmtRp(r[1])}</td><td>${r[2]}</td></tr>`).join('') +
      `<tr style="background:var(--surface-2);"><td><strong>Total Biaya Operasional</strong></td><td class="td-num"><strong>${fmtRp(total)}</strong></td><td><strong>Di luar upah/gaji operator</strong></td></tr>`;
  }
  $$('#scaleTabs .tab-btn').forEach(b => b.addEventListener('click', () => renderScale(+b.dataset.scale)));
  renderScale(1000);

  // ===== 9. KALKULATOR BISNIS PRO (BAB 9) =====
  let calcMode = 'pedaging';
  const SCEN_KEY = 'hatch_scenarios_v2';
  let savedScenarios = (() => { try { return JSON.parse(localStorage.getItem(SCEN_KEY) || '[]'); } catch { return []; } })();

  function computeMetrics(hatchOverride) {
    const eggs = Math.max(0, +$('#cEggs').value || 0);
    const hatchPct = hatchOverride !== undefined ? hatchOverride : Math.min(100, Math.max(0, +$('#cHatch').value || 0));
    const afkirPct = Math.min(60, Math.max(0, +$('#cAfkir').value || 0));
    const infQty = Math.max(0, +$('#cInfQty').value || 0);
    const infPrice = Math.max(0, +$('#cInfPrice').value || 0);
    const opex = Math.max(0, +$('#cOpex').value || 0);
    const labor = Math.max(0, +$('#cLabor').value || 0);
    const capex = Math.max(0, +$('#cCapex').value || 0);
    const totalCost = opex + labor;

    const hatched = Math.round(eggs * (hatchPct / 100));
    const saleable = Math.floor(hatched * (1 - afkirPct / 100));
    const infRev = infQty * infPrice;

    let dodRev = 0, avgPrice = 0;
    if (calcMode === 'pedaging') {
      avgPrice = Math.max(0, +$('#cPrice').value || 0);
      dodRev = saleable * avgPrice;
    } else {
      const pF = Math.max(0, +$('#cPriceF').value || 0);
      const pM = Math.max(0, +$('#cPriceM').value || 0);
      const fPct = Math.min(100, Math.max(0, +$('#cFemalePct').value || 0)) / 100;
      const qtyF = Math.round(saleable * fPct);
      const qtyM = Math.max(0, saleable - qtyF);
      dodRev = qtyF * pF + qtyM * pM;
      avgPrice = saleable > 0 ? dodRev / saleable : (pF * fPct + pM * (1 - fPct));
    }

    const rev = dodRev + infRev;
    const profit = rev - totalCost;
    const margin = rev > 0 ? (profit / rev) * 100 : 0;
    const hppSale = saleable > 0 ? totalCost / saleable : 0;
    const bep = avgPrice > 0 ? Math.ceil(totalCost / avgPrice) : 0;
    const bepNet = avgPrice > 0 ? Math.ceil(Math.max(0, totalCost - infRev) / avgPrice) : 0;
    const paybackBatch = profit > 0 ? capex / profit : Infinity;
    const roiYear = capex > 0 ? ((profit * 12) / capex) * 100 : 0;
    return { eggs, hatchPct, hatched, saleable, infRev, dodRev, rev, totalCost, profit, margin, hppSale, bep, bepNet, paybackBatch, roiYear };
  }

  function renderCalcCharts(m) {
    // Bar chart Cost vs Revenue
    const maxV = Math.max(m.totalCost, m.rev, 1);
    const hCost = (m.totalCost / maxV) * 92;
    const hRev = (m.rev / maxV) * 92;
    const hProf = Math.max(0, m.profit) / maxV * 92;
    $('#calcBarSvg').innerHTML = `
      <g font-family="var(--font-mono)" font-size="10.5" text-anchor="middle">
        <line x1="20" y1="118" x2="340" y2="118" stroke="var(--line-strong)"/>
        <rect x="48" y="${118 - hCost}" width="58" height="${hCost}" rx="6" fill="var(--warn)"/>
        <text x="77" y="${112 - hCost}" fill="var(--ink)" font-weight="700">${(m.totalCost/1e6).toFixed(2)} jt</text>
        <text x="77" y="136" fill="var(--muted)">Biaya</text>

        <rect x="151" y="${118 - hRev}" width="58" height="${hRev}" rx="6" fill="var(--info)"/>
        <text x="180" y="${112 - hRev}" fill="var(--ink)" font-weight="700">${(m.rev/1e6).toFixed(2)} jt</text>
        <text x="180" y="136" fill="var(--muted)">Omzet</text>

        <rect x="254" y="${118 - hProf}" width="58" height="${hProf}" rx="6" fill="${m.profit >= 0 ? 'var(--ok)' : 'var(--danger)'}"/>
        <text x="283" y="${112 - hProf}" fill="var(--ink)" font-weight="700">${(m.profit/1e6).toFixed(2)} jt</text>
        <text x="283" y="136" fill="var(--muted)">${m.profit >= 0 ? 'Laba' : 'Rugi'}</text>
      </g>
    `;

    // Sensitivity Chart 55%-90%
    const rates = [55, 60, 65, 70, 75, 80, 85, 90];
    const vals = rates.map(r => computeMetrics(r).profit);
    const minP = Math.min(0, ...vals);
    const maxP = Math.max(500000, ...vals);
    const span = maxP - minP || 1;
    const yOf = v => 116 - ((v - minP) / span) * 90;
    const yZero = yOf(0);
    const pts = rates.map((r, i) => [36 + i * 43, yOf(vals[i])]);
    const poly = pts.map(p => p.join(',')).join(' ');
    const currentX = 36 + ((Math.min(90, Math.max(55, m.hatchPct)) - 55) / 35) * (7 * 43);
    const currentY = yOf(m.profit);

    $('#calcSensSvg').innerHTML = `
      <g font-family="var(--font-mono)" font-size="10">
        <line x1="24" y1="${yZero}" x2="346" y2="${yZero}" stroke="var(--danger)" stroke-dasharray="4 3" opacity="0.7"/>
        <text x="24" y="${yZero - 4}" fill="var(--danger)" font-size="9">BEP Rp0</text>
        <polyline fill="none" stroke="var(--ok)" stroke-width="2.5" stroke-linejoin="round" points="${poly}"/>
        ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="var(--surface)" stroke="var(--ok)" stroke-width="2"/><text x="${p[0]}" y="138" text-anchor="middle" fill="var(--muted)">${rates[i]}%</text>`).join('')}
        <circle cx="${currentX}" cy="${currentY}" r="5.5" fill="var(--warn)" stroke="var(--surface)" stroke-width="2"/>
      </g>
    `;
  }

  function updateCalc() {
    const m = computeMetrics();
    $('#rProfit').textContent = fmtRp(m.profit);
    $('#rProfit').classList.toggle('loss', m.profit < 0);
    $('#rMargin').textContent = m.margin.toFixed(1).replace('.', ',') + '%';
    $('#rHatched').textContent = fmtNum(m.hatched) + ' ekor';
    $('#rSale').textContent = fmtNum(m.saleable) + ' ekor';
    $('#rRev').textContent = fmtRp(m.rev);
    $('#rHpp').textContent = fmtRp(m.hppSale);
    $('#rBep').textContent = fmtNum(m.bep) + ' ekor';
    $('#rBepNet').textContent = fmtNum(m.bepNet) + ' ekor';
    if (isFinite(m.paybackBatch)) {
      const months = (m.paybackBatch * 28 / 30).toFixed(1).replace('.', ',');
      $('#rPayback').textContent = `${m.paybackBatch.toFixed(1).replace('.', ',')} batch (~${months} bln)`;
    } else {
      $('#rPayback').textContent = 'Belum balik modal';
    }
    $('#rRoi').textContent = m.profit >= 0 ? Math.round(m.roiYear) + '%' : 'Negatif';

    const vEl = $('#rVerdict');
    vEl.classList.toggle('bad', m.profit < 0);
    if (m.profit < 0) {
      vEl.textContent = 'Skenario ini masih rugi. Evaluasi ulang daya tetas, harga telur tetas, harga jual DOD, atau efisiensi biaya operasional.';
    } else if (m.margin < 15) {
      vEl.textContent = 'Tipis namun positif. Jika terjadi gagal panen ringan atau kenaikan harga telur, margin langsung tergerus.';
    } else {
      vEl.textContent = `Sehat! Dengan daya tetas ${m.hatchPct}%, usaha berpotensi menghasilkan margin ${m.margin.toFixed(1)}% per batch (setelah biaya & upah yang kamu masukkan).`;
    }
    renderCalcCharts(m);
  }

  function renderSavedScenarios() {
    const wrap = $('#savedScenariosWrap');
    const body = $('#savedScenariosBody');
    if (!savedScenarios.length) { wrap.style.display = 'none'; return; }
    wrap.style.display = 'block';
    body.innerHTML = savedScenarios.map(s => `
      <tr>
        <td><strong>${s.label}</strong></td>
        <td>${s.mode}</td>
        <td class="td-num">${s.hatch}%</td>
        <td class="td-num">${fmtNum(s.sale)}</td>
        <td class="td-num">${fmtRp(s.rev)}</td>
        <td class="td-num" style="color:${s.profit >= 0 ? 'var(--ok)' : 'var(--danger)'}">${fmtRp(s.profit)}</td>
        <td class="td-num">${s.payback}</td>
      </tr>
    `).join('');
  }

  $$('#calcModeTabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      calcMode = btn.dataset.cmode;
      $$('#calcModeTabs .tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      const isPetelur = calcMode === 'petelur';
      $('#wrapPriceUnsexed').style.display = isPetelur ? 'none' : '';
      $('#wrapPriceFemale').style.display = isPetelur ? '' : 'none';
      $('#wrapPriceMale').style.display = isPetelur ? '' : 'none';
      $('#wrapFemaleRatio').style.display = isPetelur ? '' : 'none';
      updateCalc();
    });
  });

  $$('[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('[data-preset]').forEach(b => {
        b.classList.toggle('btn-primary', b === btn);
        b.classList.toggle('btn-ghost', b !== btn);
      });
      const p = btn.dataset.preset;
      const map = { pesimis: [60, 6], moderat: [75, 4], optimis: [85, 3] };
      $('#cHatch').value = map[p][0];
      $('#cAfkir').value = map[p][1];
      updateCalc();
      toast(`Preset ${p} (${map[p][0]}% tetas) diterapkan`);
    });
  });

  ['#cEggs','#cHatch','#cAfkir','#cPrice','#cPriceF','#cPriceM','#cFemalePct','#cInfQty','#cInfPrice','#cOpex','#cLabor','#cCapex']
    .forEach(sel => $(sel).addEventListener('input', updateCalc));

  $('#btnSaveScenario').addEventListener('click', () => {
    const m = computeMetrics();
    savedScenarios.push({
      label: `Skenario #${savedScenarios.length + 1}`,
      mode: calcMode === 'pedaging' ? 'Pedaging' : 'Petelur',
      hatch: m.hatchPct,
      sale: m.saleable,
      rev: m.rev,
      profit: m.profit,
      payback: isFinite(m.paybackBatch) ? m.paybackBatch.toFixed(1).replace('.', ',') + ' batch' : '—'
    });
    try { localStorage.setItem(SCEN_KEY, JSON.stringify(savedScenarios)); } catch {}
    renderSavedScenarios();
    toast('Skenario ditambahkan ke tabel perbandingan');
  });
  $('#btnClearScenarios').addEventListener('click', () => {
    savedScenarios = [];
    try { localStorage.removeItem(SCEN_KEY); } catch {}
    renderSavedScenarios();
    toast('Tabel perbandingan dibersihkan');
  });
  updateCalc();
  renderSavedScenarios();

  // ===== 10. MARKETING CONTENT CALENDAR & COPY SCRIPTS (BAB 10) =====
  const contentIdeas = [
    { w: 'w1', day: 'Hari 1–2', title: '“Hari Pertama Mulai Batch 1.000 Telur!”', hook: 'Tunjukkan proses seleksi bobot 60–75 g, pre-heating & kalibrasi mesin. Membangun citra rapi & higienis.' },
    { w: 'w1', day: 'Hari 7', title: 'ASMR & POV Candling Pertama', hook: 'Video pendek suasana ruang gelap: “Begini cara bedain telur isi vs kosong di hari ke-7”. Sangat mudah viral!' },
    { w: 'w2', day: 'Hari 10–12', title: 'Edukasi Cooling & Misting', hook: 'Tunjukkan rutinitas menyemprot air hangat & jelaskan kenapa telur bebek beda dari ayam.' },
    { w: 'w2', day: 'Hari 14', title: 'Update Embrio + Open Pre-Order!', hook: 'Spill hasil candling ke-2 & cantumkan link WA/DP 25% di bio untuk kunci kuota panen H-28.' },
    { w: 'w3', day: 'Hari 18–20', title: 'Behind the Scenes: Hitung Modal & Margin', hook: 'Ceritakan secara transparan risiko & disiplin backup daya. Mengundang buyer serius & komunitas peternak.' },
    { w: 'w4', day: 'Hari 25–28', title: 'Time-lapse Menetas & Grading Grade A', hook: 'Reels DOD bulu kering lincah masuk boks bersih + CTA testimoni buyer saat pengambilan.' }
  ];
  function renderContentCal(filter) {
    const list = filter === 'all' ? contentIdeas : contentIdeas.filter(c => c.w === filter);
    $('#contentCalGrid').innerHTML = list.map(c => `
      <div class="card">
        <span class="tag info">${c.day}</span>
        <h3 style="margin-top:8px;">${c.title}</h3>
        <p>${c.hook}</p>
      </div>
    `).join('');
  }
  $$('#contentWeekTabs .tab-btn').forEach(b => b.addEventListener('click', () => {
    $$('#contentWeekTabs .tab-btn').forEach(x => x.classList.toggle('active', x === b));
    renderContentCal(b.dataset.week);
  }));
  renderContentCal('all');

  $$('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const txt = $('#' + btn.dataset.copy).textContent;
      try {
        await navigator.clipboard.writeText(txt);
        toast('Skrip berhasil disalin!');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = txt; document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); ta.remove();
        toast('Skrip berhasil disalin!');
      }
    });
  });

  // ===== 11. KALENDER BATCH OTOMATIS =====
  const bDateInput = $('#batchDate');
  const todayIso = new Date().toISOString().split('T')[0];
  bDateInput.value = todayIso;
  const calMilestones = [
    { off: 0, label: 'Hari 1 · Setting', note: 'Masukkan telur pasca pre-heating, catat suhu & RH awal' },
    { off: 6, label: 'Hari 7 · Candling 1', note: 'Pisahkan telur clear & mulai cooling + misting harian' },
    { off: 13, label: 'Hari 14 · Candling 2 & PO', note: 'Buang blood ring · Buka pre-order DP 20–30%' },
    { off: 20, label: 'Hari 21 · Cek Sistem', note: 'Validasi RH, backup daya, & siapkan boks DOD' },
    { off: 23, label: 'Hari 24 · Candling Akhir', note: 'Cek kantung udara miring sebelum pindah hatcher' },
    { off: 24, label: 'Hari 25 · Masuk Hatcher', note: 'Stop turning · Suhu 37,0–37,2°C · RH 70–80%' },
    { off: 27, label: 'Hari 28 · Panen DOD', note: 'Grading Grade A, kirim buyer <48 jam & rekap kas' }
  ];
  function fmtDateId(d) {
    return d.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }
  function renderCalendar() {
    const base = new Date(bDateInput.value + 'T00:00:00');
    if (isNaN(base)) return;
    $('#calGrid').innerHTML = calMilestones.map(m => {
      const dt = new Date(base); dt.setDate(dt.getDate() + m.off);
      return `<div class="cal-item"><small>${m.label}</small><strong>${fmtDateId(dt)}</strong><span>${m.note}</span></div>`;
    }).join('');
  }
  bDateInput.addEventListener('input', renderCalendar);
  renderCalendar();

  $('#btnCopySchedule').addEventListener('click', async () => {
    const base = new Date(bDateInput.value + 'T00:00:00');
    const lines = [`Jadwal ${$('#batchName').value || 'Batch'}`];
    calMilestones.forEach(m => {
      const dt = new Date(base); dt.setDate(dt.getDate() + m.off);
      lines.push(`• ${m.label}: ${fmtDateId(dt)}`);
    });
    const text = lines.join('\n');
    try { await navigator.clipboard.writeText(text); } catch {}
    toast('Jadwal batch disalin — siap ditempel ke WA/catatan!');
  });

  // ===== 12. CHECKLIST 22 TUGAS (LOCALSTORAGE) =====
  const CHK_KEY = 'hatch_checklist_v2';
  const chkGroups = [
    { name: 'Fase 1 · Pra-Setting & Persiapan', items: [
      'Cek ruangan 25–28°C, ventilasi segar, dan bebas tikus/serangga.',
      'Cuci rak mesin dengan deterjen, semprot desinfektan, keringkan.',
      'Kalibrasi mesin kosong minimal 24 jam + validasi termometer presisi.',
      'Cek backup daya (inverter/aki penuh atau genset siap pakai).',
      'Seleksi bobot telur seragam 60–75 g, kerabang mulus bebas retak.',
      'Pre-heating telur 4–6 jam di suhu ruang sebelum masuk mesin.'
    ]},
    { name: 'Fase 2 · Setter & Candling (Hari 1–24)', items: [
      'Hari 1: catat tanggal setting, suhu (37,5–37,8°C), dan RH (55–60%).',
      'Hari 2–6: pastikan motor pemutar otomatis bekerja tiap 3–4 jam.',
      'Hari 7: candling pertama; pisahkan telur clear untuk dijual cepat.',
      'Hari 7–24: lakukan cooling 15–30 menit/hari + misting tipis air hangat.',
      'Hari 14: candling kedua; buang blood ring dalam kantong tertutup.',
      'Hari 14: hubungi buyer & buka pre-order dengan DP 20–30%.',
      'Hari 18–21: cek kebersihan baki air & kondisi air cell.',
      'Hari 24: candling akhir; pastikan kantung udara miring jelas.'
    ]},
    { name: 'Fase 3 · Hatcher & Grading (Hari 25–28)', items: [
      'Hari 25: lapisi baki hatcher dengan alas antiselip.',
      'Hari 25: stop turning, set suhu 37,0–37,2°C & RH 70–80%.',
      'Hari 26–27: jaga pintu mesin rapat (jangan sering dibuka).',
      'Hari 28: biarkan bulu kering 80–90% sebelum panen DOD.',
      'Lakukan grading Grade A & vent sexing (khusus segmen petelur).'
    ]},
    { name: 'Fase 4 · Pengiriman & Evaluasi Bisnis', items: [
      'Kemas boks berventilasi & kirim DOD <48 jam pasca-tetas.',
      'Konfirmasi pelunasan, foto/video kondisi DOD saat serah terima.',
      'Catat daya tetas riil, afkir, omzet, HPP & evaluasi pemasok telur.'
    ]}
  ];
  let chkState = (() => { try { return JSON.parse(localStorage.getItem(CHK_KEY) || '{}'); } catch { return {}; } })();
  let chkFilter = 'all';
  const totalTasks = chkGroups.reduce((a, g) => a + g.items.length, 0);

  function renderChecklist() {
    let doneCount = 0, idCounter = 0;
    const html = chkGroups.map(g => {
      let gDone = 0;
      const itemsHtml = g.items.map(text => {
        const key = 't' + (idCounter++);
        const isDone = !!chkState[key];
        if (isDone) { doneCount++; gDone++; }
        if (chkFilter === 'todo' && isDone) return '';
        if (chkFilter === 'done' && !isDone) return '';
        return `<label class="chk-item ${isDone ? 'done' : ''}"><input type="checkbox" data-chkkey="${key}" ${isDone ? 'checked' : ''}><span>${text}</span></label>`;
      }).join('');
      if (!itemsHtml) return '';
      return `<div class="chk-group"><div class="chk-group-head"><span>${g.name}</span><span class="mono">${gDone}/${g.items.length}</span></div>${itemsHtml}</div>`;
    }).join('');
    $('#chkContainer').innerHTML = html || '<p style="color:var(--muted); margin-top:14px; font-size:13.5px;">Tidak ada tugas pada filter ini.</p>';
    const pct = Math.round((doneCount / totalTasks) * 100);
    $('#chkSummaryText').textContent = `${doneCount} dari ${totalTasks} tugas selesai (${pct}%)`;
    $('#chkProgressFill').style.width = pct + '%';
    $('#sideProgPct').textContent = pct + '%';
    $('#sideProgBar').style.width = pct + '%';
    $$('[data-chkkey]').forEach(inp => {
      inp.addEventListener('change', () => {
        chkState[inp.dataset.chkkey] = inp.checked;
        try { localStorage.setItem(CHK_KEY, JSON.stringify(chkState)); } catch {}
        renderChecklist();
      });
    });
  }
  $$('[data-chkfilter]').forEach(b => b.addEventListener('click', () => {
    chkFilter = b.dataset.chkfilter;
    $$('[data-chkfilter]').forEach(x => x.classList.toggle('btn-primary', x === b));
    $$('[data-chkfilter]').forEach(x => x.classList.toggle('btn-ghost', x !== b));
    renderChecklist();
  }));
  $('#btnResetChk').addEventListener('click', () => {
    chkState = {};
    try { localStorage.removeItem(CHK_KEY); } catch {}
    renderChecklist();
    toast('Checklist direset ke 0%');
  });
  renderChecklist();

  // ===== 13. QUIZ STUDI KASUS (8 SOAL) =====
  const quizData = [
    { q: 'Berapa lama mesin tetas sebaiknya dinyalakan kosong untuk kalibrasi sebelum telur masuk?', opts: ['2 jam cukup asal panas', '12 jam semalaman', 'Minimal 24 jam & dibanding termometer presisi', '48 jam dengan wadah air penuh'], c: 2, e: 'Kalibrasi kosong minimal 24 jam dengan termometer pembanding mencegah selisih suhu 0,5°C yang bisa merusak embrio.' },
    { q: 'Telur bebek yang baru tiba dari pemasok sebaiknya diapakan sebelum masuk mesin?', opts: ['Direndam air hangat agar bersih', 'Disimpan terbalik ujung lancip di atas', 'Dibersihkan kering & pre-heating 4–6 jam', 'Langsung dimasukkan ke mesin panas 38°C'], c: 2, e: 'Merendam telur merusak kutikula pelindung. Pre-heating 4–6 jam mencegah thermal shock dan pengembunan.' },
    { q: 'Pada candling hari ke-14 kamu melihat lingkaran merah pekat tanpa gerak embrio. Apa itu & tindakannya?', opts: ['Embrio sehat, lanjutkan pendinginan', 'Blood ring (mati dini) — segera pisahkan & buang', 'Clear (infertil) — jual jadi telur asin', 'Siap pindah ke baki hatcher besok'], c: 1, e: 'Blood ring adalah embrio mati dini. Jika dibiarkan di mesin, telur dapat membusuk, bocor, bahkan meledak dan mencemari batch.' },
    { q: 'Apa aturan paling kritis pada fase hatcher (hari ke-25 sampai 28)?', opts: ['Terus putar telur tiap 2 jam', 'Turunkan RH ke 40% agar cepat kering', 'Stop turning, suhu 37,0–37,2°C, RH 70–80%, tutup rapat', 'Buka pintu tiap 3 jam untuk cek pipping'], c: 2, e: 'Membuka pintu di fase hatcher bikin RH anjlok seketika dan selaput mengering, memicu DOD mati di cangkang.' },
    { q: 'Studi kasus: Banyak DOD menetas terlalu cepat (hari ke-25) dengan kondisi pusar basah. Dugaan paling kuat?', opts: ['Suhu rata-rata mesin terlalu tinggi', 'Alas baki hatcher terlalu licin', 'Rasio pejantan di kandang indukan kurang', 'Misting dilakukan pakai air hangat'], c: 0, e: 'Suhu rata-rata terlalu tinggi mempercepat waktu tetas namun membuat penyerapan kuning telur belum sempurna (pusar basah).' },
    { q: 'Apa fungsi alas bertekstur / antiselip pada lantai baki hatcher?', opts: ['Mempercepat proses pengeringan bulu', 'Mencegah kaki DOD pengkor / mengangkang', 'Menahan bau limbah cangkang', 'Menjaga telur tidak terguncang saat diputar'], c: 1, e: 'Lantai baki licin membuat kaki anak bebek baru menetas tidak memiliki pijakan sehingga rentan spraddle leg (pengkor).' },
    { q: 'Kapan waktu terbaik membuka pre-order dan mengunci DP 20–30%?', opts: ['Sebelum beli mesin tetas', 'Hari ke-1 sebelum candling', 'Sekitar hari ke-14 setelah candling kedua', 'Hari ke-29 setelah semua DOD terjual'], c: 2, e: 'Setelah candling kedua (hari ke-14), jumlah embrio hidup sudah jauh lebih terprediksi sehingga kuota pre-order realistis.' },
    { q: 'Hitungan cepat: Biaya operasional + upah Rp4.000.000, telur masuk 1.000, daya tetas 75% (750 menetas), afkir 4% (720 layak jual). Berapa HPP per DOD layak jual?', opts: ['Rp 4.000', 'Rp 5.333', 'Rp 5.556', 'Rp 6.500'], c: 2, e: 'HPP per DOD layak jual = Rp4.000.000 ÷ 720 ekor = Rp5.556. Menghitung HPP dari unit layak jual (bukan sekadar menetas) lebih akurat untuk menentukan harga!' }
  ];
  let qi = 0, qScore = 0, qLocked = false;
  function renderQuiz() {
    qLocked = false;
    const item = quizData[qi];
    $('#qCounter').textContent = `Soal ${qi + 1} dari ${quizData.length}`;
    $('#qScoreLive').textContent = `Skor: ${qScore}`;
    $('#qProgFill').style.width = ((qi / quizData.length) * 100) + '%';
    $('#qText').textContent = item.q;
    $('#qFeedback').className = 'quiz-fb';
    $('#qFeedback').textContent = '';
    $('#qNextBtn').disabled = true;
    $('#qNextBtn').textContent = qi === quizData.length - 1 ? 'Lihat Hasil Akhir →' : 'Soal Berikutnya →';
    $('#qHint').textContent = 'Pilih satu jawaban terbaik.';
    const box = $('#qOptions');
    box.innerHTML = '';
    ['A','B','C','D'].forEach((ltr, idx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.innerHTML = `<span class="opt-key">${ltr}</span><span>${item.opts[idx]}</span>`;
      btn.addEventListener('click', () => {
        if (qLocked) return;
        qLocked = true;
        const ok = idx === item.c;
        if (ok) qScore++;
        $$('.quiz-opt', box).forEach((b, j) => {
          b.disabled = true;
          if (j === item.c) b.classList.add('correct');
          else if (j === idx && !ok) b.classList.add('wrong');
        });
        const fb = $('#qFeedback');
        fb.textContent = (ok ? 'Benar! ' : 'Kurang tepat. ') + item.e;
        fb.className = 'quiz-fb show ' + (ok ? 'ok' : 'err');
        $('#qScoreLive').textContent = `Skor: ${qScore}`;
        $('#qNextBtn').disabled = false;
      });
      box.appendChild(btn);
    });
  }
  function finishQuiz() {
    $('#qProgFill').style.width = '100%';
    $('#qCounter').textContent = 'Selesai!';
    const pct = Math.round((qScore / quizData.length) * 100);
    const badge = qScore >= 7 ? 'Siap Eksekusi Batch Pertama!' : qScore >= 5 ? 'Fondasi Solid — Review Ulang Bagian Terlewat' : 'Coba Baca Lagi Bab 02–09 Ya!';
    $('#qText').textContent = `Skor Akhir: ${qScore}/${quizData.length} (${pct}%)`;
    $('#qOptions').innerHTML = `<div class="callout ok" style="margin:8px 0;"><strong>${badge}</strong><br>Gunakan Kalkulator Bisnis Pro dan Checklist 22 Tugas saat kamu mulai menjalankan batch pertamamu.</div>`;
    $('#qFeedback').className = 'quiz-fb';
    $('#qHint').textContent = 'Ingin menguji ulang?';
    const next = $('#qNextBtn');
    next.textContent = 'Ulangi Quiz';
    next.disabled = false;
    next.dataset.restart = '1';
  }
  $('#qNextBtn').addEventListener('click', () => {
    const next = $('#qNextBtn');
    if (next.dataset.restart === '1') {
      delete next.dataset.restart;
      qi = 0; qScore = 0;
      renderQuiz();
      return;
    }
    if (qi < quizData.length - 1) { qi++; renderQuiz(); }
    else finishQuiz();
  });
  renderQuiz();
})();

;

(() => {
  const secs = [...document.querySelectorAll('main section[id]')].filter(s => !s.parentElement.closest('section'));
  if (!secs.length) return;
  secs.forEach(s => s.classList.add('hal'));
  const title = s => {
    const a = document.querySelector('.nav-link[href="#' + s.id + '"]');
    if (!a) return s.id;
    const c = a.cloneNode(true); c.querySelector('.nav-num')?.remove(); return c.textContent.trim();
  };
  const nav = document.getElementById('babNav');
  nav.innerHTML = '<button type="button" data-d="-1" aria-label="Halaman sebelumnya">&#8592;</button><div class="info-hal"><b></b><small></small><i></i></div><button type="button" class="mode"></button><button type="button" data-d="1">Lanjut &#8594;</button>';
  const [prev, mode, next] = nav.querySelectorAll('button');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, book = true;
  const paint = () => {
    nav.querySelector('b').textContent = title(secs[i]);
    nav.querySelector('small').textContent = 'Halaman ' + (i + 1) + ' dari ' + secs.length;
    nav.querySelector('i').style.setProperty('--p', (i + 1) / secs.length * 100 + '%');
    prev.disabled = i === 0; next.disabled = i === secs.length - 1;
    mode.textContent = book ? 'Gulir' : 'Buku';
    document.body.classList.toggle('buku', book);
    secs.forEach((s, n) => s.classList.toggle('kini', n === i));
    if (book) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + secs[i].id));
      const label = document.getElementById('activeSectionLabel');
      if (label) label.textContent = title(secs[i]);
    }
    if (i || location.hash) history.replaceState(null, '', '#' + secs[i].id);
  };
  const go = n => {
    if (n < 0 || n >= secs.length) return;
    const dir = n >= i ? 1 : -1; i = n; paint();
    secs[i].scrollIntoView();
    if (book && !calm) secs[i].animate([{ opacity: 0, transform: `perspective(1400px) rotateY(${dir * 14}deg) translateX(${dir * 30}px)` }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'ease-out' });
  };
  prev.onclick = () => go(i - 1);
  next.onclick = () => go(i + 1);
  mode.onclick = () => { book = !book; paint(); secs[i].scrollIntoView(); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
    const n = secs.findIndex(s => s.contains(t)); if (n < 0) return;
    e.preventDefault(); go(n); if (t !== secs[n]) t.scrollIntoView();
  });
  document.addEventListener('keydown', e => {
    if (!book || e.target.closest('input, select, textarea')) return;
    if (e.key === 'ArrowRight') go(i + 1);
    if (e.key === 'ArrowLeft') go(i - 1);
  });
  window.addEventListener('scroll', () => {
    if (book) return;
    let n = 0; secs.forEach((s, k) => { if (s.getBoundingClientRect().top <= innerHeight * .3) n = k; });
    if (n !== i) { i = n; paint(); }
  }, { passive: true });
  i = Math.max(0, secs.findIndex(s => '#' + s.id === location.hash));
  paint();
  history.scrollRestoration = 'manual';
  setTimeout(() => { paint(); if (book) scrollTo({ top: 0, behavior: 'instant' }); }, 250);
})();

;

(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.addEventListener('click', e => {
    const b = e.target.closest('.btn, .candle-btn'); if (!b || !b.animate) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height);
    const k = document.createElement('span'); k.className = 'riak';
    k.style.cssText = `width:${d}px;height:${d}px;left:${(e.clientX || r.left + r.width / 2) - r.left - d / 2}px;top:${(e.clientY || r.top + r.height / 2) - r.top - d / 2}px`;
    b.appendChild(k);
    k.animate([{ transform: 'scale(0)' }, { transform: 'scale(2)', opacity: 0 }], 500).onfinish = () => k.remove();
  });
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(list => list.forEach(x => {
    if (!x.isIntersecting) return;
    io.unobserve(x.target);
    x.target.animate([{ opacity: 0, translate: '0 18px' }, { opacity: 1, translate: '0 0' }], { duration: 450, easing: 'ease-out' });
  }), { threshold: 0.1 });
  document.querySelectorAll('main .card').forEach(c => io.observe(c));
})();
