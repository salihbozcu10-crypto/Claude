/*
 * Biyoloji (TYT Fen Bilimleri, 6 soru)
 * Üniteler öğrenme sırasını izler: canlılık ve bilimsel yöntem → canlıların yapısındaki bileşikler → hücre →
 * sınıflandırma ve biyoçeşitlilik → hücre bölünmeleri ve üreme → kalıtım → ekoloji ve çevre sorunları.
 * Maarif tema adı yalnızca doğrulanabilen ünitelere yazıldı (9. sınıf 1. tema: Yaşam, 2. tema: Organizasyon);
 * diğer ünitelerde açıklayıcı ad kullanıldı ve maarif: null bırakıldı.
 */

TYT.unit({
  subject: "biyoloji",
  id: "bio-u1",
  order: 100,
  title: "Yaşam ve Biyolojinin Doğası",
  grade: 9,
  maarif: "Biyoloji 9. sınıf, 1. tema: Yaşam"
});

TYT.topic({
  unit: "bio-u1",
  id: "bio-canlilarin-ortak-ozellikleri",
  title: "Canlıların Ortak Özellikleri ve Bilimsel Yöntem",
  minutes: 35,
  level: 1,
  freq: 2,
  summary: "Canlıyı cansızdan ayıran ortak özellikleri, metabolizmanın iki yönünü ve biyologların bilimsel yöntemle deney tasarlayıp değişkenleri nasıl kontrol ettiğini öğreneceksin.",
  goals: [
    "Canlıların ortak özelliklerini örnekler üzerinden açıklar.",
    "Özümleme ve yıkım tepkimelerini karşılaştırır.",
    "Bir deney düzeneğinde bağımsız, bağımlı ve kontrol edilen değişkenleri belirler.",
    "Hipotez, teori ve kanun kavramlarını ayırt eder."
  ],
  sections: [
    {
      h: "Biyoloji neyi inceler?",
      body: "Biyoloji, Yunanca **bios** (yaşam) ve **logos** (bilim) sözcüklerinden türemiştir; canlıların yapısını, işleyişini, birbirleriyle ve çevreleriyle ilişkilerini inceler. Tıp, tarım, gıda, ilaç ve çevre koruma gibi alanların temelinde biyoloji bilgisi vardır.\n\nBir varlığın canlı olup olmadığına tek bir özelliğe bakarak karar verilmez. Kristaller büyür, ateş oksijen tüketir, bir robot uyarıya tepki verir; ama hiçbiri canlı değildir. Canlılık, aşağıdaki özelliklerin **bir arada** bulunmasıyla tanımlanır."
    },
    {
      h: "Canlıların ortak özellikleri",
      body: "- **Hücresel yapı:** Bütün canlılar bir ya da daha fazla hücreden oluşur. Hücre, yaşamın en küçük birimidir.\n- **Düzenli yapı (organizasyon):** Çok hücrelilerde hücre → doku → organ → sistem → organizma düzeni vardır.\n- **Kalıtsal madde:** Bütün canlılarda kalıtsal madde olarak DNA bulunur ve özellikler yeni bireylere aktarılır.\n- **Beslenme:** Ototroflar besinini kendisi üretir (fotosentez ya da kemosentez); heterotroflar hazır alır.\n- **Hücresel solunum ve ATP:** Her canlı besinlerdeki enerjiyi solunumla ATP'ye aktarır ve ATP'yi kullanır.\n- **Boşaltım:** Metabolizma sonucu oluşan atıklar uzaklaştırılır.\n- **Uyarılara tepki:** Küstüm otunun dokunulunca yapraklarını kapatması buna örnektir.\n- **Homeostazi:** İç ortam (vücut sıcaklığı, kan şekeri, su-tuz dengesi) belirli sınırlar içinde tutulur.\n- **Büyüme-gelişme, hareket, üreme ve adaptasyon:** Bitkiler yer değiştirmez ama organlarını ışığa yöneltir; hücrelerinde sitoplazma hareketi vardır.\n\n> Dikkat: Üreme, türün devamı için gereklidir ama bireyin yaşaması için zorunlu değildir. Kısır bir katır da canlıdır."
    },
    {
      h: "Metabolizma: özümleme ve yıkım",
      body: "Canlıdaki bütün kimyasal tepkimelerin toplamına **metabolizma** denir. İki yönü vardır:\n\n- **Özümleme (anabolizma):** Küçük moleküllerden büyük moleküller yapılır; enerji harcanır. Fotosentez, protein sentezi ve glikojen depolanması örnektir.\n- **Yıkım (katabolizma):** Büyük moleküller küçüklere parçalanır. Sindirim ve hücresel solunum örnektir.\n\nBüyüme döneminde özümleme yıkımdan fazladır; uzun süreli açlıkta ve yaşlılıkta yıkım özümlemeden fazladır. Sağlıklı bir yetişkinde ikisi yaklaşık dengededir."
    },
    {
      h: "Biyolojide bilimsel yöntem",
      body: "Bilim insanları doğayı anlamak için sistemli bir yol izler:\n\n1. Gözlem yapılır ve bir **problem** belirlenir.\n2. Probleme sınanabilir geçici bir açıklama, yani **hipotez** önerilir.\n3. Hipotezi sınamak için **kontrollü deney** tasarlanır.\n4. Veriler toplanır, tablo ve grafikle analiz edilir.\n5. Sonuç çıkarılır; hipotez desteklenmezse yeni bir hipotez kurulur.\n\nDeneyde üç tür değişken vardır. **Bağımsız değişken** araştırmacının bilerek değiştirdiği etkendir. **Bağımlı değişken** bu değişikliğe bağlı olarak ölçülen sonuçtur. **Kontrol edilen (sabit) değişkenler** ise sonucu etkilememeleri için bütün gruplarda aynı tutulan koşullardır. Bağımsız değişkenin uygulanmadığı gruba **kontrol grubu** denir; deney grubunun sonucu bununla karşılaştırılır.\n\nÖrneğin ışık şiddetinin fasulye fidelerinin boyuna etkisi araştırılıyorsa ışık şiddeti bağımsız, fide boyu bağımlı değişkendir; su miktarı, toprak, sıcaklık ve fasulye çeşidi sabit tutulur."
    },
    {
      h: "Hipotez, teori ve kanun",
      body: "**Teori (kuram)**, çok sayıda gözlem ve deneyle desteklenmiş, geniş kapsamlı bir açıklamadır; hücre teorisi buna örnektir. **Kanun (yasa)** ise doğadaki bir ilişkinin ne olduğunu, çoğu zaman matematiksel olarak ifade eder. Teori ve kanun farklı türde bilgilerdir; **teori ne kadar desteklenirse desteklensin kanuna dönüşmez**.\n\nBilimsel bilgi sınanabilir, tekrarlanabilir ve yeni kanıtlarla değişebilir; kesin ve değişmez değildir. Mikroskobun gelişmesiyle hücre hakkındaki bilgilerimizin değişmesi bunun güzel bir örneğidir.\n\n> TYT'de nasıl sorulur? Bir deney düzeneği anlatılır; bağımsız ve bağımlı değişkeni, kontrol grubunu ya da deneyden çıkarılabilecek sonucu bulman istenir. Yalnızca deneyde sınanan değişken hakkında yargıya varabilirsin."
    }
  ],
  keyPoints: [
    "Canlılık, ortak özelliklerin bir arada bulunmasıyla tanımlanır; tek özellik yetmez.",
    "Bütün canlılarda hücre zarı, sitoplazma, ribozom, DNA, RNA, enzim ve ATP bulunur.",
    "Metabolizma = özümleme (yapım) + yıkım; büyüme döneminde özümleme yıkımdan fazladır.",
    "Ototrof besinini üretir (fotosentez, kemosentez); heterotrof hazır alır.",
    "Homeostazi, iç ortamın belirli sınırlar içinde sabit tutulmasıdır.",
    "Bağımsız değişken değiştirilir, bağımlı değişken ölçülür, diğer koşullar sabit tutulur.",
    "Kontrol grubu, bağımsız değişkenin uygulanmadığı karşılaştırma grubudur.",
    "Teori kanuna dönüşmez; bilimsel bilgi yeni kanıtlarla değişebilir."
  ],
  pitfalls: [
    "Tek bir özelliğe (büyüme, hareket, oksijen tüketme) bakarak canlılık kararı vermek.",
    "Üremeyi bireyin yaşaması için zorunlu sanmak.",
    "Solunumu yalnızca akciğerle nefes alıp verme sanmak; hücresel solunum bütün canlılarda vardır.",
    "Ölçülen sonucu (bağımlı değişken) bağımsız değişkenle karıştırmak.",
    "Yeterince kanıtlanan bir teorinin zamanla kanun olacağını düşünmek."
  ],
  examples: [
    {
      q: "Bir öğrenci, tuzun turp tohumlarının çimlenmesine etkisini araştırıyor. Dört petri kabına 20'şer tohum koyup kapları sırasıyla %0, %1, %2 ve %3 tuzlu suyla eşit miktarda suluyor; kapları aynı sıcaklık ve ışıkta tutuyor. Bir hafta sonra çimlenen tohumları sayıyor. Deneyin değişkenlerini ve kontrol grubunu belirleyiniz.",
      a: "Bağımsız değişken, öğrencinin bilerek değiştirdiği **tuz oranıdır**.\n\nBağımlı değişken, ölçülen sonuç olan **çimlenen tohum sayısıdır**.\n\nSabit tutulan değişkenler: tohum sayısı ve türü, su miktarı, sıcaklık, ışık ve süre.\n\nKontrol grubu **%0 tuzlu suyla**, yani saf suyla sulanan kaptır; diğer kapların sonucu bununla karşılaştırılır."
    }
  ],
  quiz: [
    {
      q: "Aşağıdakilerden hangisi bütün canlılarda ortak olarak görülür?",
      choices: ["Oksijenli solunum yapma", "Hücre duvarı bulundurma", "Enerjiyi ATP aracılığıyla kullanma", "Zarla çevrili çekirdeğe sahip olma", "Fotosentez yapma"],
      answer: 2,
      why: "ATP, bütün canlı hücrelerin ortak enerji molekülüdür. Oksijensiz solunum yapan canlılar vardır; hayvan hücrelerinde hücre duvarı yoktur; bakterilerde çekirdek zarı yoktur; fotosentez yalnızca bazı canlılarda görülür."
    },
    {
      q: "Büyüme çağındaki bir çocuğun metabolizmasıyla ilgili aşağıdakilerden hangisi doğrudur?",
      choices: ["Özümleme tepkimeleri yıkım tepkimelerinden fazladır.", "Yıkım tepkimeleri özümleme tepkimelerinden fazladır.", "Yalnızca özümleme tepkimeleri gerçekleşir.", "Özümleme ve yıkım tepkimeleri durur.", "Yalnızca yıkım tepkimeleri gerçekleşir."],
      answer: 0,
      why: "Büyüme, yeni moleküllerin yapılmasıyla gerçekleşir; bu nedenle özümleme yıkımdan fazladır. Canlıda iki tür tepkime de her zaman sürer; yalnızca oranları değişir."
    },
    {
      q: "Bir öğrenci, sıcaklığın maya hücrelerinin etkinliğine etkisini incelemek için eşit miktarda maya, şeker ve su içeren dört şişenin ağzına birer balon geçiriyor. Şişeleri sırasıyla 10, 20, 30 ve 40 °C'deki su banyolarına koyuyor ve 30 dakika sonra balonların çevresini ölçüyor. Bu deneyde bağımlı değişken hangisidir?",
      choices: ["Su banyolarının sıcaklığı", "Şişelerdeki şeker miktarı", "Kullanılan maya miktarı", "Bekleme süresi", "Balonların şişme miktarı"],
      answer: 4,
      why: "Bağımlı değişken, bağımsız değişkene (sıcaklık) bağlı olarak ölçülen sonuçtur: balonların şişme miktarı, yani mayaların ürettiği gaz miktarı. Şeker, maya miktarı ve süre sabit tutulan değişkenlerdir."
    },
    {
      q: "Bir araştırmacı, yeni geliştirilen bir organik gübrenin domates verimini artırıp artırmadığını sınamak istiyor. Aynı çeşit 40 domates fidesini aynı toprak, sulama ve ışık koşullarında iki gruba ayırıyor ve birinci gruba gübre veriyor. Deneyin geçerli olması için ikinci grup nasıl düzenlenmelidir?",
      choices: ["Daha fazla sulanmalıdır.", "Gübre verilmeden diğer bütün koşullar birinci grupla aynı tutulmalıdır.", "Farklı bir domates çeşidi kullanılmalıdır.", "İki kat gübre verilmelidir.", "Daha az ışık alan bir ortama konulmalıdır."],
      answer: 1,
      why: "İkinci grup kontrol grubudur: Yalnızca bağımsız değişken (gübre) uygulanmaz, diğer bütün koşullar aynı tutulur. Diğer seçeneklerde başka değişkenler de değiştiği için sonucun gübreden kaynaklandığı söylenemez."
    },
    {
      q: "Bilimsel bilgiyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
      choices: ["Bilimsel bilgi sınanabilir ve tekrarlanabilir olmalıdır.", "Hipotez, bir probleme önerilen sınanabilir geçici açıklamadır.", "Yeni kanıtlar bir teorinin değiştirilmesine yol açabilir.", "Yeterince desteklenen bir teori zamanla kanuna dönüşür.", "Deney sonuçları hipotezi desteklemezse yeni bir hipotez kurulur."],
      answer: 3,
      why: "Teori ve kanun farklı türde bilgilerdir: Kanun bir ilişkinin ne olduğunu, teori ise nedenini açıklar. Teori ne kadar desteklenirse desteklensin kanuna dönüşmez."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Canlılık ve Bilimsel Yöntem",
      subtitle: "Canlıyı cansızdan ayıran ne?",
      say: "Merhaba! Bu derste bir varlığı canlı yapan ortak özellikleri ve biyologların bir soruyu nasıl araştırdığını öğreneceğiz. Özellikle deney düzeneği sorularında işine yarayacak değişken kavramlarına odaklanacağız."
    },
    {
      type: "bullets",
      title: "Bütün canlılarda ortak",
      items: ["Hücresel yapı ve düzenli organizasyon", "DNA, ribozom, enzim ve ATP", "Beslenme, solunum ve boşaltım", "Uyarılara tepki ve homeostazi", "Büyüme, gelişme, üreme ve adaptasyon"],
      say: "Bütün canlılar hücrelerden oluşur ve düzenli bir yapıya sahiptir. Hepsinde kalıtsal madde, ribozom ve enzimler bulunur, enerjiyi ATP ile kullanırlar. Ayrıca beslenir, solunum yapar, atıklarını uzaklaştırır ve iç dengelerini korurlar. Unutma, bu özellikler tek tek değil, bir arada değerlendirilir."
    },
    {
      type: "compare",
      title: "Metabolizmanın iki yönü",
      left: { label: "Özümleme", items: ["Küçük molekülden büyüğe", "Enerji harcanır", "Fotosentez, protein sentezi"] },
      right: { label: "Yıkım", items: ["Büyük molekülden küçüğe", "Sindirim ve solunum", "Açlıkta ve yaşlılıkta baskın"] },
      say: "Metabolizma, özümleme ve yıkımın toplamıdır. Özümlemede küçük moleküllerden büyükleri yapılır; fotosentez ve protein sentezi buna örnektir. Yıkımda ise büyük moleküller parçalanır. Büyüme çağındaki bir çocukta özümleme, yaşlılıkta ve uzun açlıkta ise yıkım daha fazladır."
    },
    {
      type: "steps",
      title: "Bilimsel yöntem",
      items: ["Gözlem ve problem", "Hipotez kurma", "Kontrollü deney", "Veri toplama ve analiz", "Sonuç ve yeni sorular"],
      say: "Bilimsel yöntem bir gözlemle ve bir problemle başlar. Ardından sınanabilir bir hipotez kurulur ve kontrollü bir deney tasarlanır. Toplanan veriler analiz edilir. Hipotez desteklenmezse yeni bir hipotez kurulur; bilim böyle ilerler."
    },
    {
      type: "example",
      title: "Değişkenleri bul",
      q: "Tuz oranı %0, %1, %2 ve %3 olan sularla sulanan tohumlarda çimlenme sayılıyor.",
      a: "Bağımsız: tuz oranı · Bağımlı: çimlenen tohum sayısı · Kontrol: %0",
      say: "Öğrencinin bilerek değiştirdiği şey tuz oranıdır, yani bağımsız değişken. Ölçtüğü şey çimlenen tohum sayısıdır, bu da bağımlı değişken. Saf suyla sulanan kap ise kontrol grubudur. Su miktarı, sıcaklık ve ışık her kapta aynı tutulmalıdır."
    },
    {
      type: "compare",
      title: "Teori ve kanun",
      left: { label: "Teori", items: ["Nedenini açıklar", "Geniş kapsamlı açıklama", "Ör. hücre teorisi"] },
      right: { label: "Kanun", items: ["Ne olduğunu ifade eder", "Çoğu zaman matematiksel", "Teori kanuna dönüşmez"] },
      say: "Teori, pek çok deneyle desteklenmiş geniş bir açıklamadır ve bir olayın nedenini anlatır. Kanun ise bir ilişkinin ne olduğunu, çoğu zaman matematiksel olarak söyler. Bu ikisi farklı bilgi türleridir; bu yüzden teori ne kadar desteklenirse desteklensin kanuna dönüşmez."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Canlılık özellikleri bir arada değerlendirilir", "Metabolizma = özümleme + yıkım", "Bağımsız değiştirilir, bağımlı ölçülür", "Kontrol grubu karşılaştırma içindir", "Teori kanuna dönüşmez"],
      say: "Özetleyelim. Canlılık özellikleri bir arada değerlendirilir. Metabolizma özümleme ve yıkımdan oluşur. Deneyde bağımsız değişkeni biz değiştiririz, bağımlı değişkeni ölçeriz, gerisini sabit tutarız. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "biyoloji",
  id: "bio-u2",
  order: 101,
  title: "Canlıların Yapısındaki Bileşikler",
  grade: 9,
  maarif: "Biyoloji 9. sınıf, 2. tema: Organizasyon"
});

TYT.topic({
  unit: "bio-u2",
  id: "bio-inorganik-bilesikler",
  title: "İnorganik Bileşikler: Su, Mineraller, Asit-Baz-Tuz",
  minutes: 35,
  level: 1,
  freq: 2,
  summary: "Canlıların yapısındaki inorganik bileşikleri, suyun yaşam için önemli özelliklerini, minerallerin görevlerini ve pH ölçeğinin nasıl yorumlanacağını öğreneceksin.",
  goals: [
    "İnorganik ve organik bileşiklerin ortak özelliklerini karşılaştırır.",
    "Suyun özelliklerini canlılar için önemiyle ilişkilendirir.",
    "Önemli mineralleri görevleri ve eksiklik belirtileriyle eşleştirir.",
    "pH değerlerini yorumlar ve H⁺ derişimleri arasındaki farkı hesaplar."
  ],
  sections: [
    {
      h: "Canlıların yapısındaki bileşikler",
      body: "Canlıların yapısındaki maddeler iki gruba ayrılır. **Organik bileşikler** (karbonhidrat, lipit, protein, vitamin, nükleik asit) karbon iskeletine sahiptir ve canlılar tarafından sentezlenir. **İnorganik bileşikler** ise su, mineraller, asitler, bazlar ve tuzlardır.\n\nİnorganik bileşiklerin ortak özellikleri TYT'de sık sorulur:\n\n- Canlılar bunları genellikle dış ortamdan hazır alır; su ve karbondioksit gibi bazıları metabolizma sırasında da oluşur.\n- Küçük moleküllü oldukları için **sindirime uğramadan** hücre zarından geçebilirler.\n- **Enerji vermezler**; yapıya katılır ya da düzenleyici olarak görev yaparlar.\n\n> Dikkat: Karbondioksit karbon içerse de inorganik bir bileşiktir."
    },
    {
      h: "Su: yaşamın çözücüsü",
      body: "Su, canlıların yapısında en çok bulunan bileşiktir. Vücuttaki su oranı türe, dokuya ve yaşa göre değişir: Genç bireylerde yaşlılara göre, kas ve beyin gibi metabolizması hızlı dokularda kemik ve yağ dokusuna göre daha fazladır. Tohumlarda su oranı düşük olduğu için metabolizma çok yavaştır; tohum su alınca çimlenme başlar.\n\nSu molekülü **polardır** ve moleküller arasında **hidrojen bağları** kurulur. Suyun canlılar için önemli özellikleri bu bağlardan kaynaklanır:\n\n- **Öz ısısı yüksektir:** Geç ısınıp geç soğur; vücut sıcaklığının ani değişimini önler.\n- **Buharlaşma ısısı yüksektir:** İnsanlarda terleme, bitkilerde transpirasyon ile serinleme sağlanır.\n- **İyi bir çözücüdür:** Maddelerin taşınmasını ve kimyasal tepkimeleri sağlar.\n- **Kohezyon ve adhezyon:** Bitkilerde suyun kökten yapraklara taşınmasına yardım eder.\n- **Buz suda yüzer:** Göller yüzeyden donar, altta yaşam sürer.\n\nSu ayrıca hidroliz tepkimelerinde harcanır; dehidrasyon sentezinde ve oksijenli solunumda açığa çıkar. Develer hörgüçlerindeki yağın yıkımından **metabolik su** elde edebilir."
    },
    {
      h: "Mineraller",
      body: "Mineraller canlılara iyonlar hâlinde alınır. Bitkiler mineralleri topraktan suyla birlikte, hayvanlar besinlerden ve sudan alır. Mineraller hem yapıya katılır hem de enzimlerin çalışmasında, sinir iletiminde ve su dengesinde düzenleyici rol oynar:\n\n| Mineral | Görevi | Eksikliğinde |\n| --- | --- | --- |\n| Kalsiyum (Ca) | Kemik ve diş yapısı, kan pıhtılaşması, kas kasılması | Kemik zayıflığı, pıhtılaşma bozukluğu |\n| Fosfor (P) | Kemik, ATP, DNA, RNA ve fosfolipit yapısı | Kemik ve diş zayıflığı |\n| Demir (Fe) | Hemoglobinin yapısı, oksijen taşınması | Kansızlık (anemi) |\n| İyot (I) | Tiroksin hormonunun yapısı | Guatr |\n| Sodyum, potasyum (Na, K) | Sinir iletimi, su ve tuz dengesi | Kas ve sinir işlev bozuklukları |\n| Magnezyum (Mg) | Klorofilin yapısı, enzim çalışması | Bitkilerde yaprak sararması |\n| Flor (F) | Diş minesinin sağlamlığı | Diş çürüklerine yatkınlık |"
    },
    {
      h: "Asitler, bazlar, tuzlar ve pH",
      body: "Suda çözündüğünde ortama **H⁺ iyonu** veren maddelere asit, **OH⁻ iyonu** veren maddelere baz denir. Ortamın asitlik derecesi **pH** ile ölçülür: pH 7 nötr, 7'nin altı asidik, üstü baziktir. pH ölçeği logaritmiktir; pH'nin **1 birim azalması H⁺ derişiminin 10 kat artması** demektir.\n\nVücudumuzdaki bölmelerin pH'si farklıdır: Mide özsuyunun pH'si yaklaşık 2'dir (hidroklorik asit), kanın pH'si 7,35–7,45 arasındadır, ince bağırsaktaki ortam ise hafif baziktir. Her enzim belirli bir pH'de en iyi çalıştığı için pH'nin korunması hayati önemdedir. Kandaki **tampon sistemler** (ör. bikarbonat tamponu) pH'nin ani değişmesini önler.\n\nAsit ile baz tepkimeye girdiğinde **tuz ve su** oluşur (nötrleşme). Tuzlar suda iyonlarına ayrışır; hücre içi ve dışı arasındaki iyon farkı osmotik basıncı ve sinir iletimini belirler.\n\n> Bağlam: Hastanede damar yoluyla verilen serum fizyolojik, yaklaşık %0,9'luk sodyum klorür çözeltisidir. Kan plazmasıyla izotonik olduğu, yani aynı derişimde çözünmüş madde içerdiği için alyuvarlar ne şişer ne de büzülür."
    }
  ],
  keyPoints: [
    "İnorganik bileşikler: su, mineraller, asit, baz, tuz; sindirilmez, enerji vermez.",
    "Su en bol bileşiktir; gençlerde ve metabolizması hızlı dokularda oranı yüksektir.",
    "Hidrojen bağları suya yüksek öz ısı, yüksek buharlaşma ısısı ve iyi çözücülük kazandırır.",
    "Demir hemoglobinde, iyot tiroksinde (eksikliği guatr), magnezyum klorofilde bulunur.",
    "Kalsiyum kemik ve diş yapısına, kanın pıhtılaşmasına ve kas kasılmasına katılır.",
    "pH < 7 asidik, pH > 7 bazik; 1 birimlik pH farkı 10 kat H⁺ farkıdır.",
    "Mide özsuyunun pH'si ≈ 2, kanın pH'si ≈ 7,4; tampon sistemler pH'yi korur.",
    "Asit + baz → tuz + su (nötrleşme)."
  ],
  pitfalls: [
    "Karbon içeren her maddeyi organik sanmak (CO₂ ve karbonatlar inorganiktir).",
    "Minerallerin ya da suyun enerji verdiğini düşünmek.",
    "pH 2 ile pH 4 arasında 2 kat fark olduğunu sanmak; fark 10² = 100 kattır.",
    "Yaşlı bireylerde vücuttaki su oranının gençlerden fazla olduğunu düşünmek.",
    "Magnezyum ile demiri karıştırmak: Klorofilde Mg, hemoglobinde Fe vardır."
  ],
  examples: [
    {
      q: "pH'si 3 olan bir çözeltideki H⁺ derişimi, pH'si 6 olan çözeltidekinin kaç katıdır?",
      a: "pH ölçeği logaritmiktir; her 1 birimlik azalma H⁺ derişimini 10 kat artırır.\n\npH farkı: 6 − 3 = 3 birim.\n\n`10³ = 1000`\n\nYani pH'si 3 olan çözeltinin H⁺ derişimi 1000 kat fazladır."
    },
    {
      q: "Bir öğrenci eşit kütlede su ve zeytinyağını aynı ısıtıcıyla 3 dakika ısıtıyor; zeytinyağının sıcaklığı suyunkinin yaklaşık iki katı kadar artıyor. Bu sonuç canlılar açısından neden önemlidir?",
      a: "Aynı miktarda ısı alan suyun sıcaklığı daha az artmıştır; çünkü suyun **öz ısısı yüksektir**. Bunun nedeni moleküller arasındaki hidrojen bağlarıdır.\n\nVücudunun büyük kısmı su olan canlılarda bu özellik, çevre sıcaklığı değiştiğinde vücut sıcaklığının hızla değişmesini önler. Denizler ve göller de aynı nedenle kıyı iklimini ılımanlaştırır."
    }
  ],
  quiz: [
    {
      q: "İnorganik bileşiklerle ilgili aşağıdakilerden hangisi yanlıştır?",
      choices: ["Sindirime uğramadan hücre zarından geçebilirler.", "Hücresel solunumda enerji kaynağı olarak kullanılırlar.", "Bazıları metabolizma sırasında da oluşabilir.", "Yapıya katılabilir ya da düzenleyici görev yapabilirler.", "Su, mineraller, asitler, bazlar ve tuzlar bu gruptadır."],
      answer: 1,
      why: "İnorganik bileşikler enerji vermez; solunumda yakıt olarak organik bileşikler, özellikle glikoz kullanılır."
    },
    {
      q: "Sıcak bir yaz gününde koşu yapan bir sporcu terliyor ve terin buharlaşmasıyla serinliyor. Bu durum suyun hangi özelliğiyle doğrudan ilgilidir?",
      choices: ["Buzun sudan hafif olması", "İyi bir çözücü olması", "Kohezyon özelliğinin bulunması", "Buharlaşma ısısının yüksek olması", "Hidroliz tepkimelerine katılması"],
      answer: 3,
      why: "Suyun buharlaşması için çok ısı gerekir; ter buharlaşırken bu ısıyı deriden alır ve vücut serinler. Bu, yüksek buharlaşma ısısının sonucudur."
    },
    {
      q: "Aşağıdaki mineral–görev eşleştirmelerinden hangisi yanlıştır?",
      choices: ["Magnezyum – tiroksin hormonunun yapısı", "Demir – hemoglobinin yapısı", "Kalsiyum – kanın pıhtılaşması", "Fosfor – ATP ve DNA'nın yapısı", "Flor – diş minesinin sağlamlığı"],
      answer: 0,
      why: "Tiroksin hormonunun yapısında iyot bulunur; magnezyum ise klorofilin yapısına katılır."
    },
    {
      q: "Bir laboratuvarda dört sıvının pH'si ölçülüyor: K sıvısı 2, L sıvısı 5, M sıvısı 7, N sıvısı 9. Bu verilere göre aşağıdakilerden hangisi doğrudur?",
      choices: ["M bazik bir sıvıdır.", "H⁺ derişimi en fazla olan N'dir.", "L, K'den daha asidiktir.", "K'nin H⁺ derişimi L'ninkinin 3 katıdır.", "K'nin H⁺ derişimi L'ninkinin 1000 katıdır."],
      answer: 4,
      why: "K ile L arasındaki 3 birimlik pH farkı, H⁺ derişiminde 10³ = 1000 katlık farka karşılık gelir. M nötrdür; N baziktir ve H⁺ derişimi en az olandır; K, L'den daha asidiktir."
    },
    {
      q: "Su ile ilgili,\n\nI. Yaşlı bir insanın vücudundaki su oranı bir bebeğinkinden azdır.\nII. Tohumlarda su oranının düşük olması metabolizmanın yavaş olmasını sağlar.\nIII. Su, dehidrasyon sentezinde harcanır.\n\nifadelerinden hangileri doğrudur?",
      choices: ["Yalnız I", "Yalnız III", "I ve II", "II ve III", "I, II ve III"],
      answer: 2,
      why: "Yaş ilerledikçe vücuttaki su oranı azalır; tohumların az su içermesi metabolizmayı yavaşlatır. Dehidrasyon sentezinde su harcanmaz, açığa çıkar; su hidrolizde harcanır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "İnorganik Bileşikler",
      subtitle: "Su, mineraller ve pH",
      say: "Merhaba! Bu derste canlıların yapısındaki inorganik bileşikleri, yani su, mineraller, asitler, bazlar ve tuzları öğreneceğiz. Hangisinin ne işe yaradığını ve TYT'nin sevdiği pH yorumlarını birlikte göreceğiz."
    },
    {
      type: "bullets",
      title: "Ortak özellikler",
      items: ["Genellikle dışarıdan hazır alınır", "Sindirilmeden hücre zarından geçer", "Enerji vermez", "Yapıya katılır ya da düzenler"],
      say: "İnorganik bileşikleri canlılar genellikle dışarıdan hazır alır. Molekülleri küçük olduğu için sindirime gerek kalmadan hücre zarından geçebilirler. En önemli nokta şu: Enerji vermezler. Yapıya katılır ya da tepkimeleri düzenlerler."
    },
    {
      type: "bullets",
      title: "Suyun canlılar için önemi",
      items: ["Öz ısısı yüksek: sıcaklık dengesi", "Buharlaşma ısısı yüksek: terleyerek serinleme", "İyi çözücü: taşıma ve tepkimeler", "Buz suda yüzer: göllerde yaşam"],
      say: "Su molekülleri arasında hidrojen bağları kurulur ve bu bağlar suya özel nitelikler kazandırır. Su geç ısınıp geç soğuduğu için vücut sıcaklığını dengeler. Terlediğimizde buharlaşan su vücudumuzu serinletir. Ayrıca iyi bir çözücüdür ve buz suda yüzdüğü için göller yüzeyden donar."
    },
    {
      type: "compare",
      title: "Mineraller ve görevleri",
      left: { label: "Mineral", items: ["Demir", "İyot", "Magnezyum", "Kalsiyum", "Sodyum ve potasyum"] },
      right: { label: "Görev", items: ["Hemoglobin, oksijen taşıma", "Tiroksin hormonu", "Klorofil", "Kemik, diş, pıhtılaşma", "Sinir iletimi, su dengesi"] },
      say: "Demir hemoglobinin yapısındadır, eksikliğinde kansızlık görülür. İyot tiroksin hormonu için gereklidir, eksikliği guatra yol açar. Magnezyum klorofilin merkezindedir. Kalsiyum kemik ve diş yapısına katılır, kanın pıhtılaşmasında da görev alır. Sodyum ve potasyum sinir iletimi için önemlidir."
    },
    {
      type: "formula",
      title: "pH ölçeği",
      formula: "pH 1 azalırsa H⁺ derişimi 10 kat artar",
      note: "pH < 7 asidik · pH = 7 nötr · pH > 7 bazik",
      say: "pH ölçeğinde yedi nötrdür; yedinin altı asidik, üstü baziktir. Ölçek logaritmik olduğu için pH bir birim azaldığında hidrojen iyonu derişimi on kat artar. Yani pH farkı iki ise derişim farkı yüz kattır."
    },
    {
      type: "example",
      title: "pH karşılaştırma",
      q: "pH'si 3 olan çözeltideki H⁺ derişimi, pH'si 6 olanınkinin kaç katıdır?",
      a: "Fark 3 birim → 10³ = 1000 kat",
      say: "İki çözelti arasındaki pH farkı üçtür. Her birim on kat demek olduğu için on üzeri üç, yani bin kat buluruz. pH'si küçük olan çözelti daha asidiktir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["İnorganik bileşikler enerji vermez", "Su: yüksek öz ısı, iyi çözücü", "Fe hemoglobin, I tiroksin, Mg klorofil", "1 birim pH = 10 kat fark", "Asit + baz → tuz + su"],
      say: "Özetleyelim. İnorganik bileşikler enerji vermez ama yaşam için vazgeçilmezdir. Suyun özellikleri hidrojen bağlarından gelir. Mineralleri görevleriyle eşleştir ve pH ölçeğinin logaritmik olduğunu unutma. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "bio-u2",
  id: "bio-karbonhidrat-lipit",
  title: "Organik Bileşikler I: Karbonhidratlar ve Lipitler",
  minutes: 40,
  level: 2,
  freq: 3,
  summary: "Dehidrasyon sentezi ve hidrolizi, karbonhidratların ve lipitlerin çeşitlerini, görevlerini ve besin etiketinden enerji hesaplamayı öğreneceksin.",
  goals: [
    "Dehidrasyon sentezi ile hidrolizi karşılaştırır ve oluşan ya da harcanan su sayısını hesaplar.",
    "Monosakkarit, disakkarit ve polisakkaritleri yapı ve görevlerine göre sınıflandırır.",
    "Doymuş ve doymamış yağları, fosfolipit ve steroidleri ayırt eder.",
    "Bir besin etiketindeki verilerden enerji miktarını hesaplar."
  ],
  sections: [
    {
      h: "Organik bileşikler: yapım ve yıkım",
      body: "Organik bileşiklerin temelinde karbon iskeleti vardır; hepsinde C, H ve O bulunur. Proteinlerde bunlara N, nükleik asitlerde N ve P eklenir. Büyük organik moleküller (polimerler), küçük yapı taşlarının (monomerlerin) birleşmesiyle oluşur.\n\n- **Dehidrasyon sentezi:** İki monomer birleşirken **bir molekül su açığa çıkar**. Enzim ve ATP gerekir.\n- **Hidroliz:** Bağ koparken **bir molekül su harcanır**. Enzim gerekir, ATP harcanmaz. Sindirim bir hidroliz olayıdır.\n\nDüz bir zincirde n monomer birleşirse `bağ sayısı = açığa çıkan su sayısı = n − 1` olur."
    },
    {
      h: "Karbonhidratlar",
      body: "Karbonhidratlar C, H ve O'dan oluşur ve hücrelerin **ilk tercih ettiği enerji kaynağıdır**. Üç gruba ayrılır:\n\n- **Monosakkaritler:** Sindirilmeden emilen en küçük şekerlerdir. 5 karbonlu **riboz** RNA ve ATP'nin, **deoksiriboz** DNA'nın yapısına katılır. 6 karbonlu (C₆H₁₂O₆) **glikoz** kan şekeridir ve solunumun temel yakıtıdır; **fruktoz** meyve şekeridir, **galaktoz** süt şekerinin bileşenidir.\n- **Disakkaritler:** İki monosakkaritin glikozit bağıyla birleşmesinden oluşur.\n\n| Disakkarit | Yapısı | Kaynağı |\n| --- | --- | --- |\n| Maltoz | glikoz + glikoz | Çimlenen arpa (malt) |\n| Sükroz (sakkaroz) | glikoz + fruktoz | Şeker pancarı, şeker kamışı |\n| Laktoz | glikoz + galaktoz | Süt |\n\n- **Polisakkaritler:** Çok sayıda monosakkaritten oluşur. **Nişasta** bitkilerin, **glikojen** hayvanların ve mantarların depo polisakkaritidir; glikojen en çok karaciğerde ve kaslarda depolanır. **Selüloz** bitki hücre duvarının yapısındadır; insan selülozu sindiremez ama lifli besinler bağırsak hareketlerini düzenler. **Kitin**, eklembacaklıların dış iskeletinde ve mantarların hücre duvarında bulunur; yapısında azot vardır.\n\nNişasta, glikojen ve selülozun üçü de yalnızca glikozdan oluşur; aralarındaki fark glikozların bağlanma biçimi ve dallanmadır.\n\n> Deney ipucu: Nişasta **iyot** çözeltisiyle mavi-mor renk verir. Glikoz, maltoz ve laktoz gibi indirgen şekerler **Benedict** ayıracıyla ısıtılınca turuncu-kırmızı çökelek oluşturur; sükroz bu testte renk vermez."
    },
    {
      h: "Lipitler",
      body: "Lipitler suda çözünmez; eter, alkol ve kloroform gibi organik çözücülerde çözünür. Yapılarındaki oksijen oranı karbonhidratlardan az, hidrojen oranı fazla olduğu için gram başına iki kattan fazla enerji verirler: 1 g yağ yaklaşık 9 kcal, 1 g karbonhidrat ya da protein yaklaşık 4 kcal enerji sağlar.\n\n- **Nötr yağlar (trigliseritler):** 1 gliserol ile 3 yağ asidinin **ester bağlarıyla** birleşmesinden oluşur; bu sırada 3 molekül su açığa çıkar. Yağ asitleri **doymuş** (karbonlar arasında yalnızca tek bağ; oda sıcaklığında genellikle katı; tereyağı, iç yağı) ya da **doymamış** (en az bir çift bağ; genellikle sıvı; zeytinyağı, ayçiçek yağı) olabilir. Hindistan cevizi yağı bitkisel olduğu hâlde doymuş yağ asidi oranı yüksek bir istisnadır.\n- **Fosfolipitler:** Gliserol, 2 yağ asidi ve fosfat grubundan oluşur. Suyu seven baş ve suyu sevmeyen kuyruk kısımları sayesinde **hücre zarının temel yapısını** oluşturur.\n- **Steroidler:** Halkalı yapıdadır. **Kolesterol** hayvan hücre zarına katılır; eşey hormonlarının, D vitamininin ve safra tuzlarının yapımında kullanılır. Bitkisel yağlarda kolesterol bulunmaz.\n\nLipitler enerji deposudur; deri altında ısı yalıtımı yapar, iç organları darbelere karşı korur ve yağda çözünen A, D, E, K vitaminlerinin emilimini sağlar. Yağların yıkımında bol miktarda **metabolik su** oluşur."
    },
    {
      h: "Enerji kullanım sırası ve besin etiketi",
      body: "Hücreler enerji için önce karbonhidratları, bunlar yetmezse yağları, en son proteinleri kullanır. Yapıya katılmada ise sıralama protein, yağ, karbonhidrat şeklindedir.\n\n> Bağlam: Bir besin etiketinde porsiyon başına 20 g karbonhidrat, 5 g yağ ve 2 g protein yazıyorsa yaklaşık enerji `20 · 4 + 5 · 9 + 2 · 4 = 133 kcal` olur. Etiket okurken yağın her gramının diğerlerinin iki katından fazla enerji verdiğini unutma."
    }
  ],
  keyPoints: [
    "Dehidrasyon sentezinde monomerler birleşir ve su açığa çıkar; hidrolizde su harcanır ve bağ kopar.",
    "n monomerli düz zincirde n − 1 bağ kurulur, n − 1 su açığa çıkar.",
    "Maltoz = glikoz + glikoz; sükroz = glikoz + fruktoz; laktoz = glikoz + galaktoz.",
    "Nişasta (bitki) ve glikojen (hayvan, mantar) depo; selüloz ve kitin yapısal polisakkarittir.",
    "Riboz RNA'da ve ATP'de, deoksiriboz DNA'da bulunur.",
    "Trigliserit = 1 gliserol + 3 yağ asidi; sentezinde 3 su açığa çıkar.",
    "1 g yağ ≈ 9 kcal; 1 g karbonhidrat ≈ 1 g protein ≈ 4 kcal.",
    "Fosfolipit zarın temelidir; kolesterol hayvan hücre zarında ve hormon, D vitamini yapımında görev alır.",
    "Nişasta + iyot → mavi-mor; indirgen şeker + Benedict (ısıtma) → turuncu-kırmızı."
  ],
  pitfalls: [
    "Nişasta ve selülozun farklı monomerlerden oluştuğunu sanmak; ikisi de glikozdan oluşur.",
    "Glikojenin bitkilerde depolandığını düşünmek; bitkilerde depo polisakkarit nişastadır.",
    "Hidrolizde ATP harcandığını sanmak; hidroliz için enzim ve su yeterlidir.",
    "Sükrozun Benedict testinde renk verdiğini düşünmek.",
    "Bitkisel her yağın doymamış olduğunu sanmak (Hindistan cevizi yağı istisnadır)."
  ],
  examples: [
    {
      q: "60 glikoz molekülünün birleşmesiyle dallanmamış bir nişasta zinciri oluşuyor. Bu sentezde kaç molekül su açığa çıkar? Oluşan zincir tamamen hidroliz edilirse kaç molekül su harcanır?",
      a: "Düz zincirde n monomer arasında n − 1 bağ kurulur.\n\n`60 − 1 = 59 glikozit bağı`\n\nHer bağ için bir su açığa çıktığından sentezde **59 su** açığa çıkar. Hidrolizde aynı 59 bağ koparılır ve **59 su** harcanır."
    },
    {
      q: "4 molekül trigliserit sentezlenirken toplam kaç molekül su açığa çıkar ve kaç yağ asidi kullanılır?",
      a: "Bir trigliseritte 1 gliserole 3 yağ asidi ester bağıyla bağlanır; her bağ için bir su açığa çıkar.\n\n- Bir trigliserit: 3 yağ asidi, 3 su\n- Dört trigliserit: `4 · 3 = 12` yağ asidi, `4 · 3 = 12` su\n\nAyrıca 4 gliserol kullanılır."
    }
  ],
  quiz: [
    {
      q: "Bir kahvaltılık gevrek paketinin üzerinde, 40 g'lık porsiyonda 28 g karbonhidrat, 4 g yağ ve 4 g protein bulunduğu yazıyor. Karbonhidrat ve proteinin gramı 4 kcal, yağın gramı 9 kcal enerji verdiğine göre bir porsiyonun enerjisi kaç kcal'dir?",
      choices: ["128", "144", "152", "164", "180"],
      answer: 3,
      why: "Karbonhidrat: 28 · 4 = 112 kcal; yağ: 4 · 9 = 36 kcal; protein: 4 · 4 = 16 kcal. Toplam 112 + 36 + 16 = 164 kcal."
    },
    {
      q: "Aşağıdakilerden hangisi hem bitki hem de hayvan hücrelerinde bulunur?",
      choices: ["Riboz", "Nişasta", "Glikojen", "Selüloz", "Kitin"],
      answer: 0,
      why: "Riboz, RNA'nın ve ATP'nin yapısında bulunduğu için bütün hücrelerde vardır. Nişasta ve selüloz bitkilere, glikojen hayvanlara ve mantarlara, kitin eklembacaklılara ve mantarlara özgüdür."
    },
    {
      q: "Bir öğrenci dört tüpe eşit miktarda sırasıyla glikoz, sükroz, nişasta ve maltoz çözeltisi koyuyor. Her tüpe Benedict ayıracı ekleyip tüpleri kaynayan su banyosunda ısıtıyor. Hangi tüplerde turuncu-kırmızı çökelek oluşması beklenir?",
      choices: ["Yalnız glikoz", "Glikoz ve sükroz", "Sükroz ve nişasta", "Nişasta ve maltoz", "Glikoz ve maltoz"],
      answer: 4,
      why: "Benedict testi indirgen şekerleri gösterir; glikoz ve maltoz indirgen şekerdir. Sükrozda glikoz ile fruktozun indirgen uçları birbirine bağlı olduğu için test olumsuzdur. Nişasta da bu testte renk vermez; nişasta iyotla tanınır."
    },
    {
      q: "Glikojen ile ilgili aşağıdakilerden hangisi doğrudur?",
      choices: ["Bitkilerin depo polisakkaritidir.", "Monomeri fruktozdur.", "Hayvanlarda en çok karaciğerde ve kaslarda depolanır.", "Bitki hücre duvarının yapısına katılır.", "Sindirimi sırasında su açığa çıkar."],
      answer: 2,
      why: "Glikojen hayvanların ve mantarların depo polisakkaritidir; glikozdan oluşur ve en çok karaciğerde ve kaslarda depolanır. Sindirim hidroliz olduğu için su açığa çıkmaz, harcanır."
    },
    {
      q: "Lipitlerle ilgili,\n\nI. Doymamış yağ asitlerinin karbon zincirinde en az bir çift bağ bulunur.\nII. Kolesterol, eşey hormonlarının ve D vitamininin yapımında kullanılır.\nIII. Eşit kütledeki yağ ve glikozun solunumda yıkılmasıyla eşit miktarda enerji elde edilir.\n\nifadelerinden hangileri doğrudur?",
      choices: ["Yalnız I", "I ve II", "I ve III", "II ve III", "I, II ve III"],
      answer: 1,
      why: "I ve II doğrudur. III yanlıştır: Yağın gramı yaklaşık 9 kcal, glikozun gramı yaklaşık 4 kcal enerji verir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Karbonhidratlar ve Lipitler",
      subtitle: "Enerji veren organik bileşikler",
      say: "Merhaba! Bu derste organik bileşiklerin ilk iki büyük grubunu, karbonhidratları ve lipitleri öğreneceğiz. Dehidrasyon ve hidroliz hesaplarından besin etiketi okumaya kadar TYT'de sık sorulan noktaları birlikte çalışacağız."
    },
    {
      type: "compare",
      title: "Yapım ve yıkım",
      left: { label: "Dehidrasyon sentezi", items: ["Monomerler birleşir", "Su açığa çıkar", "Enzim ve ATP gerekir"] },
      right: { label: "Hidroliz", items: ["Bağlar kopar", "Su harcanır", "Sindirim bir hidrolizdir"] },
      say: "Küçük yapı taşları birleşirken her bağ için bir su molekülü açığa çıkar; buna dehidrasyon sentezi denir. Tersinde, yani hidrolizde, her bağı koparmak için bir su harcanır. Sindirim bir hidroliz olayıdır ve ATP gerektirmez."
    },
    {
      type: "formula",
      title: "Zincirde bağ ve su sayısı",
      formula: "bağ sayısı = su sayısı = n − 1",
      note: "n: düz zincirdeki monomer sayısı",
      say: "Düz bir zincirde n tane monomer varsa aralarında n eksi bir bağ kurulur. Her bağ için bir su çıktığına göre açığa çıkan su da n eksi birdir. Örneğin altmış glikozdan oluşan zincirde elli dokuz su açığa çıkar."
    },
    {
      type: "bullets",
      title: "Karbonhidratlar",
      items: ["Glikoz, fruktoz, galaktoz: 6 karbonlu", "Riboz RNA'da, deoksiriboz DNA'da", "Maltoz, sükroz, laktoz: disakkarit", "Nişasta bitkide, glikojen hayvanda depo", "Selüloz ve kitin: yapısal"],
      say: "Glikoz, fruktoz ve galaktoz altı karbonlu şekerlerdir. Riboz ve deoksiriboz beş karbonludur ve nükleik asitlerin yapısına katılır. Maltoz iki glikozdan, sükroz glikoz ve fruktozdan, laktoz glikoz ve galaktozdan oluşur. Bitkiler nişasta, hayvanlar glikojen depolar."
    },
    {
      type: "compare",
      title: "Yağ asitleri",
      left: { label: "Doymuş", items: ["Yalnızca tek bağ", "Oda sıcaklığında katı", "Tereyağı, iç yağı"] },
      right: { label: "Doymamış", items: ["En az bir çift bağ", "Oda sıcaklığında sıvı", "Zeytinyağı, ayçiçek yağı"] },
      say: "Trigliserit bir gliserol ve üç yağ asidinden oluşur. Doymuş yağ asitlerinde karbonlar arasında yalnızca tek bağ vardır ve bu yağlar oda sıcaklığında genellikle katıdır. Doymamış yağ asitlerinde en az bir çift bağ bulunur; bu yağlar genellikle sıvıdır."
    },
    {
      type: "example",
      title: "Besin etiketi",
      q: "Porsiyonda 20 g karbonhidrat, 5 g yağ, 2 g protein var. Enerji kaç kcal?",
      a: "20 · 4 + 5 · 9 + 2 · 4 = 80 + 45 + 8 = 133 kcal",
      say: "Karbonhidrat ve proteinin her gramı yaklaşık dört, yağın her gramı yaklaşık dokuz kilokalori verir. Yirmi çarpı dört seksen, beş çarpı dokuz kırk beş, iki çarpı dört sekiz eder. Toplam yüz otuz üç kilokalori buluruz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Dehidrasyonda su çıkar, hidrolizde harcanır", "n monomer → n − 1 bağ", "Nişasta bitkide, glikojen hayvanda", "Yağ, gram başına en çok enerjiyi verir", "Fosfolipit zarın temelidir"],
      say: "Özetleyelim. Sentezde su çıkar, hidrolizde su harcanır. Nişasta bitkilerin, glikojen hayvanların deposudur. Yağlar gram başına en çok enerjiyi verir ve fosfolipitler zarın temelini oluşturur. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "bio-u2",
  id: "bio-protein-enzim",
  title: "Organik Bileşikler II: Proteinler ve Enzimler",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Proteinlerin yapısını ve görevlerini, peptit bağı hesabını, enzimlerin nasıl çalıştığını ve enzim etkinliğini etkileyen faktörleri deney düzenekleriyle öğreneceksin.",
  goals: [
    "Amino asitlerin peptit bağıyla birleşmesini açıklar ve bağ ile su sayısını hesaplar.",
    "Proteinlerin görevlerini örneklerle açıklar ve denatürasyonu yorumlar.",
    "Bileşik enzimin kısımlarını ve enzimlerin özelliklerini açıklar.",
    "Sıcaklık, pH, substrat ve enzim derişiminin enzim etkinliğine etkisini deney verileriyle yorumlar."
  ],
  sections: [
    {
      h: "Proteinlerin yapısı",
      body: "Proteinlerin yapı taşı **amino asitlerdir**. Canlılarda proteinlerin yapısına katılan **20 çeşit** amino asit bulunur. Her amino asitte merkezdeki bir karbona bağlı **amino grubu (–NH₂)**, **karboksil grubu (–COOH)**, bir hidrojen ve amino asitten amino aside değişen **R grubu** vardır. Bu nedenle proteinlerde C, H ve O'nun yanında mutlaka **N**, bazılarında **S** bulunur.\n\nİki amino asit, birinin karboksil grubu ile diğerinin amino grubu arasında kurulan **peptit bağıyla** birleşir ve bir su açığa çıkar. Çok sayıda amino asit polipeptit zincirini oluşturur:\n\n`peptit bağı sayısı = açığa çıkan su = amino asit sayısı − zincir sayısı`\n\nVücudun üretemediği ve besinlerle alınması gereken amino asitlere **temel (esansiyel) amino asitler** denir; bitkiler ise ihtiyaç duydukları bütün amino asitleri sentezleyebilir.\n\nProteinlerin çeşitliliği, amino asitlerin **sayısına, çeşidine ve dizilişine** bağlıdır. Bu diziliş DNA'daki bilgiye göre belirlendiği için proteinler **türe ve bireye özgüdür**; organ nakillerinde doku uyumunun aranması bu yüzdendir."
    },
    {
      h: "Proteinlerin görevleri ve denatürasyon",
      body: "Proteinler yapıya en çok katılan organik bileşiklerdir:\n\n- Yapı: keratin (saç, tırnak), kolajen (kıkırdak, deri)\n- Enzim: amilaz, pepsin\n- Hormon: insülin\n- Taşıma: hemoglobin\n- Savunma: antikorlar\n- Kasılma: aktin ve miyozin\n\nEnerji için ancak karbonhidrat ve yağlar yetersiz kaldığında kullanılırlar; yıkımlarında amonyak gibi azotlu atıklar oluşur.\n\nYüksek sıcaklık, aşırı pH değişimi ve ağır metaller proteinin üç boyutlu yapısını bozar; buna **denatürasyon** denir ve protein işlevini kaybeder. Pişen yumurta akının katılaşması bir denatürasyondur.\n\n> Deney ipucu: Proteinler **biüret** ayıracıyla mor renk verir."
    },
    {
      h: "Enzimler: biyolojik katalizörler",
      body: "Enzimler, hücrede sentezlenen ve kimyasal tepkimeleri **aktivasyon enerjisini düşürerek hızlandıran** biyolojik katalizörlerdir. Tepkimeden değişmeden çıktıkları için tekrar tekrar kullanılabilirler.\n\n- Enzimlerin çoğu proteindir ve ribozomlarda sentezlenir.\n- Yalnızca protein kısmından oluşan enzimlere **basit enzim** denir. **Bileşik enzimlerde** protein kısmı (**apoenzim**) ile yardımcı kısım birlikte çalışır. Yardımcı kısım mineral iyonuysa **kofaktör** (Mg²⁺, Zn²⁺, Fe²⁺), organik bir molekülse **koenzim** adını alır; koenzimlerin çoğu **B grubu vitaminlerinden** yapılır.\n- Hangi substrata etki edileceğini **apoenzim** belirler; bir koenzim farklı apoenzimlerle çalışabilir.\n- Enzimler **substrata özgüdür**: Substrat, enzimin aktif bölgesine anahtarın kilide uyması gibi yerleşir.\n- Enzimler hücre içinde de dışında da (sindirim kanalında, deney tüpünde) çalışabilir.\n- Çoğu enzimin adı, etki ettiği maddenin adına **-az** eki getirilerek verilir: maltaz, laktaz, lipaz."
    },
    {
      h: "Enzim etkinliğini etkileyen faktörler",
      body: "- **Sıcaklık:** Her enzimin en iyi çalıştığı bir **optimum sıcaklık** vardır; insan enzimlerinde bu yaklaşık 37 °C'dir. Düşük sıcaklıkta enzim yavaşlar ama yapısı bozulmaz; ortam ısınınca yeniden çalışır. Yüksek sıcaklıkta ise enzim denatüre olur ve sıcaklık düşse bile genellikle eski hâline dönmez.\n- **pH:** Her enzimin optimum pH'si farklıdır: Mide enzimi pepsin yaklaşık pH 2'de, tükürük amilazı nötre yakın pH'de, ince bağırsaktaki tripsin hafif bazik ortamda en iyi çalışır.\n- **Substrat derişimi:** Enzim miktarı sabitken substrat arttıkça hız artar; bütün enzimlerin aktif bölgeleri dolunca hız **sabitlenir**.\n- **Enzim derişimi:** Substrat bol ise enzim miktarı arttıkça tepkime hızlanır. Substrat miktarı aynıysa oluşacak **toplam ürün miktarı değişmez**, yalnızca daha kısa sürede oluşur.\n- **Su miktarı:** Enzimler sulu ortamda çalışır; kuru tohumlarda enzim etkinliği çok düşüktür.\n- **Yardımcı kısım ve inhibitörler:** Kofaktör ya da koenzim eksikse bileşik enzim çalışmaz; ağır metaller ve siyanür gibi zehirler enzimleri baskılar.\n\n> TYT'de nasıl sorulur? Çoğunlukla sıcaklığa, pH'ye ya da substrat derişimine bağlı bir hız grafiği betimlenir ya da farklı koşullardaki tüplerden oluşan bir deney düzeneği verilir."
    }
  ],
  keyPoints: [
    "Amino asitte amino grubu, karboksil grubu, H ve R grubu bulunur; proteinlerde mutlaka N vardır.",
    "Peptit bağı (ve açığa çıkan su) sayısı = amino asit sayısı − polipeptit zinciri sayısı.",
    "Protein çeşitliliği amino asitlerin sayısına, çeşidine ve dizilişine bağlıdır; proteinler türe ve bireye özgüdür.",
    "Denatürasyon: yüksek sıcaklık, aşırı pH ya da ağır metal → yapı ve işlev kaybı.",
    "Enzim aktivasyon enerjisini düşürür ve tepkimeden değişmeden çıkar.",
    "Bileşik enzim = apoenzim + kofaktör (mineral) ya da koenzim (çoğu B vitamini).",
    "Düşük sıcaklık enzimi geçici olarak yavaşlatır; yüksek sıcaklık kalıcı olarak bozar.",
    "Enzim miktarını artırmak hızı artırır, toplam ürün miktarını değiştirmez."
  ],
  pitfalls: [
    "Zincir sayısını hesaba katmadan su sayısını amino asit sayısı − 1 olarak bulmak.",
    "Düşük sıcaklıkta enzimin denatüre olduğunu sanmak.",
    "Enzim miktarı artınca ürün miktarının da arttığını düşünmek.",
    "Bütün enzimlerin optimum pH'sinin 7 olduğunu sanmak (pepsin ≈ 2).",
    "Substrat özgüllüğünü koenzimin belirlediğini düşünmek; bunu apoenzim belirler."
  ],
  examples: [
    {
      q: "Toplam 150 amino asitten oluşan ve iki polipeptit zincirinden yapılmış bir proteinin sentezinde kaç peptit bağı kurulur?",
      a: "Her zincirde, amino asit sayısının bir eksiği kadar peptit bağı vardır. Zincirler x ve y amino asitli ise bağ sayısı (x − 1) + (y − 1) = x + y − 2 olur.\n\n`150 − 2 = 148`\n\nYani 148 peptit bağı kurulur ve 148 molekül su açığa çıkar."
    },
    {
      q: "Bir öğrenci üç tüpteki tükürük amilazı çözeltisini sırasıyla 0, 37 ve 90 °C'de 10 dakika bekletiyor, sonra her birini aynı sıcaklıktaki eşit miktar nişasta çözeltisiyle karıştırıp 20 dakika daha bu sıcaklıklarda tutuyor. Ardından tüplere iyot çözeltisi damlatıyor. Sonuçları yorumlayınız.",
      a: "- **0 °C:** Enzim çok yavaş çalışır, nişasta büyük ölçüde kalır; **mavi-mor renk** görülür.\n- **37 °C:** Optimum sıcaklıkta nişasta parçalanır; **mavi-mor renk görülmez**.\n- **90 °C:** Enzim denatüre olmuştur, nişasta sindirilmez; **mavi-mor renk** görülür.\n\nTüpler sonra 37 °C'ye alınırsa yalnızca 0 °C'deki tüpte sindirim başlar; çünkü düşük sıcaklığın etkisi geri dönüşlü, yüksek sıcaklığın etkisi kalıcıdır."
    }
  ],
  quiz: [
    {
      q: "Üç polipeptit zincirinden oluşan bir proteinde toplam 240 amino asit bulunuyor. Bu proteinin sentezi sırasında kaç molekül su açığa çıkar?",
      choices: ["236", "237", "238", "239", "240"],
      answer: 1,
      why: "Her zincirde amino asit sayısının bir eksiği kadar peptit bağı kurulur. Üç zincir için toplam bağ sayısı 240 − 3 = 237'dir; her bağda bir su açığa çıktığı için 237 su oluşur."
    },
    {
      q: "Bir öğrenci eşit miktarda nişasta çözeltisi ve tükürük amilazı içeren dört tüp hazırlıyor:\n\n| Tüp | Koşul |\n| --- | --- |\n| 1 | 0 °C, pH 7 |\n| 2 | 37 °C, pH 7 |\n| 3 | Amilaz önceden kaynatılmış, 37 °C, pH 7 |\n| 4 | 37 °C, pH 2 |\n\n30 dakika sonra tüplere iyot çözeltisi damlatılıyor. Buna göre,\n\nI. Mavi-mor rengin görülmediği tek tüp 2. tüptür.\nII. 1. tüp 37 °C'ye alınırsa nişasta sindirimi başlar.\nIII. 3. tüpteki enzim, substrat yetersiz olduğu için çalışmamıştır.\n\nifadelerinden hangileri doğrudur?",
      choices: ["Yalnız I", "Yalnız II", "I ve II", "II ve III", "I, II ve III"],
      answer: 2,
      why: "Amilaz yalnızca 2. tüpte uygun sıcaklık ve pH'de çalışır; diğer tüplerde nişasta kalır ve mavi-mor renk görülür. 0 °C'nin etkisi geri dönüşlüdür; tüp ısıtılınca enzim çalışır. 3. tüpte enzimin çalışmamasının nedeni substrat değil, kaynatmayla denatüre olmasıdır."
    },
    {
      q: "Bileşik enzimlerle ilgili aşağıdakilerden hangisi doğrudur?",
      choices: ["Substrat özgüllüğünü apoenzim belirler.", "Koenzimler yalnızca mineral iyonlarından oluşur.", "Bir koenzim yalnızca tek bir apoenzimle çalışabilir.", "Apoenzim yardımcı kısım olmadan tepkimeyi hızlandırabilir.", "Kofaktörler genellikle B grubu vitaminleridir."],
      answer: 0,
      why: "Hangi substratın bağlanacağını protein kısmı olan apoenzim belirler. Koenzimler organiktir ve çoğu B vitaminidir; mineraller ise kofaktördür. Bir koenzim farklı apoenzimlerle çalışabilir ve bileşik enzim ancak iki kısım birlikteyken etkindir."
    },
    {
      q: "Sabit miktarda enzim içeren bir ortama giderek artan miktarda substrat ekleniyor. Tepkime hızı önce artıyor, belirli bir substrat derişiminden sonra artan substrata rağmen sabit kalıyor. Hızın sabit kalmasının nedeni aşağıdakilerden hangisidir?",
      choices: ["Enzimlerin denatüre olması", "Substratın tükenmesi", "Ortam pH'sinin değişmesi", "Ürünün enzime dönüşmesi", "Bütün enzimlerin aktif bölgelerinin substratla dolması"],
      answer: 4,
      why: "Enzim miktarı sabit olduğu için bütün aktif bölgeler dolduğunda ortama eklenen substrat hızı artıramaz; enzim doygunluğa ulaşmıştır. Substrat tükenmemiştir, aksine fazladır."
    },
    {
      q: "Belirli miktarda substrat bulunan bir tüpe eklenen enzim miktarı iki katına çıkarılıyor; diğer koşullar optimum ve sabit tutuluyor. Buna göre,\n\nI. Tepkime hızı artar.\nII. Oluşan toplam ürün miktarı iki katına çıkar.\nIII. Substratın tükenme süresi kısalır.\n\nifadelerinden hangileri doğrudur?",
      choices: ["Yalnız I", "Yalnız II", "I ve II", "I ve III", "I, II ve III"],
      answer: 3,
      why: "Daha fazla enzim tepkimeyi hızlandırır ve substrat daha çabuk tükenir. Toplam ürün ise substrat miktarına bağlıdır; substrat aynı kaldığı için ürün miktarı değişmez."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Proteinler ve Enzimler",
      subtitle: "Hücrenin iş gücü",
      say: "Merhaba! Bu derste proteinlerin nasıl yapıldığını ve hücrenin işçileri olan enzimlerin nasıl çalıştığını öğreneceğiz. Peptit bağı hesabını ve enzim deneylerini TYT'nin sorduğu biçimde çalışacağız."
    },
    {
      type: "formula",
      title: "Peptit bağı sayısı",
      formula: "Peptit bağı = su = amino asit sayısı − zincir sayısı",
      note: "Tek zincirde: n − 1",
      say: "Amino asitler peptit bağıyla birleşir ve her bağda bir su açığa çıkar. Tek zincirde bağ sayısı amino asit sayısının bir eksiğidir. Zincir sayısı birden fazlaysa amino asit sayısından zincir sayısını çıkarırız."
    },
    {
      type: "bullets",
      title: "Proteinlerin görevleri",
      items: ["Yapı: keratin, kolajen", "Enzim: amilaz, pepsin", "Hormon: insülin; taşıma: hemoglobin", "Savunma: antikor; kasılma: aktin, miyozin", "Yüksek sıcaklıkta ve aşırı pH'de denatüre olur"],
      say: "Proteinler yapıya en çok katılan bileşiklerdir. Enzim, hormon, taşıyıcı, antikor ve kas proteini olarak çalışırlar. Yüksek sıcaklık ya da aşırı asitlik proteinin şeklini bozar. Buna denatürasyon denir; pişen yumurta akı güzel bir örnektir."
    },
    {
      type: "compare",
      title: "Bileşik enzim",
      left: { label: "Apoenzim", items: ["Protein kısmı", "Substratı seçer", "Ribozomda yapılır"] },
      right: { label: "Yardımcı kısım", items: ["Kofaktör: mineral iyonu", "Koenzim: organik, çoğu B vitamini", "Farklı apoenzimlerle çalışabilir"] },
      say: "Bileşik enzimler iki kısımdan oluşur. Protein kısmına apoenzim denir ve hangi substrata etki edileceğini o belirler. Yardımcı kısım mineral ise kofaktör, organik bir molekülse koenzim adını alır. Koenzimlerin çoğu B grubu vitaminlerinden yapılır."
    },
    {
      type: "bullets",
      title: "Enzim hızını etkileyenler",
      items: ["Sıcaklık: optimumda en hızlı", "pH: pepsin asitte, tripsin bazikte", "Substrat artınca hız artar, sonra sabitlenir", "Enzim artınca hız artar, ürün değişmez", "Su, yardımcı kısım ve inhibitörler"],
      say: "Her enzimin en iyi çalıştığı bir sıcaklık ve pH değeri vardır. Substrat arttıkça hız artar ama bütün enzimler dolunca sabitlenir. Enzim miktarını artırmak tepkimeyi hızlandırır, fakat ürünün toplam miktarını değiştirmez. Bu tuzağa dikkat et!"
    },
    {
      type: "compare",
      title: "Soğuk ve sıcak",
      left: { label: "Düşük sıcaklık", items: ["Enzim yavaşlar", "Yapı bozulmaz", "Isınınca yeniden çalışır"] },
      right: { label: "Yüksek sıcaklık", items: ["Enzim denatüre olur", "Yapı bozulur", "Soğusa da çalışmaz"] },
      say: "Düşük sıcaklıkta enzim yavaşlar ama yapısı bozulmaz; ortam ısınınca yeniden çalışır. Yüksek sıcaklıkta ise enzimin üç boyutlu yapısı bozulur ve sıcaklık düşse bile çoğu zaman eski hâline dönmez. Besinlerin buzdolabında geç bozulması da düşük sıcaklığın enzimleri yavaşlatmasıyla ilgilidir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Bağ sayısı = amino asit − zincir", "Proteinler türe ve bireye özgüdür", "Apoenzim özgüllüğü belirler", "Soğuk geçici, sıcak kalıcı etki", "Enzim artarsa ürün miktarı değişmez"],
      say: "Özetleyelim. Peptit bağı sayısını, amino asit sayısından zincir sayısını çıkararak bulursun. Enzimler tepkimeyi hızlandırır ama ürün miktarını değiştirmez. Düşük sıcaklığın etkisi geçici, yüksek sıcaklığınki kalıcıdır. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "bio-u2",
  id: "bio-vitamin-nukleik-asit-atp",
  title: "Organik Bileşikler III: Vitaminler, Nükleik Asitler ve ATP",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Vitaminlerin gruplarını ve eksiklik belirtilerini, DNA ile RNA'nın yapısını, baz eşleşmesi ve hidrojen bağı hesabını ve ATP'nin hücredeki görevini öğreneceksin.",
  goals: [
    "Yağda ve suda çözünen vitaminleri karşılaştırır ve eksiklik belirtileriyle eşleştirir.",
    "DNA ile RNA'yı yapı, görev ve bulunduğu yer bakımından karşılaştırır.",
    "Baz eşleşmesi kuralına göre çift zincirli DNA'da nükleotit ve hidrojen bağı sayılarını hesaplar.",
    "ATP'nin yapısını açıklar ve ATP harcanan olayları ayırt eder."
  ],
  sections: [
    {
      h: "Vitaminler",
      body: "Vitaminler az miktarda gereken, **düzenleyici** organik bileşiklerdir. Enerji vermezler ve sindirime uğramadan emilirler. Birçoğu koenzimlerin yapısına katılarak enzimlerin çalışmasını sağlar. Çözündükleri ortama göre iki gruba ayrılırlar:\n\n| Özellik | Yağda çözünenler (A, D, E, K) | Suda çözünenler (B grubu, C) |\n| --- | --- | --- |\n| Emilim | Yağlarla birlikte | Suyla birlikte |\n| Depolanma | Karaciğerde ve yağ dokusunda depolanır | Genellikle depolanmaz, fazlası idrarla atılır |\n| Aşırı alım | Birikerek zehirlenmeye yol açabilir | Zehirlenme riski düşüktür |\n| Isıya dayanıklılık | Daha dayanıklı | Kolay bozulur (özellikle C) |\n\nEksiklik belirtileri sık sorulur: A vitamini eksikliğinde **gece körlüğü**, D vitamini eksikliğinde çocuklarda **raşitizm** (kemik yumuşaması), K vitamini eksikliğinde **kanın pıhtılaşmasında gecikme**, C vitamini eksikliğinde **skorbüt** (diş eti kanaması), B₁ eksikliğinde **beriberi**, B₁₂ eksikliğinde **kansızlık** görülür.\n\n> Bilgi: D vitamini deride güneş ışığının etkisiyle üretilebilir. K vitamini ve bazı B vitaminleri kalın bağırsaktaki bakteriler tarafından sentezlenir. Havuçtaki karoten vücutta A vitaminine dönüşür; bu tür öncül maddelere provitamin denir."
    },
    {
      h: "Nükleik asitler: DNA ve RNA",
      body: "Nükleik asitlerin yapı birimi **nükleotittir**. Her nükleotit üç parçadan oluşur: **azotlu organik baz + 5 karbonlu şeker + fosfat**. Bazlar iki gruptur: çift halkalı **pürinler** (adenin, guanin) ve tek halkalı **pirimidinler** (sitozin, timin, urasil).\n\n| Özellik | DNA | RNA |\n| --- | --- | --- |\n| Şeker | Deoksiriboz | Riboz |\n| Bazlar | A, G, C, T | A, G, C, U |\n| Zincir | Çift zincir (sarmal) | Tek zincir |\n| Görev | Kalıtsal bilgiyi saklar, kendini eşler | Protein sentezinde görev alır |\n| Yeri (ökaryot) | Çekirdek, mitokondri, kloroplast | Çekirdek, sitoplazma, ribozom, mitokondri, kloroplast |\n\nRNA, DNA'daki bilgiye göre sentezlenir. Üç çeşidi vardır: Bilgiyi ribozoma taşıyan **mRNA**, amino asit taşıyan **tRNA** ve ribozomun yapısına katılan **rRNA**.\n\nÇift zincirli DNA'da karşılıklı bazlar **hidrojen bağlarıyla** eşleşir: **A ile T arasında 2, G ile C arasında 3** hidrojen bağı vardır. Bu yüzden:\n\n- `A = T` ve `G = C`; dolayısıyla `A + G = T + C` (pürin = pirimidin)\n- Nükleotit sayısı = şeker sayısı = fosfat sayısı = baz sayısı\n- `Hidrojen bağı = 2 · (A–T çifti) + 3 · (G–C çifti)`\n\nAynı zincirdeki komşu nükleotitler, şeker ile fosfat arasında kurulan **fosfodiester bağlarıyla** bağlanır."
    },
    {
      h: "ATP: hücrenin enerji parası",
      body: "**ATP (adenozin trifosfat)**; adenin bazı, riboz şekeri ve **üç fosfat** grubundan oluşur. Adenin ile ribozun oluşturduğu kısma adenozin denir. Fosfatlar arasındaki bağlar yüksek enerjilidir.\n\n`ATP + su → ADP + fosfat + enerji`\n\nATP'nin hidroliziyle açığa çıkan enerji; aktif taşıma, kas kasılması, sinir iletimi, endositoz-ekzositoz ve sentez tepkimelerinde kullanılır. ADP'ye fosfat eklenerek yeniden ATP yapılmasına **fosforilasyon** denir.\n\n- ATP sitoplazmada ve mitokondride (hücresel solunum), bitkilerde ayrıca kloroplastta (fotosentez) üretilir. Kloroplastta üretilen ATP fotosentezin kendi tepkimelerinde harcanır.\n- ATP depolanmaz ve hücreler arasında taşınmaz; her hücre kendi ATP'sini üretir.\n- Difüzyon, osmoz ve sindirim (hidroliz) ATP harcamaz.\n\n> Dikkat: ATP'deki şeker ribozdur. Bu yüzden ATP yapı bakımından bir RNA nükleotidine benzer; farkı üç fosfat taşımasıdır."
    }
  ],
  keyPoints: [
    "Yağda çözünen vitaminler (A, D, E, K) depolanır; fazlası birikebilir.",
    "Suda çözünen vitaminler (B grubu, C) genellikle depolanmaz; düzenli alınmalıdır.",
    "Eksiklikler: A gece körlüğü, D raşitizm, K pıhtılaşma gecikmesi, C skorbüt.",
    "Nükleotit = azotlu baz + 5 karbonlu şeker + fosfat.",
    "DNA: deoksiriboz, A-G-C-T, çift zincir; RNA: riboz, A-G-C-U, tek zincir.",
    "A ile T arasında 2, G ile C arasında 3 hidrojen bağı; çift zincirde A = T, G = C.",
    "ATP = adenin + riboz + 3 fosfat; her hücre kendi ATP'sini üretir.",
    "Difüzyon, osmoz ve hidroliz ATP harcamaz."
  ],
  pitfalls: [
    "Vitaminlerin enerji verdiğini düşünmek.",
    "Tek zincirli nükleik asitlerde de A = T kuralını uygulamak.",
    "ATP'deki şekeri deoksiriboz sanmak; ATP'de riboz bulunur.",
    "Kloroplastta üretilen ATP'nin hücrenin bütün işlerinde kullanıldığını düşünmek.",
    "Hidrojen bağı hesabında nükleotit sayısını baz çifti sayısıyla karıştırmak."
  ],
  examples: [
    {
      q: "200 nükleotitten oluşan çift zincirli bir DNA molekülünde 30 adenin bulunuyor. Bu molekülde kaç guanin ve kaç hidrojen bağı vardır?",
      a: "A = T olduğundan timin de 30'dur. Kalan nükleotitler G ve C'dir:\n\n`200 − (30 + 30) = 140` → G = C = 70\n\nA–T çifti sayısı 30, G–C çifti sayısı 70'tir.\n\n`H bağı = 2 · 30 + 3 · 70 = 60 + 210 = 270`\n\nMolekülde 70 guanin ve 270 hidrojen bağı vardır."
    }
  ],
  quiz: [
    {
      q: "120 nükleotitten oluşan çift zincirli bir DNA molekülünde 40 sitozin bulunuyor. Bu molekülde kaç hidrojen bağı vardır?",
      choices: ["140", "150", "160", "180", "200"],
      answer: 2,
      why: "G = C = 40 olduğundan 40 G–C çifti vardır. Kalan 120 − 80 = 40 nükleotit A ve T'dir; bunlar 20 A–T çifti oluşturur. H bağı = 2 · 20 + 3 · 40 = 40 + 120 = 160."
    },
    {
      q: "Bir araştırmacı üç örnekteki nükleik asitlerin baz oranlarını (%) ölçüyor:\n\n| Örnek | A | T | G | C | U |\n| --- | --- | --- | --- | --- | --- |\n| I | 30 | 30 | 20 | 20 | 0 |\n| II | 25 | 15 | 35 | 25 | 0 |\n| III | 20 | 0 | 30 | 25 | 25 |\n\nBu verilere göre aşağıdakilerden hangisi söylenebilir?",
      choices: ["I. örnek RNA'dır.", "II. örnek çift zincirli DNA'dır.", "III. örnekte deoksiriboz şekeri bulunur.", "I. örnekte pürin sayısı pirimidin sayısından fazladır.", "II. örnek tek zincirli DNA'dır."],
      answer: 4,
      why: "Timin içeren I ve II DNA'dır; urasil içeren III RNA'dır ve şekeri ribozdur. I'de A = T ve G = C olduğu için çift zincirlidir ve pürinler pirimidinlere eşittir. II'de A ≠ T ve G ≠ C olduğundan tek zincirli bir DNA'dır."
    },
    {
      q: "Kapalı ortamda yaşayan ve güneş ışığından az yararlanan bir çocukta kemiklerde yumuşama ve şekil bozukluğu görülüyor. Doktor, çocuğun güneş ışığından daha çok yararlanmasını ve eksik olan vitamini takviye olarak almasını öneriyor. Bu vitaminle ilgili aşağıdakilerden hangisi doğrudur?",
      choices: ["Suda çözündüğü için fazlası idrarla hemen atılır.", "Yağda çözünür ve vücutta depolanabilir.", "Eksikliğinde gece körlüğü görülür.", "Kanın pıhtılaşmasında doğrudan görev alır.", "Kalın bağırsaktaki bakteriler tarafından üretilir."],
      answer: 1,
      why: "Belirtiler D vitamini eksikliğine (raşitizm) aittir. D vitamini yağda çözünür, depolanabilir ve deride güneş ışığının etkisiyle üretilir. Gece körlüğü A, pıhtılaşma K vitaminiyle ilgilidir; bağırsak bakterileri K vitamini üretir."
    },
    {
      q: "Bir hücrede ATP üretimi tamamen durdurulursa aşağıdaki olaylardan hangisi doğrudan etkilenmez?",
      choices: ["Oksijenin hücre zarından difüzyonla geçmesi", "Sodyum-potasyum pompasının çalışması", "Ribozomda protein sentezi", "Kas hücresinin kasılması", "Hücrenin endositozla madde alması"],
      answer: 0,
      why: "Difüzyon, yoğunluk farkıyla gerçekleşen pasif bir taşımadır ve ATP gerektirmez. Aktif taşıma (pompa), protein sentezi, kas kasılması ve endositoz ATP harcar."
    },
    {
      q: "ATP ile ilgili,\n\nI. Yapısındaki şeker ribozdur.\nII. Fotosentezde üretilen ATP hücrenin bütün etkinliklerinde kullanılır.\nIII. Bütün canlı hücreler ATP üretir ve kullanır.\n\nifadelerinden hangileri doğrudur?",
      choices: ["Yalnız I", "Yalnız III", "I ve II", "I ve III", "II ve III"],
      answer: 3,
      why: "ATP'de riboz bulunur ve bütün canlı hücreler kendi ATP'sini üretip kullanır. Kloroplastta üretilen ATP ise fotosentezin kendi tepkimelerinde harcanır; bu yüzden II yanlıştır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Vitaminler, Nükleik Asitler, ATP",
      subtitle: "Düzenleyiciler, bilgi ve enerji",
      say: "Merhaba! Bu derste düzenleyici görevdeki vitaminleri, kalıtsal bilgiyi taşıyan DNA ve RNA'yı ve hücrenin enerji parası ATP'yi öğreneceğiz. Hidrojen bağı hesabı gibi TYT'nin sevdiği sayısal sorulara da birlikte bakacağız."
    },
    {
      type: "compare",
      title: "Vitaminler",
      left: { label: "Yağda çözünen", items: ["A, D, E, K", "Depolanır", "Fazlası birikebilir"] },
      right: { label: "Suda çözünen", items: ["B grubu ve C", "Genellikle depolanmaz", "Düzenli alınmalı"] },
      say: "Vitaminler enerji vermez ama enzimlerin çalışması için gereklidir. A, D, E ve K yağda çözünür ve vücutta depolanabilir. B grubu ve C vitamini suda çözünür, fazlası idrarla atılır. Bu yüzden onları düzenli olarak almalıyız."
    },
    {
      type: "bullets",
      title: "Eksiklik belirtileri",
      items: ["A: gece körlüğü", "D: raşitizm", "K: pıhtılaşma gecikmesi", "C: skorbüt", "B₁₂: kansızlık"],
      say: "A vitamini eksikliğinde loş ışıkta görme zorlaşır; buna gece körlüğü denir. D vitamini eksikliği çocuklarda kemik yumuşamasına yol açar. K vitamini olmazsa kan geç pıhtılaşır. C vitamini eksikliğinde diş etleri kanar; buna da skorbüt denir."
    },
    {
      type: "compare",
      title: "DNA ve RNA",
      left: { label: "DNA", items: ["Deoksiriboz", "A, G, C, T", "Çift zincir", "Kalıtsal bilgiyi saklar"] },
      right: { label: "RNA", items: ["Riboz", "A, G, C, U", "Tek zincir", "Protein sentezinde görevli"] },
      say: "DNA'da deoksiriboz şekeri ve timin bazı, RNA'da riboz şekeri ve urasil bazı bulunur. DNA çift zincirlidir ve kalıtsal bilgiyi saklar. RNA ise tek zincirlidir ve bu bilgiye göre protein yapılmasında görev alır."
    },
    {
      type: "example",
      title: "Hidrojen bağı hesabı",
      q: "200 nükleotitli çift zincirli DNA'da 30 adenin var. Hidrojen bağı sayısı kaçtır?",
      a: "T = 30, G = C = 70 → 2 · 30 + 3 · 70 = 270",
      say: "Adenin otuzsa timin de otuzdur. Geriye kalan yüz kırk nükleotit guanin ve sitozindir; her birinden yetmiş tane vardır. Adenin ile timin arasında iki, guanin ile sitozin arasında üç hidrojen bağı olduğundan altmış artı iki yüz on, yani iki yüz yetmiş buluruz."
    },
    {
      type: "bullets",
      title: "ATP",
      items: ["Adenin + riboz + 3 fosfat", "Aktif taşıma, kasılma, sentezde harcanır", "Depolanmaz, hücreler arasında taşınmaz", "Difüzyon ve osmoz ATP istemez"],
      say: "ATP; adenin, riboz ve üç fosfattan oluşur. Fosfatlar arasındaki bağ koptuğunda açığa çıkan enerji aktif taşımada, kas kasılmasında ve sentez tepkimelerinde kullanılır. ATP depolanmaz ve hücreler arasında taşınmaz; yani her hücre kendi ATP'sini üretir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Vitaminler düzenler, enerji vermez", "A–T 2, G–C 3 hidrojen bağı", "DNA'da timin, RNA'da urasil", "ATP'de şeker ribozdur", "Her hücre kendi ATP'sini üretir"],
      say: "Özetleyelim. Vitaminler düzenleyicidir ve enerji vermez. DNA'da adenin timinle iki, guanin sitozinle üç hidrojen bağı kurar. ATP'deki şeker ribozdur ve her hücre kendi ATP'sini üretir. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "biyoloji",
  id: "bio-u3",
  order: 102,
  title: "Hücre",
  grade: 9,
  maarif: null
});

TYT.topic({
  unit: "bio-u3",
  id: "bio-hucre-zari-madde-gecisi",
  title: "Hücre Teorisi, Prokaryot-Ökaryot Hücre ve Madde Geçişleri",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Hücre teorisinin gelişimini, prokaryot ve ökaryot hücre farklarını, hücre zarının yapısını ve difüzyon, osmoz, aktif taşıma, endositoz ve ekzositozu deneylerle yorumlamayı öğreneceksin.",
  goals: [
    "Hücre teorisinin gelişiminde teknolojinin rolünü açıklar.",
    "Prokaryot ve ökaryot hücreleri yapıları bakımından karşılaştırır.",
    "Hücre zarından madde geçişlerini enerji kullanımı ve yoğunluk farkı yönünden sınıflandırır.",
    "Farklı derişimdeki çözeltilere konan hücrelerde gözlenen değişimleri osmozla açıklar."
  ],
  sections: [
    {
      h: "Hücre teorisi",
      body: "Hücrenin keşfi mikroskobun gelişmesiyle mümkün oldu. **Robert Hooke** 1665'te şişe mantarı kesitinde gördüğü boşluklara \"hücre\" adını verdi; aslında gördüğü, ölü hücrelerin çeperleriydi. **Leeuwenhoek** geliştirdiği mercekle canlı mikroorganizmaları ilk gözlemleyenlerdendir. **Schleiden** bitkilerin, **Schwann** hayvanların hücrelerden oluştuğunu ileri sürdü; **Virchow** ise her hücrenin var olan bir hücreden oluştuğunu ekledi. Böylece hücre teorisi şekillendi:\n\n1. Bütün canlılar bir ya da daha fazla hücreden oluşur.\n2. Hücre, canlının yapısal ve işlevsel birimidir; yaşamsal olaylar hücrelerde gerçekleşir.\n3. Hücreler, var olan hücrelerin bölünmesiyle oluşur.\n\n> Hücre teorisinin gelişimi, teknolojinin bilimsel bilgiyi nasıl değiştirdiğine iyi bir örnektir."
    },
    {
      h: "Prokaryot ve ökaryot hücreler",
      body: "Bütün hücrelerde **hücre zarı, sitoplazma, ribozom, DNA ve RNA** bulunur. Farklar çekirdekte ve zarlı organellerdedir:\n\n| Özellik | Prokaryot | Ökaryot |\n| --- | --- | --- |\n| Çekirdek zarı | Yok, DNA sitoplazmada | Var |\n| Zarlı organel | Yok | Var (mitokondri, ER, Golgi …) |\n| DNA | Genellikle tek ve halkasal; plazmit olabilir | Doğrusal, çok sayıda kromozom |\n| Ribozom | Var (daha küçük) | Var |\n| Örnek | Bakteriler, arkeler | Protistler, mantarlar, bitkiler, hayvanlar |\n\nProkaryotlarda zarlı organel olmadığı hâlde oksijenli solunum ya da fotosentez yapan türler vardır; bu olaylar için gerekli enzimler hücre zarında ve sitoplazmada bulunur.\n\n> Dikkat: Olgun memeli alyuvarı gibi gelişirken çekirdeğini ve organellerini kaybeden özelleşmiş hücreler, bu genellemenin istisnasıdır."
    },
    {
      h: "Hücre zarı: akıcı-mozaik model",
      body: "Hücre zarı, **çift katlı fosfolipit** tabakası ve bu tabakanın içinde ya da yüzeyinde yer alan **proteinlerden** oluşur. Proteinler ve lipitler yerinde sabit durmaz, yanal hareket eder; bu yüzden zarın yapısı **akıcı-mozaik model** ile açıklanır. Hayvan hücrelerinde zardaki **kolesterol** zarın akışkanlığını düzenler. Zarın dış yüzündeki **glikoprotein ve glikolipitler** hücrelerin birbirini tanımasını sağlar.\n\nHücre zarı **seçici geçirgendir**. Küçük ve yüksüz moleküller (O₂, CO₂) ile yağda çözünen maddeler zardan kolayca geçer. İyonlar ve glikoz gibi suyu seven moleküller kanal ya da taşıyıcı proteinlere ihtiyaç duyar; proteinler ve nişasta gibi büyük moleküller ise zardan doğrudan geçemez."
    },
    {
      h: "Pasif taşıma: difüzyon ve osmoz",
      body: "Pasif taşımada **ATP harcanmaz**; maddeler **çok yoğun ortamdan az yoğun ortama** geçer.\n\n- **Basit difüzyon:** Akciğerlerde O₂ ve CO₂ değişimi buna örnektir. Yoğunluk farkı, sıcaklık ve yüzey alanı arttıkça, molekül büyüklüğü azaldıkça difüzyon hızlanır.\n- **Kolaylaştırılmış difüzyon:** Madde yine yoğunluk farkı yönünde geçer ama kanal ya da taşıyıcı proteinlerle taşınır; hızı taşıyıcı sayısıyla sınırlıdır. Glikozun alyuvarlara girişi örnektir.\n- **Osmoz:** **Suyun** seçici geçirgen zardan, çözünen madde derişimi az olan (hipotonik) ortamdan derişimi fazla olan (hipertonik) ortama geçmesidir.\n\n| Ortam | Hayvan hücresi | Bitki hücresi |\n| --- | --- | --- |\n| İzotonik | Değişmez | Değişmez |\n| Hipotonik | Su alır, şişer, patlayabilir (alyuvarda hemoliz) | Su alır, şişer; çeper patlamayı önler (turgor) |\n| Hipertonik | Su kaybeder, büzülür | Su kaybeder, sitoplazma çeperden ayrılır (plazmoliz) |\n\nPlazmolize uğramış bir hücre hipotonik ortama konursa eski hâline döner; buna **deplazmoliz** denir. Tatlı suda yaşayan tek hücreliler, osmozla aldıkları fazla suyu **kontraktil koful** ile ATP harcayarak dışarı atar."
    },
    {
      h: "Aktif taşıma, endositoz ve ekzositoz",
      body: "**Aktif taşımada** madde **az yoğun ortamdan çok yoğun ortama**, taşıyıcı proteinlerle ve **ATP harcanarak** taşınır. Sinir hücrelerindeki sodyum-potasyum pompası ve bitki köklerinin topraktaki mineralleri alması örnektir.\n\nZardan geçemeyecek kadar büyük maddeler kesecikler hâlinde taşınır; bu olaylarda da ATP harcanır:\n\n- **Endositoz:** Madde zarla sarılarak hücre içine alınır. Katı parçacıkların alınmasına **fagositoz** (akyuvarların bakterileri yutması), sıvı damlacıkların alınmasına **pinositoz** denir. Hücre zarının yüzey alanı **azalır**.\n- **Ekzositoz:** Golgi'den gelen salgı keseciklerinin zarla kaynaşarak içeriğini dışarı boşaltmasıdır. Hücre zarının yüzey alanı **artar**.\n\n> TYT'de nasıl sorulur? Alyuvarların ya da patates parçalarının farklı derişimdeki çözeltilerde nasıl değiştiğini anlatan deney düzenekleri çok sık kullanılır."
    }
  ],
  keyPoints: [
    "Hücre teorisi: Canlılar hücrelerden oluşur; hücre yapı ve işlev birimidir; hücre, var olan hücreden oluşur.",
    "Bütün hücrelerde zar, sitoplazma, ribozom, DNA ve RNA vardır.",
    "Prokaryotlarda çekirdek zarı ve zarlı organel yoktur; bakteriler ve arkeler prokaryottur.",
    "Hücre zarı akıcı-mozaik yapıdadır ve seçici geçirgendir.",
    "Difüzyon ve osmoz pasiftir: çok yoğundan az yoğuna, ATP harcanmaz.",
    "Osmozda su, hipotonik ortamdan hipertonik ortama geçer.",
    "Aktif taşıma: az yoğundan çok yoğuna, taşıyıcı protein ve ATP ile.",
    "Endositozda zar yüzeyi azalır, ekzositozda artar; ikisinde de ATP harcanır."
  ],
  pitfalls: [
    "Osmozda suyun derişik çözeltiden seyreltik çözeltiye geçtiğini sanmak; su, çözünen derişimi fazla olan tarafa geçer.",
    "Bitki hücresinin hipotonik ortamda patladığını düşünmek; çeper patlamayı önler.",
    "Kolaylaştırılmış difüzyonda ATP harcandığını sanmak.",
    "Prokaryotlarda mitokondri olmadığı için oksijenli solunum yapılamayacağını düşünmek.",
    "Hooke'un canlı hücreleri gördüğünü sanmak; gördüğü ölü hücrelerin çeperleriydi."
  ],
  examples: [
    {
      q: "Eşit kütleli dört patates parçası, farklı derişimdeki şeker çözeltilerinde bir saat bekletiliyor. Kütledeki yüzde değişimler şöyledir: saf su +%12, %5 şeker +%4, %10 şeker −%3, %20 şeker −%10. Patates hücrelerinin iç derişimi hakkında ne söylenebilir?",
      a: "Kütlesi artan parçalar osmozla su almıştır; demek ki saf su ve %5'lik çözelti patates hücrelerine göre **hipotoniktir**.\n\nKütlesi azalan parçalar su kaybetmiştir; %10'luk ve %20'lik çözeltiler **hipertoniktir**.\n\nKütlenin hiç değişmeyeceği izotonik derişim, kütle değişiminin artıdan eksiye geçtiği aralıktadır: **%5 ile %10 arasında**. Patates hücrelerinin iç derişimi bu aralıktaki bir şeker çözeltisine eşdeğerdir."
    }
  ],
  quiz: [
    {
      q: "Bir laboratuvarda insan alyuvarları üç tüpteki sodyum klorür çözeltilerine konuyor: 1. tüp %0,9; 2. tüp %0,3; 3. tüp %3. Alyuvarların iç ortamı %0,9'luk tuz çözeltisiyle izotoniktir. Bir süre sonra mikroskopta beklenen gözlemler hangi seçenekte doğru verilmiştir?",
      choices: ["1. tüp: değişmez — 2. tüp: şişer, patlayabilir — 3. tüp: büzülür", "1. tüp: şişer — 2. tüp: değişmez — 3. tüp: büzülür", "1. tüp: değişmez — 2. tüp: büzülür — 3. tüp: şişer, patlayabilir", "1. tüp: büzülür — 2. tüp: şişer — 3. tüp: değişmez", "1. tüp: değişmez — 2. tüp: plazmoliz — 3. tüp: turgor"],
      answer: 0,
      why: "%0,3'lük çözelti alyuvara göre hipotoniktir; hücre su alıp şişer ve patlayabilir (hemoliz). %3'lük çözelti hipertoniktir; hücre su kaybedip büzülür. Plazmoliz ve turgor çeperli hücrelere özgü terimlerdir."
    },
    {
      q: "Aşağıdakilerden hangisi hücre teorisinin maddelerinden biri değildir?",
      choices: ["Bütün canlılar bir ya da daha fazla hücreden oluşur.", "Hücre, canlının yapısal ve işlevsel birimidir.", "Hücreler, var olan hücrelerin bölünmesiyle oluşur.", "Bütün hücrelerde zarla çevrili bir çekirdek bulunur.", "Canlılardaki yaşamsal olaylar hücrelerde gerçekleşir."],
      answer: 3,
      why: "Bakteriler ve arkeler gibi prokaryotlarda zarla çevrili çekirdek yoktur; bu yüzden bu ifade hem yanlıştır hem de teorinin bir maddesi değildir. Yaşamsal olayların hücrelerde gerçekleşmesi, hücrenin işlevsel birim olmasının anlamıdır."
    },
    {
      q: "Aşağıdakilerden hangisi aktif taşımaya örnektir?",
      choices: ["Akciğer alveollerinden kana oksijen geçmesi", "Glikozun taşıyıcı proteinle alyuvara yoğunluk farkı yönünde girmesi", "Suyun kök hücrelerine osmozla girmesi", "Plazmolize uğramış bir hücrenin saf suda eski hâline dönmesi", "Kök hücrelerinin, kendi içlerinde daha yoğun bulunan mineralleri topraktan alması"],
      answer: 4,
      why: "Mineraller kök hücrelerine yoğunluk farkına karşı, yani az yoğundan çok yoğuna alındığı için taşıyıcı protein ve ATP gerekir; bu aktif taşımadır. Diğer seçenekler difüzyon, kolaylaştırılmış difüzyon ve osmoz örnekleridir."
    },
    {
      q: "Ekzositozla ilgili,\n\nI. ATP harcanır.\nII. Hücre zarının yüzey alanı artar.\nIII. Maddeler yalnızca yoğunluk farkı yönünde taşınır.\n\nifadelerinden hangileri doğrudur?",
      choices: ["Yalnız I", "Yalnız II", "I ve II", "I ve III", "II ve III"],
      answer: 2,
      why: "Ekzositozda salgı kesecikleri ATP harcanarak zarla kaynaşır ve kesecik zarı hücre zarına katıldığı için zarın yüzey alanı artar. Kesecikle taşımada yoğunluk farkı belirleyici değildir; bu yüzden III yanlıştır."
    },
    {
      q: "Tatlı suda yaşayan bir terlik hayvanı (paramesyum), tuz derişimi daha yüksek bir ortama aktarılıyor. Bu canlının kontraktil kofulunun çalışmasıyla ilgili aşağıdakilerden hangisi beklenir?",
      choices: ["Kontraktil koful daha hızlı çalışır.", "Kontraktil kofulun boşaltma hızı azalır.", "Hücre su alarak patlar.", "Hücre ortamdan aktif taşımayla su alır.", "Kontraktil koful ortamdan su almaya başlar."],
      answer: 1,
      why: "Tatlı su hücreye göre hipotoniktir ve hücreye sürekli su girer; kontraktil koful bu fazla suyu dışarı atar. Daha tuzlu ortamda hücreye osmozla giren su azalır; bu nedenle kofulun boşaltma hızı azalır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Hücre ve Madde Geçişleri",
      subtitle: "Zar neyi içeri alır?",
      say: "Merhaba! Bu derste hücre teorisini, prokaryot ve ökaryot hücreleri ve hücre zarından maddelerin nasıl geçtiğini öğreneceğiz. Difüzyon, osmoz ve aktif taşımayı deney düzenekleri üzerinden yorumlamayı çalışacağız."
    },
    {
      type: "timeline",
      title: "Hücre teorisinin doğuşu",
      items: [
        { t: "1665", d: "Hooke, şişe mantarında hücreyi adlandırdı" },
        { t: "1670'ler", d: "Leeuwenhoek mikroorganizmaları gözlemledi" },
        { t: "1838–1839", d: "Schleiden ve Schwann: canlılar hücrelerden oluşur" },
        { t: "1855", d: "Virchow: her hücre bir hücreden gelir" }
      ],
      say: "Hooke on yedinci yüzyılda şişe mantarındaki küçük odacıklara hücre adını verdi. Leeuwenhoek mercekleriyle canlı mikroorganizmaları gözlemledi. On dokuzuncu yüzyılda Schleiden ve Schwann bitkilerin ve hayvanların hücrelerden oluştuğunu söyledi; Virchow da her hücrenin başka bir hücreden geldiğini ekledi."
    },
    {
      type: "compare",
      title: "Prokaryot ve ökaryot",
      left: { label: "Prokaryot", items: ["Çekirdek zarı yok", "Zarlı organel yok", "Bakteriler ve arkeler"] },
      right: { label: "Ökaryot", items: ["Çekirdek zarı var", "Mitokondri, ER, Golgi", "Protist, mantar, bitki, hayvan"] },
      say: "Her hücrede zar, sitoplazma, ribozom ve DNA bulunur. Prokaryotlarda çekirdek zarı ve zarlı organel yoktur; DNA doğrudan sitoplazmadadır. Ökaryotlarda ise DNA çekirdek zarıyla çevrilidir ve mitokondri gibi zarlı organeller bulunur."
    },
    {
      type: "bullets",
      title: "Pasif taşıma",
      items: ["Çok yoğundan az yoğuna", "ATP harcanmaz", "Difüzyon: oksijen, karbondioksit", "Kolaylaştırılmış: taşıyıcı protein", "Osmoz: suyun geçişi"],
      say: "Pasif taşımada madde çok yoğun ortamdan az yoğun ortama kendiliğinden geçer ve enerji harcanmaz. Oksijen ve karbondioksit doğrudan difüzyonla geçer. Glikoz gibi moleküller taşıyıcı protein kullanır. Suyun zardan geçişine ise osmoz denir."
    },
    {
      type: "compare",
      title: "Osmozda hücreler",
      left: { label: "Hipotonik ortam", items: ["Hücre su alır", "Hayvan hücresi patlayabilir", "Bitki hücresinde turgor"] },
      right: { label: "Hipertonik ortam", items: ["Hücre su kaybeder", "Hayvan hücresi büzülür", "Bitki hücresinde plazmoliz"] },
      say: "Su her zaman çözünen maddenin daha yoğun olduğu tarafa geçer. Hipotonik ortamda hücre su alır; alyuvar patlayabilir ama bitki hücresini çeperi korur. Hipertonik ortamda hücre su kaybeder; bitki hücresinde sitoplazma çeperden ayrılır, buna plazmoliz denir."
    },
    {
      type: "compare",
      title: "Enerji harcayan taşıma",
      left: { label: "Aktif taşıma", items: ["Az yoğundan çok yoğuna", "Taşıyıcı protein ve ATP", "Sodyum-potasyum pompası"] },
      right: { label: "Endositoz ve ekzositoz", items: ["Büyük moleküller, keseciklerle", "Endositozda zar küçülür", "Ekzositozda zar büyür"] },
      say: "Aktif taşımada madde yoğunluk farkına karşı, yani az yoğundan çok yoğuna taşınır; bunun için taşıyıcı protein ve ATP gerekir. Büyük moleküller ise keseciklerle taşınır. Endositozda zar yüzeyi azalır, ekzositozda artar ve ikisinde de enerji harcanır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Hücre, var olan hücreden oluşur", "Prokaryotta çekirdek zarı yok", "Su hipertonik tarafa geçer", "Aktif taşıma ve kesecikler ATP ister"],
      say: "Özetleyelim. Her hücre var olan bir hücreden oluşur. Prokaryotlarda çekirdek zarı ve zarlı organel bulunmaz. Osmozda su, çözünen maddenin yoğun olduğu tarafa geçer. Aktif taşıma ve keseciklerle taşıma ATP harcar. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "bio-u3",
  id: "bio-hucre-organeller",
  title: "Hücrenin Yapısı: Sitoplazma, Organeller ve Çekirdek",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Sitoplazmayı, ribozomdan kloroplasta kadar organellerin yapı ve görevlerini, salgı proteinlerinin izlediği yolu ve çekirdeğin bölümlerini hücre türleriyle ilişkilendirerek öğreneceksin.",
  goals: [
    "Organellerin yapısını görevleriyle ilişkilendirir.",
    "Bitki ve hayvan hücrelerini organeller bakımından karşılaştırır.",
    "Bir salgı proteininin sentezinden salgılanmasına kadar izlediği yolu sıralar.",
    "Çekirdeğin bölümlerini ve hücre yönetimindeki rolünü deney sonuçlarıyla açıklar."
  ],
  sections: [
    {
      h: "Sitoplazma ve hücre iskeleti",
      body: "Sitoplazma, hücre zarı ile çekirdek arasını dolduran yapıdır. Sıvı kısmı olan **sitozol**; su, iyonlar, enzimler ve besin moleküllerinden oluşur ve glikoliz gibi birçok tepkime burada gerçekleşir. Protein ipliklerinden oluşan **hücre iskeleti** hücrenin şeklini korur, organellerin hareketini ve hücre bölünmesini destekler."
    },
    {
      h: "Zarsız organeller: ribozom ve sentrozom",
      body: "- **Ribozom:** rRNA ve proteinden oluşan, büyük ve küçük iki alt birimli organeldir. Prokaryot ve ökaryot **bütün hücrelerde** bulunur (olgun memeli alyuvarı gibi özelleşmiş hücreler hariç) ve **protein sentezi** yapar. Sitoplazmada serbest hâlde ya da granüllü ER'ye bağlı bulunur; mitokondri ve kloroplastın da kendi ribozomları vardır.\n- **Sentrozom:** Birbirine dik iki sentriolden oluşur ve hayvan hücrelerinde bulunur. Hücre bölünmesinde iğ ipliklerinin oluşumunu yönetir; sil ve kamçının temelindeki yapıları oluşturur. **Çiçekli bitki hücrelerinde sentrozom bulunmaz**; bu hücrelerde iğ iplikleri sentrozom olmadan oluşur."
    },
    {
      h: "Zarlı organeller: üretim ve paketleme hattı",
      body: "- **Endoplazmik retikulum (ER):** Zarla çevrili kanallar ağıdır. Üzerinde ribozom bulunan **granüllü ER**, sentezlenen proteinleri işler ve taşır; salgı yapan hücrelerde gelişmiştir. **Granülsüz ER** ise lipit ve steroid hormon sentezinde, karaciğerde zararlı maddelerin etkisizleştirilmesinde görev yapar.\n- **Golgi cisimciği:** Üst üste dizilmiş yassı keseciklerden oluşur. ER'den gelen proteinleri ve lipitleri **değiştirir, paketler ve salgı kesecikleri** hâlinde gönderir. Lizozomları oluşturur; bitkilerde hücre çeperi maddelerinin üretimine katılır. Tükürük bezi ve pankreas hücrelerinde çok gelişmiştir.\n- **Lizozom:** İçinde **sindirim (hidrolitik) enzimleri** bulunan keseciklerdir. Hücre içine alınan besinleri ve yıpranmış organelleri sindirir. Kurbağa larvasının kuyruğunun kaybolması lizozom enzimleriyle gerçekleşir. Hayvan hücrelerinde, özellikle akyuvarlarda boldur.\n- **Koful:** Depolama keseciğidir. Bitki hücrelerindeki büyük **merkezi koful** su, pigment ve atık depolar ve turgoru sağlar. Tek hücrelilerde besin kofulu ve kontraktil koful bulunur.\n\nBir salgı proteininin izlediği yol: `ribozom → granüllü ER → Golgi → salgı keseciği → ekzositoz`"
    },
    {
      h: "Enerji dönüştüren organeller",
      body: "**Mitokondri** ve **kloroplast** çift zarlı, kendi DNA'sı, RNA'sı ve ribozomu olan, kendini eşleyebilen organellerdir; ikisi de ATP üretir.\n\n| Özellik | Mitokondri | Kloroplast |\n| --- | --- | --- |\n| Görev | Oksijenli solunumun büyük kısmı | Fotosentez |\n| Enerji dönüşümü | Besindeki kimyasal enerji → ATP | Işık enerjisi → kimyasal enerji |\n| İç yapı | Kıvrımlı iç zar (krista), matriks | Tilakoitler (granum), stroma, klorofil |\n| Bulunduğu hücreler | Ökaryotların çoğu (bitki, hayvan, mantar, protist) | Bitkiler ve algler |\n\nKas, karaciğer ve sperm gibi enerji ihtiyacı yüksek hücrelerde mitokondri sayısı fazladır; olgun memeli alyuvarında mitokondri yoktur. Kloroplast, plastit adı verilen organel grubundandır: Domates ve havuçtaki renkli **kromoplastlar** ile patateste nişasta depolayan renksiz **lökoplastlar** da plastittir."
    },
    {
      h: "Çekirdek",
      body: "Çekirdek, hücrenin yönetim merkezidir ve kalıtsal bilgiyi taşır.\n\n- **Çekirdek zarı:** Çift katlıdır; üzerindeki **porlardan** mRNA ve ribozom alt birimleri sitoplazmaya geçer.\n- **Kromatin:** DNA ile histon proteinlerinden oluşur; hücre bölünmeye başlarken kısalıp kalınlaşarak **kromozomları** oluşturur.\n- **Çekirdekçik:** rRNA sentezlenir ve ribozom alt birimleri burada hazırlanır; protein sentezi yoğun hücrelerde büyüktür.\n- **Çekirdek sıvısı (nükleoplazma):** Çekirdeğin içini doldurur.\n\nOlgun memeli alyuvarı çekirdeksizdir; bu yüzden bölünemez ve ömrü yaklaşık 120 gündür. Çizgili kas hücreleri ise çok çekirdeklidir.\n\n> TYT'de nasıl sorulur? Bir organelin çalışması engellendiğinde hangi olayın aksayacağı ya da işaretli bir maddenin hücrede hangi sırayla izleneceği sorulur."
    }
  ],
  keyPoints: [
    "Ribozom zarsızdır, bütün hücrelerde bulunur ve protein sentezler.",
    "Sentrozom hayvan hücrelerinde bulunur; çiçekli bitki hücrelerinde yoktur.",
    "Salgı proteini yolu: ribozom → granüllü ER → Golgi → kesecik → ekzositoz.",
    "Granülsüz ER lipit ve steroid sentezler, karaciğerde zararlı maddeleri etkisizleştirir.",
    "Lizozom hücre içi sindirim yapar; enzimleri ribozomda sentezlenir, Golgi'de paketlenir.",
    "Mitokondri ve kloroplast çift zarlıdır, kendi DNA'sına ve ribozomuna sahiptir, ATP üretir.",
    "Çekirdekçik ribozom alt birimlerini hazırlar; kromatin = DNA + histon.",
    "Olgun memeli alyuvarında çekirdek ve mitokondri yoktur."
  ],
  pitfalls: [
    "Bitki hücrelerinde mitokondri olmadığını sanmak; bitkilerde hem kloroplast hem mitokondri vardır.",
    "Ribozomu zarlı organel sanmak.",
    "Lizozom enzimlerinin lizozomun içinde sentezlendiğini düşünmek.",
    "Sentrozomu olmayan bitki hücrelerinin iğ ipliği oluşturamayacağını sanmak.",
    "Prokaryotlarda ribozom bulunmadığını düşünmek."
  ],
  examples: [
    {
      q: "Bir pankreas hücresine radyoaktif işaretli amino asitler veriliyor. Radyoaktivitenin hücre içinde hangi yapılarda, hangi sırayla görülmesi beklenir?",
      a: "İşaretli amino asitler önce proteine dönüştürülür; bu iş **ribozomlarda** yapılır.\n\nSalgılanacak proteinler **granüllü ER** kanalları içinde işlenip taşınır, ardından **Golgi cisimciğinde** paketlenir.\n\nGolgi'den ayrılan **salgı kesecikleri** hücre zarıyla kaynaşır ve protein **ekzositozla** hücre dışına verilir.\n\n`ribozom → granüllü ER → Golgi → salgı keseciği → hücre dışı`"
    }
  ],
  quiz: [
    {
      q: "Tek hücreli bir alg olan Acetabularia'nın A türünde şapka yuvarlak, B türünde saçaklıdır; çekirdek hücrenin taban kısmındadır. Bir araştırmacı, A türünün çekirdekli tabanına B türünün şapkası kesilmiş sapını aşılıyor. Şapka birkaç kez kesilip yeniden oluştuktan sonra en son oluşan şapkanın yuvarlak olduğu görülüyor. Bu deneyden çıkarılabilecek en uygun sonuç hangisidir?",
      choices: ["Şapkanın şeklini sitoplazma belirler.", "Sap, şapkanın şeklini belirleyen bilgiyi taşır.", "Çekirdek, hücrenin bölünmesini sağlar.", "Şapkanın şeklini belirleyen bilgi çekirdekte bulunur.", "İki türün hücreleri birleşerek yeni bir tür oluşturur."],
      answer: 3,
      why: "Sap B türüne ait olduğu hâlde şapka sonunda çekirdeğin ait olduğu A türüne benzemiştir; demek ki şapka şeklini belirleyen bilgi çekirdektedir. Deneyde hücre bölünmesi incelenmediği için bölünmeyle ilgili bir sonuç çıkarılamaz."
    },
    {
      q: "Bir araştırmacı, sindirim enzimi salgılayan bir hücrede Golgi cisimciğinin çalışmasını engelleyen bir madde uyguluyor. Bu durumda aşağıdakilerden hangisi doğrudan aksar?",
      choices: ["Ribozomda amino asitlerin birleşmesi", "Enzimlerin salgı keseciklerine paketlenip hücre dışına verilmesi", "Mitokondride ATP üretimi", "Çekirdekte DNA'nın eşlenmesi", "Oksijenin hücreye difüzyonla girmesi"],
      answer: 1,
      why: "Golgi cisimciği, ER'den gelen proteinleri paketleyip salgı keseciklerini oluşturur. Golgi çalışmazsa enzimler paketlenip ekzositozla dışarı verilemez. Protein sentezi ribozomda, ATP üretimi mitokondride gerçekleşir."
    },
    {
      q: "Aşağıdaki organel–görev eşleştirmelerinden hangisi yanlıştır?",
      choices: ["Ribozom – protein sentezi", "Golgi cisimciği – salgıların paketlenmesi", "Granülsüz ER – lipit sentezi", "Çekirdekçik – ribozom alt birimlerinin yapımı", "Sentrozom – hücre içi sindirim"],
      answer: 4,
      why: "Hücre içi sindirim lizozomun görevidir. Sentrozom, hayvan hücrelerinde bölünme sırasında iğ ipliklerinin oluşumunu yönetir."
    },
    {
      q: "Aşağıdakilerden hangisi mitokondri ve kloroplastın ortak özelliği değildir?",
      choices: ["Işık enerjisini kimyasal bağ enerjisine dönüştürme", "Çift katlı zara sahip olma", "Kendine ait DNA ve ribozom bulundurma", "ATP üretme", "Kendini eşleyebilme"],
      answer: 0,
      why: "Işık enerjisini kimyasal enerjiye yalnızca kloroplast dönüştürür. Çift zar, kendi DNA'sı ve ribozomu, ATP üretimi ve kendini eşleme iki organelde de vardır."
    },
    {
      q: "Bir çiçekli bitkinin yaprağından alınan fotosentez yapan bir hücre ile insan karaciğer hücresi karşılaştırılıyor. Aşağıdaki yapılardan hangisi yalnızca karaciğer hücresinde bulunur?",
      choices: ["Mitokondri", "Ribozom", "Sentrozom", "Golgi cisimciği", "Kloroplast"],
      answer: 2,
      why: "Sentrozom hayvan hücrelerine özgüdür; çiçekli bitki hücrelerinde yoktur. Kloroplast yalnızca yaprak hücresinde bulunur; mitokondri, ribozom ve Golgi her iki hücrede de vardır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Hücrenin Organelleri",
      subtitle: "Küçük bir fabrikanın bölümleri",
      say: "Merhaba! Bu derste hücreyi bir fabrika gibi düşünerek sitoplazmayı, organelleri ve çekirdeği tanıyacağız. Hangi organelin hangi hücrede bulunduğunu ve salgı proteinlerinin izlediği yolu TYT sorularıyla ilişkilendireceğiz."
    },
    {
      type: "bullets",
      title: "Zarsız organeller",
      items: ["Ribozom: bütün hücrelerde, protein sentezi", "Serbest ya da ER'ye bağlı", "Sentrozom: hayvan hücresinde", "İğ ipliklerinin oluşumunu yönetir"],
      say: "Ribozom zarsız bir organeldir ve bakteriden insana kadar bütün hücrelerde bulunur; görevi protein sentezidir. Sentrozom da zarsızdır, hayvan hücrelerinde bulunur ve bölünme sırasında iğ ipliklerinin oluşumunu yönetir. Çiçekli bitkilerde sentrozom yoktur."
    },
    {
      type: "steps",
      title: "Salgı proteininin yolu",
      items: ["Ribozomda sentez", "Granüllü ER'de işlenme ve taşınma", "Golgi'de paketleme", "Salgı keseciği", "Ekzositozla hücre dışına"],
      say: "Bir sindirim enzimi önce granüllü endoplazmik retikuluma bağlı ribozomlarda yapılır. Endoplazmik retikulum kanallarıyla Golgi cisimciğine taşınır. Golgi onu paketler ve salgı keseciğine yerleştirir. Kesecik hücre zarıyla kaynaşır ve enzim ekzositozla dışarı verilir."
    },
    {
      type: "bullets",
      title: "Diğer zarlı organeller",
      items: ["Granülsüz ER: lipit, steroid, zehir giderme", "Lizozom: hücre içi sindirim", "Merkezi koful: depolama ve turgor", "Kontraktil koful: fazla suyu atar"],
      say: "Granülsüz endoplazmik retikulum lipit ve steroid hormon üretir, karaciğerde zararlı maddeleri etkisizleştirir. Lizozom sindirim enzimleri taşır ve yıpranmış organelleri parçalar. Bitkilerdeki büyük merkezi koful su ve pigment depolar, hücreye dolgunluk verir."
    },
    {
      type: "compare",
      title: "Enerji organelleri",
      left: { label: "Mitokondri", items: ["Oksijenli solunum", "Kimyasal enerji → ATP", "Bitki ve hayvanda"] },
      right: { label: "Kloroplast", items: ["Fotosentez", "Işık enerjisi → kimyasal enerji", "Bitki ve alglerde"] },
      say: "Mitokondri besinlerdeki enerjiyi ATP'ye aktarır; kloroplast ise ışık enerjisini besinde depolar. İkisi de çift zarlıdır, kendi DNA'sına ve ribozomuna sahiptir ve kendini eşleyebilir. Unutma, bitki hücrelerinde kloroplastın yanında mitokondri de vardır."
    },
    {
      type: "bullets",
      title: "Çekirdek",
      items: ["Çift zar ve porlar", "Kromatin: DNA + histon", "Çekirdekçik: ribozom alt birimleri", "Alyuvar çekirdeksiz, çizgili kas çok çekirdekli"],
      say: "Çekirdek hücrenin yönetim merkezidir. Çift katlı zarındaki porlardan mesajcı RNA sitoplazmaya geçer. Kromatin, bölünmeye hazırlanırken kromozomlara dönüşür. Çekirdekçik ise ribozomun parçalarını hazırlar. Olgun memeli alyuvarında çekirdek yoktur; bu yüzden bölünemez."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Ribozom her hücrede", "Sentrozom çiçekli bitkide yok", "Ribozom → ER → Golgi → kesecik", "Mitokondri ve kloroplastın kendi DNA'sı var", "Yönetim çekirdekte"],
      say: "Özetleyelim. Ribozom her hücrede bulunur, sentrozom çiçekli bitkilerde yoktur. Salgı proteinleri ribozom, endoplazmik retikulum, Golgi ve kesecik yolunu izler. Mitokondri ve kloroplast kendi DNA'larını taşır. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "biyoloji",
  id: "bio-u4",
  order: 103,
  title: "Canlıların Sınıflandırılması ve Biyoçeşitlilik",
  grade: 9,
  maarif: null
});

TYT.topic({
  unit: "bio-u4",
  id: "bio-siniflandirma-prokaryot-virus",
  title: "Sınıflandırma İlkeleri, Bakteriler, Arkeler ve Virüsler",
  minutes: 40,
  level: 2,
  freq: 2,
  summary: "Biyoçeşitliliğin önemini, sınıflandırma birimlerini, tür kavramını ve ikili adlandırmayı; ardından bakterilerin, arkelerin ve virüslerin ayırt edici özelliklerini öğreneceksin.",
  goals: [
    "Yapay ve doğal sınıflandırmayı ölçütleri bakımından karşılaştırır.",
    "Sınıflandırma birimleri arasındaki ilişkiyi bir tablo üzerinde yorumlar.",
    "İkili adlandırma kurallarını uygular.",
    "Bakteri, arke ve virüsleri yapı ve yaşam özellikleri bakımından ayırt eder."
  ],
  sections: [
    {
      h: "Biyoçeşitlilik ve sınıflandırmanın amacı",
      body: "**Biyoçeşitlilik**, bir bölgedeki genlerin, türlerin ve ekosistemlerin çeşitliliğidir. Türkiye; üç farklı bitki coğrafyası bölgesinin kesiştiği konumu, dağları ve farklı iklimleri sayesinde biyoçeşitlilik bakımından çok zengindir. Ülkemizdeki bitki türlerinin yaklaşık üçte biri **endemiktir**, yani dünyada yalnızca belirli bir bölgede yaşar. Van Gölü havzasındaki inci kefali endemik bir balıktır.\n\nMilyonlarca türü incelemek, akrabalıklarını anlamak ve korumak için canlılar sınıflandırılır. Yalnızca görünüşe ya da analog yapılara (kuş ve kelebek kanadı gibi) dayanan sınıflandırma **yapaydır**. Günümüzde kullanılan **doğal (filogenetik) sınıflandırma** ise homolog yapılara, embriyo gelişimine, DNA ve protein benzerliklerine, yani evrimsel akrabalığa dayanır."
    },
    {
      h: "Sınıflandırma birimleri ve ikili adlandırma",
      body: "Canlılar büyükten küçüğe şu birimlere ayrılır:\n\n`âlem → şube → sınıf → takım → familya → cins → tür`\n\nTürden âleme doğru gidildikçe birey sayısı ve tür çeşitliliği **artar**; ortak özellik sayısı ve akrabalık derecesi **azalır**. İki canlı aynı cinsteyse aynı familya, takım, sınıf, şube ve âlemdedir.\n\n**Tür**, ortak bir atadan gelen, yapı ve işlev bakımından benzeyen, doğal koşullarda kendi aralarında çiftleşip **verimli (kısır olmayan) döller** verebilen bireyler topluluğudur. At ile eşeğin çiftleşmesinden doğan katır kısırdır; bu yüzden at ve eşek ayrı türlerdir. Tür, sınıflandırmanın en küçük ve doğal birimidir.\n\n**Carl Linnaeus**'un geliştirdiği **ikili adlandırmada** her türün iki sözcükten oluşan Latince bir bilimsel adı vardır. Birinci sözcük **cins adıdır** ve büyük harfle başlar; ikinci sözcük tür adı (tanımlayıcı sözcük) olup küçük harfle yazılır. Bilimsel adlar italik yazılır ya da altı çizilir. Örneğin Felis catus (ev kedisi) ile Felis silvestris (yaban kedisi) aynı cinsin farklı türleridir. İkinci sözcük tek başına türü belirtmez."
    },
    {
      h: "Bakteriler",
      body: "Bakteriler prokaryot ve tek hücrelidir. Hücre duvarlarında **peptidoglikan** bulunur; halkasal DNA'larının yanında **plazmit** adı verilen küçük DNA halkaları taşıyabilirler. Bazılarında kapsül, kamçı ve tutunmayı sağlayan pilus bulunur. Eşeysiz olarak **bölünmeyle** çoğalırlar. Bazıları olumsuz koşullarda dayanıklı **endospor** oluşturur; endospor bir üreme yolu değil, dayanma yapısıdır.\n\nBeslenme şekilleri çeşitlidir: Siyanobakteriler fotosentezle, nitrifikasyon bakterileri kemosentezle besin üretir. Heterotrof bakterilerin bir kısmı ölü organik maddeleri ayrıştırır (çürükçül), bir kısmı hastalık yapar (tüberküloz, kolera, tetanos), bir kısmı da bağırsağımızda K vitamini üreterek yararlı bir ilişki kurar. Yoğurt, peynir ve turşu yapımında, gen aktarımıyla insülin üretiminde bakterilerden yararlanılır.\n\n> Dikkat: Gereksiz ve bilinçsiz antibiyotik kullanımı, dirençli bakterilerin çoğalmasına yol açar."
    },
    {
      h: "Arkeler",
      body: "Arkeler de prokaryot ve tek hücrelidir; ancak hücre duvarlarında **peptidoglikan bulunmaz** ve zar lipitleri bakterilerinkinden farklıdır. Sıcak su kaynakları, çok tuzlu göller ve oksijensiz bataklıklar gibi **aşırı koşullarda** yaşayan türleri vardır; bazıları metan gazı üretir. Gen işleyişindeki bazı özellikleri bakımından ökaryotlara bakterilerden daha yakındırlar. İnsanda hastalık yaptığı bilinen bir arke yoktur."
    },
    {
      h: "Virüsler",
      body: "Virüsler **hücre yapısında değildir**. Bir protein kılıf (kapsit) ve içindeki **tek tür nükleik asitten** (ya DNA ya RNA) oluşurlar; bazılarının dışında bir zarf bulunur. Ribozomları, sitoplazmaları ve kendilerine ait metabolizmaları yoktur. Bu yüzden yalnızca **canlı bir konak hücrenin içinde**, onun ribozomlarını, enzimlerini ve ATP'sini kullanarak çoğalabilirler. Konak hücre dışında kristal hâlde kalabilirler.\n\nVirüsler canlılık ile cansızlık arasında kabul edilir ve **âlemlerin hiçbirine dâhil edilmez**. Kalıtsal madde taşımaları, çoğalmaları ve mutasyona uğramaları canlılara benzeyen yönleridir. Konaklarına özgüdürler: Bakteriyofajlar bakterileri, HIV bağışıklık sistemindeki bazı akyuvarları enfekte eder. Grip, kızamık, kuduz, AIDS ve COVID-19 viral hastalıklardır.\n\n> TYT tuzağı: **Antibiyotikler virüslere etki etmez.** Viral hastalıklardan korunmada aşılar önemlidir."
    }
  ],
  keyPoints: [
    "Doğal sınıflandırma homolog yapılara ve evrimsel akrabalığa dayanır; analog yapılar yapay sınıflandırmanın ölçütüdür.",
    "Birimler büyükten küçüğe: âlem, şube, sınıf, takım, familya, cins, tür.",
    "Türe doğru gidildikçe ortak özellik ve akrabalık artar, birey sayısı azalır.",
    "Tür, çiftleşip verimli döl verebilen bireylerdir; at ve eşek ayrı türdür.",
    "İkili adlandırma: cins adı (büyük harf) + tür adı (küçük harf), Latince.",
    "Bakteri çeperinde peptidoglikan vardır, arkelerde yoktur.",
    "Virüs = protein kılıf + DNA ya da RNA; hücresel yapı ve metabolizma yoktur, âlemlere dâhil edilmez.",
    "Antibiyotikler bakterilere etki eder, virüslere etki etmez."
  ],
  pitfalls: [
    "Aynı takımdaki canlıların aynı cinste olduğunu sanmak; tersi doğrudur, aynı cinstekiler aynı takımdadır.",
    "İkili adlandırmadaki ikinci sözcüğün tek başına türü belirttiğini düşünmek.",
    "Endosporu bir üreme yolu sanmak.",
    "Virüslerin hem DNA hem RNA taşıdığını düşünmek.",
    "Arkeleri, prokaryot oldukları için bakterilerle aynı âlemde sanmak; çeper ve zar yapıları farklıdır."
  ],
  examples: [
    {
      q: "İki canlının bilimsel adları Panthera leo (aslan) ve Panthera pardus (leopar) olarak veriliyor. Bu iki canlının sınıflandırmadaki ilişkisi hakkında ne söylenebilir?",
      a: "Bilimsel adın ilk sözcüğü cins adıdır. İki adın ilk sözcüğü de Panthera olduğuna göre bu iki canlı **aynı cinstedir**.\n\nAynı cinsteki canlılar aynı familya, takım, sınıf, şube ve âlemdedir.\n\nİkinci sözcükler (leo ve pardus) farklı olduğu için bu iki canlı **farklı türlerdir**."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki tabloda bazı memelilerin sınıflandırma birimleri verilmiştir:\n\n| Canlı | Takım | Familya | Cins |\n| --- | --- | --- | --- |\n| Ev kedisi | Etçiller | Kedigiller | Felis |\n| Yaban kedisi | Etçiller | Kedigiller | Felis |\n| Aslan | Etçiller | Kedigiller | Panthera |\n| Kurt | Etçiller | Köpekgiller | Canis |\n\nBu tabloya göre aşağıdakilerden hangisi kesinlikle doğrudur?",
      choices: ["Aslan ile kurt aynı familyadadır.", "Ev kedisi ile yaban kedisi aynı türdür.", "Kurt ile aslan farklı sınıflardadır.", "Aslan ile ev kedisi çiftleşerek verimli döller verir.", "Ev kedisi ile yaban kedisinin ortak özellik sayısı, ev kedisi ile kurdunkinden fazladır."],
      answer: 4,
      why: "Ev kedisi ile yaban kedisi aynı cinstedir; ev kedisi ile kurt ise yalnızca takım düzeyinde ortaktır. Daha küçük birimde ortak olan canlıların ortak özellik sayısı daha fazladır. Aynı takımdaki aslan ve kurt aynı sınıftadır; aynı cinsten olmak aynı türden olmayı gerektirmez."
    },
    {
      q: "İkili adlandırma kurallarıyla ilgili,\n\nI. İlk sözcük cins adıdır ve büyük harfle başlar.\nII. İkinci sözcük tek başına türü belirtir.\nIII. Latince ya da Latinceleştirilmiş sözcükler kullanılır.\n\nifadelerinden hangileri doğrudur?",
      choices: ["Yalnız I", "Yalnız II", "I ve III", "II ve III", "I, II ve III"],
      answer: 2,
      why: "İlk sözcük büyük harfle başlayan cins adıdır ve adlar Latincedir. Tür, iki sözcük birlikte kullanıldığında belirtilir; ikinci sözcük tek başına türü belirtmez."
    },
    {
      q: "Bir araştırmacı, 85 °C'deki bir kaplıca suyundan tek hücreli canlılar izole ediyor. Bu canlıların zarla çevrili çekirdeğe sahip olmadığını ve hücre duvarlarında peptidoglikan bulunmadığını belirliyor. Bu canlılar büyük olasılıkla hangi gruba aittir?",
      choices: ["Arkeler", "Bakteriler", "Protistler", "Mantarlar", "Virüsler"],
      answer: 0,
      why: "Çekirdek zarının olmaması canlıların prokaryot olduğunu gösterir. Prokaryotlardan bakterilerin çeperinde peptidoglikan bulunur, arkelerde bulunmaz. Aşırı sıcak ortam da arkelerin yaşayabildiği koşullardandır. Virüsler hücresel değildir."
    },
    {
      q: "Virüslerle ilgili aşağıdakilerden hangisi yanlıştır?",
      choices: ["Yalnızca canlı hücrelerin içinde çoğalabilirler.", "Kendi ribozomlarında protein sentezleyebilirler.", "Kalıtsal madde olarak DNA ya da RNA'dan yalnızca birini taşırlar.", "Konak hücreye özgüdürler.", "Mutasyona uğrayabilirler."],
      answer: 1,
      why: "Virüslerin ribozomu yoktur; proteinlerini konak hücrenin ribozomlarında sentezletirler."
    },
    {
      q: "Soğuk algınlığı şikâyetiyle evde dinlenen bir öğrenci, daha önce başka bir hastalık için verilmiş antibiyotikleri kendi kararıyla kullanmaya başlıyor. Soğuk algınlığının etkeni bir virüstür. Bu davranışla ilgili aşağıdakilerden hangisi doğrudur?",
      choices: ["Antibiyotikler virüsün protein kılıfını parçalayarak iyileşmeyi hızlandırır.", "Antibiyotikler virüslere karşı aşı gibi bağışıklık kazandırır.", "Antibiyotikler virüslerin ribozomlarını durdurarak çoğalmalarını engeller.", "Antibiyotik bu hastalıkta etkisizdir; bilinçsiz kullanım bakterilerde direnç gelişimine katkı yapar.", "Antibiyotikler yalnızca arkelere etki eder."],
      answer: 3,
      why: "Antibiyotikler bakterilerin yapı ve işleyişini hedef alır; virüslere etki etmez. Gereksiz kullanım vücuttaki bakteriler arasında dirençli olanların çoğalmasına yol açar. Virüslerin ribozomu yoktur ve antibiyotikler bağışıklık kazandırmaz."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Sınıflandırma ve Mikroskobik Dünya",
      subtitle: "Bakteriler, arkeler ve virüsler",
      say: "Merhaba! Bu derste canlıların neden ve nasıl sınıflandırıldığını, ikili adlandırmayı ve mikroskobik dünyanın üç oyuncusunu, yani bakterileri, arkeleri ve virüsleri öğreneceğiz. Tablo okuma ve hastalık bağlamlı sorulara odaklanacağız."
    },
    {
      type: "steps",
      title: "Sınıflandırma birimleri",
      items: ["Âlem", "Şube", "Sınıf", "Takım", "Familya", "Cins ve tür"],
      say: "Büyükten küçüğe birimler âlem, şube, sınıf, takım, familya, cins ve türdür. Türe doğru indikçe birey sayısı azalır ama ortak özellikler ve akrabalık artar. İki canlı aynı cinsteyse üstteki bütün birimlerde de ortaktır."
    },
    {
      type: "bullets",
      title: "Tür ve ikili adlandırma",
      items: ["Tür: verimli döl verebilen bireyler", "At ve eşek ayrı türdür, katır kısırdır", "İlk sözcük cins adı, büyük harfle", "İkinci sözcük tür adı, küçük harfle"],
      say: "Tür, kendi aralarında çiftleşip verimli döller verebilen bireylerin topluluğudur. At ile eşekten doğan katır kısır olduğu için at ve eşek ayrı türlerdir. Linnaeus'un ikili adlandırmasında ilk sözcük cins adıdır ve büyük harfle başlar; ikinci sözcük küçük harfle yazılır."
    },
    {
      type: "compare",
      title: "Bakteri ve arke",
      left: { label: "Bakteri", items: ["Çeperde peptidoglikan var", "Hastalık yapan türleri var", "Yoğurt, peynir, azot döngüsü"] },
      right: { label: "Arke", items: ["Çeperde peptidoglikan yok", "Aşırı ortamlarda yaşayabilir", "Hastalık yaptığı bilinmiyor"] },
      say: "Bakteriler de arkeler de prokaryottur ve çekirdek zarları yoktur. Bakterilerin çeperinde peptidoglikan bulunur, arkelerde bulunmaz. Arkeler kaplıcalar ve tuzlu göller gibi aşırı ortamlarda yaşayabilir. Bakterilerin hastalık yapan türleri varken insanda hastalık yapan bir arke bilinmiyor."
    },
    {
      type: "bullets",
      title: "Virüsler",
      items: ["Protein kılıf + DNA ya da RNA", "Ribozom ve metabolizma yok", "Yalnızca konak hücrede çoğalır", "Âlemlere dâhil edilmez", "Antibiyotik etkisizdir"],
      say: "Virüsler hücre değildir. Bir protein kılıf ve içinde ya DNA ya da RNA taşırlar. Ribozomları olmadığı için ancak bir konak hücrenin donanımını kullanarak çoğalırlar. Bu yüzden hiçbir âleme dâhil edilmezler ve antibiyotikler onlara etki etmez."
    },
    {
      type: "example",
      title: "Bilimsel adı oku",
      q: "Panthera leo ve Panthera pardus için ne söylenebilir?",
      a: "Aynı cins → aynı familya, takım, sınıf, şube, âlem; farklı tür",
      say: "İki bilimsel adın ilk sözcüğü aynıysa canlılar aynı cinstedir ve dolayısıyla üstteki bütün birimlerde de ortaktır. İkinci sözcükler farklı olduğu için aslan ve leopar farklı türlerdir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Türe indikçe akrabalık artar", "İlk sözcük cins adıdır", "Arkede peptidoglikan yok", "Virüs hücre değildir, âlemi yok", "Antibiyotik virüse etki etmez"],
      say: "Özetleyelim. Küçük birimlere indikçe akrabalık artar. Bilimsel adın ilk sözcüğü cinsi verir. Arkelerin çeperinde peptidoglikan yoktur. Virüsler hücresel değildir ve antibiyotikle tedavi edilmez. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "bio-u4",
  id: "bio-okaryot-alemler",
  title: "Ökaryot Âlemler: Protistler, Bitkiler, Mantarlar, Hayvanlar",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Protistlerin, bitkilerin, mantarların ve hayvanların ayırt edici özelliklerini, bitki gruplarını, omurgalı sınıflarını ve TYT'nin sevdiği istisnaları öğreneceksin.",
  goals: [
    "Ökaryot âlemleri hücre yapısı, beslenme ve depo besin bakımından karşılaştırır.",
    "Bitkileri iletim demeti ve tohum özelliklerine göre bir ayırt etme anahtarıyla gruplandırır.",
    "Mantarların ekosistemdeki ve günlük hayattaki önemini örneklerle açıklar.",
    "Omurgalı sınıflarını vücut sıcaklığı, kalp yapısı ve ayırt edici özellikleriyle karşılaştırır."
  ],
  sections: [
    {
      h: "Protistler",
      body: "Protistler; bitki, hayvan ya da mantar sayılamayan ökaryotlardır. Çoğu tek hücrelidir; bazıları koloni oluşturur ya da algler gibi çok hücrelidir. Genellikle sulu ve nemli ortamlarda yaşarlar.\n\n- **Hareket:** Amip yalancı ayakla, terlik hayvanı (paramesyum) sillerle, öglena kamçıyla hareket eder.\n- **Beslenme:** Algler fotosentez yapar; amip ve paramesyum heterotroftur. Öglena ışıkta fotosentez yapar, karanlıkta hazır besin alır.\n- **Önemi:** Denizlerdeki fitoplanktonlar (mikroskobik algler) besin zincirlerinin temelidir ve atmosferdeki oksijenin önemli bir kısmını üretir.\n- **Hastalıklar:** Sıtma etkeni Plasmodium Anofel sivrisineğiyle, uyku hastalığı etkeni tripanozom çeçe sineğiyle bulaşır."
    },
    {
      h: "Bitkiler",
      body: "Bitkiler çok hücreli, ökaryot ve fotosentetik canlılardır. Hücre duvarları selülozdur, depo besinleri nişastadır. Küsküt gibi az sayıdaki parazit bitki ise besinini başka bitkilerden alır.\n\n| Grup | İletim demeti | Tohum | Örnek |\n| --- | --- | --- | --- |\n| Damarsız tohumsuz | Yok | Yok, sporla ürer | Karayosunları |\n| Damarlı tohumsuz | Var | Yok, sporla ürer | Eğrelti otları, at kuyruğu |\n| Açık tohumlu | Var | Var, kozalak pullarında açıkta | Çam, ladin, köknar, ardıç |\n| Kapalı tohumlu | Var | Var, meyve içinde | Buğday, fasulye, gül, meşe |\n\nKarayosunlarında gerçek kök, gövde ve yaprak yoktur; nemli ortamlara bağımlıdırlar. **Kapalı tohumlular** bitkiler âleminin en kalabalık grubudur ve ikiye ayrılır: **Tek çeneklilerde** (buğday, mısır, lale) yapraklar paralel damarlı, **çift çeneklilerde** (fasulye, gül, meşe) ağsı damarlıdır."
    },
    {
      h: "Mantarlar",
      body: "Mantarlar ökaryot ve heterotroftur. Maya gibi tek hücreli ya da şapkalı mantar ve küf gibi çok hücreli olabilirler. Çok hücrelilerin vücudu **hif** adı verilen ipliklerden oluşur. Hücre duvarları **kitindir**, depo besinleri **glikojendir**; klorofil taşımazlar.\n\nMantarlar sindirim enzimlerini dışarı salgılar, besini **hücre dışında sindirip emer**. Çoğu ölü organik maddeleri ayrıştırarak madde döngüsüne katkı sağlar; bazıları parazittir. Bazıları başka canlılarla yararlı birliktelik kurar: **Liken**, alg ya da siyanobakteri ile mantarın; **mikoriza**, bitki kökü ile mantarın ortak yaşamıdır. Mantarlar sporla, mayalar ayrıca tomurcuklanmayla çoğalır. Hamurun kabarması, mayanın fermantasyonla ürettiği CO₂ sayesindedir. Fleming'in 1928'de bir küf mantarından keşfettiği **penisilin**, ilk keşfedilen antibiyotiklerdendir."
    },
    {
      h: "Hayvanlar",
      body: "Hayvanlar çok hücreli, ökaryot ve heterotroftur. Hücre duvarları yoktur, depo besinleri glikojendir; süngerler ve mercanlar gibi birkaç grup dışında aktif hareket ederler.\n\n**Omurgasızlar:** Süngerler, sölenterler (denizanası, mercan, hidra), solucanlar, yumuşakçalar (salyangoz, midye, ahtapot), eklembacaklılar (böcekler, örümcekler, kabuklular) ve derisidikenliler (deniz yıldızı). Kitinden dış iskeleti olan eklembacaklılar, tür sayısı en fazla olan hayvan grubudur.\n\n**Omurgalılar:**\n\n| Sınıf | Vücut sıcaklığı | Kalp | Ayırt edici özellik |\n| --- | --- | --- | --- |\n| Balıklar | Değişken | 2 odacıklı | Solungaç, pul |\n| İki yaşamlılar | Değişken | 3 odacıklı | Larva suda, nemli deri |\n| Sürüngenler | Değişken | 3 odacıklı (timsahta 4) | Kuru, pullu deri |\n| Kuşlar | Sabit | 4 odacıklı | Tüy, gaga, içi boş kemik |\n| Memeliler | Sabit | 4 odacıklı | Kıl, süt bezi |\n\n> Dikkat: Yarasa ve yunus memelidir; penguen uçamasa da kuştur. Gagalı memeli (ornitorenk) yumurtlayan bir memelidir."
    }
  ],
  keyPoints: [
    "Protistlerin çoğu tek hücrelidir; amip yalancı ayakla, paramesyum sille, öglena kamçıyla hareket eder.",
    "Öglena ışıkta ototrof, karanlıkta heterotrof beslenebilir.",
    "Karayosunlarında iletim demeti yoktur; eğrelti otları damarlıdır ama tohumsuzdur.",
    "Açık tohumlularda tohum kozalak pulunda açıkta, kapalı tohumlularda meyve içindedir.",
    "Mantarlarda çeper kitindir, depo besin glikojendir; sindirim hücre dışında olur.",
    "Liken = alg ya da siyanobakteri + mantar; mikoriza = bitki kökü + mantar.",
    "Kuşlar ve memeliler sabit sıcaklıklıdır ve kalpleri 4 odacıklıdır.",
    "Eklembacaklılar en çok türe sahip hayvan grubudur."
  ],
  pitfalls: [
    "Mantarları klorofilsiz bitki sanmak; mantarlar ayrı bir âlemdir ve çeperleri kitindir.",
    "Yarasayı kuş, yunusu balık sanmak ya da penguenin kuş olmadığını düşünmek.",
    "Eğrelti otlarının tohumla çoğaldığını sanmak.",
    "Bütün protistlerin hayvanlar gibi heterotrof olduğunu düşünmek.",
    "Bütün sürüngenlerin kalbinin 4 odacıklı olduğunu sanmak; yalnızca timsahta 4 odacık vardır."
  ],
  examples: [
    {
      q: "Bir öğrenci bitkileri tanımak için şu ayırt etme anahtarını kullanıyor:\n\n1. İletim demeti yok → Karayosunu; iletim demeti var → 2. basamağa git\n2. Tohum yok → Eğrelti otu; tohum var → 3. basamağa git\n3. Tohum meyve içinde değil → Açık tohumlu; tohum meyve içinde → Kapalı tohumlu\n\nİğne yapraklı, kozalaklı ve iletim demetli bir bitki hangi gruba yerleştirilir?",
      a: "1. basamak: İletim demeti var → 2. basamağa geçilir.\n\n2. basamak: Kozalak, tohumların oluştuğu yapıdır; tohum var → 3. basamağa geçilir.\n\n3. basamak: Kozalaklı bitkilerde tohum kozalak pulları üzerinde açıktadır, meyve içinde değildir → **Açık tohumlu**.\n\nBu bitki çam, ladin ya da köknar gibi açık tohumlu bir bitkidir."
    }
  ],
  quiz: [
    {
      q: "Mantarlarla ilgili aşağıdakilerden hangisi yanlıştır?",
      choices: ["Hücre duvarlarında kitin bulunur.", "Fotosentezle kendi besinlerini üretirler.", "Depo besinleri glikojendir.", "Besinlerini hücre dışında sindirip emerler.", "Bazıları bitki kökleriyle mikoriza oluşturur."],
      answer: 1,
      why: "Mantarlarda klorofil yoktur; heterotroftur. Besinlerini salgıladıkları enzimlerle hücre dışında sindirip emerler."
    },
    {
      q: "Sıtmanın yaygın olduğu bir bölgede bataklıkların kurutulması ve durgun suların azaltılması, yeni sıtma vakalarını belirgin biçimde azaltıyor. Bunun en uygun açıklaması aşağıdakilerden hangisidir?",
      choices: ["Sıtma etkeni bir bakteridir ve kuru ortamda ölür.", "Sıtma etkeni bir virüstür ve yalnızca suda çoğalır.", "Bataklık suyu içmek sıtmanın tek bulaşma yoludur.", "Sıtma etkeni olan protisti taşıyan Anofel sivrisineklerinin üreme alanları azalmıştır.", "Kuru ortamda insanların bağışıklık sistemi güçlenir."],
      answer: 3,
      why: "Sıtma etkeni Plasmodium adlı bir protisttir ve Anofel sivrisineğinin sokmasıyla bulaşır. Sivrisinekler yumurtalarını durgun sulara bırakır; bataklıkların kurutulması sivrisinek sayısını, dolayısıyla bulaşmayı azaltır."
    },
    {
      q: "Bir öğrenci eşit miktarda un, su ve şekerle üç hamur hazırlıyor. 1. hamura maya ekleyip 30 °C'de, 2. hamura maya eklemeden 30 °C'de, 3. hamura maya ekleyip 4 °C'de bir saat bekletiyor. 1. ve 3. hamurların sonuçlarının karşılaştırılmasıyla hangi değişkenin kabarmaya etkisi sınanır?",
      choices: ["Maya varlığı", "Şeker miktarı", "Sıcaklık", "Un çeşidi", "Bekleme süresi"],
      answer: 2,
      why: "1. ve 3. hamurlarda yalnızca sıcaklık farklıdır; diğer koşullar aynıdır. Maya varlığının etkisi ise 1. ve 2. hamurların karşılaştırılmasıyla sınanır."
    },
    {
      q: "Kuşlar ve memeliler için,\n\nI. Vücut sıcaklıkları sabittir.\nII. Kalpleri dört odacıklıdır.\nIII. Akciğer solunumu yaparlar.\n\nifadelerinden hangileri ortaktır?",
      choices: ["Yalnız I", "Yalnız II", "I ve II", "II ve III", "I, II ve III"],
      answer: 4,
      why: "Kuşlar ve memeliler sabit sıcaklıklıdır, dört odacıklı kalbe sahiptir ve akciğerle solunum yapar. Süt bezi ve kıl yalnızca memelilere, tüy ve gaga yalnızca kuşlara özgüdür."
    },
    {
      q: "Nemli bir orman tabanında bulunan bir canlıda şu özellikler gözleniyor: çok hücreli, klorofilsiz, hücre duvarı kitinden, ölü yapraklar üzerinde gelişiyor ve sporla çoğalıyor. Bu canlının ekosistemdeki rolü ve âlemi hangi seçenekte doğru verilmiştir?",
      choices: ["Ayrıştırıcı — mantarlar", "Üretici — bitkiler", "Ayrıştırıcı — bitkiler", "Tüketici — hayvanlar", "Üretici — protistler"],
      answer: 0,
      why: "Kitin çeper, klorofil yokluğu ve sporla üreme mantarlara özgüdür. Ölü yapraklar üzerinde gelişip onları ayrıştırdığı için ekosistemdeki rolü ayrıştırıcılıktır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Ökaryot Âlemler",
      subtitle: "Protistler, bitkiler, mantarlar, hayvanlar",
      say: "Merhaba! Bu derste çekirdekli canlıların dört âlemini tanıyacağız: protistler, bitkiler, mantarlar ve hayvanlar. Her âlemin ayırt edici özelliklerini ve TYT'nin sevdiği istisnaları birlikte göreceğiz."
    },
    {
      type: "bullets",
      title: "Protistler",
      items: ["Çoğu tek hücreli, sulu ortamda", "Amip yalancı ayakla, paramesyum sille", "Öglena kamçılı, ışıkta fotosentez yapar", "Fitoplankton oksijen üretir", "Sıtma etkeni bir protisttir"],
      say: "Protistler çoğunlukla tek hücreli ökaryotlardır. Amip yalancı ayakla, terlik hayvanı sillerle, öglena kamçıyla hareket eder. Öglena ışıkta fotosentez yapar, karanlıkta hazır besin alır. Denizlerdeki mikroskobik algler ise oksijenin önemli bir kısmını üretir."
    },
    {
      type: "steps",
      title: "Bitkilerin gruplanması",
      items: ["Karayosunu: iletim demeti yok", "Eğrelti: iletim demeti var, tohum yok", "Açık tohumlu: tohum kozalakta açıkta", "Kapalı tohumlu: tohum meyve içinde"],
      say: "Bitkileri iki soruyla gruplarız: İletim demeti var mı ve tohum var mı? Karayosunlarında iletim demeti yoktur. Eğrelti otlarında iletim demeti vardır ama tohum yoktur; sporla çoğalırlar. Çam gibi açık tohumlularda tohum kozalakta açıktadır, kapalı tohumlularda ise meyvenin içindedir."
    },
    {
      type: "compare",
      title: "Mantar ve bitki",
      left: { label: "Mantar", items: ["Kitin çeper", "Glikojen depolar", "Heterotrof, dışarıda sindirir"] },
      right: { label: "Bitki", items: ["Selüloz çeper", "Nişasta depolar", "Ototrof, fotosentez yapar"] },
      say: "Mantarlar eskiden bitki sanılırdı ama ayrı bir âlemdir. Çeperleri kitindir, glikojen depolarlar ve klorofilleri yoktur. Sindirim enzimlerini dışarı salgılayıp besini emerler. Bitkilerin çeperi ise selülozdur ve nişasta depolarlar."
    },
    {
      type: "bullets",
      title: "Omurgalılar",
      items: ["Balık: iki odacıklı kalp", "İki yaşamlı ve sürüngen: üç odacık", "Kuş ve memeli: dört odacık, sabit sıcaklık", "Yarasa memelidir, penguen kuştur"],
      say: "Balıkların kalbi iki, iki yaşamlıların ve çoğu sürüngenin kalbi üç odacıklıdır. Kuşlar ve memeliler dört odacıklı kalbe sahiptir ve vücut sıcaklıkları sabittir. Yarasanın memeli, penguenin ise uçamasa da kuş olduğunu unutma."
    },
    {
      type: "example",
      title: "Ayırt etme anahtarı",
      q: "İğne yapraklı, kozalaklı, iletim demetli bitki hangi grupta?",
      a: "İletim demeti var → tohum var → tohum açıkta → açık tohumlu",
      say: "Anahtarı basamak basamak izleyelim. İletim demeti var, öyleyse karayosunu değil. Kozalak tohum taşıdığına göre eğrelti de değil. Tohum meyvenin içinde olmadığı için bu bitki bir açık tohumludur."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Protistlerin çoğu tek hücreli", "Bitkiler: iletim demeti ve tohuma göre", "Mantar: kitin çeper, glikojen depo", "Kuş ve memeli: sabit sıcaklık"],
      say: "Özetleyelim. Protistlerin çoğu tek hücrelidir. Bitkileri iletim demetine ve tohuma göre gruplarız. Mantarların çeperi kitindir ve glikojen depolarlar. Kuşlar ve memeliler sabit sıcaklıklıdır. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "biyoloji",
  id: "bio-u5",
  order: 104,
  title: "Hücre Bölünmeleri ve Üreme",
  grade: 10,
  maarif: null
});

TYT.topic({
  unit: "bio-u5",
  id: "bio-mitoz-mayoz-ureme",
  title: "Hücre Bölünmeleri: Mitoz, Mayoz ve Üreme",
  minutes: 50,
  level: 3,
  freq: 3,
  summary: "Kromozom kavramlarını, hücre döngüsünü, mitoz ve mayozun evrelerini ve sonuçlarını, eşeysiz ve eşeyli üreme çeşitlerini kromozom sayısı hesaplarıyla öğreneceksin.",
  goals: [
    "Homolog kromozom, kardeş kromatit, haploit ve diploit kavramlarını açıklar.",
    "Mitozun evrelerini sıralar ve hayvan ile bitki hücrelerinde sitokinezi karşılaştırır.",
    "Mitoz ile mayozu sonuçları ve kalıtsal çeşitliliğe katkıları bakımından karşılaştırır.",
    "Eşeysiz ve eşeyli üreme çeşitlerini örneklerle açıklar ve avantajlarını tartışır."
  ],
  sections: [
    {
      h: "Kromozomlar ve hücre döngüsü",
      body: "Bölünme öncesinde DNA, histon proteinleriyle birlikte kısalıp kalınlaşarak **kromozomları** oluşturur. Eşlenmiş bir kromozom, **sentromerle** birbirine bağlı iki **kardeş kromatitten** oluşur.\n\nVücut hücrelerinde kromozomlar çiftler hâlindedir; çiftin biri anneden, diğeri babadan gelir. Aynı karakterlere ait genleri taşıyan bu çiftlere **homolog kromozom** denir. Homolog çiftleri bulunduran hücreler **diploit (2n)**, her çiftten yalnızca bir kromozom taşıyan hücreler **haploit (n)** olarak adlandırılır. İnsanda vücut hücreleri 2n = 46, üreme hücreleri n = 23 kromozomludur. Kromozom sayısı türe özgüdür ama canlının gelişmişliğini göstermez.\n\nHücre döngüsü **interfaz** ve **bölünme evresinden** oluşur. İnterfazda hücre büyür, organel sayısı artar ve **DNA eşlenir**. Bölünme, çekirdeğin bölünmesi (karyokinez) ve sitoplazmanın bölünmesi (sitokinez) ile tamamlanır."
    },
    {
      h: "Mitoz",
      body: "Mitoz, bir hücreden kalıtsal olarak **aynı** iki hücre oluşturan bölünmedir.\n\n1. **Profaz:** Kromozomlar belirginleşir, çekirdek zarı ve çekirdekçik kaybolur, iğ iplikleri oluşur.\n2. **Metafaz:** Kromozomlar hücrenin ortasında (ekvator düzleminde) tek sıra hâlinde dizilir. Kromozomlar en belirgin bu evrede görülür; kromozom sayımı bu evrede yapılır.\n3. **Anafaz:** Kardeş kromatitler ayrılarak zıt kutuplara çekilir.\n4. **Telofaz:** Kutuplarda çekirdek zarı yeniden oluşur, kromozomlar incelir.\n\nHayvan hücrelerinde sitokinez zarın ortadan içe doğru **boğumlanmasıyla**, bitki hücrelerinde ise Golgi keseciklerinin ortada oluşturduğu **ara lamel (hücre plağı)** ile gerçekleşir.\n\nMitoz; tek hücrelilerde üremeyi, çok hücrelilerde **büyüme, gelişme ve onarımı** sağlar. Haploit hücreler de mitoz geçirebilir (n → n). Kanser, mitozun kontrolden çıkmasıyla oluşur."
    },
    {
      h: "Mayoz",
      body: "Mayoz, eşey organlarındaki üreme ana hücrelerinde görülür ve **2n kromozomlu bir hücreden n kromozomlu dört hücre** oluşturur. Mayozdan önce DNA bir kez eşlenir, ardından iki bölünme gerçekleşir:\n\n- **Mayoz I:** Profaz I'de homolog kromozomlar eşleşerek **tetrat** oluşturur ve kardeş olmayan kromatitler arasında parça değişimi (**krossing over**) olabilir. Anafaz I'de **homolog kromozomlar** birbirinden ayrılır; kromozom sayısı yarıya iner.\n- **Mayoz II:** Mitoza benzer; kardeş kromatitler ayrılır. Mayoz II'den önce DNA eşlenmez.\n\nMayoz, her nesilde kromozom sayısının sabit kalmasını ve **kalıtsal çeşitliliği** sağlar. Çeşitliliğin kaynakları krossing over, homolog kromozomların gametlere **bağımsız dağılımı** ve döllenmedir. Krossing over olmasa bile n homolog çifti olan bir canlı `2ⁿ` farklı kromozom kombinasyonunda gamet oluşturabilir; insanda bu sayı 2²³'tür.\n\n> Dikkat: Mayozda homolog kromozomlar ya da kromatitler ayrılmazsa kromozom sayısı farklı gametler oluşur. Down sendromlu bireylerde 21. kromozomdan üç tane bulunur ve kromozom sayısı 47'dir."
    },
    {
      h: "Eşeysiz ve eşeyli üreme",
      body: "**Eşeysiz üreme** tek bir atayla, mitoz temelinde gerçekleşir; oluşan bireyler kalıtsal olarak ataya benzer. Hızlıdır ama çeşitlilik sağlamaz; çevre değiştiğinde türün uyum şansı azdır.\n\n- **Bölünme:** Bakteri, amip, paramesyum\n- **Tomurcuklanma:** Maya, hidra\n- **Sporla üreme:** Mantarlar, eğrelti otları\n- **Rejenerasyon:** Parçasından yeni birey oluşturma (planarya, deniz yıldızı). Kertenkelenin kopan kuyruğunu yenilemesi ise üreme değil, onarımdır.\n- **Vejetatif üreme:** Patates yumrusu, çileğin toprak üstünde sürünen gövdesi (stolon), çelik ve aşılama\n- **Partenogenez:** Döllenmemiş yumurtadan birey gelişmesi; erkek bal arıları (n) bu yolla oluşur.\n\n**Eşeyli üremede** mayozla oluşan **n kromozomlu gametler** döllenmeyle birleşir ve **2n kromozomlu zigot** oluşur. Zigot mitozla bölünerek yeni bireyi meydana getirir. Kalıtsal çeşitlilik sağladığı için değişen çevre koşullarına uyum şansını artırır. Toprak solucanı gibi hermafrodit canlılarda bir birey hem yumurta hem sperm üretir."
    }
  ],
  keyPoints: [
    "Homolog kromozomların biri anneden biri babadan gelir; aynı karakterlere ait genleri taşırlar.",
    "İnsanda vücut hücresi 2n = 46, gamet n = 23 kromozomludur.",
    "DNA interfazda eşlenir; bölünme karyokinez ve sitokinezden oluşur.",
    "Mitoz: 2n → 2n, iki özdeş hücre; büyüme, onarım ve eşeysiz üreme sağlar.",
    "Metafazda kromozomlar ekvatorda dizilir ve en belirgin hâldedir.",
    "Sitokinez hayvanda boğumlanmayla, bitkide ara lamelle olur.",
    "Mayoz: 2n → 4 tane n; tetrat ve krossing over profaz I'de görülür, homologlar anafaz I'de ayrılır.",
    "Eşeysiz üremede bireyler ataya benzer; eşeyli üreme kalıtsal çeşitlilik sağlar."
  ],
  pitfalls: [
    "Mitozda homolog kromozomların ayrıldığını sanmak; mitozda kardeş kromatitler ayrılır.",
    "Mayoz II'den önce DNA'nın yeniden eşlendiğini düşünmek.",
    "Kromozom sayısı arttıkça canlının daha gelişmiş olduğunu sanmak.",
    "Kertenkelenin kuyruğunu yenilemesini eşeysiz üreme saymak.",
    "Haploit hücrelerin mitoz geçiremeyeceğini düşünmek."
  ],
  examples: [
    {
      q: "2n = 8 kromozomlu bir hücre önce mitoz geçiriyor; oluşan hücrelerden biri daha sonra mayoz bölünmeyle gamet oluşturuyor. Mitoz ve mayoz sonunda oluşan hücre sayılarını ve her hücredeki kromozom sayılarını bulunuz.",
      a: "**Mitoz:** 1 hücre → 2 hücre; her biri 2n = 8 kromozomlu.\n\n**Mayoz:** Bu hücrelerden biri → 4 hücre; her biri n = 4 kromozomlu.\n\nMitoz kromozom sayısını korur; mayozda homolog kromozomlar anafaz I'de ayrıldığı için sayı yarıya iner."
    }
  ],
  quiz: [
    {
      q: "2n = 12 kromozomlu bir hücre mayoz bölünme geçirirse kaç hücre oluşur ve oluşan hücrelerin her biri kaç kromozomlu olur?",
      choices: ["2 hücre, 12 kromozom", "2 hücre, 6 kromozom", "4 hücre, 6 kromozom", "4 hücre, 12 kromozom", "4 hücre, 3 kromozom"],
      answer: 2,
      why: "Mayozda bir hücreden dört hücre oluşur ve kromozom sayısı yarıya iner: 12 / 2 = 6."
    },
    {
      q: "Bir öğrenci soğan kök ucu preparatını mikroskopta incelerken bir hücrede kromozomların hücrenin ortasında tek sıra hâlinde dizildiğini görüyor. Bu hücre için aşağıdakilerden hangisi doğrudur?",
      choices: ["Metafaz evresindedir ve bölünme sonunda sitokinez ara lamelle gerçekleşir.", "Anafaz evresindedir ve sitokinez boğumlanmayla gerçekleşir.", "Profaz evresindedir ve homolog kromozomlar ayrılmaktadır.", "Telofaz evresindedir ve çekirdek zarı oluşmaktadır.", "Metafaz evresindedir ve sitokinez boğumlanmayla gerçekleşir."],
      answer: 0,
      why: "Kromozomların ekvatorda tek sıra hâlinde dizilmesi metafaza özgüdür. Kök ucu hücreleri mitozla bölünür ve soğan bir bitki olduğu için sitokinez ara lamelle (hücre plağıyla) gerçekleşir."
    },
    {
      q: "Krossing over olmadığı varsayılırsa 2n = 8 kromozomlu bir canlıda homolog kromozomların bağımsız dağılımı sonucu en fazla kaç farklı kromozom kombinasyonunda gamet oluşabilir?",
      choices: ["4", "8", "12", "16", "32"],
      answer: 3,
      why: "2n = 8 ise n = 4 homolog çift vardır. Her çiftin hangi üyesinin gamete gideceği iki seçenekli olduğundan 2⁴ = 16 farklı kombinasyon oluşur."
    },
    {
      q: "Bir çiftçi, yüksek verimli ve hastalıklara dayanıklı bir çilek bitkisinin stolonlarından yeni bitkiler üretiyor. Bu yöntemle ilgili aşağıdakilerden hangisi doğrudur?",
      choices: ["Yeni bitkiler mayozla oluşan gametlerden gelişir.", "Yeni bitkiler ana bitkiyle kalıtsal olarak aynıdır; istenen özellikler korunur.", "Bu yöntem kalıtsal çeşitliliği artırır.", "Yeni bitkilerin kromozom sayısı ana bitkinin yarısıdır.", "Yeni bitkiler döllenmeyle oluşan zigottan gelişir."],
      answer: 1,
      why: "Stolonla üreme vejetatif, yani eşeysiz bir üremedir ve mitoz temellidir. Yeni bitkiler ana bitkiyle kalıtsal olarak aynı olduğu için verim ve dayanıklılık gibi özellikler korunur; çeşitlilik artmaz."
    },
    {
      q: "Hücre bölünmeleriyle ilgili,\n\nI. Homolog kromozomların eşleşerek tetrat oluşturması\nII. Kardeş kromatitlerin birbirinden ayrılması\nIII. Krossing over\n\nolaylarından hangileri yalnızca mayozda görülür?",
      choices: ["Yalnız I", "Yalnız III", "I ve II", "II ve III", "I ve III"],
      answer: 4,
      why: "Tetrat oluşumu ve krossing over profaz I'e özgüdür. Kardeş kromatitlerin ayrılması ise hem mitozun anafazında hem de mayoz II'de görülür."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Hücre Bölünmeleri ve Üreme",
      subtitle: "Mitoz, mayoz ve yeni bireyler",
      say: "Merhaba! Bu derste hücrelerin nasıl bölündüğünü, mitoz ile mayoz arasındaki farkları ve canlıların eşeysiz ve eşeyli üreme yollarını öğreneceğiz. Kromozom sayısı hesaplarını da adım adım çalışacağız."
    },
    {
      type: "bullets",
      title: "Kromozom dili",
      items: ["Kardeş kromatitler sentromerle bağlı", "Homolog: biri anneden, biri babadan", "Diploit 2n, haploit n", "İnsan: 2n = 46, gamet n = 23"],
      say: "Eşlenmiş bir kromozom, sentromerle bağlı iki kardeş kromatitten oluşur. Biri anneden biri babadan gelen ve aynı karakterlere ait genleri taşıyan çiftlere homolog kromozom denir. İnsanda vücut hücreleri kırk altı, üreme hücreleri yirmi üç kromozomludur."
    },
    {
      type: "steps",
      title: "Mitozun evreleri",
      items: ["Profaz: kromozomlar belirginleşir", "Metafaz: ekvatorda tek sıra", "Anafaz: kardeş kromatitler ayrılır", "Telofaz: çekirdek zarı oluşur", "Sitokinez: boğumlanma ya da ara lamel"],
      say: "Profazda kromozomlar görünür hâle gelir ve çekirdek zarı kaybolur. Metafazda kromozomlar hücrenin ortasında tek sıra olur. Anafazda kardeş kromatitler zıt kutuplara çekilir. Telofazda çekirdekler yeniden oluşur. Sonra sitoplazma bölünür: hayvanda boğumlanmayla, bitkide ara lamelle."
    },
    {
      type: "compare",
      title: "Mitoz ve mayoz",
      left: { label: "Mitoz", items: ["Bir bölünme, iki hücre", "Kromozom sayısı korunur", "Hücreler özdeş", "Büyüme ve onarım"] },
      right: { label: "Mayoz", items: ["İki bölünme, dört hücre", "Kromozom sayısı yarıya iner", "Krossing over, çeşitlilik", "Gamet oluşumu"] },
      say: "Mitozda bir bölünmeyle kromozom sayısı korunan iki özdeş hücre oluşur. Mayozda ise art arda iki bölünmeyle kromozom sayısı yarıya inen dört hücre oluşur. Mayozda homolog kromozomlar eşleşir ve parça değişimi olabilir; bu da çeşitlilik sağlar."
    },
    {
      type: "formula",
      title: "Gamet çeşitliliği",
      formula: "Farklı kombinasyon sayısı = 2ⁿ",
      note: "n: homolog çift sayısı (krossing over yokken)",
      say: "Krossing over olmasa bile homolog kromozomlar gametlere bağımsız dağılır. Her çift için iki seçenek olduğundan farklı kombinasyon sayısı iki üzeri n olur. Dört çifti olan bir canlıda bu sayı on altıdır."
    },
    {
      type: "compare",
      title: "Üreme çeşitleri",
      left: { label: "Eşeysiz", items: ["Tek ata, mitoz", "Ataya özdeş bireyler", "Bölünme, tomurcuklanma, stolon"] },
      right: { label: "Eşeyli", items: ["Gamet ve döllenme", "Mayozla çeşitlilik", "Değişen çevreye uyum"] },
      say: "Eşeysiz üremede tek bir ata, mitozla kendine özdeş bireyler oluşturur; bu hızlıdır ama çeşitlilik sağlamaz. Eşeyli üremede mayozla oluşan gametler döllenmeyle birleşir. Ortaya çıkan çeşitlilik, değişen çevre koşullarına uyumu kolaylaştırır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Mitoz: 2n → 2n, iki hücre", "Mayoz: 2n → n, dört hücre", "Metafazda kromozomlar ekvatorda", "2ⁿ farklı gamet kombinasyonu", "Eşeyli üreme çeşitlilik sağlar"],
      say: "Özetleyelim. Mitoz kromozom sayısını korur, mayoz yarıya indirir. Metafazda kromozomlar ekvatorda dizilir. Homolog çift sayısı n ise iki üzeri n farklı gamet kombinasyonu oluşur. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "biyoloji",
  id: "bio-u6",
  order: 105,
  title: "Kalıtım",
  grade: 10,
  maarif: null
});

TYT.topic({
  unit: "bio-u6",
  id: "bio-mendel-caprazlama",
  title: "Kalıtım I: Mendel İlkeleri, Monohibrit ve Dihibrit Çaprazlama",
  minutes: 50,
  level: 3,
  freq: 3,
  summary: "Gen, alel, genotip ve fenotip kavramlarını, Mendel'in ilkelerini, gamet çeşidi hesabını, monohibrit ve dihibrit çaprazlamalarda olasılık hesaplamayı öğreneceksin.",
  goals: [
    "Kalıtımla ilgili temel kavramları örnekler üzerinde kullanır.",
    "Mendel'in ayrılma ve bağımsız dağılım ilkelerini açıklar.",
    "Bir bireyin oluşturabileceği gamet çeşidini hesaplar.",
    "Monohibrit ve dihibrit çaprazlamalarda genotip ve fenotip olasılıklarını hesaplar."
  ],
  sections: [
    {
      h: "Kalıtımın temel kavramları",
      body: "Kalıtım, özelliklerin ebeveynlerden yavrulara aktarılmasıdır. Bu aktarımı sağlayan DNA parçalarına **gen**, bir genin farklı biçimlerine **alel** denir. Bir karaktere ait aleller homolog kromozomların karşılıklı bölgelerinde bulunur.\n\n- **Genotip:** Bireyin bir karakter için taşıdığı aleller (AA, Aa, aa).\n- **Fenotip:** Gözlenen özellik. Fenotip, genotip ile çevrenin etkileşimiyle ortaya çıkar; örneğin ortanca bitkisinin çiçek rengi toprağın pH'sine göre değişebilir.\n- **Homozigot (saf döl):** Aynı alelleri taşıyan birey (AA ya da aa).\n- **Heterozigot (melez):** Farklı alelleri taşıyan birey (Aa).\n- **Baskın (dominant) alel:** Heterozigotta etkisini gösteren alel; büyük harfle yazılır.\n- **Çekinik (resesif) alel:** Fenotipte yalnızca homozigot (aa) iken görülür; küçük harfle yazılır."
    },
    {
      h: "Mendel ve ilkeleri",
      body: "Gregor Mendel, 1866'da yayımlanan bezelye deneyleriyle kalıtımın temel ilkelerini ortaya koydu. Bezelyeyi seçmesinin nedenleri şunlardır: kısa sürede çok sayıda döl vermesi, kendi kendini döllemesi ve yapay olarak çapraz döllenebilmesi, kolay ayırt edilen karakterlere (tohum rengi, çiçek rengi, boy gibi) sahip olması.\n\n1. **Baskınlık:** Heterozigot bireyde baskın alelin etkisi görülür.\n2. **Ayrılma ilkesi:** Gamet oluşurken bir karakteri belirleyen iki alel birbirinden ayrılır; her gamete yalnızca biri gider.\n3. **Bağımsız dağılım ilkesi:** Farklı homolog kromozom çiftlerinde bulunan genlerin alelleri gametlere birbirinden bağımsız dağılır.\n\nBir bireyin oluşturabileceği gamet çeşidi `2ⁿ` ile bulunur; burada n, **heterozigot** gen çifti sayısıdır. Örneğin AaBbCC genotipli birey 2² = 4 çeşit gamet (ABC, AbC, aBC, abC) oluşturur."
    },
    {
      h: "Monohibrit çaprazlama",
      body: "Tek bir karakterin incelendiği çaprazlamadır. Bezelyede sarı tohum (S) yeşile (s) baskın olsun:\n\n- `SS × ss` → F₁: hepsi Ss (sarı)\n- `Ss × Ss` → F₂: 1 SS : 2 Ss : 1 ss; fenotip oranı **3 sarı : 1 yeşil**\n\nF₂'deki sarı tohumluların 1/3'ü homozigot, **2/3'ü heterozigottur**. \"Sarı tohumlu bir bitkinin heterozigot olma olasılığı\" sorulduğunda payda 4 değil 3 olur.\n\n**Kontrol (test) çaprazlaması:** Baskın fenotipli bir bireyin genotipini öğrenmek için birey **homozigot çekinik** (ss) bir bireyle çaprazlanır. Döllerin hepsi sarıysa birey büyük olasılıkla SS'dir; yaklaşık yarısı yeşilse Ss'dir.\n\n> Dikkat: Her döllenme bağımsız bir olaydır. Heterozigot bir çiftin ilk çocuğu çekinik fenotipte olsa bile ikinci çocuğun çekinik fenotipte olma olasılığı yine 1/4'tür."
    },
    {
      h: "Dihibrit çaprazlama ve olasılık",
      body: "İki karakterin birlikte incelendiği çaprazlamadır. Bezelyede sarı tohum (S) yeşile, düzgün tohum (D) buruşuğa baskın olsun. `SsDd × SsDd` çaprazlamasında 16 kombinasyon oluşur ve fenotip oranı şöyledir:\n\n`9 sarı-düzgün : 3 sarı-buruşuk : 3 yeşil-düzgün : 1 yeşil-buruşuk`\n\nBu çaprazlamada 9 çeşit genotip ve 4 çeşit fenotip vardır.\n\nUzun tablolar yerine **her karakteri ayrı çaprazla, olasılıkları çarp**:\n\n- `SsDd × Ssdd` için yeşil-buruşuk (ssdd): Ss × Ss → ss = 1/4; Dd × dd → dd = 1/2; sonuç `1/4 · 1/2 = 1/8`.\n- `AaBb × AaBb` için AaBb olasılığı: `1/2 · 1/2 = 1/4`.\n\nBirbirinden bağımsız iki olayın birlikte gerçekleşme olasılığı çarpılarak, aynı anda gerçekleşemeyecek durumlardan birinin gerçekleşme olasılığı toplanarak bulunur. Örneğin heterozigot (Aa) bir anne ve babanın çocuğunun kız **ve** çekinik fenotipli olma olasılığı `1/2 · 1/4 = 1/8`'dir.\n\n> TYT'de nasıl sorulur? Genellikle bir çaprazlamada belirli bir fenotipin oranı ya da bir bireyin genotipini belirlemek için yapılacak çaprazlama sorulur."
    }
  ],
  keyPoints: [
    "Gen, bir karakteri belirleyen DNA parçasıdır; alel, genin farklı biçimidir.",
    "Fenotip, genotip ile çevrenin etkileşimiyle ortaya çıkar.",
    "Ayrılma ilkesi: Her gamete bir karakter için tek alel gider.",
    "Gamet çeşidi = 2ⁿ (n: heterozigot gen çifti sayısı).",
    "Aa × Aa → genotip 1 : 2 : 1, fenotip 3 : 1.",
    "Baskın fenotipli F₂ bireyinin heterozigot olma olasılığı 2/3'tür.",
    "Kontrol çaprazlaması: baskın fenotipli birey × homozigot çekinik birey.",
    "AaBb × AaBb → fenotip 9 : 3 : 3 : 1; 9 genotip, 4 fenotip.",
    "Bağımsız olayların olasılıkları çarpılır; her döllenme bağımsızdır."
  ],
  pitfalls: [
    "Homozigot gen çiftlerini de gamet hesabına katmak: AaBBCc için 2² = 4'tür, 2³ değil.",
    "Baskın fenotipliler içinde heterozigot olasılığını 1/2 sanmak; doğrusu 2/3'tür.",
    "Önceki çocuğun fenotipinin sonraki çocuğun olasılığını değiştirdiğini düşünmek.",
    "Dihibrit soruda 16'lık tabloyu kurarken alelleri yanlış eşleştirmek; karakterleri ayrı çözüp çarpmak daha güvenlidir.",
    "\"Kız ve çekinik fenotipli\" olasılığında cinsiyet olasılığıyla (1/2) çarpmayı unutmak."
  ],
  examples: [
    {
      q: "AaBb × aaBb çaprazlamasından oluşacak bir bireyin, A karakteri bakımından çekinik (aa), B karakteri bakımından baskın fenotipli olma olasılığı kaçtır?",
      a: "Karakterleri ayrı ayrı çaprazla:\n\n- `Aa × aa` → 1/2 Aa, 1/2 aa → aa olasılığı **1/2**\n- `Bb × Bb` → 1/4 BB, 2/4 Bb, 1/4 bb → baskın fenotip (BB ya da Bb) olasılığı **3/4**\n\nİki karakter bağımsız olduğu için olasılıkları çarp:\n\n`1/2 · 3/4 = 3/8`"
    },
    {
      q: "Heterozigot sarı tohumlu (Ss) iki bezelye çaprazlanıyor ve 400 tohum elde ediliyor. Beklenen sarı ve yeşil tohum sayıları nedir? Sarı tohumluların kaçının heterozigot olması beklenir?",
      a: "`Ss × Ss` → 1/4 SS, 1/2 Ss, 1/4 ss.\n\n- Sarı (SS + Ss): `400 · 3/4 = 300`\n- Yeşil (ss): `400 · 1/4 = 100`\n\nHeterozigot (Ss): `400 · 1/2 = 200`. Yani 300 sarı tohumun 200'ü, başka bir deyişle 2/3'ü heterozigottur."
    }
  ],
  quiz: [
    {
      q: "AaBbCcDD genotipli bir bireyin oluşturabileceği farklı gamet çeşidi sayısı kaçtır?",
      choices: ["8", "12", "16", "24", "32"],
      answer: 0,
      why: "Heterozigot gen çiftleri Aa, Bb ve Cc'dir (n = 3); DD homozigot olduğu için gamet çeşidini artırmaz. 2³ = 8."
    },
    {
      q: "AaBb × Aabb çaprazlamasından oluşan bireylerde, A karakteri bakımından baskın ve B karakteri bakımından çekinik (bb) fenotipli olanların oranı kaçtır?",
      choices: ["1/16", "1/8", "3/16", "1/4", "3/8"],
      answer: 4,
      why: "Aa × Aa → baskın fenotip (AA ya da Aa) olasılığı 3/4. Bb × bb → bb olasılığı 1/2. İki olasılık çarpılır: 3/4 · 1/2 = 3/8."
    },
    {
      q: "Bezelyede sarı tohum rengi (S) yeşile (s) baskındır. Sarı tohumlu bir bitki yeşil tohumlu bir bitkiyle çaprazlanıyor ve 104 sarı, 98 yeşil tohum elde ediliyor. Buna göre sarı tohumlu atanın genotipi ve yapılan çaprazlamanın adı hangi seçenekte doğru verilmiştir?",
      choices: ["Homozigot baskın (SS) — kontrol çaprazlaması", "Heterozigot (Ss) — kontrol çaprazlaması", "Homozigot çekinik (ss) — dihibrit çaprazlama", "Heterozigot (Ss) — dihibrit çaprazlama", "Homozigot baskın (SS) — F₂ çaprazlaması"],
      answer: 1,
      why: "Baskın fenotipli bireyin homozigot çekinik (ss) bireyle çaprazlanması kontrol çaprazlamasıdır. Döllerin yaklaşık yarısı yeşil olduğuna göre sarı ata s alelini de taşır; genotipi Ss'dir."
    },
    {
      q: "Bezelyede uzun boy (U) kısa boya (u) baskındır. Heterozigot iki uzun boylu bitki çaprazlanıyor. Döller arasından rastgele seçilen uzun boylu bir bitkinin heterozigot olma olasılığı kaçtır?",
      choices: ["1/4", "1/3", "1/2", "2/3", "3/4"],
      answer: 3,
      why: "Uu × Uu → 1 UU : 2 Uu : 1 uu. Uzun boylular UU ve Uu'lardır (toplam 3 pay); bunların 2'si heterozigottur. Olasılık 2/3'tür."
    },
    {
      q: "Albinizm, otozomal çekinik bir alelle belirlenen bir özelliktir. Normal pigmentli ve albinizm bakımından heterozigot bir anne ile babanın ilk çocukları albino doğmuştur. Bu çiftin doğacak ikinci çocuğunun albino bir kız olma olasılığı kaçtır?",
      choices: ["1/32", "1/16", "1/8", "1/4", "1/2"],
      answer: 2,
      why: "Her döllenme bağımsızdır; ilk çocuğun albino olması sonucu değiştirmez. Aa × Aa → aa olasılığı 1/4, kız olma olasılığı 1/2'dir. 1/4 · 1/2 = 1/8."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Mendel Genetiği",
      subtitle: "Bezelyelerden olasılık hesabına",
      say: "Merhaba! Bu derste kalıtımın temel kavramlarını, Mendel'in ilkelerini ve monohibrit ile dihibrit çaprazlamaları öğreneceğiz. Olasılık hesaplarını adım adım yapacak ve sık yapılan hatalara dikkat çekeceğiz."
    },
    {
      type: "bullets",
      title: "Temel kavramlar",
      items: ["Alel: genin farklı biçimi", "Genotip: AA, Aa, aa", "Fenotip: genotip + çevre", "Homozigot saf döl, heterozigot melez", "Çekinik özellik yalnızca aa'da görülür"],
      say: "Bir genin farklı biçimlerine alel denir. Bireyin taşıdığı alellerin bileşimi genotiptir, gözlenen özellik ise fenotiptir. Fenotip, genotiple çevrenin etkileşimiyle ortaya çıkar. Çekinik bir özellik ancak iki çekinik alel bir araya geldiğinde görülür."
    },
    {
      type: "bullets",
      title: "Mendel'in ilkeleri",
      items: ["Baskınlık", "Ayrılma: her gamete tek alel", "Bağımsız dağılım", "Gamet çeşidi = 2ⁿ"],
      say: "Mendel'e göre gamet oluşurken bir karakterin iki aleli birbirinden ayrılır ve her gamete biri gider. Farklı kromozomlardaki genler de birbirinden bağımsız dağılır. Gamet çeşidini bulmak için iki üzeri n hesaplarız; burada n, heterozigot gen çifti sayısıdır."
    },
    {
      type: "formula",
      title: "Monohibrit çaprazlama",
      formula: "Aa × Aa → 1 AA : 2 Aa : 1 aa",
      note: "Fenotip 3 : 1 · baskınların 2/3'ü heterozigot",
      say: "İki heterozigot birey çaprazlanınca genotip oranı bir, iki, bir; fenotip oranı ise üçe bir olur. Baskın fenotipli bireylerin üçte ikisi heterozigottur. Soruda yalnızca baskın fenotiplilerden seçim yapılıyorsa paydanın üç olduğunu unutma."
    },
    {
      type: "example",
      title: "Dihibrit kısa yol",
      q: "AaBb × aaBb → aa ve B baskın fenotip olasılığı kaçtır?",
      a: "aa: 1/2 · B baskın: 3/4 → 3/8",
      say: "Dihibrit sorularda on altılık tablo kurmak yerine karakterleri ayrı ayrı çözeriz. Heterozigot bir bireyle çekinik homozigot bir birey çaprazlanınca çekinik fenotip olasılığı ikide birdir. İki heterozigottan baskın fenotip olasılığı dörtte üçtür. Bunları çarparız ve sekizde üç buluruz."
    },
    {
      type: "bullets",
      title: "Olasılık tuzakları",
      items: ["Her döllenme bağımsızdır", "Kız ve çekinik: 1/2 ile çarp", "Homozigot çift gamet çeşidini artırmaz", "Kontrol çaprazı: homozigot çekinikle"],
      say: "İlk çocuğun fenotipi, ikinci çocuğun olasılığını değiştirmez. Soruda hem cinsiyet hem özellik isteniyorsa cinsiyet için ikide birle çarparız. Baskın fenotipli bir bireyin genotipini öğrenmek için onu homozigot çekinik bir bireyle çaprazlarız."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Gamet = 2ⁿ, n heterozigot çift", "3 : 1 ve 9 : 3 : 3 : 1", "Baskınlar içinde heterozigot 2/3", "Karakterleri ayır, olasılıkları çarp"],
      say: "Özetleyelim. Gamet çeşidi iki üzeri n'dir. Monohibritte üçe bir, dihibritte dokuz, üç, üç, bir oranlarını bil. Baskınlar içinde heterozigot oranı üçte ikidir. Karakterleri ayır, olasılıkları çarp. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "bio-u6",
  id: "bio-kalitim-ozel-durumlar",
  title: "Kalıtım II: Eş Baskınlık, Kan Grupları, Eşeye Bağlı Kalıtım ve Soy Ağacı",
  minutes: 50,
  level: 3,
  freq: 3,
  summary: "Eksik ve eş baskınlığı, çok alelli ABO kan gruplarını, X'e ve Y'ye bağlı kalıtımı ve soy ağacından kalıtım şeklini bulmayı olasılık hesaplarıyla öğreneceksin.",
  goals: [
    "Eksik baskınlık ile eş baskınlığı örneklerle ayırt eder.",
    "ABO kan gruplarında olası genotip ve fenotipleri belirler.",
    "X'e bağlı çekinik karakterlerde çocukların fenotip olasılıklarını hesaplar.",
    "Bir soy ağacından karakterin kalıtım şeklini çıkarır."
  ],
  sections: [
    {
      h: "Eksik baskınlık ve eş baskınlık",
      body: "Mendel'in incelediği karakterlerde bir alel diğerine tam baskındı. Her karakter böyle değildir:\n\n- **Eksik baskınlık:** Heterozigot bireyde iki fenotipin **arası** bir fenotip görülür. Akşam sefası çiçeğinde kırmızı (KK) ile beyaz (BB) çaprazlanınca F₁ pembe (KB) olur. Pembe × pembe çaprazlamasında `1 kırmızı : 2 pembe : 1 beyaz` oranı çıkar; genotip ve fenotip oranları aynıdır.\n- **Eş baskınlık:** Heterozigot bireyde iki alelin etkisi **ayrı ayrı ve birlikte** görülür; karışma olmaz. AB kan grubunda alyuvarlarda hem A hem B antijeni bulunur. Kırmızı ve beyaz kılların bir arada görüldüğü kır renkli sığırlar da örnektir.\n\n> Fark: Eksik baskınlıkta ara renk (pembe) oluşur; eş baskınlıkta iki özellik yan yana görünür."
    },
    {
      h: "Çok alellilik: ABO kan grupları",
      body: "Bir karakterin popülasyonda **ikiden fazla alelle** belirlenmesine çok alellilik denir. Ancak diploit bir birey bu alellerden **en fazla ikisini** taşır.\n\nABO kan grupları üç alelle belirlenir: A ve B alelleri birbirine eş baskındır, ikisi de 0 aleline baskındır (`A = B > 0`).\n\n| Kan grubu (fenotip) | Genotip |\n| --- | --- |\n| A | AA ya da A0 |\n| B | BB ya da B0 |\n| AB | AB |\n| 0 | 00 |\n\nÜç alelle 6 genotip ve 4 fenotip oluşur. Genel olarak n alel için genotip sayısı `n · (n + 1) / 2` formülüyle bulunur.\n\nKan grubu soruları çoğu zaman \"Hangi çocuk bu aileye ait olamaz?\" şeklinde gelir. Örneğin AB kan gruplu bir ebeveynin 0 gruplu çocuğu olamaz; çünkü çocuğa mutlaka A ya da B alelini verir. Rh sisteminde ise Rh⁺ aleli (R), Rh⁻ aleline (r) baskındır."
    },
    {
      h: "Eşeye bağlı kalıtım",
      body: "İnsanda 22 çift vücut (otozom) kromozomunun yanında bir çift **eşey kromozomu** bulunur: Kadın **XX**, erkek **XY**'dir. Yumurtaların hepsi X taşır; çocuğun cinsiyetini babadan gelen X ya da Y kromozomu belirler. Her doğumda kız ya da erkek olma olasılığı 1/2'dir.\n\nX kromozomunda bulunup Y'de karşılığı olmayan genlerle taşınan karakterlere **X'e bağlı** karakterler denir. **Renk körlüğü** ve **hemofili** X'e bağlı çekinik kalıtılır (hemofili için H normal, h hastalık aleli):\n\n| Cinsiyet | Normal | Taşıyıcı | Hasta |\n| --- | --- | --- | --- |\n| Kadın | XᴴXᴴ | XᴴXʰ | XʰXʰ |\n| Erkek | XᴴY | Olmaz | XʰY |\n\nErkekler X kromozomunu yalnızca **annesinden** alır ve tek X'leri olduğu için tek bir çekinik alel hastalığın görülmesine yeter. Bu nedenle:\n\n- X'e bağlı çekinik hastalıklar erkeklerde daha sık görülür.\n- Hasta bir kadının **babası ve bütün oğulları** hastadır.\n- Baba X kromozomunu oğluna değil, **bütün kızlarına** verir.\n\nY kromozomundaki genler yalnızca erkeklerde bulunur ve **babadan bütün oğullara** geçer; erkekliği belirleyen gen de Y kromozomundadır."
    },
    {
      h: "Soy ağacı analizi",
      body: "Soy ağaçlarında kareler erkekleri, daireler kadınları gösterir; karakteri taşıyan bireylerin simgesi koyu boyanır. Yatay çizgi eşleri, eşlerden inen dikey çizgi çocukları birleştirir. Analiz için şu sırayla düşün:\n\n1. **Baskın mı, çekinik mi?** Fenotipi aynı iki ebeveynden farklı fenotipte bir çocuk doğmuşsa çocuktaki özellik **çekiniktir**; karakter otozomal ise iki ebeveyn de heterozigottur.\n2. **X'e bağlı çekinik olabilir mi?** Karakteri gösteren bir kızın babası ya da karakteri gösteren bir annenin oğlu normalse karakter X'e bağlı çekinik **olamaz**.\n3. **Y'ye bağlı olabilir mi?** Kadınlarda görülüyorsa ya da karakteri gösteren babanın normal bir oğlu varsa olamaz.\n\nÖrneğin normal bir anne ile babanın karakteri gösteren bir kızı varsa karakter çekiniktir; baba normal olduğu için X'e bağlı olamaz, demek ki **otozomal çekiniktir**.\n\n> TYT'de nasıl sorulur? Soy ağacı metinle ya da şekille verilir; karakterin kalıtım şekli, bir bireyin kesin genotipi ya da bir çocuğun karakteri gösterme olasılığı sorulur."
    }
  ],
  keyPoints: [
    "Eksik baskınlıkta heterozigot ara fenotiptedir; F₂'de genotip ve fenotip oranı 1 : 2 : 1'dir.",
    "Eş baskınlıkta iki alelin etkisi birlikte görülür (AB kan grubu).",
    "ABO sisteminde A = B > 0; 3 alel, 6 genotip, 4 fenotip vardır.",
    "n alel için genotip sayısı n · (n + 1) / 2 formülüyle bulunur.",
    "Kadın XX, erkek XY'dir; cinsiyeti babadan gelen eşey kromozomu belirler.",
    "Renk körlüğü ve hemofili X'e bağlı çekiniktir; erkekte tek alel yeter.",
    "X'e bağlı çekinik bir hastalığı olan kadının babası ve bütün oğulları hastadır.",
    "Y'ye bağlı genler babadan bütün oğullara geçer."
  ],
  pitfalls: [
    "Eksik baskınlığı eş baskınlıkla karıştırmak: Pembe çiçek ara fenotiptir, AB kan grubu eş baskınlıktır.",
    "Bir bireyin çok alelli bir karakter için ikiden fazla alel taşıyabileceğini düşünmek.",
    "Erkeklerin X kromozomunu babalarından aldığını sanmak.",
    "\"Doğacak çocuğun hasta bir erkek olma\" (1/4) ile \"doğacak erkek çocuğun hasta olma\" (1/2) olasılıklarını karıştırmak.",
    "Normal iki ebeveynden karakteri gösteren çocuk doğduğunda karakteri baskın sanmak."
  ],
  examples: [
    {
      q: "Renk körlüğü bakımından taşıyıcı bir kadın (XᴿXʳ) ile normal görüşlü bir erkek (XᴿY) evleniyor. Çocukların fenotip olasılıklarını bulunuz.",
      a: "Anneden Xᴿ ya da Xʳ, babadan Xᴿ ya da Y gelir:\n\n| Anne / Baba | Xᴿ | Y |\n| --- | --- | --- |\n| Xᴿ | XᴿXᴿ normal kız | XᴿY normal erkek |\n| Xʳ | XᴿXʳ taşıyıcı kız | XʳY renk körü erkek |\n\n- Kızların hepsi normal görür, yarısı taşıyıcıdır.\n- Doğacak **çocuğun renk körü bir erkek** olma olasılığı **1/4**'tür.\n- Doğacak **bir erkek çocuğun** renk körü olma olasılığı **1/2**'dir."
    }
  ],
  quiz: [
    {
      q: "A kan gruplu (A0) bir anne ile B kan gruplu (B0) bir babanın doğacak çocuğunun 0 kan gruplu olma olasılığı kaçtır?",
      choices: ["0", "1/8", "1/4", "1/2", "3/4"],
      answer: 2,
      why: "Anneden 0 aleli gelme olasılığı 1/2, babadan 0 aleli gelme olasılığı 1/2'dir. 00 genotipi için 1/2 · 1/2 = 1/4. Bu ailede A, B, AB ve 0 gruplarının her biri 1/4 olasılıklıdır."
    },
    {
      q: "Bir hastanede iki bebeğin kayıtları karışıyor. 1. ailede anne 0, baba AB kan grubundandır. 2. ailede anne A, baba 0 kan grubundandır. Bebeklerden X'in kan grubu A, Y'nin kan grubu 0'dır. Her aileye bir bebek ait olduğuna göre aşağıdakilerden hangisi kesinlikle doğrudur?",
      choices: ["X bebeği 1. aileye, Y bebeği 2. aileye aittir.", "X bebeği 2. aileye, Y bebeği 1. aileye aittir.", "İki bebek de 1. aileye ait olabilir.", "Y bebeği hiçbir aileye ait olamaz.", "1. ailenin 0 kan gruplu çocuğu olabilir."],
      answer: 0,
      why: "1. ailede anne 00, baba AB'dir; çocuklar A0 (A grubu) ya da B0 (B grubu) olabilir, 0 gruplu çocuk olamaz. Bu nedenle 0 gruplu Y bebeği, A0 × 00 olabilen 2. aileye aittir. Her aileye bir bebek düştüğü için X bebeği 1. aileye aittir."
    },
    {
      q: "Renk körü bir erkek ile renk körlüğü alelini taşımayan normal görüşlü bir kadının çocuklarıyla ilgili aşağıdakilerden hangisi doğrudur?",
      choices: ["Oğulların yarısı renk körüdür.", "Kızların hepsi renk körüdür.", "Oğulların hepsi taşıyıcıdır.", "Kızların yarısı taşıyıcıdır.", "Kızların hepsi taşıyıcı, oğulların hepsi normal görüşlüdür."],
      answer: 4,
      why: "XʳY × XᴿXᴿ çaprazlamasında baba Xʳ kromozomunu bütün kızlarına verir; kızlar XᴿXʳ, yani taşıyıcı ve normal görüşlüdür. Oğullar X'i anneden aldığı için XᴿY, yani normal görüşlüdür. Erkekler bu karakter için taşıyıcı olamaz."
    },
    {
      q: "Hemofili bakımından taşıyıcı bir kadın ile sağlıklı bir erkeğin doğacak erkek çocuğunun hemofili olma olasılığı kaçtır?",
      choices: ["0", "1/8", "1/4", "1/2", "1"],
      answer: 3,
      why: "XᴴXʰ × XᴴY. Erkek çocuk Y'yi babadan, X'i anneden alır; anneden Xʰ gelme olasılığı 1/2'dir. Doğacak çocuğun hemofili bir erkek olma olasılığı sorulsaydı 1/2 · 1/2 = 1/4 olurdu."
    },
    {
      q: "Bir soy ağacında normal fenotipli bir anne ile babanın üç çocuğu vardır: normal bir kız, belirli bir karakteri gösteren bir kız ve normal bir erkek. Bu karakterin kalıtım şekli aşağıdakilerden hangisidir?",
      choices: ["Otozomal baskın", "Otozomal çekinik", "X'e bağlı çekinik", "X'e bağlı baskın", "Y'ye bağlı"],
      answer: 1,
      why: "Normal ebeveynlerden karakteri gösteren bir çocuk doğduğu için karakter çekiniktir. X'e bağlı çekinik olsaydı karakteri gösteren kızın babası da karakteri göstermeliydi; baba normal olduğundan karakter otozomal çekiniktir. Kızda görüldüğü için Y'ye bağlı da olamaz."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Kalıtımda Özel Durumlar",
      subtitle: "Kan grupları, eşeye bağlı kalıtım, soy ağacı",
      say: "Merhaba! Bu derste Mendel'in kurallarının dışına çıkan durumları öğreneceğiz: eksik ve eş baskınlık, kan grupları, eşeye bağlı kalıtım ve soy ağacı analizi. TYT'nin en sevdiği olasılık tuzaklarını birlikte çözeceğiz."
    },
    {
      type: "compare",
      title: "Eksik ve eş baskınlık",
      left: { label: "Eksik baskınlık", items: ["Ara fenotip", "Kırmızı × beyaz → pembe", "F₂: 1 : 2 : 1"] },
      right: { label: "Eş baskınlık", items: ["İki özellik birlikte", "AB kan grubu", "Karışma yok"] },
      say: "Eksik baskınlıkta heterozigot birey iki fenotipin arasında bir görünüm kazanır; kırmızı ve beyaz akşam sefasından pembe çiçek oluşur. Eş baskınlıkta ise iki alelin etkisi birlikte ve ayrı ayrı görülür. AB kan grubundaki bir kişinin alyuvarlarında hem A hem B antijeni bulunur."
    },
    {
      type: "bullets",
      title: "ABO kan grupları",
      items: ["A ve B eş baskın, ikisi de 0'a baskın", "A: AA, A0 · B: BB, B0", "AB: AB · 0: 00", "3 alel, 6 genotip, 4 fenotip"],
      say: "ABO sisteminde üç alel vardır. A ve B birbirine eş baskındır, ikisi de sıfır aleline baskındır. Üç alelle altı genotip ve dört fenotip oluşur. AB kan gruplu bir ebeveynin sıfır kan gruplu çocuğu olamayacağını unutma."
    },
    {
      type: "bullets",
      title: "X'e bağlı çekinik kalıtım",
      items: ["Renk körlüğü, hemofili", "Erkekte tek alel yeter", "Erkek X'ini annesinden alır", "Hasta kadının babası ve oğulları hasta"],
      say: "Renk körlüğü ve hemofili X kromozomunda taşınır ve çekiniktir. Erkeklerde tek X olduğu için bir çekinik alel hastalık için yeterlidir. Erkekler X kromozomunu annesinden alır ve kızlarına verir. Bu yüzden hasta bir kadının babası ve bütün oğulları da hastadır."
    },
    {
      type: "example",
      title: "Olasılık tuzağı",
      q: "Taşıyıcı anne × normal baba: Çocuğun renk körü erkek olma olasılığı? Erkek çocuğun renk körü olma olasılığı?",
      a: "Renk körü erkek çocuk: 1/4 · Erkek çocuğun renk körü olması: 1/2",
      say: "Dört eşit olasılıklı çocuk vardır: normal kız, taşıyıcı kız, normal erkek ve renk körü erkek. Çocuğun renk körü bir erkek olma olasılığı dörtte birdir. Ama çocuğun erkek olduğu biliniyorsa yalnızca iki erkek çocuğa bakarız ve olasılık ikide bir olur."
    },
    {
      type: "steps",
      title: "Soy ağacı okuma",
      items: ["Aynı fenotipli ebeveyn, farklı çocuk → çekinik", "Hasta kızın babası normal → X'e bağlı değil", "Kadında görülüyorsa → Y'ye bağlı değil", "Kalan seçenek: otozomal kalıtım"],
      say: "Önce baskın mı çekinik mi olduğuna bak: Aynı fenotipli ebeveynlerden farklı fenotipte bir çocuk doğmuşsa özellik çekiniktir. Hasta bir kızın babası normalse karakter X'e bağlı çekinik olamaz. Kadınlarda görülen bir karakter Y'ye bağlı da olamaz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Pembe çiçek eksik baskınlık, AB eş baskınlık", "A = B > 0", "Erkek X'ini annesinden alır", "Koşullu olasılığa dikkat", "Soy ağacında önce baskın mı çekinik mi"],
      say: "Özetleyelim. Ara fenotip eksik baskınlıktır, iki özelliğin birlikte görülmesi eş baskınlıktır. Kan gruplarında A ile B eş baskındır. Erkekler X kromozomunu annesinden alır. Olasılık sorularında soruyu dikkatle oku. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "biyoloji",
  id: "bio-u7",
  order: 106,
  title: "Ekosistem Ekolojisi ve Güncel Çevre Sorunları",
  grade: 10,
  maarif: null
});

TYT.topic({
  unit: "bio-u7",
  id: "bio-ekosistem-madde-dongusu",
  title: "Ekosistem: Bileşenler, Besin Ağı, Enerji Akışı ve Madde Döngüleri",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Ekosistemin canlı ve cansız bileşenlerini, besin zinciri ve ağını, enerji akışını ve ekolojik piramitleri, su, karbon ve azot döngülerini öğreneceksin.",
  goals: [
    "Ekolojik organizasyon basamaklarını ve ekosistemin bileşenlerini açıklar.",
    "Bir besin ağında bir türün azalmasının diğer türlere etkisini yorumlar.",
    "Beslenme basamakları arasındaki enerji aktarımını hesaplar.",
    "Su, karbon ve azot döngülerinde canlıların rolünü açıklar."
  ],
  sections: [
    {
      h: "Ekosistemin bileşenleri",
      body: "Ekoloji, canlıların birbirleriyle ve çevreleriyle ilişkilerini inceler. Organizasyon basamakları şöyledir:\n\n`birey → popülasyon → komünite → ekosistem → biyosfer`\n\n**Popülasyon**, belirli bir alanda yaşayan aynı türün bireyleridir. **Komünite** (topluluk), aynı alandaki farklı türlerin popülasyonlarının bütünüdür. **Ekosistem** ise komünite ile cansız çevrenin etkileşimidir.\n\n- **Cansız (abiyotik) bileşenler:** Işık, sıcaklık, su, toprak, mineraller, pH, iklim.\n- **Canlı (biyotik) bileşenler:** **Üreticiler** (fotosentez yapan bitki, alg ve siyanobakteriler; kemosentez yapan bazı bakteriler), **tüketiciler** (otçul, etçil, hepçil hayvanlar) ve **ayrıştırıcılar** (bakteri ve mantarlar).\n\nAyrıştırıcılar ölü organizmaları ve atıkları inorganik maddelere dönüştürerek maddelerin yeniden kullanılmasını sağlar. Bir türün yaşadığı yere **habitat**, o türün ekosistemdeki rolüne (ne yediği, ne zaman etkin olduğu, kime besin olduğu) **ekolojik niş** denir."
    },
    {
      h: "Besin zinciri ve besin ağı",
      body: "Besin zinciri, besinin ve enerjinin bir canlıdan diğerine aktarılma sırasıdır:\n\n`ot → çekirge → kurbağa → yılan → kartal`\n\nBu zincirde ot üretici, çekirge birincil tüketici (otçul), kurbağa ikincil tüketici, yılan üçüncül tüketici, kartal dördüncül tüketicidir. Doğada zincirler birbirine bağlıdır ve **besin ağını** oluşturur. Besin ağı ne kadar karmaşıksa, yani canlıların alternatif besin kaynakları ne kadar çoksa, ekosistem bozulmalara karşı o kadar **kararlıdır**. Bir halkadaki ani azalma, hem altındaki hem üstündeki basamakları etkiler."
    },
    {
      h: "Enerji akışı ve ekolojik piramitler",
      body: "Ekosistemlerin temel enerji kaynağı **Güneş**'tir. Üreticilerin besine bağladığı enerji tüketicilere aktarılırken her basamakta büyük kısmı solunumla **ısı** olarak kaybolur; bir kısmı da sindirilmeyen artıklarla ayrıştırıcılara geçer. Bir basamaktan sonrakine ortalama **yaklaşık %10** enerji aktarılır.\n\nÖrneğin üreticilerde 100.000 kJ enerji varsa birincil tüketicilere yaklaşık 10.000 kJ, ikincil tüketicilere 1.000 kJ, üçüncül tüketicilere 100 kJ ulaşır. Bu yüzden besin zincirleri genellikle 4–5 basamağı geçmez.\n\n**Enerji akışı tek yönlüdür; madde ise döngüseldir.** Basamaklar enerji, biyokütle ya da birey sayısına göre piramit şeklinde gösterilir. **Enerji piramidi hiçbir zaman ters dönmez**; sayı piramidi ise ters olabilir: Tek bir ağaçla beslenen binlerce tırtılda üretici sayısı tüketici sayısından azdır."
    },
    {
      h: "Su ve karbon döngüsü",
      body: "- **Su döngüsü:** Denizlerden ve karalardan buharlaşan su, bitkilerin terlemesi ve canlıların solunumuyla atmosfere geçer; yoğuşup yağış olarak yeryüzüne döner, yüzey akışıyla ve yer altı sularıyla denizlere ulaşır.\n- **Karbon döngüsü:** Atmosferdeki CO₂ fotosentezle organik maddeye bağlanır ve besin zinciriyle aktarılır. Canlıların solunumu, ayrıştırıcıların faaliyeti ve fosil yakıtların ya da ormanların yanması karbonu yeniden CO₂ olarak atmosfere verir. Okyanuslar büyük miktarda CO₂ çözer; fosil yakıtlar ve kireçtaşı uzun süreli karbon depolarıdır."
    },
    {
      h: "Azot döngüsü",
      body: "Atmosferin yaklaşık %78'i azottur, ama bitkiler ve hayvanlar N₂'yi doğrudan kullanamaz. Azotun canlılar arasında dolaşımı büyük ölçüde bakterilere bağlıdır:\n\n1. **Azot bağlama:** Serbest yaşayan bakteriler, siyanobakteriler ve baklagillerin köklerindeki nodüllerde yaşayan Rhizobium bakterileri N₂'yi amonyağa çevirir. Şimşekler de bir miktar azot bağlar.\n2. **Amonyaklaşma:** Ayrıştırıcılar ölü canlılardaki ve atıklardaki organik azotu amonyağa dönüştürür.\n3. **Nitrifikasyon:** Kemosentetik nitrifikasyon bakterileri amonyağı önce nitrite, sonra **nitrata** çevirir. Bitkiler azotu çoğunlukla nitrat olarak alır ve protein ile nükleik asit yapımında kullanır.\n4. **Denitrifikasyon:** Denitrifikasyon bakterileri, oksijensiz ortamda nitratı N₂'ye çevirerek atmosfere geri verir.\n\n> Bağlam: Buğday hasadından sonra aynı tarlaya fasulye gibi bir baklagil ekilmesi (nöbetleşe ekim) toprağı azotça zenginleştirir ve gübre ihtiyacını azaltır."
    }
  ],
  keyPoints: [
    "Popülasyon aynı türden, komünite farklı türlerin popülasyonlarından oluşur; ekosistem = komünite + cansız çevre.",
    "Üreticiler, tüketiciler ve ayrıştırıcılar ekosistemin canlı bileşenleridir; ayrıştırıcılar madde döngüsünü tamamlar.",
    "Habitat türün yaşadığı yer, ekolojik niş türün ekosistemdeki rolüdür.",
    "Enerji akışı tek yönlü, madde akışı döngüseldir.",
    "Bir basamaktan sonrakine yaklaşık %10 enerji aktarılır; kalanın çoğu ısı olarak kaybolur.",
    "Enerji piramidi ters dönmez; sayı piramidi ters olabilir.",
    "Azot döngüsü: bağlama → amonyaklaşma → nitrifikasyon → denitrifikasyon.",
    "Baklagillerin köklerindeki Rhizobium bakterileri havanın azotunu bağlar."
  ],
  pitfalls: [
    "Enerjinin de madde gibi döngüsel olduğunu sanmak.",
    "Ayrıştırıcıları besin zincirinin en üst basamağı sanmak; ayrıştırıcılar her basamaktan ölü madde alır.",
    "Sayı piramidinin hiçbir zaman ters dönmeyeceğini düşünmek.",
    "Bitkilerin atmosferdeki N₂'yi doğrudan kullanabildiğini sanmak.",
    "Nitrifikasyon ile denitrifikasyonu karıştırmak: Nitrifikasyon nitrat üretir, denitrifikasyon nitratı N₂'ye çevirir."
  ],
  examples: [
    {
      q: "Bir ekosistemde üreticiler 50.000 kJ enerji depolamıştır. Her basamakta enerjinin %10'u aktarıldığına göre ot → çekirge → kurbağa → yılan zincirinde yılana ne kadar enerji ulaşır?",
      a: "Her basamakta enerji 10'a bölünür:\n\n- Ot (üretici): 50.000 kJ\n- Çekirge: 50.000 · 0,1 = 5.000 kJ\n- Kurbağa: 5.000 · 0,1 = 500 kJ\n- Yılan: 500 · 0,1 = **50 kJ**\n\nÜreticideki enerjinin yalnızca binde biri üçüncül tüketiciye ulaşmıştır."
    }
  ],
  quiz: [
    {
      q: "Bir göl ekosisteminde fitoplanktonlar 200.000 kJ enerji depoluyor. Besin zinciri fitoplankton → zooplankton → küçük balık → büyük balık şeklindedir. Her basamakta enerjinin %10'unun aktarıldığı kabul edilirse büyük balığa kaç kJ enerji ulaşır?",
      choices: ["2", "20", "50", "100", "200"],
      answer: 4,
      why: "200.000 kJ → zooplankton 20.000 kJ → küçük balık 2.000 kJ → büyük balık 200 kJ. Üç aktarım vardır: 200.000 · 0,1 · 0,1 · 0,1 = 200."
    },
    {
      q: "Azot döngüsünde nitrifikasyon bakterilerinin yaptığı işlem aşağıdakilerden hangisidir?",
      choices: ["Atmosferdeki azot gazını amonyağa çevirme", "Amonyağı nitrit ve nitrata dönüştürme", "Nitratı azot gazına dönüştürme", "Ölü canlılardaki proteinleri amonyağa çevirme", "Nitratı bitki köklerine aktif taşımayla aktarma"],
      answer: 1,
      why: "Nitrifikasyon bakterileri amonyağı önce nitrite, sonra nitrata çevirir. N₂'yi amonyağa çevirmek azot bağlama, nitratı N₂'ye çevirmek denitrifikasyon, ölü maddeden amonyak oluşturmak amonyaklaşmadır."
    },
    {
      q: "Bir öğrenci aynı topraktan doldurduğu iki saksı hazırlıyor. 1. saksıdaki toprağı önceden yüksek sıcaklıkta steril ediyor, 2. saksıdaki toprağa dokunmuyor. İki saksıya da eşit miktarda ölü yaprak ekleyip saksıları aynı sıcaklık ve nemde bekletiyor. Birkaç hafta sonra 1. saksıdaki yaprakların neredeyse hiç çürümediği, 2. saksıdakilerin büyük ölçüde ayrıştığı görülüyor. Bu sonuç en çok hangi görüşü destekler?",
      choices: ["Ölü organik maddelerin ayrışmasında topraktaki mikroorganizmalar etkilidir.", "Bitkiler ölü yaprakları kökleriyle doğrudan sindirir.", "Yüksek sıcaklık toprağın mineral miktarını artırır.", "Ayrışma yalnızca ışıklı ortamda gerçekleşir.", "Steril toprakta bitkiler daha hızlı büyür."],
      answer: 0,
      why: "İki saksı arasındaki tek fark topraktaki canlıların sterilizasyonla yok edilmesidir. Steril toprakta ayrışma olmaması, ölü maddeyi bakteri ve mantar gibi ayrıştırıcıların parçaladığını gösterir."
    },
    {
      q: "Bir orman ekosisteminde şu besin ilişkileri gözleniyor: Fareler tohumla, tavşanlar otla beslenir; tilkiler hem fare hem tavşan avlar; yılanlar fareyle beslenir; şahinler fare ve yılan avlar. Bir salgın hastalık nedeniyle tavşanların sayısı hızla azalırsa kısa sürede aşağıdakilerden hangisi beklenir?",
      choices: ["Tilkilerin fare avlama oranının azalması", "Ot miktarının azalması", "Fare popülasyonu üzerindeki av baskısının artması", "Yılanların besin kaynaklarının artması", "Şahinlerin sayısının hızla artması"],
      answer: 2,
      why: "Tavşan azalınca tilkiler alternatif besin olan farelere daha çok yönelir; fareler üzerindeki av baskısı artar. Otlar daha az tüketildiği için artar; fareler azalacağından yılanların ve şahinlerin besini azalır."
    },
    {
      q: "Ekolojik piramitlerle ilgili,\n\nI. Enerji piramidi hiçbir zaman ters dönmez.\nII. Sayı piramidi bazı ekosistemlerde ters olabilir.\nIII. Besin zincirinin üst basamaklarına çıkıldıkça aktarılan enerji artar.\n\nifadelerinden hangileri doğrudur?",
      choices: ["Yalnız I", "Yalnız II", "Yalnız III", "I ve II", "II ve III"],
      answer: 3,
      why: "Enerji her basamakta azaldığı için enerji piramidi ters dönmez; tek bir ağaçta çok sayıda böcek beslenebildiği için sayı piramidi ters olabilir. Üst basamaklara çıkıldıkça aktarılan enerji artmaz, azalır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Ekosistem Ekolojisi",
      subtitle: "Enerji akar, madde döner",
      say: "Merhaba! Bu derste ekosistemin canlı ve cansız bileşenlerini, besin zinciri ile besin ağını, enerji akışını ve su, karbon ve azot döngülerini öğreneceğiz. Tek cümleyle özetlersek: Enerji akar, madde döner."
    },
    {
      type: "steps",
      title: "Organizasyon basamakları",
      items: ["Birey", "Popülasyon: aynı tür", "Komünite: farklı türler", "Ekosistem: komünite + cansız çevre", "Biyosfer"],
      say: "Aynı alanda yaşayan aynı türün bireyleri popülasyonu oluşturur. Farklı türlerin popülasyonları bir araya gelince komünite oluşur. Komünite; ışık, su ve toprak gibi cansız etmenlerle birlikte ekosistemi meydana getirir. Dünyadaki bütün ekosistemler biyosferi oluşturur."
    },
    {
      type: "bullets",
      title: "Canlı bileşenler",
      items: ["Üretici: fotosentez, kemosentez", "Tüketici: otçul, etçil, hepçil", "Ayrıştırıcı: bakteri ve mantar", "Ayrıştırıcılar madde döngüsünü tamamlar"],
      say: "Üreticiler ışık ya da kimyasal enerjiyle besin üretir. Tüketiciler bu besini hazır alır. Bakteri ve mantarlardan oluşan ayrıştırıcılar ise ölü canlıları ve atıkları inorganik maddelere dönüştürür. Onlar olmasaydı mineraller toprağa geri dönmezdi."
    },
    {
      type: "formula",
      title: "Enerji aktarımı",
      formula: "Sonraki basamak ≈ önceki basamağın %10'u",
      note: "100.000 → 10.000 → 1.000 → 100 kJ",
      say: "Her beslenme basamağında enerjinin büyük kısmı solunumla ısı olarak kaybolur. Bir sonraki basamağa ortalama yüzde on aktarılır. Üreticide yüz bin kilojul varsa üçüncül tüketiciye yalnızca yüz kilojul ulaşır. Bu yüzden besin zincirleri kısa olur."
    },
    {
      type: "compare",
      title: "Piramitler",
      left: { label: "Enerji piramidi", items: ["Her zaman düzgün", "Ters dönmez"] },
      right: { label: "Sayı piramidi", items: ["Ters olabilir", "Bir ağaç, binlerce tırtıl"] },
      say: "Enerji her basamakta azaldığı için enerji piramidi asla ters dönmez. Sayı piramidi ise ters olabilir. Tek bir ağaçta binlerce tırtıl beslenebilir; bu durumda üretici sayısı tüketici sayısından azdır."
    },
    {
      type: "steps",
      title: "Azot döngüsü",
      items: ["Azot bağlama: N₂ → amonyak", "Amonyaklaşma: ölü madde → amonyak", "Nitrifikasyon: amonyak → nitrat", "Denitrifikasyon: nitrat → N₂"],
      say: "Havadaki azotu bitkiler doğrudan kullanamaz. Önce bakteriler ve şimşekler azotu bağlar. Ayrıştırıcılar ölü maddelerden amonyak açığa çıkarır. Nitrifikasyon bakterileri amonyağı bitkilerin kullandığı nitrata çevirir. Denitrifikasyon bakterileri ise nitratı yeniden azot gazına dönüştürür."
    },
    {
      type: "bullets",
      title: "Karbon döngüsü",
      items: ["Fotosentez CO₂'yi bağlar", "Solunum ve ayrışma CO₂ verir", "Yanma ve fosil yakıtlar CO₂'yi artırır", "Okyanuslar CO₂ çözer"],
      say: "Bitkiler fotosentezle havadaki karbondioksiti besine bağlar. Canlıların solunumu ve ayrıştırıcıların faaliyeti karbonu yeniden havaya verir. Fosil yakıtların yakılması ise milyonlarca yıl depolanmış karbonu kısa sürede atmosfere salar."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Enerji tek yönlü, madde döngüsel", "Her basamakta ≈ %10 enerji", "Enerji piramidi ters dönmez", "Nitrifikasyon nitrat üretir"],
      say: "Özetleyelim. Enerji tek yönlü akar, madde döngüseldir. Her basamakta enerjinin yaklaşık yüzde onu aktarılır. Enerji piramidi ters dönmez. Azot döngüsünde bakteriler kilit rol oynar. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "bio-u7",
  id: "bio-cevre-sorunlari",
  title: "Güncel Çevre Sorunları ve Sürdürülebilirlik",
  minutes: 35,
  level: 1,
  freq: 2,
  summary: "Küresel iklim değişikliğini, hava, su ve toprak kirliliğini, ötrofikasyonu, biyolojik birikimi, biyoçeşitlilik kaybını ve sürdürülebilir çözümleri haber ve veri bağlamında yorumlamayı öğreneceksin.",
  goals: [
    "Sera etkisi ile ozon tabakasının incelmesini neden ve sonuçları bakımından ayırt eder.",
    "Ötrofikasyonun aşamalarını sıralar ve madde döngüleriyle ilişkilendirir.",
    "Biyolojik birikimi bir besin zinciri üzerindeki verilerle yorumlar.",
    "Çevre sorunlarına yönelik sürdürülebilir çözümler önerir."
  ],
  sections: [
    {
      h: "İklim değişikliği ve sera etkisi",
      body: "Atmosferdeki karbondioksit, metan, su buharı ve diazot monoksit gibi **sera gazları**, yeryüzünden yayılan ısının bir kısmını tutar. Bu doğal **sera etkisi** olmasaydı Dünya'nın ortalama sıcaklığı yaklaşık −18 °C olurdu. Sorun, fosil yakıt kullanımı, ormansızlaşma ve hayvancılık gibi insan etkinlikleriyle sera gazlarının hızla artması ve sera etkisinin güçlenmesidir.\n\nKüresel ısınmanın sonuçları arasında buzulların erimesi ve deniz seviyesinin yükselmesi, kuraklık, sel ve sıcak hava dalgası gibi aşırı hava olaylarının sıklaşması, türlerin yaşam alanlarının değişmesi ve tarımsal verimin etkilenmesi sayılabilir. Okyanusların daha fazla CO₂ çözmesi ise suyu asitleştirerek mercanlara ve kabuklu canlılara zarar verir."
    },
    {
      h: "Hava, su ve toprak kirliliği",
      body: "- **Hava kirliliği ve asit yağmurları:** Fosil yakıtların yanmasıyla açığa çıkan kükürt dioksit ve azot oksitler, su buharıyla birleşerek asit yağmurlarına yol açar. Asit yağmurları ormanlara, göllerdeki canlılara ve tarihî yapılara zarar verir.\n- **Ozon tabakasının incelmesi:** Stratosferdeki ozon, Güneş'in zararlı morötesi (UV) ışınlarını süzer. Eskiden soğutucularda ve spreylerde kullanılan kloroflorokarbonlar (CFC) ozonu parçalar; UV artışı cilt kanseri ve göz hastalıkları riskini artırır. 1987'de imzalanan Montreal Protokolü ile CFC kullanımı sınırlandırılmıştır.\n- **Su kirliliği ve ötrofikasyon:** Tarımda aşırı kullanılan gübreler ve evsel atık sulardaki azot ve fosfor, göl ve denizlerde alglerin aşırı çoğalmasına neden olur. Ölen algleri ayrıştıran bakteriler sudaki oksijeni tüketir ve balık ölümleri görülür. 2021'de Marmara Denizi'nde yaşanan müsilaj (deniz salyası) olayında kirlilik ile deniz suyu sıcaklığındaki artış birlikte etkili olmuştur.\n- **Toprak kirliliği ve erozyon:** Aşırı tarım ilacı, ağır metaller ve katı atıklar toprağı kirletir. Bitki örtüsünün yok edilmesi verimli toprağın rüzgâr ve suyla taşınmasına, yani erozyona yol açar."
    },
    {
      h: "Biyolojik birikim ve biyoçeşitlilik kaybı",
      body: "Kolay parçalanmayan DDT gibi tarım ilaçları ve cıva, kurşun gibi ağır metaller canlıların vücudundan atılamaz ve dokularda birikir. Besin zincirinde üst basamaklara çıkıldıkça her canlı alt basamaktaki çok sayıda canlıyı tükettiği için bu maddelerin derişimi artar; buna **biyolojik birikim** denir. En yüksek derişim, zincirin en üstündeki tüketicilerde görülür. DDT'nin yırtıcı kuşların yumurta kabuklarını incelterek nüfuslarını azalttığı bilinmektedir.\n\nBiyoçeşitlilik kaybının başlıca nedenleri yaşam alanlarının tahribi ve parçalanması, aşırı avlanma, kirlilik, iklim değişikliği ve **istilacı (yabancı) türlerdir**. Süveyş Kanalı yoluyla Akdeniz'e geçen aslan balığı, kıyılarımızda yerli türler üzerinde baskı oluşturan istilacı türlere bir örnektir."
    },
    {
      h: "Sürdürülebilirlik",
      body: "**Sürdürülebilir kalkınma**, bugünün ihtiyaçlarını karşılarken gelecek kuşakların kendi ihtiyaçlarını karşılama olanağını tehlikeye atmamaktır. Bireyler, toplumlar ve devletler için bazı çözümler şunlardır:\n\n- Güneş, rüzgâr ve jeotermal gibi **yenilenebilir enerji** kaynaklarına geçmek\n- Atığı kaynağında azaltmak, ayrıştırmak ve **geri dönüştürmek** (sıfır atık)\n- Toplu taşıma, bisiklet ve enerji verimliliğiyle **karbon ayak izini** küçültmek\n- Damla sulama ve bilinçli tüketimle **su ayak izini** azaltmak\n- Ağaçlandırma yapmak; millî park ve sulak alan gibi koruma alanlarını genişletmek\n- Gen bankalarında yerel tohumları korumak\n\n> TYT'de nasıl sorulur? Bir gazete haberi, grafik ya da tablo verilir; sorunun nedenini, hangi döngüyü etkilediğini ya da önerilen çözümün hangi soruna yönelik olduğunu belirlemen istenir."
    }
  ],
  keyPoints: [
    "Sera etkisi doğaldır; sorun, insan kaynaklı sera gazı artışıyla güçlenmesidir.",
    "Başlıca sera gazları: CO₂, metan, su buharı, diazot monoksit.",
    "Kükürt dioksit ve azot oksitler asit yağmurlarına yol açar.",
    "CFC'ler ozon tabakasını inceltir; yeryüzüne ulaşan UV ışınları artar.",
    "Ötrofikasyon: azot ve fosfor artışı → alg patlaması → oksijen azalması → balık ölümü.",
    "Biyolojik birikimde parçalanmayan maddeler en çok üst basamaktaki tüketicilerde birikir.",
    "Yaşam alanı kaybı, aşırı avlanma ve istilacı türler biyoçeşitliliği azaltır.",
    "Sürdürülebilirlik, gelecek kuşakların ihtiyaçlarını tehlikeye atmadan bugünü karşılamaktır."
  ],
  pitfalls: [
    "Ozon tabakasının incelmesini sera etkisinin nedeni sanmak; ikisi farklı sorunlardır.",
    "Sera etkisini tamamen zararlı sanmak; doğal sera etkisi yaşam için gereklidir.",
    "Biyolojik birikimin en çok üreticilerde olduğunu düşünmek.",
    "Ötrofikasyonda oksijeni yaşayan alglerin tükettiğini sanmak; asıl tüketim ölü algleri ayrıştıran bakterilerdendir.",
    "Asit yağmurlarının temel nedenini CO₂ sanmak; temel etkenler kükürt dioksit ve azot oksitlerdir."
  ],
  examples: [
    {
      q: "Bir gölde suyun cıva derişimi çok düşük ölçülüyor. Göldeki besin zinciri şöyledir: fitoplankton → zooplankton → küçük balık → büyük balık → balıkçıl kuşu. Cıva derişiminin en yüksek ve en düşük olması beklenen canlılar hangileridir? Nedenini açıklayınız.",
      a: "Cıva vücuttan kolayca atılamayan bir ağır metaldir; bu yüzden canlıların dokularında birikir.\n\nHer tüketici alt basamaktaki çok sayıda canlıyı yiyerek onların biriktirdiği cıvayı da alır. Bu nedenle derişim basamaktan basamağa artar.\n\n- En düşük: **fitoplankton** (üretici)\n- En yüksek: **balıkçıl kuşu** (zincirin en üstündeki tüketici)\n\nBu olaya **biyolojik birikim** denir; aynı gölden çok balık tüketen insanlar için de risk oluşturur."
    }
  ],
  quiz: [
    {
      q: "Bir gölün kenarındaki tarım alanlarında yoğun gübre kullanımı başladıktan sonra gölde sırasıyla şu değişiklikler gözleniyor: Suyun yüzeyinde yeşil bir alg tabakası oluşuyor, bir süre sonra derin kısımlarda oksijen miktarı azalıyor ve balık ölümleri başlıyor. Oksijen miktarındaki azalmanın temel nedeni aşağıdakilerden hangisidir?",
      choices: ["Alglerin fotosentez hızının artması", "Gübrelerin suyla tepkimeye girip oksijeni bağlaması", "Su sıcaklığının gübre nedeniyle düşmesi", "Ölen algleri ayrıştıran bakterilerin oksijeni tüketmesi", "Balıkların solunum hızının artması"],
      answer: 3,
      why: "Gübredeki azot ve fosfor alglerin aşırı çoğalmasına yol açar. Algler öldüğünde onları ayrıştıran bakteriler çoğalır ve solunumla sudaki oksijeni tüketir; bu olaya ötrofikasyon denir. Alglerin fotosentezi oksijen azaltmaz, artırır."
    },
    {
      q: "Aşağıdaki çevre sorunu – temel neden eşleştirmelerinden hangisi doğrudur?",
      choices: ["Ozon tabakasının incelmesi – kloroflorokarbonlar (CFC)", "Asit yağmurları – oksijen gazı", "Ötrofikasyon – suda azot ve fosfor miktarının azalması", "Küresel ısınma – ozon tabakasının kalınlaşması", "Biyolojik birikim – kolay parçalanan organik maddeler"],
      answer: 0,
      why: "CFC'ler stratosferdeki ozonu parçalar. Asit yağmurlarının nedeni kükürt dioksit ve azot oksitlerdir; ötrofikasyon azot ve fosforun artmasıyla olur; küresel ısınma sera gazlarının artmasından kaynaklanır; biyolojik birikimi kolay parçalanmayan maddeler yapar."
    },
    {
      q: "Bir araştırmada bir göldeki dört canlının dokularındaki DDT derişimi (ppm) ölçülüyor:\n\n| Canlı | DDT (ppm) |\n| --- | --- |\n| K | 0,04 |\n| L | 25 |\n| M | 0,5 |\n| N | 2 |\n\nBu canlılar aynı besin zincirinin halkaları olduğuna göre besin zincirinin doğru sıralaması hangisidir?",
      choices: ["K → L → M → N", "L → N → M → K", "M → K → N → L", "K → N → M → L", "K → M → N → L"],
      answer: 4,
      why: "Biyolojik birikimde derişim üst basamaklara doğru artar. DDT derişimi küçükten büyüğe K (0,04) < M (0,5) < N (2) < L (25) olduğundan zincir K → M → N → L şeklindedir; K üretici, L en üst tüketicidir."
    },
    {
      q: "Aşağıdakilerden hangisi karbon ayak izini azaltmaya yönelik bir davranış değildir?",
      choices: ["İşe toplu taşıma ya da bisikletle gitmek", "Evde enerji verimli aydınlatma kullanmak", "Kısa mesafeli yolculuklarda tek kişilik araç kullanımını artırmak", "Yerel ve mevsiminde üretilmiş ürünleri tercih etmek", "Çatıya güneş paneli kurmak"],
      answer: 2,
      why: "Tek kişilik araç kullanımını artırmak daha çok fosil yakıt yakılmasına ve CO₂ salımına yol açar; karbon ayak izini büyütür. Diğer davranışlar enerji tüketimini ya da fosil yakıt kullanımını azaltır."
    },
    {
      q: "Küresel iklim değişikliğiyle ilgili,\n\nI. Sera etkisi tamamen insan etkinliklerinden kaynaklanan bir olaydır.\nII. Ozon tabakasındaki incelme, sera etkisinin temel nedenidir.\nIII. Ormansızlaşma, atmosferdeki CO₂ miktarının artmasına katkı yapar.\n\nifadelerinden hangileri doğrudur?",
      choices: ["Yalnız I", "Yalnız III", "I ve II", "I ve III", "II ve III"],
      answer: 1,
      why: "Sera etkisi doğal bir olaydır; insan etkinlikleri yalnızca onu güçlendirir. Ozon incelmesi ise ayrı bir sorundur ve morötesi ışınların artmasına yol açar. Ormanlar fotosentezle CO₂ bağladığı için ormansızlaşma atmosferdeki CO₂'yi artırır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Güncel Çevre Sorunları",
      subtitle: "Sorunlar, nedenler ve çözümler",
      say: "Merhaba! Bu derste küresel iklim değişikliğinden ötrofikasyona, biyolojik birikimden biyoçeşitlilik kaybına kadar güncel çevre sorunlarını ve sürdürülebilir çözümleri öğreneceğiz. TYT'de bu konular çoğunlukla bir haber ya da grafikle sorulur."
    },
    {
      type: "bullets",
      title: "Sera etkisi",
      items: ["Sera gazları ısının bir kısmını tutar", "Doğal sera etkisi yaşam için gerekli", "Fosil yakıt ve ormansızlaşma artırır", "Sonuç: küresel ısınma, buzul erimesi"],
      say: "Karbondioksit, metan ve su buharı gibi gazlar yeryüzünden yayılan ısının bir kısmını tutar. Bu doğal sera etkisi olmasaydı Dünya buz gibi olurdu. Sorun, fosil yakıtlar ve ormansızlaşmayla bu gazların hızla artması ve iklimin ısınmasıdır."
    },
    {
      type: "compare",
      title: "Karıştırılan iki sorun",
      left: { label: "Ozon incelmesi", items: ["Nedeni CFC gazları", "Morötesi ışınlar artar", "Cilt kanseri riski"] },
      right: { label: "Küresel ısınma", items: ["Nedeni sera gazları", "Ortalama sıcaklık artar", "Buzul erimesi, kuraklık"] },
      say: "Ozon tabakasının incelmesi ile küresel ısınma sık karıştırılır. Ozonu inceltenler, eskiden soğutucularda ve spreylerde kullanılan kloroflorokarbonlardır; sonuçta yeryüzüne ulaşan morötesi ışınlar artar. Küresel ısınmanın nedeni ise sera gazlarındaki artıştır."
    },
    {
      type: "steps",
      title: "Ötrofikasyon",
      items: ["Gübre ve atık suyla azot ve fosfor artar", "Algler aşırı çoğalır", "Ölen algleri bakteriler ayrıştırır", "Sudaki oksijen azalır", "Balık ölümleri başlar"],
      say: "Tarlalardan ve evlerden gelen azot ve fosfor gölde algleri aşırı çoğaltır. Algler ölünce onları ayrıştıran bakteriler sudaki oksijeni tüketir. Oksijen azalınca balıklar ölür. Marmara Denizi'ndeki müsilaj olayında da kirlilik ve ısınma birlikte etkili olmuştur."
    },
    {
      type: "example",
      title: "Biyolojik birikim",
      q: "Fitoplankton → zooplankton → balık → balıkçıl kuşu. Cıva en çok nerede birikir?",
      a: "En üst basamakta: balıkçıl kuşu",
      say: "Cıva ve DDT gibi maddeler vücuttan atılamaz. Her tüketici alt basamaktan çok sayıda canlı yediği için bu maddeler basamak basamak yoğunlaşır. En yüksek derişim zincirin en üstündeki balıkçıl kuşunda görülür."
    },
    {
      type: "bullets",
      title: "Sürdürülebilir çözümler",
      items: ["Yenilenebilir enerji", "Azalt, ayrıştır, geri dönüştür", "Toplu taşıma ve bisiklet", "Damla sulama, bilinçli tüketim", "Koruma alanları ve ağaçlandırma"],
      say: "Sürdürülebilirlik, bugünün ihtiyaçlarını gelecek kuşakların hakkını yemeden karşılamaktır. Güneş ve rüzgâr gibi yenilenebilir enerjiye geçmek, atıkları ayrıştırıp geri dönüştürmek, toplu taşımayı tercih etmek ve suyu bilinçli kullanmak bunun için atabileceğimiz adımlardır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Doğal sera etkisi gerekli, artışı sorun", "Ozon incelmesi ile küresel ısınma farklıdır", "Ötrofikasyonda oksijeni bakteriler tüketir", "Birikim en çok üst basamakta"],
      say: "Özetleyelim. Sera etkisi doğaldır ama insan kaynaklı artışı iklimi değiştiriyor. Ozon incelmesi ile küresel ısınma farklı sorunlardır. Ötrofikasyonda oksijeni bakteriler tüketir. Biyolojik birikim en çok üst basamakta görülür. Şimdi mini testle kendini dene!"
    }
  ]
});
