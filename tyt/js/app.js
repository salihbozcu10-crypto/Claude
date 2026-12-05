/* TYT Maarif — uygulama: içerik dizinleri, yönlendirme ve sayfalar. */
(function () {
  var MD = window.MD, Dates = window.Dates, Planner = window.Planner, Store = window.Store;
  var esc = MD.esc;
  var S = function () { return Store.state; };

  /* ---------- İçerik dizinleri ---------- */
  var C = (function () {
    var R = window.TYT;
    var subjects = R.subjects.slice();
    var subjectById = {};
    subjects.forEach(function (s) { subjectById[s.id] = s; });
    var unitById = {};
    var units = R.units.filter(function (u) { return subjectById[u.subject] && !unitById[u.id] && (unitById[u.id] = u); });
    units.sort(function (a, b) {
      return subjects.indexOf(subjectById[a.subject]) - subjects.indexOf(subjectById[b.subject]) || a.order - b.order;
    });
    var topicById = {};
    var topics = [];
    var regIndex = {};
    R.topics.forEach(function (t, i) {
      var u = unitById[t.unit];
      if (!u || topicById[t.id]) return;
      t.subject = u.subject;
      t.unitObj = u;
      regIndex[t.id] = i;
      topicById[t.id] = t;
      topics.push(t);
    });
    var unitPos = {};
    units.forEach(function (u, i) { unitPos[u.id] = i; });
    topics.sort(function (a, b) { return unitPos[a.unit] - unitPos[b.unit] || regIndex[a.id] - regIndex[b.id]; });
    var bySubject = {}, unitsBySubject = {};
    subjects.forEach(function (s) { bySubject[s.id] = []; unitsBySubject[s.id] = []; });
    units.forEach(function (u) { unitsBySubject[u.subject].push(u); });
    topics.forEach(function (t) { bySubject[t.subject].push(t); });
    return { subjects: subjects, subjectById: subjectById, units: units, unitById: unitById, topics: topics, topicById: topicById, bySubject: bySubject, unitsBySubject: unitsBySubject };
  })();
  Planner.init(C);

  var AREAS = ["Türkçe", "Temel Matematik", "Fen Bilimleri", "Sosyal Bilimler"];
  var TYPE_LABEL = { topic: "Yeni konu", review: "Tekrar", drill: "Soru çözümü", mock: "Deneme", analysis: "Analiz", rest: "Dinlenme" };
  var LEVEL = { 1: "Kolay", 2: "Orta", 3: "Zor" };
  var ICON = {
    today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="16" rx="3"/><path d="M8 2.5v4M16 2.5v4M3.5 9.5h17M8.5 15l2.2 2.2 4.8-4.7"/></svg>',
    books: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5V5a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2zm0 0A2 2 0 0 0 6 22h12v-4"/><path d="M8.5 7.5h6M8.5 11h4"/></svg>',
    plan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>'
  };
  var NAV = [
    { id: "bugun", label: "Bugün", icon: ICON.today },
    { id: "dersler", label: "Dersler", icon: ICON.books },
    { id: "plan", label: "Rutinim", icon: ICON.plan },
    { id: "ilerleme", label: "İlerleme", icon: ICON.chart },
    { id: "ayarlar", label: "Ayarlar", icon: ICON.gear }
  ];

  /* ---------- Yardımcılar ---------- */
  function today() { return Dates.today(); }
  function hueOf(subjId) { var s = C.subjectById[subjId]; return s ? s.hue : 250; }
  function fmtMin(m) {
    m = Math.round(m || 0);
    if (m < 60) return m + " dk";
    var h = Math.floor(m / 60), r = m % 60;
    return h + " sa" + (r ? " " + r + " dk" : "");
  }
  function fmtTime(min) { var h = Math.floor(min / 60) % 24, m = min % 60; return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m; }
  function stars(n) { var s = ""; for (var i = 1; i <= 3; i++) s += i <= n ? "★" : '<span class="off">★</span>'; return '<span class="stars" title="TYT\'de görülme sıklığı">' + s + "</span>"; }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  var toastTimer;
  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("on"); }, 2600);
  }
  function topicState(id) {
    var st = Store.peekTopic(id);
    var steps = (st.video ? 1 : 0) + (st.read ? 1 : 0) + (st.quiz ? 1 : 0);
    var status = st.done ? (st.rev && st.rev.due && st.rev.due <= today() ? "rev" : "done") : steps ? "prog" : "new";
    return { st: st, steps: steps, status: status };
  }
  function statusDot(id) {
    var s = topicState(id);
    var cls = s.status === "rev" ? "status rev" : s.status === "done" ? "status done" : s.status === "prog" ? "status prog" : "status";
    var title = { rev: "Tekrar zamanı", done: "Tamamlandı", prog: "Devam ediyor", "new": "Başlanmadı" }[s.status];
    return '<span class="' + cls + '" style="--p:' + Math.round(s.steps / 3 * 100) + '%" title="' + title + '"></span>';
  }
  function dayMinutes(d) {
    var p = S().plans[d];
    var m = 0;
    if (p) p.tasks.forEach(function (t) { if (t.done) m += t.minutes || 0; });
    else if (S().history[d]) m = S().history[d].m;
    return m + (S().extra[d] || 0);
  }
  function dayDone(d) {
    var p = S().plans[d];
    if (p) return p.tasks.filter(function (t) { return t.done && t.type !== "rest"; }).length;
    if (S().history[d]) return S().history[d].d;
    return (S().extra[d] || 0) > 0 ? 1 : 0;
  }
  function streak() {
    var d = today(), n = 0;
    if (!dayDone(d)) d = Dates.add(d, -1);
    while (dayDone(d) > 0 && n < 3650) { n++; d = Dates.add(d, -1); }
    return n;
  }
  function doneCount() { return C.topics.filter(function (t) { return Store.peekTopic(t.id).done; }).length; }
  function examCountdown() {
    var e = S().routine.examDate;
    if (!e) return null;
    var n = Dates.diff(today(), e);
    return n >= 0 ? n : null;
  }
  function youtubeURL(t) {
    var s = C.subjectById[t.subject];
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent("TYT " + s.name + " " + t.title.replace(/[:()]/g, " ") + " konu anlatımı");
  }

  /* ---------- Kabuk ---------- */
  var main, currentRoute = null, player = null;
  function buildShell() {
    var app = document.getElementById("app");
    app.innerHTML =
      '<div class="shell">' +
        '<nav class="nav" aria-label="Ana menü">' +
          '<a class="brand" href="#bugun"><span class="brand-mark">TYT</span><span><b>Maarif Çalışma</b><small>Konu · AI video · plan</small></span></a>' +
          NAV.map(function (n) { return '<a class="nl" href="#' + n.id + '" data-nav="' + n.id + '">' + n.icon + "<span>" + n.label + "</span></a>"; }).join("") +
          '<div class="nav-foot" id="navfoot"></div>' +
        "</nav>" +
        '<main id="main"></main>' +
        '<nav class="tabbar" aria-label="Alt menü">' +
          NAV.map(function (n) { return '<a href="#' + n.id + '" data-nav="' + n.id + '">' + n.icon + "<span>" + n.label + "</span></a>"; }).join("") +
        "</nav>" +
      "</div>" +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
    main = document.getElementById("main");
    main.addEventListener("click", onClick);
    main.addEventListener("change", onChange);
    main.addEventListener("input", onInput);
  }
  function setNav(id) {
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    var n = examCountdown();
    var foot = document.getElementById("navfoot");
    var done = doneCount();
    foot.innerHTML = n != null
      ? "<b class=\"tnum\">" + n + " gün</b>sınava kalan süre"
      : "<b class=\"tnum\">%" + pct(done, C.topics.length) + "</b>" + done + " / " + C.topics.length + " konu tamamlandı";
  }

  function route() {
    var hash = (location.hash || "").replace(/^#/, "");
    if (player) { player.destroy(); player = null; }
    var view, navId;
    if (!hash || hash === "bugun") { view = viewToday; navId = "bugun"; }
    else if (hash === "dersler") { view = viewSubjects; navId = "dersler"; }
    else if (hash.indexOf("ders-") === 0 && C.subjectById[hash.slice(5)]) { view = function () { return viewSubject(hash.slice(5)); }; navId = "dersler"; }
    else if (hash.indexOf("konu-") === 0 && C.topicById[hash.slice(5)]) { view = function () { return viewTopic(hash.slice(5)); }; navId = "dersler"; }
    else if (hash === "plan") { view = viewPlan; navId = "plan"; }
    else if (hash === "ilerleme") { view = viewProgress; navId = "ilerleme"; }
    else if (hash === "ayarlar") { view = viewSettings; navId = "ayarlar"; }
    else { view = viewToday; navId = "bugun"; }
    var same = currentRoute === hash;
    currentRoute = hash;
    setNav(navId);
    view();
    if (!same) window.scrollTo(0, 0);
  }
  function rerender() {
    var y = window.scrollY;
    route();
    window.scrollTo(0, y);
  }

  /* ---------- Görev satırı ---------- */
  function taskRow(t, date, clock, opts) {
    var hue = t.subject ? hueOf(t.subject) : t.type === "mock" ? 350 : t.type === "rest" ? 150 : 250;
    var subj = t.subject ? C.subjectById[t.subject] : null;
    var action = "";
    if ((t.type === "topic" || t.type === "review") && C.topicById[t.topicId]) {
      action = '<a class="btn sm ' + (t.done ? "" : "primary") + '" href="#konu-' + t.topicId + '">' + (t.done ? "Aç" : t.type === "review" ? "Tekrar et" : "Başla") + "</a>";
    }
    var check = t.type === "rest" ? '<span class="status done" style="--h:150"></span>' :
      '<input type="checkbox" class="check" data-act="task" data-date="' + date + '" data-id="' + esc(t.id) + '"' + (t.done ? " checked" : "") + ' aria-label="' + esc(t.title) + ' tamamlandı">';
    return '<div class="task' + (t.done ? " done" : "") + '" style="--h:' + hue + '">' + check +
      "<div>" +
        (clock ? '<div class="t-time">' + clock + "</div>" : "") +
        '<div class="t-title">' + esc(t.title) + "</div>" +
        '<div class="t-meta"><span class="chip s" style="--h:' + hue + '">' + (subj ? esc(subj.name) + " · " : "") + TYPE_LABEL[t.type] + "</span>" +
          (t.minutes ? '<span class="tnum">' + fmtMin(t.minutes) + "</span>" : "") +
          (opts && opts.short ? "" : "<span>" + esc(t.detail || "") + "</span>") +
        "</div>" +
      "</div>" +
      '<div class="t-act">' + action + "</div>" +
    "</div>";
  }
  function clockFor(tasks, date) {
    var r = S().routine;
    var start = (r.start || "17:00").split(":");
    var cur = (+start[0]) * 60 + (+start[1] || 0);
    return tasks.map(function (t) {
      if (!t.minutes) return "";
      var s = cur, e = cur + t.minutes;
      cur = e + (r.breakMin || 0);
      return fmtTime(s) + " – " + fmtTime(e);
    });
  }

  /* ---------- Odak sayacı ---------- */
  var Timer = { len: 25, left: 25 * 60, running: false, endAt: 0, iv: null };
  function timerTick() {
    if (Timer.running) {
      Timer.left = Math.max(0, Math.round((Timer.endAt - Date.now()) / 1000));
      if (Timer.left <= 0) {
        Timer.running = false;
        clearInterval(Timer.iv); Timer.iv = null;
        var d = today();
        S().extra[d] = (S().extra[d] || 0) + Timer.len;
        Store.save({ silent: true });
        beep();
        toast(Timer.len + " dakikalık odak tamamlandı. Kısa bir mola ver.");
        Timer.left = Timer.len * 60;
        if (currentRoute === "" || currentRoute === "bugun") rerender();
      }
    }
    var el = document.getElementById("clock");
    if (el) el.textContent = fmtClock(Timer.left);
  }
  function fmtClock(s) { var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r; }
  function beep() {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      var ctx = new Ctx();
      [0, 0.35, 0.7].forEach(function (t) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
        g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.28);
        o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.3);
      });
    } catch (e) {}
  }

  /* ---------- Bugün ---------- */
  function viewToday() {
    var d = today();
    var plan = Planner.ensure(d);
    var tasks = plan.tasks;
    var real = tasks.filter(function (t) { return t.type !== "rest"; });
    var doneN = real.filter(function (t) { return t.done; }).length;
    var totalMin = real.reduce(function (a, t) { return a + (t.minutes || 0); }, 0);
    var r = S().routine;
    var name = S().name;
    var n = examCountdown();
    var clocks = clockFor(tasks, d);
    var monday = Dates.monday(d);
    var weekHTML = "";
    for (var i = 0; i < 7; i++) {
      var wd = Dates.add(monday, i);
      var p = S().plans[wd];
      var pips = "";
      if (p) p.tasks.forEach(function (t) { if (t.type !== "rest") pips += "<i" + (t.done ? ' class="on"' : "") + "></i>"; });
      else if (wd > d && r.days[i]) pips = "<i></i><i></i><i></i>";
      weekHTML += '<div class="wd' + (wd === d ? " today" : "") + '">' + Dates.GUN_KISA[i] + "<b>" + Dates.parse(wd).getDate() + '</b><div class="pips">' + pips + "</div></div>";
    }
    var due = C.topics.filter(function (t) { var st = Store.peekTopic(t.id); return st.rev && st.rev.due && st.rev.due <= d; });
    var last = S().last && C.topicById[S().last];
    var nextUp = (function () {
      var t = tasks.find(function (x) { return !x.done && x.type === "topic"; });
      return t ? C.topicById[t.topicId] : null;
    })();

    main.innerHTML =
      '<div class="page">' +
        '<div class="hello">' +
          '<div><div class="eyebrow">' + Dates.long(d) + "</div><h1>" + (name ? "Merhaba " + esc(name) + "," : "Bugünün planı") + "</h1>" +
            '<p class="muted" style="margin-top:6px">' + (real.length ? real.length + " görev · toplam " + fmtMin(totalMin) + (r.days[Dates.dow(d)] ? " · " + esc(r.start) + "'de başlıyor" : "") : "Bugün dinlenme günü.") + "</p></div>" +
          '<div class="row">' + (n != null ? '<span class="chip acc tnum">Sınava ' + n + " gün</span>" : '<a class="chip" href="#plan">Sınav tarihini ekle</a>') + "</div>" +
        "</div>" +
        (!r.configured ? '<div class="banner"><p><b>Varsayılan rutinle başladın:</b> her gün 2 saat (hafta sonu biraz daha fazla), pazar deneme günü. Kendi programını girersen görevler ona göre gelir.</p><a class="btn primary" href="#plan">Rutinimi ayarla</a></div>' : "") +
        '<div class="stat-row">' +
          '<div class="stat"><b>' + doneN + " / " + real.length + "</b><span>Bugünkü görev</span></div>" +
          '<div class="stat"><b>' + fmtMin(dayMinutes(d)) + "</b><span>Bugün çalışılan</span></div>" +
          '<div class="stat"><b>' + streak() + " gün</b><span>Çalışma serisi</span></div>" +
          '<div class="stat"><b>' + doneCount() + " / " + C.topics.length + "</b><span>Tamamlanan konu</span></div>" +
        "</div>" +
        '<section class="card">' +
          '<div class="card-head"><h2>Bugünün görevleri</h2><div class="row"><button class="btn sm ghost" data-act="regen">Planı yenile</button><a class="btn sm" href="#plan">Haftalık plan</a></div></div>' +
          '<div class="tasks">' + tasks.map(function (t, i) { return taskRow(t, d, clocks[i]); }).join("") + "</div>" +
        "</section>" +
        '<div class="grid g2">' +
          '<section class="card"><div class="card-head"><h3>Bu hafta</h3><span class="muted small">Yeşil: tamamlanan görev</span></div><div class="week">' + weekHTML + "</div></section>" +
          '<section class="card"><div class="card-head"><h3>Odak sayacı</h3><div class="seg" role="group" aria-label="Süre">' +
            [25, 40, 50].map(function (m) { return '<button type="button" data-act="tlen" data-m="' + m + '" aria-pressed="' + (Timer.len === m) + '">' + m + " dk</button>"; }).join("") +
          '</div></div><div class="timer"><span class="clock" id="clock">' + fmtClock(Timer.left) + '</span><div class="row"><button class="btn primary" data-act="tgo">' + (Timer.running ? "Duraklat" : "Başlat") + '</button><button class="btn ghost" data-act="treset">Sıfırla</button></div></div>' +
          '<p class="muted small" style="margin-top:8px">Süre dolunca bugünkü çalışma süresine eklenir.</p></section>' +
        "</div>" +
        '<div class="grid g2">' +
          '<section class="card"><div class="card-head"><h3>Kaldığın yer</h3></div>' +
            (last ? topicMini(last) : nextUp ? topicMini(nextUp) : '<p class="muted">Henüz bir konu açmadın. Görev listesindeki ilk konudan başla.</p>') +
          "</section>" +
          '<section class="card"><div class="card-head"><h3>Tekrar zamanı gelenler</h3><span class="chip ' + (due.length ? "warn" : "") + '">' + due.length + "</span></div>" +
            (due.length ? '<div class="list">' + due.slice(0, 6).map(function (t) { return '<a href="#konu-' + t.id + '"><span>' + esc(t.title) + '</span><span class="chip s" style="--h:' + hueOf(t.subject) + '">' + esc(C.subjectById[t.subject].short) + "</span></a>"; }).join("") + "</div>"
              : '<p class="muted">Tamamladığın konular 1, 3, 7, 14 ve 30 gün sonra tekrar olarak buraya gelir.</p>') +
          "</section>" +
        "</div>" +
      "</div>";
  }
  function topicMini(t) {
    var s = topicState(t.id);
    var subj = C.subjectById[t.subject];
    return '<a class="titem" style="--h:' + subj.hue + ';border:1px solid var(--line);border-radius:12px" href="#konu-' + t.id + '">' + statusDot(t.id) +
      '<div><div class="tt">' + esc(t.title) + '</div><div class="tm"><span class="sc">' + esc(subj.name) + "</span><span>" + s.steps + "/3 adım</span><span>" + fmtMin(t.minutes) + "</span></div></div>" + ICON.right.replace("<svg", '<svg width="18" height="18"') + "</a>";
  }

  /* ---------- Dersler ---------- */
  function viewSubjects() {
    var html = '<div class="page"><div class="page-head"><div><h1>Dersler</h1><p class="sub">TYT konuları, Maarif Modeli öğretim programlarına göre üniteler hâlinde. ' + C.topics.length + " konu, her birinde AI video, anlatım ve mini test var.</p></div></div>";
    AREAS.forEach(function (area) {
      var subs = C.subjects.filter(function (s) { return s.area === area; });
      if (!subs.length) return;
      var q = subs.reduce(function (a, s) { return a + s.questions; }, 0);
      html += '<h2 class="area-title">' + esc(area) + ' <span class="muted small" style="font-family:var(--font-body);font-weight:600">· TYT\'de ' + q + " soru</span></h2>";
      html += '<div class="subjects">' + subs.map(function (s) {
        var list = C.bySubject[s.id];
        var done = list.filter(function (t) { return Store.peekTopic(t.id).done; }).length;
        var next = list.find(function (t) { return !Store.peekTopic(t.id).done; });
        if (!list.length) {
          return '<div class="scard" style="--h:' + s.hue + ';opacity:.6"><div class="ab sbg sc">' + esc(s.short) + "</div><h3>" + esc(s.name) + '</h3><p class="next">İçerik hazırlanıyor.</p></div>';
        }
        return '<a class="scard" href="#ders-' + s.id + '" style="--h:' + s.hue + '">' +
          '<div class="row" style="justify-content:space-between"><div class="ab sbg sc">' + esc(s.short) + '</div><span class="chip">~' + s.questions + " soru</span></div>" +
          "<h3>" + esc(s.name) + "</h3>" +
          '<div class="bar"><i style="width:' + pct(done, list.length) + '%"></i></div>' +
          '<div class="row small muted" style="justify-content:space-between"><span class="tnum">' + done + " / " + list.length + " konu</span><span>" + fmtMin(list.reduce(function (a, t) { return a + t.minutes; }, 0)) + "</span></div>" +
          '<p class="next">' + (next ? "Sıradaki: " + esc(next.title) : "Bütün konular tamamlandı") + "</p>" +
        "</a>";
      }).join("") + "</div>";
    });
    main.innerHTML = html + "</div>";
  }

  function viewSubject(id) {
    var s = C.subjectById[id];
    var list = C.bySubject[id];
    var done = list.filter(function (t) { return Store.peekTopic(t.id).done; }).length;
    var html = '<div class="page subj" style="--h:' + s.hue + '">' +
      '<div class="crumbs"><a href="#dersler">Dersler</a><span>›</span><span>' + esc(s.area) + "</span></div>" +
      '<div class="page-head"><div><h1>' + esc(s.name) + '</h1><p class="sub">' + list.length + " konu · toplam " + fmtMin(list.reduce(function (a, t) { return a + t.minutes; }, 0)) + " · TYT'de yaklaşık " + s.questions + " soru</p></div>" +
      '<div style="min-width:200px;flex:0 1 260px"><div class="row small muted" style="justify-content:space-between;margin-bottom:6px"><span>İlerleme</span><span class="tnum">' + done + " / " + list.length + '</span></div><div class="bar"><i style="width:' + pct(done, list.length) + '%"></i></div></div></div>';
    C.unitsBySubject[id].forEach(function (u) {
      var ts = list.filter(function (t) { return t.unit === u.id; });
      if (!ts.length) return;
      html += '<section class="unit"><div class="unit-head"><h3>' + esc(u.title) + "</h3><small>" + (u.grade ? (u.grade >= 9 ? u.grade + ". sınıf" : "Ortaokul temeli") : "") + (u.maarif ? " · " + esc(u.maarif) : "") + "</small></div>" +
        '<div class="tlist">' + ts.map(function (t) {
          var st = Store.peekTopic(t.id);
          var q = st.quiz ? '<span class="chip ' + (st.quiz.best >= 80 ? "good" : st.quiz.best >= 50 ? "warn" : "bad") + '">Test %' + st.quiz.best + "</span>" : "";
          return '<a class="titem" href="#konu-' + t.id + '">' + statusDot(t.id) +
            '<div><div class="tt">' + esc(t.title) + '</div><div class="tm"><span>' + fmtMin(t.minutes) + "</span><span>" + LEVEL[t.level] + "</span>" + stars(t.freq) + q + "</div></div>" +
            ICON.right.replace("<svg", '<svg width="18" height="18" style="color:var(--muted)"') + "</a>";
        }).join("") + "</div></section>";
    });
    main.innerHTML = html + "</div>";
  }

  /* ---------- Konu ---------- */
  var Quiz = { topicId: null, answers: [], graded: false };
  function viewTopic(id) {
    var t = C.topicById[id];
    var s = C.subjectById[t.subject];
    var u = t.unitObj;
    var d = today();
    var tp = Store.topic(id);
    tp.seen = d;
    S().last = id;
    Store.save({ silent: true });
    if (Quiz.topicId !== id) { Quiz.topicId = id; Quiz.answers = []; Quiz.graded = false; }

    var list = C.bySubject[t.subject];
    var pos = list.indexOf(t);
    var prev = list[pos - 1], next = list[pos + 1];

    main.innerHTML =
      '<article class="page subj" style="--h:' + s.hue + '">' +
        '<div class="crumbs"><a href="#dersler">Dersler</a><span>›</span><a href="#ders-' + s.id + '">' + esc(s.name) + "</a><span>›</span><span>" + esc(u.title) + "</span></div>" +
        '<header class="topic-head">' +
          "<h1>" + esc(t.title) + "</h1>" +
          '<p class="summary">' + MD.inline(t.summary) + "</p>" +
          '<div class="row"><span class="chip s">' + esc(s.name) + '</span><span class="chip tnum">~' + t.minutes + " dk</span><span class=\"chip\">" + LEVEL[t.level] + '</span><span class="chip">TYT sıklığı ' + stars(t.freq) + "</span>" +
            (u.grade ? '<span class="chip">' + (u.grade >= 9 ? u.grade + ". sınıf" : "Ortaokul temeli") + "</span>" : "") +
            (u.maarif ? '<span class="chip acc maarif" title="Maarif Modeli öğretim programındaki yeri">Maarif: ' + esc(u.maarif) + "</span>" : "") +
          "</div>" +
          ((t.outcomes && t.outcomes.length) || t.basis ?
            '<details class="outcomes"><summary>Maarif öğrenme çıktıları' + (t.outcomes && t.outcomes.length ? " · " + t.outcomes.length : "") + "</summary>" +
              (t.outcomes && t.outcomes.length ? "<ul>" + t.outcomes.map(function (o) { return '<li><code>' + esc(o.code) + "</code><span>" + esc(o.text) + "</span></li>"; }).join("") + "</ul>" : "") +
              (t.basis ? '<p class="muted small">' + MD.inline(t.basis) + "</p>" : "") +
            "</details>" : "") +
        "</header>" +
        '<div id="steps"></div>' +
        '<nav class="jump" aria-label="Konu bölümleri">' +
          [["v-video", "AI video"], ["v-text", "Konu anlatımı"], ["v-key", "Önemli noktalar"], ["v-ex", "Çözümlü örnekler"], ["v-quiz", "Mini test"], ["v-notes", "Notlarım"]]
            .map(function (x) { return '<button type="button" data-act="jump" data-to="' + x[0] + '">' + x[1] + "</button>"; }).join("") +
        "</nav>" +
        '<section id="v-video" class="stack"><div id="player"></div>' +
          '<div class="row small muted"><span>Sahneleri yapay zekâ seslendiriyor. Ses kaynağını Ayarlar\'dan değiştirebilirsin.</span><span class="spacer"></span>' +
          '<a class="btn sm" href="' + youtubeURL(t) + '" target="_blank" rel="noopener">YouTube\'da bu konuyu ara ' + ICON.ext + "</a></div></section>" +
        '<section id="v-text" class="card"><div class="prose md">' +
          '<div class="callout"><b>Bu konuda neler kazanacaksın?</b><ul style="margin-top:6px">' + t.goals.map(function (g) { return "<li>" + MD.inline(g) + "</li>"; }).join("") + "</ul></div>" +
          t.sections.map(function (sec) { return "<h3>" + esc(sec.h) + "</h3>" + MD.render(sec.body); }).join("") +
          '<div id="readend" class="row" style="margin-top:8px"><button class="btn" data-act="read">' + (tp.read ? "✓ Anlatımı okudun" : "Anlatımı okudum") + "</button></div>" +
        "</div></section>" +
        '<section id="v-key" class="grid g2">' +
          '<div class="card"><h3 style="margin-bottom:12px">Önemli noktalar</h3><ul class="keylist md">' + t.keyPoints.map(function (k) { return "<li><span>" + MD.inline(k) + "</span></li>"; }).join("") + "</ul></div>" +
          '<div class="card"><h3 style="margin-bottom:12px">Dikkat: sık yapılan hatalar</h3><ul class="keylist warn md">' + t.pitfalls.map(function (k) { return "<li><span>" + MD.inline(k) + "</span></li>"; }).join("") + "</ul></div>" +
        "</section>" +
        '<section id="v-ex" class="stack"><h2>Çözümlü örnekler</h2>' +
          t.examples.map(function (e, i) {
            return '<div class="example md"><div class="eyebrow">Örnek ' + (i + 1) + "</div>" + MD.render(e.q) +
              '<details><summary class="btn sm" style="width:max-content">Çözümü göster</summary><div class="sol md" style="margin-top:10px">' + MD.render(e.a) + "</div></details></div>";
          }).join("") +
        "</section>" +
        '<section id="v-quiz" class="stack"><div class="card-head" style="margin:0"><h2>Mini test</h2><span class="muted small">Optik formdaki gibi işaretle; net = doğru − yanlış ÷ 4</span></div><div id="quiz"></div></section>' +
        '<section id="v-notes" class="card"><h3 style="margin-bottom:10px">Notlarım</h3><textarea id="note-' + id + '" data-act="note" data-id="' + id + '" placeholder="Bu konuda aklında tutmak istediklerin, formüller, kendi örneklerin…">' + esc(tp.notes || "") + '</textarea><p class="muted small" style="margin-top:6px">Notların otomatik kaydedilir.</p></section>' +
        '<nav class="pn" aria-label="Konular arası geçiş">' +
          (prev ? '<a class="pn-l" href="#konu-' + prev.id + '">' + ICON.left + '<span><small>Önceki konu</small>' + esc(prev.title) + "</span></a>" : "<span></span>") +
          (next ? '<a class="pn-r" href="#konu-' + next.id + '"><span><small>Sonraki konu</small>' + esc(next.title) + "</span>" + ICON.right + "</a>" : '<a class="pn-r" href="#ders-' + s.id + '"><span><small>Ünite bitti</small>Ders sayfasına dön</span>' + ICON.right + "</a>") +
        "</nav>" +
      "</article>";

    renderSteps(id);
    renderQuiz(id);
    player = window.VideoPlayer(document.getElementById("player"), {
      topic: t, hue: s.hue, subjectName: s.name, settings: S().settings,
      onComplete: function () {
        var x = Store.topic(id);
        if (!x.video) { x.video = today(); Store.save({ silent: true }); renderSteps(id); toast("Video tamamlandı ✓"); }
      },
      onSetting: function (k, v) { S().settings[k] = v; Store.save({ silent: true }); }
    });
    // Anlatımın sonuna gelince okundu say
    if ("IntersectionObserver" in window && !tp.read) {
      var seenAt = 0;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            seenAt = seenAt || Date.now();
            setTimeout(function () {
              var x = Store.topic(id);
              if (!x.read && currentRoute === "konu-" + id && document.getElementById("readend")) { markRead(id); io.disconnect(); }
            }, 2500);
          }
        });
      }, { threshold: 1 });
      io.observe(document.getElementById("readend"));
    }
  }
  function markRead(id) {
    var x = Store.topic(id);
    if (x.read) return;
    x.read = today();
    Store.save({ silent: true });
    renderSteps(id);
    var b = document.querySelector('[data-act="read"]');
    if (b) b.textContent = "✓ Anlatımı okudun";
  }
  function renderSteps(id) {
    var el = document.getElementById("steps");
    if (!el) return;
    var st = Store.peekTopic(id);
    var due = st.rev && st.rev.due && st.rev.due <= today();
    var step = function (ok, label, extra) {
      return '<div class="step' + (ok ? " ok" : "") + '"><span class="status' + (ok ? " done" : "") + '"></span><span>' + label + (extra || "") + "</span></div>";
    };
    var btn;
    if (!st.done) btn = '<button class="btn primary" data-act="complete" data-id="' + id + '">Konuyu tamamladım</button>';
    else if (due) btn = '<button class="btn primary" data-act="review" data-id="' + id + '">' + ((st.rev.stage || 0) + 1) + ". tekrarı tamamla</button>";
    else btn = '<button class="btn good" data-act="uncomplete" data-id="' + id + '" title="Geri almak için tıkla">✓ Tamamlandı' + (st.rev && st.rev.due ? " · tekrar " + Dates.short(st.rev.due) : "") + "</button>";
    el.innerHTML = '<div class="steps3">' +
      step(st.video, "AI video") +
      step(st.read, "Anlatım") +
      step(st.quiz, "Mini test", st.quiz ? " · %" + st.quiz.best : "") +
      btn + "</div>";
  }
  function renderQuiz(id) {
    var t = C.topicById[id];
    var el = document.getElementById("quiz");
    if (!el) return;
    var L = "ABCDE";
    var html = '<div class="quiz">';
    t.quiz.forEach(function (q, i) {
      var a = Quiz.answers[i];
      html += '<div class="qitem' + (Quiz.graded ? " graded" : "") + '"><div class="qn">Soru ' + (i + 1) + '</div><div class="md">' + MD.render(q.q) + '</div><div class="opts" role="group" aria-label="Soru ' + (i + 1) + ' seçenekleri">';
      q.choices.forEach(function (c, j) {
        var cls = "opt";
        if (Quiz.graded) { if (j === q.answer) cls += " right"; else if (a === j) cls += " wrong"; }
        html += '<button type="button" class="' + cls + '" data-act="opt" data-q="' + i + '" data-c="' + j + '" aria-pressed="' + (a === j) + '"' + (Quiz.graded ? " disabled" : "") + '><span class="bubble">' + L[j] + '</span><span class="md">' + MD.inline(c) + "</span></button>";
      });
      html += "</div>";
      if (Quiz.graded) html += '<div class="why md"><b>' + (a === q.answer ? "Doğru. " : a == null ? "Boş bıraktın. Doğru cevap " + L[q.answer] + ". " : "Yanlış. Doğru cevap " + L[q.answer] + ". ") + "</b>" + MD.render(q.why) + "</div>";
      html += "</div>";
    });
    if (Quiz.graded) {
      var D = 0, Y = 0, B = 0;
      t.quiz.forEach(function (q, i) { var a = Quiz.answers[i]; if (a == null) B++; else if (a === q.answer) D++; else Y++; });
      var net = D - Y / 4;
      html += '<div class="score"><div><b class="tnum">' + D + "</b><span>Doğru</span></div><div><b class=\"tnum\">" + Y + "</b><span>Yanlış</span></div><div><b class=\"tnum\">" + B + "</b><span>Boş</span></div><div><b class=\"tnum\">" + String(Math.round(net * 100) / 100).replace(".", ",") + "</b><span>Net</span></div><div><b class=\"tnum\">%" + pct(D, t.quiz.length) + '</b><span>Başarı</span></div><span class="spacer"></span><button class="btn" data-act="retry">Yeniden çöz</button></div>';
    } else {
      var answered = Quiz.answers.filter(function (x) { return x != null; }).length;
      html += '<div class="row"><button class="btn primary" data-act="grade">Cevapları kontrol et</button><span class="muted small">' + answered + " / " + t.quiz.length + " soru işaretlendi</span></div>";
    }
    el.innerHTML = html + "</div>";
  }
  function gradeQuiz(id) {
    var t = C.topicById[id];
    Quiz.graded = true;
    var D = 0;
    t.quiz.forEach(function (q, i) { if (Quiz.answers[i] === q.answer) D++; });
    var p = pct(D, t.quiz.length);
    var tp = Store.topic(id);
    tp.quiz = { best: Math.max(p, tp.quiz ? tp.quiz.best : 0), last: p, n: (tp.quiz ? tp.quiz.n : 0) + 1, at: today() };
    Store.save({ silent: true });
    renderQuiz(id);
    renderSteps(id);
    toast(p >= 80 ? "Harika! %" + p + " başarı." : p >= 50 ? "%" + p + " başarı. Yanlışlarının açıklamalarını oku." : "%" + p + " başarı. Önemli noktaları tekrar oku ve yeniden dene.");
  }

  /* ---------- Rutinim ---------- */
  var planWeekOffset = 0;
  function minuteOptions(sel) {
    var out = "";
    for (var m = 0; m <= 420; m += 15) out += '<option value="' + m + '"' + (m === sel ? " selected" : "") + ">" + (m ? fmtMin(m) : "—") + "</option>";
    return out;
  }
  function viewPlan() {
    var r = S().routine;
    var est = Planner.estimateFinish();
    var monday = Dates.add(Dates.monday(today()), planWeekOffset * 7);
    var week = Planner.week(monday);
    var weeklyMin = r.minutes.reduce(function (a, m, i) { return a + (r.days[i] ? m : 0); }, 0);
    var estHTML;
    if (est.done) estHTML = "<p>Bütün konuları tamamladın. Bundan sonra plan tekrarlar, paragraf, problem ve denemelerden oluşacak.</p>";
    else if (!est.date) estHTML = '<p class="muted">Haftalık konu çalışmasına süre kalmıyor. Gün ekle ya da günlük süreyi artır.</p>';
    else {
      var late = r.examDate && est.date > r.examDate;
      estHTML = "<p>Kalan konuların toplamı <b>" + fmtMin(est.remaining) + "</b>. Bu rutinle bütün konular yaklaşık <b>" + Dates.full(est.date) + "</b> tarihinde biter.</p>" +
        (r.examDate ? (late ? '<p class="chip bad" style="margin-top:8px;white-space:normal">Sınav tarihine (' + Dates.full(r.examDate) + ") yetişmiyor. Günlük süreyi artır ya da bazı dersleri Düşük önceliğe al.</p>"
          : '<p class="chip good" style="margin-top:8px;white-space:normal">Sınav tarihinden ' + Dates.diff(est.date, r.examDate) + " gün önce bitiyor; kalan süre tekrar ve deneme için.</p>") : "");
    }
    main.innerHTML =
      '<div class="page">' +
        '<div class="page-head"><div><h1>Rutinim</h1><p class="sub">Hangi gün ne kadar çalışabildiğini gir. Görevler bu rutine göre her gün otomatik oluşur: yeni konular, aralıklı tekrarlar, paragraf ve problem pratiği, deneme.</p></div></div>' +
        '<section class="card"><div class="card-head"><h2>Çalışma günlerin</h2><div class="row">' +
          [["Hafif", 60], ["Dengeli", 120], ["Yoğun", 180], ["Tatil", 240]].map(function (p) { return '<button class="btn sm" data-act="preset" data-m="' + p[1] + '">' + p[0] + " · " + fmtMin(p[1]) + "</button>"; }).join("") +
        '</div></div><div class="days">' +
          Dates.GUNLER.map(function (g, i) {
            return '<div class="day' + (r.days[i] ? "" : " off") + '"><label><input type="checkbox" data-act="day" data-i="' + i + '"' + (r.days[i] ? " checked" : "") + ">" + Dates.GUN_KISA[i] + "</label>" +
              '<select data-act="mins" data-i="' + i + '" aria-label="' + g + ' çalışma süresi"' + (r.days[i] ? "" : " disabled") + ">" + minuteOptions(r.minutes[i]) + "</select></div>";
          }).join("") +
        '</div><p class="muted small" style="margin-top:10px">Haftalık toplam: <b class="tnum">' + fmtMin(weeklyMin) + "</b></p></section>" +
        '<section class="card"><div class="card-head"><h2>Ayrıntılar</h2></div><div class="grid g3">' +
          '<label class="field">Adın<input type="text" id="f-name" data-act="name" value="' + esc(S().name) + '" placeholder="İsteğe bağlı"></label>' +
          '<label class="field">Başlangıç saati<input type="time" id="f-start" data-act="start" value="' + esc(r.start) + '"><small>Görevlerin saatleri buna göre yazılır.</small></label>' +
          '<label class="field">Sınav tarihi<input type="date" id="f-exam" data-act="exam" value="' + esc(r.examDate) + '"><small>ÖSYM takviminden kendi sınav tarihini gir.</small></label>' +
          '<label class="field">Deneme günü<select id="f-mock" data-act="mock"><option value="-1"' + (r.mockDay === -1 ? " selected" : "") + ">Deneme yok</option>" + Dates.GUNLER.map(function (g, i) { return '<option value="' + i + '"' + (r.mockDay === i ? " selected" : "") + ">" + g + "</option>"; }).join("") + "</select><small>O gün en az 90 dk ayırdıysan deneme verilir.</small></label>" +
          '<label class="field">Günlük paragraf sorusu<input type="number" id="f-par" data-act="par" min="0" max="40" value="' + r.paragraph + '"><small>TYT Türkçe\'nin yaklaşık 25 sorusu paragraftır.</small></label>' +
          '<label class="field">Problem pratiği (soru)<input type="number" id="f-prob" data-act="prob" min="0" max="30" value="' + r.problems + '"><small>Pazartesi, çarşamba ve cuma.</small></label>' +
          '<label class="field">Görevler arası mola<select id="f-break" data-act="break">' + [0, 5, 10, 15].map(function (m) { return '<option value="' + m + '"' + (r.breakMin === m ? " selected" : "") + ">" + (m ? m + " dk" : "Mola yok") + "</option>"; }).join("") + "</select></label>" +
        "</div></section>" +
        '<section class="card"><div class="card-head"><h2>Ders öncelikleri</h2><span class="muted small">Zayıf olduğun derse Yüksek ver; atladığın ders planda çıkmaz.</span></div><div class="prio">' +
          C.subjects.map(function (s) {
            var p = r.prio[s.id] == null ? 2 : r.prio[s.id];
            return '<label style="--h:' + s.hue + '"><span class="row" style="gap:8px"><span class="dot"></span>' + esc(s.name) + '</span><select data-act="prio" data-s="' + s.id + '" aria-label="' + esc(s.name) + ' önceliği">' +
              [[0, "Atla"], [1, "Düşük"], [2, "Normal"], [3, "Yüksek"]].map(function (o) { return '<option value="' + o[0] + '"' + (p === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>";
          }).join("") +
        "</div></section>" +
        '<div class="row"><button class="btn primary" data-act="saveroutine">Rutini kaydet ve bugünün planını güncelle</button><span class="muted small">Bugün tamamladığın görevler korunur.</span></div>' +
        '<section class="card"><div class="card-head"><h2>Tempo tahmini</h2></div>' + estHTML + "</section>" +
        '<section class="card"><div class="card-head"><h2>' + (planWeekOffset ? "Gelecek hafta" : "Bu hafta") + '</h2><div class="seg"><button type="button" data-act="wk" data-o="0" aria-pressed="' + (planWeekOffset === 0) + '">Bu hafta</button><button type="button" data-act="wk" data-o="1" aria-pressed="' + (planWeekOffset === 1) + '">Gelecek hafta</button></div></div>' +
          '<div class="wplan">' + week.map(function (w) {
            var isToday = w.date === today();
            var tasks = w.tasks || [];
            var mins = tasks.reduce(function (a, t) { return a + (t.minutes || 0); }, 0);
            return '<div class="wcol' + (isToday ? " today" : "") + '"><h4><span>' + Dates.GUN_KISA[Dates.dow(w.date)] + " " + Dates.parse(w.date).getDate() + '</span><span class="tnum" style="font-weight:600">' + (mins ? fmtMin(mins) : "") + "</span></h4>" +
              (w.tasks == null ? '<div class="muted small" style="padding:4px 8px">Kayıt yok</div>' :
                tasks.map(function (t) {
                  var hue = t.subject ? hueOf(t.subject) : t.type === "mock" ? 350 : t.type === "rest" ? 150 : 250;
                  var inner = esc(t.title) + "<small>" + TYPE_LABEL[t.type] + (t.minutes ? " · " + fmtMin(t.minutes) : "") + "</small>";
                  return t.topicId ? '<a class="wtask' + (t.done ? " done" : "") + '" style="--h:' + hue + '" href="#konu-' + t.topicId + '">' + inner + "</a>"
                    : '<div class="wtask' + (t.done ? " done" : "") + '" style="--h:' + hue + '">' + inner + "</div>";
                }).join("")) + "</div>";
          }).join("") + "</div>" +
          '<p class="muted small" style="margin-top:10px">Gelecek günler bugünkü ilerlemene göre önizlemedir; her gün açıldığında kesinleşir.</p>' +
        "</section>" +
      "</div>";
  }

  /* ---------- İlerleme ---------- */
  function viewProgress() {
    var total = C.topics.length, done = doneCount();
    var vids = 0, reads = 0, quizzes = 0, qsum = 0;
    C.topics.forEach(function (t) { var st = Store.peekTopic(t.id); if (st.video) vids++; if (st.read) reads++; if (st.quiz) { quizzes++; qsum += st.quiz.best; } });
    var R = 54, CIRC = 2 * Math.PI * R, frac = total ? done / total : 0;
    var ring = '<svg class="ring" viewBox="0 0 132 132" role="img" aria-label="Konuların yüzde ' + pct(done, total) + ' tamamlandı"><circle class="bg" cx="66" cy="66" r="' + R + '"/><circle class="fg" cx="66" cy="66" r="' + R + '" stroke-dasharray="' + CIRC.toFixed(1) + '" stroke-dashoffset="' + (CIRC * (1 - frac)).toFixed(1) + '" transform="rotate(-90 66 66)"/><text x="66" y="74" text-anchor="middle" font-size="26">%' + pct(done, total) + "</text></svg>";
    // Son 14 gün
    var days = [];
    for (var i = 13; i >= 0; i--) { var dd = Dates.add(today(), -i); days.push({ d: dd, m: dayMinutes(dd) }); }
    var maxM = Math.max(60, Math.max.apply(null, days.map(function (x) { return x.m; })));
    var top = Math.ceil(maxM / 60) * 60;
    var W = 560, H = 190, pl = 40, pb = 24, pt = 10, bw = (W - pl - 8) / 14;
    var chart = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Son 14 günün çalışma süreleri">';
    for (var g = 0; g <= 2; g++) {
      var val = top / 2 * g, y = H - pb - (H - pb - pt) * (val / top);
      chart += '<line class="gl" x1="' + pl + '" x2="' + (W - 4) + '" y1="' + y + '" y2="' + y + '"/><text x="' + (pl - 6) + '" y="' + (y + 4) + '" text-anchor="end">' + (val ? fmtMin(val).replace(" dk", "dk") : "0") + "</text>";
    }
    days.forEach(function (x, k) {
      var bh = (H - pb - pt) * (x.m / top);
      var bx = pl + 4 + k * bw;
      chart += '<rect class="b' + (x.m ? "" : " zero") + '" x="' + bx.toFixed(1) + '" y="' + (H - pb - Math.max(bh, 2)).toFixed(1) + '" width="' + (bw - 6).toFixed(1) + '" height="' + Math.max(bh, 2).toFixed(1) + '" rx="3"><title>' + Dates.short(x.d) + ": " + fmtMin(x.m) + "</title></rect>";
      if (k % 2 === 1 || k === 13) chart += '<text x="' + (bx + (bw - 6) / 2).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle">' + Dates.parse(x.d).getDate() + "</text>";
    });
    chart += "</svg>";
    // 28 günlük ısı haritası
    var heat = "";
    for (var j = 27; j >= 0; j--) {
      var hd = Dates.add(today(), -j), m = dayMinutes(hd);
      var lv = m === 0 ? "" : m < 45 ? "l1" : m < 120 ? "l2" : "l3";
      heat += '<i class="' + lv + '" title="' + Dates.short(hd) + ": " + fmtMin(m) + '"></i>';
    }
    var weak = C.topics.filter(function (t) { var q = Store.peekTopic(t.id).quiz; return q && q.best < 60; });
    var upcoming = C.topics.filter(function (t) { var r = Store.peekTopic(t.id).rev; return r && r.due; })
      .sort(function (a, b) { return Store.peekTopic(a.id).rev.due < Store.peekTopic(b.id).rev.due ? -1 : 1; }).slice(0, 8);
    var totalMin = 0;
    Object.keys(S().plans).forEach(function (d) { totalMin += dayMinutes(d); });
    Object.keys(S().history).forEach(function (d) { totalMin += (S().history[d].m || 0) + (S().extra[d] || 0); });

    main.innerHTML =
      '<div class="page"><div class="page-head"><div><h1>İlerleme</h1><p class="sub">Konu, test ve çalışma sürelerin.</p></div></div>' +
        '<div class="grid g2">' +
          '<section class="card row" style="gap:22px;align-items:center">' + ring +
            '<div class="stack" style="gap:6px;flex:1;min-width:180px"><h3>' + done + " / " + total + ' konu tamamlandı</h3>' +
            '<p class="muted small">' + vids + " video izlendi · " + reads + " anlatım okundu · " + quizzes + " test çözüldü</p>" +
            '<p class="muted small">Testlerde ortalama en iyi başarı: <b>' + (quizzes ? "%" + Math.round(qsum / quizzes) : "—") + "</b></p>" +
            '<p class="muted small">Toplam çalışma: <b>' + fmtMin(totalMin) + "</b> · Seri: <b>" + streak() + " gün</b></p></div>" +
          "</section>" +
          '<section class="card"><div class="card-head"><h3>Son 4 hafta</h3><span class="muted small">Koyu yeşil: 2 saat ve üstü</span></div><div class="heat">' + heat + "</div></section>" +
        "</div>" +
        '<section class="card"><div class="card-head"><h3>Derslere göre</h3><span class="muted small">Tamamlanan konu ve test ortalaması</span></div><div class="sbars">' +
          C.subjects.map(function (s) {
            var list = C.bySubject[s.id];
            var dn = list.filter(function (t) { return Store.peekTopic(t.id).done; }).length;
            var qs = list.map(function (t) { return Store.peekTopic(t.id).quiz; }).filter(Boolean);
            var avg = qs.length ? Math.round(qs.reduce(function (a, q) { return a + q.best; }, 0) / qs.length) : null;
            return '<div class="sbar" style="--h:' + s.hue + '"><a href="#ders-' + s.id + '" style="color:var(--fg);text-decoration:none;font-weight:650">' + esc(s.name) + '</a><div class="bar"><i style="width:' + pct(dn, list.length) + '%"></i></div><span class="v">' + dn + "/" + list.length + (avg != null ? " · %" + avg : "") + "</span></div>";
          }).join("") +
        "</div></section>" +
        '<section class="card"><div class="card-head"><h3>Son 14 gün</h3><span class="muted small">Tamamlanan görevler ve odak sayacı</span></div>' + chart + "</section>" +
        '<div class="grid g2">' +
          '<section class="card"><div class="card-head"><h3>Zayıf konular</h3><span class="chip ' + (weak.length ? "bad" : "") + '">' + weak.length + "</span></div>" +
            (weak.length ? '<div class="list">' + weak.map(function (t) { return '<a href="#konu-' + t.id + '"><span>' + esc(t.title) + '</span><span class="chip bad">%' + Store.peekTopic(t.id).quiz.best + "</span></a>"; }).join("") + "</div>"
              : '<p class="muted">Mini testte %60\'ın altında kaldığın konular burada listelenir.</p>') + "</section>" +
          '<section class="card"><div class="card-head"><h3>Yaklaşan tekrarlar</h3></div>' +
            (upcoming.length ? '<div class="list">' + upcoming.map(function (t) { var r = Store.peekTopic(t.id).rev; return '<a href="#konu-' + t.id + '"><span>' + esc(t.title) + '</span><span class="chip ' + (r.due <= today() ? "warn" : "") + '">' + (r.due <= today() ? "Bugün" : Dates.short(r.due)) + "</span></a>"; }).join("") + "</div>"
              : '<p class="muted">Bir konuyu tamamladığında tekrar takvimi burada başlar.</p>') + "</section>" +
        "</div>" +
      "</div>";
  }

  /* ---------- Ayarlar ---------- */
  var confirmReset = false, confirmDel = false;
  function viewSettings() {
    var st = S().settings;
    var prof = Store.profiles();
    var cloudOn = !!Store.cloud.ref;
    var counts = { topics: C.topics.length, quiz: 0, scenes: 0 };
    C.topics.forEach(function (t) { counts.quiz += t.quiz.length; counts.scenes += t.video.length; });
    main.innerHTML =
      '<div class="page"><div class="page-head"><div><h1>Ayarlar</h1></div></div>' +
        '<section class="card"><div class="card-head"><h2>Profil</h2>' + (cloudOn ? '<span class="chip good">İlerlemen claude.ai hesabına kaydediliyor</span>' : '<span class="chip">İlerleme bu tarayıcıda saklanıyor</span>') + "</div>" +
          '<div class="grid g2"><label class="field">Adın<input type="text" id="s-name" data-act="name" value="' + esc(S().name) + '" placeholder="İsteğe bağlı"></label>' +
          (cloudOn ? '<p class="muted small">claude.ai\'de her kullanıcının ilerlemesi kendi hesabında ayrı tutulur. Bu sayfayı arkadaşlarınla paylaşırsan herkes kendi planını görür.</p>' :
            '<div class="stack" style="gap:8px"><span class="field" style="font-weight:600;font-size:.9rem">Bu cihazdaki profiller</span><div class="row">' +
              prof.list.map(function (p) { return '<button class="btn sm' + (p.id === prof.current ? " primary" : "") + '" data-act="profile" data-id="' + p.id + '">' + esc(p.name || "Adsız profil") + "</button>"; }).join("") +
              '<button class="btn sm ghost" data-act="addprofile">+ Yeni profil</button>' +
              (prof.list.length > 1 && !confirmDel ? '<button class="btn sm ghost danger" data-act="askdelprofile">Bu profili sil</button>' : "") +
            "</div>" +
            (prof.list.length > 1 && confirmDel ? '<div class="row"><span>"' + esc(S().name || "Adsız profil") + '" profilinin bütün ilerlemesi, planları ve notları silinecek.</span><button class="btn danger" data-act="delprofile">Evet, profili sil</button><button class="btn ghost" data-act="canceldelprofile">Vazgeç</button></div>' : "") +
            '<p class="muted small">Aynı cihazı kardeşinle ya da arkadaşınla kullanıyorsan herkes kendi profilinde kendi rutinini ve ilerlemesini tutar.</p></div>') +
          "</div></section>" +
        '<section class="card"><div class="card-head"><h2>AI video sesi</h2></div><div class="stack">' +
          '<div class="seg" role="group" aria-label="Ses kaynağı">' + [["auto", "Otomatik"], ["claude", "Claude sesi"], ["browser", "Tarayıcı sesi"], ["silent", "Sessiz (alt yazı)"]].map(function (o) {
            return '<button type="button" data-act="voice" data-v="' + o[0] + '" aria-pressed="' + (st.voice === o[0]) + '">' + o[1] + "</button>";
          }).join("") + "</div>" +
          '<div class="row"><label class="field" style="flex-direction:row;align-items:center;gap:10px">Hız<select id="s-rate" data-act="rate">' + [0.8, 1, 1.15, 1.3, 1.5].map(function (r) { return '<option value="' + r + '"' + (r === st.rate ? " selected" : "") + ">" + String(r).replace(".", ",") + "×</option>"; }).join("") + '</select></label><button class="btn sm" data-act="testvoice">Sesi dene</button><span class="muted small" id="voiceinfo"></span></div>' +
          '<p class="muted small">Otomatik: claude.ai\'de Claude sesi, değilse cihazının Türkçe sesi kullanılır. İkisi de yoksa video alt yazıyla, sessiz oynar.</p>' +
        "</div></section>" +
        '<section class="card"><div class="card-head"><h2>Görünüm</h2></div><div class="seg" role="group" aria-label="Tema">' + [["system", "Sistem"], ["light", "Açık"], ["dark", "Koyu"]].map(function (o) {
          return '<button type="button" data-act="theme" data-v="' + o[0] + '" aria-pressed="' + (st.theme === o[0]) + '">' + o[1] + "</button>";
        }).join("") + "</div></section>" +
        '<section class="card"><div class="card-head"><h2>Yedekle ve taşı</h2></div><div class="stack">' +
          '<p class="muted small">İlerlemeni başka bir cihaza taşımak için yedeği kopyala, diğer cihazda aşağıya yapıştırıp yükle.</p>' +
          '<div class="row"><button class="btn" data-act="copybackup">Yedeği kopyala</button>' + (Downloads.api || !Downloads.inArtifact ? '<button class="btn" data-act="dlbackup">Dosya olarak indir</button>' : "") + '<label class="btn">Dosyadan yükle<input type="file" accept="application/json,.json" data-act="filebackup" class="sr"></label></div>' +
          '<textarea id="backup" placeholder="Yedek metnini buraya yapıştır" style="min-height:80px"></textarea>' +
          '<div class="row"><button class="btn" data-act="loadbackup">Yapıştırılan yedeği yükle</button></div>' +
        "</div></section>" +
        '<section class="card"><div class="card-head"><h2>İlerlemeyi sıfırla</h2></div>' +
          (confirmReset ? '<div class="row"><span>Bütün konu ilerlemen, planların ve notların silinecek. Rutinin kalır.</span><button class="btn danger" data-act="doreset">Evet, sıfırla</button><button class="btn ghost" data-act="cancelreset">Vazgeç</button></div>'
            : '<button class="btn danger" data-act="askreset">İlerlemeyi sıfırla</button>') +
        "</section>" +
        '<section class="card"><div class="card-head"><h2>Hakkında</h2></div><div class="prose md">' +
          "<p>MEB'in açıklamasına göre Türkiye Yüzyılı Maarif Modeli ile 9. sınıfa başlayan öğrenciler YKS'ye ilk kez <b>2028</b>'de girecek. TYT ve AYT soruları yeni müfredata uygun, <b>beceri ve bağlam temelli</b> hazırlanacak. YKS'nin adı, oturumları ve yerleştirme düzeni aynı kalıyor.</p>" +
          "<p>ÖSYM resmî bir \"Maarif TYT konu listesi\" yayımlamadı. Bu sitedeki konular, MEB'in resmî Maarif öğretim programlarından (tymm.meb.gov.tr) alındı ve TYT kapsamına göre seçildi: matematik, fizik, kimya, biyoloji ve coğrafyada 9–10. sınıf; tarihte 9–11. sınıf ile 12. sınıf İnkılap Tarihi'nin ilk iki ünitesi; felsefede 10–11. sınıf; din kültüründe 9–12. sınıf; Türkçede Türk Dili ve Edebiyatı 9–12 programının dil ve okuma becerileri. Her konu sayfasında, konunun karşıladığı öğrenme çıktıları program kodlarıyla (ör. MAT.9.1.1) listelenir. Mini testlerde her konuda en az iki bağlam temelli soru var.</p>" +
          "<p>TYT: 120 soru, 165 dakika. Türkçe 40, Sosyal Bilimler 20 (Tarih 5, Coğrafya 5, Felsefe 5, Din Kültürü 5), Temel Matematik 40, Fen Bilimleri 20 (Fizik 7, Kimya 7, Biyoloji 6). Net = doğru − yanlış ÷ 4.</p>" +
          '<p class="muted small">İçerik: ' + counts.topics + " konu, " + counts.quiz + " test sorusu, " + counts.scenes + ' video sahnesi. Konu anlatımları ve AI video metinleri yapay zekâ ile hazırlandı ve ayrı bir denetimden geçirildi; yine de ders kitabınla karşılaştırarak çalış. Kaynaklar: <a href="https://www.meb.gov.tr/yks-ve-lgsde-yeni-mufredata-uyumlu-soru-modeli-2028de-hayata-gececek/haber/39265/tr" target="_blank" rel="noopener">MEB duyurusu</a>, <a href="https://tymm.meb.gov.tr/ogretim-programlari/ortaogretim" target="_blank" rel="noopener">Maarif ortaöğretim programları</a>.</p>' +
        "</div></section>" +
      "</div>";
    window.Voice.init().then(function () {
      var el = document.getElementById("voiceinfo");
      if (el) el.textContent = "Claude sesi: " + (window.Voice.claude ? "var" : "yok") + " · Türkçe tarayıcı sesi: " + (window.Voice.trVoice ? "var" : "yok");
    });
  }

  /* ---------- Olaylar ---------- */
  var noteTimer, notePending = null;
  function flushNote() {
    clearTimeout(noteTimer);
    if (!notePending) return;
    var p = notePending; notePending = null;
    Store.topic(p.id).notes = p.el.value;
    Store.save({ silent: true });
  }
  /* Profil değişince bu oturuma ait geçici durumlar (yazılmamış not, test cevapları, odak sayacı) sıfırlanır */
  function resetSession() {
    flushNote();
    Quiz.topicId = null; Quiz.answers = []; Quiz.graded = false;
    if (Timer.iv) clearInterval(Timer.iv);
    Timer.running = false; Timer.iv = null; Timer.left = Timer.len * 60;
    confirmReset = false; confirmDel = false;
  }
  function onInput(e) {
    var el = e.target, act = el.getAttribute("data-act");
    if (act === "note") {
      notePending = { id: el.getAttribute("data-id"), el: el };
      clearTimeout(noteTimer);
      noteTimer = setTimeout(flushNote, 400);
    }
    if (act === "name") { S().name = el.value.trim(); Store.save({ silent: true }); }
  }
  function onChange(e) {
    var el = e.target, act = el.getAttribute("data-act");
    var r = S().routine;
    if (!act) return;
    if (act === "task") return toggleTask(el.getAttribute("data-date"), el.getAttribute("data-id"), el.checked);
    var touch = function () { r.configured = true; Store.save({ silent: true }); };
    if (act === "day") { r.days[+el.getAttribute("data-i")] = el.checked; if (el.checked && !r.minutes[+el.getAttribute("data-i")]) r.minutes[+el.getAttribute("data-i")] = 120; touch(); return rerender(); }
    if (act === "mins") { r.minutes[+el.getAttribute("data-i")] = +el.value; touch(); return rerender(); }
    if (act === "start") { r.start = el.value || "17:00"; return touch(); }
    if (act === "exam") { r.examDate = el.value || ""; touch(); setNav("plan"); return rerender(); }
    if (act === "mock") { r.mockDay = +el.value; touch(); return rerender(); }
    if (act === "par") { r.paragraph = Math.max(0, Math.min(40, +el.value || 0)); touch(); return rerender(); }
    if (act === "prob") { r.problems = Math.max(0, Math.min(30, +el.value || 0)); touch(); return rerender(); }
    if (act === "break") { r.breakMin = +el.value; return touch(); }
    if (act === "prio") { r.prio[el.getAttribute("data-s")] = +el.value; touch(); return rerender(); }
    if (act === "rate") { S().settings.rate = parseFloat(el.value) || 1; return Store.save({ silent: true }); }
    if (act === "filebackup") {
      var f = el.files && el.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () { try { Store.importJSON(String(fr.result)); toast("Yedek yüklendi."); rerender(); } catch (err) { toast(err.message || "Yedek okunamadı."); } };
      fr.readAsText(f);
    }
  }
  function toggleTask(date, id, checked) {
    var p = S().plans[date];
    if (!p) return;
    var t = p.tasks.find(function (x) { return x.id === id; });
    if (!t) return;
    t.done = checked;
    t.userUndone = !checked;
    if (t.type === "topic" && C.topicById[t.topicId]) {
      var tp = Store.topic(t.topicId);
      if (t.partial) {
        // Kısmi görev: konuyu tamamlamaz, çalışılan süreyi konuya yazar; kalanı sonraki günlere planlanır.
        if (checked && !t.setPart) { Planner.addPartial(t.topicId, t.minutes || 0); t.setPart = true; }
        else if (!checked && t.setPart) { Planner.addPartial(t.topicId, -(t.minutes || 0)); t.setPart = false; }
      }
      else if (checked && !tp.done) { Planner.completeTopic(t.topicId, date); t.setTopic = true; }
      else if (!checked && t.setTopic) { Planner.uncompleteTopic(t.topicId); t.setTopic = false; }
    }
    if (t.type === "review" && C.topicById[t.topicId]) {
      var tr = Store.topic(t.topicId);
      if (checked) { t.prevRev = tr.rev ? { stage: tr.rev.stage, due: tr.rev.due } : null; Planner.completeReview(t.topicId, date); }
      else if (t.prevRev !== undefined) { tr.rev = t.prevRev; delete t.prevRev; }
    }
    Store.save({ silent: true });
    if (checked) {
      var real = p.tasks.filter(function (x) { return x.type !== "rest"; });
      if (real.length && real.every(function (x) { return x.done; })) toast("Bugünün bütün görevleri tamam. Eline sağlık!");
    }
    rerender();
  }
  function onClick(e) {
    var b = e.target.closest("[data-act]");
    if (!b || b.tagName === "INPUT" || b.tagName === "SELECT" || b.tagName === "TEXTAREA") return;
    var act = b.getAttribute("data-act");
    var hash = currentRoute;
    var topicId = hash.indexOf("konu-") === 0 ? hash.slice(5) : null;
    switch (act) {
      case "jump":
        var target = document.getElementById(b.getAttribute("data-to"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        break;
      case "regen":
        Planner.regenerate(today());
        toast("Plan rutinine göre yenilendi.");
        rerender();
        break;
      case "tlen":
        if (!Timer.running) { Timer.len = +b.getAttribute("data-m"); Timer.left = Timer.len * 60; rerender(); }
        break;
      case "tgo":
        if (Timer.running) { Timer.running = false; clearInterval(Timer.iv); Timer.iv = null; }
        else { Timer.running = true; Timer.endAt = Date.now() + Timer.left * 1000; Timer.iv = setInterval(timerTick, 500); }
        b.textContent = Timer.running ? "Duraklat" : "Başlat";
        break;
      case "treset":
        Timer.running = false; clearInterval(Timer.iv); Timer.iv = null; Timer.left = Timer.len * 60; timerTick(); rerender();
        break;
      case "read":
        if (topicId) markRead(topicId);
        break;
      case "complete":
        Planner.completeTopic(b.getAttribute("data-id"), today());
        Planner.sync(today());
        Store.save({ silent: true });
        renderSteps(b.getAttribute("data-id"));
        setNav("dersler");
        toast("Konu tamamlandı. İlk tekrarı yarın planına gelecek.");
        break;
      case "uncomplete":
        Planner.uncompleteTopic(b.getAttribute("data-id"));
        Store.save({ silent: true });
        renderSteps(b.getAttribute("data-id"));
        setNav("dersler");
        toast("Tamamlandı işareti kaldırıldı.");
        break;
      case "review":
        Planner.completeReview(b.getAttribute("data-id"), today());
        Planner.sync(today());
        Store.save({ silent: true });
        renderSteps(b.getAttribute("data-id"));
        toast("Tekrar tamamlandı.");
        break;
      case "opt":
        if (Quiz.graded) break;
        var qi = +b.getAttribute("data-q"), ci = +b.getAttribute("data-c");
        Quiz.answers[qi] = Quiz.answers[qi] === ci ? null : ci;
        if (topicId) renderQuiz(topicId);
        break;
      case "grade":
        if (topicId) gradeQuiz(topicId);
        break;
      case "retry":
        Quiz.answers = []; Quiz.graded = false;
        if (topicId) { renderQuiz(topicId); document.getElementById("v-quiz").scrollIntoView({ behavior: "smooth" }); }
        break;
      case "preset":
        var m = +b.getAttribute("data-m");
        var r = S().routine;
        r.minutes = r.minutes.map(function (x, i) { return r.days[i] ? (i >= 5 ? Math.round(m * 1.25 / 15) * 15 : m) : x; });
        r.configured = true;
        Store.save({ silent: true });
        rerender();
        break;
      case "saveroutine":
        S().routine.configured = true;
        Planner.regenerate(today());
        toast("Rutin kaydedildi, bugünün planı güncellendi.");
        location.hash = "#bugun";
        break;
      case "wk":
        planWeekOffset = +b.getAttribute("data-o");
        rerender();
        break;
      case "voice":
        S().settings.voice = b.getAttribute("data-v");
        Store.save({ silent: true });
        rerender();
        break;
      case "testvoice":
        window.Voice.init().then(function () {
          var eng = window.Voice.engine(S().settings.voice);
          if (eng === "silent") { toast("Bu cihazda ses yok; videolar alt yazıyla oynar."); return; }
          window.Voice.speak(eng, "Merhaba! Ben yapay zekâ öğretmeninim. TYT yolculuğunda konuları birlikte çalışacağız.", S().settings.rate || 1);
        });
        break;
      case "theme":
        S().settings.theme = b.getAttribute("data-v");
        applyTheme();
        Store.save({ silent: true });
        rerender();
        break;
      case "profile":
        if (b.getAttribute("data-id") === Store.profiles().current) break;
        resetSession();
        Store.switchProfile(b.getAttribute("data-id"));
        applyTheme();
        toast("Profil değiştirildi.");
        break;
      case "addprofile":
        resetSession();
        Store.addProfile("");
        applyTheme();
        toast("Yeni profil oluşturuldu. Adını yazabilirsin.");
        rerender();
        break;
      case "askdelprofile": confirmDel = true; rerender(); break;
      case "canceldelprofile": confirmDel = false; rerender(); break;
      case "delprofile":
        resetSession();
        Store.removeProfile(Store.profiles().current);
        applyTheme();
        toast("Profil silindi.");
        rerender();
        break;
      case "copybackup":
        var text = Store.exportJSON();
        var ta = document.getElementById("backup");
        var fallback = function () { ta.value = text; ta.focus(); ta.select(); toast("Yedek kutuya yazıldı; seçip kopyala."); };
        try { navigator.clipboard.writeText(text).then(function () { toast("Yedek panoya kopyalandı."); }, fallback); } catch (err) { fallback(); }
        break;
      case "dlbackup":
        var fname = "tyt-maarif-yedek-" + today() + ".json";
        if (Downloads.api) {
          // claude.ai görünümünde dosya, platformun indirme onayıyla verilir
          Downloads.api.save({ filename: fname, data: Store.exportJSON() }).then(function () {
            toast("Yedek dosyası kaydedildi.");
          }, function (err) {
            var code = err && err.code;
            toast(code === "declined" ? "İndirme iptal edildi." : code === "rate_limited" ? "Bir indirme onayı zaten açık; biraz sonra yeniden dene." : "Bu görünümde dosya indirilemiyor; yedeği kopyala.");
          });
          break;
        }
        try {
          var blob = new Blob([Store.exportJSON()], { type: "application/json" });
          var a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = fname;
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
        } catch (err) { toast("İndirme desteklenmiyor; yedeği kopyala."); }
        break;
      case "loadbackup":
        try { Store.importJSON(document.getElementById("backup").value); toast("Yedek yüklendi."); rerender(); }
        catch (err) { toast(err.message && err.message.indexOf("TYT") >= 0 ? err.message : "Bu metin geçerli bir yedek değil."); }
        break;
      case "askreset": confirmReset = true; rerender(); break;
      case "cancelreset": confirmReset = false; rerender(); break;
      case "doreset": confirmReset = false; Store.reset(); toast("İlerleme sıfırlandı."); rerender(); break;
    }
  }

  var themeSet = false;
  function applyTheme() {
    var t = S().settings.theme;
    if (t === "light" || t === "dark") { document.documentElement.setAttribute("data-theme", t); themeSet = true; }
    else if (themeSet) { document.documentElement.removeAttribute("data-theme"); themeSet = false; }
  }

  /* claude.ai görünümünde dosya indirme 'downloads' yeteneğiyle yapılır (sandbox içinde <a download> çalışmaz) */
  var Downloads = { api: null, inArtifact: !!(window.claude && typeof window.claude.use === "function") };

  /* Başka sekmeden ya da buluttan gelen değişiklik: yazı yazarken ya da video oynarken sayfayı baştan çizme */
  var extPending = false;
  function onExternal() {
    var a = document.activeElement;
    var typing = a && (a.tagName === "TEXTAREA" || (a.tagName === "INPUT" && /^(text|search|date|time|number)$/.test(a.type)));
    if (typing) { extPending = true; return; }
    applyTheme();
    if (currentRoute.indexOf("konu-") === 0 && C.topicById[currentRoute.slice(5)]) { renderSteps(currentRoute.slice(5)); return; }
    rerender();
  }

  /* ---------- Başlat ---------- */
  function start() {
    buildShell();
    applyTheme();
    Store.onChange(function () { applyTheme(); rerender(); });
    Store.onExternal(onExternal);
    document.addEventListener("focusout", function () { if (extPending) { extPending = false; setTimeout(onExternal, 0); } });
    window.addEventListener("pagehide", function () { flushNote(); Store.flush(); });
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") { flushNote(); Store.flush(); } });
    if (Downloads.inArtifact) {
      window.claude.use("downloads").then(function (d) {
        Downloads.api = d || null;
        if (d && currentRoute === "ayarlar") rerender();
      }).catch(function () {});
    }
    window.addEventListener("hashchange", route);
    route();
    // Gün değişirse (sayfa açık kalırsa) yeni günün planı oluşsun
    var lastDay = today();
    setInterval(function () { if (today() !== lastDay) { lastDay = today(); if (!currentRoute || currentRoute === "bugun") rerender(); } }, 60000);
    Store.connectCloud(function () { toast("İlerlemen hesabından yüklendi."); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
  window.App = { C: C };
})();
