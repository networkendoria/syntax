// SYNTAX — okul dersleri sayfası ve çalışma modu.

const TUR_SORU_SAYISI = 10;

let aktifOkulDersi = 0;
let studyIndex = 0;
let studyPool = [];
let studyScore = 0;
let studyAnswered = false;

function karistir(dizi) {
  for (let i = dizi.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [dizi[i], dizi[j]] = [dizi[j], dizi[i]];
  }
  return dizi;
}

function elemanOlustur(etiket, sinif, metin) {
  const eleman = document.createElement(etiket);
  if (sinif) eleman.className = sinif;
  if (metin !== undefined) eleman.textContent = metin;
  return eleman;
}

// ---- Okul dersleri sayfası ----

function okulDersleriniCiz() {
  const liste = document.getElementById("schoolCourseList");
  if (!liste || !window.SYNTAX_SCHOOL) return;
  liste.innerHTML = "";

  window.SYNTAX_SCHOOL.forEach((ders, index) => {
    const buton = elemanOlustur("button", "school-course-button" + (index === aktifOkulDersi ? " active" : ""));
    buton.append(elemanOlustur("strong", "", ders.baslik), elemanOlustur("small", "", ders.ders + " · " + ders.konular.length + " konu"));
    buton.addEventListener("click", () => {
      aktifOkulDersi = index;
      okulDersleriniCiz();
      if (window.matchMedia && window.matchMedia("(max-width: 800px)").matches) {
        document.getElementById("schoolDetail").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    liste.appendChild(buton);
  });

  const ders = window.SYNTAX_SCHOOL[aktifOkulDersi];
  const alan = document.getElementById("schoolDetail");
  alan.innerHTML = "";
  alan.append(
    elemanOlustur("div", "school-kicker", ders.ders),
    elemanOlustur("h2", "", ders.baslik),
    elemanOlustur("div", "school-meta", ders.seviye + " · " + ders.sure + " · " + ders.konular.length + " konu")
  );

  ders.konular.forEach((konu) => {
    const bolum = elemanOlustur("section", "school-topic");
    bolum.append(elemanOlustur("h3", "", konu.baslik), elemanOlustur("p", "", konu.icerik));
    if (konu.kod) bolum.appendChild(elemanOlustur("pre", "", konu.kod));
    alan.appendChild(bolum);
  });

  const kaynaklar = elemanOlustur("div", "school-sources");
  kaynaklar.appendChild(elemanOlustur("strong", "", "Kaynaklar"));
  ders.kaynaklar.forEach((kaynak) => {
    kaynaklar.appendChild(document.createElement("br"));
    kaynaklar.appendChild(document.createTextNode("· " + kaynak));
  });
  alan.appendChild(kaynaklar);

  if (ders.sorular && ders.sorular.length) alan.appendChild(okulTestiOlustur(ders));
}

function okulTestiOlustur(ders) {
  const test = elemanOlustur("section", "school-quiz");
  test.appendChild(elemanOlustur("h3", "", "Konu testi"));
  ders.sorular.forEach((soru, index) => test.appendChild(okulSorusuOlustur(ders, soru, index)));
  return test;
}

function okulSorusuOlustur(ders, soru, index) {
  const kutu = elemanOlustur("div", "quiz-item");
  const secenekler = elemanOlustur("div", "study-answer");
  const geriBildirim = elemanOlustur("div", "quiz-feedback");
  const anahtar = "school-" + ders.id + "-" + index;
  let cozuldu = false;

  kutu.appendChild(elemanOlustur("p", "", (index + 1) + ". " + soru.soru));
  if (soru.kod) kutu.appendChild(elemanOlustur("pre", "", soru.kod));

  soru.secenekler.forEach((metin, secenekIndex) => {
    const buton = elemanOlustur("button", "", metin);
    buton.addEventListener("click", () => {
      if (cozuldu || buton.classList.contains("wrong")) return;
      if (secenekIndex !== soru.dogru) {
        buton.classList.add("wrong");
        buton.disabled = true;
        geriBildirim.textContent = "Tekrar dene.";
        geriBildirim.className = "quiz-feedback bad";
        efektCal("yanlis");
        return;
      }
      cozuldu = true;
      secenekler.querySelectorAll("button").forEach((diger) => { diger.disabled = true; });
      buton.classList.add("correct");
      const odul = dogruCevapIsle(anahtar, SORU_XP);
      ilerlemeyiKaydet();
      geriBildirim.textContent = "Doğru. " + soru.aciklama + (odul ? " +" + SORU_XP + " XP" : "");
      geriBildirim.className = "quiz-feedback good";
      efektCal("dogru");
    });
    secenekler.appendChild(buton);
  });

  kutu.append(secenekler, geriBildirim);
  return kutu;
}

// ---- Çalışma modu ----

function calismaArayuzunuKur(mode = "quiz") {
  const panel = document.getElementById("studyPanel");
  if (!panel) return;
  let secenekler = '<option value="all">Tüm konular</option><option value="python">Python temelleri</option>';
  (window.SYNTAX_SCHOOL || []).forEach((ders, index) => {
    secenekler += '<option value="school-' + index + '">' + ders.baslik + "</option>";
  });
  panel.innerHTML =
    '<div class="study-picker"><label for="studySubject">Çalışma konusu</label><select id="studySubject">' + secenekler + "</select>" +
    "<p>Her tur " + TUR_SORU_SAYISI + " soru. Çözmediğin sorular önce gelir.</p></div>" +
    '<div class="study-session" id="studySession"><h3>Çalışma konunu seç.</h3><p class="muted">Konu tekrarı veya test başlat.</p>' +
    '<button class="primary-button" id="startStudy">Çalışmaya başla</button></div>';
  document.getElementById("startStudy").addEventListener("click", mode === "review" ? konuTekrariIcerikBaslat : calismayiBaslat);
}

function tumCalismaSorulari() {
  const havuz = [];
  dersler.forEach((ders, dersIndex) => {
    ders.sorular.forEach((soru, soruIndex) => havuz.push({
      anahtar: soruAnahtari(dersIndex, soruIndex), ders: ders.baslik, soru: soru.soru, kod: soru.kod,
      secenekler: soru.secenekler, dogru: soru.dogru, aciklama: soru.aciklama, kategori: "python"
    }));
  });
  (window.SYNTAX_SCHOOL || []).forEach((ders, dersIndex) => {
    (ders.sorular || []).forEach((soru, soruIndex) => havuz.push({
      anahtar: "school-" + ders.id + "-" + soruIndex, ders: ders.baslik, soru: soru.soru, kod: soru.kod || "",
      secenekler: soru.secenekler, dogru: soru.dogru, aciklama: soru.aciklama, kategori: "school-" + dersIndex
    }));
  });
  return havuz;
}

// Yeni bir tur: önce çözülmemiş sorular, sonra tekrar.
function calismayiBaslat() {
  const secili = document.getElementById("studySubject").value;
  const havuz = tumCalismaSorulari().filter((soru) => secili === "all" || soru.kategori === secili);
  const yeni = karistir(havuz.filter((soru) => !durum.cozulenSorular.includes(soru.anahtar)));
  const eski = karistir(havuz.filter((soru) => durum.cozulenSorular.includes(soru.anahtar)));
  studyPool = yeni.concat(eski).slice(0, TUR_SORU_SAYISI);
  studyIndex = 0;
  studyScore = 0;
  studySorusuGoster();
}

function turSonucunuGoster(panel) {
  panel.innerHTML = '<h3></h3><p class="muted">Yeni turda çözmediğin sorular önce gelir.</p><div class="study-answer"><button class="primary-button" id="studyRestart">Yeni tur</button><button class="secondary-button" id="studyChange">Konu değiştir</button></div>';
  panel.querySelector("h3").textContent = studyScore + " / " + studyPool.length + " doğru";
  document.getElementById("studyRestart").addEventListener("click", calismayiBaslat);
  document.getElementById("studyChange").addEventListener("click", () => calismaArayuzunuKur("quiz"));
}

function studySorusuGoster() {
  const panel = document.getElementById("studySession");
  if (!studyPool.length) {
    panel.innerHTML = '<h3>Bu konuda henüz test sorusu yok.</h3><p class="muted">Başka bir konu seçebilir veya konu tekrarını kullanabilirsin.</p>';
    return;
  }
  if (studyIndex >= studyPool.length) {
    turSonucunuGoster(panel);
    return;
  }

  const soru = studyPool[studyIndex];
  studyAnswered = false;
  panel.innerHTML = '<div class="study-session-top"><span class="study-score">soru ' + (studyIndex + 1) + " / " + studyPool.length + '</span><span class="study-score">' + studyScore + ' doğru</span></div><h3></h3><p class="study-question-text"></p><pre class="study-code"></pre><div class="study-answer" id="studyAnswers"></div><div class="study-feedback" id="studyFeedback" aria-live="polite"></div>';
  panel.querySelector("h3").textContent = soru.ders;
  panel.querySelector(".study-question-text").textContent = soru.soru;
  panel.querySelector(".study-code").textContent = soru.kod || "Bu soru için kod örneği gerekmiyor.";

  karistir(soru.secenekler.map((_, i) => i)).forEach((orijinal) => {
    const buton = elemanOlustur("button", "", soru.secenekler[orijinal]);
    buton.dataset.orijinal = String(orijinal);
    buton.addEventListener("click", () => studyCevapla(panel, soru, orijinal));
    document.getElementById("studyAnswers").appendChild(buton);
  });
}

function studyCevapla(panel, soru, secilen) {
  if (studyAnswered) return;
  studyAnswered = true;
  const dogruMu = secilen === soru.dogru;
  panel.querySelectorAll("#studyAnswers button").forEach((buton) => {
    buton.disabled = true;
    const orijinal = Number(buton.dataset.orijinal);
    if (orijinal === soru.dogru) buton.classList.add("correct");
    if (orijinal === secilen && !dogruMu) buton.classList.add("wrong");
  });

  let mesaj = (dogruMu ? "Doğru cevap! " : "Bu cevap doğru değil. ") + soru.aciklama;
  if (dogruMu) {
    studyScore++;
    efektCal("dogru");
    if (dogruCevapIsle(soru.anahtar, SORU_XP)) mesaj += " +" + SORU_XP + " XP";
    ilerlemeyiKaydet();
  } else {
    efektCal("yanlis");
  }
  const geriBildirim = document.getElementById("studyFeedback");
  geriBildirim.textContent = mesaj;
  geriBildirim.className = "study-feedback " + (dogruMu ? "good" : "bad");

  const sonraki = elemanOlustur("button", "primary-button", studyIndex === studyPool.length - 1 ? "Sonucu gör" : "Sonraki soru");
  sonraki.addEventListener("click", () => { studyIndex++; studySorusuGoster(); });
  panel.appendChild(sonraki);
}

// ---- Konu tekrarı ----

function konuTekrariBaslat() {
  calismaArayuzunuKur("review");
  document.getElementById("studyPanel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function konuTekrariIcerikBaslat() {
  const secili = document.getElementById("studySubject").value;
  const konular = [];
  if (secili === "all" || secili === "python") {
    dersler.forEach((ders) => konular.push({ baslik: ders.baslik, aciklama: ders.konu, kod: ders.ornek }));
  }
  (window.SYNTAX_SCHOOL || []).forEach((ders, index) => {
    if (secili !== "all" && secili !== "school-" + index) return;
    ders.konular.forEach((konu) => konular.push({ baslik: ders.baslik + " · " + konu.baslik, aciklama: konu.icerik, kod: konu.kod || "" }));
  });

  const panel = document.getElementById("studySession");
  if (!konular.length) {
    panel.textContent = "Bu konuda henüz tekrar notu yok.";
    return;
  }

  let index = 0;
  function cizKonu() {
    index = (index + konular.length) % konular.length;
    const konu = konular[index];
    panel.innerHTML = '<div class="study-session-top"><span class="study-score">konu tekrarı · ' + (index + 1) + " / " + konular.length + '</span></div><h3></h3><p></p><pre class="study-code"></pre><div class="study-answer"><button class="secondary-button" id="reviewPrev">← Önceki</button><button class="primary-button" id="reviewNext">Sonraki konu →</button></div>';
    panel.querySelector("h3").textContent = konu.baslik;
    panel.querySelector("p").textContent = konu.aciklama;
    const kodAlani = panel.querySelector("pre");
    if (konu.kod) kodAlani.textContent = konu.kod;
    else kodAlani.remove();
    document.getElementById("reviewPrev").addEventListener("click", () => { index--; cizKonu(); });
    document.getElementById("reviewNext").addEventListener("click", () => { index++; cizKonu(); });
  }
  cizKonu();
}

function karisikTestBaslat() {
  calismaArayuzunuKur("quiz");
  document.getElementById("studyPanel").scrollIntoView({ behavior: "smooth", block: "start" });
}
