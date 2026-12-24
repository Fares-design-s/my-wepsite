/* =========================================================
   Fares — Video Editor Portfolio
   كل البيانات اللي ممكن تغيرها موجودة في CONFIG تحت
   ========================================================= */
const CONFIG = {
  name: 'Fares',
  email: 'fareskazanofa2024@gmail.com',
  // رقم واتساب بالصيغة الدولية من غير + ولا مسافات (مصر 20 + الرقم من غير الصفر الأولاني)
  whatsapp: '201225884711',
  // ترتيب الفيديوهات = ترتيبها في الموقع. ضيف أو شيل ID براحتك.
  videos: [
    '5ZaGhB8DoAw', 'Q5Yj5eHeykU', 'MnPMU5cNgQQ', 'L8E3yrdv-rU', 'DZFaISPBtvY', 'yTMo8KodNUU',
    '_x-GFSpVOvI', 'rUkLyGsaeno', 'g0zQ5QfJDJs', 'YcfMzhU9jsc', '1pwsU337vW0', 'XkdixfaoXFU',
    'X956FLWrL_I', 'xr0oOt30iD8', 'OzCgVCiBWrU', 'SPTYOGL19CA', 'KYCsEnA5xzM'
  ],
  // مقارنة التلوين: لقطة من الفيديو ده. ناحية GRADED = ألوانك زي ما هي بالظبط،
  // وناحية RAW / LOG = نفس اللقطة متحوّلة لشكل الفوتيج الخام.
  gradeVideo: '5ZaGhB8DoAw',
  // اللقطة: 'maxres1' أو 'maxres2' أو 'maxres3' (لقطات من ربع/نص/تلت أرباع الفيديو) أو 'maxresdefault' (الثمبنيل)
  gradeFrame: 'maxres3',
  // سعر الدقيقة النهائية من الريلز بالدولار، حسب العميل منين. كل زائر بيشوف سعره هو بس.
  // لو غيّرت رقم هنا، غيّره في فلوسي كمان (صفحة الأسعار) عشان الرسايل تطلع بنفس الرقم.
  // الحرفين اللي في الأول هما آخر اللينك الخاص: ?c=gl بيفتح الموقع بسعر الخليج مهما كان جهاز العميل فين.
  prices: {
    eg: { name: 'من مصر', price: 15, zones: ['Africa/Cairo'] },
    sy: { name: 'من سوريا', price: 15, zones: ['Asia/Damascus'] },
    sd: { name: 'من السودان أو اليمن', price: 15, zones: ['Africa/Khartoum', 'Asia/Aden'] },
    ly: { name: 'من ليبيا', price: 20, zones: ['Africa/Tripoli'] },
    iq: { name: 'من العراق', price: 20, zones: ['Asia/Baghdad'] },
    lv: { name: 'من الأردن أو لبنان أو فلسطين', price: 20, zones: ['Asia/Amman', 'Asia/Beirut', 'Asia/Gaza', 'Asia/Hebron'] },
    mg: { name: 'من المغرب العربي', price: 20, zones: ['Africa/Casablanca', 'Africa/El_Aaiun', 'Africa/Algiers', 'Africa/Tunis', 'Africa/Nouakchott'] },
    gl: { name: 'من الخليج', price: 30, zones: ['Asia/Riyadh', 'Asia/Dubai', 'Asia/Kuwait', 'Asia/Qatar', 'Asia/Bahrain', 'Asia/Muscat'] },
    ab: { name: 'عربي مقيم برا', price: 30, zones: [] }, // باللينك الخاص بس
    w: { name: 'من برا الوطن العربي', price: 40, zones: [] }
  },
  // الباقات: السعر بيتحسب لوحده (عدد × ثواني ÷ 60 × سعر الدقيقة). weeks = الشغل متوزع على كام أسبوع.
  packages: [
    { id: 'start', name: 'ريل واحد', reels: 1, seconds: 60, weeks: 1, note: 'لأول تعامل بينا' },
    { id: 'steady', name: 'باقة 4 دقايق', reels: 8, seconds: 30, weeks: 4, note: 'ريلين في الأسبوع لمدة شهر' },
    { id: 'full', name: 'باقة 8 دقايق', reels: 12, seconds: 40, weeks: 4, note: '3 ريلز في الأسبوع لمدة شهر' }
  ],
  workInitial: 8,
  taglines: ['أحوّل أفكارك لفيديوهات تمسك المشاهد لآخرها', 'Editing That Tells Your Story', 'Motion · Color · Emotion'],
  tools: [
    ['i-cut', 'Premiere Pro'], ['i-shapes', 'After Effects'], ['i-drop', 'DaVinci Resolve'],
    ['i-vertical', 'Reels'], ['i-vertical', 'TikTok'], ['i-vertical', 'YouTube Shorts'],
    ['i-wide', 'YouTube'], ['i-megaphone', 'Ads'], ['i-wave', 'Sound Design'], ['i-spark', 'Motion Graphics']
  ]
};

{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasWhatsApp = /^\d{10,15}$/.test(CONFIG.whatsapp);
  const pad = (n) => String(Math.floor(n)).padStart(2, '0');
  const timecode = (sec, fps = 25) => `${pad(sec / 3600)}:${pad((sec / 60) % 60)}:${pad(sec % 60)}:${pad((sec % 1) * fps)}`;
  const icon = (id) => `<svg><use href="#${id}"/></svg>`;

  /* ===== الأسعار =====
     اللينك اللي آخره ?v=work بيفتح الموقع من غير أسعار (للعملاء اللي سعرهم مختلف). */
  const showPrices = new URLSearchParams(location.search).get('v') !== 'work';
  if (!showPrices) { $$('[data-prices]').forEach((el) => el.remove()); $('.nav-link[href="#packages"]').parentElement.remove(); }
  const usd = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
  // اللينك الخاص بيكسب. من غيره بنقارن توقيت الجهاز بلغته: لو الاتنين عرب يبقى سعر بلده، ولو الاتنين أجانب يبقى سعر الأجانب.
  // لو مختلفين (عربي في أوروبا، أو أجنبي في دبي) مش بنخمّن: بيظهر "اطلب السعر" بدل ما يطلع سعر غلط.
  const client = (() => {
    const asked = new URLSearchParams(location.search).get('c');
    if (asked && Object.hasOwn(CONFIG.prices, asked)) return CONFIG.prices[asked];
    let zone = '';
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* مش معروف */ }
    const home = Object.values(CONFIG.prices).find((x) => x.zones.includes(zone));
    const arabic = (navigator.languages || [navigator.language || '']).some((l) => /^ar\b/i.test(l));
    if (home) return arabic ? home : null;
    return !arabic && zone.includes('/') && !zone.startsWith('Etc/') ? CONFIG.prices.w : null;
  })();
  const packagePrice = (p) => (client ? usd((p.reels * p.seconds * client.price) / 60) : 'اطلب السعر');
  const reelsText = (n) => (n === 1 ? 'ريل واحد' : n === 2 ? 'ريلين' : n <= 10 ? `${n} ريلز` : `${n} ريل`);
  const packageText = (p) => `${reelsText(p.reels)}${p.reels > 1 ? '، كل واحد' : ''} ${p.seconds} ثانية`;
  $$('[data-rate]').forEach((el) => { if (client) el.textContent = usd(client.price); });
  $$(client ? '[data-has-rate]' : '[data-no-rate]').forEach((el) => { el.hidden = false; });
  let startFromPackage = () => {}; // مساعد البريف بيملاها تحت

  const toastEl = $('#toast');
  let toastTimer;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      ta.remove(); return ok;
    }
  }

  /* ===== Thumbnails: بيجرب صورة الشورتس الطولية، وبعدين maxres، وبعدين hq ===== */
  function thumbSources(id) {
    return [`https://i.ytimg.com/vi/${id}/oardefault.jpg`, `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${id}/hqdefault.jpg`];
  }
  function makeThumb(id, idx, lazy = true) {
    const box = document.createElement('div');
    box.className = 'thumb';
    box.style.setProperty('--h', 18 + ((idx * 7) % 21));
    box.dataset.label = `CLIP ${pad(idx + 1)}`;
    const img = new Image();
    img.alt = '';
    img.decoding = 'async';
    if (lazy) img.loading = 'lazy';
    const sources = thumbSources(id);
    let i = 0;
    const next = () => { if (i < sources.length) img.src = sources[i++]; else box.classList.add('failed'); };
    img.addEventListener('load', () => { if (img.naturalWidth <= 120) next(); else img.classList.toggle('hq', img.naturalWidth / img.naturalHeight < 1.5); });
    img.addEventListener('error', next);
    next();
    box.appendChild(img);
    return box;
  }

  /* ===== Loader ===== */
  (function loader() {
    const el = $('#loader-tc');
    const finish = () => { document.body.classList.remove('is-loading'); document.body.classList.add('ready'); startCounters(); };
    if (reduceMotion) { setTimeout(finish, 0); return; } // بعد ما باقي الملف يتقري، عشان العداد متعرّف تحت
    const start = performance.now();
    const dur = 1000;
    (function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = timecode(p * 4.96);
      if (p < 1) requestAnimationFrame(tick); else setTimeout(finish, 120);
    })(start);
  })();

  /* ===== Hero: حيطة الكليبات ===== */
  (function reelWall() {
    const wall = $('#reel-wall');
    const vids = CONFIG.videos;
    for (let c = 0; c < 3; c++) {
      const col = document.createElement('div');
      col.className = 'reel-col';
      const list = vids.filter((_, i) => i % 3 === c);
      const run = [...list, ...list]; // مكرر عشان اللوب يبقى سلس
      run.forEach((id, k) => {
        const tile = document.createElement('div');
        tile.className = 'reel-tile';
        tile.appendChild(makeThumb(id, vids.indexOf(id), k >= list.length));
        col.appendChild(tile);
      });
      wall.appendChild(col);
    }
  })();

  (function lensTicks() {
    const g = $('#lens-ticks');
    let html = '';
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const major = i % 6 === 0;
      const r1 = 146, r2 = major ? 134 : 140;
      html += `<line class="${major ? 'major' : ''}" x1="${150 + Math.cos(a) * r1}" y1="${150 + Math.sin(a) * r1}" x2="${150 + Math.cos(a) * r2}" y2="${150 + Math.sin(a) * r2}"/>`;
    }
    g.innerHTML = html;
  })();

  const profileImg = $('#profile-img');
  if (profileImg && profileImg.complete && !profileImg.naturalWidth) profileImg.remove();

  /* ===== Typing effect ===== */
  (function typing() {
    const el = $('#typed');
    const texts = CONFIG.taglines;
    if (reduceMotion) { el.textContent = texts[0]; return; }
    let t = 0, c = 0, deleting = false;
    (function type() {
      const current = texts[t];
      if (!deleting) {
        el.textContent = current.slice(0, ++c);
        if (c === current.length) { deleting = true; setTimeout(type, 2200); return; }
      } else {
        el.textContent = current.slice(0, --c);
        if (c === 0) { deleting = false; t = (t + 1) % texts.length; }
      }
      setTimeout(type, deleting ? 35 : 70);
    })();
  })();

  /* ===== Counters (مرة واحدة بس) ===== */
  let countersDone = false;
  function startCounters() {
    if (countersDone) return;
    countersDone = true;
    $$('.stat-num').forEach((el) => {
      const target = +el.dataset.target;
      if (reduceMotion) { el.textContent = target; return; }
      const start = performance.now(), dur = 1400;
      (function step(now) {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      })(start);
    });
  }

  /* ===== Ticker ===== */
  (function ticker() {
    const items = CONFIG.tools.map(([ic, label]) => `<span>${icon(ic)}${label}</span>`).join('');
    $('#ticker-track').innerHTML = items + items;
  })();

  /* ===== Navbar ===== */
  const navbar = $('#navbar');
  const navToggle = $('#nav-toggle');
  navToggle.addEventListener('click', () => {
    const open = navbar.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open);
    navToggle.setAttribute('aria-label', open ? 'اقفل القائمة' : 'افتح القائمة');
  });
  $$('.nav-link').forEach((a) => a.addEventListener('click', () => { navbar.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); }));

  /* ===== Packages: كل باقة تراك، والكليبات بطولها الحقيقي ===== */
  if (showPrices) (function packages() {
    const list = $('#pk-list');
    const SCALE = 480; // التايم لاين كله = 8 دقايق
    $('.pk-ruler').innerHTML = Array.from({ length: 9 }, (_, m) => `<span>${m}:00</span>`).join('');
    const drawClips = (lane, p) => {
      const perWeek = Math.ceil(p.reels / p.weeks);
      lane.innerHTML = Array.from({ length: p.reels }, (_, i) => `<i class="${Math.floor(i / perWeek) % 2 ? 'alt' : ''}" style="width:${(p.seconds / SCALE) * 100}%"></i>`).join('');
    };
    const row = (p) => {
      const li = document.createElement('li');
      li.className = 'pk';
      li.innerHTML = `<div class="pk-info"><h3></h3><p class="pk-what"></p><p class="pk-note"></p></div><div class="pk-lane" aria-hidden="true"></div>
        <div class="pk-buy"><output class="pk-price" dir="ltr"></output><button type="button" class="btn btn-ghost">اختارها</button></div>`;
      $('h3', li).textContent = p.name;
      $('.pk-note', li).textContent = p.note;
      const draw = () => { $('.pk-what', li).textContent = packageText(p); $('.pk-price', li).textContent = packagePrice(p); drawClips($('.pk-lane', li), p); };
      draw();
      const btn = $('button', li);
      btn.setAttribute('aria-label', `اختار ${p.name}`);
      if (!client) { const out = $('.pk-price', li); out.classList.add('ask'); out.dir = 'rtl'; }
      btn.addEventListener('click', () => startFromPackage({ ...p }));
      list.appendChild(li);
      return { li, draw };
    };
    CONFIG.packages.forEach(row);

    // صف "على مقاسك": العميل بيحدد العدد والمدة والسعر بيتحسب قدامه
    const own = { id: 'own', name: 'على مقاسك', reels: 4, seconds: 45, weeks: 4, note: '' };
    const { li, draw } = row(own);
    li.classList.add('pk-own');
    const controls = document.createElement('div');
    controls.className = 'pk-controls';
    controls.innerHTML = `<label>عدد الريلز<input type="range" min="1" max="8" step="1" value="${own.reels}" data-k="reels"></label>
      <label>مدة الريل<input type="range" min="30" max="60" step="15" value="${own.seconds}" data-k="seconds"></label>`;
    $('.pk-note', li).replaceWith(controls);
    const label = (el) => el.setAttribute('aria-valuetext', el.dataset.k === 'reels' ? reelsText(own.reels) : `${own.seconds} ثانية`);
    $$('input', controls).forEach((el) => { label(el); el.addEventListener('input', () => { own[el.dataset.k] = +el.value; label(el); draw(); }); });
  })();

  const navMap = { hero: 'hero', services: 'services', grade: 'services', about: 'about', process: 'about', work: 'work', packages: 'packages', brief: 'contact', faq: 'contact', contact: 'contact' };
  const sections = $$('main section[id]');

  /* ===== Scrubber: تايم لاين التقدم تحت ===== */
  const scrubTrack = $('#scrub-track');
  const scrubHead = $('#scrub-head');
  const scrubTc = $('#scrub-tc');
  const TOTAL_SECONDS = 150;
  sections.forEach((sec) => {
    const seg = document.createElement('div');
    seg.className = 'scrub-seg';
    seg.dataset.for = sec.id;
    seg.innerHTML = `<span>${sec.dataset.label || sec.id}</span>`;
    seg.addEventListener('click', () => sec.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }));
    scrubTrack.insertBefore(seg, scrubHead);
  });
  const segs = $$('.scrub-seg');
  function layoutScrubber() {
    sections.forEach((sec, i) => segs[i].style.setProperty('--f', Math.max(sec.offsetHeight, 1)));
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = window.scrollY;
      navbar.classList.toggle('scrolled', y > 30);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
      scrubHead.style.left = `calc(${p * 100}% - 1px)`;
      scrubTc.textContent = timecode(p * TOTAL_SECONDS);
      let current = sections[0].id;
      sections.forEach((sec) => { if (y >= sec.offsetTop - window.innerHeight * 0.35) current = sec.id; });
      segs.forEach((s) => s.classList.toggle('active', s.dataset.for === current));
      const navId = navMap[current] || current;
      $$('.nav-link').forEach((l) => l.classList.toggle('active-link', l.getAttribute('href') === '#' + navId));
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { layoutScrubber(); onScroll(); });
  window.addEventListener('load', () => { layoutScrubber(); onScroll(); });
  layoutScrubber(); onScroll();

  /* ===== Spotlight على كروت الخدمات ===== */
  $$('.service').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  /* ===== Magnetic buttons ===== */
  if (finePointer && !reduceMotion) {
    $$('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ===== Color grade before/after ===== */
  (function grade() {
    const viewer = $('#grade-viewer');
    const range = $('#grade-range');
    const scenes = $$('.grade-scene', viewer);
    range.addEventListener('input', () => viewer.style.setProperty('--pos', `${range.value}%`));

    // مشهد مرسوم بديل لو صورة الفيديو منزلتش
    const fallback = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500' preserveAspectRatio='xMidYMid slice'>
      <defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#2b1b5a'/><stop offset='.45' stop-color='#c2477a'/><stop offset='.7' stop-color='#f59e4a'/><stop offset='1' stop-color='#ffd28a'/></linearGradient>
      <radialGradient id='g' cx='.5' cy='.5' r='.5'><stop offset='0' stop-color='#fff6d8'/><stop offset='1' stop-color='#ffb347' stop-opacity='0'/></radialGradient></defs>
      <rect width='400' height='500' fill='url(#s)'/><circle cx='250' cy='300' r='110' fill='url(#g)'/><circle cx='250' cy='300' r='42' fill='#fff1c9'/>
      <path d='M0 330 L70 270 L130 310 L200 240 L280 300 L340 260 L400 300 V500 H0Z' fill='#5b2a6e' opacity='.75'/>
      <path d='M0 380 L90 330 L170 370 L260 320 L330 360 L400 340 V500 H0Z' fill='#2c1440'/>
      <path d='M0 430 Q200 400 400 440 V500 H0Z' fill='#140a22'/>
      <g fill='#0b0614'><circle cx='130' cy='352' r='11'/><path d='M118 365 h24 l6 60 h-36z'/><rect x='136' y='372' width='26' height='5' rx='2' transform='rotate(-25 136 372)'/></g></svg>`;
    const setBg = (url, size = 'cover') => scenes.forEach((s) => { s.style.backgroundImage = `url("${url}")`; s.style.backgroundSize = size; });
    setBg(`data:image/svg+xml,${encodeURIComponent(fallback)}`);
    const id = CONFIG.gradeVideo;
    const sources = [...new Set([CONFIG.gradeFrame || 'maxres3', 'maxresdefault', 'hq3', 'hqdefault'])].map((n) => `https://i.ytimg.com/vi/${id}/${n}.jpg`);
    let i = 0;
    const probe = new Image();
    const next = () => { if (i < sources.length) probe.src = sources[i++]; };
    probe.onload = () => {
      const W = probe.naturalWidth, H = probe.naturalHeight;
      if (W <= 120) { next(); return; }
      // الصورة 16:9 (أو 4:3 بشرايط) والفيديو الطولي 9:16 في نصها: بنكبّرها لحد ما الطولي بس يملا الإطار
      const ch = Math.min(H, (W * 9) / 16), cw = (ch * 9) / 16;
      setBg(probe.src, `${((W / cw) * 101).toFixed(2)}% ${((H / ch) * 101).toFixed(2)}%`);
    };
    probe.onerror = next;
    next();
  })();

  /* ===== Skills timeline ===== */
  (function skills() {
    const panel = $('.timeline-panel');
    const tracks = $('#skills-wrap');
    const playhead = $('.tl-playhead', panel);
    const tcEl = $('#tl-tc');
    const wave = $('#waveform');

    function drawWave() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = wave.clientWidth, h = wave.clientHeight;
      if (!w || !h) return;
      wave.width = w * dpr; wave.height = h * dpr;
      const ctx = wave.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.fillStyle = 'rgba(46, 196, 182, 0.75)';
      let seed = 7;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (let x = 0; x < w; x += 3) {
        const env = 0.35 + 0.65 * Math.abs(Math.sin(x / 38)) * (0.6 + 0.4 * Math.sin(x / 11));
        const bh = Math.max(2, env * rnd() * (h - 8));
        ctx.fillRect(x, (h - bh) / 2, 2, bh);
      }
    }
    const waveObs = new ResizeObserver(drawWave);
    waveObs.observe(wave);

    let raf = null;
    function runPlayhead() {
      if (reduceMotion) return;
      const start = performance.now();
      const loop = (now) => {
        const lane = $('.track-lane', tracks);
        const laneW = lane ? lane.clientWidth : 0;
        const p = ((now - start) / 6000) % 1;
        playhead.style.setProperty('--ph', `${p * laneW}px`);
        tcEl.textContent = timecode(p * 30);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    const skillObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          $$('.track[data-pct]', tracks).forEach((tr, i) => {
            const clip = $('.clip', tr);
            setTimeout(() => { clip.style.width = `${tr.dataset.pct}%`; }, reduceMotion ? 0 : i * 120);
          });
          if (!raf) runPlayhead();
        } else if (raf) { cancelAnimationFrame(raf); raf = null; }
      });
    }, { threshold: 0.3 });
    skillObs.observe(panel);
  })();

  /* ===== Work grid ===== */
  const grid = $('#work-grid');
  const vids = CONFIG.videos;
  $('#work-count').textContent = vids.length;
  vids.forEach((id, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'work-card';
    card.setAttribute('aria-label', `شغّل الفيديو رقم ${i + 1}`);
    if (i >= CONFIG.workInitial) card.classList.add('is-hidden');
    card.appendChild(makeThumb(id, i));
    const meta = document.createElement('div');
    meta.className = 'work-meta';
    meta.innerHTML = `<span class="clip-id">CLIP ${pad(i + 1)}</span><span class="play">${icon('i-play')}</span>`;
    card.appendChild(meta);
    card.addEventListener('click', () => openVideo(i));
    grid.appendChild(card);
  });
  const workToggle = $('#work-toggle');
  if (vids.length <= CONFIG.workInitial) workToggle.parentElement.remove();
  else {
    let expanded = false;
    workToggle.addEventListener('click', () => {
      expanded = !expanded;
      $$('.work-card', grid).forEach((c, i) => c.classList.toggle('is-hidden', !expanded && i >= CONFIG.workInitial));
      $('span', workToggle).textContent = expanded ? 'اعرض أقل' : `اعرض كل الشغل (${vids.length})`;
      $('svg', workToggle).style.transform = expanded ? 'rotate(45deg)' : '';
      if (!expanded) $('#work').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      layoutScrubber();
    });
    $('span', workToggle).textContent = `اعرض كل الشغل (${vids.length})`;
  }

  /* ===== Custom cursor على الفيديوهات ===== */
  if (finePointer) {
    const cursor = $('#cursor');
    let cx = 0, cy = 0;
    window.addEventListener('pointermove', (e) => { cx = e.clientX; cy = e.clientY; cursor.style.left = `${cx}px`; cursor.style.top = `${cy}px`; }, { passive: true });
    grid.addEventListener('pointerover', (e) => { if (e.target.closest('.work-card')) cursor.classList.add('on'); });
    grid.addEventListener('pointerout', (e) => { if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest('.work-card')) cursor.classList.remove('on'); });
  }

  /* ===== Video modal + بلاير مخصوص =====
     الفيديوهات مرفوعة على يوتيوب 16:9 والطولي في نصها، فلو اتعرضت عادي بتطلع صغيرة.
     الحل: الفريم بيتكبّر والجناب السودا بتتقص، والكنترولز بتاعتنا بدل بتاعة يوتيوب.
     لو مكتبة يوتيوب منزلتش لأي سبب، بيرجع للمشغل العادي بكنترولز يوتيوب. */
  const modal = $('#video-modal');
  const frame = $('#modal-frame');
  const iframe = $('#modal-iframe');
  const seek = $('#vp-seek');
  const timeEl = $('#vp-time');
  const playBtn = $('#vp-play');
  const muteBtn = $('#vp-mute');
  const fullBtn = $('#vp-full');
  const errBox = $('#vp-error');
  let current = 0, lastFocus = null;
  let player = null, ready = false, native = false, wantId = null, ticker = null, dragging = false, startTimer = null;

  const fmt = (t) => { t = Math.max(0, Math.floor(t || 0)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const setIcon = (btn, name, label) => { $('use', btn).setAttribute('href', `#${name}`); btn.setAttribute('aria-label', label); };
  const embedUrl = (id, controls) => {
    const p = new URLSearchParams({ autoplay: 1, rel: 0, playsinline: 1, modestbranding: 1, iv_load_policy: 3, enablejsapi: 1, controls: controls ? 1 : 0, fs: controls ? 1 : 0, disablekb: controls ? 0 : 1, origin: location.origin });
    return `https://www.youtube.com/embed/${id}?${p}`;
  };

  let ytPromise = null;
  function loadYT() {
    if (ytPromise) return ytPromise;
    ytPromise = new Promise((resolve, reject) => {
      if (window.YT && window.YT.Player) { resolve(); return; }
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); resolve(); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = reject;
      document.head.appendChild(s);
      setTimeout(() => reject(new Error('timeout')), 8000);
    });
    return ytPromise;
  }

  function goNative() {
    if (native) return;
    native = true;
    clearTimeout(startTimer);
    frame.classList.add('native');
    if (!modal.hidden) iframe.src = embedUrl(vids[current], true);
  }

  function resetUI() {
    frame.classList.remove('playing', 'tap');
    errBox.hidden = true;
    seek.value = 0; seek.style.setProperty('--p', '0%');
    timeEl.textContent = '0:00 / 0:00';
    setIcon(playBtn, 'i-play', 'شغّل');
  }

  function tick() {
    if (!ready || dragging) return;
    const d = player.getDuration() || 0, t = player.getCurrentTime() || 0;
    const p = d ? (t / d) * 100 : 0;
    seek.value = Math.round(p * 10);
    seek.style.setProperty('--p', `${p}%`);
    timeEl.textContent = `${fmt(t)} / ${fmt(d)}`;
  }

  // لو المتصفح منع التشغيل التلقائي (ساعات على الآيفون): بعد شوية بنخلي اللمسة تروح ليوتيوب مباشرة
  function armStartCheck() {
    clearTimeout(startTimer);
    startTimer = setTimeout(() => {
      if (!ready || native || modal.hidden) return;
      const st = player.getPlayerState();
      if (st !== 1 && st !== 3) frame.classList.add('tap');
    }, 3500);
  }

  function createPlayer(id) {
    wantId = id;
    iframe.src = embedUrl(id, false);
    loadYT().then(() => {
      if (native) return;
      player = new YT.Player(iframe, {
        events: {
          onReady: () => {
            ready = true;
            if (modal.hidden) { player.stopVideo(); return; }
            if (wantId !== vids[current]) player.loadVideoById(vids[current]);
            else player.playVideo();
            armStartCheck();
          },
          onStateChange: (e) => {
            const playing = e.data === 1;
            frame.classList.toggle('playing', playing);
            if (playing) frame.classList.remove('tap');
            setIcon(playBtn, playing ? 'i-pause' : 'i-play', playing ? 'وقّف' : 'شغّل');
            tick();
          },
          onError: () => { errBox.hidden = false; $('#vp-error-link').href = `https://www.youtube.com/watch?v=${vids[current]}`; }
        }
      });
    }).catch(goNative);
  }

  function loadVideo(i) {
    current = (i + vids.length) % vids.length;
    const id = vids[current];
    $('#modal-yt').href = `https://www.youtube.com/watch?v=${id}`;
    $('#modal-count').textContent = `${current + 1} / ${vids.length}`;
    resetUI();
    if (native) { iframe.src = embedUrl(id, true); return; }
    if (ready) { player.loadVideoById(id); armStartCheck(); }
    else if (!player) createPlayer(id);
  }

  function togglePlay() {
    if (!ready) return;
    if (player.getPlayerState() === 1) player.pauseVideo(); else player.playVideo();
  }
  function toggleMute() {
    if (!ready) return;
    const m = !player.isMuted();
    if (m) player.mute(); else player.unMute();
    setIcon(muteBtn, m ? 'i-mute' : 'i-volume', m ? 'شغّل الصوت' : 'اكتم الصوت');
  }
  function toggleFull() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (frame.requestFullscreen) frame.requestFullscreen().catch(() => {});
  }

  $('#vp-hit').addEventListener('click', togglePlay);
  playBtn.addEventListener('click', togglePlay);
  muteBtn.addEventListener('click', toggleMute);
  if (document.fullscreenEnabled) {
    fullBtn.addEventListener('click', toggleFull);
    document.addEventListener('fullscreenchange', () => {
      const on = document.fullscreenElement === frame;
      setIcon(fullBtn, on ? 'i-shrink' : 'i-expand', on ? 'اخرج من ملء الشاشة' : 'ملء الشاشة');
    });
  } else fullBtn.remove(); // الآيفون مبيدعمش ملء الشاشة للعناصر دي
  seek.addEventListener('input', () => {
    dragging = true;
    seek.style.setProperty('--p', `${seek.value / 10}%`);
    if (ready) timeEl.textContent = `${fmt((seek.value / 1000) * player.getDuration())} / ${fmt(player.getDuration())}`;
  });
  seek.addEventListener('change', () => {
    if (ready) player.seekTo((seek.value / 1000) * player.getDuration(), true);
    dragging = false;
  });

  function openVideo(i) {
    lastFocus = document.activeElement;
    modal.hidden = false;
    loadVideo(i);
    document.body.style.overflow = 'hidden';
    $('#cursor').classList.remove('on');
    $('#close-btn').focus();
    clearInterval(ticker);
    ticker = setInterval(tick, 250);
  }
  function closeVideo() {
    if (modal.hidden) return;
    if (document.fullscreenElement) document.exitFullscreen();
    modal.hidden = true;
    clearInterval(ticker);
    clearTimeout(startTimer);
    if (ready) player.stopVideo();
    else if (native) iframe.src = 'about:blank';
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  $$('[data-close]', modal).forEach((el) => el.addEventListener('click', closeVideo));
  $('#modal-next').addEventListener('click', () => loadVideo(current + 1));
  $('#modal-prev').addEventListener('click', () => loadVideo(current - 1));
  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    const onControl = e.target.closest && e.target.closest('button, a, input');
    if (e.key === 'Escape' && !document.fullscreenElement) closeVideo();
    if (e.key === 'ArrowLeft' && e.target !== seek) loadVideo(current + 1); // RTL: الشمال = اللي بعده
    if (e.key === 'ArrowRight' && e.target !== seek) loadVideo(current - 1);
    if ((e.key === ' ' && !onControl) || e.key === 'k' || e.key === 'K') { e.preventDefault(); togglePlay(); }
    if (e.key === 'm' || e.key === 'M') toggleMute();
    if ((e.key === 'f' || e.key === 'F') && document.fullscreenEnabled) toggleFull();
    if (e.key === 'Tab') {
      const f = $$('button:not([tabindex="-1"]), a[href], input', modal).filter((el) => el.offsetParent !== null);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ===== Contact ===== */
  const mailLink = $('#mail-link');
  mailLink.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('مشروع فيديو جديد')}`;
  $('#mail-text').textContent = CONFIG.email;
  const waLink = $('#wa-link');
  if (hasWhatsApp) waLink.href = `https://wa.me/${CONFIG.whatsapp}`;
  else waLink.remove();
  $('#copy-mail').addEventListener('click', async () => {
    toast((await copyText(CONFIG.email)) ? 'الإيميل اتنسخ' : CONFIG.email);
  });
  $('#year').textContent = new Date().getFullYear();

  /* ===== Brief assistant ===== */
  (function briefAssistant() {
    const body = $('#chat-body');
    const input = $('#chat-input');
    const status = $('#chat-status');
    const lengthsBy = {
      short: ['أقل من 30 ثانية', '30 – 60 ثانية', '1 – 3 دقايق'],
      youtube: ['أقل من 5 دقايق', '5 – 15 دقيقة', 'أكتر من 15 دقيقة'],
      ad: ['15 ثانية', '30 ثانية', '60 ثانية'],
      other: ['أقل من دقيقة', '1 – 5 دقايق', 'أكتر من 5 دقايق']
    };
    const steps = [
      { key: 'type', label: 'نوع الفيديو', q: `أهلاً! أنا مساعد البريف بتاع ${CONFIG.name}. هسألك كام سؤال سريع وأكتبلك بريف جاهز.\nنوع الفيديو اللي محتاجه إيه؟`,
        options: [['ريلز / تيك توك / شورتس', 'i-vertical', 'short'], ['فيديو يوتيوب', 'i-wide', 'youtube'], ['إعلان لبراند أو منتج', 'i-megaphone', 'ad'], ['بودكاست', 'i-mic', 'podcast'], ['موشن جرافيك', 'i-shapes', 'motion'], ['حاجة تانية', 'i-spark', 'other']] },
      { key: 'count', label: 'العدد', q: 'تمام. محتاج كام فيديو؟', options: [['فيديو واحد'], ['من 2 لـ 5'], ['من 6 لـ 10'], ['باقة شهرية (+10)']] },
      { key: 'length', label: 'المدة', q: 'مدة الفيديو النهائي تقريبًا قد إيه؟', options: () => (lengthsBy[answers.typeKey] || lengthsBy.other).map((l) => [l]) },
      { key: 'style', label: 'الستايل', q: 'الستايل اللي في دماغك؟', options: [['سريع وحماسي'], ['هادي وسينمائي'], ['تعليمي وواضح'], ['فخم وراقي'], ['لسه مش متأكد']] },
      { key: 'extras', label: 'الإضافات', multi: true, q: 'عايز تضيف إيه؟ تقدر تختار أكتر من حاجة.', options: [['كابشن وترجمة'], ['تلوين'], ['مؤثرات صوتية ومزيكا'], ['موشن جرافيك'], ['ثمبنيل'], ['مقاسات لكذا منصة']] },
      { key: 'deadline', label: 'الميعاد', q: 'محتاجه إمتى؟', options: [['مستعجل', null, 'urgent'], ['خلال أسبوع'], ['مفيش استعجال']] },
      { key: 'name', label: 'الاسم / ملاحظات', text: true, q: 'آخر سؤال: اسمك أو اسم البراند؟ ولو عندك أي ملاحظة اكتبها في نفس السطر.', placeholder: 'مثال: أحمد — قناة طبخ على يوتيوب' }
    ];
    const PRICED = ['type', 'count', 'length']; // الأسئلة اللي الباقة بتجاوب عليها
    let answers = {};
    let stepIndex = 0;
    let started = false;
    let timers = [];

    const scrollChat = () => { body.scrollTop = body.scrollHeight; };
    function addMsg(text, who) {
      const m = document.createElement('div');
      m.className = `msg ${who}`;
      m.textContent = text;
      body.appendChild(m);
      scrollChat();
      return m;
    }
    function botSay(text, then) {
      status.textContent = 'بيكتب…';
      const typing = document.createElement('div');
      typing.className = 'msg bot typing';
      typing.innerHTML = '<i></i><i></i><i></i>';
      body.appendChild(typing);
      scrollChat();
      const delay = reduceMotion ? 0 : Math.min(400 + text.length * 8, 1100);
      timers.push(setTimeout(() => { typing.remove(); addMsg(text, 'bot'); status.textContent = 'متصل'; if (then) then(); }, delay));
    }
    function chip(label, iconId, onClick, extraClass = '') {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `chip ${extraClass}`.trim();
      b.innerHTML = iconId ? icon(iconId) : '';
      b.appendChild(document.createTextNode(label));
      b.addEventListener('click', onClick);
      return b;
    }
    function ask() {
      const step = steps[stepIndex];
      input.innerHTML = '';
      botSay(step.q, () => renderInput(step));
    }
    function renderInput(step) {
      input.innerHTML = '';
      if (step.text) {
        const form = document.createElement('form');
        const field = document.createElement('input');
        field.type = 'text'; field.placeholder = step.placeholder; field.maxLength = 160; field.setAttribute('aria-label', step.q);
        const send = document.createElement('button');
        send.type = 'submit'; send.className = 'chip primary'; send.textContent = 'ابعت';
        form.append(field, send);
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const v = field.value.trim();
          if (!v) { field.focus(); toast('اكتب اسمك أو اسم البراند'); return; }
          answer(step, v);
        });
        input.appendChild(form);
        if (finePointer) field.focus({ preventScroll: true });
        return;
      }
      const opts = typeof step.options === 'function' ? step.options() : step.options;
      if (step.multi) {
        const picked = new Set();
        opts.forEach(([label]) => {
          const b = chip(label, null, () => {
            picked.has(label) ? picked.delete(label) : picked.add(label);
            b.setAttribute('aria-pressed', picked.has(label));
          });
          b.setAttribute('aria-pressed', 'false');
          input.appendChild(b);
        });
        input.appendChild(chip('تمام، كمّل', 'i-check', () => answer(step, picked.size ? [...picked].join('، ') : 'مش محتاج إضافات', [...picked]), 'primary'));
        return;
      }
      opts.forEach(([label, ic, key]) => input.appendChild(chip(label, ic, () => answer(step, label, key))));
    }
    function answer(step, value, meta) {
      answers[step.key] = value;
      if (step.key === 'type') answers.typeKey = meta;
      if (step.key === 'extras') answers.extrasList = meta || [];
      if (step.key === 'deadline') answers.urgent = meta === 'urgent';
      addMsg(value, 'user');
      input.innerHTML = '';
      stepIndex++;
      if (stepIndex < steps.length) ask();
      else botSay('تمام كده! ده البريف بتاعك:', showBrief);
    }
    function tips() {
      const t = [];
      const k = answers.typeKey, ex = answers.extrasList || [];
      if (k === 'short') t.push('هنبدأ بأقوى لقطة عندك، لأن أول 3 ثواني هي اللي بتقرر الناس هتكمل ولا لأ.', 'صوّر فيرتيكال 9:16 لو تقدر، أو سيب مساحة حوالين الموضوع.');
      if (k === 'youtube') t.push('ابعت السكريبت أو النقط الأساسية عشان أرتب القصة صح.', 'لو عندك B-roll أو تسجيل شاشة ابعته مع الفوتيج.');
      if (k === 'ad') t.push('ابعت اللوجو وألوان البراند والفونت لو موجودين.', 'حدد الرسالة الأساسية والجملة اللي عايز الناس تعملها في الآخر.');
      if (k === 'podcast') t.push('لو التسجيل بأكتر من كاميرا، ابعت كل كاميرا لوحدها ومعاها الصوت.');
      if (k === 'motion' || ex.includes('موشن جرافيك')) t.push('ابعت أي ريفرنس عاجبك عشان نتفق على الستايل بسرعة.');
      if (ex.includes('تلوين')) t.push('لو مصوّر LOG، ابعت الفوتيج الأصلي من غير ضغط.');
      if (ex.includes('مؤثرات صوتية ومزيكا')) t.push('لو فيه مزيكا معينة في دماغك، ابعت اللينك بتاعها.');
      if (answers.urgent) t.push('ابعت كل الفوتيج مرة واحدة على Drive عشان نكسب وقت، وهأكدلك أقرب ميعاد أقدر أسلّم فيه.');
      t.push('ارفع الفوتيج على Google Drive أو WeTransfer بالجودة الأصلية، مش على واتساب.');
      return [...new Set(t)].slice(0, 4);
    }
    function briefRows() {
      const rows = steps.map((s) => [s.label, answers[s.key]]);
      const p = answers.pack;
      return p ? [['الباقة', `${p.name} (${packageText(p)})`], ...(client ? [['العميل', client.name]] : []), ['سعر الباقة', client ? packagePrice(p) : 'محتاج أعرفه حسب بلدي'], ...rows.slice(PRICED.length)] : rows;
    }
    function briefText() {
      const lines = briefRows().map(([label, value]) => `• ${label}: ${value}`);
      return `أهلاً ${CONFIG.name}، ده بريف مشروعي:\n${lines.join('\n')}\n\n(اتعمل من مساعد البريف على موقعك)`;
    }
    function showBrief() {
      const card = document.createElement('div');
      card.className = 'msg bot brief-card';
      const h = document.createElement('h4');
      h.innerHTML = icon('i-spark');
      h.appendChild(document.createTextNode('بريف المشروع'));
      const dl = document.createElement('dl');
      briefRows().forEach(([label, value]) => {
        const dt = document.createElement('dt'); dt.textContent = label;
        const dd = document.createElement('dd'); dd.dir = 'auto'; dd.textContent = value;
        dl.append(dt, dd);
      });
      const tipsBox = document.createElement('div');
      tipsBox.className = 'tips';
      tipsBox.innerHTML = '<strong>عشان نبدأ أسرع</strong>';
      const ul = document.createElement('ul');
      tips().forEach((t) => { const li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
      tipsBox.appendChild(ul);
      card.append(h, dl, tipsBox);
      body.appendChild(card);
      scrollChat();

      const text = briefText();
      input.innerHTML = '';
      if (hasWhatsApp) {
        const wa = document.createElement('a');
        wa.className = 'chip primary'; wa.target = '_blank'; wa.rel = 'noopener';
        wa.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
        wa.innerHTML = `${icon('i-chat')}ابعت على واتساب`;
        input.appendChild(wa);
      }
      const mail = document.createElement('a');
      mail.className = `chip ${hasWhatsApp ? '' : 'primary'}`.trim();
      mail.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('بريف مشروع فيديو')}&body=${encodeURIComponent(text)}`;
      mail.innerHTML = `${icon('i-mail')}ابعت على Gmail`;
      input.appendChild(mail);
      input.appendChild(chip('انسخ البريف', 'i-copy', async () => toast((await copyText(text)) ? 'البريف اتنسخ' : 'مقدرتش أنسخ، حدد النص يدوي')));
    }
    function reset() {
      timers.forEach(clearTimeout); timers = [];
      answers = {}; stepIndex = 0;
      body.innerHTML = ''; input.innerHTML = '';
      ask();
    }
    // اختيار باقة: بنبدأ البريف من بعد النوع والعدد والمدة لأنهم معروفين
    startFromPackage = (p) => {
      timers.forEach(clearTimeout); timers = [];
      started = true;
      answers = { pack: p, typeKey: 'short', type: 'ريلز / تيك توك / شورتس', count: reelsText(p.reels), length: `${p.seconds} ثانية` };
      stepIndex = PRICED.length;
      body.innerHTML = ''; input.innerHTML = '';
      addMsg(`عايز ${p.name}: ${packageText(p)}`, 'user');
      $(window.innerWidth <= 900 ? '#chat' : '#brief').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      const chat = $('#chat');
      chat.tabIndex = -1; chat.focus({ preventScroll: true });
      botSay(`تمام، ${client ? `سعرها ${packagePrice(p)}` : 'السعر بيتحدد حسب بلدك، وهبعتهولك مع الرد'}. فاضل كام سؤال وأكتبلك البريف.`, ask);
    };
    $('#chat-reset').addEventListener('click', reset);
    const chatObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !started) { started = true; ask(); chatObs.disconnect(); }
    }, { threshold: 0.35 });
    chatObs.observe($('#chat'));
  })();

  /* ===== Three.js: خلفية جسيمات (بتقف لما التاب يستخبى) ===== */
  (function background() {
    const canvas = $('#bg-canvas');
    if (!window.THREE) { canvas.remove(); return; }
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' }); }
    catch (e) { canvas.remove(); return; }
    const isSmall = window.innerWidth < 700;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 6;

    // نقطة دايرية ناعمة بدل المربعات
    const dot = document.createElement('canvas');
    dot.width = dot.height = 64;
    const dctx = dot.getContext('2d');
    const grad = dctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.6)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    dctx.fillStyle = grad; dctx.fillRect(0, 0, 64, 64);
    const sprite = new THREE.CanvasTexture(dot);

    const COUNT = isSmall ? 700 : 1500;
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    // Tungsten Amber: كهرماني، برتقالي، أبيض دافي، ولمسة تيل صغيرة
    const c1 = new THREE.Color('#ffaa2b'), c2 = new THREE.Color('#ff7a1a'), c3 = new THREE.Color('#fff1d6'), c4 = new THREE.Color('#2ec4b6');
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
      const r = Math.random();
      const c = r < 0.5 ? c1 : r < 0.8 ? c2 : r < 0.93 ? c3 : c4;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({ size: 0.07, map: sprite, vertexColors: true, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    // Bokeh: دواير نور كبيرة برا الفوكس، كهرماني وبرتقالي
    const BOKEH = isSmall ? 18 : 40;
    const bpos = new Float32Array(BOKEH * 3);
    const bcol = new Float32Array(BOKEH * 3);
    for (let i = 0; i < BOKEH; i++) {
      bpos[i * 3] = (Math.random() - 0.5) * 18;
      bpos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      bpos[i * 3 + 2] = -2 - Math.random() * 6;
      const c = Math.random() < 0.6 ? c1 : c2;
      bcol[i * 3] = c.r; bcol[i * 3 + 1] = c.g; bcol[i * 3 + 2] = c.b;
    }
    const bgeo = new THREE.BufferGeometry();
    bgeo.setAttribute('position', new THREE.BufferAttribute(bpos, 3));
    bgeo.setAttribute('color', new THREE.BufferAttribute(bcol, 3));
    const bmat = new THREE.PointsMaterial({ size: isSmall ? 0.9 : 1.1, map: sprite, vertexColors: true, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false });
    const bokeh = new THREE.Points(bgeo, bmat);
    scene.add(bokeh);

    const mouse = { x: 0, y: 0 };
    window.addEventListener('pointermove', (e) => { mouse.x = (e.clientX / window.innerWidth - 0.5) * 2; mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2; }, { passive: true });
    window.addEventListener('resize', () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); });

    if (reduceMotion) { renderer.render(scene, camera); return; }
    let running = true;
    document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) requestAnimationFrame(animate); });
    function animate() {
      if (!running) return;
      requestAnimationFrame(animate);
      const scrollP = window.scrollY * 0.00025;
      points.rotation.y += 0.00035;
      points.rotation.x = scrollP;
      bokeh.rotation.y -= 0.00018;
      bokeh.position.y = Math.sin(performance.now() * 0.00012) * 0.4 + scrollP * 2;
      camera.position.x += (mouse.x * 0.4 - camera.position.x) * 0.03;
      camera.position.y += (mouse.y * 0.4 - camera.position.y) * 0.03;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    }
    animate();
  })();
}
