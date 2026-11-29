TYT.unit({
  subject: "matematik",
  id: "mat-veri-u1",
  order: 300,
  title: "Kümeler ve Mantık",
  grade: 9,
  maarif: "Matematik 9. sınıf: küme gösterimi ve işlemleri Sayılar temasında araç olarak (MAT.9.1.2: gerçek sayı aralıklarını küme sembol ve işlemleriyle gösterme), mantık bağlaçları ve niceleyiciler Algoritma ve Bilişim temasında (MAT.9.3.2) işlenir; ayrı bir kümeler ya da mantık ünitesi yoktur."
});

TYT.unit({
  subject: "matematik",
  id: "mat-veri-u2",
  order: 301,
  title: "Algoritma ve Bilişim",
  grade: 9,
  maarif: "Matematik 9. sınıf, 3. tema: Algoritma ve Bilişim (MAT.9.3.1: algoritma temelli yaklaşımlarla problem çözme; MAT.9.3.2: algoritmik yapılardaki mantık bağlaçlarını ve niceleyicileri çözümleme)"
});

TYT.unit({
  subject: "matematik",
  id: "mat-veri-u3",
  order: 302,
  title: "Fonksiyonlar",
  grade: 9,
  maarif: "Matematik 9. sınıf, 2. tema: Nicelikler ve Değişimler (fonksiyonlar ve doğrusal fonksiyonlar); ters fonksiyon 10. sınıf Nicelikler ve Değişimler temasında yer alır."
});

TYT.unit({
  subject: "matematik",
  id: "mat-veri-u4",
  order: 303,
  title: "Polinomlar",
  grade: 10,
  maarif: null
});

TYT.unit({
  subject: "matematik",
  id: "mat-veri-u5",
  order: 304,
  title: "Sayma: Permütasyon ve Kombinasyon",
  grade: 10,
  maarif: "Matematik 10. sınıf, Sayma, Algoritma ve Bilişim teması (sayma stratejileri, permütasyon ve kombinasyon)"
});

TYT.unit({
  subject: "matematik",
  id: "mat-veri-u6",
  order: 305,
  title: "Veri Analizi ve Olasılık",
  grade: 9,
  maarif: "Matematik 9. sınıf, 6. tema: İstatistiksel Araştırma Süreci ve 7. tema: Veriden Olasılığa (nicel veriyi grafiklerle ve ortalama, medyan, mod, açıklık, çeyrekler açıklığı, standart sapma ile özetleme; MAT.9.7.2: deneysel ve teorik olasılık); bağımlı ve bağımsız olaylar 10. sınıf Veriden Olasılığa temasındadır."
});

TYT.topic({
  unit: "mat-veri-u1",
  id: "mat-kumeler",
  title: "Kümeler",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Kümelerin gösterim biçimlerini, alt küme sayısını, birleşim, kesişim, fark ve tümleme işlemlerini ve Venn şemasıyla çözülen küme problemlerini öğreneceksin.",
  goals: [
    "Bir kümeyi liste, ortak özellik ve Venn şeması yöntemleriyle gösterir.",
    "Alt küme ve belirli koşullu alt küme sayılarını hesaplar.",
    "Birleşim, kesişim, fark ve tümleme işlemlerini uygular ve eleman sayılarını ilişkilendirir.",
    "Anket ve tercih verilerini Venn şemasına aktararak küme problemlerini çözer."
  ],
  sections: [
    {
      h: "Küme ve gösterim biçimleri",
      body: "Küme, **iyi tanımlanmış** nesneler topluluğudur. İyi tanımlanmış olması, bir nesnenin kümeye ait olup olmadığına herkesin aynı kararı verebilmesi demektir. \"Sınıftaki uzun boylu öğrenciler\" bir küme belirtmez; çünkü \"uzun\" kişiden kişiye değişir. \"Sınıfta boyu 170 cm'den fazla olan öğrenciler\" ise bir kümedir.\n\nKümeyi oluşturan nesnelere **eleman** denir. a, A kümesinin elemanıysa `a ∈ A`, değilse `a ∉ A` yazılır. A kümesinin eleman sayısı s(A) ile gösterilir. Üç gösterim biçimi vardır:\n\n- **Liste yöntemi:** A = {2, 4, 6, 8}\n- **Ortak özellik yöntemi:** A = {x | x, 10'dan küçük pozitif çift sayı}\n- **Venn şeması:** Elemanlar kapalı bir eğrinin içine noktalarla yazılır.\n\nElemanı olmayan kümeye **boş küme** denir ve ∅ ya da { } ile gösterilir. Dikkat: {∅} boş küme değildir; tek elemanı ∅ olan bir kümedir, yani s({∅}) = 1. Bir kümede aynı eleman bir kez yazılır ve elemanların sırası önemli değildir."
    },
    {
      h: "Alt küme ve alt küme sayısı",
      body: "A'nın her elemanı B'nin de elemanıysa A, B'nin **alt kümesidir**: `A ⊂ B`. Her küme kendisinin alt kümesidir ve boş küme her kümenin alt kümesidir. A ⊂ B ve B ⊂ A ise A = B olur.\n\nn elemanlı bir kümenin:\n\n- alt küme sayısı `2ⁿ`,\n- öz alt küme sayısı (kümenin kendisi hariç) `2ⁿ − 1`,\n- r elemanlı alt küme sayısı `C(n, r)` olur (kombinasyon konusunda ayrıntılı göreceksin).\n\nKoşullu alt kümelerde belirli elemanları kenara ayırmak işe yarar. Belirli k elemanın **bulunduğu** ya da **bulunmadığı** alt küme sayısı `2ⁿ⁻ᵏ` olur; çünkü kararı verilmiş elemanlar için seçim kalmaz. \"En az bir\" içeren sorularda tümleyenden git: Tüm alt kümelerden hiç içermeyenleri çıkar.\n\nÖrneğin A = {a, b, c, d, e} kümesinin 2⁵ = 32 alt kümesi vardır. Bunlardan a'yı içerip b'yi içermeyenlerin sayısı 2³ = 8 olur."
    },
    {
      h: "Küme işlemleri",
      body: "E evrensel küme olmak üzere dört temel işlem vardır:\n\n| İşlem | Gösterim | Elemanları |\n| --- | --- | --- |\n| Birleşim | A ∪ B | A'da **veya** B'de olanlar |\n| Kesişim | A ∩ B | A'da **ve** B'de olanlar |\n| Fark | A − B | A'da olup B'de olmayanlar |\n| Tümleme | A' | E'de olup A'da olmayanlar |\n\nKesişimi boş olan kümelere **ayrık kümeler** denir. Eleman sayıları arasındaki temel bağıntı şudur:\n\n`s(A ∪ B) = s(A) + s(B) − s(A ∩ B)`\n\nKesişimdeki elemanlar hem s(A) hem de s(B) içinde sayıldığı için bir kez çıkarılır. Ayrıca `s(A − B) = s(A) − s(A ∩ B)` ve `s(A') = s(E) − s(A)` olur. De Morgan kuralları tümleyeni dağıtır: `(A ∪ B)' = A' ∩ B'` ve `(A ∩ B)' = A' ∪ B'`.\n\nÜç küme için: `s(A ∪ B ∪ C) = s(A) + s(B) + s(C) − s(A ∩ B) − s(A ∩ C) − s(B ∩ C) + s(A ∩ B ∩ C)`"
    },
    {
      h: "Venn şeması ile küme problemleri",
      body: "Günlük hayattaki anket ve tercih verileri çoğu zaman iki ya da üç kümenin ilişkisi olarak sorulur. Çözümde Venn şemasını **en içten, yani kesişimden başlayarak** doldurmak hatayı önler.\n\nÖrneğin 40 kişilik bir sınıfta 25 öğrenci basketbol, 18 öğrenci voleybol oynuyor; 7 öğrenci iki sporu da yapıyor. Önce kesişime 7 yazılır. Yalnız basketbol oynayanlar 25 − 7 = 18, yalnız voleybol oynayanlar 18 − 7 = 11 kişidir. En az bir spor yapanlar 18 + 7 + 11 = 36 kişi, hiçbirini yapmayanlar 40 − 36 = 4 kişidir.\n\nSoru köklerindeki ifadeleri doğru çevir:\n\n- \"En az biri\" → birleşim\n- \"İkisi de\" → kesişim\n- \"Yalnız A\" → A − B\n- \"Hiçbiri\" → (A ∪ B)'\n- \"En çok biri\" → kesişimin dışında kalan herkes\n\n> TYT'de nasıl sorulur? Genellikle bir anket metni ya da tablo verilir; senden hem yalnız bir gruba ait olanları hem de hiçbir gruba girmeyenleri bulman istenir. Toplam kişi sayısının evrensel küme olduğunu unutma."
    }
  ],
  keyPoints: [
    "s({∅}) = 1; ∅ her kümenin alt kümesidir.",
    "n elemanlı kümenin alt küme sayısı 2ⁿ, öz alt küme sayısı 2ⁿ − 1'dir.",
    "Belirli k eleman bulunsun ya da bulunmasın: 2ⁿ⁻ᵏ alt küme.",
    "s(A ∪ B) = s(A) + s(B) − s(A ∩ B)",
    "s(A − B) = s(A) − s(A ∩ B) ve s(A') = s(E) − s(A)",
    "De Morgan: (A ∪ B)' = A' ∩ B' ve (A ∩ B)' = A' ∪ B'",
    "Venn şeması kesişimden başlanarak doldurulur."
  ],
  pitfalls: [
    "{∅} kümesini boş küme sanmak; bu küme bir elemanlıdır.",
    "Öz alt küme sayısında boş kümeyi de çıkarmak; yalnızca kümenin kendisi çıkarılır.",
    "s(A ∪ B) hesaplarken kesişimi iki kez saymak.",
    "\"Yalnız A\" yerine s(A)'yı kullanmak; s(A), kesişimdeki elemanları da içerir.",
    "\"En az bir\" sorularında durumları tek tek sayarken bazılarını atlamak; tümleyenden gitmek daha güvenlidir."
  ],
  examples: [
    {
      q: "A = {a, b, c, d, e} kümesinin alt kümelerinden kaç tanesinde en az bir sesli harf bulunur?",
      a: "Kümenin tüm alt kümelerinin sayısı 2⁵ = 32'dir.\n\nHiç sesli harf içermeyen alt kümeler, yalnızca {b, c, d} kümesinin alt kümeleridir: 2³ = 8.\n\nEn az bir sesli harf içerenler: `32 − 8 = 24`"
    },
    {
      q: "Bir dil kursundaki her öğrenci İngilizce ya da Almanca derslerinden en az birine kayıtlıdır. İngilizceye 20, Almancaya 12 öğrenci kayıtlıdır ve 5 öğrenci iki derse birden kayıtlıdır. Kursta kaç öğrenci vardır ve kaç öğrenci yalnız bir derse kayıtlıdır?",
      a: "Her öğrenci en az bir derse kayıtlı olduğu için kurs mevcudu birleşimin eleman sayısıdır:\n\n`s(İ ∪ A) = 20 + 12 − 5 = 27`\n\nYalnız bir derse kayıtlı olanlar, iki derse kayıtlı olanların dışında kalanlardır: 27 − 5 = 22.\n\nKontrol: Yalnız İngilizce 15, yalnız Almanca 7 kişi; toplam 22."
    }
  ],
  quiz: [
    {
      q: "A = {1, 2, 3, 4, 5, 6} kümesinin alt kümelerinden kaç tanesinde 1 bulunur ama 2 bulunmaz?",
      choices: ["8", "16", "32", "4", "12"],
      answer: 1,
      why: "1 ve 2 için karar verilmiştir; kalan 4 elemanın her biri alt kümede olabilir ya da olmayabilir: 2⁴ = 16."
    },
    {
      q: "s(A) = 12, s(B) = 9 ve s(A ∪ B) = 17 olduğuna göre s(A − B) kaçtır?",
      choices: ["4", "5", "6", "8", "9"],
      answer: 3,
      why: "s(A ∩ B) = 12 + 9 − 17 = 4. s(A − B) = s(A) − s(A ∩ B) = 12 − 4 = 8."
    },
    {
      q: "Bir okulun 9. sınıflarında yapılan ankete katılan 60 öğrenciden 34'ü kitap kulübüne, 28'i satranç kulübüne üye olduğunu; 10'u ise iki kulübe de üye olmadığını belirtmiştir. Her iki kulübe de üye olan öğrenci sayısı kaçtır?",
      choices: ["12", "10", "14", "16", "8"],
      answer: 0,
      why: "En az bir kulübe üye olanlar 60 − 10 = 50 kişidir. 50 = 34 + 28 − x eşitliğinden x = 12 bulunur."
    },
    {
      q: "Bir kafeye gelen 50 müşteriden 30'u çay, 22'si kahve içmiştir. Yalnızca çay içen müşteri sayısı 20'dir. Buna göre bu iki içecekten hiçbirini içmeyen kaç müşteri vardır?",
      choices: ["4", "6", "10", "12", "8"],
      answer: 4,
      why: "Hem çay hem kahve içenler 30 − 20 = 10 kişidir. Yalnız kahve içenler 22 − 10 = 12 kişidir. En az birini içenler 20 + 10 + 12 = 42 olduğundan hiçbirini içmeyenler 50 − 42 = 8 kişidir."
    },
    {
      q: "Aşağıdakilerden hangisi doğrudur?",
      choices: ["∅ ∈ {1, 2} ifadesi doğrudur.", "{∅} kümesi boş kümedir.", "Boş küme her kümenin alt kümesidir.", "Bir kümenin öz alt küme sayısı, alt küme sayısına eşittir.", "{0} kümesinin eleman sayısı 0'dır."],
      answer: 2,
      why: "Boş kümenin hiç elemanı olmadığı için \"her elemanı A'dadır\" koşulu kendiliğinden sağlanır; bu yüzden ∅ her kümenin alt kümesidir. {∅} ve {0} kümeleri birer elemanlıdır; ∅, {1, 2} kümesinin elemanı değildir; öz alt küme sayısı alt küme sayısından 1 eksiktir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Kümeler",
      subtitle: "Gösterimden Venn şemasına",
      say: "Merhaba! Bu derste kümeleri, yani iyi tanımlanmış nesne topluluklarını konuşacağız. Gösterim biçimlerinden alt küme sayısına, oradan da TYT'nin sevdiği anket tipi Venn şeması sorularına adım adım ilerleyeceğiz."
    },
    {
      type: "bullets",
      title: "Kümeyi gösterme yolları",
      items: ["Liste: A = {2, 4, 6, 8}", "Ortak özellik: 10'dan küçük pozitif çiftler", "Venn şeması: kapalı eğri içinde noktalar", "{∅} boş küme değil, bir elemanlı"],
      say: "Bir kümeyi üç yolla gösterebiliriz: elemanları süslü parantez içinde sıralayarak, ortak özelliklerini yazarak ya da Venn şemasıyla. Bir uyarı: İçinde boş küme sembolü bulunan küme boş değildir, tam bir elemanı vardır."
    },
    {
      type: "formula",
      title: "Alt küme sayısı",
      formula: "n elemanlı küme → 2ⁿ alt küme",
      note: "Öz alt küme: 2ⁿ − 1; k elemanın durumu belliyse: 2ⁿ⁻ᵏ",
      say: "n elemanlı bir kümenin iki üzeri n tane alt kümesi vardır. Kümenin kendisini çıkarırsak öz alt küme sayısını buluruz. Bazı elemanların bulunması ya da bulunmaması isteniyorsa o elemanları kenara ayırır, kalan elemanlarla iki üzeri hesap yaparız."
    },
    {
      type: "compare",
      title: "Birleşim ve kesişim",
      left: { label: "Birleşim (veya)", items: ["A'da ya da B'de olanlar", "\"En az biri\" ifadesi"] },
      right: { label: "Kesişim (ve)", items: ["Hem A'da hem B'de olanlar", "\"İkisi de\" ifadesi"] },
      say: "Birleşim, iki kümeden en az birinde bulunan elemanlardır; soruda en az biri ifadesini gördüğünde birleşimi düşün. Kesişim ise iki kümede birden bulunan elemanlardır; ikisi de ifadesi kesişimi anlatır."
    },
    {
      type: "formula",
      title: "Eleman sayısı bağıntısı",
      formula: "s(A ∪ B) = s(A) + s(B) − s(A ∩ B)",
      note: "Kesişim iki kez sayılmasın diye bir kez çıkarılır.",
      say: "Birleşimin eleman sayısını bulmak için iki kümenin eleman sayılarını toplar, kesişimin eleman sayısını bir kez çıkarırız. Çünkü toplarken kesişimdeki elemanları iki kez saymış oluruz. Üç kümede ise üçlü kesişim en sonda geri eklenir."
    },
    {
      type: "example",
      title: "Anket sorusu",
      q: "40 öğrenci: 25 basketbol, 18 voleybol, 7 ikisi de. Hiçbirini oynamayan kaç kişi?",
      a: "25 + 18 − 7 = 36 → 40 − 36 = 4 kişi",
      say: "Önce kesişime yediyi yazıyoruz. En az bir spor yapanlar yirmi beş artı on sekiz eksi yedi, yani otuz altı kişi. Sınıf kırk kişi olduğuna göre hiçbir spor yapmayan dört öğrenci var."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Alt küme sayısı 2ⁿ", "s(A ∪ B) = s(A) + s(B) − s(A ∩ B)", "De Morgan: (A ∪ B)' = A' ∩ B'", "Venn şeması kesişimden doldurulur"],
      say: "Özetleyelim: Alt küme sayısı iki üzeri n'dir. Birleşimde kesişim bir kez çıkarılır. Tümleyen alınırken birleşim kesişime, kesişim birleşime döner. Venn şemasını hep ortadan başlayarak doldur. Şimdi mini teste geçebilirsin!"
    }
  ]
});

TYT.topic({
  unit: "mat-veri-u1",
  id: "mat-mantik",
  title: "Mantık: Önermeler, Bağlaçlar ve Niceleyiciler",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Önermeleri; değil, ve, veya, ise, ancak ve ancak bağlaçlarını, doğruluk tablolarını, önemli denklikleri ve her, bazı niceleyicilerinin olumsuzunu öğreneceksin.",
  goals: [
    "Bir ifadenin önerme olup olmadığını ayırt eder ve doğruluk değerini belirler.",
    "Bağlaçlarla kurulan bileşik önermelerin doğruluk değerini doğruluk tablosuyla hesaplar.",
    "Koşullu önermenin karşıtı, tersi ve karşıt tersi arasındaki denklikleri yorumlar.",
    "Niceleyici içeren önermelerin değilini doğru biçimde ifade eder."
  ],
  sections: [
    {
      h: "Önerme ve değil",
      body: "**Önerme**, doğru ya da yanlış olduğu kesin olarak söylenebilen, hüküm bildiren ifadedir. Doğru önermenin doğruluk değeri 1 (D), yanlış önermeninki 0 (Y) ile gösterilir. Önermeler p, q, r gibi küçük harflerle adlandırılır.\n\n- \"Ankara, Türkiye'nin başkentidir.\" → doğru önerme (1)\n- \"7 bir çift sayıdır.\" → yanlış önerme (0)\n- \"Saat kaç?\", \"Kapıyı kapat!\", \"Bu şarkı çok güzel.\" → önerme değildir (soru, emir, kişisel görüş).\n\n\"x + 3 = 5\" gibi doğruluğu değişkene bağlı ifadelere **açık önerme** denir; x = 2 için doğru, diğer değerler için yanlıştır.\n\nBir önermenin **değili (olumsuzu)** p' ya da ~p ile gösterilir ve doğruluk değerini tersine çevirir. Değilin değili önermenin kendisidir: `(p')' ≡ p`. Doğruluk değerleri her durumda aynı olan önermelere **denk önermeler** denir ve ≡ ile gösterilir."
    },
    {
      h: "Bağlaçlar ve doğruluk tablosu",
      body: "İki önerme bağlaçlarla birleştirilerek **bileşik önerme** kurulur. Tabloyu ezberlemek yerine her bağlacın farklı sonuç verdiği tek durumu bilmen yeterlidir:\n\n| p | q | p ∧ q | p ∨ q | p ⇒ q | p ⇔ q |\n| --- | --- | --- | --- | --- | --- |\n| 1 | 1 | 1 | 1 | 1 | 1 |\n| 1 | 0 | 0 | 1 | 0 | 0 |\n| 0 | 1 | 0 | 1 | 1 | 0 |\n| 0 | 0 | 0 | 0 | 1 | 1 |\n\n- **ve (∧):** Yalnızca ikisi de doğruysa doğrudur.\n- **veya (∨):** Yalnızca ikisi de yanlışsa yanlıştır.\n- **ise (⇒):** Yalnızca 1 ⇒ 0 durumunda yanlıştır. Öncül yanlışsa (0 ⇒ q) önerme her zaman doğrudur.\n- **ancak ve ancak (⇔):** İki önermenin doğruluk değerleri aynıysa doğrudur.\n\nn tane önerme içeren bir bileşik önermenin doğruluk tablosunda `2ⁿ` satır bulunur. Her durumda doğru olan önermeye **totoloji** (ör. p ∨ p'), her durumda yanlış olana **çelişki** (ör. p ∧ p') denir."
    },
    {
      h: "Önemli denklikler",
      body: "Bileşik önermeleri sadeleştirmek için şu denklikler kullanılır:\n\n- `p ⇒ q ≡ p' ∨ q`\n- De Morgan: `(p ∧ q)' ≡ p' ∨ q'` ve `(p ∨ q)' ≡ p' ∧ q'`\n- Koşullunun değili: `(p ⇒ q)' ≡ p ∧ q'`\n- `p ∨ 1 ≡ 1`, `p ∧ 0 ≡ 0`, `p ∧ 1 ≡ p`, `p ∨ 0 ≡ p`\n\np ⇒ q koşullu önermesinden üç önerme türetilir: **karşıtı** q ⇒ p, **tersi** p' ⇒ q', **karşıt tersi** q' ⇒ p'. Yalnızca karşıt ters, önermenin kendisine denktir: `p ⇒ q ≡ q' ⇒ p'`.\n\n\"Yağmur yağarsa yer ıslanır.\" önermesine denk olan önerme \"Yer ıslanmamışsa yağmur yağmamıştır.\" önermesidir. \"Yer ıslaksa yağmur yağmıştır.\" önermesi denk değildir; çünkü yeri başka bir şey de ıslatmış olabilir."
    },
    {
      h: "Niceleyiciler",
      body: "Açık önermeleri genellemek için iki niceleyici kullanılır:\n\n- **Evrensel niceleyici ∀:** \"her\", \"bütün\". `∀x ∈ ℝ, x² ≥ 0` önermesi doğrudur.\n- **Varlıksal niceleyici ∃:** \"bazı\", \"en az bir\". `∃x ∈ ℝ, x² < 0` önermesi yanlıştır.\n\nNiceleyicili bir önermenin değili alınırken niceleyici değişir ve önerme olumsuzlanır:\n\n`(∀x, p(x))' ≡ ∃x, p'(x)` ve `(∃x, p(x))' ≡ ∀x, p'(x)`\n\n\"Her öğrenci sınava girdi.\" önermesinin değili \"Sınava girmeyen en az bir öğrenci vardır.\" önermesidir; \"Hiçbir öğrenci sınava girmedi.\" değildir. Bir \"her\" önermesini çürütmek için tek bir karşı örnek yeter.\n\n> Maarif bağlantısı: 9. sınıfta mantık bağlaçları ve niceleyiciler, algoritmaların karar yapılarıyla birlikte ele alınır. \"Yaş 18'den büyük **ve** kimlik doğrulanmışsa\" gibi bir koşul, ve bağlacının günlük teknolojideki karşılığıdır."
    }
  ],
  keyPoints: [
    "Önerme kesin hüküm bildirir; soru, emir ve kişisel görüş önerme değildir.",
    "∧ yalnızca iki önerme de doğruyken doğru; ∨ yalnızca ikisi de yanlışken yanlıştır.",
    "⇒ yalnızca 1 ⇒ 0 durumunda yanlış; ⇔ doğruluk değerleri aynıysa doğrudur.",
    "p ⇒ q ≡ p' ∨ q ve (p ⇒ q)' ≡ p ∧ q'",
    "p ⇒ q ≡ q' ⇒ p' (karşıt ters denktir; karşıt ve ters denk değildir).",
    "De Morgan: (p ∧ q)' ≡ p' ∨ q' ve (p ∨ q)' ≡ p' ∧ q'",
    "(∀x, p(x))' ≡ ∃x, p'(x) ve (∃x, p(x))' ≡ ∀x, p'(x)",
    "n önermeli doğruluk tablosu 2ⁿ satırdır."
  ],
  pitfalls: [
    "Koşullu önermenin karşıtını (q ⇒ p) önermenin kendisine denk sanmak.",
    "\"Her\" önermesinin değilini \"hiçbiri\" diye kurmak; doğrusu \"en az biri değil\" biçimindedir.",
    "Öncülü yanlış olan koşullu önermeyi (0 ⇒ q) yanlış saymak; bu önerme her zaman doğrudur.",
    "De Morgan uygularken bağlacı çevirmeyi unutmak, yani (p ∧ q)' yerine p' ∧ q' yazmak.",
    "Kişisel görüş bildiren cümleleri önerme kabul etmek."
  ],
  examples: [
    {
      q: "(p ⇒ q) ∧ p önermesi doğru olduğuna göre q önermesinin doğruluk değeri nedir?",
      a: "Ve bağlacıyla kurulan önerme doğruysa iki parçası da doğrudur: p ≡ 1 ve (p ⇒ q) ≡ 1.\n\np doğruyken p ⇒ q önermesinin doğru olabilmesi için q da doğru olmalıdır; çünkü 1 ⇒ 0 yanlıştır.\n\nSonuç: `q ≡ 1`"
    },
    {
      q: "(p ∨ q)' ∨ q önermesini en sade biçimde yazınız.",
      a: "De Morgan kuralıyla `(p ∨ q)' ≡ p' ∧ q'` olur. Önerme `(p' ∧ q') ∨ q` hâline gelir.\n\nVeya bağlacını dağıtalım: `(p' ∨ q) ∧ (q' ∨ q)`.\n\nq' ∨ q her zaman doğrudur (1). Bu yüzden ifade `p' ∨ q` olur. Bu da `p ⇒ q` önermesine denktir."
    }
  ],
  quiz: [
    {
      q: "p ≡ 1, q ≡ 0 ve r ≡ 1 olduğuna göre aşağıdaki önermelerden hangisinin doğruluk değeri 0'dır?",
      choices: ["p ∨ q", "q ⇒ r", "(p ∧ r) ⇒ q", "q' ∧ r", "p ⇔ r"],
      answer: 2,
      why: "p ∧ r ≡ 1 ve q ≡ 0 olduğundan (p ∧ r) ⇒ q ≡ 1 ⇒ 0 ≡ 0 olur. Diğerleri: p ∨ q ≡ 1, q ⇒ r ≡ 0 ⇒ 1 ≡ 1, q' ∧ r ≡ 1 ∧ 1 ≡ 1, p ⇔ r ≡ 1."
    },
    {
      q: "p ⇒ q önermesinin değili aşağıdakilerden hangisine denktir?",
      choices: ["p ∧ q'", "p' ∨ q", "p' ⇒ q'", "q ⇒ p", "p' ∧ q"],
      answer: 0,
      why: "p ⇒ q ≡ p' ∨ q olduğundan De Morgan kuralıyla (p' ∨ q)' ≡ p ∧ q' bulunur. Koşullu önerme yalnızca p doğru, q yanlışken yanlıştır."
    },
    {
      q: "Bir okul müdürü dönem sonunda \"Bu dönem her öğrenci en az bir kulübe katıldı.\" diyor. Bu önermenin değili aşağıdakilerden hangisidir?",
      choices: ["Hiçbir öğrenci kulübe katılmadı.", "Bazı öğrenciler en az bir kulübe katıldı.", "Her öğrenci en çok bir kulübe katıldı.", "Bütün öğrenciler birden fazla kulübe katıldı.", "Hiçbir kulübe katılmayan en az bir öğrenci vardır."],
      answer: 4,
      why: "\"Her\" niceleyicisi \"en az bir\" olur ve önerme olumsuzlanır: \"Hiçbir kulübe katılmayan en az bir öğrenci vardır.\" \"Hiçbir öğrenci kulübe katılmadı.\" ifadesi bu önermenin değili değildir; çok daha güçlü bir iddiadır."
    },
    {
      q: "Bir mobil uygulamada şu kural vardır: \"Kullanıcı şifresini üç kez yanlış girerse hesabı kilitlenir.\" Aşağıdaki durumlardan hangisi bu kuralın ihlal edildiğini gösterir?",
      choices: ["Şifre üç kez yanlış girildi ve hesap kilitlendi.", "Şifre üç kez yanlış girildi ama hesap kilitlenmedi.", "Şifre doğru girildi ve hesap kilitlenmedi.", "Şifre bir kez yanlış girildi ve hesap kilitlendi.", "Şifre hiç girilmedi ve hesap kilitlenmedi."],
      answer: 1,
      why: "Kural p ⇒ q biçimindedir (p: şifre üç kez yanlış girildi, q: hesap kilitlendi). Koşullu önerme yalnızca p doğru, q yanlışken yanlış olur. Öncül yanlışken hesabın kilitlenmesi ya da kilitlenmemesi kuralı ihlal etmez."
    },
    {
      q: "\"Hava yağmurlu ise maç ertelenir.\" önermesine denk olan önerme aşağıdakilerden hangisidir?",
      choices: ["Maç ertelenirse hava yağmurludur.", "Hava yağmurlu değilse maç ertelenmez.", "Hava yağmurludur ve maç ertelenir.", "Maç ertelenmezse hava yağmurlu değildir.", "Hava yağmurludur ancak ve ancak maç ertelenir."],
      answer: 3,
      why: "p ⇒ q önermesi karşıt tersine (q' ⇒ p') denktir: \"Maç ertelenmezse hava yağmurlu değildir.\" İlk seçenek karşıt, ikinci seçenek terstir; ikisi de denk değildir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Mantık",
      subtitle: "Önermeler, bağlaçlar, niceleyiciler",
      say: "Merhaba! Bu derste matematiğin dili olan mantığı konuşacağız. Önermeyi tanıyacak, bağlaçların doğruluk tablosunu kuracak ve her ile bazı sözcüklerinin olumsuzunu doğru yazmayı öğreneceğiz. Bu araçlar algoritma sorularında da karşına çıkacak."
    },
    {
      type: "bullets",
      title: "Önerme mi, değil mi?",
      items: ["Kesin hüküm → önerme", "Soru, emir, görüş → önerme değil", "Değişkene bağlıysa açık önerme", "Değilin değili kendisi"],
      say: "Doğru ya da yanlış olduğu kesin söylenebilen her hüküm bir önermedir. Soru cümleleri, emirler ve kişisel görüşler önerme değildir. Doğruluğu bir değişkene bağlı olan ifadelere ise açık önerme denir."
    },
    {
      type: "compare",
      title: "Ve ile veya",
      left: { label: "ve", items: ["Yalnız ikisi de doğruysa doğru", "Bir yanlış sonucu bozar"] },
      right: { label: "veya", items: ["Yalnız ikisi de yanlışsa yanlış", "Bir doğru yeter"] },
      say: "Ve bağlacı titizdir; iki önerme de doğru olmadıkça sonuç doğru olmaz. Veya bağlacı ise cömerttir; önermelerden birinin doğru olması yeterlidir, yalnızca ikisi de yanlışken yanlış olur."
    },
    {
      type: "formula",
      title: "Koşullu önerme",
      formula: "p ⇒ q ≡ p' ∨ q",
      note: "Tek yanlış durum: 1 ⇒ 0",
      say: "Koşullu önerme yalnızca doğrudan yanlışa gidildiğinde yanlıştır. Öncül yanlışsa sonuç ne olursa olsun önerme doğrudur. Bu yüzden p ise q önermesi, p değil veya q önermesine denktir."
    },
    {
      type: "bullets",
      title: "Karşıt ters denktir",
      items: ["Karşıt: q ⇒ p (denk değil)", "Ters: p' ⇒ q' (denk değil)", "Karşıt ters: q' ⇒ p' (denk)", "Yer ıslanmadıysa yağmur yağmamıştır"],
      say: "Bir koşullu önermenin yalnızca karşıt tersi kendisine denktir. Yağmur yağarsa yer ıslanır diyorsak, yer ıslanmadıysa yağmur yağmamıştır diyebiliriz. Ama yer ıslaksa yağmur yağmıştır diyemeyiz; çünkü yeri bir hortum da ıslatmış olabilir."
    },
    {
      type: "example",
      title: "Niceleyicinin değili",
      q: "\"Her öğrenci sınava girdi.\" önermesinin değili nedir?",
      a: "Sınava girmeyen en az bir öğrenci vardır.",
      say: "Her sözcüğü olumsuzlanırken en az bir olur ve önerme de olumsuzlanır. Yani doğru cevap: Sınava girmeyen en az bir öğrenci vardır. Hiçbir öğrenci sınava girmedi demek ise yanlış olur."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["∧: yalnız 1 ve 1 iken doğru", "∨: yalnız 0 ve 0 iken yanlış", "⇒: yalnız 1 ⇒ 0 yanlış", "Her → en az biri değil"],
      say: "Özetleyelim: Ve bağlacı yalnızca iki doğruyla doğrudur, veya bağlacı yalnızca iki yanlışla yanlıştır. Koşullu önerme yalnızca doğrudan yanlışa giderken yanlıştır. Niceleyicinin değilinde her, en az bire dönüşür. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "mat-veri-u2",
  id: "mat-algoritma-akis-semasi",
  title: "Algoritma ve Akış Şemaları",
  minutes: 40,
  level: 2,
  freq: 2,
  summary: "Algoritmanın özelliklerini, akış şeması sembollerini, karar ve döngü yapılarını ve bir algoritmanın çıktısını adım adım iz sürerek bulmayı öğreneceksin.",
  goals: [
    "Bir problemin çözümü için sıralı, açık ve sonlu adımlardan oluşan bir algoritma tasarlar.",
    "Akış şemasındaki sembolleri ve atama ifadelerini yorumlar.",
    "Karar ve döngü yapılarında mantık bağlaçlarının rolünü çözümler.",
    "Değişken tablosu tutarak algoritmanın çıktısını ve döngü sayısını hesaplar."
  ],
  sections: [
    {
      h: "Algoritma nedir?",
      body: "**Algoritma**, bir problemi çözmek ya da bir işi yapmak için izlenecek adımların sıralı ve açık bir listesidir. Navigasyon uygulamasının rota bulması, bir bankamatikten para çekme işlemi ya da bir yemek tarifi birer algoritmadır.\n\nİyi bir algoritmanın özellikleri:\n\n- **Başlangıcı ve bitişi** bellidir.\n- Her adım **açık ve tek anlamlıdır**; \"biraz tuz ekle\" gibi belirsiz adım içermez.\n- **Sonlu** sayıda adımda biter.\n- Genellikle bir **girdi** alır ve bir **çıktı** üretir.\n- Adımların **sırası** önemlidir; sıra değişirse sonuç da değişebilir.\n\nAlgoritmalar üç biçimde ifade edilir: numaralı sözel adımlar, programlama diline yakın **sözde kod** ve görsel **akış şeması**. Aynı problem için birden fazla doğru algoritma yazılabilir; daha az adımla sonuca ulaşan algoritma daha verimlidir."
    },
    {
      h: "Akış şeması ve atama",
      body: "Akış şemasında her şeklin bir anlamı vardır:\n\n| Şekil | Anlamı |\n| --- | --- |\n| Elips (oval) | Başla / Bitir |\n| Paralelkenar | Girdi ya da çıktı (oku, yaz) |\n| Dikdörtgen | İşlem, atama |\n| Eşkenar dörtgen | Karar (koşul sorgusu) |\n| Ok | Akışın yönü |\n\nKarar kutusundan iki yol çıkar: Koşul doğruysa \"Evet\", yanlışsa \"Hayır\" yolu izlenir.\n\nAlgoritmada `S ← S + i` (bazı kaynaklarda S = S + i) yazımı bir **atamadır**: \"S'nin eski değerine i'yi ekle, sonucu yeniden S'ye yaz\" demektir. Bunu matematikteki eşitlikle karıştırma; S = S + i bir denklem olsaydı i = 0 olurdu. Atamada önce sağ taraf hesaplanır, sonra sonuç soldaki değişkene yazılır."
    },
    {
      h: "Karar ve döngü yapıları",
      body: "**Karar yapısı** \"Eğer koşul doğruysa şunu yap, değilse bunu yap\" biçimindedir. Koşullar mantık bağlaçlarıyla birleşebilir: \"x > 0 **ve** x çift ise\" koşulu yalnızca iki şart birden sağlanınca doğrudur; **veya** ile kurulan koşul için şartlardan birinin sağlanması yeter.\n\n**Döngü yapısı** bir adım grubunu tekrar ettirir. Döngülerde üç tür değişken sık görülür:\n\n- **Sayaç:** `i ← i + 1` (kaç tur döndüğünü sayar)\n- **Toplayıcı:** `T ← T + x` (başlangıç değeri 0)\n- **Çarpıcı:** `Ç ← Ç · x` (başlangıç değeri 1)\n\nDöngüden çıkış koşulu hiç sağlanamıyorsa algoritma bitmez; buna **sonsuz döngü** denir ve algoritmanın sonlu olma özelliğini bozar."
    },
    {
      h: "Çıktıyı bulma: iz sürme",
      body: "Bir algoritmanın çıktısını bulmanın en güvenli yolu, her turda değişkenlerin değerini bir tabloya yazmaktır. Şu algoritmayı inceleyelim:\n\n1. Başla.\n2. S ← 0, i ← 1\n3. S ← S + i\n4. i ← i + 2\n5. i ≤ 9 ise 3. adıma dön.\n6. S'yi yaz ve bitir.\n\n| Tur | S | i |\n| --- | --- | --- |\n| 1 | 1 | 3 |\n| 2 | 4 | 5 |\n| 3 | 9 | 7 |\n| 4 | 16 | 9 |\n| 5 | 25 | 11 |\n\nBeşinci turdan sonra i = 11 olduğu için koşul bozulur ve çıktı **25** olur. Algoritma ilk beş tek sayıyı toplamıştır: 1 + 3 + 5 + 7 + 9 = 25.\n\n> TYT'de nasıl sorulur? Akış şeması metinle ya da şekille verilir; senden çıktıyı, döngünün kaç kez çalıştığını ya da istenen çıktıyı veren girdiyi bulman istenir. Koşul kontrolünün işlemden önce mi sonra mı yapıldığına dikkat et."
    }
  ],
  keyPoints: [
    "Algoritma; başlangıcı ve bitişi belli, açık, sıralı ve sonlu adımlardan oluşur.",
    "Akış şeması: oval başla/bitir, paralelkenar girdi/çıktı, dikdörtgen işlem, eşkenar dörtgen karar.",
    "S ← S + i bir atamadır; önce sağ taraf hesaplanır.",
    "Toplayıcının başlangıç değeri 0, çarpıcınınki 1 alınır.",
    "\"ve\" ile kurulan koşulda iki şart da, \"veya\" ile kurulanda en az biri sağlanmalıdır.",
    "Çıktı, değişken tablosu tutularak tur tur izlenir.",
    "Girdi soruluyorsa ters işlemler sondan başa doğru uygulanır."
  ],
  pitfalls: [
    "Atama ifadesini (S = S + i) denklem gibi çözmeye çalışmak.",
    "Döngüden çıkış koşulunu her turda kontrol etmeyip bir tur fazla ya da eksik saymak.",
    "Değişkenlerin güncellenme sırasını değiştirmek; aynı adımlar farklı sırayla farklı sonuç verir.",
    "Koşul ifadelerindeki \"ve\" ile \"veya\" bağlaçlarını karıştırmak."
  ],
  examples: [
    {
      q: "Aşağıdaki algoritmanın çıktısını bulunuz.\n\n1. Başla.\n2. n ← 4728, T ← 0\n3. T ← T + (n'nin birler basamağı)\n4. n ← (n'nin 10'a bölümündeki bölüm)\n5. n > 0 ise 3. adıma dön.\n6. T'yi yaz ve bitir.",
      a: "Değişkenleri tur tur izleyelim:\n\n| Tur | T | n |\n| --- | --- | --- |\n| 1 | 8 | 472 |\n| 2 | 10 | 47 |\n| 3 | 17 | 4 |\n| 4 | 21 | 0 |\n\nDördüncü turda n = 0 olduğu için döngü biter ve çıktı **21** olur. Algoritma, sayının rakamları toplamını hesaplamaktadır: 4 + 7 + 2 + 8 = 21."
    },
    {
      q: "Aşağıdaki algoritmanın çıktısı 21 olduğuna göre girilen sayı kaçtır?\n\n1. Başla.\n2. x'i oku.\n3. x ← 3·x − 4\n4. x ← x + 10\n5. x'i yaz ve bitir.",
      a: "Tersten gidelim. Son işlemden önce x = 21 − 10 = 11'dir.\n\n3·x − 4 = 11 ise 3·x = 15 ve x = 5 olur.\n\nGirdi **5**'tir. Kontrol: 3 · 5 − 4 = 11 ve 11 + 10 = 21."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki algoritma çalıştırıldığında a ve b'nin son değerleri sırasıyla ne olur?\n\n1. Başla.\n2. a ← 2, b ← 5\n3. a ← a + b\n4. b ← a − b\n5. a ← a − b\n6. a ve b'yi yaz, bitir.",
      choices: ["2 ve 5", "7 ve 2", "7 ve 5", "5 ve 2", "5 ve 7"],
      answer: 3,
      why: "Üçüncü adımda a = 7, dördüncü adımda b = 7 − 5 = 2, beşinci adımda a = 7 − 2 = 5 olur. Algoritma, geçici bir değişken kullanmadan a ile b'nin değerlerini yer değiştirmiştir."
    },
    {
      q: "Aşağıdaki algoritmanın çıktısı kaçtır?\n\n1. Başla.\n2. n ← 100, k ← 0\n3. n ← n − 7\n4. k ← k + 1\n5. n > 0 ise 3. adıma dön.\n6. k'yi yaz, bitir.",
      choices: ["14", "15", "13", "16", "12"],
      answer: 1,
      why: "Her turda n, 7 azalır ve k, 1 artar. 14 tur sonunda n = 100 − 98 = 2 olur; 2 > 0 olduğundan döngü sürer. 15. turda n = −5 olur ve koşul bozulur. Çıktı k = 15'tir."
    },
    {
      q: "Bir kargo şirketinin ücret algoritması şöyledir:\n\n1. Paketin ağırlığını (tam sayı, kg) w olarak oku.\n2. w ≤ 2 ise ücret ← 60; değilse ücret ← 60 + 15·(w − 2)\n3. Adres şehir dışı ise ücret ← ücret + 25\n4. Ücreti yaz.\n\nŞehir dışına gönderilecek 6 kg'lık bir paketin ücreti kaç TL'dir?",
      choices: ["120", "135", "145", "160", "130"],
      answer: 2,
      why: "w = 6 > 2 olduğundan ücret 60 + 15 · 4 = 120 TL olur. Şehir dışı koşulu sağlandığı için 25 TL eklenir: 120 + 25 = 145 TL."
    },
    {
      q: "Bir okulun yemekhane turnikesi şu algoritmayla çalışır: \"Kart bakiyesi en az 40 TL **ve** saat 11.30 ile 14.00 arasında ise geçişe izin ver; değilse 'Geçiş yok' yaz.\" Aşağıdaki durumların hangisinde geçişe izin verilir?",
      choices: ["Bakiye 45 TL, saat 12.15", "Bakiye 38 TL, saat 12.00", "Bakiye 60 TL, saat 14.20", "Bakiye 40 TL, saat 11.10", "Bakiye 25 TL, saat 13.00"],
      answer: 0,
      why: "Ve bağlacıyla kurulan koşulda iki şart birlikte sağlanmalıdır. Yalnızca 45 TL bakiye ve 12.15 saati iki şartı da karşılar. Diğer seçeneklerde ya bakiye 40 TL'nin altındadır ya da saat aralığın dışındadır."
    },
    {
      q: "Aşağıdaki algoritmanın çıktısı kaçtır?\n\n1. Başla.\n2. x ← 6, s ← 0\n3. x çift ise x ← x ÷ 2; tek ise x ← 3·x + 1\n4. s ← s + 1\n5. x ≠ 1 ise 3. adıma dön.\n6. s'yi yaz, bitir.",
      choices: ["5", "6", "7", "9", "8"],
      answer: 4,
      why: "x değerleri sırasıyla 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1 olur. Her geçişte s bir artar ve toplam 8 geçiş vardır. x = 1 olunca döngü biter; çıktı 8'dir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Algoritma ve Akış Şemaları",
      subtitle: "Adım adım düşünmek",
      say: "Merhaba! Bu derste algoritmayı, yani bir işi adım adım yapmanın tarifini konuşacağız. Akış şemasını okumayı, karar ve döngü yapılarını tanımayı ve bir algoritmanın çıktısını tablo tutarak bulmayı öğreneceğiz."
    },
    {
      type: "bullets",
      title: "İyi bir algoritma",
      items: ["Başlangıcı ve bitişi belli", "Her adım açık ve tek anlamlı", "Sonlu sayıda adımda biter", "Adımların sırası önemli"],
      say: "İyi bir algoritmanın başlangıcı ve bitişi bellidir. Her adım herkesin aynı şekilde anlayacağı kadar açıktır. Algoritma sonlu sayıda adımda biter ve adımların sırası değişirse sonuç da değişebilir."
    },
    {
      type: "compare",
      title: "Akış şeması şekilleri",
      left: { label: "Akış", items: ["Oval: başla ve bitir", "Paralelkenar: girdi ve çıktı", "Ok: akış yönü"] },
      right: { label: "İşlem ve karar", items: ["Dikdörtgen: işlem, atama", "Eşkenar dörtgen: karar", "Kararda iki yol: evet, hayır"] },
      say: "Akış şemasında oval şekil başlangıç ve bitişi, paralelkenar veri okuma ve yazmayı gösterir. Dikdörtgenin içinde işlem yapılır. Eşkenar dörtgen ise bir soru sorar; cevap evet ya da hayır olduğuna göre akış iki yola ayrılır."
    },
    {
      type: "formula",
      title: "Atama ifadesi",
      formula: "S ← S + i",
      note: "Önce sağ taraf hesaplanır, sonra S'ye yazılır.",
      say: "Bu ifade bir denklem değildir. S'nin eski değerine i eklenir ve sonuç yeniden S'ye yazılır. Toplama yapan değişkene sıfırla, çarpma yapan değişkene birle başlanır."
    },
    {
      type: "steps",
      title: "Çıktıyı bulma",
      items: ["Değişkenlerin ilk değerlerini yaz", "Her turda adımları sırayla uygula", "Yeni değerleri tabloya işle", "Koşulu kontrol et, bozulunca dur"],
      say: "Bir algoritmanın çıktısını bulurken önce değişkenlerin başlangıç değerlerini yazarız. Sonra her turda adımları sırasıyla uygular, yeni değerleri tabloya işleriz. Döngü koşulu bozulduğu anda durur ve istenen değeri okuruz."
    },
    {
      type: "example",
      title: "Tek sayıları topla",
      q: "S ← 0, i ← 1; S ← S + i; i ← i + 2; i ≤ 9 ise tekrarla. Çıktı?",
      a: "S: 1, 4, 9, 16, 25 → çıktı 25",
      say: "İlk turda S bir olur, sonra dört, dokuz, on altı ve yirmi beş. Beşinci turdan sonra i on bir olduğu için koşul bozulur. Algoritma ilk beş tek sayıyı toplamış ve yirmi beş sonucunu vermiştir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Algoritma: açık, sıralı, sonlu adımlar", "Eşkenar dörtgen: karar", "Atamada önce sağ taraf", "İz sürmek için tablo tut"],
      say: "Özetleyelim: Algoritma açık, sıralı ve sonlu adımlardan oluşur. Akış şemasında karar eşkenar dörtgenle gösterilir. Atamada önce sağ taraf hesaplanır. Çıktı sorularında mutlaka değişken tablosu tut. Şimdi mini teste geçelim!"
    }
  ]
});

TYT.topic({
  unit: "mat-veri-u3",
  id: "mat-fonksiyon-kavrami",
  title: "Fonksiyon Kavramı ve Grafik Okuma",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Fonksiyonun tanımını; tanım, değer ve görüntü kümelerini, fonksiyon olma şartlarını, fonksiyon değeri hesaplamayı ve grafikten bilgi okumayı öğreneceksin.",
  goals: [
    "Bir bağıntının fonksiyon olup olmadığına şema, liste ve grafik üzerinde karar verir.",
    "Tanım, değer ve görüntü kümelerini belirler.",
    "Fonksiyon değerlerini kural, tablo ve grafikten hesaplar.",
    "Grafik üzerinde sıfırları, işareti ve artan ya da azalan aralıkları yorumlar."
  ],
  sections: [
    {
      h: "Fonksiyon nedir?",
      body: "A ve B boş olmayan iki küme olsun. A'nın **her elemanını** B'nin **yalnız bir elemanına** eşleyen kurala A'dan B'ye **fonksiyon** denir ve `f: A → B` ile gösterilir.\n\n- A: **tanım kümesi**\n- B: **değer kümesi**\n- f(A): **görüntü kümesi**, yani gerçekten eşlenen elemanların kümesi. Her zaman `f(A) ⊂ B` olur.\n\nBir bağıntının fonksiyon olması için iki şart vardır:\n\n1. Tanım kümesinde **açıkta eleman kalmamalı**.\n2. Tanım kümesindeki bir eleman **iki farklı elemana** eşlenmemeli.\n\nDeğer kümesinde açıkta eleman kalabilir ve iki farklı eleman aynı elemana gidebilir; bunlar fonksiyon olmayı bozmaz. Örneğin her çocuğu annesine eşleyen kural fonksiyondur; her anneyi çocuğuna eşleyen kural ise fonksiyon değildir, çünkü bir annenin birden fazla çocuğu olabilir.\n\ns(A) = m ve s(B) = n ise A'dan B'ye tanımlanabilecek fonksiyon sayısı `nᵐ` olur."
    },
    {
      h: "Fonksiyon değeri",
      body: "f(a), tanım kümesindeki a elemanının görüntüsüdür. f(x) = 3x − 2 ise f(4) = 3 · 4 − 2 = 10 olur.\n\nParantez içinde bir ifade bulunan fonksiyonlarda parantezin içini istenen değere eşitle:\n\n- f(x + 1) = 2x + 5 ise f(3) için x + 1 = 3 ⇒ x = 2 alınır: f(3) = 2 · 2 + 5 = 9.\n- f(x)'in kendisi isteniyorsa yeni değişken kullan: x + 1 = t ⇒ x = t − 1 ve f(t) = 2(t − 1) + 5 = 2t + 3.\n\nGünlük hayatta fonksiyonlar çoğu zaman **parçalı** tanımlanır. Bir otoparkın ücreti ilk saat için 50 TL, sonraki her saat için 20 TL ise ücret, kalınan süreye göre farklı kurallarla hesaplanır: 1 saat için 50 TL, 4 saat için 50 + 3 · 20 = 110 TL. Önce girdinin hangi aralıkta olduğunu belirle, sonra o aralığın kuralını uygula."
    },
    {
      h: "Grafik okuma",
      body: "f fonksiyonunun grafiği, (x, f(x)) noktalarının analitik düzlemdeki kümesidir. Grafik üzerindeki **(a, b) noktası f(a) = b** demektir.\n\n- **Düşey doğru testi:** Her düşey doğru grafiği **en çok bir noktada** kesiyorsa grafik bir fonksiyona aittir. Bir çember bu testi geçemez.\n- Grafiğin x eksenine izdüşümü **tanım kümesini**, y eksenine izdüşümü **görüntü kümesini** verir.\n- Grafiğin **x eksenini kestiği** noktalar f(x) = 0 denkleminin kökleridir (fonksiyonun sıfırları).\n- Grafiğin **y eksenini kestiği** nokta (0, f(0)) noktasıdır.\n- Grafiğin x ekseninin üstünde kaldığı yerlerde f(x) > 0, altında kaldığı yerlerde f(x) < 0 olur.\n- Soldan sağa giderken grafik yükseliyorsa fonksiyon o aralıkta **artan**, alçalıyorsa **azalan** olur."
    },
    {
      h: "Bağlamda fonksiyon: tablo ve model",
      body: "Maarif programında fonksiyonlar, değişen niceliklerin ilişkisini modellemek için kullanılır. Örneğin bir su deposundaki su miktarı saatlere göre ölçülmüş ve şu tablo elde edilmiştir:\n\n| t (saat) | 0 | 1 | 2 | 3 | 4 |\n| --- | --- | --- | --- | --- | --- |\n| V (litre) | 500 | 440 | 380 | 320 | 260 |\n\nHer saat 60 litre azaldığı için ilişki `V(t) = 500 − 60t` kuralıyla ifade edilir. V(t) = 0 için t = 500 / 60 ≈ 8,3 saat bulunur; depo yaklaşık 8 saat 20 dakikada boşalır. Bu modelde tanım kümesi [0, 25/3] aralığıdır; çünkü negatif zaman ya da negatif su miktarı anlamsızdır.\n\n> TYT'de nasıl sorulur? Grafik ya da tablo verilip f(a) değerini okuman, f(x) = k denkleminin kaç çözümü olduğunu bulman veya fonksiyonun işaretini yorumlaman istenir. Grafik sorularında önce eksenlerin neyi gösterdiğini oku."
    }
  ],
  keyPoints: [
    "Fonksiyonda tanım kümesinin her elemanı yalnız bir görüntüye gider.",
    "Değer kümesinde açıkta eleman kalabilir; görüntü kümesi değer kümesinin alt kümesidir.",
    "s(A) = m ve s(B) = n ise A'dan B'ye nᵐ fonksiyon tanımlanır.",
    "Grafikte (a, b) noktası f(a) = b demektir.",
    "Düşey doğru testi: Her düşey doğru grafiği en çok bir noktada kesmelidir.",
    "x eksenini kesen noktalar f(x) = 0 denkleminin kökleri, y eksenini kesen nokta (0, f(0)) noktasıdır.",
    "f(ax + b) verildiğinde parantez içi istenen değere eşitlenir."
  ],
  pitfalls: [
    "Değer kümesinde açıkta eleman kaldığı için bağıntıyı fonksiyon değil sanmak.",
    "Görüntü kümesi ile değer kümesini aynı şey sanmak.",
    "f(x + 1) = 2x + 5 iken f(3) için x yerine 3 yazmak; parantez içi 3'e eşitlenmelidir.",
    "Grafikte f(x) > 0 sorulduğunda grafiğin artan olduğu aralığı vermek; işaret, grafiğin x eksenine göre konumudur."
  ],
  examples: [
    {
      q: "f(x + 2) = 3x − 1 olduğuna göre f(x) fonksiyonunu ve f(5) değerini bulunuz.",
      a: "x + 2 = t diyelim; o hâlde x = t − 2 olur.\n\n`f(t) = 3(t − 2) − 1 = 3t − 7`\n\nDeğişkenin adı önemli olmadığından f(x) = 3x − 7 ve f(5) = 15 − 7 = 8 olur.\n\nKontrol: f(5) için doğrudan x + 2 = 5 ⇒ x = 3 alınırsa 3 · 3 − 1 = 8 bulunur."
    },
    {
      q: "A = {1, 2, 3} ve B = {a, b} olmak üzere A'dan B'ye kaç farklı fonksiyon tanımlanabilir?",
      a: "A'nın her elemanı için B'den 2 seçenek vardır ve seçimler birbirinden bağımsızdır:\n\n`2 · 2 · 2 = 2³ = 8`\n\nGenel kural: s(A) = m ve s(B) = n ise fonksiyon sayısı nᵐ olur."
    }
  ],
  quiz: [
    {
      q: "A = {1, 2, 3} ve B = {a, b} olduğuna göre aşağıdaki bağıntılardan hangisi A'dan B'ye bir fonksiyondur?",
      choices: ["{(1, a), (2, b)}", "{(1, a), (1, b), (2, a), (3, b)}", "{(1, a), (2, a), (3, a), (3, b)}", "{(a, 1), (b, 2), (a, 3)}", "{(1, b), (2, a), (3, b)}"],
      answer: 4,
      why: "Son seçenekte A'nın her elemanı B'nin yalnız bir elemanına eşlenmiştir; 1 ile 3'ün aynı elemana gitmesi sorun değildir. İlk seçenekte 3 açıkta kalmış, ikinci ve üçüncü seçeneklerde bir eleman iki farklı elemana eşlenmiş, dördüncüde ise eşleme B'den A'ya yapılmıştır."
    },
    {
      q: "f(x) = 2x² − 3x + 1 olduğuna göre f(−2) kaçtır?",
      choices: ["3", "11", "15", "9", "17"],
      answer: 2,
      why: "f(−2) = 2 · (−2)² − 3 · (−2) + 1 = 8 + 6 + 1 = 15."
    },
    {
      q: "f(2x − 1) = 6x + 4 olduğuna göre f(5) kaçtır?",
      choices: ["34", "22", "19", "16", "26"],
      answer: 1,
      why: "2x − 1 = 5 ⇒ x = 3. f(5) = 6 · 3 + 4 = 22. x yerine doğrudan 5 yazmak 34 sonucunu verir ve yanlıştır."
    },
    {
      q: "Tanım kümesi [−3, 4] olan bir f fonksiyonunun grafiği, sırasıyla (−3, 2), (−1, −2), (2, 4) ve (4, 0) noktalarını birleştiren doğru parçalarından oluşmaktadır. Buna göre aşağıdakilerden hangisi **yanlıştır**?",
      choices: ["Fonksiyonun en küçük değeri −2'dir.", "Görüntü kümesi [−2, 4] aralığıdır.", "f(0) = 0'dır.", "Grafik x eksenini 2 noktada keser.", "f(1) = 2'dir."],
      answer: 3,
      why: "(−3, 2) ile (−1, −2) arasındaki parça x eksenini x = −2'de, (−1, −2) ile (2, 4) arasındaki parça x = 0'da keser; (4, 0) noktası da eksen üzerindedir. Grafik x eksenini 3 noktada keser. İkinci parçanın eğimi 6 / 3 = 2 olduğundan f(0) = −2 + 2 = 0 ve f(1) = 2 olur."
    },
    {
      q: "Aşağıdaki kurallardan hangisi, tanım kümesindeki bir elemanı birden fazla elemana eşleyebileceği için fonksiyon belirtmez?",
      choices: ["Her anneyi çocuğuna eşleyen kural", "Her öğrenciyi okul numarasına eşleyen kural", "Her kişiyi doğduğu yıla eşleyen kural", "Her doğal sayıyı karesine eşleyen kural", "Her çocuğu annesine eşleyen kural"],
      answer: 0,
      why: "Bir annenin birden fazla çocuğu olabilir; bu durumda bir eleman birden çok elemana eşlenir ve fonksiyon şartı bozulur. Tersine, her çocuğun yalnız bir annesi olduğundan son seçenekteki kural fonksiyondur."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Fonksiyon Kavramı",
      subtitle: "Kural, tablo ve grafik",
      say: "Merhaba! Bu derste fonksiyonu, yani her girdiye tek bir çıktı veren kuralı konuşacağız. Fonksiyon olma şartlarını, fonksiyon değeri hesaplamayı ve grafikten bilgi okumayı TYT sorularıyla birlikte göreceğiz."
    },
    {
      type: "bullets",
      title: "Fonksiyon olma şartları",
      items: ["Tanım kümesinde açıkta eleman kalmaz", "Bir eleman iki görüntüye gitmez", "Değer kümesinde açıkta eleman kalabilir", "İki eleman aynı görüntüye gidebilir"],
      say: "Bir bağıntının fonksiyon olması için tanım kümesindeki her eleman eşlenmeli ve hiçbir eleman iki farklı yere gitmemelidir. Değer kümesinde boşta eleman kalması ya da iki elemanın aynı yere gitmesi ise fonksiyonu bozmaz."
    },
    {
      type: "compare",
      title: "Değer kümesi ve görüntü kümesi",
      left: { label: "Değer kümesi", items: ["Eşlemenin yapılabileceği küme", "Baştan verilir"] },
      right: { label: "Görüntü kümesi", items: ["Gerçekten eşlenen elemanlar", "Değer kümesinin alt kümesi"] },
      say: "Değer kümesi, eşlemenin yapılabileceği bütün elemanlardır. Görüntü kümesi ise gerçekten eşlenen elemanlardan oluşur. Bu yüzden görüntü kümesi her zaman değer kümesinin bir alt kümesidir. İkisi eşitse fonksiyona örten fonksiyon denir."
    },
    {
      type: "example",
      title: "Parantez içini eşitle",
      q: "f(x + 1) = 2x + 5 ise f(3) kaçtır?",
      a: "x + 1 = 3 ⇒ x = 2 → f(3) = 9",
      say: "Burada x yerine üç yazmak en sık yapılan hatadır. Parantezin içini üçe eşitleriz: x artı bir eşittir üç, buradan x iki çıkar. İkiyi sağ tarafa yazarsak iki çarpı iki artı beş, yani dokuz buluruz."
    },
    {
      type: "bullets",
      title: "Grafikten ne okunur?",
      items: ["(a, b) noktası: f(a) = b", "x eksenini kestiği yerler: kökler", "y eksenini kestiği yer: f(0)", "Düşey doğru en çok bir kez keser"],
      say: "Grafik üzerindeki her nokta, yatay koordinatın görüntüsünü dikey koordinatta söyler. Grafiğin yatay ekseni kestiği yerler fonksiyonun sıfırlarıdır, dikey ekseni kestiği yer ise f sıfır değeridir. Her düşey doğru grafiği en fazla bir noktada kesmelidir."
    },
    {
      type: "example",
      title: "Depo modeli",
      q: "Depoda 500 L su var, her saat 60 L azalıyor. V(t) = ?",
      a: "V(t) = 500 − 60t; V(4) = 260 L",
      say: "Tabloda her saat altmış litre azalma görüyoruz. Bu durumda su miktarı, beş yüzden altmış çarpı t çıkarılarak bulunur. Dört saat sonra depoda iki yüz altmış litre su kalır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Her girdinin tek çıktısı var", "Görüntü kümesi ⊂ değer kümesi", "f(ax + b): parantez içini eşitle", "Grafikte (a, b) ⇔ f(a) = b"],
      say: "Özetleyelim: Fonksiyonda her girdinin yalnız bir çıktısı vardır. Görüntü kümesi değer kümesinin içindedir. İçinde ifade olan fonksiyonlarda parantezin içini eşitleriz. Grafikte her nokta bir fonksiyon değeri söyler. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "mat-veri-u3",
  id: "mat-dogrusal-ters-bileske",
  title: "Doğrusal Fonksiyonlar, Ters ve Bileşke Fonksiyon",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Doğrusal fonksiyonun eğimini ve grafiğini yorumlamayı, günlük hayattan doğrusal modeller kurmayı, ters fonksiyonu ve bileşke fonksiyonu hesaplamayı öğreneceksin.",
  goals: [
    "Doğrusal fonksiyonun eğimini ve sabit terimini bağlam içinde yorumlar.",
    "İki nokta ya da bir tablo verildiğinde doğrusal fonksiyonun kuralını bulur.",
    "Bire bir ve örten bir fonksiyonun tersini hesaplar ve grafiklerinin simetrisini açıklar.",
    "Bileşke fonksiyon değerlerini kural ve tablodan hesaplar."
  ],
  sections: [
    {
      h: "Doğrusal fonksiyon",
      body: "a ve b gerçek sayılar olmak üzere `f(x) = ax + b` biçimindeki fonksiyonlara **doğrusal fonksiyon** denir; grafikleri bir doğrudur.\n\n- **a (eğim):** x bir birim arttığında f(x)'in ne kadar değiştiğini gösterir. a > 0 ise fonksiyon artan, a < 0 ise azalandır.\n- **b:** f(0) değeridir; grafik y eksenini (0, b) noktasında keser.\n- a = 0 ise f(x) = b bir **sabit fonksiyondur**; grafiği x eksenine paralel bir doğrudur (b = 0 ise x ekseninin kendisidir).\n- a ≠ 0 ise grafik x eksenini x = −b / a noktasında keser.\n\nGrafik üzerindeki iki noktadan eğim bulunur:\n\n`a = (f(x₂) − f(x₁)) / (x₂ − x₁)`\n\nÖrneğin f(1) = 7 ve f(4) = −2 ise a = (−2 − 7) / 3 = −3 olur. 7 = −3 + b eşitliğinden b = 10 ve f(x) = −3x + 10 bulunur."
    },
    {
      h: "Bağlamda doğrusal model",
      body: "Sabit bir başlangıç değeri ve sabit bir değişim hızı olan her durum doğrusal fonksiyonla modellenir: taksi ücreti (açılış ücreti ve kilometre başına ücret), telefon tarifesi, yanan bir mumun boyunun zamanla kısalması gibi.\n\nBir taksi için açılış ücreti 70 TL, kilometre başına ücret 30 TL ise x km için ücret `f(x) = 30x + 70` olur. Burada **eğim birim başına değişimi**, **sabit terim başlangıç değerini** anlatır.\n\nİki tarifeyi karşılaştırma sorularında iki doğrusal fonksiyon eşitlenir. A tarifesi 200 + 2x, B tarifesi 120 + 4x ise 200 + 2x = 120 + 4x eşitliğinden x = 40 bulunur. 40 birimden az kullanımda B, 40 birimden fazla kullanımda A tarifesi daha ucuzdur. Grafikte bu durum, iki doğrunun kesişme noktasıyla gösterilir."
    },
    {
      h: "Ters fonksiyon",
      body: "f fonksiyonu **bire bir** (farklı elemanların görüntüleri farklı) ve **örten** (görüntü kümesi değer kümesine eşit) ise f'nin **tersi** vardır ve f⁻¹ ile gösterilir. Ters fonksiyon eşlemeyi tersine çevirir:\n\n`f(a) = b ⇔ f⁻¹(b) = a`\n\nTersi bulmak için y = f(x) yaz, x'i y cinsinden çöz, sonra x ile y'nin yerini değiştir. Bilmen gereken kısa yollar:\n\n- `f(x) = ax + b ⇒ f⁻¹(x) = (x − b) / a`\n- `f(x) = (ax + b) / (cx + d) ⇒ f⁻¹(x) = (−dx + b) / (cx − a)`\n\nf ve f⁻¹ grafikleri **y = x doğrusuna göre simetriktir**. f'nin grafiği (2, 5) noktasından geçiyorsa f⁻¹ fonksiyonunun grafiği (5, 2) noktasından geçer.\n\n> Dikkat: f⁻¹(x), 1 / f(x) demek değildir. Buradaki −1 bir üs değil, ters fonksiyon işaretidir."
    },
    {
      h: "Bileşke fonksiyon",
      body: "g'nin çıktısı f'ye girdi olarak verilirse **bileşke fonksiyon** oluşur:\n\n`(f ∘ g)(x) = f(g(x))`\n\nİşlem **sağdan sola** yapılır: Önce g, sonra f uygulanır. f(x) = 2x + 1 ve g(x) = x² ise\n\n- (f ∘ g)(3) = f(g(3)) = f(9) = 19\n- (g ∘ f)(3) = g(f(3)) = g(7) = 49\n\nGörüldüğü gibi genellikle `f ∘ g ≠ g ∘ f` olur; bileşke işleminin değişme özelliği yoktur ama birleşme özelliği vardır. Ayrıca:\n\n- `(f ∘ f⁻¹)(x) = (f⁻¹ ∘ f)(x) = x` (birim fonksiyon)\n- `(f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹`\n\n> TYT'de nasıl sorulur? Fonksiyonlar çoğu zaman tablo ya da grafikle verilir ve f(g(2)) gibi değerleri okuman istenir. İçten dışa doğru, her adımı ayrı ayrı oku."
    }
  ],
  keyPoints: [
    "f(x) = ax + b: a eğim (birim başına değişim), b = f(0) başlangıç değeridir.",
    "a = (f(x₂) − f(x₁)) / (x₂ − x₁)",
    "Tarife karşılaştırmasında iki doğrusal fonksiyon eşitlenir; kesişim noktası eşitlik anıdır.",
    "Ters fonksiyon için f bire bir ve örten olmalıdır; f(a) = b ⇔ f⁻¹(b) = a.",
    "f(x) = ax + b ⇒ f⁻¹(x) = (x − b) / a",
    "f(x) = (ax + b) / (cx + d) ⇒ f⁻¹(x) = (−dx + b) / (cx − a)",
    "(f ∘ g)(x) = f(g(x)): önce g, sonra f; genellikle f ∘ g ≠ g ∘ f.",
    "(f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹ ve f ∘ f⁻¹ birim fonksiyondur."
  ],
  pitfalls: [
    "f⁻¹(x) ifadesini 1 / f(x) sanmak.",
    "(f ∘ g)(x) hesaplarken önce f'yi uygulamak; bileşke sağdan sola işler.",
    "f⁻¹(a) değerini bulmak için tersi baştan hesaplamak; f(x) = a denklemini çözmek yeterlidir.",
    "Eğimi hesaplarken pay ve paydadaki farkları farklı sırayla almak.",
    "(f ∘ g)⁻¹ ifadesini f⁻¹ ∘ g⁻¹ diye yazmak."
  ],
  examples: [
    {
      q: "f(x) = (2x + 3) / (x − 1) fonksiyonunun tersini bulunuz.",
      a: "y = (2x + 3) / (x − 1) yazalım ve x'i yalnız bırakalım:\n\n`y(x − 1) = 2x + 3 ⇒ yx − 2x = y + 3 ⇒ x(y − 2) = y + 3`\n\n`x = (y + 3) / (y − 2)`\n\nx ile y'nin yerini değiştirirsek `f⁻¹(x) = (x + 3) / (x − 2)` olur. Kısa yolla da a = 2, b = 3, c = 1, d = −1 için (−dx + b) / (cx − a) = (x + 3) / (x − 2) bulunur."
    },
    {
      q: "f ve g fonksiyonlarının bazı değerleri tabloda verilmiştir.\n\n| x | 1 | 2 | 3 | 4 |\n| --- | --- | --- | --- | --- |\n| f(x) | 3 | 4 | 1 | 2 |\n| g(x) | 2 | 1 | 4 | 3 |\n\nBuna göre (f ∘ g)(1) + f⁻¹(1) + (g ∘ f⁻¹)(4) toplamı kaçtır?",
      a: "- (f ∘ g)(1) = f(g(1)) = f(2) = 4\n- f⁻¹(1) için f(x) = 1 olan x aranır: f(3) = 1 olduğundan f⁻¹(1) = 3.\n- (g ∘ f⁻¹)(4) = g(f⁻¹(4)); f(2) = 4 olduğundan f⁻¹(4) = 2 ve g(2) = 1.\n\nToplam: `4 + 3 + 1 = 8`"
    }
  ],
  quiz: [
    {
      q: "Bir taksinin ücret tarifesinde ücret, gidilen yolun doğrusal bir fonksiyonudur. Bazı yolculukların ücretleri tabloda verilmiştir.\n\n| Yol (km) | 2 | 5 | 8 | 10 |\n| --- | --- | --- | --- | --- |\n| Ücret (TL) | 140 | 215 | 290 | 340 |\n\nBuna göre 14 km'lik bir yolculuğun ücreti kaç TL'dir?",
      choices: ["440", "420", "465", "390", "480"],
      answer: 0,
      why: "Eğim (215 − 140) / (5 − 2) = 25 TL/km'dir. f(x) = 25x + b ve f(2) = 140 ⇒ b = 90. f(14) = 25 · 14 + 90 = 350 + 90 = 440 TL. Sabit terim olan 90 TL, taksinin açılış ücretidir."
    },
    {
      q: "f(x) = 3x − 6 olduğuna göre f⁻¹(9) kaçtır?",
      choices: ["21", "3", "1", "15", "5"],
      answer: 4,
      why: "f⁻¹(9) = a ise f(a) = 9 olmalıdır: 3a − 6 = 9 ⇒ a = 5. f(9) = 21 değeri tersle karıştırılmamalıdır."
    },
    {
      q: "f(x) = 2x − 1 ve g(x) = x² + 1 olduğuna göre (f ∘ g)(2) − (g ∘ f)(2) farkı kaçtır?",
      choices: ["1", "0", "−2", "−1", "2"],
      answer: 3,
      why: "g(2) = 5 ⇒ (f ∘ g)(2) = f(5) = 9. f(2) = 3 ⇒ (g ∘ f)(2) = g(3) = 10. Fark 9 − 10 = −1 olur; bileşke işleminin değişme özelliği yoktur."
    },
    {
      q: "Bir spor salonu iki üyelik seçeneği sunuyor. A seçeneğinde aylık 600 TL sabit ücret ve her giriş için 50 TL, B seçeneğinde ise sabit ücret olmadan her giriş için 80 TL ödeniyor. Bir ayda en az kaç girişte A seçeneği B seçeneğinden daha ucuz olur?",
      choices: ["18", "20", "21", "22", "25"],
      answer: 2,
      why: "A: 600 + 50x, B: 80x. A'nın daha ucuz olması için 600 + 50x < 80x ⇒ 600 < 30x ⇒ x > 20. En az 21 giriş gerekir; 20 girişte iki seçenek eşittir (1600 TL)."
    },
    {
      q: "Doğrusal bir f fonksiyonu için f(2) = 5 ve f(6) = 17 olduğuna göre f(10) kaçtır?",
      choices: ["25", "29", "31", "27", "33"],
      answer: 1,
      why: "Eğim (17 − 5) / (6 − 2) = 3'tür. x 4 arttığında f(x) 12 artar: f(10) = 17 + 12 = 29. Fonksiyonun kuralı f(x) = 3x − 1'dir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Doğrusal, Ters ve Bileşke",
      subtitle: "Fonksiyonlarla model kurmak",
      say: "Merhaba! Bu derste doğrusal fonksiyonlarla günlük hayat durumlarını modelleyecek, ardından ters fonksiyon ve bileşke fonksiyonla tanışacağız. Hedefimiz, TYT'de tablo ve grafikle verilen fonksiyon sorularını rahatça çözmek."
    },
    {
      type: "formula",
      title: "Doğrusal fonksiyon",
      formula: "f(x) = ax + b",
      note: "a: eğim (birim başına değişim); b: başlangıç değeri",
      say: "Doğrusal fonksiyonda a sayısı eğimdir; x bir artınca fonksiyonun ne kadar değiştiğini söyler. b ise x sıfırken fonksiyonun aldığı değerdir. Taksi ücretinde a kilometre başına ücret, b açılış ücretidir."
    },
    {
      type: "example",
      title: "Hangi tarife ucuz?",
      q: "A: 200 + 2x, B: 120 + 4x. Hangi x için eşit?",
      a: "200 + 2x = 120 + 4x ⇒ x = 40",
      say: "İki tarifeyi karşılaştırmak için fonksiyonları eşitleriz. İki yüz artı iki x, yüz yirmi artı dört x'e eşitse x kırk olur. Kırktan az kullanımda B, kırktan fazla kullanımda A tarifesi daha ucuzdur."
    },
    {
      type: "bullets",
      title: "Ters fonksiyon",
      items: ["Şart: bire bir ve örten", "f(a) = b ⇔ f⁻¹(b) = a", "Grafikler y = x doğrusuna göre simetrik", "f⁻¹(x) ≠ 1 / f(x)"],
      say: "Bir fonksiyonun tersinin olması için bire bir ve örten olması gerekir. Ters fonksiyon eşlemeyi geri çevirir: f a eşittir b ise, f tersi b eşittir a olur. Dikkat et, buradaki eksi bir üs değildir; ters fonksiyon bir bölü f anlamına gelmez."
    },
    {
      type: "formula",
      title: "Doğrusal fonksiyonun tersi",
      formula: "f(x) = ax + b ⇒ f⁻¹(x) = (x − b) / a",
      note: "İşlemleri tersine çevir ve ters sırayla uygula.",
      say: "Doğrusal fonksiyonun tersini bulmak için yapılan işlemleri tersine çeviririz. f önce a ile çarpıp sonra b ekliyorsa, tersi önce b çıkarır, sonra a'ya böler."
    },
    {
      type: "compare",
      title: "Bileşkede sıra önemli",
      left: { label: "f ∘ g", items: ["Önce g, sonra f", "f(g(x))"] },
      right: { label: "g ∘ f", items: ["Önce f, sonra g", "g(f(x))"] },
      say: "Bileşkede işlem sağdan sola yapılır. f bileşke g dediğimizde önce g'yi uygular, çıkan sonucu f'ye veririz. Genellikle f bileşke g ile g bileşke f birbirine eşit değildir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Eğim: birim başına değişim", "Tarife sorusu: fonksiyonları eşitle", "f⁻¹(b) = a ⇔ f(a) = b", "f ∘ g: önce g, sonra f"],
      say: "Özetleyelim: Eğim birim başına değişimi, sabit terim başlangıç değerini verir. Tarifeleri karşılaştırırken fonksiyonları eşitle. Ters fonksiyon değerini bulmak için denklemi çöz. Bileşkede önce sağdaki fonksiyonu uygula. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "mat-veri-u4",
  id: "mat-polinomlar",
  title: "Polinomlar",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Polinomun tanımını, derecesini, baş katsayısını, sabit terimini ve katsayılar toplamını; polinom bölmesinde kalanı kısa yoldan bulmayı öğreneceksin.",
  goals: [
    "Bir ifadenin polinom olup olmadığına üs koşullarına bakarak karar verir.",
    "Polinomun derecesini, baş katsayısını, sabit terimini ve katsayılar toplamını hesaplar.",
    "Kalan teoremini kullanarak bölme işleminde kalanı bulur.",
    "Alan, hacim ve maliyet gibi durumları polinomlarla modelleyip yorumlar."
  ],
  sections: [
    {
      h: "Polinom nedir?",
      body: "n bir doğal sayı ve a₀, a₁, …, aₙ gerçek sayılar olmak üzere\n\n`P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀`\n\nbiçimindeki ifadelere **polinom** denir. Her bir parçaya terim, terimlerdeki sayılara katsayı denir.\n\n- **Derece:** aₙ ≠ 0 olmak üzere en büyük üs n'dir; der P(x) = n yazılır.\n- **Baş katsayı:** En büyük dereceli terimin katsayısıdır (aₙ).\n- **Sabit terim:** x içermeyen terimdir (a₀).\n\nP(x) = 3x⁴ − 2x + 7 için derece 4, baş katsayı 3, sabit terim 7'dir.\n\n**Polinom olma şartı:** x'in bütün üsleri doğal sayı olmalıdır. √x, 1/x, x⁻² gibi terimler içeren ifadeler polinom değildir. Sıfırdan farklı bir sabit polinomun (ör. P(x) = 5) derecesi 0'dır; sıfır polinomunun (P(x) = 0) derecesi tanımsızdır.\n\nİki polinom, aynı dereceli terimlerinin katsayıları eşitse birbirine eşittir."
    },
    {
      h: "Katsayılar toplamı ve sabit terim",
      body: "Bir polinomda x yerine özel değerler yazmak, uzun açılımlardan kurtarır:\n\n- **Katsayılar toplamı = P(1)**\n- **Sabit terim = P(0)**\n- Çift dereceli terimlerin katsayıları toplamı `(P(1) + P(−1)) / 2`, tek dereceli terimlerinkiler `(P(1) − P(−1)) / 2` olur.\n\nPolinom başka bir ifadeyle verilirse parantez içini 1'e ya da 0'a eşitle. Örneğin P(2x − 1) = 4x² + x − 3 ise:\n\n- Katsayılar toplamı P(1): 2x − 1 = 1 ⇒ x = 1 ⇒ 4 + 1 − 3 = 2\n- Sabit terim P(0): 2x − 1 = 0 ⇒ x = 1/2 ⇒ 1 + 1/2 − 3 = −3/2\n\nTersine P(x) verilip P(x − 2) polinomunun katsayılar toplamı istenirse x yerine 1 yazılır ve P(−1) bulunur."
    },
    {
      h: "Derece ve işlemler",
      body: "Dereceler, açılım yapmadan da bulunabilir:\n\n- `der[P(x) · Q(x)] = der P(x) + der Q(x)`\n- `der[P(x)ᵏ] = k · der P(x)`\n- `der[P(Q(x))] = der P(x) · der Q(x)`\n- Toplamda derece en çok büyük olanın derecesi kadardır; baş katsayılar birbirini götürürse düşebilir.\n\nÖrneğin P(x) = (x² + 1)³ · (2x − 5) polinomunun derecesi 3 · 2 + 1 = 7, baş katsayısı 1 · 2 = 2, sabit terimi 1 · (−5) = −5 olur."
    },
    {
      h: "Bölme ve kalan teoremi",
      body: "P(x) polinomu B(x) polinomuna bölündüğünde bölüm Q(x), kalan K(x) ise\n\n`P(x) = B(x) · Q(x) + K(x)` ve `der K(x) < der B(x)`\n\nolur. Bölme yapmadan kalanı bulmanın yolu **kalan teoremidir**:\n\n- P(x)'in **x − a** ile bölümünden kalan **P(a)** olur.\n- P(x)'in **ax + b** ile bölümünden kalan **P(−b/a)** olur.\n- P(a) = 0 ise x − a, P(x)'in bir **çarpanıdır**; yani P(x), x − a ile tam bölünür.\n\nÖrneğin P(x) = x³ − 2x² + 5 polinomunun x − 2 ile bölümünden kalan P(2) = 8 − 8 + 5 = 5'tir.\n\nİkinci dereceden bir bölende kalan en çok birinci derecedendir: K(x) = mx + n alınır ve bölenin kökleri yerine yazılarak m ile n bulunur.\n\n> Bağlam: Bir kutunun hacmi, bir arazinin alanı ya da bir üretimin maliyeti çoğu zaman polinomla ifade edilir. Böyle sorularda sabit terim x = 0 iken değeri gösterir; örneğin üretim yokken bile ödenen sabit gideri anlatır."
    }
  ],
  keyPoints: [
    "Polinomda x'in bütün üsleri doğal sayıdır.",
    "Derece en büyük üstür; sıfırdan farklı sabit polinomun derecesi 0, sıfır polinomununki tanımsızdır.",
    "Katsayılar toplamı P(1), sabit terim P(0) ile bulunur.",
    "Çift dereceli terimlerin katsayıları toplamı (P(1) + P(−1)) / 2'dir.",
    "der(P · Q) = der P + der Q ve der(Pᵏ) = k · der P",
    "P(x)'in x − a ile bölümünden kalan P(a)'dır.",
    "ax + b ile bölümden kalan P(−b/a)'dır; P(a) = 0 ise x − a bir çarpandır.",
    "P(x) = B(x) · Q(x) + K(x) ve der K < der B"
  ],
  pitfalls: [
    "P(x − 2) polinomunun katsayılar toplamını P(1) sanmak; doğrusu x = 1 yazmak, yani P(−1) hesaplamaktır.",
    "x − a ile bölmede kalanı P(−a) ile hesaplamak; işaret, bölenin kökünden gelir.",
    "√x ya da 1/x içeren ifadeleri polinom saymak.",
    "Sabit polinomun derecesini tanımsız sanmak; tanımsız olan yalnızca sıfır polinomunun derecesidir."
  ],
  examples: [
    {
      q: "P(x + 1) = x³ + 2x² − 4 olduğuna göre P(x) polinomunun katsayılar toplamı ile sabit teriminin toplamı kaçtır?",
      a: "Katsayılar toplamı P(1): x + 1 = 1 ⇒ x = 0 ⇒ P(1) = −4.\n\nSabit terim P(0): x + 1 = 0 ⇒ x = −1 ⇒ P(0) = −1 + 2 − 4 = −3.\n\nToplam: `−4 + (−3) = −7`"
    },
    {
      q: "P(x) polinomunun x − 1 ile bölümünden kalan 4, x + 2 ile bölümünden kalan −5'tir. Buna göre P(x)'in (x − 1)(x + 2) ile bölümünden kalan nedir?",
      a: "Bölen ikinci dereceden olduğu için kalan en çok birinci derecedendir: K(x) = mx + n.\n\nP(x) = (x − 1)(x + 2) · Q(x) + mx + n eşitliğinde bölenin köklerini yazalım:\n\n- x = 1 için: P(1) = m + n = 4\n- x = −2 için: P(−2) = −2m + n = −5\n\nTaraf tarafa çıkarırsak 3m = 9 ⇒ m = 3 ve n = 1 olur. Kalan `K(x) = 3x + 1` bulunur."
    }
  ],
  quiz: [
    {
      q: "Bir atölyede x adet ürün için toplam maliyet M(x) = 2x² + 30x + 500 TL polinomuyla modellenmektedir. Buna göre aşağıdakilerden hangisi doğrudur?",
      choices: ["M polinomunun katsayılar toplamı 500'dür.", "Hiç üretim yapılmadığında da 500 TL'lik maliyet oluşur.", "Bir adet ürünün toplam maliyeti 32 TL'dir.", "M polinomunun derecesi 3'tür.", "10 ürünün toplam maliyeti 800 TL'dir."],
      answer: 1,
      why: "Sabit terim M(0) = 500'dür; üretim yokken de ödenen sabit gideri gösterir. Katsayılar toplamı M(1) = 532'dir ve bu aynı zamanda 1 ürünün maliyetidir. Derece 2'dir. M(10) = 200 + 300 + 500 = 1000 TL'dir."
    },
    {
      q: "P(x + 2) = x³ − 4x + 6 olduğuna göre P(x) polinomunun katsayılar toplamı kaçtır?",
      choices: ["9", "3", "6", "1", "−9"],
      answer: 0,
      why: "Katsayılar toplamı P(1)'dir. x + 2 = 1 ⇒ x = −1 yazılır: (−1)³ − 4 · (−1) + 6 = −1 + 4 + 6 = 9. x = 1 yazmak P(3) değerini, yani 3'ü verir ve yanlıştır."
    },
    {
      q: "P(x) = x⁴ − 3x³ + ax − 2 polinomunun x − 2 ile bölümünden kalan 4 olduğuna göre a kaçtır?",
      choices: ["3", "5", "7", "9", "−3"],
      answer: 2,
      why: "Kalan P(2)'dir: 16 − 24 + 2a − 2 = 2a − 10. 2a − 10 = 4 ⇒ a = 7."
    },
    {
      q: "Kenar uzunluğu 20 cm olan kare biçimli bir kartonun dört köşesinden kenar uzunluğu x cm olan birer kare kesilip kenarlar yukarı katlanarak üstü açık bir kutu yapılıyor. Kutunun hacmini veren V(x) polinomu için aşağıdakilerden hangisi doğrudur?",
      choices: ["Derecesi 2'dir.", "Baş katsayısı 1'dir.", "Sabit terimi 400'dür.", "Katsayılar toplamı 400'dür.", "Katsayılar toplamı 324'tür."],
      answer: 4,
      why: "Kutunun tabanı kenarı (20 − 2x) olan bir kare, yüksekliği x'tir: V(x) = x(20 − 2x)² = 4x³ − 80x² + 400x. Derece 3, baş katsayı 4, sabit terim 0'dır. Katsayılar toplamı V(1) = 1 · 18² = 324'tür."
    },
    {
      q: "P(x) = 3x^(n − 2) + x^(8/n) − 5 ifadesi bir polinom olduğuna göre n'nin alabileceği değerlerin toplamı kaçtır?",
      choices: ["6", "12", "15", "14", "10"],
      answer: 3,
      why: "Üsler doğal sayı olmalıdır. n − 2 doğal sayı ise n ≥ 2 olan bir tam sayıdır. 8/n doğal sayı ise n ∈ {1, 2, 4, 8} olur. İki şartı birlikte sağlayan değerler 2, 4 ve 8'dir; toplamları 14'tür."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Polinomlar",
      subtitle: "Derece, katsayı ve kalan",
      say: "Merhaba! Bu derste polinomları tanıyacağız. Derece, baş katsayı ve sabit terim kavramlarını, katsayılar toplamını bulmanın kısa yolunu ve bölme yapmadan kalanı bulduran kalan teoremini öğreneceğiz."
    },
    {
      type: "bullets",
      title: "Polinom mu?",
      items: ["Üsler doğal sayı olmalı", "√x ya da 1/x içeren ifade polinom değil", "Sabit polinomun derecesi 0", "Sıfır polinomunun derecesi tanımsız"],
      say: "Bir ifadenin polinom olması için x'in bütün üsleri doğal sayı olmalıdır. Karekök x ya da bir bölü x içeren ifadeler polinom değildir. Sıfırdan farklı sabit bir polinomun derecesi sıfırdır, sıfır polinomunun derecesi ise tanımsızdır."
    },
    {
      type: "compare",
      title: "İki altın değer",
      left: { label: "P(1)", items: ["Katsayılar toplamı"] },
      right: { label: "P(0)", items: ["Sabit terim"] },
      say: "Polinomda x yerine bir yazarsak bütün katsayıları toplamış oluruz. x yerine sıfır yazarsak yalnızca sabit terim kalır. Bu iki bilgi pek çok soruyu açılım yapmadan çözdürür."
    },
    {
      type: "example",
      title: "Parantez içi önemli",
      q: "P(x + 1) = x³ + 2x² − 4 ise P'nin katsayılar toplamı kaçtır?",
      a: "x + 1 = 1 ⇒ x = 0 → P(1) = −4",
      say: "Katsayılar toplamı P birdir. Parantezin içini bire eşitlersek x sıfır çıkar. Sıfırı yerine yazınca yalnızca eksi dört kalır; yani katsayılar toplamı eksi dörttür. x yerine doğrudan bir yazsaydık başka bir değeri bulurduk."
    },
    {
      type: "formula",
      title: "Kalan teoremi",
      formula: "P(x) ÷ (x − a) → kalan P(a)",
      note: "P(a) = 0 ise x − a bir çarpandır.",
      say: "Bir polinomun x eksi a ile bölümünden kalan, polinomda x yerine a yazılarak bulunur. Bu değer sıfırsa x eksi a polinomun bir çarpanıdır, yani bölme tam bölmedir."
    },
    {
      type: "steps",
      title: "İkinci dereceden bölen",
      items: ["Kalanı mx + n olarak yaz", "Bölenin köklerini bul", "Kökleri eşitlikte yerine koy", "Denklem sistemini çöz"],
      say: "Bölen ikinci dereceden ise kalan en fazla birinci derecedendir. Kalanı m x artı n diye yazar, bölenin köklerini eşitlikte yerine koyarız. Elde ettiğimiz iki denklemi çözerek m ve n'yi buluruz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Üsler doğal sayı", "P(1): katsayılar toplamı", "P(0): sabit terim", "x − a ile bölümden kalan P(a)"],
      say: "Özetleyelim: Polinomda üsler doğal sayıdır. P bir katsayılar toplamını, P sıfır sabit terimi verir. x eksi a ile bölümden kalan P a'dır. Şimdi mini testle bu kuralları dene!"
    }
  ]
});

TYT.topic({
  unit: "mat-veri-u5",
  id: "mat-sayma-permutasyon",
  title: "Sayma Yöntemleri ve Permütasyon",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Toplama ve çarpma yoluyla saymayı, faktöriyeli, sıralı dizilişleri (permütasyon), tekrarlı ve dairesel permütasyonu ve yan yana olma koşullu soruları öğreneceksin.",
  goals: [
    "Bir sayma probleminde toplama ve çarpma ilkelerinden hangisinin kullanılacağına karar verir.",
    "Faktöriyel ve permütasyonla sıralı dizilişlerin sayısını hesaplar.",
    "Özdeş nesneler içeren dizilişleri tekrarlı permütasyonla sayar.",
    "Yuvarlak masa düzenlerini dairesel permütasyonla hesaplar."
  ],
  sections: [
    {
      h: "Toplama ve çarpma yoluyla sayma",
      body: "Sayma problemlerinin hepsi iki temel ilkeye dayanır:\n\n- **Toplama ilkesi:** Seçenekler ayrık ise (ya … ya da) sayılar toplanır. Bir kantinde 4 çeşit tatlı ve 3 çeşit içecek varsa yalnızca bir ürün almak isteyen öğrencinin 4 + 3 = 7 seçeneği vardır.\n- **Çarpma ilkesi:** Seçimler art arda yapılıyorsa (ve) sayılar çarpılır. Bir tatlı **ve** bir içecek almak isteyen öğrencinin 4 · 3 = 12 seçeneği vardır.\n\nRakam sorularında kısıtlı basamaktan başla. {0, 1, 2, 3, 4, 5} rakamlarıyla yazılabilecek, rakamları farklı üç basamaklı sayılarda yüzler basamağına 0 gelemez (5 seçenek), onlar basamağına kalan 5, birler basamağına kalan 4 rakam gelir: 5 · 5 · 4 = 100. Tek ya da çift olma gibi ek koşullarda birler basamağını ayrı durumlara bölmek gerekebilir; özellikle 0'ın birler basamağında olduğu durumu ayrı say.\n\nTekrara izin verilen durumlarda her adımın seçenek sayısı azalmaz. 4 haneli bir telefon kilidi şifresi, rakamlar tekrar edebiliyorsa 10⁴ = 10.000, rakamların farklı olması gerekiyorsa 10 · 9 · 8 · 7 = 5040 farklı şekilde oluşturulabilir. Güvenlik uygulamalarının uzun ve çeşitli karakterli şifre istemesinin nedeni de budur."
    },
    {
      h: "Faktöriyel",
      body: "1'den n'ye kadar olan doğal sayıların çarpımına **n faktöriyel** denir: `n! = 1 · 2 · 3 · … · n`\n\n- `0! = 1` ve `1! = 1`\n- `n! = n · (n − 1)!`; örneğin 7! = 7 · 6!. Faktöriyelli kesirleri sadeleştirirken bu özelliği kullan: 10! / 8! = 10 · 9 = 90.\n- Sık kullanılan değerler: 3! = 6, 4! = 24, 5! = 120, 6! = 720, 7! = 5040."
    },
    {
      h: "Permütasyon (sıralı diziliş)",
      body: "n farklı nesnenin bir sıraya dizilişlerinin sayısı **n!** olur. n farklı nesneden r tanesi seçilip sıralanacaksa **r'li permütasyon** kullanılır:\n\n`P(n, r) = n! / (n − r)!`\n\nPermütasyonda **sıra önemlidir**. 7 kişilik bir kulüpten başkan, başkan yardımcısı ve sekreter seçmek P(7, 3) = 7 · 6 · 5 = 210 yolla yapılır; çünkü aynı üç kişi farklı görevlere gelirse farklı bir sonuç oluşur.\n\nKoşullu dizilişlerde iki kural çok iş görür:\n\n- **Yan yana olmalılar:** Bu nesneleri tek bir blok say, bloğu diğerleriyle diz, sonra blok içini kendi arasında sırala.\n- **Yan yana olmasınlar:** Tüm dizilişlerden yan yana oldukları dizilişleri çıkar."
    },
    {
      h: "Tekrarlı ve dairesel permütasyon",
      body: "Özdeş nesneler yer değiştirince yeni bir diziliş oluşmaz. n nesnenin n₁ tanesi bir türden, n₂ tanesi başka bir türden özdeş ise diziliş sayısı:\n\n`n! / (n₁! · n₂! · …)`\n\nANKARA kelimesinin 6 harfinden 3'ü A olduğu için bu harflerle 6! / 3! = 120 farklı kelime yazılır.\n\nn farklı nesnenin **yuvarlak bir masa** etrafındaki dizilişlerinde başlangıç noktası yoktur; bir kişi sabitlenir, kalanlar sıralanır: `(n − 1)!`. 6 kişi yuvarlak bir masaya 5! = 120 farklı şekilde oturur. Anahtarlık ya da kolye gibi ters çevrilebilen dizilişlerde sağ ve sol ayırt edilemediği için sonuç ikiye bölünür: `(n − 1)! / 2`.\n\n> TYT'de nasıl sorulur? Bir oturma düzeni, şifre oluşturma ya da yarışma sıralaması bağlamı verilir. Önce \"Sıra önemli mi?\" sorusunu sor: Önemliyse permütasyon, önemsizse kombinasyon kullanılır."
    }
  ],
  keyPoints: [
    "Ayrık seçenekler (ya … ya da) toplanır, art arda seçimler (ve) çarpılır.",
    "0! = 1, 1! = 1 ve n! = n · (n − 1)!",
    "n farklı nesne n! farklı şekilde sıralanır.",
    "P(n, r) = n! / (n − r)! (sıra önemli)",
    "Tekrarlı permütasyon: n! / (n₁! · n₂! · …)",
    "Dairesel permütasyon: (n − 1)!; ters çevrilebilen dizilişte (n − 1)! / 2",
    "Yan yana olsun: blok yap ve blok içini sırala; yan yana olmasın: tümden çıkar.",
    "Rakam sorularında 0 en büyük basamağa gelemez; kısıtlı basamaktan başla."
  ],
  pitfalls: [
    "Rakam sorularında 0'ın en büyük basamağa gelemeyeceğini unutmak.",
    "Yan yana koşulunda blok içindeki sıralamayı (2! gibi) çarpmayı unutmak.",
    "Yuvarlak masada n! kullanmak; dönmeyle elde edilen dizilişler aynıdır.",
    "Ya … ya da durumlarında çarpmak, ve durumlarında toplamak.",
    "Özdeş harfleri olan kelimelerde tekrar eden harflerin faktöriyellerine bölmeyi unutmak."
  ],
  examples: [
    {
      q: "Ali ve Ece'nin de aralarında bulunduğu 5 kişi bir sıraya dizilecektir. Ali ile Ece'nin yan yana olmadığı kaç farklı diziliş vardır?",
      a: "Tüm dizilişler: 5! = 120.\n\nYan yana oldukları dizilişler: Ali ile Ece'yi tek blok sayarsak 4 birim 4! = 24 şekilde dizilir; blok içinde 2! = 2 sıralama vardır: 24 · 2 = 48.\n\nYan yana olmadıkları dizilişler: `120 − 48 = 72`"
    },
    {
      q: "ANKARA kelimesinin harfleri kullanılarak üç A harfinin yan yana olduğu kaç farklı kelime yazılabilir?",
      a: "Üç A'yı tek bir blok (AAA) sayalım. Dizilecek birimler AAA, N, K ve R'dir. Bunlar birbirinden farklı olduğu için 4! = 24 diziliş vardır.\n\nA'lar özdeş olduğundan blok içinde ayrıca sıralama yapılmaz. Cevap: **24**."
    }
  ],
  quiz: [
    {
      q: "{0, 1, 2, 3, 4} kümesinin elemanları kullanılarak rakamları birbirinden farklı üç basamaklı kaç çift sayı yazılabilir?",
      choices: ["24", "36", "30", "18", "48"],
      answer: 2,
      why: "Birler basamağı 0 ise yüzler basamağı için 4, onlar basamağı için 3 seçenek vardır: 12 sayı. Birler basamağı 2 ya da 4 ise yüzler basamağına 0 ve birlerdeki rakam gelemez (3 seçenek), onlar basamağına kalan 3 rakam gelir: 2 · 3 · 3 = 18. Toplam 12 + 18 = 30."
    },
    {
      q: "KELEBEK kelimesinin harfleri yer değiştirilerek anlamlı ya da anlamsız kaç farklı kelime yazılabilir?",
      choices: ["840", "210", "5040", "420", "630"],
      answer: 3,
      why: "7 harfin 2'si K, 3'ü E'dir. Diziliş sayısı 7! / (2! · 3!) = 5040 / 12 = 420 olur."
    },
    {
      q: "Anne, baba ve 4 çocuktan oluşan bir aile yuvarlak bir masanın etrafına oturacaktır. Anne ile baba yan yana oturmak istediğine göre kaç farklı oturma düzeni oluşturulabilir?",
      choices: ["24", "120", "96", "240", "48"],
      answer: 4,
      why: "Anne ile babayı tek blok sayarsak masada 5 birim olur ve bunlar (5 − 1)! = 24 şekilde oturur. Blok içinde anne ile baba 2! = 2 şekilde yer değiştirir: 24 · 2 = 48."
    },
    {
      q: "Bir okul kantininde 3 çeşit sandviç, 4 çeşit içecek ve 2 çeşit meyve vardır. Bir öğrenci bir sandviç ve yanına ya bir içecek ya da bir meyve alacaktır. Öğrenci kaç farklı seçim yapabilir?",
      choices: ["24", "18", "9", "12", "36"],
      answer: 1,
      why: "Sandviçin yanına içecek ya da meyveden yalnızca biri alınacağı için 4 + 2 = 6 seçenek vardır (toplama ilkesi). Sandviç seçimiyle birlikte 3 · 6 = 18 olur (çarpma ilkesi). 24 sonucu, üç üründen birer tane alındığı durumdur."
    },
    {
      q: "6 sporcunun katıldığı bir koşu yarışında birinci, ikinci ve üçüncü kaç farklı şekilde belirlenebilir? (Eşit derece yoktur.)",
      choices: ["120", "20", "216", "60", "720"],
      answer: 0,
      why: "Sıra önemli olduğu için permütasyon kullanılır: P(6, 3) = 6 · 5 · 4 = 120. 20 sonucu kombinasyondur ve derecelerin sırasını dikkate almaz."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Sayma ve Permütasyon",
      subtitle: "Sıra önemliyse diz",
      say: "Merhaba! Bu derste saymanın iki temel ilkesini, faktöriyeli ve permütasyonu öğreneceğiz. Rakam soruları, kelime dizilişleri ve yuvarlak masa problemleri TYT'nin sevdiği konulardır; hepsini adım adım çözeceğiz."
    },
    {
      type: "compare",
      title: "İki temel ilke",
      left: { label: "Toplama (ya … ya da)", items: ["Ayrık seçenekler", "4 tatlı ya da 3 içecek: 7"] },
      right: { label: "Çarpma (ve)", items: ["Art arda seçimler", "1 tatlı ve 1 içecek: 12"] },
      say: "Seçeneklerden yalnızca biri yapılacaksa sayıları toplarız: dört tatlıdan ya da üç içecekten biri yedi seçenek eder. Seçimler art arda yapılıyorsa çarparız: bir tatlı ve bir içecek on iki farklı seçim demektir."
    },
    {
      type: "formula",
      title: "Faktöriyel",
      formula: "n! = 1 · 2 · 3 · … · n",
      note: "0! = 1; 1! = 1; n! = n · (n − 1)!",
      say: "n faktöriyel, birden n'ye kadar olan doğal sayıların çarpımıdır. Sıfır faktöriyel ve bir faktöriyel, ikisi de bire eşittir. Faktöriyelli kesirlerde büyük faktöriyeli küçüğe kadar açarak sadeleştiririz."
    },
    {
      type: "formula",
      title: "r'li permütasyon",
      formula: "P(n, r) = n! / (n − r)!",
      note: "Sıra önemli: başkan, yardımcı, sekreter",
      say: "n farklı nesneden r tanesini seçip sıraladığımızda permütasyon kullanırız. Yedi kişiden başkan, yardımcı ve sekreter seçmek yedi çarpı altı çarpı beş, yani iki yüz on farklı yolla yapılır."
    },
    {
      type: "bullets",
      title: "Özel dizilişler",
      items: ["Özdeş nesneler: n! / (n₁! · n₂!)", "Yuvarlak masa: (n − 1)!", "Yan yana: blok yap, içini sırala", "Yan yana olmasın: tümden çıkar"],
      say: "Özdeş nesneler varsa toplam faktöriyeli, tekrar edenlerin faktöriyellerine böleriz. Yuvarlak masada bir kişiyi sabitleyip kalanları sıralarız. Yan yana olacakları tek blok sayarız; yan yana olmasın deniyorsa tüm durumlardan yan yana olanları çıkarırız."
    },
    {
      type: "example",
      title: "Yuvarlak masa",
      q: "5 arkadaş yuvarlak masada; Ali ile Ece yan yana. Kaç düzen var?",
      a: "(4 − 1)! · 2! = 6 · 2 = 12",
      say: "Ali ile Ece'yi tek blok sayınca masada dört birim kalır. Yuvarlak masada bunlar üç faktöriyel, yani altı şekilde oturur. Ali ile Ece kendi aralarında iki şekilde yer değiştirir; sonuç on iki olur."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Ya da → topla, ve → çarp", "Sıra önemli → permütasyon", "Özdeşler → faktöriyellerine böl", "Yuvarlak masa → (n − 1)!"],
      say: "Özetleyelim: Ya da gördüğünde topla, ve gördüğünde çarp. Sıra önemliyse permütasyon kullan. Özdeş nesnelerde tekrar sayılarının faktöriyellerine böl. Yuvarlak masada bir kişiyi sabitle. Şimdi mini teste geçebilirsin!"
    }
  ]
});

TYT.topic({
  unit: "mat-veri-u5",
  id: "mat-kombinasyon",
  title: "Kombinasyon ve Uygulamaları",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Sıranın önemsiz olduğu seçimleri kombinasyonla saymayı, kombinasyonun özelliklerini, grup oluşturma ve geometri uygulamalarını öğreneceksin.",
  goals: [
    "Bir seçim probleminde sıranın önemli olup olmadığına karar verir.",
    "Kombinasyon değerlerini ve özelliklerini kullanarak hesaplama yapar.",
    "Koşullu grup oluşturma problemlerini durumlara ayırarak çözer.",
    "Nokta, doğru ve çokgen sorularında kombinasyonu uygular."
  ],
  sections: [
    {
      h: "Kombinasyon nedir?",
      body: "n farklı nesneden r tanesinin **sırası önemsiz** biçimde seçilmesine **r'li kombinasyon** denir:\n\n`C(n, r) = n! / (r! · (n − r)!)`\n\nPermütasyonla ilişkisi: Seçilen r nesne kendi arasında r! şekilde sıralanabildiği için `P(n, r) = C(n, r) · r!` olur. 7 kişiden 3 kişilik bir **komisyon** seçmek C(7, 3) = 35 yolla yapılır; aynı 7 kişiden **başkan, yardımcı ve sekreter** seçmek ise 35 · 3! = 210 yolla yapılır.\n\nKombinasyon aynı zamanda alt küme sayısıdır: n elemanlı bir kümenin r elemanlı alt kümelerinin sayısı C(n, r) olur. Kümede elemanların sırası önemli olmadığı için {a, b} ile {b, a} aynı kümedir."
    },
    {
      h: "Temel özellikler",
      body: "Hesaplarda en çok şu özellikler kullanılır:\n\n- `C(n, 0) = C(n, n) = 1`\n- `C(n, 1) = C(n, n − 1) = n`\n- `C(n, 2) = n(n − 1) / 2`\n- **Simetri:** `C(n, r) = C(n, n − r)`. Örneğin C(10, 8) = C(10, 2) = 45.\n- `C(n, a) = C(n, b)` ise **a = b ya da a + b = n** olur.\n- `C(n, 0) + C(n, 1) + … + C(n, n) = 2ⁿ` (tüm alt kümelerin sayısı)\n- Pascal özdeşliği: `C(n, r) + C(n, r + 1) = C(n + 1, r + 1)`\n\nHesap yaparken küçük olan alt değeri kullan: C(12, 9) yerine C(12, 3) = (12 · 11 · 10) / (3 · 2 · 1) = 220 hesaplanır."
    },
    {
      h: "Grup oluşturma problemleri",
      body: "Farklı gruplardan seçim yapılıyorsa her gruptaki seçimler çarpılır. 5 kız ve 4 erkek arasından 2 kız ve 2 erkekten oluşan bir ekip C(5, 2) · C(4, 2) = 10 · 6 = 60 şekilde seçilir.\n\n- **Belirli bir kişi kesin bulunsun:** O kişiyi ekibe al, kalan yerleri diğerlerinden seç: C(n − 1, r − 1).\n- **Belirli bir kişi bulunmasın:** O kişiyi listeden çıkar: C(n − 1, r).\n- **En az koşulu:** Ya durumlara ayırıp topla ya da tüm seçimlerden istenmeyen durumları çıkar.\n- **Seç ve sırala:** Önce kombinasyonla seç, sonra seçilenleri r! ile sırala.\n\nGünlük hayattan bir bağlam: n takımlı bir ligde her takım diğerleriyle bir kez karşılaşırsa maç sayısı C(n, 2) olur. 18 takımlı tek devreli bir ligde C(18, 2) = 153 maç oynanır; çift devrede bu sayı 306'dır."
    },
    {
      h: "Geometri uygulamaları",
      body: "Herhangi üçü aynı doğru üzerinde olmayan n nokta ile çizilebilecek doğru sayısı C(n, 2), üçgen sayısı C(n, 3) olur.\n\nNoktaların bir kısmı aynı doğru üzerindeyse fazla sayılanlar düzeltilir. 8 noktadan 4'ü aynı doğru üzerinde ise:\n\n- Üçgen sayısı: C(8, 3) − C(4, 3) = 56 − 4 = 52 (doğrusal üç nokta üçgen oluşturmaz).\n- Doğru sayısı: C(8, 2) − C(4, 2) + 1 = 28 − 6 + 1 = 23 (doğrusal noktalar tek bir doğru belirler).\n\nn kenarlı bir çokgenin köşegen sayısı `C(n, 2) − n = n(n − 3) / 2` olur. Düzlemdeki n doğru en çok C(n, 2) noktada kesişir.\n\n> TYT'de nasıl sorulur? Bir ekip, komite, menü ya da turnuva bağlamı verilir. İlk soru hep aynıdır: \"Seçilenlerin sırası ya da görevi farklı mı?\" Farklı değilse kombinasyon kullan."
    }
  ],
  keyPoints: [
    "C(n, r) = n! / (r! · (n − r)!): sıra önemsiz seçim.",
    "P(n, r) = C(n, r) · r!",
    "C(n, r) = C(n, n − r); C(n, a) = C(n, b) ise a = b ya da a + b = n",
    "C(n, 0) + C(n, 1) + … + C(n, n) = 2ⁿ",
    "Belirli kişi kesin bulunsun: C(n − 1, r − 1); bulunmasın: C(n − 1, r)",
    "Doğru sayısı C(n, 2), üçgen sayısı C(n, 3); doğrusal noktalar için düzeltme yapılır.",
    "n kenarlı çokgenin köşegen sayısı n(n − 3) / 2",
    "Tek devreli ligde maç sayısı C(n, 2)"
  ],
  pitfalls: [
    "Görev dağılımı olan seçimlerde (başkan, yardımcı) kombinasyonla yetinip r! ile çarpmayı unutmak.",
    "En az koşulunda bir kişiyi önce seçip kalanları serbestçe seçerek aynı grubu birden fazla saymak.",
    "Doğrusal noktalardan doğru sayısını hesaplarken o doğrunun kendisini (+1) eklemeyi unutmak.",
    "C(n, a) = C(n, b) eşitliğinde yalnızca a = b durumunu düşünmek."
  ],
  examples: [
    {
      q: "5 kız ve 4 erkek öğrenci arasından 2 kız ve 2 erkekten oluşan bir ekip seçilecek, sonra bu 4 kişi bir fotoğraf için yan yana dizilecektir. Kaç farklı fotoğraf oluşabilir?",
      a: "Seçim: `C(5, 2) · C(4, 2) = 10 · 6 = 60`\n\nSeçilen 4 kişinin dizilişi: 4! = 24.\n\nToplam: `60 · 24 = 1440`. Seçmek kombinasyon, dizmek permütasyondur."
    },
    {
      q: "C(n, 4) = C(n, 6) olduğuna göre C(n, 2) kaçtır?",
      a: "4 ≠ 6 olduğundan simetri özelliği gereği 4 + 6 = n, yani n = 10 olur.\n\n`C(10, 2) = (10 · 9) / 2 = 45`"
    }
  ],
  quiz: [
    {
      q: "C(n, 2) = 28 olduğuna göre n kaçtır?",
      choices: ["7", "14", "28", "8", "9"],
      answer: 3,
      why: "n(n − 1) / 2 = 28 ⇒ n(n − 1) = 56 = 8 · 7 ⇒ n = 8."
    },
    {
      q: "Bir sınıfta 6 kız ve 5 erkek öğrenci vardır. Bilim şenliği için en az 2 kız öğrencinin bulunduğu 3 kişilik bir ekip kaç farklı şekilde seçilebilir?",
      choices: ["75", "165", "100", "120", "95"],
      answer: 4,
      why: "2 kız ve 1 erkek: C(6, 2) · C(5, 1) = 15 · 5 = 75. 3 kız: C(6, 3) = 20. Toplam 75 + 20 = 95. Kontrol: Tüm seçimler C(11, 3) = 165; hiç kız olmayan C(5, 3) = 10, bir kızlı 6 · C(5, 2) = 60 seçim vardır; 165 − 70 = 95."
    },
    {
      q: "16 takımın yer aldığı bir futbol liginde her takım diğer her takımla bir kez kendi sahasında, bir kez rakip sahada karşılaşmaktadır. Ligde toplam kaç maç oynanır?",
      choices: ["240", "120", "256", "480", "224"],
      answer: 0,
      why: "Tek devrede her iki takım bir kez karşılaşır: C(16, 2) = 120 maç. Çift devrede bu sayı iki katına çıkar: 240. Aynı sonuç, ev sahibi ve konuk takımın sıralı seçimi olan P(16, 2) = 16 · 15 ile de bulunur."
    },
    {
      q: "Bir düzlemde 9 nokta vardır ve bu noktalardan yalnızca 4 tanesi aynı doğru üzerindedir. Köşeleri bu noktalardan seçilen kaç farklı üçgen çizilebilir?",
      choices: ["84", "76", "80", "72", "88"],
      answer: 2,
      why: "Tüm üçlü seçimler C(9, 3) = 84 tanedir. Aynı doğru üzerindeki 4 noktadan seçilen C(4, 3) = 4 üçlü üçgen oluşturmaz: 84 − 4 = 80."
    },
    {
      q: "7 kişilik bir arkadaş grubundan 4 kişilik bir proje ekibi seçilecektir. Ayşe'nin ekipte kesinlikle bulunduğu, Burak'ın ise bulunmadığı kaç farklı ekip oluşturulabilir?",
      choices: ["20", "10", "15", "35", "5"],
      answer: 1,
      why: "Ayşe ekibe alınır, Burak listeden çıkarılır. Geriye kalan 5 kişiden 3 kişi seçilir: C(5, 3) = 10."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Kombinasyon",
      subtitle: "Sıra önemsizse seç",
      say: "Merhaba! Bu derste kombinasyonu, yani sıranın önemli olmadığı seçimleri sayacağız. Ekip kurma, turnuva ve geometri sorularında kombinasyonu nasıl kullanacağını adım adım göreceksin. Permütasyonla farkını da örneklerle netleştireceğiz."
    },
    {
      type: "compare",
      title: "Permütasyon mu, kombinasyon mu?",
      left: { label: "Permütasyon", items: ["Sıra ya da görev önemli", "Başkan, yardımcı, sekreter", "7 kişiden: 210"] },
      right: { label: "Kombinasyon", items: ["Sıra önemsiz", "Üç kişilik komisyon", "7 kişiden: 35"] },
      say: "Yedi kişiden başkan, yardımcı ve sekreter seçersek görevler farklı olduğu için sıra önemlidir; iki yüz on yol vardır. Aynı yedi kişiden üç kişilik bir komisyon seçersek görev yoktur; yalnızca otuz beş yol vardır."
    },
    {
      type: "formula",
      title: "Kombinasyon formülü",
      formula: "C(n, r) = n! / (r! · (n − r)!)",
      note: "P(n, r) = C(n, r) · r!",
      say: "n nesneden r tanesini seçme sayısı, n faktöriyelin, r faktöriyel ile n eksi r faktöriyelin çarpımına bölünmesiyle bulunur. Seçtiklerimizi sonra sıralarsak r faktöriyel ile çarparak permütasyona ulaşırız."
    },
    {
      type: "bullets",
      title: "Bilmen gereken özellikler",
      items: ["C(n, 0) = C(n, n) = 1", "C(n, r) = C(n, n − r)", "C(n, a) = C(n, b) ⇒ a = b ya da a + b = n", "Tüm kombinasyonların toplamı 2ⁿ"],
      say: "n nesneden hiçbirini seçmenin de hepsini seçmenin de tek yolu vardır. r tane seçmek, seçilmeyecek n eksi r taneyi belirlemekle aynıdır. Bu yüzden iki kombinasyon eşitse ya alt değerler eşittir ya da toplamları n'dir."
    },
    {
      type: "example",
      title: "Ekip seçimi",
      q: "5 kız, 4 erkek: 2 kız ve 2 erkekli ekip kaç türlü seçilir?",
      a: "C(5, 2) · C(4, 2) = 10 · 6 = 60",
      say: "Kızlardan ikisini on farklı yolla, erkeklerden ikisini altı farklı yolla seçeriz. Seçimler art arda yapıldığı için sonuçları çarparız ve altmış farklı ekip buluruz. Ekip sıraya dizilecekse ayrıca dört faktöriyelle çarparız."
    },
    {
      type: "bullets",
      title: "Geometride kombinasyon",
      items: ["Doğru sayısı: C(n, 2)", "Üçgen sayısı: C(n, 3)", "Doğrusal noktalar için düzelt", "Köşegen sayısı: n(n − 3) / 2"],
      say: "Herhangi üçü aynı doğru üzerinde olmayan noktalardan iki tane seçmek bir doğru, üç tane seçmek bir üçgen verir. Aynı doğru üzerindeki noktalar varsa onlardan oluşan üçlüleri üçgen sayısından çıkarırız."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Sıra önemsiz → kombinasyon", "Seç, sonra sırala → C · r!", "En az → durumlara ayır ya da tümleyen", "Doğrusal noktaları düzelt"],
      say: "Özetleyelim: Sıra önemsizse kombinasyon kullan. Seçtikten sonra dizeceksen r faktöriyelle çarp. En az içeren sorularda durumlara ayır ya da tümleyenden git. Geometri sorularında doğrusal noktaları unutma. Şimdi mini test zamanı!"
    }
  ]
});

TYT.topic({
  unit: "mat-veri-u6",
  id: "mat-veri-analizi-istatistik",
  title: "Veri Analizi: Merkezî Eğilim, Yayılım ve Grafikler",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Aritmetik ortalama, medyan, mod, açıklık, çeyrekler açıklığı ve standart sapmayı; sütun, çizgi, daire, histogram ve kutu grafiklerini okuyup yorumlamayı öğreneceksin.",
  goals: [
    "Bir veri grubunun ortalamasını, medyanını ve modunu hesaplar ve uç değerin etkisini yorumlar.",
    "Açıklık, çeyrekler açıklığı ve standart sapma ile verinin yayılımını karşılaştırır.",
    "Verinin türüne ve araştırma sorusuna uygun grafiği seçer.",
    "Daire ve kutu grafiği gibi gösterimlerden bilgi çıkarır ve iki veri grubunu karşılaştırır."
  ],
  sections: [
    {
      h: "Merkezî eğilim ölçüleri",
      body: "Bir veri grubunu tek bir sayıyla özetlemek için üç ölçü kullanılır:\n\n- **Aritmetik ortalama:** Veriler toplamının veri sayısına bölümüdür.\n- **Medyan (ortanca):** Veriler küçükten büyüğe sıralandığında ortadaki değerdir. Veri sayısı çiftse ortadaki iki değerin ortalamasıdır.\n- **Mod (tepe değer):** En çok tekrar eden değerdir. Bir veri grubunun birden fazla modu olabilir ya da hiç modu olmayabilir.\n\n7 öğrencinin bir ayda okuduğu kitap sayıları şöyledir: 2, 5, 3, 8, 5, 4, 22. Sıraladığımızda 2, 3, 4, 5, 5, 8, 22 elde edilir.\n\n- Ortalama: 49 / 7 = 7\n- Medyan: Dördüncü sıradaki değer, yani 5\n- Mod: 5\n\nOrtalama, 22 gibi bir **uç (aykırı) değerden** çok etkilenir; medyan ise neredeyse hiç etkilenmez. Bu yüzden maaş ya da ev fiyatı gibi uç değer içeren verilerde medyan daha temsilî bir ölçüdür."
    },
    {
      h: "Yayılım ölçüleri",
      body: "Ortalamaları aynı olan iki veri grubu çok farklı dağılabilir. Yayılımı ölçmek için şu ölçüler kullanılır:\n\n- **Açıklık:** En büyük değer ile en küçük değerin farkıdır. Yukarıdaki veride 22 − 2 = 20.\n- **Çeyrekler açıklığı:** Sıralı verinin alt yarısının medyanı **alt çeyrek (Q₁)**, üst yarısının medyanı **üst çeyrek (Q₃)** olmak üzere Q₃ − Q₁ farkıdır. Tek sayıda veride medyan iki yarıya da katılmaz. Yukarıdaki veride alt yarı 2, 3, 4 ve üst yarı 5, 8, 22 olduğundan Q₁ = 3, Q₃ = 8 ve çeyrekler açıklığı 5'tir. Bu ölçü uç değerlerden pek etkilenmez; örneğin 22 yerine 100 yazılsa açıklık 98 olur, çeyrekler açıklığı yine 5 kalır.\n- **Standart sapma:** Verilerin ortalamadan ne kadar uzaklaştığının ölçüsüdür. Her verinin ortalamadan farkının karesi alınır, kareler toplanır, (n − 1)'e bölünür ve karekökü alınır. Standart sapma küçükse veriler ortalama etrafında toplanmıştır; büyükse veriler dağınıktır. Bütün veriler eşitse standart sapma 0'dır.\n\n> Dönüşüm kuralı: Her veriye aynı sayı eklenirse ortalama, medyan ve mod o sayı kadar artar; açıklık ve standart sapma değişmez. Her veri pozitif bir k sayısıyla çarpılırsa bütün bu ölçüler k ile çarpılır."
    },
    {
      h: "Grafik türleri",
      body: "Verinin türüne ve sorulan soruya göre uygun grafik seçilir:\n\n| Grafik | En uygun kullanım |\n| --- | --- |\n| Sütun grafiği | Kategorileri karşılaştırmak (illere göre nüfus) |\n| Çizgi grafiği | Zamana bağlı değişimi göstermek (aylık sıcaklık) |\n| Daire grafiği | Bir bütünün parçalarını göstermek (bütçe dağılımı) |\n| Histogram | Gruplanmış nicel veriyi göstermek; sütunlar bitişiktir |\n| Nokta grafiği | Az sayıda nicel veriyi tek tek göstermek |\n| Kutu grafiği | Dağılımı beş sayıyla özetlemek ve grupları karşılaştırmak |\n\nDaire grafiğinde bir dilimin merkez açısı `(parça / bütün) · 360°` ile bulunur. 360 kişinin katıldığı bir ankette her kişi 1°'lik bir dilime karşılık gelir.\n\n**Kutu grafiği** beş sayı özetini gösterir: en küçük değer, Q₁, medyan, Q₃ ve en büyük değer. Kutu Q₁ ile Q₃ arasındadır ve verilerin **ortadaki yarısını** kapsar; kutunun içindeki çizgi medyandır, kutudan çıkan bıyıklar en küçük ve en büyük değere uzanır. Kutu ne kadar darsa veriler ortada o kadar toplanmıştır."
    },
    {
      h: "Grafikten veri okuma",
      body: "Maarif programında istatistik bir **araştırma sorusu** etrafında kurgulanır: Soru belirlenir, veri toplanır, uygun grafikle gösterilir, ölçülerle özetlenir ve yorumlanır.\n\nÖrneğin 360 öğrencinin okula geliş biçimini gösteren daire grafiğinde merkez açılar şöyle olsun: otobüs 150°, yürüyerek 90°, servis 72°, özel araç 48°. Her öğrenci 1°'ye karşılık geldiği için otobüsle gelen 150, yürüyerek gelen 90 öğrenci vardır. Yürüyerek gelenler tüm öğrencilerin dörtte biridir (90 / 360 = 1/4).\n\n> TYT'de nasıl sorulur? Grafik ya da tablo metinle verilir; senden değer okuman, iki grubu ortalama ve yayılımla karşılaştırman ya da grafiği başka bir türe dönüştürmen istenir. Ölçeklere ve eksen başlıklarına dikkat et; yorumda yalnızca verinin desteklediği sonuçları kabul et."
    }
  ],
  keyPoints: [
    "Ortalama = veriler toplamı / veri sayısı",
    "Medyan için önce sırala; çift sayıda veride ortadaki iki değerin ortalaması alınır.",
    "Mod birden fazla olabilir ya da hiç olmayabilir.",
    "Uç değer ortalamayı çok, medyanı az etkiler.",
    "Açıklık = en büyük − en küçük; çeyrekler açıklığı = Q₃ − Q₁",
    "Standart sapma küçükse veriler ortalama çevresinde toplanmıştır; tüm veriler eşitse 0'dır.",
    "Her veriye aynı sayıyı eklemek açıklığı ve standart sapmayı değiştirmez.",
    "Daire grafiğinde merkez açı = (parça / bütün) · 360°",
    "Kutu grafiği: en küçük, Q₁, medyan, Q₃, en büyük"
  ],
  pitfalls: [
    "Medyanı veriyi sıralamadan, verilen sıradaki ortanca değer olarak almak.",
    "Ortalaması aynı olan iki grubun dağılımlarının da aynı olduğunu sanmak.",
    "Kutu grafiğinde kutunun uzunluğunu veri sayısı sanmak; kutu, verilerin ortadaki yarısının yayıldığı aralıktır.",
    "Daire grafiğinde dilim açısını doğrudan kişi sayısı sanmak; bu yalnızca bütün 360 iken geçerlidir.",
    "Kutu grafiğinden ortalama hakkında kesin yargıya varmak; kutu grafiği ortalamayı göstermez."
  ],
  examples: [
    {
      q: "Bir şehirde altı ayın ortalama sıcaklıkları (°C) şöyledir: Ocak 4, Şubat 5, Mart 9, Nisan 15, Mayıs 19, Haziran 24. Bu veriler için uygun grafik türünü belirleyip sıcaklığın en çok arttığı iki ardışık ayı ve verinin medyanını bulunuz.",
      a: "Zamana bağlı değişim gösterildiği için **çizgi grafiği** uygundur.\n\nArdışık aylar arasındaki artışlar sırasıyla 1, 4, 6, 4 ve 5 derecedir. En büyük artış **Mart ile Nisan** arasındadır (6 °C).\n\nVeriler zaten sıralıdır; veri sayısı 6 olduğundan medyan, ortadaki iki değerin ortalamasıdır: `(9 + 15) / 2 = 12 °C`"
    },
    {
      q: "Ortalaması 50 ve standart sapması 4 olan bir sınav puanları grubundaki her puana 5 puan ekleniyor. Yeni ortalama ve yeni standart sapma kaç olur?",
      a: "Her veriye aynı sayı eklenince dağılım olduğu gibi sağa kayar.\n\n- Yeni ortalama: 50 + 5 = **55**\n- Standart sapma değişmez: **4**\n\nVerilerin birbirine göre uzaklıkları değişmediği için açıklık da aynı kalır."
    }
  ],
  quiz: [
    {
      q: "Beş sayının aritmetik ortalaması 12'dir. Bu sayılara 18 sayısı da eklenirse yeni ortalama kaç olur?",
      choices: ["12", "15", "14", "12,5", "13"],
      answer: 4,
      why: "İlk beş sayının toplamı 5 · 12 = 60'tır. 18 eklenince toplam 78, veri sayısı 6 olur: 78 / 6 = 13."
    },
    {
      q: "Bir basketbolcunun son 8 maçta attığı sayılar şöyledir: 12, 18, 9, 22, 18, 15, 30, 12. Bu verinin medyanı ile açıklığının toplamı kaçtır?",
      choices: ["36", "37,5", "38", "35,5", "39"],
      answer: 1,
      why: "Sıralı veri: 9, 12, 12, 15, 18, 18, 22, 30. Veri sayısı çift olduğundan medyan (15 + 18) / 2 = 16,5'tir. Açıklık 30 − 9 = 21'dir. Toplam 16,5 + 21 = 37,5 olur."
    },
    {
      q: "İki sınıfın matematik sınavı puanlarına ait kutu grafiği değerleri tabloda verilmiştir.\n\n| Sınıf | En küçük | Q₁ | Medyan | Q₃ | En büyük |\n| --- | --- | --- | --- | --- | --- |\n| A | 35 | 55 | 68 | 80 | 95 |\n| B | 50 | 62 | 70 | 74 | 85 |\n\nBuna göre aşağıdakilerden hangisi kesinlikle doğrudur?",
      choices: ["A sınıfının aritmetik ortalaması B sınıfınınkinden küçüktür.", "B sınıfında 70'ten yüksek puan alan öğrenci yoktur.", "İki sınıfın puan açıklıkları eşittir.", "B sınıfının çeyrekler açıklığı A sınıfınınkinden küçüktür.", "A sınıfındaki öğrencilerin yarısından fazlası 80'in üzerinde puan almıştır."],
      answer: 3,
      why: "Çeyrekler açıklığı A'da 80 − 55 = 25, B'de 74 − 62 = 12'dir; B'nin puanları ortada daha toplu. Kutu grafiği ortalamayı vermez, bu yüzden ilk seçenek kesin değildir. B'de en büyük değer 85 olduğundan 70'in üzerinde puan vardır. Açıklıklar 60 ve 35'tir. A'da 80 üst çeyrektir; 80'in üzerinde öğrencilerin yaklaşık dörtte biri bulunur."
    },
    {
      q: "Bir okuldaki 480 öğrencinin en sevdiği spor dalını gösteren daire grafiğinde merkez açılar şöyledir: futbol 120°, basketbol 90°, voleybol 75°, yüzme 45°; kalan dilim tenise aittir. Buna göre tenisi seçen kaç öğrenci vardır?",
      choices: ["40", "30", "48", "60", "36"],
      answer: 0,
      why: "Tenis diliminin açısı 360° − (120° + 90° + 75° + 45°) = 360° − 330° = 30° olur. Öğrenci sayısı 480 · 30 / 360 = 40'tır."
    },
    {
      q: "Bir veri grubundaki her veriye 5 eklenirse aşağıdakilerden hangisi değişmez?",
      choices: ["Aritmetik ortalama", "Medyan", "Açıklık", "Mod", "En büyük değer"],
      answer: 2,
      why: "Her veriye aynı sayı eklenince bütün veriler 5 birim kayar. Ortalama, medyan, mod ve en büyük değer 5 artar; en büyük ile en küçük değerin farkı olan açıklık ise değişmez."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Veri Analizi",
      subtitle: "Ortalama, yayılım ve grafikler",
      say: "Merhaba! Bu derste bir veri grubunu sayılarla ve grafiklerle özetlemeyi öğreneceğiz. Ortalama, medyan ve modu; açıklık ve standart sapmayı; daire grafiğinden kutu grafiğine kadar TYT'de karşına çıkacak gösterimleri birlikte okuyacağız."
    },
    {
      type: "bullets",
      title: "Merkezî eğilim",
      items: ["Ortalama: toplam / veri sayısı", "Medyan: sıralı verinin ortası", "Mod: en çok tekrar eden değer", "Uç değer ortalamayı çeker"],
      say: "Ortalama, bütün verileri toplayıp veri sayısına bölerek bulunur. Medyan için önce verileri sıralarız ve ortadakini alırız. Mod en çok tekrar eden değerdir. Çok büyük ya da çok küçük bir uç değer ortalamayı çeker ama medyanı pek etkilemez."
    },
    {
      type: "example",
      title: "Kitap verisi",
      q: "2, 3, 4, 5, 5, 8, 22 → ortalama, medyan, mod?",
      a: "Ortalama 7; medyan 5; mod 5",
      say: "Toplam kırk dokuz, veri sayısı yedi; ortalama yedi çıkar. Sıralı veride ortadaki değer beş, en çok tekrar eden değer de beş. Yirmi iki uç değeri ortalamayı yukarı çekmiş, medyan ise grubun tipik değerini daha iyi anlatıyor."
    },
    {
      type: "compare",
      title: "Yayılım ölçüleri",
      left: { label: "Açıklık", items: ["En büyük − en küçük", "Uç değerden etkilenir"] },
      right: { label: "Çeyrekler açıklığı", items: ["Q₃ − Q₁", "Ortadaki yarının genişliği", "Uç değerden pek etkilenmez"] },
      say: "Açıklık, en büyük ve en küçük değer arasındaki farktır; uç değerlerden çok etkilenir. Çeyrekler açıklığı ise üst çeyrekten alt çeyreği çıkararak bulunur ve verilerin ortadaki yarısının ne kadar yayıldığını gösterir."
    },
    {
      type: "bullets",
      title: "Standart sapma fikri",
      items: ["Verilerin ortalamadan uzaklığı", "Küçükse veriler toplu", "Büyükse veriler dağınık", "Her veriye sayı eklemek değiştirmez"],
      say: "Standart sapma, verilerin ortalamadan ne kadar uzaklaştığını anlatır. Küçük standart sapma verilerin ortalama çevresinde toplandığını, büyük standart sapma dağınık olduğunu gösterir. Her veriye aynı sayıyı eklersen ortalama kayar ama standart sapma değişmez."
    },
    {
      type: "bullets",
      title: "Hangi grafik?",
      items: ["Sütun: kategorileri karşılaştır", "Çizgi: zamana bağlı değişim", "Daire: bütünün parçaları", "Kutu: beş sayı özeti"],
      say: "Kategorileri karşılaştırırken sütun grafiği, zamanla değişimi gösterirken çizgi grafiği kullanırız. Bütünün parçaları için daire grafiği uygundur. Kutu grafiği ise en küçük değeri, alt çeyreği, medyanı, üst çeyreği ve en büyük değeri birlikte gösterir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Medyan için önce sırala", "Uç değer varsa medyan daha temsilî", "Çeyrekler açıklığı = Q₃ − Q₁", "Daire dilimi = oran · 360°"],
      say: "Özetleyelim: Medyanı bulmadan önce mutlaka sırala. Uç değer varsa medyan daha iyi bir özet sunar. Yayılımı açıklık, çeyrekler açıklığı ve standart sapmayla ölçeriz. Grafik sorularında önce ölçeği ve başlıkları oku. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "mat-veri-u6",
  id: "mat-olasilik",
  title: "Olasılık",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Örnek uzay, olay, klasik ve deneysel olasılık, tümleyen olay, birleşim kuralı ve bağımsız olayların olasılığını hesaplamayı öğreneceksin.",
  goals: [
    "Bir deneyin örnek uzayını ve olaylarını kümelerle ifade eder.",
    "Eş olumlu çıktılarda olasılığı sayma yöntemleriyle hesaplar.",
    "Tümleyen olay ve birleşim kuralını kullanarak en az bir içeren soruları çözer.",
    "Bağımsız olaylarda olasılıkları çarpar ve deneysel olasılığı teorik olasılıkla karşılaştırır."
  ],
  sections: [
    {
      h: "Temel kavramlar",
      body: "Olasılığın dili kümelerle kurulur:\n\n- **Deney:** Sonucu önceden kesin olarak bilinemeyen işlemdir (zar atma, torbadan bilye çekme).\n- **Çıktı:** Deneyin olası her bir sonucudur.\n- **Örnek uzay (E):** Tüm çıktıların kümesidir. Bir zar için E = {1, 2, 3, 4, 5, 6}.\n- **Olay:** Örnek uzayın her alt kümesidir. Bir zarda asal sayı gelmesi olayı A = {2, 3, 5} kümesidir.\n- **Kesin olay** E'nin kendisi, **imkânsız olay** ise ∅'dir.\n- **Ayrık olaylar:** Aynı anda gerçekleşemeyen olaylardır, yani A ∩ B = ∅.\n\nOlaylar küme olduğu için birleşim, kesişim ve tümleme işlemleri olasılıkta da kullanılır: A ∪ B \"A **veya** B\", A ∩ B \"A **ve** B\", A' ise \"A'nın gerçekleşmemesi\" demektir."
    },
    {
      h: "Klasik olasılık",
      body: "Örnek uzaydaki çıktıların hepsi **eş olumlu** (gerçekleşme şansı eşit) ise\n\n`P(A) = s(A) / s(E)`\n\n- Her olay için `0 ≤ P(A) ≤ 1` olur.\n- `P(∅) = 0` ve `P(E) = 1` olur.\n\nİki zar atıldığında örnek uzayda 6 · 6 = 36 sıralı ikili vardır. Toplamın 7 olduğu ikililer (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1) olduğu için olasılık 6 / 36 = 1/6 olur. (3, 4) ile (4, 3) **farklı** çıktılardır.\n\nTorbadan birden fazla bilye çekilen sorularda örnek uzay ve olay kombinasyonla sayılır. 5 kırmızı ve 3 beyaz bilyeden rastgele 2 bilye çekildiğinde ikisinin de kırmızı olma olasılığı C(5, 2) / C(8, 2) = 10 / 28 = 5/14 olur."
    },
    {
      h: "Tümleyen ve birleşim",
      body: "Bir olayın gerçekleşmeme olasılığı şöyle bulunur:\n\n`P(A') = 1 − P(A)`\n\nEn az bir ifadesini gördüğünde çoğu zaman tümleyenden gitmek en kısa yoldur: P(en az bir) = 1 − P(hiç). Üç madeni para atıldığında en az bir tura gelme olasılığı 1 − 1/8 = 7/8 olur.\n\nİki olaydan en az birinin gerçekleşme olasılığı kümelerdeki formüle benzer:\n\n`P(A ∪ B) = P(A) + P(B) − P(A ∩ B)`\n\nA ile B ayrık ise kesişim boş olduğundan P(A ∪ B) = P(A) + P(B) olur."
    },
    {
      h: "Bağımsız olaylar",
      body: "Bir olayın gerçekleşmesi diğerinin olasılığını değiştirmiyorsa iki olay **bağımsızdır** ve\n\n`P(A ∩ B) = P(A) · P(B)`\n\nolur. Zar atmak ile para atmak ya da iade edilerek yapılan çekilişler bağımsız olaylara örnektir. Torbadan **iade etmeden** art arda çekilişte ise ilk çekiliş torbadaki bilye sayısını değiştirdiği için olaylar bağımlıdır; ikinci olasılık güncellenmiş torbaya göre hesaplanır.\n\n> Dikkat: Ayrık ve bağımsız aynı şey değildir. Olasılıkları sıfırdan farklı iki ayrık olay bağımsız olamaz; biri gerçekleşince diğerinin olasılığı 0'a düşer."
    },
    {
      h: "Deneysel ve teorik olasılık",
      body: "Bir deney çok kez tekrarlandığında **deneysel olasılık**, olayın gözlenme sayısının deneme sayısına oranıdır. Klasik yolla hesaplanan değere ise **teorik olasılık** denir. Maarif programında vurgulandığı gibi, deneme sayısı arttıkça deneysel olasılık teorik olasılığa yaklaşır. Bir zar 600 kez atıldığında 6 sayısı 92 kez gelmişse deneysel olasılık 92 / 600 ≈ 0,15; teorik olasılık ise 1/6 ≈ 0,17 olur.\n\n> TYT'de nasıl sorulur? Günlük hayattan bir durum (hava tahmini, oyun, çekiliş, anket tablosu) verilir. Örnek uzayı doğru kurmak sorunun yarısıdır; ardından çıktıların sıralı mı sırasız mı sayılacağına karar ver."
    }
  ],
  keyPoints: [
    "P(A) = s(A) / s(E) (eş olumlu çıktılarda)",
    "0 ≤ P(A) ≤ 1; P(∅) = 0 ve P(E) = 1",
    "P(A') = 1 − P(A); en az bir = 1 − hiç",
    "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
    "Bağımsız olaylarda P(A ∩ B) = P(A) · P(B)",
    "İadesiz çekilişler bağımlıdır; ikinci olasılık güncellenmiş duruma göre hesaplanır.",
    "İki zarda örnek uzay 36 sıralı ikiliden oluşur; (3, 4) ile (4, 3) farklıdır.",
    "Deneme sayısı arttıkça deneysel olasılık teorik olasılığa yaklaşır."
  ],
  pitfalls: [
    "İki zar sorusunda (3, 4) ve (4, 3) çıktılarını tek çıktı saymak.",
    "Ayrık olaylarla bağımsız olayları karıştırmak.",
    "En az bir içeren sorularda durumları tek tek sayarken bazılarını atlamak; tümleyen daha güvenlidir.",
    "İadesiz çekilişte ikinci çekilişin olasılığını ilk torbaya göre hesaplamak.",
    "Deneysel olasılığı kesin teorik olasılık gibi yorumlamak."
  ],
  examples: [
    {
      q: "Bir madeni para 3 kez atılıyor. En az bir kez tura gelme olasılığı kaçtır?",
      a: "Örnek uzayda 2³ = 8 eş olumlu çıktı vardır.\n\nHiç tura gelmemesi yalnızca YYY çıktısıyla olur: olasılığı 1/8.\n\nTümleyenden: `P(en az bir tura) = 1 − 1/8 = 7/8`"
    },
    {
      q: "Bir torbada 5 kırmızı ve 3 beyaz bilye vardır. Torbadan rastgele 2 bilye çekildiğinde bilyelerden birinin kırmızı, diğerinin beyaz olma olasılığı kaçtır?",
      a: "Örnek uzay: C(8, 2) = 28.\n\nBir kırmızı ve bir beyaz seçme: C(5, 1) · C(3, 1) = 5 · 3 = 15.\n\n`P = 15 / 28`\n\nKontrol: İki kırmızı için 10, iki beyaz için 3 durum vardır; 10 + 3 + 15 = 28."
    }
  ],
  quiz: [
    {
      q: "İki zar birlikte atılıyor. Üst yüze gelen sayıların toplamının 9 olma olasılığı kaçtır?",
      choices: ["1/9", "1/6", "1/12", "5/36", "1/4"],
      answer: 0,
      why: "36 eş olumlu çıktıdan toplamı 9 olanlar (3, 6), (4, 5), (5, 4) ve (6, 3) çıktılarıdır. Olasılık 4 / 36 = 1/9 olur."
    },
    {
      q: "Bir torbada 4 kırmızı, 3 mavi ve 2 yeşil bilye vardır. Torbadan rastgele 2 bilye çekildiğinde ikisinin de aynı renkte olma olasılığı kaçtır?",
      choices: ["1/4", "1/3", "5/18", "7/18", "2/9"],
      answer: 2,
      why: "Örnek uzay C(9, 2) = 36 elemanlıdır. Aynı renk: C(4, 2) + C(3, 2) + C(2, 2) = 6 + 3 + 1 = 10. Olasılık 10 / 36 = 5/18 olur."
    },
    {
      q: "Bir hava durumu uygulamasına göre yarın Ankara'da yağmur yağma olasılığı %30, İzmir'de %20'dir. İki şehirdeki hava olayları bağımsız kabul edilirse yarın bu şehirlerden en az birinde yağmur yağma olasılığı kaçtır?",
      choices: ["0,50", "0,44", "0,06", "0,56", "0,38"],
      answer: 1,
      why: "Hiçbirinde yağmur yağmama olasılığı 0,7 · 0,8 = 0,56'dır. En az birinde yağma olasılığı 1 − 0,56 = 0,44 olur. 0,50 sonucu, kesişimi çıkarmadan olasılıkları toplamaktan gelir."
    },
    {
      q: "Bir öğrenci bir raptiyeyi 200 kez atıyor ve raptiye 120 kez ucu yukarı bakacak şekilde düşüyor. Buna göre aşağıdakilerden hangisi doğrudur?",
      choices: ["Raptiyenin ucunun yukarı gelme teorik olasılığı kesinlikle 0,6'dır.", "Sonraki 10 atışın tam 6'sında ucu yukarı gelir.", "Ucun aşağı gelmesi imkânsız bir olaydır.", "Ucun yukarı gelmesinin deneysel olasılığı 0,6'dır.", "Deneme sayısı artırılırsa deneysel olasılık mutlaka 0,6 olarak kalır."],
      answer: 3,
      why: "Deneysel olasılık 120 / 200 = 0,6'dır. Bu değer teorik olasılık için bir tahmindir, kesin değildir ve tek tek atışların sonucunu garanti etmez. Deneme sayısı arttıkça deneysel olasılık değişebilir ve teorik değere yaklaşır."
    },
    {
      q: "Bir sınıftaki 30 öğrenciden 18'i İngilizce, 12'si Almanca kursuna gidiyor; 6 öğrenci iki kursa birden gidiyor. Bu sınıftan rastgele seçilen bir öğrencinin bu kursların hiçbirine gitmeme olasılığı kaçtır?",
      choices: ["1/6", "2/5", "1/3", "1/10", "1/5"],
      answer: 4,
      why: "En az bir kursa gidenler 18 + 12 − 6 = 24 kişidir. Hiçbirine gitmeyenler 30 − 24 = 6 kişi olduğundan olasılık 6 / 30 = 1/5 olur."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Olasılık",
      subtitle: "Şansı sayılarla ölçmek",
      say: "Merhaba! Bu derste olasılığı, yani bir olayın gerçekleşme şansını sayılarla ölçmeyi öğreneceğiz. Örnek uzayı kurmaktan tümleyen olaya, bağımsız olaylardan deneysel olasılığa kadar TYT'nin sevdiği bütün araçları göreceğiz."
    },
    {
      type: "bullets",
      title: "Temel kavramlar",
      items: ["Örnek uzay: tüm çıktılar", "Olay: örnek uzayın alt kümesi", "Kesin olay E, imkânsız olay ∅", "Ayrık olaylar: kesişim boş"],
      say: "Bir deneyin bütün olası sonuçları örnek uzayı oluşturur. Olay, örnek uzayın bir alt kümesidir. Örnek uzayın kendisi kesin olay, boş küme imkânsız olaydır. Aynı anda gerçekleşemeyen olaylara ayrık olaylar denir."
    },
    {
      type: "formula",
      title: "Klasik olasılık",
      formula: "P(A) = s(A) / s(E)",
      note: "0 ≤ P(A) ≤ 1",
      say: "Çıktıların hepsi eşit şanslıysa istenen çıktı sayısını tüm çıktı sayısına böleriz. Bu yüzden olasılık her zaman sıfır ile bir arasındadır. İki zar atıldığında otuz altı sıralı çıktı vardır; üç dört ile dört üç farklı çıktılardır."
    },
    {
      type: "formula",
      title: "Tümleyen olay",
      formula: "P(A') = 1 − P(A)",
      note: "En az bir = 1 − hiç",
      say: "Bir olayın olmama olasılığı, birden olma olasılığı çıkarılarak bulunur. En az bir ifadesini gördüğünde hiç olmaması durumunu hesapla ve birden çıkar. Üç parada en az bir tura gelme olasılığı, bir eksi sekizde bir, yani sekizde yedidir."
    },
    {
      type: "compare",
      title: "Bağımsız mı, ayrık mı?",
      left: { label: "Bağımsız", items: ["Biri diğerini etkilemez", "P(A ∩ B) = P(A) · P(B)", "İadeli çekiliş"] },
      right: { label: "Ayrık", items: ["Birlikte gerçekleşemez", "P(A ∩ B) = 0", "Tek zar atışında 1 ya da 6 gelmesi"] },
      say: "Bağımsız olaylarda birinin gerçekleşmesi diğerinin şansını değiştirmez; ikisinin birlikte olma olasılığı olasılıkların çarpımıdır. Ayrık olaylar ise aynı anda gerçekleşemez. Olasılığı sıfırdan büyük iki ayrık olay asla bağımsız olamaz."
    },
    {
      type: "example",
      title: "Hava durumu",
      q: "Yağmur olasılığı Ankara'da %40, İzmir'de %50; olaylar bağımsız. En az birinde yağmur?",
      a: "1 − 0,6 · 0,5 = 1 − 0,3 = 0,7",
      say: "Önce hiçbir şehirde yağmur yağmama olasılığını buluruz: sıfır virgül altı çarpı sıfır virgül beş, yani sıfır virgül üç. Bunu birden çıkarınca en az bir şehirde yağmur yağma olasılığı sıfır virgül yedi olur."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["P(A) = istenen / tüm çıktılar", "En az bir → tümleyenden git", "Bağımsız → olasılıkları çarp", "Çok deneme → deneysel ≈ teorik"],
      say: "Özetleyelim: Olasılık, istenen çıktıların tüm çıktılara oranıdır. En az bir gördüğünde tümleyenden git. Bağımsız olaylarda olasılıkları çarp. Deneme sayısı arttıkça deneysel olasılık teorik olasılığa yaklaşır. Şimdi mini testle kendini dene!"
    }
  ]
});
