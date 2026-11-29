/*
 * Türkçe — Dil bilgisi 1: ses bilgisi, ses olayları, yazım, noktalama, sözcükte yapı, isim, sıfat, zamir, zarf.
 * Yazım ve noktalama örnekleri güncel TDK yazım kurallarına göre hazırlanmıştır.
 */
TYT.unit({
  subject: "turkce",
  id: "tr-dil1-ses",
  order: 200,
  title: "Ses Bilgisi",
  grade: 9,
  maarif: null
});

TYT.topic({
  unit: "tr-dil1-ses",
  id: "tr-ses-bilgisi",
  title: "Ses Bilgisi: Ünlüler, Ünsüzler ve Ünlü Uyumları",
  minutes: 35,
  level: 1,
  freq: 2,
  summary: "Türkçedeki ünlü ve ünsüzlerin sınıflandırmasını, büyük ve küçük ünlü uyumunu, bu uyumlara uymayan sözcükleri ve uyumu bozan ekleri öğreneceksin.",
  goals: [
    "Ünlüleri kalınlık-incelik, düzlük-yuvarlaklık ve genişlik-darlık özelliklerine göre sınıflandırır.",
    "Sert ve yumuşak ünsüzleri ayırt eder.",
    "Bir sözcüğün büyük ve küçük ünlü uyumuna uyup uymadığını belirler.",
    "Uyum dışı kalan sözcüklerin ve eklerin nedenini açıklar."
  ],
  sections: [
    {
      h: "Ses ve harf",
      body: "Türk alfabesinde **29 harf** vardır: 8'i ünlü (a, e, ı, i, o, ö, u, ü), 21'i ünsüzdür. Ünlüler tek başına söylenebilir ve hece oluşturur; ünsüzler ise ancak bir ünlüyle birlikte söylenir. Her hecede yalnızca bir ünlü bulunduğu için bir sözcüğün **hece sayısı, ünlü sayısına eşittir**: öğ-ret-men sözcüğünde üç ünlü, üç hece vardır.\n\nTürkçe kökenli sözcüklerin bazı ses özellikleri, bir sözcüğün alıntı olup olmadığını anlamana yardım eder:\n\n- Türkçe sözcüklerin başında iki ünsüz yan yana bulunmaz; tren, spor, plan alıntıdır.\n- Türkçe sözcüklerde iki ünlü yan yana bulunmaz; saat, şiir, aile alıntıdır.\n- Türkçede ğ ile başlayan sözcük yoktur."
    },
    {
      h: "Ünlülerin sınıflandırılması",
      body: "Ünlüler üç ölçüte göre gruplanır. Kalınlık-incelik dilin konumuyla, düzlük-yuvarlaklık dudakların biçimiyle, genişlik-darlık ağzın açıklığıyla ilgilidir.\n\n| Ölçüt | Ünlüler |\n| --- | --- |\n| Kalın | a, ı, o, u |\n| İnce | e, i, ö, ü |\n| Düz | a, e, ı, i |\n| Yuvarlak | o, ö, u, ü |\n| Geniş | a, e, o, ö |\n| Dar | ı, i, u, ü |\n\nTürkçe kökenli basit sözcüklerde o ve ö yalnızca ilk hecede bulunur. Sonraki hecelerde o görüyorsan ya -yor eki vardır (geliyor) ya da sözcük alıntıdır (televizyon)."
    },
    {
      h: "Ünsüzler",
      body: "Ünsüzler, söylenirken ses tellerinin titreşip titreşmemesine göre ikiye ayrılır:\n\n- **Sert (tonsuz) ünsüzler:** ç, f, h, k, p, s, ş, t. Kolay hatırlamak için: “FıSTıKÇı ŞaHaP”.\n- **Yumuşak (tonlu) ünsüzler:** b, c, d, g, ğ, j, l, m, n, r, v, y, z.\n\nSert-yumuşak eşleri ses olaylarının temelidir: p-b, ç-c, t-d, k-g/ğ. Kitap sözcüğü ek alınca kitabı, ağaç sözcüğü ağacı olur. Sert ünsüzle biten bir sözcüğe gelen ek de sertleşebilir: kitapçı, sınıfta. Bu olayları bir sonraki konuda ayrıntılı göreceksin."
    },
    {
      h: "Büyük ünlü uyumu (kalınlık-incelik)",
      body: "**Kural:** Sözcüğün ilk hecesindeki ünlü kalınsa sonraki hecelerdeki ünlüler de kalın, inceyse ince olur. Kapılar (a-ı-a) ve çiçekler (i-e-e) bu kurala uyar. Ekler de bu yüzden çok biçimlidir: -lar/-ler, -da/-de.\n\nUyuma uymayan durumlar:\n\n- **Türkçe kökenli istisnalar:** anne, elma, kardeş, hangi, hani, inanmak.\n- **Alıntılar:** kitap, kalem, insan, televizyon.\n- **Tek biçimli ekler:** -yor (geliyor), -ken (okurken), -leyin (akşamleyin), -ki (yarınki), -gil (dayımgil), -mtırak (yeşilimtırak).\n- **Birleşik sözcükler:** bilgisayar, hanımeli, Karadeniz.\n\nAlıntı sözcüklere gelen ekler genellikle son hecedeki ünlüye uyar: kitaplar, kalemler. Ancak saat, hayal, gol gibi bazı alıntılar kalın ünlülü olduğu hâlde ince ünlülü ek alır: saatler, hayaller, goller.\n\n> Dikkat: Uyuma uyan her sözcük Türkçe değildir. Hayvan ve kanun alıntıdır ama büyük ünlü uyumuna uyar."
    },
    {
      h: "Küçük ünlü uyumu (düzlük-yuvarlaklık)",
      body: "**Kural:** Düz ünlüden (a, e, ı, i) sonra yine düz ünlü gelir. Yuvarlak ünlüden (o, ö, u, ü) sonra ya düz-geniş (a, e) ya da dar-yuvarlak (u, ü) ünlü gelir.\n\nOkul (o-u), kolay (o-a), güzel (ü-e) ve kırmızı (ı-ı-ı) uyar. Yağmur, çamur, kavun, avuç, kabuk ve tavuk ise Türkçe olduğu hâlde uymaz; çünkü düz a'dan sonra yuvarlak u gelmiştir. -yor eki de bu uyumu bozar: geliyor sözcüğünde düz i'den sonra yuvarlak o gelir.\n\nTek heceli sözcüklerde (göz, el, su) uyum aranmaz; uyumdan söz etmek için en az iki hece gerekir.\n\n> TYT'de nasıl sorulur? Bir metindeki sözcüklerden hangisinin uyumlardan birine ya da ikisine birden uymadığı sorulur. Sözcüğü hecelerine ayır, ünlüleri sırayla yaz; önce kalın-ince, sonra düz-yuvarlak eşleşmesine bak. Uyumu bozan şeyin kök mü ek mi olduğunu da kontrol et."
    }
  ],
  keyPoints: [
    "8 ünlü vardır: kalın a, ı, o, u; ince e, i, ö, ü. Hece sayısı ünlü sayısına eşittir.",
    "Düz: a, e, ı, i; yuvarlak: o, ö, u, ü; geniş: a, e, o, ö; dar: ı, i, u, ü.",
    "Sert ünsüzler: ç, f, h, k, p, s, ş, t (FıSTıKÇı ŞaHaP); diğer 13 ünsüz yumuşaktır.",
    "Büyük ünlü uyumu: kalın ünlüden sonra kalın, ince ünlüden sonra ince ünlü gelir.",
    "Küçük ünlü uyumu: düzden sonra düz; yuvarlaktan sonra düz-geniş (a, e) ya da dar-yuvarlak (u, ü) gelir.",
    "Türkçe olup büyük ünlü uyumuna uymayanlar: anne, elma, kardeş, hangi, hani, inanmak.",
    "Türkçe olup küçük ünlü uyumuna uymayanlar: yağmur, çamur, kavun, avuç, kabuk, tavuk.",
    "Tek biçimli ekler uyumu bozabilir: -yor, -ken, -leyin, -ki, -gil, -mtırak.",
    "Birleşik ve tek heceli sözcüklerde ünlü uyumu aranmaz."
  ],
  pitfalls: [
    "Uyuma uyan her sözcüğü Türkçe sanmak: hayvan ve kanun alıntıdır ama büyük ünlü uyumuna uyar.",
    "Uyumu bozan eki fark etmemek: geliyor sözcüğünde uyumu bozan kök değil, -yor ekidir.",
    "Küçük ünlü uyumunda a'dan sonra u gelmesini uyumlu sanmak: yağmur, düzden sonra yuvarlak geldiği için uymaz.",
    "Birleşik sözcüklerde (bilgisayar, hanımeli) uyum bozulmasını istisna sanmak; birleşik sözcüklerde uyum zaten aranmaz."
  ],
  examples: [
    {
      q: "“Kardeşlerimizden” sözcüğünü büyük ve küçük ünlü uyumu bakımından inceleyiniz.",
      a: "Önce hecelere ayır: kar-deş-le-ri-miz-den. Ünlüler sırasıyla a, e, e, i, i, e.\n\n- **Büyük ünlü uyumu:** İlk ünlü kalın (a), ikinci ünlü ince (e); uyum bozulur. Bozulmanın nedeni kökteki istisnadır: kardeş, Türkçe olduğu hâlde bu uyuma uymaz.\n- **Küçük ünlü uyumu:** Bütün ünlüler düzdür. Düzden sonra düz geldiği için uyum sağlanır.\n\nSonuç: Sözcük büyük ünlü uyumuna uymaz, küçük ünlü uyumuna uyar."
    },
    {
      q: "“Yağmurlu” ve “geliyor” sözcüklerinde hangi uyumlar bozulmuştur?",
      a: "**Yağmurlu:** Ünlüler a, u, u. Hepsi kalın olduğu için büyük ünlü uyumu sağlanır. Ama düz a'dan sonra yuvarlak u geldiği için küçük ünlü uyumu bozulur.\n\n**Geliyor:** Ünlüler e, i, o. İnce e ve i'den sonra kalın o geldiği için büyük ünlü uyumu, düz i'den sonra yuvarlak o geldiği için küçük ünlü uyumu bozulur. İkisini birden bozan, tek biçimli -yor ekidir."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki sözcüklerden hangisi hem büyük hem küçük ünlü uyumuna uyar?",
      choices: ["kardeşlik", "yağmurluk", "kapılarımız", "geliyorum", "kitaplık"],
      answer: 2,
      why: "Kapılarımız sözcüğünün ünlüleri a, ı, a, ı, ı; hepsi kalın ve düz olduğu için iki uyuma da uyar. Kardeşlik ve kitaplık büyük ünlü uyumuna, yağmurluk küçük ünlü uyumuna uymaz; geliyorum ise -yor eki yüzünden ikisine de uymaz."
    },
    {
      q: "Bir öğrenci defterine “Türkçe kökenli olduğu hâlde büyük ünlü uyumuna uymayan sözcükler” başlığıyla bir liste yazmıştır. Aşağıdakilerden hangisi bu listeye yanlışlıkla eklenmiştir?",
      choices: ["kitap", "elma", "kardeş", "hangi", "anne"],
      answer: 0,
      why: "Kitap Arapçadan alınmış bir sözcüktür, bu yüzden listeye ait değildir. Elma, kardeş, hangi ve anne ise Türkçe olduğu hâlde büyük ünlü uyumuna uymayan sözcüklerdir."
    },
    {
      q: "Aşağıdaki sözcüklerin hangisinde büyük ünlü uyumu bir ek yüzünden bozulmuştur?",
      choices: ["kalem", "anne", "bilgisayar", "hanımeli", "akşamleyin"],
      answer: 4,
      why: "Akşamleyin sözcüğünde kök (akşam) uyumludur; uyumu bozan tek biçimli -leyin ekidir. Kalem alıntı, anne Türkçe bir istisna, bilgisayar ve hanımeli ise birleşik sözcüktür; bunlarda bozulma ekten kaynaklanmaz."
    },
    {
      q: "Bir öğrenci, sözcükleri ünlü uyumları bakımından incelediği şu tabloyu hazırlamıştır:\n\n| Sözcük | Büyük ünlü uyumu | Küçük ünlü uyumu |\n| --- | --- | --- |\n| okulumuz | uyar | uyar |\n| televizyon | uymaz | uyar |\n| çamurlu | uyar | uymaz |\n| güzellik | uyar | uyar |\n| sabahleyin | uymaz | uyar |\n\nTablodaki hangi sözcüğün satırında bir değerlendirme yanlışı yapılmıştır?",
      choices: ["okulumuz", "televizyon", "çamurlu", "güzellik", "sabahleyin"],
      answer: 1,
      why: "Televizyon sözcüğünün ünlüleri e, e, i, o. Düz i'den sonra yuvarlak o geldiği için küçük ünlü uyumuna da uymaz; tabloda “uyar” yazılması yanlıştır. Diğer satırlardaki değerlendirmeler doğrudur."
    },
    {
      q: "Aşağıdaki sözcüklerin hangisi küçük ünlü uyumuna uymaz?",
      choices: ["korku", "güzel", "oyun", "tavuk", "ölüm"],
      answer: 3,
      why: "Tavuk sözcüğünde düz a'dan sonra yuvarlak u gelir; bu, küçük ünlü uyumuna aykırıdır. Korku ve oyun (o-u), güzel (ü-e) ve ölüm (ö-ü) uyumludur."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Ses Bilgisi",
      subtitle: "Ünlüler, ünsüzler ve ünlü uyumları",
      say: "Merhaba! Bu derste Türkçenin ses yapısını tanıyacağız. Ünlüleri ve ünsüzleri sınıflandıracak, ardından büyük ve küçük ünlü uyumunu ve bu uyumlara uymayan sözcükleri öğreneceğiz. Ses olaylarını anlamak için de bu temel şart."
    },
    {
      type: "bullets",
      title: "Ünlülerin özellikleri",
      items: ["Kalın: a, ı, o, u · İnce: e, i, ö, ü", "Düz: a, e, ı, i · Yuvarlak: o, ö, u, ü", "Geniş: a, e, o, ö · Dar: ı, i, u, ü", "Hece sayısı = ünlü sayısı"],
      say: "Türkçede sekiz ünlü var. Dilin konumuna göre kalın ve ince, dudakların durumuna göre düz ve yuvarlak, ağzın açıklığına göre de geniş ve dar diye ayrılırlar. Her hecede tek bir ünlü bulunduğu için hece sayısı ünlü sayısına eşittir."
    },
    {
      type: "bullets",
      title: "Ünsüzler",
      items: ["Sert: ç, f, h, k, p, s, ş, t", "Kodlama: FıSTıKÇı ŞaHaP", "Geri kalan 13 ünsüz yumuşaktır"],
      say: "Ünsüzlerin sekizi serttir: ç, f, h, k, p, s, ş ve t. Bunları fıstıkçı şahap sözüyle kolayca hatırlarsın. Geri kalan on üç ünsüz yumuşaktır. Sert ve yumuşak ünsüz ayrımı, ses olaylarında bize çok lazım olacak."
    },
    {
      type: "formula",
      title: "Büyük ünlü uyumu",
      formula: "kalın → kalın · ince → ince",
      note: "Türkçe istisnalar: anne, elma, kardeş, hangi",
      say: "Büyük ünlü uyumunda ilk hecedeki ünlü kalınsa sonraki heceler de kalın, inceyse ince ünlüyle devam eder. Kapılar ve çiçekler bu kurala uyar. Anne, elma, kardeş ve hangi ise Türkçe olduğu hâlde bu uyumu bozar."
    },
    {
      type: "compare",
      title: "Küçük ünlü uyumu",
      left: { label: "Düz ünlüden sonra", items: ["Yine düz: a, e, ı, i", "kırmızı, kapı"] },
      right: { label: "Yuvarlak ünlüden sonra", items: ["Düz-geniş: a, e", "Dar-yuvarlak: u, ü", "kolay, okul, güzel"] },
      say: "Küçük ünlü uyumunda düz ünlüden sonra yine düz ünlü gelir. Yuvarlak ünlüden sonra ise ya a ve e gibi düz geniş, ya da u ve ü gibi dar yuvarlak ünlüler gelir. Yağmur, çamur ve kavun, a'dan sonra u geldiği için bu uyuma uymaz."
    },
    {
      type: "bullets",
      title: "Uyumu bozan ekler",
      items: ["-yor: geliyor", "-ken: okurken", "-leyin: akşamleyin", "-ki: yarınki", "-gil: dayımgil"],
      say: "Bazı ekler tek biçimlidir, yani sözcüğe göre değişmez. Yor, ken, leyin, ki ve gil ekleri bu yüzden uyumu bozabilir. Bir sözcük uyuma uymuyorsa önce bu eklere bak; bozulma kökten değil ekten kaynaklanıyor olabilir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Hece sayısı = ünlü sayısı", "Büyük uyum: kalın-ince", "Küçük uyum: düz-yuvarlak", "Birleşik ve tek heceli sözcükte uyum aranmaz"],
      say: "Özetleyelim: Hece sayısı ünlü sayısına eşittir. Büyük ünlü uyumu kalınlık ve inceliğe, küçük ünlü uyumu düzlük ve yuvarlaklığa bakar. Birleşik ve tek heceli sözcüklerde uyum aranmaz. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "tr-dil1-ses",
  id: "tr-ses-olaylari",
  title: "Ses Olayları",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Ünsüz yumuşaması ve benzeşmesinden ünlü düşmesi, daralması, türemeler, kaynaştırma, ünsüz düşmesi ve göçüşmeye kadar ses olaylarını ve yazımdaki istisnalarını öğreneceksin.",
  goals: [
    "Bir sözcükte gerçekleşen ses olayını adlandırır.",
    "Ses olaylarının yazıya yansıyıp yansımadığını yorumlar.",
    "Ses olaylarının istisnalarını örneklerle karşılaştırır.",
    "Bir metindeki sözcükleri ses olaylarına göre sınıflandırır."
  ],
  sections: [
    {
      h: "Ünsüz yumuşaması ve ünsüz benzeşmesi",
      body: "**Ünsüz yumuşaması:** Sonu p, ç, t, k ile biten bir sözcüğe ünlüyle başlayan bir ek gelince bu ünsüzler b, c, d, g/ğ olur: kitap → kitabı, ağaç → ağacı, kanat → kanadı, ayak → ayağı, renk → rengi. Fiillerde de görülür: git- → gidiyor, et- → edecek.\n\nİstisnalar TYT'nin sevdiği yerdir:\n\n- Tek heceli sözcüklerin çoğu yumuşamaz: top → topu, saç → saçı, ok → oku, süt → sütü. (Dip → dibi, uç → ucu gibi yumuşayanlar da vardır.)\n- Bazı alıntılar yumuşamaz: millet → milleti, devlet → devleti, hukuk → hukuku.\n- Özel adlarda yumuşama okunur ama **yazılmaz**: Mehmet'e, Zonguldak'a.\n\n**Ünsüz benzeşmesi (sertleşme):** Sert ünsüzle (ç, f, h, k, p, s, ş, t) biten bir sözcüğe c, d, g ile başlayan bir ek gelince bu sesler ç, t, k olur: kitapçı, sınıfta, yurttan, gitti, baskı (bas- + -gı), seçkin (seç- + -gin). Benzeşme özel adlarda ve sayılarda **yazılır**: Ahmet'ten, Paris'te, 1923'te. Üçgen ve dörtgen sözcüklerinde benzeşme yoktur."
    },
    {
      h: "Ünlü düşmesi ve ünlü daralması",
      body: "**Ünlü düşmesi:** İki heceli bazı sözcükler ünlüyle başlayan bir ek alınca ikinci hecedeki dar ünlüyü düşürür: ağız → ağzı, burun → burnu, oğul → oğlu, gönül → gönlü, alın → alnı, isim → ismi, şehir → şehri, akıl → aklı. Fiillerde de olur: ayır- + -ıl- → ayrıl-, kavur- + -ul- → kavrul-. İki sözcük birleşirken de ünlü düşebilir: kahve altı → kahvaltı, cuma ertesi → cumartesi, ne için → niçin, kayıp olmak → kaybolmak.\n\nÜnsüzle başlayan ek gelirse düşme olmaz: ağızda, burunlar.\n\n**Ünlü daralması:** a, e ile biten fiillere -yor eki gelince bu geniş ünlüler daralır: başla- → başlıyor, bekle- → bekliyor, oyna- → oynuyor, söyle- → söylüyor; olumsuzda gelme- → gelmiyor. De- ve ye- fiillerinde y ile başlayan eklerle de daralma olur: diyen, diyecek, yiyerek. Ancak deyince ve deyip biçimlerinde daralma yoktur.\n\n> Dikkat: -yor dışındaki eklerde daralma yazıya geçirilmez: başlayacak (başlıyacak değil), bekleyen (bekliyen değil)."
    },
    {
      h: "Türemeler, kaynaştırma, ünsüz düşmesi, göçüşme",
      body: "**Ünsüz türemesi:** Arapçadan gelen bazı tek heceli sözcükler ünlüyle başlayan bir ek ya da etmek, olmak yardımcı fiillerini alınca son ünsüzü ikizleşir: af → affı, affetmek; his → hissetmek; hak → hakkı; ret → reddetmek; zan → zannetmek; sır → sırrı.\n\n**Ünlü türemesi:** Bazı sözcüklerde araya bir ünlü girer: az → azıcık, dar → daracık, genç → gencecik, bir → biricik; pekiştirmede sapasağlam, yapayalnız. Arapçadaki ism, fikr, akl gibi sözcükler Türkçede ünlü türemesiyle isim, fikir, akıl olmuştur; ek alınca bu ünlü düşer (ismi, fikri, aklı).\n\n**Kaynaştırma:** Ünlüyle biten sözcüğe ünlüyle başlayan bir ek gelince araya y, ş, s, n ünsüzlerinden biri girer: masa-y-ı, oku-y-acak; iki-ş-er (ş yalnızca üleştirme ekinde); kapı-s-ı; kapı-n-ın, o-n-u.\n\n**Ünsüz düşmesi:** k ile biten bazı sözcüklere -cık/-cik ya da -l eki gelince k düşer: küçük → küçücük, ufak → ufacık, sıcak → sıcacık, alçak → alçalmak, yüksek → yükselmek.\n\n**Göçüşme:** Bir sözcükteki iki sesin yer değiştirmesidir; daha çok konuşma dilinde ve ağızlarda görülür: kibrit → kirbit, ileri → ireli, lanet → nalet. Yazı dilinde bu biçimler yanlıştır; özellikle “yalnış” değil **yanlış** yazılır."
    },
    {
      h: "Bir sözcükte birden çok ses olayı",
      body: "Bir sözcükte birden çok ses olayı bir arada bulunabilir. Sözcüğü kök ve eklerine ayırıp her eklemede ne olduğuna bak:\n\n- **kitapçığı:** kitap + -cık → kitapçık (benzeşme); kitapçık + -ı → kitapçığı (yumuşama).\n- **diyecek:** de- + -ecek → diyecek (daralma ve y kaynaştırması).\n- **reddetti:** ret + etmek → reddetmek (yumuşama ve türeme); et- + -di → etti (benzeşme).\n\n> TYT'de nasıl sorulur? Bir paragraftaki numaralı sözcüklerden hangisinde belirli bir ses olayının bulunmadığı ya da hangi iki sözcükte aynı olayın görüldüğü sorulur. Kök ile eki ayırmadan karar verme."
    }
  ],
  keyPoints: [
    "Yumuşama: p, ç, t, k + ünlüyle başlayan ek → b, c, d, g/ğ (kitabı, ağacı, kanadı, rengi).",
    "Benzeşme: sert ünsüz + c, d, g ile başlayan ek → ç, t, k (kitapçı, sınıfta, baskı).",
    "Özel adlarda yumuşama yazılmaz (Mehmet'e), benzeşme yazılır (Ahmet'ten).",
    "Ünlü düşmesi: ağzı, burnu, oğlu, ismi, şehri; birleşmede kahvaltı, cumartesi, kaybolmak.",
    "Ünlü daralması yazıda yalnızca -yor ekinde ve de-, ye- fiillerinde gösterilir: başlıyor, diyecek.",
    "Ünsüz türemesi: af-affetmek, his-hissetmek, hak-hakkı, ret-reddetmek, sır-sırrı.",
    "Kaynaştırma ünsüzleri y, ş, s, n'dir; ş yalnızca üleştirme ekinde görülür (ikişer).",
    "Ünsüz düşmesi: küçücük, ufacık, alçalmak; göçüşme: kirbit, ireli (konuşma dili)."
  ],
  pitfalls: [
    "Bağlaç olan de'de sertleşme aramak: “kitap da” doğrudur, “kitap ta” yanlıştır.",
    "Her p, ç, t, k'nin yumuşadığını sanmak: top, saç, millet, devlet yumuşamaz.",
    "-yor dışındaki eklerde daralmayı yazıya geçirmek: “başlıyacak” yanlış, başlayacak doğrudur.",
    "Ünsüzle başlayan ek gelince ünlü düşmesi beklemek: ağızda, burunlar sözcüklerinde düşme yoktur.",
    "Yükselmek, alçalmak gibi sözcüklerdeki k düşmesini ünlü düşmesiyle karıştırmak."
  ],
  examples: [
    {
      q: "“Gönlümüzden kopan bu sesi affedecek misin?” cümlesindeki “gönlümüzden” ve “affedecek” sözcüklerinde hangi ses olayları vardır?",
      a: "**Gönlümüzden:** gönül + -ümüz + -den. Ünlüyle başlayan iyelik eki gelince ikinci hecedeki dar ü düşmüştür: ünlü düşmesi.\n\n**Affedecek:** af + et- + -ecek.\n\n1. Arapça kökenli af sözcüğü etmek ile birleşirken f ikizleşmiştir: ünsüz türemesi.\n2. Et- fiili ünlüyle başlayan -ecek ekini alınca t, d olmuştur: ünsüz yumuşaması."
    },
    {
      q: "“Ağacın altında küçücük bir kedi sütünü bekliyordu.” cümlesindeki ses olaylarını bulunuz.",
      a: "- **ağacın:** ağaç + -ın; ç, c olmuştur: ünsüz yumuşaması.\n- **küçücük:** küçük + -cük; k düşmüştür: ünsüz düşmesi.\n- **sütünü:** Süt tek heceli olduğu için yumuşamamıştır. İyelik ekinden (-ü) sonra gelen belirtme hâli ekiyle arasına n girmiştir: kaynaştırma.\n- **bekliyordu:** bekle- + -yor; e, i olmuştur: ünlü daralması."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki sözcüklerin hangisinde ünsüz yumuşaması yazıya yansımıştır?",
      choices: ["topu", "rengi", "devleti", "saçı", "Zonguldak'a"],
      answer: 1,
      why: "Renk sözcüğü ünlüyle başlayan -i ekini alınca k, g olmuş ve bu değişme yazıda da gösterilmiştir. Topu ve saçı tek heceli olduğu için, devleti alıntı olduğu için yumuşamamıştır. Zonguldak'a sözcüğünde yumuşama okunur ama özel ad olduğu için yazıya geçirilmez."
    },
    {
      q: "Bir öğrenci arkadaşına gönderdiği mesajda aşağıdaki sözcükleri kullanmıştır. Öğretmeni, bu sözcüklerden yalnızca birinin ses olaylarının yazıya yansıtılması bakımından doğru yazıldığını söylemiştir. Doğru yazılan sözcük hangisidir?",
      choices: ["başlıyacak", "bekliyecek", "ağlıyan", "oynuyor", "söyliyen"],
      answer: 3,
      why: "Ünlü daralması yazıda yalnızca -yor ekinde (ve de-, ye- fiillerinde) gösterilir: oyna- + -yor → oynuyor. Diğerlerinin doğrusu başlayacak, bekleyecek, ağlayan ve söyleyendir."
    },
    {
      q: "“Ağzını açmadan önce sözünü tart; çünkü insan, sözüyle yükselir ya da alçalır.” Bu cümledeki sözcüklerden hangisinde ünlü düşmesi vardır?",
      choices: ["ağzını", "sözünü", "insan", "yükselir", "alçalır"],
      answer: 0,
      why: "Ağız sözcüğü ünlüyle başlayan iyelik ekini alınca ikinci hecedeki ı düşmüştür: ağzı. Yükselir ve alçalır sözcüklerinde ise k ünsüzü düşmüştür; bu, ünlü değil ünsüz düşmesidir."
    },
    {
      q: "Aşağıdaki sözcüklerin hangisinde kaynaştırma ünsüzü olarak ş kullanılmıştır?",
      choices: ["masayı", "kapısı", "onu", "okuyacak", "altışar"],
      answer: 4,
      why: "ş kaynaştırma ünsüzü yalnızca üleştirme ekinde görülür: altı-ş-ar. Masayı ve okuyacak sözcüklerinde y, kapısı sözcüğünde s, onu sözcüğünde n kaynaştırma ünsüzü vardır."
    },
    {
      q: "Bir gazete haberinde şu cümle yer alıyor: “Ödülünü Paris'te alan Ahmet'e tebrik mesajları yağdı.” Bu cümleyle ilgili aşağıdakilerden hangisi doğrudur?",
      choices: [
        "Ahmet'e sözcüğünde ünsüz benzeşmesi vardır.",
        "Paris'te sözcüğünde ünsüz yumuşaması vardır.",
        "Ahmet'e sözcüğünde yumuşama okunuşta vardır ama yazıya geçirilmemiştir.",
        "Paris'te sözcüğünde benzeşme yazıya geçirilmemiştir.",
        "Ödülünü sözcüğünde ünlü düşmesi vardır."
      ],
      answer: 2,
      why: "Özel adlarda ünsüz yumuşaması yazıda gösterilmez: Ahmet'e yazılır ama “Ahmed'e” diye okunur. Paris'te sözcüğünde s'den sonra -de eki -te olmuştur; yani benzeşme yazıya geçmiştir. Ödülünü sözcüğünde düşme yoktur."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Ses Olayları",
      subtitle: "Sözcükler ek alınca nasıl değişir?",
      say: "Merhaba! Sözcükler ek aldığında ya da birleştiğinde bazı sesler değişir, düşer ya da türer. Bu derste TYT'de en çok sorulan ses olaylarını ve özellikle yazımdaki istisnalarını adım adım göreceğiz."
    },
    {
      type: "compare",
      title: "Yumuşama ve benzeşme",
      left: { label: "Yumuşama", items: ["p, ç, t, k → b, c, d, g/ğ", "kitap → kitabı", "Ünlüyle başlayan ek gerekir"] },
      right: { label: "Benzeşme", items: ["c, d, g → ç, t, k", "kitap + cı → kitapçı", "Sert ünsüzden sonra olur"] },
      say: "Yumuşamada p, ç, t, k ile biten sözcük ünlüyle başlayan bir ek alınca bu sesler yumuşar; kitap, kitabı olur. Benzeşmede ise sert ünsüzden sonra gelen c, d, g sertleşir; kitapçı ve sınıfta gibi. İkisini karıştırmamak için ekin ilk sesine bak."
    },
    {
      type: "bullets",
      title: "Yazımdaki istisnalar",
      items: ["Top, saç, ok: tek heceliler çoğunlukla yumuşamaz", "Millet, devlet: bazı alıntılar yumuşamaz", "Mehmet'e: özel adda yumuşama yazılmaz", "Ahmet'ten: benzeşme yazılır"],
      say: "Tek heceli sözcüklerin çoğu ve millet, devlet gibi bazı alıntılar yumuşamaz. Özel adlarda yumuşamayı okuruz ama yazmayız; Mehmet'e deriz, yazıda t kalır. Benzeşme ise özel adlarda da yazılır: Ahmet'ten."
    },
    {
      type: "bullets",
      title: "Düşme ve daralma",
      items: ["Ünlü düşmesi: ağız → ağzı, oğul → oğlu", "Birleşmede: kahvaltı, cumartesi", "Daralma: başla + yor → başlıyor", "De-, ye-: diyen, yiyecek; ama deyince"],
      say: "İki heceli bazı sözcükler ünlüyle başlayan ek alınca ikinci hecedeki dar ünlüyü düşürür: ağzı, burnu, oğlu. Daralmada a ve e, yor eki gelince ı, i, u ya da ü olur. Yazıda daralma yalnızca yor ekinde ve de, ye fiillerinde gösterilir."
    },
    {
      type: "bullets",
      title: "Türemeler ve kaynaştırma",
      items: ["Ünsüz türemesi: af → affetmek, his → hissetmek", "Ünlü türemesi: az → azıcık, genç → gencecik", "Kaynaştırma: y, ş, s, n", "ş yalnızca üleştirmede: ikişer"],
      say: "Arapça kökenli bazı tek heceli sözcükler ek alınca son ünsüzü ikizleştirir: affetmek, hissetmek, hakkı. Azıcık ve gencecik sözcüklerinde ise araya bir ünlü girer. İki ünlü yan yana gelince de araya y, ş, s ya da n kaynaştırma ünsüzü girer."
    },
    {
      type: "example",
      title: "Bir sözcükte iki olay",
      q: "“affedecek” sözcüğünde hangi ses olayları var?",
      a: "af + et → affet: ünsüz türemesi · et + ecek → edecek: yumuşama",
      say: "Affedecek sözcüğüne bakalım. Af sözcüğü etmek ile birleşirken f sesi ikizleşir, bu ünsüz türemesidir. Ardından et fiili ünlüyle başlayan ecek ekini alınca t sesi d olur, bu da yumuşamadır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Yumuşama: ünlüyle başlayan ek", "Benzeşme: sert ünsüzden sonra c, d, g", "Daralma yazıda yalnızca -yor ve de-, ye-", "Göçüşme konuşma dilindedir: yanlış, yalnış değil"],
      say: "Özetleyelim: Yumuşama için ünlüyle başlayan ek, benzeşme için sert ünsüz gerekir. Daralma yazıda yalnızca yor ekinde ve de, ye fiillerinde gösterilir. Göçüşme konuşma dilindedir; yazıda yanlış sözcüğünü doğru yazmayı unutma."
    }
  ]
});

TYT.unit({
  subject: "turkce",
  id: "tr-dil1-yazim",
  order: 201,
  title: "Yazım Kuralları ve Noktalama",
  grade: 9,
  maarif: null
});

TYT.topic({
  unit: "tr-dil1-yazim",
  id: "tr-yazim-buyuk-harf-sayi-kisaltma",
  title: "Yazım Kuralları I: Büyük Harf, Sayılar, Kısaltmalar, Düzeltme İşareti",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Büyük harflerin kullanıldığı yerleri, sayıların ve kısaltmaların yazımını, kısaltmalara eklerin nasıl getirildiğini ve düzeltme işaretinin kullanımını güncel TDK kurallarına göre öğreneceksin.",
  goals: [
    "Büyük harf gerektiren durumları kurallarıyla açıklar.",
    "Sayıları ve kısaltmaları metindeki işlevine uygun yazar.",
    "Kısaltmalara ve sayılara getirilen ekleri okunuşa göre belirler.",
    "Düzeltme işaretinin anlam ayırt etmedeki rolünü yorumlar."
  ],
  sections: [
    {
      h: "Büyük harflerin kullanıldığı yerler",
      body: "Cümleler büyük harfle başlar. Bunun dışında büyük harf, bir sözün **özel** olduğunu gösterir:\n\n- Kişi adları, soyadları, unvanlar ve saygı sözleri: Fatih Sultan Mehmet, Ayşe Hanım, Ali Bey.\n- Hayvanlara verilen özel adlar: Tekir, Karabaş.\n- Ülke, şehir ve semt adları; yer adlarında tür bildiren ikinci sözcük: Türkiye, Ağrı Dağı, Van Gölü, Marmara Denizi.\n- Dil, millet ve din adları: Türkçe, Türk, İslamiyet.\n- Kurum ve kuruluş adlarının her sözcüğü: Türk Dil Kurumu.\n- Kitap, dergi ve eser adlarının her sözcüğü: Kutadgu Bilig, Çalıkuşu, Sinekli Bakkal.\n\nÖSYM'nin sevdiği üç ince kural:\n\n1. **Gün ve ay adları** belirli bir tarih bildiriyorsa büyük, bildirmiyorsa küçük yazılır: 29 Ekim 1923 Pazartesi; ama “Her pazartesi kütüphaneye giderim.”\n2. **Yön adları** bir yer adının parçasıysa büyük yazılır: Doğu Anadolu, Güney Kore. Değilse küçük yazılır: “Rüzgâr doğudan esiyor.”\n3. **Dünya, Güneş, Ay** yalnızca gök bilimiyle ilgili kullanımlarda büyük yazılır: “Ay, Dünya'nın uydusudur.” Ama “Bütün dünya bu haberi konuşuyor.”"
    },
    {
      h: "Sayıların yazımı",
      body: "- Harfle yazılan sayılar **ayrı** yazılır: on beş, iki yüz elli, bin dokuz yüz. Çek, senet gibi para işlemlerinde ise karışıklığı önlemek için bitişik yazılır: ikiyüzelli lira.\n- Sayıyla kurulup kalıplaşmış birleşik sözcükler bitişik yazılır: kırkayak, binbaşı, Yedikule.\n- Saat, para, ölçü ve istatistik bilgileri çoğunlukla rakamla yazılır: saat 14.30, 3,5 kg, %40.\n- Büyük sayılarda sondan başlanarak üçlü gruplar **nokta** ile, ondalık kısım **virgül** ile ayrılır: 1.250.000; 3,75.\n- Sıra sayıları rakamla iki biçimde yazılır: 3. ya da 3'üncü. İkisini birlikte kullanmak (3.'üncü) yanlıştır. Romen rakamı da kullanılabilir: II. Murat, XX. yüzyıl.\n- Rakamlara gelen ekler kesmeyle ayrılır ve sayının okunuşuna uyar: 1923'te, 5'e, 10'da, %40'ı."
    },
    {
      h: "Kısaltmalar",
      body: "- Kurum, kuruluş ve kavram adlarının kısaltmaları **büyük harfle ve noktasız** yazılır: TDK, TBMM, ABD, TSE.\n- Unvan, adres ve bazı genel kısaltmaların sonuna nokta konur: Prof., Dr., Cad., Sok., vb., vs.\n- Ölçü birimi kısaltmaları noktasız yazılır: m, cm, kg, km.\n- Kısaltmalara gelen ekler kesmeyle ayrılır ve **kısaltmanın okunuşuna** göre seçilir. Harf harf okunan kısaltmalarda son harfin okunuşuna bakılır: TDK'ye (te-de-ke), ABD'de (a-be-de), TBMM'nin (te-be-me-me). Sözcük gibi okunanlarda son heceye bakılır: NATO'ya, TÜBİTAK'ın.\n\n> Dikkat: “TDK'ya” yanlıştır. Kısaltma “te-de-ke” diye okunduğu için ek ince ünlülü olur: TDK'ye."
    },
    {
      h: "Düzeltme işareti (^)",
      body: "Düzeltme işareti üç durumda kullanılır:\n\n1. **Yazılışı aynı, anlamı ve okunuşu farklı sözcükleri ayırt etmek için:**\n\n| İşaretsiz | İşaretli |\n| --- | --- |\n| hala (babanın kız kardeşi) | hâlâ (henüz) |\n| kar (yağış) | kâr (kazanç) |\n| hal (pazar yeri) | hâl (durum) |\n| adet (sayı) | âdet (gelenek) |\n| aşık (aşık kemiği) | âşık (seven) |\n| alem (bayrak) | âlem (dünya, evren) |\n\n2. **Arapça ve Farsçadan gelen sözcüklerde ince g ve k'den sonra gelen a ve u'nun üzerine:** kâğıt, dükkân, rüzgâr, mahkûm.\n3. **Aitlik bildiren î'nin (nispet î'si) üzerine:** millî, resmî, askerî, tarihî. Bu işaret anlamı da değiştirir: “tarihî eser” tarihle ilgili eser, “binanın tarihi” ise o binanın geçmişi demektir.\n\nBağlam: Günlük yazışmalarda düzeltme işareti sık atlanır. Ama bir dilekçede “Hala cevap alamadım.” yazarsan okuyan, “henüz” yerine “babanın kız kardeşi” anlamını da düşünebilir. Doğrusu: “Hâlâ cevap alamadım.”"
    }
  ],
  keyPoints: [
    "Belirli tarih bildiren gün ve ay adları büyük harfle başlar (29 Ekim 1923 Pazartesi); belirsizse küçük yazılır (her pazartesi).",
    "Yer adlarında tür bildiren ikinci sözcük de büyük yazılır: Ağrı Dağı, Van Gölü, Marmara Denizi.",
    "Yön adları yer adının parçasıysa büyük (Doğu Anadolu), değilse küçük yazılır.",
    "Dünya, Güneş, Ay yalnızca gök bilimi bağlamında büyük harfle başlar.",
    "Harfle yazılan sayılar ayrı yazılır (on beş, iki yüz); çek ve senette bitişik yazılır.",
    "Sıra sayısı rakamla 3. ya da 3'üncü biçiminde yazılır; ikisi birlikte kullanılmaz.",
    "Kurum kısaltmaları büyük harfle ve noktasız yazılır; ek okunuşa göre gelir: TDK'ye, NATO'ya.",
    "Düzeltme işareti: hala–hâlâ, kar–kâr, hal–hâl, adet–âdet; kâğıt, dükkân, rüzgâr.",
    "Nispet î'si anlamı değiştirir: tarihî (tarihle ilgili), tarihi (onun tarihi)."
  ],
  pitfalls: [
    "Belirli bir tarih bildirmeyen gün adlarını büyük yazmak: “her Pazartesi” yanlış, “her pazartesi” doğru.",
    "Kısaltmaya eki son harfin yazılışına göre getirmek: “TDK'ya” yanlış, TDK'ye doğru.",
    "Harfle yazılan sayıları bitişik yazmak: “onbeş, ikiyüz” yanlış.",
    "Yön adını her zaman büyük yazmak: “Rüzgâr doğudan esiyor.” cümlesinde doğu küçük yazılır.",
    "Hâlâ sözcüğünden düzeltme işaretini düşürmek ya da babanın kız kardeşi anlamındaki hala'ya işaret koymak."
  ],
  examples: [
    {
      q: "“ankara'da 14 mart 2026 cumartesi günü tdk'nin düzenlediği toplantıda doğu anadolu ağızları konuşuldu.” Bu cümleyi yazım kurallarına göre düzeltiniz.",
      a: "- **Ankara'da:** Cümle başı ve şehir adı olduğu için büyük harfle başlar.\n- **14 Mart 2026 Cumartesi:** Belirli bir tarih bildirildiği için ay ve gün adı büyük yazılır.\n- **TDK'nin:** Kurum kısaltması büyük harfle yazılır; “te-de-ke” diye okunduğu için ek -nin olur.\n- **Doğu Anadolu:** Yön adı burada bir bölge adının parçasıdır, büyük yazılır.\n\nDoğrusu: “Ankara'da 14 Mart 2026 Cumartesi günü TDK'nin düzenlediği toplantıda Doğu Anadolu ağızları konuşuldu.”"
    },
    {
      q: "Bir öğrenci ödev kâğıdına şu notu yazmıştır: “Halam hala gelmedi; dükkanda kar ettiğimiz parayı ona verecektik.” Notu düzeltme işareti bakımından düzeltiniz.",
      a: "- **Halam:** Babanın kız kardeşi anlamında, işaretsiz yazılır; doğru.\n- **hâlâ:** “Henüz” anlamında olduğu için düzeltme işareti alır.\n- **dükkânda:** Farsça kökenli sözcükte ince k'den sonra gelen a'nın üzerine işaret konur.\n- **kâr:** “Kazanç” anlamında olduğu için işaret alır; kar (yağış) ile karışmaz.\n\nDoğrusu: “Halam hâlâ gelmedi; dükkânda kâr ettiğimiz parayı ona verecektik.”"
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki cümlelerin hangisinde büyük harflerin kullanımıyla ilgili bir yanlışlık yapılmıştır?",
      choices: [
        "Atatürk, Samsun'a 19 Mayıs 1919'da çıktı.",
        "Ağrı Dağı, Türkiye'nin en yüksek dağıdır.",
        "Ay, Dünya'nın tek doğal uydusudur.",
        "Babam her cumartesi pazara gider.",
        "Kardeşim her Pazar sabahı kahvaltıyı hazırlar."
      ],
      answer: 4,
      why: "“Her pazar” sözünde belirli bir tarih yoktur; gün adı küçük harfle yazılmalıdır: her pazar sabahı. Diğer cümlelerde belirli tarih, yer adı ve gök bilimi bağlamı doğru biçimde büyük harfle yazılmıştır."
    },
    {
      q: "Okul gazetesine haber yazan bir öğrencinin aşağıdaki cümlelerinden hangisinde sayının yazımı doğrudur?",
      choices: [
        "Maça onbeş bin kişi geldi.",
        "Yarışmada 3.'üncü olduk.",
        "Ankete katılanların %40'ı öğrenciydi.",
        "Kütüphanede ikiyüz yeni kitap var.",
        "Babam bu evi bindokuzyüz doksan yılında almış."
      ],
      answer: 2,
      why: "%40 “yüzde kırk” diye okunur; kırkı biçiminde ek aldığı için %40'ı doğrudur. Harfle yazılan sayılar ayrı yazılmalıdır (on beş, iki yüz, bin dokuz yüz doksan); sıra sayısında nokta ile ek birlikte kullanılmaz (3. ya da 3'üncü)."
    },
    {
      q: "Aşağıdakilerin hangisinde kısaltmaya getirilen ek yanlış yazılmıştır?",
      choices: ["TDK'nin", "ABD'ya", "NATO'ya", "TBMM'de", "THY'nin"],
      answer: 1,
      why: "ABD “a-be-de” diye okunur; son ses e olduğu için ek ince ünlülü olmalıdır: ABD'ye. TDK'nin, TBMM'de ve THY'nin harflerin okunuşuna, NATO'ya ise sözcük gibi okunuşa uygun yazılmıştır."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde düzeltme işareti yanlış kullanılmıştır?",
      choices: [
        "Bu yıl dükkândan iyi kâr ettik.",
        "Hâlâ aynı konuyu konuşuyoruz.",
        "Müzede tarihî eserler sergileniyor.",
        "Hâlam bize akşam yemeğine geldi.",
        "Rüzgâr sabaha kadar esti."
      ],
      answer: 3,
      why: "Babanın kız kardeşi anlamındaki hala sözcüğü düzeltme işaretiyle yazılmaz: Halam bize akşam yemeğine geldi. İşaretli hâlâ “henüz” anlamına gelir. Diğer cümlelerde işaret doğru kullanılmıştır."
    },
    {
      q: "Bir öğrenci, okul müdürlüğüne yazdığı dilekçede şu cümleyi kullanmıştır:\n\n“Okulumuzun Kuzey tarafındaki bahçede her Cuma düzenlenen kitap şenliğine TÜBİTAK'ın da katılmasını istiyoruz.”\n\nBu cümledeki yazım yanlışlarıyla ilgili aşağıdakilerden hangisi doğrudur?",
      choices: [
        "Kuzey ve Cuma sözcükleri küçük harfle başlamalıdır.",
        "Yalnızca Kuzey sözcüğü küçük harfle başlamalıdır.",
        "Yalnızca Cuma sözcüğü küçük harfle başlamalıdır.",
        "TÜBİTAK'ın yerine TÜBİTAK'nın yazılmalıdır.",
        "Cümlede yazım yanlışı yoktur."
      ],
      answer: 0,
      why: "Kuzey burada bir yer adının parçası değildir, yalnızca yön bildirir; “her cuma” ise belirli bir tarih bildirmez. Bu yüzden ikisi de küçük harfle yazılmalıdır. TÜBİTAK sözcük gibi okunduğu ve ünsüzle bittiği için ek doğru yazılmıştır: TÜBİTAK'ın."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Yazım Kuralları I",
      subtitle: "Büyük harf, sayılar, kısaltmalar, düzeltme işareti",
      say: "Merhaba! Yazım kuralları TYT'nin vazgeçilmez sorularındandır. Bu derste büyük harflerin nerede kullanıldığını, sayıların ve kısaltmaların nasıl yazıldığını ve düzeltme işaretinin anlamı nasıl değiştirdiğini güncel Türk Dil Kurumu kurallarıyla öğreneceğiz."
    },
    {
      type: "bullets",
      title: "Büyük harf nerede?",
      items: ["Cümle başı ve özel adlar", "Belirli tarih: 29 Ekim 1923 Pazartesi", "Tür bildiren ikinci sözcük: Van Gölü", "Kurum adları: Türk Dil Kurumu", "Gök bilimi bağlamında: Dünya, Güneş, Ay"],
      say: "Cümleler ve özel adlar büyük harfle başlar. Gün ve ay adları ancak belirli bir tarih bildiriyorsa büyük yazılır. Göl, dağ, deniz gibi tür bildiren ikinci sözcükler de özel adın parçası olduğu için büyük harfle başlar."
    },
    {
      type: "compare",
      title: "Gün adları",
      left: { label: "Büyük harf", items: ["14 Mart 2026 Cumartesi", "Belirli bir tarih var"] },
      right: { label: "Küçük harf", items: ["Her cumartesi koşarım.", "Tekrarlanan, belirsiz zaman"] },
      say: "Aynı sözcük iki farklı biçimde yazılabilir. On dört Mart iki bin yirmi altı Cumartesi dediğimizde belirli bir gün vardır, bu yüzden büyük yazarız. Her cumartesi koşarım dediğimizde ise belirli bir tarih yoktur, küçük harf kullanırız."
    },
    {
      type: "bullets",
      title: "Sayılar",
      items: ["Harfle ayrı: on beş, iki yüz", "Sıra: 3. ya da 3'üncü", "Büyük sayılar: 1.250.000", "Ondalık: 3,75", "Ek okunuşa göre: 1923'te"],
      say: "Harfle yazılan sayılar ayrı yazılır: on beş, iki yüz elli. Sıra sayısını rakamla yazarken ya nokta ya da kesmeyle ek kullanırız, ikisini birden kullanmayız. Büyük sayılarda üçlü grupları nokta ile, ondalık kısmı virgülle ayırırız."
    },
    {
      type: "bullets",
      title: "Kısaltmalar",
      items: ["Kurum kısaltması: büyük harf, noktasız", "Ek okunuşa göre: TDK'ye, NATO'ya", "Unvan ve adres: Prof., Dr., Cad.", "Ölçü birimleri noktasız: cm, kg"],
      say: "Kurum ve kuruluş kısaltmaları büyük harfle ve noktasız yazılır. Ek getirirken kısaltmanın nasıl okunduğuna bakarız. Te de ke diye okunan kısaltmaya ye eki, nato diye okunan kısaltmaya ise ya eki gelir. Unvan ve adres kısaltmalarının sonuna nokta konur."
    },
    {
      type: "compare",
      title: "Düzeltme işareti anlamı değiştirir",
      left: { label: "İşaretsiz", items: ["hala: babanın kız kardeşi", "kar: yağış", "hal: pazar yeri", "tarihi: onun tarihi"] },
      right: { label: "İşaretli", items: ["hâlâ: henüz", "kâr: kazanç", "hâl: durum", "tarihî: tarihle ilgili"] },
      say: "Düzeltme işareti çoğu zaman anlamı ayırt eder. Hala babanın kız kardeşidir, işaretli hâlâ ise henüz demektir. Kar yağar ama kâr edilir. Sözcük sonundaki işaretli i ise aitlik bildirir: tarihî eser, tarihle ilgili eser demektir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Belirli tarihte gün ve ay büyük", "Harfle sayılar ayrı yazılır", "Kısaltmaya ek okunuşa göre gelir", "hâlâ, kâr, hâl, tarihî: anlam ayırt eder"],
      say: "Özetleyelim: Gün ve ay adları belirli bir tarihte büyük yazılır. Harfle yazılan sayılar ayrıdır. Kısaltmaya ek, okunuşuna göre gelir. Düzeltme işareti anlamı ayırt eder. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "tr-dil1-yazim",
  id: "tr-yazim-birlesik-de-ki-mi",
  title: "Yazım Kuralları II: Birleşik Sözcükler, de/da, ki, mi",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Birleşik ve ayrı yazılan sözcüklerin kurallarını, bağlaç de ile hâl eki -de'yi, ki'nin üç türünü ve soru eki mi'nin yazımını örneklerle ayırt etmeyi öğreneceksin.",
  goals: [
    "Birleşik sözcüklerin bitişik ya da ayrı yazılma gerekçelerini açıklar.",
    "Bağlaç olan de ile hâl eki -de'yi cümledeki işlevine göre ayırt eder.",
    "ki'nin bağlaç, sıfat yapan ek ve ilgi zamiri türlerini karşılaştırır.",
    "Soru eki mi'yi kurallara uygun yazar ve yazım yanlışlarını düzeltir."
  ],
  sections: [
    {
      h: "Birleşik sözcükler: bitişik mi, ayrı mı?",
      body: "**Bitişik yazılanlar:**\n\n- Birleşirken ses düşmesi ya da türemesi olanlar: kahvaltı, cumartesi, niçin, kaybolmak, affetmek, hissetmek, reddetmek, seyretmek, sabretmek.\n- Anlamca kaynaşıp kalıplaşmış birleşik adlar: hanımeli, aslanağzı, bilgisayar, ayakkabı, başöğretmen.\n- -hane, -name, -zede ile kurulanlar: hastane, seyahatname, depremzede.\n- Tasvir fiilleri (-ebilmek, -ivermek, -edurmak, -ekalmak, -eyazmak): gelebilmek, yazıvermek, bakakalmak, düşeyazmak.\n- Bir, her, hiç ile kalıplaşanlar: biraz, birçok, birkaç, birtakım, birbiri, birdenbire, herkes, herhangi, hiçbir.\n\n**Ayrı yazılanlar:**\n\n- Ses olayı olmadan etmek, olmak ile kurulanlar: yardım etmek, kabul etmek, dans etmek, hasta olmak.\n- bir şey, her şey, hiçbir şey, her biri, hiç kimse.\n- değil ve değil mi her zaman ayrı yazılır.\n- İkilemeler: yavaş yavaş, çoluk çocuk."
    },
    {
      h: "Bağlaç de ile hâl eki -de",
      body: "TYT'nin en klasik yazım sorusu budur. İkisini şu tabloyla ayırt et:\n\n| Ölçüt | Bağlaç de/da | Hâl eki -de/-da/-te/-ta |\n| --- | --- | --- |\n| Yazımı | Ayrı | Bitişik |\n| Sertleşme | Asla: kitap da | Olur: kitapta |\n| Özel adla | Kesme yok: Ayşe de | Kesmeyle: Ayşe'de |\n| Çıkarınca | Cümle bozulmaz | Cümle bozulur |\n| Anlamı | dahi, bile, ve; pekiştirme | bulunma, yer, zaman |\n\nBağlaç de ünlü uyumuna uyar (kuş da, gül de) ama hiçbir zaman “te, ta” olmaz.\n\n**Çıkarma testi:** “Evde kaldım.” cümlesinden de'yi atarsan “Ev kaldım.” olur; cümle bozulur, demek ki bu hâl ekidir. “Ev de satıldı.” cümlesinden atarsan “Ev satıldı.” olur; anlam daralır ama cümle kurulu kalır, demek ki bu bağlaçtır.\n\n> Bağlam: Mesajlaşırken en sık yapılan hata “Bende geliyorum.” yazmaktır. de'yi çıkar: “Ben geliyorum.” Cümle anlamlı kaldığı için doğrusu “Ben de geliyorum.”"
    },
    {
      h: "ki'nin üç türü",
      body: "1. **Bağlaç ki:** Ayrı yazılır; cümleleri ya da sözleri bağlar: “Duydum ki gidiyormuşsun.”, “Öyle yorulmuştum ki hemen uyudum.” Şu kalıplaşmış sözcüklerde bitişik yazılır: belki, çünkü, hâlbuki, mademki, meğerki, oysaki, sanki.\n2. **Sıfat yapan -ki:** Bitişik yazılır; bulunma hâli ekinden (-de) ya da zaman bildiren sözcüklerden sonra gelir ve bir ismi niteler: masadaki kitap, yarınki sınav, akşamki maç.\n3. **İlgi zamiri -ki:** Bitişik yazılır; ilgi ekinden (-in) sonra gelir ve ismin yerini tutar: benimki, seninki, Ayşe'ninki, bizimkiler.\n\nEk olan -ki ünlü uyumuna uymaz (akşamki, yarınki); yalnızca bugünkü, dünkü ve öbürkü sözcüklerinde -kü olur.\n\n**Test:** Ayrı yazılan ki'yi çıkardığında cümle anlamlı kalıyorsa bağlaçtır. Ek olan -ki ise sözcüğün parçasıdır: isim önündeyse (masadaki kitap) sıfat yapar, ismin yerini tutuyorsa (seninki) zamirdir."
    },
    {
      h: "Soru eki mi",
      body: "- Soru eki her zaman **ayrı** yazılır ve ünlü uyumuna uyar: mı, mi, mu, mü. “Okul mu?”, “Geldi mi?”\n- mi'den sonra gelen ekler mi'ye **bitişik** yazılır: “Geliyor musun?”, “Hazır mısınız?”, “Gelecek miydi?”\n- mi soru dışında pekiştirme için de kullanılır: “Güzel mi güzel bir gün.” Bu durumda soru işareti konmaz.\n- mi, “-ince” anlamında zaman da bildirebilir: “Eve geldi mi hemen uyur.” Soru olmadığı için burada da soru işareti konmaz.\n\n> TYT'de nasıl sorulur? Bir paragrafta numaralanmış sözcükler verilir ve hangisinde de, ki ya da mi'nin yazımının yanlış olduğu sorulur. Her birinde çıkarma testini uygula."
    }
  ],
  keyPoints: [
    "Ses olayına uğrayan birleşik sözcükler bitişik yazılır: kahvaltı, kaybolmak, affetmek, hissetmek.",
    "Ses olayı yoksa etmek ve olmak ayrı yazılır: yardım etmek, kabul etmek, hasta olmak.",
    "Tasvir fiilleri bitişik yazılır: gelebilmek, yazıvermek, bakakalmak, düşeyazmak.",
    "biraz, birçok, birkaç, birtakım, hiçbir bitişik; bir şey, her şey, hiç kimse ayrı yazılır.",
    "Bağlaç de ayrı yazılır, sertleşmez, kesmeyle ayrılmaz; çıkarılınca cümle bozulmaz.",
    "Hâl eki -de bitişik yazılır; sert ünsüzden sonra -te/-ta olur.",
    "ki: bağlaç ayrı; sıfat yapan -ki (evdeki) ve ilgi zamiri -ki (seninki) bitişik yazılır.",
    "Ek olan -ki uyuma girmez; istisnalar: bugünkü, dünkü, öbürkü.",
    "mi ayrı yazılır ve uyuma uyar; sonraki ekler ona bitişir: geliyor musun."
  ],
  pitfalls: [
    "“Bende geldim” yazmak: de'yi çıkarınca “Ben geldim” anlamlı kaldığı için doğrusu “Ben de geldim”.",
    "Bağlaç de'yi sert ünsüzden sonra “ta, te” yazmak: “kitap ta” yanlış, “kitap da” doğru.",
    "belki, çünkü, sanki, mademki, oysaki sözcüklerindeki ki'yi ayırmak.",
    "mi'yi bitiştirmek (“geliyormusun”) ya da kişi ekini mi'den ayırmak (“geliyor mu sun”).",
    "“Herşey, birşey” yazmak; doğrusu her şey, bir şey."
  ],
  examples: [
    {
      q: "“Kardeşimde bu kitabı okudu; kitaptada güzel bir öykü var ki herkes çok sevmiş.” cümlesindeki yazım yanlışlarını düzeltiniz.",
      a: "- **Kardeşimde:** de'yi çıkar: “Kardeşim bu kitabı okudu.” Cümle bozulmuyor, bu bağlaçtır: **Kardeşim de**.\n- **kitaptada:** Burada iki ayrı unsur var. “Kitapta” bulunma hâli eki alır ve bitişik kalır; ardından gelen da bağlaçtır, ayrı yazılır: **kitapta da**.\n- **var ki:** Bağlaç olan ki zaten ayrı yazılmıştır; doğrudur.\n\nDoğrusu: “Kardeşim de bu kitabı okudu; kitapta da güzel bir öykü var ki herkes çok sevmiş.”"
    },
    {
      q: "“Masadaki kitap benim, seninki çantada. Biliyorum ki geç kalacaksın.” Bu cümlelerdeki ki'lerin türlerini belirleyiniz.",
      a: "- **masadaki:** Bulunma hâli ekinden sonra gelmiş, kitap ismini niteliyor: sıfat yapan -ki.\n- **seninki:** İlgi ekinden sonra gelmiş, “senin kitabın” sözünün yerini tutuyor: ilgi zamiri.\n- **Biliyorum ki:** Ayrı yazılmış; çıkarınca “Biliyorum, geç kalacaksın.” cümlesi anlamlı kalıyor: bağlaç."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki cümlelerin hangisinde de'nin yazımıyla ilgili bir yanlışlık yapılmıştır?",
      choices: [
        "Bu akşam bizde kalabilirsin, annemde çok sevinir.",
        "Okulda da aynı konuyu işledik.",
        "Sınavı kazanan Elif de çok çalışmıştı.",
        "Kitap da defter de çantada duruyor.",
        "Ahmet'te bu kitaptan bir tane daha var."
      ],
      answer: 0,
      why: "“Annemde” sözcüğündeki de bağlaçtır; çıkarınca “annem çok sevinir” anlamlı kalır. Bu yüzden ayrı yazılmalıdır: annem de. “Bizde” ve “Ahmet'te” sözcüklerinde ise bulunma hâli eki vardır; bitişik yazılmaları doğrudur."
    },
    {
      q: "Aşağıdaki sözcüklerden hangisinin yazımı yanlıştır?",
      choices: ["kaybolmak", "yardım etmek", "hissetmek", "birkaç", "herşey"],
      answer: 4,
      why: "Her şey ayrı yazılır. Kaybolmak ve hissetmek ses olayı olduğu için bitişik, yardım etmek ses olayı olmadığı için ayrı, birkaç ise kalıplaştığı için bitişik yazılır."
    },
    {
      q: "“Dünkü toplantıda bizimkiler de vardı; salon öyle kalabalıktı ki oturacak yer bulamadık.” Bu cümledeki ki'lerle ilgili aşağıdakilerden hangisi doğrudur?",
      choices: [
        "Üçü de ilgi zamiridir.",
        "Dünkü sözcüğü “dünki” biçiminde yazılmalıdır.",
        "Bizimkiler sözcüğündeki ki, sıfat yapan ektir.",
        "Dünkü sözcüğünde sıfat yapan ek, bizimkiler sözcüğünde ilgi zamiri, “kalabalıktı ki” sözünde bağlaç vardır.",
        "“Kalabalıktı ki” sözündeki ki bitişik yazılmalıdır."
      ],
      answer: 3,
      why: "Dünkü, toplantı ismini niteleyen sıfat yapan -ki'yi taşır ve uyuma giren istisnalardandır. Bizimkiler, ilgi ekinden sonra gelen ve ismin yerini tutan ilgi zamiridir. “Öyle kalabalıktı ki” sözündeki ki ise iki cümleyi bağlayan bağlaçtır ve ayrı yazılır."
    },
    {
      q: "Ece, arkadaşına şu mesajı göndermiştir:\n\n“Yarın sinemaya gidiyormusun? Bende gelmek istiyorum. Bilet aldınmı?”\n\nMesajın yazım kurallarına uygun biçimi aşağıdakilerden hangisidir?",
      choices: [
        "Yarın sinemaya gidiyor musun? Bende gelmek istiyorum. Bilet aldın mı?",
        "Yarın sinemaya gidiyor mu sun? Ben de gelmek istiyorum. Bilet aldın mı?",
        "Yarın sinemaya gidiyor musun? Ben de gelmek istiyorum. Bilet aldın mı?",
        "Yarın sinemaya gidiyormusun? Ben de gelmek istiyorum. Bilet aldın mı?",
        "Yarın sinemaya gidiyor musun? Ben de gelmek istiyorum. Bilet aldınmı?"
      ],
      answer: 2,
      why: "Soru eki mi ayrı yazılır, kendisinden sonraki kişi eki ona bitişir: gidiyor musun, aldın mı. “Bende” sözcüğündeki de bağlaçtır; çıkarınca cümle anlamlı kaldığı için ayrı yazılır: ben de."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde ki'nin yazımı yanlıştır?",
      choices: [
        "Sanki her şey dün olmuş gibi.",
        "Madem ki gelmeyecektin, neden söz verdin?",
        "Duydum ki yeni bir kitap yazıyormuşsun.",
        "Odadaki saat yine geri kalmış.",
        "Benim kalemim kırıldı, seninkini verir misin?"
      ],
      answer: 1,
      why: "Mademki kalıplaşmış bir bağlaçtır ve bitişik yazılır. Sanki de bitişiktir; “duydum ki” sözündeki bağlaç ki ayrı, odadaki (sıfat yapan -ki) ve seninkini (ilgi zamiri) sözcüklerindeki ekler ise doğru biçimde bitişik yazılmıştır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Yazım Kuralları II",
      subtitle: "Birleşik sözcükler, de, ki ve mi",
      say: "Merhaba! Bu derste yazımın en çok karıştırılan konularına bakacağız: birleşik sözcükler, bağlaç olan de ile hâl eki, ki'nin üç türü ve soru eki mi. Her birinde işini kolaylaştıracak basit bir test yöntemi öğreneceksin."
    },
    {
      type: "compare",
      title: "Birleşik sözcükler",
      left: { label: "Bitişik", items: ["Ses olayı var: kahvaltı, affetmek", "Tasvir fiili: gelebilmek", "Kalıplaşmış: birkaç, hiçbir", "hastane, depremzede"] },
      right: { label: "Ayrı", items: ["Ses olayı yok: yardım etmek", "bir şey, her şey", "hiç kimse", "değil, değil mi"] },
      say: "Etmek ve olmak ile kurulan birleşik fiillerde bir ses olayı varsa bitişik yazarız: affetmek, kaybolmak. Ses olayı yoksa ayrı yazarız: yardım etmek, kabul etmek. Bir şey ve her şey ayrı, birkaç ve hiçbir ise bitişik yazılır."
    },
    {
      type: "compare",
      title: "Bağlaç de mi, hâl eki mi?",
      left: { label: "Bağlaç de", items: ["Ayrı yazılır", "Sertleşmez: kitap da", "Kesme almaz: Ayşe de", "Çıkarınca cümle bozulmaz"] },
      right: { label: "Hâl eki -de", items: ["Bitişik yazılır", "Sertleşir: kitapta", "Özel adda kesme: Ayşe'de", "Çıkarınca cümle bozulur"] },
      say: "Bağlaç olan de ayrı yazılır ve sert ünsüzden sonra bile de ya da da olarak kalır. Hâl eki ise bitişiktir ve kitapta örneğindeki gibi sertleşebilir. En kolay test şu: de'yi cümleden çıkar. Cümle anlamlı kalıyorsa o bir bağlaçtır, ayrı yazmalısın."
    },
    {
      type: "bullets",
      title: "ki'nin üç türü",
      items: ["Bağlaç, ayrı: Duydum ki gelmişsin.", "Sıfat yapan, bitişik: masadaki kitap", "İlgi zamiri, bitişik: benimki, seninki", "Hep bitişik: belki, çünkü, sanki, mademki"],
      say: "Ki bağlaç olduğunda ayrı yazılır. Bulunma ekinden ya da zaman sözcüğünden sonra gelip ismi niteliyorsa sıfat yapan ektir ve bitişiktir. Benimki, seninki gibi ismin yerini tutuyorsa ilgi zamiridir, o da bitişiktir. Belki, çünkü, sanki gibi kalıplaşmış sözcükler ise hep bitişik yazılır."
    },
    {
      type: "bullets",
      title: "Soru eki mi",
      items: ["Ayrı yazılır: geldi mi", "Uyuma uyar: mı, mi, mu, mü", "Sonraki ekler bitişir: geliyor musun", "Soru yoksa soru işareti yok: Geldi mi uyur."],
      say: "Soru eki mi her zaman ayrı yazılır ve ünlü uyumuna uyar. Ondan sonra gelen kişi ekleri ise mi'ye bitişir; geliyor musun gibi. Eve geldi mi hemen uyur cümlesinde soru anlamı olmadığı için soru işareti koymayız."
    },
    {
      type: "example",
      title: "Mesajı düzelt",
      q: "“Bende geliyorum, sende gelecekmisin?”",
      a: "“Ben de geliyorum, sen de gelecek misin?”",
      say: "Bu mesajda üç yanlış var. Ben ve sen sözcüklerinden sonraki de bağlaçtır, çünkü çıkarınca cümle bozulmaz; ayrı yazılır. Soru eki mi de ayrı yazılmalı, kişi eki ise ona bitişmeli: gelecek misin."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Ses olayı varsa bitişik", "Bağlaç de ayrı, hâl eki bitişik", "ki: bağlaç ayrı, ekler bitişik", "mi ayrı, sonraki ekler bitişik"],
      say: "Özetleyelim: Birleşik sözcükte ses olayı varsa bitişik yazarız. Bağlaç de ayrı, hâl eki bitişiktir. Ki bağlaç ise ayrı, ek ise bitişiktir. Mi ayrı yazılır, sonraki ekler ona bitişir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "tr-dil1-yazim",
  id: "tr-noktalama-isaretleri",
  title: "Noktalama İşaretleri",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Nokta, virgül, noktalı virgül, iki nokta, üç nokta, soru ve ünlem işareti, kesme işareti, tırnak, kısa ve uzun çizgi, yay ayraç ve eğik çizginin kullanıldığı yerleri öğreneceksin.",
  goals: [
    "Noktalama işaretlerinin cümleye kattığı anlamı yorumlar.",
    "Bir metinde eksik ya da yanlış kullanılan noktalama işaretini belirler.",
    "Virgül ile noktalı virgülün ve kesme işaretinin kullanıldığı ve kullanılmadığı durumları karşılaştırır.",
    "Bir metindeki numaralı yerlere uygun noktalama işaretini yerleştirir."
  ],
  sections: [
    {
      h: "Nokta, virgül ve noktalı virgül",
      body: "**Nokta (.)** tamamlanmış cümlenin sonuna, bazı kısaltmaların sonuna (Prof., vb.), sıra bildiren rakamlardan sonra (3. sınıf), tarihlerde gün, ay ve yıl arasına (28.11.2026), saat ile dakika arasına (14.30) konur.\n\n**Virgül (,)** şu yerlerde kullanılır:\n\n- Eş görevli sözcük ve sözcük grupları arasında: “Kitap, defter, kalem aldı.”\n- Sıralı cümleler arasında: “Kapıyı açtı, içeri girdi.”\n- Hitaplardan sonra: “Sevgili dostum, seni çok özledim.”\n- Evet, hayır, peki gibi sözlerden sonra: “Evet, yarın geliyorum.”\n- Ara söz ve ara cümleleri ayırmak için: “Ahmet, sınıfın en sessiz öğrencisi, ödülü aldı.”\n- Yüklemden uzak düşen özneyi belirtmek için: “Yazar, yıllar önce ayrıldığı köyüne dönüp çocukluğunu anlatan bir roman yazdı.”\n- Tırnak içine alınmayan aktarma cümlelerinden sonra: “Yarın gelirim, dedi.”\n- Anlam karışıklığını önlemek için: “Genç, kızın elinden tuttu.”\n\nİkilemelerin arasına virgül **konmaz**: yavaş yavaş, güle güle.\n\n**Noktalı virgül (;)** virgüllerle ayrılmış farklı grupları ve ögeleri arasında virgül bulunan sıralı cümleleri birbirinden ayırır: “Pazardan elma, armut, ayva; marketten un, şeker, tuz aldık.”"
    },
    {
      h: "İki nokta, üç nokta, soru ve ünlem işareti",
      body: "**İki nokta (:)** kendisinden sonra örnek verilecek ya da açıklama yapılacak cümlenin sonuna konur: “Pazardan şunları aldım: elma, armut, üzüm.” Doğrudan aktarılacak sözden önce de kullanılır: Atatürk şöyle der: “Dünyada her şey için, medeniyet için, hayat için, muvaffakiyet için en hakiki mürşit ilimdir, fendir.” Tiyatro metinlerinde konuşanın adından sonra da konur. İki noktadan sonra cümle geliyorsa büyük, sözcükler sıralanıyorsa küçük harfle başlanır.\n\n**Üç nokta (...)** tamamlanmamış cümlelerin sonuna (“Bir gün dönersen...”), söylenmek istenmeyen ya da kaba sözlerin yerine, alıntıda atlanan bölümlere ve sıralamanın sürüp gidebileceğini göstermek için konur.\n\n**Soru işareti (?)** soru bildiren cümle ya da sözlerin sonuna konur. Yay ayraç içinde kullanılırsa **şüphe** bildirir: “Şair 1500 (?) yılında doğmuş.” Soru sözü bulunduğu hâlde soru anlamı taşımayan cümlelere konmaz: “Neden geldiğini bilmiyorum.”\n\n**Ünlem işareti (!)** sevinç, korku, şaşkınlık, acı gibi duyguları; seslenme, uyarı ve emir bildiren sözlerden sonra konur: “Eyvah!”, “Dikkat!” Yay ayraç içinde kullanılırsa **alay ya da küçümseme** bildirir: “Çok dakik (!) arkadaşımız yine geç kaldı.”"
    },
    {
      h: "Kesme işareti (')",
      body: "- Özel adlara gelen iyelik, hâl ve bildirme ekleri kesmeyle ayrılır: Ankara'da, Ayşe'nin, Yunus Emre'yi.\n- Kısaltmalara ve rakamlara gelen ekler kesmeyle ayrılır: TDK'nin, 1923'te.\n- Kurum, kuruluş ve iş yeri adlarına gelen ekler kesmeyle **ayrılmaz**: Türk Dil Kurumuna, Türkiye Büyük Millet Meclisinin.\n- Özel adlara gelen **yapım ekleri ve çokluk eki** ile bunlardan sonra gelen ekler kesmeyle ayrılmaz: Türkçe, Türkçenin, Avrupalı, Ahmetler.\n- Cins adlara gelen ekler kesmeyle ayrılmaz: okulda, kitabı."
    },
    {
      h: "Tırnak, çizgiler, ayraç ve eğik çizgi",
      body: "- **Tırnak işareti (“ ”):** Başkasından aynen aktarılan sözleri ve özellikle vurgulanmak istenen sözleri gösterir. Cümle içinde geçen eser adları da tırnak içine alınabilir.\n- **Kısa çizgi (-):** Satır sonuna sığmayan sözcük bölünürken konur. Sözcükler arasında “ve, ile, ila, -den … -e” anlamı verir: Ankara-İstanbul yolu, 1914-1918 yılları. Dil bilgisinde kök ve ekleri göstermek için de kullanılır: gel-, -lik.\n- **Uzun çizgi (—):** Yazıda satır başına alınan konuşmaları göstermek için konur.\n- **Yay ayraç ( ):** Cümledeki bir sözü açıklamak, tiyatroda konuşanın hareketlerini göstermek, alıntının kaynağını belirtmek için ve madde işaretlerinden sonra, 1) ve a) gibi, kullanılır. İçindeki soru işareti şüphe, ünlem alay bildirir.\n- **Eğik çizgi (/):** Şiir dizeleri yan yana yazılırken, adreslerde apartman ve daire numarası arasında (23/5), tarihlerde (28/11/2026) ve kesirlerde (3/4) kullanılır.\n\n> TYT'de nasıl sorulur? Genellikle bir paragraftaki numaralı yerlere hangi işaretlerin getirileceği sorulur. Önce cümlenin bitip bitmediğine bak; sonra virgüllü gruplar, açıklama ve alıntı gibi özel durumları ara."
    }
  ],
  keyPoints: [
    "Virgül: eş görevli sözcükler, sıralı cümleler, hitap, ara söz, tırnaksız aktarma; ikilemeler arasına konmaz.",
    "Noktalı virgül: virgüllerle ayrılmış farklı grupları ve ögeleri arasında virgül olan sıralı cümleleri ayırır.",
    "İki nokta: örnek, açıklama ve doğrudan aktarmadan önce; ardından cümle gelirse büyük harfle başlanır.",
    "Üç nokta: tamamlanmamış cümle, söylenmek istenmeyen söz, sürüp gidebilecek sıralama.",
    "Ayraç içinde (?) şüphe, (!) alay ya da küçümseme bildirir.",
    "Soru sözü olsa bile soru anlamı taşımayan cümleye soru işareti konmaz.",
    "Kesme: özel ad, kısaltma ve rakamlara gelen ekler ayrılır; kurum adlarına, yapım ve çokluk eklerine konmaz (Türkçenin).",
    "Kısa çizgi: satır sonu bölme, aralık (1914-1918), kök ve ek gösterme; uzun çizgi: satır başındaki konuşmalar.",
    "Eğik çizgi: yan yana yazılan dizeler, adres numaraları, tarihler, kesirler."
  ],
  pitfalls: [
    "İkilemelerin arasına virgül koymak: “yavaş, yavaş” yanlış, “yavaş yavaş” doğru.",
    "Kurum adına kesme koymak: “Türk Dil Kurumu'na” yerine “Türk Dil Kurumuna” yazılır.",
    "Yapım eki almış özel adlara kesme koymak: “Türkçe'nin, Avrupa'lı” yanlış.",
    "Soru sözü bulunan ama soru sormayan cümleye soru işareti koymak: “Neden geldiğini bilmiyorum.”",
    "Virgüllü gruplar ya da cümleler yokken noktalı virgül kullanmak."
  ],
  examples: [
    {
      q: "Aşağıdaki metinde numaralı yerlere uygun noktalama işaretlerini getiriniz.\n\nYarın erken kalkacağım (1) dedi Ahmet (2) Çantasına şunları koydu (3) su, harita ve el feneri (4)",
      a: "1. **Virgül:** Tırnak içine alınmamış aktarma cümlesinden sonra virgül konur.\n2. **Nokta:** Cümle tamamlanmıştır.\n3. **İki nokta:** Ardından bir sıralama gelecektir. Sıralanan sözler cümle olmadığı için küçük harfle başlar.\n4. **Nokta:** Cümle bitmiştir.\n\nDoğrusu: Yarın erken kalkacağım, dedi Ahmet. Çantasına şunları koydu: su, harita ve el feneri."
    },
    {
      q: "“Türk Dil Kurumu'nun yayımladığı sözlükte Türkçe'nin zenginliği açıkça görülüyor; sözlüğü 2026'da sınıfça inceledik.” Bu cümledeki kesme işareti yanlışlarını düzeltiniz.",
      a: "- **Türk Dil Kurumu'nun → Türk Dil Kurumunun:** Kurum adlarına gelen ekler kesmeyle ayrılmaz.\n- **Türkçe'nin → Türkçenin:** Türkçe, Türk özel adına -çe yapım eki gelerek türemiştir; yapım eki almış özel adlara gelen ekler kesmeyle ayrılmaz.\n- **2026'da:** Rakama gelen ek kesmeyle ayrılır; doğrudur.\n\nDoğrusu: “Türk Dil Kurumunun yayımladığı sözlükte Türkçenin zenginliği açıkça görülüyor; sözlüğü 2026'da sınıfça inceledik.”"
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki cümlelerin hangisinde virgül yanlış kullanılmıştır?",
      choices: [
        "Evet, bu akşam size geleceğiz.",
        "Kitaplarını, defterlerini, kalemlerini çantasına yerleştirdi.",
        "Sevgili öğrenciler, sınav saat 10.00'da başlayacak.",
        "Kar yavaş, yavaş yağmaya başladı.",
        "Yarın sınav var, dedi öğretmen."
      ],
      answer: 3,
      why: "İkilemelerin arasına virgül konmaz: yavaş yavaş. Diğer cümlelerde virgül; evet sözünden sonra, eş görevli sözcükler arasında, hitaptan sonra ve tırnak içine alınmayan aktarmadan sonra doğru kullanılmıştır."
    },
    {
      q: "Babam pazardan elma, armut, ayva (I) marketten un, şeker, tuz aldı (II) Eve gelince bize şunu söyledi (III) Bu hafta herkes bir yemek yapacak.\n\nBu metinde numaralı yerlere sırasıyla hangi noktalama işaretleri getirilmelidir?",
      choices: [
        "virgül, nokta, iki nokta",
        "noktalı virgül, nokta, iki nokta",
        "noktalı virgül, virgül, üç nokta",
        "virgül, noktalı virgül, nokta",
        "iki nokta, nokta, virgül"
      ],
      answer: 1,
      why: "(I) Virgüllerle ayrılmış iki farklı grup (pazardan ve marketten alınanlar) noktalı virgülle ayrılır. (II) Cümle bittiği için nokta konur. (III) Ardından açıklama niteliğinde bir cümle geldiği için iki nokta konur; bu cümle büyük harfle başlar."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde kesme işaretinin kullanımı yanlıştır?",
      choices: [
        "Haberi TRT'den öğrendik.",
        "Yaz tatilinde Trabzon'a gittik.",
        "Türk Dil Kurumu'nun yeni sözlüğü çıktı.",
        "1999'da büyük bir deprem yaşandı.",
        "Türkçenin söz varlığı çok zengindir."
      ],
      answer: 2,
      why: "Kurum ve kuruluş adlarına gelen ekler kesmeyle ayrılmaz: Türk Dil Kurumunun. Kısaltmaya (TRT'den), özel ada (Trabzon'a) ve rakama (1999'da) gelen ekler kesmeyle ayrılır; yapım eki almış Türkçe sözcüğüne gelen ek ise ayrılmaz."
    },
    {
      q: "Bir mizah dergisinde şu cümle yer alıyor: “Çok dakik (!) arkadaşımız toplantıya yine bir saat geç geldi.” Bu cümlede yay ayraç içindeki ünlem işaretinin işlevi nedir?",
      choices: [
        "Söylenen sözün tersinin kastedildiğini, alay edildiğini göstermek",
        "Bilginin doğruluğundan şüphe edildiğini göstermek",
        "Bir seslenmeyi belirtmek",
        "Cümlenin tamamlanmadığını göstermek",
        "Önceki sözü açıklamak"
      ],
      answer: 0,
      why: "Yay ayraç içindeki ünlem işareti alay ya da küçümseme bildirir. Bir saat geç gelen birine “çok dakik” denmesi, sözün tersinin kastedildiğini gösterir. Şüphe bildirmek için ayraç içinde soru işareti kullanılır."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde soru işaretinin kullanılması yanlıştır?",
      choices: [
        "Yarın bize gelecek misin?",
        "Bu kitabı kim yazdı?",
        "Şair, 1500 (?) yılında doğmuş.",
        "Sınav ne zaman başlıyor?",
        "Onun neden bu kadar üzgün olduğunu bilmiyorum?"
      ],
      answer: 4,
      why: "Son cümlede “neden” soru sözü bulunsa da cümle soru sormaz, bir bilgi bildirir; bu yüzden soru işareti değil nokta konmalıdır. Ayraç içindeki soru işareti ise doğum tarihinin kesin olmadığını, yani şüpheyi gösterir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Noktalama İşaretleri",
      subtitle: "Yazının nefes alma yerleri",
      say: "Merhaba! Noktalama işaretleri konuşmadaki duraklamayı, vurguyu ve tonu yazıya taşır. Bu derste on üç işaretin nerede kullanıldığını ve TYT'de en çok karıştırılan durumları göreceğiz."
    },
    {
      type: "bullets",
      title: "Virgül nerede?",
      items: ["Eş görevli sözcükler arasında", "Sıralı cümleler arasında", "Hitaptan ve evet, hayır sözlerinden sonra", "Ara sözleri ayırmak için", "Tırnaksız aktarmadan sonra: Gelirim, dedi.", "İkilemelerde virgül yok"],
      say: "Virgül eş görevli sözcükleri ve sıralı cümleleri ayırır. Hitaptan, evet ve hayır gibi sözlerden sonra da kullanılır. Ara sözleri iki virgülle ayırırız. Ama dikkat: yavaş yavaş gibi ikilemelerin arasına virgül konmaz."
    },
    {
      type: "compare",
      title: "Virgül mü, noktalı virgül mü?",
      left: { label: "Virgül", items: ["Elma, armut, ayva aldı.", "Tek grup sıralanır"] },
      right: { label: "Noktalı virgül", items: ["Pazardan elma, armut; marketten un, tuz aldı.", "Virgüllü grupları ayırır"] },
      say: "Tek bir grup sıralanıyorsa virgül yeterlidir. Ama cümlede virgüllerle ayrılmış birden çok grup varsa bu grupları birbirinden noktalı virgülle ayırırız. Böylece okuyucu hangi sözcüğün hangi gruba ait olduğunu karıştırmaz."
    },
    {
      type: "bullets",
      title: "İki nokta ve üç nokta",
      items: ["İki nokta: örnek, açıklama, aktarmadan önce", "Ardından cümle gelirse büyük harf", "Üç nokta: yarım kalan cümle", "Söylenmek istenmeyen söz ve süren sıralama"],
      say: "İki nokta, kendisinden sonra örnek ya da açıklama geleceğini haber verir; ardından tam bir cümle geliyorsa büyük harfle başlarız. Üç nokta ise yarım bırakılan cümlelerde, söylenmek istenmeyen sözlerin yerinde ve sıralamanın sürüp gidebileceğini göstermek için kullanılır."
    },
    {
      type: "compare",
      title: "Kesme işareti",
      left: { label: "Konur", items: ["Özel ad: Ankara'da", "Kısaltma: TDK'nin", "Rakam: 1923'te"] },
      right: { label: "Konmaz", items: ["Kurum adı: Türk Dil Kurumuna", "Yapım eki: Türkçenin, Avrupalı", "Çokluk eki: Ahmetler"] },
      say: "Kesme işareti özel adlara, kısaltmalara ve rakamlara gelen ekleri ayırır. Ama kurum ve kuruluş adlarına gelen ekler kesmeyle ayrılmaz. Özel ada yapım eki ya da çokluk eki gelmişse de kesme kullanmayız; bu yüzden Türkçenin sözcüğünde kesme yoktur."
    },
    {
      type: "bullets",
      title: "Çizgiler, ayraç, eğik çizgi",
      items: ["Kısa çizgi: 1914-1918, Ankara-İzmir yolu", "Uzun çizgi: satır başındaki konuşmalar", "Yay ayraç: açıklama, (?) şüphe, (!) alay", "Eğik çizgi: yan yana dizeler, 28/11/2026"],
      say: "Kısa çizgi iki yer ya da iki tarih arasındaki aralığı gösterir. Uzun çizgi, romanlarda satır başına alınan konuşmaların önüne konur. Yay ayraç açıklama yapar; içine soru işareti konursa şüphe, ünlem konursa alay anlatır. Eğik çizgi ise yan yana yazılan dizeleri ve tarihlerdeki gün, ay, yıl bilgisini ayırır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["İkilemede virgül yok", "Virgüllü gruplar arasında noktalı virgül", "Kurum adına kesme yok", "(?) şüphe, (!) alay"],
      say: "Özetleyelim: İkilemelerin arasına virgül konmaz. Virgüllü grupları noktalı virgülle ayırırız. Kurum adlarına ve yapım eki almış özel adlara kesme konmaz. Ayraç içindeki soru işareti şüphe, ünlem ise alay bildirir. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "turkce",
  id: "tr-dil1-yapi",
  order: 202,
  title: "Sözcükte Yapı",
  grade: 9,
  maarif: null
});

TYT.topic({
  unit: "tr-dil1-yapi",
  id: "tr-sozcukte-yapi",
  title: "Sözcükte Yapı: Kök, Gövde ve Ekler",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Sözcüğün kökünü ve gövdesini bulmayı, yapım ve çekim eklerini ayırt etmeyi, sözcükleri yapılarına göre basit, türemiş ve birleşik olarak sınıflandırmayı öğreneceksin.",
  goals: [
    "Bir sözcüğü kök ve eklerine ayırır.",
    "İsim ve fiil köklerini, ortak kökleri ayırt eder.",
    "Yapım ekleri ile çekim eklerini işlevlerine göre karşılaştırır.",
    "Sözcükleri yapı bakımından basit, türemiş ve birleşik olarak sınıflandırır."
  ],
  sections: [
    {
      h: "Kök: sözcüğün çekirdeği",
      body: "**Kök**, bir sözcüğün anlamlı ve daha küçük parçalara ayrılamayan en küçük parçasıdır. Kökler ikiye ayrılır:\n\n- **İsim kökü:** Varlık, kavram ya da nitelik bildirir: göz, ev, su, iyi.\n- **Fiil kökü:** İş, oluş ya da hareket bildirir; sonuna -mak/-mek getirilebilir: gel-, oku-, sev-, bak-.\n\n**Ortak kökler:** Bazı kökler hem isim hem fiil olarak kullanılır ve iki anlam birbiriyle ilişkilidir: boya, sıva, ağrı, göç, tat, barış, güven, damla. “Boya kurudu.” cümlesinde isim, “Duvarı boyadı.” cümlesinde fiil köküdür.\n\n> Dikkat: Yaz (mevsim) ile yaz- (yazmak) anlamca ilgisizdir; bunlar yalnızca sesteştir. Kökü bulurken sözcüğün anlamıyla bağını koparma."
    },
    {
      h: "Ekler: yapım ve çekim",
      body: "**Yapım ekleri** kökten yeni anlamlı bir sözcük türetir. Dört gruba ayrılır:\n\n| Ek türü | Örnekler |\n| --- | --- |\n| İsimden isim | göz-lük, yol-cu, tuz-lu, arka-daş |\n| İsimden fiil | baş-la-, su-la-, yaş-a-, göz-le- |\n| Fiilden isim | sev-gi, bil-gi, sor-u, kaz-ı |\n| Fiilden fiil | yaz-dır-, sev-il-, giy-in- |\n\n**Çekim ekleri** sözcüğün temel anlamını ve türünü değiştirmez; ona cümlede görev kazandırır:\n\n- İsim çekim ekleri: çokluk (-lar), iyelik (-ım, -ın, -ı …), hâl ekleri (-ı, -e, -de, -den), ilgi eki (-ın).\n- Fiil çekim ekleri: kip ekleri (-dı, -mış, -yor, -acak, -ar, -sa, -malı) ve kişi ekleri.\n\nKural olarak önce yapım ekleri, sonra çekim ekleri gelir. Kök ile yapım ekinin oluşturduğu yapıya **gövde** denir: yol → yolcu → yolculuk. Gövdeye çekim eki gelse de gövde değişmez: yolculuklarımızda."
    },
    {
      h: "Yapı bakımından sözcükler",
      body: "- **Basit sözcük:** Yapım eki almamıştır; çekim eki alabilir. “Kitaplarımızdan” uzun görünse de basittir: kitap + -lar + -ımız + -dan.\n- **Türemiş sözcük:** Kökü en az bir yapım eki almıştır: gözlük, sevgi, başladı, yolculuk.\n- **Birleşik sözcük:** İki ya da daha çok sözcüğün yeni bir kavram için birleşmesiyle oluşur: hanımeli, kahvaltı, bilgisayar, Kuşadası. Birleşik fiiller de bu gruptadır: yardım etmek, kaybolmak, gelebilmek. Birleşik sözcükler ayrı da yazılabilir; yazım, yapıyı değiştirmez.\n\nBilgisayar sözcüğünde türemiş parçalar (bil-gi, say-ar) vardır ama sözcüğün yapısı birleşiktir. Yapıya, sözcüğün bütününe bakarak karar verilir."
    },
    {
      h: "TYT'nin sevdiği tuzaklar",
      body: "- **Ek gibi görünen heceler:** Kalem, çiçek, kapı basittir; sondaki heceler ek değildir. Buna karşılık dilek (dile- + -k) ve sevgi (sev- + -gi) türemiştir.\n- **Aynı ek, farklı görev:** “Bu yazı köyde geçirdim.” cümlesinde yaz sözcüğüne gelen -ı belirtme hâli ekidir (çekim). “Yazıyı okudum.” cümlesinde ise yaz- fiiline gelen -ı yapım ekidir; yazı türemiş bir sözcüktür.\n- **Fiilimsiler:** Fiilimsi ekleri (-an, -ınca, -ma gibi) sözcüğün türünü geçici olarak değiştirir. Ama bir fiilimsi eki kalıcı bir nesne ya da kavram adı türetmişse artık yapım ekidir: dondurma, çakmak, kazma.\n- **Ses olayları yapıyı değiştirmez:** Ağzı sözcüğünde ünlü düşmesi vardır ama sözcük basittir.\n\n> Bağlam: Yeni kavramlar için türetilen bilgisayar, yazılım, çevrim içi gibi sözcükler, türetme ve birleştirme yollarının dildeki gücünü gösterir. TYT'de bir metindeki sözcüklerin yapısı ya da altı çizili bir ekin türü sorulur."
    }
  ],
  keyPoints: [
    "Kök: anlamlı, daha küçük parçalara ayrılamayan en küçük parça.",
    "Fiil kökü -mak/-mek alabilir (gel-, oku-); isim kökü varlık ve kavram bildirir (göz, ev).",
    "Ortak kökler: boya, sıva, ağrı, göç, tat, barış, güven, damla.",
    "Yapım eki yeni sözcük türetir; çekim eki türü ve temel anlamı değiştirmez, görev kazandırır.",
    "Gövde = kök + yapım eki; önce yapım, sonra çekim ekleri gelir.",
    "Basit: yapım eki yok (çekim eki olabilir); türemiş: en az bir yapım eki; birleşik: en az iki sözcük.",
    "Kalıcı ad türeten fiilimsi ekleri yapım eki sayılır: dondurma, çakmak, kazma."
  ],
  pitfalls: [
    "Çekim eki almış uzun sözcükleri türemiş sanmak: “kitaplarımızdan” basittir.",
    "Kökün sonundaki heceyi ek sanmak: kalem, çiçek, kapı basit sözcüklerdir.",
    "“Yazı” sözcüğündeki -ı'nın yapım mı çekim eki mi olduğuna bağlama bakmadan karar vermek.",
    "Birleşik sözcüğün içindeki yapım eklerine bakıp “türemiş” demek: bilgisayar birleşiktir.",
    "Ünlü düşmesi gibi ses olaylarını yapım eki sanmak: ağzı basittir."
  ],
  examples: [
    {
      q: "“Yolculuklarımızda” sözcüğünü kök, gövde ve eklerine ayırınız.",
      a: "1. **yol:** isim kökü.\n2. **yol + -cu → yolcu:** isimden isim yapım eki; birinci gövde.\n3. **yolcu + -luk → yolculuk:** isimden isim yapım eki; ikinci gövde.\n4. **-lar:** çokluk eki (çekim).\n5. **-ımız:** birinci çoğul kişi iyelik eki (çekim).\n6. **-da:** bulunma hâli eki (çekim).\n\nSözcük yapım eki aldığı için türemiştir; çekim ekleri yapıyı değiştirmez."
    },
    {
      q: "“Kitaplarımız, sevgi, bilgisayar, başladı” sözcüklerini yapı bakımından sınıflandırınız.",
      a: "- **kitaplarımız:** kitap + çekim ekleri → basit.\n- **sevgi:** sev- + -gi (fiilden isim yapım eki) → türemiş.\n- **bilgisayar:** bilgi + sayar → birleşik.\n- **başladı:** baş + -la (isimden fiil yapım eki) + -dı (çekim) → türemiş."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki sözcüklerden hangisi yapı bakımından basittir?",
      choices: ["gözlük", "başlamak", "kitaplarımızdan", "yolcu", "sevgi"],
      answer: 2,
      why: "Kitaplarımızdan sözcüğü yalnızca çekim ekleri almıştır (-lar, -ımız, -dan); yapım eki olmadığı için basittir. Gözlük, yolcu ve sevgi yapım ekiyle türemiştir; başlamak sözcüğünde de isimden fiil yapan -la eki vardır."
    },
    {
      q: "Aşağıdakilerden hangisi hem isim hem fiil kökü olarak kullanılabilen ortak bir köktür?",
      choices: ["göz", "gel-", "kitap", "oku-", "boya"],
      answer: 4,
      why: "Boya hem isim (Boya kurudu.) hem fiil (Duvarı boyadı.) köküdür ve iki anlam birbiriyle ilişkilidir. Göz ve kitap yalnızca isim, gel- ve oku- yalnızca fiil köküdür."
    },
    {
      q: "“Bu yazı köyde, dedemin yanında geçirdim. Orada yazdığım yazıyı da yarın sınıfta okuyacağım.”\n\nBu cümlelerdeki “yazı” ve “yazıyı” sözcükleriyle ilgili aşağıdakilerden hangisi doğrudur?",
      choices: [
        "İlkinde -ı çekim ekidir; ikincisinde köke gelen -ı yapım ekidir.",
        "İkisinde de köke gelen -ı yapım ekidir.",
        "İkisinde de köke gelen -ı çekim ekidir.",
        "İlkinde -ı yapım ekidir; ikincisinde köke gelen -ı çekim ekidir.",
        "İki sözcük de yapı bakımından basittir."
      ],
      answer: 0,
      why: "İlk cümlede yaz (mevsim) sözcüğüne belirtme hâli eki gelmiştir: yaz + -ı; bu çekim ekidir. İkincisinde yaz- fiiline -ı yapım eki gelerek yazı sözcüğü türemiş, ardından -yı belirtme hâli eki eklenmiştir. Bu yüzden ikinci sözcük türemiştir."
    },
    {
      q: "Aşağıdaki sözcüklerin hangisinde fiilden fiil yapım eki vardır?",
      choices: ["sevgi", "yazdırmak", "tuzlu", "başlamak", "yolcu"],
      answer: 1,
      why: "Yaz- fiiline -dır eki gelerek yine bir fiil (yazdır-) türemiştir. Sevgi fiilden isim, tuzlu ve yolcu isimden isim, başlamak ise isimden fiil yapım eki almıştır."
    },
    {
      q: "Bir öğrenci, yapı bilgisi ödevi için şu tabloyu hazırlamıştır:\n\n| Sözcük | Yapı |\n| --- | --- |\n| kahvaltı | birleşik |\n| gözlükçü | türemiş |\n| kalemlerimiz | basit |\n| bilgisayar | türemiş |\n| sulamak | türemiş |\n\nTablodaki hangi sözcüğün yapısı yanlış belirlenmiştir?",
      choices: ["kahvaltı", "gözlükçü", "kalemlerimiz", "bilgisayar", "sulamak"],
      answer: 3,
      why: "Bilgisayar, bilgi ve sayar sözcüklerinin birleşmesiyle oluşmuş birleşik bir sözcüktür; içinde türemiş parçalar bulunması yapısını değiştirmez. Kahvaltı birleşik, gözlükçü ve sulamak türemiş, kalemlerimiz ise basittir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Sözcükte Yapı",
      subtitle: "Kök, gövde ve ekler",
      say: "Merhaba! Bir sözcüğü parçalarına ayırmak dil bilgisinin anahtarıdır. Bu derste kökü bulmayı, yapım ve çekim eklerini ayırt etmeyi ve sözcükleri basit, türemiş ya da birleşik olarak sınıflandırmayı öğreneceğiz."
    },
    {
      type: "compare",
      title: "Kök türleri",
      left: { label: "İsim kökü", items: ["Varlık, kavram, nitelik", "göz, ev, su, iyi"] },
      right: { label: "Fiil kökü", items: ["İş, oluş, hareket", "gel-, oku-, sev-", "Sonuna -mak/-mek gelir"] },
      say: "Kök, anlamını kaybetmeden daha küçük parçalara ayrılamayan en küçük parçadır. İsim kökleri varlık ve kavram bildirir. Fiil kökleri ise iş ve hareket bildirir; sonuna mak ya da mek getirerek kolayca test edebilirsin."
    },
    {
      type: "bullets",
      title: "Ortak kökler",
      items: ["boya: Boya kurudu. · Duvarı boyadı.", "tat, göç, barış, güven", "ağrı, sıva, damla", "yaz (mevsim) ile yaz- yalnızca sesteş"],
      say: "Bazı kökler hem isim hem fiil olarak kullanılır ve anlamları birbiriyle ilgilidir: boya, tat, göç, barış, güven gibi. Yaz mevsimi ile yazmak fiili ise yalnızca sesteştir, anlamca ilgisizdir."
    },
    {
      type: "compare",
      title: "Yapım eki mi, çekim eki mi?",
      left: { label: "Yapım eki", items: ["Yeni sözcük türetir", "göz → gözlük", "Kök ya da gövdeye gelir"] },
      right: { label: "Çekim eki", items: ["Görev kazandırır", "gözlük → gözlükler", "Yapım eklerinden sonra gelir"] },
      say: "Yapım eki yeni bir sözcük türetir; gözden gözlük, gözlükten gözlükçü olur. Çekim eki ise sözcüğün anlamını değiştirmez, ona cümlede görev kazandırır. Kural olarak önce yapım ekleri, sonra çekim ekleri gelir."
    },
    {
      type: "formula",
      title: "Gövde",
      formula: "kök + yapım eki = gövde",
      note: "yol → yolcu → yolculuk",
      say: "Köke yapım eki gelince gövde oluşur. Yol kökünden yolcu, yolcudan da yolculuk gövdesi türer. Gövdeye çekim ekleri eklense de gövde değişmez; yolculuklarımızda sözcüğünün gövdesi yine yolculuktur."
    },
    {
      type: "bullets",
      title: "Yapı bakımından sözcükler",
      items: ["Basit: kitaplarımızdan", "Türemiş: sevgi, başladı", "Birleşik: bilgisayar, kahvaltı", "Çekim eki yapıyı değiştirmez"],
      say: "Yapım eki almamış sözcük basittir; kitaplarımızdan ne kadar uzun olursa olsun basittir, çünkü yalnızca çekim eki almıştır. En az bir yapım eki alan sözcük türemiştir. İki sözcüğün birleşip yeni bir kavram oluşturduğu sözcükler ise birleşiktir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Kök: en küçük anlamlı parça", "Yapım eki türetir, çekim eki görev verir", "Gövde = kök + yapım eki", "Basit, türemiş, birleşik"],
      say: "Özetleyelim: Kök sözcüğün en küçük anlamlı parçasıdır. Yapım eki yeni sözcük türetir, çekim eki görev kazandırır. Kök ile yapım eki gövdeyi oluşturur. Sözcüğün yapısına karar verirken yalnızca yapım eklerine ve birleşmeye bak. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "turkce",
  id: "tr-dil1-turler",
  order: 203,
  title: "Sözcük Türleri: İsim, Sıfat, Zamir, Zarf",
  grade: 9,
  maarif: null
});

TYT.topic({
  unit: "tr-dil1-turler",
  id: "tr-isimler-ad-tamlamalari",
  title: "İsimler (Adlar) ve Ad Tamlamaları",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "İsimleri varlıklara verilişine, sayılarına ve oluşlarına göre sınıflandırmayı; belirtili, belirtisiz, zincirleme ve takısız ad tamlamalarını ayırt etmeyi öğreneceksin.",
  goals: [
    "İsimleri özel-cins, tekil-çoğul-topluluk ve somut-soyut olarak sınıflandırır.",
    "Çokluk ekinin çokluk dışındaki anlamlarını yorumlar.",
    "Ad tamlamalarının türlerini eklerine ve anlamlarına göre ayırt eder.",
    "İlgi eki ile ikinci tekil kişi iyelik ekini karşılaştırır."
  ],
  sections: [
    {
      h: "Varlıklara verilişine göre: özel ad ve cins ad",
      body: "**Özel ad**, tek olan bir varlığa verilen addır ve büyük harfle başlar: Ayşe, Ankara, Kızılırmak, Tekir. **Cins (tür) ad** ise aynı türden bütün varlıkların ortak adıdır: kız, şehir, ırmak, kedi.\n\nBir sözcük, cümledeki kullanımına göre özel ya da cins ad olabilir: “Deniz bugün denize girmedi.” cümlesinde ilk Deniz kişi adıdır (özel), ikincisi cins addır. Aynı adı taşıyan birden çok kişi olması özel adı cins ada çevirmez: “Sınıfımızda üç Elif var.”"
    },
    {
      h: "Sayılarına göre: tekil, çoğul, topluluk",
      body: "- **Tekil ad:** Tek varlığı bildirir: kitap, ağaç.\n- **Çoğul ad:** Çokluk eki (-lar/-ler) alarak birden çok varlığı bildirir: kitaplar, ağaçlar.\n- **Topluluk adı:** Tekil görünüşlü olduğu hâlde birden çok varlığı anlatır: ordu, sürü, halk, millet, orman, aile, takım. Topluluk adları da çokluk eki alabilir: ordular.\n\nÇokluk eki her zaman çokluk bildirmez; ÖSYM bu ek anlamları sever:\n\n| Kullanım | Örnek |\n| --- | --- |\n| Aile, ev halkı | “Akşam Ayşeler bize gelecek.” |\n| Saygı | “Müdür Bey az önce çıktılar.” |\n| “Her” anlamı | “Sabahları koşarım.” |\n| Yaklaşıklık | “Saat beşlerde buluşalım.” |\n| Abartma | “Dağlar kadar işim var.” |"
    },
    {
      h: "Oluşlarına göre: somut ve soyut",
      body: "- **Somut ad:** Beş duyudan en az biriyle algılanabilen varlıkların adıdır: taş, su, hava, rüzgâr, ses, koku, ışık.\n- **Soyut ad:** Duyularla algılanamayan, zihinde var olan kavramların adıdır: sevgi, akıl, düşünce, özlem, melek, cin.\n\n> Dikkat: Görülmeyen her şey soyut değildir. Hava ve rüzgâr hissedilir, ses duyulur, koku alınır; bu yüzden somuttur. Melek ve cin ise duyularla algılanamadığı için soyuttur. Somut bir ad mecaz anlamda kullanıldığında soyut bir kavramı karşılayabilir: “Bu işin içinde onun da **parmağı** var.”"
    },
    {
      h: "Ad tamlamaları",
      body: "İki ya da daha çok ismin bir kavramı karşılamak için oluşturduğu gruba **ad tamlaması** denir. Önce **tamlayan**, sonra **tamlanan** gelir.\n\n| Tür | Tamlayan | Tamlanan | Örnek |\n| --- | --- | --- | --- |\n| Belirtili | ilgi eki (-ın) | iyelik eki (-ı) | evin kapısı |\n| Belirtisiz | eksiz | iyelik eki (-ı) | ev kapısı |\n| Takısız | eksiz | eksiz | demir kapı |\n\n- **Belirtili** tamlama belirli bir varlığa aitliği anlatır: “okulun bahçesi” (o okul). **Belirtisiz** tamlama tür ya da genel bir kavram bildirir: “okul bahçesi”.\n- **Takısız** tamlamada tamlayan, tamlananın neyden yapıldığını bildirir: altın yüzük, cam bardak, yün çorap. Bu yapı bazı dil bilgisi kitaplarında sıfat tamlaması olarak da ele alınır. “Demir kapı” takısız, “kapı demiri” belirtisiz tamlamadır.\n- **Zincirleme** tamlamada tamlayan ya da tamlanan kendisi bir ad tamlamasıdır; en az üç isim bulunur: evin bahçe kapısı, okul bahçesinin duvarı.\n- Tamlayanı düşmüş tamlamalarda iyelik eki tamlayanı gösterir: “kalemim”, yani “(benim) kalemim”."
    },
    {
      h: "İlgi eki mi, iyelik eki mi?",
      body: "-ın/-in eki iki farklı ek olabilir. “Senin evin güzel.” cümlesinde -in, ikinci tekil kişi **iyelik** ekidir; tamlanana gelmiştir ve önüne “senin” getirilebilir. “Evin bahçesi geniş.” cümlesinde ise -in **ilgi** ekidir; tamlayana gelmiştir ve ardından iyelik ekli bir tamlanan bekler.\n\n> Bağlam: Bir haber başlığındaki “okul servisi” genel bir kavramı, “okulun servisi” ise belirli bir okula ait servisi anlatır. Tamlama türü, metnin verdiği bilgiyi değiştirir. TYT'de bir paragraftaki tamlamaların türü ya da aynı biçimli eklerin görevi sorulur."
    }
  ],
  keyPoints: [
    "Özel ad tek bir varlığa, cins ad aynı türden bütün varlıklara verilir.",
    "Topluluk adları tekil görünür, çokluk anlatır: ordu, sürü, halk, orman.",
    "-lar eki aile, saygı, “her”, yaklaşıklık ve abartma anlamı da katabilir.",
    "Somut ad duyularla algılanır (hava, koku, ses); soyut ad algılanamaz (sevgi, melek, cin).",
    "Belirtili tamlama: ilgi eki + iyelik eki (evin kapısı); belirtisiz: eksiz + iyelik eki (ev kapısı).",
    "Takısız tamlamada iki taraf da eksizdir ve tamlayan malzemeyi bildirir: demir kapı.",
    "Zincirleme tamlamada tamlayan ya da tamlanan bir tamlamadır: evin bahçe kapısı.",
    "“Senin evin” sözündeki -in iyelik eki, “evin kapısı” sözündeki -in ilgi ekidir."
  ],
  pitfalls: [
    "Ses, koku, hava, rüzgâr gibi görülmeyen ama duyulan ya da hissedilen varlıkları soyut sanmak.",
    "“Annemler, Ayşeler” sözcüklerindeki -ler'i çokluk eki sanmak; burada aile anlamı vardır.",
    "“Demir kapı” ile “kapı demiri”ni aynı tamlama türü sanmak: ilki takısız, ikincisi belirtisizdir.",
    "İkinci tekil kişi iyelik ekini (-in) ilgi ekiyle karıştırmak.",
    "Tamlayanı düşmüş tamlamaları (kitabım, evimiz) gözden kaçırmak."
  ],
  examples: [
    {
      q: "“Evin bahçe kapısı” ve “okul bahçesinin duvarı” tamlamalarını çözümleyiniz.",
      a: "**Evin bahçe kapısı:**\n\n1. “bahçe kapısı”: tamlayan eksiz, tamlanan iyelik ekli → belirtisiz ad tamlaması.\n2. “evin + bahçe kapısı”: tamlayan ilgi ekli, tamlanan belirtisiz bir tamlama → tamlananı tamlama olan zincirleme ad tamlaması.\n\n**Okul bahçesinin duvarı:**\n\n1. “okul bahçesi”: belirtisiz ad tamlaması.\n2. “okul bahçesinin + duvarı”: tamlayanı tamlama olan zincirleme ad tamlaması."
    },
    {
      q: "“Ayşeler, rüzgârın sesini dinlerken büyük bir mutluluk duydular.” cümlesindeki isimleri sınıflandırınız.",
      a: "- **Ayşeler:** özel ad; -ler çokluk değil aile anlamı katıyor (Ayşe ve ailesi).\n- **rüzgâr:** cins ad, somut (hissedilir).\n- **ses:** cins ad, somut (duyulur).\n- **mutluluk:** cins ad, soyut (duyularla algılanamaz).\n\nAyrıca “rüzgârın sesi” belirtili ad tamlamasıdır."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki isimlerden hangisi soyuttur?",
      choices: ["rüzgâr", "melek", "koku", "ses", "hava"],
      answer: 1,
      why: "Melek beş duyudan hiçbiriyle algılanamadığı için soyut addır. Rüzgâr ve hava hissedilir, koku alınır, ses duyulur; bu yüzden hepsi somuttur."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde -ler eki çokluk anlamında kullanılmıştır?",
      choices: [
        "Bahçedeki ağaçlar çiçek açtı.",
        "Bu akşam Ayşeler bize gelecek.",
        "Sabahları erken kalkarım.",
        "Saat üçlerde buluşalım.",
        "Dağlar kadar işim var."
      ],
      answer: 0,
      why: "Ağaçlar sözcüğünde -lar gerçekten birden çok ağacı bildirir. Ayşeler aile, sabahları “her sabah”, üçlerde yaklaşıklık, dağlar kadar ise abartma anlamı taşır."
    },
    {
      q: "Aşağıdakilerin hangisinde takısız ad tamlaması vardır?",
      choices: ["kapı kolu", "evin kapısı", "çay bardağı", "altın yüzük", "okul bahçesinin duvarı"],
      answer: 3,
      why: "Altın yüzük tamlamasında tamlayan da tamlanan da ek almamıştır ve tamlayan, yüzüğün neyden yapıldığını bildirir. Kapı kolu ve çay bardağı belirtisiz, evin kapısı belirtili, okul bahçesinin duvarı zincirleme tamlamadır."
    },
    {
      q: "Bir haber metninde şu cümle yer alıyor: “Belediye, okulun bahçe duvarını yeniden yaptırdı.” Bu cümledeki “okulun bahçe duvarı” tamlamasıyla ilgili aşağıdakilerden hangisi doğrudur?",
      choices: [
        "Takısız ad tamlamasıdır.",
        "Yalnızca belirtisiz ad tamlamasından oluşur.",
        "Tamlayanı düşmüş bir tamlamadır.",
        "Sıfat tamlamasıdır.",
        "Tamlananı belirtisiz bir ad tamlaması olan zincirleme tamlamadır."
      ],
      answer: 4,
      why: "“Bahçe duvarı” belirtisiz bir ad tamlamasıdır; “okulun” ise ilgi ekiyle bu tamlamanın tamlayanı olmuştur. Tamlananı bir ad tamlaması olduğu için yapı zincirleme ad tamlamasıdır."
    },
    {
      q: "“Senin evin çok güzelmiş; evin bahçesi de geniş.” Bu cümledeki “evin” sözcükleriyle ilgili aşağıdakilerden hangisi doğrudur?",
      choices: [
        "İkisinde de -in ilgi ekidir.",
        "İkisinde de -in iyelik ekidir.",
        "İlkinde -in ikinci tekil kişi iyelik eki, ikincisinde ilgi ekidir.",
        "İlkinde -in ilgi eki, ikincisinde ikinci tekil kişi iyelik ekidir.",
        "İkisi de tamlayan görevindedir."
      ],
      answer: 2,
      why: "İlk “evin” sözcüğü “senin” tamlayanının tamlananıdır; -in ikinci tekil kişi iyelik ekidir. İkinci “evin” ise “bahçesi” sözcüğünün tamlayanıdır; -in ilgi ekidir ve belirtili ad tamlaması kurar."
    }
  ],
  video: [
    {
      type: "intro",
      title: "İsimler ve Ad Tamlamaları",
      subtitle: "Varlıklara ve kavramlara verilen adlar",
      say: "Merhaba! İsimler, varlıklara ve kavramlara verilen adlardır. Bu derste isimleri üç farklı ölçüte göre sınıflandıracak, sonra TYT'nin sevdiği ad tamlaması türlerini tek tek inceleyeceğiz."
    },
    {
      type: "bullets",
      title: "İsimlerin sınıflandırılması",
      items: ["Verilişine göre: özel ad, cins ad", "Sayısına göre: tekil, çoğul, topluluk", "Oluşuna göre: somut, soyut"],
      say: "İsimleri üç ölçüte göre ayırırız. Varlıklara verilişine göre özel ya da cins ad, sayısına göre tekil, çoğul ya da topluluk adı, oluşuna göre de somut ya da soyut ad olurlar. Ordu, sürü ve orman tekil görünse de topluluk bildirir."
    },
    {
      type: "compare",
      title: "Somut mu, soyut mu?",
      left: { label: "Somut", items: ["Beş duyudan biriyle algılanır", "hava, rüzgâr, ses, koku"] },
      right: { label: "Soyut", items: ["Duyularla algılanmaz", "sevgi, akıl, melek, cin"] },
      say: "Somut isimler beş duyumuzdan biriyle algılanır. Havayı göremesek de hissederiz, sesi duyarız, kokuyu alırız; bu yüzden hepsi somuttur. Sevgi, akıl, melek ve cin ise duyularla algılanamadığı için soyuttur."
    },
    {
      type: "bullets",
      title: "Çokluk ekinin diğer anlamları",
      items: ["Aile: Ayşeler geldi.", "Saygı: Müdür Bey çıktılar.", "Her: Sabahları koşarım.", "Yaklaşıklık: Saat beşlerde", "Abartma: Dağlar kadar iş"],
      say: "Çokluk eki her zaman çokluk bildirmez. Ayşeler dediğimizde Ayşe'nin ailesini, sabahları dediğimizde her sabahı, saat beşlerde dediğimizde yaklaşık bir zamanı anlatırız. Dağlar kadar iş derken de abartma yaparız."
    },
    {
      type: "compare",
      title: "Ad tamlamaları",
      left: { label: "Belirtili ve belirtisiz", items: ["evin kapısı: ilgi eki + iyelik eki", "ev kapısı: eksiz + iyelik eki", "Belirli varlık ya da genel tür"] },
      right: { label: "Takısız ve zincirleme", items: ["demir kapı: iki taraf eksiz", "evin bahçe kapısı", "Tamlama içinde tamlama"] },
      say: "Tamlayanda ilgi eki, tamlananda iyelik eki varsa belirtili tamlama olur: evin kapısı. Tamlayan eksizse belirtisizdir: ev kapısı. İki taraf da eksizse ve tamlayan malzemeyi bildiriyorsa takısızdır: demir kapı. Tamlamanın içinde başka bir tamlama varsa zincirleme tamlama kurulmuş olur."
    },
    {
      type: "example",
      title: "İlgi eki mi, iyelik eki mi?",
      q: "“Senin evin güzel.” ve “Evin bahçesi geniş.”",
      a: "1. evin: iyelik eki (senin evin) · 2. evin: ilgi eki (evin bahçesi)",
      say: "İki cümlede de evin sözcüğü var ama ekler farklı. İlkinin önüne senin getirebiliyoruz; bu ikinci tekil kişi iyelik ekidir. İkincisinde ise ev, bahçenin sahibidir; bu ek ilgi ekidir ve belirtili tamlama kurar."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Hava, ses, koku somuttur", "-lar her zaman çokluk bildirmez", "Belirtili: ilgi + iyelik eki; belirtisiz: eksiz + iyelik", "Takısız: demir kapı"],
      say: "Özetleyelim: Duyularla algılanan her şey somuttur. Çokluk eki aile, saygı, yaklaşıklık gibi anlamlar da katabilir. Tamlama türünü bulmak için tamlayan ve tamlanandaki eklere bak. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "tr-dil1-turler",
  id: "tr-sifatlar-sifat-tamlamalari",
  title: "Sıfatlar (Ön Adlar) ve Sıfat Tamlamaları",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Niteleme ve belirtme sıfatlarını, sıfat tamlamalarını, sıfatlaşma ve adlaşmayı, pekiştirmeli sıfatları ve sıfatlarda derecelendirmeyi öğreneceksin.",
  goals: [
    "Niteleme ve belirtme sıfatlarını işlevlerine göre ayırt eder.",
    "Belirtme sıfatlarını işaret, sayı, belgisiz ve soru sıfatı olarak sınıflandırır.",
    "Sıfatlaşma ve adlaşma olaylarını cümle içinde yorumlar.",
    "Pekiştirme ve derecelendirme yollarını örneklerle açıklar."
  ],
  sections: [
    {
      h: "Sıfat ve sıfat tamlaması",
      body: "**Sıfat (ön ad)**, isimlerin önüne gelerek onları niteleyen ya da belirten sözcüktür. Sıfat ile nitelediği isim birlikte **sıfat tamlaması** oluşturur: kırmızı elma, üç kitap, bu ev. Bir isim birden çok sıfat alabilir: “bu iki eski kitap”. Sıfat tamlaması ad tamlamasıyla iç içe de kurulabilir: “eski evin geniş bahçesi” sözünde “eski ev” ve “geniş bahçe” birer sıfat tamlaması, sözün bütünü ise belirtili ad tamlamasıdır.\n\nSıfat ismin önünde ve ek almadan kullanılır; ismin yerini tutmaz. “Bu kitap” sözünde bu sıfattır, “Bunu al.” cümlesinde ise ismin yerini tuttuğu için zamirdir.\n\nSıfat çekim eki alırsa nitelediği ismin yerini tutar, yani **adlaşır**: “Yaşlılara yer verelim.” Buradaki yaşlılar, “yaşlı insanlar” anlamında bir isimdir."
    },
    {
      h: "Niteleme sıfatları",
      body: "Varlığın rengini, biçimini, durumunu ya da başka bir özelliğini bildirir; isme sorulan “nasıl?” sorusuna cevap verir: yeşil yaprak, yuvarlak masa, çalışkan öğrenci, yorgun yolcu. Türemiş niteleme sıfatları da çok yaygındır: tuzlu yemek, evsiz kedi, akıllı telefon.\n\n**Sıfatlaşma:** Bazı sözcükler isim önünde sıfat görevi üstlenir. Fiilimsiler ismi niteleyerek sıfat olur: koşan çocuk, okunacak kitap, geçmiş günler. -ki ekiyle de sıfat türetilir: masadaki kalem, yarınki sınav."
    },
    {
      h: "Belirtme sıfatları",
      body: "İsmi işaret, sayı, belirsizlik ya da soru yoluyla belirtir.\n\n| Tür | Örnekler |\n| --- | --- |\n| İşaret | bu ev, şu kapı, o yol, öbür yaka, öteki taraf |\n| Asıl sayı | iki kalem, yüz kişi |\n| Sıra sayı | ikinci kat, 5. sıra |\n| Üleştirme sayı | ikişer elma, beşer kişi |\n| Kesir sayı | yarım ekmek, üçte bir pasta |\n| Belgisiz | birkaç gün, her sabah, bazı insanlar, birçok soru, hiçbir şey |\n| Soru | hangi kitap, kaç kişi, kaçıncı sıra |\n\n**Bir sözcüğüne dikkat:** “Bir kilo değil, iki kilo aldım.” cümlesinde bir, sayı sıfatıdır. “Kapıda bir adam var.” cümlesinde ise “belli olmayan” anlamı taşır; belgisiz sıfattır. Yaklaşık sayı bildiren “üç beş kişi, iki üç gün” gibi kullanımlar da belgisiz sıfattır.\n\n**Her mi, herkes mi?** Her, bütün, birkaç gibi sözcükler ismin önünde belgisiz sıfattır: her öğrenci, birkaç kitap. Herkes, hepsi, birkaçı gibi sözcükler ise ismin yerini tuttuğu için belgisiz zamirdir."
    },
    {
      h: "Pekiştirme ve derecelendirme",
      body: "**Pekiştirme:** Sıfatın başından ilk ünlüsüne kadar olan bölüme (ünlü dahil) m, p, r ya da s eklenir ve bu hece sıfatın başına getirilir; pekiştirmeli sıfatlar bitişik yazılır: yemyeşil, kıpkırmızı, sapsarı, bembeyaz, masmavi, tertemiz, yepyeni. Ünlü türemesiyle de pekiştirme yapılır: sapasağlam, yapayalnız. İkileme ya da mi ile de pekiştirilir: sıcak sıcak çorba, güzel mi güzel bir gün.\n\n**Derecelendirme:** Sıfatın bildirdiği nitelik başka sözcüklerle artırılıp azaltılabilir:\n\n- Eşitlik: Ali kadar uzun\n- Karşılaştırma: daha uzun\n- Üstünlük: en uzun\n- Aşırılık: pek uzun, çok uzun, gayet uzun\n- Azaltma: büyükçe bir ev, ekşimsi bir tat, yeşilimtırak bir renk\n\n> Dikkat: En, daha, pek, çok gibi sözcükler sıfat değil, sıfatı derecelendiren zarflardır.\n\n> Bağlam: Reklam metinleri derecelendirmeyle doludur: “daha hafif, en dayanıklı, oldukça ekonomik”. TYT'de böyle bir metinde sıfatın ya da derecelendirmenin türü sorulabilir."
    }
  ],
  keyPoints: [
    "Sıfat ismi niteler ya da belirtir; sıfat + isim = sıfat tamlaması.",
    "Niteleme sıfatı isme sorulan “nasıl?” sorusuna cevap verir: çalışkan öğrenci.",
    "Belirtme sıfatları: işaret (bu, şu, o), sayı, belgisiz (birkaç, her, bazı), soru (hangi, kaç).",
    "Sayı sıfatları: asıl, sıra, üleştirme (-er/-ar), kesir (yarım, üçte bir).",
    "Çekim eki alan sıfat adlaşır: Gençler geldi.",
    "Fiilimsiler ve -ki eki sıfat yapar: koşan çocuk, yarınki sınav.",
    "Pekiştirmeli sıfatlar bitişik yazılır: yemyeşil, kıpkırmızı, masmavi, tertemiz.",
    "Derecelendirme: kadar (eşitlik), daha (karşılaştırma), en (üstünlük), pek/çok (aşırılık); daha, en, pek, çok zarftır, kadar ise edattır.",
    "-ce, -msı, -mtırak niteliği azaltır: büyükçe, ekşimsi, yeşilimtırak."
  ],
  pitfalls: [
    "İsim önünde olmayan sözcüğü sıfat saymak: “Bu, benim.” cümlesinde bu zamirdir.",
    "Bir sözcüğünün sayı mı belgisiz mi olduğuna bağlama bakmadan karar vermek.",
    "En, daha, çok sözcüklerini sıfat sanmak; bunlar sıfatı derecelendiren zarflardır.",
    "Adlaşmış sıfatı (yaşlılar, gençler) hâlâ sıfat saymak.",
    "Soru sıfatını soru zamiriyle karıştırmak: “Hangi kitap?” sıfat, “Hangisi?” zamirdir."
  ],
  examples: [
    {
      q: "“Bu iki eski kitabı sınıftaki çalışkan öğrencilere hediye ettik.” cümlesindeki sıfatları türleriyle belirtiniz.",
      a: "- **bu:** işaret sıfatı.\n- **iki:** asıl sayı sıfatı.\n- **eski:** niteleme sıfatı. “Bu iki eski kitap”, birden çok sıfatlı bir sıfat tamlamasıdır.\n- **sınıftaki:** -ki ekiyle türemiş sıfat; öğrencileri niteler.\n- **çalışkan:** niteleme sıfatı."
    },
    {
      q: "“Gençler, en zor soruyu bile birkaç dakikada çözdü.” cümlesindeki “gençler, en, zor, birkaç” sözcüklerini inceleyiniz.",
      a: "- **Gençler:** Nitelediği isim (insanlar) düşmüş, sıfat çokluk eki almış: adlaşmış sıfat, yani isim.\n- **en:** zor sıfatını derecelendiren zarf (üstünlük).\n- **zor:** soru ismini niteleyen niteleme sıfatı.\n- **birkaç:** dakika ismini belirten belgisiz sıfat."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki cümlelerin hangisinde belgisiz sıfat vardır?",
      choices: [
        "Bu kitabı dün aldım.",
        "İkinci soruda takıldım.",
        "Hangi yoldan gideceğiz?",
        "Kırmızı elbiseyi giydi.",
        "Birkaç arkadaşımı davet ettim."
      ],
      answer: 4,
      why: "Birkaç, arkadaş isminin sayısını belirsiz olarak bildiren belgisiz sıfattır. Bu işaret, ikinci sıra sayı, hangi soru, kırmızı ise niteleme sıfatıdır."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde “bir” sözcüğü sayı sıfatı olarak kullanılmıştır?",
      choices: [
        "Bir gün bu şehirden mutlaka gideceğim.",
        "Kapıda bir adam seni soruyor.",
        "Bahçede büyük bir çınar vardı.",
        "Pazardan bir kilo değil, iki kilo elma aldım.",
        "Bir sen beni anladın."
      ],
      answer: 3,
      why: "Bu cümlede bir, iki ile karşılaştırılarak gerçek bir sayı bildirir; sayı sıfatıdır. Bir gün, bir adam ve büyük bir çınar sözlerinde “belli olmayan” anlamı vardır; bunlar belgisiz sıfattır. “Bir sen” sözünde ise bir, “yalnızca” anlamı katar, sayı bildirmez."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde adlaşmış sıfat vardır?",
      choices: [
        "Yaşlı adam bankta oturuyordu.",
        "Yaşlılara yer vermeliyiz.",
        "Çok yaşlı bir ağaç gördük.",
        "Yaşlı ağacın gölgesinde dinlendik.",
        "Yaşlı kadın bize gülümsedi."
      ],
      answer: 1,
      why: "Yaşlılara sözcüğünde nitelenen isim (insanlar) düşmüş, sıfat çokluk ve hâl eki alarak ismin yerini tutmuştur. Diğer cümlelerde yaşlı, bir ismin önünde onu niteleyen sıfattır."
    },
    {
      q: "Bir telefon reklamında şu cümle yer alıyor:\n\n“Yeni modelimiz eskisinden daha ince, sınıfının en hafif telefonu; ekranı ise gökyüzü kadar canlı, rengi masmavi.”\n\nBu metinle ilgili aşağıdakilerden hangisi söylenemez?",
      choices: [
        "Karşılaştırma bildiren bir derecelendirme vardır.",
        "Üstünlük bildiren bir derecelendirme vardır.",
        "“Eskisinden” sözcüğü bir sıfat tamlaması kurmuştur.",
        "Pekiştirmeli bir sıfat kullanılmıştır.",
        "Eşitlik bildiren bir derecelendirme vardır."
      ],
      answer: 2,
      why: "“Eskisinden” sözcüğünde eski sıfatı iyelik ve hâl eki alarak adlaşmıştır (eski model); önünde nitelediği bir isim olmadığından sıfat tamlaması kurmaz. Metinde daha ince (karşılaştırma), en hafif (üstünlük), gökyüzü kadar canlı (eşitlik) ve masmavi (pekiştirme) vardır."
    },
    {
      q: "Bir öğrenci defterine sıfat türleriyle ilgili şu eşleştirmeleri yazmıştır. Öğretmeni bunlardan birinin yanlış olduğunu söylemiştir. Yanlış eşleştirme hangisidir?",
      choices: [
        "ikişer kalem: sıra sayı sıfatı",
        "yarım ekmek: kesir sayı sıfatı",
        "kaçıncı sınıf: soru sıfatı",
        "öbür yol: işaret sıfatı",
        "bazı insanlar: belgisiz sıfat"
      ],
      answer: 0,
      why: "İkişer, eşit paylaştırma bildirdiği için üleştirme sayı sıfatıdır; sıra sayı sıfatı -ıncı ekiyle kurulur (ikinci kalem). Diğer eşleştirmeler doğrudur."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Sıfatlar",
      subtitle: "İsmi niteleyen ve belirten sözcükler",
      say: "Merhaba! Sıfatlar, isimlerin önüne gelerek onları niteleyen ya da belirten sözcüklerdir. Bu derste sıfat türlerini, sıfatlaşmayı, pekiştirmeyi ve derecelendirmeyi öğrenecek, sıfatı zamir ve zarftan ayırmanın ipuçlarını göreceğiz."
    },
    {
      type: "compare",
      title: "İki büyük grup",
      left: { label: "Niteleme", items: ["Nasıl? sorusuna cevap verir", "kırmızı elma, çalışkan öğrenci"] },
      right: { label: "Belirtme", items: ["İşaret: bu, şu, o, öbür", "Sayı: iki, ikinci, ikişer, yarım", "Belgisiz: birkaç, her, bazı", "Soru: hangi, kaç, kaçıncı"] },
      say: "Niteleme sıfatları ismin nasıl olduğunu, yani rengini, biçimini ya da durumunu anlatır. Belirtme sıfatları ise ismi işaret, sayı, belirsizlik ya da soru yoluyla belirtir. Bu ev, iki kalem, birkaç arkadaş ve hangi kitap birer belirtme sıfatı örneğidir."
    },
    {
      type: "bullets",
      title: "Sayı sıfatları",
      items: ["Asıl: üç kitap", "Sıra: üçüncü kat", "Üleştirme: üçer elma", "Kesir: yarım ekmek, üçte bir pasta"],
      say: "Sayı sıfatlarının dört türü vardır. Asıl sayı sıfatı adedi, sıra sayı sıfatı sırayı bildirir. Üleştirme sayı sıfatı eşit paylaştırmayı, kesir sayı sıfatı da bütünün bir parçasını anlatır."
    },
    {
      type: "compare",
      title: "Sıfat mı, adlaşmış sıfat mı?",
      left: { label: "Sıfat", items: ["Yaşlı adam bankta oturdu.", "İsmin önünde, eksiz"] },
      right: { label: "Adlaşmış sıfat", items: ["Yaşlılara yer verelim.", "İsim düşer, sıfat ek alır"] },
      say: "Sıfat ismin önünde ve eksiz kullanılır. Nitelediği isim düşer de sıfat ek alırsa artık ismin yerini tutar; buna adlaşmış sıfat denir. Yaşlılara yer verelim cümlesinde yaşlılar sözcüğü isim görevindedir."
    },
    {
      type: "bullets",
      title: "Pekiştirme ve derecelendirme",
      items: ["Pekiştirme: yemyeşil, masmavi, tertemiz", "Eşitlik: senin kadar uzun", "Karşılaştırma: daha uzun", "Üstünlük: en uzun", "Azaltma: büyükçe, ekşimsi"],
      say: "Pekiştirmede sıfatın ilk ünlüsüne kadar olan kısmına m, p, r ya da s eklenip başa getirilir ve sözcük bitişik yazılır: yemyeşil, masmavi, tertemiz. Derecelendirmede kadar eşitliği, daha karşılaştırmayı, en ise üstünlüğü bildirir. Unutma, en ve daha sıfat değil, sıfatı derecelendiren zarftır."
    },
    {
      type: "example",
      title: "Cümlede sıfat avı",
      q: "“Bu iki eski kitabı sınıftaki öğrencilere verdik.”",
      a: "bu: işaret · iki: asıl sayı · eski: niteleme · sınıftaki: -ki ile türemiş sıfat",
      say: "Bu cümlede kitap sözcüğünün önünde üç sıfat var: işaret sıfatı bu, sayı sıfatı iki ve niteleme sıfatı eski. Sınıftaki sözcüğü ise ki ekiyle türemiş bir sıfattır ve öğrencileri niteler."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Sıfat ismin önünde, eksiz", "Belirtme: işaret, sayı, belgisiz, soru", "Ek alan sıfat adlaşır", "en, daha, pek: zarf"],
      say: "Özetleyelim: Sıfat ismin önünde ve eksiz kullanılır. Belirtme sıfatları işaret, sayı, belgisiz ve soru olarak dörde ayrılır. Ek alan sıfat adlaşır. En, daha ve pek gibi sözcükler sıfatı derecelendiren zarflardır. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "tr-dil1-turler",
  id: "tr-zamirler-zarflar",
  title: "Zamirler (Adıllar) ve Zarflar (Belirteçler)",
  minutes: 50,
  level: 3,
  freq: 3,
  summary: "Zamir türlerini; durum, zaman, yer-yön, miktar ve soru zarflarını öğrenecek, aynı sözcüğün cümlede sıfat, zarf ya da zamir olarak nasıl kullanıldığını ayırt etmeyi kavrayacaksın.",
  goals: [
    "Zamirleri türlerine göre sınıflandırır.",
    "Zarfların fiili, sıfatı ve başka zarfları nasıl nitelediğini açıklar.",
    "Aynı sözcüğün sıfat, zarf ve zamir kullanımlarını cümle içinde ayırt eder.",
    "Yer-yön zarflarını hâl eki almış isimlerden ayırır."
  ],
  sections: [
    {
      h: "Zamirler (adıllar)",
      body: "**Zamir**, ismin yerini tutan sözcüktür. Cümlede ismin aldığı ekleri alır ve onun görevini üstlenir.\n\n| Tür | Örnekler |\n| --- | --- |\n| Kişi | ben, sen, o, biz, siz, onlar |\n| Dönüşlülük | kendi (kendim, kendin, kendisi) |\n| İşaret | bu, şu, o, bunlar, öteki, beriki |\n| Belgisiz | biri, birkaçı, bazısı, hepsi, herkes, kimse, hiçbiri, çoğu |\n| Soru | kim, ne, hangisi, kaçı, neresi |\n| İlgi | -ki: benimki, seninki, Ali'ninki |\n\n- Belgisiz sıfat iyelik eki alınca belgisiz zamire dönüşür: “birkaç öğrenci” → “birkaçı”.\n- “Hangi kitap?” soru sıfatıdır; “Hangisi?” ise soru zamiridir.\n- Kişi ekleri zamir değildir: “geldim” sözcüğündeki -m bir ektir.\n- Zamirler de ek alır; ben ve sen yönelme hâli ekiyle bana, sana olur.\n- O sözcüğü bir insanın yerini tutuyorsa kişi zamiri, bir nesneyi gösteriyorsa işaret zamiridir."
    },
    {
      h: "Zarflar (belirteçler)",
      body: "**Zarf**, fiilleri, fiilimsileri, sıfatları ya da başka zarfları niteleyen sözcüktür.\n\n| Tür | Sorusu | Örnek |\n| --- | --- | --- |\n| Durum | nasıl? | hızlı koştu, ağır ağır yürüdü, sessizce girdi |\n| Zaman | ne zaman? | dün geldi, akşam döner, hemen çık |\n| Yer-yön | nereye? | içeri girdi, yukarı çıktı, geri döndü |\n| Miktar | ne kadar? | çok çalıştı, biraz bekle, en güzel |\n| Soru | soru sorar | Niçin ağlıyorsun? Ne zaman gelirsin? |\n\nSık görülen zaman zarfları: dün, bugün, yarın, şimdi, hemen, demin, artık, henüz, hâlâ. Sık görülen miktar zarfları: çok, az, biraz, pek, en, daha, oldukça, epey, gayet.\n\n- **Miktar zarfları** fiilin yanı sıra sıfatı ve zarfı da niteleyebilir: “çok güzel” (sıfatı), “çok hızlı koştu” (zarfı).\n- **Yer-yön zarfları** ileri, geri, içeri, dışarı, yukarı, aşağı, öte, beri sözcükleridir ve **hâl eki almadan** fiili nitelerler. “Dışarı çıktı.” cümlesinde zarf, “Dışarıya çıktı.” cümlesinde isim vardır.\n- Zaman bildiren sözcük fiili zaman yönünden nitelemiyorsa zarf değildir: “Yarın çok önemli.” cümlesinde yarın, isimdir."
    },
    {
      h: "Sıfat mı, zarf mı, zamir mi?",
      body: "Bir sözcüğün türünü sözlükteki yeri değil, **cümledeki görevi** belirler:\n\n- İsmin önünde onu niteliyor ya da belirtiyorsa: **sıfat**\n- Fiili, sıfatı ya da zarfı niteliyorsa: **zarf**\n- İsmin yerini tutuyorsa: **zamir**\n\n| Sözcük | Sıfat | Zarf | Zamir |\n| --- | --- | --- | --- |\n| bu | Bu kitap güzel. | yok | Bunu al. |\n| çok | Çok kitap okudu. | Çok okudu. | Çoğu gelmedi. |\n| az | Az su içti. | Az konuştu. | Azı karar, çoğu zarar. |\n| hangi | Hangi yol? | yok | Hangisi? |\n| nasıl | Nasıl bir ev? | Nasıl yaptın? | yok |\n| güzel | Güzel bir gün. | Güzel konuştu. | yok |\n\n> Bağlam: Bir hava durumu haberindeki “Yarın yağmur aniden başlayacak ve oldukça soğuk bir hava gelecek.” cümlesinde yarın zaman zarfı, aniden durum zarfı, oldukça ise soğuk sıfatını niteleyen miktar zarfıdır."
    },
    {
      h: "TYT'de karıştırılanlar",
      body: "- Ne zaman, nasıl, niçin soru zarfıdır; kim, ne, hangisi ise soru zamiridir.\n- “Çok kitap” belgisiz sıfat, “çok çalıştı” miktar zarfı, “çoğu” belgisiz zamirdir.\n- Bu, ismin önündeyse sıfat; ek alıp ismin yerini tutuyorsa zamirdir: bu kalem, bunu.\n- Hâl eki almış yer-yön sözcüğü isimdir: içeriye, yukarıdan.\n- Kendi sözcüğü bir isimle birlikte kullanılsa da dönüşlülük zamiridir: kendi odam.\n- Neden, “Neden geldin?” cümlesinde soru zarfı; “Bunun nedeni ne?” cümlesinde ise ek almış bir isimdir.\n\nBu tür sorularda iki adım işe yarar: Önce sözcüğün hangi sözcükle ilişki kurduğunu bul, sonra ona uygun soruyu sor."
    }
  ],
  keyPoints: [
    "Zamir ismin yerini tutar; sıfat ismin önünde onu niteler: “Bunu al.” zamir, “bu kitap” sıfat.",
    "Zamir türleri: kişi, dönüşlülük (kendi), işaret, belgisiz, soru, ilgi (-ki).",
    "Zarf fiili, fiilimsiyi, sıfatı ya da başka bir zarfı niteler.",
    "Zarf türleri: durum (nasıl?), zaman (ne zaman?), yer-yön (nereye?), miktar (ne kadar?), soru.",
    "Yer-yön zarfları hâl eki almaz: “dışarı çıktı” zarf, “dışarıya çıktı” isim.",
    "Miktar zarfları sıfatı ve zarfı da niteler: çok güzel, daha hızlı.",
    "Soru sıfatı ismin önünde (hangi yol), soru zamiri ismin yerinde (hangisi) kullanılır.",
    "Kişi ekleri (geldim, geldin) zamir değildir."
  ],
  pitfalls: [
    "Ne zaman sözünü soru zamiri sanmak; bu bir soru zarfıdır.",
    "Hâl eki almış yer-yön sözcüğünü zarf saymak: “İçeriye girdi.” cümlesinde içeriye isimdir.",
    "Zaman bildiren her sözcüğü zarf saymak: “Yarın çok önemli.” cümlesinde yarın isimdir.",
    "Sözcüğün türünü ezberden söylemek; tür, cümledeki göreve göre belirlenir.",
    "“Çok” sözcüğünü isim önünde de zarf sanmak: “çok kitap” belgisiz sıfattır."
  ],
  examples: [
    {
      q: "“Ağır ağır yürüyen çocuk, birden çok hızlı koşmaya başladı.” cümlesindeki zarfları türleriyle belirtiniz.",
      a: "- **ağır ağır:** yürüyen fiilimsisini “nasıl?” sorusuyla niteler: durum zarfı.\n- **birden:** başladı fiilini “ansızın” anlamıyla niteler: durum zarfı.\n- **hızlı:** koşmaya fiilimsisini “nasıl?” sorusuyla niteler: durum zarfı.\n- **çok:** hızlı zarfını “ne kadar?” sorusuyla niteler: miktar zarfı.\n\nBu örnek, zarfların fiilimsileri ve başka zarfları da niteleyebildiğini gösterir."
    },
    {
      q: "“Bu, benim; o kitabı ise kimse okumadı. Hangisini istersin?” cümlelerindeki zamirleri bulunuz.",
      a: "- **Bu:** bir nesnenin yerini tutuyor: işaret zamiri.\n- **benim:** ben kişi zamirinin ilgi ekli biçimi: kişi zamiri.\n- **o kitabı:** Buradaki o, kitap isminin önünde onu belirtiyor; zamir değil işaret sıfatıdır.\n- **kimse:** belgisiz zamir.\n- **Hangisini:** soru zamiri."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki cümlelerin hangisinde “bu” sözcüğü zamir olarak kullanılmıştır?",
      choices: [
        "Bunu bana neden söylemedin?",
        "Bu yol bizi köye götürür.",
        "Bu sabah erken kalktım.",
        "Bu kitabı kim getirdi?",
        "Bu yaz tatile gideceğiz."
      ],
      answer: 0,
      why: "“Bunu” sözcüğünde bu, belirtme hâli eki alarak bir ismin yerini tutmuştur; işaret zamiridir. Diğer cümlelerde bu, yol, sabah, kitap ve yaz isimlerinin önünde onları belirten işaret sıfatıdır."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde yer-yön zarfı vardır?",
      choices: [
        "Dışarıya bakıp iç çekti.",
        "İçeriden sesler geliyordu.",
        "Çocuklar yukarı çıktı.",
        "Aşağısı çok kalabalık.",
        "Geriden gelenleri bekledik."
      ],
      answer: 2,
      why: "Yukarı sözcüğü hâl eki almadan çıktı fiilini yön bakımından nitelemiştir; yer-yön zarfıdır. Dışarıya, içeriden ve geriden hâl eki aldığı için; aşağısı ise iyelik eki alıp özne olduğu için isimdir."
    },
    {
      q: "Bir hava durumu sunucusu şöyle diyor: “Bu akşam rüzgâr birden sertleşecek, hafta sonu ise oldukça ılık bir hava bekleniyor.” Bu cümleyle ilgili aşağıdakilerden hangisi yanlıştır?",
      choices: [
        "“Birden” durum zarfıdır.",
        "“Oldukça” bir sıfatı niteleyen miktar zarfıdır.",
        "“Ilık” niteleme sıfatıdır.",
        "“Bu” işaret sıfatıdır.",
        "“Bir” sayı sıfatıdır."
      ],
      answer: 4,
      why: "“Ilık bir hava” sözünde bir, sayı bildirmez; “belli olmayan” anlamında belgisiz sıfattır. Birden durum zarfı, oldukça ılık sıfatını niteleyen miktar zarfı, ılık niteleme sıfatı, bu ise akşam sözcüğünü belirten işaret sıfatıdır."
    },
    {
      q: "“Çok” sözcüğü aşağıdaki cümlelerin hangisinde zamir olarak kullanılmıştır?",
      choices: [
        "Bu yıl çok kitap okudum.",
        "Seni çok özledim.",
        "Çok güzel bir gün geçirdik.",
        "Davet edilenlerin çoğu gelmedi.",
        "Çok çalışan kazanır."
      ],
      answer: 3,
      why: "Çoğu sözcüğü iyelik eki alarak “davet edilenlerin büyük kısmı” anlamında ismin yerini tutmuştur; belgisiz zamirdir. Çok kitap sözünde belgisiz sıfat; çok özledim, çok güzel ve çok çalışan sözlerinde ise miktar zarfı vardır."
    },
    {
      q: "Bir tiyatro metninden alınan şu konuşmayı okuyunuz:\n\nAhmet: Hangisini seçtin?\n\nAyşe: Ben de karar veremedim, kendime şaşırıyorum. Sen ne zaman karar vereceksin?\n\nBu konuşmada aşağıdakilerden hangisi yoktur?",
      choices: ["Soru zamiri", "İşaret zamiri", "Soru zarfı", "Dönüşlülük zamiri", "Bağlaç"],
      answer: 1,
      why: "Hangisini soru zamiri, ne zaman soru zarfı, kendime dönüşlülük zamiri, “Ben de” sözündeki de ise bağlaçtır. Konuşmada bu, şu, o gibi bir işaret zamiri yoktur; ben ve sen kişi zamiridir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Zamirler ve Zarflar",
      subtitle: "İsmin yerini tutanlar, eylemi niteleyenler",
      say: "Merhaba! Bu derste iki önemli sözcük türünü işleyeceğiz: ismin yerini tutan zamirleri ve fiili, sıfatı ya da başka bir zarfı niteleyen zarfları. Sonunda aynı sözcüğün sıfat, zarf ve zamir olarak kullanılışını ayırt edebileceksin."
    },
    {
      type: "bullets",
      title: "Zamir türleri",
      items: ["Kişi: ben, sen, o · Dönüşlülük: kendi", "İşaret: bu, şu, o, öteki", "Belgisiz: herkes, hepsi, biri, kimse", "Soru: kim, ne, hangisi", "İlgi: benimki, seninki"],
      say: "Kişi zamirleri insanların yerini tutar; kendi ise dönüşlülük zamiridir. Bu, şu, o gibi işaret zamirleri gösterme yoluyla, herkes ve hepsi gibi belgisiz zamirler de belirsiz olarak ismin yerini alır. Kim, ne, hangisi soru zamiridir; benimki ve seninki ise ilgi zamiri taşır."
    },
    {
      type: "bullets",
      title: "Zarf türleri",
      items: ["Durum: hızlı koştu (nasıl?)", "Zaman: dün geldi (ne zaman?)", "Yer-yön: içeri girdi (nereye?)", "Miktar: çok güzel (ne kadar?)", "Soru: niçin, nasıl, ne zaman"],
      say: "Zarflar beş türdür. Durum zarfı nasıl, zaman zarfı ne zaman, yer yön zarfı nereye, miktar zarfı ne kadar sorusuna cevap verir. Niçin, nasıl, ne zaman gibi sözcüklerle soru soruyorsak bunlar da soru zarfıdır."
    },
    {
      type: "compare",
      title: "Yer-yön zarfı mı, isim mi?",
      left: { label: "Zarf", items: ["Dışarı çıktı.", "Ek almaz, fiili niteler"] },
      right: { label: "İsim", items: ["Dışarıya çıktı.", "Hâl eki alınca isim olur"] },
      say: "İleri, geri, içeri, dışarı, yukarı, aşağı gibi sözcükler ek almadan fiili nitelediğinde yer yön zarfıdır. Aynı sözcük hâl eki alırsa artık isim olur. Dışarı çıktı cümlesinde zarf, dışarıya çıktı cümlesinde isim vardır."
    },
    {
      type: "bullets",
      title: "Aynı sözcük, üç tür",
      items: ["Sıfat: Çok kitap okudu.", "Zarf: Çok okudu.", "Zamir: Çoğu gelmedi.", "Sıfat: Hangi yol? · Zamir: Hangisi?"],
      say: "Sözcüğün türünü cümledeki görevi belirler. Çok sözcüğü kitap isminin önünde belgisiz sıfat, okudu fiilini nitelerken miktar zarfı, ek alıp ismin yerini tutunca belgisiz zamirdir. Hangi yol dersek sıfat, hangisi dersek zamir kullanmış oluruz."
    },
    {
      type: "example",
      title: "Zarfın zarfı",
      q: "“Çocuk birden çok hızlı koşmaya başladı.”",
      a: "birden: durum · hızlı: durum · çok: miktar (hızlı'yı niteler)",
      say: "Bu cümlede birden sözcüğü başlama eyleminin, hızlı sözcüğü ise koşma eyleminin nasıl olduğunu anlatır; ikisi de durum zarfıdır. Çok sözcüğü ise hızlı zarfını niteleyen bir miktar zarfıdır. Yani zarflar başka zarfları da niteleyebilir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Zamir ismin yerini tutar", "Zarf fiili, sıfatı, zarfı niteler", "Hâl eki alan yer-yön sözcüğü isimdir", "Türü cümledeki görev belirler"],
      say: "Özetleyelim: Zamir ismin yerini tutar, zarf ise fiili, sıfatı ya da başka bir zarfı niteler. Hâl eki alan yer yön sözcüğü isimdir. Bir sözcüğün türünü her zaman cümledeki görevine bakarak belirle. Şimdi mini teste geç!"
    }
  ]
});
