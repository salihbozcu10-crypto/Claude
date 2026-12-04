/*
 * Fizik — TYT konu içerikleri (Türkiye Yüzyılı Maarif Modeli ile eşleştirilmiş)
 * Ünite id ön eki: fiz-u, konu id ön eki: fiz-
 */
TYT.unit({
  subject: "fizik",
  id: "fiz-u1",
  order: 100,
  title: "Fizik Bilimi ve Kariyer Keşfi",
  grade: 9,
  maarif: "Fizik 9. sınıf, 1. ünite: Fizik Bilimi ve Kariyer Keşfi"
});

TYT.topic({
  unit: "fiz-u1",
  id: "fiz-fizik-bilimine-giris",
  title: "Fizik Bilimine Giriş: Büyüklükler, Birimler ve Ölçme",
  minutes: 35,
  level: 1,
  freq: 2,
  summary: "Fiziğin alt alanlarını, temel ve türetilmiş büyüklükleri, SI birimlerini, skaler ve vektörel büyüklükleri ve ölçmedeki hata kaynaklarını öğreneceksin.",
  goals: [
    "Bir olayı ya da teknolojiyi ilgili fizik alt alanıyla ilişkilendirir.",
    "Büyüklükleri temel–türetilmiş ve skaler–vektörel olarak sınıflandırır.",
    "SI birimleri ve ön ekler arasında dönüşüm yapar.",
    "Ölçme sonuçlarını hata kaynakları ve duyarlılık açısından değerlendirir."
  ],
  sections: [
    {
      h: "Fizik neyi inceler?",
      body: "Fizik; madde, enerji ve bunların birbiriyle etkileşimini inceleyen, gözlem ve deneye dayalı bir bilimdir. Konuları geniş olduğu için alt alanlara ayrılır:\n\n- **Mekanik:** hareket, kuvvet ve denge (araç frenleri, köprüler).\n- **Termodinamik:** ısı, sıcaklık ve enerji dönüşümleri (motorlar, buzdolabı).\n- **Elektromanyetizma:** elektrik ve manyetik olaylar (elektrik motoru, pusula).\n- **Optik:** ışık ve görme (gözlük, fiber optik kablo, gökkuşağı).\n- **Atom fiziği:** atomun yapısı ve elektronların enerji düzeyleri.\n- **Nükleer fizik:** çekirdeğin yapısı ve radyoaktivite (nükleer santral, radyoterapi).\n- **Katıhal fiziği:** katıların elektriksel ve manyetik özellikleri (yarı iletkenler, transistör, güneş paneli).\n- **Yüksek enerji ve plazma fiziği:** temel parçacıklar ve plazma hâli (parçacık hızlandırıcılar).\n\nFizik; biyofizik, jeofizik, astrofizik ve tıp fiziği gibi alanlarla diğer bilimlere bağlanır. Mühendislik, tıbbi görüntüleme, meteoroloji, havacılık ve yazılım gibi pek çok meslek fizik bilgisine dayanır."
    },
    {
      h: "Temel ve türetilmiş büyüklükler",
      body: "Başka büyüklüklerden türetilmeden tek başına tanımlanan büyüklüklere **temel büyüklük** denir. Uluslararası Birim Sistemi'nde (SI) yedi temel büyüklük vardır:\n\n| Temel büyüklük | SI birimi | Sembol |\n| --- | --- | --- |\n| Uzunluk | metre | m |\n| Kütle | kilogram | kg |\n| Zaman | saniye | s |\n| Elektrik akımı | amper | A |\n| Sıcaklık | kelvin | K |\n| Madde miktarı | mol | mol |\n| Işık şiddeti | kandela | cd |\n\nTemel büyüklüklerden elde edilenlere **türetilmiş büyüklük** denir: hız (m/s), ivme (m/s²), kuvvet (newton, N = kg·m/s²), iş ve enerji (joule, J = N·m), güç (watt, W = J/s), basınç (pascal, Pa = N/m²), özkütle (kg/m³), elektrik yükü (coulomb, C = A·s).\n\n> Dikkat: Kütle temel, ağırlık türetilmiştir (bir kuvvettir). Sıcaklık temel, ısı türetilmiştir (bir enerjidir). Akım temel, yük türetilmiştir.\n\nSık kullanılan ön ekler: kilo (10³), mega (10⁶), santi (10⁻²), mili (10⁻³), mikro (10⁻⁶), nano (10⁻⁹). Hız dönüşümü için kısa yol: km/h cinsinden değeri 3,6'ya bölersen m/s bulursun (72 km/h = 20 m/s)."
    },
    {
      h: "Skaler ve vektörel büyüklükler",
      body: "Yalnızca sayı ve birimle tam olarak ifade edilebilen büyüklüklere **skaler** denir: kütle, zaman, sıcaklık, uzunluk, alınan yol, sürat, hacim, özkütle, enerji, iş, güç, basınç.\n\nTanımlanması için büyüklüğün yanında **doğrultu ve yön** de gereken büyüklüklere **vektörel** denir: yer değiştirme, hız, ivme, kuvvet, ağırlık, momentum, elektrik alan, manyetik alan. Vektörler okla gösterilir; okun uzunluğu büyüklüğü, ucu yönü belirtir.\n\nAynı noktaya etki eden iki vektörün bileşkesi:\n\n- Aynı yönlü ise büyüklükler toplanır: 3 N + 4 N = 7 N.\n- Zıt yönlü ise büyükten küçük çıkarılır, bileşke büyüğün yönündedir: 4 N − 3 N = 1 N.\n- Birbirine dik ise Pisagor bağıntısı kullanılır: √(3² + 4²) = 5 N.\n\nİki vektörün bileşkesi her zaman `|F₁ − F₂| ≤ R ≤ F₁ + F₂` aralığındadır. Örneğin 5 N ve 8 N'luk iki kuvvetin bileşkesi 2 N olamaz; en az 3 N, en çok 13 N'dur."
    },
    {
      h: "Ölçme, duyarlılık ve hata",
      body: "Ölçme, bir büyüklüğü kendi türünden seçilmiş bir birimle karşılaştırmaktır. Her ölçüm sonucu **sayı ve birimden** oluşur; birimi yazılmamış bir sayı fizikte anlam taşımaz.\n\nHiçbir ölçüm tamamen hatasız değildir. Hata kaynakları:\n\n1. **Ölçen kişi:** Göz hizasının yanlış olması (paralaks), dikkatsiz okuma.\n2. **Ölçme aracı:** Aracın duyarlılığı, ayarının bozuk olması.\n3. **Ortam:** Sıcaklık, nem gibi koşullar (ısınan metal cetvel uzar).\n4. **Yöntem:** Uygun olmayan ölçme tekniği.\n\nBir aracın ölçebildiği en küçük değişime **duyarlılık** denir. Milimetrik cetvelin duyarlılığı 1 mm'dir; kuyumcu terazisi mutfak tartısından daha duyarlıdır. Hatayı azaltmak için ölçüm tekrarlanıp ortalaması alınır ve işe uygun duyarlılıkta araç seçilir.\n\n> Maarif bağlamı: Sorularda bir deney düzeneği ya da ölçüm tablosu verilip hangi değişkenin kontrol edildiği veya hatanın kaynağı sorulabilir. Önce bağımsız, bağımlı ve kontrol değişkenlerini belirle."
    }
  ],
  keyPoints: [
    "SI'da 7 temel büyüklük vardır: uzunluk, kütle, zaman, elektrik akımı, sıcaklık, madde miktarı, ışık şiddeti.",
    "Kuvvet, enerji, güç, basınç, hız, özkütle ve elektrik yükü türetilmiş büyüklüktür.",
    "Kütle temel ve skaler; ağırlık türetilmiş ve vektöreldir.",
    "Skaler büyüklükte sayı ve birim yeter; vektörelde doğrultu ve yön de gerekir.",
    "İki vektörün bileşkesi |F₁ − F₂| ile F₁ + F₂ arasındadır; dik vektörlerde Pisagor kullanılır.",
    "km/h → m/s için 3,6'ya böl; m/s → km/h için 3,6 ile çarp.",
    "Duyarlılık, bir aracın ölçebildiği en küçük değerdir; her ölçümde hata payı vardır."
  ],
  pitfalls: [
    "Isıyı temel büyüklük sanmak: temel olan sıcaklıktır, ısı bir enerji türüdür.",
    "Sürat ile hızı karıştırmak: sürat skaler, hız vektöreldir.",
    "Elektrik yükünü temel büyüklük sanmak: SI'da temel olan elektrik akımıdır.",
    "Büyüklükleri 5 N ve 8 N olan iki kuvvetin bileşkesinin her değeri alabileceğini düşünmek; bileşke 3 N ile 13 N arasındadır."
  ],
  examples: [
    {
      q: "Kütle, ağırlık, sıcaklık, ısı ve hız büyüklüklerini temel–türetilmiş ve skaler–vektörel olarak sınıflandır.",
      a: "1. Kütle: temel ve skaler.\n2. Ağırlık: türetilmiş (bir kuvvettir) ve vektörel (yönü yerin merkezine doğrudur).\n3. Sıcaklık: temel ve skaler.\n4. Isı: türetilmiş (bir enerjidir, birimi joule) ve skaler.\n5. Hız: türetilmiş (m/s) ve vektörel.\n\nAklında kalsın: Bir büyüklüğün temel ya da türetilmiş olması ile skaler ya da vektörel olması birbirinden bağımsız iki sınıflandırmadır."
    },
    {
      q: "Bir otomobil 108 km/h süratle gidiyor. Bu sürat kaç m/s'dir?",
      a: "1 km = 1000 m ve 1 h = 3600 s olduğundan:\n\n`108 km/h = 108 · 1000 / 3600 m/s = 30 m/s`\n\nKısa yol: 108 ÷ 3,6 = 30 m/s."
    }
  ],
  quiz: [
    {
      q: "Aşağıdakilerden hangisi SI'daki temel büyüklüklerden biri değildir?",
      choices: ["Kütle", "Sıcaklık", "Kuvvet", "Işık şiddeti", "Madde miktarı"],
      answer: 2,
      why: "Kuvvet; kütle, uzunluk ve zamandan türetilir (N = kg·m/s²). Diğer seçeneklerin hepsi SI'daki yedi temel büyüklükten biridir."
    },
    {
      q: "Bir mühendislik ekibi, akıllı telefon işlemcilerindeki transistörlerin yapıldığı yarı iletken malzemelerin elektriksel özelliklerini geliştirmek için çalışıyor. Bu çalışma en çok fiziğin hangi alt alanıyla ilgilidir?",
      choices: ["Katıhal fiziği", "Optik", "Mekanik", "Nükleer fizik", "Termodinamik"],
      answer: 0,
      why: "Katıların, özellikle yarı iletkenlerin elektriksel ve manyetik özelliklerini katıhal fiziği inceler. Transistör ve güneş paneli bu alanın uygulamalarıdır."
    },
    {
      q: "Aşağıdaki büyüklük çiftlerinden hangisinde iki büyüklük de vektöreldir?",
      choices: ["Kütle – ağırlık", "Sürat – hız", "Enerji – kuvvet", "Zaman – yer değiştirme", "İvme – kuvvet"],
      answer: 4,
      why: "İvme ve kuvvet yönü olan büyüklüklerdir. Diğer çiftlerde kütle, sürat, enerji ve zaman skalerdir."
    },
    {
      q: "Bir cisme aynı noktadan doğuya doğru 6 N, kuzeye doğru 8 N büyüklüğünde iki kuvvet etki ediyor. Bileşke kuvvetin büyüklüğü kaç N'dur?",
      choices: ["2", "10", "14", "48", "7"],
      answer: 1,
      why: "Kuvvetler birbirine diktir: R = √(6² + 8²) = √(36 + 64) = √100 = 10 N. 14 N aynı yönlü, 2 N zıt yönlü kuvvetlerin bileşkesi olurdu."
    },
    {
      q: "Bir öğrenci dereceli silindirdeki suyun hacmini okurken gözünü su yüzeyinin üst seviyesinde tutuyor ve her seferinde gerçek değerden farklı bir sonuç buluyor. Bu hatanın kaynağı ve önlemi için hangisi doğrudur?",
      choices: ["Araçtan kaynaklanır; daha büyük bir silindir kullanılmalıdır.", "Ortamdan kaynaklanır; ölçüm soğuk bir ortamda yapılmalıdır.", "Hata yoktur; ölçüm her açıdan aynı sonucu verir.", "Ölçen kişiden kaynaklanır; göz sıvı yüzeyi hizasında tutulmalıdır.", "Yöntemden kaynaklanır; su başka bir kaba aktarılmalıdır."],
      answer: 3,
      why: "Gözün yanlış hizada olmasından doğan okuma hatası (paralaks) ölçen kişiden kaynaklanır. Doğru okuma için göz, sıvı yüzeyi hizasında tutulmalıdır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Fizik Bilimine Giriş",
      subtitle: "Büyüklükler, birimler ve ölçme",
      say: "Merhaba! Fiziğe ilk adımı atıyoruz. Bu derste fiziğin alt alanlarını, temel ve türetilmiş büyüklükleri, skaler ve vektörel büyüklükleri ve ölçme hatalarını konuşacağız. Bunlar bütün fizik konularının alfabesi gibidir."
    },
    {
      type: "bullets",
      title: "Fiziğin alt alanları",
      items: ["Mekanik: hareket ve kuvvet", "Termodinamik: ısı ve sıcaklık", "Elektromanyetizma: elektrik ve mıknatıs", "Optik: ışık ve görme", "Nükleer fizik: atom çekirdeği", "Katıhal: yarı iletkenler"],
      say: "Fizik geniş bir bilim olduğu için alt alanlara ayrılır. Hareketi mekanik, ısıyı termodinamik, ışığı optik inceler. Transistörlerdeki yarı iletkenler katıhal fiziğinin, nükleer santraller ise nükleer fiziğin konusudur. Sorularda verilen teknolojiyi doğru alanla eşleştirmen istenir."
    },
    {
      type: "compare",
      title: "Temel ve türetilmiş",
      left: { label: "Temel (7 tane)", items: ["Uzunluk – metre", "Kütle – kilogram", "Zaman – saniye", "Akım, sıcaklık, mol, kandela"] },
      right: { label: "Türetilmiş", items: ["Kuvvet – newton", "Enerji – joule", "Güç – watt", "Basınç – pascal"] },
      say: "Uluslararası Birim Sisteminde yedi temel büyüklük vardır: uzunluk, kütle, zaman, elektrik akımı, sıcaklık, madde miktarı ve ışık şiddeti. Kuvvet, enerji, güç ve basınç gibi diğer büyüklükler bunlardan türetilir. Dikkat et, sıcaklık temeldir ama ısı türetilmiştir."
    },
    {
      type: "compare",
      title: "Skaler mi, vektörel mi?",
      left: { label: "Skaler", items: ["Kütle, zaman, sıcaklık", "Sürat, enerji, iş", "Basınç, hacim"] },
      right: { label: "Vektörel", items: ["Yer değiştirme, hız", "İvme, kuvvet", "Ağırlık, momentum"] },
      say: "Skaler büyüklükler yalnızca bir sayı ve birimle anlatılır. Vektörel büyüklüklerde ise yön de gerekir. Kütle skalerdir ama ağırlık bir kuvvet olduğu için vektöreldir. Aynı şekilde sürat skaler, hız vektöreldir."
    },
    {
      type: "example",
      title: "Dik kuvvetlerin bileşkesi",
      q: "Doğuya 6 N, kuzeye 8 N. Bileşke kaç N?",
      a: "R = √(6² + 8²) = √100 = 10 N",
      say: "Birbirine dik iki kuvveti toplarken Pisagor bağıntısını kullanırız. Altının karesi otuz altı, sekizin karesi altmış dört eder. Toplam yüz, karekökü de on. Bileşke kuvvet on newtondur."
    },
    {
      type: "bullets",
      title: "Ölçmede hata kaynakları",
      items: ["Ölçen kişi: göz hizası, dikkat", "Araç: duyarlılık, ayar", "Ortam: sıcaklık, nem", "Yöntem: uygun teknik"],
      say: "Hiçbir ölçüm tamamen hatasız değildir. Hata; ölçen kişiden, araçtan, ortamdan ya da yöntemden kaynaklanabilir. Hatayı azaltmak için ölçümü birkaç kez tekrarlayıp ortalamasını alırız ve işe uygun duyarlılıkta bir araç seçeriz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["7 temel büyüklük, gerisi türetilmiş", "Kütle temel, ağırlık türetilmiş", "Vektörde yön de gerekir", "Bileşke: |F₁ − F₂| ≤ R ≤ F₁ + F₂"],
      say: "Özetleyelim: Yedi temel büyüklüğü ezberle, gerisinin türetildiğini bil. Kütle ile ağırlığı, sıcaklık ile ısıyı karıştırma. Vektörel büyüklüklerde yönü unutma ve iki vektörün bileşkesinin hangi aralıkta olduğunu hatırla. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "fizik",
  id: "fiz-u2",
  order: 101,
  title: "Madde ve Özellikleri",
  grade: 9,
  maarif: null
});

TYT.topic({
  unit: "fiz-u2",
  id: "fiz-madde-ve-ozellikleri",
  title: "Madde ve Özellikleri: Özkütle, Dayanıklılık, Yüzey Gerilimi",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Kütle, hacim ve özkütleyi; dayanıklılığı; adezyon, kohezyon, yüzey gerilimi ve kılcallık olaylarını günlük hayat örnekleriyle öğreneceksin.",
  goals: [
    "Özkütleyi kütle ve hacim üzerinden hesaplar; kütle–hacim grafiğini yorumlar.",
    "Boyut değişiminin dayanıklılığa etkisini açıklar.",
    "Adezyon ve kohezyonu karşılaştırarak sıvı yüzeyinin biçimini tahmin eder.",
    "Yüzey gerilimi ve kılcallığı günlük hayattaki olaylarla ilişkilendirir."
  ],
  sections: [
    {
      h: "Kütle, hacim ve ayırt edici özellikler",
      body: "**Kütle**, bir cismin madde miktarıdır; eşit kollu terazi ile ölçülür, SI birimi kilogramdır ve bulunduğu yere göre değişmez. **Hacim**, maddenin uzayda kapladığı yerdir; düzgün cisimlerde boyutlardan hesaplanır, düzensiz katılarda dereceli silindirdeki su seviyesinin yükselmesinden ya da taşırma kabından bulunur.\n\nKütle ve hacim madde miktarına bağlı olduğu için **ortak (ayırt edici olmayan)** özelliklerdir. Özkütle, erime ve kaynama noktası, öz ısı ve genleşme katsayısı ise belirli koşullarda saf maddeleri birbirinden ayırır; bunlar **ayırt edici** özelliklerdir."
    },
    {
      h: "Özkütle",
      body: "Özkütle, birim hacmin kütlesidir: `d = m / V`. Birimi g/cm³ ya da kg/m³'tür; **1 g/cm³ = 1000 kg/m³**.\n\n- Kütle–hacim (m–V) grafiği orijinden geçen bir doğrudur ve **eğimi özkütleyi** verir. Eğimi büyük olan madde daha yoğundur.\n- Karışımda `d = (m₁ + m₂) / (V₁ + V₂)` olur. Eşit hacim karışımında `d = (d₁ + d₂) / 2`, eşit kütle karışımında `d = 2·d₁·d₂ / (d₁ + d₂)` kullanılır. Karışımın özkütlesi iki özkütle arasındadır.\n- Isınan madde genleşir ve özkütlesi azalır. Su istisnadır: 0 °C ile 4 °C arasında ısıtılınca büzülür; **en büyük özkütle 4 °C'dedir**. Buzun özkütlesi (yaklaşık 0,92 g/cm³) sıvı sudan küçük olduğu için buz suda yüzer."
    },
    {
      h: "Dayanıklılık",
      body: "Bir cismin kendi ağırlığı ya da üzerine gelen yük altında bozulmadan kalabilme özelliğine **dayanıklılık** denir. Aynı maddeden yapılmış cisimler için:\n\n`Dayanıklılık ∝ kesit alanı / hacim`\n\nKenarı a olan küpte bu oran a² / a³ = 1 / a'dır. Yani boyutlar k katına çıkınca dayanıklılık **1/k katına düşer**. Silindirde oran πr² / (πr²·h) = 1 / h olduğu için dayanıklılık **yalnızca yüksekliğe** bağlıdır; yarıçap sonucu etkilemez.\n\nKarıncanın kendi ağırlığının kat kat fazlasını taşıyabilmesi, filin bacaklarının ise gövdesine göre çok kalın olması bu yüzdendir. Büyük canlılar ve yüksek yapılar, artan ağırlığı taşıyabilmek için orantısız biçimde kalın desteklere ihtiyaç duyar."
    },
    {
      h: "Adezyon, kohezyon ve yüzey gerilimi",
      body: "Aynı cins moleküller arasındaki çekim kuvvetine **kohezyon**, farklı cins moleküller arasındakine **adezyon** denir.\n\n- Su–cam: adezyon > kohezyon. Su camı ıslatır, cam kaptaki yüzeyi **içbükey** olur.\n- Cıva–cam: kohezyon > adezyon. Cıva camı ıslatmaz, yüzeyi **dışbükey** olur.\n\nSıvının yüzeyindeki moleküller yalnızca yanlardan ve alttan çekildiği için yüzey gergin bir zar gibi davranır; buna **yüzey gerilimi** denir. Su damlalarının küreye yakın olması, bazı böceklerin su üstünde yürüyebilmesi ve dikkatle bırakılan çelik ataçın suyun yüzeyinde kalması bundandır. Sıcaklık arttıkça ve suya sabun ya da deterjan eklendikçe yüzey gerilimi **azalır**; bu yüzden sıcak ve sabunlu su kiri daha iyi temizler."
    },
    {
      h: "Kılcallık",
      body: "Çok ince borularda (kılcal borularda) sıvının yükselmesi ya da alçalmasına **kılcallık** denir. Adezyonun kohezyondan büyük olduğu sıvılar (cam boruda su) kılcal boruda yükselir; kohezyonun büyük olduğu sıvılar (cam boruda cıva) alçalır. Boru inceldikçe yükselme ya da alçalma miktarı **artar**.\n\nGünlük hayattan örnekler: kâğıt havlunun suyu emmesi, gaz lambası fitilinde yakıtın yükselmesi, kesme şekerin dibinden ıslanması, toprakta suyun yükselmesi ve binaların temelinden duvarlara nem çıkması. Bitkilerde suyun taşınmasına da kılcallık katkı sağlar.\n\n> TYT'de nasıl sorulur? Genellikle bir gözlem verilir (yüzey biçimi, yükselme ya da alçalma) ve adezyon–kohezyon karşılaştırması istenir. Önce sıvının kabı ıslatıp ıslatmadığına bak."
    }
  ],
  keyPoints: [
    "Kütle ve hacim ortak özelliktir; özkütle, erime–kaynama noktası ve öz ısı ayırt edicidir.",
    "d = m / V; m–V grafiğinin eğimi özkütledir; 1 g/cm³ = 1000 kg/m³.",
    "Suyun özkütlesi 4 °C'de en büyüktür; buz suda yüzer.",
    "Dayanıklılık ∝ kesit alanı / hacim; boyutlar k katına çıkarsa dayanıklılık 1/k katına iner.",
    "Silindirin dayanıklılığı yalnızca yüksekliğine bağlıdır.",
    "Adezyon > kohezyon: içbükey yüzey, kılcal boruda yükselme (su–cam).",
    "Kohezyon > adezyon: dışbükey yüzey, kılcal boruda alçalma (cıva–cam).",
    "Sıcaklık artışı ve deterjan yüzey gerilimini azaltır; boru inceldikçe kılcallık etkisi artar."
  ],
  pitfalls: [
    "Silindirde dayanıklılığın yarıçapa da bağlı olduğunu sanmak; yalnızca yükseklik etkiler.",
    "Ataçın suda kalmasını kaldırma kuvvetiyle açıklamak; asıl neden yüzey gerilimidir.",
    "Kütleyi ayırt edici özellik saymak; madde miktarına bağlı olan özellik ayırt edici değildir.",
    "Kılcal boru genişledikçe sıvının daha çok yükseleceğini düşünmek."
  ],
  examples: [
    {
      q: "Aynı maddeden yapılmış, kenar uzunlukları 1 cm ve 4 cm olan iki küpün dayanıklılıklarını karşılaştır.",
      a: "Küpte dayanıklılık, kesit alanı / hacim = a² / a³ = 1 / a ile orantılıdır.\n\n- Küçük küp: 1 / 1 = 1\n- Büyük küp: 1 / 4\n\nKüçük küpün dayanıklılığı büyük küpünkünün **4 katıdır**. Boyut 4 katına çıkınca dayanıklılık 1/4'üne düşer."
    },
    {
      q: "Bir kütle–hacim grafiğinde X maddesinin doğrusu (10 cm³; 30 g) noktasından, Y maddesinin doğrusu (20 cm³; 20 g) noktasından geçiyor. X ve Y'den eşit hacimler karıştırılırsa karışımın özkütlesi kaç g/cm³ olur?",
      a: "Doğruların eğimleri özkütleyi verir:\n\n- d(X) = 30 / 10 = 3 g/cm³\n- d(Y) = 20 / 20 = 1 g/cm³\n\nEşit hacim karışımında aritmetik ortalama alınır: `d = (3 + 1) / 2 = 2 g/cm³`."
    }
  ],
  quiz: [
    {
      q: "Kütlesi 54 g olan bir alüminyum parçası, içinde 50 cm³ su bulunan dereceli silindire bırakıldığında su seviyesi 70 cm³'e yükseliyor. Alüminyumun özkütlesi kaç g/cm³'tür?",
      choices: ["2,0", "2,7", "1,08", "0,77", "3,5"],
      answer: 1,
      why: "Su seviyesindeki artış cismin hacmidir: 70 − 50 = 20 cm³. d = 54 / 20 = 2,7 g/cm³. 54 / 50 ya da 54 / 70 işlemleri yanlış hacmi kullanır."
    },
    {
      q: "Aynı maddeden yapılmış, kenar uzunlukları 2 cm ve 6 cm olan iki küpten küçük olanın dayanıklılığının büyük olanınkine oranı kaçtır?",
      choices: ["1/3", "1/9", "1/27", "3", "9"],
      answer: 3,
      why: "Küpte dayanıklılık 1 / a ile orantılıdır: küçük küp için 1/2, büyük küp için 1/6. Oran (1/2) / (1/6) = 3."
    },
    {
      q: "Cam bir kılcal boruya su konulduğunda su yükseliyor ve yüzeyi içbükey oluyor; cıva konulduğunda ise cıva alçalıyor ve yüzeyi dışbükey oluyor. Bu gözlemler için aşağıdakilerden hangisi doğrudur?",
      choices: ["Suda adezyon kohezyondan büyük, cıvada kohezyon adezyondan büyüktür.", "Her iki sıvıda da adezyon kohezyondan büyüktür.", "Suda kohezyon adezyondan büyük, cıvada adezyon kohezyondan büyüktür.", "Her iki sıvıda da kohezyon adezyondan büyüktür.", "Bu olayların adezyon ve kohezyonla ilgisi yoktur; yalnızca özkütleye bağlıdır."],
      answer: 0,
      why: "Su camı ıslatır (adezyon > kohezyon), bu yüzden yükselir ve yüzeyi içbükey olur. Cıva camı ıslatmaz (kohezyon > adezyon), alçalır ve yüzeyi dışbükey olur."
    },
    {
      q: "Bir öğrenci, su dolu bir kabın yüzeyine dikkatlice bıraktığı çelik ataçın su yüzeyinde kaldığını görüyor. Suya birkaç damla sıvı deterjan eklediğinde ataç batıyor. Bu deneyle ilgili aşağıdaki yargılardan hangisi doğrudur?",
      choices: ["Ataç, özkütlesi sudan küçük olduğu için yüzeyde kalmıştır.", "Deterjan suyun özkütlesini artırmıştır.", "Deterjan kılcallığı artırarak ataçı aşağı çekmiştir.", "Deterjan sudaki adezyonu tamamen ortadan kaldırmıştır.", "Ataç yüzey gerilimi sayesinde yüzeyde kalmış, deterjan yüzey gerilimini azaltınca batmıştır."],
      answer: 4,
      why: "Çeliğin özkütlesi sudan çok büyüktür; ataçı yüzeyde tutan yüzey gerilimidir. Deterjan yüzey gerilimini azalttığı için ataç batar."
    },
    {
      q: "Aynı maddeden yapılmış X, Y ve Z silindirlerinin yarıçap ve yükseklikleri sırasıyla (r, 3h), (2r, h) ve (3r, 2h)'dir. Silindirlerin dayanıklılıkları arasındaki ilişki hangisidir?",
      choices: ["X > Y > Z", "Z > Y > X", "Y > Z > X", "X = Y = Z", "Y > X > Z"],
      answer: 2,
      why: "Silindirde dayanıklılık πr² / (πr²·h) = 1 / h ile orantılıdır; yarıçap etkilemez. X: 1/(3h), Y: 1/h, Z: 1/(2h). Buna göre Y > Z > X."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Madde ve Özellikleri",
      subtitle: "Özkütleden kılcallığa",
      say: "Merhaba! Bu derste maddenin özelliklerini konuşacağız: kütle, hacim, özkütle, dayanıklılık ve sıvıların ilginç davranışları olan yüzey gerilimi ile kılcallık. Hepsi günlük hayatta her an karşına çıkan olaylar."
    },
    {
      type: "formula",
      title: "Özkütle",
      formula: "d = m / V",
      note: "m–V grafiğinde eğim = özkütle",
      say: "Özkütle, kütlenin hacme bölünmesiyle bulunur ve saf maddeler için ayırt edicidir. Kütle hacim grafiğinde doğrunun eğimi özkütleyi verir. Su ise istisnadır; en yoğun hâline dört santigrat derecede ulaşır, bu yüzden buz suda yüzer."
    },
    {
      type: "formula",
      title: "Dayanıklılık",
      formula: "Dayanıklılık ∝ kesit alanı / hacim",
      note: "Küpte 1/a, silindirde 1/h",
      say: "Dayanıklılık, kesit alanının hacme oranıyla orantılıdır. Bir küpün boyutlarını iki katına çıkarırsan dayanıklılığı yarıya iner. Silindirde ise yalnızca yükseklik önemlidir, yarıçap sonucu değiştirmez. Filin kalın bacakları bu yüzden vardır."
    },
    {
      type: "compare",
      title: "Adezyon ve kohezyon",
      left: { label: "Su – cam", items: ["Adezyon > kohezyon", "Yüzey içbükey", "Kılcal boruda yükselir"] },
      right: { label: "Cıva – cam", items: ["Kohezyon > adezyon", "Yüzey dışbükey", "Kılcal boruda alçalır"] },
      say: "Aynı cins moleküllerin birbirini çekmesine kohezyon, farklı cins moleküllerin çekmesine adezyon denir. Su camı ıslatır, yüzeyi içbükey olur ve ince boruda yükselir. Cıva ise camı ıslatmaz, yüzeyi tümsek olur ve ince boruda alçalır."
    },
    {
      type: "bullets",
      title: "Yüzey gerilimi",
      items: ["Yüzey gergin bir zar gibi davranır", "Damlalar küreye yakın olur", "Ataç ve bazı böcekler suda kalır", "Sıcaklık ve deterjan azaltır"],
      say: "Sıvının yüzeyindeki moleküller içe doğru çekildiği için yüzey gergin bir zar gibi davranır. Ataçın suyun üstünde kalması kaldırma kuvvetiyle değil, yüzey gerilimiyle açıklanır. Suya deterjan eklersen ya da suyu ısıtırsan yüzey gerilimi azalır."
    },
    {
      type: "bullets",
      title: "Kılcallık örnekleri",
      items: ["Kâğıt havlunun suyu emmesi", "Gaz lambası fitili", "Kesme şekerin ıslanması", "Duvarlarda yükselen nem"],
      say: "Çok ince borularda sıvının yükselmesine ya da alçalmasına kılcallık denir. Boru inceldikçe bu etki artar. Kâğıt havlunun suyu emmesi, fitilde yakıtın yükselmesi ve duvarlarda nemin yukarı çıkması kılcallığa örnektir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["d = m / V, eğim = özkütle", "Boyut büyür, dayanıklılık azalır", "Adezyon büyükse içbükey ve yükselme", "Deterjan yüzey gerilimini azaltır"],
      say: "Özetleyelim: Özkütle ayırt edicidir ve grafikte eğimle bulunur. Boyut büyüdükçe dayanıklılık azalır. Adezyon büyükse sıvı kabı ıslatır ve ince boruda yükselir. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "fizik",
  id: "fiz-u3",
  order: 102,
  title: "Kuvvet ve Hareket",
  grade: 9,
  maarif: "Fizik 9. sınıf, 2. ünite ve Fizik 10. sınıf, 1. ünite: Kuvvet ve Hareket"
});

TYT.topic({
  unit: "fiz-u3",
  id: "fiz-hareket",
  title: "Doğrusal Hareket ve Hareket Grafikleri",
  minutes: 55,
  level: 3,
  freq: 3,
  summary: "Konum, yer değiştirme, sürat, hız ve ivme kavramlarını; düzgün ve düzgün hızlanan doğrusal hareketi ve hareket grafiklerinin nasıl okunacağını öğreneceksin.",
  goals: [
    "Yer değiştirme ile alınan yolu, hız ile sürati ayırt eder.",
    "Düzgün ve düzgün hızlanan doğrusal harekette hız, ivme ve yer değiştirmeyi hesaplar.",
    "Konum–zaman ve hız–zaman grafiklerinde eğim ve alanı yorumlar.",
    "Gerçek hayattaki bir hareketi uygun grafikle modeller."
  ],
  sections: [
    {
      h: "Konum, yer değiştirme ve alınan yol",
      body: "Bir cismin hareketini anlatmak için önce bir **referans noktası** seçilir. Cismin bu noktaya göre yerine **konum** denir; konum vektöreldir.\n\n- **Yer değiştirme:** Son konum ile ilk konum arasındaki farktır: `Δx = x(son) − x(ilk)`. Vektöreldir; yalnızca başlangıç ve bitiş noktalarına bağlıdır.\n- **Alınan yol:** Cismin hareket boyunca izlediği yolun toplam uzunluğudur. Skalerdir ve hiçbir zaman negatif olmaz.\n\nÖrneğin 400 m'lik pistte bir tam tur atan koşucu 400 m yol almıştır ama başladığı yere döndüğü için yer değiştirmesi sıfırdır. Doğrusal yolda yön değiştirmeden giden bir cisimde ise alınan yol ile yer değiştirmenin büyüklüğü eşittir."
    },
    {
      h: "Sürat, hız ve ivme",
      body: "`Ortalama sürat = alınan yol / geçen süre` (skaler)\n\n`Ortalama hız = yer değiştirme / geçen süre` (vektörel)\n\nİkisinin de SI birimi m/s'dir. **İvme**, hızın birim zamandaki değişimidir:\n\n`a = Δv / Δt` (birimi m/s²)\n\nİvme ile hız **aynı yönlü** ise cisim hızlanır, **zıt yönlü** ise yavaşlar. Negatif ivme her zaman yavaşlama demek değildir: Negatif yönde giden bir cisme negatif yönde ivme verilirse cisim hızlanır. İvme sıfırsa hız sabittir."
    },
    {
      h: "Düzgün doğrusal hareket",
      body: "Hızın büyüklüğü ve yönü sabitse hareket **düzgün doğrusal harekettir**. İvme sıfırdır ve cisim eşit sürelerde eşit yollar alır:\n\n`x = v · t`\n\n- Konum–zaman (x–t) grafiği eğik bir doğrudur; **eğimi hızı** verir. Eğim büyükse cisim hızlıdır.\n- Hız–zaman (v–t) grafiği zaman eksenine paralel bir doğrudur; **altındaki alan yer değiştirmeyi** verir.\n- İvme–zaman (a–t) grafiği sıfır çizgisidir.\n\nÖrnek: 15 m/s sabit hızla giden bir otobüs 1 dakikada 15 · 60 = 900 m yol alır."
    },
    {
      h: "Düzgün hızlanan doğrusal hareket",
      body: "İvmenin sabit olduğu harekette hız, eşit sürelerde eşit miktarda değişir. Temel bağıntılar:\n\n- `v = v₀ + a · t`\n- `Δx = v₀ · t + ½ · a · t²`\n- `v² = v₀² + 2 · a · Δx`\n- `Δx = ((v₀ + v) / 2) · t`\n\nBu harekette x–t grafiği parabol biçiminde bir eğridir. v–t grafiği eğik bir doğrudur; **eğimi ivmeyi, alanı yer değiştirmeyi** verir. a–t grafiği yatay bir doğrudur; **alanı hız değişimini** verir.\n\n> ÖSYM ayrıntısı: Durgun hâlden düzgün hızlanan bir cismin ardışık eşit zaman aralıklarında aldığı yollar 1 : 3 : 5 : 7 … oranındadır."
    },
    {
      h: "Grafik okuma rehberi",
      body: "| Grafik | Eğim neyi verir? | Alan neyi verir? |\n| --- | --- | --- |\n| Konum–zaman | Hız | Anlamlı değil |\n| Hız–zaman | İvme | Yer değiştirme |\n| İvme–zaman | Anlamlı değil | Hız değişimi |\n\n- Hız–zaman grafiğinde zaman ekseninin **altında** kalan alan, negatif yöndeki yer değiştirmedir. Yer değiştirmede alanlar işaretleriyle toplanır; alınan yolda ise mutlak değerleri toplanır.\n- Hız grafiği zaman eksenini kesiyorsa cisim o anda **yön değiştirir**.\n- Konum–zaman grafiği yatay ise cisim durmaktadır.\n\n> Maarif bağlamı: Sorularda bir trafik kamerası, akıllı saat ya da hareket sensörü verisi tablo veya grafik olarak verilebilir. Önce eksenleri ve birimleri oku, sonra eğimin mi alanın mı istendiğine karar ver."
    }
  ],
  keyPoints: [
    "Yer değiştirme ve hız vektörel; alınan yol ve sürat skalerdir.",
    "a = Δv / Δt; ivme hızla aynı yönlüyse cisim hızlanır, zıt yönlüyse yavaşlar.",
    "Düzgün doğrusal hareket: v sabit, a = 0, x = v · t.",
    "Düzgün hızlanan hareket: v = v₀ + a·t, Δx = v₀·t + ½·a·t², v² = v₀² + 2·a·Δx.",
    "x–t grafiğinde eğim hızdır.",
    "v–t grafiğinde eğim ivme, alan yer değiştirmedir.",
    "a–t grafiğinde alan hız değişimidir.",
    "Durgun hâlden düzgün hızlanan cisim ardışık eşit sürelerde 1 : 3 : 5 … oranında yol alır."
  ],
  pitfalls: [
    "x–t grafiğindeki eğriyi cismin izlediği yol sanmak; grafik yörünge değildir.",
    "Negatif ivmeyi her zaman yavaşlama olarak yorumlamak.",
    "v–t grafiğinde eksenin altındaki alanı yer değiştirmede pozitif almak.",
    "İki cismin v–t grafiklerinin kesiştiği anı cisimlerin karşılaştığı an sanmak; o anda yalnızca hızları eşittir.",
    "km/h ile m/s birimlerini dönüştürmeden işlem yapmak."
  ],
  examples: [
    {
      q: "72 km/h hızla giden bir otomobilin sürücüsü fren yapıyor ve araç düzgün yavaşlayarak 4 s'de duruyor. Aracın ivmesi ve durana kadar aldığı yol nedir?",
      a: "Önce birim dönüşümü: 72 km/h = 72 / 3,6 = 20 m/s.\n\nİvme: `a = (0 − 20) / 4 = −5 m/s²`. Eksi işaret, ivmenin hıza zıt yönlü olduğunu, yani yavaşlamayı gösterir.\n\nAlınan yol, hız–zaman grafiğinin altındaki üçgenin alanıdır:\n\n`Δx = (20 · 4) / 2 = 40 m`\n\nAynı sonucu `Δx = ((v₀ + v) / 2) · t = (20 / 2) · 4 = 40 m` ile de bulursun."
    },
    {
      q: "Doğrusal yolda hareket eden bir cismin hız–zaman grafiği şöyle tarif ediliyor: 0–2 s arasında hız 10 m/s'de sabit; 2–6 s arasında hız düzgün azalarak 0'a iniyor; 6–8 s arasında hız ters yönde düzgün artarak −5 m/s oluyor. Cismin 0–8 s arasındaki yer değiştirmesini ve aldığı yolu bul.",
      a: "Alanları tek tek hesapla:\n\n- 0–2 s: dikdörtgen, 10 · 2 = 20 m\n- 2–6 s: üçgen, (10 · 4) / 2 = 20 m\n- 6–8 s: eksenin altında üçgen, (5 · 2) / 2 = 5 m (negatif yönde)\n\nYer değiştirme: 20 + 20 − 5 = **35 m**.\n\nAlınan yol: 20 + 20 + 5 = **45 m**.\n\nCisim t = 6 s anında yön değiştirdiği için yol ile yer değiştirme farklı çıktı."
    }
  ],
  quiz: [
    {
      q: "Bir koşucu 400 m'lik dairesel bir pistte bir tam turu 80 saniyede tamamlıyor. Koşucunun ortalama sürati ve ortalama hızının büyüklüğü sırasıyla kaç m/s'dir?",
      choices: ["5 ve 5", "0 ve 5", "5 ve 2,5", "5 ve 0", "2,5 ve 0"],
      answer: 3,
      why: "Ortalama sürat = 400 / 80 = 5 m/s. Koşucu başladığı noktaya döndüğü için yer değiştirmesi sıfırdır; bu yüzden ortalama hızı da sıfırdır."
    },
    {
      q: "Durgun hâlden harekete geçen bir araç, sabit 2 m/s² ivmeyle 5 saniye boyunca hızlanıyor. Araç bu sürede kaç metre yol alır?",
      choices: ["10", "25", "50", "20", "100"],
      answer: 1,
      why: "v₀ = 0 olduğundan Δx = ½ · a · t² = ½ · 2 · 5² = 25 m. 10 sayısı aracın 5. saniyenin sonundaki hızıdır (m/s), yol değildir."
    },
    {
      q: "Doğrusal bir yolda giden bisikletlinin hız–zaman grafiği şöyle tarif ediliyor: t = 0 anında hız 0'dır; 0–4 s arasında hız düzgün artarak 8 m/s'ye ulaşıyor; 4–10 s arasında hız 8 m/s'de sabit kalıyor. Bisikletlinin 0–10 s arasındaki yer değiştirmesi kaç metredir?",
      choices: ["48", "80", "64", "32", "16"],
      answer: 2,
      why: "Yer değiştirme, v–t grafiğinin altındaki alandır. 0–4 s üçgen: (4 · 8) / 2 = 16 m. 4–10 s dikdörtgen: 6 · 8 = 48 m. Toplam 16 + 48 = 64 m."
    },
    {
      q: "Doğrusal yolda hareket eden bir aracın konum–zaman grafiği şöyle tarif ediliyor: t = 0 anında x = 0'dan başlayan grafik, t = 5 s anında x = 30 m'ye ulaşan eğik bir doğru parçasıdır; t = 5 s ile t = 8 s arasında ise x = 30 m'de sabit kalan yatay bir doğru parçasıdır. Buna göre aşağıdakilerden hangisi doğrudur?",
      choices: ["Araç 0–5 s aralığında 6 m/s sabit hızla gitmiştir.", "Araç 0–5 s aralığında düzgün hızlanmıştır.", "Araç 5–8 s aralığında 30 m/s hızla gitmiştir.", "Araç 5–8 s aralığında yavaşlamıştır.", "Aracın 0–8 s aralığındaki yer değiştirmesi 60 m'dir."],
      answer: 0,
      why: "x–t grafiğinde eğik doğrunun eğimi sabit hızı verir: 30 / 5 = 6 m/s. 5–8 s aralığında konum değişmediği için araç durmaktadır. Toplam yer değiştirme 30 m'dir."
    },
    {
      q: "Yol kenarındaki ardışık iki elektrik direğinin arası 50 m'dir. Sabit süratle giden bir otobüsün ön tamponu bir direkten sonraki direğe 2,5 saniyede ulaşıyor. Otobüsün sürati kaç km/h'tir?",
      choices: ["20", "36", "54", "125", "72"],
      answer: 4,
      why: "v = 50 / 2,5 = 20 m/s. km/h'e çevirmek için 3,6 ile çarp: 20 · 3,6 = 72 km/h. 20 seçeneği birim dönüşümünü unutanların tuzağıdır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Doğrusal Hareket",
      subtitle: "Hız, ivme ve grafikler",
      say: "Merhaba! Bu derste cisimlerin düz bir yolda nasıl hareket ettiğini inceleyeceğiz. Yer değiştirme, hız ve ivme kavramlarını oturtup TYT'nin en sevdiği kısma, yani hareket grafiklerini okumaya geçeceğiz."
    },
    {
      type: "compare",
      title: "Yol mu, yer değiştirme mi?",
      left: { label: "Skaler", items: ["Alınan yol", "Ortalama sürat = yol / süre"] },
      right: { label: "Vektörel", items: ["Yer değiştirme", "Ortalama hız = yer değiştirme / süre"] },
      say: "Alınan yol, izlediğin yolun toplam uzunluğudur. Yer değiştirme ise yalnızca nereden başlayıp nerede bittiğine bakar. Pistte tam tur atan koşucu dört yüz metre yol alır ama yer değiştirmesi sıfırdır. Bu yüzden ortalama hızı da sıfır olur."
    },
    {
      type: "formula",
      title: "İvme",
      formula: "a = Δv / Δt",
      note: "Birimi m/s²",
      say: "İvme, hızın birim zamandaki değişimidir. Hız değişimini geçen süreye böleriz. İvme hızla aynı yöndeyse cisim hızlanır, zıt yöndeyse yavaşlar. Unutma, negatif ivme her zaman yavaşlama anlamına gelmez; yönlere bakmalısın."
    },
    {
      type: "bullets",
      title: "Düzgün hızlanan hareket",
      items: ["v = v₀ + a·t", "Δx = v₀·t + ½·a·t²", "v² = v₀² + 2·a·Δx", "Durgundan: yollar 1 : 3 : 5 …"],
      say: "İvme sabitse üç temel bağıntıyı kullanırız. Son hız, ilk hıza ivme çarpı zamanın eklenmesiyle bulunur. Yer değiştirme için ilk hız çarpı zamana, ivme çarpı zamanın karesinin yarısını ekleriz. Durgun hâlden başlayan cisim ardışık eşit sürelerde bir, üç, beş oranında yol alır."
    },
    {
      type: "compare",
      title: "Grafikte eğim ve alan",
      left: { label: "Eğim", items: ["Konum–zaman: hız", "Hız–zaman: ivme"] },
      right: { label: "Alan", items: ["Hız–zaman: yer değiştirme", "İvme–zaman: hız değişimi"] },
      say: "Grafik sorularında önce eksenlere bak. Konum zaman grafiğinde eğim hızı verir. Hız zaman grafiğinde eğim ivmeyi, alan ise yer değiştirmeyi verir. İvme zaman grafiğinde alan, hızdaki değişimdir."
    },
    {
      type: "example",
      title: "Fren mesafesi",
      q: "20 m/s hızla giden araç düzgün yavaşlayıp 4 s'de duruyor. Kaç m yol alır?",
      a: "Alan = (20 · 4) / 2 = 40 m; a = −5 m/s²",
      say: "Hız zaman grafiği yirmiden sıfıra inen bir doğrudur. Altındaki üçgenin alanı yirmi çarpı dört bölü iki, yani kırk metredir. İvme ise eksi beş metre bölü saniye karedir; eksi işaret aracın yavaşladığını gösterir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Yol skaler, yer değiştirme vektörel", "a = Δv / Δt", "v–t: eğim ivme, alan yer değiştirme", "Eksen kesilirse yön değişir"],
      say: "Özetleyelim: Yolu ve yer değiştirmeyi karıştırma. İvme, hızın değişim hızıdır. Hız zaman grafiğinde eğim ivmeyi, alan yer değiştirmeyi verir. Grafik zaman eksenini kesiyorsa cisim yön değiştirmiştir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "fiz-u3",
  id: "fiz-kuvvet-newton",
  title: "Kuvvet, Newton'un Hareket Yasaları ve Sürtünme",
  minutes: 55,
  level: 3,
  freq: 3,
  summary: "Kuvvetin ne olduğunu, dengelenmiş ve dengelenmemiş kuvvetleri, Newton'un üç hareket yasasını ve sürtünme kuvvetinin bağlı olduğu etkenleri öğreneceksin.",
  goals: [
    "Cisme etki eden kuvvetleri belirleyip net kuvveti bulur.",
    "Dengelenmiş ve dengelenmemiş kuvvetlerin hareket üzerindeki etkisini yorumlar.",
    "F = m · a bağıntısıyla ivme, kuvvet ya da kütle hesaplar.",
    "Etki–tepki kuvvet çiftlerini doğru eşleştirir.",
    "Sürtünme kuvvetinin bağlı olduğu ve olmadığı etkenleri ayırt eder."
  ],
  sections: [
    {
      h: "Kuvvet ve ağırlık",
      body: "Kuvvet, bir cismin hareket durumunu (hızını ya da yönünü) veya şeklini değiştirebilen etkidir. Vektörel bir büyüklüktür, birimi newtondur (N) ve dinamometreyle ölçülür. Doğadaki temel kuvvetler kütle çekim, elektromanyetik, güçlü nükleer ve zayıf nükleer kuvvetlerdir.\n\nBir cismin **ağırlığı**, Dünya'nın onu çekme kuvvetidir:\n\n`G = m · g`\n\nTYT'de g genellikle 10 m/s² (10 N/kg) alınır; 3 kg'lık bir cismin ağırlığı 30 N'dur. Kütle her yerde aynıdır, ağırlık ise g'ye bağlıdır: Ay'da g yaklaşık 1,6 m/s² olduğu için aynı cisim Ay'da daha hafiftir."
    },
    {
      h: "Dengelenmiş ve dengelenmemiş kuvvetler",
      body: "Bir cisme etki eden tüm kuvvetlerin vektörel toplamına **net (bileşke) kuvvet** denir.\n\n- **Net kuvvet sıfırsa** kuvvetler dengelenmiştir. Cisim duruyorsa durmaya, hareket ediyorsa **sabit hızla** doğrusal gitmeye devam eder.\n- **Net kuvvet sıfır değilse** kuvvetler dengelenmemiştir. Cisim hızlanır, yavaşlar ya da yön değiştirir.\n\n> Dikkat: Sabit hızla giden bir araçta motorun itme kuvveti ile sürtünme ve hava direnci dengededir; net kuvvet sıfırdır. Hareket etmek için net kuvvet gerekmez, hız değiştirmek için gerekir."
    },
    {
      h: "Birinci yasa: eylemsizlik",
      body: "Net kuvvetin sıfır olduğu bir cisim hareket durumunu korur. Cisimlerin hareket durumunu koruma eğilimine **eylemsizlik** denir ve eylemsizlik kütle arttıkça artar. Otobüs aniden fren yapınca yolcuların öne savrulması, aniden kalkınca geriye doğru itilmiş gibi olması, halının sopayla dövülerek tozunun çıkarılması ve emniyet kemerinin hayat kurtarması eylemsizlikle açıklanır."
    },
    {
      h: "İkinci yasa: temel yasa",
      body: "Bir cisme net kuvvet etki ederse cisim, net kuvvet yönünde ivme kazanır:\n\n`F(net) = m · a`\n\n1 N, 1 kg kütleye 1 m/s² ivme kazandıran kuvvettir. Aynı kuvvet uygulandığında kütlesi büyük olan cismin ivmesi küçük olur.\n\nÖrnek: 4 kg'lık bir kutu 20 N'luk kuvvetle çekiliyor ve kutuya 8 N'luk sürtünme kuvveti etki ediyor. Net kuvvet 20 − 8 = 12 N, ivme 12 / 4 = 3 m/s²'dir."
    },
    {
      h: "Üçüncü yasa: etki–tepki",
      body: "Bir cisim diğerine kuvvet uygularsa diğeri de ona **eşit büyüklükte ve zıt yönde** bir kuvvet uygular. Etki ve tepki kuvvetleri **farklı cisimlere** etki ettiği için birbirini dengelemez. Roketin gazı geriye püskürterek ileri gitmesi, yüzücünün suyu geriye itmesi ve tüfeğin geri tepmesi bu yasayla açıklanır.\n\n> ÖSYM tuzağı: Masadaki kitabın ağırlığı ile masanın kitaba uyguladığı tepki kuvveti eşit ve zıttır ama etki–tepki çifti değildir; ikisi de kitaba etki eder. Ağırlığın tepkisi, kitabın Dünya'yı çekme kuvvetidir."
    },
    {
      h: "Sürtünme kuvveti",
      body: "Sürtünme kuvveti, birbirine temas eden yüzeyler arasında harekete ya da hareket eğilimine **zıt yönde** oluşur. Kayan bir cisim için:\n\n`f = k · N`\n\nBurada k sürtünme katsayısı, N ise yüzeyin cisme uyguladığı tepki kuvvetidir (yatay düzlemde N = m · g).\n\n- Sürtünme, yüzeylerin cinsine (pürüzlülüğüne) ve cismi yüzeye bastıran kuvvete **bağlıdır**.\n- Temas yüzeyinin alanına ve TYT düzeyinde cismin hızına **bağlı değildir**.\n- Cisim kımıldamıyorsa sürtünme, uygulanan kuvvete eşittir ve belli bir en büyük değere kadar artar (statik sürtünme). Cisim kaymaya başladıktan sonraki kinetik sürtünme genellikle bu en büyük değerden küçüktür.\n\nSürtünme yürümemizi ve fren yapmamızı sağlar; motor parçalarını aşındırdığı için yağlama ile azaltılır."
    }
  ],
  keyPoints: [
    "Kuvvet vektöreldir, birimi newtondur; ağırlık G = m · g.",
    "Net kuvvet sıfırsa cisim durur ya da sabit hızla gider.",
    "Net kuvvet sıfır değilse cisim ivmelenir: hızlanır, yavaşlar ya da yön değiştirir.",
    "F(net) = m · a; ivme net kuvvetle aynı yöndedir.",
    "Etki–tepki kuvvetleri eşit büyüklükte, zıt yönde ve farklı cisimlere etki eder.",
    "f = k · N; sürtünme yüzey cinsine ve tepki kuvvetine bağlıdır, temas alanına bağlı değildir.",
    "Duran cisimde sürtünme, en büyük değerine ulaşana kadar uygulanan kuvvete eşittir."
  ],
  pitfalls: [
    "Hareket eden her cisme net kuvvet etki ettiğini sanmak; sabit hızda net kuvvet sıfırdır.",
    "Ağırlık ile masanın tepki kuvvetini etki–tepki çifti saymak.",
    "Duran bir cisme etki eden sürtünmeyi her zaman k · N almak; cisim kaymıyorsa sürtünme uygulanan kuvvete eşittir.",
    "Kütle ile ağırlığı karıştırmak; kütle kg, ağırlık N ile ölçülür.",
    "Sürtünmenin temas yüzeyinin alanı büyüdükçe arttığını düşünmek."
  ],
  examples: [
    {
      q: "Kütlesi 8 kg olan bir sandık, yatay ve sürtünmeli bir zeminde yatay 40 N'luk kuvvetle çekiliyor. Sürtünme katsayısı 0,3 ise sandığın ivmesi kaç m/s²'dir? (g = 10 m/s²)",
      a: "1. Tepki kuvveti: N = m · g = 8 · 10 = 80 N.\n2. Sürtünme kuvveti: f = k · N = 0,3 · 80 = 24 N.\n3. Net kuvvet: 40 − 24 = 16 N.\n4. İvme: `a = F(net) / m = 16 / 8 = 2 m/s²`.\n\nUygulanan kuvvet 24 N'dan küçük olsaydı sandık kaymaz, sürtünme kuvveti uygulanan kuvvete eşit olurdu (en büyük statik sürtünmenin kinetik sürtünmeye eşit olduğu varsayımıyla)."
    },
    {
      q: "Dünya'da ağırlığı 600 N olan bir astronotun Ay'daki kütlesi ve ağırlığı nedir? (g(Dünya) = 10 m/s², g(Ay) ≈ 1,6 m/s²)",
      a: "Kütle: m = G / g = 600 / 10 = 60 kg. Kütle madde miktarı olduğu için Ay'da da **60 kg**'dır.\n\nAy'daki ağırlık: `G = m · g = 60 · 1,6 = 96 N`.\n\nAstronot Ay'da daha hafiftir ama kütlesi, dolayısıyla eylemsizliği değişmemiştir."
    }
  ],
  quiz: [
    {
      q: "Yatay ve sürtünmeli bir yüzeydeki 5 kg kütleli kutu, yatay 30 N'luk kuvvetle çekiliyor. Kutu ile yüzey arasındaki sürtünme katsayısı 0,2 olduğuna göre kutunun ivmesi kaç m/s²'dir? (g = 10 m/s²)",
      choices: ["4", "6", "2", "5", "3"],
      answer: 0,
      why: "N = 5 · 10 = 50 N, f = 0,2 · 50 = 10 N. F(net) = 30 − 10 = 20 N, a = 20 / 5 = 4 m/s². 6 m/s², sürtünmeyi hesaba katmayanların bulduğu değerdir."
    },
    {
      q: "Yatay bir masanın üzerinde duran kitap için aşağıdakilerden hangisi bir etki–tepki kuvvet çiftidir?",
      choices: ["Kitabın ağırlığı ile masanın kitaba uyguladığı tepki kuvveti", "Masanın ağırlığı ile yerin masaya uyguladığı kuvvet", "Kitabın ağırlığı ile masanın ağırlığı", "Masanın kitaba uyguladığı kuvvet ile yerin masaya uyguladığı kuvvet", "Kitabın masaya uyguladığı kuvvet ile masanın kitaba uyguladığı kuvvet"],
      answer: 4,
      why: "Etki–tepki kuvvetleri iki cisim arasındaki karşılıklı kuvvetlerdir ve farklı cisimlere etki eder: Kitap masayı iter, masa da kitabı iter. Kitabın ağırlığı ile masanın tepki kuvveti ise aynı cisme (kitaba) etki eden dengeleyici kuvvetlerdir."
    },
    {
      q: "Düz bir yolda sabit hızla ilerleyen otobüste ayakta duran bir yolcu, otobüs aniden fren yapınca öne doğru savruluyor. Bu durum en iyi hangi kavramla açıklanır?",
      choices: ["Etki–tepki", "Eylemsizlik", "Sürtünmenin yüzey alanına bağlı olması", "Kaldırma kuvveti", "Kütle çekimi"],
      answer: 1,
      why: "Otobüs yavaşlarken yolcunun vücudu eylemsizliği nedeniyle hareketini sürdürmek ister ve öne savrulur. Bu, Newton'un birinci yasasıdır."
    },
    {
      q: "Bir öğrenci, yatay masa üzerindeki tahta bloğu dinamometreyle yavaşça artan bir kuvvetle çekiyor. Dinamometre 6 N'u gösterene kadar blok hareket etmiyor; 6 N'u aşınca harekete geçiyor ve ardından 4 N'luk kuvvetle sabit hızla çekilebiliyor. Buna göre aşağıdakilerden hangisi doğrudur?",
      choices: ["Dinamometre 3 N gösterirken bloğa etki eden sürtünme kuvveti sıfırdır.", "Blok sabit hızla giderken bloğa etki eden net kuvvet 4 N'dur.", "Kinetik sürtünme kuvveti 6 N'dur.", "Blok sabit hızla giderken kinetik sürtünme kuvveti 4 N'dur.", "Bloğun üzerine ek kütle konursa sürtünme kuvveti değişmez."],
      answer: 3,
      why: "Sabit hızda net kuvvet sıfırdır; çekme kuvveti kinetik sürtünmeye eşittir: 4 N. Blok dururken 3 N'luk kuvvete 3 N'luk statik sürtünme karşılık verir. Ek kütle tepki kuvvetini artırır, sürtünme de artar."
    },
    {
      q: "Kütleleri 2 kg ve 3 kg olan K ve L blokları, sürtünmesiz yatay düzlemde birbirine değecek şekilde yan yana duruyor. K bloğuna yatay 20 N'luk kuvvet uygulanarak iki blok birlikte itiliyor. K'nin L'ye uyguladığı kuvvet kaç N'dur?",
      choices: ["8", "20", "12", "4", "10"],
      answer: 2,
      why: "Sistemin ivmesi a = 20 / (2 + 3) = 4 m/s². L'yi hızlandıran tek yatay kuvvet K'nin uyguladığı kuvvettir: F = 3 · 4 = 12 N. 8 N ise K'ye etki eden net kuvvettir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Kuvvet ve Newton Yasaları",
      subtitle: "Hareketin nedeni",
      say: "Merhaba! Önceki derste hareketi anlattık, şimdi hareketin nedenine geçiyoruz: kuvvet. Newton'un üç hareket yasasını ve hayatımızın her yerinde olan sürtünme kuvvetini birlikte inceleyeceğiz. Bu konu TYT fizik sorularının en sık başvurduğu temellerden biridir."
    },
    {
      type: "compare",
      title: "Net kuvvet ne diyor?",
      left: { label: "Net kuvvet = 0", items: ["Duran cisim durur", "Hareketli cisim sabit hızla gider", "Kuvvetler dengelenmiş"] },
      right: { label: "Net kuvvet ≠ 0", items: ["Hızlanır ya da yavaşlar", "Yön değiştirebilir", "Kuvvetler dengelenmemiş"] },
      say: "Cisme etki eden kuvvetlerin toplamı sıfırsa kuvvetler dengelenmiştir. Bu durumda cisim ya durur ya da sabit hızla gitmeye devam eder. Toplam sıfır değilse cisim hızlanır, yavaşlar ya da yön değiştirir."
    },
    {
      type: "bullets",
      title: "Birinci yasa: eylemsizlik",
      items: ["Cisim hareket durumunu korur", "Fren yapınca yolcular öne savrulur", "Emniyet kemeri bu yüzden şart", "Eylemsizlik kütleyle artar"],
      say: "Birinci yasaya göre net kuvvet yoksa cisim hareket durumunu korur. Otobüs aniden fren yaptığında vücudun hareketine devam etmek ister ve öne savrulursun. Kütlesi büyük olan cisimlerin eylemsizliği de büyüktür."
    },
    {
      type: "formula",
      title: "İkinci yasa",
      formula: "F(net) = m · a",
      note: "1 N = 1 kg · m/s²",
      say: "İkinci yasa, net kuvvetin kütle ile ivmenin çarpımına eşit olduğunu söyler. Aynı kuvveti uyguladığında kütlesi büyük olan cisim daha az ivme kazanır. İvmenin yönü her zaman net kuvvetin yönüyle aynıdır."
    },
    {
      type: "bullets",
      title: "Üçüncü yasa: etki–tepki",
      items: ["Eşit büyüklükte, zıt yönde", "Farklı cisimlere etki eder", "Birbirini dengelemez", "Roket, yüzücü, geri tepme"],
      say: "Üçüncü yasaya göre sen bir cismi itersen o da seni aynı büyüklükte ve zıt yönde iter. Bu iki kuvvet farklı cisimlere etki ettiği için birbirini dengelemez. Roketler gazı geriye iterek ileri gider."
    },
    {
      type: "example",
      title: "Sürtünmeli zemin",
      q: "8 kg sandık 40 N ile çekiliyor, k = 0,3. İvme kaç? (g = 10 m/s²)",
      a: "N = 80 N, f = 24 N, F(net) = 16 N, a = 2 m/s²",
      say: "Önce tepki kuvvetini buluruz: sekiz çarpı on, seksen newton. Sürtünme, katsayı ile tepki kuvvetinin çarpımıdır, yani yirmi dört newton. Net kuvvet on altı newton olur. Bunu kütleye bölersek ivme iki metre bölü saniye karedir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Sabit hız: net kuvvet sıfır", "F(net) = m · a", "Etki–tepki farklı cisimlere etki eder", "Sürtünme temas alanına bağlı değil"],
      say: "Özetleyelim: Sabit hızla giden cisimde net kuvvet sıfırdır. Net kuvvet kütle çarpı ivmedir. Etki tepki kuvvetleri farklı cisimlere etki eder. Sürtünme yüzeyin cinsine ve tepki kuvvetine bağlıdır, temas alanına bağlı değildir. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "fizik",
  id: "fiz-u4",
  order: 103,
  title: "Enerji",
  grade: 9,
  maarif: "Fizik 9. sınıf, 4. ünite ve Fizik 10. sınıf, 2. ünite: Enerji"
});

TYT.topic({
  unit: "fiz-u4",
  id: "fiz-is-guc-enerji",
  title: "İş, Güç ve Enerji",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Fizik anlamında işi, gücü, kinetik ve potansiyel enerjiyi, enerjinin korunumu ve dönüşümlerini, verimi ve enerji kaynaklarını öğreneceksin.",
  goals: [
    "Bir durumda fizik anlamında iş yapılıp yapılmadığını belirler ve işi hesaplar.",
    "Güç ve verim hesapları yapar.",
    "Kinetik ve potansiyel enerji arasındaki dönüşümleri enerjinin korunumuyla açıklar.",
    "Enerji kaynaklarını yenilenebilirlik ve çevresel etki açısından karşılaştırır."
  ],
  sections: [
    {
      h: "Fizik anlamında iş",
      body: "Bir kuvvet, uygulandığı cismi **kendi doğrultusunda** yer değiştiriyorsa iş yapar:\n\n`W = F · Δx`\n\nİşin birimi joule'dür (1 J = 1 N · m). Kuvvet–yol grafiğinin altındaki alan da işi verir.\n\nİş yapılmayan durumlar TYT'nin sevdiği yerdir:\n\n- Cisim yer değiştirmiyorsa (duvarı itmek, yükü havada sabit tutmak) iş sıfırdır.\n- Kuvvet hareket doğrultusuna dikse iş sıfırdır. Elinde çantayla yatay yolda yürüyen öğrencinin çantayı tutan kuvveti yukarı, hareket ise yatay olduğu için bu kuvvet iş yapmaz.\n- Sürtünme kuvveti harekete zıt olduğu için negatif iş yapar; cismin mekanik enerjisi azalır ve ısıya dönüşür."
    },
    {
      h: "Güç",
      body: "Güç, birim zamanda yapılan iş ya da aktarılan enerjidir:\n\n`P = W / t`\n\nBirimi watt'tır (1 W = 1 J/s); 1 kW = 1000 W. Aynı işi daha kısa sürede yapan makine daha güçlüdür. Bir cismi sabit hızla hareket ettiren kuvvet için `P = F · v` bağıntısı da kullanılabilir.\n\nÖrnek: 500 kg'lık yükü sabit hızla 20 m yükseğe 10 s'de çıkaran bir asansörün yaptığı iş `W = m · g · h = 500 · 10 · 20 = 100.000 J`, gücü ise 100.000 / 10 = 10.000 W = 10 kW'tır."
    },
    {
      h: "Kinetik ve potansiyel enerji",
      body: "Enerji, iş yapabilme yeteneğidir; birimi de joule'dür.\n\n- **Kinetik enerji** (hareket enerjisi): `Ek = ½ · m · v²`. Hız 2 katına çıkarsa kinetik enerji **4 katına** çıkar; hızlı giden araçların fren mesafesinin çok uzamasının nedeni budur.\n- **Çekim potansiyel enerjisi**: `Ep = m · g · h`. Yükseklik, seçilen bir referans seviyesine göre ölçülür.\n- **Esneklik potansiyel enerjisi**: Sıkıştırılmış ya da gerilmiş yayda depolanır: `Ep = ½ · k · x²` (k: yay sabiti, x: sıkışma ya da uzama miktarı).\n\nKinetik ve potansiyel enerjinin toplamına **mekanik enerji** denir."
    },
    {
      h: "Enerjinin korunumu ve dönüşümleri",
      body: "Enerji yoktan var edilemez, var olan enerji yok edilemez; yalnızca bir türden başka bir türe dönüşür. Sürtünmesiz ortamda mekanik enerji korunur:\n\n`m · g · h = ½ · m · v²` ⇒ `v = √(2 · g · h)`\n\nBu sonuç kütleden bağımsızdır: Hava direnci yoksa aynı yükseklikten bırakılan tüm cisimler yere aynı hızla çarpar.\n\nSürtünme varsa mekanik enerjinin bir kısmı ısı ve sese dönüşür; mekanik enerji azalır ama **toplam enerji yine korunur**. Hidroelektrik santralde suyun potansiyel enerjisi önce kinetik enerjiye, türbin ve jeneratörde de elektrik enerjisine dönüşür. Salıncak, lunapark treni ve zıplayan top da bu dönüşümlere örnektir."
    },
    {
      h: "Verim ve enerji kaynakları",
      body: "Hiçbir makine kendisine verilen enerjinin tamamını istenen işe çeviremez; bir kısmı ısı ve ses olarak çevreye yayılır:\n\n`Verim = (yararlı enerji / harcanan enerji) · 100`\n\nVerim her zaman %100'den küçüktür. LED lambalar, aynı ışığı akkor lambalardan çok daha az enerjiyle verdiği için daha verimlidir.\n\n| Yenilenebilir | Yenilenemez |\n| --- | --- |\n| Güneş, rüzgâr, hidroelektrik | Kömür, petrol, doğal gaz (fosil) |\n| Jeotermal, biyokütle, dalga ve gelgit | Nükleer (uranyum) |\n\nFosil yakıtlar yanınca karbondioksit açığa çıkarır ve küresel ısınmayı hızlandırır. Yenilenebilir kaynakların da sınırlılıkları vardır: Güneş ve rüzgâr kesintilidir, barajlar akarsu ekosistemini etkiler. Sorularda sürdürülebilirlik bağlamında bir şehrin enerji planı ya da bir tablo verilip karşılaştırma yapman istenebilir."
    }
  ],
  keyPoints: [
    "W = F · Δx; kuvvet harekete dikse ya da yer değiştirme yoksa iş sıfırdır.",
    "P = W / t; birimi watt (J/s).",
    "Ek = ½ · m · v²; hız 2 katına çıkarsa kinetik enerji 4 katına çıkar.",
    "Ep = m · g · h; yayda Ep = ½ · k · x².",
    "Sürtünmesiz ortamda mekanik enerji korunur; v = √(2 · g · h) kütleden bağımsızdır.",
    "Sürtünmede mekanik enerji ısıya dönüşür; toplam enerji korunur.",
    "Verim = (yararlı / harcanan) · 100; her zaman %100'den küçüktür.",
    "Fosil yakıtlar ve nükleer enerji yenilenemez; güneş, rüzgâr, su, jeotermal ve biyokütle yenilenebilirdir."
  ],
  pitfalls: [
    "Yükü sabit tutan ya da yatay taşıyan kişinin, yükü tutan kuvvetle iş yaptığını sanmak.",
    "Hız 2 katına çıkınca kinetik enerjinin de 2 katına çıktığını düşünmek.",
    "Hava direnci yokken ağır cisimlerin yere daha hızlı çarptığını sanmak.",
    "Sürtünmeli ortamda enerjinin yok olduğunu söylemek; enerji ısıya dönüşür.",
    "Nükleer enerjiyi yenilenebilir saymak."
  ],
  examples: [
    {
      q: "Kütlesi 2 kg olan bir cisim, 5 m yükseklikteki bir rampanın tepesinden serbest bırakılıyor. a) Rampa sürtünmesiz ise cisim rampanın dibine kaç m/s hızla ulaşır? b) Rampa sürtünmeli olsaydı ve cisim dibe 8 m/s hızla ulaşsaydı, kaç J enerji ısıya dönüşürdü? (g = 10 m/s²)",
      a: "a) Tepedeki potansiyel enerji: `Ep = 2 · 10 · 5 = 100 J`. Sürtünme yoksa tamamı kinetik enerjiye dönüşür:\n\n`½ · 2 · v² = 100` ⇒ `v² = 100` ⇒ `v = 10 m/s`\n\nb) Dipteki kinetik enerji: `Ek = ½ · 2 · 8² = 64 J`.\n\nIsıya dönüşen enerji: 100 − 64 = **36 J**. Toplam enerji korunmuştur; yalnızca bir kısmı mekanik enerji olmaktan çıkmıştır."
    },
    {
      q: "Gücü 1500 W olan bir su ısıtıcısı 2 dakika çalışıyor ve suya 144.000 J ısı aktarıyor. Isıtıcının verimi yüzde kaçtır?",
      a: "Harcanan elektrik enerjisi: `E = P · t = 1500 · 120 = 180.000 J`.\n\nVerim: `(144.000 / 180.000) · 100 = 80`.\n\nIsıtıcının verimi **%80**'dir; kalan 36.000 J çevreye ve kaba yayılmıştır."
    }
  ],
  quiz: [
    {
      q: "Kütlesi 2 kg olan bir top 20 m yükseklikten serbest bırakılıyor. Hava direnci önemsiz olduğuna göre top yere çarpmadan hemen önce kaç m/s hıza sahip olur? (g = 10 m/s²)",
      choices: ["10", "40", "400", "200", "20"],
      answer: 4,
      why: "Mekanik enerji korunur: m · g · h = ½ · m · v² ⇒ v = √(2 · 10 · 20) = √400 = 20 m/s. Sonuç kütleden bağımsızdır; 2 kg bilgisi çeldiricidir."
    },
    {
      q: "Bir sürücü otomobilinin hızını 50 km/h'ten 100 km/h'e çıkarıyor. Otomobilin kinetik enerjisi kaç katına çıkar?",
      choices: ["2", "√2", "4", "8", "16"],
      answer: 2,
      why: "Ek = ½ · m · v²; hız 2 katına çıktığında kinetik enerji 2² = 4 katına çıkar. Yüksek hızlarda fren mesafesinin hızla uzamasının nedeni budur."
    },
    {
      q: "Bir şantiyede vinç, 400 kg kütleli bir yükü sabit hızla 15 m yükseğe 20 saniyede çıkarıyor. Vincin yüke aktardığı ortalama güç kaç W'tır? (g = 10 m/s²)",
      choices: ["300", "1200", "6000", "3000", "60.000"],
      answer: 3,
      why: "W = m · g · h = 400 · 10 · 15 = 60.000 J. P = W / t = 60.000 / 20 = 3000 W. 60.000 değeri işin kendisidir, güç değildir."
    },
    {
      q: "Aşağıdaki durumların hangisinde belirtilen kuvvet fizik anlamında iş yapmaz?",
      choices: ["Bir kutuyu yerden masaya kaldıran kişinin uyguladığı kuvvet", "Çantasını elinde tutarak yatay koridorda sabit hızla yürüyen öğrencinin çantaya uyguladığı kuvvet", "Yatay yolda bir arabayı iterek hareket ettiren kişinin uyguladığı kuvvet", "Bir yayı elle sıkıştıran kişinin uyguladığı kuvvet", "Yolcuları yukarı taşıyan asansörün kabine uyguladığı kuvvet"],
      answer: 1,
      why: "Öğrencinin çantaya uyguladığı kuvvet yukarı yönlüdür, çantanın yer değiştirmesi ise yataydır. Kuvvet hareket doğrultusuna dik olduğu için iş sıfırdır. Diğer durumlarda kuvvet doğrultusunda yer değiştirme vardır."
    },
    {
      q: "Bir elektrik motoruna 2000 J elektrik enerjisi verildiğinde motor 1200 J'lük iş yapıyor; kalan enerji ısı ve ses olarak çevreye yayılıyor. Motorun verimi yüzde kaçtır?",
      choices: ["60", "40", "80", "120", "75"],
      answer: 0,
      why: "Verim = (1200 / 2000) · 100 = %60. %40 ise ısı ve ses olarak çevreye yayılan enerjinin oranıdır."
    },
    {
      q: "Bir belediye, karbon salımını azaltmak için elektrik üretimini yenilenebilir enerji kaynaklarına kaydırmayı planlıyor. Aşağıdaki santral türlerinden hangisi bu plana uygun değildir?",
      choices: ["Jeotermal santral", "Rüzgâr santrali", "Doğal gaz çevrim santrali", "Güneş enerjisi santrali", "Hidroelektrik santral"],
      answer: 2,
      why: "Doğal gaz bir fosil yakıttır; yenilenemez ve yakıldığında karbondioksit salar. Diğer santraller yenilenebilir kaynak kullanır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "İş, Güç ve Enerji",
      subtitle: "Enerji kaybolmaz, dönüşür",
      say: "Merhaba! Bu derste fizikteki işin günlük dildeki işten ne kadar farklı olduğunu göreceğiz. Ardından güç, kinetik ve potansiyel enerji, enerjinin korunumu ve verim konularını, son olarak da enerji kaynaklarını konuşacağız."
    },
    {
      type: "formula",
      title: "Fizik anlamında iş",
      formula: "W = F · Δx",
      note: "Kuvvet harekete dikse iş sıfır",
      say: "İş, kuvvet ile kuvvet doğrultusundaki yer değiştirmenin çarpımıdır. Duvarı ne kadar itersen it, duvar kımıldamıyorsa iş yapmazsın. Çantanı tutarak yatay yolda yürüdüğünde de çantayı tutan kuvvet iş yapmaz, çünkü kuvvet harekete diktir."
    },
    {
      type: "compare",
      title: "Enerji türleri",
      left: { label: "Kinetik", items: ["Ek = ½ · m · v²", "Hız 2 kat → enerji 4 kat"] },
      right: { label: "Potansiyel", items: ["Ep = m · g · h", "Yay: ½ · k · x²"] },
      say: "Hareket eden her cismin kinetik enerjisi vardır ve bu enerji hızın karesiyle artar. Hızını iki katına çıkarırsan enerjin dört katına çıkar. Yüksekteki cisimlerin çekim potansiyel enerjisi, sıkıştırılmış yayların ise esneklik potansiyel enerjisi vardır."
    },
    {
      type: "formula",
      title: "Enerjinin korunumu",
      formula: "m · g · h = ½ · m · v²",
      note: "v = √(2 · g · h), kütleden bağımsız",
      say: "Sürtünme yoksa mekanik enerji korunur. Yüksekten bırakılan cismin potansiyel enerjisi kinetik enerjiye dönüşür. Hızı bulurken kütleler sadeleşir, bu yüzden hava direnci yoksa ağır ve hafif cisimler yere aynı hızla çarpar."
    },
    {
      type: "example",
      title: "Sürtünmeli rampa",
      q: "2 kg cisim 5 m'den kayıyor, dibe 8 m/s ile ulaşıyor. Isıya dönüşen enerji?",
      a: "Ep = 100 J, Ek = 64 J → ısı = 36 J",
      say: "Tepede yüz joule potansiyel enerji var. Dipte cismin kinetik enerjisi altmış dört joule. Aradaki otuz altı joule kaybolmadı, sürtünme yüzünden ısıya dönüştü. Toplam enerji her zaman korunur."
    },
    {
      type: "compare",
      title: "Enerji kaynakları",
      left: { label: "Yenilenebilir", items: ["Güneş, rüzgâr", "Hidroelektrik, jeotermal", "Biyokütle, dalga"] },
      right: { label: "Yenilenemez", items: ["Kömür, petrol", "Doğal gaz", "Nükleer (uranyum)"] },
      say: "Güneş, rüzgâr, akarsu ve yer altındaki sıcak su gibi kaynaklar kendini yenileyebilir. Kömür, petrol, doğal gaz ve nükleer yakıtlar ise sınırlıdır. Fosil yakıtlar karbondioksit salarak küresel ısınmaya katkıda bulunur."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["W = F · Δx, P = W / t", "Ek hızın karesiyle artar", "Enerji korunur, dönüşür", "Verim her zaman %100'den az"],
      say: "Özetleyelim: İş için kuvvet doğrultusunda yer değiştirme gerekir. Güç, işin ne kadar hızlı yapıldığını gösterir. Enerji yok olmaz, dönüşür. Hiçbir makinenin verimi yüzde yüz olamaz. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "fiz-u4",
  id: "fiz-isi-sicaklik",
  title: "Isı, Sıcaklık ve İç Enerji",
  minutes: 60,
  level: 3,
  freq: 3,
  summary: "Isı, sıcaklık ve iç enerji farkını; Q = m · c · ΔT ile ısı alışverişini, hâl değişimini, ısıl dengeyi, enerjinin iletim yollarını ve genleşmeyi öğreneceksin.",
  goals: [
    "Isı, sıcaklık ve iç enerji kavramlarını ayırt eder.",
    "Q = m · c · ΔT ve Q = m · L bağıntılarıyla ısı hesapları yapar.",
    "Sıcaklık–zaman grafiklerinde hâl değişimi bölgelerini yorumlar.",
    "Isıl denge sıcaklığını hesaplar; ısı aktarım yollarını örneklerle açıklar.",
    "Genleşmenin günlük hayattaki sonuçlarını ve alınan önlemleri değerlendirir."
  ],
  sections: [
    {
      h: "Isı, sıcaklık ve iç enerji",
      body: "Maddeyi oluşturan tanecikler sürekli hareket eder. Taneciklerin kinetik ve potansiyel enerjilerinin toplamına **iç enerji** denir; iç enerji madde miktarına bağlıdır.\n\n**Sıcaklık**, taneciklerin ortalama kinetik enerjisinin bir göstergesidir; termometreyle ölçülür ve madde miktarına bağlı değildir. **Isı** ise sıcaklık farkı nedeniyle sıcak maddeden soğuk maddeye aktarılan enerjidir; birimi joule ya da kaloridir (1 cal ≈ 4,18 J). Bir madde ısı içermez, iç enerjiye sahiptir; ısıdan yalnızca enerji aktarılırken söz edilir.\n\nBir kova ılık suyun iç enerjisi, bir bardak kaynar suyunkinden büyük olabilir; ama sıcaklığı küçüktür.\n\nSıcaklık ölçekleri arasında dönüşüm: `C / 100 = (F − 32) / 180 = (K − 273) / 100`. Örneğin 25 °C = 298 K = 77 °F."
    },
    {
      h: "Isı alışverişi: Q = m · c · ΔT",
      body: "Bir maddenin sıcaklığını değiştirmek için gereken ısı:\n\n`Q = m · c · ΔT`\n\n**Öz ısı (c)**, 1 g maddenin sıcaklığını 1 °C artırmak için gereken ısıdır ve ayırt edici bir özelliktir. Suyun öz ısısı 1 cal/g·°C, buzunki 0,5 cal/g·°C'dir. `m · c` çarpımına **ısı sığası** denir; madde miktarına bağlı olduğu için ayırt edici değildir.\n\nÖz ısısı büyük olan madde geç ısınır, geç soğur. Suyun öz ısısı karanın öz ısısından büyük olduğu için deniz kenarındaki yerleşimlerde gece ile gündüz arasındaki sıcaklık farkı azdır."
    },
    {
      h: "Hâl değişimi",
      body: "Erime–donma, buharlaşma–yoğuşma ve süblimleşme–kırağılaşma hâl değişimleridir. Saf bir madde hâl değiştirirken **sıcaklığı sabit kalır**; alınan ısı tanecikler arasındaki bağları zayıflatır, yani iç enerjiyi (taneciklerin potansiyel enerjisini) artırır. Donma ve yoğuşmada ise madde aynı miktarda ısıyı çevreye verir ve iç enerjisi azalır:\n\n`Q = m · L` (L: hâl değişim ısısı)\n\nSu için erime ısısı 80 cal/g, buharlaşma ısısı 540 cal/g'dır. Sıcaklık–zaman grafiğinde eğik bölgeler sıcaklık değişimini, **yatay bölgeler hâl değişimini** gösterir.\n\n- Dış basınç artınca kaynama noktası yükselir (düdüklü tencere); yükseklere çıkınca basınç azaldığı için düşer.\n- Suya tuz gibi bir madde karışınca donma noktası düşer, kaynama noktası yükselir; kışın yollara bu yüzden tuz serpilir.\n- Buharlaşma her sıcaklıkta ve yalnızca yüzeyde olur; buharlaşan sıvı çevreden ısı alır. Terlemenin serinletmesi bundandır."
    },
    {
      h: "Isıl denge",
      body: "Sıcaklıkları farklı maddeler temas ettiğinde sıcak olan ısı verir, soğuk olan ısı alır; sıcaklıklar eşitlenince **ısıl denge** kurulur. Isıca yalıtılmış bir sistemde:\n\n`Alınan ısı = Verilen ısı`\n\nDenge sıcaklığı her zaman iki ilk sıcaklığın arasındadır ve ısı sığası büyük olan maddenin ilk sıcaklığına daha yakındır. Örnek: 20 °C'deki 200 g su ile 80 °C'deki 100 g su karıştırılırsa `T = (200 · 20 + 100 · 80) / 300 = 40 °C` olur."
    },
    {
      h: "Enerjinin iletim yolları",
      body: "- **İletim:** Tanecikler arası çarpışmalarla, özellikle katılarda gerçekleşir. Metaller iyi; tahta, plastik ve hava kötü iletkendir. Çaydaki metal kaşığın sapının ısınması iletimdir.\n- **Konveksiyon (taşıma):** Akışkanlarda ısınan kısmın yükselip soğuk kısmın alçalmasıyla olur. Kalorifer peteğinin odayı ısıtması ve meltem rüzgârları buna örnektir.\n- **Işıma:** Elektromanyetik dalgalarla, maddesel ortam olmadan da gerçekleşir. Güneş'in enerjisi Dünya'ya böyle ulaşır; koyu renkli yüzeyler ışımayı daha çok soğurur.\n\nTermosun çift cidarı arasındaki boşluk iletim ve konveksiyonu, parlak iç yüzeyi ise ışımayla aktarımı azaltır. Binalarda mantolama ve çift cam da ısı kaybını azaltır."
    },
    {
      h: "Genleşme",
      body: "Isınan maddelerin hacmi genellikle artar. Katılarda boyca uzama `ΔL = L₀ · λ · ΔT` ile bulunur (λ: genleşme katsayısı). Katı ve sıvıların genleşme katsayısı ayırt edicidir; aynı basınçta gazların genleşmesi ise maddenin cinsine bağlı değildir.\n\nKöprülerdeki genleşme derzleri, raylar arasında bırakılan boşluklar, yazın daha sarkık görünen elektrik telleri ve termostatlardaki bimetal şeritler genleşmeyle ilgilidir. Sıkışmış metal kavanoz kapağı sıcak suya tutulunca camdan daha çok genleştiği için kolay açılır."
    }
  ],
  keyPoints: [
    "Sıcaklık ortalama kinetik enerjinin göstergesidir; iç enerji madde miktarına bağlıdır.",
    "Isı, sıcaklık farkı nedeniyle aktarılan enerjidir; maddede depolanmaz.",
    "Q = m · c · ΔT; öz ısı ayırt edicidir, ısı sığası (m · c) ayırt edici değildir.",
    "Hâl değişiminde sıcaklık sabit kalır: Q = m · L (su için erime 80, buharlaşma 540 cal/g).",
    "Isıl dengede alınan ısı verilen ısıya eşittir; denge sıcaklığı iki sıcaklık arasındadır.",
    "İletim katılarda, konveksiyon akışkanlarda olur; ışıma boşlukta da gerçekleşir.",
    "Dış basınç artarsa kaynama noktası yükselir; yabancı madde donma noktasını düşürür.",
    "ΔL = L₀ · λ · ΔT; köprü derzleri ve ray boşlukları genleşmeye karşı alınan önlemlerdir."
  ],
  pitfalls: [
    "Isı ile sıcaklığı aynı şey sanmak; ısı aktarılan enerjidir, sıcaklık ise ortalama kinetik enerjinin göstergesidir.",
    "Hâl değişimi sırasında sıcaklık değişmediği için iç enerjinin de değişmediğini düşünmek.",
    "Isıl dengede denge sıcaklığını her zaman aritmetik ortalama sanmak; bu yalnızca ısı sığaları eşitse geçerlidir.",
    "Buharlaşma ile kaynamayı karıştırmak; buharlaşma her sıcaklıkta ve yüzeyde olur.",
    "Işımanın maddesel ortam gerektirdiğini düşünmek."
  ],
  examples: [
    {
      q: "−10 °C'deki 100 g buzu tamamen 20 °C'de su hâline getirmek için kaç kalori ısı gerekir? (c(buz) = 0,5 cal/g·°C, c(su) = 1 cal/g·°C, L(erime) = 80 cal/g)",
      a: "Üç aşamada düşün:\n\n1. Buzun −10 °C'den 0 °C'ye ısınması: `Q₁ = 100 · 0,5 · 10 = 500 cal`\n2. 0 °C'de erime: `Q₂ = 100 · 80 = 8000 cal`\n3. Suyun 0 °C'den 20 °C'ye ısınması: `Q₃ = 100 · 1 · 20 = 2000 cal`\n\nToplam: 500 + 8000 + 2000 = **10.500 cal**. En büyük pay erimeye gider; hâl değişimi çok enerji ister."
    },
    {
      q: "Isıca yalıtılmış bir kapta 60 °C'deki 100 g su ile 20 °C'deki 300 g su karıştırılıyor. Denge sıcaklığı kaç °C olur?",
      a: "Verilen ısı = alınan ısı:\n\n`100 · 1 · (60 − T) = 300 · 1 · (T − 20)`\n\n`6000 − 100T = 300T − 6000` ⇒ `400T = 12.000` ⇒ `T = 30 °C`\n\nKütlesi büyük olan soğuk suyun sıcaklığına (20 °C) daha yakın bir sonuç çıktı."
    }
  ],
  quiz: [
    {
      q: "Kütlesi 200 g olan suyun sıcaklığını 20 °C'den 70 °C'ye çıkarmak için kaç kalori ısı gerekir? (c(su) = 1 cal/g·°C)",
      choices: ["14.000", "10.000", "4000", "1000", "250"],
      answer: 1,
      why: "Q = m · c · ΔT = 200 · 1 · (70 − 20) = 10.000 cal. 14.000, son sıcaklığı ΔT yerine kullananların bulduğu değerdir."
    },
    {
      q: "Öz ısıları c ve 2c olan, birbiriyle tepkimeye girmeyen X ve Y sıvılarından eşit kütleler alınıyor. 70 °C'deki X ile 10 °C'deki Y ısıca yalıtılmış bir kapta karıştırılırsa denge sıcaklığı kaç °C olur?",
      choices: ["30", "40", "35", "20", "50"],
      answer: 0,
      why: "Verilen ısı = alınan ısı: m · c · (70 − T) = m · 2c · (T − 10) ⇒ 70 − T = 2T − 20 ⇒ T = 30 °C. 40 °C, öz ısıları eşit sanıp ortalama alanların bulduğu değerdir; sonuç ısı sığası büyük olan Y'nin sıcaklığına daha yakındır."
    },
    {
      q: "Aynı kütleli bir alüminyum kaşık ile bir tahta kaşık, sıcak çorbaya aynı anda bırakılıyor. Kısa süre sonra alüminyum kaşığın sapının çok daha sıcak olduğu hissediliyor. Bu gözlemi en iyi açıklayan ifade hangisidir?",
      choices: ["Alüminyumun öz ısısı tahtanınkinden büyüktür.", "Tahta kaşık ışıma yoluyla daha çok ısı kaybeder.", "Alüminyum kaşık konveksiyon yoluyla ısınır.", "Alüminyum, ısıyı iletim yoluyla tahtadan çok daha hızlı iletir.", "Tahta kaşığın iç enerjisi hiç değişmez."],
      answer: 3,
      why: "Katılarda ısı iletimle aktarılır; metaller iyi, tahta kötü iletkendir. Bu yüzden ısı alüminyum kaşığın sapına çok daha çabuk ulaşır. Konveksiyon katılarda olmaz; tahta kaşığın iç enerjisi de yavaş da olsa artar."
    },
    {
      q: "Başlangıçta −20 °C'de bulunan bir miktar buz, sabit güçlü bir ısıtıcıyla ısıtılıyor. Sıcaklık–zaman grafiği şöyle elde ediliyor: 0–2. dakikalar arasında sıcaklık −20 °C'den 0 °C'ye düzgün artıyor; 2–18. dakikalar arasında 0 °C'de sabit kalıyor; 18–38. dakikalar arasında 0 °C'den 100 °C'ye düzgün artıyor. Isı kaybı olmadığına göre aşağıdakilerden hangisi doğrudur?",
      choices: ["2–18. dakikalar arasında maddenin iç enerjisi değişmez.", "2–18. dakikalar arasında sıcaklık sabit olduğu için madde ısı almaz.", "Suyun öz ısısı buzun öz ısısının 2 katıdır.", "18–38. dakikalar arasında madde hâl değiştirmektedir.", "Isıtıcı 18. dakikadan sonra daha fazla ısı vermeye başlamıştır."],
      answer: 2,
      why: "Aynı güç ve aynı kütlede sıcaklığın artış hızı öz ısıyla ters orantılıdır. Buz dakikada 10 °C (20 °C / 2 dk), su dakikada 5 °C (100 °C / 20 dk) ısınmıştır; su yarı hızla ısındığına göre öz ısısı buzunkinin 2 katıdır. Yatay bölgede madde erir; ısı alır ve iç enerjisi artar."
    },
    {
      q: "Yaz aylarında demir yolu raylarının eğilip bükülmemesi için raylar döşenirken aralarında küçük boşluklar bırakılır. Aynı fiziksel olay göz önüne alınarak aşağıdakilerden hangisi yapılır?",
      choices: ["Termosun iç yüzeyinin parlak yapılması", "Kışın yollara tuz serpilmesi", "Düdüklü tencereyle yemek pişirilmesi", "Sıcak havalarda terlemenin vücudu serinletmesi", "Köprülerde genleşme derzleri bırakılması"],
      answer: 4,
      why: "Ray boşlukları ve köprü derzleri, ısınan metalin genleşmesine yer açmak için bırakılır. Termos ışımayla ilgilidir; tuz donma noktasını, düdüklü tencere kaynama noktasını değiştirir; terleme buharlaşmayla ilgilidir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Isı, Sıcaklık ve İç Enerji",
      subtitle: "Enerjinin sıcak yolculuğu",
      say: "Merhaba! Günlük hayatta ısı ve sıcaklık kelimelerini birbirinin yerine kullanırız ama fizikte bunlar çok farklıdır. Bu derste ısı alışverişini, hâl değişimini, ısıl dengeyi, ısının yayılma yollarını ve genleşmeyi öğreneceğiz."
    },
    {
      type: "compare",
      title: "Isı mı, sıcaklık mı?",
      left: { label: "Sıcaklık", items: ["Ortalama kinetik enerjinin göstergesi", "Termometreyle ölçülür", "Madde miktarına bağlı değil"] },
      right: { label: "Isı", items: ["Aktarılan enerji", "Sıcaktan soğuğa akar", "Birimi joule ya da kalori"] },
      say: "Sıcaklık, taneciklerin ortalama hareket enerjisini gösterir ve termometreyle ölçülür. Isı ise sıcaklık farkı yüzünden bir maddeden diğerine geçen enerjidir. Bir madde ısı içermez; iç enerjiye sahiptir ve ısıdan yalnızca aktarım sırasında söz ederiz."
    },
    {
      type: "formula",
      title: "Isı alışverişi",
      formula: "Q = m · c · ΔT",
      note: "Su: c = 1 cal/g·°C",
      say: "Bir maddenin sıcaklığını değiştirmek için gereken ısı; kütle, öz ısı ve sıcaklık değişiminin çarpımıdır. Öz ısı maddeyi tanıtan bir özelliktir. Suyun öz ısısı büyük olduğu için deniz kenarında iklim daha ılımandır."
    },
    {
      type: "bullets",
      title: "Hâl değişimi",
      items: ["Saf maddede sıcaklık sabit kalır", "Q = m · L", "Basınç artarsa kaynama noktası yükselir", "Tuz donma noktasını düşürür"],
      say: "Saf bir madde erirken ya da kaynarken sıcaklığı değişmez; aldığı ısı tanecikler arasındaki bağları zayıflatır. Düdüklü tencerede basınç arttığı için su daha yüksek sıcaklıkta kaynar. Kışın yollara tuz dökülmesi de donma noktasını düşürmek içindir."
    },
    {
      type: "example",
      title: "Isıl denge",
      q: "60 °C'de 100 g su ile 20 °C'de 300 g su karışıyor. Denge sıcaklığı?",
      a: "100 · (60 − T) = 300 · (T − 20) → T = 30 °C",
      say: "Yalıtılmış kapta verilen ısı alınan ısıya eşittir. Denklemi kurup çözersek denge sıcaklığı otuz derece çıkar. Kütlesi büyük olan soğuk suyun sıcaklığına daha yakın bir sonuç bulduk; ısı sığası büyük olan taraf sonucu kendine çeker."
    },
    {
      type: "bullets",
      title: "Isının yolları",
      items: ["İletim: katılarda, metal kaşık", "Konveksiyon: akışkanlarda, kalorifer", "Işıma: boşlukta da, Güneş", "Termos üçünü de azaltır"],
      say: "Isı üç yolla yayılır. Katılarda tanecik çarpışmalarıyla iletim olur. Sıvı ve gazlarda ısınan kısım yükselir, buna konveksiyon denir. Işıma ise madde gerektirmez; Güneş'in enerjisi bize böyle ulaşır. Termos bu üç yolu da azaltacak şekilde tasarlanmıştır."
    },
    {
      type: "bullets",
      title: "Genleşme",
      items: ["ΔL = L₀ · λ · ΔT", "Köprülerde genleşme derzi", "Raylar arasında boşluk", "Bimetal termostat"],
      say: "Isınan maddeler genleşir. Uzama miktarı ilk boy, genleşme katsayısı ve sıcaklık değişimiyle orantılıdır. Köprülerdeki derzler, raylar arasındaki boşluklar ve termostatlardaki bimetal şeritler bu yüzden vardır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Isı ile sıcaklık farklıdır", "Q = m · c · ΔT ve Q = m · L", "Hâl değişiminde sıcaklık sabit", "Alınan ısı = verilen ısı"],
      say: "Özetleyelim: Isı aktarılan enerjidir, sıcaklık ise ortalama kinetik enerjinin göstergesidir. Hâl değişiminde sıcaklık sabit kalır ama iç enerji değişir. Isıl dengede alınan ısı verilen ısıya eşittir. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "fizik",
  id: "fiz-u5",
  order: 104,
  title: "Akışkanlar",
  grade: 9,
  maarif: "Fizik 9. sınıf, 3. ünite: Akışkanlar"
});

TYT.topic({
  unit: "fiz-u5",
  id: "fiz-basinc",
  title: "Basınç: Katı, Sıvı ve Gaz Basıncı",
  minutes: 55,
  level: 2,
  freq: 3,
  summary: "Katı basıncını, durgun sıvı basıncını, açık hava ve kapalı kaptaki gaz basıncını ve Pascal ilkesiyle çalışan hidrolik sistemleri öğreneceksin.",
  goals: [
    "Katıların yüzeye uyguladığı basıncı ve kuvveti hesaplar.",
    "Sıvı basıncının derinliğe ve özkütleye bağlı olduğunu, kabın şeklinden bağımsız olduğunu yorumlar.",
    "Açık hava basıncının yükseklikle değişimini günlük olaylarla ilişkilendirir.",
    "Pascal ilkesini hidrolik sistemlerde kuvvet hesabına uygular."
  ],
  sections: [
    {
      h: "Basınç ve katı basıncı",
      body: "Birim yüzeye dik olarak etki eden kuvvete **basınç** denir:\n\n`P = F / A`\n\nBirimi pascaldır (1 Pa = 1 N/m²); basınç skaler bir büyüklüktür. Katılar, ağırlıklarından kaynaklanan kuvveti **yalnızca kuvvet doğrultusunda** iletir.\n\nAynı tuğlayı farklı yüzeyleri üzerine koyarsan zemine uyguladığı kuvvet (ağırlığı) değişmez ama basınç değişir: Alan küçüldükçe basınç büyür. Kar ayakkabıları ve paletli araçlar alanı büyüterek basıncı azaltır; bıçak, iğne ve raptiye alanı küçülterek basıncı artırır.\n\n> ÖSYM ayrıntısı: Dik prizma ya da silindir biçimli türdeş bir katının zemine yaptığı basınç `P = h · d · g` olur; taban alanına bağlı değildir."
    },
    {
      h: "Durgun sıvı basıncı",
      body: "Sıvılar, ağırlıklarından dolayı bulundukları kabın tabanına ve yan yüzeylerine basınç uygular. Sıvı yüzeyinden h derinlikteki bir noktada:\n\n`P = h · d · g`\n\nSıvı basıncı yalnızca **derinliğe, sıvının özkütlesine ve g'ye** bağlıdır; kabın şekline, taban alanına ve sıvının toplam miktarına bağlı değildir. Aynı sıvıda aynı derinlikteki noktaların basıncı eşittir; bu yüzden **bileşik kaplarda** sıvı her kolda aynı seviyede durur.\n\nÖrnek: Su altında 10 m derinlikte suyun oluşturduğu basınç `10 · 1000 · 10 = 100.000 Pa`'dır; bu, yaklaşık bir atmosferlik açık hava basıncına eşittir. Barajların tabana doğru kalınlaştırılmasının nedeni derinlikle artan basınçtır.\n\nSıvının kap tabanına uyguladığı kuvvet `F = P · A`'dır. Silindirik kapta bu kuvvet sıvının ağırlığına eşittir; tabanı geniş, ağzı dar kapta ağırlıktan büyük; tabanı dar, ağzı geniş kapta ağırlıktan küçüktür."
    },
    {
      h: "Açık hava basıncı",
      body: "Atmosferdeki hava, ağırlığı nedeniyle yeryüzündeki her şeye basınç uygular. Torricelli, cıva dolu bir boruyu cıva çanağına ters çevirdiğinde deniz seviyesinde borudaki cıvanın 76 cm yükseklikte kaldığını gördü. Bu yüzden deniz seviyesindeki açık hava basıncı **76 cmHg** (yaklaşık 10⁵ Pa, yani 1 atm) kabul edilir. Borunun kesit alanı ya da eğikliği, cıvanın düşey yüksekliğini değiştirmez.\n\nAçık hava basıncı barometreyle ölçülür ve **yükseldikçe azalır**. Bu yüzden dağda su 100 °C'nin altında kaynar ve uçak yükselirken kulaklar tıkanır. Pipetle içecek içerken ağız içindeki basıncı azaltırız; açık hava basıncı sıvıyı yukarı iter. Vantuzun yüzeye yapışması da açık hava basıncı sayesindedir."
    },
    {
      h: "Kapalı kaptaki gaz basıncı",
      body: "Gaz tanecikleri kabın çeperlerine çarparak **her yöne** basınç uygular. Kapalı kaptaki gazın basıncı manometreyle ölçülür. Sıcaklık sabitken gazın hacmi azaltılırsa basıncı artar (`P · V = sabit`); kaba gaz eklenirse ya da gaz ısıtılırsa basınç yine artar. Ucu kapatılmış şırınganın pistonunu itmekte zorlanmamız ve yazın araç lastiklerindeki basıncın artması bu yüzdendir."
    },
    {
      h: "Pascal ilkesi",
      body: "Kapalı bir kaptaki sıvıya dışarıdan uygulanan basınç, sıvının her noktasına ve kabın çeperlerine **aynen iletilir**. Hidrolik sistemler bu ilkeyle çalışır:\n\n`F₁ / A₁ = F₂ / A₂`\n\nKüçük pistona uygulanan küçük kuvvet, büyük pistonda alanlar oranında büyür. Örneğin alanları 10 cm² ve 500 cm² olan pistonlarda küçük pistona 200 N uygulanırsa büyük pistonda 10.000 N elde edilir. Kuvvetten kazanılır ama **yoldan kaybedilir**: Küçük piston 50 cm inerse büyük piston yalnızca 1 cm yükselir; iş korunur. Hidrolik fren, kriko, berber koltuğu ve iş makineleri bu ilkeye örnektir."
    }
  ],
  keyPoints: [
    "P = F / A; birimi pascal (N/m²); basınç skalerdir.",
    "Katılar kuvveti yalnızca kuvvet doğrultusunda iletir.",
    "Sıvı basıncı P = h · d · g; kabın şekline ve sıvı miktarına bağlı değildir.",
    "Aynı sıvıda aynı derinlikteki noktaların basıncı eşittir (bileşik kaplar).",
    "Deniz seviyesinde açık hava basıncı 76 cmHg ≈ 10⁵ Pa'dır; yükseldikçe azalır.",
    "Açık hava basıncı azalınca suyun kaynama noktası düşer.",
    "Sabit sıcaklıkta gazın hacmi azalırsa basıncı artar (P · V = sabit).",
    "Pascal ilkesi: F₁ / A₁ = F₂ / A₂; kuvvetten kazanılır, yoldan kaybedilir."
  ],
  pitfalls: [
    "Tuğla farklı yüzeyi üzerine konunca zemine uygulanan kuvvetin de değiştiğini sanmak; değişen yalnızca basınçtır.",
    "Sıvı basıncını kabın şekline ya da sıvının toplam ağırlığına bağlamak.",
    "Derinliği kabın tabanından ölçmek; h her zaman sıvı yüzeyinden ölçülür.",
    "Torricelli deneyinde borunun eğilmesiyle ya da kalınlaşmasıyla cıvanın düşey yüksekliğinin değiştiğini düşünmek.",
    "Hidrolik sistemde enerjinin de kazanıldığını sanmak; iş korunur."
  ],
  examples: [
    {
      q: "Boyutları 5 cm × 10 cm × 20 cm ve ağırlığı 40 N olan bir tuğla, yatay zemine farklı yüzeyleri üzerine konuyor. Tuğlanın zemine yapabileceği en büyük ve en küçük basınç kaç Pa'dır?",
      a: "Yüzey alanları: 5 · 10 = 50 cm² = 0,005 m²; 5 · 20 = 100 cm² = 0,01 m²; 10 · 20 = 200 cm² = 0,02 m².\n\n- En büyük basınç en küçük yüzeyde: `P = 40 / 0,005 = 8000 Pa`\n- En küçük basınç en büyük yüzeyde: `P = 40 / 0,02 = 2000 Pa`\n\nHer durumda zemine uygulanan kuvvet 40 N'dur; yalnızca basınç değişmiştir."
    },
    {
      q: "Bir dalgıç deniz yüzeyinden 20 m derine iniyor. Dalgıcın bulunduğu noktada suyun oluşturduğu basınç kaç Pa'dır? Açık hava basıncı 10⁵ Pa ise toplam basınç yaklaşık kaç atmosferdir? (Deniz suyunun özkütlesini 1000 kg/m³ al, g = 10 m/s²)",
      a: "Suyun basıncı: `P = h · d · g = 20 · 1000 · 10 = 200.000 Pa = 2 · 10⁵ Pa`.\n\nToplam basınçta açık hava basıncı da eklenir: 2 · 10⁵ + 1 · 10⁵ = 3 · 10⁵ Pa, yani yaklaşık **3 atmosfer**. Her 10 m derinlik yaklaşık 1 atmosfer ekler."
    }
  ],
  quiz: [
    {
      q: "Ağırlığı 600 N olan bir öğrenci, her birinin yere temas alanı 0,03 m² olan iki ayağının üzerinde dik duruyor. Öğrencinin yere uyguladığı basınç kaç Pa'dır?",
      choices: ["20.000", "18", "10.000", "36", "5000"],
      answer: 2,
      why: "Toplam temas alanı 2 · 0,03 = 0,06 m². P = 600 / 0,06 = 10.000 Pa. Tek ayağın alanını kullananlar 20.000 Pa bulur."
    },
    {
      q: "Su dolu bir yüzme havuzunda su yüzeyinden 3 m derinlikteki bir noktada suyun oluşturduğu basınç kaç Pa'dır? (d(su) = 1000 kg/m³, g = 10 m/s²)",
      choices: ["3000", "300", "300.000", "3", "30.000"],
      answer: 4,
      why: "P = h · d · g = 3 · 1000 · 10 = 30.000 Pa. Havuzun genişliği ya da içindeki toplam su miktarı sonucu etkilemez."
    },
    {
      q: "Bir dağcı, deniz seviyesinden yaklaşık 3000 m yükseklikteki kampta su kaynattığında suyun 100 °C'nin altında kaynadığını görüyor. Bunun nedeni aşağıdakilerden hangisidir?",
      choices: ["Yükseldikçe açık hava basıncının azalması", "Yükseklerde suyun özkütlesinin artması", "Yükseklerde suyun öz ısısının azalması", "Yükseldikçe yer çekimi ivmesinin belirgin biçimde artması", "Yükseklerde havanın sıcaklığının artması"],
      answer: 0,
      why: "Kaynama noktası dış basınca bağlıdır. Yükseldikçe açık hava basıncı azalır, bu yüzden su daha düşük sıcaklıkta kaynar. Düdüklü tencerede ise basınç artırılarak kaynama noktası yükseltilir."
    },
    {
      q: "Bir oto servisindeki hidrolik kaldıracın küçük pistonunun kesit alanı 20 cm², büyük pistonunun kesit alanı 1000 cm²'dir. Büyük piston üzerindeki 12.000 N ağırlığındaki otomobili dengede tutmak için küçük pistona kaç N kuvvet uygulanmalıdır? (Piston ağırlıkları ve sürtünmeler önemsizdir.)",
      choices: ["600", "120", "60", "240", "2400"],
      answer: 3,
      why: "Pascal ilkesine göre F₁ / A₁ = F₂ / A₂ ⇒ F₁ = 12.000 · 20 / 1000 = 240 N. Büyük pistonun alanı küçüğün 50 katı olduğu için kuvvet de 50 kat büyür."
    },
    {
      q: "Taban alanları eşit, şekilleri farklı K, L ve M kapları aynı sıvıyla aynı h yüksekliğine kadar dolduruluyor. K silindir biçimlidir; L'nin tabanı geniş, ağzı dardır; M'nin tabanı dar, ağzı geniştir. Sıvıların kap tabanlarına yaptığı basınçlar P(K), P(L) ve P(M) arasındaki ilişki hangisidir?",
      choices: ["P(L) > P(K) > P(M)", "P(K) = P(L) = P(M)", "P(M) > P(K) > P(L)", "P(K) > P(L) = P(M)", "P(L) = P(M) > P(K)"],
      answer: 1,
      why: "Sıvı basıncı P = h · d · g'dir; h ve d üç kapta da aynı olduğundan basınçlar eşittir. Kaplardaki sıvı miktarları farklıdır (en çok M'de, en az L'de) ama basınç sıvı miktarına bağlı değildir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Basınç",
      subtitle: "Katı, sıvı ve gaz",
      say: "Merhaba! Neden kar ayakkabıları geniştir, neden barajların tabanı kalındır, neden dağda su daha düşük sıcaklıkta kaynar? Bu derste katı, sıvı ve gaz basıncını ve hidrolik sistemlerin sırrı olan Pascal ilkesini öğreneceğiz."
    },
    {
      type: "formula",
      title: "Basınç",
      formula: "P = F / A",
      note: "1 Pa = 1 N/m²",
      say: "Basınç, yüzeye dik etki eden kuvvetin yüzey alanına bölünmesiyle bulunur. Aynı kuvvet küçük bir alana uygulanırsa basınç büyür. Bıçağın keskin tarafı bu yüzden kolay keser, kar ayakkabısı ise geniş tabanıyla karda batmayı önler."
    },
    {
      type: "formula",
      title: "Sıvı basıncı",
      formula: "P = h · d · g",
      note: "Kabın şekline bağlı değil",
      say: "Durgun sıvının bir noktadaki basıncı; derinlik, sıvının özkütlesi ve yer çekimi ivmesinin çarpımıdır. Kabın şekli ya da içindeki sıvının toplam miktarı basıncı değiştirmez. Derinlik her zaman sıvının yüzeyinden ölçülür."
    },
    {
      type: "bullets",
      title: "Açık hava basıncı",
      items: ["Deniz seviyesinde 76 cmHg", "Yaklaşık 100.000 Pa", "Yükseldikçe azalır", "Dağda su daha düşük sıcaklıkta kaynar"],
      say: "Torricelli deneyinde deniz seviyesinde cıva yetmiş altı santimetre yükselir. Bu da yaklaşık yüz bin pascal eder. Yükseklere çıktıkça üstümüzdeki hava azalır, basınç düşer ve suyun kaynama noktası da düşer."
    },
    {
      type: "formula",
      title: "Pascal ilkesi",
      formula: "F₁ / A₁ = F₂ / A₂",
      note: "Kuvvetten kazanç, yoldan kayıp",
      say: "Kapalı kaptaki sıvıya uygulanan basınç her yere aynen iletilir. Küçük pistona uyguladığın küçük kuvvet, büyük pistonda alanlar oranında büyür. Ama bedava enerji yoktur; kuvvetten kazandığını yoldan kaybedersin."
    },
    {
      type: "example",
      title: "Hidrolik kaldıraç",
      q: "Piston alanları 20 cm² ve 1000 cm². 12.000 N'luk otomobil için kaç N gerekir?",
      a: "F₁ = 12.000 · 20 / 1000 = 240 N",
      say: "Büyük pistonun alanı küçüğün elli katı. O hâlde otomobilin ağırlığını elliye böleriz. On iki bin bölü elli, iki yüz kırk newton eder. Yani küçük bir kuvvetle koca bir otomobili kaldırabiliriz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["P = F / A", "Sıvıda P = h · d · g", "Açık hava basıncı yükseklikle azalır", "Hidrolikte F₁ / A₁ = F₂ / A₂"],
      say: "Özetleyelim: Basınç kuvvetin alana oranıdır. Sıvı basıncı derinlik ve özkütleye bağlıdır, kabın şekline bağlı değildir. Açık hava basıncı yükseldikçe azalır. Pascal ilkesi hidrolik sistemlerin temelidir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "fiz-u5",
  id: "fiz-kaldirma-kuvveti",
  title: "Kaldırma Kuvveti ve Bernoulli İlkesi",
  minutes: 50,
  level: 3,
  freq: 2,
  summary: "Arşimet ilkesini; yüzme, askıda kalma ve batma koşullarını; dinamometreyle kaldırma kuvveti ölçmeyi ve akışkanın hızı ile basıncı arasındaki Bernoulli ilişkisini öğreneceksin.",
  goals: [
    "Kaldırma kuvvetini batan hacim ve sıvının özkütlesiyle hesaplar.",
    "Cismin ve sıvının özkütlelerini karşılaştırarak yüzme, askıda kalma ve batma durumlarını tahmin eder.",
    "Dinamometre ölçümlerinden kaldırma kuvvetini ve cismin özkütlesini bulur.",
    "Akışkanın hızı ile basıncı arasındaki ilişkiyi günlük olaylarla açıklar."
  ],
  sections: [
    {
      h: "Kaldırma kuvveti ve Arşimet ilkesi",
      body: "Sıvı içindeki bir cismin alt yüzeyi üst yüzeyinden daha derinde olduğu için alttan etki eden basınç kuvveti daha büyüktür. Bu fark, cisme yukarı doğru etki eden bir kuvvet oluşturur: **kaldırma kuvveti**.\n\nArşimet ilkesine göre kaldırma kuvveti, cismin **yerini değiştirdiği (taşırdığı) sıvının ağırlığına** eşittir:\n\n`F(k) = V(batan) · d(sıvı) · g`\n\nKaldırma kuvveti yalnızca batan hacme, sıvının özkütlesine ve g'ye bağlıdır. Cismin kendi özkütlesine, şekline ya da tamamen batmışken bulunduğu derinliğe bağlı değildir. Gazlar da kaldırma kuvveti uygular; helyum balonları ve sıcak hava balonları bu yüzden yükselir."
    },
    {
      h: "Yüzme, askıda kalma ve batma",
      body: "| Durum | Özkütle karşılaştırması | Kuvvetler |\n| --- | --- | --- |\n| Yüzme | d(cisim) < d(sıvı) | F(k) = G; cismin bir kısmı dışarıda |\n| Askıda kalma | d(cisim) = d(sıvı) | F(k) = G; tamamen batmış, tabana değmez |\n| Batma | d(cisim) > d(sıvı) | F(k) < G; cisim tabana oturur |\n\nYüzen cisimde batan hacmin toplam hacme oranı, özkütlelerin oranına eşittir:\n\n`V(batan) / V = d(cisim) / d(sıvı)`\n\nÖrneğin özkütlesi 0,9 g/cm³ kabul edilen buzun suda hacminin %90'ı batar; buz dağlarının büyük kısmının su altında kalması bu yüzdendir. Batan cisimde ise kabın tabanının cisme uyguladığı tepki kuvveti `N = G − F(k)` olur."
    },
    {
      h: "Dinamometreyle ölçüm",
      body: "Dinamometreye asılı bir cisim sıvıya daldırıldığında dinamometrenin gösterdiği değer azalır. Bu değere **görünür ağırlık** denir:\n\n`Görünür ağırlık = G − F(k)`\n\nÖrnek: Havada 60 N, suya tamamen batmışken 40 N gösteren bir cisme etki eden kaldırma kuvveti 20 N'dur. Buradan cismin hacmi `V = 20 / (1000 · 10) = 0,002 m³` bulunur. Cismin özkütlesi için kısa yol: `d(cisim) / d(sıvı) = G / F(k) = 60 / 20 = 3`, yani d(cisim) = 3 g/cm³."
    },
    {
      h: "Günlük hayatta kaldırma kuvveti",
      body: "- Çelik gemi, içindeki büyük hava hacmi nedeniyle **ortalama özkütlesi** sudan küçük olduğu için yüzer.\n- Yüzen bir tekne tatlı sudan tuzlu denize geçince kaldırma kuvveti değişmez (yine ağırlığına eşittir); ama deniz suyu daha yoğun olduğu için tekne **daha az batar**.\n- Denizaltılar tanklarına su alarak batar, suyu basınçlı havayla boşaltarak yükselir.\n- Balıklar yüzme keselerindeki gaz miktarını değiştirerek derinliklerini ayarlar.\n- Can yeleği, kişinin ortalama özkütlesini düşürerek yüzmesini sağlar."
    },
    {
      h: "Bernoulli ilkesine giriş",
      body: "Akan bir akışkanda (sıvı ya da gaz) **hızın arttığı yerde basınç azalır**. Ayrıca sıkıştırılamayan bir akışkan daralan bir borudan geçerken hızlanır; hortumun ucu kısılınca suyun daha hızlı fışkırması bundandır.\n\nGünlük hayattan örnekler:\n\n- Fırtınada çatının üstünde hava hızla akar ve basınç düşer; içerideki daha büyük basınç çatıyı yukarı iter.\n- Uçak kanadının üst yüzeyinden geçen hava daha hızlı olduğu için kanadın üstündeki basınç azalır ve kanada yukarı yönlü bir kuvvet etki eder.\n- İki kâğıt arasına üflenince kâğıtlar birbirine yaklaşır.\n- Hızlı tren geçerken perondaki güvenlik çizgisinin gerisinde durulur; trenle insan arasındaki hızlı hava akımı basıncı düşürür ve insanı trene doğru itebilir.\n- Rüzgârlı havada şemsiye ters döner.\n\n> TYT'de nasıl sorulur? Bir olay anlatılır ve hangi bölgede hızın büyük, basıncın küçük olduğu sorulur. Akışkanın daha hızlı aktığı tarafı bul; cisim o tarafa doğru itilir."
    }
  ],
  keyPoints: [
    "F(k) = V(batan) · d(sıvı) · g; kaldırma kuvveti taşan sıvının ağırlığına eşittir.",
    "Kaldırma kuvveti cismin özkütlesine ve tamamen batmışken derinliğe bağlı değildir.",
    "Yüzen ve askıda kalan cisimde F(k) = G; batan cisimde F(k) < G.",
    "Yüzen cisimde V(batan) / V = d(cisim) / d(sıvı).",
    "Görünür ağırlık = G − F(k); tamamen batmış cisimde d(cisim) / d(sıvı) = G / F(k).",
    "Gazlar da kaldırma kuvveti uygular (balonlar).",
    "Bernoulli: Akışkanın hızının arttığı yerde basınç azalır."
  ],
  pitfalls: [
    "Ağır cisme daha büyük kaldırma kuvveti etki ettiğini sanmak; belirleyici olan batan hacim ve sıvının özkütlesidir.",
    "Tuzlu suya geçen teknenin kaldırma kuvvetinin arttığını düşünmek; kaldırma kuvveti ağırlığa eşit kalır, batan hacim azalır.",
    "Tamamen batmış bir cisim derine indikçe kaldırma kuvvetinin arttığını sanmak.",
    "Bernoulli sorularında hızlı akan bölgede basıncın arttığını düşünmek."
  ],
  examples: [
    {
      q: "Özkütlesi 0,8 g/cm³ olan 500 cm³'lük tahta bir blok suya bırakılıyor. Blok yüzer mi, batar mı? Bloğa etki eden kaldırma kuvveti ve bloğun batan hacmi nedir? (d(su) = 1 g/cm³, g = 10 m/s²)",
      a: "0,8 < 1 olduğu için blok **yüzer**.\n\nYüzen cisimde F(k) = G'dir: m = 0,8 · 500 = 400 g = 0,4 kg ⇒ `G = 0,4 · 10 = 4 N`, yani F(k) = 4 N.\n\nBatan hacim: `V(batan) / V = 0,8 / 1` ⇒ V(batan) = 0,8 · 500 = 400 cm³. Bloğun 100 cm³'ü su yüzeyinin üstünde kalır."
    },
    {
      q: "Bir taş dinamometreye asılıyken havada 30 N, suya tamamen batırıldığında 18 N gösteriyor. Taşın hacmini ve özkütlesini bul. (d(su) = 1000 kg/m³, g = 10 m/s²)",
      a: "Kaldırma kuvveti: 30 − 18 = 12 N.\n\nHacim: `V = F(k) / (d · g) = 12 / (1000 · 10) = 0,0012 m³ = 1200 cm³`.\n\nKütle: 30 / 10 = 3 kg = 3000 g. Özkütle: `d = 3000 / 1200 = 2,5 g/cm³`.\n\nKısa yol: d(taş) / d(su) = G / F(k) = 30 / 12 = 2,5."
    }
  ],
  quiz: [
    {
      q: "Hacmi 500 cm³ olan bir cisim suya tamamen batırılıyor. Cisme etki eden kaldırma kuvveti kaç N'dur? (d(su) = 1 g/cm³, g = 10 m/s²)",
      choices: ["50", "0,5", "500", "5", "0,05"],
      answer: 3,
      why: "Cisim 500 cm³ su taşırır. Taşan suyun kütlesi 500 g = 0,5 kg, ağırlığı 0,5 · 10 = 5 N'dur. Kaldırma kuvveti taşan sıvının ağırlığına eşittir."
    },
    {
      q: "Özkütlesi 0,6 g/cm³ olan tahta bir blok suda yüzüyor. Bloğun hacminin yüzde kaçı su yüzeyinin altındadır? (d(su) = 1 g/cm³)",
      choices: ["40", "100", "60", "6", "0"],
      answer: 2,
      why: "Yüzen cisimde V(batan) / V = d(cisim) / d(sıvı) = 0,6 / 1 = 0,6; yani hacmin %60'ı batmıştır. %40 ise su yüzeyinin üstünde kalan kısımdır."
    },
    {
      q: "Tatlı su gölünde yüzen bir tekne, yükü değişmeden tuzlu deniz suyuna geçiyor. Bu geçişte tekneye etki eden kaldırma kuvveti ve teknenin batan hacmi için ne söylenebilir?",
      choices: ["Kaldırma kuvveti artar, batan hacim artar.", "Kaldırma kuvveti artar, batan hacim değişmez.", "Kaldırma kuvveti azalır, batan hacim artar.", "Kaldırma kuvveti değişmez, batan hacim artar.", "Kaldırma kuvveti değişmez, batan hacim azalır."],
      answer: 4,
      why: "Tekne her iki ortamda da yüzdüğü için kaldırma kuvveti ağırlığına eşittir ve değişmez. Deniz suyunun özkütlesi daha büyük olduğundan aynı kaldırma kuvveti için daha az hacmin batması yeterlidir."
    },
    {
      q: "Fırtınalı bir günde bazı evlerin çatılarının yukarı doğru kalkarak uçtuğu görülüyor. Bu olayı en iyi açıklayan ifade hangisidir?",
      choices: ["Çatının üstünde hava hızlı aktığı için basınç azalır; içerideki daha büyük basınç çatıyı yukarı iter.", "Rüzgâr, çatıya etki eden kaldırma kuvvetini sıfırlar.", "Çatının üstündeki hava basıncı, içerideki basınçtan büyük olur.", "Pascal ilkesine göre rüzgârın basıncı çatıya aynen iletilir.", "Rüzgâr havanın özkütlesini artırarak çatıyı yukarı iter."],
      answer: 0,
      why: "Bernoulli ilkesine göre hızın arttığı yerde basınç azalır. Çatının üstünde hızlı akan havanın basıncı içerideki durgun havanın basıncından küçük olur; basınç farkı çatıyı yukarı iter."
    },
    {
      q: "Bir cisim dinamometreye asıldığında havada 40 N, suya tamamen batırıldığında 30 N gösteriyor. Cismin özkütlesi kaç g/cm³'tür? (d(su) = 1 g/cm³, g = 10 m/s²)",
      choices: ["1", "4", "3", "0,25", "1,33"],
      answer: 1,
      why: "F(k) = 40 − 30 = 10 N. Tamamen batmış cisimde d(cisim) / d(su) = G / F(k) = 40 / 10 = 4; yani d = 4 g/cm³. 1,33 değeri havadaki ağırlığı görünür ağırlığa bölenlerin bulduğu sonuçtur."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Kaldırma Kuvveti",
      subtitle: "Arşimet'ten Bernoulli'ye",
      say: "Merhaba! Koca çelik gemiler nasıl yüzer, buz dağının neden çoğu su altındadır, fırtınada çatılar neden uçar? Bu derste kaldırma kuvvetini, Arşimet ilkesini ve akışkanların hızıyla basıncı arasındaki ilişkiyi öğreneceğiz."
    },
    {
      type: "formula",
      title: "Arşimet ilkesi",
      formula: "F(k) = V(batan) · d(sıvı) · g",
      note: "Taşan sıvının ağırlığına eşit",
      say: "Kaldırma kuvveti, cismin yerini değiştirdiği sıvının ağırlığına eşittir. Batan hacim, sıvının özkütlesi ve yer çekimi ivmesinin çarpımıyla bulunur. Cismin kendi özkütlesi ya da tamamen battıktan sonraki derinliği kaldırma kuvvetini değiştirmez."
    },
    {
      type: "bullets",
      title: "Yüzme, askıda kalma, batma",
      items: ["Yüzme: cisim sıvıdan az yoğun", "Askıda: özkütleler eşit", "Batma: cisim sıvıdan yoğun", "Yüzen cisimde F(k) = G"],
      say: "Cismin özkütlesi sıvınınkinden küçükse cisim yüzer, eşitse sıvının içinde askıda kalır, büyükse batar. Yüzen ve askıda kalan cisimlerde kaldırma kuvveti ağırlığa eşittir. Batan cisimde ise kaldırma kuvveti ağırlıktan küçüktür."
    },
    {
      type: "example",
      title: "Buz dağı",
      q: "Özkütlesi 0,9 g/cm³ olan buzun suda yüzde kaçı batar?",
      a: "V(batan) / V = 0,9 / 1 → %90",
      say: "Yüzen cisimde batan hacmin toplam hacme oranı, özkütlelerin oranına eşittir. Sıfır virgül dokuzu bire bölersek sıfır virgül dokuz buluruz. Yani buzun yüzde doksanı su altındadır."
    },
    {
      type: "bullets",
      title: "Dinamometreyle ölçüm",
      items: ["Görünür ağırlık = G − F(k)", "Fark kaldırma kuvvetini verir", "d(cisim) / d(sıvı) = G / F(k)"],
      say: "Cismi dinamometreye asıp suya daldırdığında okunan değer azalır. Havadaki ve sudaki değerlerin farkı kaldırma kuvvetidir. Havadaki ağırlığı bu farka bölersen cismin özkütlesinin suyunkine oranını bulursun."
    },
    {
      type: "bullets",
      title: "Bernoulli ilkesi",
      items: ["Hız artar, basınç azalır", "Fırtınada çatıların uçması", "Uçak kanadına etki eden kuvvet", "Kâğıtlar arasına üflemek"],
      say: "Akışkanın hızlandığı yerde basınç düşer. Fırtınada çatının üstündeki hızlı hava basıncı azaltır ve içerideki hava çatıyı yukarı iter. İki kâğıdın arasına üflersen kâğıtlar ayrılmaz, aksine birbirine yaklaşır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["F(k) = taşan sıvının ağırlığı", "Özkütleleri karşılaştır", "Tuzlu suda tekne daha az batar", "Hızlı akışta düşük basınç"],
      say: "Özetleyelim: Kaldırma kuvveti taşan sıvının ağırlığına eşittir. Yüzme ya da batmayı özkütleler belirler. Yüzen tekne tuzlu suda daha az batar ama kaldırma kuvveti değişmez. Akışkan hızlandıkça basınç azalır. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "fizik",
  id: "fiz-u6",
  order: 105,
  title: "Elektrik ve Manyetizma",
  grade: 10,
  maarif: "Fizik 10. sınıf, 3. ünite: Elektrik; Fizik 11. sınıf, 2. ünite: Elektrik ve Manyetizma"
});

TYT.topic({
  unit: "fiz-u6",
  id: "fiz-elektrostatik",
  title: "Elektrostatik: Yük ve Elektriklenme",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Elektrik yükünü, iletken ve yalıtkanları, sürtünme, dokunma ve etki ile elektriklenmeyi, elektroskobu ve Coulomb kuvvetinin uzaklıkla değişimini öğreneceksin.",
  goals: [
    "Cisimlerin elektron alışverişiyle nasıl yüklendiğini açıklar.",
    "İletken ve yalıtkanlarda yük dağılımını karşılaştırır.",
    "Sürtünme, dokunma ve etkiyle elektriklenmede son yükleri belirler.",
    "Coulomb kuvvetinin yük ve uzaklıkla değişimini yorumlar."
  ],
  sections: [
    {
      h: "Elektrik yükü",
      body: "Atom; pozitif yüklü protonlardan, negatif yüklü elektronlardan ve yüksüz nötronlardan oluşur. Proton ve elektron sayısı eşit olan cisim **nötrdür**. Cisimler yalnızca **elektron alıp vererek** yüklenir; protonlar çekirdekte sıkıca bağlı olduğu için yer değiştirmez.\n\n- Elektron alan cisim negatif (−), elektron veren cisim pozitif (+) yüklenir.\n- Yükün birimi coulombdur (C). Temel yük `e = 1,6 · 10⁻¹⁹ C`'dur; her yük bunun tam katıdır.\n- Yük korunur: Elektriklenmede yük yoktan var olmaz, yalnızca bir cisimden diğerine geçer.\n- Aynı işaretli yükler birbirini iter, zıt işaretli yükler çeker. Yüklü bir cisim nötr bir cismi de **çeker**."
    },
    {
      h: "İletkenler ve yalıtkanlar",
      body: "**İletkenlerde** (metaller, grafit, insan vücudu, toprak, tuzlu su) serbest elektronlar bulunur; verilen yük tüm cisme yayılır ve **dış yüzeyde** toplanır. Yük, sivri uçlarda daha yoğundur; paratonerlerin sivri uçlu yapılmasının nedeni budur.\n\n**Yalıtkanlarda** (plastik, cam, kauçuk, kuru tahta, saf su) yük yalnızca verildiği bölgede kalır, yayılmaz.\n\nYüklü bir iletken toprağa bağlanırsa (topraklama) yükünü toprakla paylaşır ve pratikte **nötr** olur. Akaryakıt tankerlerindeki topraklama kabloları ve binalardaki topraklı tesisat bu ilkeye dayanır."
    },
    {
      h: "Elektriklenme çeşitleri",
      body: "1. **Sürtünmeyle elektriklenme:** Farklı iki cisim birbirine sürtülünce elektronlar bir cisimden diğerine geçer. Cisimler **zıt işaretli ve eşit miktarda** yüklenir. Yünlü kumaşa sürtülen plastik tarağın kâğıt parçalarını çekmesi buna örnektir.\n2. **Dokunmayla elektriklenme:** İletken cisimler birbirine dokununca toplam yük paylaşılır ve son yükler **aynı işaretli** olur (toplam yük sıfırsa ikisi de nötr kalır). Özdeş kürelerde toplam yük eşit bölünür; farklı kürelerde yük, yarıçaplarla **doğru orantılı** paylaşılır. Örnek: +8q ve −2q yüklü özdeş küreler dokundurulursa her biri (8q − 2q) / 2 = +3q olur.\n3. **Etkiyle elektriklenme:** Yüklü bir cisim, iletkene dokunmadan yaklaştırıldığında iletkenin yakın ucunda zıt, uzak ucunda aynı işaretli yük toplanır (kutuplanma). İletken bu sırada topraklanır, önce toprak bağlantısı kesilir, sonra yüklü cisim uzaklaştırılırsa iletken, yaklaştırılan cisme **zıt işaretli** yüklenir."
    },
    {
      h: "Elektroskop",
      body: "Elektroskop, bir cismin yüklü olup olmadığını ve yükünün işaretini anlamaya yarayan araçtır. Yüklendiğinde iki yaprağı aynı işaretli yük taşıdığı için birbirini iter ve açılır.\n\n- Yüklü elektroskoba **aynı işaretli** yüklü bir cisim yaklaştırılırsa yapraklar daha çok açılır.\n- **Zıt işaretli** yüklü bir cisim yaklaştırılırsa yapraklar kapanmaya başlar; yaklaştırılan yük büyükse tamamen kapanıp yeniden açılabilir.\n- **Nötr bir iletken** yaklaştırılırsa yapraklar biraz kapanır.\n\nBu yüzden işaretin aynı olduğunu kesin olarak gösteren gözlem, yaprakların daha çok açılmasıdır."
    },
    {
      h: "Coulomb kuvveti fikri",
      body: "İki noktasal yük arasındaki elektriksel kuvvet, yüklerin çarpımıyla doğru, aralarındaki uzaklığın **karesiyle ters** orantılıdır:\n\n`F = k · q₁ · q₂ / d²` (k = 9 · 10⁹ N·m²/C²)\n\nUzaklık 2 katına çıkarsa kuvvet 1/4'üne, 3 katına çıkarsa 1/9'una düşer. İki yük, yükleri farklı olsa bile birbirine **eşit büyüklükte** ve zıt yönlü kuvvet uygular (etki–tepki).\n\n> Maarif bağlamı: Kuru havada kazak çıkarırken duyulan çıtırtı, yıldırım, paratoner, elektrostatik boyama ve fotokopi makineleri sorularda bağlam olarak kullanılabilir."
    }
  ],
  keyPoints: [
    "Cisimler elektron alışverişiyle yüklenir; protonlar yer değiştirmez.",
    "Temel yük e = 1,6 · 10⁻¹⁹ C; toplam yük korunur.",
    "Aynı işaretli yükler iter, zıt işaretli yükler çeker; yüklü cisim nötr cismi de çeker.",
    "İletkende yük dış yüzeyde toplanır ve sivri uçlarda yoğunlaşır; yalıtkanda verildiği yerde kalır.",
    "Sürtünmede zıt işaretli ve eşit miktarda, dokunmada aynı işaretli yük oluşur.",
    "Dokunmada yük yarıçapla orantılı paylaşılır; özdeş kürelerde eşit bölünür.",
    "Etkiyle elektriklenmede iletken, yaklaştırılan cisme zıt işaretli yüklenir.",
    "F = k · q₁ · q₂ / d²; uzaklık 2 katına çıkarsa kuvvet 4'te 1'ine iner."
  ],
  pitfalls: [
    "Pozitif yüklenmeyi proton kazanmak sanmak; pozitif cisim elektron kaybetmiştir.",
    "Çekme gözleminden iki cismin de yüklü olduğu sonucuna varmak; biri nötr olabilir.",
    "Dokunmadan sonra yüklerin zıt işaretli olacağını düşünmek.",
    "Etkiyle elektriklenmede toprak bağlantısını kesmeden yüklü cismi uzaklaştırmak; bu durumda iletken nötr kalır.",
    "Büyük yükün küçük yüke daha büyük kuvvet uyguladığını sanmak; kuvvetlerin büyüklüğü eşittir."
  ],
  examples: [
    {
      q: "Yarıçapları r ve 2r olan iletken X ve Y kürelerinin yükleri sırasıyla +4q ve +5q'dur. Küreler birbirine dokundurulup ayrılırsa son yükleri ne olur?",
      a: "Toplam yük: +4q + 5q = +9q.\n\nYük yarıçaplarla doğru orantılı paylaşılır; oran 1 : 2'dir.\n\n- X: 9q · 1/3 = **+3q**\n- Y: 9q · 2/3 = **+6q**\n\nX'in yükü azaldı, Y'nin yükü arttı; yani dokunma sırasında elektronlar Y'den X'e geçti."
    },
    {
      q: "Aralarındaki uzaklık d olan q ve 2q yüklü iki küçük küre birbirine F büyüklüğünde kuvvet uyguluyor. Yükler değişmeden uzaklık d/2 yapılırsa kuvvet kaç F olur?",
      a: "Kuvvet, uzaklığın karesiyle ters orantılıdır. Uzaklık yarıya inince d² dörtte birine iner, kuvvet **4 katına** çıkar: 4F.\n\nHer iki küreye etki eden kuvvetin büyüklüğü de 4F'dir; yükleri farklı olsa da kuvvetler eşit büyüklükte ve zıt yönlüdür."
    }
  ],
  quiz: [
    {
      q: "Özdeş ve iletken K ve L kürelerinin yükleri sırasıyla +10q ve −4q'dur. Küreler birbirine dokundurulup ayrılırsa son yükleri ne olur?",
      choices: ["+3q ve +3q", "+7q ve −7q", "+6q ve 0", "−3q ve −3q", "+5q ve −2q"],
      answer: 0,
      why: "Toplam yük +10q − 4q = +6q'dur. Özdeş küreler bu yükü eşit paylaşır: her biri +3q olur. Dokunmadan sonra yükler aynı işaretlidir."
    },
    {
      q: "Aralarındaki uzaklık d iken birbirine F büyüklüğünde elektriksel kuvvet uygulayan iki noktasal yük arasındaki uzaklık, yükler değişmeden 3d yapılıyor. Yükler arasındaki kuvvet kaç F olur?",
      choices: ["3F", "F/3", "9F", "F/9", "F"],
      answer: 3,
      why: "F = k · q₁ · q₂ / d² olduğundan uzaklık 3 katına çıkınca kuvvet 3² = 9'a bölünür: F/9."
    },
    {
      q: "Kuru bir kış gününde yün kazağıyla plastik tarağını sürten bir öğrenci, tarağı masadaki küçük kâğıt parçalarına yaklaştırdığında parçaların tarağa doğru sıçradığını görüyor. Buna göre aşağıdakilerden hangisi doğrudur?",
      choices: ["Tarak ve kazak aynı işaretli yüklenmiştir.", "Tarak ve kazak zıt işaretli ve eşit miktarda yüklenmiştir.", "Sürtünme sırasında protonlar bir cisimden diğerine geçmiştir.", "Kâğıt parçaları tarağa yaklaşmadan önce de yüklüdür.", "Tarak yalıtkan olduğu için yüklenemez."],
      answer: 1,
      why: "Sürtünmeyle elektriklenmede elektronlar bir cisimden diğerine geçer; cisimler zıt işaretli ve eşit miktarda yüklenir. Kâğıt parçaları nötrdür; yüklü tarak nötr cisimleri de çeker. Yalıtkanlar sürtünmeyle kolayca yüklenir."
    },
    {
      q: "Akaryakıt tankerlerinin arkasında yere değen metal zincirler ya da tanker boşaltılırken bağlanan topraklama kabloları bulunur. Bunun temel amacı nedir?",
      choices: ["Tankerin özkütlesini artırmak", "Sürtünmeyi azaltarak yakıt tasarrufu sağlamak", "Tankerin manyetik alanını yok etmek", "Yakıtın sıcaklığını düşürmek", "Sürtünmeyle biriken yükü toprağa aktararak kıvılcım oluşumunu önlemek"],
      answer: 4,
      why: "Hareket ve akış sırasında sürtünmeyle biriken yük, bir kıvılcımla boşalırsa yakıt buharını tutuşturabilir. Topraklama bu yükü toprağa aktararak tehlikeyi önler."
    },
    {
      q: "Pozitif yüklü bir elektroskobun topuzuna, negatif yüklü bir çubuk dokundurulmadan yavaşça yaklaştırılıyor. Çubuk yaklaşmaya başladığında elektroskobun yaprakları nasıl davranır?",
      choices: ["Daha çok açılır.", "Hiç değişmez.", "Biraz kapanır.", "Önce daha çok açılır, sonra kapanır.", "Negatif yüklenerek daha çok açılır."],
      answer: 2,
      why: "Negatif çubuk topuzdaki pozitif yükü kendine çeker, elektronları yapraklara doğru iter. Yapraklardaki pozitif yük azaldığı için yapraklar kapanmaya başlar. Daha çok açılma, yalnızca aynı işaretli yük yaklaştırıldığında görülür."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Elektrostatik",
      subtitle: "Durgun yüklerin dünyası",
      say: "Merhaba! Kazağını çıkarırken duyduğun çıtırtı, saçlarının tarağa yapışması ya da kapı koluna dokununca çarpılman aynı olayın sonucudur: elektrik yükü. Bu derste yüklerin nasıl oluştuğunu ve birbirini nasıl etkilediğini öğreneceğiz."
    },
    {
      type: "bullets",
      title: "Elektrik yükü",
      items: ["Elektron alan cisim negatif", "Elektron veren cisim pozitif", "Protonlar yer değiştirmez", "Toplam yük korunur"],
      say: "Cisimler yalnızca elektron alıp vererek yüklenir. Elektron kazanan cisim negatif, elektron kaybeden cisim pozitif olur. Protonlar çekirdekte sıkı bağlı olduğu için hareket etmez. Yük yoktan var olmaz, sadece bir cisimden diğerine geçer."
    },
    {
      type: "compare",
      title: "İletken ve yalıtkan",
      left: { label: "İletken", items: ["Serbest elektron var", "Yük dış yüzeye yayılır", "Sivri uçta yoğunlaşır"] },
      right: { label: "Yalıtkan", items: ["Serbest elektron yok denecek kadar az", "Yük verildiği yerde kalır", "Plastik, cam, kauçuk"] },
      say: "İletkenlerde serbest elektronlar vardır; verilen yük bütün yüzeye yayılır ve sivri uçlarda toplanır. Paratonerler bu yüzden sivridir. Yalıtkanlarda ise yük verildiği bölgede kalır. Plastik, cam ve kauçuk iyi birer yalıtkandır."
    },
    {
      type: "bullets",
      title: "Elektriklenme çeşitleri",
      items: ["Sürtünme: zıt işaretli, eşit yük", "Dokunma: aynı işaretli yük", "Etki: zıt işaretli yük (topraklamayla)"],
      say: "Sürtünmede cisimler zıt işaretli ve eşit miktarda yüklenir. Dokunmada iletkenler toplam yükü paylaşır ve aynı işaretli olur. Etkiyle elektriklenmede ise topraklanan iletken, yaklaştırılan yüklü cisme zıt işaretli yüklenir."
    },
    {
      type: "example",
      title: "Dokunma sorusu",
      q: "Özdeş küreler: +10q ve −4q. Dokundurulup ayrılınca yükler ne olur?",
      a: "(10q − 4q) / 2 = +3q; her küre +3q",
      say: "Özdeş küreler dokununca toplam yükü eşit paylaşır. Toplam yük artı on q eksi dört q, yani artı altı q. İkiye bölünce her küre artı üç q yüklü olur. İşaretler aynıdır; dokunmanın kuralı budur."
    },
    {
      type: "formula",
      title: "Coulomb kuvveti",
      formula: "F = k · q₁ · q₂ / d²",
      note: "Uzaklık 2 kat → kuvvet 1/4",
      say: "İki yük arasındaki kuvvet, yüklerin çarpımıyla doğru, uzaklığın karesiyle ters orantılıdır. Uzaklığı iki katına çıkarırsan kuvvet dörtte birine iner. İki yük, yükleri farklı olsa bile birbirine eşit büyüklükte kuvvet uygular."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Yüklenme = elektron alışverişi", "Sürtünme zıt, dokunma aynı işaret", "Yüklü cisim nötr cismi çeker", "Kuvvet uzaklığın karesiyle azalır"],
      say: "Özetleyelim: Yüklenme elektron alışverişiyle olur. Sürtünmede zıt, dokunmada aynı işaretli yükler oluşur. Yüklü bir cisim nötr bir cismi de çeker. Elektriksel kuvvet uzaklığın karesiyle ters orantılıdır. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "fiz-u6",
  id: "fiz-elektrik-akimi",
  title: "Elektrik Akımı ve Devreler",
  minutes: 60,
  level: 3,
  freq: 3,
  summary: "Akım, potansiyel farkı ve direnç kavramlarını, Ohm yasasını, seri ve paralel bağlamayı, elektriksel enerji ve güç hesaplarını ve elektrik güvenliğini öğreneceksin.",
  goals: [
    "Akım, potansiyel farkı ve direnç arasındaki ilişkiyi Ohm yasasıyla açıklar.",
    "Seri ve paralel bağlı dirençlerin eşdeğerini, akım ve gerilim paylaşımını hesaplar.",
    "Elektriksel güç ve enerji tüketimini kilowattsaat cinsinden hesaplar.",
    "Elektrik güvenliği önlemlerini gerekçeleriyle değerlendirir."
  ],
  sections: [
    {
      h: "Akım, potansiyel farkı ve direnç",
      body: "**Elektrik akımı**, bir iletkenin kesitinden birim zamanda geçen yük miktarıdır:\n\n`I = q / t` (birimi amper, A)\n\nAkımın yönü, dış devrede üretecin pozitif kutbundan negatif kutbuna doğru kabul edilir; metal tellerde elektronlar ise ters yönde hareket eder. Akımın oluşması için kapalı bir devre ve yükleri hareket ettiren bir **potansiyel farkı (gerilim)** gerekir. Potansiyel farkının birimi volttur (V) ve pil, akü gibi üreteçler tarafından sağlanır.\n\n**Direnç**, iletkenin akıma karşı gösterdiği zorluktur; birimi ohmdur (Ω):\n\n`R = ρ · L / A`\n\nDirenç, iletkenin boyuyla (L) doğru, kesit alanıyla (A) ters orantılıdır ve maddenin cinsine (özdirenç, ρ) bağlıdır. Metallerde sıcaklık artınca direnç de artar."
    },
    {
      h: "Ohm yasası ve ölçüm araçları",
      body: "Sabit sıcaklıktaki bir metal iletkenin uçları arasındaki potansiyel farkı ile içinden geçen akım doğru orantılıdır:\n\n`V = I · R`\n\nGerilim–akım (V–I) grafiği orijinden geçen bir doğrudur ve **eğimi direnci** verir.\n\n- **Ampermetre** akımı ölçer ve devreye **seri** bağlanır; iç direnci çok küçüktür.\n- **Voltmetre** potansiyel farkını ölçer ve devreye **paralel** bağlanır; iç direnci çok büyüktür.\n\nÜretecin uçları direnci çok küçük bir iletkenle birleştirilirse **kısa devre** olur; çok büyük akım geçer, teller ısınır ve yangın çıkabilir."
    },
    {
      h: "Seri ve paralel bağlama",
      body: "| Özellik | Seri bağlama | Paralel bağlama |\n| --- | --- | --- |\n| Akım | Her dirençten aynı akım geçer | Ana akım kollara paylaşılır |\n| Gerilim | Gerilimler toplanır | Her kolun gerilimi aynıdır |\n| Eşdeğer direnç | R(eş) = R₁ + R₂ + … | 1/R(eş) = 1/R₁ + 1/R₂ + … |\n\nParalel bağlamada eşdeğer direnç en küçük dirençten bile küçüktür; n tane özdeş R direnci paralel bağlanırsa `R(eş) = R / n` olur.\n\nSeri bağlı lambalardan biri sökülürse devre açılır ve hepsi söner. Evlerdeki prizler ve lambalar **paralel** bağlıdır: Her araç şebeke gerilimiyle çalışır ve biri kapatılınca diğerleri çalışmaya devam eder.\n\nPiller seri bağlanırsa gerilimleri toplanır; özdeş piller paralel bağlanırsa toplam gerilim değişmez ama piller daha uzun süre dayanır."
    },
    {
      h: "Elektriksel enerji ve güç",
      body: "Bir devre elemanının harcadığı elektriksel enerji ve güç:\n\n`E = V · I · t`\n\n`P = V · I = I² · R = V² / R` (birimi watt)\n\nElektrik faturalarında enerji **kilowattsaat** (kWh) ile ölçülür: 1 kWh = 1000 W · 3600 s = 3,6 · 10⁶ J. Örneğin 2000 W'lık bir ısıtıcı 3 saat çalışırsa 2 kW · 3 h = 6 kWh enerji harcar.\n\nBir lambanın parlaklığı harcadığı güce bağlıdır. Seri bağlı lambalarda akım aynı olduğu için (`P = I² · R`) **direnci büyük olan** lamba daha parlaktır; paralel bağlı lambalarda gerilim aynı olduğu için (`P = V² / R`) **direnci küçük olan** lamba daha parlaktır."
    },
    {
      h: "Elektrik güvenliği",
      body: "- **Sigorta**, devreden izin verilenden büyük akım geçtiğinde devreyi keserek aşırı ısınmayı ve yangını önler.\n- **Kaçak akım rölesi**, akımın bir kısmı insan vücudu ya da toprak üzerinden kaçtığında devreyi çok kısa sürede keser; konutlarda can güvenliği için genellikle 30 mA'lik röleler kullanılır.\n- **Topraklı priz ve fiş**, cihazın metal gövdesine kaçan akımı toprağa ileterek çarpılmayı önler.\n- Islak elle prize ve elektrikli cihazlara dokunulmamalı, bir prize çok sayıda yüksek güçlü cihaz bağlanmamalı, hasarlı kablolar kullanılmamalıdır."
    }
  ],
  keyPoints: [
    "I = q / t (amper); akım yönü dış devrede + kutuptan − kutba, elektronlar ters yöndedir.",
    "R = ρ · L / A; direnç boyla doğru, kesit alanıyla ters orantılıdır.",
    "Ohm yasası: V = I · R; V–I grafiğinin eğimi dirençtir.",
    "Seri: aynı akım, R(eş) = R₁ + R₂. Paralel: aynı gerilim, 1/R(eş) = 1/R₁ + 1/R₂.",
    "Ampermetre seri, voltmetre paralel bağlanır.",
    "P = V · I = I² · R = V² / R; E = P · t; 1 kWh = 3,6 · 10⁶ J.",
    "Seri bağlamada büyük dirençli, paralel bağlamada küçük dirençli lamba daha parlaktır.",
    "Sigorta aşırı akıma, kaçak akım rölesi çarpılmaya karşı korur."
  ],
  pitfalls: [
    "Akımın devrede harcanıp azaldığını sanmak; seri devrenin her noktasında akım aynıdır.",
    "Paralel bağlamada eşdeğer direncin arttığını düşünmek; eşdeğer direnç en küçük dirençten de küçüktür.",
    "Voltmetreyi seri, ampermetreyi paralel bağlamak.",
    "Kilowatt (güç) ile kilowattsaati (enerji) karıştırmak.",
    "Seri bağlı lambalarda küçük dirençlinin daha parlak yanacağını sanmak."
  ],
  examples: [
    {
      q: "6 Ω'luk bir direnç, birbirine paralel bağlı 3 Ω ve 6 Ω'luk dirençlerle seri bağlanmış ve devre 24 V'luk bir üretece bağlanmıştır (üretecin iç direnci önemsiz). Ana koldaki akımı ve paralel koldaki dirençlerden geçen akımları bul.",
      a: "1. Paralel kısım: `1/R = 1/3 + 1/6 = 1/2` ⇒ R = 2 Ω.\n2. Eşdeğer direnç: 6 + 2 = 8 Ω.\n3. Ana akım: `I = 24 / 8 = 3 A`.\n4. Paralel kısmın gerilimi: 3 · 2 = 6 V.\n5. Kol akımları: 3 Ω'dan 6 / 3 = 2 A, 6 Ω'dan 6 / 6 = 1 A geçer.\n\nKontrol: 2 + 1 = 3 A ana akıma eşittir. Seri 6 Ω'luk direncin gerilimi 3 · 6 = 18 V'tur; 18 + 6 = 24 V."
    },
    {
      q: "Dirençleri 2 Ω ve 4 Ω olan iki lamba önce seri, sonra paralel bağlanarak aynı üretece bağlanıyor. Her durumda hangi lamba daha parlak yanar?",
      a: "**Seri bağlamada** akımlar eşittir; `P = I² · R` olduğundan direnci büyük olan 4 Ω'luk lamba daha parlak yanar.\n\n**Paralel bağlamada** gerilimler eşittir; `P = V² / R` olduğundan direnci küçük olan 2 Ω'luk lamba daha parlak yanar."
    }
  ],
  quiz: [
    {
      q: "Bir iletkenin kesitinden 10 saniyede 30 C yük geçiyor. İletkenden geçen akım kaç A'dir?",
      choices: ["300", "0,33", "30", "10", "3"],
      answer: 4,
      why: "I = q / t = 30 / 10 = 3 A. Yükü süreyle çarpmak (300) ya da süreyi yüke bölmek (0,33) yaygın hatalardır."
    },
    {
      q: "Dirençleri 2 Ω, 3 Ω ve 6 Ω olan üç direnç birbirine paralel bağlanıyor. Eşdeğer direnç kaç Ω'dur?",
      choices: ["11", "1", "2", "0,5", "6"],
      answer: 1,
      why: "1/R = 1/2 + 1/3 + 1/6 = 3/6 + 2/6 + 1/6 = 1 ⇒ R = 1 Ω. 11 Ω seri bağlamanın sonucudur; paralel bağlamada eşdeğer direnç en küçük dirençten (2 Ω) de küçük olmalıdır."
    },
    {
      q: "İç direnci önemsiz 12 V'luk bir üretecin uçlarına, birbirine seri bağlı 4 Ω ve 2 Ω'luk dirençler bağlanıyor. 4 Ω'luk direncin uçları arasındaki potansiyel farkı kaç V'tur?",
      choices: ["4", "12", "8", "2", "6"],
      answer: 2,
      why: "Eşdeğer direnç 6 Ω, akım I = 12 / 6 = 2 A'dir. 4 Ω'luk direncin gerilimi V = 2 · 4 = 8 V'tur; kalan 4 V 2 Ω'luk dirençtedir."
    },
    {
      q: "Gücü 2000 W olan bir elektrikli ısıtıcı her gün 3 saat çalıştırılıyor. Elektriğin kilowattsaat fiyatı 3 TL ise ısıtıcının 30 günlük enerji tüketiminin maliyeti kaç TL'dir?",
      choices: ["540", "180", "18", "5400", "1620"],
      answer: 0,
      why: "Günlük enerji: 2 kW · 3 h = 6 kWh. 30 günde 6 · 30 = 180 kWh. Maliyet: 180 · 3 = 540 TL. 180 seçeneği enerji miktarıdır, maliyet değildir."
    },
    {
      q: "Evlerdeki elektrik tesisatında prizler ve lambalar birbirine paralel bağlanır. Bunun nedeni olarak aşağıdakilerden hangisi doğrudur?",
      choices: ["Paralel bağlamada her araçtan aynı akım geçer.", "Paralel bağlamada eşdeğer direnç artar ve enerji tasarrufu sağlanır.", "Paralel bağlamada araçların gerilimleri toplanarak artar.", "Her araç şebeke gerilimiyle çalışır ve biri kapatıldığında diğerleri çalışmaya devam eder.", "Paralel bağlı tesisatta sigortaya gerek kalmaz."],
      answer: 3,
      why: "Paralel bağlamada her kolun gerilimi aynıdır; böylece her cihaz şebeke gerilimiyle çalışır ve bir cihazın kapatılması diğerlerini etkilemez. Paralelde akımlar paylaşılır ve eşdeğer direnç azalır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Elektrik Akımı ve Devreler",
      subtitle: "Ohm yasasından faturaya",
      say: "Merhaba! Evindeki lambalardan telefonunun şarjına kadar her şey elektrik akımıyla çalışır. Bu derste akım, gerilim ve direnci, Ohm yasasını, seri ve paralel bağlamayı, elektrik faturasının nasıl hesaplandığını ve güvenlik önlemlerini öğreneceğiz."
    },
    {
      type: "bullets",
      title: "Üç temel kavram",
      items: ["Akım: I = q / t, amper", "Gerilim: yükleri iten etki, volt", "Direnç: R = ρ · L / A, ohm"],
      say: "Akım, birim zamanda geçen yük miktarıdır. Gerilim, yükleri hareket ettiren etkidir ve pil gibi üreteçler tarafından sağlanır. Direnç ise iletkenin akıma karşı koymasıdır; tel uzadıkça artar, kalınlaştıkça azalır."
    },
    {
      type: "formula",
      title: "Ohm yasası",
      formula: "V = I · R",
      note: "V–I grafiğinin eğimi = direnç",
      say: "Ohm yasasına göre gerilim, akım ile direncin çarpımına eşittir. Direnç sabitken gerilimi iki katına çıkarırsan akım da iki katına çıkar. Ampermetreyi devreye seri, voltmetreyi paralel bağlamayı unutma."
    },
    {
      type: "compare",
      title: "Seri ve paralel",
      left: { label: "Seri", items: ["Akım her yerde aynı", "Gerilimler toplanır", "R(eş) = R₁ + R₂"] },
      right: { label: "Paralel", items: ["Gerilim her kolda aynı", "Akımlar toplanır", "1/R(eş) = 1/R₁ + 1/R₂"] },
      say: "Seri bağlamada her dirençten aynı akım geçer ve dirençler toplanır. Paralel bağlamada her kolun gerilimi aynıdır ve eşdeğer direnç en küçük dirençten bile küçük olur. Evlerimizdeki tesisat paralel bağlıdır."
    },
    {
      type: "formula",
      title: "Elektriksel güç",
      formula: "P = V · I = I² · R = V² / R",
      note: "1 kWh = 3,6 · 10⁶ J",
      say: "Güç, gerilim ile akımın çarpımıdır. Faturalarda enerji kilowattsaat ile ölçülür. İki kilowattlık bir ısıtıcı üç saat çalışırsa altı kilowattsaat enerji harcar. Bunu birim fiyatla çarparak faturayı hesaplarsın."
    },
    {
      type: "bullets",
      title: "Güvenlik",
      items: ["Sigorta: aşırı akımda devreyi keser", "Kaçak akım rölesi: canı korur", "Topraklı priz kullan", "Islak elle dokunma"],
      say: "Sigorta, aşırı akım geçtiğinde devreyi keserek yangını önler. Kaçak akım rölesi, akım vücudumuz üzerinden kaçtığında devreyi çok hızlı keser. Topraklı priz kullanmak ve elektrikli cihazlara ıslak elle dokunmamak hayat kurtarır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["V = I · R", "Seride R toplanır, paralelde azalır", "Seride büyük R, paralelde küçük R parlak", "Enerji = güç × süre (kWh)"],
      say: "Özetleyelim: Gerilim, akım çarpı dirençtir. Seri bağlamada dirençler toplanır, paralel bağlamada eşdeğer direnç küçülür. Seride büyük dirençli lamba, paralelde küçük dirençli lamba daha parlak yanar. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "fiz-u6",
  id: "fiz-manyetizma",
  title: "Mıknatıslar ve Manyetizma",
  minutes: 40,
  level: 2,
  freq: 2,
  summary: "Mıknatısların kutuplarını, manyetik alan ve alan çizgilerini, Dünya'nın manyetik alanını ve pusulayı, akım geçen telin ve bobinin oluşturduğu manyetik alanı öğreneceksin.",
  goals: [
    "Mıknatıs kutupları arasındaki etkileşimleri açıklar.",
    "Manyetik alan çizgilerinin özelliklerini yorumlar.",
    "Pusulanın çalışmasını Dünya'nın manyetik alanıyla ilişkilendirir.",
    "Sağ el kuralıyla akım geçen tel ve bobin çevresindeki alanın yönünü belirler."
  ],
  sections: [
    {
      h: "Mıknatıs ve kutupları",
      body: "Mıknatıslar demir, nikel ve kobalt gibi **ferromanyetik** maddeleri çeker; bakır, alüminyum, plastik ve cam gibi maddeleri belirgin biçimde çekmez. Doğada bulunan manyetit taşı doğal bir mıknatıstır; günlük hayatta kullandığımız mıknatısların çoğu ise yapaydır.\n\nHer mıknatısın bir **N (kuzey)** ve bir **S (güney)** kutbu vardır; çekim etkisi kutuplarda en güçlüdür.\n\n- Aynı kutuplar birbirini iter, zıt kutuplar birbirini çeker.\n- Kutuplar birbirinden ayrılamaz: Bir çubuk mıknatıs kırılırsa her parça yine N ve S kutbu olan ayrı bir mıknatıs olur.\n- Mıknatıslar ısıtılınca ya da sert darbe alınca mıknatıslıklarını kaybedebilir.\n- Yumuşak demir, mıknatıs yanındayken mıknatıslanır; uzaklaştırılınca bu özelliğini büyük ölçüde kaybeder (geçici mıknatıs)."
    },
    {
      h: "Manyetik alan ve alan çizgileri",
      body: "Bir mıknatısın etkisini gösterdiği bölgeye **manyetik alan** denir. Manyetik alan vektörel bir büyüklüktür; birimi tesladır (T). Alan, demir tozları ya da küçük pusulalarla gözlenebilir ve **alan çizgileriyle** gösterilir:\n\n- Alan çizgileri mıknatısın dışında N kutbundan çıkıp S kutbuna girer, mıknatısın içinde S'den N'ye devam eder; yani **kapalı eğrilerdir**.\n- Alan çizgileri birbirini kesmez.\n- Çizgilerin sık olduğu yerde alan şiddetlidir (kutuplar), seyrek olduğu yerde zayıftır.\n- Bir noktaya konan pusula iğnesinin N ucu, o noktadaki alanın yönünü gösterir."
    },
    {
      h: "Dünya'nın manyetik alanı ve pusula",
      body: "Dünya, içinden büyük bir çubuk mıknatıs geçiyormuş gibi davranır. Dünya'nın **coğrafi kuzey kutbu yakınında manyetik S kutbu**, coğrafi güney kutbu yakınında manyetik N kutbu bulunur. Bu yüzden serbestçe dönebilen pusula iğnesinin N ucu coğrafi kuzeyi gösterir.\n\nManyetik kutuplar coğrafi kutuplarla tam olarak çakışmaz; bu nedenle pusula, bulunduğu yere göre gerçek kuzeyden biraz sapmış bir yönü gösterir. Dünya'nın manyetik alanı, Güneş'ten gelen yüklü parçacıkların büyük kısmını saptırarak canlıları korur; kutup ışıkları bu parçacıkların kutup bölgelerinde atmosferle etkileşmesiyle oluşur. Bazı göçmen kuşların yön bulmasında da manyetik alanın rol oynadığı düşünülmektedir."
    },
    {
      h: "Akım geçen telin manyetik alanı",
      body: "1820'de Oersted, akım geçen bir telin yakınındaki pusula iğnesinin saptığını gözledi. Akım kesilince iğne eski konumuna döndü, akımın yönü değiştirilince ters yöne saptı. Bu deney, **elektrik akımının manyetik alan oluşturduğunu** gösterdi ve elektrik ile manyetizmanın birbirine bağlı olduğunu ortaya koydu.\n\nDüz bir telin etrafındaki alan çizgileri, teli merkez alan **eş merkezli çemberlerdir**. Alanın yönü **sağ el kuralıyla** bulunur: Sağ elinin başparmağı akım yönünü gösterecek şekilde teli kavrarsan, kıvrılan dört parmağın alanın yönünü gösterir.\n\nTelin oluşturduğu manyetik alanın şiddeti akımla **doğru**, telden uzaklıkla **ters** orantılıdır."
    },
    {
      h: "Akım makarası ve elektromıknatıs",
      body: "Tel sarmal biçimde sarılırsa (akım makarası ya da bobin) içinde düzgüne yakın bir alan oluşur ve bobin bir çubuk mıknatıs gibi davranır. Sağ elinin dört parmağını akım yönünde bobinin etrafına kıvırırsan başparmağın **N kutbunu** gösterir.\n\nBobinin içine yumuşak demir çekirdek konunca **elektromıknatıs** elde edilir. Alanı güçlendirmek için akım artırılır, sarım sayısı artırılır ya da demir çekirdek kullanılır. Elektromıknatısın en büyük avantajı, akım kesilince mıknatıslığının büyük ölçüde kaybolması ve şiddetinin ayarlanabilmesidir. Hurda vinçleri, elektrik zilleri, hoparlörler, elektrik motorları, MR cihazları ve manyetik raylı (maglev) trenler elektromıknatıslardan yararlanır."
    }
  ],
  keyPoints: [
    "Aynı kutuplar iter, zıt kutuplar çeker; kutuplar birbirinden ayrılamaz.",
    "Mıknatıslar demir, nikel ve kobalt gibi ferromanyetik maddeleri çeker.",
    "Alan çizgileri mıknatıs dışında N'den S'ye gider, kapalıdır, kesişmez; sık olduğu yerde alan şiddetlidir.",
    "Pusulanın N ucu alan yönünü gösterir; coğrafi kuzeye yakın olan kutup manyetik S kutbudur.",
    "Oersted: Akım manyetik alan oluşturur; akımın yönü değişirse alanın yönü de değişir.",
    "Düz telde sağ el kuralı: başparmak akım, dört parmak alan yönü.",
    "Bobinde dört parmak akım yönünde kıvrılırsa başparmak N kutbunu gösterir.",
    "Elektromıknatısın alanı akım, sarım sayısı ve demir çekirdekle artar."
  ],
  pitfalls: [
    "Mıknatıs kırılınca kutupların birbirinden ayrıldığını düşünmek.",
    "Pusula kuzeyi gösterdiği için coğrafi kuzeyde manyetik N kutbu olduğunu sanmak.",
    "Mıknatısın tüm metalleri çektiğini düşünmek; bakır ve alüminyum belirgin biçimde çekilmez.",
    "Sağ el kuralında akım ile alanın yerlerini karıştırmak."
  ],
  examples: [
    {
      q: "Kâğıt düzlemine dik duran düz bir telden kâğıttan dışarı doğru (okuyucuya doğru) akım geçiyor. Kâğıt düzleminde, telin sağındaki bir noktada manyetik alanın yönü nedir?",
      a: "Sağ el kuralını uygula: Başparmağın okuyucuya doğru bakacak şekilde teli kavra. Dört parmağın, kâğıda önden bakıldığında **saat yönünün tersine** kıvrılır.\n\nSaat yönünün tersine dönen bir çemberin en sağ noktasında dönme yönü yukarı doğrudur. O hâlde telin sağındaki noktada alan **kâğıt düzleminde yukarı** yönlüdür.\n\nAkımın yönü ters çevrilirse alan da ters döner ve aynı noktada aşağı yönlü olur."
    },
    {
      q: "Bir bobinin sol ucuna bakan bir gözlemci, akımın sarımlarda saat yönünün tersine döndüğünü görüyor. Bobinin sol ucu hangi kutuptur?",
      a: "Sağ elinin dört parmağını akım yönünde, yani gözlemcinin gördüğü gibi saat yönünün tersine kıvır. Bu durumda başparmak gözlemciye, yani **sol uca** doğru bakar.\n\nBaşparmak N kutbunu gösterdiğinden sol uç **N kutbu**, sağ uç S kutbudur.\n\n> Pratik kural: Akımın saat yönünün tersine döndüğü görülen uç N, saat yönünde döndüğü görülen uç S kutbudur."
    }
  ],
  quiz: [
    {
      q: "Bir çubuk mıknatıs ortasından ikiye kırılıyor. Oluşan parçalar için aşağıdakilerden hangisi doğrudur?",
      choices: ["Parçalardan biri yalnızca N, diğeri yalnızca S kutbu taşır.", "Parçaların mıknatıslık özelliği tamamen kaybolur.", "Her parça N ve S kutbu olan ayrı bir mıknatıs olur.", "Parçalar yalnızca demiri çeker, nikeli çekmez.", "Kırılan uçlar birbirini her durumda iter."],
      answer: 2,
      why: "Manyetik kutuplar birbirinden ayrılamaz; kırılan her parça yeni bir N ve S kutbu kazanır. Kırılma yüzeyinde zıt kutuplar oluştuğu için bu uçlar birbirini çeker."
    },
    {
      q: "Bir yürüyüşçü, pusulasının N ile işaretli ucunun coğrafi kuzeyi gösterdiğini biliyor. Bu durumun açıklaması aşağıdakilerden hangisidir?",
      choices: ["Dünya'nın coğrafi kuzey kutbu yakınında manyetik N kutbu vardır.", "Pusula iğnesi yer çekiminin etkisiyle kuzeye yönelir.", "Pusula iğnesi manyetik alandan etkilenmez, yalnızca dengede durur.", "Dünya'nın coğrafi kuzey kutbu yakınında manyetik S kutbu bulunur ve iğnenin N ucunu çeker.", "Manyetik kutuplar ile coğrafi kutuplar tam olarak çakışır."],
      answer: 3,
      why: "Zıt kutuplar birbirini çeker. Pusulanın N ucu kuzeye yöneldiğine göre coğrafi kuzeyin yakınında manyetik S kutbu vardır. Manyetik ve coğrafi kutuplar tam çakışmaz."
    },
    {
      q: "Manyetik alan çizgileriyle ilgili aşağıdaki ifadelerden hangisi doğrudur?",
      choices: ["Mıknatısın dışında S kutbundan çıkıp N kutbuna girer.", "Birbirini kesebilir.", "Seyrek olduğu yerde alan daha şiddetlidir.", "Uçları açık eğrilerdir.", "Sık olduğu bölgede manyetik alan daha şiddetlidir."],
      answer: 4,
      why: "Alan çizgilerinin sıklığı alanın şiddetini gösterir. Çizgiler mıknatıs dışında N'den S'ye gider, kapalı eğrilerdir ve birbirini kesmez."
    },
    {
      q: "Bir öğrenci, kuzey–güney doğrultusunda yatay duran düz bir telin hemen altına pusula yerleştiriyor. Telden akım geçmezken pusula iğnesi kuzeyi gösteriyor; tele akım verince iğne belirgin biçimde sapıyor. Akımın yönü ters çevrildiğinde iğne öbür tarafa sapıyor. Bu deneyden çıkarılabilecek en kapsamlı sonuç hangisidir?",
      choices: ["Pusula iğnesi telden geçen yükleri doğrudan çeker.", "Akım geçen tel, yönü akımın yönüne bağlı olan bir manyetik alan oluşturur.", "Teldeki akım Dünya'nın manyetik alanını tamamen yok eder.", "Manyetik alanı yalnızca mıknatıslar oluşturabilir.", "Akımın yönü değişse de oluşan manyetik alanın yönü değişmez."],
      answer: 1,
      why: "Oersted deneyi, akımın manyetik alan oluşturduğunu gösterir. Akım ters çevrilince sapmanın da ters dönmesi, alanın yönünün akımın yönüne bağlı olduğunu kanıtlar."
    },
    {
      q: "Hurdalıklarda kullanılan elektromıknatıslı vinçlerin kaldırabileceği yükü artırmak için aşağıdakilerden hangisi yapılmalıdır?",
      choices: ["Bobinin sarım sayısını ve bobinden geçen akımı artırmak", "Bobinin içindeki demir çekirdeği çıkarmak", "Bobinden geçen akımı azaltmak", "Bobini iletken tel yerine plastik bir şeritle sarmak", "Akımın yönünü sürekli değiştirmek"],
      answer: 0,
      why: "Elektromıknatısın manyetik alanı akım ve sarım sayısı arttıkça güçlenir; demir çekirdek de alanı büyütür. Çekirdeği çıkarmak ya da akımı azaltmak alanı zayıflatır, plastik şeritten akım geçmez."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Mıknatıslar ve Manyetizma",
      subtitle: "Pusuladan maglev trenine",
      say: "Merhaba! Pusula nasıl hep kuzeyi gösterir, hurdalıklarda koca arabaları kaldıran vinçler nasıl çalışır? Bu derste mıknatısları, manyetik alanı ve elektrik akımının nasıl mıknatıslık oluşturduğunu öğreneceğiz."
    },
    {
      type: "bullets",
      title: "Mıknatısın kuralları",
      items: ["Aynı kutuplar iter, zıt kutuplar çeker", "Kutuplar ayrılamaz", "Demir, nikel, kobalt çekilir", "Isı ve darbe mıknatıslığı azaltır"],
      say: "Her mıknatısın bir kuzey bir de güney kutbu vardır. Aynı kutuplar birbirini iter, zıt kutuplar çeker. Bir mıknatısı ikiye kırsan bile her parça yine iki kutuplu bir mıknatıs olur. Mıknatıslar demir, nikel ve kobaltı çeker."
    },
    {
      type: "bullets",
      title: "Alan çizgileri",
      items: ["Dışarıda N'den S'ye", "Kapalı eğrilerdir", "Birbirini kesmez", "Sık olduğu yerde alan güçlü"],
      say: "Manyetik alan çizgileri mıknatısın dışında kuzey kutbundan çıkıp güney kutbuna girer ve kapalı eğriler oluşturur. Çizgiler birbirini kesmez. Çizgilerin sıklaştığı kutuplarda manyetik alan en güçlüdür."
    },
    {
      type: "compare",
      title: "Dünya bir mıknatıs",
      left: { label: "Coğrafi kuzey", items: ["Yakınında manyetik S kutbu", "Pusulanın N ucunu çeker"] },
      right: { label: "Coğrafi güney", items: ["Yakınında manyetik N kutbu", "Kutuplar tam çakışmaz"] },
      say: "Dünya dev bir mıknatıs gibidir. Coğrafi kuzeyin yakınında aslında manyetik güney kutbu vardır. Zıt kutuplar birbirini çektiği için pusula iğnesinin kuzey ucu coğrafi kuzeye yönelir. Manyetik ve coğrafi kutuplar tam olarak çakışmaz."
    },
    {
      type: "steps",
      title: "Sağ el kuralı",
      items: ["Teli sağ elinle kavra", "Başparmak akım yönünü göstersin", "Dört parmak alan yönünü verir", "Bobinde: parmaklar akım, başparmak N"],
      say: "Akım geçen telin etrafındaki alanı bulmak için sağ elini kullan. Başparmağın akım yönünü gösterecek şekilde teli kavradığında kıvrılan parmakların alan yönünü verir. Bobinde ise parmakları akım yönünde kıvırırsın, başparmak kuzey kutbunu gösterir."
    },
    {
      type: "bullets",
      title: "Elektromıknatısı güçlendir",
      items: ["Akımı artır", "Sarım sayısını artır", "Demir çekirdek ekle", "Akım kesilince mıknatıslık biter"],
      say: "Bobinin içine demir çekirdek koyarsak elektromıknatıs elde ederiz. Akımı ya da sarım sayısını artırarak onu güçlendirebiliriz. En büyük avantajı, akımı kesince mıknatıslığın kaybolmasıdır. Hurda vinçleri ve elektrik zilleri bu sayede çalışır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Kutuplar ayrılamaz", "Coğrafi kuzeyde manyetik S kutbu", "Akım manyetik alan oluşturur", "Sağ el: başparmak akım, parmaklar alan"],
      say: "Özetleyelim: Mıknatısın kutupları ayrılamaz. Pusulanın kuzey ucu coğrafi kuzeyi gösterir, çünkü orada manyetik güney kutbu vardır. Akım geçen tel manyetik alan oluşturur ve yönünü sağ el kuralıyla buluruz. Şimdi mini teste geç!"
    }
  ]
});

TYT.unit({
  subject: "fizik",
  id: "fiz-u7",
  order: 106,
  title: "Dalgalar ve Optik",
  grade: 10,
  maarif: null
});

TYT.topic({
  unit: "fiz-u7",
  id: "fiz-dalgalar",
  title: "Dalgalar: Yay, Su ve Ses Dalgaları",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Dalganın temel kavramlarını, v = λ · f bağıntısını, yay ve su dalgalarında yansıma ve kırılmayı, ses dalgalarının özelliklerini ve yankı hesaplarını öğreneceksin.",
  goals: [
    "Dalgaları titreşim doğrultusuna ve ortam gereksinimine göre sınıflandırır.",
    "Dalga hızı, frekans, periyot ve dalga boyu arasındaki ilişkiyi kullanarak hesap yapar.",
    "Yay ve su dalgalarında yansımanın ve ortam değişiminin etkilerini yorumlar.",
    "Sesin yüksekliğini, şiddetini ve tınısını ilgili dalga özellikleriyle ilişkilendirir."
  ],
  sections: [
    {
      h: "Dalga ve temel kavramlar",
      body: "Dalga, bir ortamda oluşan titreşimin **enerjiyi madde taşımadan** iletmesidir. Ortamın tanecikleri olduğu yerde titreşir; ilerleyen şey enerjidir. Tek bir sarsıntıyla oluşan dalgaya **atma**, sürekli tekrarlanan titreşimlerin oluşturduğu dalgaya **periyodik dalga** denir.\n\n- **Mekanik dalgalar** ilerlemek için maddesel ortama ihtiyaç duyar (yay, su, ses dalgaları). **Elektromanyetik dalgalar** boşlukta da ilerler (ışık, radyo dalgaları).\n- **Enine dalgada** tanecikler yayılma doğrultusuna dik titreşir (gergin ipteki dalga, ışık). **Boyuna dalgada** tanecikler yayılma doğrultusunda titreşir (ses, sarmal yayda sıkışma–seyrelme).\n\nTemel büyüklükler: **genlik** (denge konumundan en büyük uzaklık; dalganın taşıdığı enerjiyle ilgilidir), **dalga boyu** λ (ardışık iki tepe arası uzaklık), **periyot** T (bir tam titreşim süresi), **frekans** f (1 saniyedeki titreşim sayısı, birimi hertz).\n\n`f = 1 / T` ve `v = λ · f = λ / T`\n\n> Kritik kural: Frekansı **kaynak**, hızı **ortam** belirler. Dalga başka bir ortama geçince frekansı değişmez; hızı ve dalga boyu değişir."
    },
    {
      h: "Yay dalgaları",
      body: "Gergin bir yayda atmanın hızı yalnızca ortamın özelliklerine bağlıdır: Yay ne kadar **gergin** ise hız o kadar büyük, birim uzunluğunun kütlesi ne kadar **büyük** ise hız o kadar küçüktür. Genlik ve frekans hızı değiştirmez.\n\n- **Sabit uçtan yansıyan** atma **ters dönerek** geri gelir (tepe çukur olur).\n- **Serbest uçtan yansıyan** atma **aynı yönde** geri gelir.\n- Hafif yaydan ağır yaya geçişte iletilen atma düz, yansıyan atma ters olur; ağır yaydan hafif yaya geçişte ikisi de düz olur.\n\nİki atma karşılaştığında genlikleri cebirsel olarak toplanır (girişim); karşılaşmadan sonra her biri biçimini değiştirmeden yoluna devam eder."
    },
    {
      h: "Su dalgaları",
      body: "Su dalgaları dalga leğeninde incelenir. Su dalgalarının hızı **derinliğe** bağlıdır: Derin suda hızlı, sığ suda yavaştır. Dalga derin bölgeden sığ bölgeye geçince hızı ve dalga boyu azalır, frekansı değişmez; dalgalar sınıra eğik gelirse doğrultuları da değişir, yani **kırılır**. Kıyıya yaklaşan dalgaların kıyıya paralel hâle gelmesi bu yüzdendir.\n\nDüz bir engelden yansımada gelme açısı yansıma açısına eşittir. Dalga leğenine yukarıdan ışık tutulduğunda dalga tepeleri parlak, çukurlar karanlık çizgiler olarak görülür; ardışık iki parlak çizgi arasındaki uzaklık bir dalga boyudur."
    },
    {
      h: "Ses dalgaları",
      body: "Ses, titreşen cisimlerin oluşturduğu **boyuna ve mekanik** bir dalgadır; boşlukta yayılmaz, bu yüzden uzayda ses duyulmaz. Ses genellikle katılarda en hızlı, gazlarda en yavaş yayılır; havadaki hızı yaklaşık 340 m/s'dir ve hava ısındıkça artar.\n\n| Ses özelliği | Bağlı olduğu dalga özelliği | Günlük karşılığı |\n| --- | --- | --- |\n| Yükseklik | Frekans | İnce ya da kalın ses |\n| Şiddet | Genlik | Gür ya da zayıf ses (desibel) |\n| Tını | Dalga biçimi | Sesin kaynağını tanımamız |\n\n> Dikkat: Fizikte yüksek ses **ince** sestir (frekansı büyüktür). Günlük dildeki “sesi yükselt” isteği aslında şiddeti artırmaktır.\n\nİnsan kulağı yaklaşık 20 Hz ile 20.000 Hz arasındaki sesleri duyar. Daha yüksek frekanslara **ultrases** (yarasa, yunus, ultrason görüntüleme, sonar), daha düşük frekanslara **infrases** (deprem, fil) denir. Sesin bir engelden yansıyıp geri gelmesine **yankı** denir; ses gidip geri döndüğü için engelin uzaklığı `d = v · t / 2` ile bulunur."
    }
  ],
  keyPoints: [
    "Dalga enerji taşır, madde taşımaz.",
    "f = 1 / T; v = λ · f.",
    "Frekansı kaynak, hızı ortam belirler; ortam değişince frekans değişmez.",
    "Yay dalgası sabit uçtan ters, serbest uçtan düz yansır.",
    "Su dalgaları derin suda hızlı, sığ suda yavaştır.",
    "Ses boyuna ve mekanik bir dalgadır; boşlukta yayılmaz, katılarda daha hızlıdır.",
    "Yükseklik frekansa, şiddet genliğe, tını dalga biçimine bağlıdır.",
    "Yankıda engelin uzaklığı d = v · t / 2."
  ],
  pitfalls: [
    "Dalga başka ortama geçince frekansının da değiştiğini sanmak.",
    "Yay dalgasının hızının genliğe ya da frekansa bağlı olduğunu düşünmek.",
    "Sesin yüksekliği ile şiddetini karıştırmak.",
    "Yankı sorularında toplam süreyi ikiye bölmeyi unutmak.",
    "Ses dalgasını enine dalga sanmak."
  ],
  examples: [
    {
      q: "Bir öğrenci bir uçurumun karşısında bağırıyor ve yankıyı 3 saniye sonra duyuyor. Sesin havadaki hızı 340 m/s ise uçurum kaç metre uzaktadır?",
      a: "Ses uçuruma gidip geri döndüğü için toplam yol 2d'dir:\n\n`2d = v · t = 340 · 3 = 1020 m`\n\n`d = 1020 / 2 = 510 m`"
    },
    {
      q: "Frekansı 500 Hz olan bir ses dalgası havadan (340 m/s) suya (1500 m/s) geçiyor. Her iki ortamdaki dalga boyunu bul.",
      a: "Frekansı kaynak belirlediği için ortam değişince frekans değişmez: f = 500 Hz.\n\n- Havada: `λ = v / f = 340 / 500 = 0,68 m`\n- Suda: `λ = 1500 / 500 = 3 m`\n\nSuda hız arttığı için dalga boyu da aynı oranda artmıştır."
    }
  ],
  quiz: [
    {
      q: "Frekansı 50 Hz olan bir dalganın dalga boyu 4 m'dir. Dalganın yayılma hızı kaç m/s'dir?",
      choices: ["12,5", "200", "54", "0,08", "46"],
      answer: 1,
      why: "v = λ · f = 4 · 50 = 200 m/s. 12,5 frekansı dalga boyuna bölenlerin, 0,08 ise dalga boyunu frekansa bölenlerin bulduğu değerdir."
    },
    {
      q: "Bir iskelede duran gözlemci, dalga tepelerinin iskeleye her 2 saniyede bir ulaştığını ve ardışık iki dalga tepesi arasındaki uzaklığın 6 m olduğunu görüyor. Dalgaların yayılma hızı kaç m/s'dir?",
      choices: ["12", "6", "0,33", "1,5", "3"],
      answer: 4,
      why: "Periyot T = 2 s, dalga boyu λ = 6 m. v = λ / T = 6 / 2 = 3 m/s. 12 değeri dalga boyunu periyotla çarpanların bulduğu sonuçtur."
    },
    {
      q: "Derin bölgeden sığ bölgeye geçen su dalgaları için aşağıdakilerden hangisi doğrudur?",
      choices: ["Hızı azalır, dalga boyu kısalır, frekansı değişmez.", "Hızı artar, dalga boyu uzar, frekansı değişmez.", "Hızı azalır, frekansı azalır, dalga boyu değişmez.", "Hızı değişmez, frekansı artar.", "Hızı, dalga boyu ve frekansı değişmez."],
      answer: 0,
      why: "Su dalgaları sığ suda yavaşlar. Frekansı kaynak belirlediği için değişmez; v = λ · f olduğundan hız azalınca dalga boyu da kısalır."
    },
    {
      q: "Bir öğrenci, bir ucu duvara sıkıca bağlı gergin bir yayın diğer ucunu hızla yukarı aşağı oynatarak tepesi yukarıda olan bir atma oluşturuyor. Atma duvardan yansıdıktan sonra nasıl görünür?",
      choices: ["Tepesi yukarıda ve genliği büyümüş olarak geri döner.", "Hiç yansımaz, duvarda söner.", "Ters dönmüş olarak, yani tepesi aşağıda geri döner.", "Tepesi yukarıda ve hızı artmış olarak geri döner.", "Dalga boyu iki katına çıkmış olarak geri döner."],
      answer: 2,
      why: "Duvara bağlı uç sabit uçtur; sabit uçtan yansıyan atma ters döner. Aynı yayda ilerlediği için hızı değişmez."
    },
    {
      q: "Bir gemideki sonar cihazı deniz tabanına doğru ses dalgası gönderiyor ve yankıyı 4 saniye sonra alıyor. Sesin deniz suyundaki hızı 1500 m/s ise deniz tabanı kaç metre derindedir?",
      choices: ["6000", "1500", "375", "3000", "750"],
      answer: 3,
      why: "Ses tabana gidip geri döner: d = v · t / 2 = 1500 · 4 / 2 = 3000 m. 6000 m, süreyi ikiye bölmeyi unutanların bulduğu değerdir."
    },
    {
      q: "Bir müzik öğretmeni aynı notayı önce kemanla, sonra flütle aynı şiddette çalıyor. Öğrenciler iki sesi aynı yükseklikte duymalarına rağmen hangi çalgının çalındığını ayırt edebiliyor. Bunu sağlayan ses özelliği ve bu özelliğin bağlı olduğu dalga niteliği hangisidir?",
      choices: ["Yükseklik – frekans", "Şiddet – genlik", "Yükseklik – genlik", "Tını – dalga biçimi", "Şiddet – dalga boyu"],
      answer: 3,
      why: "Aynı nota aynı frekans, aynı şiddet aynı genlik demektir. Çalgıları ayırt etmemizi sağlayan, dalga biçimine bağlı olan tınıdır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Dalgalar",
      subtitle: "Yay, su ve ses",
      say: "Merhaba! Denizdeki dalgalar, gitarın titreyen teli ve konuştuğumuzda çıkan ses aynı fiziğe dayanır. Hepsi dalgadır ve hepsi enerjiyi madde taşımadan iletir. Bu derste dalganın temel kavramlarını, yay, su ve ses dalgalarını öğreneceğiz."
    },
    {
      type: "compare",
      title: "Dalga türleri",
      left: { label: "Enine", items: ["Titreşim yayılmaya dik", "Gergin ip, ışık"] },
      right: { label: "Boyuna", items: ["Titreşim yayılma yönünde", "Ses, sarmal yayda sıkışma"] },
      say: "Enine dalgalarda tanecikler dalganın ilerleme yönüne dik titreşir; gergin ipte oluşan dalga buna örnektir. Boyuna dalgalarda ise tanecikler ilerleme yönünde ileri geri titreşir; ses boyuna bir dalgadır. Ses gibi mekanik dalgalar boşlukta yayılamaz."
    },
    {
      type: "formula",
      title: "Dalga denklemi",
      formula: "v = λ · f",
      note: "f = 1 / T",
      say: "Dalganın hızı, dalga boyu ile frekansın çarpımına eşittir. Frekans, periyodun tersidir. En önemli kural şudur: Frekansı kaynak belirler, hızı ortam belirler. Dalga başka bir ortama geçerse frekans aynı kalır, hız ve dalga boyu değişir."
    },
    {
      type: "compare",
      title: "Yayda yansıma",
      left: { label: "Sabit uç", items: ["Atma ters döner", "Tepe çukur olur"] },
      right: { label: "Serbest uç", items: ["Atma düz döner", "Tepe tepe kalır"] },
      say: "Gergin yayın ucu duvara sabitlenmişse yansıyan atma ters döner. Uç serbestse atma aynı yönde geri gelir. Yaydaki dalganın hızı yalnızca yayın gerginliğine ve birim uzunluğunun kütlesine bağlıdır, genliğe bağlı değildir."
    },
    {
      type: "bullets",
      title: "Su dalgaları",
      items: ["Derin suda hızlı, sığda yavaş", "Derinden sığa: hız ve λ azalır", "Frekans değişmez", "Eğik gelişte kırılma"],
      say: "Su dalgalarının hızı derinliğe bağlıdır. Derin bölgeden sığ bölgeye geçen dalga yavaşlar ve dalga boyu kısalır. Frekansı ise değişmez. Kıyıya yaklaşan dalgaların kıyıya paralel hâle gelmesi bu kırılmanın sonucudur."
    },
    {
      type: "compare",
      title: "Sesin özellikleri",
      left: { label: "Ses özelliği", items: ["Yükseklik", "Şiddet", "Tını"] },
      right: { label: "Bağlı olduğu", items: ["Frekans (ince–kalın)", "Genlik (gür–zayıf)", "Dalga biçimi"] },
      say: "Fizikte sesin yüksekliği frekansla ilgilidir; yüksek ses ince sestir. Sesin şiddeti ise genlikle ilgilidir. Aynı notayı çalan keman ile flütü tınılarından ayırt ederiz. Günlük dilde sesi yükselt dediğimizde aslında şiddeti artırmayı kastederiz."
    },
    {
      type: "example",
      title: "Yankı",
      q: "Yankı 3 s sonra duyuluyor (ses hızı 340 m/s). Uçurum kaç m uzakta?",
      a: "d = 340 · 3 / 2 = 510 m",
      say: "Ses uçuruma gidip geri geldiği için toplam süreyi ikiye bölmeliyiz. Üç yüz kırkı üçle çarparsak bin yirmi metre buluruz. Bu gidiş dönüş yoludur; yarısı olan beş yüz on metre uçurumun uzaklığıdır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Dalga enerji taşır, madde taşımaz", "v = λ · f, frekansı kaynak belirler", "Sabit uç ters, serbest uç düz", "Yükseklik frekans, şiddet genlik"],
      say: "Özetleyelim: Dalga enerji taşır. Hızı ortam, frekansı kaynak belirler. Yay dalgası sabit uçtan ters yansır. Sesin yüksekliği frekansa, şiddeti genliğe bağlıdır. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  unit: "fiz-u7",
  id: "fiz-optik",
  title: "Optik: Aydınlanma, Gölge, Düzlem Ayna, Kırılma ve Renkler",
  minutes: 60,
  level: 3,
  freq: 3,
  summary: "Aydınlanma şiddetini, tam gölge ve yarı gölgeyi, düzlem aynada yansımayı ve görüntüyü, ışığın kırılmasını ve renklerin oluşumunu günlük hayat örnekleriyle öğreneceksin.",
  goals: [
    "Aydınlanma şiddetinin uzaklıkla değişimini hesaplar.",
    "Kaynağın büyüklüğüne göre tam gölge ve yarı gölge oluşumunu açıklar.",
    "Düzlem aynada yansıma yasalarını ve görüntü özelliklerini uygular.",
    "Işığın kırılmasını ortamların kırıcılığıyla ilişkilendirir.",
    "Işık renklerinin toplanmasını ve cisimlerin renkli ışık altındaki görünümünü yorumlar."
  ],
  sections: [
    {
      h: "Işık ve aydınlanma",
      body: "Işık, boşlukta da yayılabilen bir elektromanyetik dalgadır; boşluktaki hızı yaklaşık 3 · 10⁸ m/s'dir ve türdeş ortamda **doğrusal** yayılır. Güneş ve ampul gibi kendi ışığını üreten cisimlere ışık kaynağı, Ay gibi aldığı ışığı yansıtan cisimlere aydınlatılmış cisim denir.\n\nIşık şiddeti I (birimi kandela, cd) olan noktasal bir kaynaktan d uzaklıktaki, ışınlara dik bir yüzeyin **aydınlanma şiddeti** (birimi lüks, lx):\n\n`E = I / d²`\n\nUzaklık 2 katına çıkarsa aydınlanma 1/4'üne düşer. Yüzey ışınlara dik değil de eğik durursa aydınlanma azalır; kışın Güneş ışınlarının yeryüzüne daha eğik gelmesi bu yüzden daha az ısınmaya yol açar."
    },
    {
      h: "Gölge ve yarı gölge",
      body: "Işık doğrusal yayıldığı için saydam olmayan bir cismin arkasında ışığın ulaşmadığı bir bölge oluşur: **tam gölge**.\n\n- **Noktasal kaynakta** yalnızca tam gölge oluşur.\n- **Geniş (büyük) kaynakta** tam gölgenin çevresinde, kaynağın yalnızca bir kısmından ışık alan **yarı gölge** bölgesi oluşur.\n- Cisim noktasal kaynağa yaklaştırılırsa perdedeki gölge büyür.\n\nGüneş ve Ay tutulmaları gölge oluşumunun büyük ölçekli örnekleridir: Ay, Dünya ile Güneş arasına girdiğinde Ay'ın gölgesinde kalan yerlerden Güneş tutulması görülür."
    },
    {
      h: "Düzlem aynada yansıma",
      body: "Yansıma yasaları: Gelen ışın, yansıyan ışın ve yüzeyin normali aynı düzlemdedir; **gelme açısı yansıma açısına eşittir** (açılar normalle ölçülür). Pürüzsüz yüzeylerde düzgün yansıma, pürüzlü yüzeylerde dağınık yansıma olur; çevremizdeki cisimleri her yönden görebilmemiz dağınık yansıma sayesindedir.\n\nDüzlem aynadaki görüntü:\n\n- **Sanal** ve **düzdür**; cisimle **aynı boydadır**.\n- Aynaya uzaklığı, cismin aynaya uzaklığına eşittir.\n- Sağ ve sol yer değiştirmiş gibi görünür; ambulansların önündeki yazı bu yüzden ters yazılır.\n\nGelen ışın sabitken ayna α açısı kadar döndürülürse yansıyan ışın 2α döner. Aralarında α açısı olan iki aynada görüntü sayısı `n = 360 / α − 1` ile bulunur (360/α çift sayı ise); 90°'lik aynalarda 3 görüntü oluşur. Kendini baştan ayağa görmek için boyunun yarısı uzunluğunda bir ayna yeterlidir."
    },
    {
      h: "Kırılma",
      body: "Işık bir ortamdan başka bir ortama geçerken hızı değiştiği için **doğrultusu değişir**; buna kırılma denir. Işık ara yüzeye dik gelirse doğrultusu değişmeden geçer. Bir ortamın kırıcılık indisi `n = c / v` ile tanımlanır (c: ışığın boşluktaki hızı, v: ortamdaki hızı).\n\n- Az kırıcı ortamdan çok kırıcı ortama (havadan suya) geçen ışık yavaşlar ve **normale yaklaşır**.\n- Çok kırıcı ortamdan az kırıcı ortama geçen ışık hızlanır ve **normalden uzaklaşır**.\n- Kırılmada frekans değişmez; hız ve dalga boyu değişir.\n\nÇok kırıcı ortamdan az kırıcı ortama geçerken gelme açısı **sınır açısını** aşarsa ışık hiç geçmez, tamamen geri yansır: **tam yansıma**. Fiber optik kablolar ve elmasın parıldaması tam yansımaya dayanır. Havuzun olduğundan sığ, suya daldırılan kalemin kırık görünmesi de kırılmanın sonucudur."
    },
    {
      h: "Renkler",
      body: "Beyaz ışık prizmadan geçince renklerine ayrılır: kırmızı, turuncu, sarı, yeşil, mavi, lacivert ve mor. **Kırmızı en az, mor en çok** kırılır; gökkuşağı da yağmur damlalarındaki kırılma ve yansımayla oluşur.\n\nIşığın ana renkleri **kırmızı, yeşil ve mavidir**. Bu ışıklar toplandığında: kırmızı + yeşil = sarı, kırmızı + mavi = magenta (eflatun), yeşil + mavi = cyan (camgöbeği); üçü birlikte beyazı verir.\n\nBir cisim, **yansıttığı ışığın rengiyle** görünür. Beyaz cisim tüm renkleri yansıtır, siyah cisim hepsini soğurur. Kırmızı bir cisim yalnızca kırmızı ışığı yansıtır; sarı ışık altında (sarı = kırmızı + yeşil) kırmızı, mavi ışık altında ise siyah görünür. Renkli bir filtre yalnızca kendi rengindeki ışığı geçirir."
    }
  ],
  keyPoints: [
    "Aydınlanma şiddeti E = I / d²; uzaklık 2 katına çıkarsa aydınlanma 1/4'üne iner.",
    "Noktasal kaynakta yalnızca tam gölge, geniş kaynakta tam gölge ve yarı gölge oluşur.",
    "Gelme açısı yansıma açısına eşittir; açılar normalle ölçülür.",
    "Düzlem aynada görüntü sanal, düz, cisimle aynı boyda ve aynaya eşit uzaklıktadır.",
    "Ayna α döndürülürse yansıyan ışın 2α döner; 90°'lik iki aynada 3 görüntü oluşur.",
    "Az kırıcıdan çok kırıcıya geçen ışık normale yaklaşır; kırılmada frekans değişmez.",
    "Tam yansıma yalnızca çok kırıcıdan az kırıcıya geçerken, gelme açısı sınır açısını aşınca olur.",
    "Işığın ana renkleri kırmızı, yeşil ve mavidir; kırmızı + yeşil = sarı.",
    "Cisim yansıttığı ışığın renginde görünür; yansıtacağı ışık yoksa siyah görünür."
  ],
  pitfalls: [
    "Açıları ayna yüzeyinden ölçmek; gelme ve yansıma açıları normalle ölçülür.",
    "Düzlem aynaya yaklaşınca görüntünün büyüdüğünü sanmak; görüntü her zaman cisimle aynı boydadır.",
    "Kırılmada frekansın değiştiğini düşünmek.",
    "Işık renklerinin toplanmasını boya karışımıyla karıştırmak; ışıkta kırmızı ile yeşil sarıyı verir.",
    "Tam yansımanın az kırıcıdan çok kırıcıya geçerken de olabileceğini sanmak."
  ],
  examples: [
    {
      q: "Bir öğrenci, noktasal kabul edilen okuma lambasını kitabından 1 m uzaklıktan 50 cm uzaklığa indiriyor. Işınlar kitaba dik geldiğine göre kitap üzerindeki aydınlanma şiddeti kaç katına çıkar?",
      a: "`E = I / d²` olduğundan aydınlanma, uzaklığın karesiyle ters orantılıdır.\n\nUzaklık 1 m'den 0,5 m'ye, yani yarıya iniyor. d² dörtte birine iner, E ise **4 katına** çıkar."
    },
    {
      q: "Düzlem aynadan 3 m uzakta duran bir çocuk aynaya doğru 1 m yürüyor. Çocuk ile görüntüsü arasındaki uzaklık nasıl değişir?",
      a: "Başlangıçta çocuk aynadan 3 m uzaktadır, görüntüsü de aynanın 3 m arkasındadır: Aradaki uzaklık 6 m'dir.\n\nÇocuk 1 m yaklaşınca aynaya uzaklığı 2 m, görüntüsüne uzaklığı 2 + 2 = 4 m olur.\n\nÇocuk 1 m yaklaştığında görüntüsüne olan uzaklığı **2 m** azalır. Görüntünün boyu ise değişmez."
    },
    {
      q: "Yalnızca yeşil ışığı geçiren bir filtrenin arkasından, beyaz ışıkla aydınlatılmış beyaz, kırmızı ve yeşil üç kâğıda bakılıyor. Kâğıtlar hangi renkte görünür?",
      a: "Filtre gözümüze yalnızca yeşil ışığı ulaştırır.\n\n- Beyaz kâğıt tüm renkleri yansıtır; filtreden yalnızca yeşil kısım geçer: **yeşil** görünür.\n- Kırmızı kâğıt yalnızca kırmızıyı yansıtır; filtre kırmızıyı geçirmez: **siyah** görünür.\n- Yeşil kâğıt yeşili yansıtır ve bu ışık filtreden geçer: **yeşil** görünür."
    }
  ],
  quiz: [
    {
      q: "Işık şiddeti 100 cd olan noktasal bir kaynaktan 2 m uzaklıktaki, ışınlara dik bir yüzeyin aydınlanma şiddeti kaç lükstür?",
      choices: ["50", "200", "400", "25", "12,5"],
      answer: 3,
      why: "E = I / d² = 100 / 2² = 100 / 4 = 25 lx. 50 lüks, uzaklığın karesini almayı unutanların bulduğu değerdir."
    },
    {
      q: "Boyu 1,60 m olan bir öğrenci, düşey bir duvara asılacak düzlem aynada kendini baştan ayağa görmek istiyor. Aynanın boyu en az kaç m olmalıdır?",
      choices: ["0,80", "1,60", "0,40", "3,20", "1,20"],
      answer: 0,
      why: "Düzlem aynada tam boy görüntü için gereken en küçük ayna boyu kişinin boyunun yarısıdır: 1,60 / 2 = 0,80 m. Bu sonuç kişinin aynaya uzaklığına bağlı değildir."
    },
    {
      q: "Aralarındaki açı 90° olan iki düzlem aynanın arasına bir cisim konuyor. Aynalarda cismin kaç görüntüsü oluşur?",
      choices: ["1", "2", "3", "4", "5"],
      answer: 2,
      why: "n = 360 / α − 1 = 360 / 90 − 1 = 3. Her aynada birer görüntü ve iki aynada art arda yansımayla oluşan bir görüntü daha vardır."
    },
    {
      q: "Bir tiyatro sahnesi yalnızca sarı ışıkla aydınlatılıyor. Sahnedeki oyuncunun gömleği mavi, pantolonu beyaz, şapkası kırmızıdır. Giysi renklerinin saf olduğu (yalnızca kendi renklerindeki ışığı yansıttığı) kabul edilirse seyirciler bu giysileri sırasıyla hangi renkte görür?",
      choices: ["Mavi, beyaz, kırmızı", "Yeşil, sarı, turuncu", "Siyah, beyaz, siyah", "Mavi, sarı, siyah", "Siyah, sarı, kırmızı"],
      answer: 4,
      why: "Sarı ışık, kırmızı ve yeşil ışıktan oluşur. Mavi gömlek bu ışıkların hiçbirini yansıtmaz, siyah görünür. Beyaz pantolon gelen ışığın tamamını yansıtır, sarı görünür. Kırmızı şapka kırmızı bileşeni yansıtır, kırmızı görünür."
    },
    {
      q: "Havuz kenarında duran bir çocuk, havuzun tabanını gerçekte olduğundan daha yakın, yani havuzu daha sığ görüyor. Bu durumun nedeni aşağıdakilerden hangisidir?",
      choices: ["Işığın su yüzeyinde tam yansımaya uğraması", "Işığın sudan havaya geçerken hızlanıp normalden uzaklaşarak kırılması", "Işığın suda yavaşlarken frekansının azalması", "Su yüzeyinin düzlem ayna gibi davranması", "Işığın suda doğrusal yayılmaması"],
      answer: 1,
      why: "Tabandan gelen ışık sudan havaya geçerken normalden uzaklaşarak kırılır. Göz, ışığı geldiği doğrultuda geriye doğru uzatarak algıladığı için taban daha yukarıda görünür. Tam yansıma olsaydı ışık gözümüze hiç ulaşmazdı."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Işık ve Optik",
      subtitle: "Gölgeden gökkuşağına",
      say: "Merhaba! Işığın nasıl yayıldığını, gölgelerin nasıl oluştuğunu, aynada kendimizi neden gördüğümüzü, havuzun neden sığ göründüğünü ve renklerin nereden geldiğini bu derste birlikte keşfedeceğiz. Hepsinin ardında birkaç basit kural yatıyor."
    },
    {
      type: "formula",
      title: "Aydınlanma şiddeti",
      formula: "E = I / d²",
      note: "Uzaklık 2 kat → aydınlanma 1/4",
      say: "Noktasal bir kaynağın bir yüzeyde oluşturduğu aydınlanma, ışık şiddetinin uzaklığın karesine bölünmesiyle bulunur. Lambayı iki kat uzağa götürürsen aydınlanma dörtte birine iner. Işınlar yüzeye eğik gelirse aydınlanma daha da azalır."
    },
    {
      type: "compare",
      title: "Gölge türleri",
      left: { label: "Noktasal kaynak", items: ["Yalnızca tam gölge", "Keskin sınırlar"] },
      right: { label: "Geniş kaynak", items: ["Tam gölge ve yarı gölge", "Yumuşak geçişli sınırlar"] },
      say: "Işık doğrusal yayıldığı için saydam olmayan cisimlerin arkasında gölge oluşur. Kaynak noktasal ise yalnızca tam gölge görülür. Kaynak genişse tam gölgenin çevresinde, kaynağın bir kısmından ışık alan yarı gölge bölgesi oluşur."
    },
    {
      type: "bullets",
      title: "Düzlem ayna",
      items: ["Gelme açısı = yansıma açısı", "Görüntü sanal, düz, aynı boyda", "Aynaya uzaklıklar eşit", "90° aynada 3 görüntü"],
      say: "Düzlem aynada gelme açısı yansıma açısına eşittir ve açıları normalden ölçeriz. Görüntü sanaldır, düzdür ve cisimle aynı boydadır. Aynaya ne kadar yaklaşırsan görüntün de o kadar yaklaşır ama boyu hiç değişmez."
    },
    {
      type: "compare",
      title: "Kırılma",
      left: { label: "Havadan suya", items: ["Işık yavaşlar", "Normale yaklaşır"] },
      right: { label: "Sudan havaya", items: ["Işık hızlanır", "Normalden uzaklaşır", "Tam yansıma olabilir"] },
      say: "Işık az kırıcı ortamdan çok kırıcı ortama geçerken yavaşlar ve normale yaklaşır. Tersinde hızlanır ve normalden uzaklaşır. Gelme açısı sınır açısını aşarsa ışık hiç çıkamaz ve tamamen yansır. Fiber optik kablolar bu ilkeyle çalışır."
    },
    {
      type: "bullets",
      title: "Işığın renkleri",
      items: ["Ana renkler: kırmızı, yeşil, mavi", "Kırmızı + yeşil = sarı", "Cisim yansıttığı renkte görünür", "Yansıtacak ışık yoksa siyah"],
      say: "Işığın ana renkleri kırmızı, yeşil ve mavidir. Kırmızı ile yeşil ışık birleşince sarı görürüz, üçü birleşince beyaz. Bir cisim yalnızca yansıttığı ışığın renginde görünür. Bu yüzden mavi bir gömlek sarı ışık altında siyah görünür."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["E = I / d²", "Açılar normalle ölçülür", "Kırılmada frekans sabit", "Işıkta kırmızı + yeşil = sarı"],
      say: "Özetleyelim: Aydınlanma uzaklığın karesiyle azalır. Yansımada açıları normalden ölç. Kırılmada hız ve dalga boyu değişir, frekans değişmez. Renk sorularında önce ışığın içinde hangi renklerin olduğunu bul. Şimdi mini teste geç!"
    }
  ]
});
