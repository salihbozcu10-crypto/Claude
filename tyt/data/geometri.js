/*
 * Geometri (parça: geometri)
 * Üçgende açı ve kenar, eşlik-benzerlik, dik üçgen, yardımcı elemanlar, alan,
 * çokgenler ve dörtgenler, analitik inceleme, çember ve daire, katı cisimler.
 */
TYT.unit({
  subject: "geometri",
  id: "geo-u1",
  order: 100,
  title: "Üçgende Açılar ve Kenarlar",
  grade: 9,
  maarif: "Matematik 9. sınıf, Geometrik Şekiller teması (üçgende açı–kenar bağıntıları ve üçgen eşitsizliği)"
});

TYT.unit({
  subject: "geometri",
  id: "geo-u2",
  order: 101,
  title: "Eşlik ve Benzerlik",
  grade: 9,
  maarif: "Matematik 9. sınıf, Eşlik ve Benzerlik teması (MAT.9.5: eşlik ve benzerlik koşulları; Tales, Öklid ve Pisagor teoremlerinin benzerlikle ilişkilendirilmesi)"
});

TYT.unit({
  subject: "geometri",
  id: "geo-u3",
  order: 102,
  title: "Üçgenin Yardımcı Elemanları ve Alan",
  grade: 9,
  maarif: null
});

TYT.unit({
  subject: "geometri",
  id: "geo-u4",
  order: 103,
  title: "Çokgenler ve Dörtgenler",
  grade: 10,
  maarif: null
});

TYT.unit({
  subject: "geometri",
  id: "geo-u5",
  order: 104,
  title: "Analitik İnceleme",
  grade: 10,
  maarif: "Matematik 10. sınıf, Analitik İnceleme teması (iki nokta arasındaki uzaklık, doğru parçasını belli bir oranda bölme, nokta ve doğrunun analitik incelenmesi)"
});

TYT.unit({
  subject: "geometri",
  id: "geo-u6",
  order: 105,
  title: "Çember ve Daire",
  grade: 11,
  maarif: null
});

TYT.unit({
  subject: "geometri",
  id: "geo-u7",
  order: 106,
  title: "Katı Cisimler",
  grade: 12,
  maarif: null
});

TYT.topic({
  unit: "geo-u1",
  id: "geo-dogruda-ucgende-acilar",
  title: "Doğruda ve Üçgende Açılar",
  minutes: 45,
  level: 1,
  freq: 3,
  summary: "Açı türlerini, paralel iki doğrunun bir kesenle oluşturduğu açıları, üçgenin iç ve dış açı özelliklerini ve TYT'de çok kullanılan açıortay kısa yollarını öğreneceksin.",
  goals: [
    "Açıları ölçülerine göre sınıflandırır; tümler, bütünler ve ters açıları ayırt eder.",
    "Paralel iki doğrunun bir kesenle oluşturduğu yöndeş, iç ters ve karşı durumlu açıları belirler.",
    "Üçgenin iç açılar toplamını ve dış açı özelliğini kullanarak bilinmeyen açıları hesaplar.",
    "Paralel doğrular arasındaki kırık çizgi durumlarında açı ilişkilerini yorumlar."
  ],
  sections: [
    {
      h: "Açı türleri ve açı çiftleri",
      body: "Başlangıç noktaları ortak olan iki ışının birleşimine **açı** denir. Ölçüsüne göre açılar şöyle adlandırılır:\n\n| Açı | Ölçü |\n| --- | --- |\n| Dar açı | 0° < α < 90° |\n| Dik açı | α = 90° |\n| Geniş açı | 90° < α < 180° |\n| Doğru açı | α = 180° |\n| Tam açı | α = 360° |\n\nÖlçüleri toplamı 90° olan iki açıya **tümler**, 180° olan iki açıya **bütünler** açılar denir. 40°'nin tümleri 50°, bütünleri 140°'dir. Kesişen iki doğrunun oluşturduğu karşılıklı açılara **ters açılar** denir ve ters açıların ölçüleri **eşittir**. Komşu bütünler açıların açıortayları ise birbirine diktir."
    },
    {
      h: "Paralel iki doğru ve bir kesen",
      body: "d₁ ∥ d₂ doğrularını bir kesen kestiğinde sekiz açı oluşur. Bu açılar ya birbirine eşittir ya da bütünlerdir:\n\n- **Yöndeş açılar** (aynı yöne bakan açılar) eşittir.\n- **İç ters açılar** ve **dış ters açılar** eşittir.\n- **Karşı durumlu açılar** (iki paralelin arasında, kesenin aynı tarafında kalan açılar) bütünlerdir; toplamları 180°'dir.\n\nKısacası şekilde yalnızca iki farklı ölçü vardır: x ve 180° − x. Dar görünenler birbirine, geniş görünenler birbirine eşittir. Benzer biçimde, kenarları karşılıklı olarak paralel (ya da karşılıklı olarak dik) olan iki açı ya eşittir ya da bütünlerdir.\n\nParalel iki doğru arasında kırılan bir çizgide, **bir yöne bakan açıların toplamı öteki yöne bakan açıların toplamına eşittir**. Örneğin A ∈ d₁, C ∈ d₂ ve B noktası iki doğrunun arasında, A ile C'nin sağında olsun. A'dan sağa uzanan d₁ ışını ile [AB] arasındaki açı 35°, C'den sağa uzanan d₂ ışını ile [CB] arasındaki açı 50° ise m(ABC) = 35° + 50° = 85° olur. Bunu B'den paralellere bir paralel çizip iç ters açıları kullanarak görebilirsin."
    },
    {
      h: "Üçgenin iç ve dış açıları",
      body: "Bir üçgenin **iç açılarının ölçüleri toplamı 180°**'dir. Bunu, bir köşeden karşı kenara paralel bir doğru çizip iç ters açıları kullanarak gösterebilirsin.\n\nBir iç açının bütünlerine o köşedeki **dış açı** denir. İki temel kural vardır:\n\n- Bir dış açı, **kendisine komşu olmayan iki iç açının toplamına** eşittir. ABC üçgeninde [BC] kenarı C'den D'ye uzatılırsa `m(ACD) = m(A) + m(B)` olur.\n- Bir üçgenin dış açılarının ölçüleri toplamı **360°**'dir.\n\nBu kurallardan şu sonuçlar çıkar: Bir üçgende en fazla bir dik ya da bir geniş açı bulunabilir; dik üçgende dik olmayan iki açı tümlerdir. Açılarına göre üçgenler **dar açılı**, **dik açılı** ve **geniş açılı** diye ayrılır."
    },
    {
      h: "TYT'de sık kullanılan kısa yollar",
      body: "Pek çok açı sorusu birkaç kalıba dayanır. ABC üçgeninde:\n\n- **İki iç açıortay:** B ve C iç açıortayları D'de kesişirse `m(BDC) = 90° + m(A) / 2` olur.\n- **İki dış açıortay:** B ve C dış açıortayları E'de kesişirse `m(BEC) = 90° − m(A) / 2` olur.\n- **Bir iç, bir dış açıortay:** B iç açıortayı ile C dış açıortayı F'de kesişirse `m(BFC) = m(A) / 2` olur.\n- **Kelebek (papyon) kuralı:** İki üçgen bir köşede ters açılarla birleşiyorsa, ters açıların dışında kalan iki açının toplamları eşittir.\n\nÖrneğin m(A) = 70° ise iç açıortayların kesişimindeki açı 90° + 35° = 125° olur.\n\n> TYT'de nasıl sorulur? Kırık çizgiler, katlanan kâğıtlar, raflar ya da bir parkın köşelerinde dönen bir bisikletli gibi bağlamlarda bilinmeyen açı istenir. Önce paralel doğruları ve üçgenleri belirle, sonra eşit açıları aynı harfle göster."
    }
  ],
  keyPoints: [
    "Tümler açıların toplamı 90°, bütünler açıların toplamı 180°'dir; ters açılar eşittir.",
    "Paralel iki doğru ve bir kesende yöndeş, iç ters ve dış ters açılar eşit; karşı durumlu açılar bütünlerdir.",
    "Paralel doğrular arasındaki kırık çizgide bir yöne bakan açıların toplamı öteki yöne bakanların toplamına eşittir.",
    "Üçgende iç açılar toplamı 180°, dış açılar toplamı 360°'dir.",
    "Bir dış açı, kendisine komşu olmayan iki iç açının toplamına eşittir.",
    "İki iç açıortayın kesişiminde 90° + A/2, iki dış açıortayın kesişiminde 90° − A/2 oluşur.",
    "Bir iç ve bir dış açıortayın kesişiminde A/2 oluşur."
  ],
  pitfalls: [
    "Karşı durumlu açıları eşit sanmak; onlar eşit değil, bütünlerdir.",
    "Dış açıyı komşu iç açıya eşit almak; dış açı, komşu iç açının bütünleridir.",
    "Soruda verilmeden doğruları şekle bakarak paralel kabul etmek; paralellik ancak verilirse ya da gösterilirse kullanılır.",
    "Kırık çizgi kuralında açıları paralel ışının yanlış tarafından ölçmek."
  ],
  examples: [
    {
      q: "ABC üçgeninde m(A) = 50°, m(B) = 3x + 10° ve m(C) = 2x − 5°'dir. Buna göre C köşesindeki dış açının ölçüsü kaç derecedir?",
      a: "İç açılar toplamı 180°'dir:\n\n`50 + (3x + 10) + (2x − 5) = 180 ⇒ 5x + 55 = 180 ⇒ x = 25`\n\nBuradan m(B) = 85° ve m(C) = 45° bulunur.\n\nC'deki dış açı, komşu olmayan iki iç açının toplamıdır: `50° + 85° = 135°`\n\nKontrol: 180° − 45° = 135°."
    },
    {
      q: "d₁ ∥ d₂ olsun. A noktası d₁, C noktası d₂ üzerindedir; B noktası iki doğrunun arasında ve A ile C'nin sağındadır. A'dan sağa uzanan d₁ ışını ile [AB] arasındaki açı 38°, C'den sağa uzanan d₂ ışını ile [CB] arasındaki açı 47°'dir. m(ABC) kaç derecedir?",
      a: "B noktasından d₁ ve d₂'ye paralel bir doğru çiz. Bu doğru, ABC açısını iki parçaya ayırır.\n\n- Üstteki parça, d₁ ile iç ters açı olduğu için 38°'dir.\n- Alttaki parça, d₂ ile iç ters açı olduğu için 47°'dir.\n\n`m(ABC) = 38° + 47° = 85°`"
    }
  ],
  quiz: [
    {
      q: "Bir açının bütünlerinin ölçüsü, tümlerinin ölçüsünün 4 katıdır. Bu açı kaç derecedir?",
      choices: ["30", "45", "50", "60", "75"],
      answer: 3,
      why: "Açı x olsun: 180 − x = 4(90 − x) ⇒ 180 − x = 360 − 4x ⇒ 3x = 180 ⇒ x = 60°. Kontrol: bütünleri 120°, tümleri 30° ve 120 = 4 · 30."
    },
    {
      q: "d₁ ∥ d₂ doğrularını bir kesen kesiyor. Kesenin d₁ ile oluşturduğu açılardan biri 3x + 20°, d₂ ile oluşturduğu ve bu açıyla karşı durumlu olan açı 2x + 10°'dir. Buna göre x kaçtır?",
      choices: ["20", "25", "30", "35", "40"],
      answer: 2,
      why: "Karşı durumlu açılar bütünlerdir: (3x + 20) + (2x + 10) = 180 ⇒ 5x = 150 ⇒ x = 30. Açıları eşitleseydin x = −10 gibi anlamsız bir sonuç bulurdun."
    },
    {
      q: "Bir marangoz, birbirine paralel iki raf arasına kırık bir destek çubuğu yerleştiriyor. Çubuk üst raftaki A noktasından başlıyor, iki rafın arasındaki B noktasında kırılıyor ve alt raftaki C noktasında bitiyor. B noktası, A ve C'nin sağındadır. A'dan sağa uzanan üst raf ile [AB] arasındaki açı 32°, C'den sağa uzanan alt raf ile [CB] arasındaki açı 40°'dir. Buna göre m(ABC) kaç derecedir?",
      choices: ["72", "76", "82", "90", "108"],
      answer: 0,
      why: "Paralel doğrular arasındaki kırık çizgide B'deki açı, iki paralel ışınla yapılan açıların toplamıdır: 32° + 40° = 72°. 108°, bu açının bütünleridir ve tuzak seçenektir."
    },
    {
      q: "Üçgen biçimindeki bir parkın çevresindeki yolu izleyen bir bisikletli, her köşede aynı yöne dönerek turunu tamamlıyor. İki köşedeki dönüş açıları 110° ve 125°'dir. Üçüncü köşedeki dönüş açısı kaç derecedir?",
      choices: ["95", "105", "110", "115", "125"],
      answer: 4,
      why: "Bir köşedeki dönüş açısı o köşedeki dış açıdır. Dış açılar toplamı 360° olduğundan üçüncü dönüş 360 − (110 + 125) = 125°'dir. Kontrol: iç açılar 70°, 55° ve 55°; toplam 180°."
    },
    {
      q: "ABC üçgeninde B ve C köşelerindeki iç açıortaylar D noktasında kesişiyor. m(BDC) = 128° olduğuna göre m(A) kaç derecedir?",
      choices: ["64", "76", "80", "84", "88"],
      answer: 1,
      why: "İki iç açıortayın kesişiminde m(BDC) = 90° + m(A)/2 olur. 128 = 90 + m(A)/2 ⇒ m(A)/2 = 38 ⇒ m(A) = 76°."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Doğruda ve Üçgende Açılar",
      subtitle: "Geometrinin alfabesi",
      say: "Merhaba! Bu derste açı türlerinden başlayıp paralel doğrulardaki açılara, oradan da üçgenin iç ve dış açılarına geçeceğiz. Geometri sorularının neredeyse hepsinde bu kurallar bir yerde karşına çıkar."
    },
    {
      type: "bullets",
      title: "Açı çiftleri",
      items: ["Tümler: toplam 90°", "Bütünler: toplam 180°", "Ters açılar eşittir", "Komşu bütünlerin açıortayları diktir"],
      say: "Toplamı doksan derece olan iki açıya tümler, yüz seksen derece olan iki açıya bütünler açılar deriz. Kesişen iki doğrunun karşılıklı açıları, yani ters açılar, her zaman eşittir. Komşu bütünler açıların açıortayları da birbirine diktir."
    },
    {
      type: "compare",
      title: "Paralel doğrularda açılar",
      left: { label: "Eşit olanlar", items: ["Yöndeş açılar", "İç ters açılar", "Dış ters açılar"] },
      right: { label: "Bütünler olanlar", items: ["Karşı durumlu açılar", "Toplamları 180°"] },
      say: "İki paralel doğruyu bir kesen kestiğinde yalnızca iki farklı ölçü oluşur. Yöndeş açılar ve ters açılar birbirine eşittir. Karşı durumlu açılar ise eşit değil, bütünlerdir; yani toplamları yüz seksen derecedir."
    },
    {
      type: "formula",
      title: "Dış açı kuralı",
      formula: "Dış açı = komşu olmayan iki iç açının toplamı",
      note: "İç açılar toplamı 180°, dış açılar toplamı 360°",
      say: "Üçgenin iç açılarının toplamı yüz seksen derecedir. Bir köşedeki dış açı, o köşeye komşu olmayan iki iç açının toplamına eşittir. Üç dış açının toplamı ise her zaman üç yüz altmış derecedir."
    },
    {
      type: "bullets",
      title: "Açıortay kısa yolları",
      items: ["İki iç açıortay: 90° + A/2", "İki dış açıortay: 90° − A/2", "Bir iç, bir dış açıortay: A/2"],
      say: "B ve C köşelerinin iç açıortayları kesişirse oradaki açı, doksan derece artı A açısının yarısıdır. İki dış açıortay kesişirse doksan derece eksi A'nın yarısı olur. Bir iç ve bir dış açıortay kesişirse açı, A'nın tam yarısıdır."
    },
    {
      type: "example",
      title: "Kırık çizgi",
      q: "d₁ ∥ d₂; A ∈ d₁, C ∈ d₂, B aradaki kırılma noktası. Paralellerle yapılan açılar 38° ve 47°. m(ABC) = ?",
      a: "B'den paralel çiz: 38° + 47° = 85°",
      say: "B noktasından iki doğruya paralel bir doğru çizelim. İç ters açılar sayesinde kırılma açısı iki parçaya ayrılır: bir parçası otuz sekiz, diğeri kırk yedi derece olur. Toplamda seksen beş derece buluruz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Ters, yöndeş ve iç ters açılar eşit", "Karşı durumlu açılar bütünler", "Dış açı = uzak iki iç açının toplamı", "Kırık çizgide iki yönü eşitle"],
      say: "Özetleyelim: Ters, yöndeş ve iç ters açılar eşittir, karşı durumlu açılar bütünlerdir. Dış açı, uzaktaki iki iç açının toplamıdır. Paralel doğrular arasında kırık çizgi görürsen iki yöne bakan açıları eşitle. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "geo-u1",
  id: "geo-aci-kenar-bagintilari",
  title: "Açı–Kenar Bağıntıları ve Üçgen Eşitsizliği",
  minutes: 40,
  level: 2,
  freq: 2,
  summary: "Bir üçgende büyük açının karşısında büyük kenar bulunduğunu, üçgen eşitsizliğiyle bir kenarın hangi aralıkta olabileceğini ve dar, dik, geniş açılı üçgenleri kenarlardan nasıl ayırt edeceğini öğreneceksin.",
  goals: [
    "Bir üçgende açıların ölçülerine göre kenar uzunluklarını sıralar.",
    "Üçgen eşitsizliğini kullanarak bir kenarın alabileceği değer aralığını belirler.",
    "Kenar uzunluklarından üçgenin dar, dik ya da geniş açılı olduğunu yorumlar.",
    "Tam sayı koşullu kenar sorularında olası değerleri sayar."
  ],
  sections: [
    {
      h: "Büyük açı karşısında büyük kenar",
      body: "Bir üçgende **büyük açının karşısında büyük kenar**, küçük açının karşısında küçük kenar bulunur. Kural iki yönde de geçerlidir: Kenarlar sıralanmışsa açılar da aynı sırayla sıralanır.\n\nABC üçgeninde kenarlar a = |BC|, b = |AC|, c = |AB| ile gösterilir; her kenar, adını aldığı köşenin karşısındadır.\n\n`m(A) > m(B) > m(C) ⇔ a > b > c`\n\nÖrneğin açıları 70°, 60° ve 50° olan bir üçgende en uzun kenar 70°'lik açının, en kısa kenar 50°'lik açının karşısındadır. Eşit açıların karşısındaki kenarlar da eşittir; ikizkenar üçgende taban açılarının eşit olması buradan gelir.\n\n> Dikkat: Kural sıralamayı verir, oranı vermez. Bir açı ötekinin iki katıysa karşısındaki kenar iki kat olmak zorunda değildir."
    },
    {
      h: "Üçgen eşitsizliği",
      body: "Üç doğru parçasının bir üçgen oluşturabilmesi için **her kenar, diğer iki kenarın farkından büyük, toplamından küçük** olmalıdır:\n\n`|b − c| < a < b + c`\n\nEşitlik durumunda üç nokta doğrusal olur ve üçgen oluşmaz. Uygulamada en uzun kenarın diğer iki kenarın toplamından küçük olduğunu kontrol etmek yeterlidir. Örneğin 3, 4 ve 8 uzunluklarıyla üçgen çizilemez çünkü 3 + 4 = 7 < 8'dir.\n\nKenarları 5 ve 9 olan bir üçgende üçüncü kenar x için 4 < x < 14 olur. x tam sayı ise 5, 6, …, 13 olmak üzere **9 farklı değer** alabilir. Genel olarak a < x < b aralığındaki tam sayıların sayısı b − a − 1'dir."
    },
    {
      h: "Dar, dik ya da geniş açılı mı?",
      body: "En uzun kenar a ise kareleri karşılaştırarak üçgenin türünü bulabilirsin:\n\n| Koşul | Üçgenin türü |\n| --- | --- |\n| a² < b² + c² | Dar açılı |\n| a² = b² + c² | Dik açılı |\n| a² > b² + c² | Geniş açılı |\n\nÖrneğin kenarları 5, 6 ve 8 olan üçgende 8² = 64 > 5² + 6² = 61 olduğu için en uzun kenarın karşısındaki açı geniştir.\n\nBu yöntem, bir açının 90°'den büyük mü küçük mü olduğu sorulduğunda üçgen eşitsizliğiyle birlikte kullanılır. Örneğin m(A) > 90° ise hem `a² > b² + c²` hem de `a < b + c` sağlanmalıdır. Dar açılı üçgen istendiğinde ise hangi kenarın en uzun olacağı belli değilse iki durumu da ayrı ayrı incelemelisin."
    },
    {
      h: "Birden fazla üçgenle çalışma",
      body: "Bir köşegenle ikiye ayrılmış dörtgende ortak kenar, her iki üçgende de üçgen eşitsizliğini sağlamalıdır. Bulduğun iki aralığın **kesişimini** almalısın.\n\nÖrneğin ABCD dörtgeninde |AB| = 4, |BC| = 7, |CD| = 5 ve |DA| = 9 ise [AC] köşegeni için ABC üçgeninden 3 < |AC| < 11, ACD üçgeninden 4 < |AC| < 14 bulunur. Kesişim 4 < |AC| < 11'dir.\n\nAyrıca ABC üçgeninin içindeki bir P noktası için `|PB| + |PC| < |AB| + |AC|` olur; yani içerideki bir noktadan geçen B–P–C yolu, A köşesinden dolaşan B–A–C yolundan kısadır.\n\n> TYT'de nasıl sorulur? Üç köy arasındaki yollar, bir çit ya da çubuklardan üçgen çerçeve kurma gibi bağlamlarda \"kaç farklı tam sayı değeri alabilir?\" diye sorulur. Önce her üçgen için aralığı yaz, sonra kesiştir."
    }
  ],
  keyPoints: [
    "Büyük açı karşısında büyük kenar, küçük açı karşısında küçük kenar bulunur.",
    "Eşit açıların karşısındaki kenarlar eşittir.",
    "Üçgen eşitsizliği: |b − c| < a < b + c; eşitlik olursa üçgen oluşmaz.",
    "En uzun kenar a için a² < b² + c² dar, a² = b² + c² dik, a² > b² + c² geniş açılı üçgen.",
    "Ortak kenarlı üçgenlerde bulunan aralıkların kesişimi alınır.",
    "a < x < b aralığındaki tam sayıların sayısı b − a − 1'dir."
  ],
  pitfalls: [
    "Üçgen eşitsizliğinde ≤ kullanmak; kenar, diğer ikisinin toplamına ya da farkına eşit olamaz.",
    "Açılar ile karşılarındaki kenarlar arasında oran olduğunu sanmak; kural yalnızca sıralama verir.",
    "Dörtgen sorularında yalnızca bir üçgenin aralığını kullanıp kesişimi almayı unutmak.",
    "Geniş ya da dar açılı üçgen sorusunda üçgen eşitsizliğini kontrol etmeyi unutmak."
  ],
  examples: [
    {
      q: "Kenar uzunlukları 6 cm, 8 cm ve x cm olan bir üçgende x'in karşısındaki açı geniş açıdır. x bir tam sayı olduğuna göre x kaç farklı değer alabilir?",
      a: "Geniş açı en uzun kenarın karşısındadır, bu yüzden:\n\n`x² > 6² + 8² = 100 ⇒ x > 10`\n\nÜçgen eşitsizliğinden `x < 6 + 8 = 14` olur.\n\nBirlikte 10 < x < 14 ⇒ x ∈ {11, 12, 13}. Toplam **3** değer vardır. (x = 10 olsaydı üçgen dik üçgen olurdu.)"
    },
    {
      q: "ABC üçgeninde m(A) = 50° ve m(B) = 65°'dir. Kenar uzunluklarını sıralayınız.",
      a: "Önce üçüncü açıyı bul: m(C) = 180° − 50° − 65° = 65°.\n\nB ve C açıları eşit olduğundan karşılarındaki kenarlar eşittir: b = c.\n\nA en küçük açı olduğundan karşısındaki a kenarı en kısadır:\n\n`b = c > a`"
    }
  ],
  quiz: [
    {
      q: "Kenar uzunlukları 7 cm ve 11 cm olan bir üçgenin üçüncü kenarı x cm'dir. x bir tam sayı olduğuna göre kaç farklı değer alabilir?",
      choices: ["13", "14", "15", "16", "17"],
      answer: 0,
      why: "11 − 7 < x < 11 + 7 ⇒ 4 < x < 18. Tam sayılar 5, 6, …, 17'dir; sayısı 18 − 4 − 1 = 13. Uç değerleri dâhil eden 15'i seçmek tipik bir hatadır."
    },
    {
      q: "ABC üçgeninde m(A) = 40° ve m(B) = 75°'dir. Buna göre kenar uzunlukları için aşağıdakilerden hangisi doğrudur?",
      choices: ["a > b > c", "a > c > b", "c > b > a", "b > a > c", "b > c > a"],
      answer: 4,
      why: "m(C) = 180 − 40 − 75 = 65°. Açılar m(B) > m(C) > m(A) olduğundan karşılarındaki kenarlar b > c > a sıralanır."
    },
    {
      q: "A, B ve C köyleri aynı doğru üzerinde değildir ve aralarında düz yollar vardır. A–B yolu 9 km, B–C yolu 5 km'dir. A–C yolunun uzunluğu tam sayı kilometredir ve bu yol, A–B yolundan daha uzundur. Buna göre A–C yolunun uzunluğu kaç farklı değer alabilir?",
      choices: ["1", "2", "3", "4", "5"],
      answer: 3,
      why: "Üçgen eşitsizliği: 9 − 5 < |AC| < 9 + 5 ⇒ 4 < |AC| < 14. Ayrıca |AC| > 9 olduğundan 9 < |AC| < 14 ⇒ 10, 11, 12, 13. Toplam 4 değer."
    },
    {
      q: "Bir öğrenci 3 cm, 5 cm, 7 cm ve 10 cm uzunluğundaki dört çubuktan üçünü seçerek üçgen biçiminde bir çerçeve yapmak istiyor. Kaç farklı üçgen oluşturabilir?",
      choices: ["1", "2", "3", "4", "5"],
      answer: 1,
      why: "Üçlüleri tek tek dene: (3, 5, 7): 3 + 5 = 8 > 7, olur. (3, 5, 10): 8 < 10, olmaz. (3, 7, 10): 3 + 7 = 10, eşitlik olduğu için olmaz. (5, 7, 10): 12 > 10, olur. Toplam 2 üçgen."
    },
    {
      q: "Kenar uzunlukları 4, 7 ve x birim olan bir üçgen dar açılı üçgendir. x bir tam sayı olduğuna göre x'in alabileceği değerlerin toplamı kaçtır?",
      choices: ["15", "18", "21", "24", "26"],
      answer: 2,
      why: "Üçgen eşitsizliği: 3 < x < 11. x en uzun kenarsa x² < 16 + 49 = 65 ⇒ x ≤ 8. En uzun kenar 7 ise 49 < 16 + x² ⇒ x² > 33 ⇒ x ≥ 6. Buna göre x ∈ {6, 7, 8} ve toplam 21. (x = 5 ve x = 9 geniş açılı üçgen verir.)"
    }
  ],
  video: [
    {
      type: "intro",
      title: "Açı–Kenar Bağıntıları",
      subtitle: "Sıralama ve üçgen eşitsizliği",
      say: "Merhaba! Bu derste bir üçgende açılarla kenarlar arasındaki sıralamayı ve bir kenarın hangi aralıkta olabileceğini öğreneceğiz. Kaç farklı tam sayı değeri alır sorularının hepsi bu iki kurala dayanır."
    },
    {
      type: "formula",
      title: "Sıralama kuralı",
      formula: "m(A) > m(B) > m(C) ⇔ a > b > c",
      note: "Eşit açıların karşısında eşit kenarlar bulunur",
      say: "Bir üçgende büyük açının karşısında büyük kenar, küçük açının karşısında küçük kenar bulunur. Kural iki yönlüdür: Kenarları sıralarsan açıları da aynı sırayla sıralamış olursun. Ama dikkat, bu kural oran vermez, yalnızca sıralama verir."
    },
    {
      type: "formula",
      title: "Üçgen eşitsizliği",
      formula: "|b − c| < a < b + c",
      note: "Eşitlik olursa üçgen oluşmaz",
      say: "Bir kenar, diğer iki kenarın farkından büyük, toplamından küçük olmalıdır. Toplama ya da farka eşit olursa üç nokta aynı doğru üzerine düşer ve üçgen oluşmaz."
    },
    {
      type: "compare",
      title: "Kenarlardan tür bulma",
      left: { label: "a en uzun kenar", items: ["a² < b² + c² → dar açılı", "a² = b² + c² → dik açılı", "a² > b² + c² → geniş açılı"] },
      right: { label: "Unutma", items: ["Önce en uzun kenarı belirle", "Üçgen eşitsizliğini de yaz"] },
      say: "En uzun kenarın karesini, diğer iki kenarın kareleri toplamıyla karşılaştır. Küçükse üçgen dar açılı, eşitse dik açılı, büyükse geniş açılıdır. Bu sırada üçgen eşitsizliğini kontrol etmeyi sakın unutma."
    },
    {
      type: "example",
      title: "Geniş açı sorusu",
      q: "Kenarlar 6, 8 ve x; x'in karşısındaki açı geniş. x tam sayısı kaç değer alır?",
      a: "x² > 100 ⇒ x > 10; x < 14 ⇒ x ∈ {11, 12, 13}",
      say: "Geniş açı en uzun kenarın karşısında olduğu için x karenin yüzden büyük olması gerekir, yani x ondan büyüktür. Üçgen eşitsizliğinden x on dörtten küçüktür. Böylece on bir, on iki ve on üç olmak üzere üç değer buluruz."
    },
    {
      type: "steps",
      title: "Dörtgende köşegen aralığı",
      items: ["Köşegenle iki üçgene ayır", "Her üçgen için aralığı yaz", "İki aralığın kesişimini al", "İstenen tam sayıları say"],
      say: "Bir dörtgende köşegenin alabileceği değerler sorulursa şekli iki üçgene ayır. Her üçgen için üçgen eşitsizliğini ayrı ayrı yaz. Sonra iki aralığın ortak kısmını al ve istenen tam sayıları say."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Büyük açı karşısında büyük kenar", "|b − c| < a < b + c", "a² ile b² + c²'yi karşılaştır", "Ortak kenarda kesişim al"],
      say: "Özetleyelim: Büyük açının karşısında büyük kenar vardır. Bir kenar, diğer ikisinin farkı ile toplamı arasındadır. Üçgenin türünü en uzun kenarın karesiyle bulursun. Ortak kenarlı üçgenlerde aralıkları kesiştir. Hadi mini teste!"
    }
  ]
});

TYT.topic({
  unit: "geo-u1",
  id: "geo-ikizkenar-eskenar-ucgen",
  title: "İkizkenar ve Eşkenar Üçgen",
  minutes: 40,
  level: 2,
  freq: 3,
  summary: "İkizkenar üçgende taban açılarını ve tepeden tabana inen dikmenin özelliklerini, eşkenar üçgende yükseklik, alan ve iç noktadan kenarlara uzaklık bağıntılarını öğreneceksin.",
  goals: [
    "İkizkenar üçgenin taban açılarının eşitliğini kullanarak açı hesaplar.",
    "İkizkenar üçgende tabana inen yüksekliğin aynı zamanda kenarortay ve açıortay olduğunu açıklar.",
    "Eşkenar üçgenin yüksekliğini ve alanını kenar uzunluğundan hesaplar.",
    "Eşit uzunlukları fark ederek şekillerdeki gizli ikizkenar üçgenleri belirler."
  ],
  sections: [
    {
      h: "İkizkenar üçgen",
      body: "İki kenarı eşit olan üçgene **ikizkenar üçgen** denir. ABC üçgeninde |AB| = |AC| ise eşit kenarların birleştiği A köşesine **tepe**, [BC] kenarına **taban** denir.\n\n- Eşit kenarların karşısındaki **taban açıları eşittir**: m(B) = m(C).\n- Tersi de doğrudur: Bir üçgende iki açı eşitse karşılarındaki kenarlar eşittir ve üçgen ikizkenardır.\n- Tepe açısı α ise taban açılarının her biri `(180° − α) / 2` olur.\n\nÖrneğin tepe açısı 40° olan ikizkenar üçgenin taban açıları 70°'dir. Ancak yalnızca \"bir açısı 40° olan ikizkenar üçgen\" denirse iki ihtimal vardır: 40°, 70°, 70° ya da 40°, 40°, 100°. Hangi açının tepe açısı olduğu belirtilmemişse iki durumu da düşün."
    },
    {
      h: "Tabana inen yükseklik",
      body: "İkizkenar üçgende tepe noktasından tabana çizilen dikme çok özeldir. |AB| = |AC| ve [AH] ⊥ [BC] ise [AH] aynı anda\n\n- **yükseklik**,\n- **kenarortay** (|BH| = |HC|),\n- **açıortay** (m(BAH) = m(HAC))\n\nolur. Bu doğru aynı zamanda [BC]'nin orta dikmesidir; yani ikizkenar üçgenin bir simetri ekseni vardır.\n\nBu özellik Pisagor bağıntısıyla birleşince çok kullanışlıdır. Eşit kenarları 13, tabanı 10 olan ikizkenar üçgende |BH| = 5 olur ve `h = √(13² − 5²) = 12` bulunur; alan 10 · 12 / 2 = 60 birimkaredir.\n\n> İpucu: Tabandaki herhangi bir P noktasından eşit kenarlara indirilen dikmelerin uzunlukları toplamı, B köşesinden [AC] kenarına inen yüksekliğe eşittir. Bunu ABP ve APC üçgenlerinin alanlarını toplayarak görebilirsin."
    },
    {
      h: "Eşkenar üçgen",
      body: "Üç kenarı eşit olan üçgene **eşkenar üçgen** denir. Bütün açıları **60°**'dir. Kenarı a olan eşkenar üçgende:\n\n`h = a√3 / 2`  ve  `Alan = a²√3 / 4`\n\nHer yükseklik aynı zamanda kenarortay, açıortay ve orta dikmedir. Bu yüzden ağırlık merkezi, iç teğet çemberin merkezi ve çevrel çemberin merkezi aynı noktadır. Örneğin kenarı 6 olan eşkenar üçgenin yüksekliği 3√3, alanı 9√3'tür.\n\nEşkenar üçgenin içindeki **herhangi bir** noktadan üç kenara indirilen dikmelerin uzunlukları toplamı **yüksekliğe eşittir**. Üçgeni bu noktadan üç parçaya bölüp alanları toplayınca a · (x + y + z) / 2 = a · h / 2 elde edilir."
    },
    {
      h: "Gizli ikizkenarları yakalamak",
      body: "Sorularda ikizkenar üçgen çoğu zaman açıkça söylenmez; eşit uzunluklar ya da eşit açılar seni ona götürür.\n\n- Bir noktadan çıkan iki doğru parçası eşitse (örneğin |DA| = |DC|) karşılarındaki açılar eşittir.\n- Art arda eşit uzunlukların verildiği sorularda (|AB| = |AD| = |DC| gibi) her adımda dış açı kuralını kullanarak açıları bulursun.\n- Dik üçgende hipotenüsün orta noktası üç köşeye eşit uzaklıktadır; bu da iki ikizkenar üçgen oluşturur.\n\nÖrneğin ABC üçgeninde D noktası [BC] üzerinde, |AD| = |DC| ve m(C) = 30° ise m(DAC) = 30° olur ve ADB açısı, ADC üçgeninin dış açısı olarak 60° bulunur.\n\n> TYT'de nasıl sorulur? Çatı makası, tente, trafik levhası gibi simetrik yapılar ikizkenar ve eşkenar üçgenle modellenir. Simetri eksenini çizmek çoğu zaman çözümün ilk adımıdır."
    }
  ],
  keyPoints: [
    "|AB| = |AC| ⇔ m(B) = m(C); eşit kenarların karşısındaki açılar eşittir.",
    "Tepe açısı α olan ikizkenar üçgende taban açıları (180° − α) / 2'dir.",
    "İkizkenar üçgende tabana inen yükseklik aynı zamanda kenarortay, açıortay ve orta dikmedir.",
    "Eşkenar üçgende h = a√3 / 2 ve Alan = a²√3 / 4'tür.",
    "Eşkenar üçgenin içindeki bir noktadan kenarlara inen dikmelerin toplamı yüksekliğe eşittir.",
    "İkizkenar üçgenin tabanındaki bir noktadan eşit kenarlara inen dikmelerin toplamı, eşit kenara ait yüksekliğe eşittir."
  ],
  pitfalls: [
    "Bir açısı verilen ikizkenar üçgende o açıyı hemen tepe açısı sanmak; taban açısı da olabilir.",
    "Eşkenar üçgenin yüksekliğini a√3 ya da a/2 almak; doğrusu a√3 / 2'dir.",
    "Tabana inen yüksekliğin kenarortay olduğunu çeşitkenar üçgende de kullanmak; bu yalnızca eşit kenarların arasındaki köşeden inen yükseklik için doğrudur."
  ],
  examples: [
    {
      q: "ABC üçgeninde D noktası [BC] üzerindedir. |AB| = |AD| = |DC| ve m(C) = 35° olduğuna göre m(BAD) kaç derecedir?",
      a: "|AD| = |DC| olduğundan ADC ikizkenar üçgendir: m(DAC) = m(C) = 35°.\n\nADB açısı, ADC üçgeninin dış açısıdır: `m(ADB) = 35° + 35° = 70°`\n\n|AB| = |AD| olduğundan ABD ikizkenar üçgendir: m(ABD) = m(ADB) = 70°.\n\nABD üçgeninde: `m(BAD) = 180° − 70° − 70° = 40°`"
    },
    {
      q: "Kenarı 8 cm olan eşkenar üçgen biçimindeki bir trafik levhasının içindeki bir P noktasından üç kenara olan uzaklıkların toplamı kaç cm'dir?",
      a: "Eşkenar üçgenin içindeki her nokta için kenarlara olan uzaklıkların toplamı yüksekliğe eşittir.\n\n`h = 8√3 / 2 = 4√3 cm`\n\nP noktası levhanın neresinde olursa olsun toplam **4√3 cm**'dir."
    }
  ],
  quiz: [
    {
      q: "İkizkenar bir üçgenin bir açısı 50°'dir. Bu üçgenin en büyük açısı aşağıdakilerden hangisi olabilir?",
      choices: ["50°", "60°", "65°", "70°", "75°"],
      answer: 2,
      why: "50° tepe açısıysa açılar 50°, 65°, 65° olur ve en büyük açı 65°'dir. 50° taban açısıysa açılar 50°, 50°, 80° olur ve en büyük açı 80°'dir. Seçeneklerde yalnızca 65° bulunur."
    },
    {
      q: "Bir eşkenar üçgenin yüksekliği 6√3 cm'dir. Bu üçgenin çevresi kaç cm'dir?",
      choices: ["36", "40", "42", "48", "54"],
      answer: 0,
      why: "h = a√3 / 2 = 6√3 ⇒ a = 12 cm. Çevre 3 · 12 = 36 cm."
    },
    {
      q: "Bir çatı makası ikizkenar üçgen biçimindedir. Eğimli iki kirişin her biri 6,5 m, yatay kiriş 12 m uzunluğundadır. Tepe noktasından yatay kirişe dik bir direk konulacaktır. Direğin boyu kaç metredir?",
      choices: ["1,5", "2", "2,25", "2,4", "2,5"],
      answer: 4,
      why: "Tepeden inen dikme yatay kirişi ortalar: her parça 6 m. Pisagor: h² = 6,5² − 6² = 42,25 − 36 = 6,25 ⇒ h = 2,5 m."
    },
    {
      q: "ABC üçgeninde |AB| = |AC|'dir. D noktası [AC] üzerindedir ve |BD| = |BC|'dir. m(A) = 36° olduğuna göre m(ABD) kaç derecedir?",
      choices: ["30", "36", "40", "42", "48"],
      answer: 1,
      why: "m(B) = m(C) = (180 − 36) / 2 = 72°. |BD| = |BC| ⇒ m(BDC) = m(C) = 72° ⇒ m(DBC) = 180 − 144 = 36°. Buradan m(ABD) = 72 − 36 = 36°."
    },
    {
      q: "Eşkenar üçgen biçimindeki bir bahçenin içinde bir kuyu bulunuyor. Kuyudan bahçenin üç kenarına çekilen dik boruların uzunlukları 2 m, 3 m ve 4 m'dir. Buna göre bahçenin bir kenarı kaç metredir?",
      choices: ["3√3", "4√3", "5√3", "6√3", "9"],
      answer: 3,
      why: "İç noktadan kenarlara uzaklıkların toplamı yüksekliğe eşittir: h = 2 + 3 + 4 = 9 m. a√3 / 2 = 9 ⇒ a = 18 / √3 = 6√3 m."
    }
  ],
  video: [
    {
      type: "intro",
      title: "İkizkenar ve Eşkenar Üçgen",
      subtitle: "Simetrinin gücü",
      say: "Merhaba! Bu derste iki kenarı eşit olan ikizkenar üçgeni ve üç kenarı eşit olan eşkenar üçgeni inceleyeceğiz. Bu üçgenlerin simetrisi, pek çok soruyu birkaç adımda çözmeni sağlar."
    },
    {
      type: "bullets",
      title: "İkizkenar üçgen",
      items: ["Eşit kenarların karşısında eşit açılar", "Taban açısı = (180° − tepe açısı) / 2", "Tepeden inen dikme tabanı ortalar", "Bu dikme açıortaydır da"],
      say: "İkizkenar üçgende eşit kenarların karşısındaki taban açıları eşittir. Tepe açısını yüz seksenden çıkarıp ikiye bölersen bir taban açısını bulursun. Tepeden tabana indirilen dikme hem tabanı ortalar hem de tepe açısını ikiye böler."
    },
    {
      type: "formula",
      title: "Eşkenar üçgen",
      formula: "h = a√3 / 2   ·   Alan = a²√3 / 4",
      note: "Bütün açılar 60°",
      say: "Kenarı a olan eşkenar üçgenin yüksekliği, a çarpı kök üç bölü ikidir. Alanı ise a kare çarpı kök üç bölü dörttür. Bütün açıları altmış derece olduğu için yükseklik onu iki tane otuz altmış doksan üçgenine ayırır."
    },
    {
      type: "compare",
      title: "Uzaklık toplamı kuralları",
      left: { label: "Eşkenar üçgen", items: ["İç noktadan üç kenara", "Uzaklıklar toplamı = h"] },
      right: { label: "İkizkenar üçgen", items: ["Tabandaki noktadan eşit kenarlara", "Toplam = eşit kenara ait yükseklik"] },
      say: "Eşkenar üçgenin içindeki herhangi bir noktadan üç kenara olan uzaklıkların toplamı yüksekliğe eşittir. İkizkenar üçgende ise tabandaki bir noktadan eşit kenarlara olan uzaklıkların toplamı, eşit kenara ait yüksekliğe eşittir. İkisi de alan toplamından gelir."
    },
    {
      type: "example",
      title: "Gizli ikizkenarlar",
      q: "|AB| = |AD| = |DC|, D ∈ [BC], m(C) = 35°. m(BAD) = ?",
      a: "m(DAC) = 35°, m(ADB) = 70°, m(ABD) = 70°, m(BAD) = 40°",
      say: "A D ile D C eşit olduğu için D A C açısı da otuz beş derecedir. A D B açısı dış açı olarak yetmiş derece olur. A B ile A D eşit olduğu için B açısı da yetmiş derecedir. Geriye kırk derece kalır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Eşit kenar ↔ eşit açı", "Tepeden inen dikme: yükseklik, kenarortay, açıortay", "h = a√3 / 2, Alan = a²√3 / 4", "Bir açı verilirse iki durumu dene"],
      say: "Özetleyelim: Eşit kenarların karşısında eşit açılar vardır. İkizkenar üçgende tepeden inen dikme üç görevi birden yapar. Eşkenar üçgenin yüksekliğini ve alanını ezbere bil. Bir açı verilen ikizkenar üçgende iki durumu da düşün. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "geo-u2",
  id: "geo-eslik-benzerlik",
  title: "Üçgenlerde Eşlik ve Benzerlik",
  minutes: 55,
  level: 2,
  freq: 3,
  summary: "Üçgenlerin hangi koşullarda eş ya da benzer olduğunu, benzerlik oranının kenarlara, çevrelere ve alanlara nasıl yansıdığını, temel orantı teoremini ve Tales teoremini öğreneceksin.",
  goals: [
    "Üçgenlerde eşlik koşullarını (KAK, AKA, KKK) kullanarak eş parçaları belirler.",
    "Benzerlik koşullarını tanır ve benzer üçgenlerde karşılıklı kenarları doğru eşleştirir.",
    "Benzerlik oranından çevreler ve alanlar oranını hesaplar.",
    "Temel orantı teoremini ve Tales teoremini gölge, ayna ve harita bağlamlarında uygular."
  ],
  sections: [
    {
      h: "Eşlik",
      body: "Karşılıklı bütün kenarları ve açıları eşit olan üçgenlere **eş üçgenler** denir ve ABC ≅ DEF biçiminde gösterilir. Harflerin sırası önemlidir: A ile D, B ile E, C ile F eşleşir.\n\nEşliği göstermek için altı eşitliğin hepsine gerek yoktur; şu koşullardan biri yeter:\n\n- **KAK:** İki kenar ve bunların arasındaki açı eşit.\n- **AKA:** İki açı ve bunların arasındaki kenar eşit.\n- **KKK:** Üç kenar eşit.\n\nİki açı eşitse üçüncü açı da eşit olacağından, iki açı ve karşılıklı herhangi bir kenarın eşitliği de yeterlidir.\n\n> Dikkat: **AAA bir eşlik koşulu değildir**; açıları aynı olan üçgenler farklı büyüklükte olabilir. İki kenar ve bunların arasında olmayan bir açının eşitliği de genel olarak eşlik için yetmez.\n\nYansıma, öteleme ve dönme dönüşümleri şeklin biçimini ve boyutunu korur; bu yüzden bir üçgenin bu dönüşümlerle elde edilen görüntüsü kendisine eştir."
    },
    {
      h: "Benzerlik ve benzerlik koşulları",
      body: "Karşılıklı açıları eşit, karşılıklı kenarları orantılı olan üçgenlere **benzer üçgenler** denir: ABC ∼ DEF. Karşılıklı kenarların oranına **benzerlik oranı** (k) denir.\n\n`|AB| / |DE| = |BC| / |EF| = |AC| / |DF| = k`\n\nBenzerlik koşulları:\n\n- **AA:** İki açı eşit (üçüncü açı kendiliğinden eşit olur).\n- **KAK:** İki kenar orantılı ve bu kenarların arasındaki açılar eşit.\n- **KKK:** Üç kenar orantılı.\n\nBenzerlik oranı k ise **çevreler oranı da k** olur; karşılıklı yükseklikler, kenarortaylar ve açıortaylar da aynı oranı korur. **Alanlar oranı ise k²**'dir. Örneğin benzerlik oranı 2/3 olan iki üçgenin alanları oranı 4/9 olur.\n\n> İpucu: Benzer üçgenleri yazarken eşit açıları aynı sıraya koy. Böylece karşılıklı kenarlar kendiliğinden eşleşir."
    },
    {
      h: "Temel orantı teoremi",
      body: "ABC üçgeninde D ∈ [AB], E ∈ [AC] ve **DE ∥ BC** olsun. Yöndeş açılar eşit olduğundan ADE ∼ ABC olur (AA) ve\n\n`|AD| / |AB| = |AE| / |AC| = |DE| / |BC|`\n\nyazılır. Bu bağıntıdan `|AD| / |DB| = |AE| / |EC|` sonucu da çıkar; yani kenarlardan birine paralel olan doğru, kestiği iki kenarı **aynı oranda böler**.\n\n> Dikkat: |DE| / |BC| oranında paydaya |DB| değil |AB| gelir. |AD| = 2 ve |DB| = 3 ise |DE| / |BC| = 2/5 olur, 2/3 değil.\n\nD ve E kenarların orta noktalarıysa DE ∥ BC ve |DE| = |BC| / 2 olur; bu doğru parçasına **orta taban** denir.\n\nBenzerlik \"kelebek\" biçiminde de karşına çıkar: [AB] ile [CD] doğru parçaları E noktasında kesişiyor ve AC ∥ BD ise EAC ∼ EBD olur."
    },
    {
      h: "Tales teoremi ve ölçek",
      body: "Paralel üç ya da daha çok doğruyu iki kesen kestiğinde, kesenler üzerinde oluşan parçalar **orantılıdır**. d₁ ∥ d₂ ∥ d₃ doğrularını birinci kesen A, B, C noktalarında, ikinci kesen D, E, F noktalarında keserse:\n\n`|AB| / |BC| = |DE| / |EF|`\n\nBu orantının günlük hayattaki en bilinen uygulaması **gölge yöntemidir**. Güneş ışınları paralel geldiği için aynı anda ölçülen boylar ile gölgeler orantılıdır. Boyu 1,8 m olan bir öğrencinin gölgesi 1,2 m iken bir ağacın gölgesi 8 m ise ağacın boyu `1,8 · 8 / 1,2 = 12 m` olur.\n\nHaritalar, maketler ve fotoğraf büyütme de benzerliğe dayanır. Ölçeği 1 : 50.000 olan haritada 4 cm, gerçekte 200.000 cm yani 2 km'dir. Alanlar ise ölçeğin karesiyle büyür.\n\n> TYT'de nasıl sorulur? Gölge, ayna, merdiven ya da harita bağlamında benzer üçgenleri sen bulursun. Eşit açıları işaretle, sonra karşılıklı kenarları aynı sırayla oranla."
    }
  ],
  keyPoints: [
    "Eşlik koşulları: KAK, AKA, KKK; AAA bir eşlik koşulu değildir.",
    "Benzerlik koşulları: AA, KAK (orantılı iki kenar ve eşit ara açı), KKK (orantılı üç kenar).",
    "Benzerlik oranı k ise çevreler ve karşılıklı tüm uzunluklar oranı k, alanlar oranı k²'dir.",
    "DE ∥ BC ise |AD| / |AB| = |AE| / |AC| = |DE| / |BC|.",
    "Paralel doğru, kestiği kenarları aynı oranda böler: |AD| / |DB| = |AE| / |EC|.",
    "Orta taban, üçüncü kenara paraleldir ve onun yarısıdır.",
    "Tales: Paralel doğrular, kesenleri orantılı parçalara ayırır."
  ],
  pitfalls: [
    "|DE| / |BC| oranında |AD| / |DB| kullanmak; doğrusu |AD| / |AB|'dir.",
    "Benzer üçgenlerde kenarları eşit açıların sırasına dikkat etmeden eşleştirmek.",
    "Alanlar oranını benzerlik oranına eşit almak; alanlar oranı k²'dir.",
    "Açıları aynı diye üçgenleri eş saymak; açıların eşitliği yalnızca benzerlik verir."
  ],
  examples: [
    {
      q: "ABC üçgeninde D ∈ [AB], E ∈ [AC] ve DE ∥ BC'dir. |AD| = 4 cm, |DB| = 6 cm ve |BC| = 15 cm'dir. ADE üçgeninin alanı 12 cm² olduğuna göre |DE| kaç cm, DBCE dörtgeninin alanı kaç cm²'dir?",
      a: "Benzerlik oranı: `k = |AD| / |AB| = 4 / 10 = 2/5`\n\n`|DE| = 15 · 2/5 = 6 cm`\n\nAlanlar oranı k² = 4/25 olduğundan `A(ABC) = 12 · 25/4 = 75 cm²`.\n\nDBCE dörtgeni, büyük üçgenden küçük üçgen çıkarılınca kalan bölgedir: `75 − 12 = 63 cm²`"
    },
    {
      q: "Gözü yerden 1,5 m yükseklikte olan bir öğrenci, yerdeki küçük bir aynada bir binanın tepesini görüyor. Öğrencinin aynaya uzaklığı 2 m, aynanın binaya uzaklığı 24 m'dir. Gelme açısı yansıma açısına eşit olduğuna göre binanın yüksekliği kaç metredir?",
      a: "Öğrenci ile bina zemine diktir ve ışının zeminle yaptığı açılar aynanın iki yanında eşittir. Bu yüzden öğrencinin oluşturduğu dik üçgen ile binanın oluşturduğu dik üçgen benzerdir (AA).\n\n`1,5 / 2 = h / 24 ⇒ h = 24 · 1,5 / 2 = 18 m`"
    }
  ],
  quiz: [
    {
      q: "Benzerlik oranı 3/5 olan iki üçgenden küçüğünün alanı 18 cm²'dir. Büyük üçgenin alanı kaç cm²'dir?",
      choices: ["30", "36", "42", "45", "50"],
      answer: 4,
      why: "Alanlar oranı benzerlik oranının karesidir: 9/25. 18 / A = 9/25 ⇒ A = 18 · 25 / 9 = 50 cm². 30 cm² bulan, alanlar oranını 3/5 almıştır."
    },
    {
      q: "Güneşli bir günde aynı saatte boyu 1,6 m olan bir öğrencinin gölgesi 2 m, bir bayrak direğinin gölgesi 15 m olarak ölçülüyor. Bayrak direğinin boyu kaç metredir?",
      choices: ["9,6", "10", "10,5", "12", "18,75"],
      answer: 3,
      why: "Işınlar paralel olduğu için boy ile gölge orantılıdır: 1,6 / 2 = h / 15 ⇒ h = 12 m. 18,75 m, oranı ters kuranların bulduğu değerdir."
    },
    {
      q: "ABC üçgeninde D ∈ [AB], E ∈ [AC] ve DE ∥ BC'dir. |AE| = 6 cm, |EC| = 3 cm ve |DB| = 2 cm olduğuna göre |AD| kaç cm'dir?",
      choices: ["3", "4", "5", "6", "9"],
      answer: 1,
      why: "Paralel doğru kenarları aynı oranda böler: |AD| / |DB| = |AE| / |EC| ⇒ |AD| / 2 = 6 / 3 ⇒ |AD| = 4 cm."
    },
    {
      q: "Ölçeği 1 : 20.000 olan bir haritada dikdörtgen biçimindeki bir parkın boyutları 3 cm ve 2 cm'dir. Parkın gerçek alanı kaç m²'dir?",
      choices: ["2400", "24.000", "240.000", "480.000", "2.400.000"],
      answer: 2,
      why: "3 cm → 60.000 cm = 600 m; 2 cm → 40.000 cm = 400 m. Gerçek alan 600 · 400 = 240.000 m². Alanlar ölçeğin karesiyle büyüdüğü için yalnızca haritadaki alanı 20.000 ile çarpmak yanlış sonuç verir."
    },
    {
      q: "Aşağıdakilerden hangisi iki üçgenin eş olduğunu göstermek için tek başına yeterli değildir?",
      choices: ["Karşılıklı üç açının eşit olması", "Karşılıklı üç kenarın eşit olması", "İki kenar ile bunların arasındaki açının eşit olması", "İki açı ile bunların arasındaki kenarın eşit olması", "İki açı ile bunlardan birinin karşısındaki kenarın eşit olması"],
      answer: 0,
      why: "Açıları eşit olan üçgenler yalnızca benzerdir; boyutları farklı olabilir. Diğerleri KKK, KAK, AKA koşullarıdır; son seçenekte üçüncü açı da eşit olacağından AKA'ya dönüşür."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Eşlik ve Benzerlik",
      subtitle: "Aynı biçim, farklı boyut",
      say: "Merhaba! Bu derste iki üçgenin ne zaman tıpatıp aynı, ne zaman yalnızca aynı biçimde olduğunu öğreneceğiz. Gölge, ayna ve harita sorularının hepsi benzerlik fikrine dayanır."
    },
    {
      type: "compare",
      title: "Koşullar",
      left: { label: "Eşlik", items: ["KAK", "AKA", "KKK", "AAA yetmez"] },
      right: { label: "Benzerlik", items: ["AA", "KAK (orantılı kenarlar)", "KKK (orantılı kenarlar)"] },
      say: "Eşlik için iki kenar ve aradaki açı, iki açı ve aradaki kenar ya da üç kenarın eşitliği yeterlidir. Açıların eşit olması tek başına eşlik vermez. Benzerlik içinse iki açının eşit olması yeter; kenarlarda ise eşitlik yerine orantı aranır."
    },
    {
      type: "formula",
      title: "Benzerlik oranı",
      formula: "Uzunluklar oranı = k   ·   Alanlar oranı = k²",
      note: "Çevre, yükseklik ve kenarortay da k oranında",
      say: "Benzerlik oranı k ise kenarlar, çevreler, yükseklikler ve kenarortaylar hep k oranındadır. Alanlar ise k karenin oranındadır. Yani kenarlar iki katına çıkınca alan dört katına çıkar."
    },
    {
      type: "formula",
      title: "Temel orantı teoremi",
      formula: "DE ∥ BC ⇒ |AD| / |AB| = |AE| / |AC| = |DE| / |BC|",
      note: "Paydada parçanın değil, kenarın tamamı olmalı",
      say: "Üçgenin bir kenarına paralel çizilen doğru, küçük bir benzer üçgen oluşturur. A D bölü A B, A E bölü A C ve D E bölü B C oranları eşittir. Paydaya parçayı değil, kenarın tamamını yazmayı unutma."
    },
    {
      type: "example",
      title: "Gölge yöntemi",
      q: "1,6 m boyundaki öğrencinin gölgesi 2 m, direğin gölgesi 15 m. Direk kaç m?",
      a: "1,6 / 2 = h / 15 ⇒ h = 12 m",
      say: "Güneş ışınları paralel geldiği için boy ile gölge orantılıdır. Bir virgül altıyı ikiye bölersek sıfır virgül sekiz buluruz. Bunu on beşle çarparsak direğin boyu on iki metre çıkar."
    },
    {
      type: "bullets",
      title: "Tales ve ölçek",
      items: ["Paralel doğrular kesenleri orantılı böler", "Haritada uzunluk ölçekle, alan ölçeğin karesiyle", "Orta taban, karşı kenarın yarısı"],
      say: "Tales teoremine göre paralel doğrular, onları kesen doğruları orantılı parçalara ayırır. Haritalarda uzunluklar ölçekle, alanlar ise ölçeğin karesiyle büyür. Kenarların orta noktalarını birleştiren orta taban da karşı kenarın yarısıdır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Eşlik: KAK, AKA, KKK", "Benzerlik: AA yeterli", "Alanlar oranı = k²", "Paralel doğru kenarları aynı oranda böler"],
      say: "Özetleyelim: Eşlik için kenar açı kenar, açı kenar açı ya da kenar kenar kenar koşulu gerekir. Benzerlik için iki açının eşitliği yeter. Benzerlik oranı k ise alanlar oranı k karedir. Paralel bir doğru kenarları aynı oranda böler. Şimdi mini testte kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "geo-u2",
  id: "geo-dik-ucgen",
  title: "Dik Üçgen: Pisagor ve Öklid Bağıntıları",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Pisagor bağıntısını, sık kullanılan özel dik üçgenleri (3-4-5, 5-12-13, 30-60-90, 45-45-90) ve hipotenüse inen yükseklikle oluşan Öklid bağıntılarını öğreneceksin.",
  goals: [
    "Pisagor bağıntısıyla dik üçgende eksik kenarı hesaplar.",
    "Pisagor üçlülerini ve katlarını tanıyarak işlem yükünü azaltır.",
    "30-60-90 ve 45-45-90 üçgenlerinde kenar oranlarını kullanır.",
    "Öklid bağıntılarını benzerlikle ilişkilendirerek uygular."
  ],
  sections: [
    {
      h: "Pisagor bağıntısı",
      body: "Bir açısı 90° olan üçgene **dik üçgen** denir. Dik açının karşısındaki en uzun kenar **hipotenüs**, diğer ikisi **dik kenarlardır**. Dik kenarlar a ve b, hipotenüs c ise:\n\n`a² + b² = c²`\n\nBağıntının tersi de doğrudur: Kenarları a² + b² = c² eşitliğini sağlayan üçgen dik üçgendir. Örneğin dik kenarları 6 ve 8 olan üçgenin hipotenüsü `√(36 + 64) = 10`'dur; hipotenüsü 17, bir dik kenarı 8 olan dik üçgenin diğer dik kenarı `√(289 − 64) = 15`'tir.\n\n> Dikkat: Pisagor bağıntısı yalnızca dik üçgende geçerlidir ve eşitliğin tek başına kalan tarafında her zaman hipotenüsün karesi bulunur. Önce dik açıyı bul, hipotenüsü onun karşısına yerleştir."
    },
    {
      h: "Pisagor üçlüleri",
      body: "Kenarları tam sayı olan dik üçgenler sorularda çok sık kullanılır. En önemlileri ve katları:\n\n| Üçlü | Bazı katları |\n| --- | --- |\n| 3-4-5 | 6-8-10, 9-12-15, 12-16-20 |\n| 5-12-13 | 10-24-26 |\n| 8-15-17 | 16-30-34 |\n| 7-24-25 | 14-48-50 |\n\nKenarlardan ikisi bir üçlünün katına uyuyorsa üçüncüyü hesap yapmadan bulursun. Dik kenarları 15 ve 20 olan üçgen 3-4-5 üçgeninin 5 katıdır; hipotenüsü 25'tir.\n\n> İpucu: Kenarların ortak çarpanı varsa önce sadeleştir, üçlüyü tanı, sonra geri çarp. Ondalıklı kenarlar da çoğu zaman bir üçlünün katıdır: 1,5-2-2,5 üçgeni 3-4-5'in yarısıdır."
    },
    {
      h: "30-60-90 ve 45-45-90 üçgenleri",
      body: "Açıları özel olan iki dik üçgenin kenar oranlarını ezbere bilmelisin:\n\n- **30-60-90 üçgeni:** Kenarlar `a : a√3 : 2a` oranındadır. 30°'nin karşısındaki kenar hipotenüsün **yarısıdır**; 60°'nin karşısındaki kenar ise bunun √3 katıdır. Bu üçgen, eşkenar üçgenin bir yüksekliğiyle ikiye bölünmesinden oluşur.\n- **45-45-90 üçgeni:** İkizkenar dik üçgendir; kenarlar `a : a : a√2` oranındadır. Karenin köşegeninin kenarın √2 katı olması bu yüzdendir.\n\nÖrneğin hipotenüsü 10 olan 30-60-90 üçgeninde kısa dik kenar 5, uzun dik kenar 5√3'tür. Dik kenarı 7 olan ikizkenar dik üçgenin hipotenüsü 7√2'dir.\n\nDar açıları 15° ve 75° olan dik üçgende hipotenüse ait yükseklik hipotenüsün dörtte biridir; bu ayrıntı da zaman zaman sorulur."
    },
    {
      h: "Öklid bağıntıları",
      body: "ABC üçgeninde m(A) = 90° olsun ve A'dan hipotenüse [AH] yüksekliği çizilsin. |BH| = p, |HC| = k ve |AH| = h diyelim. Oluşan ABC, HBA ve HAC üçgenleri **birbirine benzerdir** (AA). Bu benzerliklerden Öklid bağıntıları çıkar:\n\n- `h² = p · k`\n- `|AB|² = p · (p + k) = |BH| · |BC|`\n- `|AC|² = k · (p + k) = |HC| · |BC|`\n- `|AB| · |AC| = |BC| · h` (alanın iki farklı yazılışı)\n\nÖrneğin |BH| = 4 ve |HC| = 9 ise h² = 36, yani h = 6 olur; |AB|² = 4 · 13 = 52'dir.\n\n> İpucu: Formülü unutursan benzer üçgenlerin karşılıklı kenarlarını oranlayarak bağıntıyı yeniden üretebilirsin.\n\nBağlam sorularında duvara dayanan merdiven, rampa, televizyon ekranının köşegeni ya da bir uçurtmanın ipi dik üçgenle modellenir."
    }
  ],
  keyPoints: [
    "Pisagor: Dik kenarlar a, b ve hipotenüs c için a² + b² = c².",
    "Pisagor üçlüleri: 3-4-5, 5-12-13, 8-15-17, 7-24-25 ve katları.",
    "30-60-90 üçgeni: a : a√3 : 2a; 30°'nin karşısındaki kenar hipotenüsün yarısıdır.",
    "45-45-90 üçgeni: a : a : a√2.",
    "Öklid: h² = p · k, |AB|² = p · |BC|, |AC|² = k · |BC|.",
    "Dik üçgende |AB| · |AC| = |BC| · h."
  ],
  pitfalls: [
    "Hipotenüsü yanlış kenar seçip bir dik kenarın karesini toplamın sonucu olarak yazmak.",
    "30-60-90 üçgeninde √3 katını yanlış kenara vermek; √3 katı 60°'nin karşısındaki kenardır.",
    "Öklid'de |AB|² = p · k gibi yanlış eşleştirme yapmak; p · k yüksekliğin karesini verir.",
    "Kenarları sadeleştirmeden uzun karekök hesabına girişmek."
  ],
  examples: [
    {
      q: "ABC üçgeninde m(A) = 90°, [AH] ⊥ [BC], H ∈ [BC], |BH| = 9 cm ve |HC| = 16 cm'dir. |AH|, |AB| ve |AC| kaç cm'dir?",
      a: "|BC| = 9 + 16 = 25 cm.\n\n`|AH|² = 9 · 16 = 144 ⇒ |AH| = 12`\n\n`|AB|² = 9 · 25 = 225 ⇒ |AB| = 15`\n\n`|AC|² = 16 · 25 = 400 ⇒ |AC| = 20`\n\nKontrol: 15-20-25, 3-4-5 üçgeninin 5 katıdır ve 15 · 20 = 25 · 12 = 300."
    },
    {
      q: "6,5 m uzunluğundaki bir merdiven, alt ucu duvardan 2,5 m uzakta olacak biçimde dik bir duvara dayanmıştır. Merdivenin alt ucu duvardan 1,4 m daha uzaklaştırılırsa üst ucu kaç metre aşağı kayar?",
      a: "Başlangıçta üst ucun yüksekliği: `√(6,5² − 2,5²) = √(42,25 − 6,25) = √36 = 6 m`\n\nYeni durumda alt uç duvardan 2,5 + 1,4 = 3,9 m uzaktadır:\n\n`√(6,5² − 3,9²) = √(42,25 − 15,21) = √27,04 = 5,2 m`\n\nÜst uç 6 − 5,2 = **0,8 m** aşağı kayar. (3,9-5,2-6,5 üçgeni, 3-4-5 üçgeninin 1,3 katıdır.)"
    }
  ],
  quiz: [
    {
      q: "Dik kenarları 9 cm ve 12 cm olan bir dik üçgende hipotenüse ait yükseklik kaç cm'dir?",
      choices: ["6", "7,2", "7,5", "8", "8,4"],
      answer: 1,
      why: "Hipotenüs 15 cm'dir (3-4-5'in 3 katı). Alanın iki yazılışından 9 · 12 = 15 · h ⇒ h = 108 / 15 = 7,2 cm."
    },
    {
      q: "Dikdörtgen biçimindeki bir televizyon ekranının eni 120 cm, boyu 50 cm'dir. Televizyonlar ekran köşegeninin inç cinsinden uzunluğuyla anılır (1 inç yaklaşık 2,54 cm). Bu ekran en yakın tam sayıya yuvarlandığında kaç inçtir?",
      choices: ["40", "43", "46", "48", "51"],
      answer: 4,
      why: "Köşegen √(120² + 50²) = 130 cm'dir (5-12-13'ün 10 katı). 130 / 2,54 ≈ 51,2 olduğundan ekran yaklaşık 51 inçtir."
    },
    {
      q: "ABC üçgeninde m(B) = 90°, m(C) = 30° ve |AC| = 14 cm'dir. Buna göre |BC| kaç cm'dir?",
      choices: ["7√3", "7", "7√2", "14", "14√3"],
      answer: 0,
      why: "Hipotenüs, dik açının karşısındaki [AC] kenarıdır. 30°'nin karşısındaki |AB| = 14 / 2 = 7 cm; 60°'nin karşısındaki |BC| = 7√3 cm."
    },
    {
      q: "Bir uçurtma, yerdeki bir kazığa bağlı ve gergin duran 50 m uzunluğundaki ipin ucunda uçmaktadır. Kazıktan 30 m uzakta duran bir çocuk, uçurtmanın tam altındadır. İpin düz bir doğru parçası olduğu kabul edilirse uçurtma yerden kaç metre yüksektedir?",
      choices: ["30", "35", "40", "45", "48"],
      answer: 2,
      why: "Kazık, çocuk ve uçurtma bir dik üçgen oluşturur; hipotenüs ip uzunluğudur: h = √(50² − 30²) = √1600 = 40 m (3-4-5'in 10 katı)."
    },
    {
      q: "ABC üçgeninde m(A) = 90°, [AH] ⊥ [BC], H ∈ [BC], |AB| = 6 cm ve |BH| = 4 cm'dir. Buna göre |HC| kaç cm'dir?",
      choices: ["2", "3", "4", "5", "6"],
      answer: 3,
      why: "Öklid: |AB|² = |BH| · |BC| ⇒ 36 = 4 · |BC| ⇒ |BC| = 9 cm. Buradan |HC| = 9 − 4 = 5 cm."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Dik Üçgen",
      subtitle: "Pisagor, özel üçgenler ve Öklid",
      say: "Merhaba! Bu derste geometrinin en çok kullanılan bağıntısı olan Pisagor ile başlayacağız. Sonra zaman kazandıran özel dik üçgenleri ve hipotenüse inen yükseklikle ortaya çıkan Öklid bağıntılarını göreceğiz."
    },
    {
      type: "formula",
      title: "Pisagor bağıntısı",
      formula: "a² + b² = c²",
      note: "c: dik açının karşısındaki hipotenüs",
      say: "Dik üçgende iki dik kenarın kareleri toplamı, hipotenüsün karesine eşittir. Hipotenüs her zaman dik açının karşısındaki en uzun kenardır. Bağıntının tersi de doğrudur; bu eşitliği sağlayan üçgen dik üçgendir."
    },
    {
      type: "bullets",
      title: "Pisagor üçlüleri",
      items: ["3-4-5 ve katları", "5-12-13", "8-15-17", "7-24-25"],
      say: "Üç dört beş, beş on iki on üç, sekiz on beş on yedi ve yedi yirmi dört yirmi beş üçlülerini ezbere bil. Bunların katları da dik üçgendir. Örneğin on beş, yirmi, yirmi beş üçgeni, üç dört beşin beş katıdır."
    },
    {
      type: "compare",
      title: "Özel açılı dik üçgenler",
      left: { label: "30-60-90", items: ["a : a√3 : 2a", "30°'nin karşısı = hipotenüs / 2"] },
      right: { label: "45-45-90", items: ["a : a : a√2", "İkizkenar dik üçgen"] },
      say: "Otuz altmış doksan üçgeninde otuz derecenin karşısındaki kenar hipotenüsün yarısıdır, altmış derecenin karşısındaki kenar bunun kök üç katıdır. Kırk beş kırk beş doksan üçgeninde dik kenarlar eşittir, hipotenüs ise dik kenarın kök iki katıdır."
    },
    {
      type: "formula",
      title: "Öklid bağıntıları",
      formula: "h² = p · k   ·   |AB|² = p · |BC|   ·   |AC|² = k · |BC|",
      note: "Hepsi benzer üçgenlerden gelir",
      say: "Dik açıdan hipotenüse yükseklik indirince üç benzer üçgen oluşur. Yüksekliğin karesi, hipotenüs üzerindeki iki parçanın çarpımına eşittir. Bir dik kenarın karesi ise kendi tarafındaki parça ile hipotenüsün çarpımına eşittir."
    },
    {
      type: "example",
      title: "Kayan merdiven",
      q: "6,5 m'lik merdivenin alt ucu duvardan 2,5 m'den 3,9 m'ye çekiliyor. Üst uç ne kadar kayar?",
      a: "Önce √36 = 6 m, sonra √27,04 = 5,2 m ⇒ 0,8 m",
      say: "Başta merdivenin üst ucu altı metre yüksekliktedir. Alt uç üç virgül dokuz metreye çekilince yükseklik beş virgül iki metreye iner. Yani üst uç sıfır virgül sekiz metre aşağı kayar."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["a² + b² = c²", "Üçlüleri ve katlarını tanı", "30-60-90: a, a√3, 2a", "45-45-90: a, a, a√2", "h² = p · k"],
      say: "Özetleyelim: Pisagor bağıntısı dik üçgenin temelidir. Pisagor üçlülerini tanırsan hesap yapmadan sonuca ulaşırsın. Özel açılı üçgenlerin oranlarını ve Öklid bağıntılarını unutma. Şimdi mini teste geçelim!"
    }
  ]
});

TYT.topic({
  unit: "geo-u3",
  id: "geo-aciortay-kenarortay",
  title: "Açıortay ve Kenarortay",
  minutes: 50,
  level: 3,
  freq: 2,
  summary: "Açıortay teoremlerini, açıortay üzerindeki noktaların kenarlara uzaklığını, kenarortayların kesiştiği ağırlık merkezinin 2 : 1 bölme özelliğini ve dik üçgende hipotenüse ait kenarortayı öğreneceksin.",
  goals: [
    "İç ve dış açıortay teoremleriyle kenar parçalarının oranını hesaplar.",
    "Açıortay üzerindeki bir noktanın açının kollarına eşit uzaklıkta olduğunu kullanır.",
    "Ağırlık merkezinin kenarortayı 2 : 1 oranında böldüğünü ve alanı eş parçalara ayırdığını yorumlar.",
    "Dik üçgende hipotenüse ait kenarortayın hipotenüsün yarısı olduğunu uygular."
  ],
  sections: [
    {
      h: "Açıortay ve iç teğet çember",
      body: "Bir açıyı iki eş açıya bölen ışına **açıortay** denir. Açıortay üzerindeki her nokta, açının iki koluna **eşit uzaklıktadır**. Bu yüzden bir üçgenin üç iç açıortayı tek bir noktada kesişir; bu nokta üç kenara eşit uzaklıktadır ve **iç teğet çemberin merkezidir**.\n\nİç teğet çemberin yarıçapı r ve üçgenin çevresinin yarısı u ise:\n\n`Alan = u · r`\n\nÖrneğin kenarları 6, 8 ve 10 olan dik üçgende u = 12 ve alan 6 · 8 / 2 = 24 olduğundan r = 2 olur. Dik üçgen için kısa yol: `r = (a + b − c) / 2` (a ve b dik kenarlar, c hipotenüs)."
    },
    {
      h: "İç ve dış açıortay teoremleri",
      body: "ABC üçgeninde A açısının iç açıortayı [BC] kenarını D noktasında kessin. Açıortay, karşı kenarı **komşu kenarlarla orantılı** iki parçaya ayırır:\n\n`|BD| / |DC| = |AB| / |AC|`\n\nÖrneğin |AB| = 6, |AC| = 9 ve |BC| = 10 ise [BC] kenarı 2 : 3 oranında bölünür; |BD| = 4 ve |DC| = 6 olur.\n\n|AB| ≠ |AC| iken A köşesindeki **dış açıortay**, BC doğrusunu E noktasında keser ve benzer bir orantı oluşur:\n\n`|EB| / |EC| = |AB| / |AC|`\n\nAynı köşedeki iç ve dış açıortaylar birbirine diktir. Açıortay uzunluğu gerektiğinde `|AD|² = |AB| · |AC| − |BD| · |DC|` bağıntısı kullanılabilir.\n\n> Dikkat: Teorem parçaları **komşu** kenarlarla eşleştirir: B tarafındaki |BD| parçası, B'ye bağlı olan |AB| kenarıyla oranlanır."
    },
    {
      h: "Kenarortay ve ağırlık merkezi",
      body: "Bir köşeyi karşı kenarın orta noktasına birleştiren doğru parçasına **kenarortay** denir. Üç kenarortay, **ağırlık merkezi** (G) denen tek bir noktada kesişir.\n\n- G, her kenarortayı köşeden itibaren **2 : 1** oranında böler. Kenarortay 3k ise köşe ile G arası 2k, G ile kenar arası k'dir.\n- Bir kenarortay, üçgeni alanları eşit iki üçgene ayırır.\n- Üç kenarortay üçgeni alanları eşit **6 üçgene**; G'yi köşelere birleştiren doğru parçaları ise alanları eşit **3 üçgene** ayırır.\n\nA köşesinden çıkan kenarortayın uzunluğu V(a) ise `4 · V(a)² = 2(b² + c²) − a²` bağıntısı geçerlidir.\n\nTürdeş ve ince bir üçgen levha, ağırlık merkezinden desteklenirse dengede durur. Koordinat düzleminde ağırlık merkezi, köşelerin koordinatlarının ortalamasıdır; bunu analitik inceleme konusunda kullanacaksın."
    },
    {
      h: "Dik üçgende kenarortay",
      body: "Dik üçgende **hipotenüse ait kenarortay, hipotenüsün yarısına eşittir**. Hipotenüsün orta noktası üç köşeye eşit uzaklıktadır; yani dik üçgenin çevrel çemberinin merkezi hipotenüsün orta noktasıdır.\n\nm(A) = 90° ve D, [BC]'nin orta noktasıysa `|AD| = |BD| = |DC| = |BC| / 2` olur. Bu eşitlik iki ikizkenar üçgen (ABD ve ADC) oluşturduğu için açı sorularında çok işe yarar: m(B) = m(BAD) ve m(C) = m(DAC).\n\nÖrneğin dik kenarları 6 ve 8 olan dik üçgende hipotenüs 10, hipotenüse ait kenarortay 5'tir. Ağırlık merkezi bu kenarortayı 10/3 ve 5/3 uzunluğunda iki parçaya böler.\n\n> TYT'de nasıl sorulur? Dik üçgen biçimli bir parkın üç köşesine eşit uzaklıkta çeşme yeri seçmek, üçgen bir levhayı tek noktadan dengede tutmak ya da bir araziyi eşit alanlı parçalara ayırmak gibi bağlamlar sık kullanılır."
    }
  ],
  keyPoints: [
    "Açıortay üzerindeki her nokta açının kollarına eşit uzaklıktadır.",
    "İç açıortaylar iç teğet çemberin merkezinde kesişir; Alan = u · r.",
    "İç açıortay teoremi: |BD| / |DC| = |AB| / |AC|.",
    "Dış açıortay teoremi: |EB| / |EC| = |AB| / |AC|; aynı köşedeki iç ve dış açıortay diktir.",
    "Ağırlık merkezi kenarortayı köşeden itibaren 2 : 1 oranında böler.",
    "Üç kenarortay üçgeni alanları eşit 6 parçaya ayırır.",
    "Dik üçgende hipotenüse ait kenarortay hipotenüsün yarısıdır."
  ],
  pitfalls: [
    "Açıortayın karşı kenarı ortadan böldüğünü sanmak; bu yalnızca iki komşu kenar eşitse (ikizkenar üçgende) olur.",
    "Ağırlık merkezi oranını ters kurmak: Köşeye yakın parça uzun (2k), kenara yakın parça kısadır (k).",
    "Açıortay teoreminde parçaları karşı taraftaki kenarla oranlamak.",
    "Ağırlık merkezi ile iç teğet çemberin merkezini karıştırmak; ilki kenarortayların, ikincisi açıortayların kesişimidir."
  ],
  examples: [
    {
      q: "ABC üçgeninde [AD], A açısının iç açıortayıdır ve D ∈ [BC]. |AB| = 8 cm, |AC| = 12 cm ve |BC| = 15 cm olduğuna göre |BD| ve |DC| kaç cm'dir?",
      a: "İç açıortay teoremi: `|BD| / |DC| = |AB| / |AC| = 8 / 12 = 2 / 3`\n\n|BD| = 2t ve |DC| = 3t dersek 5t = 15 ⇒ t = 3.\n\n`|BD| = 6 cm, |DC| = 9 cm`"
    },
    {
      q: "ABC dik üçgeninde m(A) = 90°, |AB| = 9 cm ve |AC| = 12 cm'dir. G, üçgenin ağırlık merkezi olduğuna göre |AG| kaç cm'dir?",
      a: "Hipotenüs: `|BC| = √(81 + 144) = 15 cm`\n\nA'dan çıkan kenarortay hipotenüse aittir ve hipotenüsün yarısıdır: 15 / 2 = 7,5 cm.\n\nG bu kenarortayı köşeden itibaren 2 : 1 oranında böler:\n\n`|AG| = 7,5 · 2/3 = 5 cm`"
    }
  ],
  quiz: [
    {
      q: "ABC üçgeninde G ağırlık merkezi, [AD] ise A köşesinden çizilen kenarortaydır. |GD| = 4 cm olduğuna göre |AD| kaç cm'dir?",
      choices: ["6", "8", "12", "16", "18"],
      answer: 2,
      why: "G kenarortayı köşeden itibaren 2 : 1 böler: |AG| = 8 cm ve |GD| = 4 cm. Buradan |AD| = 12 cm."
    },
    {
      q: "ABC üçgeninde [AD], A açısının iç açıortayıdır ve D ∈ [BC]. |AB| = 10 cm, |AC| = 6 cm ve |DC| = 3 cm olduğuna göre |BC| kaç cm'dir?",
      choices: ["5", "5,5", "6", "7,5", "8"],
      answer: 4,
      why: "|BD| / |DC| = |AB| / |AC| ⇒ |BD| / 3 = 10 / 6 ⇒ |BD| = 5 cm. |BC| = 5 + 3 = 8 cm."
    },
    {
      q: "Türdeş ve ince bir metal levha ABC üçgeni biçimindedir. Levha tek bir noktadan desteklenerek yatay olarak dengede tutulmak isteniyor. A köşesi ile [BC] kenarının orta noktası arasındaki uzaklık 27 cm olduğuna göre destek noktası A köşesinden kaç cm uzakta olmalıdır?",
      choices: ["9", "18", "20", "22,5", "27"],
      answer: 1,
      why: "Levha ağırlık merkezinden desteklenirse dengede durur. Ağırlık merkezi kenarortayı köşeden itibaren 2 : 1 böler: 27 · 2/3 = 18 cm. 9 cm, kenara olan uzaklıktır."
    },
    {
      q: "Dik üçgen biçimindeki bir parkın A, B ve C köşelerinde girişler vardır ve A köşesindeki açı 90°'dir. |AB| = 120 m ve |AC| = 160 m'dir. Üç girişe eşit uzaklıkta bir çeşme yapılacaktır. Çeşmenin A girişine uzaklığı kaç metredir?",
      choices: ["60", "80", "90", "100", "120"],
      answer: 3,
      why: "Dik üçgende üç köşeye eşit uzaklıktaki nokta hipotenüsün orta noktasıdır. |BC| = √(120² + 160²) = 200 m; çeşmenin her girişe uzaklığı 200 / 2 = 100 m."
    },
    {
      q: "Kenar uzunlukları 5 cm, 12 cm ve 13 cm olan dik üçgenin iç teğet çemberinin yarıçapı kaç cm'dir?",
      choices: ["2", "2,5", "3", "4", "6,5"],
      answer: 0,
      why: "Dik üçgende r = (a + b − c) / 2 = (5 + 12 − 13) / 2 = 2 cm. Kontrol: Alan 30, çevrenin yarısı 15 ve 30 = 15 · 2. 6,5 cm, çevrel çemberin yarıçapıdır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Açıortay ve Kenarortay",
      subtitle: "Üçgenin özel doğruları",
      say: "Merhaba! Bu derste açıyı ikiye bölen açıortayı ve köşeyi karşı kenarın ortasına bağlayan kenarortayı inceleyeceğiz. Her ikisinin de TYT'de çok sevilen oran özellikleri var."
    },
    {
      type: "formula",
      title: "İç açıortay teoremi",
      formula: "|BD| / |DC| = |AB| / |AC|",
      note: "Dış açıortayda da aynı oran: |EB| / |EC| = |AB| / |AC|",
      say: "A açısının açıortayı karşı kenarı, komşu kenarlarla orantılı iki parçaya ayırır. B tarafındaki parça A B kenarıyla, C tarafındaki parça A C kenarıyla eşleşir. Dış açıortayda da aynı oran geçerlidir."
    },
    {
      type: "bullets",
      title: "Açıortay ve uzaklık",
      items: ["Açıortay üzerindeki nokta kollara eşit uzak", "İç açıortaylar iç teğet merkezinde kesişir", "Alan = u · r", "Dik üçgende r = (a + b − c) / 2"],
      say: "Açıortay üzerindeki her nokta, açının iki koluna eşit uzaklıktadır. Bu yüzden üç iç açıortay, iç teğet çemberin merkezinde kesişir. Üçgenin alanı, çevrenin yarısı ile iç teğet çemberin yarıçapının çarpımına eşittir."
    },
    {
      type: "formula",
      title: "Ağırlık merkezi",
      formula: "|AG| : |GD| = 2 : 1",
      note: "Kenarortaylar üçgeni 6 eş alanlı parçaya böler",
      say: "Üç kenarortay ağırlık merkezinde kesişir. Ağırlık merkezi her kenarortayı köşeden başlayarak iki bire bir oranında böler; köşeye yakın parça uzun olandır. Kenarortaylar üçgeni alanları eşit altı küçük üçgene ayırır."
    },
    {
      type: "example",
      title: "Dik üçgende kenarortay",
      q: "Dik kenarlar 9 ve 12 cm. Ağırlık merkezi G ise |AG| = ?",
      a: "Hipotenüs 15 ⇒ kenarortay 7,5 ⇒ |AG| = 5 cm",
      say: "Hipotenüs on beş santimetredir. Dik açıdan çıkan kenarortay hipotenüsün yarısı olduğu için yedi virgül beş santimetredir. Ağırlık merkezi bunun üçte ikisinde olduğundan A G beş santimetre çıkar."
    },
    {
      type: "compare",
      title: "Karıştırma",
      left: { label: "İç teğet merkezi", items: ["Açıortayların kesişimi", "Kenarlara eşit uzak"] },
      right: { label: "Ağırlık merkezi", items: ["Kenarortayların kesişimi", "Kenarortayı 2 : 1 böler"] },
      say: "İç teğet çemberin merkezi açıortayların kesişimidir ve kenarlara eşit uzaklıktadır. Ağırlık merkezi ise kenarortayların kesişimidir ve kenarortayı iki bire bir oranında böler. Eşkenar üçgen dışında bu iki nokta farklıdır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Açıortay: parçalar komşu kenarlarla orantılı", "Ağırlık merkezi: 2 : 1", "Kenarortaylar: 6 eş alan", "Dik üçgende hipotenüs kenarortayı = hipotenüs / 2"],
      say: "Özetleyelim: Açıortay karşı kenarı komşu kenarlar oranında böler. Ağırlık merkezi kenarortayı iki bire bir oranında böler ve alanı eşit parçalara ayırır. Dik üçgende hipotenüse ait kenarortay hipotenüsün yarısıdır. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "geo-u3",
  id: "geo-ucgende-alan",
  title: "Üçgende Alan",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Üçgenin alanını taban–yükseklik ve iki kenarla aradaki açının sinüsü yardımıyla hesaplamayı, eşit yükseklikli üçgenlerde alan oranlarını ve kenar üzerindeki noktaların alanı nasıl böldüğünü öğreneceksin.",
  goals: [
    "Üçgenin alanını uygun taban ve yüksekliği belirleyerek hesaplar.",
    "İki kenarı ve aradaki açısı bilinen üçgenin alanını sinüs yardımıyla bulur.",
    "Yükseklikleri ortak olan üçgenlerde alanların tabanlarla orantılı olduğunu yorumlar.",
    "Arazi ve levha gibi bağlamlarda alanları karşılaştırır ve paylaştırır."
  ],
  sections: [
    {
      h: "Taban ve yükseklik",
      body: "Bir üçgenin alanı, bir kenarı ile o kenara ait yüksekliğin çarpımının yarısıdır:\n\n`A = a · h(a) / 2`\n\nYükseklik, karşı köşeden kenara ya da kenarın uzantısına çizilen dikmedir. **Geniş açılı üçgende** dar açılı köşelerden çizilen yükseklikler üçgenin dışına düşer; bu durumda kenarı uzatıp dikmeyi o uzantıya indirirsin. Dik üçgende ise dik kenarlar birbirinin yüksekliğidir: `A = (dik kenar · dik kenar) / 2`.\n\nBir üçgende üç kenar–yükseklik çifti vardır ve hepsi aynı alanı verir: `a · h(a) = b · h(b) = c · h(c)`. Buradan kısa kenara ait yüksekliğin daha uzun olduğu sonucu çıkar.\n\nÖrneğin kenarları 13, 13 ve 10 olan ikizkenar üçgende tabana ait yükseklik 12, alan 60'tır; 13'lük kenara ait yükseklik ise 2 · 60 / 13 = 120/13 olur."
    },
    {
      h: "Sinüslü alan formülü",
      body: "İki kenarı ve bu kenarların arasındaki açısı bilinen üçgenin alanı:\n\n`A = (1/2) · b · c · sin A`\n\nTYT'de genellikle özel açılar kullanılır:\n\n| Açı | 30° | 45° | 60° | 90° | 120° | 135° | 150° |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| sin | 1/2 | √2/2 | √3/2 | 1 | √3/2 | √2/2 | 1/2 |\n\nBütünler açıların sinüsleri eşittir: `sin(180° − x) = sin x`. Bu yüzden iki kenarı aynı olan ve aradaki açıları 60° ile 120° olan iki üçgenin alanları eşittir.\n\nÖrneğin kenarları 8 ve 10 olan, aradaki açısı 150° olan üçgenin alanı `(1/2) · 8 · 10 · (1/2) = 20` birimkaredir. Aradaki açı 90° olduğunda sin 90° = 1 olur ve formül dik üçgendeki alan formülüne dönüşür."
    },
    {
      h: "Alan oranları",
      body: "Alan oranları, hesap yapmadan çözülen pek çok sorunun temelidir.\n\n- **Yükseklikleri eşit** üçgenlerin alanları oranı **tabanları oranına** eşittir. ABC üçgeninde D, [BC] üzerinde ve |BD| : |DC| = 2 : 3 ise `A(ABD) : A(ADC) = 2 : 3` olur.\n- **Tabanları eşit** üçgenlerin alanları oranı yükseklikleri oranına eşittir. Tabanı ortak olan ve tepeleri tabana paralel bir doğru üzerinde bulunan üçgenlerin alanları eşittir.\n- Bir **kenarortay**, üçgeni alanları eşit iki üçgene ayırır.\n- **Ortak açılı** üçgenlerde: D ∈ [AB] ve E ∈ [AC] ise `A(ADE) / A(ABC) = (|AD| · |AE|) / (|AB| · |AC|)` olur.\n- Benzer üçgenlerde alanlar oranı benzerlik oranının karesidir.\n\nÖrneğin |AD| = |AB| / 3 ve |AE| = |AC| / 2 ise ADE üçgeninin alanı, ABC üçgeninin alanının altıda biridir."
    },
    {
      h: "Bağlam: arazi ve levha soruları",
      body: "Üçgen biçimli arazilerin paylaştırılması, yelken ya da çatı yüzeyinin boyanması gibi problemler bu formüllerle çözülür. Bir köşeden karşı kenara çizilen yollar, araziyi karşı kenardaki parçalarla orantılı alanlara böler.\n\nÖrneğin alanı 900 m² olan üçgen biçimli bir tarla, A köşesinden [BC] kenarına çizilen iki yolla üç parçaya ayrılıyor ve [BC] kenarı 2 : 3 : 4 oranında bölünüyorsa parçaların alanları 200, 300 ve 400 m² olur.\n\nKenarları bilinen ama yüksekliği verilmeyen üçgende önce bir yüksekliği Pisagor bağıntısıyla bulabilirsin. Üç kenarı bilinen üçgende **Heron formülü** de kullanılır: `A = √(u(u − a)(u − b)(u − c))`, burada u çevrenin yarısıdır. Kenarları 13, 14, 15 olan üçgende u = 21 ve A = √(21 · 8 · 7 · 6) = 84'tür.\n\n> TYT'de nasıl sorulur? Kareli zemin üzerindeki üçgenler, katlanmış kâğıtlar ve harita parçaları sık kullanılır. Kareli zeminde tabanı yatay ya da dikey bir kenar seçmek hesabı kolaylaştırır."
    }
  ],
  keyPoints: [
    "A = taban · yükseklik / 2; geniş açılı üçgende yükseklik üçgenin dışına düşebilir.",
    "A = (1/2) · b · c · sin A; burada A, b ve c kenarlarının arasındaki açıdır.",
    "sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2, sin 90° = 1 ve sin(180° − x) = sin x.",
    "Yükseklikleri eşit üçgenlerin alanları tabanlarıyla orantılıdır.",
    "Kenarortay üçgenin alanını iki eşit parçaya böler.",
    "Ortak açılı üçgenlerde alanlar oranı, açıyı oluşturan kenarların çarpımları oranıdır.",
    "Heron: A = √(u(u − a)(u − b)(u − c))."
  ],
  pitfalls: [
    "Yükseklik olarak kenara dik olmayan bir doğru parçasını almak.",
    "Sinüslü formülde iki kenarın arasındaki açı yerine karşıdaki açıyı kullanmak.",
    "sin 120°'yi −√3/2 sanmak; sinüs 0° ile 180° arasında pozitiftir.",
    "Alan oranı kurarken yüksekliklerin gerçekten eşit olup olmadığını kontrol etmemek."
  ],
  examples: [
    {
      q: "ABC üçgeninde |AB| = 6 cm, |AC| = 10 cm ve m(BAC) = 30°'dir. D ∈ [AB], E ∈ [AC], |AD| = 2 cm ve |AE| = 5 cm'dir. ABC ve ADE üçgenlerinin alanları kaç cm²'dir?",
      a: "`A(ABC) = (1/2) · 6 · 10 · sin 30° = (1/2) · 6 · 10 · (1/2) = 15 cm²`\n\n`A(ADE) = (1/2) · 2 · 5 · (1/2) = 2,5 cm²`\n\nKontrol: Ortak açılı üçgenlerde oran (2 · 5) / (6 · 10) = 1/6 ve 15 · 1/6 = 2,5."
    },
    {
      q: "ABC üçgeninde D noktası [BC] üzerindedir. |BD| = 4 cm, |DC| = 6 cm ve A(ABD) = 18 cm² olduğuna göre A(ABC) kaç cm²'dir?",
      a: "ABD ve ADC üçgenlerinin A köşesinden inen yükseklikleri ortaktır, bu yüzden alanları tabanlarıyla orantılıdır:\n\n`A(ABD) / A(ADC) = 4 / 6 ⇒ 18 / A(ADC) = 2 / 3 ⇒ A(ADC) = 27 cm²`\n\n`A(ABC) = 18 + 27 = 45 cm²`"
    }
  ],
  quiz: [
    {
      q: "Kenarlarından ikisi 12 cm ve 9 cm olan bir üçgende bu kenarların arasındaki açı 150°'dir. Üçgenin alanı kaç cm²'dir?",
      choices: ["18", "21", "24", "27", "54"],
      answer: 3,
      why: "A = (1/2) · 12 · 9 · sin 150° = (1/2) · 12 · 9 · (1/2) = 27 cm². 54 cm², sinüsü 1 alan ya da 1/2 çarpanını unutan kişinin bulduğu değerdir."
    },
    {
      q: "Kenar uzunlukları 13 cm, 13 cm ve 10 cm olan bir üçgende 13 cm'lik bir kenara ait yükseklik kaç cm'dir?",
      choices: ["60/13", "120/13", "10", "12", "65/6"],
      answer: 1,
      why: "Tabana ait yükseklik √(13² − 5²) = 12, alan 10 · 12 / 2 = 60 cm². 13 · h / 2 = 60 ⇒ h = 120/13 cm."
    },
    {
      q: "Alanı 1200 m² olan üçgen biçimindeki bir bahçenin A köşesinden karşı kenardaki D noktasına düz bir yol yapılıyor. D noktası [BC] kenarını |BD| : |DC| = 3 : 5 olacak biçimde bölüyor. Yolun ayırdığı iki parçadan büyük olanına çim ekilecektir. Çim ekilecek alan kaç m²'dir?",
      choices: ["450", "500", "600", "720", "750"],
      answer: 4,
      why: "İki parçanın A'dan inen yüksekliği ortaktır; alanlar tabanlarla orantılıdır. Büyük parça 1200 · 5/8 = 750 m², küçük parça 450 m²'dir."
    },
    {
      q: "Birim karelerden oluşan bir zeminde ABC üçgeninin B ve C köşeleri aynı yatay çizgi üzerindedir ve aralarında 8 birim vardır. A köşesi bu çizginin 5 birim yukarısında ve B'nin 11 birim sağındadır. C ise B'nin sağındadır. Üçgenin alanı kaç birimkaredir?",
      choices: ["20", "22,5", "24", "27,5", "40"],
      answer: 0,
      why: "Taban [BC] = 8 birim, A'nın bu tabana (uzantısına) uzaklığı 5 birimdir. Yükseklik üçgenin dışına düşse de alan 8 · 5 / 2 = 20 birimkaredir. 27,5, yatay uzaklık olan 11'i taban sanan kişinin bulduğu değerdir."
    },
    {
      q: "ABC üçgeninde D ∈ [AB] ve E ∈ [AC] olmak üzere |AD| = |DB| ve |AE| = 2|EC|'dir. A(ABC) = 48 cm² olduğuna göre ADE üçgeninin alanı kaç cm²'dir?",
      choices: ["8", "12", "16", "18", "24"],
      answer: 2,
      why: "|AD| / |AB| = 1/2 ve |AE| / |AC| = 2/3. Ortak açılı üçgenlerde A(ADE) / A(ABC) = (1/2) · (2/3) = 1/3 ⇒ A(ADE) = 48 / 3 = 16 cm²."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Üçgende Alan",
      subtitle: "Formüller ve oranlar",
      say: "Merhaba! Bu derste üçgenin alanını farklı yollarla hesaplamayı ve alanları hesap yapmadan oranlarla karşılaştırmayı öğreneceğiz. Arazi paylaştırma ve kareli zemin sorularının sırrı bu oranlarda gizli."
    },
    {
      type: "formula",
      title: "Taban ve yükseklik",
      formula: "A = a · h(a) / 2",
      note: "Yükseklik kenara ya da uzantısına diktir",
      say: "Üçgenin alanı, bir kenar ile o kenara ait yüksekliğin çarpımının yarısıdır. Yükseklik her zaman kenara diktir. Geniş açılı üçgende bazı yükseklikler üçgenin dışına düşer; o zaman kenarı uzatırsın."
    },
    {
      type: "formula",
      title: "Sinüslü alan",
      formula: "A = (1/2) · b · c · sin A",
      note: "sin 30° = 1/2 · sin 60° = √3/2 · sin 150° = 1/2",
      say: "İki kenar ve aralarındaki açı biliniyorsa alan, iki kenarın çarpımının yarısı ile o açının sinüsünün çarpımıdır. Bütünler açıların sinüsleri eşittir; örneğin otuz ve yüz elli derecenin sinüsü ikisi de yarımdır."
    },
    {
      type: "bullets",
      title: "Alan oranları",
      items: ["Yükseklik ortaksa alanlar tabanlarla orantılı", "Kenarortay alanı ikiye böler", "Ortak açıda kenar çarpımları oranı", "Benzer üçgenlerde k²"],
      say: "Yüksekliği ortak olan üçgenlerin alanları, tabanlarıyla orantılıdır. Kenarortay üçgeni iki eşit alana böler. Aynı açıyı paylaşan üçgenlerde alan oranı, o açıyı oluşturan kenarların çarpımları oranıdır."
    },
    {
      type: "example",
      title: "Bahçeyi bölmek",
      q: "Alanı 1200 m² olan bahçe, A'dan D'ye yolla bölünüyor; |BD| : |DC| = 3 : 5. Büyük parça?",
      a: "1200 · 5/8 = 750 m²",
      say: "İki parçanın A köşesinden inen yüksekliği aynıdır. Bu yüzden alanlar, üçe beş oranında paylaşılır. Toplam sekiz parçanın beşi büyük bölgeye düşer; bin iki yüzün sekizde beşi yedi yüz elli metrekaredir."
    },
    {
      type: "steps",
      title: "Alan sorusunda strateji",
      items: ["Ortak yüksekliği ya da ortak açıyı ara", "Bilinen parçaları oranla", "Gerekirse Pisagor ile yükseklik bul", "Toplam alandan çıkararak kontrol et"],
      say: "Bir alan sorusunda önce ortak yüksekliği ya da ortak açıyı ara. Sonra bilinen parçaları oranla. Yükseklik yoksa Pisagor ile bul. En sonda parçaların toplamının bütün alana eşit olduğunu kontrol et."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["A = taban · yükseklik / 2", "A = (1/2) · b · c · sin A", "Ortak yükseklik → taban oranı", "Kenarortay alanı yarılar"],
      say: "Özetleyelim: Alan, taban ile yüksekliğin çarpımının yarısıdır. İki kenar ve aradaki açı varsa sinüslü formülü kullan. Yüksekliği ortak üçgenlerde alanlar tabanlarla orantılıdır. Şimdi mini teste geçelim!"
    }
  ]
});

TYT.topic({
  unit: "geo-u4",
  id: "geo-cokgenler",
  title: "Çokgenler",
  minutes: 40,
  level: 2,
  freq: 2,
  summary: "Çokgenlerin iç ve dış açıları toplamını, köşegen sayısını, düzgün çokgenlerin bir iç ve bir dış açısını, düzgün altıgenin alanını ve döşeme desenlerinin açı koşulunu öğreneceksin.",
  goals: [
    "n kenarlı bir çokgenin iç açıları toplamını ve köşegen sayısını hesaplar.",
    "Düzgün çokgenin bir iç ya da bir dış açısından kenar sayısını bulur.",
    "Düzgün altıgeni eşkenar üçgenlere ayırarak alanını hesaplar.",
    "Fayans, petek ve parke gibi desenlerde düzgün çokgenlerin bir noktada birleşme koşulunu yorumlar."
  ],
  sections: [
    {
      h: "Çokgen ve köşegenler",
      body: "En az üç doğru parçasının uç uca eklenmesiyle oluşan kapalı düzlemsel şekle **çokgen** denir. Kenar sayısı n ise köşe sayısı da n'dir. Bu konuda tüm iç açıları 180°'den küçük olan **dışbükey** (konveks) çokgenlerle çalışacağız.\n\nBir köşeden çizilebilen köşegen sayısı **n − 3**'tür; çünkü bir köşe, kendisine ve iki komşusuna köşegen çizemez. Bir köşeden çizilen bu köşegenler çokgeni **n − 2** üçgene ayırır.\n\nToplam köşegen sayısı:\n\n`n · (n − 3) / 2`\n\nİkiye bölmemizin nedeni, her köşegenin iki ucundan da sayılmasıdır. Örneğin altıgenin 6 · 3 / 2 = 9, sekizgenin 8 · 5 / 2 = 20 köşegeni vardır."
    },
    {
      h: "İç ve dış açılar toplamı",
      body: "Çokgen, bir köşeden çizilen köşegenlerle n − 2 üçgene ayrıldığı için:\n\n`İç açılar toplamı = (n − 2) · 180°`\n\nDış açılar toplamı ise kenar sayısından bağımsız olarak her zaman **360°**'dir. Bir köşedeki iç açı ile dış açı bütünlerdir.\n\n| Çokgen | n | İç açılar toplamı |\n| --- | --- | --- |\n| Üçgen | 3 | 180° |\n| Dörtgen | 4 | 360° |\n| Beşgen | 5 | 540° |\n| Altıgen | 6 | 720° |\n| Sekizgen | 8 | 1080° |\n\nİç açılar toplamı verilen bir çokgenin kenar sayısını bulmak için toplamı 180'e bölüp 2 eklersin: 1440° için n = 1440 / 180 + 2 = 10 olur. Sonuç tam sayı çıkmıyorsa böyle bir çokgen yoktur."
    },
    {
      h: "Düzgün çokgenler",
      body: "Bütün kenarları ve bütün açıları eşit olan çokgene **düzgün çokgen** denir. Düzgün n-genin:\n\n- Bir dış açısı: `360° / n`\n- Bir iç açısı: `180° − 360° / n` ya da `(n − 2) · 180° / n`\n\nÖrneğin düzgün beşgenin bir dış açısı 72°, bir iç açısı 108°; düzgün altıgenin bir iç açısı 120°'dir. Bir dış açısı 24° olan düzgün çokgen 360 / 24 = 15 kenarlıdır.\n\n> Dikkat: Yalnızca kenarları eşit olan çokgen düzgün olmayabilir. Eşkenar dörtgenin kenarları eşittir ama açıları eşit değilse kare değildir.\n\n**Düzgün altıgen**, merkezden köşelere çizilen doğru parçalarıyla 6 eşkenar üçgene ayrılır. Kenarı a ise:\n\n`A = 6 · a²√3 / 4 = 3a²√3 / 2`\n\nDüzgün altıgenin uzun köşegeni 2a, kısa köşegeni a√3'tür."
    },
    {
      h: "Desenler ve döşeme",
      body: "Düzlemi boşluksuz ve üst üste binmeden kaplamak için bir köşede birleşen açıların toplamı **360°** olmalıdır. Tek tür düzgün çokgenle bunu yalnızca **eşkenar üçgen** (6 tane, 6 · 60°), **kare** (4 tane, 4 · 90°) ve **düzgün altıgen** (3 tane, 3 · 120°) yapabilir. Arı peteklerinde altıgenin görülmesi, eşit alanlı hücreleri daha az duvar malzemesiyle çevreleyen düzen olmasıyla açıklanır.\n\nDüzgün beşgenin iç açısı 108° olduğundan 360°'yi tam bölmez; yalnızca düzgün beşgenlerle zemin döşenemez.\n\nFarklı düzgün çokgenler bir arada kullanılabilir: Bir köşede iki düzgün sekizgen (135° + 135°) ve bir kare (90°) birleşerek 360° oluşturur. Bu, banyo zeminlerinde sık görülen bir desendir.\n\n> TYT'de nasıl sorulur? Fayans, parke, saat kadranı, futbol topu yüzeyi ya da bir cismin dönerek ilk konumuna gelmesi gibi bağlamlarda iç ve dış açı ilişkisi sorulur."
    }
  ],
  keyPoints: [
    "İç açılar toplamı (n − 2) · 180°, dış açılar toplamı her zaman 360°'dir.",
    "Bir köşeden n − 3 köşegen çizilir; bu köşegenler çokgeni n − 2 üçgene ayırır.",
    "Toplam köşegen sayısı n(n − 3) / 2'dir.",
    "Düzgün n-gende bir dış açı 360° / n, bir iç açı 180° − 360° / n'dir.",
    "Düzgün altıgen 6 eşkenar üçgenden oluşur: A = 3a²√3 / 2.",
    "Tek tür düzgün çokgenle döşeme yalnızca eşkenar üçgen, kare ve düzgün altıgenle yapılabilir."
  ],
  pitfalls: [
    "Dış açılar toplamını kenar sayısına bağlı sanmak; her dışbükey çokgende 360°'dir.",
    "Köşegen sayısında 2'ye bölmeyi unutup her köşegeni iki kez saymak.",
    "Kenarları eşit her çokgeni düzgün saymak; açıların da eşit olması gerekir.",
    "Bir köşeden çizilen köşegen sayısı (n − 3) ile toplam köşegen sayısını karıştırmak."
  ],
  examples: [
    {
      q: "Bir düzgün çokgenin bir iç açısı, bir dış açısının 4 katıdır. Bu çokgenin köşegen sayısı kaçtır?",
      a: "Bir köşedeki iç ve dış açı bütünlerdir: iç + dış = 180°. İç = 4 · dış olduğundan 5 · dış = 180° ⇒ dış = 36°.\n\n`n = 360 / 36 = 10`\n\n`Köşegen sayısı = 10 · 7 / 2 = 35`"
    },
    {
      q: "Kenarı 4 cm olan düzgün altıgen biçimindeki bir kaldırım taşının yüzey alanı kaç cm²'dir?",
      a: "Düzgün altıgen, kenarı 4 cm olan 6 eşkenar üçgenden oluşur.\n\n`A = 6 · (4²√3 / 4) = 6 · 4√3 = 24√3 cm²`"
    }
  ],
  quiz: [
    {
      q: "İç açılarının ölçüleri toplamı 1260° olan bir çokgenin köşegen sayısı kaçtır?",
      choices: ["14", "20", "21", "24", "27"],
      answer: 4,
      why: "(n − 2) · 180 = 1260 ⇒ n − 2 = 7 ⇒ n = 9. Köşegen sayısı 9 · 6 / 2 = 27."
    },
    {
      q: "Bir düzgün çokgenin bir dış açısı 30°'dir. Bu çokgenin bir köşesinden kaç köşegen çizilebilir?",
      choices: ["9", "10", "12", "24", "54"],
      answer: 0,
      why: "n = 360 / 30 = 12. Bir köşeden n − 3 = 9 köşegen çizilir. 54, toplam köşegen sayısıdır (12 · 9 / 2)."
    },
    {
      q: "Bir mimar, salonun zeminini tek tür düzgün çokgen biçimli karolarla, karolar arasında boşluk kalmayacak ve karolar üst üste binmeyecek biçimde döşemek istiyor. Elinde düzgün beşgen, düzgün altıgen, düzgün sekizgen, düzgün dokuzgen ve düzgün ongen biçimli karo kalıpları vardır. Mimar hangi kalıbı kullanmalıdır?",
      choices: ["Düzgün beşgen", "Düzgün sekizgen", "Düzgün altıgen", "Düzgün dokuzgen", "Düzgün ongen"],
      answer: 2,
      why: "Bir köşede birleşen açıların toplamı 360° olmalıdır. İç açılar: beşgen 108°, altıgen 120°, sekizgen 135°, dokuzgen 140°, ongen 144°. Yalnızca 120° 360°'yi tam böler (3 · 120° = 360°)."
    },
    {
      q: "Bir saat kulesinin kadranı düzgün çokgen biçimindedir ve bu çokgenin bir iç açısı 150°'dir. Kadranın kenar sayısı kaçtır?",
      choices: ["10", "12", "14", "15", "18"],
      answer: 1,
      why: "Bir dış açı 180 − 150 = 30°'dir. Kenar sayısı 360 / 30 = 12."
    },
    {
      q: "Kenar uzunluğu 6 cm olan düzgün altıgenin alanı kaç cm²'dir?",
      choices: ["18√3", "27√3", "36√3", "54√3", "108√3"],
      answer: 3,
      why: "Düzgün altıgen, kenarı 6 cm olan 6 eşkenar üçgenden oluşur: 6 · (36√3 / 4) = 54√3 cm²."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Çokgenler",
      subtitle: "Açılar, köşegenler ve desenler",
      say: "Merhaba! Bu derste üçgenden altıgene, sekizgenden ongene kadar çokgenlerin açılarını ve köşegenlerini inceleyeceğiz. Fayans ve arı peteği desenlerinin neden yalnızca belli şekillerle yapılabildiğini de birlikte göreceğiz."
    },
    {
      type: "formula",
      title: "İç ve dış açılar",
      formula: "İç açılar toplamı = (n − 2) · 180°",
      note: "Dış açılar toplamı her zaman 360°",
      say: "Bir köşeden çizilen köşegenler çokgeni, kenar sayısının iki eksiği kadar üçgene ayırır. Bu yüzden iç açılar toplamı, n eksi iki çarpı yüz seksen derecedir. Dış açıların toplamı ise kenar sayısı ne olursa olsun üç yüz altmış derecedir."
    },
    {
      type: "formula",
      title: "Köşegen sayısı",
      formula: "n · (n − 3) / 2",
      note: "Bir köşeden n − 3 köşegen çıkar",
      say: "Bir köşe, kendisine ve iki komşusuna köşegen çizemez; bu yüzden her köşeden n eksi üç köşegen çıkar. Her köşegen iki ucundan sayıldığı için toplamı ikiye böleriz. Örneğin sekizgenin yirmi köşegeni vardır."
    },
    {
      type: "compare",
      title: "Düzgün çokgende bir açı",
      left: { label: "Bir dış açı", items: ["360° / n", "Kenar sayısını hemen verir"] },
      right: { label: "Bir iç açı", items: ["180° − 360° / n", "Dış açının bütünleri"] },
      say: "Düzgün bir çokgende bir dış açı, üç yüz altmışın kenar sayısına bölümüdür. Bir iç açı ise bu dış açının bütünleridir. Soruda iç açı verilirse önce dış açıya geç, sonra üç yüz altmışı ona böl."
    },
    {
      type: "example",
      title: "İç açı, dış açının 4 katı",
      q: "Düzgün çokgende iç açı = 4 · dış açı. Köşegen sayısı?",
      a: "dış = 36° ⇒ n = 10 ⇒ 10 · 7 / 2 = 35",
      say: "İç açı ile dış açının toplamı yüz seksen derecedir. İç açı dış açının dört katıysa dış açı otuz altı derece olur. Üç yüz altmışı otuz altıya bölersek on kenar buluruz. On çarpı yedi bölü iki, otuz beş köşegen eder."
    },
    {
      type: "bullets",
      title: "Döşeme koşulu",
      items: ["Bir köşede açılar toplamı 360°", "Eşkenar üçgen: 6 tane", "Kare: 4 tane", "Düzgün altıgen: 3 tane", "Düzgün beşgen döşeyemez"],
      say: "Bir zemini boşluksuz döşemek için bir köşede birleşen açıların toplamı üç yüz altmış derece olmalıdır. Tek tür düzgün çokgenle bunu yalnızca eşkenar üçgen, kare ve düzgün altıgen yapabilir. Düzgün beşgenin yüz sekiz derecelik açısı buna uymaz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["(n − 2) · 180°", "Dış açılar toplamı 360°", "Köşegen: n(n − 3) / 2", "Düzgün altıgen = 6 eşkenar üçgen"],
      say: "Özetleyelim: İç açılar toplamı n eksi iki çarpı yüz seksendir, dış açılar toplamı hep üç yüz altmıştır. Köşegen sayısını formülle bul ve ikiye bölmeyi unutma. Düzgün altıgeni altı eşkenar üçgen olarak düşün. Şimdi mini teste!"
    }
  ]
});

TYT.topic({
  unit: "geo-u4",
  id: "geo-paralelkenar-ozel-dortgenler",
  title: "Paralelkenar, Eşkenar Dörtgen, Dikdörtgen ve Kare",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Paralelkenar ailesindeki dörtgenlerin kenar, açı ve köşegen özelliklerini, alan formüllerini ve bu dörtgenler arasındaki kapsama ilişkisini öğreneceksin.",
  goals: [
    "Paralelkenar, eşkenar dörtgen, dikdörtgen ve karenin köşegen özelliklerini karşılaştırır.",
    "Bu dörtgenlerin alanını uygun formülle hesaplar.",
    "Paralelkenarda köşegenlerle ve iç noktalarla oluşan alan bağıntılarını kullanır.",
    "Dörtgenler arasındaki kapsama ilişkisini gerekçelendirir."
  ],
  sections: [
    {
      h: "Dörtgenlerde genel bilgi ve aile ilişkisi",
      body: "Her dörtgenin iç açıları toplamı **360°**'dir. Karşılıklı kenarları paralel olan dörtgenler bir aile oluşturur:\n\n- Her **kare** hem dikdörtgen hem eşkenar dörtgendir.\n- Her **dikdörtgen** ve her **eşkenar dörtgen** bir paralelkenardır.\n- Tersleri doğru değildir: Her dikdörtgen kare, her paralelkenar dikdörtgen değildir.\n\nBu yüzden paralelkenar için geçerli her özellik dikdörtgen, eşkenar dörtgen ve kare için de geçerlidir. Bir dörtgenin hangi türe ait olduğunu sorgularken en genel özellikten başla, sonra ek koşullara bak.\n\nBir dörtgenin paralelkenar olduğunu göstermek için şu koşullardan **biri** yeterlidir:\n\n- Karşılıklı kenarların ikisi de eşittir.\n- Karşılıklı açıların ikisi de eşittir.\n- Köşegenler birbirini ortalar.\n- Bir çift karşılıklı kenar hem eşit hem paraleldir."
    },
    {
      h: "Paralelkenar",
      body: "Karşılıklı kenarları paralel olan dörtgene **paralelkenar** denir. ABCD paralelkenarında:\n\n- Karşılıklı kenarlar eşittir; karşılıklı açılar eşittir.\n- Ardışık iki açı bütünlerdir: m(A) + m(B) = 180°.\n- Köşegenler birbirini **ortalar** (orta noktaları ortaktır) ama genel olarak eşit ya da dik değildir.\n\nAlan: `A = taban · yükseklik = a · b · sin α` (α, iki komşu kenar arasındaki açı).\n\nAlan bağıntıları çok sorulur. Köşegenler paralelkenarı alanları eşit **4 üçgene** ayırır. İç bölgede alınan herhangi bir P noktası için karşılıklı üçgenlerin alanları toplamı, paralelkenar alanının yarısıdır: `A(PAB) + A(PCD) = A(PBC) + A(PDA)`. Bir kenar üzerindeki bir noktayı karşı kenarın uçlarına birleştiren üçgenin alanı da paralelkenarın yarısıdır."
    },
    {
      h: "Eşkenar dörtgen",
      body: "Dört kenarı eşit olan paralelkenara **eşkenar dörtgen** denir. Paralelkenarın özelliklerine ek olarak:\n\n- Köşegenler birbirini **dik** keser ve ortalar.\n- Köşegenler, köşelerdeki açıların **açıortaylarıdır**.\n\nKöşegenleri e ve f ise `A = e · f / 2` olur. Ayrıca `A = a² · sin α` ve `A = a · h` yazılabilir. Köşegenler dik kesiştiği için yarım köşegenler ile kenar bir dik üçgen oluşturur: `(e/2)² + (f/2)² = a²`.\n\nÖrneğin köşegenleri 12 ve 16 olan eşkenar dörtgende yarım köşegenler 6 ve 8, kenar 10, alan 96 ve çevre 40'tır.\n\n> İpucu: Bir açısı 60° olan eşkenar dörtgen, kısa köşegeniyle iki eşkenar üçgene ayrılır. Bu durumda kısa köşegen kenara eşit, uzun köşegen ise kenarın √3 katıdır."
    },
    {
      h: "Dikdörtgen ve kare",
      body: "Bütün açıları 90° olan paralelkenara **dikdörtgen** denir. Köşegenleri **eşittir** ve birbirini ortalar ama genelde dik değildir. Kenarları a ve b ise: `A = a · b`, köşegen `√(a² + b²)`, çevre `2(a + b)`.\n\nHem dikdörtgen hem eşkenar dörtgen olan dörtgene **kare** denir. Köşegenleri eşittir, birbirini dik keser, ortalar ve açıortaydır. Kenarı a ise köşegen `a√2`, alan `a²` ya da `köşegen² / 2`'dir.\n\n| Özellik | Paralelkenar | Eşkenar dörtgen | Dikdörtgen | Kare |\n| --- | --- | --- | --- | --- |\n| Köşegenler ortalar | Evet | Evet | Evet | Evet |\n| Köşegenler eşit | Hayır | Hayır | Evet | Evet |\n| Köşegenler dik | Hayır | Evet | Hayır | Evet |\n\n> TYT'de nasıl sorulur? Bahçe, oda planı, fotoğraf çerçevesi ya da katlanan kâğıt bağlamında çevre–alan ilişkisi sorulur. Çevresi sabit dikdörtgenler arasında alanı en büyük olan karedir."
    }
  ],
  keyPoints: [
    "Dörtgende iç açılar toplamı 360°'dir.",
    "Paralelkenar: Karşılıklı kenar ve açılar eşit, köşegenler birbirini ortalar; A = a · b · sin α.",
    "Paralelkenarda iç noktayla oluşan karşılıklı üçgenlerin alanları toplamı, alanın yarısıdır.",
    "Eşkenar dörtgen: Köşegenler dik ve açıortay; A = e · f / 2.",
    "Dikdörtgen: Köşegenler eşit; köşegen √(a² + b²).",
    "Kare: Köşegen a√2, alan a² = köşegen² / 2.",
    "Her kare dikdörtgen ve eşkenar dörtgendir; tersi doğru değildir."
  ],
  pitfalls: [
    "Dikdörtgenin köşegenlerini dik sanmak; dik olmaları için kare olması gerekir.",
    "Paralelkenarın köşegenlerini eşit sanmak.",
    "Paralelkenar alanında yükseklik yerine eğik kenarı kullanmak.",
    "Eşkenar dörtgen alanında e · f / 2 yerine e · f yazmak."
  ],
  examples: [
    {
      q: "ABCD paralelkenarında |AB| = 10 cm, |AD| = 6 cm ve m(DAB) = 30°'dir. Paralelkenarın alanı ve D köşesinden [AB] kenarına inen yükseklik kaç cm'dir?",
      a: "`A = |AB| · |AD| · sin 30° = 10 · 6 · 1/2 = 30 cm²`\n\nYükseklik: `h = A / |AB| = 30 / 10 = 3 cm`\n\nKontrol: D'den inen dikmeyle oluşan 30-60-90 üçgeninde 30°'nin karşısındaki kenar, hipotenüs olan 6'nın yarısıdır: 3 cm."
    },
    {
      q: "Çevresi 36 m olan dikdörtgen biçimindeki bir bahçenin uzun kenarı, kısa kenarının 2 katıdır. Bahçenin bir köşesinden karşı köşesine düz bir yol yapılacaktır. Yolun uzunluğu kaç metredir?",
      a: "Kısa kenar a, uzun kenar 2a olsun: 2(a + 2a) = 36 ⇒ a = 6 m. Kenarlar 6 m ve 12 m'dir.\n\n`Köşegen = √(6² + 12²) = √180 = 6√5 m`"
    }
  ],
  quiz: [
    {
      q: "Köşegen uzunlukları 10 cm ve 24 cm olan eşkenar dörtgenin çevresi kaç cm'dir?",
      choices: ["52", "56", "60", "68", "120"],
      answer: 0,
      why: "Köşegenler birbirini dik keser ve ortalar: yarım köşegenler 5 ve 12, kenar √(25 + 144) = 13 cm. Çevre 4 · 13 = 52 cm. 120, alandır."
    },
    {
      q: "Aşağıdakilerden hangisi her dikdörtgen için doğrudur ama her paralelkenar için doğru değildir?",
      choices: ["Karşılıklı kenarları eşittir.", "Köşegenleri birbirini ortalar.", "Köşegenleri birbirine diktir.", "Köşegenleri eşit uzunluktadır.", "Karşılıklı açıları eşittir."],
      answer: 3,
      why: "Köşegenlerin eşit olması dikdörtgenin ek özelliğidir. Karşılıklı kenar ve açıların eşitliği ile köşegenlerin birbirini ortalaması her paralelkenarda vardır; köşegenlerin dik olması ise her dikdörtgende doğru değildir."
    },
    {
      q: "ABCD paralelkenarı biçimindeki bir parkın alanı 2400 m²'dir. Parkın içindeki P noktasına kurulan bir büfeden dört köşeye düz yollar yapılarak park PAB, PBC, PCD ve PDA üçgen bölgelerine ayrılıyor. A(PAB) = 500 m² olduğuna göre A(PCD) kaç m²'dir?",
      choices: ["500", "550", "600", "650", "700"],
      answer: 4,
      why: "Paralelkenarda iç noktayla oluşan karşılıklı üçgenlerin alanları toplamı, toplam alanın yarısıdır: A(PAB) + A(PCD) = 1200 ⇒ A(PCD) = 700 m²."
    },
    {
      q: "Köşegeninin uzunluğu 8√2 cm olan bir karenin alanı kaç cm²'dir?",
      choices: ["32", "48", "64", "96", "128"],
      answer: 2,
      why: "Kenar a ise köşegen a√2 = 8√2 ⇒ a = 8 cm ve alan 64 cm². Ya da köşegen² / 2 = 128 / 2 = 64."
    },
    {
      q: "Bir fotoğrafçı, 20 cm × 30 cm boyutundaki dikdörtgen bir fotoğrafın çevresine her yanda eşit genişlikte x cm'lik bir çerçeve yapıyor. Fotoğraf ve çerçeveyle birlikte oluşan dikdörtgenin alanı 816 cm² olduğuna göre x kaçtır?",
      choices: ["1", "2", "2,5", "3", "4"],
      answer: 1,
      why: "Yeni boyutlar (20 + 2x) ve (30 + 2x)'tir. x = 2 için 24 · 34 = 816 cm² olur. Denklem x² + 25x − 54 = 0 ⇒ (x − 2)(x + 27) = 0 olduğundan pozitif tek çözüm x = 2'dir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Paralelkenar Ailesi",
      subtitle: "Paralelkenar, eşkenar dörtgen, dikdörtgen, kare",
      say: "Merhaba! Bu derste karşılıklı kenarları paralel olan dört dörtgeni bir aile gibi inceleyeceğiz. Hangisinin köşegenleri eşit, hangisininki dik, alanları nasıl bulunur, hepsini tek tek karşılaştıracağız. Bahçe ve çerçeve soruları da bizi bekliyor."
    },
    {
      type: "bullets",
      title: "Aile ilişkisi",
      items: ["Kare ⊂ dikdörtgen ve eşkenar dörtgen", "Dikdörtgen ve eşkenar dörtgen ⊂ paralelkenar", "Tersleri doğru değil"],
      say: "Her kare hem bir dikdörtgen hem de bir eşkenar dörtgendir. Dikdörtgen ve eşkenar dörtgen ise birer paralelkenardır. Ama tersi doğru değildir; her dikdörtgen kare olmak zorunda değildir."
    },
    {
      type: "bullets",
      title: "Paralelkenar",
      items: ["Karşılıklı kenar ve açılar eşit", "Ardışık açılar bütünler", "Köşegenler birbirini ortalar", "A = a · b · sin α"],
      say: "Paralelkenarda karşılıklı kenarlar ve karşılıklı açılar eşittir, ardışık iki açının toplamı yüz seksen derecedir. Köşegenler birbirini ortalar ama genelde eşit ya da dik değildir. Alanı, iki komşu kenarın çarpımı ile aradaki açının sinüsünün çarpımıdır."
    },
    {
      type: "formula",
      title: "Eşkenar dörtgen",
      formula: "A = e · f / 2   ·   (e/2)² + (f/2)² = a²",
      note: "Köşegenler dik, birbirini ortalar ve açıortaydır",
      say: "Eşkenar dörtgenin köşegenleri birbirini dik keser. Bu yüzden alanı, köşegenlerin çarpımının yarısıdır. Yarım köşegenler ile bir kenar bir dik üçgen oluşturur; kenarı Pisagor ile bulursun."
    },
    {
      type: "compare",
      title: "Dikdörtgen ve kare",
      left: { label: "Dikdörtgen", items: ["Köşegenler eşit", "Köşegen = √(a² + b²)", "A = a · b"] },
      right: { label: "Kare", items: ["Köşegenler eşit ve dik", "Köşegen = a√2", "A = a² = köşegen² / 2"] },
      say: "Dikdörtgenin köşegenleri eşittir ama genelde dik değildir; uzunluğunu Pisagor ile bulursun. Karenin köşegenleri hem eşit hem diktir. Karenin köşegeni kenarın kök iki katıdır; alanı ise köşegenin karesinin yarısıdır."
    },
    {
      type: "example",
      title: "Paralelkenarda iç nokta",
      q: "Alan 2400 m², A(PAB) = 500 m². A(PCD) = ?",
      a: "A(PAB) + A(PCD) = 1200 ⇒ A(PCD) = 700 m²",
      say: "Paralelkenarın içindeki bir noktayı köşelere birleştirince karşılıklı iki üçgenin alanları toplamı, bütün alanın yarısı olur. Yarısı bin iki yüz metrekaredir. Beş yüzü çıkarırsak yedi yüz metrekare kalır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Paralelkenar: köşegenler ortalar", "Eşkenar dörtgen: köşegenler dik", "Dikdörtgen: köşegenler eşit", "Kare: hepsi birden"],
      say: "Özetleyelim: Bütün ailede köşegenler birbirini ortalar. Eşkenar dörtgende köşegenler dik, dikdörtgende eşittir. Kare ise bu özelliklerin hepsini birden taşır. Alan formüllerini de bu özelliklerden türetebilirsin. Şimdi mini testle bilgini sına!"
    }
  ]
});

TYT.topic({
  unit: "geo-u4",
  id: "geo-yamuk-deltoit",
  title: "Yamuk ve Deltoit",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Yamukta orta taban ve alan formülünü, ikizkenar ve dik yamuğun özelliklerini, deltoidin köşegen ve alan özelliklerini ve köşegenleri dik dörtgenlerde alan hesabını öğreneceksin.",
  goals: [
    "Yamukta orta tabanı ve alanı hesaplar.",
    "İkizkenar ve dik yamukta yükseklik çizerek Pisagor bağıntısını ve özel üçgenleri kullanır.",
    "Deltoidin köşegen özelliklerinden yararlanarak alanını ve kenarlarını bulur.",
    "Köşegenleri dik olan dörtgenlerde alan bağıntısını uygular."
  ],
  sections: [
    {
      h: "Yamuk ve orta taban",
      body: "Yalnızca iki kenarı paralel olan dörtgene **yamuk** denir. Paralel kenarlara **taban** (alt taban a, üst taban c), paralel olmayan kenarlara **yan kenar**, tabanlar arasındaki uzaklığa **yükseklik** (h) denir.\n\nYan kenarların orta noktalarını birleştiren doğru parçasına **orta taban** denir. Orta taban tabanlara paraleldir ve uzunluğu tabanların ortalamasıdır:\n\n`Orta taban = (a + c) / 2`\n\nAlan ise orta taban ile yüksekliğin çarpımıdır:\n\n`A = (a + c) · h / 2`\n\nAynı yan kenara komşu olan iki açı bütünlerdir: ABCD yamuğunda AB ∥ DC ise m(A) + m(D) = 180° ve m(B) + m(C) = 180° olur. Örneğin tabanları 6 ve 14, yüksekliği 5 olan yamuğun orta tabanı 10, alanı 50 birimkaredir."
    },
    {
      h: "İkizkenar ve dik yamuk",
      body: "Yan kenarları eşit olan yamuğa **ikizkenar yamuk** denir. Taban açıları eşittir ve köşegenlerin uzunlukları eşittir. Üst tabanın uçlarından alt tabana dikmeler indirildiğinde alt tabanın iki ucunda eşit parçalar oluşur; her biri `(a − c) / 2` uzunluğundadır.\n\nYan kenarlarından biri tabanlara dik olan yamuğa **dik yamuk** denir; bu yan kenar aynı zamanda yüksekliktir.\n\nÖrneğin alt tabanı 16, üst tabanı 6 ve yan kenarları 13 olan ikizkenar yamukta uçlarda kalan parçalar (16 − 6) / 2 = 5 olur. Yükseklik `√(13² − 5²) = 12`, alan `(16 + 6) · 12 / 2 = 132` birimkaredir.\n\nHer yamukta iki ayrıntı daha sorulur:\n\n- Köşegenlerin orta tabanı kestiği iki nokta arasındaki uzunluk `(a − c) / 2`'dir.\n- Köşegenler E noktasında kesişirse EAB ve ECD üçgenleri benzerdir; bu yüzden köşegenler tabanlar oranında bölünür: `|AE| / |EC| = a / c`."
    },
    {
      h: "Deltoit",
      body: "İki ayrı çift komşu kenarı eşit olan dörtgene **deltoit** denir. ABCD deltoidinde |AB| = |AD| ve |CB| = |CD| olsun. Bu durumda:\n\n- [AC] köşegeni **simetri eksenidir**; [BD] köşegenini dik keser ve ortalar.\n- [AC], A ve C köşelerindeki açıların açıortayıdır.\n- Simetri ekseni üzerinde olmayan köşelerdeki açılar eşittir: m(B) = m(D).\n\nKöşegenleri dik olduğu için alan:\n\n`A = e · f / 2`\n\nÖrneğin köşegenleri 10 ve 14 olan bir deltoidin alanı 70 birimkaredir. Uçurtmaların çoğu deltoit biçimindedir.\n\n> Dikkat: Deltoitte yalnızca simetri ekseni olan köşegen diğerini ortalar; simetri ekseninin kendisi genellikle ortadan bölünmez."
    },
    {
      h: "Köşegenleri dik dörtgenler ve genel dörtgen",
      body: "Köşegenleri birbirine dik olan **her dörtgenin** alanı `e · f / 2`'dir; eşkenar dörtgen, kare ve deltoit bunun özel durumlarıdır. Köşegenleri dik dörtgende karşılıklı kenarların kareleri toplamı eşittir:\n\n`a² + c² = b² + d²`\n\nKöşegenleri dik olmayan bir dörtgende köşegenler arasındaki açı θ ise `A = (1/2) · e · f · sin θ` kullanılır.\n\nHerhangi bir dörtgenin kenarlarının orta noktaları birleştirildiğinde her zaman bir **paralelkenar** oluşur ve bu paralelkenarın alanı dörtgenin alanının yarısıdır.\n\n> TYT'de nasıl sorulur? Bir sulama kanalının ya da baraj gövdesinin kesiti, uçurtma kumaşı, merdiven basamağı gibi bağlamlarda yükseklik ve alan istenir. Yamukta ilk iş, üst tabanın uçlarından alt tabana dikme indirmektir."
    }
  ],
  keyPoints: [
    "Yamukta orta taban (a + c) / 2, alan (a + c) · h / 2'dir.",
    "Yamukta aynı yan kenara komşu iki açı bütünlerdir.",
    "İkizkenar yamukta taban açıları ve köşegenler eşittir; dikmelerle uçlarda (a − c) / 2'lik parçalar kalır.",
    "Köşegenlerin orta taban üzerinde ayırdığı parça (a − c) / 2'dir; köşegenler tabanlar oranında bölünür.",
    "Deltoitte simetri ekseni olan köşegen, diğer köşegeni dik keser ve ortalar.",
    "Köşegenleri dik her dörtgenin alanı e · f / 2'dir.",
    "Kenar orta noktaları birleştirilince alanı dörtgenin yarısı olan bir paralelkenar oluşur."
  ],
  pitfalls: [
    "Orta tabanı tabanların toplamı sanmak; orta taban, tabanların ortalamasıdır.",
    "Deltoitte iki köşegenin de birbirini ortaladığını sanmak; yalnızca simetri ekseni diğerini ortalar.",
    "İkizkenar yamukta dikmelerin ayırdığı uç parçayı a − c olarak almak; doğrusu (a − c) / 2'dir.",
    "Yamuk alanında yükseklik yerine eğik yan kenarı kullanmak."
  ],
  examples: [
    {
      q: "Bir sulama kanalının kesiti ikizkenar yamuk biçimindedir. Kanalın taban genişliği 4 m, üst genişliği 10 m ve eğimli yan duvarlarının her biri 5 m'dir. Kanalın derinliği kaç metre, kesit alanı kaç m²'dir?",
      a: "Kanalda dar olan taban aşağıdadır. Tabanın uçlarından üst kenara dikmeler çizersen üst kenarın iki ucunda (10 − 4) / 2 = 3 m'lik parçalar kalır.\n\n`Derinlik = √(5² − 3²) = 4 m`\n\n`A = (10 + 4) · 4 / 2 = 28 m²`"
    },
    {
      q: "ABCD deltoidinde |AB| = |AD| = 5 cm, |BD| = 8 cm ve |AC| = 11 cm'dir. Deltoidin alanını ve |CB| uzunluğunu bulunuz.",
      a: "Köşegenler dik olduğundan: `A = 11 · 8 / 2 = 44 cm²`\n\n[AC], [BD]'yi E noktasında ortalar: |BE| = 4 cm. ABE dik üçgeninde `|AE| = √(25 − 16) = 3 cm`, dolayısıyla |EC| = 11 − 3 = 8 cm.\n\n`|CB| = √(8² + 4²) = √80 = 4√5 cm`"
    }
  ],
  quiz: [
    {
      q: "Tabanları 8 cm ve 20 cm olan bir yamuğun alanı 98 cm²'dir. Yamuğun yüksekliği kaç cm'dir?",
      choices: ["6", "7", "8", "9", "14"],
      answer: 1,
      why: "(8 + 20) · h / 2 = 98 ⇒ 14h = 98 ⇒ h = 7 cm."
    },
    {
      q: "ABCD ikizkenar yamuğunda AB ∥ DC, |AB| = 18 cm, |DC| = 8 cm ve m(DAB) = 45°'dir. Yamuğun alanı kaç cm²'dir?",
      choices: ["52", "60", "65", "78", "130"],
      answer: 2,
      why: "D ve C'den [AB]'ye dikmeler inince uçlarda (18 − 8) / 2 = 5 cm kalır. 45° olduğundan oluşan dik üçgenler ikizkenardır: h = 5 cm. Alan (18 + 8) · 5 / 2 = 65 cm²."
    },
    {
      q: "Bir uçurtma, köşegenleri birbirine dik olan deltoit biçiminde kesilmiş bir kumaştan yapılacaktır. Köşegenlerden biri 60 cm, diğeri 90 cm'dir. Kumaşın alanı kaç cm²'dir?",
      choices: ["2700", "3000", "3600", "4500", "5400"],
      answer: 0,
      why: "Köşegenleri dik dörtgende alan e · f / 2 = 60 · 90 / 2 = 2700 cm². 5400, ikiye bölmeyi unutanların bulduğu değerdir."
    },
    {
      q: "ABCD yamuğunda AB ∥ DC, |AB| = 15 cm ve |DC| = 9 cm'dir. Köşegenler E noktasında kesişiyor ve |AC| = 20 cm'dir. Buna göre |AE| kaç cm'dir?",
      choices: ["7,5", "9", "10", "12", "12,5"],
      answer: 4,
      why: "EAB ∼ ECD olduğundan |AE| / |EC| = 15 / 9 = 5 / 3. |AE| = 20 · 5/8 = 12,5 cm."
    },
    {
      q: "Alanı 360 m² olan dörtgen biçimindeki bir arsanın kenarlarının orta noktaları birleştirilerek ortada bir çiçek tarhı oluşturuluyor. Çiçek tarhının alanı kaç m²'dir?",
      choices: ["90", "120", "150", "180", "240"],
      answer: 3,
      why: "Herhangi bir dörtgenin kenar orta noktaları birleştirilince alanı dörtgenin yarısı olan bir paralelkenar oluşur: 360 / 2 = 180 m²."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Yamuk ve Deltoit",
      subtitle: "Paralelkenar olmayan dörtgenler",
      say: "Merhaba! Bu derste yalnızca iki kenarı paralel olan yamuğu ve uçurtma biçimindeki deltoidi inceleyeceğiz. Kanal kesiti, uçurtma kumaşı gibi bağlam sorularının çoğu bu iki şekle dayanır."
    },
    {
      type: "formula",
      title: "Yamukta alan",
      formula: "Orta taban = (a + c) / 2   ·   A = (a + c) · h / 2",
      note: "Aynı yan kenara komşu açılar bütünler",
      say: "Yamukta yan kenarların orta noktalarını birleştiren orta taban, iki tabanın ortalamasıdır. Alan ise orta taban ile yüksekliğin çarpımına eşittir. Aynı yan kenara komşu iki açının toplamı da yüz seksen derecedir."
    },
    {
      type: "steps",
      title: "İkizkenar yamukta yükseklik",
      items: ["Üst tabanın uçlarından dikme indir", "Uçlarda (a − c) / 2 kalır", "Pisagor ya da özel üçgen kullan", "Alan formülüne yerleştir"],
      say: "İkizkenar yamukta üst tabanın uçlarından alt tabana dikme indir. Alt tabanın iki ucunda, taban farkının yarısı kadar parçalar kalır. Yan kenar ile bu parçadan Pisagor ya da özel üçgenle yüksekliği bul, sonra alanı hesapla."
    },
    {
      type: "bullets",
      title: "Deltoit",
      items: ["İki çift komşu kenar eşit", "Simetri ekseni diğer köşegeni dik keser ve ortalar", "Simetri dışındaki açılar eşit", "A = e · f / 2"],
      say: "Deltoitte iki ayrı çift komşu kenar eşittir. Simetri ekseni olan köşegen, diğer köşegeni dik keser ve ortadan böler. Köşegenler dik olduğu için alan, köşegenlerin çarpımının yarısıdır."
    },
    {
      type: "example",
      title: "Kanal kesiti",
      q: "Taban 4 m, üst genişlik 10 m, yan duvarlar 5 m. Derinlik ve alan?",
      a: "Uç parçalar 3 m ⇒ derinlik 4 m ⇒ A = 14 · 4 / 2 = 28 m²",
      say: "Üst genişlik ile taban arasındaki fark altı metredir; her iki yanda üçer metre kalır. Beş metrelik yan duvar ve üç metrelik parçadan derinlik dört metre çıkar. Alan, on dört çarpı dört bölü iki, yani yirmi sekiz metrekaredir."
    },
    {
      type: "compare",
      title: "İki kullanışlı kural",
      left: { label: "Köşegenler dik", items: ["A = e · f / 2", "a² + c² = b² + d²"] },
      right: { label: "Orta noktalar", items: ["Kenar ortaları paralelkenar oluşturur", "Alanı dörtgenin yarısı"] },
      say: "Köşegenleri dik olan her dörtgenin alanı, köşegenlerin çarpımının yarısıdır. Herhangi bir dörtgenin kenar orta noktalarını birleştirirsen bir paralelkenar elde edersin ve onun alanı, dörtgenin alanının yarısıdır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Orta taban = (a + c) / 2", "Yamukta önce dikme indir", "Deltoitte simetri ekseni ortalar", "Köşegenler dikse A = e · f / 2"],
      say: "Özetleyelim: Yamukta orta taban, tabanların ortalamasıdır ve yükseklik için önce dikme indirilir. Deltoitte simetri ekseni diğer köşegeni dik keser. Köşegenleri dik dörtgenlerin alanı köşegenlerin çarpımının yarısıdır. Şimdi mini teste!"
    }
  ]
});

TYT.topic({
  unit: "geo-u5",
  id: "geo-analitik-nokta-dogru",
  title: "Noktanın ve Doğrunun Analitiği",
  minutes: 55,
  level: 2,
  freq: 2,
  summary: "Koordinat düzleminde iki nokta arasındaki uzaklığı, orta noktayı, bir doğru parçasını verilen oranda bölmeyi, doğrunun eğimini ve denklemini, paralel ve dik doğruları öğreneceksin.",
  goals: [
    "Koordinat düzleminde iki nokta arasındaki uzaklığı ve orta noktayı hesaplar.",
    "Bir doğru parçasını verilen oranda bölen noktanın koordinatlarını bulur.",
    "İki noktası ya da bir noktası ve eğimi bilinen doğrunun denklemini yazar.",
    "Eğimleri karşılaştırarak doğruların paralel ya da dik olduğunu yorumlar ve doğrusal modelleri değişim hızıyla açıklar."
  ],
  sections: [
    {
      h: "Koordinat düzlemi ve uzaklık",
      body: "Dik koordinat sisteminde her nokta bir sıralı ikiliyle gösterilir: A(x, y). Birinci bileşene **apsis**, ikinci bileşene **ordinat** denir. Eksenler düzlemi dört bölgeye ayırır: I. bölgede x > 0 ve y > 0; II. bölgede x < 0 ve y > 0; III. bölgede x < 0 ve y < 0; IV. bölgede x > 0 ve y < 0'dır.\n\nİki nokta arasındaki uzaklık Pisagor bağıntısından gelir. A(x₁, y₁) ve B(x₂, y₂) için:\n\n`|AB| = √((x₂ − x₁)² + (y₂ − y₁)²)`\n\nÖrneğin A(1, 2) ile B(7, 10) arasındaki uzaklık √(36 + 64) = 10 birimdir. Bir noktanın orijine uzaklığı √(x² + y²), x eksenine uzaklığı |y|, y eksenine uzaklığı |x|'tir."
    },
    {
      h: "Orta nokta ve oranda bölme",
      body: "[AB] doğru parçasının orta noktası, koordinatların ortalamasıdır:\n\n`M = ((x₁ + x₂) / 2, (y₁ + y₂) / 2)`\n\nP noktası [AB]'yi |AP| : |PB| = m : n oranında bölüyorsa koordinatlar ağırlıklı ortalamayla bulunur:\n\n`P = ((n · x₁ + m · x₂) / (m + n), (n · y₁ + m · y₂) / (m + n))`\n\nÖrneğin A(0, 3) ve B(9, 0) için |AP| : |PB| = 1 : 2 ise P = ((2 · 0 + 1 · 9) / 3, (2 · 3 + 1 · 0) / 3) = (3, 2) olur. P, A'ya daha yakın olduğu için A'nın ağırlığı büyüktür.\n\nÜçgenin ağırlık merkezi, köşelerin koordinatlarının ortalamasıdır: `G = ((x₁ + x₂ + x₃) / 3, (y₁ + y₂ + y₃) / 3)`. ABCD paralelkenarında köşegenler birbirini ortaladığı için karşılıklı köşelerin koordinat toplamları eşittir: x(A) + x(C) = x(B) + x(D) ve y(A) + y(C) = y(B) + y(D)."
    },
    {
      h: "Eğim",
      body: "Bir doğrunun x ekseninin pozitif yönüyle yaptığı açıya **eğim açısı** (α), bu açının tanjantına **eğim** (m) denir. İki noktası bilinen doğrunun eğimi, dikey değişimin yatay değişime oranıdır:\n\n`m = (y₂ − y₁) / (x₂ − x₁)`\n\nEğim, x bir birim arttığında y'nin ne kadar değiştiğini gösterir. Bu yüzden bir yolun yüzde eğimi ya da bir grafikteki değişim hızı gibi bağlamlarda karşına çıkar.\n\n- Eğim pozitifse doğru soldan sağa doğru yükselir; negatifse alçalır.\n- x eksenine paralel doğrunun (y = b) eğimi **0**'dır.\n- y eksenine paralel doğrunun (x = a) eğimi **tanımsızdır**.\n- Eğim açısı 45° ise m = 1, 135° ise m = −1'dir.\n\nÖrneğin A(−1, 2) ve B(3, 10) noktalarından geçen doğrunun eğimi (10 − 2) / (3 − (−1)) = 8 / 4 = 2'dir."
    },
    {
      h: "Doğrunun denklemi; paralel ve dik doğrular",
      body: "Eğimi m olan ve A(x₁, y₁) noktasından geçen doğrunun denklemi:\n\n`y − y₁ = m(x − x₁)`\n\nDenklem `y = mx + n` biçiminde yazıldığında m eğimi, n ise doğrunun y eksenini kestiği noktanın ordinatını verir. `ax + by + c = 0` biçimindeki doğrunun eğimi `−a / b`'dir. Eksenleri (a, 0) ve (0, b) noktalarında kesen doğrunun denklemi `x / a + y / b = 1`'dir.\n\n- **Paralel doğruların** eğimleri eşittir: m₁ = m₂.\n- **Dik doğruların** eğimleri çarpımı −1'dir: m₁ · m₂ = −1.\n\nÖrneğin y = 2x − 1 doğrusuna dik olan ve orijinden geçen doğru `y = −x / 2`'dir. İki doğrunun kesim noktası, denklemlerinin ortak çözümüdür. Bir nokta doğru üzerindeyse koordinatları denklemi sağlar.\n\n> TYT'de nasıl sorulur? Taksi ücreti, su deposunun boşalması ya da sabit hızla giden bir aracın aldığı yol gibi doğrusal modeller tablo ya da grafikle verilir. Eğim değişim hızını, y eksenini kestiği nokta başlangıç değerini gösterir."
    }
  ],
  keyPoints: [
    "|AB| = √((x₂ − x₁)² + (y₂ − y₁)²).",
    "Orta nokta koordinatların ortalamasıdır; ağırlık merkezi üç köşenin koordinatlarının ortalamasıdır.",
    "|AP| : |PB| = m : n ise P = (n · A + m · B) / (m + n); yakın olan ucun ağırlığı büyüktür.",
    "Eğim m = (y₂ − y₁) / (x₂ − x₁) = tan α.",
    "Doğru denklemi: y − y₁ = m(x − x₁); y = mx + n'de n, y eksenini kestiği noktanın ordinatıdır.",
    "ax + by + c = 0 doğrusunun eğimi −a / b'dir.",
    "Paralel doğrularda m₁ = m₂, dik doğrularda m₁ · m₂ = −1.",
    "Yatay doğrunun eğimi 0, düşey doğrunun eğimi tanımsızdır."
  ],
  pitfalls: [
    "Eğimi hesaplarken pay ve paydada noktaların sırasını karıştırmak.",
    "Oranda bölmede ağırlıkları ters yazmak; A'ya yakın nokta için A'nın ağırlığı büyük olmalıdır.",
    "Düşey doğrunun eğimini 0 sanmak; tanımsızdır.",
    "ax + by + c = 0 doğrusunun eğimini a / b almak; eksi işareti unutulmamalıdır."
  ],
  examples: [
    {
      q: "A(2, −1) ve B(6, 7) noktaları veriliyor. [AB]'nin orta noktasından geçen ve AB doğrusuna dik olan doğrunun denklemini bulunuz.",
      a: "Orta nokta: `M = ((2 + 6) / 2, (−1 + 7) / 2) = (4, 3)`\n\nAB'nin eğimi: `(7 − (−1)) / (6 − 2) = 8 / 4 = 2`\n\nDik doğrunun eğimi m · 2 = −1 ⇒ m = −1/2.\n\n`y − 3 = −(1/2)(x − 4) ⇒ y = −x / 2 + 5 ⇒ x + 2y − 10 = 0`\n\nKontrol: M(4, 3) için 4 + 6 − 10 = 0."
    },
    {
      q: "Bir taksinin ücreti, gidilen yolun doğrusal bir fonksiyonudur. 4 km'lik yolculuk 120 TL, 10 km'lik yolculuk 228 TL tutuyor. Taksinin açılış ücreti ve kilometre başına ücreti nedir?",
      a: "Noktalar (4, 120) ve (10, 228) olsun. Eğim kilometre başına ücreti verir:\n\n`m = (228 − 120) / (10 − 4) = 108 / 6 = 18 TL`\n\nAçılış ücreti, doğrunun y eksenini kestiği değerdir: 120 = 18 · 4 + n ⇒ n = 48 TL.\n\nModel: `ücret = 18x + 48`"
    }
  ],
  quiz: [
    {
      q: "A(−2, 5) ve B(4, −3) noktaları arasındaki uzaklık kaç birimdir?",
      choices: ["6", "7", "8", "9", "10"],
      answer: 4,
      why: "|AB| = √((4 − (−2))² + (−3 − 5)²) = √(36 + 64) = 10 birim."
    },
    {
      q: "ABCD paralelkenarının köşeleri A(1, 2), B(5, 3), C(7, 7) ve D(a, b)'dir. Buna göre a + b kaçtır?",
      choices: ["9", "10", "11", "12", "13"],
      answer: 0,
      why: "Köşegenler birbirini ortaladığından A + C = B + D: (1 + 7, 2 + 7) = (5 + a, 3 + b) ⇒ a = 3, b = 6 ve a + b = 9."
    },
    {
      q: "2x − 3y + 6 = 0 doğrusuna paralel olan ve (3, 1) noktasından geçen doğru, y eksenini hangi ordinatlı noktada keser?",
      choices: ["−3", "−2", "−3/2", "−1", "1"],
      answer: 3,
      why: "Verilen doğrunun eğimi −a / b = −2 / (−3) = 2/3. Paralel doğru: y − 1 = (2/3)(x − 3) ⇒ y = (2/3)x − 1. y eksenini (0, −1) noktasında keser."
    },
    {
      q: "Bir su deposundaki su miktarı, musluk açıldıktan sonra zamanla doğrusal olarak azalıyor. Musluk açıldıktan 2 saat sonra depoda 800 L, 5 saat sonra 500 L su bulunuyor. Depo, musluk açıldıktan kaç saat sonra tamamen boşalır?",
      choices: ["8", "9", "10", "11", "12"],
      answer: 2,
      why: "Eğim (500 − 800) / (5 − 2) = −100 L/saat. Başlangıçta 800 + 2 · 100 = 1000 L vardır. Depo 1000 / 100 = 10 saatte boşalır."
    },
    {
      q: "Bir yokuşun profili, yatay uzaklık ve yükseklik metre cinsinden olmak üzere koordinat düzleminde A(0, 0) ve B(250, 20) noktalarını birleştiren doğru parçasıyla modelleniyor. Bir yolun yüzde eğimi, eğiminin 100 ile çarpımıdır. Buna göre bu yokuşun yüzde eğimi kaçtır?",
      choices: ["%5", "%8", "%10", "%12,5", "%20"],
      answer: 1,
      why: "Eğim (20 − 0) / (250 − 0) = 0,08'dir. Yüzde eğim 0,08 · 100 = %8. %12,5 seçeneği, oranı ters kurup 250 / 20 = 12,5 bulanları yakalar."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Noktanın ve Doğrunun Analitiği",
      subtitle: "Geometriyi sayılarla çözmek",
      say: "Merhaba! Bu derste koordinat düzleminde noktalar arasındaki uzaklığı, orta noktayı ve doğrunun denklemini öğreneceğiz. Taksi ücreti, su deposu ya da yokuş eğimi gibi günlük durumları da doğrularla modelleyeceğiz."
    },
    {
      type: "formula",
      title: "İki nokta arası uzaklık",
      formula: "|AB| = √((x₂ − x₁)² + (y₂ − y₁)²)",
      note: "Pisagor bağıntısının koordinatlardaki hâli",
      say: "İki nokta arasındaki uzaklığı bulmak için apsisler farkının karesi ile ordinatlar farkının karesini toplar, sonucun karekökünü alırız. Bu aslında koordinat düzlemine yerleştirilmiş Pisagor bağıntısıdır; yatay ve dikey farklar dik kenarlar olur."
    },
    {
      type: "compare",
      title: "Orta nokta ve oranda bölme",
      left: { label: "Orta nokta", items: ["Koordinatların ortalaması", "((x₁ + x₂) / 2, (y₁ + y₂) / 2)"] },
      right: { label: "m : n oranında bölme", items: ["Ağırlıklı ortalama", "P = (n · A + m · B) / (m + n)"] },
      say: "Orta nokta, iki ucun koordinatlarının ortalamasıdır. Doğru parçası m'ye n oranında bölünüyorsa ağırlıklı ortalama alırız. Noktaya yakın olan ucun ağırlığı daha büyüktür; bu yüzden A'nın yanına n, B'nin yanına m yazılır."
    },
    {
      type: "formula",
      title: "Eğim ve doğru denklemi",
      formula: "m = (y₂ − y₁) / (x₂ − x₁)   ·   y − y₁ = m(x − x₁)",
      note: "y = mx + n: m eğim, n y eksenini kestiği yer",
      say: "Eğim, dikey değişimin yatay değişime oranıdır. Eğimi ve bir noktası bilinen doğrunun denklemini, y eksi y bir eşittir m çarpı x eksi x bir biçiminde yazarız. Denklem y eşittir m x artı n biçimindeyse n, doğrunun y eksenini kestiği yerdir."
    },
    {
      type: "compare",
      title: "Paralel ve dik doğrular",
      left: { label: "Paralel", items: ["Eğimler eşit", "m₁ = m₂"] },
      right: { label: "Dik", items: ["Eğimler çarpımı −1", "m₁ · m₂ = −1"] },
      say: "Paralel doğruların eğimleri eşittir. Dik doğruların eğimlerinin çarpımı ise eksi birdir. Örneğin eğimi iki olan bir doğruya dik doğrunun eğimi eksi bir bölü ikidir. Yani eğimi ters çevirip işaretini değiştiririz."
    },
    {
      type: "example",
      title: "Taksi ücreti",
      q: "4 km 120 TL, 10 km 228 TL. Açılış ücreti?",
      a: "m = 108 / 6 = 18 TL/km; 120 = 18 · 4 + n ⇒ n = 48 TL",
      say: "Altı kilometrelik fark, yüz sekiz liralık fark yaratıyor; demek ki kilometresi on sekiz lira. Dört kilometre yetmiş iki lira eder. Yüz yirmiden yetmiş ikiyi çıkarırsak açılış ücreti kırk sekiz lira çıkar."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Uzaklık: koordinatlarda Pisagor", "Orta nokta: ortalama", "Eğim: dikey değişim / yatay değişim", "Paralel: eşit eğim; dik: çarpım −1"],
      say: "Özetleyelim: Uzaklığı Pisagor ile, orta noktayı ortalamayla buluruz. Eğim, dikey değişimin yatay değişime oranıdır. Paralel doğruların eğimleri eşit, dik doğrularınkinin çarpımı eksi birdir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "geo-u6",
  id: "geo-cemberde-aci-teget-kiris",
  title: "Çemberde Açı, Teğet ve Kiriş",
  minutes: 50,
  level: 3,
  freq: 2,
  summary: "Çemberin temel elemanlarını, merkez ve çevre açıların gördükleri yaylarla ilişkisini, teğetin yarıçapa dikliğini ve kirişlerin özelliklerini öğreneceksin.",
  goals: [
    "Çemberin merkez, yarıçap, çap, kiriş, yay ve teğet gibi elemanlarını ayırt eder.",
    "Merkez, çevre, teğet–kiriş, iç ve dış açıların ölçüsünü gördükleri yaylarla ilişkilendirir.",
    "Teğetin değme noktasındaki yarıçapa dik olduğunu ve dış noktadan çizilen teğet parçalarının eşitliğini kullanır.",
    "Merkezden kirişe inen dikmeyle kiriş uzunluğunu ve merkeze uzaklığı hesaplar."
  ],
  sections: [
    {
      h: "Çemberin elemanları",
      body: "Düzlemde sabit bir noktaya (merkez, O) eşit uzaklıktaki noktaların kümesine **çember** denir. Bu uzaklık **yarıçaptır** (r).\n\n- **Kiriş:** Çember üzerindeki iki noktayı birleştiren doğru parçası.\n- **Çap:** Merkezden geçen kiriş; en uzun kiriştir ve uzunluğu 2r'dir.\n- **Yay:** Çember üzerindeki iki nokta arasında kalan çember parçası. Tam çember 360°'lik bir yaydır.\n- **Teğet:** Çemberle yalnızca bir ortak noktası (değme noktası) olan doğru.\n- **Kesen:** Çemberi iki noktada kesen doğru.\n\nÇember bir eğridir; çember ile iç bölgesinin birleşimine **daire** denir. Bu yüzden \"çemberin uzunluğu\" ama \"dairenin alanı\" deriz.\n\nBir doğrunun çembere göre durumu, merkezin doğruya uzaklığı d ile belirlenir: d > r ise doğru çemberi kesmez, d = r ise teğettir, d < r ise çemberi iki noktada keser."
    },
    {
      h: "Çemberde açılar",
      body: "Çemberdeki açıların ölçüsü, gördükleri (kolları arasında kalan) yayların ölçüsüyle belirlenir:\n\n| Açı | Köşesi | Ölçüsü |\n| --- | --- | --- |\n| Merkez açı | Merkezde | Gördüğü yay |\n| Çevre açı | Çember üzerinde | Gördüğü yayın yarısı |\n| Teğet–kiriş açısı | Değme noktasında | Gördüğü yayın yarısı |\n| İç açı | Çemberin içinde | Gördüğü iki yayın toplamının yarısı |\n| Dış açı | Çemberin dışında | Gördüğü iki yayın farkının yarısı |\n\nBu tablodan önemli sonuçlar çıkar:\n\n- Aynı yayı gören çevre açılar eşittir.\n- **Çapı gören çevre açı 90°'dir.** Bir üçgenin bir kenarı çevrel çemberin çapıysa üçgen dik üçgendir.\n- Aynı yayı gören teğet–kiriş açısı ile çevre açı eşittir.\n- Köşeleri çember üzerinde olan dörtgende (**kirişler dörtgeni**) karşılıklı açılar bütünlerdir; bu yüzden bir dış açı, karşısındaki iç açıya eşittir.\n\nÖrneğin 100°'lik yayı gören merkez açı 100°, aynı yayı gören çevre açı 50°'dir."
    },
    {
      h: "Teğetin özellikleri",
      body: "Teğet, değme noktasındaki **yarıçapa diktir**. Bu diklik, çember sorularında Pisagor bağıntısını kullanmanın anahtarıdır.\n\nÇemberin dışındaki bir P noktasından çembere iki teğet çizildiğinde değme noktaları A ve B ise:\n\n- Teğet parçaları eşittir: `|PA| = |PB|`.\n- [PO], APB açısının açıortayıdır.\n- `m(APB) + m(AOB) = 180°` olur, çünkü PAOB dörtgeninde A ve B'deki açılar 90°'dir.\n\nÖrneğin yarıçapı 5 olan çemberin merkezine 13 birim uzaklıktaki bir noktadan çizilen teğet parçası `√(13² − 5²) = 12` birimdir.\n\nKenarlarının hepsi bir çembere teğet olan dörtgende (**teğetler dörtgeni**) karşılıklı kenarların toplamları eşittir: a + c = b + d. Bu, her köşeden çizilen iki teğet parçasının eşit olmasından gelir."
    },
    {
      h: "Kirişin özellikleri ve kuvvet",
      body: "Merkezden bir kirişe inen dikme **kirişi ortalar**. Yarıçapı r olan çemberde merkeze uzaklığı d olan kirişin uzunluğu:\n\n`Kiriş = 2 · √(r² − d²)`\n\nMerkeze eşit uzaklıktaki kirişler eşit uzunluktadır; kiriş merkeze yaklaştıkça uzar. Paralel iki kirişin arasında kalan yaylar eşittir.\n\nÇemberin içinde kesişen iki kirişte parçaların çarpımları eşittir: [AB] ve [CD] kirişleri E'de kesişirse `|EA| · |EB| = |EC| · |ED|`. Dışarıdaki bir P noktasından çizilen PT teğeti ve çemberi A ile B'de kesen bir kesen için `|PT|² = |PA| · |PB|` olur.\n\n> TYT'de nasıl sorulur? Bisiklet tekerleği, köprü kemeri, dairesel havuz ya da masa örtüsü gibi bağlamlarda kiriş uzunluğu, teğet uzunluğu ya da çevre açı sorulur. Merkezi kirişin uçlarına birleştirmek çoğu zaman bir ikizkenar üçgen verir."
    }
  ],
  keyPoints: [
    "Merkez açı gördüğü yaya, çevre açı ve teğet–kiriş açısı gördüğü yayın yarısına eşittir.",
    "Çapı gören çevre açı 90°'dir.",
    "İç açı, gördüğü yayların toplamının yarısı; dış açı, gördüğü yayların farkının yarısıdır.",
    "Kirişler dörtgeninde karşılıklı açılar bütünlerdir.",
    "Teğet, değme noktasındaki yarıçapa diktir; dış noktadan çizilen teğet parçaları eşittir.",
    "Merkezden kirişe inen dikme kirişi ortalar: Kiriş = 2√(r² − d²).",
    "Kesişen kirişlerde |EA| · |EB| = |EC| · |ED|; teğet ve kesende |PT|² = |PA| · |PB|."
  ],
  pitfalls: [
    "Çevre açıyı gördüğü yaya eşit almak; çevre açı yayın yarısıdır.",
    "Dış açıda yayları toplamak; dış açı yayların farkının yarısıdır.",
    "Teğet sorularında değme noktasına yarıçap çizmeyi unutup dik açıyı kaçırmak.",
    "Çember ile daireyi karıştırmak: Çember bir eğri, daire ise bir bölgedir."
  ],
  examples: [
    {
      q: "Merkezi O olan çemberde A ve B noktaları çember üzerindedir ve m(AOB) = 110°'dir. C noktası büyük AB yayı üzerindeyse m(ACB) kaç derecedir? C noktası küçük AB yayı üzerinde olsaydı m(ACB) kaç derece olurdu?",
      a: "C büyük yay üzerindeyse ACB açısı küçük AB yayını (110°) görür:\n\n`m(ACB) = 110° / 2 = 55°`\n\nC küçük yay üzerindeyse ACB açısı büyük AB yayını görür; bu yay 360° − 110° = 250°'dir:\n\n`m(ACB) = 250° / 2 = 125°`\n\nKontrol: 55° + 125° = 180°; çünkü A, C, B ve öteki yaydaki nokta bir kirişler dörtgeni oluşturur."
    },
    {
      q: "Yarıçapı 10 cm olan bir çemberde, merkeze uzaklığı 6 cm olan kirişin uzunluğu kaç cm'dir?",
      a: "Merkezden kirişe inen dikme kirişi ortalar ve bir dik üçgen oluşur: hipotenüs r = 10, bir dik kenar d = 6.\n\n`Yarım kiriş = √(10² − 6²) = 8 cm`\n\n`Kiriş = 2 · 8 = 16 cm`"
    }
  ],
  quiz: [
    {
      q: "Bir çemberde [AB] çaptır ve C noktası çember üzerindedir. m(CAB) = 34° olduğuna göre m(CBA) kaç derecedir?",
      choices: ["34", "46", "52", "56", "68"],
      answer: 3,
      why: "Çapı gören çevre açı 90°'dir: m(ACB) = 90°. ABC üçgeninde m(CBA) = 180 − 90 − 34 = 56°."
    },
    {
      q: "Çemberin dışındaki bir P noktasından çizilen iki kesen, çemberi sırasıyla A, B ve C, D noktalarında kesiyor; A ve C noktaları P'ye daha yakındır. P'den uzak olan BD yayının ölçüsü 130°, P'ye yakın olan AC yayının ölçüsü 40°'dir. Buna göre m(APC) kaç derecedir?",
      choices: ["25", "30", "35", "40", "45"],
      answer: 4,
      why: "Dış açı, gördüğü yayların farkının yarısıdır: (130 − 40) / 2 = 45°. Yayları toplayıp yarıya bölen kişi 85° bulur."
    },
    {
      q: "Yarıçapı 13 cm olan dairesel bir masa örtüsünde, örtünün bir kenarından öbür kenarına uzanan düz bir dikiş vardır ve dikişin merkeze uzaklığı 5 cm'dir. Dikişin uzunluğu kaç cm'dir?",
      choices: ["12", "24", "25", "26", "28"],
      answer: 1,
      why: "Dikiş bir kiriştir. Yarım kiriş √(13² − 5²) = 12 cm, kiriş 2 · 12 = 24 cm. 12 cm bulan, ikiyle çarpmayı unutmuştur; 26 cm çaptır."
    },
    {
      q: "Yarıçapı 6 m olan dairesel bir havuzun merkezinden 10 m uzakta duran bir bahçıvan, düz bir hortumu havuzun kenarına teğet olacak biçimde uzatıyor. Bahçıvanın bulunduğu noktadan hortumun havuza değdiği noktaya kadar olan uzunluk kaç metredir?",
      choices: ["8", "9", "10", "12", "16"],
      answer: 0,
      why: "Teğet, değme noktasındaki yarıçapa diktir. Hipotenüs 10 m, bir dik kenar 6 m: teğet parçası √(100 − 36) = 8 m."
    },
    {
      q: "Köşeleri bir çember üzerinde olan ABCD dörtgeninde m(A) = 3x + 10° ve m(C) = 2x + 20°'dir. Buna göre m(A) kaç derecedir?",
      choices: ["80", "90", "100", "110", "120"],
      answer: 2,
      why: "Kirişler dörtgeninde karşılıklı açılar bütünlerdir: 5x + 30 = 180 ⇒ x = 30. m(A) = 3 · 30 + 10 = 100°."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Çemberde Açı, Teğet ve Kiriş",
      subtitle: "Yaylar açıları belirler",
      say: "Merhaba! Bu derste çemberin elemanlarını tanıyacak, çemberdeki açıların gördükleri yaylarla nasıl ilişkili olduğunu öğreneceğiz. Teğet ve kiriş özellikleri sayesinde de Pisagor bağıntısını çember sorularına taşıyacağız."
    },
    {
      type: "bullets",
      title: "Çemberin elemanları",
      items: ["Yarıçap ve çap", "Kiriş: çember üzerindeki iki noktayı birleştirir", "Teğet: tek ortak nokta", "Çember eğri, daire bölge"],
      say: "Çap, merkezden geçen ve yarıçapın iki katı olan en uzun kiriştir. Kiriş, çember üzerindeki iki noktayı birleştirir. Teğet, çemberle yalnızca bir noktada buluşan doğrudur. Çember bir eğri, daire ise bu eğrinin içiyle birlikte oluşan bölgedir."
    },
    {
      type: "compare",
      title: "Merkez açı ve çevre açı",
      left: { label: "Merkez açı", items: ["Köşesi merkezde", "Gördüğü yaya eşit"] },
      right: { label: "Çevre açı", items: ["Köşesi çember üzerinde", "Gördüğü yayın yarısı", "Çapı gören çevre açı 90°"] },
      say: "Köşesi merkezde olan açı, gördüğü yaya eşittir. Köşesi çember üzerinde olan çevre açı ise gördüğü yayın yarısıdır. Bu yüzden çapı gören her çevre açı doksan derecedir."
    },
    {
      type: "formula",
      title: "İç ve dış açı",
      formula: "İç açı = (yay₁ + yay₂) / 2   ·   Dış açı = (büyük yay − küçük yay) / 2",
      note: "Teğet–kiriş açısı da gördüğü yayın yarısı",
      say: "Köşesi çemberin içinde olan açı, gördüğü iki yayın toplamının yarısıdır. Köşesi çemberin dışında olan açı ise büyük yaydan küçük yayı çıkarıp ikiye bölerek bulunur. Teğet ile kirişin oluşturduğu açı da gördüğü yayın yarısıdır."
    },
    {
      type: "bullets",
      title: "Teğetin sırları",
      items: ["Teğet ⊥ yarıçap", "Dış noktadan iki teğet parçası eşit", "Teğetler dörtgeninde a + c = b + d"],
      say: "Teğet, değme noktasındaki yarıçapa diktir; bu yüzden teğet sorularında hep bir dik üçgen ararız. Dışarıdaki bir noktadan çizilen iki teğet parçası eşittir. Kenarları çembere teğet olan dörtgende karşılıklı kenarların toplamları eşittir."
    },
    {
      type: "example",
      title: "Kiriş uzunluğu",
      q: "r = 10 cm, kirişin merkeze uzaklığı 6 cm. Kiriş = ?",
      a: "Yarım kiriş = √(100 − 36) = 8 ⇒ kiriş = 16 cm",
      say: "Merkezden kirişe indirilen dikme kirişi ortalar ve bir dik üçgen oluşur. Yarıçap on, uzaklık altı olunca yarım kiriş Pisagor ile sekiz santimetre çıkar. Kirişin tamamı on altı santimetredir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Merkez açı = yay, çevre açı = yay / 2", "Çapı gören açı 90°", "Teğet yarıçapa dik", "Kiriş = 2√(r² − d²)"],
      say: "Özetleyelim: Merkez açı gördüğü yaya, çevre açı onun yarısına eşittir. Çapı gören çevre açı doksan derecedir. Teğet yarıçapa diktir ve merkezden kirişe inen dikme kirişi ortalar. Şimdi mini teste geçelim!"
    }
  ]
});

TYT.topic({
  unit: "geo-u6",
  id: "geo-daire-alan-cevre",
  title: "Daire: Çevre, Alan ve Daire Dilimi",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Çemberin uzunluğunu, dairenin alanını, yay uzunluğunu, daire diliminin ve halkanın alanını hesaplamayı ve bunları tekerlek, saat, sulama ve pizza gibi günlük durumlarda kullanmayı öğreneceksin.",
  goals: [
    "Çemberin uzunluğunu ve dairenin alanını yarıçaptan hesaplar.",
    "Merkez açısı verilen yayın uzunluğunu ve daire diliminin alanını orantıyla bulur.",
    "Halka ve taralı bölge alanlarını şekil parçalarının toplamı ya da farkı olarak hesaplar.",
    "Tekerlek dönüşü ve fiyat–alan karşılaştırması gibi bağlamlarda sonuçları yorumlar."
  ],
  sections: [
    {
      h: "Çemberin uzunluğu ve dairenin alanı",
      body: "Bir çemberin uzunluğunun çapına oranı her çember için aynıdır ve bu sabit **π** ile gösterilir. π irrasyonel bir sayıdır ve yaklaşık 3,14'tür; sorularda çoğu zaman π = 3 ya da π = 22/7 alınması istenir. Yarıçapı r olan çember ve daire için:\n\n`Çevre = 2πr`  ve  `Alan = πr²`\n\nYarıçap 2 katına çıkarsa çevre 2 katına, alan ise **4 katına** çıkar; çünkü alan yarıçapın karesiyle orantılıdır. Örneğin yarıçapı 5 cm olan dairenin çevresi 10π cm, alanı 25π cm²'dir.\n\n> Dikkat: Soruda çap verilmişse önce yarıçapa geç. Çapı 12 cm olan dairenin alanı 144π değil, 36π cm²'dir."
    },
    {
      h: "Yay uzunluğu ve daire dilimi",
      body: "Merkez açısı α olan bir yay, tam çemberin α / 360°'si kadardır. Bu yüzden:\n\n`Yay uzunluğu = 2πr · α / 360°`\n\n`Dilim alanı = πr² · α / 360°`\n\nDaire dilimi, iki yarıçap ve aralarındaki yaydan oluşan bölgedir. Dilimin çevresi sorulursa yay uzunluğuna **iki yarıçapı eklemeyi** unutma.\n\nÖrneğin yarıçapı 6 cm olan dairede merkez açısı 60° olan dilim için yay uzunluğu 2π · 6 · 60 / 360 = 2π cm, dilim alanı 36π · 60 / 360 = 6π cm² ve dilimin çevresi (2π + 12) cm'dir.\n\nKısa yol: Yay uzunluğu ℓ ise `Dilim alanı = ℓ · r / 2` olur. Dilimi, tabanı yay ve yüksekliği yarıçap olan bir üçgen gibi düşünebilirsin."
    },
    {
      h: "Halka ve taralı alanlar",
      body: "Aynı merkezli iki çember arasında kalan bölgeye **daire halkası** denir. Yarıçaplar R ve r (R > r) ise:\n\n`Halka alanı = π(R² − r²)`\n\nBüyük çemberin, küçük çembere teğet olan kirişinin uzunluğu 2k ise Pisagor bağıntısından R² − r² = k² olur. Bu durumda halkanın alanı yalnızca πk²'dir; yarıçapları bilmeden alanı bulabilirsin.\n\nTaralı alan sorularında genel yöntem, taralı bölgeyi alanı bilinen şekillerin **toplamı ya da farkı** olarak yazmaktır. Örneğin kenarı 4 cm olan bir karenin içine çizilebilen en büyük dairenin yarıçapı 2 cm'dir; karenin içinde kalıp dairenin dışında kalan bölgenin alanı `(16 − 4π) cm²`'dir."
    },
    {
      h: "Günlük hayatta daire",
      body: "Kaymadan dönen bir tekerlek, bir tam turda çevresi kadar yol alır. Yarıçapı 35 cm olan bir tekerlek (π = 22/7 alındığında) bir turda 2 · 22/7 · 35 = 220 cm ilerler; 1100 m yol için 500 tur atar.\n\nDöner bir fıskiye 90°'lik bir açıyla ve 10 m menzille suluyorsa suladığı alan çeyrek dairedir: 100π / 4 = 25π m².\n\nPizza karşılaştırmaları da sık sorulur: Çapı 30 cm olan pizzanın alanı, çapı 20 cm olanınkinin 2,25 katıdır; çünkü alanlar oranı (30 / 20)² = 9/4 olur. Büyük pizzanın fiyatı küçüğün 2,25 katından azsa birim alanı daha ucuzdur.\n\n> TYT'de nasıl sorulur? Tekerlek, saat kolu, koşu pisti, bahçe sulama ve pizza dilimi gibi bağlamlar kullanılır. π yerine hangi değerin alınacağını sorudan oku ve birimleri (cm, m) eşitle."
    }
  ],
  keyPoints: [
    "Çevre = 2πr, alan = πr².",
    "Yay uzunluğu = 2πr · α / 360°, dilim alanı = πr² · α / 360°.",
    "Dilim alanı = yay uzunluğu · r / 2.",
    "Dilimin çevresi = yay uzunluğu + 2r.",
    "Halka alanı = π(R² − r²); küçük çembere teğet büyük kirişin yarısı k ise alan πk²'dir.",
    "Yarıçap k katına çıkarsa çevre k, alan k² katına çıkar."
  ],
  pitfalls: [
    "Çap ile yarıçapı karıştırmak.",
    "Dilimin çevresinde iki yarıçapı eklemeyi unutmak.",
    "Alanlar oranını yarıçaplar oranına eşit sanmak; alanlar oranı yarıçaplar oranının karesidir.",
    "Birimleri eşitlemeden (cm ile m) tur sayısı hesaplamak."
  ],
  examples: [
    {
      q: "Bir saatin yelkovanı 12 cm uzunluğundadır. Yelkovanın ucu 20 dakikada kaç cm yol alır ve bu sürede yelkovanın taradığı alan kaç cm²'dir? (π = 3 alınız.)",
      a: "Yelkovan 60 dakikada 360° döner; 20 dakikada 120° döner.\n\n`Yay = 2 · 3 · 12 · 120 / 360 = 24 cm`\n\n`Dilim alanı = 3 · 12² · 120 / 360 = 144 cm²`\n\nKontrol: ℓ · r / 2 = 24 · 12 / 2 = 144 cm²."
    },
    {
      q: "Aynı merkezli iki çemberden büyüğünün, küçük çembere teğet olan bir kirişinin uzunluğu 16 cm'dir. İki çember arasında kalan halkanın alanı kaç cm²'dir?",
      a: "Kirişin orta noktası değme noktasıdır; merkezden değme noktasına çizilen yarıçap kirişe diktir. Yarım kiriş k = 8 cm olur ve Pisagor bağıntısından R² − r² = 8² = 64.\n\n`Halka alanı = π(R² − r²) = 64π cm²`"
    }
  ],
  quiz: [
    {
      q: "Yarıçapı 9 cm olan bir dairede merkez açısı 80° olan daire diliminin alanı kaç cm²'dir?",
      choices: ["9π", "12π", "18π", "24π", "36π"],
      answer: 2,
      why: "Dilim alanı = πr² · α / 360 = 81π · 80 / 360 = 81π · 2/9 = 18π cm²."
    },
    {
      q: "Çapı 70 cm olan bir bisiklet tekerleği kaymadan 44 m yol alıyor. Tekerlek kaç tam tur dönmüştür? (π = 22/7 alınız.)",
      choices: ["10", "20", "22", "40", "44"],
      answer: 1,
      why: "Bir turda alınan yol çevre kadardır: π · 70 = 22/7 · 70 = 220 cm. 44 m = 4400 cm; 4400 / 220 = 20 tur. 70'i yarıçap sanan kişi 10 tur bulur."
    },
    {
      q: "Bir pizzacıda çapı 24 cm olan orta boy pizza 150 TL, çapı 36 cm olan büyük boy pizza 300 TL'dir. Büyük pizzanın alanı orta pizzanın alanının kaç katıdır ve hangisinin birim alanı daha ucuzdur?",
      choices: ["1,5 katı; orta boyun", "1,5 katı; büyük boyun", "2,25 katı; orta boyun", "2,25 katı; büyük boyun", "3 katı; büyük boyun"],
      answer: 3,
      why: "Alanlar oranı (36 / 24)² = (3/2)² = 2,25'tir. Büyük pizza 2 kat fiyata 2,25 kat alan verdiği için birim alanı daha ucuzdur."
    },
    {
      q: "Yarıçapları 7 cm ve 3 cm olan aynı merkezli iki çember arasında kalan halkanın alanı kaç cm²'dir?",
      choices: ["4π", "16π", "21π", "36π", "40π"],
      answer: 4,
      why: "Halka alanı π(R² − r²) = π(49 − 9) = 40π cm². 16π bulan, yarıçaplar farkının karesini almıştır."
    },
    {
      q: "Çevresi 20π cm olan bir dairede merkez açısı 72° olan yayın uzunluğu kaç cm'dir?",
      choices: ["4π", "5π", "6π", "8π", "10π"],
      answer: 0,
      why: "72°, tam açının 72 / 360 = 1/5'idir. Yay uzunluğu 20π / 5 = 4π cm."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Daire",
      subtitle: "Çevre, alan ve dilim",
      say: "Merhaba! Bu derste çemberin uzunluğunu, dairenin alanını ve bir dairenin dilimlerini hesaplamayı öğreneceğiz. Bisiklet tekerleğinden pizza dilimine kadar pek çok günlük durumu bu formüllerle çözeceğiz."
    },
    {
      type: "formula",
      title: "Temel formüller",
      formula: "Çevre = 2πr   ·   Alan = πr²",
      note: "π ≈ 3,14; soruda verilen değeri kullan",
      say: "Yarıçapı r olan çemberin uzunluğu iki pi r, dairenin alanı ise pi r karedir. Pi yaklaşık üç virgül on dörttür ama soruda üç ya da yirmi iki bölü yedi alınması istenebilir. Çap verilirse önce yarıya böl."
    },
    {
      type: "formula",
      title: "Yay ve dilim",
      formula: "Yay = 2πr · α / 360°   ·   Dilim alanı = πr² · α / 360°",
      note: "Dilim alanı = yay · r / 2",
      say: "Merkez açısı alfa olan yay, tam çemberin alfa bölü üç yüz altmışı kadardır. Dilim alanı da tam dairenin aynı kesri kadardır. Yay uzunluğunu biliyorsan dilim alanını, yay ile yarıçapın çarpımının yarısı olarak da bulabilirsin."
    },
    {
      type: "compare",
      title: "Yarıçap büyürse",
      left: { label: "Çevre", items: ["Yarıçapla doğru orantılı", "r iki katına çıkarsa 2 kat"] },
      right: { label: "Alan", items: ["Yarıçapın karesiyle orantılı", "r iki katına çıkarsa 4 kat"] },
      say: "Yarıçap iki katına çıkınca çevre de iki katına çıkar. Alan ise yarıçapın karesiyle büyüdüğü için dört katına çıkar. Pizza fiyatı ve tekerlek karşılaştırmalarında bu farkı sakın kaçırma."
    },
    {
      type: "example",
      title: "Saatin yelkovanı",
      q: "Yelkovan 12 cm, 20 dakika geçiyor (π = 3). Uç ne kadar yol alır?",
      a: "120° döner ⇒ yay = 2 · 3 · 12 · 120 / 360 = 24 cm",
      say: "Yelkovan altmış dakikada tam tur, yani üç yüz altmış derece döner. Yirmi dakikada yüz yirmi derece döner; bu da tam turun üçte biridir. Çevre yetmiş iki santimetre olduğu için uç yirmi dört santimetre yol alır."
    },
    {
      type: "bullets",
      title: "Halka ve taralı alan",
      items: ["Halka = π(R² − r²)", "Küçüğe teğet kiriş 2k ise halka = πk²", "Taralı alan = bilinen alanların farkı"],
      say: "Aynı merkezli iki çember arasındaki halkanın alanı, büyük dairenin alanından küçüğünü çıkararak bulunur. Büyük çemberin küçüğe teğet kirişi iki k ise halka alanı doğrudan pi k karedir. Taralı alanları da bilinen alanların farkı olarak yaz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Çevre 2πr, alan πr²", "Dilim = tam dairenin α / 360°'si", "Dilim çevresine 2r ekle", "Alan oranı = yarıçap oranının karesi"],
      say: "Özetleyelim: Çevre iki pi r, alan pi r karedir. Yay ve dilim, tam dairenin merkez açısıyla orantılı bir parçasıdır. Dilimin çevresine iki yarıçapı eklemeyi unutma. Alanlar yarıçapın karesiyle değişir. Şimdi mini teste!"
    }
  ]
});

TYT.topic({
  unit: "geo-u7",
  id: "geo-prizma-silindir",
  title: "Prizmalar ve Silindir",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Dikdörtgenler prizması, küp ve silindirin yüzey alanını ve hacmini, cisim köşegenini ve bu formülleri su doldurma, ambalaj gibi günlük problemlerde kullanmayı öğreneceksin.",
  goals: [
    "Dik prizma ve silindirin hacmini taban alanı ile yüksekliğin çarpımı olarak hesaplar.",
    "Dikdörtgenler prizması ve küpün yüzey alanını ve cisim köşegenini bulur.",
    "Silindirin yanal alanını açınımından yorumlayarak hesaplar.",
    "Su seviyesi, ambalaj ve kapasite problemlerinde hacim ile alanı karşılaştırır."
  ],
  sections: [
    {
      h: "Prizmanın genel mantığı",
      body: "Birbirine paralel ve eş iki tabandan ve bu tabanları birleştiren yan yüzlerden oluşan cisme **prizma** denir. Yan yüzleri tabana dik olan prizmaya **dik prizma** denir; TYT'de genellikle dik prizmalar kullanılır. Prizma, tabanının biçimine göre adlandırılır: üçgen prizma, kare prizma, altıgen prizma gibi.\n\nTüm dik prizmalar ve silindir için iki temel formül vardır:\n\n`Hacim = Taban alanı · yükseklik`\n\n`Yüzey alanı = 2 · Taban alanı + Yanal alan`\n\nYanal alan, prizmanın açınımında bir dikdörtgendir: eni tabanın çevresi, boyu prizmanın yüksekliğidir. Yani `Yanal alan = Taban çevresi · yükseklik`.\n\nÖrneğin tabanı kenarları 6, 8 ve 10 cm olan bir dik üçgen ve yüksekliği 5 cm olan üçgen dik prizmada taban alanı 24 cm², taban çevresi 24 cm'dir. Hacim 24 · 5 = 120 cm³, yanal alan 24 · 5 = 120 cm², yüzey alanı 2 · 24 + 120 = 168 cm²'dir."
    },
    {
      h: "Dikdörtgenler prizması ve küp",
      body: "Ayrıtları a, b ve c olan **dikdörtgenler prizması** için:\n\n- Hacim: `V = a · b · c`\n- Yüzey alanı: `A = 2(ab + ac + bc)`\n- Cisim köşegeni: `e = √(a² + b² + c²)`\n\nAyrıtı a olan **küp**, bütün ayrıtları eşit bir dikdörtgenler prizmasıdır: `V = a³`, `A = 6a²`, cisim köşegeni `a√3`, yüzey köşegeni `a√2`.\n\nDikdörtgenler prizmasının 8 köşesi, 12 ayrıtı ve 6 yüzü vardır. Bir küpün ayrıtı 2 katına çıkarsa yüzey alanı 4 katına, hacmi 8 katına çıkar.\n\nÖrneğin boyutları 2, 3 ve 6 cm olan prizmanın hacmi 36 cm³, yüzey alanı 2(6 + 12 + 18) = 72 cm², cisim köşegeni √(4 + 9 + 36) = 7 cm'dir."
    },
    {
      h: "Silindir",
      body: "Tabanları eş ve paralel iki daire olan cisme **silindir** denir. Taban yarıçapı r, yüksekliği h olan dik silindir için:\n\n- Hacim: `V = πr²h`\n- Yanal alan: `2πrh` (açınımda eni 2πr, boyu h olan bir dikdörtgen)\n- Yüzey alanı: `2πr² + 2πrh = 2πr(r + h)`\n\nÖrneğin yarıçapı 3 cm, yüksekliği 10 cm olan silindirin hacmi 90π cm³, yanal alanı 60π cm², yüzey alanı 78π cm²'dir.\n\n> Dikkat: Kapağı olmayan bir kap ya da boru söz konusuysa yüzey alanına yalnızca var olan yüzleri kat. Ağzı açık bir silindir bardakta tek taban, boruda ise hiç taban yoktur."
    },
    {
      h: "Su seviyesi ve kapasite problemleri",
      body: "Hacim problemlerinde en sık kullanılan fikir şudur: **Suya tamamen batan bir cismin hacmi, yükselen suyun hacmine eşittir.** Taban alanı S olan bir kaba bırakılan cisim suyu h kadar yükseltiyorsa cismin hacmi S · h'dir.\n\nBir kaptaki su başka bir kaba boşaltıldığında hacim değişmez; yalnızca biçim değişir. Taban alanı 4 kat büyük olan kapta aynı su, önceki yüksekliğin dörtte biri kadar yükselir.\n\nBirim dönüşümlerini unutma: **1 L = 1 dm³ = 1000 cm³** ve 1 m³ = 1000 L.\n\nÖrneğin taban ölçüleri 20 cm ve 30 cm olan dikdörtgenler prizması biçimindeki bir akvaryuma bir taş bırakıldığında su 2 cm yükseliyorsa taşın hacmi 20 · 30 · 2 = 1200 cm³ yani 1,2 L'dir.\n\n> TYT'de nasıl sorulur? Ambalaj tasarımı, su deposu doldurma, kolilere kutu yerleştirme ve birim küplerden yapı oluşturma gibi bağlamlar sık kullanılır. Önce sorunun alan mı hacim mi istediğine karar ver."
    }
  ],
  keyPoints: [
    "Dik prizma ve silindir: Hacim = taban alanı · yükseklik.",
    "Yanal alan = taban çevresi · yükseklik; yüzey alanı = 2 · taban alanı + yanal alan.",
    "Dikdörtgenler prizması: V = abc, A = 2(ab + ac + bc), cisim köşegeni √(a² + b² + c²).",
    "Küp: V = a³, A = 6a², cisim köşegeni a√3.",
    "Silindir: V = πr²h, yanal alan 2πrh, yüzey alanı 2πr(r + h).",
    "Suya batan cismin hacmi, yükselen suyun hacmine eşittir.",
    "1 L = 1 dm³ = 1000 cm³."
  ],
  pitfalls: [
    "Ağzı açık kaplarda olmayan kapağın alanını da eklemek.",
    "Boyutlar k katına çıkınca hacmin de k katına çıktığını sanmak; hacim k³, alan k² katına çıkar.",
    "Litre ile cm³ arasındaki dönüşümü 100 ya da 10 kat almak.",
    "Silindirin yanal alanında 2πr yerine πr kullanmak ya da çapı yarıçap yerine yazmak."
  ],
  examples: [
    {
      q: "Ayrıtları 3 cm, 4 cm ve 12 cm olan dikdörtgenler prizmasının hacmini, yüzey alanını ve cisim köşegenini bulunuz.",
      a: "`V = 3 · 4 · 12 = 144 cm³`\n\n`A = 2(3 · 4 + 3 · 12 + 4 · 12) = 2(12 + 36 + 48) = 192 cm²`\n\n`e = √(9 + 16 + 144) = √169 = 13 cm`"
    },
    {
      q: "Taban yarıçapı 10 cm olan silindir biçimindeki bir kapta su vardır. Kaba bırakılan metal bir parça tamamen suya batıyor ve su seviyesini 3 cm yükseltiyor. Parçanın hacmi kaç cm³'tür? (π = 3 alınız.)",
      a: "Yükselen suyun hacmi, parçanın hacmine eşittir. Yükselen su, yarıçapı 10 cm ve yüksekliği 3 cm olan bir silindirdir:\n\n`V = π · 10² · 3 = 3 · 100 · 3 = 900 cm³`"
    }
  ],
  quiz: [
    {
      q: "Yüzey alanı 150 cm² olan bir küpün hacmi kaç cm³'tür?",
      choices: ["125", "150", "216", "250", "375"],
      answer: 0,
      why: "6a² = 150 ⇒ a² = 25 ⇒ a = 5 cm. Hacim 5³ = 125 cm³."
    },
    {
      q: "Taban ayrıtları 40 cm ve 25 cm olan dikdörtgenler prizması biçimindeki bir akvaryumda suyun yüksekliği 30 cm'dir. Akvaryuma 8 L su eklenirse suyun yüksekliği kaç cm olur?",
      choices: ["31", "34", "38", "40", "46"],
      answer: 2,
      why: "Taban alanı 40 · 25 = 1000 cm². 8 L = 8000 cm³ su, yüksekliği 8000 / 1000 = 8 cm artırır. Yeni yükseklik 30 + 8 = 38 cm."
    },
    {
      q: "Bir firma, taban yarıçapı 4 cm ve yüksekliği 10 cm olan kapalı silindir biçiminde teneke kutular üretiyor. Bir kutu için gereken teneke miktarı, kutunun yüzey alanı kadardır. Bir kutu için kaç cm² teneke gerekir? (π = 3 alınız.)",
      choices: ["240", "264", "288", "312", "336"],
      answer: 4,
      why: "Yüzey alanı 2πr(r + h) = 2 · 3 · 4 · 14 = 336 cm². 240 yalnızca yanal alandır; 288 ise tek kapak eklenmiş hâlidir."
    },
    {
      q: "Ayrıtları 2, 3 ve 4 birim olan bir dikdörtgenler prizmasının bütün ayrıtları 2 katına çıkarılıyor. Prizmanın hacmi kaç birimküp artar?",
      choices: ["48", "168", "172", "192", "216"],
      answer: 1,
      why: "İlk hacim 2 · 3 · 4 = 24, yeni hacim 4 · 6 · 8 = 192 birimküptür. Artış 192 − 24 = 168 birimküp; hacim 8 katına çıkmıştır."
    },
    {
      q: "Taban yarıçapı 6 cm ve yüksekliği 20 cm olan silindir biçimindeki bir sürahi ağzına kadar suyla doludur. Bu suyun tamamı, taban ayrıtları 8 cm ve 15 cm olan dikdörtgenler prizması biçimindeki bir kaba boşaltılıyor. Kaptaki suyun yüksekliği kaç cm olur? (π = 3 alınız.)",
      choices: ["12", "15", "16", "18", "20"],
      answer: 3,
      why: "Suyun hacmi 3 · 36 · 20 = 2160 cm³. Kabın taban alanı 8 · 15 = 120 cm². Yükseklik 2160 / 120 = 18 cm."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Prizmalar ve Silindir",
      subtitle: "Taban alanı çarpı yükseklik",
      say: "Merhaba! Bu derste kutular, küpler ve silindirler gibi tabanları eş ve paralel olan cisimlerin alanını ve hacmini hesaplayacağız. Akvaryum ve ambalaj soruları da bu formüllere dayanır."
    },
    {
      type: "formula",
      title: "Ortak formül",
      formula: "V = Taban alanı · h   ·   Yanal alan = Taban çevresi · h",
      note: "Yüzey alanı = 2 · Taban alanı + Yanal alan",
      say: "Bütün dik prizmalarda ve silindirde hacim, taban alanı ile yüksekliğin çarpımıdır. Yanal yüzü açınca bir dikdörtgen elde edersin; eni taban çevresi, boyu yüksekliktir. Yüzey alanı için iki tabanı da eklersin."
    },
    {
      type: "compare",
      title: "Dikdörtgenler prizması ve küp",
      left: { label: "Dikdörtgenler prizması", items: ["V = abc", "A = 2(ab + ac + bc)", "Köşegen √(a² + b² + c²)"] },
      right: { label: "Küp", items: ["V = a³", "A = 6a²", "Köşegen a√3"] },
      say: "Dikdörtgenler prizmasının hacmi üç ayrıtın çarpımıdır, yüzey alanı ise üç farklı yüz alanının toplamının iki katıdır. Küpte bütün ayrıtlar eşit olduğu için hacim a küp, yüzey alanı altı a kare olur. Cisim köşegeni de a kök üçtür."
    },
    {
      type: "formula",
      title: "Silindir",
      formula: "V = πr²h   ·   Yanal alan = 2πrh",
      note: "Yüzey alanı = 2πr(r + h)",
      say: "Silindirin tabanı bir daire olduğu için hacmi pi r kare çarpı yüksekliktir. Yanal yüzü açtığında eni taban çemberinin uzunluğu olan bir dikdörtgen çıkar. Ağzı açık kaplarda olmayan kapağı hesaba katma."
    },
    {
      type: "example",
      title: "Akvaryuma su eklemek",
      q: "Taban 40 cm × 25 cm, su 30 cm. 8 L su eklenirse yükseklik?",
      a: "8 L = 8000 cm³; 8000 / 1000 = 8 cm ⇒ 38 cm",
      say: "Önce litreyi santimetreküpe çevir: sekiz litre sekiz bin santimetreküptür. Akvaryumun taban alanı bin santimetrekare olduğuna göre su sekiz santimetre yükselir. Yeni su yüksekliği otuz sekiz santimetredir."
    },
    {
      type: "bullets",
      title: "Hacim problemlerinde ipuçları",
      items: ["Batan cismin hacmi = yükselen su", "Boşaltınca hacim korunur", "1 L = 1000 cm³", "Boyut k kat ⇒ hacim k³ kat"],
      say: "Suya batan cismin hacmi, yükselen suyun hacmine eşittir. Su bir kaptan diğerine boşaltılınca hacim korunur. Bir litre bin santimetreküptür. Boyutlar k katına çıkarsa hacim k küp katına çıkar."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["V = taban alanı · h", "Yanal alan = taban çevresi · h", "Küp: a³ ve 6a²", "Silindir: πr²h ve 2πr(r + h)"],
      say: "Özetleyelim: Prizmalarda ve silindirde hacim, taban alanı çarpı yüksekliktir. Yanal alan, taban çevresi çarpı yüksekliktir. Küpün ve silindirin formüllerini ezbere bil, birimlere dikkat et. Şimdi mini teste geçelim!"
    }
  ]
});

TYT.topic({
  unit: "geo-u7",
  id: "geo-piramit-koni-kure",
  title: "Piramit, Koni ve Küre",
  minutes: 45,
  level: 3,
  freq: 1,
  summary: "Piramit ve koninin hacminin aynı taban ve yükseklikteki prizma ile silindirin üçte biri olduğunu, koninin yanal alanını ve açınımını, kürenin yüzey alanını ve hacmini öğreneceksin.",
  goals: [
    "Piramit ve koninin hacmini taban alanı ve yükseklikten hesaplar.",
    "Dik konide yükseklik, yarıçap ve ana doğru arasındaki Pisagor bağıntısını kullanır.",
    "Koninin yanal alanını ve açınımındaki daire diliminin merkez açısını bulur.",
    "Kürenin yüzey alanını ve hacmini hesaplayıp eritme ve doldurma bağlamlarında başka cisimlerle karşılaştırır."
  ],
  sections: [
    {
      h: "Piramit",
      body: "Tabanı bir çokgen olan ve yan yüzleri ortak bir tepe noktasında birleşen üçgenlerden oluşan cisme **piramit** denir. Tabanı düzgün çokgen olan ve tepeden inen yüksekliği tabanın merkezine düşen piramide **düzgün piramit** denir.\n\n`Hacim = (Taban alanı · yükseklik) / 3`\n\nYani piramidin hacmi, aynı taban ve yükseklikteki prizmanın **üçte biridir**. Yüzey alanı, taban alanı ile yan yüzlerdeki üçgenlerin alanları toplamıdır.\n\nDüzgün kare piramitte yan yüzün yüksekliği (yan yüz yüksekliği), piramidin yüksekliği ve taban kenarının yarısı bir dik üçgen oluşturur. Örneğin taban kenarı 6, yüksekliği 4 olan düzgün kare piramitte yan yüz yüksekliği `√(4² + 3²) = 5`, hacim `36 · 4 / 3 = 48` birimküp, yüzey alanı `36 + 4 · (6 · 5 / 2) = 96` birimkaredir.\n\nBütün ayrıtları eşit olan üçgen piramidin dört yüzü de eşkenar üçgendir."
    },
    {
      h: "Koni",
      body: "Tabanı daire olan ve taban çemberinin her noktasının tepe noktasıyla birleşmesinden oluşan cisme **koni** denir. Dik konide yükseklik h, taban yarıçapı r ve tepeyi taban çemberine birleştiren **ana doğru** ℓ ise:\n\n`ℓ² = h² + r²`\n\n`Hacim = πr²h / 3`  ve  `Yanal alan = πrℓ`\n\nYüzey alanı `πr² + πrℓ`'dir. Koninin açınımında yanal yüz, yarıçapı ℓ olan bir **daire dilimidir**. Bu dilimin yay uzunluğu taban çevresine eşit olduğundan merkez açısı α için:\n\n`α / 360° = r / ℓ`\n\nÖrneğin r = 3 ve h = 4 olan dik konide ℓ = 5'tir. Hacim 12π, yanal alan 15π, yüzey alanı 24π ve açınımdaki dilimin merkez açısı 360° · 3/5 = 216°'dir."
    },
    {
      h: "Küre",
      body: "Uzayda sabit bir noktaya eşit uzaklıktaki noktaların kümesine **küre yüzeyi**, bu yüzeyin iç bölgesiyle birlikte oluşturduğu cisme **küre** denir. Yarıçapı r olan küre için:\n\n`Yüzey alanı = 4πr²`  ve  `Hacim = 4πr³ / 3`\n\nKürenin yüzey alanı, aynı yarıçaplı dairenin alanının **4 katıdır**. Yarım kürenin hacmi 2πr³ / 3; düz yüzü de dâhil edilirse yarım kürenin toplam yüzey alanı `2πr² + πr² = 3πr²` olur.\n\nYarıçap k katına çıkarsa yüzey alanı k², hacim k³ katına çıkar. Örneğin yarıçapı 3 olan kürenin yüzey alanı 36π, hacmi 36π'dir; yarıçap 6 olursa yüzey alanı 144π, hacim 288π olur."
    },
    {
      h: "Cisimleri karşılaştırma",
      body: "Taban yarıçapı r ve yüksekliği 2r olan bir silindir düşün. Bu silindirin içine tam sığan küre ile tabanı silindirin tabanı, tepesi karşı tabanın merkezi olan koni arasında şaşırtıcı bir ilişki vardır:\n\n| Cisim | Hacim |\n| --- | --- |\n| Koni | 2πr³ / 3 |\n| Küre | 4πr³ / 3 |\n| Silindir | 2πr³ |\n\nHacimler oranı **koni : küre : silindir = 1 : 2 : 3**'tür. Bu ilişki Arşimet'e atfedilir.\n\nGenel kural olarak aynı taban ve yükseklikteki koni silindirin, piramit ise prizmanın üçte biri hacmindedir. Koni biçimindeki bir kaptaki suyu aynı taban ve yükseklikteki silindire boşaltırsan su, silindirin üçte birini doldurur.\n\n> TYT'de nasıl sorulur? Dondurma külahı, çadır, top, depo ve eritilip başka biçime dökülen metal gibi bağlamlar kullanılır. Eritme sorularında **hacim korunur**; yüzey alanı ise genellikle değişir."
    }
  ],
  keyPoints: [
    "Piramit: V = taban alanı · h / 3.",
    "Koni: V = πr²h / 3, yanal alan πrℓ ve ℓ² = h² + r².",
    "Koni açınımında dilimin merkez açısı için α / 360° = r / ℓ.",
    "Küre: A = 4πr², V = 4πr³ / 3.",
    "Aynı taban ve yükseklikte koni silindirin, piramit prizmanın üçte biridir.",
    "Yüksekliği 2r olan silindir için koni : küre : silindir = 1 : 2 : 3.",
    "Eritip yeniden dökmede hacim korunur."
  ],
  pitfalls: [
    "Piramit ve koni hacminde 3'e bölmeyi unutmak.",
    "Koninin yanal alanında ana doğru yerine yüksekliği kullanmak.",
    "Küre hacminde r² ile r³'ü, yüzey alanında 4 ile 4/3 katsayısını karıştırmak.",
    "Eritme sorularında yüzey alanının da korunduğunu sanmak."
  ],
  examples: [
    {
      q: "Taban yarıçapı 6 cm, ana doğrusu 10 cm olan bir dik koninin yüksekliğini, hacmini ve açınımındaki daire diliminin merkez açısını bulunuz.",
      a: "`h = √(10² − 6²) = 8 cm`\n\n`V = π · 6² · 8 / 3 = 96π cm³`\n\n`α = 360° · 6 / 10 = 216°`"
    },
    {
      q: "Yarıçapı 6 cm olan metal bir küre eritilerek yarıçapı 2 cm olan küçük küreler yapılıyor. Kaç küçük küre elde edilir?",
      a: "Eritmede hacim korunur. Hacimler yarıçapların küpüyle orantılıdır:\n\n`(4π · 6³ / 3) / (4π · 2³ / 3) = 216 / 8 = 27`\n\nBuna göre **27** küçük küre elde edilir."
    }
  ],
  quiz: [
    {
      q: "Taban kenarı 9 cm olan düzgün kare piramidin yüksekliği 10 cm'dir. Bu piramidin hacmi kaç cm³'tür?",
      choices: ["243", "270", "300", "405", "810"],
      answer: 1,
      why: "V = taban alanı · h / 3 = 81 · 10 / 3 = 270 cm³. 810, üçe bölmeyi unutanların bulduğu prizma hacmidir."
    },
    {
      q: "Bir dondurma külahı, taban yarıçapı 3 cm ve yüksekliği 12 cm olan dik koni biçimindedir. Külah tamamen dondurmayla dolduruluyor ve üstüne yarıçapı 3 cm olan yarım küre biçiminde dondurma konuyor. Toplam dondurma hacmi kaç cm³'tür? (π = 3 alınız.)",
      choices: ["108", "126", "144", "162", "216"],
      answer: 3,
      why: "Koni: 3 · 9 · 12 / 3 = 108 cm³. Yarım küre: 2 · 3 · 27 / 3 = 54 cm³. Toplam 108 + 54 = 162 cm³."
    },
    {
      q: "Yüzey alanı 64π cm² olan bir kürenin yarıçapı kaç cm'dir?",
      choices: ["4", "6", "8", "12", "16"],
      answer: 0,
      why: "4πr² = 64π ⇒ r² = 16 ⇒ r = 4 cm. 16, r² ile r'yi karıştıranların seçtiği değerdir."
    },
    {
      q: "Yarıçapı 3 cm olan 8 adet metal bilye eritilerek tek bir büyük bilye yapılıyor. Büyük bilyenin yarıçapı kaç cm olur?",
      choices: ["4", "3√2", "4,5", "5", "6"],
      answer: 4,
      why: "Hacim korunur: 8 · (4π · 3³ / 3) = 4πR³ / 3 ⇒ R³ = 8 · 27 = 216 ⇒ R = 6 cm. Yarıçap 2 katına çıkınca hacim 8 katına çıkar."
    },
    {
      q: "Taban yarıçapı 5 cm ve yüksekliği 12 cm olan dik koninin yanal alanı kaç cm²'dir?",
      choices: ["25π", "60π", "65π", "90π", "100π"],
      answer: 2,
      why: "Ana doğru ℓ = √(5² + 12²) = 13 cm. Yanal alan πrℓ = π · 5 · 13 = 65π cm². 60π, ana doğru yerine yüksekliği kullananların; 90π ise tabanı da ekleyenlerin bulduğu değerdir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Piramit, Koni ve Küre",
      subtitle: "Sivri ve yuvarlak cisimler",
      say: "Merhaba! Bu derste yan yüzleri bir tepe noktasında birleşen piramit ve koniyi, ardından da kusursuz yuvarlak küreyi inceleyeceğiz. Dondurma külahından metal bilyelere kadar bağlam sorularını birlikte çözeceğiz."
    },
    {
      type: "formula",
      title: "Üçte bir kuralı",
      formula: "V(piramit) = Taban alanı · h / 3   ·   V(koni) = πr²h / 3",
      note: "Aynı taban ve yükseklikteki prizma ya da silindirin üçte biri",
      say: "Piramidin hacmi, aynı taban ve yükseklikteki prizmanın üçte biridir. Koninin hacmi de aynı taban ve yükseklikteki silindirin üçte biridir. Yani taban alanını yükseklikle çarpar, sonucu üçe bölersin."
    },
    {
      type: "formula",
      title: "Koninin yanal yüzü",
      formula: "ℓ² = h² + r²   ·   Yanal alan = πrℓ   ·   α / 360° = r / ℓ",
      note: "Açınım: yarıçapı ℓ olan daire dilimi",
      say: "Dik konide yükseklik, taban yarıçapı ve ana doğru bir dik üçgen oluşturur. Yanal alan pi çarpı r çarpı ana doğrudur. Yanal yüzü açınca bir daire dilimi çıkar; bu dilimin merkez açısının üç yüz altmışa oranı, r'nin ana doğruya oranına eşittir."
    },
    {
      type: "formula",
      title: "Küre",
      formula: "A = 4πr²   ·   V = 4πr³ / 3",
      note: "Yüzey alanı, aynı yarıçaplı dairenin 4 katı",
      say: "Kürenin yüzey alanı dört pi r karedir; yani aynı yarıçaplı dairenin alanının dört katıdır. Hacmi ise dört pi r küp bölü üçtür. Yarıçap iki katına çıkarsa hacim sekiz katına çıkar."
    },
    {
      type: "example",
      title: "Bilyeleri eritmek",
      q: "Yarıçapı 3 cm olan 8 bilye eritilip tek bilye yapılıyor. R = ?",
      a: "R³ = 8 · 27 = 216 ⇒ R = 6 cm",
      say: "Eritmede hacim korunur. Sekiz küçük bilyenin hacmi, büyük bilyenin hacmine eşittir. Hacim yarıçapın küpüyle orantılı olduğu için yarıçap ancak iki katına çıkar; büyük bilyenin yarıçapı altı santimetredir."
    },
    {
      type: "bullets",
      title: "Arşimet'in oranı",
      items: ["Silindir: yarıçap r, yükseklik 2r", "Koni : küre : silindir = 1 : 2 : 3", "Eritmede hacim korunur, alan korunmaz"],
      say: "Yarıçapı r, yüksekliği iki r olan bir silindire tam sığan küre ve koni düşün. Koninin, kürenin ve silindirin hacimleri bire ikiye üç oranındadır. Eritme sorularında hacim korunur ama yüzey alanı değişir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Piramit ve koni: üçte bir", "Koni yanal alan πrℓ", "Küre: 4πr² ve 4πr³ / 3", "Eritmede hacim sabit"],
      say: "Özetleyelim: Piramit ve koninin hacmi, karşılık gelen prizma ve silindirin üçte biridir. Koninin yanal alanı pi r çarpı ana doğrudur. Kürenin alanı dört pi r kare, hacmi dört pi r küp bölü üçtür. Şimdi mini teste geç!"
    }
  ]
});
