// claude.ai Artifact sürümü için sayfa parçası üretir (doctype/html/head/body olmadan).
// Kullanım (tyt/ içinde):  node tools/build-artifact.mjs
// Çıktı: artifact.html  — yalnızca diskte var olan veri dosyalarını yükler.
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const pick = (re) => (html.match(re) || [])[0] || "";
const title = pick(/<title>[\s\S]*?<\/title>/);
const fonts = [...html.matchAll(/<link rel="(?:preconnect|stylesheet)"[^>]*>/g)].map((m) => m[0]).join("\n");
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]).filter((src) => existsSync(src));
const missing = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]).filter((src) => !existsSync(src));

const out = [
  title,
  '<meta name="claude:viewport-fit-sides" content="cover">',
  fonts,
  "",
  '<div id="app"><p style="padding:24px;font-family:system-ui,sans-serif">TYT Maarif Çalışma yükleniyor…</p></div>',
  ...scripts.map((s) => `<script src="${s}"></script>`),
  "",
].join("\n");
writeFileSync("artifact.html", out);
const files = {};
for (const f of ["css/app.css", ...scripts]) files[f] = f;
writeFileSync("artifact-files.json", JSON.stringify(files, null, 2));
console.log("artifact.html yazıldı:", scripts.length, "betik", missing.length ? "| eksik: " + missing.join(", ") : "");
