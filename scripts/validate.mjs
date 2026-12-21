import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = (path) => {
  assert.ok(existsSync(path), "Eksik dosya: " + path);
  return readFileSync(path, "utf8");
};

const html = read("index.html");
const app = read("app.js");
const moduller = ["lessons.js", "audio.js", "progress.js", "school.js"].map(read);
const tumJs = [app, ...moduller].join("\n");
const workspace = read("workspace.js");
assert.ok(app.includes("match(/^lesson-(\\d+)$/)"), "Ders URL rotası sayısal indeksle eşleşmiyor");
const schoolData = read("school-data.js");
const serviceWorker = read("sw.js");
const css = read("styles.css");
const manifest = JSON.parse(read("manifest.json"));

for (const [name, source] of Object.entries({
  "app.js": app,
  "lessons.js": moduller[0],
  "audio.js": moduller[1],
  "progress.js": moduller[2],
  "school.js": moduller[3],
  "workspace.js": workspace,
  "school-data.js": schoolData,
  "sw.js": serviceWorker
})) {
  assert.doesNotThrow(() => new Function(source), name + " JavaScript söz dizimi hatası");
}

const workerSource = read("pyodide-worker.js");
assert.doesNotThrow(() => new Function(workerSource), "Python Web Worker JavaScript söz dizimi hatası");
assert.ok(workerSource.includes("import syntax_host"), "Python input köprüsü modülü içe aktarılmıyor");
assert.ok(!workerSource.includes("from js import syntax_host"), "Python input köprüsünde hatalı js import kullanımı var");

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const idSet = new Set(ids);
assert.equal(ids.length, idSet.size, "HTML içinde tekrar eden id var");

const dynamicIds = new Set([
  "studySubject", "startStudy", "studySession", "studyAnswers",
  "studyFeedback", "studyRestart", "studyChange", "reviewPrev", "reviewNext"
]);
const jsIds = [
  ...[...tumJs.matchAll(/getElementById\(["']([^"']+)["']\)/g)].map((match) => match[1]),
  ...[...workspace.matchAll(/\$\(["']([^"']+)["']\)/g)].map((match) => match[1])
];
for (const id of new Set(jsIds)) {
  assert.ok(idSet.has(id) || dynamicIds.has(id), "JavaScript içinde karşılığı olmayan id: " + id);
}

const pageIds = new Set([...html.matchAll(/\bid=["']([^"']+Page)["']/g)].map((match) => match[1].replace(/Page$/, "")));
for (const target of [
  ...[...html.matchAll(/data-page=["']([^"']+)["']/g)].map((match) => match[1]),
  ...[...html.matchAll(/data-go=["']([^"']+)["']/g)].map((match) => match[1])
]) {
  assert.ok(pageIds.has(target) || target === "lesson", "Gezinme hedefi bulunamadı: " + target);
}

const buttonIds = [...html.matchAll(/<button\b[^>]*\bid=["']([^"']+)["'][^>]*>/g)].map((match) => match[1]);
for (const id of buttonIds) {
  assert.ok((tumJs + workspace).includes(id), "Butonun JavaScript bağlantısı bulunamadı: " + id);
}

for (const source of [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)].map((match) => match[1])) {
  if (/^(https?:|data:|#|mailto:)/.test(source)) continue;
  const localPath = decodeURIComponent(source.split(/[?#]/)[0]).replace(/^\.\//, "");
  if (localPath) assert.ok(existsSync(localPath), "HTML kaynağı bulunamadı: " + source);
}

assert.ok(manifest.name && manifest.short_name, "PWA manifest adları eksik");
assert.ok(manifest.start_url && manifest.scope && manifest.display === "standalone", "PWA manifest ayarları eksik");
for (const icon of manifest.icons || []) {
  const iconPath = icon.src.replace(/^\.\//, "");
  assert.ok(existsSync(iconPath), "PWA ikonu bulunamadı: " + icon.src);
}
assert.ok(serviceWorker.includes("cache.addAll(APP_SHELL)"), "Servis çalışanı uygulama kabuğunu önbelleğe almıyor");

const schoolWindow = {};
runInNewContext(schoolData, { window: schoolWindow });
const courses = schoolWindow.SYNTAX_SCHOOL;

const lessons = new Function(read("lessons.js") + "\nreturn dersler;")();
assert.ok(Array.isArray(lessons) && lessons.length > 0, "Python dersleri bulunamadı");
for (const [index, lesson] of lessons.entries()) {
  assert.ok(Array.isArray(lesson.sorular) && lesson.sorular.length >= 6,
    "Python dersi " + (index + 1) + ": soru havuzu en az 6 soru içermeli");
  for (const [soruIndex, soru] of lesson.sorular.entries()) {
    const yer = "Python dersi " + (index + 1) + ", soru " + (soruIndex + 1) + ": ";
    assert.ok(Array.isArray(soru.secenekler) && soru.secenekler.length > 1, yer + "seçenekler eksik");
    assert.ok(new Set(soru.secenekler).size === soru.secenekler.length, yer + "tekrarlayan seçenek var");
    assert.ok(Number.isInteger(soru.dogru) && soru.dogru >= 0 && soru.dogru < soru.secenekler.length, yer + "doğru cevap indeksi hatalı");
    assert.ok(["bilgi", "cikti", "bosluk", "hata"].includes(soru.tur), yer + "soru türü hatalı");
    assert.ok(soru.aciklama && soru.soru, yer + "soru veya açıklama eksik");
  }
}

assert.ok(Array.isArray(courses) && courses.length > 0, "Okul dersleri bulunamadı");
for (const course of courses) {
  assert.ok(Array.isArray(course.konular), course.id + ": konu listesi eksik");
  for (const [index, question] of (course.sorular || []).entries()) {
    assert.ok(Array.isArray(question.secenekler) && question.secenekler.length > 1,
      course.id + ": " + (index + 1) + ". soru seçenekleri hatalı");
    assert.ok(Number.isInteger(question.dogru) && question.dogru >= 0 && question.dogru < question.secenekler.length,
      course.id + ": " + (index + 1) + ". sorunun doğru cevap indeksi hatalı");
  }
}

let depth = 0;
let quote = "";
let comment = false;
for (let i = 0; i < css.length; i++) {
  const char = css[i];
  const next = css[i + 1];
  if (comment) {
    if (char === "*" && next === "/") { comment = false; i++; }
    continue;
  }
  if (quote) {
    if (char === "\\") { i++; continue; }
    if (char === quote) quote = "";
    continue;
  }
  if (char === "/" && next === "*") { comment = true; i++; continue; }
  if (char === '"' || char === "'") { quote = char; continue; }
  if (char === "{") depth++;
  if (char === "}") {
    depth--;
    assert.ok(depth >= 0, "CSS içinde eşleşmeyen kapatma parantezi var");
  }
}
assert.equal(depth, 0, "CSS içinde kapanmamış blok var");
assert.ok(!comment, "CSS yorum satırı kapatılmamış");

console.log(
  "SYNTAX doğrulaması başarılı: " + courses.length + " okul dersi, " +
  courses.reduce((sum, course) => sum + course.konular.length, 0) + " konu, " +
  courses.reduce((sum, course) => sum + (course.sorular || []).length, 0) + " soru."
);
