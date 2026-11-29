/*
 * ŞEMA ÖRNEĞİ — site bu dosyayı yüklemez. İçerik yazarları biçimi ve kalite çıtasını buradan görür.
 * Doğrulamak için: node tools/validate.mjs tools/example-topic.js
 */
TYT.unit({
  subject: "fizik",
  id: "ornek-u1",
  order: 901,
  title: "Madde ve Özellikleri",
  grade: 9,
  maarif: null
});

TYT.topic({
  unit: "ornek-u1",
  id: "fiz-ornek-ozkutle",
  title: "Özkütle (Yoğunluk)",
  minutes: 40,
  level: 2,
  freq: 3,
  summary: "Özkütlenin tanımını, kütle–hacim grafiklerini, karışımların özkütlesini ve sıcaklığın özkütleye etkisini öğreneceksin.",
  goals: [
    "Özkütleyi kütle ve hacim üzerinden hesaplar.",
    "Kütle–hacim grafiğinin eğimini özkütle olarak yorumlar.",
    "Eşit kütle ve eşit hacimde karışım özkütlesini bulur.",
    "Günlük hayattaki yüzme–batma durumlarını özkütleyle açıklar."
  ],
  sections: [
    {
      h: "Özkütle nedir?",
      body: "Özkütle, bir maddenin **birim hacminin kütlesidir**. d harfiyle gösterilir ve kütlenin hacme oranıyla bulunur:\n\n`d = m / V`\n\nBirimi genellikle g/cm³ ya da kg/m³ olarak verilir. Dönüşüm sorularda sık çıkar: **1 g/cm³ = 1000 kg/m³**.\n\nÖzkütle, sabit sıcaklık ve basınçta saf maddeler için **ayırt edici bir özelliktir**. Yani aynı koşullarda iki farklı saf maddenin özkütlesi farklıdır; kütle ve hacim ise madde miktarına bağlı olduğu için ayırt edici değildir. Bir bardak suyun da bir damla suyun da özkütlesi aynıdır."
    },
    {
      h: "Kütle–hacim grafikleri",
      body: "Aynı maddeden yapılmış cisimlerde kütle, hacimle doğru orantılı artar. Bu yüzden kütle–hacim (m–V) grafiği orijinden geçen bir doğrudur ve bu doğrunun **eğimi özkütleyi verir**.\n\n- Eğimi büyük olan maddenin özkütlesi büyüktür.\n- Hacim–kütle (V–m) grafiği çizilmişse eğim özkütlenin **tersidir**; burada eğimi küçük olan madde daha yoğundur.\n- Aynı grafikte iki doğru üst üste çakışıyorsa iki cisim aynı maddeden yapılmış olabilir.\n\nÖrneğin m–V grafiğinde 20 cm³ hacme 60 g kütle karşılık geliyorsa özkütle 60 / 20 = 3 g/cm³ olur. Grafik doğrusal olduğu için 40 cm³ hacimde kütle 120 g'dır.\n\n> İpucu: Grafik sorusunda önce eksenlere bak. Hangi büyüklüğün yatay eksende olduğu, eğimin ne anlama geldiğini belirler."
    },
    {
      h: "Karışımların özkütlesi",
      body: "Birbirine karışan maddelerde toplam kütle toplam hacme bölünür:\n\n`d(karışım) = (m₁ + m₂) / (V₁ + V₂)`\n\nİki özel durum zaman kazandırır:\n\n- **Eşit hacimler** karıştırılırsa: `d = (d₁ + d₂) / 2`\n- **Eşit kütleler** karıştırılırsa: `d = 2·d₁·d₂ / (d₁ + d₂)`\n\nKarışımın özkütlesi her zaman iki özkütle **arasında** bir değerdir. Hangi maddeden daha çok hacim kullanılırsa karışımın özkütlesi o maddenin özkütlesine daha yakın olur."
    },
    {
      h: "Sıcaklık ve hal değişiminin etkisi",
      body: "Maddeler ısındıkça genellikle genleşir; kütle değişmezken hacim arttığı için **özkütle azalır**. Soğuyan maddede ise özkütle artar.\n\nSu bu kurala uymaz. Su 0 °C'den 4 °C'ye ısıtılırken hacmi azalır, özkütlesi artar; **en büyük özkütle 4 °C'dedir** (yaklaşık 1 g/cm³). Buzun özkütlesi (yaklaşık 0,92 g/cm³) sıvı sudan küçük olduğu için buz suda yüzer. Kışın göllerin yüzeyden donması ve canlıların altta yaşamını sürdürebilmesi bu özellik sayesindedir."
    },
    {
      h: "Günlük hayatta özkütle",
      body: "Bir cisim, özkütlesi kendisinden büyük bir sıvıda yüzer, küçük bir sıvıda batar. Çelikten yapılmış bir gemi, içindeki büyük hava boşlukları sayesinde **ortalama özkütlesi** sudan küçük olduğu için yüzer. Kuyumcular bir takının saf olup olmadığını kütlesini ve taşırdığı suyun hacmini ölçüp özkütlesini hesaplayarak kontrol edebilir. Sıcak hava balonlarında ısıtılan havanın özkütlesi azaldığı için balon yükselir.\n\n> TYT'de nasıl sorulur? Genellikle bir tablo ya da grafik verilir ve maddeleri tanımlaman, karışımın özkütlesini bulman ya da sıcaklık değişince ne olacağını yorumlaman istenir. Önce hangi büyüklüğün sabit kaldığını belirle."
    }
  ],
  keyPoints: [
    "d = m / V; birimler g/cm³ ve kg/m³, 1 g/cm³ = 1000 kg/m³.",
    "Özkütle saf maddeler için ayırt edicidir; kütle ve hacim değildir.",
    "m–V grafiğinin eğimi özkütledir; V–m grafiğinin eğimi özkütlenin tersidir.",
    "Eşit hacim karışımı: (d₁ + d₂) / 2. Eşit kütle karışımı: 2·d₁·d₂ / (d₁ + d₂).",
    "Karışımın özkütlesi, karışan maddelerin özkütleleri arasındadır.",
    "Suyun özkütlesi 4 °C'de en büyüktür; buz suda yüzer."
  ],
  pitfalls: [
    "Eksenleri okumadan eğimi özkütle sanmak: V–m grafiğinde eğim 1/d'dir.",
    "Eşit kütle karışımında özkütleleri doğrudan ortalamak; bu yalnızca eşit hacimde geçerlidir.",
    "Bir maddenin miktarı arttıkça özkütlesinin de arttığını düşünmek."
  ],
  examples: [
    {
      q: "Özkütlesi 2 g/cm³ olan X sıvısından 30 cm³ ile özkütlesi 1 g/cm³ olan Y sıvısından 10 cm³ karıştırılıyor. Karışımın özkütlesi kaç g/cm³ olur?",
      a: "Önce kütleleri bul: m(X) = 2 · 30 = 60 g, m(Y) = 1 · 10 = 10 g.\n\nToplam kütle 70 g, toplam hacim 40 cm³.\n\n`d = 70 / 40 = 1,75 g/cm³`\n\nX'ten daha çok hacim kullanıldığı için sonuç X'in özkütlesine (2) daha yakındır."
    }
  ],
  quiz: [
    {
      q: "Özkütlesi 2 g/cm³ olan X sıvısı ile özkütlesi 4 g/cm³ olan Y sıvısından eşit hacimler alınarak karıştırılıyor. Karışımın özkütlesi kaç g/cm³ olur?",
      choices: ["3", "2,5", "3,5", "2", "4"],
      answer: 0,
      why: "Eşit hacim karışımında özkütle aritmetik ortalamadır: (2 + 4) / 2 = 3 g/cm³."
    },
    {
      q: "Özkütleleri d ve 3d olan iki sıvıdan eşit kütleler alınarak karıştırılıyor. Karışımın özkütlesi kaç d olur?",
      choices: ["d", "1,5d", "2d", "2,5d", "3d"],
      answer: 1,
      why: "Eşit kütle için d(k) = 2·d₁·d₂ / (d₁ + d₂) = 2 · d · 3d / 4d = 1,5d."
    },
    {
      q: "Kütlesi 60 g, hacmi 20 cm³ olan bir cismin özkütlesi kaç g/cm³'tür?",
      choices: ["1", "2", "3", "4", "6"],
      answer: 2,
      why: "d = m / V = 60 / 20 = 3 g/cm³."
    },
    {
      q: "Bir kuyumcu, kütlesi 386 g olan bir bileziği ağzına kadar dolu bir kaba bıraktığında 20 cm³ suyun taştığını görüyor. Özkütleleri gümüş 10,5; bakır 8,9; kurşun 11,3; altın 19,3; platin 21,4 g/cm³ olduğuna göre bilezik bu maddelerden hangisinden yapılmış olabilir?",
      choices: ["Gümüş", "Bakır", "Kurşun", "Altın", "Platin"],
      answer: 3,
      why: "Taşan suyun hacmi bileziğin hacmidir. d = 386 / 20 = 19,3 g/cm³; bu değer altının özkütlesidir."
    },
    {
      q: "Saf su 0 °C'den 10 °C'ye kadar ısıtılıyor. Bu süreçte suyun özkütlesi için ne söylenebilir?",
      choices: ["Sürekli artar.", "Sürekli azalır.", "Değişmez.", "Önce azalır, sonra artar.", "Önce artar, sonra azalır."],
      answer: 4,
      why: "Su 0–4 °C arasında büzülür (özkütle artar), 4 °C'den sonra genleşir (özkütle azalır). En büyük özkütle 4 °C'dedir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Özkütle",
      subtitle: "Bir maddeyi tanıtan sayı",
      say: "Merhaba! Bu derste özkütleyi, yani bir maddenin birim hacminin kütlesini öğreneceğiz. Grafik yorumundan karışım sorularına kadar TYT'de en çok çıkan kısımlara odaklanacağız."
    },
    {
      type: "formula",
      title: "Temel bağıntı",
      formula: "d = m / V",
      note: "1 g/cm³ = 1000 kg/m³",
      say: "Özkütle, kütlenin hacme bölünmesiyle bulunur. Birimi gram bölü santimetreküp ya da kilogram bölü metreküptür. Bir gram bölü santimetreküp, bin kilogram bölü metreküpe eşittir."
    },
    {
      type: "bullets",
      title: "Ayırt edici özellik",
      items: ["Sabit sıcaklık ve basınçta saf maddeye özgüdür", "Madde miktarına bağlı değildir", "Kütle ve hacim ayırt edici değildir"],
      say: "Özkütle, saf maddeler için ayırt edicidir. Bir damla suyun da bir kova suyun da özkütlesi aynıdır. Kütle ve hacim ise miktara bağlı olduğu için maddeyi tanıtmaz."
    },
    {
      type: "compare",
      title: "Karışımlar için kısa yol",
      left: { label: "Eşit hacim", items: ["d = (d₁ + d₂) / 2", "Aritmetik ortalama"] },
      right: { label: "Eşit kütle", items: ["d = 2·d₁·d₂ / (d₁ + d₂)", "Küçük özkütleye daha yakın"] },
      say: "Eşit hacimler karışırsa özkütlelerin ortalamasını alırız. Eşit kütleler karışırsa iki çarpı d bir çarpı d iki, bölü d bir artı d iki formülünü kullanırız. Her iki durumda da sonuç iki özkütlenin arasındadır."
    },
    {
      type: "example",
      title: "Kuyumcu sorusu",
      q: "386 g'lık bilezik 20 cm³ su taşırıyor. Bilezik altın mı? (altın: 19,3 g/cm³)",
      a: "d = 386 / 20 = 19,3 g/cm³ → altın olabilir.",
      say: "Taşan suyun hacmi bileziğin hacmine eşittir. Üç yüz seksen altıyı yirmiye bölersek on dokuz virgül üç buluruz. Bu da altının özkütlesidir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["d = m / V", "m–V grafiğinde eğim = özkütle", "Suyun özkütlesi 4 °C'de en büyük", "Karışım özkütlesi iki değer arasında"],
      say: "Özetleyelim: Özkütle kütlenin hacme oranıdır. Kütle hacim grafiğinde eğim özkütleyi verir. Su dört derecede en yoğun hâlindedir. Şimdi mini testle kendini dene!"
    }
  ]
});
