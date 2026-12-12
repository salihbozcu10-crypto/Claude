/* mat-veri.js — Maarif öğretim programına göre düzenlendi (kaynak: tymm.meb.gov.tr). Ünite = resmî tema/ünite; outcomes = resmî öğrenme çıktıları. */
TYT.unit({"subject":"matematik","id":"mat-9-t5","order":102,"title":"Algoritma ve Bilişim","grade":9,"maarif":"Matematik 9. sınıf · 5. Tema: Algoritma ve Bilişim"});
TYT.unit({"subject":"matematik","id":"mat-9-t6","order":103,"title":"İstatistiksel Araştırma Süreci","grade":9,"maarif":"Matematik 9. sınıf · 6. Tema: İstatistiksel Araştırma Süreci"});
TYT.unit({"subject":"matematik","id":"mat-9-t7","order":104,"title":"Veriden Olasılığa","grade":9,"maarif":"Matematik 9. sınıf · 7. Tema: Veriden Olasılığa"});
TYT.unit({"subject":"matematik","id":"mat-10-t2","order":105,"title":"İstatistiksel Araştırma Süreci","grade":10,"maarif":"Matematik 10. sınıf · 2. Tema: İstatistiksel Araştırma Süreci"});
TYT.unit({"subject":"matematik","id":"mat-10-t5","order":108,"title":"Sayma, Algoritma ve Bilişim","grade":10,"maarif":"Matematik 10. sınıf · 5. Tema: Sayma, Algoritma ve Bilişim"});
TYT.unit({"subject":"matematik","id":"mat-10-t7","order":109,"title":"Veriden Olasılığa","grade":10,"maarif":"Matematik 10. sınıf · 7. Tema: Veriden Olasılığa"});

TYT.topic({
  "unit": "mat-9-t5",
  "id": "mat-algoritma-akis-semasi",
  "title": "Algoritma ve Akış Şemaları",
  "minutes": 40,
  "level": 2,
  "freq": 2,
  "summary": "Algoritmanın özelliklerini, akış şeması sembollerini, karar ve döngü yapılarını ve bir algoritmanın çıktısını adım adım iz sürerek bulmayı öğreneceksin.",
  "goals": [
    "Bir problemin çözümü için sıralı, açık ve sonlu adımlardan oluşan bir algoritma tasarlar.",
    "Akış şemasındaki sembolleri ve atama ifadelerini yorumlar.",
    "Karar ve döngü yapılarında mantık bağlaçlarının rolünü çözümler.",
    "Değişken tablosu tutarak algoritmanın çıktısını ve döngü sayısını hesaplar."
  ],
  "outcomes": [
    {
      "code": "MAT.9.5.1",
      "text": "Algoritma temelli yaklaşımlarla problem çözebilme"
    },
    {
      "code": "MAT.9.5.2",
      "text": "Algoritmik yapılar içerisindeki mantık bağlaçlarını ve niceleyicileri çözümleyebilme"
    },
    {
      "code": "MAT.9.5.3",
      "text": "Mantık bağlaçları ve niceleyicilerin algoritmalarda kullanımına yönelik edindiği deneyimi farklı matematiksel görev ve problemlere yansıtabilme"
    }
  ],
  "sections": [
    {
      "h": "Algoritma nedir?",
      "body": "**Algoritma**, bir problemi çözmek ya da bir işi yapmak için izlenecek adımların sıralı ve açık bir listesidir. Navigasyon uygulamasının rota bulması, bir bankamatikten para çekme işlemi ya da bir yemek tarifi birer algoritmadır.\n\nİyi bir algoritmanın özellikleri:\n\n- **Başlangıcı ve bitişi** bellidir.\n- Her adım **açık ve tek anlamlıdır**; \"biraz tuz ekle\" gibi belirsiz adım içermez.\n- **Sonlu** sayıda adımda biter.\n- Genellikle bir **girdi** alır ve bir **çıktı** üretir.\n- Adımların **sırası** önemlidir; sıra değişirse sonuç da değişebilir.\n\nAlgoritmalar üç biçimde ifade edilir: numaralı sözel adımlar, programlama diline yakın **sözde kod** ve görsel **akış şeması**. Aynı problem için birden fazla doğru algoritma yazılabilir; daha az adımla sonuca ulaşan algoritma daha verimlidir."
    },
    {
      "h": "Akış şeması ve atama",
      "body": "Akış şemasında her şeklin bir anlamı vardır:\n\n| Şekil | Anlamı |\n| --- | --- |\n| Elips (oval) | Başla / Bitir |\n| Paralelkenar | Girdi ya da çıktı (oku, yaz) |\n| Dikdörtgen | İşlem, atama |\n| Eşkenar dörtgen | Karar (koşul sorgusu) |\n| Ok | Akışın yönü |\n\nKarar kutusundan iki yol çıkar: Koşul doğruysa \"Evet\", yanlışsa \"Hayır\" yolu izlenir.\n\nAlgoritmada `S ← S + i` (bazı kaynaklarda S = S + i) yazımı bir **atamadır**: \"S'nin eski değerine i'yi ekle, sonucu yeniden S'ye yaz\" demektir. Bunu matematikteki eşitlikle karıştırma; S = S + i bir denklem olsaydı i = 0 olurdu. Atamada önce sağ taraf hesaplanır, sonra sonuç soldaki değişkene yazılır."
    },
    {
      "h": "Karar ve döngü yapıları",
      "body": "**Karar yapısı** \"Eğer koşul doğruysa şunu yap, değilse bunu yap\" biçimindedir. Koşullar mantık bağlaçlarıyla birleşebilir: \"x > 0 **ve** x çift ise\" koşulu yalnızca iki şart birden sağlanınca doğrudur; **veya** ile kurulan koşul için şartlardan birinin sağlanması yeter.\n\n**Döngü yapısı** bir adım grubunu tekrar ettirir. Döngülerde üç tür değişken sık görülür:\n\n- **Sayaç:** `i ← i + 1` (kaç tur döndüğünü sayar)\n- **Toplayıcı:** `T ← T + x` (başlangıç değeri 0)\n- **Çarpıcı:** `Ç ← Ç · x` (başlangıç değeri 1)\n\nDöngüden çıkış koşulu hiç sağlanamıyorsa algoritma bitmez; buna **sonsuz döngü** denir ve algoritmanın sonlu olma özelliğini bozar."
    },
    {
      "h": "Çıktıyı bulma: iz sürme",
      "body": "Bir algoritmanın çıktısını bulmanın en güvenli yolu, her turda değişkenlerin değerini bir tabloya yazmaktır. Şu algoritmayı inceleyelim:\n\n1. Başla.\n2. S ← 0, i ← 1\n3. S ← S + i\n4. i ← i + 2\n5. i ≤ 9 ise 3. adıma dön.\n6. S'yi yaz ve bitir.\n\n| Tur | S | i |\n| --- | --- | --- |\n| 1 | 1 | 3 |\n| 2 | 4 | 5 |\n| 3 | 9 | 7 |\n| 4 | 16 | 9 |\n| 5 | 25 | 11 |\n\nBeşinci turdan sonra i = 11 olduğu için koşul bozulur ve çıktı **25** olur. Algoritma ilk beş tek sayıyı toplamıştır: 1 + 3 + 5 + 7 + 9 = 25.\n\n> TYT'de nasıl sorulur? Akış şeması metinle ya da şekille verilir; senden çıktıyı, döngünün kaç kez çalıştığını ya da istenen çıktıyı veren girdiyi bulman istenir. Koşul kontrolünün işlemden önce mi sonra mı yapıldığına dikkat et."
    }
  ],
  "keyPoints": [
    "Algoritma; başlangıcı ve bitişi belli, açık, sıralı ve sonlu adımlardan oluşur.",
    "Akış şeması: oval başla/bitir, paralelkenar girdi/çıktı, dikdörtgen işlem, eşkenar dörtgen karar.",
    "S ← S + i bir atamadır; önce sağ taraf hesaplanır.",
    "Toplayıcının başlangıç değeri 0, çarpıcınınki 1 alınır.",
    "\"ve\" ile kurulan koşulda iki şart da, \"veya\" ile kurulanda en az biri sağlanmalıdır.",
    "Çıktı, değişken tablosu tutularak tur tur izlenir.",
    "Girdi soruluyorsa ters işlemler sondan başa doğru uygulanır."
  ],
  "pitfalls": [
    "Atama ifadesini (S = S + i) denklem gibi çözmeye çalışmak.",
    "Döngüden çıkış koşulunu her turda kontrol etmeyip bir tur fazla ya da eksik saymak.",
    "Değişkenlerin güncellenme sırasını değiştirmek; aynı adımlar farklı sırayla farklı sonuç verir.",
    "Koşul ifadelerindeki \"ve\" ile \"veya\" bağlaçlarını karıştırmak."
  ],
  "examples": [
    {
      "q": "Aşağıdaki algoritmanın çıktısını bulunuz.\n\n1. Başla.\n2. n ← 4728, T ← 0\n3. T ← T + (n'nin birler basamağı)\n4. n ← (n'nin 10'a bölümündeki bölüm)\n5. n > 0 ise 3. adıma dön.\n6. T'yi yaz ve bitir.",
      "a": "Değişkenleri tur tur izleyelim:\n\n| Tur | T | n |\n| --- | --- | --- |\n| 1 | 8 | 472 |\n| 2 | 10 | 47 |\n| 3 | 17 | 4 |\n| 4 | 21 | 0 |\n\nDördüncü turda n = 0 olduğu için döngü biter ve çıktı **21** olur. Algoritma, sayının rakamları toplamını hesaplamaktadır: 4 + 7 + 2 + 8 = 21."
    },
    {
      "q": "Aşağıdaki algoritmanın çıktısı 21 olduğuna göre girilen sayı kaçtır?\n\n1. Başla.\n2. x'i oku.\n3. x ← 3·x − 4\n4. x ← x + 10\n5. x'i yaz ve bitir.",
      "a": "Tersten gidelim. Son işlemden önce x = 21 − 10 = 11'dir.\n\n3·x − 4 = 11 ise 3·x = 15 ve x = 5 olur.\n\nGirdi **5**'tir. Kontrol: 3 · 5 − 4 = 11 ve 11 + 10 = 21."
    }
  ],
  "quiz": [
    {
      "q": "Aşağıdaki algoritma çalıştırıldığında a ve b'nin son değerleri sırasıyla ne olur?\n\n1. Başla.\n2. a ← 2, b ← 5\n3. a ← a + b\n4. b ← a − b\n5. a ← a − b\n6. a ve b'yi yaz, bitir.",
      "choices": [
        "2 ve 5",
        "7 ve 2",
        "7 ve 5",
        "5 ve 2",
        "5 ve 7"
      ],
      "answer": 3,
      "why": "Üçüncü adımda a = 7, dördüncü adımda b = 7 − 5 = 2, beşinci adımda a = 7 − 2 = 5 olur. Algoritma, geçici bir değişken kullanmadan a ile b'nin değerlerini yer değiştirmiştir."
    },
    {
      "q": "Aşağıdaki algoritmanın çıktısı kaçtır?\n\n1. Başla.\n2. n ← 100, k ← 0\n3. n ← n − 7\n4. k ← k + 1\n5. n > 0 ise 3. adıma dön.\n6. k'yi yaz, bitir.",
      "choices": [
        "14",
        "15",
        "13",
        "16",
        "12"
      ],
      "answer": 1,
      "why": "Her turda n, 7 azalır ve k, 1 artar. 14 tur sonunda n = 100 − 98 = 2 olur; 2 > 0 olduğundan döngü sürer. 15. turda n = −5 olur ve koşul bozulur. Çıktı k = 15'tir."
    },
    {
      "q": "Bir kargo şirketinin ücret algoritması şöyledir:\n\n1. Paketin ağırlığını (tam sayı, kg) w olarak oku.\n2. w ≤ 2 ise ücret ← 60; değilse ücret ← 60 + 15·(w − 2)\n3. Adres şehir dışı ise ücret ← ücret + 25\n4. Ücreti yaz.\n\nŞehir dışına gönderilecek 6 kg'lık bir paketin ücreti kaç TL'dir?",
      "choices": [
        "120",
        "135",
        "145",
        "160",
        "130"
      ],
      "answer": 2,
      "why": "w = 6 > 2 olduğundan ücret 60 + 15 · 4 = 120 TL olur. Şehir dışı koşulu sağlandığı için 25 TL eklenir: 120 + 25 = 145 TL."
    },
    {
      "q": "Bir okulun yemekhane turnikesi şu algoritmayla çalışır: \"Kart bakiyesi en az 40 TL **ve** saat 11.30 ile 14.00 arasında ise geçişe izin ver; değilse 'Geçiş yok' yaz.\" Aşağıdaki durumların hangisinde geçişe izin verilir?",
      "choices": [
        "Bakiye 45 TL, saat 12.15",
        "Bakiye 38 TL, saat 12.00",
        "Bakiye 60 TL, saat 14.20",
        "Bakiye 40 TL, saat 11.10",
        "Bakiye 25 TL, saat 13.00"
      ],
      "answer": 0,
      "why": "Ve bağlacıyla kurulan koşulda iki şart birlikte sağlanmalıdır. Yalnızca 45 TL bakiye ve 12.15 saati iki şartı da karşılar. Diğer seçeneklerde ya bakiye 40 TL'nin altındadır ya da saat aralığın dışındadır."
    },
    {
      "q": "Aşağıdaki algoritmanın çıktısı kaçtır?\n\n1. Başla.\n2. x ← 6, s ← 0\n3. x çift ise x ← x ÷ 2; tek ise x ← 3·x + 1\n4. s ← s + 1\n5. x ≠ 1 ise 3. adıma dön.\n6. s'yi yaz, bitir.",
      "choices": [
        "5",
        "6",
        "7",
        "9",
        "8"
      ],
      "answer": 4,
      "why": "x değerleri sırasıyla 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1 olur. Her geçişte s bir artar ve toplam 8 geçiş vardır. x = 1 olunca döngü biter; çıktı 8'dir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Algoritma ve Akış Şemaları",
      "subtitle": "Adım adım düşünmek",
      "say": "Merhaba! Bu derste algoritmayı, yani bir işi adım adım yapmanın tarifini konuşacağız. Akış şemasını okumayı, karar ve döngü yapılarını tanımayı ve bir algoritmanın çıktısını tablo tutarak bulmayı öğreneceğiz."
    },
    {
      "type": "bullets",
      "title": "İyi bir algoritma",
      "items": [
        "Başlangıcı ve bitişi belli",
        "Her adım açık ve tek anlamlı",
        "Sonlu sayıda adımda biter",
        "Adımların sırası önemli"
      ],
      "say": "İyi bir algoritmanın başlangıcı ve bitişi bellidir. Her adım herkesin aynı şekilde anlayacağı kadar açıktır. Algoritma sonlu sayıda adımda biter ve adımların sırası değişirse sonuç da değişebilir."
    },
    {
      "type": "compare",
      "title": "Akış şeması şekilleri",
      "left": {
        "label": "Akış",
        "items": [
          "Oval: başla ve bitir",
          "Paralelkenar: girdi ve çıktı",
          "Ok: akış yönü"
        ]
      },
      "right": {
        "label": "İşlem ve karar",
        "items": [
          "Dikdörtgen: işlem, atama",
          "Eşkenar dörtgen: karar",
          "Kararda iki yol: evet, hayır"
        ]
      },
      "say": "Akış şemasında oval şekil başlangıç ve bitişi, paralelkenar veri okuma ve yazmayı gösterir. Dikdörtgenin içinde işlem yapılır. Eşkenar dörtgen ise bir soru sorar; cevap evet ya da hayır olduğuna göre akış iki yola ayrılır."
    },
    {
      "type": "formula",
      "title": "Atama ifadesi",
      "formula": "S ← S + i",
      "note": "Önce sağ taraf hesaplanır, sonra S'ye yazılır.",
      "say": "Bu ifade bir denklem değildir. S'nin eski değerine i eklenir ve sonuç yeniden S'ye yazılır. Toplama yapan değişkene sıfırla, çarpma yapan değişkene birle başlanır."
    },
    {
      "type": "steps",
      "title": "Çıktıyı bulma",
      "items": [
        "Değişkenlerin ilk değerlerini yaz",
        "Her turda adımları sırayla uygula",
        "Yeni değerleri tabloya işle",
        "Koşulu kontrol et, bozulunca dur"
      ],
      "say": "Bir algoritmanın çıktısını bulurken önce değişkenlerin başlangıç değerlerini yazarız. Sonra her turda adımları sırasıyla uygular, yeni değerleri tabloya işleriz. Döngü koşulu bozulduğu anda durur ve istenen değeri okuruz."
    },
    {
      "type": "example",
      "title": "Tek sayıları topla",
      "q": "S ← 0, i ← 1; S ← S + i; i ← i + 2; i ≤ 9 ise tekrarla. Çıktı?",
      "a": "S: 1, 4, 9, 16, 25 → çıktı 25",
      "say": "İlk turda S bir olur, sonra dört, dokuz, on altı ve yirmi beş. Beşinci turdan sonra i on bir olduğu için koşul bozulur. Algoritma ilk beş tek sayıyı toplamış ve yirmi beş sonucunu vermiştir."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Algoritma: açık, sıralı, sonlu adımlar",
        "Eşkenar dörtgen: karar",
        "Atamada önce sağ taraf",
        "İz sürmek için tablo tut"
      ],
      "say": "Özetleyelim: Algoritma açık, sıralı ve sonlu adımlardan oluşur. Akış şemasında karar eşkenar dörtgenle gösterilir. Atamada önce sağ taraf hesaplanır. Çıktı sorularında mutlaka değişken tablosu tut. Şimdi mini teste geçelim!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t5",
  "id": "mat-rutin-olmayan-problemler",
  "title": "Rutin Olmayan Problemler ve Sayısal Mantık",
  "minutes": 45,
  "level": 3,
  "freq": 3,
  "summary": "Uzun metinli yeni nesil problemleri sadeleştirmeyi; tablo yapma, örüntü bulma, geriye doğru çalışma ve durum inceleme stratejileriyle sayısal mantık sorularını çözmeyi öğreneceksin.",
  "goals": [
    "Uzun bir problem metnindeki koşulları ayıklayıp sade bir matematiksel modele dönüştürür.",
    "Tablo yapma, örüntü bulma, geriye doğru çalışma ve durum inceleme stratejilerinden uygun olanı seçer.",
    "Koşulları sağlayan durumları sistematik olarak listeler, en büyük ya da en küçük değeri belirler.",
    "Ulaştığı sonucun tüm koşulları sağlayıp sağlamadığını sınar."
  ],
  "outcomes": [
    {
      "code": "MAT.9.5.1",
      "text": "Algoritma temelli yaklaşımlarla problem çözebilme"
    }
  ],
  "basis": "Uzun metinli sayısal mantık soruları programda ayrı çıktı değildir; MAT.9.5.1 uygulamalarındaki periyodik durumlar (nöbet tutma), arama algoritmaları (en az tartım, evet/hayır sorusu) ve sistematik liste/tablo stratejileri bağlamında işlenir. TYT'de her yıl gelir.",
  "sections": [
    {
      "h": "Rutin olmayan problem nedir?",
      "body": "Rutin olmayan problemde hazır bir formül yoktur; çözüm yolunu senin kurman gerekir. Bu sorular uzun bir metin, bir oyun kuralı, bir takvim, bir tarife ya da bir tabloyla gelir. Beceri ve bağlam temelli soru anlayışında amaç, ezberlenmiş bir kalıbı değil, problemi modelleme becerini ölçmektir.\n\nBu sorularda çoğu zaman gereğinden fazla bilgi bulunur. Metni okurken:\n\n- Koşulları maddeler hâlinde **numaralandır**.\n- Sayısal bilgileri küçük bir **tabloya** taşı.\n- Soru kökünü en sonda bir kez daha oku: En az mı, en çok mu, kaç farklı durum mu isteniyor?"
    },
    {
      "h": "Dört temel strateji",
      "body": "| Strateji | Ne zaman kullanılır? |\n| --- | --- |\n| Tablo ya da liste yapma | Az sayıda olasılık, birden çok koşul |\n| Örüntü bulma | Tekrarlayan durumlar, \"100. adımda\" soruları |\n| Geriye doğru çalışma | Son durum belli, başlangıç soruluyor |\n| Durum inceleme ve deneme | Tam sayı koşulları, en büyük ya da en küçük soruları |\n\nBunlara ek olarak **şekil çizmek** ve **daha basit bir problemi çözmek** de işe yarar: 100 kişilik bir durumu önce 3–4 kişiyle dene, kuralı gör, sonra genelle."
    },
    {
      "h": "Örüntü ve periyot",
      "body": "Döngüsel durumlarda (haftanın günleri, sırayla yanan lambalar, nöbet çizelgesi) **periyodu** bul ve bölümden kalanla çalış.\n\nÖrnek: Bugün salı. 100 gün sonra hangi gündür? Hafta 7 günlük bir döngüdür. 100 = 7 · 14 + 2 olduğundan 100 gün sonrası, 2 gün sonrasıyla aynı gündür: **perşembe**.\n\nÖrnek: Kırmızı, sarı, yeşil, mavi sırasıyla tekrar eden boncuklarda 50. boncuk hangi renktir? 50 = 4 · 12 + 2 olduğundan ikinci renk, yani **sarıdır**.\n\n> Dikkat: Kalan 0 çıkarsa döngünün **son** elemanını al. 48. boncuk mavidir."
    },
    {
      "h": "Geriye doğru çalışma",
      "body": "Son durum verilip başlangıç soruluyorsa işlemleri **ters sırada** ve **ters işlemle** uygula: Çıkarma yerine toplama, iki katına çıkarma yerine ikiye bölme yaparsın.\n\nÖrnek: Bir oyunda her turda oyuncunun puanı 2 katına çıkıyor, ardından oyuncu 10 puan kaybediyor. Üç tur sonunda 50 puanı olan oyuncunun başlangıç puanı kaçtır?\n\n- 3. turdan önce: (50 + 10) / 2 = 30\n- 2. turdan önce: (30 + 10) / 2 = 20\n- 1. turdan önce: (20 + 10) / 2 = **15**\n\nKontrol: 15 → 20 → 30 → 50. Doğru."
    },
    {
      "h": "Durum inceleme: en büyük ve en küçük",
      "body": "\"En az kaç\" ya da \"en çok kaç\" sorularında koşulları sağlayan durumları **sistematik** biçimde dene. Tam sayı, pozitiflik ve farklılık koşulları seçenekleri hızla eler.\n\nÖrnek: 5 arkadaşın yaşları birbirinden farklı pozitif tam sayılardır ve toplamı 40'tır. En büyük yaş en çok kaç olabilir? En büyüğü artırmak için diğerlerini **olabildiğince küçük** seç: 1, 2, 3, 4. En büyük yaş 40 − 10 = **30** olur.\n\nEn büyük yaş en az kaç olabilir? Bu kez değerleri birbirine **yaklaştır**. En büyük 9 olsaydı toplam en fazla 9 + 8 + 7 + 6 + 5 = 35 olurdu; bu 40'tan küçüktür. 6, 7, 8, 9, 10 dağılımı toplamı tam 40 yapar; cevap **10**'dur.\n\n> İpucu: \"En çok\" sorularında seçenekleri büyükten küçüğe, \"en az\" sorularında küçükten büyüğe denemek de güvenilir bir yoldur."
    }
  ],
  "keyPoints": [
    "Koşulları numaralandır, sayısal bilgiyi tabloya taşı, soru kökünü sonda tekrar oku.",
    "Döngüsel durumlarda periyodu bul ve kalanla çalış; kalan 0 ise döngünün son elemanı alınır.",
    "Son durumdan başlangıca giderken işlemleri ters sırada ve ters işlemle uygula.",
    "Bir değeri en büyük yapmak için diğerlerini en küçük seç.",
    "En büyük değeri en küçük yapmak için değerleri birbirine olabildiğince yakın seç.",
    "Büyük sayılı bir durumu önce küçük sayılarla dene, kuralı genelle.",
    "Bulduğun cevabı tüm koşullarda sına."
  ],
  "pitfalls": [
    "Kalan 0 çıktığında döngünün ilk elemanını almak.",
    "Geriye doğru çalışırken işlemlerin sırasını tersine çevirmeyi unutmak.",
    "\"Birbirinden farklı\" ya da \"pozitif tam sayı\" koşulunu gözden kaçırmak.",
    "Metindeki her bilgiyi kullanmak zorunda olduğunu sanmak."
  ],
  "examples": [
    {
      "q": "Bir hastanede Dr. Aksoy her 4 günde bir, Dr. Bilgin her 6 günde bir, Dr. Çelik her 9 günde bir nöbet tutuyor. Üçü 1 Mart'ta birlikte nöbet tuttuğuna göre bir sonraki ortak nöbetleri hangi tarihtedir?",
      "a": "Ortak nöbet, 4, 6 ve 9'un ortak katı olan gün aralıklarıyla tekrarlanır.\n\n`EKOK(4, 6, 9) = 36`\n\n1 Mart'tan 36 gün sonrası: Mart 31 gün çektiği için 1 Mart + 30 gün = 31 Mart, 6 gün daha = **6 Nisan**.\n\n> Takvim sorularında ayların kaç gün çektiğini, şubatın 28 ya da 29 gün olduğunu kontrol et."
    },
    {
      "q": "Bir okul kantininde tost 30 TL, ayran 15 TL'dir. Bir öğrenci en az bir tost ve en az bir ayran alarak tam 120 TL harcamıştır. Öğrencinin alışverişi kaç farklı şekilde olabilir?",
      "a": "Tost sayısı t, ayran sayısı a olsun: 30t + 15a = 120 ⇒ 2t + a = 8.\n\n| t | a |\n| --- | --- |\n| 1 | 6 |\n| 2 | 4 |\n| 3 | 2 |\n| 4 | 0 (olmaz, en az bir ayran) |\n\nKoşulları sağlayan **3 farklı** alışveriş vardır."
    }
  ],
  "quiz": [
    {
      "q": "Bugün cuma olduğuna göre 200 gün sonra haftanın hangi günüdür?",
      "choices": [
        "Salı",
        "Pazartesi",
        "Çarşamba",
        "Pazar",
        "Perşembe"
      ],
      "answer": 0,
      "why": "200 = 7 · 28 + 4. 200 gün sonrası, 4 gün sonrasıyla aynı gündür. Cumadan 4 gün sonra: cumartesi, pazar, pazartesi, salı."
    },
    {
      "q": "Bir kumbaradaki paranın her gün yarısı harcanıyor, ardından kumbaraya 20 TL ekleniyor. 3 günün sonunda kumbarada 50 TL olduğuna göre başlangıçta kumbarada kaç TL vardı?",
      "choices": [
        "60",
        "100",
        "120",
        "140",
        "160"
      ],
      "answer": 2,
      "why": "Geriye doğru, ters sırada ve ters işlemle: Önce 20 çıkar, sonra 2 ile çarp. 3. gün: (50 − 20) · 2 = 60. 2. gün: (60 − 20) · 2 = 80. 1. gün: (80 − 20) · 2 = 120. Kontrol: 120 → 80 → 60 → 50."
    },
    {
      "q": "Bir otoparkın ücret tarifesi aşağıdadır.\n\n| Süre | Ücret |\n| --- | --- |\n| İlk 1 saat | 50 TL |\n| Sonraki her başlanan yarım saat | 15 TL |\n| Günlük üst sınır | 200 TL |\n\nAracını saat 09.10'da park eden bir sürücü 12.25'te çıkış yapıyor. Sürücü kaç TL öder?",
      "choices": [
        "95",
        "110",
        "115",
        "120",
        "125"
      ],
      "answer": 4,
      "why": "Toplam süre 3 saat 15 dakikadır. İlk saat 50 TL. Kalan 2 saat 15 dakika = 135 dakika; 4 tam yarım saat ve başlanmış 1 yarım saat daha, yani 5 yarım saat: 5 · 15 = 75 TL. Toplam 125 TL, üst sınırın altındadır. 110 diyen, başlanan son yarım saati saymamıştır."
    },
    {
      "q": "Bir sınıftaki 32 öğrenci 5 gruba ayrılmıştır. Her grupta en az 2 öğrenci vardır ve grupların öğrenci sayıları birbirinden farklıdır. En kalabalık grupta en çok kaç öğrenci olabilir?",
      "choices": [
        "12",
        "14",
        "16",
        "18",
        "22"
      ],
      "answer": 3,
      "why": "En kalabalık grubu en büyük yapmak için diğer dört grubu olabildiğince küçük ve farklı seç: 2, 3, 4, 5. Toplamları 14 olduğundan en kalabalık grup 32 − 14 = 18 öğrencidir. 22 diyen, \"en az 2\" koşulunu unutup 1, 2, 3, 4 almıştır."
    },
    {
      "q": "Bir yürüyüş parkurunda her 3 metrede bir ağaç, her 5 metrede bir bank bulunmaktadır. Parkurun başlangıcında (0. metrede) hem ağaç hem bank vardır. 200 metrelik parkurda başlangıç noktası dâhil, hem ağaç hem bank bulunan kaç nokta vardır?",
      "choices": [
        "13",
        "14",
        "15",
        "12",
        "16"
      ],
      "answer": 1,
      "why": "Hem ağaç hem bank, 3 ve 5'in ortak katlarında, yani 15'in katlarında bulunur: 0, 15, 30, …, 195. 195 = 15 · 13 olduğundan 0 ile birlikte 13 + 1 = 14 nokta vardır. 13 diyen, başlangıç noktasını saymamıştır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Yeni Nesil Problemler",
      "subtitle": "Formül yoksa strateji var",
      "say": "Merhaba! Bu derste hazır formülü olmayan, rutin olmayan problemleri ele alacağız. Uzun metinleri sadeleştirmeyi ve dört temel stratejiyle sayısal mantık sorularını çözmeyi öğreneceğiz. Bu sorular, ezberden çok düşünme becerini ölçer."
    },
    {
      "type": "steps",
      "title": "Metni sadeleştir",
      "items": [
        "Koşulları numaralandır",
        "Sayıları tabloya taşı",
        "Fazla bilgiyi ele",
        "Soru kökünü tekrar oku"
      ],
      "say": "Uzun bir metinle karşılaştığında önce koşulları tek tek numaralandır. Sayısal bilgileri küçük bir tabloya taşı ve soruyla ilgisi olmayan bilgiyi ele. Son olarak sorunun en az mı, en çok mu yoksa kaç farklı durum mu istediğini bir kez daha oku."
    },
    {
      "type": "bullets",
      "title": "Dört strateji",
      "items": [
        "Tablo ya da liste yap",
        "Örüntü bul",
        "Geriye doğru çalış",
        "Durumları sistemli dene"
      ],
      "say": "Rutin olmayan problemlerde dört strateji çok işe yarar. Az sayıda olasılık varsa tablo yap. Tekrarlayan bir durum varsa örüntüyü bul. Son durum belliyse geriye doğru çalış. En büyük ya da en küçük değer soruluyorsa durumları sistemli biçimde dene."
    },
    {
      "type": "example",
      "title": "Periyot",
      "q": "Bugün salı. 100 gün sonra hangi gün?",
      "a": "100 = 7 · 14 + 2 ⇒ 2 gün sonrası ⇒ perşembe",
      "say": "Hafta yedi günlük bir döngüdür. Yüzü yediye böldüğümüzde kalan iki çıkar. Yani yüz gün sonrası, iki gün sonrasıyla aynı gündür. Salıdan iki gün sonra perşembedir."
    },
    {
      "type": "example",
      "title": "Geriye doğru",
      "q": "Her turda puan 2 katına çıkıyor, sonra 10 azalıyor. 3 tur sonra 50 ise başlangıç?",
      "a": "50 → 30 → 20 → 15",
      "say": "Son durumdan başlayıp her adımda ters işlem yaparız. Önce on ekler, sonra ikiye böleriz. Elliden otuza, otuzdan yirmiye, yirmiden on beşe ulaşırız. Başlangıç puanı on beştir."
    },
    {
      "type": "compare",
      "title": "En büyük mü, en küçük mü?",
      "left": {
        "label": "Birini en büyük yap",
        "items": [
          "Diğerlerini en küçük seç",
          "Farklılık koşuluna dikkat"
        ]
      },
      "right": {
        "label": "En büyüğü en küçük yap",
        "items": [
          "Değerleri birbirine yaklaştır",
          "Ortalamanın çevresine dağıt"
        ]
      },
      "say": "Bir değeri en büyük yapmak istiyorsan geri kalanları olabildiğince küçük seç. En büyük değeri en küçük yapmak istiyorsan bu kez değerleri birbirine yaklaştır ve ortalamanın çevresine dağıt. Farklılık ve pozitiflik koşullarını unutma."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Koşulları numaralandır",
        "Periyotta kalanla çalış",
        "Geriye doğru: ters sıra, ters işlem",
        "Cevabı tüm koşullarda sına"
      ],
      "say": "Özetleyelim: Önce metni sadeleştir ve koşulları numaralandır. Döngülerde periyodu bul ve kalanla çalış. Geriye doğru giderken ters sırada ters işlem yap. Bulduğun cevabı tüm koşullarda sına. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t5",
  "id": "mat-cizge-sifreleme",
  "title": "Çizgeler ve Şifreleme Algoritmaları",
  "minutes": 45,
  "level": 2,
  "freq": 1,
  "summary": "Çizgelerle (düğüm ve ayrıt) köprü, yol ve tokalaşma problemlerini modellemeyi; en kısa yolu tabloyla bulmayı, kaydırma şifresiyle mesaj şifreleyip çözmeyi ve ikili sistemle sayı dönüştürmeyi öğreneceksin.",
  "goals": [
    "Yol ağı, köprü, tokalaşma ve sosyal ağ gibi durumları düğüm ve ayrıtlarla çizge olarak temsil eder.",
    "Düğümlerin derecelerini sayarak bir şeklin el kaldırmadan çizilip çizilemeyeceğini deneme yoluyla yorumlar.",
    "En kısa yol problemini çizge ve tabloyla adım adım çözer, sonucu kontrol eder.",
    "Kaydırma şifresinin kuralını bulur; bu kuralla metin şifreler ve şifre çözer.",
    "İkili ve onluk sistem arasında dönüşüm yapar, şifrelemenin kişisel verileri korumadaki rolünü değerlendirir."
  ],
  "outcomes": [
    {
      "code": "MAT.9.5.1",
      "text": "Algoritma temelli yaklaşımlarla problem çözebilme"
    }
  ],
  "sections": [
    {
      "h": "Çizge: Düğümler ve Ayrıtlar",
      "body": "**Çizge**, noktalardan ve bu noktaları birleştiren çizgilerden oluşan bir modeldir. Noktalara **düğüm**, çizgilere **ayrıt** denir. Metro haritasında duraklar düğüm, raylar ayrıttır; bir sosyal ağda kişiler düğüm, arkadaşlıklar ayrıttır. Çizimdeki şekil ve çizgi uzunluğu önemsizdir, önemli olan **bağlantılardır**; gerçek mesafeler ayrıtların üzerine sayı olarak yazılır. Bir düğümde buluşan ayrıt sayısına o düğümün **derecesi** denir.\n\n> Mini örnek: 5 kişinin her biri diğerleriyle birer kez tokalaşırsa her kişi 4 tokalaşma yapar. Her tokalaşma iki kez sayıldığından toplam `5 · 4 / 2 = 10` tokalaşma olur. n kişide bu sayı `n · (n − 1) / 2` olur."
    },
    {
      "h": "Königsberg Köprüleri ve El Kaldırmadan Çizim",
      "body": "18. yüzyılda Königsberg'de (bugünkü Kaliningrad) nehrin ayırdığı 4 kara parçası 7 köprüyle bağlıydı. Soru şuydu: Her köprüden yalnız bir kez geçerek şehir dolaşılabilir mi? Leonhard Euler, yalnızca hangi kara parçasının hangisine bağlandığının önemli olduğunu fark etti ve böyle bir yürüyüşün **imkânsız** olduğunu gösterdi. Bugün bu problemi kara parçalarını **düğüm**, köprüleri **ayrıt** alarak çizgeyle modelliyoruz.\n\nSen de deneyerek keşfet: Bir noktadan geçerken bir çizgiyle girer, başka biriyle çıkarsın; yani ara noktalarda çizgiler ikişer ikişer harcanır. Bu yüzden tek sayıda çizginin buluştuğu bir nokta ancak **başlangıç ya da bitiş** olabilir.\n\n| Şekil | Tek dereceli nokta sayısı | El kaldırmadan çizilir mi? |\n| --- | --- | --- |\n| Üçgen | 0 | Evet |\n| Tek köşegenli kare | 2 | Evet (köşegen ucundan başla) |\n| İki köşegenli kare | 4 | Hayır |\n| Königsberg (dereceler 5, 3, 3, 3) | 4 | Hayır |\n\nÇöp arabası da her sokaktan geçmelidir. Sokak çizgesi el kaldırmadan çizilebiliyorsa hiçbir sokak tekrar edilmez; çizilemiyorsa bazı sokaklar yeniden dolaşılır ve amaç, tekrar edilen yolu en kısa tutmaktır."
    },
    {
      "h": "En Kısa Yol ve Bilginin Yayılımı",
      "body": "En kısa yol probleminde düğümler şehirler, ayrıtların üzerindeki sayılar yol uzunluklarıdır. Algoritma şöyledir: Başlangıçtan her düğüme bulduğun en kısa uzaklığı bir **tabloda** tut. Her adımda, henüz incelemediğin düğümlerden başlangıca en yakın olanın komşularına bak; daha kısa bir yol bulursan tabloyu güncelle. Böylece problemi çizgeyle görür, tabloyla sistemli biçimde çözersin (Örnek 1).\n\nSosyal ağda bilgi de çizge üzerinde yayılır. Haberi bilen herkes her adımda arkadaşlarına iletirse haber bir kişiye, kaynaktan ona giden en az ayrıtlı yoldaki ayrıt sayısı kadar adımda ulaşır. Ali–Berk–Duru zincirinde Duru haberi 2. adımda öğrenir."
    },
    {
      "h": "Şifreleme ve Kaydırma Şifresi",
      "body": "**Şifreleme**, bir mesajı kuralı bilmeyenin okuyamayacağı hâle getiren algoritmadır; **şifre çözme** ise bu algoritmayı tersine işletmektir. İlk adım genellikle harflere ve sembollere sayı karşılığı vermektir. Türk alfabesinin 29 harfi sırayla numaralanır:\n\n`A=1 B=2 C=3 Ç=4 D=5 E=6 F=7 G=8 Ğ=9 H=10`\n\n`I=11 İ=12 J=13 K=14 L=15 M=16 N=17 O=18 Ö=19 P=20`\n\n`R=21 S=22 Ş=23 T=24 U=25 Ü=26 V=27 Y=28 Z=29`\n\n**Kaydırma şifresinde** her harf alfabede aynı sayıda ileri kaydırılır; sona gelince başa dönülür. Örneğin 3 kaydırmalı kuralda K → N, O → R, D → G olduğundan KOD → NRG olur. Y ise Z, A, B diye sayılarak B'ye gider.\n\nŞifreli metnin kuralını bulmak için bilinen bir harf çiftinin sıra numaralarını karşılaştır, bulduğun kuralı diğer harflerde de kontrol et (Örnek 2)."
    },
    {
      "h": "İkili Sistem: Bilgisayarın Dili",
      "body": "Bilgisayarlar harfleri, sembolleri ve sayıları yalnızca 0 ve 1 ile saklar. **İkili sistemde** basamak değerleri sağdan sola 1, 2, 4, 8, 16, 32, … diye ikiye katlanır.\n\n- İkiliden onluğa: 1 olan basamakların değerlerini topla. `(1011)₂ = 8 + 2 + 1 = 11`\n- Onluktan ikiliye: Sayıyı art arda 2'ye böl, kalanları sondan başa doğru yaz. 13'te kalanlar sırasıyla 1, 0, 1, 1 olduğundan `13 = (1101)₂`\n\n5 basamakla en çok `(11111)₂ = 31` yazılabildiği için 29 harfin her biri 5 basamaklı bir kodla gösterilebilir; 4 basamak (en çok 15) yetmez (Örnek 3)."
    },
    {
      "h": "Siber Güvenlik ve Kişisel Veriler",
      "body": "Adın, telefon numaran, konumun ve sağlık bilgilerin **kişisel veridir**. Türkiye'de bu veriler 6698 sayılı Kişisel Verilerin Korunması Kanunu ile korunur. Bankacılık ve mesajlaşma uygulamaları verileri şifreleyerek gönderir. Kaydırma şifresi ise güvenli değildir: Türk alfabesinde yalnızca 28 farklı kaydırma olduğundan hepsini denemek yeter. Günümüzün şifreleme algoritmaları çok daha karmaşıktır; sen de uzun ve tahmin edilmesi zor parolalar kullan, parolanı kimseyle paylaşma.\n\n> Kültür notu: Artuklu sarayında çalışan mühendis **El-Cezeri** (12.–13. yüzyıl), kendi kendine çalışan su saatleri ve otomatlar tasarladı. Bu nedenle canlılarda ve makinelerde denetim ile iletişimi inceleyen **sibernetiğin** öncülerinden sayılır."
    }
  ],
  "keyPoints": [
    "Çizge = düğümler (noktalar) + ayrıtlar (çizgiler); çizimdeki şekil değil bağlantılar önemlidir.",
    "Derece: bir düğümde buluşan ayrıt sayısı.",
    "El kaldırmadan çizimde ara noktalara bir çizgiyle girilip başka biriyle çıkılır; tek dereceli nokta ancak başlangıç ya da bitiş olabilir.",
    "Königsberg: 4 kara parçası (düğüm), 7 köprü (ayrıt); dereceler 5, 3, 3, 3 olduğundan yürüyüş imkânsızdır.",
    "n kişinin birbiriyle birer kez tokalaşma sayısı: `n · (n − 1) / 2` (6 kişide 15).",
    "En kısa yol: Başlangıçtan uzaklıkları tabloda tut, daha kısa yol bulunca güncelle, sonra geriye doğru izle.",
    "Türk alfabesi 29 harflidir: A = 1, …, Z = 29; kaydırma şifresinde sona gelince başa dönülür.",
    "Şifre çözme, şifreleme algoritmasını tersine işletmektir: k ileri kaydırıldıysa k geri kaydırılır.",
    "İkili sistemde basamak değerleri sağdan sola 1, 2, 4, 8, 16, …: `(11001)₂ = 16 + 8 + 1 = 25`.",
    "Kişisel veriler 6698 sayılı Kanun ile korunur; kaydırma şifresi en fazla 28 denemede kırılabildiği için güvenli değildir."
  ],
  "pitfalls": [
    "Çizimi harita gibi okumak: Ayrıtın çizimdeki uzunluğu gerçek mesafeyi göstermez; mesafe, ayrıtın üzerine yazılan sayıdır.",
    "En kısa yolu en az duraklı yol sanmak: Daha çok düğümden geçen bir yol toplamda daha kısa olabilir (2 + 1 = 3 < 4 gibi).",
    "Tokalaşma sayısında `n · (n − 1)` sonucunu 2'ye bölmeyi unutmak; her tokalaşma iki kez sayılmıştır.",
    "Kaydırma şifresinde Ç, Ğ, I, İ, Ö, Ş, Ü harflerini atlamak ya da alfabenin sonunda başa dönmeyi unutmak.",
    "Şifre çözerken yine ileri kaydırmak: k ileri kaydırılmış metni çözmek için k geri kaydırmalısın.",
    "İkili sayının basamak değerlerini soldan başlatmak: 1, 2, 4, 8, … değerleri sağdan sola doğru artar."
  ],
  "examples": [
    {
      "q": "Bir bisiklet kulübü K köyünden P kasabasına gidecek. İki yönlü yollar ve uzunlukları: K–L 3 km, K–M 6 km, L–M 2 km, L–N 7 km, M–N 3 km, M–P 8 km, N–P 2 km. Kulüp en kısa yolu kullanmak istiyor. Bu yol hangisidir ve kaç km'dir?",
      "a": "1. Köyleri düğüm, yolları ayrıt olarak çiz; her ayrıtın üzerine uzunluğunu yaz.\n2. Tabloya başlangıcı yaz: K = 0. K'nin komşuları: L = 3, M = 6.\n3. En yakın düğüm L (3). L üzerinden M için 3 + 2 = 5 < 6 olduğundan M'yi 5 olarak güncelle; N = 3 + 7 = 10.\n4. Sıradaki en yakın düğüm M (5). M üzerinden N için 5 + 3 = 8 < 10 olduğundan N = 8; P = 5 + 8 = 13.\n5. Sıradaki düğüm N (8). N üzerinden P için 8 + 2 = 10 < 13 olduğundan P = 10.\n\n| Düğüm | K'den en kısa uzaklık (km) | Önceki düğüm |\n| --- | --- | --- |\n| L | 3 | K |\n| M | 5 | L |\n| N | 8 | M |\n| P | 10 | N |\n\nSon sütunu P'den geriye izle: P ← N ← M ← L ← K. En kısa yol **K–L–M–N–P**, uzunluğu **10 km**.\n\nKontrol: Az duraklı görünen K–M–P yolu 6 + 8 = 14 km, K–L–N–P yolu 3 + 7 + 2 = 12 km tutar."
    },
    {
      "q": "Bir kaçış odası oyununda **KALEM** kelimesinin şifreli hâli **MCNGO** olarak verilmiştir. Aynı kuralla şifrelenmiş **HYÖGU** kelimesini çöz.\n\n`A B C Ç D E F G Ğ H I İ J K L M N O Ö P R S Ş T U Ü V Y Z`",
      "a": "1. Kuralı bul: K'nin sıra numarası 14, M'nin 16. Fark 16 − 14 = 2; her harf 2 ileri kaydırılmış olabilir.\n2. Kuralı kontrol et: A (1) → C (3), L (15) → N (17), E (6) → G (8), M (16) → O (18). Kural tüm harflerde tutuyor: **2 ileri kaydırma**.\n3. Çözmek için algoritmayı tersine işlet, her harfi 2 geri kaydır: H (10) → G (8), Y (28) → Ü (26), Ö (19) → N (17), G (8) → E (6), U (25) → Ş (23).\n4. Sonuç: **GÜNEŞ**.\n\n> Dikkat: Ç, Ğ, I, İ, Ö, Ş, Ü harflerini sayarken atlarsan sıra numaraları kayar ve yanlış kelime bulursun."
    },
    {
      "q": "Bir uygulama her harfi, Türk alfabesindeki sıra numarasının 5 basamaklı ikili karşılığıyla saklıyor (A = 00001, B = 00010, …). Kayıtta `00100 00001 11100` yazıyor. Saklanan kelime nedir?",
      "a": "1. 5 basamağın değerleri soldan sağa: 16, 8, 4, 2, 1.\n2. `00100` → yalnızca 4'lük basamak 1 → 4 → **Ç**\n3. `00001` → 1 → **A**\n4. `11100` → 16 + 8 + 4 = 28 → **Y**\n5. Kelime: **ÇAY**.\n\nKontrol: 28'i art arda 2'ye böl: 28 → 14 → 7 → 3 → 1 → 0; kalanlar sırasıyla 0, 0, 1, 1, 1. Sondan başa okuyunca `11100` elde edilir."
    }
  ],
  "quiz": [
    {
      "q": "Bir kargo aracı A deposundan E mahallesine gidecek. Mahalleler arasındaki iki yönlü yollar ve uzunlukları tabloda verilmiştir.\n\n| Yol | Uzunluk (km) |\n| --- | --- |\n| A–B | 4 |\n| A–C | 2 |\n| B–C | 1 |\n| B–D | 5 |\n| C–D | 8 |\n| C–E | 10 |\n| D–E | 2 |\n\nAraç en kısa yolu kullanırsa kaç km yol alır?",
      "choices": [
        "9",
        "10",
        "11",
        "12",
        "15"
      ],
      "answer": 1,
      "why": "Olası yolları karşılaştır: A–B–D–E = 4 + 5 + 2 = 11 km; A–C–E = 2 + 10 = 12 km; A–C–D–E = 2 + 8 + 2 = 12 km; A–C–B–D–E = 2 + 1 + 5 + 2 = 10 km; B–C üzerinden E'ye giden yollar 15 km. B'ye doğrudan gitmek (4 km) yerine C üzerinden gitmek (2 + 1 = 3 km) daha kısadır. En kısa yol 10 km'dir; 11, az duraklı yolu seçme tuzağıdır."
    },
    {
      "q": "Okulun robotik kulübü, 5 lambayla sayı gösteren bir pano yaptı. Lambaların basamak değerleri soldan sağa 16, 8, 4, 2 ve 1'dir; yanan lamba 1, sönük lamba 0 anlamına gelir. Panoda soldan sağa sırasıyla yanık, sönük, yanık, yanık, sönük lambalar görülüyor. Panodaki sayı onluk sistemde kaçtır?",
      "choices": [
        "3",
        "13",
        "20",
        "22",
        "26"
      ],
      "answer": 3,
      "why": "Lambalar `(10110)₂` sayısını gösterir. 1 olan basamakların değerlerini topla: 16 + 4 + 2 = 22. 13, sayıyı ters okumaktan; 3, yalnızca yanan lambaları saymaktan; 20, 2'lik basamağı unutmaktan; 26 ise 8'lik ve 4'lük basamakları karıştırmaktan gelir."
    },
    {
      "q": "Deniz ile Arda mesajlaşırken kaydırma şifresi kullanıyor: Türk alfabesindeki her harf, alfabede kendisinden 2 sonraki harfle değiştiriliyor; alfabenin sonuna gelince başa dönülüyor.\n\n`A B C Ç D E F G Ğ H I İ J K L M N O Ö P R S Ş T U Ü V Y Z`\n\nArda'nın gönderdiği şifreli kelime **AYBOG** ise asıl kelime hangisidir?",
      "choices": [
        "YAZMA",
        "YÜZDE",
        "ZÜMRE",
        "YÜKLE",
        "YÜZME"
      ],
      "answer": 4,
      "why": "Çözmek için her harfi 2 geri kaydır; alfabenin başından geri giderken sona dönülür. A → Z → **Y**, Y (28) → **Ü** (26), B → A → **Z**, O (18) → **M** (16), G (8) → **E** (6). Kelime YÜZME olur. YÜZDE kelimesi AYBFG biçiminde şifrelenirdi; dördüncü harf farklıdır. Diğer seçenekler ilk üç harfte uyuşmaz."
    },
    {
      "q": "Bir öğrenci kulübü toplantısında her katılımcı diğer her katılımcıyla yalnızca bir kez tokalaştı. Kişileri nokta, tokalaşmaları çizgi olarak gösteren çizgede toplam 21 çizgi bulunuyor. Toplantıya kaç kişi katılmıştır?",
      "choices": [
        "5",
        "6",
        "7",
        "8",
        "10"
      ],
      "answer": 2,
      "why": "n kişinin her biri n − 1 kişiyle tokalaşır; her tokalaşma iki kez sayıldığı için toplam `n · (n − 1) / 2` olur. n = 7 için 7 · 6 / 2 = 21. Kontrol: 5 kişide 10, 6 kişide 15, 8 kişide 28, 10 kişide 45 tokalaşma olur."
    },
    {
      "q": "Bir doğa parkı, dereyle ayrılmış dört bölgeden (A, B, C, D) oluşuyor. A ile B arasında 2 köprü; A–C, B–C, B–D ve C–D arasında birer köprü var. Bir gezgin her köprüden tam bir kez geçerek tüm köprüleri dolaşmak istiyor. Bu yürüyüş hangi iki bölgeden birinde başlayıp diğerinde bitmek zorundadır?",
      "choices": [
        "A ve C",
        "A ve B",
        "B ve C",
        "B ve D",
        "C ve D"
      ],
      "answer": 0,
      "why": "Her bölgedeki köprü sayısını (dereceyi) say: A'da 3, B'de 4, C'de 3, D'de 2. Yürüyüşün ortasında uğranan bir bölgeye bir köprüyle girilip başka bir köprüyle çıkıldığı için köprüler ikişer harcanır. Bu yüzden tek sayıda köprüsü olan A ve C ancak başlangıç ya da bitiş olabilir. Örnek yürüyüş: A–B–A–C–B–D–C."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Çizgeler ve Şifreleme Algoritmaları",
      "subtitle": "Noktalar, çizgiler ve gizli mesajlar",
      "say": "Merhaba, bu derste noktaları ve çizgileri kullanarak gerçek hayat problemlerini çözeceksin. Köprüleri birer kez geçme bulmacasını, en kısa yolu bulmayı ve gizli mesajları şifrelemeyi öğreneceksin. Son olarak bilgisayarların sıfır ve birlerle nasıl konuştuğunu göreceğiz, hazırsan başlayalım."
    },
    {
      "type": "bullets",
      "title": "Çizgenin dili",
      "items": [
        "Düğüm: nokta (şehir, durak, kişi)",
        "Ayrıt: iki düğümü bağlayan çizgi",
        "Derece: düğümde buluşan ayrıt sayısı",
        "Önemli olan bağlantı; şekil ve uzunluk değil"
      ],
      "say": "Çizge, noktalardan ve onları bağlayan çizgilerden oluşur. Noktalara düğüm, çizgilere ayrıt diyoruz; bir düğümde kaç ayrıt buluşuyorsa o düğümün derecesi odur. Örneğin beş kişi birbiriyle birer kez tokalaşırsa her biri dört tokalaşma yapar; beş çarpı dört yirmi eder ama her tokalaşma iki kez sayıldığı için toplam on tokalaşma olur."
    },
    {
      "type": "steps",
      "title": "El kaldırmadan çizebilir misin?",
      "items": [
        "Her noktada buluşan çizgileri say",
        "Tek sayıda çizgi olan noktaları işaretle",
        "Bu noktalar ancak başlangıç ya da bitiş olur",
        "Königsberg: 4 bölgenin dördü de tek → imkânsız"
      ],
      "say": "On sekizinci yüzyılda Euler, Königsberg şehrindeki yedi köprünün her birinden bir kez geçmenin mümkün olup olmadığını inceledi. Bugün kara parçalarını nokta, köprüleri çizgi olarak çiziyoruz. Bir noktadan geçerken bir çizgiyle girip başka biriyle çıkarsın, bu yüzden tek sayıda çizgi olan nokta ancak başlangıç ya da bitiş olabilir. Königsberg'de dört bölgenin dördünde de tek sayıda köprü vardı, yani böyle bir yürüyüş imkânsızdı."
    },
    {
      "type": "example",
      "title": "En kısa yolu bul",
      "q": "Yollar (km): K–L 3, K–M 6, L–M 2, L–N 7, M–N 3, M–P 8, N–P 2. K'den P'ye en kısa yol hangisi?",
      "a": "Tabloyla güncelle: L = 3, M = 5, N = 8, P = 10. En kısa yol K–L–M–N–P, 10 km.",
      "say": "Şimdi köyleri düğüm, yolları ayrıt olarak düşünelim ve her ayrıtın üzerine uzunluğunu yazalım. Başlangıçtan her köye olan en kısa uzaklığı bir tabloda tutuyoruz ve daha kısa bir yol bulunca tabloyu güncelliyoruz. İki ayrıtlı yol on dört kilometre tutarken, dört ayrıtlı yol yalnızca on kilometre çıkıyor; yani az durak her zaman kısa yol demek değil."
    },
    {
      "type": "example",
      "title": "Kaydırma şifresi",
      "q": "Kural: Türk alfabesinde her harfi 3 ileri kaydır. KOD nasıl şifrelenir?",
      "a": "K → N, O → R, D → G: NRG. Çözmek için her harfi 3 geri kaydır.",
      "say": "Şifrelemede önce harflere sıra numarası veririz, Türk alfabesinde yirmi dokuz harf olduğunu unutma. Kaydırma şifresinde her harfi alfabede belirli sayıda ileri kaydırırız, sona gelince de başa döneriz. Ekrandaki kod kelimesinin her harfi üç basamak ileri gidince anlamsız görünen bir şifre çıkar; çözmek için aynı sayıda geri kaydırman yeter."
    },
    {
      "type": "formula",
      "title": "İkili sistemden onluğa",
      "formula": "(11001)₂ = 16 + 8 + 1 = 25",
      "note": "Basamak değerleri sağdan sola 1, 2, 4, 8, 16 diye artar.",
      "say": "Bilgisayarlar her şeyi yalnızca sıfır ve birle saklar. İkili sistemde basamak değerleri sağdan sola bir, iki, dört, sekiz, on altı diye ikiye katlanır. Ekrandaki sayıda bir olan basamakların değerlerini toplarsın: on altı, sekiz ve bir, toplam yirmi beş eder. Beş basamakla en çok otuz bire kadar yazabildiğin için yirmi dokuz harfin hepsine yetecek kod vardır."
    },
    {
      "type": "bullets",
      "title": "Siber güvenlik ve El-Cezeri",
      "items": [
        "Kişisel veri: ad, telefon, konum, sağlık bilgisi",
        "6698 sayılı Kanun kişisel verileri korur",
        "Kaydırma şifresi en fazla 28 denemede kırılır",
        "Uzun, tahmin edilmesi zor parola kullan",
        "El-Cezeri: sibernetiğin öncülerinden"
      ],
      "say": "Adın, telefon numaran ve konumun kişisel verindir ve ülkemizde kanunla korunur. Kaydırma şifresi güvenli değildir, çünkü yalnızca yirmi sekiz farklı kaydırma vardır ve hepsi kolayca denenebilir. Bu yüzden uzun ve tahmin edilmesi zor parolalar kullan. Ayrıca kendi kendine çalışan makineler tasarlayan El Cezeri'nin, makinelerde denetimi inceleyen sibernetik biliminin öncülerinden sayıldığını da bil."
    },
    {
      "type": "summary",
      "title": "Özet",
      "items": [
        "Çizge: düğümler ve ayrıtlar",
        "Tek dereceli nokta: başlangıç ya da bitiş",
        "En kısa yol: tabloyla adım adım güncelle",
        "Tokalaşma sayısı: n · (n − 1) / 2",
        "Kaydırma şifresi: ileri şifrele, geri çöz",
        "İkili sistem: 1, 2, 4, 8, 16 basamakları"
      ],
      "say": "Özetleyelim. Çizgeler gerçek hayattaki bağlantıları düğüm ve ayrıtlarla gösterir; derece saymak el kaldırmadan çizim sorularını, tablo tutmak da en kısa yol sorularını kolaylaştırır. Şifrelemede harfleri sayıya çevirir, ileri kaydırarak şifreler, geri kaydırarak çözeriz. İkili sistem bilgisayarın dilidir, kişisel verilerimizi korumanın temelinde de şifreleme algoritmaları vardır."
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t6",
  "id": "mat-veri-analizi-istatistik",
  "title": "Veri Analizi: Merkezî Eğilim, Yayılım ve Grafikler",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Aritmetik ortalama, medyan, mod, açıklık, çeyrekler açıklığı ve standart sapmayı; sütun, çizgi, daire, histogram ve kutu grafiklerini okuyup yorumlamayı öğreneceksin.",
  "goals": [
    "Bir veri grubunun ortalamasını, medyanını ve modunu hesaplar ve uç değerin etkisini yorumlar.",
    "Açıklık, çeyrekler açıklığı ve standart sapma ile verinin yayılımını karşılaştırır.",
    "Verinin türüne ve araştırma sorusuna uygun grafiği seçer.",
    "Daire ve kutu grafiği gibi gösterimlerden bilgi çıkarır ve iki veri grubunu karşılaştırır."
  ],
  "outcomes": [
    {
      "code": "MAT.9.6.1",
      "text": "Tek nicel değişkenli veri dağılımları ile çalışabilme ve tek nicel değişken içeren veriye dayalı karar verebilme"
    }
  ],
  "sections": [
    {
      "h": "Merkezî eğilim ölçüleri",
      "body": "Bir veri grubunu tek bir sayıyla özetlemek için üç ölçü kullanılır:\n\n- **Aritmetik ortalama:** Veriler toplamının veri sayısına bölümüdür.\n- **Medyan (ortanca):** Veriler küçükten büyüğe sıralandığında ortadaki değerdir. Veri sayısı çiftse ortadaki iki değerin ortalamasıdır.\n- **Mod (tepe değer):** En çok tekrar eden değerdir. Bir veri grubunun birden fazla modu olabilir ya da hiç modu olmayabilir.\n\n7 öğrencinin bir ayda okuduğu kitap sayıları şöyledir: 2, 5, 3, 8, 5, 4, 22. Sıraladığımızda 2, 3, 4, 5, 5, 8, 22 elde edilir.\n\n- Ortalama: 49 / 7 = 7\n- Medyan: Dördüncü sıradaki değer, yani 5\n- Mod: 5\n\nOrtalama, 22 gibi bir **uç (aykırı) değerden** çok etkilenir; medyan ise neredeyse hiç etkilenmez. Bu yüzden maaş ya da ev fiyatı gibi uç değer içeren verilerde medyan daha temsilî bir ölçüdür."
    },
    {
      "h": "Yayılım ölçüleri",
      "body": "Ortalamaları aynı olan iki veri grubu çok farklı dağılabilir. Yayılımı ölçmek için şu ölçüler kullanılır:\n\n- **Açıklık:** En büyük değer ile en küçük değerin farkıdır. Yukarıdaki veride 22 − 2 = 20.\n- **Çeyrekler açıklığı:** Sıralı verinin alt yarısının medyanı **alt çeyrek (Q₁)**, üst yarısının medyanı **üst çeyrek (Q₃)** olmak üzere Q₃ − Q₁ farkıdır. Tek sayıda veride medyan iki yarıya da katılmaz. Yukarıdaki veride alt yarı 2, 3, 4 ve üst yarı 5, 8, 22 olduğundan Q₁ = 3, Q₃ = 8 ve çeyrekler açıklığı 5'tir. Bu ölçü uç değerlerden pek etkilenmez; örneğin 22 yerine 100 yazılsa açıklık 98 olur, çeyrekler açıklığı yine 5 kalır.\n- **Standart sapma:** Verilerin ortalamadan ne kadar uzaklaştığının ölçüsüdür. Her verinin ortalamadan farkının karesi alınır, kareler toplanır, (n − 1)'e bölünür ve karekökü alınır. Standart sapma küçükse veriler ortalama etrafında toplanmıştır; büyükse veriler dağınıktır. Bütün veriler eşitse standart sapma 0'dır.\n\n> Dönüşüm kuralı: Her veriye aynı sayı eklenirse ortalama, medyan ve mod o sayı kadar artar; açıklık ve standart sapma değişmez. Her veri pozitif bir k sayısıyla çarpılırsa bütün bu ölçüler k ile çarpılır."
    },
    {
      "h": "Grafik türleri",
      "body": "Verinin türüne ve sorulan soruya göre uygun grafik seçilir:\n\n| Grafik | En uygun kullanım |\n| --- | --- |\n| Sütun grafiği | Kategorileri karşılaştırmak (illere göre nüfus) |\n| Çizgi grafiği | Zamana bağlı değişimi göstermek (aylık sıcaklık) |\n| Daire grafiği | Bir bütünün parçalarını göstermek (bütçe dağılımı) |\n| Histogram | Gruplanmış nicel veriyi göstermek; sütunlar bitişiktir |\n| Nokta grafiği | Az sayıda nicel veriyi tek tek göstermek |\n| Kutu grafiği | Dağılımı beş sayıyla özetlemek ve grupları karşılaştırmak |\n\nDaire grafiğinde bir dilimin merkez açısı `(parça / bütün) · 360°` ile bulunur. 360 kişinin katıldığı bir ankette her kişi 1°'lik bir dilime karşılık gelir.\n\n**Kutu grafiği** beş sayı özetini gösterir: en küçük değer, Q₁, medyan, Q₃ ve en büyük değer. Kutu Q₁ ile Q₃ arasındadır ve verilerin **ortadaki yarısını** kapsar; kutunun içindeki çizgi medyandır, kutudan çıkan bıyıklar en küçük ve en büyük değere uzanır. Kutu ne kadar darsa veriler ortada o kadar toplanmıştır."
    },
    {
      "h": "Grafikten veri okuma",
      "body": "Maarif programında istatistik bir **araştırma sorusu** etrafında kurgulanır: Soru belirlenir, veri toplanır, uygun grafikle gösterilir, ölçülerle özetlenir ve yorumlanır.\n\nÖrneğin 360 öğrencinin okula geliş biçimini gösteren daire grafiğinde merkez açılar şöyle olsun: otobüs 150°, yürüyerek 90°, servis 72°, özel araç 48°. Her öğrenci 1°'ye karşılık geldiği için otobüsle gelen 150, yürüyerek gelen 90 öğrenci vardır. Yürüyerek gelenler tüm öğrencilerin dörtte biridir (90 / 360 = 1/4).\n\n> TYT'de nasıl sorulur? Grafik ya da tablo metinle verilir; senden değer okuman, iki grubu ortalama ve yayılımla karşılaştırman ya da grafiği başka bir türe dönüştürmen istenir. Ölçeklere ve eksen başlıklarına dikkat et; yorumda yalnızca verinin desteklediği sonuçları kabul et."
    }
  ],
  "keyPoints": [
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
  "pitfalls": [
    "Medyanı veriyi sıralamadan, verilen sıradaki ortanca değer olarak almak.",
    "Ortalaması aynı olan iki grubun dağılımlarının da aynı olduğunu sanmak.",
    "Kutu grafiğinde kutunun uzunluğunu veri sayısı sanmak; kutu, verilerin ortadaki yarısının yayıldığı aralıktır.",
    "Daire grafiğinde dilim açısını doğrudan kişi sayısı sanmak; bu yalnızca bütün 360 iken geçerlidir.",
    "Kutu grafiğinden ortalama hakkında kesin yargıya varmak; kutu grafiği ortalamayı göstermez."
  ],
  "examples": [
    {
      "q": "Bir şehirde altı ayın ortalama sıcaklıkları (°C) şöyledir: Ocak 4, Şubat 5, Mart 9, Nisan 15, Mayıs 19, Haziran 24. Bu veriler için uygun grafik türünü belirleyip sıcaklığın en çok arttığı iki ardışık ayı ve verinin medyanını bulunuz.",
      "a": "Zamana bağlı değişim gösterildiği için **çizgi grafiği** uygundur.\n\nArdışık aylar arasındaki artışlar sırasıyla 1, 4, 6, 4 ve 5 derecedir. En büyük artış **Mart ile Nisan** arasındadır (6 °C).\n\nVeriler zaten sıralıdır; veri sayısı 6 olduğundan medyan, ortadaki iki değerin ortalamasıdır: `(9 + 15) / 2 = 12 °C`"
    },
    {
      "q": "Ortalaması 50 ve standart sapması 4 olan bir sınav puanları grubundaki her puana 5 puan ekleniyor. Yeni ortalama ve yeni standart sapma kaç olur?",
      "a": "Her veriye aynı sayı eklenince dağılım olduğu gibi sağa kayar.\n\n- Yeni ortalama: 50 + 5 = **55**\n- Standart sapma değişmez: **4**\n\nVerilerin birbirine göre uzaklıkları değişmediği için açıklık da aynı kalır."
    }
  ],
  "quiz": [
    {
      "q": "Beş sayının aritmetik ortalaması 12'dir. Bu sayılara 18 sayısı da eklenirse yeni ortalama kaç olur?",
      "choices": [
        "12",
        "15",
        "14",
        "12,5",
        "13"
      ],
      "answer": 4,
      "why": "İlk beş sayının toplamı 5 · 12 = 60'tır. 18 eklenince toplam 78, veri sayısı 6 olur: 78 / 6 = 13."
    },
    {
      "q": "Bir basketbolcunun son 8 maçta attığı sayılar şöyledir: 12, 18, 9, 22, 18, 15, 30, 12. Bu verinin medyanı ile açıklığının toplamı kaçtır?",
      "choices": [
        "36",
        "37,5",
        "38",
        "35,5",
        "39"
      ],
      "answer": 1,
      "why": "Sıralı veri: 9, 12, 12, 15, 18, 18, 22, 30. Veri sayısı çift olduğundan medyan (15 + 18) / 2 = 16,5'tir. Açıklık 30 − 9 = 21'dir. Toplam 16,5 + 21 = 37,5 olur."
    },
    {
      "q": "İki sınıfın matematik sınavı puanlarına ait kutu grafiği değerleri tabloda verilmiştir.\n\n| Sınıf | En küçük | Q₁ | Medyan | Q₃ | En büyük |\n| --- | --- | --- | --- | --- | --- |\n| A | 35 | 55 | 68 | 80 | 95 |\n| B | 50 | 62 | 70 | 74 | 85 |\n\nBuna göre aşağıdakilerden hangisi kesinlikle doğrudur?",
      "choices": [
        "A sınıfının aritmetik ortalaması B sınıfınınkinden küçüktür.",
        "B sınıfında 70'ten yüksek puan alan öğrenci yoktur.",
        "İki sınıfın puan açıklıkları eşittir.",
        "B sınıfının çeyrekler açıklığı A sınıfınınkinden küçüktür.",
        "A sınıfındaki öğrencilerin yarısından fazlası 80'in üzerinde puan almıştır."
      ],
      "answer": 3,
      "why": "Çeyrekler açıklığı A'da 80 − 55 = 25, B'de 74 − 62 = 12'dir; B'nin puanları ortada daha toplu. Kutu grafiği ortalamayı vermez, bu yüzden ilk seçenek kesin değildir. B'de en büyük değer 85 olduğundan 70'in üzerinde puan vardır. Açıklıklar 60 ve 35'tir. A'da 80 üst çeyrektir; 80'in üzerinde öğrencilerin yaklaşık dörtte biri bulunur."
    },
    {
      "q": "Bir okuldaki 480 öğrencinin en sevdiği spor dalını gösteren daire grafiğinde merkez açılar şöyledir: futbol 120°, basketbol 90°, voleybol 75°, yüzme 45°; kalan dilim tenise aittir. Buna göre tenisi seçen kaç öğrenci vardır?",
      "choices": [
        "40",
        "30",
        "48",
        "60",
        "36"
      ],
      "answer": 0,
      "why": "Tenis diliminin açısı 360° − (120° + 90° + 75° + 45°) = 360° − 330° = 30° olur. Öğrenci sayısı 480 · 30 / 360 = 40'tır."
    },
    {
      "q": "Bir veri grubundaki her veriye 5 eklenirse aşağıdakilerden hangisi değişmez?",
      "choices": [
        "Aritmetik ortalama",
        "Medyan",
        "Açıklık",
        "Mod",
        "En büyük değer"
      ],
      "answer": 2,
      "why": "Her veriye aynı sayı eklenince bütün veriler 5 birim kayar. Ortalama, medyan, mod ve en büyük değer 5 artar; en büyük ile en küçük değerin farkı olan açıklık ise değişmez."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Veri Analizi",
      "subtitle": "Ortalama, yayılım ve grafikler",
      "say": "Merhaba! Bu derste bir veri grubunu sayılarla ve grafiklerle özetlemeyi öğreneceğiz. Ortalama, medyan ve modu; açıklık ve standart sapmayı; daire grafiğinden kutu grafiğine kadar TYT'de karşına çıkacak gösterimleri birlikte okuyacağız."
    },
    {
      "type": "bullets",
      "title": "Merkezî eğilim",
      "items": [
        "Ortalama: toplam / veri sayısı",
        "Medyan: sıralı verinin ortası",
        "Mod: en çok tekrar eden değer",
        "Uç değer ortalamayı çeker"
      ],
      "say": "Ortalama, bütün verileri toplayıp veri sayısına bölerek bulunur. Medyan için önce verileri sıralarız ve ortadakini alırız. Mod en çok tekrar eden değerdir. Çok büyük ya da çok küçük bir uç değer ortalamayı çeker ama medyanı pek etkilemez."
    },
    {
      "type": "example",
      "title": "Kitap verisi",
      "q": "2, 3, 4, 5, 5, 8, 22 → ortalama, medyan, mod?",
      "a": "Ortalama 7; medyan 5; mod 5",
      "say": "Toplam kırk dokuz, veri sayısı yedi; ortalama yedi çıkar. Sıralı veride ortadaki değer beş, en çok tekrar eden değer de beş. Yirmi iki uç değeri ortalamayı yukarı çekmiş, medyan ise grubun tipik değerini daha iyi anlatıyor."
    },
    {
      "type": "compare",
      "title": "Yayılım ölçüleri",
      "left": {
        "label": "Açıklık",
        "items": [
          "En büyük − en küçük",
          "Uç değerden etkilenir"
        ]
      },
      "right": {
        "label": "Çeyrekler açıklığı",
        "items": [
          "Q₃ − Q₁",
          "Ortadaki yarının genişliği",
          "Uç değerden pek etkilenmez"
        ]
      },
      "say": "Açıklık, en büyük ve en küçük değer arasındaki farktır; uç değerlerden çok etkilenir. Çeyrekler açıklığı ise üst çeyrekten alt çeyreği çıkararak bulunur ve verilerin ortadaki yarısının ne kadar yayıldığını gösterir."
    },
    {
      "type": "bullets",
      "title": "Standart sapma fikri",
      "items": [
        "Verilerin ortalamadan uzaklığı",
        "Küçükse veriler toplu",
        "Büyükse veriler dağınık",
        "Her veriye sayı eklemek değiştirmez"
      ],
      "say": "Standart sapma, verilerin ortalamadan ne kadar uzaklaştığını anlatır. Küçük standart sapma verilerin ortalama çevresinde toplandığını, büyük standart sapma dağınık olduğunu gösterir. Her veriye aynı sayıyı eklersen ortalama kayar ama standart sapma değişmez."
    },
    {
      "type": "bullets",
      "title": "Hangi grafik?",
      "items": [
        "Sütun: kategorileri karşılaştır",
        "Çizgi: zamana bağlı değişim",
        "Daire: bütünün parçaları",
        "Kutu: beş sayı özeti"
      ],
      "say": "Kategorileri karşılaştırırken sütun grafiği, zamanla değişimi gösterirken çizgi grafiği kullanırız. Bütünün parçaları için daire grafiği uygundur. Kutu grafiği ise en küçük değeri, alt çeyreği, medyanı, üst çeyreği ve en büyük değeri birlikte gösterir."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Medyan için önce sırala",
        "Uç değer varsa medyan daha temsilî",
        "Çeyrekler açıklığı = Q₃ − Q₁",
        "Daire dilimi = oran · 360°"
      ],
      "say": "Özetleyelim: Medyanı bulmadan önce mutlaka sırala. Uç değer varsa medyan daha iyi bir özet sunar. Yayılımı açıklık, çeyrekler açıklığı ve standart sapmayla ölçeriz. Grafik sorularında önce ölçeği ve başlıkları oku. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t6",
  "id": "mat-istatistiksel-arastirma",
  "title": "İstatistiksel Araştırma Süreci ve Eleştirel Veri Okuma",
  "minutes": 45,
  "level": 2,
  "freq": 2,
  "summary": "İstatistiksel araştırmanın bağlamdan yoruma uzanan aşamalarını, iyi bir araştırma sorusunun ölçütlerini, değişebilirliğin kaynaklarını ve başkalarının veri yorumlarındaki hataları yakalayıp bu yorumları kabul etmeyi ya da çürütmeyi öğreneceksin.",
  "goals": [
    "Gerçek yaşam durumlarından nicel veriye dayalı istatistiksel araştırma soruları oluşturur ve bu soruların ölçütlere uygunluğunu değerlendirir.",
    "Evreni, örneklemi ve veri toplama aracını belirleyerek kişisel verilerin gizliliğini gözeten bir veri toplama planı yapar.",
    "Değişebilirliğin doğal, ölçümden, müdahaleden ve örneklemden kaynaklanan türlerini ayırt eder.",
    "Verilerin arasını ve ötesini okuyarak belirsizliği dikkate alan sonuç cümleleri kurar.",
    "Başkalarının istatistiksel sonuç ve yorumlarındaki hata ve yanlılıkları tespit ederek bu yorumları gerekçesiyle kabul eder ya da çürütür."
  ],
  "outcomes": [
    {
      "code": "MAT.9.6.1",
      "text": "Tek nicel değişkenli veri dağılımları ile çalışabilme ve tek nicel değişken içeren veriye dayalı karar verebilme"
    },
    {
      "code": "MAT.9.6.2",
      "text": "Başkaları tarafından oluşturulan tek nicel değişkenli veri dağılımlarına ilişkin istatistiksel sonuç veya yorumları tartışabilme"
    }
  ],
  "sections": [
    {
      "h": "İstatistiksel araştırma sorusu",
      "body": "İstatistiksel araştırma, cevabı tek bir sayı olmayan ve verideki **değişebilirliği** hesaba katan bir soruyla başlar. “Ayşe'nin boyu kaç santimetre?” sorusunun tek bir cevabı vardır; “Okulumuzdaki 9. sınıf öğrencilerinin boyları nasıl dağılıyor?” sorusu ise birçok ölçümü özetlemeyi gerektirir. İkincisi istatistiksel araştırma sorusudur.\n\nİyi bir araştırma sorusunda:\n- **Amaç** nettir (betimleme mi, karşılaştırma mı?).\n- **Evren** açıktır (kimler hakkında?).\n- **Değişken** açıktır ve nicel veriye uygundur (dakika, cm, puan gibi).\n- Toplanabilecek **verilerle cevaplanabilir**.\n- **Değişebilirliği yansıtır**: Farklı bireylerden farklı cevaplar beklenir.\n\n“Okulumuzdaki 9. sınıf öğrencilerinin hafta içi günlük uyku süreleri, 12. sınıf öğrencilerininkinden farklı mı?” karşılaştırma gerektiren nicel bir sorudur. “En sevdiğin renk ne?” ise hem tek kişiye yöneliktir hem de nitel veri üretir."
    },
    {
      "h": "Araştırma sürecinin altı aşaması",
      "body": "1. **Bağlamı belirleme:** İnceleyeceğin gerçek yaşam durumunu seç (ör. öğrencilerin uyku düzeni).\n2. **Soru sorma:** Ölçütlere uygun araştırma sorusunu yaz.\n3. **Veri toplama planı:** Evreni, örneklemi, veri toplama aracını ve zamanlamayı belirle.\n4. **Verileri analize hazırlama:** Eksik ya da hatalı kayıtları ayıkla, birimleri eşitle (hepsini dakikaya çevirmek gibi), verileri tabloya düzenle.\n5. **Analiz:** Uygun grafiği (nokta grafiği, histogram, kutu grafiği) ve özet ölçüleri (aritmetik ortalama, ortanca, tepe değer, açıklık, çeyrekler açıklığı, standart sapma) seç ve uygula.\n6. **Yorum:** Bulguları araştırma sorusuna dönerek değerlendir.\n\n> İpucu: Süreç döngüseldir. Analizde sorunun eksik kaldığını görürsen geri dönüp soruyu ya da planı düzeltebilirsin."
    },
    {
      "h": "Evren, örneklem ve veri toplama",
      "body": "**Evren**, hakkında sonuç çıkarmak istediğin birimlerin tamamıdır; **örneklem**, evrenden seçip veri topladığın alt gruptur. Örneklemin dağılımı evrenin dağılımı hakkında fikir verir, ancak bunun için örneklem evreni temsil etmelidir. Temsil gücünü artırmanın temel yolu **rastgele seçimdir**: Evrendeki her birimin seçilme şansı eşit olmalıdır (ör. okul listesinden kurayla 60 öğrenci seçmek). Günlük kitap okuma süresini yalnızca kütüphanedeki öğrencilere sormak ise **yanlı örneklem** oluşturur.\n\nVeri toplama araçları: **anket** (çok kişiye aynı sorular), **görüşme** (yüz yüze, ayrıntılı cevaplar), **gözlem** (davranışı yerinde kaydetme); bunlara ölçüm ve deney de eklenebilir. Hangi aracı seçersen seç **kişisel verilerin gizliliğine** uy: Katılımcının iznini al, ad yerine kod kullan, verileri yalnızca araştırma amacıyla kullan."
    },
    {
      "h": "Değişebilirliğin dört kaynağı",
      "body": "Veriler birbirinin aynısı çıkmaz; bu farklılığa **değişebilirlik** denir. Kaynağını bilmek, sonucu doğru yorumlamanı sağlar.\n\n| Tür | Nereden gelir? | Örnek |\n| --- | --- | --- |\n| Doğal | Bireyler doğası gereği farklıdır. | Sınıftaki öğrencilerin boyları |\n| Ölçümden kaynaklanan | Aynı nicelik tekrar ölçülünce farklı sonuç çıkar. | Aynı yükseklikten bırakılan topun düşme süresini kronometreyle ölçmek |\n| Müdahaleden kaynaklanan | Araştırmacı koşulları bilerek farklılaştırır. | Bitkilere farklı sürelerde güneş ışığı vermek |\n| Örneklemden kaynaklanan | Aynı evrenden seçilen örneklemler farklı sonuç verir. | Farklı örneklemlerin ortalamalarının birbirinden farklı çıkması |\n\n> İpucu: Koşulu araştırmacı değiştiriyorsa müdahale, aynı şey tekrar ölçülüyorsa ölçüm, aynı evrenden alınan farklı örneklemler kıyaslanıyorsa örneklem, bireyler zaten farklıysa doğal değişebilirlik söz konusudur."
    },
    {
      "h": "Verilerin arasını ve ötesini okuma",
      "body": "Bir grafiği üç düzeyde okuyabilirsin:\n- **Verileri okuma:** Grafikte doğrudan yazanı bulmak (en uzun uyku süresi 9 saat).\n- **Verilerin arasını okuma:** Karşılaştırmak, eğilim ve ilişki görmek (12. sınıfların ortancası 9. sınıflarınkinden 40 dakika düşük).\n- **Verilerin ötesini okuma:** Veride doğrudan yer almayan bir durum hakkında tahmin ya da çıkarım yapmak (örneklemden evrene genelleme).\n\nÖrneklemden evrene geçerken **belirsizlik** vardır; bu yüzden sonuç cümlesi kesin değil, ölçülü kurulur: “Örneklemimize göre okulumuzdaki 12. sınıf öğrencileri **büyük olasılıkla** 9. sınıflardan daha az uyuyor.” “Bütün 12. sınıf öğrencileri daha az uyur.” demek ise hatalıdır."
    },
    {
      "h": "Başkalarının sonuçlarını eleştirel okuma",
      "body": "Haberde ya da sosyal medyada gördüğün istatistiksel iddiayı hemen kabul etme; şu hataları ara:\n1. **Yanlı örneklem:** Spor salonu üyelerinin çoğunun haftada 4 gün spor yapmasından “Şehir halkı çok sporcu.” sonucunu çıkarmak.\n2. **Uygunsuz özet ölçü:** 9 çalışanın 30.000 TL, yöneticinin 300.000 TL maaş aldığı bir iş yerinde ortalama maaş 57.000 TL'dir; tipik maaşı ortanca (30.000 TL) daha iyi anlatır. Aykırı değer varsa ortanca ve çeyrekler açıklığı daha uygundur.\n3. **Ölçeği kırpılmış eksen:** İki sınıfın ortalamaları 92 ve 96 iken dikey eksen 0 yerine 90'dan başlarsa sütunlardan biri diğerinin 3 katı uzun görünür; gerçek fark yalnızca 4 puandır.\n4. **Aşırı genelleme:** Bir okuldaki 40 öğrencinin verisinden Türkiye'deki tüm gençler hakkında kesin hüküm vermek.\n\nİddia verilerle tutarlıysa **kabul edersin**; hatayı gösterip veriyle karşı kanıt sunabiliyorsan **çürütürsün**. İki durumda da gerekçen istatistiksel olmalıdır.\n\n> TYT'de: Kısa bir haber, tablo ya da grafik verilip “Hangisi istatistiksel araştırma sorusudur?”, “Bu sonuç neden genellenemez?” gibi sorular beklenir."
    }
  ],
  "keyPoints": [
    "İstatistiksel araştırma sorusu değişebilirlik bekler; tek ve kesin cevabı olan soru istatistiksel değildir.",
    "İyi soru: amacı net, evreni ve değişkeni açık, nicel veriye uygun, veriyle cevaplanabilir.",
    "Süreç: bağlam → soru → veri toplama planı → analize hazırlama → analiz → yorum.",
    "Evren: hakkında sonuç çıkarılan tüm birimler; örneklem: veri toplanan alt grup.",
    "Rastgele seçimde evrendeki her birimin seçilme şansı eşittir; bu, yanlılığı azaltır.",
    "Değişebilirlik türleri: doğal, ölçümden, müdahaleden ve örneklemden kaynaklanan.",
    "Aykırı değer varsa ortanca ve çeyrekler açıklığı, ortalama ve standart sapmadan daha iyi özetler.",
    "Örneklemden evrene genelleme belirsizlik içerir: “örneklemimize göre”, “büyük olasılıkla” gibi ifadeler kullan.",
    "Eleştirel okumada dört tuzak: yanlı örneklem, uygunsuz özet ölçü, ölçeği kırpılmış eksen, aşırı genelleme.",
    "Veri toplarken katılımcının iznini al, ad yerine kod kullan: Kişisel verilerin gizliliği esastır."
  ],
  "pitfalls": [
    "Tek bir kişiye ya da nesneye yönelik soruyu (“Ali kaç saat uyuyor?”) istatistiksel araştırma sorusu sanmak.",
    "Örneklem büyük diye temsilî olduğunu düşünmek: 1000 kişilik ama yalnızca gönüllülerden oluşan bir örneklem de yanlı olabilir.",
    "Aynı nesnenin tekrar tekrar ölçülmesindeki farkı (ölçümden kaynaklanan) doğal değişebilirlikle karıştırmak.",
    "Dikey ekseni 0'dan başlamayan grafikte sütun boylarını oranlayarak farkı abartmak.",
    "Örneklem sonucunu “tüm öğrenciler”, “kesinlikle” gibi kesin ifadelerle evrene taşımak.",
    "Aykırı değer içeren veride tipik değeri yalnızca aritmetik ortalamayla vermek."
  ],
  "examples": [
    {
      "q": "Bir öğrenci “Öğrenciler çok mu telefon kullanıyor?” sorusuyla araştırma yapmak istiyor. Bu soruyu istatistiksel araştırma sorusu ölçütlerine göre değerlendir ve düzelt.",
      "a": "1. **Amaç:** “Çok” belirsiz bir ifadedir; betimleme mi, karşılaştırma mı yapılacağı belli değil.\n2. **Evren:** “Öğrenciler” kimlerdir? Hangi okul, hangi sınıf olduğu belli değil.\n3. **Değişken:** Telefon kullanımının nasıl ölçüleceği yazılmamış; nicel bir değişken tanımlanmamış.\n4. **Düzeltilmiş soru:** “Okulumuzdaki 10. sınıf öğrencilerinin hafta içi günlük telefon kullanım süreleri (dakika) nasıl dağılmaktadır?”\n5. **Kontrol:** Bu soru birçok öğrenciden gelen farklı süreleri, yani değişebilirliği özetlemeyi gerektirir ve anketle toplanabilecek verilerle cevaplanabilir. Artık nicel veriye dayalı bir istatistiksel araştırma sorusudur."
    },
    {
      "q": "Bir haber sitesi, bir mahalledeki 7 hanenin aylık elektrik tüketimlerini (kWh) şöyle veriyor: 150, 160, 170, 170, 180, 190, 940. Haberde “Mahallede bir hane ayda ortalama 280 kWh tüketiyor; mahalle halkı çok savurgan.” yazıyor. Bu yorumu değerlendir.",
      "a": "1. **Hesabı kontrol et:** 150 + 160 + 170 + 170 + 180 + 190 + 940 = 1960; 1960 ÷ 7 = 280. Ortalama doğru hesaplanmış.\n2. **Özet ölçü uygun mu?** 940 değeri diğerlerinden çok uzaktır, yani aykırı değerdir. 7 hanenin 6'sı 190 kWh veya daha az tüketiyor; ortalama bu aykırı değer yüzünden yukarı çekilmiş.\n3. **Ortancayı bul:** Sıralı veride ortadaki (4.) değer 170 kWh'tir. Tipik haneyi ortanca daha iyi anlatır.\n4. **Genelleme uygun mu?** Yalnızca 7 hane var ve nasıl seçildikleri belirsiz; bütün mahalle hakkında kesin hüküm için yetersizdir. Ayrıca “savurgan” demek için karşılaştırılacak bir ölçüt verilmemiş.\n5. **Karar:** Yorum uygunsuz özet ölçüye ve aşırı genellemeye dayandığı için **çürütülür**. Daha uygun cümle: “Bu 7 hanede tipik aylık tüketim yaklaşık 170 kWh'tir; bir hane ise diğerlerinden çok daha fazla tüketmektedir.”"
    }
  ],
  "quiz": [
    {
      "q": "Bir öğrenci kulübü, nicel veriye dayalı bir istatistiksel araştırma yapmak istiyor. Aşağıdaki sorulardan hangisi bu amaca uygun bir istatistiksel araştırma sorusudur?",
      "choices": [
        "Kulüp başkanımız Elif'in okula geliş süresi kaç dakikadır?",
        "Okulumuzdaki öğrencilerin en sevdiği ders hangisidir?",
        "Okulumuzdaki 9. sınıf öğrencilerinin okula geliş süreleri (dakika) nasıl dağılmaktadır?",
        "Dün okul kantininde toplam kaç simit satılmıştır?",
        "Okulumuzun spor salonunun uzunluğu kaç metredir?"
      ],
      "answer": 2,
      "why": "Doğru seçenekte evren (okulumuzdaki 9. sınıf öğrencileri), nicel değişken (okula geliş süresi, dakika) ve amaç (dağılımı betimlemek) açıktır; farklı öğrencilerden farklı cevaplar beklendiği için değişebilirlik vardır. Elif'in süresi, satılan simit sayısı ve salonun uzunluğu tek cevabı olan sorulardır. En sevilen ders sorusu değişebilirlik içerse de nitel veri üretir, nicel veriye dayalı araştırmaya uygun değildir."
    },
    {
      "q": "Bir projede öğrenciler şu çalışmaları yapıyor:\n\nI. Aynı topu aynı yükseklikten 10 kez bırakıp düşme süresini kronometreyle ölçüyorlar; ölçülen süreler birbirinden biraz farklı çıkıyor.\nII. Aynı türden fidelerin bir kısmını günde 2 saat, bir kısmını günde 8 saat güneş ışığında tutup üç hafta sonra iki grubun boylarını karşılaştırıyorlar.\nIII. Okul listesinden rastgele seçilen farklı 30 kişilik grupların ortalama boylarını hesaplıyor ve ortalamaların birbirinden farklı çıktığını görüyorlar.\n\nHer çalışmadaki farklılığın temel kaynağı (I – II – III sırasıyla) aşağıdakilerin hangisinde doğru verilmiştir?",
      "choices": [
        "Ölçümden – Müdahaleden – Örneklemden",
        "Doğal – Müdahaleden – Örneklemden",
        "Ölçümden – Doğal – Örneklemden",
        "Müdahaleden – Ölçümden – Doğal",
        "Ölçümden – Müdahaleden – Doğal"
      ],
      "answer": 0,
      "why": "I'de aynı nicelik tekrar ölçülüyor; farklar kronometre ve tepki süresinden gelir, yani ölçümden kaynaklanır. II'de araştırmacı güneş ışığı süresini bilerek değiştiriyor; gruplar arasındaki fark müdahaleden kaynaklanır. III'te aynı evrenden seçilen farklı örneklemlerin ortalamaları farklı çıkıyor; bu, örneklemden kaynaklanan değişebilirliktir."
    },
    {
      "q": "Bir gazete “Türk gençleri günde ortalama 3 saat kitap okuyor” başlıklı bir haber yayımlıyor. Habere göre veriler, bir kitap fuarında stantları ziyaret eden 500 gençle yapılan anketten elde edilmiştir. Bu sonucun Türkiye'deki tüm gençlere genellenememesinin temel nedeni aşağıdakilerden hangisidir?",
      "choices": [
        "Veriler anketle değil, gözlemle toplanmalıydı.",
        "500 kişilik bir örneklem, ortalama hesaplamak için fazla büyüktür.",
        "Günlük kitap okuma süresi nicel bir değişken değildir.",
        "Örneklem, kitaba ilgisi yüksek gençlerden oluştuğu için evreni temsil etmez.",
        "Ortalama yerine tepe değer kullanılsaydı sonuç genellenebilirdi."
      ],
      "answer": 3,
      "why": "Kitap fuarı ziyaretçileri kitaba zaten ilgili gençlerdir; bu yanlı örneklem Türkiye'deki tüm gençleri temsil etmez, bu yüzden sonuç aşırı genellemedir. Okuma süresi nicel bir değişkendir; örneklemin büyüklüğü ya da özet ölçünün değiştirilmesi yanlılığı ortadan kaldırmaz. Gözlem kullanmak da temsil sorununu çözmez."
    },
    {
      "q": "İki kafenin ortalama müşteri memnuniyeti puanları bir broşürde sütun grafiğiyle gösteriliyor. Grafiğin dikey ekseni 80'den başlayıp 90'a kadar gidiyor; A kafesinin sütunu 82'yi, B kafesininki 88'i gösteriyor. Broşürde “B kafesinin müşteri memnuniyeti, A kafesininkinin 4 katıdır!” yazıyor.\n\nBu iddiayla ilgili aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "İddia kabul edilir; çünkü B'nin sütunu A'nınkinin 4 katı uzunluğundadır.",
        "İddia çürütülür; eksen 80'den başladığı için fark abartılı görünür, gerçek fark yalnızca 6 puandır.",
        "İddia kabul edilir; çünkü iki kafenin puanları arasında 6 puan fark vardır.",
        "İddia çürütülür; çünkü B'nin puanı A'nınkinin 2 katıdır.",
        "İddia hakkında hiçbir yorum yapılamaz; çünkü ortalama puanlar karşılaştırılamaz."
      ],
      "answer": 1,
      "why": "Eksen 80'den başladığı için sütunlar 82 − 80 = 2 ve 88 − 80 = 8 birim boyunda çizilir; 8, 2'nin 4 katı olduğundan B dört kat iyi gibi görünür. Gerçekte fark 88 − 82 = 6 puandır ve 88, 82'nin yalnızca yaklaşık 1,07 katıdır. Ölçeği kırpılmış eksen yanıltıcıdır, iddia çürütülür."
    },
    {
      "q": "Bir öğrenci, okulundaki 9. sınıf öğrencilerinin listesinden rastgele 40 kişi seçip hafta içi günlük uyku sürelerini soruyor. Sonuçlar aşağıdadır.\n\n| Uyku süresi (saat) | Öğrenci sayısı |\n| --- | --- |\n| 5 | 4 |\n| 6 | 10 |\n| 7 | 14 |\n| 8 | 9 |\n| 9 | 3 |\n\nBu verilere göre yazılabilecek en uygun sonuç cümlesi aşağıdakilerden hangisidir?",
      "choices": [
        "Okuldaki bütün 9. sınıf öğrencileri günde tam 7 saat uyur.",
        "Türkiye'deki lise öğrencilerinin büyük çoğunluğu günde en az 7 saat uyur.",
        "Okuldaki 9. sınıf öğrencilerinin %35'i kesinlikle günde 7 saatten az uyumaktadır.",
        "Örneklemdeki öğrencilerin yarısından fazlası günde 7 saatten az uyumaktadır.",
        "Örneklemimize göre okuldaki 9. sınıf öğrencilerinin tipik uyku süresi büyük olasılıkla 7 saat civarındadır."
      ],
      "answer": 4,
      "why": "Örneklem rastgele seçildiği için okuldaki 9. sınıflara ölçülü bir genelleme yapılabilir. Tepe değer 7 saattir; 40 verinin 20. ve 21. değerleri 7 olduğundan ortanca da 7 saattir; ortalama 277 ÷ 40 = 6,925 saattir. Belirsizlik içeren son cümle bu yüzden en uygunudur. Bütün öğrencilerin tam 7 saat uyuduğunu söylemek yanlıştır; Türkiye geneli evrenin dışına taşan aşırı genellemedir; %35 örneklemde doğrudur ama evren için “kesinlikle” denemez; 7 saatten az uyuyanlar 4 + 10 = 14 kişidir, yani yarıdan azdır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "İstatistiksel Araştırma Süreci",
      "subtitle": "Soru sormaktan eleştirel veri okumaya",
      "say": "Merhaba! Haberlerde sık sık araştırmaya göre diye başlayan cümlelerle karşılaşıyorsun. Peki bu sonuçlara ne kadar güvenebilirsin? Bu derste bir istatistiksel araştırmanın nasıl planlandığını, verilerdeki farklılıkların nereden geldiğini ve başkalarının yorumlarındaki hataları nasıl yakalayacağını birlikte göreceğiz."
    },
    {
      "type": "bullets",
      "title": "İyi bir araştırma sorusu",
      "items": [
        "Amacı net: betimleme ya da karşılaştırma",
        "Evreni açık: kimler hakkında?",
        "Değişkeni açık ve nicel",
        "Veriyle cevaplanabilir",
        "Değişebilirliği yansıtır"
      ],
      "say": "Her soru istatistiksel değildir. Elif'in boyu kaç santimetre diye sorarsan tek bir cevap alırsın. Ama dokuzuncu sınıf öğrencilerinin boyları nasıl dağılıyor diye sorarsan farklı cevaplar beklersin, işte bu istatistiksel bir sorudur. İyi bir soruda amaç, evren ve sayıyla ölçülen değişken açıktır; soru da toplanabilecek verilerle cevaplanabilir."
    },
    {
      "type": "steps",
      "title": "Araştırmanın altı aşaması",
      "items": [
        "Bağlamı belirle",
        "Araştırma sorusunu yaz",
        "Veri toplama planı yap",
        "Verileri analize hazırla",
        "Grafik ve özet ölçülerle analiz et",
        "Sonucu soruya dönerek yorumla"
      ],
      "say": "Araştırma bir bağlamla başlar, ardından soruyu yazarsın. Sonra evreni, örneklemi ve anket, görüşme ya da gözlem gibi aracı seçerek plan yaparsın. Toplanan verilerdeki hatalı kayıtları ayıklayıp birimleri eşitlersin. Uygun grafik ve özet ölçülerle analiz eder, en sonunda bulguları araştırma sorusuna dönerek yorumlarsın."
    },
    {
      "type": "compare",
      "title": "Evren ve örneklem",
      "left": {
        "label": "Evren",
        "items": [
          "Sonuç çıkarmak istediğin tüm birimler",
          "Örnek: okuldaki tüm 9. sınıflar"
        ]
      },
      "right": {
        "label": "Örneklem",
        "items": [
          "Veri topladığın alt grup",
          "Rastgele seçim temsil gücünü artırır",
          "Yalnızca gönüllüler: yanlılık riski"
        ]
      },
      "say": "Evren, hakkında konuşmak istediğin bütün gruptur; örneklem ise gerçekten veri topladığın kısımdır. Rastgele seçimde herkesin seçilme şansı eşit olur ve örneklemin evreni temsil etme gücü artar. Kitap okuma süresini sadece kütüphanedekilere sorarsan yanlı bir örneklem kurmuş olursun. Bir de unutma, katılımcıların kişisel bilgilerini mutlaka gizli tutmalısın."
    },
    {
      "type": "bullets",
      "title": "Değişebilirliğin dört kaynağı",
      "items": [
        "Doğal: öğrencilerin boyları",
        "Ölçümden: kronometreyle düşme süresi",
        "Müdahaleden: bitkilere farklı güneş ışığı",
        "Örneklemden: farklı örneklemlerin ortalamaları"
      ],
      "say": "Veriler neden birbirinden farklı çıkar? Öğrencilerin boyları doğal olarak farklıdır; aynı topun düşme süresini kronometreyle tekrar tekrar ölçtüğünde ise ölçümden kaynaklanan farklar görürsün. Bitkilere bilerek farklı sürelerde güneş ışığı verirsen fark müdahaleden gelir. Aynı evrenden seçilen farklı örneklemlerin ortalamaları da birbirinden biraz farklı çıkar, buna örneklemden kaynaklanan değişebilirlik denir."
    },
    {
      "type": "example",
      "title": "Bu yorum doğru mu?",
      "q": "9 kişi 30.000 TL, yönetici 300.000 TL maaş alıyor. “Tipik maaş 57.000 TL” yorumu doğru mu?",
      "a": "Ortalama 57.000 TL ama aykırı değer onu yukarı çekiyor. Ortanca 30.000 TL, tipik maaşı daha iyi anlatır; yorum çürütülür.",
      "say": "Bir iş yerinde dokuz kişi otuz bin lira, yönetici ise üç yüz bin lira maaş alıyor. Ortalama elli yedi bin lira çıkar ama bu sayı neredeyse hiç kimsenin maaşını anlatmaz, çünkü tek bir aykırı değer ortalamayı yukarı çeker. Burada ortanca yani otuz bin lira, tipik maaşı çok daha iyi gösterir."
    },
    {
      "type": "bullets",
      "title": "Eleştirel okumada dört tuzak",
      "items": [
        "Yanlı örneklem",
        "Uygunsuz özet ölçü",
        "Ölçeği kırpılmış eksen",
        "Aşırı genelleme"
      ],
      "say": "Bir iddiayı okurken önce örneklemin nasıl seçildiğine bak ve kullanılan özet ölçünün veriye uygun olup olmadığını sor. Grafiğin dikey ekseni sıfırdan başlamıyorsa küçük farklar dev gibi görünebilir. Bir okulun verisinden bütün ülke hakkında kesin hüküm verilip verilmediğini de kontrol et. Kanıt sağlamsa iddiayı kabul et, değilse gerekçesiyle çürüt."
    },
    {
      "type": "summary",
      "title": "Özet",
      "items": [
        "İstatistiksel soru değişebilirlik bekler",
        "Altı aşama: bağlamdan yoruma",
        "Rastgele örneklem yanlılığı azaltır",
        "Dört değişebilirlik kaynağı",
        "Ötesini okurken belirsizliği belirt",
        "Yorumları kanıtla kabul et ya da çürüt"
      ],
      "say": "Özetleyelim. İstatistiksel soru farklı cevaplar bekler; amacı, evreni ve değişkeni açıktır, araştırma da bağlamdan yoruma altı aşamada ilerler. Verilerin ötesini okurken kesin konuşmazsın, örneklemimize göre ya da büyük olasılıkla gibi ifadeler kullanırsın. Başkalarının yorumlarını da yanlılık ve hatalara karşı dikkatle sınarsın."
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t6",
  "id": "mat-grafik-tablo-problemleri",
  "title": "Grafik ve Tablo Problemleri",
  "minutes": 40,
  "level": 2,
  "freq": 3,
  "summary": "Sütun, çizgi ve daire grafiklerinden ve tablolardan doğru veriyi okumayı, oran ve yüzde değişim hesaplamayı ve grafikteki bilgiyi bir denkleme dönüştürmeyi öğreneceksin.",
  "goals": [
    "Sütun, çizgi ve daire grafiklerinden ve tablolardan gerekli veriyi seçip okur.",
    "Grafikteki değerlerle oran, yüzde ve yüzde değişim hesaplar.",
    "Daire grafiğinde merkez açı, yüzde ve miktar arasında dönüşüm yapar.",
    "Doğrusal grafiklerde eğimi bağlamdaki değişim hızı olarak yorumlar."
  ],
  "outcomes": [
    {
      "code": "MAT.9.6.1",
      "text": "Tek nicel değişkenli veri dağılımları ile çalışabilme ve tek nicel değişken içeren veriye dayalı karar verebilme"
    },
    {
      "code": "MAT.9.6.2",
      "text": "Başkaları tarafından oluşturulan tek nicel değişkenli veri dağılımlarına ilişkin istatistiksel sonuç veya yorumları tartışabilme"
    }
  ],
  "basis": "9. sınıf 6. Tema 'Temel Kabuller': sütun, daire, çizgi, nokta grafiği ve kök-yaprak gösterimiyle veri görselleştirme ortaokulda kazanılmış kabul edilir; TYT'de grafik/tablo yorumlama her yıl bağlam sorusu olarak gelir.",
  "sections": [
    {
      "h": "Grafik okumanın üç adımı",
      "body": "Grafik ve tablo sorularında hesap çoğu zaman kolaydır; puan, **doğru veriyi seçerken** kaybedilir. Her soruda şu üç adımı uygula:\n\n1. **Başlık ve eksenler:** Grafik neyi gösteriyor? Birim ne (kişi, bin TL, yüzde)? Eksen sıfırdan başlıyor mu?\n2. **Soru ne istiyor:** Değer mi, fark mı, oran mı, yüzde değişim mi?\n3. **Gerekli veriyi ayıkla:** Yalnızca soruda geçen kategorileri ya da yılları al, gerisini görmezden gel.\n\n> Dikkat: Ekseni sıfırdan başlamayan grafiklerde sütun boyları yanıltıcıdır. Karşılaştırmayı her zaman sayı değerleriyle yap."
    },
    {
      "h": "Grafik türleri ve ne işe yaradıkları",
      "body": "| Grafik | En iyi gösterdiği | Tipik soru |\n| --- | --- | --- |\n| Sütun | Kategorileri karşılaştırma | En büyük fark, toplam, oran |\n| Çizgi | Zamana bağlı değişim | Artış ya da azalış, en hızlı değişim |\n| Daire | Bütünün parçaları | Merkez açı, yüzde, miktar |\n| Tablo | Kesin değerler | Ortalama, oran, koşullu seçim |\n\nÇizgi grafiğinde iki nokta arasındaki doğru parçası ne kadar dikse değişim o kadar hızlıdır. Sabit hızlı bir değişimde grafik bir doğrudur ve **eğimi birim zamandaki değişimi** verir. Örneğin bir su deposunun hacim–zaman grafiği 10 dakikada 200 litreden 50 litreye iniyorsa depo dakikada (200 − 50) / 10 = 15 litre boşalmaktadır."
    },
    {
      "h": "Daire grafiği",
      "body": "Daire grafiğinde bütün **360°** ya da **%100**'dür. Bir dilimin merkez açısı α ise o dilim bütünün α / 360'ı kadardır.\n\n`Miktar = Toplam · α / 360`\n\n- %1 ⇔ 3,6°\n- 90° ⇔ %25, 120° ⇔ 1/3, 72° ⇔ %20\n\nÖrnek: 1.200 öğrencinin ulaşım tercihini gösteren daire grafiğinde servis diliminin merkez açısı 108° ise servisle gelen öğrenci sayısı 1.200 · 108 / 360 = **360**'tır.\n\n> İpucu: Daire grafiği yalnızca oranları gösterir. Toplamları farklı iki daire grafiğini (iki farklı okul gibi) karşılaştırırken aynı açının aynı miktar anlamına gelmediğini unutma."
    },
    {
      "h": "Yüzde değişim ve oran hesabı",
      "body": "Grafik sorularının çoğu iki temel hesaba dayanır:\n\n`Yüzde değişim = (yeni − eski) / eski · 100`\n\n`Oran = parça / bütün`\n\nÖrnek: Bir firmanın satışı 2024'te 250 bin, 2025'te 300 bin adet ise artış (300 − 250) / 250 = 0,2, yani **%20**'dir. 300 binden 250 bine iniş olsaydı azalış (300 − 250) / 300 ≈ %16,7 olurdu. Yüzde değişim **başlangıç değerine** göre hesaplandığı için bu iki sonuç farklıdır.\n\nTabloda ortalamaya göre bir koşul verildiğinde (\"ortalamanın üzerinde kalan aylar\" gibi) önce ortalamayı bul, sonra her satırı tek tek karşılaştır. İki yüzdenin farkı sorulduğunda sonucu \"yüzde puan\" olarak ifade et: %40'tan %10'a fark 30 yüzde puandır."
    },
    {
      "h": "Grafikten denkleme",
      "body": "Bazı sorularda grafik eksik bilgi verir ve kalanını sen tamamlarsın. Örneğin bir sütun grafiğinde dört mağazanın satışları verilip birinin değeri x bırakılır ve \"ortalama 45 ise x kaçtır?\" diye sorulur. Bu, grafiği bir **denkleme** çevirmektir: (30 + 50 + 40 + x) / 4 = 45 ⇒ 120 + x = 180 ⇒ x = 60.\n\nBeceri ve bağlam temelli sorularda veri çoğu zaman bir grafik ya da tabloyla gelir. Veriyi tablodan grafiğe, grafikten denkleme taşıyabilmek bu soruların temel becerisidir. Bulduğun sonucu grafiğe geri koyup görsel olarak tutarlı olup olmadığını da kontrol et."
    }
  ],
  "keyPoints": [
    "Önce başlık, birim ve eksenleri oku; eksenin sıfırdan başlayıp başlamadığına bak.",
    "Yüzde değişim = (yeni − eski) / eski · 100; payda her zaman başlangıç değeridir.",
    "Daire grafiğinde 360° = %100 ve 3,6° = %1; miktar = toplam · α / 360.",
    "Çizgi grafiğinde eğim, birim zamandaki değişimi verir.",
    "Toplamları farklı iki daire grafiğinde aynı açı aynı miktar demek değildir.",
    "İki yüzdenin farkı yüzde puanla ifade edilir.",
    "Eksik veri verildiyse ortalama ya da toplam bilgisinden denklem kur."
  ],
  "pitfalls": [
    "Sıfırdan başlamayan eksende sütun boylarını oran gibi okumak.",
    "Yüzde değişimi yeni değere bölerek hesaplamak.",
    "Daire grafiğindeki yüzdeyi doğrudan kişi sayısı sanmak.",
    "Birimi (bin, milyon, yüzde) gözden kaçırmak."
  ],
  "examples": [
    {
      "q": "Bir okul kantininin bir haftalık sandviç satışları tabloda verilmiştir.\n\n| Gün | Pazartesi | Salı | Çarşamba | Perşembe | Cuma |\n| --- | --- | --- | --- | --- | --- |\n| Satış | 40 | 55 | 35 | 60 | 50 |\n\nSatışların haftalık ortalamanın üzerinde olduğu günlerde toplam kaç sandviç satılmıştır?",
      "a": "Ortalama: (40 + 55 + 35 + 60 + 50) / 5 = 240 / 5 = 48.\n\n48'in üzerindeki günler: Salı (55), Perşembe (60), Cuma (50).\n\nToplam: 55 + 60 + 50 = **165** sandviç."
    },
    {
      "q": "Bir okuldaki 720 öğrencinin kulüp tercihleri daire grafiğiyle gösterilmiştir. Spor kulübü diliminin merkez açısı 130°, müzik kulübü diliminin merkez açısı 80°'dir. Spor kulübünü seçen öğrenci sayısı, müzik kulübünü seçenlerden kaç fazladır?",
      "a": "Açı farkı 130° − 80° = 50°.\n\n`720 · 50 / 360 = 100`\n\nSpor kulübünü seçenler **100 kişi** fazladır. Her derece 720 / 360 = 2 öğrenciye karşılık gelir; 50° fark 100 öğrenci eder."
    }
  ],
  "quiz": [
    {
      "q": "Bir şehirdeki bisiklet yollarının toplam uzunluğu 2023'te 80 km, 2025'te 116 km'dir. Bu iki yıl arasında bisiklet yolu uzunluğu yüzde kaç artmıştır?",
      "choices": [
        "%31",
        "%36",
        "%40",
        "%44",
        "%45"
      ],
      "answer": 4,
      "why": "Yüzde değişim = (116 − 80) / 80 · 100 = 36 / 80 · 100 = %45. Farkı yeni değere bölen %31 bulur; bu yanlıştır."
    },
    {
      "q": "Bir ailenin aylık 48.000 TL'lik bütçesinin dağılımını gösteren daire grafiğinde kira diliminin merkez açısı 105°'dir. Aile kiraya aylık kaç TL ayırmaktadır?",
      "choices": [
        "12.000",
        "12.600",
        "13.500",
        "14.000",
        "15.750"
      ],
      "answer": 3,
      "why": "Miktar = 48.000 · 105 / 360. 48.000 / 360 = 400 / 3 ve 400 / 3 · 105 = 14.000 TL."
    },
    {
      "q": "Bir ilçedeki üç kütüphanenin iki yıllık ziyaretçi sayıları (bin kişi) tabloda verilmiştir.\n\n| Kütüphane | 2024 | 2025 |\n| --- | --- | --- |\n| A | 40 | 50 |\n| B | 60 | 66 |\n| C | 25 | 35 |\n\nZiyaretçi sayısı en fazla oranda artan kütüphane ile en az oranda artan kütüphanenin yüzde artışları arasındaki fark kaç yüzde puandır?",
      "choices": [
        "10",
        "30",
        "15",
        "25",
        "40"
      ],
      "answer": 1,
      "why": "Yüzde artışlar: A için 10 / 40 = %25, B için 6 / 60 = %10, C için 10 / 25 = %40. En fazla %40, en az %10; fark 30 yüzde puandır. Ziyaretçi artışı sayıca en büyük olan A ve C'dir ama soru oranı soruyor."
    },
    {
      "q": "Bir su deposundaki su miktarının zamana göre değişimi doğrusal bir grafikle gösterilmiştir. Grafikte saat 08.00'de depoda 1.800 litre, saat 11.00'de 1.260 litre su olduğu görülmektedir. Su aynı hızla azalmaya devam ederse depo saat kaçta tamamen boşalır?",
      "choices": [
        "18.00",
        "17.00",
        "19.00",
        "16.00",
        "20.00"
      ],
      "answer": 0,
      "why": "3 saatte 1.800 − 1.260 = 540 litre azalmış; depo saatte 180 litre boşalıyor. 1.800 litre 1.800 / 180 = 10 saatte biter: 08.00 + 10 saat = 18.00. Kontrol: Saat 11.00'deki 1.260 litre de 7 saatte biter."
    },
    {
      "q": "Bir sütun grafiğinde dört öğrencinin bir haftada okudukları sayfa sayıları gösterilmektedir: Ada 120, Bora 90, Cem x, Deniz 150. Grafiğin altındaki notta dört öğrencinin ortalama sayfa sayısının 125 olduğu yazmaktadır. Buna göre Cem kaç sayfa okumuştur?",
      "choices": [
        "120",
        "130",
        "140",
        "145",
        "150"
      ],
      "answer": 2,
      "why": "Toplam 4 · 125 = 500 sayfadır. 120 + 90 + 150 = 360 olduğundan x = 500 − 360 = 140."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Grafik ve Tablo Problemleri",
      "subtitle": "Önce oku, sonra hesapla",
      "say": "Merhaba! Bu derste grafik ve tablo sorularını öğreneceğiz. Bu sorularda hesap genelde kolaydır; asıl beceri, doğru veriyi seçmek ve grafiğin ne anlattığını yorumlamaktır. Haydi bir grafiğe nasıl bakılacağıyla başlayalım."
    },
    {
      "type": "steps",
      "title": "Üç adım",
      "items": [
        "Başlık, birim ve eksenleri oku",
        "Sorunun ne istediğini belirle",
        "Yalnızca gerekli veriyi ayıkla"
      ],
      "say": "Önce grafiğin başlığını, birimini ve eksenlerini oku. Sonra soru değer mi, fark mı, oran mı istiyor, onu belirle. En son yalnızca gerekli veriyi alıp hesabını yap. Eksenin sıfırdan başlayıp başlamadığına da mutlaka bak."
    },
    {
      "type": "compare",
      "title": "Hangi grafik ne gösterir?",
      "left": {
        "label": "Sütun ve çizgi",
        "items": [
          "Sütun: kategorileri karşılaştırır",
          "Çizgi: zamana göre değişimi gösterir"
        ]
      },
      "right": {
        "label": "Daire ve tablo",
        "items": [
          "Daire: bütünün parçaları",
          "Tablo: kesin değerler"
        ]
      },
      "say": "Sütun grafiği kategorileri karşılaştırmak, çizgi grafiği zamana göre değişimi görmek için kullanılır. Daire grafiği bir bütünün nasıl paylaşıldığını, tablo ise kesin sayıları gösterir. Soru tipini çoğu zaman grafik türünden tahmin edebilirsin."
    },
    {
      "type": "formula",
      "title": "Yüzde değişim",
      "formula": "(yeni − eski) / eski · 100",
      "note": "Payda her zaman başlangıç değeri",
      "say": "Yüzde değişimi bulmak için farkı eski değere böler, yüzle çarparız. İki yüz elliden üç yüze çıkış yüzde yirmi artıştır. Ama üç yüzden iki yüz elliye iniş yaklaşık yüzde on altı virgül yedi azalıştır, çünkü payda değişir."
    },
    {
      "type": "formula",
      "title": "Daire grafiği",
      "formula": "Miktar = Toplam · α / 360",
      "note": "360° = %100 · 3,6° = %1",
      "say": "Daire grafiğinde tam daire üç yüz altmış derece, yani yüzde yüzdür. Bir dilimin miktarını bulmak için toplamı dilimin açısıyla çarpıp üç yüz altmışa böleriz. Yüzde birlik dilim üç virgül altı dereceye karşılık gelir."
    },
    {
      "type": "example",
      "title": "Kulüp tercihleri",
      "q": "720 öğrenci; spor dilimi 130°, müzik dilimi 80°. Spor, müzikten kaç kişi fazla?",
      "a": "50° fark ⇒ 720 · 50 / 360 = 100 öğrenci",
      "say": "İki dilimin açı farkı elli derecedir. Yedi yüz yirmi öğrencide her derece iki öğrenciye karşılık gelir. Elli derece de yüz öğrenci eder. Önce farkı alıp sonra öğrenci sayısına çevirmek işlemi kısaltır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Önce başlık, birim, eksen",
        "Yüzde değişimde payda eski değer",
        "Daire: 360° = %100",
        "Eğim = birim zamandaki değişim"
      ],
      "say": "Özetleyelim: Her grafikte önce başlığı, birimi ve eksenleri oku. Yüzde değişimde paydaya eski değeri yaz. Daire grafiğinde üç yüz altmış derece yüzde yüze eşittir. Çizgi grafiğinde eğim, değişim hızını verir. Şimdi mini teste!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t7",
  "id": "mat-olasilik",
  "title": "Olasılık",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Örnek uzay, olay, klasik ve deneysel olasılık, tümleyen olay, birleşim kuralı ve bağımsız olayların olasılığını hesaplamayı öğreneceksin.",
  "goals": [
    "Bir deneyin örnek uzayını ve olaylarını kümelerle ifade eder.",
    "Eş olumlu çıktılarda olasılığı sayma yöntemleriyle hesaplar.",
    "Tümleyen olay ve birleşim kuralını kullanarak en az bir içeren soruları çözer.",
    "Bağımsız olaylarda olasılıkları çarpar ve deneysel olasılığı teorik olasılıkla karşılaştırır."
  ],
  "outcomes": [
    {
      "code": "MAT.9.7.1",
      "text": "Olayların olasılığını gözleme dayalı tahmin edebilme"
    },
    {
      "code": "MAT.9.7.2",
      "text": "Olayların olasılığına ilişkin tümevarımsal akıl yürütebilme"
    }
  ],
  "sections": [
    {
      "h": "Temel kavramlar",
      "body": "Olasılığın dili kümelerle kurulur:\n\n- **Deney:** Sonucu önceden kesin olarak bilinemeyen işlemdir (zar atma, torbadan bilye çekme).\n- **Çıktı:** Deneyin olası her bir sonucudur.\n- **Örnek uzay (E):** Tüm çıktıların kümesidir. Bir zar için E = {1, 2, 3, 4, 5, 6}.\n- **Olay:** Örnek uzayın her alt kümesidir. Bir zarda asal sayı gelmesi olayı A = {2, 3, 5} kümesidir.\n- **Kesin olay** E'nin kendisi, **imkânsız olay** ise ∅'dir.\n- **Ayrık olaylar:** Aynı anda gerçekleşemeyen olaylardır, yani A ∩ B = ∅.\n\nOlaylar küme olduğu için birleşim, kesişim ve tümleme işlemleri olasılıkta da kullanılır: A ∪ B \"A **veya** B\", A ∩ B \"A **ve** B\", A' ise \"A'nın gerçekleşmemesi\" demektir."
    },
    {
      "h": "Klasik olasılık",
      "body": "Örnek uzaydaki çıktıların hepsi **eş olumlu** (gerçekleşme şansı eşit) ise\n\n`P(A) = s(A) / s(E)`\n\n- Her olay için `0 ≤ P(A) ≤ 1` olur.\n- `P(∅) = 0` ve `P(E) = 1` olur.\n\nİki zar atıldığında örnek uzayda 6 · 6 = 36 sıralı ikili vardır. Toplamın 7 olduğu ikililer (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1) olduğu için olasılık 6 / 36 = 1/6 olur. (3, 4) ile (4, 3) **farklı** çıktılardır.\n\nTorbadan birden fazla bilye çekilen sorularda örnek uzay ve olay kombinasyonla sayılır. 5 kırmızı ve 3 beyaz bilyeden rastgele 2 bilye çekildiğinde ikisinin de kırmızı olma olasılığı C(5, 2) / C(8, 2) = 10 / 28 = 5/14 olur."
    },
    {
      "h": "Tümleyen ve birleşim",
      "body": "Bir olayın gerçekleşmeme olasılığı şöyle bulunur:\n\n`P(A') = 1 − P(A)`\n\nEn az bir ifadesini gördüğünde çoğu zaman tümleyenden gitmek en kısa yoldur: P(en az bir) = 1 − P(hiç). Üç madeni para atıldığında en az bir tura gelme olasılığı 1 − 1/8 = 7/8 olur.\n\nİki olaydan en az birinin gerçekleşme olasılığı kümelerdeki formüle benzer:\n\n`P(A ∪ B) = P(A) + P(B) − P(A ∩ B)`\n\nA ile B ayrık ise kesişim boş olduğundan P(A ∪ B) = P(A) + P(B) olur."
    },
    {
      "h": "Bağımsız olaylar",
      "body": "Bir olayın gerçekleşmesi diğerinin olasılığını değiştirmiyorsa iki olay **bağımsızdır** ve\n\n`P(A ∩ B) = P(A) · P(B)`\n\nolur. Zar atmak ile para atmak ya da iade edilerek yapılan çekilişler bağımsız olaylara örnektir. Torbadan **iade etmeden** art arda çekilişte ise ilk çekiliş torbadaki bilye sayısını değiştirdiği için olaylar bağımlıdır; ikinci olasılık güncellenmiş torbaya göre hesaplanır.\n\n> Dikkat: Ayrık ve bağımsız aynı şey değildir. Olasılıkları sıfırdan farklı iki ayrık olay bağımsız olamaz; biri gerçekleşince diğerinin olasılığı 0'a düşer."
    },
    {
      "h": "Deneysel ve teorik olasılık",
      "body": "Bir deney çok kez tekrarlandığında **deneysel olasılık**, olayın gözlenme sayısının deneme sayısına oranıdır. Klasik yolla hesaplanan değere ise **teorik olasılık** denir. Maarif programında vurgulandığı gibi, deneme sayısı arttıkça deneysel olasılık teorik olasılığa yaklaşır. Bir zar 600 kez atıldığında 6 sayısı 92 kez gelmişse deneysel olasılık 92 / 600 ≈ 0,15; teorik olasılık ise 1/6 ≈ 0,17 olur.\n\n> TYT'de nasıl sorulur? Günlük hayattan bir durum (hava tahmini, oyun, çekiliş, anket tablosu) verilir. Örnek uzayı doğru kurmak sorunun yarısıdır; ardından çıktıların sıralı mı sırasız mı sayılacağına karar ver."
    }
  ],
  "keyPoints": [
    "P(A) = s(A) / s(E) (eş olumlu çıktılarda)",
    "0 ≤ P(A) ≤ 1; P(∅) = 0 ve P(E) = 1",
    "P(A') = 1 − P(A); en az bir = 1 − hiç",
    "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
    "Bağımsız olaylarda P(A ∩ B) = P(A) · P(B)",
    "İadesiz çekilişler bağımlıdır; ikinci olasılık güncellenmiş duruma göre hesaplanır.",
    "İki zarda örnek uzay 36 sıralı ikiliden oluşur; (3, 4) ile (4, 3) farklıdır.",
    "Deneme sayısı arttıkça deneysel olasılık teorik olasılığa yaklaşır."
  ],
  "pitfalls": [
    "İki zar sorusunda (3, 4) ve (4, 3) çıktılarını tek çıktı saymak.",
    "Ayrık olaylarla bağımsız olayları karıştırmak.",
    "En az bir içeren sorularda durumları tek tek sayarken bazılarını atlamak; tümleyen daha güvenlidir.",
    "İadesiz çekilişte ikinci çekilişin olasılığını ilk torbaya göre hesaplamak.",
    "Deneysel olasılığı kesin teorik olasılık gibi yorumlamak."
  ],
  "examples": [
    {
      "q": "Bir madeni para 3 kez atılıyor. En az bir kez tura gelme olasılığı kaçtır?",
      "a": "Örnek uzayda 2³ = 8 eş olumlu çıktı vardır.\n\nHiç tura gelmemesi yalnızca YYY çıktısıyla olur: olasılığı 1/8.\n\nTümleyenden: `P(en az bir tura) = 1 − 1/8 = 7/8`"
    },
    {
      "q": "Bir torbada 5 kırmızı ve 3 beyaz bilye vardır. Torbadan rastgele 2 bilye çekildiğinde bilyelerden birinin kırmızı, diğerinin beyaz olma olasılığı kaçtır?",
      "a": "Örnek uzay: C(8, 2) = 28.\n\nBir kırmızı ve bir beyaz seçme: C(5, 1) · C(3, 1) = 5 · 3 = 15.\n\n`P = 15 / 28`\n\nKontrol: İki kırmızı için 10, iki beyaz için 3 durum vardır; 10 + 3 + 15 = 28."
    }
  ],
  "quiz": [
    {
      "q": "İki zar birlikte atılıyor. Üst yüze gelen sayıların toplamının 9 olma olasılığı kaçtır?",
      "choices": [
        "1/9",
        "1/6",
        "1/12",
        "5/36",
        "1/4"
      ],
      "answer": 0,
      "why": "36 eş olumlu çıktıdan toplamı 9 olanlar (3, 6), (4, 5), (5, 4) ve (6, 3) çıktılarıdır. Olasılık 4 / 36 = 1/9 olur."
    },
    {
      "q": "Bir torbada 4 kırmızı, 3 mavi ve 2 yeşil bilye vardır. Torbadan rastgele 2 bilye çekildiğinde ikisinin de aynı renkte olma olasılığı kaçtır?",
      "choices": [
        "1/4",
        "1/3",
        "5/18",
        "7/18",
        "2/9"
      ],
      "answer": 2,
      "why": "Örnek uzay C(9, 2) = 36 elemanlıdır. Aynı renk: C(4, 2) + C(3, 2) + C(2, 2) = 6 + 3 + 1 = 10. Olasılık 10 / 36 = 5/18 olur."
    },
    {
      "q": "Bir hava durumu uygulamasına göre yarın Ankara'da yağmur yağma olasılığı %30, İzmir'de %20'dir. İki şehirdeki hava olayları bağımsız kabul edilirse yarın bu şehirlerden en az birinde yağmur yağma olasılığı kaçtır?",
      "choices": [
        "0,50",
        "0,44",
        "0,06",
        "0,56",
        "0,38"
      ],
      "answer": 1,
      "why": "Hiçbirinde yağmur yağmama olasılığı 0,7 · 0,8 = 0,56'dır. En az birinde yağma olasılığı 1 − 0,56 = 0,44 olur. 0,50 sonucu, kesişimi çıkarmadan olasılıkları toplamaktan gelir."
    },
    {
      "q": "Bir öğrenci bir raptiyeyi 200 kez atıyor ve raptiye 120 kez ucu yukarı bakacak şekilde düşüyor. Buna göre aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Raptiyenin ucunun yukarı gelme teorik olasılığı kesinlikle 0,6'dır.",
        "Sonraki 10 atışın tam 6'sında ucu yukarı gelir.",
        "Ucun aşağı gelmesi imkânsız bir olaydır.",
        "Ucun yukarı gelmesinin deneysel olasılığı 0,6'dır.",
        "Deneme sayısı artırılırsa deneysel olasılık mutlaka 0,6 olarak kalır."
      ],
      "answer": 3,
      "why": "Deneysel olasılık 120 / 200 = 0,6'dır. Bu değer teorik olasılık için bir tahmindir, kesin değildir ve tek tek atışların sonucunu garanti etmez. Deneme sayısı arttıkça deneysel olasılık değişebilir ve teorik değere yaklaşır."
    },
    {
      "q": "Bir sınıftaki 30 öğrenciden 18'i İngilizce, 12'si Almanca kursuna gidiyor; 6 öğrenci iki kursa birden gidiyor. Bu sınıftan rastgele seçilen bir öğrencinin bu kursların hiçbirine gitmeme olasılığı kaçtır?",
      "choices": [
        "1/6",
        "2/5",
        "1/3",
        "1/10",
        "1/5"
      ],
      "answer": 4,
      "why": "En az bir kursa gidenler 18 + 12 − 6 = 24 kişidir. Hiçbirine gitmeyenler 30 − 24 = 6 kişi olduğundan olasılık 6 / 30 = 1/5 olur."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Olasılık",
      "subtitle": "Şansı sayılarla ölçmek",
      "say": "Merhaba! Bu derste olasılığı, yani bir olayın gerçekleşme şansını sayılarla ölçmeyi öğreneceğiz. Örnek uzayı kurmaktan tümleyen olaya, bağımsız olaylardan deneysel olasılığa kadar TYT'nin sevdiği bütün araçları göreceğiz."
    },
    {
      "type": "bullets",
      "title": "Temel kavramlar",
      "items": [
        "Örnek uzay: tüm çıktılar",
        "Olay: örnek uzayın alt kümesi",
        "Kesin olay E, imkânsız olay ∅",
        "Ayrık olaylar: kesişim boş"
      ],
      "say": "Bir deneyin bütün olası sonuçları örnek uzayı oluşturur. Olay, örnek uzayın bir alt kümesidir. Örnek uzayın kendisi kesin olay, boş küme imkânsız olaydır. Aynı anda gerçekleşemeyen olaylara ayrık olaylar denir."
    },
    {
      "type": "formula",
      "title": "Klasik olasılık",
      "formula": "P(A) = s(A) / s(E)",
      "note": "0 ≤ P(A) ≤ 1",
      "say": "Çıktıların hepsi eşit şanslıysa istenen çıktı sayısını tüm çıktı sayısına böleriz. Bu yüzden olasılık her zaman sıfır ile bir arasındadır. İki zar atıldığında otuz altı sıralı çıktı vardır; üç dört ile dört üç farklı çıktılardır."
    },
    {
      "type": "formula",
      "title": "Tümleyen olay",
      "formula": "P(A') = 1 − P(A)",
      "note": "En az bir = 1 − hiç",
      "say": "Bir olayın olmama olasılığı, birden olma olasılığı çıkarılarak bulunur. En az bir ifadesini gördüğünde hiç olmaması durumunu hesapla ve birden çıkar. Üç parada en az bir tura gelme olasılığı, bir eksi sekizde bir, yani sekizde yedidir."
    },
    {
      "type": "compare",
      "title": "Bağımsız mı, ayrık mı?",
      "left": {
        "label": "Bağımsız",
        "items": [
          "Biri diğerini etkilemez",
          "P(A ∩ B) = P(A) · P(B)",
          "İadeli çekiliş"
        ]
      },
      "right": {
        "label": "Ayrık",
        "items": [
          "Birlikte gerçekleşemez",
          "P(A ∩ B) = 0",
          "Tek zar atışında 1 ya da 6 gelmesi"
        ]
      },
      "say": "Bağımsız olaylarda birinin gerçekleşmesi diğerinin şansını değiştirmez; ikisinin birlikte olma olasılığı olasılıkların çarpımıdır. Ayrık olaylar ise aynı anda gerçekleşemez. Olasılığı sıfırdan büyük iki ayrık olay asla bağımsız olamaz."
    },
    {
      "type": "example",
      "title": "Hava durumu",
      "q": "Yağmur olasılığı Ankara'da %40, İzmir'de %50; olaylar bağımsız. En az birinde yağmur?",
      "a": "1 − 0,6 · 0,5 = 1 − 0,3 = 0,7",
      "say": "Önce hiçbir şehirde yağmur yağmama olasılığını buluruz: sıfır virgül altı çarpı sıfır virgül beş, yani sıfır virgül üç. Bunu birden çıkarınca en az bir şehirde yağmur yağma olasılığı sıfır virgül yedi olur."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "P(A) = istenen / tüm çıktılar",
        "En az bir → tümleyenden git",
        "Bağımsız → olasılıkları çarp",
        "Çok deneme → deneysel ≈ teorik"
      ],
      "say": "Özetleyelim: Olasılık, istenen çıktıların tüm çıktılara oranıdır. En az bir gördüğünde tümleyenden git. Bağımsız olaylarda olasılıkları çarp. Deneme sayısı arttıkça deneysel olasılık teorik olasılığa yaklaşır. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t2",
  "id": "mat-iki-kategorik-veri",
  "title": "İki Kategorik Değişken: İki Yönlü Tablo ve İlişkililik",
  "minutes": 45,
  "level": 2,
  "freq": 2,
  "summary": "İki kategorik değişkenli veriyi iki yönlü tabloda düzenlemeyi, toplamdaki ve koşullu göreli sıklıkları hesaplamayı, kümeli sütun grafiğiyle ilişkililiğe karar vermeyi ve ilişkiyi neden-sonuçla karıştıran yorumları çürütmeyi öğreneceksin.",
  "goals": [
    "Kategorik ve nicel veriyi ayırt eder; iki kategorik değişken arasındaki ilişkiye odaklanan araştırma soruları oluşturur.",
    "İki kategorik değişkenli veriyi iki yönlü tabloda düzenler; toplamdaki ve koşullu göreli sıklıkları hesaplar.",
    "Koşullu göreli sıklıkları ve kümeli sütun grafiklerini karşılaştırarak iki değişkenin ilişkili olup olmadığına karar verir.",
    "Başkalarının ilişkiye dayalı yorumlarındaki hata ve yanlılıkları tespit eder; yorumu verilerle çürütür ya da kabul eder."
  ],
  "outcomes": [
    {
      "code": "MAT.10.2.1",
      "text": "İki kategorik değişkenli veri ile çalışabilme ve iki kategorik değişken arasındaki ilişkililiğe dayalı karar verebilme"
    },
    {
      "code": "MAT.10.2.2",
      "text": "Başkaları tarafından oluşturulan iki kategorik değişkenli verilerin ilişkililiğine dayalı istatistiksel sonuç veya yorumları tartışabilme"
    }
  ],
  "sections": [
    {
      "h": "Kategorik ve nicel veri",
      "body": "Değerleri ölçerek ya da sayarak elde edilen sayılar olan değişken (boy, fatura tutarı, sayfa sayısı) **nicel**, değerleri gruplar ya da etiketler olan değişken (evet/hayır, metal/ametal, konut türü) **kategorik** değişkendir. Forma numarası sayı gibi görünse de kategoriktir; onunla ortalama almak anlamsızdır. Nicel bir değişken gruplanarak kategorik hâle getirilebilir: Fatura tutarı bir eşiğe göre “düşük” ve “yüksek” diye ayrılabilir.\n\n**İki kategorik değişkenli veri**, aynı gözlem birimlerinden (aynı kişi, hane, element ya da canlıdan) iki kategorik bilginin birlikte toplanmasıyla elde edilir. Bu verilerle ilişkiye odaklanan araştırma soruları kurarsın:\n\n- Apartmanda oturma ile evcil hayvan sahibi olma ilişkili mi?\n- Kitap okuma ile spor yapma ilişkili mi?\n- Elementlerde metal olma ile kübik kristal yapı ilişkili mi?\n- Omurgalı olma ile etçil beslenme ilişkili mi?\n\n> Tarihten: 9. yüzyıl bilgini Kindî, şifreli metindeki harflerin sıklığını dildeki olağan harf sıklıklarıyla karşılaştırarak şifre çözmeyi anlatmıştır. Sıklık analizi denen bu yöntem, kategorik veriyi sayıp karşılaştırmanın erken ve ünlü bir örneğidir."
    },
    {
      "h": "İki yönlü tablo ve toplamdaki göreli sıklık",
      "body": "Bir değişkenin kategorileri satırlara, diğerininki sütunlara yazılır. Her hücre, iki özelliği birlikte taşıyan birimlerin **sıklığını** (sayısını) gösterir; kenarlarda satır, sütun ve genel toplamlar yer alır. Bir ilçede 200 haneyle yapılan araştırma (fatura, belirlenen eşiğin altındaysa “düşük” sayılmıştır):\n\n| Güneş enerjisi sistemi | Fatura düşük | Fatura yüksek | Toplam |\n| --- | --- | --- | --- |\n| Kullanıyor | 48 | 12 | 60 |\n| Kullanmıyor | 42 | 98 | 140 |\n| Toplam | 90 | 110 | 200 |\n\n**Toplamdaki göreli sıklık** = hücre ÷ genel toplam. Sistemi kullanan ve faturası düşük olan hanelerin oranı 48/200 = 0,24, yani %24'tür. Tüm hücrelerin toplamdaki göreli sıklıkları toplanınca 1 (%100) elde edilir."
    },
    {
      "h": "Koşullu göreli sıklık ve kümeli sütun grafiği",
      "body": "**Koşullu göreli sıklık**, hücreyi kendi satır (ya da sütun) toplamına bölerek bulunur; yani yalnızca bir gruba bakarsın:\n\n- Kullananlarda faturası düşük olanlar: 48/60 = 0,80 → %80\n- Kullanmayanlarda faturası düşük olanlar: 42/140 = 0,30 → %30\n\nHer satırın koşullu yüzdeleri toplamı %100'dür (%80 + %20, %30 + %70).\n\n**Kümeli sütun grafiğinde** bağımsız değişkenin her kategorisi için bir küme çizilir; kümedeki sütunlar o grubun koşullu yüzdelerini gösterir. Örnekte “Kullanıyor” kümesinde %80 ve %20, “Kullanmıyor” kümesinde %30 ve %70 yüksekliğinde sütunlar bulunur. Kümelerin birbirinden belirgin biçimde farklı görünmesi ilişkinin işaretidir."
    },
    {
      "h": "İlişkililiğe karar vermek",
      "body": "Önce açıklayıcı olan **bağımsız** değişkeni (burada sistem kullanımı) ve incelenen **bağımlı** değişkeni (fatura tutarı) belirle. Sonra bağımsız değişkenin her kategorisi için bağımlı değişkenin koşullu göreli sıklıklarını karşılaştır:\n\n- Koşullu yüzdeler eşit ya da çok yakınsa değişkenler **ilişkisizdir**.\n- Belirgin biçimde farklıysa değişkenler **ilişkilidir**; fark büyüdükçe ilişki güçlenir.\n\nÖrnekte %80 ile %30 çok farklı olduğundan bu verilerde sistem kullanımı ile fatura tutarı ilişkilidir.\n\n> Dikkat: Düşük faturalı hane sayıları (48 ve 42) birbirine yakın görünür. Gruplar farklı büyüklükte olduğunda sayılar değil, koşullu yüzdeler karşılaştırılır."
    },
    {
      "h": "İlişki, neden-sonuç demek değildir",
      "body": "İki kategorik değişkenin ilişkili olması, birinin diğerine **neden olduğu** anlamına gelmez. Kitap okuyanlarda spor yapma oranı daha yüksek çıksa bile “Kitap okumak spor yaptırır.” diyemezsin; iki davranışı da etkileyen aile alışkanlıkları ya da boş zaman gibi **üçüncü bir etken** olabilir. Apartmanda oturanlarda evcil hayvan sahipliği düşük çıksa da bunu yalnızca konut türüne bağlayamazsın.\n\nSonuçlar ancak örneklemin temsil ettiği evrene genellenebilir. Yalnızca bir spor salonunda yapılan anket bütün gençler hakkında **yanlı** sonuç verir; tek okulun verisi ülke geneline taşınamaz."
    },
    {
      "h": "Başkalarının yorumlarını sorgula",
      "body": "Bir haberde ya da arkadaşının ödevinde ilişkiye dayalı bir yorum gördüğünde şunları kontrol et:\n\n1. Sayılar mı, koşullu yüzdeler mi karşılaştırılmış?\n2. Doğru koşula mı bakılmış? “Kitap okuyanların %60'ı spor yapıyor.” ile “Spor yapanların %60'ı kitap okuyor.” farklı bilgilerdir.\n3. İlişkiden neden-sonuç çıkarılmış mı?\n4. Örneklem yanlı mı, sonuç örneklemin dışına taşınmış mı?\n\nBir sorun bulursan yorumu verilerle **çürütürsün**; sorun yoksa yorumu **kabul edersin**.\n\n> TYT'de nasıl sorulur? Tablo verilir, koşullu yüzde hesaplatılır ve “Hangi yorum çıkarılamaz?” diye sorulur. “Kesinlikle”, “kanıtlar”, “neden olur” içeren ya da sonucu bütün topluma genelleyen seçeneğe dikkat et."
    }
  ],
  "keyPoints": [
    "Kategorik değişkenin değerleri gruplardır (evet/hayır, metal/ametal); nicel değişkenin değerleri ölçme ya da saymayla elde edilen sayılardır. Forma numarası gibi sayıyla kodlanan değerler kategoriktir.",
    "İki kategorik değişkenli veri, aynı gözlem birimlerinden iki kategorik bilginin birlikte toplanmasıyla oluşur ve iki yönlü tabloda düzenlenir.",
    "Toplamdaki göreli sıklık = hücre ÷ genel toplam; bütün hücrelerinkinin toplamı 1'dir (%100).",
    "Koşullu göreli sıklık = hücre ÷ kendi satır (ya da sütun) toplamı; bir satırdaki (sütundaki) koşullu yüzdelerin toplamı %100'dür.",
    "İlişkililik için bağımsız değişkenin her kategorisinde bağımlı değişkenin koşullu göreli sıklıkları karşılaştırılır.",
    "Koşullu yüzdeler eşit ya da çok yakınsa değişkenler ilişkisiz, belirgin biçimde farklıysa ilişkilidir.",
    "Kümeli sütun grafiğinde her küme bağımsız değişkenin bir kategorisini, kümedeki sütunlar o gruptaki koşullu yüzdeleri gösterir.",
    "İki kategorik değişkenin ilişkili olması aralarında neden-sonuç ilişkisi olduğu anlamına gelmez.",
    "Sonuçlar yalnızca örneklemin temsil ettiği evrene genellenebilir; yanlı örneklem yanlı sonuç verir."
  ],
  "pitfalls": [
    "Grup büyüklükleri farklıyken sayıları karşılaştırmak: 48 ile 42 yakın görünür ama koşullu yüzdeler %80 ile %30'dur.",
    "Koşulu ters çevirmek: “Kitap okuyanların %60'ı spor yapıyor.” ile “Spor yapanların %60'ı kitap okuyor.” aynı bilgi değildir.",
    "Koşullu yüzde istenirken hücreyi genel toplama bölmek, yani toplamdaki göreli sıklıkla karıştırmak.",
    "İlişkiden neden-sonuç çıkarmak: “kesinlikle”, “kanıtlar”, “neden olur” içeren yorumlar tablodan genellikle çıkarılamaz.",
    "Tek bir okul, salon ya da ilçeden toplanan veriyi bütün ülkeye genellemek.",
    "Karşılaştırma grubu olmadan (örneğin yalnızca spor yapanlara bakarak) ilişki hakkında yorum yapmak."
  ],
  "examples": [
    {
      "q": "Bir okulda 250 öğrenciye oturdukları konut türü ve evcil hayvan sahibi olup olmadıkları sorulmuştur.\n\n| Konut türü | Evcil hayvan var | Evcil hayvan yok | Toplam |\n| --- | --- | --- | --- |\n| Apartman | 30 | 120 | 150 |\n| Müstakil ev | 40 | 60 | 100 |\n| Toplam | 70 | 180 | 250 |\n\na) Apartmanda oturanların yüzde kaçı evcil hayvan sahibidir? b) Evcil hayvan sahiplerinin yüzde kaçı apartmanda oturur? c) Bu verilerde konut türü ile evcil hayvan sahipliği ilişkili midir?",
      "a": "1. a) Koşul “apartmanda oturanlar” olduğundan satır toplamına bölersin: 30/150 = 0,20 → %20.\n2. b) Koşul “evcil hayvan sahipleri” olduğundan sütun toplamına bölersin: 30/70 ≈ 0,429 → yaklaşık %42,9. Koşul değişince sonuç da değişti.\n3. c) Konut türü bağımsız, hayvan sahipliği bağımlı değişkendir. Müstakil evde oturanlarda oran 40/100 = 0,40 → %40.\n4. %20 ile %40 belirgin biçimde farklıdır; bu verilerde iki değişken **ilişkilidir**.\n5. Dikkat: “Apartmanda oturmak hayvan sahibi olmayı engeller.” denemez. Bahçe, yaşam alanı ya da apartman kuralları gibi başka etkenler olabilir; ayrıca veri tek okuldan toplandığı için sonuç yalnızca bu okul için yorumlanmalıdır."
    },
    {
      "q": "Okul gazetesinde şu yorum yer alıyor: “Anketimize göre spor yapan öğrencilerden 45'i, spor yapmayanlardan da 45'i düzenli kitap okuyor. Demek ki spor yapma ile kitap okuma arasında ilişki yoktur.” Ankete spor yapan 60, spor yapmayan 120 öğrenci katılmıştır. Bu yorumu verilerle değerlendir.",
      "a": "1. Tabloyu tamamla: Spor yapanlardan 45'i kitap okuyor, 15'i okumuyor (toplam 60); spor yapmayanlardan 45'i okuyor, 75'i okumuyor (toplam 120). Genel toplam 180'dir.\n2. Bağımsız değişken spor yapma, bağımlı değişken kitap okumadır. Koşullu göreli sıklıkları bul: spor yapanlarda 45/60 = 0,75 → %75; yapmayanlarda 45/120 = 0,375 → %37,5.\n3. Karşılaştır: %75 ile %37,5 çok farklıdır; bu verilerde değişkenler **ilişkilidir**.\n4. Hatayı adlandır: Gazete, grup büyüklükleri farklıyken sayıları (45 ve 45) karşılaştırmıştır. Yorum verilerle **çürütülür**.\n5. Doğru yorum: “Bu ankette spor yapanlarda kitap okuma oranı daha yüksektir.” Buradan “Spor yapmak kitap okutur.” sonucuna varmak ise neden-sonuç iddiası olacağından yine hatalı olur."
    }
  ],
  "quiz": [
    {
      "q": "Aşağıdaki araştırma sorularından hangisi, iki kategorik değişken arasındaki ilişkiyi incelemeye yöneliktir?",
      "choices": [
        "Öğrencilerin boy uzunluğu ile vücut ağırlığı arasında ilişki var mı?",
        "Bir sınıftaki öğrencilerin günlük uyku süresi ortalama kaç saattir?",
        "Hayvan türlerinde omurgalı olma ile etçil beslenme arasında ilişki var mı?",
        "Bir ilçedeki hanelerin aylık fatura tutarları nasıl dağılmaktadır?",
        "Öğrencilerin haftalık kitap okuma süresi ile deneme sınavı puanı arasında ilişki var mı?"
      ],
      "answer": 2,
      "why": "Omurgalı olma (omurgalı/omurgasız) ve beslenme türü (etçil/etçil değil) değerleri kategori olan iki değişkendir ve soru aralarındaki ilişkiyi araştırır. Boy, vücut ağırlığı, okuma süresi ve sınav puanı sayısal değerler olduğu için nicel değişkenlerdir; uyku süresi ve fatura tutarı soruları ise tek bir nicel değişkeni inceler."
    },
    {
      "q": "Bir lisede 200 öğrenciye “Düzenli kitap okur musun?” ve “Düzenli spor yapar mısın?” soruları sorulmuş, sonuçlar aşağıdaki tabloda verilmiştir.\n\n| Kitap okuma | Spor yapıyor | Spor yapmıyor | Toplam |\n| --- | --- | --- | --- |\n| Okuyor | 24 | 56 | 80 |\n| Okumuyor | 24 | 96 | 120 |\n| Toplam | 48 | 152 | 200 |\n\nBuna göre kitap okumayan öğrencilerin yüzde kaçı düzenli spor yapmaktadır?",
      "choices": [
        "%12",
        "%20",
        "%30",
        "%50",
        "%80"
      ],
      "answer": 1,
      "why": "Koşul “kitap okumayanlar” olduğu için hücre kendi satır toplamına bölünür: 24/120 = 0,20 → %20. %12 hücrenin genel toplama (24/200), %50 sütun toplamına (24/48) bölünmesiyle bulunur; %30 kitap okuyanlardaki orandır (24/80), %80 ise kitap okumayanlardan spor yapmayanların oranıdır (96/120)."
    },
    {
      "q": "Bir mahallede 300 hanenin konut türü ve evcil hayvan sahipliği incelenmiştir.\n\n| Konut türü | Evcil hayvan var | Evcil hayvan yok | Toplam |\n| --- | --- | --- | --- |\n| Apartman dairesi | 45 | 135 | 180 |\n| Müstakil ev | 30 | 90 | 120 |\n| Toplam | 75 | 225 | 300 |\n\nBu verilere göre aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Apartmanda oturanlarda evcil hayvan sahipliği daha yaygındır; çünkü 45, 30'dan büyüktür.",
        "Müstakil evde oturan hanelerin %40'ı evcil hayvan sahibidir.",
        "Hanelerin %45'i hem apartmanda oturmakta hem de evcil hayvan sahibidir.",
        "İki grupta da evcil hayvan sahibi hanelerin oranı %25 olduğundan bu verilerde konut türü ile evcil hayvan sahipliği ilişkisizdir.",
        "Bu veriler, apartmanda oturmanın evcil hayvan sahibi olmayı engellediğini kanıtlar."
      ],
      "answer": 3,
      "why": "Koşullu yüzdeler: apartmanda 45/180 = %25, müstakil evde 30/120 = %25. Oranlar eşit olduğundan bu verilerde değişkenler ilişkisizdir. 45 ile 30'u karşılaştırmak yanlıştır, çünkü grupların büyüklüğü farklıdır. 30/75 = %40, müstakil evde oturanların değil evcil hayvan sahiplerinin içindeki orandır; 45/300 ise %15'tir. Veriler ilişki göstermez; ilişki olsaydı bile neden-sonuç kanıtlamazdı."
    },
    {
      "q": "Bir ilçede rastgele seçilen 500 hanede güneş enerjisi sistemi kullanımı ile fatura tutarı (düşük/yüksek) incelenmiştir.\n\n| Güneş enerjisi sistemi | Fatura düşük | Fatura yüksek | Toplam |\n| --- | --- | --- | --- |\n| Kullanıyor | 70 | 30 | 100 |\n| Kullanmıyor | 120 | 280 | 400 |\n| Toplam | 190 | 310 | 500 |\n\nBuna göre aşağıdaki yorumlardan hangisi bu verilerden çıkarılamaz?",
      "choices": [
        "Sistemi kullanan hanelerin %70'inin faturası düşüktür.",
        "Sistemi kullanmayan hanelerin %70'inin faturası yüksektir.",
        "Hanelerin %14'ü hem sistemi kullanmakta hem de düşük fatura ödemektedir.",
        "Bu verilerde sistem kullanımı ile fatura tutarı arasında ilişki vardır.",
        "İlçedeki herhangi bir hane bu sistemi kurarsa faturası kesinlikle düşer."
      ],
      "answer": 4,
      "why": "70/100 = %70, 280/400 = %70 ve 70/500 = %14 doğrudan tablodan hesaplanır; koşullu yüzdeler (%70 ve 120/400 = %30) çok farklı olduğu için ilişki de vardır. Ancak ilişki neden-sonuç kanıtlamaz: Evin büyüklüğü, kişi sayısı, tüketim alışkanlıkları gibi başka etkenler de faturayı etkiler. “Herhangi bir hane” ve “kesinlikle” ifadeleri bu verilerle desteklenemez."
    },
    {
      "q": "Bir spor kulübü, salonuna gelen 200 üyeyle anket yapmış ve üyelerin %85'inin düzenli kitap okuduğunu belirlemiştir. Kulüp bu veriye dayanarak “Türkiye'deki gençlerin %85'i kitap okuyor; spor yapmak kitap okuma alışkanlığı kazandırıyor.” açıklamasını yapmıştır. Bu açıklamaya yöneltilebilecek en uygun eleştiri aşağıdakilerden hangisidir?",
      "choices": [
        "Örneklem yalnızca spor yapanlardan oluştuğu için yanlıdır; spor yapmayanlarla karşılaştırma yapılmadığından ilişki ve neden-sonuç hakkında yorum yapılamaz.",
        "Örneklemdeki 200 kişi gereğinden fazla olduğu için sonuçlar güvenilir değildir; araştırma daha az üyeyle tekrarlanmalıdır.",
        "Sonuç yüzde yerine kişi sayısıyla verilseydi açıklama hem ilişki hem de neden-sonuç bakımından doğru olurdu.",
        "Üyelerin %85'i kitap okuduğu ve bu oran %50'den büyük olduğu için açıklama istatistiksel olarak doğrudur.",
        "Kitap okuma nicel bir değişken olduğundan iki kategorik değişkenle yapılan bu araştırma geçersizdir."
      ],
      "answer": 0,
      "why": "Veriler yalnızca bir spor salonunun üyelerinden toplandığı için örneklem Türkiye'deki gençleri temsil etmez, yani yanlıdır. Spor yapmayan bir karşılaştırma grubu olmadan koşullu yüzdeler karşılaştırılamaz; bu yüzden ilişki bile gösterilemez, neden-sonuç ise hiç kanıtlanamaz. Örneklemin büyük olması sorun değildir; kişi sayısı vermek ya da oranın %50'yi geçmesi ilişki kanıtlamaz; “kitap okuyor/okumuyor” kategorik bir değişkendir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "İki Kategorik Değişken",
      "subtitle": "İki yönlü tablo ve ilişkililik",
      "say": "Merhaba! Güneş enerjisi kullanan evlerin faturası gerçekten daha mı düşük? Kitap okuyanlar daha çok mu spor yapıyor? Bu derste iki kategorik değişkeni aynı tabloda toplayacak, koşullu yüzdelerle karşılaştıracak ve aralarında ilişki olup olmadığına birlikte karar vereceğiz."
    },
    {
      "type": "compare",
      "title": "Kategorik mi, nicel mi?",
      "left": {
        "label": "Kategorik",
        "items": [
          "Evet / hayır",
          "Metal / ametal",
          "Konut türü",
          "Forma numarası"
        ]
      },
      "right": {
        "label": "Nicel",
        "items": [
          "Boy uzunluğu",
          "Fatura tutarı",
          "Okunan sayfa sayısı"
        ]
      },
      "say": "Önce veriyi tanıyalım. Değerleri gruplardan oluşan değişkene kategorik, ölçülerek ya da sayılarak elde edilen sayılardan oluşan değişkene nicel deriz. Forma numarası sayı gibi görünse de kategoriktir, çünkü onunla ortalama almak anlamsızdır. Fatura tutarı ise nicel bir değişkendir ama onu düşük ve yüksek diye gruplarsan kategorik olarak da inceleyebilirsin."
    },
    {
      "type": "bullets",
      "title": "İki yönlü tablo",
      "items": [
        "Satırlar: bir değişkenin kategorileri",
        "Sütunlar: diğer değişkenin kategorileri",
        "Hücre: iki özelliği birlikte taşıyanların sayısı",
        "Toplamdaki göreli sıklık: hücre ÷ genel toplam"
      ],
      "say": "İki yönlü tabloda bir değişkenin kategorileri satırlara, diğerininki sütunlara yazılır ve her hücre iki özelliği birlikte taşıyanların sayısını gösterir. İki yüz hanelik araştırmamızda güneş enerjisi kullanan ve faturası düşük olan kırk sekiz hane var. Bu sayıyı genel toplama bölersen toplamdaki göreli sıklığı, yani yüzde yirmi dördü bulursun."
    },
    {
      "type": "formula",
      "title": "Koşullu göreli sıklık",
      "formula": "Koşullu göreli sıklık = hücre ÷ grup toplamı",
      "note": "Kullananlar: 48/60 = %80 · Kullanmayanlar: 42/140 = %30",
      "say": "Koşullu göreli sıklıkta yalnızca bir gruba odaklanırsın ve hücredeki sayıyı kendi satırının ya da sütununun toplamına bölersin. Güneş enerjisi kullanan altmış haneden kırk sekizinin faturası düşük, bu da yüzde seksen eder. Kullanmayan yüz kırk haneden ise yalnızca kırk ikisinin faturası düşük, yani yüzde otuz."
    },
    {
      "type": "steps",
      "title": "İlişkiye nasıl karar verirsin?",
      "items": [
        "Bağımsız ve bağımlı değişkeni belirle",
        "Her grup için koşullu yüzdeleri hesapla",
        "Kümeli sütun grafiğinde yan yana koy",
        "Yakınsa ilişkisiz, belirgin farklıysa ilişkili"
      ],
      "say": "Önce hangi değişkenin diğerini açıkladığını belirle. Sonra bağımsız değişkenin her grubu için koşullu yüzdeleri hesapla ve kümeli sütun grafiğinde yan yana koy. Yüzdeler çok yakınsa değişkenler ilişkisizdir, belirgin bir fark varsa ilişkilidir. Gruplar farklı büyüklükteyse sayıları değil, mutlaka yüzdeleri karşılaştır."
    },
    {
      "type": "compare",
      "title": "İlişki, neden-sonuç değildir",
      "left": {
        "label": "Söylenebilir",
        "items": [
          "Bu verilerde iki değişken ilişkili",
          "Kullananlarda düşük fatura oranı yüksek"
        ]
      },
      "right": {
        "label": "Söylenemez",
        "items": [
          "Biri diğerine kesinlikle neden olur",
          "Sonuç tüm ülke için geçerlidir"
        ]
      },
      "say": "İki değişkenin ilişkili olması, birinin diğerine neden olduğu anlamına gelmez. Kitap okuyanlar daha çok spor yapıyor olabilir ama ikisini de etkileyen aile alışkanlıkları gibi üçüncü bir etken bulunabilir. Ayrıca yalnızca bir okuldan ya da bir spor salonundan toplanan veriyi bütün gençlere genelleyemezsin, çünkü bu örneklem onları temsil etmez."
    },
    {
      "type": "example",
      "title": "Yorumu sorgula",
      "q": "Gazete: “Spor yapanlardan da yapmayanlardan da 45'er kişi kitap okuyor; ilişki yok.” Gruplar 60 ve 120 kişi. Yorum doğru mu?",
      "a": "Spor yapanlar: 45/60 = %75. Yapmayanlar: 45/120 = %37,5. Yüzdeler çok farklı; ilişki var, yorum hatalı.",
      "say": "Bir okul gazetesi, spor yapan ve yapmayan gruplarda kitap okuyan sayısı eşit diye ilişki yok demiş. Ama gruplar altmış ve yüz yirmi kişi. Koşullu yüzdelere bakınca spor yapanların yüzde yetmiş beşi, yapmayanların ise yüzde otuz yedi buçuğu kitap okuyor. Yani bu verilerde ilişki var ve gazetenin yorumu hatalı."
    },
    {
      "type": "summary",
      "title": "Özet",
      "items": [
        "İki yönlü tablo: sıklıklar ve toplamlar",
        "Koşullu yüzde: hücre ÷ grup toplamı",
        "Yüzdeler belirgin farklıysa ilişki var",
        "İlişki, neden-sonuç demek değildir",
        "Örneklemin dışına genelleme yapma"
      ],
      "say": "Özetleyelim. İki kategorik değişkeni iki yönlü tabloda toplar, bağımsız değişkenin her grubu için koşullu yüzdeleri hesaplayıp karşılaştırırsın. Yüzdeler belirgin biçimde farklıysa ilişki vardır ama bu bir neden sonuç ilişkisi değildir; sonucu örneklemin temsil etmediği topluluklara da genelleme. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t5",
  "id": "mat-sayma-permutasyon",
  "title": "Sayma Yöntemleri ve Permütasyon",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Toplama ve çarpma yoluyla saymayı, faktöriyeli, sıralı dizilişleri (permütasyon), tekrarlı ve dairesel permütasyonu ve yan yana olma koşullu soruları öğreneceksin.",
  "goals": [
    "Bir sayma probleminde toplama ve çarpma ilkelerinden hangisinin kullanılacağına karar verir.",
    "Faktöriyel ve permütasyonla sıralı dizilişlerin sayısını hesaplar.",
    "Özdeş nesneler içeren dizilişleri tekrarlı permütasyonla sayar.",
    "Yuvarlak masa düzenlerini dairesel permütasyonla hesaplar."
  ],
  "outcomes": [
    {
      "code": "MAT.10.5.1",
      "text": "Sayma stratejileri kullanarak problem çözebilme"
    }
  ],
  "sections": [
    {
      "h": "Toplama ve çarpma yoluyla sayma",
      "body": "Sayma problemlerinin hepsi iki temel ilkeye dayanır:\n\n- **Toplama ilkesi:** Seçenekler ayrık ise (ya … ya da) sayılar toplanır. Bir kantinde 4 çeşit tatlı ve 3 çeşit içecek varsa yalnızca bir ürün almak isteyen öğrencinin 4 + 3 = 7 seçeneği vardır.\n- **Çarpma ilkesi:** Seçimler art arda yapılıyorsa (ve) sayılar çarpılır. Bir tatlı **ve** bir içecek almak isteyen öğrencinin 4 · 3 = 12 seçeneği vardır.\n\nRakam sorularında kısıtlı basamaktan başla. {0, 1, 2, 3, 4, 5} rakamlarıyla yazılabilecek, rakamları farklı üç basamaklı sayılarda yüzler basamağına 0 gelemez (5 seçenek), onlar basamağına kalan 5, birler basamağına kalan 4 rakam gelir: 5 · 5 · 4 = 100. Tek ya da çift olma gibi ek koşullarda birler basamağını ayrı durumlara bölmek gerekebilir; özellikle 0'ın birler basamağında olduğu durumu ayrı say.\n\nTekrara izin verilen durumlarda her adımın seçenek sayısı azalmaz. 4 haneli bir telefon kilidi şifresi, rakamlar tekrar edebiliyorsa 10⁴ = 10.000, rakamların farklı olması gerekiyorsa 10 · 9 · 8 · 7 = 5040 farklı şekilde oluşturulabilir. Güvenlik uygulamalarının uzun ve çeşitli karakterli şifre istemesinin nedeni de budur."
    },
    {
      "h": "Faktöriyel",
      "body": "1'den n'ye kadar olan doğal sayıların çarpımına **n faktöriyel** denir: `n! = 1 · 2 · 3 · … · n`\n\n- `0! = 1` ve `1! = 1`\n- `n! = n · (n − 1)!`; örneğin 7! = 7 · 6!. Faktöriyelli kesirleri sadeleştirirken bu özelliği kullan: 10! / 8! = 10 · 9 = 90.\n- Sık kullanılan değerler: 3! = 6, 4! = 24, 5! = 120, 6! = 720, 7! = 5040."
    },
    {
      "h": "Permütasyon (sıralı diziliş)",
      "body": "n farklı nesnenin bir sıraya dizilişlerinin sayısı **n!** olur. n farklı nesneden r tanesi seçilip sıralanacaksa **r'li permütasyon** kullanılır:\n\n`P(n, r) = n! / (n − r)!`\n\nPermütasyonda **sıra önemlidir**. 7 kişilik bir kulüpten başkan, başkan yardımcısı ve sekreter seçmek P(7, 3) = 7 · 6 · 5 = 210 yolla yapılır; çünkü aynı üç kişi farklı görevlere gelirse farklı bir sonuç oluşur.\n\nKoşullu dizilişlerde iki kural çok iş görür:\n\n- **Yan yana olmalılar:** Bu nesneleri tek bir blok say, bloğu diğerleriyle diz, sonra blok içini kendi arasında sırala.\n- **Yan yana olmasınlar:** Tüm dizilişlerden yan yana oldukları dizilişleri çıkar."
    },
    {
      "h": "Tekrarlı ve dairesel permütasyon",
      "body": "Özdeş nesneler yer değiştirince yeni bir diziliş oluşmaz. n nesnenin n₁ tanesi bir türden, n₂ tanesi başka bir türden özdeş ise diziliş sayısı:\n\n`n! / (n₁! · n₂! · …)`\n\nANKARA kelimesinin 6 harfinden 3'ü A olduğu için bu harflerle 6! / 3! = 120 farklı kelime yazılır.\n\nn farklı nesnenin **yuvarlak bir masa** etrafındaki dizilişlerinde başlangıç noktası yoktur; bir kişi sabitlenir, kalanlar sıralanır: `(n − 1)!`. 6 kişi yuvarlak bir masaya 5! = 120 farklı şekilde oturur. Anahtarlık ya da kolye gibi ters çevrilebilen dizilişlerde sağ ve sol ayırt edilemediği için sonuç ikiye bölünür: `(n − 1)! / 2`.\n\n> TYT'de nasıl sorulur? Bir oturma düzeni, şifre oluşturma ya da yarışma sıralaması bağlamı verilir. Önce \"Sıra önemli mi?\" sorusunu sor: Önemliyse permütasyon, önemsizse kombinasyon kullanılır."
    }
  ],
  "keyPoints": [
    "Ayrık seçenekler (ya … ya da) toplanır, art arda seçimler (ve) çarpılır.",
    "0! = 1, 1! = 1 ve n! = n · (n − 1)!",
    "n farklı nesne n! farklı şekilde sıralanır.",
    "P(n, r) = n! / (n − r)! (sıra önemli)",
    "Tekrarlı permütasyon: n! / (n₁! · n₂! · …)",
    "Dairesel permütasyon: (n − 1)!; ters çevrilebilen dizilişte (n − 1)! / 2",
    "Yan yana olsun: blok yap ve blok içini sırala; yan yana olmasın: tümden çıkar.",
    "Rakam sorularında 0 en büyük basamağa gelemez; kısıtlı basamaktan başla."
  ],
  "pitfalls": [
    "Rakam sorularında 0'ın en büyük basamağa gelemeyeceğini unutmak.",
    "Yan yana koşulunda blok içindeki sıralamayı (2! gibi) çarpmayı unutmak.",
    "Yuvarlak masada n! kullanmak; dönmeyle elde edilen dizilişler aynıdır.",
    "Ya … ya da durumlarında çarpmak, ve durumlarında toplamak.",
    "Özdeş harfleri olan kelimelerde tekrar eden harflerin faktöriyellerine bölmeyi unutmak."
  ],
  "examples": [
    {
      "q": "Ali ve Ece'nin de aralarında bulunduğu 5 kişi bir sıraya dizilecektir. Ali ile Ece'nin yan yana olmadığı kaç farklı diziliş vardır?",
      "a": "Tüm dizilişler: 5! = 120.\n\nYan yana oldukları dizilişler: Ali ile Ece'yi tek blok sayarsak 4 birim 4! = 24 şekilde dizilir; blok içinde 2! = 2 sıralama vardır: 24 · 2 = 48.\n\nYan yana olmadıkları dizilişler: `120 − 48 = 72`"
    },
    {
      "q": "ANKARA kelimesinin harfleri kullanılarak üç A harfinin yan yana olduğu kaç farklı kelime yazılabilir?",
      "a": "Üç A'yı tek bir blok (AAA) sayalım. Dizilecek birimler AAA, N, K ve R'dir. Bunlar birbirinden farklı olduğu için 4! = 24 diziliş vardır.\n\nA'lar özdeş olduğundan blok içinde ayrıca sıralama yapılmaz. Cevap: **24**."
    }
  ],
  "quiz": [
    {
      "q": "{0, 1, 2, 3, 4} kümesinin elemanları kullanılarak rakamları birbirinden farklı üç basamaklı kaç çift sayı yazılabilir?",
      "choices": [
        "24",
        "36",
        "30",
        "18",
        "48"
      ],
      "answer": 2,
      "why": "Birler basamağı 0 ise yüzler basamağı için 4, onlar basamağı için 3 seçenek vardır: 12 sayı. Birler basamağı 2 ya da 4 ise yüzler basamağına 0 ve birlerdeki rakam gelemez (3 seçenek), onlar basamağına kalan 3 rakam gelir: 2 · 3 · 3 = 18. Toplam 12 + 18 = 30."
    },
    {
      "q": "KELEBEK kelimesinin harfleri yer değiştirilerek anlamlı ya da anlamsız kaç farklı kelime yazılabilir?",
      "choices": [
        "840",
        "210",
        "5040",
        "420",
        "630"
      ],
      "answer": 3,
      "why": "7 harfin 2'si K, 3'ü E'dir. Diziliş sayısı 7! / (2! · 3!) = 5040 / 12 = 420 olur."
    },
    {
      "q": "Anne, baba ve 4 çocuktan oluşan bir aile yuvarlak bir masanın etrafına oturacaktır. Anne ile baba yan yana oturmak istediğine göre kaç farklı oturma düzeni oluşturulabilir?",
      "choices": [
        "24",
        "120",
        "96",
        "240",
        "48"
      ],
      "answer": 4,
      "why": "Anne ile babayı tek blok sayarsak masada 5 birim olur ve bunlar (5 − 1)! = 24 şekilde oturur. Blok içinde anne ile baba 2! = 2 şekilde yer değiştirir: 24 · 2 = 48."
    },
    {
      "q": "Bir okul kantininde 3 çeşit sandviç, 4 çeşit içecek ve 2 çeşit meyve vardır. Bir öğrenci bir sandviç ve yanına ya bir içecek ya da bir meyve alacaktır. Öğrenci kaç farklı seçim yapabilir?",
      "choices": [
        "24",
        "18",
        "9",
        "12",
        "36"
      ],
      "answer": 1,
      "why": "Sandviçin yanına içecek ya da meyveden yalnızca biri alınacağı için 4 + 2 = 6 seçenek vardır (toplama ilkesi). Sandviç seçimiyle birlikte 3 · 6 = 18 olur (çarpma ilkesi). 24 sonucu, üç üründen birer tane alındığı durumdur."
    },
    {
      "q": "6 sporcunun katıldığı bir koşu yarışında birinci, ikinci ve üçüncü kaç farklı şekilde belirlenebilir? (Eşit derece yoktur.)",
      "choices": [
        "120",
        "20",
        "216",
        "60",
        "720"
      ],
      "answer": 0,
      "why": "Sıra önemli olduğu için permütasyon kullanılır: P(6, 3) = 6 · 5 · 4 = 120. 20 sonucu kombinasyondur ve derecelerin sırasını dikkate almaz."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Sayma ve Permütasyon",
      "subtitle": "Sıra önemliyse diz",
      "say": "Merhaba! Bu derste saymanın iki temel ilkesini, faktöriyeli ve permütasyonu öğreneceğiz. Rakam soruları, kelime dizilişleri ve yuvarlak masa problemleri TYT'nin sevdiği konulardır; hepsini adım adım çözeceğiz."
    },
    {
      "type": "compare",
      "title": "İki temel ilke",
      "left": {
        "label": "Toplama (ya … ya da)",
        "items": [
          "Ayrık seçenekler",
          "4 tatlı ya da 3 içecek: 7"
        ]
      },
      "right": {
        "label": "Çarpma (ve)",
        "items": [
          "Art arda seçimler",
          "1 tatlı ve 1 içecek: 12"
        ]
      },
      "say": "Seçeneklerden yalnızca biri yapılacaksa sayıları toplarız: dört tatlıdan ya da üç içecekten biri yedi seçenek eder. Seçimler art arda yapılıyorsa çarparız: bir tatlı ve bir içecek on iki farklı seçim demektir."
    },
    {
      "type": "formula",
      "title": "Faktöriyel",
      "formula": "n! = 1 · 2 · 3 · … · n",
      "note": "0! = 1; 1! = 1; n! = n · (n − 1)!",
      "say": "n faktöriyel, birden n'ye kadar olan doğal sayıların çarpımıdır. Sıfır faktöriyel ve bir faktöriyel, ikisi de bire eşittir. Faktöriyelli kesirlerde büyük faktöriyeli küçüğe kadar açarak sadeleştiririz."
    },
    {
      "type": "formula",
      "title": "r'li permütasyon",
      "formula": "P(n, r) = n! / (n − r)!",
      "note": "Sıra önemli: başkan, yardımcı, sekreter",
      "say": "n farklı nesneden r tanesini seçip sıraladığımızda permütasyon kullanırız. Yedi kişiden başkan, yardımcı ve sekreter seçmek yedi çarpı altı çarpı beş, yani iki yüz on farklı yolla yapılır."
    },
    {
      "type": "bullets",
      "title": "Özel dizilişler",
      "items": [
        "Özdeş nesneler: n! / (n₁! · n₂!)",
        "Yuvarlak masa: (n − 1)!",
        "Yan yana: blok yap, içini sırala",
        "Yan yana olmasın: tümden çıkar"
      ],
      "say": "Özdeş nesneler varsa toplam faktöriyeli, tekrar edenlerin faktöriyellerine böleriz. Yuvarlak masada bir kişiyi sabitleyip kalanları sıralarız. Yan yana olacakları tek blok sayarız; yan yana olmasın deniyorsa tüm durumlardan yan yana olanları çıkarırız."
    },
    {
      "type": "example",
      "title": "Yuvarlak masa",
      "q": "5 arkadaş yuvarlak masada; Ali ile Ece yan yana. Kaç düzen var?",
      "a": "(4 − 1)! · 2! = 6 · 2 = 12",
      "say": "Ali ile Ece'yi tek blok sayınca masada dört birim kalır. Yuvarlak masada bunlar üç faktöriyel, yani altı şekilde oturur. Ali ile Ece kendi aralarında iki şekilde yer değiştirir; sonuç on iki olur."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Ya da → topla, ve → çarp",
        "Sıra önemli → permütasyon",
        "Özdeşler → faktöriyellerine böl",
        "Yuvarlak masa → (n − 1)!"
      ],
      "say": "Özetleyelim: Ya da gördüğünde topla, ve gördüğünde çarp. Sıra önemliyse permütasyon kullan. Özdeş nesnelerde tekrar sayılarının faktöriyellerine böl. Yuvarlak masada bir kişiyi sabitle. Şimdi mini teste geçebilirsin!"
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t5",
  "id": "mat-kombinasyon",
  "title": "Kombinasyon ve Uygulamaları",
  "minutes": 50,
  "level": 2,
  "freq": 2,
  "summary": "Sıranın önemsiz olduğu seçimleri kombinasyonla saymayı, kombinasyonun özelliklerini, grup oluşturma ve geometri uygulamalarını öğreneceksin.",
  "goals": [
    "Bir seçim probleminde sıranın önemli olup olmadığına karar verir.",
    "Kombinasyon değerlerini ve özelliklerini kullanarak hesaplama yapar.",
    "Koşullu grup oluşturma problemlerini durumlara ayırarak çözer.",
    "Nokta, doğru ve çokgen sorularında kombinasyonu uygular."
  ],
  "outcomes": [
    {
      "code": "MAT.10.5.1",
      "text": "Sayma stratejileri kullanarak problem çözebilme"
    }
  ],
  "sections": [
    {
      "h": "Kombinasyon nedir?",
      "body": "n farklı nesneden r tanesinin **sırası önemsiz** biçimde seçilmesine **r'li kombinasyon** denir:\n\n`C(n, r) = n! / (r! · (n − r)!)`\n\nPermütasyonla ilişkisi: Seçilen r nesne kendi arasında r! şekilde sıralanabildiği için `P(n, r) = C(n, r) · r!` olur. 7 kişiden 3 kişilik bir **komisyon** seçmek C(7, 3) = 35 yolla yapılır; aynı 7 kişiden **başkan, yardımcı ve sekreter** seçmek ise 35 · 3! = 210 yolla yapılır.\n\nKombinasyon aynı zamanda alt küme sayısıdır: n elemanlı bir kümenin r elemanlı alt kümelerinin sayısı C(n, r) olur. Kümede elemanların sırası önemli olmadığı için {a, b} ile {b, a} aynı kümedir."
    },
    {
      "h": "Temel özellikler",
      "body": "Hesaplarda en çok şu özellikler kullanılır:\n\n- `C(n, 0) = C(n, n) = 1`\n- `C(n, 1) = C(n, n − 1) = n`\n- `C(n, 2) = n(n − 1) / 2`\n- **Simetri:** `C(n, r) = C(n, n − r)`. Örneğin C(10, 8) = C(10, 2) = 45.\n- `C(n, a) = C(n, b)` ise **a = b ya da a + b = n** olur.\n- `C(n, 0) + C(n, 1) + … + C(n, n) = 2ⁿ` (tüm alt kümelerin sayısı)\n- Pascal özdeşliği: `C(n, r) + C(n, r + 1) = C(n + 1, r + 1)`\n\nHesap yaparken küçük olan alt değeri kullan: C(12, 9) yerine C(12, 3) = (12 · 11 · 10) / (3 · 2 · 1) = 220 hesaplanır."
    },
    {
      "h": "Grup oluşturma problemleri",
      "body": "Farklı gruplardan seçim yapılıyorsa her gruptaki seçimler çarpılır. 5 kız ve 4 erkek arasından 2 kız ve 2 erkekten oluşan bir ekip C(5, 2) · C(4, 2) = 10 · 6 = 60 şekilde seçilir.\n\n- **Belirli bir kişi kesin bulunsun:** O kişiyi ekibe al, kalan yerleri diğerlerinden seç: C(n − 1, r − 1).\n- **Belirli bir kişi bulunmasın:** O kişiyi listeden çıkar: C(n − 1, r).\n- **En az koşulu:** Ya durumlara ayırıp topla ya da tüm seçimlerden istenmeyen durumları çıkar.\n- **Seç ve sırala:** Önce kombinasyonla seç, sonra seçilenleri r! ile sırala.\n\nGünlük hayattan bir bağlam: n takımlı bir ligde her takım diğerleriyle bir kez karşılaşırsa maç sayısı C(n, 2) olur. 18 takımlı tek devreli bir ligde C(18, 2) = 153 maç oynanır; çift devrede bu sayı 306'dır."
    },
    {
      "h": "Geometri uygulamaları",
      "body": "Herhangi üçü aynı doğru üzerinde olmayan n nokta ile çizilebilecek doğru sayısı C(n, 2), üçgen sayısı C(n, 3) olur.\n\nNoktaların bir kısmı aynı doğru üzerindeyse fazla sayılanlar düzeltilir. 8 noktadan 4'ü aynı doğru üzerinde ise:\n\n- Üçgen sayısı: C(8, 3) − C(4, 3) = 56 − 4 = 52 (doğrusal üç nokta üçgen oluşturmaz).\n- Doğru sayısı: C(8, 2) − C(4, 2) + 1 = 28 − 6 + 1 = 23 (doğrusal noktalar tek bir doğru belirler).\n\nn kenarlı bir çokgenin köşegen sayısı `C(n, 2) − n = n(n − 3) / 2` olur. Düzlemdeki n doğru en çok C(n, 2) noktada kesişir.\n\n> TYT'de nasıl sorulur? Bir ekip, komite, menü ya da turnuva bağlamı verilir. İlk soru hep aynıdır: \"Seçilenlerin sırası ya da görevi farklı mı?\" Farklı değilse kombinasyon kullan."
    }
  ],
  "keyPoints": [
    "C(n, r) = n! / (r! · (n − r)!): sıra önemsiz seçim.",
    "P(n, r) = C(n, r) · r!",
    "C(n, r) = C(n, n − r); C(n, a) = C(n, b) ise a = b ya da a + b = n",
    "C(n, 0) + C(n, 1) + … + C(n, n) = 2ⁿ",
    "Belirli kişi kesin bulunsun: C(n − 1, r − 1); bulunmasın: C(n − 1, r)",
    "Doğru sayısı C(n, 2), üçgen sayısı C(n, 3); doğrusal noktalar için düzeltme yapılır.",
    "n kenarlı çokgenin köşegen sayısı n(n − 3) / 2",
    "Tek devreli ligde maç sayısı C(n, 2)"
  ],
  "pitfalls": [
    "Görev dağılımı olan seçimlerde (başkan, yardımcı) kombinasyonla yetinip r! ile çarpmayı unutmak.",
    "En az koşulunda bir kişiyi önce seçip kalanları serbestçe seçerek aynı grubu birden fazla saymak.",
    "Doğrusal noktalardan doğru sayısını hesaplarken o doğrunun kendisini (+1) eklemeyi unutmak.",
    "C(n, a) = C(n, b) eşitliğinde yalnızca a = b durumunu düşünmek."
  ],
  "examples": [
    {
      "q": "5 kız ve 4 erkek öğrenci arasından 2 kız ve 2 erkekten oluşan bir ekip seçilecek, sonra bu 4 kişi bir fotoğraf için yan yana dizilecektir. Kaç farklı fotoğraf oluşabilir?",
      "a": "Seçim: `C(5, 2) · C(4, 2) = 10 · 6 = 60`\n\nSeçilen 4 kişinin dizilişi: 4! = 24.\n\nToplam: `60 · 24 = 1440`. Seçmek kombinasyon, dizmek permütasyondur."
    },
    {
      "q": "C(n, 4) = C(n, 6) olduğuna göre C(n, 2) kaçtır?",
      "a": "4 ≠ 6 olduğundan simetri özelliği gereği 4 + 6 = n, yani n = 10 olur.\n\n`C(10, 2) = (10 · 9) / 2 = 45`"
    }
  ],
  "quiz": [
    {
      "q": "C(n, 2) = 28 olduğuna göre n kaçtır?",
      "choices": [
        "7",
        "14",
        "28",
        "8",
        "9"
      ],
      "answer": 3,
      "why": "n(n − 1) / 2 = 28 ⇒ n(n − 1) = 56 = 8 · 7 ⇒ n = 8."
    },
    {
      "q": "Bir sınıfta 6 kız ve 5 erkek öğrenci vardır. Bilim şenliği için en az 2 kız öğrencinin bulunduğu 3 kişilik bir ekip kaç farklı şekilde seçilebilir?",
      "choices": [
        "75",
        "165",
        "100",
        "120",
        "95"
      ],
      "answer": 4,
      "why": "2 kız ve 1 erkek: C(6, 2) · C(5, 1) = 15 · 5 = 75. 3 kız: C(6, 3) = 20. Toplam 75 + 20 = 95. Kontrol: Tüm seçimler C(11, 3) = 165; hiç kız olmayan C(5, 3) = 10, bir kızlı 6 · C(5, 2) = 60 seçim vardır; 165 − 70 = 95."
    },
    {
      "q": "16 takımın yer aldığı bir futbol liginde her takım diğer her takımla bir kez kendi sahasında, bir kez rakip sahada karşılaşmaktadır. Ligde toplam kaç maç oynanır?",
      "choices": [
        "240",
        "120",
        "256",
        "480",
        "224"
      ],
      "answer": 0,
      "why": "Tek devrede her iki takım bir kez karşılaşır: C(16, 2) = 120 maç. Çift devrede bu sayı iki katına çıkar: 240. Aynı sonuç, ev sahibi ve konuk takımın sıralı seçimi olan P(16, 2) = 16 · 15 ile de bulunur."
    },
    {
      "q": "Bir düzlemde 9 nokta vardır ve bu noktalardan yalnızca 4 tanesi aynı doğru üzerindedir. Köşeleri bu noktalardan seçilen kaç farklı üçgen çizilebilir?",
      "choices": [
        "84",
        "76",
        "80",
        "72",
        "88"
      ],
      "answer": 2,
      "why": "Tüm üçlü seçimler C(9, 3) = 84 tanedir. Aynı doğru üzerindeki 4 noktadan seçilen C(4, 3) = 4 üçlü üçgen oluşturmaz: 84 − 4 = 80."
    },
    {
      "q": "7 kişilik bir arkadaş grubundan 4 kişilik bir proje ekibi seçilecektir. Ayşe'nin ekipte kesinlikle bulunduğu, Burak'ın ise bulunmadığı kaç farklı ekip oluşturulabilir?",
      "choices": [
        "20",
        "10",
        "15",
        "35",
        "5"
      ],
      "answer": 1,
      "why": "Ayşe ekibe alınır, Burak listeden çıkarılır. Geriye kalan 5 kişiden 3 kişi seçilir: C(5, 3) = 10."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Kombinasyon",
      "subtitle": "Sıra önemsizse seç",
      "say": "Merhaba! Bu derste kombinasyonu, yani sıranın önemli olmadığı seçimleri sayacağız. Ekip kurma, turnuva ve geometri sorularında kombinasyonu nasıl kullanacağını adım adım göreceksin. Permütasyonla farkını da örneklerle netleştireceğiz."
    },
    {
      "type": "compare",
      "title": "Permütasyon mu, kombinasyon mu?",
      "left": {
        "label": "Permütasyon",
        "items": [
          "Sıra ya da görev önemli",
          "Başkan, yardımcı, sekreter",
          "7 kişiden: 210"
        ]
      },
      "right": {
        "label": "Kombinasyon",
        "items": [
          "Sıra önemsiz",
          "Üç kişilik komisyon",
          "7 kişiden: 35"
        ]
      },
      "say": "Yedi kişiden başkan, yardımcı ve sekreter seçersek görevler farklı olduğu için sıra önemlidir; iki yüz on yol vardır. Aynı yedi kişiden üç kişilik bir komisyon seçersek görev yoktur; yalnızca otuz beş yol vardır."
    },
    {
      "type": "formula",
      "title": "Kombinasyon formülü",
      "formula": "C(n, r) = n! / (r! · (n − r)!)",
      "note": "P(n, r) = C(n, r) · r!",
      "say": "n nesneden r tanesini seçme sayısı, n faktöriyelin, r faktöriyel ile n eksi r faktöriyelin çarpımına bölünmesiyle bulunur. Seçtiklerimizi sonra sıralarsak r faktöriyel ile çarparak permütasyona ulaşırız."
    },
    {
      "type": "bullets",
      "title": "Bilmen gereken özellikler",
      "items": [
        "C(n, 0) = C(n, n) = 1",
        "C(n, r) = C(n, n − r)",
        "C(n, a) = C(n, b) ⇒ a = b ya da a + b = n",
        "Tüm kombinasyonların toplamı 2ⁿ"
      ],
      "say": "n nesneden hiçbirini seçmenin de hepsini seçmenin de tek yolu vardır. r tane seçmek, seçilmeyecek n eksi r taneyi belirlemekle aynıdır. Bu yüzden iki kombinasyon eşitse ya alt değerler eşittir ya da toplamları n'dir."
    },
    {
      "type": "example",
      "title": "Ekip seçimi",
      "q": "5 kız, 4 erkek: 2 kız ve 2 erkekli ekip kaç türlü seçilir?",
      "a": "C(5, 2) · C(4, 2) = 10 · 6 = 60",
      "say": "Kızlardan ikisini on farklı yolla, erkeklerden ikisini altı farklı yolla seçeriz. Seçimler art arda yapıldığı için sonuçları çarparız ve altmış farklı ekip buluruz. Ekip sıraya dizilecekse ayrıca dört faktöriyelle çarparız."
    },
    {
      "type": "bullets",
      "title": "Geometride kombinasyon",
      "items": [
        "Doğru sayısı: C(n, 2)",
        "Üçgen sayısı: C(n, 3)",
        "Doğrusal noktalar için düzelt",
        "Köşegen sayısı: n(n − 3) / 2"
      ],
      "say": "Herhangi üçü aynı doğru üzerinde olmayan noktalardan iki tane seçmek bir doğru, üç tane seçmek bir üçgen verir. Aynı doğru üzerindeki noktalar varsa onlardan oluşan üçlüleri üçgen sayısından çıkarırız."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Sıra önemsiz → kombinasyon",
        "Seç, sonra sırala → C · r!",
        "En az → durumlara ayır ya da tümleyen",
        "Doğrusal noktaları düzelt"
      ],
      "say": "Özetleyelim: Sıra önemsizse kombinasyon kullan. Seçtikten sonra dizeceksen r faktöriyelle çarp. En az içeren sorularda durumlara ayır ya da tümleyenden git. Geometri sorularında doğrusal noktaları unutma. Şimdi mini test zamanı!"
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t5",
  "id": "mat-cebirsel-algoritmalar",
  "title": "Cebirsel ve Fonksiyonel İşlemlerin Algoritmaları",
  "minutes": 40,
  "level": 2,
  "freq": 1,
  "summary": "Cebirsel ve fonksiyonel işlemleri doğal dil, akış şeması ve sözde kodla yazmayı; koşul ve döngü kurmayı, sözde kodda iz sürmeyi ve aralığı ikiye bölerek yaklaşık değer bulmayı öğreneceksin.",
  "goals": [
    "Problem durumlarındaki cebirsel ve fonksiyonel işlemlerin algoritmik yapısını doğal dil, akış şeması ve sözde kodla ortaya koyar.",
    "\"İse\" bağlacını ve niceleyicileri kullanarak olası tüm durumları kapsayan koşullu algoritmalar yapılandırır.",
    "Döngü içeren sözde kodlarda iz sürerek basamak sayısı, faktöriyel ve fonksiyon değeri gibi çıktıları hesaplar.",
    "Aralığı ikiye bölme yöntemiyle bir fonksiyonun sıfırını ve kareköklü bir sayının yaklaşık değerini bulur."
  ],
  "outcomes": [
    {
      "code": "MAT.10.5.2",
      "text": "Cebirsel ve fonksiyonel işlemleri algoritmik bir dille yapılandırabilme"
    }
  ],
  "sections": [
    {
      "h": "Algoritma ve üç gösterim biçimi",
      "body": "**Algoritma**, bir problemi çözmek için izlenen sonlu sayıda, açık ve sıralı adımlar dizisidir. Her algoritmanın **girdisi** ve **çıktısı** vardır. Aynı algoritmayı üç biçimde yazabilirsin:\n\n- **Doğal dil:** Adımları günlük Türkçeyle sıralarsın.\n- **Akış şeması:** Adımları şekillerle çizersin: oval başla/bitir, paralelkenar girdi/çıktı, dikdörtgen işlem, eşkenar dörtgen karar (koşul) için kullanılır; oklar akışın yönünü gösterir.\n- **Sözde kod:** Programlama diline yakın kısa satırlardır. `s ← s + 1` bir **atamadır**: s'ye 1 eklenir, sonuç yine s'de saklanır.\n\nProgramlama dilleriyle yazılan yazılımlar, yapay zekâ uygulamaları ve savunma sanayisindeki insansız hava araçlarının rota hesapları bu tür algoritmalara dayanır. Bilgisayar yalnızca söyleneni yaptığı için her adım kesin olmalıdır."
    },
    {
      "h": "Karar yapısı: \"ise\" ile tüm durumları düşün",
      "body": "f(x) = ax + b fonksiyonunun sıfırını bulan bir algoritma düşün. İlk akla gelen `x = −b/a` yazmaktır; ama a = 0 ise bu bölme tanımsızdır. Bu yüzden algoritma **olası tüm koşulları** ayırmalıdır:\n\n1. a ve b'yi al.\n2. a ≠ 0 **ise** `x = −b/a` yaz, bitir.\n3. a = 0 ve b ≠ 0 **ise** \"sıfır yok\" yaz, bitir.\n4. a = 0 ve b = 0 **ise** \"her gerçek sayı sıfırdır\" yaz.\n\nBurada **niceleyiciler** önemlidir: 3. durumda **hiçbir** x için f(x) = 0 olmaz; 4. durumda **her** x için f(x) = 0 olur. \"En az bir x\" ile \"her x\" ayrımı cevabı değiştirir.\n\n> Dikkat: Koşullar birbiriyle çakışmamalı ve birlikte bütün olasılıkları kapsamalıdır; açıkta kalan bir durum hataya ya da yanlış sonuca yol açar."
    },
    {
      "h": "Döngü yapısı: basamak sayısı ve faktöriyel",
      "body": "Bir işi, koşul sağlandığı sürece tekrarlayan yapıya **döngü** denir.\n\n**Basamak sayısı:** Sayıyı 10'a bölüp bölümü aldıkça son basamak silinir.\n\n1. n'yi al, s ← 0.\n2. n > 0 olduğu sürece: n ← n'nin 10'a bölümündeki bölüm, s ← s + 1.\n3. s'yi yaz.\n\nÖrneğin n = 507 için n sırasıyla 50, 5, 0 olur ve 3 yazılır. Ancak n = 0 girilirse döngü hiç çalışmaz, 0 yazılır; oysa 0 tek basamaklıdır. Başa \"n = 0 ise 1 yaz, bitir\" koşulu eklenmelidir.\n\n**Sıralama sayısı:** n farklı kişi bir sıraya n! = 1 · 2 · … · n farklı şekilde dizilir.\n\n1. n'yi al, p ← 1.\n2. i, 1'den n'ye kadar birer artarak: p ← p · i.\n3. p'yi yaz.\n\nÖrneğin n = 4 için p sırasıyla 1, 2, 6, 24 olur. n = 0 girilirse döngü çalışmaz ve 1 yazılır; bu, 0! = 1 tanımıyla uyumludur."
    },
    {
      "h": "Fonksiyon değeri ve yeni fonksiyon türetme",
      "body": "Katsayıları verilen bir fonksiyonun değerini hesaplamak da bir algoritmadır. f(x) = ax² + bx + c için: a, b, c ve x'i al; `y ← a·x² + b·x + c` hesapla; y'yi yaz. Örneğin a = 1, b = −3, c = 2, x = 4 için y = 6 çıkar.\n\nReferans fonksiyondan yeni fonksiyon türetirken **adımların sırası** belirleyicidir. f(x) = x² referans olsun:\n\n- \"x'ten 2 çıkar, karesini al, 3 ekle\" ⇒ g(x) = (x − 2)² + 3\n- \"x'in karesini al, 2 çıkar, 3 ekle\" ⇒ h(x) = x² + 1\n\ng(5) = 12 iken h(5) = 26'dır; aynı işlemler farklı sırayla farklı fonksiyon verir."
    },
    {
      "h": "Yaklaşık değer: aralığı ikiye bölme",
      "body": "Grafiği kesintisiz bir f fonksiyonunda f(a) ile f(b) zıt işaretliyse a ile b arasında en az bir sıfır vardır. **Aralığı ikiye bölme** yönteminde uçların ortalaması alınarak işlem yinelenir:\n\n1. m ← (a + b) / 2 hesapla.\n2. f(m) = 0 ise m sıfırdır, bitir.\n3. f(a) ile f(m) zıt işaretli ise b ← m, değilse a ← m.\n4. Aralık yeterince küçük değilse 1. adıma dön.\n\nKarekökler de böyle bulunur: √2, f(x) = x² − 2 fonksiyonunun pozitif sıfırıdır. 1 ile 2 arasından başlayalım (f(1) = −1, f(2) = 2):\n\n| m | f(m) | yeni aralık |\n| --- | --- | --- |\n| 1,5 | 0,25 | 1 ile 1,5 |\n| 1,25 | −0,4375 | 1,25 ile 1,5 |\n| 1,375 | −0,109375 | 1,375 ile 1,5 |\n\nÜç turda √2'nin 1,375 ile 1,5 arasında olduğunu bulduk (√2 ≈ 1,4142). Basamak basamak deneme de bir algoritmadır: 1,4² = 1,96 < 2 < 2,25 = 1,5² olduğundan √2, 1,4 ile 1,5 arasındadır.\n\n> TYT'de nasıl sorulur? Metinle verilen sözde kodda iz sürmen ya da eksik koşulu tamamlaman istenir; her turu tabloya yazarak ilerle."
    }
  ],
  "keyPoints": [
    "Algoritma; bir problemi çözen sonlu sayıda, açık ve sıralı adımlar dizisidir. Girdisi ve çıktısı vardır.",
    "Akış şemasında oval başla/bitir, paralelkenar girdi/çıktı, dikdörtgen işlem, eşkenar dörtgen karar (koşul) adımını gösterir.",
    "`s ← s + 1` bir atamadır: s'nin eski değerine 1 eklenir, sonuç yine s'de saklanır; denklem değildir.",
    "f(x) = ax + b için: a ≠ 0 ise tek sıfır x = −b/a; a = 0 ve b ≠ 0 ise sıfır yok; a = 0 ve b = 0 ise her gerçek sayı sıfırdır.",
    "Koşullar birbiriyle çakışmamalı ve birlikte tüm olasılıkları kapsamalıdır.",
    "n farklı nesne n! = 1 · 2 · … · n farklı şekilde sıralanır; döngüdeki çarpım p ← 1 ile başlar ve 0! = 1'dir.",
    "Basamak sayısı: sayı 0 olana kadar 10'a bölünüp bölüm alınır, her turda sayaç 1 artar; n = 0 ayrıca 1 basamaklı sayılır.",
    "Aralığı ikiye bölme: f(a) ile f(b) zıt işaretliyse arada sıfır vardır; m = (a + b) / 2 alınır, işaret değişimini içeren yarı tutulur. Her turda aralık yarıya iner.",
    "√k, f(x) = x² − k fonksiyonunun pozitif sıfırıdır; bu yüzden aynı yöntemle yaklaşık olarak bulunur."
  ],
  "pitfalls": [
    "a = 0 durumunu unutup doğrudan x = −b/a yazmak: a = 0 iken bu bölme tanımsızdır ve iki ayrı durum (sıfır yok / her sayı sıfır) gözden kaçar.",
    "Faktöriyel döngüsünde çarpımı p ← 0 ile başlatmak: sonuç her zaman 0 çıkar.",
    "Basamak sayısı algoritmasında n = 0 girdisini atlamak: döngü hiç çalışmaz ve 0 yazılır, oysa 0 tek basamaklıdır.",
    "Döngü koşulunu n ≥ 0 yazmak: n bir kez 0 olunca hep 0 kalır ve döngü hiç bitmez.",
    "Türetilen fonksiyonda adımların sırasını değiştirmek: (x − 2)² + 3 ile x² − 2 + 3 farklı fonksiyonlardır.",
    "İz sürerken değişkenin eski ve yeni değerini karıştırmak; her turu bir tabloya yazmadan ilerlemek."
  ],
  "examples": [
    {
      "q": "f(x) = ax + b fonksiyonunun sıfırını bulan algoritmaya (a ≠ 0 ise x = −b/a yaz; a = 0 ve b ≠ 0 ise \"sıfır yok\" yaz; a = 0 ve b = 0 ise \"her gerçek sayı sıfırdır\" yaz) sırasıyla (a, b) = (3, −12), (0, 7) ve (0, 0) girdileri veriliyor. Her girdi için çıktı nedir?",
      "a": "1. (3, −12) girdisi: a = 3 ≠ 0 olduğundan ilk koşul sağlanır; x = −(−12) / 3 = 4 yazılır. Kontrol: f(4) = 3 · 4 − 12 = 0.\n2. (0, 7) girdisi: a = 0 olduğundan ilk koşul sağlanmaz. b = 7 ≠ 0 olduğundan \"sıfır yok\" yazılır; gerçekten f(x) = 7 hiçbir x için 0 olmaz.\n3. (0, 0) girdisi: a = 0 ve b = 0 olduğundan \"her gerçek sayı sıfırdır\" yazılır; f(x) = 0 eşitliği her x için sağlanır.\n\nSonuç: Çıktılar sırasıyla 4, \"sıfır yok\" ve \"her gerçek sayı sıfırdır\" olur. Üç girdi, algoritmanın üç ayrı dalını çalıştırır."
    },
    {
      "q": "√3'ün yaklaşık değerini bulmak için f(x) = x² − 3 fonksiyonuna, 1 ile 2 arasından başlayarak aralığı ikiye bölme yöntemini üç tur uygula. √3 hangi aralıktadır?",
      "a": "f(1) = −2 < 0 ve f(2) = 1 > 0 olduğundan sıfır 1 ile 2 arasındadır.\n\n1. m = 1,5: f(1,5) = 2,25 − 3 = −0,75 < 0. Sol uçla aynı işaretli, sol uç 1,5 olur. Aralık: 1,5 ile 2.\n2. m = 1,75: f(1,75) = 3,0625 − 3 = 0,0625 > 0. f(1,5) ile zıt işaretli, sağ uç 1,75 olur. Aralık: 1,5 ile 1,75.\n3. m = 1,625: f(1,625) = 2,640625 − 3 ≈ −0,36 < 0. Sol uçla aynı işaretli, sol uç 1,625 olur. Aralık: 1,625 ile 1,75.\n\nSonuç: √3, 1,625 ile 1,75 arasındadır (gerçek değeri yaklaşık 1,732). Tur sayısı arttıkça aralık daralır ve yaklaşım iyileşir."
    },
    {
      "q": "Bir yarışmada 5 finalist sahneye tek tek çıkacak. Kaç farklı sıralama olduğunu bulmak için şu sözde kod kullanılıyor:\n\n1. n'yi al, p ← 1.\n2. i, 1'den n'ye kadar birer artarak: p ← p · i.\n3. p'yi yaz.\n\nn = 5 için döngünün her turunu izleyerek çıktıyı bul.",
      "a": "Her turda p'nin eski değeri i ile çarpılır:\n\n| i | işlem | p |\n| --- | --- | --- |\n| 1 | 1 · 1 | 1 |\n| 2 | 1 · 2 | 2 |\n| 3 | 2 · 3 | 6 |\n| 4 | 6 · 4 | 24 |\n| 5 | 24 · 5 | 120 |\n\nDöngü 5 tur döner ve 120 yazılır. Finalistler 5! = 120 farklı sırayla sahneye çıkabilir."
    }
  ],
  "quiz": [
    {
      "q": "Aşağıdaki sözde kod veriliyor:\n\n1. n'yi al; t ← 0, s ← 0.\n2. n > 0 olduğu sürece tekrarla: k ← n'nin 10'a bölümünden kalan; t ← t + k; s ← s + 1; n ← n'nin 10'a bölümündeki bölüm.\n3. t − s değerini yaz.\n\nBu algoritmaya n = 3085 girilirse çıktı kaç olur?",
      "choices": [
        "4",
        "12",
        "13",
        "16",
        "20"
      ],
      "answer": 1,
      "why": "Turları izle: k = 5, t = 5, s = 1, n = 308; k = 8, t = 13, s = 2, n = 30; k = 0, t = 13, s = 3, n = 3; k = 3, t = 16, s = 4, n = 0 ve döngü biter. t basamakların toplamı (16), s basamak sayısıdır (4); çıktı 16 − 4 = 12. 16 ve 4 yalnızca t ve s'nin kendisidir; 20 ise toplamlarıdır."
    },
    {
      "q": "Bir öğrenci, katsayıları girilen f(x) = ax + b fonksiyonunun sıfırını bulan şu algoritmayı yazıyor:\n\n1. a ve b'yi al.\n2. ______ ise x = −b/a yaz ve bitir.\n3. b = 0 ise \"her gerçek sayı sıfırdır\" yaz; değilse \"sıfır yok\" yaz.\n\nAlgoritmanın her a ve b gerçek sayısı için doğru sonuç vermesi için boşluğa hangisi yazılmalıdır?",
      "choices": [
        "a = 0",
        "b ≠ 0",
        "a > 0",
        "a ≠ 0",
        "b = 0"
      ],
      "answer": 3,
      "why": "x = −b/a yalnızca a ≠ 0 iken tanımlıdır; a = 0 durumları 3. adımda ayrıca ele alınmıştır. a > 0 yazılırsa örneğin a = −2, b = 4 için sıfır (x = 2) varken program 3. adıma geçip \"sıfır yok\" der. b ≠ 0 yazılırsa a = 0, b = 5 için sıfıra bölme yapılır. a = 0 yazılırsa bölme tam da tanımsız olduğu durumda yapılır."
    },
    {
      "q": "Bir okulda bayrak töreni için 6 öğrenci yan yana dizilecek. Öğretmen sıralama sayısını şu sözde kodla hesaplıyor ve döngünün her turundan sonra p'nin değerini bir tablonun yeni satırına yazıyor:\n\n1. n ← 6, p ← 1.\n2. i, 1'den n'ye kadar birer artarak: p ← p · i.\n3. p'yi yaz.\n\nTablonun 4. satırındaki değer ve algoritmanın son çıktısı sırasıyla hangisidir?",
      "choices": [
        "24 ve 720",
        "6 ve 720",
        "24 ve 120",
        "120 ve 720",
        "4 ve 24"
      ],
      "answer": 0,
      "why": "Turlar: i = 1'de p = 1, i = 2'de p = 2, i = 3'te p = 6, i = 4'te p = 24, i = 5'te p = 120, i = 6'da p = 720. 4. satır 24, çıktı 6! = 720'dir. 6, 3. satırın; 120 ise 5. satırın değeridir."
    },
    {
      "q": "f(x) = x² − 7 fonksiyonunun pozitif sıfırı olan √7'ye yaklaşmak için aralığı ikiye bölme yöntemi 2 ile 3 arasında başlatılıyor (f(2) = −3, f(3) = 2). Her turda orta nokta m bulunur; f(m) ile f(sol uç) zıt işaretliyse sağ uç m yapılır, değilse sol uç m yapılır. İki tur sonunda elde edilen aralık hangisidir?",
      "choices": [
        "2 ile 2,5",
        "2,25 ile 2,5",
        "2,75 ile 3",
        "2,5 ile 3",
        "2,5 ile 2,75"
      ],
      "answer": 4,
      "why": "1. tur: m = 2,5 ve f(2,5) = 6,25 − 7 = −0,75; f(2) de negatif olduğundan sol uç 2,5 olur, aralık 2,5 ile 3. 2. tur: m = 2,75 ve f(2,75) = 7,5625 − 7 = 0,5625; f(2,5) negatif olduğundan işaretler zıttır, sağ uç 2,75 olur. Aralık 2,5 ile 2,75'tir (√7 ≈ 2,646). 2,5 ile 3 yalnızca bir tur sonundaki aralıktır."
    },
    {
      "q": "Bir oyun yazılımında, f(x) = x² referans fonksiyonundan yeni bir g fonksiyonu şu algoritmayla türetiliyor:\n\n1. x'i al.\n2. y ← x + 1.\n3. y ← y · y.\n4. y ← y − 4.\n5. y'yi yaz.\n\nBu algoritmanın tanımladığı g fonksiyonu için g(x) = 0 eşitliğini sağlayan x değerlerinin toplamı kaçtır?",
      "choices": [
        "−4",
        "−3",
        "−2",
        "0",
        "2"
      ],
      "answer": 2,
      "why": "Adımlar sırasıyla uygulanınca g(x) = (x + 1)² − 4 olur. (x + 1)² = 4 ise x + 1 = 2 ya da x + 1 = −2, yani x = 1 veya x = −3; toplam −2'dir. Sırayı karıştırıp g(x) = x² + 1 − 4 = x² − 3 yazan, sıfırların toplamını yanlışlıkla 0 bulur."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Cebirsel ve Fonksiyonel İşlemlerin Algoritmaları",
      "subtitle": "Koşul, döngü ve yaklaşık değer",
      "say": "Merhaba! Bu derste matematik işlemlerini bir bilgisayarın anlayacağı biçimde adım adım yazmayı öğreneceksin. Koşul kurmayı, döngüyle tekrar yapmayı ve bir sayının yaklaşık değerini algoritmayla bulmayı birlikte göreceğiz. Hazırsan başlayalım."
    },
    {
      "type": "bullets",
      "title": "Algoritmanın üç gösterimi",
      "items": [
        "Doğal dil: adımlar günlük Türkçeyle",
        "Akış şeması: adımlar şekillerle",
        "Sözde kod: programlama diline yakın satırlar",
        "s ← s + 1: eski değere 1 ekle, sakla"
      ],
      "say": "Algoritma, bir problemi çözen sonlu, açık ve sıralı adımlar dizisidir. Onu günlük dille, şekillerden oluşan bir akış şemasıyla ya da sözde kodla yazabilirsin. Akış şemasında oval başlangıç ve bitişi, paralelkenar girdi ve çıktıyı, dikdörtgen işlemi, eşkenar dörtgen ise kararı gösterir. Sözde koddaki ok işareti atamadır: s'nin eski değerine bir ekleyip yeni değer olarak saklarız."
    },
    {
      "type": "steps",
      "title": "ax + b'nin sıfırı: tüm durumlar",
      "items": [
        "a ve b'yi al",
        "a ≠ 0 ise x = −b/a yaz",
        "a = 0 ve b ≠ 0 ise \"sıfır yok\" yaz",
        "a = 0 ve b = 0 ise \"her x sıfırdır\" yaz"
      ],
      "say": "Bir fonksiyonun sıfırını bulurken ilk akla gelen, eksi b'yi a'ya bölmektir; ama a sıfırsa bu bölme tanımsızdır. Bu yüzden algoritma önce a'nın sıfırdan farklı olup olmadığını sorar. Eğer a sıfırsa b'ye bakar: b sıfır değilse hiçbir x için sonuç sıfır olmaz, b de sıfırsa her x için sonuç sıfırdır. İşte ise bağlacı ve niceleyiciler tam burada önem kazanır."
    },
    {
      "type": "compare",
      "title": "İki döngü: basamak sayısı ve faktöriyel",
      "left": {
        "label": "Basamak sayısı",
        "items": [
          "s ← 0 ile başla",
          "n > 0 iken n'yi 10'a böl, bölümü al",
          "Her turda s'yi 1 artır",
          "n = 0 ayrıca ele alınır"
        ]
      },
      "right": {
        "label": "Faktöriyel",
        "items": [
          "p ← 1 ile başla",
          "i, 1'den n'ye kadar artar",
          "Her turda p ← p · i",
          "n = 0 için 1 verir"
        ]
      },
      "say": "Döngü, bir işi koşul sağlandığı sürece tekrarlar. Basamak sayısında sayıyı ona bölüp bölümü alırız ve her turda sayacı bir artırırız; sayı sıfır girilirse sonucu bir olarak ayrıca vermeliyiz. Faktöriyelde çarpımı birle başlatır, sayacı birden n'ye kadar ilerletip her turda çarparız. Böylece n kişinin kaç farklı şekilde sıralanabileceğini buluruz."
    },
    {
      "type": "example",
      "title": "Fonksiyon türetme: sıra önemli",
      "q": "f(x) = x² için \"x'ten 2 çıkar, karesini al, 3 ekle\" hangi fonksiyonu verir?",
      "a": "g(x) = (x − 2)² + 3; örneğin g(5) = 12. Önce kare alınırsa x² + 1 çıkar.",
      "say": "Referans fonksiyonumuz x kare olsun. Önce x'ten iki çıkarıp sonra karesini alır ve üç eklersek, x eksi ikinin karesi artı üç fonksiyonunu elde ederiz. Aynı işlemleri farklı sırayla yaparsan, yani önce karesini alıp sonra iki çıkarıp üç eklersen, bambaşka bir fonksiyon bulursun. Algoritmada adımların sırası sonucu belirler."
    },
    {
      "type": "steps",
      "title": "Aralığı ikiye bölme ile √2",
      "items": [
        "f(x) = x² − 2, başlangıç: 1 ile 2",
        "m = 1,5 ⇒ f(m) > 0 ⇒ 1 ile 1,5",
        "m = 1,25 ⇒ f(m) < 0 ⇒ 1,25 ile 1,5",
        "m = 1,375 ⇒ f(m) < 0 ⇒ 1,375 ile 1,5"
      ],
      "say": "Karekök ikiyi bulmak için x kare eksi iki fonksiyonunun sıfırını ararız. Bir ile iki arasında fonksiyonun işareti değiştiği için sıfır bu aralıktadır. Her turda uçların ortalamasını alır, işaret değişiminin olduğu yarıyı tutarız. Üç tur sonunda karekök ikinin, bir virgül üç yüz yetmiş beş ile bir virgül beş arasında olduğunu buluruz."
    },
    {
      "type": "summary",
      "title": "Özet",
      "items": [
        "Algoritma: sonlu, açık, sıralı adımlar",
        "\"İse\" dallarıyla tüm durumları kapsa",
        "Döngüde başlangıç değeri ve bitiş koşulu kritik",
        "Adımların sırası fonksiyonu değiştirir",
        "Aralığı ikiye bölme: yaklaşık sıfır ve karekök"
      ],
      "say": "Özetleyelim: Algoritma sonlu, açık ve sıralı adımlardan oluşur. Koşullu yapılarda ise dallarıyla olası tüm durumları kapsamalı, döngülerde başlangıç değerine ve bitiş koşuluna dikkat etmelisin. Adımların sırası sonucu değiştirir; yaklaşık değerleri de aralığı ikiye bölerek bulursun. Bir sözde kodla karşılaştığında her turu tabloya yazarak iz sür."
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t7",
  "id": "mat-kosullu-olasilik",
  "title": "Koşullu Olasılık ve Bayes Teoremi",
  "minutes": 50,
  "level": 3,
  "freq": 2,
  "summary": "Bir olayın gerçekleştiğini bilmenin başka bir olayın olasılığını nasıl değiştirdiğini; koşullu olasılığı, bağımlı ve bağımsız olayları ve Bayes teoremiyle tahmin güncellemeyi ağaç şeması ve tablolarla öğreneceksin.",
  "goals": [
    "Geri koymadan çekiliş gibi bir olayın diğerine bağlı olduğu durumlarda olası tüm çıktıları ağaç şeması, iki yönlü tablo ve alan modeliyle listeler.",
    "Koşullu olasılığı P(A|B) = P(A ∩ B) / P(B) bağıntısıyla hesaplar ve sonucu bağlama göre yorumlar.",
    "İki olayın bağımlı mı bağımsız mı olduğunu koşullu olasılık kurallarıyla belirler.",
    "Tarama testi, üretim ve hava tahmini gibi durumlarda Bayes teoremine dayalı hesap yapar ve tahminini yeni veriyle günceller."
  ],
  "outcomes": [
    {
      "code": "MAT.10.7.1",
      "text": "Koşullu olasılık ile çıkarım yapabilme"
    },
    {
      "code": "MAT.10.7.2",
      "text": "Bir olayın gerçekleşmesinin diğer bir olayın meydana gelmesine bağlı olduğu durumların olasılığını mevcut bilgiye/veriye dayalı tahmin edebilme"
    }
  ],
  "sections": [
    {
      "h": "Koşul, örnek uzayı değiştirir",
      "body": "Bir torbada 3 kırmızı ve 2 mavi top olsun. İlk çekilen topun kırmızı olma olasılığı 3/5 olur. Peki ya ikinci top?\n\n- Top **geri konursa** torba hiç değişmez; ikinci topun kırmızı olma olasılığı yine 3/5 olur.\n- Top **geri konmazsa** örnek uzay değişir. İlk top kırmızıysa torbada 2 kırmızı, 2 mavi kalır ve olasılık 2/4 = 1/2 olur. İlk top maviyse 3 kırmızı, 1 mavi kalır ve olasılık 3/4 olur.\n\nYani geri koymadan yapılan çekilişte ikinci çekilişin olasılığı, birincinin sonucuna **bağlıdır**. Bir olayın gerçekleştiğini bilmek olası çıktıların kümesini daraltır ve olasılığı değiştirebilir. Koşullu olasılık, bu değişimi hesaplamanın dilidir."
    },
    {
      "h": "Tüm çıktıları göstermek: ağaç, tablo, alan modeli",
      "body": "Bağımlı durumlarda olası tüm çıktıları düzenli göstermek hatayı önler. Bunun için üç temsil kullanılır:\n\n1. **Ağaç şeması:** Her dala o adımın olasılığı yazılır. Bir yol boyunca olasılıklar **çarpılır**, aynı sonuca giden yollar **toplanır**. Torba örneğinde iki topun da kırmızı olduğu KK yolu `3/5 · 2/4 = 3/10` olur. KM, MK ve MM yollarının olasılıkları sırasıyla 3/10, 3/10 ve 1/10 çıkar; dört yolun toplamı 1 etmelidir.\n2. **İki yönlü tablo:** Satırlara bir özelliği, sütunlara diğerini yazarsın. Her hücre, iki özelliğin birlikte görüldüğü durumların sayısını ya da olasılığını gösterir.\n3. **Alan modeli:** Kenarı 1 birim olan bir kareyi önce birinci adımın olasılıklarına göre şeritlere, sonra her şeridi koşullu olasılıklara göre parçalara bölersin. Her parçanın alanı, ilgili ortak olayın olasılığıdır."
    },
    {
      "h": "Koşullu olasılık",
      "body": "B olayının gerçekleştiği bilindiğinde A olayının olasılığına **koşullu olasılık** denir. P(A|B) ile gösterilir ve \"B gerçekleştiğine göre A'nın olasılığı\" diye okunur:\n\n`P(A|B) = P(A ∩ B) / P(B)`  (P(B) ≠ 0)\n\nÇıktılar eş olumluysa `P(A|B) = s(A ∩ B) / s(B)` olur; artık örnek uzay B kümesidir. Formülü düzenlersen **çarpma kuralını** elde edersin: `P(A ∩ B) = P(B) · P(A|B)`. Ağaçta dalları çarparken yaptığın tam olarak budur.\n\n> Bağlantı: İki yönlü tablolarda hesapladığın **koşullu göreli sıklık** (10. sınıf, 2. tema) aynı fikrin veriden elde edilen hâlidir. Veri sayısı arttıkça bu oran, koşullu olasılık için güvenilir bir tahmin olur."
    },
    {
      "h": "Bağımlı ve bağımsız olaylar",
      "body": "B'nin gerçekleşmesi A'nın olasılığını değiştirmiyorsa, yani P(A|B) = P(A) ise A ile B **bağımsız** olaylardır. Bu durumda çarpma kuralı sadeleşir:\n\n`P(A ∩ B) = P(A) · P(B)`\n\nBu eşitlik sağlanmıyorsa olaylar **bağımlıdır**. Geri koyarak yapılan çekilişler, art arda zar ya da para atışları bağımsızdır; geri koymadan yapılan çekilişler bağımlıdır.\n\n**Köprü örnek:** İki zar atılıyor. A: \"toplam 6\", B: \"iki zarda aynı sayı\".\n\n- s(E) = 36 ve A = {(1, 5), (2, 4), (3, 3), (4, 2), (5, 1)} ⇒ P(A) = 5/36\n- B = {(1, 1), (2, 2), …, (6, 6)} ⇒ P(B) = 6/36 = 1/6\n- A ∩ B = {(3, 3)} ⇒ P(A ∩ B) = 1/36\n\nP(A) · P(B) = 5/216 ≠ 1/36 olduğundan A ile B **bağımlıdır**. Koşullu olasılık da bunu doğrular: P(A|B) = (1/36) / (6/36) = 1/6. Sayıların aynı geldiğini bilmek, toplamın 6 olma olasılığını 5/36 değerinden 6/36 değerine çıkarır."
    },
    {
      "h": "Bayes teoremi: yeni bilgiyle tahmini güncellemek",
      "body": "Bazen sonucu bilir, nedenin olasılığını sorarız. Bir fabrikada ürünlerin %60'ını I. makine, %40'ını II. makine üretiyor; hatalı ürün oranı I. makinede %2, II. makinede %5'tir. Hatalı çıkan bir ürünün II. makineden gelmiş olma olasılığı nedir?\n\nFormül ezberlemek yerine 1.000 ürünlük bir **sıklık tablosu** kur:\n\n| | Hatalı | Sağlam | Toplam |\n| --- | --- | --- | --- |\n| I. makine | 12 | 588 | 600 |\n| II. makine | 20 | 380 | 400 |\n| Toplam | 32 | 968 | 1.000 |\n\nKoşul \"hatalı\" olduğundan yalnızca 32 hatalı ürüne bakarsın: P(II. makine | hatalı) = 20/32 = 5/8.\n\nÜrünün hatalı olduğunu bilmeden önce II. makine için tahminin 0,4 idi; bu yeni bilgiyle tahmin 0,625'e **güncellendi**. **Bayes teoremi** bu hesabın genel hâlidir:\n\n`P(A|B) = P(B|A) · P(A) / P(B)`\n\nBurada A \"II. makine\", B \"hatalı\" olayıdır. P(B), ağaçta B'ye giden tüm yolların toplamıdır: 0,6 · 0,02 + 0,4 · 0,05 = 0,032.\n\n> TYT'de nasıl sorulur? Tarama testi, üretim hattı ya da hava tahmini gibi bir bağlamda yüzdeler verilir. 100, 1.000 ya da 10.000 birimlik bir tablo kur; paydayı koşulun bulunduğu satır veya sütunun toplamından al."
    }
  ],
  "keyPoints": [
    "P(A|B) = P(A ∩ B) / P(B) (P(B) ≠ 0): B bilindiğinde A'nın olasılığıdır.",
    "Eş olumlu çıktılarda P(A|B) = s(A ∩ B) / s(B); örnek uzay B kümesine daralır.",
    "Çarpma kuralı: P(A ∩ B) = P(B) · P(A|B).",
    "Ağaç şemasında bir yol boyunca olasılıklar çarpılır, aynı sonuca giden yollar toplanır.",
    "A ile B bağımsız ⇔ P(A|B) = P(A) ⇔ P(A ∩ B) = P(A) · P(B).",
    "Geri koyarak yapılan çekiliş bağımsız, geri koymadan yapılan çekiliş bağımlıdır.",
    "Bayes teoremi: P(A|B) = P(B|A) · P(A) / P(B); P(B), B'ye giden tüm yolların toplamıdır.",
    "Bayes sorularında 100, 1.000 ya da 10.000 birimlik bir sıklık tablosu kurmak en güvenli yoldur.",
    "Koşullu göreli sıklık, koşullu olasılığın veriden elde edilen tahminidir."
  ],
  "pitfalls": [
    "P(A|B) ile P(B|A) değerlerini karıştırmak: \"Test hastaların %90'ında pozitif\" bilgisi, \"pozitif çıkanların %90'ı hasta\" demek değildir.",
    "Koşullu olasılıkta paydaya tüm örnek uzayı yazmak: P(A|B) için payda P(B) ya da s(B) olmalıdır; tabloda koşulun satır veya sütun toplamını kullan.",
    "Geri koymadan çekilişte ikinci adımda hem toplam sayıyı hem de çekilen türün sayısını 1 azaltmayı unutmak.",
    "Ağaçta aynı sonuca giden yolları toplamamak: \"ikinci top kırmızı\" olayı hem KK hem de MK yolunu içerir.",
    "Bayes sorularında temel oranı (ör. hastalığın toplumdaki yaygınlığını) görmezden gelip yalnızca testin başarı oranına bakmak.",
    "Ayrık ile bağımsızı karıştırmak: Olasılıkları sıfırdan büyük iki ayrık olay bağımsız olamaz; biri gerçekleşince diğerinin olasılığı 0 olur."
  ],
  "examples": [
    {
      "q": "Bir sınıftaki 4 kız ve 6 erkek öğrenci arasından kurayla art arda iki temsilci seçiliyor; seçilen öğrencinin adı torbaya geri konmuyor.\n\na) İkinci seçilenin kız olma olasılığı kaçtır?\n\nb) İkinci seçilenin kız olduğu bilindiğine göre birinci seçilenin de kız olma olasılığı kaçtır?",
      "a": "Ağaç şemasını kur (K: kız, E: erkek). İlk seçimden sonra torbada 9 ad kalır:\n\n- KK: 4/10 · 3/9 = 12/90\n- KE: 4/10 · 6/9 = 24/90\n- EK: 6/10 · 4/9 = 24/90\n- EE: 6/10 · 5/9 = 30/90\n\nKontrol: 12 + 24 + 24 + 30 = 90, yani dört yolun toplamı 1 eder.\n\na) İkinci seçilenin kız olduğu iki yol vardır: KK ve EK. Aynı sonuca giden yollar toplanır:\n\n`P(2. kız) = 12/90 + 24/90 = 36/90 = 2/5`\n\n> Dikkat: İlk sonucu bilmiyorsan ikinci kişinin kız olma olasılığı, ilk seçimdeki 4/10 = 2/5 ile aynıdır. Bağımlılık, ilk sonuç bilindiğinde devreye girer.\n\nb) Koşul \"ikinci seçilen kız\" olduğundan payda P(2. kız) olur:\n\n`P(1. kız | 2. kız) = (12/90) / (36/90) = 12/36 = 1/3`\n\nSağlama: İkinci seçilenin kız olduğunu biliyorsan birinci seçilen, kalan 9 öğrenciden (3 kız, 6 erkek) biri gibi düşünülebilir: 3/9 = 1/3."
    },
    {
      "q": "Bir hastalık toplumda her 100 kişiden 1'inde görülüyor. Bu hastalık için kullanılan tarama testi, hasta olanların %90'ında pozitif sonuç veriyor; hasta olmayanların ise %5'inde yanlışlıkla pozitif sonuç veriyor (yanlış pozitif). Testi pozitif çıkan birinin gerçekten hasta olma olasılığı kaçtır?",
      "a": "Formül yerine 10.000 kişilik bir sıklık tablosu kur:\n\n- Hasta: 10.000 · 1/100 = 100 kişi; bunların 100 · 0,9 = 90'ı pozitif çıkar.\n- Sağlam: 10.000 − 100 = 9.900 kişi; bunların 9.900 · 0,05 = 495'i yanlışlıkla pozitif çıkar.\n\n| | Pozitif | Negatif | Toplam |\n| --- | --- | --- | --- |\n| Hasta | 90 | 10 | 100 |\n| Sağlam | 495 | 9.405 | 9.900 |\n| Toplam | 585 | 9.415 | 10.000 |\n\nKoşul \"pozitif\" olduğundan yalnızca pozitif sütununa (585 kişi) bakarsın:\n\n`P(hasta | pozitif) = 90 / 585 = 2/13 ≈ 0,15`\n\nYorum: Test hastaların %90'ını yakalasa da pozitif çıkan birinin hasta olma olasılığı yalnızca yaklaşık %15'tir. Hastalık nadir olduğu için sağlam kişilerden gelen yanlış pozitifler (495) gerçek pozitifleri (90) sayıca geçer. Yine de pozitif sonuç bilgisi tahmini %1'den yaklaşık %15'e çıkarmıştır; bu yüzden tarama testinde pozitif çıkan kişiye genellikle ikinci bir doğrulama testi yapılır."
    },
    {
      "q": "Bir okulda 200 öğrenciyle yapılan ankette öğrencilerin cinsiyeti ve satranç kulübüne üye olup olmadıkları aşağıdaki tabloda verilmiştir:\n\n| | Üye | Üye değil | Toplam |\n| --- | --- | --- | --- |\n| Kız | 36 | 54 | 90 |\n| Erkek | 44 | 66 | 110 |\n| Toplam | 80 | 120 | 200 |\n\nRastgele seçilen bir öğrenci için \"kız olma\" ve \"kulübe üye olma\" olayları bağımlı mıdır, bağımsız mıdır?",
      "a": "1. Üye olma olasılığı: P(Ü) = 80/200 = 2/5\n2. Kız olduğu bilindiğinde üye olma olasılığı: P(Ü | K) = 36/90 = 2/5\n3. P(Ü | K) = P(Ü) olduğundan olaylar **bağımsızdır**.\n\nÇarpımla sağlama: P(K ∩ Ü) = 36/200 = 9/50 ve P(K) · P(Ü) = 90/200 · 80/200 = 9/20 · 2/5 = 9/50. Eşitlik sağlanıyor.\n\nYorum: Kızların da erkeklerin de %40'ı kulübe üyedir (44/110 = 2/5). Öğrencinin cinsiyetini bilmek, üyelik tahminini değiştirmez."
    }
  ],
  "quiz": [
    {
      "q": "Bir kutuda 4 dolu ve 2 bitmiş pil vardır. Kumandasının pillerini değiştirecek olan Arda, kutudan geri koymadan rastgele art arda iki pil alıyor.\n\nArda'nın aldığı ikinci pilin bitmiş olma olasılığı kaçtır?",
      "choices": [
        "1/3",
        "1/5",
        "2/5",
        "1/15",
        "4/15"
      ],
      "answer": 0,
      "why": "İkinci pilin bitmiş olduğu iki yol vardır: Bitmiş–Bitmiş `2/6 · 1/5 = 2/30` ve Dolu–Bitmiş `4/6 · 2/5 = 8/30`. Aynı sonuca giden yollar toplanır: 2/30 + 8/30 = 10/30 = 1/3. 1/5 ve 2/5 yalnızca ilk pilin ne olduğu bilindiğinde geçerli koşullu olasılıklardır; 1/15 ve 4/15 ise tek bir yolun olasılığıdır."
    },
    {
      "q": "Bir spor salonundaki 200 üye, antrenman öncesinde düzenli ısınma yapıp yapmadıklarına ve son bir yılda sakatlanıp sakatlanmadıklarına göre sınıflandırılmıştır:\n\n| | Sakatlandı | Sakatlanmadı | Toplam |\n| --- | --- | --- | --- |\n| Isınma yapıyor | 12 | 108 | 120 |\n| Isınma yapmıyor | 24 | 56 | 80 |\n| Toplam | 36 | 164 | 200 |\n\nRastgele seçilen bir üyenin son bir yılda sakatlandığı bilindiğine göre bu üyenin ısınma yapmayanlardan olma olasılığı kaçtır?",
      "choices": [
        "3/25",
        "3/10",
        "2/3",
        "2/5",
        "1/3"
      ],
      "answer": 2,
      "why": "Koşul \"sakatlandı\" olduğundan örnek uzay sakatlanan 36 üyeye daralır. Bunların 24'ü ısınma yapmıyor: 24/36 = 2/3. 3/10 ters koşuldur (ısınma yapmayan birinin sakatlanma olasılığı, 24/80); 3/25 ise paydayı tüm üyeler (200) almaktan doğar."
    },
    {
      "q": "İki zar birlikte atılıyor. Aşağıdaki olay çiftlerinden hangisi **bağımsızdır**?",
      "choices": [
        "Toplamın 6 olması ile iki zarda aynı sayının gelmesi",
        "Birinci zarın 6 gelmesi ile toplamın 12 olması",
        "Toplamın çift olması ile iki zarın da tek gelmesi",
        "Birinci zarın çift gelmesi ile toplamın 7 olması",
        "Birinci zarın 1 gelmesi ile toplamın 3 olması"
      ],
      "answer": 3,
      "why": "Bağımsızlık için P(A ∩ B) = P(A) · P(B) olmalıdır. Birinci zarın çift gelmesi 18/36 = 1/2, toplamın 7 olması 6/36 = 1/6 olasılıklıdır. Ortak çıktılar (2, 5), (4, 3), (6, 1) olduğundan P(A ∩ B) = 3/36 = 1/12 = 1/2 · 1/6 olur. Diğer seçeneklerde eşitlik bozulur; örneğin birinci zarın 6 gelmesi ile toplamın 12 olmasında 1/36 ≠ 1/6 · 1/36."
    },
    {
      "q": "Ece'nin okula gidişine ait ağaç şeması aşağıda metin olarak verilmiştir:\n\n- Bisiklet (0,7): geç kalır (0,1), zamanında varır (0,9)\n- Otobüs (0,3): geç kalır (0,3), zamanında varır (0,7)\n\nEce'nin derse geç kaldığı bilinen bir günde okula otobüsle gitmiş olma olasılığı kaçtır?",
      "choices": [
        "3/10",
        "9/100",
        "4/25",
        "7/16",
        "9/16"
      ],
      "answer": 4,
      "why": "Geç kalmaya iki yol gider: Bisiklet–Geç `0,7 · 0,1 = 0,07` ve Otobüs–Geç `0,3 · 0,3 = 0,09`. P(geç) = 0,07 + 0,09 = 0,16. P(otobüs | geç) = 0,09 / 0,16 = 9/16. 9/100 yalnızca otobüsle gidip geç kalma olasılığı, 4/25 geç kalma olasılığı, 7/16 ise bisikletle gitmiş olma olasılığıdır; 3/10 bilgi gelmeden önceki tahmindir."
    },
    {
      "q": "Bir ilçede geçmiş kayıtlara göre günlerin %20'si yağmurlu geçiyor. Bir hava durumu uygulaması, yağmurlu geçen günlerin %90'ında önceden \"yağmur bekleniyor\" uyarısı vermiş; yağmursuz geçen günlerin de %10'unda aynı uyarıyı vermiş.\n\nUygulamanın yağmur uyarısı verdiği bir günün gerçekten yağmurlu geçme olasılığı kaçtır?",
      "choices": [
        "9/10",
        "9/13",
        "1/5",
        "13/50",
        "4/13"
      ],
      "answer": 1,
      "why": "100 günlük bir tablo kur: 20 yağmurlu günün 18'inde, 80 yağmursuz günün 8'inde uyarı verilmiştir. Uyarılı 26 günün 18'i yağmurludur: 18/26 = 9/13 ≈ 0,69. 9/10 ters koşuldur (yağmurlu bir günde uyarı verilme olasılığı), 13/50 uyarı verilme olasılığı, 4/13 ise uyarılı bir günün yağmursuz geçme olasılığıdır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Koşullu Olasılık ve Bayes Teoremi",
      "subtitle": "Bir bilgi, olasılığı nasıl değiştirir?",
      "say": "Merhaba! Bu derste, bir olayın gerçekleştiğini bilmenin başka bir olayın olasılığını nasıl değiştirdiğini keşfedeceğiz. Geri koymadan top çekmekten tıbbi tarama testlerine kadar pek çok durumda bu fikirle karşılaşırsın. Ağaç şeması ve tablolarla adım adım ilerleyelim."
    },
    {
      "type": "compare",
      "title": "Geri koyarak mı, koymadan mı?",
      "left": {
        "label": "Geri koyarak",
        "items": [
          "Torba hiç değişmez",
          "İkinci çekilişte kırmızı: 3/5",
          "Olaylar bağımsız"
        ]
      },
      "right": {
        "label": "Geri koymadan",
        "items": [
          "Örnek uzay küçülür",
          "İlk top kırmızıysa: 2/4 = 1/2",
          "Olaylar bağımlı"
        ]
      },
      "say": "Üç kırmızı ve iki mavi top olan bir torba düşün. Çektiğin topu geri koyarsan torba hiç değişmez; ikinci topun kırmızı olma olasılığı yine beşte üçtür. Geri koymazsan ve ilk top kırmızıysa torbada iki kırmızı, iki mavi kalır, olasılık ikide bire düşer. Yani ikinci çekiliş, birincinin sonucuna bağlı hâle gelir."
    },
    {
      "type": "bullets",
      "title": "Çıktıları göstermenin üç yolu",
      "items": [
        "Ağaç şeması: yol boyunca çarp, yolları topla",
        "İki yönlü tablo: satırda ve sütunda iki özellik",
        "Alan modeli: parçanın alanı = ortak olasılık"
      ],
      "say": "Bağımlı durumlarda tüm çıktıları düzenli göstermek hatayı önler. Ağaç şemasında bir yol boyunca olasılıkları çarpar, aynı sonuca giden yolları toplarsın. İki yönlü tabloda bir özelliği satırlara, diğerini sütunlara yazarsın. Alan modelinde ise bir kareyi parçalara bölersin; her parçanın alanı, ortak olayın olasılığını verir."
    },
    {
      "type": "formula",
      "title": "Koşullu olasılık",
      "formula": "P(A|B) = P(A ∩ B) / P(B)",
      "note": "P(B) ≠ 0 · Örnek uzay B kümesine daralır",
      "say": "B olayının gerçekleştiğini biliyorsan, A olayının olasılığını bulmak için ikisinin birlikte gerçekleşme olasılığını B olayının olasılığına bölersin. Yani artık bütün örnek uzaya değil, yalnızca B kümesine bakarsın. Tablolarda hesapladığın koşullu göreli sıklık da aynı fikrin veriden gelen hâlidir."
    },
    {
      "type": "example",
      "title": "İki zar: bağımlı mı?",
      "q": "A: toplam 6, B: iki zarda aynı sayı. A ile B bağımsız mı?",
      "a": "P(A) · P(B) = 5/36 · 1/6 = 5/216; P(A ∩ B) = 1/36 ≠ 5/216 ⇒ bağımlı",
      "say": "İki zar atalım. Toplamın altı olduğu beş çıktı, iki zarın aynı geldiği altı çıktı var; ortak çıktı yalnızca üç ile üç. Ortak olasılık otuz altıda bir, ama iki olasılığın çarpımı iki yüz on altıda beş. Eşit olmadıkları için bu olaylar bağımlıdır."
    },
    {
      "type": "steps",
      "title": "Bayes sorusunu tabloyla çöz",
      "items": [
        "1.000 gibi uygun bir toplam seç",
        "Temel oranla satır toplamlarını bul",
        "Koşullu yüzdelerle hücreleri doldur",
        "Koşulun toplamını paydaya, istenen hücreyi paya yaz"
      ],
      "say": "Bayes sorularında formül ezberlemene gerek yok. Bin ya da on bin kişilik bir tablo kur. Önce temel oranlarla satır toplamlarını bul, sonra verilen yüzdelerle hücreleri doldur. Son olarak koşulun bulunduğu sütunun toplamını paydaya, istenen hücreyi paya yaz."
    },
    {
      "type": "example",
      "title": "Tarama testi tuzağı",
      "q": "Hastalık %1; test hastaların %90'ında pozitif, sağlamların %5'inde yanlış pozitif. Pozitif çıkan biri ne olasılıkla hasta?",
      "a": "10.000 kişide 90 + 495 = 585 pozitif ⇒ 90/585 = 2/13 ≈ 0,15",
      "say": "On bin kişiyi düşün: yüz hastanın doksanı pozitif çıkar. Dokuz bin dokuz yüz sağlam kişinin yüzde beşi, yani dört yüz doksan beş kişi de yanlışlıkla pozitif çıkar. Pozitif çıkan beş yüz seksen beş kişiden yalnızca doksanı hasta olduğu için olasılık yaklaşık yüzde on beştir. Hastalık nadir olduğunda yanlış pozitifler çoğunluğu oluşturur."
    },
    {
      "type": "summary",
      "title": "Özet",
      "items": [
        "Koşul, örnek uzayı daraltır",
        "P(A|B) = P(A ∩ B) / P(B)",
        "Bağımsız: P(A ∩ B) = P(A) · P(B)",
        "Geri koymadan çekiliş bağımlıdır",
        "Bayes: tablo kur, koşulun toplamını paydaya yaz",
        "P(A|B) ile P(B|A) farklıdır"
      ],
      "say": "Özetleyelim. Koşullu olasılıkta örnek uzay bilinen olaya daralır; bağımsız olaylarda ise ortak olasılık, olasılıkların çarpımına eşittir. Geri koymadan yapılan çekilişler bağımlıdır ve Bayes sorularında bir sıklık tablosu kurmak işini kolaylaştırır. Son olarak, B bilindiğinde A'nın olasılığı ile A bilindiğinde B'nin olasılığını asla karıştırma."
    }
  ]
});

