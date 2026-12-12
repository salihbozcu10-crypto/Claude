/* geometri.js — Maarif öğretim programına göre düzenlendi (kaynak: tymm.meb.gov.tr). Ünite = resmî tema/ünite; outcomes = resmî öğrenme çıktıları. */
TYT.unit({"subject":"geometri","id":"geo-9-t3","order":100,"title":"Geometrik Şekiller","grade":9,"maarif":"Matematik 9. sınıf · 3. Tema: Geometrik Şekiller"});
TYT.unit({"subject":"geometri","id":"geo-9-t4","order":101,"title":"Eşlik ve Benzerlik","grade":9,"maarif":"Matematik 9. sınıf · 4. Tema: Eşlik ve Benzerlik"});
TYT.unit({"subject":"geometri","id":"geo-10-t1","order":102,"title":"Geometrik Şekiller","grade":10,"maarif":"Matematik 10. sınıf · 1. Tema: Geometrik Şekiller"});
TYT.unit({"subject":"geometri","id":"geo-10-t6","order":103,"title":"Analitik İnceleme","grade":10,"maarif":"Matematik 10. sınıf · 6. Tema: Analitik İnceleme"});

TYT.topic({
  "unit": "geo-9-t3",
  "id": "geo-dogruda-ucgende-acilar",
  "title": "Doğruda ve Üçgende Açılar",
  "minutes": 45,
  "level": 1,
  "freq": 3,
  "summary": "Paralel doğrularda oluşan açıları, üçgenin iç açılar toplamının neden 180° olduğunun ispatını, dış açı kurallarını ve TYT'de çok kullanılan açıortay kısa yollarını öğreneceksin.",
  "goals": [
    "Açı çiftlerini ve paralel iki doğrunun bir kesenle oluşturduğu açıları ayırt eder.",
    "Üçgenin iç açılar toplamının 180° olduğunu paralellik aksiyomuna dayanarak ispatlar.",
    "Dış açı kurallarını iç açılar toplamından türetir ve farklı ispatları karşılaştırır.",
    "Metinle betimlenen yapılarda (çatı makası, sehpa, raf) bilinmeyen açıları hesaplar."
  ],
  "outcomes": [
    {
      "code": "MAT.9.3.1",
      "text": "Üçgende açı ve kenarla ilgili özellikleri, üçgenin açıları ve kenarları arasındaki ilişkileri doğrulayabilme veya ispatlayabilme"
    }
  ],
  "basis": "9. sınıf 3. Tema 'Temel Kabuller': açı çeşitleri, düzlemde kesişen iki doğrunun oluşturduğu açılar ve paralel iki doğrunun bir kesenle yaptığı açılar ortaokulda kazanılmış kabul edilir; üçgende iç–dış açı bağıntıları MAT.9.3.1 ile ispatlanır.",
  "sections": [
    {
      "h": "Açı türleri ve açı çiftleri",
      "body": "Başlangıç noktaları ortak olan iki ışının birleşimine **açı** denir. Ölçüsü 0° ile 90° arasında olan açı **dar**, 90° olan **dik**, 90° ile 180° arasında olan **geniş**, 180° olan açı ise **doğru açıdır**.\n\nÖlçüleri toplamı 90° olan iki açıya **tümler**, 180° olan iki açıya **bütünler** açılar denir: 40°'nin tümleri 50°, bütünleri 140°'dir. Kesişen iki doğrunun karşılıklı açılarına **ters açılar** denir ve ters açıların ölçüleri **eşittir**. Komşu bütünler açıların açıortayları birbirine diktir.\n\nBu bilgileri ortaokulda kazandın. 9. sınıfta yeni olan, onları üçgenle ilgili önermeleri **ispatlamak** için kullanmaktır."
    },
    {
      "h": "Paralel iki doğru ve bir kesen",
      "body": "d₁ ∥ d₂ doğrularını bir kesen kestiğinde sekiz açı oluşur ama yalnızca iki farklı ölçü vardır: x ve 180° − x.\n\n- **Yöndeş açılar**, **iç ters açılar** ve **dış ters açılar** eşittir.\n- **Karşı durumlu açılar** (paralellerin arasında, kesenin aynı tarafında kalanlar) bütünlerdir.\n\nParalel iki doğru arasında kırılan bir çizgide **bir yöne bakan açıların toplamı, öteki yöne bakan açıların toplamına eşittir**. A ∈ d₁ ve C ∈ d₂ olsun; B noktası paralellerin arasında, A ile C'nin sağında bulunsun. d₁ ile [AB] arasındaki açı 35°, d₂ ile [CB] arasındaki açı 50° ise m(ABC) = 85° olur. B'den paralellere bir paralel çizip iç ters açıları kullanman yeterlidir."
    },
    {
      "h": "Neden 180°? İç açılar toplamının ispatı",
      "body": "Birkaç üçgenin açılarını ölçüp toplamı 180° bulmak bir **doğrulamadır**; önermenin bütün üçgenler için geçerli olduğunu göstermek ise **ispat** ister. Öklid geometrisi birkaç temel kabul (aksiyom) üzerine kuruludur ve her bağıntı bu kabullerden adım adım çıkarılır. Buradaki ispatın dayanağı şu aksiyomdur: **Düzlemde bir doğruya, dışındaki bir noktadan yalnızca bir paralel doğru çizilebilir.**\n\n1. ABC üçgeninin A köşesinden [BC] kenarına paralel olan d doğrusunu çiz.\n2. d ile [AB] arasında kalan açı, B açısıyla iç ters açıdır; bu yüzden eşittir.\n3. d ile [AC] arasında kalan açı da C açısıyla iç ters açıdır.\n4. Bu iki açı ile A açısı d üzerinde bir doğru açı oluşturur: `m(A) + m(B) + m(C) = 180°`\n\nİkinci bir ispatta [BC] kenarını C'den uzatır, C'den [AB]'ye paralel çizersin; yöndeş ve iç ters açılar aynı sonuca götürür. İki ispat da paralellik aksiyomuna dayanır. Adımlar üçgenin türüne bağlı değildir; geniş açılı ya da dik üçgen çizseydin de değişmezdi.\n\n> Tarih notu: Ebülvefa Buzcani geometrik çizimler, Nasirüddin Tusi paralellik aksiyomu üzerine çalıştı. Atatürk, 1936–1937'de hazırladığı Geometri kitabında açı, üçgen, kenar, köşegen gibi bugün kullandığımız terimlere yer verdi."
    },
    {
      "h": "Dış açı kuralları ve ispatları",
      "body": "Bir iç açının bütünlerine o köşedeki **dış açı** denir. İki kural, iç açılar toplamından kolayca ispatlanır:\n\n- **Bir dış açı, kendisine komşu olmayan iki iç açının toplamına eşittir.** C'deki dış açı 180° − m(C)'dir; iç açılar toplamından 180° − m(C) = m(A) + m(B) bulunur.\n- **Dış açıların ölçüleri toplamı 360°'dir.** Her köşede iç ve dış açının toplamı 180° olduğundan üç köşede toplam 540°'dir. İç açılar 180° tuttuğuna göre dış açılar 540° − 180° = 360°'dir.\n\nBuradan bir üçgende en fazla bir dik ya da bir geniş açı bulunabileceği, dik üçgende dar açıların tümler olduğu sonucu çıkar. Prototip dışı bir örnek dene: Açıları 110°, 45° ve 25° olan geniş açılı üçgende dış açılar 70°, 135° ve 155°'dir; toplamları yine 360°'dir.\n\nKöprülerdeki kafes sistemleri ve çatı makasları üçgenlerden kurulur, çünkü kenarları sabitlenmiş bir üçgenin biçimi değişmez. Mühendis, kirişlerin birleşme açılarını bu bağıntılarla hesaplar."
    },
    {
      "h": "TYT'de sık kullanılan kısa yollar",
      "body": "ABC üçgeninde:\n\n- B ve C **iç açıortayları** D'de kesişirse `m(BDC) = 90° + m(A) / 2` olur.\n- B ve C **dış açıortayları** E'de kesişirse `m(BEC) = 90° − m(A) / 2` olur.\n- B iç açıortayı ile C dış açıortayı F'de kesişirse `m(BFC) = m(A) / 2` olur.\n\nBunlar ezber değil, iç açılar toplamının sonucudur: BDC üçgeninde m(B) / 2 + m(C) / 2 = 90° − m(A) / 2 olduğundan D'deki açı 90° + m(A) / 2'dir.\n\n> TYT'de nasıl sorulur? Çatı makası, katlanır sehpa ya da raflar arasındaki destek çubuğu çizim olmadan metinle betimlenir ve bir açı istenir. Önce metne göre kaba bir şekil çiz, paralel doğruları ve üçgenleri belirle, eşit açıları aynı harfle göster."
    }
  ],
  "keyPoints": [
    "Tümler açıların toplamı 90°, bütünler açıların toplamı 180°'dir; ters açılar eşittir.",
    "Paralel iki doğru ve bir kesende yöndeş, iç ters ve dış ters açılar eşit; karşı durumlu açılar bütünlerdir.",
    "Paralel doğrular arasındaki kırık çizgide bir yöne bakan açıların toplamı öteki yöne bakanların toplamına eşittir.",
    "İç açılar toplamı 180°'dir; ispat, bir köşeden karşı kenara çizilen tek paralele ve iç ters açılara dayanır.",
    "Bir dış açı, kendisine komşu olmayan iki iç açının toplamına eşittir; dış açılar toplamı 360°'dir.",
    "Ölçerek doğrulamak bütün üçgenler için kanıt değildir; genelleme ispat ister.",
    "İki iç açıortay: 90° + A/2; iki dış açıortay: 90° − A/2; bir iç ve bir dış açıortay: A/2."
  ],
  "pitfalls": [
    "Karşı durumlu açıları eşit sanmak; onlar eşit değil, bütünlerdir.",
    "Dış açıyı komşu iç açıya eşit almak; dış açı, komşu iç açının bütünleridir.",
    "Soruda verilmeden doğruları paralel kabul etmek; paralellik ancak verilirse kullanılır.",
    "Birkaç üçgende ölçüm yapıp bunu ispat saymak; ölçüm yalnızca doğrulamadır.",
    "Metindeki şekli hep dar açılı çizmek; açı bilgisi geniş açı gösteriyorsa çizimi ona göre yap."
  ],
  "examples": [
    {
      "q": "ABC üçgeninde m(A) = 50°, m(B) = 3x + 10° ve m(C) = 2x − 5°'dir. Buna göre C köşesindeki dış açının ölçüsü kaç derecedir?",
      "a": "İç açılar toplamı 180°'dir:\n\n`50 + (3x + 10) + (2x − 5) = 180 ⇒ 5x + 55 = 180 ⇒ x = 25`\n\nBuradan m(B) = 85° ve m(C) = 45° bulunur.\n\nC'deki dış açı, komşu olmayan iki iç açının toplamıdır: `50° + 85° = 135°`\n\nKontrol: 180° − 45° = 135°."
    },
    {
      "q": "Bir çatı makası ABC üçgeni biçimindedir: [BC] yatay kiriş, [AB] ve [AC] eğimli kirişlerdir. B'deki açı 32°, tepedeki A açısı 118°'dir. [AC] kirişi C'den dışarı doğru uzatılarak saçak yapılıyor. Saçak ile yatay kiriş arasında C'de oluşan dış açı kaç derecedir? Makas hangi tür üçgendir?",
      "a": "C'deki dış açı, kendisine komşu olmayan iki iç açının toplamıdır:\n\n`118° + 32° = 150°`\n\nC'deki iç açı 180° − 150° = 30°'dir. Kontrol: 118° + 32° + 30° = 180°.\n\nA açısı 90°'den büyük olduğu için makas **geniş açılı** bir üçgendir. Çizerken tepeyi sivri değil, basık çizmelisin."
    }
  ],
  "quiz": [
    {
      "q": "Bir açının bütünlerinin ölçüsü, tümlerinin ölçüsünün 4 katıdır. Bu açı kaç derecedir?",
      "choices": [
        "30",
        "45",
        "50",
        "60",
        "75"
      ],
      "answer": 3,
      "why": "Açı x olsun: 180 − x = 4(90 − x) ⇒ 180 − x = 360 − 4x ⇒ 3x = 180 ⇒ x = 60°. Kontrol: bütünleri 120°, tümleri 30° ve 120 = 4 · 30."
    },
    {
      "q": "Katlanır bir sehpanın ayakları, O noktasında birbirine perçinlenmiş iki düz çubuktur. Çubukların alt uçları yerde, üst uçları yere paralel olan tablaya değmektedir. Yandan bakıldığında çubuklar arasında yere bakan açı 70°, birinci çubuğun yerle yaptığı dar açı 52° olarak ölçülüyor. Buna göre ikinci çubuğun tablayla yaptığı dar açı kaç derecedir?",
      "choices": [
        "52",
        "55",
        "58",
        "64",
        "70"
      ],
      "answer": 2,
      "why": "Yerdeki iki uç ile O noktası bir üçgen oluşturur; ikinci çubuğun yerle yaptığı açı 180° − 70° − 52° = 58°'dir. Tabla yere paralel olduğundan ikinci çubuk bir kesen gibidir; tablayla yaptığı dar açı, yerle yaptığı dar açıya eşittir (iç ters açılar): 58°."
    },
    {
      "q": "Üçgen biçimindeki bir parkın çevresindeki yolu izleyen bir bisikletli, her köşede aynı yöne dönerek turunu tamamlıyor. İki köşedeki dönüş açıları 110° ve 125°'dir. Üçüncü köşedeki dönüş açısı kaç derecedir?",
      "choices": [
        "95",
        "105",
        "110",
        "115",
        "125"
      ],
      "answer": 4,
      "why": "Bir köşedeki dönüş açısı o köşedeki dış açıdır. Dış açılar toplamı 360° olduğundan üçüncü dönüş 360 − (110 + 125) = 125°'dir. Kontrol: iç açılar 70°, 55° ve 55°; toplam 180°."
    },
    {
      "q": "Bir marangoz, birbirine paralel iki raf arasına kırık bir destek çubuğu yerleştiriyor. Çubuk üst raftaki A noktasından başlıyor, rafların arasındaki B noktasında kırılıyor ve alt raftaki C noktasında bitiyor. B noktası, A ve C'nin sağındadır. A'dan sağa uzanan üst raf ile [AB] arasındaki açı 32°, C'den sağa uzanan alt raf ile [CB] arasındaki açı 40°'dir. Buna göre m(ABC) kaç derecedir?",
      "choices": [
        "72",
        "76",
        "82",
        "90",
        "108"
      ],
      "answer": 0,
      "why": "B'den raflara paralel bir doğru çizilirse iç ters açılardan B'deki açı 32° + 40° = 72° bulunur. 108°, bu açının bütünleridir ve tuzak seçenektir."
    },
    {
      "q": "Bir öğrenci \"Üçgenin iç açılarının ölçüleri toplamı 180°'dir.\" önermesini ispatlarken A köşesinden [BC] kenarına paralel bir doğru çiziyor ve iç ters açılardan yararlanıyor. Bu ispatın dayandığı temel kabul aşağıdakilerden hangisidir?",
      "choices": [
        "Dış açıların ölçüleri toplamı 360°'dir.",
        "Düzlemde bir doğruya dışındaki bir noktadan yalnızca bir paralel doğru çizilebilir.",
        "Karşı durumlu açıların ölçüleri eşittir.",
        "Büyük açının karşısında büyük kenar bulunur.",
        "Eşkenar üçgenin her açısı 60°'dir."
      ],
      "answer": 1,
      "why": "İspat, A'dan çizilen paralelin tek olmasına ve iç ters açıların eşitliğine dayanır. Dış açılar toplamının 360° olması 180° bilgisinden türetildiği için onu kullanmak döngüsel olur; karşı durumlu açılar eşit değil bütünlerdir; diğer seçenekler ispatta kullanılmaz."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Doğruda ve Üçgende Açılar",
      "subtitle": "Ölçmekten ispata",
      "say": "Merhaba! Bu derste paralel doğrulardaki açıları hatırlayıp üçgenin iç açılar toplamının neden her zaman yüz seksen derece olduğunu ispatlayacağız. Ardından dış açı kurallarını ve TYT'de zaman kazandıran açıortay kısa yollarını göreceğiz."
    },
    {
      "type": "compare",
      "title": "Paralel doğrularda açılar",
      "left": {
        "label": "Eşit olanlar",
        "items": [
          "Yöndeş açılar",
          "İç ters açılar",
          "Dış ters açılar"
        ]
      },
      "right": {
        "label": "Bütünler olanlar",
        "items": [
          "Karşı durumlu açılar",
          "Toplamları 180°"
        ]
      },
      "say": "İki paralel doğruyu bir kesen kestiğinde yalnızca iki farklı ölçü oluşur. Yöndeş açılar ve ters açılar birbirine eşittir. Karşı durumlu açılar ise eşit değil, bütünlerdir; yani toplamları yüz seksen derecedir."
    },
    {
      "type": "steps",
      "title": "180°'nin ispatı",
      "items": [
        "A'dan [BC]'ye paralel d doğrusunu çiz",
        "Bu paralel tektir: Öklid'in aksiyomu",
        "İç ters açılar B ve C'yi A'ya taşır",
        "A'da doğru açı oluşur: toplam 180°"
      ],
      "say": "A köşesinden karşı kenara paralel bir doğru çizelim. Öklid geometrisinde bu paralel tektir. İç ters açılar sayesinde B ve C açıları A köşesine taşınır. Üç açı yan yana bir doğru açı oluşturur, yani toplamları yüz seksen derecedir."
    },
    {
      "type": "formula",
      "title": "Dış açı kuralları",
      "formula": "Dış açı = komşu olmayan iki iç açının toplamı",
      "note": "Dış açılar toplamı = 3 · 180° − 180° = 360°",
      "say": "Bir köşedeki dış açı, o köşeye komşu olmayan iki iç açının toplamına eşittir. Her köşede iç ve dış açının toplamı yüz seksen derecedir; üç köşede beş yüz kırk eder. İç açılar yüz seksen tuttuğuna göre dış açıların toplamı üç yüz altmış derecedir."
    },
    {
      "type": "bullets",
      "title": "Açıortay kısa yolları",
      "items": [
        "İki iç açıortay: 90° + A/2",
        "İki dış açıortay: 90° − A/2",
        "Bir iç, bir dış açıortay: A/2"
      ],
      "say": "B ve C köşelerinin iç açıortayları kesişirse oradaki açı, doksan derece artı A açısının yarısıdır. İki dış açıortay kesişirse doksan derece eksi A'nın yarısı olur. Bir iç ve bir dış açıortay kesişirse açı, A'nın tam yarısıdır."
    },
    {
      "type": "example",
      "title": "Çatı makası",
      "q": "Makasta m(B) = 32°, m(A) = 118°. C'deki dış açı kaç derece?",
      "a": "118° + 32° = 150°; iç açı m(C) = 30°",
      "say": "C köşesindeki dış açı, uzaktaki iki iç açının toplamıdır. Yüz on sekiz ile otuz ikiyi toplarsak yüz elli derece buluruz; C'deki iç açı da otuz derecedir. Tepe açısı geniş olduğu için bu makas geniş açılı bir üçgendir."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Karşı durumlu açılar bütünler",
        "180°: paralellik aksiyomuyla ispat",
        "Dış açı = uzak iki iç açının toplamı",
        "Dış açılar toplamı 360°"
      ],
      "say": "Özetleyelim: Paralel doğrularda karşı durumlu açılar bütünlerdir, diğerleri eşittir. İç açılar toplamı tek paralel aksiyomuyla ispatlanır. Dış açı uzaktaki iki iç açının toplamıdır ve dış açıların toplamı üç yüz altmış derecedir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "geo-9-t3",
  "id": "geo-aci-kenar-bagintilari",
  "title": "Açı-Kenar Bağıntıları ve Üçgen Eşitsizliği",
  "minutes": 40,
  "level": 2,
  "freq": 2,
  "summary": "Bir üçgende büyük açının karşısında büyük kenar bulunduğunu, üçgen eşitsizliğiyle bir kenarın hangi aralıkta olabileceğini ve dar, dik, geniş açılı üçgenleri kenarlardan nasıl ayırt edeceğini öğreneceksin.",
  "goals": [
    "Bir üçgende açıların ölçülerine göre kenar uzunluklarını sıralar ve bu ilişkiyi ölçerek doğrular.",
    "Üçgen eşitsizliğiyle üç uzunluğun üçgen oluşturup oluşturmadığına karar verir.",
    "Kenar uzunluklarından üçgenin dar, dik ya da geniş açılı olduğunu Pisagor teoreminin sonucu olarak yorumlar.",
    "Tam sayı koşullu kenar sorularında olası değerleri sayar."
  ],
  "outcomes": [
    {
      "code": "MAT.9.3.1",
      "text": "Üçgende açı ve kenarla ilgili özellikleri, üçgenin açıları ve kenarları arasındaki ilişkileri doğrulayabilme veya ispatlayabilme"
    },
    {
      "code": "MAT.9.4.4",
      "text": "Tales, Öklid ve Pisagor teoremlerini ispatlayabilme"
    }
  ],
  "sections": [
    {
      "h": "Büyük açı karşısında büyük kenar",
      "body": "Bir üçgende **büyük açının karşısında büyük kenar**, küçük açının karşısında küçük kenar bulunur. Kural iki yönde de geçerlidir: Kenarlar sıralanmışsa açılar da aynı sırayla sıralanır.\n\nABC üçgeninde kenarlar a = |BC|, b = |AC|, c = |AB| ile gösterilir; her kenar, adını aldığı köşenin karşısındadır.\n\n`m(A) > m(B) > m(C) ⇔ a > b > c`\n\nÖrneğin açıları 70°, 60° ve 50° olan bir üçgende en uzun kenar 70°'lik açının, en kısa kenar 50°'lik açının karşısındadır. Eşit açıların karşısındaki kenarlar da eşittir.\n\nBu genellemeyi farklı türde üçgenler çizip açıları ve kenarları ölçerek ya da bir dinamik geometri yazılımında köşeleri sürükleyerek doğrulayabilirsin: Üçgen nasıl değişirse değişsin, en uzun kenarın karşısındaki açı en büyük kalır.\n\n> Dikkat: Kural sıralamayı verir, oranı vermez. Bir açı ötekinin iki katıysa karşısındaki kenar iki kat olmak zorunda değildir."
    },
    {
      "h": "Üçgen eşitsizliği ve üçgen oluşturabilme",
      "body": "İki nokta arasındaki en kısa yol doğru parçasıdır; bu yüzden B'den C'ye A üzerinden gitmek her zaman daha uzundur. Buradan üç doğru parçasının bir üçgen oluşturabilme koşulu çıkar: **Her kenar, diğer iki kenarın farkından büyük, toplamından küçük** olmalıdır.\n\n`|b − c| < a < b + c`\n\nEşitlik durumunda üç nokta doğrusal olur ve üçgen oluşmaz. Uygulamada en uzun kenarın diğer iki kenarın toplamından küçük olduğunu kontrol etmek yeterlidir. Örneğin 3, 4 ve 8 uzunluklarıyla üçgen çizilemez çünkü 3 + 4 = 7 < 8'dir.\n\nKenarları 5 ve 9 olan bir üçgende üçüncü kenar x için 4 < x < 14 olur. x tam sayı ise 5, 6, …, 13 olmak üzere **9 farklı değer** alabilir. Genel olarak a < x < b aralığındaki tam sayıların sayısı b − a − 1'dir."
    },
    {
      "h": "Dar, dik ya da geniş açılı mı?",
      "body": "En uzun kenar a ise kareleri karşılaştırarak üçgenin türünü bulabilirsin:\n\n| Koşul | Üçgenin türü |\n| --- | --- |\n| a² < b² + c² | Dar açılı |\n| a² = b² + c² | Dik açılı |\n| a² > b² + c² | Geniş açılı |\n\nBu tablo, Pisagor teoreminin bir sonucudur (Pisagor ve Öklid Teoremleri konusunda ispatlanır): Açı 90° iken karşısındaki kenar için a² = b² + c²'dir; açı 90°'yi aşınca karşısındaki kenar uzar ve a² > b² + c² olur, açı küçülünce kenar kısalır.\n\nÖrneğin kenarları 5, 6 ve 8 olan üçgende 8² = 64 > 5² + 6² = 61 olduğu için en uzun kenarın karşısındaki açı geniştir.\n\nm(A) > 90° isteniyorsa hem `a² > b² + c²` hem de `a < b + c` sağlanmalıdır. Dar açılı üçgen istendiğinde ise hangi kenarın en uzun olacağı belli değilse iki durumu da ayrı ayrı incelemelisin."
    },
    {
      "h": "Birden fazla üçgenle çalışma",
      "body": "Bir köşegenle ikiye ayrılmış dörtgende ortak kenar, her iki üçgende de üçgen eşitsizliğini sağlamalıdır. Bulduğun iki aralığın **kesişimini** almalısın.\n\nÖrneğin ABCD dörtgeninde |AB| = 4, |BC| = 7, |CD| = 5 ve |DA| = 9 ise [AC] köşegeni için ABC üçgeninden 3 < |AC| < 11, ACD üçgeninden 4 < |AC| < 14 bulunur. Kesişim 4 < |AC| < 11'dir.\n\nAyrıca ABC üçgeninin içindeki bir P noktası için `|PB| + |PC| < |AB| + |AC|` olur; yani içerideki bir noktadan geçen B–P–C yolu, A köşesinden dolaşan B–A–C yolundan kısadır.\n\n> TYT'de nasıl sorulur? Üç köy arasındaki yollar, bir çit ya da çubuklardan üçgen çerçeve kurma gibi bağlamlarda \"kaç farklı tam sayı değeri alabilir?\" diye sorulur. Önce her üçgen için aralığı yaz, sonra kesiştir."
    }
  ],
  "keyPoints": [
    "Büyük açı karşısında büyük kenar, küçük açı karşısında küçük kenar bulunur.",
    "Eşit açıların karşısındaki kenarlar eşittir.",
    "Üçgen eşitsizliği: |b − c| < a < b + c; eşitlik olursa üçgen oluşmaz.",
    "En uzun kenar a için a² < b² + c² dar, a² = b² + c² dik, a² > b² + c² geniş açılı üçgen; bu ayrım Pisagor teoreminin sonucudur.",
    "Ortak kenarlı üçgenlerde bulunan aralıkların kesişimi alınır.",
    "a < x < b aralığındaki tam sayıların sayısı b − a − 1'dir."
  ],
  "pitfalls": [
    "Üçgen eşitsizliğinde ≤ kullanmak; kenar, diğer ikisinin toplamına ya da farkına eşit olamaz.",
    "Açılar ile karşılarındaki kenarlar arasında oran olduğunu sanmak; kural yalnızca sıralama verir.",
    "Dörtgen sorularında yalnızca bir üçgenin aralığını kullanıp kesişimi almayı unutmak.",
    "Geniş ya da dar açılı üçgen sorusunda üçgen eşitsizliğini kontrol etmeyi unutmak."
  ],
  "examples": [
    {
      "q": "Kenar uzunlukları 6 cm, 8 cm ve x cm olan bir üçgende x'in karşısındaki açı geniş açıdır. x bir tam sayı olduğuna göre x kaç farklı değer alabilir?",
      "a": "Geniş açı en uzun kenarın karşısındadır, bu yüzden:\n\n`x² > 6² + 8² = 100 ⇒ x > 10`\n\nÜçgen eşitsizliğinden `x < 6 + 8 = 14` olur.\n\nBirlikte 10 < x < 14 ⇒ x ∈ {11, 12, 13}. Toplam **3** değer vardır. (x = 10 olsaydı üçgen dik üçgen olurdu.)"
    },
    {
      "q": "ABC üçgeninde m(A) = 50° ve m(B) = 65°'dir. Kenar uzunluklarını sıralayınız.",
      "a": "Önce üçüncü açıyı bul: m(C) = 180° − 50° − 65° = 65°.\n\nB ve C açıları eşit olduğundan karşılarındaki kenarlar eşittir: b = c.\n\nA en küçük açı olduğundan karşısındaki a kenarı en kısadır:\n\n`b = c > a`"
    }
  ],
  "quiz": [
    {
      "q": "Kenar uzunlukları 7 cm ve 11 cm olan bir üçgenin üçüncü kenarı x cm'dir. x bir tam sayı olduğuna göre kaç farklı değer alabilir?",
      "choices": [
        "13",
        "14",
        "15",
        "16",
        "17"
      ],
      "answer": 0,
      "why": "11 − 7 < x < 11 + 7 ⇒ 4 < x < 18. Tam sayılar 5, 6, …, 17'dir; sayısı 18 − 4 − 1 = 13. Uç değerleri dâhil eden 15'i seçmek tipik bir hatadır."
    },
    {
      "q": "ABC üçgeninde m(A) = 40° ve m(B) = 75°'dir. Buna göre kenar uzunlukları için aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "a > b > c",
        "a > c > b",
        "c > b > a",
        "b > a > c",
        "b > c > a"
      ],
      "answer": 4,
      "why": "m(C) = 180 − 40 − 75 = 65°. Açılar m(B) > m(C) > m(A) olduğundan karşılarındaki kenarlar b > c > a sıralanır."
    },
    {
      "q": "A, B ve C köyleri aynı doğru üzerinde değildir ve aralarında düz yollar vardır. A–B yolu 9 km, B–C yolu 5 km'dir. A–C yolunun uzunluğu tam sayı kilometredir ve bu yol, A–B yolundan daha uzundur. Buna göre A–C yolunun uzunluğu kaç farklı değer alabilir?",
      "choices": [
        "1",
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": 3,
      "why": "Üçgen eşitsizliği: 9 − 5 < |AC| < 9 + 5 ⇒ 4 < |AC| < 14. Ayrıca |AC| > 9 olduğundan 9 < |AC| < 14 ⇒ 10, 11, 12, 13. Toplam 4 değer."
    },
    {
      "q": "Bir öğrenci 3 cm, 5 cm, 7 cm ve 10 cm uzunluğundaki dört çubuktan üçünü seçerek üçgen biçiminde bir çerçeve yapmak istiyor. Kaç farklı üçgen oluşturabilir?",
      "choices": [
        "1",
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": 1,
      "why": "Üçlüleri tek tek dene: (3, 5, 7): 3 + 5 = 8 > 7, olur. (3, 5, 10): 8 < 10, olmaz. (3, 7, 10): 3 + 7 = 10, eşitlik olduğu için olmaz. (5, 7, 10): 12 > 10, olur. Toplam 2 üçgen."
    },
    {
      "q": "Kenar uzunlukları 4, 7 ve x birim olan bir üçgen dar açılı üçgendir. x bir tam sayı olduğuna göre x'in alabileceği değerlerin toplamı kaçtır?",
      "choices": [
        "15",
        "18",
        "21",
        "24",
        "26"
      ],
      "answer": 2,
      "why": "Üçgen eşitsizliği: 3 < x < 11. x en uzun kenarsa x² < 16 + 49 = 65 ⇒ x ≤ 8. En uzun kenar 7 ise 49 < 16 + x² ⇒ x² > 33 ⇒ x ≥ 6. Buna göre x ∈ {6, 7, 8} ve toplam 21. (x = 5 ve x = 9 geniş açılı üçgen verir.)"
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Açı-Kenar Bağıntıları",
      "subtitle": "Sıralama ve üçgen eşitsizliği",
      "say": "Merhaba! Bu derste bir üçgende açılarla kenarlar arasındaki sıralamayı ve bir kenarın hangi aralıkta olabileceğini öğreneceğiz. Kaç farklı tam sayı değeri alır sorularının hepsi bu iki kurala dayanır."
    },
    {
      "type": "formula",
      "title": "Sıralama kuralı",
      "formula": "m(A) > m(B) > m(C) ⇔ a > b > c",
      "note": "Ölçerek ya da yazılımla doğrulanabilir",
      "say": "Bir üçgende büyük açının karşısında büyük kenar, küçük açının karşısında küçük kenar bulunur. Kural iki yönlüdür. Farklı üçgenlerde ölçüm yaparak bunu doğrulayabilirsin. Ama dikkat, bu kural oran vermez, yalnızca sıralama verir."
    },
    {
      "type": "formula",
      "title": "Üçgen eşitsizliği",
      "formula": "|b − c| < a < b + c",
      "note": "Eşitlik olursa üçgen oluşmaz",
      "say": "Bir kenar, diğer iki kenarın farkından büyük, toplamından küçük olmalıdır. Toplama ya da farka eşit olursa üç nokta aynı doğru üzerine düşer ve üçgen oluşmaz."
    },
    {
      "type": "compare",
      "title": "Kenarlardan tür bulma",
      "left": {
        "label": "a en uzun kenar",
        "items": [
          "a² < b² + c² → dar açılı",
          "a² = b² + c² → dik açılı",
          "a² > b² + c² → geniş açılı"
        ]
      },
      "right": {
        "label": "Unutma",
        "items": [
          "Pisagor teoreminin sonucudur",
          "Önce en uzun kenarı belirle",
          "Üçgen eşitsizliğini de yaz"
        ]
      },
      "say": "En uzun kenarın karesini, diğer iki kenarın kareleri toplamıyla karşılaştır. Küçükse üçgen dar açılı, eşitse dik açılı, büyükse geniş açılıdır. Bu ayrım Pisagor teoreminin bir sonucudur. Üçgen eşitsizliğini kontrol etmeyi de sakın unutma."
    },
    {
      "type": "example",
      "title": "Geniş açı sorusu",
      "q": "Kenarlar 6, 8 ve x; x'in karşısındaki açı geniş. x tam sayısı kaç değer alır?",
      "a": "x² > 100 ⇒ x > 10; x < 14 ⇒ x ∈ {11, 12, 13}",
      "say": "Geniş açı en uzun kenarın karşısında olduğu için x karenin yüzden büyük olması gerekir, yani x ondan büyüktür. Üçgen eşitsizliğinden x on dörtten küçüktür. Böylece on bir, on iki ve on üç olmak üzere üç değer buluruz."
    },
    {
      "type": "steps",
      "title": "Dörtgende köşegen aralığı",
      "items": [
        "Köşegenle iki üçgene ayır",
        "Her üçgen için aralığı yaz",
        "İki aralığın kesişimini al",
        "İstenen tam sayıları say"
      ],
      "say": "Bir dörtgende köşegenin alabileceği değerler sorulursa şekli iki üçgene ayır. Her üçgen için üçgen eşitsizliğini ayrı ayrı yaz. Sonra iki aralığın ortak kısmını al ve istenen tam sayıları say."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Büyük açı karşısında büyük kenar",
        "|b − c| < a < b + c",
        "a² ile b² + c²'yi karşılaştır",
        "Ortak kenarda kesişim al"
      ],
      "say": "Özetleyelim: Büyük açının karşısında büyük kenar vardır. Bir kenar, diğer ikisinin farkı ile toplamı arasındadır. Üçgenin türünü en uzun kenarın karesiyle bulursun. Ortak kenarlı üçgenlerde aralıkları kesiştir. Hadi mini teste!"
    }
  ]
});

TYT.topic({
  "unit": "geo-9-t3",
  "id": "geo-ikizkenar-eskenar-ucgen",
  "title": "İkizkenar ve Eşkenar Üçgen",
  "minutes": 40,
  "level": 2,
  "freq": 3,
  "summary": "İkizkenar üçgende taban açılarının neden eşit olduğunu eş üçgenlerle gerekçelendirmeyi, tepeden inen dikmenin özelliklerini, eşkenar üçgenin yüksekliğini Pisagor ile bulmayı ve şekillerdeki gizli ikizkenarları yakalamayı öğreneceksin.",
  "goals": [
    "İkizkenar üçgenin taban açılarının eşitliğini eş üçgenlerle gerekçelendirir ve açı hesaplarında kullanır.",
    "Tepeden tabana inen yüksekliğin aynı zamanda kenarortay ve açıortay olduğunu açıklar.",
    "Eşkenar üçgenin yüksekliğini Pisagor bağıntısıyla türetir, alanını hesaplar.",
    "Eşit uzunlukları fark ederek şekillerdeki gizli ikizkenar üçgenleri belirler."
  ],
  "outcomes": [
    {
      "code": "MAT.9.3.1",
      "text": "Üçgende açı ve kenarla ilgili özellikleri, üçgenin açıları ve kenarları arasındaki ilişkileri doğrulayabilme veya ispatlayabilme"
    },
    {
      "code": "MAT.9.4.2",
      "text": "İki üçgenin eş veya benzer olması için gerekli olan asgari koşullarla ilgili çıkarım yapabilme"
    }
  ],
  "basis": "Programda ayrı çıktı değildir; 'eşit kenarlar karşısında eşit açılar' MAT.9.3.1'deki açı–kenar özelliklerinin özel durumudur ve eşlik koşullarıyla (MAT.9.4.2) ispatlanır. TYT geometri sorularının çoğunda araç olarak kullanılır.",
  "sections": [
    {
      "h": "İkizkenar üçgen",
      "body": "İki kenarı eşit olan üçgene **ikizkenar üçgen** denir. ABC üçgeninde |AB| = |AC| ise eşit kenarların birleştiği A köşesine **tepe**, [BC] kenarına **taban** denir.\n\n- Eşit kenarların karşısındaki **taban açıları eşittir**: m(B) = m(C).\n- Tersi de doğrudur: Bir üçgende iki açı eşitse karşılarındaki kenarlar eşittir ve üçgen ikizkenardır.\n- Tepe açısı α ise taban açılarının her biri `(180° − α) / 2` olur.\n\nÖrneğin tepe açısı 40° olan ikizkenar üçgenin taban açıları 70°'dir. Ancak yalnızca \"bir açısı 40° olan ikizkenar üçgen\" denirse iki ihtimal vardır: 40°, 70°, 70° ya da 40°, 40°, 100°. Hangi açının tepe açısı olduğu belirtilmemişse iki durumu da düşün."
    },
    {
      "h": "Taban açıları neden eşit?",
      "body": "Bu özelliği eş üçgenlerle gerekçelendirebilirsin. |AB| = |AC| olan ABC üçgeninde A'yı [BC]'nin orta noktası H'ye birleştir.\n\n- |AB| = |AC| (verilen), |BH| = |HC| (H orta nokta), [AH] ortak kenar.\n- KKK eşlik koşuluna göre ABH ≅ ACH olur.\n- Eş üçgenlerin karşılıklı açıları eşit olduğundan m(B) = m(C) bulunur.\n\nAynı eşlikten iki sonuç daha çıkar: m(BAH) = m(HAC), yani [AH] açıortaydır; m(AHB) = m(AHC) ve toplamları 180° olduğundan ikisi de 90°'dir, yani [AH] yüksekliktir. Kısacası tepeden tabana çizilen **yükseklik, kenarortay ve açıortay aynı doğru parçasıdır** ve bu doğru ikizkenar üçgenin simetri eksenidir. (A'dan açıortay çizip KAK koşulunu kullanarak da aynı sonuca ulaşırsın.)\n\nBu özellik Pisagor bağıntısıyla birleşince çok kullanışlıdır. Eşit kenarları 13, tabanı 10 olan ikizkenar üçgende |BH| = 5 ve `h = √(13² − 5²) = 12` bulunur; alan 10 · 12 / 2 = 60 birimkaredir.\n\n> İpucu: Tabandaki herhangi bir P noktasından eşit kenarlara indirilen dikmelerin uzunlukları toplamı, B köşesinden [AC] kenarına inen yüksekliğe eşittir. ABP ve APC üçgenlerinin alanlarını toplayarak bunu görebilirsin."
    },
    {
      "h": "Eşkenar üçgen",
      "body": "Üç kenarı eşit olan üçgene **eşkenar üçgen** denir. Her iki kenarı eşit olduğundan bütün açıları eşittir ve her biri **60°**'dir. Kenarı a olan eşkenar üçgende bir yükseklik tabanı ortalar ve iki dik üçgen oluşturur. Pisagor bağıntısıyla:\n\n`h² = a² − (a / 2)² = 3a² / 4 ⇒ h = a√3 / 2`\n\n`Alan = a · h / 2 = a²√3 / 4`\n\nÖrneğin kenarı 6 olan eşkenar üçgenin yüksekliği 3√3, alanı 9√3'tür. 10. sınıfta üçgende alan konusunda aynı sonuca sinüslü alan formülüyle de ulaşacaksın: (1/2) · a · a · sin 60°.\n\nHer yükseklik aynı zamanda kenarortay, açıortay ve orta dikmedir. Eşkenar üçgenin içindeki **herhangi bir** noktadan üç kenara indirilen dikmelerin uzunlukları toplamı **yüksekliğe eşittir**: Üçgeni bu noktadan üç parçaya bölüp alanları toplayınca a · (x + y + z) / 2 = a · h / 2 elde edilir."
    },
    {
      "h": "Gizli ikizkenarları yakalamak",
      "body": "Sorularda ikizkenar üçgen çoğu zaman açıkça söylenmez; eşit uzunluklar ya da eşit açılar seni ona götürür.\n\n- Bir noktadan çıkan iki doğru parçası eşitse (örneğin |DA| = |DC|) karşılarındaki açılar eşittir.\n- Art arda eşit uzunlukların verildiği sorularda (|AB| = |AD| = |DC| gibi) her adımda dış açı kuralını kullanarak açıları bulursun.\n- Dik üçgende hipotenüsün orta noktası üç köşeye eşit uzaklıktadır; bu da iki ikizkenar üçgen oluşturur.\n\nÖrneğin ABC üçgeninde D noktası [BC] üzerinde, |AD| = |DC| ve m(C) = 30° ise m(DAC) = 30° olur ve ADB açısı, ADC üçgeninin dış açısı olarak 60° bulunur.\n\n> TYT'de nasıl sorulur? Çatı üçgeni, üçgen yol tabelası ya da simetrik bir logo tasarımı ikizkenar ve eşkenar üçgenle modellenir. Simetri eksenini çizmek çoğu zaman çözümün ilk adımıdır."
    }
  ],
  "keyPoints": [
    "|AB| = |AC| ⇔ m(B) = m(C); eşit kenarların karşısındaki açılar eşittir.",
    "Taban açılarının eşitliği, tepeyi tabanın orta noktasına birleştirip KKK eşliğiyle gerekçelendirilir.",
    "Tepe açısı α olan ikizkenar üçgende taban açıları (180° − α) / 2'dir.",
    "İkizkenar üçgende tabana inen yükseklik aynı zamanda kenarortay, açıortay ve simetri eksenidir.",
    "Eşkenar üçgende h = a√3 / 2 (Pisagor ile) ve Alan = a²√3 / 4'tür.",
    "Eşkenar üçgenin içindeki bir noktadan kenarlara inen dikmelerin toplamı yüksekliğe eşittir."
  ],
  "pitfalls": [
    "Bir açısı verilen ikizkenar üçgende o açıyı hemen tepe açısı sanmak; taban açısı da olabilir.",
    "Eşkenar üçgenin yüksekliğini a√3 ya da a/2 almak; doğrusu a√3 / 2'dir.",
    "Tabana inen yüksekliğin kenarortay olduğunu çeşitkenar üçgende de kullanmak; bu yalnızca eşit kenarların arasındaki köşeden inen yükseklik için doğrudur.",
    "Eşlik kurarken açıları eşleştirmeyi unutup harf sırasını karıştırmak."
  ],
  "examples": [
    {
      "q": "ABC üçgeninde D noktası [BC] üzerindedir. |AB| = |AD| = |DC| ve m(C) = 35° olduğuna göre m(BAD) kaç derecedir?",
      "a": "|AD| = |DC| olduğundan ADC ikizkenar üçgendir: m(DAC) = m(C) = 35°.\n\nADB açısı, ADC üçgeninin dış açısıdır: `m(ADB) = 35° + 35° = 70°`\n\n|AB| = |AD| olduğundan ABD ikizkenar üçgendir: m(ABD) = m(ADB) = 70°.\n\nABD üçgeninde: `m(BAD) = 180° − 70° − 70° = 40°`"
    },
    {
      "q": "Kenarı 8 cm olan eşkenar üçgen biçimindeki bir trafik levhasının içindeki bir P noktasından üç kenara olan uzaklıkların toplamı kaç cm'dir?",
      "a": "Eşkenar üçgenin içindeki her nokta için kenarlara olan uzaklıkların toplamı yüksekliğe eşittir.\n\n`h = 8√3 / 2 = 4√3 cm`\n\nP noktası levhanın neresinde olursa olsun toplam **4√3 cm**'dir."
    }
  ],
  "quiz": [
    {
      "q": "Bir tasarımcı, logosu için ikizkenar bir üçgen çiziyor ve açılarından birini 50° yapıyor. Bu açının tepe açısı mı yoksa taban açısı mı olacağına henüz karar vermemiştir. Üçgenin en büyük açısı aşağıdakilerden hangisi olabilir?",
      "choices": [
        "50°",
        "60°",
        "65°",
        "70°",
        "75°"
      ],
      "answer": 2,
      "why": "50° tepe açısıysa açılar 50°, 65°, 65° olur ve en büyük açı 65°'dir. 50° taban açısıysa açılar 50°, 50°, 80° olur ve en büyük açı 80°'dir. Seçeneklerde yalnızca 65° bulunur."
    },
    {
      "q": "Bir çatı makası ikizkenar üçgen biçimindedir. Eğimli iki kirişin her biri 6,5 m, yatay kiriş 12 m uzunluğundadır. Tepe noktasından yatay kirişe dik bir direk konulacaktır. Direğin boyu kaç metredir?",
      "choices": [
        "1,5",
        "2",
        "2,25",
        "2,4",
        "2,5"
      ],
      "answer": 4,
      "why": "İkizkenar üçgende tepeden inen dikme tabanı ortalar: her parça 6 m. Pisagor: h² = 6,5² − 6² = 42,25 − 36 = 6,25 ⇒ h = 2,5 m."
    },
    {
      "q": "ABC üçgeninde |AB| = |AC|'dir. D noktası [AC] üzerindedir ve |BD| = |BC|'dir. m(A) = 36° olduğuna göre m(ABD) kaç derecedir?",
      "choices": [
        "30",
        "36",
        "40",
        "42",
        "48"
      ],
      "answer": 1,
      "why": "m(B) = m(C) = (180 − 36) / 2 = 72°. |BD| = |BC| ⇒ m(BDC) = m(C) = 72° ⇒ m(DBC) = 180 − 144 = 36°. Buradan m(ABD) = 72 − 36 = 36°."
    },
    {
      "q": "Eşkenar üçgen biçimindeki bir bahçenin içinde bir kuyu bulunuyor. Kuyudan bahçenin üç kenarına çekilen dik boruların uzunlukları 2 m, 3 m ve 4 m'dir. Buna göre bahçenin bir kenarı kaç metredir?",
      "choices": [
        "3√3",
        "4√3",
        "5√3",
        "6√3",
        "9"
      ],
      "answer": 3,
      "why": "İç noktadan kenarlara uzaklıkların toplamı yüksekliğe eşittir: h = 2 + 3 + 4 = 9 m. a√3 / 2 = 9 ⇒ a = 18 / √3 = 6√3 m."
    },
    {
      "q": "ABC üçgeninde |AB| = |AC|'dir ve H, [BC] kenarının orta noktasıdır. ABH ve ACH üçgenlerinin eşliğini gösteren koşul ile bu eşlikten çıkan sonuç aşağıdakilerin hangisinde birlikte doğru verilmiştir?",
      "choices": [
        "KKK eşliği; [AH] ⊥ [BC]",
        "AAA eşliği; |BH| = |HC|",
        "KAK eşliği; m(B) = 2 · m(BAH)",
        "AKA eşliği; |AH| = |BC|",
        "KKK eşliği; |AH| = |AB|"
      ],
      "answer": 0,
      "why": "|AB| = |AC|, |BH| = |HC| ve [AH] ortak olduğundan KKK ile ABH ≅ ACH. Karşılıklı açılar eşittir: m(AHB) = m(AHC) ve toplamları 180° olduğundan ikisi de 90°'dir, yani [AH] ⊥ [BC]. AAA bir eşlik koşulu değildir; diğer eşitlikler genel olarak doğru değildir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "İkizkenar ve Eşkenar Üçgen",
      "subtitle": "Simetrinin gücü",
      "say": "Merhaba! Bu derste iki kenarı eşit olan ikizkenar üçgeni ve üç kenarı eşit olan eşkenar üçgeni inceleyeceğiz. Taban açılarının neden eşit olduğunu eş üçgenlerle göstereceğiz; bu simetri pek çok soruyu birkaç adımda çözmeni sağlar."
    },
    {
      "type": "bullets",
      "title": "İkizkenar üçgen",
      "items": [
        "Eşit kenarların karşısında eşit açılar",
        "Taban açısı = (180° − tepe açısı) / 2",
        "Tepeden inen dikme tabanı ortalar",
        "Bu dikme açıortaydır da"
      ],
      "say": "İkizkenar üçgende eşit kenarların karşısındaki taban açıları eşittir. Tepe açısını yüz seksenden çıkarıp ikiye bölersen bir taban açısını bulursun. Tepeden tabana indirilen dikme hem tabanı ortalar hem de tepe açısını ikiye böler."
    },
    {
      "type": "steps",
      "title": "Taban açıları neden eşit?",
      "items": [
        "Tepeyi tabanın orta noktası H'ye birleştir",
        "|AB| = |AC|, |BH| = |HC|, [AH] ortak",
        "KKK ile ABH ≅ ACH",
        "m(B) = m(C) ve [AH] ⊥ [BC]"
      ],
      "say": "Tepe noktasını tabanın orta noktasına birleştirelim. İki üçgende eşit kenarlar, tabanın yarıları ve ortak kenar karşılıklı olarak eşittir. Kenar kenar kenar koşuluyla üçgenler eştir. Böylece taban açıları eşit çıkar ve bu doğru parçası tabana dik olur."
    },
    {
      "type": "formula",
      "title": "Eşkenar üçgen",
      "formula": "h = a√3 / 2   ·   Alan = a²√3 / 4",
      "note": "Pisagor'dan: h² = a² − (a/2)²",
      "say": "Kenarı a olan eşkenar üçgende yükseklik tabanı ortalar. Pisagor ile yüksekliğin karesi, a kareden a bölü iki karenin çıkarılmasıyla bulunur; sonuç a çarpı kök üç bölü ikidir. Alan ise a kare çarpı kök üç bölü dörttür."
    },
    {
      "type": "compare",
      "title": "Uzaklık toplamı kuralları",
      "left": {
        "label": "Eşkenar üçgen",
        "items": [
          "İç noktadan üç kenara",
          "Uzaklıklar toplamı = h"
        ]
      },
      "right": {
        "label": "İkizkenar üçgen",
        "items": [
          "Tabandaki noktadan eşit kenarlara",
          "Toplam = eşit kenara ait yükseklik"
        ]
      },
      "say": "Eşkenar üçgenin içindeki herhangi bir noktadan üç kenara olan uzaklıkların toplamı yüksekliğe eşittir. İkizkenar üçgende ise tabandaki bir noktadan eşit kenarlara olan uzaklıkların toplamı, eşit kenara ait yüksekliğe eşittir. İkisi de alan toplamından gelir."
    },
    {
      "type": "example",
      "title": "Gizli ikizkenarlar",
      "q": "|AB| = |AD| = |DC|, D ∈ [BC], m(C) = 35°. m(BAD) = ?",
      "a": "m(DAC) = 35°, m(ADB) = 70°, m(ABD) = 70°, m(BAD) = 40°",
      "say": "A D ile D C eşit olduğu için D A C açısı da otuz beş derecedir. A D B açısı dış açı olarak yetmiş derece olur. A B ile A D eşit olduğu için B açısı da yetmiş derecedir. Geriye kırk derece kalır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Eşit kenar ↔ eşit açı (KKK ile ispat)",
        "Tepeden inen dikme: yükseklik, kenarortay, açıortay",
        "h = a√3 / 2, Alan = a²√3 / 4",
        "Bir açı verilirse iki durumu dene"
      ],
      "say": "Özetleyelim: Eşit kenarların karşısında eşit açılar vardır ve bunu eş üçgenlerle ispatlarız. İkizkenar üçgende tepeden inen dikme üç görevi birden yapar. Eşkenar üçgenin yüksekliğini Pisagor ile bulursun. Bir açı verilen ikizkenar üçgende iki durumu da düşün. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "geo-9-t4",
  "id": "geo-geometrik-donusumler",
  "title": "Geometrik Dönüşümler: Yansıma, Öteleme ve Dönme",
  "minutes": 40,
  "level": 2,
  "freq": 2,
  "summary": "Yansıma, öteleme ve dönme dönüşümlerinin şekli nasıl taşıdığını, hangi özelliklerin değişmediğini, art arda iki yansımanın öteleme ya da dönmeye denk olduğunu ve kare ızgarada görüntü bulmayı öğreneceksin.",
  "goals": [
    "Yansıma, öteleme ve dönme altında şeklin değişen ve değişmeyen özelliklerine ilişkin genellemelere ulaşır.",
    "Koordinat düzleminde ya da kare ızgarada bir şeklin dönüşüm altındaki görüntüsünü bulur.",
    "Paralel ya da kesişen iki doğruya göre art arda yapılan yansımaları tek bir dönüşümle ilişkilendirir.",
    "Kilim, halı ve süsleme motiflerinde kullanılan dönüşümleri yorumlar."
  ],
  "outcomes": [
    {
      "code": "MAT.9.4.1",
      "text": "Geometrik dönüşümlerle ilgili çıkarım yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Dönüşüm ve eşlik",
      "body": "Bir **geometrik dönüşüm**, düzlemdeki her noktayı bir başka noktaya, yani görüntüsüne taşıyan kuraldır. Bu konuda üç dönüşümü inceleyeceksin: **yansıma**, **öteleme** ve **dönme**. Üçünün ortak özelliği şekli bükmemesi, büyütüp küçültmemesidir:\n\n- Kenar uzunlukları, açı ölçüleri, çevre ve alan değişmez.\n- Doğrusal noktalar doğrusal kalır; paralel doğrular paralel kalır.\n\nBu yüzden **bir şekil ile dönüşüm altındaki görüntüsü eştir**. Değişebilen yalnızca şeklin konumu ve yönüdür. Tüm kenar uzunlukları belli olan üçgen, biçim ve büyüklük olarak tektir; dönüşümlerle bu üçgenin düzlemin farklı yerlerinde istediğin kadar eşini üretebilirsin."
    },
    {
      "h": "Yansıma",
      "body": "Bir d doğrusuna göre yansımada P noktasının görüntüsü P' ise d, [PP'] doğru parçasının **orta dikmesidir**: P ile P' doğruya dik bir çizgi üzerinde ve doğruya eşit uzaklıktadır. Doğru üzerindeki noktalar yerinde kalır.\n\nKoordinat düzleminde:\n\n| Yansıma | Kural |\n| --- | --- |\n| x eksenine göre | (x, y) → (x, −y) |\n| y eksenine göre | (x, y) → (−x, y) |\n| x = k doğrusuna göre | (x, y) → (2k − x, y) |\n\nYansıma, köşelerin dolanma yönünü tersine çevirir: Saat yönünde A, B, C diye okunan bir üçgenin görüntüsünde A', B', C' saat yönünün tersine okunur. Aynada sağ elinin sol el gibi görünmesi bundandır."
    },
    {
      "h": "Öteleme",
      "body": "Ötelemede her nokta **aynı yönde ve aynı miktarda** kayar. Koordinatlarda sağa a, yukarı b birimlik öteleme `(x, y) → (x + a, y + b)` kuralıyla yapılır; a ya da b negatifse sola ya da aşağı kayılır. Öteleme şeklin yönünü korur ve görüntünün her kenarı şekildeki karşılığına paraleldir.\n\nÖrneğin A(2, −1) noktası 3 birim sola ve 4 birim yukarı ötelenirse A'(−1, 3) olur."
    },
    {
      "h": "Dönme",
      "body": "Dönmenin iki bileşeni vardır: **dönme merkezi** O ve **dönme açısı** α. P'nin görüntüsü P' için `|OP| = |OP'|` ve `m(POP') = α` olur. Aksi söylenmedikçe pozitif açı saat yönünün tersine dönmeyi gösterir.\n\nOrijin etrafında sık kullanılan dönmeler:\n\n- 90° (saat yönünün tersine): `(x, y) → (−y, x)`\n- 180°: `(x, y) → (−x, −y)`; bu, orijine göre simetriye eşittir.\n\nÖrneğin (3, 1) noktası orijin etrafında saat yönünün tersine 90° döndürülürse (−1, 3) olur. Kare ızgarada kontrol etmek kolaydır: Orijinden 3 sağa, 1 yukarı giden ok, dönünce 3 yukarı, 1 sola gider."
    },
    {
      "h": "İki yansıma: öteleme ya da dönme",
      "body": "Dönüşümler arasında güzel bir ilişki vardır:\n\n- Bir şekle **paralel iki doğruya göre art arda** yansıma uygulanırsa sonuç bir **ötelemedir**. Öteleme doğrulara diktir ve miktarı doğrular arasındaki uzaklığın **iki katıdır**.\n- **Kesişen iki doğruya göre art arda** yansıma uygulanırsa sonuç bir **dönmedir**. Dönme merkezi doğruların kesişim noktası, dönme açısı doğrular arasındaki açının **iki katıdır**.\n\nÖrneğin x = 1 ve x = 4 doğrularına göre sırayla yansıtılan nokta 2 · 3 = 6 birim sağa ötelenmiş olur: (0, 2) → (2, 2) → (6, 2). İki yansıma dolanma yönünü iki kez ters çevirdiği için sonuçtaki öteleme ve dönme yönü korur."
    },
    {
      "h": "Kilimlerden logolara",
      "body": "Türk kilim ve halılarındaki motifler çoğu zaman bir temel şeklin yansıma ve ötelemeyle tekrarlanmasıyla oluşur; bir bordürde aynı motif eşit aralıklarla ötelenir. Selçuklu taş işçiliğindeki yıldız ve geçme süslemeler ise bir merkez etrafında döndürülmüş eş parçalardan kurulur. Logo tasarımında da bir parçanın 120°'lik dönmelerle üç kez tekrarlanması sık görülür.\n\n> TYT'de nasıl sorulur? Kare ızgarada bir şeklin köşe koordinatları verilir; art arda dönüşümlerden sonra bir köşenin yeri ya da şekli görüntüsüne hangi dönüşümün taşıdığı sorulur. Her adımı ayrı uygula, sonra kenar uzunluklarının korunduğunu kontrol et."
    }
  ],
  "keyPoints": [
    "Yansıma, öteleme ve dönme uzunluğu, açıyı, çevreyi ve alanı korur; şekil ile görüntüsü eştir.",
    "d doğrusuna göre yansımada d, [PP'] doğru parçasının orta dikmesidir; doğru üzerindeki noktalar sabit kalır.",
    "x eksenine göre (x, −y); y eksenine göre (−x, y); x = k doğrusuna göre (2k − x, y).",
    "Öteleme: (x, y) → (x + a, y + b).",
    "Orijin etrafında 90° (saat yönünün tersine): (x, y) → (−y, x); 180°: (x, y) → (−x, −y).",
    "Paralel iki doğruya göre art arda yansıma bir ötelemedir; miktarı doğrular arası uzaklığın 2 katıdır.",
    "Kesişen iki doğruya göre art arda yansıma bir dönmedir; açısı doğrular arasındaki açının 2 katıdır.",
    "Yansıma dolanma yönünü ters çevirir; öteleme ve dönme korur."
  ],
  "pitfalls": [
    "x eksenine göre yansımada x'in işaretini değiştirmek; değişen y'dir.",
    "Paralel iki doğruya göre art arda yansımada ötelemeyi doğrular arasındaki uzaklık kadar almak; iki katıdır.",
    "Dönmede yönü kontrol etmemek; saat yönünde 90° dönme (x, y) → (y, −x) verir.",
    "Yansımanın da yönü koruduğunu sanmak; köşelerin okunma yönü tersine döner."
  ],
  "examples": [
    {
      "q": "Köşeleri A(1, 1), B(4, 1) ve C(1, 3) olan üçgen önce y eksenine göre yansıtılıyor, sonra 5 birim sağa öteleniyor. C köşesinin son görüntüsü nedir? Üçgenin alanı değişir mi?",
      "a": "y eksenine göre yansımada x'in işareti değişir: C(1, 3) → (−1, 3).\n\n5 birim sağa öteleme x'e 5 ekler: (−1, 3) → **(4, 3)**.\n\nAynı işlemle A'nın görüntüsü (4, 1), B'nin görüntüsü (1, 1) olur. İlk üçgen dik kenarları 3 ve 2 olan dik üçgendir; alanı 3 · 2 / 2 = 3 birimkaredir. Görüntünün dik kenarları da 3 ve 2'dir, alan değişmez. Yalnızca köşelerin okunma yönü tersine dönmüştür, çünkü bir yansıma uygulanmıştır."
    },
    {
      "q": "Bir kilim deseninde temel motif, O noktasında 30°'lik açıyla kesişen d₁ ve d₂ doğrularına göre art arda yansıtılıyor. Motifin son görüntüsü tek bir dönüşümle nasıl elde edilir? Bu dönüşüm art arda kaç kez uygulanırsa motif ilk konumuna döner?",
      "a": "Kesişen iki doğruya göre art arda yansıma bir dönmedir. Dönme merkezi O, dönme açısı 2 · 30° = **60°**'dir.\n\n60°'lik dönme art arda 6 kez uygulanırsa toplam dönme 360° olur ve motif ilk konumuna döner. Bu yüzden desen, O etrafında dizilmiş 6 eş motiften oluşur."
    }
  ],
  "quiz": [
    {
      "q": "Kare ızgaralı bir kâğıda çizilen bir kilim motifinin tepe noktası koordinat düzleminde T(2, 5) noktasıdır. Motif önce x = 4 doğrusuna göre yansıtılıyor, sonra 3 birim aşağı öteleniyor. T noktasının son görüntüsü aşağıdakilerden hangisidir?",
      "choices": [
        "(2, 2)",
        "(6, 2)",
        "(6, 8)",
        "(−2, 2)",
        "(10, 2)"
      ],
      "answer": 1,
      "why": "x = 4 doğrusuna göre yansıma: (2 · 4 − 2, 5) = (6, 5). 3 birim aşağı öteleme: (6, 5 − 3) = (6, 2). (−2, 2), y eksenine göre yansıtan; (10, 2), 2k + x yazan kişinin bulduğu değerdir."
    },
    {
      "q": "Bir şekle aşağıdaki işlemlerden hangisi uygulandığında elde edilen görüntünün ilk şekle eş olduğu söylenemez?",
      "choices": [
        "Bir doğruya göre yansıma",
        "Öteleme",
        "Bir nokta etrafında 90° dönme",
        "Paralel iki doğruya göre art arda iki yansıma",
        "Kenar uzunluklarını iki katına çıkaran büyütme"
      ],
      "answer": 4,
      "why": "Yansıma, öteleme, dönme ve bunların art arda uygulanması uzunlukları korur; görüntü şekle eştir. Büyütmede açılar korunur ama kenarlar iki katına çıkar; görüntü şekle benzerdir, eş değildir."
    },
    {
      "q": "Bir logo tasarımcısı, temel bir parçayı O noktasında kesişen ve aralarında 40°'lik açı bulunan iki doğruya göre art arda yansıtıyor. Elde edilen görüntü, temel parçanın O etrafında kaç derecelik dönmesiyle de elde edilebilirdi?",
      "choices": [
        "20",
        "40",
        "80",
        "140",
        "160"
      ],
      "answer": 2,
      "why": "Kesişen iki doğruya göre art arda yansıma, kesişim noktası etrafında doğrular arasındaki açının iki katı kadar dönmedir: 2 · 40° = 80°. 40°, iki katını almayı unutanların seçeneğidir."
    },
    {
      "q": "Bir halı bordüründe temel motif, aralarında 12 cm bulunan iki paralel doğruya göre art arda yansıtılarak tekrarlanıyor. Motifin son görüntüsü, ilk motifin kaç cm ötelenmesiyle elde edilen görüntüyle aynıdır?",
      "choices": [
        "6",
        "12",
        "18",
        "24",
        "36"
      ],
      "answer": 3,
      "why": "Paralel iki doğruya göre art arda yansıma, doğrulara dik yönde ve doğrular arası uzaklığın iki katı kadar ötelemedir: 2 · 12 = 24 cm."
    },
    {
      "q": "Köşeleri A(0, 0), B(4, 0) ve C(4, 3) olan ABC üçgeni, orijin etrafında saat yönünün tersine 90° döndürülüyor. C köşesinin görüntüsü C' olduğuna göre |CC'| kaç birimdir?",
      "choices": [
        "5√2",
        "5",
        "7",
        "7√2",
        "10"
      ],
      "answer": 0,
      "why": "C(4, 3) → C'(−3, 4). Dönme merkezine uzaklık korunur: |OC| = |OC'| = √(16 + 9) = 5 ve m(COC') = 90°. OCC' ikizkenar dik üçgen olduğundan |CC'| = 5√2. Doğrudan hesap: √(7² + 1²) = √50 = 5√2."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Geometrik Dönüşümler",
      "subtitle": "Yansıma, öteleme, dönme",
      "say": "Merhaba! Bu derste bir şekli aynada yansıtmayı, kaydırmayı ve bir nokta etrafında döndürmeyi inceleyeceğiz. Bu üç dönüşümün neyi değiştirip neyi koruduğunu bulacak, kilim motiflerinden logolara kadar her yerde onları tanıyacağız."
    },
    {
      "type": "bullets",
      "title": "Değişmeyenler",
      "items": [
        "Kenar uzunlukları",
        "Açı ölçüleri",
        "Çevre ve alan",
        "Sonuç: görüntü ile şekil eştir"
      ],
      "say": "Yansıma, öteleme ve dönme şekli bükmez, büyütmez. Kenar uzunlukları, açı ölçüleri, çevre ve alan aynı kalır. Bu yüzden bir şekil ile dönüşüm altındaki görüntüsü her zaman eştir; değişen yalnızca konum ve yöndür."
    },
    {
      "type": "compare",
      "title": "Koordinatlarda kurallar",
      "left": {
        "label": "Yansıma",
        "items": [
          "x eksenine göre: (x, −y)",
          "y eksenine göre: (−x, y)",
          "x = k'ye göre: (2k − x, y)"
        ]
      },
      "right": {
        "label": "Öteleme ve dönme",
        "items": [
          "Öteleme: (x + a, y + b)",
          "Orijinde 90°: (−y, x)",
          "Orijinde 180°: (−x, −y)"
        ]
      },
      "say": "x eksenine göre yansımada y'nin işareti, y eksenine göre yansımada x'in işareti değişir. Ötelemede koordinatlara sabit sayılar eklenir. Orijin etrafında saat yönünün tersine doksan derece dönmede koordinatların yeri değişir ve ilki eksi işaret alır."
    },
    {
      "type": "formula",
      "title": "Dönme",
      "formula": "|OP| = |OP'|   ·   m(POP') = α",
      "note": "Pozitif açı: saat yönünün tersi",
      "say": "Dönmede her nokta, dönme merkezine olan uzaklığını korur ve merkez etrafında aynı açı kadar döner. Aksi söylenmedikçe pozitif açı saat yönünün tersine dönmeyi anlatır. Dönme merkezi ve dönme açısı, dönmenin iki bileşenidir."
    },
    {
      "type": "compare",
      "title": "Art arda iki yansıma",
      "left": {
        "label": "Paralel doğrular",
        "items": [
          "Sonuç: öteleme",
          "Miktar: uzaklığın 2 katı"
        ]
      },
      "right": {
        "label": "Kesişen doğrular",
        "items": [
          "Sonuç: dönme",
          "Açı: aradaki açının 2 katı"
        ]
      },
      "say": "Bir şekli paralel iki doğruya göre art arda yansıtırsan sonuç bir ötelemedir ve kayma miktarı doğrular arasındaki uzaklığın iki katıdır. Kesişen iki doğruya göre yansıtırsan sonuç bir dönmedir; dönme açısı doğrular arasındaki açının iki katıdır."
    },
    {
      "type": "example",
      "title": "Kilim motifi",
      "q": "T(2, 5) önce x = 4'e göre yansıyor, sonra 3 birim aşağı kayıyor. Son konum?",
      "a": "(2, 5) → (6, 5) → (6, 2)",
      "say": "x eşittir dört doğrusuna göre yansımada nokta doğrunun öbür yanına, aynı uzaklığa geçer; iki, altı olur. Sonra üç birim aşağı kaydırınca ordinat beşten ikiye iner. Son konum altı virgül iki noktasıdır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Dönüşüm sonrası görüntü şekle eş",
        "Yansıma yönü ters çevirir",
        "Paralel iki yansıma = öteleme",
        "Kesişen iki yansıma = dönme"
      ],
      "say": "Özetleyelim: Yansıma, öteleme ve dönme uzunlukları ve açıları korur; görüntü şekle eştir. Yansıma köşelerin okunma yönünü ters çevirir. Paralel iki doğruya göre iki yansıma ötelemeye, kesişen iki doğruya göre iki yansıma dönmeye denktir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "geo-9-t4",
  "id": "geo-eslik-benzerlik",
  "title": "Üçgenlerde Eşlik ve Benzerlik Koşulları",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "İki üçgenin eş ya da benzer olması için gereken asgari koşulları, benzerlik oranının çevre ve alana nasıl yansıdığını ve bir üçgenden hareketle ona benzer üçgenler oluşturmanın yollarını öğreneceksin.",
  "goals": [
    "Eşlik ve benzerlik koşullarına ilişkin varsayımları örnek ve karşıt örneklerle sınar.",
    "Benzerlik koşullarını kullanarak karşılıklı kenarları doğru eşleştirir ve benzerlik oranını bulur.",
    "Benzerlik oranından çevreler ve alanlar oranını hesaplar.",
    "Bir üçgene paralel ya da yükseklik çizerek benzer üçgenler oluşturur ve bunu problemlerde kullanır."
  ],
  "outcomes": [
    {
      "code": "MAT.9.4.2",
      "text": "İki üçgenin eş veya benzer olması için gerekli olan asgari koşullarla ilgili çıkarım yapabilme"
    },
    {
      "code": "MAT.9.4.3",
      "text": "Bir üçgenden hareketle ona benzer üçgenler oluşturma ile ilgili yansıtma yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Eşlik ve asgari koşullar",
      "body": "Karşılıklı bütün kenarları ve açıları eşit olan üçgenlere **eş üçgenler** denir ve ABC ≅ DEF biçiminde gösterilir. Harflerin sırası önemlidir: A ile D, B ile E, C ile F eşleşir. Eş üçgenler yansıma, öteleme ve dönme dönüşümleriyle birbirinin üzerine taşınabilir.\n\nAltı eşitliğin hepsini kontrol etmek gerekmez; asgari koşullar şunlardır:\n\n- **KKK:** Üç kenar eşit.\n- **KAK:** İki kenar ve bunların arasındaki açı eşit.\n- **AKA:** İki açı ve bunların arasındaki kenar eşit. İki açı eşitse üçüncüsü de eşit olacağından iki açı ve karşılıklı herhangi bir kenar da yeter.\n\nBu koşullara varsayımları sınayarak ulaşılır. \"Açıları ikişer ikişer eşit olan üçgenler eş midir?\" Hayır: Kenarları 3, 4, 5 ve 6, 8, 10 olan üçgenlerin açıları aynıdır ama boyutları farklıdır. Yani **AAA bir eşlik koşulu değildir**. İki kenar ile bunların arasında olmayan bir açının eşitliği de genel olarak eşlik için yetmez."
    },
    {
      "h": "Benzerlik ve benzerlik koşulları",
      "body": "Karşılıklı açıları eşit, karşılıklı kenarları orantılı olan üçgenlere **benzer üçgenler** denir: ABC ∼ DEF. Karşılıklı kenarların oranına **benzerlik oranı** (k) denir.\n\n`|AB| / |DE| = |BC| / |EF| = |AC| / |DF| = k`\n\nBenzerlik için asgari koşullar:\n\n- **AA:** İki açı eşit (üçüncü açı kendiliğinden eşit olur).\n- **KAK:** İki kenar orantılı ve bu kenarların arasındaki açılar eşit.\n- **KKK:** Üç kenar orantılı.\n\n**Eş üçgenlerde benzerlik oranı 1'dir**; yani her eş üçgen çifti benzerdir ama her benzer çift eş değildir.\n\n> İpucu: Benzer üçgenleri yazarken eşit açıları aynı sıraya koy. Böylece karşılıklı kenarlar kendiliğinden eşleşir."
    },
    {
      "h": "Benzerlik oranı neleri belirler?",
      "body": "Benzerlik oranı k ise **çevreler oranı da k** olur; karşılıklı yükseklikler, kenarortaylar ve açıortaylar da aynı oranı korur. **Alanlar oranı ise k²**'dir, çünkü alan iki uzunluğun çarpımıyla hesaplanır. Benzerlik oranı 2/3 olan iki üçgenin çevreleri oranı 2/3, alanları oranı 4/9'dur.\n\nBir fotoğraf ya da logo, kenarları 3 katına çıkarılarak büyütülürse çevresi 3 katına, alanı 9 katına çıkar. Ölçeği 1 : 100 olan bir maketteki 1 cm²'lik yüzey, gerçekte 10.000 cm², yani 1 m²'dir."
    },
    {
      "h": "Bir üçgene benzer üçgenler oluşturmak",
      "body": "Benzerlik geometri problemlerinin temelindedir. Verilen bir üçgene benzer üçgenleri şu yollarla üretebilirsin:\n\n1. **İçte paralel:** ABC üçgeninde [BC]'ye paralel bir doğru [AB]'yi D'de, [AC]'yi E'de keserse yöndeş açılar eşit olur ve AA koşuluyla ADE ∼ ABC olur.\n2. **Dışta paralel:** [AB] ve [AC] kenarları B ve C'den öteye uzatılıp uzantılar [BC]'ye paralel bir doğruyla kesilirse ABC'ye benzer, daha büyük bir üçgen oluşur.\n3. **Dik üçgende yükseklik:** m(A) = 90° olan ABC üçgeninde A'dan hipotenüse [AH] yüksekliği çizilirse oluşan iki dik üçgen birbirine ve ilk üçgene benzerdir: ABC ∼ HBA ∼ HAC.\n4. **Kenar orta noktaları:** Kenarların orta noktaları birleştirilirse üçgen, ilk üçgene k = 1/2 oranında benzer dört eş üçgene ayrılır.\n\nİlk iki yol Tales teoreminin, üçüncüsü Öklid ve Pisagor teoremlerinin ispatında kullanılacak.\n\n> TYT'de nasıl sorulur? Benzer üçgen çifti çoğu zaman çizimsiz, metinle betimlenir: bir kenara paralel bir çıta, bir maketteki çatı üçgeni gibi. Önce eşit açıları bul, benzerliği harf sırasına dikkat ederek yaz, sonra uzunluk için k, alan için k² kullan."
    }
  ],
  "keyPoints": [
    "Eşlik koşulları: KKK, KAK, AKA; AAA bir eşlik koşulu değildir.",
    "Benzerlik koşulları: AA, KAK (orantılı iki kenar ve eşit ara açı), KKK (orantılı üç kenar).",
    "Eş üçgenlerde benzerlik oranı 1'dir; her eş çift benzerdir, tersi doğru değildir.",
    "Benzerlik oranı k ise çevreler ve karşılıklı tüm uzunluklar oranı k, alanlar oranı k²'dir.",
    "Bir kenara paralel çizilen doğru, içte ya da dışta ilk üçgene benzer bir üçgen oluşturur.",
    "Dik üçgende hipotenüse çizilen yükseklik, birbirine ve ilk üçgene benzer iki üçgen oluşturur.",
    "Kenar orta noktaları birleştirilince k = 1/2 oranında benzer dört eş üçgen oluşur."
  ],
  "pitfalls": [
    "Benzer üçgenlerde kenarları eşit açıların sırasına dikkat etmeden eşleştirmek.",
    "Alanlar oranını benzerlik oranına eşit almak; alanlar oranı k²'dir.",
    "Açıları aynı diye üçgenleri eş saymak; açıların eşitliği yalnızca benzerlik verir.",
    "KAK benzerliğinde orantılı kenarların arasında olmayan bir açıyı kullanmak."
  ],
  "examples": [
    {
      "q": "ABC üçgeninde |AB| = 6 cm, |AC| = 8 cm, |BC| = 7 cm ve m(A) = 50°'dir. DEF üçgeninde |DE| = 9 cm, |DF| = 12 cm ve m(D) = 50°'dir. Üçgenler benzer midir? |EF| kaç cm'dir? Çevreleri ve alanları oranı nedir?",
      "a": "|AB| / |DE| = 6 / 9 = 2/3 ve |AC| / |DF| = 8 / 12 = 2/3; bu kenarların arasındaki açılar da eşittir (50°). KAK benzerlik koşuluyla ABC ∼ DEF ve k = 2/3.\n\n`|BC| / |EF| = 2/3 ⇒ |EF| = 7 · 3/2 = 10,5 cm`\n\nÇevreler oranı k = 2/3, alanlar oranı k² = 4/9'dur."
    },
    {
      "q": "Kenarları |AB| = 4 cm, |AC| = 5 cm ve |BC| = 6 cm olan ABC üçgenine benzer ve en kısa kenarı 10 cm olan bir üçgeni, A köşesini sabit tutarak nasıl çizersin? Yeni üçgenin diğer kenarları kaç cm olur?",
      "a": "En kısa kenar [AB] olduğundan benzerlik oranı k = 10 / 4 = 2,5 olmalıdır.\n\n- [AB] ışını üzerinde |AB₁| = 10 cm olacak biçimde B₁ noktasını al.\n- B₁ noktasından [BC]'ye paralel bir doğru çiz; bu doğru [AC] ışınını C₁ noktasında kessin.\n\nYöndeş açılar eşit olduğundan AB₁C₁ ∼ ABC (AA). Bütün kenarlar 2,5 katına çıkar:\n\n`|AC₁| = 5 · 2,5 = 12,5 cm` ve `|B₁C₁| = 6 · 2,5 = 15 cm`"
    }
  ],
  "quiz": [
    {
      "q": "Kenarları 9 cm, 12 cm ve 15 cm olan üçgen biçimli bir logo, kenarları orantılı olarak büyütülerek bir afişe basılıyor. Afişteki logonun en kısa kenarı 24 cm olduğuna göre afişteki logonun alanı kaç cm²'dir?",
      "choices": [
        "144",
        "216",
        "288",
        "384",
        "512"
      ],
      "answer": 3,
      "why": "9-12-15 üçgeni dik üçgendir; alanı 9 · 12 / 2 = 54 cm². Benzerlik oranı k = 24 / 9 = 8/3, alanlar oranı k² = 64/9. Afişteki alan 54 · 64/9 = 384 cm². Kontrol: kenarlar 24, 32, 40 ve 24 · 32 / 2 = 384. 144 cm², alanı k ile çarpanların bulduğu değerdir."
    },
    {
      "q": "Bir öğrenci \"Karşılıklı açıları eşit olan iki üçgen eştir.\" varsayımında bulunuyor. Aşağıdaki üçgen çiftlerinden hangisi bu varsayımın yanlış olduğunu gösterir?",
      "choices": [
        "Kenarları 3, 4, 5 cm ve 6, 8, 10 cm olan iki üçgen",
        "Kenarları 3, 4, 5 cm olan iki üçgen",
        "Kenarları 3, 4, 5 cm ve 5, 12, 13 cm olan iki üçgen",
        "Açıları 30°, 60°, 90° ve 45°, 45°, 90° olan iki üçgen",
        "Kenarları 4 cm olan iki eşkenar üçgen"
      ],
      "answer": 0,
      "why": "3-4-5 ve 6-8-10 üçgenlerinin kenarları orantılı olduğundan açıları eşittir (KKK benzerliği) ama kenarları farklı olduğundan eş değildir; varsayım çürür. Eş çiftler varsayımı çürütmez; açıları farklı çiftler ise varsayımın koşulunu sağlamadığı için bir şey göstermez."
    },
    {
      "q": "Bir mimarlık öğrencisi, çatısının ön yüzü üçgen biçiminde olan bir binanın 1 : 50 ölçekli maketini yapıyor. Maketteki çatı üçgeninin taban kenarı 24 cm, bu kenara ait yüksekliği 7 cm'dir. Gerçek çatının bu üçgen yüzünün alanı kaç m²'dir?",
      "choices": [
        "0,42",
        "10,5",
        "21",
        "42",
        "84"
      ],
      "answer": 2,
      "why": "Gerçek boyutlar 24 · 50 = 1200 cm = 12 m ve 7 · 50 = 350 cm = 3,5 m'dir; alan 12 · 3,5 / 2 = 21 m². Ya da maketteki 84 cm²'lik alan 50² = 2500 ile çarpılır: 210.000 cm² = 21 m². 0,42 m², alanı ölçeğin karesi yerine ölçekle büyütmenin sonucudur."
    },
    {
      "q": "Üçgen biçimindeki bir vitray camın içine, [BC] kenarına paralel bir metal çıta yerleştiriliyor. Çıta [AB] kenarını D'de, [AC] kenarını E'de kesiyor; |AD| = 3 cm ve |AB| = 12 cm'dir. A köşesi tarafında kalan ADE üçgeni kırmızı camdır ve alanı 6 cm²'dir. Vitray camın tamamının alanı kaç cm²'dir?",
      "choices": [
        "24",
        "48",
        "72",
        "90",
        "96"
      ],
      "answer": 4,
      "why": "Çıta [BC]'ye paralel olduğundan yöndeş açılar eşittir ve ADE ∼ ABC (AA). k = 3 / 12 = 1/4, alanlar oranı 1/16. Camın tamamı 6 · 16 = 96 cm². 90 cm², yalnızca çıtanın altında kalan bölgedir; 24 cm², alanı k ile büyütmenin sonucudur."
    },
    {
      "q": "ABC üçgeninde m(A) = 90°'dir ve [AH], hipotenüse ait yüksekliktir (H ∈ [BC]). Bu çizimle oluşan üçgenler için aşağıdaki benzerlik yazımlarından hangisi doğrudur?",
      "choices": [
        "ABC ∼ HAB ∼ HCA",
        "ABC ∼ HBA ∼ HAC",
        "ABC ∼ AHB ∼ AHC",
        "ABC ≅ HBA ≅ HAC",
        "ABC ∼ BHA ∼ CHA"
      ],
      "answer": 1,
      "why": "HBA üçgeninde H dik açı, B ortak açı, A'daki açı 90° − m(B) = m(C)'dir; bu yüzden ABC ∼ HBA. HAC üçgeninde H dik açı, C ortak, A'daki açı m(B)'dir; bu yüzden ABC ∼ HAC. Harfler eşit açılar aynı sırada olacak biçimde yazılır; üçgenlerin boyutları farklı olduğundan eş değildirler."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Eşlik ve Benzerlik Koşulları",
      "subtitle": "Aynı biçim, farklı boyut",
      "say": "Merhaba! Bu derste iki üçgenin ne zaman tıpatıp aynı, ne zaman yalnızca aynı biçimde olduğunu en az bilgiyle nasıl anlayacağımızı göreceğiz. Sonra bir üçgenden hareketle ona benzer yeni üçgenler üreteceğiz."
    },
    {
      "type": "compare",
      "title": "Asgari koşullar",
      "left": {
        "label": "Eşlik",
        "items": [
          "KKK",
          "KAK",
          "AKA",
          "AAA yetmez"
        ]
      },
      "right": {
        "label": "Benzerlik",
        "items": [
          "AA",
          "KAK (orantılı kenarlar)",
          "KKK (orantılı kenarlar)"
        ]
      },
      "say": "Eşlik için üç kenar, iki kenar ve aradaki açı ya da iki açı ve aradaki kenarın eşitliği yeterlidir. Açıların eşit olması tek başına eşlik vermez. Benzerlik içinse iki açının eşit olması yeter; kenarlarda ise eşitlik yerine orantı aranır."
    },
    {
      "type": "bullets",
      "title": "Varsayımı sına",
      "items": [
        "Açıları eşit üçgenler eş mi? Hayır",
        "3-4-5 ve 6-8-10: aynı açılar, farklı boyut",
        "Eş üçgenlerde benzerlik oranı 1"
      ],
      "say": "Açıları eşit olan üçgenler eş midir diye soralım. Üç dört beş ile altı sekiz on üçgenlerinin açıları aynıdır ama boyutları farklıdır; tek bir karşıt örnek varsayımı çürütür. Eş üçgenler ise benzerlik oranı bir olan benzer üçgenlerdir."
    },
    {
      "type": "formula",
      "title": "Benzerlik oranı",
      "formula": "Uzunluklar oranı = k   ·   Alanlar oranı = k²",
      "note": "Çevre, yükseklik ve kenarortay da k oranında",
      "say": "Benzerlik oranı k ise kenarlar, çevreler, yükseklikler ve kenarortaylar hep k oranındadır. Alanlar ise k karenin oranındadır. Yani kenarlar üç katına çıkınca alan dokuz katına çıkar."
    },
    {
      "type": "steps",
      "title": "Benzer üçgen oluşturmanın yolları",
      "items": [
        "Bir kenara paralel çiz: içte küçük üçgen",
        "Kenarları uzatıp paralel çiz: dışta büyük üçgen",
        "Dik açıdan hipotenüse yükseklik: üç benzer üçgen",
        "Kenar ortalarını birleştir: k = 1/2"
      ],
      "say": "Bir kenara paralel çizersen içte küçük, kenarları uzatıp paralel çizersen dışta büyük bir benzer üçgen elde edersin. Dik üçgende dik açıdan hipotenüse yükseklik çizince birbirine benzer üç üçgen oluşur. Kenar ortalarını birleştirince de yarı oranında benzer dört eş üçgen çıkar."
    },
    {
      "type": "example",
      "title": "Logoyu büyütmek",
      "q": "9-12-15 cm'lik logo, en kısa kenarı 24 cm olacak biçimde büyütülüyor. Yeni alan?",
      "a": "k = 8/3; alan 54 · 64/9 = 384 cm²",
      "say": "İlk logonun alanı elli dört santimetrekaredir. Benzerlik oranı yirmi dört bölü dokuz, yani sekiz bölü üçtür. Alan, bu oranın karesiyle, yani altmış dört bölü dokuzla çarpılır ve üç yüz seksen dört santimetrekare bulunur."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Eşlik: KKK, KAK, AKA",
        "Benzerlik: AA yeterli",
        "Alanlar oranı = k²",
        "Paralel ya da yükseklikle benzer üçgen üret"
      ],
      "say": "Özetleyelim: Eşlik için kenar kenar kenar, kenar açı kenar ya da açı kenar açı koşulu gerekir. Benzerlik için iki açının eşitliği yeter. Benzerlik oranı k ise alanlar oranı k karedir. Paralel ya da yükseklik çizerek benzer üçgenler üretebilirsin. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "geo-9-t4",
  "id": "geo-tales-teoremi",
  "title": "Tales Teoremi ve Benzerlik Problemleri",
  "minutes": 45,
  "level": 2,
  "freq": 2,
  "summary": "Bir kenara paralel doğrunun kenarları nasıl orantılı böldüğünü, Tales teoremini benzerlikle ispatlamayı ve gölge, ayna, harita gibi bağlamlardaki benzerlik problemlerini adım adım çözmeyi öğreneceksin.",
  "goals": [
    "Temel orantı teoremini benzer üçgenlerle ispatlar ve kenar uzunluklarını hesaplar.",
    "Tales teoremini temel orantı teoremine dayanarak ispatlar.",
    "Kelebek biçimli benzer üçgenleri tanır ve doğru orantıyı kurar.",
    "Gölge, ayna ve harita problemlerini benzerlikle modeller, çözümünü kontrol eder."
  ],
  "outcomes": [
    {
      "code": "MAT.9.4.4",
      "text": "Tales, Öklid ve Pisagor teoremlerini ispatlayabilme"
    },
    {
      "code": "MAT.9.4.5",
      "text": "Eşlik ve benzerlikle ilgili çıkarım ve teoremleri içeren problemleri çözebilme"
    }
  ],
  "sections": [
    {
      "h": "Temel orantı teoremi",
      "body": "ABC üçgeninde D ∈ [AB], E ∈ [AC] ve **DE ∥ BC** olsun. Paralellikten yöndeş açılar eşittir: m(ADE) = m(ABC) ve m(AED) = m(ACB). AA koşuluyla ADE ∼ ABC olur ve\n\n`|AD| / |AB| = |AE| / |AC| = |DE| / |BC|`\n\nyazılır. İlk eşitliğin iki tarafını ters çevirip 1 çıkarırsan `|DB| / |AD| = |EC| / |AE|` elde edersin. Yani **bir kenara paralel olan doğru, kestiği iki kenarı aynı oranda böler**: `|AD| / |DB| = |AE| / |EC|`.\n\nTersi de doğrudur: Bir doğru iki kenarı aynı oranda bölüyorsa üçüncü kenara paraleldir. D ve E kenarların orta noktalarıysa DE ∥ BC ve |DE| = |BC| / 2 olur; bu doğru parçasına **orta taban** denir.\n\n> Dikkat: |DE| / |BC| oranında paydaya |DB| değil |AB| gelir. |AD| = 2 ve |DB| = 3 ise |DE| / |BC| = 2/5'tir, 2/3 değil."
    },
    {
      "h": "Tales teoremi ve ispatı",
      "body": "**Tales teoremi:** Birbirine paralel en az üç doğru, kendilerini kesen doğrular üzerinde orantılı parçalar ayırır. d₁ ∥ d₂ ∥ d₃ doğrularını birinci kesen A, B, C; ikinci kesen D, E, F noktalarında kessin:\n\n`|AB| / |BC| = |DE| / |EF|`\n\nİspat, bir üçgenden benzer üçgen oluşturma fikrine dayanır:\n\n1. A'yı F'ye birleştir; [AF], d₂ doğrusunu P noktasında kessin.\n2. ACF üçgeninde BP ∥ CF olduğundan temel orantı teoremiyle `|AB| / |BC| = |AP| / |PF|` olur.\n3. FDA üçgeninde PE ∥ AD olduğundan `|DE| / |EF| = |AP| / |PF|` olur.\n4. İki oran aynı orana eşit olduğundan `|AB| / |BC| = |DE| / |EF|` bulunur.\n\nKesenler bir noktada kesişiyorsa ispat daha kısadır: Kesişim noktası ile paraleller iç içe benzer üçgenler oluşturur."
    },
    {
      "h": "Kelebek benzerliği",
      "body": "[AC] ile [BD] doğru parçaları E noktasında kesişsin ve **AB ∥ DC** olsun. Ters açılar ve iç ters açılar eşit olduğundan EAB ∼ ECD olur:\n\n`|EA| / |EC| = |EB| / |ED| = |AB| / |CD|`\n\nBu kelebek biçimi yamukta köşegenlerin kesişiminde ve iki direk arasına çapraz gerilen iplerde karşına çıkar. Boyları a ve b olan iki dik direğin her birinin tepesinden ötekinin dibine ip gerilirse ipler yerden `a · b / (a + b)` yükseklikte kesişir; bu değer direkler arasındaki uzaklığa bağlı değildir."
    },
    {
      "h": "Gölgeyle, aynayla ve haritayla ölçmek",
      "body": "Rivayete göre Miletli Tales, Mısır piramitlerinden birinin yüksekliğini gölgesinden hesaplamıştır. Güneş ışınları paralel geldiği için aynı anda ölçülen boylar ile gölgeler orantılıdır. Boyu 1,8 m olan bir öğrencinin gölgesi 1,2 m iken bir ağacın gölgesi 8 m ise ağacın boyu `1,8 · 8 / 1,2 = 12 m`'dir.\n\nAyna yönteminde yere konan küçük bir aynada bir binanın tepesi görülür. Gelme açısı yansıma açısına eşit olduğundan göz–ayna ve bina–ayna dik üçgenleri benzerdir (AA).\n\nHaritalar ve maketler de benzerliğe dayanır. Ölçeği 1 : 50.000 olan haritada 4 cm, gerçekte 200.000 cm, yani 2 km'dir. Alanlar ise ölçeğin karesiyle büyür."
    },
    {
      "h": "Problem çözme adımları",
      "body": "Benzerlik problemlerinde şu sırayı izle:\n\n1. **Verilen ve istenenleri ayır:** Metindeki uzunlukları, paralellikleri ve dik açıları kaba bir şekle işle.\n2. **İlişkiyi bul:** Hangi doğrular paralel, hangi açılar eşit? Benzer üçgen çiftini harf sırasına dikkat ederek yaz.\n3. **Strateji kur:** Bilinmeyene x de, karşılıklı kenarları oranla.\n4. **Çöz ve kontrol et:** Sonuç makul mü? Ağacın boyu öğrencinin boyundan kısa çıktıysa oranı ters kurmuş olabilirsin.\n5. **Gözden geçir:** Aynı soruyu temel orantı yerine Tales ya da kelebek benzerliğiyle çözmek daha kısa olur muydu?\n\n> TYT'de nasıl sorulur? Şekil çoğu zaman çizilmez; paralel sokaklar, gölgeler ya da bir çatı kirişi metinle betimlenir. Önce paralelleri bul, sonra benzer üçgeni kur."
    }
  ],
  "keyPoints": [
    "DE ∥ BC ise ADE ∼ ABC ve |AD| / |AB| = |AE| / |AC| = |DE| / |BC|.",
    "Paralel doğru kestiği kenarları aynı oranda böler: |AD| / |DB| = |AE| / |EC|; tersi de doğrudur.",
    "Orta taban üçüncü kenara paraleldir ve onun yarısıdır.",
    "Tales: Paralel en az üç doğru, kesenler üzerinde orantılı parçalar ayırır: |AB| / |BC| = |DE| / |EF|.",
    "Tales teoremi, yardımcı bir doğru parçası çizilip temel orantı teoremi iki kez uygulanarak ispatlanır.",
    "Kelebek: AB ∥ DC ve köşegenler E'de kesişirse EAB ∼ ECD.",
    "Gölge ve ayna problemlerinde paralel ışınlar ya da eşit yansıma açıları AA benzerliği verir."
  ],
  "pitfalls": [
    "|DE| / |BC| oranında |AD| / |DB| kullanmak; doğrusu |AD| / |AB|'dir.",
    "Gölge probleminde oranı ters kurmak; boy ile gölge her iki üçgende aynı sırayla oranlanmalıdır.",
    "Tales teoreminde bir kesendeki parçayı öteki kesenin toplam uzunluğuyla oranlamak.",
    "Harita sorusunda alanı ölçekle çarpmak; alan ölçeğin karesiyle büyür."
  ],
  "examples": [
    {
      "q": "Birbirine paralel Lale, Gül ve Nergis sokakları; Cumhuriyet ve Zafer caddelerini kesiyor. Cumhuriyet Caddesi üzerinde Lale ile Gül sokakları arası 120 m, Gül ile Nergis sokakları arası 180 m'dir. Zafer Caddesi üzerinde Lale ile Nergis sokakları arası 400 m olduğuna göre Zafer Caddesi'nin Gül ile Nergis sokakları arasındaki kısmı kaç metredir?",
      "a": "Sokaklar paralel olduğundan Tales teoremi uygulanır. Cumhuriyet Caddesi'ndeki parçaların oranı `120 / 180 = 2 / 3`'tür.\n\nZafer Caddesi'ndeki parçalar 2k ve 3k olsun: `2k + 3k = 400 ⇒ k = 80`.\n\nGül ile Nergis arası `3k = 240 m`'dir. Kontrol: 160 / 240 = 2/3."
    },
    {
      "q": "Aralarında 12 m bulunan, boyları 3 m ve 6 m olan iki dik direğin her birinin tepesinden ötekinin dibine gergin bir ip bağlanıyor. İpler yerden kaç metre yükseklikte kesişir?",
      "a": "Kısa direğin dibi A, tepesi B; uzun direğin dibi C, tepesi D olsun. İpler P'de kesişsin; P'nin yerdeki dik izdüşümü H, |PH| = h ve |AH| = x olsun.\n\n- [AD] ipi üzerinde AHP ∼ ACD olduğundan `h / 6 = x / 12`\n- [CB] ipi üzerinde CHP ∼ CAB olduğundan `h / 3 = (12 − x) / 12`\n\nİki eşitliği toplarsan `h / 6 + h / 3 = 1 ⇒ h / 2 = 1 ⇒ h = 2 m` bulunur.\n\nKısa yol: `3 · 6 / (3 + 6) = 2`. Direkler arası uzaklık 20 m olsaydı da sonuç değişmezdi."
    }
  ],
  "quiz": [
    {
      "q": "Güneşli bir günde aynı saatte boyu 1,5 m olan bir öğrencinin gölgesi 2 m, bir binanın gölgesi 24 m olarak ölçülüyor. Buna göre binanın yüksekliği kaç metredir?",
      "choices": [
        "12",
        "16",
        "18",
        "20",
        "32"
      ],
      "answer": 2,
      "why": "Işınlar paralel olduğundan boy ile gölge orantılıdır: 1,5 / 2 = h / 24 ⇒ h = 18 m. 32 m, oranı ters kurup 24 · 2 / 1,5 hesaplayanların bulduğu değerdir."
    },
    {
      "q": "Bir evin çatı cephesi ABC üçgeni biçimindedir ve [BC] yatay taban kirişidir. Tabana paralel bir ara kiriş, D ∈ [AB] ve E ∈ [AC] olacak biçimde [DE] olarak yerleştiriliyor. |AD| = 2 m, |DB| = 3 m ve |DE| = 4 m olduğuna göre taban kirişi kaç metredir?",
      "choices": [
        "10",
        "6",
        "7,5",
        "8",
        "12"
      ],
      "answer": 0,
      "why": "DE ∥ BC olduğundan ADE ∼ ABC ve k = |AD| / |AB| = 2/5'tir. |BC| = 4 · 5/2 = 10 m. 6 m, oranı |AD| / |DB| ile kurup 4 · 3/2 hesaplayanların bulduğu değerdir."
    },
    {
      "q": "Birbirine paralel üç sokak, iki caddeyi kesiyor. Birinci caddede birinci ile ikinci sokak arası 90 m, ikinci ile üçüncü sokak arası 150 m'dir. İkinci caddede birinci ile üçüncü sokak arası 320 m'dir. Buna göre ikinci caddede birinci ile ikinci sokak arası kaç metredir?",
      "choices": [
        "96",
        "108",
        "112",
        "120",
        "200"
      ],
      "answer": 3,
      "why": "Tales teoremine göre ikinci caddedeki parçalar da 90 : 150 = 3 : 5 oranındadır. 3k + 5k = 320 ⇒ k = 40 ve birinci ile ikinci sokak arası 3k = 120 m'dir. 200 m, ikinci ile üçüncü sokak arasıdır."
    },
    {
      "q": "Gözleri yerden 1,5 m yükseklikte olan bir öğrenci, yere koyduğu küçük bir aynada okulun bayrak direğinin tepesini görüyor. Öğrencinin aynaya uzaklığı 2,5 m, aynanın direğin dibine uzaklığı 20 m'dir. Öğrenci ve direk zemine diktir. Gelme açısı yansıma açısına eşit olduğuna göre direğin boyu kaç metredir?",
      "choices": [
        "7,5",
        "9",
        "10",
        "10,5",
        "12"
      ],
      "answer": 4,
      "why": "Işının zeminle aynanın iki yanında yaptığı açılar eşit ve iki üçgen de dik üçgen olduğundan üçgenler benzerdir (AA): 1,5 / 2,5 = h / 20 ⇒ h = 12 m."
    },
    {
      "q": "d₁ ∥ d₂ ∥ d₃ doğrularını iki doğru kesiyor; birinci kesen A, B, C; ikinci kesen D, E, F noktalarında kesiyor. Tales teoremini ispatlamak için [AF] çiziliyor ve d₂ ile kesişimi P olarak adlandırılıyor. Oluşan ACF ve FDA üçgenlerinin her birinde d₂ bir kenara paraleldir. Bu ispatta iki kez kullanılan teorem aşağıdakilerden hangisidir?",
      "choices": [
        "Pisagor teoremi",
        "Temel orantı teoremi",
        "Üçgen eşitsizliği",
        "Dış açı teoremi",
        "Öklid teoremi"
      ],
      "answer": 1,
      "why": "ACF üçgeninde BP ∥ CF, FDA üçgeninde PE ∥ AD'dir. Temel orantı teoremi iki kez uygulanınca |AB| / |BC| ve |DE| / |EF| oranlarının ikisi de |AP| / |PF| oranına eşit çıkar."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Tales Teoremi",
      "subtitle": "Paraleller oranı korur",
      "say": "Merhaba! Bu derste üçgende bir kenara paralel çizilen doğrunun kenarları nasıl orantılı böldüğünü göreceğiz. Ardından Tales teoremini benzerlikle ispatlayıp gölge, ayna ve harita problemlerini adım adım çözeceğiz."
    },
    {
      "type": "formula",
      "title": "Temel orantı teoremi",
      "formula": "DE ∥ BC ⇒ |AD| / |AB| = |AE| / |AC| = |DE| / |BC|",
      "note": "Kenarlar aynı oranda bölünür: |AD| / |DB| = |AE| / |EC|",
      "say": "Üçgende bir kenara paralel doğru çizersen yöndeş açılar eşit olur ve küçük üçgen büyüğe benzer. Böylece küçük üçgenin kenarları büyüğün kenarlarıyla aynı oranda olur. Dikkat et, üçüncü kenarı oranlarken paydaya parçanın değil bütün kenarın uzunluğu gelir."
    },
    {
      "type": "steps",
      "title": "Tales teoreminin ispatı",
      "items": [
        "A'yı F'ye birleştir; d₂'yi P'de kessin",
        "ACF üçgeni: |AB| / |BC| = |AP| / |PF|",
        "FDA üçgeni: |DE| / |EF| = |AP| / |PF|",
        "Sonuç: |AB| / |BC| = |DE| / |EF|"
      ],
      "say": "Paralel doğruları kesen iki doğru düşün. Birinci kesendeki A noktasını ikinci kesendeki F noktasına birleştirelim. Oluşan iki üçgende temel orantı teoremini uygularız. İki oran da aynı orana eşit çıktığı için kesenlerdeki parçalar orantılıdır."
    },
    {
      "type": "compare",
      "title": "İki benzerlik biçimi",
      "left": {
        "label": "İç içe",
        "items": [
          "DE ∥ BC",
          "ADE ∼ ABC",
          "Ortak köşe A"
        ]
      },
      "right": {
        "label": "Kelebek",
        "items": [
          "AB ∥ DC",
          "Köşegenler E'de kesişir",
          "EAB ∼ ECD"
        ]
      },
      "say": "Benzer üçgenler iki biçimde karşına çıkar. İç içe biçimde küçük üçgen büyüğün içindedir ve ortak bir köşeleri vardır. Kelebek biçiminde ise iki üçgen bir noktada ters açılarla karşılaşır. İkisinde de paralellik iki açının eşitliğini verir."
    },
    {
      "type": "example",
      "title": "Gölgeyle ağaç ölçmek",
      "q": "Boy 1,8 m, gölge 1,2 m; ağacın gölgesi 8 m. Ağaç kaç metre?",
      "a": "1,8 / 1,2 = h / 8 ⇒ h = 12 m",
      "say": "Güneş ışınları paralel geldiği için boylar ve gölgeler orantılıdır. Bir virgül sekizin bir virgül ikiye oranı, ağacın boyunun sekize oranına eşittir. Buradan ağacın on iki metre olduğunu buluruz. Ağaç öğrenciden uzun çıktı, yani sonuç makul."
    },
    {
      "type": "bullets",
      "title": "Problem çözme adımları",
      "items": [
        "Verilenleri kaba bir şekle işle",
        "Paralelleri ve eşit açıları bul",
        "Benzer üçgeni harf sırasıyla yaz",
        "Orantıyı kur ve çöz",
        "Sonucu kontrol et"
      ],
      "say": "Bir benzerlik problemine başlarken önce verilenleri kaba bir şekle işle. Sonra paralel doğruları ve eşit açıları bul, benzer üçgenleri harf sırasına dikkat ederek yaz. Orantıyı kurup çöz ve sonucun makul olup olmadığını mutlaka kontrol et."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Paralel doğru kenarları aynı oranda böler",
        "Tales: paraleller kesenleri orantılı böler",
        "Kelebek: ters ve iç ters açılar",
        "Gölge, ayna, harita: AA benzerliği"
      ],
      "say": "Özetleyelim: Kenara paralel doğru, kestiği kenarları aynı oranda böler. Tales teoremi bunu en az üç paralel doğruya genişletir ve temel orantıyla ispatlanır. Gölge, ayna ve harita problemleri birer benzerlik problemidir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "geo-9-t4",
  "id": "geo-dik-ucgen",
  "title": "Pisagor ve Öklid Teoremleri",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Hipotenüse çizilen yüksekliğin oluşturduğu benzer üçgenlerden Öklid bağıntılarını, bu bağıntılarla Pisagor teoreminin ispatını, Pisagor'un dar ve geniş açılı üçgenler için sonuçlarını ve özel dik üçgenleri öğreneceksin.",
  "goals": [
    "Öklid bağıntılarını hipotenüse çizilen yükseklikle oluşan benzer üçgenlerden ispatlar.",
    "Pisagor teoremini Öklid'in dik kenar bağıntılarını kullanarak ispatlar.",
    "Kenar uzunluklarından üçgenin dar, dik ya da geniş açılı olduğunu Pisagor'un sonuçlarıyla yorumlar.",
    "Merdiven, ekran ve rampa gibi bağlamlarda Pisagor üçlüleri ve özel dik üçgenlerle hesap yapar."
  ],
  "outcomes": [
    {
      "code": "MAT.9.4.4",
      "text": "Tales, Öklid ve Pisagor teoremlerini ispatlayabilme"
    },
    {
      "code": "MAT.9.4.5",
      "text": "Eşlik ve benzerlikle ilgili çıkarım ve teoremleri içeren problemleri çözebilme"
    }
  ],
  "sections": [
    {
      "h": "Öklid bağıntıları ve ispatı",
      "body": "ABC üçgeninde m(A) = 90° olsun ve A'dan hipotenüse [AH] yüksekliği çizilsin. |BH| = p, |HC| = k ve |AH| = h diyelim. Eşlik ve benzerlik konusunda gördüğün gibi oluşan üçgenler birbirine ve ilk üçgene benzerdir: **ABC ∼ HBA ∼ HAC**. Karşılıklı kenarları oranlarsan Öklid bağıntıları çıkar:\n\n- HBA ∼ HAC ⇒ |HB| / |HA| = |HA| / |HC| ⇒ `h² = p · k`\n- HBA ∼ ABC ⇒ |HB| / |AB| = |AB| / |BC| ⇒ `|AB|² = p · |BC|`\n- HAC ∼ ABC ⇒ |HC| / |AC| = |AC| / |BC| ⇒ `|AC|² = k · |BC|`\n\nAlanı iki yoldan yazınca `|AB| · |AC| = |BC| · h` bulunur. Örneğin |BH| = 4 ve |HC| = 9 ise h² = 36, yani h = 6'dır.\n\n> İpucu: Bağıntıyı unutursan benzer üçgenleri harf sırasıyla yazıp yeniden üret."
    },
    {
      "h": "Pisagor teoreminin ispatı",
      "body": "Ortaokulda tam kare uzunluklarla kullandığın Pisagor teoremini artık ispatlayabilirsin. Öklid'in iki dik kenar bağıntısını taraf tarafa topla:\n\n`|AB|² + |AC|² = p · |BC| + k · |BC| = (p + k) · |BC| = |BC|²`\n\nÇünkü p + k = |BC|'dir. Böylece dik kenarlar b, c ve hipotenüs a için `b² + c² = a²` elde edilir. Teoremin başka ispatları da vardır: Kenarı b + c olan bir karenin köşelerine dört eş dik üçgen yerleştirip ortada kalan karenin alanını hesaplamak da aynı sonuca götürür.\n\nTersi de doğrudur: Kenarları bu eşitliği sağlayan üçgen dik üçgendir. Tam sayı kenarlı dik üçgenler, yani **Pisagor üçlüleri**, zaman kazandırır: 3-4-5, 5-12-13, 8-15-17, 7-24-25 ve bunların katları. 1,5-2-2,5 üçgeni 3-4-5 üçgeninin yarısıdır."
    },
    {
      "h": "Pisagor'un sonuçları: dar mı, geniş mi?",
      "body": "ABC üçgeninde A açısı geniş olsun. C'den AB doğrusuna inen dikmenin ayağı H, A'nın ötesine, üçgenin dışına düşer. |AH| = x ve |CH| = t dersen iki dik üçgende Pisagor uygulanır:\n\n`a² = t² + (c + x)² = (t² + x²) + c² + 2cx = b² + c² + 2cx`\n\nx > 0 olduğundan **a² > b² + c²** olur. Yani geniş açılı üçgende geniş açının karşısındaki kenarın karesi, diğer iki kenarın kareleri toplamından büyüktür. A dar açıysa dikmenin ayağı AB ışını üzerine düşer, 2cx terimi çıkarılır ve a² < b² + c² bulunur.\n\nÖrneğin kenarları 7, 8 ve 12 olan üçgende 144 > 49 + 64 = 113 olduğundan 12'nin karşısındaki açı geniştir. 10. sınıfta bu hesabın kosinüs teoremine dönüştüğünü göreceksin."
    },
    {
      "h": "Özel dik üçgenler",
      "body": "Açıları özel olan iki dik üçgenin kenar oranlarını bilmek hem bu konuda hem de 10. sınıftaki trigonometrik oranlarda işine yarar:\n\n- **30-60-90 üçgeni:** Kenarlar `a : a√3 : 2a` oranındadır. Bu üçgen, eşkenar üçgenin bir yüksekliğiyle ikiye bölünmesinden oluşur; bu yüzden 30°'nin karşısındaki kenar hipotenüsün **yarısıdır**.\n- **45-45-90 üçgeni:** İkizkenar dik üçgendir; kenarlar `a : a : a√2` oranındadır. Karenin köşegeninin kenarın √2 katı olması bu yüzdendir.\n\nÖrneğin hipotenüsü 10 olan 30-60-90 üçgeninde kısa dik kenar 5, uzun dik kenar 5√3'tür."
    },
    {
      "h": "Bağlamda dik üçgen",
      "body": "Duvara dayalı bir merdiven, bir yükleme rampası, ekranın köşegeni ya da iki nokta arasındaki kuş uçuşu mesafe dik üçgenle modellenir. Ekranlar köşegen uzunluğuyla anılır: Eni 80 cm, boyu 60 cm olan bir ekranın köşegeni 100 cm, yani yaklaşık 39 inçtir (1 inç ≈ 2,54 cm).\n\n> TYT'de nasıl sorulur? Şekil metinle verilir. Önce dik açıyı bul ve hipotenüsü onun karşısına yerleştir; sonra kenarlarda bir Pisagor üçlüsünün katı olup olmadığına bak."
    }
  ],
  "keyPoints": [
    "m(A) = 90° ve [AH] yükseklik ise ABC ∼ HBA ∼ HAC.",
    "Öklid: h² = p · k, |AB|² = p · |BC|, |AC|² = k · |BC|.",
    "Dik üçgende |AB| · |AC| = |BC| · h (alanın iki yazılışı).",
    "Pisagor: b² + c² = a²; Öklid'in dik kenar bağıntıları toplanarak ispatlanır.",
    "En uzun kenar a için a² > b² + c² ise üçgen geniş, a² < b² + c² ise dar açılıdır.",
    "Pisagor üçlüleri: 3-4-5, 5-12-13, 8-15-17, 7-24-25 ve katları.",
    "30-60-90: a : a√3 : 2a; 45-45-90: a : a : a√2."
  ],
  "pitfalls": [
    "Hipotenüsü yanlış seçmek; hipotenüs her zaman dik açının karşısındaki kenardır.",
    "Öklid'de |AB|² = p · k yazmak; p · k yüksekliğin karesini verir.",
    "30-60-90 üçgeninde √3 katını 30°'nin karşısına vermek; √3 katı 60°'nin karşısındaki kenardır.",
    "Geniş ya da dar açı sorusunda üçgen eşitsizliğini kontrol etmeyi unutmak."
  ],
  "examples": [
    {
      "q": "ABC üçgeninde m(A) = 90°, [AH] ⊥ [BC], H ∈ [BC], |BH| = 9 cm ve |HC| = 16 cm'dir. |AH|, |AB| ve |AC| kaç cm'dir?",
      "a": "|BC| = 9 + 16 = 25 cm.\n\n`|AH|² = 9 · 16 = 144 ⇒ |AH| = 12`\n\n`|AB|² = 9 · 25 = 225 ⇒ |AB| = 15`\n\n`|AC|² = 16 · 25 = 400 ⇒ |AC| = 20`\n\nKontrol: 15² + 20² = 625 = 25² (Pisagor) ve 15 · 20 = 25 · 12 = 300 (alan)."
    },
    {
      "q": "6,5 m uzunluğundaki bir merdiven, alt ucu duvardan 2,5 m uzakta olacak biçimde dik bir duvara dayanmıştır. Merdivenin alt ucu duvardan 1,4 m daha uzaklaştırılırsa üst ucu kaç metre aşağı kayar?",
      "a": "Başlangıçta üst ucun yüksekliği: `√(6,5² − 2,5²) = √(42,25 − 6,25) = √36 = 6 m`\n\nYeni durumda alt uç duvardan 2,5 + 1,4 = 3,9 m uzaktadır:\n\n`√(6,5² − 3,9²) = √(42,25 − 15,21) = √27,04 = 5,2 m`\n\nÜst uç 6 − 5,2 = **0,8 m** aşağı kayar. (3,9-5,2-6,5 üçgeni, 3-4-5 üçgeninin 1,3 katıdır.)"
    }
  ],
  "quiz": [
    {
      "q": "Dik kenarları 9 cm ve 12 cm olan bir dik üçgende hipotenüse ait yükseklik kaç cm'dir?",
      "choices": [
        "6",
        "7,2",
        "7,5",
        "8",
        "8,4"
      ],
      "answer": 1,
      "why": "Hipotenüs 15 cm'dir (3-4-5'in 3 katı). Alanın iki yazılışından 9 · 12 = 15 · h ⇒ h = 108 / 15 = 7,2 cm. 7,5 cm, hipotenüse ait kenarortaydır."
    },
    {
      "q": "Dikdörtgen biçimindeki bir televizyon ekranının eni 120 cm, boyu 50 cm'dir. Televizyonlar ekran köşegeninin inç cinsinden uzunluğuyla anılır (1 inç ≈ 2,54 cm). Bu ekran en yakın tam sayıya yuvarlandığında kaç inçtir?",
      "choices": [
        "40",
        "43",
        "46",
        "51",
        "67"
      ],
      "answer": 3,
      "why": "Köşegen √(120² + 50²) = √16.900 = 130 cm'dir (5-12-13'ün 10 katı). 130 / 2,54 ≈ 51,2 olduğundan ekran yaklaşık 51 inçtir. 67, kenarları toplayıp 170 cm bulanların sonucudur."
    },
    {
      "q": "Bir öğrenci 7 cm, 8 cm ve 12 cm uzunluğundaki üç çubuğun uçlarını birleştirerek üçgen biçiminde bir çerçeve yapıyor. Bu çerçeve için aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "12 cm'lik çubuğun karşısındaki açı geniş açıdır.",
        "Çerçeve bir dik üçgendir.",
        "Çerçevenin bütün açıları dar açıdır.",
        "8 cm'lik çubuğun karşısındaki açı geniş açıdır.",
        "Bu çubuklarla üçgen oluşturulamaz."
      ],
      "answer": 0,
      "why": "7 + 8 = 15 > 12 olduğundan üçgen oluşur. 12² = 144 > 7² + 8² = 113 olduğundan en uzun kenarın karşısındaki açı geniştir. Bir üçgende geniş açı yalnızca en uzun kenarın karşısında olabilir."
    },
    {
      "q": "Bir kamyonun yerden 1,2 m yükseklikteki kasasına, kasadan yatay olarak 3,5 m uzakta yere değen düz bir yükleme rampası konuyor. Rampanın uzunluğu kaç metredir?",
      "choices": [
        "3,5",
        "3,6",
        "3,7",
        "3,9",
        "4,7"
      ],
      "answer": 2,
      "why": "Rampa dik üçgenin hipotenüsüdür: √(1,2² + 3,5²) = √(1,44 + 12,25) = √13,69 = 3,7 m. Bu, 12-35-37 üçlüsünün onda biridir. 4,7, iki uzunluğu toplayanların bulduğu değerdir."
    },
    {
      "q": "ABC üçgeninde m(A) = 90°, [AH] ⊥ [BC], H ∈ [BC], |AH| = 6 cm ve |BH| = 4 cm'dir. Buna göre |AC| kaç cm'dir?",
      "choices": [
        "9",
        "3√10",
        "√97",
        "12",
        "3√13"
      ],
      "answer": 4,
      "why": "h² = p · k ⇒ 36 = 4 · |HC| ⇒ |HC| = 9 cm ve |BC| = 13 cm. |AC|² = |HC| · |BC| = 9 · 13 = 117 ⇒ |AC| = 3√13 cm. Kontrol: |AH|² + |HC|² = 36 + 81 = 117. 9, |HC|'yi |AC| sananların seçeneğidir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Pisagor ve Öklid Teoremleri",
      "subtitle": "Benzerlikten ispata",
      "say": "Merhaba! Bu derste dik üçgende hipotenüse çizilen yüksekliğin oluşturduğu benzer üçgenlerden Öklid bağıntılarını çıkaracağız. Sonra bu bağıntılarla Pisagor teoremini ispatlayacak, dar ve geniş açılı üçgenleri kenarlardan ayırt etmeyi öğreneceğiz."
    },
    {
      "type": "steps",
      "title": "Öklid bağıntıları",
      "items": [
        "Dik açıdan hipotenüse yükseklik çiz",
        "ABC ∼ HBA ∼ HAC",
        "h² = p · k",
        "|AB|² = p · |BC|, |AC|² = k · |BC|"
      ],
      "say": "Dik açılı köşeden hipotenüse bir yükseklik çizelim. Oluşan iki küçük üçgen birbirine ve büyük üçgene benzerdir. Küçük üçgenlerin kenarlarını oranlarsak yüksekliğin karesinin, hipotenüs üzerindeki iki parçanın çarpımına eşit olduğunu buluruz. Bir dik kenarın karesi de kendi tarafındaki parça ile hipotenüsün çarpımıdır."
    },
    {
      "type": "formula",
      "title": "Pisagor'un ispatı",
      "formula": "|AB|² + |AC|² = (p + k) · |BC| = |BC|²",
      "note": "Öklid'in iki dik kenar bağıntısını topla",
      "say": "Şimdi iki dik kenar bağıntısını taraf tarafa toplayalım. Sağ tarafta hipotenüs, iki parçanın toplamıyla çarpılır. İki parçanın toplamı zaten hipotenüs olduğu için sonuç hipotenüsün karesidir. İşte Pisagor teoremi, benzerlikten ispatlandı."
    },
    {
      "type": "compare",
      "title": "Pisagor'un sonuçları",
      "left": {
        "label": "Dar açılı",
        "items": [
          "a² < b² + c²",
          "Dikmenin ayağı içeride"
        ]
      },
      "right": {
        "label": "Geniş açılı",
        "items": [
          "a² > b² + c²",
          "Dikmenin ayağı dışarıda"
        ]
      },
      "say": "En uzun kenarın karesini diğer iki kenarın kareleri toplamıyla karşılaştır. Küçükse üçgen dar açılı, büyükse geniş açılıdır. Geniş açıda dikmenin ayağı üçgenin dışına düşer ve hesaba fazladan bir terim ekler; bu yüzden karşıdaki kenarın karesi büyür."
    },
    {
      "type": "compare",
      "title": "Özel dik üçgenler",
      "left": {
        "label": "30-60-90",
        "items": [
          "a : a√3 : 2a",
          "Eşkenar üçgenin yarısı"
        ]
      },
      "right": {
        "label": "45-45-90",
        "items": [
          "a : a : a√2",
          "Karenin yarısı"
        ]
      },
      "say": "Otuz altmış doksan üçgeninde otuz derecenin karşısındaki kenar hipotenüsün yarısıdır, altmış derecenin karşısındaki kenar bunun kök üç katıdır. Kırk beş kırk beş doksan üçgeninde dik kenarlar eşittir ve hipotenüs dik kenarın kök iki katıdır."
    },
    {
      "type": "example",
      "title": "Kayan merdiven",
      "q": "6,5 m'lik merdivenin alt ucu duvardan 2,5 m'den 3,9 m'ye çekiliyor. Üst uç ne kadar kayar?",
      "a": "Önce √36 = 6 m, sonra √27,04 = 5,2 m ⇒ 0,8 m",
      "say": "Başta merdivenin üst ucu altı metre yüksekliktedir. Alt uç üç virgül dokuz metreye çekilince yükseklik beş virgül iki metreye iner. Yani üst uç sıfır virgül sekiz metre aşağı kayar."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Hipotenüse yükseklik: üç benzer üçgen",
        "h² = p · k",
        "Pisagor, Öklid'den ispatlanır",
        "a² > b² + c² ⇒ geniş açı"
      ],
      "say": "Özetleyelim: Hipotenüse çizilen yükseklik üç benzer üçgen oluşturur ve Öklid bağıntıları bu benzerlikten gelir. Pisagor teoremi, Öklid'in dik kenar bağıntılarının toplamıdır. En uzun kenarın karesi büyükse üçgen geniş açılıdır. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "geo-10-t1",
  "id": "geo-trigonometrik-oranlar",
  "title": "Dik Üçgende Trigonometrik Oranlar",
  "minutes": 50,
  "level": 2,
  "freq": 2,
  "summary": "Benzer dik üçgenlerde bir açıya göre kenar oranlarının neden sabit kaldığını, sinüs, kosinüs, tanjant ve kotanjantı, temel özdeşlikleri, 30°, 45°, 60° değerlerini ve birim çember modelini öğreneceksin.",
  "goals": [
    "Benzer dik üçgenlerde bir dar açıya göre kenar oranlarının korunduğunu genelleyerek trigonometrik oranları tanımlar.",
    "sin²x + cos²x = 1 ve tan x · cot x = 1 özdeşliklerini Pisagor teoreminden türetir.",
    "30°, 45° ve 60°'nin oranlarını eşkenar üçgen ve ikizkenar dik üçgenden bulur.",
    "Birim çember modeliyle geniş açıların sinüs ve kosinüs değerlerini yorumlar.",
    "Rampa, gölge ve yükseklik ölçme problemlerinde uygun oranı seçerek hesap yapar."
  ],
  "outcomes": [
    {
      "code": "MAT.10.1.1",
      "text": "Dik üçgende trigonometrik oranlara (sinüs, kosinüs, tanjant, kotanjant) ve trigonometrik özdeşliklere ilişkin çıkarım yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Benzer dik üçgenlerde sabit kalan oranlar",
      "body": "Kenarları 3-4-5, 6-8-10 ve 9-12-15 olan dik üçgenleri çiz. Hepsi birbirine benzerdir; bu yüzden en küçük açılarının ölçüsü aynıdır. Bu açının karşısındaki dik kenarın hipotenüse oranı üçünde de aynıdır: 3/5 = 6/10 = 9/15 = 0,6. Komşu dik kenarın hipotenüse oranı hep 0,8; karşı dik kenarın komşu dik kenara oranı hep 0,75'tir.\n\nBu bir rastlantı değildir. Bir dar açısı eşit olan dik üçgenler AA koşuluyla benzerdir ve benzer üçgenlerde karşılıklı kenarların oranı korunur. Demek ki bu oranlar üçgenin büyüklüğüne değil, **yalnızca açıya** bağlıdır. Trigonometrik oranlar, bir açının benzer üçgenlerde korunan oran yapısını temsil eder."
    },
    {
      "h": "Dört trigonometrik oran",
      "body": "Bir dik üçgende x bir dar açı olsun:\n\n| Oran | Tanım | 3-4-5 üçgeninde |\n| --- | --- | --- |\n| sin x | karşı dik kenar / hipotenüs | 3/5 |\n| cos x | komşu dik kenar / hipotenüs | 4/5 |\n| tan x | karşı dik kenar / komşu dik kenar | 3/4 |\n| cot x | komşu dik kenar / karşı dik kenar | 4/3 |\n\nHipotenüs en uzun kenar olduğundan dar açılar için 0 < sin x < 1 ve 0 < cos x < 1'dir. Dik üçgenin iki dar açısı tümlerdir ve birinin karşı dik kenarı ötekinin komşu dik kenarıdır. Bu yüzden `sin x = cos(90° − x)` ve `tan x = cot(90° − x)` olur; örneğin sin 20° = cos 70°'tir."
    },
    {
      "h": "Pisagor'dan özdeşliklere",
      "body": "Dik kenarlar a, b ve hipotenüs c ise a² + b² = c²'dir. Her terimi c²'ye bölersen (a/c)² + (b/c)² = 1, yani\n\n`sin²x + cos²x = 1`\n\nbulunur. Tanımlardan ayrıca `tan x = sin x / cos x`, `cot x = cos x / sin x` ve `tan x · cot x = 1` çıkar. Bu eşitlikler her dar açı için doğrudur; bu yüzden **özdeşlik** adını alır.\n\nÖrneğin x dar açı ve sin x = 5/13 ise cos²x = 1 − 25/169 = 144/169, cos x = 12/13 ve tan x = 5/12'dir. Aynı sonucu 5-12-13 üçgenini çizerek de bulabilirsin."
    },
    {
      "h": "30°, 45° ve 60°",
      "body": "Kenarı 2 olan eşkenar üçgeni bir yüksekliğiyle ikiye böl: Kenarları 1, √3 ve 2 olan bir 30-60-90 üçgeni oluşur. Dik kenarları 1 olan ikizkenar dik üçgenin hipotenüsü ise √2'dir. Bu iki üçgenden:\n\n| Açı | sin | cos | tan |\n| --- | --- | --- | --- |\n| 30° | 1/2 | √3/2 | √3/3 |\n| 45° | √2/2 | √2/2 | 1 |\n| 60° | √3/2 | 1/2 | √3 |\n\nTabloda sin 30° = cos 60° gibi tümler açı eşitliklerini görebilirsin. Kotanjant, tanjantın çarpmaya göre tersidir: cot 30° = √3."
    },
    {
      "h": "Birim çember ve yönlü açı",
      "body": "Hipotenüsü 1 birim olan bir dik üçgende karşı dik kenar sin x, komşu dik kenar cos x uzunluğundadır. Bu üçgeni x açısının köşesi orijinde, komşu dik kenarı x ekseni üzerinde olacak biçimde yerleştirirsen hipotenüsün ucu P(cos x, sin x) olur ve yarıçapı 1 olan **birim çember** üzerindedir.\n\nAçıyı x ekseninin pozitif yönünden başlatıp saat yönünün tersine ölçeriz; yönü belirtilmiş bu açıya **yönlü açı** denir. Geniş açıların oranları da bu modelle bulunur: 120° için P noktası (−1/2, √3/2) olduğundan cos 120° = −1/2 ve sin 120° = √3/2'dir. Genel olarak `sin(180° − x) = sin x` ve `cos(180° − x) = −cos x` olur.\n\n> Tarih notu: Uluğ Bey'in Semerkant'taki rasathanesinde hazırlanan Zîc-i Uluğ Bey'deki sinüs ve tanjant tabloları yüzyıllarca kullanıldı."
    },
    {
      "h": "Bağlam: eğim, gölge ve yükseklik",
      "body": "Trigonometrik oranlar, doğrudan ölçemediğin uzunlukları bulmanı sağlar. Klinometreyle bir binanın tepesine bakış açısını ölçen öğrenci, binaya uzaklığını o açının tanjantıyla çarparak yüksekliği hesaplar. Yerle 30° açı yapan 4 m'lik bir rampanın üst ucu 4 · sin 30° = 2 m yüksektedir.\n\n> TYT'de nasıl sorulur? Rampa, gölge, uçağın iniş açısı ya da yamaç eğimi metinle verilir. Önce dik üçgeni çiz, açıya göre karşı ve komşu kenarı adlandır, sonra uygun oranı seç."
    }
  ],
  "keyPoints": [
    "Bir dar açısı eşit dik üçgenler benzerdir; bu yüzden trigonometrik oranlar yalnızca açıya bağlıdır.",
    "sin x = karşı / hipotenüs, cos x = komşu / hipotenüs, tan x = karşı / komşu, cot x = komşu / karşı.",
    "sin²x + cos²x = 1; tan x = sin x / cos x; tan x · cot x = 1.",
    "Tümler açılarda sin x = cos(90° − x) ve tan x = cot(90° − x).",
    "sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2; tan 30° = √3/3, tan 45° = 1, tan 60° = √3.",
    "Birim çemberde P(cos x, sin x); sin(180° − x) = sin x ve cos(180° − x) = −cos x."
  ],
  "pitfalls": [
    "Karşı ve komşu kenarı şeklin konumuna göre belirlemek; komşu dik kenar açının bir kolu üzerindedir, karşı dik kenar açının karşısındadır.",
    "sin x ile cos x'i karıştırmak; sinüs karşı dik kenarı, kosinüs komşu dik kenarı kullanır.",
    "Dar açıda sinüs ya da kosinüsün 1'den büyük çıkabileceğini sanmak; hipotenüs en uzun kenardır.",
    "Geniş açının kosinüsünü pozitif almak; cos 120° = −1/2'dir."
  ],
  "examples": [
    {
      "q": "x bir dar açı ve sin x = 0,6 olduğuna göre cos x, tan x ve cot x kaçtır?",
      "a": "Özdeşlikten: `cos²x = 1 − 0,36 = 0,64 ⇒ cos x = 0,8` (dar açıda kosinüs pozitiftir).\n\n`tan x = 0,6 / 0,8 = 3/4` ve `cot x = 4/3`.\n\nAynı sonucu 3-4-5 üçgeniyle de bulursun: sin x = 3/5 olduğundan karşı dik kenar 3, hipotenüs 5, komşu dik kenar 4'tür."
    },
    {
      "q": "Bir öğrenci binadan 30 m uzakta durarak klinometreyle binanın tepesine bakıyor ve bakış doğrusunun yatayla yaptığı açıyı 30° ölçüyor. Öğrencinin gözü yerden 1,6 m yüksektedir. Binanın yüksekliği yaklaşık kaç metredir? (√3 ≈ 1,73)",
      "a": "Göz hizasından çizilen yatay doğru binayla bir dik üçgen oluşturur. 30°'lik açının komşu dik kenarı 30 m, karşı dik kenarı binanın göz hizasının üstünde kalan kısmı h'dir.\n\n`tan 30° = h / 30 ⇒ h = 30 · √3/3 = 10√3 ≈ 17,3 m`\n\nGöz yüksekliğini eklemeyi unutma: `17,3 + 1,6 = 18,9 m`."
    }
  ],
  "quiz": [
    {
      "q": "x bir dar açı ve cos x = 12/13 olduğuna göre tan x + cot x toplamı kaçtır?",
      "choices": [
        "17/12",
        "13/12",
        "119/60",
        "169/60",
        "2"
      ],
      "answer": 3,
      "why": "sin x = √(1 − 144/169) = 5/13. tan x = 5/12 ve cot x = 12/5. Toplam 5/12 + 12/5 = (25 + 144) / 60 = 169/60. 119/60, toplam yerine fark alanların bulduğu değerdir."
    },
    {
      "q": "Güneş ışınlarının yerle yaptığı açı 30° iken düz bir zemindeki 6 m boyundaki bayrak direğinin gölgesi kaç metredir?",
      "choices": [
        "2√3",
        "3",
        "3√3",
        "6",
        "6√3"
      ],
      "answer": 4,
      "why": "Direk ve gölgesi dik üçgenin dik kenarlarıdır; 30°'lik açı gölgenin ucundadır. tan 30° = 6 / g ⇒ g = 6 / (√3/3) = 18/√3 = 6√3 m. 2√3 m, oranı ters kurup 6 · tan 30° hesaplayanların bulduğu değerdir."
    },
    {
      "q": "Bir yükleme rampası yerle 30° açı yapıyor ve uzunluğu 4,8 m'dir. Rampanın üst ucu yerden kaç metre yüksektedir?",
      "choices": [
        "1,6",
        "2,4",
        "2,4√2",
        "2,4√3",
        "4,8"
      ],
      "answer": 1,
      "why": "Rampa hipotenüs, yükseklik 30°'nin karşısındaki dik kenardır: h = 4,8 · sin 30° = 2,4 m. 2,4√3 m, rampanın yerdeki yatay uzunluğudur (4,8 · cos 30°)."
    },
    {
      "q": "Bir öğrenci kenarları 3-4-5, 6-8-10 ve 9-12-15 cm olan üç dik üçgen çiziyor. Her üçgende en küçük açının karşısındaki dik kenarı hipotenüse bölüp sonucu bir tabloya yazıyor ve üçünde de 0,6 buluyor. Bu gözlemi en iyi açıklayan genelleme aşağıdakilerden hangisidir?",
      "choices": [
        "Benzer dik üçgenlerde aynı dar açıya göre kenarların oranı değişmez.",
        "Bütün dik üçgenlerde karşı dik kenarın hipotenüse oranı 0,6'dır.",
        "Hipotenüsü uzun olan dik üçgende bu oran daha büyüktür.",
        "Kenarları iki katına çıkan dik üçgende bu oran da iki katına çıkar.",
        "Bu oran yalnızca kenarları tam sayı olan dik üçgenlerde sabittir."
      ],
      "answer": 0,
      "why": "Üç üçgenin kenarları orantılı olduğundan üçgenler benzerdir ve en küçük açıları eşittir. Oran yalnızca açıya bağlıdır; bu oran o açının sinüsüdür (0,6). Diğer seçenekler oranın üçgenin büyüklüğüne bağlı olduğunu ya da her açı için aynı olduğunu ileri sürdüğü için yanlıştır."
    },
    {
      "q": "Birim çember üzerindeki P noktası, x ekseninin pozitif yönüyle saat yönünün tersine 150°'lik yönlü açı yapan yarıçapın ucudur. P noktasının koordinatları aşağıdakilerden hangisidir?",
      "choices": [
        "(√3/2, 1/2)",
        "(−1/2, √3/2)",
        "(−√3/2, 1/2)",
        "(−√3/2, −1/2)",
        "(1/2, −√3/2)"
      ],
      "answer": 2,
      "why": "P(cos 150°, sin 150°) olur. cos 150° = −cos 30° = −√3/2 ve sin 150° = sin 30° = 1/2. (−1/2, √3/2), 120°'lik açıya karşılık gelen noktadır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Trigonometrik Oranlar",
      "subtitle": "Açının değişmeyen oranları",
      "say": "Merhaba! Bu derste benzer dik üçgenlerde bir açıya göre kenar oranlarının neden hiç değişmediğini keşfedeceğiz. Bu oranlara sinüs, kosinüs, tanjant ve kotanjant diyeceğiz; sonra onlarla doğrudan ölçemediğimiz yükseklikleri hesaplayacağız."
    },
    {
      "type": "bullets",
      "title": "Dört oran",
      "items": [
        "sin x = karşı / hipotenüs",
        "cos x = komşu / hipotenüs",
        "tan x = karşı / komşu",
        "cot x = komşu / karşı"
      ],
      "say": "Bir dar açının karşısındaki dik kenarı hipotenüse bölersek sinüsü, açının yanındaki dik kenarı hipotenüse bölersek kosinüsü buluruz. Karşı kenarı komşu kenara bölmek tanjantı, komşu kenarı karşı kenara bölmek kotanjantı verir. Benzer üçgenlerde bu oranlar hiç değişmez."
    },
    {
      "type": "formula",
      "title": "Pisagor'dan özdeşlik",
      "formula": "sin²x + cos²x = 1",
      "note": "tan x = sin x / cos x;  tan x · cot x = 1",
      "say": "Pisagor bağıntısının her terimini hipotenüsün karesine bölelim. Sinüs kare ile kosinüs karenin toplamının bire eşit olduğu çıkar. Ayrıca tanjant, sinüsün kosinüse bölümüdür ve tanjant ile kotanjantın çarpımı birdir. Bunlar her dar açı için geçerli özdeşliklerdir."
    },
    {
      "type": "compare",
      "title": "Özel açılar",
      "left": {
        "label": "Eşkenar üçgenin yarısı",
        "items": [
          "sin 30° = 1/2",
          "cos 30° = √3/2",
          "tan 60° = √3"
        ]
      },
      "right": {
        "label": "İkizkenar dik üçgen",
        "items": [
          "sin 45° = √2/2",
          "cos 45° = √2/2",
          "tan 45° = 1"
        ]
      },
      "say": "Kenarı iki olan eşkenar üçgeni ikiye bölersek kenarları bir, kök üç ve iki olan bir dik üçgen elde ederiz. Buradan otuz ve altmış derecenin oranları çıkar. Dik kenarları bir olan ikizkenar dik üçgenden de kırk beş derecenin sinüsünün ve kosinüsünün kök iki bölü iki olduğunu buluruz."
    },
    {
      "type": "bullets",
      "title": "Birim çember",
      "items": [
        "Hipotenüs 1 ⇒ dik kenarlar cos x ve sin x",
        "Çember üzerindeki nokta: P(cos x, sin x)",
        "Yönlü açı: saat yönünün tersi pozitif",
        "cos 120° = −1/2, sin 120° = √3/2"
      ],
      "say": "Hipotenüsü bir birim olan dik üçgende dik kenarlar doğrudan kosinüs ve sinüs değerleridir. Bu üçgeni orijine yerleştirince hipotenüsün ucu birim çember üzerine düşer. Açıyı saat yönünün tersine ölçerek geniş açıların oranlarını da bu noktanın koordinatlarından okuruz."
    },
    {
      "type": "example",
      "title": "Klinometreyle bina",
      "q": "Binaya 30 m uzaktan tepeye 30° açıyla bakılıyor; göz 1,6 m yüksekte. Bina kaç metre?",
      "a": "h = 30 · tan 30° = 10√3 ≈ 17,3 m; toplam ≈ 18,9 m",
      "say": "Göz hizasından çizilen yatay doğru bir dik üçgen oluşturur. Otuz derecenin tanjantı, karşı kenarın otuz metreye oranıdır; buradan yaklaşık on yedi virgül üç metre buluruz. Göz yüksekliğini de ekleyince bina yaklaşık on sekiz virgül dokuz metre çıkar."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Oranlar yalnızca açıya bağlı",
        "sin²x + cos²x = 1",
        "30°, 45°, 60° tablosunu bil",
        "Birim çember: P(cos x, sin x)"
      ],
      "say": "Özetleyelim: Trigonometrik oranlar benzer üçgenlerde korunur, bu yüzden yalnızca açıya bağlıdır. Sinüs kare ile kosinüs karenin toplamı birdir. Özel açıların oranlarını eşkenar üçgen ve ikizkenar dik üçgenden üretebilirsin. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "geo-10-t1",
  "id": "geo-aciortay-kenarortay",
  "title": "Açıortay ve Kenarortay",
  "minutes": 50,
  "level": 3,
  "freq": 2,
  "summary": "Açıortay üzerindeki noktaların kollara uzaklığını, iç ve dış açıortay teoremlerini, iç ve dış teğet çemberin merkezini, ağırlık merkezini ve dik üçgende hipotenüse ait kenarortayı gerekçeleriyle öğreneceksin.",
  "goals": [
    "Açıortay üzerindeki bir noktanın kollara eşit uzaklıkta olduğunu eş üçgenlerle gerekçelendirir.",
    "İç ve dış açıortay teoremlerini benzerlikle açıklar ve kenar parçalarını hesaplar.",
    "İç açıortayların kesim noktasını iç teğet çemberin merkezi olarak yorumlar; Alan = u · r bağıntısını kullanır.",
    "Ağırlık merkezinin kenarortayı 2 : 1 oranında böldüğünü gerekçelendirir ve denge problemlerinde kullanır."
  ],
  "outcomes": [
    {
      "code": "MAT.10.1.2",
      "text": "Üçgenin yardımcı elemanlarının özellikleri ile ilgili çıkarım yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Açıortay ve iç teğet çember",
      "body": "Bir açıyı iki eş açıya bölen ışına **açıortay** denir. O köşeli bir açının açıortayı üzerinde bir P noktası al ve P'den kollara [PE] ve [PF] dikmelerini indir. OEP ve OFP dik üçgenlerinde [OP] ortaktır, O'daki açılar eşit, E ve F'deki açılar 90°'dir; bu yüzden üçgenler eştir ve **|PE| = |PF|** olur. Yani açıortay üzerindeki her nokta açının kollarına eşit uzaklıktadır.\n\nBuradan üç iç açıortayın tek noktada kesiştiği çıkar: B ve C açıortaylarının kesim noktası I, [AB] ile [BC]'ye ve [BC] ile [AC]'ye eşit uzaklıktadır; o hâlde [AB] ile [AC]'ye de eşit uzaklıktadır ve A'nın açıortayı üzerindedir. I, üç kenara teğet olan **iç teğet çemberin merkezidir**. Yarıçap r ve çevrenin yarısı u ise `Alan = u · r` olur. Dik üçgende kısa yol: `r = (a + b − c) / 2` (a, b dik kenarlar; c hipotenüs).\n\nİki dış açıortay ile üçüncü köşenin iç açıortayı da tek noktada kesişir. Bu nokta üçgenin dışındadır, üç kenar doğrusuna eşit uzaklıktadır ve bir **dış teğet çemberin merkezidir**."
    },
    {
      "h": "İç ve dış açıortay teoremleri",
      "body": "ABC üçgeninde A'nın iç açıortayı [BC]'yi D'de kessin. Açıortay, karşı kenarı **komşu kenarlarla orantılı** parçalara ayırır:\n\n`|BD| / |DC| = |AB| / |AC|`\n\n**Benzerlikle ispat:** C'den [AD]'ye paralel bir doğru çiz; bu doğru BA doğrusunu A'nın ötesinde E'de kessin. Yöndeş ve iç ters açılardan m(AEC) = m(BAD) = m(DAC) = m(ACE) olur; ACE ikizkenardır ve |AE| = |AC|'dir. BEC üçgeninde AD ∥ EC olduğundan temel orantı teoremiyle |BD| / |DC| = |BA| / |AE| = |AB| / |AC| bulunur.\n\nÖrneğin |AB| = 6, |AC| = 9 ve |BC| = 10 ise [BC] 2 : 3 oranında bölünür: |BD| = 4, |DC| = 6.\n\n|AB| ≠ |AC| iken A'daki **dış açıortay** BC doğrusunu K'de keserse `|KB| / |KC| = |AB| / |AC|` olur. Aynı köşedeki iç ve dış açıortaylar birbirine diktir.\n\n> Dikkat: Parçalar **komşu** kenarlarla eşleşir: B tarafındaki |BD|, B'ye bağlı olan |AB| ile oranlanır."
    },
    {
      "h": "Kenarortay ve ağırlık merkezi",
      "body": "Bir köşeyi karşı kenarın orta noktasına birleştiren doğru parçasına **kenarortay** denir. D, [BC]'nin; E, [AC]'nin orta noktası olsun ve [AD] ile [BE] kenarortayları G'de kesişsin. [DE] orta taban olduğundan DE ∥ AB ve |DE| = |AB| / 2'dir. Kelebek benzerliğiyle GDE ∼ GAB ve oran 1/2'dir; bu yüzden **|AG| = 2 · |GD|** olur. [AD] ile üçüncü kenarortayın kesim noktası da [AD]'yi aynı oranda böleceğinden üç kenarortay aynı G noktasından geçer. G'ye **ağırlık merkezi** denir.\n\n- G, her kenarortayı köşeden itibaren 2 : 1 oranında böler.\n- Bir kenarortay üçgeni alanları eşit iki üçgene, üç kenarortay alanları eşit 6 üçgene ayırır.\n\nTürdeş ve ince bir üçgen levha ağırlık merkezinden desteklenirse dengede durur; fizikteki kütle merkezi kavramıyla bağlantı buradadır."
    },
    {
      "h": "Dik üçgende hipotenüse ait kenarortay",
      "body": "m(A) = 90° olan ABC üçgenini, [BC] köşegen olacak biçimde bir dikdörtgene tamamla. Dikdörtgenin köşegenleri eşittir ve birbirini ortalar; bu yüzden [BC]'nin orta noktası D, A'ya da aynı uzaklıktadır:\n\n`|AD| = |BD| = |DC| = |BC| / 2`\n\nYani **hipotenüse ait kenarortay hipotenüsün yarısıdır**. Bu eşitlik iki ikizkenar üçgen (ABD ve ADC) oluşturur: m(B) = m(BAD) ve m(C) = m(DAC). Örneğin dik kenarları 6 ve 8 olan dik üçgende hipotenüs 10, hipotenüse ait kenarortay 5'tir.\n\n> TYT'de nasıl sorulur? Üç yola eşit uzaklıkta bir park yeri, üçgen levhanın denge noktası ya da bir araziyi eşit alanlı parçalara ayıran yollar sık kullanılan bağlamlardır."
    }
  ],
  "keyPoints": [
    "Açıortay üzerindeki her nokta açının kollarına eşit uzaklıktadır; bu, eş üçgenlerle gösterilir.",
    "İç açıortaylar iç teğet çemberin merkezinde kesişir; Alan = u · r.",
    "İki dış açıortay ile üçüncü iç açıortay bir dış teğet çemberin merkezinde kesişir.",
    "İç açıortay teoremi: |BD| / |DC| = |AB| / |AC|; ispatı paralel çizip temel orantı teoremiyle yapılır.",
    "Dış açıortay teoremi: |KB| / |KC| = |AB| / |AC|; aynı köşedeki iç ve dış açıortay diktir.",
    "Ağırlık merkezi kenarortayı köşeden itibaren 2 : 1 böler; üç kenarortay üçgeni eşit alanlı 6 parçaya ayırır.",
    "Dik üçgende hipotenüse ait kenarortay hipotenüsün yarısıdır."
  ],
  "pitfalls": [
    "Açıortayın karşı kenarı ortadan böldüğünü sanmak; bu yalnızca iki komşu kenar eşitse (ikizkenar üçgende) olur.",
    "Ağırlık merkezi oranını ters kurmak: Köşeye yakın parça uzun (2k), kenara yakın parça kısadır (k).",
    "Açıortay teoreminde parçaları karşı taraftaki kenarla oranlamak.",
    "Ağırlık merkezi ile iç teğet çemberin merkezini karıştırmak; ilki kenarortayların, ikincisi açıortayların kesişimidir."
  ],
  "examples": [
    {
      "q": "ABC üçgeninde [AD], A açısının iç açıortayıdır ve D ∈ [BC]. |AB| = 8 cm, |AC| = 12 cm ve |BC| = 15 cm olduğuna göre |BD| ve |DC| kaç cm'dir?",
      "a": "İç açıortay teoremi: `|BD| / |DC| = |AB| / |AC| = 8 / 12 = 2 / 3`\n\n|BD| = 2t ve |DC| = 3t dersek 5t = 15 ⇒ t = 3.\n\n`|BD| = 6 cm, |DC| = 9 cm`"
    },
    {
      "q": "ABC dik üçgeninde m(A) = 90°, |AB| = 9 cm ve |AC| = 12 cm'dir. G, üçgenin ağırlık merkezi olduğuna göre |AG| kaç cm'dir?",
      "a": "Hipotenüs: `|BC| = √(81 + 144) = 15 cm`\n\nA'dan çıkan kenarortay hipotenüse aittir ve hipotenüsün yarısıdır: 15 / 2 = 7,5 cm.\n\nG bu kenarortayı köşeden itibaren 2 : 1 oranında böler:\n\n`|AG| = 7,5 · 2/3 = 5 cm`"
    }
  ],
  "quiz": [
    {
      "q": "Üç düz yolun çevrelediği üçgen biçimli bir bölgede, üç yola da eşit uzaklıkta bir oyun parkı yapılacaktır. Park aşağıdaki noktalardan hangisine kurulmalıdır?",
      "choices": [
        "İç açıortayların kesim noktası",
        "Kenarortayların kesim noktası",
        "Kenar orta dikmelerin kesim noktası",
        "Yüksekliklerin kesim noktası",
        "En uzun kenarın orta noktası"
      ],
      "answer": 0,
      "why": "Yollara eşit uzaklık, kenarlara eşit uzaklık demektir. Açıortay üzerindeki noktalar kollara eşit uzaklıkta olduğundan aranan nokta iç açıortayların kesim noktası, yani iç teğet çemberin merkezidir. Kenar orta dikmelerin kesim noktası ise köşelere eşit uzaklıktadır."
    },
    {
      "q": "Üçgen biçimli ABC bahçesinde A köşesindeki açıyı iki eş açıya bölen düz bir yol, [BC] kenarına D noktasında ulaşıyor. |AB| = 10 m, |AC| = 6 m ve |DC| = 3 m olduğuna göre |BC| kaç metredir?",
      "choices": [
        "5",
        "6",
        "8",
        "9",
        "10"
      ],
      "answer": 2,
      "why": "İç açıortay teoremi: |BD| / |DC| = |AB| / |AC| ⇒ |BD| / 3 = 10 / 6 ⇒ |BD| = 5 m. |BC| = 5 + 3 = 8 m. 5 m, yalnızca |BD| parçasıdır."
    },
    {
      "q": "ABC üçgeninde G ağırlık merkezi, [AD] ise A köşesinden çizilen kenarortaydır. |GD| = 4 cm olduğuna göre |AD| kaç cm'dir?",
      "choices": [
        "6",
        "8",
        "9",
        "10",
        "12"
      ],
      "answer": 4,
      "why": "G kenarortayı köşeden itibaren 2 : 1 böler: |AG| = 2 · 4 = 8 cm. |AD| = 8 + 4 = 12 cm. 8 cm, yalnızca |AG| parçasıdır."
    },
    {
      "q": "Türdeş ve ince bir metal levha ABC üçgeni biçimindedir. Levha tek bir noktadan desteklenerek yatay olarak dengede tutulmak isteniyor. A köşesi ile [BC] kenarının orta noktası arasındaki uzaklık 27 cm olduğuna göre destek noktası A köşesinden kaç cm uzakta olmalıdır?",
      "choices": [
        "9",
        "18",
        "20",
        "22,5",
        "27"
      ],
      "answer": 1,
      "why": "Levha ağırlık merkezinden desteklenirse dengede durur. Ağırlık merkezi kenarortayı köşeden itibaren 2 : 1 böler: 27 · 2/3 = 18 cm. 9 cm, ağırlık merkezinin kenara olan uzaklığıdır."
    },
    {
      "q": "ABC üçgeninde B ve C köşelerindeki dış açıortaylar ile A köşesindeki iç açıortay aynı noktada kesişiyor. Bu nokta için aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Üçgenin ağırlık merkezidir.",
        "Üç köşeye eşit uzaklıktadır.",
        "Üçgenin iç bölgesindedir.",
        "AB, BC ve AC doğrularına eşit uzaklıktadır.",
        "Kenarortayları 2 : 1 oranında böler."
      ],
      "answer": 3,
      "why": "Bir açıortay üzerindeki nokta, o açının kollarının doğrularına eşit uzaklıktadır. Nokta üç açıortayın ortak noktası olduğundan üç kenar doğrusuna eşit uzaklıktadır ve bir dış teğet çemberin merkezidir; üçgenin dışında yer alır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Açıortay ve Kenarortay",
      "subtitle": "Eşit uzaklıklar, denge noktası",
      "say": "Merhaba! Bu derste açıortayın neden kollara eşit uzaklıkta olduğunu, karşı kenarı hangi oranda böldüğünü ve kenarortayların kesiştiği ağırlık merkezini inceleyeceğiz. Her özelliği eşlik ya da benzerlikle gerekçelendireceğiz."
    },
    {
      "type": "bullets",
      "title": "Açıortayın özellikleri",
      "items": [
        "Üzerindeki her nokta kollara eşit uzaklıkta",
        "İç açıortaylar: iç teğet çemberin merkezi",
        "Alan = u · r",
        "İki dış ve bir iç açıortay: dış teğet çember"
      ],
      "say": "Açıortay üzerindeki bir noktadan kollara dikme indirirsen eş iki dik üçgen oluşur, yani uzaklıklar eşittir. Bu yüzden üç iç açıortay tek noktada kesişir ve bu nokta iç teğet çemberin merkezidir. İki dış açıortay ile üçüncü iç açıortay ise bir dış teğet çemberin merkezinde buluşur."
    },
    {
      "type": "formula",
      "title": "İç açıortay teoremi",
      "formula": "|BD| / |DC| = |AB| / |AC|",
      "note": "Dış açıortayda da aynı oran: |KB| / |KC| = |AB| / |AC|",
      "say": "A açısının açıortayı karşı kenarı, komşu kenarlarla orantılı iki parçaya ayırır. B tarafındaki parça A B kenarıyla, C tarafındaki parça A C kenarıyla eşleşir. Dış açıortay da kenarın uzantısında aynı oranı sağlar."
    },
    {
      "type": "steps",
      "title": "Teoremin ispatı",
      "items": [
        "C'den [AD]'ye paralel çiz; BA'yı E'de kessin",
        "Yöndeş ve iç ters açılar: ACE ikizkenar",
        "|AE| = |AC|",
        "BEC'de temel orantı: |BD| / |DC| = |AB| / |AC|"
      ],
      "say": "C köşesinden açıortaya paralel bir doğru çizelim ve B A doğrusunu E noktasında kessin. Yöndeş ve iç ters açılar sayesinde A C E üçgeni ikizkenar olur. Sonra büyük üçgende temel orantı teoremini uygularız ve açıortay teoremi kendiliğinden çıkar."
    },
    {
      "type": "formula",
      "title": "Ağırlık merkezi",
      "formula": "|AG| : |GD| = 2 : 1",
      "note": "Üç kenarortay: eşit alanlı 6 üçgen",
      "say": "Üç kenarortay ağırlık merkezinde kesişir. Orta tabanla oluşan kelebek benzerliği, ağırlık merkezinin her kenarortayı köşeden itibaren ikiye bir oranında böldüğünü gösterir. Türdeş bir üçgen levhayı bu noktadan desteklersen dengede durur."
    },
    {
      "type": "example",
      "title": "Dik üçgende ağırlık merkezi",
      "q": "m(A) = 90°, |AB| = 9, |AC| = 12. |AG| = ?",
      "a": "|BC| = 15; kenarortay 7,5; |AG| = 7,5 · 2/3 = 5",
      "say": "Önce hipotenüsü buluruz: on beş. A köşesinden çıkan kenarortay hipotenüse aittir ve hipotenüsün yarısıdır, yani yedi virgül beş. Ağırlık merkezi bu kenarortayın köşeden itibaren üçte ikisinde olduğu için A G uzunluğu beş birimdir."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Açıortay: kollara eşit uzaklık",
        "|BD| / |DC| = |AB| / |AC|",
        "G: 2 : 1 ve 6 eşit alan",
        "Hipotenüse ait kenarortay = hipotenüs / 2"
      ],
      "say": "Özetleyelim: Açıortay üzerindeki noktalar kollara eşit uzaklıktadır ve açıortay karşı kenarı komşu kenarlar oranında böler. Ağırlık merkezi kenarortayları ikiye bir böler. Dik üçgende hipotenüse ait kenarortay hipotenüsün yarısıdır. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "geo-10-t1",
  "id": "geo-kenar-orta-dikme-yukseklik",
  "title": "Kenar Orta Dikme ve Yükseklikler",
  "minutes": 40,
  "level": 2,
  "freq": 1,
  "summary": "Kenar orta dikme üzerindeki noktaların kenarın uçlarına eşit uzaklıkta olduğunu, orta dikmelerin çevrel çemberin merkezinde, yüksekliklerin ise tek noktada kesiştiğini ve bu noktaların üçgenin türüne göre yerini öğreneceksin.",
  "goals": [
    "Kenar orta dikme üzerindeki noktaların kenarın uçlarına eşit uzaklıkta olduğunu eş üçgenlerle gerekçelendirir.",
    "Kenar orta dikmelerin kesim noktasını çevrel çemberin merkezi olarak yorumlar ve yerini üçgenin türüne göre belirler.",
    "Yüksekliklerin kesim noktasının dar, dik ve geniş açılı üçgenlerdeki konumunu karşılaştırır.",
    "Kâğıt katlama ya da pergel ve cetvelle orta dikme ve yükseklik inşa etmeyi açıklar.",
    "Eşit uzaklık problemlerinde köşelere ve kenarlara eşit uzaklığı ayırt ederek uygun noktayı seçer."
  ],
  "outcomes": [
    {
      "code": "MAT.10.1.2",
      "text": "Üçgenin yardımcı elemanlarının özellikleri ile ilgili çıkarım yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Kenar orta dikme",
      "body": "Bir doğru parçasının orta noktasından geçen ve ona dik olan doğruya o doğru parçasının **kenar orta dikmesi** denir. [AB]'nin orta noktası M ve orta dikme üzerinde bir P noktası olsun. PMA ve PMB üçgenlerinde |MA| = |MB|, m(PMA) = m(PMB) = 90° ve [PM] ortaktır. KAK eşlik koşuluyla üçgenler eştir ve **|PA| = |PB|** olur.\n\nTersi de doğrudur: A ve B'ye eşit uzaklıktaki her nokta [AB]'nin orta dikmesi üzerindedir. Yani orta dikme, iki noktaya eşit uzaklıktaki noktaların oluşturduğu doğrudur."
    },
    {
      "h": "Çevrel çemberin merkezi",
      "body": "ABC üçgeninde [AB] ve [BC]'nin orta dikmeleri O noktasında kesişsin. O, birinci orta dikme üzerinde olduğu için |OA| = |OB|, ikincisi üzerinde olduğu için |OB| = |OC|'dir. O hâlde |OA| = |OC| olur ve O, [AC]'nin orta dikmesi üzerindedir. Yani **üç kenar orta dikme tek noktada kesişir.**\n\nO noktası üç köşeye eşit uzaklıkta olduğundan, merkezi O ve yarıçapı R = |OA| olan çember üç köşeden geçer. Bu çembere **çevrel çember** denir. O'nun yeri üçgenin türüne bağlıdır:\n\n- Dar açılı üçgende O üçgenin içindedir.\n- Dik üçgende O hipotenüsün orta noktasıdır; R hipotenüsün yarısıdır.\n- Geniş açılı üçgende O üçgenin dışındadır.\n\nÖrneğin dik kenarları 6 ve 8 olan dik üçgenin çevrel çemberinin yarıçapı 10 / 2 = 5'tir."
    },
    {
      "h": "Yükseklikler ve kesim noktası",
      "body": "Bir köşeden karşı kenara ya da onun uzantısına indirilen dikmeye **yükseklik** denir. İki yükseklik çizip üçüncüsünün de aynı noktadan geçtiğini ölçerek ya da bir yazılımla görebilirsin: **Üç yükseklik doğrusu tek noktada kesişir.** Bu noktanın yeri de üçgenin türüne bağlıdır:\n\n| Üçgen | Yüksekliklerin kesim noktası |\n| --- | --- |\n| Dar açılı | Üçgenin içinde |\n| Dik açılı | Dik açılı köşede |\n| Geniş açılı | Üçgenin dışında |\n\nDik üçgende dik kenarlar birbirinin yüksekliği olduğu için kesişim dik köşededir. Geniş açılı üçgende dar açılı köşelerden inen yükseklikler kenarların uzantılarına düşer ve yükseklik doğruları geniş açının ötesinde, üçgenin dışında kesişir."
    },
    {
      "h": "İnşa: kâğıt katlama ve pergel",
      "body": "Kâğıda çizilmiş bir üçgende A köşesini B köşesinin tam üzerine getirip katlarsan kat izi [AB]'nin orta dikmesidir; çünkü kat izinin her noktası A ve B'ye eşit uzaklıktadır. [BC] kenarını kendi üzerine gelecek ve kat izi A'dan geçecek biçimde katlarsan A'dan inen yüksekliği elde edersin.\n\nPergel ve cetvelle orta dikme çizmek için A ve B merkezli, aynı ve |AB|'nin yarısından büyük yarıçaplı iki yay çiz; yayların kesiştiği iki noktadan geçen doğru orta dikmedir."
    },
    {
      "h": "Dört özel noktayı karşılaştır",
      "body": "Dört özel noktayı bir arada görmek, problemlerde doğru olanı seçmeni kolaylaştırır:\n\n| Kesişen doğrular | Nokta | Ayırt edici özellik |\n| --- | --- | --- |\n| İç açıortaylar | İç teğet çemberin merkezi | Kenarlara eşit uzaklık |\n| Kenarortaylar | Ağırlık merkezi | Kenarortayı 2 : 1 böler |\n| Kenar orta dikmeler | Çevrel çemberin merkezi | Köşelere eşit uzaklık |\n| Yükseklikler | Yüksekliklerin kesim noktası | Dik üçgende dik köşe |\n\nEşkenar üçgende dört nokta çakışır.\n\n> TYT'de nasıl sorulur? Üç köye eşit uzaklıkta su deposu ya da baz istasyonu, üç ağaçtan geçen dairesel bir çit gibi bağlamlar kullanılır. Köylere eşit uzaklık köşelere, yollara eşit uzaklık ise kenarlara eşit uzaklık demektir."
    }
  ],
  "keyPoints": [
    "Kenar orta dikme üzerindeki her nokta kenarın uçlarına eşit uzaklıktadır (KAK eşliği); tersi de doğrudur.",
    "Üç kenar orta dikme çevrel çemberin merkezinde (O) kesişir: |OA| = |OB| = |OC| = R.",
    "O, dar açılı üçgende içte, dik üçgende hipotenüsün orta noktasında, geniş açılı üçgende dışta bulunur.",
    "Dik üçgende çevrel çemberin yarıçapı hipotenüsün yarısıdır.",
    "Üç yükseklik doğrusu tek noktada kesişir: dar açılıda içte, dik üçgende dik köşede, geniş açılıda dışta.",
    "Köşelere eşit uzaklık kenar orta dikmelerle, kenarlara eşit uzaklık iç açıortaylarla bulunur.",
    "Eşkenar üçgende dört özel nokta çakışır."
  ],
  "pitfalls": [
    "Köşelere eşit uzaklıktaki noktayı iç teğet çemberin merkezi sanmak; o nokta çevrel çemberin merkezidir.",
    "Çevrel çemberin merkezinin her zaman üçgenin içinde olduğunu düşünmek; geniş açılı üçgende dışarıdadır.",
    "Kenar orta dikmenin karşı köşeden geçtiğini sanmak; bu yalnızca o köşeye komşu iki kenar eşitse olur.",
    "Geniş açılı üçgende yüksekliği kenarın kendisine indirmeye çalışmak; dikme kenarın uzantısına iner."
  ],
  "examples": [
    {
      "q": "A, B ve C köyleri, A köşesindeki açı 90° olan bir üçgenin köşeleridir. |AB| = 12 km ve |AC| = 16 km'dir. Üç köye eşit uzaklıkta bir su deposu yapılacaktır. Depo nereye yapılmalı ve köylere uzaklığı kaç km olur?",
      "a": "Üç köye eşit uzaklıktaki nokta, kenar orta dikmelerin kesim noktası, yani çevrel çemberin merkezidir.\n\nDik üçgende bu nokta hipotenüsün orta noktasıdır. Hipotenüs: `|BC| = √(12² + 16²) = √400 = 20 km`\n\nDepo [BC]'nin orta noktasına yapılmalıdır; her köye uzaklığı `20 / 2 = 10 km` olur. Kontrol: Hipotenüse ait kenarortay hipotenüsün yarısı olduğundan A'ya uzaklık da 10 km'dir."
    },
    {
      "q": "Açıları 25°, 35° ve 120° olan bir ABC üçgeninde çevrel çemberin merkezi ve yüksekliklerin kesim noktası nerededir? Gerekçelendiriniz.",
      "a": "Üçgenin bir açısı 120° olduğundan üçgen geniş açılıdır.\n\n- Çevrel çemberin merkezi geniş açılı üçgende üçgenin **dışındadır**; 120°'lik açının karşısındaki en uzun kenarın öbür yanında kalır.\n- Dar açılı köşelerden inen yükseklikler kenarların uzantılarına düşer; üç yükseklik doğrusu üçgenin **dışında**, 120°'lik köşenin ötesinde kesişir.\n\nBir açı 90° olsaydı çevrel çemberin merkezi hipotenüsün orta noktasında, yüksekliklerin kesim noktası dik köşede olurdu."
    }
  ],
  "quiz": [
    {
      "q": "Dar açılı bir üçgenin köşelerinde bulunan üç köye eşit uzaklıkta bir baz istasyonu kurulacaktır. İstasyon aşağıdaki noktalardan hangisine kurulmalıdır?",
      "choices": [
        "İç açıortayların kesim noktası",
        "Kenarortayların kesim noktası",
        "En uzun kenarın orta noktası",
        "Yüksekliklerin kesim noktası",
        "Kenar orta dikmelerin kesim noktası"
      ],
      "answer": 4,
      "why": "Köylere, yani köşelere eşit uzaklıktaki nokta çevrel çemberin merkezidir ve kenar orta dikmelerin kesim noktasıdır. Üçgen dar açılı olduğundan bu nokta üçgenin içindedir. İç açıortayların kesim noktası ise kenarlara eşit uzaklıktadır."
    },
    {
      "q": "Dik üçgen biçimindeki bir parkın A, B ve C köşelerinde girişler vardır ve A köşesindeki açı 90°'dir. |AB| = 120 m ve |AC| = 160 m'dir. Üç girişe eşit uzaklıkta bir çeşme yapılacaktır. Çeşmenin A girişine uzaklığı kaç metredir?",
      "choices": [
        "80",
        "100",
        "120",
        "140",
        "200"
      ],
      "answer": 1,
      "why": "Üç köşeye eşit uzaklıktaki nokta çevrel çemberin merkezidir; dik üçgende bu nokta hipotenüsün orta noktasıdır. |BC| = √(120² + 160²) = 200 m olduğundan çeşmenin her girişe uzaklığı 200 / 2 = 100 m'dir."
    },
    {
      "q": "Bir açısı 120° olan bir üçgenin yükseklik doğruları için aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Üçgenin iç bölgesindeki bir noktada kesişirler.",
        "120°'lik açının köşesinde kesişirler.",
        "Üçgenin dış bölgesindeki bir noktada kesişirler.",
        "Hiçbir noktada kesişmezler.",
        "En uzun kenarın orta noktasında kesişirler."
      ],
      "answer": 2,
      "why": "Geniş açılı üçgende dar açılı köşelerden inen yükseklikler kenarların uzantılarına düşer ve üç yükseklik doğrusu üçgenin dışında kesişir. Yükseklikler bir köşede ancak dik üçgende kesişir."
    },
    {
      "q": "Bir öğrenci kâğıda çizdiği çeşitkenar ABC üçgenini, A köşesi B köşesinin tam üzerine gelecek biçimde katlıyor. Kâğıdı açtığında oluşan kat izi için aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "A açısının açıortayıdır.",
        "C köşesinden çizilen kenarortaydır.",
        "C köşesinden [AB]'ye inen yüksekliktir.",
        "[AB] kenarının orta dikmesidir.",
        "[AB] kenarına paraleldir."
      ],
      "answer": 3,
      "why": "Katlamada A ile B üst üste geldiği için kat izi üzerindeki her nokta A ve B'ye eşit uzaklıktadır; bu noktalar [AB]'nin orta dikmesini oluşturur. Üçgen çeşitkenar olduğundan |CA| ≠ |CB| ve orta dikme C'den geçmez; bu yüzden kenarortay ya da yükseklik olamaz. Orta dikme [AB]'ye diktir, paralel değildir."
    },
    {
      "q": "Üçgen biçimli bir parkın A ve B kapılarına eşit uzaklıktaki noktalardan geçen düz bir yürüyüş yolu, parkın [BC] kenarındaki çiti D noktasında kesiyor. |BC| = 120 m ve |AC| = 70 m'dir. A'dan D'ye, D'den C'ye ve C'den A'ya düz yürüyen bir kişi toplam kaç metre yol alır?",
      "choices": [
        "190",
        "120",
        "140",
        "160",
        "240"
      ],
      "answer": 0,
      "why": "A ve B'ye eşit uzaklıktaki noktalar [AB]'nin orta dikmesi üzerindedir; D bu doğru üzerinde olduğundan |DA| = |DB|'dir. Yol |AD| + |DC| + |CA| = |DB| + |DC| + |CA| = |BC| + |CA| = 120 + 70 = 190 m olur."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Kenar Orta Dikme ve Yükseklikler",
      "subtitle": "Köşelere eşit uzaklık",
      "say": "Merhaba! Bu derste bir kenarın orta dikmesinin neden o kenarın uçlarına eşit uzaklıkta olduğunu göreceğiz. Sonra kenar orta dikmelerin ve yüksekliklerin tek bir noktada kesiştiğini, bu noktaların üçgenin türüne göre nerede bulunduğunu inceleyeceğiz."
    },
    {
      "type": "formula",
      "title": "Kenar orta dikme",
      "formula": "P orta dikme üzerinde ⇔ |PA| = |PB|",
      "note": "KAK eşliğiyle gerekçelendirilir",
      "say": "Bir doğru parçasının orta noktasından geçen dik doğru, kenar orta dikmedir. Bu doğru üzerindeki bir noktayı iki uca birleştirirsek eş iki dik üçgen elde ederiz. Böylece orta dikme üzerindeki her noktanın iki uca uzaklığı eşittir; tersi de doğrudur."
    },
    {
      "type": "bullets",
      "title": "Çevrel çemberin merkezi",
      "items": [
        "Üç kenar orta dikme O'da kesişir",
        "|OA| = |OB| = |OC| = R",
        "Dik üçgende O: hipotenüsün ortası",
        "Geniş açılı üçgende O dışarıda"
      ],
      "say": "İki kenar orta dikmenin kesim noktası üç köşeye eşit uzaklıktadır, bu yüzden üçüncü orta dikme de oradan geçer. Bu nokta çevrel çemberin merkezidir. Dik üçgende hipotenüsün orta noktasına, geniş açılı üçgende ise üçgenin dışına düşer."
    },
    {
      "type": "bullets",
      "title": "Yüksekliklerin kesişimi",
      "items": [
        "Dar açılı: üçgenin içinde",
        "Dik açılı: dik köşede",
        "Geniş açılı: üçgenin dışında"
      ],
      "say": "Üç yükseklik doğrusu da tek noktada kesişir. Dar açılı üçgende bu nokta içeride, dik üçgende dik açılı köşededir; çünkü dik kenarlar birbirinin yüksekliğidir. Geniş açılı üçgende yükseklikler kenarların uzantılarına iner ve dışarıda kesişir."
    },
    {
      "type": "steps",
      "title": "Kâğıt katlayarak inşa",
      "items": [
        "A'yı B'nin üzerine katla",
        "Kat izi: [AB]'nin orta dikmesi",
        "BC'yi kendi üzerine, A'dan geçecek biçimde katla",
        "Kat izi: A'dan inen yükseklik"
      ],
      "say": "Pergelin yoksa kâğıt katlayarak da çizim yapabilirsin. A köşesini B'nin üzerine getirip katlarsan kat izi A B'nin orta dikmesidir. B C kenarını kendi üzerine gelecek ve kat izi A'dan geçecek biçimde katlarsan A'dan inen yüksekliği elde edersin."
    },
    {
      "type": "example",
      "title": "Su deposu",
      "q": "Köyler dik üçgenin köşelerinde: |AB| = 12 km, |AC| = 16 km, A'da dik açı. Depo nerede?",
      "a": "|BC| = 20 km ⇒ [BC]'nin ortası; her köye 10 km",
      "say": "Üç köye eşit uzaklıktaki nokta çevrel çemberin merkezidir. Dik üçgende bu nokta hipotenüsün orta noktasıdır. Hipotenüs yirmi kilometre olduğu için depo her köye on kilometre uzaklıkta olur."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Orta dikme: uçlara eşit uzaklık",
        "Orta dikmeler: çevrel çemberin merkezi",
        "Yükseklikler tek noktada kesişir",
        "Köşelere mi, kenarlara mı eşit uzaklık?"
      ],
      "say": "Özetleyelim: Kenar orta dikme üzerindeki noktalar kenarın uçlarına eşit uzaklıktadır. Üç orta dikme çevrel çemberin merkezinde, üç yükseklik de tek bir noktada kesişir ve yerleri üçgenin türüne bağlıdır. Soruda köşelere mi kenarlara mı eşit uzaklık istendiğine dikkat et. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "geo-10-t1",
  "id": "geo-ucgende-alan",
  "title": "Üçgende Alan",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Üçgenin alanını taban ve yükseklikle hesaplamayı, taban ya da yükseklik değişince alanın nasıl değiştiğini, paralel doğrular arasındaki eşit alanları, sinüslü alan bağıntısını ve benzer üçgenlerde alan oranını öğreneceksin.",
  "goals": [
    "Alanı bir kenar ve o kenara ait yükseklikle hesaplar; geniş açılı üçgende yüksekliği doğru belirler.",
    "Taban ya da yükseklik değiştiğinde alanın nasıl değiştiğine ilişkin genellemeleri gerçek yaşam problemlerinde kullanır.",
    "Paralel doğrular arasında ortak tabanlı üçgenlerin ve ortak olmayan bölgelerinin alanlarının eşitliğini açıklar.",
    "İki kenarı ve aradaki açısı bilinen üçgenin alanını sinüsle hesaplar; benzer üçgenlerde alan oranını k² ile bulur."
  ],
  "outcomes": [
    {
      "code": "MAT.10.1.3",
      "text": "Üçgenin bir kenarı ve o kenara ait yüksekliğinin değişimine bağlı olarak alanının değişimine ilişkin çıkarım yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Taban ve yükseklik",
      "body": "Bir üçgenin alanı, bir kenarı ile o kenara ait yüksekliğin çarpımının yarısıdır:\n\n`A = a · h(a) / 2`\n\nYükseklik, karşı köşeden kenara ya da kenarın uzantısına çizilen dikmedir. **Geniş açılı üçgende** dar açılı köşelerden çizilen yükseklikler üçgenin dışına düşer; bu durumda kenarı uzatıp dikmeyi uzantıya indirirsin. Dik üçgende dik kenarlar birbirinin yüksekliğidir.\n\nÜç kenar–yükseklik çifti aynı alanı verir: `a · h(a) = b · h(b) = c · h(c)`. Bu yüzden kısa kenara ait yükseklik daha uzundur. Kenarları 13, 13 ve 10 olan üçgende tabana ait yükseklik 12, alan 60'tır; 13'lük kenara ait yükseklik ise 2 · 60 / 13 = 120/13 olur."
    },
    {
      "h": "Taban ya da yükseklik değişirse",
      "body": "Bir dinamik geometri yazılımında üçgenin bir köşesini kaydırarak şu genellemelere ulaşabilirsin:\n\n- **Yükseklik sabitken** alan tabanla doğru orantılıdır: Taban 3 katına çıkarsa alan da 3 katına çıkar.\n- **Taban sabitken** alan yükseklikle doğru orantılıdır.\n- Taban 2 katına çıkıp yükseklik yarıya inerse alan değişmez; genel olarak çarpanlar çarpılır.\n\nBuradan çok kullanılan sonuçlar çıkar: ABC üçgeninde D ∈ [BC] ise ABD ve ADC üçgenlerinin A'dan inen yüksekliği ortaktır, bu yüzden `A(ABD) / A(ADC) = |BD| / |DC|` olur. Bir kenarortay üçgeni alanları eşit iki parçaya, üç kenarortay alanları eşit 6 parçaya ayırır."
    },
    {
      "h": "Paralel doğrular arasında eşit alanlar",
      "body": "d₁ ∥ d₂ olsun. A ve B noktaları d₁ üzerinde, C ve D noktaları d₂ üzerinde ise ABC ve ABD üçgenlerinin tabanı ortaktır ve yükseklikleri iki doğru arasındaki uzaklığa eşittir. Bu yüzden **A(ABC) = A(ABD)** olur. C noktası d₂ üzerinde nereye kayarsa kaysın alan değişmez.\n\n[AD] ile [BC] E noktasında kesişiyorsa iki üçgen ABE üçgenini ortak paylaşır. Ortak kısmı iki alandan çıkarınca **ortak olmayan bölgelerin alanları da eşit** çıkar: `A(AEC) = A(BED)`. Yamukta köşegenlerin oluşturduğu yan üçgenlerin alanlarının eşitliği bu kuralın bir sonucudur."
    },
    {
      "h": "Sinüslü alan bağıntısı",
      "body": "ABC üçgeninde B'den AC doğrusuna inen yükseklik, AB kenarı ve A açısının sinüsüyle yazılabilir: h = c · sin A. Bunu alan formülüne koyarsan yeni bir bağıntı elde edersin:\n\n`A(ABC) = (1/2) · b · c · sin A`\n\nYani iki kenar ve **bu kenarların arasındaki açı** biliniyorsa alan bulunur. A açısı geniş olsa da bağıntı geçerlidir, çünkü sin(180° − x) = sin x'tir: sin 120° = sin 60° = √3/2, sin 150° = sin 30° = 1/2. Örneğin kenarları 8 ve 10 olan, aradaki açısı 150° olan üçgenin alanı (1/2) · 8 · 10 · (1/2) = 20'dir.\n\nOrtak açılı üçgenlerde, D ∈ [AB] ve E ∈ [AC] ise `A(ADE) / A(ABC) = (|AD| · |AE|) / (|AB| · |AC|)` olur."
    },
    {
      "h": "Benzer üçgenler ve bağlam",
      "body": "Benzerlik oranı k olan üçgenlerde hem taban hem yükseklik k katına çıktığı için **alanlar oranı k²**'dir. Kenarları 3 katına çıkarılan bir üçgen levhanın alanı 9 katına çıkar.\n\nArazi paylaşımı, yelken ya da güneş paneli yüzeyi gibi problemler bu kurallarla çözülür. Alanı 900 m² olan üçgen bir tarlanın [BC] kenarı, A köşesinden çizilen iki yolla 2 : 3 : 4 oranında bölünürse parçaların alanları 200, 300 ve 400 m² olur.\n\n> TYT'de nasıl sorulur? \"Taban %20 uzatılır, yükseklik %20 kısaltılırsa alan nasıl değişir?\" gibi değişim soruları ve kareli zemindeki üçgenler sık görülür. Kareli zeminde tabanı yatay ya da dikey bir kenar seçmek hesabı kolaylaştırır."
    }
  ],
  "keyPoints": [
    "A = taban · yükseklik / 2; geniş açılı üçgende yükseklik üçgenin dışına düşebilir.",
    "Yükseklik sabitken alan tabanla, taban sabitken alan yükseklikle doğru orantılıdır.",
    "Yükseklikleri eşit üçgenlerin alanları oranı tabanları oranına eşittir.",
    "Paralel doğrular arasında ortak tabanlı üçgenlerin alanları ve ortak olmayan bölgelerinin alanları eşittir.",
    "A = (1/2) · b · c · sin A; A, b ve c kenarlarının arasındaki açıdır ve sin(180° − x) = sin x.",
    "Kenarortay alanı iki eşit parçaya, üç kenarortay 6 eşit parçaya böler.",
    "Benzer üçgenlerde alanlar oranı benzerlik oranının karesidir."
  ],
  "pitfalls": [
    "Yükseklik olarak kenara dik olmayan bir doğru parçasını almak.",
    "Sinüslü formülde iki kenarın arasındaki açı yerine karşıdaki açıyı kullanmak.",
    "sin 120°'yi negatif sanmak; 0° ile 180° arasındaki açıların sinüsü pozitiftir.",
    "Taban ve yükseklik yüzdeyle değiştiğinde yüzdeleri toplamak; alan çarpanları çarpılır (1,2 · 0,8 = 0,96)."
  ],
  "examples": [
    {
      "q": "ABC üçgeninde |AB| = 6 cm, |AC| = 10 cm ve m(BAC) = 30°'dir. D ∈ [AB], E ∈ [AC], |AD| = 2 cm ve |AE| = 5 cm'dir. ABC ve ADE üçgenlerinin alanları kaç cm²'dir?",
      "a": "`A(ABC) = (1/2) · 6 · 10 · sin 30° = (1/2) · 6 · 10 · (1/2) = 15 cm²`\n\n`A(ADE) = (1/2) · 2 · 5 · (1/2) = 2,5 cm²`\n\nKontrol: Ortak açılı üçgenlerde oran (2 · 5) / (6 · 10) = 1/6 ve 15 · 1/6 = 2,5."
    },
    {
      "q": "Düz bir yol ile ona paralel bir sulama kanalı arasında, A ve B köşeleri yol üzerinde, C köşesi kanal üzerinde olan üçgen biçimli bir tarla vardır. |AB| = 40 m ve yol ile kanal arasındaki uzaklık 25 m'dir. Tarlanın sahibi C köşesini kanal boyunca 30 m kaydırarak D noktasına taşırsa tarlanın alanı nasıl değişir?",
      "a": "ABC ve ABD üçgenlerinin tabanı ortaktır: |AB| = 40 m. C ve D, yola paralel olan kanal üzerinde olduğundan iki üçgenin yüksekliği de yol ile kanal arasındaki uzaklığa, yani 25 m'ye eşittir.\n\n`A(ABC) = A(ABD) = 40 · 25 / 2 = 500 m²`\n\nAlan **değişmez**; köşenin kanal boyunca ne kadar kaydığı sonucu etkilemez. Değişen yalnızca tarlanın biçimi ve çevresidir."
    }
  ],
  "quiz": [
    {
      "q": "Alanı 1200 m² olan üçgen biçimindeki bir bahçenin A köşesinden karşı kenardaki D noktasına düz bir yol yapılıyor. D noktası [BC] kenarını |BD| : |DC| = 3 : 5 olacak biçimde bölüyor. Yolun ayırdığı iki parçadan büyük olanına çim ekilecektir. Çim ekilecek alan kaç m²'dir?",
      "choices": [
        "450",
        "600",
        "750",
        "800",
        "960"
      ],
      "answer": 2,
      "why": "İki parçanın A'dan inen yüksekliği ortaktır; alanlar tabanlarla orantılıdır. Büyük parça 1200 · 5/8 = 750 m², küçük parça 450 m²'dir."
    },
    {
      "q": "Üçgen biçimli bir yelkenin tabanı %20 uzatılıyor, bu tabana ait yüksekliği ise %20 kısaltılıyor. Yelkenin alanı için aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Değişmez.",
        "%4 artar.",
        "%20 azalır.",
        "%4 azalır.",
        "%40 azalır."
      ],
      "answer": 3,
      "why": "Alan tabanla ve yükseklikle doğru orantılıdır. Yeni alan eskisinin 1,2 · 0,8 = 0,96 katıdır; yani %4 azalır. Yüzdeleri toplayıp \"değişmez\" demek tipik bir hatadır."
    },
    {
      "q": "Bir çatının üçgen biçimli yan yüzeyinin iki kenarı 12 m ve 9 m, bu kenarların arasındaki açı 150°'dir. Bu yüzeyin alanı kaç m²'dir?",
      "choices": [
        "27",
        "27√3",
        "36",
        "54",
        "54√3"
      ],
      "answer": 0,
      "why": "A = (1/2) · 12 · 9 · sin 150° = (1/2) · 12 · 9 · (1/2) = 27 m², çünkü sin 150° = sin 30° = 1/2'dir. 54 m², 1/2 çarpanını unutanların; 27√3 m², sin 150°'yi √3/2 alanların bulduğu değerdir."
    },
    {
      "q": "Düz bir yol ile ona paralel bir kanal arasında bir arazi vardır. A ve B noktaları yol üzerinde, C ve D noktaları kanal üzerindedir. ABC ve ABD üçgen biçimli iki parselin kenarlarından [AD] ile [BC], E noktasında kesişiyor. AEC üçgeninin alanı 120 m² olduğuna göre BED üçgeninin alanı kaç m²'dir?",
      "choices": [
        "60",
        "80",
        "90",
        "100",
        "120"
      ],
      "answer": 4,
      "why": "ABC ve ABD üçgenlerinin tabanı ortak, yükseklikleri yol ile kanal arasındaki uzaklıktır; alanları eşittir. İkisinden ortak ABE üçgeni çıkarılınca kalan bölgelerin alanları da eşit olur: A(BED) = A(AEC) = 120 m²."
    },
    {
      "q": "ABC üçgeninin kenarortayları G noktasında kesişiyor ve D, [BC] kenarının orta noktasıdır. A(ABC) = 72 cm² olduğuna göre GBD üçgeninin alanı kaç cm²'dir?",
      "choices": [
        "8",
        "12",
        "18",
        "24",
        "36"
      ],
      "answer": 1,
      "why": "Üç kenarortay üçgeni alanları eşit 6 üçgene ayırır; GBD bunlardan biridir: 72 / 6 = 12 cm². 24 cm², GBC üçgeninin alanıdır (72 / 3)."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Üçgende Alan",
      "subtitle": "Taban, yükseklik ve açı",
      "say": "Merhaba! Bu derste üçgenin alanını taban ve yükseklikle hesaplayacak, taban ya da yükseklik değişince alanın nasıl değiştiğini inceleyeceğiz. Sonra paralel doğrular arasındaki eşit alanları ve sinüslü alan bağıntısını öğreneceğiz."
    },
    {
      "type": "formula",
      "title": "Temel alan bağıntısı",
      "formula": "A = a · h(a) / 2",
      "note": "a · h(a) = b · h(b) = c · h(c)",
      "say": "Üçgenin alanı bir kenar ile o kenara ait yüksekliğin çarpımının yarısıdır. Yükseklik karşı köşeden kenara ya da kenarın uzantısına inen dikmedir. Üç kenar ve yükseklik çiftinin hepsi aynı alanı verir, bu yüzden kısa kenara ait yükseklik daha uzundur."
    },
    {
      "type": "compare",
      "title": "Alan nasıl değişir?",
      "left": {
        "label": "Yükseklik sabit",
        "items": [
          "Alan tabanla orantılı",
          "Taban 3 kat → alan 3 kat"
        ]
      },
      "right": {
        "label": "Taban sabit",
        "items": [
          "Alan yükseklikle orantılı",
          "Yükseklik yarı → alan yarı"
        ]
      },
      "say": "Yüksekliği sabit tutup tabanı değiştirirsen alan tabanla aynı oranda değişir. Tabanı sabit tutup yüksekliği değiştirirsen alan yükseklikle aynı oranda değişir. İkisi birden değişirse çarpanları çarparsın; örneğin taban iki katına çıkıp yükseklik yarıya inerse alan aynı kalır."
    },
    {
      "type": "bullets",
      "title": "Paralel doğrular arasında",
      "items": [
        "Ortak taban, eşit yükseklik",
        "A(ABC) = A(ABD)",
        "Ortak olmayan bölgeler de eşit",
        "A(AEC) = A(BED)"
      ],
      "say": "Tabanı ortak olan iki üçgenin tepeleri tabana paralel bir doğru üzerindeyse yükseklikleri eşittir, alanları da eşittir. İki üçgen bir parçayı ortak paylaşıyorsa o parçayı çıkarınca kalan bölgelerin alanları da eşit olur."
    },
    {
      "type": "formula",
      "title": "Sinüslü alan",
      "formula": "A = (1/2) · b · c · sin A",
      "note": "sin(180° − x) = sin x",
      "say": "İki kenarı ve bu kenarların arasındaki açıyı biliyorsan alanı sinüsle bulursun: İki kenarın çarpımının yarısını aradaki açının sinüsüyle çarparsın. Açı geniş olsa da bağıntı çalışır, çünkü bir açının sinüsü bütünlerinin sinüsüne eşittir."
    },
    {
      "type": "example",
      "title": "Tarla paylaşımı",
      "q": "900 m²'lik üçgen tarlanın [BC] kenarı, A'dan çizilen yollarla 2 : 3 : 4 bölünüyor. Parçalar?",
      "a": "Yükseklik ortak ⇒ 200, 300 ve 400 m²",
      "say": "A köşesinden çizilen yollarla oluşan üçgenlerin yüksekliği ortaktır. Bu yüzden alanlar tabanlarla, yani iki, üç ve dört ile orantılıdır. Dokuz yüzü dokuz eşit paya bölersek her pay yüz metrekare olur; parçalar iki yüz, üç yüz ve dört yüz metrekaredir."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "A = taban · yükseklik / 2",
        "Eşit yükseklik: alanlar tabanlarla orantılı",
        "Paralel doğrular arası: eşit alan",
        "A = (1/2) · b · c · sin A",
        "Benzerlikte alanlar oranı k²"
      ],
      "say": "Özetleyelim: Alan taban ile yüksekliğin çarpımının yarısıdır ve her birine doğru orantılı değişir. Paralel doğrular arasında ortak tabanlı üçgenlerin alanları eşittir. İki kenar ve aradaki açı biliniyorsa sinüslü bağıntıyı kullan. Benzer üçgenlerde alanlar oranı k karedir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "geo-10-t1",
  "id": "geo-sinus-kosinus-teoremleri",
  "title": "Sinüs ve Kosinüs Teoremleri",
  "minutes": 45,
  "level": 3,
  "freq": 1,
  "summary": "Sinüs teoremini sinüslü alan bağıntısıyla doğrulamayı, kosinüs teoremini Pisagor teoremiyle ispatlamayı, kosinüs teoreminin Pisagor'un genellemesi olduğunu ve iki teoremle ölçülemeyen uzaklıkları bulmayı öğreneceksin.",
  "goals": [
    "Sinüs teoremini sinüslü alan bağıntısını kullanarak doğrular.",
    "Kosinüs teoremini bir yükseklik çizip Pisagor teoremiyle ispatlar.",
    "Kosinüs teoremini Pisagor teoremiyle ve dar–geniş açı ayrımıyla ilişkilendirir.",
    "Verilen elemanlara göre sinüs ya da kosinüs teoremini seçerek gerçek yaşam problemlerini çözer."
  ],
  "outcomes": [
    {
      "code": "MAT.10.1.4",
      "text": "Sinüs ve kosinüs teoremlerini doğrulayabilme veya ispatlayabilme"
    }
  ],
  "sections": [
    {
      "h": "Sinüs teoremi ve doğrulanması",
      "body": "ABC üçgeninde kenarlar a, b, c ve karşılarındaki açılar A, B, C olsun. **Sinüs teoremi**, her kenarın karşısındaki açının sinüsüne oranının sabit olduğunu söyler:\n\n`a / sin A = b / sin B = c / sin C`\n\nBu teoremin her üçgen için doğru olduğunu sinüslü alan bağıntısıyla gösterebilirsin. Aynı üçgenin alanını üç farklı yoldan yaz:\n\n`A(ABC) = (1/2) · b · c · sin A = (1/2) · a · c · sin B = (1/2) · a · b · sin C`\n\nÜç ifadeyi de (1/2) · a · b · c'ye bölersen `sin A / a = sin B / b = sin C / c` bulunur; bu, teoremin ters çevrilmiş hâlidir. Teorem, büyük açının karşısında büyük kenar bulunduğunu da açıklar.\n\nÖrneğin m(A) = 30°, m(B) = 45° ve a = 6 ise `b = 6 · sin 45° / sin 30° = 6 · (√2/2) / (1/2) = 6√2` olur.\n\n> Not: Bu ortak oran, üçgenin çevrel çemberinin çapına (2R) eşittir; TYT için bu ayrıntı zorunlu değildir."
    },
    {
      "h": "Kosinüs teoremi ve ispatı",
      "body": "Kosinüs teoremi, iki kenar ve aradaki açıdan üçüncü kenarı verir:\n\n`a² = b² + c² − 2 · b · c · cos A`\n\n**İspat:** C'den AB doğrusuna [CH] dikmesini çiz ve H'nin [AB] üzerine düştüğünü düşün. ACH dik üçgeninde `|AH| = b · cos A` ve `|CH| = b · sin A` olur; buradan |HB| = c − b · cos A bulunur. CHB dik üçgeninde Pisagor teoremini uygula:\n\n`a² = (b · sin A)² + (c − b · cos A)²`\n\n`a² = b² · sin²A + c² − 2bc · cos A + b² · cos²A`\n\nsin²A + cos²A = 1 özdeşliğiyle `a² = b² + c² − 2bc · cos A` elde edilir. Dikmenin ayağı başka bir yere düşse de (A ya da B geniş açıysa) aynı adımlar aynı bağıntıyı verir. Teorem öteki kenarlar için de yazılır: b² = a² + c² − 2ac · cos B gibi."
    },
    {
      "h": "Pisagor'un genellemesi",
      "body": "A = 90° ise cos 90° = 0 olduğundan son terim kaybolur ve kosinüs teoremi **Pisagor teoremine** dönüşür: a² = b² + c². Yani kosinüs teoremi Pisagor'un her üçgen için genellemesidir.\n\n- A dar açıysa cos A > 0, bu yüzden a² < b² + c² olur.\n- A geniş açıysa cos A < 0, bu yüzden a² > b² + c² olur.\n\nBu, 9. sınıfta gördüğün dar–geniş açı ayrımının açıklamasıdır. Geniş açıların kosinüsünü birim çemberden bulursun: cos 120° = −1/2, cos 135° = −√2/2, cos 150° = −√3/2.\n\nÖrneğin b = 3, c = 5 ve m(A) = 120° ise `a² = 9 + 25 − 2 · 3 · 5 · (−1/2) = 34 + 15 = 49` ve a = 7'dir."
    },
    {
      "h": "Hangi teorem ne zaman?",
      "body": "Verilenlere bakarak teoremi seç:\n\n| Verilenler | Kullan |\n| --- | --- |\n| İki açı ve bir kenar | Sinüs teoremi |\n| İki kenar ve aradaki açı | Kosinüs teoremi (üçüncü kenar) |\n| Üç kenar | Kosinüs teoremi (bir açı) |\n| İki kenar ve birinin karşısındaki açı | Sinüs teoremi |\n\nÜç kenarı 5, 7 ve 8 olan üçgende 7'nin karşısındaki B açısı için `49 = 25 + 64 − 80 · cos B` yazılır; buradan cos B = 1/2 ve m(B) = 60° bulunur."
    },
    {
      "h": "Bağlam: ölçülemeyen uzaklıklar",
      "body": "Bir gölün iki ucu arasındaki uzaklığı doğrudan ölçemezsin; ama gölün dışındaki bir noktadan iki uca olan uzaklıkları ve aradaki açıyı ölçebilirsin, gerisini kosinüs teoremi halleder. Kıyıdaki iki gözlem noktasından bir gemiye bakış açıları ölçülürse iki açı ve aradaki kenar bilinir; gemiye uzaklık sinüs teoremiyle bulunur. Haritacılıkta kullanılan üçgenleme yöntemi de bu fikre dayanır.\n\n> TYT'de nasıl sorulur? Genellikle 30°, 45°, 60°, 120° gibi özel açılar kullanılır. İlk iş verilenleri bir üçgene yerleştirip yukarıdaki tabloya göre teoremi seçmektir."
    }
  ],
  "keyPoints": [
    "Sinüs teoremi: a / sin A = b / sin B = c / sin C.",
    "Sinüs teoremi, alanın üç farklı sinüslü yazılışı eşitlenerek doğrulanır.",
    "Kosinüs teoremi: a² = b² + c² − 2bc · cos A.",
    "Kosinüs teoremi, bir dikme çizilip Pisagor teoremi ve sin²A + cos²A = 1 kullanılarak ispatlanır.",
    "A = 90° iken kosinüs teoremi Pisagor teoremine dönüşür.",
    "cos 60° = 1/2, cos 120° = −1/2, cos 135° = −√2/2, cos 150° = −√3/2.",
    "İki açı ve bir kenar: sinüs teoremi; iki kenar ve aradaki açı ya da üç kenar: kosinüs teoremi."
  ],
  "pitfalls": [
    "Kosinüs teoreminde geniş açının kosinüsünü pozitif almak; cos 120° = −1/2 olduğundan son terim artıya döner.",
    "Kosinüs teoreminde yanlış açıyı kullanmak; açı, eşitliğin solundaki kenarın karşısındaki açıdır.",
    "Sinüs teoreminde kenarı yanlış açıyla eşleştirmek; her kenar karşısındaki açının sinüsüne bölünür.",
    "−2bc · cos A terimindeki 2 çarpanını unutmak."
  ],
  "examples": [
    {
      "q": "Bir gölün iki ucu A ve B'dir. Gölün dışındaki C noktasından |CA| = 80 m ve |CB| = 50 m ölçülüyor; m(ACB) = 60°'dir. Gölün A ve B uçları arasındaki uzaklık kaç metredir?",
      "a": "C'deki açı ve onu oluşturan iki kenar bilindiği için kosinüs teoremi kullanılır:\n\n`|AB|² = 80² + 50² − 2 · 80 · 50 · cos 60°`\n\n`|AB|² = 6400 + 2500 − 8000 · (1/2) = 8900 − 4000 = 4900`\n\n`|AB| = 70 m`\n\nKontrol: 70 m, 80 − 50 = 30 m ile 80 + 50 = 130 m arasındadır; üçgen eşitsizliği sağlanır."
    },
    {
      "q": "Düz bir kıyıdaki A ve B gözlem noktaları arasındaki uzaklık 10 km'dir. Bir gemi S noktasındadır ve m(SAB) = 45°, m(ASB) = 30° olarak ölçülüyor. Geminin B noktasına uzaklığı kaç km'dir?",
      "a": "[SB] kenarı A'daki 45°'lik açının, [AB] kenarı ise S'deki 30°'lik açının karşısındadır. Sinüs teoremi:\n\n`|SB| / sin 45° = |AB| / sin 30°`\n\n`|SB| = 10 · (√2/2) / (1/2) = 10√2 km ≈ 14,1 km`\n\nB'deki açı 180° − 45° − 30° = 105° olup en büyük açıdır; karşısındaki [AS] kenarı en uzun kenardır."
    }
  ],
  "quiz": [
    {
      "q": "İki koşucu aynı noktadan, aralarında 120°'lik açı bulunan iki düz yolda koşmaya başlıyor. Bir süre sonra biri 3 km, diğeri 5 km koşmuş oluyor. Bu anda iki koşucu arasındaki kuş uçuşu uzaklık kaç km'dir?",
      "choices": [
        "√19",
        "7",
        "8",
        "√34",
        "2√15"
      ],
      "answer": 1,
      "why": "Kosinüs teoremi: d² = 3² + 5² − 2 · 3 · 5 · cos 120° = 34 − 30 · (−1/2) = 34 + 15 = 49 ⇒ d = 7 km. √19 km, cos 120°'yi pozitif alanların; √34 km, açıyı 90° sananların bulduğu değerdir."
    },
    {
      "q": "ABC üçgeninde m(A) = 30°, m(B) = 45° ve |BC| = 6 cm'dir. Buna göre |AC| kaç cm'dir?",
      "choices": [
        "6√2",
        "3√2",
        "6√3",
        "12",
        "6"
      ],
      "answer": 0,
      "why": "[BC] kenarı A'nın, [AC] kenarı B'nin karşısındadır. Sinüs teoremi: |AC| = 6 · sin 45° / sin 30° = 6 · (√2/2) / (1/2) = 6√2 cm. 3√2 cm, oranı ters kuranların bulduğu değerdir."
    },
    {
      "q": "Kosinüs teoremi a² = b² + c² − 2bc · cos A biçiminde yazılıyor. Bu bağıntı A açısı 90° olan üçgenlere uygulandığında aşağıdakilerden hangisine dönüşür?",
      "choices": [
        "a = b + c",
        "a² = b² + c² − bc",
        "a² = b² + c² + bc",
        "a² = 2bc",
        "a² = b² + c²"
      ],
      "answer": 4,
      "why": "cos 90° = 0 olduğundan son terim sıfır olur ve Pisagor teoremi a² = b² + c² elde edilir. a² = b² + c² − bc bağıntısı A = 60°, a² = b² + c² + bc bağıntısı A = 120° için geçerlidir."
    },
    {
      "q": "Bir dağın iki yanındaki A ve B noktaları arasına düz bir tünel açılacaktır. Dağın dışındaki C noktasından |CA| = 70 m ve |CB| = 150 m ölçülüyor ve m(ACB) = 60° bulunuyor. Tünelin uzunluğu kaç metre olur?",
      "choices": [
        "100",
        "120",
        "130",
        "10√379",
        "220"
      ],
      "answer": 2,
      "why": "|AB|² = 70² + 150² − 2 · 70 · 150 · cos 60° = 4900 + 22.500 − 10.500 = 16.900 ⇒ |AB| = 130 m. 10√379 m, son terimi çıkarmak yerine ekleyenlerin bulduğu değerdir."
    },
    {
      "q": "Düz bir kıyıdaki A ve B gözlem kuleleri arasındaki uzaklık 12 km'dir. Açık denizdeki bir gemi S noktasındadır; m(SAB) = 60° ve m(SBA) = 75° olarak ölçülüyor. Geminin B kulesine uzaklığı kaç km'dir?",
      "choices": [
        "6√2",
        "6√3",
        "12",
        "6√6",
        "12√2"
      ],
      "answer": 3,
      "why": "S'deki açı 180° − 60° − 75° = 45°'dir. [SB], A'daki 60°'nin; [AB] ise S'deki 45°'nin karşısındadır. |SB| = 12 · sin 60° / sin 45° = 12 · (√3/2) / (√2/2) = 12√3 / √2 = 6√6 km (yaklaşık 14,7 km)."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Sinüs ve Kosinüs Teoremleri",
      "subtitle": "Her üçgen için",
      "say": "Merhaba! Bu derste dik olmayan üçgenlerde de kenar ve açı hesaplamamızı sağlayan iki teoremi göreceğiz. Sinüs teoremini alan bağıntısıyla doğrulayacak, kosinüs teoremini Pisagor teoremiyle ispatlayacağız."
    },
    {
      "type": "formula",
      "title": "Sinüs teoremi",
      "formula": "a / sin A = b / sin B = c / sin C",
      "note": "Her kenar, karşısındaki açının sinüsüyle eşleşir",
      "say": "Sinüs teoremine göre her kenarın, karşısındaki açının sinüsüne oranı aynıdır. İki açı ve bir kenar biliniyorsa diğer kenarları bu orantıyla buluruz. Kenarı her zaman karşısındaki açıyla eşleştirmeyi unutma."
    },
    {
      "type": "steps",
      "title": "Sinüs teoreminin doğrulanması",
      "items": [
        "Alanı üç yoldan yaz",
        "(1/2)bc · sin A = (1/2)ac · sin B = (1/2)ab · sin C",
        "Hepsini (1/2)abc'ye böl",
        "sin A / a = sin B / b = sin C / c"
      ],
      "say": "Aynı üçgenin alanını üç farklı kenar çiftiyle sinüslü bağıntıdan yazalım. Üç ifade de aynı alanı verdiği için birbirine eşittir. Hepsini üç kenarın çarpımının yarısına bölersek her açının sinüsünün karşı kenara oranının sabit olduğunu görürüz."
    },
    {
      "type": "formula",
      "title": "Kosinüs teoremi",
      "formula": "a² = b² + c² − 2bc · cos A",
      "note": "A = 90° ⇒ Pisagor teoremi",
      "say": "Kosinüs teoremi, iki kenar ve aradaki açıdan üçüncü kenarı verir. İki kenarın kareleri toplamından, bu kenarların çarpımının iki katı ile aradaki açının kosinüsünün çarpımını çıkarırız. Açı doksan derece olunca kosinüs sıfır olur ve Pisagor teoremine ulaşırız."
    },
    {
      "type": "steps",
      "title": "Kosinüs teoreminin ispatı",
      "items": [
        "C'den AB'ye dikme çiz: [CH]",
        "|AH| = b · cos A, |CH| = b · sin A",
        "CHB üçgeninde Pisagor uygula",
        "sin²A + cos²A = 1 ile sadeleştir"
      ],
      "say": "C köşesinden karşı kenara bir dikme çizelim. Küçük dik üçgende dikmenin uzunluğu b çarpı sinüs A, A ile dikmenin ayağı arasındaki uzaklık b çarpı kosinüs A olur. Diğer dik üçgende Pisagor teoremini uygulayıp sinüs kare artı kosinüs kare eşittir bir özdeşliğini kullanınca teorem çıkar."
    },
    {
      "type": "example",
      "title": "Göl genişliği",
      "q": "|CA| = 80 m, |CB| = 50 m, m(ACB) = 60°. |AB| kaç metre?",
      "a": "|AB|² = 6400 + 2500 − 4000 = 4900 ⇒ |AB| = 70 m",
      "say": "Gölün dışındaki noktadan iki uca olan uzaklıkları ve aradaki açıyı biliyoruz, o hâlde kosinüs teoremini kullanırız. Seksen kare ile elli karenin toplamından dört bini çıkarınca dört bin dokuz yüz kalır. Karekökünü alırsak göl yetmiş metre genişliğindedir."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "a / sin A = b / sin B = c / sin C",
        "a² = b² + c² − 2bc · cos A",
        "Kosinüs teoremi: genelleşmiş Pisagor",
        "İki açı + kenar: sinüs; iki kenar + açı: kosinüs"
      ],
      "say": "Özetleyelim: Sinüs teoremi kenarları karşılarındaki açıların sinüsleriyle orantılı kılar ve alan bağıntısıyla doğrulanır. Kosinüs teoremi Pisagor'un genellemesidir ve bir dikme çizilerek ispatlanır. Verilenlere bakarak hangi teoremi kullanacağını seç. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "geo-10-t1",
  "id": "geo-paralelkenar-ozel-dortgenler",
  "title": "Dörtgen ve Çokgenlerde Üçgen Yöntemleri",
  "minutes": 50,
  "level": 2,
  "freq": 2,
  "summary": "Çokgenleri köşegenlerle üçgenlere ayırarak iç açılar toplamını bulmayı; paralelkenar, eşkenar dörtgen, kare, yamuk ve deltoidin alanlarını üçgen alanından türetmeyi ve bunları arsa, bahçe ve döşeme problemlerinde kullanmayı öğreneceksin.",
  "goals": [
    "Çokgenin iç açılar toplamını köşegenlerle üçgenlere ayırarak türetir; düzgün çokgenin bir iç ve dış açısını hesaplar.",
    "Paralelkenar ailesindeki dörtgenlerin köşegen özelliklerini eş üçgenlerle açıklar ve alanlarını üçgen alanından türetir.",
    "Köşegenleri dik dörtgenlerde alanı tek kuralla hesaplar.",
    "Yamukta köşegenlerin oluşturduğu benzer üçgenleri ve eşit alanlı üçgenleri problem çözmede kullanır."
  ],
  "outcomes": [
    {
      "code": "MAT.10.1.3",
      "text": "Üçgenin bir kenarı ve o kenara ait yüksekliğinin değişimine bağlı olarak alanının değişimine ilişkin çıkarım yapabilme"
    },
    {
      "code": "MAT.9.3.1",
      "text": "Üçgende açı ve kenarla ilgili özellikleri, üçgenin açıları ve kenarları arasındaki ilişkileri doğrulayabilme veya ispatlayabilme"
    },
    {
      "code": "MAT.9.4.5",
      "text": "Eşlik ve benzerlikle ilgili çıkarım ve teoremleri içeren problemleri çözebilme"
    }
  ],
  "basis": "Programda ayrı dörtgen/çokgen çıktısı yoktur. 9. sınıf 4. Tema 'Temel Kabuller' çokgenlerin benzerliğini; 10. sınıf 1. Tema Köprü Kurma önceden öğrenilen alan bilgilerini ön bilgi sayar. Konu, üçgende alan (MAT.10.1.3), iç açılar (MAT.9.3.1) ve benzerlik problemlerinin (MAT.9.4.5) uygulaması olarak işlenir.",
  "sections": [
    {
      "h": "Çokgeni üçgenlere ayır",
      "body": "Tüm iç açıları 180°'den küçük olan (dışbükey) n kenarlı bir çokgende bir köşeden çizilen köşegenler çokgeni **n − 2 üçgene** ayırır. Her üçgenin iç açıları toplamı 180° olduğundan:\n\n`İç açılar toplamı = (n − 2) · 180°`\n\nHer köşede iç açı ile dış açı bütünler olduğundan n köşede toplam n · 180°'dir; bundan iç açılar toplamını çıkarınca **dış açılar toplamı her zaman 360°** çıkar.\n\nBütün kenarları ve açıları eşit olan **düzgün çokgende** bir dış açı `360° / n`, bir iç açı `180° − 360° / n` olur. Düzgün beşgenin bir iç açısı 108°, düzgün altıgeninki 120°'dir.\n\nZemini boşluksuz döşemek için bir köşede birleşen açıların toplamı 360° olmalıdır. Tek tür düzgün çokgenle bu yalnızca eşkenar üçgen (6 · 60°), kare (4 · 90°) ve düzgün altıgenle (3 · 120°) olur."
    },
    {
      "h": "Paralelkenar ailesi",
      "body": "Karşılıklı kenarları paralel olan dörtgene **paralelkenar** denir. [AC] köşegeni ABCD paralelkenarını iki üçgene ayırır; iç ters açılar ve ortak kenar sayesinde ABC ≅ CDA olur (AKA). Karşılıklı kenarların ve açıların eşitliği buradan çıkar. Köşegenler birbirini ortalar.\n\nAlan da üçgenden gelir: `A = 2 · (1/2) · a · b · sin α = a · b · sin α = taban · yükseklik`. Köşegenler paralelkenarı **alanları eşit dört üçgene** ayırır. Bir kenar üzerindeki bir noktayı karşı kenarın uçlarına birleştiren üçgenin alanı paralelkenarın yarısıdır; tabanı ve yüksekliği paralelkenarınkiyle aynıdır. İç bölgedeki bir P noktası için de A(PAB) + A(PCD) = A / 2 olur.\n\n| Özellik | Paralelkenar | Dikdörtgen | Eşkenar dörtgen | Kare |\n| --- | --- | --- | --- | --- |\n| Köşegenler birbirini ortalar | Evet | Evet | Evet | Evet |\n| Köşegenler eşit | Genelde hayır | Evet | Genelde hayır | Evet |\n| Köşegenler dik | Genelde hayır | Genelde hayır | Evet | Evet |"
    },
    {
      "h": "Köşegenleri dik dörtgenler",
      "body": "Köşegenleri e ve f olan ve köşegenleri birbirine dik olan bir dörtgeni bir köşegeni boyunca iki üçgene ayır. İki üçgenin ortak tabanı e, yükseklikleri toplamı f'dir; bu yüzden\n\n`A = e · f / 2`\n\nolur. Bu tek kural eşkenar dörtgen, kare ve deltoit için geçerlidir. Eşkenar dörtgende köşegenler birbirini dik ortaladığından yarım köşegenler ile kenar bir dik üçgen oluşturur: `(e/2)² + (f/2)² = a²`. Köşegenleri 12 ve 16 olan eşkenar dörtgenin kenarı 10, alanı 96'dır. Uçurtmaların çoğu, iki ayrı çift komşu kenarı eşit olan deltoit biçimindedir."
    },
    {
      "h": "Yamuk",
      "body": "Yalnızca iki kenarı paralel olan dörtgene **yamuk** denir. ABCD yamuğunda AB ∥ DC, |AB| = a, |DC| = c ve yükseklik h olsun. Bir köşegen yamuğu yükseklikleri h olan iki üçgene ayırır:\n\n`A = a · h / 2 + c · h / 2 = (a + c) · h / 2`\n\nYan kenarların orta noktalarını birleştiren **orta taban** (a + c) / 2'dir. Köşegenler E'de kesişirse kelebek benzerliğinden EAB ∼ ECD olur ve köşegenler tabanlar oranında bölünür: `|AE| / |EC| = a / c`. Paralel doğrular arasında ortak tabanlı üçgenler kuralından yan üçgenlerin alanları da eşittir: A(AED) = A(BEC).\n\nİkizkenar yamukta üst tabanın uçlarından inen dikmeler alt tabanın iki ucunda (a − c) / 2'lik parçalar bırakır; yüksekliği Pisagor ile bulursun."
    },
    {
      "h": "Düzgün altıgen ve bağlam",
      "body": "Düzgün altıgen, merkezden köşelere çizilen doğru parçalarıyla 6 eşkenar üçgene ayrılır; kenarı a ise `A = 6 · a²√3 / 4 = 3a²√3 / 2` olur. Arı peteklerindeki altıgen hücreler, düzlemi boşluksuz kaplayan bu düzenin doğadaki örneğidir.\n\n> TYT'de nasıl sorulur? Arsa, bahçe, park, sulama kanalı kesiti ya da döşeme deseni bağlamında alan ve açı istenir. Dörtgeni bir köşegenle üçgenlere ayırmak, ezber formül aramaktan çoğu zaman daha hızlıdır."
    }
  ],
  "keyPoints": [
    "Dışbükey n-gende iç açılar toplamı (n − 2) · 180°, dış açılar toplamı 360°'dir.",
    "Düzgün n-gende bir dış açı 360° / n, bir iç açı 180° − 360° / n'dir.",
    "Tek tür düzgün çokgenle döşeme yalnızca eşkenar üçgen, kare ve düzgün altıgenle yapılır.",
    "Paralelkenar: köşegen iki eş üçgen oluşturur; A = a · b · sin α = taban · yükseklik; köşegenler eşit alanlı 4 üçgen oluşturur.",
    "Köşegenleri dik dörtgende (eşkenar dörtgen, kare, deltoit) A = e · f / 2.",
    "Yamuk: A = (a + c) · h / 2, orta taban (a + c) / 2; köşegenler tabanlar oranında bölünür.",
    "Düzgün altıgen 6 eşkenar üçgenden oluşur: A = 3a²√3 / 2."
  ],
  "pitfalls": [
    "Her paralelkenarda köşegenlerin eşit ya da dik olduğunu sanmak; eşitlik dikdörtgende, diklik eşkenar dörtgende vardır.",
    "Köşegenleri dik dörtgende alanı e · f almak; ikiye bölmeyi unutmamalısın.",
    "Yamukta köşegen oranını ters yazmak; uzun tabana yakın parça daha uzundur.",
    "Düzgün çokgende iç açıyı 360° / n sanmak; 360° / n dış açıdır."
  ],
  "examples": [
    {
      "q": "Bir düzgün çokgenin bir iç açısı, bir dış açısının 4 katıdır. Bu çokgen kaç kenarlıdır ve iç açılarının toplamı kaç derecedir?",
      "a": "Bir köşedeki iç ve dış açı bütünlerdir: iç + dış = 180°. İç = 4 · dış olduğundan 5 · dış = 180° ⇒ dış = 36°.\n\n`n = 360° / 36° = 10`\n\n`İç açılar toplamı = (10 − 2) · 180° = 1440°`\n\nKontrol: Bir iç açı 144°'dir ve 10 · 144° = 1440°."
    },
    {
      "q": "Bir sulama kanalının kesiti ikizkenar yamuk biçimindedir. Kanalın taban genişliği 4 m, üst genişliği 10 m ve eğimli yan duvarlarının her biri 5 m'dir. Kanalın derinliği kaç metre, kesit alanı kaç m²'dir?",
      "a": "Kanalda dar olan taban aşağıdadır. Tabanın uçlarından üst kenara dikmeler çizersen üst kenarın iki ucunda (10 − 4) / 2 = 3 m'lik parçalar kalır.\n\n`Derinlik = √(5² − 3²) = 4 m`\n\n`A = (10 + 4) · 4 / 2 = 28 m²`"
    }
  ],
  "quiz": [
    {
      "q": "Bir mimar, salonun zeminini tek tür düzgün çokgen biçimli karolarla, karolar arasında boşluk kalmayacak ve karolar üst üste binmeyecek biçimde döşemek istiyor. Elinde düzgün beşgen, düzgün altıgen, düzgün sekizgen, düzgün dokuzgen ve düzgün ongen biçimli karo kalıpları vardır. Mimar hangi kalıbı kullanmalıdır?",
      "choices": [
        "Düzgün beşgen",
        "Düzgün sekizgen",
        "Düzgün dokuzgen",
        "Düzgün altıgen",
        "Düzgün ongen"
      ],
      "answer": 3,
      "why": "Bir köşede birleşen açıların toplamı 360° olmalıdır. Bir iç açı: beşgen 108°, altıgen 120°, sekizgen 135°, dokuzgen 140°, ongen 144°. Yalnızca 120°, 360°'yi tam böler (3 · 120° = 360°)."
    },
    {
      "q": "ABCD paralelkenarı biçimindeki bir parkın alanı 2400 m²'dir. Parkın içindeki P noktasına kurulan bir büfeden dört köşeye düz yollar yapılarak park PAB, PBC, PCD ve PDA üçgen bölgelerine ayrılıyor. A(PAB) = 500 m² olduğuna göre A(PCD) kaç m²'dir?",
      "choices": [
        "500",
        "600",
        "700",
        "1200",
        "1900"
      ],
      "answer": 2,
      "why": "PAB ve PCD üçgenlerinin tabanları paralelkenarın eşit karşılıklı kenarlarıdır ve yüksekliklerinin toplamı paralelkenarın yüksekliğidir. Bu yüzden A(PAB) + A(PCD) = 2400 / 2 = 1200 m² ⇒ A(PCD) = 700 m²."
    },
    {
      "q": "Bir uçurtma, köşegenleri birbirine dik olan deltoit biçiminde kesilmiş bir kumaştan yapılacaktır. Köşegenlerden biri 60 cm, diğeri 90 cm'dir. Kumaşın alanı kaç cm²'dir?",
      "choices": [
        "1350",
        "2700",
        "3600",
        "4500",
        "5400"
      ],
      "answer": 1,
      "why": "Köşegenleri dik dörtgende alan e · f / 2 = 60 · 90 / 2 = 2700 cm²'dir. 5400 cm², ikiye bölmeyi unutanların bulduğu değerdir."
    },
    {
      "q": "ABCD yamuğunda AB ∥ DC, |AB| = 15 cm ve |DC| = 9 cm'dir. Köşegenler E noktasında kesişiyor ve |AC| = 20 cm'dir. Buna göre |EC| kaç cm'dir?",
      "choices": [
        "7,5",
        "9",
        "10",
        "12",
        "12,5"
      ],
      "answer": 0,
      "why": "EAB ∼ ECD (kelebek benzerliği) olduğundan |AE| / |EC| = |AB| / |DC| = 15 / 9 = 5 / 3'tür. |EC| = 20 · 3/8 = 7,5 cm. 12,5 cm, |AE| uzunluğudur."
    },
    {
      "q": "Paralelkenar biçimindeki bir arsanın [CD] kenarı üzerindeki E noktasından A ve B köşelerine düz çitler çekiliyor. Çitlerin ve [AB] kenarının sınırladığı ABE üçgeni biçimli bölgeye çim ekiliyor ve bu bölgenin alanı 45 m² oluyor. Arsanın tamamının alanı kaç m²'dir?",
      "choices": [
        "45",
        "60",
        "75",
        "80",
        "90"
      ],
      "answer": 4,
      "why": "ABE üçgeninin tabanı [AB], yüksekliği AB ile CD arasındaki uzaklık, yani paralelkenarın yüksekliğidir. Bu yüzden üçgenin alanı paralelkenarın yarısıdır: 2 · 45 = 90 m²."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Dörtgen ve Çokgenler",
      "subtitle": "Her şekil üçgenlere ayrılır",
      "say": "Merhaba! Bu derste çokgenleri ve dörtgenleri köşegenlerle üçgenlere ayırarak inceleyeceğiz. İç açılar toplamından paralelkenar, yamuk ve deltoidin alanlarına kadar her şeyi üçgen bilgisiyle türeteceğiz; ezber formüle neredeyse hiç gerek kalmayacak."
    },
    {
      "type": "formula",
      "title": "Çokgende açılar",
      "formula": "İç açılar toplamı = (n − 2) · 180°",
      "note": "Dış açılar toplamı her zaman 360°",
      "say": "Bir köşeden çizilen köşegenler n kenarlı çokgeni n eksi iki üçgene ayırır. Her üçgen yüz seksen derece getirdiği için iç açılar toplamı n eksi iki çarpı yüz seksendir. Dış açıların toplamı ise kenar sayısı ne olursa olsun üç yüz altmış derecedir."
    },
    {
      "type": "bullets",
      "title": "Paralelkenar ailesi",
      "items": [
        "Köşegen iki eş üçgen oluşturur",
        "Köşegenler birbirini ortalar",
        "Dikdörtgen: köşegenler eşit",
        "Eşkenar dörtgen: köşegenler dik"
      ],
      "say": "Paralelkenarı bir köşegenle ikiye bölersek eş iki üçgen elde ederiz; karşılıklı kenarların ve açıların eşitliği buradan gelir. Köşegenler her paralelkenarda birbirini ortalar. Dikdörtgende köşegenler ayrıca eşit, eşkenar dörtgende ise birbirine diktir; karede her ikisi de geçerlidir."
    },
    {
      "type": "formula",
      "title": "Köşegenleri dik dörtgen",
      "formula": "A = e · f / 2",
      "note": "Eşkenar dörtgen, kare ve deltoit",
      "say": "Köşegenleri birbirine dik olan bir dörtgeni bir köşegen boyunca iki üçgene ayıralım. Ortak taban bir köşegen, yüksekliklerin toplamı ise diğer köşegendir. Böylece alan, köşegenlerin çarpımının yarısı olur. Bu kural eşkenar dörtgen, kare ve deltoit için aynıdır."
    },
    {
      "type": "compare",
      "title": "Yamuk",
      "left": {
        "label": "Alan",
        "items": [
          "A = (a + c) · h / 2",
          "Orta taban = (a + c) / 2"
        ]
      },
      "right": {
        "label": "Köşegenler",
        "items": [
          "Kelebek: EAB ∼ ECD",
          "|AE| / |EC| = a / c",
          "Yan üçgenler eşit alanlı"
        ]
      },
      "say": "Yamuğu bir köşegenle iki üçgene ayırınca alanın, tabanlar toplamı çarpı yükseklik bölü iki olduğunu görürüz. Köşegenler kesişince kelebek biçiminde benzer üçgenler oluşur ve köşegenler tabanların oranında bölünür. Yan taraftaki iki üçgenin alanları ise eşittir."
    },
    {
      "type": "example",
      "title": "Sulama kanalı",
      "q": "İkizkenar yamuk kesit: tabanlar 4 m ve 10 m, yan duvarlar 5 m. Derinlik ve alan?",
      "a": "Uçlarda 3 m ⇒ derinlik 4 m; A = (10 + 4) · 4 / 2 = 28 m²",
      "say": "Dar tabanın uçlarından dikmeler indirince geniş tabanın iki ucunda üçer metrelik parçalar kalır. Üç, dört, beş üçgeninden derinlik dört metre çıkar. Alan, tabanlar toplamı olan on dördün dörtle çarpımının yarısı, yani yirmi sekiz metrekaredir."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "İç açılar: (n − 2) · 180°",
        "Paralelkenar: A = taban · yükseklik",
        "Köşegenler dikse A = e · f / 2",
        "Yamuk: A = (a + c) · h / 2"
      ],
      "say": "Özetleyelim: Çokgenin iç açılar toplamını üçgenlere ayırarak bulursun. Paralelkenarın alanı taban çarpı yüksekliktir. Köşegenleri dik dörtgenlerde alan köşegenlerin çarpımının yarısıdır. Yamukta tabanlar toplamını yükseklikle çarpıp ikiye bölersin. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "geo-10-t6",
  "id": "geo-analitik-nokta-dogru",
  "title": "Noktanın ve Doğrunun Analitiği",
  "minutes": 55,
  "level": 2,
  "freq": 2,
  "summary": "Koordinat düzleminde iki nokta arasındaki uzaklığı, orta noktayı, bir doğru parçasını verilen oranda bölmeyi, doğrunun eğimini ve denklemini, paralel ve dik doğruları öğreneceksin.",
  "goals": [
    "Koordinat düzleminde iki nokta arasındaki uzaklığı ve orta noktayı hesaplar.",
    "Bir doğru parçasını verilen oranda bölen noktanın koordinatlarını bulur.",
    "İki noktası ya da bir noktası ve eğimi bilinen doğrunun denklemini yazar.",
    "Eğimleri karşılaştırarak doğruların paralel ya da dik olduğunu yorumlar ve doğrusal modelleri değişim hızıyla açıklar."
  ],
  "outcomes": [
    {
      "code": "MAT.10.6.1",
      "text": "Dik koordinat sisteminde iki nokta arasındaki uzaklık ve bir doğru parçasını belli oranda bölen noktanın koordinatlarıyla ilgili çıkarım yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Koordinat düzlemi ve uzaklık",
      "body": "Dik koordinat sisteminde her nokta bir sıralı ikiliyle gösterilir: A(x, y). Birinci bileşene **apsis**, ikinci bileşene **ordinat** denir. Eksenler düzlemi dört bölgeye ayırır: I. bölgede x > 0 ve y > 0; II. bölgede x < 0 ve y > 0; III. bölgede x < 0 ve y < 0; IV. bölgede x > 0 ve y < 0'dır.\n\nİki nokta arasındaki uzaklık Pisagor bağıntısından gelir. A(x₁, y₁) ve B(x₂, y₂) için:\n\n`|AB| = √((x₂ − x₁)² + (y₂ − y₁)²)`\n\nÖrneğin A(1, 2) ile B(7, 10) arasındaki uzaklık √(36 + 64) = 10 birimdir. Bir noktanın orijine uzaklığı √(x² + y²), x eksenine uzaklığı |y|, y eksenine uzaklığı |x|'tir."
    },
    {
      "h": "Orta nokta ve oranda bölme",
      "body": "[AB] doğru parçasının orta noktası, koordinatların ortalamasıdır:\n\n`M = ((x₁ + x₂) / 2, (y₁ + y₂) / 2)`\n\nP noktası [AB]'yi |AP| : |PB| = m : n oranında bölüyorsa koordinatlar ağırlıklı ortalamayla bulunur:\n\n`P = ((n · x₁ + m · x₂) / (m + n), (n · y₁ + m · y₂) / (m + n))`\n\nÖrneğin A(0, 3) ve B(9, 0) için |AP| : |PB| = 1 : 2 ise P = ((2 · 0 + 1 · 9) / 3, (2 · 3 + 1 · 0) / 3) = (3, 2) olur. P, A'ya daha yakın olduğu için A'nın ağırlığı büyüktür.\n\nÜçgenin ağırlık merkezi, köşelerin koordinatlarının ortalamasıdır: `G = ((x₁ + x₂ + x₃) / 3, (y₁ + y₂ + y₃) / 3)`. ABCD paralelkenarında köşegenler birbirini ortaladığı için karşılıklı köşelerin koordinat toplamları eşittir: x(A) + x(C) = x(B) + x(D) ve y(A) + y(C) = y(B) + y(D)."
    },
    {
      "h": "Eğim",
      "body": "Bir doğrunun x ekseninin pozitif yönüyle yaptığı açıya **eğim açısı** (α), bu açının tanjantına **eğim** (m) denir. İki noktası bilinen doğrunun eğimi, dikey değişimin yatay değişime oranıdır:\n\n`m = (y₂ − y₁) / (x₂ − x₁)`\n\nEğim, x bir birim arttığında y'nin ne kadar değiştiğini gösterir. Bu yüzden bir yolun yüzde eğimi ya da bir grafikteki değişim hızı gibi bağlamlarda karşına çıkar.\n\n- Eğim pozitifse doğru soldan sağa doğru yükselir; negatifse alçalır.\n- x eksenine paralel doğrunun (y = b) eğimi **0**'dır.\n- y eksenine paralel doğrunun (x = a) eğimi **tanımsızdır**.\n- Eğim açısı 45° ise m = 1, 135° ise m = −1'dir.\n\nÖrneğin A(−1, 2) ve B(3, 10) noktalarından geçen doğrunun eğimi (10 − 2) / (3 − (−1)) = 8 / 4 = 2'dir."
    },
    {
      "h": "Doğrunun denklemi; paralel ve dik doğrular",
      "body": "Eğimi m olan ve A(x₁, y₁) noktasından geçen doğrunun denklemi:\n\n`y − y₁ = m(x − x₁)`\n\nDenklem `y = mx + n` biçiminde yazıldığında m eğimi, n ise doğrunun y eksenini kestiği noktanın ordinatını verir. `ax + by + c = 0` biçimindeki doğrunun eğimi `−a / b`'dir. Eksenleri (a, 0) ve (0, b) noktalarında kesen doğrunun denklemi `x / a + y / b = 1`'dir.\n\n- **Paralel doğruların** eğimleri eşittir: m₁ = m₂.\n- **Dik doğruların** eğimleri çarpımı −1'dir: m₁ · m₂ = −1.\n\nÖrneğin y = 2x − 1 doğrusuna dik olan ve orijinden geçen doğru `y = −x / 2`'dir. İki doğrunun kesim noktası, denklemlerinin ortak çözümüdür. Bir nokta doğru üzerindeyse koordinatları denklemi sağlar.\n\n> TYT'de nasıl sorulur? Taksi ücreti, su deposunun boşalması ya da sabit hızla giden bir aracın aldığı yol gibi doğrusal modeller tablo ya da grafikle verilir. Eğim değişim hızını, y eksenini kestiği nokta başlangıç değerini gösterir."
    }
  ],
  "keyPoints": [
    "|AB| = √((x₂ − x₁)² + (y₂ − y₁)²).",
    "Orta nokta koordinatların ortalamasıdır; ağırlık merkezi üç köşenin koordinatlarının ortalamasıdır.",
    "|AP| : |PB| = m : n ise P = (n · A + m · B) / (m + n); yakın olan ucun ağırlığı büyüktür.",
    "Eğim m = (y₂ − y₁) / (x₂ − x₁) = tan α.",
    "Doğru denklemi: y − y₁ = m(x − x₁); y = mx + n'de n, y eksenini kestiği noktanın ordinatıdır.",
    "ax + by + c = 0 doğrusunun eğimi −a / b'dir.",
    "Paralel doğrularda m₁ = m₂, dik doğrularda m₁ · m₂ = −1.",
    "Yatay doğrunun eğimi 0, düşey doğrunun eğimi tanımsızdır."
  ],
  "pitfalls": [
    "Eğimi hesaplarken pay ve paydada noktaların sırasını karıştırmak.",
    "Oranda bölmede ağırlıkları ters yazmak; A'ya yakın nokta için A'nın ağırlığı büyük olmalıdır.",
    "Düşey doğrunun eğimini 0 sanmak; tanımsızdır.",
    "ax + by + c = 0 doğrusunun eğimini a / b almak; eksi işareti unutulmamalıdır."
  ],
  "examples": [
    {
      "q": "A(2, −1) ve B(6, 7) noktaları veriliyor. [AB]'nin orta noktasından geçen ve AB doğrusuna dik olan doğrunun denklemini bulunuz.",
      "a": "Orta nokta: `M = ((2 + 6) / 2, (−1 + 7) / 2) = (4, 3)`\n\nAB'nin eğimi: `(7 − (−1)) / (6 − 2) = 8 / 4 = 2`\n\nDik doğrunun eğimi m · 2 = −1 ⇒ m = −1/2.\n\n`y − 3 = −(1/2)(x − 4) ⇒ y = −x / 2 + 5 ⇒ x + 2y − 10 = 0`\n\nKontrol: M(4, 3) için 4 + 6 − 10 = 0."
    },
    {
      "q": "Bir taksinin ücreti, gidilen yolun doğrusal bir fonksiyonudur. 4 km'lik yolculuk 120 TL, 10 km'lik yolculuk 228 TL tutuyor. Taksinin açılış ücreti ve kilometre başına ücreti nedir?",
      "a": "Noktalar (4, 120) ve (10, 228) olsun. Eğim kilometre başına ücreti verir:\n\n`m = (228 − 120) / (10 − 4) = 108 / 6 = 18 TL`\n\nAçılış ücreti, doğrunun y eksenini kestiği değerdir: 120 = 18 · 4 + n ⇒ n = 48 TL.\n\nModel: `ücret = 18x + 48`"
    }
  ],
  "quiz": [
    {
      "q": "A(−2, 5) ve B(4, −3) noktaları arasındaki uzaklık kaç birimdir?",
      "choices": [
        "6",
        "7",
        "8",
        "9",
        "10"
      ],
      "answer": 4,
      "why": "|AB| = √((4 − (−2))² + (−3 − 5)²) = √(36 + 64) = 10 birim."
    },
    {
      "q": "ABCD paralelkenarının köşeleri A(1, 2), B(5, 3), C(7, 7) ve D(a, b)'dir. Buna göre a + b kaçtır?",
      "choices": [
        "9",
        "10",
        "11",
        "12",
        "13"
      ],
      "answer": 0,
      "why": "Köşegenler birbirini ortaladığından A + C = B + D: (1 + 7, 2 + 7) = (5 + a, 3 + b) ⇒ a = 3, b = 6 ve a + b = 9."
    },
    {
      "q": "2x − 3y + 6 = 0 doğrusuna paralel olan ve (3, 1) noktasından geçen doğru, y eksenini hangi ordinatlı noktada keser?",
      "choices": [
        "−3",
        "−2",
        "−3/2",
        "−1",
        "1"
      ],
      "answer": 3,
      "why": "Verilen doğrunun eğimi −a / b = −2 / (−3) = 2/3. Paralel doğru: y − 1 = (2/3)(x − 3) ⇒ y = (2/3)x − 1. y eksenini (0, −1) noktasında keser."
    },
    {
      "q": "Bir su deposundaki su miktarı, musluk açıldıktan sonra zamanla doğrusal olarak azalıyor. Musluk açıldıktan 2 saat sonra depoda 800 L, 5 saat sonra 500 L su bulunuyor. Depo, musluk açıldıktan kaç saat sonra tamamen boşalır?",
      "choices": [
        "8",
        "9",
        "10",
        "11",
        "12"
      ],
      "answer": 2,
      "why": "Eğim (500 − 800) / (5 − 2) = −100 L/saat. Başlangıçta 800 + 2 · 100 = 1000 L vardır. Depo 1000 / 100 = 10 saatte boşalır."
    },
    {
      "q": "Bir yokuşun profili, yatay uzaklık ve yükseklik metre cinsinden olmak üzere koordinat düzleminde A(0, 0) ve B(250, 20) noktalarını birleştiren doğru parçasıyla modelleniyor. Bir yolun yüzde eğimi, eğiminin 100 ile çarpımıdır. Buna göre bu yokuşun yüzde eğimi kaçtır?",
      "choices": [
        "%5",
        "%8",
        "%10",
        "%12,5",
        "%20"
      ],
      "answer": 1,
      "why": "Eğim (20 − 0) / (250 − 0) = 0,08'dir. Yüzde eğim 0,08 · 100 = %8. %12,5 seçeneği, oranı ters kurup 250 / 20 = 12,5 bulanları yakalar."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Noktanın ve Doğrunun Analitiği",
      "subtitle": "Geometriyi sayılarla çözmek",
      "say": "Merhaba! Bu derste koordinat düzleminde noktalar arasındaki uzaklığı, orta noktayı ve doğrunun denklemini öğreneceğiz. Taksi ücreti, su deposu ya da yokuş eğimi gibi günlük durumları da doğrularla modelleyeceğiz."
    },
    {
      "type": "formula",
      "title": "İki nokta arası uzaklık",
      "formula": "|AB| = √((x₂ − x₁)² + (y₂ − y₁)²)",
      "note": "Pisagor bağıntısının koordinatlardaki hâli",
      "say": "İki nokta arasındaki uzaklığı bulmak için apsisler farkının karesi ile ordinatlar farkının karesini toplar, sonucun karekökünü alırız. Bu aslında koordinat düzlemine yerleştirilmiş Pisagor bağıntısıdır; yatay ve dikey farklar dik kenarlar olur."
    },
    {
      "type": "compare",
      "title": "Orta nokta ve oranda bölme",
      "left": {
        "label": "Orta nokta",
        "items": [
          "Koordinatların ortalaması",
          "((x₁ + x₂) / 2, (y₁ + y₂) / 2)"
        ]
      },
      "right": {
        "label": "m : n oranında bölme",
        "items": [
          "Ağırlıklı ortalama",
          "P = (n · A + m · B) / (m + n)"
        ]
      },
      "say": "Orta nokta, iki ucun koordinatlarının ortalamasıdır. Doğru parçası m'ye n oranında bölünüyorsa ağırlıklı ortalama alırız. Noktaya yakın olan ucun ağırlığı daha büyüktür; bu yüzden A'nın yanına n, B'nin yanına m yazılır."
    },
    {
      "type": "formula",
      "title": "Eğim ve doğru denklemi",
      "formula": "m = (y₂ − y₁) / (x₂ − x₁)   ·   y − y₁ = m(x − x₁)",
      "note": "y = mx + n: m eğim, n y eksenini kestiği yer",
      "say": "Eğim, dikey değişimin yatay değişime oranıdır. Eğimi ve bir noktası bilinen doğrunun denklemini, y eksi y bir eşittir m çarpı x eksi x bir biçiminde yazarız. Denklem y eşittir m x artı n biçimindeyse n, doğrunun y eksenini kestiği yerdir."
    },
    {
      "type": "compare",
      "title": "Paralel ve dik doğrular",
      "left": {
        "label": "Paralel",
        "items": [
          "Eğimler eşit",
          "m₁ = m₂"
        ]
      },
      "right": {
        "label": "Dik",
        "items": [
          "Eğimler çarpımı −1",
          "m₁ · m₂ = −1"
        ]
      },
      "say": "Paralel doğruların eğimleri eşittir. Dik doğruların eğimlerinin çarpımı ise eksi birdir. Örneğin eğimi iki olan bir doğruya dik doğrunun eğimi eksi bir bölü ikidir. Yani eğimi ters çevirip işaretini değiştiririz."
    },
    {
      "type": "example",
      "title": "Taksi ücreti",
      "q": "4 km 120 TL, 10 km 228 TL. Açılış ücreti?",
      "a": "m = 108 / 6 = 18 TL/km; 120 = 18 · 4 + n ⇒ n = 48 TL",
      "say": "Altı kilometrelik fark, yüz sekiz liralık fark yaratıyor; demek ki kilometresi on sekiz lira. Dört kilometre yetmiş iki lira eder. Yüz yirmiden yetmiş ikiyi çıkarırsak açılış ücreti kırk sekiz lira çıkar."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Uzaklık: koordinatlarda Pisagor",
        "Orta nokta: ortalama",
        "Eğim: dikey değişim / yatay değişim",
        "Paralel: eşit eğim; dik: çarpım −1"
      ],
      "say": "Özetleyelim: Uzaklığı Pisagor ile, orta noktayı ortalamayla buluruz. Eğim, dikey değişimin yatay değişime oranıdır. Paralel doğruların eğimleri eşit, dik doğrularınkinin çarpımı eksi birdir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "geo-10-t6",
  "id": "geo-analitik-dogru",
  "title": "Koordinat Düzleminde Doğru: Eğim ve Konum",
  "minutes": 45,
  "level": 2,
  "freq": 2,
  "summary": "Doğrunun eğim açısını ve eğimini yorumlamayı, iki noktadan ya da bir nokta ile eğimden doğru denklemi yazmayı ve iki doğrunun paralel, çakışık, kesişen ya da dik olduğunu eğimlerle belirlemeyi öğreneceksin.",
  "goals": [
    "Dik koordinat sisteminde bir doğrunun eğim açısını belirler; eğimi dikey değişimin yatay değişime oranı ve eğim açısının tanjantı olarak hesaplar.",
    "Eğimin işaretini doğrunun yükselmesi ya da alçalmasıyla ilişkilendirir; eksenlere paralel doğruların eğimlerini yorumlar.",
    "İki noktası ya da bir noktası ve eğimi bilinen doğrunun denklemini yazar.",
    "İki doğrunun paralel, çakışık, kesişen ya da dik olduğunu eğimlerinden yararlanarak belirler.",
    "Hız–zaman, gelir–gider ve pil kullanımı gibi tabloyla verilen doğrusal durumları doğru denklemiyle modeller ve yorumlar."
  ],
  "outcomes": [
    {
      "code": "MAT.10.6.2",
      "text": "Dik koordinat sistemini doğrunun özelliklerini incelemek ve doğru ile ilgili problemleri çözebilmek için uygun bir temsil aracı olarak kullanabilme"
    }
  ],
  "sections": [
    {
      "h": "Eğim açısı ve eğim",
      "body": "Bir doğrunun x ekseninin pozitif yönüyle, saat yönünün tersine ölçülerek yaptığı açıya **eğim açısı** (α) denir; 0° ≤ α < 180°'dir. Eğim açısının tanjantı doğrunun **eğimidir** (m).\n\nDoğru üzerindeki A(x₁, y₁) ve B(x₂, y₂) noktaları arasına bir dik üçgen çizdiğini düşün: yatay kenar x'teki, düşey kenar y'deki değişimdir. Tanjant, karşı dik kenarın komşu dik kenara oranı olduğundan:\n\n`m = tan α = (y₂ − y₁) / (x₂ − x₁)   (x₁ ≠ x₂)`\n\nYani eğim **dikey değişim / yatay değişim** oranıdır; x bir birim arttığında y'nin ne kadar değiştiğini söyler. Örneğin A(−1, 2) ve B(3, 10) için m = (10 − 2) / (3 − (−1)) = 8 / 4 = 2'dir. Pay ile paydada noktaları aynı sırayla kullanman yeterlidir."
    },
    {
      "h": "Eğimin işareti ve eksenlere paralel doğrular",
      "body": "- **0° < α < 90°** ise doğru soldan sağa yükselir: x artarken y de artar. Dikey ve yatay değişim aynı işaretli olduğundan **m > 0** olur.\n- **90° < α < 180°** ise doğru alçalır: x artarken y azalır. Değişimler zıt işaretli olduğundan **m < 0** olur.\n- Örneğin α = 45° ise m = 1, α = 135° ise m = −1'dir.\n\nEksenlere paralel doğrular:\n\n- **α = 0°:** Doğru x eksenine paraleldir; denklemi `y = b` biçimindedir. Her noktasında y aynı kaldığından dikey değişim 0, yani **m = 0**'dır.\n- **α = 90°:** Doğru y eksenine paraleldir; denklemi `x = a` biçimindedir. Yatay değişim 0 olduğundan oranın paydası sıfır olur; eğim **tanımsızdır**.\n\n> Dikkat: Eğimi 0 olan doğru yataydır; eğimi tanımsız olan doğru düşeydir."
    },
    {
      "h": "Doğrunun denklemini yazmak",
      "body": "Bir noktası A(x₁, y₁) ve eğimi m bilinen doğrunun denklemi:\n\n`y − y₁ = m(x − x₁)`\n\nİki noktası biliniyorsa önce eğimi bulur, sonra noktalardan birini bu denklemde kullanırsın. Denklemi `y = mx + n` biçimine getirdiğinde m eğimi, n ise doğrunun y eksenini kestiği noktanın ordinatını verir. Denklem `ax + by + c = 0` (b ≠ 0) biçimindeyse eğim `m = −a / b`'dir.\n\nÖrneğin eğimi −2 olan ve (1, 5) noktasından geçen doğru için y − 5 = −2(x − 1) ⇒ y = −2x + 7 bulunur. Bir nokta doğru üzerindeyse koordinatları denklemi sağlar: (3, 1) için −2 · 3 + 7 = 1 olduğundan bu nokta doğrunun üzerindedir."
    },
    {
      "h": "İki doğrunun birbirine göre konumu",
      "body": "d₁: y = m₁x + n₁ ve d₂: y = m₂x + n₂ doğrularının konumunu eğimleri belirler:\n\n| Konum | Koşul | Ortak nokta |\n| --- | --- | --- |\n| Paralel (d₁ // d₂) | m₁ = m₂, n₁ ≠ n₂ | yok |\n| Çakışık | m₁ = m₂, n₁ = n₂ | sonsuz çok |\n| Kesişen | m₁ ≠ m₂ | bir tane |\n| Dik (d₁ ⊥ d₂) | m₁ · m₂ = −1 | bir tane |\n\nm₁ · m₂ = −1 kuralı **eksenlere paralel olmayan** doğrular için geçerlidir: x = a ile y = b doğruları eğim hesabı yapmadan da birbirine diktir; x = 2 ile x = 5 gibi iki düşey doğru ise paraleldir.\n\nÖrneğin y = 3x − 1 doğrusuna paralel her doğrunun eğimi 3, dik her doğrunun eğimi −1/3'tür. Kesişen iki doğrunun ortak noktası, denklemlerinin ortak çözümüyle bulunur."
    },
    {
      "h": "Bağlamda doğru: değişim hızı ve başlangıç değeri",
      "body": "Değişim hızı sabit olan her durum bir doğruyla modellenir: eğim **değişim hızını**, n **başlangıç değerini** verir.\n\n- **Hız–zaman:** t = 2 s anında hızı 14 m/s, t = 5 s anında 23 m/s olan aracın eğimi (23 − 14) / (5 − 2) = 3'tür; bu sayı fizikteki ivmedir (3 m/s²). Model: v = 3t + 8.\n- **Telefon kullanım süresi–kalan pil:** Pil azaldığı için eğim negatiftir; eğimin mutlak değeri saatlik tüketimi, n ise başlangıçtaki pil yüzdesini verir.\n- **Gelir–gider:** Tanesi 40 TL'ye satılan ürünün geliri `40x`, sabit gideri 600 TL ve birim maliyeti 20 TL olan üretimin gideri `20x + 600` olsun. 40x = 20x + 600 ⇒ x = 30: 30 üründe gelir ve gider 1.200 TL'de eşitlenir (kesişme), sonrasında kâr başlar.\n\n> TYT'de nasıl sorulur? Tablodan denklemi kurman, eğimi yorumlaman ya da iki modelin eşitlendiği değeri bulman istenir. Eğimleri eşit iki modelin farkı hiç değişmez: Bu, paralelliğin günlük hayattaki karşılığıdır."
    }
  ],
  "keyPoints": [
    "Eğim açısı α, doğrunun x ekseninin pozitif yönüyle yaptığı açıdır: 0° ≤ α < 180°.",
    "Eğim: m = tan α = (y₂ − y₁) / (x₂ − x₁), yani dikey değişim / yatay değişim.",
    "0° < α < 90° ise m > 0 (doğru yükselir); 90° < α < 180° ise m < 0 (doğru alçalır).",
    "y = b (x eksenine paralel) doğrusunun eğimi 0; x = a (y eksenine paralel) doğrusunun eğimi tanımsızdır.",
    "Noktası ve eğimi bilinen doğru: y − y₁ = m(x − x₁).",
    "y = mx + n'de m eğim, n doğrunun y eksenini kestiği noktanın ordinatıdır; ax + by + c = 0 için m = −a / b.",
    "Paralel: m₁ = m₂, n₁ ≠ n₂; çakışık: m₁ = m₂, n₁ = n₂; kesişen: m₁ ≠ m₂.",
    "Eksenlere paralel olmayan dik doğrularda m₁ · m₂ = −1; x = a ile y = b her zaman diktir.",
    "Bağlamda eğim değişim hızını (ivme, birim maliyet, saatlik pil tüketimi), n başlangıç değerini verir; iki modelin kesim noktası eşitlendikleri değerdir."
  ],
  "pitfalls": [
    "Eğimde noktaların sırasını karıştırmak: (y₂ − y₁) / (x₁ − x₂) yazarsan eğimin işareti ters çıkar.",
    "Düşey doğrunun (x = a) eğimini 0 sanmak: eğimi 0 olan doğru yataydır (y = b); düşey doğrunun eğimi tanımsızdır.",
    "ax + by + c = 0 doğrusunun eğimini a ya da −b / a sanmak; doğrusu −a / b'dir. Emin değilsen y'yi yalnız bırak.",
    "Diklikte yalnızca işaret değiştirmek: 2'ye dik eğim −2 değil −1/2'dir (hem ters çevir hem işaret değiştir).",
    "Eğimleri eşit iki doğruyu her zaman paralel saymak: n değerleri de eşitse doğrular çakışıktır.",
    "m₁ · m₂ = −1 kuralını x = a ve y = b doğrularına uygulamaya çalışmak; bu iki doğru eğim hesabı olmadan diktir."
  ],
  "examples": [
    {
      "q": "A(1, 2) ve B(3, 8) noktaları veriliyor. AB doğrusunun denklemini yaz; ardından C(2, −1) noktasından geçen ve AB'ye dik olan doğrunun denklemini bul.",
      "a": "1. AB'nin eğimi: `m = (8 − 2) / (3 − 1) = 6 / 2 = 3`\n2. A noktasıyla nokta-eğim biçimi: `y − 2 = 3(x − 1) ⇒ y = 3x − 1`\n3. Kontrol: B(3, 8) için 3 · 3 − 1 = 8, denklem sağlanır.\n4. Dik doğrunun eğimi: 3 · m = −1 ⇒ m = −1/3\n5. C noktasıyla: `y − (−1) = −(1/3)(x − 2)`. Her iki tarafı 3 ile çarp: 3y + 3 = −x + 2 ⇒ `x + 3y + 1 = 0`\n6. Kontrol: C(2, −1) için 2 + 3 · (−1) + 1 = 0, denklem sağlanır.\n\n> AB'ye paralel ve C'den geçen doğru istenseydi eğim yine 3 olurdu: y + 1 = 3(x − 2) ⇒ y = 3x − 7."
    },
    {
      "q": "Bir telefonun kalan pil yüzdesi, kullanım süresiyle doğrusal olarak azalıyor:\n\n| Kullanım süresi t (saat) | 1 | 3 | 4 |\n| --- | --- | --- | --- |\n| Kalan pil y (%) | 85 | 55 | 40 |\n\nKalan pili t'ye bağlı bir denklemle yaz ve pilin kaç saatlik kullanımda biteceğini bul.",
      "a": "1. Eğim (saatlik değişim): `m = (55 − 85) / (3 − 1) = −30 / 2 = −15`. Pil her saat 15 puan azalır. Son sütun da uyar: (40 − 55) / (4 − 3) = −15.\n2. Başlangıç değeri: 85 = −15 · 1 + n ⇒ n = 100. Telefon tam dolu pille kullanılmaya başlanmış.\n3. Model: `y = −15t + 100`\n4. Pil biterse y = 0: −15t + 100 = 0 ⇒ t = 100 / 15 = 20/3 saat.\n5. 20/3 saat = 6 saat + 2/3 saat = **6 saat 40 dakika**.\n\n> Negatif eğim azalmayı, n = 100 ise kullanım başındaki pil yüzdesini anlatır."
    },
    {
      "q": "d₁: y = 2x − 3, d₂: 4x − 2y + 6 = 0, d₃: 6x − 3y − 9 = 0 ve d₄: x + 2y = 0 doğruları veriliyor. d₁'e göre diğer doğruların konumlarını belirle.",
      "a": "1. Hepsini y = mx + n biçimine getir:\n\n- d₂: −2y = −4x − 6 ⇒ y = 2x + 3\n- d₃: −3y = −6x + 9 ⇒ y = 2x − 3\n- d₄: 2y = −x ⇒ y = −x / 2\n\n2. d₁ ile d₂: m₁ = m₂ = 2, ama n₁ = −3 ≠ n₂ = 3 ⇒ **paralel**.\n3. d₁ ile d₃: eğimler de n'ler de eşit (2 ve −3) ⇒ **çakışık**, yani aynı doğru.\n4. d₁ ile d₄: 2 · (−1/2) = −1 ⇒ **dik**.\n\n> Kontrol: d₃'ün her terimini 3'e bölersen 2x − y − 3 = 0, yani y = 2x − 3 elde edilir."
    }
  ],
  "quiz": [
    {
      "q": "Düz bir yolda hızlanan bir aracın hızı, zamanla doğrusal olarak artıyor. Ölçümler tabloda verilmiştir:\n\n| Zaman (s) | 0 | 2 | 4 | 6 |\n| --- | --- | --- | --- | --- |\n| Hız (m/s) | 5 | 11 | 17 | 23 |\n\nAraç bu şekilde hızlanmayı sürdürürse hareketin başlangıcından kaç saniye sonra hızı 32 m/s olur?",
      "choices": [
        "8",
        "9",
        "10",
        "11",
        "12"
      ],
      "answer": 1,
      "why": "Eğim = (11 − 5) / (2 − 0) = 3; hız her saniye 3 m/s artar (bu, aracın ivmesidir). t = 0'daki hız 5 m/s olduğundan v = 3t + 5. 3t + 5 = 32 ⇒ 3t = 27 ⇒ t = 9 s. Tablonun son değerinden devam etsen de 23 + 3 · 3 = 32 olur, yani 6 + 3 = 9 saniye."
    },
    {
      "q": "Bir öğrenci, telefonunun kalan şarjının kullanım süresiyle doğrusal olarak azaldığını fark ediyor ve şu ölçümleri not ediyor:\n\n| Kullanım süresi (saat) | 2 | 5 |\n| --- | --- | --- |\n| Kalan şarj (%) | 76 | 46 |\n\nBuna göre aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Kullanım süresi–kalan şarj doğrusunun eğimi 10'dur.",
        "Telefon kullanılmaya başlandığında şarj %100'dü.",
        "Şarj tam 9 saatlik kullanımın sonunda biter.",
        "8 saatlik kullanımın sonunda kalan şarj %16 olur.",
        "Eğimin negatif olması şarjın zamanla arttığını gösterir."
      ],
      "answer": 3,
      "why": "Eğim = (46 − 76) / (5 − 2) = −30 / 3 = −10; yani eğim 10 değil −10'dur. 76 = −10 · 2 + n ⇒ n = 96, başlangıç şarjı %96'dır. Model: şarj = −10t + 96. t = 8 için −80 + 96 = 16, yani %16. Şarj −10t + 96 = 0 ⇒ t = 9,6 saatte biter; 9 saatin sonunda hâlâ %6 vardır. Negatif eğim azalmayı gösterir."
    },
    {
      "q": "Bir parkın planı dik koordinat sistemine yerleştirilmiştir. Mevcut yürüyüş yolu 2x − 3y + 6 = 0 doğrusu boyunca uzanmaktadır. Belediye, çeşmenin bulunduğu A(2, 1) noktasından geçen ve mevcut yola dik olan yeni bir yol yapacaktır.\n\nYeni yolun denklemi aşağıdakilerden hangisidir?",
      "choices": [
        "3x + 2y − 8 = 0",
        "2x − 3y − 1 = 0",
        "3x − 2y − 4 = 0",
        "2x + 3y − 7 = 0",
        "3x + 2y − 4 = 0"
      ],
      "answer": 0,
      "why": "Mevcut yolun eğimi −a / b = −2 / (−3) = 2/3. Dik yolun eğimi m için (2/3) · m = −1 ⇒ m = −3/2. y − 1 = −(3/2)(x − 2) ⇒ 2y − 2 = −3x + 6 ⇒ 3x + 2y − 8 = 0. Kontrol: 3 · 2 + 2 · 1 − 8 = 0. 2x − 3y − 1 = 0 A'dan geçer ama mevcut yola paraleldir; 3x + 2y − 4 = 0 dik ama A'dan geçmez."
    },
    {
      "q": "Aşağıdaki doğru çiftlerinden hangisinde doğrular birbirine diktir?",
      "choices": [
        "y = 2x + 1 ve y = 2x − 3",
        "y = 3x ve y = −3x",
        "x = 4 ve x = −1",
        "y = x/2 + 2 ve y = 2x − 1",
        "x = 3 ve y = −2"
      ],
      "answer": 4,
      "why": "x = 3 düşey (eğim açısı 90°), y = −2 yatay (eğim açısı 0°) doğrudur; bu iki doğru eğim hesabı gerekmeden birbirine diktir. y = 2x + 1 ile y = 2x − 3 paraleldir (eğimler eşit, n'ler farklı); x = 4 ile x = −1 iki düşey doğru olduğundan paraleldir. 3 · (−3) = −9 ve (1/2) · 2 = 1 olduğundan diğer iki çift dik değil, yalnızca kesişen doğrulardır."
    },
    {
      "q": "Bir okul kulübü kermeste tanesi 25 TL'den kek satacaktır. Kulübün toplam gideri (malzeme ve stant kirası), yapılan kek sayısıyla doğrusal olarak değişmektedir:\n\n| Kek sayısı | 10 | 30 |\n| --- | --- | --- |\n| Toplam gider (TL) | 400 | 600 |\n\nYapılan keklerin hepsi satılırsa gelir ve gider doğrularının kesim noktası (kek sayısı, TL) aşağıdakilerden hangisidir?",
      "choices": [
        "(12, 300)",
        "(15, 375)",
        "(20, 500)",
        "(20, 300)",
        "(30, 750)"
      ],
      "answer": 2,
      "why": "Gider eğimi (600 − 400) / (30 − 10) = 10 TL (kek başına maliyet); 400 = 10 · 10 + n ⇒ n = 300 TL (sabit gider). Gider = 10x + 300, gelir = 25x. Kesişme: 25x = 10x + 300 ⇒ 15x = 300 ⇒ x = 20; gelir = gider = 25 · 20 = 500 TL. (15, 375) yalnızca gelir doğrusu üzerindedir; 15 kekte gider 450 TL'dir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Koordinat Düzleminde Doğru",
      "subtitle": "Eğim, denklem ve iki doğrunun konumu",
      "say": "Merhaba! Bu derste koordinat düzlemindeki bir doğrunun ne kadar dik ya da yatık olduğunu tek bir sayıyla anlatmayı öğreneceğiz; bu sayıya eğim diyoruz. Sonra eğimden yararlanarak doğrunun denklemini yazacağız. En sonunda da iki doğrunun paralel mi, dik mi yoksa kesişen mi olduğunu eğimlerine bakarak bulacağız."
    },
    {
      "type": "formula",
      "title": "Eğim",
      "formula": "m = tan α = (y₂ − y₁) / (x₂ − x₁)",
      "note": "Dikey değişim / yatay değişim (x₁ ≠ x₂)",
      "say": "Doğrunun x ekseninin pozitif yönüyle yaptığı açıya eğim açısı diyoruz. Bu açının tanjantı da doğrunun eğimidir. Pratikte iki nokta alır, y değerlerindeki farkı x değerlerindeki farka böleriz. Yani eğim, x bir birim arttığında y'nin ne kadar değiştiğini gösterir."
    },
    {
      "type": "compare",
      "title": "Eğimin işareti",
      "left": {
        "label": "Pozitif eğim",
        "items": [
          "Eğim açısı 0° ile 90° arasında",
          "Doğru soldan sağa yükselir",
          "x artınca y de artar"
        ]
      },
      "right": {
        "label": "Negatif eğim",
        "items": [
          "Eğim açısı 90° ile 180° arasında",
          "Doğru soldan sağa alçalır",
          "x artınca y azalır"
        ]
      },
      "say": "Eğim açısı dar açıysa doğru soldan sağa doğru yükselir; x artarken y de artar, bu yüzden eğim pozitif çıkar. Eğim açısı geniş açıysa doğru alçalır; x artarken y azalır ve eğim negatif olur. Örneğin kırk beş derecelik açının eğimi bir, yüz otuz beş derecelik açının eğimi eksi birdir."
    },
    {
      "type": "bullets",
      "title": "Eksenlere paralel doğrular",
      "items": [
        "y = b → yatay doğru, eğim 0",
        "x = a → düşey doğru, eğim tanımsız",
        "x = a ile y = b her zaman diktir"
      ],
      "say": "İki özel durumu iyi ayır. y eşittir b biçimindeki doğru x eksenine paraleldir ve y hiç değişmediği için eğimi sıfırdır. x eşittir a biçimindeki doğru ise y eksenine paraleldir; yatay değişim sıfır olduğundan eğim tanımsızdır. Bu iki doğru birbirine her zaman diktir."
    },
    {
      "type": "steps",
      "title": "Doğru denklemini kur",
      "items": [
        "İki noktadan eğimi bul",
        "y − y₁ = m(x − x₁) yaz",
        "y = mx + n biçimine getir",
        "Diğer noktayla kontrol et"
      ],
      "say": "Doğrunun bir noktası ve eğimi biliniyorsa nokta eğim formülünü kullanırız. İki noktası biliniyorsa önce eğimi hesaplar, sonra noktalardan birini formüle yerleştiririz. Denklemi y eşittir m x artı n biçimine getirince m eğimi, n de doğrunun y eksenini kestiği yeri verir. Son olarak diğer noktayı denklemde yerine yazıp kontrol etmeyi unutma."
    },
    {
      "type": "bullets",
      "title": "İki doğrunun konumu",
      "items": [
        "Paralel: m₁ = m₂, n₁ ≠ n₂",
        "Çakışık: m₁ = m₂, n₁ = n₂",
        "Kesişen: m₁ ≠ m₂",
        "Dik: m₁ · m₂ = −1"
      ],
      "say": "İki doğrunun eğimleri eşit, y eksenini kestikleri noktalar farklıysa doğrular paraleldir ve hiç kesişmez. Eğimler de kesişim noktaları da aynıysa doğrular çakışıktır. Eğimler farklıysa doğrular tek bir noktada kesişir. Eksenlere paralel olmayan iki doğrunun eğimlerinin çarpımı eksi bir ise doğrular birbirine diktir."
    },
    {
      "type": "example",
      "title": "Telefon pili ne zaman biter?",
      "q": "1 saatlik kullanımda pil %85, 3 saatlik kullanımda %55. Pil kaç saatte biter?",
      "a": "Eğim = (55 − 85) / (3 − 1) = −15; 85 = −15 · 1 + n ⇒ n = 100. 100 − 15t = 0 ⇒ t = 20/3 saat = 6 saat 40 dakika",
      "say": "Şimdi gerçek bir duruma bakalım. Bir saatlik kullanımda pil yüzde seksen beşe, üç saatlik kullanımda yüzde elli beşe düşüyor. İki saatte otuz puan azaldığı için eğim eksi on beştir; bir saat geri gidersek başlangıç değerinin yüz olduğunu görürüz. Pilin bitmesi için yüzü on beşe böleriz ve altı saat kırk dakika buluruz."
    },
    {
      "type": "summary",
      "title": "Özet",
      "items": [
        "Eğim = tan α = dikey değişim / yatay değişim",
        "Pozitif eğim yükselir, negatif eğim alçalır",
        "y = b → eğim 0; x = a → eğim tanımsız",
        "y − y₁ = m(x − x₁)",
        "Paralelde eğimler eşit, dikte çarpım −1"
      ],
      "say": "Özetleyelim. Eğim, eğim açısının tanjantıdır ve dikey değişimin yatay değişime oranıyla bulunur; pozitif eğimli doğru yükselir, negatif eğimli doğru alçalır. Yatay doğrunun eğimi sıfır, düşey doğrunun eğimi tanımsızdır. Paralel doğruların eğimleri eşittir, dik doğruların eğimlerinin çarpımı eksi birdir; bağlam sorularında eğimi değişim hızı olarak yorumla."
    }
  ]
});

