/*
 * Türkçe — Dil Bilgisi 2: Edat, bağlaç, ünlem; fiiller, fiilimsiler, çatı; cümle bilgisi; anlatım bozuklukları.
 */
TYT.unit({
  subject: "turkce",
  id: "tr-dil2-edat-baglac",
  order: 300,
  title: "Edat, Bağlaç ve Ünlem",
  grade: 9,
  maarif: null
});

TYT.unit({
  subject: "turkce",
  id: "tr-dil2-fiil",
  order: 301,
  title: "Fiiller, Fiilimsiler ve Çatı",
  grade: 10,
  maarif: null
});

TYT.unit({
  subject: "turkce",
  id: "tr-dil2-cumle",
  order: 302,
  title: "Cümle Bilgisi: Ögeler ve Cümle Türleri",
  grade: 10,
  maarif: null
});

TYT.unit({
  subject: "turkce",
  id: "tr-dil2-anlatim",
  order: 303,
  title: "Anlatım Bozuklukları",
  grade: 11,
  maarif: null
});

TYT.topic({
  unit: "tr-dil2-edat-baglac",
  id: "tr-edat-baglac-unlem",
  title: "Edat (İlgeç), Bağlaç ve Ünlem",
  minutes: 40,
  level: 2,
  freq: 2,
  summary: "Edatların, bağlaçların ve ünlemlerin cümleye kattığı anlamları, edat ile bağlacı ayırt etmeyi ve TYT'nin sevdiği “ile, ancak, yalnız, de” ayrımlarını öğreneceksin.",
  goals: [
    "Edatları kattıkları anlam ilgisine ve istedikleri hâle göre sınıflandırır.",
    "Bağlaçların sözcükler ve cümleler arasında kurduğu anlam ilişkisini yorumlar.",
    "Aynı sözcüğün edat, bağlaç ya da başka bir tür olarak kullanımını bağlamdan ayırt eder.",
    "Ünlemlerin metne kattığı duygu ve seslenme işlevini açıklar."
  ],
  sections: [
    {
      h: "Edat (ilgeç): tek başına anlamı yok, görevi var",
      body: "**Edatlar**, tek başına bir varlığı ya da kavramı karşılamayan; kendinden önceki sözcükle bir **edat öbeği** kurarak cümleye anlam ilgisi katan sözcüklerdir. Çekim eki almazlar ve çoğu zaman zarf tümleci olan öbekler kurarlar: “Senin için geldim.”\n\nEdatlar, önlerindeki sözcükten belli bir hâl ister:\n\n| Önceki sözcük | Edatlar | Örnek |\n| --- | --- | --- |\n| Yalın ya da ilgi hâli | gibi, için, kadar, ile | kuş gibi, senin kadar |\n| Yönelme hâli (-e) | göre, doğru, karşı, kadar, rağmen, dek, değin | eve doğru, akşama kadar |\n| Ayrılma hâli (-den) | beri, dolayı, ötürü, başka, itibaren, önce, sonra | dünden beri, yağmurdan dolayı |\n\n> Dikkat: Kişi ve işaret zamirleri “gibi, için, kadar, ile” ile ilgi eki alır: benim gibi, bunun için. Çokluk ekli zamirler almaz: onlar gibi, bunlar için.\n\n“Kadar” iki satırda birden geçer: “senin kadar” karşılaştırma, “akşama kadar” sınır bildirir. Edatların kattığı başlıca anlamlar şunlardır: benzetme (gibi), amaç ve neden (için, dolayı, ötürü), araç ve birliktelik (ile), yön (doğru, karşı), sınırlama (ancak, yalnız), zaman (beri, dek, itibaren)."
    },
    {
      h: "Sözcük türü bağlama göre değişir",
      body: "Bir sözcüğün edat olduğunu ezberden değil, cümledeki görevinden anlarsın. Edat, kendinden önceki sözcüğe yaslanır; tek başına bir şeyi nitelemez.\n\n- “Eve **doğru** yürüdü.” → edat (yön)\n- “**Doğru** cevabı buldu.” → sıfat\n- “**Doğru** söyledi.” → zarf\n- “**Doğruyu** söyle.” → isim\n\nAynı durum “karşı, başka, önce, sonra” gibi sözcüklerde de görülür: “Karşı evde oturuyor.” cümlesinde “karşı” sıfat, “Bana karşı dürüst ol.” cümlesinde edattır."
    },
    {
      h: "Bağlaç: sözleri ve cümleleri bağlar",
      body: "**Bağlaçlar**, eş görevli sözcükleri, söz öbeklerini ya da cümleleri birbirine bağlayan ve aralarında anlam ilişkisi kuran sözcüklerdir. Cümleden çıkarıldıklarında cümle genellikle kurallı kalır ama anlam daralır ya da değişir.\n\n| Anlam ilişkisi | Bağlaçlar |\n| --- | --- |\n| Ekleme, eşitlik | ve, ile, de, hem…hem, hatta |\n| Karşıtlık | ama, fakat, ancak, yalnız, oysa, hâlbuki |\n| Seçenek | ya…ya, ya da, veya, yahut, ister…ister |\n| Olumsuzluk | ne…ne |\n| Neden, gerekçe | çünkü, madem, zira |\n| Açıklama | yani, ki |\n\n> Dikkat: “Ne…ne” bağlacı cümleye olumsuz anlam katar; bu yüzden yüklem **olumlu** kalmalıdır: “Ne aradı ne sordu.” Yüklemi olumsuz yapmak anlatım bozukluğudur.\n\n**“De” bağlacı** her zaman ayrı yazılır ve “te, ta” biçimine girmez. Farklı anlamlar katabilir: ekleme (“Ben de geleceğim.”), karşıtlık (“Aradım da açmadı.”), sitem (“Söyledim de dinledin mi?”), pekiştirme (“Güzel de bir ev almışlar.”).\n\n**“Ki” bağlacı** da ayrı yazılır: “Duydum ki taşınıyormuşsun.” Yalnızca kalıplaşmış birkaç sözcükte bitişiktir: belki, çünkü, hâlbuki, mademki, meğerki, oysaki, sanki."
    },
    {
      h: "Edat mı, bağlaç mı? Üç kritik ayrım",
      body: "1. **İle:** “Ve” ile değiştirilebiliyorsa bağlaçtır: “Annem ile babam geldi.” Değiştirilemiyorsa araç, birliktelik ya da durum bildiren edattır: “Trenle gitti.”, “Arkadaşıyla konuştu.”, “Sevinçle bağırdı.” Ek gibi bitişik yazılması türünü değiştirmez: “Ali'yle Veli geldi.” cümlesinde yine bağlaçtır.\n2. **Ancak, yalnız:** “Sadece” anlamındaysa edat, “ama” anlamındaysa bağlaçtır: “Bu sorunu ancak sen çözersin.” (edat), “Çok çalıştı, ancak kazanamadı.” (bağlaç). “Yalnız” ayrıca sıfat (“yalnız adam”) ve zarf (“yalnız yaşıyor”) olabilir.\n3. **De:** Ayrı yazılan “de” bağlaçtır; bitişik “-de” bulunma hâli ekidir: “Evde kaldı.” / “Ev de satıldı.” Bağlacı çıkarınca cümle bozulmaz, hâl ekini çıkarınca bozulur."
    },
    {
      h: "Ünlem: duygunun ve seslenmenin sözcüğü",
      body: "**Ünlemler**, sevinç, korku, şaşkınlık, acı gibi duyguları ya da seslenme, cevap gibi durumları anlatan sözcüklerdir.\n\n- Duygu: ah, oh, of, eyvah, vah, aman\n- Seslenme: ey, hey, hişt, be, bre\n- Cevap ve onay: evet, hayır, peki\n\nAsıl türü ünlem olmayan sözcükler de ünlem görevinde kullanılabilir: “Yangın!”, “Harika!”, “Ayıp!” Ünlemlerden sonra genellikle virgül ya da ünlem işareti konur: “Eyvah, kapıyı kilitlemeyi unuttum!” Ünlemler cümlenin ögesi değildir; **cümle dışı unsur** sayılır.\n\n> Bağlam: Mesajlaşırken “Of, yine mi sınav!” yazan biriyle “Oh, sınav bitti!” yazan birinin duygusu yalnızca ünlemden anlaşılır. Ünlemler yazılı dilde ses tonunun yerini tutar; metindeki duygu değişimini soran sorularda güçlü bir ipucudur."
    }
  ],
  keyPoints: [
    "Edatlar tek başına anlam taşımaz; önceki sözcükle edat öbeği kurar ve çekim eki almaz.",
    "Yalın ya da ilgi hâli isteyen edatlar: gibi, için, kadar, ile.",
    "Yönelme hâli isteyenler: göre, doğru, karşı, kadar, rağmen, dek, değin.",
    "Ayrılma hâli isteyenler: beri, dolayı, ötürü, başka, itibaren, önce, sonra.",
    "“İle”, “ve” ile değiştirilebiliyorsa bağlaç, değiştirilemiyorsa edattır.",
    "“Ancak” ve “yalnız”: “sadece” anlamında edat, “ama” anlamında bağlaç.",
    "Bağlaç olan “de” ayrı yazılır; çıkarılınca cümle kurallı kalır.",
    "“Ne…ne” bağlaçlı cümlede yüklem olumlu olmalıdır.",
    "Ünlemler duygu, seslenme ve cevap bildirir; cümle dışı unsurdur."
  ],
  pitfalls: [
    "“Doğru, karşı, başka” gibi sözcükleri her cümlede edat sanmak; sıfat, zarf ya da isim olabilirler.",
    "Bulunma hâli eki “-de” ile bağlaç “de”yi karıştırmak: “Evde kaldı.” / “Ev de satıldı.”",
    "Bitişik yazıldı diye her “-le”yi edat saymak: “Ali'yle Veli geldi.” cümlesinde “ile” bağlaçtır.",
    "“Ne…ne” bağlacıyla olumsuz yüklem kullanmak: “Ne aradı ne sormadı.” yanlıştır."
  ],
  examples: [
    {
      q: "Aşağıdaki cümlelerde “ile” sözcüğünün türünü belirleyiniz.\n\nI. Kardeşimle kitapçıya gittik.\nII. Ankara ile İstanbul arasında hızlı tren var.\nIII. Bu resmi suluboyayla yapmış.",
      a: "Her cümlede “ile” yerine “ve” koymayı dene:\n\n- **I.** “Kardeşim ve kitapçıya gittik” anlamsızdır. “İle” burada **birliktelik** bildiren edattır.\n- **II.** “Ankara ve İstanbul arasında” denebilir. “İle” iki ismi eşit görevde bağladığı için **bağlaçtır**.\n- **III.** “Suluboya ve yapmış” olmaz. “İle” **araç** bildiren edattır.\n\nSonuç: Yalnızca II. cümlede bağlaç vardır."
    },
    {
      q: "“Ancak” sözcüğünün türünü belirleyiniz.\n\nI. Bu kapıyı ancak bu anahtar açar.\nII. Bilet almak istedik, ancak gişe kapanmıştı.",
      a: "- **I.** “Ancak” sözcüğünü “sadece” ile değiştirebiliriz: “Bu kapıyı sadece bu anahtar açar.” Bir ögeyi sınırladığı için **edattır**.\n- **II.** “Ancak” sözcüğü “ama” anlamındadır ve iki cümleyi karşıtlık ilişkisiyle bağlar. Bu yüzden **bağlaçtır**."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki cümlelerin hangisinde “ile” sözcüğü bağlaç olarak kullanılmıştır?",
      choices: [
        "Mektubu kurşun kalemle yazmış.",
        "Ödevini arkadaşıyla birlikte hazırladı.",
        "Kahvaltıda çay ile simit hiç eksik olmazdı.",
        "Haberi büyük bir sevinçle karşıladı.",
        "Otobüsle gelmek daha uzun sürer."
      ],
      answer: 2,
      why: "“Çay ile simit” yerine “çay ve simit” denebilir; “ile” iki eş görevli ismi bağladığı için bağlaçtır. Diğer seçeneklerde “ile” araç (kalemle, otobüsle), birliktelik (arkadaşıyla) ya da durum (sevinçle) bildiren edattır."
    },
    {
      q: "Okul kütüphanesinin kapısında şu duyuru asılı: “Okuma salonu hafta sonu da açıktır; yalnız saat 17.00'den sonra salona giriş yapılamaz.”\n\nBu duyurudaki “yalnız” sözcüğünün türü ve anlamı aşağıdakilerin hangisinde doğru verilmiştir?",
      choices: [
        "“Sadece” anlamında edat",
        "“Ama” anlamında bağlaç",
        "“Tek başına” anlamında zarf",
        "“Kimsesiz” anlamında sıfat",
        "Seslenme bildiren ünlem"
      ],
      answer: 1,
      why: "“Yalnız” sözcüğü iki cümle arasında bir kısıtlama ve karşıtlık ilişkisi kurar; yerine “ama” konabilir. Bu yüzden bağlaçtır. “Sadece” anlamında olsaydı edat olurdu."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde edat, ayrılma hâli eki almış bir sözcükle kullanılmıştır?",
      choices: [
        "Okula doğru hızlı adımlarla yürüdü.",
        "Senin gibi düşünen çok kişi var.",
        "Bu hediyeyi annem için aldım.",
        "Herkese karşı nazik davranırdı.",
        "Sabahtan beri seni bekliyorum."
      ],
      answer: 4,
      why: "“Beri” edatı ayrılma hâli ister: sabah-tan beri. “Doğru” ve “karşı” yönelme hâli (okula, herkese), “gibi” ilgi hâli (senin), “için” yalın hâl (annem) ister."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde bağlaç kullanımından kaynaklanan bir anlatım bozukluğu vardır?",
      choices: [
        "Ne telefonu açtı ne de mesajlara cevap vermedi.",
        "Hem okuyor hem de hafta sonları çalışıyor.",
        "Ya bu akşam gel ya da yarın sabah ara.",
        "Gerek öğretmenler gerekse öğrenciler törene katıldı.",
        "Çok yorulmuştu ama işini bitirmeden çıkmadı."
      ],
      answer: 0,
      why: "“Ne…ne” bağlacı cümleye zaten olumsuzluk katar; yüklemin de olumsuz olması (“vermedi”) anlatım bozukluğudur. Doğrusu: “Ne telefonu açtı ne de mesajlara cevap verdi.”"
    },
    {
      q: "Bir öğrencinin günlüğünden:\n\n(I) Eyvah, otobüsü kaçırdım! (II) Arkadan gelen dolmuşa el salladım. (III) Hey, beni de alın! (IV) Şoför beni görünce durdu. (V) Oh, derse yetiştim!\n\nBu metinle ilgili aşağıdakilerden hangisi söylenemez?",
      choices: [
        "I. cümlede telaş bildiren bir ünlem vardır.",
        "III. cümlede seslenme bildiren bir ünlem vardır.",
        "III. cümlede ekleme anlamı katan bir bağlaç vardır.",
        "IV. cümlede bir edat kullanılmıştır.",
        "V. cümlede rahatlama bildiren bir ünlem vardır."
      ],
      answer: 3,
      why: "IV. cümlede (“Şoför beni görünce durdu.”) edat yoktur; “görünce” bir zarf-fiildir. I. cümlede “eyvah”, III. cümlede “hey” ve V. cümlede “oh” ünlemdir; III. cümledeki “de” ise “ben de dâhil” anlamında ekleme bildiren bağlaçtır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Edat, Bağlaç ve Ünlem",
      subtitle: "Küçük sözcükler, büyük görevler",
      say: "Merhaba! Bu derste tek başına anlamı olmayan ama cümleye yön veren küçük sözcükleri inceleyeceğiz: edatlar, bağlaçlar ve ünlemler. Özellikle ile, ancak ve de sözcüklerinin farklı görevleri TYT'de sık sorulur."
    },
    {
      type: "bullets",
      title: "Edatlar hangi hâli ister?",
      items: ["Yalın ya da ilgi: gibi, için, kadar, ile", "Yönelme: göre, doğru, karşı, rağmen", "Ayrılma: beri, dolayı, ötürü, itibaren"],
      say: "Edatlar kendinden önceki sözcükle bir öbek kurar ve ondan belli bir hâl ister. Gibi, için, kadar ve ile yalın ya da ilgi hâlindeki sözcükle gelir. Göre, doğru ve karşı yönelme hâli ister. Beri, dolayı ve ötürü ise ayrılma hâlindeki sözcükle kullanılır."
    },
    {
      type: "bullets",
      title: "Bağlaçların anlam ilişkileri",
      items: ["Ekleme: ve, de, hem…hem", "Karşıtlık: ama, fakat, oysa", "Seçenek: ya da, veya, ister…ister", "Olumsuzluk: ne…ne", "Neden: çünkü, madem"],
      say: "Bağlaçlar sözcükleri ve cümleleri birbirine bağlar, aralarında anlam ilişkisi kurar. Ve bağlacı ekleme, ama bağlacı karşıtlık, ya da bağlacı seçenek bildirir. Ne ne bağlacına dikkat et: Cümleye olumsuz anlam kattığı için yüklem olumlu kalmalıdır."
    },
    {
      type: "compare",
      title: "İle: edat mı, bağlaç mı?",
      left: { label: "Bağlaç", items: ["“Ve” ile değiştirilebilir", "Annem ile babam geldi."] },
      right: { label: "Edat", items: ["“Ve” ile değiştirilemez", "Trenle gitti.", "Sevinçle bağırdı."] },
      say: "İle sözcüğünü gördüğünde yerine ve koymayı dene. Annem ile babam geldi cümlesinde annem ve babam diyebiliriz; yani ile bağlaçtır. Trenle gitti cümlesinde ise ve kullanamayız; buradaki ile araç bildiren bir edattır."
    },
    {
      type: "example",
      title: "“Ancak” sözcüğünün iki yüzü",
      q: "I. Bu kapıyı ancak bu anahtar açar.\nII. Bilet almak istedik, ancak gişe kapanmıştı.",
      a: "I. “sadece” anlamında → edat\nII. “ama” anlamında → bağlaç",
      say: "Birinci cümlede ancak, sadece anlamında kullanılmış ve bir ögeyi sınırlamış; bu yüzden edattır. İkinci cümlede ise ama anlamında iki cümleyi bağlamış; bu da onu bağlaç yapar. Yalnız sözcüğü için de aynı yolu izleyebilirsin."
    },
    {
      type: "bullets",
      title: "Ünlemler",
      items: ["Duygu: ah, oh, eyvah, vah", "Seslenme: ey, hey, hişt", "Cevap: evet, hayır, peki", "Cümle dışı unsurdur"],
      say: "Ünlemler duyguları ya da seslenmeyi anlatır. Eyvah telaşı, oh rahatlamayı, hey ise seslenmeyi gösterir. Asıl türü ünlem olmayan sözcükler de ünlem görevinde kullanılabilir. Unutma, ünlemler cümlenin ögesi değildir; cümle dışı unsur sayılır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Edat öbek kurar, çekim eki almaz", "İle: “ve” olabiliyorsa bağlaç", "Ancak, yalnız: sadece → edat, ama → bağlaç", "Bağlaç olan de ayrı yazılır", "Ne…ne ile yüklem olumlu olur"],
      say: "Özetleyelim: Edatlar önceki sözcükle öbek kurar. İle sözcüğü ve ile değiştirilebiliyorsa bağlaçtır. Ancak ve yalnız, sadece anlamındaysa edat, ama anlamındaysa bağlaçtır. Bağlaç olan de her zaman ayrı yazılır. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "tr-dil2-fiil",
  id: "tr-fiiller-anlam-kip",
  title: "Fiiller I: Anlam, Kip, Kişi ve Zaman Kayması",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Fiilleri anlamlarına göre iş, durum ve oluş olarak ayırmayı; haber ve dilek kiplerini, kişi eklerini ve bir kip ekinin başka bir kipin anlamında kullanıldığı zaman kaymasını öğreneceksin.",
  goals: [
    "Fiilleri iş, durum ve oluş bildirmelerine göre sınıflandırır.",
    "Çekimli bir fiilde kip ve kişi eklerini ayırt eder.",
    "Haber ve dilek kiplerinin cümleye kattığı anlamları karşılaştırır.",
    "Metinlerdeki zaman kaymalarını belirler ve anlatıma etkisini yorumlar."
  ],
  sections: [
    {
      h: "Anlamlarına göre fiiller: iş, durum, oluş",
      body: "**Fiiller** (eylemler) iş, oluş ya da durum bildiren sözcüklerdir; mastar ekiyle (-mak, -mek) söylenirler. Anlamlarına göre üçe ayrılırlar:\n\n- **İş (kılış) fiilleri:** Öznenin yaptığı iş bir nesneyi etkiler; başına “onu” getirilebilir: okumak, kesmek, boyamak, yazmak.\n- **Durum fiilleri:** Nesne almaz; öznenin içinde bulunduğu durumu anlatır: uyumak, gülmek, koşmak, oturmak, susmak.\n- **Oluş fiilleri:** Nesne almaz; zaman içinde **kendiliğinden** gerçekleşen bir değişimi anlatır, başı ve sonu belirgin değildir: büyümek, sararmak, acıkmak, yaşlanmak, solmak, paslanmak.\n\n> İpucu: Önce “onu” ekleyip dene. Olmuyorsa “Bu değişim zamanla kendiliğinden mi oluyor?” diye sor. Cevap evetse oluş, hayırsa durum fiilidir."
    },
    {
      h: "Kip ve kişi: fiil nasıl çekimlenir?",
      body: "Çekimli bir fiil, yargı bildiren parçalardan oluşur:\n\n`kök ya da gövde + kip eki + kişi eki` → gel-ecek-sin\n\n**Kip**, fiilin zamanını ya da dilek, gereklilik, istek gibi anlamını gösterir. Kipler iki gruptur: zaman bildiren **haber (bildirme) kipleri** ve tasarlanan bir durumu bildiren **dilek (tasarlama) kipleri**.\n\n| Kip | Ek | Örnek |\n| --- | --- | --- |\n| Görülen geçmiş (haber) | -dı | geldi |\n| Öğrenilen geçmiş (haber) | -mış | gelmiş |\n| Şimdiki zaman (haber) | -yor, -makta | geliyor |\n| Gelecek zaman (haber) | -acak | gelecek |\n| Geniş zaman (haber) | -r, -ar, -ır; olumsuzu -maz | gelir, gelmez |\n| Gereklilik (dilek) | -malı | gelmeli |\n| Dilek-şart (dilek) | -sa | gelse |\n| İstek (dilek) | -a | gele |\n| Emir (dilek) | eki yok | gel |\n\n**Kişi ekleri** işi kimin yaptığını gösterir. Görülen geçmiş zaman ve dilek-şart kipi iyelik kökenli kişi ekleri alır (geldim, geldik; gelsem, gelsek); diğer haber kiplerinde ve gereklilik kipinde zamir kökenli ekler kullanılır (geliyorum, geliriz, gelmeliyim). İstek ve emir kiplerinin kendine özgü kişi ekleri vardır (geleyim, gelelim; gelsin, gelin). Emir kipinin birinci kişisi yoktur; ikinci tekil kişide ek kullanılmaz: gel, gelsin, gelin, gelsinler."
    },
    {
      h: "Kiplerin anlam ayrıntıları",
      body: "- **Görülen geçmiş** kesinlik ve tanıklık bildirir: “Toplantı bitti.”\n- **Öğrenilen geçmiş** başkasından duyulan ya da sonradan fark edilen bir durumu anlatır: “Toplantı bitmiş.”, “Saatlerce uyumuşum.”\n- **Geniş zaman** her zaman geçerli olanı, alışkanlığı ya da genel doğruları anlatır: “Babam sabahları yürüyüş yapar.”\n- **Dilek kipleri** yargıyı gerçekleşmiş bir olay olarak değil, istenen ya da tasarlanan bir durum olarak sunar: “Keşke gelse.”, “Erken yatmalısın.”"
    },
    {
      h: "Zaman kayması",
      body: "**Zaman kayması** (anlam kayması), bir kip ekinin kendi anlamı dışında başka bir kipin yerine kullanılmasıdır. Cümledeki bir zaman ifadesi ya da bağlam bu kaymayı gösterir.\n\n| Cümle | Ekin biçimi | Taşıdığı anlam |\n| --- | --- | --- |\n| Yarın Ankara'ya gidiyorum. | şimdiki zaman | gelecek zaman |\n| 1453'te Fatih İstanbul'u fethediyor. | şimdiki zaman | geçmiş zaman |\n| Dünya, Güneş'in çevresinde dönüyor. | şimdiki zaman | geniş zaman |\n| Yarın size uğrarım. | geniş zaman | gelecek zaman |\n| Bu gidişle sınıfta kaldın. | görülen geçmiş | gelecek zaman |\n| Yarın erkenden kalkacaksın. | gelecek zaman | emir |\n\n> İpucu: Eki, anlamını taşıdığı kiple değiştir. “Yarın gidiyorum” yerine “Yarın gideceğim” dediğinde anlam bozulmuyorsa zaman kayması vardır."
    },
    {
      h: "Bağlamda zaman kayması",
      body: "Zaman kayması bir hata değil, anlatıma canlılık katan bir tekniktir. Belgesel ve tarih anlatılarında geçmiş olaylar şimdiki zamanla anlatılır; izleyici olayı o anda yaşıyormuş gibi hisseder. Haber başlıklarında “Bakan yarın kente geliyor.” gibi cümlelerle yakın gelecek bildirilir. Bir anne çocuğuna “Ödevini bitireceksin!” dediğinde gelecek zaman eki emrin yerini alır ve söze kesinlik katar.\n\n> TYT'de nasıl sorulur? Numaralanmış cümlelerden hangisinde zaman kayması olduğu ya da bir metinde hangi kipin hangi anlamda kullanıldığı sorulur. Ekin biçimine değil, cümlenin bağlamına bak."
    }
  ],
  keyPoints: [
    "İş fiili nesne alabilir (“onu okumak”); durum ve oluş fiilleri nesne almaz.",
    "Oluş fiilleri zamanla kendiliğinden gerçekleşen değişimi anlatır: sararmak, büyümek, acıkmak.",
    "Çekimli fiil = kök ya da gövde + kip eki + kişi eki.",
    "Haber kipleri: -dı, -mış, -yor, -acak, -r/-ar/-ır.",
    "Dilek kipleri: gereklilik -malı, dilek-şart -sa, istek -a, emir (eksiz).",
    "Görülen geçmiş ve dilek-şart kipi iyelik kökenli kişi eki alır: geldim, gelsek.",
    "Emir kipinin birinci kişisi yoktur; ikinci tekil kişide ek yoktur: gel.",
    "Zaman kayması: ek bir kipin biçimini taşır ama başka bir kipin anlamını verir."
  ],
  pitfalls: [
    "Ekin biçimine bakıp bağlamı atlamak: “Yarın geliyor.” cümlesinde anlam gelecek zamandır.",
    "Durum ile oluş fiillerini karıştırmak: uyumak durum, acıkmak oluş fiilidir.",
    "Her “-mış”ı öğrenilen geçmiş kip eki sanmak: “pişmiş yemek” sözcüğünde sıfat-fiil eki, “hastaymış” sözcüğünde ek fiilin rivayet biçimidir.",
    "Geniş zamanı şimdiki zamanla karıştırmak: geniş zaman her zaman geçerli olanı ya da alışkanlığı anlatır."
  ],
  examples: [
    {
      q: "“Kardeşim yarın sabah okula erken gidiyor. Annem ona ‘Kahvaltı etmeden çıkmayacaksın!’ diye tembihledi.” Bu metindeki fiillerde zaman kayması olup olmadığını belirleyiniz.",
      a: "1. **gidiyor:** Biçimce şimdiki zamandır ama “yarın” sözcüğü yüzünden gelecek zaman anlamı taşır → zaman kayması.\n2. **çıkmayacaksın:** Biçimce gelecek zamandır ama annenin tembihi olduğu için emir anlamındadır (“çıkma!”) → zaman kayması.\n3. **tembihledi:** Görülen geçmiş zaman eki kendi anlamında kullanılmıştır → kayma yok."
    },
    {
      q: "“Okumak, uyumak, sararmak” fiillerini anlamlarına göre sınıflandırınız.",
      a: "- **okumak:** “Onu okumak” denebilir; iş bir nesneyi etkiler → iş fiili.\n- **uyumak:** “Onu uyumak” denemez; bir değişim değil, öznenin hâli anlatılır → durum fiili.\n- **sararmak:** Nesne almaz; yaprak zamanla kendiliğinden sararır → oluş fiili."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki cümlelerin hangisinde zaman kayması yoktur?",
      choices: [
        "Gelecek hafta İzmir'e taşınıyoruz.",
        "1071'de Alp Arslan, Malazgirt'te Bizans ordusunu yeniyor.",
        "Bu gidişle yine sınıfta kaldın.",
        "Kardeşim şu anda odasında ders çalışıyor.",
        "Yarın sabah ilk iş sizi ararım."
      ],
      answer: 3,
      why: "“Şu anda … çalışıyor” cümlesinde şimdiki zaman eki kendi anlamındadır. Diğerlerinde şimdiki zaman gelecek (taşınıyoruz) ve geçmiş (yeniyor), görülen geçmiş gelecek (kaldın), geniş zaman da gelecek (ararım) anlamında kullanılmıştır."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinin yüklemi oluş bildiren bir fiildir?",
      choices: [
        "Çocuklar bahçede saatlerce koştu.",
        "Annem bize uzun bir mektup yazdı.",
        "Bahçedeki güller birkaç günde soldu.",
        "Dedem öğleden sonra biraz uyudu.",
        "Babam eski kapıyı yeşile boyadı."
      ],
      answer: 2,
      why: "“Solmak” nesne almaz ve zaman içinde kendiliğinden gerçekleşen bir değişimi anlatır; oluş fiilidir. “Koşmak, uyumak” durum; “yazmak, boyamak” iş fiilidir."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde yüklem dilek kiplerinden biriyle çekimlenmiştir?",
      choices: [
        "Bu kitabı mutlaka okumalısın.",
        "Toplantı yarın saat onda başlayacak.",
        "Dün akşam erkenden uyumuş.",
        "Bu dağlara her yıl kar yağar.",
        "Misafirler az önce geldi."
      ],
      answer: 0,
      why: "“Okumalısın” fiilinde gereklilik kipi eki (-malı) vardır; gereklilik bir dilek kipidir. Diğer seçeneklerde gelecek, öğrenilen geçmiş, geniş ve görülen geçmiş zaman, yani haber kipleri kullanılmıştır."
    },
    {
      q: "Bir belgeselin seslendirme metninden:\n\n“Yıl 1923. Ankara'da yeni bir devletin temelleri atılıyor. Meclis 29 Ekim'de cumhuriyeti ilan ediyor ve halk bu haberi coşkuyla karşılıyor.”\n\nBu metinde fiillerin kullanımıyla ilgili aşağıdakilerden hangisi söylenebilir?",
      choices: [
        "Olaylar başkasından duyulan geçmiş zamanla aktarılmıştır.",
        "Gelecek zaman anlamı taşıyan dilek kipleri kullanılmıştır.",
        "Geniş zaman eki emir anlamında kullanılmıştır.",
        "Yüklemlerin tamamı birinci çoğul kişiyle çekimlenmiştir.",
        "Şimdiki zaman ekiyle geçmişte yaşanmış olaylar anlatılmıştır."
      ],
      answer: 4,
      why: "“Atılıyor, ilan ediyor, karşılıyor” fiilleri biçimce şimdiki zamandadır ama 1923'te yaşanmış olayları anlatır. Bu, anlatıyı canlandırmak için yapılan bir zaman kaymasıdır."
    },
    {
      q: "Bir annenin buzdolabına bıraktığı not: “Yemeğin fırında. Akşam eve geldiğinde önce ödevlerini bitireceksin, sonra odanı toplayacaksın.”\n\nBu nottaki “bitireceksin” ve “toplayacaksın” fiilleriyle ilgili aşağıdakilerden hangisi doğrudur?",
      choices: [
        "Gelecek zaman eki istek anlamında kullanılmıştır.",
        "Gelecek zaman eki emir anlamında kullanılmıştır.",
        "Şimdiki zaman yerine gelecek zaman kullanılmıştır.",
        "Gelecek zaman eki geçmişte yapılmış bir işi anlatmıştır.",
        "Fiiller dilek-şart kipiyle çekimlenmiştir."
      ],
      answer: 1,
      why: "Anne, çocuğuna yapması gerekenleri buyurmaktadır: “bitir, topla”. Gelecek zaman eki emir kipinin yerine kullanılmıştır; bu bir zaman (kip) kaymasıdır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Fiiller I",
      subtitle: "Anlam, kip, kişi ve zaman kayması",
      say: "Merhaba! Bu derste fiilleri anlamlarına göre ayırmayı, kip ve kişi eklerini tanımayı öğreneceğiz. Son olarak TYT'nin çok sevdiği zaman kaymasını örneklerle çözeceğiz."
    },
    {
      type: "bullets",
      title: "Anlamına göre fiiller",
      items: ["İş: onu okumak, onu kesmek", "Durum: uyumak, gülmek, oturmak", "Oluş: sararmak, büyümek, acıkmak"],
      say: "İş fiilleri bir nesneyi etkiler; başına onu getirebilirsin. Durum fiilleri nesne almaz, öznenin hâlini anlatır. Oluş fiilleri ise zamanla kendiliğinden gerçekleşen bir değişimi anlatır; yaprağın sararması ya da çocuğun büyümesi gibi."
    },
    {
      type: "formula",
      title: "Çekimli fiilin yapısı",
      formula: "kök + kip eki + kişi eki",
      note: "gel + ecek + sin → geleceksin",
      say: "Çekimli bir fiil önce kökten, sonra kip ekinden, en sonda da kişi ekinden oluşur. Gel, ecek ve sin parçaları birleşince geleceksin olur. Kip eki zamanı ya da dileği, kişi eki ise işi kimin yaptığını gösterir."
    },
    {
      type: "compare",
      title: "Haber ve dilek kipleri",
      left: { label: "Haber kipleri", items: ["Görülen geçmiş: geldi", "Öğrenilen geçmiş: gelmiş", "Şimdiki zaman: geliyor", "Gelecek zaman: gelecek", "Geniş zaman: gelir"] },
      right: { label: "Dilek kipleri", items: ["Gereklilik: gelmeli", "Dilek-şart: gelse", "İstek: gele", "Emir: gel"] },
      say: "Haber kipleri işin zamanını bildirir: geçmiş, şimdi, gelecek ya da her zaman. Dilek kipleri ise zamandan çok bir isteği, gerekliliği ya da koşulu anlatır. Emir kipinin birinci kişisi yoktur ve ikinci tekil kişide ek almaz."
    },
    {
      type: "bullets",
      title: "Zaman kayması örnekleri",
      items: ["Yarın gidiyorum → gelecek anlamı", "1453'te İstanbul'u fethediyor → geçmiş", "Yarın size uğrarım → gelecek anlamı", "Bu gidişle sınıfta kaldın → gelecek"],
      say: "Zaman kaymasında ek bir kipin biçimini taşır ama başka bir kipin anlamını verir. Yarın gidiyorum dediğimizde şimdiki zaman eki gelecek anlamı taşır. Tarih anlatılarında ise şimdiki zaman, geçmişteki olayları gözümüzde canlandırır."
    },
    {
      type: "example",
      title: "Annenin tembihi",
      q: "“Akşam ödevlerini bitireceksin.” Fiil hangi anlamda?",
      a: "Gelecek zaman eki emir anlamında → zaman kayması",
      say: "Bu cümlede bitireceksin fiili biçim olarak gelecek zamandadır. Ama anne aslında bir emir veriyor; ödevlerini bitir demek istiyor. Gelecek zaman eki emir anlamında kullanıldığı için burada zaman kayması vardır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["İş, durum ve oluş fiilleri", "Çekim: kip eki + kişi eki", "Haber kipleri zaman bildirir", "Dilek kipleri istek ve gereklilik bildirir", "Zaman kayması: biçim başka, anlam başka"],
      say: "Özetleyelim: Fiiller anlamca iş, durum ve oluş bildirir. Çekimli fiil kip ve kişi eki alır. Zaman kaymasında ekin biçimine değil, cümlenin anlamına bakarız. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "tr-dil2-fiil",
  id: "tr-ek-fiil-birlesik-fiil",
  title: "Fiiller II: Ek Fiil, Birleşik Zamanlı Fiiller ve Birleşik Fiiller",
  minutes: 45,
  level: 3,
  freq: 2,
  summary: "Ek fiilin isim soylu sözcükleri yüklem yapma ve birleşik zaman kurma görevlerini; hikâye, rivayet ve şart birleşik zamanlarını; yardımcı fiillerle ve kurallı birleşik fiillerle kurulan yapıları öğreneceksin.",
  goals: [
    "Ek fiilin cümledeki iki temel görevini örnekler üzerinden ayırt eder.",
    "Basit ve birleşik zamanlı fiilleri karşılaştırır.",
    "Kurallı birleşik fiillerin yeterlilik, tezlik, süreklilik ve yaklaşma anlamlarını yorumlar.",
    "Yardımcı fiille kurulan birleşik fiillerin yazımını kurallara göre denetler."
  ],
  sections: [
    {
      h: "Ek fiil (ek eylem) nedir?",
      body: "**Ek fiil**, eski “i-” (imek) fiilinin ekleşmiş biçimidir. Dört biçimi vardır:\n\n| Biçim | Ek | Ayrı yazımı | Örnek |\n| --- | --- | --- | --- |\n| Geniş zaman | -dır | yok | Hava soğuktur. |\n| Hikâye | -dı | idi | Hava soğuktu. |\n| Rivayet | -mış | imiş | Hava soğukmuş. |\n| Şart | -sa | ise | Hava soğuksa kalın giyin. |\n\nÜnlüyle biten sözcüklere eklenirken araya “y” girer: hasta-y-dı, hasta-y-mış, hasta-y-sa. Ek fiilin olumsuzu **“değil”** sözcüğüyle yapılır: “Hava soğuk değildi.”\n\nEk fiilin iki temel görevi vardır:\n\n1. **İsim soylu sözcükleri yüklem yapar:** “Dedem köyün muhtarıydı.”, “Sınav zormuş.”, “Öğrenciyim.” Bu cümleler isim cümlesidir. Geniş zamandaki “-dır” çoğu zaman söylenmez: “Hava güzel.”\n2. **Basit zamanlı fiilleri birleşik zamanlı yapar:** geliyordu, gelecekmiş, gelmişse.\n\n> Dikkat: “-dır” eki tahmin ya da kesinlik anlamı katabilir: “Şimdi eve varmıştır.” (tahmin), “Kural kuraldır.” (kesinlik). Ek fiilin “iken” biçimi ise isimleri zarf yapar: çocukken, hastayken."
    },
    {
      h: "Basit ve birleşik zamanlı fiiller",
      body: "**Basit zamanlı fiil** tek bir kip eki taşır: geldi, gelmiş, geliyor, gelecek, gelir, gelmeli, gelse, gele.\n\n**Birleşik zamanlı fiil**, basit zamanlı bir fiile ek fiilin “-dı, -mış, -sa” biçimlerinden birinin eklenmesiyle oluşur. Böylece iki kip eki yan yana gelir:\n\n| Birleşik zaman | Ek fiil | Örnekler |\n| --- | --- | --- |\n| Hikâye | -dı (idi) | geliyordu, gelmişti, gelecekti, gelirdi, gelseydi, gelmeliydi |\n| Rivayet | -mış (imiş) | geliyormuş, gelecekmiş, gelirmiş, gelseymiş, gelmeliymiş |\n| Şart | -sa (ise) | geliyorsa, geldiyse, gelmişse, gelecekse, gelirse, gelmeliyse |\n\nKişi eki genellikle en sona gelir: geliyor-du-m. Görülen geçmiş zamanın rivayeti kurulmaz; “geldiymiş” diye bir biçim yoktur.\n\n> TYT tuzağı: “Gelse” dilek-şart kipiyle çekimlenmiş **basit** zamanlı bir fiildir. “Gelirse” ise geniş zamanın şartıdır (gelir + ise), yani **birleşik** zamanlıdır."
    },
    {
      h: "Ek fiil mi, kip eki mi?",
      body: "Aynı görünen ekleri ayırmak için ekin neye eklendiğine bak:\n\n- “Ali dün **geldi**.” → -di, fiil köküne gelmiş **kip ekidir**.\n- “Ali dün **hastaydı**.” → -dı, isme gelmiş **ek fiildir**; ismi yüklem yapmıştır.\n- “Ali dün **gelmişti**.” → -miş kip eki, -ti ek fiildir; fiil birleşik zamanlıdır.\n- “**Pişmiş** yemek” → -miş sıfat-fiil ekidir; burada çekimli fiil yoktur.\n\nBir fiilde iki kip eki varsa ikincisi her zaman ek fiildir."
    },
    {
      h: "Yapısına göre fiiller ve birleşik fiiller",
      body: "Fiiller yapıca **basit** (gelmek, yazmak), **türemiş** (yaşlanmak, sulamak) ve **birleşik** olabilir. Birleşik fiiller üç yolla kurulur:\n\n1. **Yardımcı fiille kurulanlar:** İsim + etmek, olmak, eylemek, kılmak: yardım etmek, hasta olmak, namaz kılmak. Birleşirken ses düşmesi ya da ses türemesi olursa **bitişik**, olmazsa **ayrı** yazılır: affetmek, hissetmek, kaybolmak, sabretmek; ama yardım etmek, kabul etmek, terk etmek.\n2. **Kurallı birleşik fiiller:** Fiil + zarf-fiil eki (-a, -e, -ı, -i) + yardımcı fiil. Her zaman **bitişik** yazılır:\n\n| Tür | Yardımcı fiil | Örnek |\n| --- | --- | --- |\n| Yeterlilik | bilmek (olumsuzu -ama) | gelebilmek, gelememek |\n| Tezlik | vermek | gidivermek |\n| Süreklilik | durmak, kalmak, gelmek | yazadurmak, bakakalmak, süregelmek |\n| Yaklaşma | yazmak | düşeyazmak |\n\n3. **Anlamca kaynaşmış birleşik fiiller:** Deyim kökenlidir ve ayrı yazılır: göz atmak, kulak vermek, el koymak. Kalıplaşmış birkaç fiil ise bitişik yazılır: vazgeçmek, başvurmak."
    },
    {
      h: "Bağlamda birleşik zamanlar",
      body: "Birleşik zamanlar metne ince anlamlar katar. Hikâye birleşik zamanı anlatının arka planını kurar: “Kasabaya vardığımızda yağmur yağıyordu.” Rivayet birleşik zamanı bilginin başkasından duyulduğunu sezdirir: “Köprü yarın açılacakmış.” Bu yüzden medya okuryazarlığı açısından önemlidir; rivayetle verilen bir bilginin kaynağını sorgulamak gerekir. Şart birleşik zamanı ise bir koşula bağlı yargı kurar: “Toplantı bittiyse beni arayın.”"
    }
  ],
  keyPoints: [
    "Ek fiilin biçimleri: -dır (geniş zaman), -dı/idi (hikâye), -mış/imiş (rivayet), -sa/ise (şart).",
    "İsim soylu sözcüklere gelince onları yüklem yapar: “Sınav zordu.”",
    "Basit zamanlı fiile gelince birleşik zaman kurar: geliyordu, gelecekmiş, gelmişse.",
    "Ek fiilin olumsuzu “değil”dir: değildi, değilmiş.",
    "“Gelse” basit zamanlı (dilek-şart), “gelirse” birleşik zamanlıdır (geniş zamanın şartı).",
    "Kurallı birleşik fiiller: yeterlilik, tezlik, süreklilik, yaklaşma; hepsi bitişik yazılır.",
    "İsim + yardımcı fiil: ses olayı varsa bitişik (affetmek, kaybolmak), yoksa ayrı (yardım etmek).",
    "Ek fiilin “iken” biçimi isimleri zarf yapar: çocukken, hastayken."
  ],
  pitfalls: [
    "“Gelmişti” fiilindeki iki eki de ek fiil sanmak: -miş kip eki, -ti ek fiildir.",
    "“Hastaydı” ile “geldi” sözcüklerindeki -dı ekini aynı görevde saymak.",
    "Yeterlilik fiilinin olumsuzunu “-abilme” biçiminde aramak: olumsuzu “gelemedi” gibi -ama, -eme ile yapılır.",
    "“His etmek, af etmek, kayıp olmak” gibi ses olayına uğrayan birleşik fiilleri ayrı yazmak.",
    "“Geldiymiş” gibi Türkçede bulunmayan bir birleşik zaman biçimi kurmak."
  ],
  examples: [
    {
      q: "“Haber çok önceden duyulmuştu ama kimse inanmamıştı; çünkü kaynak güvenilir değildi.” Bu cümledeki ek fiilleri ve görevlerini belirleyiniz.",
      a: "1. **duyulmuştu:** duy-ul-muş-tu. -muş kip eki, -tu ek fiildir. Ek fiil, öğrenilen geçmiş zamanlı fiili **hikâye birleşik zamanlı** yapmıştır.\n2. **inanmamıştı:** inan-ma-mış-tı. -ma olumsuzluk eki, -mış kip eki, -tı ek fiil → hikâye birleşik zaman.\n3. **değildi:** “Güvenilir değil” isim soylu bir yüklemdir; -di ek fiili bu yüklemi hikâye kipine taşır. Burada ek fiil **isim soylu sözcüğü yüklem yapma** görevindedir."
    },
    {
      q: "Aşağıdaki birleşik fiillerin türünü belirleyiniz: uyuyakalmak, okuyabilmek, söyleyivermek, düşeyazmak.",
      a: "- **uyuyakalmak:** uyu-ya-kal → süreklilik\n- **okuyabilmek:** oku-ya-bil → yeterlilik\n- **söyleyivermek:** söyle-yi-ver → tezlik\n- **düşeyazmak:** düş-e-yaz → yaklaşma (az kalsın düşmek)\n\nDördü de kurallı birleşik fiildir ve bitişik yazılır."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki cümlelerin hangisinde ek fiil, isim soylu bir sözcüğü yüklem yapmıştır?",
      choices: [
        "Her yaz köydeki dedemlere giderdik.",
        "O yıllarda dedem köyün muhtarıydı.",
        "Toplantıya biraz geç kalacakmış.",
        "Bu konuyu daha önce konuşmuştuk.",
        "Erken çıkarsan trafiğe takılmazsın."
      ],
      answer: 1,
      why: "“Muhtarıydı” sözcüğünde ek fiil (-ydı), “muhtar” ismini yüklem yapmıştır. Diğer seçeneklerde ek fiil çekimli fiillere gelerek birleşik zaman kurmuştur: giderdik (geniş zamanın hikâyesi), kalacakmış (gelecek zamanın rivayeti), konuşmuştuk (öğrenilen geçmişin hikâyesi), çıkarsan (geniş zamanın şartı)."
    },
    {
      q: "Aşağıdaki fiillerden hangisi basit zamanlıdır?",
      choices: ["okuyordu", "gelecekmiş", "yazsa", "bilirse", "gitmişti"],
      answer: 2,
      why: "“Yazsa” yalnızca dilek-şart kipi eki taşır; basit zamanlıdır. “Okuyordu” şimdiki zamanın hikâyesi, “gelecekmiş” gelecek zamanın rivayeti, “bilirse” geniş zamanın şartı, “gitmişti” öğrenilen geçmişin hikâyesidir."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde yaklaşma bildiren bir birleşik fiil vardır?",
      choices: [
        "Buzlu yolda kayıp düşeyazdı.",
        "Kapıyı yavaşça açıverdi.",
        "Gelen haberi duyunca bakakaldı.",
        "Bu ağır kutuyu tek başına taşıyabilir.",
        "Bu gelenek yüzyıllardır süregelmiştir."
      ],
      answer: 0,
      why: "“Düşeyazdı” (düş-e-yaz) “az kalsın düşüyordu” anlamında yaklaşma bildirir. “Açıverdi” tezlik, “bakakaldı” ve “süregelmiştir” süreklilik, “taşıyabilir” yeterlilik bildirir."
    },
    {
      q: "Aynı konu bir haber sitesinde ve bir sosyal medya paylaşımında şöyle aktarılmıştır:\n\nI. Belediye, köprünün yarın trafiğe açılacağını resmî olarak duyurdu.\nII. Köprü yarın trafiğe açılacakmış; birkaç hesapta böyle yazıyor.\n\nII. cümledeki “açılacakmış” fiiliyle ilgili aşağıdakilerden hangisi doğrudur?",
      choices: [
        "Şimdiki zaman eki gelecek zaman anlamında kullanılmıştır.",
        "Ek fiil, isim soylu bir sözcüğü yüklem yapmıştır.",
        "Fiil, şart birleşik zamanıyla çekimlenmiştir.",
        "Rivayet birleşik zamanıyla bilginin duyum yoluyla edinildiği sezdirilmiştir.",
        "Fiil, yeterlilik bildiren kurallı bir birleşik fiildir."
      ],
      answer: 3,
      why: "“Açılacakmış” = açıl-acak-mış: gelecek zaman kip eki + ek fiilin -mış biçimi. Gelecek zamanın rivayetidir; bilginin resmî bir kaynaktan değil, başkalarından duyularak aktarıldığını sezdirir. Bu yüzden doğrulanması gerekir."
    },
    {
      q: "Bir öğrencinin öğretmenine gönderdiği e-posta:\n\n“Hocam, dünkü derse geç kaldığım için özür dilerim. Otobüs yolda arıza yaptı ve sınıfa girerken kendimi çok mahcup his ettim. Anlayışınız için şimdiden teşekkür eder, hatamı affetmenizi rica ederim.”\n\nBu e-postadaki sözlerden hangisinin yazımı yanlıştır?",
      choices: ["özür dilerim", "teşekkür eder", "affetmenizi", "rica ederim", "his ettim"],
      answer: 4,
      why: "“His” sözcüğü “etmek” yardımcı fiiliyle birleşirken ses türemesine uğrar ve bitişik yazılır: hissettim. “Affetmek” de aynı nedenle bitişiktir. “Teşekkür etmek” ve “rica etmek” ise ses olayı olmadığı için ayrı yazılır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Fiiller II",
      subtitle: "Ek fiil, birleşik zaman ve birleşik fiil",
      say: "Merhaba! Bu derste ek fiilin iki önemli görevini, basit ve birleşik zamanlı fiilleri ve birleşik fiillerin türlerini öğreneceğiz. Özellikle gelse ile gelirse arasındaki farka dikkat edeceğiz."
    },
    {
      type: "bullets",
      title: "Ek fiilin dört biçimi",
      items: ["Geniş zaman: -dır (Hava soğuktur.)", "Hikâye: -dı, idi (Hava soğuktu.)", "Rivayet: -mış, imiş (Hava soğukmuş.)", "Şart: -sa, ise (Hava soğuksa…)", "Olumsuzu: değil"],
      say: "Ek fiilin dört biçimi vardır: geniş zamanda dır, hikâyede dı, rivayette mış, şartta sa. Bunlar idi, imiş ve ise biçiminde ayrı da yazılabilir. Ek fiilli bir yargıyı olumsuz yapmak için değil sözcüğünü kullanırız."
    },
    {
      type: "compare",
      title: "Ek fiilin iki görevi",
      left: { label: "İsmi yüklem yapar", items: ["Dedem muhtardı.", "Sınav zormuş.", "Öğrenciyim."] },
      right: { label: "Birleşik zaman kurar", items: ["geliyordu", "gelecekmiş", "gelmişse"] },
      say: "Ek fiil ilk olarak isim soylu sözcükleri yüklem yapar; dedem muhtardı cümlesinde olduğu gibi. İkinci olarak basit zamanlı bir fiile eklenip onu birleşik zamanlı yapar. Geliyordu, gelecekmiş ve gelmişse bu türden fiillerdir."
    },
    {
      type: "formula",
      title: "Birleşik zaman",
      formula: "basit zamanlı fiil + ek fiil (-dı, -mış, -sa)",
      note: "gelse: basit · gelirse: birleşik",
      say: "Birleşik zamanlı fiil, basit zamanlı bir fiile ek fiilin dı, mış ya da sa biçimi getirilerek kurulur. Böylece hikâye, rivayet ve şart birleşik zamanları oluşur. Gelse basit zamanlıdır; gelirse ise geniş zamanın şartı olduğu için birleşiktir."
    },
    {
      type: "bullets",
      title: "Kurallı birleşik fiiller",
      items: ["Yeterlilik: gelebilmek, gelememek", "Tezlik: gidivermek", "Süreklilik: bakakalmak, yazadurmak", "Yaklaşma: düşeyazmak", "Hepsi bitişik yazılır"],
      say: "Kurallı birleşik fiiller belli kalıplarla kurulur. Bilmek yeterlilik, vermek tezlik, kalmak ve durmak süreklilik, yazmak ise yaklaşma anlamı katar. Düşeyazdı dediğimizde az kalsın düşüyordu demek isteriz. Bu fiillerin hepsi bitişik yazılır."
    },
    {
      type: "example",
      title: "Yazım sorusu",
      q: "his etmek mi, hissetmek mi? yardım etmek mi, yardımetmek mi?",
      a: "Ses türemesi var → hissetmek (bitişik)\nSes olayı yok → yardım etmek (ayrı)",
      say: "İsim ile etmek ya da olmak birleşirken bir ses düşer ya da türerse fiil bitişik yazılır. His sözcüğünde s sesi türediği için hissetmek bitişiktir. Yardım etmekte ise ses olayı olmadığından iki sözcüğü ayrı yazarız."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Ek fiil: -dır, -dı, -mış, -sa", "İsmi yüklem yapar, birleşik zaman kurar", "Gelse basit, gelirse birleşik", "Kurallı birleşik fiiller bitişik yazılır", "Ses olayı varsa bitişik: affetmek"],
      say: "Özetleyelim: Ek fiil isim soylu sözcükleri yüklem yapar ve birleşik zaman kurar. Gelse basit, gelirse birleşik zamanlıdır. Kurallı birleşik fiiller bitişik yazılır; isim ile yardımcı fiil birleşirken ses olayı varsa yine bitişik yazarız. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "tr-dil2-fiil",
  id: "tr-fiilimsiler",
  title: "Fiilimsiler (Eylemsiler): İsim-Fiil, Sıfat-Fiil, Zarf-Fiil",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Fiilimsilerin ortak özelliklerini, isim-fiil, sıfat-fiil ve zarf-fiil eklerini, fiilimsiyi çekimli fiilden ve kalıcı isimden ayırmayı bol örnekle öğreneceksin.",
  goals: [
    "Fiilimsileri türlerine göre ayırt eder ve cümledeki görevlerini açıklar.",
    "Fiilimsiyi çekimli fiilden, kalıcı isimden ve ek fiilli yapılardan ayırt eder.",
    "Bir metindeki fiilimsileri bulur ve sayısını belirler.",
    "Fiilimsilerin cümleleri kısaltıp yoğunlaştırma işlevini yorumlar."
  ],
  sections: [
    {
      h: "Fiilimsi nedir?",
      body: "**Fiilimsiler** (eylemsiler), fiil kök ve gövdelerine getirilen özel eklerle oluşan; fiil anlamını korurken cümlede **isim, sıfat ya da zarf** görevi üstlenen sözcüklerdir. Ortak özellikleri şunlardır:\n\n- Olumsuzluk eki alabilirler: gelmemek, gelmeyen, gelmeyince.\n- Kip ve kişi eki almazlar; tek başlarına yargı bildirmezler. Bu yüzden çekimli fiil değildirler.\n- Kendi ögeleriyle birlikte bir **fiilimsi öbeği** (yan cümlecik) kurarlar: “Sabah erkenden kalkıp…”\n- Ek fiil alarak yüklem olabilirler: “Tek amacı kazanmaktı.”\n\nFiilimsi öbeği cümlede bölünmez, tek bir öge olur: “**Sınava erken gelmek** herkes için önemlidir.” cümlesinde fiilimsi öbeği öznedir. Fiilimsiler, iki ayrı cümleyle anlatılacak bir düşünceyi tek cümlede toplamayı sağlar: “Ders bitti. Bahçeye çıktık.” yerine “Ders bitince bahçeye çıktık.”"
    },
    {
      h: "İsim-fiil (ad-eylem): -ma, -mak, -ış",
      body: "**İsim-fiil ekleri:** -ma/-me, -mak/-mek, -ış/-iş. Fiile isim görevi kazandırır; bu yüzden isim-fiiller hâl ve iyelik eki alabilir:\n\n- “**Yüzmek** sağlığa iyi gelir.” (özne)\n- “**Okumayı** çok severim.” (nesne)\n- “Senin **gelişin** herkesi sevindirdi.”\n- “**Kitap okumak için** kütüphaneye gitti.” (amaç)\n\n> Dikkat: İsim-fiil eki -ma'yı olumsuzluk ekiyle karıştırma. “Kapıyı **açma**!” cümlesinde -ma olumsuzluk ekidir ve fiil emir kipiyle çekimlenmiştir. “Kapıyı **açmayı** unuttu.” cümlesinde ise -ma isim-fiil ekidir."
    },
    {
      h: "Sıfat-fiil (ortaç): -an, -ası, -mez, -ar, -dık, -acak, -mış",
      body: "**Sıfat-fiil ekleri:** -an, -ası, -mez, -ar, -dık, -acak, -mış. Fiile sıfat görevi kazandırır ve bir ismi niteler:\n\n- **koşan** çocuk, **okunası** kitap, **bitmez** dert, **akar** su\n- **bildik** yüz, **okuduğum** kitap, **gidilecek** yer, **pişmiş** yemek\n\nNitelediği isim düşerse sıfat-fiil **adlaşır** ama yine fiilimsidir: “**Gelenler** salona alındı.”, “**Söylediklerini** unutmadım.” -dık ve -acak ekleri iyelik eki alabilir: geldiğim, gideceğimiz. Sıfat-fiil öbeği de tek öge olur: “**Dün aldığım kitabı** okudum.” (belirtili nesne)\n\n> Dikkat: Yüklemdeki -mış, -acak, -ar ekleri kip ekidir. “Yemek **pişmiş**.” (çekimli fiil) / “**Pişmiş** yemek” (sıfat-fiil); “Su **kaynar**.” (çekimli fiil) / “**Kaynar** su” (sıfat-fiil)."
    },
    {
      h: "Zarf-fiil (bağ-eylem, ulaç)",
      body: "**Zarf-fiil ekleri:** -ıp, -arak, -ınca, -ken, -madan, -dıkça, -alı, -casına, -maksızın, -a…-a, -r…-maz. Fiili zaman, durum ya da neden bakımından niteler; cümlede genellikle **zarf tümleci** olur:\n\n- “Eve **gelince** beni ara.” (zaman)\n- “**Gülerek** içeri girdi.” (durum)\n- “**Koşa koşa** geldi.”, “Kapıyı **açar açmaz** içeri daldı.”\n- “**Geleli** iki yıl oldu.”, “**Ölürcesine** çalıştı.”\n- “**Okudukça** öğreniyorsun.”, “**Ders bitmeden** kimse çıkmasın.”\n\n> ÖSYM tuzağı: “-ken” yalnızca fiile geldiğinde zarf-fiildir: “Okula **giderken** düştü.” İsme gelen “-ken” ek fiilin “iken” biçimidir ve **fiilimsi değildir**: “**Çocukken** burada oynardık.”"
    },
    {
      h: "Fiilimsi değil: kalıcı isimler",
      body: "Fiilimsi eki almış bir sözcük, bir varlığın ya da kavramın **kalıcı adı** olmuşsa artık fiilimsi sayılmaz; ek, yapım eki görevindedir:\n\n- dondurma, dolma, kavurma, çakmak, ekmek, yemek (aş)\n- yazar, okur, dolmuş, içecek, yakacak, gelecek (zaman)\n\nKarşılaştır: “Çocuklara **dondurma** aldık.” (kalıcı isim) / “Etleri **dondurma**, akşam pişireceğim.” (olumsuz emir, çekimli fiil). “Bu saatte yemek **yemek** doğru değil.” cümlesinde ilk “yemek” kalıcı isim, ikincisi isim-fiildir.\n\n> TYT'de nasıl sorulur? Bir paragrafta ya da numaralanmış cümlelerde fiilimsilerin türü veya sayısı sorulur. Önce çekimli fiilleri ayıkla, sonra fiil kökünden türeyip isim, sıfat ya da zarf gibi davranan sözcükleri işaretle."
    }
  ],
  keyPoints: [
    "İsim-fiil ekleri: -ma, -mak, -ış.",
    "Sıfat-fiil ekleri: -an, -ası, -mez, -ar, -dık, -acak, -mış.",
    "Zarf-fiil ekleri: -ıp, -arak, -ınca, -ken, -madan, -dıkça, -alı, -casına, -maksızın, -a…-a, -r…-maz.",
    "Fiilimsiler olumsuzluk eki alır; kip ve kişi eki almaz, tek başına yargı bildirmez.",
    "Adlaşmış sıfat-fiil yine fiilimsidir: gelenler, söyledikleri.",
    "Kalıcı isim olmuş sözcükler fiilimsi değildir: dondurma, çakmak, yazar, dolmuş.",
    "İsme gelen -ken fiilimsi değildir: çocukken, hastayken.",
    "Fiilimsi ek fiil alarak yüklem olabilir: “Amacı kazanmaktı.”"
  ],
  pitfalls: [
    "Olumsuzluk eki -ma'yı isim-fiil eki sanmak: “Kapıyı açma!” çekimli fiildir.",
    "Yüklemdeki -mış, -acak, -ar eklerini sıfat-fiil sanmak: “Yemek pişmiş.” cümlesinde fiilimsi yoktur.",
    "“Çocukken, öğrenciyken” sözcüklerini zarf-fiil saymak.",
    "“Dondurma, yemek, yazar” gibi kalıcı isimleri fiilimsi saymak.",
    "Yüklemi fiilimsi olan cümlede fiilimsiyi gözden kaçırmak: “Tek amacı kazanmaktı.”"
  ],
  examples: [
    {
      q: "“Sabah erkenden kalkıp koşmaya giden komşumuz, eve dönünce kahvaltı hazırlamayı hiç unutmaz.” Bu cümledeki fiilimsileri bulup türlerini belirleyiniz.",
      a: "Önce çekimli fiili ayır: **unutmaz** (olumsuz geniş zaman) yüklemdir, fiilimsi değildir.\n\n1. **kalkıp:** -ıp → zarf-fiil\n2. **koşmaya:** -ma + yönelme eki → isim-fiil\n3. **giden:** -en → sıfat-fiil (“komşumuz” sözcüğünü niteler)\n4. **dönünce:** -ünce → zarf-fiil\n5. **hazırlamayı:** -ma + belirtme eki → isim-fiil\n\nCümlede beş fiilimsi vardır. “Erkenden” bir zarftır, fiilimsi değildir."
    },
    {
      q: "“Hastayken bile okula gelirdi. Onun tek isteği öğretmen olmaktı.” Bu metindeki fiilimsileri belirleyiniz.",
      a: "- **hastayken:** “Hasta” bir isimdir; -ken ek fiilin “iken” biçimidir → fiilimsi değil.\n- **gelirdi:** Geniş zamanın hikâyesi, çekimli fiil → fiilimsi değil.\n- **olmaktı:** ol-mak isim-fiil + ek fiil (-tı). Fiilimsi ek fiil alarak yüklem olmuştur → **isim-fiil**.\n\nMetinde yalnızca bir fiilimsi vardır."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki cümlelerin hangisinde sıfat-fiil kullanılmıştır?",
      choices: [
        "Okuldan çıkınca doğruca eve gitti.",
        "Kitap okumak ona huzur veriyor.",
        "Yorgunluktan hiç konuşmadan oturdu.",
        "Gülerek odaya girdi.",
        "Bahçede oynayan çocuklar ortalığı şenlendirdi."
      ],
      answer: 4,
      why: "“Oynayan” (-an) sıfat-fiildir ve “çocuklar” ismini niteler. Diğerlerinde “çıkınca, konuşmadan, gülerek” zarf-fiil, “okumak” isim-fiildir."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde fiilimsi yoktur?",
      choices: [
        "Eve gelir gelmez çantasını bir köşeye bıraktı.",
        "Çocukken bu sokakta saatlerce top oynardık.",
        "Söylediklerini dikkatle dinledik.",
        "Hafta sonları yürüyüşe çıkmayı çok seviyor.",
        "Bu, gerçekten okunası bir roman."
      ],
      answer: 1,
      why: "“Çocukken” isme gelen ek fiil “iken” ile kurulmuştur, fiilimsi değildir; “oynardık” çekimli fiildir. Diğerlerinde “gelir gelmez” zarf-fiil, “söylediklerini” adlaşmış sıfat-fiil, “çıkmayı” isim-fiil, “okunası” sıfat-fiildir."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde fiilimsi sayısı diğerlerinden farklıdır?",
      choices: [
        "Koşarak gelen çocuk nefes nefese kalmıştı.",
        "Okumayı seven öğrenciler kütüphaneyi doldurdu.",
        "Ders bitince bahçeye çıkıp top oynadık.",
        "Yağmur yağınca ıslanmamak için koşan insanlar saçaklara sığındı.",
        "Anlattıklarını dinlemek hepimize iyi geldi."
      ],
      answer: 3,
      why: "“Yağmur yağınca…” cümlesinde üç fiilimsi vardır: yağınca (zarf-fiil), ıslanmamak (isim-fiil), koşan (sıfat-fiil). Diğer cümlelerin her birinde iki fiilimsi vardır: koşarak-gelen, okumayı-seven, bitince-çıkıp, anlattıklarını-dinlemek."
    },
    {
      q: "Bir gezi yazısından:\n\n“Kapadokya'ya gelen turistler, gün doğmadan kalkıp balonla gökyüzüne yükselmeyi bir ayrıcalık olarak görüyor. Peribacalarının üzerinden süzülürken çekilen fotoğraflar, sosyal medyada en çok paylaşılan kareler arasında yer alıyor.”\n\nBu metindeki sözcüklerle ilgili aşağıdakilerden hangisi yanlıştır?",
      choices: [
        "“Gelen” sözcüğü sıfat-fiildir.",
        "“Doğmadan” ve “kalkıp” sözcükleri zarf-fiildir.",
        "“Paylaşılan” sözcüğü çekimli fiildir.",
        "“Yükselmeyi” sözcüğü isim-fiildir.",
        "“Süzülürken” sözcüğü zarf-fiildir."
      ],
      answer: 2,
      why: "“Paylaşılan” (-an), “kareler” ismini niteleyen bir sıfat-fiildir; çekimli fiil değildir. Metnin çekimli fiilleri “görüyor” ve “yer alıyor”dur. Diğer yargılar doğrudur."
    },
    {
      q: "Bir yemek blogunda şu cümleler yer alıyor:\n\n(I) Annem bugün biber dolması yaptı. (II) Biberleri doldurmadan önce iç harcı hazırladı. (III) Pişen dolmaların kokusu bütün evi sardı. (IV) Sofraya oturur oturmaz herkes tabağını uzattı. (V) Yemekten sonra çay içip sohbet ettik.\n\nBu cümlelerin hangisinde fiilimsi yoktur?",
      choices: ["I", "II", "III", "IV", "V"],
      answer: 0,
      why: "I. cümlede “dolma” sözcüğündeki -ma eki kalıcı bir yemek adı türetmiştir; “yaptı” da çekimli fiildir. Bu yüzden I. cümlede fiilimsi yoktur. II'de “doldurmadan”, III'te “pişen”, IV'te “oturur oturmaz”, V'te “içip” fiilimsidir; V'teki “yemek” ise kalıcı isimdir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Fiilimsiler",
      subtitle: "Fiilden doğan isim, sıfat ve zarflar",
      say: "Merhaba! Bu derste TYT'de neredeyse her yıl karşına çıkan fiilimsileri öğreneceğiz. Fiilden türeyip isim, sıfat ya da zarf gibi davranan bu sözcükleri bol örnekle tanıyacak, onları çekimli fiilden ayırmayı öğreneceğiz."
    },
    {
      type: "bullets",
      title: "Fiilimsilerin ortak özellikleri",
      items: ["Fiil kökünden türer, fiil anlamını korur", "Olumsuzluk eki alabilir", "Kip ve kişi eki almaz, yargı bildirmez", "Ek fiil alıp yüklem olabilir"],
      say: "Fiilimsiler fiil köklerinden türer ve fiil anlamını korur. Olumsuzluk eki alabilirler ama kip ve kişi eki almazlar; bu yüzden tek başlarına yargı bildirmezler. Yine de ek fiil alarak yüklem olabilirler. Tek amacı kazanmaktı cümlesi buna örnektir."
    },
    {
      type: "formula",
      title: "İsim-fiil",
      formula: "-ma, -mak, -ış",
      note: "Okumayı severim. · Gelişini gördüm.",
      say: "İsim-fiil ekleri ma, mak ve ıştır. Bu ekler fiile isim görevi kazandırır; bu yüzden isim-fiiller hâl ve iyelik eki alabilir. Yüzmek sağlığa iyi gelir cümlesinde yüzmek, cümlenin öznesidir."
    },
    {
      type: "formula",
      title: "Sıfat-fiil",
      formula: "-an, -ası, -mez, -ar, -dık, -acak, -mış",
      note: "koşan çocuk · bitmez dert · okuduğum kitap",
      say: "Sıfat-fiil ekleri an, ası, mez, ar, dık, acak ve mıştır. Bu ekleri alan sözcük bir ismi niteler: koşan çocuk, okuduğum kitap gibi. İsim düşerse sıfat-fiil adlaşır ama yine fiilimsidir; gelenler sözcüğü buna örnektir."
    },
    {
      type: "bullets",
      title: "Zarf-fiil ekleri",
      items: ["-ıp, -arak, -ınca, -ken", "-madan, -dıkça, -alı, -casına", "-maksızın, -a…-a, -r…-maz", "Eve gelince ara. · Gülerek girdi."],
      say: "Zarf-fiiller fiili zaman, durum ya da neden yönünden niteler ve genellikle zarf tümleci olur. En sık görülen ekler ıp, arak, ınca, ken ve madandır. Koşa koşa ya da açar açmaz gibi ikili kalıplar da zarf-fiildir."
    },
    {
      type: "compare",
      title: "Fiilimsi mi, değil mi?",
      left: { label: "Fiilimsi", items: ["Pişmiş yemek", "Okula giderken", "Kapıyı açmayı unuttu."] },
      right: { label: "Fiilimsi değil", items: ["Yemek pişmiş. (çekimli fiil)", "Çocukken (isim + iken)", "Kapıyı açma! (olumsuz emir)", "dondurma, yazar (kalıcı isim)"] },
      say: "Pişmiş yemek derken sıfat-fiil vardır; ama yemek pişmiş dediğimizde aynı ek yüklemde kip ekidir. Giderken zarf-fiildir, çocukken ise isme gelen iken olduğu için fiilimsi değildir. Dondurma ve yazar gibi kalıcı isimler de fiilimsi sayılmaz."
    },
    {
      type: "example",
      title: "Fiilimsi avı",
      q: "Sabah erkenden kalkıp koşmaya giden komşumuz, eve dönünce kahvaltı hazırlamayı unutmaz.",
      a: "kalkıp, dönünce: zarf-fiil\nkoşmaya, hazırlamayı: isim-fiil\ngiden: sıfat-fiil → 5 fiilimsi",
      say: "Önce çekimli fiili ayıralım: unutmaz yüklemdir. Kalkıp ve dönünce zarf-fiil, koşmaya ve hazırlamayı isim-fiil, giden ise sıfat-fiildir. Böylece cümlede beş fiilimsi buluruz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["İsim-fiil: -ma, -mak, -ış", "Sıfat-fiil: -an, -ası, -mez, -ar, -dık, -acak, -mış", "Zarf-fiil: -ıp, -arak, -ınca, -ken…", "Kalıcı isimler fiilimsi değildir", "İsme gelen -ken fiilimsi değildir"],
      say: "Özetleyelim: İsim-fiiller isim, sıfat-fiiller sıfat, zarf-fiiller zarf gibi davranır. Önce çekimli fiili ayıkla, sonra fiilimsileri işaretle. Kalıcı isimlere ve isme gelen ken ekine dikkat et. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "tr-dil2-fiil",
  id: "tr-fiilde-cati",
  title: "Fiilde Çatı: Nesneye ve Özneye Göre",
  minutes: 45,
  level: 3,
  freq: 2,
  summary: "Fiillerin nesneyle ilişkisine göre geçişli ve geçişsiz, özneyle ilişkisine göre etken, edilgen, dönüşlü ve işteş çatılarını; çatı eklerini ve TYT'nin sevdiği edilgen-dönüşlü ayrımını öğreneceksin.",
  goals: [
    "Fiilleri nesne alıp almamalarına göre geçişli ve geçişsiz olarak sınıflandırır.",
    "Yüklemin öznesiyle ilişkisini etken, edilgen, dönüşlü ve işteş olarak belirler.",
    "Çatı eklerinin fiilin anlamına ve cümle yapısına etkisini açıklar.",
    "Haber metinlerindeki edilgen yapıların işlevini yorumlar."
  ],
  sections: [
    {
      h: "Çatı nedir?",
      body: "**Çatı**, yüklem olan fiilin özne ve nesneyle ilişkisidir. Bir fiilin çatısı iki ayrı açıdan belirlenir:\n\n1. **Nesneye göre:** geçişli, geçişsiz\n2. **Özneye göre:** etken, edilgen, dönüşlü, işteş\n\nBu iki sınıflandırma birbirinden bağımsızdır; bu yüzden her yüklemin iki çatı adı olur: “Bekçi kapıyı kilitledi.” → geçişli ve etken.\n\n> Dikkat: Çatı yalnızca yüklemi **fiil** olan cümlelerde aranır. “Hava çok güzel.” gibi isim cümlelerinde çatı yoktur."
    },
    {
      h: "Nesneye göre: geçişli ve geçişsiz",
      body: "**Geçişli fiil** nesne alabilen fiildir. Cümlede nesne bulunmasa bile fiile “onu” ya da “ne?” diye sorabiliyorsan fiil geçişlidir: “Ali her akşam **okur**.” (onu okumak olur → geçişli).\n\n**Geçişsiz fiil** nesne alamaz: uyumak, gelmek, gülmek, koşmak, oturmak.\n\nFiile -t, -dır, -ır, -ar eklerinden biri getirildiğinde çatı değişir:\n\n- **Oldurgan:** Geçişsiz fiil geçişli olur: uyu-mak → uyu-t-mak, gül-mek → gül-dür-mek, piş-mek → piş-ir-mek, çık-mak → çık-ar-mak.\n- **Ettirgen:** Zaten geçişli olan fiil, işin başkasına yaptırıldığını anlatır: yaz-mak → yaz-dır-mak, yıka-mak → yıka-t-mak. “Saçımı kestirdim.” cümlesinde işi özne değil, başkası yapmıştır.\n\n> İpucu: Oldurgan ve ettirgen fiiller nesne alabildiği için geçişlidir."
    },
    {
      h: "Özneye göre: etken ve edilgen",
      body: "**Etken çatı:** Yüklemin bildirdiği işi yapan **gerçek özne** bellidir: “Bekçi kapıyı kilitledi.”\n\n**Edilgen çatı:** Fiile -l eki (ünlüyle ya da “l” ile biten fiillerde -n) getirilir. İşi yapan belli değildir; cümlede gerçek özne yerine **sözde özne** bulunur: “Kapı kilitlendi.”, “Kitap okundu.”, “Sınav sonuçları açıklandı.” Edilgen fiile “biri tarafından” sorusu sorulabilir: “Kapı (biri tarafından) kilitlendi.”\n\n- Edilgen fiiller genellikle geçişli fiillerden türer ve nesne almaz; bu yüzden **geçişsizdir**.\n- Geçişsiz fiillerden de edilgen fiil türeyebilir; bu cümlelerde **sözde özne de bulunmaz**: “Bu yoldan geçilmez.”, “Okula erken gidildi.”\n- “Tarafından” öbeği gerçek özne değildir; “Kitap yazar tarafından imzalandı.” cümlesi yine edilgendir."
    },
    {
      h: "Dönüşlü ve işteş",
      body: "**Dönüşlü çatı:** Öznenin yaptığı iş yine özneye döner. Fiile genellikle -n eki getirilir ve fiilin önüne “kendini” eklenebilir: yıkanmak (kendini yıkamak), giyinmek, taranmak, süslenmek, övünmek. Dönüşlü fiiller nesne almaz.\n\n**Edilgen mi, dönüşlü mü?** Aynı ek iki çatıyı da kurabildiği için bağlama bak:\n\n- “Çocuk banyoda **yıkandı**.” → kendini yıkadı → dönüşlü\n- “Çamaşırlar **yıkandı**.” → biri tarafından yıkandı → edilgen\n\n**İşteş çatı:** Fiile -ş (-ış, -iş) eki getirilir; iş karşılıklı ya da birlikte yapılır. Öznesi çoğul anlamlıdır.\n\n- Karşılıklılık: mektuplaşmak, tartışmak, selamlaşmak\n- Birliktelik: gülüşmek, koşuşmak, uçuşmak\n\n> Dikkat: -ş eki alan her fiil işteş değildir. “Konuşmak, ulaşmak, yetişmek” tek kişi tarafından yapılabildiği için işteş sayılmaz."
    },
    {
      h: "Çatı ekleri üst üste gelirse",
      body: "Bir fiil birden fazla çatı eki alabilir. Bu durumda çatıyı **en son ek** belirler:\n\n- yaz-dır-ıl-dı: geçişli “yaz-” → ettirgen “yazdır-” → edilgen “yazdırıl-”. “Ödevler öğrencilere yazdırıldı.” → edilgen ve geçişsiz.\n- tanı-ş-tır-dı: işteş “tanış-” → oldurgan “tanıştır-”. “Beni arkadaşıyla tanıştırdı.” → etken ve geçişli.\n\n> Bağlam: Haber metinleri edilgen çatıyı sık kullanır: “Yol trafiğe açıldı.”, “Şüpheliler yakalandı.” Edilgen yapı işi yapanı geri plana iter, olayı öne çıkarır. Bir haberi okurken “Bu işi kim yaptı?” sorusunun cevabının metinde olup olmadığına bakmak, eleştirel okumanın bir parçasıdır."
    }
  ],
  keyPoints: [
    "Çatı yalnızca yüklemi fiil olan cümlelerde aranır; her yüklemin nesneye ve özneye göre iki çatı adı vardır.",
    "Geçişli fiil nesne alabilir (“onu …mak” olur); geçişsiz fiil nesne alamaz.",
    "-t, -dır, -ır, -ar ekleri geçişsizi geçişli yapar (oldurgan) ya da işi başkasına yaptırır (ettirgen).",
    "Edilgen: -l/-n eki; gerçek özne yok, sözde özne var; “biri tarafından” sorusuna uyar.",
    "Dönüşlü: çoğunlukla -n eki; iş özneye döner, “kendini” eklenebilir.",
    "İşteş: -ş eki; karşılıklılık ya da birliktelik bildirir.",
    "Geçişsiz fiillerden türeyen edilgen fiillerin sözde öznesi olmaz: “Buradan geçilmez.”",
    "Edilgen ve dönüşlü fiiller nesne almadığı için geçişsizdir."
  ],
  pitfalls: [
    "Cümlede nesne yok diye fiili geçişsiz saymak: “Ali her akşam okur.” cümlesinde fiil geçişlidir.",
    "“Yıkandı” gibi fiilleri bağlama bakmadan dönüşlü saymak: “Çamaşırlar yıkandı.” edilgendir.",
    "-ş eki alan her fiili işteş saymak: konuşmak, ulaşmak işteş değildir.",
    "“Tarafından” öbeğini gerçek özne sanıp cümleyi etken saymak.",
    "İsim cümlelerinde çatı aramak."
  ],
  examples: [
    {
      q: "“Pencereler sabah erkenden temizlendi.” cümlesindeki yüklemin çatısını belirleyiniz.",
      a: "1. Yüklem: **temizlendi** → temiz-le-n-di.\n2. Özneye göre: Pencereler kendini temizlemez; biri tarafından temizlenmiştir. -n eki edilgenlik bildirir → **edilgen**. “Pencereler” sözde öznedir.\n3. Nesneye göre: Edilgen fiil nesne alamaz → **geçişsiz**.\n\nSonuç: Yüklem edilgen ve geçişsizdir."
    },
    {
      q: "“Annem halıları halıcıya yıkattı.” cümlesindeki yüklemin çatısını belirleyiniz.",
      a: "1. Yüklem: **yıkattı** → yıka-t-tı. “Yıkamak” zaten geçişlidir; -t eki işin başkasına (halıcıya) yaptırıldığını gösterir → **ettirgen**.\n2. Nesneye göre: “Halıları” belirtili nesnedir → **geçişli**.\n3. Özneye göre: İşi yaptıran gerçek özne “annem”dir → **etken**."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki cümlelerin hangisinin yüklemi dönüşlü çatılıdır?",
      choices: [
        "Çocuk aynanın karşısında özenle giyindi.",
        "Bütün dosyalar dün akşam incelendi.",
        "İki eski dost yıllar sonra kucaklaştı.",
        "Annem yemeği erkenden pişirdi.",
        "Toplantı salonu yarın temizlenecek."
      ],
      answer: 0,
      why: "“Giyindi” fiilinde çocuk kendini giydirmiştir; iş özneye döndüğü için dönüşlüdür. “İncelendi” ve “temizlenecek” edilgen, “kucaklaştı” işteş, “pişirdi” etken çatılıdır."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde yüklem hem geçişli hem de etken çatılıdır?",
      choices: [
        "Kuşlar sonbaharda güneye göç eder.",
        "Bu yoldan her gün yüzlerce araç geçer.",
        "Bu sorun artık herkesçe biliniyor.",
        "Öğrenciler teneffüste koşuştu.",
        "Komşumuz bahçedeki ağaçları budadı."
      ],
      answer: 4,
      why: "“Budadı” fiilinin gerçek öznesi (komşumuz) bellidir ve fiil nesne almıştır (ağaçları); geçişli ve etkendir. “Göç eder” ve “geçer” etken ama geçişsiz, “biliniyor” edilgen, “koşuştu” işteş ve geçişsizdir."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde sözde özne yoktur?",
      choices: [
        "Kapılar gece yarısı kilitlendi.",
        "Bu yoldan artık geçilmiyor.",
        "Sınav sonuçları yarın açıklanacak.",
        "Yeni kütüphane geçen yıl açıldı.",
        "Mektup özenle zarfa yerleştirildi."
      ],
      answer: 1,
      why: "“Geçilmiyor”, geçişsiz “geçmek” fiilinden türemiş edilgen bir fiildir; bu tür cümlelerde sözde özne bulunmaz. Diğer cümlelerde “kapılar, sınav sonuçları, yeni kütüphane, mektup” sözde öznedir."
    },
    {
      q: "Bir haber metninden:\n\n“Kentin simgelerinden olan saat kulesi, iki yıl süren restorasyonun ardından düzenlenen bir törenle yeniden ziyarete açıldı. Kulenin çevresi de yayalar için baştan düzenlendi.”\n\nBu metindeki cümlelerin yüklemleriyle ilgili aşağıdakilerden hangisi doğrudur?",
      choices: [
        "Yüklemlerden biri dönüşlü çatılıdır.",
        "Yüklemler nesne alabilen geçişli fiillerdir.",
        "Yüklemlerin gerçek öznesi metinde açıkça belirtilmiştir.",
        "Her iki cümlenin yüklemi de edilgen çatılıdır.",
        "Yüklemler işteş çatılıdır."
      ],
      answer: 3,
      why: "“Açıldı” (aç-ıl) ve “düzenlendi” (düzen-le-n) fiillerinde işi yapan belli değildir; “biri tarafından” sorusu sorulabilir. İkisi de edilgendir; “saat kulesi” ve “kulenin çevresi” sözde öznedir. Edilgen oldukları için nesne almazlar, yani geçişsizdirler."
    },
    {
      q: "Bir öğrenci bazı fiilleri çatılarına göre sınıflandırıp şu tabloyu hazırlamıştır:\n\n| Fiil | Öğrencinin belirlediği çatı |\n| --- | --- |\n| yazışmak | işteş |\n| giyinmek | dönüşlü |\n| konuşmak | işteş |\n| yıkatmak | ettirgen |\n| övülmek | edilgen |\n\nÖğrenci hangi fiilin çatısını yanlış belirlemiştir?",
      choices: ["yazışmak", "giyinmek", "konuşmak", "yıkatmak", "övülmek"],
      answer: 2,
      why: "“Konuşmak” -ş eki taşısa da karşılıklılık ya da birliktelik bildirmez; tek kişi de konuşabilir. Bu yüzden işteş değildir. Diğer sınıflandırmalar doğrudur."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Fiilde Çatı",
      subtitle: "Fiil, özne ve nesne ilişkisi",
      say: "Merhaba! Bu derste fiillerin özne ve nesneyle kurduğu ilişkiyi, yani çatıyı öğreneceğiz. Nesneye göre geçişli ve geçişsiz, özneye göre etken, edilgen, dönüşlü ve işteş fiilleri örneklerle ayıracağız."
    },
    {
      type: "compare",
      title: "Nesneye göre çatı",
      left: { label: "Geçişli", items: ["Nesne alabilir", "onu okumak, onu yazmak", "Ali her akşam okur."] },
      right: { label: "Geçişsiz", items: ["Nesne alamaz", "uyumak, gelmek, gülmek", "Çocuk erkenden uyudu."] },
      say: "Bir fiilin geçişli olup olmadığını anlamak için başına onu getir. Onu okumak diyebildiğimiz için okumak geçişlidir; cümlede nesne olmasa bile. Onu uyumak diyemeyiz; bu yüzden uyumak geçişsizdir."
    },
    {
      type: "bullets",
      title: "Oldurgan ve ettirgen",
      items: ["Ekler: -t, -dır, -ır, -ar", "Oldurgan: uyumak → uyutmak", "Oldurgan: pişmek → pişirmek", "Ettirgen: yazmak → yazdırmak"],
      say: "Geçişsiz bir fiile t, dır, ır ya da ar eki getirince fiil geçişli olur; buna oldurgan denir. Uyumak geçişsizken uyutmak geçişlidir. Zaten geçişli olan bir fiil bu ekleri alırsa iş başkasına yaptırılır; buna da ettirgen deriz."
    },
    {
      type: "bullets",
      title: "Özneye göre çatı",
      items: ["Etken: gerçek özne belli", "Edilgen: -l, -n eki; sözde özne", "Dönüşlü: iş özneye döner", "İşteş: -ş eki; karşılıklı ya da birlikte"],
      say: "Özneye göre dört çatı vardır. Etken fiilde işi yapan bellidir. Edilgen fiilde işi yapan bilinmez, onun yerine sözde özne vardır. Dönüşlü fiilde iş özneye döner. İşteş fiilde ise iş karşılıklı ya da birlikte yapılır."
    },
    {
      type: "compare",
      title: "Edilgen mi, dönüşlü mü?",
      left: { label: "Dönüşlü", items: ["Çocuk banyoda yıkandı.", "Kendini yıkadı", "Özne işi kendine yapar"] },
      right: { label: "Edilgen", items: ["Çamaşırlar yıkandı.", "Biri tarafından yıkandı", "Sözde özne var"] },
      say: "Yıkandı fiili iki çatıda da karşımıza çıkabilir. Çocuk yıkandı dersek çocuk kendini yıkamıştır; bu dönüşlüdür. Çamaşırlar yıkandı dersek çamaşırları biri yıkamıştır; bu da edilgendir. Kendini ve biri tarafından sorularıyla karar verebilirsin."
    },
    {
      type: "example",
      title: "Haber cümlesi",
      q: "Pencereler sabah erkenden temizlendi.",
      a: "temiz-le-n-di → edilgen (sözde özne: pencereler) ve geçişsiz",
      say: "Yüklem temizlendi. Pencereler kendini temizlemez; biri tarafından temizlenmiştir. Bu yüzden fiil edilgendir ve pencereler sözde öznedir. Edilgen fiil nesne almadığı için aynı zamanda geçişsizdir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Her yüklemin iki çatı adı vardır", "Geçişli: “onu …mak” olur", "Edilgen: sözde özne, biri tarafından", "Dönüşlü: kendini …", "Konuşmak işteş değildir"],
      say: "Özetleyelim: Çatı nesneye ve özneye göre ayrı ayrı belirlenir. Onu sorusu geçişliliği, biri tarafından sorusu edilgenliği, kendini sorusu dönüşlülüğü ortaya çıkarır. Ş eki alan her fiilin işteş olmadığını unutma. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "tr-dil2-cumle",
  id: "tr-cumlenin-ogeleri",
  title: "Cümlenin Ögeleri",
  minutes: 55,
  level: 2,
  freq: 3,
  summary: "Yüklemden başlayarak özneyi, nesneyi, dolaylı tümleci ve zarf tümlecini bulmayı; gizli ve sözde özneyi, söz öbeklerinin bölünmezliğini ve cümle dışı unsurları bol örnekle öğreneceksin.",
  goals: [
    "Cümlenin ögelerini yüklemden başlayarak doğru sorularla belirler.",
    "Gerçek, gizli ve sözde özneyi; belirtili ve belirtisiz nesneyi ayırt eder.",
    "Hâl eki alan ögelerin dolaylı tümleç mi zarf tümleci mi olduğunu anlamına göre yorumlar.",
    "Cümle dışı unsurları ve söz öbeklerini öge çözümlemesinde doğru değerlendirir."
  ],
  sections: [
    {
      h: "Öge bulmanın altın kuralları",
      body: "Cümlenin ögeleri **yüklem, özne, nesne, dolaylı tümleç ve zarf tümlecidir**. Öge bulurken şu sırayı izle:\n\n1. **Önce yüklemi bul.** Yüklem, cümlenin yargısını taşır; çekimli bir fiil ya da ek fiil almış isim soylu bir sözcük olabilir.\n2. **Sonra özneyi bul:** “kim, ne + yüklem?”\n3. **Diğer ögeleri yükleme sorduğun sorularla bul.**\n4. **Söz öbeklerini bölme.** Tamlamalar, edat öbekleri, ikilemeler ve fiilimsi öbekleri tek bir öge olur.\n\nÖrnek: “Dün akşam / annemin pişirdiği yemeği / hepimiz / afiyetle / yedik.” → zarf tümleci / belirtili nesne / özne / zarf tümleci / yüklem.\n\n| Öge | Soru |\n| --- | --- |\n| Özne | kim, ne + yüklem? |\n| Belirtili nesne | neyi, kimi? |\n| Belirtisiz nesne | ne? |\n| Dolaylı tümleç | nereye, nerede, nereden, kime, kimde, kimden? |\n| Zarf tümleci | nasıl, ne zaman, ne kadar, niçin, neden? |"
    },
    {
      h: "Yüklem ve özne",
      body: "**Yüklem**, cümlenin temel ögesidir; yüklemi olmayan bir söz dizisi, eksiltili cümleler dışında, cümle sayılmaz. Yüklem fiil olabileceği gibi isim soylu da olabilir: “Kitabı **okudum**.”, “Sınav **zordu**.”, “Tek amacı **kazanmaktı**.”\n\n**Özne**, yüklemin bildirdiği işi yapan ya da yargının ilgili olduğu ögedir. Özne **hâl eki almaz**.\n\n- **Gerçek özne:** İşi yapan cümlede açıkça vardır: “**Kardeşim** erkenden uyudu.”\n- **Gizli (örtülü) özne:** Özne söylenmemiştir; yüklemdeki kişi ekinden anlaşılır: “Parkta biraz yürüdük.” (biz)\n- **Sözde özne:** Edilgen yüklemli cümlelerde işi yapan belli değildir; işten etkilenen öge özne yerine geçer: “**Kapı** kilitlendi.” Geçişsiz fiilden türeyen edilgen yüklemlerde sözde özne de yoktur: “Buradan geçilmez.”\n\n> Dikkat: “Ne?” sorusu hem özneyi hem belirtisiz nesneyi bulabilir. “Çocuk kitap okudu.” cümlesinde önce özneyi (çocuk) bul; “ne okudu?” sorusunun cevabı olan “kitap” belirtisiz nesnedir."
    },
    {
      h: "Nesne: belirtili ve belirtisiz",
      body: "**Nesne**, öznenin yaptığı işten etkilenen ögedir ve yalnızca **geçişli fiil** yüklemli cümlelerde bulunur. İsim cümlelerinde ve edilgen yüklemli cümlelerde nesne aranmaz.\n\n- **Belirtili nesne:** Belirtme hâli eki (-ı, -i, -u, -ü) alır; “neyi, kimi?” sorusuna cevap verir: “**Kitabı** okudum.”\n- **Belirtisiz nesne:** Ek almaz; “ne?” sorusuna cevap verir: “**Kitap** okudum.”\n\nFiilimsi öbekleri de nesne olabilir: “**Annemin yaptığı tatlıyı** çok sevdim.”, “**Erken kalkmayı** öğrendim.”"
    },
    {
      h: "Dolaylı tümleç ve zarf tümleci",
      body: "**Dolaylı tümleç (yer tamlayıcısı)**, yönelme (-e), bulunma (-de) ya da ayrılma (-den) hâl eki alıp yüklemin yönelme, bulunma ya da ayrılma yerini bildiren ögedir: “**Toplantıya** katıldı.”, “**Bahçede** oturduk.”, “**Arkadaşından** kitap aldı.”\n\n**Zarf tümleci**, yüklemi zaman, durum, miktar, yön ya da sebep bakımından tamamlar: “**Yarın** geleceğim.”, “**Hızlı** konuştu.”, “**Çok** yoruldum.”, “**Gülerek** girdi.”\n\nTYT'nin sevdiği ayrıntılar:\n\n- Hâl eki almış bir öge **zaman** ya da **sebep** bildiriyorsa zarf tümlecidir: “**Akşama** döneriz.”, “**Yaz tatilinde** okuyacağız.”, “**Sıcaktan** bunaldık.”\n- Edat öbekleri genellikle zarf tümleci olur: “**Senin için** geldim.”, “**Kalemle** yazdı.”\n- Hâl eki almamış yön sözcükleri zarf tümlecidir: “**Yukarı** çıktı.” Aynı sözcük hâl eki alırsa dolaylı tümleç olur: “**Yukarıya** çıktı.”"
    },
    {
      h: "Cümle dışı unsurlar",
      body: "Bazı sözler cümlede yer aldığı hâlde hiçbir ögenin parçası değildir; bunlara **cümle dışı unsur** denir:\n\n- **Hitaplar (seslenmeler):** “**Sevgili gençler**, bu kitabı mutlaka okuyun.”\n- **Ünlemler:** “**Ah**, ne güzel günlerdi!”\n- **Cümleleri bağlayan bağlaçlar:** “Çok çalıştı **ama** başaramadı.”\n- **Ara cümleler:** “Bu çocuk, **inanır mısınız**, üç dil biliyor.”\n\nÖgeleri bağlayan bağlaçlar ise bağladıkları ögenin içinde kalır: “**Ali ve Veli** geldi.” cümlesinde özne “Ali ve Veli”dir.\n\n> Bağlam: Bir konuşma metninde hitaplar dinleyiciyle bağ kurar, ünlemler duyguyu taşır; ama ikisi de yargının ögesi değildir. Öge sorularında önce bu sözleri ayır, kalan cümleyi çözümle."
    }
  ],
  keyPoints: [
    "Önce yüklem bulunur; diğer ögeler yükleme sorulan sorularla bulunur.",
    "Tamlamalar, edat öbekleri ve fiilimsi öbekleri bölünmez; tek öge olur.",
    "Özne hâl eki almaz; kişi ekinden anlaşılan özne gizli öznedir.",
    "Edilgen yüklemli cümlede gerçek özne yoktur, sözde özne vardır.",
    "Belirtili nesne -ı hâl ekini alır (neyi, kimi?); belirtisiz nesne eksizdir (ne?).",
    "Nesne yalnızca geçişli fiil yüklemli cümlelerde bulunur; isim cümlesinde nesne olmaz.",
    "Dolaylı tümleç -e, -de, -den hâl ekiyle yer bildirir; zaman ya da sebep bildiren hâl ekli öge zarf tümlecidir.",
    "Hâl eki almamış yön sözcükleri (içeri, yukarı) zarf tümleci, ek alınca dolaylı tümleçtir.",
    "Hitap, ünlem, cümleleri bağlayan bağlaç ve ara cümle cümle dışı unsurdur."
  ],
  pitfalls: [
    "“Ne?” sorusuna cevap veren her sözcüğü özne sanmak; belirtisiz nesne de bu soruya cevap verir.",
    "Tamlamaları ve fiilimsi öbeklerini bölüp ayrı ögeler saymak.",
    "“Sıcaktan bunaldık.”, “Yaz tatilinde okuyacağız.” gibi sebep ya da zaman bildiren hâl ekli ögeleri dolaylı tümleç saymak.",
    "Gizli özne varken “cümlede özne yok” demek.",
    "Hitap ve ünlemleri özne ya da zarf tümleci sanmak."
  ],
  examples: [
    {
      q: "“Geçen yaz köydeki evimizin bahçesine dedemle birlikte iki fidan diktik.” cümlesinin ögelerini bulunuz.",
      a: "1. **Yüklem:** diktik\n2. **Özne:** Kim diktik? → Söylenmemiş; kişi ekinden “biz” anlaşılır → gizli özne\n3. **Belirtisiz nesne:** Ne diktik? → iki fidan\n4. **Dolaylı tümleç:** Nereye diktik? → köydeki evimizin bahçesine\n5. **Zarf tümleci:** Ne zaman? → geçen yaz; kiminle? → dedemle birlikte\n\nDiziliş: zarf tümleci + dolaylı tümleç + zarf tümleci + belirtisiz nesne + yüklem (özne gizli)."
    },
    {
      q: "“Sevgili dostlar, bu toplantı hepimiz için çok önemli.” cümlesinin ögelerini bulunuz.",
      a: "1. **Cümle dışı unsur:** Sevgili dostlar (hitap)\n2. **Yüklem:** çok önemli (isim soylu; geniş zamandaki ek fiil söylenmemiş)\n3. **Özne:** Ne çok önemli? → bu toplantı\n4. **Zarf tümleci:** Kim için? → hepimiz için (edat öbeği)\n\nİsim cümlesi olduğu için nesne aranmaz."
    }
  ],
  quiz: [
    {
      q: "Bir öğrencinin günlüğünden alınan cümleler:\n\n(I) Kardeşim bu sabah erkenden yola çıktı. (II) Sınav sonuçları yarın açıklanacak. (III) Akşam yemeğinden sonra parkta biraz yürüdük. (IV) Bu şehrin havası insanı yoruyor. (V) Herkes bu habere çok sevindi.\n\nBu cümlelerin hangisinde özne gizlidir?",
      choices: ["I", "II", "III", "IV", "V"],
      answer: 2,
      why: "III. cümlede yüklemi (yürüdük) yapan söylenmemiştir; “biz” öznesi kişi ekinden anlaşılır. I'de “kardeşim”, IV'te “bu şehrin havası”, V'te “herkes” açık öznedir; II'de ise “sınav sonuçları” sözde öznedir."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde dolaylı tümleç vardır?",
      choices: [
        "Yorgunluktan gözlerini açamıyordu.",
        "Toplantıya bütün öğretmenler katıldı.",
        "Akşama kadar hiç dinlenmedi.",
        "İçeri girmeden önce ayakkabılarını çıkardı.",
        "Bu kitabı geçen hafta bitirdim."
      ],
      answer: 1,
      why: "“Toplantıya” yönelme hâli eki almış ve yüklemin yöneldiği yeri bildirmiştir; dolaylı tümleçtir. “Yorgunluktan” sebep, “akşama kadar” ve “geçen hafta” zaman bildirdiği için zarf tümlecidir; “içeri girmeden önce” de zarf-fiil öbeği olarak zarf tümlecidir."
    },
    {
      q: "“Geçen hafta babamın aldığı kitapları kardeşim büyük bir dikkatle okudu.” cümlesinin öge dizilişi aşağıdakilerin hangisinde doğru verilmiştir?",
      choices: [
        "Zarf tümleci – belirtili nesne – özne – zarf tümleci – yüklem",
        "Zarf tümleci – özne – belirtili nesne – zarf tümleci – yüklem",
        "Dolaylı tümleç – belirtili nesne – özne – zarf tümleci – yüklem",
        "Zarf tümleci – belirtisiz nesne – özne – zarf tümleci – yüklem",
        "Zarf tümleci – belirtili nesne – özne – dolaylı tümleç – yüklem"
      ],
      answer: 0,
      why: "Yüklem “okudu”. Kim okudu? → kardeşim (özne). Neyi okudu? → babamın aldığı kitapları (belirtili nesne; fiilimsi öbeği bölünmez). Ne zaman? → geçen hafta, nasıl? → büyük bir dikkatle (zarf tümleçleri)."
    },
    {
      q: "Bir yazarın okurlarına seslendiği konuşmadan:\n\n“Sevgili gençler, bu kitabı hepiniz yaz tatilinde okuyacaksınız. Ah, keşke ben de sizin yaşınızda olsaydım!”\n\nBu konuşmadaki cümlelerle ilgili aşağıdakilerden hangisi yanlıştır?",
      choices: [
        "“Sevgili gençler” sözü cümle dışı unsurdur.",
        "Birinci cümlede “bu kitabı” belirtili nesnedir.",
        "Birinci cümlede “hepiniz” öznedir.",
        "İkinci cümlede “Ah” cümle dışı unsurdur.",
        "Birinci cümlede “yaz tatilinde” dolaylı tümleçtir."
      ],
      answer: 4,
      why: "“Yaz tatilinde” bulunma hâli eki almıştır ama yer değil zaman bildirir (“ne zaman okuyacaksınız?”); bu yüzden zarf tümlecidir. Diğer yargılar doğrudur."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde nesne yoktur?",
      choices: [
        "Annesi, hasta çocuğa her gün ilacını içirdi.",
        "Bu yıl çok güzel bir roman okudum.",
        "Babam her sabah gazete alır.",
        "Yağmurdan sonra hava biraz serinledi.",
        "Öğretmen sınav kâğıtlarını dağıttı."
      ],
      answer: 3,
      why: "“Serinlemek” geçişsiz bir fiildir; nesne alamaz. Diğer cümlelerde “ilacını, sınav kâğıtlarını” belirtili; “çok güzel bir roman, gazete” belirtisiz nesnedir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Cümlenin Ögeleri",
      subtitle: "Yüklemden başla, soruyla ilerle",
      say: "Merhaba! Bu derste TYT'de her yıl karşına çıkan cümlenin ögelerini öğreneceğiz. Yüklemden başlayıp doğru sorularla özneyi, nesneyi ve tümleçleri bulacak; gizli özne, sözde özne ve cümle dışı unsurlar gibi tuzakları göreceğiz."
    },
    {
      type: "steps",
      title: "Öge bulma adımları",
      items: ["Yüklemi bul", "Kim, ne sorusuyla özneyi bul", "Neyi, kimi, ne sorusuyla nesneyi bul", "Nereye, nerede, nereden: dolaylı tümleç", "Nasıl, ne zaman, niçin: zarf tümleci", "Söz öbeklerini bölme"],
      say: "Öge bulurken her zaman yüklemden başla. Sonra kim ya da ne sorusuyla özneyi bul. Ardından diğer soruları yükleme sor. En önemli kural şu: Tamlamalar ve fiilimsi öbekleri bölünmez, tek bir öge olur."
    },
    {
      type: "bullets",
      title: "Özne türleri",
      items: ["Gerçek özne: Kardeşim uyudu.", "Gizli özne: Parkta yürüdük. (biz)", "Sözde özne: Kapı kilitlendi.", "Buradan geçilmez: sözde özne de yok"],
      say: "Gerçek özne işi yapan ve cümlede açıkça bulunan ögedir. Özne söylenmemişse yüklemdeki kişi ekinden anlaşılır; buna gizli özne denir. Edilgen cümlelerde işi yapan belli değildir; işten etkilenen öge sözde özne olur."
    },
    {
      type: "compare",
      title: "Nesne",
      left: { label: "Belirtili nesne", items: ["Hâl eki alır: -ı, -i, -u, -ü", "Neyi, kimi?", "Kitabı okudum."] },
      right: { label: "Belirtisiz nesne", items: ["Ek almaz", "Ne?", "Kitap okudum."] },
      say: "Nesne yalnızca geçişli fiillerin olduğu cümlelerde bulunur. Belirtme hâli eki alan nesne belirtili nesnedir ve neyi ya da kimi sorusuna cevap verir. Ek almamış nesne ise belirtisizdir; ne sorusuyla bulunur."
    },
    {
      type: "compare",
      title: "Dolaylı tümleç mi, zarf tümleci mi?",
      left: { label: "Dolaylı tümleç", items: ["Yer, yön bildirir", "Toplantıya katıldı.", "Yukarıya çıktı."] },
      right: { label: "Zarf tümleci", items: ["Zaman, durum, sebep bildirir", "Yaz tatilinde okuyacağız.", "Sıcaktan bunaldık.", "Yukarı çıktı."] },
      say: "Hâl eki almış her öge dolaylı tümleç değildir. Toplantıya katıldı derken yer bildirildiği için dolaylı tümleç vardır. Ama yaz tatilinde ve sıcaktan sözleri zaman ve sebep bildirdiği için zarf tümlecidir. Ek almamış yukarı sözcüğü de zarf tümlecidir."
    },
    {
      type: "example",
      title: "Öge çözümlemesi",
      q: "Geçen yaz köydeki evimizin bahçesine dedemle birlikte iki fidan diktik.",
      a: "Yüklem: diktik · Özne: gizli (biz)\nBelirtisiz nesne: iki fidan\nDolaylı tümleç: köydeki evimizin bahçesine\nZarf tümleci: geçen yaz, dedemle birlikte",
      say: "Yüklem diktik. Özne söylenmemiş; kişi ekinden biz olduğunu anlıyoruz. İki fidan belirtisiz nesne, köydeki evimizin bahçesine dolaylı tümleçtir. Geçen yaz ve dedemle birlikte ise zarf tümlecidir."
    },
    {
      type: "bullets",
      title: "Cümle dışı unsurlar",
      items: ["Hitap: Sevgili gençler, …", "Ünlem: Ah, ne güzel günlerdi!", "Cümleleri bağlayan bağlaçlar", "Ara cümleler"],
      say: "Bazı sözler cümlede bulunur ama hiçbir ögenin parçası değildir. Hitaplar, ünlemler, cümleleri bağlayan bağlaçlar ve ara cümleler cümle dışı unsurdur. Ögeleri bağlayan bağlaçlar ise bağladıkları ögenin içinde kalır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Önce yüklem, sonra özne", "Söz öbekleri bölünmez", "Zaman ve sebep bildiren hâl ekli öge zarf tümlecidir", "İsim cümlesinde nesne olmaz", "Hitap ve ünlem cümle dışıdır"],
      say: "Özetleyelim: Önce yüklemi, sonra özneyi bul. Söz öbeklerini bölme. Hâl eki alan bir öge zaman ya da sebep bildiriyorsa zarf tümlecidir. Hitap ve ünlemleri ögelere katma. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "tr-dil2-cumle",
  id: "tr-cumle-turleri",
  title: "Cümle Türleri",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Cümleleri yüklemin türüne, yerine, anlamına ve yapısına göre sınıflandırmayı; basit, birleşik, sıralı ve bağlı cümleleri ayırmayı ve yapı ile anlamın çeliştiği durumları yorumlamayı öğreneceksin.",
  goals: [
    "Cümleleri yüklemin türüne göre isim ve fiil cümlesi olarak ayırt eder.",
    "Yüklemin yerine göre kurallı, devrik ve eksiltili cümleleri belirler.",
    "Cümleleri yapılarına göre basit, birleşik, sıralı ve bağlı olarak sınıflandırır.",
    "Yapı ile anlamın çeliştiği cümleleri yorumlar."
  ],
  sections: [
    {
      h: "Yüklemin türüne göre: isim ve fiil cümlesi",
      body: "- **Fiil cümlesi:** Yüklemi çekimli bir fiildir: “Yarın erken **kalkacağım**.”, “Çocuklar bahçede **oynuyor**.”\n- **İsim cümlesi:** Yüklemi isim soylu bir sözcük ya da söz öbeğidir; ek fiil alır ya da geniş zamanda eksiz kalır: “Hava çok **soğuktu**.”, “Kitap **masada**.”, “Bu bizim **evimiz**.”\n\nTYT'nin sevdiği ayrıntılar:\n\n- Yüklemi **fiilimsi** olan cümle isim cümlesidir: “Tek dileğim seni **görmek**.”, “Amacı **kazanmaktı**.”\n- **“Var, yok, değil”** yüklemli cümleler isim cümlesidir: “Evde kimse **yok**.”, “Bu doğru **değil**.”"
    },
    {
      h: "Yüklemin yerine göre: kurallı, devrik, eksiltili",
      body: "- **Kurallı (düz) cümle:** Yüklem sondadır: “Bu şehri çok sevdim.”\n- **Devrik cümle:** Yüklem sonda değildir: “Sevdim bu şehri.”, “Unutma beni.” Devrik cümle şiirde ve günlük konuşmada vurgu ve akıcılık sağlar; tek başına anlatım bozukluğu değildir.\n- **Eksiltili cümle:** Yüklemi söylenmemiş, okura bırakılmıştır; genellikle üç noktayla biter: “Ah o eski bayramlar…” Eksiltili cümlenin yüklemi olmadığı için kurallı ya da devrik diye sınıflandırılmaz.\n\n> Dikkat: Kurallı cümlede yüklemden hemen önceki öge vurgulanır: “Kitabı **ben** okudum.” cümlesinde vurgu “ben” üzerindedir; “Ben **kitabı** okudum.” dendiğinde vurgu “kitabı” sözcüğüne geçer."
    },
    {
      h: "Anlamına göre cümleler",
      body: "**Olumlu ve olumsuz cümleler:** Yapıca olumsuzluk -ma eki, “değil” ve “yok” ile sağlanır; “ne…ne” bağlacı ise yüklemi olumlu bırakıp cümleye anlamca olumsuzluk katar. TYT, yapı ile anlamın ayrıştığı cümleleri sever:\n\n- Yapıca olumsuz, anlamca olumlu: “Bu filmi izlemeyen kalmadı.” (herkes izledi), “Seni özlemedim değil.”\n- Yapıca olumlu, anlamca olumsuz: “Ne aradı ne sordu.”, “Bu işi ben mi yapacağım?” (yapmam)\n\n**Soru cümleleri:** Soru eki “mı” ya da soru sözcükleriyle kurulur. Soru biçiminde olup soru anlamı taşımayan cümleler de vardır: “Kim sevmez baharı?” (herkes sever). Soru eki pekiştirme de yapabilir: “Güzel mi güzel bir ev.”\n\n**Emir, istek, şart ve ünlem cümleleri** ise yüklemin kipine ya da cümlenin duygusuna göre adlandırılır: “Kapıyı kapat.”, “Keşke gelse.”, “Ne güzel bir gün!”"
    },
    {
      h: "Yapısına göre: basit ve birleşik cümle",
      body: "**Basit cümle:** Tek bir yargı bildirir; içinde fiilimsi ya da başka bir yan cümle yoktur: “Dün akşam ailecek sinemaya gittik.”\n\n**Birleşik cümle:** Bir temel cümle ile ona bağlı en az bir yan cümleden oluşur. Dört türü vardır:\n\n| Tür | Yan cümleyi kuran | Örnek |\n| --- | --- | --- |\n| Girişik | fiilimsi | Okula **giderken** yağmura yakalandık. |\n| Şartlı | şart eki (-sa) | **Çalışırsan** başarırsın. |\n| “Ki” bağlaçlı | “ki” bağlacı | Duydum **ki** taşınıyormuşsun. |\n| İç içe | alıntı cümle | Annem “**Erken gel.**” dedi. |\n\n> İpucu: İç içe birleşik cümlede alıntı cümle, temel cümlenin bir ögesi olur; çoğunlukla nesne görevindedir. “Ki” bağlaçlı cümlede temel cümle “ki”den önce, yan cümle “ki”den sonra gelir."
    },
    {
      h: "Sıralı ve bağlı cümleler",
      body: "**Sıralı cümle:** Birbirinden bağımsız yargılar virgül ya da noktalı virgülle sıralanır.\n\n- **Bağımlı sıralı:** Cümlelerin en az bir ortak ögesi vardır: “Kapıyı açtı, içeri girdi, ışığı yaktı.” (ortak özne: o)\n- **Bağımsız sıralı:** Ortak öge yoktur: “Hava karardı, sokak lambaları yandı.”\n\n**Bağlı cümle:** Yargılar bağlaçlarla birbirine bağlanır: “Çok çalıştı **ama** sınavı kazanamadı.”, “Bugün gelemem **çünkü** işim var.”, “**Ya** ara **ya da** mesaj at.”\n\n> Bağlam: Bir haber metninde kısa, sıralı cümleler hız ve heyecan verir; bağlı ve birleşik cümleler ise neden-sonuç ilişkilerini açıklamaya elverişlidir. TYT'de numaralanmış cümlelerin yapı ve anlam özellikleri çoğu zaman birlikte sorulur."
    }
  ],
  keyPoints: [
    "Yüklemi çekimli fiil olan cümle fiil cümlesi, isim soylu sözcük olan cümle isim cümlesidir.",
    "Yüklemi fiilimsi ya da “var, yok, değil” olan cümleler isim cümlesidir.",
    "Kurallı cümlede yüklem sondadır; devrik cümlede sonda değildir; eksiltili cümlede yüklem yoktur.",
    "Basit cümle: tek yargı; fiilimsi ya da yan cümle yok.",
    "Birleşik cümle türleri: girişik (fiilimsi), şartlı (-sa), “ki” bağlaçlı, iç içe (alıntı).",
    "Sıralı cümle: virgül ya da noktalı virgülle sıralanmış yargılar; ortak öge varsa bağımlı sıralı.",
    "Bağlı cümle: bağlaçlarla birbirine bağlanmış yargılar.",
    "“Ne…ne” bağlaçlı cümle yapıca olumlu, anlamca olumsuzdur."
  ],
  pitfalls: [
    "Yüklemi fiilimsi olan cümleyi fiil cümlesi sanmak: “Tek dileğim seni görmek.” isim cümlesidir.",
    "“Ne…ne” bağlaçlı cümleyi yapıca olumsuz saymak.",
    "Fiilimsi içeren cümleyi basit cümle saymak.",
    "Devrik cümleyi anlatım bozukluğu sanmak.",
    "Her soru işaretli cümlenin cevap beklediğini düşünmek: “Kim sevmez baharı?” bir yargı bildirir."
  ],
  examples: [
    {
      q: "“Erken kalkan öğrenciler derse zamanında yetişti.” cümlesini yüklemin türüne, yerine, anlamına ve yapısına göre inceleyiniz.",
      a: "- **Yüklemin türü:** “Yetişti” çekimli fiildir → fiil cümlesi\n- **Yüklemin yeri:** Yüklem sondadır → kurallı cümle\n- **Anlamı:** Olumsuzluk yoktur → olumlu cümle\n- **Yapısı:** “Kalkan” sıfat-fiili bir yan cümle kurar → girişik birleşik cümle"
    },
    {
      q: "Aşağıdaki cümlelerin yapısını belirleyiniz.\n\nI. Rüzgâr dindi, deniz duruldu.\nII. Bütün gün yağmur yağdı ama maç ertelenmedi.\nIII. Öğretmenimiz “Yarın sınav var.” dedi.",
      a: "- **I.** İki bağımsız yargı virgülle sıralanmıştır ve ortak ögeleri yoktur → bağımsız sıralı cümle\n- **II.** İki yargı “ama” bağlacıyla bağlanmıştır → bağlı cümle\n- **III.** Alıntı cümle, “dedi” yükleminin nesnesi olmuştur → iç içe birleşik cümle"
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki cümlelerin hangisi isim cümlesidir?",
      choices: [
        "Bu yaz tatilde bol bol kitap okudum.",
        "Onun en büyük hayali dünyayı gezmekti.",
        "Yarın sabah erkenden yola çıkacağız.",
        "Çocuklar bahçede top oynuyor.",
        "Bu kararı hep birlikte verdik."
      ],
      answer: 1,
      why: "“Gezmekti” yüklemi isim-fiil (gez-mek) ve ek fiilden (-ti) oluşur; yüklemi isim soylu olduğu için cümle isim cümlesidir. Diğer cümlelerin yüklemleri çekimli fiildir."
    },
    {
      q: "Aşağıdaki cümlelerden hangisi yapıca olumlu, anlamca olumsuzdur?",
      choices: [
        "Bu filmi izlemeyen kalmadı.",
        "Toplantıya hiç kimse gelmedi.",
        "Bu soruyu bir türlü çözemedim.",
        "Bu konuda haklı olabilirsin.",
        "Ne bir mektup yazdı ne de telefon etti."
      ],
      answer: 4,
      why: "“Ne…ne” bağlacıyla kurulan cümlede yüklem (telefon etti) olumludur ama cümle “yazmadı, etmedi” anlamı taşır. “İzlemeyen kalmadı” yapıca olumsuz, anlamca olumludur; “gelmedi” ve “çözemedim” hem yapıca hem anlamca olumsuz; “haklı olabilirsin” ise iki yönden de olumludur."
    },
    {
      q: "Bir film eleştirisinden:\n\n(I) Film, küçük bir kasabada geçiyor. (II) Yönetmen, kasabanın sessizliğini anlatmak için uzun planlar kullanmış. (III) Oyuncular rollerinin hakkını veriyor. (IV) Müzik başlar başlamaz atmosfer değişiyor. (V) İzlerseniz pişman olmazsınız.\n\nBu metindeki numaralanmış cümlelerden hangileri yapıca basittir?",
      choices: ["I ve II", "II ve IV", "I ve III", "III ve V", "IV ve V"],
      answer: 2,
      why: "I ve III. cümlelerde tek yargı vardır, fiilimsi ya da yan cümle yoktur. II'de “anlatmak” isim-fiili, IV'te “başlar başlamaz” zarf-fiili bulunduğu için bu cümleler girişik birleşiktir; V ise “izlerseniz” nedeniyle şartlı birleşik cümledir."
    },
    {
      q: "Bir öğrencinin günlüğünden:\n\n(I) Sabah erkenden kalktım. (II) Pencereyi açtım, temiz havayı içime çektim. (III) Bugün önemli bir gündü çünkü sınav sonuçları açıklanacaktı. (IV) Sonuçlara bakınca sevinçten havalara uçtum. (V) Annem “Seninle gurur duyuyorum.” dedi.\n\nBu metindeki numaralanmış cümlelerle ilgili aşağıdakilerden hangisi yanlıştır?",
      choices: [
        "I. cümle yapısına göre basit cümledir.",
        "II. cümle sıralı cümledir.",
        "III. cümle bağlı cümledir.",
        "IV. cümle isim cümlesidir.",
        "V. cümle iç içe birleşik cümledir."
      ],
      answer: 3,
      why: "IV. cümlenin yüklemi (havalara uçtum) çekimli bir fiildir; bu yüzden cümle fiil cümlesidir. Ayrıca “bakınca” zarf-fiili nedeniyle girişik birleşik cümledir. Diğer yargılar doğrudur."
    },
    {
      q: "Aşağıdaki cümlelerden hangisi devrik bir cümledir?",
      choices: [
        "Unutma beni bu şehrin kalabalığında.",
        "Bu şehrin kalabalığında beni unutma.",
        "Akşam olunca herkes evine döndü.",
        "Ah o çocukluk günleri…",
        "Kitabı masanın üzerine bıraktım."
      ],
      answer: 0,
      why: "Yüklem “unutma” cümlenin başındadır; yüklemi sonda olmayan cümleler devriktir. “Ah o çocukluk günleri…” cümlesinin yüklemi yoktur, eksiltilidir; diğerleri kurallıdır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Cümle Türleri",
      subtitle: "Yükleme, yapıya ve anlama göre",
      say: "Merhaba! Bu derste cümleleri dört açıdan sınıflandıracağız: yüklemin türüne, yüklemin yerine, anlamına ve yapısına göre. Özellikle birleşik cümle türlerine ve yapı ile anlamın çeliştiği cümlelere odaklanacağız."
    },
    {
      type: "compare",
      title: "Yüklemin türüne göre",
      left: { label: "Fiil cümlesi", items: ["Yüklem çekimli fiil", "Yarın erken kalkacağım."] },
      right: { label: "İsim cümlesi", items: ["Yüklem isim soylu", "Hava soğuktu.", "Tek dileğim seni görmek.", "Evde kimse yok."] },
      say: "Yüklemi çekimli fiil olan cümle fiil cümlesidir. Yüklemi isim soylu olan cümle ise isim cümlesidir. Dikkat et: Yüklemi fiilimsi olan ve var, yok, değil sözcükleriyle kurulan cümleler de isim cümlesidir."
    },
    {
      type: "bullets",
      title: "Yüklemin yerine göre",
      items: ["Kurallı: Bu şehri çok sevdim.", "Devrik: Sevdim bu şehri.", "Eksiltili: Ah o eski bayramlar…"],
      say: "Yüklem sondaysa cümle kurallıdır. Yüklem sonda değilse cümle devriktir; bu, şiirde ve konuşmada vurgu için kullanılır ve bozukluk sayılmaz. Yüklemi söylenmemiş, üç noktayla biten cümlelere de eksiltili cümle denir."
    },
    {
      type: "bullets",
      title: "Yapı ve anlam çelişirse",
      items: ["İzlemeyen kalmadı. → herkes izledi", "Ne aradı ne sordu. → yapıca olumlu", "Kim sevmez baharı? → herkes sever"],
      say: "Bazı cümlelerde yapı ile anlam ayrışır. İzlemeyen kalmadı cümlesi yapıca olumsuzdur ama herkesin izlediğini anlatır. Ne aradı ne sordu cümlesi yapıca olumlu, anlamca olumsuzdur. Kim sevmez baharı ise soru biçiminde bir yargıdır."
    },
    {
      type: "bullets",
      title: "Birleşik cümle türleri",
      items: ["Girişik: fiilimsi içerir", "Şartlı: Çalışırsan başarırsın.", "Ki bağlaçlı: Duydum ki taşınıyormuşsun.", "İç içe: Annem “Erken gel.” dedi."],
      say: "Birleşik cümlede bir temel cümle ve ona bağlı bir yan cümle vardır. Fiilimsi içeren cümleler girişik, şart ekiyle kurulanlar şartlı birleşik cümledir. Ki bağlacıyla ve alıntı cümleyle kurulan birleşik cümleler de vardır."
    },
    {
      type: "compare",
      title: "Sıralı mı, bağlı mı?",
      left: { label: "Sıralı", items: ["Virgül ya da noktalı virgül", "Kapıyı açtı, içeri girdi.", "Ortak öge varsa bağımlı"] },
      right: { label: "Bağlı", items: ["Bağlaçla bağlanır", "Çok çalıştı ama kazanamadı.", "ve, ama, çünkü, ya da"] },
      say: "Bağımsız yargılar virgülle ya da noktalı virgülle sıralanıyorsa sıralı cümle vardır; ortak ögeleri varsa bağımlı sıralı deriz. Yargılar ve, ama, çünkü gibi bağlaçlarla bağlanıyorsa bu cümleye bağlı cümle denir."
    },
    {
      type: "example",
      title: "Dört açıdan inceleme",
      q: "Erken kalkan öğrenciler derse zamanında yetişti.",
      a: "Fiil cümlesi · kurallı · olumlu · girişik birleşik (kalkan)",
      say: "Yüklem yetişti, çekimli bir fiil; bu yüzden fiil cümlesidir. Yüklem sonda olduğu için kurallı, olumsuzluk olmadığı için olumludur. Kalkan sıfat-fiili bir yan cümle kurduğu için de girişik birleşik cümledir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Fiilimsi yüklem → isim cümlesi", "Eksiltili cümlede yüklem yok", "Fiilimsi varsa basit değil", "Sıralı: virgül; bağlı: bağlaç", "Ne…ne: yapıca olumlu, anlamca olumsuz"],
      say: "Özetleyelim: Yüklemi fiilimsi olan cümle isim cümlesidir. Fiilimsi içeren cümle basit değil, birleşiktir. Sıralı cümleler virgülle, bağlı cümleler bağlaçla birleşir. Yapı ile anlamın çeliştiği cümlelere de dikkat et. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "tr-dil2-anlatim",
  id: "tr-anlatim-bozukluklari",
  title: "Anlatım Bozuklukları",
  minutes: 55,
  level: 3,
  freq: 3,
  summary: "Anlamsal bozuklukları (gereksiz, çelişen ya da yanlış sözcük, sözcük sırası, mantık hatası) ve yapısal bozuklukları (öge ve ek eksikliği, tamlama, çatı, özne-yüklem uyumu) tanımayı ve düzeltmeyi öğreneceksin.",
  goals: [
    "Anlamsal anlatım bozukluklarını türlerine göre belirler ve düzeltir.",
    "Yapısal anlatım bozukluklarını dil bilgisi kurallarına dayanarak açıklar.",
    "Ortak ögeli cümlelerde her yüklemle uyumu denetler.",
    "Dilekçe, e-posta ve haber gibi gerçek metinlerdeki bozuk cümleleri düzelterek yeniden yazar."
  ],
  sections: [
    {
      h: "Anlatım bozukluğu nedir?",
      body: "Bir cümlede düşüncenin açık, duru ve doğru aktarılamamasına **anlatım bozukluğu** denir. Bozukluklar iki büyük gruba ayrılır:\n\n- **Anlamsal bozukluklar:** Sözcüklerin seçimi, sırası ya da cümlenin mantığıyla ilgilidir.\n- **Yapısal bozukluklar:** Öge, ek, tamlama, çatı ve uyum gibi dil bilgisi kurallarıyla ilgilidir.\n\n> Dikkat: Uzun ya da devrik cümle tek başına bozukluk değildir. Bir cümleyi bozuk saymak için hatayı adıyla gösterebilmelisin."
    },
    {
      h: "Anlamsal bozukluklar",
      body: "1. **Gereksiz sözcük kullanımı:** Aynı anlam iki kez verilir: “Yaklaşık iki yüz **kadar** kişi geldi.” (yaklaşık = kadar), “Parayı **geri** iade etti.”, “**Karşılıklı** diyalog kurmalıyız.”\n2. **Anlamca çelişen sözcükler:** Kesinlik ve olasılık bir arada kullanılır: “Toplantı **kesinlikle** yarın yapılabilir.”, “**Belki** yarın **mutlaka** gelirim.”\n3. **Sözcüğün yanlış anlamda kullanılması:** “Kazanın **sonucu** sürücünün dikkatsizliğiydi.” (doğrusu: nedeni), “Son dakika golüyle yenilmeyi **başardık**.” (başarmak olumlu sonuçlar için kullanılır)\n4. **Sözcüğün yanlış yerde kullanılması:** Sözcük ilgili olduğu ögeden uzaklaşınca anlam kayar: “**Taze** bir kutu süt aldım.” → “Bir kutu taze süt aldım.”\n5. **Mantık ve sıralama hatası:** “Hava çok sıcak olduğu için kalın giyindik.”, “Bu karar değil ülkeyi, mahalleyi bile etkiler.” (doğrusu: değil mahalleyi, ülkeyi bile)"
    },
    {
      h: "Yapısal bozukluklar I: öge ve ek eksikliği",
      body: "Bağlaçla ya da virgülle birleşen cümlelerde ortak kullanılan öge **her yüklemle ayrı ayrı uyumlu** olmalıdır. Uyum yoksa eksik öge ya da ek yazılmalıdır.\n\n- **Özne eksikliği:** “Fiyatlar çok yükselmiş, bu yüzden pazardan eli boş döndü.” → “…bu yüzden annem pazardan eli boş döndü.”\n- **Nesne eksikliği:** “Sabah kahvaltısına önem verir ve hiç atlamaz.” → “…ve onu hiç atlamaz.” (“Kahvaltısına” yönelme ekli; “atlamak” belirtili nesne ister.)\n- **Dolaylı tümleç eksikliği:** “Ailesini çok seviyor ve sık sık yardım ediyor.” → “…ve onlara sık sık yardım ediyor.”\n- **Yüklem eksikliği:** “Ödevlerin bir kısmını yaptım, bir kısmını ise henüz.” → “…henüz yapmadım.”\n- **Ek eksikliği:** “Annesine ve babası çok düşkündü.” → “Annesine ve babasına…”\n- **Ek yanlışlığı:** “Bu ülkeye ve insanlarını çok seviyorum.” → “Bu ülkeyi ve insanlarını…” (“Sevmek” fiili belirtme hâli ister.)"
    },
    {
      h: "Yapısal bozukluklar II: tamlama, çatı, uyum",
      body: "- **Tamlama yanlışlığı:** Ortak kullanılan tamlanan her tamlayanla uyumlu olmalıdır. “Bu proje öğrencilerin ve okul başarısını artıracak.” → “öğrencilerin başarısını ve okul başarısını”. Belirtili tamlayan (öğrencilerin) ile belirtisiz tamlama (okul başarısı) aynı tamlananı paylaşamaz.\n- **Çatı uyuşmazlığı:** Ortak özneli cümlelerde edilgen ve etken yüklemler karışır: “Sorunlar ayrıntılı biçimde incelenmeli ve çözüm üretmeli.” → “…çözüm üretilmeli.”\n- **Özne-yüklem uyumsuzluğu (kişi):** “Ben ve kardeşim yarın tiyatroya gidecekler.” → “gideceğiz”. Birinci kişi başka kişilerle birlikte özne olursa yüklem birinci çoğul kişiyle çekimlenir.\n- **Özne-yüklem uyumsuzluğu (sayı):** Topluluk adları ve insan dışı çoğul özneler genellikle tekil yüklemle kullanılır: “Halk meydanda toplandı.”, “Yapraklar sarardı.” Tekil bir özneye, saygı anlatımı dışında, çoğul yüklem getirilmez.\n- **Bağlaç yanlışlığı:** “Ne…ne” bağlacıyla olumsuz yüklem kullanılmaz: “Ne aradı ne sormadı.” → “Ne aradı ne sordu.”"
    },
    {
      h: "Çözüm stratejisi ve bağlam",
      body: "1. Yüklemleri bul; bağlaçla birleşen cümlelerde ortak ögeyi **her yükleme ayrı ayrı** bağlayarak oku.\n2. Aynı anlamı veren iki sözcük ya da kesinlik ile olasılığı birlikte bildiren sözcükler var mı, bak.\n3. Şüphelendiğin sözcüğün yerine bir eş anlamlısını koy; anlam düzeliyorsa yanlış sözcük seçimi vardır.\n4. Neden-sonuç ve sıralama ilişkilerini mantık süzgecinden geçir.\n\n> Bağlam: Bir dilekçede, bir başvuru e-postasında ya da bir haber metninde yapılan anlatım bozukluğu, yazanın güvenilirliğini zedeler. Bozuk bir cümleyi yalnızca bulmakla kalma; doğru biçimini yazmayı alışkanlık hâline getir. TYT'de genellikle numaralanmış cümlelerden ya da bir metinden bozuk olanı bulman istenir."
    }
  ],
  keyPoints: [
    "Anlamsal bozukluklar: gereksiz sözcük, çelişen sözcükler, yanlış anlamda sözcük, sözcüğün yanlış yeri, mantık hatası.",
    "Yapısal bozukluklar: öge eksikliği, ek eksikliği ya da yanlışlığı, tamlama yanlışlığı, çatı uyuşmazlığı, özne-yüklem uyumsuzluğu.",
    "Ortak kullanılan öge her yüklemle ayrı ayrı uyumlu olmalıdır.",
    "“Yaklaşık … kadar”, “geri iade”, “karşılıklı diyalog” gereksiz sözcük örnekleridir.",
    "Kesinlik bildiren sözcük (kesinlikle, mutlaka) olasılık bildiren yapıyla (-abilir, belki) birlikte kullanılmaz.",
    "Birinci kişi başka kişilerle birlikte özne olursa yüklem birinci çoğul kişiyle çekimlenir: “Ben ve kardeşim gideceğiz.”",
    "Ortak özneli cümlelerde çatı uyumlu olmalıdır: “incelenmeli ve üretilmeli”.",
    "“Ne…ne” bağlaçlı cümlede yüklem olumlu olmalıdır."
  ],
  pitfalls: [
    "Uzun ya da devrik cümleyi bozuk sanmak; bozukluk adıyla gösterilebilmelidir.",
    "Ortak ögeyi yalnızca ilk yüklemle kontrol edip ikinci yüklemi atlamak.",
    "Pekiştirme için kullanılan ikilemeleri gereksiz sözcük saymak: “Hızlı hızlı yürüdü.” bozuk değildir.",
    "Tamlama yanlışlığını gözden kaçırmak: “öğrencilerin ve okul başarısı” bozuktur.",
    "Dil bilgisi açısından kusursuz görünen ama mantık hatası içeren cümleyi doğru kabul etmek."
  ],
  examples: [
    {
      q: "“Bu tür sorunlar ayrıntılı biçimde incelenmeli ve kalıcı çözümler üretmeli.” cümlesindeki anlatım bozukluğunu bulup düzeltiniz.",
      a: "1. Yüklemler: **incelenmeli** ve **üretmeli**.\n2. Ortak özne “bu tür sorunlar”dır. “Sorunlar incelenmeli” doğrudur; ama “sorunlar çözüm üretmeli” anlamsızdır.\n3. Birinci yüklem edilgen, ikinci yüklem etkendir → **çatı uyuşmazlığı**.\n\nDoğrusu: “Bu tür sorunlar ayrıntılı biçimde incelenmeli ve kalıcı çözümler **üretilmeli**.”"
    },
    {
      q: "“Eski fotoğraflara çok değer verir ve özenle bir kutuda saklar.” cümlesindeki anlatım bozukluğunu bulup düzeltiniz.",
      a: "1. Ortak öge “eski fotoğraflara”dır ve yönelme hâli eki almıştır.\n2. “Fotoğraflara değer verir” doğrudur; ama “fotoğraflara saklar” denmez. “Saklamak” fiili belirtili nesne ister.\n3. İkinci yüklemin nesnesi eksiktir → **nesne eksikliği**.\n\nDoğrusu: “Eski fotoğraflara çok değer verir ve **onları** özenle bir kutuda saklar.”"
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki cümlelerin hangisinde gereksiz sözcük kullanımından kaynaklanan bir anlatım bozukluğu vardır?",
      choices: [
        "Konferansa yaklaşık iki yüz kadar kişi katıldı.",
        "Bu konuyu önümüzdeki toplantıda yeniden ele alacağız.",
        "Sınavdan sonra arkadaşlarıyla sinemaya gitti.",
        "Kütüphaneden aldığı kitapları zamanında teslim etti.",
        "Bu yıl bahçedeki ağaçlar erken çiçek açtı."
      ],
      answer: 0,
      why: "“Yaklaşık” ve “kadar” aynı anlamı (tahminî miktar) verir; biri atılmalıdır: “Konferansa yaklaşık iki yüz kişi katıldı.”"
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde özne-yüklem uyumsuzluğu vardır?",
      choices: [
        "Öğrenciler bahçede bayrak törenine hazırlanıyordu.",
        "Halk, sabahın erken saatlerinde meydanda toplandı.",
        "Ben ve kardeşim hafta sonu dedemi ziyaret edecekler.",
        "Sen ve ben bu projeyi birlikte tamamlayacağız.",
        "Yapraklar sonbaharın gelmesiyle sarardı."
      ],
      answer: 2,
      why: "“Ben ve kardeşim” öznesi birinci çoğul kişiyi (biz) karşılar; yüklem “ziyaret edeceğiz” olmalıdır. Diğer cümlelerde kişi ve sayı uyumu doğrudur."
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde çatı uyuşmazlığından kaynaklanan bir anlatım bozukluğu vardır?",
      choices: [
        "Okulun bahçesi temizlendi ve yeni fidanlar dikildi.",
        "Mektuplar özenle yazıldı ve postaya verildi.",
        "Rapor hazırlandı ve müdüre sunuldu.",
        "Yollar onarıldı, kaldırımlar yenilendi.",
        "Toplantıda öneriler dinlendi ve bazı kararlar aldı."
      ],
      answer: 4,
      why: "Birinci yüklem (dinlendi) edilgen, ikinci yüklem (aldı) etkendir. Kararları alan belirtilmediği için ikinci yüklem de edilgen olmalıdır: “…ve bazı kararlar alındı.”"
    },
    {
      q: "Bir öğrencinin okul müdürüne gönderdiği e-postadan:\n\n(I) Okulumuzun kütüphanesi öğrenciler tarafından çok seviliyor. (II) Ancak kütüphanede masa sayısı yetersiz ve sınav dönemlerinde yer bulamıyor. (III) Bu konuda sizden destek bekliyoruz. (IV) Kütüphaneye yeni masa ve sandalye alınırsa daha verimli çalışabiliriz. (V) İlginiz için şimdiden teşekkür ederiz.\n\nBu metinde numaralanmış cümlelerin hangisinde anlatım bozukluğu vardır?",
      choices: ["I", "II", "III", "IV", "V"],
      answer: 1,
      why: "II. cümlede “yetersiz” yükleminin öznesi “masa sayısı”dır; ama bu özne “yer bulamıyor” yüklemine uymaz. İkinci yargının öznesi eksiktir: “…ve öğrenciler sınav dönemlerinde yer bulamıyor.”"
    },
    {
      q: "Aşağıdaki cümlelerin hangisinde tamlama yanlışlığından kaynaklanan bir anlatım bozukluğu vardır?",
      choices: [
        "Türk ve dünya edebiyatından seçkin örnekler okuduk.",
        "Kentin tarihî ve doğal güzellikleri turistlerin ilgisini çekiyor.",
        "Yazarın ilk romanı geçen ay yayımlandı.",
        "Bu kampanya, çocukların ve toplum sağlığını korumayı amaçlıyor.",
        "Annemin ve babamın düşünceleri birbirine çok benziyor."
      ],
      answer: 3,
      why: "“Çocukların” belirtili tamlayandır ve “sağlığı” biçiminde bir tamlanan ister; “toplum sağlığı” ise belirtisiz tamlamadır. İkisi aynı tamlananı paylaşamaz. Doğrusu: “çocukların sağlığını ve toplum sağlığını korumayı”."
    },
    {
      q: "Okul gazetesinin editörü, bir öğrencinin yazdığı haberdeki cümlelerden birini “anlamca çelişen sözcükler” gerekçesiyle düzeltmiştir.\n\nEditörün düzelttiği cümle aşağıdakilerden hangisidir?",
      choices: [
        "Hava yağmurlu olduğu için tören spor salonunda yapıldı.",
        "Kardeşim belki bu akşam bize uğrar.",
        "Yeni kütüphane kesinlikle önümüzdeki ay açılabilir.",
        "Bu kitabı mutlaka okumalısın.",
        "Sınav sonuçları muhtemelen gelecek hafta açıklanır."
      ],
      answer: 2,
      why: "“Kesinlikle” sözcüğü kesinlik, “-abilir” eki ise olasılık bildirir; ikisi bir arada kullanılamaz. Doğrusu: “Yeni kütüphane büyük olasılıkla önümüzdeki ay açılacak.” ya da “…kesinlikle önümüzdeki ay açılacak.”"
    }
  ],
  video: [
    {
      type: "intro",
      title: "Anlatım Bozuklukları",
      subtitle: "Hatayı bul, adını koy, düzelt",
      say: "Merhaba! Bu derste cümlelerdeki anlatım bozukluklarını tanımayı ve düzeltmeyi öğreneceğiz. Bozuklukları anlamsal ve yapısal olarak iki grupta toplayacak, TYT'de en sık çıkan türleri örneklerle göreceğiz."
    },
    {
      type: "compare",
      title: "İki büyük grup",
      left: { label: "Anlamsal", items: ["Gereksiz sözcük", "Çelişen sözcükler", "Yanlış anlamda sözcük", "Sözcüğün yanlış yeri", "Mantık hatası"] },
      right: { label: "Yapısal", items: ["Öge eksikliği", "Ek eksikliği ya da yanlışlığı", "Tamlama yanlışlığı", "Çatı uyuşmazlığı", "Özne-yüklem uyumsuzluğu"] },
      say: "Anlamsal bozukluklar sözcük seçimiyle, sözcük sırasıyla ve cümlenin mantığıyla ilgilidir. Yapısal bozukluklar ise dil bilgisiyle ilgilidir: eksik öge, yanlış ek, bozuk tamlama, çatı ve uyum sorunları. Soruyu çözerken önce hatanın hangi grupta olduğunu düşün."
    },
    {
      type: "bullets",
      title: "Anlamsal bozukluk örnekleri",
      items: ["Yaklaşık iki yüz kadar kişi → gereksiz", "Kesinlikle yapılabilir → çelişki", "Kazanın sonucu dikkatsizlikti → nedeni", "Taze bir kutu süt → bir kutu taze süt"],
      say: "Yaklaşık ile kadar aynı anlamı verdiği için biri gereksizdir. Kesinlikle sözcüğü ile olasılık bildiren yapılabilir birbiriyle çelişir. Kazanın sonucu derken aslında nedeni kastedilmiştir. Taze sözcüğü de kutuyu değil sütü nitelemelidir."
    },
    {
      type: "bullets",
      title: "Yapısal bozukluk örnekleri",
      items: ["Eşyalara değer verir ve saklar → onları", "Ben ve kardeşim gidecekler → gideceğiz", "Öğrencilerin ve okul başarısı → tamlama", "İncelenmeli ve üretmeli → üretilmeli"],
      say: "Ortak kullanılan öge her yükleme uymalıdır. Eşyalara değer verir diyebiliriz ama eşyalara saklar diyemeyiz; nesne eksiktir. Ben ve kardeşim öznesi biz demektir. Edilgen ve etken yüklemler aynı özneyle karışınca da çatı uyuşmazlığı oluşur."
    },
    {
      type: "example",
      title: "Çatı uyuşmazlığı",
      q: "Bu tür sorunlar ayrıntılı biçimde incelenmeli ve kalıcı çözümler üretmeli.",
      a: "incelenmeli (edilgen) + üretmeli (etken) → üretilmeli",
      say: "Bu cümlede ortak özne sorunlardır. Sorunlar incelenmeli diyebiliriz ama sorunlar çözüm üretmeli diyemeyiz. Birinci yüklem edilgen, ikincisi etken olduğu için çatı uyuşmazlığı vardır. Doğrusu, çözümler üretilmeli olacaktır."
    },
    {
      type: "steps",
      title: "Çözüm stratejisi",
      items: ["Yüklemleri bul", "Ortak ögeyi her yükleme bağla", "Aynı anlamı veren sözcük var mı?", "Kesinlik ve olasılık çatışıyor mu?", "Mantık ve sıralamayı kontrol et", "Doğru biçimini yaz"],
      say: "Önce yüklemleri bul ve ortak ögeyi her yükleme ayrı ayrı bağlayarak oku. Sonra gereksiz ya da çelişen sözcük var mı diye bak. Neden ve sonuç ilişkisini kontrol et. Son olarak cümlenin doğru biçimini kendin yaz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Ortak öge her yükleme uymalı", "Yaklaşık ile kadar birlikte kullanılmaz", "Kesinlikle ile -abilir çelişir", "Ben ve sen → biz", "Ne…ne ile yüklem olumlu olur"],
      say: "Özetleyelim: Ortak öge her yükleme uymalıdır. Aynı anlamı veren sözcükleri birlikte kullanma, kesinlik ile olasılığı karıştırma. Ben ve sen öznesi biz demektir. Ne ne bağlacıyla yüklem olumlu kalır. Şimdi mini testle kendini dene!"
    }
  ]
});
