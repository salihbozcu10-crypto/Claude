#!/usr/bin/env node
/*
 * İçerik doğrulayıcı.
 *   node tools/validate.mjs                 -> data/ altındaki tüm içerik dosyaları
 *   node tools/validate.mjs data/fizik.js   -> yalnızca verilen dosya(lar)
 * Hata varsa çıkış kodu 1 olur. Uyarılar çıkışı bozmaz.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'data');

const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
const quiet = process.argv.includes('--quiet');
let files = args.length
  ? args.map(a => path.resolve(process.cwd(), a))
  : fs.readdirSync(DATA).filter(f => f.endsWith('.js') && f !== 'subjects.js').sort().map(f => path.join(DATA, f));

const registry = { subjects: [], units: [], topics: [] };
function load(file) {
  const ctx = {
    TYT: {
      subject: s => registry.subjects.push({ ...s, __file: file }),
      unit: u => registry.units.push({ ...u, __file: file }),
      topic: t => registry.topics.push({ ...t, __file: file }),
    },
    window: {},
  };
  vm.createContext(ctx);
  const src = fs.readFileSync(file, 'utf8');
  vm.runInContext(src, ctx, { filename: file });
}

const errors = [];
const warnings = [];
const rel = f => path.relative(process.cwd(), f);
const err = (file, where, msg) => errors.push(`${rel(file)} :: ${where} :: ${msg}`);
const warn = (file, where, msg) => warnings.push(`${rel(file)} :: ${where} :: ${msg}`);

load(path.join(DATA, 'subjects.js'));
for (const f of files) {
  if (path.basename(f) === 'subjects.js') continue;
  try { load(f); } catch (e) { err(f, 'dosya', 'JavaScript olarak çalıştırılamadı: ' + e.message); }
}
// Diğer dosyalardaki ünite/kimlikler de çakışma kontrolü için yüklensin (yalnızca belirli dosyalar istendiyse)
const checkedFiles = new Set(files);
if (args.length) {
  for (const f of fs.readdirSync(DATA)) {
    const full = path.join(DATA, f);
    if (!f.endsWith('.js') || f === 'subjects.js' || checkedFiles.has(full)) continue;
    try { load(full); } catch { /* başka dosyanın hatası burada raporlanmaz */ }
  }
}

const subjects = new Map(registry.subjects.map(s => [s.id, s]));
const units = new Map();
const isStr = v => typeof v === 'string' && v.trim().length > 0;
const words = s => (s.match(/[\p{L}\p{N}]+/gu) || []).length;
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Tüm metin alanlarında yasak kalıplar
function checkText(file, where, s) {
  if (typeof s !== 'string') return;
  if (/<\/?[a-zA-Z][^>]*>/.test(s)) err(file, where, 'HTML etiketi kullanılmış (yalnızca düz metin + mini-markdown)');
  if (/\\(frac|sqrt|cdot|times|le|ge|leq|geq|neq|alpha|beta|theta|pi|Delta|text|left|right)\b/.test(s) || /\$[^$\n]+\$/.test(s))
    err(file, where, 'LaTeX kullanılmış; Unicode kullan (x², √, ≤, π, ·, ÷ …)');
  if (/lorem ipsum/i.test(s)) err(file, where, 'Yer tutucu metin');
  if (/\bTODO\b|\bTBD\b|XXX/.test(s)) err(file, where, 'Tamamlanmamış işaret (TODO/TBD/XXX)');
  const stars = (s.match(/\*\*/g) || []).length;
  if (stars % 2) warn(file, where, '** kalın işaretleri eşleşmiyor');
  if (/\bi̇/.test(s)) warn(file, where, 'Bozuk İ karakteri (i + birleşik nokta)');
}
function walkText(file, where, v) {
  if (typeof v === 'string') return checkText(file, where, v);
  if (Array.isArray(v)) return v.forEach((x, i) => walkText(file, `${where}[${i}]`, x));
  if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (k !== '__file') walkText(file, `${where}.${k}`, x);
}

for (const u of registry.units) {
  const f = u.__file, w = `unit ${u.id}`;
  if (!checkedFiles.has(f) && args.length) { units.set(u.id, u); continue; }
  if (!isStr(u.id) || !KEBAB.test(u.id)) err(f, w, 'id küçük harf-rakam-tire olmalı');
  if (units.has(u.id)) err(f, w, 'ünite id tekrar ediyor (' + rel(units.get(u.id).__file) + ')');
  units.set(u.id, u);
  if (!subjects.has(u.subject)) err(f, w, 'bilinmeyen ders: ' + u.subject);
  if (typeof u.order !== 'number') err(f, w, 'order sayı olmalı');
  if (!isStr(u.title)) err(f, w, 'title gerekli');
  if (u.grade != null && !(Number.isInteger(u.grade) && u.grade >= 5 && u.grade <= 12)) err(f, w, 'grade 5–12 arası tam sayı olmalı');
  if (u.maarif != null && typeof u.maarif !== 'string') err(f, w, 'maarif metin ya da null olmalı');
  walkText(f, w, u);
}

const SCENES = {
  intro: ['title'],
  bullets: ['title', 'items'],
  formula: ['title', 'formula'],
  compare: ['title', 'left', 'right'],
  steps: ['title', 'items'],
  timeline: ['title', 'items'],
  example: ['title', 'q', 'a'],
  summary: ['title', 'items'],
};

const topicIds = new Map();
const answerCount = {};
const stats = {};
for (const t of registry.topics) {
  const f = t.__file, w = `topic ${t.id}`;
  if (!checkedFiles.has(f) && args.length) { topicIds.set(t.id, t); continue; }
  stats[f] ??= { topics: 0, quiz: 0, words: 0, scenes: 0 };
  stats[f].topics++;
  answerCount[f] ??= [0, 0, 0, 0, 0];
  if (!isStr(t.id) || !KEBAB.test(t.id)) err(f, w, 'id küçük harf-rakam-tire olmalı');
  if (topicIds.has(t.id)) err(f, w, 'konu id tekrar ediyor (' + rel(topicIds.get(t.id).__file) + ')');
  topicIds.set(t.id, t);
  const unit = units.get(t.unit);
  if (!unit) err(f, w, 'tanımsız ünite: ' + t.unit);
  else {
    const subj = subjects.get(unit.subject);
    if (subj && !String(t.id).startsWith(subj.prefix + '-')) err(f, w, `id "${subj.prefix}-" ile başlamalı`);
  }
  if (!isStr(t.title)) err(f, w, 'title gerekli');
  if (!Number.isInteger(t.minutes) || t.minutes < 20 || t.minutes > 90) err(f, w, 'minutes 20–90 arası tam sayı olmalı');
  if (![1, 2, 3].includes(t.level)) err(f, w, 'level 1, 2 ya da 3 olmalı');
  if (![1, 2, 3].includes(t.freq)) err(f, w, 'freq 1, 2 ya da 3 olmalı');
  if (!isStr(t.summary) || t.summary.length < 40 || t.summary.length > 320) err(f, w, 'summary 40–320 karakter olmalı');
  if (!Array.isArray(t.goals) || t.goals.length < 2 || t.goals.length > 5 || !t.goals.every(isStr)) err(f, w, 'goals 2–5 metin olmalı');
  // Maarif bağlantısı: resmî öğrenme çıktıları (kod + metin) ve/veya dayanak açıklaması
  const OUT_CODE = /^[A-ZÇĞİÖŞÜ]{2,5}(\.(9|10|11|12))?(\.?\d{1,2}){1,3}$/;
  if (t.outcomes != null) {
    if (!Array.isArray(t.outcomes) || t.outcomes.length > 10) err(f, w, 'outcomes en çok 10 ögelik dizi olmalı');
    else t.outcomes.forEach((o, i) => {
      if (!o || !isStr(o.code) || !OUT_CODE.test(o.code)) err(f, w, `outcomes[${i}].code resmî biçimde olmalı (örn. MAT.9.1.1, FİZ.10.2.3, TDE2.2)`);
      if (!o || !isStr(o.text) || o.text.length < 10 || o.text.length > 320) err(f, w, `outcomes[${i}].text 10–320 karakter olmalı`);
    });
  }
  if (t.basis != null && (!isStr(t.basis) || t.basis.length > 400)) err(f, w, 'basis en çok 400 karakterlik metin olmalı');
  if (!(Array.isArray(t.outcomes) && t.outcomes.length) && !isStr(t.basis)) warn(f, w, 'Maarif bağlantısı yok: outcomes (resmî öğrenme çıktıları) ya da basis gerekli');

  if (!Array.isArray(t.sections) || t.sections.length < 3 || t.sections.length > 7) err(f, w, 'sections 3–7 bölüm olmalı');
  else {
    let total = 0;
    t.sections.forEach((s, i) => {
      if (!isStr(s.h)) err(f, `${w}.sections[${i}]`, 'h (başlık) gerekli');
      if (!isStr(s.body)) err(f, `${w}.sections[${i}]`, 'body gerekli');
      else total += words(s.body);
    });
    stats[f].words += total;
    if (total < 250 || total > 1100) err(f, w, `anlatım ${total} kelime; 300–850 aralığında olmalı`);
    else if (total < 350 || total > 850) warn(f, w, `anlatım ${total} kelime; hedef 400–700`);
  }
  if (!Array.isArray(t.keyPoints) || t.keyPoints.length < 4 || t.keyPoints.length > 10 || !t.keyPoints.every(isStr)) err(f, w, 'keyPoints 4–10 metin olmalı');
  if (!Array.isArray(t.pitfalls) || t.pitfalls.length < 2 || t.pitfalls.length > 6 || !t.pitfalls.every(isStr)) err(f, w, 'pitfalls 2–6 metin olmalı');
  if (!Array.isArray(t.examples) || t.examples.length < 1 || t.examples.length > 3) err(f, w, 'examples 1–3 olmalı');
  else t.examples.forEach((e, i) => { if (!isStr(e.q) || !isStr(e.a)) err(f, `${w}.examples[${i}]`, 'q ve a gerekli'); });

  if (!Array.isArray(t.quiz) || t.quiz.length < 4 || t.quiz.length > 6) err(f, w, 'quiz 4–6 soru olmalı');
  else t.quiz.forEach((q, i) => {
    const qw = `${w}.quiz[${i}]`;
    stats[f].quiz++;
    if (!isStr(q.q)) err(f, qw, 'q gerekli');
    if (!Array.isArray(q.choices) || q.choices.length !== 5 || !q.choices.every(isStr)) err(f, qw, 'choices tam 5 dolu metin olmalı');
    else {
      if (new Set(q.choices.map(c => c.trim().toLowerCase())).size !== 5) err(f, qw, 'seçenekler birbirinden farklı olmalı');
      if (q.choices.some(c => /^\s*[A-Ea-e][).]\s/.test(c))) err(f, qw, 'seçeneklere harf (A) …) yazma; uygulama ekler');
    }
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 4) err(f, qw, 'answer 0–4 arası tam sayı olmalı');
    else answerCount[f][q.answer]++;
    if (!isStr(q.why)) err(f, qw, 'why (çözüm açıklaması) gerekli');
  });

  if (!Array.isArray(t.video) || t.video.length < 5 || t.video.length > 9) err(f, w, 'video 5–9 sahne olmalı');
  else {
    if (t.video[0].type !== 'intro') err(f, w, 'ilk sahne intro olmalı');
    if (t.video[t.video.length - 1].type !== 'summary') err(f, w, 'son sahne summary olmalı');
    t.video.forEach((s, i) => {
      const sw = `${w}.video[${i}]`;
      stats[f].scenes++;
      const req = SCENES[s.type];
      if (!req) return err(f, sw, 'bilinmeyen sahne türü: ' + s.type);
      for (const k of req) if (s[k] == null || s[k] === '') err(f, sw, `${s.type} sahnesinde ${k} gerekli`);
      if (!isStr(s.say)) err(f, sw, 'say (anlatım) gerekli');
      else {
        const n = words(s.say);
        if (n < 12 || n > 130) err(f, sw, `say ${n} kelime; 15–110 olmalı`);
      }
      if (['bullets', 'steps', 'summary'].includes(s.type)) {
        if (!Array.isArray(s.items) || s.items.length < 2 || s.items.length > 6 || !s.items.every(isStr)) err(f, sw, 'items 2–6 metin olmalı');
      }
      if (s.type === 'timeline') {
        if (!Array.isArray(s.items) || s.items.length < 2 || s.items.length > 6 || !s.items.every(x => x && isStr(x.t) && isStr(x.d))) err(f, sw, 'timeline items 2–6 adet {t, d} olmalı');
      }
      if (s.type === 'compare') {
        for (const side of ['left', 'right']) {
          const c = s[side];
          if (!c || !isStr(c.label) || !Array.isArray(c.items) || c.items.length < 1 || c.items.length > 5 || !c.items.every(isStr)) err(f, sw, `${side} {label, items[1–5]} olmalı`);
        }
      }
    });
  }
  walkText(f, w, t);
}

for (const [f, counts] of Object.entries(answerCount)) {
  const total = counts.reduce((a, b) => a + b, 0);
  if (total >= 10) {
    const max = Math.max(...counts);
    if (max / total > 0.34) warn(f, 'quiz', `doğru cevaplar dengesiz dağılmış (A–E: ${counts.join('/')}); harflere yay`);
    if (counts.some(c => c === 0)) warn(f, 'quiz', `bazı harfler hiç doğru cevap değil (A–E: ${counts.join('/')})`);
  }
}
// Boş üniteler
for (const u of units.values()) {
  if (args.length && !checkedFiles.has(u.__file)) continue;
  if (!registry.topics.some(t => t.unit === u.id)) warn(u.__file, `unit ${u.id}`, 'ünitede hiç konu yok');
}

if (!quiet) {
  for (const [f, s] of Object.entries(stats)) {
    console.log(`${rel(f)}: ${s.topics} konu, ${s.quiz} soru, ${s.scenes} video sahnesi, ${s.words} kelime anlatım (konu başına ~${Math.round(s.words / Math.max(1, s.topics))})`);
  }
}
if (warnings.length) {
  console.log(`\n${warnings.length} uyarı:`);
  for (const x of warnings) console.log('  ! ' + x);
}
if (errors.length) {
  console.log(`\n${errors.length} HATA:`);
  for (const x of errors) console.log('  ✗ ' + x);
  process.exit(1);
}
console.log('\nDoğrulama başarılı ✓');
