/* İlerleme kaydı.
   - Tarayıcıda: localStorage (profil başına ayrı anahtar). Aynı tarayıcıda birden fazla sekme açıksa
     değişiklikler 'storage' olayıyla birbirine aktarılır.
   - claude.ai Artifact olarak açıldığında: 'db' yeteneği varsa her kullanıcının kendi özel belgesine de yazılır,
     böylece ilerleme cihazlar arasında taşınır. Yoksa yalnızca tarayıcıda kalır.
   Kopyalar hiçbir zaman körlemesine üstüne yazılmaz: son ortak sürüme göre üç yönlü birleştirilir
   (bir cihazda tamamlanan konu, başka cihazdaki eski kopya yüzünden kaybolmaz). */
(function () {
  var PROFILES_KEY = "tyt-maarif:profiles";
  var KEY_PREFIX = "tyt-maarif:state:";
  var BASE_SUFFIX = ":bulut";            // buluttaki son ortak sürüm (birleştirme tabanı)
  var listeners = [], externals = [];
  var NOBASE = { nobase: true };          // ortak taban bilinmiyor
  var BAD_KEYS = { "__proto__": 1, "constructor": 1, "prototype": 1 };

  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function lsDel(k) { try { window.localStorage.removeItem(k); } catch (e) {} }

  function isObj(x) { return !!x && typeof x === "object" && !Array.isArray(x); }
  function clone(x) { return x === undefined ? undefined : JSON.parse(JSON.stringify(x)); }
  function same(a, b) { return a === b || JSON.stringify(a) === JSON.stringify(b); }
  function keysOf(o) { return Object.keys(o).filter(function (k) { return !BAD_KEYS[k]; }); }

  function defaultRoutine() {
    return {
      configured: false,
      days: [true, true, true, true, true, true, true],      // Pzt … Paz
      minutes: [120, 120, 120, 120, 120, 150, 180],
      start: "17:00",
      mockDay: 6,               // 0=Pzt … 6=Paz, -1 = deneme yok
      paragraph: 20,            // günlük paragraf sorusu
      problems: 10,             // Pzt/Çar/Cum problem pratiği (soru)
      prio: {},                 // ders id -> 0 (atla) | 1 (düşük) | 2 (normal) | 3 (yüksek)
      examDate: "",
      breakMin: 10
    };
  }
  function defaultState() {
    return {
      v: 1,
      updated: 0,
      name: "",
      routine: defaultRoutine(),
      topics: {},     // id -> { video, read, quiz:{best,last,n,at}, done, rev:{stage,due}, notes, seen, part }
      plans: {},      // YYYY-MM-DD -> { tasks:[…], at }
      history: {},    // eski günlerin özeti: YYYY-MM-DD -> { m, d, t }
      extra: {},      // YYYY-MM-DD -> serbest çalışma dakikası (odak sayacı)
      last: null,     // en son açılan konu id
      settings: { voice: "auto", rate: 1, theme: "system", captions: true }
    };
  }
  function merge(base, obj) {
    if (!isObj(obj)) return base;
    keysOf(obj).forEach(function (k) {
      if (isObj(base[k]) && isObj(obj[k])) merge(base[k], obj[k]);
      else base[k] = obj[k];
    });
    return base;
  }
  function num(v, def, lo, hi) { v = +v; if (!isFinite(v)) return def; return Math.max(lo, Math.min(hi, v)); }
  /* Dışarıdan gelen (yedek, bulut, başka sekme) kaydı güvenli biçime getirir */
  function sanitize(raw) {
    var s = merge(defaultState(), isObj(raw) ? raw : {});
    var dr = defaultRoutine();
    if (!isObj(s.topics)) s.topics = {};
    keysOf(s.topics).forEach(function (k) {
      var t = s.topics[k];
      if (!isObj(t)) { delete s.topics[k]; return; }
      if (t.quiz != null && !isObj(t.quiz)) delete t.quiz;
      if (t.rev != null && !isObj(t.rev)) delete t.rev;
      if (t.notes != null && typeof t.notes !== "string") t.notes = String(t.notes);
      if (t.part != null) { t.part = num(t.part, 0, 0, 600); if (!t.part) delete t.part; }
    });
    if (!isObj(s.plans)) s.plans = {};
    keysOf(s.plans).forEach(function (d) {
      var p = s.plans[d];
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || !isObj(p) || !Array.isArray(p.tasks)) { delete s.plans[d]; return; }
      p.tasks = p.tasks.filter(function (t) { return isObj(t) && typeof t.type === "string"; });
      p.tasks.forEach(function (t) { t.minutes = num(t.minutes, 0, 0, 720); if (typeof t.id !== "string") t.id = String(t.id); });
    });
    ["history", "extra"].forEach(function (k) { if (!isObj(s[k])) s[k] = {}; });
    keysOf(s.extra).forEach(function (d) { s.extra[d] = num(s.extra[d], 0, 0, 1440); });
    var r = s.routine;
    if (!isObj(r)) r = s.routine = dr;
    r.days = Array.isArray(r.days) && r.days.length === 7 ? r.days.map(Boolean) : dr.days;
    r.minutes = Array.isArray(r.minutes) && r.minutes.length === 7 ? r.minutes.map(function (m) { return Math.round(num(m, 0, 0, 720)); }) : dr.minutes;
    r.mockDay = Math.round(num(r.mockDay, dr.mockDay, -1, 6));
    r.paragraph = Math.round(num(r.paragraph, dr.paragraph, 0, 40));
    r.problems = Math.round(num(r.problems, dr.problems, 0, 30));
    r.breakMin = Math.round(num(r.breakMin, dr.breakMin, 0, 60));
    if (typeof r.start !== "string" || !/^\d{1,2}:\d{2}$/.test(r.start)) r.start = dr.start;
    if (typeof r.examDate !== "string" || (r.examDate && !/^\d{4}-\d{2}-\d{2}$/.test(r.examDate))) r.examDate = "";
    if (!isObj(r.prio)) r.prio = {};
    keysOf(r.prio).forEach(function (k) { r.prio[k] = Math.round(num(r.prio[k], 2, 0, 3)); });
    r.configured = !!r.configured;
    if (!isObj(s.settings)) s.settings = defaultState().settings;
    s.settings.rate = num(s.settings.rate, 1, 0.5, 2);
    if (typeof s.name !== "string") s.name = "";
    s.name = s.name.slice(0, 60);
    if (s.last != null && typeof s.last !== "string") s.last = null;
    s.updated = num(s.updated, 0, 0, 9e15);
    return s;
  }

  /* ---------- Üç yönlü birleştirme ----------
     base: iki kopyanın son ortak sürümü (bilinmiyorsa NOBASE).
     Bir alan yalnızca bir tarafta değiştiyse o değişiklik alınır; iki tarafta da farklı
     değiştiyse tercih edilen taraf kazanır. Planlarda aynı plan (aynı 'at') görev görev birleştirilir. */
  function doneCount(p) { return (p && Array.isArray(p.tasks) ? p.tasks : []).filter(function (t) { return t && t.done; }).length; }
  function mergePlan(base, a, b, preferA) {
    var nb = base === NOBASE;
    if (a.at === b.at && Array.isArray(a.tasks) && Array.isArray(b.tasks)) {
      var byB = {}, byBase = {};
      b.tasks.forEach(function (t) { if (t && t.id) byB[t.id] = t; });
      if (!nb && isObj(base) && Array.isArray(base.tasks)) base.tasks.forEach(function (t) { if (t && t.id) byBase[t.id] = t; });
      return {
        at: a.at,
        tasks: a.tasks.map(function (t) {
          if (!t || !byB[t.id]) return clone(t);
          return merge3(nb ? NOBASE : byBase[t.id], t, byB[t.id], preferA, "task");
        })
      };
    }
    var da = doneCount(a), db = doneCount(b);
    if (da !== db) return clone(da > db ? a : b);
    return clone(preferA ? a : b);
  }
  function merge3(base, a, b, preferA, path) {
    var nb = base === NOBASE;
    if (same(a, b)) return clone(a);
    if (!nb && same(a, base)) return clone(b);
    if (!nb && same(b, base)) return clone(a);
    if (nb && a === undefined) return clone(b);
    if (nb && b === undefined) return clone(a);
    if (path === "updated") return Math.max(+a || 0, +b || 0);
    if (/^plans\.[^.]+$/.test(path) && isObj(a) && isObj(b)) return mergePlan(base, a, b, preferA);
    if (isObj(a) && isObj(b)) {
      var out = {}, keys = {};
      keysOf(a).forEach(function (k) { keys[k] = 1; });
      keysOf(b).forEach(function (k) { keys[k] = 1; });
      Object.keys(keys).forEach(function (k) {
        var v = merge3(nb ? NOBASE : (isObj(base) ? base[k] : undefined), a[k], b[k], preferA, path ? path + "." + k : k);
        if (v !== undefined) out[k] = v;
      });
      return out;
    }
    return clone(preferA ? a : b);
  }

  /* ---------- Profiller ---------- */
  function readProfiles() {
    var p = null;
    try { p = JSON.parse(lsGet(PROFILES_KEY) || "null"); } catch (e) {}
    if (!p || !Array.isArray(p.list) || !p.list.length) p = { list: [{ id: "p1", name: "" }], current: "p1" };
    p.list = p.list.filter(function (x) { return isObj(x) && typeof x.id === "string" && /^[a-z0-9]{1,24}$/.test(x.id); });
    if (!p.list.length) p.list = [{ id: "p1", name: "" }];
    if (!p.list.some(function (x) { return x.id === p.current; })) p.current = p.list[0].id;
    return p;
  }
  var profiles = readProfiles();

  var lastLocal = null;   // bu sekmenin localStorage'a en son yazdığı / okuduğu metin
  function loadProfile(id) {
    var raw = lsGet(KEY_PREFIX + id);
    lastLocal = raw;
    if (!raw) return defaultState();
    try { return sanitize(JSON.parse(raw)); } catch (e) { return defaultState(); }
  }

  var state = loadProfile(profiles.current);
  var saveTimer = null, cloudTimer = null;
  var cloud = { coll: null, ref: null, status: "local", busy: false, again: false, onFirst: null };   // status: local | syncing | synced | error

  function notify() { listeners.forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); }
  function notifyExternal() { externals.forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); }

  function compact() {
    // 45 günden eski planları özet geçmişe çevir (kayıt küçük kalsın)
    var cutoff = new Date(); cutoff.setDate(cutoff.getDate() - 45);
    var c = window.Dates ? window.Dates.iso(cutoff) : null;
    if (!c) return;
    Object.keys(state.plans).forEach(function (d) {
      if (d < c) {
        var tasks = state.plans[d].tasks || [];
        var done = tasks.filter(function (t) { return t.done; });
        state.history[d] = { m: done.reduce(function (a, t) { return a + (t.minutes || 0); }, 0), d: done.length, t: tasks.length };
        delete state.plans[d];
      }
    });
  }

  /* localStorage'a yaz. Bu arada başka bir sekme yazdıysa önce onunla birleştir. */
  function writeLocal() {
    clearTimeout(saveTimer); saveTimer = null;
    var key = KEY_PREFIX + profiles.current;
    var stored = lsGet(key);
    var mergedOther = false;
    if (stored && stored !== lastLocal) {
      try {
        var before = JSON.stringify(state);
        var base = lastLocal ? JSON.parse(lastLocal) : NOBASE;
        state = sanitize(merge3(base, state, sanitize(JSON.parse(stored)), true, ""));
        mergedOther = JSON.stringify(state) !== before;
      } catch (e) {}
    }
    compact();
    var out = JSON.stringify(state);
    if (lsSet(key, out)) lastLocal = out;
    var me = profiles.list.find(function (x) { return x.id === profiles.current; });
    if (me && me.name !== state.name) { me.name = state.name; lsSet(PROFILES_KEY, JSON.stringify(profiles)); }
    if (mergedOther) setTimeout(notifyExternal, 0);
  }

  function save(opts) {
    state.updated = Date.now();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(writeLocal, 250);
    if (cloud.ref) {
      clearTimeout(cloudTimer);
      cloudTimer = setTimeout(syncCloud, 1500);
    }
    if (!(opts && opts.silent)) notify();
  }
  /* Bekleyen yazmaları hemen yap (sayfa kapanırken, profil değişirken) */
  function flush() {
    if (saveTimer) writeLocal();
    if (cloud.ref && cloudTimer) { clearTimeout(cloudTimer); cloudTimer = null; syncCloud(); }
  }
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") flush(); });

  /* Başka sekmede yapılan değişiklikleri al */
  window.addEventListener("storage", function (e) {
    if (e.storageArea && e.storageArea !== window.localStorage) return;
    if (e.key === PROFILES_KEY) {
      var cur = profiles.current;
      profiles = readProfiles();
      if (profiles.list.some(function (x) { return x.id === cur; })) profiles.current = cur;
      else { profiles.current = profiles.list[0].id; state = loadProfile(profiles.current); attachCloud(); }
      notifyExternal();
      return;
    }
    if (e.key !== KEY_PREFIX + profiles.current || !e.newValue || e.newValue === lastLocal) return;
    try {
      var incoming = sanitize(JSON.parse(e.newValue));
      var base = lastLocal ? JSON.parse(lastLocal) : NOBASE;
      var before = JSON.stringify(state);
      state = sanitize(merge3(base, state, incoming, true, ""));
      lastLocal = e.newValue;
      if (JSON.stringify(state) !== before) notifyExternal();
    } catch (err) {}
  });

  /* ---------- claude.ai bulut kaydı ---------- */
  function docName(pid) { return pid === "p1" ? "state" : "state-" + pid; }
  function syncCloud(first) {
    cloudTimer = null;
    if (!cloud.ref) return;
    if (cloud.busy) { cloud.again = true; return; }
    cloud.busy = true;
    cloud.status = "syncing";
    var ref = cloud.ref, pid = profiles.current, bkey = KEY_PREFIX + pid + BASE_SUFFIX;
    var changedLocal = false;
    ref.get().then(function (snap) {
      if (ref !== cloud.ref || pid !== profiles.current) return;   // bu arada profil değişti
      var data = snap && snap.exists ? snap.data() : null;
      var remote = null;
      if (data && typeof data.json === "string") { try { remote = sanitize(JSON.parse(data.json)); } catch (e) {} }
      var before = JSON.stringify(state);
      var merged = state;
      if (remote) {
        var base = NOBASE;
        try { var rb = lsGet(bkey); if (rb) base = JSON.parse(rb); } catch (e) {}
        var preferLocal = true;
        if (base === NOBASE) {
          // Bu cihaz bulutla ilk kez buluşuyor
          if (!state.routine.configured && remote.routine.configured) {
            preferLocal = false;
            // varsayılan rutinle kendiliğinden oluşmuş, dokunulmamış planları bırak
            Object.keys(state.plans).forEach(function (d) { if (!doneCount(state.plans[d])) delete state.plans[d]; });
          } else preferLocal = (state.updated || 0) >= (remote.updated || 0);
        }
        merged = sanitize(merge3(base, state, remote, preferLocal, ""));
      }
      var out = JSON.stringify(merged);
      changedLocal = out !== before;
      if (changedLocal) { state = merged; writeLocal(); out = JSON.stringify(state); }
      var write = !data || data.json !== out;
      return (write ? ref.set({ json: out, updated: state.updated || Date.now() }) : Promise.resolve()).then(function () {
        lsSet(bkey, out);
        cloud.status = "synced";
      });
    }).catch(function (e) {
      cloud.status = "error";
      console.warn("Bulut kaydı başarısız", e && e.code);
    }).then(function () {
      cloud.busy = false;
      if (changedLocal) {
        notifyExternal();
        if (first && cloud.onFirst) { try { cloud.onFirst(); } catch (e) {} }
      }
      if (cloud.again) { cloud.again = false; syncCloud(); }
    });
  }
  function attachCloud() {
    if (!cloud.coll) return;
    cloud.ref = cloud.coll.doc(docName(profiles.current));
    syncCloud(true);
  }
  /* claude.ai Artifact görünümünde kişisel bulut kaydı (varsa) */
  function connectCloud(onFirst) {
    if (!window.claude || typeof window.claude.use !== "function") return;
    cloud.onFirst = onFirst || null;
    Promise.all([window.claude.use("db"), window.claude.use("user")]).then(function (caps) {
      var db = caps[0], user = caps[1];
      if (!db || !user) return null;
      return user.id().then(function (uid) {
        if (!uid) return;
        cloud.coll = db.collection("data/users/" + uid);
        attachCloud();
        notifyExternal();
      });
    }).catch(function (e) { cloud.status = "error"; console.warn("Bulut bağlantısı yok", e && e.code); });
  }

  function switchTo(id) {
    profiles.current = id;
    lsSet(PROFILES_KEY, JSON.stringify(profiles));
    state = loadProfile(id);
    attachCloud();
  }

  window.Store = {
    get state() { return state; },
    save: save,
    flush: flush,
    onChange: function (f) { listeners.push(f); },
    /* başka sekmeden ya da buluttan gelen değişiklikler */
    onExternal: function (f) { externals.push(f); },
    defaultRoutine: defaultRoutine,
    connectCloud: connectCloud,
    get cloud() { return cloud; },
    topic: function (id) {
      if (!state.topics[id]) state.topics[id] = {};
      return state.topics[id];
    },
    peekTopic: function (id) { return state.topics[id] || {}; },
    profiles: function () { return profiles; },
    switchProfile: function (id) {
      if (!profiles.list.some(function (x) { return x.id === id; }) || id === profiles.current) return;
      flush();
      switchTo(id);
      notify();
    },
    addProfile: function (name) {
      flush();
      var id = "p" + Date.now().toString(36);
      profiles.list.push({ id: id, name: name || "" });
      switchTo(id);
      state.name = name || "";
      save();
    },
    removeProfile: function (id) {
      if (profiles.list.length < 2) return false;
      flush();
      profiles.list = profiles.list.filter(function (x) { return x.id !== id; });
      lsDel(KEY_PREFIX + id);
      lsDel(KEY_PREFIX + id + BASE_SUFFIX);
      if (profiles.current === id) switchTo(profiles.list[0].id);
      else lsSet(PROFILES_KEY, JSON.stringify(profiles));
      notify();
      return true;
    },
    exportJSON: function () { return JSON.stringify({ app: "tyt-maarif", v: 1, exported: new Date().toISOString(), state: state }); },
    importJSON: function (text) {
      var obj;
      try { obj = JSON.parse(text); } catch (e) { throw new Error("Bu metin geçerli bir TYT Maarif yedeği değil."); }
      var incoming = isObj(obj) && isObj(obj.state) ? obj.state : obj;
      var ok = isObj(incoming) && isObj(incoming.routine) && Array.isArray(incoming.routine.days) &&
        (incoming.topics == null || isObj(incoming.topics)) && (incoming.plans == null || isObj(incoming.plans));
      if (!ok) throw new Error("Bu dosya bir TYT Maarif yedeği değil.");
      state = sanitize(incoming);
      save();
    },
    reset: function () {
      var keepName = state.name, keepRoutine = state.routine, keepSettings = state.settings;
      state = defaultState();
      state.name = keepName; state.routine = keepRoutine; state.settings = keepSettings;
      save();
    },
    _merge3: merge3, _sanitize: sanitize, _NOBASE: NOBASE
  };
})();
