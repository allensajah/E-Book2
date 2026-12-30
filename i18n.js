/* Tiga bahasa: ID (teks asli di HTML), EN, ZH. Tambah terjemahan di kamus di bawah. */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const L = ['id','en','zh'];
// Menu: [id section, EN, ZH]
const NAV = [['awal','Cover & Intro','封面与简介'],['peta','Learning Map','学习地图'],['pasar','Market & Egg Sourcing','市场与种蛋来源'],['ruang','Workspace & Calibration','场地与校准'],['telur','Egg Selection','种蛋挑选'],['setting','Setting & 28-Day Curve','入孵与28天曲线'],['candling','Candling Simulator','照蛋模拟器'],['dod','Grading & Vent Sexing','雏鸭分级与翻肛鉴别'],['trouble','Troubleshooting','问题诊断'],['modal','Capital & Scale Costs','资金与规模成本'],['simulasi','Pro Business Calculator','专业经营计算器'],['marketing','Gen Z Marketing & Scripts','Z世代营销与话术'],['kalender','Auto Batch Calendar','批次自动日历'],['checklist','22-Task Checklist','22项任务清单'],['quiz','Case Quiz (8 Questions)','案例测验（8题）'],['catatan','Closing & Sources','结语与来源']];
// Judul bab: [id, [label, judul, pengantar] EN, ZH]
const HEAD = [
['peta',['Start here','This is about more than hatching eggs.','The machine may be automatic, but your margin, buyer trust and quality still depend on your decisions as the operator.'],['从这里开始','这不仅仅是孵蛋。','机器可以自动运行，但利润、买家信任和品质仍取决于你的决定。']],
['pasar',['Chapter 01 · Market','Know your buyer before buying eggs.','A classic beginner mistake is buying the machine first, then wondering who will buy the ducklings. Indonesia has two distinct duckling markets.'],['第01章 · 市场','买种蛋之前，先了解买家。','新手常犯的错误是先买机器，再找雏鸭买家。印尼的雏鸭市场分为两大类。']],
['ruang',['Chapter 02 · Workspace','Set up a stable, clean workspace.','Even the best incubator will fail in a hot or windy room. A stable room is half of a consistent hatch rate.'],['第02章 · 场地准备','准备一个稳定、干净的场地。','再贵的孵化机，放在闷热或风大的房间里也会失败。环境稳定决定了一半的孵化稳定性。']],
['telur',['Chapter 03 · Input control','Good eggs are half the win.','Embryo quality can never exceed egg quality. Tap each indicator to see how to check it.'],['第03章 · 原料把关','好种蛋等于成功一半。','胚胎质量不会超过种蛋质量。点击各项指标查看检查方法。']],
['setting',['Chapter 04 · Climate control','28 days that decide your harvest.','Duck eggs take 28 days and are sensitive to humidity and daily cooling. Tap each day block for its procedure.'],['第04章 · 环境控制','决定收成的28天。','鸭蛋孵化需28天，对湿度和每日凉蛋很敏感。点击各阶段查看操作规程。']],
['candling',['Chapter 05 · Quality control','Candling: check inside, don’t guess.','Candle in a dark room with a bright LED egg torch. Use the simulator to tell healthy eggs from ones to remove.'],['第05章 · 质量控制','照蛋：看清内部，不靠猜。','在暗室用高亮LED照蛋灯检查。用模拟器区分健康蛋和应剔除的蛋。']],
['dod',['Chapter 06 · After hatching','Healthy ducklings are your best advert.','Leave hatchlings in the hatcher until 80–90% dry (about 6–12 hours), then grade strictly.'],['第06章 · 出雏与口碑','健康的雏鸭是最好的广告。','让雏鸭在出雏器中待到绒毛干燥80–90%（约6–12小时），再严格分级。']],
['trouble',['Chapter 07 · Diagnosis','If a hatch fails, trace the root cause.','Pick a symptom to see likely causes, urgency, immediate actions and prevention.'],['第07章 · 互动诊断','孵化失败别慌，找出根本原因。','选择症状，查看可能原因、紧急程度、处理措施和预防方法。']],
['modal',['Chapter 08 · Finance','Do the maths before you buy a machine.','Choose a capacity to compare start-up capital and operating cost per batch (Java 2026 reference prices).'],['第08章 · 财务与资金','买机器之前先算账。','选择容量，比较启动资金和每批运营成本（参考2026年爪哇价格）。']],
['simulasi',['Chapter 09 · Economics','Test business scenarios before spending.','Use a preset or enter local prices to see cost per saleable duckling, payback, ROI and sensitivity.'],['第09章 · 经营模拟','花钱之前先推演经营方案。','使用预设或输入当地价格，查看每只可售雏鸭成本、回本周期、投资回报率和敏感性。']],
['marketing',['Chapter 10 · Go-to-market','Don’t wait for the hatch to find buyers.','Build trust from day one and lock pre-orders with a 20–30% deposit after the day-14 candling.'],['第10章 · 营销与风险','别等雏鸭出壳才找买家。','从第一天起建立信任，第14天照蛋后收取20–30%定金锁定预订。']],
['kalender',['Tool 01 · Logbook','Automatic batch calendar.','Enter the setting date and every key date is calculated for you.'],['工具01 · 记录本','批次自动日历。','输入入孵日期，系统自动计算所有关键日期。']],
['checklist',['Tool 02 · Operator SOP','Operator checklist (22 control points).','Saved automatically in this browser, so progress survives a refresh.'],['工具02 · 操作规程','操作员清单（22个控制点）。','进度自动保存在本浏览器，刷新后不会丢失。']],
['quiz',['Tool 03 · Self-test','Case quiz: ready to be a hatch-preneur?','8 questions on calibration, candling, troubleshooting, pre-orders and unit cost.'],['工具03 · 自测','案例测验：准备好做孵化创业者了吗？','8道题，涵盖校准、照蛋、故障处理、预订营销和成本计算。']],
['catatan',['Closing','Build your business on data, not feelings.','Start with one well-recorded batch. Small, steady improvements beat fast expansion without quality control.'],['结语','用数据而不是感觉来经营。','从一个记录完整的批次开始。持续的小改进胜过缺乏质量控制的快速扩张。']]];
// Elemen lain: [selector, EN, ZH]
const UI = [
['.hero-meta','Interactive Digital Playbook · 2026 Edition','互动数字手册 · 2026版'],
['.hero h1','HATCH<span class="bang">!</span><br>Duck Egg<br>Hatching Business','HATCH<span class="bang">!</span><br>鸭蛋孵化<br>创业指南'],
['.hero-lead','A field guide from zero to Grade A ducklings, with a candling simulator, 28-day temperature curve, troubleshooting, business calculator and pre-order scripts.','从零到收获A级雏鸭的实战指南：照蛋模拟器、28天温度曲线、问题诊断、经营计算器和预订话术。'],
['.hero-actions a:nth-child(1)','Start Chapter 01','从第01章开始'],['.hero-actions a:nth-child(2)','Open Calculator','打开计算器'],['.hero-actions a:nth-child(3)','Try Candling Simulator','试用照蛋模拟器'],
['.stat-card:nth-child(1) span','Target capacity, home to mid scale','家庭至中等规模的目标容量'],['.stat-card:nth-child(2) strong','28 Days','28天'],['.stat-card:nth-child(2) span','Incubation to duckling harvest','从入孵到出雏'],['.stat-card:nth-child(3) strong','7 Tools','7个工具'],['.stat-card:nth-child(3) span','Simulator, calculator, diagnosis & calendar','模拟器、计算器、诊断与日历'],['.stat-card:nth-child(4) strong','3 Modes','3种模式'],['.stat-card:nth-child(4) span','Light, Natural & Dark','明亮、标准与深色'],
['[data-set-theme=cerah] span','Light','明亮'],['[data-set-theme=biasa] span','Natural','标准'],['[data-set-theme=gelap] span','Dark','深色'],
['.sidebar-progress-row span:first-child','Checklist progress','清单进度']];
const GROUP = [['Introduction','导言'],['Foundations','基础与准备'],['Days 1–28','第1–28天技术'],['Business & Go-To-Market','经营与市场'],['Practice Tools','实操工具']];

const orig = new Map();
let lang = 'id';
const put = (el, v) => { if (!el) return; if (!orig.has(el)) orig.set(el, el.innerHTML); el.innerHTML = v ?? orig.get(el); };
const name = id => { const r = NAV.find(n => n[0] === id); return r && lang !== 'id' ? r[L.indexOf(lang)] : null; };

// Label mode buku ditulis ulang oleh script.js, jadi diterjemahkan setiap berubah
const bar = $('#babNav');
function book() {
  const set = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const cur = $('main section.kini') || $('#awal');
  const link = $(`.nav-link[href="#${cur.id}"]`);
  const title = link ? link.lastChild.textContent.trim() : '';
  set(bar.querySelector('b'), title);
  const m = (bar.querySelector('small')?.textContent.match(/\d+/g)) || [];
  set(bar.querySelector('small'), {id:`Halaman ${m[0]} dari ${m[1]}`, en:`Page ${m[0]} of ${m[1]}`, zh:`第 ${m[0]} 页，共 ${m[1]} 页`}[lang]);
  const on = document.body.classList.contains('buku');
  set(bar.querySelector('.mode'), {id:['Gulir','Buku'], en:['Scroll','Book'], zh:['滚动','翻页']}[lang][on ? 0 : 1]);
  set(bar.querySelector('[data-d="1"]'), {id:'Lanjut →', en:'Next →', zh:'下一页 →'}[lang]);
}

function apply(next) {
  lang = L.includes(next) ? next : 'id';
  const i = L.indexOf(lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  UI.forEach(([s, ...t]) => put($(s), t[i - 1]));
  HEAD.forEach(([id, ...t]) => ['.eyebrow','h2','.section-lead'].forEach((s, k) => put($(`#${id} .section-head ${s}`), t[i - 1]?.[k])));
  $$('.nav-group').forEach((el, k) => put(el, GROUP[k]?.[i - 1]));
  $$('.nav-link').forEach(a => {
    const n = a.lastChild; if (!orig.has(n)) orig.set(n, n.textContent);
    n.textContent = name(a.hash.slice(1)) ?? orig.get(n);
  });
  $$('.sec-pager a').forEach(a => {
    const n = name(a.hash.slice(1)), back = a === a.parentElement.firstElementChild;
    put(a, n ? (back ? `← ${n}` : `${n} →`) : undefined);
  });
  const active = $('.nav-link.active');
  if (active) $('#activeSectionLabel').textContent = active.lastChild.textContent.trim();
  $$('[data-lang]').forEach(b => { b.classList.toggle('active', b.dataset.lang === lang); b.setAttribute('aria-pressed', b.dataset.lang === lang); });
  try { localStorage.setItem('hatch_lang', lang); } catch {}
  book();
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => apply(b.dataset.lang)));
new MutationObserver(book).observe(bar, { childList: true, subtree: true, characterData: true });
let saved; try { saved = localStorage.getItem('hatch_lang'); } catch {}
apply(saved);
})();
