import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://127.0.0.1");
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith("/")) pathname += "index.html";
    const filePath = resolve(root, "." + pathname);
    if (filePath !== root && !filePath.startsWith(root + sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    const body = await readFile(filePath);
    response.writeHead(200, {
      "Content-Type": mime[extname(filePath)] || "application/octet-stream",
      "Cache-Control": "no-store"
    });
    response.end(body);
  } catch {
    response.writeHead(404).end("Not found");
  }
});

await new Promise((resolveListen, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolveListen);
});
const address = server.address();
const origin = "http://127.0.0.1:" + address.port;

let browser;
try {
  browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    acceptDownloads: true,
    serviceWorkers: "block"
  });
  const page = await context.newPage();
  const pageErrors = [];
  const browserDiagnostics = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") browserDiagnostics.push("console: " + message.text()); });
  page.on("requestfailed", (request) => browserDiagnostics.push("request failed: " + request.url() + " — " + request.failure()?.errorText));
  page.on("worker", (worker) => worker.on("console", (message) => { if (message.type() === "error") browserDiagnostics.push("worker: " + message.text()); }));

  await page.goto(origin + "/#home", { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForSelector("#lessonPath .path-lesson", { state: "attached", timeout: 45000 });

  await page.locator("#menuButton").click();
  await page.locator('#sidebar .nav-link[data-page="learn"]').click();
  assert.ok(await page.locator("#learnPage").evaluate((el) => el.classList.contains("active")),
    "Öğrenme yolu menüden açılmadı");

  await page.locator("#lessonPath .path-lesson").first().click();
  assert.equal(await page.locator("#lessonTitle").textContent(), "Python ile tanış");
  assert.equal(new URL(page.url()).hash, "#lesson-0");

  // Sorular her açılışta rastgele seçilir; doğru seçenek sayfadaki duruma göre okunur.
  for (let soruNo = 0; soruNo < 4; soruNo++) {
    const dogru = await page.evaluate(() => aktifSoru.dogru);
    await page.locator("#questionOptions .answer-option").nth(dogru).click();
    await page.locator("#checkAnswer").click();
    await page.waitForFunction(() => document.querySelector("#answerFeedback")?.textContent.includes("Harika!"));
    if (soruNo < 3) {
      await page.locator("#nextLesson").click();
      await page.waitForFunction((n) => document.querySelector("#questionPoints")?.textContent.startsWith("Soru " + n), soruNo + 2);
    }
  }
  assert.ok((await page.locator("#xpCount").textContent()).includes("30"), "Soru ve ders XP ödülü verilmedi");

  await page.locator("#nextLesson").click();
  await page.waitForFunction(() => location.hash === "#lesson-1");
  assert.equal(await page.locator("#lessonTitle").textContent(), "Print komutu");

  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForFunction(() =>
    location.hash === "#lesson-1" &&
    document.querySelector("#lessonPage")?.classList.contains("active") &&
    document.querySelector("#lessonTitle")?.textContent === "Print komutu"
  );

  await page.locator("#menuButton").click();
  await page.locator('#sidebar .nav-link[data-page="practice"]').click();
  await page.waitForSelector(".CodeMirror", { timeout: 45000 });
  assert.equal(await page.evaluate(() => !!window.SYNTAXWorkspace), true, "Python çalışma alanı başlatılmadı");

  const mobileWidth = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth
  }));
  assert.ok(mobileWidth.document <= mobileWidth.viewport && mobileWidth.body <= mobileWidth.viewport,
    "390px mobil görünüm yatay taşma yapıyor: " + JSON.stringify(mobileWidth));

  await page.locator("#runCode").click();
  await page.waitForFunction(() => {
    const state = document.querySelector("#consoleState")?.textContent || "";
    return ["Tamamlandı", "Yükleme hatası", "Çalışma hatası", "Hata"].includes(state);
  }, null, { timeout: 100000 });
  assert.equal(await page.locator("#consoleState").textContent(), "Tamamlandı",
    "Python motoru çalışmadı. " + await page.locator("#codeOutput").innerText() + " | " + browserDiagnostics.join(" | "));
  assert.ok((await page.locator("#codeOutput").innerText()).includes("Merhaba, Dünya"),
    "Python kodu doğru çıktıyı üretmedi");

  const inputCodeSet = await page.evaluate(() => {
    const wrapper = document.querySelector(".CodeMirror");
    if (wrapper?.CodeMirror) {
      wrapper.CodeMirror.setValue('isim = input("Adın? ")\nprint("Merhaba, " + isim)');
      return true;
    }
    return false;
  });
  assert.ok(inputCodeSet, "CodeMirror editör nesnesine erişilemedi");
  await page.locator("#runCode").click();
  await page.waitForFunction(() =>
    document.querySelector("#consoleState")?.textContent === "Girdi bekleniyor",
    null,
    { timeout: 30000 }
  );
  await page.locator("#consoleInput").fill("Zyven");
  await page.locator("#sendConsoleInput").click();
  await page.waitForFunction(() =>
    document.querySelector("#consoleState")?.textContent === "Tamamlandı",
    null,
    { timeout: 30000 }
  );
  assert.ok((await page.locator("#codeOutput").innerText()).includes("Merhaba, Zyven"),
    "Python input() köprüsü çalışmadı");

  page.once("dialog", (dialog) => dialog.accept("QA Test Project"));
  await page.locator("#newProject").click();
  assert.equal(await page.locator("#activeProjectName").textContent(), "QA-Test-Project");

  const downloadPromise = page.waitForEvent("download");
  await page.locator("#downloadProject").click();
  const download = await downloadPromise;
  assert.ok(download.suggestedFilename().endsWith(".zip"), "Proje ZIP olarak indirilmedi");

  const zipBase64 = await page.evaluate(async () => {
    const zip = new JSZip();
    zip.file("Imported/main.py", 'print("ZIP_OK")\n');
    return await zip.generateAsync({ type: "base64" });
  });
  await page.locator("#importProject").setInputFiles({
    name: "Imported.zip",
    mimeType: "application/zip",
    buffer: Buffer.from(zipBase64, "base64")
  });
  await page.waitForFunction(() => document.querySelector("#activeProjectName")?.textContent === "Imported");
  await page.locator("#runCode").click();
  await page.waitForFunction(() =>
    document.querySelector("#consoleState")?.textContent === "Tamamlandı",
    null,
    { timeout: 30000 }
  );
  assert.ok((await page.locator("#codeOutput").innerText()).includes("ZIP_OK"),
    "ZIP ile içe aktarılan Python dosyası çalışmadı");

  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForSelector(".CodeMirror", { timeout: 45000 });
  assert.equal(await page.locator("#activeProjectName").textContent(), "Imported",
    "Aktif proje sayfa yenilendiğinde korunmadı");

  await page.locator("#menuButton").click();
  await page.locator('#sidebar .nav-link[data-page="school"]').click();
  await page.waitForSelector("#schoolCourseList .school-course-button");
  await page.locator("#schoolCourseList .school-course-button").first().click();
  assert.ok((await page.locator("#schoolDetail").innerText()).length > 80,
    "Okul dersi ayrıntısı yüklenmedi");

  await page.locator("#menuButton").click();
  await page.locator('#sidebar .nav-link[data-page="study"]').click();
  await page.locator("#studyReview").click();
  await page.waitForSelector("#studySubject");
  assert.ok(await page.locator("#studyPanel").evaluate((el) => el.innerText.includes("Çalışma konusu")),
    "Serbest çalışma paneli açılmadı");

  await page.setViewportSize({ width: 1365, height: 900 });
  const desktopWidth = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth
  }));
  assert.ok(desktopWidth.document <= desktopWidth.viewport && desktopWidth.body <= desktopWidth.viewport,
    "Masaüstü görünümü yatay taşma yapıyor: " + JSON.stringify(desktopWidth));

  assert.deepEqual(pageErrors, [], "Tarayıcıda JavaScript hataları oluştu: " + pageErrors.join(" | "));
  console.log("Tarayıcı testi başarılı: gezinme, ders/XP, ders derin bağlantısı, CPython çıktısı, input(), proje ZIP aktarımı, okul/serbest çalışma ve mobil/masaüstü genişlikleri.");
  if (browserDiagnostics.length) console.log("Tarayıcı tanılama notları: " + browserDiagnostics.join(" | "));
} finally {
  if (browser) await browser.close();
  await new Promise((resolveClose) => server.close(resolveClose));
}
