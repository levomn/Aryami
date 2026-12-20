/* ===== كل النصوص القابلة للتعديل هنا ===== */
var SITE = {
  // تاريخ بداية صداقتكما (سنة-شهر-يوم)
  start: '2026-03-02',

  // بطاقتا "نحن الاثنتان"
  duo: [
    { img: 'images/her.jpg', name: 'أريَامِي',  char: 'NANA', why: 'فَقط حِين أبصرهَا، يتَذكركِ خَافقِي.' },
    { img: 'images/me.jpg',  name: 'آيَل', char: 'HACHI', why: 'أرَاها تُشبه القَليل مني، لنكوّن دو جيّد.' }
  ],

  // ضعي رابط كل أغنية في url (يوتيوب أو سبوتيفاي...). إن تُرك فارغًا يظهر الاسم بلا رابط.
  // note: سطر يظهر تحت الأغنية (اختياري)، اكتبي فيه ما تشائين
  // start: ثانية بدء المقطع (اختياري). مثال: start: 75 يعني أن الأغنية تبدأ من الدقيقة 1:15
  songs: [
    { title: 'جديدي أنت',     artist: 'وليد الشامي',          url: 'https://www.youtube.com/watch?v=fuOKAzsB0F4', start: 0,
      note: ' مَدام أنِك دَخلت القَلب ومَا استأذَنت، تمنّى وِش تَبي وأتركنِي اتمنَاك، أحد يوصَل موَاصِلك؟ موَاصِلك لأنك أنت، حَبيبي الِي أحبك وأعشَقك وأهوَاكك.' },
    { title: 'In My Room',    artist: 'Julia Wolf',           url: 'https://youtu.be/AhaISeg6zpE?si=wmAVJpTOoeFerKTz' },
    { title: "Can't Lie",     artist: 'bbdalena',             url: 'https://www.youtube.com/watch?v=TeaaRmJ2ZqQ' },
    { title: 'Stress Relief', artist: 'late night drive home', url: 'https://www.youtube.com/watch?v=g2i-u-9A7UA' }
  ],
 
  poems: [
    { lines: ['أمرُّ على الديارِ ديارِ ليلى','أقبّلُ ذا الجدارَ وذا الجدارا'], by: 'قيس بن الملوّح' },
    { lines: ['وما حبُّ الديارِ شغفنَ قلبي','ولكنْ حبُّ مَن سكنَ الديارا'],     by: 'قيس بن الملوّح' }
  ],
 
  memories: [
    { date: 'The beginning', text: ' ما كنت أدري وقتها أن شخص من قروب عشوائي راح يكون جزء من أيامي، ومن التفاصيل الي اتمنى إنها ما تنتهي.'},
    { date: 'A fav memory', text: 'لو جاتني فرصة أعيش وحدة من لحظاتنا مرة ثانية، بتلقاني محتار لأني اشوف كل لحظاتنا مميزة، يكفي أنك موجود هذا لحاله مميز.' },
    { date: 'Ma fav person', text: 'أنت من الأشخاص الي ما يحتاج وجودهم لمناسبة معينة عشان يكون جميل على الخاطر، وما يحتاج قربهم لسبب عشان نكون مطمئنين.' }
  ],
 
  wishes: [
    'أنتِ مِن أجمل ما سَاقته إليّ الأقدار بلَا ميعَاد.',
    'فلَا يخَامرنّكِ شكٌّ فِي مكَانتكِ عندِي.',
    'أحب أنكِ أنتِ، بكُل مَا فيكِ مِن دقَائق وتفَاصيل.',
    'مهما كبرنا، سأبقى أختاركِ في كل مرة.',
    'زوط.',
    'بكِ تستَحِق الأيَام أن تُخلّد بذكرَاها.'
  ]
};
 
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
 
  /* أجنحة خلف العنوان */
  var f = '';
  [[430, 46, .95], [310, 36, .8]].forEach(function (q, k) {
    for (var a = -45; a <= 65; a += 12) {
      var L = q[0] * (1 - Math.abs(a - 10) / 260);
      f += '<ellipse cx="' + (-L) + '" rx="' + L + '" ry="' + q[1] + '" transform="rotate(' + (a + k * 6) + ')" fill="url(#fg)" stroke="currentColor" stroke-opacity=".3" opacity="' + q[2] + '"/>';
    }
  });
  $('.hero').insertAdjacentHTML('afterbegin',
    '<svg class="wings" viewBox="-500 -300 1000 600" aria-hidden="true"><defs><linearGradient id="fg" x1="1" x2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient></defs><g>' + f + '</g><g transform="scale(-1,1)">' + f + '</g></svg>');
 
  /* نحن الاثنتان */
  function rnd(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function constel(seed) {
    var r = rnd(seed), P = [], i, h = '';
    for (i = 0; i < 9; i++) P.push([8 + r() * 84, 6 + r() * 88]);
    P.sort(function (a, b) { return a[0] - b[0]; });
    for (i = 0; i < P.length - 1; i++) h += '<line x1="' + P[i][0] + '" y1="' + P[i][1] + '" x2="' + P[i + 1][0] + '" y2="' + P[i + 1][1] + '"/>';
    for (i = 0; i < P.length; i++) h += '<circle cx="' + P[i][0] + '" cy="' + P[i][1] + '" r="' + (.8 + r() * 1.2) + '"/>';
    return '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + h + '</svg>';
  }
  $('#duoBox').innerHTML = SITE.duo.map(function (d, k) {
    return '<div class="who glass">' + constel(31 + k * 17) + '<div class="disc"><img src="' + d.img + '" alt="' + esc(d.name) + '"></div><b>' + esc(d.name) + '</b><small>' + esc(d.char) + '<br>' + esc(d.why) + '</small></div>' + (k === 0 ? '<div class="amp script">&amp;</div>' : '');
  }).join('');
 
  /* ما تحبّينه + نافذة (الصور والنصوص موجودة في index.html) */
  var modal = $('#modal');
  $('#tags').addEventListener('click', function (e) {
    var b = e.target.closest('.tag'); if (!b) return;
    var box = b.parentNode.querySelector('.lovedata');
    $('#mimg').src = box.querySelector('img').getAttribute('src'); $('#mimg').alt = b.textContent;
    $('#mtext').textContent = box.querySelector('p').textContent;
    modal.hidden = false; modal.querySelector('.x').focus();
  });
  modal.addEventListener('click', function (e) { if (e.target === modal || e.target.className === 'x') modal.hidden = true; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') modal.hidden = true; });
 
  /* الرسالة المختومة */
  $('#seal').addEventListener('click', function () {
    $('#sealWrap').classList.add('broke');
    setTimeout(function () { $('#letter').classList.add('open'); }, reduce ? 0 : 350);
  });
 
  /* الأغاني */
  $('#tracks').innerHTML = SITE.songs.map(function (s, i) {
    var n = ('0' + (i + 1)).slice(-2);
    var inner = '<span class="n">' + n + '</span><span><b>' + esc(s.title) + '</b><em>' + esc(s.artist) + '</em></span><span class="pl" aria-hidden="true">▶</span>';
    var link = s.url && s.start ? s.url + (s.url.indexOf('?') > -1 ? '&' : '?') + 't=' + s.start : s.url;
    var row = s.url ? '<a class="track" href="' + esc(link) + '" target="_blank" rel="noopener">' + inner + '</a>' : '<div class="track off">' + inner + '</div>';
    return row + (s.note ? '<p class="tnote">' + esc(s.note) + '</p>' : '');
  }).join('');
 
  /* الشعر والذكريات */
  $('#poems').innerHTML = SITE.poems.map(function (p) {
    return '<div class="verse disp">' + p.lines.map(esc).join('<br>') + '<small>' + esc(p.by) + '</small></div>';
  }).join('');
  $('#tl').innerHTML = SITE.memories.map(function (m) {
    return '<div><em>' + esc(m.date) + '</em>' + esc(m.text) + '</div>';
  }).join('');
 
  /* الأمنية + شهاب */
  var w = $('#wishText'), last = -1, sh = $('#shoot');
  $('#orb').addEventListener('click', function () {
    var n; do { n = Math.floor(Math.random() * SITE.wishes.length); } while (n === last && SITE.wishes.length > 1);
    last = n;
    sh.classList.remove('go'); sh.style.top = (Math.random() * 30) + '%'; void sh.offsetWidth; sh.classList.add('go');
    w.style.opacity = 0;
    setTimeout(function () { w.textContent = SITE.wishes[n]; w.style.opacity = 1; }, 450);
  });
  try { $('#days').textContent = Math.max(0, Math.floor((Date.now() - new Date(SITE.start)) / 864e5)).toLocaleString('ar-EG'); } catch (e) {}
 
  /* سماء نجوم ثابتة خلف الصفحة */
  var c = $('#stars'), x = c.getContext('2d'), W, H, S = [];
  function size() {
    W = c.width = innerWidth; H = c.height = innerHeight; S = [];
    var n = Math.min(170, Math.floor(W * H / 7500));
    for (var i = 0; i < n; i++) S.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.2 + .25, p: Math.random() * 6.28, s: Math.random() * .025 + .006 });
  }
  function draw() {
    x.clearRect(0, 0, W, H); x.fillStyle = '#cfe0ff';
    for (var i = 0; i < S.length; i++) { var s = S[i]; s.p += s.s; x.globalAlpha = .25 + .75 * Math.abs(Math.sin(s.p)); x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.3); x.fill(); }
  }
  size(); draw();
  if (!reduce) (function loop() { if (!document.hidden) draw(); requestAnimationFrame(loop); })();
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { size(); draw(); }, 200); });
 
  /* ظهور تدريجي */
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .1 });
    els.forEach(function (e) { io.observe(e); });
  } else { els.forEach(function (e) { e.classList.add('in'); }); }
})();
 