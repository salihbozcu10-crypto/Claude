/* Tarih yardımcıları ve rutine göre günlük görev planlayıcı. */
(function () {
  var AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var GUNLER = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
  var GUN_KISA = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  var Dates = {
    AYLAR: AYLAR, GUNLER: GUNLER, GUN_KISA: GUN_KISA,
    iso: function (d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); },
    parse: function (s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); },
    today: function () { return Dates.iso(new Date()); },
    add: function (s, n) { var d = Dates.parse(s); d.setDate(d.getDate() + n); return Dates.iso(d); },
    dow: function (s) { return (Dates.parse(s).getDay() + 6) % 7; },
    diff: function (a, b) { return Math.round((Dates.parse(b) - Dates.parse(a)) / 86400000); },
    monday: function (s) { return Dates.add(s, -Dates.dow(s)); },
    long: function (s) { var d = Dates.parse(s); return d.getDate() + " " + AYLAR[d.getMonth()] + " " + GUNLER[Dates.dow(s)]; },
    short: function (s) { var d = Dates.parse(s); return d.getDate() + " " + AYLAR[d.getMonth()]; },
    full: function (s) { var d = Dates.parse(s); return d.getDate() + " " + AYLAR[d.getMonth()] + " " + d.getFullYear(); }
  };
  window.Dates = Dates;

  var REVIEW_GAPS = [1, 3, 7, 14, 30];   // tamamlandıktan sonra 1, sonra 3, 7, 14, 30 gün
  var REVIEW_MIN = [15, 12, 10, 10, 8];  // ileri tekrarlar daha kısa sürer
  var MAX_REVIEWS = 5;                   // bir günde en fazla tekrar
  var PRIO_MULT = { 0: 0, 1: 0.5, 2: 1, 3: 1.8 };
  var C = null; // içerik dizinleri (App tarafından verilir)

  function S() { return window.Store.state; }
  function prioOf(subjId) { var p = S().routine.prio[subjId]; return p == null ? 2 : p; }

  /* Simülasyon durumu: gelecekteki günleri (hafta görünümü, bitiş tahmini) planlarken
     planlanmış konuları, kısmi çalışılanları ve tekrar takvimini kayda dokunmadan izler. */
  function newSim() { return { exclude: {}, recent: null, reviewed: {}, revs: {}, part: {} }; }
  function fillSim(sim) {
    sim.exclude = sim.exclude || {}; sim.reviewed = sim.reviewed || {};
    sim.revs = sim.revs || {}; sim.part = sim.part || {};
    return sim;
  }
  function simReview(sim, id, stage, date) {
    var next = stage + 1;
    sim.revs[id] = next >= REVIEW_GAPS.length ? { stage: next, due: null } : { stage: next, due: Dates.add(date, REVIEW_GAPS[next]) };
  }
  /* Bir günün (kayıtlı) görevlerini simülasyona işle */
  function applyTasks(tasks, date, sim) {
    (tasks || []).forEach(function (t) {
      if (!t.topicId || !C.topicById[t.topicId]) return;
      if (t.type === "topic") {
        if (t.partial) sim.part[t.topicId] = (sim.part[t.topicId] || 0) + (t.done ? 0 : t.minutes || 0);
        else if (!sim.exclude[t.topicId]) { sim.exclude[t.topicId] = 1; if (!(S().topics[t.topicId] || {}).done) sim.revs[t.topicId] = { stage: 0, due: Dates.add(date, REVIEW_GAPS[0]) }; }
      }
      if (t.type === "review" && !t.done) simReview(sim, t.topicId, t.stage || 0, date);
    });
  }

  function topicTasksBySubject(from, to) {
    var counts = {};
    Object.keys(S().plans).forEach(function (d) {
      if (d < from || d > to) return;
      (S().plans[d].tasks || []).forEach(function (t) { if (t.type === "topic") counts[t.subject] = (counts[t.subject] || 0) + 1; });
    });
    return counts;
  }

  function nextTopic(subjId, isEx) {
    var list = C.bySubject[subjId] || [];
    var started = null, fresh = null;
    for (var i = 0; i < list.length; i++) {
      var t = list[i], st = S().topics[t.id] || {};
      if (st.done || isEx(t.id)) continue;
      if (!started && (st.video || st.read || st.quiz || st.part)) started = t;
      if (!fresh) fresh = t;
      if (started) break;
    }
    return started || fresh;
  }

  function remainingShare(subjId, isEx) {
    var list = C.bySubject[subjId] || [];
    if (!list.length) return 0;
    var left = list.filter(function (t) { return !(S().topics[t.id] || {}).done && !isEx(t.id); }).length;
    return left / list.length;
  }

  /* Konunun kalan süresi: önceki günlerde kısmen çalışıldıysa o kadar az */
  function minutesLeft(t, sim) {
    var done = ((S().topics[t.id] || {}).part || 0) + (sim.part[t.id] || 0);
    return Math.max(15, t.minutes - done);
  }

  function reviewsDue(date, sim) {
    var out = [], seen = {};
    function add(id, rev) {
      if (seen[id]) return; seen[id] = 1;
      if (rev && rev.due && rev.due <= date && C.topicById[id] && !sim.reviewed[id]) out.push({ id: id, due: rev.due, stage: rev.stage || 0 });
    }
    Object.keys(sim.revs).forEach(function (id) { add(id, sim.revs[id]); });
    Object.keys(S().topics).forEach(function (id) { add(id, S().topics[id].rev); });
    out.sort(function (a, b) { return a.due < b.due ? -1 : a.due > b.due ? 1 : a.stage - b.stage; });
    return out;
  }

  function reviewTask(r) {
    var t = C.topicById[r.id];
    var quick = r.stage >= 2;
    return {
      type: "review", topicId: r.id, subject: t.subject, stage: r.stage,
      title: "Tekrar: " + t.title,
      detail: (r.stage + 1) + ". tekrar. " + (quick
        ? "Önemli noktaları ve sık yapılan hataları oku, mini testi yeniden çöz."
        : "Notlarına ve önemli noktalara bak, sık yapılan hataları oku, mini testi yeniden çöz."),
      minutes: REVIEW_MIN[Math.min(r.stage, REVIEW_MIN.length - 1)] || 10
    };
  }

  function generate(date, simIn) {
    var r = S().routine;
    var dow = Dates.dow(date);
    var sim = fillSim(simIn || newSim());
    var full = sim.budget != null ? sim.budget : (r.days[dow] ? (r.minutes[dow] | 0) : 0);
    var budget = full;
    var tasks = [];
    function push(t) { t.id = date + "-" + tasks.length; t.done = false; tasks.push(t); }
    function takeReview(rv) { push(reviewTask(rv)); sim.reviewed[rv.id] = 1; simReview(sim, rv.id, rv.stage, date); }
    var due = reviewsDue(date, sim);

    if (budget <= 0) {
      push({ type: "rest", title: "Dinlenme günü", detail: "Rutinine göre bugün boş. Dinlenmek de planın parçası; yarın kaldığın yerden devam.", minutes: 0 });
      if (due.length && sim.budget == null) takeReview(due[0]);
      return tasks;
    }

    if (r.mockDay === dow && budget >= 90 && sim.budget == null) {
      var m = Math.min(165, budget);
      var whole = m >= 165;
      push({
        type: "mock",
        title: whole ? "TYT deneme sınavı (120 soru, 165 dk)" : "Yarım TYT denemesi (" + m + " dk)",
        detail: whole
          ? "Gerçek sınav koşullarında, tek oturumda çöz. Bitince her test için netini hesapla: doğru − yanlış ÷ 4."
          : "Türkçe ve Temel Matematik testlerini süre tutarak çöz. Netini hesapla: doğru − yanlış ÷ 4.",
        minutes: m
      });
      budget -= m;
      if (budget >= 20) {
        var a = Math.min(30, budget);
        push({ type: "analysis", title: "Deneme analizi", detail: "Yanlış ve boş bıraktığın her sorunun konusunu not et. Zayıf çıkan konuları Dersler sayfasından tekrar aç.", minutes: a });
        budget -= a;
      }
      for (var k = 0; k < due.length && k < MAX_REVIEWS; k++) {
        var mk = REVIEW_MIN[Math.min(due[k].stage, REVIEW_MIN.length - 1)];
        if (mk > budget) continue;
        takeReview(due[k]); budget -= mk;
      }
      return tasks;
    }

    // 1) Aralıklı tekrarlar: en eski vadeden başlayarak, günün en fazla %40'ı
    var revBudget = Math.max(15, Math.floor(full * 0.4));
    for (var i = 0, n = 0; i < due.length && n < MAX_REVIEWS; i++) {
      var rm = REVIEW_MIN[Math.min(due[i].stage, REVIEW_MIN.length - 1)];
      if (rm > revBudget || rm > budget) continue;
      takeReview(due[i]); budget -= rm; revBudget -= rm; n++;
    }
    // Yeni konulara ayrılan pay: soru antrenmanları bunu yemesin
    var reserve = full >= 35 ? Math.max(20, Math.round(full * 0.4)) : 0;
    // 2) Günlük paragraf (süre azsa soru sayısı küçülür)
    if (r.paragraph > 0 && prioOf("turkce") > 0) {
      var pm = Math.max(10, Math.min(50, Math.round(r.paragraph * 1.2)));
      var room = budget - reserve;
      if (room >= 10) {
        var pmin = Math.min(pm, room);
        var pq = pmin >= pm ? r.paragraph : Math.max(5, Math.floor(pmin / 1.2));
        push({ type: "drill", subject: "turkce", title: pq + " paragraf sorusu", detail: "Süre tut (soru başına ~1 dk). Önce soru kökünü oku, sonra metni. Yanlışlarının nedenini tek cümleyle not et.", minutes: pmin });
        budget -= pmin;
      }
    }
    // 3) Pazartesi, çarşamba, cuma problem pratiği
    if (r.problems > 0 && (dow === 0 || dow === 2 || dow === 4) && prioOf("matematik") > 0) {
      var qm = Math.max(10, Math.min(45, Math.round(r.problems * 1.5)));
      var room2 = budget - reserve;
      if (room2 >= 10) {
        var qmin = Math.min(qm, room2);
        var qq = qmin >= qm ? r.problems : Math.max(5, Math.floor(qmin / 1.5));
        push({ type: "drill", subject: "matematik", title: qq + " problem sorusu", detail: "Karışık problem çöz: yaş, işçi, yüzde, hareket. Takıldığın türün konu sayfasına dön.", minutes: qmin });
        budget -= qmin;
      }
    }
    // 4) Yeni konular
    var recent = sim.recent || topicTasksBySubject(Dates.add(date, -6), Dates.add(date, -1));
    var dayEx = {};
    var isEx = function (id) { return sim.exclude[id] || dayEx[id]; };
    var usedToday = {};
    var count = 0;
    while (budget >= 20 && count < 4) {
      var best = null, bestScore = -1;
      for (var s = 0; s < C.subjects.length; s++) {
        var subj = C.subjects[s];
        var mult = PRIO_MULT[prioOf(subj.id)];
        if (!mult) continue;
        var cand = nextTopic(subj.id, isEx);
        if (!cand) continue;
        var used = usedToday[subj.id] || 0;
        var score = subj.weight * mult * (0.5 + remainingShare(subj.id, isEx)) / (1 + (recent[subj.id] || 0) * 0.6) / (1 + used * 3);
        // yarım kalan konu önce bitirilsin
        if (((S().topics[cand.id] || {}).part || 0) + (sim.part[cand.id] || 0) > 0) score *= 10;
        if (score > bestScore) { bestScore = score; best = cand; }
      }
      if (!best) break;
      var need = minutesLeft(best, sim);
      var tm = need, partial = false;
      if (tm > budget) { tm = budget; partial = true; }
      var started = ((S().topics[best.id] || {}).part || 0) + (sim.part[best.id] || 0) > 0;
      push({
        type: "topic", topicId: best.id, subject: best.subject,
        title: best.title,
        partial: partial || undefined,
        detail: partial
          ? "Bugün " + tm + " dakika: " + (started ? "kaldığın yerden devam et" : "AI videoyu izle ve anlatımın ilk bölümlerini oku") + ". Kalanı sonraki günlere planlanır."
          : started ? "Kaldığın yerden devam et, mini testi çöz ve konuyu tamamla." : "AI videoyu izle, anlatımı oku, mini testi çöz ve konuyu tamamla.",
        minutes: tm
      });
      dayEx[best.id] = 1;
      if (partial) sim.part[best.id] = (sim.part[best.id] || 0) + tm;
      else { sim.exclude[best.id] = 1; sim.revs[best.id] = { stage: 0, due: Dates.add(date, REVIEW_GAPS[0]) }; }
      usedToday[best.subject] = (usedToday[best.subject] || 0) + 1;
      recent[best.subject] = (recent[best.subject] || 0) + 1;
      budget -= tm;
      count++;
    }
    if (!tasks.some(function (t) { return t.type === "topic"; }) && !C.topics.some(function (t) { return !(S().topics[t.id] || {}).done && !sim.exclude[t.id]; })) {
      push({ type: "drill", subject: "turkce", title: "Karma tekrar ve deneme sorusu", detail: "Bütün konuları tamamladın. Zayıf konularını İlerleme sayfasından seçip mini testleri yeniden çöz.", minutes: Math.max(20, budget) });
    }
    return tasks;
  }

  var Planner = {
    REVIEW_GAPS: REVIEW_GAPS,
    init: function (content) { C = content; },
    generate: generate,
    /* Bugünün planı yoksa oluşturup kaydeder */
    ensure: function (date) {
      var st = S();
      if (!st.plans[date]) {
        st.plans[date] = { tasks: generate(date), at: Date.now() };
        window.Store.save({ silent: true });
      }
      Planner.sync(date);
      return st.plans[date];
    },
    /* Konu sayfasında yapılanları görevlere yansıt */
    sync: function (date) {
      var p = S().plans[date];
      if (!p) return;
      var changed = false;
      p.tasks.forEach(function (t) {
        if (t.done || t.userUndone) return;
        var st = S().topics[t.topicId];
        if (!st) return;
        if (t.type === "topic" && st.done) { t.done = true; t.auto = true; changed = true; }
        if (t.type === "review" && st.rev && (st.rev.stage > t.stage || !st.rev.due)) { t.done = true; t.auto = true; changed = true; }
      });
      if (changed) window.Store.save({ silent: true });
    },
    /* Yapılmamış görevleri rutine göre yeniden üret (yapılanlar kalır) */
    regenerate: function (date) {
      var st = S();
      var old = st.plans[date] ? st.plans[date].tasks : [];
      var kept = old.filter(function (t) { return t.done; });
      var sim = newSim();
      kept.forEach(function (t) {
        if (t.type === "topic" && t.topicId && !t.partial) sim.exclude[t.topicId] = 1;
        if (t.type === "review") sim.reviewed[t.topicId] = 1;
      });
      var r = st.routine, dow = Dates.dow(date);
      var budget = r.days[dow] ? r.minutes[dow] : 0;
      var usedMin = kept.reduce(function (a, t) { return a + (t.minutes || 0); }, 0);
      if (kept.length) sim.budget = Math.max(0, budget - usedMin);
      var fresh = generate(date, sim);
      var merged = kept.slice();
      fresh.forEach(function (t) {
        if (t.type === "rest" && kept.length) return;
        if (t.type === "drill" && kept.some(function (k) { return k.type === "drill" && k.subject === t.subject; })) return;
        if ((t.type === "mock" || t.type === "analysis") && kept.some(function (k) { return k.type === t.type; })) return;
        if (t.type === "topic" && kept.some(function (k) { return k.type === "topic" && k.topicId === t.topicId; })) return;
        merged.push(t);
      });
      merged.forEach(function (t, i) { t.id = date + "-" + i + "-" + Date.now().toString(36); });
      st.plans[date] = { tasks: merged, at: Date.now() };
      window.Store.save();
    },
    /* Haftalık görünüm: geçmiş günler kayıttan, bugün kayıttan, gelecek günler simülasyondan */
    week: function (monday) {
      var today = Dates.today();
      var out = [];
      var sim = newSim();
      sim.recent = topicTasksBySubject(Dates.add(today, -6), today);
      var tp = S().plans[today];
      if (tp) applyTasks(tp.tasks, today, sim);
      for (var i = 0; i < 7; i++) {
        var d = Dates.add(monday, i);
        out.push(d <= today ? { date: d, tasks: S().plans[d] ? S().plans[d].tasks : null, stored: true } : { date: d, tasks: null, stored: false });
      }
      // gelecek günler: bugünden itibaren sırayla simüle edilir
      var d2 = Dates.add(today, 1);
      var last = Dates.add(monday, 6);
      while (d2 <= last) {
        var tasks = generate(d2, sim);
        var slot = out.find(function (o) { return o.date === d2; });
        if (slot) slot.tasks = tasks;
        d2 = Dates.add(d2, 1);
      }
      return out;
    },
    completeTopic: function (id, date) {
      var tp = window.Store.topic(id);
      if (!tp.done) {
        tp.done = date;
        tp.rev = { stage: 0, due: Dates.add(date, REVIEW_GAPS[0]) };
      }
    },
    uncompleteTopic: function (id) {
      var tp = window.Store.topic(id);
      delete tp.done; delete tp.rev;
    },
    /* Kısmi konu görevi işaretlenince çalışılan dakikayı konuya yaz */
    addPartial: function (id, minutes) {
      var tp = window.Store.topic(id);
      var v = Math.max(0, (tp.part || 0) + minutes);
      if (v) tp.part = v; else delete tp.part;
    },
    completeReview: function (id, date) {
      var tp = window.Store.topic(id);
      var stage = (tp.rev ? tp.rev.stage : 0) + 1;
      tp.lastReview = date;
      if (stage >= REVIEW_GAPS.length) tp.rev = { stage: stage, due: null };
      else tp.rev = { stage: stage, due: Dates.add(date, REVIEW_GAPS[stage]) };
    },
    /* Bu rutinle konuların ne zaman biteceği: planlayıcının kendisiyle gün gün simüle edilir,
       böylece tekrarlar, paragraf/problem antrenmanı ve denemeler de hesaba girer. */
    estimateFinish: function () {
      var st = S();
      var left = C.topics.filter(function (t) { return !(st.topics[t.id] || {}).done && PRIO_MULT[prioOf(t.subject)]; });
      if (!left.length) return { done: true, remaining: 0 };
      var remaining = left.reduce(function (a, t) { return a + Math.max(0, t.minutes - ((st.topics[t.id] || {}).part || 0)); }, 0);
      var today = Dates.today();
      var sim = newSim();
      sim.recent = topicTasksBySubject(Dates.add(today, -6), today);
      if (st.plans[today]) applyTasks(st.plans[today].tasks, today, sim);
      function open() { for (var j = 0; j < left.length; j++) if (!sim.exclude[left[j].id]) return true; return false; }
      if (!open()) return { done: false, remaining: remaining, weekly: 0, date: today };
      var weekly = 0;
      for (var i = 1; i <= 730; i++) {
        var d = Dates.add(today, i);
        generate(d, sim).forEach(function (t) { if (t.type === "topic" && i <= 7) weekly += t.minutes; });
        if (!open()) return { done: false, remaining: remaining, weekly: weekly, date: d };
      }
      return { done: false, remaining: remaining, weekly: weekly, date: null };
    }
  };
  window.Planner = Planner;
})();
