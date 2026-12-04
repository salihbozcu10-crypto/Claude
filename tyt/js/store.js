/* İlerleme kaydı.
   - Tarayıcıda: localStorage (profil başına ayrı anahtar).
   - claude.ai Artifact olarak açıldığında: 'db' yeteneği varsa her kullanıcının kendi özel belgesine de yazılır,
     böylece ilerleme cihazlar arasında taşınır. Yoksa yalnızca tarayıcıda kalır. */
(function () {
  var PROFILES_KEY = "tyt-maarif:profiles";
  var KEY_PREFIX = "tyt-maarif:state:";
  var listeners = [];

  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function lsDel(k) { try { window.localStorage.removeItem(k); } catch (e) {} }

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
      topics: {},     // id -> { video, read, quiz:{best,last,n,at}, done, rev:{stage,due}, notes, seen }
      plans: {},      // YYYY-MM-DD -> { tasks:[…], at }
      history: {},    // eski günlerin özeti: YYYY-MM-DD -> { m, d, t }
      extra: {},      // YYYY-MM-DD -> serbest çalışma dakikası (odak sayacı)
      last: null,     // en son açılan konu id
      settings: { voice: "auto", rate: 1, theme: "system", captions: true }
    };
  }
  function merge(base, obj) {
    if (!obj || typeof obj !== "object") return base;
    Object.keys(obj).forEach(function (k) {
      if (base[k] && typeof base[k] === "object" && !Array.isArray(base[k]) && obj[k] && typeof obj[k] === "object" && !Array.isArray(obj[k])) merge(base[k], obj[k]);
      else base[k] = obj[k];
    });
    return base;
  }

  var profiles = (function () {
    var p = null;
    try { p = JSON.parse(lsGet(PROFILES_KEY) || "null"); } catch (e) {}
    if (!p || !Array.isArray(p.list) || !p.list.length) p = { list: [{ id: "p1", name: "" }], current: "p1" };
    if (!p.list.some(function (x) { return x.id === p.current; })) p.current = p.list[0].id;
    return p;
  })();

  function loadProfile(id) {
    var raw = lsGet(KEY_PREFIX + id);
    var s = defaultState();
    if (raw) { try { merge(s, JSON.parse(raw)); } catch (e) {} }
    return s;
  }

  var state = loadProfile(profiles.current);
  var saveTimer = null, cloudTimer = null;
  var cloud = { ref: null, status: "local" };   // local | syncing | synced | error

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

  function save(opts) {
    state.updated = Date.now();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      compact();
      lsSet(KEY_PREFIX + profiles.current, JSON.stringify(state));
      var me = profiles.list.find(function (x) { return x.id === profiles.current; });
      if (me && me.name !== state.name) { me.name = state.name; lsSet(PROFILES_KEY, JSON.stringify(profiles)); }
    }, 250);
    if (cloud.ref) {
      clearTimeout(cloudTimer);
      cloudTimer = setTimeout(pushCloud, 1500);
    }
    if (!(opts && opts.silent)) listeners.forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  }
  function flush() {
    clearTimeout(saveTimer);
    lsSet(KEY_PREFIX + profiles.current, JSON.stringify(state));
    if (cloud.ref) { clearTimeout(cloudTimer); pushCloud(); }
  }
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") flush(); });

  function pushCloud() {
    if (!cloud.ref) return;
    cloud.status = "syncing";
    cloud.ref.set({ json: JSON.stringify(state), updated: state.updated }).then(function () {
      cloud.status = "synced";
    }).catch(function (e) {
      cloud.status = "error";
      console.warn("Bulut kaydı başarısız", e && e.code);
    });
  }

  /* claude.ai Artifact görünümünde kişisel bulut kaydı (varsa) */
  function connectCloud(onRemote) {
    if (!window.claude || typeof window.claude.use !== "function") return;
    Promise.all([window.claude.use("db"), window.claude.use("user")]).then(function (caps) {
      var db = caps[0], user = caps[1];
      if (!db || !user) return null;
      return user.id().then(function (uid) {
        if (!uid) return null;
        cloud.ref = db.collection("data/users/" + uid).doc("state");
        return cloud.ref.get();
      });
    }).then(function (snap) {
      if (!snap) return;
      var data = snap.exists ? snap.data() : null;
      if (data && typeof data.json === "string" && (data.updated || 0) > (state.updated || 0)) {
        var s = defaultState();
        try { merge(s, JSON.parse(data.json)); } catch (e) { return; }
        state = s;
        lsSet(KEY_PREFIX + profiles.current, JSON.stringify(state));
        cloud.status = "synced";
        if (onRemote) onRemote();
      } else if (state.updated) {
        pushCloud();
      } else {
        cloud.status = "synced";
      }
    }).catch(function (e) { cloud.status = "error"; console.warn("Bulut bağlantısı yok", e && e.code); });
  }

  window.Store = {
    get state() { return state; },
    save: save,
    flush: flush,
    onChange: function (f) { listeners.push(f); },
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
      flush();
      profiles.current = id;
      lsSet(PROFILES_KEY, JSON.stringify(profiles));
      state = loadProfile(id);
      listeners.forEach(function (f) { f(); });
    },
    addProfile: function (name) {
      flush();
      var id = "p" + Date.now().toString(36);
      profiles.list.push({ id: id, name: name || "" });
      profiles.current = id;
      lsSet(PROFILES_KEY, JSON.stringify(profiles));
      state = defaultState();
      state.name = name || "";
      save();
    },
    removeProfile: function (id) {
      if (profiles.list.length < 2) return false;
      profiles.list = profiles.list.filter(function (x) { return x.id !== id; });
      lsDel(KEY_PREFIX + id);
      if (profiles.current === id) { profiles.current = profiles.list[0].id; state = loadProfile(profiles.current); }
      lsSet(PROFILES_KEY, JSON.stringify(profiles));
      listeners.forEach(function (f) { f(); });
      return true;
    },
    exportJSON: function () { return JSON.stringify({ app: "tyt-maarif", v: 1, exported: new Date().toISOString(), state: state }); },
    importJSON: function (text) {
      var obj = JSON.parse(text);
      var incoming = obj && obj.state ? obj.state : obj;
      if (!incoming || typeof incoming !== "object" || !incoming.routine) throw new Error("Bu dosya bir TYT Maarif yedeği değil.");
      var s = defaultState();
      merge(s, incoming);
      state = s;
      save();
    },
    reset: function () {
      var keepName = state.name, keepRoutine = state.routine, keepSettings = state.settings;
      state = defaultState();
      state.name = keepName; state.routine = keepRoutine; state.settings = keepSettings;
      save();
    }
  };
})();
