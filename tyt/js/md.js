/* Mini-markdown: içerik dosyalarındaki düz metni güvenli HTML'e çevirir.
   Desteklenen: paragraf, tek satır sonu, - liste, 1. liste, > not kutusu, | tablo |, `formül`, **kalın**. */
(function () {
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function inline(s) {
    var out = esc(s);
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/\*\*([^*]+?)\*\*/g, "<mark><strong>$1</strong></mark>");
    return out;
  }
  function cells(line) {
    var t = line.trim();
    if (t.charAt(0) === "|") t = t.slice(1);
    if (t.charAt(t.length - 1) === "|") t = t.slice(0, -1);
    return t.split("|").map(function (c) { return c.trim(); });
  }
  function table(lines) {
    var rows = lines.filter(function (l) { return !/^\s*\|?\s*:?-{2,}/.test(l); });
    var hasSep = rows.length !== lines.length;
    var html = '<div class="tablewrap"><table>';
    rows.forEach(function (l, i) {
      var tag = hasSep && i === 0 ? "th" : "td";
      html += "<tr>" + cells(l).map(function (c) { return "<" + tag + ">" + inline(c) + "</" + tag + ">"; }).join("") + "</tr>";
    });
    return html + "</table></div>";
  }
  function render(text) {
    if (!text) return "";
    var lines = String(text).replace(/\r/g, "").split("\n");
    var html = "", i = 0;
    function take(test) {
      var acc = [];
      while (i < lines.length && test(lines[i])) acc.push(lines[i++]);
      return acc;
    }
    var isUl = function (l) { return /^\s*[-•]\s+/.test(l); };
    var isOl = function (l) { return /^\s*\d+[.)]\s+/.test(l); };
    var isQuote = function (l) { return /^\s*>\s?/.test(l); };
    var isTable = function (l) { return /^\s*\|.*\|\s*$/.test(l); };
    var isFormula = function (l) { return /^\s*`[^`]+`\s*$/.test(l); };
    var isBlank = function (l) { return !l.trim(); };
    while (i < lines.length) {
      var l = lines[i];
      if (isBlank(l)) { i++; continue; }
      if (isTable(l)) { html += table(take(isTable)); continue; }
      if (isUl(l)) {
        html += "<ul>" + take(isUl).map(function (x) { return "<li>" + inline(x.replace(/^\s*[-•]\s+/, "")) + "</li>"; }).join("") + "</ul>";
        continue;
      }
      if (isOl(l)) {
        var items = take(isOl);
        var start = parseInt(items[0], 10) || 1;
        html += '<ol' + (start !== 1 ? ' start="' + start + '"' : "") + ">" + items.map(function (x) { return "<li>" + inline(x.replace(/^\s*\d+[.)]\s+/, "")) + "</li>"; }).join("") + "</ol>";
        continue;
      }
      if (isQuote(l)) {
        var q = take(isQuote).map(function (x) { return x.replace(/^\s*>\s?/, ""); });
        var warn = /^(dikkat|uyarı|tuzak)/i.test(q[0]);
        html += '<div class="callout' + (warn ? " warn" : "") + '">' + q.map(inline).join("<br>") + "</div>";
        continue;
      }
      if (isFormula(l)) {
        html += take(isFormula).map(function (x) { return '<div class="formula">' + esc(x.trim().slice(1, -1)) + "</div>"; }).join("");
        continue;
      }
      var para = take(function (x) { return !isBlank(x) && !isTable(x) && !isUl(x) && !isOl(x) && !isQuote(x) && !isFormula(x); });
      html += "<p>" + para.map(inline).join("<br>") + "</p>";
    }
    return html;
  }
  /* Seslendirme ve kısa alanlar için: işaretleri temizlenmiş düz metin */
  function plain(text) {
    return String(text || "").replace(/\*\*/g, "").replace(/`/g, "");
  }
  window.MD = { render: render, inline: inline, esc: esc, plain: plain };
})();
