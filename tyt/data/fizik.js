/* fizik.js — Maarif öğretim programına göre düzenlendi (kaynak: tymm.meb.gov.tr). Ünite = resmî tema/ünite; outcomes = resmî öğrenme çıktıları. */
TYT.unit({"subject":"fizik","id":"fiz-9-u1","order":100,"title":"Fizik Bilimi ve Kariyer Keşfi","grade":9,"maarif":"Fizik 9. sınıf · 1. Ünite: Fizik Bilimi ve Kariyer Keşfi"});
TYT.unit({"subject":"fizik","id":"fiz-9-u2","order":101,"title":"Kuvvet ve Hareket","grade":9,"maarif":"Fizik 9. sınıf · 2. Ünite: Kuvvet ve Hareket"});
TYT.unit({"subject":"fizik","id":"fiz-9-u3","order":102,"title":"Akışkanlar","grade":9,"maarif":"Fizik 9. sınıf · 3. Ünite: Akışkanlar"});
TYT.unit({"subject":"fizik","id":"fiz-9-u4","order":103,"title":"Enerji","grade":9,"maarif":"Fizik 9. sınıf · 4. Ünite: Enerji"});

TYT.topic({
  "unit": "fiz-9-u1",
  "id": "fiz-fizik-bilimine-giris",
  "title": "Fizik Bilimine Giriş: Büyüklükler, Birimler ve Ölçme",
  "minutes": 35,
  "level": 1,
  "freq": 2,
  "summary": "Fiziğin alt alanlarını, temel ve türetilmiş büyüklükleri, SI birimlerini, skaler ve vektörel büyüklükleri ve ölçmedeki hata kaynaklarını öğreneceksin.",
  "goals": [
    "Bir olayı ya da teknolojiyi ilgili fizik alt alanıyla ilişkilendirir.",
    "Büyüklükleri temel–türetilmiş ve skaler–vektörel olarak sınıflandırır.",
    "SI birimleri ve ön ekler arasında dönüşüm yapar.",
    "Ölçme sonuçlarını hata kaynakları ve duyarlılık açısından değerlendirir."
  ],
  "outcomes": [
    {
      "code": "FİZ.9.1.1",
      "text": "Fizik biliminin tanımına yönelik tümevarımsal akıl yürütebilme"
    },
    {
      "code": "FİZ.9.1.2",
      "text": "Fizik biliminin alt dallarını sınıflandırabilme"
    },
    {
      "code": "FİZ.9.1.3",
      "text": "Fizik bilimine katkıda bulunmuş bilim insanlarının deneyimlerini yansıtabilme"
    },
    {
      "code": "FİZ.9.1.4",
      "text": "Bilim ve teknoloji alanında faaliyet gösteren kurum veya kuruluşlarda fizik bilimi ile ilişkili kariyer olanaklarını sorgulayabilme"
    }
  ],
  "sections": [
    {
      "h": "Fizik neyi inceler?",
      "body": "Fizik; madde, enerji ve bunların birbiriyle etkileşimini inceleyen, gözlem ve deneye dayalı bir bilimdir. Konuları geniş olduğu için alt alanlara ayrılır:\n\n- **Mekanik:** hareket, kuvvet ve denge (araç frenleri, köprüler).\n- **Termodinamik:** ısı, sıcaklık ve enerji dönüşümleri (motorlar, buzdolabı).\n- **Elektromanyetizma:** elektrik ve manyetik olaylar (elektrik motoru, pusula).\n- **Optik:** ışık ve görme (gözlük, fiber optik kablo, gökkuşağı).\n- **Atom fiziği:** atomun yapısı ve elektronların enerji düzeyleri.\n- **Nükleer fizik:** çekirdeğin yapısı ve radyoaktivite (nükleer santral, radyoterapi).\n- **Katıhal fiziği:** katıların elektriksel ve manyetik özellikleri (yarı iletkenler, transistör, güneş paneli).\n- **Yüksek enerji ve plazma fiziği:** temel parçacıklar ve plazma hâli (parçacık hızlandırıcılar).\n\nFizik; biyofizik, jeofizik, astrofizik ve tıp fiziği gibi alanlarla diğer bilimlere bağlanır. Mühendislik, tıbbi görüntüleme, meteoroloji, havacılık ve yazılım gibi pek çok meslek fizik bilgisine dayanır."
    },
    {
      "h": "Temel ve türetilmiş büyüklükler",
      "body": "Başka büyüklüklerden türetilmeden tek başına tanımlanan büyüklüklere **temel büyüklük** denir. Uluslararası Birim Sistemi'nde (SI) yedi temel büyüklük vardır:\n\n| Temel büyüklük | SI birimi | Sembol |\n| --- | --- | --- |\n| Uzunluk | metre | m |\n| Kütle | kilogram | kg |\n| Zaman | saniye | s |\n| Elektrik akımı | amper | A |\n| Sıcaklık | kelvin | K |\n| Madde miktarı | mol | mol |\n| Işık şiddeti | kandela | cd |\n\nTemel büyüklüklerden elde edilenlere **türetilmiş büyüklük** denir: hız (m/s), ivme (m/s²), kuvvet (newton, N = kg·m/s²), iş ve enerji (joule, J = N·m), güç (watt, W = J/s), basınç (pascal, Pa = N/m²), özkütle (kg/m³), elektrik yükü (coulomb, C = A·s).\n\n> Dikkat: Kütle temel, ağırlık türetilmiştir (bir kuvvettir). Sıcaklık temel, ısı türetilmiştir (bir enerjidir). Akım temel, yük türetilmiştir.\n\nSık kullanılan ön ekler: kilo (10³), mega (10⁶), santi (10⁻²), mili (10⁻³), mikro (10⁻⁶), nano (10⁻⁹). Hız dönüşümü için kısa yol: km/h cinsinden değeri 3,6'ya bölersen m/s bulursun (72 km/h = 20 m/s)."
    },
    {
      "h": "Skaler ve vektörel büyüklükler",
      "body": "Yalnızca sayı ve birimle tam olarak ifade edilebilen büyüklüklere **skaler** denir: kütle, zaman, sıcaklık, uzunluk, alınan yol, sürat, hacim, özkütle, enerji, iş, güç, basınç.\n\nTanımlanması için büyüklüğün yanında **doğrultu ve yön** de gereken büyüklüklere **vektörel** denir: yer değiştirme, hız, ivme, kuvvet, ağırlık, momentum, elektrik alan, manyetik alan. Vektörler okla gösterilir; okun uzunluğu büyüklüğü, ucu yönü belirtir.\n\nAynı noktaya etki eden iki vektörün bileşkesi:\n\n- Aynı yönlü ise büyüklükler toplanır: 3 N + 4 N = 7 N.\n- Zıt yönlü ise büyükten küçük çıkarılır, bileşke büyüğün yönündedir: 4 N − 3 N = 1 N.\n- Birbirine dik ise Pisagor bağıntısı kullanılır: √(3² + 4²) = 5 N.\n\nİki vektörün bileşkesi her zaman `|F₁ − F₂| ≤ R ≤ F₁ + F₂` aralığındadır. Örneğin 5 N ve 8 N'luk iki kuvvetin bileşkesi 2 N olamaz; en az 3 N, en çok 13 N'dur."
    },
    {
      "h": "Ölçme, duyarlılık ve hata",
      "body": "Ölçme, bir büyüklüğü kendi türünden seçilmiş bir birimle karşılaştırmaktır. Her ölçüm sonucu **sayı ve birimden** oluşur; birimi yazılmamış bir sayı fizikte anlam taşımaz.\n\nHiçbir ölçüm tamamen hatasız değildir. Hata kaynakları:\n\n1. **Ölçen kişi:** Göz hizasının yanlış olması (paralaks), dikkatsiz okuma.\n2. **Ölçme aracı:** Aracın duyarlılığı, ayarının bozuk olması.\n3. **Ortam:** Sıcaklık, nem gibi koşullar (ısınan metal cetvel uzar).\n4. **Yöntem:** Uygun olmayan ölçme tekniği.\n\nBir aracın ölçebildiği en küçük değişime **duyarlılık** denir. Milimetrik cetvelin duyarlılığı 1 mm'dir; kuyumcu terazisi mutfak tartısından daha duyarlıdır. Hatayı azaltmak için ölçüm tekrarlanıp ortalaması alınır ve işe uygun duyarlılıkta araç seçilir.\n\n> Maarif bağlamı: Sorularda bir deney düzeneği ya da ölçüm tablosu verilip hangi değişkenin kontrol edildiği veya hatanın kaynağı sorulabilir. Önce bağımsız, bağımlı ve kontrol değişkenlerini belirle."
    }
  ],
  "keyPoints": [
    "SI'da 7 temel büyüklük vardır: uzunluk, kütle, zaman, elektrik akımı, sıcaklık, madde miktarı, ışık şiddeti.",
    "Kuvvet, enerji, güç, basınç, hız, özkütle ve elektrik yükü türetilmiş büyüklüktür.",
    "Kütle temel ve skaler; ağırlık türetilmiş ve vektöreldir.",
    "Skaler büyüklükte sayı ve birim yeter; vektörelde doğrultu ve yön de gerekir.",
    "İki vektörün bileşkesi |F₁ − F₂| ile F₁ + F₂ arasındadır; dik vektörlerde Pisagor kullanılır.",
    "km/h → m/s için 3,6'ya böl; m/s → km/h için 3,6 ile çarp.",
    "Duyarlılık, bir aracın ölçebildiği en küçük değerdir; her ölçümde hata payı vardır."
  ],
  "pitfalls": [
    "Isıyı temel büyüklük sanmak: temel olan sıcaklıktır, ısı bir enerji türüdür.",
    "Sürat ile hızı karıştırmak: sürat skaler, hız vektöreldir.",
    "Elektrik yükünü temel büyüklük sanmak: SI'da temel olan elektrik akımıdır.",
    "Büyüklükleri 5 N ve 8 N olan iki kuvvetin bileşkesinin her değeri alabileceğini düşünmek; bileşke 3 N ile 13 N arasındadır."
  ],
  "examples": [
    {
      "q": "Kütle, ağırlık, sıcaklık, ısı ve hız büyüklüklerini temel–türetilmiş ve skaler–vektörel olarak sınıflandır.",
      "a": "1. Kütle: temel ve skaler.\n2. Ağırlık: türetilmiş (bir kuvvettir) ve vektörel (yönü yerin merkezine doğrudur).\n3. Sıcaklık: temel ve skaler.\n4. Isı: türetilmiş (bir enerjidir, birimi joule) ve skaler.\n5. Hız: türetilmiş (m/s) ve vektörel.\n\nAklında kalsın: Bir büyüklüğün temel ya da türetilmiş olması ile skaler ya da vektörel olması birbirinden bağımsız iki sınıflandırmadır."
    },
    {
      "q": "Bir otomobil 108 km/h süratle gidiyor. Bu sürat kaç m/s'dir?",
      "a": "1 km = 1000 m ve 1 h = 3600 s olduğundan:\n\n`108 km/h = 108 · 1000 / 3600 m/s = 30 m/s`\n\nKısa yol: 108 ÷ 3,6 = 30 m/s."
    }
  ],
  "quiz": [
    {
      "q": "Aşağıdakilerden hangisi SI'daki temel büyüklüklerden biri değildir?",
      "choices": [
        "Kütle",
        "Sıcaklık",
        "Kuvvet",
        "Işık şiddeti",
        "Madde miktarı"
      ],
      "answer": 2,
      "why": "Kuvvet; kütle, uzunluk ve zamandan türetilir (N = kg·m/s²). Diğer seçeneklerin hepsi SI'daki yedi temel büyüklükten biridir."
    },
    {
      "q": "Bir mühendislik ekibi, akıllı telefon işlemcilerindeki transistörlerin yapıldığı yarı iletken malzemelerin elektriksel özelliklerini geliştirmek için çalışıyor. Bu çalışma en çok fiziğin hangi alt alanıyla ilgilidir?",
      "choices": [
        "Katıhal fiziği",
        "Optik",
        "Mekanik",
        "Nükleer fizik",
        "Termodinamik"
      ],
      "answer": 0,
      "why": "Katıların, özellikle yarı iletkenlerin elektriksel ve manyetik özelliklerini katıhal fiziği inceler. Transistör ve güneş paneli bu alanın uygulamalarıdır."
    },
    {
      "q": "Aşağıdaki büyüklük çiftlerinden hangisinde iki büyüklük de vektöreldir?",
      "choices": [
        "Kütle – ağırlık",
        "Sürat – hız",
        "Enerji – kuvvet",
        "Zaman – yer değiştirme",
        "İvme – kuvvet"
      ],
      "answer": 4,
      "why": "İvme ve kuvvet yönü olan büyüklüklerdir. Diğer çiftlerde kütle, sürat, enerji ve zaman skalerdir."
    },
    {
      "q": "Bir cisme aynı noktadan doğuya doğru 6 N, kuzeye doğru 8 N büyüklüğünde iki kuvvet etki ediyor. Bileşke kuvvetin büyüklüğü kaç N'dur?",
      "choices": [
        "2",
        "10",
        "14",
        "48",
        "7"
      ],
      "answer": 1,
      "why": "Kuvvetler birbirine diktir: R = √(6² + 8²) = √(36 + 64) = √100 = 10 N. 14 N aynı yönlü, 2 N zıt yönlü kuvvetlerin bileşkesi olurdu."
    },
    {
      "q": "Bir öğrenci dereceli silindirdeki suyun hacmini okurken gözünü su yüzeyinin üst seviyesinde tutuyor ve her seferinde gerçek değerden farklı bir sonuç buluyor. Bu hatanın kaynağı ve önlemi için hangisi doğrudur?",
      "choices": [
        "Araçtan kaynaklanır; daha büyük bir silindir kullanılmalıdır.",
        "Ortamdan kaynaklanır; ölçüm soğuk bir ortamda yapılmalıdır.",
        "Hata yoktur; ölçüm her açıdan aynı sonucu verir.",
        "Ölçen kişiden kaynaklanır; göz sıvı yüzeyi hizasında tutulmalıdır.",
        "Yöntemden kaynaklanır; su başka bir kaba aktarılmalıdır."
      ],
      "answer": 3,
      "why": "Gözün yanlış hizada olmasından doğan okuma hatası (paralaks) ölçen kişiden kaynaklanır. Doğru okuma için göz, sıvı yüzeyi hizasında tutulmalıdır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Fizik Bilimine Giriş",
      "subtitle": "Büyüklükler, birimler ve ölçme",
      "say": "Merhaba! Fiziğe ilk adımı atıyoruz. Bu derste fiziğin alt alanlarını, temel ve türetilmiş büyüklükleri, skaler ve vektörel büyüklükleri ve ölçme hatalarını konuşacağız. Bunlar bütün fizik konularının alfabesi gibidir."
    },
    {
      "type": "bullets",
      "title": "Fiziğin alt alanları",
      "items": [
        "Mekanik: hareket ve kuvvet",
        "Termodinamik: ısı ve sıcaklık",
        "Elektromanyetizma: elektrik ve mıknatıs",
        "Optik: ışık ve görme",
        "Nükleer fizik: atom çekirdeği",
        "Katıhal: yarı iletkenler"
      ],
      "say": "Fizik geniş bir bilim olduğu için alt alanlara ayrılır. Hareketi mekanik, ısıyı termodinamik, ışığı optik inceler. Transistörlerdeki yarı iletkenler katıhal fiziğinin, nükleer santraller ise nükleer fiziğin konusudur. Sorularda verilen teknolojiyi doğru alanla eşleştirmen istenir."
    },
    {
      "type": "compare",
      "title": "Temel ve türetilmiş",
      "left": {
        "label": "Temel (7 tane)",
        "items": [
          "Uzunluk – metre",
          "Kütle – kilogram",
          "Zaman – saniye",
          "Akım, sıcaklık, mol, kandela"
        ]
      },
      "right": {
        "label": "Türetilmiş",
        "items": [
          "Kuvvet – newton",
          "Enerji – joule",
          "Güç – watt",
          "Basınç – pascal"
        ]
      },
      "say": "Uluslararası Birim Sisteminde yedi temel büyüklük vardır: uzunluk, kütle, zaman, elektrik akımı, sıcaklık, madde miktarı ve ışık şiddeti. Kuvvet, enerji, güç ve basınç gibi diğer büyüklükler bunlardan türetilir. Dikkat et, sıcaklık temeldir ama ısı türetilmiştir."
    },
    {
      "type": "compare",
      "title": "Skaler mi, vektörel mi?",
      "left": {
        "label": "Skaler",
        "items": [
          "Kütle, zaman, sıcaklık",
          "Sürat, enerji, iş",
          "Basınç, hacim"
        ]
      },
      "right": {
        "label": "Vektörel",
        "items": [
          "Yer değiştirme, hız",
          "İvme, kuvvet",
          "Ağırlık, momentum"
        ]
      },
      "say": "Skaler büyüklükler yalnızca bir sayı ve birimle anlatılır. Vektörel büyüklüklerde ise yön de gerekir. Kütle skalerdir ama ağırlık bir kuvvet olduğu için vektöreldir. Aynı şekilde sürat skaler, hız vektöreldir."
    },
    {
      "type": "example",
      "title": "Dik kuvvetlerin bileşkesi",
      "q": "Doğuya 6 N, kuzeye 8 N. Bileşke kaç N?",
      "a": "R = √(6² + 8²) = √100 = 10 N",
      "say": "Birbirine dik iki kuvveti toplarken Pisagor bağıntısını kullanırız. Altının karesi otuz altı, sekizin karesi altmış dört eder. Toplam yüz, karekökü de on. Bileşke kuvvet on newtondur."
    },
    {
      "type": "bullets",
      "title": "Ölçmede hata kaynakları",
      "items": [
        "Ölçen kişi: göz hizası, dikkat",
        "Araç: duyarlılık, ayar",
        "Ortam: sıcaklık, nem",
        "Yöntem: uygun teknik"
      ],
      "say": "Hiçbir ölçüm tamamen hatasız değildir. Hata; ölçen kişiden, araçtan, ortamdan ya da yöntemden kaynaklanabilir. Hatayı azaltmak için ölçümü birkaç kez tekrarlayıp ortalamasını alırız ve işe uygun duyarlılıkta bir araç seçeriz."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "7 temel büyüklük, gerisi türetilmiş",
        "Kütle temel, ağırlık türetilmiş",
        "Vektörde yön de gerekir",
        "Bileşke: |F₁ − F₂| ≤ R ≤ F₁ + F₂"
      ],
      "say": "Özetleyelim: Yedi temel büyüklüğü ezberle, gerisinin türetildiğini bil. Kütle ile ağırlığı, sıcaklık ile ısıyı karıştırma. Vektörel büyüklüklerde yönü unutma ve iki vektörün bileşkesinin hangi aralıkta olduğunu hatırla. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "fiz-9-u2",
  "id": "fiz-kuvvet-newton",
  "title": "Kuvvet, Newton'un Hareket Yasaları ve Sürtünme",
  "minutes": 55,
  "level": 3,
  "freq": 2,
  "summary": "Kuvvetin ne olduğunu, dengelenmiş ve dengelenmemiş kuvvetleri, Newton'un üç hareket yasasını ve sürtünme kuvvetinin bağlı olduğu etkenleri öğreneceksin.",
  "goals": [
    "Cisme etki eden kuvvetleri belirleyip net kuvveti bulur.",
    "Dengelenmiş ve dengelenmemiş kuvvetlerin hareket üzerindeki etkisini yorumlar.",
    "F = m · a bağıntısıyla ivme, kuvvet ya da kütle hesaplar.",
    "Etki–tepki kuvvet çiftlerini doğru eşleştirir.",
    "Sürtünme kuvvetinin bağlı olduğu ve olmadığı etkenleri ayırt eder."
  ],
  "outcomes": [
    {
      "code": "FİZ.9.2.5",
      "text": "Doğadaki temel kuvvetleri karşılaştırabilme"
    }
  ],
  "basis": "Fizik 9. sınıf 2. ünite 'Temel Kabuller': kuvvet kavramı ve birimi fen bilimlerinden bilinir kabul edilir; FİZ.9.2.5 uygulamasında kuvvetin harekete etkileri hatırlatılarak dört temel kuvvet karşılaştırılır. Net (bileşke) kuvvet, FİZ.9.2.4 vektör toplamının uygulamasıdır.",
  "sections": [
    {
      "h": "Kuvvet ve ağırlık",
      "body": "Kuvvet, bir cismin hareket durumunu (hızını ya da yönünü) veya şeklini değiştirebilen etkidir. Vektörel bir büyüklüktür, birimi newtondur (N) ve dinamometreyle ölçülür. Doğadaki temel kuvvetler kütle çekim, elektromanyetik, güçlü nükleer ve zayıf nükleer kuvvetlerdir.\n\nBir cismin **ağırlığı**, Dünya'nın onu çekme kuvvetidir:\n\n`G = m · g`\n\nTYT'de g genellikle 10 m/s² (10 N/kg) alınır; 3 kg'lık bir cismin ağırlığı 30 N'dur. Kütle her yerde aynıdır, ağırlık ise g'ye bağlıdır: Ay'da g yaklaşık 1,6 m/s² olduğu için aynı cisim Ay'da daha hafiftir."
    },
    {
      "h": "Dengelenmiş ve dengelenmemiş kuvvetler",
      "body": "Bir cisme etki eden tüm kuvvetlerin vektörel toplamına **net (bileşke) kuvvet** denir.\n\n- **Net kuvvet sıfırsa** kuvvetler dengelenmiştir. Cisim duruyorsa durmaya, hareket ediyorsa **sabit hızla** doğrusal gitmeye devam eder.\n- **Net kuvvet sıfır değilse** kuvvetler dengelenmemiştir. Cisim hızlanır, yavaşlar ya da yön değiştirir.\n\n> Dikkat: Sabit hızla giden bir araçta motorun itme kuvveti ile sürtünme ve hava direnci dengededir; net kuvvet sıfırdır. Hareket etmek için net kuvvet gerekmez, hız değiştirmek için gerekir."
    },
    {
      "h": "Birinci yasa: eylemsizlik",
      "body": "Net kuvvetin sıfır olduğu bir cisim hareket durumunu korur. Cisimlerin hareket durumunu koruma eğilimine **eylemsizlik** denir ve eylemsizlik kütle arttıkça artar. Otobüs aniden fren yapınca yolcuların öne savrulması, aniden kalkınca geriye doğru itilmiş gibi olması, halının sopayla dövülerek tozunun çıkarılması ve emniyet kemerinin hayat kurtarması eylemsizlikle açıklanır."
    },
    {
      "h": "İkinci yasa: temel yasa",
      "body": "Bir cisme net kuvvet etki ederse cisim, net kuvvet yönünde ivme kazanır:\n\n`F(net) = m · a`\n\n1 N, 1 kg kütleye 1 m/s² ivme kazandıran kuvvettir. Aynı kuvvet uygulandığında kütlesi büyük olan cismin ivmesi küçük olur.\n\nÖrnek: 4 kg'lık bir kutu 20 N'luk kuvvetle çekiliyor ve kutuya 8 N'luk sürtünme kuvveti etki ediyor. Net kuvvet 20 − 8 = 12 N, ivme 12 / 4 = 3 m/s²'dir."
    },
    {
      "h": "Üçüncü yasa: etki–tepki",
      "body": "Bir cisim diğerine kuvvet uygularsa diğeri de ona **eşit büyüklükte ve zıt yönde** bir kuvvet uygular. Etki ve tepki kuvvetleri **farklı cisimlere** etki ettiği için birbirini dengelemez. Roketin gazı geriye püskürterek ileri gitmesi, yüzücünün suyu geriye itmesi ve tüfeğin geri tepmesi bu yasayla açıklanır.\n\n> ÖSYM tuzağı: Masadaki kitabın ağırlığı ile masanın kitaba uyguladığı tepki kuvveti eşit ve zıttır ama etki–tepki çifti değildir; ikisi de kitaba etki eder. Ağırlığın tepkisi, kitabın Dünya'yı çekme kuvvetidir."
    },
    {
      "h": "Sürtünme kuvveti",
      "body": "Sürtünme kuvveti, birbirine temas eden yüzeyler arasında harekete ya da hareket eğilimine **zıt yönde** oluşur. Kayan bir cisim için:\n\n`f = k · N`\n\nBurada k sürtünme katsayısı, N ise yüzeyin cisme uyguladığı tepki kuvvetidir (yatay düzlemde N = m · g).\n\n- Sürtünme, yüzeylerin cinsine (pürüzlülüğüne) ve cismi yüzeye bastıran kuvvete **bağlıdır**.\n- Temas yüzeyinin alanına ve TYT düzeyinde cismin hızına **bağlı değildir**.\n- Cisim kımıldamıyorsa sürtünme, uygulanan kuvvete eşittir ve belli bir en büyük değere kadar artar (statik sürtünme). Cisim kaymaya başladıktan sonraki kinetik sürtünme genellikle bu en büyük değerden küçüktür.\n\nSürtünme yürümemizi ve fren yapmamızı sağlar; motor parçalarını aşındırdığı için yağlama ile azaltılır."
    }
  ],
  "keyPoints": [
    "Kuvvet vektöreldir, birimi newtondur; ağırlık G = m · g.",
    "Net kuvvet sıfırsa cisim durur ya da sabit hızla gider.",
    "Net kuvvet sıfır değilse cisim ivmelenir: hızlanır, yavaşlar ya da yön değiştirir.",
    "F(net) = m · a; ivme net kuvvetle aynı yöndedir.",
    "Etki–tepki kuvvetleri eşit büyüklükte, zıt yönde ve farklı cisimlere etki eder.",
    "f = k · N; sürtünme yüzey cinsine ve tepki kuvvetine bağlıdır, temas alanına bağlı değildir.",
    "Duran cisimde sürtünme, en büyük değerine ulaşana kadar uygulanan kuvvete eşittir."
  ],
  "pitfalls": [
    "Hareket eden her cisme net kuvvet etki ettiğini sanmak; sabit hızda net kuvvet sıfırdır.",
    "Ağırlık ile masanın tepki kuvvetini etki–tepki çifti saymak.",
    "Duran bir cisme etki eden sürtünmeyi her zaman k · N almak; cisim kaymıyorsa sürtünme uygulanan kuvvete eşittir.",
    "Kütle ile ağırlığı karıştırmak; kütle kg, ağırlık N ile ölçülür.",
    "Sürtünmenin temas yüzeyinin alanı büyüdükçe arttığını düşünmek."
  ],
  "examples": [
    {
      "q": "Kütlesi 8 kg olan bir sandık, yatay ve sürtünmeli bir zeminde yatay 40 N'luk kuvvetle çekiliyor. Sürtünme katsayısı 0,3 ise sandığın ivmesi kaç m/s²'dir? (g = 10 m/s²)",
      "a": "1. Tepki kuvveti: N = m · g = 8 · 10 = 80 N.\n2. Sürtünme kuvveti: f = k · N = 0,3 · 80 = 24 N.\n3. Net kuvvet: 40 − 24 = 16 N.\n4. İvme: `a = F(net) / m = 16 / 8 = 2 m/s²`.\n\nUygulanan kuvvet 24 N'dan küçük olsaydı sandık kaymaz, sürtünme kuvveti uygulanan kuvvete eşit olurdu (en büyük statik sürtünmenin kinetik sürtünmeye eşit olduğu varsayımıyla)."
    },
    {
      "q": "Dünya'da ağırlığı 600 N olan bir astronotun Ay'daki kütlesi ve ağırlığı nedir? (g(Dünya) = 10 m/s², g(Ay) ≈ 1,6 m/s²)",
      "a": "Kütle: m = G / g = 600 / 10 = 60 kg. Kütle madde miktarı olduğu için Ay'da da **60 kg**'dır.\n\nAy'daki ağırlık: `G = m · g = 60 · 1,6 = 96 N`.\n\nAstronot Ay'da daha hafiftir ama kütlesi, dolayısıyla eylemsizliği değişmemiştir."
    }
  ],
  "quiz": [
    {
      "q": "Yatay ve sürtünmeli bir yüzeydeki 5 kg kütleli kutu, yatay 30 N'luk kuvvetle çekiliyor. Kutu ile yüzey arasındaki sürtünme katsayısı 0,2 olduğuna göre kutunun ivmesi kaç m/s²'dir? (g = 10 m/s²)",
      "choices": [
        "4",
        "6",
        "2",
        "5",
        "3"
      ],
      "answer": 0,
      "why": "N = 5 · 10 = 50 N, f = 0,2 · 50 = 10 N. F(net) = 30 − 10 = 20 N, a = 20 / 5 = 4 m/s². 6 m/s², sürtünmeyi hesaba katmayanların bulduğu değerdir."
    },
    {
      "q": "Yatay bir masanın üzerinde duran kitap için aşağıdakilerden hangisi bir etki–tepki kuvvet çiftidir?",
      "choices": [
        "Kitabın ağırlığı ile masanın kitaba uyguladığı tepki kuvveti",
        "Masanın ağırlığı ile yerin masaya uyguladığı kuvvet",
        "Kitabın ağırlığı ile masanın ağırlığı",
        "Masanın kitaba uyguladığı kuvvet ile yerin masaya uyguladığı kuvvet",
        "Kitabın masaya uyguladığı kuvvet ile masanın kitaba uyguladığı kuvvet"
      ],
      "answer": 4,
      "why": "Etki–tepki kuvvetleri iki cisim arasındaki karşılıklı kuvvetlerdir ve farklı cisimlere etki eder: Kitap masayı iter, masa da kitabı iter. Kitabın ağırlığı ile masanın tepki kuvveti ise aynı cisme (kitaba) etki eden dengeleyici kuvvetlerdir."
    },
    {
      "q": "Düz bir yolda sabit hızla ilerleyen otobüste ayakta duran bir yolcu, otobüs aniden fren yapınca öne doğru savruluyor. Bu durum en iyi hangi kavramla açıklanır?",
      "choices": [
        "Etki–tepki",
        "Eylemsizlik",
        "Sürtünmenin yüzey alanına bağlı olması",
        "Kaldırma kuvveti",
        "Kütle çekimi"
      ],
      "answer": 1,
      "why": "Otobüs yavaşlarken yolcunun vücudu eylemsizliği nedeniyle hareketini sürdürmek ister ve öne savrulur. Bu, Newton'un birinci yasasıdır."
    },
    {
      "q": "Bir öğrenci, yatay masa üzerindeki tahta bloğu dinamometreyle yavaşça artan bir kuvvetle çekiyor. Dinamometre 6 N'u gösterene kadar blok hareket etmiyor; 6 N'u aşınca harekete geçiyor ve ardından 4 N'luk kuvvetle sabit hızla çekilebiliyor. Buna göre aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Dinamometre 3 N gösterirken bloğa etki eden sürtünme kuvveti sıfırdır.",
        "Blok sabit hızla giderken bloğa etki eden net kuvvet 4 N'dur.",
        "Kinetik sürtünme kuvveti 6 N'dur.",
        "Blok sabit hızla giderken kinetik sürtünme kuvveti 4 N'dur.",
        "Bloğun üzerine ek kütle konursa sürtünme kuvveti değişmez."
      ],
      "answer": 3,
      "why": "Sabit hızda net kuvvet sıfırdır; çekme kuvveti kinetik sürtünmeye eşittir: 4 N. Blok dururken 3 N'luk kuvvete 3 N'luk statik sürtünme karşılık verir. Ek kütle tepki kuvvetini artırır, sürtünme de artar."
    },
    {
      "q": "Kütleleri 2 kg ve 3 kg olan K ve L blokları, sürtünmesiz yatay düzlemde birbirine değecek şekilde yan yana duruyor. K bloğuna yatay 20 N'luk kuvvet uygulanarak iki blok birlikte itiliyor. K'nin L'ye uyguladığı kuvvet kaç N'dur?",
      "choices": [
        "8",
        "20",
        "12",
        "4",
        "10"
      ],
      "answer": 2,
      "why": "Sistemin ivmesi a = 20 / (2 + 3) = 4 m/s². L'yi hızlandıran tek yatay kuvvet K'nin uyguladığı kuvvettir: F = 3 · 4 = 12 N. 8 N ise K'ye etki eden net kuvvettir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Kuvvet ve Newton Yasaları",
      "subtitle": "Hareketin nedeni",
      "say": "Merhaba! Önceki derste hareketi anlattık, şimdi hareketin nedenine geçiyoruz: kuvvet. Newton'un üç hareket yasasını ve hayatımızın her yerinde olan sürtünme kuvvetini birlikte inceleyeceğiz. Bu konu TYT fizik sorularının en sık başvurduğu temellerden biridir."
    },
    {
      "type": "compare",
      "title": "Net kuvvet ne diyor?",
      "left": {
        "label": "Net kuvvet = 0",
        "items": [
          "Duran cisim durur",
          "Hareketli cisim sabit hızla gider",
          "Kuvvetler dengelenmiş"
        ]
      },
      "right": {
        "label": "Net kuvvet ≠ 0",
        "items": [
          "Hızlanır ya da yavaşlar",
          "Yön değiştirebilir",
          "Kuvvetler dengelenmemiş"
        ]
      },
      "say": "Cisme etki eden kuvvetlerin toplamı sıfırsa kuvvetler dengelenmiştir. Bu durumda cisim ya durur ya da sabit hızla gitmeye devam eder. Toplam sıfır değilse cisim hızlanır, yavaşlar ya da yön değiştirir."
    },
    {
      "type": "bullets",
      "title": "Birinci yasa: eylemsizlik",
      "items": [
        "Cisim hareket durumunu korur",
        "Fren yapınca yolcular öne savrulur",
        "Emniyet kemeri bu yüzden şart",
        "Eylemsizlik kütleyle artar"
      ],
      "say": "Birinci yasaya göre net kuvvet yoksa cisim hareket durumunu korur. Otobüs aniden fren yaptığında vücudun hareketine devam etmek ister ve öne savrulursun. Kütlesi büyük olan cisimlerin eylemsizliği de büyüktür."
    },
    {
      "type": "formula",
      "title": "İkinci yasa",
      "formula": "F(net) = m · a",
      "note": "1 N = 1 kg · m/s²",
      "say": "İkinci yasa, net kuvvetin kütle ile ivmenin çarpımına eşit olduğunu söyler. Aynı kuvveti uyguladığında kütlesi büyük olan cisim daha az ivme kazanır. İvmenin yönü her zaman net kuvvetin yönüyle aynıdır."
    },
    {
      "type": "bullets",
      "title": "Üçüncü yasa: etki–tepki",
      "items": [
        "Eşit büyüklükte, zıt yönde",
        "Farklı cisimlere etki eder",
        "Birbirini dengelemez",
        "Roket, yüzücü, geri tepme"
      ],
      "say": "Üçüncü yasaya göre sen bir cismi itersen o da seni aynı büyüklükte ve zıt yönde iter. Bu iki kuvvet farklı cisimlere etki ettiği için birbirini dengelemez. Roketler gazı geriye iterek ileri gider."
    },
    {
      "type": "example",
      "title": "Sürtünmeli zemin",
      "q": "8 kg sandık 40 N ile çekiliyor, k = 0,3. İvme kaç? (g = 10 m/s²)",
      "a": "N = 80 N, f = 24 N, F(net) = 16 N, a = 2 m/s²",
      "say": "Önce tepki kuvvetini buluruz: sekiz çarpı on, seksen newton. Sürtünme, katsayı ile tepki kuvvetinin çarpımıdır, yani yirmi dört newton. Net kuvvet on altı newton olur. Bunu kütleye bölersek ivme iki metre bölü saniye karedir."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Sabit hız: net kuvvet sıfır",
        "F(net) = m · a",
        "Etki–tepki farklı cisimlere etki eder",
        "Sürtünme temas alanına bağlı değil"
      ],
      "say": "Özetleyelim: Sabit hızla giden cisimde net kuvvet sıfırdır. Net kuvvet kütle çarpı ivmedir. Etki tepki kuvvetleri farklı cisimlere etki eder. Sürtünme yüzeyin cinsine ve tepki kuvvetine bağlıdır, temas alanına bağlı değildir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "fiz-9-u2",
  "id": "fiz-hareket-kavramlari",
  "title": "Doğrusal Hareket ve Hareket Grafikleri",
  "minutes": 55,
  "level": 3,
  "freq": 3,
  "summary": "Konum, yer değiştirme, sürat, hız ve ivme kavramlarını; düzgün ve düzgün hızlanan doğrusal hareketi ve hareket grafiklerinin nasıl okunacağını öğreneceksin.",
  "goals": [
    "Yer değiştirme ile alınan yolu, hız ile sürati ayırt eder.",
    "Düzgün ve düzgün hızlanan doğrusal harekette hız, ivme ve yer değiştirmeyi hesaplar.",
    "Konum–zaman ve hız–zaman grafiklerinde eğim ve alanı yorumlar.",
    "Gerçek hayattaki bir hareketi uygun grafikle modeller."
  ],
  "outcomes": [
    {
      "code": "FİZ.9.2.6",
      "text": "Hareketin temel kavramlarının tanımlarına yönelik tümevarımsal akıl yürütebilme"
    },
    {
      "code": "FİZ.9.2.7",
      "text": "Hareket türlerini sınıflandırabilme"
    }
  ],
  "sections": [
    {
      "h": "Konum, yer değiştirme ve alınan yol",
      "body": "Bir cismin hareketini anlatmak için önce bir **referans noktası** seçilir. Cismin bu noktaya göre yerine **konum** denir; konum vektöreldir.\n\n- **Yer değiştirme:** Son konum ile ilk konum arasındaki farktır: `Δx = x(son) − x(ilk)`. Vektöreldir; yalnızca başlangıç ve bitiş noktalarına bağlıdır.\n- **Alınan yol:** Cismin hareket boyunca izlediği yolun toplam uzunluğudur. Skalerdir ve hiçbir zaman negatif olmaz.\n\nÖrneğin 400 m'lik pistte bir tam tur atan koşucu 400 m yol almıştır ama başladığı yere döndüğü için yer değiştirmesi sıfırdır. Doğrusal yolda yön değiştirmeden giden bir cisimde ise alınan yol ile yer değiştirmenin büyüklüğü eşittir."
    },
    {
      "h": "Sürat, hız ve ivme",
      "body": "`Ortalama sürat = alınan yol / geçen süre` (skaler)\n\n`Ortalama hız = yer değiştirme / geçen süre` (vektörel)\n\nİkisinin de SI birimi m/s'dir. **İvme**, hızın birim zamandaki değişimidir:\n\n`a = Δv / Δt` (birimi m/s²)\n\nİvme ile hız **aynı yönlü** ise cisim hızlanır, **zıt yönlü** ise yavaşlar. Negatif ivme her zaman yavaşlama demek değildir: Negatif yönde giden bir cisme negatif yönde ivme verilirse cisim hızlanır. İvme sıfırsa hız sabittir."
    },
    {
      "h": "Düzgün doğrusal hareket",
      "body": "Hızın büyüklüğü ve yönü sabitse hareket **düzgün doğrusal harekettir**. İvme sıfırdır ve cisim eşit sürelerde eşit yollar alır:\n\n`x = v · t`\n\n- Konum–zaman (x–t) grafiği eğik bir doğrudur; **eğimi hızı** verir. Eğim büyükse cisim hızlıdır.\n- Hız–zaman (v–t) grafiği zaman eksenine paralel bir doğrudur; **altındaki alan yer değiştirmeyi** verir.\n- İvme–zaman (a–t) grafiği sıfır çizgisidir.\n\nÖrnek: 15 m/s sabit hızla giden bir otobüs 1 dakikada 15 · 60 = 900 m yol alır."
    },
    {
      "h": "Düzgün hızlanan doğrusal hareket",
      "body": "İvmenin sabit olduğu harekette hız, eşit sürelerde eşit miktarda değişir. Temel bağıntılar:\n\n- `v = v₀ + a · t`\n- `Δx = v₀ · t + ½ · a · t²`\n- `v² = v₀² + 2 · a · Δx`\n- `Δx = ((v₀ + v) / 2) · t`\n\nBu harekette x–t grafiği parabol biçiminde bir eğridir. v–t grafiği eğik bir doğrudur; **eğimi ivmeyi, alanı yer değiştirmeyi** verir. a–t grafiği yatay bir doğrudur; **alanı hız değişimini** verir.\n\n> ÖSYM ayrıntısı: Durgun hâlden düzgün hızlanan bir cismin ardışık eşit zaman aralıklarında aldığı yollar 1 : 3 : 5 : 7 … oranındadır."
    },
    {
      "h": "Grafik okuma rehberi",
      "body": "| Grafik | Eğim neyi verir? | Alan neyi verir? |\n| --- | --- | --- |\n| Konum–zaman | Hız | Anlamlı değil |\n| Hız–zaman | İvme | Yer değiştirme |\n| İvme–zaman | Anlamlı değil | Hız değişimi |\n\n- Hız–zaman grafiğinde zaman ekseninin **altında** kalan alan, negatif yöndeki yer değiştirmedir. Yer değiştirmede alanlar işaretleriyle toplanır; alınan yolda ise mutlak değerleri toplanır.\n- Hız grafiği zaman eksenini kesiyorsa cisim o anda **yön değiştirir**.\n- Konum–zaman grafiği yatay ise cisim durmaktadır.\n\n> Maarif bağlamı: Sorularda bir trafik kamerası, akıllı saat ya da hareket sensörü verisi tablo veya grafik olarak verilebilir. Önce eksenleri ve birimleri oku, sonra eğimin mi alanın mı istendiğine karar ver."
    }
  ],
  "keyPoints": [
    "Yer değiştirme ve hız vektörel; alınan yol ve sürat skalerdir.",
    "a = Δv / Δt; ivme hızla aynı yönlüyse cisim hızlanır, zıt yönlüyse yavaşlar.",
    "Düzgün doğrusal hareket: v sabit, a = 0, x = v · t.",
    "Düzgün hızlanan hareket: v = v₀ + a·t, Δx = v₀·t + ½·a·t², v² = v₀² + 2·a·Δx.",
    "x–t grafiğinde eğim hızdır.",
    "v–t grafiğinde eğim ivme, alan yer değiştirmedir.",
    "a–t grafiğinde alan hız değişimidir.",
    "Durgun hâlden düzgün hızlanan cisim ardışık eşit sürelerde 1 : 3 : 5 … oranında yol alır."
  ],
  "pitfalls": [
    "x–t grafiğindeki eğriyi cismin izlediği yol sanmak; grafik yörünge değildir.",
    "Negatif ivmeyi her zaman yavaşlama olarak yorumlamak.",
    "v–t grafiğinde eksenin altındaki alanı yer değiştirmede pozitif almak.",
    "İki cismin v–t grafiklerinin kesiştiği anı cisimlerin karşılaştığı an sanmak; o anda yalnızca hızları eşittir.",
    "km/h ile m/s birimlerini dönüştürmeden işlem yapmak."
  ],
  "examples": [
    {
      "q": "72 km/h hızla giden bir otomobilin sürücüsü fren yapıyor ve araç düzgün yavaşlayarak 4 s'de duruyor. Aracın ivmesi ve durana kadar aldığı yol nedir?",
      "a": "Önce birim dönüşümü: 72 km/h = 72 / 3,6 = 20 m/s.\n\nİvme: `a = (0 − 20) / 4 = −5 m/s²`. Eksi işaret, ivmenin hıza zıt yönlü olduğunu, yani yavaşlamayı gösterir.\n\nAlınan yol, hız–zaman grafiğinin altındaki üçgenin alanıdır:\n\n`Δx = (20 · 4) / 2 = 40 m`\n\nAynı sonucu `Δx = ((v₀ + v) / 2) · t = (20 / 2) · 4 = 40 m` ile de bulursun."
    },
    {
      "q": "Doğrusal yolda hareket eden bir cismin hız–zaman grafiği şöyle tarif ediliyor: 0–2 s arasında hız 10 m/s'de sabit; 2–6 s arasında hız düzgün azalarak 0'a iniyor; 6–8 s arasında hız ters yönde düzgün artarak −5 m/s oluyor. Cismin 0–8 s arasındaki yer değiştirmesini ve aldığı yolu bul.",
      "a": "Alanları tek tek hesapla:\n\n- 0–2 s: dikdörtgen, 10 · 2 = 20 m\n- 2–6 s: üçgen, (10 · 4) / 2 = 20 m\n- 6–8 s: eksenin altında üçgen, (5 · 2) / 2 = 5 m (negatif yönde)\n\nYer değiştirme: 20 + 20 − 5 = **35 m**.\n\nAlınan yol: 20 + 20 + 5 = **45 m**.\n\nCisim t = 6 s anında yön değiştirdiği için yol ile yer değiştirme farklı çıktı."
    }
  ],
  "quiz": [
    {
      "q": "Bir koşucu 400 m'lik dairesel bir pistte bir tam turu 80 saniyede tamamlıyor. Koşucunun ortalama sürati ve ortalama hızının büyüklüğü sırasıyla kaç m/s'dir?",
      "choices": [
        "5 ve 5",
        "0 ve 5",
        "5 ve 2,5",
        "5 ve 0",
        "2,5 ve 0"
      ],
      "answer": 3,
      "why": "Ortalama sürat = 400 / 80 = 5 m/s. Koşucu başladığı noktaya döndüğü için yer değiştirmesi sıfırdır; bu yüzden ortalama hızı da sıfırdır."
    },
    {
      "q": "Durgun hâlden harekete geçen bir araç, sabit 2 m/s² ivmeyle 5 saniye boyunca hızlanıyor. Araç bu sürede kaç metre yol alır?",
      "choices": [
        "10",
        "25",
        "50",
        "20",
        "100"
      ],
      "answer": 1,
      "why": "v₀ = 0 olduğundan Δx = ½ · a · t² = ½ · 2 · 5² = 25 m. 10 sayısı aracın 5. saniyenin sonundaki hızıdır (m/s), yol değildir."
    },
    {
      "q": "Doğrusal bir yolda giden bisikletlinin hız–zaman grafiği şöyle tarif ediliyor: t = 0 anında hız 0'dır; 0–4 s arasında hız düzgün artarak 8 m/s'ye ulaşıyor; 4–10 s arasında hız 8 m/s'de sabit kalıyor. Bisikletlinin 0–10 s arasındaki yer değiştirmesi kaç metredir?",
      "choices": [
        "48",
        "80",
        "64",
        "32",
        "16"
      ],
      "answer": 2,
      "why": "Yer değiştirme, v–t grafiğinin altındaki alandır. 0–4 s üçgen: (4 · 8) / 2 = 16 m. 4–10 s dikdörtgen: 6 · 8 = 48 m. Toplam 16 + 48 = 64 m."
    },
    {
      "q": "Doğrusal yolda hareket eden bir aracın konum–zaman grafiği şöyle tarif ediliyor: t = 0 anında x = 0'dan başlayan grafik, t = 5 s anında x = 30 m'ye ulaşan eğik bir doğru parçasıdır; t = 5 s ile t = 8 s arasında ise x = 30 m'de sabit kalan yatay bir doğru parçasıdır. Buna göre aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Araç 0–5 s aralığında 6 m/s sabit hızla gitmiştir.",
        "Araç 0–5 s aralığında düzgün hızlanmıştır.",
        "Araç 5–8 s aralığında 30 m/s hızla gitmiştir.",
        "Araç 5–8 s aralığında yavaşlamıştır.",
        "Aracın 0–8 s aralığındaki yer değiştirmesi 60 m'dir."
      ],
      "answer": 0,
      "why": "x–t grafiğinde eğik doğrunun eğimi sabit hızı verir: 30 / 5 = 6 m/s. 5–8 s aralığında konum değişmediği için araç durmaktadır. Toplam yer değiştirme 30 m'dir."
    },
    {
      "q": "Yol kenarındaki ardışık iki elektrik direğinin arası 50 m'dir. Sabit süratle giden bir otobüsün ön tamponu bir direkten sonraki direğe 2,5 saniyede ulaşıyor. Otobüsün sürati kaç km/h'tir?",
      "choices": [
        "20",
        "36",
        "54",
        "125",
        "72"
      ],
      "answer": 4,
      "why": "v = 50 / 2,5 = 20 m/s. km/h'e çevirmek için 3,6 ile çarp: 20 · 3,6 = 72 km/h. 20 seçeneği birim dönüşümünü unutanların tuzağıdır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Doğrusal Hareket",
      "subtitle": "Hız, ivme ve grafikler",
      "say": "Merhaba! Bu derste cisimlerin düz bir yolda nasıl hareket ettiğini inceleyeceğiz. Yer değiştirme, hız ve ivme kavramlarını oturtup TYT'nin en sevdiği kısma, yani hareket grafiklerini okumaya geçeceğiz."
    },
    {
      "type": "compare",
      "title": "Yol mu, yer değiştirme mi?",
      "left": {
        "label": "Skaler",
        "items": [
          "Alınan yol",
          "Ortalama sürat = yol / süre"
        ]
      },
      "right": {
        "label": "Vektörel",
        "items": [
          "Yer değiştirme",
          "Ortalama hız = yer değiştirme / süre"
        ]
      },
      "say": "Alınan yol, izlediğin yolun toplam uzunluğudur. Yer değiştirme ise yalnızca nereden başlayıp nerede bittiğine bakar. Pistte tam tur atan koşucu dört yüz metre yol alır ama yer değiştirmesi sıfırdır. Bu yüzden ortalama hızı da sıfır olur."
    },
    {
      "type": "formula",
      "title": "İvme",
      "formula": "a = Δv / Δt",
      "note": "Birimi m/s²",
      "say": "İvme, hızın birim zamandaki değişimidir. Hız değişimini geçen süreye böleriz. İvme hızla aynı yöndeyse cisim hızlanır, zıt yöndeyse yavaşlar. Unutma, negatif ivme her zaman yavaşlama anlamına gelmez; yönlere bakmalısın."
    },
    {
      "type": "bullets",
      "title": "Düzgün hızlanan hareket",
      "items": [
        "v = v₀ + a·t",
        "Δx = v₀·t + ½·a·t²",
        "v² = v₀² + 2·a·Δx",
        "Durgundan: yollar 1 : 3 : 5 …"
      ],
      "say": "İvme sabitse üç temel bağıntıyı kullanırız. Son hız, ilk hıza ivme çarpı zamanın eklenmesiyle bulunur. Yer değiştirme için ilk hız çarpı zamana, ivme çarpı zamanın karesinin yarısını ekleriz. Durgun hâlden başlayan cisim ardışık eşit sürelerde bir, üç, beş oranında yol alır."
    },
    {
      "type": "compare",
      "title": "Grafikte eğim ve alan",
      "left": {
        "label": "Eğim",
        "items": [
          "Konum–zaman: hız",
          "Hız–zaman: ivme"
        ]
      },
      "right": {
        "label": "Alan",
        "items": [
          "Hız–zaman: yer değiştirme",
          "İvme–zaman: hız değişimi"
        ]
      },
      "say": "Grafik sorularında önce eksenlere bak. Konum zaman grafiğinde eğim hızı verir. Hız zaman grafiğinde eğim ivmeyi, alan ise yer değiştirmeyi verir. İvme zaman grafiğinde alan, hızdaki değişimdir."
    },
    {
      "type": "example",
      "title": "Fren mesafesi",
      "q": "20 m/s hızla giden araç düzgün yavaşlayıp 4 s'de duruyor. Kaç m yol alır?",
      "a": "Alan = (20 · 4) / 2 = 40 m; a = −5 m/s²",
      "say": "Hız zaman grafiği yirmiden sıfıra inen bir doğrudur. Altındaki üçgenin alanı yirmi çarpı dört bölü iki, yani kırk metredir. İvme ise eksi beş metre bölü saniye karedir; eksi işaret aracın yavaşladığını gösterir."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Yol skaler, yer değiştirme vektörel",
        "a = Δv / Δt",
        "v–t: eğim ivme, alan yer değiştirme",
        "Eksen kesilirse yön değişir"
      ],
      "say": "Özetleyelim: Yolu ve yer değiştirmeyi karıştırma. İvme, hızın değişim hızıdır. Hız zaman grafiğinde eğim ivmeyi, alan yer değiştirmeyi verir. Grafik zaman eksenini kesiyorsa cisim yön değiştirmiştir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "fiz-9-u3",
  "id": "fiz-madde-ve-ozellikleri",
  "title": "Madde ve Özellikleri: Özkütle, Dayanıklılık, Yüzey Gerilimi",
  "minutes": 45,
  "level": 2,
  "freq": 2,
  "summary": "Kütle, hacim ve özkütleyi; dayanıklılığı; adezyon, kohezyon, yüzey gerilimi ve kılcallık olaylarını günlük hayat örnekleriyle öğreneceksin.",
  "goals": [
    "Özkütleyi kütle ve hacim üzerinden hesaplar; kütle–hacim grafiğini yorumlar.",
    "Boyut değişiminin dayanıklılığa etkisini açıklar.",
    "Adezyon ve kohezyonu karşılaştırarak sıvı yüzeyinin biçimini tahmin eder.",
    "Yüzey gerilimi ve kılcallığı günlük hayattaki olaylarla ilişkilendirir."
  ],
  "outcomes": [],
  "basis": "Fizik 9. sınıf 3. ünite (Akışkanlar) 'Temel Kabuller': öğrencinin yoğunluk kavramını, katı ve sıvıların özelliklerini bildiği kabul edilir. Özkütle, durgun sıvı basıncı (FİZ.9.3.2) ve kaldırma kuvveti (FİZ.9.3.5, FİZ.9.3.6) modellerinin ön bilgisidir; TYT'de karışım ve yüzme-batma sorularında sürekli kullanılır.",
  "sections": [
    {
      "h": "Kütle, hacim ve ayırt edici özellikler",
      "body": "**Kütle**, bir cismin madde miktarıdır; eşit kollu terazi ile ölçülür, SI birimi kilogramdır ve bulunduğu yere göre değişmez. **Hacim**, maddenin uzayda kapladığı yerdir; düzgün cisimlerde boyutlardan hesaplanır, düzensiz katılarda dereceli silindirdeki su seviyesinin yükselmesinden ya da taşırma kabından bulunur.\n\nKütle ve hacim madde miktarına bağlı olduğu için **ortak (ayırt edici olmayan)** özelliklerdir. Özkütle, erime ve kaynama noktası, öz ısı ve genleşme katsayısı ise belirli koşullarda saf maddeleri birbirinden ayırır; bunlar **ayırt edici** özelliklerdir."
    },
    {
      "h": "Özkütle",
      "body": "Özkütle, birim hacmin kütlesidir: `d = m / V`. Birimi g/cm³ ya da kg/m³'tür; **1 g/cm³ = 1000 kg/m³**.\n\n- Kütle–hacim (m–V) grafiği orijinden geçen bir doğrudur ve **eğimi özkütleyi** verir. Eğimi büyük olan madde daha yoğundur.\n- Karışımda `d = (m₁ + m₂) / (V₁ + V₂)` olur. Eşit hacim karışımında `d = (d₁ + d₂) / 2`, eşit kütle karışımında `d = 2·d₁·d₂ / (d₁ + d₂)` kullanılır. Karışımın özkütlesi iki özkütle arasındadır.\n- Isınan madde genleşir ve özkütlesi azalır. Su istisnadır: 0 °C ile 4 °C arasında ısıtılınca büzülür; **en büyük özkütle 4 °C'dedir**. Buzun özkütlesi (yaklaşık 0,92 g/cm³) sıvı sudan küçük olduğu için buz suda yüzer."
    },
    {
      "h": "Dayanıklılık",
      "body": "Bir cismin kendi ağırlığı ya da üzerine gelen yük altında bozulmadan kalabilme özelliğine **dayanıklılık** denir. Aynı maddeden yapılmış cisimler için:\n\n`Dayanıklılık ∝ kesit alanı / hacim`\n\nKenarı a olan küpte bu oran a² / a³ = 1 / a'dır. Yani boyutlar k katına çıkınca dayanıklılık **1/k katına düşer**. Silindirde oran πr² / (πr²·h) = 1 / h olduğu için dayanıklılık **yalnızca yüksekliğe** bağlıdır; yarıçap sonucu etkilemez.\n\nKarıncanın kendi ağırlığının kat kat fazlasını taşıyabilmesi, filin bacaklarının ise gövdesine göre çok kalın olması bu yüzdendir. Büyük canlılar ve yüksek yapılar, artan ağırlığı taşıyabilmek için orantısız biçimde kalın desteklere ihtiyaç duyar."
    },
    {
      "h": "Adezyon, kohezyon ve yüzey gerilimi",
      "body": "Aynı cins moleküller arasındaki çekim kuvvetine **kohezyon**, farklı cins moleküller arasındakine **adezyon** denir.\n\n- Su–cam: adezyon > kohezyon. Su camı ıslatır, cam kaptaki yüzeyi **içbükey** olur.\n- Cıva–cam: kohezyon > adezyon. Cıva camı ıslatmaz, yüzeyi **dışbükey** olur.\n\nSıvının yüzeyindeki moleküller yalnızca yanlardan ve alttan çekildiği için yüzey gergin bir zar gibi davranır; buna **yüzey gerilimi** denir. Su damlalarının küreye yakın olması, bazı böceklerin su üstünde yürüyebilmesi ve dikkatle bırakılan çelik ataçın suyun yüzeyinde kalması bundandır. Sıcaklık arttıkça ve suya sabun ya da deterjan eklendikçe yüzey gerilimi **azalır**; bu yüzden sıcak ve sabunlu su kiri daha iyi temizler."
    },
    {
      "h": "Kılcallık",
      "body": "Çok ince borularda (kılcal borularda) sıvının yükselmesi ya da alçalmasına **kılcallık** denir. Adezyonun kohezyondan büyük olduğu sıvılar (cam boruda su) kılcal boruda yükselir; kohezyonun büyük olduğu sıvılar (cam boruda cıva) alçalır. Boru inceldikçe yükselme ya da alçalma miktarı **artar**.\n\nGünlük hayattan örnekler: kâğıt havlunun suyu emmesi, gaz lambası fitilinde yakıtın yükselmesi, kesme şekerin dibinden ıslanması, toprakta suyun yükselmesi ve binaların temelinden duvarlara nem çıkması. Bitkilerde suyun taşınmasına da kılcallık katkı sağlar.\n\n> TYT'de nasıl sorulur? Genellikle bir gözlem verilir (yüzey biçimi, yükselme ya da alçalma) ve adezyon–kohezyon karşılaştırması istenir. Önce sıvının kabı ıslatıp ıslatmadığına bak."
    }
  ],
  "keyPoints": [
    "Kütle ve hacim ortak özelliktir; özkütle, erime–kaynama noktası ve öz ısı ayırt edicidir.",
    "d = m / V; m–V grafiğinin eğimi özkütledir; 1 g/cm³ = 1000 kg/m³.",
    "Suyun özkütlesi 4 °C'de en büyüktür; buz suda yüzer.",
    "Dayanıklılık ∝ kesit alanı / hacim; boyutlar k katına çıkarsa dayanıklılık 1/k katına iner.",
    "Silindirin dayanıklılığı yalnızca yüksekliğine bağlıdır.",
    "Adezyon > kohezyon: içbükey yüzey, kılcal boruda yükselme (su–cam).",
    "Kohezyon > adezyon: dışbükey yüzey, kılcal boruda alçalma (cıva–cam).",
    "Sıcaklık artışı ve deterjan yüzey gerilimini azaltır; boru inceldikçe kılcallık etkisi artar."
  ],
  "pitfalls": [
    "Silindirde dayanıklılığın yarıçapa da bağlı olduğunu sanmak; yalnızca yükseklik etkiler.",
    "Ataçın suda kalmasını kaldırma kuvvetiyle açıklamak; asıl neden yüzey gerilimidir.",
    "Kütleyi ayırt edici özellik saymak; madde miktarına bağlı olan özellik ayırt edici değildir.",
    "Kılcal boru genişledikçe sıvının daha çok yükseleceğini düşünmek."
  ],
  "examples": [
    {
      "q": "Aynı maddeden yapılmış, kenar uzunlukları 1 cm ve 4 cm olan iki küpün dayanıklılıklarını karşılaştır.",
      "a": "Küpte dayanıklılık, kesit alanı / hacim = a² / a³ = 1 / a ile orantılıdır.\n\n- Küçük küp: 1 / 1 = 1\n- Büyük küp: 1 / 4\n\nKüçük küpün dayanıklılığı büyük küpünkünün **4 katıdır**. Boyut 4 katına çıkınca dayanıklılık 1/4'üne düşer."
    },
    {
      "q": "Bir kütle–hacim grafiğinde X maddesinin doğrusu (10 cm³; 30 g) noktasından, Y maddesinin doğrusu (20 cm³; 20 g) noktasından geçiyor. X ve Y'den eşit hacimler karıştırılırsa karışımın özkütlesi kaç g/cm³ olur?",
      "a": "Doğruların eğimleri özkütleyi verir:\n\n- d(X) = 30 / 10 = 3 g/cm³\n- d(Y) = 20 / 20 = 1 g/cm³\n\nEşit hacim karışımında aritmetik ortalama alınır: `d = (3 + 1) / 2 = 2 g/cm³`."
    }
  ],
  "quiz": [
    {
      "q": "Kütlesi 54 g olan bir alüminyum parçası, içinde 50 cm³ su bulunan dereceli silindire bırakıldığında su seviyesi 70 cm³'e yükseliyor. Alüminyumun özkütlesi kaç g/cm³'tür?",
      "choices": [
        "2,0",
        "2,7",
        "1,08",
        "0,77",
        "3,5"
      ],
      "answer": 1,
      "why": "Su seviyesindeki artış cismin hacmidir: 70 − 50 = 20 cm³. d = 54 / 20 = 2,7 g/cm³. 54 / 50 ya da 54 / 70 işlemleri yanlış hacmi kullanır."
    },
    {
      "q": "Aynı maddeden yapılmış, kenar uzunlukları 2 cm ve 6 cm olan iki küpten küçük olanın dayanıklılığının büyük olanınkine oranı kaçtır?",
      "choices": [
        "1/3",
        "1/9",
        "1/27",
        "3",
        "9"
      ],
      "answer": 3,
      "why": "Küpte dayanıklılık 1 / a ile orantılıdır: küçük küp için 1/2, büyük küp için 1/6. Oran (1/2) / (1/6) = 3."
    },
    {
      "q": "Cam bir kılcal boruya su konulduğunda su yükseliyor ve yüzeyi içbükey oluyor; cıva konulduğunda ise cıva alçalıyor ve yüzeyi dışbükey oluyor. Bu gözlemler için aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Suda adezyon kohezyondan büyük, cıvada kohezyon adezyondan büyüktür.",
        "Her iki sıvıda da adezyon kohezyondan büyüktür.",
        "Suda kohezyon adezyondan büyük, cıvada adezyon kohezyondan büyüktür.",
        "Her iki sıvıda da kohezyon adezyondan büyüktür.",
        "Bu olayların adezyon ve kohezyonla ilgisi yoktur; yalnızca özkütleye bağlıdır."
      ],
      "answer": 0,
      "why": "Su camı ıslatır (adezyon > kohezyon), bu yüzden yükselir ve yüzeyi içbükey olur. Cıva camı ıslatmaz (kohezyon > adezyon), alçalır ve yüzeyi dışbükey olur."
    },
    {
      "q": "Bir öğrenci, su dolu bir kabın yüzeyine dikkatlice bıraktığı çelik ataçın su yüzeyinde kaldığını görüyor. Suya birkaç damla sıvı deterjan eklediğinde ataç batıyor. Bu deneyle ilgili aşağıdaki yargılardan hangisi doğrudur?",
      "choices": [
        "Ataç, özkütlesi sudan küçük olduğu için yüzeyde kalmıştır.",
        "Deterjan suyun özkütlesini artırmıştır.",
        "Deterjan kılcallığı artırarak ataçı aşağı çekmiştir.",
        "Deterjan sudaki adezyonu tamamen ortadan kaldırmıştır.",
        "Ataç yüzey gerilimi sayesinde yüzeyde kalmış, deterjan yüzey gerilimini azaltınca batmıştır."
      ],
      "answer": 4,
      "why": "Çeliğin özkütlesi sudan çok büyüktür; ataçı yüzeyde tutan yüzey gerilimidir. Deterjan yüzey gerilimini azalttığı için ataç batar."
    },
    {
      "q": "Aynı maddeden yapılmış X, Y ve Z silindirlerinin yarıçap ve yükseklikleri sırasıyla (r, 3h), (2r, h) ve (3r, 2h)'dir. Silindirlerin dayanıklılıkları arasındaki ilişki hangisidir?",
      "choices": [
        "X > Y > Z",
        "Z > Y > X",
        "Y > Z > X",
        "X = Y = Z",
        "Y > X > Z"
      ],
      "answer": 2,
      "why": "Silindirde dayanıklılık πr² / (πr²·h) = 1 / h ile orantılıdır; yarıçap etkilemez. X: 1/(3h), Y: 1/h, Z: 1/(2h). Buna göre Y > Z > X."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Madde ve Özellikleri",
      "subtitle": "Özkütleden kılcallığa",
      "say": "Merhaba! Bu derste maddenin özelliklerini konuşacağız: kütle, hacim, özkütle, dayanıklılık ve sıvıların ilginç davranışları olan yüzey gerilimi ile kılcallık. Hepsi günlük hayatta her an karşına çıkan olaylar."
    },
    {
      "type": "formula",
      "title": "Özkütle",
      "formula": "d = m / V",
      "note": "m–V grafiğinde eğim = özkütle",
      "say": "Özkütle, kütlenin hacme bölünmesiyle bulunur ve saf maddeler için ayırt edicidir. Kütle hacim grafiğinde doğrunun eğimi özkütleyi verir. Su ise istisnadır; en yoğun hâline dört santigrat derecede ulaşır, bu yüzden buz suda yüzer."
    },
    {
      "type": "formula",
      "title": "Dayanıklılık",
      "formula": "Dayanıklılık ∝ kesit alanı / hacim",
      "note": "Küpte 1/a, silindirde 1/h",
      "say": "Dayanıklılık, kesit alanının hacme oranıyla orantılıdır. Bir küpün boyutlarını iki katına çıkarırsan dayanıklılığı yarıya iner. Silindirde ise yalnızca yükseklik önemlidir, yarıçap sonucu değiştirmez. Filin kalın bacakları bu yüzden vardır."
    },
    {
      "type": "compare",
      "title": "Adezyon ve kohezyon",
      "left": {
        "label": "Su – cam",
        "items": [
          "Adezyon > kohezyon",
          "Yüzey içbükey",
          "Kılcal boruda yükselir"
        ]
      },
      "right": {
        "label": "Cıva – cam",
        "items": [
          "Kohezyon > adezyon",
          "Yüzey dışbükey",
          "Kılcal boruda alçalır"
        ]
      },
      "say": "Aynı cins moleküllerin birbirini çekmesine kohezyon, farklı cins moleküllerin çekmesine adezyon denir. Su camı ıslatır, yüzeyi içbükey olur ve ince boruda yükselir. Cıva ise camı ıslatmaz, yüzeyi tümsek olur ve ince boruda alçalır."
    },
    {
      "type": "bullets",
      "title": "Yüzey gerilimi",
      "items": [
        "Yüzey gergin bir zar gibi davranır",
        "Damlalar küreye yakın olur",
        "Ataç ve bazı böcekler suda kalır",
        "Sıcaklık ve deterjan azaltır"
      ],
      "say": "Sıvının yüzeyindeki moleküller içe doğru çekildiği için yüzey gergin bir zar gibi davranır. Ataçın suyun üstünde kalması kaldırma kuvvetiyle değil, yüzey gerilimiyle açıklanır. Suya deterjan eklersen ya da suyu ısıtırsan yüzey gerilimi azalır."
    },
    {
      "type": "bullets",
      "title": "Kılcallık örnekleri",
      "items": [
        "Kâğıt havlunun suyu emmesi",
        "Gaz lambası fitili",
        "Kesme şekerin ıslanması",
        "Duvarlarda yükselen nem"
      ],
      "say": "Çok ince borularda sıvının yükselmesine ya da alçalmasına kılcallık denir. Boru inceldikçe bu etki artar. Kâğıt havlunun suyu emmesi, fitilde yakıtın yükselmesi ve duvarlarda nemin yukarı çıkması kılcallığa örnektir."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "d = m / V, eğim = özkütle",
        "Boyut büyür, dayanıklılık azalır",
        "Adezyon büyükse içbükey ve yükselme",
        "Deterjan yüzey gerilimini azaltır"
      ],
      "say": "Özetleyelim: Özkütle ayırt edicidir ve grafikte eğimle bulunur. Boyut büyüdükçe dayanıklılık azalır. Adezyon büyükse sıvı kabı ıslatır ve ince boruda yükselir. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "fiz-9-u3",
  "id": "fiz-basinc",
  "title": "Basınç: Katı, Sıvı ve Gaz Basıncı",
  "minutes": 55,
  "level": 2,
  "freq": 3,
  "summary": "Katı basıncını, durgun sıvı basıncını, açık hava ve kapalı kaptaki gaz basıncını ve Pascal ilkesiyle çalışan hidrolik sistemleri öğreneceksin.",
  "goals": [
    "Katıların yüzeye uyguladığı basıncı ve kuvveti hesaplar.",
    "Sıvı basıncının derinliğe ve özkütleye bağlı olduğunu, kabın şeklinden bağımsız olduğunu yorumlar.",
    "Açık hava basıncının yükseklikle değişimini günlük olaylarla ilişkilendirir.",
    "Pascal ilkesini hidrolik sistemlerde kuvvet hesabına uygular."
  ],
  "outcomes": [
    {
      "code": "FİZ.9.3.1",
      "text": "Basınca yönelik bilimsel çıkarımlarda bulunabilme"
    },
    {
      "code": "FİZ.9.3.2",
      "text": "Durgun sıvılarda basınca yönelik bilimsel çıkarımlarda bulunabilme"
    },
    {
      "code": "FİZ.9.3.3",
      "text": "Sıvılarda basıncın kullanıldığı günlük hayat örneklerine ilişkin sorgulama yapabilme"
    },
    {
      "code": "FİZ.9.3.4",
      "text": "Açık hava basıncına ilişkin çıkarım yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Basınç ve katı basıncı",
      "body": "Birim yüzeye dik olarak etki eden kuvvete **basınç** denir:\n\n`P = F / A`\n\nBirimi pascaldır (1 Pa = 1 N/m²); basınç skaler bir büyüklüktür. Katılar, ağırlıklarından kaynaklanan kuvveti **yalnızca kuvvet doğrultusunda** iletir.\n\nAynı tuğlayı farklı yüzeyleri üzerine koyarsan zemine uyguladığı kuvvet (ağırlığı) değişmez ama basınç değişir: Alan küçüldükçe basınç büyür. Kar ayakkabıları ve paletli araçlar alanı büyüterek basıncı azaltır; bıçak, iğne ve raptiye alanı küçülterek basıncı artırır.\n\n> ÖSYM ayrıntısı: Dik prizma ya da silindir biçimli türdeş bir katının zemine yaptığı basınç `P = h · d · g` olur; taban alanına bağlı değildir."
    },
    {
      "h": "Durgun sıvı basıncı",
      "body": "Sıvılar, ağırlıklarından dolayı bulundukları kabın tabanına ve yan yüzeylerine basınç uygular. Sıvı yüzeyinden h derinlikteki bir noktada:\n\n`P = h · d · g`\n\nSıvı basıncı yalnızca **derinliğe, sıvının özkütlesine ve g'ye** bağlıdır; kabın şekline, taban alanına ve sıvının toplam miktarına bağlı değildir. Aynı sıvıda aynı derinlikteki noktaların basıncı eşittir; bu yüzden **bileşik kaplarda** sıvı her kolda aynı seviyede durur.\n\nÖrnek: Su altında 10 m derinlikte suyun oluşturduğu basınç `10 · 1000 · 10 = 100.000 Pa`'dır; bu, yaklaşık bir atmosferlik açık hava basıncına eşittir. Barajların tabana doğru kalınlaştırılmasının nedeni derinlikle artan basınçtır.\n\nSıvının kap tabanına uyguladığı kuvvet `F = P · A`'dır. Silindirik kapta bu kuvvet sıvının ağırlığına eşittir; tabanı geniş, ağzı dar kapta ağırlıktan büyük; tabanı dar, ağzı geniş kapta ağırlıktan küçüktür."
    },
    {
      "h": "Açık hava basıncı",
      "body": "Atmosferdeki hava, ağırlığı nedeniyle yeryüzündeki her şeye basınç uygular. Torricelli, cıva dolu bir boruyu cıva çanağına ters çevirdiğinde deniz seviyesinde borudaki cıvanın 76 cm yükseklikte kaldığını gördü. Bu yüzden deniz seviyesindeki açık hava basıncı **76 cmHg** (yaklaşık 10⁵ Pa, yani 1 atm) kabul edilir. Borunun kesit alanı ya da eğikliği, cıvanın düşey yüksekliğini değiştirmez.\n\nAçık hava basıncı barometreyle ölçülür ve **yükseldikçe azalır**. Bu yüzden dağda su 100 °C'nin altında kaynar ve uçak yükselirken kulaklar tıkanır. Pipetle içecek içerken ağız içindeki basıncı azaltırız; açık hava basıncı sıvıyı yukarı iter. Vantuzun yüzeye yapışması da açık hava basıncı sayesindedir."
    },
    {
      "h": "Kapalı kaptaki gaz basıncı",
      "body": "Gaz tanecikleri kabın çeperlerine çarparak **her yöne** basınç uygular. Kapalı kaptaki gazın basıncı manometreyle ölçülür. Sıcaklık sabitken gazın hacmi azaltılırsa basıncı artar (`P · V = sabit`); kaba gaz eklenirse ya da gaz ısıtılırsa basınç yine artar. Ucu kapatılmış şırınganın pistonunu itmekte zorlanmamız ve yazın araç lastiklerindeki basıncın artması bu yüzdendir."
    },
    {
      "h": "Pascal ilkesi",
      "body": "Kapalı bir kaptaki sıvıya dışarıdan uygulanan basınç, sıvının her noktasına ve kabın çeperlerine **aynen iletilir**. Hidrolik sistemler bu ilkeyle çalışır:\n\n`F₁ / A₁ = F₂ / A₂`\n\nKüçük pistona uygulanan küçük kuvvet, büyük pistonda alanlar oranında büyür. Örneğin alanları 10 cm² ve 500 cm² olan pistonlarda küçük pistona 200 N uygulanırsa büyük pistonda 10.000 N elde edilir. Kuvvetten kazanılır ama **yoldan kaybedilir**: Küçük piston 50 cm inerse büyük piston yalnızca 1 cm yükselir; iş korunur. Hidrolik fren, kriko, berber koltuğu ve iş makineleri bu ilkeye örnektir."
    }
  ],
  "keyPoints": [
    "P = F / A; birimi pascal (N/m²); basınç skalerdir.",
    "Katılar kuvveti yalnızca kuvvet doğrultusunda iletir.",
    "Sıvı basıncı P = h · d · g; kabın şekline ve sıvı miktarına bağlı değildir.",
    "Aynı sıvıda aynı derinlikteki noktaların basıncı eşittir (bileşik kaplar).",
    "Deniz seviyesinde açık hava basıncı 76 cmHg ≈ 10⁵ Pa'dır; yükseldikçe azalır.",
    "Açık hava basıncı azalınca suyun kaynama noktası düşer.",
    "Sabit sıcaklıkta gazın hacmi azalırsa basıncı artar (P · V = sabit).",
    "Pascal ilkesi: F₁ / A₁ = F₂ / A₂; kuvvetten kazanılır, yoldan kaybedilir."
  ],
  "pitfalls": [
    "Tuğla farklı yüzeyi üzerine konunca zemine uygulanan kuvvetin de değiştiğini sanmak; değişen yalnızca basınçtır.",
    "Sıvı basıncını kabın şekline ya da sıvının toplam ağırlığına bağlamak.",
    "Derinliği kabın tabanından ölçmek; h her zaman sıvı yüzeyinden ölçülür.",
    "Torricelli deneyinde borunun eğilmesiyle ya da kalınlaşmasıyla cıvanın düşey yüksekliğinin değiştiğini düşünmek.",
    "Hidrolik sistemde enerjinin de kazanıldığını sanmak; iş korunur."
  ],
  "examples": [
    {
      "q": "Boyutları 5 cm × 10 cm × 20 cm ve ağırlığı 40 N olan bir tuğla, yatay zemine farklı yüzeyleri üzerine konuyor. Tuğlanın zemine yapabileceği en büyük ve en küçük basınç kaç Pa'dır?",
      "a": "Yüzey alanları: 5 · 10 = 50 cm² = 0,005 m²; 5 · 20 = 100 cm² = 0,01 m²; 10 · 20 = 200 cm² = 0,02 m².\n\n- En büyük basınç en küçük yüzeyde: `P = 40 / 0,005 = 8000 Pa`\n- En küçük basınç en büyük yüzeyde: `P = 40 / 0,02 = 2000 Pa`\n\nHer durumda zemine uygulanan kuvvet 40 N'dur; yalnızca basınç değişmiştir."
    },
    {
      "q": "Bir dalgıç deniz yüzeyinden 20 m derine iniyor. Dalgıcın bulunduğu noktada suyun oluşturduğu basınç kaç Pa'dır? Açık hava basıncı 10⁵ Pa ise toplam basınç yaklaşık kaç atmosferdir? (Deniz suyunun özkütlesini 1000 kg/m³ al, g = 10 m/s²)",
      "a": "Suyun basıncı: `P = h · d · g = 20 · 1000 · 10 = 200.000 Pa = 2 · 10⁵ Pa`.\n\nToplam basınçta açık hava basıncı da eklenir: 2 · 10⁵ + 1 · 10⁵ = 3 · 10⁵ Pa, yani yaklaşık **3 atmosfer**. Her 10 m derinlik yaklaşık 1 atmosfer ekler."
    }
  ],
  "quiz": [
    {
      "q": "Ağırlığı 600 N olan bir öğrenci, her birinin yere temas alanı 0,03 m² olan iki ayağının üzerinde dik duruyor. Öğrencinin yere uyguladığı basınç kaç Pa'dır?",
      "choices": [
        "20.000",
        "18",
        "10.000",
        "36",
        "5000"
      ],
      "answer": 2,
      "why": "Toplam temas alanı 2 · 0,03 = 0,06 m². P = 600 / 0,06 = 10.000 Pa. Tek ayağın alanını kullananlar 20.000 Pa bulur."
    },
    {
      "q": "Su dolu bir yüzme havuzunda su yüzeyinden 3 m derinlikteki bir noktada suyun oluşturduğu basınç kaç Pa'dır? (d(su) = 1000 kg/m³, g = 10 m/s²)",
      "choices": [
        "3000",
        "300",
        "300.000",
        "3",
        "30.000"
      ],
      "answer": 4,
      "why": "P = h · d · g = 3 · 1000 · 10 = 30.000 Pa. Havuzun genişliği ya da içindeki toplam su miktarı sonucu etkilemez."
    },
    {
      "q": "Bir dağcı, deniz seviyesinden yaklaşık 3000 m yükseklikteki kampta su kaynattığında suyun 100 °C'nin altında kaynadığını görüyor. Bunun nedeni aşağıdakilerden hangisidir?",
      "choices": [
        "Yükseldikçe açık hava basıncının azalması",
        "Yükseklerde suyun özkütlesinin artması",
        "Yükseklerde suyun öz ısısının azalması",
        "Yükseldikçe yer çekimi ivmesinin belirgin biçimde artması",
        "Yükseklerde havanın sıcaklığının artması"
      ],
      "answer": 0,
      "why": "Kaynama noktası dış basınca bağlıdır. Yükseldikçe açık hava basıncı azalır, bu yüzden su daha düşük sıcaklıkta kaynar. Düdüklü tencerede ise basınç artırılarak kaynama noktası yükseltilir."
    },
    {
      "q": "Bir oto servisindeki hidrolik kaldıracın küçük pistonunun kesit alanı 20 cm², büyük pistonunun kesit alanı 1000 cm²'dir. Büyük piston üzerindeki 12.000 N ağırlığındaki otomobili dengede tutmak için küçük pistona kaç N kuvvet uygulanmalıdır? (Piston ağırlıkları ve sürtünmeler önemsizdir.)",
      "choices": [
        "600",
        "120",
        "60",
        "240",
        "2400"
      ],
      "answer": 3,
      "why": "Pascal ilkesine göre F₁ / A₁ = F₂ / A₂ ⇒ F₁ = 12.000 · 20 / 1000 = 240 N. Büyük pistonun alanı küçüğün 50 katı olduğu için kuvvet de 50 kat büyür."
    },
    {
      "q": "Taban alanları eşit, şekilleri farklı K, L ve M kapları aynı sıvıyla aynı h yüksekliğine kadar dolduruluyor. K silindir biçimlidir; L'nin tabanı geniş, ağzı dardır; M'nin tabanı dar, ağzı geniştir. Sıvıların kap tabanlarına yaptığı basınçlar P(K), P(L) ve P(M) arasındaki ilişki hangisidir?",
      "choices": [
        "P(L) > P(K) > P(M)",
        "P(K) = P(L) = P(M)",
        "P(M) > P(K) > P(L)",
        "P(K) > P(L) = P(M)",
        "P(L) = P(M) > P(K)"
      ],
      "answer": 1,
      "why": "Sıvı basıncı P = h · d · g'dir; h ve d üç kapta da aynı olduğundan basınçlar eşittir. Kaplardaki sıvı miktarları farklıdır (en çok M'de, en az L'de) ama basınç sıvı miktarına bağlı değildir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Basınç",
      "subtitle": "Katı, sıvı ve gaz",
      "say": "Merhaba! Neden kar ayakkabıları geniştir, neden barajların tabanı kalındır, neden dağda su daha düşük sıcaklıkta kaynar? Bu derste katı, sıvı ve gaz basıncını ve hidrolik sistemlerin sırrı olan Pascal ilkesini öğreneceğiz."
    },
    {
      "type": "formula",
      "title": "Basınç",
      "formula": "P = F / A",
      "note": "1 Pa = 1 N/m²",
      "say": "Basınç, yüzeye dik etki eden kuvvetin yüzey alanına bölünmesiyle bulunur. Aynı kuvvet küçük bir alana uygulanırsa basınç büyür. Bıçağın keskin tarafı bu yüzden kolay keser, kar ayakkabısı ise geniş tabanıyla karda batmayı önler."
    },
    {
      "type": "formula",
      "title": "Sıvı basıncı",
      "formula": "P = h · d · g",
      "note": "Kabın şekline bağlı değil",
      "say": "Durgun sıvının bir noktadaki basıncı; derinlik, sıvının özkütlesi ve yer çekimi ivmesinin çarpımıdır. Kabın şekli ya da içindeki sıvının toplam miktarı basıncı değiştirmez. Derinlik her zaman sıvının yüzeyinden ölçülür."
    },
    {
      "type": "bullets",
      "title": "Açık hava basıncı",
      "items": [
        "Deniz seviyesinde 76 cmHg",
        "Yaklaşık 100.000 Pa",
        "Yükseldikçe azalır",
        "Dağda su daha düşük sıcaklıkta kaynar"
      ],
      "say": "Torricelli deneyinde deniz seviyesinde cıva yetmiş altı santimetre yükselir. Bu da yaklaşık yüz bin pascal eder. Yükseklere çıktıkça üstümüzdeki hava azalır, basınç düşer ve suyun kaynama noktası da düşer."
    },
    {
      "type": "formula",
      "title": "Pascal ilkesi",
      "formula": "F₁ / A₁ = F₂ / A₂",
      "note": "Kuvvetten kazanç, yoldan kayıp",
      "say": "Kapalı kaptaki sıvıya uygulanan basınç her yere aynen iletilir. Küçük pistona uyguladığın küçük kuvvet, büyük pistonda alanlar oranında büyür. Ama bedava enerji yoktur; kuvvetten kazandığını yoldan kaybedersin."
    },
    {
      "type": "example",
      "title": "Hidrolik kaldıraç",
      "q": "Piston alanları 20 cm² ve 1000 cm². 12.000 N'luk otomobil için kaç N gerekir?",
      "a": "F₁ = 12.000 · 20 / 1000 = 240 N",
      "say": "Büyük pistonun alanı küçüğün elli katı. O hâlde otomobilin ağırlığını elliye böleriz. On iki bin bölü elli, iki yüz kırk newton eder. Yani küçük bir kuvvetle koca bir otomobili kaldırabiliriz."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "P = F / A",
        "Sıvıda P = h · d · g",
        "Açık hava basıncı yükseklikle azalır",
        "Hidrolikte F₁ / A₁ = F₂ / A₂"
      ],
      "say": "Özetleyelim: Basınç kuvvetin alana oranıdır. Sıvı basıncı derinlik ve özkütleye bağlıdır, kabın şekline bağlı değildir. Açık hava basıncı yükseldikçe azalır. Pascal ilkesi hidrolik sistemlerin temelidir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "fiz-9-u3",
  "id": "fiz-kaldirma-kuvveti",
  "title": "Kaldırma Kuvveti ve Bernoulli İlkesi",
  "minutes": 50,
  "level": 3,
  "freq": 3,
  "summary": "Arşimet ilkesini; yüzme, askıda kalma ve batma koşullarını; dinamometreyle kaldırma kuvveti ölçmeyi ve akışkanın hızı ile basıncı arasındaki Bernoulli ilişkisini öğreneceksin.",
  "goals": [
    "Kaldırma kuvvetini batan hacim ve sıvının özkütlesiyle hesaplar.",
    "Cismin ve sıvının özkütlelerini karşılaştırarak yüzme, askıda kalma ve batma durumlarını tahmin eder.",
    "Dinamometre ölçümlerinden kaldırma kuvvetini ve cismin özkütlesini bulur.",
    "Akışkanın hızı ile basıncı arasındaki ilişkiyi günlük olaylarla açıklar."
  ],
  "outcomes": [
    {
      "code": "FİZ.9.3.5",
      "text": "Kaldırma kuvvetini etkileyen değişkenleri belirlemeye yönelik deney yapabilme"
    },
    {
      "code": "FİZ.9.3.6",
      "text": "Kaldırma kuvveti ile sıvılardaki basınca neden olan kuvvet arasındaki ilişkiye yönelik çıkarım yapabilme"
    },
    {
      "code": "FİZ.9.3.7",
      "text": "Akışkanın geçtiği borunun kesit alanı ile akışkanın sürati ve boru çeperlerine yaptığı basınç arasındaki ilişkiye yönelik tümevarımsal akıl yürütebilme"
    }
  ],
  "sections": [
    {
      "h": "Kaldırma kuvveti ve Arşimet ilkesi",
      "body": "Sıvı içindeki bir cismin alt yüzeyi üst yüzeyinden daha derinde olduğu için alttan etki eden basınç kuvveti daha büyüktür. Bu fark, cisme yukarı doğru etki eden bir kuvvet oluşturur: **kaldırma kuvveti**.\n\nArşimet ilkesine göre kaldırma kuvveti, cismin **yerini değiştirdiği (taşırdığı) sıvının ağırlığına** eşittir:\n\n`F(k) = V(batan) · d(sıvı) · g`\n\nKaldırma kuvveti yalnızca batan hacme, sıvının özkütlesine ve g'ye bağlıdır. Cismin kendi özkütlesine, şekline ya da tamamen batmışken bulunduğu derinliğe bağlı değildir. Gazlar da kaldırma kuvveti uygular; helyum balonları ve sıcak hava balonları bu yüzden yükselir."
    },
    {
      "h": "Yüzme, askıda kalma ve batma",
      "body": "| Durum | Özkütle karşılaştırması | Kuvvetler |\n| --- | --- | --- |\n| Yüzme | d(cisim) < d(sıvı) | F(k) = G; cismin bir kısmı dışarıda |\n| Askıda kalma | d(cisim) = d(sıvı) | F(k) = G; tamamen batmış, tabana değmez |\n| Batma | d(cisim) > d(sıvı) | F(k) < G; cisim tabana oturur |\n\nYüzen cisimde batan hacmin toplam hacme oranı, özkütlelerin oranına eşittir:\n\n`V(batan) / V = d(cisim) / d(sıvı)`\n\nÖrneğin özkütlesi 0,9 g/cm³ kabul edilen buzun suda hacminin %90'ı batar; buz dağlarının büyük kısmının su altında kalması bu yüzdendir. Batan cisimde ise kabın tabanının cisme uyguladığı tepki kuvveti `N = G − F(k)` olur."
    },
    {
      "h": "Dinamometreyle ölçüm",
      "body": "Dinamometreye asılı bir cisim sıvıya daldırıldığında dinamometrenin gösterdiği değer azalır. Bu değere **görünür ağırlık** denir:\n\n`Görünür ağırlık = G − F(k)`\n\nÖrnek: Havada 60 N, suya tamamen batmışken 40 N gösteren bir cisme etki eden kaldırma kuvveti 20 N'dur. Buradan cismin hacmi `V = 20 / (1000 · 10) = 0,002 m³` bulunur. Cismin özkütlesi için kısa yol: `d(cisim) / d(sıvı) = G / F(k) = 60 / 20 = 3`, yani d(cisim) = 3 g/cm³."
    },
    {
      "h": "Günlük hayatta kaldırma kuvveti",
      "body": "- Çelik gemi, içindeki büyük hava hacmi nedeniyle **ortalama özkütlesi** sudan küçük olduğu için yüzer.\n- Yüzen bir tekne tatlı sudan tuzlu denize geçince kaldırma kuvveti değişmez (yine ağırlığına eşittir); ama deniz suyu daha yoğun olduğu için tekne **daha az batar**.\n- Denizaltılar tanklarına su alarak batar, suyu basınçlı havayla boşaltarak yükselir.\n- Balıklar yüzme keselerindeki gaz miktarını değiştirerek derinliklerini ayarlar.\n- Can yeleği, kişinin ortalama özkütlesini düşürerek yüzmesini sağlar."
    },
    {
      "h": "Bernoulli ilkesine giriş",
      "body": "Akan bir akışkanda (sıvı ya da gaz) **hızın arttığı yerde basınç azalır**. Ayrıca sıkıştırılamayan bir akışkan daralan bir borudan geçerken hızlanır; hortumun ucu kısılınca suyun daha hızlı fışkırması bundandır.\n\nGünlük hayattan örnekler:\n\n- Fırtınada çatının üstünde hava hızla akar ve basınç düşer; içerideki daha büyük basınç çatıyı yukarı iter.\n- Uçak kanadının üst yüzeyinden geçen hava daha hızlı olduğu için kanadın üstündeki basınç azalır ve kanada yukarı yönlü bir kuvvet etki eder.\n- İki kâğıt arasına üflenince kâğıtlar birbirine yaklaşır.\n- Hızlı tren geçerken perondaki güvenlik çizgisinin gerisinde durulur; trenle insan arasındaki hızlı hava akımı basıncı düşürür ve insanı trene doğru itebilir.\n- Rüzgârlı havada şemsiye ters döner.\n\n> TYT'de nasıl sorulur? Bir olay anlatılır ve hangi bölgede hızın büyük, basıncın küçük olduğu sorulur. Akışkanın daha hızlı aktığı tarafı bul; cisim o tarafa doğru itilir."
    }
  ],
  "keyPoints": [
    "F(k) = V(batan) · d(sıvı) · g; kaldırma kuvveti taşan sıvının ağırlığına eşittir.",
    "Kaldırma kuvveti cismin özkütlesine ve tamamen batmışken derinliğe bağlı değildir.",
    "Yüzen ve askıda kalan cisimde F(k) = G; batan cisimde F(k) < G.",
    "Yüzen cisimde V(batan) / V = d(cisim) / d(sıvı).",
    "Görünür ağırlık = G − F(k); tamamen batmış cisimde d(cisim) / d(sıvı) = G / F(k).",
    "Gazlar da kaldırma kuvveti uygular (balonlar).",
    "Bernoulli: Akışkanın hızının arttığı yerde basınç azalır."
  ],
  "pitfalls": [
    "Ağır cisme daha büyük kaldırma kuvveti etki ettiğini sanmak; belirleyici olan batan hacim ve sıvının özkütlesidir.",
    "Tuzlu suya geçen teknenin kaldırma kuvvetinin arttığını düşünmek; kaldırma kuvveti ağırlığa eşit kalır, batan hacim azalır.",
    "Tamamen batmış bir cisim derine indikçe kaldırma kuvvetinin arttığını sanmak.",
    "Bernoulli sorularında hızlı akan bölgede basıncın arttığını düşünmek."
  ],
  "examples": [
    {
      "q": "Özkütlesi 0,8 g/cm³ olan 500 cm³'lük tahta bir blok suya bırakılıyor. Blok yüzer mi, batar mı? Bloğa etki eden kaldırma kuvveti ve bloğun batan hacmi nedir? (d(su) = 1 g/cm³, g = 10 m/s²)",
      "a": "0,8 < 1 olduğu için blok **yüzer**.\n\nYüzen cisimde F(k) = G'dir: m = 0,8 · 500 = 400 g = 0,4 kg ⇒ `G = 0,4 · 10 = 4 N`, yani F(k) = 4 N.\n\nBatan hacim: `V(batan) / V = 0,8 / 1` ⇒ V(batan) = 0,8 · 500 = 400 cm³. Bloğun 100 cm³'ü su yüzeyinin üstünde kalır."
    },
    {
      "q": "Bir taş dinamometreye asılıyken havada 30 N, suya tamamen batırıldığında 18 N gösteriyor. Taşın hacmini ve özkütlesini bul. (d(su) = 1000 kg/m³, g = 10 m/s²)",
      "a": "Kaldırma kuvveti: 30 − 18 = 12 N.\n\nHacim: `V = F(k) / (d · g) = 12 / (1000 · 10) = 0,0012 m³ = 1200 cm³`.\n\nKütle: 30 / 10 = 3 kg = 3000 g. Özkütle: `d = 3000 / 1200 = 2,5 g/cm³`.\n\nKısa yol: d(taş) / d(su) = G / F(k) = 30 / 12 = 2,5."
    }
  ],
  "quiz": [
    {
      "q": "Hacmi 500 cm³ olan bir cisim suya tamamen batırılıyor. Cisme etki eden kaldırma kuvveti kaç N'dur? (d(su) = 1 g/cm³, g = 10 m/s²)",
      "choices": [
        "50",
        "0,5",
        "500",
        "5",
        "0,05"
      ],
      "answer": 3,
      "why": "Cisim 500 cm³ su taşırır. Taşan suyun kütlesi 500 g = 0,5 kg, ağırlığı 0,5 · 10 = 5 N'dur. Kaldırma kuvveti taşan sıvının ağırlığına eşittir."
    },
    {
      "q": "Özkütlesi 0,6 g/cm³ olan tahta bir blok suda yüzüyor. Bloğun hacminin yüzde kaçı su yüzeyinin altındadır? (d(su) = 1 g/cm³)",
      "choices": [
        "40",
        "100",
        "60",
        "6",
        "0"
      ],
      "answer": 2,
      "why": "Yüzen cisimde V(batan) / V = d(cisim) / d(sıvı) = 0,6 / 1 = 0,6; yani hacmin %60'ı batmıştır. %40 ise su yüzeyinin üstünde kalan kısımdır."
    },
    {
      "q": "Tatlı su gölünde yüzen bir tekne, yükü değişmeden tuzlu deniz suyuna geçiyor. Bu geçişte tekneye etki eden kaldırma kuvveti ve teknenin batan hacmi için ne söylenebilir?",
      "choices": [
        "Kaldırma kuvveti artar, batan hacim artar.",
        "Kaldırma kuvveti artar, batan hacim değişmez.",
        "Kaldırma kuvveti azalır, batan hacim artar.",
        "Kaldırma kuvveti değişmez, batan hacim artar.",
        "Kaldırma kuvveti değişmez, batan hacim azalır."
      ],
      "answer": 4,
      "why": "Tekne her iki ortamda da yüzdüğü için kaldırma kuvveti ağırlığına eşittir ve değişmez. Deniz suyunun özkütlesi daha büyük olduğundan aynı kaldırma kuvveti için daha az hacmin batması yeterlidir."
    },
    {
      "q": "Fırtınalı bir günde bazı evlerin çatılarının yukarı doğru kalkarak uçtuğu görülüyor. Bu olayı en iyi açıklayan ifade hangisidir?",
      "choices": [
        "Çatının üstünde hava hızlı aktığı için basınç azalır; içerideki daha büyük basınç çatıyı yukarı iter.",
        "Rüzgâr, çatıya etki eden kaldırma kuvvetini sıfırlar.",
        "Çatının üstündeki hava basıncı, içerideki basınçtan büyük olur.",
        "Pascal ilkesine göre rüzgârın basıncı çatıya aynen iletilir.",
        "Rüzgâr havanın özkütlesini artırarak çatıyı yukarı iter."
      ],
      "answer": 0,
      "why": "Bernoulli ilkesine göre hızın arttığı yerde basınç azalır. Çatının üstünde hızlı akan havanın basıncı içerideki durgun havanın basıncından küçük olur; basınç farkı çatıyı yukarı iter."
    },
    {
      "q": "Bir cisim dinamometreye asıldığında havada 40 N, suya tamamen batırıldığında 30 N gösteriyor. Cismin özkütlesi kaç g/cm³'tür? (d(su) = 1 g/cm³, g = 10 m/s²)",
      "choices": [
        "1",
        "4",
        "3",
        "0,25",
        "1,33"
      ],
      "answer": 1,
      "why": "F(k) = 40 − 30 = 10 N. Tamamen batmış cisimde d(cisim) / d(su) = G / F(k) = 40 / 10 = 4; yani d = 4 g/cm³. 1,33 değeri havadaki ağırlığı görünür ağırlığa bölenlerin bulduğu sonuçtur."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Kaldırma Kuvveti",
      "subtitle": "Arşimet'ten Bernoulli'ye",
      "say": "Merhaba! Koca çelik gemiler nasıl yüzer, buz dağının neden çoğu su altındadır, fırtınada çatılar neden uçar? Bu derste kaldırma kuvvetini, Arşimet ilkesini ve akışkanların hızıyla basıncı arasındaki ilişkiyi öğreneceğiz."
    },
    {
      "type": "formula",
      "title": "Arşimet ilkesi",
      "formula": "F(k) = V(batan) · d(sıvı) · g",
      "note": "Taşan sıvının ağırlığına eşit",
      "say": "Kaldırma kuvveti, cismin yerini değiştirdiği sıvının ağırlığına eşittir. Batan hacim, sıvının özkütlesi ve yer çekimi ivmesinin çarpımıyla bulunur. Cismin kendi özkütlesi ya da tamamen battıktan sonraki derinliği kaldırma kuvvetini değiştirmez."
    },
    {
      "type": "bullets",
      "title": "Yüzme, askıda kalma, batma",
      "items": [
        "Yüzme: cisim sıvıdan az yoğun",
        "Askıda: özkütleler eşit",
        "Batma: cisim sıvıdan yoğun",
        "Yüzen cisimde F(k) = G"
      ],
      "say": "Cismin özkütlesi sıvınınkinden küçükse cisim yüzer, eşitse sıvının içinde askıda kalır, büyükse batar. Yüzen ve askıda kalan cisimlerde kaldırma kuvveti ağırlığa eşittir. Batan cisimde ise kaldırma kuvveti ağırlıktan küçüktür."
    },
    {
      "type": "example",
      "title": "Buz dağı",
      "q": "Özkütlesi 0,9 g/cm³ olan buzun suda yüzde kaçı batar?",
      "a": "V(batan) / V = 0,9 / 1 → %90",
      "say": "Yüzen cisimde batan hacmin toplam hacme oranı, özkütlelerin oranına eşittir. Sıfır virgül dokuzu bire bölersek sıfır virgül dokuz buluruz. Yani buzun yüzde doksanı su altındadır."
    },
    {
      "type": "bullets",
      "title": "Dinamometreyle ölçüm",
      "items": [
        "Görünür ağırlık = G − F(k)",
        "Fark kaldırma kuvvetini verir",
        "d(cisim) / d(sıvı) = G / F(k)"
      ],
      "say": "Cismi dinamometreye asıp suya daldırdığında okunan değer azalır. Havadaki ve sudaki değerlerin farkı kaldırma kuvvetidir. Havadaki ağırlığı bu farka bölersen cismin özkütlesinin suyunkine oranını bulursun."
    },
    {
      "type": "bullets",
      "title": "Bernoulli ilkesi",
      "items": [
        "Hız artar, basınç azalır",
        "Fırtınada çatıların uçması",
        "Uçak kanadına etki eden kuvvet",
        "Kâğıtlar arasına üflemek"
      ],
      "say": "Akışkanın hızlandığı yerde basınç düşer. Fırtınada çatının üstündeki hızlı hava basıncı azaltır ve içerideki hava çatıyı yukarı iter. İki kâğıdın arasına üflersen kâğıtlar ayrılmaz, aksine birbirine yaklaşır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "F(k) = taşan sıvının ağırlığı",
        "Özkütleleri karşılaştır",
        "Tuzlu suda tekne daha az batar",
        "Hızlı akışta düşük basınç"
      ],
      "say": "Özetleyelim: Kaldırma kuvveti taşan sıvının ağırlığına eşittir. Yüzme ya da batmayı özkütleler belirler. Yüzen tekne tuzlu suda daha az batar ama kaldırma kuvveti değişmez. Akışkan hızlandıkça basınç azalır. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "fiz-9-u4",
  "id": "fiz-isi-sicaklik",
  "title": "Isı, Sıcaklık ve İç Enerji",
  "minutes": 60,
  "level": 3,
  "freq": 3,
  "summary": "Isı, sıcaklık ve iç enerji farkını; Q = m · c · ΔT ile ısı alışverişini, hâl değişimini, ısıl dengeyi, enerjinin iletim yollarını ve genleşmeyi öğreneceksin.",
  "goals": [
    "Isı, sıcaklık ve iç enerji kavramlarını ayırt eder.",
    "Q = m · c · ΔT ve Q = m · L bağıntılarıyla ısı hesapları yapar.",
    "Sıcaklık–zaman grafiklerinde hâl değişimi bölgelerini yorumlar.",
    "Isıl denge sıcaklığını hesaplar; ısı aktarım yollarını örneklerle açıklar.",
    "Genleşmenin günlük hayattaki sonuçlarını ve alınan önlemleri değerlendirir."
  ],
  "outcomes": [
    {
      "code": "FİZ.9.4.1",
      "text": "İç enerjinin ısı ve sıcaklık ile arasındaki ilişki hakkında tümevarımsal akıl yürütebilme"
    },
    {
      "code": "FİZ.9.4.2",
      "text": "Isı, öz ısı, ısı sığası ve sıcaklık farkı arasındaki matematiksel modele ilişkin tümevarımsal akıl yürütebilme"
    },
    {
      "code": "FİZ.9.4.3",
      "text": "Hâl değiştirme sıcaklığında bulunan saf bir maddenin hâl değiştirmesi için alınan veya verilen ısı miktarının bağlı olduğu değişkenler hakkında bilimsel çıkarım yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Isı, sıcaklık ve iç enerji",
      "body": "Maddeyi oluşturan tanecikler sürekli hareket eder. Taneciklerin kinetik ve potansiyel enerjilerinin toplamına **iç enerji** denir; iç enerji madde miktarına bağlıdır.\n\n**Sıcaklık**, taneciklerin ortalama kinetik enerjisinin bir göstergesidir; termometreyle ölçülür ve madde miktarına bağlı değildir. **Isı** ise sıcaklık farkı nedeniyle sıcak maddeden soğuk maddeye aktarılan enerjidir; birimi joule ya da kaloridir (1 cal ≈ 4,18 J). Bir madde ısı içermez, iç enerjiye sahiptir; ısıdan yalnızca enerji aktarılırken söz edilir.\n\nBir kova ılık suyun iç enerjisi, bir bardak kaynar suyunkinden büyük olabilir; ama sıcaklığı küçüktür.\n\nSıcaklık ölçekleri arasında dönüşüm: `C / 100 = (F − 32) / 180 = (K − 273) / 100`. Örneğin 25 °C = 298 K = 77 °F."
    },
    {
      "h": "Isı alışverişi: Q = m · c · ΔT",
      "body": "Bir maddenin sıcaklığını değiştirmek için gereken ısı:\n\n`Q = m · c · ΔT`\n\n**Öz ısı (c)**, 1 g maddenin sıcaklığını 1 °C artırmak için gereken ısıdır ve ayırt edici bir özelliktir. Suyun öz ısısı 1 cal/g·°C, buzunki 0,5 cal/g·°C'dir. `m · c` çarpımına **ısı sığası** denir; madde miktarına bağlı olduğu için ayırt edici değildir.\n\nÖz ısısı büyük olan madde geç ısınır, geç soğur. Suyun öz ısısı karanın öz ısısından büyük olduğu için deniz kenarındaki yerleşimlerde gece ile gündüz arasındaki sıcaklık farkı azdır."
    },
    {
      "h": "Hâl değişimi",
      "body": "Erime–donma, buharlaşma–yoğuşma ve süblimleşme–kırağılaşma hâl değişimleridir. Saf bir madde hâl değiştirirken **sıcaklığı sabit kalır**; alınan ısı tanecikler arasındaki bağları zayıflatır, yani iç enerjiyi (taneciklerin potansiyel enerjisini) artırır. Donma ve yoğuşmada ise madde aynı miktarda ısıyı çevreye verir ve iç enerjisi azalır:\n\n`Q = m · L` (L: hâl değişim ısısı)\n\nSu için erime ısısı 80 cal/g, buharlaşma ısısı 540 cal/g'dır. Sıcaklık–zaman grafiğinde eğik bölgeler sıcaklık değişimini, **yatay bölgeler hâl değişimini** gösterir.\n\n- Dış basınç artınca kaynama noktası yükselir (düdüklü tencere); yükseklere çıkınca basınç azaldığı için düşer.\n- Suya tuz gibi bir madde karışınca donma noktası düşer, kaynama noktası yükselir; kışın yollara bu yüzden tuz serpilir.\n- Buharlaşma her sıcaklıkta ve yalnızca yüzeyde olur; buharlaşan sıvı çevreden ısı alır. Terlemenin serinletmesi bundandır."
    },
    {
      "h": "Isıl denge",
      "body": "Sıcaklıkları farklı maddeler temas ettiğinde sıcak olan ısı verir, soğuk olan ısı alır; sıcaklıklar eşitlenince **ısıl denge** kurulur. Isıca yalıtılmış bir sistemde:\n\n`Alınan ısı = Verilen ısı`\n\nDenge sıcaklığı her zaman iki ilk sıcaklığın arasındadır ve ısı sığası büyük olan maddenin ilk sıcaklığına daha yakındır. Örnek: 20 °C'deki 200 g su ile 80 °C'deki 100 g su karıştırılırsa `T = (200 · 20 + 100 · 80) / 300 = 40 °C` olur."
    },
    {
      "h": "Enerjinin iletim yolları",
      "body": "- **İletim:** Tanecikler arası çarpışmalarla, özellikle katılarda gerçekleşir. Metaller iyi; tahta, plastik ve hava kötü iletkendir. Çaydaki metal kaşığın sapının ısınması iletimdir.\n- **Konveksiyon (taşıma):** Akışkanlarda ısınan kısmın yükselip soğuk kısmın alçalmasıyla olur. Kalorifer peteğinin odayı ısıtması ve meltem rüzgârları buna örnektir.\n- **Işıma:** Elektromanyetik dalgalarla, maddesel ortam olmadan da gerçekleşir. Güneş'in enerjisi Dünya'ya böyle ulaşır; koyu renkli yüzeyler ışımayı daha çok soğurur.\n\nTermosun çift cidarı arasındaki boşluk iletim ve konveksiyonu, parlak iç yüzeyi ise ışımayla aktarımı azaltır. Binalarda mantolama ve çift cam da ısı kaybını azaltır."
    },
    {
      "h": "Genleşme",
      "body": "Isınan maddelerin hacmi genellikle artar. Katılarda boyca uzama `ΔL = L₀ · λ · ΔT` ile bulunur (λ: genleşme katsayısı). Katı ve sıvıların genleşme katsayısı ayırt edicidir; aynı basınçta gazların genleşmesi ise maddenin cinsine bağlı değildir.\n\nKöprülerdeki genleşme derzleri, raylar arasında bırakılan boşluklar, yazın daha sarkık görünen elektrik telleri ve termostatlardaki bimetal şeritler genleşmeyle ilgilidir. Sıkışmış metal kavanoz kapağı sıcak suya tutulunca camdan daha çok genleştiği için kolay açılır."
    }
  ],
  "keyPoints": [
    "Sıcaklık ortalama kinetik enerjinin göstergesidir; iç enerji madde miktarına bağlıdır.",
    "Isı, sıcaklık farkı nedeniyle aktarılan enerjidir; maddede depolanmaz.",
    "Q = m · c · ΔT; öz ısı ayırt edicidir, ısı sığası (m · c) ayırt edici değildir.",
    "Hâl değişiminde sıcaklık sabit kalır: Q = m · L (su için erime 80, buharlaşma 540 cal/g).",
    "Isıl dengede alınan ısı verilen ısıya eşittir; denge sıcaklığı iki sıcaklık arasındadır.",
    "İletim katılarda, konveksiyon akışkanlarda olur; ışıma boşlukta da gerçekleşir.",
    "Dış basınç artarsa kaynama noktası yükselir; yabancı madde donma noktasını düşürür.",
    "ΔL = L₀ · λ · ΔT; köprü derzleri ve ray boşlukları genleşmeye karşı alınan önlemlerdir."
  ],
  "pitfalls": [
    "Isı ile sıcaklığı aynı şey sanmak; ısı aktarılan enerjidir, sıcaklık ise ortalama kinetik enerjinin göstergesidir.",
    "Hâl değişimi sırasında sıcaklık değişmediği için iç enerjinin de değişmediğini düşünmek.",
    "Isıl dengede denge sıcaklığını her zaman aritmetik ortalama sanmak; bu yalnızca ısı sığaları eşitse geçerlidir.",
    "Buharlaşma ile kaynamayı karıştırmak; buharlaşma her sıcaklıkta ve yüzeyde olur.",
    "Işımanın maddesel ortam gerektirdiğini düşünmek."
  ],
  "examples": [
    {
      "q": "−10 °C'deki 100 g buzu tamamen 20 °C'de su hâline getirmek için kaç kalori ısı gerekir? (c(buz) = 0,5 cal/g·°C, c(su) = 1 cal/g·°C, L(erime) = 80 cal/g)",
      "a": "Üç aşamada düşün:\n\n1. Buzun −10 °C'den 0 °C'ye ısınması: `Q₁ = 100 · 0,5 · 10 = 500 cal`\n2. 0 °C'de erime: `Q₂ = 100 · 80 = 8000 cal`\n3. Suyun 0 °C'den 20 °C'ye ısınması: `Q₃ = 100 · 1 · 20 = 2000 cal`\n\nToplam: 500 + 8000 + 2000 = **10.500 cal**. En büyük pay erimeye gider; hâl değişimi çok enerji ister."
    },
    {
      "q": "Isıca yalıtılmış bir kapta 60 °C'deki 100 g su ile 20 °C'deki 300 g su karıştırılıyor. Denge sıcaklığı kaç °C olur?",
      "a": "Verilen ısı = alınan ısı:\n\n`100 · 1 · (60 − T) = 300 · 1 · (T − 20)`\n\n`6000 − 100T = 300T − 6000` ⇒ `400T = 12.000` ⇒ `T = 30 °C`\n\nKütlesi büyük olan soğuk suyun sıcaklığına (20 °C) daha yakın bir sonuç çıktı."
    }
  ],
  "quiz": [
    {
      "q": "Kütlesi 200 g olan suyun sıcaklığını 20 °C'den 70 °C'ye çıkarmak için kaç kalori ısı gerekir? (c(su) = 1 cal/g·°C)",
      "choices": [
        "14.000",
        "10.000",
        "4000",
        "1000",
        "250"
      ],
      "answer": 1,
      "why": "Q = m · c · ΔT = 200 · 1 · (70 − 20) = 10.000 cal. 14.000, son sıcaklığı ΔT yerine kullananların bulduğu değerdir."
    },
    {
      "q": "Öz ısıları c ve 2c olan, birbiriyle tepkimeye girmeyen X ve Y sıvılarından eşit kütleler alınıyor. 70 °C'deki X ile 10 °C'deki Y ısıca yalıtılmış bir kapta karıştırılırsa denge sıcaklığı kaç °C olur?",
      "choices": [
        "30",
        "40",
        "35",
        "20",
        "50"
      ],
      "answer": 0,
      "why": "Verilen ısı = alınan ısı: m · c · (70 − T) = m · 2c · (T − 10) ⇒ 70 − T = 2T − 20 ⇒ T = 30 °C. 40 °C, öz ısıları eşit sanıp ortalama alanların bulduğu değerdir; sonuç ısı sığası büyük olan Y'nin sıcaklığına daha yakındır."
    },
    {
      "q": "Aynı kütleli bir alüminyum kaşık ile bir tahta kaşık, sıcak çorbaya aynı anda bırakılıyor. Kısa süre sonra alüminyum kaşığın sapının çok daha sıcak olduğu hissediliyor. Bu gözlemi en iyi açıklayan ifade hangisidir?",
      "choices": [
        "Alüminyumun öz ısısı tahtanınkinden büyüktür.",
        "Tahta kaşık ışıma yoluyla daha çok ısı kaybeder.",
        "Alüminyum kaşık konveksiyon yoluyla ısınır.",
        "Alüminyum, ısıyı iletim yoluyla tahtadan çok daha hızlı iletir.",
        "Tahta kaşığın iç enerjisi hiç değişmez."
      ],
      "answer": 3,
      "why": "Katılarda ısı iletimle aktarılır; metaller iyi, tahta kötü iletkendir. Bu yüzden ısı alüminyum kaşığın sapına çok daha çabuk ulaşır. Konveksiyon katılarda olmaz; tahta kaşığın iç enerjisi de yavaş da olsa artar."
    },
    {
      "q": "Başlangıçta −20 °C'de bulunan bir miktar buz, sabit güçlü bir ısıtıcıyla ısıtılıyor. Sıcaklık–zaman grafiği şöyle elde ediliyor: 0–2. dakikalar arasında sıcaklık −20 °C'den 0 °C'ye düzgün artıyor; 2–18. dakikalar arasında 0 °C'de sabit kalıyor; 18–38. dakikalar arasında 0 °C'den 100 °C'ye düzgün artıyor. Isı kaybı olmadığına göre aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "2–18. dakikalar arasında maddenin iç enerjisi değişmez.",
        "2–18. dakikalar arasında sıcaklık sabit olduğu için madde ısı almaz.",
        "Suyun öz ısısı buzun öz ısısının 2 katıdır.",
        "18–38. dakikalar arasında madde hâl değiştirmektedir.",
        "Isıtıcı 18. dakikadan sonra daha fazla ısı vermeye başlamıştır."
      ],
      "answer": 2,
      "why": "Aynı güç ve aynı kütlede sıcaklığın artış hızı öz ısıyla ters orantılıdır. Buz dakikada 10 °C (20 °C / 2 dk), su dakikada 5 °C (100 °C / 20 dk) ısınmıştır; su yarı hızla ısındığına göre öz ısısı buzunkinin 2 katıdır. Yatay bölgede madde erir; ısı alır ve iç enerjisi artar."
    },
    {
      "q": "Yaz aylarında demir yolu raylarının eğilip bükülmemesi için raylar döşenirken aralarında küçük boşluklar bırakılır. Aynı fiziksel olay göz önüne alınarak aşağıdakilerden hangisi yapılır?",
      "choices": [
        "Termosun iç yüzeyinin parlak yapılması",
        "Kışın yollara tuz serpilmesi",
        "Düdüklü tencereyle yemek pişirilmesi",
        "Sıcak havalarda terlemenin vücudu serinletmesi",
        "Köprülerde genleşme derzleri bırakılması"
      ],
      "answer": 4,
      "why": "Ray boşlukları ve köprü derzleri, ısınan metalin genleşmesine yer açmak için bırakılır. Termos ışımayla ilgilidir; tuz donma noktasını, düdüklü tencere kaynama noktasını değiştirir; terleme buharlaşmayla ilgilidir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Isı, Sıcaklık ve İç Enerji",
      "subtitle": "Enerjinin sıcak yolculuğu",
      "say": "Merhaba! Günlük hayatta ısı ve sıcaklık kelimelerini birbirinin yerine kullanırız ama fizikte bunlar çok farklıdır. Bu derste ısı alışverişini, hâl değişimini, ısıl dengeyi, ısının yayılma yollarını ve genleşmeyi öğreneceğiz."
    },
    {
      "type": "compare",
      "title": "Isı mı, sıcaklık mı?",
      "left": {
        "label": "Sıcaklık",
        "items": [
          "Ortalama kinetik enerjinin göstergesi",
          "Termometreyle ölçülür",
          "Madde miktarına bağlı değil"
        ]
      },
      "right": {
        "label": "Isı",
        "items": [
          "Aktarılan enerji",
          "Sıcaktan soğuğa akar",
          "Birimi joule ya da kalori"
        ]
      },
      "say": "Sıcaklık, taneciklerin ortalama hareket enerjisini gösterir ve termometreyle ölçülür. Isı ise sıcaklık farkı yüzünden bir maddeden diğerine geçen enerjidir. Bir madde ısı içermez; iç enerjiye sahiptir ve ısıdan yalnızca aktarım sırasında söz ederiz."
    },
    {
      "type": "formula",
      "title": "Isı alışverişi",
      "formula": "Q = m · c · ΔT",
      "note": "Su: c = 1 cal/g·°C",
      "say": "Bir maddenin sıcaklığını değiştirmek için gereken ısı; kütle, öz ısı ve sıcaklık değişiminin çarpımıdır. Öz ısı maddeyi tanıtan bir özelliktir. Suyun öz ısısı büyük olduğu için deniz kenarında iklim daha ılımandır."
    },
    {
      "type": "bullets",
      "title": "Hâl değişimi",
      "items": [
        "Saf maddede sıcaklık sabit kalır",
        "Q = m · L",
        "Basınç artarsa kaynama noktası yükselir",
        "Tuz donma noktasını düşürür"
      ],
      "say": "Saf bir madde erirken ya da kaynarken sıcaklığı değişmez; aldığı ısı tanecikler arasındaki bağları zayıflatır. Düdüklü tencerede basınç arttığı için su daha yüksek sıcaklıkta kaynar. Kışın yollara tuz dökülmesi de donma noktasını düşürmek içindir."
    },
    {
      "type": "example",
      "title": "Isıl denge",
      "q": "60 °C'de 100 g su ile 20 °C'de 300 g su karışıyor. Denge sıcaklığı?",
      "a": "100 · (60 − T) = 300 · (T − 20) → T = 30 °C",
      "say": "Yalıtılmış kapta verilen ısı alınan ısıya eşittir. Denklemi kurup çözersek denge sıcaklığı otuz derece çıkar. Kütlesi büyük olan soğuk suyun sıcaklığına daha yakın bir sonuç bulduk; ısı sığası büyük olan taraf sonucu kendine çeker."
    },
    {
      "type": "bullets",
      "title": "Isının yolları",
      "items": [
        "İletim: katılarda, metal kaşık",
        "Konveksiyon: akışkanlarda, kalorifer",
        "Işıma: boşlukta da, Güneş",
        "Termos üçünü de azaltır"
      ],
      "say": "Isı üç yolla yayılır. Katılarda tanecik çarpışmalarıyla iletim olur. Sıvı ve gazlarda ısınan kısım yükselir, buna konveksiyon denir. Işıma ise madde gerektirmez; Güneş'in enerjisi bize böyle ulaşır. Termos bu üç yolu da azaltacak şekilde tasarlanmıştır."
    },
    {
      "type": "bullets",
      "title": "Genleşme",
      "items": [
        "ΔL = L₀ · λ · ΔT",
        "Köprülerde genleşme derzi",
        "Raylar arasında boşluk",
        "Bimetal termostat"
      ],
      "say": "Isınan maddeler genleşir. Uzama miktarı ilk boy, genleşme katsayısı ve sıcaklık değişimiyle orantılıdır. Köprülerdeki derzler, raylar arasındaki boşluklar ve termostatlardaki bimetal şeritler bu yüzden vardır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Isı ile sıcaklık farklıdır",
        "Q = m · c · ΔT ve Q = m · L",
        "Hâl değişiminde sıcaklık sabit",
        "Alınan ısı = verilen ısı"
      ],
      "say": "Özetleyelim: Isı aktarılan enerjidir, sıcaklık ise ortalama kinetik enerjinin göstergesidir. Hâl değişiminde sıcaklık sabit kalır ama iç enerji değişir. Isıl dengede alınan ısı verilen ısıya eşittir. Şimdi mini teste geç!"
    }
  ]
});

