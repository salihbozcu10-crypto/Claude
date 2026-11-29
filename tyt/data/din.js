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
  grade: 10,
  maarif: null
});

TYT.unit({
  subject: "din",
  id: "din-u8",
  order: 107,
  title: "Din ve Hayat",
  grade: 10,
  maarif: "Din-çevre ilişkisi: Din Kültürü ve Ahlak Bilgisi 10. sınıf, 4. ünite: Din, Çevre ve Teknoloji (aile ve gençlik başlıkları için Maarif ünite adı doğrulanamadı)"
});

TYT.unit({
  subject: "din",
  id: "din-u9",
  order: 108,
  title: "Yaşayan Dinler",
  grade: 11,
  maarif: null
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
      body: "Hac, gücü yeten her Müslümana ömründe bir kez farzdır: “...Yoluna gücü yetenlerin Beyt'i haccetmesi, Allah'ın insanlar üzerinde bir hakkıdır...” (Âl-i İmrân suresi, 97. ayet) Zilhicce ayında belirli günlerde yapılır. Farzları: **ihram** (şart), **Arafat'ta vakfe** ve **ziyaret tavafı** (rükünler). Sa'y, Müzdelife vakfesi, şeytan taşlama ve tıraş vaciptir. **Umre** ise Arafat vakfesi olmayan, yılın her zamanında yapılabilen bir ziyarettir.\n\n**Kurban**, Kurban Bayramı'nın üç gününde Allah'a yakınlaşmak niyetiyle belirli hayvanları kesmektir. Hanefilere göre nisap miktarı mala sahip olana **vacip**, diğer üç mezhebe göre sünnettir. Koyun ve keçi bir, sığır iki, deve beş yaşını doldurmalıdır; büyükbaşa yedi kişiye kadar ortak olunur. “Onların ne etleri ne de kanları Allah'a ulaşır. Fakat O'na sizin takvanız ulaşır...” (Hac suresi, 37. ayet)\n\n> Dikkat: Zekâtta malın üzerinden bir yıl geçmesi şarttır; fitre ve kurbanda bu şart aranmaz."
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
    "Umreyi hacla karıştırmak: umrede Arafat vakfesi yoktur ve yılın her zamanı yapılabilir.",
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
