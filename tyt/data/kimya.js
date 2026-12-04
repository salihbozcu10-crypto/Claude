/*
 * Kimya — TYT konu anlatımları (Türkiye Yüzyılı Maarif Modeli ile uyumlu düzen).
 * Ünite sırası öğrenme sırasını izler; Maarif tema bilgisi yalnızca doğrulanabildiği kadar yazılmıştır.
 */
TYT.unit({
  subject: "kimya",
  id: "kim-u1",
  order: 100,
  title: "Kimya Hayattır",
  grade: 9,
  maarif: "Kimya 9. sınıf, 1. tema: Etkileşim (Kimya Hayattır bölümü)"
});

TYT.topic({
  unit: "kim-u1",
  id: "kim-kimya-bilimi",
  title: "Kimya Bilimi ve Laboratuvar Güvenliği",
  minutes: 35,
  level: 1,
  freq: 2,
  summary: "Simyadan modern kimyaya geçişi, kimyanın alt dallarını ve kimyacıların çalışma alanlarını, laboratuvar güvenlik kurallarını, uyarı işaretlerini ve temel element–bileşik sembollerini öğreneceksin.",
  goals: [
    "Simya ile kimyayı yöntem ve amaç bakımından karşılaştırır.",
    "Kimyanın alt dallarını çalışma konularıyla ilişkilendirir.",
    "Laboratuvardaki tehlike işaretlerini yorumlayarak güvenli davranışı seçer.",
    "Yaygın elementlerin sembollerini ve bileşiklerin formüllerini doğru yazar."
  ],
  sections: [
    {
      h: "Simyadan kimyaya",
      body: "Kimya, **maddenin yapısını, özelliklerini, birbirine dönüşümünü ve bu dönüşümlerdeki enerji değişimlerini** inceleyen bilimdir.\n\nKimyanın kökü **simyaya** dayanır. Simyacılar değersiz metalleri altına dönüştürmeyi ve ölümsüzlük iksirini bulmayı amaçladı. Çalışmaları deneme yanılmaya dayanıyordu; sistemli bilgi birikimi ve teori yoktu. Bu yüzden simya bir bilim değildir. Yine de simyacılar damıtma, süzme, kristallendirme ve buharlaştırma gibi teknikleri geliştirdi; barut, cam, boya ve seramik üretimine katkı sağladı.\n\n- **Cabir bin Hayyan:** Damıtma ve kristallendirme yöntemlerini geliştirdiği, altını çözen **kral suyunu** (derişik HCl ile HNO₃ karışımı) bulduğu kabul edilir.\n- **Ebubekir er-Razi:** Maddeleri sınıflandırması ve alkol elde etmesiyle anılır.\n- **Robert Boyle:** Elementi daha basit maddelere ayrılamayan saf madde olarak tanımladı; deneye dayalı yöntemi savunarak simyayı kimyaya dönüştürdü.\n- **Antoine Lavoisier:** Kütlenin korunumunu ve yanmada oksijenin rolünü açıkladı; **modern kimyanın babası** sayılır."
    },
    {
      h: "Kimyanın alt dalları ve meslekler",
      body: "| Alt dal | İnceleme konusu |\n| --- | --- |\n| Analitik kimya | Bir maddede ne olduğu (nitel) ve ne kadar olduğu (nicel) |\n| Organik kimya | Karbon bileşikleri: ilaç, boya, plastik, yakıt |\n| Anorganik kimya | Metaller, mineraller ve organik olmayan bileşikler |\n| Fizikokimya | Tepkimelerdeki enerji, hız ve denge |\n| Biyokimya | Canlılardaki kimyasal olaylar: sindirim, enzimler |\n| Polimer kimyası | Plastik, kauçuk, lif gibi büyük moleküller |\n| Endüstriyel kimya | Kimyasal ürünlerin büyük ölçekte üretimi |\n\nKimya bilgisiyle çalışan meslekler arasında **kimyager** (analiz ve araştırma), **kimya mühendisi** (üretim süreçlerini tasarlar), **eczacı**, **metalurji ve malzeme mühendisi**, **gıda mühendisi** ve **kimya öğretmeni** sayılabilir. Adli analizler ile su ve hava kalitesi ölçümleri de kimyacıların işidir."
    },
    {
      h: "Laboratuvar güvenliği",
      body: "Laboratuvarda temel kural, **her kimyasalı tehlikeli kabul etmektir**.\n\n- Koruyucu gözlük, önlük ve gerekirse eldiven kullan; uzun saçı topla.\n- Yiyip içme; kimyasalları tatma. Koklaman gerekirse elinle yelpazeleyerek kokla.\n- Pipeti ağızla çekme, puar kullan.\n- Asit seyreltirken **asidi suya** azar azar ekle; suyu asidin üzerine dökme. Derişik asit suyla karışırken çok ısı açığa çıkar ve sıçrayabilir.\n- Isıtılan deney tüpünün ağzını kendine ya da başkasına çevirme.\n- Etiketsiz şişeyi kullanma. Artan kimyasalı stok şişesine geri koyma, lavaboya dökme; atık kabına at."
    },
    {
      h: "Uyarı işaretleri",
      body: "Kimyasal ambalajlarında uluslararası **GHS** piktogramları kullanılır: beyaz zemin üzerinde, **kırmızı çerçeveli eşkenar dörtgen** içinde siyah bir simge.\n\n| Simge | Anlamı |\n| --- | --- |\n| Alev | Yanıcı (etil alkol, aseton) |\n| Daire üzerinde alev | Oksitleyici, yanmayı hızlandırır |\n| Patlayan bomba | Patlayıcı |\n| Gaz tüpü | Basınç altında gaz |\n| Tüplerden ele ve yüzeye damlayan sıvı | Aşındırıcı (derişik asit ve bazlar) |\n| Kuru kafa ve kemikler | Akut zehirli |\n| Ünlem işareti | Tahriş edici, zararlı |\n| Gövdesinde yıldız olan insan silueti | Ciddi sağlık tehlikesi |\n| Ölü balık ve ağaç | Çevre için tehlikeli |\n\n> Dikkat: Alev, maddenin kendisinin yandığını; daire üzerinde alev ise başka maddelerin yanmasını kolaylaştırdığını gösterir."
    },
    {
      h: "Element ve bileşik sembolleri",
      body: "Element, **tek tür atomdan** oluşan saf maddedir ve sembolle gösterilir. İlk harf büyük, varsa ikinci harf küçük yazılır: **Co** kobalt elementidir, **CO** ise karbon monoksit bileşiğidir.\n\nBazı semboller Latince adlardan gelir: Na (sodyum), K (potasyum), Fe (demir), Cu (bakır), Ag (gümüş), Au (altın), Hg (cıva), Pb (kurşun), Sn (kalay).\n\nBileşik, farklı elementlerin belirli oranlarda kimyasal olarak birleşmesiyle oluşur ve formülle gösterilir. Alt simge atom sayısını verir: H₂O'da 2 hidrojen, 1 oksijen atomu vardır.\n\n| Formül | Yaygın ad |\n| --- | --- |\n| NaCl | Yemek tuzu |\n| HCl (suda) | Tuz ruhu |\n| H₂SO₄ | Zaç yağı (sülfürik asit) |\n| HNO₃ | Kezzap (nitrik asit) |\n| NaOH | Sud kostik |\n| CaO | Sönmemiş kireç |\n| NaHCO₃ | Yemek sodası |\n| CaCO₃ | Kireç taşı, mermer |\n\n> Dikkat: H₂, O₂, N₂ ve O₃ birer **element molekülüdür**; molekül olmaları onları bileşik yapmaz."
    }
  ],
  keyPoints: [
    "Simya deneme yanılmaya dayanır ve bilim değildir; kimya deney, ölçüm ve teoriye dayanır.",
    "Boyle elementi tanımladı ve deneysel yöntemi savundu; Lavoisier modern kimyanın babasıdır.",
    "Analitik kimya nitel ve nicel analiz yapar; biyokimya canlılardaki kimyasal olayları inceler.",
    "Asit seyreltilirken asit suya eklenir; su asidin üzerine dökülmez.",
    "GHS piktogramları kırmızı çerçeveli eşkenar dörtgen içindedir.",
    "Sembolde ilk harf büyük, ikinci harf küçük yazılır: Co elementtir, CO bileşiktir.",
    "Na, K, Fe, Cu, Ag, Au, Hg, Pb ve Sn sembolleri Latince adlardan gelir."
  ],
  pitfalls: [
    "Simyacıların bütün çalışmalarını değersiz saymak: Damıtma ve kristallendirme gibi teknikler onlardan kalmıştır.",
    "Yanıcı (alev) ile oksitleyici (daire üzerinde alev) piktogramlarını karıştırmak.",
    "Co ile CO'yu aynı sanmak; harf büyüklüğü anlamı değiştirir.",
    "H₂ ve O₂ gibi iki atomlu molekülleri bileşik sanmak; bunlar element molekülleridir."
  ],
  examples: [
    {
      q: "Bir öğrenci derişik sülfürik asidi seyreltmek istiyor. Hangi sırayla çalışmalı ve neden?",
      a: "1. Koruyucu gözlük, önlük ve eldiveni tak.\n2. Behere önce suyu koy.\n3. Asidi azar azar, karıştırarak suya ekle.\n\nDerişik sülfürik asit suyla karışırken çok fazla ısı açığa çıkar. Su asidin üzerine dökülürse az miktardaki su anında ısınıp kaynayabilir ve asit sıçrar. Asit suya eklendiğinde ise açığa çıkan ısıyı büyük miktardaki su soğurur."
    },
    {
      q: "Bir tüpün etiketinde \"daire üzerinde alev\" ve \"gaz tüpü\" piktogramları var. Bu tüpteki madde için ne söylenebilir?",
      a: "Daire üzerinde alev **oksitleyici** demektir: Madde kendisi yanmasa da başka maddelerin yanmasını hızlandırır. Gaz tüpü simgesi, maddenin **basınç altında** saklandığını gösterir.\n\nBu iki işaret birlikte oksijen tüplerinde bulunur. Bu yüzden oksijen tüpünün yakınında yağ, açık alev ve kıvılcım bulundurulmaz."
    }
  ],
  quiz: [
    {
      q: "Aşağıdakilerden hangisi simyanın bir bilim olarak kabul edilmemesinin temel nedenidir?",
      choices: [
        "Simyacıların metallerle çalışması",
        "Çalışmaların sistemli bilgi ve teoriye değil, deneme yanılmaya dayanması",
        "Simyacıların laboratuvar araçları kullanması",
        "Simyacıların altınla ilgilenmesi",
        "Simyacıların damıtma yöntemini kullanması"
      ],
      answer: 1,
      why: "Bilim; gözlem, deney, ölçüm ve bunları açıklayan teorilerle ilerler. Simyacılar amaçlarına deneme yanılmayla ulaşmaya çalıştı ve bilgilerini sistemli bir teoriye dayandırmadı. Metallerle çalışmak ya da damıtma yapmak bilim olmamanın nedeni değildir."
    },
    {
      q: "Bir öğrencinin laboratuvardaki davranışları şunlardır:\n\nI. Isıttığı deney tüpünün ağzını kimsenin bulunmadığı bir yöne çeviriyor.\nII. Kullanmadığı çözeltiyi stok şişesine geri boşaltıyor.\nIII. Derişik asidi seyreltirken suyu asidin üzerine döküyor.\nIV. Bir gazın kokusunu elini yelpaze gibi sallayarak algılıyor.\n\nBu davranışlardan hangileri laboratuvar güvenlik kurallarına uygundur?",
      choices: ["Yalnız I", "Yalnız IV", "I ve II", "I ve IV", "II ve III"],
      answer: 3,
      why: "I ve IV doğrudur. Artan çözelti stok şişesini kirletebileceği için geri konmaz (II yanlış). Asit seyreltilirken asit suya eklenir; su asidin üzerine dökülürse ısınıp sıçrayabilir (III yanlış)."
    },
    {
      q: "Bir temizlik ürününün etiketinde, iki deney tüpünden bir ele ve bir metal yüzeye damlayan sıvı simgesi bulunuyor. Bu simge ürünle ilgili hangi uyarıyı yapar?",
      choices: [
        "Ciltte yanığa ve metallerde aşınmaya yol açabilir.",
        "Kolayca alev alır.",
        "Başka maddelerin yanmasını hızlandırır.",
        "Basınç altında saklanır.",
        "Su canlıları için zehirlidir."
      ],
      answer: 0,
      why: "Bu simge aşındırıcı (korozif) maddeleri gösterir. Derişik asit ve bazlar deriyi yakabilir, metalleri aşındırabilir. Kolay alev alma alev simgesiyle, yanmayı hızlandırma daire üzerinde alev simgesiyle gösterilir."
    },
    {
      q: "Aşağıdaki formül–ad eşleştirmelerinden hangisi **yanlıştır**?",
      choices: ["NaCl – yemek tuzu", "CaCO₃ – kireç taşı", "NaOH – sud kostik", "HNO₃ – kezzap", "CO – kobalt"],
      answer: 4,
      why: "CO, karbon ve oksijenden oluşan karbon monoksit bileşiğidir. Kobalt elementinin sembolü Co'dur; ikinci harf küçük yazılır."
    },
    {
      q: "Bir araştırmacı, sindirim sırasında enzimlerin besinleri nasıl parçaladığını ve bu sırada hangi ara ürünlerin oluştuğunu inceliyor. Bu çalışma, kimyanın en çok hangi alt dalıyla ilgilidir?",
      choices: ["Analitik kimya", "Anorganik kimya", "Biyokimya", "Endüstriyel kimya", "Polimer kimyası"],
      answer: 2,
      why: "Canlılardaki kimyasal olayları biyokimya inceler. Analitik kimya bir maddenin bileşimini belirler; endüstriyel kimya ise büyük ölçekli üretimle ilgilenir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Kimya Bilimi",
      subtitle: "Simyadan laboratuvara",
      say: "Merhaba! Bu derste kimyanın simyadan nasıl bir bilime dönüştüğünü, alt dallarını ve laboratuvarda nasıl güvende kalacağını öğreneceğiz. En sık kullanılan element ve bileşik sembollerini de tanıyacağız."
    },
    {
      type: "compare",
      title: "Simya mı, kimya mı?",
      left: { label: "Simya", items: ["Amaç: altın ve ölümsüzlük iksiri", "Deneme yanılma", "Teori ve sistem yok"] },
      right: { label: "Kimya", items: ["Amaç: maddeyi anlamak", "Deney, gözlem, ölçüm", "Kanunlar ve teoriler"] },
      say: "Simyacılar değersiz metalleri altına çevirmek ve ölümsüzlük iksirini bulmak istedi. Bunu deneme yanılmayla yaptıkları için simya bilim sayılmaz. Kimya ise deney, ölçüm ve teorilerle ilerler. Yine de damıtma ve kristallendirme gibi teknikleri simyacılara borçluyuz."
    },
    {
      type: "timeline",
      title: "Kimyaya giden yol",
      items: [
        { t: "8. yüzyıl", d: "Cabir bin Hayyan: damıtma, kristallendirme" },
        { t: "9.–10. yüzyıl", d: "Er-Razi: maddeleri sınıflandırma" },
        { t: "1661", d: "Boyle: element tanımı, deneysel yöntem" },
        { t: "18. yüzyıl sonu", d: "Lavoisier: kütlenin korunumu" }
      ],
      say: "Sekizinci yüzyılda Cabir bin Hayyan damıtma ve kristallendirme gibi yöntemler geliştirdi. Ardından Er-Razi maddeleri sınıflandırdı. Bin altı yüz altmış bir yılında Robert Boyle elementi tanımladı ve deneyi merkeze koydu. On sekizinci yüzyılın sonunda Lavoisier kütlenin korunumunu göstererek modern kimyanın kapısını açtı."
    },
    {
      type: "bullets",
      title: "Kimyanın alt dalları",
      items: ["Analitik: ne var, ne kadar var?", "Organik: karbon bileşikleri", "Anorganik: metaller, mineraller", "Biyokimya: canlılardaki tepkimeler", "Fizikokimya: enerji ve hız"],
      say: "Kimya pek çok alt dala ayrılır. Analitik kimya bir maddede ne olduğunu ve ne kadar olduğunu bulur. Organik kimya karbon bileşikleriyle, biyokimya canlılardaki tepkimelerle ilgilenir. Fizikokimya ise tepkimelerdeki enerji ve hız gibi konuları inceler."
    },
    {
      type: "steps",
      title: "Laboratuvarda güvenlik",
      items: ["Gözlük, önlük, eldiven tak", "Kimyasalı tatma, yelpazeleyerek kokla", "Asidi suya ekle, tersini yapma", "Tüpün ağzını kimseye çevirme", "Artanı atık kabına at"],
      say: "Laboratuvara girince önce gözlüğünü ve önlüğünü tak. Hiçbir kimyasalı tatma, koklaman gerekirse elinle yelpazele. Asit seyreltirken her zaman asidi suya ekle. Isıttığın tüpün ağzını kimseye çevirme ve artan maddeyi atık kabına at."
    },
    {
      type: "bullets",
      title: "Uyarı işaretleri",
      items: ["Alev: yanıcı", "Daire üzerinde alev: oksitleyici", "Damlayan sıvı: aşındırıcı", "Kuru kafa: zehirli", "Ölü balık ve ağaç: çevreye zararlı"],
      say: "Kimyasal ambalajlarında kırmızı çerçeveli eşkenar dörtgen işaretler görürsün. Alev yanıcı, daire üzerindeki alev ise yanmayı hızlandıran oksitleyici madde demektir. Ele damlayan sıvı aşındırıcıyı, kuru kafa zehirli maddeyi gösterir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Simya bilim değildir; kimya deneye dayanır", "Lavoisier: modern kimyanın babası", "Asit suya eklenir", "Co element, CO bileşik"],
      say: "Özetleyelim: Simya deneme yanılmaya dayanırken kimya deneye ve teoriye dayanır. Laboratuvarda asit her zaman suya eklenir. Sembollerde harf büyüklüğüne dikkat et; kobalt ile karbon monoksiti karıştırma. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "kimya",
  id: "kim-u2",
  order: 101,
  title: "Atomdan Periyodik Tabloya",
  grade: 9,
  maarif: "Kimya 9. sınıf, 1. tema: Etkileşim (Atomdan Periyodik Tabloya bölümü)"
});

TYT.topic({
  unit: "kim-u2",
  id: "kim-atom-modelleri",
  title: "Atom ve Atom Modelleri",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Dalton'dan modern atom modeline kadar atom fikrinin nasıl geliştiğini, atomun temel taneciklerini, izotop, izoton ve izobar kavramlarını ve iyonların nasıl oluştuğunu öğreneceksin.",
  goals: [
    "Atom modellerini dayandıkları deneyler ve eksiklikleri bakımından karşılaştırır.",
    "Bir taneciğin proton, nötron ve elektron sayılarını hesaplar.",
    "İzotop, izoton, izobar ve izoelektronik tanecikleri ayırt eder.",
    "Bilimsel bilginin yeni kanıtlarla değişebileceğini atom modelleri üzerinden yorumlar."
  ],
  sections: [
    {
      h: "Dalton ve Thomson modelleri",
      body: "Atom fikri Antik Yunan'da Demokritos'un \"bölünemez\" anlamındaki **atomos** kavramına dayanır; ancak bu deneye değil, felsefi düşünceye dayanıyordu.\n\n**Dalton (1803–1808):** Maddeler bölünemeyen, içi dolu küre şeklindeki atomlardan oluşur. Bir elementin bütün atomları özdeştir; farklı elementlerin atomları farklıdır. Atomlar belirli tam sayı oranlarında birleşerek bileşikleri oluşturur ve tepkimelerde yok olmaz, yoktan var olmaz. Model, kütlenin korunumu ve sabit oranlar kanunlarını açıkladı. **Yanlışları:** Atom bölünebilir (proton, nötron, elektron) ve izotoplar nedeniyle aynı elementin atomlarının kütleleri farklı olabilir.\n\n**Thomson (1897):** Katot ışınları deneyiyle **elektronu** keşfetti. Atomu, pozitif yüklü bir küre içine elektronların gömüldüğü **üzümlü kek** gibi düşündü. Bu modelde çekirdek yoktur."
    },
    {
      h: "Rutherford ve Bohr modelleri",
      body: "**Rutherford (1911)** çok ince bir altın levhaya alfa tanecikleri gönderdi:\n\n| Gözlem | Sonuç |\n| --- | --- |\n| Taneciklerin çoğu sapmadan geçti. | Atomun büyük kısmı boşluktur. |\n| Bir kısmı saptı. | Atomda pozitif yüklü bir merkez vardır. |\n| Çok azı geri döndü. | Pozitif yük ve kütlenin neredeyse tamamı küçük bir hacimde, **çekirdekte** toplanmıştır. |\n\nElektronlar çekirdeğin çevresinde dolanır. Model, dönen elektronun neden enerji kaybedip çekirdeğe düşmediğini açıklayamadı.\n\n**Bohr (1913)** hidrojenin çizgi spektrumundan yola çıktı: Elektronlar çekirdekten belirli uzaklıktaki **enerji düzeylerinde** (katmanlarda) bulunur ve bu düzeylerde enerji kaybetmez. Elektron enerji alınca üst düzeye çıkar (uyarılır); alt düzeye dönerken aradaki enerji farkını **ışık** olarak yayar. Bu yüzden her element kendine özgü bir çizgi spektrumu verir. Model yalnızca **tek elektronlu** tanecikleri (H, He⁺, Li²⁺) başarıyla açıklar."
    },
    {
      h: "Modern atom modeli",
      body: "Modern atom modeli de Broglie, Heisenberg ve Schrödinger gibi bilim insanlarının çalışmalarına dayanır. Elektron hem tanecik hem dalga özelliği gösterir; **konumu ve hızı aynı anda kesin olarak belirlenemez** (belirsizlik ilkesi). Bu yüzden elektronun belirli bir yörüngesi yoktur; yalnızca bulunma olasılığının yüksek olduğu bölgelerden söz edilir. Bu bölgelere **orbital** denir; s, p, d ve f türleri vardır.\n\n> Dikkat: \"Yörünge\" Bohr modelinin, \"orbital\" modern modelin kavramıdır. Her model bir öncekinin eksiğini gidermiştir; bilimsel bilgi yeni kanıtlarla değişebilir."
    },
    {
      h: "Atomun tanecikleri",
      body: "| Tanecik | Yük | Kütle | Yeri |\n| --- | --- | --- | --- |\n| Proton (p) | +1 | Yaklaşık 1 akb | Çekirdek |\n| Nötron (n) | 0 | Yaklaşık 1 akb | Çekirdek |\n| Elektron (e) | −1 | Protonun yaklaşık 1836'da biri | Çekirdeğin çevresi |\n\n- **Atom numarası** = proton sayısı. Elementin kimliğidir; proton sayısı değişirse element değişir.\n- **Kütle numarası** = proton sayısı + nötron sayısı.\n- Nötr atomda elektron sayısı proton sayısına eşittir.\n\nYüksüz olduğu için en geç bulunan tanecik nötrondur; 1932'de Chadwick keşfetmiştir.\n\nGösterimde kütle numarası sol üste, atom numarası sol alta yazılır: ²³₁₁Na atomunda 11 proton, 11 elektron ve 23 − 11 = 12 nötron vardır."
    },
    {
      h: "İyonlar; izotop, izoton, izobar",
      body: "Atom elektron vererek **katyon** (+), elektron alarak **anyon** (−) oluşturur. İyon oluşurken yalnızca **elektron sayısı** değişir; proton sayısı ve kütle numarası aynı kalır.\n\n`İyon yükü = proton sayısı − elektron sayısı`\n\nÖrneğin ⁵⁶₂₆Fe³⁺ iyonunda 26 proton, 56 − 26 = 30 nötron ve 26 − 3 = 23 elektron vardır.\n\n| Kavram | Aynı olan | Örnek |\n| --- | --- | --- |\n| İzotop | Proton sayısı | ¹H, ²H, ³H; ¹²C ve ¹⁴C |\n| İzoton | Nötron sayısı | ¹³₆C ve ¹⁴₇N (7 nötron) |\n| İzobar | Kütle numarası | ¹⁴₆C ve ¹⁴₇N |\n| İzoelektronik | Elektron sayısı | ₈O²⁻, ₉F⁻, ₁₀Ne, ₁₁Na⁺ |\n\nNötr izotop atomların **kimyasal özellikleri aynı**, kütleye bağlı fiziksel özellikleri (yoğunluk, erime noktası) farklıdır. Arkeolojide yaş tayininde kullanılan karbon-14, karbon-12'nin bir izotopudur."
    }
  ],
  keyPoints: [
    "Dalton: bölünemeyen, içi dolu küre; atom altı tanecikler ve izotoplar modeli çürüttü.",
    "Thomson elektronu keşfetti: üzümlü kek modeli, çekirdek yok.",
    "Rutherford alfa saçılması deneyiyle çekirdeği buldu; atomun büyük kısmı boşluktur.",
    "Bohr: enerji düzeyleri ve çizgi spektrumu; yalnızca tek elektronlu taneciklerde geçerli.",
    "Modern model: Elektronun yeri kesin değildir; orbitallerde bulunma olasılığından söz edilir.",
    "Atom numarası = p; kütle numarası = p + n; iyon yükü = p − e.",
    "İzotop: aynı p; izoton: aynı n; izobar: aynı kütle numarası; izoelektronik: aynı e."
  ],
  pitfalls: [
    "İyon oluşurken proton sayısının ya da kütle numarasının değiştiğini sanmak; yalnızca elektron sayısı değişir.",
    "Katyonda elektron sayısını bulurken yükü eklemek: X³⁺ için e = p − 3'tür.",
    "İzotopların fiziksel özelliklerinin de aynı olduğunu düşünmek; kütleye bağlı özellikler farklıdır.",
    "Bohr modelini çok elektronlu atomlara uygulamak.",
    "Orbital ile yörüngeyi eş anlamlı sanmak."
  ],
  examples: [
    {
      q: "³²₁₆S²⁻ iyonu için proton, nötron ve elektron sayılarını bul. Bu iyon hangi soy gazla izoelektroniktir? (₁₈Ar)",
      a: "Proton sayısı atom numarasıdır: p = 16.\n\nNötron sayısı: n = 32 − 16 = 16.\n\nYük −2 olduğuna göre atom 2 elektron almıştır: e = 16 + 2 = 18.\n\n18 elektronu olan nötr atom argondur (₁₈Ar); bu iyon argonla izoelektroniktir."
    },
    {
      q: "³⁵₁₇Cl ve ³⁷₁₇Cl atomlarını proton, nötron, elektron sayısı ve kimyasal özellik bakımından karşılaştır.",
      a: "İkisinde de 17 proton vardır; nötr oldukları için elektron sayıları da 17'dir.\n\nNötron sayıları: 35 − 17 = 18 ve 37 − 17 = 20.\n\nProton sayıları aynı, nötron sayıları farklı olduğu için bu atomlar **izotoptur**. Elektron sayıları aynı olduğundan kimyasal özellikleri aynıdır; kütleleri farklı olduğundan yoğunluk gibi fiziksel özellikleri farklıdır."
    }
  ],
  quiz: [
    {
      q: "Rutherford deneyinde, ince altın levhaya gönderilen alfa taneciklerinin çok küçük bir kısmı geldiği yöne geri dönmüştür. Bu gözlemden hangi sonuç çıkarılır?",
      choices: [
        "Atomun büyük kısmı boşluktur.",
        "Elektronlar belirli enerji düzeylerinde bulunur.",
        "Pozitif yük ve kütlenin neredeyse tamamı çok küçük bir hacimde toplanmıştır.",
        "Atomlar bölünemez, içi dolu kürelerdir.",
        "Elektronun yükü negatiftir."
      ],
      answer: 2,
      why: "Geri dönme, alfa taneciklerinin çok yoğun ve pozitif yüklü küçük bir bölgeye, yani çekirdeğe çarptığını gösterir. \"Atomun büyük kısmı boşluktur\" sonucu ise taneciklerin çoğunun sapmadan geçmesinden çıkarılır."
    },
    {
      q: "⁵⁶₂₆Fe³⁺ iyonunun elektron sayısı kaçtır?",
      choices: ["23", "26", "29", "30", "53"],
      answer: 0,
      why: "Proton sayısı 26'dır. +3 yük, atomun 3 elektron verdiğini gösterir: e = 26 − 3 = 23. 29 bulan, yükü eklemiştir; 30 ise nötron sayısıdır."
    },
    {
      q: "Doğadaki klor atomlarının yaklaşık %76'sı ³⁵Cl, %24'ü ³⁷Cl izotopudur. Bu bilgi, Dalton atom modelinin hangi varsayımıyla çelişir?",
      choices: [
        "Maddeler atomlardan oluşur.",
        "Atomlar tepkimelerde yoktan var edilemez.",
        "Atomlar belirli tam sayı oranlarında birleşir.",
        "Farklı elementlerin atomları farklıdır.",
        "Bir elementin bütün atomları her bakımdan özdeştir."
      ],
      answer: 4,
      why: "İzotoplar, aynı elementin kütleleri farklı atomlarıdır. Bu durum, Dalton modelindeki \"bir elementin bütün atomları özdeştir\" varsayımını çürütür."
    },
    {
      q: "Aşağıdaki tanecik çiftlerinden hangisi birbirinin izotonudur?",
      choices: ["¹²₆C ve ¹⁴₆C", "¹³₆C ve ¹⁴₇N", "¹⁴₆C ve ¹⁴₇N", "₁₁Na⁺ ve ₁₀Ne", "¹⁶₈O ve ¹⁸₈O"],
      answer: 1,
      why: "¹³₆C'de 13 − 6 = 7, ¹⁴₇N'de 14 − 7 = 7 nötron vardır; nötron sayıları eşit olduğu için izotondurlar. ¹⁴C ile ¹⁴N izobar, Na⁺ ile Ne izoelektronik, diğer çiftler izotoptur."
    },
    {
      q: "Bir öğrenci, içinde hidrojen gazı bulunan bir lambadan gelen ışığı prizmadan geçirdiğinde sürekli bir renk kuşağı yerine yalnızca birkaç parlak renkli çizgi görüyor. Bu gözlemi açıklayan ilk model ve açıklaması aşağıdakilerden hangisidir?",
      choices: [
        "Thomson modeli: Elektronlar pozitif küre içine gömülüdür.",
        "Rutherford modeli: Atomun merkezinde çekirdek vardır.",
        "Dalton modeli: Atomlar içi dolu kürelerdir.",
        "Bohr modeli: Elektron, enerji düzeyleri arasında geçerken belirli enerjide ışık yayar.",
        "Modern model: Elektronun konumu kesin olarak bilinemez."
      ],
      answer: 3,
      why: "Bohr'a göre elektron yalnızca belirli enerji düzeylerinde bulunabilir. Üst düzeyden alt düzeye inerken iki düzey arasındaki enerji farkı kadar ışık yayar; bu yüzden yalnızca belirli renkler (çizgiler) görülür."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Atom ve Atom Modelleri",
      subtitle: "Bilim kendini nasıl düzeltir?",
      say: "Merhaba! Bu derste atom fikrinin Dalton'dan modern modele kadar nasıl değiştiğini göreceğiz. Ardından proton, nötron ve elektron sayılarını hesaplamayı ve izotop gibi kavramları öğreneceğiz."
    },
    {
      type: "timeline",
      title: "Atom modelleri",
      items: [
        { t: "1803", d: "Dalton: içi dolu küre" },
        { t: "1897", d: "Thomson: elektron, üzümlü kek" },
        { t: "1911", d: "Rutherford: çekirdek" },
        { t: "1913", d: "Bohr: enerji düzeyleri" },
        { t: "1920'ler", d: "Modern model: orbitaller" }
      ],
      say: "Dalton atomu bölünemeyen, içi dolu bir küre olarak düşündü. Thomson elektronu keşfedip üzümlü kek modelini önerdi. Rutherford çekirdeği buldu, Bohr elektronları enerji düzeylerine yerleştirdi. Bugün kullandığımız modern modelde ise elektronlar orbital denen olasılık bölgelerinde bulunur."
    },
    {
      type: "bullets",
      title: "Rutherford deneyi",
      items: ["Çoğu tanecik sapmadan geçti: atom çoğunlukla boşluk", "Bir kısmı saptı: pozitif bir merkez var", "Çok azı geri döndü: küçük ve yoğun çekirdek"],
      say: "Rutherford ince bir altın levhaya alfa tanecikleri gönderdi. Taneciklerin çoğu hiç sapmadan geçti; demek ki atomun büyük kısmı boşluk. Çok azının geri dönmesi ise pozitif yükün ve kütlenin küçücük bir çekirdekte toplandığını gösterdi."
    },
    {
      type: "compare",
      title: "Bohr ve modern model",
      left: { label: "Bohr", items: ["Belirli yörüngeler", "Çizgi spektrumunu açıklar", "Yalnızca tek elektronlu tanecik"] },
      right: { label: "Modern model", items: ["Orbital: olasılık bölgesi", "Elektronun yeri kesin değil", "Tüm atomlar için geçerli"] },
      say: "Bohr modelinde elektronlar belirli enerji düzeylerinde döner ve düzeyler arasında geçerken ışık yayar. Ama bu model yalnızca hidrojen gibi tek elektronlu taneciklerde işe yarar. Modern modelde elektronun yeri kesin değildir; yalnızca bulunma olasılığının yüksek olduğu orbitallerden söz ederiz."
    },
    {
      type: "formula",
      title: "Temel bağıntılar",
      formula: "Kütle no. = p + n    İyon yükü = p − e",
      note: "Atom numarası = proton sayısı",
      say: "Kütle numarası, proton ve nötron sayılarının toplamıdır. İyon yükünü bulmak için proton sayısından elektron sayısını çıkarırız. Atom numarası ise proton sayısıdır ve elementin kimliğini belirler."
    },
    {
      type: "example",
      title: "Demir iyonu",
      q: "⁵⁶₂₆Fe³⁺ iyonunda p, n ve e sayısı kaçtır?",
      a: "p = 26, n = 56 − 26 = 30, e = 26 − 3 = 23",
      say: "Demirin atom numarası yirmi altı, yani yirmi altı protonu var. Elli altıdan yirmi altıyı çıkarınca otuz nötron buluruz. Artı üç yüklü olduğu için üç elektron vermiştir; geriye yirmi üç elektron kalır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["İzotop: aynı proton sayısı", "İzoton: aynı nötron sayısı", "İzobar: aynı kütle numarası", "İyonlaşmada yalnızca elektron değişir"],
      say: "Özetleyelim: İzotoplarda proton, izotonlarda nötron, izobarlarda kütle numarası aynıdır. İyon oluşurken yalnızca elektron sayısı değişir. Atom modelleri de bilimin yeni kanıtlarla kendini nasıl düzelttiğini gösterir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "kim-u2",
  id: "kim-periyodik-sistem",
  title: "Periyodik Sistem ve Periyodik Özellikler",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Periyodik tablonun nasıl düzenlendiğini, elektron diziliminden periyot ve grup bulmayı, metal, ametal, yarı metal ve soy gaz özelliklerini; atom yarıçapı, iyonlaşma enerjisi ve elektronegatiflik eğilimlerini öğreneceksin.",
  goals: [
    "Elektron diziliminden bir elementin periyot ve grubunu belirler.",
    "Metal, ametal, yarı metal ve soy gazları özelliklerine göre sınıflandırır.",
    "Atom yarıçapı, iyonlaşma enerjisi ve elektronegatifliğin periyodik değişimini yorumlar.",
    "Ardışık iyonlaşma enerjisi verilerinden değerlik elektron sayısını çıkarır."
  ],
  sections: [
    {
      h: "Periyodik tablonun düzeni",
      body: "Mendeleyev 1869'da elementleri **artan atom kütlelerine** göre sıraladı, benzer özellikteki elementleri alt alta getirdi ve henüz bulunmamış elementler için boşluk bırakıp özelliklerini tahmin etti. Moseley ise sıralamanın asıl ölçütünün **atom numarası** olduğunu gösterdi. Modern periyodik tabloda elementler **artan atom numarasına** göre dizilir.\n\n- Yatay sıralara **periyot** denir; 7 periyot vardır.\n- Düşey sütunlara **grup** denir; 18 grup vardır. 1, 2 ve 13–18. gruplar **A grupları**, 3–12. gruplar **B grupları** (geçiş metalleri) olarak da adlandırılır.\n- Aynı gruptaki elementlerin değerlik elektron sayıları ve kimyasal özellikleri benzerdir.\n\nÖzel grup adları: 1A **alkali metaller** (hidrojen hariç), 2A **toprak alkali metaller**, 7A **halojenler**, 8A **soy gazlar**."
    },
    {
      h: "Elektron dizilimi ve elementin yeri",
      body: "İlk 20 element için elektronlar katmanlara 2, 8, 8, 2 kuralıyla yerleştirilir: Birinci katman en fazla 2, ikinci katman en fazla 8 elektron alır.\n\n- **Periyot numarası = elektron bulunan katman sayısı**\n- **A grubu numarası = son katmandaki (değerlik) elektron sayısı**\n\n| Element | Dizilim | Periyot | Grup |\n| --- | --- | --- | --- |\n| ₁₁Na | 2, 8, 1 | 3 | 1A |\n| ₁₇Cl | 2, 8, 7 | 3 | 7A |\n| ₂₀Ca | 2, 8, 8, 2 | 4 | 2A |\n| ₂He | 2 | 1 | 8A |\n\n> Dikkat: Helyumun son katmanında 2 elektron vardır ama kararlı olduğu için 2A'da değil, **8A**'da yer alır. Hidrojen 1A'dadır ama **ametaldir**.\n\nGrup numaraları iki sistemle yazılır: 1A = 1, 2A = 2, 3A = 13 … 8A = 18. Atomlar soy gaz dizilimine ulaşmak için elektron alır ya da verir: 1A, 2A ve 3A metalleri sırasıyla +1, +2, +3; 5A, 6A ve 7A ametalleri genellikle −3, −2, −1 yüklü iyon oluşturur."
    },
    {
      h: "Metaller, ametaller, yarı metaller, soy gazlar",
      body: "| Özellik | Metal | Ametal |\n| --- | --- | --- |\n| Görünüş | Parlak | Mat |\n| İşlenebilirlik | Tel ve levha hâline gelir | Katıları kırılgandır |\n| İletkenlik | Isıyı ve elektriği iyi iletir | İletmez (grafit hariç) |\n| Oda koşullarında hâli | Katı (cıva sıvı) | Katı, sıvı (brom) ya da gaz |\n| İyon | Elektron verir, katyon olur | Elektron alır, anyon olur |\n| Kendi aralarında | Bileşik değil, alaşım oluşturur | Kovalent bileşik oluşturur |\n\n**Yarı metaller** (B, Si, Ge, As, Sb, Te) görünüşte metale, kimyasal davranışta ametale benzer. Yarı iletkendirler; silisyum ve germanyum bilgisayar çiplerinde ve güneş panellerinde kullanılır.\n\n**Soy gazlar** (He, Ne, Ar, Kr, Xe, Rn) oda koşullarında tek atomlu gazlardır. Değerlik katmanları dolu olduğu için tepkimeye girme eğilimleri çok düşüktür; ancak ksenon ve kripton bazı bileşikler oluşturabilir."
    },
    {
      h: "Periyodik özellikler",
      body: "| Özellik | Periyotta soldan sağa | Grupta yukarıdan aşağı |\n| --- | --- | --- |\n| Atom yarıçapı | Genel olarak azalır | Artar |\n| İyonlaşma enerjisi | Genel olarak artar | Azalır |\n| Elektronegatiflik | Artar | Azalır |\n| Metalik özellik | Azalır | Artar |\n\n**Atom yarıçapı:** Grupta aşağı inildikçe katman sayısı arttığı için yarıçap büyür. Periyotta katman sayısı aynı kalırken proton sayısı arttığından çekirdek elektronları daha güçlü çeker ve yarıçap küçülür. Katyonun yarıçapı nötr atomundan küçük, anyonunki büyüktür. İzoelektronik taneciklerde proton sayısı büyük olanın yarıçapı küçüktür.\n\n**İyonlaşma enerjisi (İE):** Gaz hâlindeki bir atomdan en zayıf tutulan elektronu koparmak için gereken enerjidir. Ardışık değerler artar: İE₁ < İE₂ < İE₃. Değerlik elektronları bitince iç katmandan elektron koparılacağı için **büyük bir sıçrama** görülür; sıçramadan önceki elektron sayısı A grubunu verir. **İstisna:** Aynı periyotta 2A, 3A'dan; 5A, 6A'dan daha büyük İE'ye sahiptir. 2. periyotta sıra: Li < B < Be < C < O < N < F < Ne.\n\n**Elektronegatiflik:** Bir atomun bağdaki elektronları çekme yeteneğidir. En elektronegatif element **flordur**."
    },
    {
      h: "TYT'de nasıl sorulur?",
      body: "Sorular genellikle bir veri tablosuyla gelir: ardışık iyonlaşma enerjileri, atom yarıçapları ya da elementlerin fiziksel özellikleri. Önce veriden elementin grubuna veya elektron dizilimine ulaş, sonra eğilimleri uygula. İstisnaları (helyumun yeri, hidrojenin ametal olması, 2A–3A ve 5A–6A iyonlaşma enerjileri) seçeneklerde mutlaka kontrol et."
    }
  ],
  keyPoints: [
    "Modern tablo artan atom numarasına göre düzenlenir: 7 periyot, 18 grup.",
    "Periyot = katman sayısı; A grubu = değerlik elektron sayısı (helyum 8A'dadır).",
    "1A alkali metal (hidrojen hariç), 2A toprak alkali metal, 7A halojen, 8A soy gaz.",
    "Yarı metaller: B, Si, Ge, As, Sb, Te; yarı iletkendir.",
    "Atom yarıçapı ve metalik özellik grupta aşağı, periyotta sola doğru artar.",
    "İyonlaşma enerjisi ve elektronegatiflik periyotta sağa doğru artar, grupta aşağı doğru azalır.",
    "İstisna: İyonlaşma enerjisinde 2A > 3A ve 5A > 6A.",
    "Ardışık iyonlaşma enerjilerinde büyük sıçramadan önceki elektron sayısı A grubunu verir.",
    "En elektronegatif element flordur; izoelektronik taneciklerde proton sayısı büyükse yarıçap küçüktür."
  ],
  pitfalls: [
    "Helyumu, son katmanında 2 elektron var diye 2A grubuna koymak.",
    "Hidrojeni 1A grubunda olduğu için metal sanmak.",
    "Periyotta iyonlaşma enerjisinin düzenli arttığını sanıp 2A–3A ve 5A–6A istisnalarını unutmak.",
    "Katyonun yarıçapının nötr atomundan büyük olduğunu düşünmek.",
    "Grafitin ametal olduğu hâlde elektriği ilettiğini unutmak."
  ],
  examples: [
    {
      q: "X elementinin ardışık iyonlaşma enerjileri (kJ/mol) şöyledir: İE₁ = 738, İE₂ = 1451, İE₃ = 7733, İE₄ = 10.543. X 3. periyotta olduğuna göre hangi elementtir?",
      a: "Ardışık değerler arasındaki en büyük sıçrama İE₂'den İE₃'e geçerken görülür (1451 → 7733). Demek ki ilk iki elektron koptuktan sonra iç katmana ulaşılmıştır; X'in 2 değerlik elektronu vardır ve **2A grubundadır**.\n\n3. periyottaki 2A elementinin dizilimi 2, 8, 2'dir: ₁₂Mg, yani **magnezyum**."
    },
    {
      q: "₉F, ₁₁Na ve ₁₇Cl elementlerini atom yarıçapı ve elektronegatiflik bakımından sırala.",
      a: "Dizilimler: F 2, 7 (2. periyot, 7A); Na 2, 8, 1 (3. periyot, 1A); Cl 2, 8, 7 (3. periyot, 7A).\n\nSodyum ve klor aynı periyottadır; soldaki sodyumun yarıçapı büyüktür. Flor ve klor aynı gruptadır; aşağıdaki klorun yarıçapı büyüktür.\n\n`Yarıçap: Na > Cl > F`\n\nElektronegatiflik ters yönde artar:\n\n`Elektronegatiflik: F > Cl > Na`"
    }
  ],
  quiz: [
    {
      q: "₁₆S elementinin periyodik tablodaki yeri aşağıdakilerden hangisidir?",
      choices: ["2. periyot, 6A grubu", "3. periyot, 4A grubu", "2. periyot, 8A grubu", "3. periyot, 6A grubu", "4. periyot, 6A grubu"],
      answer: 3,
      why: "Elektron dizilimi 2, 8, 6'dır. Üç katman olduğu için 3. periyotta, son katmanda 6 elektron olduğu için 6A (16.) grubundadır."
    },
    {
      q: "Y elementinin ardışık iyonlaşma enerjileri (kJ/mol) tabloda verilmiştir.\n\n| İE₁ | İE₂ | İE₃ | İE₄ |\n| --- | --- | --- | --- |\n| 578 | 1817 | 2745 | 11.577 |\n\nBuna göre Y elementi için aşağıdakilerden hangisi doğrudur?",
      choices: [
        "1A grubundadır.",
        "3A grubundadır ve bileşiklerinde +3 yüklü iyon oluşturur.",
        "2A grubundadır.",
        "Bir ametaldir.",
        "Bir soy gazdır."
      ],
      answer: 1,
      why: "En büyük sıçrama İE₃'ten İE₄'e geçerken görülür; Y'nin 3 değerlik elektronu vardır. 3A grubundaki bu metal 3 elektron vererek +3 yüklü iyon oluşturur (alüminyum)."
    },
    {
      q: "₈O²⁻, ₉F⁻, ₁₁Na⁺ ve ₁₂Mg²⁺ iyonlarının yarıçapları için aşağıdaki sıralamalardan hangisi doğrudur?",
      choices: ["O²⁻ > F⁻ > Na⁺ > Mg²⁺", "Mg²⁺ > Na⁺ > F⁻ > O²⁻", "F⁻ > O²⁻ > Mg²⁺ > Na⁺", "Na⁺ > Mg²⁺ > O²⁻ > F⁻", "Dördünün yarıçapı eşittir."],
      answer: 0,
      why: "Dört iyonda da 10 elektron vardır (izoelektronik). Proton sayısı arttıkça çekirdek aynı sayıdaki elektronu daha güçlü çeker ve yarıçap küçülür: 8 < 9 < 11 < 12 proton."
    },
    {
      q: "Bir öğrenci oda koşullarında katı olan X ve Y elementlerini inceliyor:\n\n- X: Parlak, çekiçle dövülünce levha hâline geliyor, elektrik devresindeki lambayı yakıyor.\n- Y: Sarı renkli ve mat, çekiçle vurulunca toz hâline geliyor, lambayı yakmıyor.\n\nX ve Y aşağıdakilerden hangisi olabilir?",
      choices: ["X: kükürt, Y: bakır", "X: silisyum, Y: brom", "X: bakır, Y: kükürt", "X: cıva, Y: iyot", "X: grafit, Y: alüminyum"],
      answer: 2,
      why: "X metal özellikleri (parlaklık, işlenebilirlik, iletkenlik) gösterir: bakır. Y sarı, mat, kırılgan ve yalıtkan bir ametaldir: kükürt. Cıva ve brom oda koşullarında sıvıdır; grafit iletken olsa da dövülerek levha hâline getirilemez."
    },
    {
      q: "Periyodik özelliklerle ilgili aşağıdaki ifadelerden hangisi **yanlıştır**?",
      choices: [
        "Aynı grupta aşağı inildikçe atom yarıçapı artar.",
        "Flor, elektronegatifliği en yüksek elementtir.",
        "₄Be'nin birinci iyonlaşma enerjisi ₅B'ninkinden büyüktür.",
        "Bir atomun ikinci iyonlaşma enerjisi birincisinden büyüktür.",
        "Aynı periyotta soldan sağa gidildikçe metalik özellik artar."
      ],
      answer: 4,
      why: "Periyotta soldan sağa metalik özellik azalır, ametalik özellik artar. Berilyum (2A) ile bor (3A) arasındaki durum bilinen bir istisnadır: Berilyumun iyonlaşma enerjisi daha büyüktür."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Periyodik Sistem",
      subtitle: "Elementlerin adresi",
      say: "Merhaba! Bu derste periyodik tabloyu bir harita gibi okumayı öğreneceğiz. Elektron diziliminden bir elementin adresini bulacak, sonra atom yarıçapı, iyonlaşma enerjisi ve elektronegatifliğin nasıl değiştiğini göreceğiz."
    },
    {
      type: "bullets",
      title: "Tablonun düzeni",
      items: ["Artan atom numarasına göre dizilir", "7 periyot (yatay), 18 grup (düşey)", "1A alkali, 2A toprak alkali metaller", "7A halojenler, 8A soy gazlar"],
      say: "Modern periyodik tabloda elementler artan atom numarasına göre dizilir. Yatay sıralara periyot, düşey sütunlara grup deriz. Yedi periyot ve on sekiz grup vardır. Aynı gruptaki elementlerin kimyasal özellikleri birbirine benzer."
    },
    {
      type: "steps",
      title: "Adres bulma",
      items: ["Elektronları 2, 8, 8, 2 diye diz", "Katman sayısı = periyot", "Son katmandaki elektron = A grubu", "Helyum istisna: 8A grubu"],
      say: "Önce elektronları katmanlara iki, sekiz, sekiz, iki diye yerleştir. Kaç katman kullandıysan element o periyottadır. Son katmandaki elektron sayısı da A grubunu verir. Yalnız helyumu unutma; iki elektronu olduğu hâlde soy gazlarla birlikte sekiz A grubundadır."
    },
    {
      type: "compare",
      title: "Metal ve ametal",
      left: { label: "Metal", items: ["Parlak, işlenebilir", "Isıyı ve elektriği iletir", "Elektron verir"] },
      right: { label: "Ametal", items: ["Mat, kırılgan", "İletmez (grafit hariç)", "Elektron alır"] },
      say: "Metaller parlaktır, tel ve levha hâline gelir, ısıyı ve elektriği iyi iletir. Ametaller ise mattır ve katıları kırılgandır. Metaller elektron vererek, ametaller elektron alarak iyon oluşturur. Silisyum gibi yarı metaller ise ikisinin arasında yer alır."
    },
    {
      type: "bullets",
      title: "Periyodik eğilimler",
      items: ["Yarıçap: aşağı ve sola doğru artar", "İyonlaşma enerjisi: yukarı ve sağa doğru artar", "Elektronegatiflik: en büyük flor", "İstisna: 2A > 3A, 5A > 6A"],
      say: "Atom yarıçapı grupta aşağı indikçe artar, periyotta sağa gittikçe azalır. İyonlaşma enerjisi ve elektronegatiflik ise bunun tersine değişir. En elektronegatif element flordur. İyonlaşma enerjisinde iki A ile üç A, beş A ile altı A arasındaki istisnayı mutlaka hatırla."
    },
    {
      type: "example",
      title: "İyonlaşma tablosu",
      q: "İE₁ = 738, İE₂ = 1451, İE₃ = 7733 kJ/mol. Element hangi grupta?",
      a: "İE₂ → İE₃ arasında büyük sıçrama var: 2 değerlik elektronu, 2A grubu",
      say: "İkinci ve üçüncü iyonlaşma enerjileri arasında büyük bir sıçrama var. Bu, ilk iki elektron koptuktan sonra iç katmana ulaşıldığını gösterir. Demek ki atomun iki değerlik elektronu vardır ve element iki A grubundadır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Periyot = katman, A grubu = değerlik elektronu", "Yarıçap aşağı ve sola, İE yukarı ve sağa artar", "Ardışık İE'deki sıçrama grubu verir", "Hidrojen ametal, helyum 8A"],
      say: "Özetleyelim: Katman sayısı periyodu, değerlik elektronu A grubunu verir. Yarıçap aşağı ve sola doğru, iyonlaşma enerjisi yukarı ve sağa doğru artar. Ardışık iyonlaşma enerjilerindeki büyük sıçrama da grubu ele verir. Şimdi mini testte kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "kimya",
  id: "kim-u3",
  order: 102,
  title: "Etkileşimler ve Maddenin Hâlleri",
  grade: 9,
  maarif: "Kimya 9. sınıf, 2. tema: Çeşitlilik"
});

TYT.topic({
  unit: "kim-u3",
  id: "kim-kimyasal-etkilesimler",
  title: "Kimyasal Türler Arası Etkileşimler",
  minutes: 55,
  level: 3,
  freq: 3,
  summary: "İyonik, kovalent ve metalik bağları; hidrojen bağı ve van der Waals etkileşimlerini; bu etkileşimlerin maddelerin özelliklerini nasıl belirlediğini ve fiziksel–kimyasal değişim ayrımını öğreneceksin.",
  goals: [
    "İyonik, kovalent ve metalik bağları oluşum biçimlerine göre karşılaştırır.",
    "Bağ ve molekül polarlığını elektronegatiflik ve molekül şekli üzerinden yorumlar.",
    "Zayıf etkileşimlerin kaynama noktası ve hâl gibi özelliklere etkisini açıklar.",
    "Bir değişimin fiziksel mi kimyasal mı olduğunu kanıtlara dayanarak ayırt eder."
  ],
  sections: [
    {
      h: "Güçlü ve zayıf etkileşimler",
      body: "Atom, molekül ve iyonlara **kimyasal türler** denir. Türler arasındaki etkileşimler ikiye ayrılır:\n\n- **Güçlü etkileşimler (kimyasal bağlar):** iyonik, kovalent ve metalik bağ. Enerjileri genellikle 40 kJ/mol'den büyüktür.\n- **Zayıf etkileşimler:** hidrojen bağı ve van der Waals etkileşimleri (dipol–dipol, London kuvvetleri, iyon–dipol). Enerjileri genellikle 40 kJ/mol'den küçüktür.\n\nAtomlar bağ yaparak genellikle soy gaz dizilimine ulaşır: son katmanda 8 elektron (**oktet**), hidrojen ve lityum gibi küçük atomlarda 2 elektron (**dublet**)."
    },
    {
      h: "İyonik bağ",
      body: "Metal atomu elektron verip katyon, ametal atomu elektron alıp anyon olur. Zıt yüklü iyonlar arasındaki **elektrostatik çekime** iyonik bağ denir.\n\n`Na → Na⁺ + e⁻     Cl + e⁻ → Cl⁻`\n\nFormül yazılırken toplam yük sıfır olmalıdır: Mg²⁺ ve Cl⁻ → MgCl₂; Al³⁺ ve O²⁻ → Al₂O₃.\n\nİyonik bileşikler oda koşullarında **kristal katıdır**; erime noktaları yüksektir ve kırılgandırlar. **Katı hâlde elektrik iletmezler**; eritildiklerinde ya da suda çözündüklerinde iyonlar serbest kaldığı için iletirler. Bu bileşikler molekül değil, iyonlardan oluşan örgülerdir.\n\n> Dikkat: NH₄Cl gibi amonyum tuzlarında metal yoktur ama NH₄⁺ ile Cl⁻ iyonları arasında iyonik bağ vardır."
    },
    {
      h: "Kovalent bağ: polar ve apolar",
      body: "Ametal atomları elektronlarını **ortaklaşa kullanarak** kovalent bağ oluşturur.\n\n- **Apolar kovalent bağ:** Aynı ametal atomları arasında oluşur; elektronlar eşit paylaşılır: H₂, O₂, N₂, Cl₂.\n- **Polar kovalent bağ:** Farklı ametal atomları arasında oluşur. Ortak elektronlar elektronegatifliği büyük atoma daha yakındır; bu atom kısmi negatif (δ⁻), diğeri kısmi pozitif (δ⁺) yüklenir: HCl, H₂O, NH₃.\n\nBağlar tekli (H–H), ikili (O=O) ya da üçlü (N≡N) olabilir.\n\n**Molekülün polarlığı** bağ polarlığından farklıdır. CO₂ polar bağlar içerir ama doğrusal ve simetrik olduğu için bağ polarlıkları birbirini dengeler; molekül **apolardır**. CH₄ de apolardır. H₂O ise açısal (kırık doğru) yapıda olduğundan **polardır**.\n\nKovalent bileşiklerin çoğu moleküler yapıdadır ve erime–kaynama noktaları düşüktür. Elmas, grafit ve kuvars (SiO₂) ise atomların ağ şeklinde bağlandığı **kovalent kristallerdir**; erime noktaları çok yüksektir."
    },
    {
      h: "Metalik bağ",
      body: "Metal atomları değerlik elektronlarını ortak bir \"elektron denizine\" bırakır. Pozitif metal iyonları ile aralarında serbestçe dolaşan elektronlar arasındaki çekime **metalik bağ** denir. Serbest elektronlar, metallerin elektrik ve ısı iletkenliğini, parlaklığını ve tel–levha hâline gelebilmesini açıklar. Değerlik elektron sayısı arttıkça metalik bağ güçlenir; bu yüzden erime noktası Na < Mg < Al sırasıyla artar."
    },
    {
      h: "Zayıf etkileşimler",
      body: "- **Dipol–dipol:** Polar moleküller arasında oluşur (HCl–HCl).\n- **London kuvvetleri:** Bütün moleküller arasında vardır; apolar moleküller arasındaki tek etkileşimdir. Molekül büyüdükçe, yani elektron sayısı arttıkça güçlenir. Bu yüzden oda koşullarında F₂ ve Cl₂ gaz, Br₂ sıvı, I₂ katıdır.\n- **İyon–dipol:** Bir iyon ile polar molekül arasında oluşur; yemek tuzu suda çözünürken görülür.\n- **Hidrojen bağı:** Flor, oksijen ya da azota bağlı hidrojen ile komşu moleküldeki flor, oksijen ya da azot atomu arasında oluşur. Nötr moleküller arasındaki etkileşimlerin en güçlüsüdür (H₂O, NH₃, HF, alkoller).\n\nHidrojen bağı sayesinde suyun kaynama noktası (100 °C), benzer yapıdaki hidrojen sülfürünkinden (H₂S, yaklaşık −60 °C) çok yüksektir. Buzun düzenli ve boşluklu yapısı da hidrojen bağlarından kaynaklanır; bu yüzden buz suda yüzer."
    },
    {
      h: "Fiziksel ve kimyasal değişim",
      body: "**Fiziksel değişimde** maddenin kimliği değişmez: hâl değişimleri, şekerin suda çözünmesi, camın kırılması.\n\n**Kimyasal değişimde** bağlar kopar, yeni bağlar oluşur ve **yeni madde** meydana gelir: yanma, paslanma, çürüme, mayalanma, fotosentez. Gaz çıkışı, renk değişimi, çökelek oluşumu ve ısı ya da ışık açığa çıkması kimyasal değişimin kanıtları olabilir.\n\n> Dikkat: Yemek tuzu (NaCl) eritilirken ya da suda çözünürken iyonik bağlar kopar ama yeni madde oluşmadığı için bu bir **fiziksel değişimdir**. Bağ kopması tek başına kimyasal değişim için yeterli değildir."
    }
  ],
  keyPoints: [
    "İyonik bağ: metal + ametal, elektron alışverişi; katıyken iletmez, eriyik ve sulu çözeltide iletir.",
    "Kovalent bağ: ametal + ametal, elektron ortaklaşması; aynı atomlar apolar, farklı atomlar polar bağ yapar.",
    "CO₂ ve CH₄ polar bağ içerir ama apolar moleküldür; H₂O ve NH₃ polar moleküldür.",
    "Metalik bağ: metal katyonları ile serbest elektronlar arasındaki çekim; iletkenliği açıklar.",
    "London kuvvetleri bütün moleküllerde vardır ve molekül büyüdükçe artar.",
    "Hidrojen bağı için hidrojen F, O ya da N atomuna bağlı olmalıdır.",
    "Kimyasal değişimde yeni madde oluşur; tuzun suda çözünmesi bağ kopsa da fizikseldir."
  ],
  pitfalls: [
    "Polar bağ içeren her molekülü polar sanmak; simetrik moleküller (CO₂, CH₄) apolardır.",
    "Metal içermeyen her bileşiği kovalent sanmak; NH₄Cl iyoniktir.",
    "Her bağ kopmasını kimyasal değişim saymak.",
    "Hidrojen içeren her molekülde hidrojen bağı olduğunu düşünmek; CH₄'te hidrojen karbona bağlıdır.",
    "İyonik bileşiklerin katı hâlde de elektrik ilettiğini sanmak."
  ],
  examples: [
    {
      q: "Alüminyum (₁₃Al) ile oksijenin (₈O) oluşturduğu bileşiğin formülünü bul ve bağ türünü belirt.",
      a: "Alüminyum: 2, 8, 3 → 3 elektron verir, Al³⁺ olur.\n\nOksijen: 2, 6 → 2 elektron alır, O²⁻ olur.\n\nToplam yük sıfır olmalıdır: 2 tane Al³⁺ (+6) ile 3 tane O²⁻ (−6) birleşir.\n\n`Al₂O₃`\n\nMetal ile ametal arasında elektron alışverişi olduğu için bağ **iyoniktir**."
    },
    {
      q: "CH₄ (−161 °C), NH₃ (−33 °C) ve H₂O (100 °C) moleküllerinin kaynama noktaları neden bu kadar farklıdır?",
      a: "CH₄ apolar bir moleküldür; molekülleri arasında yalnızca zayıf London kuvvetleri vardır. Bu yüzden kaynama noktası çok düşüktür.\n\nNH₃ ve H₂O moleküllerinde hidrojen azota ve oksijene bağlıdır; moleküller arasında **hidrojen bağı** oluşur.\n\nSu molekülü iki hidrojeni ve oksijen üzerindeki iki ortaklanmamış elektron çifti sayesinde daha çok hidrojen bağı yapabilir; ayrıca oksijen azottan daha elektronegatiftir. Bu yüzden suyun kaynama noktası en yüksektir."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki maddelerden hangisi metal atomu içermediği hâlde iyonik bağ içerir?",
      choices: ["NH₄Cl", "HCl", "NH₃", "CO₂", "CH₄"],
      answer: 0,
      why: "NH₄Cl, amonyum (NH₄⁺) ve klorür (Cl⁻) iyonlarından oluşur; bu iyonlar arasında iyonik bağ vardır. Diğerleri yalnızca ametal atomlarından oluşan kovalent moleküllerdir."
    },
    {
      q: "CO₂ molekülüyle ilgili aşağıdaki ifadelerden hangisi doğrudur?",
      choices: [
        "Apolar kovalent bağlar içerir.",
        "İyonik bağlı bir bileşiktir.",
        "Polar bir moleküldür.",
        "Molekülleri arasında hidrojen bağı vardır.",
        "Polar bağlar içerir ama doğrusal ve simetrik olduğu için apolar moleküldür."
      ],
      answer: 4,
      why: "Karbon ile oksijenin elektronegatiflikleri farklı olduğu için C=O bağları polardır. Molekül doğrusal ve simetrik olduğundan bağ polarlıkları birbirini dengeler; molekül apolardır."
    },
    {
      q: "6A grubu elementlerinin hidrojenli bileşiklerinin kaynama noktaları tabloda verilmiştir.\n\n| Bileşik | H₂O | H₂S | H₂Se | H₂Te |\n| --- | --- | --- | --- | --- |\n| Kaynama noktası (°C) | 100 | −60 | −41 | −2 |\n\nH₂S, H₂Se ve H₂Te sırasında kaynama noktasının artması ile suyun kaynama noktasının beklenenden çok yüksek olması sırasıyla hangi etkileşimlerle açıklanır?",
      choices: [
        "İyonik bağ – metalik bağ",
        "Hidrojen bağı – London kuvvetleri",
        "Molekül büyüdükçe artan London kuvvetleri – hidrojen bağı",
        "Kovalent bağların kopması – iyon–dipol etkileşimi",
        "Metalik bağ – dipol–dipol etkileşimi"
      ],
      answer: 2,
      why: "Grupta aşağı inildikçe molekül büyür ve elektron sayısı artar; London kuvvetleri güçlenir ve kaynama noktası yükselir. Su molekülleri arasında ise hidrojen bağı bulunduğu için suyun kaynama noktası beklenenden çok yüksektir."
    },
    {
      q: "Oda koşullarında F₂ ve Cl₂ gaz, Br₂ sıvı, I₂ ise katıdır. Bu durumun temel nedeni aşağıdakilerden hangisidir?",
      choices: [
        "Halojenlerin iyonik bağ yapması",
        "Molekül içi kovalent bağların grupta aşağı doğru güçlenmesi",
        "Moleküller arasında hidrojen bağı oluşması",
        "Molekül büyüdükçe moleküller arası London kuvvetlerinin artması",
        "İyotun bir metal olması"
      ],
      answer: 3,
      why: "Halojen molekülleri apolardır; aralarında yalnızca London kuvvetleri vardır. Grupta aşağı inildikçe elektron sayısı ve molekül büyüklüğü arttığı için bu kuvvetler güçlenir. Hâl değişimlerinde molekül içi bağlar kopmaz; bu yüzden bağ gücü hâli belirlemez."
    },
    {
      q: "Bir öğrenci mutfakta şu olayları gözlemliyor:\n\nI. Tencerede su kaynıyor.\nII. Kesilen elmanın yüzeyi kahverengileşiyor.\nIII. Çayın içine atılan şeker çözünüyor.\nIV. Hamur mayalanıp kabarıyor.\n\nBu olaylardan hangileri kimyasal değişimdir?",
      choices: ["I ve III", "II ve IV", "Yalnız II", "I, II ve IV", "III ve IV"],
      answer: 1,
      why: "Elmanın kararması (oksitlenme) ve hamurun mayalanması yeni maddelerin oluştuğu kimyasal değişimlerdir. Suyun kaynaması hâl değişimi, şekerin çözünmesi ise moleküller arası etkileşimlerin değiştiği fiziksel değişimdir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Kimyasal Türler Arası Etkileşimler",
      subtitle: "Maddeyi bir arada tutan kuvvetler",
      say: "Merhaba! Bu derste atomları, iyonları ve molekülleri bir arada tutan kuvvetleri öğreneceğiz. Güçlü bağlardan zayıf etkileşimlere kadar her birinin maddenin özelliklerini nasıl belirlediğini göreceğiz. Bu konu, kimyanın geri kalanını anlamanın anahtarı."
    },
    {
      type: "compare",
      title: "Güçlü ve zayıf",
      left: { label: "Güçlü (kimyasal bağ)", items: ["İyonik bağ", "Kovalent bağ", "Metalik bağ"] },
      right: { label: "Zayıf etkileşim", items: ["Hidrojen bağı", "Dipol–dipol", "London kuvvetleri", "İyon–dipol"] },
      say: "Etkileşimleri ikiye ayırırız. İyonik, kovalent ve metalik bağlar güçlü etkileşimlerdir. Hidrojen bağı ve van der Waals etkileşimleri ise zayıftır. Kabaca, enerjisi mol başına kırk kilojulden büyük olanlara güçlü diyoruz."
    },
    {
      type: "bullets",
      title: "Üç kimyasal bağ",
      items: ["İyonik: metal verir, ametal alır", "Kovalent: ametaller elektron ortaklaşır", "Metalik: katyonlar ve elektron denizi"],
      say: "İyonik bağda metal elektron verir, ametal alır ve zıt yüklü iyonlar birbirini çeker. Kovalent bağda ametal atomları elektronlarını ortaklaşa kullanır. Metalik bağda ise pozitif metal iyonları serbest dolaşan elektronlarla bir arada durur."
    },
    {
      type: "compare",
      title: "Polar mı, apolar mı?",
      left: { label: "Apolar molekül", items: ["H₂, O₂, N₂", "CO₂ (doğrusal, simetrik)", "CH₄"] },
      right: { label: "Polar molekül", items: ["HCl", "H₂O (açısal)", "NH₃"] },
      say: "Aynı atomlar arasındaki bağ apolar, farklı atomlar arasındaki bağ polardır. Ama molekülün polarlığına karar verirken şekline de bakarız. Karbon dioksit polar bağlar içerse de simetrik olduğu için apolardır. Su ise açısal yapısı nedeniyle polardır."
    },
    {
      type: "bullets",
      title: "Hidrojen bağı",
      items: ["Flor, oksijen ya da azota bağlı hidrojen", "Moleküller arası en güçlü etkileşim","Suyun yüksek kaynama noktası", "Buzun suda yüzmesi"],
      say: "Hidrojen bağı için hidrojenin flor, oksijen ya da azota bağlı olması gerekir. Bu etkileşim sayesinde su yüz derecede kaynar; benzer moleküller ise çok daha düşük sıcaklıkta gaz olur. Buzun suda yüzmesi de hidrojen bağlarının oluşturduğu boşluklu yapıdan kaynaklanır."
    },
    {
      type: "compare",
      title: "Fiziksel ve kimyasal değişim",
      left: { label: "Fiziksel", items: ["Madde kimliği korunur", "Hâl değişimi, çözünme", "Tuzun suda çözünmesi"] },
      right: { label: "Kimyasal", items: ["Yeni madde oluşur", "Yanma, paslanma, mayalanma", "Gaz, çökelek, renk değişimi"] },
      say: "Fiziksel değişimde maddenin kimliği korunur; hâl değişimleri ve çözünme buna örnektir. Kimyasal değişimde ise yeni bir madde oluşur. Dikkat et, tuz suda çözünürken iyonik bağlar kopar ama yeni madde oluşmadığı için bu bir fiziksel değişimdir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Katı iyonik bileşik iletmez", "Simetrik molekül apolardır", "London kuvveti molekül büyüdükçe artar", "Bağ kopması tek başına kimyasal değişim değil"],
      say: "Özetleyelim: İyonik bileşikler katıyken iletmez, eriyince ya da çözününce iletir. Simetrik moleküller polar bağ içerse de apolardır. London kuvvetleri molekül büyüdükçe artar. Kimyasal değişim için yeni madde oluşmalıdır. Hadi şimdi mini teste!"
    }
  ]
});

TYT.topic({
  unit: "kim-u3",
  id: "kim-maddenin-halleri",
  title: "Maddenin Hâlleri",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Katı, sıvı, gaz ve plazma hâllerini tanecik düzeyinde; buhar basıncı ve kaynamayı, temel gaz yasalarını ve hâl değişimlerindeki enerji alışverişini öğreneceksin.",
  goals: [
    "Maddenin hâllerini tanecikler arası etkileşim ve hareket bakımından karşılaştırır.",
    "Buhar basıncı ile kaynama noktası arasındaki ilişkiyi günlük olaylarla açıklar.",
    "Gazların basınç, hacim ve sıcaklık ilişkilerini yorumlar.",
    "Isıtma eğrisi verilerinden hâl değişimlerini belirler."
  ],
  sections: [
    {
      h: "Tanecik düzeyinde hâller",
      body: "| Özellik | Katı | Sıvı | Gaz |\n| --- | --- | --- | --- |\n| Tanecikler arası çekim | Çok güçlü | Orta | Çok zayıf |\n| Tanecik hareketi | Yalnızca titreşim | Titreşim, dönme, öteleme | Hızlı ve düzensiz |\n| Şekil | Belirli | Kabın şeklini alır | Kabın şeklini alır |\n| Hacim | Belirli | Belirli | Kabın hacmi kadar |\n| Sıkıştırılabilirlik | Yok denecek kadar az | Çok az | Kolay |\n\nBir maddenin hangi hâlde bulunacağı, tanecikler arası çekim ile taneciklerin hareket (kinetik) enerjisi arasındaki dengeye bağlıdır."
    },
    {
      h: "Katılar",
      body: "**Kristal katılarda** tanecikler düzenli bir örgü oluşturur ve belirli bir erime noktası vardır. Tanecikleri bir arada tutan etkileşime göre dört türü vardır:\n\n| Tür | Tanecikler ve etkileşim | Örnek | Özellik |\n| --- | --- | --- | --- |\n| İyonik | İyonlar, iyonik bağ | NaCl | Sert, kırılgan, yüksek erime noktası |\n| Moleküler | Moleküller, zayıf etkileşim | Buz, I₂, şeker | Yumuşak, düşük erime noktası |\n| Kovalent | Atomlar, kovalent ağ | Elmas, kuvars | Çok sert, çok yüksek erime noktası |\n| Metalik | Katyonlar, serbest elektronlar | Fe, Cu | İletken, işlenebilir |\n\n**Amorf katılarda** tanecikler düzensizdir; belirli bir erime noktaları yoktur, ısıtılınca yavaş yavaş yumuşarlar: cam, plastik, tereyağı, zift."
    },
    {
      h: "Sıvılar: buhar basıncı ve kaynama",
      body: "Sıvı yüzeyindeki tanecikler her sıcaklıkta buharlaşabilir. Kapalı kapta buharlaşma ve yoğuşma hızları eşitlendiğinde buharın yaptığı basınca **denge buhar basıncı** denir.\n\n- Buhar basıncı **sıcaklığa** ve **sıvının cinsine** bağlıdır; sıvının miktarına ve kabın hacmine bağlı değildir.\n- Tanecikler arası etkileşimi zayıf olan sıvı daha uçucudur ve buhar basıncı yüksektir (aseton > su).\n\nSıvının buhar basıncı **dış basınca eşit olduğunda** sıvı kaynar ve saf sıvının sıcaklığı kaynama boyunca sabit kalır. Dış basınç azalırsa kaynama noktası düşer: Yüksek bir dağda su 100 °C'nin altında kaynar ve yemek geç pişer. Düdüklü tencerede ise basınç arttığı için su yaklaşık 120 °C'de kaynar ve yemek çabuk pişer. Buharlaşma her sıcaklıkta ve yalnızca yüzeyde olur; kaynama ise belirli sıcaklıkta sıvının her yerinde gerçekleşir.\n\nSıvıların akmaya karşı direncine **viskozite** denir; etkileşim güçlendikçe artar, sıcaklık arttıkça azalır. Bal ısıtılınca daha kolay akar."
    },
    {
      h: "Gazlar ve plazma",
      body: "Gaz tanecikleri arasında büyük boşluklar vardır; bu yüzden gazlar sıkıştırılabilir, bulundukları kabı tamamen doldurur ve kolayca yayılır (difüzyon). Bir gazın durumu basınç (P), hacim (V), mutlak sıcaklık (T) ve mol sayısı (n) ile tanımlanır. Mutlak sıcaklık kelvin cinsindendir: `T = t(°C) + 273`\n\n- Sabit sıcaklıkta basınç artarsa hacim azalır (**Boyle**): `P·V = sabit`\n- Sabit basınçta mutlak sıcaklık artarsa hacim artar (**Charles**): `V / T = sabit`\n- Sabit hacimde mutlak sıcaklık artarsa basınç artar (**Gay-Lussac**): `P / T = sabit`\n- Bu ilişkiler birlikte ideal gaz denklemini verir: `P·V = n·R·T`. Normal koşullarda (0 °C, 1 atm) 1 mol gaz 22,4 L hacim kaplar.\n\n**Plazma**, çok yüksek sıcaklıkta ya da güçlü elektrik alanında atomların iyonlaşmasıyla oluşan; pozitif iyonlar ve serbest elektronlardan meydana gelen hâldir. Elektriği iletir ve manyetik alandan etkilenir. Güneş ve yıldızlar, şimşek, kutup ışıkları ve neon lambalar plazma içerir. Evrendeki görünür maddenin büyük kısmı plazma hâlindedir."
    },
    {
      h: "Hâl değişimleri",
      body: "| Değişim | Yön | Enerji |\n| --- | --- | --- |\n| Erime | Katı → sıvı | Isı alır |\n| Donma | Sıvı → katı | Isı verir |\n| Buharlaşma | Sıvı → gaz | Isı alır |\n| Yoğuşma | Gaz → sıvı | Isı verir |\n| Süblimleşme | Katı → gaz | Isı alır |\n| Kırağılaşma | Gaz → katı | Isı verir |\n\nSaf maddelerde hâl değişimi süresince **sıcaklık sabit kalır**; verilen ısı tanecikler arası etkileşimleri yenmek için harcanır. Bu yüzden ısıtma eğrisinde düz bölgeler görülür. Aynı basınçta erime noktası donma noktasına, kaynama noktası yoğuşma noktasına eşittir. Naftalin, iyot ve kuru buz (katı CO₂) süblimleşir; kış sabahları camlarda oluşan kırağı ise su buharının doğrudan katılaşmasıdır."
    }
  ],
  keyPoints: [
    "Katıda tanecikler yalnızca titreşir; sıvıda titreşim, dönme ve öteleme vardır.",
    "Kristal katıların belirli erime noktası vardır; amorf katılar (cam, plastik) yumuşayarak erir.",
    "Buhar basıncı sıcaklığa ve sıvının cinsine bağlıdır; miktara ve kap hacmine bağlı değildir.",
    "Buhar basıncı dış basınca eşit olunca sıvı kaynar; dış basınç azalırsa kaynama noktası düşer.",
    "P·V = n·R·T; gaz hesaplarında sıcaklık kelvin cinsindendir: T = t + 273.",
    "Normal koşullarda 1 mol gaz 22,4 L hacim kaplar.",
    "Plazma iyonlaşmış gazdır ve elektriği iletir; evrendeki görünür maddenin çoğu plazmadır.",
    "Erime, buharlaşma ve süblimleşme ısı alır; donma, yoğuşma ve kırağılaşma ısı verir."
  ],
  pitfalls: [
    "Sıvının miktarı arttıkça buhar basıncının da arttığını düşünmek.",
    "Kaynama ile buharlaşmayı aynı sanmak; buharlaşma her sıcaklıkta ve yüzeyde olur.",
    "Gaz yasalarında sıcaklığı °C cinsinden kullanmak; kelvin kullanılmalıdır.",
    "Hâl değişimi sırasında saf maddenin sıcaklığının arttığını sanmak.",
    "Camı kristal katı sanmak; cam amorftur."
  ],
  examples: [
    {
      q: "Kapalı ve sabit hacimli bir kapta 27 °C'de 2 atm basınç yapan bir gaz 177 °C'ye ısıtılıyor. Gazın son basıncı kaç atm olur?",
      a: "Sabit hacim ve mol sayısında basınç mutlak sıcaklıkla doğru orantılıdır.\n\nSıcaklıkları kelvine çevir: T₁ = 27 + 273 = 300 K, T₂ = 177 + 273 = 450 K.\n\n`P₁ / T₁ = P₂ / T₂ ⇒ 2 / 300 = P₂ / 450`\n\n`P₂ = 2 · 450 / 300 = 3 atm`\n\n> Dikkat: Sıcaklıkları °C cinsinden alsaydın 2 · 177 / 27 gibi tamamen yanlış bir sonuca ulaşırdın."
    },
    {
      q: "Ankara'da (yaklaşık 900 m yükseklik) ve İzmir'de (deniz seviyesi) aynı tencerede aynı miktarda su ısıtılıyor. Hangi şehirde su daha düşük sıcaklıkta kaynar? Neden?",
      a: "Yükseklik arttıkça açık hava basıncı azalır; Ankara'daki dış basınç İzmir'dekinden küçüktür.\n\nSu, buhar basıncı dış basınca eşit olduğunda kaynar. Dış basınç küçükse bu eşitliğe daha düşük sıcaklıkta ulaşılır.\n\nBu yüzden su **Ankara'da** 100 °C'nin biraz altında, İzmir'de yaklaşık 100 °C'de kaynar. Suyun miktarı ya da tencerenin büyüklüğü kaynama noktasını değiştirmez."
    }
  ],
  quiz: [
    {
      q: "Saf bir katı, sabit basınçta ve sabit hızla ısıtılıyor. Sıcaklığın zamanla değişimi tabloda verilmiştir.\n\n| Zaman (dk) | 0–2 | 2–6 | 6–11 | 11–20 |\n| --- | --- | --- | --- | --- |\n| Sıcaklık | −20 °C'den 0 °C'ye çıkıyor | 0 °C'de sabit | 0 °C'den 100 °C'ye çıkıyor | 100 °C'de sabit |\n\nBuna göre aşağıdakilerden hangisi **yanlıştır**?",
      choices: [
        "Maddenin erime noktası 0 °C'dir.",
        "2–6. dakikalar arasında katı ve sıvı bir arada bulunur.",
        "6–11. dakikalar arasında madde yalnızca sıvı hâldedir.",
        "11–20. dakikalar arasında verilen ısı tanecikler arası etkileşimleri yenmek için kullanılır.",
        "11–20. dakikalar arasında taneciklerin ortalama kinetik enerjisi artar."
      ],
      answer: 4,
      why: "Hâl değişimi sırasında sıcaklık sabit kaldığı için taneciklerin ortalama kinetik enerjisi değişmez; verilen ısı etkileşimleri yenmek için harcanır ve potansiyel enerjiyi artırır. Diğer ifadeler tabloya uygundur."
    },
    {
      q: "Düdüklü tencerede yemeklerin daha kısa sürede pişmesinin nedeni aşağıdakilerden hangisidir?",
      choices: [
        "Suyun buhar basıncının azalması",
        "Tencerenin ısıyı daha iyi iletmesi",
        "Kap içindeki basınç arttığı için suyun kaynama noktasının yükselmesi",
        "Suyun kaynamadan buharlaşması",
        "Tencere içindeki su miktarının artması"
      ],
      answer: 2,
      why: "Düdüklü tencere buharı içeride tutar ve iç basıncı artırır. Su, buhar basıncı bu yüksek basınca ulaşınca kaynayacağı için kaynama noktası yaklaşık 120 °C'ye çıkar; yemek daha yüksek sıcaklıkta daha çabuk pişer."
    },
    {
      q: "Aynı sıcaklıktaki iki özdeş kapalı kaptan birinde 50 mL, diğerinde 200 mL saf su vardır ve her iki kapta da sıvı ile buharı dengededir. Kaplardaki denge buhar basınçları için ne söylenebilir?",
      choices: [
        "200 mL suyunki 4 kat büyüktür.",
        "İkisi eşittir.",
        "50 mL suyunki 4 kat büyüktür.",
        "200 mL suyunki 2 kat büyüktür.",
        "Kapların hacmi bilinmeden karşılaştırılamaz."
      ],
      answer: 1,
      why: "Denge buhar basıncı yalnızca sıvının cinsine ve sıcaklığa bağlıdır. İki kapta da aynı sıvı aynı sıcaklıkta bulunduğu için buhar basınçları eşittir; sıvı miktarı ve kap hacmi etkili değildir."
    },
    {
      q: "Soğuk bir kış sabahı otomobilin camında ince buz kristalleri (kırağı) oluşuyor. Havadaki su buharı sıvı hâle geçmeden doğrudan katılaşmıştır. Bu olayla ilgili aşağıdakilerden hangisi doğrudur?",
      choices: [
        "Kırağılaşmadır ve çevreye ısı verilir.",
        "Süblimleşmedir ve çevreden ısı alınır.",
        "Yoğuşmadır ve çevreden ısı alınır.",
        "Erimedir ve çevreye ısı verilir.",
        "Kimyasal bir değişimdir."
      ],
      answer: 0,
      why: "Gazın doğrudan katıya dönüşmesi kırağılaşmadır. Tanecikler arası etkileşimler güçlendiği için çevreye ısı verilir. Süblimleşme ise katının doğrudan gaza dönüşmesidir. Su yine su olarak kaldığı için olay fizikseldir."
    },
    {
      q: "Bir şırınganın ucu kapatılıyor ve içindeki hava sabit sıcaklıkta sıkıştırılarak hacmi yarıya indiriliyor. Havanın basıncı için ne söylenebilir?",
      choices: ["Yarıya iner.", "Değişmez.", "4 katına çıkar.", "2 katına çıkar.", "Önce artar, sonra azalır."],
      answer: 3,
      why: "Sabit sıcaklıkta ve sabit miktardaki gazda P·V sabittir (Boyle yasası). Hacim yarıya inerse basınç iki katına çıkar."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Maddenin Hâlleri",
      subtitle: "Katıdan plazmaya",
      say: "Merhaba! Bu derste maddenin katı, sıvı, gaz ve plazma hâllerini taneciklerin gözünden inceleyeceğiz. Buhar basıncını, kaynamayı, gaz yasalarını ve hâl değişimlerini de öğreneceğiz. Düdüklü tencereden kırağıya kadar pek çok günlük örnek göreceğiz."
    },
    {
      type: "compare",
      title: "Katı ve gaz",
      left: { label: "Katı", items: ["Tanecikler sıkı ve düzenli", "Yalnızca titreşim", "Belirli şekil ve hacim"] },
      right: { label: "Gaz", items: ["Tanecikler arası boşluk büyük", "Hızlı ve düzensiz hareket", "Kabı doldurur, sıkıştırılabilir"] },
      say: "Katılarda tanecikler birbirine çok yakındır ve yalnızca bulundukları yerde titreşir. Gazlarda ise tanecikler arasında büyük boşluklar vardır ve her yöne hızla hareket ederler. Sıvılar bu ikisinin arasındadır; belirli bir hacimleri vardır ama kabın şeklini alırlar."
    },
    {
      type: "bullets",
      title: "Buhar basıncı ve kaynama",
      items: ["Buhar basıncı: sıcaklık ve sıvının cinsi", "Miktar ve kap hacmi etkisiz", "Buhar basıncı = dış basınç ⇒ kaynama", "Dağda düşük, düdüklüde yüksek kaynama noktası"],
      say: "Bir sıvının buhar basıncı yalnızca sıcaklığa ve sıvının cinsine bağlıdır. Buhar basıncı dış basınca eşit olduğunda sıvı kaynar. Dağda basınç düşük olduğu için su daha düşük sıcaklıkta kaynar. Düdüklü tencerede ise basınç yükselir ve su daha yüksek sıcaklıkta kaynar."
    },
    {
      type: "formula",
      title: "İdeal gaz denklemi",
      formula: "P·V = n·R·T",
      note: "T = t + 273 (kelvin); normal koşulda 1 mol gaz 22,4 L",
      say: "Gazlarda basınç çarpı hacim, mol sayısı çarpı gaz sabiti çarpı sıcaklığa eşittir. Burada sıcaklık mutlaka kelvin olmalı; yani santigrat dereceye iki yüz yetmiş üç eklemelisin. Sabit sıcaklıkta basınç artarsa hacim azalır."
    },
    {
      type: "bullets",
      title: "Plazma",
      items: ["İyonlar ve serbest elektronlar", "Elektriği iletir", "Güneş, şimşek, kutup ışıkları", "Evrendeki görünür maddenin çoğu"],
      say: "Plazma, atomların iyonlaşmasıyla oluşan dördüncü hâldir. İçinde pozitif iyonlar ve serbest elektronlar bulunduğu için elektriği iletir. Güneş, yıldızlar, şimşek ve kutup ışıkları plazmaya örnektir. Evrendeki görünür maddenin çoğu bu hâldedir."
    },
    {
      type: "compare",
      title: "Hâl değişimleri",
      left: { label: "Isı alan", items: ["Erime", "Buharlaşma", "Süblimleşme"] },
      right: { label: "Isı veren", items: ["Donma", "Yoğuşma", "Kırağılaşma"] },
      say: "Erime, buharlaşma ve süblimleşme sırasında madde ısı alır. Donma, yoğuşma ve kırağılaşma sırasında ise ısı verir. Saf maddelerde hâl değişimi boyunca sıcaklık sabit kalır, çünkü verilen ısı tanecikler arasındaki çekimi yenmek için kullanılır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Buhar basıncı miktara bağlı değil", "Dış basınç düşerse kaynama noktası düşer", "Gaz yasalarında kelvin kullan", "Hâl değişiminde sıcaklık sabit"],
      say: "Özetleyelim: Buhar basıncı sıvının miktarına bağlı değildir. Dış basınç azalırsa kaynama noktası düşer. Gaz hesaplarında sıcaklığı kelvine çevirmeyi unutma. Hâl değişimi sırasında saf maddenin sıcaklığı sabit kalır. Şimdi mini teste geçebilirsin!"
    }
  ]
});

TYT.unit({
  subject: "kimya",
  id: "kim-u4",
  order: 103,
  title: "Kimyasal Tepkimeler ve Hesaplamalar",
  grade: 10,
  maarif: "Kimya 10. sınıf, 1. tema: Etkileşim"
});

TYT.topic({
  unit: "kim-u4",
  id: "kim-temel-kanunlar-mol",
  title: "Kimyanın Temel Kanunları ve Mol Kavramı",
  minutes: 55,
  level: 3,
  freq: 3,
  summary: "Kütlenin korunumu, sabit oranlar ve katlı oranlar kanunlarını; mol, Avogadro sayısı ve mol kütlesi kavramlarını ve kütle, mol ve tanecik sayısı arasında dönüşüm yapmayı öğreneceksin.",
  goals: [
    "Kütlenin korunumu kanununu açık ve kapalı sistemlerdeki gözlemlerle ilişkilendirir.",
    "Sabit oranlar kanununu kullanarak artan madde ve oluşan ürün kütlesini hesaplar.",
    "Katlı oranlar kanununun uygulanabileceği bileşik çiftlerini ayırt eder.",
    "Kütle, mol, tanecik sayısı ve gaz hacmi arasında dönüşüm yapar."
  ],
  sections: [
    {
      h: "Kütlenin korunumu kanunu",
      body: "Lavoisier'ye göre **kapalı bir sistemde** kimyasal tepkimeye giren maddelerin kütleleri toplamı, oluşan maddelerin kütleleri toplamına eşittir. Tepkimede atomlar yok olmaz, yoktan var olmaz; yalnızca yeniden düzenlenir.\n\n`12 g C + 32 g O₂ → 44 g CO₂`\n\nAçık kaplarda kütle değişiyormuş gibi görünebilir: Odun yandığında kalan kül hafiftir, çünkü oluşan CO₂ ve su buharı ortamdan uzaklaşır. Demir paslandığında ise havadaki oksijenle birleştiği için katının kütlesi artar. Kapalı kapta tartıldığında her iki durumda da toplam kütle değişmez.\n\n> Dikkat: Tepkimede atom türü, atom sayısı ve toplam kütle korunur; **molekül sayısı korunmayabilir**."
    },
    {
      h: "Sabit oranlar kanunu",
      body: "Proust'a göre bir bileşiği oluşturan elementlerin kütleleri arasında **sabit bir oran** vardır. Bileşik nereden ve nasıl elde edilirse edilsin bu oran değişmez.\n\n| Bileşik | Kütlece birleşme oranı |\n| --- | --- |\n| H₂O | m(H) / m(O) = 2 / 16 = 1 / 8 |\n| CO₂ | m(C) / m(O) = 12 / 32 = 3 / 8 |\n| CaO | m(Ca) / m(O) = 40 / 16 = 5 / 2 |\n\nElementlerden biri gerekenden fazla alınırsa fazlası **artar**. Örneğin 4 g hidrojen ile 40 g oksijen tepkimeye sokulursa 4 g hidrojen yalnızca 32 g oksijenle birleşir; 36 g su oluşur ve 8 g oksijen artar.\n\n> İpucu: Önce oranı sadeleştir, sonra her elementin tamamının harcanması için diğerinden ne kadar gerektiğini hesapla. Elinde yeterince bulunmayan element tamamen harcanır."
    },
    {
      h: "Katlı oranlar kanunu",
      body: "Dalton'a göre iki element birden fazla bileşik oluşturuyorsa, elementlerden birinin **sabit kütlesiyle** birleşen diğer elementin kütleleri arasında **küçük tam sayılı** bir oran vardır.\n\n- CO ve CO₂: Aynı miktar karbonla birleşen oksijen kütleleri oranı 1 / 2'dir.\n- N₂O₃ ve NO₂: Azot sayılarını eşitle (N₂O₃ ve N₂O₄); oksijen kütleleri oranı 3 / 4'tür.\n\nKanunun uygulanabilmesi için bileşikler **aynı iki elementten** oluşmalı ve sadeleştirilmiş formülleri farklı olmalıdır. Örneğin C₂H₄ ve C₃H₆ bileşiklerinin sade formülü aynıdır (CH₂); bu ikisi için katlı oran söz konusu değildir."
    },
    {
      h: "Mol kavramı",
      body: "Atomlar çok küçük olduğu için kimyacılar onları paketler hâlinde sayar. **1 mol**, 6,02·10²³ tane tanecik demektir; bu sayıya **Avogadro sayısı** (Nₐ) denir.\n\n**Mol kütlesi**, 1 mol taneciğin gram cinsinden kütlesidir (g/mol) ve sayıca atom ya da molekül kütlesine eşittir: 1 mol C atomu 12 gram, 1 mol O₂ molekülü 32 gramdır. Bir bileşiğin mol kütlesi, formüldeki atomların kütleleri toplanarak bulunur:\n\n- H₂O: 2·1 + 16 = 18 g/mol\n- CaCO₃: 40 + 12 + 3·16 = 100 g/mol\n\nTemel dönüşümler:\n\n`n = m / M     n = (tanecik sayısı) / Nₐ     n = V / 22,4`\n\nSon bağıntı yalnızca normal koşullardaki (0 °C, 1 atm) gazlar için geçerlidir. Molekülün içindeki atomları da sayabilirsin: 1 mol H₂O'da 2 mol H atomu, 1 mol O atomu, toplam 3 mol atom vardır. Tek bir atomun kütlesi ise mol kütlesinin Avogadro sayısına bölünmesiyle bulunur."
    },
    {
      h: "Mol neden önemli?",
      body: "Mol, laboratuvardaki terazi ile tanecikler dünyası arasındaki köprüdür. Bir eczacı ilacın etken maddesini miligramla tartar ama vücutta etki eden, molekül sayısıdır. Bir çevre mühendisi bacadan çıkan karbon dioksiti tonla ölçer; tepkime denklemleri ise mol oranlarıyla çalışır.\n\n> TYT'de nasıl sorulur? Kütle, mol, tanecik sayısı ve gaz hacmi arasında bir ya da iki adımlı dönüşümler istenir. Soruda verilen atom kütlelerini kullan ve önce her şeyi **mole** çevir."
    }
  ],
  keyPoints: [
    "Kapalı kapta toplam kütle korunur; atom türü ve sayısı korunur, molekül sayısı korunmayabilir.",
    "Sabit oranlar: H₂O'da m(H) / m(O) = 1 / 8; CaO'da m(Ca) / m(O) = 5 / 2.",
    "Fazla alınan element artar; oluşan ürün kütlesi, harcanan kütlelerin toplamıdır.",
    "Katlı oranlar, aynı iki elementten oluşan ve sade formülleri farklı bileşikler için geçerlidir.",
    "1 mol = 6,02·10²³ tanecik (Avogadro sayısı).",
    "n = m / M; normal koşullarda 1 mol gaz 22,4 L hacim kaplar.",
    "Bir tane atomun kütlesi = mol kütlesi / Avogadro sayısı (gram)."
  ],
  pitfalls: [
    "Açık kapta yanma sonrası kütle azaldı diye kütlenin korunmadığını sanmak.",
    "Sabit oran sorularında iki elementin kütlelerini doğrudan toplayıp artan maddeyi unutmak.",
    "Sade formülleri aynı olan bileşiklere (C₂H₄ ve C₃H₆) katlı oranlar kanununu uygulamak.",
    "Molekül sayısı ile atom sayısını karıştırmak: 1 mol H₂O'da 3 mol atom vardır.",
    "Mol kütlesini hesaplarken alt simgelerle çarpmayı unutmak."
  ],
  examples: [
    {
      q: "Kalsiyum oksitte kütlece birleşme oranı m(Ca) / m(O) = 5 / 2'dir. 30 g kalsiyum ile 10 g oksijen tam verimle tepkimeye sokuluyor. En fazla kaç g CaO oluşur ve hangi elementten kaç g artar?",
      a: "Oran 5 / 2: 5 g kalsiyum 2 g oksijenle birleşir.\n\n30 g kalsiyumun tamamı için 30 · 2 / 5 = 12 g oksijen gerekir; elimizde yalnızca 10 g var. O hâlde **oksijen tamamen harcanır**.\n\n10 g oksijenle birleşen kalsiyum: 10 · 5 / 2 = 25 g.\n\nOluşan CaO: 25 + 10 = **35 g**. Artan kalsiyum: 30 − 25 = **5 g**."
    },
    {
      q: "8,8 g CO₂ kaç moldür? Bu miktarda kaç tane oksijen atomu vardır? (C = 12, O = 16; Avogadro sayısı = 6·10²³)",
      a: "Mol kütlesi: M(CO₂) = 12 + 2·16 = 44 g/mol.\n\n`n = 8,8 / 44 = 0,2 mol`\n\nHer CO₂ molekülünde 2 oksijen atomu vardır: 0,2 · 2 = 0,4 mol O atomu.\n\nOksijen atomu sayısı: 0,4 · 6·10²³ = **2,4·10²³** tane."
    }
  ],
  quiz: [
    {
      q: "Suda kütlece birleşme oranı m(H) / m(O) = 1 / 8'dir. 8 g hidrojen ile 80 g oksijen tam verimle tepkimeye sokuluyor. Tepkime sonunda kaç g su oluşur ve hangi elementten kaç g artar?",
      choices: [
        "88 g su oluşur, artan olmaz.",
        "72 g su oluşur, 16 g oksijen artar.",
        "90 g su oluşur, 2 g hidrojen artar.",
        "72 g su oluşur, 16 g hidrojen artar.",
        "64 g su oluşur, 24 g oksijen artar."
      ],
      answer: 1,
      why: "8 g hidrojen, 8 · 8 = 64 g oksijenle birleşir. Oksijen fazladır: 80 − 64 = 16 g artar. Oluşan su 8 + 64 = 72 gramdır."
    },
    {
      q: "Bir çay kaşığı şekerin kütlesi 3,42 gramdır. Şekerin (sakkaroz, C₁₂H₂₂O₁₁) mol kütlesi 342 g/mol olduğuna göre bu şekerde kaç tane molekül vardır? (Avogadro sayısı = 6·10²³)",
      choices: ["6·10²¹", "6·10²³", "6·10²²", "3,42·10²¹", "1,2·10²²"],
      answer: 0,
      why: "n = 3,42 / 342 = 0,01 mol. Molekül sayısı = 0,01 · 6·10²³ = 6·10²¹."
    },
    {
      q: "Azot ve oksijenden oluşan N₂O₃ ve NO₂ bileşiklerinde, eşit kütlede azotla birleşen oksijen kütlelerinin oranı (N₂O₃'teki / NO₂'deki) kaçtır?",
      choices: ["1/2", "2/3", "3/2", "3/4", "4/3"],
      answer: 3,
      why: "Azot sayılarını eşitlemek için NO₂'yi 2 ile çarp: N₂O₄. Aynı miktar azotla (2 N) birleşen oksijen atomu sayıları 3 ve 4'tür; kütle oranı da 3/4 olur."
    },
    {
      q: "Bir öğrenci iki deney yapıyor:\n\n- Deney 1: Bir miktar çelik yünü açık bir porselen kapta yakıyor; yanma sonunda kaptaki katının kütlesinin arttığını görüyor.\n- Deney 2: Aynı deneyi ağzı kapalı, içinde yeterince hava bulunan bir cam kapta yapıyor; kabın toplam kütlesi değişmiyor.\n\nBu deneylerle ilgili aşağıdaki yorumlardan hangisi doğrudur?",
      choices: [
        "Deney 1'de kütlenin korunumu kanunu geçerli değildir.",
        "Deney 2'de tepkime gerçekleşmemiştir.",
        "Deney 1'deki kütle artışı, demirin hacminin artmasından kaynaklanır.",
        "İki deneyde de molekül sayısı mutlaka korunmuştur.",
        "Deney 1'deki kütle artışı, havadaki oksijenin demirle birleşmesinden kaynaklanır."
      ],
      answer: 4,
      why: "Çelik yünü (demir) yanarken havadaki oksijenle birleşerek demir oksit oluşturur; açık kapta yalnızca katı tartıldığı için kütle artmış görünür. Kapalı kapta tepkimeye giren oksijen de sistemin içinde olduğu için toplam kütle değişmez. Kütlenin korunumu her iki deneyde de geçerlidir."
    },
    {
      q: "Normal koşullarda 4,48 L hacim kaplayan CH₄ gazı için aşağıdakilerden hangisi doğrudur? (H = 1, C = 12)",
      choices: ["0,4 moldür.", "Kütlesi 1,6 gramdır.", "Toplam 1 mol atom içerir.", "0,2 mol H atomu içerir.", "Kütlesi 16 gramdır."],
      answer: 2,
      why: "n = 4,48 / 22,4 = 0,2 mol. Kütle = 0,2 · 16 = 3,2 g. Her molekülde 5 atom olduğu için toplam 0,2 · 5 = 1 mol atom, 0,2 · 4 = 0,8 mol H atomu vardır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Temel Kanunlar ve Mol",
      subtitle: "Kimyanın muhasebesi",
      say: "Merhaba! Bu derste kimyanın üç temel kanununu ve kimyacıların sayma birimi olan molü öğreneceğiz. Kütleler arasındaki oranları kullanarak artan maddeyi bulacak, kütle ile tanecik sayısı arasında geçiş yapacağız."
    },
    {
      type: "bullets",
      title: "Üç temel kanun",
      items: ["Kütlenin korunumu: Lavoisier", "Sabit oranlar: Proust", "Katlı oranlar: Dalton"],
      say: "Lavoisier kapalı kapta toplam kütlenin değişmediğini gösterdi. Proust bir bileşikteki elementlerin kütlece oranının sabit olduğunu buldu. Dalton ise aynı iki elementin farklı bileşiklerinde kütlelerin küçük tam sayılı oranlarla değiştiğini açıkladı."
    },
    {
      type: "example",
      title: "Sabit oran sorusu",
      q: "m(H) / m(O) = 1 / 8. 8 g hidrojen ile 80 g oksijen tepkimeye giriyor.",
      a: "8 g H, 64 g O ile birleşir: 72 g su oluşur, 16 g O artar",
      say: "Sudaki oran bire sekiz. Sekiz gram hidrojen, altmış dört gram oksijenle birleşir. Toplam yetmiş iki gram su oluşur ve on altı gram oksijen artar. Önce hangi elementin tamamen bittiğini bulmak işin anahtarıdır."
    },
    {
      type: "compare",
      title: "Katlı oran var mı?",
      left: { label: "Uygulanır", items: ["CO ve CO₂: 1/2", "N₂O₃ ve NO₂: 3/4", "H₂O ve H₂O₂: 1/2"] },
      right: { label: "Uygulanmaz", items: ["C₂H₄ ve C₃H₆ (sade formül aynı)", "Farklı element çiftleri"] },
      say: "Katlı oranlar kanunu için aynı iki elementten oluşan iki farklı bileşik gerekir. Karbon monoksit ile karbon dioksitte, aynı miktar karbonla birleşen oksijenlerin oranı bire ikidir. Ama sade formülleri aynı olan bileşiklerde bu kanun uygulanmaz."
    },
    {
      type: "formula",
      title: "Mol bağıntıları",
      formula: "n = m / M = N / Nₐ = V / 22,4",
      note: "Nₐ = 6,02·10²³; 22,4 L yalnızca normal koşullardaki gazlar için",
      say: "Mol sayısını üç yoldan bulabilirsin. Kütleyi mol kütlesine bölersin, tanecik sayısını Avogadro sayısına bölersin ya da normal koşullardaki gaz hacmini yirmi iki virgül dörde bölersin. Avogadro sayısı yaklaşık altı çarpı on üzeri yirmi üçtür."
    },
    {
      type: "example",
      title: "Bir yudum su",
      q: "1,8 g suda kaç molekül var? (H₂O = 18 g/mol)",
      a: "n = 1,8 / 18 = 0,1 mol → 0,1 · 6·10²³ = 6·10²² molekül",
      say: "Suyun mol kütlesi on sekiz gram. Bir virgül sekiz gramı on sekize bölünce sıfır virgül bir mol buluruz. Bunu Avogadro sayısıyla çarpınca altı çarpı on üzeri yirmi iki molekül eder. Bir yudum suda bile akıl almaz sayıda molekül var!"
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Kapalı kapta kütle korunur", "Sabit oranda fazla olan artar", "Katlı oran: aynı iki element, farklı bileşik", "Önce her şeyi mole çevir"],
      say: "Özetleyelim: Kapalı kapta kütle her zaman korunur. Sabit oran sorularında önce hangi elementin arttığını bul. Katlı oranlar için aynı iki elementten oluşan farklı bileşikler gerekir. Hesaplarda ise önce her şeyi mole çevir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "kim-u4",
  id: "kim-kimyasal-tepkimeler",
  title: "Kimyasal Tepkimeler ve Denklemler",
  minutes: 50,
  level: 2,
  freq: 2,
  summary: "Kimyasal değişimin kanıtlarını, tepkime denklemlerini yazıp denkleştirmeyi; yanma, sentez, analiz, asit–baz ve çözünme–çökelme tepkimelerini ve denklemlerle basit hesaplamalar yapmayı öğreneceksin.",
  goals: [
    "Kimyasal değişimin kanıtlarını gözlemlerle ilişkilendirir.",
    "Tepkime denklemlerini atomların korunumuna göre denkleştirir.",
    "Tepkimeleri türlerine göre sınıflandırır.",
    "Denklemdeki katsayıları kullanarak mol ve kütle hesaplar."
  ],
  sections: [
    {
      h: "Tepkime ve denklem",
      body: "Kimyasal tepkimede **girenlerin** (reaktiflerin) atomları yeniden düzenlenir ve **ürünler** oluşur. Gaz çıkışı, renk değişimi, çökelek oluşumu, ısı ya da ışık açığa çıkması tepkimenin kanıtları olabilir.\n\nTepkimeler denklemle gösterilir; maddelerin fiziksel hâlleri parantez içinde yazılır: (k) katı, (s) sıvı, (g) gaz, (suda) sulu çözelti.\n\n`2H₂(g) + O₂(g) → 2H₂O(s)`\n\n| Tepkimede korunanlar | Korunmayabilenler |\n| --- | --- |\n| Atom türü ve sayısı | Molekül sayısı |\n| Toplam kütle | Toplam mol sayısı |\n| Toplam yük | Gaz hacmi |\n| Proton ve nötron sayısı | Fiziksel hâl |"
    },
    {
      h: "Denklem denkleştirme",
      body: "Denkleştirme, okun iki yanındaki her atomun sayısını eşitlemektir. Yalnızca **katsayılar** değiştirilir; formüllerdeki alt simgeler asla değiştirilmez, çünkü alt simge değişirse madde de değişir.\n\n1. Önce metal atomlarını, sonra diğer ametalleri, en son hidrojen ve oksijeni eşitle.\n2. Tepkimede bozulmadan geçen kök iyonları (SO₄²⁻, NO₃⁻) tek bir birim gibi say.\n3. Katsayıları en küçük tam sayılara indir.\n\nÖrnek: Propanın yanması\n\n`C₃H₈ + 5O₂ → 3CO₂ + 4H₂O`\n\nKontrol: C 3 = 3, H 8 = 8, O 10 = 3·2 + 4 = 10."
    },
    {
      h: "Tepkime türleri",
      body: "- **Yanma:** Bir maddenin oksijenle tepkimesidir; genellikle ısı açığa çıkar. **Azotun yanması** ise ısı alan bir istisnadır. C, H ve O içeren organik maddeler tam yandığında CO₂ ve H₂O oluşur: `CH₄ + 2O₂ → CO₂ + 2H₂O`. Yanma için yanıcı madde, oksijen ve tutuşma sıcaklığı birlikte gerekir.\n- **Sentez (birleşme):** İki ya da daha fazla madde birleşerek tek ürün oluşturur: `N₂ + 3H₂ → 2NH₃`.\n- **Analiz (ayrışma):** Bir bileşik daha basit maddelere ayrışır: `CaCO₃(k) → CaO(k) + CO₂(g)`. Suyun elektrolizi de bir analiz tepkimesidir.\n- **Asit–baz (nötrleşme):** Asit ile baz tepkimeye girerek tuz ve su oluşturur: `HCl + NaOH → NaCl + H₂O`.\n- **Çözünme–çökelme:** İki sulu çözelti karıştırıldığında suda az çözünen bir katı (çökelek) oluşur: `AgNO₃(suda) + NaCl(suda) → AgCl(k) + NaNO₃(suda)`. Asıl olay, `Ag⁺(suda) + Cl⁻(suda) → AgCl(k)` net iyon tepkimesidir.\n\n> Dikkat: Bir tepkime birden fazla türe girebilir. `2H₂ + O₂ → 2H₂O` hem yanma hem sentez tepkimesidir."
    },
    {
      h: "Denklemle hesaplama",
      body: "Denkleştirilmiş bir denklemdeki katsayılar **mol oranlarını** verir; kütle oranlarını vermez.\n\n`N₂ + 3H₂ → 2NH₃`\n\n1 mol N₂ ile 3 mol H₂ birleşir ve 2 mol NH₃ oluşur. Hesaplama adımları:\n\n1. Verilen miktarı mole çevir.\n2. Katsayı oranıyla istenen maddenin mol sayısını bul.\n3. Sonucu istenen birime (gram, tanecik sayısı, litre) çevir.\n\nGirenlerden biri yetersizse tepkime o madde bitince durur; bu maddeye **sınırlayıcı bileşen** denir. Örneğin 2 mol N₂ ile 3 mol H₂ tepkimeye girerse 3 mol H₂ yalnızca 1 mol N₂ ile birleşir: 2 mol NH₃ oluşur, 1 mol N₂ artar."
    },
    {
      h: "Günlük hayatta tepkimeler",
      body: "Otomobil hava yastıklarında çarpma anında sodyum azür hızla ayrışır; açığa çıkan azot gazı yastığı saniyenin çok küçük bir kesrinde şişirir: `2NaN₃(k) → 2Na(k) + 3N₂(g)`. Bu bir analiz tepkimesidir. Mağaralardaki sarkıt ve dikitler kalsiyum karbonatın çökelmesiyle oluşur. Mide ekşimesinin antiasitle giderilmesi nötrleşmeyle, ocaktaki doğal gazın yanması ise yanma tepkimesiyle açıklanır."
    }
  ],
  keyPoints: [
    "Tepkimede atom türü ve sayısı, kütle ve toplam yük korunur; molekül ve mol sayısı korunmayabilir.",
    "Denkleştirmede yalnızca katsayılar değişir; alt simgeler değişmez.",
    "Yanma, oksijenle tepkimedir; genellikle ısı verir, azotun yanması ise ısı alır.",
    "Sentez birleşme, analiz ayrışmadır: CaCO₃ → CaO + CO₂.",
    "Asit + baz → tuz + su (nötrleşme).",
    "Çözünme–çökelme: Ag⁺ + Cl⁻ → AgCl(k) gibi suda az çözünen bir katı oluşur.",
    "Katsayılar mol oranını verir; kütle oranını vermez.",
    "Önce biten madde sınırlayıcı bileşendir; ürün miktarını o belirler."
  ],
  pitfalls: [
    "Denkleştirirken alt simgeyi değiştirmek (H₂O yerine H₂O₂ yazmak).",
    "Katsayıları kütle oranı sanmak.",
    "Tepkimede molekül sayısının da korunduğunu düşünmek.",
    "Sınırlayıcı bileşeni belirlemeden iki girenin miktarını ayrı ayrı kullanmak.",
    "Her yanmanın ısı verdiğini sanmak; azotun yanması ısı alır."
  ],
  examples: [
    {
      q: "Al + O₂ → Al₂O₃ denklemini en küçük tam sayılarla denkleştir.",
      a: "Oksijen sağda 3, solda 2 tanedir. En küçük ortak kat 6'dır: Al₂O₃'ün önüne 2, O₂'nin önüne 3 yaz.\n\n`Al + 3O₂ → 2Al₂O₃`\n\nŞimdi sağda 4 alüminyum atomu var; soldaki alüminyumun önüne 4 yaz:\n\n`4Al + 3O₂ → 2Al₂O₃`\n\nKontrol: Al 4 = 4, O 6 = 6."
    },
    {
      q: "Bir hava yastığında 13 g NaN₃ tamamen ayrışıyor: 2NaN₃(k) → 2Na(k) + 3N₂(g). Kaç mol N₂ gazı oluşur? Bu gaz normal koşullarda kaç L hacim kaplar? (Na = 23, N = 14)",
      a: "M(NaN₃) = 23 + 3·14 = 65 g/mol → n = 13 / 65 = 0,2 mol.\n\nKatsayı oranı: 2 mol NaN₃'ten 3 mol N₂ oluşur. O hâlde 0,2 mol NaN₃'ten 0,2 · 3 / 2 = **0,3 mol N₂** oluşur.\n\nHacim: 0,3 · 22,4 = **6,72 L**."
    }
  ],
  quiz: [
    {
      q: "C₂H₆ + O₂ → CO₂ + H₂O tepkimesi en küçük tam sayılarla denkleştirildiğinde O₂'nin katsayısı kaç olur?",
      choices: ["3", "5", "7", "9", "14"],
      answer: 2,
      why: "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O. Kontrol: C 4 = 4, H 12 = 12, O 14 = 4·2 + 6 = 14. Katsayılar 2, 7, 4, 6 olup daha fazla sadeleşmez."
    },
    {
      q: "Aşağıdaki tepkime–tür eşleştirmelerinden hangisi **yanlıştır**?",
      choices: [
        "CaCO₃ → CaO + CO₂ : Analiz",
        "N₂ + 3H₂ → 2NH₃ : Sentez",
        "CH₄ + 2O₂ → CO₂ + 2H₂O : Yanma",
        "HNO₃ + KOH → KNO₃ + H₂O : Asit–baz",
        "Pb(NO₃)₂(suda) + 2KI(suda) → PbI₂(k) + 2KNO₃(suda) : Analiz"
      ],
      answer: 4,
      why: "İki sulu çözelti karıştırıldığında suda az çözünen sarı PbI₂ katısı oluşur; bu bir çözünme–çökelme tepkimesidir, analiz değildir."
    },
    {
      q: "Kamp ocaklarında kullanılan bütan gazı (C₄H₁₀) tam olarak yandığında CO₂ ve H₂O oluşur:\n\n`2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O`\n\n0,4 mol bütanın tamamen yanması için kaç mol O₂ gerekir?",
      choices: ["2,6", "1,3", "5,2", "0,4", "3,2"],
      answer: 0,
      why: "Katsayılara göre 2 mol bütan 13 mol O₂ ile yanar. 0,4 mol bütan için 0,4 · 13 / 2 = 2,6 mol O₂ gerekir."
    },
    {
      q: "Bir öğrenci gümüş nitrat ve sodyum klorür çözeltilerini (ikisi de berrak ve renksiz) karıştırıyor ve beyaz bir katının dibe çöktüğünü gözlemliyor. Bu olayla ilgili aşağıdakilerden hangisi doğrudur?",
      choices: [
        "Fiziksel bir değişimdir.",
        "Dibe çöken katı sodyum nitrattır.",
        "Bir yanma tepkimesidir.",
        "Çözünme–çökelme tepkimesidir; çöken katı gümüş klorürdür (AgCl).",
        "Tepkimede atom sayısı korunmaz."
      ],
      answer: 3,
      why: "Ag⁺ ve Cl⁻ iyonları suda az çözünen AgCl katısını oluşturur; katı oluşumu kimyasal değişimin kanıtıdır. Sodyum nitrat suda çözünmüş olarak kalır."
    },
    {
      q: "N₂ + 3H₂ → 2NH₃ tepkimesine göre 2 mol N₂ ile 3 mol H₂ tam verimle tepkimeye giriyor. En fazla kaç mol NH₃ oluşur?",
      choices: ["1", "2", "3", "4", "6"],
      answer: 1,
      why: "3 mol H₂ yalnızca 1 mol N₂ ile birleşir; H₂ sınırlayıcı bileşendir. 3 mol H₂'den 2 mol NH₃ oluşur ve 1 mol N₂ artar. 4 diyen, azotun tamamının harcandığını varsaymıştır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Kimyasal Tepkimeler",
      subtitle: "Atomlar yeniden düzenleniyor",
      say: "Merhaba! Bu derste kimyasal tepkimelerin nasıl gösterildiğini, denklemleri nasıl denkleştireceğimizi ve tepkime türlerini öğreneceğiz. Son olarak denklemleri kullanarak basit hesaplamalar yapacağız. Örneklerimiz hava yastığından kamp ocağına kadar günlük hayattan gelecek."
    },
    {
      type: "compare",
      title: "Ne korunur?",
      left: { label: "Korunur", items: ["Atom türü ve sayısı", "Toplam kütle", "Toplam yük"] },
      right: { label: "Korunmayabilir", items: ["Molekül sayısı", "Mol sayısı", "Gaz hacmi"] },
      say: "Bir tepkimede atomlar yok olmaz, yalnızca yeniden düzenlenir. Bu yüzden atom türü, atom sayısı, toplam kütle ve yük korunur. Ancak molekül sayısı, mol sayısı ve gaz hacmi değişebilir. Bu ayrım TYT'nin sevdiği bir ayrıntıdır."
    },
    {
      type: "steps",
      title: "Denkleştirme",
      items: ["Yalnızca katsayıları değiştir", "Önce metaller, sonra ametaller", "En son hidrojen ve oksijen", "Katsayıları en küçük tam sayıya indir"],
      say: "Denkleştirirken formüllerdeki küçük sayılara asla dokunma, yalnızca başa katsayı yaz. Önce metalleri, sonra diğer ametalleri, en son hidrojen ve oksijeni eşitle. Sonunda katsayıları en küçük tam sayılara indirdiğinden emin ol."
    },
    {
      type: "bullets",
      title: "Tepkime türleri",
      items: ["Yanma: oksijenle tepkime", "Sentez: birleşme", "Analiz: ayrışma", "Asit–baz: tuz ve su oluşur", "Çözünme–çökelme: katı çöker"],
      say: "Yanma, bir maddenin oksijenle tepkimesidir. Sentezde maddeler birleşir, analizde bir bileşik parçalanır. Asit ile baz tepkimeye girince tuz ve su oluşur. İki çözelti karıştırılınca dibe katı çöküyorsa bu bir çözünme çökelme tepkimesidir."
    },
    {
      type: "formula",
      title: "Katsayı = mol oranı",
      formula: "N₂ + 3H₂ → 2NH₃",
      note: "1 mol : 3 mol : 2 mol",
      say: "Denklemdeki katsayılar bize mol oranını verir. Bir mol azot, üç mol hidrojenle birleşir ve iki mol amonyak oluşur. Ama dikkat, katsayılar kütle oranı değildir. Hesaplamaya başlamadan önce verilen her şeyi mole çevirmelisin."
    },
    {
      type: "example",
      title: "Hava yastığı",
      q: "13 g NaN₃ ayrışıyor: 2NaN₃ → 2Na + 3N₂. Kaç mol N₂ oluşur? (NaN₃ = 65 g/mol)",
      a: "13 / 65 = 0,2 mol NaN₃ → 0,2 · 3 / 2 = 0,3 mol N₂",
      say: "Önce kütleyi mole çeviriyoruz: on üçü altmış beşe bölünce sıfır virgül iki mol eder. İki mol sodyum azürden üç mol azot oluşuyor. O hâlde sıfır virgül iki molden sıfır virgül üç mol azot gazı çıkar ve hava yastığı anında şişer."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Alt simge değişmez, katsayı değişir", "Katsayılar mol oranıdır", "Önce biten madde sınırlayıcıdır", "Azotun yanması ısı alır"],
      say: "Özetleyelim: Denkleştirirken yalnızca katsayıları değiştir. Katsayılar mol oranını verir. İki girenin miktarı verilmişse önce hangisinin bittiğini bul. Bir de istisnayı unutma: Azotun yanması ısı alır. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "kimya",
  id: "kim-u5",
  order: 104,
  title: "Karışımlar ve Çözeltiler",
  grade: 10,
  maarif: "Kimya 10. sınıf, 2. tema: Çeşitlilik"
});

TYT.topic({
  unit: "kim-u5",
  id: "kim-karisimlar",
  title: "Karışımlar, Çözeltiler ve Ayırma Yöntemleri",
  minutes: 55,
  level: 2,
  freq: 3,
  summary: "Homojen ve heterojen karışımları, çözünme olayını, çözünürlüğü etkileyen faktörleri, kütlece yüzde ve ppm derişimlerini ve karışımları ayırma yöntemlerini öğreneceksin.",
  goals: [
    "Karışımları görünüş ve tanecik boyutuna göre sınıflandırır.",
    "Çözünürlüğe sıcaklık, basınç ve madde cinsinin etkisini veriler üzerinden yorumlar.",
    "Kütlece yüzde ve ppm derişimlerini hesaplar.",
    "Bir karışım için uygun ayırma yöntemini ayırt edici özelliğe göre seçer."
  ],
  sections: [
    {
      h: "Karışım nedir?",
      body: "Karışım, iki ya da daha fazla maddenin **kimliklerini kaybetmeden**, belirli bir oran olmaksızın bir araya gelmesidir. Bileşenler fiziksel yöntemlerle ayrılabilir. Karışımların erime ve kaynama noktaları sabit değildir; hâl değişimi sırasında sıcaklık değişir.\n\n- **Homojen karışım (çözelti):** Her yerinde aynı özelliği gösterir. Tuzlu su, şekerli su, hava ve alaşımlar (pirinç: bakır + çinko; bronz: bakır + kalay; çelik: demir + karbon) örnektir.\n- **Heterojen karışım:** Bileşenler her yerde aynı dağılmamıştır. **Süspansiyon** katının sıvıda (tebeşir tozu ve su), **emülsiyon** sıvının sıvıda (zeytinyağı ve su, mayonez), **aerosol** sıvı ya da katının gazda (sis, duman, sprey) dağılmasıyla oluşur.\n- **Kolloid:** Tanecik boyutu çözelti ile süspansiyon arasında (yaklaşık 1–1000 nm) olan karışımlardır; süt, jöle ve sis örnektir. Bir ışık demeti kolloidden geçerken yolu görünür (**Tyndall etkisi**)."
    },
    {
      h: "Çözünme ve çözünürlük",
      body: "Çözeltide miktarı çok olan bileşene **çözücü**, az olana **çözünen** denir. Çözünme sırasında çözücü ve çözünen tanecikleri arasında yeni etkileşimler oluşur. Genel kural **\"benzer benzeri çözer\"**: İyonik ve polar maddeler (tuz, şeker, alkol) suda; apolar maddeler (yağ, iyot) benzin gibi apolar çözücülerde iyi çözünür.\n\n**Çözünürlük**, belirli sıcaklık ve basınçta 100 g çözücüde çözünebilen en fazla madde kütlesidir. Bu sınıra ulaşmış çözelti **doymuş**, ulaşmamış çözelti **doymamıştır**. Sınırdan fazla çözünen madde geçici olarak çözeltide tutuluyorsa çözelti **aşırı doymuştur**.\n\n| Etken | Katıların sudaki çözünürlüğü | Gazların sudaki çözünürlüğü |\n| --- | --- | --- |\n| Sıcaklık artışı | Genellikle artar | Azalır |\n| Basınç artışı | Etkisiz | Artar |\n\nGazoz ısındığında gazını hızla kaybeder; yazın ısınan göllerde çözünmüş oksijen azaldığı için balık ölümleri görülebilir.\n\n> Dikkat: Karıştırmak ve katıyı toz hâline getirmek **çözünme hızını** artırır ama **çözünürlüğü değiştirmez**."
    },
    {
      h: "Derişim: kütlece yüzde ve ppm",
      body: "Derişim, belirli miktardaki çözeltide ne kadar çözünen bulunduğunu gösterir.\n\n`Kütlece % = (çözünen kütlesi / çözelti kütlesi) · 100`\n\n`ppm = (çözünen kütlesi / çözelti kütlesi) · 10⁶`\n\nÇözelti kütlesi = çözücü kütlesi + çözünen kütlesi. Örneğin 40 g şeker 160 g suda çözülürse çözelti 200 g olur ve derişim %20'dir.\n\n**ppm** (milyonda bir kısım) çok seyreltik çözeltiler için kullanılır: içme suyundaki florür ve nitrat, ağır metaller, havadaki kirleticiler. Sulu çözeltilerde 1 ppm yaklaşık 1 mg/L'dir; kütle olarak 1 kg çözeltideki miligram sayısı da doğrudan ppm değerini verir.\n\nÇözeltiye su eklenirse (seyreltme) çözünen kütlesi değişmez, derişim azalır. İki çözelti karıştırılırsa çözünen kütleleri ve çözelti kütleleri ayrı ayrı toplanır."
    },
    {
      h: "Ayırma yöntemleri",
      body: "Karışımlar, bileşenlerin **farklı olan bir özelliğinden** yararlanılarak ayrılır.\n\n| Ayırt edici özellik | Yöntem | Örnek |\n| --- | --- | --- |\n| Tanecik boyutu | Süzme, eleme | Kum–su, un–kepek |\n| Yoğunluk | Ayırma hunisi, santrifüj, yüzdürme | Zeytinyağı–su, kanın bileşenleri |\n| Kaynama noktası | Basit damıtma, ayrımsal damıtma | Tuzlu sudan saf su, ham petrol |\n| Çözünürlük | Suda çözüp süzme, kristallendirme, özütleme | Tuz–kum, çay demleme |\n| Manyetik özellik | Mıknatısla ayırma | Demir tozu–kükürt |\n\nDeniz suyundan tuz, suyun **buharlaştırılmasıyla** elde edilir. Ham petrol rafinerilerde **ayrımsal damıtmayla** benzin, gaz yağı ve mazot gibi kesimlere ayrılır.\n\n> İpucu: Tuz–kum karışımında önce su eklenir (tuz çözünür), sonra süzülür (kum ayrılır), en son süzüntüdeki su buharlaştırılır (tuz kalır)."
    }
  ],
  keyPoints: [
    "Karışımda bileşenler özelliklerini korur; erime ve kaynama noktası sabit değildir.",
    "Homojen karışım = çözelti; süspansiyon katı–sıvı, emülsiyon sıvı–sıvı heterojen karışımdır.",
    "Benzer benzeri çözer: İyonik ve polar maddeler suda, apolar maddeler apolar çözücülerde çözünür.",
    "Sıcaklık artınca katıların çözünürlüğü genellikle artar, gazlarınki azalır.",
    "Basınç yalnızca gazların çözünürlüğünü artırır.",
    "Karıştırma ve toz hâline getirme çözünürlüğü değil, çözünme hızını artırır.",
    "Kütlece % = (m çözünen / m çözelti) · 100; ppm = (m çözünen / m çözelti) · 10⁶.",
    "Ayırma yöntemi, bileşenlerin farklı olan özelliğine göre seçilir."
  ],
  pitfalls: [
    "Derişim hesabında çözelti kütlesi yerine çözücü kütlesini kullanmak.",
    "Karıştırmanın çözünürlüğü artırdığını sanmak.",
    "Gazların çözünürlüğünün de sıcaklıkla arttığını düşünmek.",
    "Zeytinyağı–su karışımını süzerek ayırmaya çalışmak; ayırma hunisi gerekir.",
    "Alaşımları bileşik sanmak; alaşımlar homojen karışımdır."
  ],
  examples: [
    {
      q: "Kütlece %10'luk 200 g tuzlu su ile kütlece %30'luk 300 g tuzlu su karıştırılıyor. Oluşan çözeltinin kütlece yüzde derişimi kaçtır?",
      a: "Birinci çözeltideki tuz: 200 · 10 / 100 = 20 g.\n\nİkinci çözeltideki tuz: 300 · 30 / 100 = 90 g.\n\nToplam tuz 110 g, toplam çözelti 500 g.\n\n`Kütlece % = 110 / 500 · 100 = %22`\n\nSonuç iki derişimin arasındadır ve kütlesi fazla olan %30'luk çözeltiye daha yakındır."
    },
    {
      q: "Bir su arıtma tesisinde alınan 5 kg'lık su örneğinde 0,02 g nitrat bulunuyor. Nitrat derişimi kaç ppm'dir? İçme suyu için nitrat sınırı 50 mg/L olduğuna göre bu su uygun mudur?",
      a: "Birimleri eşitle: 5 kg = 5000 g.\n\n`ppm = 0,02 / 5000 · 10⁶ = 4 ppm`\n\nSulu çözeltide 4 ppm yaklaşık 4 mg/L'dir. Bu değer 50 mg/L sınırının çok altında olduğu için su, nitrat bakımından içmeye uygundur."
    }
  ],
  quiz: [
    {
      q: "60 g yemek tuzu 240 g suda tamamen çözülüyor. Oluşan çözeltinin kütlece yüzde derişimi kaçtır?",
      choices: ["%15", "%25", "%30", "%20", "%24"],
      answer: 3,
      why: "Çözelti kütlesi 60 + 240 = 300 gramdır. Kütlece % = 60 / 300 · 100 = %20. %25 bulan, çözelti yerine çözücü kütlesini (240 g) kullanmıştır."
    },
    {
      q: "Bir şehrin şebeke suyundan alınan 2 kg'lık örnekte 3 mg florür iyonu bulunuyor. Bu sudaki florür derişimi kaç ppm'dir?",
      choices: ["0,15", "3", "1,5", "15", "0,6"],
      answer: 2,
      why: "3 mg = 0,003 g; 2 kg = 2000 g. ppm = 0,003 / 2000 · 10⁶ = 1,5. Kısa yol: 1 kg çözeltideki miligram sayısı doğrudan ppm verir; 3 / 2 = 1,5."
    },
    {
      q: "Tabloda KNO₃'ün farklı sıcaklıklardaki çözünürlüğü verilmiştir.\n\n| Sıcaklık (°C) | 20 | 60 |\n| --- | --- | --- |\n| Çözünürlük (g / 100 g su) | 32 | 110 |\n\n60 °C'de 100 g su ile hazırlanan doymuş KNO₃ çözeltisi 20 °C'ye soğutuluyor. Kaç gram KNO₃ katısı dibe çöker?",
      choices: ["32", "110", "142", "55", "78"],
      answer: 4,
      why: "60 °C'de 100 g suda 110 g KNO₃ çözünmüştür. 20 °C'de aynı su yalnızca 32 g KNO₃ çözebilir. Fazlası çöker: 110 − 32 = 78 g."
    },
    {
      q: "Yaz aylarında sıcaklığın arttığı bir gölde çok sayıda balığın su yüzeyine çıkarak öldüğü gözleniyor. Bu durumun en olası kimyasal açıklaması aşağıdakilerden hangisidir?",
      choices: [
        "Sıcaklık arttıkça sudaki oksijenin çözünürlüğü azalır.",
        "Sıcaklık arttıkça sudaki oksijenin çözünürlüğü artar.",
        "Basınç arttıkça gazların çözünürlüğü azalır.",
        "Isınan suda tuzların çözünürlüğü azalır.",
        "Suyun kaynama noktası düşer."
      ],
      answer: 0,
      why: "Gazların sudaki çözünürlüğü sıcaklık arttıkça azalır. Isınan gölde çözünmüş oksijen miktarı düşer ve balıklar yeterli oksijen alamaz."
    },
    {
      q: "Aşağıdaki karışım–ayırma yöntemi eşleştirmelerinden hangisi **uygun değildir**?",
      choices: [
        "Ham petrol – ayrımsal damıtma",
        "Zeytinyağı ve su – süzme",
        "Demir tozu ve kükürt tozu – mıknatısla ayırma",
        "Deniz suyundan tuz elde etme – buharlaştırma",
        "Kanın bileşenleri – santrifüj"
      ],
      answer: 1,
      why: "Zeytinyağı ve su birbiri içinde çözünmeyen, yoğunlukları farklı iki sıvıdır; süzgeç kâğıdından ikisi de geçer. Bu karışım ayırma hunisiyle ayrılır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Karışımlar",
      subtitle: "Çözeltiler ve ayırma yöntemleri",
      say: "Merhaba! Bu derste karışım türlerini, çözünmeyi ve çözünürlüğü, derişim hesaplarını ve karışımları nasıl ayırdığımızı öğreneceğiz. Mutfaktan su arıtma tesisine kadar pek çok örnek göreceğiz ve tablo okuma becerimizi geliştireceğiz."
    },
    {
      type: "compare",
      title: "Homojen ve heterojen",
      left: { label: "Homojen (çözelti)", items: ["Her yeri aynı özellikte", "Tuzlu su, hava", "Pirinç, bronz, çelik"] },
      right: { label: "Heterojen", items: ["Bileşenler ayırt edilir", "Süspansiyon: tebeşir ve su", "Emülsiyon: zeytinyağı ve su", "Aerosol: sis, duman"] },
      say: "Homojen karışımlar her yerinde aynı özelliği gösterir; bunlara çözelti diyoruz. Tuzlu su, hava ve alaşımlar örnektir. Heterojen karışımlarda ise bileşenler ayırt edilebilir. Katı sıvıda dağılırsa süspansiyon, sıvı sıvıda dağılırsa emülsiyon oluşur."
    },
    {
      type: "compare",
      title: "Çözünürlüğü ne etkiler?",
      left: { label: "Katılar", items: ["Sıcaklık artınca genellikle artar", "Basınç etkisiz"] },
      right: { label: "Gazlar", items: ["Sıcaklık artınca azalır", "Basınç artınca artar"] },
      say: "Katıların sudaki çözünürlüğü sıcaklık arttıkça genellikle artar. Gazlarınki ise azalır; bu yüzden ılık gazoz çabuk gazını kaybeder. Basınç yalnızca gazları etkiler. Unutma, karıştırmak çözünürlüğü değil, yalnızca çözünme hızını değiştirir."
    },
    {
      type: "formula",
      title: "Derişim",
      formula: "Kütlece % = (m çözünen / m çözelti) · 100",
      note: "ppm: aynı oran · 10⁶ (sulu çözeltide yaklaşık mg/L)",
      say: "Kütlece yüzdeyi bulmak için çözünen kütlesini çözelti kütlesine bölüp yüzle çarparız. Çok seyreltik çözeltilerde milyonda bir kısım birimini kullanırız; bu kez oranı bir milyonla çarparız. Paydada çözücünün değil, çözeltinin kütlesi olduğunu unutma."
    },
    {
      type: "example",
      title: "Karıştırma sorusu",
      q: "%10'luk 200 g ile %30'luk 300 g tuzlu su karışırsa derişim kaç olur?",
      a: "Tuz: 20 + 90 = 110 g; çözelti: 500 g → %22",
      say: "Önce her çözeltideki tuzu bul: yirmi gram ve doksan gram. Toplam yüz on gram tuz, beş yüz gram çözeltide bulunur. Yüz onu beş yüze bölüp yüzle çarpınca yüzde yirmi iki buluruz."
    },
    {
      type: "bullets",
      title: "Ayırma yöntemleri",
      items: ["Tanecik boyutu: süzme", "Yoğunluk: ayırma hunisi, santrifüj", "Kaynama noktası: damıtma", "Çözünürlük: kristallendirme, özütleme", "Manyetik özellik: mıknatıs"],
      say: "Karışımları ayırırken bileşenlerin farklı olan özelliğine bakarız. Tanecik boyutu farklıysa süzeriz, yoğunluk farklıysa ayırma hunisi ya da santrifüj kullanırız. Kaynama noktası farkından damıtmayla, çözünürlük farkından kristallendirmeyle yararlanırız."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Benzer benzeri çözer", "Gazlar sıcakta az çözünür", "Paydada çözelti kütlesi", "Ayırmada farklı olan özelliği bul"],
      say: "Özetleyelim: Benzer benzeri çözer. Gazların çözünürlüğü sıcaklık artınca azalır. Derişim hesabında paydaya çözelti kütlesini yaz. Ayırma sorularında ise önce bileşenlerin hangi özelliğinin farklı olduğunu bul. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "kimya",
  id: "kim-u6",
  order: 105,
  title: "Asitler, Bazlar ve Tuzlar",
  grade: 10,
  maarif: null
});

TYT.topic({
  unit: "kim-u6",
  id: "kim-asit-baz-tuz",
  title: "Asitler, Bazlar ve Tuzlar",
  minutes: 55,
  level: 2,
  freq: 3,
  summary: "Asit ve bazların tanımlarını ve özelliklerini, pH ölçeğini, nötrleşme tepkimesini ve tuzları, günlük hayattaki asit ve bazları ve metallerin asit ve bazlarla tepkimelerini öğreneceksin.",
  goals: [
    "Asit ve bazları sulu çözeltideki iyonlara ve özelliklerine göre ayırt eder.",
    "pH değerlerinden çözeltilerin asitlik ve bazlık derecelerini karşılaştırır.",
    "Nötrleşme tepkimesinde gereken asit ya da baz miktarını hesaplar.",
    "Metallerin asit ve bazlarla tepkimelerini aktifliklerine göre yorumlar."
  ],
  sections: [
    {
      h: "Asit ve baz nedir?",
      body: "**Arrhenius** tanımına göre:\n\n- **Asit**, suda çözündüğünde H⁺ iyonu derişimini artıran maddedir (H⁺ suda H₃O⁺ olarak bulunur): `HCl(suda) → H⁺(suda) + Cl⁻(suda)`\n- **Baz**, suda çözündüğünde OH⁻ iyonu derişimini artıran maddedir: `NaOH(k) → Na⁺(suda) + OH⁻(suda)`\n\nAmonyak (NH₃) yapısında OH bulunmadığı hâlde bazdır, çünkü suyla tepkimeye girerek OH⁻ oluşturur: `NH₃ + H₂O ⇌ NH₄⁺ + OH⁻`. **Brønsted–Lowry** tanımı daha geniştir: Asit proton (H⁺) veren, baz proton alan türdür.\n\nAmetal oksitlerinin çoğu (CO₂, SO₂) suyla asit, aktif metal oksitleri (Na₂O, CaO) baz oluşturur. Suda tamamen iyonlaşan HCl, HNO₃ ve H₂SO₄ **kuvvetli asit**, az iyonlaşan asetik asit (CH₃COOH) ve karbonik asit **zayıf asittir**. NaOH ve KOH kuvvetli, NH₃ zayıf bazdır."
    },
    {
      h: "Özellikler ve pH",
      body: "| Asitler | Bazlar |\n| --- | --- |\n| Tatları ekşidir. | Tatları acıdır, ele kayganlık hissi verir. |\n| Mavi turnusol kâğıdını kırmızıya çevirir. | Kırmızı turnusol kâğıdını maviye çevirir. |\n| Fenolftaleini renksiz bırakır. | Fenolftaleini pembeye çevirir. |\n| Sulu çözeltileri elektriği iletir. | Sulu çözeltileri elektriği iletir. |\n| Karbonatlarla CO₂ gazı oluşturur. | Yağlarla sabun oluşturur. |\n\n> Dikkat: Laboratuvarda hiçbir madde tadılmaz; bu özellikler günlük hayattaki deneyimlerden bilinir.\n\n**pH**, çözeltinin asitlik ya da bazlık derecesini gösteren ölçektir. 25 °C'de pH 7 **nötr**, pH < 7 **asidik**, pH > 7 **baziktir**. pH bir birim azaldığında H⁺ derişimi **10 kat** artar. 25 °C'de pH + pOH = 14'tür.\n\n| Madde | Yaklaşık pH |\n| --- | --- |\n| Mide özsuyu | 1–2 |\n| Limon suyu | 2 |\n| Sirke | 3 |\n| Saf su | 7 |\n| Kan | 7,4 |\n| Yemek sodası çözeltisi | 8–9 |\n| Çamaşır suyu | 11–13 |\n\nKırmızı lahana suyu gibi doğal göstergeler, pH değerine göre farklı renk alır."
    },
    {
      h: "Nötrleşme ve tuzlar",
      body: "Asit ile baz tepkimeye girdiğinde **tuz ve su** oluşur; bu tepkimeye **nötrleşme** denir ve ısı açığa çıkar.\n\n`HCl + NaOH → NaCl + H₂O`     Net: `H⁺ + OH⁻ → H₂O`\n\n**Tuz**, bazın katyonu ile asidin anyonundan oluşan iyonik bileşiktir: NaCl, KNO₃, CaCO₃, NH₄Cl. Tam nötrleşme için asidin verdiği H⁺ mol sayısı, bazın verdiği OH⁻ mol sayısına eşit olmalıdır. Örneğin 1 mol H₂SO₄ 2 mol H⁺ verir ve 2 mol NaOH ile tam nötrleşir.\n\n> Dikkat: Nötrleşme sonunda çözeltinin pH değeri her zaman 7 olmaz. Kuvvetli asit ile kuvvetli bazın tam nötrleşmesinde pH 7'dir; ancak NH₄Cl gibi tuzlar asidik, Na₂CO₃ gibi tuzlar bazik özellik gösterir."
    },
    {
      h: "Günlük hayatta asit ve bazlar",
      body: "- **Mide ekşimesi:** Midedeki fazla asidi nötrleştirmek için Mg(OH)₂, Al(OH)₃ ya da NaHCO₃ içeren antiasitler kullanılır.\n- **Tarım:** Asidik topraklar kireçle (CaO, Ca(OH)₂) iyileştirilir.\n- **Temizlik:** Kireç çözücüler asit (HCl), lavabo açıcılar kuvvetli baz (NaOH) içerir. Sabunlar bazik özellik gösterir.\n- **Asit yağmurları:** Fosil yakıtlardan çıkan SO₂ ve azot oksitleri yağmur suyunu asitleştirir. Asit yağmuru mermer ve kireç taşından yapılmış yapıları aşındırır: `CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂`\n- Gazlı içeceklerde karbonik asit, sirkede asetik asit, limonda sitrik asit bulunur."
    },
    {
      h: "Metallerle tepkimeler",
      body: "- **Aktif metaller** (Na, K, Mg, Ca, Al, Zn, Fe gibi) asitlerle tepkimeye girerek tuz ve **H₂ gazı** oluşturur: `Zn + 2HCl → ZnCl₂ + H₂`\n- **Yarı soy metaller** (Cu, Hg, Ag) HCl gibi asitlerle H₂ oluşturmaz. HNO₃ ve derişik H₂SO₄ gibi oksijenli asitlerle tepkimeye girer; bu sırada H₂ yerine NO, NO₂ ya da SO₂ gazı çıkar.\n- **Soy metaller** (Au, Pt) yalnızca **kral suyunda** çözünür.\n- **Amfoter metaller** (Al, Zn) hem asitlerle hem de kuvvetli bazlarla tepkimeye girerek H₂ gazı oluşturur: `Zn + 2NaOH → Na₂ZnO₂ + H₂`\n\nAlüminyum kaplarda limonlu ya da sirkeli yiyeceklerin uzun süre bekletilmemesinin nedeni, asidin metali aşındırmasıdır."
    }
  ],
  keyPoints: [
    "Arrhenius: Asit suda H⁺, baz suda OH⁻ derişimini artırır; NH₃ OH içermediği hâlde bazdır.",
    "Asitler mavi turnusolü kırmızıya, bazlar kırmızı turnusolü maviye çevirir; fenolftalein bazda pembedir.",
    "25 °C'de pH 7 nötrdür; pH bir birim azalırsa H⁺ derişimi 10 kat artar.",
    "Asit + baz → tuz + su; tam nötrleşmede H⁺ mol sayısı = OH⁻ mol sayısı.",
    "Aktif metal + asit → tuz + H₂; Cu, Hg ve Ag, HCl ile H₂ oluşturmaz.",
    "Al ve Zn amfoterdir: Hem asitle hem kuvvetli bazla H₂ oluşturur.",
    "Au ve Pt yalnızca kral suyunda çözünür."
  ],
  pitfalls: [
    "pH farkını doğrusal sanmak: pH değeri 2 olan çözeltinin H⁺ derişimi, pH değeri 4 olanınkinin 2 katı değil 100 katıdır.",
    "Her nötrleşme sonunda pH değerinin 7 olduğunu düşünmek.",
    "H₂SO₄ ve Ca(OH)₂ gibi maddelerin molü başına 2 mol H⁺ ya da OH⁻ verdiğini unutmak.",
    "Bakır ve gümüşün HCl ile H₂ gazı oluşturduğunu sanmak.",
    "Yapısında OH bulunmadığı için NH₃'ün baz olmadığını düşünmek."
  ],
  examples: [
    {
      q: "9,8 g H₂SO₄ içeren çözeltiyi tam nötrleştirmek için kaç mol NaOH gerekir? Kaç gram tuz oluşur? (H = 1, O = 16, Na = 23, S = 32)",
      a: "M(H₂SO₄) = 2·1 + 32 + 4·16 = 98 g/mol → n = 9,8 / 98 = 0,1 mol.\n\nHer H₂SO₄ 2 H⁺ verir: 0,2 mol H⁺. Tam nötrleşme için 0,2 mol OH⁻, yani **0,2 mol NaOH** gerekir.\n\n`H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O`\n\n0,1 mol Na₂SO₄ oluşur. M(Na₂SO₄) = 2·23 + 32 + 4·16 = 142 g/mol → 0,1 · 142 = **14,2 g** tuz."
    },
    {
      q: "Bir öğrenci bakır, çinko ve altın levhaları ayrı ayrı HCl ve NaOH çözeltilerine atıyor. Hangi kaplarda gaz çıkışı gözlenir?",
      a: "- **Çinko** aktif bir metaldir; HCl ile H₂ gazı oluşturur. Amfoter olduğu için NaOH ile de H₂ verir.\n- **Bakır** yarı soy metaldir; HCl ile H₂ oluşturmaz, NaOH ile de tepkime vermez.\n- **Altın** soy metaldir; ikisiyle de tepkime vermez.\n\nGaz çıkışı yalnızca çinkonun bulunduğu iki kapta gözlenir."
    }
  ],
  quiz: [
    {
      q: "Bazı maddelerin yaklaşık pH değerleri tabloda verilmiştir.\n\n| Madde | Limon suyu | Sirke | Saf su | Deniz suyu | Çamaşır suyu |\n| --- | --- | --- | --- | --- | --- |\n| pH | 2 | 3 | 7 | 8 | 12 |\n\nBuna göre aşağıdakilerden hangisi doğrudur?",
      choices: [
        "Sirke, limon suyundan daha asidiktir.",
        "Deniz suyu asidiktir.",
        "Çamaşır suyu mavi turnusol kâğıdını kırmızıya çevirir.",
        "Saf suya bir miktar sirke eklenirse pH değeri artar.",
        "Limon suyundaki H⁺ derişimi, sirkedekinin 10 katıdır."
      ],
      answer: 4,
      why: "pH bir birim azaldığında H⁺ derişimi 10 kat artar. Limon suyunun pH değeri sirkeninkinden 1 birim küçük olduğu için H⁺ derişimi 10 kat fazladır. Deniz suyu ve çamaşır suyu baziktir; saf suya asit eklenirse pH değeri azalır."
    },
    {
      q: "0,4 mol HCl içeren bir çözeltiyi tam nötrleştirmek için kaç gram Ca(OH)₂ gerekir? (Ca = 40, O = 16, H = 1)",
      choices: ["7,4", "14,8", "29,6", "22,2", "37"],
      answer: 1,
      why: "Her Ca(OH)₂ 2 OH⁻ verir. 0,4 mol H⁺ için 0,4 mol OH⁻, yani 0,2 mol Ca(OH)₂ gerekir. M = 40 + 2·(16 + 1) = 74 g/mol → 0,2 · 74 = 14,8 g. 29,6 bulan, bazın 2 OH⁻ verdiğini hesaba katmamıştır."
    },
    {
      q: "Aşağıdaki metallerden hangisi hem HCl hem de NaOH çözeltisiyle tepkimeye girerek H₂ gazı oluşturur?",
      choices: ["Cu", "Ag", "Au", "Zn", "Mg"],
      answer: 3,
      why: "Çinko amfoter bir metaldir; hem asitlerle hem kuvvetli bazlarla H₂ oluşturur. Magnezyum asitlerle H₂ verir ama bazlarla tepkimeye girmez. Bakır ve gümüş yarı soy, altın soy metaldir."
    },
    {
      q: "Mide ekşimesi yaşayan bir kişiye eczacı, midedeki fazla asidi nötrleştirecek bir ilaç öneriyor. Bu ilacın etken maddesi aşağıdakilerden hangisi olabilir?",
      choices: ["HCl", "CH₃COOH", "Mg(OH)₂", "NaCl", "H₂CO₃"],
      answer: 2,
      why: "Midedeki fazla HCl, bazik bir maddeyle nötrleştirilir. Mg(OH)₂ suda az çözündüğü için mideye zarar vermeden asidi nötrleştiren bir bazdır. HCl, CH₃COOH ve H₂CO₃ asittir; NaCl ise nötr bir tuzdur."
    },
    {
      q: "Aşağıdaki özelliklerden hangisi bazlara aittir, asitlerde görülmez?",
      choices: [
        "Fenolftaleinin rengini pembeye çevirme",
        "Sulu çözeltisinin elektriği iletmesi",
        "Mavi turnusol kâğıdını kırmızıya çevirme",
        "Aktif metallerle H₂ gazı oluşturma",
        "Karbonatlarla CO₂ gazı oluşturma"
      ],
      answer: 0,
      why: "Fenolftalein bazik ortamda pembe olur. Elektrik iletkenliği hem asitlerin hem bazların sulu çözeltilerinde görülür. Mavi turnusolü kırmızıya çevirme, aktif metallerle H₂ ve karbonatlarla CO₂ oluşturma asitlerin özelliğidir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Asitler, Bazlar ve Tuzlar",
      subtitle: "Ekşiden kaygana",
      say: "Merhaba! Bu derste asit ve bazları tanıyacak, pe ha ölçeğini yorumlayacak ve nötrleşme tepkimesini öğreneceğiz. Son olarak metallerin asit ve bazlarla nasıl tepkimeye girdiğini göreceğiz."
    },
    {
      type: "compare",
      title: "Asit ve baz",
      left: { label: "Asit", items: ["Suda H⁺ derişimini artırır", "Mavi turnusol → kırmızı", "pH < 7", "Ekşi tat"] },
      right: { label: "Baz", items: ["Suda OH⁻ derişimini artırır", "Kırmızı turnusol → mavi", "pH > 7", "Acı tat, kayganlık"] },
      say: "Asitler suda hidrojen iyonu, bazlar hidroksit iyonu derişimini artırır. Asitler mavi turnusolü kırmızıya, bazlar kırmızı turnusolü maviye çevirir. Asitlerin pe ha değeri yediden küçük, bazlarınki yediden büyüktür."
    },
    {
      type: "bullets",
      title: "pH ölçeği",
      items: ["7 nötr; küçükse asidik, büyükse bazik", "1 birim fark = 10 kat H⁺ farkı", "Mide özsuyu 1–2, kan yaklaşık 7,4", "Çamaşır suyu 11–13"],
      say: "Pe ha ölçeğinde yedi nötr noktadır. Yediden küçük değerler asidik, büyük değerler baziktir. Önemli bir ayrıntı: Pe ha bir birim azalırsa hidrojen iyonu derişimi on kat artar. Yani pe ha değeri iki olan limon suyu, üç olan sirkeden on kat daha asidiktir."
    },
    {
      type: "formula",
      title: "Nötrleşme",
      formula: "Asit + Baz → Tuz + Su",
      note: "Net: H⁺ + OH⁻ → H₂O (ısı açığa çıkar)",
      say: "Asit ile baz tepkimeye girince tuz ve su oluşur ve ısı açığa çıkar. Tam nötrleşme için asidin verdiği hidrojen iyonu sayısı, bazın verdiği hidroksit iyonu sayısına eşit olmalıdır. Sülfürik asidin her molünün iki mol hidrojen iyonu verdiğini unutma."
    },
    {
      type: "bullets",
      title: "Günlük hayatta",
      items: ["Antiasit mide asidini nötrleştirir", "Kireç asidik toprağı düzeltir", "Kireç çözücü asit, lavabo açıcı baz", "Asit yağmuru mermeri aşındırır"],
      say: "Mide ekşimesinde kullandığımız antiasitler bazik maddeler içerir. Çiftçiler asidik toprağı kireçle düzeltir. Kireç çözücüler asit, lavabo açıcılar ise kuvvetli baz içerir. Asit yağmurları da mermerden yapılmış tarihî yapıları zamanla aşındırır."
    },
    {
      type: "compare",
      title: "Metaller ve asitler",
      left: { label: "Asitle H₂ verir", items: ["Aktif metaller: Mg, Zn, Fe", "Amfoter Al ve Zn bazla da verir"] },
      right: { label: "Asitle H₂ vermez", items: ["Yarı soy: Cu, Hg, Ag", "Soy: Au, Pt (kral suyu)"] },
      say: "Magnezyum, çinko ve demir gibi aktif metaller asitlerle hidrojen gazı oluşturur. Alüminyum ve çinko amfoterdir; kuvvetli bazlarla da hidrojen verir. Bakır, cıva ve gümüş hidroklorik asitle hidrojen vermez. Altın ve platin ise yalnızca kral suyunda çözünür."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["pH 1 birim azalırsa asitlik 10 kat artar", "Tam nötrleşme: H⁺ molü = OH⁻ molü", "Cu ve Ag, HCl ile H₂ vermez", "Al ve Zn amfoterdir"],
      say: "Özetleyelim: Pe ha bir birim azalırsa hidrojen iyonu derişimi on kat artar. Tam nötrleşmede hidrojen ve hidroksit iyonlarının mol sayıları eşittir. Bakır ve gümüş hidroklorik asitle hidrojen vermez; alüminyum ve çinko ise amfoterdir. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "kimya",
  id: "kim-u7",
  order: 106,
  title: "Kimya Her Yerde ve Sürdürülebilirlik",
  grade: 10,
  maarif: "Kimya 9. ve 10. sınıf, 3. tema: Sürdürülebilirlik"
});

TYT.topic({
  unit: "kim-u7",
  id: "kim-kimya-her-yerde",
  title: "Kimya Her Yerde ve Sürdürülebilirlik",
  minutes: 45,
  level: 1,
  freq: 2,
  summary: "Sabun ve deterjanların nasıl temizlediğini, polimerleri, gıdalardaki kimyayı, yeşil kimya ilkelerini, geri dönüşümü ve nanoteknolojinin sunduğu fırsatları ve riskleri öğreneceksin.",
  goals: [
    "Sabun ve deterjanların temizleme mekanizmasını molekül yapısıyla açıklar.",
    "Polimerleri doğal ve sentetik olarak sınıflandırır, çevresel etkilerini değerlendirir.",
    "Yeşil kimya ilkelerini üretim ve tüketim örneklerine uygular.",
    "Nanoteknolojide boyutun madde özelliklerine etkisini yorumlar."
  ],
  sections: [
    {
      h: "Temizlik maddeleri",
      body: "**Sabun**, bitkisel ya da hayvansal yağların NaOH veya KOH gibi kuvvetli bazlarla tepkimesiyle elde edilir; bu tepkimeye **sabunlaşma** denir. NaOH ile katı sabun, KOH ile yumuşak (sıvı) sabun oluşur.\n\nSabun molekülünün iki ucu vardır: suyu seven (**hidrofil**), iyonik ve polar bir baş ile suyu sevmeyen (**hidrofob**), uzun ve apolar bir hidrokarbon kuyruğu. Apolar kuyruklar yağ kirine tutunur, polar başlar suya yönelir; kir küçük kümeler (**misel**) içinde sarılarak suyla uzaklaştırılır.\n\nSabun, Ca²⁺ ve Mg²⁺ iyonları içeren **sert suda** bu iyonlarla çöker ve iyi köpürmez. Petrol türevlerinden üretilen **deterjanlar** sert suda da etkilidir; ancak bazıları doğada yavaş parçalanır, içerdikleri fosfatlar göl ve denizlerde aşırı yosun artışına (ötrofikasyon) yol açabilir.\n\n**Çamaşır suyu** (NaOCl içeren çözelti) ağartıcı ve dezenfektandır. Çamaşır suyu **tuz ruhuyla asla karıştırılmaz**: Zehirli klor gazı (Cl₂) açığa çıkar. Amonyaklı temizleyicilerle karıştırılması da zehirli gazlar oluşturur."
    },
    {
      h: "Polimerler",
      body: "**Polimer**, çok sayıda küçük molekülün (**monomer**) art arda bağlanmasıyla oluşan büyük moleküldür; bu olaya **polimerleşme** denir.\n\n- **Doğal polimerler:** nişasta, selüloz, protein, DNA, doğal kauçuk, ipek, yün.\n- **Sentetik polimerler:** polietilen (poşet, şişe), PVC (boru, pencere profili), PET (su şişesi), polistiren (köpük kap), teflon (yapışmaz tava kaplaması), naylon.\n\nPlastikler hafif, dayanıklı ve ucuzdur; ama doğada yüzlerce yıl bozulmadan kalabilir ve parçalanarak **mikroplastiklere** dönüşür. Plastik ürünlerin üzerindeki üçgen içindeki 1–7 arası **geri dönüşüm kodu** polimerin türünü gösterir (örneğin 1: PET, 3: PVC, 6: polistiren)."
    },
    {
      h: "Gıdalar ve kimya",
      body: "Besinler karbonhidrat, yağ, protein, vitamin, mineral ve sudan oluşur. Gıdaların bozulmasında mikroorganizmalar ve **oksitlenme** (yağların acılaşması, kesilen elmanın kararması) rol oynar. Soğutma, kurutma, tuzlama, şekerleme, pastörizasyon ve vakumlu paketleme bozulmayı yavaşlatır.\n\nRenklendirici, koruyucu, antioksidan ve tatlandırıcı gibi **gıda katkı maddeleri** etiketlerde E kodlarıyla belirtilir. Bilinçli tüketici, etiketteki içerik listesini ve besin değeri tablosunu okuyarak seçim yapar."
    },
    {
      h: "Yeşil kimya ve sürdürülebilirlik",
      body: "**Sürdürülebilirlik**, bugünün ihtiyaçlarını gelecek kuşakların kendi ihtiyaçlarını karşılama imkânını tehlikeye atmadan karşılamaktır. **Yeşil kimya**, kimyasal ürün ve süreçleri tehlikeli maddelerin kullanımını ve oluşumunu azaltacak ya da ortadan kaldıracak biçimde tasarlamaktır. Paul Anastas ve John Warner bu yaklaşımı 1998'de 12 ilke olarak özetlemiştir. Öne çıkanlar:\n\n- Atığı oluştuktan sonra arıtmak yerine **oluşmasını önlemek**.\n- Girenlerdeki atomların olabildiğince çoğunu ürüne dönüştürmek (**atom ekonomisi**).\n- Daha az zehirli maddeler ve daha güvenli çözücüler (örneğin su) kullanmak.\n- Enerji verimliliği: Tepkimeleri mümkünse oda sıcaklığında ve basıncında yapmak.\n- Yenilenebilir hammadde ve **katalizör** kullanmak.\n- Kullanım sonrasında doğada zararsız maddelere parçalanan ürünler tasarlamak."
    },
    {
      h: "Geri dönüşüm",
      body: "Geri dönüşüm, kullanılmış malzemelerin işlenerek yeniden hammadde olarak kullanılmasıdır. Öncelik sırası **azaltma**, **yeniden kullanma** ve **geri dönüştürme** şeklindedir. Cam, kalitesi düşmeden defalarca geri dönüştürülebilir. Alüminyumu hurdadan üretmek, cevherden üretmeye göre yaklaşık %95 daha az enerji gerektirir. Atık piller ve elektronik atıklar cıva, kadmiyum ve kurşun gibi ağır metaller içerdiği için çöpe değil, ayrı toplama kutularına atılmalıdır."
    },
    {
      h: "Nanoteknoloji",
      body: "Nanoteknoloji, maddeyi **1–100 nanometre** (1 nm = 10⁻⁹ m) boyutunda işleyerek yeni özellikler kazandırmaktır. Madde nano boyuta indikçe **yüzey alanının hacme oranı** büyür; renk, iletkenlik ve tepkime yeteneği gibi özellikler değişebilir. Örneğin altın nanoparçacıklar sarı değil, boyutlarına göre kırmızı ya da mor görünür.\n\nUygulamalar: gümüş nanoparçacıklı antibakteriyel kumaşlar, TiO₂ ve ZnO içeren güneş kremleri, kendi kendini temizleyen yüzeyler (lotus etkisi), hedefe yönelik ilaç taşıma, karbon nanotüpler. Nanoparçacıkların sağlık ve çevre üzerindeki uzun vadeli etkileri ise hâlâ araştırılmaktadır."
    }
  ],
  keyPoints: [
    "Sabunlaşma: yağ + kuvvetli baz (NaOH ile katı, KOH ile sıvı sabun).",
    "Sabunun apolar kuyruğu yağa, polar başı suya yönelir; kir misel içinde uzaklaşır.",
    "Sabun sert suda (Ca²⁺, Mg²⁺) çöker; deterjanlar sert suda da etkilidir.",
    "Çamaşır suyu ile tuz ruhu karıştırılırsa zehirli Cl₂ gazı açığa çıkar.",
    "Polimer, monomerlerin birleşmesiyle oluşur; nişasta ve protein doğal, PE, PVC ve PET sentetiktir.",
    "Yeşil kimya: atığı önleme, atom ekonomisi, güvenli çözücü, enerji verimliliği, katalizör.",
    "Öncelik sırası: azalt, yeniden kullan, geri dönüştür.",
    "Nanoteknoloji 1–100 nm ölçeğindedir; boyut küçüldükçe yüzey alanının hacme oranı artar."
  ],
  pitfalls: [
    "Sabunu asidik sanmak; sabun bazik özellik gösterir.",
    "Temizlik ürünlerini daha etkili olur diye birbirine karıştırmak.",
    "Glikoz gibi monomerleri polimer sanmak.",
    "Yeşil kimyayı yalnızca atık arıtmak sanmak; asıl ilke atığı hiç oluşturmamaktır.",
    "Nano boyutta maddenin yalnızca küçüldüğünü, özelliklerinin değişmediğini düşünmek."
  ],
  examples: [
    {
      q: "Bir okulun kimya kulübü atık kızartma yağından sabun yapmak istiyor. Hangi maddeyi kullanmalı, hangi güvenlik önlemlerini almalı ve bu çalışma hangi sürdürülebilirlik ilkesiyle ilişkilidir?",
      a: "Yağ, kuvvetli bir bazla (katı sabun için NaOH) tepkimeye sokulur; bu tepkime **sabunlaşmadır**.\n\nNaOH aşındırıcı olduğu için gözlük, eldiven ve önlük kullanılmalıdır. NaOH suya azar azar eklenmeli, çözelti ısınacağı için dikkatli olunmalıdır.\n\nLavaboya dökülse suyu kirletecek bir atık, yeni bir ürüne dönüştürülmüştür. Bu çalışma, atığı azaltma ve **yeniden değerlendirme** ilkesine örnektir."
    },
    {
      q: "Kenarı 1 cm olan bir küp, kenarı 1 mm olan küçük küplere bölünüyor. Toplam yüzey alanı kaç katına çıkar?",
      a: "Büyük küpün yüzey alanı: 6 · 1² = 6 cm².\n\n1 cm = 10 mm olduğu için büyük küp 10 · 10 · 10 = 1000 küçük küpe bölünür.\n\nHer küçük küpün yüzey alanı: 6 · (0,1)² = 0,06 cm². Toplam: 1000 · 0,06 = 60 cm².\n\nToplam yüzey alanı **10 katına** çıkar. Kenar uzunluğu 10 kat küçüldüğünde toplam yüzey alanı 10 kat artar. Nano boyuta inildiğinde bu artış çok büyür; tepkime yeteneğinin artmasının nedeni budur."
    }
  ],
  quiz: [
    {
      q: "Banyo temizliği yapan bir kişi, daha etkili olacağını düşünerek çamaşır suyu ile tuz ruhunu aynı kovada karıştırıyor ve kısa süre sonra keskin kokulu, sarımsı yeşil bir gazın çıktığını fark ediyor. Bu durumla ilgili aşağıdakilerden hangisi doğrudur?",
      choices: [
        "Açığa çıkan zehirli klor gazıdır; bu maddeler karıştırılmamalıdır.",
        "Açığa çıkan gaz oksijendir ve zararsızdır.",
        "Karışım nötrleştiği için temizleme gücü artmıştır.",
        "Gaz çıkışı fiziksel bir değişimdir.",
        "Açığa çıkan gaz su buharıdır."
      ],
      answer: 0,
      why: "Çamaşır suyundaki hipoklorit ile tuz ruhundaki HCl tepkimeye girerek sarımsı yeşil renkli, zehirli Cl₂ gazı oluşturur. Gaz çıkışı yeni bir madde oluştuğunu gösterir; bu kimyasal bir değişimdir."
    },
    {
      q: "Sabun molekülüyle ilgili aşağıdaki ifadelerden hangisi doğrudur?",
      choices: [
        "Molekülün tamamı polardır.",
        "Sabun, sert suda daha çok köpürür.",
        "Sabun, yağların kuvvetli asitlerle tepkimesinden elde edilir.",
        "Apolar kuyruk yağ kirine, polar baş suya yönelir.",
        "Sabunun sulu çözeltisi asidiktir."
      ],
      answer: 3,
      why: "Sabun molekülünün uzun hidrokarbon kuyruğu apolardır ve yağa tutunur; iyonik başı polardır ve suya yönelir. Sabun, yağ ile kuvvetli bazın tepkimesinden elde edilir; sulu çözeltisi baziktir ve sert suda çöker."
    },
    {
      q: "Bir ilaç firması üretim sürecinde aşağıdaki değişiklikleri planlıyor. Bunlardan hangisi yeşil kimya ilkeleriyle **çelişir**?",
      choices: [
        "Zehirli organik çözücü yerine su kullanmak",
        "Atık oluşumunu azaltmak yerine, atıkları üretimden sonra arıtmaya ağırlık vermek",
        "Tepkimeyi yüksek sıcaklık yerine katalizörle oda sıcaklığında yapmak",
        "Petrol yerine bitkisel hammadde kullanmak",
        "Doğada parçalanabilen ambalaj kullanmak"
      ],
      answer: 1,
      why: "Yeşil kimyanın ilk ilkesi, atığı oluştuktan sonra arıtmak yerine hiç oluşturmamaktır. Diğer seçenekler güvenli çözücü, enerji verimliliği ve katalizör, yenilenebilir hammadde ve parçalanabilir ürün ilkelerine uygundur."
    },
    {
      q: "Aşağıdakilerden hangisi bir polimer **değildir**?",
      choices: ["Nişasta", "Selüloz", "Glikoz", "Polietilen", "Protein"],
      answer: 2,
      why: "Glikoz, nişasta ve selülozun yapı taşı olan bir monomerdir. Nişasta, selüloz ve protein doğal; polietilen sentetik polimerdir."
    },
    {
      q: "Bir araştırmacı, eşit kütlelerde gümüşü bir kez tek bir külçe, bir kez de 20 nm boyutunda parçacıklar hâlinde bakteri içeren iki ayrı ortama koyuyor. Nanoparçacıkların bakterileri çok daha etkili biçimde öldürdüğünü gözlemliyor. Bu sonucun en olası nedeni aşağıdakilerden hangisidir?",
      choices: [
        "Nanoparçacıklardaki atomların gümüş değil, başka bir element olması",
        "Nanoparçacıkların toplam kütlesinin daha büyük olması",
        "Gümüşün nano boyutta bütün metal özelliklerini kaybetmesi",
        "Nanoparçacıkların oda sıcaklığında erimiş olması",
        "Nano boyutta yüzey alanının hacme oranının çok büyük olması"
      ],
      answer: 4,
      why: "Aynı kütledeki madde küçük parçalara bölündükçe toplam yüzey alanı artar. Bakterilerle temas eden yüzey büyüdüğü için etki artar. Parçacıklardaki atomlar yine gümüş atomlarıdır ve kütleler eşittir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Kimya Her Yerde",
      subtitle: "Temizlikten nanoteknolojiye",
      say: "Merhaba! Bu derste kimyanın evimizde, mutfağımızda ve geleceğin teknolojilerinde nasıl karşımıza çıktığını göreceğiz. Temizlik maddelerinden polimerlere, yeşil kimyadan nanoteknolojiye kadar sürdürülebilir bir dünya için kimyayı konuşacağız."
    },
    {
      type: "steps",
      title: "Sabun nasıl temizler?",
      items: ["Apolar kuyruk yağ kirine tutunur", "Polar baş suya yönelir", "Kir misel içinde sarılır", "Durulama ile su kiri taşır"],
      say: "Sabun molekülünün bir ucu suyu, diğer ucu yağı sever. Yağı seven uzun kuyruklar kire tutunur, suyu seven başlar dışarıya, suya bakar. Böylece kir küçük kümelerin içine hapsolur ve durularken suyla birlikte uzaklaşır."
    },
    {
      type: "bullets",
      title: "Tehlikeli karışımlar",
      items: ["Çamaşır suyu + tuz ruhu → klor gazı", "Çamaşır suyu + amonyak → zehirli gaz", "Temizlik ürünlerini asla karıştırma", "Etiketteki uyarıları oku"],
      say: "Temizlik yaparken ürünleri karıştırmak çok tehlikelidir. Çamaşır suyu ile tuz ruhu karışırsa zehirli klor gazı açığa çıkar. Çamaşır suyunu amonyaklı ürünlerle karıştırmak da zehirli gazlar oluşturur. Her zaman etiketi oku ve ortamı havalandır."
    },
    {
      type: "compare",
      title: "Polimerler",
      left: { label: "Doğal", items: ["Nişasta, selüloz", "Protein, DNA", "Doğal kauçuk"] },
      right: { label: "Sentetik", items: ["Polietilen: poşet", "PET: su şişesi", "PVC: boru", "Teflon: tava kaplaması"] },
      say: "Polimerler, küçük birimlerin zincir gibi bağlanmasıyla oluşan dev moleküllerdir. Nişasta, selüloz ve proteinler doğal polimerlerdir. Poşetler, su şişeleri ve borular ise sentetik polimerlerden yapılır. Sentetik polimerler doğada yüzlerce yıl kalabildiği için geri dönüşüm çok önemlidir."
    },
    {
      type: "bullets",
      title: "Yeşil kimya ilkeleri",
      items: ["Atığı oluşmadan önle", "Atom ekonomisi", "Güvenli çözücü, az zehirli madde", "Enerji verimliliği ve katalizör", "Yenilenebilir hammadde"],
      say: "Yeşil kimyanın en önemli fikri şudur: Atığı sonradan temizlemek yerine hiç oluşturma. Girenlerdeki atomların çoğunu ürüne dönüştür, zehirli çözücüler yerine suyu tercih et. Katalizörlerle enerji tasarrufu yap ve yenilenebilir hammaddeler kullan."
    },
    {
      type: "bullets",
      title: "Nanoteknoloji",
      items: ["1–100 nanometre ölçeği", "Yüzey alanı / hacim oranı artar", "Altın nanoparçacık kırmızı görünebilir", "Antibakteriyel kumaş, güneş kremi"],
      say: "Nanoteknoloji, maddeyi bir ile yüz nanometre arasında işlemektir. Bu boyutta yüzey alanının hacme oranı çok büyür ve maddenin rengi, iletkenliği ve tepkime yeteneği değişebilir. Örneğin altın nanoparçacıklar kırmızı görünebilir. Ancak sağlık ve çevre etkileri hâlâ araştırılıyor."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Sabun: yağ + kuvvetli baz", "Temizlik ürünlerini karıştırma", "Önce azalt, sonra yeniden kullan, sonra dönüştür", "Nano boyutta özellikler değişir"],
      say: "Özetleyelim: Sabun yağ ile kuvvetli bazdan elde edilir ve kiri misellerle uzaklaştırır. Temizlik ürünlerini asla karıştırma. Sürdürülebilirlik için önce azalt, sonra yeniden kullan, en son geri dönüştür. Nano boyutta ise maddelerin özellikleri değişebilir. Şimdi mini teste geç!"
    }
  ]
});
