/* AI Video Ders oynatıcısı: içerikteki sahneleri 16:9 bir ekranda canlandırır ve anlatımı seslendirir.
   Ses kaynağı sırasıyla: claude.ai'de Claude sesi ('tts' yeteneği) → tarayıcının Türkçe sesi → sessiz (alt yazı). */
(function () {
  var I = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 6h2v12H7zM20 6.8v10.4a.8.8 0 0 1-1.2.7L11 12.7a.8.8 0 0 1 0-1.4l7.8-5.2a.8.8 0 0 1 1.2.7z"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 6h2v12h-2zM4 6.8v10.4a.8.8 0 0 0 1.2.7L13 12.7a.8.8 0 0 0 0-1.4L5.2 6.1A.8.8 0 0 0 4 6.8z"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    cc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 10.5a2 2 0 1 0 0 3M17 10.5a2 2 0 1 0 0 3" stroke-linecap="round"/></svg>',
    replay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>'
  };
  var esc = function (s) { return window.MD.inline(s); };
  function words(s) { return (String(s).match(/[\p{L}\p{N}]+/gu) || []).length; }
  function estMs(text, rate) { return Math.max(3500, words(text) / 2.5 * 1000 / (rate || 1)); }

  /* ---------- Ses motorları ---------- */
  var Voice = {
    claude: null,
    claudeTried: false,
    trVoice: null,
    ready: null,
    init: function () {
      if (Voice.ready) return Voice.ready;
      var pClaude = (window.claude && typeof window.claude.use === "function")
        ? window.claude.use("tts").then(function (t) { Voice.claude = t; }).catch(function () {})
        : Promise.resolve();
      var pBrowser = new Promise(function (res) {
        if (!("speechSynthesis" in window)) return res();
        function pick() {
          var vs = window.speechSynthesis.getVoices() || [];
          Voice.trVoice = vs.find(function (v) { return /^tr(-|_|$)/i.test(v.lang); }) || null;
        }
        pick();
        if (Voice.trVoice) return res();
        var done = false;
        try { window.speechSynthesis.addEventListener("voiceschanged", function () { pick(); if (!done) { done = true; res(); } }); } catch (e) {}
        setTimeout(function () { pick(); if (!done) { done = true; res(); } }, 1200);
      });
      Voice.ready = Promise.all([pClaude, pBrowser]);
      return Voice.ready;
    },
    engine: function (pref) {
      if (pref === "silent") return "silent";
      if (pref === "claude") return Voice.claude ? "claude" : (Voice.trVoice ? "browser" : "silent");
      if (pref === "browser") return Voice.trVoice ? "browser" : (Voice.claude ? "claude" : "silent");
      return Voice.claude ? "claude" : (Voice.trVoice ? "browser" : "silent");
    },
    label: function (engine) {
      return { claude: "Claude sesi", browser: "Tarayıcı sesi", silent: "Sessiz · alt yazı" }[engine];
    },
    /* Metni okur; bitince resolve. cancel() ile kesilir (sonra resolve edilmez). */
    speak: function (engine, text, rate) {
      var cancelled = false, timer = null;
      var p = new Promise(function (resolve) {
        function fin() { if (!cancelled) resolve(); }
        if (engine === "claude" && Voice.claude) {
          Voice.claude.speak(text, { language: "tr", rate: Math.max(0.7, Math.min(1.5, rate)) }).then(fin, function () {
            if (!cancelled) timer = setTimeout(fin, 300);
          });
        } else if (engine === "browser" && Voice.trVoice) {
          var parts = String(text).match(/[^.!?…]+[.!?…]*["')]*\s*/g) || [text];
          var synth = window.speechSynthesis;
          synth.cancel();
          var idx = 0;
          var next = function () {
            if (cancelled) return;
            if (idx >= parts.length) return fin();
            var u = new SpeechSynthesisUtterance(parts[idx++].trim());
            u.lang = Voice.trVoice.lang; u.voice = Voice.trVoice; u.rate = rate;
            u.onend = next;
            u.onerror = function () { if (!cancelled) next(); };
            synth.speak(u);
          };
          next();
          // Güvenlik: tarayıcı sesi takılırsa tahmini süre sonunda ilerle
          timer = setTimeout(fin, estMs(text, rate) * 2.2 + 4000);
        } else {
          timer = setTimeout(fin, estMs(text, rate));
        }
      });
      return {
        promise: p,
        cancel: function () {
          cancelled = true;
          clearTimeout(timer);
          if (engine === "claude" && Voice.claude) { try { Voice.claude.stop(); } catch (e) {} }
          if (engine === "browser" && "speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
        }
      };
    }
  };
  window.Voice = Voice;

  /* ---------- Sahne çizimi ---------- */
  function list(items, numbered) {
    return "<ul>" + items.map(function (x, i) {
      return '<li data-r="' + i + '">' + (numbered ? '<span class="n">' + (i + 1) + "</span>" : '<span class="b"></span>') + "<span>" + esc(x) + "</span></li>";
    }).join("") + "</ul>";
  }
  function sceneHTML(s) {
    switch (s.type) {
      case "intro":
        return '<div class="enter"><div class="subt">' + esc(s.subtitle || "") + '</div><div class="big">' + esc(s.title) + "</div></div>";
      case "bullets":
        return '<h4 class="enter">' + esc(s.title) + "</h4>" + list(s.items, false);
      case "steps":
        return '<h4 class="enter">' + esc(s.title) + "</h4>" + list(s.items, true);
      case "summary":
        return '<h4 class="enter">' + esc(s.title) + "</h4>" + list(s.items, true);
      case "formula":
        return '<h4 class="enter">' + esc(s.title) + '</h4><div class="fbox enter">' + window.MD.esc(s.formula) + "</div>" + (s.note ? '<div class="subt enter">' + esc(s.note) + "</div>" : "");
      case "compare":
        var col = function (c) { return '<div class="col"><b>' + esc(c.label) + "</b>" + list(c.items, false) + "</div>"; };
        return '<h4 class="enter">' + esc(s.title) + '</h4><div class="cols enter">' + col(s.left) + col(s.right) + "</div>";
      case "timeline":
        return '<h4 class="enter">' + esc(s.title) + '</h4><ul class="tl">' + s.items.map(function (x, i) {
          return '<li data-r="' + i + '"><span class="t">' + esc(x.t) + "</span><span>" + esc(x.d) + "</span></li>";
        }).join("") + "</ul>";
      case "example":
        return '<h4 class="enter">' + esc(s.title) + '</h4><div class="exq enter">' + esc(s.q) + '</div><div class="exa">' + esc(s.a) + "</div>";
      default:
        return '<h4 class="enter">' + esc(s.title || "") + "</h4>";
    }
  }

  function VideoPlayer(host, opts) {
    var topic = opts.topic, scenes = topic.video || [];
    var settings = opts.settings || {};
    var rate = settings.rate || 1;
    var captions = settings.captions !== false;
    var idx = 0, playing = false, started = false, finished = false;
    var speech = null, timers = [];
    var engine = "silent";

    var totalWords = scenes.reduce(function (a, s) { return a + words(s.say); }, 0);
    var mins = Math.max(1, Math.round(totalWords / 2.5 / 60));

    host.innerHTML =
      '<div class="player subj" style="--h:' + opts.hue + '">' +
        '<div class="stage" tabindex="-1">' +
          '<div class="top"><span>AI Video Ders · ' + window.MD.esc(opts.subjectName) + '</span><span class="cnt tnum"></span></div>' +
          '<div class="scene"></div>' +
          '<div class="badge">Yapay zekâ anlatımı</div>' +
          '<div class="tutor" aria-hidden="true"><i></i></div>' +
          '<div class="caption" aria-live="polite"></div>' +
          '<button class="cover" type="button"><span>' + I.play + "Videoyu başlat · ~" + mins + " dk</span></button>" +
        "</div>" +
        '<div class="pctl">' +
          '<button type="button" data-a="toggle" aria-label="Oynat">' + I.play + "</button>" +
          '<button type="button" data-a="prev" aria-label="Önceki sahne">' + I.prev + "</button>" +
          '<button type="button" data-a="next" aria-label="Sonraki sahne">' + I.next + "</button>" +
          '<div class="segs">' + scenes.map(function (s, i) { return '<button type="button" data-seg="' + i + '" aria-label="' + (i + 1) + '. sahne"><i></i></button>'; }).join("") + "</div>" +
          '<select data-a="rate" aria-label="Hız">' + [0.8, 1, 1.15, 1.3, 1.5].map(function (r) { return '<option value="' + r + '"' + (r === rate ? " selected" : "") + ">" + String(r).replace(".", ",") + "×</option>"; }).join("") + "</select>" +
          '<button type="button" data-a="cc" aria-pressed="' + captions + '" aria-label="Alt yazı">' + I.cc + "</button>" +
          '<button type="button" data-a="full" aria-label="Tam ekran">' + I.full + "</button>" +
          '<span class="small eng" style="opacity:.7;margin-left:auto"></span>' +
        "</div>" +
      "</div>";

    var root = host.firstChild;
    var stage = root.querySelector(".stage");
    var sceneEl = root.querySelector(".scene");
    var cap = root.querySelector(".caption");
    var cnt = root.querySelector(".cnt");
    var cover = root.querySelector(".cover");
    var toggleBtn = root.querySelector('[data-a="toggle"]');
    var engEl = root.querySelector(".eng");
    var segs = Array.prototype.slice.call(root.querySelectorAll("[data-seg]"));

    Voice.init().then(function () { engine = Voice.engine(settings.voice); engEl.textContent = Voice.label(engine); });

    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function stopSpeech() { if (speech) { speech.cancel(); speech = null; } stage.classList.remove("speaking"); }
    function setSeg(i, ms) {
      segs.forEach(function (b, j) {
        var fill = b.firstChild;
        b.classList.toggle("done", j < i);
        fill.style.transition = "none";
        fill.style.width = j < i ? "100%" : "0";
      });
      if (ms != null && segs[i]) {
        var f = segs[i].firstChild;
        void f.offsetWidth;
        f.style.transition = "width " + ms + "ms linear";
        f.style.width = "100%";
      }
    }
    function render(i, animate) {
      var s = scenes[i];
      sceneEl.innerHTML = sceneHTML(s);
      cnt.textContent = (i + 1) + " / " + scenes.length;
      cap.textContent = captions ? window.MD.plain(s.say) : "";
      if (!animate) {
        sceneEl.querySelectorAll("[data-r], .exa").forEach(function (el) { el.classList.add("in"); });
      }
    }
    function reveal(i, ms) {
      var items = sceneEl.querySelectorAll("[data-r]");
      var n = items.length;
      items.forEach(function (el, k) {
        timers.push(setTimeout(function () { el.classList.add("in"); }, Math.min(ms * 0.8, 500 + (k / Math.max(1, n)) * ms * 0.75)));
      });
      var exa = sceneEl.querySelector(".exa");
      if (exa) timers.push(setTimeout(function () { exa.classList.add("in"); }, ms * 0.5));
    }
    function playScene(i) {
      clearTimers(); stopSpeech();
      idx = i;
      var s = scenes[i];
      render(i, true);
      var ms = estMs(s.say, rate);
      reveal(i, ms);
      setSeg(i, ms);
      stage.classList.add("speaking");
      speech = Voice.speak(engine, window.MD.plain(s.say), rate);
      var my = speech;
      speech.promise.then(function () {
        if (speech !== my) return;
        speech = null;
        stage.classList.remove("speaking");
        sceneEl.querySelectorAll("[data-r], .exa").forEach(function (el) { el.classList.add("in"); });
        timers.push(setTimeout(function () {
          if (!playing) return;
          if (idx < scenes.length - 1) playScene(idx + 1);
          else end();
        }, 650));
      });
    }
    function end() {
      playing = false; finished = true;
      setSeg(scenes.length);
      toggleBtn.innerHTML = I.play; toggleBtn.setAttribute("aria-label", "Oynat");
      cover.hidden = false;
      cover.innerHTML = "<span>" + I.replay + "Yeniden izle</span>";
      if (opts.onComplete) opts.onComplete();
    }
    function play() {
      Voice.init().then(function () {
        engine = Voice.engine(settings.voice);
        engEl.textContent = Voice.label(engine);
        playing = true; started = true;
        cover.hidden = true;
        toggleBtn.innerHTML = I.pause; toggleBtn.setAttribute("aria-label", "Duraklat");
        if (finished) { finished = false; idx = 0; }
        playScene(idx);
      });
    }
    function pause() {
      playing = false;
      clearTimers(); stopSpeech();
      sceneEl.querySelectorAll("[data-r], .exa").forEach(function (el) { el.classList.add("in"); });
      setSeg(idx);
      toggleBtn.innerHTML = I.play; toggleBtn.setAttribute("aria-label", "Oynat");
    }
    function go(i) {
      i = Math.max(0, Math.min(scenes.length - 1, i));
      finished = false;
      if (playing) playScene(i);
      else { idx = i; clearTimers(); stopSpeech(); render(i, false); setSeg(i); cover.hidden = true; }
    }

    cover.addEventListener("click", play);
    root.querySelector(".pctl").addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var a = b.getAttribute("data-a");
      if (b.hasAttribute("data-seg")) return go(+b.getAttribute("data-seg"));
      if (a === "toggle") return playing ? pause() : play();
      if (a === "prev") return go(idx - 1);
      if (a === "next") return go(idx + 1);
      if (a === "cc") {
        captions = !captions;
        b.setAttribute("aria-pressed", captions);
        cap.textContent = captions ? window.MD.plain(scenes[idx].say) : "";
        if (opts.onSetting) opts.onSetting("captions", captions);
      }
      if (a === "full") {
        try {
          if (document.fullscreenElement) document.exitFullscreen();
          else if (root.requestFullscreen) root.requestFullscreen().catch(function () {});
        } catch (err) {}
      }
    });
    root.querySelector('[data-a="rate"]').addEventListener("change", function (e) {
      rate = parseFloat(e.target.value) || 1;
      if (opts.onSetting) opts.onSetting("rate", rate);
      if (playing) playScene(idx);
    });

    render(0, false);
    setSeg(0);

    return {
      destroy: function () { playing = false; clearTimers(); stopSpeech(); },
      get started() { return started; }
    };
  }
  window.VideoPlayer = VideoPlayer;
})();
