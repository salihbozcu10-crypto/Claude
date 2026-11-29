/*
 * Temel Matematik — Problemler
 * Birinci dereceden denklemler ve denklem kurma, sayı-kesir, yaş, yüzde-kâr-zarar-faiz,
 * karışım, işçi-havuz, hareket, grafik-tablo ve rutin olmayan (yeni nesil) problemler.
 */
TYT.unit({
  subject: "matematik",
  id: "mat-prob-u1",
  order: 200,
  title: "Denklem Kurma ve Temel Problemler",
  grade: 9,
  maarif: "Matematik 9. sınıf, Nicelikler ve Değişimler teması (doğrusal fonksiyonlarla ifade edilebilen denklem ve eşitsizlikleri içeren problemler)"
});

TYT.unit({
  subject: "matematik",
  id: "mat-prob-u2",
  order: 201,
  title: "Yüzde ve Karışım Problemleri",
  grade: 8,
  maarif: null
});

TYT.unit({
  subject: "matematik",
  id: "mat-prob-u3",
  order: 202,
  title: "İş ve Hareket Problemleri",
  grade: 9,
  maarif: null
});

TYT.unit({
  subject: "matematik",
  id: "mat-prob-u4",
  order: 203,
  title: "Veri ve Yeni Nesil Problemler",
  grade: 9,
  maarif: null
});

TYT.topic({
  unit: "mat-prob-u1",
  id: "mat-denklem-kurma",
  title: "Birinci Dereceden Denklemler ve Denklem Kurma",
  minutes: 45,
  level: 1,
  freq: 3,
  summary: "Birinci dereceden bir bilinmeyenli denklemleri çözmeyi, sözel ifadeleri cebirsel ifadelere çevirmeyi ve bütün problem türlerinde işine yarayacak dört adımlı denklem kurma stratejisini öğreneceksin.",
  goals: [
    "Birinci dereceden bir bilinmeyenli denklemleri eşitliğin korunumu ilkesiyle çözer.",
    "Sözel ifadeleri cebirsel ifadelere ve denklemlere dönüştürür.",
    "Bir problemdeki bilinmeyeni seçer, nicelikler arasındaki ilişkiyi denklemle modeller.",
    "Bulduğu çözümü problem bağlamında yorumlar ve anlamlılığını kontrol eder."
  ],
  sections: [
    {
      h: "Birinci dereceden denklem nedir?",
      body: "İçinde bilinmeyen bulunan ve yalnızca bazı değerler için doğru olan eşitliklere **denklem** denir. Bilinmeyenin en yüksek kuvveti 1 ise denklem **birinci derecedendir**. Genel biçimi:\n\n`ax + b = 0 (a ≠ 0)`\n\nBu denklemin tek çözümü `x = −b / a` olur. Denklemi çözerken eşitliğin iki tarafına **aynı işlemi** uygularsın: aynı sayıyı ekler ya da çıkarır, iki tarafı sıfırdan farklı aynı sayıyla çarpar ya da bölersin. Böylece eşitlik bozulmaz.\n\nÖrnek: `3(x − 2) + 5 = x + 9` denkleminde parantezi aç: 3x − 6 + 5 = x + 9. Bilinmeyenleri bir tarafta topla: 2x = 10, yani x = 5.\n\n> Dikkat: Paydalı denklemlerde her terimi paydaların EKOK'uyla çarp. Paydası olmayan bir terimi çarpmayı unutmak en sık yapılan hatadır."
    },
    {
      h: "Özel durumlar: çözüm yok ya da sonsuz çözüm",
      body: "Denklemi `ax + b = 0` biçimine getirdiğinde a'nın sıfır olup olmamasına göre üç durum vardır:\n\n| Durum | Sonuç | Örnek |\n| --- | --- | --- |\n| a ≠ 0 | Tek çözüm | 2x − 6 = 0 ⇒ x = 3 |\n| a = 0, b ≠ 0 | Çözüm yok (Ç = ∅) | 0 · x = 4 |\n| a = 0, b = 0 | Her gerçek sayı çözüm (Ç = ℝ) | 0 · x = 0 |\n\nTYT'de bu durum genellikle parametreyle sorulur: \"`(m − 2)x = m + 1` denkleminin çözüm kümesi boş küme ise m kaçtır?\" Katsayı sıfır olmalı (m = 2) ve sağ taraf sıfır olmamalıdır (2 + 1 = 3 ≠ 0). Cevap m = 2'dir."
    },
    {
      h: "Sözel ifadeyi matematiğe çevirme",
      body: "Problemlerin yarısı doğru çeviriyle çözülür. Sık kullanılan kalıplar:\n\n| Sözel ifade | Cebirsel karşılık |\n| --- | --- |\n| Bir sayının 3 fazlası | x + 3 |\n| Bir sayının 3 eksiği | x − 3 |\n| 3 eksiğinin 2 katı | 2(x − 3) |\n| 2 katının 3 eksiği | 2x − 3 |\n| Bir sayının yarısı | x / 2 |\n| Ardışık üç tam sayı | x, x + 1, x + 2 |\n| Ardışık üç çift (ya da tek) sayı | x, x + 2, x + 4 |\n| Çarpmaya ve toplamaya göre tersi | 1 / x ve −x |\n\nİşlem sırası cümlenin kuruluşuna göre değişir: \"3 eksiğinin 2 katı\" ile \"2 katının 3 eksiği\" farklı sayılardır. Cümlede hangi işlemin **önce** yapıldığını belirle."
    },
    {
      h: "Denklem kurma stratejisi",
      body: "Hangi problem türü olursa olsun şu dört adımı izle:\n\n1. **Oku ve ayıkla:** Ne isteniyor, hangi nicelikler veriliyor?\n2. **Bilinmeyeni seç:** Genellikle istenen niceliğe ya da en küçük parçaya x de. Kesirlerden kaçınmak için x yerine 6x gibi uygun katlar seçebilirsin.\n3. **İlişkiyi yaz:** \"eşittir, toplamı, farkı, katı\" gibi sözcükleri denkleme dönüştür. Birimlerin aynı olduğundan emin ol.\n4. **Çöz ve kontrol et:** Bulduğun değeri problemde yerine koy. Kişi sayısı negatif ya da kesirli çıkıyorsa bir yerde hata yapmışsındır.\n\n> İpucu: Seçenekleri tek tek yerine koyarak denemek de meşru bir stratejidir; özellikle zamanın darsa işe yarar."
    },
    {
      h: "Bağlam: gerçek hayattan bir model",
      body: "Bir mobil hat tarifesi aylık 150 TL sabit ücret ve her ek GB için 20 TL alıyor. Ayşe bu ay 290 TL ödediyse kaç ek GB kullanmıştır?\n\nEk GB sayısına x dersen ödeme `150 + 20x` olur. Denklem: 150 + 20x = 290 ⇒ 20x = 140 ⇒ x = 7.\n\nBu örnek aslında doğrusal bir ilişkidir: sabit bir başlangıç değeri ve her adımda sabit bir artış. Maarif programındaki **Nicelikler ve Değişimler** temasında çalıştığın doğrusal fonksiyonlar, problemlerdeki pek çok denklemin arka planıdır. Bu tür bilgiler sorularda bir tarife tablosu ya da afiş olarak da verilebilir; senden beklenen, bilgiyi denkleme çevirmektir."
    }
  ],
  keyPoints: [
    "ax + b = 0 (a ≠ 0) denkleminin tek çözümü x = −b / a'dır.",
    "İki tarafa aynı sayı eklenir, çıkarılır ya da iki taraf sıfırdan farklı aynı sayıyla çarpılıp bölünürse eşitlik korunur.",
    "a = 0 ve b ≠ 0 ise çözüm kümesi boş kümedir; a = 0 ve b = 0 ise her gerçek sayı çözümdür.",
    "Ardışık tam sayılar x, x + 1, x + 2; ardışık tek ya da çift sayılar x, x + 2, x + 4 diye yazılır.",
    "\"3 eksiğinin 2 katı\" 2(x − 3), \"2 katının 3 eksiği\" 2x − 3'tür.",
    "Denklem kurma: oku, bilinmeyeni seç, ilişkiyi yaz, çöz ve kontrol et."
  ],
  pitfalls: [
    "Paydalı denklemde paydaları eşitlerken paydası olmayan terimi genişletmeyi unutmak.",
    "Parantezin önündeki eksiyi yalnızca ilk terime dağıtmak: −(x − 3) = −x + 3'tür.",
    "\"Bir sayının 4 fazlasının yarısı\" ile \"yarısının 4 fazlası\"nı karıştırmak: (x + 4) / 2 ≠ x / 2 + 4.",
    "Bulunan sonucu bağlamda kontrol etmemek: kişi sayısı, yaş ya da adet kesirli veya negatif çıkamaz."
  ],
  examples: [
    {
      q: "Bir sayının 3 eksiğinin 4 katı, aynı sayının 2 katından 6 fazladır. Bu sayı kaçtır?",
      a: "Sayıya x de.\n\n- \"3 eksiğinin 4 katı\": 4(x − 3)\n- \"2 katından 6 fazla\": 2x + 6\n\n`4(x − 3) = 2x + 6 ⇒ 4x − 12 = 2x + 6 ⇒ 2x = 18 ⇒ x = 9`\n\nKontrol: 4 · 6 = 24 ve 2 · 9 + 6 = 24. Doğru."
    },
    {
      q: "(x − 1) / 2 + (x + 2) / 3 = 6 denklemini çöz.",
      a: "Paydaların EKOK'u 6'dır. Her terimi 6 ile çarp:\n\n`3(x − 1) + 2(x + 2) = 36`\n\n3x − 3 + 2x + 4 = 36 ⇒ 5x + 1 = 36 ⇒ 5x = 35 ⇒ x = 7.\n\nKontrol: (7 − 1) / 2 = 3 ve (7 + 2) / 3 = 3; toplam 6.\n\n> Sağ taraftaki 6'yı da 6 ile çarpmayı unutma; çoğu hata burada yapılır."
    }
  ],
  quiz: [
    {
      q: "3x − 7 = x + 5 denklemini sağlayan x değeri kaçtır?",
      choices: ["4", "5", "6", "7", "8"],
      answer: 2,
      why: "Bilinmeyenleri bir tarafa topla: 3x − x = 5 + 7 ⇒ 2x = 12 ⇒ x = 6."
    },
    {
      q: "(a − 3)x = a + 2 denkleminin çözüm kümesi boş küme olduğuna göre a kaçtır?",
      choices: ["3", "−2", "2", "−3", "5"],
      answer: 0,
      why: "Çözüm kümesinin boş olması için x'in katsayısı 0, sağ taraf 0'dan farklı olmalıdır. a − 3 = 0 ⇒ a = 3; bu durumda sağ taraf 5 ≠ 0 olur ve 0 · x = 5 hiçbir x için sağlanmaz. a = −2 için ise denklem −5x = 0 olur ve tek çözümü vardır."
    },
    {
      q: "Bir otopark, ilk saat için 40 TL, sonraki her saat için 15 TL ücret alıyor. Aracını otoparkta bırakan Kerem 115 TL ödediğine göre aracını kaç saat bırakmıştır? (Ücret tam saatler üzerinden hesaplanıyor.)",
      choices: ["2", "3", "4", "5", "6"],
      answer: 4,
      why: "n saat için ücret 40 + 15(n − 1) olur. 40 + 15(n − 1) = 115 ⇒ 15(n − 1) = 75 ⇒ n − 1 = 5 ⇒ n = 6. 5 diyen, ilk saati saymayı unutmuştur."
    },
    {
      q: "Ardışık üç çift sayının toplamı 78'dir. Bu sayıların en büyüğü kaçtır?",
      choices: ["26", "28", "24", "30", "32"],
      answer: 1,
      why: "Sayılar x, x + 2, x + 4 olsun: 3x + 6 = 78 ⇒ 3x = 72 ⇒ x = 24. Sayılar 24, 26, 28; en büyüğü 28'dir."
    },
    {
      q: "Bir şehirdeki iki bisiklet paylaşım uygulamasından A, aylık 200 TL abonelik ücreti ve kilometre başına 2 TL; B ise abonelik ücreti almadan kilometre başına 6 TL alıyor. Bir ayda kaç kilometre yol gidildiğinde iki uygulamanın toplam ücreti eşit olur?",
      choices: ["25", "40", "45", "50", "100"],
      answer: 3,
      why: "x km için A'nın ücreti 200 + 2x, B'nin ücreti 6x olur. 200 + 2x = 6x ⇒ 4x = 200 ⇒ x = 50. 50 km'den az yolda B, fazla yolda A daha ucuzdur."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Denklem Kurma",
      subtitle: "Sözcüklerden denkleme",
      say: "Merhaba! Bu derste birinci dereceden denklemleri çözmeyi ve bir problemi okuyup denkleme çevirmeyi öğreneceğiz. Bütün problem konuları bu beceriye dayandığı için bu ders, hepsinin anahtarı."
    },
    {
      type: "formula",
      title: "Temel biçim",
      formula: "ax + b = 0  ⇒  x = −b / a",
      note: "a ≠ 0 olmalı",
      say: "Birinci dereceden bir denklemi her zaman a çarpı x artı b eşittir sıfır biçimine getirebiliriz. a sıfırdan farklıysa tek çözüm vardır ve x, eksi b bölü a olur. Eşitliğin iki tarafına aynı işlemi yaptığımız sürece denge bozulmaz."
    },
    {
      type: "compare",
      title: "Katsayı sıfır olursa",
      left: { label: "Çözüm yok", items: ["a = 0, b ≠ 0", "0 · x = 4 gibi", "Ç = ∅"] },
      right: { label: "Sonsuz çözüm", items: ["a = 0, b = 0", "0 · x = 0", "Ç = ℝ"] },
      say: "x'in katsayısı sıfır olursa iki durum vardır. Sabit terim sıfır değilse denklem hiçbir sayı için sağlanmaz ve çözüm kümesi boş kümedir. Sabit terim de sıfırsa her gerçek sayı çözümdür. Parametreli sorularda bu ayrım sık sorulur."
    },
    {
      type: "bullets",
      title: "Çeviri kalıpları",
      items: ["3 fazlası: x + 3", "3 eksiğinin 2 katı: 2(x − 3)", "2 katının 3 eksiği: 2x − 3", "Ardışık çift sayılar: x, x + 2, x + 4"],
      say: "Sözel ifadeyi çevirirken cümledeki işlem sırasına dikkat et. Üç eksiğinin iki katı dediğimizde önce üç çıkarır, sonra ikiyle çarparız. İki katının üç eksiği ise önce ikiyle çarpıp sonra üç çıkarmaktır. Ardışık çift ya da tek sayılar ikişer ikişer artar."
    },
    {
      type: "steps",
      title: "Dört adımlı strateji",
      items: ["Oku ve istenen niceliği belirle", "Bilinmeyeni seç", "İlişkiyi denkleme yaz", "Çöz ve bağlamda kontrol et"],
      say: "Her problemde aynı dört adımı izle. Önce ne istendiğini belirle, sonra bilinmeyene bir harf ver. Cümledeki ilişkiyi denkleme dönüştür ve çöz. Son olarak sonucu probleme geri koyup mantıklı olup olmadığını kontrol et."
    },
    {
      type: "example",
      title: "Tarife sorusu",
      q: "150 TL sabit ücret + ek GB başına 20 TL. Fatura 290 TL ise kaç ek GB kullanılmış?",
      a: "150 + 20x = 290 ⇒ 20x = 140 ⇒ x = 7",
      say: "Sabit ücret yüz elli lira, her ek gigabayt yirmi lira. Ek gigabayt sayısına x dersek yüz elli artı yirmi x, iki yüz doksana eşit olur. Buradan yirmi x yüz kırk, x de yedi çıkar."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["ax + b = 0 ⇒ x = −b / a", "Katsayı sıfırsa: boş küme ya da ℝ", "İşlem sırasına göre çevir", "Sonucu bağlamda kontrol et"],
      say: "Özetleyelim: Birinci dereceden denklemin tek çözümü eksi b bölü a'dır. Katsayı sıfırsa çözüm ya yoktur ya da sonsuz çoktur. Sözel ifadeleri işlem sırasına göre çevir ve sonucu mutlaka kontrol et. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "mat-prob-u1",
  id: "mat-sayi-kesir-problemleri",
  title: "Sayı ve Kesir Problemleri",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Sayı problemlerinde bilinmeyen seçmeyi, bir bütünün kesirli parçalarıyla çalışmayı ve \"kalanın kesri\" tuzağını harçlık, depo ve bütçe gibi gerçek bağlamlarla öğreneceksin.",
  goals: [
    "Sayılar arasındaki kat, fark ve toplam ilişkilerini denklemle ifade eder.",
    "Bütünün kesri ile kalanın kesrini ayırt ederek hesaplar.",
    "Bütüne paydaların EKOK'u kadar birim vererek kesir problemlerini sadeleştirir.",
    "Kesirli ilişkileri harcama, depo ve bütçe gibi bağlamlarda yorumlar."
  ],
  sections: [
    {
      h: "Sayı problemlerinde bilinmeyen seçimi",
      body: "Sayı problemlerinde iki ya da daha fazla sayı arasındaki ilişki verilir. En küçük parçaya x demek çoğu zaman en kolay yoldur.\n\nÖrnek: İki sayıdan biri diğerinin 3 katından 4 fazladır, toplamları 52'dir. Küçük sayıya x dersen büyük sayı 3x + 4 olur: x + 3x + 4 = 52 ⇒ 4x = 48 ⇒ x = 12. Büyük sayı 40'tır.\n\nİki sayının toplamı ve farkı verildiğinde denklem kurmadan da sonuca gidebilirsin:\n\n`büyük = (toplam + fark) / 2`, `küçük = (toplam − fark) / 2`\n\nToplamı 50, farkı 14 olan sayılar (50 + 14) / 2 = 32 ve (50 − 14) / 2 = 18'dir."
    },
    {
      h: "Bütünün kesri ve kalanın kesri",
      body: "Kesir problemlerinin en önemli ayrıntısı, kesrin **neyin** kesri olduğudur.\n\n- \"Paranın 1/3'ünü harcadı\" ⇒ bütünün 1/3'ü gider, 2/3'ü kalır.\n- \"**Kalan** paranın 1/4'ünü harcadı\" ⇒ 2/3'ün 1/4'ü, yani 2/12 = 1/6 gider. Geriye 2/3 − 1/6 = 1/2 kalır.\n\nArt arda gelen \"kalanın\" ifadelerinde kalan oranları **çarparak** ilerlemek hızlıdır: 1/3'ü harcanıp kalanın 1/4'ü harcanırsa kalan `2/3 · 3/4 = 1/2` olur.\n\n> Dikkat: \"Kalanın\" sözcüğü yoksa her kesir bütüne aittir. 1/3 ve 1/4 harcandıysa kalan 1 − 1/3 − 1/4 = 5/12'dir."
    },
    {
      h: "Bütüne uygun sayı vermek",
      body: "Kesirlerle uğraşmamak için bütüne paydaların EKOK'u kadar birim verebilirsin. Paydalar 3 ve 4 ise bütüne 12 birim de. Sonra her adımı tam sayılarla izle ve en sonda bilinen gerçek değeri birime oranla.\n\nÖrnek: Bir öğrenci harçlığının 2/5'ini kitaba, kalanın 1/3'ünü ulaşıma harcıyor ve geriye 240 TL kalıyor. Harçlık 15 birim olsun: kitaba 6 birim gider, kalan 9 birimin 1/3'ü olan 3 birim ulaşıma gider, geriye 6 birim kalır. 6 birim 240 TL ise 1 birim 40 TL, harçlık 15 · 40 = 600 TL'dir."
    },
    {
      h: "Doluluk ve depo soruları",
      body: "Kesir problemlerinin sevilen bir türü, bir kabın belli bir kesrinin dolu olduğu durumlardır. Burada **kesirdeki değişim ile miktardaki değişim** eşleştirilir.\n\nÖrnek: Bir su deposunun 3/4'ü doludur. Depodan 140 litre su kullanılınca deponun 2/5'i dolu kalıyor. Kullanılan kısım deponun 3/4 − 2/5 = 15/20 − 8/20 = 7/20'sidir. 7/20'si 140 litre ise 1/20'si 20 litre, deponun tamamı 400 litredir.\n\nAynı mantık telefon şarjı, yakıt deposu ve okul bütçesi gibi bağlamlarda da geçerlidir: kullanılan miktar, iki kesrin **farkına** karşılık gelir; yeni kesre değil."
    },
    {
      h: "TYT'de nasıl sorulur?",
      body: "Yeni nesil sorularda kesirler çoğu zaman bir görselde (boyanmış kutucuklar, parçalara bölünmüş bir şerit) ya da bir harcama tablosunda verilir. Bu durumda önce bütünü belirle, sonra her bilginin bütüne mi kalana mı ait olduğunu işaretle.\n\nSık çıkan kalıplar:\n\n- \"Bir sayının 2/3'ü ile 1/2'sinin farkı 8\" ⇒ x · (2/3 − 1/2) = 8 ⇒ x / 6 = 8 ⇒ x = 48.\n- \"Kesrin payına ve paydasına aynı sayı eklendiğinde\" türü sorularda yeni kesri yazıp içler dışlar çarpımı yap.\n\n> İpucu: Cevap olarak bütün mü, harcanan kısım mı, kalan mı istendiğini soru kökünden bir kez daha oku."
    }
  ],
  keyPoints: [
    "Büyük sayı = (toplam + fark) / 2, küçük sayı = (toplam − fark) / 2.",
    "\"Kalanın\" ifadesi yoksa her kesir bütüne aittir.",
    "Art arda \"kalanın\" kesirlerinde kalan oranlar çarpılır: 1/3 ve kalanın 1/4'ü harcanırsa 2/3 · 3/4 = 1/2 kalır.",
    "Bütüne paydaların EKOK'u kadar birim vermek kesirlerden kurtarır.",
    "Doluluk sorularında kullanılan miktar, iki kesrin farkına karşılık gelir.",
    "Bir sayının a/b'si x · a/b; a/b'si k olan sayı k · b/a'dır."
  ],
  pitfalls: [
    "\"Kalanın 1/4'ü\"nü bütünün 1/4'ü gibi hesaplamak.",
    "Soruda istenen bütünken kalan ya da harcanan miktarı işaretlemek.",
    "Doluluk sorusunda kullanılan miktarı yeni kesre eşitlemek.",
    "Bütüne birim verirken paydaların EKOK'unu değil, rastgele bir sayıyı seçip kesirli birimlerle uğraşmak."
  ],
  examples: [
    {
      q: "Bir okulun gezi bütçesinin 1/4'ü ulaşıma, kalanın 2/3'ü konaklamaya ayrılıyor. Geriye kalan 7.500 TL yemeğe ayrıldığına göre gezi bütçesi kaç TL'dir?",
      a: "Bütçe 12 birim olsun (4 ve 3'ün EKOK'u).\n\n- Ulaşım: 12'nin 1/4'ü 3 birim; kalan 9 birim.\n- Konaklama: 9'un 2/3'ü 6 birim; kalan 3 birim.\n\n3 birim 7.500 TL ⇒ 1 birim 2.500 TL ⇒ bütçe 12 · 2.500 = **30.000 TL**.\n\nKısa yol: kalan oran `3/4 · 1/3 = 1/4`; bütçenin 1/4'ü 7.500 TL ise bütçe 30.000 TL'dir."
    }
  ],
  quiz: [
    {
      q: "Toplamları 64, farkları 18 olan iki sayıdan büyüğü kaçtır?",
      choices: ["23", "41", "46", "32", "37"],
      answer: 1,
      why: "Büyük sayı = (64 + 18) / 2 = 41, küçük sayı = (64 − 18) / 2 = 23. 23 küçük sayıdır."
    },
    {
      q: "Bir sayının 3/5'i ile 1/3'ünün farkı 12'dir. Bu sayı kaçtır?",
      choices: ["30", "36", "40", "45", "60"],
      answer: 3,
      why: "x · (3/5 − 1/3) = 12 ⇒ x · (9/15 − 5/15) = 12 ⇒ 4x / 15 = 12 ⇒ x = 45."
    },
    {
      q: "Bir elektrikli otomobilin bataryasının 5/6'sı doludur. Araç 180 km yol gittikten sonra bataryanın 1/3'ü dolu kalıyor. Araç her kilometrede bataryanın aynı miktarını harcadığına göre bataryası tam doluyken en çok kaç km yol gidebilir?",
      choices: ["360", "300", "270", "400", "540"],
      answer: 0,
      why: "Harcanan kısım 5/6 − 1/3 = 5/6 − 2/6 = 1/2'dir. Bataryanın yarısı 180 km'ye yetiyorsa tamamı 360 km'ye yeter. 270 diyen, 180 km'yi harcanan kısma (1/2) değil, boş kalan kısma (2/3) bağlamıştır; 540 diyen ise 180 km'yi yeni kesre (1/3) eşitlemiştir."
    },
    {
      q: "Bir öğrenci ilk gün kitabın 1/4'ünü, ikinci gün kalan sayfaların 2/5'ini okuyor. Geriye 135 sayfa kaldığına göre kitap kaç sayfadır?",
      choices: ["240", "250", "270", "280", "300"],
      answer: 4,
      why: "Kalan oran 3/4 · 3/5 = 9/20'dir. Kitabın 9/20'si 135 sayfa ise 1/20'si 15 sayfa, tamamı 300 sayfadır. Kontrol: 300'ün 1/4'ü 75; kalan 225'in 2/5'i 90; geriye 135 kalır."
    },
    {
      q: "Bir ailenin aylık gelirinden yaptığı harcamalar sırasıyla tabloda verilmiştir.\n\n| Sıra | Harcama | Miktar |\n| --- | --- | --- |\n| 1 | Kira | Gelirin 1/3'ü |\n| 2 | Mutfak | Kalan paranın 1/4'ü |\n| 3 | Faturalar | Kalan paranın 1/5'i |\n\nBu harcamalardan sonra geriye 12.000 TL kaldığına göre ailenin aylık geliri kaç TL'dir?",
      choices: ["24.000", "27.000", "30.000", "36.000", "40.000"],
      answer: 2,
      why: "Her adımda \"kalanın\" kesri olduğu için kalan oranlar çarpılır: 2/3 · 3/4 · 4/5 = 2/5. Gelirin 2/5'i 12.000 TL ise gelir 30.000 TL'dir. Kontrol: kira 10.000, kalan 20.000; mutfak 5.000, kalan 15.000; faturalar 3.000, kalan 12.000."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Sayı ve Kesir Problemleri",
      subtitle: "Bütün mü, kalan mı?",
      say: "Merhaba! Bu derste sayı problemlerinde bilinmeyen seçmeyi ve kesir problemlerinin en sevilen tuzağı olan kalanın kesrini öğreneceğiz. Harçlıktan su deposuna kadar gerçek durumlar üzerinden ilerleyeceğiz."
    },
    {
      type: "formula",
      title: "Toplam ve fark verilirse",
      formula: "büyük = (T + F) / 2   küçük = (T − F) / 2",
      note: "T: toplam, F: fark",
      say: "İki sayının toplamı ve farkı verilmişse denklem kurmana bile gerek yok. Toplam ile farkı toplayıp ikiye bölersen büyük sayıyı, toplamdan farkı çıkarıp ikiye bölersen küçük sayıyı bulursun."
    },
    {
      type: "compare",
      title: "Bütünün kesri mi, kalanın kesri mi?",
      left: { label: "Bütünün kesri", items: ["1/3 ve 1/4 harcandı", "Kalan: 1 − 1/3 − 1/4 = 5/12"] },
      right: { label: "Kalanın kesri", items: ["1/3, sonra kalanın 1/4'ü", "Kalan: 2/3 · 3/4 = 1/2"] },
      say: "Soruda kalanın sözcüğü yoksa her kesir bütüne aittir ve kesirleri bütünden çıkarırız. Kalanın sözcüğü varsa her adımda kalan oranları çarparak ilerleriz. Aynı sayılarla iki farklı sonuç çıktığına dikkat et."
    },
    {
      type: "steps",
      title: "Bütüne birim verme",
      items: ["Paydaların EKOK'unu bul", "Bütüne o kadar birim de", "Her adımı tam sayılarla izle", "Bilinen miktarı birime oranla"],
      say: "Kesirlerle boğuşmak yerine bütüne paydaların ortak katı kadar birim ver. Sonra her harcamayı birim cinsinden hesapla. En sonda bilinen miktar kaç birime denk geliyorsa bir birimi bulur, bütünü kolayca hesaplarsın."
    },
    {
      type: "example",
      title: "Su deposu",
      q: "Depo 3/4 dolu. 140 L kullanılınca 2/5'i dolu kalıyor. Depo kaç litre?",
      a: "3/4 − 2/5 = 7/20 → 140 L ⇒ depo 400 L",
      say: "Deponun dörtte üçü doluyken beşte ikisi dolu kalmış. Aradaki fark yirmide yedi ve bu yüz kırk litreye karşılık geliyor. Yirmide biri yirmi litre olduğuna göre depo dört yüz litredir."
    },
    {
      type: "bullets",
      title: "Soru kökünü iyi oku",
      items: ["Bütün mü isteniyor?", "Harcanan mı isteniyor?", "Kalan mı isteniyor?", "Görseldeki şeridi kesre çevir"],
      say: "Kesir sorularında puan kaybının büyük kısmı, doğru hesaplayıp yanlış şeyi işaretlemekten gelir. Cevabı işaretlemeden önce sorunun bütünü mü, harcananı mı yoksa kalanı mı istediğini bir kez daha oku."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Toplam ve fark: kısa yol", "Kalanın kesri: oranları çarp", "Bütüne EKOK kadar birim ver", "Kesir farkı = miktar farkı"],
      say: "Özetleyelim: Toplam ve fark verildiğinde kısa yolu kullan. Kalanın kesrinde kalan oranları çarp. Bütüne uygun birim vererek kesirlerden kurtul. Doluluk sorularında kesirlerin farkı, değişen miktara eşittir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "mat-prob-u1",
  id: "mat-yas-problemleri",
  title: "Yaş Problemleri",
  minutes: 35,
  level: 2,
  freq: 2,
  summary: "Yaş problemlerinde zaman tablosu kurmayı, yaş farkının hiç değişmediğini ve yaşlar toplamının kişi sayısı kadar arttığı kuralını kullanmayı öğreneceksin.",
  goals: [
    "Yaş problemlerini geçmiş, şimdi ve gelecek sütunlu bir tabloyla modeller.",
    "Yaş farkının zamanla değişmediğini kullanarak denklem kurar.",
    "Kişi sayısı ve geçen süreye göre yaşlar toplamındaki değişimi hesaplar.",
    "Bulduğu yaşların bağlama uygunluğunu değerlendirir."
  ],
  sections: [
    {
      h: "Yaş problemlerinin üç altın kuralı",
      body: "Yaş problemleri birkaç basit gerçeğe dayanır:\n\n1. **Herkes aynı hızda yaşlanır.** t yıl sonra her kişinin yaşı t artar; t yıl önce herkes t yaş küçüktü.\n2. **Yaş farkı sabittir.** Annenin kızından 28 yaş büyük olduğu bilgisi bugün de 10 yıl sonra da doğrudur.\n3. **n kişinin yaşları toplamı t yılda n · t artar.** 4 kişilik bir ailenin yaşları toplamı 5 yıl sonra 20 artar.\n\nÜçüncü kuralda dikkat: O süre içinde doğan biri varsa bu kişi yalnızca doğduğundan beri geçen süre kadar katkı yapar. Yaşların **oranı** ise zamanla değişir: Bugün 4 katı olan bir ilişki, yıllar sonra 2 katına iner."
    },
    {
      h: "Tablo kurarak çözmek",
      body: "Yaş sorularının neredeyse tamamı aynı tabloyla çözülür. Satırlara kişileri, sütunlara zamanları yaz; bilinmeyeni **şimdiki yaşa** ver.\n\nÖrnek: Bir babanın yaşı oğlunun yaşının 5 katıdır. 8 yıl sonra babanın yaşı oğlunun yaşının 3 katı olacaktır. Oğul bugün kaç yaşındadır?\n\n| Kişi | Şimdi | 8 yıl sonra |\n| --- | --- | --- |\n| Oğul | x | x + 8 |\n| Baba | 5x | 5x + 8 |\n\n`5x + 8 = 3(x + 8) ⇒ 5x + 8 = 3x + 24 ⇒ 2x = 16 ⇒ x = 8`\n\nOğul 8, baba 40 yaşındadır. Kontrol: 8 yıl sonra 16 ve 48 olurlar; 48 = 3 · 16."
    },
    {
      h: "Yaş farkını kullanmak",
      body: "Yaş farkı sabit olduğu için \"Ben senin yaşındayken…\" türü sorular kolaylaşır. Bu cümlelerde geçen süre **tam olarak yaş farkı kadardır**.\n\nÖrnek: Ali, Berk'in şimdiki yaşındayken Berk 7 yaşındaydı. Ali bugün 23 yaşında ise Berk kaç yaşındadır?\n\nBerk'in yaşı B, yaş farkı d = 23 − B olsun. Ali'nin B yaşında olduğu an d yıl öncesidir; o zaman Berk B − d yaşındaydı:\n\n`B − (23 − B) = 7 ⇒ 2B = 30 ⇒ B = 15`\n\nÜç yaş eşit aralıklıdır: 7, 15, 23. Bu tür sorularda geçmişteki yaşın, küçüğün yaşının ve büyüğün yaşının eşit aralıklı sıralandığını fark etmek zaman kazandırır."
    },
    {
      h: "Toplam yaş ve kişi sayısı",
      body: "Bir grubun yaşları toplamı sorulduğunda kişi sayısıyla geçen süreyi çarp.\n\nÖrnek: 3 kardeşin bugünkü yaşları toplamı 27'dir. Kaç yıl sonra yaşları toplamı 51 olur? Toplam her yıl 3 artar: (51 − 27) / 3 = **8 yıl** sonra.\n\nAile sorularında asıl tuzak, sonradan doğan çocuktur. Bugün 4 kişilik bir ailenin yaşları toplamı 98 olsun ve ailede 2 yaşında bir çocuk bulunsun. 5 yıl önceki toplam sorulursa bu çocuk henüz doğmamıştır. Diğer üç kişinin bugünkü toplamı 96, 5 yıl önceki toplamı 96 − 3 · 5 = 81 olur. 98'den 4 · 5 = 20 çıkarıp 78 bulmak yanlıştır."
    },
    {
      h: "Bağlam ve kontrol",
      body: "Bağlam temelli sorularda yaş bilgisi doğum yılları, bir aile ağacı ya da bir kayıt tablosu üzerinden verilebilir. Doğum yılı verildiyse yaşı `olay yılı − doğum yılı` diye hesapla; iki kişinin doğum yılları farkı, yaş farklarıdır ve hiç değişmez.\n\nSonucu her zaman kontrol et: Yaşlar pozitif olmalı, ebeveyn ile çocuk arasında makul bir fark bulunmalıdır. Bir annenin yaşı 9 çıkıyorsa denklemi yanlış kurmuşsundur.\n\n> İpucu: \"x yıl önce\" ve \"x yıl sonra\" bilgilerini aynı tabloda ayrı sütunlara yaz. Satır ve sütun karışıklığı, yaş sorularındaki hataların başında gelir."
    }
  ],
  keyPoints: [
    "t yıl sonra herkesin yaşı t artar; t yıl önce herkesin yaşı t eksikti.",
    "İki kişinin yaş farkı hiçbir zaman değişmez.",
    "n kişinin yaşları toplamı t yılda n · t artar (o sürede herkes doğmuşsa).",
    "Bilinmeyeni şimdiki yaşa vermek tabloyu kurmayı kolaylaştırır.",
    "\"Ben senin yaşındayken\" sorularında geçen süre yaş farkına eşittir; üç yaş eşit aralıklı olur.",
    "Yaşların oranı zamanla değişir; yaş farkı değişmez."
  ],
  pitfalls: [
    "Kat ilişkisini ters yazmak: \"Anne, kızının 4 katı yaşında\" ⇒ A = 4K; K = 4A değil.",
    "Geçen süreyi yalnızca bir kişinin yaşına eklemek.",
    "Henüz doğmamış kişiyi geçmişteki yaş toplamına katmak.",
    "Yaşların oranının zamanla sabit kaldığını sanmak."
  ],
  examples: [
    {
      q: "Bir babanın yaşı, iki çocuğunun yaşları toplamının 3 katıdır. 6 yıl sonra babanın yaşı, çocuklarının yaşları toplamının 2 katı olacaktır. Babanın bugünkü yaşı kaçtır?",
      a: "Çocukların yaşları toplamı S olsun; baba 3S yaşındadır.\n\n6 yıl sonra baba 3S + 6 olur. İki çocuğun **her biri** 6 yaş alacağı için toplam 2 · 6 = 12 artar: S + 12.\n\n`3S + 6 = 2(S + 12) ⇒ 3S + 6 = 2S + 24 ⇒ S = 18`\n\nBaba bugün 3 · 18 = **54** yaşındadır. Kontrol: 6 yıl sonra baba 60, çocukların toplamı 30 olur; 60 = 2 · 30."
    }
  ],
  quiz: [
    {
      q: "Bir annenin yaşı kızının yaşının 3 katıdır. 12 yıl sonra annenin yaşı kızının yaşının 2 katı olacağına göre annenin bugünkü yaşı kaçtır?",
      choices: ["12", "24", "30", "32", "36"],
      answer: 4,
      why: "Kız x, anne 3x olsun: 3x + 12 = 2(x + 12) ⇒ 3x + 12 = 2x + 24 ⇒ x = 12. Anne 3 · 12 = 36 yaşındadır. 12 kızın yaşıdır."
    },
    {
      q: "Dört kişilik bir ailenin bugünkü yaşları toplamı 96'dır. Kaç yıl sonra bu ailenin yaşları toplamı 140 olur?",
      choices: ["9", "10", "11", "12", "44"],
      answer: 2,
      why: "Toplam her yıl 4 artar. Gereken artış 140 − 96 = 44; 44 / 4 = 11 yıl. 44 diyen, toplamın her yıl yalnızca 1 arttığını sanmıştır."
    },
    {
      q: "Bir mahalle kütüphanesinin gönüllü kayıtlarında Ece'nin doğum yılı 2012, Ece'nin dedesinin doğum yılı 1960 olarak yazılıdır. Yaşlar yıl farkıyla hesaplandığına göre hangi yıl dedenin yaşı Ece'nin yaşının 3 katı olur?",
      choices: ["2034", "2038", "2036", "2040", "2042"],
      answer: 1,
      why: "Yaş farkı 2012 − 1960 = 52'dir ve değişmez. Dede 3E, Ece E yaşındayken 3E − E = 52 ⇒ E = 26. Ece 26 yaşına 2012 + 26 = 2038'de girer; o yıl dede 78 yaşındadır ve 78 = 3 · 26."
    },
    {
      q: "Ali, Berk'in şimdiki yaşındayken Berk 10 yaşındaydı. Berk, Ali'nin şimdiki yaşına geldiğinde Ali 34 yaşında olacaktır. Ali'nin bugünkü yaşı kaçtır?",
      choices: ["26", "22", "24", "28", "30"],
      answer: 0,
      why: "Yaş farkı d olsun. Geçmiş, Berk'in yaşı, Ali'nin yaşı ve gelecek eşit aralıklıdır: 10, 10 + d, 10 + 2d, 10 + 3d. 10 + 3d = 34 ⇒ d = 8. Ali bugün 10 + 16 = 26, Berk 18 yaşındadır."
    },
    {
      q: "Bugün bir ailedeki anne, baba ve iki çocuğun yaşları toplamı 85'tir. Büyük çocuk 9, küçük çocuk 3 yaşındadır. 5 yıl önce bu ailedeki kişilerin yaşları toplamı kaçtı?",
      choices: ["65", "70", "62", "67", "72"],
      answer: 3,
      why: "Küçük çocuk 3 yaşında olduğu için 5 yıl önce henüz doğmamıştı. Diğer üç kişinin bugünkü toplamı 85 − 3 = 82; 5 yıl önceki toplamları 82 − 3 · 5 = 67. 85 − 4 · 5 = 65 diyen, doğmamış çocuğu hesaba katmıştır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Yaş Problemleri",
      subtitle: "Fark sabit, zaman herkese eşit",
      say: "Merhaba! Bu derste yaş problemlerini tek bir tabloyla çözmeyi öğreneceğiz. Üç basit kuralı bildiğinde bu sorular, TYT'nin en hızlı çözülen problemlerinden biri hâline gelir."
    },
    {
      type: "bullets",
      title: "Üç altın kural",
      items: ["t yıl sonra herkes t yaş büyür", "Yaş farkı hiç değişmez", "n kişinin toplamı t yılda n · t artar"],
      say: "Birinci kural, zaman herkes için aynı akar. İkinci kural, iki kişinin yaş farkı hiç değişmez. Üçüncü kural, n kişinin yaşları toplamı her yıl n kadar artar. Bu kuralların hepsi sorularda doğrudan kullanılır."
    },
    {
      type: "steps",
      title: "Tablo kurma",
      items: ["Satırlara kişileri yaz", "Sütunlara zamanları yaz", "Bilinmeyeni şimdiki yaşa ver", "Verilen ilişkiyi denkleme çevir"],
      say: "Satırlara kişileri, sütunlara geçmişi, bugünü ve geleceği yaz. Bilinmeyeni bugünkü yaşa verirsen diğer hücreleri kolayca doldurursun. Sonra sorudaki kat ilişkisini ilgili sütundan okuyup denklemini kurarsın."
    },
    {
      type: "example",
      title: "Baba ve oğul",
      q: "Baba, oğlunun 5 katı yaşında. 8 yıl sonra 3 katı olacak. Oğul kaç yaşında?",
      a: "5x + 8 = 3(x + 8) ⇒ 2x = 16 ⇒ x = 8; baba 40",
      say: "Oğlun yaşına x dersek baba beş x olur. Sekiz yıl sonra baba beş x artı sekiz, oğul x artı sekiz yaşında olur. Denklemi çözünce x sekiz çıkar; baba da kırk yaşındadır."
    },
    {
      type: "compare",
      title: "Değişen ve değişmeyen",
      left: { label: "Değişir", items: ["Yaşların oranı", "Yaşların toplamı"] },
      right: { label: "Değişmez", items: ["Yaş farkı", "Doğum yılları"] },
      say: "Zaman geçtikçe yaşların oranı ve toplamı değişir. Bugün dört katı olan bir oran, yıllar sonra iki katına iner. Ama yaş farkı ve doğum yılları hiç değişmez. Sorularda sabit kalanı yakalamak en kısa çözümü verir."
    },
    {
      type: "bullets",
      title: "Ben senin yaşındayken",
      items: ["Geçen süre = yaş farkı", "Üç yaş eşit aralıklı olur", "Örnek: 7, 15, 23"],
      say: "Ben senin yaşındayken diye başlayan sorularda geçen süre tam olarak yaş farkı kadardır. Bu yüzden geçmişteki yaş, küçüğün yaşı ve büyüğün yaşı eşit aralıklıdır. Örneğin yedi, on beş ve yirmi üç sekizer sekizer artar."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Tablo kur, bilinmeyeni bugüne ver", "Yaş farkı sabit", "Toplam yaş n · t artar", "Doğmamış kişiyi hesaba katma"],
      say: "Özetleyelim: Tablo kur ve bilinmeyeni bugüne ver. Yaş farkı hiç değişmez. Toplam yaş, kişi sayısı çarpı geçen süre kadar artar. Henüz doğmamış birini hesaba katmamaya dikkat et. Haydi mini teste!"
    }
  ]
});

TYT.topic({
  unit: "mat-prob-u2",
  id: "mat-yuzde-kar-zarar-faiz",
  title: "Yüzde, Kâr-Zarar ve Basit Faiz Problemleri",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Yüzde hesabını, ardışık zam ve indirimleri, maliyet üzerinden kâr-zarar hesabını ve basit faiz formülünü gerçek alışveriş, kampanya ve birikim bağlamlarında öğreneceksin.",
  goals: [
    "Bir çokluğun yüzdesini ve yüzde değişimini çarpan kullanarak hesaplar.",
    "Ardışık zam ve indirimlerin toplam etkisini çarpanlarla karşılaştırır.",
    "Kâr ve zarar oranlarını maliyet üzerinden hesaplar ve yorumlar.",
    "Basit faiz bağıntısıyla anapara, oran, süre ve faiz arasındaki ilişkiyi kullanır."
  ],
  sections: [
    {
      h: "Yüzde ve çarpan mantığı",
      body: "Yüzde, bir çokluğun **100 eşit parçasından** kaçının alındığını gösterir: %p = p / 100. Bir sayının %p'si `A · p / 100` ile bulunur.\n\nYüzde problemlerinin en hızlı aracı **çarpandır**:\n\n- %p artış ⇒ yeni değer = A · (1 + p / 100). %20 zam ⇒ ×1,2\n- %p azalış ⇒ yeni değer = A · (1 − p / 100). %15 indirim ⇒ ×0,85\n\nGeriye doğru sorularda çarpana bölersin: %25 zamlı fiyatı 500 TL olan ürünün eski fiyatı 500 / 1,25 = 400 TL'dir. Zamlı fiyattan %25 düşmek ise 375 TL verir; bu ikisini karıştırma."
    },
    {
      h: "Ardışık zam ve indirim",
      body: "Ardışık yüzde değişimlerinde yüzdeler **toplanmaz, çarpanlar çarpılır**.\n\n- %20 zam, ardından %20 indirim: 1,2 · 0,8 = 0,96 ⇒ fiyat %4 **düşer**.\n- %10 ve ardından %20 indirim: 0,9 · 0,8 = 0,72 ⇒ toplam indirim %28'dir, %30 değil.\n- Çarpma işleminde sıra sonucu değiştirmediği için önce zam sonra indirim ile önce indirim sonra zam aynı sonucu verir.\n\n> İpucu: Başlangıç değeri verilmemişse 100 de. 100 ile çalışırken bulduğun sayılar doğrudan yüzde olarak okunur."
    },
    {
      h: "Kâr ve zarar",
      body: "Ticari problemlerde temel bağıntı:\n\n`Satış fiyatı = Maliyet + Kâr` (zararda `Satış fiyatı = Maliyet − Zarar`)\n\nAksi belirtilmedikçe kâr ve zarar yüzdesi **maliyet (alış fiyatı) üzerinden** hesaplanır:\n\n`Kâr yüzdesi = Kâr / Maliyet · 100`\n\n- Maliyeti 800 TL olan ürün %25 kârla 800 · 1,25 = 1.000 TL'ye satılır.\n- 1.000 TL'ye satılan bir ürün %25 kârlıysa maliyeti 1.000 / 1,25 = 800 TL'dir; 1.000'in %25'ini çıkarıp 750 bulmak yanlıştır.\n\nEtiket fiyatından indirim yapılıyorsa önce indirimli satış fiyatını bul, sonra maliyetle karşılaştır. Maliyeti 600 TL olan ürüne 900 TL etiket konup %20 indirim yapılırsa satış 720 TL, kâr 120 TL, kâr oranı %20 olur."
    },
    {
      h: "Basit faiz",
      body: "Basit faizde faiz yalnızca **başlangıçtaki anapara** üzerinden işler; kazanılan faiz yeniden faiz getirmez.\n\n`F = A · n · t / 100`\n\nBurada A anapara, n yıllık faiz oranı (yüzde olarak), t yıl cinsinden süredir. Süre ay olarak verilirse t yerine `ay / 12` yazılır.\n\nÖrnek: 40.000 TL, yıllık %30 basit faizle 9 ay bankada kalırsa faiz `40.000 · 30 · (9/12) / 100 = 9.000 TL` olur. Hesapta biriken para (anapara + faiz) 49.000 TL'dir.\n\n> Dikkat: Soruda faiz mi yoksa çekilen toplam para mı isteniyor, ayırt et."
    },
    {
      h: "Bağlam: kampanyalar ve etiketler",
      body: "Bağlam temelli sorularda yüzde bilgisi çoğunlukla bir kampanya afişinde, fatura dökümünde ya da fiyat tablosunda verilir. Kampanyaları karşılaştırırken her birini **birim fiyata** ya da aynı miktar için ödenen toplam tutara çevir.\n\n- \"3 al 2 öde\": 3 ürüne 2 ürün parası ödenir; birim maliyet fiyatın 2/3'ü, indirim yaklaşık %33.\n- \"İkincisi %50 indirimli\": 2 ürüne 1,5 ürün parası ödenir; birim maliyet fiyatın 3/4'ü, indirim %25.\n\nBu yüzden birinci kampanya daha avantajlıdır. Ancak yalnızca 2 ürün alacaksan \"3 al 2 öde\" işine yaramaz; kampanyanın koşulunu da oku."
    }
  ],
  keyPoints: [
    "%p artış ⇒ ×(1 + p / 100); %p azalış ⇒ ×(1 − p / 100).",
    "Ardışık değişimlerde yüzdeler toplanmaz, çarpanlar çarpılır.",
    "Aynı oranda zam ve indirim, sıra fark etmeksizin fiyatı düşürür: %20 zam ve %20 indirim ⇒ %4 düşüş.",
    "Kâr ve zarar yüzdesi, aksi söylenmedikçe maliyet üzerinden hesaplanır.",
    "Zamlı ya da kârlı fiyattan geriye gitmek için çarpana bölünür.",
    "Basit faiz: F = A · n · t / 100; süre ay ise t = ay / 12.",
    "Başlangıç değeri yoksa 100 seçmek yüzdeleri doğrudan okutur."
  ],
  pitfalls: [
    "%20 zam ile %20 indirimin birbirini götürdüğünü sanmak.",
    "Kâr oranını satış fiyatı üzerinden hesaplamak; kâr oranı maliyete göredir.",
    "Zamlı fiyattan eski fiyata dönerken zam oranı kadar indirim yapmak: 500'den %25 düşmek, 500 / 1,25 ile aynı değildir.",
    "Basit faizde süreyi ay olarak bırakıp yıllık formüle yazmak."
  ],
  examples: [
    {
      q: "Bir mağaza, maliyeti 1.200 TL olan bir montun etiket fiyatını maliyetin %50 fazlası olarak belirliyor. Sezon sonunda etiket fiyatı üzerinden %20 indirim yapıyor. Mont indirimli fiyattan satılırsa mağazanın kâr oranı yüzde kaç olur?",
      a: "Etiket fiyatı: 1.200 · 1,5 = 1.800 TL.\n\nİndirimli satış fiyatı: 1.800 · 0,8 = 1.440 TL.\n\nKâr: 1.440 − 1.200 = 240 TL. Kâr oranı maliyete göre `240 / 1.200 · 100 = %20` olur.\n\nKısa yol: çarpanlar 1,5 · 0,8 = 1,2 ⇒ %20 kâr. %50 − %20 = %30 demek yanlıştır."
    },
    {
      q: "Bir öğrenci biriktirdiği 25.000 TL'yi yıllık %40 basit faizle bankaya yatırıyor. Kaç ay sonra hesabındaki toplam para 30.000 TL olur?",
      a: "Gereken faiz 30.000 − 25.000 = 5.000 TL.\n\n`5.000 = 25.000 · 40 · t / 100 ⇒ 5.000 = 10.000 · t ⇒ t = 1/2 yıl`\n\nYarım yıl **6 ay** demektir."
    }
  ],
  quiz: [
    {
      q: "Fiyatı önce %25 artırılan, ardından yeni fiyatı üzerinden %20 indirilen bir ürünün son fiyatı, ilk fiyatına göre nasıl değişmiştir?",
      choices: ["Değişmemiştir.", "%5 artmıştır.", "%5 azalmıştır.", "%45 artmıştır.", "%4 azalmıştır."],
      answer: 0,
      why: "Çarpanlar: 1,25 · 0,8 = 1. Son fiyat ilk fiyata eşittir. Yüzdeleri toplayıp %5 artış demek yanlıştır."
    },
    {
      q: "%20 kârla 960 TL'ye satılan bir ürünün maliyeti kaç TL'dir?",
      choices: ["720", "740", "760", "768", "800"],
      answer: 4,
      why: "Satış fiyatı maliyetin 1,2 katıdır: M · 1,2 = 960 ⇒ M = 800 TL. 960'tan %20 düşüp 768 bulmak, kârı satış fiyatına göre almak demektir."
    },
    {
      q: "Bir kırtasiyede tanesi 60 TL olan defterler için iki kampanya vardır:\n\n- Kampanya 1: 3 al 2 öde\n- Kampanya 2: Her defterde %30 indirim\n\nKampanyalar birlikte uygulanmamaktadır. 6 defter almak isteyen bir öğrenci avantajlı kampanyayı seçerse diğerine göre kaç TL daha az öder?",
      choices: ["6", "8", "10", "12", "18"],
      answer: 3,
      why: "Kampanya 1: 6 deftere 4 defter parası, 4 · 60 = 240 TL. Kampanya 2: 6 · 60 · 0,7 = 252 TL. Avantajlı olan Kampanya 1'dir; fark 252 − 240 = 12 TL."
    },
    {
      q: "40.000 TL, yıllık %36 basit faizle 8 ay bankada tutuluyor. Bu sürede elde edilen faiz kaç TL'dir?",
      choices: ["8.400", "9.000", "9.600", "10.800", "14.400"],
      answer: 2,
      why: "F = A · n · t / 100 ve t = 8 / 12 = 2/3 yıl. F = 40.000 · 36 · (2/3) / 100 = 9.600 TL. 14.400 bir yıllık faizdir."
    },
    {
      q: "Bir elektronik mağazası bir tabletin fiyatına önce %10 zam yapıyor. Bir hafta sonra zamlı fiyat üzerinden %10 indirim yapınca tabletin fiyatı 9.900 TL oluyor. Tabletin zamdan önceki fiyatı kaç TL'dir?",
      choices: ["9.900", "10.000", "10.100", "10.890", "11.000"],
      answer: 1,
      why: "Çarpanlar: 1,1 · 0,9 = 0,99. İlk fiyat P ise 0,99P = 9.900 ⇒ P = 10.000 TL. Aynı oranda zam ve indirimden sonra fiyat eski hâline dönmez, %1 düşer."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Yüzde, Kâr-Zarar ve Faiz",
      subtitle: "Yüzdeyi çarpana çevir",
      say: "Merhaba! Bu derste yüzde problemlerini, kâr ve zarar hesabını ve basit faizi öğreneceğiz. Hepsinin ortak anahtarı tek bir fikir: yüzdeyi bir çarpana çevirmek. Bu fikri kavradığında kampanya afişlerini ve banka tekliflerini de kolayca karşılaştırırsın."
    },
    {
      type: "compare",
      title: "Yüzdeyi çarpana çevir",
      left: { label: "Artış", items: ["%20 zam ⇒ ×1,2", "%5 artış ⇒ ×1,05"] },
      right: { label: "Azalış", items: ["%15 indirim ⇒ ×0,85", "%40 düşüş ⇒ ×0,6"] },
      say: "Yüzde yirmi zam, fiyatı bir virgül iki ile çarpmak demektir. Yüzde on beş indirim ise sıfır virgül seksen beş ile çarpmaktır. Böyle düşünürsen yeni fiyatı tek işlemde bulursun; eski fiyata dönmek için de aynı sayıya bölersin."
    },
    {
      type: "example",
      title: "Ardışık değişim",
      q: "Önce %20 zam, sonra %20 indirim. Fiyat nasıl değişir?",
      a: "1,2 · 0,8 = 0,96 ⇒ %4 azalır",
      say: "Ardışık değişimlerde yüzdeler toplanmaz, çarpanlar çarpılır. Bir virgül iki ile sıfır virgül sekizi çarparsak sıfır virgül doksan altı buluruz. Yani fiyat eski hâline dönmez, yüzde dört düşer."
    },
    {
      type: "formula",
      title: "Kâr ve zarar",
      formula: "Kâr yüzdesi = Kâr / Maliyet · 100",
      note: "Oran, aksi söylenmedikçe maliyete göre",
      say: "Kâr ya da zarar oranı, aksi söylenmedikçe maliyet üzerinden hesaplanır. Kârı maliyete bölüp yüzle çarparsın. Satış fiyatından maliyete dönerken satış fiyatını kâr çarpanına bölmeyi unutma."
    },
    {
      type: "formula",
      title: "Basit faiz",
      formula: "F = A · n · t / 100",
      note: "t yıl; ay verilirse t = ay / 12",
      say: "Basit faizde faiz yalnızca anapara üzerinden işler. Anaparayı, yıllık faiz oranını ve yıl cinsinden süreyi çarpıp yüze böleriz. Süre ay olarak verildiyse önce on ikiye bölerek yıla çevir."
    },
    {
      type: "bullets",
      title: "Kampanya okuma",
      items: ["3 al 2 öde: birim fiyat 2/3", "İkincisi %50: birim fiyat 3/4", "Karşılaştırmayı birim fiyatla yap"],
      say: "Kampanyaları karşılaştırırken hepsini birim fiyata çevir. Üç al iki öde kampanyasında bir ürün fiyatın üçte ikisine gelir. İkincisi yarı fiyat kampanyasında ise dörtte üçüne gelir. Böylece hangisinin avantajlı olduğu hemen görünür."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Yüzde = çarpan", "Ardışık değişim: çarpanları çarp", "Kâr oranı maliyete göre", "F = A · n · t / 100"],
      say: "Özetleyelim: Yüzdeyi çarpana çevir, ardışık değişimlerde çarpanları çarp. Kâr ve zarar oranını maliyete göre hesapla. Basit faizde anaparayı, oranı ve süreyi çarpıp yüze böl. Şimdi mini testle pekiştir!"
    }
  ]
});

TYT.topic({
  unit: "mat-prob-u2",
  id: "mat-karisim-problemleri",
  title: "Karışım Problemleri",
  minutes: 40,
  level: 2,
  freq: 2,
  summary: "Karışım ve alaşım problemlerinde saf madde miktarını izlemeyi; su ekleme, buharlaştırma ve iki karışımı birleştirme durumlarını tek bir denklem kalıbıyla çözmeyi öğreneceksin.",
  goals: [
    "Bir karışımdaki saf madde miktarını yüzde ve toplam miktardan hesaplar.",
    "Su ekleme, buharlaştırma ve madde ekleme durumlarında neyin sabit kaldığını belirler.",
    "İki karışımın birleşiminden oluşan yeni karışımın yüzdesini hesaplar.",
    "Karışım yüzdesini ağırlıklı ortalama olarak yorumlar ve oranları karşılaştırır."
  ],
  sections: [
    {
      h: "Temel kavram: saf madde miktarı",
      body: "Bir karışımda aradığımız maddenin (tuz, şeker, alkol, altın…) toplam miktara oranına karışımın **yüzdesi** (derişimi) denir.\n\n`Saf madde = Karışım miktarı · yüzde / 100`\n\n%20'lik 300 gram tuzlu suda 300 · 0,2 = 60 g tuz ve 240 g su vardır.\n\nKarışım problemlerinin tamamı tek bir ilkeye dayanır: **Saf madde miktarlarını ayrı ayrı izle.** Karışımlar birleştiğinde hem toplam miktarlar hem de saf madde miktarları toplanır; yüzdeler ise toplanmaz."
    },
    {
      h: "Tek denklem kalıbı",
      body: "İki karışımı birleştirdiğinde şu denklemi yazarsın:\n\n`m₁ · p₁ + m₂ · p₂ = (m₁ + m₂) · p`\n\nBurada m miktarları, p yüzdeleri gösterir. Bu kalıp, aşağıdaki özel durumların hepsini kapsar:\n\n| Durum | Nasıl yazılır? |\n| --- | --- |\n| Saf su eklemek | Su için p = %0 |\n| Saf madde eklemek | Madde için p = %100 |\n| Su buharlaştırmak | Su miktarı eksi işaretli, p = %0 |\n| Karışımdan dökmek | Aynı yüzdeli karışım eksi işaretli |\n\nÖrnek: %30'luk 200 g şekerli suya 100 g su eklenirse `200 · 30 + 100 · 0 = 300 · p` ⇒ p = 20, yani yeni karışım %20'liktir."
    },
    {
      h: "Neyin sabit kaldığını bul",
      body: "Su eklendiğinde ya da buharlaştırıldığında **saf madde miktarı değişmez**; yalnızca toplam miktar değişir. Bu yüzden bu sorular hızlı çözülür.\n\nÖrnek: %10'luk 500 g tuzlu sudan kaç gram su buharlaştırılırsa tuz oranı %25 olur? Tuz 50 g'dır ve sabittir. Yeni karışımda 50 g tuz %25'e karşılık geldiğine göre karışım 200 g olmalıdır. Buharlaşan su 500 − 200 = **300 g**'dır.\n\nKarışımdan bir miktar **karışım** dökülürse oran değişmez, yalnızca miktar azalır. Dökülen kısmın yerine su eklenirse oran düşer, saf madde eklenirse oran artar.\n\nÖrnek: %20'lik 100 g tuzlu sudan 25 g dökülüp yerine 25 g su ekleniyor. Dökülen 25 g karışımla 25 · 0,2 = 5 g tuz gider; kalan tuz 15 g, karışım yine 100 g olur. Yeni oran **%15**'tir. Dökülen kısmı yalnızca su sanıp oranı değişmemiş saymak sık yapılan bir hatadır."
    },
    {
      h: "Ağırlıklı ortalama ve kısa yol",
      body: "Karışımın yüzdesi, karışan yüzdelerin **miktarlarla ağırlıklandırılmış ortalamasıdır**. Bu yüzden sonuç her zaman iki yüzdenin arasında kalır ve miktarı fazla olan karışımın yüzdesine daha yakındır.\n\nİstenen yüzdeye ulaşmak için hangi oranda karıştırman gerektiğini \"uzaklık\" yöntemiyle de bulabilirsin: %20'lik ve %50'lik çözeltilerden %30'luk çözelti yapılacaksa 30'un 20'ye uzaklığı 10, 50'ye uzaklığı 20'dir. Miktarlar uzaklıklarla **ters** orantılıdır: %20'likten 2 birim, %50'likten 1 birim alınır.\n\nKontrol: 2 · 20 + 1 · 50 = 90 = 3 · 30. Doğru."
    },
    {
      h: "Bağlam: mutfak, sağlık, kuyumculuk",
      body: "Karışım mantığı günlük hayatın her yerindedir: limonata tarifindeki şeker oranı, dezenfektandaki alkol yüzdesi, serumdaki tuz derişimi, kuyumcudaki altının ayarı. **Ayar** sorularında saf altın oranı ayar / 24 kabul edilir; 22 ayar altında altın oranı 22/24'tür.\n\nTYT'de bu sorular bir tarif kartı, ürün etiketi ya da laboratuvar tablosuyla verilebilir. Etiketteki bilgiyi önce \"toplam miktar\" ve \"saf madde miktarı\" diye iki sütuna ayır.\n\n> İpucu: Kimyadaki kütlece yüzde derişim hesabı da aynı mantıktır. Disiplinler arası bir soru gelirse aynı kalıbı kullan."
    }
  ],
  keyPoints: [
    "Saf madde = karışım miktarı · yüzde / 100.",
    "Karışımlar birleşince miktarlar ve saf maddeler toplanır; yüzdeler toplanmaz.",
    "m₁ · p₁ + m₂ · p₂ = (m₁ + m₂) · p kalıbı bütün durumları kapsar.",
    "Saf su %0'lık, saf madde %100'lük karışım gibi düşünülür.",
    "Su ekleme ve buharlaştırmada saf madde miktarı sabittir.",
    "Karışımın yüzdesi iki yüzdenin arasındadır; miktarlar hedefe olan uzaklıklarla ters orantılıdır.",
    "Ayar: saf altın oranı = ayar / 24."
  ],
  pitfalls: [
    "%20'lik ve %40'lık karışımların sonucunu miktarlara bakmadan %30 sanmak.",
    "Buharlaştırmada saf maddenin de azaldığını düşünmek.",
    "Saf madde eklendiğinde toplam miktarı da artırmayı unutmak.",
    "Karışımdan dökülen kısmın oranı değiştirdiğini sanmak."
  ],
  examples: [
    {
      q: "%40'lık 300 g şekerli su ile %10'luk 600 g şekerli su karıştırılıyor. Elde edilen karışımın şeker oranı yüzde kaçtır?",
      a: "Şeker miktarları: 300 · 0,4 = 120 g ve 600 · 0,1 = 60 g. Toplam şeker 180 g, toplam karışım 900 g.\n\n`p = 180 / 900 · 100 = %20`\n\nSonuç 10 ile 40 arasında ve miktarı fazla olan %10'luk karışıma daha yakın; mantıklı."
    },
    {
      q: "%25'lik 400 g tuzlu suya kaç gram tuz eklenirse tuz oranı %40 olur?",
      a: "Eklenen tuza x de. Tuz, %100'lük bir karışım gibi davranır:\n\n`400 · 25 + x · 100 = (400 + x) · 40`\n\n10.000 + 100x = 16.000 + 40x ⇒ 60x = 6.000 ⇒ x = **100 g**.\n\nKontrol: Tuz 100 + 100 = 200 g, karışım 500 g; 200 / 500 = %40."
    }
  ],
  quiz: [
    {
      q: "%30'luk 200 g tuzlu suya kaç gram su eklenirse tuz oranı %12 olur?",
      choices: ["150", "200", "250", "300", "400"],
      answer: 3,
      why: "Tuz 200 · 0,3 = 60 g ve sabittir. 60 g tuz %12'ye karşılık geliyorsa karışım 60 / 0,12 = 500 g olmalıdır. Eklenen su 500 − 200 = 300 g."
    },
    {
      q: "%15'lik 600 g şekerli sudan 150 g su buharlaştırılıyor. Yeni karışımın şeker oranı yüzde kaçtır?",
      choices: ["%18", "%20", "%22,5", "%25", "%30"],
      answer: 1,
      why: "Şeker 600 · 0,15 = 90 g ve değişmez. Yeni karışım 600 − 150 = 450 g. Oran 90 / 450 = 0,2, yani %20."
    },
    {
      q: "Bir sağlık ocağında kullanılan dezenfektanın alkol oranı %70 olmalıdır. Depoda %90'lık alkol çözeltisinden 7 litre bulunmaktadır. Bu çözeltiye kaç litre saf su eklenirse %70'lik dezenfektan elde edilir?",
      choices: ["1", "1,5", "2", "2,5", "3"],
      answer: 2,
      why: "Alkol miktarı 7 · 0,9 = 6,3 litre ve sabittir. 6,3 litre alkol %70'e karşılık geliyorsa karışım 6,3 / 0,7 = 9 litre olmalıdır. Eklenecek su 9 − 7 = 2 litre."
    },
    {
      q: "%20'lik ve %60'lık iki tuzlu su çözeltisi karıştırılarak %30'luk 400 g çözelti hazırlanacaktır. %60'lık çözeltiden kaç gram kullanılmalıdır?",
      choices: ["40", "50", "60", "80", "100"],
      answer: 4,
      why: "%60'lıktan x g alınırsa %20'likten 400 − x g alınır: 20(400 − x) + 60x = 30 · 400 ⇒ 8.000 + 40x = 12.000 ⇒ x = 100 g. Uzaklık yöntemiyle: 30'un 20'ye uzaklığı 10, 60'a uzaklığı 30; miktarlar 3 : 1 oranındadır, yani 300 g ve 100 g."
    },
    {
      q: "Bir kuyumcu, 22 ayar altından 30 gram ile 14 ayar altından 18 gramı eritip karıştırıyor. Elde edilen yeni alaşım kaç ayardır? (Ayar, 24 birimlik alaşımdaki saf altın birimi sayısıdır.)",
      choices: ["19", "18", "20", "17", "21"],
      answer: 0,
      why: "Ayar, yüzde gibi ağırlıklı ortalama alınarak bulunur: (30 · 22 + 18 · 14) / (30 + 18) = (660 + 252) / 48 = 912 / 48 = 19. Ayarların düz ortalaması olan 18 yanlıştır; miktarı fazla olan 22 ayara daha yakın bir sonuç beklenir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Karışım Problemleri",
      subtitle: "Saf maddeyi izle",
      say: "Merhaba! Bu derste tuzlu su, şekerli su ve alaşım gibi karışım problemlerini öğreneceğiz. Bütün bu soruları saf madde miktarını izleyerek ve tek bir denklem kalıbıyla çözeceğiz."
    },
    {
      type: "formula",
      title: "Saf madde miktarı",
      formula: "saf madde = miktar · yüzde / 100",
      note: "%20'lik 300 g ⇒ 60 g madde",
      say: "Bir karışımdaki saf maddeyi bulmak için toplam miktarı yüzdeyle çarpıp yüze böleriz. Örneğin yüzde yirmilik üç yüz gram tuzlu suda altmış gram tuz vardır. Geri kalan iki yüz kırk gram ise sudur."
    },
    {
      type: "formula",
      title: "Tek kalıp",
      formula: "m₁ · p₁ + m₂ · p₂ = (m₁ + m₂) · p",
      note: "Su: %0 · Saf madde: %100",
      say: "İki karışımı birleştirirken saf madde miktarlarını toplarız, toplam miktarları da toplarız. Saf su eklemek, yüzde sıfırlık bir karışım eklemek gibidir. Saf madde eklemek ise yüzde yüzlük bir karışım eklemektir."
    },
    {
      type: "compare",
      title: "Ne değişir, ne sabit kalır?",
      left: { label: "Su ekle ya da buharlaştır", items: ["Saf madde sabit", "Toplam miktar değişir", "Oran değişir"] },
      right: { label: "Karışımdan dök", items: ["Oran sabit", "Madde ve su aynı oranda azalır"] },
      say: "Su ekler ya da buharlaştırırsan tuz miktarı aynı kalır, sadece toplam ve oran değişir. Karışımdan bir bardak dökersen ise oran değişmez; tuz da su da aynı oranda azalır. Sorunun hangi durumu anlattığını önce belirle."
    },
    {
      type: "example",
      title: "Buharlaştırma",
      q: "%10'luk 500 g tuzlu sudan kaç gram su buharlaşırsa oran %25 olur?",
      a: "Tuz 50 g ve sabit ⇒ yeni karışım 200 g ⇒ 300 g su buharlaşır",
      say: "Tuz miktarı elli gramdır ve buharlaşmada değişmez. Elli gram, yeni karışımın dörtte biri olacağına göre karışım iki yüz gram olmalıdır. Demek ki üç yüz gram su buharlaşmıştır."
    },
    {
      type: "bullets",
      title: "Ağırlıklı ortalama",
      items: ["Sonuç iki yüzdenin arasındadır", "Miktarı fazla olana daha yakındır", "Miktarlar uzaklıklarla ters orantılı"],
      say: "Karışımın yüzdesi ağırlıklı bir ortalamadır. Bu yüzden sonuç her zaman iki yüzdenin arasında çıkar ve miktarı fazla olana daha yakındır. Hedef yüzdeye olan uzaklıklar, alınacak miktarlarla ters orantılıdır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Saf maddeyi ayrı izle", "Yüzdeler toplanmaz", "Su %0, saf madde %100", "Buharlaşmada madde sabit"],
      say: "Özetleyelim: Saf madde miktarını ayrı izle, yüzdeleri asla doğrudan toplama. Suyu yüzde sıfır, saf maddeyi yüzde yüz olarak düşün. Buharlaşmada ve su eklemede madde miktarı sabit kalır. Şimdi mini teste geçelim!"
    }
  ]
});

TYT.topic({
  unit: "mat-prob-u3",
  id: "mat-isci-havuz-problemleri",
  title: "İşçi ve Havuz Problemleri",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "İşi birim zamanda yapılan iş miktarıyla (kapasiteyle) düşünmeyi; birlikte çalışma, sonradan katılma ve dolduran-boşaltan musluk durumlarını tek bir kalıpla çözmeyi öğreneceksin.",
  goals: [
    "Bir işi tek başına bitirme süresinden birim zamandaki iş miktarını hesaplar.",
    "Birlikte çalışma, ayrılma ve sonradan katılma durumlarını denklemle modeller.",
    "Dolduran ve boşaltan muslukları işaretli kapasitelerle karşılaştırır.",
    "İşçi sayısı, süre ve iş miktarı arasındaki doğru ve ters orantıları yorumlar."
  ],
  sections: [
    {
      h: "Temel fikir: birim zamanda yapılan iş",
      body: "Bir işi tek başına **a saatte** bitiren biri, bir saatte işin **1/a**'sını yapar. Bu değere o kişinin **kapasitesi** (iş hızı) denir.\n\n`İş = kapasite · zaman`\n\nBirlikte çalışan kişilerin kapasiteleri **toplanır**. Bir işi A tek başına a saatte, B tek başına b saatte bitiriyorsa ikisi birlikte t saatte bitirir:\n\n`1/a + 1/b = 1/t`\n\nÖrnek: A işi 6, B 12 saatte bitiriyor. Birlikte bir saatte 1/6 + 1/12 = 3/12 = 1/4 iş yapılır; iş **4 saatte** biter.\n\n> Dikkat: Süreler toplanmaz, kapasiteler toplanır. Birlikte geçen süre, her zaman en hızlı kişinin tek başına süresinden kısadır."
    },
    {
      h: "Toplam işe uygun sayı vermek",
      body: "Kesirlerle uğraşmamak için **toplam işe sürelerin EKOK'u** kadar birim ver. Yukarıdaki örnekte iş 12 birim olsun: A saatte 2, B saatte 1 birim yapar; birlikte saatte 3 birim yaparlar ve 12 birimlik iş 4 saatte biter.\n\nBu yöntem özellikle \"bir süre birlikte çalıştılar, sonra biri ayrıldı\" türü sorularda işini kolaylaştırır.\n\nÖrnek: A ve B yukarıdaki hızlarla 2 saat birlikte çalışıyor, sonra A ayrılıyor. 2 saatte 3 · 2 = 6 birim biter. Kalan 6 birimi B, saatte 1 birimle **6 saatte** bitirir. İş toplam 8 saatte tamamlanır."
    },
    {
      h: "İşçi sayısı, süre ve iş miktarı",
      body: "Aynı kapasitede çalışan işçilerde iş miktarı, işçi sayısı ve süre arasında şu bağıntı vardır:\n\n`(işçi sayısı · gün · günlük saat) / iş miktarı = sabit`\n\n- İşçi sayısı artarsa süre **ters orantılı** olarak azalır.\n- İş miktarı artarsa süre **doğru orantılı** olarak artar.\n\nÖrnek: 6 işçi bir duvarı 10 günde örüyor. Aynı hızdaki 15 işçi aynı duvarı 6 · 10 / 15 = **4 günde** örer. Aynı 6 işçi iki katı uzunluktaki bir duvarı 20 günde örer.\n\n> İpucu: İşçilerin kapasiteleri farklıysa (\"usta, çıraktan 2 kat hızlı çalışıyor\") ustaya 2, çırağa 1 birimlik kapasite ver."
    },
    {
      h: "Havuz problemleri",
      body: "Havuz problemleri, işçi problemlerinin musluklu hâlidir. Dolduran musluğun kapasitesi **artı**, boşaltan musluğun kapasitesi **eksi** işaretle yazılır.\n\nÖrnek: Bir musluk boş havuzu 4 saatte dolduruyor, dipteki tahliye musluğu dolu havuzu 6 saatte boşaltıyor. İkisi birlikte açıkken havuzun saatte `1/4 − 1/6 = 1/12`'si dolar; havuz **12 saatte** dolar.\n\nDikkat edilecek ayrıntılar:\n\n- Havuz başlangıçta yarı doluysa yapılacak iş 1 değil, 1/2'dir.\n- Boşaltma hızı doldurma hızından büyükse havuz hiç dolmaz.\n- Musluklar farklı saatlerde açılıyorsa her musluğun **açık kaldığı süreyi** ayrı ayrı yaz."
    },
    {
      h: "Bağlam: üretim ve paylaşım",
      body: "Bağlam temelli sorularda bu konu çoğu zaman gerçek bir üretim süreciyle karşına çıkar: iki yazıcının bir broşür baskısını paylaşması, bir proje ekibinde görev dağılımı ya da bir barajın dolması gibi. Bu sorularda önce her makinenin ya da kişinin **saatlik üretimini** bir tabloya yaz. Kapasite doğrudan adet olarak verildiyse (\"saatte 60 davetiye\") kesirle uğraşmana hiç gerek kalmaz.\n\nBirlikte yapılan bir işin ücreti genellikle **yapılan iş oranında** paylaştırılır. A saatte 2 birim, B saatte 1 birim iş yapıyorsa birlikte çalıştıkları sürede kazancın 2/3'ü A'ya, 1/3'ü B'ye düşer."
    }
  ],
  keyPoints: [
    "Bir işi a saatte bitirenin kapasitesi saatte 1/a iştir.",
    "Birlikte çalışmada kapasiteler toplanır: 1/a + 1/b = 1/t.",
    "Toplam işe sürelerin EKOK'u kadar birim vermek kesirlerden kurtarır.",
    "İşçi sayısı ile süre ters, iş miktarı ile süre doğru orantılıdır.",
    "Boşaltan musluk eksi kapasiteyle yazılır: 1/a − 1/b.",
    "Havuz kısmen doluysa yapılacak iş 1 değil, boş kalan kesirdir.",
    "Birlikte geçen süre, en hızlı kişinin tek başına süresinden kısadır."
  ],
  pitfalls: [
    "Süreleri toplamak ya da ortalamasını almak: 6 ve 12 saatte bitirenler birlikte 9 saatte değil, 4 saatte bitirir.",
    "Sonradan katılan ya da ayrılan kişinin çalıştığı süreyi yanlış yazmak.",
    "Boşaltan musluğu artı işaretle yazmak.",
    "Havuzun başlangıçta dolu olan kısmını hesaba katmamak."
  ],
  examples: [
    {
      q: "Bir işi Ayşe tek başına 10 günde, Burak tek başına 15 günde bitirebiliyor. İkisi birlikte işe başlıyor, 3 gün sonra Burak ayrılıyor. Ayşe kalan işi kaç günde bitirir?",
      a: "İşe 30 birim de (10 ve 15'in EKOK'u). Ayşe günde 3, Burak günde 2 birim yapar.\n\n- 3 günde birlikte: (3 + 2) · 3 = 15 birim.\n- Kalan iş: 30 − 15 = 15 birim.\n- Ayşe tek başına: 15 / 3 = **5 gün**.\n\nİş toplam 3 + 5 = 8 günde biter."
    },
    {
      q: "Boş bir havuzu A musluğu 4 saatte, B musluğu 6 saatte dolduruyor; C musluğu dolu havuzu 12 saatte boşaltıyor. Üç musluk birlikte açılırsa boş havuz kaç saatte dolar?",
      a: "Havuza 12 birim de. A saatte 3, B saatte 2 birim doldurur; C saatte 1 birim boşaltır.\n\nSaatlik net dolum: 3 + 2 − 1 = 4 birim.\n\n12 / 4 = **3 saat**. Kesirlerle: 1/4 + 1/6 − 1/12 = 4/12 = 1/3, yani havuz 3 saatte dolar."
    }
  ],
  quiz: [
    {
      q: "Bir işi A tek başına 12 saatte, B tek başına 24 saatte bitiriyor. İkisi birlikte bu işi kaç saatte bitirir?",
      choices: ["6", "7", "8", "9", "18"],
      answer: 2,
      why: "1/12 + 1/24 = 2/24 + 1/24 = 3/24 = 1/8. Birlikte saatte işin 1/8'ini yaparlar; iş 8 saatte biter. 18, sürelerin ortalamasıdır ve yanlıştır."
    },
    {
      q: "8 işçi bir işi 15 günde bitiriyor. Aynı kapasitedeki 12 işçi bu işin 2 katını kaç günde bitirir?",
      choices: ["10", "12", "15", "18", "20"],
      answer: 4,
      why: "Bir iş için 8 · 15 = 120 işçi-gün gerekir. İki katı iş 240 işçi-gündür. 12 işçiyle 240 / 12 = 20 gün sürer."
    },
    {
      q: "Yarısı dolu bir havuzun dolduran musluğu, boş havuzu tek başına 8 saatte dolduruyor. Havuzun dibindeki tahliye musluğu ise dolu havuzu 12 saatte boşaltıyor. İki musluk birlikte açılırsa havuzun tamamı kaç saatte dolar?",
      choices: ["12", "24", "6", "16", "20"],
      answer: 0,
      why: "Net dolum hızı 1/8 − 1/12 = 3/24 − 2/24 = 1/24 havuz/saat. Doldurulacak kısım 1/2 olduğu için süre (1/2) · 24 = 12 saattir. 24 saat, boş havuzun dolma süresidir."
    },
    {
      q: "Bir okulun mezuniyet töreni için 660 davetiye basılacaktır. Okuldaki eski yazıcı saatte 60, yeni yazıcı saatte 90 davetiye basıyor. Eski yazıcı baskıya tek başına başlıyor; 1 saat sonra yeni yazıcı da çalışmaya başlıyor. Baskı, eski yazıcının çalışmaya başlamasından kaç saat sonra tamamlanır?",
      choices: ["4", "5", "6", "7", "8"],
      answer: 1,
      why: "İlk saatte yalnızca eski yazıcı 60 davetiye basar; kalan 600 davetiyedir. İki yazıcı birlikte saatte 60 + 90 = 150 davetiye basar: 600 / 150 = 4 saat. Toplam süre 1 + 4 = 5 saattir. 4 diyen, ilk saati unutmuştur."
    },
    {
      q: "Bir inşaatta çalışan usta, çıraktan 2 kat hızlı çalışmaktadır. Usta ile çırak birlikte bir duvarı 6 günde örüyor. Çırak bu duvarı tek başına kaç günde örer?",
      choices: ["9", "12", "15", "18", "24"],
      answer: 3,
      why: "Çırağın günlük kapasitesi 1 birim, ustanınki 2 birim olsun. Birlikte günde 3 birim, 6 günde 18 birim iş yaparlar; duvar 18 birimdir. Çırak tek başına 18 / 1 = 18 günde örer. Usta ise 18 / 2 = 9 günde örer."
    }
  ],
  video: [
    {
      type: "intro",
      title: "İşçi ve Havuz Problemleri",
      subtitle: "Süreler değil, hızlar toplanır",
      say: "Merhaba! Bu derste işçi ve havuz problemlerini öğreneceğiz. Bütün soruların anahtarı, işi zamana göre değil, birim zamanda yapılan iş miktarına, yani kapasiteye göre düşünmek. Bu bakış açısını kazandığında musluklar da yazıcılar da aynı kalıba girer."
    },
    {
      type: "formula",
      title: "Kapasite",
      formula: "1/a + 1/b = 1/t",
      note: "a, b: tek başına süreler · t: birlikte süre",
      say: "Bir işi a saatte bitiren biri, saatte işin a'da birini yapar. Birlikte çalışanların kapasiteleri toplanır. a'da bir ile b'de birin toplamı, birlikte geçen sürenin t'de birine eşittir. Süreleri değil, bu kapasiteleri toplarız."
    },
    {
      type: "steps",
      title: "EKOK yöntemi",
      items: ["Toplam işe sürelerin EKOK'unu ver", "Herkesin saatlik payını bul", "Çalışılan süreleri ayrı yaz", "Kalan işi kalan kapasiteye böl"],
      say: "Kesirlerle uğraşmak istemiyorsan işe sürelerin ortak katı kadar birim ver. Sonra her kişinin bir saatte kaç birim yaptığını bul. Kim ne kadar çalıştıysa ayrı ayrı yaz, kalan işi de kalan kapasiteye bölerek süreyi hesapla."
    },
    {
      type: "example",
      title: "Birlikte çalışma",
      q: "A işi 6, B 12 saatte bitiriyor. Birlikte kaç saatte bitirirler?",
      a: "İş 12 birim: A saatte 2, B saatte 1 ⇒ 12 / 3 = 4 saat",
      say: "İşe on iki birim diyelim. A saatte iki, B saatte bir birim yapar; birlikte saatte üç birim ederler. On iki birimlik iş dört saatte biter. Dikkat et, sürelerin ortalamasını alıp dokuz saat demek çok yaygın bir hatadır."
    },
    {
      type: "compare",
      title: "Havuzda işaretler",
      left: { label: "Dolduran musluk", items: ["Kapasite artı", "Saatte 1/a dolar"] },
      right: { label: "Boşaltan musluk", items: ["Kapasite eksi", "Saatte 1/b boşalır"] },
      say: "Havuz sorularında dolduran musluğun kapasitesini artı, boşaltan musluğun kapasitesini eksi yazarız. Net dolum hızı bunların toplamıdır. Havuz başlangıçta kısmen doluysa yalnızca boş kalan kısmı doldurmamız gerektiğini unutma."
    },
    {
      type: "bullets",
      title: "İşçi sayısı ve süre",
      items: ["İşçi artarsa süre azalır (ters orantı)", "İş artarsa süre artar (doğru orantı)", "İşçi · gün / iş = sabit"],
      say: "Aynı hızdaki işçilerde işçi sayısı ile süre ters orantılıdır. İş miktarı ile süre ise doğru orantılıdır. İşçi sayısı ile gün sayısının çarpımını iş miktarına bölersek her durumda aynı sabit değeri elde ederiz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Kapasite = 1 / süre", "Kapasiteler toplanır", "Boşaltan musluk eksi", "Çalışılan süreleri ayrı yaz"],
      say: "Özetleyelim: Kapasite, sürenin tersidir ve birlikte çalışanların kapasiteleri toplanır. Boşaltan musluk eksi işaretle yazılır. Sonradan katılan ya da ayrılan kişinin çalıştığı süreyi ayrı hesapla. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "mat-prob-u3",
  id: "mat-hareket-problemleri",
  title: "Hareket Problemleri",
  minutes: 55,
  level: 3,
  freq: 3,
  summary: "Yol = hız · zaman bağıntısıyla karşılaşma, yetişme, ortalama hız ve dairesel pist sorularını; akıntı ve tren gibi özel durumlarla birlikte çözmeyi öğreneceksin.",
  goals: [
    "Yol, hız ve zaman arasındaki ilişkiyi birimlere dikkat ederek kullanır.",
    "Zıt yönlü harekette karşılaşma, aynı yönlü harekette yetişme süresini hesaplar.",
    "Ortalama hızı toplam yol ve toplam süre üzerinden hesaplar, hızların ortalamasıyla karşılaştırır.",
    "Dairesel pistte karşılaşma ve tur bindirme durumlarını modeller."
  ],
  sections: [
    {
      h: "Temel bağıntı ve birimler",
      body: "Sabit hızla hareket eden bir aracın aldığı yol:\n\n`Yol = Hız · Zaman` (x = V · t)\n\nBirimler uyumlu olmalıdır: Hız km/sa ise zaman saat, yol km olur. Dakika verilmişse saate çevir: 45 dakika 3/4 saattir.\n\nKullanışlı dönüşüm: `1 m/sn = 3,6 km/sa`. Örneğin 20 m/sn = 72 km/sa.\n\nSabit hızlı harekette yol zamanla doğrusal artar; yol–zaman grafiği orijinden geçen bir doğrudur ve bu doğrunun **eğimi hızı** verir. Bu, doğrusal fonksiyonların gündelik hayattaki en somut örneklerinden biridir."
    },
    {
      h: "Karşılaşma ve yetişme",
      body: "İki hareketli arasındaki mesafenin hangi hızla değiştiğine bakarsın:\n\n| Durum | Mesafe değişim hızı | Süre |\n| --- | --- | --- |\n| Zıt yönde, birbirine doğru (karşılaşma) | V₁ + V₂ | t = x / (V₁ + V₂) |\n| Aynı yönde, arkadaki hızlı (yetişme) | V₁ − V₂ | t = x / (V₁ − V₂) |\n\nÖrnek: Aralarında 360 km olan iki şehirden 70 km/sa ve 50 km/sa hızlarla aynı anda birbirine doğru yola çıkan araçlar 360 / 120 = **3 saat** sonra karşılaşır. Aynı araçlar aynı yönde giderse ve hızlı olan 40 km geriden başlarsa öndekine 40 / 20 = **2 saatte** yetişir.\n\n> Dikkat: Araçlar farklı saatlerde yola çıkıyorsa önce erken çıkanın tek başına aldığı yolu hesapla, sonra kalan mesafeye bu kalıbı uygula."
    },
    {
      h: "Ortalama hız",
      body: "Ortalama hız, **toplam yolun toplam süreye** bölümüdür; hızların aritmetik ortalaması değildir:\n\n`V(ort) = toplam yol / toplam süre`\n\nÖzel durum: Aynı yol gidişte V₁, dönüşte V₂ hızıyla alınırsa\n\n`V(ort) = 2 · V₁ · V₂ / (V₁ + V₂)`\n\nÖrnek: 60 km/sa ile gidip 40 km/sa ile dönen bir aracın ortalama hızı 2 · 60 · 40 / 100 = **48 km/sa** olur, 50 değil. Yavaş giderken daha uzun süre geçtiği için ortalama, düşük hıza daha yakındır.\n\nEşit **sürelerde** farklı hızlarla gidiliyorsa ortalama hız, hızların aritmetik ortalamasına eşittir."
    },
    {
      h: "Dairesel pist",
      body: "Çevresi Ç olan dairesel bir pistte aynı noktadan aynı anda harekete başlayan iki koşucu için:\n\n- **Zıt yönde** koşarlarsa her karşılaşmada birlikte bir tur tamamlamış olurlar: `t = Ç / (V₁ + V₂)`\n- **Aynı yönde** koşarlarsa hızlı olan, yavaşa bir tur bindirdiğinde (aradaki farkı Ç kadar açtığında) yan yana gelirler: `t = Ç / (V₁ − V₂)`\n\nÖrnek: Çevresi 400 m olan bir pistte hızları 5 m/sn ve 3 m/sn olan iki koşucu zıt yönde koşarsa 400 / 8 = 50 saniyede, aynı yönde koşarsa 400 / 2 = 200 saniyede ilk kez karşılaşır.\n\nn'inci karşılaşma için ilk karşılaşma süresini n ile çarparsın. Karşılaşma noktasını bulmak için ise koşuculardan birinin o sürede aldığı yolu pist çevresiyle karşılaştırırsın."
    },
    {
      h: "Akıntı ve uzun araçlar",
      body: "TYT'nin sevdiği iki özel durum vardır:\n\n- **Akıntı:** Teknenin durgun sudaki hızı V, akıntının hızı a ise tekne akıntı yönünde V + a, akıntıya karşı V − a hızla gider. Bu iki hız biliniyorsa V = (iki hızın toplamı) / 2, a = (iki hızın farkı) / 2 olur.\n- **Tren ve tünel:** Uzunluğu L olan bir tren, uzunluğu T olan bir tünelden **tamamen** geçerken L + T kadar yol alır. Bir direğin önünden geçerken ise yalnızca L kadar yol alır.\n\n> TYT'de nasıl sorulur? Sık sık bir harita, yol tabelası, navigasyon ekranı ya da yol–zaman grafiği verilir. Grafikte doğrunun eğimi hızı, iki doğrunun kesiştiği nokta karşılaşma anını gösterir."
    }
  ],
  keyPoints: [
    "x = V · t; birimleri uyumlu yaz (km/sa ile saat, m/sn ile saniye).",
    "1 m/sn = 3,6 km/sa.",
    "Karşılaşma: t = x / (V₁ + V₂). Yetişme: t = x / (V₁ − V₂).",
    "Ortalama hız = toplam yol / toplam süre; gidiş-dönüşte 2 · V₁ · V₂ / (V₁ + V₂).",
    "Dairesel pistte zıt yönde Ç / (V₁ + V₂), aynı yönde Ç / (V₁ − V₂) sürede karşılaşılır.",
    "Akıntı yönünde V + a, akıntıya karşı V − a.",
    "Tren tünelden tamamen geçerken L + T yol alır.",
    "Yol–zaman grafiğinde eğim hızı, kesişme noktası karşılaşmayı verir."
  ],
  pitfalls: [
    "Ortalama hızı hızların aritmetik ortalaması sanmak.",
    "Dakikayı saate çevirmeden km/sa ile çarpmak.",
    "Farklı saatlerde yola çıkan araçlarda erken çıkanın aldığı yolu hesaba katmamak.",
    "Tünel sorusunda trenin kendi uzunluğunu eklememek."
  ],
  examples: [
    {
      q: "Bir otobüs saat 08.00'de 80 km/sa hızla, bir otomobil saat 09.00'da aynı yerden ve aynı yönde 100 km/sa hızla yola çıkıyor. Otomobil otobüse saat kaçta yetişir?",
      a: "Saat 09.00'a kadar otobüs tek başına 80 · 1 = 80 km yol alır.\n\nOtomobil aradaki 80 km'yi 100 − 80 = 20 km/sa'lik fark hızla kapatır:\n\n`t = 80 / 20 = 4 saat`\n\nYetişme saati 09.00 + 4 saat = **13.00**. Kontrol: Otobüs 5 saatte 400 km, otomobil 4 saatte 400 km yol almıştır."
    },
    {
      q: "Bir bisikletli A'dan B'ye 20 km/sa, B'den A'ya 30 km/sa hızla gidip dönüyor. Bisikletlinin tüm yolculuktaki ortalama hızı kaç km/sa olur?",
      a: "Yol uzunluğuna 60 km de (20 ve 30'un EKOK'u). Gidiş 60 / 20 = 3 saat, dönüş 60 / 30 = 2 saat sürer.\n\n`V(ort) = 120 / 5 = 24 km/sa`\n\nFormülle: 2 · 20 · 30 / 50 = 24. Hızların ortalaması olan 25 yanlıştır."
    }
  ],
  quiz: [
    {
      q: "Aralarında 450 km bulunan iki kentten 70 km/sa ve 80 km/sa hızlarla aynı anda birbirine doğru iki araç yola çıkıyor. Araçlar kaç saat sonra karşılaşır?",
      choices: ["2", "3", "4", "4,5", "5"],
      answer: 1,
      why: "Zıt yönde mesafe 70 + 80 = 150 km/sa hızla kapanır. t = 450 / 150 = 3 saat."
    },
    {
      q: "Bir araç bir yolu 90 km/sa hızla gidip aynı yolu 60 km/sa hızla dönüyor. Aracın tüm yolculuktaki ortalama hızı kaç km/sa olur?",
      choices: ["72", "75", "70", "78", "80"],
      answer: 0,
      why: "V(ort) = 2 · 90 · 60 / (90 + 60) = 10.800 / 150 = 72 km/sa. Hızların ortalaması olan 75 yanlıştır; yavaş giderken daha uzun süre geçtiği için sonuç 60'a daha yakındır."
    },
    {
      q: "Çevresi 600 m olan dairesel bir koşu pistinde Can ve Ece aynı noktadan, aynı anda ve aynı yönde koşmaya başlıyor. Can'ın hızı 5 m/sn, Ece'nin hızı 3 m/sn'dir. Can, Ece'ye ilk kez kaç saniye sonra tur bindirir?",
      choices: ["75", "120", "200", "300", "600"],
      answer: 3,
      why: "Aynı yönde aradaki fark saniyede 5 − 3 = 2 m açılır. Tur bindirmek için fark 600 m olmalıdır: 600 / 2 = 300 saniye. 75 saniye, zıt yönde koşsalardı ilk karşılaşma süresi olurdu."
    },
    {
      q: "Bir navigasyon uygulaması, Elif'in evinden okuluna olan 12 km'lik yolun ilk 8 km'sini 40 km/sa, kalan 4 km'sini trafik nedeniyle 16 km/sa ortalama hızla gideceğini gösteriyor. Elif evden saat 07.30'da çıkarsa okula saat kaçta varır?",
      choices: ["07.48", "07.52", "07.57", "08.00", "08.03"],
      answer: 2,
      why: "İlk bölüm 8 / 40 = 0,2 saat = 12 dakika, ikinci bölüm 4 / 16 = 0,25 saat = 15 dakika sürer. Toplam 27 dakika; 07.30 + 27 dakika = 07.57."
    },
    {
      q: "Bir tur teknesi, bir nehirde iki iskele arasındaki 48 km'lik yolu akıntı yönünde 2 saatte, akıntıya karşı 3 saatte alıyor. Teknenin durgun sudaki hızı kaç km/sa'tir?",
      choices: ["4", "8", "12", "16", "20"],
      answer: 4,
      why: "Akıntı yönünde hız 48 / 2 = 24 km/sa, akıntıya karşı 48 / 3 = 16 km/sa. Durgun sudaki hız (24 + 16) / 2 = 20 km/sa; akıntı hızı (24 − 16) / 2 = 4 km/sa."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Hareket Problemleri",
      subtitle: "Yol, hız ve zaman",
      say: "Merhaba! Bu derste hareket problemlerini öğreneceğiz. Karşılaşma, yetişme, ortalama hız ve dairesel pist sorularının hepsi aslında tek bir bağıntıdan doğar: Yol, hız ile zamanın çarpımına eşittir."
    },
    {
      type: "formula",
      title: "Temel bağıntı",
      formula: "x = V · t",
      note: "1 m/sn = 3,6 km/sa",
      say: "Alınan yol, hız ile zamanın çarpımıdır. Birimlerin uyumlu olmasına dikkat et; hız saatte kilometre ise zamanı da saat olarak yaz. Metre bölü saniyeyi kilometre bölü saate çevirmek için üç virgül altıyla çarparız."
    },
    {
      type: "compare",
      title: "Karşılaşma ve yetişme",
      left: { label: "Zıt yön", items: ["Hızlar toplanır", "t = x / (V₁ + V₂)"] },
      right: { label: "Aynı yön", items: ["Hızlar çıkarılır", "t = x / (V₁ − V₂)"] },
      say: "İki araç birbirine doğru gidiyorsa aradaki mesafe, hızlarının toplamıyla kapanır. Aynı yönde gidiyorlarsa ve arkadaki daha hızlıysa mesafe, hızlarının farkıyla kapanır. Mesafeyi bu hıza bölersen süreyi bulursun."
    },
    {
      type: "example",
      title: "Yetişme",
      q: "Otobüs 08.00'de 80 km/sa, otomobil 09.00'da 100 km/sa ile aynı yöne çıkıyor. Ne zaman yetişir?",
      a: "Ara 80 km, fark hız 20 km/sa ⇒ 4 saat ⇒ 13.00",
      say: "Otomobil yola çıktığında otobüs seksen kilometre öndedir. Otomobil bu farkı saatte yirmi kilometre kapatır. Seksenin yirmiye bölümü dört saattir; yani otomobil saat on üçte otobüse yetişir."
    },
    {
      type: "formula",
      title: "Ortalama hız",
      formula: "V(ort) = toplam yol / toplam süre",
      note: "Gidiş-dönüş: 2 · V₁ · V₂ / (V₁ + V₂)",
      say: "Ortalama hız, toplam yolun toplam süreye bölümüdür; hızların ortalaması değildir. Aynı yolu farklı hızlarla gidip dönüyorsak iki hızın çarpımının iki katını hızların toplamına böleriz. Sonuç her zaman yavaş hıza daha yakındır."
    },
    {
      type: "bullets",
      title: "Dairesel pist",
      items: ["Zıt yön: birlikte bir tur ⇒ Ç / (V₁ + V₂)", "Aynı yön: tur bindirme ⇒ Ç / (V₁ − V₂)", "n'inci karşılaşma: süreyi n ile çarp"],
      say: "Dairesel pistte zıt yönde koşanlar, birlikte bir tur tamamladıklarında karşılaşır. Aynı yönde koşanlarda ise hızlı olan, yavaşa bir tur bindirdiğinde yan yana gelirler. Kaçıncı karşılaşma soruluyorsa ilk karşılaşma süresini o sayıyla çarparız."
    },
    {
      type: "bullets",
      title: "Özel durumlar",
      items: ["Akıntı yönünde V + a, karşı yönde V − a", "Tren tünelden geçerken: L + T", "Yol–zaman grafiğinde eğim = hız"],
      say: "Nehir sorularında akıntı yönünde hızlar toplanır, akıntıya karşı çıkarılır. Bir tren tünelden tamamen geçerken kendi boyu kadar fazladan yol alır. Yol zaman grafiğinde ise doğrunun eğimi hızı, kesişme noktası da karşılaşma anını gösterir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["x = V · t", "Zıt yön: topla, aynı yön: çıkar", "Ortalama hız ≠ hızların ortalaması", "Pistte bir tur = çevre"],
      say: "Özetleyelim: Yol, hız çarpı zamandır. Zıt yönde hızları topla, aynı yönde çıkar. Ortalama hızı toplam yol ve toplam süreden bul. Pist sorularında bir tur, pistin çevresi kadar yoldur. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "mat-prob-u4",
  id: "mat-grafik-tablo-problemleri",
  title: "Grafik ve Tablo Problemleri",
  minutes: 40,
  level: 2,
  freq: 3,
  summary: "Sütun, çizgi ve daire grafiklerinden ve tablolardan doğru veriyi okumayı, oran ve yüzde değişim hesaplamayı ve grafikteki bilgiyi bir denkleme dönüştürmeyi öğreneceksin.",
  goals: [
    "Sütun, çizgi ve daire grafiklerinden ve tablolardan gerekli veriyi seçip okur.",
    "Grafikteki değerlerle oran, yüzde ve yüzde değişim hesaplar.",
    "Daire grafiğinde merkez açı, yüzde ve miktar arasında dönüşüm yapar.",
    "Doğrusal grafiklerde eğimi bağlamdaki değişim hızı olarak yorumlar."
  ],
  sections: [
    {
      h: "Grafik okumanın üç adımı",
      body: "Grafik ve tablo sorularında hesap çoğu zaman kolaydır; puan, **doğru veriyi seçerken** kaybedilir. Her soruda şu üç adımı uygula:\n\n1. **Başlık ve eksenler:** Grafik neyi gösteriyor? Birim ne (kişi, bin TL, yüzde)? Eksen sıfırdan başlıyor mu?\n2. **Soru ne istiyor:** Değer mi, fark mı, oran mı, yüzde değişim mi?\n3. **Gerekli veriyi ayıkla:** Yalnızca soruda geçen kategorileri ya da yılları al, gerisini görmezden gel.\n\n> Dikkat: Ekseni sıfırdan başlamayan grafiklerde sütun boyları yanıltıcıdır. Karşılaştırmayı her zaman sayı değerleriyle yap."
    },
    {
      h: "Grafik türleri ve ne işe yaradıkları",
      body: "| Grafik | En iyi gösterdiği | Tipik soru |\n| --- | --- | --- |\n| Sütun | Kategorileri karşılaştırma | En büyük fark, toplam, oran |\n| Çizgi | Zamana bağlı değişim | Artış ya da azalış, en hızlı değişim |\n| Daire | Bütünün parçaları | Merkez açı, yüzde, miktar |\n| Tablo | Kesin değerler | Ortalama, oran, koşullu seçim |\n\nÇizgi grafiğinde iki nokta arasındaki doğru parçası ne kadar dikse değişim o kadar hızlıdır. Sabit hızlı bir değişimde grafik bir doğrudur ve **eğimi birim zamandaki değişimi** verir. Örneğin bir su deposunun hacim–zaman grafiği 10 dakikada 200 litreden 50 litreye iniyorsa depo dakikada (200 − 50) / 10 = 15 litre boşalmaktadır."
    },
    {
      h: "Daire grafiği",
      body: "Daire grafiğinde bütün **360°** ya da **%100**'dür. Bir dilimin merkez açısı α ise o dilim bütünün α / 360'ı kadardır.\n\n`Miktar = Toplam · α / 360`\n\n- %1 ⇔ 3,6°\n- 90° ⇔ %25, 120° ⇔ 1/3, 72° ⇔ %20\n\nÖrnek: 1.200 öğrencinin ulaşım tercihini gösteren daire grafiğinde servis diliminin merkez açısı 108° ise servisle gelen öğrenci sayısı 1.200 · 108 / 360 = **360**'tır.\n\n> İpucu: Daire grafiği yalnızca oranları gösterir. Toplamları farklı iki daire grafiğini (iki farklı okul gibi) karşılaştırırken aynı açının aynı miktar anlamına gelmediğini unutma."
    },
    {
      h: "Yüzde değişim ve oran hesabı",
      body: "Grafik sorularının çoğu iki temel hesaba dayanır:\n\n`Yüzde değişim = (yeni − eski) / eski · 100`\n\n`Oran = parça / bütün`\n\nÖrnek: Bir firmanın satışı 2024'te 250 bin, 2025'te 300 bin adet ise artış (300 − 250) / 250 = 0,2, yani **%20**'dir. 300 binden 250 bine iniş olsaydı azalış (300 − 250) / 300 ≈ %16,7 olurdu. Yüzde değişim **başlangıç değerine** göre hesaplandığı için bu iki sonuç farklıdır.\n\nTabloda ortalamaya göre bir koşul verildiğinde (\"ortalamanın üzerinde kalan aylar\" gibi) önce ortalamayı bul, sonra her satırı tek tek karşılaştır. İki yüzdenin farkı sorulduğunda sonucu \"yüzde puan\" olarak ifade et: %40'tan %10'a fark 30 yüzde puandır."
    },
    {
      h: "Grafikten denkleme",
      body: "Bazı sorularda grafik eksik bilgi verir ve kalanını sen tamamlarsın. Örneğin bir sütun grafiğinde dört mağazanın satışları verilip birinin değeri x bırakılır ve \"ortalama 45 ise x kaçtır?\" diye sorulur. Bu, grafiği bir **denkleme** çevirmektir: (30 + 50 + 40 + x) / 4 = 45 ⇒ 120 + x = 180 ⇒ x = 60.\n\nBeceri ve bağlam temelli sorularda veri çoğu zaman bir grafik ya da tabloyla gelir. Veriyi tablodan grafiğe, grafikten denkleme taşıyabilmek bu soruların temel becerisidir. Bulduğun sonucu grafiğe geri koyup görsel olarak tutarlı olup olmadığını da kontrol et."
    }
  ],
  keyPoints: [
    "Önce başlık, birim ve eksenleri oku; eksenin sıfırdan başlayıp başlamadığına bak.",
    "Yüzde değişim = (yeni − eski) / eski · 100; payda her zaman başlangıç değeridir.",
    "Daire grafiğinde 360° = %100 ve 3,6° = %1; miktar = toplam · α / 360.",
    "Çizgi grafiğinde eğim, birim zamandaki değişimi verir.",
    "Toplamları farklı iki daire grafiğinde aynı açı aynı miktar demek değildir.",
    "İki yüzdenin farkı yüzde puanla ifade edilir.",
    "Eksik veri verildiyse ortalama ya da toplam bilgisinden denklem kur."
  ],
  pitfalls: [
    "Sıfırdan başlamayan eksende sütun boylarını oran gibi okumak.",
    "Yüzde değişimi yeni değere bölerek hesaplamak.",
    "Daire grafiğindeki yüzdeyi doğrudan kişi sayısı sanmak.",
    "Birimi (bin, milyon, yüzde) gözden kaçırmak."
  ],
  examples: [
    {
      q: "Bir okul kantininin bir haftalık sandviç satışları tabloda verilmiştir.\n\n| Gün | Pazartesi | Salı | Çarşamba | Perşembe | Cuma |\n| --- | --- | --- | --- | --- | --- |\n| Satış | 40 | 55 | 35 | 60 | 50 |\n\nSatışların haftalık ortalamanın üzerinde olduğu günlerde toplam kaç sandviç satılmıştır?",
      a: "Ortalama: (40 + 55 + 35 + 60 + 50) / 5 = 240 / 5 = 48.\n\n48'in üzerindeki günler: Salı (55), Perşembe (60), Cuma (50).\n\nToplam: 55 + 60 + 50 = **165** sandviç."
    },
    {
      q: "Bir okuldaki 720 öğrencinin kulüp tercihleri daire grafiğiyle gösterilmiştir. Spor kulübü diliminin merkez açısı 130°, müzik kulübü diliminin merkez açısı 80°'dir. Spor kulübünü seçen öğrenci sayısı, müzik kulübünü seçenlerden kaç fazladır?",
      a: "Açı farkı 130° − 80° = 50°.\n\n`720 · 50 / 360 = 100`\n\nSpor kulübünü seçenler **100 kişi** fazladır. Her derece 720 / 360 = 2 öğrenciye karşılık gelir; 50° fark 100 öğrenci eder."
    }
  ],
  quiz: [
    {
      q: "Bir şehirdeki bisiklet yollarının toplam uzunluğu 2023'te 80 km, 2025'te 116 km'dir. Bu iki yıl arasında bisiklet yolu uzunluğu yüzde kaç artmıştır?",
      choices: ["%31", "%36", "%40", "%44", "%45"],
      answer: 4,
      why: "Yüzde değişim = (116 − 80) / 80 · 100 = 36 / 80 · 100 = %45. Farkı yeni değere bölen %31 bulur; bu yanlıştır."
    },
    {
      q: "Bir ailenin aylık 48.000 TL'lik bütçesinin dağılımını gösteren daire grafiğinde kira diliminin merkez açısı 105°'dir. Aile kiraya aylık kaç TL ayırmaktadır?",
      choices: ["12.000", "12.600", "13.500", "14.000", "15.750"],
      answer: 3,
      why: "Miktar = 48.000 · 105 / 360. 48.000 / 360 = 400 / 3 ve 400 / 3 · 105 = 14.000 TL."
    },
    {
      q: "Bir ilçedeki üç kütüphanenin iki yıllık ziyaretçi sayıları (bin kişi) tabloda verilmiştir.\n\n| Kütüphane | 2024 | 2025 |\n| --- | --- | --- |\n| A | 40 | 50 |\n| B | 60 | 66 |\n| C | 25 | 35 |\n\nZiyaretçi sayısı en fazla oranda artan kütüphane ile en az oranda artan kütüphanenin yüzde artışları arasındaki fark kaç yüzde puandır?",
      choices: ["10", "30", "15", "25", "40"],
      answer: 1,
      why: "Yüzde artışlar: A için 10 / 40 = %25, B için 6 / 60 = %10, C için 10 / 25 = %40. En fazla %40, en az %10; fark 30 yüzde puandır. Ziyaretçi artışı sayıca en büyük olan A ve C'dir ama soru oranı soruyor."
    },
    {
      q: "Bir su deposundaki su miktarının zamana göre değişimi doğrusal bir grafikle gösterilmiştir. Grafikte saat 08.00'de depoda 1.800 litre, saat 11.00'de 1.260 litre su olduğu görülmektedir. Su aynı hızla azalmaya devam ederse depo saat kaçta tamamen boşalır?",
      choices: ["18.00", "17.00", "19.00", "16.00", "20.00"],
      answer: 0,
      why: "3 saatte 1.800 − 1.260 = 540 litre azalmış; depo saatte 180 litre boşalıyor. 1.800 litre 1.800 / 180 = 10 saatte biter: 08.00 + 10 saat = 18.00. Kontrol: Saat 11.00'deki 1.260 litre de 7 saatte biter."
    },
    {
      q: "Bir sütun grafiğinde dört öğrencinin bir haftada okudukları sayfa sayıları gösterilmektedir: Ada 120, Bora 90, Cem x, Deniz 150. Grafiğin altındaki notta dört öğrencinin ortalama sayfa sayısının 125 olduğu yazmaktadır. Buna göre Cem kaç sayfa okumuştur?",
      choices: ["120", "130", "140", "145", "150"],
      answer: 2,
      why: "Toplam 4 · 125 = 500 sayfadır. 120 + 90 + 150 = 360 olduğundan x = 500 − 360 = 140."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Grafik ve Tablo Problemleri",
      subtitle: "Önce oku, sonra hesapla",
      say: "Merhaba! Bu derste grafik ve tablo sorularını öğreneceğiz. Bu sorularda hesap genelde kolaydır; asıl beceri, doğru veriyi seçmek ve grafiğin ne anlattığını yorumlamaktır. Haydi bir grafiğe nasıl bakılacağıyla başlayalım."
    },
    {
      type: "steps",
      title: "Üç adım",
      items: ["Başlık, birim ve eksenleri oku", "Sorunun ne istediğini belirle", "Yalnızca gerekli veriyi ayıkla"],
      say: "Önce grafiğin başlığını, birimini ve eksenlerini oku. Sonra soru değer mi, fark mı, oran mı istiyor, onu belirle. En son yalnızca gerekli veriyi alıp hesabını yap. Eksenin sıfırdan başlayıp başlamadığına da mutlaka bak."
    },
    {
      type: "compare",
      title: "Hangi grafik ne gösterir?",
      left: { label: "Sütun ve çizgi", items: ["Sütun: kategorileri karşılaştırır", "Çizgi: zamana göre değişimi gösterir"] },
      right: { label: "Daire ve tablo", items: ["Daire: bütünün parçaları", "Tablo: kesin değerler"] },
      say: "Sütun grafiği kategorileri karşılaştırmak, çizgi grafiği zamana göre değişimi görmek için kullanılır. Daire grafiği bir bütünün nasıl paylaşıldığını, tablo ise kesin sayıları gösterir. Soru tipini çoğu zaman grafik türünden tahmin edebilirsin."
    },
    {
      type: "formula",
      title: "Yüzde değişim",
      formula: "(yeni − eski) / eski · 100",
      note: "Payda her zaman başlangıç değeri",
      say: "Yüzde değişimi bulmak için farkı eski değere böler, yüzle çarparız. İki yüz elliden üç yüze çıkış yüzde yirmi artıştır. Ama üç yüzden iki yüz elliye iniş yaklaşık yüzde on altı virgül yedi azalıştır, çünkü payda değişir."
    },
    {
      type: "formula",
      title: "Daire grafiği",
      formula: "Miktar = Toplam · α / 360",
      note: "360° = %100 · 3,6° = %1",
      say: "Daire grafiğinde tam daire üç yüz altmış derece, yani yüzde yüzdür. Bir dilimin miktarını bulmak için toplamı dilimin açısıyla çarpıp üç yüz altmışa böleriz. Yüzde birlik dilim üç virgül altı dereceye karşılık gelir."
    },
    {
      type: "example",
      title: "Kulüp tercihleri",
      q: "720 öğrenci; spor dilimi 130°, müzik dilimi 80°. Spor, müzikten kaç kişi fazla?",
      a: "50° fark ⇒ 720 · 50 / 360 = 100 öğrenci",
      say: "İki dilimin açı farkı elli derecedir. Yedi yüz yirmi öğrencide her derece iki öğrenciye karşılık gelir. Elli derece de yüz öğrenci eder. Önce farkı alıp sonra öğrenci sayısına çevirmek işlemi kısaltır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Önce başlık, birim, eksen", "Yüzde değişimde payda eski değer", "Daire: 360° = %100", "Eğim = birim zamandaki değişim"],
      say: "Özetleyelim: Her grafikte önce başlığı, birimi ve eksenleri oku. Yüzde değişimde paydaya eski değeri yaz. Daire grafiğinde üç yüz altmış derece yüzde yüze eşittir. Çizgi grafiğinde eğim, değişim hızını verir. Şimdi mini teste!"
    }
  ]
});

TYT.topic({
  unit: "mat-prob-u4",
  id: "mat-rutin-olmayan-problemler",
  title: "Rutin Olmayan Problemler ve Sayısal Mantık",
  minutes: 45,
  level: 3,
  freq: 3,
  summary: "Uzun metinli yeni nesil problemleri sadeleştirmeyi; tablo yapma, örüntü bulma, geriye doğru çalışma ve durum inceleme stratejileriyle sayısal mantık sorularını çözmeyi öğreneceksin.",
  goals: [
    "Uzun bir problem metnindeki koşulları ayıklayıp sade bir matematiksel modele dönüştürür.",
    "Tablo yapma, örüntü bulma, geriye doğru çalışma ve durum inceleme stratejilerinden uygun olanı seçer.",
    "Koşulları sağlayan durumları sistematik olarak listeler, en büyük ya da en küçük değeri belirler.",
    "Ulaştığı sonucun tüm koşulları sağlayıp sağlamadığını sınar."
  ],
  sections: [
    {
      h: "Rutin olmayan problem nedir?",
      body: "Rutin olmayan problemde hazır bir formül yoktur; çözüm yolunu senin kurman gerekir. Bu sorular uzun bir metin, bir oyun kuralı, bir takvim, bir tarife ya da bir tabloyla gelir. Beceri ve bağlam temelli soru anlayışında amaç, ezberlenmiş bir kalıbı değil, problemi modelleme becerini ölçmektir.\n\nBu sorularda çoğu zaman gereğinden fazla bilgi bulunur. Metni okurken:\n\n- Koşulları maddeler hâlinde **numaralandır**.\n- Sayısal bilgileri küçük bir **tabloya** taşı.\n- Soru kökünü en sonda bir kez daha oku: En az mı, en çok mu, kaç farklı durum mu isteniyor?"
    },
    {
      h: "Dört temel strateji",
      body: "| Strateji | Ne zaman kullanılır? |\n| --- | --- |\n| Tablo ya da liste yapma | Az sayıda olasılık, birden çok koşul |\n| Örüntü bulma | Tekrarlayan durumlar, \"100. adımda\" soruları |\n| Geriye doğru çalışma | Son durum belli, başlangıç soruluyor |\n| Durum inceleme ve deneme | Tam sayı koşulları, en büyük ya da en küçük soruları |\n\nBunlara ek olarak **şekil çizmek** ve **daha basit bir problemi çözmek** de işe yarar: 100 kişilik bir durumu önce 3–4 kişiyle dene, kuralı gör, sonra genelle."
    },
    {
      h: "Örüntü ve periyot",
      body: "Döngüsel durumlarda (haftanın günleri, sırayla yanan lambalar, nöbet çizelgesi) **periyodu** bul ve bölümden kalanla çalış.\n\nÖrnek: Bugün salı. 100 gün sonra hangi gündür? Hafta 7 günlük bir döngüdür. 100 = 7 · 14 + 2 olduğundan 100 gün sonrası, 2 gün sonrasıyla aynı gündür: **perşembe**.\n\nÖrnek: Kırmızı, sarı, yeşil, mavi sırasıyla tekrar eden boncuklarda 50. boncuk hangi renktir? 50 = 4 · 12 + 2 olduğundan ikinci renk, yani **sarıdır**.\n\n> Dikkat: Kalan 0 çıkarsa döngünün **son** elemanını al. 48. boncuk mavidir."
    },
    {
      h: "Geriye doğru çalışma",
      body: "Son durum verilip başlangıç soruluyorsa işlemleri **ters sırada** ve **ters işlemle** uygula: Çıkarma yerine toplama, iki katına çıkarma yerine ikiye bölme yaparsın.\n\nÖrnek: Bir oyunda her turda oyuncunun puanı 2 katına çıkıyor, ardından oyuncu 10 puan kaybediyor. Üç tur sonunda 50 puanı olan oyuncunun başlangıç puanı kaçtır?\n\n- 3. turdan önce: (50 + 10) / 2 = 30\n- 2. turdan önce: (30 + 10) / 2 = 20\n- 1. turdan önce: (20 + 10) / 2 = **15**\n\nKontrol: 15 → 20 → 30 → 50. Doğru."
    },
    {
      h: "Durum inceleme: en büyük ve en küçük",
      body: "\"En az kaç\" ya da \"en çok kaç\" sorularında koşulları sağlayan durumları **sistematik** biçimde dene. Tam sayı, pozitiflik ve farklılık koşulları seçenekleri hızla eler.\n\nÖrnek: 5 arkadaşın yaşları birbirinden farklı pozitif tam sayılardır ve toplamı 40'tır. En büyük yaş en çok kaç olabilir? En büyüğü artırmak için diğerlerini **olabildiğince küçük** seç: 1, 2, 3, 4. En büyük yaş 40 − 10 = **30** olur.\n\nEn büyük yaş en az kaç olabilir? Bu kez değerleri birbirine **yaklaştır**. En büyük 9 olsaydı toplam en fazla 9 + 8 + 7 + 6 + 5 = 35 olurdu; bu 40'tan küçüktür. 6, 7, 8, 9, 10 dağılımı toplamı tam 40 yapar; cevap **10**'dur.\n\n> İpucu: \"En çok\" sorularında seçenekleri büyükten küçüğe, \"en az\" sorularında küçükten büyüğe denemek de güvenilir bir yoldur."
    }
  ],
  keyPoints: [
    "Koşulları numaralandır, sayısal bilgiyi tabloya taşı, soru kökünü sonda tekrar oku.",
    "Döngüsel durumlarda periyodu bul ve kalanla çalış; kalan 0 ise döngünün son elemanı alınır.",
    "Son durumdan başlangıca giderken işlemleri ters sırada ve ters işlemle uygula.",
    "Bir değeri en büyük yapmak için diğerlerini en küçük seç.",
    "En büyük değeri en küçük yapmak için değerleri birbirine olabildiğince yakın seç.",
    "Büyük sayılı bir durumu önce küçük sayılarla dene, kuralı genelle.",
    "Bulduğun cevabı tüm koşullarda sına."
  ],
  pitfalls: [
    "Kalan 0 çıktığında döngünün ilk elemanını almak.",
    "Geriye doğru çalışırken işlemlerin sırasını tersine çevirmeyi unutmak.",
    "\"Birbirinden farklı\" ya da \"pozitif tam sayı\" koşulunu gözden kaçırmak.",
    "Metindeki her bilgiyi kullanmak zorunda olduğunu sanmak."
  ],
  examples: [
    {
      q: "Bir hastanede Dr. Aksoy her 4 günde bir, Dr. Bilgin her 6 günde bir, Dr. Çelik her 9 günde bir nöbet tutuyor. Üçü 1 Mart'ta birlikte nöbet tuttuğuna göre bir sonraki ortak nöbetleri hangi tarihtedir?",
      a: "Ortak nöbet, 4, 6 ve 9'un ortak katı olan gün aralıklarıyla tekrarlanır.\n\n`EKOK(4, 6, 9) = 36`\n\n1 Mart'tan 36 gün sonrası: Mart 31 gün çektiği için 1 Mart + 30 gün = 31 Mart, 6 gün daha = **6 Nisan**.\n\n> Takvim sorularında ayların kaç gün çektiğini, şubatın 28 ya da 29 gün olduğunu kontrol et."
    },
    {
      q: "Bir okul kantininde tost 30 TL, ayran 15 TL'dir. Bir öğrenci en az bir tost ve en az bir ayran alarak tam 120 TL harcamıştır. Öğrencinin alışverişi kaç farklı şekilde olabilir?",
      a: "Tost sayısı t, ayran sayısı a olsun: 30t + 15a = 120 ⇒ 2t + a = 8.\n\n| t | a |\n| --- | --- |\n| 1 | 6 |\n| 2 | 4 |\n| 3 | 2 |\n| 4 | 0 (olmaz, en az bir ayran) |\n\nKoşulları sağlayan **3 farklı** alışveriş vardır."
    }
  ],
  quiz: [
    {
      q: "Bugün cuma olduğuna göre 200 gün sonra haftanın hangi günüdür?",
      choices: ["Salı", "Pazartesi", "Çarşamba", "Pazar", "Perşembe"],
      answer: 0,
      why: "200 = 7 · 28 + 4. 200 gün sonrası, 4 gün sonrasıyla aynı gündür. Cumadan 4 gün sonra: cumartesi, pazar, pazartesi, salı."
    },
    {
      q: "Bir kumbaradaki paranın her gün yarısı harcanıyor, ardından kumbaraya 20 TL ekleniyor. 3 günün sonunda kumbarada 50 TL olduğuna göre başlangıçta kumbarada kaç TL vardı?",
      choices: ["60", "100", "120", "140", "160"],
      answer: 2,
      why: "Geriye doğru, ters sırada ve ters işlemle: Önce 20 çıkar, sonra 2 ile çarp. 3. gün: (50 − 20) · 2 = 60. 2. gün: (60 − 20) · 2 = 80. 1. gün: (80 − 20) · 2 = 120. Kontrol: 120 → 80 → 60 → 50."
    },
    {
      q: "Bir otoparkın ücret tarifesi aşağıdadır.\n\n| Süre | Ücret |\n| --- | --- |\n| İlk 1 saat | 50 TL |\n| Sonraki her başlanan yarım saat | 15 TL |\n| Günlük üst sınır | 200 TL |\n\nAracını saat 09.10'da park eden bir sürücü 12.25'te çıkış yapıyor. Sürücü kaç TL öder?",
      choices: ["95", "110", "115", "120", "125"],
      answer: 4,
      why: "Toplam süre 3 saat 15 dakikadır. İlk saat 50 TL. Kalan 2 saat 15 dakika = 135 dakika; 4 tam yarım saat ve başlanmış 1 yarım saat daha, yani 5 yarım saat: 5 · 15 = 75 TL. Toplam 125 TL, üst sınırın altındadır. 110 diyen, başlanan son yarım saati saymamıştır."
    },
    {
      q: "Bir sınıftaki 32 öğrenci 5 gruba ayrılmıştır. Her grupta en az 2 öğrenci vardır ve grupların öğrenci sayıları birbirinden farklıdır. En kalabalık grupta en çok kaç öğrenci olabilir?",
      choices: ["12", "14", "16", "18", "22"],
      answer: 3,
      why: "En kalabalık grubu en büyük yapmak için diğer dört grubu olabildiğince küçük ve farklı seç: 2, 3, 4, 5. Toplamları 14 olduğundan en kalabalık grup 32 − 14 = 18 öğrencidir. 22 diyen, \"en az 2\" koşulunu unutup 1, 2, 3, 4 almıştır."
    },
    {
      q: "Bir yürüyüş parkurunda her 3 metrede bir ağaç, her 5 metrede bir bank bulunmaktadır. Parkurun başlangıcında (0. metrede) hem ağaç hem bank vardır. 200 metrelik parkurda başlangıç noktası dâhil, hem ağaç hem bank bulunan kaç nokta vardır?",
      choices: ["13", "14", "15", "12", "16"],
      answer: 1,
      why: "Hem ağaç hem bank, 3 ve 5'in ortak katlarında, yani 15'in katlarında bulunur: 0, 15, 30, …, 195. 195 = 15 · 13 olduğundan 0 ile birlikte 13 + 1 = 14 nokta vardır. 13 diyen, başlangıç noktasını saymamıştır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Yeni Nesil Problemler",
      subtitle: "Formül yoksa strateji var",
      say: "Merhaba! Bu derste hazır formülü olmayan, rutin olmayan problemleri ele alacağız. Uzun metinleri sadeleştirmeyi ve dört temel stratejiyle sayısal mantık sorularını çözmeyi öğreneceğiz. Bu sorular, ezberden çok düşünme becerini ölçer."
    },
    {
      type: "steps",
      title: "Metni sadeleştir",
      items: ["Koşulları numaralandır", "Sayıları tabloya taşı", "Fazla bilgiyi ele", "Soru kökünü tekrar oku"],
      say: "Uzun bir metinle karşılaştığında önce koşulları tek tek numaralandır. Sayısal bilgileri küçük bir tabloya taşı ve soruyla ilgisi olmayan bilgiyi ele. Son olarak sorunun en az mı, en çok mu yoksa kaç farklı durum mu istediğini bir kez daha oku."
    },
    {
      type: "bullets",
      title: "Dört strateji",
      items: ["Tablo ya da liste yap", "Örüntü bul", "Geriye doğru çalış", "Durumları sistemli dene"],
      say: "Rutin olmayan problemlerde dört strateji çok işe yarar. Az sayıda olasılık varsa tablo yap. Tekrarlayan bir durum varsa örüntüyü bul. Son durum belliyse geriye doğru çalış. En büyük ya da en küçük değer soruluyorsa durumları sistemli biçimde dene."
    },
    {
      type: "example",
      title: "Periyot",
      q: "Bugün salı. 100 gün sonra hangi gün?",
      a: "100 = 7 · 14 + 2 ⇒ 2 gün sonrası ⇒ perşembe",
      say: "Hafta yedi günlük bir döngüdür. Yüzü yediye böldüğümüzde kalan iki çıkar. Yani yüz gün sonrası, iki gün sonrasıyla aynı gündür. Salıdan iki gün sonra perşembedir."
    },
    {
      type: "example",
      title: "Geriye doğru",
      q: "Her turda puan 2 katına çıkıyor, sonra 10 azalıyor. 3 tur sonra 50 ise başlangıç?",
      a: "50 → 30 → 20 → 15",
      say: "Son durumdan başlayıp her adımda ters işlem yaparız. Önce on ekler, sonra ikiye böleriz. Elliden otuza, otuzdan yirmiye, yirmiden on beşe ulaşırız. Başlangıç puanı on beştir."
    },
    {
      type: "compare",
      title: "En büyük mü, en küçük mü?",
      left: { label: "Birini en büyük yap", items: ["Diğerlerini en küçük seç", "Farklılık koşuluna dikkat"] },
      right: { label: "En büyüğü en küçük yap", items: ["Değerleri birbirine yaklaştır", "Ortalamanın çevresine dağıt"] },
      say: "Bir değeri en büyük yapmak istiyorsan geri kalanları olabildiğince küçük seç. En büyük değeri en küçük yapmak istiyorsan bu kez değerleri birbirine yaklaştır ve ortalamanın çevresine dağıt. Farklılık ve pozitiflik koşullarını unutma."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Koşulları numaralandır", "Periyotta kalanla çalış", "Geriye doğru: ters sıra, ters işlem", "Cevabı tüm koşullarda sına"],
      say: "Özetleyelim: Önce metni sadeleştir ve koşulları numaralandır. Döngülerde periyodu bul ve kalanla çalış. Geriye doğru giderken ters sırada ters işlem yap. Bulduğun cevabı tüm koşullarda sına. Şimdi mini testle kendini dene!"
    }
  ]
});
