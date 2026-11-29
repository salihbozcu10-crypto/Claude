/* İçerik kaydı: data/*.js dosyaları TYT.subject / TYT.unit / TYT.topic çağırır. */
(function () {
  var R = { subjects: [], units: [], topics: [] };
  R.subject = function (s) { R.subjects.push(s); };
  R.unit = function (u) { R.units.push(u); };
  R.topic = function (t) { R.topics.push(t); };
  window.TYT = R;
})();
