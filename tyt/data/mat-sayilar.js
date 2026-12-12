/* mat-sayilar.js — Maarif öğretim programına göre düzenlendi (kaynak: tymm.meb.gov.tr). Ünite = resmî tema/ünite; outcomes = resmî öğrenme çıktıları. */
TYT.unit({"subject":"matematik","id":"mat-9-t1","order":100,"title":"Sayılar","grade":9,"maarif":"Matematik 9. sınıf · 1. Tema: Sayılar"});
TYT.unit({"subject":"matematik","id":"mat-10-t3","order":106,"title":"Sayılar","grade":10,"maarif":"Matematik 10. sınıf · 3. Tema: Sayılar"});

TYT.topic({
  "unit": "mat-9-t1",
  "id": "mat-temel-kavramlar",
  "title": "Sayı Kümeleri ve Özellikleri",
  "minutes": 45,
  "level": 2,
  "freq": 3,
  "summary": "Sayı kümelerini ve kapsama ilişkisini, sıralı olma, arada olma ve kapalılık özelliklerini, bir önermeyi ispatlamayı ya da karşıt örnekle çürütmeyi, tek–çift ve ardışık sayı kurallarını öğreneceksin.",
  "goals": [
    "Sayı kümelerini kapsama ilişkisiyle karşılaştırır ve nicelikleri uygun sayı kümesiyle ilişkilendirir.",
    "Sayı kümelerinin sıralı olma, arada olma ve kapalılık özelliklerini örneklerle sınar.",
    "Sayı kümelerine ilişkin önermeleri doğrudan ispatla doğrular ya da karşıt örnekle çürütür.",
    "Tek–çift, işaret ve ardışık sayı kurallarını bağlam içindeki problemlerde kullanır."
  ],
  "outcomes": [
    {
      "code": "MAT.9.1.3",
      "text": "Farklı sayı kümelerinin özellikleri hakkında muhakeme yapabilme"
    }
  ],
  "basis": "9. sınıf 5. Tema ve 10. sınıf 3. Tema 'Temel Kabuller': tek, çift ve ardışık tam sayılar bilinen kabul edilir; konu bunları MAT.9.1.3'teki kapalılık, genelleme ve ispat çalışmalarının malzemesi olarak kullanır.",
  "sections": [
    {
      "h": "Sayı kümeleri nasıl doğdu?",
      "body": "Sayıları yazmak için kullandığımız **0, 1, 2, …, 9** sembollerine rakam, rakamlarla oluşturulan çokluk ifadelerine sayı denir. Her rakam bir sayıdır ama 23 gibi sayılar rakam değildir; çok basamaklı bir sayının ilk rakamı da 0 olamaz.\n\nSayı kümeleri insanlığın ihtiyaçlarıyla genişledi. Sürüyü saymak doğal sayıları; borç ve sıfırın altındaki sıcaklıklar negatif sayıları; bir bütünü paylaşmak ya da ölçmek kesirleri gerektirdi. Antik Yunan'da kenarı 1 birim olan karenin köşegeninin (√2) iki tam sayının oranı olarak yazılamadığının fark edilmesi irrasyonel sayıların keşfine yol açtı. Bugün fizikte hız, yer çekimi ivmesi (yaklaşık 9,8 m/s²) ya da bir telin uzunluğu gibi sürekli değişebilen nicelikleri gerçek sayılarla ifade ederiz; bir sınıftaki öğrenci sayısı ise her zaman bir doğal sayıdır."
    },
    {
      "h": "Sayı kümeleri ve kapsama",
      "body": "- **Doğal sayılar:** ℕ = {0, 1, 2, 3, …}\n- **Tam sayılar:** ℤ = {…, −2, −1, 0, 1, 2, …}; 0 ne pozitif ne negatiftir.\n- **Rasyonel sayılar:** ℚ = {a/b | a, b ∈ ℤ, b ≠ 0}. Her tam sayı rasyoneldir: 5 = 5/1.\n- **İrrasyonel sayılar (ℚ'):** a/b biçiminde yazılamayan sayılardır: √2, √3, π gibi. Ondalık açılımları devretmeden sonsuza gider.\n- **Gerçek sayılar:** ℝ = ℚ ∪ ℚ'.\n\nKümeler arasındaki ilişki `ℕ ⊆ ℤ ⊆ ℚ ⊆ ℝ` biçimindedir ve ℚ ∩ ℚ' = ∅'dir. Köklü görünen her sayı irrasyonel değildir: √9 = 3 rasyoneldir."
    },
    {
      "h": "Sıralı olma, arada olma ve kapalılık",
      "body": "Bu üç özellik sayı kümelerini birbirinden ayırır:\n\n- **Sıralı olma:** Kümedeki her iki sayı karşılaştırılabilir ve elemanlar küçükten büyüğe dizilebilir. ℕ'de her sayının bir \"sonraki\" sayısı vardır (3'ten sonra 4 gelir); ℚ'de ise 1/2'den hemen sonra gelen bir rasyonel sayı yoktur.\n- **Arada olma:** Kümenin herhangi iki sayısı arasında yine o kümeden bir sayı bulunur. ℤ'de bu özellik yoktur: 2 ile 3 arasında tam sayı yoktur.\n- **Kapalılık:** Kümenin iki elemanıyla yapılan işlemin sonucu yine o kümededir.\n\n| küme | + | − | · | ÷ (bölen ≠ 0) |\n| --- | --- | --- | --- | --- |\n| ℕ | kapalı | değil | kapalı | değil |\n| ℤ | kapalı | kapalı | kapalı | değil |\n| ℚ | kapalı | kapalı | kapalı | kapalı |\n| ℚ' | değil | değil | değil | değil |\n| ℝ | kapalı | kapalı | kapalı | kapalı |\n\nℕ çıkarmada kapalı değildir: 3 − 5 = −2 ∉ ℕ. ℚ' hiçbir işlemde kapalı değildir: √2 · √2 = 2 ve √2 + (−√2) = 0 rasyoneldir."
    },
    {
      "h": "Önerme, genelleme ve ispat",
      "body": "Birkaç örnekte gözlediğin bir örüntüyü genellemeye dönüştürmek için onu bir **önerme** olarak yazar, sonra ispatlar ya da çürütürsün. \"İki tek sayının toplamı çifttir.\" önermesinde **hipotez** \"sayılar tektir\", **hüküm** \"toplam çifttir\" kısmıdır.\n\n**Doğrudan ispat:** Hipotezden başlayıp hükme ulaşırsın. m, n ∈ ℤ olmak üzere tek sayılar 2m + 1 ve 2n + 1 biçimindedir: `(2m + 1) + (2n + 1) = 2(m + n + 1)`. m + n + 1 bir tam sayı olduğundan toplam çifttir.\n\nArada olma özelliği de böyle ispatlanır: a = p/q ve b = r/s rasyonelse `(a + b) / 2 = (ps + rq) / (2qs)` de rasyoneldir. a < b eşitsizliğinin iki yanına önce a, sonra b eklenirse 2a < a + b < 2b, yani `a < (a + b) / 2 < b` bulunur.\n\n**Karşıt (aksine) örnek:** \"İki irrasyonel sayının çarpımı irrasyoneldir.\" önermesi yanlıştır; çünkü √2 · √2 = 2. Bir genellemeyi çürütmek için tek bir karşıt örnek yeter; doğru olduğunu göstermek için ise örnek denemek yetmez, ispat gerekir."
    },
    {
      "h": "Tek–çift, işaret ve ardışık sayılar",
      "body": "k ∈ ℤ olmak üzere 2k çift, 2k + 1 tek sayıdır; **0 çifttir**. T + T = Ç, T + Ç = T, T · T = T olur; çarpımda tek bir çift çarpan sonucu çift yapar.\n\nÇarpma ve bölmede işaretler aynıysa sonuç pozitif, farklıysa negatiftir. Negatif sayının çift kuvveti pozitiftir: (−2)⁴ = 16; ama parantez yoksa üs yalnızca 2'ye aittir: −2⁴ = −16.\n\nArdışık sayılar belirli bir artışla dizilir: n, n + 1, n + 2 ya da 2n + 1, 2n + 3, 2n + 5.\n\n`Terim sayısı = (Son terim − İlk terim) / Artış + 1`\n\n`Toplam = (İlk terim + Son terim) · Terim sayısı / 2`\n\n> TYT'de nasıl sorulur? Koltuk ve sıra numaraları ya da masalara oturan kişiler gibi bir bağlamda tek–çift durumu ya da terim sayısı sorulur; harflere küçük sayılar vererek seçenekleri hızla elersin."
    }
  ],
  "keyPoints": [
    "ℕ ⊆ ℤ ⊆ ℚ ⊆ ℝ; ℝ = ℚ ∪ ℚ' ve ℚ ∩ ℚ' = ∅.",
    "Onluk sistemde 10 rakam vardır; çok basamaklı bir sayının ilk rakamı 0 olamaz.",
    "ℕ toplama ve çarpmada; ℤ toplama, çıkarma ve çarpmada; ℚ ve ℝ dört işlemde (0'a bölme hariç) kapalıdır.",
    "ℚ' hiçbir işlemde kapalı değildir: √2 · √2 = 2.",
    "Arada olma: a < b rasyonelse (a + b) / 2 de rasyoneldir ve aralarındadır; ℤ'de bu özellik yoktur.",
    "Genellemeyi çürütmek için tek karşıt örnek yeter; ispat için örnek denemek yetmez.",
    "0 çift sayıdır, ne pozitif ne negatiftir; T + T = Ç, T · T = T.",
    "(−2)⁴ = 16 ama −2⁴ = −16.",
    "Terim sayısı = (son − ilk) / artış + 1; toplam = (ilk + son) · terim sayısı / 2."
  ],
  "pitfalls": [
    "Birkaç örnekte doğru çıkan bir önermeyi ispatlanmış saymak.",
    "Köklü görünen her sayıyı irrasyonel sanmak: √16 = 4 rasyoneldir.",
    "ℕ'nin çıkarmada kapalı olduğunu düşünmek: 3 − 5 = −2 ∉ ℕ.",
    "0'ı tek ya da pozitif sayı saymak.",
    "Terim sayısında +1'i unutmak: 5'ten 25'e kadar tam sayılar 20 değil 21 tanedir."
  ],
  "examples": [
    {
      "q": "\"Ardışık iki tam sayının çarpımı her zaman çifttir.\" önermesini ispatlayınız.",
      "a": "Ardışık iki tam sayı n ve n + 1 olsun. İki durum vardır:\n\n- n çiftse n = 2k yazılır: n(n + 1) = 2k(n + 1), yani çarpım çifttir.\n- n tekse n + 1 çifttir: n + 1 = 2k ⇒ n(n + 1) = 2kn, yine çifttir.\n\nHer durumda hüküm sağlandığı için önerme doğrudur. Bu, durumlara ayırarak yapılan doğrudan bir ispattır."
    },
    {
      "q": "\"Her a, b ∈ ℚ' için a + b irrasyoneldir.\" önermesi doğru mudur?",
      "a": "Bir karşıt örnek arayalım: a = 1 + √2 ve b = 1 − √2 irrasyoneldir.\n\n`a + b = (1 + √2) + (1 − √2) = 2`\n\n2 rasyonel olduğundan önerme yanlıştır; ℚ' toplama işlemine göre kapalı değildir. Tek bir karşıt örnek önermeyi çürütmeye yeter."
    },
    {
      "q": "Bir otoparkta araç yerleri ardışık çift sayılarla 12, 14, 16, …, 50 diye numaralandırılmıştır. Kaç araç yeri vardır ve numaraların toplamı kaçtır?",
      "a": "Terim sayısı: (50 − 12) / 2 + 1 = 19 + 1 = 20.\n\nToplam: (12 + 50) · 20 / 2 = 62 · 10 = 620."
    }
  ],
  "quiz": [
    {
      "q": "Aşağıdaki önermelerden hangisi her zaman doğrudur?",
      "choices": [
        "İki irrasyonel sayının toplamı irrasyoneldir.",
        "İki tam sayının bölümü bir tam sayıdır.",
        "İki rasyonel sayının farkı rasyoneldir.",
        "Bir rasyonel sayı ile bir irrasyonel sayının çarpımı irrasyoneldir.",
        "İki doğal sayının farkı bir doğal sayıdır."
      ],
      "answer": 2,
      "why": "ℚ çıkarma işlemine göre kapalıdır: a/b − c/d = (ad − bc) / (bd) yine iki tam sayının oranıdır. Diğerlerine karşıt örnek verilebilir: √2 + (−√2) = 0, 3 ÷ 2 = 1,5, 0 · √2 = 0 ve 2 − 5 = −3 ∉ ℕ."
    },
    {
      "q": "Bir tiyatroda koltuklar 1'den başlayarak numaralandırılmıştır; tek numaralı koltuklar salonun sol tarafında, çift numaralılar sağ tarafındadır. Ece, Can ve Defne'nin koltuk numaraları sırasıyla e, c ve d'dir. e + c bir tek sayı ve c · d bir tek sayı olduğuna göre aşağıdakilerden hangisi kesinlikle doğrudur?",
      "choices": [
        "Ece sağ tarafta, Can ile Defne sol tarafta oturur.",
        "Üçü de sol tarafta oturur.",
        "Ece ile Defne aynı tarafta oturur.",
        "Can sağ tarafta oturur.",
        "e + d bir çift sayıdır."
      ],
      "answer": 0,
      "why": "c · d tek ise c ve d'nin ikisi de tektir; Can ile Defne sol taraftadır. e + c tek ve c tek olduğundan e çifttir; Ece sağ taraftadır. e + d = Ç + T olduğundan tektir; bu yüzden son seçenek yanlıştır."
    },
    {
      "q": "Aşağıdaki nicelikler, değerlerinin ait olduğu en dar sayı kümesiyle (ℕ, ℤ, ℚ, ℚ', ℝ arasından) eşleştiriliyor:\n\n| nicelik | değer |\n| --- | --- |\n| I. Bir sınıftaki öğrenci sayısı | 32 |\n| II. Bir kış sabahı ölçülen hava sıcaklığı | −7 °C |\n| III. Bir koşucunun 100 m derecesi | 10,48 s |\n| IV. Alanı 2 m² olan kare masanın kenarı | √2 m |\n\nI, II, III ve IV için doğru eşleştirme sırasıyla aşağıdakilerden hangisidir?",
      "choices": [
        "ℕ, ℤ, ℤ, ℚ'",
        "ℤ, ℤ, ℚ, ℚ'",
        "ℕ, ℕ, ℚ, ℚ'",
        "ℕ, ℤ, ℚ', ℚ'",
        "ℕ, ℤ, ℚ, ℚ'"
      ],
      "answer": 4,
      "why": "32 ∈ ℕ'dir (ℤ'nin de elemanıdır ama en dar küme ℕ'dir). −7 negatif olduğundan ℕ'de değil ℤ'dedir. 10,48 = 1048/100 rasyoneldir ama tam sayı değildir; sonlu ondalık açılımı olduğu için irrasyonel de değildir. 2 tam kare olmadığından √2 irrasyoneldir."
    },
    {
      "q": "Aşağıdaki genellemelerden hangisi bir karşıt örnekle çürütülebilir?",
      "choices": [
        "Her a, b ∈ ℤ için a − b bir tam sayıdır.",
        "Her a, b ∈ ℚ' için a · b irrasyoneldir.",
        "Her a, b ∈ ℚ için a < b ise a < (a + b) / 2 < b olur.",
        "Her tek tam sayının karesi tektir.",
        "Her a, b ∈ ℝ için a + b bir gerçek sayıdır."
      ],
      "answer": 1,
      "why": "a = b = √2 alınırsa a · b = 2 rasyonel olur; bu tek karşıt örnek genellemeyi çürütür. D seçeneği doğrudur: (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1 tektir. A ve E kapalılık, C ise arada olma özelliğidir."
    },
    {
      "q": "Bir sınav salonunda sıralar 1'den başlayarak ardışık numaralandırılmıştır. Tek numaralı sıralara A kitapçığı dağıtılıyor. Numarası 37 ile 85 arasında (37 ve 85 dâhil) olan sıralara kaç tane A kitapçığı dağıtılır?",
      "choices": [
        "21",
        "22",
        "24",
        "25",
        "26"
      ],
      "answer": 3,
      "why": "37'den 85'e kadar tek sayılar 2'şer artar: (85 − 37) / 2 + 1 = 24 + 1 = 25. Sondaki +1'i unutan 24'ü bulur."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Sayı Kümeleri ve Özellikleri",
      "subtitle": "Kapalılık, arada olma ve ispat",
      "say": "Merhaba! Bu derste sayı kümelerini yalnızca ezberlemeyeceğiz. Her kümenin hangi işlemlerde kapalı olduğunu, iki sayı arasında başka bir sayı bulunup bulunmadığını ve bir genellemeyi nasıl ispatlayıp çürüteceğimizi konuşacağız."
    },
    {
      "type": "timeline",
      "title": "Sayılar ihtiyaçtan doğdu",
      "items": [
        {
          "t": "Saymak",
          "d": "Doğal sayılar"
        },
        {
          "t": "Borç, soğuk",
          "d": "Negatif sayılar, tam sayılar"
        },
        {
          "t": "Paylaşmak, ölçmek",
          "d": "Kesirler, rasyonel sayılar"
        },
        {
          "t": "Karenin köşegeni",
          "d": "√2 ile irrasyonel sayılar"
        },
        {
          "t": "Sayı doğrusu",
          "d": "Gerçek sayılar"
        }
      ],
      "say": "Önce saymak için doğal sayıları kullandık. Borç ve sıfırın altındaki sıcaklıklar negatif sayıları, paylaşmak ve ölçmek kesirleri gerektirdi. Kenarı bir birim olan karenin köşegeni kesir olarak yazılamadı ve irrasyonel sayılar ortaya çıktı. Hepsi birlikte gerçek sayıları oluşturur."
    },
    {
      "type": "formula",
      "title": "Kapsama",
      "formula": "ℕ ⊆ ℤ ⊆ ℚ ⊆ ℝ",
      "note": "ℝ = ℚ ∪ ℚ' ve ℚ ∩ ℚ' = ∅",
      "say": "Doğal sayılar tam sayıların, tam sayılar rasyonel sayıların, rasyonel sayılar da gerçek sayıların alt kümesidir. İrrasyonel sayılar rasyonellerle hiç kesişmez; ikisinin birleşimi gerçek sayıları verir."
    },
    {
      "type": "compare",
      "title": "Kapalılık",
      "left": {
        "label": "Kapalı",
        "items": [
          "ℕ: toplama, çarpma",
          "ℤ: toplama, çıkarma, çarpma",
          "ℚ ve ℝ: dört işlem (0'a bölme hariç)"
        ]
      },
      "right": {
        "label": "Kapalı değil",
        "items": [
          "ℕ'de çıkarma: 3 − 5 = −2",
          "ℤ'de bölme: 3 ÷ 2 = 1,5",
          "İrrasyonellerde: √2 · √2 = 2"
        ]
      },
      "say": "Bir küme bir işleme göre kapalıysa sonuç hep o kümede kalır. Doğal sayılarda üçten beşi çıkarınca eksi iki çıkar, yani doğal sayılar çıkarmaya göre kapalı değildir. İrrasyonel sayılar hiçbir işlemde kapalı değildir; kök iki ile kök ikinin çarpımı ikidir."
    },
    {
      "type": "example",
      "title": "Arada olma",
      "q": "a < b iki rasyonel sayı. Aralarında rasyonel sayı var mı?",
      "a": "(a + b) / 2 rasyoneldir ve a < (a + b) / 2 < b",
      "say": "İki rasyonel sayının ortalamasını alalım. Pay ve paydası tam sayı olduğu için ortalama da rasyoneldir ve iki sayının tam ortasındadır. Bu adımı tekrarlayarak aralarına sonsuz sayıda rasyonel sayı yerleştirebiliriz. Tam sayılarda ise iki ile üç arasında hiç tam sayı yoktur."
    },
    {
      "type": "bullets",
      "title": "İspat mı, karşıt örnek mi?",
      "items": [
        "Hipotez: sayılar tektir",
        "Hüküm: toplam çifttir",
        "(2m + 1) + (2n + 1) = 2(m + n + 1)",
        "Tek bir karşıt örnek genellemeyi çürütür"
      ],
      "say": "Bir önermede hipotez başlangıç koşuludur, hüküm ise varılan sonuçtur. İki tek sayının toplamının çift olduğunu cebirle her durum için gösteririz. Ama bir genellemenin yanlış olduğunu göstermek için tek bir karşıt örnek yeterlidir."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "ℕ ⊆ ℤ ⊆ ℚ ⊆ ℝ",
        "ℚ ve ℝ dört işlemde kapalı",
        "İrrasyoneller hiçbir işlemde kapalı değil",
        "Örnek ispat değildir; karşıt örnek çürütür"
      ],
      "say": "Özetleyelim: Sayı kümeleri iç içedir ve her birinin kapalı olduğu işlemler farklıdır. Rasyonel sayılarda iki sayı arasına her zaman başka bir rasyonel sayı sığar. Genellemeyi ispatla, yanlış önermeyi karşıt örnekle çürüt. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t1",
  "id": "mat-rasyonel-sayilar",
  "title": "Rasyonel Sayılar ve Ondalık Gösterim",
  "minutes": 45,
  "level": 2,
  "freq": 3,
  "summary": "Rasyonel sayılarla dört işlemi, kesir ve ondalık gösterimleri sıralamayı, sayıları sayı doğrusunda yaklaşık konumlandırmayı ve sonlu ya da devirli ondalık açılımların neden rasyonel olduğunu öğreneceksin.",
  "goals": [
    "Rasyonel sayılarla dört işlemi işlem önceliğine uygun yapar.",
    "Kesir ve ondalık gösterimleri karşılaştırarak sıralar, sayıları sayı doğrusunda yaklaşık konumlandırır.",
    "Bir kesrin ondalık açılımının sonlu ya da devirli olacağını paydasından çıkarır.",
    "Devirli ondalık açılımları kesre çevirir ve bunların neden rasyonel olduğunu gerekçelendirir."
  ],
  "outcomes": [
    {
      "code": "MAT.9.1.3",
      "text": "Farklı sayı kümelerinin özellikleri hakkında muhakeme yapabilme"
    }
  ],
  "basis": "9. sınıf 1. Tema 'Temel Kabuller': ondalık gösterimle dört işlem, basamak değerleri ve tabanı rasyonel, kuvveti tam sayı olan üslü gösterimlerle işlem bilinen kabul edilir; konu bunları sayı kümelerinin özellikleri (MAT.9.1.3) bağlamında pekiştirir.",
  "sections": [
    {
      "h": "Neden kesir ve ondalık gösterim?",
      "body": "100 metre koşusunda iki sporcu da \"10 saniyede\" bitirmiş görünebilir; sıralamayı 10,48 ve 10,52 saniye gibi ondalık değerler belirler. Tam sayılar bu farkı göstermeye yetmez; ölçme ve paylaşma, tam sayılardan daha \"ince\" sayılar gerektirir.\n\na, b ∈ ℤ ve b ≠ 0 olmak üzere a/b biçiminde yazılabilen sayılara **rasyonel sayı** denir. Aynı rasyonel sayının pek çok gösterimi vardır: 3/4 = 6/8 = 75/100 = 0,75. Pay ve payda 0'dan farklı aynı sayıyla çarpılır ya da bölünürse kesrin değeri değişmez."
    },
    {
      "h": "Rasyonel sayılarla işlemler",
      "body": "- **Toplama–çıkarma:** Paydalar eşitlenir: `2/3 + 1/4 = 8/12 + 3/12 = 11/12`.\n- **Çarpma:** Paylar ve paydalar çarpılır; önce sadeleştirmek işi kısaltır.\n- **Bölme:** Birinci kesir ikincinin tersiyle çarpılır: `(3/5) ÷ (9/10) = (3/5) · (10/9) = 2/3`.\n\nİşlem önceliği: parantez, üs, çarpma–bölme, toplama–çıkarma (aynı öncelikte soldan sağa). Merdiven kesirlerde en alttaki kesirden başlanır: `1 + 1 / (1 + 1/2) = 1 + 2/3 = 5/3`.\n\nOndalık gösterimle çarparken virgülden sonraki basamak sayıları toplanır (0,3 · 0,02 = 0,006); bölerken iki sayının virgülü aynı miktarda kaydırılır (1,2 ÷ 0,04 = 120 ÷ 4 = 30)."
    },
    {
      "h": "Sıralama ve sayı doğrusu",
      "body": "- Paydalar eşitse payı büyük olan büyüktür; pozitif kesirlerde paylar eşitse paydası küçük olan büyüktür.\n- 1'e uzaklığı karşılaştır: 7/8 = 1 − 1/8 ve 9/10 = 1 − 1/10 olduğundan 9/10 daha büyüktür.\n- b, d > 0 iken a/b ile c/d karşılaştırılırken a · d ile b · c karşılaştırılır.\n- Ondalık gösterimleri aynı basamak sayısına tamamla: 12,5 = 12,50 > 12,48.\n- Negatif sayılarda sıralama tersine döner: −1/3 > −1/2.\n\nBir sayıyı sayı doğrusunda yaklaşık konumlandırmak için onu iki ardışık tam sayı ya da ondalık arasına sıkıştır. −5/3 = −1,66… olduğundan −2 ile −1 arasındadır ve −2'ye daha yakındır. √7 için 2,6² = 6,76 ve 2,7² = 7,29 olduğundan 2,6 < √7 < 2,7 bulunur; böylece irrasyonel bir sayının yerini de yaklaşık olarak gösterebilirsin."
    },
    {
      "h": "Sonlu mu, devirli mi?",
      "body": "Bir kesri ondalık açılıma çevirmek, payı paydaya bölmektir. Sadeleşmiş kesrin paydası **yalnızca 2 ve 5 çarpanlarını** içeriyorsa açılım sonludur; çünkü kesir, paydası 10'un kuvveti olan bir kesre genişletilebilir: 3/8 = 375/1000 = 0,375. Paydada başka bir asal çarpan varsa açılım devirlidir: 1/3 = 0,3̅ ve 5/6 = 0,83̅.\n\nNeden devreder? 7'ye bölmede kalan yalnızca 0, 1, …, 6 olabilir. Kalan hiç 0 olmuyorsa en geç 6 adım sonra bir kalan tekrar eder ve basamaklar aynı sırayla yinelenir: 1/7 = 0,1̅4̅2̅8̅5̅7̅.\n\n> Dikkat: Sadeleştirmeden karar verme. 21/56 = 3/8 olduğundan açılımı sonludur."
    },
    {
      "h": "Devirli açılımdan kesre",
      "body": "Devirli bir sayının rasyonel olduğunu cebirle gösterebiliriz. x = 0,4̅ = 0,444… olsun. 10x = 4,444… olur; iki eşitlik taraf tarafa çıkarılınca devreden kısım yok olur: 9x = 4 ⇒ x = 4/9.\n\nBu yöntemden genel kural çıkar:\n\n`Kesir = (Sayının tamamı − Devretmeyen kısım) / (Devreden basamak kadar 9, devretmeyen ondalık basamak kadar 0)`\n\n- 0,1̅2̅ = 12/99 = 4/33\n- 1,2̅3̅ = (123 − 1) / 99 = 122/99\n- 0,25̅ = (25 − 2) / 90 = 23/90\n\n**0,9̅ = 1**'dir: (9 − 0) / 9 = 1. Rasyonel sayılar **yoğundur**: İki rasyonel sayının ortalaması da rasyonel olduğundan aralarına sonsuz sayıda rasyonel sayı sığar. Yine de sayı doğrusunda √2 gibi irrasyonel sayılara karşılık gelen boşluklar kalır.\n\n> TYT'de nasıl sorulur? Bir derece tablosu, bir tarif ya da raf etiketi verilir; değerleri aynı gösterime çevirip karşılaştırman ya da hesaplaman beklenir."
    }
  ],
  "keyPoints": [
    "Rasyonel sayı: a/b (a, b ∈ ℤ, b ≠ 0); aynı sayının kesir ve ondalık gösterimleri vardır.",
    "Bölmede ikinci kesir ters çevrilip çarpılır.",
    "b, d > 0 iken a/b ile c/d karşılaştırmasında a · d ile b · c karşılaştırılır.",
    "Ondalıkları karşılaştırırken basamak sayılarını eşitle: 12,5 = 12,50.",
    "Sadeleşmiş paydada yalnızca 2 ve 5 çarpanı varsa açılım sonlu, değilse devirlidir.",
    "Devirli sayı = (tamamı − devretmeyen) / (9'lar ve 0'lar); devirli açılımlar rasyoneldir.",
    "0,9̅ = 1.",
    "İki rasyonel sayı arasında sonsuz sayıda rasyonel sayı vardır."
  ],
  "pitfalls": [
    "Kesirleri toplarken payları ve paydaları ayrı ayrı toplamak: 1/2 + 1/3 ≠ 2/5.",
    "12,5 ile 12,48'i karşılaştırırken virgülden sonraki kısımları tam sayı gibi okuyup 5 < 48 sanmak.",
    "Sadeleştirmeden paydaya bakıp açılımın devirli olduğuna karar vermek: 21/56 = 3/8.",
    "0,25̅ ile 0,2̅5̅'i aynı sanmak; ilkinde yalnızca 5 devreder.",
    "Negatif kesirlerde sıralamanın tersine döndüğünü unutmak."
  ],
  "examples": [
    {
      "q": "a = 7/9, b = 9/11, c = 5/6 sayılarını küçükten büyüğe sıralayınız.",
      "a": "Üç kesir de 1'den küçüktür; 1'e uzaklıklarına bakalım: 1 − 7/9 = 2/9, 1 − 9/11 = 2/11, 1 − 5/6 = 1/6 = 2/12.\n\nPaylar eşit (2) olduğundan paydası büyük olan uzaklık küçüktür: 2/12 < 2/11 < 2/9.\n\n1'e en yakın olan en büyüktür: `a < b < c`."
    },
    {
      "q": "(0,3̅ + 0,16̅) / 0,5 işleminin sonucu kaçtır?",
      "a": "0,3̅ = 3/9 = 1/3 ve 0,16̅ = (16 − 1) / 90 = 15/90 = 1/6.\n\nToplam: 1/3 + 1/6 = 2/6 + 1/6 = 1/2.\n\n0,5 = 1/2 olduğundan sonuç (1/2) ÷ (1/2) = 1."
    },
    {
      "q": "−5/3 ve √7 sayılarını sayı doğrusunda yaklaşık konumlandırınız.",
      "a": "−5/3 = −1,666… olduğundan sayı −2 ile −1 arasındadır ve −1,7'ye çok yakındır; yani −2'ye daha yakındır.\n\n√7 için tam karelere bak: 2² = 4 < 7 < 9 = 3² ⇒ 2 < √7 < 3. Daha ince bölmek için 2,6² = 6,76 < 7 < 7,29 = 2,7² ⇒ 2,6 < √7 < 2,7.\n\nSonuç: −5/3 sıfırın solunda, −2'ye yakın; √7 ise 2,6 ile 2,7 arasında, 2,65 civarındadır."
    }
  ],
  "quiz": [
    {
      "q": "Bir okulun 100 m yarışında sporcuların dereceleri tabloda verilmiştir:\n\n| sporcu | derece (s) |\n| --- | --- |\n| Ada | 12,48 |\n| Bora | 12,5 |\n| Cem | 12,09 |\n| Deniz | 12,9 |\n| Efe | 12,4 |\n\nYarışta üçüncü olan sporcu kimdir?",
      "choices": [
        "Cem",
        "Ada",
        "Efe",
        "Bora",
        "Deniz"
      ],
      "answer": 1,
      "why": "Değerleri iki ondalık basamağa tamamla: 12,48; 12,50; 12,09; 12,90; 12,40. Süre kısaldıkça derece iyileşir: Cem (12,09) < Efe (12,40) < Ada (12,48) < Bora (12,50) < Deniz (12,90). Üçüncü Ada'dır. 12,5'i 12,48'den küçük sanan (5 < 48) Bora'yı öne alır."
    },
    {
      "q": "8 kişilik bir kek tarifinde 3/4 su bardağı şeker ve 5/2 su bardağı un kullanılıyor. Aynı tarif oranlar korunarak 12 kişilik yapılırsa kullanılacak şeker ve unun toplamı kaç su bardağı olur?",
      "choices": [
        "13/4",
        "9/2",
        "37/8",
        "39/8",
        "21/4"
      ],
      "answer": 3,
      "why": "Kişi sayısı 12/8 = 3/2 katına çıkar. Şeker: (3/4) · (3/2) = 9/8; un: (5/2) · (3/2) = 15/4 = 30/8. Toplam 9/8 + 30/8 = 39/8 = 4,875 su bardağı. Ölçeklemeyi unutan 3/4 + 5/2 = 13/4 bulur."
    },
    {
      "q": "0,2̅ + 0,1̅8̅ toplamı aşağıdakilerden hangisine eşittir?",
      "choices": [
        "40/99",
        "20/99",
        "38/99",
        "4/9",
        "2/5"
      ],
      "answer": 0,
      "why": "0,2̅ = 2/9 = 22/99 ve 0,1̅8̅ = 18/99. Toplam (22 + 18) / 99 = 40/99. Devirli sayıları 2/10 ve 18/100 gibi sonlu sanan yanlış sonuca ulaşır."
    },
    {
      "q": "Bir markette aynı marka zeytinyağı üç farklı ambalajda satılıyor:\n\n| ambalaj | fiyat |\n| --- | --- |\n| 0,75 litre | 270 TL |\n| 2 litre | 680 TL |\n| 5 litre | 1.650 TL |\n\nLitre fiyatı en yüksek olan ambalaj ile en düşük olan ambalajın litre fiyatları arasındaki fark kaç TL'dir?",
      "choices": [
        "10",
        "20",
        "40",
        "60",
        "30"
      ],
      "answer": 4,
      "why": "Litre fiyatları: 270 ÷ 0,75 = 27.000 ÷ 75 = 360 TL; 680 ÷ 2 = 340 TL; 1.650 ÷ 5 = 330 TL. En yüksek 360, en düşük 330 TL'dir; fark 30 TL. 0,75'e bölmek yerine 0,75 ile çarpan yanlış bir litre fiyatı bulur."
    },
    {
      "q": "Aşağıdaki kesirlerden hangisinin ondalık açılımı sonludur?",
      "choices": [
        "5/6",
        "7/12",
        "21/56",
        "4/15",
        "11/18"
      ],
      "answer": 2,
      "why": "21/56 sadeleşince 3/8 olur; payda 8 = 2³ yalnızca 2 çarpanını içerir: 3/8 = 0,375. Diğerlerinin sadeleşmiş paydalarında 3 çarpanı vardır (6, 12, 15, 18), bu yüzden açılımları devirlidir. 56'daki 7 çarpanına bakıp sadeleştirmeden karar veren yanılır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Rasyonel Sayılar",
      "subtitle": "Kesirler, ondalıklar ve devirli sayılar",
      "say": "Merhaba! Bu derste rasyonel sayılarla işlem yapmayı, kesir ve ondalık gösterimleri karşılaştırmayı ve bir kesrin ondalık açılımının neden bazen bitip bazen sonsuza kadar tekrar ettiğini öğreneceğiz."
    },
    {
      "type": "bullets",
      "title": "Neden ondalık gösterim?",
      "items": [
        "10,48 s ile 10,52 s: sıralamayı ondalık belirler",
        "Ölçmek ve paylaşmak tam sayılara sığmaz",
        "3/4 = 0,75 = 75/100"
      ],
      "say": "Yüz metre koşusunda iki sporcu da on saniye civarında koşabilir. Kimin önde olduğunu saniyenin yüzde biri belirler. Bu yüzden ölçme ve paylaşma işlerinde kesirlere ve ondalık gösterime ihtiyaç duyarız."
    },
    {
      "type": "steps",
      "title": "Dört işlem",
      "items": [
        "Toplama: paydaları eşitle",
        "Çarpma: payı payla, paydayı paydayla",
        "Bölme: ikinciyi ters çevir, çarp",
        "Merdiven kesir: en alttan başla"
      ],
      "say": "Toplarken ve çıkarırken paydaları eşitleriz. Çarparken payları ve paydaları ayrı ayrı çarparız. Bölerken ikinci kesri ters çevirip çarparız. Merdiven kesirlerde ise işleme en alttaki kesirden başlarız."
    },
    {
      "type": "compare",
      "title": "Sonlu mu, devirli mi?",
      "left": {
        "label": "Sonlu",
        "items": [
          "Payda yalnız 2 ve 5 içerir",
          "3/8 = 0,375"
        ]
      },
      "right": {
        "label": "Devirli",
        "items": [
          "Paydada başka asal var",
          "5/6 = 0,83̅"
        ]
      },
      "say": "Önce kesri sadeleştir, sonra paydaya bak. Payda yalnızca iki ve beş çarpanlarından oluşuyorsa ondalık açılım biter. Paydada üç ya da yedi gibi başka bir asal çarpan varsa basamaklar bir yerden sonra tekrar etmeye başlar."
    },
    {
      "type": "formula",
      "title": "Devirli sayıyı kesre çevir",
      "formula": "(tamamı − devretmeyen) / (9'lar ve 0'lar)",
      "note": "0,25̅ = (25 − 2) / 90 = 23/90",
      "say": "Sayının tamamından devretmeyen kısmı çıkarırız. Paydaya devreden her basamak için dokuz, virgülden sonra devretmeyen her basamak için sıfır yazarız. Örneğin sıfır virgül yirmi beşte yalnızca beş devrediyorsa bu sayı yirmi üç bölü doksandır."
    },
    {
      "type": "example",
      "title": "Sayı doğrusunda kök yedi",
      "q": "√7 hangi iki ondalık arasında?",
      "a": "2,6² = 6,76 < 7 < 7,29 = 2,7² ⇒ 2,6 < √7 < 2,7",
      "say": "Kök yedinin yerini bulmak için karelere bakarız. İki virgül altının karesi altı virgül yetmiş altı, iki virgül yedinin karesi yedi virgül yirmi dokuzdur. Yedi bu ikisinin arasında olduğundan kök yedi de iki virgül altı ile iki virgül yedi arasındadır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Bölmede ters çevir, çarp",
        "12,5 = 12,50: basamakları eşitle",
        "Payda 2 ve 5 ise sonlu açılım",
        "Devirli sayılar rasyoneldir, 0,9̅ = 1"
      ],
      "say": "Özetleyelim: Bölmede ikinci kesri ters çevir ve ondalıkları karşılaştırırken basamak sayılarını eşitle. Sadeleşmiş paydada yalnızca iki ve beş varsa açılım sonludur. Devirli sayılar da rasyoneldir; sıfır virgül dokuz devirli tam olarak bire eşittir. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t1",
  "id": "mat-uslu-sayilar",
  "title": "Üslü Gösterimler ve Bilimsel Gösterim",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Üslü gösterimin kurallarını örüntülerden genellemeyi, sıfır, negatif ve rasyonel üssü, basit üslü denklemleri, sayı karşılaştırmayı ve bilimsel gösterimi fen bilimlerinden bağlamlarla öğreneceksin.",
  "goals": [
    "Üslü gösterimlerle ilgili kuralları örneklerden genelleyip cebirsel olarak doğrular.",
    "Sıfır, negatif ve rasyonel üslü ifadelerin değerini ve işaretini belirler.",
    "Tabanları ya da üsleri eşitleyerek basit üslü denklemleri çözer ve sayıları karşılaştırır.",
    "Fizik, kimya, biyoloji ve astronomideki büyüklükleri bilimsel gösterimle ifade eder ve karşılaştırır."
  ],
  "outcomes": [
    {
      "code": "MAT.9.1.1",
      "text": "Gerçek sayıların üslü ve köklü gösterimleriyle yapılan işlemlere dair muhakeme yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Örüntüden kurala",
      "body": "n pozitif tam sayı olmak üzere `aⁿ = a · a · … · a` (n tane a) yazılır; a taban, n üstür. Kuralları ezberlemek yerine örneklerden çıkarabilirsin:\n\n- 2³ · 2⁴ = (2 · 2 · 2) · (2 · 2 · 2 · 2) = 2⁷\n- 5² · 5³ = 5⁵\n\n**Varsayım:** Tabanlar aynıysa üsler toplanır. **Doğrulama:** m tane a ile n tane a çarpılınca m + n tane a çarpılmış olur: `aᵐ · aⁿ = aᵐ⁺ⁿ`.\n\nSıfır ve negatif üs de örüntüden doğar: 2³ = 8, 2² = 4, 2¹ = 2 dizisinde üs 1 azaldıkça sayı 2'ye bölünür. Örüntüyü sürdürürsen 2⁰ = 1, 2⁻¹ = 1/2, 2⁻² = 1/4 olur. Genelleme: `a⁰ = 1` ve `a⁻ⁿ = 1 / aⁿ` (a ≠ 0). **0⁰ tanımsızdır.** Negatif üs sayıyı negatif yapmaz; tabanı ters çevirir: (2/3)⁻² = 9/4."
    },
    {
      "h": "Temel kurallar ve işaret",
      "body": "| kural | örnek |\n| --- | --- |\n| aᵐ · aⁿ = aᵐ⁺ⁿ | 2³ · 2⁴ = 2⁷ |\n| aᵐ / aⁿ = aᵐ⁻ⁿ | 5⁶ / 5² = 5⁴ |\n| (aᵐ)ⁿ = aᵐⁿ | (3²)³ = 3⁶ |\n| aⁿ · bⁿ = (a · b)ⁿ | 2⁵ · 5⁵ = 10⁵ |\n\n**Toplamada böyle bir kural yoktur:** 2³ + 2⁴ = 8 + 16 = 24, oysa 2⁷ = 128. Benzer terimler ortak paranteze alınır: 3ⁿ⁺² + 3ⁿ = 3ⁿ(9 + 1) = 10 · 3ⁿ ve 2ⁿ + 2ⁿ = 2ⁿ⁺¹.\n\n(−a)ⁿ ifadesi n çiftse pozitif, tekse negatiftir: (−2)⁴ = 16, (−2)³ = −8. Parantez yoksa üs yalnızca sayıya aittir: **−2⁴ = −16**."
    },
    {
      "h": "Rasyonel üs: köke açılan kapı",
      "body": "Kuvvetin kuvveti kuralını rasyonel üslere genişletelim. a > 0 için (a^(1/2))² = a¹ = a olmalıdır; karesi a olan pozitif sayı √a olduğundan `a^(1/2) = √a` olur. Benzer biçimde:\n\n`a^(m/n) = ⁿ√(aᵐ) = (ⁿ√a)ᵐ` (a > 0, n ≥ 2)\n\n- 8^(2/3) = (∛8)² = 2² = 4\n- 27^(−1/3) = 1 / ∛27 = 1/3\n- 4^(1/2) · 4^(3/2) = 4² = 16\n\nYani köklü gösterim, üssü rasyonel sayı olan üslü gösterimin başka bir yazılışıdır. Çarpma ve bölme kuralları rasyonel üslerde de geçerlidir; köklü gösterimlerle işlemleri bir sonraki konuda ayrıntılı göreceksin."
    },
    {
      "h": "Basit üslü denklemler ve karşılaştırma",
      "body": "Farklı tabanları **ortak asal tabana** çevir: 4 = 2², 8 = 2³, 0,25 = 2⁻². Tabanlar eşitse (taban 0, 1 ve −1 değilse) üsler de eşittir:\n\n`4ˣ⁺¹ = 8ˣ ⇒ 2²ˣ⁺² = 2³ˣ ⇒ 2x + 2 = 3x ⇒ x = 2`\n\nSayıları karşılaştırırken tabanları ya da üsleri eşitle. a = 2³⁰, b = 3²⁰, c = 5¹⁰ için üslerin ortak böleni 10 alınırsa a = 8¹⁰, b = 9¹⁰, c = 5¹⁰ olur; üsler eşitken tabanı büyük olan büyüktür: c < a < b. Taban 0 ile 1 arasındaysa üs büyüdükçe sayı küçülür: (0,5)³ < (0,5)²."
    },
    {
      "h": "Bilimsel gösterim: bilimin ortak dili",
      "body": "Bir sayının `a · 10ⁿ` (1 ≤ |a| < 10, n ∈ ℤ) biçiminde yazılmasına **bilimsel gösterim** denir. Fen bilimleri çok büyük ve çok küçük büyüklükleri bu dille yazar:\n\n| büyüklük | yaklaşık değer |\n| --- | --- |\n| Bir ışık yılı | 9,46 · 10¹² km |\n| Güneş–Dünya uzaklığı | 1,5 · 10⁸ km |\n| Hidrojen atomunun yarıçapı | 5,3 · 10⁻¹¹ m |\n| Havadaki karbondioksit oranı (hacimce) | 4,2 · 10⁻⁴ (milyonda yaklaşık 420) |\n\nÇarparken katsayılar çarpılır, 10'un üsleri toplanır; sonra katsayı 1 ile 10 arasına getirilir: (6 · 10⁸) · (5 · 10⁻³) = 30 · 10⁵ = 3 · 10⁶. Bölerken katsayılar bölünür, üsler çıkarılır. Karşılaştırmada önce 10'un üssüne, üsler eşitse katsayıya bakılır. 36 · 10⁵ bilimsel gösterim değildir; doğrusu 3,6 · 10⁶'dır.\n\n> TYT'de nasıl sorulur? Bir hücre ile virüsün çapı ya da gezegen uzaklıkları verilir; oranı ya da süreyi üslü işlemle bulman beklenir."
    }
  ],
  "keyPoints": [
    "aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ / aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, aⁿ · bⁿ = (ab)ⁿ.",
    "a⁰ = 1 ve a⁻ⁿ = 1 / aⁿ (a ≠ 0); 0⁰ tanımsızdır.",
    "a^(m/n) = ⁿ√(aᵐ) (a > 0); köklü gösterim rasyonel üslü gösterimdir.",
    "(−a)ⁿ: n çiftse pozitif, tekse negatif; −aⁿ = −(aⁿ).",
    "Toplamada kural yok: aᵐ + aⁿ ≠ aᵐ⁺ⁿ; ortak paranteze al.",
    "Tabanlar eşitse üsler eşittir (taban 0, 1, −1 değilse).",
    "Bilimsel gösterim: a · 10ⁿ, 1 ≤ |a| < 10; çarpmada üsler toplanır, bölmede çıkarılır."
  ],
  "pitfalls": [
    "−2⁴ ile (−2)⁴ ifadelerini aynı sanmak: −16 ≠ 16.",
    "2³ + 2⁴ = 2⁷ yazmak; toplamada üsler toplanmaz.",
    "Negatif üssün sayıyı negatif yaptığını sanmak: 2⁻³ = 1/8 > 0.",
    "Bilimsel gösterimle bölmede üsleri çıkarırken işaret hatası yapmak: 10⁻⁶ / 10⁻⁷ = 10¹.",
    "Bilimsel gösterimde katsayıyı 10 ya da daha büyük bırakmak (30 · 10⁵ gibi)."
  ],
  "examples": [
    {
      "q": "(2⁵ + 2⁵ + 2⁵ + 2⁵) / 4³ işleminin sonucu kaçtır?",
      "a": "Dört tane aynı terimin toplamı: 4 · 2⁵ = 2² · 2⁵ = 2⁷.\n\nPayda: 4³ = (2²)³ = 2⁶.\n\n`2⁷ / 2⁶ = 2`\n\nÜsleri toplayıp 2²⁰ yazmak, toplamada kural olmadığını unutmaktır."
    },
    {
      "q": "27^(2/3) · 9^(−1/2) işleminin sonucu kaçtır?",
      "a": "27^(2/3) = (∛27)² = 3² = 9 ve 9^(−1/2) = 1 / √9 = 1/3.\n\nÇarpım: 9 · 1/3 = 3.\n\nOrtak taban 3 ile de doğrulayabilirsin: 27^(2/3) = 3² ve 9^(−1/2) = 3⁻¹ ⇒ 3²⁻¹ = 3."
    },
    {
      "q": "Bir bakteri türünün sayısı her 20 dakikada iki katına çıkıyor. Başlangıçta 5 · 10³ bakteri bulunan bir ortamda 2 saat sonra kaç bakteri olur? Sonucu bilimsel gösterimle yazınız.",
      "a": "2 saat = 120 dakika; 120 / 20 = 6 kez iki katına çıkar.\n\n5 · 10³ · 2⁶ = 5 · 64 · 10³ = 320 · 10³ = 3,2 · 10⁵ bakteri."
    }
  ],
  "quiz": [
    {
      "q": "−2⁴ + (−2)⁴ − (−1)²⁰²⁵ + 5⁰ işleminin sonucu kaçtır?",
      "choices": [
        "−30",
        "0",
        "34",
        "−32",
        "2"
      ],
      "answer": 4,
      "why": "−2⁴ = −16 (üs yalnızca 2'ye aittir), (−2)⁴ = 16, (−1)²⁰²⁵ = −1 (üs tek) ve 5⁰ = 1. Sonuç: −16 + 16 − (−1) + 1 = 2. −2⁴'ü 16 sanan 34'ü, (−2)⁴'ü −16 sanan −30'u bulur."
    },
    {
      "q": "Bir insan kırmızı kan hücresinin çapı yaklaşık 8 · 10⁻⁶ m, bir grip virüsünün çapı ise yaklaşık 1 · 10⁻⁷ m'dir. Kırmızı kan hücresinin çapı, virüsün çapının yaklaşık kaç katıdır?",
      "choices": [
        "8",
        "0,8",
        "80",
        "800",
        "8 · 10⁻¹³"
      ],
      "answer": 2,
      "why": "(8 · 10⁻⁶) / (1 · 10⁻⁷) = 8 · 10^(−6 − (−7)) = 8 · 10¹ = 80. Üsleri toplayan 8 · 10⁻¹³'ü, üs farkını −1 bulan 0,8'i bulur."
    },
    {
      "q": "Güneş'in Dünya'ya uzaklığı yaklaşık 1,5 · 10⁸ km, ışığın boşluktaki hızı yaklaşık 3 · 10⁵ km/s'dir. Güneş'ten çıkan ışığın Dünya'ya ulaşması yaklaşık kaç saniye sürer?",
      "choices": [
        "5 · 10³",
        "5 · 10²",
        "2 · 10²",
        "4,5 · 10¹³",
        "5 · 10⁻³"
      ],
      "answer": 1,
      "why": "Süre = yol / hız = (1,5 · 10⁸) / (3 · 10⁵) = 0,5 · 10³ = 5 · 10² saniye, yani yaklaşık 500 saniye (8 dakika 20 saniye). Bölmek yerine çarpan 4,5 · 10¹³'ü bulur."
    },
    {
      "q": "Aşağıdaki eşitliklerden hangisi doğrudur?",
      "choices": [
        "4^(1/2) · 4^(3/2) = 16",
        "2³ + 2⁴ = 2⁷",
        "(3²)³ = 3⁵",
        "−5² = 25",
        "2⁵ · 5² = 10⁷"
      ],
      "answer": 0,
      "why": "Tabanlar aynı olduğundan üsler toplanır: 4^(1/2 + 3/2) = 4² = 16. Diğerleri yanlıştır: 2³ + 2⁴ = 24 ≠ 128; (3²)³ = 3⁶; −5² = −25; 2⁵ · 5² = 2³ · 10² = 800."
    },
    {
      "q": "Güneş'in Dünya'ya uzaklığı yaklaşık 1,5 · 10⁸ km, Neptün'e uzaklığı ise yaklaşık 4,5 · 10⁹ km'dir. Güneş–Neptün uzaklığı, Güneş–Dünya uzaklığının yaklaşık kaç katıdır?",
      "choices": [
        "3",
        "0,3",
        "300",
        "30",
        "3000"
      ],
      "answer": 3,
      "why": "(4,5 · 10⁹) / (1,5 · 10⁸) = 3 · 10¹ = 30. Gökbilimciler bu yüzden Neptün'ün Güneş'e yaklaşık 30 astronomik birim uzakta olduğunu söyler (1 astronomik birim, Güneş–Dünya uzaklığıdır)."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Üslü Gösterimler",
      "subtitle": "Örüntüden bilimsel gösterime",
      "say": "Merhaba! Bu derste üslü gösterimin kurallarını örüntülerden kendimiz çıkaracağız. Sonra rasyonel üsle köklere bir köprü kuracak, atomdan gezegenlere kadar bilimin kullandığı bilimsel gösterimi birlikte öğreneceğiz. Hazırsan başlayalım."
    },
    {
      "type": "steps",
      "title": "Örüntüden genellemeye",
      "items": [
        "2³ · 2⁴ = 2⁷",
        "5² · 5³ = 5⁵",
        "Varsayım: aᵐ · aⁿ = aᵐ⁺ⁿ",
        "Doğrulama: m + n tane a çarpılır"
      ],
      "say": "İki üzeri üç ile iki üzeri dördü çarptığımızda yedi tane iki çarpılmış olur. Birkaç örnek daha deneyince bir varsayım kurarız: Tabanlar aynıysa üsler toplanır. Sonra bunu cebirle doğrularız; m tane a ile n tane a, toplam m artı n tane a eder."
    },
    {
      "type": "bullets",
      "title": "Sıfır ve negatif üs",
      "items": [
        "2³ = 8, 2² = 4, 2¹ = 2",
        "Her adımda 2'ye böl: 2⁰ = 1",
        "2⁻¹ = 1/2, 2⁻² = 1/4",
        "0⁰ tanımsızdır"
      ],
      "say": "İki üzeri üç sekiz, iki üzeri iki dört, iki üzeri bir ikidir. Üs bir azaldıkça sayı ikiye bölünüyor. Örüntüyü sürdürünce iki üzeri sıfır bir, iki üzeri eksi bir ise yarım olur. Negatif üs sayıyı negatif yapmaz, ters çevirir."
    },
    {
      "type": "compare",
      "title": "İşarete dikkat",
      "left": {
        "label": "(−2)⁴",
        "items": [
          "Üs parantezin tamamına ait",
          "Sonuç 16"
        ]
      },
      "right": {
        "label": "−2⁴",
        "items": [
          "Üs yalnızca 2'ye ait",
          "Sonuç −16"
        ]
      },
      "say": "Parantez varsa üs eksi işaretini de kapsar ve eksi ikinin dördüncü kuvveti on altı olur. Parantez yoksa üs yalnızca ikiye aittir ve sonuç eksi on altıdır. Bu fark, sınavların en sevdiği tuzaklardandır."
    },
    {
      "type": "formula",
      "title": "Rasyonel üs",
      "formula": "a^(m/n) = ⁿ√(aᵐ)",
      "note": "8^(2/3) = (∛8)² = 4",
      "say": "Üs bir kesir olduğunda payı kuvvet, paydayı kök derecesi olarak okuruz. Sekizin üçte iki kuvveti, sekizin küpkökünün karesidir; yani dörttür. Köklü gösterim aslında rasyonel üslü gösterimin başka bir yazılışıdır."
    },
    {
      "type": "example",
      "title": "Işık kaç saniyede gelir?",
      "q": "Uzaklık 1,5 · 10⁸ km, ışık hızı 3 · 10⁵ km/s",
      "a": "(1,5 / 3) · 10⁸⁻⁵ = 0,5 · 10³ = 5 · 10² s",
      "say": "Süreyi bulmak için yolu hıza böleriz. Bir virgül beşi üçe bölünce sıfır virgül beş, on üzeri sekizi on üzeri beşe bölünce on üzeri üç kalır. Sonuç yaklaşık beş yüz saniye, yani sekiz dakikadan biraz fazladır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Çarpmada üsler toplanır, toplamada kural yok",
        "a⁻ⁿ = 1 / aⁿ, 0⁰ tanımsız",
        "a^(m/n) = ⁿ√(aᵐ)",
        "Bilimsel gösterim: a · 10ⁿ, 1 ≤ |a| < 10"
      ],
      "say": "Özetleyelim: Kuralları örüntülerden çıkardık; çarpmada üsler toplanır ama toplamada böyle bir kural yoktur. Negatif üs tabanı ters çevirir, kesirli üs ise köke dönüşür. Bilimsel gösterimde katsayı bir ile on arasında olmalıdır. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t1",
  "id": "mat-koklu-sayilar",
  "title": "Köklü Gösterimler, Eşlenik ve Yaklaşık Değer",
  "minutes": 50,
  "level": 3,
  "freq": 3,
  "summary": "Kök ile üs arasındaki ilişkiyi, köklü ifadelerle işlemleri ve bu işlemlere dair önermeleri sınamayı, eşlenikle paydayı rasyonel yapmayı, irrasyonel sayıların yaklaşık değerini ve yuvarlamanın sonuca etkisini öğreneceksin.",
  "goals": [
    "Köklü ifadeleri rasyonel üslü biçimde yazar ve kök dışına çıkararak sadeleştirir.",
    "Köklü gösterimlerle ilgili önermeleri cebirsel doğrulama ya da karşıt örnekle sınar.",
    "Eşleniği iki kare farkı özdeşliğinin uygulaması olarak kullanır.",
    "İrrasyonel sayıların yaklaşık değerini bulur, yuvarlamanın maliyet ve ölçüm hatasına etkisini değerlendirir."
  ],
  "outcomes": [
    {
      "code": "MAT.9.1.1",
      "text": "Gerçek sayıların üslü ve köklü gösterimleriyle yapılan işlemlere dair muhakeme yapabilme"
    },
    {
      "code": "MAT.9.1.4",
      "text": "Gerçek sayıların işlem özelliklerini cebirsel olarak ifade etmede analojik akıl yürütebilme"
    }
  ],
  "sections": [
    {
      "h": "Kök ve üs ilişkisi",
      "body": "x ≥ 0 olmak üzere √x, karesi x olan **negatif olmayan** sayıdır: √25 = 5'tir, −5 değil. Genel olarak a > 0 için `ⁿ√(aᵐ) = a^(m/n)` yazılır.\n\n- n çiftse kök içi negatif olamaz: √(−4) bir gerçek sayı değildir.\n- n tekse kök içi negatif olabilir: ∛(−8) = −2.\n- Çift dereceli kökte `√(a²) = |a|`: √((−3)²) = 3. Tek dereceli kökte ∛(a³) = a'dır.\n\nÖrnek: ∛(2⁶) = 2^(6/3) = 2² = 4 ve √(10⁻⁴) = 10⁻² = 0,01."
    },
    {
      "h": "İşlemler ve önermeleri sınamak",
      "body": "Kök içindeki sayıyı biri tam kare olan çarpanlara ayırarak kök dışına çıkar: √72 = √(36 · 2) = 6√2. Dışarıdaki pozitif bir sayı karesi alınarak içeri girer: 3√2 = √18.\n\nİşlem kurallarını önerme olarak yazıp sınayalım:\n\n- **\"a, b ≥ 0 için √a · √b = √(ab)\"** doğrudur. Doğrulama: (√a · √b)² = a · b ve √a · √b ≥ 0 olduğundan bu sayı √(ab)'dir.\n- **\"√a + √b = √(a + b)\"** yanlıştır. Karşıt örnek: √9 + √16 = 3 + 4 = 7, ama √25 = 5.\n\nBu yüzden yalnızca kök içi ve derecesi aynı olan terimler toplanır: √50 − √18 + √8 = 5√2 − 3√2 + 2√2 = 4√2. Farklı dereceli kökler ortak dereceye getirilir: √2 · ∛3 = ⁶√8 · ⁶√9 = ⁶√72."
    },
    {
      "h": "Eşlenik: iki kare farkının uygulaması",
      "body": "İki kare farkı özdeşliği `(x − y)(x + y) = x² − y²` köklü ifadelerde x = √a ve y = √b alınarak kullanılır:\n\n`(√a + √b)(√a − √b) = a − b`\n\nBu çarpım kökleri yok ettiği için paydayı rasyonel yapmakta işe yarar. √a + √b ifadesinin **eşleniği** √a − √b'dir.\n\n- 6/√3 = 6√3 / 3 = 2√3\n- 2 / (√5 − √3) = 2(√5 + √3) / (5 − 3) = √5 + √3\n\nAynı fikirle 1 / (√(n + 1) + √n) = √(n + 1) − √n olur; bu tür terimlerin toplamında ardışık terimler birbirini götürür."
    },
    {
      "h": "Karşılaştırma ve iç içe kök",
      "body": "Köklü sayıları karşılaştırmak için katsayıları kök içine al ya da hepsini aynı dereceye getir: 2√3 = √12 < √18 = 3√2 ve √2 = ⁶√8 < ⁶√9 = ∛3.\n\nİç içe kökler, tam kare özdeşliğinin tersten okunmasıdır. (√a + √b)² = a + b + 2√(ab) olduğundan a > b > 0 için `√(a + b ± 2√(ab)) = √a ± √b` olur. Örneğin √(7 + 2√10) için toplamı 7, çarpımı 10 olan sayılar 5 ve 2'dir: √5 + √2."
    },
    {
      "h": "Yaklaşık değer, yuvarlama ve hata payı",
      "body": "İrrasyonel bir sayının yerini karelerini karşılaştırarak daraltırsın. 31² = 961 ve 32² = 1024 olduğundan 31 < √1000 < 32; 31,6² = 998,56 ve 31,7² = 1004,89 olduğundan 31,6 < √1000 < 31,7 bulunur.\n\n**Bağlam:** Bir çiftçi 1 dönümlük (1000 m²) kare biçimli arsasını çitle çevirecek. Kenar √1000 ≈ 31,62 m, çevre ≈ 126,5 m'dir. Çitin metresi 150 TL ise maliyet yaklaşık 18.975 TL olur. Kenarı baştan 32'ye yuvarlayan 128 m ve 19.200 TL hesaplar; 31'e yuvarlayan ise 124 m çit alır ve çiti tamamlayamaz. Yuvarlama hatası çarpanla birlikte büyür; bu yüzden işlem bitmeden yuvarlama, malzeme alırken de **yukarı yuvarla**.\n\nMühendislikte de durum aynıdır: Kenarı 50 m olan kare bir parkın köşegeni 50√2 m'dir. √2 için 1,4 alınırsa 70 m, 1,414 alınırsa 70,7 m bulunur; 0,7 m'lik fark bir köprü ya da boru hattı projesinde önemli bir hata payıdır."
    }
  ],
  "keyPoints": [
    "ⁿ√(aᵐ) = a^(m/n); √x ≥ 0.",
    "Çift dereceli kökte içi negatif olamaz ve √(a²) = |a|.",
    "√a · √b = √(ab) (a, b ≥ 0) ama √a + √b ≠ √(a + b).",
    "Yalnızca aynı dereceli ve aynı içli kökler toplanır: 3√2 + 5√2 = 8√2.",
    "Eşlenik: (√a + √b)(√a − √b) = a − b (iki kare farkı).",
    "√(a + b ± 2√(ab)) = √a ± √b (a > b > 0).",
    "Yaklaşık değeri kareleri karşılaştırarak daralt: 31,6 < √1000 < 31,7.",
    "Yuvarlamayı işlemin sonunda yap; malzeme hesabında yukarı yuvarla."
  ],
  "pitfalls": [
    "√((−5)²) = −5 yazmak; doğrusu |−5| = 5.",
    "√9 + √16 = √25 sanmak: 3 + 4 = 7 ≠ 5.",
    "Ara sonucu erkenden yuvarlamak: √1000'i 32 alıp 4 ile çarpınca hata da 4 katına çıkar.",
    "Malzeme alırken aşağı yuvarlayıp eksik almak.",
    "İç içe kökte farkı ters yazmak: √(5 − 2√6) = √3 − √2'dir, √2 − √3 değil."
  ],
  "examples": [
    {
      "q": "(√12 + √27 − √3) / √3 işleminin sonucu kaçtır?",
      "a": "Kökleri sadeleştir: √12 = 2√3 ve √27 = 3√3.\n\nPay: 2√3 + 3√3 − √3 = 4√3.\n\n`4√3 / √3 = 4`"
    },
    {
      "q": "4 / (√7 − √3) ifadesinin paydasını rasyonel yapınız.",
      "a": "Paydanın eşleniği √7 + √3'tür. Pay ve payda bununla çarpılır:\n\n`4(√7 + √3) / ((√7 − √3)(√7 + √3)) = 4(√7 + √3) / (7 − 3) = √7 + √3`\n\nPaydadaki çarpım, iki kare farkı özdeşliğiyle köksüz bir sayıya dönüştü."
    },
    {
      "q": "Bir terzi, kenarı 50 cm olan kare bir kumaşın köşegeni boyunca şerit dikecek. √2 için 1,41 ve 1,414 değerleri kullanılırsa bulunan şerit uzunlukları arasındaki fark kaç cm olur?",
      "a": "Köşegen 50√2 cm'dir.\n\n- 50 · 1,41 = 70,5 cm\n- 50 · 1,414 = 70,7 cm\n\nFark 0,2 cm'dir. Yaklaşık değerdeki 0,004'lük fark 50 ile çarpılınca 0,2 cm'ye büyüdü; çarpan büyüdükçe hata payı da büyür."
    }
  ],
  "quiz": [
    {
      "q": "Bir tasarımcı kenar uzunlukları K: 2√5 cm, L: 3√2 cm ve M: √19 cm olan üç kare çerçeve hazırlamıştır. Çerçeveler kenar uzunluğu küçükten büyüğe sıralanırsa sıralama aşağıdakilerden hangisi olur?",
      "choices": [
        "L, M, K",
        "K, L, M",
        "K, M, L",
        "L, K, M",
        "M, L, K"
      ],
      "answer": 0,
      "why": "Katsayıları kök içine al: 2√5 = √20, 3√2 = √18, √19 aynı kalır. 18 < 19 < 20 olduğundan sıralama L, M, K'dir."
    },
    {
      "q": "Bir çiftçi 1 dönümlük (1000 m²) kare biçimli arsasının çevresini tel örgüyle çevirecek. Tel örgünün metresi 120 TL'dir ve yalnızca tam metre olarak satılmaktadır. Çiftçinin ödemesi gereken en az tutar kaç TL'dir? (√10 ≈ 3,162)",
      "choices": [
        "14.880",
        "15.120",
        "15.360",
        "15.000",
        "15.240"
      ],
      "answer": 4,
      "why": "Kenar √1000 = 10√10 ≈ 31,62 m, çevre 40√10 ≈ 126,48 m'dir. 126 m yetmez; en az 127 m alınmalıdır: 127 · 120 = 15.240 TL. Aşağı yuvarlayan 126 m (15.120 TL) ile eksik örgü alır; kenarı baştan 32 m'ye yuvarlayan 128 m (15.360 TL), 31 m'ye yuvarlayan 124 m (14.880 TL) hesaplar."
    },
    {
      "q": "Bir tabletin dikdörtgen biçimli ekranının boyutları 24 cm ve 12 cm'dir. Ekranın köşegen uzunluğu hangi iki ardışık tam sayı arasındadır?",
      "choices": [
        "24 ile 25",
        "25 ile 26",
        "27 ile 28",
        "26 ile 27",
        "35 ile 36"
      ],
      "answer": 3,
      "why": "Köşegen √(24² + 12²) = √(576 + 144) = √720'dir. 26² = 676 < 720 < 729 = 27² olduğundan köşegen 26 ile 27 arasındadır (√720 = 12√5 ≈ 26,8). Kenarları toplayan 36'ya yakın bir değer bulur; oysa √(a² + b²) ≠ a + b'dir."
    },
    {
      "q": "1/(√2 + 1) + 1/(√3 + √2) + 1/(√4 + √3) + … + 1/(√n + √(n − 1)) toplamı 5 olduğuna göre n kaçtır?",
      "choices": [
        "16",
        "25",
        "36",
        "30",
        "49"
      ],
      "answer": 2,
      "why": "Her terim eşleniğiyle çarpılınca 1/(√k + √(k − 1)) = √k − √(k − 1) olur. Toplamda ardışık terimler birbirini götürür: √n − √1 = √n − 1 = 5 ⇒ √n = 6 ⇒ n = 36."
    },
    {
      "q": "x < 0 < y olmak üzere √(x²) + √((y − x)²) − √(y²) ifadesi aşağıdakilerden hangisine eşittir?",
      "choices": [
        "0",
        "−2x",
        "2x",
        "2y",
        "2y − 2x"
      ],
      "answer": 1,
      "why": "√(a²) = |a| kuralını uygula: |x| = −x (x negatif), |y − x| = y − x (y > x), |y| = y. Toplam: −x + (y − x) − y = −2x. Mutlak değeri unutup kökü doğrudan kaldıran 0 bulur."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Köklü Gösterimler",
      "subtitle": "Eşlenik ve yaklaşık değer",
      "say": "Merhaba! Bu derste köklü sayılarla işlem yapmayı, bu işlemlere dair önermeleri sınamayı ve eşlenikle paydadaki kökten kurtulmayı öğreneceğiz. Bir arsanın çit maliyetini hesaplarken yuvarlamanın sonuca etkisini de göreceğiz."
    },
    {
      "type": "formula",
      "title": "Kök ve üs",
      "formula": "ⁿ√(aᵐ) = a^(m/n)",
      "note": "√(a²) = |a|",
      "say": "Bir sayının n'inci dereceden kökü, o sayının bir bölü n'inci kuvvetidir. Çift dereceli kökün içi negatif olamaz. Bir sayının karesinin karekökü, sayının kendisi değil mutlak değeridir."
    },
    {
      "type": "compare",
      "title": "Önermeleri sına",
      "left": {
        "label": "Doğru",
        "items": [
          "√a · √b = √(ab)",
          "√72 = 6√2"
        ]
      },
      "right": {
        "label": "Yanlış",
        "items": [
          "√a + √b = √(a + b)",
          "√9 + √16 = 7 ama √25 = 5"
        ]
      },
      "say": "Kök iki ile kök sekizin çarpımı kök on altı, yani dörttür; çarpma kuralı her zaman çalışır. Toplama için aynı kural yoktur: Kök dokuz artı kök on altı yedi eder ama kök yirmi beş beştir. Tek bir karşıt örnek bu yanlış kuralı çürütür."
    },
    {
      "type": "formula",
      "title": "Eşlenik",
      "formula": "(√a + √b)(√a − √b) = a − b",
      "note": "İki kare farkı özdeşliği",
      "say": "Eşlenik, iki kare farkı özdeşliğinin köklü sayılara uygulanmasıdır. Kök a artı kök b ile kök a eksi kök b çarpılınca kökler kaybolur ve a eksi b kalır. Paydada iki terimli bir kök gördüğünde eşleniğiyle çarp."
    },
    {
      "type": "steps",
      "title": "Kök bin nerede?",
      "items": [
        "31² = 961 < 1000 < 1024 = 32²",
        "31,6² = 998,56 < 1000 < 1004,89 = 31,7²",
        "Çevre ≈ 4 · 31,62 ≈ 126,5 m",
        "Çiti alırken yukarı yuvarla: 127 m"
      ],
      "say": "Kök bin için önce ardışık tam sayıların karelerine bakarız ve otuz bir ile otuz iki arasında olduğunu görürüz. Bir basamak daha inceltince otuz bir virgül altı ile otuz bir virgül yedi arasında kalır. Çevre yaklaşık yüz yirmi altı buçuk metredir; çit alırken yukarı yuvarlarız."
    },
    {
      "type": "example",
      "title": "Erken yuvarlama tuzağı",
      "q": "√1000'i 32 alırsak çevrede hata ne olur?",
      "a": "4 · 32 = 128 m; gerçek ≈ 126,5 m; hata ≈ 1,5 m",
      "say": "Kenarı hemen otuz ikiye yuvarlarsak çevre yüz yirmi sekiz metre çıkar. Gerçek değer yaklaşık yüz yirmi altı buçuk metredir. Kenardaki küçük hata dörtle çarpılınca büyüdü; bu yüzden yuvarlamayı işlemin sonunda yaparız."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "√(a²) = |a|",
        "√a + √b ≠ √(a + b)",
        "Eşlenik = iki kare farkı",
        "Yuvarlamayı sonda yap"
      ],
      "say": "Özetleyelim: Kök, kesirli bir üstür ve bir sayının karesinin karekökü mutlak değeridir. Kökler toplanırken içler toplanmaz. Paydadaki kökü eşlenikle yok et. Yaklaşık değerle çalışırken yuvarlamayı en sona bırak. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t1",
  "id": "mat-kumeler",
  "title": "Kümeler: Gösterim, İşlemler ve Sınıflandırma Problemleri",
  "minutes": 45,
  "level": 2,
  "freq": 2,
  "summary": "Kümeleri liste, ortak özellik ve Venn şemasıyla göstermeyi; birleşim, kesişim, fark ve tümleyen işlemlerini; ve, veya, ya da bağlaçlarıyla her ve bazı niceleyicilerinin küme dilindeki karşılığını ve anket tablolarıyla verilen sınıflandırma problemlerini öğreneceksin.",
  "goals": [
    "Bir kümeyi liste, ortak özellik ve Venn şemasıyla gösterir; ∈, ⊆, ∅ sembollerini doğru kullanır.",
    "Birleşim, kesişim, fark ve tümleyen işlemlerini yapar.",
    "ve, veya, ya da bağlaçlarını ve her, bazı niceleyicilerini küme işlemleriyle ifade eder.",
    "Anket ve tablo verilerini Venn şemasına aktarıp sınıflandırma problemlerini çözer."
  ],
  "outcomes": [
    {
      "code": "MAT.9.1.2",
      "text": "Gerçek sayı aralıklarının gösteriminde ve aralıklarla ilgili işlemlerde küme sembol ve işlemlerinden yararlanabilme"
    },
    {
      "code": "MAT.9.5.2",
      "text": "Algoritmik yapılar içerisindeki mantık bağlaçlarını ve niceleyicileri çözümleyebilme"
    }
  ],
  "sections": [
    {
      "h": "Küme dili: eleman ve gösterim",
      "body": "Küme dilini sayılarla tanıyalım. 10'dan küçük çift doğal sayıların oluşturduğu kümeye A diyelim:\n\n- 4 ∈ A: 4, A'nın elemanıdır. 5 ∉ A: 5, A'nın elemanı değildir.\n- **Liste:** A = {0, 2, 4, 6, 8}\n- **Ortak özellik:** A = {x | x çift doğal sayı ve x < 10}\n- **Venn şeması:** Elemanlar kapalı bir eğrinin içine noktalarla yazılır.\n\nÜç gösterim de aynı kümeyi anlatır; soruya göre en kullanışlı olanı seçilir. Sayı kümeleri de bu dille yazılır: ℕ = {0, 1, 2, 3, …}, çift tam sayılar {x | x = 2k, k ∈ ℤ}, 3'ün doğal sayı katları {x | x = 3k, k ∈ ℕ} ve ℚ = {a/b | a, b ∈ ℤ, b ≠ 0}. Bir kümenin eleman sayısı s(A) ile gösterilir; tekrar eden eleman bir kez sayılır."
    },
    {
      "h": "Alt küme, boş küme ve evrensel küme",
      "body": "A'nın her elemanı B'nin de elemanıysa A, B'nin **alt kümesidir**: A ⊆ B. Sayı kümeleri iç içedir: ℕ ⊆ ℤ ⊆ ℚ ⊆ ℝ.\n\n- Hiç elemanı olmayan küme **boş kümedir**: ∅ ya da { }. {0} boş küme değildir, bir elemanı vardır.\n- Boş küme her kümenin alt kümesidir; her küme kendisinin alt kümesidir.\n- Üzerinde çalışılan bütün elemanları içeren kümeye **evrensel küme** denir ve E ile gösterilir.\n- A ⊆ B ve B ⊆ A ise A = B'dir.\n\nKısa bir not: n elemanlı bir kümenin 2ⁿ alt kümesi vardır; çünkü her eleman için \"alınır\" ya da \"alınmaz\" diye iki seçenek bulunur."
    },
    {
      "h": "Küme işlemleri",
      "body": "| işlem | sembol | eleman koşulu |\n| --- | --- | --- |\n| Birleşim | A ∪ B | x ∈ A veya x ∈ B |\n| Kesişim | A ∩ B | x ∈ A ve x ∈ B |\n| Fark | A \\ B | x ∈ A ve x ∉ B |\n| Tümleyen | A' | x ∈ E ve x ∉ A |\n\n**Örnek:** E = {1, 2, …, 12}, A = 2'nin katları = {2, 4, 6, 8, 10, 12}, B = 3'ün katları = {3, 6, 9, 12} olsun.\n\n- A ∩ B = {6, 12} (6'nın katları)\n- A \\ B = {2, 4, 8, 10}\n- A ∪ B = {2, 3, 4, 6, 8, 9, 10, 12}, yani s(A ∪ B) = 8\n- (A ∪ B)' = {1, 5, 7, 11}\n\nKesişimi birleşimde iki kez saymamak için `s(A ∪ B) = s(A) + s(B) − s(A ∩ B)` kullanılır: 6 + 4 − 2 = 8. A ve B'nin ortak elemanı yoksa bu kümelere **ayrık** denir."
    },
    {
      "h": "Bağlaçlar ve niceleyicilerin küme karşılığı",
      "body": "Gündelik dildeki bağlaçlar ve niceleyiciler küme işlemleriyle birebir eşleşir:\n\n| ifade | küme karşılığı |\n| --- | --- |\n| A ve B | A ∩ B |\n| A veya B (en az biri) | A ∪ B |\n| A ya da B (yalnız biri) | (A \\ B) ∪ (B \\ A) |\n| ne A ne B | (A ∪ B)' |\n| Her A, B'dir. | A ⊆ B |\n| Bazı A'lar B'dir. | A ∩ B ≠ ∅ |\n| Bazı A'lar B değildir. | A \\ B ≠ ∅ |\n\n**veya** kapsayıcıdır: ikisini birden yapanları da içerir. **ya da** dışlayıcıdır: yalnızca birini yapanları içerir. Bir bilgisayar programındaki \"x 2'ye veya 3'e bölünüyorsa yaz\" komutu 6'yı yazar; \"yalnız birine bölünüyorsa\" komutu yazmaz."
    },
    {
      "h": "Sınıflandırma problemleri: Venn şeması",
      "body": "Anket sonuçlarını sınıflandırırken **her zaman kesişimden başla**.\n\n**Örnek:** 40 kişilik bir sınıfta 25 öğrenci futbol, 18 öğrenci basketbol oynuyor; 7 öğrenci ikisini de oynuyor.\n\n- Yalnız futbol: 25 − 7 = 18, yalnız basketbol: 18 − 7 = 11\n- En az birini oynayan: 25 + 18 − 7 = 36\n- Yalnız birini oynayan: 18 + 11 = 29\n- Hiçbirini oynamayan: 40 − 36 = 4\n\nÜç küme için de aynı mantık geçerlidir: ikili kesişimler iki kez sayıldığı için çıkarılır, üçlü kesişim bu sırada fazladan silindiği için geri eklenir.\n\n`s(A ∪ B ∪ C) = s(A) + s(B) + s(C) − s(A ∩ B) − s(A ∩ C) − s(B ∩ C) + s(A ∩ B ∩ C)`\n\n> TYT'de nasıl sorulur? Veriler bir tablo ya da anket metniyle verilir; \"yalnız biri\", \"en az biri\", \"hiçbiri\" ifadelerinden hangisinin sorulduğunu dikkatle oku."
    }
  ],
  "keyPoints": [
    "Üç gösterim: liste, ortak özellik, Venn şeması; ℕ = {0, 1, 2, …}.",
    "Boş küme her kümenin alt kümesidir; {0} ≠ ∅.",
    "ℕ ⊆ ℤ ⊆ ℚ ⊆ ℝ.",
    "∪ ↔ veya, ∩ ↔ ve, ' ↔ değil.",
    "ya da (yalnız biri) = (A \\ B) ∪ (B \\ A).",
    "Her A, B'dir ↔ A ⊆ B; bazı A'lar B'dir ↔ A ∩ B ≠ ∅.",
    "s(A ∪ B) = s(A) + s(B) − s(A ∩ B).",
    "Venn şemasında kesişimden başla."
  ],
  "pitfalls": [
    "ℕ'ye 0'ı dahil etmeyi unutmak.",
    "Kesişimi iki kez sayıp s(A) + s(B)'yi birleşim sanmak.",
    "\"veya\" ile \"ya da\"yı karıştırmak: veya ikisini birden yapanları da içerir.",
    "\"Yalnız A\" yerine s(A)'yı yazmak; yalnız A = s(A) − s(A ∩ B).",
    "A \\ B ile B \\ A'yı aynı sanmak."
  ],
  "examples": [
    {
      "q": "E = {1, 2, …, 12}, A = 2'nin katları, B = 3'ün katları olmak üzere A ile B'den yalnız birinde bulunan elemanların kümesini yazınız.",
      "a": "A = {2, 4, 6, 8, 10, 12}, B = {3, 6, 9, 12}.\n\n- A \\ B = {2, 4, 8, 10}\n- B \\ A = {3, 9}\n\n`(A \\ B) ∪ (B \\ A) = {2, 3, 4, 8, 9, 10}`\n\nOrtak elemanlar 6 ve 12 bu kümede yer almaz; \"ya da\" bağlacı yalnız birini seçer."
    },
    {
      "q": "Bir dil kursunda İngilizce alan 20, Almanca alan 12 kişi vardır ve 5 kişi iki dili birden almaktadır. Kursta en az bir dil alan ve yalnız bir dil alan kaç kişi vardır?",
      "a": "Kesişimden başla: 5 kişi iki dili alıyor.\n\n- Yalnız İngilizce: 20 − 5 = 15\n- Yalnız Almanca: 12 − 5 = 7\n\nEn az bir dil alan: 20 + 12 − 5 = 27 kişi. Yalnız bir dil alan: 15 + 7 = 22 kişi."
    }
  ],
  "quiz": [
    {
      "q": "Bir hat otobüsü saat 08.00'de ve sonrasında her 3 dakikada bir kalkmaktadır. 08.00'den sonra geçen süre x dakika ile gösterilirse 08.20'den önceki kalkışlar {x | x = 3k, k ∈ ℕ ve x < 20} kümesiyle ifade edilir. Bu kümenin liste gösterimi aşağıdakilerden hangisidir?",
      "choices": [
        "{3, 6, 9, 12, 15, 18}",
        "{0, 3, 6, 9, 12, 15, 18, 21}",
        "{1, 3, 6, 9, 12, 15, 18}",
        "{0, 3, 6, 9, 12, 15, 18}",
        "{0, 3, 6, 9, 12, 15}"
      ],
      "answer": 3,
      "why": "k ∈ ℕ ve ℕ = {0, 1, 2, …} olduğundan k = 0 için x = 0 (08.00 kalkışı) da kümededir. k = 6 için x = 18 < 20, k = 7 için x = 21 koşulu sağlamaz. Küme {0, 3, 6, 9, 12, 15, 18}'dir."
    },
    {
      "q": "60 kişiyle yapılan bir ankette 34 kişi podcast, 28 kişi sesli kitap dinlediğini söylemiş; 10 kişi ise ikisini de dinlemediğini belirtmiştir. Bu ikisinden yalnızca birini dinleyen kaç kişidir?",
      "choices": [
        "50",
        "38",
        "22",
        "16",
        "12"
      ],
      "answer": 1,
      "why": "En az birini dinleyen 60 − 10 = 50 kişidir. İkisini de dinleyen: 34 + 28 − 50 = 12. Yalnız podcast 34 − 12 = 22, yalnız sesli kitap 28 − 12 = 16; yalnız birini dinleyen 22 + 16 = 38 kişidir. 50, \"en az biri\" ile \"yalnız biri\"ni karıştıranın cevabıdır."
    },
    {
      "q": "Bir okulda yabancı dil seçimleri aşağıdaki tabloda verilmiştir. Her öğrenci en az bir dil seçmiştir.\n\n| seçim | öğrenci sayısı |\n| --- | --- |\n| İngilizce | 60 |\n| Almanca | 30 |\n| Arapça | 25 |\n| İngilizce ve Almanca | 12 |\n| İngilizce ve Arapça | 10 |\n| Almanca ve Arapça | 8 |\n| Üç dil | 5 |\n\nBuna göre yalnız bir dil seçen kaç öğrenci vardır?",
      "choices": [
        "90",
        "55",
        "70",
        "85",
        "43"
      ],
      "answer": 2,
      "why": "Kesişimden başla. Yalnız İngilizce: 60 − 12 − 10 + 5 = 43; yalnız Almanca: 30 − 12 − 8 + 5 = 15; yalnız Arapça: 25 − 10 − 8 + 5 = 12. Toplam 43 + 15 + 12 = 70. Kontrol: tam iki dil seçen 7 + 5 + 3 = 15, üç dil 5; 70 + 15 + 5 = 90 = 60 + 30 + 25 − 12 − 10 − 8 + 5."
    },
    {
      "q": "E = {1, 2, …, 20} evrensel kümesinde A, 4'ün katlarının; B, 2'nin katlarının; C ise 5'in katlarının kümesidir. Buna göre aşağıdaki önermelerden hangisi yanlıştır?",
      "choices": [
        "A'nın her elemanı B'nin elemanıdır.",
        "C'nin bazı elemanları A'nın elemanıdır.",
        "B'nin bazı elemanları C'nin elemanı değildir.",
        "A ∩ C = {20}'dir.",
        "C'nin her elemanı B'nin elemanıdır."
      ],
      "answer": 4,
      "why": "A = {4, 8, 12, 16, 20}, B = {2, 4, …, 20}, C = {5, 10, 15, 20}. A ⊆ B doğrudur; A ∩ C = {20} ≠ ∅ olduğundan \"bazı\" önermesi doğrudur; 2 ∈ B \\ C olduğundan B \\ C ≠ ∅'dir. Ancak 5 ∈ C ve 5 ∉ B'dir; \"her\" önermesini tek bir karşıt örnek çürütür."
    },
    {
      "q": "Bir kafede bir saat içinde gelen 50 müşterinin 30'u çay, 22'si kahve sipariş etmiştir. Yalnızca çay sipariş eden müşteri sayısı 20 olduğuna göre çay veya kahve sipariş eden müşteri sayısı kaçtır?",
      "choices": [
        "42",
        "32",
        "52",
        "10",
        "8"
      ],
      "answer": 0,
      "why": "İkisini birden sipariş eden: 30 − 20 = 10. Çay veya kahve (en az biri): 30 + 22 − 10 = 42. 52 kesişimi iki kez sayar; 32 yalnız birini (20 + 12), 8 ise hiçbirini sipariş etmeyenleri verir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Kümeler",
      "subtitle": "Gösterim, işlemler ve sınıflandırma",
      "say": "Merhaba! Bu derste kümeleri göstermeyi, birleşim, kesişim ve fark gibi işlemleri öğreneceğiz. Ve, veya, ya da gibi bağlaçların küme dilindeki karşılığını bulacak, sonra bir anketi Venn şemasıyla çözeceğiz."
    },
    {
      "type": "bullets",
      "title": "Üç gösterim",
      "items": [
        "Liste: A = {2, 4, 6, 8}",
        "Ortak özellik: {x | x = 2k, k ∈ ℤ}",
        "Venn şeması",
        "ℕ = {0, 1, 2, …}"
      ],
      "say": "Bir kümeyi üç yolla gösterebiliriz. Elemanları tek tek yazarak, elemanların ortak özelliğini söyleyerek ya da bir Venn şeması çizerek. Doğal sayılar kümesinin sıfırla başladığını unutma."
    },
    {
      "type": "compare",
      "title": "veya mı, ya da mı?",
      "left": {
        "label": "veya",
        "items": [
          "En az biri",
          "A ∪ B",
          "İkisini yapanlar dahil"
        ]
      },
      "right": {
        "label": "ya da",
        "items": [
          "Yalnız biri",
          "(A \\ B) ∪ (B \\ A)",
          "İkisini yapanlar hariç"
        ]
      },
      "say": "Veya bağlacı kapsayıcıdır; en az birini yapan herkesi alır ve bu birleşim kümesidir. Ya da bağlacı ise dışlayıcıdır; yalnızca birini yapanları alır, ikisini birden yapanları dışarıda bırakır."
    },
    {
      "type": "formula",
      "title": "Birleşimin eleman sayısı",
      "formula": "s(A ∪ B) = s(A) + s(B) − s(A ∩ B)",
      "note": "Kesişim iki kez sayılmasın",
      "say": "İki kümenin eleman sayılarını topladığımızda ortak elemanları iki kez saymış oluruz. Bu yüzden kesişimin eleman sayısını bir kez çıkarırız. Üç kümede ise üçlü kesişimi sonda geri ekleriz."
    },
    {
      "type": "bullets",
      "title": "Niceleyiciler",
      "items": [
        "Her A, B'dir: A ⊆ B",
        "Bazı A'lar B'dir: A ∩ B ≠ ∅",
        "Bazı A'lar B değildir: A \\ B ≠ ∅",
        "Her önermesini tek karşıt örnek çürütür"
      ],
      "say": "Her A B'dir demek, A kümesinin B'nin alt kümesi olması demektir. Bazı A'lar B'dir demek, kesişimin boş olmamasıdır. Her ile başlayan bir önermeyi çürütmek için tek bir karşıt örnek yeter."
    },
    {
      "type": "example",
      "title": "Futbol ve basketbol",
      "q": "40 öğrenci; 25 futbol, 18 basketbol, 7 ikisi. Yalnız biri?",
      "a": "18 + 11 = 29 öğrenci",
      "say": "Kesişimden başlarız: yedi öğrenci iki sporu da yapıyor. Yalnız futbol oynayan on sekiz, yalnız basketbol oynayan on bir kişidir. Yalnız birini oynayan yirmi dokuz öğrenci vardır, hiçbirini oynamayan ise dört kişi kalır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "ℕ sıfırla başlar",
        "veya = ∪, ve = ∩",
        "ya da = yalnız biri",
        "Venn'de kesişimden başla"
      ],
      "say": "Özetleyelim: Doğal sayılar sıfırla başlar. Veya birleşim, ve kesişimdir; ya da ise yalnız birini seçer. Anket sorularında her zaman kesişimden başla ve sorunun yalnız biri mi, en az biri mi istediğini dikkatle oku. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t1",
  "id": "mat-esitsizlik-araliklar",
  "title": "Gerçek Sayı Aralıkları ve Aralıklarla Küme İşlemleri",
  "minutes": 40,
  "level": 2,
  "freq": 2,
  "summary": "Gerçek sayılarda sıralama özelliklerini, bir aralığı eşitsizlik, aralık ve sayı doğrusu temsilleriyle göstermeyi, aralıklarla kesişim, birleşim, fark ve tümleyen işlemlerini, bir aralığı mutlak değerle ifade etmeyi ve değişkenlerin aralıklarından yeni aralıklar bulmayı öğreneceksin.",
  "goals": [
    "Gerçek sayılarda sıralama özelliklerini kullanır ve negatif sayıyla çarpmanın sırayı ters çevirdiğini açıklar.",
    "Bir gerçek sayı aralığını eşitsizlik, aralık ve sayı doğrusu temsilleri arasında dönüştürür.",
    "Aralıklarla kesişim, birleşim, fark ve tümleyen işlemlerini yapar.",
    "Ölçüm toleransı gibi bağlamlarda bir aralığı mutlak değerle ifade eder."
  ],
  "outcomes": [
    {
      "code": "MAT.9.1.2",
      "text": "Gerçek sayı aralıklarının gösteriminde ve aralıklarla ilgili işlemlerde küme sembol ve işlemlerinden yararlanabilme"
    },
    {
      "code": "MAT.9.1.3",
      "text": "Farklı sayı kümelerinin özellikleri hakkında muhakeme yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Sıralama özellikleri",
      "body": "Gerçek sayılar sıralıdır: Her a, b için a < b, a = b ya da a > b'den yalnız biri doğrudur ve `a < b ⇔ b − a > 0` yazılır. Bu tanımdan şu özellikler çıkar:\n\n- **Toplama sırayı korur:** a < b ise a + c < b + c.\n- **Pozitif sayıyla çarpma sırayı korur:** a < b ve c > 0 ise ac < bc.\n- **Negatif sayıyla çarpma sırayı ters çevirir:** 2 < 5 ama −2 > −5.\n- **Geçişme:** a < b ve b < c ise a < c.\n\nTers çevirmede işarete dikkat et: 0 < a < b ise 1/a > 1/b olur (2 < 4 ve 1/2 > 1/4). Ancak −2 < 3 için 1/(−2) < 1/3'tür; işaretler farklıysa kural geçerli değildir. Ayrıca a < b ise a < (a + b)/2 < b olduğundan iki gerçek sayı arasında daima başka bir gerçek sayı vardır."
    },
    {
      "h": "Aralık: üç temsil bir arada",
      "body": "Gerçek sayı doğrusunun kesintisiz bir parçasına **aralık** denir. Aynı küme üç biçimde gösterilir:\n\n| eşitsizlik | aralık | sayı doğrusunda |\n| --- | --- | --- |\n| 0 < x < 5 | (0, 5) | iki uç boş daire |\n| −5 ≤ x < 10 | [−5, 10) | −5 dolu, 10 boş daire |\n| x ≥ 2 | [2, ∞) | 2 dolu, sağa doğru ok |\n| x < 1 | (−∞, 1) | 1 boş, sola doğru ok |\n| x ∈ ℝ | (−∞, ∞) | bütün doğru |\n\n- Köşeli parantez ucun dahil olduğunu (kapalı), normal parantez dahil olmadığını (açık) gösterir.\n- ∞ bir sayı değildir; bu yüzden yanına daima açık parantez gelir.\n- Uçlardan biri ondalık sayıysa uçlar noktalı virgülle ayrılır: [2,5; 4].\n\n[1, 3] aralığında yalnızca 1, 2, 3 tam sayıları vardır ama sonsuz sayıda gerçek sayı bulunur. \"Kaç tam sayı?\" ile \"kaç gerçek sayı?\" sorularını ayırt et."
    },
    {
      "h": "Aralıklarla küme işlemleri",
      "body": "Aralıklar birer küme olduğundan küme işlemleri onlara da uygulanır. En güvenli yol, iki aralığı aynı sayı doğrusu üzerinde alt alta çizmektir.\n\n**Örnek:** A = [−2, 5) ve B = (1, 7] olsun.\n\n- A ∩ B = (1, 5): İki aralığın üst üste geldiği kısım. 1, B'de olmadığı için açık; 5, A'da olmadığı için açıktır.\n- A ∪ B = [−2, 7]: En az birinde olanlar.\n- A \\ B = [−2, 1]: A'da olup B'de olmayanlar. 1, B'de olmadığı için A \\ B'ye dahildir.\n- B \\ A = [5, 7]\n- A' = ℝ \\ A = (−∞, −2) ∪ [5, ∞) (evrensel küme ℝ): Uçlar tümleyende tersine döner; A'da dahil olan −2 tümleyende açık, A'da dahil olmayan 5 tümleyende kapalıdır.\n\nUçlara tek tek bak: Bir uç sayının sonuç kümesinde olup olmadığını, işlemin tanımındaki ve, veya, değil bağlaçlarıyla sına."
    },
    {
      "h": "Mutlak değerle aralık gösterimi",
      "body": "|x − a|, sayı doğrusunda x ile a arasındaki uzaklıktır. Bu yüzden \"x, a'ya r birimden daha yakındır\" ifadesi bir aralık belirtir:\n\n`|x − a| < r ⇔ a − r < x < a + r ⇔ x ∈ (a − r, a + r)`\n\nÖrneğin |x − 3| < 1 ifadesi (2, 4) aralığını gösterir. |x − a| ≥ r ise x, a'ya en az r uzaklıktadır: (−∞, a − r] ∪ [a + r, ∞).\n\n**Bağlam:** Bir fabrikada üretilen vidaların uzunluğu 25 mm olmalı ve en fazla 0,3 mm sapma kabul edilmektedir. Kabul edilen uzunluklar |x − 25| ≤ 0,3 yani [24,7; 25,3] aralığıdır. Bir buzdolabının 3 °C ile 5 °C arasında çalışması ise |x − 4| ≤ 1 ile yazılır: Orta nokta 4, yarıçap 1'dir.\n\nMutlak değerli denklem ve eşitsizliklerin ayrıntılı çözümü ayrı bir konuda ele alınır; burada amaç aralığı mutlak değerle okumaktır."
    },
    {
      "h": "Değişkenlerin aralıklarından yeni aralıklar",
      "body": "−3 < x < 2 ve 1 < y < 4 ise x ve y'den kurulan ifadelerin aralığı uç değerlerle bulunur:\n\n- **Toplam:** Taraf tarafa toplanır: −2 < x + y < 6.\n- **Fark:** Önce −y'nin aralığı bulunur: −4 < −y < −1. Sonra toplanır: −7 < x − y < 1. Taraf tarafa çıkarma yapılmaz.\n- **Çarpım:** Uçların dört çarpımı (−3, −12, 2, 8) incelenir; en küçüğü ve en büyüğü alınır: −12 < xy < 8.\n- **Kare:** x aralığı 0'ı içerdiğinden x² en az 0 olur; en büyük değere (−3)² = 9'a ulaşılamaz: 0 ≤ x² < 9.\n\nKarede 4 < x² < 9 yazmak, 0'ı içeren aralıklarda en sık yapılan hatadır."
    }
  ],
  "keyPoints": [
    "a < b ⇔ b − a > 0.",
    "Negatif sayıyla çarpınca eşitsizlik yön değiştirir.",
    "[ ] uç dahil, ( ) uç dahil değil; ∞ yanında daima açık parantez.",
    "Ondalık uçlar noktalı virgülle ayrılır: [24,7; 25,3].",
    "Aralık işlemlerinde iki aralığı aynı sayı doğrusunda alt alta çiz.",
    "Tümleyende uçların dahil olma durumu tersine döner.",
    "|x − a| < r ⇔ x ∈ (a − r, a + r).",
    "Farkta önce −y'nin aralığını bul; çarpımda dört uç çarpımına bak."
  ],
  "pitfalls": [
    "Negatif sayıyla çarparken eşitsizliğin yönünü değiştirmemek.",
    "A \\ B'de B'de olmayan ucu yanlışlıkla açık bırakmak.",
    "Tümleyen alırken uçların açık–kapalı durumunu tersine çevirmemek.",
    "Fark aralığını taraf tarafa çıkararak bulmak.",
    "0'ı içeren aralıkta x²'nin en küçük değerini 0 yerine uçların karesi sanmak."
  ],
  "examples": [
    {
      "q": "−2 < a < 4 ve 1 < b < 5 olduğuna göre 2a − b ifadesi kaç farklı tam sayı değeri alabilir?",
      "a": "Önce parçaların aralıklarını bul:\n\n- −4 < 2a < 8\n- −5 < −b < −1\n\nTaraf tarafa topla: `−9 < 2a − b < 7`\n\nTam sayılar −8'den 6'ya kadar: 6 − (−8) + 1 = 15 tane."
    },
    {
      "q": "A = (−∞, 3] ve B = [−1, 6) olduğuna göre A ∩ B ve B \\ A kümelerini bulunuz.",
      "a": "İki aralığı sayı doğrusunda alt alta çiz.\n\n- A ∩ B = [−1, 3]: −1 ve 3 her iki kümede de olduğundan kapalı uçtur.\n- B \\ A = (3, 6): 3, A'da olduğu için çıkarılır; 6 zaten B'de değildir."
    },
    {
      "q": "|x + 2| ≤ 4 ifadesinin gösterdiği aralığı yazınız.",
      "a": "|x + 2| = |x − (−2)| olduğundan bu, x'in −2'ye en fazla 4 birim uzak olduğunu söyler.\n\n`−4 ≤ x + 2 ≤ 4 ⇒ −6 ≤ x ≤ 2`\n\nAralık [−6, 2]'dir; orta noktası −2, yarıçapı 4'tür."
    }
  ],
  "quiz": [
    {
      "q": "Bir otoyolda araçların hızı en az 40 km/sa, en çok 120 km/sa olmalıdır. Yol çalışması yapılan bölgede ise hızın 30 km/sa'ten fazla ve 90 km/sa'ten az olması gerekir. Yol çalışması bölgesinde iki kurala birden uyan x hızlarının kümesi aşağıdakilerden hangisidir?",
      "choices": [
        "(30, 120]",
        "[40, 90]",
        "[40, 90)",
        "(40, 90)",
        "(30, 90)"
      ],
      "answer": 2,
      "why": "Otoyol kuralı [40, 120], çalışma kuralı (30, 90) aralığıdır. İkisine birden uymak kesişimdir: [40, 120] ∩ (30, 90) = [40, 90). 40 her iki kümede olduğu için kapalı, 90 ikinci kümede olmadığı için açıktır. (30, 120] ise birleşimdir."
    },
    {
      "q": "A = [−3, 4) ve B = (0, 6] olduğuna göre A \\ B kümesi aşağıdakilerden hangisidir?",
      "choices": [
        "(−3, 0)",
        "[−3, 0)",
        "(4, 6]",
        "[−3, 6]",
        "[−3, 0]"
      ],
      "answer": 4,
      "why": "A \\ B, A'da olup B'de olmayan sayılardır. A'nın (0, 4) kısmı B'de olduğu için çıkarılır. 0, B'de olmadığı için A \\ B'de kalır: [−3, 0]. (4, 6] ise B \\ A'dır."
    },
    {
      "q": "Bir fabrikada üretilen vidaların uzunluğu 25 mm olmalıdır ve en fazla 0,3 mm sapma kabul edilmektedir. Kalite kontrolde kabul edilen x uzunluklarını (mm) veren ifade aşağıdakilerden hangisidir?",
      "choices": [
        "|x − 25| ≤ 0,3",
        "|x − 0,3| ≤ 25",
        "|x + 25| ≤ 0,3",
        "|x − 25| < 0,3",
        "|x − 25| ≥ 0,3"
      ],
      "answer": 0,
      "why": "x ile 25 arasındaki uzaklık en fazla 0,3 olmalıdır: |x − 25| ≤ 0,3, yani 24,7 ≤ x ≤ 25,3. \"En fazla\" uçları dahil ettiği için < değil ≤ kullanılır; ≥ ise reddedilen vidaları verir."
    },
    {
      "q": "−2 < x < 5 ve −3 < y < 1 olduğuna göre x · y çarpımı kaç farklı tam sayı değeri alabilir?",
      "choices": [
        "17",
        "18",
        "19",
        "20",
        "21"
      ],
      "answer": 3,
      "why": "Uçların çarpımları: (−2)(−3) = 6, (−2)(1) = −2, 5(−3) = −15, 5 · 1 = 5. En küçüğü −15, en büyüğü 6'dır ve uçlar dahil değildir: −15 < xy < 6. Tam sayılar −14'ten 5'e kadar 20 tanedir."
    },
    {
      "q": "Bir aşı 2 °C ile 8 °C arasında (uçlar dahil) saklanmalıdır. Bir deponun sıcaklığı x °C olmak üzere |x − 6| < 3 aralığında değişmektedir. Deponun alabileceği sıcaklıklardan aşı için uygun olmayanların kümesi aşağıdakilerden hangisidir?",
      "choices": [
        "[2, 3]",
        "(8, 9)",
        "[8, 9)",
        "(3, 8]",
        "(2, 9)"
      ],
      "answer": 1,
      "why": "|x − 6| < 3 ⇔ 3 < x < 9, yani depo (3, 9) aralığındadır. Uygun olmayanlar (3, 9) \\ [2, 8] = (8, 9) kümesidir. 8 uygun aralıkta olduğu için dahil değildir; 9'a ise depo hiç ulaşmaz."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Gerçek Sayı Aralıkları",
      "subtitle": "Gösterim ve küme işlemleri",
      "say": "Merhaba! Bu derste gerçek sayılarda sıralamayı, bir aralığı üç farklı biçimde göstermeyi ve aralıklarla kesişim, birleşim, fark işlemleri yapmayı öğreneceğiz. Bir vidanın kabul edilebilir uzunluğunu mutlak değerle nasıl yazacağımızı da göreceğiz."
    },
    {
      "type": "bullets",
      "title": "Sıralama özellikleri",
      "items": [
        "a < b ⇔ b − a > 0",
        "Toplama sırayı korur",
        "Pozitifle çarpma sırayı korur",
        "Negatifle çarpma sırayı ters çevirir"
      ],
      "say": "Bir sayının diğerinden küçük olması, farklarının pozitif olması demektir. Her iki tarafa aynı sayıyı eklemek sırayı bozmaz. Ama negatif bir sayıyla çarparsan sıra ters döner: iki beşten küçüktür, eksi iki ise eksi beşten büyüktür."
    },
    {
      "type": "compare",
      "title": "Açık mı, kapalı mı?",
      "left": {
        "label": "Kapalı uç [ ]",
        "items": [
          "Uç dahil",
          "≤ ya da ≥",
          "Dolu daire"
        ]
      },
      "right": {
        "label": "Açık uç ( )",
        "items": [
          "Uç dahil değil",
          "< ya da >",
          "Boş daire",
          "∞ daima açık"
        ]
      },
      "say": "Köşeli parantez ucun kümeye dahil olduğunu, normal parantez dahil olmadığını gösterir. Sayı doğrusunda kapalı uç dolu daireyle, açık uç boş daireyle çizilir. Sonsuz bir sayı olmadığı için yanına her zaman açık parantez gelir."
    },
    {
      "type": "steps",
      "title": "Aralıklarla işlem",
      "items": [
        "A = [−2, 5), B = (1, 7]",
        "İkisini alt alta çiz",
        "A ∩ B = (1, 5)",
        "A \\ B = [−2, 1]",
        "A' = (−∞, −2) ∪ [5, ∞)"
      ],
      "say": "İki aralığı aynı sayı doğrusunda alt alta çizeriz. Üst üste gelen kısım kesişimdir. A fark B'de bir sayısı dahildir, çünkü bir B'de değildir. Tümleyende ise uçların durumu tersine döner."
    },
    {
      "type": "formula",
      "title": "Mutlak değerle aralık",
      "formula": "|x − a| < r ⇔ a − r < x < a + r",
      "note": "Orta nokta a, yarıçap r",
      "say": "x eksi a'nın mutlak değeri, x ile a arasındaki uzaklıktır. Bu uzaklık r'den küçükse x, a eksi r ile a artı r arasındadır. Örneğin yirmi beş milimetrelik bir vidada sıfır virgül üç milimetre sapma kabul ediliyorsa aralık mutlak değerle yazılır."
    },
    {
      "type": "example",
      "title": "Karenin aralığı",
      "q": "−3 < x < 2 ise x² hangi aralıktadır?",
      "a": "0 ≤ x² < 9",
      "say": "x eksi üç ile iki arasında ve bu aralık sıfırı içeriyor. Bu yüzden x kare en az sıfır olur. En büyük değer eksi üçün karesi olan dokuzdur ama eksi üç dahil olmadığı için dokuza ulaşılmaz."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Negatifle çarp, yönü çevir",
        "Aralıkları alt alta çiz",
        "Tümleyende uçlar ters döner",
        "|x − a| < r bir aralıktır"
      ],
      "say": "Özetleyelim: Negatif bir sayıyla çarparken eşitsizliğin yönünü çevir. Aralık işlemlerinde iki aralığı alt alta çizip uçlara tek tek bak. Tümleyende uçların durumu tersine döner. Mutlak değer de bir aralığı kısaca yazmanın yoludur. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t1",
  "id": "mat-mantik",
  "title": "Önermeler, Mantık Bağlaçları ve Niceleyiciler",
  "minutes": 40,
  "level": 2,
  "freq": 1,
  "summary": "Önerme kavramını, önermelerin değilini, ve, veya, ya da, ise, ancak ve ancak bağlaçlarını, her ve bazı niceleyicilerini öğrenecek; sayı kümelerinin işlem özelliklerini sözel ve sembolik dille ifade edip karşıt örnekle sınayacaksın.",
  "goals": [
    "Bir ifadenin önerme olup olmadığına karar verir ve önermenin değilini yazar.",
    "ve, veya, ya da, ise, ancak ve ancak bağlaçlarının anlamını matematiksel ve gündelik örneklerle açıklar.",
    "Her ve bazı niceleyicileriyle kurulan önermeleri sözel ve sembolik dil arasında dönüştürür ve değillerini yazar.",
    "Sayı kümelerindeki işlem özelliklerini önerme olarak ifade eder, karşıt örnekle çürütür."
  ],
  "outcomes": [
    {
      "code": "MAT.9.1.4",
      "text": "Gerçek sayıların işlem özelliklerini cebirsel olarak ifade etmede analojik akıl yürütebilme"
    }
  ],
  "basis": "MAT.9.1.4 uygulamaları önerme kavramını, sözel–sembolik dil geçişini, ve/veya/ya da/ise/ancak ve ancak bağlaçlarını, her/bazı niceleyicilerini ve önermenin değilini sayı kümelerinin işlem özellikleri üzerinden işler; doğruluk tablosu ve denklik kuralları programda ayrıca yer almaz.",
  "sections": [
    {
      "h": "Önerme ve değili",
      "body": "Doğru ya da yanlış olduğu kesin olarak söylenebilen ifadeye **önerme** denir.\n\n- \"7 bir asal sayıdır.\" doğru bir önermedir.\n- \"3 + 4 = 8\" yanlış bir önermedir; yanlış olması önerme olmasını engellemez.\n- \"Matematik eğlencelidir.\" kişiden kişiye değiştiği için önerme değildir.\n- \"x + 2 = 5\" ifadesinin doğruluğu x'e bağlıdır; x belirtilmeden önerme değildir.\n\nBir önermenin **değili**, doğruysa yanlış, yanlışsa doğru olan önermedir. \"3 < 5\" önermesinin değili \"3 ≥ 5\"tir, \"3 > 5\" değil; çünkü eşitlik durumu da dışarıda kalmamalıdır.\n\nMatematikte aynı önerme sözel ve sembolik dille yazılabilir: \"İki gerçek sayı toplanırken sıranın önemi yoktur.\" önermesi sembolik dille `∀a, b ∈ ℝ için a + b = b + a` olur."
    },
    {
      "h": "Mantık bağlaçları",
      "body": "İki önerme bağlaçlarla birleştirilerek yeni önermeler kurulur:\n\n| bağlaç | sembol | ne zaman doğru? |\n| --- | --- | --- |\n| ve | ∧ | iki önerme de doğruysa |\n| veya | ∨ | en az biri doğruysa |\n| ya da | sözel | yalnız biri doğruysa |\n| ise | ⇒ | hipotez doğru, hüküm yanlış olmadıkça |\n| ancak ve ancak | ⇔ | iki önerme aynı anda doğru ya da aynı anda yanlışsa |\n\n**ise** bağlacı bir söz gibidir: \"Yağmur yağarsa maç ertelenir.\" sözü yalnızca yağmur yağdığı hâlde maç ertelenmezse bozulur. `∀a, b ∈ ℝ için a < b ⇒ b − a > 0` önermesi bu bağlacı kullanır.\n\nProgramdaki iki önemli örnek:\n\n- `a · b = 0 ⇔ a = 0 ∨ b = 0`: Çarpım sıfırsa çarpanlardan **en az biri** sıfırdır.\n- `a · b ≠ 0 ⇔ a ≠ 0 ∧ b ≠ 0`: Çarpım sıfır değilse çarpanların **ikisi de** sıfırdan farklıdır.\n\nİkinci önerme birincinin değilidir: Değil alınınca \"veya\", \"ve\"ye dönüşür."
    },
    {
      "h": "Niceleyiciler: her ve bazı",
      "body": "**Her** (∀) niceleyicisi bir özelliğin kümedeki bütün elemanlar için geçerli olduğunu, **bazı** ya da **en az bir** (∃) niceleyicisi ise özelliği sağlayan en az bir eleman bulunduğunu söyler.\n\n`∀a ∈ ℝ, a ≠ 0 için ∃b ∈ ℝ vardır, öyle ki a · b = 1'dir.`\n\nBu önerme sözel dille \"Sıfırdan farklı her gerçek sayının, çarpımları 1 olan bir eşi vardır.\" demektir. Niceleyicilerin sırası önemlidir: \"Öyle bir b vardır ki her a için a · b = 1'dir.\" bambaşka ve yanlış bir önermedir.\n\nNiceleyicili önermelerin değili şöyle yazılır:\n\n- \"Her A, B'dir.\" önermesinin değili: \"Bazı A'lar B değildir.\", yani \"B olmayan en az bir A vardır.\"\n- \"Bazı A'lar B'dir.\" önermesinin değili: \"Hiçbir A, B değildir.\"\n\nÖrneğin \"Her doğal sayı pozitiftir.\" önermesinin değili \"Pozitif olmayan bir doğal sayı vardır.\" olur. 0 bu değili doğrular; demek ki ilk önerme yanlıştır."
    },
    {
      "h": "İşlem özelliklerini önermeyle ifade etmek",
      "body": "Değişme, birleşme, birim eleman, yutan eleman, ters eleman ve dağılma özellikleri birer önermedir; doğrulukları kümeye göre değişir:\n\n| özellik | ℕ | ℤ | ℚ ve ℝ |\n| --- | --- | --- | --- |\n| Toplamada değişme: a + b = b + a | var | var | var |\n| Toplamada birleşme: (a + b) + c = a + (b + c) | var | var | var |\n| Çarpmada birim eleman: a · 1 = a | var | var | var |\n| Toplamada ters eleman: a + b = 0 olan b vardır | yok | var | var |\n| Çarpmada ters eleman (a ≠ 0): a · b = 1 olan b vardır | yok | yok | var |\n| Çarpmada yutan eleman: a · 0 = 0 | var | var | var |\n| Dağılma: a(b + c) = ab + ac | var | var | var |\n\nToplamada birim eleman 0, çarpmada 1'dir. Çıkarma işlemi değişmeli değildir (5 − 3 ≠ 3 − 5) ve birleşmeli de değildir: (8 − 4) − 2 = 2 iken 8 − (4 − 2) = 6'dır. Tablodaki \"yok\" yazan her hücre için bir karşıt örnek verebilmelisin: ℤ'de 2 · b = 1 olan bir tam sayı yoktur."
    },
    {
      "h": "Karşıt örnekle çürütme",
      "body": "\"Her\" ile başlayan bir önermeyi **doğrulamak** için genel bir gerekçe gerekir; **çürütmek** için tek bir karşıt örnek yeter. \"Bazı\" ile başlayan bir önermede ise durum tersinedir: Tek bir örnek önermeyi doğrular.\n\n**Örnek:** `∀a ∈ ℝ için a² ≥ a` önermesini inceleyelim. a = 1/2 için a² = 1/4 < 1/2 olduğundan önerme ℝ'de yanlıştır.\n\nAynı önerme ℤ'de doğrudur. Gerekçe: a ≤ 0 ise a² ≥ 0 ≥ a; a ≥ 1 ise a² = a · a ≥ a · 1 = a.\n\nDemek ki bir önermenin doğruluğu yalnızca kurala değil, **hangi küme üzerinde** kurulduğuna da bağlıdır. Bu konuda doğruluk tablosu ezberlemek yerine her bağlacın ve niceleyicinin anlamı üzerinden akıl yürütülür."
    }
  ],
  "keyPoints": [
    "Önerme: doğru ya da yanlış olduğu kesin olan ifade.",
    "ve: ikisi de doğru; veya: en az biri doğru; ya da: yalnız biri doğru.",
    "ise önermesi yalnızca hipotez doğru, hüküm yanlışken yanlıştır.",
    "a · b = 0 ⇔ a = 0 ∨ b = 0; a · b ≠ 0 ⇔ a ≠ 0 ∧ b ≠ 0.",
    "Değil alınınca ve ile veya yer değiştirir.",
    "\"Her A, B'dir.\" değili: \"Bazı A'lar B değildir.\" (B olmayan en az bir A vardır).",
    "Her önermesini tek karşıt örnek çürütür; bazı önermesini tek örnek doğrular.",
    "Bir önermenin doğruluğu kurulduğu sayı kümesine bağlıdır."
  ],
  "pitfalls": [
    "\"Her öğrenci geldi.\" önermesinin değilini \"Hiçbir öğrenci gelmedi.\" sanmak.",
    "\"3 < 5\" önermesinin değilini \"3 > 5\" yazmak; doğrusu \"3 ≥ 5\"tir.",
    "veya bağlacını yalnız biri anlamında okumak.",
    "Birkaç örnekle \"her\" önermesinin ispatlandığını sanmak.",
    "Niceleyicilerin sırasını değiştirip önermenin anlamını bozmak."
  ],
  "examples": [
    {
      "q": "(x − 2)(x + 5) = 0 denkleminin çözüm kümesini, a · b = 0 ⇔ a = 0 ∨ b = 0 önermesini kullanarak bulunuz.",
      "a": "Çarpım sıfır olduğuna göre çarpanlardan en az biri sıfırdır:\n\n- x − 2 = 0 ⇒ x = 2\n- x + 5 = 0 ⇒ x = −5\n\nBağlaç \"veya\" olduğundan iki değer de çözümdür: Ç = {−5, 2}."
    },
    {
      "q": "\"∀a ∈ ℝ için a² ≥ a\" önermesinin değilini yazınız ve hangisinin doğru olduğunu belirleyiniz.",
      "a": "\"Her\" önermesinin değili \"en az bir\" ile kurulur ve eşitsizlik tersine döner:\n\n`∃a ∈ ℝ, a² < a`\n\na = 1/2 için 1/4 < 1/2 olduğundan değil doğrudur; demek ki ilk önerme yanlıştır."
    }
  ],
  "quiz": [
    {
      "q": "\"∀a ∈ ℝ, a ≠ 0 için ∃b ∈ ℝ vardır, öyle ki a · b = 1'dir.\" önermesinin sözel ifadesi aşağıdakilerden hangisidir?",
      "choices": [
        "Her gerçek sayı ile çarpımı 1 olan bir gerçek sayı vardır.",
        "Sıfırdan farklı her gerçek sayı için, onunla çarpımı 1 olan bir gerçek sayı vardır.",
        "Bazı gerçek sayıların, kendisiyle çarpımı 1 olan bir eşi vardır.",
        "Öyle bir b gerçek sayısı vardır ki sıfırdan farklı her a için a · b = 1'dir.",
        "Sıfırdan farklı hiçbir gerçek sayının çarpımı 1 olan bir eşi yoktur."
      ],
      "answer": 1,
      "why": "∀ \"her\", ∃ \"vardır\" diye okunur ve a ≠ 0 koşulu korunmalıdır. İlk seçenek 0'ı da kapsadığı için yanlıştır (0 · b = 1 olamaz). Dördüncü seçenek niceleyicilerin sırasını değiştirir: Her a için aynı b'nin çalışması gerekir ki bu yanlıştır."
    },
    {
      "q": "Bir öğretmen \"Sınıftaki her öğrenci ödevini teslim etti.\" demiştir. Bu önermenin değili aşağıdakilerden hangisidir?",
      "choices": [
        "Ödevini teslim etmeyen en az bir öğrenci vardır.",
        "Sınıftaki hiçbir öğrenci ödevini teslim etmedi.",
        "Sınıftaki bazı öğrenciler ödevini teslim etti.",
        "Ödevini teslim eden en az bir öğrenci vardır.",
        "Sınıftaki öğrencilerin yarısı ödevini teslim etmedi."
      ],
      "answer": 0,
      "why": "\"Her A, B'dir.\" önermesinin değili \"B olmayan en az bir A vardır.\" biçimindedir. Önermenin yanlış olması için tek bir öğrencinin ödevini teslim etmemesi yeter; \"hiçbiri\" fazlasını iddia eder."
    },
    {
      "q": "Aşağıdaki önermelerden hangisi yanlıştır?",
      "choices": [
        "∀a, b ∈ ℤ için a + b = b + a",
        "∀a ∈ ℚ, a ≠ 0 için ∃b ∈ ℚ, a · b = 1",
        "∃a ∈ ℕ, ∀b ∈ ℕ için a · b = a",
        "∀a ∈ ℤ, a ≠ 0 için ∃b ∈ ℤ, a · b = 1",
        "∀a, b ∈ ℝ için a · b = 0 ⇒ a = 0 ∨ b = 0"
      ],
      "answer": 3,
      "why": "a = 2 için 2 · b = 1 eşitliğini sağlayan tam sayı yoktur (b = 1/2 ∉ ℤ); tek bir karşıt örnek \"her\" önermesini çürütür. Üçüncü önerme a = 0 ile doğrudur: 0, çarpmanın yutan elemanıdır. ℚ'de ise her sıfırdan farklı sayının çarpmaya göre tersi vardır."
    },
    {
      "q": "Bir okulda \"Yazılı ortalaması en az 70 olan veya projesi seçilen öğrenci bilim şenliğine katılır.\" kuralı uygulanmaktadır. Buna göre aşağıdaki öğrencilerden hangisi şenliğe katılamaz?",
      "choices": [
        "Ortalaması 85, projesi seçilmedi.",
        "Ortalaması 60, projesi seçildi.",
        "Ortalaması 68, projesi seçilmedi.",
        "Ortalaması 70, projesi seçildi.",
        "Ortalaması 70, projesi seçilmedi."
      ],
      "answer": 2,
      "why": "\"veya\" bağlacı en az bir koşulun sağlanmasını ister. Ortalaması 68 olup projesi seçilmeyen öğrenci iki koşulu da sağlamaz. \"En az 70\" ifadesi 70'i de kapsar; iki koşulu birden sağlayan öğrenci de katılır."
    },
    {
      "q": "Bir uygulamada \"Şifre üç kez yanlış girilirse hesap kilitlenir.\" kuralı vardır. Aşağıdaki durumlardan hangisi bu kurala aykırıdır?",
      "choices": [
        "Şifre bir kez yanlış girildi, hesap kilitlenmedi.",
        "Şifre hiç yanlış girilmedi, hesap kilitlenmedi.",
        "Şifre doğru girildi ama hesap bakım nedeniyle kilitlendi.",
        "Şifre üç kez yanlış girildi ve hesap kilitlendi.",
        "Şifre üç kez yanlış girildi ama hesap kilitlenmedi."
      ],
      "answer": 4,
      "why": "\"ise\" önermesi yalnızca hipotez doğru, hüküm yanlış olduğunda bozulur: Şifre üç kez yanlış girildiği hâlde hesap kilitlenmemiştir. Hipotezin yanlış olduğu durumlarda (şifre doğru girildiğinde) hesabın başka bir nedenle kilitlenmesi kurala aykırı değildir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Önermeler ve Niceleyiciler",
      "subtitle": "Mantık bağlaçlarıyla akıl yürütme",
      "say": "Merhaba! Bu derste önerme kavramını, ve, veya, ya da, ise gibi bağlaçları, her ve bazı niceleyicilerini öğreneceğiz. Sayı kümelerinin işlem özelliklerini önerme olarak yazacak ve bir karşıt örnekle koca bir genellemeyi nasıl çürüteceğimizi göreceğiz."
    },
    {
      "type": "bullets",
      "title": "Önerme mi?",
      "items": [
        "7 bir asal sayıdır: doğru önerme",
        "3 + 4 = 8: yanlış önerme",
        "Matematik eğlencelidir: önerme değil",
        "x + 2 = 5: x bilinmeden önerme değil"
      ],
      "say": "Doğru ya da yanlış olduğu kesin olarak söylenebilen ifadeye önerme denir. Yanlış bir ifade de önermedir. Ama kişiden kişiye değişen yargılar ya da doğruluğu bilinmeyen bir değişkene bağlı ifadeler önerme değildir."
    },
    {
      "type": "compare",
      "title": "Üç bağlaç",
      "left": {
        "label": "ve / veya",
        "items": [
          "ve: ikisi de doğru",
          "veya: en az biri doğru"
        ]
      },
      "right": {
        "label": "ya da / ise",
        "items": [
          "ya da: yalnız biri doğru",
          "ise: hipotez doğru, hüküm yanlışsa bozulur"
        ]
      },
      "say": "Ve bağlacı iki önermenin de doğru olmasını ister. Veya, en az birinin doğru olmasıyla yetinir. Ya da, yalnızca birinin doğru olmasını ister. İse bağlacı ise bir söz gibidir; yalnızca koşul gerçekleştiği hâlde sonuç gelmezse bozulur."
    },
    {
      "type": "formula",
      "title": "Çarpım sıfırsa",
      "formula": "a · b = 0 ⇔ a = 0 ∨ b = 0",
      "note": "Değili: a · b ≠ 0 ⇔ a ≠ 0 ∧ b ≠ 0",
      "say": "İki gerçek sayının çarpımı sıfırsa çarpanlardan en az biri sıfırdır. Bu önermenin değilini alınca veya bağlacı ve bağlacına dönüşür: Çarpım sıfırdan farklıysa iki çarpan da sıfırdan farklıdır."
    },
    {
      "type": "compare",
      "title": "Niceleyicilerin değili",
      "left": {
        "label": "Önerme",
        "items": [
          "Her A, B'dir.",
          "Bazı A'lar B'dir."
        ]
      },
      "right": {
        "label": "Değili",
        "items": [
          "B olmayan en az bir A vardır.",
          "Hiçbir A, B değildir."
        ]
      },
      "say": "Her ile başlayan bir önermenin değili, hiçbiri demek değildir. Sadece kurala uymayan en az bir eleman olduğunu söyler. Bazı ile başlayan önermenin değili ise hiçbir elemanın o özelliği taşımadığını söyler."
    },
    {
      "type": "example",
      "title": "Karşıt örnek",
      "q": "Her gerçek sayı için a² ≥ a mıdır?",
      "a": "Hayır: a = 1/2 için 1/4 < 1/2",
      "say": "Her gerçek sayının karesi kendisinden büyük ya da ona eşit midir? Bir bölü iki için karesi bir bölü dört olur ve bu daha küçüktür. Tek bir karşıt örnek önermeyi çürüttü. Aynı önerme tam sayılarda ise doğrudur."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "veya en az biri, ya da yalnız biri",
        "ise yalnız tek durumda bozulur",
        "Her önermesinin değili: en az bir değil",
        "Karşıt örnek tek başına yeter"
      ],
      "say": "Özetleyelim: Veya en az birini, ya da yalnız birini ister. İse önermesi yalnızca koşul doğru, sonuç yanlış olduğunda bozulur. Her ile başlayan önermenin değili en az bir karşıt eleman bulunduğunu söyler. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t1",
  "id": "mat-carpanlara-ayirma",
  "title": "Özdeşlikler ve Çarpanlara Ayırma",
  "minutes": 50,
  "level": 2,
  "freq": 2,
  "summary": "Özdeşlik ile denklem arasındaki farkı, ortak çarpan ve gruplandırmayı, iki kare toplamı ve farkı özdeşliklerini alan modelleriyle, tam kareye tamamlayarak çarpanlara ayırmayı ve özdeşliklerle sayısal kısa yolları, rasyonel ifadeleri sadeleştirmeyi öğreneceksin.",
  "goals": [
    "Bir eşitliğin özdeşlik mi, denklem mi olduğunu değer vererek ve cebirsel dönüşümle ayırt eder.",
    "Ortak çarpan ve gruplandırmayı dağılma özelliğinin tersi olarak kullanır.",
    "Tam kare ve iki kare farkı özdeşliklerini alan modelleriyle açıklar ve uygular.",
    "x² + bx + c ifadelerini tam kareye tamamlayıp iki kare farkıyla çarpanlarına ayırır; rasyonel ifadeleri sadeleştirir."
  ],
  "outcomes": [
    {
      "code": "MAT.9.1.4",
      "text": "Gerçek sayıların işlem özelliklerini cebirsel olarak ifade etmede analojik akıl yürütebilme"
    }
  ],
  "sections": [
    {
      "h": "Özdeşlik mi, denklem mi?",
      "body": "Değişkenin **her** değeri için doğru olan eşitliğe **özdeşlik**, yalnızca bazı değerleri için doğru olan eşitliğe **denklem** denir.\n\n- 2(x + 3) = 2x + 6 bir özdeşliktir: x yerine ne yazarsan yaz iki taraf eşittir.\n- 2x + 3 = 7 bir denklemdir: Yalnızca x = 2 için doğrudur.\n\nBir eşitliğin özdeşlik olmadığını göstermek için tek bir karşıt değer yeter. (x + 1)² = x² + 1 eşitliğinde x = 1 yazılırsa 4 ≠ 2 bulunur; demek ki bu bir özdeşlik değildir (yalnızca x = 0 için sağlanan bir denklemdir). Özdeşliği göstermek için ise birkaç değer denemek yetmez; bir tarafı cebirsel olarak dönüştürüp diğer tarafı elde etmek gerekir."
    },
    {
      "h": "Ortak çarpan ve gruplandırma",
      "body": "Dağılma özelliği a(b + c) = ab + ac'dir. **Çarpanlara ayırma**, bu eşitliği sağdan sola okumaktır.\n\n- **Ortak çarpan:** Her terimde bulunan çarpan paranteze alınır: 6x² − 9x = 3x(2x − 3).\n- **Gruplandırma:** Ortak çarpan bütün terimlerde yoksa terimler ikişer gruplanır:\n\n`xy − 2x + 3y − 6 = x(y − 2) + 3(y − 2) = (x + 3)(y − 2)`\n\nSonucu her zaman çarparak kontrol et: (x + 3)(y − 2) = xy − 2x + 3y − 6. Ortak paranteze alma üslü ifadelerde de işe yarar: 2ⁿ⁺³ − 2ⁿ = 2ⁿ(8 − 1) = 7 · 2ⁿ."
    },
    {
      "h": "Temel özdeşlikler ve alan modelleri",
      "body": "Kenarı a + b olan bir kareyi parçalara ayıralım: Bir köşede a², karşı köşede b² alanlı kareler ve aralarında ab alanlı iki dikdörtgen oluşur. Bu yüzden:\n\n`(a + b)² = a² + 2ab + b²`\n\nBenzer biçimde `(a − b)² = a² − 2ab + b²` olur. Kenarı a olan bir kareden kenarı b olan bir kare kesip kalan L biçimli parçayı yeniden düzenlersen kenarları a − b ve a + b olan bir dikdörtgen elde edersin:\n\n`a² − b² = (a − b)(a + b)`\n\n**Tuzak:** (a + b)² ≠ a² + b². Alan modelinde iki dikdörtgen unutulmuş olur: (3 + 4)² = 49, oysa 3² + 4² = 25.\n\nBu özdeşliklerden türeyen iki kullanışlı sonuç: a² + b² = (a + b)² − 2ab ve (a + b)² − (a − b)² = 4ab."
    },
    {
      "h": "Tam kareye tamamlayarak çarpanlara ayırma",
      "body": "x² + bx + c biçimindeki bir ifadeyi önce bir tam karenin farkı olarak yazar, sonra iki kare farkıyla ayırırız. x'in katsayısının yarısının karesi eklenip çıkarılır:\n\n`x² + 4x − 5 = (x + 2)² − 4 − 5 = (x + 2)² − 9`\n\n9 = 3² olduğundan iki kare farkı uygulanır:\n\n`(x + 2 − 3)(x + 2 + 3) = (x − 1)(x + 5)`\n\nBaşka bir örnek: x² − 6x + 8 = (x − 3)² − 1 = (x − 4)(x − 2).\n\nHer ifade gerçek sayılarda çarpanlarına ayrılmaz: x² + 2x + 5 = (x + 1)² + 4 iki kare **toplamıdır** ve iki kare farkına dönüşmez. Sonucu her zaman çarparak kontrol et."
    },
    {
      "h": "Kısa yollar ve sadeleştirme",
      "body": "Özdeşlikler hesap makinesi gerektirecek işlemleri kısaltır:\n\n- 103² − 97² = (103 − 97)(103 + 97) = 6 · 200 = 1200\n- 99² = (100 − 1)² = 10.000 − 200 + 1 = 9801\n- 101 · 99 = (100 + 1)(100 − 1) = 9999\n- (2 + √3)(2 − √3) = 4 − 3 = 1\n- 3²⁰ − 1 = (3¹⁰ − 1)(3¹⁰ + 1)\n\nRasyonel ifadeler, pay ve payda çarpanlarına ayrılarak sadeleştirilir:\n\n`(x² − 9) / (x² + 6x + 9) = (x − 3)(x + 3) / (x + 3)² = (x − 3) / (x + 3)`\n\nBu eşitlik yalnızca **payda ≠ 0**, yani x ≠ −3 için geçerlidir. Yalnızca çarpanlar sadeleşir; terimler sadeleşmez: (x + 3)/3 ifadesi x'e eşit değildir."
    }
  ],
  "keyPoints": [
    "Özdeşlik her değer için, denklem bazı değerler için doğrudur.",
    "Çarpanlara ayırma, dağılma özelliğinin tersidir.",
    "(a ± b)² = a² ± 2ab + b²; (a + b)² ≠ a² + b².",
    "a² − b² = (a − b)(a + b).",
    "a² + b² = (a + b)² − 2ab.",
    "x² + bx + c: (x + b/2)² ekle-çıkar, sonra iki kare farkı.",
    "İki kare toplamı gerçek sayılarda çarpanlarına ayrılmaz.",
    "Sadeleştirmede payda ≠ 0 koşulunu yaz; yalnızca çarpanlar sadeleşir."
  ],
  "pitfalls": [
    "(a + b)² ifadesini a² + b² diye açmak; 2ab terimi unutulur.",
    "Birkaç değer deneyip eşitliğin özdeşlik olduğuna karar vermek.",
    "Tam kareye tamamlarken eklenen sayıyı çıkarmayı unutmak.",
    "(x + 3)/3 ifadesinde terimleri sadeleştirip x yazmak.",
    "Sadeleştirme sonrası payda ≠ 0 koşulunu atlamak."
  ],
  "examples": [
    {
      "q": "a + b = 7 ve a · b = 10 olduğuna göre a² + b² ve (a − b)² kaçtır?",
      "a": "a² + b² = (a + b)² − 2ab = 49 − 20 = 29\n\n(a − b)² = a² + b² − 2ab = 29 − 20 = 9\n\nKontrol: a = 5, b = 2 için 25 + 4 = 29 ve (5 − 2)² = 9."
    },
    {
      "q": "(x² − 2x − 15) / (x² − 25) ifadesini sadeleştiriniz.",
      "a": "Payı tam kareye tamamla: x² − 2x − 15 = (x − 1)² − 1 − 15 = (x − 1)² − 16 = (x − 5)(x + 3).\n\nPayda iki kare farkıdır: x² − 25 = (x − 5)(x + 5).\n\n`(x − 5)(x + 3) / ((x − 5)(x + 5)) = (x + 3) / (x + 5)`\n\nKoşul: x ≠ 5 ve x ≠ −5."
    },
    {
      "q": "(2 + √3)¹⁰ · (2 − √3)¹⁰ işleminin sonucu kaçtır?",
      "a": "Üsleri aynı olan çarpımlar tek üs altında birleşir: aⁿ · bⁿ = (a · b)ⁿ.\n\n`((2 + √3)(2 − √3))¹⁰ = (4 − 3)¹⁰ = 1¹⁰ = 1`\n\nİki kare farkı köklü ifadeyi yok ettiği için büyük üsleri açmaya gerek kalmadı."
    }
  ],
  "quiz": [
    {
      "q": "Bir öğrenci hesap makinesi kullanmadan 2026 · 2024 − 2025² işleminin sonucunu bulmak istiyor. Sonuç kaçtır?",
      "choices": [
        "1",
        "0",
        "2025",
        "−4049",
        "−1"
      ],
      "answer": 4,
      "why": "2026 = 2025 + 1 ve 2024 = 2025 − 1 olduğundan 2026 · 2024 = 2025² − 1'dir. Sonuç 2025² − 1 − 2025² = −1. Özdeşlik büyük çarpımı yapmadan sonucu verdi."
    },
    {
      "q": "Kenarı (x + 5) cm olan kare biçimli bir kartonun bir köşesinden kenarı (x − 1) cm olan kare bir parça kesilip çıkarılıyor. Kalan kartonun alanı 96 cm² olduğuna göre x kaçtır?",
      "choices": [
        "3",
        "4",
        "5",
        "6",
        "8"
      ],
      "answer": 3,
      "why": "Kalan alan iki kare farkıdır: (x + 5)² − (x − 1)² = (x + 5 − x + 1)(x + 5 + x − 1) = 6(2x + 4) = 12x + 24. 12x + 24 = 96 ⇒ x = 6. Kontrol: 11² − 5² = 121 − 25 = 96."
    },
    {
      "q": "Bir mağazanın kare biçimli vitrininin bir kenarı 3 m uzatılıp diğer kenarı 3 m kısaltılarak dikdörtgen biçimli yeni bir vitrin yapılıyor. Vitrinin alanı için aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Değişmez.",
        "9 m² azalır.",
        "9 m² artar.",
        "6 m² azalır.",
        "6x m² azalır."
      ],
      "answer": 1,
      "why": "Kenar x m ise eski alan x², yeni alan (x + 3)(x − 3) = x² − 9'dur. Alan, kenar uzunluğundan bağımsız olarak 9 m² azalır. \"Biri artıp biri azaldı, alan değişmez\" düşüncesi yanlıştır."
    },
    {
      "q": "x² + 6x − 16 ifadesi tam kareye tamamlanarak çarpanlarına ayrıldığında çarpanlardan biri aşağıdakilerden hangisi olur?",
      "choices": [
        "x − 2",
        "x + 2",
        "x − 8",
        "x + 5",
        "x − 4"
      ],
      "answer": 0,
      "why": "x² + 6x − 16 = (x + 3)² − 9 − 16 = (x + 3)² − 25 = (x + 3 − 5)(x + 3 + 5) = (x − 2)(x + 8). Seçeneklerde x − 2 vardır. Kontrol: (x − 2)(x + 8) = x² + 6x − 16."
    },
    {
      "q": "Kenarı x m olan kare biçimli bir bahçenin çevresine, bahçenin dışında kalacak biçimde 1 m genişliğinde çakıl taşlı bir yol yapılıyor. Yolun alanı 44 m² olduğuna göre x kaçtır?",
      "choices": [
        "9",
        "11",
        "10",
        "12",
        "40"
      ],
      "answer": 2,
      "why": "Yolla birlikte kenar x + 2 olur. Yolun alanı (x + 2)² − x² = 4x + 4'tür. 4x + 4 = 44 ⇒ x = 10. Köşelerdeki dört küçük kareyi unutan 4x = 44 yazıp 11 bulur."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Özdeşlikler ve Çarpanlara Ayırma",
      "subtitle": "Alan modelinden kısa yollara",
      "say": "Merhaba! Bu derste özdeşlik ile denklemi ayırt etmeyi, ifadeleri ortak çarpan ve gruplandırmayla ayırmayı öğreneceğiz. Tam kare ve iki kare farkı özdeşliklerini alan modelleriyle görecek, büyük sayılarla yapılan işlemleri kısaltacağız."
    },
    {
      "type": "compare",
      "title": "Özdeşlik mi, denklem mi?",
      "left": {
        "label": "Özdeşlik",
        "items": [
          "Her değer için doğru",
          "2(x + 3) = 2x + 6"
        ]
      },
      "right": {
        "label": "Denklem",
        "items": [
          "Bazı değerler için doğru",
          "2x + 3 = 7 yalnız x = 2"
        ]
      },
      "say": "Özdeşlik, değişkenin her değeri için doğrudur. Denklem ise yalnızca bazı değerlerde sağlanır. Bir eşitliğin özdeşlik olmadığını göstermek için tek bir karşıt değer yeter, ama özdeşliği göstermek için cebirsel dönüşüm gerekir."
    },
    {
      "type": "formula",
      "title": "Tam kare",
      "formula": "(a + b)² = a² + 2ab + b²",
      "note": "(a + b)² ≠ a² + b²",
      "say": "Kenarı a artı b olan bir kareyi parçalara ayırınca a kare, b kare ve iki tane ab dikdörtgeni çıkar. Bu iki dikdörtgeni unutmak en sık yapılan hatadır: Üç artı dördün karesi kırk dokuzdur, yirmi beş değil."
    },
    {
      "type": "formula",
      "title": "İki kare farkı",
      "formula": "a² − b² = (a − b)(a + b)",
      "note": "101 · 99 = 100² − 1 = 9999",
      "say": "Büyük bir kareden küçük bir kare kesip kalan parçayı yeniden düzenlersen kenarları a eksi b ve a artı b olan bir dikdörtgen elde edersin. Bu özdeşlikle yüz bir çarpı doksan dokuz, on bin eksi bir olarak hemen hesaplanır."
    },
    {
      "type": "steps",
      "title": "Tam kareye tamamla",
      "items": [
        "x² + 4x − 5",
        "= (x + 2)² − 4 − 5",
        "= (x + 2)² − 3²",
        "= (x − 1)(x + 5)"
      ],
      "say": "x kare artı dört x eksi beşi ayıralım. x'in katsayısının yarısı ikidir; x artı ikinin karesini yazıp fazladan eklenen dördü çıkarırız. Elde edilen ifade dokuzla bir tam karenin farkıdır ve iki kare farkıyla x eksi bir çarpı x artı beş bulunur."
    },
    {
      "type": "example",
      "title": "Bahçe ve çakıl yol",
      "q": "Kenarı x olan kare bahçeye 1 m'lik yol: alan 44 m² ise x?",
      "a": "(x + 2)² − x² = 4x + 4 = 44 ⇒ x = 10",
      "say": "Yolla birlikte büyük karenin kenarı x artı iki olur. Yolun alanı büyük kareden küçük karenin çıkarılmasıyla bulunur ve dört x artı dört eder. Bu kırk dörde eşitse x ondur. Köşelerdeki dört küçük kareyi unutma."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Özdeşlik her değerde doğrudur",
        "(a + b)²'de 2ab'yi unutma",
        "Tam kareye tamamla, iki kare farkıyla ayır",
        "Sadeleştirmede payda ≠ 0"
      ],
      "say": "Özetleyelim: Özdeşlik her değer için doğrudur. Toplamın karesinde iki ab terimini unutma. İkinci dereceden ifadeleri tam kareye tamamlayıp iki kare farkıyla ayır ve sonucu çarparak kontrol et. Sadeleştirirken paydanın sıfır olmadığını yaz. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t3",
  "id": "mat-sayi-basamaklari",
  "title": "Basamak Çözümleme ve Bölme Algoritması",
  "minutes": 40,
  "level": 2,
  "freq": 2,
  "summary": "Basamak, basamak değeri ve sayı değerini, sayıları çözümlemeyi, rakamları yer değiştiren sayılarla kurulan denklemleri, bölme algoritmasını (a = b · q + r) ve çözümlemenin bölünebilme kurallarının temeli olduğunu öğreneceksin.",
  "goals": [
    "Bir rakamın sayı değerini ve basamak değerini ayırt eder.",
    "Sayıları basamak değerlerine göre çözümler; sağına ve soluna rakam yazma problemlerini çözer.",
    "ab − ba = 9(a − b) ve abc − cba = 99(a − c) genellemelerini çözümlemeyle gösterir.",
    "Bölme algoritmasını a = b · q + r, 0 ≤ r < b biçiminde yazar ve bağlam problemlerinde yorumlar."
  ],
  "outcomes": [
    {
      "code": "MAT.10.3.3",
      "text": "Bir doğal sayının belirli doğal sayılara bölümünden kalanlarına dair muhakeme yapabilme"
    }
  ],
  "basis": "9. sınıf 5. Tema ve 10. sınıf 3. Tema 'Temel Kabuller': sayıyı basamak değerlerine göre çözümleme ile bölünen, bölen, bölüm, kalan kavramları bilinen kabul edilir; 10. sınıf 3. Tema genellemesi: 'Bölünebilme kuralları, bölünen çözümlenerek elde edilir.'",
  "sections": [
    {
      "h": "Basamak ve basamak değeri",
      "body": "Sayılar 0, 1, 2, …, 9 **rakamlarıyla** yazılır. Bir rakamın kendi değerine **sayı değeri**, bulunduğu basamağa göre aldığı değere **basamak değeri** denir.\n\n4725 sayısında 7'nin sayı değeri 7, basamak değeri 700'dür. 4'ün basamak değeri ise 4000'dir.\n\nHarflerle yazılan sayılarda her harf bir rakamı gösterir: abc üç basamaklı bir sayıdır ve en soldaki rakam a sıfır olamaz (a ≠ 0). Farklı harflerin farklı rakamları göstermesi ancak soruda \"birbirinden farklı\" dendiğinde zorunludur. Üç basamaklı doğal sayılar 100'den 999'a kadar 900 tanedir."
    },
    {
      "h": "Çözümleme",
      "body": "Bir sayıyı basamak değerlerinin toplamı olarak yazmaya **çözümleme** denir:\n\n`ab = 10a + b`, `abc = 100a + 10b + c`, `abcd = 1000a + 100b + 10c + d`\n\nÇözümleme, sayının yapısını değiştiren işlemleri cebirle yazmayı sağlar:\n\n- ab sayısının **sağına** c yazılırsa abc = 10 · ab + c olur; sayı yaklaşık 10 katına çıkar.\n- ab sayısının **soluna** c yazılırsa cab = 100c + ab olur.\n\nEn büyük ya da en küçük sayı sorularında soldaki basamaktan başla. Rakamları farklı ve rakamları toplamı 15 olan en küçük üç basamaklı sayı için a = 1 alınır; b + c = 14 olacak biçimde b'yi olabildiğince küçük seçersen b = 5, c = 9 bulunur: 159. Rakamları toplamı 20 olan en büyük üç basamaklı sayı ise 992'dir."
    },
    {
      "h": "Çözümleme bölünebilmenin anahtarıdır",
      "body": "Rakamları yer değiştiren sayılar çözümlenince ortak çarpanlar ortaya çıkar:\n\n- ab + ba = (10a + b) + (10b + a) = 11(a + b)\n- ab − ba = (10a + b) − (10b + a) = 9(a − b)\n- abc − cba = (100a + 10b + c) − (100c + 10b + a) = 99(a − c)\n\nBu yüzden iki basamaklı bir sayı ile tersinin farkı daima 9'un katıdır: 82 − 28 = 54 = 9 · 6.\n\nAynı fikir bölünebilme kurallarının kaynağıdır. abc = 99a + 9b + (a + b + c) yazılırsa 99a + 9b kısmı 9'a bölündüğü için abc'nin 9'a bölümünden kalan, rakamları toplamının 9'a bölümünden kalana eşittir. Benzer biçimde abc = 100a + bc ve 100 sayısı 4'e bölündüğü için 4'e bölünebilmede yalnızca son iki basamağa bakılır. Bir sonraki konuda bütün kuralları bu yolla elde edeceğiz."
    },
    {
      "h": "Bölme algoritması",
      "body": "75 sayısından 8'i art arda çıkaralım: 9 kez çıkarabiliriz ve geriye 3 kalır. Bölme, bu **tekrarlı çıkarmanın** kısa yoludur:\n\n`75 = 8 · 9 + 3`\n\nGenel olarak **bölünen** a, **bölen** b (b ≠ 0), **bölüm** q ve **kalan** r için\n\n`a = b · q + r, 0 ≤ r < b`\n\nyazılır. Kalan her zaman bölenden küçüktür; r = 0 ise a, b'ye tam bölünür. 8'e bölümden kalan yalnızca 0, 1, …, 7 olabilir.\n\n**Bağlamda yorum:** 75 öğrenci 8 kişilik minibüslerle geziye gidecekse 9 minibüs dolar, 3 öğrenci açıkta kalır; bu yüzden 10 minibüs gerekir. Aynı bölmede \"kaç minibüs tamamen dolar?\" sorusunun cevabı ise 9'dur. Soru bölümü mü, kalanı mı, yoksa bölümün bir fazlasını mı istiyor, dikkatle oku."
    }
  ],
  "keyPoints": [
    "Sayı değeri rakamın kendisidir; basamak değeri bulunduğu yere göre değişir.",
    "abc = 100a + 10b + c ve a ≠ 0.",
    "ab'nin sağına c yazmak: 10 · ab + c; soluna yazmak: 100c + ab.",
    "ab + ba = 11(a + b), ab − ba = 9(a − b).",
    "abc − cba = 99(a − c).",
    "abc = 99a + 9b + (a + b + c): 9 kuralının kaynağı.",
    "Bölme algoritması: a = b · q + r, 0 ≤ r < b.",
    "Bağlamda bölümü mü, kalanı mı, bölüm + 1'i mi istediğine dikkat et."
  ],
  "pitfalls": [
    "Üç basamaklı abc sayısında a = 0 almak.",
    "Sağına rakam yazmayı 10 ile çarpmadan sadece toplamak.",
    "Kalanı bölenden büyük ya da eşit almak.",
    "\"Birbirinden farklı\" denmediği hâlde rakamları farklı sanmak.",
    "Araç sayısı sorusunda kalan varken bölümü cevap vermek."
  ],
  "examples": [
    {
      "q": "İki basamaklı ab sayısı için ab + ba = 132 ve ab − ba = 18 olduğuna göre ab kaçtır?",
      "a": "Çözümleme genellemelerini kullan:\n\n- 11(a + b) = 132 ⇒ a + b = 12\n- 9(a − b) = 18 ⇒ a − b = 2\n\nİki denklem toplanırsa 2a = 14 ⇒ a = 7, b = 5. Sayı 75'tir. Kontrol: 75 + 57 = 132, 75 − 57 = 18."
    },
    {
      "q": "Üç basamaklı abc sayısı için abc − cba = 396 olduğuna göre abc en çok kaçtır?",
      "a": "abc − cba = 99(a − c) = 396 ⇒ a − c = 4.\n\nSayının en büyük olması için a = 9 seçilir; c = 5 olur. b'ye bir koşul yoktur, b = 9 alınır.\n\nEn büyük değer 995'tir. Kontrol: 995 − 599 = 396."
    },
    {
      "q": "75 öğrenci, her biri 8 kişilik minibüslerle geziye gidecektir. En az kaç minibüs gerekir?",
      "a": "Bölme algoritması: 75 = 8 · 9 + 3.\n\n9 minibüs tamamen dolar ama 3 öğrenci açıkta kalır. Onlar için bir minibüs daha gerekir: en az 10 minibüs.\n\nKalan 0 olsaydı bölümün kendisi yeterdi."
    }
  ],
  "quiz": [
    {
      "q": "Bir kargo firması her pakete rakamları sıfırdan farklı üç basamaklı bir abc kodu veriyor ve kontrol için abc − cba farkını hesaplıyor. Bu fark pozitif olduğunda alabileceği en büyük değer kaçtır?",
      "choices": [
        "792",
        "801",
        "882",
        "891",
        "909"
      ],
      "answer": 0,
      "why": "abc − cba = 99(a − c). Rakamlar sıfırdan farklı olduğundan a en çok 9, c en az 1'dir: a − c en çok 8. En büyük fark 99 · 8 = 792. c = 0 alınabilseydi 891 olurdu; koşulu gözden kaçıran bu cevaba ulaşır."
    },
    {
      "q": "Bir şifreli kilidin şifresi üç basamaklı abc sayısıdır. Şifre için şu ipuçları verilmiştir: abc − cba = 297, a + c = 11 ve b = 5. Kilidin şifresi kaçtır?",
      "choices": [
        "457",
        "745",
        "754",
        "853",
        "574"
      ],
      "answer": 2,
      "why": "99(a − c) = 297 ⇒ a − c = 3. a + c = 11 ile birlikte 2a = 14 ⇒ a = 7, c = 4. b = 5 olduğundan şifre 754'tür. Kontrol: 754 − 457 = 297."
    },
    {
      "q": "250 sayfalık bir kitabı her gün 18 sayfa okuyan bir öğrenci, kitabı bitirdiği gün kaç sayfa okur?",
      "choices": [
        "13",
        "14",
        "18",
        "2",
        "16"
      ],
      "answer": 4,
      "why": "Bölme algoritması: 250 = 18 · 13 + 16. Öğrenci 13 gün tam 18'er sayfa okur; 14. gün kalan 16 sayfayı okuyarak kitabı bitirir. 13 bölüm, 14 gün sayısıdır."
    },
    {
      "q": "Bir bölme işleminde bölen 9'dur ve bölüm ile kalan birbirine eşittir. Buna göre bölünen en çok kaçtır?",
      "choices": [
        "72",
        "80",
        "81",
        "90",
        "88"
      ],
      "answer": 1,
      "why": "a = 9q + r ve q = r olduğundan a = 10r'dir. Kalan bölenden küçük olmalıdır: r ≤ 8. En büyük bölünen 10 · 8 = 80. Kontrol: 80 = 9 · 8 + 8. r = 9 alan 90 bulur ama kalan bölene eşit olamaz."
    },
    {
      "q": "Bir kütüphanede raf numaraları iki basamaklı sayılardır. Bir rafın numarasının sağına 4 rakamı yazıldığında elde edilen üç basamaklı sayı, raf numarasından 400 fazla oluyor. Bu rafın numarası kaçtır?",
      "choices": [
        "36",
        "40",
        "42",
        "44",
        "43"
      ],
      "answer": 3,
      "why": "Raf numarası n ise sağına 4 yazmak 10n + 4 verir. 10n + 4 = n + 400 ⇒ 9n = 396 ⇒ n = 44. Kontrol: 444 − 44 = 400."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Basamak Çözümleme",
      "subtitle": "Bölme algoritmasıyla birlikte",
      "say": "Merhaba! Bu derste bir sayıyı basamak değerlerine göre çözümlemeyi, rakamları yer değiştiren sayılarla denklem kurmayı ve bölme algoritmasını öğreneceğiz. Çözümlemenin bölünebilme kurallarının anahtarı olduğunu da göreceğiz."
    },
    {
      "type": "formula",
      "title": "Çözümleme",
      "formula": "abc = 100a + 10b + c",
      "note": "a ≠ 0",
      "say": "Üç basamaklı abc sayısı, yüz kere a artı on kere b artı c'ye eşittir. En soldaki rakam sıfır olamaz. Bir rakamın sayı değeri kendisidir, basamak değeri ise bulunduğu yere göre on, yüz ya da bin katına çıkar."
    },
    {
      "type": "bullets",
      "title": "Sağına, soluna",
      "items": [
        "ab'nin sağına c: 10 · ab + c",
        "ab'nin soluna c: 100c + ab",
        "En büyük sayı: soldan başla",
        "Farklı rakam koşuluna dikkat"
      ],
      "say": "Bir sayının sağına rakam yazınca sayı on katına çıkar ve rakam eklenir. Soluna yazınca rakam yüzler basamağına geçer. En büyük ya da en küçük sayı sorularında en soldaki basamaktan başlayarak karar ver."
    },
    {
      "type": "formula",
      "title": "Tersiyle fark",
      "formula": "abc − cba = 99(a − c)",
      "note": "ab − ba = 9(a − b)",
      "say": "Bir sayıdan rakamları ters çevrilmiş hâlini çıkarınca orta basamak kaybolur ve doksan dokuz çarpı a eksi c kalır. İki basamaklı sayılarda bu fark dokuzun katıdır. İşte bölünebilme kuralları da böyle çözümlemeden doğar."
    },
    {
      "type": "formula",
      "title": "Bölme algoritması",
      "formula": "a = b · q + r, 0 ≤ r < b",
      "note": "75 = 8 · 9 + 3",
      "say": "Bölünen, bölen çarpı bölüm artı kalana eşittir ve kalan her zaman bölenden küçüktür. Yetmiş beşten sekizi dokuz kez çıkarabiliriz ve geriye üç kalır. Bölme, tekrarlı çıkarmanın kısa yoludur."
    },
    {
      "type": "example",
      "title": "Şifreli kilit",
      "q": "abc − cba = 297, a + c = 11, b = 5 ise şifre?",
      "a": "a − c = 3 ⇒ a = 7, c = 4 ⇒ 754",
      "say": "Fark doksan dokuz çarpı a eksi c olduğundan a eksi c üçtür. a artı c on bir olduğuna göre a yedi, c dört çıkar. Orta rakam beş verildiği için şifre yedi yüz elli dörttür."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "abc = 100a + 10b + c",
        "Tersiyle fark 9'un ya da 99'un katı",
        "a = b · q + r, r < b",
        "Bağlamda kalanı yorumla"
      ],
      "say": "Özetleyelim: Her sayıyı basamak değerleriyle çözümleyebilirsin. Bir sayı ile tersinin farkı dokuzun ya da doksan dokuzun katıdır. Bölmede kalan bölenden küçüktür ve bağlam sorularında kalanı doğru yorumlamak gerekir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t3",
  "id": "mat-bolunebilme",
  "title": "Bölünebilme ve Bölmeden Kalan Bulma",
  "minutes": 45,
  "level": 2,
  "freq": 3,
  "summary": "2, 5, 10, 4, 8 ve ardından 3, 9 ile bölünebilme kurallarını basamak çözümlemesiyle doğrulamayı, bölme yapmadan kalan bulmayı, aralarında asal iki sayının çarpımına (6, 12, 30, 45 gibi) bölünebilmeyi, bilinmeyen rakamlı sayıları ve kalanlarla işlem yapmayı öğreneceksin.",
  "goals": [
    "2, 5, 10, 4, 8 ile bölünebilme kurallarını basamak çözümlemesiyle doğrular ve bölme yapmadan kalanı bulur.",
    "3 ve 9 ile bölünebilmeyi rakamlar toplamıyla açıklar ve kalanı bulur.",
    "6, 12, 30, 45 gibi aralarında asal iki sayının çarpımına bölünebilmeyi ve bu sayılara bölümden kalanı değerlendirir.",
    "Bilinmeyen rakamlı sayıları ve kalanlarla toplama, çarpma, takvim problemlerini çözer."
  ],
  "outcomes": [
    {
      "code": "MAT.10.3.3",
      "text": "Bir doğal sayının belirli doğal sayılara bölümünden kalanlarına dair muhakeme yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Kurallar nereden gelir? 2, 5, 10, 4 ve 8",
      "body": "Bölünebilme kuralları ezber değil, **basamak çözümlemesinin** sonucudur. Her doğal sayı n = 10k + (son rakam) biçiminde yazılır. 10 sayısı 2'ye, 5'e ve 10'a bölündüğü için 10k kısmı kalana bir şey katmaz: **n'nin 2, 5 ya da 10'a bölümünden kalan, son rakamın kalanına eşittir.**\n\nAynı fikir bir adım ileri götürülür:\n\n- n = 100k + (son iki basamak) ve 100 sayısı 4'e bölünür: 4 için son iki basamağa bakılır.\n- n = 1000k + (son üç basamak) ve 1000 sayısı 8'e bölünür: 8 için son üç basamağa bakılır.\n\n**Örnek:** 72.461 sayısının\n\n- 5'e bölümünden kalan, son rakam 1'in kalanıdır: 1.\n- 4'e bölümünden kalan, 61'in kalanıdır: 61 = 4 · 15 + 1 ⇒ 1.\n- 8'e bölümünden kalan, 461'in kalanıdır: 461 = 8 · 57 + 5 ⇒ 5."
    },
    {
      "h": "3 ve 9: rakamlar toplamı",
      "body": "Dört basamaklı bir sayıyı çözümleyelim:\n\n`abcd = 999a + 99b + 9c + (a + b + c + d)`\n\n999a + 99b + 9c kısmı hem 9'a hem 3'e bölünür. Bu yüzden **bir sayının 3 ya da 9'a bölümünden kalan, rakamları toplamının kalanına eşittir.** 72.461'in rakamları toplamı 20'dir; 20'nin 9'a bölümünden kalan 2 olduğundan sayının 9'a bölümünden kalan da 2'dir.\n\n| bölen | bakılan kısım |\n| --- | --- |\n| 2, 5, 10 | son rakam |\n| 4 | son iki basamak |\n| 8 | son üç basamak |\n| 3, 9 | rakamlar toplamı |\n\nKalanı bulmak için bakılan kısmı bölene böl; bölünebilme, kalanın 0 olmasıdır."
    },
    {
      "h": "6, 12, 30, 45: aralarında asal çarpanlar",
      "body": "Bir sayının 12'ye bölünmesi için 3'e **ve** 4'e bölünmesi yeterlidir; çünkü 3 ile 4 aralarında asaldır (1'den başka ortak böleni yoktur). Aynı biçimde 6 = 2 · 3, 30 = 3 · 10, 45 = 5 · 9, 36 = 4 · 9 ve 72 = 8 · 9 yazılır.\n\nÇarpanlar aralarında asal **olmalıdır**: 18 sayısı 2'ye ve 6'ya bölünür ama 12'ye bölünmez. Bu yüzden 12 = 2 · 6 ayrıştırması işe yaramaz.\n\nKalanlar için programdaki önemli örnek: Bir sayının 3, 4 ve 12'ye bölümünden kalanlar sırasıyla a, b ve c ise c'nin 3'e ve 4'e bölümünden kalanlar da a ve b'dir. Çünkü n = 12k + c ve 12k hem 3'e hem 4'e bölünür.\n\n**Örnek:** 3'e bölümünden kalan 2, 4'e bölümünden kalan 1 olan bir sayının 12'ye bölümünden kalan, 0'dan 11'e kadar bu iki koşulu sağlayan sayıdır. 4'e bölümünden kalanı 1 olanlar 1, 5, 9; bunlardan 3'e bölümünden kalanı 2 olan 5'tir."
    },
    {
      "h": "Bilinmeyen rakamlar ve kalanlarla işlem",
      "body": "**Bilinmeyen rakam:** 3a52b sayısı 45'e bölünüyorsa 5'e ve 9'a bölünür. Önce son rakama bak: b = 0 ya da b = 5.\n\n- b = 0 ise rakamlar toplamı 10 + a, 9'un katı olmalı: a = 8 ⇒ 38.520\n- b = 5 ise rakamlar toplamı 15 + a: a = 3 ⇒ 33.525\n\n**Kalanlarla işlem:** Toplama, çıkarma ve çarpmada sayıların yerine kalanları kullanılabilir. x'in 9'a bölümünden kalan 7 ise x² + 2x + 4 ifadesinin 9'a bölümünden kalan, 49 + 14 + 4 = 67'nin kalanıdır: 4.\n\n**Takvim:** Haftalar 7 günde bir tekrar eder. Bugün salıysa 100 gün sonra hangi gün olur? 100 = 7 · 14 + 2 olduğundan 14 tam hafta geçer, 2 gün kalır: perşembe.\n\n> İlginç not: 7, 11 ve 13 için de bölünebilme kuralları vardır ama programda yer almaz. Bölünebilme kuralları üzerine yazılmış eserlerden biri de Mehmed Nadir'in Hesab-ı Nazari adlı kitabıdır."
    }
  ],
  "keyPoints": [
    "Kurallar basamak çözümlemesinden doğar.",
    "2, 5, 10: son rakam; 4: son iki basamak; 8: son üç basamak.",
    "3 ve 9: rakamlar toplamı.",
    "Kalan, bakılan kısmın aynı bölene bölümünden kalandır.",
    "Bileşik bölende aralarında asal çarpanlar kullan: 12 = 3 · 4, 45 = 5 · 9, 72 = 8 · 9.",
    "n'nin 12'ye bölümünden kalan c ise c'nin 3 ve 4'e bölümünden kalanlar n'ninkilerle aynıdır.",
    "Bilinmeyen rakamda önce son basamak kuralını uygula.",
    "Takvim sorularında gün sayısını 7'ye böl, kalan kadar ilerle."
  ],
  "pitfalls": [
    "12'ye bölünebilmeyi 2 ve 6'ya bölünebilmeyle sınamak; çarpanlar aralarında asal olmalı.",
    "8'e bölünebilmede yalnızca son iki basamağa bakmak.",
    "9 kuralında rakamlar toplamı yerine son rakama bakmak.",
    "Bilinmeyen rakam sorusunda b = 5 durumunu unutmak.",
    "Takvim sorusunda ilk günü de sayıp bir gün kaydırmak."
  ],
  "examples": [
    {
      "q": "Dört basamaklı 7a4b sayısı 36'ya tam bölünmektedir. a'nın alabileceği değerlerin toplamı kaçtır?",
      "a": "36 = 4 · 9 ve 4 ile 9 aralarında asaldır.\n\n- **4:** 4b sayısı 4'e bölünmeli: b ∈ {0, 4, 8}.\n- **9:** 7 + a + 4 + b = 11 + a + b, 9'un katı olmalı: a + b = 7 ya da 16.\n\nb = 0 ⇒ a = 7; b = 4 ⇒ a = 3; b = 8 ⇒ a = 8. Sayılar 7740, 7344, 7848'dir. a değerlerinin toplamı 7 + 3 + 8 = 18."
    },
    {
      "q": "Beş basamaklı 524a6 sayısının 8'e bölümünden kalan 2 olduğuna göre a hangi değerleri alabilir?",
      "a": "8 için son üç basamağa bakılır: 4a6 = 406 + 10a.\n\nDeneyerek bul:\n\n- a = 2: 426 = 8 · 53 + 2 ✓\n- a = 6: 466 = 8 · 58 + 2 ✓\n\nDiğer rakamlar kalan 2 vermez. a ∈ {2, 6}."
    },
    {
      "q": "Bir sayının 4'e bölümünden kalan 3, 9'a bölümünden kalan 5'tir. Bu sayının 36'ya bölümünden kalan kaçtır?",
      "a": "36 = 4 · 9 olduğundan kalan, 0 ile 35 arasında iki koşulu sağlayan sayıdır.\n\n9'a bölümünden kalanı 5 olanlar: 5, 14, 23, 32. Bunların 4'e bölümünden kalanları sırasıyla 1, 2, 3, 0'dır.\n\nKalan 23'tür."
    }
  ],
  "quiz": [
    {
      "q": "Bir fabrikada üretilen ürünler 72'li kolilere eksiksiz yerleştirilecektir. Bir siparişteki ürün sayısı beş basamaklı 6a12b sayısıdır. Ürünlerin hiç artmadan kolilere yerleşmesi için 6a12b kaç farklı değer alabilir?",
      "choices": [
        "1",
        "2",
        "4",
        "3",
        "5"
      ],
      "answer": 3,
      "why": "72 = 8 · 9. 8 için son üç basamak 12b, 8'e bölünmeli: 120 ve 128 olur, b ∈ {0, 8}. 9 için 6 + a + 1 + 2 + b = 9 + a + b, 9'un katı olmalı. b = 0 ⇒ a = 0 ya da 9; b = 8 ⇒ a = 1. Sayılar 60.120, 69.120 ve 61.128: 3 değer."
    },
    {
      "q": "7.346 kalem, her kutuda 9 kalem olacak biçimde kutulanıyor. Kutulama bittiğinde kaç kalem artar?",
      "choices": [
        "0",
        "2",
        "4",
        "6",
        "7"
      ],
      "answer": 1,
      "why": "9'a bölümden kalan rakamlar toplamının kalanıdır: 7 + 3 + 4 + 6 = 20 ve 20 = 9 · 2 + 2. 2 kalem artar. Son rakama bakan 6 bulur; bu kural 9 için geçerli değildir."
    },
    {
      "q": "Bir mağazada ürün kodları altı basamaklıdır ve son rakam bir kontrol rakamıdır. Kontrol rakamı, kodun tamamı 9'a tam bölünecek biçimde seçilir. İlk beş rakamı sırasıyla 4, 7, 2, 8, 5 olan bir ürünün kontrol rakamı kaçtır?",
      "choices": [
        "1",
        "8",
        "0",
        "4",
        "6"
      ],
      "answer": 0,
      "why": "İlk beş rakamın toplamı 4 + 7 + 2 + 8 + 5 = 26'dır. Toplam 9'un katı olmalıdır; 26'dan büyük en yakın kat 27 olduğundan kontrol rakamı 1'dir. Kod 472.851 = 9 · 52.539 olur."
    },
    {
      "q": "Bir doğal sayının 3'e bölümünden kalan 2, 4'e bölümünden kalan 3'tür. Bu sayının 12'ye bölümünden kalan kaçtır?",
      "choices": [
        "5",
        "6",
        "7",
        "8",
        "11"
      ],
      "answer": 4,
      "why": "12'ye bölümden kalan c ise c'nin 3 ve 4'e bölümünden kalanlar da 2 ve 3'tür. 4'e bölümünden kalanı 3 olan 12'den küçük sayılar 3, 7, 11; bunlardan 3'e bölümünden kalanı 2 olan 11'dir."
    },
    {
      "q": "Bir hemşire ilk nöbetini pazartesi günü tutmuştur ve 5 günde bir nöbet tutmaktadır. Bu hemşirenin 20. nöbeti haftanın hangi gününe denk gelir?",
      "choices": [
        "Çarşamba",
        "Perşembe",
        "Cuma",
        "Cumartesi",
        "Pazar"
      ],
      "answer": 2,
      "why": "1. nöbetten 20. nöbete 19 aralık vardır: 19 · 5 = 95 gün. 95 = 7 · 13 + 4 olduğundan pazartesiden 4 gün ilerlenir: cuma. 20 · 5 = 100 gün alan, ilk nöbeti fazladan sayıp çarşamba bulur."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Bölünebilme",
      "subtitle": "Bölmeden kalan bulmak",
      "say": "Merhaba! Bu derste bölünebilme kurallarının nereden geldiğini basamak çözümlemesiyle göreceğiz. Bölme yapmadan kalan bulacak, on iki, kırk beş, yetmiş iki gibi bileşik sayılara bölünebilmeyi inceleyecek ve takvim sorularını çözeceğiz."
    },
    {
      "type": "steps",
      "title": "Önce 2, 5, 10, 4, 8",
      "items": [
        "n = 10k + son rakam: 2, 5, 10",
        "n = 100k + son iki basamak: 4",
        "n = 1000k + son üç basamak: 8",
        "72.461: 4'e göre kalan 1, 8'e göre 5"
      ],
      "say": "Her sayı on çarpı bir sayı artı son rakam biçiminde yazılır. On, iki ile beşe bölündüğü için yalnızca son rakama bakarız. Yüz dörde, bin sekize bölündüğü için dörtte son iki, sekizde son üç basamak yeterlidir."
    },
    {
      "type": "formula",
      "title": "Sonra 3 ve 9",
      "formula": "abcd = 999a + 99b + 9c + (a + b + c + d)",
      "note": "Kalan = rakamlar toplamının kalanı",
      "say": "Dört basamaklı bir sayıyı çözümleyince dokuz yüz doksan dokuz, doksan dokuz ve dokuz katsayıları ortaya çıkar. Bunlar dokuza bölündüğü için geriye yalnızca rakamlar toplamı kalır. Üç ve dokuz kuralının sırrı budur."
    },
    {
      "type": "compare",
      "title": "12'ye bölünebilme",
      "left": {
        "label": "Doğru",
        "items": [
          "12 = 3 · 4",
          "3 ve 4 aralarında asal"
        ]
      },
      "right": {
        "label": "Yanlış",
        "items": [
          "12 = 2 · 6",
          "18, 2'ye ve 6'ya bölünür ama 12'ye bölünmez"
        ]
      },
      "say": "On ikiye bölünebilmeyi sınamak için üçe ve dörde bakarız, çünkü bu iki sayının ortak böleni yalnızca birdir. İki ve altıyı kullanırsak yanılırız: On sekiz, ikiye de altıya da bölünür ama on ikiye bölünmez."
    },
    {
      "type": "example",
      "title": "Kontrol rakamı",
      "q": "Kod 4, 7, 2, 8, 5 ile başlıyor; tamamı 9'a bölünmeli. Son rakam?",
      "a": "4 + 7 + 2 + 8 + 5 = 26 ⇒ 27 için 1",
      "say": "Ürün kodunun ilk beş rakamının toplamı yirmi altıdır. Kodun dokuza bölünmesi için rakamlar toplamı dokuzun katı olmalı. Yirmi altıdan sonraki ilk kat yirmi yedi olduğu için kontrol rakamı birdir."
    },
    {
      "type": "steps",
      "title": "Takvim sorusu",
      "items": [
        "Bugün salı",
        "100 gün sonra?",
        "100 = 7 · 14 + 2",
        "Salıdan 2 gün ileri: perşembe"
      ],
      "say": "Haftanın günleri yedi günde bir tekrar eder. Yüz günü yediye böldüğümüzde on dört tam hafta ve iki gün kalır. Tam haftalar günü değiştirmez; salıdan iki gün ilerleyince perşembeye ulaşırız."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Kurallar çözümlemeden doğar",
        "4: son iki, 8: son üç basamak",
        "3 ve 9: rakamlar toplamı",
        "Bileşik bölende aralarında asal çarpanlar"
      ],
      "say": "Özetleyelim: Bölünebilme kuralları basamak çözümlemesinden doğar. Dörtte son iki, sekizde son üç basamağa, üç ve dokuzda rakamlar toplamına bakılır. Bileşik bir bölen için onu aralarında asal çarpanlara ayır. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t3",
  "id": "mat-asal-carpan-bolen",
  "title": "Asal Çarpanlar ve Bölenler",
  "minutes": 45,
  "level": 2,
  "freq": 2,
  "summary": "Asal ve bileşik sayıları, 1'in neden asal olmadığını, asal çarpanlara ayırmayı ve tek türlü yazılışı, pozitif bölen sayısının asal çarpanların üsleriyle ilişkisini, negatif bölenleri ve tam kare sayıların tek sayıda pozitif böleni olmasını öğreneceksin.",
  "goals": [
    "Asal ve bileşik sayıları ayırt eder; 1'in asal olmadığını gerekçelendirir.",
    "Bir doğal sayıyı çarpan ağacı ve bölme yöntemiyle asal çarpanlarına ayırır.",
    "Örneklerden varsayım kurup pozitif bölen sayısı için (x + 1)(y + 1)… genellemesine ulaşır.",
    "Tam sayı bölenleri, asal olmayan bölenleri ve tam karelerin bölen sayısını yorumlar; dikdörtgen düzen problemlerini çözer."
  ],
  "outcomes": [
    {
      "code": "MAT.10.3.1",
      "text": "Bir doğal sayı ile asal çarpanları ve bölenleri arasındaki ilişkilere dair çıkarım yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Asal sayı ve bileşik sayı",
      "body": "1'den büyük olup yalnızca 1'e ve kendisine bölünen doğal sayıya **asal sayı** denir: 2, 3, 5, 7, 11, 13, 17, … 2, çift olan tek asal sayıdır. 1'den büyük ve asal olmayan doğal sayılara **bileşik sayı** denir.\n\n**1 asal değildir.** Asal sayının tam iki pozitif böleni vardır; 1'in ise yalnızca bir böleni vardır. Ayrıca 1 asal sayılsaydı 6 = 2 · 3 = 1 · 2 · 3 = 1 · 1 · 2 · 3 … diye sonsuz farklı asal çarpım yazılabilirdi.\n\nBir n sayısının asal olup olmadığını anlamak için √n'den küçük ya da ona eşit asallara bölmek yeter. 221 için √221 ≈ 14,9'dur: 2, 3, 5, 7, 11 bölmez ama 13 böler; 221 = 13 · 17 bileşiktir.\n\n**Eratosthenes kalburu:** 2'den 100'e kadar sayıları yaz; 2'nin, 3'ün, 5'in ve 7'nin kendileri dışındaki katlarını sil. Geriye kalan 25 sayı, 100'e kadarki asallardır."
    },
    {
      "h": "Asal çarpanlara ayırma",
      "body": "Bir sayıyı asal sayıların çarpımı olarak yazmanın iki yolu vardır:\n\n- **Çarpan ağacı:** 360 = 36 · 10 = (4 · 9)(2 · 5) = 2 · 2 · 3 · 3 · 2 · 5\n- **Bölme yöntemi:** Sayıyı en küçük asaldan başlayarak art arda böl: 360 → 180 → 90 → 45 → 15 → 5 → 1; bölenler 2, 2, 2, 3, 3, 5.\n\nİki yol da aynı sonucu verir: `360 = 2³ · 3² · 5`\n\nBu bir rastlantı değildir. **1'den büyük her doğal sayı, asal sayıların çarpımı şeklinde (çarpanların sırası dışında) tek türlü yazılır.** Hangi ağacı çizersen çiz, en sonda aynı asallara ulaşırsın. Bu genelleme, bir sayının bütün bölenlerinin onun asal çarpanlarından kurulduğunu da söyler."
    },
    {
      "h": "Bölen sayısı: örüntüden genellemeye",
      "body": "Bazı sayıların pozitif bölenlerini listeleyelim:\n\n| sayı | asal çarpanlar | bölen sayısı |\n| --- | --- | --- |\n| 8 | 2³ | 4 |\n| 9 | 3² | 3 |\n| 12 | 2² · 3 | 6 |\n| 18 | 2 · 3² | 6 |\n| 36 | 2² · 3² | 9 |\n\n**Varsayım:** Bölen sayısı, üslerin birer fazlasının çarpımıdır: 12 için (2 + 1)(1 + 1) = 6.\n\n**Gerekçe:** 12'nin her böleni 2ᵖ · 3ᵠ biçimindedir. p için 0, 1, 2 (üç seçenek), q için 0, 1 (iki seçenek) vardır; 3 · 2 = 6 bölen oluşur.\n\n**Genelleme:** a, b, c farklı asallar olmak üzere\n\n`n = aˣ · bʸ · cᶻ ⇒ pozitif bölen sayısı = (x + 1)(y + 1)(z + 1)`\n\n360 = 2³ · 3² · 5 için (3 + 1)(2 + 1)(1 + 1) = 24 pozitif bölen vardır."
    },
    {
      "h": "Negatif bölenler ve tam kareler",
      "body": "12'nin pozitif bölenleri 1, 2, 3, 4, 6, 12'dir. −3 · (−4) = 12 olduğundan −1, −2, −3, −4, −6, −12 de 12'yi böler. Her pozitif bölenin bir negatif eşi olduğundan **tam sayı bölen sayısı, pozitif bölen sayısının iki katıdır**: 12 için 12 tam sayı bölen.\n\n- Asal bölen sayısı, farklı asal çarpan sayısıdır: 360'ın 3 asal böleni (2, 3, 5) vardır.\n- Asal olmayan pozitif bölen sayısı: 24 − 3 = 21 (1 de bu sayıya dahildir).\n\n**Tam kareler:** Bölenler (d, n/d) biçiminde eşleşir. 36 için (1, 36), (2, 18), (3, 12), (4, 9) eşleşir; 6 ise kendisiyle eşleşir. Bu yüzden **bir sayı tam kare ise pozitif bölen sayısı tektir**, tam kare değilse çifttir. Asal çarpanlarla da görülür: Tam karede bütün üsler çifttir, bu yüzden her (x + 1) çarpanı tektir."
    },
    {
      "h": "Bağlamlar: dikdörtgen düzenler ve şifreleme",
      "body": "**Sandalye düzeni:** 72 sandalye eşit sayıda sıralara dizilecekse sıra sayısı 72'nin bir pozitif bölenidir. 72 = 2³ · 3² olduğundan 4 · 3 = 12 farklı düzen vardır.\n\n**Karo ile dikdörtgen:** 36 kare karonun tamamıyla dolu bir dikdörtgen oluşturmak, 36'yı iki çarpana ayırmaktır: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6. Döndürmeyle elde edilen aynı sayılırsa 5 farklı dikdörtgen olur.\n\n**Kriptoloji:** İki büyük asal sayıyı çarpmak bilgisayar için kolaydır; ama yüzlerce basamaklı bir çarpımdan bu asalları geri bulmak en hızlı bilgisayarlarla bile çok uzun sürer. İnternet üzerindeki pek çok şifreleme sistemi, asal çarpanlara ayırmanın bu zorluğuna dayanır."
    }
  ],
  "keyPoints": [
    "Asal: 1'den büyük, yalnız 1'e ve kendisine bölünen doğal sayı; 1 asal değildir.",
    "2 tek çift asaldır.",
    "Asallığı sınamak için √n'e kadar olan asallara bölmek yeter.",
    "1'den büyük her doğal sayı asal çarpanlarına tek türlü ayrılır.",
    "n = aˣ · bʸ · cᶻ ⇒ pozitif bölen sayısı (x + 1)(y + 1)(z + 1).",
    "Tam sayı bölen sayısı = 2 · pozitif bölen sayısı.",
    "Tam karelerin pozitif bölen sayısı tektir.",
    "n karo ile dikdörtgen sayısı, n'nin bölen çiftlerinin sayısıdır."
  ],
  "pitfalls": [
    "1'i asal saymak.",
    "Bölen sayısında üslerin kendisini çarpmak; birer fazlası çarpılır.",
    "Tam sayı bölen istendiğinde negatif bölenleri unutmak.",
    "Asal olmayan bölenleri sayarken 1'i dışarıda bırakmak.",
    "Dikdörtgen sayısında 4 × 9 ile 9 × 4'ü iki kez saymak."
  ],
  "examples": [
    {
      "q": "360 sayısının pozitif bölen, tam sayı bölen ve asal olmayan pozitif bölen sayılarını bulunuz.",
      "a": "360 = 2³ · 3² · 5\n\n- Pozitif bölen: (3 + 1)(2 + 1)(1 + 1) = 24\n- Tam sayı bölen: 2 · 24 = 48\n- Asal bölenler 2, 3, 5 olduğundan asal olmayan pozitif bölen: 24 − 3 = 21"
    },
    {
      "q": "2ⁿ · 3² sayısının 15 pozitif böleni olduğuna göre n kaçtır?",
      "a": "Bölen sayısı (n + 1)(2 + 1) = 3(n + 1)'dir.\n\n`3(n + 1) = 15 ⇒ n + 1 = 5 ⇒ n = 4`\n\nKontrol: 2⁴ · 3² = 144 ve 5 · 3 = 15 bölen. 144 bir tam karedir; bölen sayısının tek çıkması da bunu doğrular."
    },
    {
      "q": "36 eş kare karonun tamamı kullanılarak boşluksuz kaç farklı dikdörtgen oluşturulabilir? (Döndürülerek elde edilenler aynı sayılır.)",
      "a": "Dikdörtgenin kenarları, çarpımı 36 olan iki doğal sayıdır. 36'nın 9 pozitif böleni (d, 36/d) çiftleri hâlinde eşleşir:\n\n1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6\n\n5 farklı dikdörtgen olur. 6 × 6 bir karedir; kare de bir dikdörtgendir."
    }
  ],
  "quiz": [
    {
      "q": "Bir konferans salonuna 72 sandalye, her sırada eşit sayıda sandalye olacak biçimde dizilecektir. Sıra sayısı en az 2 ve her sıradaki sandalye sayısı en az 2 olacağına göre kaç farklı düzen oluşturulabilir?",
      "choices": [
        "12",
        "11",
        "10",
        "9",
        "8"
      ],
      "answer": 2,
      "why": "Sıra sayısı 72'nin bir pozitif bölenidir. 72 = 2³ · 3² olduğundan (3 + 1)(2 + 1) = 12 bölen vardır. Sıra sayısı 1 (her sırada 72) ve 72 (her sırada 1) koşulları bozar; 12 − 2 = 10 düzen kalır."
    },
    {
      "q": "180 sayısının kaç tane tam sayı böleni vardır?",
      "choices": [
        "18",
        "15",
        "20",
        "30",
        "36"
      ],
      "answer": 4,
      "why": "180 = 2² · 3² · 5 olduğundan pozitif bölen sayısı (2 + 1)(2 + 1)(1 + 1) = 18'dir. Her pozitif bölenin negatif eşi de 180'i böler: 2 · 18 = 36. 18, yalnızca pozitif bölenleri sayan cevaptır."
    },
    {
      "q": "Bir sanatçı 48 eş kare karonun tamamını kullanarak boşluksuz, dikdörtgen biçimli bir pano yapacaktır. Döndürülerek elde edilenler aynı sayılırsa kaç farklı pano yapılabilir?",
      "choices": [
        "10",
        "5",
        "6",
        "4",
        "8"
      ],
      "answer": 1,
      "why": "48 = 2⁴ · 3 olduğundan (4 + 1)(1 + 1) = 10 pozitif bölen vardır. Bölenler (d, 48/d) çiftleri hâlinde eşleşir: 1 × 48, 2 × 24, 3 × 16, 4 × 12, 6 × 8. 48 tam kare olmadığı için 10 / 2 = 5 pano olur."
    },
    {
      "q": "Bir okulda 1'den 100'e kadar numaralı 100 kapalı dolap ve 100 öğrenci vardır. 1. öğrenci bütün dolapları açar; 2. öğrenci 2'nin katı numaralı dolapların durumunu değiştirir (açıksa kapatır, kapalıysa açar); 3. öğrenci 3'ün katı numaralı dolaplarınkini değiştirir ve bu, 100. öğrenciye kadar sürer. Sonunda kaç dolap açık kalır?",
      "choices": [
        "1",
        "50",
        "25",
        "10",
        "9"
      ],
      "answer": 3,
      "why": "Bir dolabın durumu, numarasının her pozitif böleni için bir kez değişir. Tek sayıda değişen dolap açık kalır; bu, pozitif bölen sayısı tek olan sayılardır, yani tam kareler. 100'e kadar 1, 4, 9, …, 100 olmak üzere 10 tam kare vardır."
    },
    {
      "q": "Pozitif bölen sayısı 12 olan en küçük doğal sayı kaçtır?",
      "choices": [
        "60",
        "48",
        "72",
        "84",
        "96"
      ],
      "answer": 0,
      "why": "12 = 12, 6 · 2, 4 · 3 ya da 3 · 2 · 2 biçiminde yazılır. Bunlara karşılık gelen en küçük sayılar 2¹¹, 2⁵ · 3 = 96, 2³ · 3² = 72 ve 2² · 3 · 5 = 60'tır. En küçüğü 60'tır. 48 = 2⁴ · 3'ün ise 10 böleni vardır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Asal Çarpanlar ve Bölenler",
      "subtitle": "Sayıların yapı taşları",
      "say": "Merhaba! Bu derste asal sayıları, bir sayıyı asal çarpanlarına ayırmayı ve bir sayının kaç böleni olduğunu bulmayı öğreneceğiz. Sandalye düzenlerinden internet şifrelemesine kadar asal sayıların nerelerde karşımıza çıktığını da göreceğiz."
    },
    {
      "type": "bullets",
      "title": "Asal mı?",
      "items": [
        "Yalnız 1'e ve kendisine bölünür",
        "1 asal değildir",
        "2 tek çift asaldır",
        "√n'e kadar olan asallara böl"
      ],
      "say": "Asal sayı, birden büyük olup yalnızca bire ve kendisine bölünen sayıdır. Birin yalnızca bir böleni olduğu için asal değildir. Bir sayının asal olup olmadığını anlamak için karekökü kadar olan asallara bölmek yeter."
    },
    {
      "type": "steps",
      "title": "360'ı ayıralım",
      "items": [
        "360 → 180 → 90 → 45",
        "45 → 15 → 5 → 1",
        "Bölenler: 2, 2, 2, 3, 3, 5",
        "360 = 2³ · 3² · 5"
      ],
      "say": "Üç yüz altmışı en küçük asaldan başlayarak bölelim. Üç kez ikiye, iki kez üçe ve bir kez beşe bölünür. Sonuç iki üssü üç, çarpı üç kare, çarpı beştir. Hangi yolu seçersen seç bu yazılış tektir."
    },
    {
      "type": "formula",
      "title": "Bölen sayısı",
      "formula": "n = aˣ · bʸ · cᶻ ⇒ (x + 1)(y + 1)(z + 1)",
      "note": "360 için 4 · 3 · 2 = 24",
      "say": "Her bölen, asal çarpanlardan sıfırdan üsse kadar istediğimiz kadarını seçerek oluşur. Bu yüzden her üssün bir fazlası bir seçenek sayısıdır ve bunlar çarpılır. Üç yüz altmışın yirmi dört pozitif böleni vardır."
    },
    {
      "type": "compare",
      "title": "Tam kare mi?",
      "left": {
        "label": "Tam kare",
        "items": [
          "36: 9 bölen",
          "Bölen sayısı tek",
          "Bütün üsler çift"
        ]
      },
      "right": {
        "label": "Tam kare değil",
        "items": [
          "48: 10 bölen",
          "Bölen sayısı çift",
          "En az bir üs tek"
        ]
      },
      "say": "Bölenler ikişer ikişer eşleşir; bir ile otuz altı, iki ile on sekiz gibi. Tam karelerde karekök kendisiyle eşleştiği için bölen sayısı tek olur. Tam kare olmayan sayılarda ise bütün bölenler çift oluşturur."
    },
    {
      "type": "example",
      "title": "Sandalye düzeni",
      "q": "72 sandalye, en az 2 sıra ve sırada en az 2 sandalye: kaç düzen?",
      "a": "72 = 2³ · 3² ⇒ 12 bölen; 12 − 2 = 10",
      "say": "Sıra sayısı yetmiş ikinin bir bölenidir ve yetmiş ikinin on iki böleni vardır. Bir sıra ile yetmiş iki sıra koşulları bozduğu için bu ikisini çıkarırız. Geriye on farklı düzen kalır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "1 asal değildir",
        "Asal çarpanlara ayrılış tektir",
        "Bölen sayısı: üslerin bir fazlasının çarpımı",
        "Tam kare ⇔ tek sayıda bölen"
      ],
      "say": "Özetleyelim: Bir asal değildir ve her sayı asal çarpanlarına tek türlü ayrılır. Pozitif bölen sayısı, üslerin birer fazlasının çarpımıdır; tam sayı bölenler bunun iki katıdır. Tam karelerin bölen sayısı tektir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t3",
  "id": "mat-asal-ebob-ekok",
  "title": "EBOB ve EKOK",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Ortak bölenleri ve ortak katları listeleyerek EBOB ve EKOK kavramlarına ulaşmayı, bunları asal çarpanlarla bulmayı, EBOB · EKOK = a · b ilişkisini, aralarında asal sayıları ve fayans, çit, kaldırım taşı gibi en çok dört sayılı kesme, paylaştırma ve buluşma problemlerini öğreneceksin.",
  "goals": [
    "Ortak bölen ve ortak katları listeleyerek EBOB ve EKOK'a dair önermeler kurar.",
    "EBOB ve EKOK'u asal çarpanlarla bulur; listeleme, çarpan ağacı ve cebirsel gösterimi karşılaştırır.",
    "İki sayı için EBOB · EKOK = a · b ilişkisini gerekçelendirir ve kullanır.",
    "Bir problemin EBOB mu, EKOK mu gerektirdiğine karar verir; kapalı ve açık hatlarda direk sayısını doğru hesaplar."
  ],
  "outcomes": [
    {
      "code": "MAT.10.3.2",
      "text": "Birden çok doğal sayının ortak bölenleriyle bunların en büyüğü ve ortak katlarıyla bunların en küçüğü arasındaki ilişkilere dair muhakeme yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Listeleyerek keşfet",
      "body": "12 ve 18'in pozitif bölenlerini ve katlarını yazalım:\n\n- 12'nin bölenleri: 1, 2, 3, 4, 6, 12; 18'in bölenleri: 1, 2, 3, 6, 9, 18\n- Ortak bölenler: 1, 2, 3, 6. En büyüğü 6'dır: **EBOB(12, 18) = 6**.\n- 12'nin katları: 12, 24, 36, 48, 60, 72, …; 18'in katları: 18, 36, 54, 72, …\n- Ortak katlar: 36, 72, 108, … En küçüğü 36'dır: **EKOK(12, 18) = 36**.\n\nListeden çıkan önermeler:\n\n- Ortak bölenlerin en küçüğü her zaman 1'dir; en büyüğü vardır.\n- Pozitif ortak katların en küçüğü vardır; en büyüğü yoktur, çünkü her ortak katın iki katı da ortak kattır.\n- EBOB ≤ sayılar ≤ EKOK: 6 ≤ 12, 18 ≤ 36.\n\n1'den başka pozitif ortak böleni olmayan sayılara **aralarında asal** denir. 8 ve 15 aralarında asaldır: EBOB(8, 15) = 1 ve EKOK(8, 15) = 8 · 15 = 120."
    },
    {
      "h": "Asal çarpanlarla",
      "body": "Sayıları asal çarpanlarına ayır:\n\n- **EBOB:** Ortak asalların **küçük** üslüleri çarpılır.\n- **EKOK:** Bütün asalların **büyük** üslüleri çarpılır.\n\n72 = 2³ · 3² ve 60 = 2² · 3 · 5 için EBOB = 2² · 3 = 12 ve EKOK = 2³ · 3² · 5 = 360'tır.\n\nAynı yöntem en çok dört sayı için de işler: 6, 8, 12 ve 15 için 6 = 2 · 3, 8 = 2³, 12 = 2² · 3, 15 = 3 · 5 olduğundan EKOK = 2³ · 3 · 5 = 120, EBOB = 1'dir.\n\n**Yöntemleri karşılaştır:** Listeleme küçük sayılarda sezgiseldir ama büyük sayılarda uzar ve hata yapmaya açıktır. Asal çarpan ağacı büyük sayılarda hızlıdır. Cebirsel gösterim ise bir ilişkinin her sayı için doğru olduğunu kanıtlamaya yarar."
    },
    {
      "h": "EBOB · EKOK = a · b",
      "body": "72 ve 60 için 12 · 360 = 4320 = 72 · 60'tır. Bu bir rastlantı değildir.\n\n**Gerekçe:** EBOB(a, b) = d olsun. a = d · m ve b = d · n yazılır; m ile n aralarında asaldır. Bu durumda EKOK = d · m · n olur ve\n\n`EBOB · EKOK = d · (d · m · n) = (d · m)(d · n) = a · b`\n\nBu ilişki yalnızca **iki sayı** için geçerlidir. 2, 4 ve 8 için EBOB · EKOK = 2 · 8 = 16 iken çarpım 64'tür.\n\nCebirsel gösterim, problemleri de kolaylaştırır: EBOB'u 6 olan iki sayı 6m ve 6n biçimindedir (m, n aralarında asal)."
    },
    {
      "h": "EBOB mu, EKOK mu?",
      "body": "| durum | araç |\n| --- | --- |\n| Bir bütünü eş ve olabildiğince büyük parçalara bölmek | EBOB |\n| En az sayıda kare fayans, en büyük kare parça | EBOB |\n| Farklı aralıklarla tekrar eden olayların yeniden buluşması | EKOK |\n| Küçük parçaları yan yana koyup en küçük kare oluşturmak | EKOK |\n\nKısaca: **Büyükten küçüğe bölüyorsan EBOB, küçükten büyüğe biriktiriyorsan EKOK.**\n\n**Aynı kalan:** 6, 8 ve 10'a bölündüğünde hep 5 kalanını veren sayılar, EKOK(6, 8, 10) = 120 olduğundan 120k + 5 biçimindedir. En küçük üç basamaklı olanı 125'tir.\n\n**Kalan ile bölen arasındaki fark sabitse:** 4'e bölümünden kalan 3, 5'e bölümünden kalan 4 olan bir n için n + 1 hem 4'e hem 5'e bölünür; n = 20k − 1 olur."
    },
    {
      "h": "Bağlamlar: fayans, çit ve kaldırım taşı",
      "body": "**Fayans:** 240 cm × 180 cm'lik bir zemine en az sayıda eş kare fayans döşenecek. Fayans kenarı EBOB(240, 180) = 60 cm olur; (240 / 60) · (180 / 60) = 4 · 3 = 12 fayans gerekir. Fayans sayısı azaldıkça işçilik maliyeti de azalır.\n\n**Çit:** 84 m × 60 m'lik bir bahçenin etrafına, köşelere de gelecek biçimde eşit aralıklı en az sayıda direk dikilecek. Aralık EBOB(84, 60) = 12 m'dir. Çevre 288 m olduğundan **kapalı hatta** direk sayısı aralık sayısına eşittir: 288 / 12 = 24 direk. Yalnızca 60 m'lik bir kenar gibi **açık bir hatta** ise iki uç da sayılır: 60 / 12 + 1 = 6 direk.\n\n**Kaldırım taşı:** Bir yolun bir yanında her 4. taş, karşı yanında her 6. taş boyanıyor. Karşılıklı iki taşın da boyalı olduğu yerler EKOK(4, 6) = 12'nin katlarıdır."
    }
  ],
  "keyPoints": [
    "Ortak bölenlerin en küçüğü 1'dir; ortak katların en büyüğü yoktur.",
    "EBOB ≤ sayılar ≤ EKOK.",
    "Aralarında asal sayılarda EBOB = 1, EKOK = çarpım.",
    "EBOB: ortak asalların küçük üslüleri; EKOK: bütün asalların büyük üslüleri.",
    "İki sayı için EBOB · EKOK = a · b; üç sayıda geçerli değildir.",
    "Bölüyorsan EBOB, buluşturuyorsan EKOK.",
    "Aynı kalan r ise sayı EKOK · k + r biçimindedir.",
    "Kapalı hatta direk sayısı = aralık sayısı; açık hatta bir fazlası."
  ],
  "pitfalls": [
    "Kapalı çevrede direk sayısını aralık sayısının bir fazlası almak.",
    "EBOB · EKOK = çarpım ilişkisini üç sayıya uygulamak.",
    "Fayans sorusunda fayansın kenarını fayans sayısı sanmak.",
    "Buluşma sorusunda EKOK yerine sayıların çarpımını almak.",
    "EKOK'ta yalnız ortak asalları almak; bütün asallar alınmalı."
  ],
  "examples": [
    {
      "q": "6, 8 ve 10'a bölündüğünde her seferinde 5 kalanını veren en küçük üç basamaklı doğal sayı kaçtır?",
      "a": "Sayı n ise n − 5 üç sayıya da tam bölünür; yani n − 5, EKOK(6, 8, 10)'un katıdır.\n\n6 = 2 · 3, 8 = 2³, 10 = 2 · 5 ⇒ EKOK = 2³ · 3 · 5 = 120.\n\nn = 120k + 5. k = 1 için n = 125 üç basamaklıdır ve en küçüğüdür."
    },
    {
      "q": "Bir laboratuvarda dört cihaz sırasıyla 6, 8, 12 ve 15 dakikada bir ölçüm yapıyor. Dördü birlikte saat 09.00'da ölçüm yaptığına göre yeniden birlikte ölçüm yapacakları ilk saat kaçtır?",
      "a": "Tekrar eden olayların buluşması EKOK ile bulunur.\n\nEKOK(6, 8, 12, 15) = 2³ · 3 · 5 = 120 dakika = 2 saat.\n\nCihazlar yeniden saat 11.00'de birlikte ölçüm yapar."
    },
    {
      "q": "Bir yolun iki yanında karşılıklı dizilmiş, 1'den 60'a kadar numaralı kaldırım taşları vardır. Bir yanda numarası 4'ün katı olan, karşı yanda numarası 6'nın katı olan taşlar boyanıyor. Karşılıklı iki taşın da boyalı olduğu kaç numara vardır?",
      "a": "**Listeleme:** 4'ün katları 4, 8, 12, …, 60; 6'nın katları 6, 12, 18, …, 60. Ortak olanlar 12, 24, 36, 48, 60: 5 numara.\n\n**Cebirsel gösterim:** Numara hem 4'ün hem 6'nın katı ise EKOK(4, 6) = 12'nin katıdır: 12k ≤ 60 ⇒ k = 1, …, 5.\n\nListeleme sonucu gösterir; cebirsel gösterim ise 600 taş olsa bile hemen 50 cevabını verir."
    }
  ],
  "quiz": [
    {
      "q": "Bir marangoz 150 cm × 90 cm boyutlarındaki dikdörtgen bir tahtayı, hiç artık kalmayacak biçimde birbirine eş ve olabildiğince büyük kare parçalara kesecektir. Kaç kare parça elde edilir?",
      "choices": [
        "9",
        "15",
        "10",
        "12",
        "18"
      ],
      "answer": 1,
      "why": "Karenin kenarı EBOB(150, 90)'dır. 150 = 2 · 3 · 5², 90 = 2 · 3² · 5 ⇒ EBOB = 2 · 3 · 5 = 30 cm. Parça sayısı (150 / 30) · (90 / 30) = 5 · 3 = 15."
    },
    {
      "q": "İki doğal sayının EBOB'u 6, EKOK'u 90'dır. Bu iki sayının toplamı en az kaçtır?",
      "choices": [
        "48",
        "24",
        "30",
        "36",
        "96"
      ],
      "answer": 0,
      "why": "Sayılar 6m ve 6n (m, n aralarında asal) biçimindedir. EKOK = 6mn = 90 ⇒ mn = 15. Aralarında asal çiftler (1, 15) ve (3, 5)'tir. Sayılar 6 ve 90 (toplam 96) ya da 18 ve 30 (toplam 48) olur. En küçük toplam 48'dir. Kontrol: 18 · 30 = 540 = 6 · 90."
    },
    {
      "q": "48 m × 36 m boyutlarındaki dikdörtgen bir bahçenin etrafına, her köşede bir direk olacak biçimde eşit aralıklarla direk dikilecektir. En az kaç direk gerekir?",
      "choices": [
        "12",
        "15",
        "14",
        "16",
        "168"
      ],
      "answer": 2,
      "why": "Köşelere de direk geleceği için aralık her iki kenarı tam bölmelidir; en az direk için aralık EBOB(48, 36) = 12 m olur. Çevre 2 · (48 + 36) = 168 m'dir. Kapalı hatta direk sayısı aralık sayısına eşittir: 168 / 12 = 14. Açık hat gibi bir fazlasını alan 15 bulur."
    },
    {
      "q": "Bir yolun iki yanında karşılıklı dizilmiş, 1'den 200'e kadar numaralı kaldırım taşları vardır. Bir yanda numarası 6'nın katı olan, karşı yanda numarası 8'in katı olan taşlar boyanacaktır. Karşılıklı iki taşın da boyandığı kaç numara vardır?",
      "choices": [
        "33",
        "25",
        "4",
        "58",
        "8"
      ],
      "answer": 4,
      "why": "Numara hem 6'nın hem 8'in katı olmalıdır, yani EKOK(6, 8) = 24'ün katıdır: 24, 48, …, 192. 24k ≤ 200 ⇒ k ≤ 8, yani 8 numara. EKOK yerine 6 · 8 = 48 kullanan 4 bulur."
    },
    {
      "q": "4,2 m × 3 m boyutlarındaki bir odanın zemini, kesilmeden ve boşluk kalmadan eş kare fayanslarla kaplanacaktır. İşçilik maliyetini azaltmak için en az sayıda fayans kullanılırsa kaç fayans gerekir?",
      "choices": [
        "70",
        "20",
        "60",
        "35",
        "42"
      ],
      "answer": 3,
      "why": "Ölçüleri santimetreye çevir: 420 cm ve 300 cm. Fayans kenarı EBOB(420, 300) = 60 cm'dir. Fayans sayısı (420 / 60) · (300 / 60) = 7 · 5 = 35. 60 fayansın kenarıdır, fayans sayısı değildir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "EBOB ve EKOK",
      "subtitle": "Bölmek mi, buluşmak mı?",
      "say": "Merhaba! Bu derste ortak bölenlerin en büyüğünü ve ortak katların en küçüğünü bulmayı öğreneceğiz. Fayans döşeme, bahçeye çit çekme ve kaldırım taşı boyama gibi problemlerde hangisini kullanacağımıza nasıl karar vereceğimizi göreceğiz."
    },
    {
      "type": "bullets",
      "title": "Listeden önermeler",
      "items": [
        "Ortak bölenlerin en küçüğü 1",
        "Ortak katların en büyüğü yok",
        "EBOB ≤ sayılar ≤ EKOK",
        "Aralarında asal ⇒ EBOB = 1"
      ],
      "say": "On iki ile on sekizin ortak bölenlerini listelersek en küçüğünün her zaman bir olduğunu görürüz. Ortak katların ise en büyüğü yoktur, çünkü bir ortak katın iki katı da ortak kattır. EBOB sayılardan büyük olamaz, EKOK da küçük olamaz."
    },
    {
      "type": "compare",
      "title": "Asal çarpanlarla",
      "left": {
        "label": "EBOB",
        "items": [
          "Ortak asallar",
          "Küçük üsler",
          "72 ve 60: 2² · 3 = 12"
        ]
      },
      "right": {
        "label": "EKOK",
        "items": [
          "Bütün asallar",
          "Büyük üsler",
          "72 ve 60: 2³ · 3² · 5 = 360"
        ]
      },
      "say": "EBOB için yalnızca ortak asal çarpanları küçük üsleriyle alırız. EKOK için ise bütün asal çarpanları büyük üsleriyle alırız. Yetmiş iki ile altmışın EBOB'u on iki, EKOK'u üç yüz altmıştır."
    },
    {
      "type": "formula",
      "title": "İki sayı için",
      "formula": "EBOB · EKOK = a · b",
      "note": "Üç sayıda geçerli değil: 2, 4, 8",
      "say": "İki sayının EBOB'u ile EKOK'unun çarpımı, sayıların çarpımına eşittir. On iki çarpı üç yüz altmış, yetmiş iki çarpı altmışı verir. Ama bu ilişki üç sayı için geçerli değildir; iki, dört ve sekiz bunu gösterir."
    },
    {
      "type": "compare",
      "title": "Hangisi?",
      "left": {
        "label": "EBOB",
        "items": [
          "Eş parçalara kesmek",
          "En az fayans",
          "Eşit aralıklı direk"
        ]
      },
      "right": {
        "label": "EKOK",
        "items": [
          "Yeniden buluşma",
          "Aynı kalan",
          "Karşılıklı boyalı taşlar"
        ]
      },
      "say": "Büyük bir bütünü eş parçalara bölüyorsan EBOB kullanırsın; fayans ve çit soruları böyledir. Farklı aralıklarla tekrar eden olayların ne zaman yeniden buluşacağını soruyorsan EKOK kullanırsın."
    },
    {
      "type": "example",
      "title": "Bahçeye direk",
      "q": "48 m × 36 m bahçe, köşelerde direk: en az kaç direk?",
      "a": "Aralık 12 m, çevre 168 m ⇒ 14 direk",
      "say": "Köşelere direk geleceği için aralık iki kenarı da bölmeli; en büyük aralık on iki metredir. Çevre yüz altmış sekiz metre olduğundan on dört aralık oluşur. Kapalı bir hatta direk sayısı aralık sayısına eşittir, yani on dört direk gerekir."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "EBOB küçük üs, EKOK büyük üs",
        "EBOB · EKOK = a · b (iki sayı)",
        "Bölüyorsan EBOB, buluşturuyorsan EKOK",
        "Kapalı hatta direk = aralık"
      ],
      "say": "Özetleyelim: EBOB'da ortak asalların küçük üslerini, EKOK'ta bütün asalların büyük üslerini al. İki sayı için EBOB çarpı EKOK sayıların çarpımıdır. Bölüyorsan EBOB, buluşturuyorsan EKOK kullan ve kapalı çevrede direk sayısına dikkat et. Şimdi mini teste geç!"
    }
  ]
});

