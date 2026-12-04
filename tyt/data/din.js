/*
 * Din Kültürü ve Ahlak Bilgisi — TYT konuları (Maarif Modeli ile eşleştirilmiş).
 * Ünite id ön eki: din-u · Konu id ön eki: din- · order tabanı: 100
 */
TYT.unit({
  subject: "din",
  id: "din-u1",
  order: 100,
  title: "İslam'da Bilgi ve İnanç",
  grade: 9,
  maarif: "Din Kültürü ve Ahlak Bilgisi 9. sınıf, 2. ünite: İslam'da İnanç Esasları; bilginin kaynakları 10. sınıf, 1. ünite: İslam'da Varlık ve Bilgi"
});

TYT.unit({
  subject: "din",
  id: "din-u2",
  order: 101,
  title: "İslam'da İbadetler",
  grade: 9,
  maarif: "Din Kültürü ve Ahlak Bilgisi 9. sınıf, 3. ünite: İslam'da İbadetler"
});

TYT.unit({
  subject: "din",
  id: "din-u3",
  order: 102,
  title: "İslam'da Ahlak İlkeleri",
  grade: 9,
  maarif: "Din Kültürü ve Ahlak Bilgisi 9. sınıf, 4. ünite: İslam'da Ahlak İlkeleri"
});

TYT.unit({
  subject: "din",
  id: "din-u4",
  order: 103,
  title: "Hz. Muhammed'in Hayatı ve Örnekliği",
  grade: 9,
  maarif: "Din Kültürü ve Ahlak Bilgisi 9. sınıf, 5. ünite: Kur'an'a Göre Hz. Muhammed"
});

TYT.unit({
  subject: "din",
  id: "din-u5",
  order: 104,
  title: "Kur'an-ı Kerim ve Yorumu",
  grade: 10,
  maarif: null
});

TYT.unit({
  subject: "din",
  id: "din-u6",
  order: 105,
  title: "İslam Düşüncesinde Yorumlar",
  grade: 10,
  maarif: "Din Kültürü ve Ahlak Bilgisi 10. sınıf, 5. ünite: İslam Düşüncesinde İtikadi-Siyasi ve Fıkhi Yorumlar; tasavvufi yorumlar 12. sınıf, 4. ünite: İslam Düşüncesinde Tasavvufi Yorumlar"
});

TYT.unit({
  subject: "din",
  id: "din-u7",
  order: 106,
  title: "Din, Kültür ve Medeniyet",
  grade: 11,
  maarif: "Din Kültürü ve Ahlak Bilgisi 11. sınıf, 3. ünite: İslam Medeniyeti ve Gönül Coğrafyamız"
});

TYT.unit({
  subject: "din",
  id: "din-u8",
  order: 107,
  title: "Din ve Hayat",
  grade: 10,
  maarif: "Din-çevre ilişkisi: Din Kültürü ve Ahlak Bilgisi 10. sınıf, 4. ünite: Din, Çevre ve Teknoloji; aile başlığı 12. sınıf, 2. ünite: Din ve Aile (gençlik başlığı için Maarif ünite adı doğrulanamadı)"
});

TYT.unit({
  subject: "din",
  id: "din-u9",
  order: 108,
  title: "Yaşayan Dinler",
  grade: 11,
  maarif: "Din Kültürü ve Ahlak Bilgisi 11. sınıf, 5. ünite: Yahudilik ve Hristiyanlık; Hinduizm ve Budizm 12. sınıf, 5. ünite: Hint ve Çin Dinleri"
});

TYT.topic({
  unit: "din-u1",
  id: "din-bilgi-ve-iman-esaslari",
  title: "İslam'da Bilginin Kaynakları ve İman Esasları",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "İslam düşüncesinde bilginin kaynaklarını (sağlam duyular, sağlam akıl, doğru haber), imanın tanımını ve Amentü'de sayılan altı iman esasını kavramlarıyla birlikte öğreneceksin.",
  goals: [
    "İslam'da bilginin kaynaklarını örneklerle açıklar.",
    "İman ile amel arasındaki ilişkiyi yorumlar.",
    "Altı iman esasını temel kavramlarıyla birlikte sınıflandırır.",
    "Kader, kaza, cüz'i irade ve tevekkül kavramlarını günlük hayat durumlarıyla ilişkilendirir."
  ],
  sections: [
    {
      h: "Bilginin kaynakları",
      body: "İslam âlimleri, özellikle kelamcılar, insanın doğru bilgiye üç yolla ulaştığını kabul eder:\n\n1. **Sağlam duyular (havass-ı selime):** Görme, işitme, dokunma, tatma ve koklama yoluyla elde edilen bilgi. Duyular yanılabilir (suya batırılan kalemin kırık görünmesi gibi); bu yüzden sağlam olmaları ve akılla denetlenmeleri gerekir.\n2. **Sağlam akıl (akl-ı selim):** Düşünme, karşılaştırma ve çıkarım yoluyla elde edilen bilgi. Kur'an pek çok ayette insanı düşünmeye ve ibret almaya çağırır.\n3. **Doğru haber (haber-i sadık):** İki türü vardır. **Mütevatir haber**, yalan üzerinde birleşmeleri mümkün olmayan kalabalık bir topluluğun aktardığı haberdir; hiç görmediğin bir şehrin varlığını böyle bilirsin. **Peygamber haberi** ise vahye dayanır. Melekler ve ahiret gibi duyu ve akılla doğrudan bilinemeyen **gayb** alanını bu yolla öğreniriz.\n\n> Dikkat: Sezgi ve ilham kişiye özeldir. Mutasavvıflar keşif ve ilhamı bir bilgi yolu olarak görse de kelamcıların çoğu ilhamı başkalarını bağlayan genel bir bilgi kaynağı saymaz."
    },
    {
      h: "İman nedir?",
      body: "İman sözlükte “güvenmek, tasdik etmek” demektir. Terim olarak Hz. Muhammed'in Allah'tan getirdiği kesin olarak bilinen esasları kalp ile tasdik etmek ve dil ile ikrar etmektir. İnanan kişiye **mümin**, Allah'a ortak koşmaya **şirk**, inkâr edene **kâfir**, inanmadığı hâlde inanmış görünene **münafık** denir.\n\nİman kalbe ait bir onaydır; ibadetler ve güzel davranışlar ise **amel**dir. Kur'an'da iman çoğu zaman salih amelle birlikte anılır. Ehl-i Sünnet'e göre amel imanın bir parçası değildir ama imanı güçlendirir ve onun hayattaki göstergesidir. Bu yüzden bir farzı terk eden kişi günahkâr olur fakat yalnızca bu nedenle imandan çıkmış sayılmaz.\n\nİman esasları Kur'an'da birlikte anılır: “...Kim Allah'ı, meleklerini, kitaplarını, peygamberlerini ve ahiret gününü inkâr ederse şüphesiz derin bir sapıklığa düşmüştür.” (Nisa suresi, 136. ayet) Kadere iman ise Cibril hadisinde diğerleriyle birlikte sayılır. Bu altı esasın topluca ifadesine **Amentü** denir."
    },
    {
      h: "Allah'a, meleklere ve kitaplara iman",
      body: "**Allah'a iman**, O'nun varlığına, birliğine (**tevhid**) ve yüce sıfatlarına inanmaktır. İhlas suresi bu inancı özetler. Sıfatlar iki gruptur:\n\n- **Zati sıfatlar** (yalnızca Allah'a ait): vücut, kıdem, beka, vahdaniyet, muhalefetün li'l-havadis, kıyam bi-nefsihi.\n- **Subuti sıfatlar** (insanda sınırlı benzeri olan): hayat, ilim, semi, basar, irade, kudret, kelam, tekvin. Tekvini ayrı bir sıfat olarak Maturidiler sayar.\n\n**Meleklere iman:** Melekler nurdan yaratılmış; yeme, içme gibi ihtiyaçları ve cinsiyetleri olmayan, Allah'ın emrine karşı gelmeyen varlıklardır. Dört büyük melek: Cebrail (vahiy), Mikail (tabiat olayları), İsrafil (sura üfleme), Azrail (can alma). Kiramen kâtibin amelleri yazar, Münker ve Nekir kabirde sorgular. Cinler ise ateşten yaratılmış, irade sahibi ve sorumlu varlıklardır.\n\n**Kitaplara iman:** Dört büyük kitap Tevrat (Hz. Musa), Zebur (Hz. Davud), İncil (Hz. İsa) ve Kur'an'dır (Hz. Muhammed). Bazı peygamberlere küçük kitapçıklar (**suhuf**) verilmiştir."
    },
    {
      h: "Peygamberlere ve ahirete iman",
      body: "Yeni bir kitap ve şeriatla gönderilen peygambere **resul**, önceki şeriatı tebliğ eden peygambere **nebi** denir. Kur'an'da adı geçen 25 peygamber vardır; ilki Hz. Âdem, sonuncusu Hz. Muhammed'dir. Peygamberlerin ortak sıfatları: **sıdk** (doğruluk), **emanet** (güvenilirlik), **fetanet** (üstün akıl), **ismet** (günahlardan korunmuşluk) ve **tebliğ** (mesajı eksiksiz iletme). Peygamberin elinde Allah'ın izniyle gerçekleşen olağanüstü olaya **mucize** denir; Hz. Muhammed'in en büyük mucizesi Kur'an'dır.\n\n**Ahirete iman**, insanın yaptıklarının hesabını vereceğine inanmaktır. Sıralama: ölüm ve kabir (berzah) hayatı, kıyamet, yeniden diriliş (**ba's**), toplanma (**haşr**), amellerin tartılması (**mizan**) ve hesap, sırat, cennet ya da cehennem."
    },
    {
      h: "Kader ve kazaya iman",
      body: "**Kader**, Allah'ın ezelde olacak her şeyi zamanını, yerini ve özelliklerini bilmesi ve belirlemesidir. **Kaza** ise zamanı gelince bu takdire uygun olarak yaratmasıdır. Kader insanı zorlayan bir yazgı değildir; Allah'ın bilmesi, olayların sebebi değildir.\n\n- **Külli irade** Allah'ın, **cüz'i irade** insanın seçme gücüdür. İnsan, cüz'i iradesiyle yaptığı seçimlerden sorumludur.\n- **Sünnetullah**, Allah'ın evrene koyduğu değişmez yasalardır.\n- **Tevekkül**, gerekli tedbirleri aldıktan sonra sonucu Allah'a bırakmaktır; tedbirsizlik değildir.\n- **Ecel**, **rızık** ve **hidayet** de kaderle ilişkili kavramlardır.\n\n> TYT'de nasıl sorulur? Bir ayet ya da kısa bir olay verilir, ilgili kavram sorulur. “İnsan için ancak çalıştığının karşılığı vardır.” (Necm suresi, 39. ayet) ifadesi çabayı ve sorumluluğu, yani cüz'i iradeyi vurgular."
    }
  ],
  keyPoints: [
    "Bilginin kaynakları: sağlam duyular, sağlam akıl ve doğru haber (mütevatir haber ve peygamber haberi).",
    "Gayba ait bilgiler (melek, ahiret) ancak peygamber haberiyle, yani vahiyle bilinir.",
    "İman: kalp ile tasdik, dil ile ikrar. Ehl-i Sünnet'e göre amel imanın parçası değil, göstergesidir.",
    "Amentü: Allah, melekler, kitaplar, peygamberler, ahiret ve kader-kaza.",
    "Zati sıfatlar 6, subuti sıfatlar 8'dir; tekvini ayrı sıfat sayanlar Maturidilerdir.",
    "Peygamberlerin sıfatları: sıdk, emanet, fetanet, ismet, tebliğ.",
    "Kader ezelde bilme ve belirleme, kaza zamanı gelince yaratmadır.",
    "Tevekkül, tedbirden sonra Allah'a güvenmektir."
  ],
  pitfalls: [
    "Kader ile kazayı karıştırmak: belirleme kader, gerçekleşme (yaratma) kazadır.",
    "Tevekkülü hiçbir şey yapmadan beklemek sanmak; önce tedbir, sonra tevekkül gelir.",
    "Mütevatir haberi tek kişinin aktardığı haberle karıştırmak; mütevatirde kalabalık bir topluluk ve yalan ihtimalinin olmaması esastır.",
    "İlim, irade, kudret gibi subuti sıfatları zati sıfat sanmak.",
    "Resul ile nebiyi aynı saymak; her resul nebidir ama her nebi resul değildir."
  ],
  examples: [
    {
      q: "Suya batırılan kalem kırık görünür; dışarı çıkarınca düz olduğu anlaşılır. Sıcak bir günde uzaktaki asfalt ıslak görünür; yaklaşınca kuru olduğu görülür. Bu örnekler bilginin kaynaklarıyla ilgili hangi sonuca götürür?",
      a: "1. Her iki örnekte bilgi duyular, yani görme yoluyla edinilmiştir.\n\n2. Duyular belirli koşullarda yanılmıştır; yanılgıyı tekrar gözlem ve akıl yürütme düzeltmiştir.\n\n3. Sonuç: Duyular bilgi kaynağıdır ama sağlam olmaları ve akılla denetlenmeleri gerekir. İslam düşüncesinde bu yüzden “havass-ı selime”, yani sağlam duyular ifadesi kullanılır."
    },
    {
      q: "Bir öğrenci sınava hiç çalışmadan “Ben Allah'a tevekkül ettim, ne yazıldıysa o olur.” diyor. Bu tutumu kader ve tevekkül anlayışı açısından değerlendir.",
      a: "1. Tevekkül, gerekli tedbirleri aldıktan sonra sonucu Allah'a bırakmaktır.\n\n2. Öğrenci, cüz'i iradesini kullanarak çalışma sorumluluğunu yerine getirmemiştir.\n\n3. Kader insanı zorlayan bir yazgı değildir; Allah'ın bilmesi insanın seçimlerini ortadan kaldırmaz.\n\nSonuç: Bu tutum tevekkül değil, tedbirsizliktir. Doğrusu düzenli çalışıp ardından sonucu Allah'a bırakmaktır."
    }
  ],
  quiz: [
    {
      q: "Melekler ve ahiret gibi gayb alanına ait bilgilere aşağıdaki yollardan hangisiyle ulaşılır?",
      choices: ["Peygamber haberi (vahiy)", "Deney ve gözlem", "Sağlam duyular", "Akıl yürütme", "Mütevatir haber"],
      answer: 0,
      why: "Gayb, duyu ve akılla doğrudan bilinemeyen alandır; ancak vahiy, yani peygamber haberiyle bilinir. Mütevatir haber ise insanların duyularıyla tanık olduğu olayları aktarır."
    },
    {
      q: "Kurak geçen bir yılda tarlası için kuyu açtıran, damla sulama sistemi kuran ve gübresini zamanında veren bir çiftçi “Ben üzerime düşeni yaptım, gerisini Allah'a bıraktım.” diyor. Çiftçinin bu tutumu en çok hangi kavramla ilişkilidir?",
      choices: ["Kaza", "Ecel", "Tevekkül", "Mucize", "İsmet"],
      answer: 2,
      why: "Tevekkül, gerekli bütün tedbirleri aldıktan sonra sonucu Allah'a bırakmaktır. Çiftçi önce tedbir almış, sonra Allah'a güvenmiştir."
    },
    {
      q: "Aşağıdakilerden hangisi Allah'ın zati sıfatlarından biri değildir?",
      choices: ["Vücut", "Kıdem", "Beka", "Vahdaniyet", "İlim"],
      answer: 4,
      why: "İlim, insanda sınırlı bir benzeri bulunan subuti sıfatlardandır. Vücut, kıdem, beka ve vahdaniyet ise zati sıfatlardır."
    },
    {
      q: "“Ey iman edenler! Allah'a, Peygamberine, Peygamberine indirdiği Kitab'a ve daha önce indirdiği kitaplara iman edin. Kim Allah'ı, meleklerini, kitaplarını, peygamberlerini ve ahiret gününü inkâr ederse şüphesiz derin bir sapıklığa düşmüştür.” (Nisa suresi, 136. ayet)\n\nBu ayette aşağıdaki iman esaslarından hangisine doğrudan değinilmemiştir?",
      choices: ["Allah'a iman", "Kader ve kazaya iman", "Meleklere iman", "Kitaplara iman", "Ahirete iman"],
      answer: 1,
      why: "Ayette Allah, melekler, kitaplar, peygamberler ve ahiret günü sayılır; kader ve kaza geçmez. Kadere iman Cibril hadisinde diğer esaslarla birlikte sayılır."
    },
    {
      q: "Aşağıdakilerden hangisi meleklerin özelliklerinden biri değildir?",
      choices: ["Nurdan yaratılmışlardır.", "Yeme ve içme ihtiyaçları yoktur.", "Allah'ın emirlerine karşı gelmezler.", "İrade sahibidirler ve imtihana tabidirler.", "Cinsiyetleri yoktur."],
      answer: 3,
      why: "İrade sahibi olup imtihana tabi olmak insanlara ve cinlere özgüdür. Melekler Allah'ın emirlerine karşı gelmez."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Bilgi ve İman",
      subtitle: "Bilginin kaynaklarından Amentü'ye",
      say: "Merhaba! Bu derste İslam düşüncesinde bilginin nereden geldiğini ve altı iman esasını öğreneceğiz. Kader, kaza ve tevekkül gibi sınavda sık karşılaşılan kavramları da örneklerle netleştireceğiz."
    },
    {
      type: "bullets",
      title: "Bilginin üç kaynağı",
      items: ["Sağlam duyular", "Sağlam akıl", "Doğru haber: mütevatir haber ve vahiy"],
      say: "İslam âlimlerine göre doğru bilgiye üç yolla ulaşırız: sağlam duyular, sağlam akıl ve doğru haber. Doğru haber de ikiye ayrılır: kalabalık bir topluluğun aktardığı mütevatir haber ve peygamber haberi, yani vahiy. Melekler ve ahiret gibi gayb bilgilerini ancak vahiyle öğreniriz."
    },
    {
      type: "formula",
      title: "İmanın tanımı",
      formula: "İman = kalp ile tasdik + dil ile ikrar",
      note: "Amel imanın parçası değil, göstergesidir",
      say: "İman, kalp ile onaylamak ve dil ile söylemektir. Ehl-i Sünnet'e göre ibadetler ve güzel davranışlar imanın bir parçası değildir. Ama imanı güçlendirir ve onu hayatta görünür kılar."
    },
    {
      type: "bullets",
      title: "Amentü: altı esas",
      items: ["Allah'a iman", "Meleklere iman", "Kitaplara iman", "Peygamberlere iman", "Ahirete iman", "Kader ve kazaya iman"],
      say: "Altı iman esasının topluca adı Amentü'dür. Allah'a, meleklere, kitaplara, peygamberlere, ahirete ve kader ile kazaya iman. İlk beşi Nisa suresinin yüz otuz altıncı ayetinde birlikte geçer; kader ise Cibril hadisinde sayılır."
    },
    {
      type: "compare",
      title: "Kader mi, kaza mı?",
      left: { label: "Kader", items: ["Ezelde bilme ve belirleme", "Zamanı, yeri ve özellikleriyle"] },
      right: { label: "Kaza", items: ["Zamanı gelince yaratma", "Takdire uygun gerçekleşme"] },
      say: "Kader, Allah'ın olacak her şeyi ezelde bilmesi ve belirlemesidir. Kaza ise zamanı gelince bunu yaratmasıdır. İnsan cüz'i iradesiyle seçim yapar ve seçimlerinden sorumludur."
    },
    {
      type: "example",
      title: "Çalışmadan tevekkül olur mu?",
      q: "Hiç çalışmayan öğrenci: “Ne yazıldıysa o olur.” Bu tevekkül mü?",
      a: "Hayır. Önce tedbir, sonra tevekkül. Bu tutum tedbirsizliktir.",
      say: "Tevekkül, elinden geleni yaptıktan sonra sonucu Allah'a bırakmaktır. Hiç çalışmadan sonucu beklemek tevekkül değil, tedbirsizliktir. Kader de insanın seçme gücünü ortadan kaldırmaz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Duyular, akıl, doğru haber", "İman: tasdik ve ikrar", "Altı iman esası: Amentü", "Önce tedbir, sonra tevekkül"],
      say: "Özetleyelim: Bilgiye duyular, akıl ve doğru haberle ulaşırız. İman kalp ile tasdik ve dil ile ikrardır. Amentü altı esastan oluşur ve tevekkül tedbirden sonra gelir. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "din-u2",
  id: "din-ibadetler",
  title: "İbadetler: Namaz, Oruç, Zekât, Sadaka, Hac ve Kurban",
  minutes: 55,
  level: 2,
  freq: 3,
  summary: "İbadetin anlamını ve amacını, ibadetlerin yapılış biçimine göre sınıflandırılmasını; namaz, oruç, zekât, sadaka, hac ve kurbanın temel hükümlerini öğreneceksin.",
  goals: [
    "İbadetin anlamını ve insan hayatındaki işlevini açıklar.",
    "İbadetleri bedenle, malla ve hem bedenle hem malla yapılanlar olarak sınıflandırır.",
    "Namaz, oruç, zekât, hac ve kurbanın şartlarını ve hükümlerini karşılaştırır.",
    "Zekât ve sadakanın bireysel ve toplumsal faydalarını örnek durumlar üzerinden yorumlar."
  ],
  sections: [
    {
      h: "İbadetin anlamı",
      body: "İbadet sözlükte “boyun eğmek, kulluk etmek” demektir. Terim olarak Allah'ın rızasını kazanmak amacıyla O'nun emirlerini yerine getirmek ve yasaklarından kaçınmaktır: “Ben cinleri ve insanları ancak bana kulluk etsinler diye yarattım.” (Zariyat suresi, 56. ayet)\n\nİbadetin değeri **niyet** ve **ihlasa** (yalnızca Allah rızasını gözetmeye) bağlıdır; gösteriş (riya) ibadetin değerini yok eder. İbadetle yükümlü (**mükellef**) olmak için Müslüman, akıllı ve ergenlik çağına ulaşmış olmak gerekir. Geniş anlamda Allah rızası için yapılan her iyilik de ibadet niteliği kazanır.\n\n| Yapılış biçimi | İbadetler |\n| --- | --- |\n| Bedenle | Namaz, oruç |\n| Malla | Zekât, sadaka, fitre, kurban |\n| Hem bedenle hem malla | Hac |"
    },
    {
      h: "Namaz",
      body: "Namaz, hicretten önce **Miraç**'ta farz kılınmıştır. Beş vakit namaz her mükellefe farzdır (**farz-ı ayn**). Cuma namazı erkeklere farz, bayram namazları Hanefilere göre vaciptir. Cenaze namazı ise bir kısım Müslümanın kılmasıyla diğerlerinden sorumluluğun düştüğü **farz-ı kifaye**dir.\n\nNamazın on iki farzı vardır:\n\n- **Dışındaki farzlar (şartlar):** hadesten taharet, necasetten taharet, setr-i avret, istikbal-i kıble, vakit, niyet.\n- **İçindeki farzlar (rükünler):** iftitah tekbiri, kıyam, kıraat, rükû, secde, ka'de-i ahire.\n\nKur'an namazın ahlaki boyutunu vurgular: “...Namaz, insanı hayâsızlıktan ve kötülükten alıkoyar...” (Ankebut suresi, 45. ayet)"
    },
    {
      h: "Oruç",
      body: "Ramazan orucu hicretin 2. yılında farz kılınmıştır: “Ey iman edenler! Oruç sizden öncekilere farz kılındığı gibi size de farz kılındı. Umulur ki korunursunuz.” (Bakara suresi, 183. ayet) Oruç, imsaktan iftara kadar niyetle yemekten, içmekten ve cinsel ilişkiden uzak durmaktır.\n\n- Hastalık ve yolculuk gibi mazeretlerle tutulamayan oruç sonra **kaza** edilir.\n- İyileşme umudu olmayan hasta ve çok yaşlılar her gün için **fidye** öder.\n- Ramazan orucunu bilerek ve mazeretsiz bozan, Hanefilere göre kaza ile birlikte **kefaret** (60 gün ara vermeden oruç) tutar.\n- Unutarak yiyen ya da içenin orucu bozulmaz."
    },
    {
      h: "Zekât ve sadaka",
      body: "Zekât, hicretin 2. yılında Medine'de farz kılınmıştır. Yükümlülük için temel ihtiyaçlar ve borçlar dışında **nisap** miktarı (80,18 gram altın ya da değeri) artıcı mala sahip olmak ve bu malın üzerinden **bir kameri yıl** geçmesi gerekir.\n\nPara, altın ve ticaret mallarında oran **kırkta bir**dir (%2,5). Toprak ürünlerinin zekâtına **öşür** denir: yağmurla sulanan üründe onda bir, emek ve masrafla sulananda yirmide bir. Zekâtın verileceği sekiz sınıf Tevbe suresinin 60. ayetinde sayılır: fakirler, düşkünler, zekât görevlileri, kalpleri İslam'a ısındırılacak olanlar, köleler, borçlular, Allah yolundakiler ve yolda kalmışlar. Zekât **anne babaya, dede ve nineye, çocuklara, torunlara ve eşe verilmez**; muhtaç kardeşe, amcaya, teyzeye verilebilir.\n\n**Sadaka**, miktarı belirlenmemiş gönüllü yardımdır; Hz. Peygamber güler yüzü ve yoldaki bir engeli kaldırmayı bile sadaka saymıştır. Okul, çeşme gibi faydası süren iyiliklere **sadaka-i cariye** denir. Bayramdan önce verilen **fitre** Hanefilere göre vaciptir."
    },
    {
      h: "Hac ve kurban",
      body: "Hac, gücü yeten her Müslümana ömründe bir kez farzdır: “...Yoluna gücü yetenlerin Beyt'i haccetmesi, Allah'ın insanlar üzerinde bir hakkıdır...” (Âl-i İmrân suresi, 97. ayet) Zilhicce ayında belirli günlerde yapılır. Farzları: **ihram** (şart), **Arafat'ta vakfe** ve **ziyaret tavafı** (rükünler). Sa'y, Müzdelife vakfesi, şeytan taşlama ve tıraş vaciptir. **Umre** ise Arafat vakfesi olmayan, yılın her zamanında yapılabilen bir ziyarettir (Hanefilere göre arefe günü ve bayramın dört gününde mekruhtur).\n\n**Kurban**, Kurban Bayramı'nın üç gününde Allah'a yakınlaşmak niyetiyle belirli hayvanları kesmektir. Hanefilere göre nisap miktarı mala sahip olana **vacip**, diğer üç mezhebe göre sünnettir. Koyun ve keçi bir, sığır iki, deve beş yaşını doldurmalıdır (altı ayını doldurmuş koyun, bir yaşındaki kadar gösterişliyse yeterlidir); büyükbaşa yedi kişiye kadar ortak olunur. “Onların ne etleri ne de kanları Allah'a ulaşır. Fakat O'na sizin takvanız ulaşır...” (Hac suresi, 37. ayet)\n\n> Dikkat: Zekâtta malın üzerinden bir yıl geçmesi şarttır; fitre ve kurbanda bu şart aranmaz."
    }
  ],
  keyPoints: [
    "İbadet: Allah rızası için emirleri yapmak, yasaklardan kaçınmak. Değeri niyet ve ihlasa bağlıdır.",
    "Bedenle: namaz, oruç. Malla: zekât, sadaka, fitre, kurban. Hem bedenle hem malla: hac.",
    "Namaz Miraç'ta (hicretten önce), oruç ve zekât hicretin 2. yılında farz kılındı.",
    "Namazın 12 farzı: 6 şart (dışındaki) ve 6 rükün (içindeki).",
    "Zekât oranı kırkta birdir (%2,5); öşür onda bir ya da yirmide birdir.",
    "Zekât anne baba, dede, nine, çocuk, torun ve eşe verilmez.",
    "Haccın farzları: ihram, Arafat vakfesi, ziyaret tavafı.",
    "Kurban Hanefilere göre vacip, diğer üç mezhebe göre sünnettir."
  ],
  pitfalls: [
    "Zekâttaki bir yıl geçme şartını fitre ve kurbana da uygulamak.",
    "Muhtaç kardeşe zekât verilemeyeceğini sanmak; yasak usul (anne baba, dede, nine), füru (çocuk, torun) ve eş içindir.",
    "Umreyi hacla karıştırmak: umrede Arafat vakfesi yoktur ve yılın her zamanında yapılabilir.",
    "Unutarak yiyip içmenin orucu bozduğunu düşünmek.",
    "Sadakayı yalnızca maddi yardım sanmak; güler yüz ve faydalı iş de sadakadır."
  ],
  examples: [
    {
      q: "Ticaretle uğraşan Ayşe Hanım'ın temel ihtiyaçları ve borçları dışında, üzerinden bir kameri yıl geçmiş 400.000 TL değerinde ticari malı vardır. Bu miktar nisabın üzerindedir. Ayşe Hanım ne kadar zekât vermelidir ve bu zekâtı kime verebilir?",
      a: "1. Şartlar tamam: Mal nisabın üzerinde, temel ihtiyaç ve borç dışında ve üzerinden bir yıl geçmiş.\n\n2. Ticaret mallarında oran kırkta birdir:\n\n`400.000 ÷ 40 = 10.000 TL`\n\n3. Ayşe Hanım 10.000 TL zekât vermelidir. Bu zekâtı muhtaç kız kardeşine verebilir; annesine, çocuğuna ya da eşine veremez, çünkü onların bakımı zaten kendi sorumluluğundadır."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki ibadetlerden hangisi hem bedenle hem malla yapılır?",
      choices: ["Namaz", "Oruç", "Zekât", "Hac", "Fitre"],
      answer: 3,
      why: "Hac hem yolculuk ve menasik gibi bedenî çaba hem de maddi imkân gerektirir. Namaz ve oruç bedenle; zekât ve fitre malla yapılır."
    },
    {
      q: "Kendi kuyusundan motopompla ve mazot masrafı yaparak tarlasını sulayan bir çiftçi 3.000 kg buğday hasat etmiştir. Bu çiftçinin vermesi gereken öşür kaç kg'dır?",
      choices: ["75", "150", "300", "600", "30"],
      answer: 1,
      why: "Emek ve masrafla sulanan üründe öşür yirmide birdir: 3.000 ÷ 20 = 150 kg. Yağmurla sulansaydı onda bir (300 kg) olurdu; 75 kg kırkta bir oranıdır."
    },
    {
      q: "Zekât vermekle yükümlü olan Ahmet Bey zekâtını aşağıdakilerden hangisine verebilir?",
      choices: ["Borcunu ödeyemeyen muhtaç amcasına", "Kendi annesine", "Eşine", "Oğluna", "Torununa"],
      answer: 0,
      why: "Zekât usule (anne baba, dede, nine), füruya (çocuk, torun) ve eşe verilmez. Muhtaç ve borçlu amca ise zekât verilebilecek kişilerdendir."
    },
    {
      q: "Bir hadiste “Kardeşini güler yüzle karşılaman sadakadır.” buyrulmuştur. Bu hadisten aşağıdaki sonuçlardan hangisine ulaşılabilir?",
      choices: ["Sadaka yalnızca zenginlerin yapabileceği bir ibadettir.", "Sadakanın belirli bir miktarı vardır.", "Sadaka yalnızca Ramazan ayında verilir.", "Sadaka, zekâtın yerine geçen farz bir ibadettir.", "Sadaka, maddi yardımla sınırlı olmayan geniş bir iyilik anlayışıdır."],
      answer: 4,
      why: "Güler yüzün sadaka sayılması, sadakanın maddi yardımla sınırlı olmadığını ve herkesin yapabileceğini gösterir. Sadakanın miktarı ve zamanı belirlenmemiştir; zekâtın yerine de geçmez."
    },
    {
      q: "Aşağıdakilerden hangisi haccın farzlarından biridir?",
      choices: ["Sa'y yapmak", "Şeytan taşlamak", "Arafat'ta vakfe yapmak", "Müzdelife'de vakfe yapmak", "Tıraş olmak"],
      answer: 2,
      why: "Haccın farzları ihram, Arafat'ta vakfe ve ziyaret tavafıdır. Sa'y, şeytan taşlama, Müzdelife vakfesi ve tıraş vaciptir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "İslam'da İbadetler",
      subtitle: "Kulluğun yolları",
      say: "Merhaba! Bu derste ibadetin anlamını ve namaz, oruç, zekât, sadaka, hac ve kurbanın temel hükümlerini öğreneceğiz. Sınavda sık sorulan oranlara ve istisnalara özellikle dikkat edeceğiz."
    },
    {
      type: "bullets",
      title: "Yapılış biçimine göre",
      items: ["Bedenle: namaz, oruç", "Malla: zekât, sadaka, fitre, kurban", "Hem bedenle hem malla: hac"],
      say: "İbadetleri yapılış biçimine göre üçe ayırırız. Namaz ve oruç bedenle yapılır. Zekât, sadaka, fitre ve kurban malla yapılır. Hac ise hem beden hem de mal gerektirir."
    },
    {
      type: "timeline",
      title: "Farz kılınış sırası",
      items: [
        { t: "Hicretten önce", d: "Miraç'ta beş vakit namaz" },
        { t: "Hicretin 2. yılı", d: "Ramazan orucu ve zekât" },
        { t: "Medine dönemi", d: "Hac (gücü yetene ömürde bir kez)" }
      ],
      say: "Beş vakit namaz hicretten önce, Miraç gecesinde farz kılındı. Ramazan orucu ve zekât hicretin ikinci yılında Medine'de farz oldu. Hac da Medine döneminde farz kılındı ve gücü yetene ömründe bir kez farzdır."
    },
    {
      type: "bullets",
      title: "Namazın on iki farzı",
      items: ["Dışındakiler: hadesten ve necasetten taharet", "Setr-i avret, kıble, vakit, niyet", "İçindekiler: iftitah tekbiri, kıyam, kıraat", "Rükû, secde, son oturuş"],
      say: "Namazın altısı dışında, altısı içinde olmak üzere on iki farzı vardır. Dışındakiler şartlardır: temizlik, örtünme, kıbleye dönme, vakit ve niyet. İçindekiler rükünlerdir: başlama tekbiri, ayakta durma, okuma, rükû, secde ve son oturuş."
    },
    {
      type: "formula",
      title: "Zekât hesabı",
      formula: "Zekât = mal ÷ 40 (%2,5)",
      note: "Öşür: yağmurla 1/10, emekle 1/20",
      say: "Para, altın ve ticaret mallarında zekât kırkta birdir. Toprak ürünlerinde ise öşür verilir. Yağmurla sulanan üründe onda bir, emek ve masrafla sulanan üründe yirmide bir oranı uygulanır."
    },
    {
      type: "example",
      title: "Kime zekât verilir?",
      q: "Ahmet Bey zekâtını annesine mi, muhtaç amcasına mı vermeli?",
      a: "Amcasına. Anne baba, çocuk, torun ve eşe zekât verilmez.",
      say: "Kişi zekâtını anne babasına, dedesine, ninesine, çocuklarına, torunlarına ve eşine veremez. Çünkü onların bakımı zaten onun sorumluluğundadır. Muhtaç amcası ise zekât alabilir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Niyet ve ihlas ibadetin ruhudur", "Zekât kırkta bir, yıl şartı var", "Haccın farzları: ihram, vakfe, tavaf", "Kurban Hanefilere göre vacip"],
      say: "Özetleyelim: İbadetin değeri niyet ve ihlasa bağlıdır. Zekât kırkta birdir ve malın üzerinden bir yıl geçmelidir. Haccın farzları ihram, Arafat vakfesi ve ziyaret tavafıdır. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "din-u3",
  id: "din-ahlak-ilkeleri-erdemler",
  title: "İslam Ahlakının Temel İlkeleri ve Erdemler",
  minutes: 45,
  level: 1,
  freq: 3,
  summary: "Ahlakın anlamını, İslam ahlakının dayandığı ilkeleri ve korumayı amaçladığı beş temel değeri; adalet, merhamet, dürüstlük ve sorumluluk gibi erdemleri örnek durumlarla öğreneceksin.",
  goals: [
    "Ahlakın anlamını ve İslam'da iman ve ibadetle ilişkisini açıklar.",
    "İslam'ın korumayı amaçladığı beş temel değeri örnek hükümlerle eşleştirir.",
    "Adalet, merhamet, dürüstlük ve sorumluluk erdemlerini ayet ve hadislerle ilişkilendirir.",
    "Günlük hayattaki davranışları güzel ahlak ve kötü huylar açısından değerlendirir."
  ],
  sections: [
    {
      h: "Ahlak nedir?",
      body: "Ahlak, “huy, karakter, mizaç” anlamına gelen **hulk** kelimesinin çoğuludur. Terim olarak insanın iyi ya da kötü davranışlarına kaynaklık eden, kalıcı hâle gelmiş tutum ve karakter özellikleridir. Bir kez yapılan iyilik değil, iyiliğin insanın **huyu hâline gelmesi** ahlaktır. Güzel huylara **ahlak-ı hamide**, kötü huylara **ahlak-ı zemime** denir.\n\nKur'an, Hz. Peygamber'i “Şüphesiz sen yüce bir ahlak üzerindesin.” (Kalem suresi, 4. ayet) diye över. Hz. Peygamber de “Ben ancak güzel ahlakı tamamlamak için gönderildim.” (Muvatta) buyurur.\n\nİslam'da iman, ibadet ve ahlak birbirinden ayrılmaz: İman ahlakın kaynağı, ibadet onun eğitimi, güzel davranış ise imanın hayattaki görüntüsüdür. “Müslüman, elinden ve dilinden Müslümanların emin olduğu kişidir.” (Buhari) hadisi bu bağı açıkça gösterir."
    },
    {
      h: "Temel ilkeler ve beş temel değer",
      body: "İslam ahlakı keyfî değil, belirli ilkelere dayanır:\n\n- **Kaynak:** Ahlaki ölçülerin temel kaynağı Kur'an ve sünnettir; akıl ve vicdan da yol gösterir. “İyilik güzel ahlaktır. Günah ise vicdanını rahatsız eden ve insanların bilmesinden hoşlanmadığın şeydir.” (Müslim)\n- **Niyet ve ihlas:** Davranışın değeri niyete bağlıdır; gösteriş için yapılan iyilik değer kaybeder.\n- **Hak gözetme:** Kul hakkı ihlal edilmemelidir.\n- **İyiliği emretmek, kötülükten sakındırmak** (emr-i bi'l-ma'ruf, nehy-i ani'l-münker).\n\nİslam'ın hükümleri insanın beş temel değerini korumayı amaçlar. Âlimler bunlara **zarurat-ı hamse** der:\n\n| Korunan değer | Örnek hüküm |\n| --- | --- |\n| Din | İnanç özgürlüğü: “Dinde zorlama yoktur.” (Bakara suresi, 256. ayet) |\n| Can | Haksız yere cana kıyma yasağı |\n| Akıl | Sarhoş edici içki ve uyuşturucu yasağı |\n| Nesil | Aileyi koruyan hükümler, zina yasağı |\n| Mal | Hırsızlık, rüşvet ve haksız kazanç yasağı |"
    },
    {
      h: "Adalet ve merhamet",
      body: "**Adalet**, her şeyi yerli yerine koymak ve herkese hakkını vermektir. Kur'an, adaletin sevgi ya da öfkeye göre değişmemesini ister: “...Bir topluluğa olan kininiz sizi adaletsizliğe sevk etmesin. Adaletli olun; bu, takvaya daha yakındır...” (Maide suresi, 8. ayet) Not verirken, terfi ederken ya da hakemlik yaparken yakınını kayırmamak adaletin gereğidir.\n\n**Merhamet**, başkasının acısını hissedip ona yardım etme duygusudur. Hz. Peygamber âlemlere rahmet olarak gönderilmiştir (Enbiya suresi, 107. ayet). Merhamet insanlarla sınırlı değildir; susuz bir köpeğe su veren kişinin bağışlandığını anlatan hadis, hayvanlara gösterilen şefkatin de değerli olduğunu gösterir.\n\n> Dikkat: Merhamet adaleti ortadan kaldırmaz. Haksızlık yapana acımak, mağdurun hakkını görmezden gelmeyi gerektirmez."
    },
    {
      h: "Dürüstlük ve sorumluluk",
      body: "**Dürüstlük (sıdk)**, sözde, işte ve davranışta doğru olmaktır: “Ey iman edenler! Allah'tan korkun ve doğrularla beraber olun.” (Tevbe suresi, 119. ayet) Dürüstlük **emanet** ile birlikte anılır; Allah emanetlerin ehline verilmesini emreder (Nisa suresi, 58. ayet). Hz. Peygamber yalan söylemeyi, sözünde durmamayı ve emanete hıyanet etmeyi münafığın alametleri arasında sayar (Buhari, Müslim).\n\n**Sorumluluk**, insanın yaptıklarının hesabını verebilmesidir. Kur'an “İnsan, başıboş bırakılacağını mı sanır?” (Kıyamet suresi, 36. ayet) diye sorar ve zerre kadar iyiliğin de kötülüğün de karşılık göreceğini bildirir (Zilzal suresi, 7-8. ayetler). “Hepiniz çobansınız ve hepiniz elinizin altındakilerden sorumlusunuz.” (Buhari, Müslim) hadisi, kişinin kendine, ailesine, topluma ve çevreye karşı sorumluluğunu vurgular."
    },
    {
      h: "Kötü huylardan korunma",
      body: "Güzel ahlakı zedeleyen davranışları ayırt etmek de önemlidir:\n\n- **Gıybet:** Birinin arkasından, duyunca hoşlanmayacağı ve **gerçekte var olan** bir kusurunu konuşmak (Hucurat suresi, 12. ayet).\n- **İftira:** Birine **gerçekte olmayan** bir kusuru yakıştırmak; gıybetten daha ağırdır.\n- **Haset:** Başkasındaki nimetin ondan gitmesini istemek. Kimsenin zararını dilemeden benzerini istemeye **gıpta** denir; gıpta kınanmaz.\n- **Kibir:** Kendini üstün görüp başkalarını küçümsemek; zıddı **tevazu**dur.\n- **İsraf:** Nimeti gereksiz yere harcamak: “...Yiyin, için fakat israf etmeyin...” (A'raf suresi, 31. ayet)\n\n> TYT'de nasıl sorulur? Bir ayet, hadis ya da kısa bir olay verilir; öne çıkan erdem ya da kötü huy sorulur. Anahtar ifadeyi bul: “hakkını vermek” adaleti, “acımak” merhameti, “hesap vermek” sorumluluğu gösterir."
    }
  ],
  keyPoints: [
    "Ahlak, hulk kelimesinin çoğuludur; kalıcı hâle gelmiş tutum ve karakter özellikleridir.",
    "Güzel huylar ahlak-ı hamide, kötü huylar ahlak-ı zemime olarak adlandırılır.",
    "İslam ahlakının kaynağı Kur'an ve sünnettir; akıl ve vicdan da yol gösterir.",
    "Beş temel değer (zarurat-ı hamse): din, can, akıl, nesil ve mal.",
    "Adalet herkese hakkını vermektir; sevgi ya da kin adaleti bozmamalıdır (Maide suresi, 8. ayet).",
    "Yalan, sözünde durmamak ve emanete hıyanet münafığın alametleri olarak sayılır.",
    "Gıybet var olan kusuru, iftira olmayan kusuru konuşmaktır; gıpta haset değildir."
  ],
  pitfalls: [
    "Gıybet ile iftirayı karıştırmak: konuşulan kusur gerçekse gıybet, gerçek değilse iftiradır.",
    "Gıptayı haset sanmak: gıptada başkasının nimetinin yok olması istenmez.",
    "Merhameti adaletten vazgeçmek olarak yorumlamak.",
    "Beş temel değer sorularında hükmü yanlış değerle eşleştirmek: içki yasağı aklı, zina yasağı nesli, hırsızlık yasağı malı korur."
  ],
  examples: [
    {
      q: "Bir hakem, kendi şehrinin takımının oynadığı maçta rakip takım lehine verilmesi gereken penaltıyı veriyor. Tribünlerden tepki gelse de kararından dönmüyor. Bu davranışı Maide suresinin 8. ayeti açısından değerlendir.",
      a: "1. Ayette “Bir topluluğa olan kininiz sizi adaletsizliğe sevk etmesin.” buyrulur.\n\n2. Hakem, kendi şehrine duyduğu yakınlığı ya da tribünün baskısını değil, kuralı esas almıştır.\n\n3. Sonuç: Bu davranış, adaletin kişisel duygulara göre değişmemesi gerektiğini gösteren bir **adalet** örneğidir. Doğru kararın arkasında durması ise **sorumluluk** bilincini de yansıtır."
    }
  ],
  quiz: [
    {
      q: "İslam'da sarhoş edici içkilerin yasaklanması, öncelikle beş temel değerden (zarurat-ı hamse) hangisinin korunmasına yöneliktir?",
      choices: ["Din", "Can", "Akıl", "Nesil", "Mal"],
      answer: 2,
      why: "Sarhoş edici içkiler insanın düşünme ve karar verme yeteneğini ortadan kaldırır; bu yüzden yasak öncelikle aklı korur. Zina yasağı nesli, hırsızlık yasağı malı, haksız yere cana kıyma yasağı canı korur."
    },
    {
      q: "Bir şirkette yönetici olan Selim Bey, terfi kararında kendi yeğenini değil, performansı en yüksek çalışanı seçiyor; aynı işi yapan çalışanlara da memleket ya da cinsiyet ayrımı yapmadan eşit ücret ödüyor. Selim Bey'in tutumu en çok hangi erdemle ilişkilidir?",
      choices: ["Adalet", "Tevazu", "Cömertlik", "Sabır", "Hayâ"],
      answer: 0,
      why: "Herkese hakkını vermek ve kayırmacılık yapmamak adaletin gereğidir. Selim Bey yakınlığı ya da ayrımcılığı değil, hak edişi esas almıştır."
    },
    {
      q: "“Hepiniz çobansınız ve hepiniz elinizin altındakilerden sorumlusunuz.” (Buhari, Müslim)\n\nBu hadiste öncelikle vurgulanan değer aşağıdakilerden hangisidir?",
      choices: ["Merhamet", "Tevazu", "Vefa", "Sorumluluk", "Cömertlik"],
      answer: 3,
      why: "Hadis, herkesin gözetimi altındaki kişi ve şeylerden hesap vereceğini bildirir; bu, sorumluluk bilincidir."
    },
    {
      q: "Hz. Peygamber, “İyilik güzel ahlaktır. Günah ise vicdanını rahatsız eden ve insanların bilmesinden hoşlanmadığın şeydir.” (Müslim) buyurmuştur. Bu hadisten aşağıdaki sonuçlardan hangisine ulaşılabilir?",
      choices: ["Ahlaki davranışların tek ölçüsü toplumun beğenisidir.", "Vicdan, iyiyi kötüden ayırt etmede insana yol gösterir.", "Günah yalnızca başkalarının gördüğü davranışlardır.", "Güzel ahlak yalnızca ibadetlerle ilgilidir.", "İnsanın iç dünyası davranışlarının değerini etkilemez."],
      answer: 1,
      why: "Hadis, günahı vicdanı rahatsız eden şey olarak tanımlar; yani vicdan iyiyi kötüden ayırmada bir ölçüdür. Diğer seçenekler hadisle çelişir."
    },
    {
      q: "Teneffüste bir grup öğrenci, o sırada sınıfta olmayan bir arkadaşlarının gerçekten sahip olduğu ve duyunca üzüleceği bir kusurunu konuşup gülüyor. Öğrencilerin bu davranışı aşağıdakilerden hangisidir?",
      choices: ["İftira", "Haset", "Kibir", "İsraf", "Gıybet"],
      answer: 4,
      why: "Birinin arkasından, gerçekte var olan ve duyunca hoşlanmayacağı bir kusurunu konuşmak gıybettir (Hucurat suresi, 12. ayet). Kusur gerçek olmasaydı iftira olurdu."
    }
  ],
  video: [
    {
      type: "intro",
      title: "İslam Ahlakı",
      subtitle: "İlkeler ve erdemler",
      say: "Merhaba! Bu derste ahlakın ne olduğunu, İslam ahlakının dayandığı ilkeleri ve adalet, merhamet, dürüstlük, sorumluluk gibi erdemleri öğreneceğiz. Sık karıştırılan gıybet, iftira ve haset kavramlarını da netleştireceğiz."
    },
    {
      type: "bullets",
      title: "Ahlak nedir?",
      items: ["Hulk: huy, karakter", "Kalıcı hâle gelmiş tutum ve davranış", "Ahlak-ı hamide: güzel huylar", "Ahlak-ı zemime: kötü huylar"],
      say: "Ahlak, huy anlamındaki hulk kelimesinin çoğuludur. Bir kez yapılan iyilik değil, iyiliğin huy hâline gelmesi ahlaktır. Güzel huylara ahlak-ı hamide, kötü huylara ahlak-ı zemime denir."
    },
    {
      type: "bullets",
      title: "Beş temel değer",
      items: ["Din: inanç özgürlüğü", "Can: cana kıyma yasağı", "Akıl: içki yasağı", "Nesil: aileyi koruyan hükümler", "Mal: hırsızlık ve rüşvet yasağı"],
      say: "İslam'ın hükümleri beş temel değeri korumayı amaçlar: din, can, akıl, nesil ve mal. Örneğin içki yasağı aklı, hırsızlık yasağı malı korur. Bu eşleştirmeler sınavda çok sorulur."
    },
    {
      type: "compare",
      title: "Adalet ve merhamet",
      left: { label: "Adalet", items: ["Herkese hakkını vermek", "Kin ve sevgiye göre değişmez", "Maide suresi, 8. ayet"] },
      right: { label: "Merhamet", items: ["Başkasının acısını hissetmek", "Hayvanları da kapsar", "Adaleti ortadan kaldırmaz"] },
      say: "Adalet, herkese hakkını vermektir. Maide suresinin sekizinci ayeti, bir topluluğa duyulan kinin bile adaletsizliğe yol açmamasını ister. Merhamet ise başkasının acısını hissetmektir ve hayvanları da kapsar. Ama merhamet, adaletten vazgeçmek demek değildir."
    },
    {
      type: "bullets",
      title: "Dürüstlük ve sorumluluk",
      items: ["Sıdk: sözde ve işte doğruluk", "Emanet: güvene layık olmak", "Herkes elinin altındakilerden sorumlu"],
      say: "Dürüstlük, sözde, işte ve davranışta doğru olmaktır ve emanetle birlikte anılır. Sorumluluk ise yaptıklarımızın hesabını verebilmektir. Hazreti Peygamber, hepimizin elimizin altındakilerden sorumlu olduğunu söyler."
    },
    {
      type: "compare",
      title: "Gıybet mi, iftira mı?",
      left: { label: "Gıybet", items: ["Kusur gerçekten var", "Kişinin arkasından konuşulur"] },
      right: { label: "İftira", items: ["Kusur gerçekte yok", "Gıybetten daha ağırdır"] },
      say: "Birinin arkasından, gerçekte var olan bir kusurunu konuşmak gıybettir. Olmayan bir kusuru ona yakıştırmak ise iftiradır ve daha ağır bir günahtır. Başkasının nimetinin yok olmasını istemek haset, yalnızca benzerini istemek ise gıptadır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Ahlak: huy hâline gelmiş davranış", "Din, can, akıl, nesil, mal korunur", "Adalet kin ve sevgiye göre değişmez", "Gıybet gerçek, iftira asılsız kusur"],
      say: "Özetleyelim: Ahlak, huy hâline gelmiş davranışlardır. İslam beş temel değeri korur. Adalet, kişisel duygulara göre değişmez. Gıybet ile iftirayı da artık karıştırmazsın. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "din-u4",
  id: "din-hz-muhammed-hayati-sunnet",
  title: "Hz. Muhammed'in Hayatı, Örnekliği ve Sünnet",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Hz. Muhammed'in Mekke ve Medine dönemlerindeki önemli olayları, Kur'an'a göre peygamberliğinin özelliklerini ve sünnetin dindeki yerini öğreneceksin.",
  goals: [
    "Hz. Muhammed'in hayatındaki önemli olayları Mekke ve Medine dönemlerine göre sıralar.",
    "Kur'an'a göre Hz. Muhammed'in peygamberlik özelliklerini ayetlerle ilişkilendirir.",
    "Sünnetin türlerini ve Kur'an karşısındaki işlevlerini örneklerle açıklar.",
    "Hz. Muhammed'in örnek davranışlarını günümüz durumlarıyla ilişkilendirir."
  ],
  sections: [
    {
      h: "Peygamberlikten önce",
      body: "Hz. Muhammed 571 yılında Mekke'de doğdu. Babası Abdullah o doğmadan, annesi Âmine ise altı yaşındayken vefat etti. Önce dedesi Abdülmuttalib, sonra amcası Ebu Talib onu himaye etti.\n\nGençliğinde dürüstlüğüyle tanındı ve **Muhammedü'l-Emin** (güvenilir Muhammed) diye anıldı. Haksızlığa uğrayanlara yardım için kurulan **Hilfü'l-fudul** (Erdemliler Cemiyeti) içinde yer aldı. Kâbe onarılırken Hacerü'l-esved'i yerine koyma konusunda kabileler arasında çıkan anlaşmazlığı barışçı bir yolla çözdü. 25 yaşında Hz. Hatice ile evlendi."
    },
    {
      h: "Mekke dönemi (610–622)",
      body: "Hz. Muhammed 40 yaşında, 610 yılında Hira mağarasında ilk vahyi aldı: Alak suresinin ilk beş ayeti. İlk Müslümanlar Hz. Hatice, Hz. Ali, Hz. Ebu Bekir ve Zeyd b. Harise'dir. Davet yaklaşık üç yıl gizli sürdü; “En yakın akrabanı uyar.” (Şuara suresi, 214. ayet) emriyle açık davete geçildi.\n\n| Yıl | Olay |\n| --- | --- |\n| 615 | Baskılar nedeniyle Habeşistan'a hicret |\n| 616–619 | Müşriklerin uyguladığı boykot |\n| 619 | Hüzün yılı (Hz. Hatice ve Ebu Talib'in vefatı), Taif yolculuğu |\n| 621–622 | I. ve II. Akabe biatleri |\n| 622 | Medine'ye hicret |\n\nBu dönemde inen ayetler ağırlıklı olarak tevhid, peygamberlik, ahiret ve ahlak konularını işler. Beş vakit namaz da hicretten önce, Miraç'ta farz kılınmıştır."
    },
    {
      h: "Medine dönemi (622–632)",
      body: "Hz. Peygamber Medine'de **Mescid-i Nebevi**'yi inşa etti; yanındaki **Suffe**, İslam'ın ilk düzenli eğitim kurumlarından biri oldu. Mekkeli muhacirlerle Medineli ensarı **kardeşleştirdi (muahat)**. Müslümanlar, Yahudiler ve diğer Medineliler arasındaki ilişkileri düzenleyen **Medine Sözleşmesi**, farklı inançtan toplulukların bir arada yaşamasının ilk yazılı örneklerindendir.\n\n| Yıl | Olay |\n| --- | --- |\n| 624 | Bedir Savaşı; kıblenin Kâbe'ye çevrilmesi |\n| 625 | Uhud Savaşı |\n| 627 | Hendek Savaşı |\n| 628 | Hudeybiye Antlaşması; Hayber'in fethi |\n| 630 | Mekke'nin Fethi |\n| 632 | Veda Haccı ve Hz. Peygamber'in vefatı |\n\nMedine döneminde inen ayetler ibadet, aile, ticaret ve toplum düzeniyle ilgili hükümlere ağırlık verir. **Veda Hutbesi**'nde can, mal ve namus dokunulmazlığı, kadın hakları ve ırk üstünlüğünün reddi vurgulanmıştır."
    },
    {
      h: "Kur'an'a göre Hz. Muhammed",
      body: "- **Bir insandır:** “De ki: Ben de ancak sizin gibi bir insanım. Yalnız bana, ilahınızın tek bir ilah olduğu vahyolunuyor...” (Kehf suresi, 110. ayet) Yer, içer, hastalanır, ashabıyla istişare ederdi.\n- **Son peygamberdir:** “...O, Allah'ın elçisi ve peygamberlerin sonuncusudur...” (Ahzab suresi, 40. ayet)\n- **Evrensel bir peygamberdir:** Bütün insanlara müjdeleyici ve uyarıcı olarak gönderilmiştir (Sebe suresi, 28. ayet).\n- **Âlemlere rahmettir** (Enbiya suresi, 107. ayet).\n- **Güzel örnektir (üsve-i hasene):** “Andolsun, Allah'ın Resulünde sizin için ... güzel bir örnek vardır.” (Ahzab suresi, 21. ayet)\n- **Kur'an'ı tebliğ eder ve açıklar:** “...İnsanlara kendilerine indirileni açıklaman için sana da bu Kur'an'ı indirdik...” (Nahl suresi, 44. ayet)\n\n> Dikkat: Kur'an, Hz. Muhammed'in bir insan olduğunu vurgulayarak onun kutsallaştırılmasının da önüne geçer. En büyük mucizesi Kur'an'dır."
    },
    {
      h: "Sünnet ve dindeki yeri",
      body: "Sünnet sözlükte “yol, gidişat” demektir. Terim olarak Hz. Peygamber'in dinle ilgili **sözleri (kavlî)**, **davranışları (fiilî)** ve **onaylarıdır (takrirî)**. Takrirî sünnet, sahabenin bir davranışını görüp ya da duyup ona karşı çıkmamasıdır. Bunları aktaran rivayetlere **hadis** denir.\n\nSünnet, Kur'an'dan sonra **ikinci temel kaynaktır**: “Kim Peygamber'e itaat ederse Allah'a itaat etmiş olur...” (Nisa suresi, 80. ayet) Kur'an karşısındaki işlevleri:\n\n1. **Teyit:** Kur'an'daki hükmü pekiştirir.\n2. **Açıklama:** Genel hükmü ayrıntılandırır. Namazın vakit ve rekâtları böyle öğrenilmiştir: “Beni nasıl namaz kılarken görüyorsanız siz de öyle kılın.” (Buhari)\n3. **Yeni hüküm koyma:** Kur'an'da açıkça yer almayan bir hüküm bildirir; bir kadının halası ya da teyzesiyle aynı anda nikâhlanmasının yasaklanması gibi.\n\n> Dikkat: Fıkıhta “sünnet” kelimesi, farz ve vacip dışında kalan ve Hz. Peygamber'in yapıp teşvik ettiği davranışlar için de kullanılır (sabah namazının sünneti gibi)."
    }
  ],
  keyPoints: [
    "571'de Mekke'de doğdu; 610'da Hira'da ilk vahiy (Alak suresi, 1-5); 622'de hicret; 632'de vefat.",
    "Mekke dönemi: gizli ve açık davet, Habeşistan'a hicret (615), boykot, Hüzün yılı (619), Akabe biatleri.",
    "Medine dönemi: muahat, Medine Sözleşmesi, Bedir (624), Uhud (625), Hendek (627), Hudeybiye (628), Mekke'nin Fethi (630).",
    "Kur'an'a göre Hz. Muhammed bir insandır; son ve evrensel peygamberdir; âlemlere rahmet ve güzel örnektir.",
    "Sünnet: Hz. Peygamber'in söz (kavlî), davranış (fiilî) ve onayları (takrirî).",
    "Sünnetin işlevleri: Kur'an'ı teyit etmek, açıklamak ve yeni hüküm koymak.",
    "Mekke döneminde inen ayetler inanç ve ahlak, Medine döneminde inenler ibadet ve toplum düzeni ağırlıklıdır."
  ],
  pitfalls: [
    "Habeşistan'a hicreti Medine dönemine yerleştirmek; bu göç Mekke döneminde (615) olmuştur.",
    "Takrirî sünneti Hz. Peygamber'in kendi davranışı sanmak; takrir, başkasının davranışını onaylamasıdır.",
    "Hadis ile sünneti tamamen aynı saymak: hadis rivayettir, sünnet ise yaşanan örnek yoldur.",
    "Hudeybiye Antlaşması'nı Mekke'nin Fethi'nden sonraya koymak: Hudeybiye 628, fetih 630."
  ],
  examples: [
    {
      q: "Kâbe onarılırken Hacerü'l-esved'i yerine kimin koyacağı konusunda kabileler arasında anlaşmazlık çıkmış, iş kavgaya dönmek üzereyken Hz. Muhammed'in hakemliğine başvurulmuştur. O da taşı bir örtünün üzerine koymuş, her kabilenin temsilcisine örtünün bir kenarından tutturup taşı birlikte taşıtmış, sonra kendi eliyle yerine yerleştirmiştir. Bu olay Hz. Muhammed'in hangi özelliklerini yansıtır?",
      a: "1. Hakemliğine başvurulması, peygamberlikten önce bile toplumun ona güvendiğini gösterir; bu, onun **Muhammedü'l-Emin** diye anılmasıyla uyumludur.\n\n2. Hiçbir kabileyi dışarıda bırakmayan bir çözüm bulması **adalet** ve hakkaniyet anlayışını yansıtır.\n\n3. Anlaşmazlığın kan dökülmeden çözülmesi onun **barışçı** ve uzlaştırıcı kişiliğini gösterir.\n\nSonuç: Olay, Hz. Muhammed'in güvenilirliğini, adaletini ve sorun çözme becerisini ortaya koyar."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki olaylardan hangisi Mekke döneminde gerçekleşmiştir?",
      choices: ["Bedir Savaşı", "Habeşistan'a hicret", "Medine Sözleşmesi'nin yapılması", "Hudeybiye Antlaşması", "Muhacirlerle ensarın kardeşleştirilmesi"],
      answer: 1,
      why: "Habeşistan'a hicret 615 yılında, Mekke'deki baskılar nedeniyle yapılmıştır. Diğer olayların hepsi 622'deki hicretten sonra, Medine döneminde gerçekleşmiştir."
    },
    {
      q: "Hz. Peygamber, Hendek Savaşı öncesinde ashabıyla istişare etmiş, Selman-ı Farisi'nin önerdiği hendek kazma fikrini benimsemiş ve kazı çalışmasına bizzat katılmıştır. Kur'an da ona “De ki: Ben de ancak sizin gibi bir insanım. Yalnız bana, ilahınızın tek bir ilah olduğu vahyolunuyor...” (Kehf suresi, 110. ayet) dedirtir.\n\nBu bilgiler birlikte değerlendirildiğinde Hz. Muhammed'in en çok hangi yönü öne çıkar?",
      choices: ["Son peygamber olması", "Evrensel bir mesajla gönderilmesi", "Mucizeler göstermesi", "Kur'an'ı açıklama görevi", "Vahiy alan bir insan olarak toplumun içinde yaşaması"],
      answer: 4,
      why: "İstişare etmesi, başkasının fikrini benimsemesi ve işe bizzat katılması onun insanlarla birlikte yaşayan bir insan olduğunu gösterir; ayet de bu insani yönü vahiyle birlikte vurgular."
    },
    {
      q: "Yolculuktaki sahabeden biri, bir ibadeti nasıl yerine getirdiğini Hz. Peygamber'e anlatmış; Hz. Peygamber de bu uygulamaya itiraz etmeyerek onu onaylamıştır. Hz. Peygamber'in bu tutumu aşağıdakilerden hangisine örnektir?",
      choices: ["Takrirî sünnet", "Kavlî sünnet", "Fiilî sünnet", "Mütevatir haber", "İcma"],
      answer: 0,
      why: "Hz. Peygamber'in sahabenin bir davranışını görüp ya da duyup karşı çıkmaması takrirî sünnettir. Kavlî sünnet sözleri, fiilî sünnet kendi davranışlarıdır."
    },
    {
      q: "Kur'an'da namaz kılınması emredilmiş, ancak vakitlerin ayrıntısı ve rekât sayıları bildirilmemiştir. Hz. Peygamber “Beni nasıl namaz kılarken görüyorsanız siz de öyle kılın.” (Buhari) buyurmuş ve namazı uygulamalı olarak öğretmiştir.\n\nBu durum sünnetin Kur'an karşısındaki işlevlerinden hangisine örnektir?",
      choices: ["Kur'an'daki bir hükmü yürürlükten kaldırma", "Kur'an'da hiç yer almayan bir ibadet getirme", "Kur'an'daki genel bir hükmü açıklama", "Kur'an ayetlerini sıraya koyma", "Kur'an'ı başka dillere çevirme"],
      answer: 2,
      why: "Namaz Kur'an'da emredilmiş, nasıl kılınacağı ise sünnetle ayrıntılandırılmıştır. Bu, sünnetin açıklama (tebyin) işlevidir. Namaz Kur'an'da yer aldığı için yeni hüküm koyma söz konusu değildir."
    },
    {
      q: "Aşağıdakilerin hangisinde olaylar gerçekleşme sırasına göre doğru verilmiştir?",
      choices: ["Bedir Savaşı – Hicret – Uhud Savaşı – Mekke'nin Fethi", "Hicret – Uhud Savaşı – Bedir Savaşı – Veda Haccı", "Akabe biatleri – Hicret – Hendek Savaşı – Bedir Savaşı", "Hicret – Bedir Savaşı – Hendek Savaşı – Mekke'nin Fethi", "Hicret – Mekke'nin Fethi – Hudeybiye Antlaşması – Veda Haccı"],
      answer: 3,
      why: "Hicret 622, Bedir 624, Hendek 627, Mekke'nin Fethi 630 yılındadır. Diğer seçeneklerde Bedir ile Uhud ya da Hudeybiye ile Mekke'nin Fethi yer değiştirmiş veya Bedir hicretten önceye konmuştur."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Hz. Muhammed",
      subtitle: "Hayatı, örnekliği ve sünnet",
      say: "Merhaba! Bu derste Hazreti Muhammed'in Mekke ve Medine dönemlerini, Kur'an'ın onu nasıl tanıttığını ve sünnetin dindeki yerini öğreneceğiz. Sınavda sık sorulan olay sıralamalarına özellikle dikkat edeceğiz."
    },
    {
      type: "timeline",
      title: "Mekke dönemi",
      items: [
        { t: "610", d: "Hira'da ilk vahiy" },
        { t: "615", d: "Habeşistan'a hicret" },
        { t: "616–619", d: "Boykot yılları" },
        { t: "619", d: "Hüzün yılı ve Taif yolculuğu" },
        { t: "621–622", d: "Akabe biatleri" }
      ],
      say: "Hazreti Muhammed kırk yaşında, Hira mağarasında ilk vahyi aldı. Baskılar artınca bazı Müslümanlar Habeşistan'a göç etti. Ardından boykot yılları ve Hazreti Hatice ile Ebu Talib'in vefat ettiği hüzün yılı geldi. Medinelilerle yapılan Akabe biatleri ise hicretin yolunu açtı."
    },
    {
      type: "timeline",
      title: "Medine dönemi",
      items: [
        { t: "622", d: "Hicret, Mescid-i Nebevi, muahat" },
        { t: "624", d: "Bedir Savaşı" },
        { t: "625–627", d: "Uhud ve Hendek savaşları" },
        { t: "628", d: "Hudeybiye Antlaşması" },
        { t: "630", d: "Mekke'nin Fethi" },
        { t: "632", d: "Veda Haccı ve vefat" }
      ],
      say: "Hicretten sonra Medine'de mescit kuruldu, muhacirlerle ensar kardeş yapıldı. Bedir, Uhud ve Hendek savaşlarının ardından Hudeybiye Antlaşması imzalandı. Altı yüz otuzda Mekke fethedildi, altı yüz otuz ikide Veda Haccı yapıldı ve Peygamberimiz vefat etti."
    },
    {
      type: "bullets",
      title: "Kur'an'a göre Hz. Muhammed",
      items: ["Vahiy alan bir insandır", "Son ve evrensel peygamberdir", "Âlemlere rahmettir", "Güzel örnektir: üsve-i hasene", "Kur'an'ı tebliğ eder ve açıklar"],
      say: "Kur'an, Hazreti Muhammed'i vahiy alan bir insan olarak tanıtır. O, son ve bütün insanlığa gönderilmiş bir peygamberdir. Âlemlere rahmettir ve inananlar için güzel bir örnektir. Görevi Kur'an'ı tebliğ etmek ve açıklamaktır."
    },
    {
      type: "bullets",
      title: "Sünnetin üç türü",
      items: ["Kavlî: sözleri", "Fiilî: davranışları", "Takrirî: onayları"],
      say: "Sünnet, Hazreti Peygamber'in dinle ilgili söz, davranış ve onaylarıdır. Sözlerine kavlî, davranışlarına fiilî sünnet denir. Sahabenin bir davranışını görüp karşı çıkmamasına ise takrirî sünnet denir."
    },
    {
      type: "steps",
      title: "Sünnetin işlevleri",
      items: ["Teyit: Kur'an'daki hükmü pekiştirir", "Açıklama: genel hükmü ayrıntılandırır", "Yeni hüküm: Kur'an'da olmayanı bildirir"],
      say: "Sünnet önce Kur'an'daki hükümleri pekiştirir. Sonra Kur'an'da genel olarak geçen hükümleri açıklar; namazın nasıl kılınacağını onun uygulamasından öğreniriz. Bazen de Kur'an'da açıkça yer almayan yeni bir hüküm bildirir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["610 vahiy, 622 hicret, 632 vefat", "Habeşistan hicreti Mekke döneminde", "İnsan, son peygamber, güzel örnek", "Sünnet: söz, davranış, onay"],
      say: "Özetleyelim: Altı yüz onda ilk vahiy, altı yüz yirmi ikide hicret, altı yüz otuz ikide vefat. Habeşistan hicreti Mekke dönemindedir. Kur'an onu örnek bir insan ve son peygamber olarak tanıtır. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "din-u5",
  id: "din-kuran-vahiy-yorum",
  title: "Kur'an-ı Kerim: Vahiy, Ana Konular ve Yorum",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Vahyin anlamını ve geliş şekillerini, Kur'an'ın indirilişi, toplanması ve ana konularını; tefsir ve meal kavramlarını ve Kur'an'ı doğru anlamanın ilkelerini öğreneceksin.",
  goals: [
    "Vahyin anlamını ve geliş şekillerini açıklar.",
    "Kur'an'ın indirilme, yazılma ve toplanma sürecini kronolojik olarak sıralar.",
    "Kur'an'ın ana konularını Mekke ve Medine dönemi ayetleriyle ilişkilendirir.",
    "Tefsir ile meali ayırt eder ve bir ayeti bağlamıyla yorumlar."
  ],
  sections: [
    {
      h: "Vahiy",
      body: "Vahiy sözlükte “gizlice ve hızlıca bildirmek, işaret etmek” demektir. Terim olarak Allah'ın, peygamberlerine bildirmek istediklerini doğrudan ya da melek aracılığıyla iletmesidir. Kur'an vahyin yollarını şöyle özetler: “Allah bir insanla ancak vahiy yoluyla yahut perde arkasından konuşur ya da bir elçi gönderir de izniyle dilediğini vahyeder...” (Şura suresi, 51. ayet)\n\nHz. Peygamber'e vahiy şu yollarla gelmiştir:\n\n- **Sadık rüya:** Vahyin başlangıcında görülen ve aynen gerçekleşen rüyalar.\n- **Kalbe ilka:** Melek görünmeden bilginin kalbe bırakılması.\n- **Meleğin insan suretinde gelmesi.**\n- **Çan sesine benzer bir sesle gelmesi:** Hz. Peygamber'e en ağır gelen yol.\n- **Meleğin asıl suretinde gelmesi.**\n\n> Dikkat: Kur'an ayetleri vahiy meleği **Cebrail** aracılığıyla indirilmiştir. Hz. Musa ile perde arkasından konuşulması da vahyin bir türüdür."
    },
    {
      h: "İndiriliş ve toplanma",
      body: "Kur'an, Ramazan ayında Kadir gecesinde indirilmeye başlamıştır (Bakara suresi, 185. ayet; Kadir suresi, 1. ayet). İlk inen ayetler Alak suresinin ilk beş ayetidir: “Oku! Yaratan Rabbinin adıyla.” İndiriliş yaklaşık **23 yıl** sürmüştür. Parça parça indirilmesi, inananların kalbini güçlendirmiş ve hükümlerin kademeli olarak yerleşmesini sağlamıştır (Furkan suresi, 32. ayet).\n\nAyetler indikçe **vahiy kâtipleri** tarafından yazıldı ve pek çok sahabe tarafından ezberlendi; kâtiplerin en bilineni **Zeyd b. Sabit**'tir.\n\n| Dönem | Yapılan iş |\n| --- | --- |\n| Hz. Peygamber | Ayetler yazıldı, ezberlendi; sıraları bildirildi |\n| Hz. Ebu Bekir | Yemame Savaşı'nda çok sayıda hafızın şehit olması üzerine Hz. Ömer'in önerisiyle Kur'an **kitap hâline getirildi (mushaf)** |\n| Hz. Osman | Mushaf **çoğaltılarak** İslam merkezlerine gönderildi |\n\nKur'an'da **114 sure** vardır; yaygın sayıma göre ayet sayısı **6.236**'dır. İlk sure Fatiha, son sure Nas; en uzun sure Bakara, en kısa sure Kevser'dir."
    },
    {
      h: "Kur'an'ın ana konuları",
      body: "Kur'an bir tarih, fen ya da hukuk kitabı değil, insana yol gösteren bir **hidayet rehberidir**. Ana konuları şunlardır:\n\n- **İnanç:** Allah'ın varlığı ve birliği (tevhid), peygamberlik, ahiret.\n- **İbadet:** Namaz, oruç, zekât, hac gibi kulluk görevleri.\n- **Ahlak:** Adalet, doğruluk, merhamet, anne babaya iyilik.\n- **Kıssalar:** Peygamberlerin ve geçmiş toplumların ibret verici hikâyeleri.\n- **Hükümler:** Aile, miras, ticaret ve toplum düzeni.\n- **Evren ve insan:** Doğadaki düzenin Allah'ın varlığına işaret eden **ayetler** (deliller) olarak okunması.\n\nYaygın kabule göre 86 sure Mekke'de, 28 sure Medine'de inmiştir. **Mekki** ayetler genellikle kısa ve etkileyicidir; inanç ve ahlak konularını işler. **Medeni** ayetler daha uzundur; ibadetlerin ayrıntıları, aile ve toplum hayatı, Ehl-i kitap ve münafıklarla ilişkiler gibi konulara yer verir."
    },
    {
      h: "Tefsir ve meal",
      body: "**Tefsir** sözlükte “açmak, açıklamak” demektir; Kur'an'ı Arap dili kuralları ve belirli ilkeler çerçevesinde açıklayan ilme ve esere denir. Tefsir yazana **müfessir** denir.\n\n- **Rivayet tefsiri:** Ayetleri başka ayetler, hadisler ve sahabe açıklamalarıyla yorumlar. Örnek: Taberi'nin Câmiu'l-Beyân'ı.\n- **Dirayet tefsiri:** Rivayetlerin yanında dil bilgisi, akıl yürütme ve ilmî birikimi kullanır. Örnek: Fahreddin Razi'nin Mefatihu'l-Gayb'ı.\n- **İşari tefsir:** Ayetlerin manevi ve tasavvufi anlamlarını öne çıkarır.\n\nCumhuriyet'in ilk yıllarında TBMM'nin kararıyla Elmalılı Muhammed Hamdi Yazır'a yazdırılan **Hak Dini Kur'an Dili**, Türkçe tefsirlerin en bilinenlerindendir.\n\n**Meal**, Kur'an'ın anlamının başka bir dile aktarılmasıdır. Meal, çevirmenin anlayışını yansıtan bir çeviridir; Kur'an'ın kendisinin yerini tutmaz. Bu yüzden namazda Kur'an'ın aslı okunur."
    },
    {
      h: "Kur'an'ı doğru anlamak",
      body: "Bir ayeti doğru anlamak için şu ilkeler gözetilir:\n\n1. **Bağlam (siyak ve sibak):** Ayet, öncesi ve sonrasıyla birlikte okunur.\n2. **Nüzul sebebi (esbab-ı nüzul):** Ayetin hangi olay ya da soru üzerine indiği bilinir.\n3. **Bütüncül bakış:** Aynı konudaki bütün ayetler birlikte değerlendirilir; Kur'an'ın bir kısmı diğerini açıklar.\n4. **Sünnet:** Hz. Peygamber'in açıklama ve uygulamaları dikkate alınır.\n5. **Dil:** Kelimelerin indiği dönemdeki anlamları gözetilir.\n\n> TYT'de nasıl sorulur? Genellikle bir ayet ya da meal verilir; ana fikri, vurgulanan değeri ya da bir anlama hatasının nedenini bulman istenir. Önce ayetin tamamını oku, sonra seçeneklerdeki aşırı genellemelere dikkat et."
    }
  ],
  keyPoints: [
    "Vahiy: Allah'ın peygamberlerine doğrudan ya da melek aracılığıyla bildirmesi; vahiy meleği Cebrail'dir.",
    "Vahyin yolları: sadık rüya, kalbe ilka, meleğin insan suretinde ya da asıl suretinde gelmesi, çan sesi, perde arkasından konuşma.",
    "İlk vahiy 610'da Kadir gecesi Hira'da: Alak suresinin ilk beş ayeti. İniş yaklaşık 23 yıl sürdü.",
    "Hz. Ebu Bekir döneminde Kur'an kitap hâline getirildi (mushaf), Hz. Osman döneminde çoğaltıldı.",
    "114 sure, yaygın sayıma göre 6.236 ayet; ilk sure Fatiha, son sure Nas, en uzun Bakara, en kısa Kevser.",
    "Mekki ayetler inanç ve ahlak, Medeni ayetler ibadet, hukuk ve toplum düzeni ağırlıklıdır.",
    "Rivayet tefsiri ayet, hadis ve sahabe sözüne; dirayet tefsiri bunlara ek olarak dil ve akla dayanır.",
    "Meal bir çeviridir; Kur'an'ın yerini tutmaz."
  ],
  pitfalls: [
    "Toplama ile çoğaltmayı karıştırmak: kitap hâline getirme Hz. Ebu Bekir, çoğaltma Hz. Osman dönemindedir.",
    "Meali Kur'an'ın kendisi gibi görmek; meal çevirmenin anlayışını yansıtır.",
    "Ayeti bağlamından koparıp tek başına yorumlamak.",
    "Kur'an'ı bir bilim ya da tarih kitabı sanmak; o, insana yol gösteren bir hidayet rehberidir."
  ],
  examples: [
    {
      q: "Bir öğrenci sosyal medyada “Kur'an'da ‘namaza yaklaşmayın’ yazıyor.” şeklinde bir paylaşım görüyor. Ayetin ilgili kısmı şöyledir: “Ey iman edenler! Sarhoşken ne söylediğinizi bilinceye kadar namaza yaklaşmayın...” (Nisa suresi, 43. ayet) Paylaşımdaki hatayı Kur'an'ı anlama ilkeleri açısından değerlendir.",
      a: "1. Paylaşım ayetin bir parçasını almış, öncesini ve sonrasını atmıştır; yani **bağlam** gözetilmemiştir.\n\n2. Ayetin tamamı namazı yasaklamaz; namazın, ne söylendiği bilinerek, bilinç yerindeyken kılınmasını ister.\n\n3. Sonuç: Bir ayet, cümlenin tamamı ve aynı konudaki diğer ayetlerle birlikte okunmalıdır. Aksi hâlde ayete söylemediği bir anlam yüklenir."
    }
  ],
  quiz: [
    {
      q: "Yemame Savaşı'nda çok sayıda hafızın şehit olması üzerine, Hz. Ömer'in önerisiyle Kur'an ayetlerinin bir heyet tarafından tek bir mushafta toplanması hangi halife döneminde gerçekleşmiştir?",
      choices: ["Hz. Osman", "Hz. Ali", "Hz. Ömer", "Hz. Ebu Bekir", "Muaviye"],
      answer: 3,
      why: "Kur'an, Hz. Ebu Bekir döneminde Zeyd b. Sabit başkanlığındaki bir heyet tarafından kitap hâline getirilmiştir. Hz. Osman döneminde ise bu mushaf çoğaltılmıştır."
    },
    {
      q: "Bir müfessir, bir ayeti açıklarken önce aynı konudaki diğer ayetlere, ardından Hz. Peygamber'in hadislerine ve sahabenin açıklamalarına başvurmuş, kendi yorumunu en aza indirmiştir. Bu müfessirin yöntemi aşağıdakilerden hangisine uygundur?",
      choices: ["İşari tefsir", "Dirayet tefsiri", "Rivayet tefsiri", "Meal", "Mushaf"],
      answer: 2,
      why: "Ayeti ayetle, hadisle ve sahabe sözüyle açıklamak rivayet tefsirinin yöntemidir. Dirayet tefsiri bunlara ek olarak dil ve akıl yürütmeye geniş yer verir."
    },
    {
      q: "Bir kişi “Kur'an'da ‘Vay hâline o namaz kılanların!’ yazıyor; demek ki namaz kılmak kınanıyor.” diyor. Oysa ayetin devamında “Onlar namazlarını ciddiye almazlar.” (Maun suresi, 4-5. ayetler) denmektedir.\n\nBu kişi Kur'an'ı anlama ilkelerinden öncelikle hangisini göz ardı etmiştir?",
      choices: ["Nüzul sebebini araştırmak", "Kelimelerin sözlük anlamlarına bakmak", "Konuyla ilgili hadislere başvurmak", "Farklı tefsirleri karşılaştırmak", "Ayeti öncesi ve sonrasıyla birlikte okumak"],
      answer: 4,
      why: "Ayetin devamı, kınananların namazı ciddiye almayanlar olduğunu açıkça gösterir. Kişinin hatası ayeti bağlamından koparmasıdır; diğer ilkeler bu hatayı doğrudan açıklamaz."
    },
    {
      q: "Aşağıdakilerden hangisi Mekke döneminde inen ayetlerin öne çıkan konularından biridir?",
      choices: ["Allah'ın birliği ve ahiret inancı", "Miras paylaşımının ayrıntıları", "Savaş ve antlaşma hükümleri", "Münafıkların tutumları", "Ehl-i kitapla ilişkiler"],
      answer: 0,
      why: "Mekke döneminde inen ayetler tevhid, ahiret ve peygamberlik gibi inanç esaslarını işler. Miras, savaş hükümleri, münafıklar ve Ehl-i kitapla ilişkiler Medine döneminin konularıdır."
    },
    {
      q: "Bir öğrenci, aynı ayetin iki farklı Türkçe mealinde bazı kelimelerin farklı karşılıklarla çevrildiğini fark ediyor. Bu durumla ilgili aşağıdaki yargılardan hangisi en doğrudur?",
      choices: ["Meallerden biri mutlaka Kur'an'ı değiştirmiştir.", "Meal, Kur'an'ın anlamını çevirmenin anlayışıyla aktaran bir çeviridir; Kur'an'ın yerini tutmaz.", "Kur'an'ın Arapça metni zaman içinde değişmiştir.", "Kur'an'ı anlamak için tek bir meal okumak her zaman yeterlidir.", "Namazda Arapça metin yerine meal okunmalıdır."],
      answer: 1,
      why: "Meal, çevirmenin anlayışını yansıtan bir çeviridir; bu yüzden mealler arasında farklılık olması doğaldır. Kur'an'ın metni korunmuştur ve namazda aslı okunur."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Kur'an-ı Kerim",
      subtitle: "Vahiy, konular ve yorum",
      say: "Merhaba! Bu derste vahyin ne olduğunu, Kur'an'ın nasıl indirilip toplandığını, ana konularını ve onu doğru anlamanın yollarını öğreneceğiz. Tefsir ile meal arasındaki farkı da netleştireceğiz."
    },
    {
      type: "bullets",
      title: "Vahyin geliş şekilleri",
      items: ["Sadık rüya", "Kalbe ilka", "Meleğin insan suretinde gelmesi", "Çan sesine benzer ses", "Meleğin asıl suretinde gelmesi"],
      say: "Vahiy, Allah'ın peygamberlerine bildirmek istediklerini iletmesidir. Hazreti Peygamber'e vahiy sadık rüya, kalbe bırakma, meleğin insan görünümünde gelmesi, çan sesine benzer bir ses ve meleğin asıl suretinde gelmesi gibi yollarla ulaştı. Kur'an ayetleri ise Cebrail aracılığıyla indirildi."
    },
    {
      type: "timeline",
      title: "İndirilişten mushafa",
      items: [
        { t: "610", d: "Kadir gecesi, Alak suresinin ilk ayetleri" },
        { t: "610–632", d: "Yaklaşık 23 yılda parça parça iniş" },
        { t: "Hz. Ebu Bekir", d: "Kitap hâline getirildi (mushaf)" },
        { t: "Hz. Osman", d: "Çoğaltılıp merkezlere gönderildi" }
      ],
      say: "Kur'an, altı yüz on yılında Kadir gecesinde Alak suresinin ilk ayetleriyle inmeye başladı ve yaklaşık yirmi üç yılda tamamlandı. Hazreti Ebu Bekir döneminde kitap hâline getirildi. Hazreti Osman döneminde ise çoğaltılarak İslam merkezlerine gönderildi."
    },
    {
      type: "compare",
      title: "Mekki ve Medeni ayetler",
      left: { label: "Mekke dönemi", items: ["Tevhid, ahiret, peygamberlik", "Ahlak ve kıssalar", "Kısa ve etkileyici ayetler"] },
      right: { label: "Medine dönemi", items: ["İbadetlerin ayrıntıları", "Aile, ticaret, toplum düzeni", "Daha uzun ayetler"] },
      say: "Mekke döneminde inen ayetler daha kısadır ve inanç ile ahlak konularını işler. Medine döneminde inen ayetler ise daha uzundur; ibadetlerin ayrıntıları, aile ve toplum düzeni gibi konulara ağırlık verir."
    },
    {
      type: "compare",
      title: "Tefsir mi, meal mi?",
      left: { label: "Tefsir", items: ["Ayeti açıklar ve yorumlar", "Rivayet, dirayet, işari", "Yazanı müfessirdir"] },
      right: { label: "Meal", items: ["Anlamı başka dile aktarır", "Çevirmenin anlayışını yansıtır", "Kur'an'ın yerini tutmaz"] },
      say: "Tefsir, ayetleri açıklayan ve yorumlayan ilimdir; rivayet, dirayet ve işari gibi türleri vardır. Meal ise Kur'an'ın anlamının başka bir dile aktarılmasıdır. Meal bir çeviridir ve Kur'an'ın kendisinin yerini tutmaz."
    },
    {
      type: "example",
      title: "Bağlamı unutma",
      q: "“Namaza yaklaşmayın.” Kur'an namazı yasaklıyor mu?",
      a: "Hayır. Ayet: “Sarhoşken ... namaza yaklaşmayın.” (Nisa suresi, 43. ayet)",
      say: "Bir ayetin yalnızca bir parçasını almak anlamı tamamen değiştirebilir. Nisa suresinin kırk üçüncü ayeti namazı yasaklamaz; sarhoşken namaza yaklaşmamayı emreder. Bu yüzden ayetleri öncesi ve sonrasıyla birlikte okumalıyız."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Vahiy meleği Cebrail", "Ebu Bekir topladı, Osman çoğalttı", "114 sure, 6.236 ayet", "Meal çeviridir; bağlamı gözet"],
      say: "Özetleyelim: Kur'an Cebrail aracılığıyla yaklaşık yirmi üç yılda indirildi. Hazreti Ebu Bekir döneminde toplandı, Hazreti Osman döneminde çoğaltıldı. Meal bir çeviridir ve ayetler bağlamıyla okunmalıdır. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "din-u6",
  id: "din-itikadi-fikhi-mezhepler",
  title: "İtikadi ve Fıkhi Mezhepler",
  minutes: 50,
  level: 3,
  freq: 2,
  summary: "Mezheplerin neden ortaya çıktığını; Maturidilik ile Eşariliğin temel görüşlerini ve Hanefilik, Malikilik, Şafiilik, Hanbelilik ve Caferiliğin kurucularını, yöntemlerini ve yayıldıkları bölgeleri öğreneceksin.",
  goals: [
    "Din ile din anlayışı arasındaki farkı açıklar.",
    "Mezheplerin ortaya çıkış sebeplerini örnek durumlarla çözümler.",
    "Maturidilik ve Eşariliği temel görüşleri açısından karşılaştırır.",
    "Fıkhi mezhepleri kurucuları, yöntemleri ve yayıldıkları bölgelere göre sınıflandırır."
  ],
  sections: [
    {
      h: "Din, din anlayışı ve mezhep",
      body: "Din, Allah tarafından vahiyle bildirilen ilkelerin bütünüdür ve değişmez. **Din anlayışı** ise insanların bu ilkeleri yorumlama biçimidir; zamana, bilgi birikimine ve şartlara göre farklılık gösterebilir.\n\n**Mezhep** sözlükte “gidilen yol, görüş” demektir. Terim olarak dinî konularda benzer görüşleri paylaşan âlimlerin oluşturduğu düşünce ekolüdür. Mezhepler dinin kendisi değil, onun **yorumlarıdır**; Allah'ın birliği, peygamberlik, ahiret, Kur'an ve temel ibadetler gibi esaslarda birleşirler.\n\nYorum farklılıklarının başlıca sebepleri:\n\n- **Dil özellikleri:** Bir kelimenin birden fazla anlama gelmesi. Bakara suresinin 228. ayetindeki “kur'” kelimesi hem hayız (adet) hem de temizlik dönemi anlamına geldiği için boşanan kadının bekleme süresi farklı hesaplanmıştır.\n- **Hadislere ulaşma farkı:** Bir âlime ulaşan hadis diğerine ulaşmamış olabilir.\n- **Yöntem farkı:** Akla, kıyasa ya da rivayete verilen ağırlık.\n- **Siyasi, sosyal ve kültürel ortam:** Yaşanan siyasi tartışmalar ve bölgelerin örfü."
    },
    {
      h: "İtikadi mezhepler: Maturidilik ve Eşarilik",
      body: "İtikadi mezhepler inanç konularındaki yorumlarla ilgilidir. Hz. Peygamber'in vefatından sonraki siyasi tartışmalar (hilafet meselesi, Sıffin Savaşı ve tahkim olayı) itikadi-siyasi mezheplerin doğuşunda etkili olmuştur. **Ehl-i Sünnet**in iki büyük kelam ekolü Maturidilik ve Eşariliktir:\n\n| | Maturidilik | Eşarilik |\n| --- | --- | --- |\n| Kurucu | Ebu Mansur el-Maturidi (Semerkant, ö. 944) | Ebu'l-Hasan el-Eşari (Basra doğumlu, ö. 935 civarı) |\n| Akıl ve nakil | Akla daha geniş yer verir | Nakle (ayet ve hadis) öncelik verir |\n| Sorumluluk | Vahiy ulaşmasa da akıl sahibi insan Allah'ın varlığını bilmekle sorumludur | Sorumluluk vahyin ulaşmasıyla başlar |\n| Tekvin | Ayrı bir sıfattır | Ayrı sıfat değil, kudret sıfatının bir yönüdür |\n| Yaygınlık | Türkler ve Hanefiler arasında | Şafiiler ve Malikiler arasında |\n\nİki mezhep de insanın **cüz'i iradesiyle** yaptıklarından sorumlu olduğunu kabul eder; Maturidilik insanın seçme gücünü daha belirgin biçimde vurgular. Gazali, Eşari gelenek içinde yetişmiş büyük düşünürlerdendir."
    },
    {
      h: "Fıkhi mezhepler",
      body: "Fıkhi (ameli) mezhepler ibadet, aile, ticaret gibi uygulamaya dönük hükümlerle ilgilidir:\n\n| Mezhep | Kurucusu | Öne çıkan özellik | Yaygın olduğu yerler |\n| --- | --- | --- | --- |\n| Hanefilik | Ebu Hanife (Kufe, ö. 767) | Akıl yürütme (re'y), kıyas, istihsan ve örfe geniş yer verir | Türkiye, Balkanlar, Orta Asya, Güney Asya |\n| Malikilik | İmam Malik (Medine, ö. 795) | Medine halkının uygulamasını delil sayar; eseri el-Muvatta | Kuzey ve Batı Afrika |\n| Şafiilik | İmam Şafii (ö. 820) | Hadis ile re'y arasında denge kurar; fıkıh usulünü sistemleştirmiştir | Mısır, Endonezya, Malezya, Türkiye'nin doğusu |\n| Hanbelilik | Ahmed b. Hanbel (Bağdat, ö. 855) | Hadise ve sahabe görüşüne sıkı bağlıdır; eseri el-Müsned | Suudi Arabistan ve Katar |\n| Caferilik | Cafer es-Sadık (Medine, ö. 765) | Şia'nın İsna Aşeriyye (On İki İmam) kolunun fıkhıdır | İran, Irak, Azerbaycan, Lübnan |\n\nHanefilik Osmanlı Devleti'nin resmî mezhebiydi ve bugün de Türkiye'de en yaygın fıkhi mezheptir."
    },
    {
      h: "Uygulamada farklılık örnekleri",
      body: "Mezhepler arasındaki farklar çoğunlukla ayrıntılarla ilgilidir:\n\n- Vücuttan kan akması Hanefilere göre abdesti bozar, Şafiilere göre bozmaz.\n- Abdestliyken mahremi olmayan karşı cinsten birine (eş dâhil) doğrudan dokunmak Şafiilere göre abdesti bozar, Hanefilere göre bozmaz.\n- Vitir namazı ve kurban Hanefilere göre vacip, diğer üç Sünni mezhebe göre sünnettir.\n\nMezhep imamları birbirlerinin görüşlerine saygı göstermiş, aralarında hoca-öğrenci ilişkisi bile kurulmuştur: İmam Şafii, İmam Malik'ten ders almış; Ahmed b. Hanbel de İmam Şafii'nin öğrencisi olmuştur. Bu farklılıklar Müslümanlar için bir zenginlik ve kolaylık kaynağı olarak görülmüştür.\n\n> Dikkat: Mezhepler dinin kendisi değildir; birini benimsemek diğerlerini dışlamayı gerektirmez. Farklılıklar temel inanç esaslarında değil, yorum ve uygulama ayrıntılarındadır."
    }
  ],
  keyPoints: [
    "Din değişmez ilkelerdir; mezhepler dinin yorumlarıdır ve temel esaslarda birleşir.",
    "Farklılık sebepleri: dil özellikleri, hadislere ulaşma farkı, yöntem farkı, siyasi ve sosyokültürel ortam.",
    "Ehl-i Sünnet'in iki itikadi mezhebi: Maturidilik (Semerkant) ve Eşarilik (Basra).",
    "Maturidilik akla daha geniş yer verir, tekvini ayrı sıfat sayar ve Türkler arasında yaygındır.",
    "Eşarilik nakle öncelik verir, sorumluluğun vahiyle başladığını savunur; Şafii ve Malikiler arasında yaygındır.",
    "Hanefilik re'y ve kıyas, Malikilik Medine halkının uygulaması, Hanbelilik hadis ağırlıklıdır; Şafii fıkıh usulünü sistemleştirmiştir.",
    "Caferilik, Şia'nın İsna Aşeriyye kolunun fıkhi mezhebidir; İran ve Irak'ta yaygındır."
  ],
  pitfalls: [
    "Mezhepleri dinin kendisi sanmak; mezhepler dinin yorumlarıdır.",
    "Maturidilik ile Eşariliğin görüşlerini karıştırmak: vahiy ulaşmadan sorumluluk ve tekvinin ayrı sıfat sayılması Maturidiliğe aittir.",
    "İtikadi ve fıkhi mezhepleri karıştırmak: Maturidilik inançla, Hanefilik ibadet ve hukukla ilgili bir yorumdur.",
    "Kan akması ve karşı cinse dokunma konusunda Hanefi ve Şafii görüşlerini ters eşleştirmek."
  ],
  examples: [
    {
      q: "Aynı sınıfta okuyan Ali Hanefi, Hasan ise Şafii mezhebini izlemektedir. Ali vitir namazını vacip, Hasan ise sünnet olarak kılmaktadır. Hasan'ın eli kanayıp kan aktığında abdest tazelemediğini gören Ali şaşırıyor. Bu durumu yorum farklılığı açısından değerlendir.",
      a: "1. İki öğrenci de namazı ve abdesti farz kabul eder; ayrılık temel esasta değil, **ayrıntıdadır**.\n\n2. Hanefi ve Şafii âlimler kan akması ve vitir namazıyla ilgili rivayetleri farklı değerlendirmiştir. Yani fark, **delillerin yorumlanmasından** kaynaklanır.\n\n3. Sonuç: İkisi de kendi mezhebine göre doğru davranmaktadır. Bu, aynı kaynaklara dayanan meşru bir yorum farkıdır ve karşılıklı saygıyla karşılanmalıdır."
    }
  ],
  quiz: [
    {
      q: "“Hiçbir peygamberin daveti ulaşmamış olsa bile akıl sahibi bir insan, evrendeki düzeni düşünerek Allah'ın varlığını bilmekle sorumludur.”\n\nBu görüş aşağıdaki mezheplerden hangisine aittir?",
      choices: ["Maturidilik", "Eşarilik", "Hanbelilik", "Malikilik", "Şafiilik"],
      answer: 0,
      why: "Maturidilik akla geniş yer verir ve Allah'ın varlığını bilme sorumluluğunun akılla başladığını savunur. Eşarilik ise sorumluluğun vahyin ulaşmasıyla başladığını kabul eder. Diğer seçenekler fıkhi mezheplerdir."
    },
    {
      q: "Medine halkının uygulamasını delil olarak kabul eden ve el-Muvatta adlı eseriyle tanınan imamın görüşleri etrafında oluşan mezhep aşağıdakilerden hangisidir?",
      choices: ["Hanefilik", "Şafiilik", "Hanbelilik", "Malikilik", "Caferilik"],
      answer: 3,
      why: "Medine halkının uygulamasını (amel-i ehl-i Medine) delil sayan ve el-Muvatta'yı yazan İmam Malik'tir; mezhebi Malikiliktir."
    },
    {
      q: "Abdestli olan Can'ın parmağı kesiliyor ve kan akıyor. Abdestli olan Murat ise eşinin eline doğrudan dokunuyor. Bu iki durum Hanefi ve Şafii mezheplerine göre değerlendirildiğinde aşağıdakilerden hangisi doğrudur?",
      choices: ["İki mezhebe göre de ikisinin abdesti bozulur.", "Hanefilere göre yalnız Can'ın, Şafiilere göre yalnız Murat'ın abdesti bozulur.", "Hanefilere göre yalnız Murat'ın, Şafiilere göre yalnız Can'ın abdesti bozulur.", "İki mezhebe göre de hiçbirinin abdesti bozulmaz.", "İki mezhebe göre de yalnız Can'ın abdesti bozulur."],
      answer: 1,
      why: "Hanefilere göre vücuttan kan akması abdesti bozar, karşı cinse dokunmak bozmaz. Şafiilere göre ise kan akması bozmaz, mahremi olmayan karşı cinse (eş dâhil) dokunmak bozar."
    },
    {
      q: "Bakara suresinin 228. ayetinde boşanan kadınların “üç kur'” süre beklemesi emredilir. Arapçada “kur'” kelimesi hem hayız (adet) dönemi hem de temizlik dönemi anlamına geldiği için Hanefiler bekleme süresini hayız, Şafiiler temizlik dönemi esasına göre hesaplamıştır.\n\nBu örnek, mezheplerin ortaya çıkış sebeplerinden hangisini gösterir?",
      choices: ["Siyasi olaylar", "Farklı kültürlerle etkileşim", "Hadislere ulaşma imkânının farklılığı", "Bölgesel örf ve âdetler", "Ayetteki bir kelimenin birden fazla anlama gelmesi"],
      answer: 4,
      why: "Farklılık, “kur'” kelimesinin iki ayrı anlama gelebilmesinden doğmuştur; bu, dilin yapısından kaynaklanan bir yorum farkıdır."
    },
    {
      q: "Eşarilik ile ilgili aşağıdakilerden hangisi doğrudur?",
      choices: ["Tekvini Allah'ın ayrı bir sıfatı olarak kabul eder.", "Kurucusu Semerkantlı Ebu Mansur'dur.", "Nakle öncelik verir ve sorumluluğun vahyin ulaşmasıyla başladığını savunur.", "Şia'nın fıkhi mezhebidir.", "En çok Hanefi Türkler arasında yayılmıştır."],
      answer: 2,
      why: "Eşarilik nakli öne alır ve sorumluluğu vahyin ulaşmasına bağlar. Tekvini ayrı sıfat sayma, Semerkantlı kurucu ve Türkler arasında yaygınlık Maturidiliğe aittir; Şia'nın fıkhi mezhebi Caferiliktir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "İslam'da Mezhepler",
      subtitle: "İtikadi ve fıkhi yorumlar",
      say: "Merhaba! Bu derste mezheplerin neden ortaya çıktığını, Maturidilik ile Eşarilik arasındaki farkları ve beş büyük fıkhi mezhebi öğreneceğiz. Kurucuları, yöntemleri ve yayıldıkları bölgeleri birlikte netleştireceğiz."
    },
    {
      type: "bullets",
      title: "Farklılığın sebepleri",
      items: ["Kelimelerin birden çok anlamı", "Hadislere ulaşma farkı", "Akıl, kıyas ve rivayete verilen ağırlık", "Siyasi ve sosyokültürel ortam"],
      say: "Mezhepler dinin kendisi değil, yorumlarıdır ve temel esaslarda birleşir. Farklılığın sebepleri arasında kelimelerin birden çok anlama gelmesi, hadislere ulaşma farkı, yöntem farkı ve siyasi, kültürel ortam sayılır."
    },
    {
      type: "compare",
      title: "Maturidilik ve Eşarilik",
      left: { label: "Maturidilik", items: ["Maturidi, Semerkant", "Akla geniş yer verir", "Vahiy gelmese de sorumluluk var", "Tekvin ayrı sıfat", "Türkler arasında yaygın"] },
      right: { label: "Eşarilik", items: ["Eşari, Basra", "Nakle öncelik verir", "Sorumluluk vahiyle başlar", "Tekvin ayrı sıfat değil", "Şafii ve Malikiler arasında"] },
      say: "Ehl-i Sünnet'in iki büyük itikadi mezhebi Maturidilik ve Eşariliktir. Maturidilik akla daha geniş yer verir ve vahiy ulaşmasa bile insanın Allah'ı bilmekle sorumlu olduğunu söyler. Eşarilik ise nakle öncelik verir ve sorumluluğun vahiyle başladığını savunur."
    },
    {
      type: "bullets",
      title: "Beş fıkhi mezhep",
      items: ["Hanefilik: Ebu Hanife, re'y ve kıyas", "Malikilik: İmam Malik, Medine uygulaması", "Şafiilik: İmam Şafii, fıkıh usulü", "Hanbelilik: Ahmed bin Hanbel, hadis", "Caferilik: Cafer es-Sadık, Şia fıkhı"],
      say: "Hanefilik akıl yürütmeye ve kıyasa geniş yer verir. Malikilik Medine halkının uygulamasını delil sayar. İmam Şafii fıkıh usulünü sistemleştirmiştir. Hanbelilik hadise sıkı bağlıdır. Caferilik ise Şia'nın On İki İmam kolunun fıkhi mezhebidir."
    },
    {
      type: "bullets",
      title: "Nerede yaygın?",
      items: ["Hanefilik: Türkiye, Balkanlar, Orta Asya", "Şafiilik: Mısır, Endonezya, Malezya", "Malikilik: Kuzey ve Batı Afrika", "Hanbelilik: Suudi Arabistan, Katar", "Caferilik: İran, Irak, Azerbaycan"],
      say: "Hanefilik Türkiye, Balkanlar ve Orta Asya'da yaygındır ve Osmanlı'nın resmî mezhebiydi. Şafiilik Mısır ve Güneydoğu Asya'da, Malikilik Kuzey ve Batı Afrika'da, Hanbelilik Arap Yarımadası'nda, Caferilik ise İran ve Irak'ta yaygındır."
    },
    {
      type: "example",
      title: "Abdest bozulur mu?",
      q: "Abdestliyken eli kanayıp kan akan öğrencinin abdesti bozulur mu?",
      a: "Hanefilere göre bozulur, Şafiilere göre bozulmaz.",
      say: "Vücuttan kan akması Hanefilere göre abdesti bozar, Şafiilere göre bozmaz. Karşı cinsten birine dokunmak ise Şafiilere göre bozar, Hanefilere göre bozmaz. Bu farklar delillerin yorumundan kaynaklanır ve saygıyla karşılanmalıdır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Mezhep: dinin yorumu", "Maturidilik akıl, Eşarilik nakil ağırlıklı", "Malikilik: Medine halkının uygulaması", "Caferilik: Şia'nın fıkhi mezhebi"],
      say: "Özetleyelim: Mezhepler dinin yorumlarıdır. Maturidilik akla, Eşarilik nakle daha çok ağırlık verir. Malikilik Medine halkının uygulamasını, Hanbelilik hadisi öne çıkarır. Caferilik Şia'nın fıkhi mezhebidir. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "din-u6",
  id: "din-tasavvuf-alevilik-bektasilik",
  title: "Tasavvufi Yorumlar ve Alevilik-Bektaşilik",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Tasavvufun anlamını, temel kavramlarını ve tarihî gelişimini; Türk düşüncesindeki tasavvuf önderlerini ve Alevilik-Bektaşiliğin temel kavram ve uygulamalarını öğreneceksin.",
  goals: [
    "Tasavvufun anlamını ve İslam'ın ahlak ve maneviyat boyutuyla ilişkisini açıklar.",
    "Tasavvufun tarihî gelişimini dönemlerine göre sıralar.",
    "Ahmed Yesevi, Mevlana, Hacı Bektaş Veli ve Yunus Emre'yi düşünceleri ve eserleriyle eşleştirir.",
    "Alevilik-Bektaşilikteki cem, musahiplik ve düşkünlük gibi kavramları açıklar."
  ],
  sections: [
    {
      h: "Tasavvuf nedir?",
      body: "Tasavvuf, İslam'ın **ahlak ve maneviyat boyutunu** derinleştiren; nefsi kötü huylardan arındırmayı, güzel ahlakla donanmayı ve Allah sevgisiyle O'na yakınlaşmayı amaçlayan bir yorum ve yaşayış biçimidir. Kelimenin kökeni için “yün” anlamındaki **suf**, “saflık” anlamındaki **safa** ve Mescid-i Nebevi'deki **Suffe** ehli gibi görüşler ileri sürülmüştür.\n\nTasavvufun dayandığı iki temel kavram:\n\n- **İhsan:** Cibril hadisindeki tanımıyla “Allah'ı görüyormuş gibi kulluk etmen; sen O'nu görmesen de O seni görür.” (Buhari, Müslim)\n- **Tezkiye:** Nefsi arındırmak. “Nefsini arındıran kurtuluşa ermiştir.” (Şems suresi, 9. ayet)\n\nDiğer kavramlar: **mürşit** (yol gösteren rehber), **mürit** (yola giren), **seyr-i süluk** (manevi yolculuk), **zikir** (Allah'ı anmak), **zühd** (dünyaya gönül bağlamamak) ve **insan-ı kâmil** (olgun insan). Tasavvufi eğitimin verildiği yerlere **tekke**, **dergâh** ve **zaviye** denir."
    },
    {
      h: "Tarihî gelişim",
      body: "| Dönem | Özellik | Temsilciler |\n| --- | --- | --- |\n| Zühd dönemi (hicri ilk iki asır) | Dünyaya düşkün olmamak, sade yaşamak, ibadete yönelmek | Hasan-ı Basri; ilahi aşkı öne çıkaran Rabiatü'l-Adeviyye |\n| Tasavvuf dönemi (3-5. asırlar) | Tasavvufun kavram ve ilkelerinin oluşması | Cüneyd-i Bağdadi |\n| Tarikatlar dönemi (6. asırdan itibaren) | Bir mürşidin öğretisi etrafında kurumsal yolların oluşması | Abdülkadir Geylani (Kadirilik), Ahmed Yesevi (Yesevilik) |\n\n**Tarikat** “yol” demektir; bir mürşidin yöntemi etrafında şekillenen tasavvuf yoludur. Türk-İslam dünyasında Yesevilik, Kadirilik, Mevlevilik, Nakşibendilik, Bayramilik ve Bektaşilik yaygınlık kazanmıştır. **Mevlevilik**, Mevlana'nın düşünceleri etrafında oğlu Sultan Veled döneminde teşkilatlanmıştır."
    },
    {
      h: "Türk düşüncesinde tasavvuf",
      body: "Tasavvuf, Anadolu'nun ve Balkanların İslamlaşmasında büyük rol oynamıştır. Horasan erenleri ve dervişler kurdukları zaviyelerle hem İslam'ı anlatmış hem de yeni yerleşim yerlerinin oluşmasına katkı sağlamıştır.\n\n| Şahsiyet | Dönem ve yer | Eseri ve öne çıkan yönü |\n| --- | --- | --- |\n| Ahmed Yesevi | 12. yüzyıl, Türkistan | Divan-ı Hikmet; Türkçe hikmetlerle İslam'ı anlattı |\n| Mevlana Celaleddin Rumi | 13. yüzyıl, Konya | Mesnevi, Divan-ı Kebir; sevgi ve hoşgörü |\n| Hacı Bektaş Veli | 13. yüzyıl, Anadolu | Makalat; edep ve insan sevgisi |\n| Yunus Emre | 13-14. yüzyıllar, Anadolu | Divan, Risaletü'n-Nushiyye; sade Türkçeyle ilahi aşk |\n| Hacı Bayram Veli | 14-15. yüzyıllar, Ankara | Bayramiliğin kurucusu |\n\nBu önderler ortak bir dille insan sevgisini, alçakgönüllülüğü ve Allah'a samimi bağlılığı öğütlemiştir."
    },
    {
      h: "Alevilik-Bektaşilik",
      body: "Alevilik-Bektaşilik, İslam düşüncesi içinde **Hz. Ali** ve **Ehl-i Beyt** sevgisini merkeze alan, Türk kültürüyle yoğrulmuş tasavvufi bir yorumdur. Birbirine yakın bu iki gelenekten Bektaşilik daha çok tarikat yapısıyla, Alevilik ise ocak ve dede geleneğiyle şekillenmiştir. Hacı Bektaş Veli'nin öğretileri temel kaynaklardandır; Bektaşilik 16. yüzyıl başında Balım Sultan döneminde kurumsallaşmıştır. Bu yolda “Allah-Muhammed-Ali” sevgisi, On İki İmam'a bağlılık ve **“eline, diline, beline sahip ol”** öğüdüyle özetlenen edep anlayışı öne çıkar.\n\n- **Cem:** Dedenin yönetiminde kadın ve erkeklerin birlikte katıldığı, **on iki hizmetin** yerine getirildiği, deyişlerin bağlama eşliğinde okunduğu ve semahın döndüğü toplu ibadet. Yapıldığı yere **cemevi** denir.\n- **Dede:** Toplumu manevi olarak yönlendiren, soyunun Ehl-i Beyt'e dayandığına inanılan ocak mensubu rehber.\n- **Musahiplik:** İki ailenin birbirine ömür boyu kardeşlik ve dayanışma sözü vermesi.\n- **Düşkünlük:** Toplumun kurallarını çiğneyenin, hak sahibinin rızası alınıncaya kadar topluluktan uzaklaştırılması.\n- **Muharrem orucu:** Kerbela'da (680) şehit edilen Hz. Hüseyin ve yakınları anısına tutulan oruç; ardından **aşure** pişirilir.\n- **Dört kapı kırk makam:** Şeriat, tarikat, marifet ve hakikat kapılarından geçerek olgunlaşma.\n\nPir Sultan Abdal, Kaygusuz Abdal ve Şah Hatayi bu geleneğin önemli ozanlarındandır."
    }
  ],
  keyPoints: [
    "Tasavvuf, İslam'ın ahlak ve maneviyat boyutunu derinleştiren yorumdur; temel kavramları ihsan ve tezkiyedir.",
    "İhsan: Allah'ı görüyormuş gibi kulluk etmek (Cibril hadisi).",
    "Gelişim: zühd dönemi (Hasan-ı Basri), tasavvuf dönemi (Cüneyd-i Bağdadi), tarikatlar dönemi.",
    "Ahmed Yesevi: Divan-ı Hikmet; Mevlana: Mesnevi; Hacı Bektaş Veli: Makalat; Yunus Emre: Divan, Risaletü'n-Nushiyye.",
    "Alevilik-Bektaşilik, Hz. Ali ve Ehl-i Beyt sevgisini merkeze alan tasavvufi bir yorumdur.",
    "Cem, dedenin yönettiği, on iki hizmetin yapıldığı toplu ibadettir; cemevinde yapılır.",
    "Musahiplik iki ailenin kardeşlik bağı, düşkünlük ise kuralları çiğneyene uygulanan yaptırımdır.",
    "Muharrem orucu Kerbela (680) şehitleri anısına tutulur; ardından aşure pişirilir."
  ],
  pitfalls: [
    "Mevlevilerin semasını Alevi-Bektaşi geleneğindeki semahla karıştırmak.",
    "Makalat'ı Mevlana'ya, Divan-ı Hikmet'i Yunus Emre'ye vermek.",
    "Musahiplik ile düşkünlüğü karıştırmak: musahiplik kardeşlik bağı, düşkünlük yaptırımdır.",
    "Tasavvufu dünyadan tamamen el etek çekmek sanmak; amaç ahlaki olgunlaşmadır."
  ],
  examples: [
    {
      q: "Yunus Emre şöyle der: “Dövene elsiz gerek, sövene dilsiz gerek / Derviş gönülsüz gerek, sen derviş olamazsın.” Bu dizelerde tasavvufun hangi ahlaki ilkeleri öne çıkmaktadır? Alevi-Bektaşi geleneğindeki “eline, diline, beline sahip ol” öğüdüyle karşılaştır.",
      a: "1. **Elsiz** olmak, kendisine vurana karşılık vermemek; yani öfkeyi kontrol etmek ve şiddetten kaçınmaktır.\n\n2. **Dilsiz** olmak, kendisine söveni aynı dille karşılamamaktır; sabrı ve sözüne sahip olmayı anlatır.\n\n3. **Gönülsüz** olmak, kin tutmamak, benliği aşmak ve alçakgönüllü olmaktır.\n\n4. Alevi-Bektaşi öğüdündeki **eline** ve **diline** sahip olmak, Yunus'un dizeleriyle aynı yöndedir. İki ifade de tasavvufun ortak hedefini gösterir: nefsini terbiye etmiş, edepli ve olgun insan (insan-ı kâmil)."
    }
  ],
  quiz: [
    {
      q: "Bir öğrenci, kimsenin görmediği bir ortamda bile sınav kurallarına uyuyor ve “Beni kimse görmese de Allah görüyor.” diyor. Öğrencinin bu tutumu tasavvufun temel kavramlarından en çok hangisiyle ilişkilidir?",
      choices: ["Zühd", "Tevbe", "Seyr-i süluk", "Musahiplik", "İhsan"],
      answer: 4,
      why: "İhsan, Cibril hadisinde “Allah'ı görüyormuş gibi kulluk etmen; sen O'nu görmesen de O seni görür.” diye tanımlanır. Öğrencinin Allah'ın her an gördüğü bilinciyle davranması ihsandır."
    },
    {
      q: "Alevi-Bektaşi geleneğinde iki ailenin ömür boyu birbirine kardeşlik, dayanışma ve sorumluluk sözü vermesine ne ad verilir?",
      choices: ["Düşkünlük", "Musahiplik", "Semah", "Rızalık", "Dedelik"],
      answer: 1,
      why: "İki ailenin ömür boyu kardeşlik bağı kurmasına musahiplik denir. Düşkünlük kuralları çiğneyene uygulanan yaptırım, semah ise cemde yapılan ritüeldir."
    },
    {
      q: "Aşağıdaki şahsiyet–eser eşleştirmelerinden hangisi doğrudur?",
      choices: ["Ahmed Yesevi – Mesnevi", "Mevlana – Makalat", "Hacı Bektaş Veli – Makalat", "Yunus Emre – Divan-ı Hikmet", "Abdülkadir Geylani – Divan-ı Kebir"],
      answer: 2,
      why: "Makalat, Hacı Bektaş Veli'nin eseridir. Mesnevi ve Divan-ı Kebir Mevlana'nın, Divan-ı Hikmet Ahmed Yesevi'nin eseridir."
    },
    {
      q: "“Dedenin yönettiği, kadın ve erkeklerin birlikte katıldığı, on iki hizmetin yerine getirildiği, deyişlerin bağlama eşliğinde okunduğu ve semahın döndüğü toplu ibadet.”\n\nBu tanım aşağıdakilerden hangisine aittir?",
      choices: ["Mukabele", "Hatim", "Teravih", "Cem", "Sema"],
      answer: 3,
      why: "Tanımdaki dede, on iki hizmet, deyiş ve semah unsurları Alevi-Bektaşi geleneğindeki cemi gösterir. Sema ise Mevlevilere özgü bir ayindir."
    },
    {
      q: "Hicri ilk iki asırda görülen; dünyaya gönül bağlamamayı, sade yaşamayı ve ibadete yönelmeyi esas alan, Hasan-ı Basri'nin önde gelen temsilcileri arasında sayıldığı dönem aşağıdakilerden hangisidir?",
      choices: ["Zühd dönemi", "Tarikatlar dönemi", "Tasavvuf dönemi", "Tercüme dönemi", "Kelam dönemi"],
      answer: 0,
      why: "Tasavvufun ilk evresi olan zühd döneminde dünyaya düşkün olmamak ve sade yaşamak öne çıkar; Hasan-ı Basri bu dönemin önde gelen isimlerindendir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Tasavvuf ve Alevilik-Bektaşilik",
      subtitle: "Gönül eksenli yorumlar",
      say: "Merhaba! Bu derste tasavvufun ne olduğunu, nasıl geliştiğini ve Türk düşüncesindeki büyük temsilcilerini öğreneceğiz. Ardından Alevilik-Bektaşilikteki cem, musahiplik ve düşkünlük gibi temel kavramları ele alacağız."
    },
    {
      type: "bullets",
      title: "Tasavvufun temeli",
      items: ["İhsan: Allah'ı görüyormuş gibi kulluk", "Tezkiye: nefsi arındırmak", "Mürşit rehber, mürit yolcu", "Amaç: olgun insan, insan-ı kâmil"],
      say: "Tasavvuf, İslam'ın ahlak ve maneviyat boyutunu derinleştirir. Temelinde ihsan vardır, yani Allah'ı görüyormuş gibi kulluk etmek. Nefsi arındırmaya tezkiye denir. Yol gösteren rehbere mürşit, yola girene mürit denir."
    },
    {
      type: "timeline",
      title: "Tarihî gelişim",
      items: [
        { t: "İlk iki asır", d: "Zühd dönemi: Hasan-ı Basri" },
        { t: "3-5. asırlar", d: "Tasavvuf dönemi: Cüneyd-i Bağdadi" },
        { t: "6. asırdan itibaren", d: "Tarikatlar dönemi: Kadirilik, Yesevilik" }
      ],
      say: "Hicri ilk iki asır zühd dönemidir; sade yaşamak ve dünyaya gönül bağlamamak öne çıkar. Sonra tasavvufun kavramları oluşur. Altıncı asırdan itibaren ise bir mürşidin yolu etrafında şekillenen tarikatlar ortaya çıkar."
    },
    {
      type: "bullets",
      title: "Türk tasavvuf önderleri",
      items: ["Ahmed Yesevi: Divan-ı Hikmet", "Mevlana: Mesnevi", "Hacı Bektaş Veli: Makalat", "Yunus Emre: Divan, Risaletü'n-Nushiyye"],
      say: "Ahmed Yesevi, Divan-ı Hikmet'teki Türkçe hikmetleriyle İslam'ı anlattı. Mevlana Mesnevi'yi, Hacı Bektaş Veli Makalat'ı yazdı. Yunus Emre ise sade Türkçesiyle ilahi aşkı dile getirdi. Bu eşleştirmeler sınavda sık sorulur."
    },
    {
      type: "bullets",
      title: "Alevilik-Bektaşilik",
      items: ["Hz. Ali ve Ehl-i Beyt sevgisi", "Eline, diline, beline sahip ol", "Dört kapı kırk makam", "Ozanlar: Pir Sultan Abdal, Kaygusuz Abdal"],
      say: "Alevilik-Bektaşilik, Hazreti Ali ve Ehl-i Beyt sevgisini merkeze alan tasavvufi bir yorumdur. Eline, diline, beline sahip ol öğüdü bu yolun edep anlayışını özetler. Olgunlaşma, dört kapı ve kırk makamdan geçmek olarak anlatılır."
    },
    {
      type: "compare",
      title: "Temel kavramlar",
      left: { label: "Cem ve dede", items: ["Cemevinde toplu ibadet", "On iki hizmet, deyiş, semah", "Dede yönetir"] },
      right: { label: "Musahiplik ve düşkünlük", items: ["Musahiplik: iki ailenin kardeşliği", "Düşkünlük: kural ihlaline yaptırım", "Muharrem orucu ve aşure"] },
      say: "Cem, dedenin yönettiği, kadın ve erkeklerin birlikte katıldığı toplu ibadettir. Musahiplik, iki ailenin ömür boyu kardeşlik sözüdür. Düşkünlük ise kuralları çiğneyenin topluluktan uzaklaştırılmasıdır. Muharrem orucunun ardından da aşure pişirilir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["İhsan ve tezkiye tasavvufun temeli", "Zühd, tasavvuf, tarikatlar dönemi", "Yesevi, Mevlana, Hacı Bektaş, Yunus", "Cem, musahiplik, düşkünlük"],
      say: "Özetleyelim: Tasavvuf ihsan ve tezkiye üzerine kuruludur ve zühd, tasavvuf, tarikatlar dönemlerinden geçmiştir. Türk tasavvuf önderlerini eserleriyle eşleştirebilmelisin. Alevilik-Bektaşilikte cem, musahiplik ve düşkünlük temel kavramlardır. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "din-u7",
  id: "din-islam-medeniyeti-turkler",
  title: "İslam Medeniyeti ve Türklerin Katkıları",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "İslam medeniyetinin bilim, eğitim, sanat ve kültür alanlarındaki katkılarını; bu medeniyeti taşıyan kurumları ve Türklerin İslam medeniyetine yaptığı katkıları örneklerle öğreneceksin.",
  goals: [
    "İslam'ın ilme verdiği değeri ayetlerle ilişkilendirir.",
    "İslam medeniyetindeki eğitim, bilim ve sosyal kurumları işlevlerine göre sınıflandırır.",
    "Müslüman bilginleri çalışma alanları ve eserleriyle eşleştirir.",
    "Türklerin İslam medeniyetine katkılarını devletler ve kurumlar üzerinden değerlendirir."
  ],
  sections: [
    {
      h: "Medeniyet ve ilme verilen değer",
      body: "Medeniyet kelimesi “şehir” anlamındaki **medine** kökünden gelir; bir toplumun maddi ve manevi alanlarda ulaştığı gelişmişlik düzeyini ifade eder.\n\nİslam medeniyetinin temelinde bilgiye verilen değer vardır. İlk vahiy “Oku!” emriyle başlar (Alak suresi, 1. ayet). Kur'an “...Hiç bilenlerle bilmeyenler bir olur mu?...” (Zümer suresi, 9. ayet) diye sorar ve “...Rabbim, ilmimi artır!” (Taha suresi, 114. ayet) duasını öğretir. Kur'an'ın evreni düşünmeye çağırması astronomi, matematik ve tıp gibi alanlardaki çalışmaları teşvik etmiştir. Müslümanlar Yunan, Hint ve İran birikimini tercüme edip geliştirmiş; bu birikim daha sonra Endülüs ve Sicilya üzerinden Avrupa'ya da aktarılmıştır."
    },
    {
      h: "Medeniyeti taşıyan kurumlar",
      body: "| Kurum | İşlevi ve örneği |\n| --- | --- |\n| Mescit ve Suffe | Hz. Peygamber döneminde ibadet ve eğitimin ilk merkezleri |\n| Beytü'l-Hikme | Abbasiler döneminde Bağdat'ta, özellikle Me'mun zamanında gelişen tercüme ve araştırma merkezi |\n| Medrese | Yükseköğretim kurumu; Büyük Selçuklu veziri Nizamülmülk'ün kurduğu Nizamiye medreseleri (Bağdat, 1067) |\n| Darüşşifa | Hastane ve tıp eğitimi yeri; Kayseri'deki Gevher Nesibe Darüşşifası (1206) |\n| Rasathane | Gözlemevi; Semerkant'ta Uluğ Bey, İstanbul'da Takiyüddin rasathaneleri |\n| Vakıf | Bir malın gelirini kalıcı olarak hayra ayırmak; çeşme, imaret, kütüphane, kervansaray |\n\n**Vakıf**, faydası sürekli olan iyilik anlamındaki **sadaka-i cariye** anlayışından doğmuştur. Eğitimden sağlığa, yolcuların barınmasından hayvanların korunmasına kadar pek çok ihtiyaç vakıflarla karşılanmıştır. **Külliye** ise cami çevresinde medrese, imaret, darüşşifa ve hamam gibi yapıların bir arada bulunduğu yapı topluluğudur."
    },
    {
      h: "Bilim ve düşünce",
      body: "- **Harezmi:** Cebirin kurucularındandır; “algoritma” kelimesi onun adından gelir.\n- **Farabi:** Felsefe ve mantıktaki çalışmalarıyla Aristo'dan sonra “ikinci öğretmen” (**Muallim-i Sani**) olarak anılmıştır.\n- **İbn Sina:** el-Kanun fi't-Tıb adlı eseri Avrupa'da yüzyıllarca tıp ders kitabı olarak okutulmuştur.\n- **Biruni:** Astronomi, matematik ve coğrafyada çalışmış; Dünya'nın çevresini hesaplamaya yönelik ölçümler yapmıştır.\n- **İbn Heysem:** Optik alanındaki deneysel çalışmalarıyla tanınır.\n- **Uluğ Bey ve Ali Kuşçu:** Semerkant'ta astronomi çalışmaları yapmışlardır; Ali Kuşçu daha sonra İstanbul'a gelmiştir.\n- **Piri Reis:** Kitab-ı Bahriye adlı denizcilik eseri ve dünya haritasıyla bilinir.\n\n> Dikkat: Bu bilginlerin çoğu birden fazla alanda çalışmıştır. Sorularda genellikle bilginin en bilinen eseri ya da alanı sorulur."
    },
    {
      h: "Sanat ve kültür",
      body: "İslam medeniyetinde sanat, tevhid inancının etkisiyle soyut ve estetik bir anlatıma yönelmiştir. **Hat** (güzel yazı), **tezhip** (süsleme), **ebru**, **minyatür** ve **çini** öne çıkan sanatlardır. Hz. Peygamber'in dış görünüşünü ve ahlakını anlatan **hilye** levhaları hat sanatının sevilen örneklerindendir.\n\nMimaride cami, medrese, köprü ve kervansaraylar yükselmiştir. **Mimar Sinan**, Şehzade Camii'ni “çıraklık”, Süleymaniye Camii'ni “kalfalık”, Edirne'deki Selimiye Camii'ni “ustalık” eseri olarak nitelemiştir.\n\nEdebiyatta Allah'ın birliğini anlatan **tevhid**, Allah'a yakarış olan **münacat**, Hz. Peygamber'i öven **na't** ve onun doğumunu anlatan **mevlid** türleri gelişmiştir. Süleyman Çelebi'nin Vesiletü'n-Necat adlı eseri Türk toplumunda “Mevlid” adıyla bilinir."
    },
    {
      h: "Türklerin katkıları",
      body: "Türkler, Talas Savaşı'ndan (751) sonra İslam'la daha yakından tanışmış; 10. yüzyılda **Karahanlılar** ilk Müslüman Türk devletlerinden biri olmuştur.\n\n- **Dil ve edebiyat:** Yusuf Has Hacib'in Kutadgu Bilig'i ve Kaşgarlı Mahmud'un Türkçeyi Araplara öğretmek amacıyla yazdığı Divanu Lugati't-Türk.\n- **Düşünce:** Maturidi, Farabi ve Ahmed Yesevi gibi Türkistan'da yetişmiş düşünürler.\n- **Kurumlar:** Selçuklu medreseleri ve darüşşifaları, Osmanlı külliyeleri ve vakıfları.\n- **Koruyuculuk:** Selçuklular Haçlılara, Memlükler Moğollara karşı İslam dünyasını savunmuştur.\n\n**Gönül coğrafyası**, Balkanlardan Orta Asya'ya ve Afrika'ya kadar ortak tarih, inanç ve kültürü paylaştığımız bölgeleri ifade eder. Bu bağlar bugün TİKA, Yunus Emre Enstitüsü ve Türkiye Diyanet Vakfı gibi kurumların çalışmalarıyla sürdürülmektedir.\n\n> TYT'de nasıl sorulur? Bir bilgin ya da kurum tanıtılır ve hangisi olduğu sorulur; ya da kısa bir metinden İslam medeniyetinin hangi özelliğinin öne çıktığı istenir."
    }
  ],
  keyPoints: [
    "İslam medeniyetinin temelinde ilme verilen değer vardır: “Oku!” (Alak suresi, 1. ayet), “Hiç bilenlerle bilmeyenler bir olur mu?” (Zümer suresi, 9. ayet).",
    "Beytü'l-Hikme: Abbasiler, Bağdat, tercüme merkezi. Nizamiye: Nizamülmülk, Bağdat, 1067.",
    "Gevher Nesibe Darüşşifası (Kayseri, 1206) Anadolu Selçuklu döneminin darüşşifasıdır.",
    "Vakıf sadaka-i cariye anlayışından doğar; külliye, cami çevresindeki yapı topluluğudur.",
    "Harezmi: cebir; Farabi: Muallim-i Sani; İbn Sina: el-Kanun fi't-Tıb; Biruni: astronomi ve coğrafya; İbn Heysem: optik.",
    "Mimar Sinan: Şehzade çıraklık, Süleymaniye kalfalık, Selimiye ustalık eseri.",
    "Kutadgu Bilig (Yusuf Has Hacib) ve Divanu Lugati't-Türk (Kaşgarlı Mahmud) Karahanlılar döneminin eserleridir."
  ],
  pitfalls: [
    "Beytü'l-Hikme ile Nizamiye medreselerini karıştırmak: ilki Abbasi tercüme merkezi, ikincisi Selçuklu medresesidir.",
    "Selimiye'yi Mimar Sinan'ın kalfalık eseri sanmak; kalfalık eseri Süleymaniye'dir.",
    "Kutadgu Bilig ile Divanu Lugati't-Türk'ü karıştırmak: Türkçeyi Araplara öğretmek için yazılan eser Divanu Lugati't-Türk'tür.",
    "İslam medeniyetini yalnızca dinî ilimlerle sınırlı sanmak."
  ],
  examples: [
    {
      q: "Bir hayırsever 16. yüzyılda bir cami yaptırıyor; çevresine medrese, imaret (aşevi), darüşşifa ve çeşme ekleyip bunların giderleri için dükkânlarının gelirini vakfediyor. Bu yapılar o öldükten sonra da yüzyıllarca hizmet veriyor. Bu örneği İslam medeniyetinin kurumları açısından değerlendir.",
      a: "1. Cami çevresinde eğitim, sağlık ve sosyal yardım yapılarının bir arada bulunması bir **külliye** örneğidir.\n\n2. Giderlerin dükkân gelirleriyle karşılanması **vakıf** sistemini gösterir; mal sahibi gelirini kalıcı olarak hayra ayırmıştır.\n\n3. Hizmetin, sahibinin ölümünden sonra da sürmesi **sadaka-i cariye** anlayışının sonucudur.\n\nSonuç: İslam medeniyetinde ibadet, eğitim, sağlık ve sosyal dayanışma birbirinden ayrı düşünülmemiş; vakıflar bu bütünlüğü kalıcı hâle getirmiştir."
    }
  ],
  quiz: [
    {
      q: "Tıp alanında yazdığı el-Kanun fi't-Tıb adlı eser Avrupa'da yüzyıllarca ders kitabı olarak okutulan bilgin aşağıdakilerden hangisidir?",
      choices: ["Harezmi", "Biruni", "İbn Sina", "Farabi", "Uluğ Bey"],
      answer: 2,
      why: "el-Kanun fi't-Tıb İbn Sina'nın eseridir. Harezmi cebir, Biruni astronomi ve coğrafya, Farabi felsefe, Uluğ Bey astronomi alanında öne çıkar."
    },
    {
      q: "Abbasiler döneminde Bağdat'ta kurulan bir kurumda Yunanca, Süryanice, Farsça ve Sanskritçe eserler Arapçaya çevrilmiş; çevirmenler, matematikçiler ve astronomlar burada birlikte çalışmıştır. Bu kurum aşağıdakilerden hangisidir?",
      choices: ["Nizamiye Medresesi", "Suffe", "Gevher Nesibe Darüşşifası", "Semerkant Rasathanesi", "Beytü'l-Hikme"],
      answer: 4,
      why: "Abbasi döneminde Bağdat'ta tercüme ve araştırma merkezi olarak gelişen kurum Beytü'l-Hikme'dir. Nizamiye Selçuklu medresesi, Gevher Nesibe Kayseri'de bir darüşşifa, Semerkant Rasathanesi ise Uluğ Bey'in gözlemevidir."
    },
    {
      q: "Osmanlı döneminde yaşayan Fatma Hatun, köyünden geçen yolculara su sağlamak için bir çeşme yaptırıyor ve bakımının sürmesi için bir tarlasının gelirini bu çeşmeye ayırıyor. Çeşme, Fatma Hatun öldükten sonra da yüzyıllarca kullanılıyor. Bu uygulama aşağıdakilerden hangisiyle doğrudan ilişkilidir?",
      choices: ["Vakıf", "Öşür", "Fitre", "Kurban", "Fidye"],
      answer: 0,
      why: "Bir malın gelirini kalıcı olarak hayra ayırmak vakıftır ve sadaka-i cariye anlayışına dayanır. Öşür toprak ürünlerinin zekâtı, fitre bayram öncesi verilen sadaka, fidye ise tutulamayan oruç için verilen bedeldir."
    },
    {
      q: "Karahanlılar döneminde yazılan bir eserin yazarı, eserini Türkçenin Arapça kadar zengin bir dil olduğunu göstermek ve Araplara Türkçeyi öğretmek amacıyla hazırladığını belirtir. Bu eser aşağıdakilerden hangisidir?",
      choices: ["Kutadgu Bilig", "Divanu Lugati't-Türk", "Atabetü'l-Hakayık", "Divan-ı Hikmet", "Mesnevi"],
      answer: 1,
      why: "Kaşgarlı Mahmud, Divanu Lugati't-Türk'ü Türkçeyi Araplara öğretmek ve Türkçenin zenginliğini göstermek için yazmıştır. Kutadgu Bilig ise Yusuf Has Hacib'in devlet yönetimi ve ahlak üzerine yazdığı eserdir."
    },
    {
      q: "Mimar Sinan'ın kendi eserleri için yaptığı değerlendirmeye göre “ustalık eserim” dediği yapı aşağıdakilerden hangisidir?",
      choices: ["Şehzade Camii", "Süleymaniye Camii", "Sultanahmet Camii", "Selimiye Camii", "Bursa Ulu Camii"],
      answer: 3,
      why: "Mimar Sinan Şehzade'yi çıraklık, Süleymaniye'yi kalfalık, Edirne'deki Selimiye'yi ustalık eseri olarak niteler. Sultanahmet Camii onun öğrencisi Sedefkâr Mehmed Ağa'nın eseridir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "İslam Medeniyeti",
      subtitle: "Bilim, sanat ve Türklerin katkıları",
      say: "Merhaba! Bu derste İslam medeniyetinin bilime, eğitime ve sanata katkılarını, bu medeniyeti taşıyan kurumları ve Türklerin bu medeniyete kattıklarını öğreneceğiz. Bilgin ve eser eşleştirmelerine özellikle dikkat edeceğiz."
    },
    {
      type: "bullets",
      title: "İlme verilen değer",
      items: ["İlk emir: Oku! (Alak suresi, 1. ayet)", "Bilenlerle bilmeyenler bir olur mu?", "Rabbim, ilmimi artır!", "Tercümeyle birikimin aktarılması"],
      say: "İslam medeniyetinin temelinde bilgiye verilen değer vardır. İlk vahiy oku emriyle başlar. Kur'an bilenlerle bilmeyenlerin bir olmadığını söyler ve ilmin artması için dua etmeyi öğretir. Müslümanlar eski medeniyetlerin birikimini tercüme edip geliştirmiştir."
    },
    {
      type: "bullets",
      title: "Medeniyetin kurumları",
      items: ["Beytü'l-Hikme: Bağdat, tercüme merkezi", "Nizamiye: Selçuklu medresesi, 1067", "Darüşşifa: hastane ve tıp okulu", "Rasathane: Semerkant, İstanbul", "Vakıf ve külliye"],
      say: "Abbasiler döneminde Bağdat'taki Beytü'l-Hikme bir tercüme ve araştırma merkeziydi. Selçuklu veziri Nizamülmülk, Nizamiye medreselerini kurdu. Darüşşifalar hem hastane hem de tıp okuluydu. Vakıflar ise bütün bu hizmetlerin kalıcı olmasını sağladı."
    },
    {
      type: "bullets",
      title: "Bilginler ve alanları",
      items: ["Harezmi: cebir", "Farabi: Muallim-i Sani", "İbn Sina: el-Kanun fi't-Tıb", "Biruni: astronomi ve coğrafya", "İbn Heysem: optik"],
      say: "Harezmi cebirin kurucularındandır ve algoritma kelimesi onun adından gelir. Farabi ikinci öğretmen olarak anılır. İbn Sina'nın tıp kitabı Avrupa'da yüzyıllarca okutuldu. Biruni astronomi ve coğrafyada, İbn Heysem ise optikte öne çıktı."
    },
    {
      type: "timeline",
      title: "Mimar Sinan'ın üç eseri",
      items: [
        { t: "Çıraklık", d: "Şehzade Camii" },
        { t: "Kalfalık", d: "Süleymaniye Camii" },
        { t: "Ustalık", d: "Selimiye Camii, Edirne" }
      ],
      say: "Mimar Sinan kendi gelişimini üç eserle anlatır. Şehzade Camii'ni çıraklık, Süleymaniye Camii'ni kalfalık, Edirne'deki Selimiye Camii'ni ise ustalık eseri olarak niteler. Bu sıralama sınavlarda sık karşına çıkar."
    },
    {
      type: "bullets",
      title: "Türklerin katkıları",
      items: ["Karahanlılar: Kutadgu Bilig, Divanu Lugati't-Türk", "Selçuklular: medrese ve darüşşifalar", "Osmanlılar: külliye ve vakıflar", "Maturidi, Farabi, Ahmed Yesevi"],
      say: "Türkler, Karahanlılardan itibaren İslam medeniyetine güçlü katkılar yaptı. Kutadgu Bilig ve Divanu Lugati't-Türk bu dönemin eserleridir. Selçuklular medrese ve darüşşifalar, Osmanlılar ise külliyeler ve vakıflar kurdu. Maturidi ve Farabi gibi düşünürler de Türkistan'da yetişmiştir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["İlim, medeniyetin temelidir", "Beytü'l-Hikme tercüme, Nizamiye medrese", "Vakıf: sadaka-i cariye", "Selimiye: Sinan'ın ustalık eseri"],
      say: "Özetleyelim: İslam medeniyeti ilme verilen değer üzerine kuruldu. Beytü'l-Hikme tercüme merkezi, Nizamiye ise medreseydi. Vakıflar sadaka-i cariye anlayışından doğdu. Selimiye de Mimar Sinan'ın ustalık eseridir. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "din-u8",
  id: "din-ve-hayat-aile-cevre-genclik",
  title: "Din ve Hayat: Aile, Çevre ve Gençlik",
  minutes: 45,
  level: 1,
  freq: 2,
  summary: "İslam'ın aileye, çevreye ve gençliğe bakışını; aile içi hak ve sorumlulukları, insanın doğaya karşı emanet bilincini, teknolojiyi sorumlulukla kullanmayı ve Kur'an'daki genç örneklerini öğreneceksin.",
  goals: [
    "Ailenin önemini ve aile bireylerinin hak ve sorumluluklarını ayetlerle açıklar.",
    "İnsanın çevreye karşı sorumluluğunu halife, emanet ve mizan kavramlarıyla ilişkilendirir.",
    "Teknoloji kullanımını mahremiyet, israf ve kul hakkı açısından değerlendirir.",
    "Kur'an'daki genç örneklerinden hareketle gençliğin değerini yorumlar."
  ],
  sections: [
    {
      h: "Din ve aile",
      body: "Aile, toplumun temel taşıdır. İslam'da aile, kadın ile erkeğin karşılıklı rızasıyla ve şahitler huzurunda yapılan **nikâh** akdiyle kurulur. Kur'an eşler arasındaki ilişkinin temelini şöyle anlatır: “Kendileriyle huzura kavuşasınız diye size kendi türünüzden eşler yaratması ve aranızda bir sevgi ve merhamet var etmesi de O'nun varlığının delillerindendir...” (Rum suresi, 21. ayet) Eşler birbirini tamamlar: “...Onlar sizin için birer elbise, siz de onlar için birer elbisesiniz...” (Bakara suresi, 187. ayet)\n\nAile bireylerinin hak ve sorumlulukları karşılıklıdır:\n\n- **Anne babaya iyilik:** “Rabbin, kendisinden başkasına kulluk etmemenizi ve anne babaya iyi davranmanızı kesin olarak emretti. Onlardan biri ya da ikisi senin yanında yaşlanırsa onlara ‘öf’ bile deme, onları azarlama; onlara güzel söz söyle.” (İsra suresi, 23. ayet)\n- **Çocukların hakları:** Sevgi, bakım, güzel bir isim, eğitim ve kardeşler arasında adil davranış.\n- **Akrabalık bağı (sıla-i rahim):** Akrabaları ziyaret etmek ve onlarla ilgilenmek.\n\nAilede istişare, saygı ve sorumluluk paylaşımı esastır; şiddet ve ihmal dinin özüne aykırıdır."
    },
    {
      h: "Din ve çevre",
      body: "İslam'a göre evren Allah'ın yarattığı bir düzendir ve insan bu düzende **halife**, yani yeryüzünün sorumlu yöneticisi olarak yaratılmıştır (Bakara suresi, 30. ayet). Doğa insana mülk olarak değil, **emanet** olarak verilmiştir.\n\n- **Mizan (denge):** “Göğü yükseltti ve mizanı (dengeyi) koydu. Sakın dengede haddi aşmayın.” (Rahman suresi, 7-8. ayetler)\n- **Fesat:** “İnsanların kendi elleriyle yaptıkları yüzünden karada ve denizde düzen bozuldu...” (Rum suresi, 41. ayet) Hava, su ve toprak kirliliği bu ayetin günümüzdeki karşılıkları arasında düşünülebilir.\n- **İsraf yasağı:** Hz. Peygamber, akan bir nehrin kenarında abdest alınsa bile suyun israf edilmemesini öğütlemiştir (İbn Mace).\n- **Ağaç dikmek:** “Kıyamet kopacağı sırada birinizin elinde bir fidan varsa, onu dikebiliyorsa diksin.” (Ahmed b. Hanbel)\n- **Canlılara şefkat:** Bir kediyi aç bırakarak ölümüne sebep olan kadının cezalandırıldığını anlatan hadis (Buhari), hayvan haklarının önemini gösterir."
    },
    {
      h: "Din ve teknoloji",
      body: "Teknoloji, doğru kullanıldığında bilgiye ulaşmayı, iletişimi ve iyiliği kolaylaştıran bir nimettir. Ancak kullanımında da ahlaki sorumluluk vardır:\n\n- **Mahremiyet:** Başkalarının fotoğrafını, sesini ya da bilgisini izinsiz paylaşmak kul hakkı ihlalidir: “...Birbirinizin kusurlarını araştırmayın, birbirinizin gıybetini yapmayın...” (Hucurat suresi, 12. ayet)\n- **Doğruluk:** Doğruluğu araştırılmamış haber yayılmamalıdır (Hucurat suresi, 6. ayet).\n- **Alay ve zorbalık:** “...Bir topluluk diğer bir toplulukla alay etmesin...” (Hucurat suresi, 11. ayet) Siber zorbalık da bu yasağın kapsamındadır.\n- **Ölçülülük:** Ekran bağımlılığı zamanın ve sağlığın israfıdır; cihazları gereksiz yere yenilemek ve enerjiyi boşa harcamak da israftır."
    },
    {
      h: "Din ve gençlik",
      body: "Gençlik, enerjinin, merakın ve öğrenme gücünün en yüksek olduğu dönemdir. Hz. Peygamber şöyle buyurur: “Beş şey gelmeden önce beş şeyin kıymetini bil: ihtiyarlığından önce gençliğinin, hastalığından önce sağlığının, meşguliyetinden önce boş vaktinin, fakirliğinden önce zenginliğinin, ölümünden önce hayatının.” (Hâkim, Müstedrek) Kıyamet gününde Allah'ın gölgesinde gölgelenecek yedi kişiden biri de “Allah'a ibadet ederek yetişen genç”tir (Buhari, Müslim).\n\nKur'an'da gençler için örnek şahsiyetler:\n\n- **Hz. İbrahim:** Genç yaşta putperestliğe karşı tevhidi savundu (Enbiya suresi, 60. ayet).\n- **Ashab-ı Kehf:** “...Onlar, Rablerine iman etmiş gençlerdi...” (Kehf suresi, 13. ayet); baskıya rağmen inançlarını korudular.\n- **Hz. Yusuf:** İffetini ve dürüstlüğünü korudu, zor şartlarda sabretti.\n- **Hz. İsmail:** Babasıyla birlikte Allah'a teslimiyetin örneğini gösterdi.\n\n> TYT'de nasıl sorulur? Bir ayet ya da hadis verilir ve hangi değerin (aile sorumluluğu, çevre bilinci, zamanın değeri) vurgulandığı sorulur; ya da günlük bir durumdaki davranış bu değerlere göre değerlendirilir."
    }
  ],
  keyPoints: [
    "Aile nikâhla kurulur; eşler arasındaki ilişkinin temeli sevgi ve merhamettir (Rum suresi, 21. ayet).",
    "Anne babaya iyilik emredilir; yaşlandıklarında onlara “öf” bile denmez (İsra suresi, 23. ayet).",
    "İnsan yeryüzünde halifedir; doğa insana mülk değil, emanettir.",
    "Mizan: Evrendeki denge korunmalıdır (Rahman suresi, 7-8. ayetler).",
    "Karada ve denizde düzen insanın eliyle bozulur (Rum suresi, 41. ayet); akan suda bile israf yasaktır.",
    "Teknolojide mahremiyet, doğruluk ve kul hakkı gözetilir (Hucurat suresi, 6, 11 ve 12. ayetler).",
    "Gençlik değerlendirilmesi gereken bir nimettir; Hz. İbrahim, Ashab-ı Kehf, Hz. Yusuf ve Hz. İsmail gençlere örnektir."
  ],
  pitfalls: [
    "Halifeliği doğa üzerinde sınırsız sahiplik sanmak; halifelik emanet ve sorumluluktur.",
    "İsrafı yalnızca para harcamakla sınırlamak; su, enerji, zaman ve yiyecekte de israf olur.",
    "Başkasının fotoğrafını izinsiz paylaşmayı önemsiz görmek; bu, mahremiyet ihlali ve kul hakkıdır.",
    "Anne babaya iyiliği yalnızca maddi destekle sınırlamak; güzel söz, sabır ve saygı da bu emrin parçasıdır."
  ],
  examples: [
    {
      q: "Yaşlı babası aynı soruyu gün içinde birkaç kez soran Emre, sonunda sesini yükseltip “Bunu kaç kez söyledim!” diyor. Emre'nin tutumunu İsra suresinin 23. ayeti açısından değerlendir ve doğru davranışın ne olduğunu açıkla.",
      a: "1. Ayette, anne baba yaşlandığında onlara “öf” bile denmemesi, azarlanmamaları ve onlara güzel söz söylenmesi emredilir.\n\n2. Emre'nin sesini yükseltip sitem etmesi bu emre aykırıdır; yaşlılığın getirdiği unutkanlık sabır ve anlayış gerektirir.\n\n3. Doğru davranış, soruyu sabırla ve tatlı bir dille yeniden yanıtlamak, gerekirse bir not yazarak babasına yardımcı olmaktır.\n\nSonuç: Anne babaya iyilik yalnızca maddi destek değil; sabır, saygı ve güzel sözdür."
    }
  ],
  quiz: [
    {
      q: "“Kendileriyle huzura kavuşasınız diye size kendi türünüzden eşler yaratması ve aranızda bir sevgi ve merhamet var etmesi de O'nun varlığının delillerindendir...” (Rum suresi, 21. ayet)\n\nBu ayete göre aile hayatının temelinde aşağıdakilerden hangisi vardır?",
      choices: ["Ekonomik çıkar", "Sevgi ve merhamet", "Toplumsal statü", "Soy üstünlüğü", "Tek taraflı itaat"],
      answer: 1,
      why: "Ayet, eşler arasında sevgi ve merhamet var edildiğini ve evliliğin huzur kaynağı olduğunu bildirir. Diğer seçenekler ayette geçmez."
    },
    {
      q: "Hz. Peygamber, akan bir nehrin kenarında abdest alınsa bile suyun israf edilmemesini öğütlemiştir. Aşağıdaki davranışlardan hangisi bu öğüde en uygundur?",
      choices: ["Dişlerini fırçalarken musluğu kapatmak", "Bahçeyi öğle sıcağında saatlerce hortumla sulamak", "Bulaşık makinesini yarı boşken çalıştırmak", "Damlatan musluğun tamirini sürekli ertelemek", "Abdest alırken musluğu sonuna kadar açık bırakmak"],
      answer: 0,
      why: "Hadis, kaynak bol olsa bile suyu ölçülü kullanmayı öğütler. Dişleri fırçalarken musluğu kapatmak buna uygundur; diğer seçeneklerin hepsi suyun ya da enerjinin israfıdır."
    },
    {
      q: "Bir fabrika, atıklarını arıtmadan nehre bırakıyor; kısa süre sonra nehirde balık ölümleri başlıyor ve nehir suyuyla sulanan tarlalarda verim düşüyor. Bu durumu en doğrudan eleştiren ayet aşağıdakilerden hangisidir?",
      choices: ["“Ben cinleri ve insanları ancak bana kulluk etsinler diye yarattım.” (Zariyat suresi, 56. ayet)", "“Ey iman edenler! Oruç sizden öncekilere farz kılındığı gibi size de farz kılındı...” (Bakara suresi, 183. ayet)", "“...Onlar, Rablerine iman etmiş gençlerdi...” (Kehf suresi, 13. ayet)", "“İnsanların kendi elleriyle yaptıkları yüzünden karada ve denizde düzen bozuldu...” (Rum suresi, 41. ayet)", "“...Rabbim, ilmimi artır!” (Taha suresi, 114. ayet)"],
      answer: 3,
      why: "Rum suresinin 41. ayeti, doğadaki bozulmanın insanların yaptıkları yüzünden ortaya çıktığını bildirir. Fabrikanın nehri kirletmesi bunun açık bir örneğidir."
    },
    {
      q: "“Beş şey gelmeden önce beş şeyin kıymetini bil: ihtiyarlığından önce gençliğinin, hastalığından önce sağlığının, meşguliyetinden önce boş vaktinin, fakirliğinden önce zenginliğinin, ölümünden önce hayatının.” (Hâkim, Müstedrek)\n\nBu hadiste öncelikle vurgulanan düşünce aşağıdakilerden hangisidir?",
      choices: ["Zenginlik gençlikten daha değerlidir.", "Hastalık kaçınılmaz olduğu için sağlığa özen gösterilmez.", "Yaşlılıkta sorumluluklar sona erer.", "Boş vakit ancak çalışma hayatı bitince değerlidir.", "Sahip olunan imkânlar kaybedilmeden değerlendirilmelidir."],
      answer: 4,
      why: "Hadis gençlik, sağlık, boş vakit, zenginlik ve hayat gibi nimetlerin geçici olduğunu ve elden gitmeden değerlendirilmesi gerektiğini vurgular."
    },
    {
      q: "Bir öğrenci, sınıf arkadaşının izni olmadan çektiği komik bir fotoğrafını sosyal medyada paylaşıyor ve altına alaycı yorumlar yazıyor. Bu davranış öncelikle aşağıdaki ilkelerden hangisine aykırıdır?",
      choices: ["İsraftan kaçınma", "Çevreyi koruma", "Mahremiyete saygı ve başkalarıyla alay etmeme", "Akrabalık bağlarını gözetme", "Anne babaya iyilik"],
      answer: 2,
      why: "İzinsiz paylaşım mahremiyet ihlali ve kul hakkıdır; alaycı yorumlar ise “Bir topluluk diğer bir toplulukla alay etmesin” (Hucurat suresi, 11. ayet) uyarısına aykırıdır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Din ve Hayat",
      subtitle: "Aile, çevre, teknoloji ve gençlik",
      say: "Merhaba! Bu derste İslam'ın aileye, çevreye, teknolojiye ve gençliğe bakışını öğreneceğiz. Sınavda sık karşılaşılan ayet ve hadisleri günlük hayattan örneklerle ilişkilendireceğiz."
    },
    {
      type: "bullets",
      title: "Din ve aile",
      items: ["Aile nikâhla kurulur", "Temel: sevgi ve merhamet (Rum suresi, 21. ayet)", "Anne babaya “öf” bile deme", "Akrabalık bağı: sıla-i rahim"],
      say: "İslam'da aile nikâhla kurulur ve eşler arasındaki ilişkinin temeli sevgi ile merhamettir. Kur'an, yaşlanan anne babaya öf bile denmemesini emreder. Akrabaları ziyaret etmek ve onlarla ilgilenmek de önemli bir sorumluluktur."
    },
    {
      type: "bullets",
      title: "İnsan ve doğa",
      items: ["Halife: yeryüzünün sorumlu yöneticisi", "Doğa insana emanettir", "Mizan: dengeyi bozma", "Bozulma insanın eliyle olur"],
      say: "Kur'an'a göre insan yeryüzünde halifedir; doğa ona mülk olarak değil, emanet olarak verilmiştir. Rahman suresi evrendeki dengenin bozulmamasını ister. Rum suresi ise karada ve denizde bozulmanın insanların yaptıkları yüzünden olduğunu bildirir."
    },
    {
      type: "example",
      title: "Akan suda bile israf yok",
      q: "Nehir kenarında abdest alırken suyu bol bol kullanmak israf mı?",
      a: "Evet. Hz. Peygamber akan nehirde bile israfı yasaklamıştır.",
      say: "Hazreti Peygamber, akan bir nehrin kenarında abdest alınsa bile suyun israf edilmemesini öğütlemiştir. Demek ki israf, kaynağın bol olup olmamasına bağlı değildir. Dişlerini fırçalarken musluğu kapatmak da bu ilkenin günlük hayattaki karşılığıdır."
    },
    {
      type: "bullets",
      title: "Teknolojiyi sorumlu kullanmak",
      items: ["İzinsiz paylaşım mahremiyet ihlalidir", "Haberin doğruluğunu araştır", "Alay ve siber zorbalığa hayır", "Ekran süresinde ölçülü ol"],
      say: "Teknoloji bir nimettir ama kullanırken de sorumluyuz. Başkasının fotoğrafını izinsiz paylaşmak mahremiyet ihlali ve kul hakkıdır. Doğruluğu araştırılmamış haberi yaymamalı, kimseyle alay etmemeliyiz. Ekran başında geçen zamanda da ölçülü olmalıyız."
    },
    {
      type: "bullets",
      title: "Kur'an'da genç örnekleri",
      items: ["Hz. İbrahim: tevhidi savundu", "Ashab-ı Kehf: inancını korudu", "Hz. Yusuf: iffet ve sabır", "Hz. İsmail: teslimiyet"],
      say: "Kur'an gençlere örnek şahsiyetler sunar. Hazreti İbrahim genç yaşta tevhidi savundu. Ashab-ı Kehf baskıya rağmen inançlarını korudu. Hazreti Yusuf iffet ve sabrın, Hazreti İsmail de teslimiyetin örneğidir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Aile: sevgi, merhamet, sorumluluk", "Doğa emanettir, dengeyi koru", "Teknolojide mahremiyet ve doğruluk", "Gençlik değerlendirilecek bir nimet"],
      say: "Özetleyelim: Aile sevgi ve merhamet üzerine kurulur. Doğa insana emanettir ve dengesi korunmalıdır. Teknolojiyi mahremiyete ve doğruluğa özen göstererek kullanmalıyız. Gençlik ise kıymeti bilinmesi gereken bir nimettir. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "din-u9",
  id: "din-yasayan-dinler",
  title: "Yaşayan Dinler: Hinduizm, Budizm, Yahudilik ve Hristiyanlık",
  minutes: 50,
  level: 2,
  freq: 2,
  summary: "Dinlerin sınıflandırılmasını; Hinduizm, Budizm, Yahudilik ve Hristiyanlığın ortaya çıkışını, kutsal metinlerini, temel inançlarını, ibadet ve bayramlarını karşılaştırmalı olarak öğreneceksin.",
  goals: [
    "Dinleri kaynaklarına ve yayılma alanlarına göre sınıflandırır.",
    "Hinduizm ve Budizmin temel inançlarını karma, samsara, moksha ve nirvana kavramlarıyla açıklar.",
    "Yahudilik ve Hristiyanlığın kutsal metinlerini, inançlarını ve ibadetlerini karşılaştırır.",
    "Dinler arasındaki benzerlik ve farklılıkları saygılı ve nesnel bir bakışla yorumlar."
  ],
  sections: [
    {
      h: "Dinlerin sınıflandırılması",
      body: "Dinler farklı ölçütlere göre sınıflandırılır:\n\n- **Kaynağına göre:** Vahye dayanan dinler ve kaynağını vahiyden almayan dinler (Hinduizm, Budizm gibi). İslam'a göre Yahudilik ve Hristiyanlık da kökeni itibarıyla vahye dayanır.\n- **Yayılma alanına göre:** Bir millete ya da topluluğa özgü kalan **millî (etnik) dinler** (Hinduizm, Yahudilik) ve bütün insanlığa seslenen **evrensel dinler** (Budizm, Hristiyanlık, İslam).\n\nKur'an, Yahudi ve Hristiyanları **Ehl-i kitap** (kendilerine kitap verilenler) olarak anar ve onlarla ilişkide güzel üslubu öğütler: “İçlerinden zulmedenler hariç, Ehl-i kitapla ancak en güzel yoldan tartışın...” (Ankebut suresi, 46. ayet)\n\n> Dikkat: Bir dini incelerken onu kendi kaynakları ve mensuplarının tanımlarıyla tanımak, saygılı ve nesnel bir tutum gerektirir."
    },
    {
      h: "Hinduizm",
      body: "Hinduizm, Hindistan'da ortaya çıkmış, belirli bir kurucusu olmayan millî bir dindir. Kutsal metinlerinin en eskisi **Vedalar**dır; **Upanişadlar** ve Mahabharata destanının bir bölümü olan **Bhagavad Gita** da önemli metinlerdir.\n\n- **Brahman:** Evrenin özü olan mutlak gerçeklik. **Trimurti** anlayışında Brahma yaratıcı, Vişnu koruyucu, Şiva yok edici yönü temsil eder.\n- **Atman:** Bireysel ruh.\n- **Karma:** Her eylemin karşılığını belirleyen ahlaki yasa.\n- **Samsara:** Ruhun karmasına göre yeniden doğduğu doğum-ölüm döngüsü.\n- **Moksha:** Bu döngüden kurtuluş.\n- **Kast sistemi:** Toplumun Brahmanlar (din adamları), Kşatriyalar (yönetici ve savaşçılar), Vaişyalar (tüccar ve çiftçiler) ve Şudralar (hizmetliler) olarak katmanlara ayrılması.\n\nİnek kutsal sayılır; Ganj Nehri'nde arınmak amacıyla yıkanılır. Işık bayramı **Diwali** ve renk bayramı **Holi** önemli bayramlardır."
    },
    {
      h: "Budizm",
      body: "Budizm, MÖ 6-5. yüzyıllarda yaşadığı kabul edilen Hint prensi **Siddharta Gautama**'nın öğretilerine dayanır. Siddharta, aydınlanmaya ulaştıktan sonra **Buda** (aydınlanmış) olarak anılmıştır. Budizm kast sistemine karşı çıkmış ve zamanla evrensel bir din hâline gelmiştir. Kutsal metinleri **Tripitaka** (Üç Sepet) adıyla bilinir.\n\n- **Dört Yüce Gerçek:** Hayat acıdır; acının kaynağı arzu ve tutkudur; acı sona erdirilebilir; bunun yolu doğru görüş, doğru söz, doğru eylem ve doğru çaba gibi ilkelerden oluşan **Sekiz Dilimli Yol**'dur.\n- **Nirvana:** Arzuların sönmesiyle ulaşılan ve yeniden doğuş döngüsünün sona erdiği kurtuluş hâli.\n- Karma ve samsara düşüncesini Hinduizmle paylaşır; ancak yaratıcı bir tanrı inancı öğretinin merkezinde değildir.\n- **Üç Mücevher:** Buda, Dharma (öğreti) ve Sangha (rahipler topluluğu).\n\nBaşlıca kolları **Theravada** (Sri Lanka, Tayland, Myanmar), **Mahayana** (Çin, Japonya, Kore) ve Tibet'te yaygın olan **Vajrayana**dır."
    },
    {
      h: "Yahudilik",
      body: "Yahudilik, Hz. İbrahim'e uzanan ve Hz. Musa'ya verilen Tevrat'ı temel alan, İsrailoğullarına özgü millî bir dindir. Yahudi bir anneden doğan kişi Yahudi kabul edilir; din, başkalarını davet etmeye dayalı değildir.\n\n- **Kutsal metinler:** **Tanah** üç bölümdür: Tora (Tevrat), Neviim (Peygamberler) ve Ketuvim (Kutsal Yazılar). Sözlü geleneği ve yorumları içeren **Talmud** da büyük önem taşır.\n- **İnanç:** Tek Tanrı inancı, **On Emir**, İsrailoğullarının seçilmişliği ve gelecek bir **Mesih** beklentisi.\n- **İbadet:** Mabede **sinagog**, din adamına **haham** denir. Kutsal gün, cuma gün batımından cumartesi gün batımına kadar süren **Şabat**'tır.\n- **Bayramlar:** Mısır'dan çıkışı anan **Pesah** (Hamursuz), yılbaşı olan **Roş Aşana** ve tövbe ve oruç günü olan **Yom Kipur**.\n- **Koşer:** Dinen yenmesi uygun olan yiyecekler.\n\nGünümüzdeki başlıca mezhepleri Ortodoks, Muhafazakâr ve Reform Yahudiliğidir."
    },
    {
      h: "Hristiyanlık",
      body: "Hristiyanlık, Hz. İsa'nın Filistin'deki öğretilerine dayanan evrensel bir dindir; **Pavlus**'un faaliyetleriyle Yahudi olmayanlar arasında yayılmıştır.\n\n- **Kutsal kitap:** **Kitab-ı Mukaddes**; Eski Ahit ve Yeni Ahit'ten oluşur. Yeni Ahit'te dört İncil (Matta, Markos, Luka, Yuhanna), Resullerin İşleri, mektuplar ve Vahiy kitabı bulunur.\n- **İnanç:** **Teslis** (Baba, Oğul, Kutsal Ruh), ilk günah ve Hz. İsa'nın çarmıhtaki ölümüyle kurtuluş inancı. Teslis öğretisi 325 İznik ve 381 İstanbul konsilleriyle resmîleşmiştir.\n- **İbadet:** Kutsal gün **pazar**, mabet **kilise**dir. **Vaftiz** ve ekmek-şarap ayini **Evharistiya** temel ayinlerdir.\n- **Bayramlar:** Hz. İsa'nın doğumunu kutlayan **Noel** ve dirilişini kutlayan **Paskalya**.\n- **Mezhepler:** 1054'te Doğu (Ortodoks) ve Batı (Katolik) kiliseleri ayrıldı; 1517'de Luther'in başlattığı reform hareketiyle **Protestanlık** doğdu. Katolik Kilisesi'nin başında **Papa** bulunur.\n\n> Dikkat: İslam'da Hz. İsa, Allah'ın kulu ve peygamberidir; Teslis kabul edilmez (Nisa suresi, 171. ayet)."
    }
  ],
  keyPoints: [
    "Millî (etnik) dinler: Hinduizm, Yahudilik. Evrensel dinler: Budizm, Hristiyanlık, İslam.",
    "Hinduizm: kurucusu yok; Vedalar, Upanişadlar, Bhagavad Gita; Trimurti, karma, samsara, moksha, kast sistemi.",
    "Budizm: Siddharta Gautama (Buda); Tripitaka; Dört Yüce Gerçek, Sekiz Dilimli Yol, nirvana; kast sistemine karşı.",
    "Yahudilik: Tanah (Tora, Neviim, Ketuvim) ve Talmud; Şabat cumartesi; sinagog, haham; Pesah, Yom Kipur; koşer.",
    "Hristiyanlık: Kitab-ı Mukaddes (Eski ve Yeni Ahit); Teslis; pazar, kilise; Noel, Paskalya.",
    "Hristiyan mezhepleri: 1054'te Ortodoks-Katolik ayrılığı, 1517'de Protestanlığın doğuşu.",
    "Kur'an, Yahudi ve Hristiyanları Ehl-i kitap olarak anar; İslam'da Hz. İsa peygamberdir, Teslis kabul edilmez."
  ],
  pitfalls: [
    "Moksha (Hinduizm) ile nirvanayı (Budizm) karıştırmak.",
    "Budizmi millî din sanmak; Budizm kast sistemine karşı çıkmış evrensel bir dindir.",
    "Kutsal günleri karıştırmak: Yahudilerde Şabat (cumartesi), Hristiyanlarda pazar.",
    "Talmud'u Hristiyanlığa, Tripitaka'yı Hinduizme ait sanmak."
  ],
  examples: [
    {
      q: "Hinduizm ve Budizmi kurucu, kutsal metin, kast sistemi ve kurtuluş anlayışı açısından karşılaştır.",
      a: "| Ölçüt | Hinduizm | Budizm |\n| --- | --- | --- |\n| Kurucu | Belirli bir kurucusu yok | Siddharta Gautama (Buda) |\n| Kutsal metin | Vedalar, Upanişadlar, Bhagavad Gita | Tripitaka |\n| Kast sistemi | Kabul eder | Karşı çıkar |\n| Kurtuluş | Moksha | Nirvana |\n| Yayılma | Millî din | Evrensel din |\n\nOrtak nokta: İkisi de Hindistan'da doğmuştur; **karma** ve **samsara** düşüncesini kabul eder ve kurtuluşu yeniden doğuş döngüsünden çıkış olarak görür."
    }
  ],
  quiz: [
    {
      q: "“Hayat acıdır; acının kaynağı arzu ve tutkulardır; acı sona erdirilebilir; bunun yolu Sekiz Dilimli Yol'dur.”\n\nBu öğreti aşağıdaki dinlerden hangisine aittir?",
      choices: ["Hinduizm", "Yahudilik", "Hristiyanlık", "Budizm", "Konfüçyüsçülük"],
      answer: 3,
      why: "Bu ifadeler Budizmin temeli olan Dört Yüce Gerçek'tir; Buda'nın öğretisinin özünü oluşturur."
    },
    {
      q: "Bir öğrencinin araştırma ödevi için hazırladığı tablo şöyledir:\n\n| Özellik | Bilgi |\n| --- | --- |\n| Kutsal metin | Tanah ve Talmud |\n| Kutsal gün | Cumartesi |\n| İbadet yeri | Sinagog |\n| Önemli bayram | Pesah |\n\nTablo aşağıdaki dinlerden hangisine aittir?",
      choices: ["Hristiyanlık", "Hinduizm", "Yahudilik", "Budizm", "İslam"],
      answer: 2,
      why: "Tanah ve Talmud, Şabat (cumartesi), sinagog ve Pesah bayramı Yahudiliğe aittir. Hristiyanlıkta kutsal gün pazar, mabet kilisedir."
    },
    {
      q: "Hristiyanlık tarihinde 1517'de Martin Luther'in Katolik Kilisesi'nin bazı uygulamalarını eleştirmesiyle başlayan reform hareketi sonucunda ortaya çıkan mezhep aşağıdakilerden hangisidir?",
      choices: ["Katoliklik", "Protestanlık", "Ortodoksluk", "Reform Yahudiliği", "Theravada"],
      answer: 1,
      why: "Luther'in başlattığı reform hareketi Protestanlığı doğurmuştur. Ortodoksluk ve Katoliklik 1054'te ayrılmıştır; Reform Yahudiliği bir Yahudi mezhebi, Theravada ise bir Budizm koludur."
    },
    {
      q: "Hindistan'da yaşayan Ravi, bu hayattaki iyi ya da kötü eylemlerinin bir sonraki doğumunu belirleyeceğine inanmakta ve sonunda doğum-ölüm döngüsünden kurtulmayı ummaktadır. Ravi'nin inancındaki “eylemlerin karşılığını belirleyen yasa” ile “döngüden kurtuluş” kavramları sırasıyla hangileridir?",
      choices: ["Karma – Moksha", "Samsara – Atman", "Nirvana – Karma", "Dharma – Brahman", "Moksha – Samsara"],
      answer: 0,
      why: "Hinduizmde eylemlerin karşılığını belirleyen yasa karma, yeniden doğuş döngüsünden kurtuluş ise mokshadır. Samsara döngünün kendisi, atman bireysel ruhtur."
    },
    {
      q: "Aşağıdakilerin hangisinde verilen iki din de evrensel din olarak sınıflandırılır?",
      choices: ["Hinduizm – Yahudilik", "Yahudilik – Hristiyanlık", "Hinduizm – Budizm", "Yahudilik – Budizm", "Budizm – Hristiyanlık"],
      answer: 4,
      why: "Budizm ve Hristiyanlık bütün insanlığa seslenen evrensel dinlerdir. Hinduizm ve Yahudilik ise belirli bir topluluğa özgü millî dinlerdir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Yaşayan Dinler",
      subtitle: "Hinduizm, Budizm, Yahudilik, Hristiyanlık",
      say: "Merhaba! Bu derste dünyada yaşayan dört büyük dini, yani Hinduizm, Budizm, Yahudilik ve Hristiyanlığı tanıyacağız. Kutsal metinlerini, temel inançlarını ve ibadetlerini karşılaştırarak sık karıştırılan kavramları netleştireceğiz."
    },
    {
      type: "compare",
      title: "Dinlerin sınıflandırılması",
      left: { label: "Millî (etnik) dinler", items: ["Bir topluluğa özgü", "Hinduizm", "Yahudilik"] },
      right: { label: "Evrensel dinler", items: ["Bütün insanlığa seslenir", "Budizm", "Hristiyanlık", "İslam"] },
      say: "Dinleri yayılma alanına göre ikiye ayırabiliriz. Bir millete ya da topluluğa özgü kalanlara millî ya da etnik din denir; Hinduizm ve Yahudilik böyledir. Bütün insanlığa seslenen Budizm, Hristiyanlık ve İslam ise evrensel dinlerdir."
    },
    {
      type: "bullets",
      title: "Hinduizm",
      items: ["Kurucusu yok; Vedalar, Bhagavad Gita", "Trimurti: Brahma, Vişnu, Şiva", "Karma, samsara, moksha", "Kast sistemi"],
      say: "Hinduizm Hindistan'da doğmuş, belirli bir kurucusu olmayan bir dindir. En eski kutsal metinleri Vedalardır. Eylemlerin karşılığını belirleyen yasaya karma, yeniden doğuş döngüsüne samsara, bu döngüden kurtuluşa moksha denir. Toplum da kastlara ayrılır."
    },
    {
      type: "steps",
      title: "Budizm: Dört Yüce Gerçek",
      items: ["Hayat acıdır", "Acının kaynağı arzudur", "Acı sona erdirilebilir", "Yol: Sekiz Dilimli Yol"],
      say: "Budizmin kurucusu Siddharta Gautama'dır ve aydınlandıktan sonra Buda diye anılmıştır. Öğretisinin özü dört yüce gerçektir: Hayat acıdır, acının kaynağı arzudur, acı sona erdirilebilir ve bunun yolu sekiz dilimli yoldur. Ulaşılan kurtuluşa nirvana denir."
    },
    {
      type: "bullets",
      title: "Yahudilik",
      items: ["Tanah: Tora, Neviim, Ketuvim; Talmud", "Şabat: cumartesi; sinagog, haham", "Pesah, Roş Aşana, Yom Kipur", "Koşer: dinen uygun yiyecek"],
      say: "Yahudilik, Hazreti Musa'ya verilen Tevrat'ı temel alan millî bir dindir. Kutsal metni Tanah, sözlü geleneği ise Talmud'dur. Kutsal günleri cumartesi olan Şabat'tır. Mabetlerine sinagog, din adamlarına haham denir."
    },
    {
      type: "bullets",
      title: "Hristiyanlık",
      items: ["Kitab-ı Mukaddes: Eski ve Yeni Ahit", "Teslis: Baba, Oğul, Kutsal Ruh", "Pazar, kilise, vaftiz", "Noel ve Paskalya"],
      say: "Hristiyanlık, Hazreti İsa'nın öğretilerine dayanır ve Pavlus'un çabalarıyla geniş bir alana yayılmıştır. Kutsal kitabı Eski ve Yeni Ahit'ten oluşur. Teslis inancı, pazar günü ayini ve vaftiz temel özellikleridir. Noel ve Paskalya en önemli bayramlarıdır."
    },
    {
      type: "timeline",
      title: "Hristiyanlıkta dönüm noktaları",
      items: [
        { t: "325", d: "İznik Konsili" },
        { t: "1054", d: "Ortodoks ve Katolik kiliselerinin ayrılığı" },
        { t: "1517", d: "Luther ve Protestanlığın doğuşu" }
      ],
      say: "Üç yüz yirmi beşteki İznik Konsili Hristiyan öğretisinin şekillenmesinde önemlidir. Bin elli dörtte Doğu ve Batı kiliseleri ayrıldı; Ortodoksluk ve Katoliklik ortaya çıktı. Bin beş yüz on yedide Luther'in başlattığı reform hareketiyle de Protestanlık doğdu."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Millî: Hinduizm, Yahudilik", "Hinduizmde moksha, Budizmde nirvana", "Şabat cumartesi, Hristiyanlarda pazar", "1054 ayrılık, 1517 Protestanlık"],
      say: "Özetleyelim: Hinduizm ve Yahudilik millî, Budizm ve Hristiyanlık evrensel dinlerdir. Hinduizmde kurtuluş moksha, Budizmde nirvanadır. Yahudilerin kutsal günü cumartesi, Hristiyanlarınki pazardır. Şimdi mini testle kendini dene!"
    }
  ]
});
