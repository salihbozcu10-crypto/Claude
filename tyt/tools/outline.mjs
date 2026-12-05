// İçerik dosyasının özetini yazdırır: üniteler, konular, bölüm başlıkları, kelime/soru sayıları.
// Kullanım (tyt/ içinde): node tools/outline.mjs data/fizik.js [--full id]
import { readFileSync } from "node:fs";
import vm from "node:vm";
const [file, flag, fullId] = process.argv.slice(2);
const R = { units: [], topics: [] };
const ctx = { TYT: { subject() {}, unit: (u) => R.units.push(u), topic: (t) => R.topics.push(t) } };
vm.runInNewContext(readFileSync(file, "utf8"), ctx, { filename: file });
const words = (s) => (String(s).match(/[\p{L}\p{N}]+/gu) || []).length;
if (flag === "--full") { console.log(JSON.stringify(R.topics.find((t) => t.id === fullId), null, 2)); process.exit(0); }
for (const u of R.units) {
  console.log(`\n# ÜNİTE ${u.id} | ${u.title} | grade ${u.grade ?? "-"} | order ${u.order} | maarif: ${u.maarif ?? "-"}`);
  for (const t of R.topics.filter((t) => t.unit === u.id)) {
    const w = t.sections.reduce((a, s) => a + words(s.body), 0);
    console.log(`- ${t.id} | ${t.title} | ${t.minutes} dk, seviye ${t.level}, sıklık ${t.freq}, ${w} kelime, ${t.quiz.length} soru, ${t.video.length} sahne`);
    console.log(`  özet: ${t.summary}`);
    console.log(`  bölümler: ${t.sections.map((s) => s.h).join(" / ")}`);
    if (t.outcomes) console.log(`  outcomes: ${t.outcomes.map((o) => o.code).join(", ")}`);
  }
}
