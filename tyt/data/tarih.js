/*
 * Tarih — TYT konu içerikleri (Maarif Modeli uyumlu)
 * Ünite adları tymm.meb.gov.tr'de görülen Tarih 9, 10 ve 11. sınıf ile
 * T.C. İnkılap Tarihi ve Atatürkçülük 12. sınıf ünite adlarıdır.
 */

TYT.unit({
  subject: "tarih",
  id: "tar-u1",
  order: 100,
  title: "Geçmişin İnşa Sürecinde Tarih",
  grade: 9,
  maarif: "Tarih 9. sınıf, 1. ünite: Geçmişin İnşa Sürecinde Tarih"
});

TYT.topic({
  unit: "tar-u1",
  id: "tar-tarih-bilimi-zaman",
  title: "Tarih Bilimi ve Zaman",
  minutes: 40,
  level: 1,
  freq: 3,
  summary: "Tarih biliminin konusunu ve yöntemini, kaynak türlerini, yardımcı bilimleri, takvimleri, yüzyıl hesabını ve tarihin çağlara ayrılmasını öğreneceksin.",
  goals: [
    "Tarih biliminin konusunu ve yöntemini diğer bilimlerle karşılaştırır.",
    "Tarihsel kaynakları birinci el–ikinci el ve yazılı–sözlü–maddi olarak sınıflandırır.",
    "Bir buluntuyu incelemek için hangi yardımcı bilimden yararlanılacağını belirler.",
    "Takvimleri ve yüzyıl hesabını kullanarak olayları kronolojik sıraya koyar.",
    "Tarihin çağlara ayrılmasının ölçütlerini ve sınırlılıklarını yorumlar."
  ],
  sections: [
    {
      h: "Tarih nedir?",
      body: "Tarih; insan topluluklarının geçmişteki siyasi, sosyal, ekonomik ve kültürel faaliyetlerini **yer ve zaman göstererek**, **neden–sonuç ilişkisi** içinde ve **kaynaklara dayanarak** inceleyen bilimdir. Konusu doğa olayları değil insandır; bir deprem, ancak insan topluluklarını etkilediği ölçüde tarihin konusu olur.\n\n- Olaylar bir kez yaşanır, aynen tekrarlanmaz; bu yüzden **deney ve gözlem yapılamaz**.\n- Tarihçi tarafsız olmalı, geçmişi **bugünün değer yargılarıyla** yargılamamalıdır.\n- Tarihsel bilgi kesin değildir; **yeni bir belge** bulunursa bilgi değişebilir.\n\n**Olgu** kanıtlanabilen bilgidir: “Malazgirt Savaşı 1071'de yapıldı.” **Yorum** ise kişisel değerlendirmedir: “Malazgirt, Türk tarihinin en önemli savaşıdır.” ÖSYM bu ayrımı çok sever; “en önemli, en büyük, olumlu, başarılı” gibi ifadeler genellikle yoruma işaret eder."
    },
    {
      h: "Tarihçinin yöntemi",
      body: "Tarihçi bir konuyu şu aşamalarla çalışır:\n\n1. **Tarama:** Konuyla ilgili kaynaklar bulunur.\n2. **Tasnif:** Kaynaklar konu, tür ve dönemlerine göre sınıflandırılır.\n3. **Tahlil:** Kaynaklar ayrıntılı olarak çözümlenir.\n4. **Tenkit:** Kaynağın gerçekliği ve güvenilirliği sorgulanır; sahte belge, abartı ve taraflılık ayıklanır.\n5. **Terkip:** Bilgiler birleştirilip yorumlanarak yazıya dökülür.\n\n> Dijital çağ notu: Dijital arşivler kaynağa ulaşmayı kolaylaştırdı; ancak internetteki bir görselin ya da metnin kimin tarafından, ne zaman üretildiğini sorgulamak (dijital kaynak eleştirisi) artık her zamankinden önemli."
    },
    {
      h: "Kaynaklar ve yardımcı bilimler",
      body: "Olayın yaşandığı döneme ait kaynaklar **birinci el (ana) kaynaktır**: kitabe, ferman, antlaşma metni, dönemin gazetesi, tanığın hatıratı, arkeolojik buluntu. Bunlardan yararlanılarak sonradan yazılan araştırma kitabı, ansiklopedi ve ders kitabı **ikinci el** kaynaktır. Biçimine göre kaynaklar **yazılı** (yazıt, ferman), **sözlü** (destan, efsane, atasözü) ve **maddi–görsel** (para, silah, yapı kalıntısı, fotoğraf) olarak ayrılır.\n\n| Bilim | İnceler |\n| --- | --- |\n| Arkeoloji | Kazılarla çıkarılan kalıntılar |\n| Paleografya | Eski yazılar ve el yazmaları |\n| Epigrafya | Taş, metal gibi sert maddeler üzerindeki yazılar |\n| Diplomatik | Ferman, berat, antlaşma gibi resmî belgeler |\n| Nümismatik | Paralar ve madalyalar |\n| Heraldik | Arma, bayrak ve nişanlar |\n| Kronoloji | Takvimler ve zaman ölçüleri |\n| Etnografya | Toplulukların gelenek ve görenekleri |\n\nAntropoloji insanın fiziki ve kültürel özelliklerini, filoloji ise dilleri inceler."
    },
    {
      h: "Takvimler",
      body: "- **On İki Hayvanlı Türk Takvimi:** Güneş yılı esaslıdır; on iki yıllık devirde her yıl bir hayvan adı taşır. Orta Asya Türkleri kullanmış, Kök Türk yazıtlarında da tarihler bu takvimle verilmiştir.\n- **Hicri takvim:** Ay yılı (354 gün) esaslıdır, başlangıcı 622'deki Hicret'tir; Hz. Ömer döneminde kabul edilmiştir. Güneş yılından her yıl yaklaşık 11 gün kısadır.\n- **Celali takvimi:** Büyük Selçuklu Sultanı Melikşah döneminde Ömer Hayyam başkanlığındaki heyetin hazırladığı (1079) güneş yılı esaslı takvimdir.\n- **Rumi takvim:** Güneş yılı esaslıdır ama başlangıcı Hicret'tir. Osmanlı'da 1840'tan itibaren mali ve resmî işlerde kullanıldı. Mart–aralık arası için Miladi yıl = Rumi yıl + 584 (TBMM'nin açılışı: 23 Nisan 1336 = 1920).\n- **Miladi takvim:** Hz. İsa'nın doğumunu başlangıç kabul eder. Türkiye'de 26 Aralık 1925 tarihli kanunla 1 Ocak 1926'dan itibaren kullanılmaktadır."
    },
    {
      h: "Yüzyıl hesabı ve çağlar",
      body: "Bir yılın yüzyılını bulmak için son iki basamağı silip kalan sayıya 1 eklersin: 1071 → XI. yüzyıl, 1453 → XV. yüzyıl. Son iki basamağı 00 olan yıl önceki yüzyılın son yılıdır: 1900 → XIX. yüzyıl. Çeyrekler 1–25, 26–50, 51–75, 76–100 aralıklarıdır; 1453 XV. yüzyılın **üçüncü çeyreği** ve ikinci yarısıdır. MÖ yıllarda sayı geriye doğru küçülür: MÖ 1250'den MÖ 1240'a 10 yıl geçer.\n\n| Çağ | Aralık | Başlatan olay |\n| --- | --- | --- |\n| İlk Çağ | MÖ 3200 – 375 | Yazının bulunuşu |\n| Orta Çağ | 375 – 1453 | Kavimler Göçü |\n| Yeni Çağ | 1453 – 1789 | İstanbul'un fethi |\n| Yakın Çağ | 1789 – günümüz | Fransız İhtilali |\n\nYazıdan önceki dönem **tarih öncesi** devirlerdir (Taş ve Maden devirleri). Neolitik dönemde yerleşik hayata ve tarıma geçilmiş; Çatalhöyük ve Çayönü bu dönemin yerleşmeleridir. Bu çağ ayrımı **Avrupa merkezlidir**, evrensel değildir: 1453 Çin ya da Amerika için bir dönüm noktası değildir."
    }
  ],
  keyPoints: [
    "Tarih; yer ve zaman belirterek, neden–sonuç ilişkisiyle, kaynaklara dayanarak insanın geçmişini inceler.",
    "Tarihte deney–gözlem yapılamaz; yeni belgeyle bilgi değişebilir.",
    "Yöntem sırası: tarama, tasnif, tahlil, tenkit, terkip.",
    "Birinci el kaynak döneme aittir; ikinci el kaynak sonradan yazılır.",
    "Epigrafya yazıt, nümismatik para, diplomatik resmî belge, paleografya eski yazı inceler.",
    "Hicri takvim ay yılı esaslıdır (622); Celali takvimi Melikşah döneminde hazırlandı (1079).",
    "Miladi takvim Türkiye'de 1 Ocak 1926'dan beri kullanılıyor; Rumi yıl + 584 ≈ Miladi yıl.",
    "Çağ sınırları: yazı, 375, 1453, 1789; bu ayrım Avrupa merkezlidir."
  ],
  pitfalls: [
    "Kaynağın birinci el olmasını türüne bağlamak: belirleyici olan, kaynağın olayın dönemine ait olmasıdır.",
    "Epigrafya ile paleografyayı karıştırmak: sert madde üzerindeki yazı epigrafyanın, el yazması paleografyanın konusudur.",
    "Sonu 00 olan yılları yeni yüzyıla saymak: 1800, XVIII. yüzyılın son yılıdır.",
    "“En önemli, en parlak” gibi değerlendirme içeren cümleleri olgu sanmak."
  ],
  examples: [
    {
      q: "1071, 1453 ve 1923 yıllarının hangi yüzyıl ve çeyreğe ait olduğunu bulunuz.",
      a: "1071: Son iki basamağı sil, 10 kalır; 10 + 1 = XI. yüzyıl. 71, 51–75 aralığında olduğu için üçüncü çeyrek.\n\n1453: 14 + 1 = XV. yüzyıl. 53 yine 51–75 aralığında: üçüncü çeyrek, ikinci yarı.\n\n1923: 19 + 1 = XX. yüzyıl. 23, 1–25 aralığında: birinci çeyrek, ilk yarı."
    },
    {
      q: "Kök Türk dönemini araştıran bir öğrencinin elinde Orhun Yazıtları, 2015'te yazılmış bir Kök Türk tarihi kitabı ve bir ansiklopedi maddesi vardır. Bu kaynakları sınıflandırınız.",
      a: "Orhun Yazıtları Kök Türk döneminde dikildiği için **birinci el** ve **yazılı** kaynaktır; taş üzerine yazıldığı için epigrafyanın konusudur.\n\n2015 tarihli kitap ve ansiklopedi maddesi olaydan çok sonra, başka kaynaklardan yararlanılarak yazıldığı için **ikinci el** kaynaktır."
    }
  ],
  quiz: [
    {
      q: "Bir öğrenci, Çanakkale'de savaşmış bir askerin ailesine yazdığı mektupları bir müzenin dijital arşivinde buluyor. Mektupların gerçekten o askere ait olup olmadığını, tarihlerini ve içerdikleri bilgilerin dönemin diğer belgeleriyle uyumunu sorguluyor. Öğrencinin bu çalışması tarih yönteminin hangi aşamasıdır?",
      choices: ["Tarama", "Tasnif", "Tenkit", "Terkip", "Tahlil"],
      answer: 2,
      why: "Kaynağın gerçekliğini ve güvenilirliğini sorgulamak tenkit (eleştiri) aşamasıdır. Tarama kaynak bulmak, tasnif sınıflandırmak, terkip bilgileri birleştirip yazmaktır."
    },
    {
      q: "Aşağıdakilerden hangisi olgu değil, yorum niteliğindedir?",
      choices: ["Osmanlı Devleti en parlak dönemini Kanuni Sultan Süleyman zamanında yaşamıştır.", "İstanbul 1453'te II. Mehmet tarafından fethedilmiştir.", "Malazgirt Savaşı 1071 yılında yapılmıştır.", "Lozan Barış Antlaşması 24 Temmuz 1923'te imzalanmıştır.", "Mohaç Savaşı 1526'da Osmanlılar ile Macarlar arasında yapılmıştır."],
      answer: 0,
      why: "“En parlak dönem” kişisel bir değerlendirmedir ve kanıtlanamaz; diğer seçenekler belgelerle doğrulanabilen olgulardır."
    },
    {
      q: "Bir arkeolojik kazıda üzerinde hükümdar adı bulunan gümüş sikkeler ve bir yapının girişine ait yazıtlı bir taş bulunmuştur. Bu buluntuları incelemek için öncelikle hangi yardımcı bilimlerden yararlanılır?",
      choices: ["Heraldik – Diplomatik", "Kronoloji – Etnografya", "Paleografya – Antropoloji", "Filoloji – Heraldik", "Nümismatik – Epigrafya"],
      answer: 4,
      why: "Paraları nümismatik, taş gibi sert maddeler üzerindeki yazıları epigrafya inceler. Diplomatik resmî belgeleri, heraldik arma ve bayrakları inceler."
    },
    {
      q: "TBMM, Rumi takvime göre 23 Nisan 1336'da, Miladi takvime göre 23 Nisan 1920'de açılmıştır. Buna göre Rumi takvimle Kasım 1338'de gerçekleşen bir olay Miladi takvimle hangi yılda olmuştur?",
      choices: ["1921", "1922", "1923", "1920", "1924"],
      answer: 1,
      why: "Mart–aralık arasındaki tarihlerde fark 1920 − 1336 = 584'tür. 1338 + 584 = 1922. (Saltanat 1 Kasım 1922'de kaldırılmıştır.)"
    },
    {
      q: "Aşağıdaki olaylardan hangisi XV. yüzyılın ikinci yarısında gerçekleşmiştir?",
      choices: ["Ankara Savaşı (1402)", "Varna Savaşı (1444)", "Malazgirt Savaşı (1071)", "Otlukbeli Savaşı (1473)", "Mohaç Savaşı (1526)"],
      answer: 3,
      why: "XV. yüzyıl 1401–1500 arasıdır; ikinci yarısı 1451–1500'dür. 1473 bu aralıktadır. 1402 ve 1444 ilk yarıda, 1071 XI. yüzyılda, 1526 XVI. yüzyıldadır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Tarih Bilimi ve Zaman",
      subtitle: "Geçmişi nasıl biliyoruz?",
      say: "Merhaba! Bu derste tarihin bir bilim olarak nasıl çalıştığını, tarihçinin hangi kaynaklara dayandığını ve zamanı nasıl ölçtüğümüzü öğreneceğiz. Takvimler ve yüzyıl hesabı TYT'de en sık karşına çıkacak kısımlar."
    },
    {
      type: "bullets",
      title: "Tarih biliminin özellikleri",
      items: ["Yer ve zaman belirtir", "Neden–sonuç ilişkisi kurar", "Deney ve gözlem yapılamaz", "Yeni belgeyle bilgi değişebilir"],
      say: "Tarih, insan topluluklarının geçmişini yer ve zaman belirterek, neden sonuç ilişkisi içinde inceler. Olaylar bir kez yaşandığı için deney yapamayız. Yeni bir belge bulunduğunda bildiklerimiz değişebilir, yani tarihsel bilgi kesin değildir."
    },
    {
      type: "steps",
      title: "Tarihçinin yöntemi",
      items: ["Tarama: kaynakları bul", "Tasnif: sınıflandır", "Tahlil: çözümle", "Tenkit: güvenilirliği sorgula", "Terkip: birleştir ve yaz"],
      say: "Tarihçi önce kaynakları tarar, sonra onları sınıflandırır ve ayrıntılı biçimde çözümler. Ardından en kritik adım gelir: tenkit, yani kaynağın gerçek ve güvenilir olup olmadığını sorgulamak. En sonunda bilgileri birleştirip yazıya döker."
    },
    {
      type: "compare",
      title: "Kaynak türleri",
      left: { label: "Birinci el", items: ["Olayın dönemine ait", "Kitabe, ferman, antlaşma", "Hatırat, dönemin gazetesi"] },
      right: { label: "İkinci el", items: ["Sonradan yazılmış", "Araştırma kitabı", "Ansiklopedi, ders kitabı"] },
      say: "Bir kaynağın birinci el olup olmadığını türü değil, dönemi belirler. Olayın yaşandığı zamana ait kitabe, ferman ya da hatırat birinci el kaynaktır. Bunlardan yararlanarak sonradan yazılan kitaplar ise ikinci el kaynaktır."
    },
    {
      type: "bullets",
      title: "Takvimler",
      items: ["On İki Hayvanlı: Türklerin güneş takvimi", "Hicri: ay yılı, başlangıç 622", "Celali: Melikşah dönemi, 1079", "Rumi: güneş yılı, başlangıç Hicret", "Miladi: Türkiye'de 1926'dan beri"],
      say: "Türkler Orta Asya'da On İki Hayvanlı Takvim'i kullandı. Hicri takvim ay yılına dayanır ve Hicret'le başlar. Celali takvimi Melikşah döneminde hazırlandı. Rumi takvim güneş yılını kullanır ama başlangıcı yine Hicret'tir. Miladi takvime ise bin dokuz yüz yirmi altı başında geçtik."
    },
    {
      type: "timeline",
      title: "Tarihin çağları",
      items: [
        { t: "MÖ 3200", d: "Yazının bulunuşu: İlk Çağ" },
        { t: "375", d: "Kavimler Göçü: Orta Çağ" },
        { t: "1453", d: "İstanbul'un fethi: Yeni Çağ" },
        { t: "1789", d: "Fransız İhtilali: Yakın Çağ" }
      ],
      say: "Yazının bulunuşuyla İlk Çağ başlar. Kavimler Göçü Orta Çağ'ı, İstanbul'un fethi Yeni Çağ'ı, Fransız İhtilali de Yakın Çağ'ı başlatır. Unutma, bu ayrım Avrupa merkezlidir ve her toplum için geçerli değildir."
    },
    {
      type: "example",
      title: "Yüzyıl hesabı",
      q: "1453 hangi yüzyılın hangi çeyreğidir?",
      a: "14 + 1 = XV. yüzyıl; 53 → üçüncü çeyrek",
      say: "Son iki basamağı siliyoruz, on dört kalıyor. Bir ekleyince on beşinci yüzyıl. Elli üç, elli bir ile yetmiş beş arasında olduğu için üçüncü çeyrek. Sonu sıfır sıfır olan yıllar ise önceki yüzyılın son yılıdır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Olgu kanıtlanır, yorum değerlendirir", "Tarama, tasnif, tahlil, tenkit, terkip", "Nümismatik para, epigrafya yazıt", "Rumi yıl + 584 ≈ Miladi yıl"],
      say: "Özetleyelim: Olgu kanıtlanabilir, yorum kişisel değerlendirmedir. Tarihçinin yöntemi beş adımdır. Yardımcı bilimleri buluntunun türüne göre eşleştir. Rumi yıla beş yüz seksen dört ekleyerek Miladi yılı bulabilirsin. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "tarih",
  id: "tar-u2",
  order: 101,
  title: "Eski Çağ Medeniyetleri",
  grade: 9,
  maarif: "Tarih 9. sınıf, 2. ünite: Eski Çağ Medeniyetleri"
});

TYT.topic({
  unit: "tar-u2",
  id: "tar-ilk-cag-medeniyetleri",
  title: "İlk Çağ Medeniyetleri",
  minutes: 50,
  level: 2,
  freq: 2,
  summary: "Mezopotamya, Mısır, Anadolu, İran, Hint, Çin, Yunan ve Roma medeniyetlerinin yönetim, hukuk, bilim ve ekonomi alanındaki katkılarını karşılaştırmalı olarak öğreneceksin.",
  goals: [
    "İlk Çağ medeniyetlerinin coğrafya ile kültürel gelişmeleri arasındaki ilişkiyi açıklar.",
    "Hammurabi ve Hitit kanunlarını ceza anlayışı bakımından karşılaştırır.",
    "Anadolu medeniyetlerini merkezleri ve öne çıkan özellikleriyle eşleştirir.",
    "İlk Çağ medeniyetlerinin günümüze bıraktığı mirası örneklerle yorumlar."
  ],
  sections: [
    {
      h: "Mezopotamya: yazının doğduğu yer",
      body: "Dicle ile Fırat arasındaki verimli topraklar, doğal sınırları olmadığı için sık sık istilaya uğradı ve burada birçok medeniyet birbirini izledi.\n\n- **Sümerler:** Yaklaşık MÖ 3200'de **çivi yazısını** buldular; böylece tarih çağları başladı. Şehir devletleri hâlinde yaşadılar. Tapınak, gözlemevi ve ambar olarak kullanılan **zigguratları** yaptılar. **Ay yılı** esaslı takvimi ve **60 tabanlı** sayı sistemini geliştirdiler; bir saatin 60 dakika olması bu mirastır. Gılgamış Destanı da Sümerlere aittir.\n- **Akadlar:** Kral Sargon, Mezopotamya'da ilk merkezî imparatorluğu kurdu.\n- **Babil:** **Hammurabi Kanunları** (MÖ XVIII. yüzyıl) “göze göz, dişe diş” anlayışıyla **kısasa** dayanır; ceza, suçlunun ve mağdurun toplumsal sınıfına göre değişir.\n- **Asurlular:** Ticaretle öne çıktılar. Kültepe'de (Kaniş, Kayseri) kurdukları ticaret kolonileri sayesinde **Anadolu'ya yazı geldi ve Anadolu'da tarih çağları başladı.** Ninova'da büyük bir kütüphane oluşturdular."
    },
    {
      h: "Mısır: Nil'in armağanı",
      body: "Nil'in düzenli taşkınları Mısır'ın hem tarımını hem bilimini biçimlendirdi. Taşkınların zamanını hesaplamak için **güneş yılı (365 gün)** esaslı takvimi; taşkından sonra silinen tarla sınırlarını yeniden ölçmek için **geometriyi** geliştirdiler. Mumyacılık tıp ve anatomi bilgisini artırdı; piramitler ölümden sonra yaşam inancının ürünüdür.\n\nMısır'da **firavun** hem kral hem tanrı sayılırdı; yönetim **teokratikti**. Resim yazısı olan **hiyeroglif**, Rosetta Taşı sayesinde 1822'de Champollion tarafından çözüldü. Hititlerle Kadeş Savaşı'nın ardından imzalanan **Kadeş Antlaşması**, bilinen en eski yazılı antlaşmalardandır; bir nüshası İstanbul Arkeoloji Müzelerindedir."
    },
    {
      h: "Anadolu medeniyetleri",
      body: "| Medeniyet | Merkez | Akılda kalsın |\n| --- | --- | --- |\n| Hititler | Hattuşa (Boğazköy, Çorum) | Pankuş meclisi, Tavananna (kraliçe), tazminata dayalı kanunlar, anallar |\n| Frigler | Gordion (Polatlı) | Tarım önemli: sabanı kırana, öküz öldürene ağır ceza; Midas |\n| Lidyalılar | Sard (Salihli) | **İlk madeni para** (MÖ VII. yüzyıl), ticaret |\n| İyonyalılar | Batı Anadolu kıyıları | Şehir devletleri, koloniler, bilim ve felsefe (Thales, Herakleitos) |\n| Urartular | Tuşpa (Van) | Su kanalları, barajlar, madencilik, kaya mezarları |\n\nHititlerde **Pankuş** soylular meclisiydi ve kralın yetkilerini sınırlıyordu. Hitit kanunlarında cezalar çoğunlukla **tazminat (fidye)** esaslıydı; bu yönüyle Hammurabi'nin kısas anlayışından ayrılır. Hitit krallarının yıllık olaylarını anlattığı **anallar**, tarih yazıcılığının ilk örneklerindendir. Hititler, başka toplulukların tanrılarını da benimsedikleri için “bin tanrılı halk” olarak anılır."
    },
    {
      h: "İran, Hint ve Çin",
      body: "- **Persler:** Ülkeyi **satraplık** denilen eyaletlere bölüp merkeze bağlı valilerle yönettiler. Sard'dan başkent Sus'a uzanan **Kral Yolu** ve posta teşkilatı geniş ülkeyi birbirine bağladı. Dinleri, iyilik ile kötülüğün mücadelesine dayanan **Zerdüştlüktü**.\n- **Hint:** Toplum doğuştan belirlenen ve değiştirilemeyen **kast sistemine** ayrılmıştı. Budizm bu katı düzene tepki olarak doğdu. Sıfır ve bugün kullandığımız rakamların temeli Hindistan'da gelişti, Araplar aracılığıyla Avrupa'ya geçti.\n- **Çin:** **Kâğıt, pusula, barut ve matbaa** (kalıp baskı) Çin'in buluşlarıdır. İpek üretimi İpek Yolu'nun doğmasını sağladı. Konfüçyüsçülük aileye ve devlete bağlılığı öğütledi. Çin Seddi, kuzeyden gelen Hun akınlarına karşı yapıldı."
    },
    {
      h: "Yunan ve Roma",
      body: "Yunanlar **şehir devletleri (polis)** hâlinde yaşadı. Atina'da **demokrasi** gelişti; ancak yalnızca hür erkek vatandaşlar oy kullanabiliyor, kadınlar, köleler ve yabancılar yönetime katılamıyordu. Sparta ise askerî bir oligarşiydi. Sokrates, Platon ve Aristoteles felsefeyi sistemli hâle getirdi. Büyük İskender'in fetihleriyle Doğu ve Batı kültürlerinin kaynaştığı **Helenistik** dönem başladı.\n\nRoma krallıktan **cumhuriyete** (MÖ 509), ardından **imparatorluğa** (MÖ 27) geçti. Halkın görebileceği yere asılan **On İki Levha Kanunları**, birçok ülkenin medeni hukukuna kaynaklık eden **Roma hukukunun** temelidir. Roma, 395'te Doğu ve Batı olarak ikiye ayrıldı; Batı Roma 476'da, Doğu Roma (Bizans) 1453'te yıkıldı.\n\n> TYT'de nasıl sorulur? Kısa bir kaynak metin (kanun maddesi, yazıt) verilir; metnin hangi medeniyete ait olduğunu ya da o medeniyet hakkında hangi yargıya ulaşılabileceğini bulman istenir."
    }
  ],
  keyPoints: [
    "Sümerler: çivi yazısı (yaklaşık MÖ 3200), ziggurat, ay yılı takvimi, 60 tabanlı sayı sistemi.",
    "Hammurabi Kanunları kısasa, Hitit kanunları tazminata dayanır.",
    "Asurlu tüccarlar Kültepe (Kaniş) aracılığıyla Anadolu'ya yazıyı getirdi.",
    "Mısır: güneş yılı takvimi, geometri, hiyeroglif; firavun teokratik yöneticidir.",
    "Kadeş Antlaşması (Hitit–Mısır) bilinen en eski yazılı antlaşmalardandır.",
    "Lidya ilk madeni parayı kullandı; Urartular su kanalı ve barajlarıyla öne çıktı.",
    "Pers: satraplık ve Kral Yolu; Hint: kast sistemi ve sıfır; Çin: kâğıt, pusula, barut, matbaa.",
    "Atina demokrasisi sınırlıydı; Roma hukuku modern hukukun temelidir; Roma 395'te ikiye ayrıldı."
  ],
  pitfalls: [
    "Hitit kanunlarını kısas esaslı sanmak: kısas Hammurabi'ye, tazminat Hititlere özgüdür.",
    "Atina demokrasisini bugünkü genel oy hakkı gibi düşünmek: kadınlar, köleler ve yabancılar oy kullanamazdı.",
    "Takvimleri karıştırmak: Sümerler ay yılını, Mısırlılar güneş yılını esas aldı.",
    "Anadolu'da tarih çağlarını Hititlerle başlatmak: yazıyı Anadolu'ya Asurlu tüccarlar getirdi."
  ],
  examples: [
    {
      q: "Bir kanun metninde şu maddeler yer almaktadır: “Bir kimse hür bir adamın gözünü çıkarırsa onun da gözü çıkarılır. Bir kimse bir kölenin gözünü çıkarırsa kölenin değerinin yarısını öder.” Bu maddelerden hangi sonuçlara ulaşılabilir?",
      a: "1. Hür adama yapılan zarara aynı zararla karşılık verilmesi **kısas** anlayışını gösterir; bu, Babil'deki Hammurabi Kanunları'nın özelliğidir.\n\n2. Aynı suça, mağdurun hür ya da köle olmasına göre farklı ceza verilmesi toplumda **sınıf ayrımı** olduğunu ve herkesin kanun önünde eşit olmadığını gösterir.\n\n3. Kanunların yazılı olması, keyfî yargılamanın azaltılmak istendiğini düşündürür."
    }
  ],
  quiz: [
    {
      q: "Hitit kanunlarında yer alan bir madde: “Eğer bir kimse hür bir kişinin burnunu ısırıp koparırsa bir mina gümüş öder.” Bu madde, Hitit hukuku hakkında aşağıdaki yargılardan hangisini destekler?",
      choices: ["Cezalar kısas esasına dayanır.", "Suçlara genellikle maddi tazminat cezası verilir.", "Kanunlar yalnızca dinî kurallardan oluşur.", "Suçlunun ve mağdurun statüsü cezayı etkilemez.", "Kanunlar yalnızca köleler için düzenlenmiştir."],
      answer: 1,
      why: "Yaralamaya karşılık gümüş ödenmesi tazminat esaslı ceza anlayışını gösterir. Kısas Hammurabi'ye özgüdür; maddede “hür kişi” vurgusu statünün cezayı etkileyebileceğini düşündürür."
    },
    {
      q: "Aşağıdaki eşleştirmelerden hangisi yanlıştır?",
      choices: ["Lidyalılar – madeni para", "Urartular – su kanalları ve barajlar", "Frigler – Gordion", "Sümerler – güneş yılı takvimi", "Persler – satraplık sistemi"],
      answer: 3,
      why: "Sümerler ay yılı esaslı takvim kullandı; güneş yılı takvimi Mısırlılara aittir. Diğer eşleştirmeler doğrudur."
    },
    {
      q: "Bir medeniyette her yıl tekrarlanan nehir taşkınlarının zamanını önceden bilmek ve taşkından sonra silinen tarla sınırlarını yeniden belirlemek gerekiyordu. Bu ihtiyaçlar, söz konusu medeniyette aşağıdakilerden hangisinin gelişmesine doğrudan katkı sağlamıştır?",
      choices: ["Güneş yılı takvimi ve geometri", "Kast sistemi ve Budizm", "Çivi yazısı ve ziggurat", "Demokrasi ve felsefe", "Madeni para ve ticaret"],
      answer: 0,
      why: "Nil taşkınlarını hesaplama ihtiyacı Mısır'da güneş yılı takvimini, tarla sınırlarını ölçme ihtiyacı geometriyi geliştirmiştir."
    },
    {
      q: "Anadolu'da tarih çağlarının başlamasında aşağıdakilerden hangisi doğrudan etkili olmuştur?",
      choices: ["Lidyalıların madeni para kullanması", "Hititlerin Kadeş Antlaşması'nı imzalaması", "İyonyalıların koloniler kurması", "Friglerin Gordion'u merkez yapması", "Asurlu tüccarların Kültepe'de ticaret kolonileri kurması"],
      answer: 4,
      why: "Tarih çağları yazının kullanılmasıyla başlar. Yazıyı Anadolu'ya, Kültepe (Kaniş) merkezli ticaret kolonileri kuran Asurlu tüccarlar getirmiştir."
    },
    {
      q: "Bir medeniyette kanunlar on iki levhaya yazılarak halkın görebileceği bir yere asılmış; böylece kanunları yalnızca soyluların bilip yorumlamasının önüne geçilmiştir. Bu medeniyetin hukuk birikimi bugün birçok ülkenin medeni hukukuna kaynaklık etmektedir. Sözü edilen medeniyet aşağıdakilerden hangisidir?",
      choices: ["Sparta", "Pers", "Roma", "Mısır", "Babil"],
      answer: 2,
      why: "On İki Levha Kanunları Roma'ya aittir ve Roma hukuku modern medeni hukukun temel kaynaklarındandır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "İlk Çağ Medeniyetleri",
      subtitle: "Nehir kıyısından imparatorluklara",
      say: "Merhaba! Bu derste yazının bulunmasından Kavimler Göçü'ne kadar uzanan İlk Çağ'ın büyük medeniyetlerini tanıyacağız. Her medeniyetin bize bıraktığı mirası ve ÖSYM'nin sevdiği eşleştirmeleri birlikte göreceğiz."
    },
    {
      type: "timeline",
      title: "İlk Çağ'dan kesitler",
      items: [
        { t: "MÖ 3200", d: "Sümerler çivi yazısını buldu" },
        { t: "MÖ XVIII. yy", d: "Hammurabi Kanunları" },
        { t: "MÖ XIII. yy", d: "Kadeş Antlaşması" },
        { t: "MÖ VII. yy", d: "Lidya'da madeni para" },
        { t: "395", d: "Roma ikiye ayrıldı" }
      ],
      say: "Milattan önce üç bin iki yüz civarında Sümerler yazıyı buldu ve tarih çağları başladı. Ardından Hammurabi Kanunları, Hititlerle Mısır arasındaki Kadeş Antlaşması ve Lidya'da ilk madeni para geldi. Üç yüz doksan beşte ise Roma ikiye ayrıldı."
    },
    {
      type: "compare",
      title: "Mezopotamya ve Mısır",
      left: { label: "Mezopotamya", items: ["Çivi yazısı", "Ay yılı takvimi", "Ziggurat", "Hammurabi: kısas"] },
      right: { label: "Mısır", items: ["Hiyeroglif", "Güneş yılı takvimi", "Piramit ve mumya", "Firavun: tanrı-kral"] },
      say: "Mezopotamya'da çivi yazısı, ay yılı takvimi ve zigguratlar öne çıkar. Mısır'da ise hiyeroglif, güneş yılı takvimi ve piramitler vardır. Nil'in taşkınları Mısırlıları takvim ve geometri geliştirmeye yöneltmiştir."
    },
    {
      type: "bullets",
      title: "Anadolu medeniyetleri",
      items: ["Hitit: Pankuş, Tavananna, tazminat", "Frig: tarım, Gordion", "Lidya: ilk madeni para", "İyonya: bilim ve felsefe", "Urartu: kanal, baraj, kaya mezarı"],
      say: "Hititlerde Pankuş meclisi kralı denetler, kanunlar tazminata dayanır. Frigler tarıma önem verir, Lidyalılar ilk madeni parayı kullanır. İyonya bilim ve felsefenin, Urartular ise su kanalları ve barajların medeniyetidir."
    },
    {
      type: "bullets",
      title: "Doğu'nun mirası",
      items: ["Pers: satraplık, Kral Yolu", "Hint: kast sistemi, sıfır", "Çin: kâğıt, pusula, barut", "Çin Seddi: Hun akınlarına karşı"],
      say: "Persler ülkeyi satraplıklara ayırıp Kral Yolu ile birbirine bağladı. Hindistan'da kast sistemi vardı, sıfır ve bugünkü rakamların temeli de buradan geldi. Çin ise kâğıt, pusula ve barutu dünyaya kazandırdı."
    },
    {
      type: "compare",
      title: "Yunan ve Roma",
      left: { label: "Yunan", items: ["Şehir devletleri", "Atina demokrasisi, Sparta", "Felsefe ve olimpiyatlar"] },
      right: { label: "Roma", items: ["Cumhuriyetten imparatorluğa", "On İki Levha Kanunları", "395'te ikiye ayrıldı"] },
      say: "Yunanlar şehir devletleri hâlinde yaşadı; Atina demokrasiyi geliştirdi ama oy hakkı yalnızca hür erkek vatandaşlarındı. Roma ise cumhuriyetten imparatorluğa geçti ve bugün hâlâ kullandığımız hukuk ilkelerini bıraktı."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Hammurabi kısas, Hitit tazminat", "Sümer ay, Mısır güneş takvimi", "Kültepe: Anadolu'da tarih çağları", "Lidya para, Pers satraplık, Roma hukuk"],
      say: "Özetleyelim: Hammurabi kısası, Hititler tazminatı esas aldı. Sümerler ay yılını, Mısırlılar güneş yılını kullandı. Anadolu'ya yazıyı Asurlu tüccarlar getirdi. Lidya parayı, Persler satraplığı, Roma da hukuku miras bıraktı. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "tarih",
  id: "tar-u3",
  order: 102,
  title: "Orta Çağ Medeniyetleri",
  grade: 9,
  maarif: "Tarih 9. sınıf, 3. ünite: Orta Çağ Medeniyetleri"
});

TYT.topic({
  unit: "tar-u3",
  id: "tar-ilk-turk-devletleri",
  title: "İlk Türk Devletleri ve Kültürü",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Orta Asya'daki ilk Türk devletlerini (Asya Hun, Kök Türk, Uygur) ve kut, töre, kurultay, ordu, ekonomi, yazı ve inanç üzerinden İslamiyet öncesi Türk kültürünü öğreneceksin.",
  goals: [
    "Türk göçlerinin nedenlerini ve sonuçlarını açıklar.",
    "Asya Hun, Kök Türk ve Uygur devletlerini öne çıkan gelişmeleriyle karşılaştırır.",
    "Kut anlayışı ile taht kavgaları arasındaki neden–sonuç ilişkisini yorumlar.",
    "Orhun Yazıtları gibi birinci el kaynaklardan Türk devlet anlayışına dair çıkarım yapar."
  ],
  sections: [
    {
      h: "Orta Asya ve göçler",
      body: "Türklerin ana yurdu Orta Asya'dır. Bölge kabaca doğuda Kingan Dağları, batıda Hazar Denizi, kuzeyde Altay Dağları ve Sibirya, güneyde Hindikuş Dağları ve Tibet ile çevrilidir. Anav, Afanasyevo, Andronovo ve Karasuk bu bölgenin önemli kültür merkezleridir. Kurganlarda bulunan **Esik (Issık) kurganındaki Altın Elbiseli Adam** ve **Pazırık halısı** (bilinen en eski düğümlü halı) Türk sanatının erken örnekleridir.\n\nGöçlerin başlıca nedenleri iklim değişikliği ve kuraklık, nüfus artışı ve otlakların yetmemesi, salgın hastalıklar, Çin baskısı ve boylar arası mücadelelerdir. Göçler sonucunda Türk kültürü Asya, Avrupa ve Orta Doğu'ya yayıldı, yeni devletler kuruldu."
    },
    {
      h: "Asya Hun, Kök Türk ve Uygur",
      body: "- **Asya Hun Devleti:** Bilinen ilk teşkilatlı Türk devletidir; bilinen ilk hükümdarı Teoman'dır. **Mete Han** (MÖ 209–174) orduyu **onlu sisteme** göre düzenledi; MÖ 209 bugün Türk Kara Kuvvetlerinin kuruluş yılı kabul edilir. Mete, Türk boylarını tek bayrak altında topladı ve Çin'i vergiye bağladı. Çinliler Hun akınlarına karşı Çin Seddi'ni güçlendirdi.\n- **Kök Türkler (552–744):** Bumin Kağan, Avarlara karşı ayaklanarak devleti kurdu. **Türk adını devlet adı olarak kullanan ilk Türk devletidir.** Batıyı yöneten İstemi Yabgu, Sasanilerle birlikte Akhunları yıktı ve İpek Yolu için Bizans'la ilişki kurdu. Devlet 582'de doğu ve batı olarak ikiye ayrıldı; Doğu Kök Türkler 630'da Çin egemenliğine girdi. Kutluk (İlteriş) Kağan 682'de II. Kök Türk Devleti'ni kurdu. Bilge Kağan, Kül Tigin ve Vezir Tonyukuk adına **Orhun Yazıtları** dikildi.\n- **Uygurlar (744–840):** Bögü Kağan **Mani dinini** kabul etti (762). Bu dinin et yemeyi ve savaşmayı hoş görmemesi Uygurları **yerleşik hayata** yöneltti; tarım, mimari, kâğıt ve matbaa kullanımı gelişti. 840'ta Kırgızlar devleti yıktı."
    },
    {
      h: "Devlet yönetimi: kut, töre, kurultay",
      body: "- **Kut:** Yönetme yetkisinin Gök Tanrı tarafından hükümdar soyuna verildiğine inanılırdı. Kut hanedanın bütün erkek üyelerine geçtiği için ülke **hanedanın ortak malı** sayıldı; bu durum **taht kavgalarına** ve devletlerin kısa ömürlü olmasına yol açtı. Halkını aç ve yoksul bırakan kağanın kutunu kaybedeceğine inanılırdı.\n- **İkili teşkilat:** Ülkenin doğusunu kağan, batısını kağanın akrabası olan **yabgu** yönetirdi; doğu daha üstün sayılırdı.\n- **Töre:** Yazılı olmayan hukuk kurallarıdır. Adalet, eşitlik ve iyilik esaslıdır; **kağan da töreye uymak zorundadır.**\n- **Kurultay (toy):** Kağan başkanlığında hatun, beyler ve boy liderlerinin katıldığı meclistir. Danışma niteliğindedir; **son kararı kağan verir.**\n- **Hatun:** Kurultaya katılır, elçi kabul eder, devlet işlerinde söz sahibidir.\n\nToplum aile (oguş), sülale (urug), boy, budun ve devlet (il) şeklinde örgütlenmişti."
    },
    {
      h: "Ordu ve ekonomi",
      body: "Ordu atlı birliklerden oluşur ve onlu sisteme göre düzenlenirdi. Savaşabilecek her erkek asker sayıldığı için **ordu-millet** anlayışı vardı. Geri çekiliyormuş gibi yapıp düşmanı pusuya çeken ve kuşatan **Turan (hilal) taktiği** Türklerin en bilinen savaş yöntemidir.\n\nEkonominin temeli konar-göçer **hayvancılıktır**; uygun bölgelerde tarım yapılırdı. Demircilik gelişmişti; Ergenekon Destanı'ndaki demir dağı eritme motifi bunun izidir. Türkler, Çin'den Batı'ya uzanan **İpek Yolu**'nu denetlemeye çalıştı; bu yolun kontrolü Çin ile mücadelelerin temel nedenlerindendir."
    },
    {
      h: "İnanç, yazı ve sanat",
      body: "Türkler tek ve yaratıcı **Gök Tanrı**'ya inanırdı; atalar kültü ve yer-su inancı da vardı. Kamlar (şamanlar) dinî törenleri yönetirdi. Ölümden sonra hayata inanılır, cennete **uçmağ**, cehenneme **tamu** denirdi. Cenaze törenine **yuğ**, mezara **kurgan**, mezar başına dikilen ve ölenin savaşta öldürdüğü düşmanları temsil eden taşlara **balbal** denirdi.\n\nKök Türk (Orhun) alfabesi **38 harflidir** ve sağdan sola yazılır. Orhun Yazıtları, Türk adının geçtiği ilk Türkçe yazılı belgelerdendir; kağanın millete hesap verdiği, birlik ve bağımsızlık öğütlediği metinlerdir. Uygurlar ise Soğd kökenli **Uygur alfabesini** kullandı. Sanatta hayvan figürlerinin işlendiği **hayvan üslubu** öne çıkar.\n\n> Destanlar: Alp Er Tunga ve Şu (Saka), Oğuz Kağan (Hun), Bozkurt ve Ergenekon (Kök Türk), Türeyiş ve Göç (Uygur)."
    }
  ],
  keyPoints: [
    "Asya Hun bilinen ilk teşkilatlı Türk devletidir; Mete Han orduyu onlu sisteme göre düzenledi (MÖ 209).",
    "Kök Türkler (552) Türk adını devlet adı olarak ilk kullanan devlettir; Orhun Yazıtları onlara aittir.",
    "Uygurlar Mani dinini kabul ederek yerleşik hayata geçti.",
    "Kut anlayışı → ülke hanedanın ortak malı → taht kavgaları ve kısa ömürlü devletler.",
    "Kurultay danışma meclisidir; son karar kağanındır. Töreye kağan da uyar.",
    "İkili teşkilat: doğuda kağan, batıda yabgu.",
    "Uçmağ cennet, tamu cehennem, yuğ cenaze töreni, balbal mezar taşlarıdır.",
    "Ordu-millet anlayışı ve Turan (hilal) taktiği Türk askerî geleneğinin temelidir."
  ],
  pitfalls: [
    "Kurultayı bugünkü yasama meclisi gibi düşünmek: danışma niteliğindedir, son söz kağanındır.",
    "Bilinen ilk teşkilatlı Türk devleti (Asya Hun) ile Türk adını ilk kullanan devleti (Kök Türk) karıştırmak.",
    "Uygurların yerleşik hayata geçişini İslamiyet'e bağlamak: belirleyici olan Mani dinidir.",
    "Balbal ile yuğu karıştırmak: balbal mezar taşı, yuğ cenaze törenidir."
  ],
  examples: [
    {
      q: "Bilge Kağan yazıtında şu ifadeler yer alır: “Türk milleti için gece uyumadım, gündüz oturmadım. Aç milleti doyurdum, çıplak milleti giydirdim, fakir milleti zengin kıldım, az milleti çok kıldım.” Bu ifadelerden Kök Türk devlet anlayışına dair hangi sonuçlar çıkarılabilir?",
      a: "1. Kağan halkın beslenmesinden, giyiminden ve refahından kendini **sorumlu** tutar.\n\n2. Kağan yaptıklarını halka anlatarak bir bakıma **hesap verir**.\n\n3. Bu anlayış kut inancıyla uyumludur: Halkını yoksul bırakan kağanın kutunu kaybedeceğine inanılırdı. Yani yönetimin meşruluğu halkın refahına bağlanmıştır.\n\nDikkat: Metin kurultayın yetkileri ya da taht kavgaları hakkında bilgi vermez; soruda yalnızca metinden çıkarılabilen yargıyı seç."
    }
  ],
  quiz: [
    {
      q: "Bilge Kağan yazıtında “Türk milleti için gece uyumadım, gündüz oturmadım. Aç milleti doyurdum, çıplak milleti giydirdim, fakir milleti zengin kıldım.” denilmektedir. Bu ifadeler aşağıdakilerden hangisini gösterir?",
      choices: ["Kağanın yetkilerinin kurultayca sınırlandırıldığını", "Ülkenin hanedanın ortak malı sayıldığını", "Töreyi yalnızca kağanın belirlediğini", "Türklerin yerleşik hayata geçtiğini", "Kağanın halkın refahından kendini sorumlu tuttuğunu"],
      answer: 4,
      why: "Kağan halkı doyurduğunu, giydirdiğini ve zenginleştirdiğini anlatarak halkın refahını kendi görevi saymaktadır. Diğer seçenekler metinde yer almaz."
    },
    {
      q: "Aşağıdakilerden hangisi Uygurlar döneminde gerçekleşen bir gelişmedir?",
      choices: ["Ordunun onlu sisteme göre düzenlenmesi", "Türk adının ilk kez devlet adı olarak kullanılması", "Mani dininin kabulüyle yerleşik hayata geçilmesi", "Sasanilerle birlikte Akhunların yıkılması", "Orhun Yazıtları'nın dikilmesi"],
      answer: 2,
      why: "Bögü Kağan döneminde Mani dininin kabulü Uygurları yerleşik hayata yöneltti. Onlu sistem Asya Hun'a; Türk adı, Akhunların yıkılması ve Orhun Yazıtları Kök Türklere aittir."
    },
    {
      q: "Orta Asya Türk devletlerinde hükümdarın ölümünden sonra kardeşleri ve oğulları arasında sık sık taht mücadeleleri yaşanmış, bu mücadeleler devletlerin bölünmesine ve kısa sürede yıkılmasına yol açmıştır. Bu durumun temel nedeni aşağıdakilerden hangisidir?",
      choices: ["Kurultay kararlarının bağlayıcı olmaması", "Yönetme yetkisinin (kutun) hanedanın bütün erkek üyelerine geçtiğine inanılması", "Ordunun onlu sisteme göre düzenlenmesi", "Ekonominin hayvancılığa dayanması", "Hatunların yönetimde söz sahibi olması"],
      answer: 1,
      why: "Kut hanedanın bütün erkek üyelerine geçtiği için her biri tahtta hak sahibi sayıldı; ülke hanedanın ortak malı kabul edildi ve taht kavgaları çıktı."
    },
    {
      q: "İslamiyet öncesi Türk inanç ve geleneklerine ait aşağıdaki kavram eşleştirmelerinden hangisi yanlıştır?",
      choices: ["Balbal – cenaze töreni", "Uçmağ – cennet", "Tamu – cehennem", "Kam – dinî törenleri yöneten kişi", "Kurgan – mezar"],
      answer: 0,
      why: "Balbal, mezar başına dikilen ve ölenin öldürdüğü düşmanları temsil eden taşlardır. Cenaze törenine yuğ denir."
    },
    {
      q: "Bir Türk ordusu savaş sırasında geri çekiliyormuş gibi yaparak düşmanı peşinden sürüklemiş, ardından yanlarda bekleyen birliklerle düşmanı kuşatarak yenmiştir. Bu savaş taktiği ve onun başarıyla uygulandığı savaşlardan biri aşağıdakilerin hangisinde birlikte verilmiştir?",
      choices: ["Onlu sistem – Talas", "Ordu-millet – Kadeş", "Kurultay – Pasinler", "Turan taktiği – Malazgirt", "İkili teşkilat – Dandanakan"],
      answer: 3,
      why: "Sahte geri çekilme ve kuşatmaya dayanan yöntem Turan (hilal) taktiğidir; Alp Arslan 1071'de Malazgirt'te bu taktikle Bizans ordusunu yenmiştir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "İlk Türk Devletleri",
      subtitle: "Orta Asya'dan dünyaya",
      say: "Merhaba! Bu derste Türklerin Orta Asya'da kurduğu ilk devletleri ve onların devlet anlayışını öğreneceğiz. Kut, töre ve kurultay kavramları TYT'de neredeyse her yıl karşına çıkıyor, o yüzden dikkatle dinle."
    },
    {
      type: "bullets",
      title: "Neden göç ettiler?",
      items: ["İklim değişikliği ve kuraklık", "Nüfus artışı, otlak yetersizliği", "Salgın hastalıklar", "Çin baskısı ve boy çatışmaları"],
      say: "Türkler kuraklık, nüfus artışı ve otlakların yetmemesi gibi nedenlerle Orta Asya'dan dört bir yana göç etti. Salgınlar ve Çin baskısı da göçü hızlandırdı. Sonuçta Türk kültürü üç kıtaya yayıldı."
    },
    {
      type: "timeline",
      title: "İlk Türk devletleri",
      items: [
        { t: "MÖ 209", d: "Mete Han: onlu sistem" },
        { t: "552", d: "Bumin Kağan: Kök Türk Devleti" },
        { t: "682", d: "II. Kök Türk Devleti" },
        { t: "744", d: "Uygur Devleti kuruldu" },
        { t: "762", d: "Bögü Kağan Mani dinini kabul etti" },
        { t: "840", d: "Kırgızlar Uygur Devleti'ni yıktı" }
      ],
      say: "Milattan önce iki yüz dokuzda Mete Han orduyu onlu sisteme göre düzenledi. Beş yüz elli ikide Bumin Kağan Kök Türk Devleti'ni kurdu. Yedi yüz kırk dörtte Uygurlar devleti devraldı, Mani dinini kabul edip yerleşik hayata geçti ve sekiz yüz kırkta Kırgızlarca yıkıldı."
    },
    {
      type: "bullets",
      title: "Devlet yönetimi",
      items: ["Kut: yönetme yetkisi Tanrı'dan", "Ülke hanedanın ortak malı", "Kurultay: danışma meclisi", "Töre: kağan da uyar", "İkili teşkilat: kağan ve yabgu"],
      say: "Türkler yönetme yetkisinin, yani kutun, Tanrı tarafından hanedana verildiğine inanırdı. Bu yüzden ülke hanedanın ortak malıydı ve taht kavgaları sık yaşandı. Kurultay danışma meclisiydi, töreye ise kağan dahil herkes uymak zorundaydı."
    },
    {
      type: "compare",
      title: "Kök Türk ve Uygur",
      left: { label: "Kök Türk", items: ["Türk adı devlet adı oldu", "38 harfli alfabe", "Orhun Yazıtları", "Konar-göçer hayat"] },
      right: { label: "Uygur", items: ["Mani dini", "Uygur alfabesi", "Kâğıt, matbaa, kütüphane", "Yerleşik hayat"] },
      say: "Kök Türkler Türk adını ilk kez devlet adı olarak kullandı ve Orhun Yazıtları'nı bıraktı. Uygurlar ise Mani dinini kabul ederek yerleşik hayata geçti, kendi alfabelerini kullandı, kâğıt ve matbaadan yararlandı."
    },
    {
      type: "bullets",
      title: "İnanç ve kültür",
      items: ["Gök Tanrı inancı", "Uçmağ cennet, tamu cehennem", "Yuğ: cenaze töreni", "Balbal: mezar taşları", "Turan taktiği, ordu-millet"],
      say: "Türkler tek ve yaratıcı Gök Tanrı'ya inanırdı. Cennete uçmağ, cehenneme tamu, cenaze törenine yuğ derlerdi. Balbal ise mezar başına dikilen taşlardır. Savaşta da sahte geri çekilmeye dayanan Turan taktiğini kullanırlardı."
    },
    {
      type: "example",
      title: "Yazıtı yorumla",
      q: "“Aç milleti doyurdum, çıplak milleti giydirdim.” Bu söz neyi gösterir?",
      a: "Kağan halkın refahından sorumludur; halka hesap verir.",
      say: "Bilge Kağan halkını doyurduğunu ve giydirdiğini anlatıyor. Bu, kağanın halkın refahını kendi görevi saydığını gösterir. Kut inancına göre halkını yoksul bırakan kağan kutunu kaybederdi."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["İlk teşkilatlı devlet Asya Hun, Türk adı Kök Türk", "Uygur: Mani dini, yerleşik hayat", "Kut → ortak mal → taht kavgası", "Kurultay danışır, kağan karar verir"],
      say: "Özetleyelim: Bilinen ilk teşkilatlı Türk devleti Asya Hun, Türk adını ilk kullanan Kök Türklerdir. Uygurlar Mani diniyle yerleşik hayata geçti. Kut anlayışı taht kavgalarına yol açtı. Kurultay danışır, son kararı kağan verir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "tar-u3",
  id: "tar-islamiyet-ilk-islam-devletleri",
  title: "İslamiyet'in Doğuşu ve İlk İslam Devletleri",
  minutes: 50,
  level: 2,
  freq: 2,
  summary: "Hz. Muhammed dönemini, Dört Halife, Emevi ve Abbasi devletlerini, Talas Savaşı'nı ve Türklerin İslamiyet'e geçiş sürecini öğreneceksin.",
  goals: [
    "İslamiyet öncesi Arap toplumunun özelliklerini ve İslamiyet'in getirdiği değişimleri açıklar.",
    "Hz. Muhammed dönemindeki olayları kronolojik sıraya koyar ve Hudeybiye'nin önemini yorumlar.",
    "Emevi ve Abbasi devletlerini yönetim ve toplum politikaları bakımından karşılaştırır.",
    "Talas Savaşı'nın Türk ve dünya tarihi açısından sonuçlarını değerlendirir."
  ],
  sections: [
    {
      h: "İslamiyet öncesi Arabistan",
      body: "Arap Yarımadası'nda kabile düzeni hâkimdi; kabileler arasında kan davaları yaygındı. Bu döneme **Cahiliye dönemi** denir. Putperestlik yaygındı, Kâbe putlarla doluydu; kadın değersiz görülüyor, kölelik yaygın biçimde sürüyordu. Hz. İbrahim'in tek Tanrı inancını sürdüren **Hanifler** azınlıktaydı. **Mekke**, Kâbe'nin varlığı ve Yemen–Şam ticaret yolu üzerinde bulunması sayesinde önemli bir ticaret merkeziydi; Ukaz Panayırı'nda şiir yarışmaları yapılırdı."
    },
    {
      h: "Hz. Muhammed dönemi (571–632)",
      body: "- **610:** Hira'da ilk vahiy geldi; 613'te açık davet başladı. Mekkeli müşrikler, eşitlik vurgusunun düzenlerini ve putlardan sağladıkları ticari çıkarları tehdit ettiğini düşündükleri için baskı uyguladı. 615'te bir grup Müslüman Habeşistan'a göç etti.\n- **622 Hicret:** Müslümanlar Yesrib'e (Medine) göç etti. Hicret, **hicri takvimin başlangıcıdır.** Medine'de Müslümanlar, Yahudiler ve diğer gruplar arasında yapılan **Medine Sözleşmesi** ilk yazılı anayasa örneklerinden biri sayılır.\n- **624 Bedir:** İlk savaş ve zafer. Okuma yazma bilen esirler, Müslüman çocuklara okuma yazma öğretmeleri karşılığında serbest bırakıldı.\n- **625 Uhud:** Okçuların yerlerini terk etmesiyle Müslümanlar zor duruma düştü.\n- **627 Hendek:** Medine çevresine hendek kazılarak savunma yapıldı; bundan sonra üstünlük Müslümanlara geçti.\n- **628 Hudeybiye Antlaşması:** On yıllık barış öngörüldü. Maddeleri Müslümanların aleyhine görünse de **Mekkeliler Müslümanları siyasi bir güç olarak tanıdı**; İslam'ın yayılması hızlandı, komşu hükümdarlara elçiler gönderildi.\n- **629 Mute:** Bizans'la ilk savaş.\n- **630:** Mekke fethedildi, Kâbe putlardan temizlendi. **632**'de Veda Haccı'nda insan haklarını vurgulayan Veda Hutbesi okundu."
    },
    {
      h: "Dört Halife dönemi (632–661)",
      body: "Halifeler **seçimle** belirlendi.\n\n- **Hz. Ebubekir:** Yalancı peygamberler ve zekât vermeyenlerle mücadele etti; Kur'an ayetleri kitap (mushaf) hâlinde toplandı.\n- **Hz. Ömer:** En geniş fetihler bu dönemdedir. Kadisiye (636) ve Nihavend (642) ile Sasani Devleti fiilen yıkıldı; Suriye, Kudüs ve Mısır alındı. **Divan teşkilatı** kuruldu, **hicri takvim** kabul edildi, kadılık düzenlendi.\n- **Hz. Osman:** Kur'an çoğaltılarak İslam merkezlerine gönderildi; ilk donanma kuruldu.\n- **Hz. Ali:** Cemel (656) ve Sıffin (657) savaşlarıyla Müslümanlar arasında ilk iç savaşlar yaşandı; Müslümanlar siyasi gruplara ayrıldı."
    },
    {
      h: "Emeviler ve Abbasiler",
      body: "| Ölçüt | Emeviler (661–750) | Abbasiler (750–1258) |\n| --- | --- | --- |\n| Merkez | Şam | Bağdat |\n| Yönetim | Halifelik **saltanata** dönüştü | Saltanat sürdü |\n| Toplum | Arap milliyetçiliği; Arap olmayan Müslümanlar (mevali) ikinci sınıf | Arap olmayan Müslümanlara eşitlik, Türklere önem |\n| Öne çıkanlar | Kerbela (680), Endülüs'e geçiş (711), Puvatya yenilgisi (732) | Talas (751), Beytü'l-Hikme, Samarra |\n\nEmeviler Arapçayı resmî dil yaptı ve ilk İslam parasını bastı. Yıkılışlarından sonra Endülüs'te kurulan Emevi devleti, İslam bilim ve kültürünün Avrupa'ya geçişinde köprü oldu.\n\nAbbasiler döneminde, Halife Me'mun zamanında gelişen **Beytü'l-Hikme**'de Yunan bilim ve felsefe eserleri Arapçaya çevrildi. Türk askerler ordu ve yönetimde güç kazandı; Halife Mutasım onlar için **Samarra** şehrini kurdu. Mısır'da Türk valiler **Tolunoğulları** (868) ve **Akşitler** (935) devletlerini kurdu. 1258'de Moğollar Bağdat'ı yıktı; halifelik Kahire'de Memlükler himayesinde sürdü ve 1517'de Osmanlı'ya geçti."
    },
    {
      h: "Talas Savaşı ve Türklerin İslamiyet'e geçişi",
      body: "**751**'de Abbasiler ve Karluklar, Orta Asya'da ilerleyen Çin'e karşı **Talas**'ta birlikte savaştı; Çin yenildi. Sonuçları:\n\n- Türk–Arap yakınlaşması başladı, Türklerin İslamiyet'e geçişi hızlandı.\n- Orta Asya'nın Çin egemenliğine girmesi önlendi.\n- Çinli esirlerden kâğıt yapımı öğrenildi; Semerkant'ta kâğıt atölyeleri kuruldu ve kâğıt İslam dünyası üzerinden Avrupa'ya yayıldı.\n\nTürklerin İslamiyet'i benimsemesini kolaylaştıran etkenler: tek Tanrı ve ahiret inancındaki benzerlikler, cihat anlayışının Türklerin cihan hâkimiyeti ülküsüyle uyuşması, Abbasilerin hoşgörülü politikası, Müslüman tüccar ve dervişlerin etkisi. İdil Bulgarları 922'de İslamiyet'i kabul etti; X. yüzyılda Karahanlılar İslamiyet'i devlet dini yaptı."
    }
  ],
  keyPoints: [
    "622 Hicret hicri takvimin başlangıcıdır; Medine Sözleşmesi ilk yazılı anayasa örneklerindendir.",
    "Sıra: Bedir (624), Uhud (625), Hendek (627), Hudeybiye (628), Mute (629), Mekke'nin fethi (630).",
    "Hudeybiye ile Mekkeliler Müslümanları siyasi güç olarak tanıdı.",
    "Dört Halife döneminde halife seçimle gelir; Hz. Ömer döneminde Sasaniler fiilen yıkıldı, divan kuruldu.",
    "Cemel ve Sıffin, Müslümanlar arasındaki ilk iç savaşlardır.",
    "Emeviler: merkez Şam, halifelik saltanata dönüştü, Arap milliyetçiliği.",
    "Abbasiler: merkez Bağdat, mevaliye eşitlik, Türklere önem, Beytü'l-Hikme.",
    "Talas (751): Türklerin İslamiyet'e geçişi hızlandı, kâğıt İslam dünyasına geçti."
  ],
  pitfalls: [
    "Halifeliğin saltanata dönüşmesini Abbasilere bağlamak: bu Emevilerle başladı.",
    "Talas'ı Türk–Arap savaşı sanmak: Abbasiler ve Karluklar birlikte Çin'e karşı savaştı.",
    "Hudeybiye'yi askerî zafer sanmak: bir barış antlaşmasıdır, önemi siyasi tanınmadır.",
    "Arap olmayan Müslümanlara eşitlik sağlayan devleti Emeviler sanmak: bunu yapan Abbasilerdir."
  ],
  examples: [
    {
      q: "Hudeybiye Antlaşması'nın bir maddesine göre Mekke'den Medine'ye sığınanlar geri verilecek, Medine'den Mekke'ye sığınanlar ise geri verilmeyecekti. Bu madde Müslümanların aleyhine görünmesine rağmen antlaşma neden İslam için bir kazanç sayılır?",
      a: "1. Mekkeli müşrikler, antlaşma imzalayarak Müslümanları kendileriyle eşit bir **siyasi güç** olarak tanımış oldu.\n\n2. On yıllık barış ortamında Müslümanlar savaş yerine tebliğe yöneldi; İslam'a girenlerin sayısı hızla arttı.\n\n3. Hz. Muhammed bu dönemde komşu hükümdarlara elçiler gönderdi.\n\nSonuç: Antlaşmanın kısa vadeli maddeleri değil, **uzun vadeli siyasi sonucu** belirleyicidir; nitekim iki yıl sonra (630) Mekke fethedildi."
    }
  ],
  quiz: [
    {
      q: "628'de imzalanan bir antlaşmanın bazı maddeleri şunlardır: “Taraflar arasında on yıl savaş olmayacak. Müslümanlar bu yıl Kâbe'yi ziyaret etmeden dönecek, gelecek yıl üç gün kalabilecek. Mekke'den Medine'ye sığınanlar geri verilecek.” Bu antlaşmanın İslam tarihi açısından en önemli sonucu aşağıdakilerden hangisidir?",
      choices: ["Mekkelilerin Müslümanları siyasi bir güç olarak tanıması", "Bizans ile ilk savaşın yapılması", "Hicri takvimin kabul edilmesi", "Medine'de ilk İslam devletinin temellerinin atılması", "Kâbe'nin putlardan temizlenmesi"],
      answer: 0,
      why: "Hudeybiye Antlaşması'yla Mekkeliler Müslümanları muhatap alarak siyasi güç olarak tanıdı. Mute Savaşı 629'da, Medine'deki örgütlenme 622'de, Kâbe'nin temizlenmesi 630'da; hicri takvimin kabulü ise Hz. Ömer döneminde gerçekleşti."
    },
    {
      q: "Aşağıdakilerden hangisi Hz. Ömer döneminde gerçekleşmemiştir?",
      choices: ["Kadisiye ve Nihavend savaşlarıyla Sasani Devleti'nin fiilen yıkılması", "Hicri takvimin kabul edilmesi", "Divan teşkilatının kurulması", "Kudüs'ün alınması", "Kur'an-ı Kerim'in çoğaltılarak İslam merkezlerine gönderilmesi"],
      answer: 4,
      why: "Kur'an'ın çoğaltılıp merkezlere gönderilmesi Hz. Osman dönemindedir. Diğer gelişmeler Hz. Ömer dönemine aittir."
    },
    {
      q: "Bir İslam devletinde Arap olmayan Müslümanlardan cizye alınmaya devam edilmiş, bu kişiler yüksek devlet görevlerine getirilmemiş ve “mevali” olarak ikinci sınıf görülmüştür. Zamanla bu kesimlerin hoşnutsuzluğu artmış ve devletin yıkılışını hızlandırmıştır. Sözü edilen devlet aşağıdakilerden hangisidir?",
      choices: ["Abbasiler", "Dört Halife Devleti", "Karahanlılar", "Emeviler", "Tolunoğulları"],
      answer: 3,
      why: "Arap milliyetçiliği izleyip mevaliyi dışlayan devlet Emevilerdir. Abbasiler ise iktidara gelirken bu kesimlerin desteğini aldı ve eşitlikçi bir politika izledi."
    },
    {
      q: "751'deki Talas Savaşı'ndan sonra Semerkant'ta kâğıt atölyeleri kurulmuş, kâğıt buradan Bağdat'a, oradan da Endülüs üzerinden Avrupa'ya ulaşmıştır. Bu bilgiye göre Talas Savaşı ile ilgili aşağıdakilerden hangisi söylenebilir?",
      choices: ["Türklerin Çin egemenliğine girmesine yol açmıştır.", "Abbasilerin Bizans'a üstünlük kurmasını sağlamıştır.", "Kültürel etkileşimin farklı coğrafyalara yayılmasına katkı sağlamıştır.", "Emevilerin yıkılmasına neden olmuştur.", "İpek Yolu'nun önemini yitirmesine yol açmıştır."],
      answer: 2,
      why: "Kâğıdın Semerkant'tan Bağdat'a ve Avrupa'ya yayılması kültürel etkileşimin örneğidir. Talas, Türklerin Çin egemenliğine girmesini önlemiştir; Emeviler savaştan önce (750) yıkılmıştır."
    },
    {
      q: "I. Hendek Savaşı\nII. Bedir Savaşı\nIII. Mekke'nin fethi\nIV. Hudeybiye Antlaşması\n\nYukarıdaki olayların kronolojik sıralaması aşağıdakilerden hangisidir?",
      choices: ["I – II – IV – III", "II – I – IV – III", "II – IV – I – III", "I – IV – II – III", "II – I – III – IV"],
      answer: 1,
      why: "Bedir 624, Hendek 627, Hudeybiye 628, Mekke'nin fethi 630'dur. Doğru sıra II – I – IV – III."
    }
  ],
  video: [
    {
      type: "intro",
      title: "İslamiyet'in Doğuşu",
      subtitle: "Mekke'den Bağdat'a",
      say: "Merhaba! Bu derste İslamiyet'in doğduğu ortamı, Hazreti Muhammed dönemini ve ilk İslam devletlerini öğreneceğiz. Sonunda Talas Savaşı ile Türklerin İslamiyet'e geçiş sürecine bağlanacağız."
    },
    {
      type: "bullets",
      title: "İslam öncesi Arabistan",
      items: ["Kabile düzeni ve kan davaları", "Kâbe'de putlar", "Mekke: ticaret merkezi", "Hanifler: tek Tanrı inancı"],
      say: "İslamiyet öncesi Arabistan'da kabile düzeni ve kan davaları vardı. Kâbe putlarla doluydu, kadın değersiz görülüyordu. Mekke ise Kâbe ve ticaret yolları sayesinde zengin bir ticaret merkeziydi."
    },
    {
      type: "timeline",
      title: "Hazreti Muhammed dönemi",
      items: [
        { t: "610", d: "İlk vahiy" },
        { t: "622", d: "Hicret: hicri takvimin başlangıcı" },
        { t: "624", d: "Bedir: ilk zafer" },
        { t: "627", d: "Hendek: savunma savaşı" },
        { t: "628", d: "Hudeybiye Antlaşması" },
        { t: "630", d: "Mekke'nin fethi" }
      ],
      say: "Altı yüz onda ilk vahiy geldi. Altı yüz yirmi ikideki Hicret, hicri takvimin başlangıcı oldu. Bedir'de ilk zafer kazanıldı, Hendek'te Medine savunuldu. Hudeybiye ile Mekkeliler Müslümanları tanıdı ve altı yüz otuzda Mekke fethedildi."
    },
    {
      type: "bullets",
      title: "Dört Halife (632–661)",
      items: ["Hz. Ebubekir: Kur'an kitaplaştırıldı", "Hz. Ömer: Sasaniler yıkıldı, divan kuruldu", "Hz. Osman: Kur'an çoğaltıldı", "Hz. Ali: Cemel ve Sıffin"],
      say: "Dört Halife döneminde halifeler seçimle geldi. Hazreti Ebubekir Kur'an'ı kitap hâline getirtti. Hazreti Ömer döneminde Sasaniler yıkıldı ve divan kuruldu. Hazreti Osman Kur'an'ı çoğalttı. Hazreti Ali döneminde ise ilk iç savaşlar yaşandı."
    },
    {
      type: "compare",
      title: "Emeviler ve Abbasiler",
      left: { label: "Emeviler", items: ["Merkez Şam", "Halifelik saltanata döndü", "Arap milliyetçiliği", "Endülüs'e geçiş"] },
      right: { label: "Abbasiler", items: ["Merkez Bağdat", "Mevaliye eşitlik", "Türklere önem", "Beytü'l-Hikme"] },
      say: "Emeviler halifeliği babadan oğula geçen bir saltanata çevirdi ve Arap olmayan Müslümanları dışladı. Abbasiler ise merkezi Bağdat'a taşıdı, Arap olmayanlara eşitlik tanıdı ve Türklere ordu ile yönetimde önemli görevler verdi."
    },
    {
      type: "bullets",
      title: "Talas Savaşı (751)",
      items: ["Abbasiler ve Karluklar Çin'e karşı", "Türk–Arap yakınlaşması", "Türklerin İslamiyet'e geçişi hızlandı", "Kâğıt İslam dünyasına geçti"],
      say: "Yedi yüz elli birde Abbasiler ve Karluklar Talas'ta Çin'e karşı birlikte savaştı. Bu zaferle Türk Arap yakınlaşması başladı ve Türklerin İslamiyet'e geçişi hızlandı. Çinli esirler sayesinde kâğıt yapımı İslam dünyasına, oradan da Avrupa'ya yayıldı."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["622 Hicret, hicri takvimin başı", "Hudeybiye: siyasi tanınma", "Emevi saltanat, Abbasi eşitlik", "Talas: Türkler ve kâğıt"],
      say: "Özetleyelim: Hicret hicri takvimin başlangıcıdır. Hudeybiye Müslümanların siyasi güç olarak tanınmasını sağladı. Emeviler saltanatı ve Arap milliyetçiliğini, Abbasiler eşitliği temsil eder. Talas ise Türklerin İslamiyet'e geçişini hızlandırdı. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "tarih",
  id: "tar-u4",
  order: 103,
  title: "Türkistan'dan Türkiye'ye (1040-1299)",
  grade: 10,
  maarif: "Tarih 10. sınıf, 1. ünite: Türkistan'dan Türkiye'ye (1040-1299)"
});

TYT.topic({
  unit: "tar-u4",
  id: "tar-ilk-turk-islam-devletleri",
  title: "İlk Türk-İslam Devletleri ve Medeniyeti",
  minutes: 50,
  level: 2,
  freq: 2,
  summary: "Karahanlı, Gazneli ve Büyük Selçuklu devletlerini; ikta sistemi, divan, atabeylik ve Nizamiye medreseleri gibi kurumlarla Türk-İslam medeniyetini öğreneceksin.",
  goals: [
    "Karahanlı, Gazneli ve Büyük Selçuklu devletlerinin Türk-İslam tarihindeki yerini karşılaştırır.",
    "İkta sisteminin askerî, ekonomik ve idari işlevlerini açıklar.",
    "Türk-İslam devletlerinde devlet teşkilatının süreklilik ve değişim yönlerini yorumlar.",
    "Dönemin bilim ve kültür eserlerini yazarları ve amaçlarıyla eşleştirir."
  ],
  sections: [
    {
      h: "Karahanlılar (840–1212)",
      body: "Karluk, Çiğil ve Yağma boylarının kurduğu Karahanlılarda **Satuk Buğra Han** İslamiyet'i kabul etti ve X. yüzyılda İslamiyet devlet dini oldu. Bu yüzden Karahanlılar **Türk-İslam devletlerinin ilki** sayılır. Devlet 1042'de doğu ve batı olarak ikiye ayrıldı; Batı Karahanlılar Büyük Selçuklulara, Doğu Karahanlılar Karahitaylara bağlandı.\n\nKarahanlılar Türk kimliğini korudu: **Türkçe resmî dildi**; hükümdarlar han, kağan, tamgaç han gibi Türk unvanları kullandı. Bu dönemin eserleri:\n\n- **Kutadgu Bilig** (Yusuf Has Hacib): Devlet yönetimine dair öğütler içeren ilk Türk-İslam eseridir; Karahanlı hükümdarına sunuldu.\n- **Divanü Lügati't-Türk** (Kaşgarlı Mahmud): Araplara Türkçe öğretmek için yazılmış sözlüktür; Abbasi halifesine sunuldu, içinde bir Türk dünyası haritası vardır.\n- **Atabetü'l-Hakayık** (Edip Ahmet Yükneki) ve **Divan-ı Hikmet** (Ahmet Yesevi)."
    },
    {
      h: "Gazneliler (963–1187)",
      body: "Samanoğullarının Türk komutanı Alp Tegin tarafından Gazne'de kuruldu. **Gazneli Mahmut** (998–1030) **“sultan” unvanını kullanan ilk Türk hükümdarıdır.** Hindistan'a 17 sefer düzenleyerek İslamiyet'in bu bölgede yayılmasını sağladı ve Şii Büveyhoğullarına karşı Abbasi halifesini destekledi.\n\nGaznelilerde saray ve yönetimde **Farsça** etkiliydi. Firdevsi Şehname'yi Gazneli Mahmut'a sundu; Biruni Hindistan üzerine önemli bir eser yazdı. 1040'ta **Dandanakan**'da Selçuklulara yenilen Gazneliler Hindistan'a çekildi ve 1187'de Gurlular tarafından yıkıldı."
    },
    {
      h: "Büyük Selçuklular (1040–1157)",
      body: "Oğuzların Kınık boyundan Selçuk Bey'in torunları **Tuğrul ve Çağrı beyler**, Gaznelileri Nesa (1035) ve **Dandanakan (1040)** savaşlarında yenerek devleti kurdu. **Pasinler (1048)** Bizans'la yapılan ilk savaştır. Tuğrul Bey 1055'te Şii Büveyhoğullarının baskısı altındaki halifeyi kurtarmak için Bağdat'a girdi; halife ona “Doğu'nun ve Batı'nın sultanı” unvanını verdi ve **İslam dünyasının siyasi liderliği Türklere geçti.**\n\nAlp Arslan 1071'de Malazgirt'te Bizans'ı yendi. **Melikşah** (1072–1092) döneminde devlet en geniş sınırlarına ulaştı; vezir **Nizamülmülk** devlet teşkilatını düzenledi, Ömer Hayyam başkanlığındaki heyet **Celali takvimini** hazırladı. Batınîler (Haşhaşiler) 1092'de Nizamülmülk'ü öldürdü. Melikşah'tan sonra taht kavgaları başladı. Sultan Sencer 1141'de **Katvan**'da Karahitaylara yenildi; 1157'de Sencer'in ölümüyle devlet sona erdi."
    },
    {
      h: "Devlet teşkilatı ve ikta sistemi",
      body: "Türk-İslam devletlerinde ülkenin **hanedanın ortak malı** olduğu anlayışı sürdü; bu yüzden taht kavgaları devam etti. Hutbe okutmak ve para bastırmak hükümdarlığın sembolleriydi. Devlet işleri vezir başkanlığındaki **Büyük Divan**'da görüşülürdü; maliye, yazışma, denetim ve ordu işleri alt divanlara ayrılmıştı. Şehzadeleri (melik) yetiştiren devlet adamlarına **atabey** denirdi; merkezî otorite zayıflayınca atabeylikler bağımsız devletlere dönüştü. Yargıda şer'i davalara **kadı**, örfi davalara **emir-i dad** bakardı.\n\n**İkta sistemi**, Nizamülmülk tarafından geliştirildi: Devlete ait toprakların **vergi geliri**, asker yetiştirme şartıyla görevlilere verilir; toprağın mülkiyeti devlette kalır. Böylece hazineden para harcamadan büyük bir ordu beslenir, üretim süreklilik kazanır, taşrada güvenlik ve merkezî otorite sağlanır. Bu sistem Osmanlı'daki **tımar sisteminin** temelidir."
    },
    {
      h: "Bilim, eğitim ve kültür",
      body: "Nizamülmülk'ün kurdurduğu **Nizamiye medreseleri** (Bağdat, 1067), devlet desteğiyle açılan ilk düzenli medreselerdir; müderrislere maaş, öğrencilere burs verilirdi. Gazali bu medresede ders verdi. Nizamülmülk devlet yönetimine dair **Siyasetname**'yi yazdı.\n\nTürk-İslam dünyasında yetişen bilginler arasında “ikinci öğretmen” anlamında Muallim-i Sani denilen **Farabi**, tıp eseri El-Kanun Avrupa'da yüzyıllarca okutulan **İbn Sina** ve **Biruni** sayılabilir. **Ahmet Yesevi** Türkçe hikmetleriyle İslamiyet'in Türkler arasında yayılmasında etkili oldu. Kervansaraylar, kümbetler ve medreseler dönemin mimarisinde öne çıktı.\n\n> TYT'de nasıl sorulur? Bir kurumun tanımı verilir ve hangi kavram olduğu (ikta, atabeylik) ya da Osmanlı'daki karşılığı (tımar) sorulur."
    }
  ],
  keyPoints: [
    "Karahanlılar ilk Türk-İslam devletidir; Türkçeyi resmî dil olarak kullandılar.",
    "Kutadgu Bilig devlet yönetimini anlatır; Divanü Lügati't-Türk Araplara Türkçe öğretmek için yazılmış sözlüktür.",
    "Gazneli Mahmut “sultan” unvanını kullanan ilk Türk hükümdarıdır; Hindistan'a 17 sefer yaptı.",
    "Dandanakan (1040) Büyük Selçuklu'yu kurdu; Pasinler (1048) Bizans'la ilk savaştır.",
    "1055 Bağdat seferiyle İslam dünyasının siyasi liderliği Türklere geçti.",
    "Nizamülmülk: ikta sistemi, Nizamiye medreseleri, Siyasetname.",
    "İktada toprak devletindir; görevliye yalnızca vergi geliri verilir. Osmanlı tımarının temelidir.",
    "Katvan (1141) yenilgisi Büyük Selçuklu'nun yıkılışını hızlandırdı; devlet 1157'de sona erdi."
  ],
  pitfalls: [
    "Türkçeyi resmî dil yapan Karahanlıları Gaznelilerle karıştırmak: Gaznelilerde Farsça etkiliydi.",
    "Malazgirt'i Selçuklu–Bizans arasındaki ilk savaş sanmak: ilk savaş Pasinler'dir (1048).",
    "İktayı mülk toprak sanmak: toprağın mülkiyeti devlette kalır, yalnızca vergi geliri verilir.",
    "Divanü Lügati't-Türk'ün Karahanlı hükümdarına sunulduğunu düşünmek: Abbasi halifesine sunuldu."
  ],
  examples: [
    {
      q: "İkta sisteminin uygulanması devlete hangi yararları sağlamıştır? Neden–sonuç ilişkisiyle açıklayınız.",
      a: "1. Görevliler kendilerine bırakılan vergi geliriyle asker beslediği için **hazineden para harcamadan** büyük bir ordu hazır tutuldu.\n\n2. İkta sahibi gelirini topraktan elde ettiği için toprağın boş kalmamasını izledi; böylece **tarımsal üretim** süreklilik kazandı.\n\n3. İkta sahipleri bulundukları bölgede devleti temsil etti; **taşrada güvenlik** ve merkezî otorite sağlandı.\n\nDikkat: Merkezî otorite zayıfladığında ikta sahipleri güçlenip merkezden kopabilir; bu, sistemin riskli yönüdür."
    }
  ],
  quiz: [
    {
      q: "Bir Türk-İslam devletinde devlete ait toprakların vergi gelirleri, belirli sayıda atlı asker yetiştirme şartıyla devlet görevlilerine bırakılmış; toprağın mülkiyeti ise devlette kalmıştır. Bu uygulamanın devlete sağladığı yararlar arasında aşağıdakilerden hangisi gösterilemez?",
      choices: ["Hazineden para harcamadan büyük bir ordu beslenmesi", "Tarımsal üretimin sürekliliğinin sağlanması", "Taşrada güvenliğin sağlanması", "Toprağın mülkiyetinin halka devredilmesi", "Merkezî otoritenin taşrada temsil edilmesi"],
      answer: 3,
      why: "İkta sisteminde toprağın mülkiyeti devlette kalır; halka ya da görevliye devredilmez. Diğer seçenekler sistemin yararlarıdır."
    },
    {
      q: "Aşağıdaki eser – yazar – özellik eşleştirmelerinden hangisi doğrudur?",
      choices: ["Kutadgu Bilig – Kaşgarlı Mahmud – Türkçe-Arapça sözlük", "Divanü Lügati't-Türk – Kaşgarlı Mahmud – Araplara Türkçe öğretmek amacıyla yazılmış sözlük", "Siyasetname – Yusuf Has Hacib – tıp kitabı", "Şehname – Biruni – Hindistan tarihi", "Divan-ı Hikmet – Edip Ahmet Yükneki – devlet yönetimi"],
      answer: 1,
      why: "Divanü Lügati't-Türk'ü Kaşgarlı Mahmud, Araplara Türkçe öğretmek için yazmıştır. Kutadgu Bilig Yusuf Has Hacib'in, Siyasetname Nizamülmülk'ün, Şehname Firdevsi'nin, Divan-ı Hikmet Ahmet Yesevi'nin eseridir."
    },
    {
      q: "1055'te Tuğrul Bey, Şii Büveyhoğullarının baskısı altındaki Abbasi halifesinin çağrısı üzerine Bağdat'a girmiş; halife de ona “Doğu'nun ve Batı'nın sultanı” unvanını vermiştir. Bu gelişmenin en önemli sonucu aşağıdakilerden hangisidir?",
      choices: ["Türklerin Anadolu'ya yerleşmesi", "Bizans'ın Anadolu'dan çekilmesi", "İslam dünyasının siyasi liderliğinin Türklere geçmesi", "Halifeliğin Osmanlılara geçmesi", "Haçlı Seferlerinin başlaması"],
      answer: 2,
      why: "Halifenin Tuğrul Bey'e sultanlık unvanı vermesiyle İslam dünyasının siyasi liderliği Türklere geçmiştir. Halifelik Osmanlı'ya 1517'de geçmiş, Haçlı Seferleri 1096'da başlamıştır."
    },
    {
      q: "Aşağıdaki savaşlardan hangisi Büyük Selçuklu Devleti'nin yıkılış sürecini hızlandırmıştır?",
      choices: ["Nesa (1035)", "Dandanakan (1040)", "Pasinler (1048)", "Malazgirt (1071)", "Katvan (1141)"],
      answer: 4,
      why: "Sultan Sencer'in 1141'de Katvan'da Karahitaylara yenilmesi devleti zayıflattı; ardından gelen Oğuz isyanıyla devlet 1157'de sona erdi. Diğer savaşlar Selçuklu zaferleridir."
    },
    {
      q: "Bir Türk-İslam devletinde hükümdarlar han, kağan ve tamgaç han gibi unvanlar kullanmış, Türkçe resmî dil olmuş ve devlet yönetimine dair öğütler içeren ilk Türk-İslam eseri bu dönemde yazılmıştır. Sözü edilen devlet aşağıdakilerden hangisidir?",
      choices: ["Karahanlılar", "Gazneliler", "Büyük Selçuklular", "Tolunoğulları", "Akşitler"],
      answer: 0,
      why: "Türk unvanlarını ve Türkçeyi koruyan, Kutadgu Bilig'in yazıldığı devlet Karahanlılardır. Gaznelilerde Farsça etkiliydi."
    }
  ],
  video: [
    {
      type: "intro",
      title: "İlk Türk-İslam Devletleri",
      subtitle: "Karahanlılardan Selçuklulara",
      say: "Merhaba! Bu derste Türklerin İslamiyet'i kabul ettikten sonra kurduğu ilk devletleri ve bu devletlerin oluşturduğu Türk İslam medeniyetini öğreneceğiz. İkta sistemi ve dönemin eserleri sınavda çok sorulur."
    },
    {
      type: "compare",
      title: "Karahanlılar ve Gazneliler",
      left: { label: "Karahanlılar", items: ["İlk Türk-İslam devleti", "Türkçe resmî dil", "Kutadgu Bilig", "Divanü Lügati't-Türk"] },
      right: { label: "Gazneliler", items: ["Gazneli Mahmut: ilk sultan", "Hindistan'a 17 sefer", "Farsça etkili", "Dandanakan'da yenildi"] },
      say: "Karahanlılar Türk kimliğini korudu, Türkçeyi resmî dil yaptı ve Kutadgu Bilig gibi eserler bıraktı. Gaznelilerde ise Farsça etkiliydi. Gazneli Mahmut sultan unvanını kullanan ilk Türk hükümdarıydı ve Hindistan'a on yedi sefer yaptı."
    },
    {
      type: "timeline",
      title: "Büyük Selçuklular",
      items: [
        { t: "1040", d: "Dandanakan: devlet kuruldu" },
        { t: "1048", d: "Pasinler: Bizans'la ilk savaş" },
        { t: "1055", d: "Tuğrul Bey Bağdat'a girdi" },
        { t: "1071", d: "Malazgirt Zaferi" },
        { t: "1141", d: "Katvan yenilgisi" },
        { t: "1157", d: "Sencer'in ölümü: devletin sonu" }
      ],
      say: "Bin kırkta Dandanakan zaferiyle Büyük Selçuklu Devleti kuruldu. Pasinler Bizans'la ilk savaştı. Bin elli beşte Tuğrul Bey Bağdat'a girdi ve İslam dünyasının liderliği Türklere geçti. Bin yüz kırk birdeki Katvan yenilgisi ise yıkılışı hızlandırdı."
    },
    {
      type: "steps",
      title: "İkta sistemi nasıl işler?",
      items: ["Toprağın mülkiyeti devlettedir", "Vergi geliri görevliye bırakılır", "Görevli asker yetiştirir", "Üretim ve güvenlik sürer"],
      say: "İkta sisteminde toprak devletin malıdır. Devlet, toprağın vergi gelirini bir görevliye bırakır, görevli de bu gelirle asker yetiştirir. Böylece hazineden para çıkmadan ordu beslenir, üretim ve güvenlik sürer. Osmanlı tımarı bu sistemin devamıdır."
    },
    {
      type: "bullets",
      title: "Devlet teşkilatı",
      items: ["Ülke hanedanın ortak malı", "Büyük Divan: vezir başkanlığında", "Atabey: şehzadeyi yetiştirir", "Kadı ve emir-i dad: yargı"],
      say: "Türk İslam devletlerinde ülke yine hanedanın ortak malı sayıldı, bu yüzden taht kavgaları sürdü. Devlet işleri vezirin başkanlık ettiği Büyük Divan'da görüşülürdü. Atabeyler şehzadeleri yetiştirirdi ve merkez zayıflayınca bağımsızlaştılar."
    },
    {
      type: "bullets",
      title: "Bilim ve kültür",
      items: ["Nizamiye medreseleri", "Farabi, İbn Sina, Biruni", "Ahmet Yesevi: Türkçe hikmetler", "Celali takvimi"],
      say: "Nizamülmülk'ün kurdurduğu Nizamiye medreseleri devlet destekli ilk düzenli medreselerdi. Farabi, İbn Sina ve Biruni bu medeniyetin büyük bilginleridir. Ahmet Yesevi ise Türkçe hikmetleriyle İslamiyet'in Türkler arasında yayılmasına katkı sağladı."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Karahanlı: Türkçe ve Kutadgu Bilig", "Gazneli Mahmut: ilk sultan", "1055: liderlik Türklere geçti", "İkta → tımarın temeli"],
      say: "Özetleyelim: Karahanlılar Türkçeyi resmî dil yaptı. Gazneli Mahmut sultan unvanını ilk kullanan Türk hükümdarıdır. Tuğrul Bey'in Bağdat seferiyle İslam dünyasının liderliği Türklere geçti. İkta sistemi de Osmanlı tımarının temelidir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "tar-u4",
  id: "tar-turkiye-selcuklu-anadolu",
  title: "Türkiye Selçuklu Devleti ve Anadolu'nun Türkleşmesi",
  minutes: 55,
  level: 2,
  freq: 2,
  summary: "Malazgirt'ten Kösedağ'a Türkiye Selçuklu Devleti'ni, Haçlı Seferlerini, Moğol istilasını, Anadolu beyliklerini ve Anadolu'nun Türkleşme sürecini öğreneceksin.",
  goals: [
    "Malazgirt ve Miryokefalon savaşlarının Anadolu'nun Türkleşmesindeki rolünü karşılaştırır.",
    "Türkiye Selçuklu Devleti'nin siyasi gelişmelerini kronolojik olarak sıralar.",
    "Haçlı Seferlerinin nedenlerini ve Avrupa ile İslam dünyasına etkilerini değerlendirir.",
    "Moğol istilasının Anadolu'daki siyasi ve toplumsal sonuçlarını yorumlar."
  ],
  sections: [
    {
      h: "Malazgirt ve ilk beylikler",
      body: "Alp Arslan, **26 Ağustos 1071**'de Malazgirt'te Bizans İmparatoru IV. Romen Diyojen'i yendi. Bizans ordusundaki Uz ve Peçenek Türklerinin Selçuklu tarafına geçmesi ve Turan taktiği zaferde etkili oldu; imparator esir alındı.\n\nSonuçları:\n\n- **Anadolu'nun kapıları Türklere açıldı**, Türkmen göçleri hızlandı.\n- Anadolu'da ilk Türk beylikleri kuruldu: **Saltuklular** (Erzurum), **Mengücekliler** (Erzincan, Divriği), **Danişmentliler** (Sivas, Tokat, Amasya), **Artuklular** (Hasankeyf, Mardin), **Çaka Beyliği** (İzmir; ilk Türk donanmasını kurdu).\n- Bizans Batı'dan yardım istedi; bu durum Haçlı Seferlerinin nedenlerinden biri oldu."
    },
    {
      h: "Türkiye Selçuklu Devleti (1075–1308)",
      body: "Kutalmışoğlu **Süleyman Şah** devleti 1075'te İznik merkezli kurdu. I. Kılıç Arslan döneminde I. Haçlı Seferi sırasında İznik kaybedildi (1097) ve merkez **Konya**'ya taşındı.\n\nII. Kılıç Arslan, **Miryokefalon (1176)**'da Bizans İmparatoru Manuel Komnenos'u yendi. Bizans Anadolu'yu geri alma umudunu yitirdi ve **Anadolu'nun Türk yurdu olduğu kesinleşti.**\n\nI. Gıyaseddin Keyhüsrev **Antalya**'yı (1207), I. İzzeddin Keykavus **Sinop**'u (1214) alarak devleti Akdeniz ve Karadeniz ticaretine açtı. **I. Alaaddin Keykubat** (1220–1237) döneminde devlet en parlak çağını yaşadı: Alaiye (Alanya) alındı, Kırım'daki Suğdak'a deniz aşırı sefer düzenlendi, kervansaraylarla ticaret canlandı. **Yassıçemen (1230)**'de Harzemşahlar yenildi; ancak bu zafer, Moğollarla Selçuklular arasındaki tampon gücü ortadan kaldırdı.\n\nII. Gıyaseddin Keyhüsrev döneminde Babaî İsyanı (1240) devleti sarstı. **Kösedağ (1243)**'da Moğollara yenilen Türkiye Selçuklu, İlhanlı egemenliğine girdi; siyasi birlik bozuldu ve beylikler dönemi başladı. Devlet 1308'de sona erdi."
    },
    {
      h: "Haçlı Seferleri (1096–1272)",
      body: "Papa II. Urbanus'un 1095'teki çağrısıyla başlayan seferlerin nedenleri: Kudüs'ü Müslümanlardan alma isteği, Bizans'ın yardım çağrısı, papanın otoritesini artırma isteği, Doğu'nun zenginliği ve Avrupa'daki ekonomik sıkıntılar.\n\nI. Haçlı Seferi'nde Haçlılar 1099'da Kudüs'ü aldı ve Urfa, Antakya, Trablus'ta Haçlı devletleri kurdu. Selahaddin Eyyubi 1187'de Hıttin'de Haçlıları yenip Kudüs'ü geri aldı. III. Haçlı Seferi'nde Alman İmparatoru Barbarossa Silifke'de Göksu'da boğuldu. IV. Haçlı Seferi ise Hristiyan **İstanbul'u işgal etti** (1204–1261).\n\nSonuçları: Kudüs kalıcı olarak alınamadı; **kilisenin ve papanın itibarı sarsıldı**; feodal beyler zayıflarken krallar güçlendi; Venedik ve Ceneviz öncülüğünde **Doğu–Batı ticareti** gelişti; Avrupa İslam medeniyetinin bilim ve tekniğini tanıdı, bu da Rönesans'a zemin hazırladı."
    },
    {
      h: "Moğol istilası ve Türkleşme",
      body: "Moğol baskısından kaçan Türkmenler, dervişler, âlimler ve sanatkârlar Anadolu'ya göç etti; bu göçler **Anadolu'nun Türkleşmesini ve İslamlaşmasını hızlandırdı.** Toplumsal hayatta şu yapılar öne çıktı:\n\n- **Ahilik:** Ahi Evran'ın öncülüğündeki esnaf ve zanaatkâr teşkilatıdır. Meslek eğitimiyle birlikte ahlak eğitimi verir, malların kalitesini ve fiyatını denetlerdi.\n- **Bacıyan-ı Rum:** Anadolu kadınlarının teşkilatıdır.\n- Mevlana, Yunus Emre ve Hacı Bektaş-ı Veli gibi mutasavvıflar toplumsal birliğe katkı sağladı; Yunus Emre şiirlerini Türkçe yazdı.\n\nDivriği Ulu Camii ve Darüşşifası, Konya'daki Karatay ve İnce Minareli medreseler, Aksaray Sultanhanı dönemin önemli eserleridir."
    },
    {
      h: "Anadolu beylikleri",
      body: "Kösedağ'dan sonra Anadolu'da yeni beylikler kuruldu:\n\n| Beylik | Merkez | Not |\n| --- | --- | --- |\n| Karamanoğulları | Konya–Karaman | 1277'de Türkçeyi resmî dil ilan etti; Osmanlı ile en uzun mücadele eden beylik |\n| Karesioğulları | Balıkesir | Osmanlı'ya katılan ilk beylik; Rumeli'ye geçişi kolaylaştırdı |\n| Aydınoğulları | İzmir | Umur Bey ile denizcilik |\n| Germiyanoğulları | Kütahya | Batı Anadolu'nun güçlü beyliği |\n| Osmanoğulları | Söğüt | Bizans sınırındaki uç beyliği |\n\nBu dönemde Türkçe, edebiyat ve yazışma dili olarak güçlendi."
    }
  ],
  keyPoints: [
    "Malazgirt (26 Ağustos 1071) Anadolu'nun kapılarını açtı; ilk Türk beylikleri kuruldu.",
    "İlk beylikler: Saltuklu, Mengücekli, Danişmentli, Artuklu, Çaka (ilk Türk donanması).",
    "Türkiye Selçuklu 1075'te İznik merkezli kuruldu; I. Haçlı Seferi'nden sonra merkez Konya oldu.",
    "Miryokefalon (1176) ile Anadolu'nun Türk yurdu olduğu kesinleşti.",
    "Antalya (1207), Sinop (1214) ve Alaiye'nin alınmasıyla deniz ticareti gelişti.",
    "Yassıçemen (1230) tamponu kaldırdı; Kösedağ (1243) ile Moğol egemenliği başladı.",
    "Haçlı Seferleri kiliseyi ve feodaliteyi zayıflattı, Doğu–Batı ticaretini canlandırdı.",
    "Karamanoğlu Mehmet Bey 1277'de Türkçeyi resmî dil ilan etti; Ahilik esnaf teşkilatıdır."
  ],
  pitfalls: [
    "Anadolu'nun Türk yurdu olduğunun kesinleşmesini Malazgirt'e bağlamak: Malazgirt kapıları açtı, Miryokefalon kesinleştirdi.",
    "Yassıçemen'i yenilgi sanmak: kazanılmış bir savaştır ama Moğol tehlikesini Anadolu'ya yaklaştırdı.",
    "IV. Haçlı Seferi'nin Müslümanlara yöneldiğini düşünmek: Hristiyan İstanbul'u işgal etti.",
    "Osmanlı'ya ilk katılan beylik ile en uzun direnen beyliği karıştırmak: ilki Karesi, ikincisi Karaman'dır."
  ],
  examples: [
    {
      q: "1277'de yayımlanan bir fermanda “Bugünden sonra hiç kimse divanda, dergâhta, bargâhta, mecliste ve meydanda Türk dilinden başka dil kullanmayacaktır.” denilmektedir. Bu fermanı kim yayımlamıştır ve hangi ihtiyaçtan doğmuştur?",
      a: "1. Fermanı **Karamanoğlu Mehmet Bey** yayımlamıştır.\n\n2. Türkiye Selçuklu Devleti'nde resmî yazışmalarda Farsça, bilimde Arapça ağırlıktaydı; halkın konuştuğu Türkçe ise devlet katında geri plandaydı.\n\n3. Ferman, Türkçeyi devlet yönetiminde, yargıda ve toplumsal hayatta **ortak ve resmî dil** hâline getirmeyi amaçlar. Bu, Anadolu'nun Türkleşme sürecinin dil alanındaki önemli bir adımıdır."
    }
  ],
  quiz: [
    {
      q: "1277'de bir Türkmen beyi “Bugünden sonra hiç kimse divanda, dergâhta, bargâhta, mecliste ve meydanda Türk dilinden başka dil kullanmayacaktır.” diye bir ferman yayımlamıştır. Bu fermanı yayımlayan bey ve fermanın amacı aşağıdakilerin hangisinde doğru verilmiştir?",
      choices: ["Osman Bey – Bizans'a karşı birlik sağlamak", "Alp Arslan – Anadolu'yu fethetmek", "Karamanoğlu Mehmet Bey – Türkçeyi resmî ve ortak dil hâline getirmek", "Germiyanoğlu Yakup Bey – Arapçayı yaygınlaştırmak", "Aydınoğlu Umur Bey – denizciliği geliştirmek"],
      answer: 2,
      why: "Türkçeyi resmî dil ilan eden 1277 tarihli ferman Karamanoğlu Mehmet Bey'e aittir; amacı Türkçeyi yönetimde ve toplumsal hayatta ortak dil yapmaktır."
    },
    {
      q: "Malazgirt Savaşı'nın (1071) sonuçları arasında aşağıdakilerden hangisi yoktur?",
      choices: ["Anadolu'nun kapılarının Türklere açılması", "Anadolu'da ilk Türk beyliklerinin kurulması", "Türkmen göçlerinin Anadolu'ya yönelmesi", "Bizans'ın Batı'dan yardım istemesi", "Anadolu'nun Türk yurdu olduğunun kesinleşmesi"],
      answer: 4,
      why: "Anadolu'nun Türk yurdu olduğu 1176'daki Miryokefalon Savaşı ile kesinleşmiştir. Diğerleri Malazgirt'in sonuçlarıdır."
    },
    {
      q: "1230'da I. Alaaddin Keykubat Yassıçemen'de Harzemşahları yenmiştir. Ancak bu zaferden kısa süre sonra Moğol orduları Anadolu sınırlarına dayanmış ve 1243'te Kösedağ'da Selçuklular yenilmiştir. Bu bilgilere göre Yassıçemen zaferi için aşağıdakilerden hangisi söylenebilir?",
      choices: ["Askerî bir başarı olsa da Moğollar ile Selçuklular arasındaki tampon gücün ortadan kalkmasına yol açmıştır.", "Anadolu'nun Türk yurdu olduğunu kesinleştirmiştir.", "Haçlı Seferlerini sona erdirmiştir.", "Selçukluları Karadeniz ticaretine açmıştır.", "Anadolu'da siyasi birliği bozmuştur."],
      answer: 0,
      why: "Harzemşahların yenilmesiyle Moğollar ile Selçuklular arasında engel kalmamış, Moğollar doğrudan Anadolu'ya yönelmiştir. Siyasi birliği bozan Kösedağ yenilgisidir."
    },
    {
      q: "Haçlı Seferlerinin Avrupa'ya etkileri arasında aşağıdakilerden hangisi gösterilemez?",
      choices: ["Kilisenin ve papanın itibarının sarsılması", "Feodal beylerin zayıflayıp kralların güçlenmesi", "Doğu–Batı ticaretinin gelişmesi", "Kudüs'ün kalıcı olarak Hristiyanların eline geçmesi", "Avrupalıların İslam medeniyetinin bilim ve tekniğini tanıması"],
      answer: 3,
      why: "Haçlılar 1099'da Kudüs'ü aldıysa da Selahaddin Eyyubi 1187'de şehri geri almıştır; Kudüs kalıcı olarak Haçlılarda kalmamıştır."
    },
    {
      q: "XIII. yüzyıl Anadolu'sunda esnaf ve zanaatkârları bir araya getiren bir teşkilatta çırak, kalfa ve usta sıralaması uygulanmış; üyelerin meslek bilgisinin yanında dürüstlük, cömertlik ve misafirperverlik gibi değerleri de öğrenmesi beklenmiş; malların kalitesi ve fiyatı denetlenmiştir. Sözü edilen teşkilat aşağıdakilerden hangisidir?",
      choices: ["Bacıyan-ı Rum", "Ahilik", "Büyük Divan", "Atabeylik", "İkta"],
      answer: 1,
      why: "Meslek ve ahlak eğitimini birlikte veren, üretimi denetleyen esnaf teşkilatı Ahiliktir. Bacıyan-ı Rum kadınların teşkilatıdır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Anadolu Türk Yurdu Oluyor",
      subtitle: "Malazgirt'ten beyliklere",
      say: "Merhaba! Bu derste Anadolu'nun nasıl Türk yurdu olduğunu adım adım izleyeceğiz. Malazgirt'ten Türkiye Selçuklu Devleti'ne, Haçlı Seferlerinden Moğol istilasına ve beyliklere kadar uzanan bir yolculuk bizi bekliyor."
    },
    {
      type: "bullets",
      title: "Malazgirt (1071)",
      items: ["Alp Arslan, IV. Romen Diyojen'i yendi", "Anadolu'nun kapıları açıldı", "İlk Türk beylikleri kuruldu", "Bizans Batı'dan yardım istedi"],
      say: "Bin yetmiş bir yılında Alp Arslan, Malazgirt'te Bizans imparatorunu yendi ve esir aldı. Bu zaferle Anadolu'nun kapıları Türklere açıldı, Saltuklu, Mengücekli, Danişmentli ve Artuklu gibi ilk beylikler kuruldu."
    },
    {
      type: "timeline",
      title: "Türkiye Selçuklu Devleti",
      items: [
        { t: "1075", d: "İznik merkezli kuruluş" },
        { t: "1176", d: "Miryokefalon: Türk yurdu kesinleşti" },
        { t: "1207", d: "Antalya'nın fethi" },
        { t: "1214", d: "Sinop'un fethi" },
        { t: "1230", d: "Yassıçemen: tampon kalktı" },
        { t: "1243", d: "Kösedağ: Moğol egemenliği" }
      ],
      say: "Devlet bin yetmiş beşte İznik'te kuruldu. Bin yüz yetmiş altıdaki Miryokefalon zaferiyle Anadolu'nun Türk yurdu olduğu kesinleşti. Antalya ve Sinop'un fethiyle devlet denizlere açıldı. Bin iki yüz kırk üçteki Kösedağ yenilgisi ise Moğol egemenliğini başlattı."
    },
    {
      type: "compare",
      title: "Haçlı Seferleri",
      left: { label: "Nedenler", items: ["Kudüs'ü alma isteği", "Bizans'ın yardım çağrısı", "Doğu'nun zenginliği", "Papanın otoritesi"] },
      right: { label: "Sonuçlar", items: ["Kilise ve feodalite zayıfladı", "Krallar güçlendi", "Doğu–Batı ticareti arttı", "Rönesans'a zemin hazırlandı"] },
      say: "Haçlı Seferleri dinî, siyasi ve ekonomik nedenlerle başladı. Kudüs kalıcı olarak alınamadı ama Avrupa derinden değişti. Kilise ve feodal beyler zayıfladı, krallar güçlendi, ticaret canlandı ve Avrupa İslam medeniyetinin birikimini tanıdı."
    },
    {
      type: "bullets",
      title: "Moğol istilası ve Türkleşme",
      items: ["Türkmen göçleri hızlandı", "Ahilik: esnaf teşkilatı", "Bacıyan-ı Rum: kadınlar teşkilatı", "Mevlana, Yunus Emre, Hacı Bektaş"],
      say: "Moğol baskısından kaçan Türkmenler, dervişler ve sanatkârlar Anadolu'ya geldi. Böylece Anadolu'nun Türkleşmesi hızlandı. Ahilik esnafı, Bacıyan-ı Rum kadınları örgütledi; Yunus Emre gibi mutasavvıflar da toplumsal birliği güçlendirdi."
    },
    {
      type: "bullets",
      title: "Anadolu beylikleri",
      items: ["Karamanoğulları: Türkçe resmî dil", "Karesioğulları: Osmanlı'ya ilk katılan", "Aydınoğulları: denizcilik", "Osmanoğulları: Bizans sınırında"],
      say: "Kösedağ'dan sonra Anadolu'da yeni beylikler kuruldu. Karamanoğulları Türkçeyi resmî dil ilan etti ve Osmanlı'ya en uzun direnen beylik oldu. Karesioğulları ise Osmanlı'ya katılan ilk beylik olarak Rumeli'ye geçişi kolaylaştırdı."
    },
    {
      type: "example",
      title: "Ferman kimin?",
      q: "1277: “Türk dilinden başka dil kullanılmayacaktır.”",
      a: "Karamanoğlu Mehmet Bey; Türkçe resmî dil oldu.",
      say: "Bu fermanı bin iki yüz yetmiş yedide Karamanoğlu Mehmet Bey yayımladı. Selçuklu döneminde yazışmalarda Farsça, bilimde Arapça ağırlıktaydı. Ferman Türkçeyi devlet ve toplum hayatında ortak dil yapmayı amaçladı."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Malazgirt kapıyı açtı", "Miryokefalon Türk yurdunu kesinleştirdi", "Kösedağ Moğol egemenliğini getirdi", "Karaman 1277: Türkçe resmî dil"],
      say: "Özetleyelim: Malazgirt Anadolu'nun kapısını açtı, Miryokefalon Türk yurdu olduğunu kesinleştirdi. Yassıçemen tamponu kaldırdı, Kösedağ Moğol egemenliğini getirdi. Karamanoğulları Türkçeyi resmî dil ilan etti. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "tarih",
  id: "tar-u5",
  order: 104,
  title: "Beylikten Devlete Osmanlı (1299-1453)",
  grade: 10,
  maarif: "Tarih 10. sınıf, 2. ünite: Beylikten Devlete Osmanlı (1299-1453)"
});

TYT.topic({
  unit: "tar-u5",
  id: "tar-osmanli-kurulus",
  title: "Beylikten Devlete Osmanlı (1299-1453)",
  minutes: 50,
  level: 2,
  freq: 2,
  summary: "Osmanlı Beyliği'nin kısa sürede devlete dönüşmesinin nedenlerini, Osman Bey'den II. Murat'a siyasi gelişmeleri, Ankara Savaşı'nı ve Fetret Devri'ni öğreneceksin.",
  goals: [
    "Osmanlı Beyliği'nin hızla büyümesini sağlayan coğrafi, siyasi ve toplumsal etkenleri açıklar.",
    "İstimalet ve iskân politikalarının fethedilen bölgelerdeki etkilerini yorumlar.",
    "Kuruluş dönemi savaşlarını ve sonuçlarını kronolojik olarak sıralar.",
    "Ankara Savaşı'nın Osmanlı ve Anadolu açısından sonuçlarını değerlendirir."
  ],
  sections: [
    {
      h: "Kuruluş ve başarının nedenleri",
      body: "Oğuzların Kayı boyuna mensup Osmanlılar, Söğüt ve Domaniç çevresinde Bizans sınırında bir **uç beyliği** olarak ortaya çıktı. Osman Bey'in Bizans'a karşı kazandığı **Koyunhisar (Bafeus) Savaşı (1302)** ilk önemli zaferdir; kuruluş tarihi geleneksel olarak 1299 kabul edilir.\n\nBeyliğin kısa sürede devlete dönüşmesinin nedenleri:\n\n- Bizans sınırında olması: gaza anlayışıyla Anadolu'dan gazi ve Türkmenler bu bölgeye aktı.\n- Bizans'ın iç karışıklıkları ve Balkanlardaki siyasi parçalanmışlık.\n- Diğer beyliklerin birbiriyle uğraşması, Moğol baskısından uzak olunması.\n- **İstimalet politikası:** Fethedilen yerlerde halkın dinine, diline ve geleneklerine karışılmadı, vergiler hafifletildi, adaletli davranıldı; böylece halkın gönlü kazanıldı.\n- **İskân politikası:** Anadolu'dan getirilen Türkmenler Rumeli'ye yerleştirildi; fethedilen yerler Türkleştirilerek kalıcı hâle getirildi.\n- Ahilerin, dervişlerin ve gazilerin desteği."
    },
    {
      h: "Orhan Bey ve I. Murat",
      body: "**Orhan Bey (1324–1362)** Bursa'yı alarak (1326) başkent yaptı. Bizans'la ilk meydan savaşı olan **Maltepe (Palekanon, 1329)** kazanıldı; İznik ve İzmit alındı. **Karesi Beyliği**'nin alınmasıyla donanma ve Rumeli'ye geçiş imkânı elde edildi; **Çimpe Kalesi (1353)** Rumeli'deki ilk toprak oldu. İlk Osmanlı parası (akçe) basıldı, ilk medrese İznik'te açıldı, yaya ve müsellem adlı ilk düzenli ordu kuruldu.\n\n**I. Murat (1362–1389)** döneminde Edirne alınıp başkent yapıldı. Balkanlarda Haçlılarla yapılan ilk savaş **Sırpsındığı (1364)** kazanıldı. **I. Kosova (1389)**'da Haçlı ordusu yenildi; ancak I. Murat savaş alanında bir Sırp tarafından şehit edildi. Anadolu'da Germiyan'dan çeyiz yoluyla, Hamitoğullarından satın alma yoluyla toprak kazanıldı.\n\nI. Murat döneminde **pençik sistemi** (savaş esirlerinin beşte birinin devlete ayrılması) ve **Yeniçeri Ocağı** kuruldu, Rumeli Beylerbeyliği oluşturuldu. “Ülke padişah ve oğullarının malıdır” anlayışı benimsendi; böylece kardeşlerin taht hakkı sınırlandı."
    },
    {
      h: "Yıldırım Bayezid ve Ankara Savaşı",
      body: "**Yıldırım Bayezid (1389–1402)** beylikleri alarak Anadolu Türk siyasi birliğini büyük ölçüde sağladı. **İstanbul'u kuşatan ilk Osmanlı padişahıdır**; boğaz kontrolü için Anadolu Hisarı'nı yaptırdı. **Niğbolu (1396)**'da Haçlı ordusunu yendi; Gelibolu'da tersane kurdu ve devşirme sistemini uygulamaya koydu.\n\nDoğu'da güçlenen Timur'la **Ankara Savaşı (1402)**'nda Yıldırım yenildi ve esir düştü. Savaş sırasında Osmanlı ordusundaki Tatar ve beylik askerlerinin Timur tarafına geçmesi yenilgide etkili oldu.\n\nSonuçları:\n\n- Anadolu Türk siyasi birliği bozuldu, beylikler yeniden kuruldu.\n- Yıldırım'ın oğulları arasında taht kavgası yaşandı: **Fetret Devri (1402–1413)**.\n- İstanbul'un fethi gecikti, Bizans'ın ömrü uzadı."
    },
    {
      h: "Fetret'ten II. Kosova'ya",
      body: "**Çelebi Mehmet** 1413'te kardeşlerini yenerek birliği yeniden sağladı; bu yüzden “devletin ikinci kurucusu” sayılır. Şeyh Bedrettin İsyanı onun döneminde bastırıldı.\n\n**II. Murat (1421–1451)** Balkanlarda Macarlarla mücadele etti. İzladi (1443) çatışmalarından sonra Macarlarla on yıllık barış öngören **Edirne–Segedin Antlaşması (1444)** imzalandı ve II. Murat tahtı oğlu II. Mehmet'e bıraktı. Haçlıların antlaşmayı bozması üzerine yeniden ordunun başına geçerek **Varna (1444)**'da Haçlıları yendi. **II. Kosova (1448)** zaferiyle **Balkanlarda Türk hâkimiyeti kesinleşti**; Haçlılar Osmanlıyı Balkanlardan atma umudunu yitirdi ve Osmanlı savunmadan taarruza geçti. Devlet adamı yetiştiren **Enderun**'un temeli de bu dönemde atıldı.\n\n> TYT'de nasıl sorulur? Bir politikanın uygulaması anlatılır (hoşgörü, vergi indirimi, Türkmen yerleştirme) ve hangi kavram olduğu ya da sonucu sorulur."
    }
  ],
  keyPoints: [
    "Koyunhisar (Bafeus, 1302) Bizans'a karşı ilk önemli zaferdir.",
    "Maltepe (1329) Bizans'la ilk meydan savaşı; Çimpe (1353) Rumeli'deki ilk topraktır.",
    "Karesi Beyliği'nin alınması donanma ve Rumeli'ye geçiş imkânı sağladı.",
    "İstimalet: hoşgörü ve adaletle gönül kazanma; iskân: Rumeli'ye Türkmen yerleştirme.",
    "Sırpsındığı (1364) Haçlılarla ilk savaştır; I. Kosova'da (1389) I. Murat şehit oldu.",
    "Pençik sistemi ve Yeniçeri Ocağı I. Murat döneminde kuruldu.",
    "Niğbolu (1396) Haçlı zaferi; Ankara (1402) yenilgisi Fetret Devri'ni başlattı.",
    "Varna (1444) ve II. Kosova (1448) ile Balkanlarda Türk hâkimiyeti kesinleşti."
  ],
  pitfalls: [
    "Bizans'la ilk savaşı (Koyunhisar, 1302) ilk meydan savaşıyla (Maltepe, 1329) karıştırmak.",
    "Haçlılarla ilk savaşı Niğbolu sanmak: ilk savaş Sırpsındığı'dır (1364).",
    "Ankara Savaşı'nı yalnızca askerî yenilgi olarak görmek: Anadolu Türk birliği bozuldu ve İstanbul'un fethi gecikti.",
    "İskânı sıradan bir göç sanmak: amaç fethedilen yerleri Türkleştirip kalıcı kılmaktır."
  ],
  examples: [
    {
      q: "Bizans yönetiminde ağır vergiler ödeyen bir Balkan köyü Osmanlı yönetimine geçtiğinde vergileri hafifliyor, kilisesine dokunulmuyor ve yerel soylulardan bazılarına tımar verilerek yönetimde görev veriliyor. Kısa süre sonra Anadolu'dan getirilen Türkmen aileleri bölgeye yerleştiriliyor. Bu uygulamaları kavramlarla açıklayınız.",
      a: "1. Vergilerin hafifletilmesi, dine ve geleneklere karışılmaması, yerel soyluların yönetime katılması **istimalet politikasıdır**. Amaç halkın gönlünü kazanıp Osmanlı yönetimini benimsetmektir.\n\n2. Anadolu'dan Türkmenlerin getirilip yerleştirilmesi **iskân politikasıdır**. Amaç bölgeyi Türkleştirerek fethi kalıcı kılmaktır.\n\nSonuç: İki politika birlikte, Osmanlı'nın Balkanlarda yüzyıllarca kalıcı olmasını sağlamıştır."
    }
  ],
  quiz: [
    {
      q: "Osmanlılar fethettikleri Balkan topraklarında yerli halkın dinine, diline ve geleneklerine karışmamış, vergileri hafifletmiş ve yerel soyluların bir kısmına tımar vererek onları yönetime katmıştır. Osmanlı'nın bu uygulaması aşağıdakilerden hangisiyle adlandırılır?",
      choices: ["İskân", "İstimalet", "Pençik", "Devşirme", "Müsadere"],
      answer: 1,
      why: "Hoşgörü ve adaletle fethedilen yerlerdeki halkın gönlünü kazanma politikası istimalettir. İskân Türkmenleri yerleştirmek, pençik esirlerin beşte birini almaktır."
    },
    {
      q: "Aşağıdaki gelişmelerden hangisi Osmanlıların Rumeli'ye geçişini doğrudan kolaylaştırmıştır?",
      choices: ["Karesi Beyliği topraklarının alınması", "Maltepe Savaşı'nın kazanılması", "Germiyanoğullarından çeyiz yoluyla toprak alınması", "Bursa'nın başkent yapılması", "Hamitoğullarından toprak satın alınması"],
      answer: 0,
      why: "Çanakkale Boğazı kıyısındaki Karesi Beyliği'nin alınmasıyla Osmanlı, donanma ve denizci kadrolar kazanarak Rumeli'ye geçme imkânı elde etmiştir."
    },
    {
      q: "I. Niğbolu Savaşı\nII. Sırpsındığı Savaşı\nIII. Varna Savaşı\nIV. I. Kosova Savaşı\n\nYukarıdaki savaşların kronolojik sıralaması aşağıdakilerden hangisidir?",
      choices: ["II – I – IV – III", "IV – II – I – III", "II – IV – III – I", "II – IV – I – III", "I – II – IV – III"],
      answer: 3,
      why: "Sırpsındığı 1364, I. Kosova 1389, Niğbolu 1396, Varna 1444'tür. Doğru sıra II – IV – I – III."
    },
    {
      q: "1402'den sonra Osmanlı'ya bağlanmış olan Karamanoğulları, Germiyanoğulları ve Aydınoğulları gibi beylikler yeniden bağımsızlıklarını kazanmış; Yıldırım Bayezid'in oğulları arasında on bir yıl süren bir taht mücadelesi yaşanmıştır. Bu gelişmelerin doğrudan nedeni aşağıdakilerden hangisidir?",
      choices: ["Niğbolu Savaşı", "I. Kosova Savaşı", "Ankara Savaşı'nda Timur'a yenilinmesi", "Varna Savaşı", "Edirne–Segedin Antlaşması'nın bozulması"],
      answer: 2,
      why: "Ankara Savaşı'nda (1402) Timur'a yenilen Osmanlı'da Anadolu Türk birliği bozulmuş ve Fetret Devri (1402–1413) yaşanmıştır."
    },
    {
      q: "Aşağıdakilerden hangisi I. Murat döneminde gerçekleşmemiştir?",
      choices: ["Pençik sisteminin uygulanmaya başlanması", "Yeniçeri Ocağı'nın kurulması", "Rumeli Beylerbeyliği'nin oluşturulması", "Ülkenin padişah ve oğullarının malı sayılması", "İlk Osmanlı medresesinin açılması"],
      answer: 4,
      why: "İlk Osmanlı medresesi Orhan Bey döneminde İznik'te açılmıştır. Diğer gelişmeler I. Murat dönemine aittir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Beylikten Devlete Osmanlı",
      subtitle: "Söğüt'ten Balkanlara",
      say: "Merhaba! Bu derste küçük bir uç beyliğinin yaklaşık bir buçuk yüzyılda nasıl güçlü bir devlete dönüştüğünü öğreneceğiz. İstimalet ve iskân politikaları ile savaşların sırası TYT'nin sevdiği konulardır."
    },
    {
      type: "bullets",
      title: "Başarının nedenleri",
      items: ["Bizans sınırında uç beyliği", "Bizans ve Balkanlarda dağınıklık", "İstimalet: hoşgörü ve adalet", "İskân: Rumeli'ye Türkmen yerleştirme", "Ahi, derviş ve gazi desteği"],
      say: "Osmanlı, Bizans sınırında olduğu için gaza ruhuyla büyüdü. Bizans ve Balkanlar dağınıktı. Fethedilen yerlerde halka hoşgörüyle davranan istimalet politikası ve Rumeli'ye Türkmen yerleştiren iskân politikası başarının anahtarıydı."
    },
    {
      type: "timeline",
      title: "Kuruluştan Niğbolu'ya",
      items: [
        { t: "1302", d: "Koyunhisar: Bizans'a ilk zafer" },
        { t: "1326", d: "Bursa alındı, başkent oldu" },
        { t: "1353", d: "Çimpe: Rumeli'de ilk toprak" },
        { t: "1364", d: "Sırpsındığı: Haçlılarla ilk savaş" },
        { t: "1389", d: "I. Kosova: I. Murat şehit" },
        { t: "1396", d: "Niğbolu: Haçlılar yenildi" }
      ],
      say: "Bin üç yüz ikide Koyunhisar'da Bizans'a ilk zafer kazanıldı. Bursa başkent oldu, Çimpe Kalesi ile Rumeli'ye geçildi. Sırpsındığı Haçlılarla ilk savaştı. Birinci Kosova'da Birinci Murat şehit oldu, Niğbolu'da ise Haçlılar ağır bir yenilgiye uğradı."
    },
    {
      type: "compare",
      title: "Orhan Bey ve I. Murat",
      left: { label: "Orhan Bey", items: ["Bursa başkent", "İlk akçe ve medrese", "Yaya ve müsellem", "Rumeli'ye geçiş"] },
      right: { label: "I. Murat", items: ["Edirne başkent", "Pençik ve Yeniçeri", "Rumeli Beylerbeyliği", "I. Kosova Zaferi"] },
      say: "Orhan Bey döneminde Bursa başkent oldu, ilk akçe basıldı, ilk medrese açıldı ve Rumeli'ye geçildi. Birinci Murat ise Edirne'yi başkent yaptı, pençik sistemiyle Yeniçeri Ocağı'nı kurdu ve ülkenin padişah ile oğullarının malı olduğu anlayışını benimsedi."
    },
    {
      type: "bullets",
      title: "Ankara Savaşı (1402)",
      items: ["Yıldırım, Timur'a yenildi", "Anadolu Türk birliği bozuldu", "Fetret Devri: 1402–1413", "İstanbul'un fethi gecikti"],
      say: "Yıldırım Bayezid Anadolu'da birliği büyük ölçüde sağlamıştı. Ancak bin dört yüz ikide Ankara'da Timur'a yenildi. Beylikler yeniden kuruldu, kardeşler arasında on bir yıl süren Fetret Devri yaşandı ve İstanbul'un fethi gecikti."
    },
    {
      type: "timeline",
      title: "Yeniden yükseliş",
      items: [
        { t: "1413", d: "Çelebi Mehmet birliği sağladı" },
        { t: "1444", d: "Edirne–Segedin Antlaşması" },
        { t: "1444", d: "Varna: Haçlılar yenildi" },
        { t: "1448", d: "II. Kosova: Balkanlar kesinleşti" }
      ],
      say: "Çelebi Mehmet bin dört yüz on üçte birliği yeniden sağladı. İkinci Murat Macarlarla Edirne Segedin Antlaşması'nı imzaladı. Haçlılar antlaşmayı bozunca Varna'da yenildi. İkinci Kosova zaferiyle de Balkanlarda Türk hâkimiyeti kesinleşti."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["İstimalet gönül kazanır, iskân kalıcılaştırır", "Karesi: Rumeli'ye geçiş", "Ankara 1402: Fetret Devri", "II. Kosova 1448: Balkanlar Türk"],
      say: "Özetleyelim: İstimalet halkın gönlünü kazandı, iskân fethi kalıcı kıldı. Karesi'nin alınması Rumeli'ye geçişi sağladı. Ankara yenilgisi Fetret Devri'ni başlattı. İkinci Kosova ise Balkanlarda Türk hâkimiyetini kesinleştirdi. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "tarih",
  id: "tar-u6",
  order: 105,
  title: "Cihan Devleti Osmanlı (1453-1683)",
  grade: 10,
  maarif: "Tarih 10. sınıf, 3. ünite: Cihan Devleti Osmanlı (1453-1683)"
});

TYT.topic({
  unit: "tar-u6",
  id: "tar-osmanli-cihan-devleti",
  title: "Dünya Gücü Osmanlı (1453-1600)",
  minutes: 55,
  level: 2,
  freq: 2,
  summary: "İstanbul'un fethini, Fatih, Yavuz ve Kanuni dönemlerinde Osmanlı'nın üç kıtaya yayılmasını, deniz hâkimiyetini ve XVI. yüzyıl sonuna kadarki önemli antlaşmaları öğreneceksin.",
  goals: [
    "İstanbul'un fethinin nedenlerini ve Türk ve dünya tarihi açısından sonuçlarını açıklar.",
    "Yavuz Sultan Selim'in doğu politikasının siyasi, dinî ve ekonomik sonuçlarını yorumlar.",
    "Kanuni dönemindeki kara ve deniz seferlerini ve antlaşmaları kronolojik olarak sıralar.",
    "Antlaşma maddelerinden Osmanlı'nın uluslararası konumuna dair çıkarım yapar."
  ],
  sections: [
    {
      h: "İstanbul'un fethi (29 Mayıs 1453)",
      body: "II. Mehmet, Anadolu ile Rumeli topraklarını birleştirmek, Bizans'ın Haçlıları kışkırtmasına ve taht kavgalarında şehzadeleri kullanmasına son vermek ve ticaret yollarını denetlemek için İstanbul'u hedefledi. Hazırlık olarak Boğaz'ı denetlemek için **Rumeli Hisarı** yaptırıldı, büyük toplar döküldü, donanma güçlendirildi; kuşatma sırasında gemiler karadan Haliç'e indirildi.\n\nSonuçları:\n\n- Bizans yıkıldı; Anadolu ve Rumeli toprakları birleşti; İstanbul başkent oldu ve Osmanlı **imparatorluk** hâline geldi.\n- Birçok tarihçiye göre **Orta Çağ kapandı, Yeni Çağ başladı.**\n- Surları yıkan topların etkisiyle Avrupa'da kalelerine güvenen **feodal beylerin zayıflama süreci hızlandı.**\n- İtalya'ya giden Bizanslı bilginler Rönesans'a katkıda bulundu.\n- Fatih, Ortodoks Rum Patrikhanesine din özgürlüğü tanıdı; Çandarlı Halil Paşa'nın idamından sonra devşirme kökenli devlet adamları öne çıktı ve merkezî otorite güçlendi."
    },
    {
      h: "Fatih ve II. Bayezid",
      body: "Fatih döneminde Sırbistan, Mora, Bosna ve Anadolu'daki son Rum devleti olan **Trabzon Rum İmparatorluğu (1461)** alındı. **Otlukbeli (1473)**'nde Akkoyunlu hükümdarı Uzun Hasan yenilerek Doğu Anadolu'nun güvenliği sağlandı. **Kırım Hanlığı (1475)** Osmanlı'ya bağlandı ve Karadeniz bir Türk gölü olma yoluna girdi. Fatih'in **Kanunname-i Âl-i Osman** adlı teşkilat kanunnamesi devlet düzenini belirledi; nizam-ı âlem için kardeş katlini kanunlaştırdı.\n\n**II. Bayezid** döneminde şehzade Cem'in Avrupa'da rehin kalması Osmanlı'nın Batı'ya ilerleyişini yavaşlattı. 1492'de İspanya'dan kovulan Yahudiler Osmanlı topraklarına getirildi."
    },
    {
      h: "Yavuz Sultan Selim (1512–1520)",
      body: "Yavuz, Safevilerin Anadolu'daki propaganda ve isyanlarına karşı doğuya yöneldi. **Çaldıran (1514)**'da Şah İsmail'i yendi. **Turnadağ (1515)**'da Dulkadiroğullarını ortadan kaldırarak Anadolu Türk siyasi birliğini büyük ölçüde sağladı. **Mercidabık (1516)** ve **Ridaniye (1517)** savaşlarıyla Memlük Devleti'ni yıktı; Suriye, Filistin, Mısır ve Hicaz Osmanlı'ya geçti.\n\nMısır seferinin sonuçları: **Halifelik Osmanlı'ya geçti** (1517) ve kutsal emanetler İstanbul'a getirildi; Osmanlı İslam dünyasının lideri oldu. Baharat Yolu'nun Akdeniz'e ulaşan kısmı Osmanlı denetimine girdi; devlet nüfusunda Müslümanlar çoğunluğa geçti."
    },
    {
      h: "Kanuni Sultan Süleyman (1520–1566)",
      body: "| Yıl | Gelişme | Önemi |\n| --- | --- | --- |\n| 1521–1522 | Belgrad ve Rodos | Orta Avrupa ve Doğu Akdeniz yolu açıldı |\n| 1526 | Mohaç | Macaristan Osmanlı'ya bağlandı |\n| 1529 | I. Viyana Kuşatması | Başarısız oldu |\n| 1533 | İstanbul Antlaşması | Avusturya arşidükü Osmanlı sadrazamına denk sayıldı |\n| 1538 | Preveze | Barbaros Hayreddin Paşa Haçlı donanmasını yendi; Akdeniz Türk gölü oldu |\n| 1555 | Amasya Antlaşması | Safevilerle ilk resmî antlaşma |\n\nPortekizlilere karşı düzenlenen **Hint Deniz Seferleri** başarılı olamadı; Osmanlı gemileri okyanus koşullarına uygun değildi. Fransa ile Habsburglara karşı yakınlaşıldı; Fransa'ya ticari ayrıcalıklar (kapitülasyonlar) tanınması süreci bu dönemde başladı ve 1569'da resmîleşti. Kanuni, 1566'da Zigetvar seferinde öldü."
    },
    {
      h: "XVI. yüzyılın sonu ve dünyadaki gelişmeler",
      body: "II. Selim ve III. Murat dönemlerinde sadrazam **Sokullu Mehmet Paşa** etkiliydi. Rusya'nın güneye inmesini engellemek, Orta Asya Türkleriyle bağlantı kurmak ve Safevilere karşı yeni bir ulaşım yolu açmak için **Don–Volga Kanalı**; Hint Okyanusu'na çıkıp Portekizlilerle mücadele etmek için **Süveyş Kanalı** projeleri hazırlandı ama gerçekleştirilemedi. Kıbrıs alındı (1571); aynı yıl **İnebahtı**'da Haçlı donanmasına yenilindi, fakat donanma bir kışta yeniden kuruldu. Safevilerle yapılan **Ferhat Paşa Antlaşması (1590)** ile Osmanlı doğuda en geniş sınırlarına ulaştı.\n\nAynı yüzyılda Avrupa'da **Coğrafi Keşifler** ticaret yollarını Atlantik'e kaydırdı; bunun Osmanlı gümrük gelirlerine olumsuz etkisi uzun vadede hissedildi. **Reform** hareketinde Osmanlı, Avrupa'da Katolik birliğini önlemek için Protestanları destekledi."
    }
  ],
  keyPoints: [
    "İstanbul'un fethi (1453): Bizans yıkıldı, Osmanlı imparatorluk oldu, Yeni Çağ başladı.",
    "Otlukbeli (1473) Akkoyunlulara karşı; Kırım (1475) ile Karadeniz Türk gölü olma yoluna girdi.",
    "Çaldıran (1514) Safevi, Turnadağ (1515) Dulkadir, Mercidabık–Ridaniye (1516–1517) Memlük seferleridir.",
    "1517'de halifelik Osmanlı'ya geçti.",
    "Mohaç (1526) Macaristan'ı; İstanbul Antlaşması (1533) Osmanlı'nın Avrupa üstünlüğünü gösterir.",
    "Preveze (1538) zaferi Akdeniz hâkimiyetini; İnebahtı (1571) ilk büyük deniz yenilgisini ifade eder.",
    "Amasya (1555) Safevilerle ilk resmî antlaşma; Ferhat Paşa (1590) doğuda en geniş sınırdır.",
    "Sokullu Mehmet Paşa: Don–Volga ve Süveyş kanal projeleri."
  ],
  pitfalls: [
    "Preveze ile İnebahtı'yı karıştırmak: Preveze zafer (1538), İnebahtı yenilgidir (1571).",
    "Halifeliğin Fatih döneminde alındığını düşünmek: Yavuz'un Mısır seferiyle 1517'de geçti.",
    "Hint Deniz Seferlerini başarılı saymak: Portekizliler Hint Okyanusu'ndan çıkarılamadı.",
    "Coğrafi Keşiflerin Osmanlı'yı hemen etkilediğini sanmak: etkisi uzun vadede ortaya çıktı."
  ],
  examples: [
    {
      q: "1533 İstanbul Antlaşması'nın bir maddesine göre Avusturya arşidükü Ferdinand protokolde Osmanlı padişahına değil, sadrazamına denk sayılmıştır. Bu madde Osmanlı'nın uluslararası konumu hakkında ne söyler?",
      a: "1. Diplomaside eşitlik, devletlerin güç dengesini yansıtır. Bir Avrupa hükümdarının padişahın değil, onun vekili olan sadrazamın muhatabı sayılması Osmanlı'nın **siyasi üstünlüğünü** gösterir.\n\n2. Bu üstünlük Mohaç (1526) zaferi ve Macaristan üzerindeki Osmanlı hâkimiyetine dayanır.\n\nKarşılaştır: 1606 Zitvatorok Antlaşması'nda Avusturya arşidükü padişaha denk sayılacak; bu da dengenin değiştiğini gösterecektir."
    }
  ],
  quiz: [
    {
      q: "1533 İstanbul Antlaşması'na göre Avusturya arşidükü Ferdinand, protokolde Osmanlı sadrazamına denk sayılmıştır. Bu madde aşağıdakilerden hangisinin göstergesidir?",
      choices: ["Avusturya'nın Osmanlı'ya vergi vermeyi bıraktığının", "Osmanlı'nın Avrupa'da toprak kaybettiğinin", "Osmanlı'nın Avusturya'ya kapitülasyon verdiğinin", "Habsburg ailesinin Osmanlı'ya katıldığının", "Osmanlı'nın Avrupa devletleri karşısındaki siyasi üstünlüğünün"],
      answer: 4,
      why: "Avrupa'nın güçlü hanedanlarından birinin temsilcisinin padişaha değil sadrazama denk tutulması Osmanlı'nın siyasi üstünlüğünü gösterir."
    },
    {
      q: "Yavuz Sultan Selim'in Mısır seferi sonucunda aşağıdakilerden hangisi gerçekleşmemiştir?",
      choices: ["Halifeliğin Osmanlı'ya geçmesi", "Kutsal emanetlerin İstanbul'a getirilmesi", "Baharat Yolu'nun Akdeniz'e ulaşan kısmının Osmanlı denetimine girmesi", "Akdeniz'in bir Türk gölü hâline gelmesi", "Osmanlı nüfusunda Müslümanların çoğunluğa geçmesi"],
      answer: 3,
      why: "Akdeniz'in Türk gölü hâline gelmesi Kanuni döneminde, 1538 Preveze Deniz Zaferi ile gerçekleşmiştir."
    },
    {
      q: "Bir Osmanlı sadrazamı, Don ve Volga nehirlerini bir kanalla birleştirerek Rusya'nın güneye inmesini engellemeyi, Orta Asya Türkleriyle bağlantı kurmayı ve Safevilere karşı Kafkasya üzerinden yeni bir ulaşım yolu açmayı amaçlamıştır. Sözü edilen sadrazam ve projenin sonucu aşağıdakilerin hangisinde doğru verilmiştir?",
      choices: ["Çandarlı Halil Paşa – proje tamamlandı", "Sokullu Mehmet Paşa – proje gerçekleştirilemedi", "Pargalı İbrahim Paşa – proje tamamlandı", "Köprülü Mehmet Paşa – proje gerçekleştirilemedi", "Sokullu Mehmet Paşa – proje tamamlandı"],
      answer: 1,
      why: "Don–Volga projesi Sokullu Mehmet Paşa'nındır; çalışmalara başlanmış ancak proje gerçekleştirilememiştir."
    },
    {
      q: "Aşağıdakilerden hangisi Fatih Sultan Mehmet döneminde gerçekleşmiştir?",
      choices: ["Kırım Hanlığı'nın Osmanlı'ya bağlanması", "Halifeliğin Osmanlı'ya geçmesi", "Preveze Deniz Zaferi", "Mohaç Meydan Muharebesi", "Çaldıran Savaşı"],
      answer: 0,
      why: "Kırım Hanlığı 1475'te, Fatih döneminde Osmanlı'ya bağlandı. Halifelik ve Çaldıran Yavuz, Preveze ve Mohaç Kanuni dönemine aittir."
    },
    {
      q: "İstanbul kuşatmasında kullanılan büyük toplar, yüzyıllardır aşılamayan surları yıkmıştır. O dönemde Avrupa'da feodal beyler de güçlerini büyük ölçüde sağlam taş kalelerine borçluydu. Bu bilgilere dayanarak İstanbul'un fethinin aşağıdaki sonuçlarından hangisine ulaşılabilir?",
      choices: ["Osmanlı'nın halifeliği alması", "Bizanslı bilginlerin İtalya'ya gitmesi", "Avrupa'da feodalitenin zayıflama sürecinin hızlanması", "Anadolu ve Rumeli topraklarının birleşmesi", "Ortodoks Patrikhanesine din özgürlüğü tanınması"],
      answer: 2,
      why: "Topların kale surlarını yıkabildiğinin görülmesi, gücünü kalelere dayandıran feodal beylerin zayıflamasını hızlandırmıştır. Diğer seçenekler metindeki bilgilerle ilişkili değildir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Dünya Gücü Osmanlı",
      subtitle: "1453'ten 1600'e",
      say: "Merhaba! Bu derste İstanbul'un fethinden on altıncı yüzyılın sonuna kadar Osmanlı'nın nasıl bir dünya gücüne dönüştüğünü göreceğiz. Fatih, Yavuz ve Kanuni dönemlerinin savaşları ve antlaşmaları sınavın gözdesidir."
    },
    {
      type: "steps",
      title: "Fethe hazırlık",
      items: ["Rumeli Hisarı yapıldı", "Büyük toplar döküldü", "Donanma güçlendirildi", "Gemiler karadan Haliç'e indirildi"],
      say: "Fatih önce Boğaz'ı denetlemek için Rumeli Hisarı'nı yaptırdı. Surları yıkacak büyük toplar döktürdü ve donanmayı güçlendirdi. Kuşatma sırasında gemileri karadan yürüterek Haliç'e indirdi ve bin dört yüz elli üçte şehri fethetti."
    },
    {
      type: "bullets",
      title: "Fethin sonuçları",
      items: ["Bizans yıkıldı, Yeni Çağ başladı", "Anadolu ve Rumeli birleşti", "Osmanlı imparatorluk oldu", "Toplar feodaliteyi sarstı", "Patrikhaneye din özgürlüğü"],
      say: "Fetihle Bizans yıkıldı ve birçok tarihçiye göre Yeni Çağ başladı. Anadolu ile Rumeli birleşti, Osmanlı bir imparatorluğa dönüştü. Surları yıkan toplar Avrupa'da feodal beylerin gücünü sarstı. Fatih Ortodoks patrikhanesine de din özgürlüğü tanıdı."
    },
    {
      type: "timeline",
      title: "Yavuz'un doğu seferleri",
      items: [
        { t: "1514", d: "Çaldıran: Safeviler yenildi" },
        { t: "1515", d: "Turnadağ: Dulkadiroğulları alındı" },
        { t: "1516", d: "Mercidabık: Memlükler yenildi" },
        { t: "1517", d: "Ridaniye: halifelik Osmanlı'ya geçti" }
      ],
      say: "Yavuz Sultan Selim önce Çaldıran'da Safevileri yendi, ardından Dulkadiroğullarını alarak Anadolu'da birliği büyük ölçüde sağladı. Mercidabık ve Ridaniye ile Memlükleri yıktı. Bin beş yüz on yedide halifelik Osmanlı'ya geçti."
    },
    {
      type: "timeline",
      title: "Kanuni dönemi",
      items: [
        { t: "1526", d: "Mohaç: Macaristan bağlandı" },
        { t: "1529", d: "I. Viyana Kuşatması" },
        { t: "1533", d: "İstanbul Antlaşması" },
        { t: "1538", d: "Preveze: Akdeniz Türk gölü" },
        { t: "1555", d: "Amasya: Safevilerle ilk antlaşma" }
      ],
      say: "Kanuni döneminde Mohaç ile Macaristan bağlandı. Viyana kuşatıldı ama alınamadı. İstanbul Antlaşması'yla Avusturya arşidükü sadrazama denk sayıldı. Preveze'de Barbaros Hayreddin Paşa Akdeniz'i Türk gölüne çevirdi. Amasya ise Safevilerle ilk resmî antlaşmadır."
    },
    {
      type: "compare",
      title: "Preveze ve İnebahtı",
      left: { label: "Preveze (1538)", items: ["Barbaros Hayreddin Paşa", "Haçlı donanması yenildi", "Akdeniz Türk gölü oldu"] },
      right: { label: "İnebahtı (1571)", items: ["Haçlı donanmasına yenilgi", "İlk büyük deniz yenilgisi", "Donanma bir kışta yenilendi"] },
      say: "Bu iki deniz savaşını karıştırma. Preveze bin beş yüz otuz sekizde kazanılan büyük bir zaferdir. İnebahtı ise bin beş yüz yetmiş birde Osmanlı donanmasının uğradığı ilk büyük yenilgidir; ama donanma bir kış içinde yeniden kuruldu."
    },
    {
      type: "bullets",
      title: "Yüzyılın sonu",
      items: ["Don–Volga kanal projesi", "Süveyş kanal projesi", "Ferhat Paşa: doğuda en geniş sınır", "Keşifler: ticaret yolları kaydı"],
      say: "Sadrazam Sokullu Mehmet Paşa, Don ile Volga'yı ve Süveyş'i kanallarla bağlamayı planladı ama projeler gerçekleşmedi. Ferhat Paşa Antlaşması'yla doğuda en geniş sınırlara ulaşıldı. Coğrafi Keşifler ise ticaret yollarını uzun vadede Osmanlı'nın aleyhine değiştirdi."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["1453: Yeni Çağ, imparatorluk", "1517: halifelik Osmanlı'da", "1533: Avusturya sadrazama denk", "Preveze zafer, İnebahtı yenilgi"],
      say: "Özetleyelim: İstanbul'un fethiyle Osmanlı imparatorluk oldu. Yavuz'un Mısır seferiyle halifelik Osmanlı'ya geçti. İstanbul Antlaşması Osmanlı'nın Avrupa'daki üstünlüğünü gösterir. Preveze zaferdir, İnebahtı yenilgidir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "tar-u6",
  id: "tar-osmanli-teskilat-medeniyet",
  title: "Osmanlı Kültür ve Medeniyeti (Klasik Dönem)",
  minutes: 55,
  level: 2,
  freq: 3,
  summary: "Osmanlı'da hükümdarlık anlayışını, saray ve Divan-ı Hümayun'u, taşra teşkilatını, tımar ve millet sistemlerini, orduyu, ekonomiyi ve eğitim kurumlarını öğreneceksin.",
  goals: [
    "Osmanlı'da veraset usulünün zaman içindeki değişimini açıklar.",
    "Divan-ı Hümayun üyelerini görevleriyle eşleştirir.",
    "Tımar sisteminin askerî, ekonomik ve yönetimsel işlevlerini yorumlar.",
    "Millet sistemini ve askerî–reaya ayrımını toplum yapısı üzerinden değerlendirir."
  ],
  sections: [
    {
      h: "Devlet anlayışı ve veraset",
      body: "Osmanlı'da hükümdar, Türk-İslam geleneğine uygun olarak adaleti sağlamak ve **nizam-ı âlemi** (dünya düzenini) korumakla yükümlü sayılırdı. Tahta geçiş usulü zamanla değişti:\n\n- Kuruluşta ülke, eski Türk geleneğine göre hanedanın ortak malı kabul ediliyordu.\n- **I. Murat** döneminde ülke padişah ve oğullarının malı sayıldı.\n- **Fatih**, devletin bölünmesini önlemek için kardeş katlini kanunnamesine koydu.\n- **I. Ahmet** döneminden itibaren hanedanın en yaşlı üyesinin tahta geçtiği **ekberiyet** usulü yerleşti.\n\nŞehzadeler bir **lala** gözetiminde sancaklarda yönetim tecrübesi kazanırdı. Bu uygulama III. Mehmet'ten sonra kaldırıldı ve şehzadeler sarayda yetiştirilmeye başlandı; böylece tahta yönetim deneyimi olmayan padişahlar geçti."
    },
    {
      h: "Saray ve Divan-ı Hümayun",
      body: "Saray; devlet işlerinin görüldüğü **Birun** (dış saray), padişahın özel yaşamının geçtiği ve devlet adamı yetiştiren **Enderun** (iç saray) ile **Harem**'den oluşurdu.\n\nDevlet işlerinin görüşüldüğü en yüksek kurul **Divan-ı Hümayun**'du. Orhan Bey döneminde kuruldu; Fatih'e kadar divana padişah, Fatih'ten sonra **sadrazam** başkanlık etti. Son kararı padişah verirdi.\n\n| Üye | Görevi |\n| --- | --- |\n| Sadrazam | Padişahın mutlak vekili; mühr-i hümayunu taşır |\n| Kubbealtı vezirleri | Sadrazama yardım eder |\n| Kazasker | Yargı ve eğitim; kadı ve müderris atamaları |\n| Defterdar | Maliye ve hazine |\n| Nişancı | Fermanlara tuğra çeker; toprak (tahrir) kayıtlarını tutar |\n| Kaptan-ı derya | Donanma ve denizcilik |\n\n> Dikkat: **Şeyhülislam** divanın sürekli üyesi değildi; gerektiğinde fetva verirdi. Yeniçeri ağası ise yalnızca vezir rütbesindeyse divana katılırdı."
    },
    {
      h: "Taşra teşkilatı ve tımar sistemi",
      body: "Taşra; **eyalet** (beylerbeyi), **sancak** (sancakbeyi), **kaza** (kadı) ve köy olarak örgütlendi. Kadı, yargının yanında belediye ve yönetim işlerine de bakardı.\n\n- **Tımarlı eyaletler:** Anadolu ve Rumeli gibi tımar sisteminin uygulandığı yerler.\n- **Salyaneli eyaletler:** Mısır, Bağdat, Yemen, Cezayir gibi uzak bölgeler. Tımar uygulanmaz; vergiler toplanır, giderler düşüldükten sonra kalanı her yıl **salyane** olarak İstanbul'a gönderilirdi.\n- **Bağlı yönetimler:** Kırım Hanlığı, Eflak, Boğdan ve Erdel gibi iç işlerinde serbest, Osmanlı'ya vergi veren ya da asker gönderen bölgeler.\n\n**Tımar (dirlik) sistemi**, devlete ait **miri** toprakların vergi gelirinin hizmet karşılığında asker ve görevlilere bırakılmasıdır. Geliri en yüksek dirlik **has**, orta olan **zeamet**, en düşük olan **tımar**dır. Tımarlı sipahi vergiyi toplar, gelirine göre **cebelü** adı verilen atlı asker yetiştirir ve bölgenin güvenliğini sağlardı. Köylü toprağın mülkiyetine değil **kullanım hakkına** sahipti; toprağı satamaz, vakfedemezdi; geçerli bir sebep olmadan üç yıl üst üste boş bırakırsa toprak elinden alınırdı.\n\nSistem sayesinde hazineden para çıkmadan büyük bir ordu beslendi, üretim süreklilik kazandı ve taşrada güvenlik sağlandı."
    },
    {
      h: "Toplum yapısı ve millet sistemi",
      body: "Padişahın yönetme yetkisi verdiği **askerîler** (seyfiye: yönetim ve ordu; ilmiye: din, yargı ve eğitim; kalemiye: bürokrasi) vergi vermezdi. Üretimle uğraşan ve vergi veren halka ise **reaya** denirdi.\n\n**Millet sistemi**, toplumun etnik kökene göre değil **dinî inanca** göre örgütlenmesidir: Müslümanlar, Rum Ortodokslar, Ermeniler ve Yahudiler. Gayrimüslimler kendi din adamlarının önderliğinde ibadet, eğitim ve evlilik, miras gibi aile hukuku işlerinde serbestti. Gayrimüslim erkekler askerlik yapmaz, bunun karşılığında **cizye** öderdi. Bu düzen, çok dinli bir toplumda uzun süre barış sağladı."
    },
    {
      h: "Ordu, ekonomi ve eğitim",
      body: "**Kapıkulu askerleri** (yeniçeri, kapıkulu süvarileri, topçu, cebeci) merkezde bulunan ve üç ayda bir **ulufe** denilen maaş alan sürekli askerlerdi. Bunların çoğu, Hristiyan ailelerden alınan çocukların Türk ailelerin yanında ve **Acemi Oğlanlar Ocağı**'nda yetiştirildiği **devşirme** sistemiyle sağlanırdı. **Eyalet askerlerinin** en kalabalık bölümünü tımarlı sipahiler oluştururdu.\n\nEkonominin temeli tarımdı. Şehirlerde üretimi Ahilik geleneğinin devamı olan **loncalar** düzenlerdi: Malın kalitesi ve miktarı belirlenir, meslek çırak-kalfa-usta sırasıyla öğretilirdi. Devlet, halkın ihtiyaçlarını uygun fiyatla karşılamak için **narh** (resmî satış fiyatı) koyar, çarşıyı **muhtesip** denetlerdi. Başlıca vergiler **öşür** (Müslüman köylüden ürünün onda biri), **haraç** (gayrimüslimin toprak vergisi), **cizye** ve olağanüstü durumlarda alınan **avarız**dı.\n\nEğitimin ilk basamağı **sıbyan mektepleriydi**. Din, hukuk ve bilim **medreselerde** okutulurdu; Fatih **Sahn-ı Seman**, Kanuni **Süleymaniye** medreselerini kurdu. **Enderun** ise yetenekli devşirme gençleri devlet adamı olarak yetiştirirdi. Cami, imaret, çeşme ve kervansaray gibi hizmetleri **vakıflar** sağlardı.\n\n> TYT'de nasıl sorulur? Bir kurumun işleyişi kısa bir metinle anlatılır; hangi kurum olduğu ya da hangi amaca hizmet ettiği sorulur."
    }
  ],
  keyPoints: [
    "Veraset: hanedanın ortak malı → padişah ve oğullarının malı (I. Murat) → ekberiyet (I. Ahmet).",
    "Fatih'ten sonra Divan-ı Hümayun'a sadrazam başkanlık etti; şeyhülislam divanın sürekli üyesi değildi.",
    "Nişancı tuğra ve toprak kayıtlarından, defterdar maliyeden, kazasker yargı ve eğitimden sorumludur.",
    "Taşra: eyalet–sancak–kaza–köy; kazanın yöneticisi ve yargıcı kadıdır.",
    "Salyaneli eyaletlerde tımar uygulanmaz; vergi geliri yıllık olarak merkeze gönderilir.",
    "Tımarda toprağın mülkiyeti devletin, kullanım hakkı köylünün, vergi geliri sipahinindir.",
    "Millet sistemi dine dayanır; gayrimüslimler cizye öder, aile hukukunda serbesttir.",
    "Lonca kalite ve üretimi düzenler; narh devletin koyduğu fiyattır, muhtesip çarşıyı denetler.",
    "Enderun devlet adamı, medrese âlim, Acemi Oğlanlar Ocağı yeniçeri yetiştirir."
  ],
  pitfalls: [
    "Millet sistemini etnik kökene dayalı sanmak: ayrım dine göredir.",
    "Şeyhülislamı Divan-ı Hümayun'un sürekli üyesi saymak.",
    "Tımarlı sipahiyi toprağın sahibi sanmak: toprak devletindir, sipahi yalnızca vergi gelirini kullanır.",
    "Salyaneli eyaletlerde de tımar uygulandığını düşünmek."
  ],
  examples: [
    {
      q: "Bir Osmanlı köyünde Ali, babasından kalan tarlayı işlemekte ve ürününün bir kısmını vergi olarak bölgedeki tımarlı sipahiye vermektedir. Ali tarlasını satabilir mi? Bu düzenin devlete sağladığı yararları açıklayınız.",
      a: "1. Tarla **miri arazidir**; mülkiyeti devlete aittir. Ali'nin yalnızca kullanım hakkı vardır ve bu hak babadan oğula geçer. Bu yüzden tarlayı **satamaz** ve vakfedemez.\n\n2. Sipahi topladığı vergiyle kendini ve cebelülerini donatır; devlet hazineden para harcamadan büyük bir **atlı orduya** sahip olur.\n\n3. Toprağını boş bırakan köylünün elinden toprak alınabildiği için **üretim süreklilik** kazanır; sipahi bölgede yaşadığı için **güvenlik** de sağlanır.\n\nSonuç: Tımar sistemi askerî, ekonomik ve yönetimsel işlevleri bir arada yürüten bir düzendir."
    }
  ],
  quiz: [
    {
      q: "Divan-ı Hümayun üyelerinden biri; padişahın fermanlarına tuğra çekmek, fethedilen toprakların kayıtlarını tutmak ve kanunları hazırlamakla görevlidir. Sözü edilen divan üyesi aşağıdakilerden hangisidir?",
      choices: ["Defterdar", "Kazasker", "Nişancı", "Kaptan-ı derya", "Sadrazam"],
      answer: 2,
      why: "Tuğra çekmek ve tahrir (toprak) kayıtlarını tutmak nişancının görevidir. Defterdar maliyeden, kazasker yargı ve eğitimden sorumludur."
    },
    {
      q: "XVI. yüzyılda Mısır'da tımar sistemi uygulanmamıştır. Bölgenin vergileri devlet görevlilerince toplanmış, asker ve memur maaşları ile yerel giderler düşüldükten sonra kalan para her yıl İstanbul'a gönderilmiştir. Bu bilgilere göre Mısır, Osmanlı taşra teşkilatında aşağıdakilerden hangisine örnektir?",
      choices: ["Salyaneli eyalet", "Tımarlı eyalet", "Bağlı hanlık", "Vakıf arazisi", "Mülk arazi"],
      answer: 0,
      why: "Tımar uygulanmayan, vergilerin toplanıp giderler düşüldükten sonra yıllık olarak merkeze gönderildiği eyaletlere salyaneli (yıllıklı) eyalet denir."
    },
    {
      q: "Aşağıdakilerden hangisi tımar sisteminin sağladığı yararlardan biri değildir?",
      choices: ["Hazineden para harcanmadan büyük bir ordu beslenmesi", "Tarımsal üretimin sürekliliğinin sağlanması", "Taşrada güvenliğin sağlanması", "Vergilerin yerinde toplanması", "Toprak mülkiyetinin köylülere devredilmesi"],
      answer: 4,
      why: "Tımar sisteminde toprağın mülkiyeti devlette kalır; köylü yalnızca kullanım hakkına sahiptir. Diğer seçenekler sistemin yararlarıdır."
    },
    {
      q: "XVII. yüzyılda İstanbul'da yaşayan Rum Ortodoks bir ailenin miras anlaşmazlığını patrikhane çözmüş; aynı mahallede yaşayan Müslüman bir ailenin benzer davasına ise kadı bakmıştır. Bu durum aşağıdakilerden hangisinin göstergesidir?",
      choices: ["Osmanlı'da hukuk birliğinin sağlandığının", "Gayrimüslimlere aile hukuku alanında özerklik tanındığının", "Kadıların yalnızca ceza davalarına baktığının", "Toplumun etnik kökene göre örgütlendiğinin", "Gayrimüslimlerin askerlik yaptığının"],
      answer: 1,
      why: "Millet sisteminde gayrimüslimler evlilik ve miras gibi aile hukuku işlerini kendi din kurumlarında çözerdi. Bu, hukuk birliğinin değil, dine dayalı bir özerkliğin göstergesidir."
    },
    {
      q: "Bir Osmanlı çarşısında ekmeği devletin belirlediği fiyatın üzerinde ve eksik ağırlıkla satan bir fırıncı, muhtesip tarafından cezalandırılmıştır. Bu uygulamanın temel amacı aşağıdakilerden hangisidir?",
      choices: ["Dış ticareti artırmak", "Esnafın sermaye birikimini hızlandırmak", "Loncaları kaldırmak", "Halkın temel ihtiyaçlarını uygun fiyat ve kaliteyle karşılamak", "Gayrimüslim tüccarları korumak"],
      answer: 3,
      why: "Narh ve muhtesip denetimi, halkın temel ihtiyaçlarını uygun fiyatla ve yeterli kalitede bulabilmesi için uygulanırdı."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Osmanlı Kültür ve Medeniyeti",
      subtitle: "Devlet, toplum ve ekonomi",
      say: "Merhaba! Bu derste Osmanlı Devleti'nin klasik döneminde devletin nasıl yönetildiğini, toplumun nasıl örgütlendiğini ve ekonominin nasıl işlediğini öğreneceğiz. Divan, tımar ve millet sistemi TYT'nin en sevdiği kavramlardır."
    },
    {
      type: "timeline",
      title: "Veraset usulünün değişimi",
      items: [
        { t: "Kuruluş", d: "Ülke hanedanın ortak malı" },
        { t: "I. Murat", d: "Ülke padişah ve oğullarının malı" },
        { t: "Fatih", d: "Kardeş katli kanunnameye girdi" },
        { t: "I. Ahmet", d: "Ekberiyet: en yaşlı üye tahta" }
      ],
      say: "Kuruluşta ülke, eski Türk geleneğine göre hanedanın ortak malıydı. Birinci Murat döneminde ülke padişah ve oğullarının malı sayıldı. Fatih, devletin bölünmemesi için kardeş katlini kanunnameye koydu. Birinci Ahmet'ten itibaren ise hanedanın en yaşlı üyesinin tahta geçtiği ekberiyet usulü yerleşti."
    },
    {
      type: "bullets",
      title: "Divan-ı Hümayun",
      items: ["Sadrazam: padişahın mutlak vekili", "Kazasker: yargı ve eğitim", "Defterdar: maliye", "Nişancı: tuğra ve toprak kayıtları", "Kaptan-ı derya: donanma"],
      say: "Divan-ı Hümayun devlet işlerinin görüşüldüğü en yüksek kuruldu. Fatih'ten sonra divana sadrazam başkanlık etti. Kazasker yargı ve eğitimle, defterdar maliyeyle, nişancı tuğra ve toprak kayıtlarıyla ilgilenirdi. Şeyhülislamın divanın sürekli üyesi olmadığını da unutma."
    },
    {
      type: "compare",
      title: "Eyalet türleri",
      left: { label: "Tımarlı eyalet", items: ["Anadolu ve Rumeli", "Tımar sistemi uygulanır", "Dirlik sahipleri asker besler"] },
      right: { label: "Salyaneli eyalet", items: ["Mısır, Bağdat, Yemen", "Tımar uygulanmaz", "Vergi yıllık olarak gönderilir"] },
      say: "Anadolu ve Rumeli gibi tımarlı eyaletlerde vergi gelirleri dirlik sahiplerine bırakılırdı. Mısır, Bağdat ve Yemen gibi uzak salyaneli eyaletlerde ise tımar uygulanmaz, vergiler toplanıp giderler düşüldükten sonra kalanı her yıl İstanbul'a gönderilirdi."
    },
    {
      type: "steps",
      title: "Tımar sistemi nasıl işler?",
      items: ["Toprağın mülkiyeti devlettedir", "Vergi geliri sipahiye bırakılır", "Sipahi cebelü yetiştirir", "Köylü toprağı işler, vergisini öder"],
      say: "Tımar sisteminde toprağın sahibi devlettir. Devlet, toprağın vergi gelirini sipahiye bırakır. Sipahi bu gelirle kendini ve cebelü denilen atlı askerleri donatır. Köylü toprağı işler ama satamaz. Böylece hazineden para çıkmadan büyük bir ordu beslenir."
    },
    {
      type: "bullets",
      title: "Toplum ve millet sistemi",
      items: ["Askerî: yönetenler, vergi vermez", "Reaya: üreten ve vergi veren halk", "Millet: dine göre örgütlenme", "Gayrimüslimler cizye öder"],
      say: "Osmanlı toplumunda yönetenlere askerî, üreten ve vergi veren halka reaya denirdi. Millet sistemi toplumu etnik kökene göre değil dine göre örgütledi. Gayrimüslimler kendi din adamlarının önderliğinde ibadet, eğitim ve aile hukuku işlerinde serbestti."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Fatih'ten sonra divanın başı sadrazam", "Tımarda mülkiyet devletin", "Millet sistemi dine dayanır", "Enderun devlet adamı yetiştirir"],
      say: "Özetleyelim: Fatih'ten sonra divana sadrazam başkanlık etti. Tımar sisteminde toprağın mülkiyeti devlette, kullanım hakkı köylüdeydi. Millet sistemi dine dayanıyordu. Enderun devlet adamı, medrese ise âlim yetiştiriyordu. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "tarih",
  id: "tar-u7",
  order: 106,
  title: "Değişen Dünyada Osmanlı Devleti (1683-1789)",
  grade: 11,
  maarif: "Tarih 11. sınıf, 1. ünite: Değişen Dünyada Osmanlı Devleti (1683-1789)"
});

TYT.topic({
  unit: "tar-u7",
  id: "tar-osmanli-degisim-17-18",
  title: "Değişen Dünyada Osmanlı (XVII–XVIII. Yüzyıl)",
  minutes: 55,
  level: 2,
  freq: 2,
  summary: "XVII. yüzyılda Osmanlı'nın iç ve dış sorunlarını, ıslahat girişimlerini, Zitvatorok'tan Küçük Kaynarca'ya önemli antlaşmaları ve Lale Devri ile başlayan Batı'yı örnek alma sürecini öğreneceksin.",
  goals: [
    "XVII. yüzyılda Osmanlı'da yaşanan siyasi, askerî ve ekonomik sorunların nedenlerini açıklar.",
    "XVII. ve XVIII. yüzyıl ıslahatlarını amaç ve yöntem bakımından karşılaştırır.",
    "Antlaşma maddelerinden Osmanlı'nın uluslararası konumundaki değişime dair çıkarım yapar.",
    "Önemli antlaşmaları kronolojik olarak sıralar."
  ],
  sections: [
    {
      h: "XVII. yüzyılda sorunlar",
      body: "Avrupa'da bilim, teknoloji ve ticaret hızla gelişirken Osmanlı'da çeşitli sorunlar ortaya çıktı. Geleneksel tarih yazımında bu dönem \"duraklama\" olarak adlandırılır; günümüzde daha çok bir **değişim ve dönüşüm** süreci olarak değerlendirilir.\n\n- **Yönetimde:** Şehzadelerin sancağa çıkarılmaması tecrübesiz padişahları tahta getirdi; saray çevresinin yönetime etkisi arttı.\n- **Orduda:** Yeniçeri Ocağı'na devşirme dışından asker alınmaya başlandı, disiplin bozuldu ve isyanlar sıklaştı. **II. Osman (Genç Osman)**, yeniçeriler tarafından öldürülen ilk padişah oldu (1622).\n- **Ekonomide:** Coğrafi Keşiflerle ticaret yollarının Atlantik'e kayması gümrük gelirlerini azalttı; Amerika'dan Avrupa'ya akan değerli madenler fiyat artışlarına yol açtı. Tımar sistemi bozuldu, vergi toplama hakkının peşin para karşılığında satıldığı **iltizam** yaygınlaştı.\n- **Toplumda:** Anadolu'daki **Celali isyanları** köylünün toprağını terk etmesine ve üretimin düşmesine neden oldu."
    },
    {
      h: "XVII. yüzyıl ıslahatları ve antlaşmaları",
      body: "XVII. yüzyıl ıslahatçıları sorunların kaynağını **eski kanunlara uyulmamasında** gördü ve Kanuni dönemi düzenine dönmeyi amaçladı. **IV. Murat** sert önlemlerle otoriteyi sağladı; **Koçi Bey** ona sorunları ve çözüm önerilerini anlatan bir risale sundu. **Tarhuncu Ahmet Paşa** ilk denk bütçeyi hazırladı. **Köprülü Mehmet Paşa** sadrazamlığı, işlerine karışılmaması şartıyla kabul etti. Bu ıslahatlar baskıya ve kişilere dayandığı için kalıcı olmadı.\n\n| Antlaşma | Taraf | Önemi |\n| --- | --- | --- |\n| Zitvatorok (1606) | Avusturya | Avusturya arşidükü Osmanlı padişahına denk sayıldı |\n| Kasr-ı Şirin (1639) | Safevi Devleti | Bugünkü Türkiye–İran sınırı büyük ölçüde belirlendi |\n| Bucaş (1672) | Lehistan | Podolya alındı; batıda en geniş sınırlara ulaşıldı |\n\n**II. Viyana Kuşatması (1683)** başarısız oldu. Avusturya, Lehistan, Venedik ve daha sonra Rusya'nın katıldığı **Kutsal İttifak** ile uzun savaşlar başladı."
    },
    {
      h: "Karlofça'dan Belgrad'a (1699–1739)",
      body: "**Karlofça Antlaşması (1699)** ile Macaristan ve Erdel'in büyük bölümü Avusturya'ya, Podolya Lehistan'a, Mora ve Dalmaçya kıyıları Venedik'e bırakıldı. Osmanlı ilk kez büyük çapta toprak kaybetti ve Batı'da savunmaya geçti. Rusya ile yapılan **İstanbul Antlaşması (1700)** ile Azak Rusya'ya verildi.\n\n**Prut Antlaşması (1711)** ile Azak geri alındı. **Pasarofça Antlaşması (1718)** ile Mora Venedik'ten geri alındı ama Belgrad Avusturya'ya bırakıldı. Bu antlaşmayla başlayan **Lale Devri (1718–1730)**, III. Ahmet ve Sadrazam Nevşehirli Damat İbrahim Paşa döneminde barış ve yeniliklerle geçti:\n\n- Avrupa'yı tanımak için **geçici elçiler** gönderildi (Yirmisekiz Mehmet Çelebi, Paris).\n- **İbrahim Müteferrika** ilk Türk matbaasını kurdu.\n- Yangınlar için **Tulumbacı Ocağı** kuruldu; Doğu ve Batı eserlerini çevirmek için tercüme heyeti oluşturuldu.\n\nLale Devri, **Patrona Halil İsyanı (1730)** ile sona erdi. **Belgrad Antlaşması (1739)** ile Belgrad geri alındı; arabuluculuk yapan Fransa'ya verilen kapitülasyonlar 1740'ta süresiz hâle getirildi."
    },
    {
      h: "Küçük Kaynarca ve XVIII. yüzyıl ıslahatları",
      body: "Osmanlı–Rus Savaşı sırasında Rus donanması **Çeşme**'de Osmanlı donanmasını yaktı (1770). Savaş, **Küçük Kaynarca Antlaşması (1774)** ile bitti:\n\n- **Kırım bağımsız** oldu; Osmanlı, Kırım halkıyla halife sıfatıyla yalnızca dinî bağını korudu. Halifelik ilk kez siyasi bir araç olarak kullanıldı.\n- Rusya, Osmanlı'daki **Ortodoksları koruma** iddiasıyla iç işlere karışma fırsatı buldu.\n- Rusya Karadeniz'de ticaret gemisi bulundurma ve istediği yerde konsolosluk açma hakkı kazandı.\n- Osmanlı ilk kez **savaş tazminatı** ödedi.\n\nRusya 1783'te Kırım'ı ilhak etti; **Yaş Antlaşması (1792)** ile Osmanlı bunu tanımak zorunda kaldı.\n\nXVIII. yüzyıl ıslahatları **Batı'nın üstünlüğünü kabul ederek** onu örnek aldı ve daha çok **askerî** alanda yoğunlaştı: I. Mahmut döneminde Humbaracı Ahmet Paşa Humbaracı Ocağı'nı düzenledi; III. Mustafa döneminde **Mühendishane-i Bahri-i Hümayun** (1773) açıldı. Ancak yenilikler halka yayılmadı ve yeniçerilerin direnciyle karşılaştı.\n\n> TYT'de nasıl sorulur? Bir antlaşmanın maddeleri verilir; bu maddelerden çıkarılabilecek sonuç (toprak kaybı, iç işlere karışma, diplomatik konum) sorulur."
    }
  ],
  keyPoints: [
    "II. Osman, yeniçeriler tarafından öldürülen ilk padişahtır (1622).",
    "XVII. yüzyıl ıslahatları gelenekçi ve baskıcıdır; amaç Kanuni dönemi düzenine dönmektir.",
    "Zitvatorok (1606): Avusturya arşidükü Osmanlı padişahına denk sayıldı.",
    "Kasr-ı Şirin (1639): bugünkü Türkiye–İran sınırına büyük ölçüde temel oluşturdu.",
    "Karlofça (1699): ilk büyük toprak kaybı; Batı'da savunmaya geçiş.",
    "Lale Devri (1718–1730): geçici elçilikler, matbaa, Tulumbacı Ocağı; Patrona Halil İsyanı ile bitti.",
    "Belgrad (1739): Fransa'nın kapitülasyonları 1740'ta süresiz hâle geldi.",
    "Küçük Kaynarca (1774): Kırım bağımsız, ilk savaş tazminatı, Rusya'ya Ortodoksları koruma bahanesi.",
    "XVIII. yüzyıl ıslahatlarında Batı örnek alındı; ıslahatlar daha çok askerî alandaydı."
  ],
  pitfalls: [
    "XVII. yüzyıl ıslahatlarını Batı'yı örnek alan ıslahatlar sanmak: Batı XVIII. yüzyılda örnek alındı.",
    "Zitvatorok ile 1533 İstanbul Antlaşması'nı karıştırmak: 1533'te arşidük sadrazama, 1606'da padişaha denk sayıldı.",
    "Kırım'ın Küçük Kaynarca ile Rusya'ya geçtiğini sanmak: Kırım 1774'te bağımsız oldu, 1783'te Rusya ilhak etti.",
    "Lale Devri yeniliklerinin halka yayıldığını düşünmek: yenilikler büyük ölçüde İstanbul ve saray çevresinde kaldı."
  ],
  examples: [
    {
      q: "IV. Murat'ın ıslahatları ile Lale Devri'nde yapılan yenilikleri; sorunun kaynağı, örnek alınan model ve yöntem bakımından karşılaştırınız.",
      a: "| Ölçüt | XVII. yüzyıl (IV. Murat) | XVIII. yüzyıl (Lale Devri) |\n| --- | --- | --- |\n| Sorunun kaynağı | Eski kanunlara uyulmaması | Batı karşısında geri kalma |\n| Örnek alınan model | Kanuni dönemi düzeni | Avrupa |\n| Yöntem | Baskı ve sert cezalar | Elçilik, matbaa, yeni kurumlar |\n\nSonuç: XVII. yüzyılda çözüm geçmişte, XVIII. yüzyılda Batı'da arandı. İki dönemde de ıslahatlar padişah ve sadrazamların kişisel gücüne bağlı kaldığı için kalıcı olmadı."
    }
  ],
  quiz: [
    {
      q: "Bu antlaşmayla Osmanlı Devleti; Macaristan ve Erdel'in büyük kısmını Avusturya'ya, Podolya'yı Lehistan'a, Mora'yı Venedik'e bırakmıştır. Sözü edilen antlaşma ve önemi aşağıdakilerin hangisinde doğru verilmiştir?",
      choices: ["Zitvatorok – Avusturya arşidükü padişaha denk sayıldı", "Karlofça – Osmanlı ilk kez büyük çapta toprak kaybetti", "Pasarofça – Lale Devri başladı", "Belgrad – kapitülasyonlar süresiz hâle geldi", "Küçük Kaynarca – Osmanlı ilk kez savaş tazminatı ödedi"],
      answer: 1,
      why: "Macaristan, Erdel, Podolya ve Mora'nın bırakıldığı antlaşma Karlofça'dır (1699). Osmanlı bu antlaşmayla ilk kez büyük çapta toprak kaybetmiştir."
    },
    {
      q: "Küçük Kaynarca Antlaşması'nın bir maddesine göre Rusya, İstanbul'da bir Ortodoks kilisesi yaptırabilecek ve Osmanlı bu kilise ile cemaati hakkında Rusya'nın yapacağı girişimleri dikkate alacaktı. Rusya bu maddeyi zamanla Osmanlı'daki bütün Ortodoksların koruyucusu olduğu şeklinde yorumlamıştır. Bu yorumun Osmanlı Devleti için doğurduğu en önemli sonuç aşağıdakilerden hangisidir?",
      choices: ["Kırım'ın bağımsız olması", "Karadeniz'in Türk gölü olmaktan çıkması", "Osmanlı'nın ilk kez savaş tazminatı ödemesi", "Rusya'nın Osmanlı'nın iç işlerine karışma fırsatı bulması", "Halifeliğin siyasi bir araç olarak kullanılması"],
      answer: 3,
      why: "Ortodoksları koruma iddiası, Rusya'ya Osmanlı'nın iç işlerine karışma bahanesi vermiştir. Diğer seçenekler antlaşmanın başka maddeleriyle ilgilidir; soru bu maddenin yorumunu sormaktadır."
    },
    {
      q: "Aşağıdakilerden hangisi Lale Devri'nde gerçekleştirilen yeniliklerden biri değildir?",
      choices: ["Mühendishane-i Bahri-i Hümayun'un açılması", "Paris'e geçici elçi gönderilmesi", "İbrahim Müteferrika'nın matbaayı kurması", "Tulumbacı Ocağı'nın kurulması", "Eser çevirmek için tercüme heyeti oluşturulması"],
      answer: 0,
      why: "Mühendishane-i Bahri-i Hümayun, Lale Devri'nden sonra III. Mustafa döneminde (1773) açılmıştır. Diğerleri Lale Devri (1718–1730) yenilikleridir."
    },
    {
      q: "I. Pasarofça Antlaşması\nII. Kasr-ı Şirin Antlaşması\nIII. Küçük Kaynarca Antlaşması\nIV. Karlofça Antlaşması\n\nYukarıdaki antlaşmaların imzalanış sırası aşağıdakilerden hangisidir?",
      choices: ["IV – II – I – III", "II – I – IV – III", "II – IV – III – I", "I – II – IV – III", "II – IV – I – III"],
      answer: 4,
      why: "Kasr-ı Şirin 1639, Karlofça 1699, Pasarofça 1718, Küçük Kaynarca 1774'tür. Doğru sıra II – IV – I – III."
    },
    {
      q: "Koçi Bey, IV. Murat'a sunduğu risalede devletin bozulmasını; tımarların hak etmeyenlere verilmesine, yeniçeri ocağına dışarıdan asker alınmasına ve rüşvetin yaygınlaşmasına bağlamış, çözüm olarak Kanuni dönemindeki düzene dönülmesini önermiştir. Bu bilgilere göre XVII. yüzyıl ıslahatçıları için aşağıdakilerden hangisi söylenebilir?",
      choices: ["Avrupa'daki gelişmeleri örnek almışlardır.", "Halkın yönetime katılmasını istemişlerdir.", "Sorunların çözümünü eski düzene dönmekte görmüşlerdir.", "Yeniçeri Ocağı'nı kaldırmayı başarmışlardır.", "Askerî sorunları göz ardı etmişlerdir."],
      answer: 2,
      why: "Risalede çözüm olarak Kanuni dönemi düzenine dönülmesi önerilmiştir; bu, XVII. yüzyıl ıslahatlarının gelenekçi niteliğini gösterir. Metinde Avrupa'nın örnek alınmasından söz edilmez."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Değişen Dünyada Osmanlı",
      subtitle: "XVII. ve XVIII. yüzyıl",
      say: "Merhaba! Bu derste Avrupa hızla değişirken Osmanlı'nın karşılaştığı sorunları, bu sorunlara çözüm arayan ıslahatları ve dönemin önemli antlaşmalarını göreceğiz. Antlaşma maddelerini yorumlamak TYT'de sık karşına çıkar."
    },
    {
      type: "bullets",
      title: "XVII. yüzyılın sorunları",
      items: ["Tecrübesiz padişahlar, saray etkisi", "Yeniçeri isyanları", "Ticaret yollarının değişmesi", "Tımarın bozulması, iltizam", "Celali isyanları"],
      say: "On yedinci yüzyılda şehzadeler artık sancağa çıkarılmadığı için tecrübesiz padişahlar tahta geçti. Yeniçeri isyanları arttı. Coğrafi Keşiflerle ticaret yolları değişti, tımar sistemi bozuldu ve iltizam yaygınlaştı. Anadolu'da Celali isyanları üretimi düşürdü."
    },
    {
      type: "compare",
      title: "İki yüzyılın ıslahatları",
      left: { label: "XVII. yüzyıl", items: ["Sorun: eski kanunlara uyulmaması", "Model: Kanuni dönemi", "Yöntem: baskı ve sert cezalar"] },
      right: { label: "XVIII. yüzyıl", items: ["Sorun: Batı karşısında geri kalma", "Model: Avrupa", "Alan: daha çok ordu"] },
      say: "On yedinci yüzyıl ıslahatçıları sorunu eski kanunlara uyulmamasında gördü ve Kanuni dönemine dönmek istedi. On sekizinci yüzyılda ise Batı'nın üstünlüğü kabul edildi ve özellikle orduda Avrupa örnek alındı. İki dönemde de ıslahatlar kalıcı olmadı."
    },
    {
      type: "timeline",
      title: "Antlaşmalarla iki yüzyıl",
      items: [
        { t: "1606", d: "Zitvatorok: arşidük padişaha denk" },
        { t: "1639", d: "Kasr-ı Şirin: İran sınırı" },
        { t: "1699", d: "Karlofça: ilk büyük toprak kaybı" },
        { t: "1718", d: "Pasarofça: Lale Devri başladı" },
        { t: "1739", d: "Belgrad: Belgrad geri alındı" },
        { t: "1774", d: "Küçük Kaynarca: Kırım bağımsız" }
      ],
      say: "Bin altı yüz altıda Zitvatorok'ta Avusturya arşidükü padişaha denk sayıldı. Kasr-ı Şirin bugünkü İran sınırına temel oldu. Karlofça ilk büyük toprak kaybıdır. Pasarofça'dan sonra Lale Devri başladı, Belgrad Antlaşması'yla Belgrad geri alındı. Küçük Kaynarca ise Kırım'ı bağımsız yaptı."
    },
    {
      type: "bullets",
      title: "Lale Devri (1718–1730)",
      items: ["Paris'e geçici elçi", "İbrahim Müteferrika matbaası", "Tulumbacı Ocağı", "Tercüme heyeti", "Patrona Halil İsyanı ile son"],
      say: "Lale Devri'nde Avrupa'yı tanımak için Paris'e geçici elçi gönderildi. İbrahim Müteferrika matbaayı kurdu, yangınlar için Tulumbacı Ocağı oluşturuldu ve eserler tercüme edildi. Dönem, bin yedi yüz otuzda Patrona Halil İsyanı ile sona erdi."
    },
    {
      type: "bullets",
      title: "Küçük Kaynarca (1774)",
      items: ["Kırım bağımsız oldu", "Halifelik ilk kez siyasi araç", "Rusya Ortodoksların koruyucusu", "İlk savaş tazminatı"],
      say: "Küçük Kaynarca ile Kırım bağımsız oldu, Osmanlı ise halife sıfatıyla yalnızca dinî bağı korudu. Rusya Ortodoksları koruma iddiasıyla iç işlere karışma fırsatı buldu. Osmanlı ilk kez savaş tazminatı ödedi. Kırım, bin yedi yüz seksen üçte Rusya'ya katıldı."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Karlofça 1699: ilk büyük kayıp", "XVIII. yüzyıl: Batı örnek alındı", "Belgrad 1739: kapitülasyonlar süresiz", "Küçük Kaynarca: Kırım bağımsız"],
      say: "Özetleyelim: Karlofça ile Osmanlı ilk kez büyük çapta toprak kaybetti. On sekizinci yüzyılda Batı örnek alınmaya başlandı. Belgrad Antlaşması'ndan sonra Fransa'nın kapitülasyonları süresiz oldu. Küçük Kaynarca ise Kırım'ın kaybına giden yolu açtı. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "tarih",
  id: "tar-u8",
  order: 107,
  title: "Dönüşüm Sürecinde Osmanlı (1789-1908)",
  grade: 11,
  maarif: "Tarih 11. sınıf, 2. ünite: Dönüşüm Sürecinde Osmanlı (1789-1908)"
});

TYT.topic({
  unit: "tar-u8",
  id: "tar-osmanli-yenilesme-19",
  title: "Nizam-ı Cedit'ten Meşrutiyet'e: Osmanlı'da Yenileşme",
  minutes: 60,
  level: 3,
  freq: 3,
  summary: "Fransız İhtilali'nin Osmanlı'ya etkilerini, III. Selim ve II. Mahmut ıslahatlarını, Tanzimat ve Islahat fermanlarını, I. Meşrutiyet'i ve dönemin fikir akımlarını öğreneceksin.",
  goals: [
    "Fransız İhtilali'nin yaydığı fikirlerin çok uluslu Osmanlı Devleti'ne etkisini açıklar.",
    "Sened-i İttifak, Tanzimat Fermanı, Islahat Fermanı ve Kanun-ı Esasi'yi getirdikleri yenilikler bakımından karşılaştırır.",
    "II. Mahmut dönemi yeniliklerinin merkezî otoriteye etkisini yorumlar.",
    "Osmanlıcılık, İslamcılık, Batıcılık ve Türkçülük akımlarını amaçları ve sonuçlarıyla değerlendirir."
  ],
  sections: [
    {
      h: "Fransız İhtilali, III. Selim ve Sened-i İttifak",
      body: "**Fransız İhtilali (1789)** milliyetçilik, eşitlik ve özgürlük fikirlerini yaydı. Bu fikirler farklı milletleri bir arada yöneten Osmanlı'da isyanlara yol açtı: İlk isyan eden Sırplar (1804), Osmanlı'dan ilk ayrılıp bağımsız olan Yunanlar oldu (1830).\n\n**III. Selim (1789–1807)** yeniliklerine **Nizam-ı Cedit** (yeni düzen) adını verdi. Avrupa tarzında **Nizam-ı Cedit Ordusu** kuruldu, masrafları için **İrad-ı Cedit** hazinesi oluşturuldu, **Mühendishane-i Berri-i Hümayun** açıldı ve Londra, Paris, Viyana ve Berlin'de **daimi elçilikler** kuruldu. Yenilikler **Kabakçı Mustafa İsyanı (1807)** ile sona erdi.\n\nAyanların desteğiyle tahta çıkan II. Mahmut, ayanlarla **Sened-i İttifak'ı (1808)** imzaladı. Ayanların varlığı tanındı ve padişahın yetkileri **ilk kez** yazılı bir belgeyle sınırlandı. Bu belge anayasal düzene giden yolun ilk adımı sayılır."
    },
    {
      h: "II. Mahmut: merkezî otoritenin güçlenmesi",
      body: "**II. Mahmut (1808–1839)** yeniliklerin önündeki en büyük engel olarak gördüğü **Yeniçeri Ocağı'nı 1826'da kaldırdı** (Vaka-i Hayriye) ve **Asakir-i Mansure-i Muhammediye** ordusunu kurdu.\n\n- Divan yerine **nazırlıklar** (bakanlıklar) kuruldu; tımar sistemi kaldırıldı.\n- **Tıbbiye** (1827) ve **Harbiye** (1834) açıldı, Avrupa'ya öğrenci gönderildi.\n- İlk resmî gazete **Takvim-i Vekayi** (1831) çıkarıldı; asker ve vergi kaynaklarını belirlemek için ilk **nüfus sayımı** yapıldı (1831).\n- Posta teşkilatı kuruldu, müsadere kaldırıldı, fes ve pantolon gibi kıyafet düzenlemeleri yapıldı.\n\nBu yeniliklerle merkezî otorite güçlendi ve Batılılaşma gündelik hayata da yansıdı."
    },
    {
      h: "Tanzimat ve Islahat fermanları",
      body: "**Tanzimat Fermanı (3 Kasım 1839)** Abdülmecit döneminde Mustafa Reşit Paşa tarafından Gülhane Parkı'nda okundu. Amaç; Avrupa'nın iç işlere karışmasını önlemek, Mısır Valisi Mehmet Ali Paşa sorununda Avrupa'nın desteğini almak ve gayrimüslimleri devlete bağlamaktı.\n\n- Herkesin can, mal ve namus güvenliği sağlanacak.\n- Vergiler herkesin gelirine göre alınacak; askerlik belirli bir süreye bağlanacak.\n- Kimse yargılanmadan cezalandırılmayacak.\n\nPadişah ilk kez kendi isteğiyle **kanunların üstünlüğünü** kabul etti. Batı tarzı mahkemeler şer'i mahkemelerin yanında kurulduğu için **hukuk ikiliği** doğdu; Ahmet Cevdet Paşa başkanlığında **Mecelle** hazırlandı.\n\n**Islahat Fermanı (1856)** Kırım Savaşı'nın ardından ilan edildi ve doğrudan **gayrimüslimlere** yönelikti: Müslümanlarla tam eşitlik, devlet memuru olabilme, eyalet meclislerinde temsil, okul ve ibadethane açabilme haklarını getirdi; **cizye kaldırıldı**. Ferman Paris Antlaşması'nda anıldığı için Avrupa'ya müdahale için yeni bir gerekçe de verdi."
    },
    {
      h: "I. Meşrutiyet ve II. Abdülhamit",
      body: "**Genç Osmanlılar** (Namık Kemal, Ziya Paşa gibi aydınlar) meşruti yönetimle devletin kurtulacağını savundu. II. Abdülhamit, **23 Aralık 1876**'da **Kanun-ı Esasi'yi** ilan etti ve **I. Meşrutiyet** başladı. Aynı günlerde İstanbul'da toplanan Tersane Konferansı'nda Avrupa devletleri Balkan Hristiyanları için ıslahat istiyordu; meşrutiyetle bu baskı önlenmek istendi.\n\n- Kanun-ı Esasi Osmanlı'nın **ilk anayasasıdır**.\n- Meclis, halkın seçtiği **Meclis-i Mebusan** ile padişahın atadığı **Meclis-i Ayan**'dan oluştu; halk ilk kez seçimle yönetime katıldı.\n- Padişah meclisi açıp kapatabiliyor, sakıncalı gördüğü kişileri sürgüne gönderebiliyordu.\n\n**93 Harbi (1877–1878)** gerekçesiyle meclis 1878'de kapatıldı; anayasa yürürlükte kaldı ama uygulanmadı. Savaş sonunda **Berlin Antlaşması (1878)** ile Sırbistan, Karadağ ve Romanya bağımsız oldu; Kars, Ardahan ve Batum Rusya'ya bırakıldı. Dış borçlar ödenemeyince **Düyun-u Umumiye** (1881) kuruldu."
    },
    {
      h: "Fikir akımları",
      body: "| Akım | Temel düşünce | Sonuç |\n| --- | --- | --- |\n| Osmanlıcılık | Din ve köken ayrımı yapmadan herkesi eşit Osmanlı vatandaşı olarak birleştirmek | Balkan Savaşları'nda gayrimüslimlerin ayrılmasıyla etkisini yitirdi |\n| İslamcılık | Müslümanları halifelik etrafında birleştirmek | I. Dünya Savaşı'nda bazı Arapların isyanıyla zayıfladı |\n| Batıcılık | Batı'nın bilim, teknoloji ve kurumlarını almak | Cumhuriyet inkılaplarını etkiledi |\n| Türkçülük | Türk milletini temel alan bir birlik kurmak | Ziya Gökalp ve Yusuf Akçura öncülük etti; millî devlete zemin hazırladı |\n\nOsmanlıcılık Tanzimat döneminde, İslamcılık II. Abdülhamit döneminde, Türkçülük II. Meşrutiyet ve I. Dünya Savaşı yıllarında öne çıktı. Prens Sabahattin ise yerinden yönetimi ve özel girişimi savunan **adem-i merkeziyetçiliği** önerdi.\n\n> TYT'de nasıl sorulur? Bir belgenin maddeleri ya da bir aydının görüşleri verilir; hangi belge ya da fikir akımı olduğu sorulur."
    }
  ],
  keyPoints: [
    "Fransız İhtilali milliyetçiliği yaydı: ilk isyan Sırplar (1804), ilk bağımsızlık Yunanlar (1830).",
    "III. Selim: Nizam-ı Cedit Ordusu, İrad-ı Cedit, daimi elçilikler; Kabakçı Mustafa İsyanı ile son.",
    "Sened-i İttifak (1808): padişahın yetkileri ilk kez yazılı olarak sınırlandı.",
    "II. Mahmut: Yeniçeri Ocağı kaldırıldı (1826); Tıbbiye, Harbiye, Takvim-i Vekayi, ilk nüfus sayımı.",
    "Tanzimat (1839): kanun üstünlüğü ilk kez kabul edildi; bütün halka yönelik güvenceler.",
    "Islahat (1856): doğrudan gayrimüslimlere yönelik; cizye kaldırıldı.",
    "Kanun-ı Esasi (1876): ilk anayasa, ilk seçimli meclis; meclis 1878'de kapatıldı.",
    "Osmanlıcılık Balkan Savaşları'yla, İslamcılık I. Dünya Savaşı'ndaki Arap isyanlarıyla etkisini yitirdi."
  ],
  pitfalls: [
    "Sened-i İttifak'ı padişahın kendi isteğiyle imzaladığını düşünmek: ayanların gücü karşısında imzalandı.",
    "Tanzimat'ı yalnızca gayrimüslimlere yönelik sanmak: Tanzimat bütün halkı, Islahat özellikle gayrimüslimleri kapsar.",
    "I. Meşrutiyet'te padişahın yetkilerinin çok azaldığını düşünmek: padişah meclisi kapatabilecek kadar güçlüydü.",
    "Meclisin kapatılmasıyla Kanun-ı Esasi'nin kaldırıldığını sanmak: anayasa yürürlükte kaldı ama uygulanmadı."
  ],
  examples: [
    {
      q: "Sened-i İttifak, Tanzimat Fermanı ve Kanun-ı Esasi'yi; hangi etkenle ortaya çıktıkları ve getirdikleri yenilik bakımından karşılaştırınız.",
      a: "| Belge | Ortaya çıkış | Getirdiği yenilik |\n| --- | --- | --- |\n| Sened-i İttifak (1808) | Ayanların gücü | Padişahın yetkileri ilk kez yazılı olarak sınırlandı |\n| Tanzimat Fermanı (1839) | Padişahın kendi iradesi, dış baskı | Kanun üstünlüğü ilk kez kabul edildi |\n| Kanun-ı Esasi (1876) | Genç Osmanlılar ve dış baskı | İlk anayasa; halk seçimle yönetime katıldı |\n\nSonuç: Üç belge de padişahın mutlak yetkilerini adım adım sınırlayarak **anayasal düzene** geçişin basamaklarını oluşturur."
    }
  ],
  quiz: [
    {
      q: "Müslüman olmayan tebaa devlet memurluğuna girebilecek, eyalet meclislerinde temsil edilecek, okul ve ibadethane açıp onarabilecek; cizye kaldırılacaktır.\n\nYukarıdaki hükümler aşağıdaki belgelerin hangisine aittir?",
      choices: ["Sened-i İttifak", "Tanzimat Fermanı", "Kanun-ı Esasi", "Mecelle", "Islahat Fermanı"],
      answer: 4,
      why: "Doğrudan gayrimüslimlere yönelik haklar getiren ve cizyeyi kaldıran belge Islahat Fermanı'dır (1856)."
    },
    {
      q: "Aşağıdakilerden hangisi II. Mahmut döneminde yapılan yeniliklerden biri değildir?",
      choices: ["Yeniçeri Ocağı'nın kaldırılması", "Takvim-i Vekayi'nin çıkarılması", "İrad-ı Cedit hazinesinin oluşturulması", "Tıbbiye'nin açılması", "İlk nüfus sayımının yapılması"],
      answer: 2,
      why: "İrad-ı Cedit hazinesi, Nizam-ı Cedit Ordusu'nun masraflarını karşılamak için III. Selim döneminde oluşturulmuştur."
    },
    {
      q: "Osmanlı Devleti'nde padişah, kanunların üstünlüğünü ilk kez kendi isteğiyle kabul etmiş ve kimsenin yargılanmadan cezalandırılmayacağını taahhüt etmiştir. Bu gelişme aşağıdakilerden hangisiyle gerçekleşmiştir?",
      choices: ["Sened-i İttifak", "Tanzimat Fermanı", "Islahat Fermanı", "Kanun-ı Esasi", "Berlin Antlaşması"],
      answer: 1,
      why: "Kanun üstünlüğünün padişah tarafından ilk kez kabul edildiği belge Tanzimat Fermanı'dır. Sened-i İttifak'ta yetkiler ayanların baskısıyla sınırlanmıştır."
    },
    {
      q: "Bir Osmanlı aydını 1904'te yazdığı makalede, farklı unsurları kaynaştırma çabasının sonuç vermediğini, İslam birliğinin de gerçekçi olmadığını belirtmiş ve devletin geleceğini Türk milletinin birliğine dayanan bir siyasete bağlamıştır. Bu görüşler aşağıdaki fikir akımlarından hangisini yansıtmaktadır?",
      choices: ["Osmanlıcılık", "İslamcılık", "Batıcılık", "Türkçülük", "Adem-i merkeziyetçilik"],
      answer: 3,
      why: "Osmanlıcılığı ve İslamcılığı yetersiz bulup Türk milletinin birliğine dayalı bir siyaseti öneren görüş Türkçülüktür. Yusuf Akçura'nın 1904'te yayımlanan Üç Tarz-ı Siyaset makalesi bu tartışmanın bilinen örneğidir."
    },
    {
      q: "1876'da ilan edilen Kanun-ı Esasi'ye göre padişah meclisi açma ve kapatma yetkisine sahiptir; Meclis-i Ayan üyelerini kendisi atar ve devletin güvenliğine zararlı gördüğü kişileri sürgüne gönderebilir. Bu hükümler dikkate alındığında aşağıdakilerden hangisi söylenebilir?",
      choices: ["Padişahın yetkileri büyük ölçüde korunmuştur.", "Millî egemenlik tam olarak gerçekleşmiştir.", "Yasama yetkisi yalnızca halkın seçtiği meclise verilmiştir.", "Laik bir hukuk düzenine geçilmiştir.", "Meclis, padişahı denetleme yetkisi kazanmıştır."],
      answer: 0,
      why: "Meclisi kapatma, Ayan üyelerini atama ve sürgün yetkileri padişahın gücünün büyük ölçüde korunduğunu gösterir. Bu nedenle millî egemenlik tam olarak gerçekleşmemiştir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Osmanlı'da Yenileşme",
      subtitle: "Nizam-ı Cedit'ten Meşrutiyet'e",
      say: "Merhaba! Bu derste Fransız İhtilali'nin Osmanlı'ya etkisini, Üçüncü Selim ile İkinci Mahmut'un yeniliklerini, Tanzimat ve Islahat fermanlarını, ilk anayasamızı ve dönemin fikir akımlarını öğreneceğiz."
    },
    {
      type: "bullets",
      title: "Fransız İhtilali'nin etkisi",
      items: ["Milliyetçilik, eşitlik, özgürlük", "Çok uluslu devletler sarsıldı", "İlk isyan: Sırplar (1804)", "İlk bağımsızlık: Yunanlar (1830)"],
      say: "Fransız İhtilali milliyetçilik, eşitlik ve özgürlük fikirlerini bütün dünyaya yaydı. Farklı milletleri bir arada yöneten Osmanlı bu fikirlerden en çok etkilenen devletlerden biri oldu. İlk isyan eden Sırplar, ilk bağımsızlığını kazanan ise Yunanlar oldu."
    },
    {
      type: "compare",
      title: "III. Selim ve II. Mahmut",
      left: { label: "III. Selim", items: ["Nizam-ı Cedit Ordusu", "İrad-ı Cedit hazinesi", "Daimi elçilikler", "Kabakçı Mustafa İsyanı ile son"] },
      right: { label: "II. Mahmut", items: ["Yeniçeri Ocağı kaldırıldı (1826)", "Tıbbiye ve Harbiye", "Takvim-i Vekayi, nüfus sayımı", "Nazırlıklar kuruldu"] },
      say: "Üçüncü Selim yeni bir ordu kurdu, bu ordunun masrafları için yeni bir hazine oluşturdu ve Avrupa başkentlerinde daimi elçilikler açtı. İkinci Mahmut ise bin sekiz yüz yirmi altıda Yeniçeri Ocağı'nı kaldırdı, Tıbbiye ile Harbiye'yi açtı, ilk resmî gazeteyi çıkardı ve ilk nüfus sayımını yaptırdı."
    },
    {
      type: "timeline",
      title: "Anayasal düzene giden yol",
      items: [
        { t: "1808", d: "Sened-i İttifak: yetkiler sınırlandı" },
        { t: "1839", d: "Tanzimat: kanun üstünlüğü" },
        { t: "1856", d: "Islahat: gayrimüslimlere eşitlik" },
        { t: "1876", d: "Kanun-ı Esasi: ilk anayasa" },
        { t: "1878", d: "Meclis kapatıldı" }
      ],
      say: "Bin sekiz yüz sekizde Sened-i İttifak ile padişahın yetkileri ilk kez sınırlandı. Tanzimat Fermanı kanunların üstünlüğünü kabul etti. Islahat Fermanı gayrimüslimlere eşitlik getirdi. Bin sekiz yüz yetmiş altıda ilk anayasa ilan edildi, ama meclis iki yıl sonra kapatıldı."
    },
    {
      type: "compare",
      title: "Tanzimat ve Islahat",
      left: { label: "Tanzimat (1839)", items: ["Bütün halka yönelik", "Can, mal, namus güvenliği", "Kanun üstünlüğü"] },
      right: { label: "Islahat (1856)", items: ["Gayrimüslimlere yönelik", "Memurluk ve temsil hakkı", "Cizye kaldırıldı"] },
      say: "Tanzimat Fermanı bütün halka can, mal ve namus güvenliği tanıdı ve kanunların üstünlüğünü kabul etti. Islahat Fermanı ise doğrudan gayrimüslimlere yönelikti; onlara memur olma ve meclislerde temsil hakkı verdi, cizyeyi kaldırdı."
    },
    {
      type: "bullets",
      title: "Fikir akımları",
      items: ["Osmanlıcılık: herkes eşit Osmanlı", "İslamcılık: halifelik etrafında birlik", "Batıcılık: Batı'nın kurumlarını almak", "Türkçülük: Türk milleti temelinde birlik"],
      say: "Devleti kurtarmak için dört ana fikir akımı doğdu. Osmanlıcılık herkesi eşit vatandaş olarak birleştirmeyi, İslamcılık Müslümanları halifelik etrafında toplamayı, Batıcılık Batı'nın kurumlarını almayı, Türkçülük ise Türk milletini temel almayı savundu."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Sened-i İttifak: ilk sınırlama", "Tanzimat: kanun üstünlüğü", "Islahat: gayrimüslimlere haklar", "Kanun-ı Esasi: ilk anayasa"],
      say: "Özetleyelim: Sened-i İttifak padişahın yetkilerini ilk kez sınırladı. Tanzimat kanunların üstünlüğünü, Islahat gayrimüslimlere eşitliği getirdi. Kanun-ı Esasi ilk anayasamızdır ve halk ilk kez seçimle yönetime katıldı. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "tarih",
  id: "tar-u9",
  order: 108,
  title: "Savaşlar Sarmalında Osmanlı (1908-1918)",
  grade: 11,
  maarif: "Tarih 11. sınıf, 3. ünite: Savaşlar Sarmalında Osmanlı (1908-1918)"
});

TYT.topic({
  unit: "tar-u9",
  id: "tar-ikinci-mesrutiyet-balkan",
  title: "II. Meşrutiyet, Trablusgarp ve Balkan Savaşları",
  minutes: 50,
  level: 2,
  freq: 2,
  summary: "II. Meşrutiyet'in ilanını, 31 Mart Olayı'nı, Trablusgarp ve Balkan savaşlarının nedenlerini, antlaşmalarını ve Osmanlı Devleti'ne siyasi, toplumsal ve düşünsel etkilerini öğreneceksin.",
  goals: [
    "II. Meşrutiyet'in ilanını ve 1909 anayasa değişikliklerini padişah–meclis ilişkisi açısından yorumlar.",
    "Trablusgarp Savaşı'ndaki savunma güçlüklerini coğrafi koşullarla ilişkilendirir.",
    "Balkan Savaşları'nın siyasi, toplumsal ve düşünsel sonuçlarını değerlendirir.",
    "1908–1913 arasındaki olayları kronolojik olarak sıralar."
  ],
  sections: [
    {
      h: "II. Meşrutiyet ve 31 Mart Olayı",
      body: "II. Abdülhamit yönetimine karşı çıkan **Jön Türkler** içinde en güçlü örgüt **İttihat ve Terakki Cemiyeti** oldu. Makedonya'daki subayların ayaklanması üzerine II. Abdülhamit, **Temmuz 1908**'de Kanun-ı Esasi'yi yeniden yürürlüğe koydu ve meclisi topladı: **II. Meşrutiyet** başladı.\n\nKarışık ortamdan yararlanan **Bulgaristan bağımsızlığını ilan etti**, **Avusturya-Macaristan Bosna-Hersek'i ilhak etti**, Girit de Yunanistan'a bağlandığını duyurdu (1908).\n\n**31 Mart Olayı (13 Nisan 1909)**, meşrutiyete ve İttihat ve Terakki'ye karşı İstanbul'da çıkan bir ayaklanmadır. Selanik'ten gelen **Hareket Ordusu** (komutanı Mahmut Şevket Paşa, kurmay başkanı Mustafa Kemal) isyanı bastırdı; **II. Abdülhamit tahttan indirildi**, yerine V. Mehmet Reşat geçti.\n\n**1909 anayasa değişikliğiyle** hükümet meclise karşı sorumlu oldu, padişahın meclisi kapatması zorlaştı ve sürgün yetkisi kaldırıldı. Böylece meşruti yönetim **parlamenter** bir yapıya yaklaştı. **Babıali Baskını (1913)** ile İttihat ve Terakki iktidarı tamamen ele geçirdi; Enver, Talat ve Cemal paşalar devleti I. Dünya Savaşı'nın sonuna kadar yönetti."
    },
    {
      h: "Trablusgarp Savaşı (1911–1912)",
      body: "Siyasi birliğini geç tamamlayan **İtalya**, sömürge edinmek için Osmanlı'nın Kuzey Afrika'daki son toprağı **Trablusgarp**'a saldırdı. Osmanlı bölgeye karadan asker gönderemedi; çünkü Mısır İngiltere'nin denetimindeydi ve geçişe izin verilmedi. Denizde ise İtalyan donanması üstündü.\n\nBu yüzden **Mustafa Kemal ve Enver Bey** gibi subaylar gönüllü olarak bölgeye geçip yerli halkı örgütledi; Mustafa Kemal **Tobruk**'ta başarı kazandı. İtalya ise baskıyı artırmak için **Rodos ve On İki Ada**'yı işgal etti.\n\nBalkan Savaşı'nın başlaması üzerine **Uşi (Ouchy) Antlaşması (1912)** imzalandı:\n\n- Trablusgarp ve Bingazi İtalya'ya bırakıldı; halifenin bölge halkıyla dinî bağı sürdü.\n- On İki Ada, Osmanlı askerleri bölgeden çekilince geri verilecekti; ancak İtalya Balkan Savaşı'nı gerekçe göstererek adaları vermedi.\n\nBöylece Osmanlı **Kuzey Afrika'daki son toprağını** kaybetti ve **On İki Ada sorunu** doğdu."
    },
    {
      h: "Balkan Savaşları (1912–1913)",
      body: "Rusya'nın **Panslavizm** politikasıyla desteklenen **Sırbistan, Bulgaristan, Yunanistan ve Karadağ** Osmanlı'ya karşı birleşti. Ordunun siyasete karışması ve savaş öncesinde tecrübeli askerlerin terhis edilmesi Osmanlı'yı zayıflattı.\n\n**I. Balkan Savaşı**'nda Osmanlı yenildi; Selanik ve Edirne kaybedildi, Arnavutluk bağımsızlığını ilan etti (1912). **Londra Antlaşması (1913)** ile **Midye–Enez hattının batısı** Balkan devletlerine bırakıldı; Arnavutluk'un ve Ege adalarının durumu büyük devletlerin kararına bırakıldı.\n\n**II. Balkan Savaşı (1913)** paylaşım yüzünden Bulgaristan ile diğer Balkan devletleri arasında çıktı. Osmanlı bu fırsatla **Edirne ve Kırklareli'yi geri aldı**. Bulgaristan ile imzalanan **İstanbul Antlaşması (1913)** ile Meriç nehri büyük ölçüde sınır oldu; Yunanistan ile yapılan **Atina Antlaşması (1913)** ile Girit Yunanistan'a bırakıldı, Yunanistan'daki Türklerin hakları güvenceye alındı.\n\nSonuçları:\n\n- Osmanlı Balkanlardaki topraklarının büyük bölümünü kaybetti; Anadolu'ya büyük bir **göç** dalgası yaşandı.\n- Gayrimüslimlerin ayrılmasıyla **Osmanlıcılık iflas etti**, **Türkçülük** güçlendi.\n- **Ege adaları sorunu** ortaya çıktı.\n\n> TYT'de nasıl sorulur? Olaylar karışık sırayla verilir ve kronolojik sıralama ya da bir savaşın doğrudan sonucu sorulur."
    }
  ],
  keyPoints: [
    "II. Meşrutiyet (1908) İttihat ve Terakki'nin baskısıyla ilan edildi.",
    "1908'de Bulgaristan bağımsızlığını ilan etti, Avusturya-Macaristan Bosna-Hersek'i ilhak etti.",
    "31 Mart Olayı (1909) sonrası II. Abdülhamit tahttan indirildi; 1909 değişikliğiyle meclisin yetkileri arttı.",
    "Babıali Baskını (1913): İttihat ve Terakki tek başına iktidar oldu.",
    "Trablusgarp'a karadan ve denizden ulaşılamadı; Uşi (1912) ile Kuzey Afrika'daki son toprak kaybedildi.",
    "On İki Ada sorunu Trablusgarp Savaşı sırasında İtalyan işgaliyle doğdu.",
    "Londra (1913): Midye–Enez hattının batısı kaybedildi; II. Balkan Savaşı'nda Edirne geri alındı.",
    "Balkan Savaşları Osmanlıcılığın iflasını ve Türkçülüğün güçlenmesini sağladı."
  ],
  pitfalls: [
    "On İki Ada'nın Balkan Savaşları sonucunda kaybedildiğini sanmak: adaları Trablusgarp Savaşı sırasında İtalya işgal etti.",
    "Edirne'nin I. Balkan Savaşı'nda savunulduğunu sanmak: Edirne I. Balkan Savaşı'nda kaybedildi, II. Balkan Savaşı'nda geri alındı.",
    "Trablusgarp'taki sonucu yalnızca askerî zayıflığa bağlamak: bölgeye ulaşımın engellenmesi belirleyiciydi.",
    "I. ve II. Meşrutiyet'i farklı padişahlara bağlamak: ikisi de II. Abdülhamit döneminde ilan edildi."
  ],
  examples: [
    {
      q: "1911'de Trablusgarp'taki Osmanlı birliklerine yardım ulaştırmak için iki yol düşünülmektedir: Mısır üzerinden kara yolu ve Akdeniz üzerinden deniz yolu. Her iki yolun neden kullanılamadığını açıklayınız. Osmanlı bu durumda nasıl bir çözüm üretmiştir?",
      a: "1. **Kara yolu:** Mısır 1882'den beri İngiltere'nin denetimindeydi ve İngiltere asker geçişine izin vermedi.\n\n2. **Deniz yolu:** İtalyan donanması Akdeniz'de Osmanlı donanmasından çok daha güçlüydü.\n\n3. **Çözüm:** Mustafa Kemal ve Enver Bey gibi subaylar gönüllü olarak, çoğu zaman kılık değiştirerek bölgeye geçti ve yerli halkı örgütleyerek direniş başlattı.\n\nSonuç: Coğrafi koşullar ve deniz gücündeki eksiklik savaşın sonucunu belirledi; Balkan Savaşı başlayınca Uşi Antlaşması imzalandı."
    }
  ],
  quiz: [
    {
      q: "1911'de İtalya'nın saldırısına uğrayan Trablusgarp'a Osmanlı Devleti düzenli ordu gönderememiş, bölgedeki direniş gönüllü subayların örgütlediği yerli halk tarafından sürdürülmüştür. Bu durumun temel nedeni aşağıdakilerden hangisidir?",
      choices: ["Bölgeye kara ve deniz yoluyla ulaşımın engellenmesi", "Bölge halkının Osmanlı'ya karşı ayaklanması", "Osmanlı'nın aynı anda I. Dünya Savaşı'nda olması", "Halifeliğin kaldırılmış olması", "Bölgenin daha önce İtalya'ya satılmış olması"],
      answer: 0,
      why: "Mısır İngiltere'nin denetiminde olduğu için kara yolu kapalıydı; denizde ise İtalyan donanması üstündü. Bu yüzden bölgeye düzenli ordu gönderilemedi."
    },
    {
      q: "I. Babıali Baskını\nII. 31 Mart Olayı\nIII. Uşi Antlaşması\nIV. II. Meşrutiyet'in ilanı\n\nYukarıdaki olayların kronolojik sıralaması aşağıdakilerden hangisidir?",
      choices: ["II – IV – III – I", "IV – II – I – III", "IV – III – II – I", "II – IV – I – III", "IV – II – III – I"],
      answer: 4,
      why: "II. Meşrutiyet Temmuz 1908, 31 Mart Olayı Nisan 1909, Uşi Antlaşması Ekim 1912, Babıali Baskını Ocak 1913'tür. Doğru sıra IV – II – III – I."
    },
    {
      q: "Aşağıdakilerden hangisi Trablusgarp Savaşı'nın sonuçlarından biridir?",
      choices: ["Edirne'nin geri alınması", "Osmanlıcılık düşüncesinin ortaya çıkması", "Arnavutluk'un bağımsızlığını ilan etmesi", "On İki Ada sorununun ortaya çıkması", "Girit'in Yunanistan'a bırakılması"],
      answer: 3,
      why: "İtalya savaş sırasında On İki Ada'yı işgal etmiş ve Uşi Antlaşması'na rağmen geri vermemiştir. Edirne, Arnavutluk ve Girit ile ilgili gelişmeler Balkan Savaşları'na aittir."
    },
    {
      q: "Balkan Savaşları sırasında yüz binlerce Müslüman Türk Anadolu'ya göç etmiş; savaşta Osmanlı ordusundaki bazı gayrimüslim askerlerin karşı tarafa geçtiği görülmüştür. Savaştan sonra İttihat ve Terakki yönetimi Türk milletini temel alan politikalara ağırlık vermiştir. Bu bilgilerden hareketle Balkan Savaşları'nın düşünce hayatına etkisi için aşağıdakilerden hangisi söylenebilir?",
      choices: ["İslamcılık tek geçerli akım hâline gelmiştir.", "Batıcılık tamamen terk edilmiştir.", "Osmanlıcılık etkisini yitirmiş, Türkçülük güçlenmiştir.", "Adem-i merkeziyetçilik devlet politikası olmuştur.", "Meşrutiyet yönetimine son verilmiştir."],
      answer: 2,
      why: "Gayrimüslimlerin ayrılması Osmanlıcılığın başarısız olduğunu göstermiş, Türk milletini temel alan politikalar ise Türkçülüğün güçlendiğini ortaya koymuştur."
    },
    {
      q: "II. Balkan Savaşı'nın ardından Bulgaristan ile imzalanan antlaşmayla Edirne ve Kırklareli Osmanlı'da kalmış, Meriç nehri büyük ölçüde sınır kabul edilmiştir. Sözü edilen antlaşma aşağıdakilerden hangisidir?",
      choices: ["Londra Antlaşması", "İstanbul Antlaşması", "Bükreş Antlaşması", "Atina Antlaşması", "Uşi Antlaşması"],
      answer: 1,
      why: "Bulgaristan ile 1913'te imzalanan İstanbul Antlaşması ile Edirne ve Kırklareli Osmanlı'da kalmıştır. Londra Antlaşması I. Balkan Savaşı'nı, Atina Antlaşması Yunanistan ile ilişkileri düzenler."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Savaşlar Sarmalında Osmanlı",
      subtitle: "1908–1913",
      say: "Merhaba! Bu derste İkinci Meşrutiyet'in ilanından Balkan Savaşları'nın sonuna kadar Osmanlı'nın yaşadığı hızlı ve sarsıcı değişimi göreceğiz. Bu yıllar, Birinci Dünya Savaşı'na ve Millî Mücadele'ye giden yolu anlamanın anahtarıdır."
    },
    {
      type: "timeline",
      title: "Meşrutiyetten Babıali'ye",
      items: [
        { t: "1908", d: "II. Meşrutiyet ilan edildi" },
        { t: "1908", d: "Bulgaristan bağımsız, Bosna ilhak" },
        { t: "1909", d: "31 Mart Olayı, Abdülhamit indirildi" },
        { t: "1913", d: "Babıali Baskını" }
      ],
      say: "Bin dokuz yüz sekizde İttihat ve Terakki'nin baskısıyla İkinci Meşrutiyet ilan edildi. Karışıklıktan yararlanan Bulgaristan bağımsızlığını ilan etti, Avusturya da Bosna Hersek'i topraklarına kattı. Otuz Bir Mart Olayı'ndan sonra İkinci Abdülhamit tahttan indirildi. Bin dokuz yüz on üçteki Babıali Baskını ile İttihatçılar iktidarı tamamen ele geçirdi."
    },
    {
      type: "bullets",
      title: "1909 anayasa değişikliği",
      items: ["Hükümet meclise karşı sorumlu", "Padişahın sürgün yetkisi kalktı", "Meclisi kapatmak zorlaştı", "Parlamenter yapıya yaklaşıldı"],
      say: "Bin dokuz yüz dokuzdaki anayasa değişikliğiyle meclisin gücü arttı, padişahın gücü azaldı. Hükümet artık meclise karşı sorumluydu ve padişahın sürgün yetkisi kaldırıldı. Böylece meşruti yönetim parlamenter bir yapıya yaklaştı."
    },
    {
      type: "steps",
      title: "Trablusgarp Savaşı",
      items: ["İtalya sömürge arıyordu", "Karadan ve denizden ulaşım yok", "Gönüllü subaylar halkı örgütledi", "Uşi Antlaşması: bölge İtalya'ya"],
      say: "Siyasi birliğini geç kuran İtalya sömürge arayışıyla Trablusgarp'a saldırdı. Mısır İngilizlerin elinde olduğu ve İtalyan donanması güçlü olduğu için bölgeye asker gönderilemedi. Mustafa Kemal gibi gönüllü subaylar halkı örgütledi. Balkan Savaşı başlayınca Uşi Antlaşması imzalandı ve Kuzey Afrika'daki son toprak kaybedildi."
    },
    {
      type: "compare",
      title: "Balkan Savaşları",
      left: { label: "I. Balkan Savaşı", items: ["Balkan devletleri birlikte saldırdı", "Osmanlı yenildi", "Londra: Midye–Enez hattı", "Selanik ve Edirne kaybedildi"] },
      right: { label: "II. Balkan Savaşı", items: ["Paylaşım kavgası", "Bulgaristan'a karşı ittifak", "Edirne ve Kırklareli geri alındı", "İstanbul ve Atina antlaşmaları"] },
      say: "Birinci Balkan Savaşı'nda Balkan devletleri birlikte saldırdı ve Osmanlı yenildi; Londra Antlaşması ile Midye Enez hattının batısı kaybedildi. İkinci Balkan Savaşı'nda Balkan devletleri toprak paylaşımında anlaşamadı. Osmanlı bu fırsatla Edirne ve Kırklareli'yi geri aldı."
    },
    {
      type: "bullets",
      title: "Balkan Savaşları'nın sonuçları",
      items: ["Balkan topraklarının çoğu kaybedildi", "Anadolu'ya büyük göç", "Osmanlıcılık iflas etti", "Türkçülük güçlendi", "Ege adaları sorunu doğdu"],
      say: "Balkan Savaşları sonunda Osmanlı Balkanlardaki topraklarının büyük bölümünü kaybetti ve Anadolu'ya büyük bir göç yaşandı. Gayrimüslimlerin ayrılmasıyla Osmanlıcılık iflas etti, Türkçülük güçlendi. Ege adaları sorunu da bu dönemde ortaya çıktı."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["1909: meclisin yetkileri arttı", "Uşi 1912: Kuzey Afrika kaybı", "On İki Ada: İtalyan işgali", "Edirne II. Balkan Savaşı'nda geri alındı"],
      say: "Özetleyelim: Bin dokuz yüz dokuz değişikliğiyle meclis güçlendi. Uşi Antlaşması ile Kuzey Afrika'daki son toprak kaybedildi ve On İki Ada sorunu doğdu. Edirne, İkinci Balkan Savaşı'nda geri alındı. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "tar-u9",
  id: "tar-birinci-dunya-savasi",
  title: "I. Dünya Savaşı ve Mondros Ateşkes Antlaşması",
  minutes: 60,
  level: 2,
  freq: 3,
  summary: "I. Dünya Savaşı'nın nedenlerini, Osmanlı'nın savaşa girişini, savaştığı cepheleri, gizli antlaşmaları, Wilson İlkeleri'ni ve Mondros Ateşkes Antlaşması'nın ağır maddelerini öğreneceksin.",
  goals: [
    "I. Dünya Savaşı'nın asıl ve görünür nedenlerini ayırt eder.",
    "Osmanlı cephelerini taarruz, savunma ve yardım cepheleri olarak sınıflandırır.",
    "Çanakkale Cephesi'nin savaşın gidişatına etkisini yorumlar.",
    "Mondros Ateşkes Antlaşması'nın maddelerinden işgallere ilişkin çıkarım yapar."
  ],
  sections: [
    {
      h: "Savaşın nedenleri ve bloklar",
      body: "Sanayi İnkılabı'ndan sonra Avrupa devletleri arasında **ham madde ve pazar** rekabeti sertleşti. Siyasi birliğini 1871'de tamamlayıp hızla sanayileşen **Almanya** sömürge paylaşımını değiştirmek istedi. Fransa ile Almanya arasındaki **Alsas-Loren** sorunu ve Balkanlarda Rusya'nın **Panslavizm** politikasıyla Avusturya-Macaristan'ın çıkarlarının çatışması gerginliği artırdı.\n\n| İttifak Devletleri | İtilaf Devletleri |\n| --- | --- |\n| Almanya, Avusturya-Macaristan; sonradan Osmanlı ve Bulgaristan | İngiltere, Fransa, Rusya; sonradan İtalya, ABD ve diğerleri |\n\nİtalya savaşın başında tarafsız kaldı, 1915'te İtilaf tarafına geçti. Savaşın **görünür nedeni**, Avusturya-Macaristan veliahdının **28 Haziran 1914**'te Saraybosna'da bir Sırp milliyetçisi tarafından öldürülmesidir."
    },
    {
      h: "Osmanlı'nın savaşa girişi",
      body: "Balkan Savaşları'ndan yalnız çıkan Osmanlı, İngiltere ve Fransa ile ittifak arayışında sonuç alamayınca **2 Ağustos 1914**'te Almanya ile gizli bir ittifak antlaşması imzaladı. İngiliz donanmasından kaçan Alman savaş gemileri **Goeben ve Breslau** İstanbul'a sığındı; Osmanlı bu gemileri satın aldığını açıkladı ve gemiler **Yavuz** ve **Midilli** adlarını aldı. Bu gemilerin Karadeniz'de Rus limanlarını bombalamasıyla Osmanlı fiilen savaşa girdi (Ekim 1914).\n\n- **Osmanlı'nın amaçları:** Kaybedilen toprakları geri almak, yalnızlıktan kurtulmak, kapitülasyonlardan kurtulmak ve Turan idealini gerçekleştirmek. Kapitülasyonlar 1914'te tek taraflı olarak kaldırıldı.\n- **Almanya'nın amaçları:** Halifeliğin etkisiyle İngiliz ve Fransız sömürgelerindeki Müslümanları ayaklandırmak, Boğazları kapatarak Rusya'ya yardımı önlemek, yeni cepheler açarak yükünü hafifletmek ve Orta Doğu'nun ham maddelerine ulaşmak."
    },
    {
      h: "Osmanlı cepheleri",
      body: "| Cephe | Rakip | Öne çıkan gelişme |\n| --- | --- | --- |\n| Kafkas (taarruz) | Rusya | Sarıkamış Harekâtı'nda ağır kış koşullarında büyük kayıp verildi; 1916'da Mustafa Kemal Muş ve Bitlis'i geri aldı |\n| Kanal (taarruz) | İngiltere | Süveyş Kanalı'nı ele geçirmeye yönelik iki harekât başarısız oldu |\n| Çanakkale (savunma) | İngiltere, Fransa | 18 Mart 1915 deniz, ardından kara savaşları kazanıldı |\n| Irak (savunma) | İngiltere | Kutülamare zaferi (1916); 1917'de Bağdat kaybedildi |\n| Suriye-Filistin (savunma) | İngiltere | Kudüs kaybedildi; Mustafa Kemal İngiliz ilerleyişini Halep'in kuzeyinde durdurdu |\n| Hicaz-Yemen (savunma) | İngiltere, Arap isyancılar | Fahrettin Paşa Medine'yi savaş bittikten sonra da savundu |\n\nOsmanlı ayrıca müttefiklerine yardım için **Galiçya, Romanya ve Makedonya**'ya asker gönderdi.\n\n**Çanakkale**'de İtilaf devletleri Boğazları geçip İstanbul'u alarak Osmanlı'yı savaş dışı bırakmayı ve **Rusya'ya yardım ulaştırmayı** amaçlıyordu. Mustafa Kemal **Arıburnu ve Anafartalar**'da öne çıktı. Sonuçları: Rusya'ya yardım ulaştırılamadı ve bu durum **1917 Bolşevik İhtilali**'ni kolaylaştırdı; savaş uzadı; **Bulgaristan** İttifak Devletleri yanında savaşa katıldı."
    },
    {
      h: "Gizli antlaşmalar, Wilson İlkeleri ve barış",
      body: "Savaş sürerken İtilaf devletleri Osmanlı topraklarını gizli antlaşmalarla paylaştı (ör. **Sykes-Picot, 1916**). Bolşevikler iktidara gelince bu antlaşmaları açıkladı ve Rusya savaştan çekildi; **Brest-Litovsk Antlaşması (1918)** ile Kars, Ardahan ve Batum Osmanlı'ya geri verildi.\n\n1917'de İtilaf yanında savaşa giren **ABD**'nin başkanı Wilson, Ocak 1918'de **Wilson İlkeleri**'ni açıkladı: Gizli antlaşma yapılmaması, milletlere kendi geleceklerini belirleme hakkı tanınması, Osmanlı Devleti'nin Türk çoğunluğun yaşadığı bölgelerinde egemenliğinin güvence altına alınması, Boğazların bütün milletlerin gemilerine açık olması ve bir milletler topluluğu kurulması. Bu ilkeler yenilen devletleri ateşkese yöneltti.\n\nSavaştan sonra **Versay** (Almanya), **Saint-Germain** (Avusturya), **Nöyyi** (Bulgaristan), **Trianon** (Macaristan) ve **Sevr** (Osmanlı) antlaşmaları imzalandı; barışı korumak için **Milletler Cemiyeti** kuruldu."
    },
    {
      h: "Mondros Ateşkes Antlaşması (30 Ekim 1918)",
      body: "Bulgaristan'ın savaştan çekilmesiyle Almanya ile bağlantısı kesilen Osmanlı, Limni Adası'nın Mondros Limanı'nda İngiltere ile ateşkes imzaladı.\n\n- **7. madde:** İtilaf devletleri güvenliklerini tehdit eden bir durum olursa **herhangi bir stratejik noktayı işgal edebilecek**.\n- **24. madde:** Altı vilayette (Vilayat-ı Sitte) karışıklık çıkarsa bu vilayetlerin herhangi bir bölümü işgal edilebilecek. Amaç Doğu Anadolu'da bir Ermeni devleti kurmaktı.\n- Boğazlar açılacak, Boğaz istihkâmları işgal edilecek; ordu terhis edilecek.\n- Haberleşme ve ulaşım İtilaf denetimine girecek; Toros tünelleri işgal edilecek.\n\nMondros ile Osmanlı Devleti **fiilen sona erdi**; 7. ve 24. maddeler Anadolu'nun işgaline zemin hazırladı. Mustafa Kemal, Yıldırım Orduları Grubu Komutanı olarak bu maddelerin belirsizliğine ve işgallere karşı çıktı.\n\n> TYT'de nasıl sorulur? Mondros'un bir maddesi verilir; bu maddenin hangi amaca hizmet ettiği ya da hangi gelişmeye zemin hazırladığı sorulur."
    }
  ],
  keyPoints: [
    "Asıl neden: sömürge, ham madde ve pazar rekabeti; görünür neden: Saraybosna suikastı (28 Haziran 1914).",
    "Osmanlı, 2 Ağustos 1914'te Almanya ile gizli ittifak yaptı; Yavuz ve Midilli olayıyla savaşa girdi.",
    "Taarruz cepheleri: Kafkas ve Kanal. Savunma: Çanakkale, Irak, Suriye-Filistin, Hicaz-Yemen. Yardım: Galiçya, Romanya, Makedonya.",
    "Çanakkale: Rusya'ya yardım engellendi, Bolşevik İhtilali kolaylaştı, savaş uzadı, Bulgaristan İttifak'a katıldı.",
    "Brest-Litovsk (1918) ile Kars, Ardahan ve Batum geri alındı.",
    "Wilson İlkeleri: gizli antlaşma yok; Türk çoğunluğun yaşadığı bölgelerde Türk egemenliği güvencesi.",
    "Mondros 7. madde: stratejik nokta işgali; 24. madde: altı vilayet ve Ermeni devleti amacı.",
    "Mondros ile Osmanlı Devleti fiilen sona erdi, Anadolu'nun işgali başladı."
  ],
  pitfalls: [
    "Kafkas ve Kanal cephelerini savunma cephesi sanmak: ikisi Osmanlı'nın taarruz cepheleridir.",
    "Görünür nedenle asıl nedeni karıştırmak: suikast yalnızca bahanedir.",
    "Mondros'u barış antlaşması sanmak: bir ateşkes antlaşmasıdır; barış şartları Sevr ile dayatıldı.",
    "Mondros'un 7. ve 24. maddelerini karıştırmak: 7. madde tüm ülkeyi, 24. madde doğudaki altı vilayeti hedefler."
  ],
  examples: [
    {
      q: "Mondros Ateşkes Antlaşması'nın 7. maddesine göre İtilaf devletleri, güvenliklerini tehdit edecek bir durum ortaya çıkarsa herhangi bir stratejik noktayı işgal etme hakkına sahip olacaktır. Bu maddenin Osmanlı Devleti için neden tehlikeli olduğunu açıklayınız.",
      a: "1. **\"Güvenliği tehdit eden durum\"** ifadesi belirsizdir; böyle bir durumun olup olmadığına yalnızca İtilaf devletleri karar verecektir.\n\n2. **\"Stratejik nokta\"** tanımlanmamıştır; bu nedenle ülkenin her yeri işgal edilebilir hâle gelmiştir.\n\n3. Ordu terhis edildiği ve silahlar teslim edildiği için işgallere karşı direnme imkânı da büyük ölçüde ortadan kalkmıştır.\n\nSonuç: Bu madde, ateşkesten hemen sonra başlayan Musul, İskenderun, Antalya ve İzmir gibi işgallere hukuki bir kılıf hazırlamıştır."
    }
  ],
  quiz: [
    {
      q: "Aşağıdakilerden hangisi I. Dünya Savaşı'nda Osmanlı Devleti'nin taarruz amacıyla açtığı cephelerdendir?",
      choices: ["Çanakkale", "Irak", "Hicaz-Yemen", "Kanal", "Suriye-Filistin"],
      answer: 3,
      why: "Osmanlı'nın taarruz cepheleri Kafkas ve Kanal cepheleridir. Çanakkale, Irak, Hicaz-Yemen ve Suriye-Filistin savunma cepheleridir."
    },
    {
      q: "Çanakkale Boğazı'nı geçemeyen İtilaf devletleri Rusya'ya silah ve cephane ulaştıramamıştır. Ekonomik ve askerî bakımdan zor duruma düşen Rusya'da 1917'de ihtilal çıkmış ve Rusya savaştan çekilmiştir. Bu bilgilere göre Çanakkale Savaşları ile ilgili aşağıdakilerden hangisine ulaşılabilir?",
      choices: ["Osmanlı'nın Almanya ile ittifak kurmasına yol açmıştır.", "Başka bir devletin iç siyasetini etkileyen sonuçlar doğurmuştur.", "İtilaf devletlerinin Rusya'ya yardımını kolaylaştırmıştır.", "ABD'nin savaştan çekilmesine neden olmuştur.", "Kanal Cephesi'nin açılmasını sağlamıştır."],
      answer: 1,
      why: "Rusya'ya yardım ulaştırılamaması, Rusya'da ihtilalin çıkmasını kolaylaştırmıştır. Bu, Çanakkale'nin başka bir devletin iç siyasetini etkilediğini gösterir."
    },
    {
      q: "Mondros Ateşkes Antlaşması'nın bir maddesinde Erzurum, Van, Bitlis, Diyarbakır, Elazığ ve Sivas vilayetlerinde karışıklık çıkması hâlinde bu vilayetlerin herhangi bir bölümünün işgal edilebileceği belirtilmiştir. Bu maddeyle aşağıdakilerden hangisinin amaçlandığı söylenebilir?",
      choices: ["Boğazların uluslararası hâle getirilmesi", "Osmanlı ordusunun terhis edilmesi", "Doğu Anadolu'da bir Ermeni devleti kurulmasına zemin hazırlanması", "Arap topraklarının İngiltere'ye bırakılması", "Kapitülasyonların yeniden yürürlüğe konulması"],
      answer: 2,
      why: "Altı vilayetle ilgili 24. madde, Doğu Anadolu'da bir Ermeni devleti kurulmasına zemin hazırlamak amacı taşır."
    },
    {
      q: "Ocak 1918'de açıklanan; gizli antlaşma yapılmamasını, Osmanlı Devleti'nin Türk çoğunluğun yaşadığı bölgelerinde egemenliğinin güvence altına alınmasını ve barışı koruyacak bir milletler topluluğu kurulmasını öngören ilkeler aşağıdakilerden hangisidir?",
      choices: ["Wilson İlkeleri", "Misak-ı Millî", "Sykes-Picot Antlaşması", "Brest-Litovsk Antlaşması", "Mondros Ateşkes Antlaşması"],
      answer: 0,
      why: "ABD Başkanı Wilson'ın Ocak 1918'de açıkladığı ilkelerdir. Sykes-Picot ise bunun tersine bir gizli paylaşım antlaşmasıdır."
    },
    {
      q: "I. Dünya Savaşı'nda Almanya, Osmanlı halifesinin ilan ettiği cihat çağrısıyla İngiltere ve Fransa'nın sömürgelerindeki Müslümanların ayaklanmasını beklemiştir. Bu durum, Almanya'nın Osmanlı Devleti'ni yanına çekerken aşağıdakilerden hangisinden yararlanmayı amaçladığını gösterir?",
      choices: ["Osmanlı'nın deniz gücünden", "Osmanlı'nın sanayi kapasitesinden", "Osmanlı'nın tarım ürünlerinden", "Orta Doğu'daki petrol kaynaklarından", "Halifeliğin İslam dünyasındaki etkisinden"],
      answer: 4,
      why: "Cihat çağrısıyla sömürgelerdeki Müslümanların ayaklandırılmak istenmesi, Almanya'nın halifeliğin manevi etkisinden yararlanmak istediğini gösterir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "I. Dünya Savaşı",
      subtitle: "1914–1918",
      say: "Merhaba! Bu derste dünyayı derinden sarsan Birinci Dünya Savaşı'nı, Osmanlı'nın bu savaşa neden girdiğini, savaştığı cepheleri ve savaşı bitiren Mondros Ateşkes Antlaşması'nı öğreneceğiz."
    },
    {
      type: "compare",
      title: "Asıl neden ve bahane",
      left: { label: "Asıl nedenler", items: ["Ham madde ve pazar rekabeti", "Almanya'nın hızlı sanayileşmesi", "Alsas-Loren sorunu", "Balkanlarda Panslavizm"] },
      right: { label: "Görünür neden", items: ["Saraybosna suikastı", "28 Haziran 1914", "Avusturya veliahdı öldürüldü"] },
      say: "Savaşın asıl nedenleri sömürge, ham madde ve pazar rekabetiydi. Hızla sanayileşen Almanya düzeni değiştirmek istiyordu. Fransa ile Almanya arasında Alsas Loren sorunu, Balkanlarda ise Rusya ile Avusturya rekabeti vardı. Saraybosna'da Avusturya veliahdının öldürülmesi yalnızca bahaneydi."
    },
    {
      type: "steps",
      title: "Osmanlı savaşa nasıl girdi?",
      items: ["İngiltere ve Fransa ile sonuç alınamadı", "Almanya ile gizli ittifak", "Goeben ve Breslau İstanbul'a sığındı", "Rus limanları bombalandı"],
      say: "Osmanlı önce İngiltere ve Fransa ile anlaşmak istedi ama sonuç alamadı. İki Ağustos bin dokuz yüz on dörtte Almanya ile gizli ittifak yaptı. İstanbul'a sığınan iki Alman gemisi satın alınmış gibi gösterildi ve Yavuz ile Midilli adını aldı. Bu gemilerin Rus limanlarını bombalamasıyla Osmanlı savaşa girdi."
    },
    {
      type: "bullets",
      title: "Cepheler",
      items: ["Taarruz: Kafkas ve Kanal", "Savunma: Çanakkale ve Irak", "Savunma: Suriye-Filistin, Hicaz-Yemen", "Yardım: Galiçya, Romanya, Makedonya"],
      say: "Osmanlı, Rusya'ya karşı Kafkas ve İngiltere'ye karşı Kanal cephelerinde taarruza geçti. Çanakkale, Irak, Suriye Filistin ve Hicaz Yemen savunma cepheleriydi. Ayrıca müttefiklerine yardım için Galiçya, Romanya ve Makedonya'ya asker gönderdi."
    },
    {
      type: "bullets",
      title: "Çanakkale'nin sonuçları",
      items: ["Rusya'ya yardım ulaşmadı", "Bolşevik İhtilali kolaylaştı", "Savaş uzadı", "Bulgaristan İttifak'a katıldı", "Mustafa Kemal tanındı"],
      say: "Çanakkale'de bin dokuz yüz on beşte önce deniz, sonra kara savaşları kazanıldı. Rusya'ya yardım ulaştırılamadı ve bu durum Bolşevik İhtilali'ni kolaylaştırdı. Savaş uzadı, Bulgaristan İttifak Devletleri yanında savaşa girdi. Anafartalar'da Mustafa Kemal'in adı duyuldu."
    },
    {
      type: "timeline",
      title: "Savaşın sonuna doğru",
      items: [
        { t: "1916", d: "Sykes-Picot gizli antlaşması" },
        { t: "1917", d: "Bolşevik İhtilali, ABD savaşta" },
        { t: "Ocak 1918", d: "Wilson İlkeleri" },
        { t: "Mart 1918", d: "Brest-Litovsk: Kars, Ardahan, Batum" },
        { t: "30 Ekim 1918", d: "Mondros Ateşkesi" }
      ],
      say: "İtilaf devletleri bin dokuz yüz on altıda Osmanlı topraklarını gizlice paylaştı. Bin dokuz yüz on yedide Rusya'da ihtilal oldu, Amerika Birleşik Devletleri ise savaşa girdi. Wilson İlkeleri yenilenlere umut verdi. Brest Litovsk Antlaşması'yla Kars, Ardahan ve Batum geri alındı. Otuz Ekim bin dokuz yüz on sekizde Mondros imzalandı."
    },
    {
      type: "compare",
      title: "Mondros'un kritik maddeleri",
      left: { label: "7. madde", items: ["Stratejik nokta işgal edilebilir", "Belirsiz ifade", "Bütün ülke işgale açık"] },
      right: { label: "24. madde", items: ["Altı vilayet işgal edilebilir", "Karışıklık bahanesi", "Ermeni devleti amacı"] },
      say: "Mondros'un yedinci maddesine göre İtilaf devletleri güvenliklerini tehdit eden bir durumda herhangi bir stratejik noktayı işgal edebilecekti. Yirmi dördüncü madde ise doğudaki altı vilayette karışıklık çıkarsa işgale izin veriyordu. Amaç bölgede bir Ermeni devleti kurmaktı."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Asıl neden: sömürge rekabeti", "Taarruz: Kafkas ve Kanal", "Çanakkale: Rusya'ya yardım engellendi", "Mondros: Osmanlı fiilen sona erdi"],
      say: "Özetleyelim: Savaşın asıl nedeni sömürge rekabetiydi. Osmanlı Kafkas ve Kanal cephelerinde taarruz etti, Çanakkale'de destan yazdı. Mondros Ateşkes Antlaşması ile Osmanlı Devleti fiilen sona erdi ve Anadolu'nun işgali başladı. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "tarih",
  id: "tar-u10",
  order: 109,
  title: "Modern Türk Devletinin Doğuşu",
  grade: 12,
  maarif: "T.C. İnkılap Tarihi ve Atatürkçülük 12. sınıf, 1. ünite: Modern Türk Devletinin Doğuşu"
});

TYT.topic({
  unit: "tar-u10",
  id: "tar-milli-mucadele-hazirlik",
  title: "Millî Mücadele'nin Hazırlık Dönemi ve TBMM'nin Açılışı",
  minutes: 60,
  level: 2,
  freq: 3,
  summary: "Mondros sonrası işgalleri ve cemiyetleri, Mustafa Kemal'in Samsun'a çıkışından sonraki genelge ve kongreleri, Misak-ı Millî'yi ve TBMM'nin açılışını öğreneceksin.",
  goals: [
    "Mondros sonrası kurulan cemiyetleri amaçlarına göre sınıflandırır.",
    "Amasya Genelgesi, Erzurum ve Sivas kongrelerinin kararlarını millî egemenlik ve bağımsızlık açısından yorumlar.",
    "Misak-ı Millî kararlarını Türkiye'nin bugünkü sınırlarıyla karşılaştırır.",
    "TBMM'nin açılışını ve özelliklerini yeni bir devletin kuruluşu olarak değerlendirir."
  ],
  sections: [
    {
      h: "İşgaller ve cemiyetler",
      body: "Mondros'tan sonra Musul ve İskenderun İngilizler, Adana ve çevresi Fransızlar, Antalya ve çevresi İtalyanlar tarafından işgal edildi; Antep, Maraş ve Urfa önce İngiliz, sonra Fransız işgaline uğradı. İtilaf donanması İstanbul önlerine geldi (13 Kasım 1918). **15 Mayıs 1919**'da Yunanlar İzmir'i işgal etti; bu işgal **Kuva-yı Milliye**'nin doğmasına yol açtı.\n\n| Cemiyet türü | Örnekler |\n| --- | --- |\n| Millî (yararlı) | Kilikyalılar, Trakya Paşaeli, Redd-i İlhak, Doğu Anadolu ve Trabzon müdafaa cemiyetleri, Millî Kongre, Anadolu Kadınları Müdafaa-i Vatan |\n| Azınlıkların kurduğu | Mavri Mira ve Pontus (Rum), Taşnak ve Hınçak (Ermeni), Alyans İsrailit (Yahudi) |\n| Zararlı (Türklerin ve Müslümanların kurduğu) | İngiliz Muhipler, Wilson Prensipleri (Amerikan mandası), Kürt Teali, Teali-i İslam |\n\nMillî cemiyetler **bölgesel** kuruldu ve başlangıçta hakları basın ve propaganda yoluyla savunmaya çalıştı; daha sonra silahlı direnişe destek verdiler."
    },
    {
      h: "Samsun'dan Sivas'a",
      body: "Mustafa Kemal, **9. Ordu Müfettişi** olarak **19 Mayıs 1919**'da Samsun'a çıktı.\n\n| Belge / toplantı | Önemli kararlar ve özellikler |\n| --- | --- |\n| Havza Genelgesi (Mayıs 1919) | İşgaller mitinglerle protesto edilecek; azınlıklara kötü davranılmayacak |\n| Amasya Genelgesi (22 Haziran 1919) | Vatanın bütünlüğü ve milletin bağımsızlığı tehlikededir; İstanbul hükümeti görevini yapamamaktadır; **milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır**; Sivas'ta millî bir kongre toplanacaktır |\n| Erzurum Kongresi (23 Temmuz–7 Ağustos 1919) | Millî sınırlar içinde vatan bölünemez; **manda ve himaye kabul edilemez**; Temsil Heyeti seçildi |\n| Sivas Kongresi (4–11 Eylül 1919) | Cemiyetler **Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti** adıyla birleştirildi; Temsil Heyeti bütün yurdu temsil etti; İrade-i Milliye gazetesi çıkarıldı |\n\nAmasya Genelgesi Millî Mücadele'nin **gerekçesini, amacını ve yöntemini** belirledi ve **millî egemenliğe** ilk kez vurgu yaptı. Mustafa Kemal Erzurum Kongresi öncesinde askerlikten istifa etti ve mücadeleyi sivil olarak sürdürdü. Erzurum Kongresi **toplanış bakımından bölgesel, kararları bakımından millîdir**; Sivas Kongresi ise hem toplanış hem karar bakımından millîdir."
    },
    {
      h: "Amasya Görüşmesi ve Misak-ı Millî",
      body: "Sivas Kongresi'nden sonra Damat Ferit hükümeti çekilmek zorunda kaldı. Yeni İstanbul hükümetiyle Temsil Heyeti arasında yapılan **Amasya Görüşmesi (Ekim 1919)** ile İstanbul hükümeti Temsil Heyeti'ni **hukuken tanımış** oldu; Mebusan Meclisi seçimlerinin yapılması kararlaştırıldı. Temsil Heyeti 27 Aralık 1919'da Ankara'ya geldi.\n\n**Son Osmanlı Mebusan Meclisi** İstanbul'da toplandı ve **Misak-ı Millî**'yi kabul etti (28 Ocak 1920):\n\n- Mondros imzalandığı sırada Türk ordusunun savunduğu sınırlar içinde, Türk çoğunluğun yaşadığı topraklar bölünemez bir bütündür.\n- Kars, Ardahan, Batum ile Batı Trakya'nın ve Arap çoğunluğun yaşadığı yerlerin geleceği gerekirse **halk oylamasıyla** belirlenecek.\n- İstanbul ve Marmara'nın güvenliği sağlanmak şartıyla Boğazlar dünya ticaretine açılacak.\n- Azınlık hakları, komşu ülkelerdeki Müslümanlara tanınan haklar ölçüsünde tanınacak.\n- Siyasi, adli ve mali gelişmeyi engelleyen sınırlamalar (kapitülasyonlar) kaldırılacak.\n\nBunun üzerine İtilaf devletleri **16 Mart 1920**'de İstanbul'u resmen işgal etti ve meclis dağıldı."
    },
    {
      h: "TBMM'nin açılışı",
      body: "İstanbul'un işgali üzerine Ankara'da olağanüstü yetkilere sahip bir meclis toplanması kararlaştırıldı. **TBMM 23 Nisan 1920**'de açıldı. İlk kararlarında hükümet kurulmasının zorunlu olduğu, **meclisin üstünde bir güç bulunmadığı** ve geçici bir hükümet başkanı tanınmasının ya da padişah vekili belirlenmesinin doğru olmadığı kabul edildi.\n\n- **Güçler birliği** benimsendi: Yasama, yürütme ve yargı mecliste toplandı.\n- Meclis **millî egemenliğe** dayanan, kurucu nitelikte bir meclisti.\n- Bakanlar meclisten seçildi (meclis hükümeti sistemi).\n\nTBMM'ye karşı İstanbul hükümetinin kışkırttığı isyanlar (Anzavur, Kuva-yı İnzibatiye), azınlık isyanları ve Kuva-yı Milliye yanlısı isyanlar (Çerkez Ethem) çıktı. Bunlara karşı **Hıyanet-i Vataniye Kanunu** çıkarıldı ve **İstiklal Mahkemeleri** kuruldu.\n\n> TYT'de nasıl sorulur? Bir genelge ya da kongre kararından alıntı yapılır; hangi ilkeyi (millî egemenlik, tam bağımsızlık) yansıttığı ya da ilk kez görülen bir gelişme sorulur."
    }
  ],
  keyPoints: [
    "Yunanların İzmir'i işgali (15 Mayıs 1919) Kuva-yı Milliye'nin doğmasına yol açtı.",
    "Havza Genelgesi: işgallerin mitinglerle protesto edilmesi, millî bilincin uyandırılması.",
    "Amasya Genelgesi: Millî Mücadele'nin gerekçesi, amacı ve yöntemi; millî egemenliğe ilk vurgu.",
    "Erzurum: toplanışı bölgesel, kararları millî; manda ve himaye ilk kez reddedildi; Temsil Heyeti seçildi.",
    "Sivas: toplanışı ve kararları millî; cemiyetler Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti'nde birleşti.",
    "Amasya Görüşmesi: İstanbul hükümeti Temsil Heyeti'ni hukuken tanıdı.",
    "Misak-ı Millî: Son Osmanlı Mebusan Meclisi kabul etti; halk oylaması ilkesi ve kapitülasyonların reddi.",
    "TBMM (23 Nisan 1920): güçler birliği, meclis hükümeti sistemi, millî egemenlik."
  ],
  pitfalls: [
    "Erzurum Kongresi'ni toplanışı bakımından millî sanmak: toplanışı bölgesel, kararları millîdir.",
    "Misak-ı Millî'yi TBMM'nin kabul ettiğini sanmak: Son Osmanlı Mebusan Meclisi kabul etti.",
    "Temsil Heyeti'nin Sivas'ta kurulduğunu düşünmek: Erzurum'da seçildi, Sivas'ta bütün yurdu temsil eder hâle geldi.",
    "Amasya Genelgesi (Haziran 1919) ile Amasya Görüşmesi'ni (Ekim 1919) karıştırmak."
  ],
  examples: [
    {
      q: "Amasya Genelgesi'ndeki \"Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.\" ifadesini Millî Mücadele'nin yöntemi ve dönemin yönetim anlayışı açısından yorumlayınız.",
      a: "1. İfade, kurtuluşun padişahtan, İstanbul hükümetinden ya da yabancı devletlerden değil, **milletin kendisinden** beklendiğini gösterir. Bu, Millî Mücadele'nin **yöntemidir**.\n\n2. Egemenliğin kaynağının millet olduğuna işaret ettiği için **millî egemenlik** düşüncesinin açıkça dile getirildiği ilk belgedir.\n\n3. Padişahın yetkisi dışında bir kurtuluş yolu önerdiği için genelge, İstanbul yönetimine karşı bir meydan okuma niteliği taşır; bu yüzden bir **ihtilal beyannamesi** olarak da değerlendirilir.\n\nSonuç: Bu ilke, TBMM'nin açılışına ve Cumhuriyet'e giden sürecin düşünsel temelini oluşturur."
    }
  ],
  quiz: [
    {
      q: "Doğu Anadolu'daki Ermeni iddialarına karşı toplanan bu kongreye yalnızca doğu illerinden delegeler katılmıştır. Ancak kongrede alınan \"Millî sınırlar içinde vatan bir bütündür, parçalanamaz.\" ve \"Manda ve himaye kabul edilemez.\" gibi kararlar bütün yurdu ilgilendirmektedir. Sözü edilen kongre ve özelliği aşağıdakilerin hangisinde doğru verilmiştir?",
      choices: ["Sivas Kongresi – toplanışı ve kararları millîdir", "Balıkesir Kongresi – Batı Anadolu'nun savunmasını örgütlemiştir", "Erzurum Kongresi – toplanışı bölgesel, kararları millîdir", "Erzurum Kongresi – toplanışı ve kararları bölgeseldir", "Sivas Kongresi – toplanışı bölgesel, kararları millîdir"],
      answer: 2,
      why: "Doğu illerinden gelen delegelerle toplanan ama bütün yurdu ilgilendiren kararlar alan kongre Erzurum Kongresi'dir; toplanışı bölgesel, kararları millîdir."
    },
    {
      q: "Amasya Genelgesi'nde yer alan aşağıdaki ifadelerden hangisi Millî Mücadele'nin yöntemini belirtir?",
      choices: ["Vatanın bütünlüğü, milletin bağımsızlığı tehlikededir.", "İstanbul hükümeti üzerine aldığı sorumluluğun gereğini yerine getirememektedir.", "Sivas'ta en kısa zamanda millî bir kongre toplanacaktır.", "Her livadan halkın güvenini kazanmış üç delege seçilecektir.", "Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır."],
      answer: 4,
      why: "Kurtuluşun milletin azim ve kararıyla sağlanacağını belirten ifade, Millî Mücadele'nin yöntemini ortaya koyar. İlk iki ifade gerekçe, son ikisi ise uygulamaya yönelik kararlardır."
    },
    {
      q: "Misak-ı Millî'de Kars, Ardahan, Batum ve Batı Trakya'nın geleceğinin gerekirse halk oylamasıyla belirlenmesi kararlaştırılmıştır. Bu karar aşağıdakilerden hangisinin göstergesidir?",
      choices: ["Halkın iradesine önem verildiğinin", "Bu bölgelerin kesin olarak terk edildiğinin", "İtilaf devletlerinin taleplerinin tamamen kabul edildiğinin", "Saltanatın kaldırıldığının", "Kapitülasyonların sürdürüleceğinin"],
      answer: 0,
      why: "Bir bölgenin geleceğini orada yaşayan halkın oyuna bırakmak, halkın iradesine ve millî egemenlik anlayışına önem verildiğini gösterir."
    },
    {
      q: "Ekim 1919'da İstanbul hükümetinin temsilcisi Salih Paşa ile Temsil Heyeti arasında yapılan görüşmede Mebusan Meclisi seçimlerinin yapılması kararlaştırılmıştır. Bu görüşmenin Millî Mücadele açısından en önemli sonucu aşağıdakilerden hangisidir?",
      choices: ["Misak-ı Millî'nin ilan edilmesi", "İstanbul hükümetinin Temsil Heyeti'ni hukuken tanımış olması", "TBMM'nin açılması", "Mustafa Kemal'in askerlikten istifa etmesi", "Manda ve himayenin ilk kez reddedilmesi"],
      answer: 1,
      why: "Amasya Görüşmesi'nde İstanbul hükümetinin Temsil Heyeti'ni muhatap alması, onu hukuken tanıdığı anlamına gelir. Misak-ı Millî ve TBMM'nin açılışı daha sonraki gelişmelerdir."
    },
    {
      q: "23 Nisan 1920'de açılan TBMM'de yasama, yürütme ve yargı yetkilerinin mecliste toplanması aşağıdakilerden hangisiyle ifade edilir?",
      choices: ["Kuvvetler ayrılığı", "Meşruti monarşi", "Saltanat", "Güçler birliği", "Cumhurbaşkanlığı sistemi"],
      answer: 3,
      why: "Yasama, yürütme ve yargının tek bir organda toplanmasına güçler birliği denir. TBMM olağanüstü koşullarda bu ilkeyle çalışmıştır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Millî Mücadele'nin Hazırlık Dönemi",
      subtitle: "Samsun'dan Ankara'ya",
      say: "Merhaba! Bu derste Mondros'tan sonra başlayan işgallere karşı Türk milletinin nasıl örgütlendiğini, Mustafa Kemal'in genelgelerini ve kongrelerini, Misak-ı Millî'yi ve Büyük Millet Meclisi'nin açılışını öğreneceğiz."
    },
    {
      type: "bullets",
      title: "Mondros'tan sonra",
      items: ["İngiliz, Fransız, İtalyan işgalleri", "15 Mayıs 1919: İzmir'in işgali", "Bölgesel millî cemiyetler", "Kuva-yı Milliye doğdu"],
      say: "Mondros'tan sonra Anadolu'nun pek çok yeri İngiliz, Fransız ve İtalyan askerlerince işgal edildi. On beş Mayıs bin dokuz yüz on dokuzda Yunanların İzmir'i işgali halkı ayağa kaldırdı. Bölgesel millî cemiyetler kuruldu ve Kuva-yı Milliye doğdu."
    },
    {
      type: "timeline",
      title: "Samsun'dan Sivas'a",
      items: [
        { t: "19 Mayıs 1919", d: "Samsun'a çıkış" },
        { t: "Mayıs 1919", d: "Havza Genelgesi: protesto" },
        { t: "22 Haziran 1919", d: "Amasya Genelgesi" },
        { t: "Temmuz 1919", d: "Erzurum Kongresi" },
        { t: "Eylül 1919", d: "Sivas Kongresi" }
      ],
      say: "Mustafa Kemal on dokuz Mayıs bin dokuz yüz on dokuzda Samsun'a çıktı. Havza'da işgallerin mitinglerle protesto edilmesini istedi. Amasya Genelgesi ile mücadelenin yol haritasını çizdi. Ardından Erzurum ve Sivas kongreleri toplandı."
    },
    {
      type: "bullets",
      title: "Amasya Genelgesi",
      items: ["Gerekçe: vatan ve bağımsızlık tehlikede", "İstanbul hükümeti görevini yapamıyor", "Yöntem: milletin azim ve kararı", "Sivas'ta millî kongre"],
      say: "Amasya Genelgesi Millî Mücadele'nin gerekçesini, amacını ve yöntemini belirledi. Vatanın bütünlüğü ve milletin bağımsızlığı tehlikedeydi, İstanbul hükümeti görevini yapamıyordu. Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktı. Bu cümle millî egemenliğe yapılan ilk vurgudur."
    },
    {
      type: "compare",
      title: "Erzurum ve Sivas",
      left: { label: "Erzurum Kongresi", items: ["Toplanış bölgesel", "Kararlar millî", "Manda ve himaye reddedildi", "Temsil Heyeti seçildi"] },
      right: { label: "Sivas Kongresi", items: ["Toplanış ve kararlar millî", "Cemiyetler birleştirildi", "Temsil Heyeti bütün yurdu temsil etti", "İrade-i Milliye gazetesi"] },
      say: "Erzurum Kongresi doğu illerinin delegeleriyle toplandı ama aldığı kararlar bütün yurdu ilgilendiriyordu. Manda ve himaye ilk kez burada reddedildi ve Temsil Heyeti seçildi. Sivas Kongresi ise hem toplanışı hem kararlarıyla millîdir. Bütün cemiyetler tek çatı altında birleştirildi."
    },
    {
      type: "bullets",
      title: "Misak-ı Millî ve TBMM",
      items: ["Mebusan Meclisi kabul etti (1920)", "Halk oylaması ilkesi", "Kapitülasyonlar kabul edilemez", "İstanbul'un işgali: 16 Mart 1920", "TBMM açıldı: 23 Nisan 1920"],
      say: "Son Osmanlı Mebusan Meclisi Misak-ı Millî'yi kabul etti. Bu kararlar sınırlarımızı çizdi, halk oylaması ilkesini benimsedi ve kapitülasyonları reddetti. İtilaf devletleri bunun üzerine İstanbul'u resmen işgal etti. Yirmi üç Nisan bin dokuz yüz yirmide Ankara'da Büyük Millet Meclisi açıldı."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Amasya: millî egemenliğe ilk vurgu", "Erzurum: manda ve himayeye hayır", "Sivas: bütün cemiyetler birleşti", "TBMM: güçler birliği"],
      say: "Özetleyelim: Amasya Genelgesi millî egemenliği ilk kez vurguladı. Erzurum'da manda ve himaye reddedildi. Sivas'ta bütün cemiyetler birleşti. Büyük Millet Meclisi güçler birliği ilkesiyle çalışan ve millî egemenliğe dayanan bir meclisti. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "tar-u10",
  id: "tar-milli-mucadele-cepheler-lozan",
  title: "Millî Mücadele'de Cepheler, Mudanya ve Lozan",
  minutes: 65,
  level: 3,
  freq: 3,
  summary: "Sevr Antlaşması'nı, Doğu, Güney ve Batı cephelerindeki savaşları ve antlaşmaları, Mudanya Ateşkesi'ni ve Lozan Barış Antlaşması'nın maddelerini öğreneceksin.",
  goals: [
    "Doğu, Güney ve Batı cephelerindeki savaşları ve antlaşmaları sonuçlarıyla eşleştirir.",
    "Sakarya Meydan Muharebesi ve Büyük Taarruz'un askerî ve siyasi sonuçlarını açıklar.",
    "Lozan Barış Antlaşması'nın maddelerini Sevr ve Misak-ı Millî ile karşılaştırır.",
    "Millî Mücadele'deki askerî ve diplomatik gelişmeleri kronolojik olarak sıralar."
  ],
  sections: [
    {
      h: "Sevr ve düzenli ordu",
      body: "**Sevr Antlaşması (10 Ağustos 1920)** İstanbul hükümeti ile İtilaf devletleri arasında imzalandı. Doğu Anadolu'da bir Ermeni devleti kurulmasını, İzmir ve çevresi ile Doğu Trakya'nın Yunanistan'a bırakılmasını, Boğazların uluslararası bir komisyona verilmesini ve kapitülasyonların genişletilmesini öngörüyordu. Mebusan Meclisi kapalı olduğu için onaylanamadı ve **hukuken geçersiz** kaldı; TBMM Sevr'i tanımadı.\n\n**Kuva-yı Milliye** Yunan ilerleyişini yavaşlatıp TBMM'ye zaman kazandırdı; ancak merkeze bağlı olmayan yapısı nedeniyle yetersiz kaldı ve 1920 sonunda **düzenli ordu** kuruldu."
    },
    {
      h: "Doğu ve Güney cepheleri",
      body: "**Doğu Cephesi**'nde Kâzım Karabekir Paşa komutasındaki ordu Ermenileri yenerek Kars'ı aldı. **Gümrü Antlaşması (3 Aralık 1920)**, TBMM'nin uluslararası alanda imzaladığı **ilk antlaşma** ve ilk askerî-siyasi başarısıdır. Ermenistan Sevr'den vazgeçti; böylece Sevr'i geçersiz sayan ilk devlet oldu. Doğu sınırı daha sonra Sovyet Rusya ile yapılan **Moskova Antlaşması (Mart 1921)** ve Kafkas cumhuriyetleriyle yapılan **Kars Antlaşması (Ekim 1921)** ile kesinleşti; Batum Gürcistan'a bırakıldı.\n\n**Güney Cephesi**'nde düzenli ordu yoktu; Fransızlara ve onların desteklediği Ermeni birliklerine karşı halk Kuva-yı Milliye ile direndi. Bu direniş Maraş, Antep ve Urfa'ya sonradan **kahraman**, **gazi** ve **şanlı** unvanlarını kazandırdı. Cephe **Ankara Antlaşması (20 Ekim 1921)** ile kapandı: Fransa **TBMM'yi ve Misak-ı Millî'yi tanıyan ilk İtilaf devleti** oldu; bugünkü Suriye sınırı büyük ölçüde çizildi, Hatay sınır dışında kaldı ama özel bir yönetime bağlandı."
    },
    {
      h: "Batı Cephesi",
      body: "| Savaş | Tarih | Sonuç |\n| --- | --- | --- |\n| I. İnönü | Ocak 1921 | Düzenli ordunun ilk zaferi; Teşkilat-ı Esasiye kabul edildi; Londra Konferansı toplandı |\n| II. İnönü | Mart–Nisan 1921 | İtalyanlar Anadolu'dan çekilmeye başladı |\n| Kütahya–Eskişehir | Temmuz 1921 | Yenilgi; ordu Sakarya'nın doğusuna çekildi; Başkomutanlık Kanunu ve Tekalif-i Milliye emirleri |\n| Sakarya | 23 Ağustos–13 Eylül 1921 | Yunan saldırı gücü kırıldı; Mustafa Kemal'e mareşal rütbesi ve gazi unvanı verildi; Kars ve Ankara antlaşmaları imzalandı |\n| Büyük Taarruz | 26 Ağustos–9 Eylül 1922 | 30 Ağustos'ta Başkomutanlık Meydan Muharebesi kazanıldı; 9 Eylül'de İzmir kurtarıldı |\n\nLondra Konferansı'na TBMM temsilcilerinin de çağrılması, İtilaf devletlerinin TBMM'yi **fiilen tanıması** anlamına geliyordu. Sakarya'da Mustafa Kemal'in **\"Hattı müdafaa yoktur, sathı müdafaa vardır. O satıh bütün vatandır.\"** emri savunma anlayışını değiştirdi. Sakarya ile Türk ordusu savunmadan taarruza geçti ve **1683'ten beri süren geri çekilme** durdu."
    },
    {
      h: "Mudanya Ateşkesi (11 Ekim 1922)",
      body: "Büyük Taarruz'dan sonra TBMM ile İngiltere, Fransa ve İtalya arasında imzalandı; Yunanistan sonradan katıldı.\n\n- **Doğu Trakya** savaş yapılmadan, diplomasiyle kurtarıldı.\n- İstanbul'un yönetimi TBMM'ye bırakılacak, İtilaf askerleri barışa kadar İstanbul ve Boğazlarda kalacaktı.\n- Mondros geçersiz hâle geldi ve **Osmanlı Devleti hukuken sona erdi**."
    },
    {
      h: "Lozan Barış Antlaşması (24 Temmuz 1923)",
      body: "İtilaf devletlerinin konferansa hem TBMM'yi hem İstanbul hükümetini çağırması üzerine TBMM **saltanatı kaldırdı (1 Kasım 1922)**. İsmet Paşa başkanlığındaki heyetin yürüttüğü görüşmeler bir ara kesildi, sonra yeniden başladı.\n\n| Konu | Karar |\n| --- | --- |\n| Sınırlar | Suriye sınırı Ankara Antlaşması'ndaki gibi kaldı; Yunanistan sınırı Meriç nehri oldu, Karaağaç savaş tazminatına karşılık Türkiye'ye verildi; Gökçeada ve Bozcaada Türkiye'nin oldu; Irak sınırı (Musul) İngiltere ile görüşmeye bırakıldı |\n| Kapitülasyonlar | Tamamen kaldırıldı |\n| Osmanlı borçları | Osmanlı'dan ayrılan devletler arasında paylaştırıldı; Türkiye payını taksitle ödeyecekti |\n| Azınlıklar | Türk vatandaşı sayıldı; İstanbul Rumları ve Batı Trakya Türkleri dışında Türk–Yunan nüfus mübadelesi yapılacaktı |\n| Boğazlar | Başkanı Türk olan uluslararası bir komisyona bırakıldı; kıyılar silahsızlandırıldı |\n\nMusul sorunu 1926 Ankara Antlaşması ile Irak lehine sonuçlandı. Boğazlarda tam egemenlik **1936 Montrö Boğazlar Sözleşmesi** ile sağlandı. Lozan, yeni Türk devletinin bağımsızlığını uluslararası alanda tescil eden barış antlaşmasıdır.\n\n> TYT'de nasıl sorulur? Bir antlaşmanın maddesi verilir; hangi antlaşmaya ait olduğu ya da Misak-ı Millî'den taviz verilip verilmediği sorulur."
    }
  ],
  keyPoints: [
    "Sevr (1920) onaylanmadığı için hukuken geçersizdir; TBMM tanımadı.",
    "Gümrü (1920): TBMM'nin ilk antlaşması; Sevr'i geçersiz sayan ilk devlet Ermenistan.",
    "Moskova (Mart 1921): Batum Gürcistan'a bırakıldı; Kars Antlaşması (Ekim 1921) doğu sınırını kesinleştirdi.",
    "Ankara (1921): Fransa TBMM'yi tanıyan ilk İtilaf devleti; Güney Cephesi kapandı; Hatay sınır dışında kaldı.",
    "I. İnönü: düzenli ordunun ilk zaferi; Teşkilat-ı Esasiye ve Londra Konferansı.",
    "Sakarya: geri çekilme durdu, savunmadan taarruza geçildi; Mustafa Kemal'e mareşallik ve gazilik verildi.",
    "Mudanya (1922): Doğu Trakya savaşsız kurtarıldı; Osmanlı Devleti hukuken sona erdi.",
    "Lozan (1923): kapitülasyonlar kaldırıldı; Musul ve Boğazlarda tam egemenlik çözümsüz kaldı."
  ],
  pitfalls: [
    "Doğu Trakya'nın savaşla kurtarıldığını sanmak: Mudanya Ateşkesi ile diplomasi yoluyla kurtarıldı.",
    "Fransa'yı TBMM'nin antlaşma yaptığı ilk devlet sanmak: Fransa ilk İtilaf devletidir; ilk antlaşma Gümrü'dür.",
    "Lozan'da Musul'un Irak'a bırakıldığını düşünmek: Musul, 1926 Ankara Antlaşması ile bırakıldı.",
    "Kütahya–Eskişehir'i zafer saymak: bu savaşlar kaybedildi, ardından Sakarya geldi."
  ],
  examples: [
    {
      q: "Misak-ı Millî'de kapitülasyonların kaldırılması, Boğazların ise İstanbul ve Marmara'nın güvenliği şartıyla ticarete açılması kararlaştırılmıştı. Lozan'daki kapitülasyonlar, Boğazlar ve sınırlar hükümlerini bu kararlarla karşılaştırınız.",
      a: "1. **Kapitülasyonlar:** Lozan'da tamamen kaldırıldı. Misak-ı Millî'nin bu kararı tam olarak gerçekleşti.\n\n2. **Boğazlar:** Başkanı Türk olan uluslararası bir komisyona bırakıldı ve kıyılar silahsızlandırıldı. Bu durum egemenliği sınırladı ve ancak 1936 Montrö ile giderildi.\n\n3. **Sınırlar:** Misak-ı Millî sınırları içinde sayılan Musul ve Hatay ile geleceğinin halk oylamasıyla belirlenmesi istenen Batum ve Batı Trakya, Türkiye'nin sınırları dışında kaldı.\n\nSonuç: Lozan, Misak-ı Millî'yi büyük ölçüde gerçekleştirmiş; ancak sınırlar ve Boğazlar konusunda tavizler verilmiştir."
    }
  ],
  quiz: [
    {
      q: "Aşağıdakilerden hangisi TBMM'nin uluslararası alanda imzaladığı ilk antlaşmadır?",
      choices: ["Moskova Antlaşması", "Gümrü Antlaşması", "Ankara Antlaşması", "Kars Antlaşması", "Mudanya Ateşkes Antlaşması"],
      answer: 1,
      why: "Doğu Cephesi'ndeki zaferden sonra Ermenistan ile imzalanan Gümrü Antlaşması (3 Aralık 1920), TBMM'nin uluslararası alandaki ilk antlaşmasıdır."
    },
    {
      q: "Mustafa Kemal bir savaş sırasında \"Hattı müdafaa yoktur, sathı müdafaa vardır. O satıh bütün vatandır. Vatanın her karış toprağı, vatandaşın kanıyla ıslanmadıkça terk olunamaz.\" emrini vermiştir. Bu savaştan sonra TBMM kendisine mareşal rütbesi ve gazi unvanı vermiştir. Sözü edilen savaş aşağıdakilerden hangisidir?",
      choices: ["Sakarya Meydan Muharebesi", "I. İnönü Savaşı", "II. İnönü Savaşı", "Kütahya–Eskişehir Savaşları", "Büyük Taarruz"],
      answer: 0,
      why: "Sathı müdafaa emri Sakarya Meydan Muharebesi'nde verilmiştir. Bu zaferden sonra TBMM, Mustafa Kemal'e mareşal rütbesi ve gazi unvanı vermiştir."
    },
    {
      q: "I. Ankara Antlaşması\nII. Gümrü Antlaşması\nIII. Mudanya Ateşkes Antlaşması\nIV. Moskova Antlaşması\n\nYukarıdaki antlaşmaların imzalanış sırası aşağıdakilerden hangisidir?",
      choices: ["IV – II – I – III", "II – I – IV – III", "II – IV – III – I", "II – IV – I – III", "IV – II – III – I"],
      answer: 3,
      why: "Gümrü Aralık 1920, Moskova Mart 1921, Ankara Ekim 1921, Mudanya Ekim 1922'dir. Doğru sıra II – IV – I – III."
    },
    {
      q: "Büyük Taarruz'dan sonra imzalanan bir antlaşmayla Doğu Trakya'nın, Yunan ordusu tarafından boşaltılarak TBMM'ye teslim edilmesi kararlaştırılmıştır. Bu durum aşağıdakilerden hangisinin göstergesidir?",
      choices: ["Lozan Barış Antlaşması'nın imzalandığının", "Saltanatın kaldırıldığının", "Boğazlar sorununun tamamen çözüldüğünün", "Yunanistan'ın savaş tazminatı ödediğinin", "Bir bölgenin savaş yapılmadan diplomasiyle kurtarıldığının"],
      answer: 4,
      why: "Mudanya Ateşkes Antlaşması ile Doğu Trakya hiç savaş yapılmadan, diplomatik yolla kurtarılmıştır."
    },
    {
      q: "Lozan Barış Antlaşması'nda çözülemeyerek Türkiye ile İngiltere arasındaki görüşmelere bırakılan sorun aşağıdakilerden hangisidir?",
      choices: ["Kapitülasyonlar", "Osmanlı borçları", "Irak sınırı (Musul)", "Nüfus mübadelesi", "Gökçeada ve Bozcaada"],
      answer: 2,
      why: "Irak sınırı (Musul) Lozan'da çözülemedi ve İngiltere ile görüşmeye bırakıldı; sorun 1926 Ankara Antlaşması ile Irak lehine sonuçlandı."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Cephelerden Lozan'a",
      subtitle: "1920–1923",
      say: "Merhaba! Bu derste Sevr'e karşı Türk milletinin silahla ve diplomasiyle verdiği mücadeleyi göreceğiz. Doğu, Güney ve Batı cephelerini, Mudanya Ateşkesi'ni ve Lozan Barış Antlaşması'nı TYT'nin sevdiği ayrıntılarla öğreneceğiz."
    },
    {
      type: "bullets",
      title: "Sevr Antlaşması (1920)",
      items: ["Doğuda Ermeni devleti", "İzmir ve Doğu Trakya Yunanistan'a", "Boğazlar uluslararası komisyona", "Mebusan Meclisi onaylamadı"],
      say: "Sevr Antlaşması Anadolu'yu paylaşmayı öngörüyordu. Doğuda bir Ermeni devleti kurulacak, İzmir ve Doğu Trakya Yunanistan'a verilecek, Boğazlar uluslararası bir komisyona bırakılacaktı. Mebusan Meclisi kapalı olduğu için onaylanamadı, Büyük Millet Meclisi de Sevr'i tanımadı."
    },
    {
      type: "compare",
      title: "Doğu ve Güney cepheleri",
      left: { label: "Doğu Cephesi", items: ["Ermenilere karşı", "Kâzım Karabekir Paşa", "Gümrü: TBMM'nin ilk antlaşması"] },
      right: { label: "Güney Cephesi", items: ["Fransız ve Ermenilere karşı", "Kuva-yı Milliye ile direniş", "Ankara: Fransa TBMM'yi tanıdı"] },
      say: "Doğu Cephesi'nde Kâzım Karabekir Paşa Ermenileri yendi. Gümrü Antlaşması Büyük Millet Meclisi'nin imzaladığı ilk antlaşmadır. Güney Cephesi'nde düzenli ordu yoktu; Maraş, Antep ve Urfa halkı Kuva-yı Milliye ile direndi. Ankara Antlaşması ile Fransa meclisi tanıyan ilk İtilaf devleti oldu."
    },
    {
      type: "timeline",
      title: "Batı Cephesi",
      items: [
        { t: "Ocak 1921", d: "I. İnönü: düzenli ordunun ilk zaferi" },
        { t: "Mart 1921", d: "II. İnönü Zaferi" },
        { t: "Temmuz 1921", d: "Kütahya–Eskişehir yenilgisi" },
        { t: "Eylül 1921", d: "Sakarya: geri çekilme durdu" },
        { t: "30 Ağustos 1922", d: "Başkomutanlık Meydan Muharebesi" },
        { t: "9 Eylül 1922", d: "İzmir kurtarıldı" }
      ],
      say: "Birinci İnönü düzenli ordunun ilk zaferidir. İkinci İnönü'den sonra Kütahya Eskişehir'de yenilen ordu Sakarya'nın doğusuna çekildi. Yirmi iki gün süren Sakarya Savaşı'yla Yunan saldırı gücü kırıldı. Büyük Taarruz'da otuz Ağustos'ta zafer kazanıldı ve dokuz Eylül'de İzmir kurtarıldı."
    },
    {
      type: "bullets",
      title: "Sakarya'ya hazırlık",
      items: ["Başkomutanlık Kanunu", "Tekalif-i Milliye emirleri", "Halk ordunun ihtiyaçlarını karşıladı", "Sathı müdafaa anlayışı"],
      say: "Kütahya Eskişehir yenilgisinden sonra meclis, Başkomutanlık Kanunu ile yetkilerini geçici olarak Mustafa Kemal'e verdi. Tekalif-i Milliye emirleriyle halk ordunun ihtiyaçlarını karşıladı. Sakarya'da bir hattı değil bütün vatanı savunma anlayışı uygulandı."
    },
    {
      type: "bullets",
      title: "Mudanya Ateşkesi (1922)",
      items: ["Doğu Trakya savaşsız kurtarıldı", "İstanbul'un yönetimi TBMM'ye", "Mondros geçersiz oldu", "Osmanlı hukuken sona erdi"],
      say: "Mudanya Ateşkes Antlaşması ile Doğu Trakya hiç savaşılmadan, diplomasiyle kurtarıldı. İstanbul'un yönetimi Büyük Millet Meclisi'ne bırakıldı. Mondros geçersiz hâle geldi ve Osmanlı Devleti hukuken sona erdi."
    },
    {
      type: "compare",
      title: "Lozan'da",
      left: { label: "Çözülenler", items: ["Kapitülasyonlar kaldırıldı", "Batı sınırı Meriç nehri", "Borçlar paylaştırıldı", "Nüfus mübadelesi"] },
      right: { label: "Çözülemeyenler", items: ["Irak sınırı (Musul)", "Boğazlarda tam egemenlik"] },
      say: "Lozan'da kapitülasyonlar tamamen kaldırıldı, batı sınırı Meriç nehri oldu, Osmanlı borçları paylaştırıldı ve nüfus mübadelesi kararlaştırıldı. Irak sınırı çözülemedi ve Musul sonradan Irak'a bırakıldı. Boğazlarda tam egemenlik ise bin dokuz yüz otuz altıda Montrö ile sağlandı."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Gümrü: ilk antlaşma", "Ankara: ilk İtilaf tanıması", "Sakarya: taarruza geçiş", "Mudanya: Doğu Trakya savaşsız", "Lozan: bağımsızlığın tescili"],
      say: "Özetleyelim: Gümrü meclisin ilk antlaşmasıdır. Ankara Antlaşması ile Fransa meclisi tanıdı. Sakarya'da savunmadan taarruza geçildi. Mudanya'da Doğu Trakya savaşsız kurtarıldı. Lozan ise yeni Türk devletinin bağımsızlığını bütün dünyaya kabul ettirdi. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "tarih",
  id: "tar-u11",
  order: 110,
  title: "Türk İnkılabı ve Atatürkçülük",
  grade: 12,
  maarif: "T.C. İnkılap Tarihi ve Atatürkçülük 12. sınıf, 2. ünite: Türk İnkılabı ve Atatürkçülük"
});

TYT.topic({
  unit: "tar-u11",
  id: "tar-ataturk-inkilaplari",
  title: "Cumhuriyet'in İlanı ve Atatürk İnkılapları",
  minutes: 60,
  level: 2,
  freq: 3,
  summary: "Saltanatın kaldırılmasından Cumhuriyet'in ilanına, siyasi, hukuki, eğitim-kültür, toplumsal ve ekonomik alanlarda yapılan inkılapları ve çok partili hayata geçiş denemelerini öğreneceksin.",
  goals: [
    "Atatürk inkılaplarını alanlarına göre sınıflandırır ve kronolojik olarak sıralar.",
    "Saltanatın ve halifeliğin kaldırılmasını millî egemenlik ve laiklik açısından yorumlar.",
    "Türk Medeni Kanunu'nun toplumsal hayata etkilerini değerlendirir.",
    "Cumhuriyet'in ilk yıllarındaki ekonomik politikaları dönemin koşullarıyla ilişkilendirir."
  ],
  sections: [
    {
      h: "Siyasi alanda inkılaplar",
      body: "- **Saltanatın kaldırılması (1 Kasım 1922):** Lozan'a iki hükümetin çağrılması üzerine TBMM saltanatı kaldırdı; halifelik yalnızca dinî bir makam olarak bırakıldı.\n- **Ankara'nın başkent olması (13 Ekim 1923).**\n- **Cumhuriyet'in ilanı (29 Ekim 1923):** Meclis hükümeti sisteminin yol açtığı hükümet bunalımı üzerine Teşkilat-ı Esasiye değiştirildi. Mustafa Kemal ilk cumhurbaşkanı, İsmet Paşa ilk başbakan oldu; rejimin adı belirlendi.\n- **Halifeliğin kaldırılması (3 Mart 1924):** Aynı gün Tevhid-i Tedrisat Kanunu kabul edildi; Şer'iye ve Evkaf Vekâleti ile Erkân-ı Harbiye Vekâleti kaldırıldı. Laik devlet yapısına geçişte önemli bir adım atıldı.\n\n**Çok partili hayat denemeleri:** Cumhuriyet Halk Fırkası'na karşı kurulan **Terakkiperver Cumhuriyet Fırkası (1924)**, Şeyh Sait İsyanı'nın ardından kapatıldı (1925). **Serbest Cumhuriyet Fırkası (1930)** ise kısa süre sonra kendini feshetti. Çok partili hayata kalıcı geçiş 1946'da gerçekleşti."
    },
    {
      h: "Hukuk alanında inkılaplar",
      body: "Osmanlı'dan kalan **hukuk ikiliği** sona erdirildi. Şer'iye mahkemeleri kaldırıldı (1924) ve **hukuk birliği** sağlandı. İsviçre'den uyarlanan **Türk Medeni Kanunu** 17 Şubat 1926'da kabul edildi:\n\n- Tek eşlilik ve **resmî nikâh** zorunlu oldu.\n- Kadın ile erkek mirasta, boşanmada ve tanıklıkta **eşit** sayıldı.\n- Aile hayatı dinî kurallara göre değil, laik hukuka göre düzenlendi.\n\nBorçlar Kanunu İsviçre'den, Ceza Kanunu İtalya'dan uyarlandı. 1921 Teşkilat-ı Esasiye'nin yerine **1924 Anayasası** kabul edildi; 1928'de \"Devletin dini İslam'dır\" ifadesi anayasadan çıkarıldı, 1937'de **laiklik** anayasaya girdi."
    },
    {
      h: "Eğitim ve kültür alanında inkılaplar",
      body: "- **Tevhid-i Tedrisat Kanunu (3 Mart 1924):** Bütün okullar Maarif Vekâletine bağlandı, medreseler kapatıldı; **öğretim birliği** sağlandı.\n- **Harf İnkılabı (1 Kasım 1928):** Latin harflerine dayanan yeni Türk alfabesi kabul edildi. Okuma yazmayı yaygınlaştırmak için **Millet Mektepleri** açıldı; Mustafa Kemal \"Başöğretmen\" olarak anıldı.\n- **Türk Tarih Kurumu (1931)** ve **Türk Dil Kurumu (1932)** kuruldu; Türk tarihi ve dili üzerine bilimsel çalışmalar başladı.\n- **Üniversite Reformu (1933):** Darülfünun kapatılarak yerine İstanbul Üniversitesi kuruldu."
    },
    {
      h: "Toplumsal hayatta inkılaplar",
      body: "| İnkılap | Tarih |\n| --- | --- |\n| Şapka Kanunu | 1925 |\n| Tekke, zaviye ve türbelerin kapatılması | 1925 |\n| Uluslararası saat ve takvim | 1925 (takvim 1926'dan itibaren) |\n| Ölçüler Kanunu (metre, kilogram, litre) | 1931 |\n| Soyadı Kanunu; lakap ve unvanların kaldırılması | 1934 |\n| Hafta tatilinin pazar gününe alınması | 1935 |\n\nKadınlar **1930**'da belediye, **1933**'te muhtarlık, **1934**'te milletvekili seçimlerinde seçme ve seçilme hakkı kazandı; 1935 seçimleriyle kadın milletvekilleri ilk kez meclise girdi. Bu haklar Fransa ve İtalya gibi birçok Avrupa ülkesinden önce tanındı."
    },
    {
      h: "Ekonomi alanında inkılaplar",
      body: "- **İzmir İktisat Kongresi (17 Şubat–4 Mart 1923):** Lozan görüşmeleri kesildiği sırada toplandı; çiftçi, tüccar, sanayici ve işçi temsilcileri katıldı. **Misak-ı İktisadi** kabul edildi; siyasi bağımsızlığın ekonomik bağımsızlıkla tamamlanacağı vurgulandı, yerli malı kullanımı ve millî ekonomi hedeflendi. Yabancı sermaye Türk kanunlarına uymak şartıyla kabul edildi.\n- **Aşar vergisinin kaldırılması (1925):** Köylünün üzerindeki ağır yük kaldırıldı.\n- **Kabotaj Kanunu (1926):** Türk karasularında taşımacılık hakkı Türk gemilerine verildi.\n- **Teşvik-i Sanayi Kanunu (1927):** Özel girişimcilerin sanayi yatırımları desteklendi.\n- **1929 Dünya Ekonomik Bunalımı**'ndan sonra özel sermayenin yetersizliği nedeniyle **devletçilik** uygulandı; I. Beş Yıllık Sanayi Planı (1934) hazırlandı, Sümerbank ve Etibank kuruldu.\n\n> TYT'de nasıl sorulur? Bir inkılap verilir; hangi alana ait olduğu, hangi sorunu çözmeye yönelik olduğu ya da diğer inkılaplarla kronolojik ilişkisi sorulur."
    }
  ],
  keyPoints: [
    "Saltanat 1 Kasım 1922'de kaldırıldı; Cumhuriyet 29 Ekim 1923'te ilan edildi.",
    "3 Mart 1924: halifelik kaldırıldı, Tevhid-i Tedrisat kabul edildi, Şer'iye ve Evkaf ile Erkân-ı Harbiye vekâletleri kaldırıldı.",
    "Türk Medeni Kanunu (1926): tek eşlilik, resmî nikâh, kadın-erkek eşitliği; hukuk birliği.",
    "Harf İnkılabı 1 Kasım 1928; Millet Mektepleri okuma yazmayı yaygınlaştırdı.",
    "Kadınlara seçme ve seçilme hakkı: 1930 belediye, 1933 muhtarlık, 1934 milletvekili.",
    "1925: şapka, tekke ve zaviyeler, saat ve takvim; 1931: ölçüler; 1934: soyadı.",
    "İzmir İktisat Kongresi (1923): Misak-ı İktisadi; 1925'te aşar kaldırıldı.",
    "1929 bunalımından sonra devletçilik ve I. Beş Yıllık Sanayi Planı."
  ],
  pitfalls: [
    "Halifeliğin saltanatla birlikte kaldırıldığını sanmak: saltanat 1922'de, halifelik 1924'te kaldırıldı.",
    "Laikliğin 1924 Anayasası'nda yer aldığını sanmak: laiklik anayasaya 1937'de girdi.",
    "Kadınların seçme ve seçilme hakkını tek seferde aldığını düşünmek: belediye, muhtarlık ve milletvekilliği aşamalıdır.",
    "Devletçiliğin Cumhuriyet'in ilk yıllarından itibaren uygulandığını sanmak: önce özel girişim desteklendi, devletçilik 1929 bunalımından sonra ağırlık kazandı."
  ],
  examples: [
    {
      q: "Aşağıdaki inkılapları alanlarına göre sınıflandırınız ve ortak amaçlarını belirtiniz: Tevhid-i Tedrisat Kanunu, Türk Medeni Kanunu, Soyadı Kanunu, aşarın kaldırılması, halifeliğin kaldırılması.",
      a: "| İnkılap | Alan |\n| --- | --- |\n| Halifeliğin kaldırılması | Siyasi |\n| Türk Medeni Kanunu | Hukuk |\n| Tevhid-i Tedrisat Kanunu | Eğitim |\n| Soyadı Kanunu | Toplumsal hayat |\n| Aşarın kaldırılması | Ekonomi |\n\nOrtak amaç: Türk toplumunu **çağdaş uygarlık düzeyine** ulaştırmak; egemenliği millete dayanan, laik ve modern bir devlet ve toplum yapısı kurmaktır.\n\nDikkat: Bazı inkılaplar birden çok alanı etkiler. Örneğin Medeni Kanun hem hukuku hem de kadının toplumdaki konumunu değiştirmiştir."
    }
  ],
  quiz: [
    {
      q: "3 Mart 1924'te kabul edilen kanunlarla aşağıdakilerden hangisi gerçekleştirilmemiştir?",
      choices: ["Halifeliğin kaldırılması", "Öğretim birliğinin sağlanması", "Şer'iye ve Evkaf Vekâleti'nin kaldırılması", "Erkân-ı Harbiye Vekâleti'nin kaldırılması", "Saltanatın kaldırılması"],
      answer: 4,
      why: "Saltanat 1 Kasım 1922'de kaldırılmıştır. Diğer gelişmelerin hepsi 3 Mart 1924'te gerçekleşmiştir."
    },
    {
      q: "1926'dan önce aile hayatına ilişkin konular dinî kurallara göre düzenleniyordu. 1926'dan sonra evlilik için resmî nikâh zorunlu hâle geldi, birden fazla eşle evlenmek yasaklandı, miras paylaşımında kadın ve erkeğe eşit haklar tanındı. Bu değişiklikler aşağıdakilerden hangisiyle gerçekleşmiştir?",
      choices: ["Tevhid-i Tedrisat Kanunu", "Teşkilat-ı Esasiye Kanunu", "Soyadı Kanunu", "Türk Medeni Kanunu", "Teşvik-i Sanayi Kanunu"],
      answer: 3,
      why: "Resmî nikâh, tek eşlilik ve mirasta eşitlik 1926'da kabul edilen Türk Medeni Kanunu ile getirilmiştir."
    },
    {
      q: "Türkiye'de kadınlar 1930'da belediye, 1933'te muhtarlık, 1934'te milletvekili seçimlerinde seçme ve seçilme hakkı kazanmıştır. Fransa'da kadınlar ilk kez 1945'te, İtalya'da ise 1946'da oy kullanmıştır. Bu bilgilere göre aşağıdakilerden hangisine ulaşılabilir?",
      choices: ["Türkiye'de kadınlar siyasi haklarını tek bir kanunla almıştır.", "Türkiye'de kadınlar siyasi haklarını bazı Avrupa ülkelerinden önce kazanmıştır.", "Kadınlara siyasi haklar Medeni Kanun ile verilmiştir.", "Fransa ve İtalya, Türkiye'yi örnek alarak bu hakları tanımıştır.", "Kadınlar ilk olarak milletvekili seçimlerine katılmıştır."],
      answer: 1,
      why: "Türkiye'de kadınların siyasi hakları 1930–1934 arasında aşama aşama tanınmıştır; Fransa ve İtalya'da kadınlar ilk kez 1945 ve 1946'da oy kullanmıştır. Diğer seçenekler metinden çıkarılamaz ya da metinle çelişir."
    },
    {
      q: "1923'te Lozan görüşmelerinin kesildiği sırada toplanan bir kongrede yerli malı kullanılması, israftan kaçınılması ve yabancı sermayenin Türk kanunlarına uymak şartıyla kabul edilmesi gibi kararlar alınmıştır. Bu kongrenin toplanma zamanı ve kararları dikkate alındığında aşağıdakilerden hangisi söylenebilir?",
      choices: ["Ekonominin tamamen devlet eliyle yönetilmesi kararlaştırılmıştır.", "Kapitülasyonların sürdürülmesi kabul edilmiştir.", "Siyasi bağımsızlığın ekonomik bağımsızlıkla tamamlanması hedeflenmiştir.", "Yabancı sermaye tamamen yasaklanmıştır.", "Tarım yerine yalnızca sanayi desteklenmiştir."],
      answer: 2,
      why: "İzmir İktisat Kongresi, Lozan'da ekonomik konuların tartışıldığı bir dönemde toplanarak millî ekonomi ve ekonomik bağımsızlık hedefini ortaya koymuştur. Yabancı sermaye yasaklanmamış, Türk kanunlarına uyma şartına bağlanmıştır."
    },
    {
      q: "I. Harf İnkılabı\nII. Cumhuriyet'in ilanı\nIII. Soyadı Kanunu\nIV. Türk Medeni Kanunu'nun kabulü\n\nYukarıdaki inkılapların kronolojik sıralaması aşağıdakilerden hangisidir?",
      choices: ["II – IV – I – III", "II – I – IV – III", "IV – II – I – III", "II – IV – III – I", "I – II – IV – III"],
      answer: 0,
      why: "Cumhuriyet 1923, Medeni Kanun 1926, Harf İnkılabı 1928, Soyadı Kanunu 1934'tür. Doğru sıra II – IV – I – III."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Atatürk İnkılapları",
      subtitle: "Çağdaş Türkiye'nin inşası",
      say: "Merhaba! Bu derste saltanatın kaldırılmasından Cumhuriyet'in ilanına, hukuktan eğitime, toplumsal hayattan ekonomiye kadar Atatürk inkılaplarını alan alan inceleyeceğiz. Tarihleri ve hangi alana ait olduklarını iyi öğrenmek TYT'de sana puan kazandırır."
    },
    {
      type: "timeline",
      title: "Siyasi inkılaplar",
      items: [
        { t: "1 Kasım 1922", d: "Saltanat kaldırıldı" },
        { t: "13 Ekim 1923", d: "Ankara başkent oldu" },
        { t: "29 Ekim 1923", d: "Cumhuriyet ilan edildi" },
        { t: "3 Mart 1924", d: "Halifelik kaldırıldı" }
      ],
      say: "Lozan'a iki hükümet çağrılınca bir Kasım bin dokuz yüz yirmi ikide saltanat kaldırıldı. Ankara başkent oldu ve yirmi dokuz Ekim bin dokuz yüz yirmi üçte Cumhuriyet ilan edildi. Üç Mart bin dokuz yüz yirmi dörtte halifelik de kaldırıldı."
    },
    {
      type: "bullets",
      title: "3 Mart 1924",
      items: ["Halifelik kaldırıldı", "Tevhid-i Tedrisat Kanunu", "Şer'iye ve Evkaf Vekâleti kaldırıldı", "Erkân-ı Harbiye Vekâleti kaldırıldı"],
      say: "Üç Mart bin dokuz yüz yirmi dört çok önemli bir gündür. Aynı gün halifelik kaldırıldı, bütün okullar tek çatı altında toplandı ve din işlerine bakan bakanlık kaldırıldı. Ordunun siyasetten ayrılması için genelkurmay da bakanlık olmaktan çıkarıldı."
    },
    {
      type: "bullets",
      title: "Türk Medeni Kanunu (1926)",
      items: ["Tek eşlilik ve resmî nikâh", "Mirasta kadın-erkek eşitliği", "Boşanma ve tanıklıkta eşitlik", "Hukuk birliği sağlandı"],
      say: "Bin dokuz yüz yirmi altıda İsviçre'den uyarlanan Türk Medeni Kanunu kabul edildi. Tek eşlilik ve resmî nikâh zorunlu oldu. Kadın ve erkek miras, boşanma ve tanıklıkta eşit sayıldı. Böylece hukuk birliği sağlandı ve aile hayatı yeniden düzenlendi."
    },
    {
      type: "compare",
      title: "Eğitim ve toplum",
      left: { label: "Eğitim ve kültür", items: ["Tevhid-i Tedrisat (1924)", "Harf İnkılabı (1928)", "Millet Mektepleri", "Tarih ve Dil kurumları"] },
      right: { label: "Toplumsal hayat", items: ["Şapka, tekke ve zaviyeler (1925)", "Saat ve takvim (1925)", "Ölçüler Kanunu (1931)", "Soyadı Kanunu (1934)"] },
      say: "Eğitimde öğretim birliği sağlandı, bin dokuz yüz yirmi sekizde yeni Türk harfleri kabul edildi ve Millet Mektepleri açıldı. Toplumsal hayatta şapka giyilmesi, tekke ve zaviyelerin kapatılması, uluslararası saat, takvim ve ölçüler ile Soyadı Kanunu öne çıkar."
    },
    {
      type: "timeline",
      title: "Kadının hakları",
      items: [
        { t: "1926", d: "Medeni Kanun: aile hukukunda eşitlik" },
        { t: "1930", d: "Belediye seçimleri" },
        { t: "1933", d: "Muhtarlık seçimleri" },
        { t: "1934", d: "Milletvekili seçimleri" }
      ],
      say: "Kadınlar önce Medeni Kanun ile aile hayatında eşit haklar kazandı. Bin dokuz yüz otuzda belediye, bin dokuz yüz otuz üçte muhtarlık, bin dokuz yüz otuz dörtte de milletvekili seçimlerinde seçme ve seçilme hakkı elde etti. Bu haklar birçok Avrupa ülkesinden önce tanındı."
    },
    {
      type: "bullets",
      title: "Ekonomi",
      items: ["İzmir İktisat Kongresi (1923)", "Aşar kaldırıldı (1925)", "Kabotaj Kanunu (1926)", "Teşvik-i Sanayi Kanunu (1927)", "1929 sonrası devletçilik"],
      say: "İzmir İktisat Kongresi ekonomik bağımsızlığın yol haritasını çizdi. Aşar vergisinin kaldırılması köylüyü rahatlattı. Kabotaj Kanunu ile kıyılarımızdaki taşımacılık Türk gemilerine verildi, Teşvik-i Sanayi Kanunu ile özel sanayi desteklendi. Dünya ekonomik bunalımından sonra ise devletçilik uygulandı."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Saltanat 1922, Cumhuriyet 1923", "3 Mart 1924: halifelik ve öğretim birliği", "Medeni Kanun 1926, yeni harfler 1928", "Kadına milletvekilliği hakkı 1934"],
      say: "Özetleyelim: Saltanat bin dokuz yüz yirmi ikide kaldırıldı, Cumhuriyet bir yıl sonra ilan edildi. Halifeliğin kaldırılması ve öğretim birliği aynı güne denk gelir. Medeni Kanun ve Harf İnkılabı toplumu derinden değiştirdi. Kadınlar milletvekili seçme ve seçilme hakkını bin dokuz yüz otuz dörtte kazandı. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "tar-u11",
  id: "tar-ataturk-ilkeleri",
  title: "Atatürk İlkeleri",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Cumhuriyetçilik, milliyetçilik, halkçılık, devletçilik, laiklik ve inkılapçılık ilkelerini, bütünleyici ilkeleri ve inkılapların hangi ilkelerle ilişkili olduğunu öğreneceksin.",
  goals: [
    "Atatürk ilkelerinin her birini tanımlar ve temel amaçlarını açıklar.",
    "İnkılapları ilgili oldukları ilkelerle ilişkilendirir.",
    "Atatürk milliyetçiliğinin özelliklerini ırka ve ümmete dayalı anlayışlarla karşılaştırır.",
    "Bütünleyici ilkelerin temel ilkelerle bağlantısını yorumlar."
  ],
  sections: [
    {
      h: "İlkelerin temeli",
      body: "Atatürk ilkeleri, Türk inkılabının amacını ve yöntemini belirleyen fikir sistemidir. İlkeler 1927'den itibaren Cumhuriyet Halk Fırkası'nın tüzük ve programında yer aldı, 1931'de altı ilke olarak tamamlandı ve partinin amblemindeki **altı ok** ile simgelendi. **1937**'de anayasaya girdi.\n\nOrtak amaçları, Türk milletini **çağdaş uygarlık düzeyinin üzerine** çıkarmak ve bağımsız, millî egemenliğe dayalı bir devleti yaşatmaktır. İlkeler birbirini tamamlar: Örneğin laiklik olmadan millî egemenliğe dayalı bir cumhuriyet, cumhuriyet olmadan halkçılık düşünülemez. Atatürk ilkeleri kalıplaşmış kurallar değildir; akla, bilime ve toplumun ihtiyaçlarına dayandığı için değişen koşullara uyum sağlayabilir."
    },
    {
      h: "Cumhuriyetçilik, milliyetçilik, halkçılık",
      body: "**Cumhuriyetçilik:** Millî egemenliğe dayanan, halkın yöneticilerini seçimle belirlediği yönetim biçimini benimser. Saltanatın kaldırılması, Cumhuriyet'in ilanı ve kadınlara siyasi hakların tanınması bu ilkeyle ilgilidir. \"Egemenlik kayıtsız şartsız milletindir.\" sözü ilkenin özüdür.\n\n**Milliyetçilik:** Ortak tarih, dil, kültür ve ülkü etrafında birleşen Türk milletinin bağımsızlığını ve birliğini esas alır. Atatürk milliyetçiliği **birleştirici, barışçı ve çağdaştır**; ırk ya da din birliğine değil, **kültür ve ülkü birliğine** dayanır. Kapitülasyonların kaldırılması, Kabotaj Kanunu, Türk Tarih Kurumu ve Türk Dil Kurumu'nun kurulması bu ilkeyle ilgilidir.\n\n**Halkçılık:** Kanun önünde eşitliği, hiçbir kişiye, aileye ya da sınıfa ayrıcalık tanınmamasını ve devletin halkın yararına çalışmasını savunur. Halkçılık sınıf çatışmasını reddeder; toplumu dayanışma içindeki meslek gruplarından oluşan bir bütün olarak görür. Aşarın kaldırılması, lakap ve unvanların kaldırılması, Soyadı Kanunu ve Millet Mektepleri halkçılıkla ilişkilidir."
    },
    {
      h: "Devletçilik, laiklik, inkılapçılık",
      body: "**Devletçilik:** Özel girişimin yetersiz kaldığı alanlarda devletin ekonomik yatırım yapmasıdır. Özel girişimi ortadan kaldırmaz, onu tamamlar; bu yüzden devlet ile özel sektörün birlikte yer aldığı **karma ekonomi** modeli oluştu. 1929 Dünya Ekonomik Bunalımı'ndan sonra ağırlık kazandı; I. Beş Yıllık Sanayi Planı, Sümerbank ve Etibank bu ilkenin uygulamalarıdır.\n\n**Laiklik:** Din ve devlet işlerinin birbirinden ayrılması, devletin bütün inançlara eşit uzaklıkta durması ve din ve vicdan özgürlüğünün güvence altına alınmasıdır. Halifeliğin kaldırılması, Tevhid-i Tedrisat, Şer'iye ve Evkaf Vekâleti'nin kaldırılması, Medeni Kanun ve \"Devletin dini İslam'dır\" ifadesinin anayasadan çıkarılması (1928) laiklikle ilgilidir.\n\n**İnkılapçılık:** Yapılan inkılapları korumayı ve toplumu çağdaş uygarlık düzeyine ulaştırmak için gerekli yenilikleri sürdürmeyi esas alır. Diğer ilkelerin koruyucusudur ve akılcılık ile bilimsellik anlayışına dayanır."
    },
    {
      h: "Bütünleyici ilkeler ve ilke–inkılap ilişkisi",
      body: "Temel ilkeleri tamamlayan **bütünleyici ilkelerin** başlıcaları şunlardır: millî egemenlik, millî bağımsızlık, millî birlik ve beraberlik, yurtta barış dünyada barış, çağdaşlaşma, bilimsellik ve akılcılık, insan ve insanlık sevgisi.\n\n| İnkılap | İlişkili ilkeler |\n| --- | --- |\n| Saltanatın kaldırılması | Cumhuriyetçilik |\n| Halifeliğin kaldırılması | Laiklik, cumhuriyetçilik |\n| Tevhid-i Tedrisat | Laiklik, halkçılık |\n| Harf İnkılabı | Milliyetçilik, halkçılık, inkılapçılık |\n| Kabotaj Kanunu | Milliyetçilik |\n| Aşarın kaldırılması | Halkçılık |\n\n> İpucu: Bir inkılap birden fazla ilkeyle ilişkili olabilir. Soruda \"doğrudan\" ya da \"öncelikle\" ifadesi varsa en belirgin ilişkiyi seç. Öncülde \"eşitlik\" geçiyorsa halkçılık, \"din ve devlet işlerinin ayrılması\" geçiyorsa laiklik, \"egemenlik\" geçiyorsa cumhuriyetçilik akla gelmelidir.\n\n> TYT'de nasıl sorulur? Bir inkılap ya da uygulama anlatılır ve doğrudan ilişkili olduğu ilke sorulur; bazen de verilen bir ilkeyle ilişkilendirilemeyecek inkılabı bulman istenir."
    }
  ],
  keyPoints: [
    "Altı ilke 1931'de tamamlandı, 1937'de anayasaya girdi.",
    "Cumhuriyetçilik: millî egemenlik ve seçimle yönetim; saltanatın kaldırılması, Cumhuriyet'in ilanı.",
    "Milliyetçilik: kültür ve ülkü birliğine dayanır; birleştirici, barışçı ve çağdaştır.",
    "Halkçılık: kanun önünde eşitlik, sınıf ayrıcalığının reddi; aşarın, lakap ve unvanların kaldırılması.",
    "Devletçilik: özel girişimin yetersiz kaldığı alanlarda devlet yatırımı; 1929 bunalımından sonra.",
    "Laiklik: din ve devlet işlerinin ayrılması; halifelik, Tevhid-i Tedrisat, Medeni Kanun.",
    "İnkılapçılık: inkılapları korumak ve yeniliği sürdürmek; diğer ilkelerin koruyucusu.",
    "Bütünleyici ilkeler: millî egemenlik, bağımsızlık, birlik ve beraberlik, yurtta barış dünyada barış, bilimsellik."
  ],
  pitfalls: [
    "Devletçiliği özel girişimin yasaklanması sanmak: devletçilik özel girişimi tamamlar.",
    "Atatürk milliyetçiliğini ırka dayalı sanmak: ortak kültür ve ülkü birliğine dayanır.",
    "Laikliği dinsizlik olarak yorumlamak: laiklik din ve vicdan özgürlüğünü güvenceye alır.",
    "Her inkılabı yalnızca tek bir ilkeyle eşleştirmek: çoğu inkılap birden fazla ilkeyle ilişkilidir."
  ],
  examples: [
    {
      q: "\"Türkiye Cumhuriyeti'ni kuran Türk halkına Türk milleti denir.\" ve \"Yurtta sulh, cihanda sulh.\" sözlerini Atatürk milliyetçiliğinin özellikleri açısından yorumlayınız.",
      a: "1. İlk söz, milleti ırk ya da din üzerinden değil, ortak vatandaşlık ve kültür üzerinden tanımlar. Bu, Atatürk milliyetçiliğinin **birleştirici** ve **kapsayıcı** niteliğini gösterir.\n\n2. İkinci söz, Türk milliyetçiliğinin başka milletlerin haklarına saygılı, **barışçı** ve saldırganlığı reddeden bir anlayış olduğunu gösterir; bütünleyici ilkelerden yurtta barış dünyada barış ile doğrudan bağlantılıdır.\n\nSonuç: Atatürk milliyetçiliği ırkçılıktan ve ümmetçilikten ayrılan; vatandaşlık, kültür birliği ve barışa dayanan çağdaş bir milliyetçiliktir."
    }
  ],
  quiz: [
    {
      q: "Lakap ve unvanların kaldırılması ile aşar vergisinin kaldırılması aşağıdaki ilkelerden hangisiyle doğrudan ilgilidir?",
      choices: ["Halkçılık", "Laiklik", "Devletçilik", "Milliyetçilik", "Cumhuriyetçilik"],
      answer: 0,
      why: "Toplumda ayrıcalık yaratan unvanların kaldırılması ve köylünün ağır vergi yükünden kurtarılması, kanun önünde eşitliği ve halkın yararını esas alan halkçılık ilkesiyle ilgilidir."
    },
    {
      q: "1929'da başlayan dünya ekonomik bunalımı Türkiye'de tarım ürünlerinin fiyatlarını düşürmüştür. Özel sermaye büyük sanayi yatırımlarını yapacak güçte olmadığı için devlet, Sümerbank gibi kuruluşlar aracılığıyla fabrikalar kurmaya başlamıştır. Bu uygulama aşağıdaki ilkelerden hangisiyle doğrudan ilgilidir?",
      choices: ["Laiklik", "Cumhuriyetçilik", "Devletçilik", "Milliyetçilik", "İnkılapçılık"],
      answer: 2,
      why: "Özel girişimin yetersiz kaldığı alanlarda devletin yatırım yapması devletçilik ilkesinin tanımıdır."
    },
    {
      q: "Bir öğrenci ödevinde şu gelişmeleri bir araya getirmiştir: halifeliğin kaldırılması, Şer'iye ve Evkaf Vekâleti'nin kaldırılması ve \"Devletin dini İslam'dır\" ifadesinin anayasadan çıkarılması. Öğrencinin bu gelişmeleri ortak olarak ilişkilendirdiği ilke aşağıdakilerden hangisidir?",
      choices: ["Halkçılık", "Milliyetçilik", "Devletçilik", "İnkılapçılık", "Laiklik"],
      answer: 4,
      why: "Üç gelişmenin ortak noktası din ve devlet işlerinin birbirinden ayrılmasıdır; bu da laiklik ilkesidir."
    },
    {
      q: "Atatürk'e göre millet; dil, kültür ve ülkü birliğiyle birbirine bağlı vatandaşlardan oluşan bir topluluktur. O, başka milletlerin haklarına saygılı olmayı ve barışı korumayı da milliyetçiliğin gereği saymıştır. Bu bilgilere göre Atatürk milliyetçiliği için aşağıdakilerden hangisi söylenemez?",
      choices: ["Birleştiricidir.", "Barışçıdır.", "Kültür birliğini esas alır.", "Irk birliğine dayanır.", "Vatandaşlık bağını önemser."],
      answer: 3,
      why: "Metinde milletin dil, kültür ve ülkü birliğiyle tanımlandığı belirtilmiştir; ırk birliğine dayandığı söylenemez. Diğer özellikler metinden çıkarılabilir."
    },
    {
      q: "Yapılan inkılapları korumayı, toplumun ihtiyaçlarına göre yeni yenilikler yapmayı amaçlayan ve diğer ilkelerin koruyucusu sayılan ilke aşağıdakilerden hangisidir?",
      choices: ["Devletçilik", "İnkılapçılık", "Halkçılık", "Milliyetçilik", "Cumhuriyetçilik"],
      answer: 1,
      why: "İnkılapları koruyan ve yenileşmenin sürmesini isteyen ilke inkılapçılıktır; bu yüzden diğer ilkelerin koruyucusu sayılır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Atatürk İlkeleri",
      subtitle: "Altı ok ve bütünleyici ilkeler",
      say: "Merhaba! Bu derste Türk inkılabının yol haritası olan Atatürk ilkelerini öğreneceğiz. Her ilkenin anlamını ve hangi inkılaplarla ilişkili olduğunu bilmek, TYT'de en sık sorulan soru tiplerinden birini çözmeni sağlar."
    },
    {
      type: "bullets",
      title: "Altı temel ilke",
      items: ["Cumhuriyetçilik", "Milliyetçilik", "Halkçılık", "Devletçilik", "Laiklik", "İnkılapçılık"],
      say: "Altı temel ilke cumhuriyetçilik, milliyetçilik, halkçılık, devletçilik, laiklik ve inkılapçılıktır. Bu ilkeler partinin amblemindeki altı okla simgelendi ve bin dokuz yüz otuz yedide anayasaya girdi."
    },
    {
      type: "compare",
      title: "Cumhuriyetçilik ve halkçılık",
      left: { label: "Cumhuriyetçilik", items: ["Millî egemenlik", "Seçimle yönetim", "Saltanatın kaldırılması"] },
      right: { label: "Halkçılık", items: ["Kanun önünde eşitlik", "Sınıf ayrıcalığı yok", "Aşar ve unvanlar kaldırıldı"] },
      say: "Cumhuriyetçilik egemenliğin millete ait olmasını ve yöneticilerin seçimle belirlenmesini savunur. Halkçılık ise kanun önünde eşitliği ve hiçbir sınıfa ayrıcalık tanınmamasını esas alır. Aşarın ve lakapların kaldırılması halkçılığın örnekleridir."
    },
    {
      type: "bullets",
      title: "Atatürk milliyetçiliği",
      items: ["Kültür ve ülkü birliğine dayanır", "Birleştirici ve kapsayıcı", "Barışçı", "Çağdaş ve akılcı"],
      say: "Atatürk milliyetçiliği ırka ya da dine değil, ortak kültür ve ülkü birliğine dayanır. Birleştiricidir, başka milletlerin haklarına saygılı ve barışçıdır. Kapitülasyonların kaldırılması, Kabotaj Kanunu ve tarih ile dil kurumlarının açılması bu ilkeyle ilgilidir."
    },
    {
      type: "compare",
      title: "Devletçilik ve laiklik",
      left: { label: "Devletçilik", items: ["Özel girişim yetersizse devlet", "1929 bunalımından sonra", "Sümerbank, Etibank"] },
      right: { label: "Laiklik", items: ["Din ve devlet işleri ayrı", "Din ve vicdan özgürlüğü", "Halifelik, Tevhid-i Tedrisat"] },
      say: "Devletçilik, özel girişimin yetmediği alanlarda devletin yatırım yapmasıdır ve bin dokuz yüz yirmi dokuz bunalımından sonra ağırlık kazandı. Laiklik ise din ve devlet işlerinin ayrılmasıdır. Halifeliğin kaldırılması ve öğretim birliği laikliğin en önemli adımlarıdır."
    },
    {
      type: "bullets",
      title: "İnkılapçılık ve bütünleyici ilkeler",
      items: ["İnkılapları korur ve sürdürür", "Millî egemenlik ve bağımsızlık", "Yurtta barış, dünyada barış", "Bilimsellik ve akılcılık"],
      say: "İnkılapçılık yapılan yenilikleri korumayı ve yenilerini yapmayı amaçlar; diğer ilkelerin bekçisidir. Millî egemenlik, millî bağımsızlık, yurtta barış dünyada barış, bilimsellik ve akılcılık gibi bütünleyici ilkeler de temel ilkeleri tamamlar."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Egemenlik → cumhuriyetçilik", "Eşitlik → halkçılık", "Din-devlet ayrımı → laiklik", "Devlet yatırımı → devletçilik"],
      say: "Özetleyelim: Egemenlik denince cumhuriyetçilik, eşitlik denince halkçılık, din ve devlet işlerinin ayrılması denince laiklik, devlet yatırımı denince devletçilik aklına gelsin. Unutma, bir inkılap birden fazla ilkeyle ilişkili olabilir. Şimdi mini teste geç!"
    }
  ]
});
