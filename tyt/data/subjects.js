/*
 * Dersler. TYT soru dağılımı (120 soru, 165 dk):
 * Türkçe 40 · Sosyal Bilimler 20 (Tarih 5, Coğrafya 5, Felsefe 5, Din Kültürü 5)
 * Temel Matematik 40 (yaklaşık 30 matematik + 10 geometri) · Fen Bilimleri 20 (Fizik 7, Kimya 7, Biyoloji 6)
 * hue: ders renginin tonu (oklch), prefix: konu kimliklerinin ön eki.
 */
TYT.subject({ id: "turkce",    name: "Türkçe",          short: "TÜR", prefix: "tr",  area: "Türkçe",          questions: 40, hue: 25,  weight: 3 });
TYT.subject({ id: "matematik", name: "Temel Matematik", short: "MAT", prefix: "mat", area: "Temel Matematik", questions: 30, hue: 255, weight: 3 });
TYT.subject({ id: "geometri",  name: "Geometri",        short: "GEO", prefix: "geo", area: "Temel Matematik", questions: 10, hue: 285, weight: 2 });
TYT.subject({ id: "fizik",     name: "Fizik",           short: "FİZ", prefix: "fiz", area: "Fen Bilimleri",   questions: 7,  hue: 200, weight: 2 });
TYT.subject({ id: "kimya",     name: "Kimya",           short: "KİM", prefix: "kim", area: "Fen Bilimleri",   questions: 7,  hue: 160, weight: 2 });
TYT.subject({ id: "biyoloji",  name: "Biyoloji",        short: "BİY", prefix: "bio", area: "Fen Bilimleri",   questions: 6,  hue: 130, weight: 2 });
TYT.subject({ id: "tarih",     name: "Tarih",           short: "TAR", prefix: "tar", area: "Sosyal Bilimler", questions: 5,  hue: 50,  weight: 1 });
TYT.subject({ id: "cografya",  name: "Coğrafya",        short: "COĞ", prefix: "cog", area: "Sosyal Bilimler", questions: 5,  hue: 95,  weight: 1 });
TYT.subject({ id: "felsefe",   name: "Felsefe",         short: "FEL", prefix: "fel", area: "Sosyal Bilimler", questions: 5,  hue: 320, weight: 1 });
TYT.subject({ id: "din",       name: "Din Kültürü",     short: "DİN", prefix: "din", area: "Sosyal Bilimler", questions: 5,  hue: 70,  weight: 1 });
