// Tüm CSS, JS ve içerik dosyalarını tek bir HTML dosyasına gömer.
// Kullanım (tyt/ içinde):  node tools/build-single.mjs   → dist/tyt-maarif.html
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";

let html = readFileSync("index.html", "utf8");
const safe = (s) => s.replace(/<\/(script|style)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");
html = html.replace(/<link rel="stylesheet" href="css\/app\.css">/, () =>
  "<style>\n" + readFileSync("css/app.css", "utf8").replace(/<\/style/gi, "<\\/style") + "\n</style>");
let n = 0, skipped = [];
html = html.replace(/<script src="([^"]+)"><\/script>/g, (m, src) => {
  if (!existsSync(src)) { skipped.push(src); return ""; }
  n++;
  return "<script>/* " + src + " */\n" + safe(readFileSync(src, "utf8")) + "\n</script>";
});
html = html.replace(/<!-- İçerik:[^>]*-->\n?/, "");
mkdirSync("dist", { recursive: true });
writeFileSync("dist/tyt-maarif.html", html);
console.log("dist/tyt-maarif.html:", n, "dosya gömüldü,", (Buffer.byteLength(html) / 1048576).toFixed(2), "MB", skipped.length ? "| eksik: " + skipped.join(", ") : "");
