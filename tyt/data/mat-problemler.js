/* mat-problemler.js — Maarif öğretim programına göre düzenlendi (kaynak: tymm.meb.gov.tr). Ünite = resmî tema/ünite; outcomes = resmî öğrenme çıktıları. */
TYT.unit({"subject":"matematik","id":"mat-9-t2","order":101,"title":"Nicelikler ve Değişimler","grade":9,"maarif":"Matematik 9. sınıf · 2. Tema: Nicelikler ve Değişimler"});
TYT.unit({"subject":"matematik","id":"mat-10-t4","order":107,"title":"Nicelikler ve Değişimler","grade":10,"maarif":"Matematik 10. sınıf · 4. Tema: Nicelikler ve Değişimler"});

TYT.topic({
  "unit": "mat-9-t2",
  "id": "mat-dogrusal-ters-bileske",
  "title": "Doğrusal Fonksiyonlar ve Nitel Özellikleri",
  "minutes": 50,
  "level": 2,
  "freq": 2,
  "summary": "f(x) = x doğrusal referans fonksiyonundan başlayıp öteleme, germe ve yansımayla g(x) = a · f(x ± r) ± k fonksiyonlarını elde etmeyi; işaret, artanlık, sıfır, en büyük–en küçük değer ve bire birlik gibi nitel özellikleri yorumlamayı öğreneceksin.",
  "goals": [
    "Doğrusal referans fonksiyon f(x) = x'in nitel özelliklerini grafik ve cebirsel temsille belirler.",
    "f(x) = x'in grafiğine öteleme, germe–sıkıştırma ve yansıma uygulayarak yeni doğrusal fonksiyonlar elde eder.",
    "Katsayıların işaretinden artanlık, işaret ve sıfır hakkında genelleme yapar ve bunu cebirsel olarak doğrular.",
    "Kapalı ve açık aralıklarda tanımlı fonksiyonların en büyük ve en küçük değerlerini yorumlar.",
    "Tarife ve sıcaklık değişimi gibi durumları parçalı tanımlı doğrusal fonksiyonlarla modeller."
  ],
  "outcomes": [
    {
      "code": "MAT.9.2.1",
      "text": "Gerçek sayılarda f(x) = x şeklinde tanımlı doğrusal referans fonksiyonun nitel özellikleri ile bu fonksiyondan türetilen g(x) = a · f(x ± r) ± k, (a, r, k ∈ ℝ, a ≠ 0) doğrusal fonksiyonların nitel özelliklerine ilişkin matematiksel muhakeme yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Referans fonksiyon: f(x) = x",
      "body": "8. sınıfta doğrusal ilişkileri grafikle incelemiştin. Şimdi bütün doğrusal fonksiyonların çıkış noktası olan **doğrusal referans fonksiyonla** başlıyoruz:\n\n`f: ℝ → ℝ, f(x) = x`\n\nBu fonksiyon her sayıyı kendisine eşler; grafiği orijinden geçen ve eksenlerle 45° açı yapan doğrudur. Burada x **bağımsız**, f(x) **bağımlı** değişkendir. Nitel özellikleri:\n\n- Tanım kümesi ve görüntü kümesi ℝ'dir.\n- **Sıfırı** x = 0'dır; x < 0 iken negatif, x > 0 iken pozitif değer alır (işaret).\n- **Artandır:** x büyüdükçe f(x) de büyür.\n- **Bire birdir:** farklı girdilerin görüntüleri farklıdır.\n- ℝ'de en büyük ya da en küçük değeri yoktur."
    },
    {
      "h": "Dönüşümlerle yeni doğrular",
      "body": "f'nin grafiğine dönüşümler uygulayarak `g(x) = a · f(x ± r) ± k (a ≠ 0)` biçimindeki doğrusal fonksiyonları elde ederiz. Önce r ve k'nin 0 olduğu durumlardan başla, sonra birleştir:\n\n- `x + k`: grafik k birim yukarı (k < 0 ise aşağı) ötelenir.\n- `x − r`: grafik r birim sağa ötelenir; x + r ise sola öteler.\n- `a · x`: a'nın mutlak değeri 1'den büyükse dikey germe, küçükse dikey sıkıştırma olur.\n- a < 0 ise grafik ayrıca **x eksenine göre yansır**.\n\nÖrneğin `g(x) = 2 · f(x − 1) + 3 = 2x + 1` doğrusu, f'nin grafiği 1 birim sağa ötelenip 2 kat gerilerek ve 3 birim yukarı ötelenerek elde edilir. Referans doğruda sağa öteleme ile aşağı öteleme aynı sonucu verir: f(x − 3) = x − 3.\n\nSonuç her zaman `h(x) = ax + b` biçimindedir: **a eğimdir**, b = h(0) ise grafiğin y eksenini kestiği noktadır. Grafik x eksenini x = −b / a'da keser; iki doğrunun kesişim noktası, kuralların eşit olduğu x değerindedir. Özel olarak a = 0 ise h(x) = b bir **sabit fonksiyondur**; grafiği x eksenine paralel bir doğrudur ve değeri sabit terime eşittir."
    },
    {
      "h": "İşaret, sıfır, artanlık ve bire birlik",
      "body": "h(x) = ax + b (a ≠ 0) için sıfır `x = −b / a` noktasıdır. İşareti bu noktaya göre ayrılmış bir **işaret tablosuyla** okursun:\n\n| Katsayı | Kökün solu | Kök | Kökün sağı |\n| --- | --- | --- | --- |\n| a > 0 | − | 0 | + |\n| a < 0 | + | 0 | − |\n\nKısaca: kökün sağında h(x), a ile aynı işaretlidir.\n\n**Teorem:** ∀a > 0 için h(x) = ax + b artandır. **İspat:** x₁ < x₂ olsun. a > 0 ile çarpınca ax₁ < ax₂ olur; iki tarafa b ekleyince h(x₁) < h(x₂) bulunur. a < 0 ise çarpmada yön değiştiği için h **azalandır**.\n\n**Bire birlik:** h(x₁) = h(x₂) ise ax₁ + b = ax₂ + b ⇒ x₁ = x₂ (a ≠ 0). Yani a ≠ 0 olan her doğrusal fonksiyon bire birdir; sabit fonksiyon ise bire bir değildir."
    },
    {
      "h": "Aralıkta en büyük ve en küçük değer",
      "body": "ℝ'de tanımlı bir doğrusal fonksiyonun en büyük ya da en küçük değeri yoktur. Fonksiyonu bir alt aralıkta tanımlarsan durum değişir. h(x) = 2x − 3 artan olduğu için:\n\n- [1, 4] aralığında en küçük değer h(1) = −1, en büyük değer h(4) = 5'tir; görüntü kümesi [−1, 5] olur.\n- (1, 4) açık aralığında değerler −1 ile 5 arasında kalır ama bu sayılara hiç ulaşmaz; fonksiyonun **en büyük ve en küçük değeri yoktur**.\n\nAzalan bir fonksiyonda en büyük değer sol uçta, en küçük değer sağ uçta alınır."
    },
    {
      "h": "Parçalı tanımlı fonksiyonlar ve bağlam",
      "body": "Gerçek hayatta kural çoğu zaman aralığa göre değişir. Bir taksi ilk 2 km için sabit 100 TL alıyor, sonraki her km için 30 TL ekliyorsa ücret:\n\n`U(x) = 100 (0 < x ≤ 2)` ve `U(x) = 100 + 30(x − 2) (x > 2)`\n\nİlk parça sabit, ikinci parça artan bir doğrusal fonksiyondur; 7 km için U(7) = 250 TL olur.\n\nKimya laboratuvarında −20 °C'deki buz ısıtılırken sıcaklık ilk 5 dakika dakikada 4 °C artar, buz erirken 10 dakika 0 °C'de sabit kalır, sonra su dakikada 2 °C ısınır. Bu veriler üç doğrusal parçalı bir grafik verir: T(t) = −20 + 4t (0 ≤ t ≤ 5), T(t) = 0 (5 < t ≤ 15), T(t) = 2(t − 15) (t > 15).\n\n> TYT'de nasıl sorulur? Bir tarife grafiği ya da sıcaklık tablosu verilir; kuralı, sıfırı, artan–azalan olduğu aralığı ya da iki doğrunun kesişimini yorumlaman istenir."
    }
  ],
  "keyPoints": [
    "Doğrusal referans fonksiyon f(x) = x: tanım ve görüntü kümesi ℝ, sıfırı 0, artan ve bire bir.",
    "g(x) = a · f(x ± r) ± k: r yatay, k dikey öteleme; a dikey germe–sıkıştırma; a < 0 ise x eksenine göre yansıma.",
    "h(x) = ax + b'de a eğimdir; grafik y eksenini (0, b), x eksenini (−b / a, 0) noktasında keser.",
    "a > 0 ise h artan, a < 0 ise azalandır; a = 0 ise h(x) = b sabit fonksiyondur.",
    "İşaret tablosu: kökün sağında h(x), a ile aynı işaretlidir.",
    "Kapalı aralıkta en büyük ve en küçük değer uçlarda alınır; açık aralıkta bu değerler olmayabilir.",
    "a ≠ 0 olan her doğrusal fonksiyon bire birdir.",
    "Parçalı fonksiyonda önce girdinin hangi aralıkta olduğunu belirle, sonra o parçanın kuralını uygula."
  ],
  "pitfalls": [
    "f(x − 3) dönüşümünü 3 birim sola öteleme sanmak; x − r, grafiği r birim sağa kaydırır.",
    "a < 0 iken işaret tablosunu a > 0 gibi doldurmak; kökün sağında h(x), a ile aynı işaretlidir.",
    "Açık aralıkta tanımlı fonksiyonun uç değerlerini en büyük ya da en küçük değer diye yazmak.",
    "Eğimi hesaplarken yatay ve dikey değişimi ters oranlamak: eğim = dikey değişim / yatay değişim.",
    "Parçalı fonksiyonda sınır noktasının hangi parçaya ait olduğuna bakmadan yanlış kuralı kullanmak."
  ],
  "examples": [
    {
      "q": "f(x) = x doğrusal referans fonksiyonu olmak üzere g(x) = −2 · f(x + 1) + 4 fonksiyonunun kuralını yazınız; sıfırını, işaretini ve artan mı azalan mı olduğunu belirleyiniz.",
      "a": "Kural: g(x) = −2(x + 1) + 4 = −2x + 2.\n\nf'nin grafiği 1 birim sola ötelenmiş, dikey olarak 2 kat gerilip x eksenine göre yansıtılmış (a = −2 < 0) ve 4 birim yukarı ötelenmiştir.\n\n- Sıfır: −2x + 2 = 0 ⇒ x = 1.\n- a = −2 < 0 olduğundan g **azalandır**.\n- İşaret: x < 1 iken g(x) > 0, x > 1 iken g(x) < 0 (kökün sağında a'nın işareti).\n\nKontrol: g(0) = 2 > 0 ve g(3) = −4 < 0."
    },
    {
      "q": "Bir telefon tarifesinde ilk 10 GB için sabit 200 TL, 10 GB'ın üzerindeki her GB için 25 TL ödeniyor. Ücret fonksiyonunu parçalı yazınız ve 16 GB kullanan birinin ödeyeceği tutarı bulunuz.",
      "a": "`U(x) = 200 (0 ≤ x ≤ 10)` ve `U(x) = 200 + 25(x − 10) (x > 10)`\n\n16 GB ikinci parçadadır: U(16) = 200 + 25 · 6 = **350 TL**.\n\nİlk parça sabit fonksiyon, ikinci parça eğimi 25 olan artan doğrusal fonksiyondur. Ücret [0, 10] aralığında sabit, (10, ∞) aralığında artandır."
    }
  ],
  "quiz": [
    {
      "q": "Bir su ısıtıcısındaki suyun sıcaklığı T (°C) ile ısıtma süresi t (dakika) arasındaki ilişki tabloda verilmiştir.\n\n| t (dk) | 0 | 2 | 4 | 6 |\n| --- | --- | --- | --- | --- |\n| T (°C) | 20 | 36 | 52 | 68 |\n\nSıcaklık aynı düzenle doğrusal arttığına göre su kaçıncı dakikada 100 °C'ye ulaşır?",
      "choices": [
        "8",
        "9",
        "10",
        "11",
        "12,5"
      ],
      "answer": 2,
      "why": "Her 2 dakikada 16 °C, yani dakikada 8 °C artış var: T(t) = 20 + 8t. 20 + 8t = 100 ⇒ t = 10. 12,5 diyen, başlangıç sıcaklığı olan 20 °C'yi hesaba katmamıştır (100 / 8)."
    },
    {
      "q": "f(x) = x olmak üzere g(x) = 2 · f(x − 3) + 4 fonksiyonunun grafiği x eksenini hangi noktada keser?",
      "choices": [
        "(−1, 0)",
        "(1, 0)",
        "(2, 0)",
        "(3, 0)",
        "(−2, 0)"
      ],
      "answer": 1,
      "why": "g(x) = 2(x − 3) + 4 = 2x − 2. 2x − 2 = 0 ⇒ x = 1. Grafik x eksenini (1, 0) noktasında keser."
    },
    {
      "q": "İki dijital müzik platformunun aylık ücretleri (TL), dinlenen albüm sayısı x'e bağlı olarak A(x) = 60 + 5x ve B(x) = 15x biçiminde modelleniyor. Buna göre aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "İki fonksiyonun grafikleri x = 4'te kesişir.",
        "A'nın grafiği B'ninkinden daha diktir.",
        "6 albümden fazla dinleyen biri için A platformu daha ucuzdur.",
        "B sabit bir fonksiyondur.",
        "x = 10 için iki ücret arasındaki fark 20 TL'dir."
      ],
      "answer": 2,
      "why": "60 + 5x = 15x ⇒ x = 6; grafikler x = 6'da kesişir. x > 6 için 60 + 5x < 15x olduğundan A ucuzdur. A'nın eğimi 5, B'ninki 15'tir; B daha diktir. x = 10 için A = 110, B = 150 TL ve fark 40 TL'dir."
    },
    {
      "q": "h(x) = −3x + 6 fonksiyonu [−1, 4) aralığında tanımlanıyor. Buna göre aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "En küçük değeri −6'dır.",
        "En büyük değeri 9'dur ve en küçük değeri yoktur.",
        "Görüntü kümesi [−6, 9] aralığıdır.",
        "Fonksiyon bu aralıkta artandır.",
        "Fonksiyonun bu aralıkta sıfırı yoktur."
      ],
      "answer": 1,
      "why": "a = −3 < 0 olduğundan h azalandır. Sol uç kapalıdır: h(−1) = 9 en büyük değerdir. Sağ uç açıktır: h(4) = −6 değeri alınmaz, bu yüzden en küçük değer yoktur ve görüntü kümesi (−6, 9] olur. h(2) = 0 olduğundan sıfırı vardır."
    },
    {
      "q": "Bir deneyde −12 °C'deki buz ısıtılıyor. Sıcaklık–zaman grafiği üç doğru parçasından oluşuyor: (0, −12) ile (3, 0), (3, 0) ile (9, 0) ve (9, 0) ile (19, 50) noktalarını birleştiren parçalar (zaman dakika, sıcaklık °C). Buna göre aşağıdakilerden hangisi **yanlıştır**?",
      "choices": [
        "İlk 3 dakikada sıcaklık dakikada 4 °C artmıştır.",
        "Buz 6 dakika boyunca 0 °C'de kalmıştır.",
        "Son parçada sıcaklık dakikada 5 °C artmıştır.",
        "13. dakikada sıcaklık 20 °C'dir.",
        "2. dakikada sıcaklık −6 °C'dir."
      ],
      "answer": 4,
      "why": "İlk parçanın eğimi 12 / 3 = 4 olduğundan T(t) = −12 + 4t ve T(2) = −4 °C'dir; −6 değildir. 3 ile 9. dakikalar arası 6 dakikadır. Son parçanın eğimi 50 / 10 = 5'tir ve T(13) = 5 · (13 − 9) = 20 °C olur."
    },
    {
      "q": "h(x) = ax + b doğrusal fonksiyonu için h(−2) = 0 ve h(0) = −4'tür. Buna göre h(x) > 0 eşitsizliğini sağlayan x değerleri hangi aralıktadır?",
      "choices": [
        "(−∞, −2)",
        "(−2, ∞)",
        "(−∞, 2)",
        "(−4, ∞)",
        "(−2, 0)"
      ],
      "answer": 0,
      "why": "b = h(0) = −4 ve −2a − 4 = 0 ⇒ a = −2. h(x) = −2x − 4. a < 0 olduğundan kökün (−2) sağında h negatif, solunda pozitiftir: h(x) > 0 ⇔ x < −2."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Doğrusal Fonksiyonlar",
      "subtitle": "f(x) = x'ten bütün doğrulara",
      "say": "Merhaba! Bu derste en basit fonksiyon olan f x eşittir x'ten yola çıkacağız. Grafiğini kaydırıp gererek bütün doğrusal fonksiyonları elde edecek, sonra bu fonksiyonların işaretini, artanlığını ve en büyük, en küçük değerlerini yorumlayacağız."
    },
    {
      "type": "bullets",
      "title": "Referans fonksiyonun nitelikleri",
      "items": [
        "Tanım ve görüntü kümesi: ℝ",
        "Sıfırı: x = 0",
        "Artan ve bire bir",
        "ℝ'de en büyük–en küçük değer yok"
      ],
      "say": "Referans fonksiyon her sayıyı kendisine eşler. Tanım kümesi de görüntü kümesi de gerçek sayılardır. Sıfırı orijindedir; sıfırın solunda negatif, sağında pozitif değer alır. Artandır ve farklı girdilere farklı çıktılar verdiği için bire birdir."
    },
    {
      "type": "formula",
      "title": "Dönüşüm kalıbı",
      "formula": "g(x) = a · f(x − r) + k",
      "note": "r: sağa, k: yukarı öteleme · a: germe; a < 0 ise yansıma",
      "say": "Referans fonksiyonun grafiğini r birim sağa, k birim yukarı kaydırabiliriz. a ile çarpmak grafiği dikey olarak gerer ya da sıkıştırır; a negatifse grafik x eksenine göre yansır. Sonuçta elde ettiğimiz her doğruda a, eğimi verir."
    },
    {
      "type": "compare",
      "title": "a'nın işareti",
      "left": {
        "label": "a > 0",
        "items": [
          "Artan",
          "Kökün solunda −, sağında +"
        ]
      },
      "right": {
        "label": "a < 0",
        "items": [
          "Azalan",
          "Kökün solunda +, sağında −"
        ]
      },
      "say": "a pozitifse fonksiyon artandır ve kökün sağında pozitif değer alır. a negatifse fonksiyon azalandır ve kökün sağında negatif olur. Kısacası kökün sağındaki işaret, a'nın işaretiyle aynıdır."
    },
    {
      "type": "example",
      "title": "Açık aralık",
      "q": "h(x) = 2x − 3, (1, 4) aralığında. En büyük değer var mı?",
      "a": "Değerler −1 ile 5 arasında ama uçlara ulaşmaz ⇒ yok",
      "say": "Fonksiyon artan olduğu için değerler eksi birden beşe doğru büyür. Ama aralık açık olduğundan bir ve dört alınmaz; beşe istediğimiz kadar yaklaşırız ama asla ulaşmayız. Bu yüzden en büyük ve en küçük değer yoktur."
    },
    {
      "type": "steps",
      "title": "Parçalı fonksiyon",
      "items": [
        "Aralıkları belirle",
        "Her aralığa bir kural yaz",
        "Girdinin aralığını bul",
        "O parçanın kuralını uygula"
      ],
      "say": "Taksi ücreti gibi durumlarda kural yola göre değişir. Önce aralıkları belirler, her aralık için bir doğrusal kural yazarız. Bir değeri hesaplarken girdinin hangi aralıkta olduğuna bakar, yalnızca o parçanın kuralını kullanırız."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "f(x) = x: artan, bire bir",
        "a eğim, b = h(0)",
        "Kök −b / a; sağında a'nın işareti",
        "Açık aralıkta uç değer alınmaz"
      ],
      "say": "Özetleyelim: Referans fonksiyondan dönüşümlerle bütün doğrusal fonksiyonları elde ederiz. a eğimi, b ise y eksenini kestiği noktayı verir. Kökün sağında fonksiyon a ile aynı işaretlidir. Açık aralıkta uç değerler alınmaz. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t2",
  "id": "mat-mutlak-deger",
  "title": "Mutlak Değer ve Mutlak Değer Fonksiyonu",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Mutlak değerin uzaklık anlamını ve özelliklerini, ifadeleri mutlak değerden kurtarmayı ve m(x) = ±|ax + b| ± c fonksiyonlarının grafiğini, tepe noktasını, simetrisini ve parçalı gösterimini doğrusal fonksiyonlarla karşılaştırarak öğreneceksin.",
  "goals": [
    "Mutlak değeri sayı doğrusunda uzaklık olarak yorumlar ve özelliklerini kullanır.",
    "İçinin işaretine göre ifadeyi mutlak değerden kurtarır.",
    "n(x) = ±|x| ile f(x) = x grafiklerinin benzerlik ve farklılıklarını açıklar.",
    "m(x) = ±|ax + b| ± c fonksiyonunun tepe noktasını, sıfırlarını, en büyük–en küçük değerini ve artan–azalan aralıklarını aralık gösterimiyle belirler.",
    "Mutlak değer fonksiyonunu parçalı gösterimle iki doğrusal fonksiyon olarak yazar."
  ],
  "outcomes": [
    {
      "code": "MAT.9.2.2",
      "text": "Gerçek sayılarda m(x) = ± |ax ± b| ± c (a, b, c ∈ ℝ, a ≠ 0) şeklinde tanımlı mutlak değer fonksiyonlarının nitel özelliklerini incelemek için doğrusal fonksiyonlara bağlı analojik akıl yürütebilme"
    },
    {
      "code": "MAT.9.1.2",
      "text": "Gerçek sayı aralıklarının gösteriminde ve aralıklarla ilgili işlemlerde küme sembol ve işlemlerinden yararlanabilme"
    }
  ],
  "sections": [
    {
      "h": "Tanım: uzaklık",
      "body": "Bir x sayısının mutlak değeri |x|, sayı doğrusunda x'in 0'a olan uzaklığıdır. Uzaklık negatif olamayacağı için **|x| ≥ 0**'dır.\n\n`|x| = x (x ≥ 0 ise)` ve `|x| = −x (x < 0 ise)`\n\nÖrneğin |−7| = 7 ve |0| = 0. Benzer şekilde **|a − b|**, sayı doğrusunda a ile b arasındaki uzaklıktır. Bir otobüs hattında 3. km'deki durak ile 11. km'deki durak arası |3 − 11| = 8 km'dir.\n\nTemel özellikler:\n\n- |−a| = |a| ve |a − b| = |b − a|\n- |a · b| = |a| · |b| ve |a / b| = |a| / |b| (b ≠ 0)\n- |a|² = a² ve √(a²) = |a|\n- |x| + |y| = 0 ise x = 0 ve y = 0'dır."
    },
    {
      "h": "Mutlak değerden kurtarma",
      "body": "İfadeyi mutlak değerden çıkarmak için **içinin işaretine** bak: İçi pozitif ya da 0 ise ifade aynen çıkar; içi negatifse **−1 ile çarpılarak** çıkar. x < 2 ise |x − 2| = −(x − 2) = 2 − x olur.\n\nÖrnek: 1 < x < 4 ise |x − 1| + |x − 4| = (x − 1) + (4 − x) = 3. Sonucun x'ten bağımsız çıkması, 1 ile 4 arasındaki her noktanın bu iki sayıya uzaklıkları toplamının 3 olduğunu gösterir."
    },
    {
      "h": "Mutlak değer fonksiyonu: n(x) = |x|",
      "body": "Doğrusal referans fonksiyon f(x) = x ile `n(x) = |x|` fonksiyonunu karşılaştıralım. x ≥ 0 için iki grafik çakışır; x < 0 için f'nin x ekseninin altında kalan parçası x eksenine göre **yansıtılarak** yukarı katlanır. Böylece V biçimli bir grafik oluşur.\n\n- Tanım kümesi ikisinde de ℝ; görüntü kümesi f için ℝ, n için [0, ∞).\n- f her yerde artan; n ise (−∞, 0] aralığında azalan, [0, ∞) aralığında artan.\n- f'nin en küçük değeri yok; n'nin en küçük değeri 0'dır ve bu değeri **tepe noktası** (0, 0)'da alır.\n- f bire bir; n bire bir değildir: |−3| = |3| = 3.\n- n'nin grafiği y eksenine göre simetriktir.\n\n−|x| ise bu grafiğin x eksenine göre yansımasıdır: grafik ters V olur, tepe noktası en yüksek noktadır ve en büyük değer 0'dır."
    },
    {
      "h": "m(x) = ±|h(x)| ± c grafiği",
      "body": "h(x) = ax + b doğrusal olsun. **|h(x)|** grafiğini çizmek için h'nin grafiğini çiz ve x ekseninin altında kalan kısmını x eksenine göre yansıt. Kırılma (tepe) noktası h'nin sıfırı olan x = −b / a'dadır. Ardından ±c ile dikey öteleme yap.\n\nÖrnek: m(x) = |x − 2| − 3\n\n- Tepe noktası (2, −3); simetri doğrusu x = 2.\n- En küçük değer −3; görüntü kümesi [−3, ∞).\n- (−∞, 2] aralığında azalan, [2, ∞) aralığında artan.\n- Sıfırlar: |x − 2| = 3 ⇒ x = 5 ya da x = −1.\n- **Parçalı gösterim:** x ≥ 2 için m(x) = x − 5, x < 2 için m(x) = −x − 1.\n\nYani iki farklı doğrusal fonksiyon, mutlak değerle tek bir ifadeyle yazılabilir. Önünde eksi varsa (−|h(x)| + c) grafik ters V olur ve c en büyük değerdir. Bu durumda c > 0 ise iki, c = 0 ise bir sıfır vardır; c < 0 ise sıfır yoktur."
    },
    {
      "h": "Bağlam: hedeften sapma",
      "body": "Mutlak değer, **bir hedef değerden sapmayı** ölçer. Bir termostat 22 °C'ye ayarlanmışsa oda sıcaklığı x iken sapma `s(x) = |x − 22|` olur. Bu fonksiyonun en küçük değeri 0'dır ve x = 22'de alınır; sıcaklık 22'den uzaklaştıkça sapma iki yönde de doğrusal artar. Grafik x = 22 doğrusuna göre simetrik olduğu için 19 °C ile 25 °C aynı sapmayı verir.\n\nBir dolum makinesinin 1000 ml'lik şişelerdeki sapması |x − 1000| ile, iki durak arasındaki mesafe |a − b| ile modellenir. Sapmanın bir sınırı aşıp aşmadığını soran denklem ve eşitsizlikler bir sonraki konunun işidir.\n\n> TYT'de nasıl sorulur? V biçimli bir grafik verilir; tepe noktasından fonksiyonun kuralını ya da parçalı ifadesini bulman istenir."
    }
  ],
  "keyPoints": [
    "|x| ≥ 0; |x|, x'in 0'a, |a − b| ise a ile b arasındaki uzaklıktır.",
    "İçi negatifse ifade −1 ile çarpılarak mutlak değerden çıkar.",
    "|a · b| = |a| · |b|, |a|² = a² ve √(a²) = |a|.",
    "|h(x)| grafiği: h'nin x ekseni altında kalan kısmı x eksenine göre yansıtılır.",
    "|ax + b| + c: tepe noktası (−b / a, c), en küçük değer c, simetri doğrusu x = −b / a.",
    "−|ax + b| + c: grafik ters V; tepe noktası en yüksek nokta, en büyük değer c.",
    "|x| bire bir değildir: |−3| = |3|.",
    "Parçalı gösterim: tepe noktasının sağında ve solunda iki ayrı doğrusal kural vardır."
  ],
  "pitfalls": [
    "√(x²) ifadesini x diye yazmak; doğrusu |x|'tir.",
    "Mutlak değerden çıkarırken yalnızca ilk terimin işaretini değiştirmek: x < 5 ise |x − 5| = −x + 5'tir, −x − 5 değil.",
    "|x − 2| grafiğinin tepe noktasını (−2, 0) sanmak; tepe, içi sıfır yapan x = 2'dedir.",
    "|h(x)| − c grafiğinde önce ötelemeyi sonra yansıtmayı yapmak; önce yansıt, sonra ötele.",
    "Mutlak değer fonksiyonunu her yerde artan sanmak; tepe noktasının iki yanında davranış değişir."
  ],
  "examples": [
    {
      "q": "a < 0 < b olduğuna göre |a − b| + |b| − |a| ifadesinin eşiti nedir?",
      "a": "Her mutlak değerin içinin işaretini belirle:\n\n- a − b < 0 ⇒ |a − b| = b − a\n- b > 0 ⇒ |b| = b\n- a < 0 ⇒ |a| = −a\n\nİfade: (b − a) + b − (−a) = b − a + b + a = `2b`."
    },
    {
      "q": "m(x) = −|2x − 6| + 4 fonksiyonunun tepe noktasını, en büyük değerini, sıfırlarını ve parçalı gösterimini bulunuz.",
      "a": "İçi sıfır yapan değer: 2x − 6 = 0 ⇒ x = 3. Tepe noktası (3, 4); önünde eksi olduğu için grafik ters V'dir ve **en büyük değer 4**'tür.\n\nSıfırlar: |2x − 6| = 4 ⇒ 2x − 6 = 4 ya da 2x − 6 = −4 ⇒ x = 5 ya da x = 1.\n\nParçalı gösterim:\n\n- x ≥ 3 için m(x) = −(2x − 6) + 4 = −2x + 10\n- x < 3 için m(x) = (2x − 6) + 4 = 2x − 2\n\nKontrol: m(5) = 0 ve m(1) = 0. Fonksiyon (−∞, 3] aralığında artan, [3, ∞) aralığında azalandır."
    }
  ],
  "quiz": [
    {
      "q": "x < −3 olduğuna göre |x + 3| − |x − 1| ifadesinin eşiti aşağıdakilerden hangisidir?",
      "choices": [
        "−4",
        "4",
        "2x + 2",
        "−2x − 2",
        "2x − 4"
      ],
      "answer": 0,
      "why": "x < −3 iken x + 3 < 0 ve x − 1 < 0'dır. |x + 3| = −x − 3 ve |x − 1| = −x + 1. Fark (−x − 3) − (−x + 1) = −4."
    },
    {
      "q": "Bir seranın sıcaklığı 24 °C'ye ayarlanmıştır. Sera sıcaklığı x °C iken hedeften sapma s(x) = |x − 24| fonksiyonuyla ölçülüyor. Buna göre aşağıdakilerden hangisi **yanlıştır**?",
      "choices": [
        "s fonksiyonunun en küçük değeri 0'dır.",
        "s(20) = s(28)'dir.",
        "s fonksiyonu [24, ∞) aralığında artandır.",
        "Grafiğin simetri doğrusu x = 24'tür.",
        "s fonksiyonu bire birdir."
      ],
      "answer": 4,
      "why": "s(20) = s(28) = 4 olduğu için farklı iki girdi aynı görüntüye gider; s bire bir değildir. Tepe noktası (24, 0) olduğundan en küçük değer 0, simetri doğrusu x = 24'tür ve fonksiyon tepenin sağında artandır."
    },
    {
      "q": "Tepe noktası (−1, 2) olan V biçimli bir grafik (1, 6) noktasından geçmektedir. Grafik m(x) = |ax + b| + c (a > 0) biçiminde bir fonksiyona ait olduğuna göre m(3) kaçtır?",
      "choices": [
        "8",
        "10",
        "12",
        "6",
        "14"
      ],
      "answer": 1,
      "why": "Tepe noktasının ordinatı c = 2'dir. Tepeden 2 birim sağa gidince değer 4 arttığı için kolun eğimi 2'dir: m(x) = |2x + 2| + 2. Kontrol: m(1) = 4 + 2 = 6. m(3) = |8| + 2 = 10."
    },
    {
      "q": "m(x) = |x − 4| + 1 fonksiyonunun parçalı gösteriminde x < 4 için yazılan kural aşağıdakilerden hangisidir?",
      "choices": [
        "x − 3",
        "−x − 3",
        "−x + 3",
        "−x + 5",
        "x + 5"
      ],
      "answer": 3,
      "why": "x < 4 iken x − 4 < 0 olduğundan |x − 4| = 4 − x. m(x) = 4 − x + 1 = −x + 5. x ≥ 4 için kural x − 3'tür."
    },
    {
      "q": "Düz bir tramvay hattında okul 7. km'de, kütüphane 15. km'dedir. Hat üzerinde x. km'de bulunan Defne'nin okula uzaklığı u(x) = |x − 7| ile modelleniyor. Defne 2. km'den 15. km'ye doğru ilerlerken okula uzaklığı için aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Sürekli azalır.",
        "Sürekli artar.",
        "Önce 5 km azalır, sonra 8 km artar.",
        "Önce 7 km azalır, sonra 8 km artar.",
        "Değişmez."
      ],
      "answer": 2,
      "why": "x = 2'de uzaklık 5 km'dir; x = 7'ye kadar 0'a iner (5 km azalır). Tepe noktası (7, 0)'dan sonra fonksiyon artar ve x = 15'te uzaklık 8 km olur (8 km artar)."
    },
    {
      "q": "Bir dolum makinesinde şişeye konan su x mililitre iken hedeften sapma s(x) = |x − 500| ile hesaplanıyor. Kalite birimi, sapmanın grafiğinin y = 6 doğrusuyla kesiştiği noktaları işaretliyor. Grafiğin simetrisinden yararlanılırsa bu noktaların apsisleri toplamı kaçtır?",
      "choices": [
        "988",
        "994",
        "1000",
        "1006",
        "1012"
      ],
      "answer": 2,
      "why": "Grafik x = 500 doğrusuna göre simetriktir; y = 6 doğrusu grafiği tepenin iki yanında eşit uzaklıkta keser: 494 ve 506. Toplam 2 · 500 = 1000."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Mutlak Değer Fonksiyonu",
      "subtitle": "Uzaklıktan V grafiğine",
      "say": "Merhaba! Bu derste mutlak değeri bir uzaklık olarak hatırlayıp mutlak değer fonksiyonunun grafiğini inceleyeceğiz. Doğrusal fonksiyonlardan yola çıkarak tepe noktasını, simetriyi ve parçalı gösterimi bulacağız."
    },
    {
      "type": "formula",
      "title": "Tanım",
      "formula": "|x| = x (x ≥ 0),  |x| = −x (x < 0)",
      "note": "|a − b|: a ile b arasındaki uzaklık",
      "say": "Bir sayının mutlak değeri sıfıra uzaklığıdır ve asla negatif olmaz. İçi pozitifse aynen çıkar, negatifse eksi birle çarpılarak çıkar. a eksi b'nin mutlak değeri ise iki sayı arasındaki uzaklıktır."
    },
    {
      "type": "compare",
      "title": "f(x) = x ile n(x) = |x|",
      "left": {
        "label": "f(x) = x",
        "items": [
          "Görüntü kümesi ℝ",
          "Her yerde artan",
          "Bire bir"
        ]
      },
      "right": {
        "label": "n(x) = |x|",
        "items": [
          "Görüntü kümesi [0, ∞)",
          "Önce azalan, sonra artan",
          "Bire bir değil"
        ]
      },
      "say": "Sıfırın sağında iki grafik aynıdır. Solda ise doğrunun x ekseninin altındaki parçası yukarı katlanır ve V biçimi oluşur. Bu yüzden mutlak değer fonksiyonu negatif değer almaz, bire bir değildir ve en küçük değerini tepe noktasında alır."
    },
    {
      "type": "steps",
      "title": "|h(x)| ± c grafiği",
      "items": [
        "h(x) doğrusunu çiz",
        "x ekseninin altını yukarı yansıt",
        "Tepe: h(x) = 0 olan nokta",
        "c kadar dikey ötele"
      ],
      "say": "Önce içerideki doğrusal fonksiyonun grafiğini çiz. Eksenin altında kalan kısmı yukarıya yansıt. Kırılma noktası, içi sıfır yapan x değeridir. Son olarak grafiği c birim yukarı ya da aşağı kaydır."
    },
    {
      "type": "example",
      "title": "Tepe noktası",
      "q": "m(x) = |x − 2| − 3 için tepe, en küçük değer ve sıfırlar?",
      "a": "Tepe (2, −3); en küçük değer −3; sıfırlar −1 ve 5",
      "say": "İçi sıfır yapan değer iki olduğu için tepe noktası iki, eksi üç noktasıdır. Grafik V biçimli olduğundan en küçük değer eksi üçtür. Fonksiyonu sıfıra eşitlersek eksi bir ve beş buluruz; bu iki nokta tepe noktasına göre simetriktir."
    },
    {
      "type": "bullets",
      "title": "Parçalı gösterim",
      "items": [
        "x ≥ 2: m(x) = x − 5",
        "x < 2: m(x) = −x − 1",
        "İki doğru, tek ifade"
      ],
      "say": "Tepe noktasının sağında mutlak değerin içi pozitiftir, solunda negatiftir. Bu yüzden fonksiyon iki ayrı doğrusal kuralla yazılabilir. Tersinden bakarsak iki farklı doğrusal fonksiyonu mutlak değer sayesinde tek bir ifadeyle gösterebiliriz."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Mutlak değer = uzaklık ≥ 0",
        "|h(x)|: alttaki parçayı yansıt",
        "Tepe: içi sıfır yapan x",
        "Önünde eksi varsa ters V"
      ],
      "say": "Özetleyelim: Mutlak değer bir uzaklıktır. Mutlak değer fonksiyonunun grafiği V biçimlidir ve tepe noktası içi sıfır yapan değerdedir. Önünde eksi varsa grafik ters döner ve tepe en yüksek nokta olur. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t2",
  "id": "mat-mutlak-deger-denklem",
  "title": "Mutlak Değerli Denklem ve Eşitsizlikler",
  "minutes": 50,
  "level": 2,
  "freq": 2,
  "summary": "Doğrusal ifadelerin mutlak değeriyle kurulan denklem ve eşitsizlikleri hem cebirsel hem grafik yolla çözmeyi, çözüm kümesini aralıkla yazmayı ve tolerans, sıcaklık aralığı, uzaklık gibi bağlamlarda sonucu yorumlamayı öğreneceksin.",
  "goals": [
    "|f(x)| = k, |f(x)| < k ve |f(x)| > k biçimlerini k'nin işaretine göre çözer.",
    "|f(x)| = g(x), |f(x)| ≤ g(x) ve |f(x)| ≥ g(x) biçimlerinde g(x) koşulunu dikkate alarak çözüm kümesini bulur.",
    "Çözümü iki grafiğin kesişimi ve birbirine göre konumuyla yorumlar, aralık gösterimiyle yazar.",
    "Tolerans ve uzaklık bağlamlarını mutlak değerli eşitsizlikle modeller, sonucu farklı bir yöntemle doğrular."
  ],
  "outcomes": [
    {
      "code": "MAT.9.2.3",
      "text": "Doğrusal fonksiyonlarla ifade edilebilen denklem ve eşitsizlikler içeren problem çözebilme"
    }
  ],
  "sections": [
    {
      "h": "Uzaklık diliyle okumak",
      "body": "`|f(x)| = k` ifadesi \"f(x)'in 0'a uzaklığı k'dir\" diye okunur. `|x − a| ≤ b` ise \"x'in a'ya uzaklığı en çok b'dir\" demektir. Bu okuma, çözüm kümesini sayı doğrusunda hemen görmeni sağlar: |x − 3| ≤ 5 için 3'ün 5 birim solu ile 5 birim sağı arası, yani `[−2, 8]` aralığı.\n\nBu konuda f ve g, f(x) = ax + b gibi doğrusal fonksiyonlardır; iç içe mutlak değer ya da ikinci dereceden ifade yoktur."
    },
    {
      "h": "Sağ taraf bir sabitse: k",
      "body": "k bir gerçek sayı olsun:\n\n- **|f(x)| = k:** k > 0 ise f(x) = k veya f(x) = −k; k = 0 ise f(x) = 0; k < 0 ise çözüm yoktur (Ç = ∅).\n- **|f(x)| < k:** k > 0 ise −k < f(x) < k (tek aralık, \"ve\"); k ≤ 0 ise Ç = ∅.\n- **|f(x)| > k:** k > 0 ise f(x) < −k veya f(x) > k (iki parça, \"veya\"); k = 0 ise f'nin sıfırı dışındaki her sayı; k < 0 ise Ç = ℝ.\n\nÖzel durumlar: |f(x)| = 0 ⇔ f(x) = 0; **|f(x)| < 0 hiçbir x için sağlanmaz**; |f(x)| > 0 ise f'nin sıfırı hariç bütün gerçek sayılar çözümdür.\n\nÖrnek: |2x − 5| < 7 ⇒ −7 < 2x − 5 < 7 ⇒ −2 < 2x < 12 ⇒ Ç = (−1, 6).\n\nÖrnek: |3x + 1| ≥ 8 ⇒ 3x + 1 ≥ 8 veya 3x + 1 ≤ −8 ⇒ Ç = (−∞, −3] ∪ [7/3, ∞)."
    },
    {
      "h": "Sağ tarafta bilinmeyen: g(x)",
      "body": "- **|f(x)| = g(x):** Mutlak değer negatif olamayacağı için önce **g(x) ≥ 0** koşulunu yaz. Sonra f(x) = g(x) veya f(x) = −g(x) denklemlerini çöz ve kökleri koşulda dene.\n- **|f(x)| ≤ g(x) ⇔ −g(x) ≤ f(x) ≤ g(x).** Bu çift taraflı yazım g(x) ≥ 0 koşulunu kendiliğinden içerir.\n- **|f(x)| ≥ g(x) ⇔ f(x) ≥ g(x) veya f(x) ≤ −g(x).**\n\nÖrnek: |2x − 4| ≤ x + 1 ⇒ −x − 1 ≤ 2x − 4 ≤ x + 1. Sol eşitsizlikten 3 ≤ 3x ⇒ x ≥ 1, sağ eşitsizlikten x ≤ 5 bulunur. Ç = [1, 5].\n\nÖrnek: |x − 6| = 2x ⇒ koşul x ≥ 0. x − 6 = 2x ⇒ x = −6 (koşulu sağlamaz); x − 6 = −2x ⇒ x = 2 (uygun). Ç = {2}."
    },
    {
      "h": "Grafikle çözmek ve doğrulamak",
      "body": "Her denklem ya da eşitsizlik iki grafiğin karşılaştırmasıdır. |2x − 4| ≤ x + 1 için V biçimli y = |2x − 4| grafiğini ve y = x + 1 doğrusunu aynı düzlemde çiz. İki grafik x = 1 ve x = 5'te kesişir; bu iki nokta arasında V grafiği doğrunun **altında** kalır. Cebirsel çözümle aynı sonucu, [1, 5] aralığını buluruz.\n\n|f(x)| < k türünde karşılaştırılan grafik yatay y = k doğrusudur. k < 0 ise bu doğru tamamen x ekseninin altında kalır ve V grafiğiyle hiç kesişmez; bu, çözüm olmamasının grafik açıklamasıdır.\n\nÇözümü her zaman ikinci bir yolla kontrol et: aralığın içinden ve dışından birer sayı seçip yerine koy. x = 3 için 2 ≤ 4 sağlanır, x = 0 için 4 ≤ 1 sağlanmaz."
    },
    {
      "h": "Bağlam: tolerans, aralık, uzaklık",
      "body": "Bir fabrika 500 g'lık paketlerde en fazla 8 g sapmaya izin veriyorsa uygun ağırlıklar `|x − 500| ≤ 8` ile modellenir: 492 ≤ x ≤ 508, yani [492, 508]. Aşılar 2–8 °C arasında saklanır; bu aralık |T − 5| ≤ 3 ile yazılır. Aralığın dışında kalan sıcaklıklar ise |T − 5| > 3 ile ifade edilir.\n\nUzaklık koşulları da bu kalıba girer. Bir bisiklet yolunda başlangıçtan x km uzaktaki bir noktanın 12. km'deki dinlenme alanına uzaklığı, başlangıca uzaklığının yarısı olsun: |x − 12| = x / 2. x ≥ 0 koşuluyla x = 8 veya x = 24 bulunur.\n\n> İpucu: \"En fazla, en çok, aşmayan\" ≤; \"-den fazla\" > ile yazılır. Uçların dâhil olup olmadığını bu sözcükler belirler."
    }
  ],
  "keyPoints": [
    "|f(x)| = k: k > 0 ise f(x) = ±k; k = 0 ise f(x) = 0; k < 0 ise Ç = ∅.",
    "|f(x)| < k (k > 0) ⇔ −k < f(x) < k: tek aralık.",
    "|f(x)| > k (k > 0) ⇔ f(x) < −k veya f(x) > k: iki parça.",
    "|f(x)| < 0 hiç sağlanmaz; |f(x)| > 0, f'nin sıfırı dışında her yerde sağlanır.",
    "|f(x)| = g(x) çözerken g(x) ≥ 0 koşulunu kontrol et.",
    "|f(x)| ≤ g(x) ⇔ −g(x) ≤ f(x) ≤ g(x); |f(x)| ≥ g(x) ⇔ f(x) ≥ g(x) veya f(x) ≤ −g(x).",
    "Grafikte çözüm: V grafiğinin doğrunun altında ya da üstünde kaldığı x değerleri.",
    "|x − a| ≤ b ⇔ [a − b, a + b]: a merkezli, uçlar dâhil aralık."
  ],
  "pitfalls": [
    "|f(x)| = g(x) denkleminde g(x) ≥ 0 kontrolünü yapmadan bütün kökleri çözüm saymak.",
    "|f(x)| > k eşitsizliğinin çözümünü \"ve\" ile tek aralık gibi yazmak; doğrusu \"veya\" ile iki parçadır.",
    "|f(x)| < −2 gibi eşitsizliklere çözüm aramak ya da |f(x)| > −2'nin çözümünü boş küme sanmak (Ç = ℝ).",
    "\"En fazla\" ifadesinde uçları dışarıda bırakmak; ≤ olduğu için uçlar dâhildir.",
    "Çift taraflı eşitsizlikte bir tarafa yapılan işlemi diğer taraflara uygulamamak."
  ],
  "examples": [
    {
      "q": "Aşı saklanan bir dolabın sıcaklığı 5 °C'den en fazla 3 °C sapmalıdır. Dolap çalıştırıldıktan t dakika sonra iç sıcaklık T(t) = 20 − 0,5t (°C) ile modelleniyor. Hangi zaman aralığında sıcaklık uygun aralıktadır?",
      "a": "Uygunluk koşulu |T − 5| ≤ 3'tür. T(t) = 20 − 0,5t yazılırsa `|15 − 0,5t| ≤ 3` olur:\n\n`−3 ≤ 15 − 0,5t ≤ 3 ⇒ −18 ≤ −0,5t ≤ −12 ⇒ 24 ≤ t ≤ 36`\n\n(−0,5'e bölerken eşitsizliklerin yönü değişti.) Sıcaklık **24. ve 36. dakikalar arasında** uygundur.\n\nKontrol: T(24) = 8 °C ve T(36) = 2 °C; ikisi de sınırdadır."
    },
    {
      "q": "|x + 1| ≥ 2x − 4 eşitsizliğinin çözüm kümesini bulunuz.",
      "a": "Kalıp: f(x) ≥ g(x) veya f(x) ≤ −g(x).\n\n- x + 1 ≥ 2x − 4 ⇒ x ≤ 5\n- x + 1 ≤ −2x + 4 ⇒ 3x ≤ 3 ⇒ x ≤ 1\n\n\"Veya\" bağlacı birleşim demektir: (−∞, 5] ∪ (−∞, 1] = **(−∞, 5]**.\n\nGrafikle kontrol: y = 2x − 4 doğrusu, V biçimli y = |x + 1| grafiğini yalnızca x = 5'te keser; x < 5 iken doğru V'nin altında kalır. x = 6 için 7 ≥ 8 sağlanmaz."
    }
  ],
  "quiz": [
    {
      "q": "|3x − 6| = 12 denkleminin kökler toplamı kaçtır?",
      "choices": [
        "2",
        "4",
        "6",
        "8",
        "12"
      ],
      "answer": 1,
      "why": "3x − 6 = 12 ⇒ x = 6 ya da 3x − 6 = −12 ⇒ x = −2. Kökler toplamı 6 + (−2) = 4."
    },
    {
      "q": "Bir ilaç fabrikasında tabletlerdeki etken madde miktarının 250 mg olması hedefleniyor ve bu değerden en fazla 4 mg sapmaya izin veriliyor. Kalite kontrolde ölçülen değerler 245, 247, 250, 252, 253 ve 254 mg olan altı tabletten kaç tanesi standarda uygundur?",
      "choices": [
        "1",
        "2",
        "3",
        "4",
        "5"
      ],
      "answer": 4,
      "why": "Uygunluk koşulu |x − 250| ≤ 4, yani 246 ≤ x ≤ 254'tür. 247, 250, 252, 253 ve 254 bu aralıktadır; 245 değildir. \"En fazla 4 mg\" ifadesi sınırın dâhil olduğunu gösterir; 254'ü dışarıda bırakan 4'ü bulur."
    },
    {
      "q": "|x − 4| = 2x + 1 denkleminin çözüm kümesi aşağıdakilerden hangisidir?",
      "choices": [
        "{−5, 1}",
        "{1}",
        "{−5}",
        "∅",
        "{1, 5}"
      ],
      "answer": 1,
      "why": "Koşul 2x + 1 ≥ 0, yani x ≥ −1/2. x − 4 = 2x + 1 ⇒ x = −5; koşulu sağlamaz (sağ taraf −9 olur). x − 4 = −2x − 1 ⇒ 3x = 3 ⇒ x = 1; koşulu sağlar ve |1 − 4| = 3 = 2 · 1 + 1. Ç = {1}."
    },
    {
      "q": "Düz bir sahil yolunda başlangıç noktası 0. km kabul ediliyor; bir çeşme 18. km'dedir. Ece, çeşmeye uzaklığı başlangıç noktasına uzaklığının 2 katı olan bir noktada durmak istiyor. Ece başlangıç noktasının ilerisinde olduğuna göre kaçıncı km'de durmalıdır?",
      "choices": [
        "6",
        "9",
        "12",
        "18",
        "36"
      ],
      "answer": 0,
      "why": "|x − 18| = 2x ve x ≥ 0. x − 18 = 2x ⇒ x = −18 (x ≥ 0 koşulunu sağlamaz). x − 18 = −2x ⇒ 3x = 18 ⇒ x = 6. Kontrol: çeşmeye uzaklık 12 km, başlangıca uzaklık 6 km."
    },
    {
      "q": "Bir kargo şirketi, 20 kg olarak beyan edilen paketleri tartıyor. Gerçek ağırlık x kg ile beyan edilen ağırlık arasındaki fark 1,5 kg'dan fazlaysa paket ek kontrole ayrılıyor. Ek kontrole ayrılan paketlerin ağırlıkları hangi kümeyle ifade edilir?",
      "choices": [
        "(18,5; 21,5)",
        "[18,5; 21,5]",
        "(0; 18,5) ∪ (21,5; ∞)",
        "(0; 18,5] ∪ [21,5; ∞)",
        "(21,5; ∞)"
      ],
      "answer": 2,
      "why": "Koşul |x − 20| > 1,5'tir: x − 20 > 1,5 veya x − 20 < −1,5 ⇒ x > 21,5 veya x < 18,5. Ağırlık pozitif olduğundan küme (0; 18,5) ∪ (21,5; ∞) olur. \"Fazla\" ifadesi uçları dışarıda bırakır."
    },
    {
      "q": "y = |x − 2| grafiği ile y = 3 doğrusu aynı düzlemde çiziliyor. |x − 2| < 3 eşitsizliğinin çözümü, V grafiğinin doğrunun altında kaldığı x değerleridir. Bu eşitsizliği sağlayan tam sayıların toplamı kaçtır?",
      "choices": [
        "5",
        "9",
        "10",
        "14",
        "15"
      ],
      "answer": 2,
      "why": "Grafikler x = −1 ve x = 5'te kesişir; arada V grafiği doğrunun altındadır: −1 < x < 5. Tam sayılar 0, 1, 2, 3, 4'tür; toplamları 10'dur. Uçlar açık olduğu için −1 ve 5 dâhil edilmez."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Mutlak Değerli Denklem ve Eşitsizlikler",
      "subtitle": "Uzaklıkla çöz, grafikle doğrula",
      "say": "Merhaba! Bu derste mutlak değerli denklem ve eşitsizlikleri çözeceğiz. Her birini önce bir uzaklık cümlesi gibi okuyacak, sonra hem cebirle hem de iki grafiğin konumuyla çözüp sonucu kontrol edeceğiz."
    },
    {
      "type": "compare",
      "title": "Küçüktür mü, büyüktür mü?",
      "left": {
        "label": "|f(x)| < k",
        "items": [
          "−k < f(x) < k",
          "Tek aralık: ve"
        ]
      },
      "right": {
        "label": "|f(x)| > k",
        "items": [
          "f(x) < −k veya f(x) > k",
          "İki parça: veya"
        ]
      },
      "say": "Mutlak değer k'den küçükse f x, eksi k ile k arasında kalır ve tek bir aralık bulunur. Mutlak değer k'den büyükse f x bu aralığın dışındadır; iki ayrı parça çıkar ve bunları veya bağlacıyla birleştiririz. Burada k pozitif bir sayıdır."
    },
    {
      "type": "bullets",
      "title": "k sıfır ya da negatifse",
      "items": [
        "|f(x)| = negatif ⇒ Ç = ∅",
        "|f(x)| < 0 ⇒ Ç = ∅",
        "|f(x)| > negatif ⇒ Ç = ℝ",
        "|f(x)| > 0 ⇒ kök hariç ℝ"
      ],
      "say": "Mutlak değer hiçbir zaman negatif olmaz. Bu yüzden negatif bir sayıya eşit ya da ondan küçük olamaz; çözüm kümesi boştur. Negatif bir sayıdan büyük olma koşulunu ise her gerçek sayı sağlar. Sıfırdan büyük olma koşulunu da içi sıfır yapan değer dışındaki her sayı sağlar."
    },
    {
      "type": "steps",
      "title": "|f(x)| = g(x) nasıl çözülür?",
      "items": [
        "Koşul: g(x) ≥ 0",
        "f(x) = g(x) veya f(x) = −g(x)",
        "Kökleri koşulda dene",
        "Uymayan kökü ele"
      ],
      "say": "Sağ tarafta bilinmeyen varsa önce sağ tarafın negatif olmaması gerektiğini yaz. Sonra iki denklemi ayrı ayrı çöz. Bulduğun her kökü bu koşulda dene; koşulu sağlamayan kök, çözüm kümesine alınmaz."
    },
    {
      "type": "example",
      "title": "Grafikle çözüm",
      "q": "|2x − 4| ≤ x + 1",
      "a": "Grafikler x = 1 ve x = 5'te kesişir; V altta ⇒ Ç = [1, 5]",
      "say": "V biçimli grafik ile doğruyu aynı düzlemde çizelim. İki grafik bir ve beşte kesişiyor. Bu iki nokta arasında V grafiği doğrunun altında kalıyor. Demek ki çözüm kümesi birden beşe kapalı aralık. Cebirsel çözüm de aynı sonucu verir."
    },
    {
      "type": "example",
      "title": "Tolerans",
      "q": "Paket 500 g, izin verilen sapma en fazla 8 g. Uygun ağırlıklar?",
      "a": "|x − 500| ≤ 8 ⇒ [492, 508]",
      "say": "Paketin ağırlığının beş yüz gramdan uzaklığı en fazla sekiz gram olmalı. Bu, x eksi beş yüzün mutlak değerinin sekizden küçük ya da sekize eşit olması demektir. Uygun ağırlıklar dört yüz doksan iki ile beş yüz sekiz gram arasındadır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "< ise ve, > ise veya",
        "Negatif k: ya ∅ ya ℝ",
        "|f(x)| = g(x): g(x) ≥ 0 kontrolü",
        "Sonucu grafikle ya da yerine koyarak doğrula"
      ],
      "say": "Özetleyelim: Küçüktür tek aralık, büyüktür iki parça verir. k negatifse çözüm ya boş küme ya da bütün gerçek sayılardır. Sağ tarafta bilinmeyen varsa koşulu kontrol et. Sonucu her zaman ikinci bir yolla doğrula. Haydi mini teste!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t2",
  "id": "mat-denklem-kurma",
  "title": "Doğrusal Denklem ve Eşitsizliklerle Problem Çözme",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Birinci dereceden denklem ve eşitsizlikleri çözmeyi, f(x) = g(x) denkleminin çözümünü iki doğrunun kesişimi olarak yorumlamayı, işaret tablosuyla eşitsizlik çözmeyi ve tarife, arz–talep gibi bağlamları modellemeyi öğreneceksin.",
  "goals": [
    "Birinci dereceden denklem ve eşitsizlikleri çözer; çözüm kümesini aralıkla yazar.",
    "Sözel ifadeleri ve tablo verilerini doğrusal denklem ya da eşitsizliğe dönüştürür.",
    "f(x) = g(x) denkleminin çözümünü iki doğrunun kesişimiyle, f(x) < 0 eşitsizliğini işaret tablosu ve grafikle ilişkilendirir.",
    "Çözümü yerine koyma ya da grafik gibi farklı bir stratejiyle doğrular ve modelin sınırlılıklarını değerlendirir."
  ],
  "outcomes": [
    {
      "code": "MAT.9.2.3",
      "text": "Doğrusal fonksiyonlarla ifade edilebilen denklem ve eşitsizlikler içeren problem çözebilme"
    }
  ],
  "sections": [
    {
      "h": "Birinci dereceden denklem",
      "body": "Bilinmeyenin en yüksek kuvveti 1 olan denklemlere **birinci dereceden denklem** denir: `ax + b = 0`. Eşitliğin iki tarafına aynı işlemi uygulayarak çözersin; a ≠ 0 ise tek çözüm `x = −b / a`'dır.\n\nÖrnek: 3(x − 2) + 5 = x + 9 ⇒ 3x − 1 = x + 9 ⇒ 2x = 10 ⇒ x = 5.\n\n| Durum | Sonuç |\n| --- | --- |\n| a ≠ 0 | Tek çözüm |\n| a = 0, b ≠ 0 | Çözüm yok (Ç = ∅) |\n| a = 0, b = 0 | Her gerçek sayı çözüm (Ç = ℝ) |\n\nParametreli soru: (m − 2)x = m + 1 denkleminin çözüm kümesi boşsa m − 2 = 0 ve m + 1 ≠ 0 olmalıdır; m = 2.\n\n> Dikkat: Paydalı denklemde her terimi paydaların EKOK'uyla çarp; paydası olmayan terimi unutma."
    },
    {
      "h": "Denklem: iki doğrunun kesişimi",
      "body": "`f(x) = g(x)` denklemi, iki doğrusal fonksiyonun **aynı değeri aldığı** x'i arar. Grafikte bu, iki doğrunun **kesişim noktasının** apsisidir.\n\nÖrnek: A tarifesi aylık 200 TL sabit + dakikası 2 TL, B tarifesi 120 TL sabit + dakikası 4 TL. A(x) = 200 + 2x ile B(x) = 120 + 4x eşitlenirse x = 40 bulunur. 40 dakikadan az konuşanlar için B'nin doğrusu altta kalır (B ucuz), fazla konuşanlar için A'nınki altta kalır. Eğimleri eşit, sabit terimleri farklı iki doğru paraleldir ve hiç kesişmez; bu, çözümü olmayan denklemin grafik karşılığıdır.\n\n**Piyasa dengesi:** Bir ürünün fiyatı p (TL), miktarı q (bin adet) olmak üzere talep doğrusu p = 120 − 2q, arz doğrusu p = 30 + q olsun. 120 − 2q = 30 + q ⇒ q = 30 ve p = 60. Doğruların kesişimi **denge fiyatını** (60 TL) verir."
    },
    {
      "h": "Eşitsizlik ve işaret tablosu",
      "body": "Eşitsizlik denklem gibi çözülür; tek fark, **negatif bir sayıyla çarpma ya da bölmede yön değişir**: 3 − 2x ≥ 11 ⇒ −2x ≥ 8 ⇒ x ≤ −4, Ç = (−∞, −4].\n\nf(x) = ax + b için f(x) < 0 ve f(x) > 0 eşitsizliklerini kök olan x = −b / a'ya göre bir işaret tablosuyla çözebilirsin: kökün sağında f(x), a ile aynı işaretlidir. f(x) = −2x + 6 için kök 3 ve a < 0 olduğundan f(x) > 0 ⇔ x < 3.\n\nf(x) < 0 aslında f(x) < g(x)'in özel hâlidir: g(x) = 0 fonksiyonunun grafiği x eksenidir. Yani f(x) < 0'ın çözümü, f'nin grafiğinin x ekseninin **altında** kaldığı x değerleridir. f(x) < g(x) için de f'nin doğrusunun g'ninkinin altında kaldığı bölgeye bakarsın.\n\nÇift taraflı eşitsizlikte işlem üç tarafa birden uygulanır: −1 < 2x + 3 ≤ 9 ⇒ −2 < x ≤ 3, Ç = (−2, 3]."
    },
    {
      "h": "Sözelden cebire: modelleme adımları",
      "body": "Problemlerin yarısı doğru çeviriyle çözülür: \"3 eksiğinin 2 katı\" 2(x − 3), \"2 katının 3 eksiği\" 2x − 3'tür; \"en az\" ≥, \"en çok\" ≤ demektir. Şu adımları izle:\n\n1. **Oku ve ayıkla:** Ne isteniyor, hangi nicelikler veriliyor?\n2. **Bilinmeyeni seç**, birimleri eşitle.\n3. **İlişkiyi yaz:** Denklem ya da eşitsizlik kur; tablo verilmişse sabit artışı (eğimi) ve başlangıç değerini oku.\n4. **Çöz ve kontrol et:** Sonucu yerine koy ya da grafikle doğrula.\n\nÖrnek: 630 kg kapasiteli bir asansöre 75 kg'lık bir görevli ve 18 kg'lık kolilerden x tane yüklenecek: 75 + 18x ≤ 630 ⇒ x ≤ 30,8… Koli sayısı tam sayı olduğundan en çok 30 koli taşınır."
    },
    {
      "h": "Modelin sınırlılıkları",
      "body": "Doğrusal model, değişimin sabit hızla sürdüğünü varsayar. Bir ağaçlandırma projesinde fidan sayısı her yıl 1.200 artıyorsa N(t) = 5.000 + 1.200t modeli kısa dönem için kullanışlıdır; ama arazi doldukça artış yavaşlar ve model gerçeği yansıtmaz. Bu yüzden çözümü bağlamda yorumla: kişi sayısı negatif, koli sayısı kesirli çıkamaz; tanım kümesini bağlama göre sınırla.\n\n> TYT'de nasıl sorulur? İki seçeneğin ücret tablosu ya da grafiği verilir; hangi kullanımdan sonra birinin daha avantajlı olduğu ya da bir sınırın aşılmaması için en büyük değer sorulur."
    }
  ],
  "keyPoints": [
    "ax + b = 0 (a ≠ 0) ⇒ x = −b / a; a = 0, b ≠ 0 ise Ç = ∅; a = b = 0 ise Ç = ℝ.",
    "Negatif sayıyla çarpma ya da bölmede eşitsizliğin yönü değişir.",
    "f(x) = g(x) denkleminin çözümü iki doğrunun kesişim noktasının apsisidir.",
    "f(x) < 0: grafiğin x ekseninin altında kaldığı x'ler; kökün sağında f(x), a ile aynı işaretlidir.",
    "Eğimleri eşit, sabitleri farklı iki doğru paraleldir; bu doğruları eşitleyen denklemin çözümü yoktur.",
    "\"En az\" ≥, \"en çok\" ≤; tam sayı istenen sorularda sınırı bağlama göre yuvarla.",
    "Modelleme: oku, bilinmeyeni seç, ilişkiyi yaz, çöz ve farklı bir yolla kontrol et."
  ],
  "pitfalls": [
    "Negatif sayıya bölerken eşitsizliğin yönünü çevirmeyi unutmak.",
    "\"3 eksiğinin 2 katı\" ile \"2 katının 3 eksiği\"ni karıştırmak.",
    "Paydalı denklemde paydası olmayan terimi EKOK'la çarpmamak.",
    "Kesişim noktasını bulduktan sonra hangi seçeneğin hangi aralıkta ucuz olduğunu ters yorumlamak.",
    "x ≤ 30,8 gibi bir sonucu bağlama bakmadan 31'e yuvarlamak."
  ],
  "examples": [
    {
      "q": "(x − 1) / 2 + (x + 2) / 3 = 6 denklemini çözünüz.",
      "a": "Paydaların EKOK'u 6'dır. Her terimi 6 ile çarp:\n\n`3(x − 1) + 2(x + 2) = 36`\n\n3x − 3 + 2x + 4 = 36 ⇒ 5x + 1 = 36 ⇒ 5x = 35 ⇒ x = 7.\n\nKontrol: (7 − 1) / 2 = 3 ve (7 + 2) / 3 = 3; toplam 6.\n\n> Sağ taraftaki 6'yı da 6 ile çarpmayı unutma; çoğu hata burada yapılır."
    },
    {
      "q": "Bir belediye iki elektrikli bisiklet kiralama seçeneği sunuyor: A seçeneğinde 40 TL açılış ücreti ve dakikası 3 TL, B seçeneğinde açılış ücreti olmadan dakikası 5 TL. Kaç dakikadan uzun sürüşlerde A seçeneği daha ucuzdur? Çözümü grafikle de yorumlayınız.",
      "a": "A(x) = 40 + 3x, B(x) = 5x. A'nın daha ucuz olması için:\n\n`40 + 3x < 5x ⇒ 40 < 2x ⇒ x > 20`\n\n**20 dakikadan uzun** sürüşlerde A ucuzdur.\n\nGrafik yorumu: A'nın doğrusu (0, 40) noktasından başlar ve eğimi 3'tür; B'nin doğrusu orijinden başlar, eğimi 5'tir. İki doğru (20, 100) noktasında kesişir. Bu noktanın sağında B'nin doğrusu daha dik olduğu için A'nınkinin üstüne çıkar.\n\nKontrol: x = 30 için A = 130 TL, B = 150 TL."
    }
  ],
  "quiz": [
    {
      "q": "(a − 3)x = a + 2 denkleminin çözüm kümesi boş küme olduğuna göre a kaçtır?",
      "choices": [
        "3",
        "−2",
        "2",
        "−3",
        "5"
      ],
      "answer": 0,
      "why": "Çözüm kümesinin boş olması için x'in katsayısı 0, sağ taraf 0'dan farklı olmalıdır. a − 3 = 0 ⇒ a = 3; bu durumda sağ taraf 5 ≠ 0 olur ve 0 · x = 5 hiçbir x için sağlanmaz. a = −2 için ise denklem −5x = 0 olur ve tek çözümü vardır."
    },
    {
      "q": "Bir otopark, ilk saat için 40 TL, sonraki her saat için 15 TL ücret alıyor. Aracını otoparkta bırakan Kerem 115 TL ödediğine göre aracını kaç saat bırakmıştır? (Ücret tam saatler üzerinden hesaplanıyor.)",
      "choices": [
        "2",
        "3",
        "4",
        "5",
        "6"
      ],
      "answer": 4,
      "why": "n saat için ücret 40 + 15(n − 1) olur. 40 + 15(n − 1) = 115 ⇒ 15(n − 1) = 75 ⇒ n − 1 = 5 ⇒ n = 6. 5 diyen, ilk saati saymayı unutmuştur."
    },
    {
      "q": "Bir pazarda domatesin kilogram fiyatı p (TL) iken günlük talep ve arz miktarları (ton) doğrusal olarak değişiyor:\n\n| p (TL) | 10 | 20 | 30 |\n| --- | --- | --- | --- |\n| Talep (ton) | 110 | 90 | 70 |\n| Arz (ton) | 5 | 20 | 35 |\n\nArz ile talebin eşit olduğu denge fiyatı kaç TL'dir?",
      "choices": [
        "30",
        "35",
        "40",
        "45",
        "50"
      ],
      "answer": 2,
      "why": "Talep her 10 TL'de 20 ton azalır: T(p) = 130 − 2p. Arz her 10 TL'de 15 ton artar: A(p) = 1,5p − 10. 130 − 2p = 1,5p − 10 ⇒ 140 = 3,5p ⇒ p = 40. Kontrol: T(40) = A(40) = 50 ton."
    },
    {
      "q": "f(x) = −3x + 12 olduğuna göre f(x) ≥ 0 eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      "choices": [
        "(−∞, 4]",
        "[4, ∞)",
        "(−∞, 4)",
        "(4, ∞)",
        "(−∞, −4]"
      ],
      "answer": 0,
      "why": "Kök x = 4'tür. a = −3 < 0 olduğundan kökün sağında f negatif, solunda pozitiftir. Eşitlik de istendiği için kök dâhildir: (−∞, 4]. Cebirsel olarak −3x ≥ −12 ⇒ x ≤ 4 (−3'e bölünce yön değişir)."
    },
    {
      "q": "Bir şehirdeki iki bisiklet paylaşım uygulamasından A, aylık 200 TL abonelik ücreti ve kilometre başına 2 TL; B ise abonelik ücreti almadan kilometre başına 6 TL alıyor. Bir ayda kaç kilometre yol gidildiğinde iki uygulamanın toplam ücreti eşit olur?",
      "choices": [
        "25",
        "40",
        "45",
        "50",
        "100"
      ],
      "answer": 3,
      "why": "x km için A'nın ücreti 200 + 2x, B'nin ücreti 6x olur. 200 + 2x = 6x ⇒ 4x = 200 ⇒ x = 50. Grafikte iki doğru x = 50'de kesişir; 50 km'den az yolda B, fazla yolda A daha ucuzdur."
    },
    {
      "q": "Bir kargo firması, en, boy ve yükseklik toplamı 150 cm'yi geçmeyen paketleri standart tarifeden gönderiyor. Eni 40 cm olan ve boyu yüksekliğinin 2 katı olan bir paketin standart tarifeden gönderilebilmesi için yüksekliği en çok kaç santimetre olabilir? (Yükseklik tam sayıdır.)",
      "choices": [
        "36",
        "37",
        "38",
        "40",
        "55"
      ],
      "answer": 0,
      "why": "40 + 2h + h ≤ 150 ⇒ 3h ≤ 110 ⇒ h ≤ 36,6…. Yükseklik tam sayı olduğundan en çok 36 cm'dir. 37 cm için toplam 40 + 74 + 37 = 151 cm olur ve sınır aşılır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Denklem ve Eşitsizlikler",
      "subtitle": "Sözcüklerden doğrulara",
      "say": "Merhaba! Bu derste birinci dereceden denklem ve eşitsizlikleri çözmeyi, bir problemi denkleme çevirmeyi ve çözümü iki doğrunun kesişimi olarak görmeyi öğreneceğiz. Tarife karşılaştırmasından piyasa dengesine kadar gerçek durumları modelleyeceğiz."
    },
    {
      "type": "formula",
      "title": "Temel biçim",
      "formula": "ax + b = 0  ⇒  x = −b / a",
      "note": "a = 0 ise: çözüm yok ya da Ç = ℝ",
      "say": "Birinci dereceden bir denklemi a çarpı x artı b eşittir sıfır biçimine getirebiliriz. a sıfırdan farklıysa tek çözüm vardır: eksi b bölü a. a sıfırsa ya hiç çözüm yoktur ya da her gerçek sayı çözümdür."
    },
    {
      "type": "example",
      "title": "Kesişim = eşitlik",
      "q": "A: 200 + 2x, B: 120 + 4x. Hangi x'te eşit?",
      "a": "200 + 2x = 120 + 4x ⇒ x = 40; doğrular (40, 280)'de kesişir",
      "say": "İki tarifeyi eşitlediğimizde x kırk çıkar. Grafikte bu, iki doğrunun kesiştiği noktadır. Kırktan az kullanımda B'nin doğrusu altta kalır ve B ucuzdur; kırktan fazla kullanımda ise A'nın doğrusu altta kalır."
    },
    {
      "type": "compare",
      "title": "Denklem mi, eşitsizlik mi?",
      "left": {
        "label": "Denklem",
        "items": [
          "f(x) = g(x)",
          "Kesişim noktası",
          "Genellikle tek çözüm"
        ]
      },
      "right": {
        "label": "Eşitsizlik",
        "items": [
          "f(x) < g(x)",
          "Bir doğrunun altta kaldığı bölge",
          "Çözüm bir aralık"
        ]
      },
      "say": "Denklem, iki fonksiyonun eşit olduğu noktayı arar ve grafikte kesişim noktasına karşılık gelir. Eşitsizlik ise bir doğrunun diğerinin altında ya da üstünde kaldığı bölgeyi arar; bu yüzden çözümü bir aralıktır. Negatif sayıyla çarparken yönü çevirmeyi unutma."
    },
    {
      "type": "bullets",
      "title": "İşaret tablosu",
      "items": [
        "Kökü bul: x = −b / a",
        "Kökün sağında f, a ile aynı işaretli",
        "f(x) < 0: grafik x ekseninin altında"
      ],
      "say": "Bir doğrusal fonksiyonun ne zaman negatif olduğunu bulmak için önce kökünü buluruz. Kökün sağında fonksiyon, a ile aynı işaretlidir. f x sıfırdan küçük demek, grafiğin x ekseninin altında kalması demektir."
    },
    {
      "type": "steps",
      "title": "Modelleme adımları",
      "items": [
        "Oku ve istenen niceliği belirle",
        "Bilinmeyeni seç",
        "Denklem ya da eşitsizlik kur",
        "Çöz, farklı yolla kontrol et"
      ],
      "say": "Her problemde aynı adımları izle. Ne istendiğini belirle, bilinmeyene bir harf ver ve ilişkiyi denklem ya da eşitsizlik olarak yaz. Çözdükten sonra sonucu yerine koyarak ya da grafikle kontrol et ve bağlamda anlamlı olup olmadığını sorgula."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "x = −b / a",
        "Kesişim noktası = denklemin çözümü",
        "Negatifle çarp: yön değişir",
        "Sonucu bağlamda yorumla"
      ],
      "say": "Özetleyelim: Birinci dereceden denklemin çözümü eksi b bölü a'dır. İki doğrunun kesişimi denklemin çözümünü, altta kalan bölge eşitsizliğin çözümünü gösterir. Negatif sayıyla çarparken yönü çevir ve sonucu bağlamda yorumla. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t2",
  "id": "mat-oran-oranti",
  "title": "Oran-Orantı ve Doğrusal İlişki",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Oran ve orantıyı, doğru orantıyı orijinden geçen y = kx doğrusu olarak, ters orantıyı x · y = k ilişkisi olarak; ardışık oranları, paylaştırmayı, bileşik orantıyı ve ölçeği günlük hayat bağlamlarında öğreneceksin.",
  "goals": [
    "Oran ve orantıyı ayırt eder, orantının özelliklerini kullanır.",
    "Doğru orantıyı tablo, grafik ve y = kx cebirsel temsiliyle ifade eder; orantı sabitini eğim olarak yorumlar.",
    "Ters orantıyı x · y = k ilişkisiyle tanır ve grafiğinin doğru olmadığını açıklar.",
    "Ardışık oran, paylaştırma, bileşik orantı ve ölçek problemlerini çözer."
  ],
  "outcomes": [
    {
      "code": "MAT.9.2.3",
      "text": "Doğrusal fonksiyonlarla ifade edilebilen denklem ve eşitsizlikler içeren problem çözebilme"
    }
  ],
  "basis": "9. sınıf 2. Tema 'Temel Kabuller': doğru orantılı iki çokluk arasındaki ilişkiyi fonksiyon olarak ifade edebilme ortaokulda kazanılmış kabul edilir; ters orantı 10. sınıfta rasyonel referans fonksiyonla (MAT.10.4.4) modellenir. TYT'de bağlam problemi olarak her yıl sorulur.",
  "sections": [
    {
      "h": "Oran ve orantı",
      "body": "Aynı birimle ölçülebilen iki çokluğun bölümüne **oran** denir: a/b (b ≠ 0). Oranın birimi yoktur. Farklı birimli çoklukların bölümü (km/sa, TL/kg) ise hız ya da birim fiyat gibi birimi olan bir büyüklüktür.\n\nİki ya da daha fazla oranın eşitliğine **orantı** denir:\n\n`a/b = c/d ⇒ a · d = b · c` (içler çarpımı dışlar çarpımına eşittir)\n\na/b = c/d = k ise pay ve paydalar toplanabilir: `(a + c) / (b + d) = k`.\n\nÖrnek: a/3 = b/5 ve a + b = 24 ise a = 3k, b = 5k yazılır: 8k = 24 ⇒ k = 3, a = 9, b = 15."
    },
    {
      "h": "Doğru orantı: orijinden geçen doğru",
      "body": "İki çokluktan biri kaç katına çıkarsa diğeri de aynı katına çıkıyorsa bu çokluklar **doğru orantılıdır**: `y = k · x` (k: orantı sabiti). Bu, sabit terimi 0 olan bir doğrusal fonksiyondur; grafiği **orijinden geçen bir doğrudur** ve **eğimi k'dir**.\n\n| Benzin (L) | 0 | 10 | 25 | 40 |\n| --- | --- | --- | --- | --- |\n| Tutar (TL) | 0 | 450 | 1.125 | 1.800 |\n\nTablonun her sütununda tutar / litre = 45 olduğundan ilişki y = 45x'tir; 45 TL birim fiyattır. Tablo, grafik ve cebir aynı bilgiyi üç ayrı dille söyler.\n\n> Dikkat: Birlikte artmak doğru orantı için yetmez. Açılış ücreti olan bir taksi tarifesi (y = 30x + 70) doğrusaldır ama orijinden geçmez; y / x sabit olmadığı için doğru orantı değildir."
    },
    {
      "h": "Ters orantı: çarpım sabit",
      "body": "Biri kaç katına çıkarsa diğeri aynı sayıya bölünüyorsa çokluklar **ters orantılıdır**: `x · y = k` ya da `y = k / x`. İşçi sayısı ile işin bitme süresi, sabit bir yolda hız ile süre ters orantılıdır: 6 işçinin 20 günde bitirdiği işi aynı hızda çalışan 8 işçi 6 · 20 / 8 = 15 günde bitirir.\n\nTers orantının grafiği **doğru değildir**: (1, 12), (2, 6), (3, 4), (4, 3), (6, 2) noktaları, eksenlere giderek yaklaşan bir eğri üzerindedir. Bu eğriyi 10. sınıfta rasyonel fonksiyon olarak ayrıntılı inceleyeceksin.\n\nBir çokluk biriyle doğru, diğeriyle ters orantılıysa tek denklemde yazılır: x, y ile doğru, z ile ters orantılıysa `x = k · y / z` olur."
    },
    {
      "h": "Ardışık oranlar ve paylaştırma",
      "body": "a/b = 2/3 ve b/c = 4/5 gibi ortak terimli oranlar birleştirilirken ortak terim (b) eşitlenir: a/b = 8/12 ve b/c = 12/15 ⇒ `a : b : c = 8 : 12 : 15`.\n\n**Orantılı paylaştırma:** Bir miktar 2, 3 ve 5 ile doğru orantılı paylaştırılırsa paylar 2k, 3k ve 5k olur. 3, 4 ve 6 ile ters orantılı paylaştırılırsa paylar k/3, k/4 ve k/6 olur; 12 ile çarpınca oran 4 : 3 : 2'ye döner. 900 TL bu şekilde paylaştırılırsa 9 birim = 900 TL ⇒ paylar 400, 300 ve 200 TL olur."
    },
    {
      "h": "Bileşik orantı ve ölçek",
      "body": "İkiden fazla çokluk değişiyorsa her birinin sonuçla doğru mu ters mi orantılı olduğuna ayrı ayrı bak: `(çalışan sayısı · günlük saat · gün) / yapılan iş = sabit`. 5 makine günde 8 saat çalışarak 4 günde 2000 parça üretiyorsa 4 makine günde 10 saat çalışarak 6 günde (5 · 8 · 4) / 2000 = (4 · 10 · 6) / x ⇒ x = 3000 parça üretir.\n\n**Ölçek**, çizim uzunluğu ile gerçek uzunluk arasındaki doğru orantının sabitidir. 1 : 50.000 ölçekli haritada 3 cm, gerçekte 150.000 cm = 1,5 km'dir. Tarif ölçekleme, döviz çevirme ve yakıt tüketimi (100 km'de 6 L yakan araç 350 km'de 21 L yakar) aynı mantıkla çözülür.\n\n> TYT'de nasıl sorulur? Bir tablo verilir; oranın mı çarpımın mı sabit kaldığına bakarak orantının türünü belirlemen ve eksik değeri bulman istenir."
    }
  ],
  "keyPoints": [
    "Oran, aynı birimli çoklukların bölümüdür; a/b = c/d ⇒ a · d = b · c.",
    "a/b = c/d = k ⇒ (a + c)/(b + d) = k.",
    "Doğru orantı: y = kx; grafiği orijinden geçen doğru, eğimi k.",
    "Ters orantı: x · y = k; grafiği doğru değildir, biri 2 katına çıkınca diğeri yarıya iner.",
    "Doğrusal ama orijinden geçmeyen ilişki (y = ax + b, b ≠ 0) doğru orantı değildir.",
    "Ardışık oranlarda ortak terimi eşitle; ters orantılı paylaştırmada paylar k/a, k/b, k/c'dir.",
    "Bileşik orantıda her çokluğun sonuçla ilişkisini ayrı belirle.",
    "Ölçek = çizim uzunluğu / gerçek uzunluk; birimleri eşitlemeyi unutma."
  ],
  "pitfalls": [
    "Artan her ilişkiyi doğru orantı sanmak (y = 2x + 5 doğru orantı değildir).",
    "Ters orantılı paylaştırmada 3, 4, 6 sayılarını doğrudan pay olarak almak.",
    "Ardışık oranları ortak terimi eşitlemeden birleştirmek.",
    "İşçi problemlerinde işçi sayısı ile süreyi doğru orantılı kurmak.",
    "Harita ölçeğinde birim dönüşümünü (cm → km) atlamak."
  ],
  "examples": [
    {
      "q": "x, y ile doğru, z ile ters orantılıdır. y = 6 ve z = 4 iken x = 9'dur. Buna göre y = 10 ve z = 5 iken x kaçtır?",
      "a": "Bağıntı: x = k · y / z.\n\n9 = k · 6 / 4 ⇒ k = 6.\n\nYeni değerler: x = 6 · 10 / 5 = 12."
    },
    {
      "q": "a/b = 3/4, b/c = 6/5 ve a + b + c = 124 olduğuna göre c kaçtır?",
      "a": "Ortak terim b'yi eşitle: a/b = 3/4 = 9/12 ve b/c = 6/5 = 12/10.\n\na : b : c = 9 : 12 : 10 ⇒ a = 9k, b = 12k, c = 10k.\n\n31k = 124 ⇒ k = 4 ⇒ c = 40. (Kontrol: a = 36, b = 48; 36/48 = 3/4 ve 48/40 = 6/5.)"
    }
  ],
  "quiz": [
    {
      "q": "Bir kek tarifi 4 kişilik olarak 300 g un, 3 yumurta ve 240 ml süt içeriyor. Aynı tarif 10 kişilik hazırlanırsa kaç mililitre süt gerekir?",
      "choices": [
        "480",
        "600",
        "640",
        "720",
        "960"
      ],
      "answer": 1,
      "why": "Malzeme miktarı kişi sayısıyla doğru orantılıdır: 240 / 4 = x / 10 ⇒ x = 600 ml. Kişi başına 60 ml süt düşer."
    },
    {
      "q": "Bir öğrenci aynı yolu farklı hızlarla gidip süreleri tabloya yazıyor:\n\n| hız (km/sa) | 30 | 40 | 60 | 90 |\n| --- | --- | --- | --- | --- |\n| süre (dk) | 72 | 54 | a | b |\n\nBuna göre a + b toplamı kaçtır?",
      "choices": [
        "60",
        "64",
        "72",
        "84",
        "90"
      ],
      "answer": 0,
      "why": "Yol sabit olduğundan hız ile süre ters orantılıdır: hız · süre = 30 · 72 = 40 · 54 = 2160. a = 2160 / 60 = 36 ve b = 2160 / 90 = 24 ⇒ a + b = 60."
    },
    {
      "q": "Bir öğrenci iki nicelik arasındaki ilişkiyi incelemek için beş farklı deneyde (x, y) ölçüm çiftleri kaydediyor. Aşağıdaki ölçümlerden hangisi doğru orantılı iki niceliğe ait olabilir?",
      "choices": [
        "(1, 12), (2, 6), (4, 3)",
        "(1, 5), (2, 7), (4, 11)",
        "(1, 1), (2, 4), (3, 9)",
        "(2, 7), (4, 14), (6, 21)",
        "(2, 5), (4, 9), (6, 13)"
      ],
      "answer": 3,
      "why": "Doğru orantıda y / x sabittir: 7/2 = 14/4 = 21/6 = 3,5. İlk seçenekte çarpım sabittir (ters orantı). İkinci ve son seçenekler doğrusaldır ama orijinden geçmez (y = 2x + 3 ve y = 2x + 1). Üçüncüde y = x²'dir."
    },
    {
      "q": "Bir pastanede satılan kurabiyenin kütlesi (g) ile fiyatı (TL) arasındaki ilişkinin grafiği orijinden geçen bir doğrudur ve bu doğru (250, 90) noktasından geçmektedir. Buna göre 1,5 kg kurabiye kaç TL'dir?",
      "choices": [
        "360",
        "450",
        "540",
        "600",
        "720"
      ],
      "answer": 2,
      "why": "Orijinden geçen doğru doğru orantıdır; eğim k = 90 / 250 = 0,36 TL/g. 1,5 kg = 1500 g ⇒ 1500 · 0,36 = 540 TL."
    },
    {
      "q": "Ölçeği 1 : 200.000 olan bir haritada iki köy arasındaki uzaklık 4,5 cm'dir. Saatte 60 km sabit hızla giden bir araç bu iki köy arasını kaç dakikada alır?",
      "choices": [
        "6",
        "9",
        "12",
        "15",
        "18"
      ],
      "answer": 1,
      "why": "Gerçek uzaklık 4,5 · 200.000 = 900.000 cm = 9 km'dir. 60 km/sa hız dakikada 1 km demektir; 9 km 9 dakikada alınır."
    },
    {
      "q": "12 boyacı günde 6 saat çalışarak bir binanın 4 katını 15 günde boyuyor. Aynı hızda çalışan 10 boyacı günde 9 saat çalışarak aynı binanın kalan 6 katını kaç günde boyar?",
      "choices": [
        "12",
        "15",
        "16",
        "18",
        "20"
      ],
      "answer": 3,
      "why": "Bir katı boyamak için gereken emek: 12 · 6 · 15 / 4 = 270 boyacı·saat. 6 kat için 6 · 270 = 1620 boyacı·saat gerekir. Günde 10 · 9 = 90 boyacı·saat çalışıldığından 1620 / 90 = 18 gün."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Oran-Orantı",
      "subtitle": "Birlikte değişen nicelikler",
      "say": "Merhaba! Bu derste oran ve orantıyı, doğru ve ters orantıyı ve bileşik orantıyı öğreneceğiz. Doğru orantının aslında orijinden geçen bir doğru olduğunu görecek, tarif ölçeklemekten harita okumaya kadar gerçek durumlara uygulayacağız."
    },
    {
      "type": "formula",
      "title": "Orantının temel özelliği",
      "formula": "a/b = c/d ⇒ a · d = b · c",
      "note": "a/b = c/d = k ⇒ (a + c)/(b + d) = k",
      "say": "İki oranın eşitliğine orantı denir. Orantıda içler çarpımı dışlar çarpımına eşittir. Oranlar eşitse payları kendi aralarında, paydaları kendi aralarında toplayarak da aynı oranı elde ederiz; bu kısa yol bilinmeyenleri hızla bulmamızı sağlar."
    },
    {
      "type": "compare",
      "title": "Doğru mu, ters mi?",
      "left": {
        "label": "Doğru orantı",
        "items": [
          "y = kx, oran sabit",
          "Orijinden geçen doğru",
          "Eğim = k"
        ]
      },
      "right": {
        "label": "Ters orantı",
        "items": [
          "x · y = k, çarpım sabit",
          "Grafik doğru değil",
          "İşçi–süre, hız–zaman"
        ]
      },
      "say": "Doğru orantıda iki çokluğun oranı sabittir; grafiği orijinden geçen bir doğrudur ve eğimi orantı sabitine eşittir. Ters orantıda ise çarpım sabittir; grafiği bir doğru değil, eksenlere yaklaşan bir eğridir. İşçi sayısı artınca işin bitme süresi aynı oranda kısalır."
    },
    {
      "type": "bullets",
      "title": "Doğru orantı tuzağı",
      "items": [
        "Artan her ilişki doğru orantı değildir",
        "y = 2x + 5 doğru orantı değil",
        "Kontrol: y / x sabit mi?"
      ],
      "say": "Biri artarken diğerinin de artması doğru orantı için yetmez. Açılış ücreti olan bir taksi tarifesinde yol ile ücret birlikte artar ama grafik orijinden geçmez ve oran sabit değildir. Her zaman oranın sabit kalıp kalmadığını kontrol et."
    },
    {
      "type": "example",
      "title": "Bileşik orantı",
      "q": "5 makine, günde 8 saat, 4 günde 2000 parça üretiyor. 4 makine, günde 10 saat, 6 günde kaç parça üretir?",
      "a": "(5 · 8 · 4) / 2000 = (4 · 10 · 6) / x ⇒ x = 3000",
      "say": "Üretilen parça sayısı; makine sayısı, günlük çalışma saati ve gün sayısıyla doğru orantılıdır. Bu üçünün çarpımının üretime oranı sabittir. Eşitliği kurup çözünce üç bin parça buluruz."
    },
    {
      "type": "example",
      "title": "Harita ölçeği",
      "q": "1 : 50.000 ölçekli haritada 3 cm gerçekte kaç km?",
      "a": "3 · 50.000 = 150.000 cm = 1,5 km",
      "say": "Ölçek, haritadaki bir santimetrenin gerçekte elli bin santimetreye karşılık geldiğini söyler. Üç santimetre, yüz elli bin santimetre eder. Santimetreyi kilometreye çevirmek için yüz bine böleriz ve bir buçuk kilometre buluruz."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Doğru orantı: y = kx, orijinden geçen doğru",
        "Ters orantı: çarpım sabit",
        "Ardışık oranlarda ortak terimi eşitle",
        "Bileşik orantıda her çokluğa ayrı bak"
      ],
      "say": "Özetleyelim: Doğru orantıda oran sabittir ve grafik orijinden geçen bir doğrudur. Ters orantıda çarpım sabittir. Ardışık oranlarda ortak terimi eşitle. Bileşik orantıda her çokluğun sonucu nasıl etkilediğini ayrı ayrı düşün. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t2",
  "id": "mat-sayi-kesir-problemleri",
  "title": "Sayı ve Kesir Problemleri",
  "minutes": 45,
  "level": 2,
  "freq": 3,
  "summary": "Sayı problemlerinde bilinmeyen seçmeyi, bir bütünün kesirli parçalarıyla çalışmayı ve \"kalanın kesri\" tuzağını harçlık, depo ve bütçe gibi gerçek bağlamlarla öğreneceksin.",
  "goals": [
    "Sayılar arasındaki kat, fark ve toplam ilişkilerini doğrusal denklemle ifade eder.",
    "Bütünün kesri ile kalanın kesrini ayırt ederek hesaplar.",
    "Bütüne paydaların EKOK'u kadar birim vererek kesir problemlerini sadeleştirir.",
    "Kesirli ilişkileri harcama, depo ve bütçe gibi bağlamlarda yorumlar ve sonucu bağlamda kontrol eder."
  ],
  "outcomes": [
    {
      "code": "MAT.9.2.3",
      "text": "Doğrusal fonksiyonlarla ifade edilebilen denklem ve eşitsizlikler içeren problem çözebilme"
    }
  ],
  "basis": "Programda ayrı çıktı değildir; MAT.9.2.3 kapsamında doğrusal denklem/eşitsizlikle modellenen bağlam problemi olarak işlenir (9. sınıf 2. Tema uygulamaları: ekonomi, fizik bağlamlı gerçek yaşam problemleri). TYT'de her yıl sorulur.",
  "sections": [
    {
      "h": "Sayı problemlerinde bilinmeyen seçimi",
      "body": "Sayı ve kesir problemleri, doğrusal denklemle modellemenin en temel uygulamasıdır. Her soruda aynı döngüyü izle: **bilinmeyeni seç → doğrusal denklem kur → çöz → sonucu bağlamda kontrol et.**\n\nSayı problemlerinde iki ya da daha fazla sayı arasındaki ilişki verilir. En küçük parçaya x demek çoğu zaman en kolay yoldur. Örnek: İki sayıdan biri diğerinin 3 katından 4 fazladır, toplamları 52'dir. Küçük sayıya x dersen büyük sayı 3x + 4 olur: x + 3x + 4 = 52 ⇒ 4x = 48 ⇒ x = 12. Büyük sayı 40'tır.\n\nİki sayının toplamı ve farkı verildiğinde denklem kurmadan da sonuca gidebilirsin:\n\n`büyük = (toplam + fark) / 2`, `küçük = (toplam − fark) / 2`\n\n**Ardışık sayılar** da aynı modelle çözülür: Ardışık üç tek sayının toplamı 51 ise sayılar x, x + 2, x + 4 olur: 3x + 6 = 51 ⇒ x = 15; sayılar 15, 17 ve 19'dur."
    },
    {
      "h": "Bütünün kesri ve kalanın kesri",
      "body": "Kesir problemlerinin en önemli ayrıntısı, kesrin **neyin** kesri olduğudur.\n\n- \"Paranın 1/3'ünü harcadı\" ⇒ bütünün 1/3'ü gider, 2/3'ü kalır.\n- \"**Kalan** paranın 1/4'ünü harcadı\" ⇒ 2/3'ün 1/4'ü, yani 2/12 = 1/6 gider. Geriye 2/3 − 1/6 = 1/2 kalır.\n\nArt arda gelen \"kalanın\" ifadelerinde kalan oranları **çarparak** ilerlemek hızlıdır: 1/3'ü harcanıp kalanın 1/4'ü harcanırsa kalan `2/3 · 3/4 = 1/2` olur.\n\n> Dikkat: \"Kalanın\" sözcüğü yoksa her kesir bütüne aittir. 1/3 ve 1/4 harcandıysa kalan 1 − 1/3 − 1/4 = 5/12'dir."
    },
    {
      "h": "Bütüne uygun sayı vermek",
      "body": "Kesirlerle uğraşmamak için bütüne paydaların EKOK'u kadar birim verebilirsin. Paydalar 3 ve 4 ise bütüne 12 birim de. Sonra her adımı tam sayılarla izle ve en sonda bilinen gerçek değeri birime oranla.\n\nÖrnek: Bir öğrenci harçlığının 2/5'ini kitaba, kalanın 1/3'ünü ulaşıma harcıyor ve geriye 240 TL kalıyor. Harçlık 15 birim olsun: kitaba 6 birim gider, kalan 9 birimin 1/3'ü olan 3 birim ulaşıma gider, geriye 6 birim kalır. 6 birim 240 TL ise 1 birim 40 TL, harçlık 15 · 40 = 600 TL'dir."
    },
    {
      "h": "Doluluk ve depo soruları",
      "body": "Kesir problemlerinin sevilen bir türü, bir kabın belli bir kesrinin dolu olduğu durumlardır. Burada **kesirdeki değişim ile miktardaki değişim** eşleştirilir.\n\nÖrnek: Bir su deposunun 3/4'ü doludur. Depodan 140 litre su kullanılınca deponun 2/5'i dolu kalıyor. Kullanılan kısım deponun 3/4 − 2/5 = 15/20 − 8/20 = 7/20'sidir. 7/20'si 140 litre ise 1/20'si 20 litre, deponun tamamı 400 litredir.\n\nAynı mantık telefon şarjı, yakıt deposu ve okul bütçesi gibi bağlamlarda da geçerlidir: kullanılan miktar, iki kesrin **farkına** karşılık gelir; yeni kesre değil."
    },
    {
      "h": "TYT'de nasıl sorulur?",
      "body": "Yeni nesil sorularda kesirler çoğu zaman bir görselde (boyanmış kutucuklar, parçalara bölünmüş bir şerit) ya da bir harcama tablosunda verilir. Bu durumda önce bütünü belirle, sonra her bilginin bütüne mi kalana mı ait olduğunu işaretle.\n\nSık çıkan kalıplar:\n\n- \"Bir sayının 2/3'ü ile 1/2'sinin farkı 8\" ⇒ x · (2/3 − 1/2) = 8 ⇒ x / 6 = 8 ⇒ x = 48.\n- \"Kesrin payına ve paydasına aynı sayı eklendiğinde\" türü sorularda yeni kesri yazıp içler dışlar çarpımı yap.\n\n> İpucu: Cevap olarak bütün mü, harcanan kısım mı, kalan mı istendiğini soru kökünden bir kez daha oku."
    }
  ],
  "keyPoints": [
    "Modelleme döngüsü: bilinmeyeni seç, doğrusal denklem kur, çöz, bağlamda kontrol et.",
    "Büyük sayı = (toplam + fark) / 2, küçük sayı = (toplam − fark) / 2.",
    "Ardışık tek ya da çift sayılar x, x + 2, x + 4 diye yazılır.",
    "\"Kalanın\" ifadesi yoksa her kesir bütüne aittir.",
    "Art arda \"kalanın\" kesirlerinde kalan oranlar çarpılır: 1/3 ve kalanın 1/4'ü harcanırsa 2/3 · 3/4 = 1/2 kalır.",
    "Bütüne paydaların EKOK'u kadar birim vermek kesirlerden kurtarır.",
    "Doluluk sorularında kullanılan miktar, iki kesrin farkına karşılık gelir.",
    "Bir sayının a/b'si x · a/b; a/b'si k olan sayı k · b/a'dır."
  ],
  "pitfalls": [
    "\"Kalanın 1/4'ü\"nü bütünün 1/4'ü gibi hesaplamak.",
    "Soruda istenen bütünken kalan ya da harcanan miktarı işaretlemek.",
    "Doluluk sorusunda kullanılan miktarı yeni kesre eşitlemek.",
    "Bütüne birim verirken paydaların EKOK'unu değil, rastgele bir sayıyı seçip kesirli birimlerle uğraşmak."
  ],
  "examples": [
    {
      "q": "Bir okulun gezi bütçesinin 1/4'ü ulaşıma, kalanın 2/3'ü konaklamaya ayrılıyor. Geriye kalan 7.500 TL yemeğe ayrıldığına göre gezi bütçesi kaç TL'dir?",
      "a": "Bütçe 12 birim olsun (4 ve 3'ün EKOK'u).\n\n- Ulaşım: 12'nin 1/4'ü 3 birim; kalan 9 birim.\n- Konaklama: 9'un 2/3'ü 6 birim; kalan 3 birim.\n\n3 birim 7.500 TL ⇒ 1 birim 2.500 TL ⇒ bütçe 12 · 2.500 = **30.000 TL**.\n\nKısa yol: kalan oran `3/4 · 1/3 = 1/4`; bütçenin 1/4'ü 7.500 TL ise bütçe 30.000 TL'dir."
    }
  ],
  "quiz": [
    {
      "q": "Toplamları 64, farkları 18 olan iki sayıdan büyüğü kaçtır?",
      "choices": [
        "23",
        "41",
        "46",
        "32",
        "37"
      ],
      "answer": 1,
      "why": "Büyük sayı = (64 + 18) / 2 = 41, küçük sayı = (64 − 18) / 2 = 23. 23 küçük sayıdır."
    },
    {
      "q": "Bir sayının 3/5'i ile 1/3'ünün farkı 12'dir. Bu sayı kaçtır?",
      "choices": [
        "30",
        "36",
        "40",
        "45",
        "60"
      ],
      "answer": 3,
      "why": "x · (3/5 − 1/3) = 12 ⇒ x · (9/15 − 5/15) = 12 ⇒ 4x / 15 = 12 ⇒ x = 45."
    },
    {
      "q": "Bir elektrikli otomobilin bataryasının 5/6'sı doludur. Araç 180 km yol gittikten sonra bataryanın 1/3'ü dolu kalıyor. Araç her kilometrede bataryanın aynı miktarını harcadığına göre bataryası tam doluyken en çok kaç km yol gidebilir?",
      "choices": [
        "360",
        "300",
        "270",
        "400",
        "540"
      ],
      "answer": 0,
      "why": "Harcanan kısım 5/6 − 1/3 = 5/6 − 2/6 = 1/2'dir. Bataryanın yarısı 180 km'ye yetiyorsa tamamı 360 km'ye yeter. 270 diyen, 180 km'yi harcanan kısma (1/2) değil, boş kalan kısma (2/3) bağlamıştır; 540 diyen ise 180 km'yi yeni kesre (1/3) eşitlemiştir."
    },
    {
      "q": "Bir öğrenci ilk gün kitabın 1/4'ünü, ikinci gün kalan sayfaların 2/5'ini okuyor. Geriye 135 sayfa kaldığına göre kitap kaç sayfadır?",
      "choices": [
        "240",
        "250",
        "270",
        "280",
        "300"
      ],
      "answer": 4,
      "why": "Kalan oran 3/4 · 3/5 = 9/20'dir. Kitabın 9/20'si 135 sayfa ise 1/20'si 15 sayfa, tamamı 300 sayfadır. Kontrol: 300'ün 1/4'ü 75; kalan 225'in 2/5'i 90; geriye 135 kalır."
    },
    {
      "q": "Bir ailenin aylık gelirinden yaptığı harcamalar sırasıyla tabloda verilmiştir.\n\n| Sıra | Harcama | Miktar |\n| --- | --- | --- |\n| 1 | Kira | Gelirin 1/3'ü |\n| 2 | Mutfak | Kalan paranın 1/4'ü |\n| 3 | Faturalar | Kalan paranın 1/5'i |\n\nBu harcamalardan sonra geriye 12.000 TL kaldığına göre ailenin aylık geliri kaç TL'dir?",
      "choices": [
        "24.000",
        "27.000",
        "30.000",
        "36.000",
        "40.000"
      ],
      "answer": 2,
      "why": "Her adımda \"kalanın\" kesri olduğu için kalan oranlar çarpılır: 2/3 · 3/4 · 4/5 = 2/5. Gelirin 2/5'i 12.000 TL ise gelir 30.000 TL'dir. Kontrol: kira 10.000, kalan 20.000; mutfak 5.000, kalan 15.000; faturalar 3.000, kalan 12.000."
    },
    {
      "q": "Bir kitap fuarında üç günde satılan kitap sayıları ile ilgili bilgiler tabloda verilmiştir.\n\n| Gün | Satılan kitap |\n| --- | --- |\n| Cuma | x |\n| Cumartesi | Cuma satışının 2 katından 15 fazla |\n| Pazar | Cumartesi satışının 3/5'i |\n\nÜç günde toplam 276 kitap satıldığına göre Pazar günü kaç kitap satılmıştır?",
      "choices": [
        "60",
        "72",
        "75",
        "81",
        "135"
      ],
      "answer": 3,
      "why": "Cumartesi 2x + 15, Pazar 3(2x + 15)/5 olur. x + 2x + 15 + (6x + 45)/5 = 276; 5 ile çarp: 5x + 10x + 75 + 6x + 45 = 1380 ⇒ 21x = 1260 ⇒ x = 60. Cumartesi 135, Pazar 135 · 3/5 = 81 kitap. Kontrol: 60 + 135 + 81 = 276."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Sayı ve Kesir Problemleri",
      "subtitle": "Bütün mü, kalan mı?",
      "say": "Merhaba! Bu derste sayı problemlerinde bilinmeyen seçmeyi ve kesir problemlerinin en sevilen tuzağı olan kalanın kesrini öğreneceğiz. Harçlıktan su deposuna kadar gerçek durumları doğrusal denklemlerle modelleyerek ilerleyeceğiz."
    },
    {
      "type": "formula",
      "title": "Toplam ve fark verilirse",
      "formula": "büyük = (T + F) / 2   küçük = (T − F) / 2",
      "note": "T: toplam, F: fark",
      "say": "İki sayının toplamı ve farkı verilmişse denklem kurmana bile gerek yok. Toplam ile farkı toplayıp ikiye bölersen büyük sayıyı, toplamdan farkı çıkarıp ikiye bölersen küçük sayıyı bulursun."
    },
    {
      "type": "compare",
      "title": "Bütünün kesri mi, kalanın kesri mi?",
      "left": {
        "label": "Bütünün kesri",
        "items": [
          "1/3 ve 1/4 harcandı",
          "Kalan: 1 − 1/3 − 1/4 = 5/12"
        ]
      },
      "right": {
        "label": "Kalanın kesri",
        "items": [
          "1/3, sonra kalanın 1/4'ü",
          "Kalan: 2/3 · 3/4 = 1/2"
        ]
      },
      "say": "Soruda kalanın sözcüğü yoksa her kesir bütüne aittir ve kesirleri bütünden çıkarırız. Kalanın sözcüğü varsa her adımda kalan oranları çarparak ilerleriz. Aynı sayılarla iki farklı sonuç çıktığına dikkat et."
    },
    {
      "type": "steps",
      "title": "Bütüne birim verme",
      "items": [
        "Paydaların EKOK'unu bul",
        "Bütüne o kadar birim de",
        "Her adımı tam sayılarla izle",
        "Bilinen miktarı birime oranla"
      ],
      "say": "Kesirlerle boğuşmak yerine bütüne paydaların ortak katı kadar birim ver. Sonra her harcamayı birim cinsinden hesapla. En sonda bilinen miktar kaç birime denk geliyorsa bir birimi bulur, bütünü kolayca hesaplarsın."
    },
    {
      "type": "example",
      "title": "Su deposu",
      "q": "Depo 3/4 dolu. 140 L kullanılınca 2/5'i dolu kalıyor. Depo kaç litre?",
      "a": "3/4 − 2/5 = 7/20 → 140 L ⇒ depo 400 L",
      "say": "Deponun dörtte üçü doluyken beşte ikisi dolu kalmış. Aradaki fark yirmide yedi ve bu yüz kırk litreye karşılık geliyor. Yirmide biri yirmi litre olduğuna göre depo dört yüz litredir."
    },
    {
      "type": "bullets",
      "title": "Soru kökünü iyi oku",
      "items": [
        "Bütün mü isteniyor?",
        "Harcanan mı isteniyor?",
        "Kalan mı isteniyor?",
        "Görseldeki şeridi kesre çevir"
      ],
      "say": "Kesir sorularında puan kaybının büyük kısmı, doğru hesaplayıp yanlış şeyi işaretlemekten gelir. Cevabı işaretlemeden önce sorunun bütünü mü, harcananı mı yoksa kalanı mı istediğini bir kez daha oku."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Toplam ve fark: kısa yol",
        "Kalanın kesri: oranları çarp",
        "Bütüne EKOK kadar birim ver",
        "Kesir farkı = miktar farkı"
      ],
      "say": "Özetleyelim: Toplam ve fark verildiğinde kısa yolu kullan. Kalanın kesrinde kalan oranları çarp. Bütüne uygun birim vererek kesirlerden kurtul. Doluluk sorularında kesirlerin farkı, değişen miktara eşittir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t2",
  "id": "mat-yas-problemleri",
  "title": "Yaş Problemleri",
  "minutes": 35,
  "level": 2,
  "freq": 2,
  "summary": "Yaş problemlerinde zaman tablosu kurmayı, yaş farkının hiç değişmediğini ve yaşlar toplamının kişi sayısı kadar arttığı kuralını kullanmayı öğreneceksin.",
  "goals": [
    "Yaş problemlerini geçmiş, şimdi ve gelecek sütunlu bir tabloyla modeller.",
    "Yaş farkının zamanla değişmediğini kullanarak doğrusal denklem kurar.",
    "Kişi sayısı ve geçen süreye göre yaşlar toplamındaki değişimi hesaplar.",
    "Bulduğu yaşların bağlama uygunluğunu değerlendirir."
  ],
  "outcomes": [
    {
      "code": "MAT.9.2.3",
      "text": "Doğrusal fonksiyonlarla ifade edilebilen denklem ve eşitsizlikler içeren problem çözebilme"
    }
  ],
  "basis": "Programda ayrı çıktı değildir; MAT.9.2.3 kapsamında doğrusal denklem/eşitsizlikle modellenen bağlam problemi olarak işlenir (9. sınıf 2. Tema uygulamaları: ekonomi, fizik bağlamlı gerçek yaşam problemleri). TYT'de her yıl sorulur.",
  "sections": [
    {
      "h": "Yaş problemlerinin üç altın kuralı",
      "body": "Yaş problemleri birkaç basit gerçeğe dayanır:\n\n1. **Herkes aynı hızda yaşlanır.** t yıl sonra her kişinin yaşı t artar; t yıl önce herkes t yaş küçüktü.\n2. **Yaş farkı sabittir.** Annenin kızından 28 yaş büyük olduğu bilgisi bugün de 10 yıl sonra da doğrudur.\n3. **n kişinin yaşları toplamı t yılda n · t artar.** 4 kişilik bir ailenin yaşları toplamı 5 yıl sonra 20 artar.\n\nBu kurallar grafikle de görülür: Yaş, zamana bağlı **doğrusal** değişir ve her yıl 1 artar. İki kişinin yaş–zaman grafikleri eğimi 1 olan **paralel doğrulardır**; aralarındaki dikey uzaklık, yani yaş farkı, hiç değişmez.\n\nÜçüncü kuralda dikkat: O süre içinde doğan biri varsa bu kişi yalnızca doğduğundan beri geçen süre kadar katkı yapar. Yaşların **oranı** ise zamanla değişir: Bugün 4 katı olan bir ilişki, yıllar sonra 2 katına iner."
    },
    {
      "h": "Tablo kurarak çözmek",
      "body": "Yaş sorularının neredeyse tamamı aynı tabloyla çözülür. Satırlara kişileri, sütunlara zamanları yaz; bilinmeyeni **şimdiki yaşa** ver.\n\nÖrnek: Bir babanın yaşı oğlunun yaşının 5 katıdır. 8 yıl sonra babanın yaşı oğlunun yaşının 3 katı olacaktır. Oğul bugün kaç yaşındadır?\n\n| Kişi | Şimdi | 8 yıl sonra |\n| --- | --- | --- |\n| Oğul | x | x + 8 |\n| Baba | 5x | 5x + 8 |\n\n`5x + 8 = 3(x + 8) ⇒ 5x + 8 = 3x + 24 ⇒ 2x = 16 ⇒ x = 8`\n\nOğul 8, baba 40 yaşındadır. Kontrol: 8 yıl sonra 16 ve 48 olurlar; 48 = 3 · 16."
    },
    {
      "h": "Yaş farkını kullanmak",
      "body": "Yaş farkı sabit olduğu için \"Ben senin yaşındayken…\" türü sorular kolaylaşır. Bu cümlelerde geçen süre **tam olarak yaş farkı kadardır**.\n\nÖrnek: Ali, Berk'in şimdiki yaşındayken Berk 7 yaşındaydı. Ali bugün 23 yaşında ise Berk kaç yaşındadır?\n\nBerk'in yaşı B, yaş farkı d = 23 − B olsun. Ali'nin B yaşında olduğu an d yıl öncesidir; o zaman Berk B − d yaşındaydı:\n\n`B − (23 − B) = 7 ⇒ 2B = 30 ⇒ B = 15`\n\nÜç yaş eşit aralıklıdır: 7, 15, 23. Bu tür sorularda geçmişteki yaşın, küçüğün yaşının ve büyüğün yaşının eşit aralıklı sıralandığını fark etmek zaman kazandırır."
    },
    {
      "h": "Toplam yaş ve kişi sayısı",
      "body": "Bir grubun yaşları toplamı sorulduğunda kişi sayısıyla geçen süreyi çarp.\n\nÖrnek: 3 kardeşin bugünkü yaşları toplamı 27'dir. Kaç yıl sonra yaşları toplamı 51 olur? Toplam her yıl 3 artar: (51 − 27) / 3 = **8 yıl** sonra.\n\nAile sorularında asıl tuzak, sonradan doğan çocuktur. Bugün 4 kişilik bir ailenin yaşları toplamı 98 olsun ve ailede 2 yaşında bir çocuk bulunsun. 5 yıl önceki toplam sorulursa bu çocuk henüz doğmamıştır. Diğer üç kişinin bugünkü toplamı 96, 5 yıl önceki toplamı 96 − 3 · 5 = 81 olur. 98'den 4 · 5 = 20 çıkarıp 78 bulmak yanlıştır."
    },
    {
      "h": "Bağlam ve kontrol",
      "body": "Bağlam temelli sorularda yaş bilgisi doğum yılları, bir aile ağacı ya da bir kayıt tablosu üzerinden verilebilir. Doğum yılı verildiyse yaşı `olay yılı − doğum yılı` diye hesapla; iki kişinin doğum yılları farkı, yaş farklarıdır ve hiç değişmez.\n\nSonucu her zaman kontrol et: Yaşlar pozitif olmalı, ebeveyn ile çocuk arasında makul bir fark bulunmalıdır. Bir annenin yaşı 9 çıkıyorsa denklemi yanlış kurmuşsundur.\n\n> İpucu: \"x yıl önce\" ve \"x yıl sonra\" bilgilerini aynı tabloda ayrı sütunlara yaz. Satır ve sütun karışıklığı, yaş sorularındaki hataların başında gelir."
    }
  ],
  "keyPoints": [
    "t yıl sonra herkesin yaşı t artar; t yıl önce herkesin yaşı t eksikti.",
    "İki kişinin yaş farkı hiçbir zaman değişmez; yaş–zaman grafikleri paralel doğrulardır.",
    "n kişinin yaşları toplamı t yılda n · t artar (o sürede herkes doğmuşsa).",
    "Bilinmeyeni şimdiki yaşa vermek tabloyu kurmayı kolaylaştırır.",
    "\"Ben senin yaşındayken\" sorularında geçen süre yaş farkına eşittir; üç yaş eşit aralıklı olur.",
    "Yaşların oranı zamanla değişir; yaş farkı değişmez."
  ],
  "pitfalls": [
    "Kat ilişkisini ters yazmak: \"Anne, kızının 4 katı yaşında\" ⇒ A = 4K; K = 4A değil.",
    "Geçen süreyi yalnızca bir kişinin yaşına eklemek.",
    "Henüz doğmamış kişiyi geçmişteki yaş toplamına katmak.",
    "Yaşların oranının zamanla sabit kaldığını sanmak."
  ],
  "examples": [
    {
      "q": "Bir babanın yaşı, iki çocuğunun yaşları toplamının 3 katıdır. 6 yıl sonra babanın yaşı, çocuklarının yaşları toplamının 2 katı olacaktır. Babanın bugünkü yaşı kaçtır?",
      "a": "Çocukların yaşları toplamı S olsun; baba 3S yaşındadır.\n\n6 yıl sonra baba 3S + 6 olur. İki çocuğun **her biri** 6 yaş alacağı için toplam 2 · 6 = 12 artar: S + 12.\n\n`3S + 6 = 2(S + 12) ⇒ 3S + 6 = 2S + 24 ⇒ S = 18`\n\nBaba bugün 3 · 18 = **54** yaşındadır. Kontrol: 6 yıl sonra baba 60, çocukların toplamı 30 olur; 60 = 2 · 30."
    }
  ],
  "quiz": [
    {
      "q": "Bir aile albümündeki notlara göre bir anne ile kızının bazı yıllardaki yaşları tabloda verilmiştir.\n\n| Yıl | Anne | Kız |\n| --- | --- | --- |\n| 2020 | 36 | 12 |\n| 2023 | 39 | 15 |\n\nYaşlar her yıl aynı düzenle arttığına göre hangi yıl annenin yaşı kızının yaşının 2 katı olur?",
      "choices": [
        "2028",
        "2030",
        "2032",
        "2034",
        "2036"
      ],
      "answer": 2,
      "why": "Yaş farkı 36 − 12 = 24'tür ve değişmez. Anne 2K, kız K yaşındayken 2K − K = 24 ⇒ K = 24. Kız 2020'de 12 yaşında olduğuna göre 24 yaşına 2020 + 12 = 2032'de girer; o yıl anne 48 yaşındadır."
    },
    {
      "q": "Dört kişilik bir ailenin bugünkü yaşları toplamı 96'dır. Kaç yıl sonra bu ailenin yaşları toplamı 140 olur?",
      "choices": [
        "9",
        "10",
        "11",
        "12",
        "44"
      ],
      "answer": 2,
      "why": "Toplam her yıl 4 artar. Gereken artış 140 − 96 = 44; 44 / 4 = 11 yıl. 44 diyen, toplamın her yıl yalnızca 1 arttığını sanmıştır."
    },
    {
      "q": "Bir mahalle kütüphanesinin gönüllü kayıtlarında Ece'nin doğum yılı 2012, Ece'nin dedesinin doğum yılı 1960 olarak yazılıdır. Yaşlar yıl farkıyla hesaplandığına göre hangi yıl dedenin yaşı Ece'nin yaşının 3 katı olur?",
      "choices": [
        "2034",
        "2038",
        "2036",
        "2040",
        "2042"
      ],
      "answer": 1,
      "why": "Yaş farkı 2012 − 1960 = 52'dir ve değişmez. Dede 3E, Ece E yaşındayken 3E − E = 52 ⇒ E = 26. Ece 26 yaşına 2012 + 26 = 2038'de girer; o yıl dede 78 yaşındadır ve 78 = 3 · 26."
    },
    {
      "q": "Ali, Berk'in şimdiki yaşındayken Berk 10 yaşındaydı. Berk, Ali'nin şimdiki yaşına geldiğinde Ali 34 yaşında olacaktır. Ali'nin bugünkü yaşı kaçtır?",
      "choices": [
        "26",
        "22",
        "24",
        "28",
        "30"
      ],
      "answer": 0,
      "why": "Yaş farkı d olsun. Geçmiş, Berk'in yaşı, Ali'nin yaşı ve gelecek eşit aralıklıdır: 10, 10 + d, 10 + 2d, 10 + 3d. 10 + 3d = 34 ⇒ d = 8. Ali bugün 10 + 16 = 26, Berk 18 yaşındadır."
    },
    {
      "q": "Bugün bir ailedeki anne, baba ve iki çocuğun yaşları toplamı 85'tir. Büyük çocuk 9, küçük çocuk 3 yaşındadır. 5 yıl önce bu ailedeki kişilerin yaşları toplamı kaçtı?",
      "choices": [
        "65",
        "70",
        "62",
        "67",
        "72"
      ],
      "answer": 3,
      "why": "Küçük çocuk 3 yaşında olduğu için 5 yıl önce henüz doğmamıştı. Diğer üç kişinin bugünkü toplamı 85 − 3 = 82; 5 yıl önceki toplamları 82 − 3 · 5 = 67. 85 − 4 · 5 = 65 diyen, doğmamış çocuğu hesaba katmıştır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Yaş Problemleri",
      "subtitle": "Fark sabit, zaman herkese eşit",
      "say": "Merhaba! Bu derste yaş problemlerini tek bir tabloyla çözmeyi öğreneceğiz. Üç basit kuralı bildiğinde bu sorular, TYT'nin en hızlı çözülen problemlerinden biri hâline gelir."
    },
    {
      "type": "bullets",
      "title": "Üç altın kural",
      "items": [
        "t yıl sonra herkes t yaş büyür",
        "Yaş farkı hiç değişmez",
        "n kişinin toplamı t yılda n · t artar"
      ],
      "say": "Birinci kural, zaman herkes için aynı akar. İkinci kural, iki kişinin yaş farkı hiç değişmez; bu yüzden yaş zaman grafikleri birbirine paralel doğrulardır. Üçüncü kural, n kişinin yaşları toplamı her yıl n kadar artar."
    },
    {
      "type": "steps",
      "title": "Tablo kurma",
      "items": [
        "Satırlara kişileri yaz",
        "Sütunlara zamanları yaz",
        "Bilinmeyeni şimdiki yaşa ver",
        "Verilen ilişkiyi denkleme çevir"
      ],
      "say": "Satırlara kişileri, sütunlara geçmişi, bugünü ve geleceği yaz. Bilinmeyeni bugünkü yaşa verirsen diğer hücreleri kolayca doldurursun. Sonra sorudaki kat ilişkisini ilgili sütundan okuyup denklemini kurarsın."
    },
    {
      "type": "example",
      "title": "Baba ve oğul",
      "q": "Baba, oğlunun 5 katı yaşında. 8 yıl sonra 3 katı olacak. Oğul kaç yaşında?",
      "a": "5x + 8 = 3(x + 8) ⇒ 2x = 16 ⇒ x = 8; baba 40",
      "say": "Oğlun yaşına x dersek baba beş x olur. Sekiz yıl sonra baba beş x artı sekiz, oğul x artı sekiz yaşında olur. Denklemi çözünce x sekiz çıkar; baba da kırk yaşındadır."
    },
    {
      "type": "compare",
      "title": "Değişen ve değişmeyen",
      "left": {
        "label": "Değişir",
        "items": [
          "Yaşların oranı",
          "Yaşların toplamı"
        ]
      },
      "right": {
        "label": "Değişmez",
        "items": [
          "Yaş farkı",
          "Doğum yılları"
        ]
      },
      "say": "Zaman geçtikçe yaşların oranı ve toplamı değişir. Bugün dört katı olan bir oran, yıllar sonra iki katına iner. Ama yaş farkı ve doğum yılları hiç değişmez. Sorularda sabit kalanı yakalamak en kısa çözümü verir."
    },
    {
      "type": "bullets",
      "title": "Ben senin yaşındayken",
      "items": [
        "Geçen süre = yaş farkı",
        "Üç yaş eşit aralıklı olur",
        "Örnek: 7, 15, 23"
      ],
      "say": "Ben senin yaşındayken diye başlayan sorularda geçen süre tam olarak yaş farkı kadardır. Bu yüzden geçmişteki yaş, küçüğün yaşı ve büyüğün yaşı eşit aralıklıdır. Örneğin yedi, on beş ve yirmi üç sekizer sekizer artar."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Tablo kur, bilinmeyeni bugüne ver",
        "Yaş farkı sabit",
        "Toplam yaş n · t artar",
        "Doğmamış kişiyi hesaba katma"
      ],
      "say": "Özetleyelim: Tablo kur ve bilinmeyeni bugüne ver. Yaş farkı hiç değişmez. Toplam yaş, kişi sayısı çarpı geçen süre kadar artar. Henüz doğmamış birini hesaba katmamaya dikkat et. Haydi mini teste!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t2",
  "id": "mat-yuzde-kar-zarar-faiz",
  "title": "Yüzde, Kâr-Zarar ve Basit Faiz Problemleri",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Yüzdeyi çarpana çevirmeyi, ardışık zam ve indirimleri, maliyet üzerinden kâr-zararı ve zamanla doğrusal büyüyen basit faizi; kampanya, tarife ve taksit tekliflerini karşılaştırarak öğreneceksin.",
  "goals": [
    "Bir çokluğun yüzdesini ve yüzde değişimini çarpan kullanarak hesaplar.",
    "Ardışık zam ve indirimlerin toplam etkisini çarpanlarla karşılaştırır.",
    "Kâr ve zarar oranlarını maliyet üzerinden hesaplar ve yorumlar.",
    "Basit faizde toplam parayı zamana bağlı doğrusal fonksiyon olarak modeller; başlangıç değerini ve eğimi yorumlar.",
    "İki kampanya, tarife ya da taksit teklifini doğrusal modelle karşılaştırarak bilinçli tüketici kararı verir."
  ],
  "outcomes": [
    {
      "code": "MAT.9.2.3",
      "text": "Doğrusal fonksiyonlarla ifade edilebilen denklem ve eşitsizlikler içeren problem çözebilme"
    }
  ],
  "basis": "Yüzde ortaokulda öğrenilmiştir; programda ayrı çıktı değildir. MAT.9.2.3 uygulamalarında ekonomi bağlamı, finansal okuryazarlık ve tasarruf bilinci vurgulanır; basit faiz zamanla doğrusal artan bir fonksiyon olarak modellenir. TYT'de her yıl sorulur.",
  "sections": [
    {
      "h": "Yüzde ve çarpan mantığı",
      "body": "Yüzde, bir çokluğun **100 eşit parçasından** kaçının alındığını gösterir: %p = p / 100. Bir sayının %p'si `A · p / 100` ile bulunur.\n\nYüzde problemlerinin en hızlı aracı **çarpandır**:\n\n- %p artış ⇒ yeni değer = A · (1 + p / 100). %20 zam ⇒ ×1,2\n- %p azalış ⇒ yeni değer = A · (1 − p / 100). %15 indirim ⇒ ×0,85\n\nGeriye doğru sorularda çarpana bölersin: %25 zamlı fiyatı 500 TL olan ürünün eski fiyatı 500 / 1,25 = 400 TL'dir. Zamlı fiyattan %25 düşmek ise 375 TL verir; bu ikisini karıştırma."
    },
    {
      "h": "Ardışık zam ve indirim",
      "body": "Ardışık yüzde değişimlerinde yüzdeler **toplanmaz, çarpanlar çarpılır**.\n\n- %20 zam, ardından %20 indirim: 1,2 · 0,8 = 0,96 ⇒ fiyat %4 **düşer**.\n- %10 ve ardından %20 indirim: 0,9 · 0,8 = 0,72 ⇒ toplam indirim %28'dir, %30 değil.\n- Çarpma işleminde sıra sonucu değiştirmediği için önce zam sonra indirim ile önce indirim sonra zam aynı sonucu verir.\n\n> İpucu: Başlangıç değeri verilmemişse 100 de. 100 ile çalışırken bulduğun sayılar doğrudan yüzde olarak okunur."
    },
    {
      "h": "Kâr ve zarar",
      "body": "Ticari problemlerde temel bağıntı:\n\n`Satış fiyatı = Maliyet + Kâr` (zararda `Satış fiyatı = Maliyet − Zarar`)\n\nAksi belirtilmedikçe kâr ve zarar yüzdesi **maliyet (alış fiyatı) üzerinden** hesaplanır:\n\n`Kâr yüzdesi = Kâr / Maliyet · 100`\n\n- Maliyeti 800 TL olan ürün %25 kârla 800 · 1,25 = 1.000 TL'ye satılır.\n- 1.000 TL'ye satılan bir ürün %25 kârlıysa maliyeti 1.000 / 1,25 = 800 TL'dir; 1.000'in %25'ini çıkarıp 750 bulmak yanlıştır.\n\nEtiket fiyatından indirim yapılıyorsa önce indirimli satış fiyatını bul, sonra maliyetle karşılaştır."
    },
    {
      "h": "Basit faiz: zamanla doğrusal büyüme",
      "body": "Basit faizde faiz yalnızca **başlangıçtaki anapara** üzerinden işler; kazanılan faiz yeniden faiz getirmez.\n\n`F = A · n · t / 100`\n\nBurada A anapara, n yıllık faiz oranı (yüzde olarak), t yıl cinsinden süredir. Süre ay olarak verilirse t yerine `ay / 12` yazılır.\n\nHesaptaki toplam para, zamana bağlı bir **doğrusal fonksiyondur**: `B(t) = A + (A · n / 100) · t`. Yıllık %30 basit faizle yatırılan 20.000 TL için:\n\n| Süre (yıl) | 0 | 1 | 2 | 3 |\n| --- | --- | --- | --- | --- |\n| Toplam (TL) | 20.000 | 26.000 | 32.000 | 38.000 |\n\nToplam her yıl aynı miktarda, 6.000 TL artar. Grafik, düşey ekseni 20.000'de kesen (**başlangıç değeri = anapara**) ve **eğimi yıllık faiz tutarı** olan bir doğrudur. Faiz oranı arttıkça doğru dikleşir.\n\n> Dikkat: Soruda faiz mi yoksa çekilen toplam para mı isteniyor, ayırt et."
    },
    {
      "h": "Teklifleri karşılaştırmak: bilinçli tüketici",
      "body": "Bir alışveriş kararı çoğu zaman iki doğrusal modelin karşılaştırılmasıdır. Bir internet sağlayıcısı iki tarife sunsun:\n\n- Tarife A: aylık 100 TL sabit ücret, GB başına 12 TL ⇒ `A(x) = 100 + 12x`\n- Tarife B: aylık 280 TL sabit ücret, GB başına 6 TL ⇒ `B(x) = 280 + 6x`\n\n100 + 12x = 280 + 6x ⇒ x = 30. İki doğru x = 30'da kesişir: 30 GB'tan az kullanan için A, fazla kullanan için B daha ucuzdur. Doğru seçim, kendi kullanımını bilmekten geçer.\n\nKampanyaları **birim fiyata** çevirerek karşılaştır: \"3 al 2 öde\"de birim maliyet fiyatın 2/3'ü, \"ikincisi %50 indirimli\"de 3/4'üdür. Taksitlerin toplamı peşin fiyattan büyükse aradaki fark, ödediğin bir faiz gibidir; bunu peşin fiyatın yüzdesi olarak hesapla. İhtiyacın olmayan bir ürünü indirim için almak ise tasarruf değil, harcamadır."
    }
  ],
  "keyPoints": [
    "%p artış ⇒ ×(1 + p / 100); %p azalış ⇒ ×(1 − p / 100).",
    "Ardışık değişimlerde yüzdeler toplanmaz, çarpanlar çarpılır.",
    "Aynı oranda zam ve indirim, sıra fark etmeksizin fiyatı düşürür: %20 zam ve %20 indirim ⇒ %4 düşüş.",
    "Kâr ve zarar yüzdesi, aksi söylenmedikçe maliyet üzerinden hesaplanır.",
    "Zamlı ya da kârlı fiyattan geriye gitmek için çarpana bölünür.",
    "Basit faiz: F = A · n · t / 100; süre ay ise t = ay / 12.",
    "Basit faizde toplam para B(t) = A + (A · n / 100) · t doğrusaldır; başlangıç değeri anapara, eğim yıllık faiz tutarıdır.",
    "İki doğrusal teklif, grafiklerin kesiştiği noktada eşittir; o noktadan sonra ucuz olan değişir.",
    "Başlangıç değeri yoksa 100 seçmek yüzdeleri doğrudan okutur."
  ],
  "pitfalls": [
    "%20 zam ile %20 indirimin birbirini götürdüğünü sanmak.",
    "Kâr oranını satış fiyatı üzerinden hesaplamak; kâr oranı maliyete göredir.",
    "Zamlı fiyattan eski fiyata dönerken zam oranı kadar indirim yapmak: 500'den %25 düşmek, 500 / 1,25 ile aynı değildir.",
    "Basit faizde süreyi ay olarak bırakıp yıllık formüle yazmak.",
    "Taksitli teklifi yalnızca aylık tutara bakarak seçmek; taksitlerin toplamını peşin fiyatla karşılaştırmamak."
  ],
  "examples": [
    {
      "q": "Bir mağaza, maliyeti 1.200 TL olan bir montun etiket fiyatını maliyetin %50 fazlası olarak belirliyor. Sezon sonunda etiket fiyatı üzerinden %20 indirim yapıyor. Mont indirimli fiyattan satılırsa mağazanın kâr oranı yüzde kaç olur?",
      "a": "Etiket fiyatı: 1.200 · 1,5 = 1.800 TL.\n\nİndirimli satış fiyatı: 1.800 · 0,8 = 1.440 TL.\n\nKâr: 1.440 − 1.200 = 240 TL. Kâr oranı maliyete göre `240 / 1.200 · 100 = %20` olur.\n\nKısa yol: çarpanlar 1,5 · 0,8 = 1,2 ⇒ %20 kâr. %50 − %20 = %30 demek yanlıştır."
    },
    {
      "q": "Bir öğrenci biriktirdiği 25.000 TL'yi yıllık %40 basit faizle bankaya yatırıyor. Kaç ay sonra hesabındaki toplam para 30.000 TL olur?",
      "a": "Toplam para t yıl sonra `B(t) = 25.000 + 10.000 · t` olur (yıllık faiz 25.000 · 0,40 = 10.000 TL).\n\n`25.000 + 10.000 · t = 30.000 ⇒ t = 1/2 yıl`\n\nYarım yıl **6 ay** demektir."
    }
  ],
  "quiz": [
    {
      "q": "Fiyatı önce %25 artırılan, ardından yeni fiyatı üzerinden %20 indirilen bir ürünün son fiyatı, ilk fiyatına göre nasıl değişmiştir?",
      "choices": [
        "%5 artmıştır.",
        "%5 azalmıştır.",
        "%45 artmıştır.",
        "%4 azalmıştır.",
        "Değişmemiştir."
      ],
      "answer": 4,
      "why": "Çarpanlar: 1,25 · 0,8 = 1. Son fiyat ilk fiyata eşittir. Yüzdeleri toplayıp %5 artış demek yanlıştır."
    },
    {
      "q": "%20 kârla 960 TL'ye satılan bir ürünün maliyeti kaç TL'dir?",
      "choices": [
        "768",
        "800",
        "820",
        "840",
        "1.152"
      ],
      "answer": 1,
      "why": "Satış fiyatı maliyetin 1,2 katıdır: M · 1,2 = 960 ⇒ M = 800 TL. 960'tan %20 düşüp 768 bulmak, kârı satış fiyatına göre almak demektir; 1.152 ise 960'ı 1,2 ile çarpmaktır."
    },
    {
      "q": "Bir kırtasiyede tanesi 60 TL olan defterler için raf etiketinde iki kampanya yazmaktadır:\n\n- Kampanya 1: 3 al 2 öde\n- Kampanya 2: Her defterde %30 indirim\n\nKampanyalar birlikte uygulanmamaktadır. 6 defter almak isteyen bir öğrenci avantajlı kampanyayı seçerse diğerine göre kaç TL daha az öder?",
      "choices": [
        "4",
        "6",
        "8",
        "10",
        "12"
      ],
      "answer": 4,
      "why": "Kampanya 1: 6 deftere 4 defter parası, 4 · 60 = 240 TL. Kampanya 2: 6 · 60 · 0,7 = 252 TL. Avantajlı olan Kampanya 1'dir; fark 252 − 240 = 12 TL."
    },
    {
      "q": "Bir öğrenci birikimini yıllık basit faizle bankaya yatırıyor. Hesaptaki toplam paranın yıllara göre grafiği, (0, 15.000) ve (2, 22.200) noktalarından geçen bir doğrudur. Para çekilmediğine göre hesaptaki toplam para kaçıncı yılın sonunda 33.000 TL olur?",
      "choices": [
        "2",
        "3",
        "4",
        "5",
        "6"
      ],
      "answer": 3,
      "why": "Doğrunun eğimi (22.200 − 15.000) / 2 = 3.600 TL/yıl, yani yıllık faiz tutarıdır (oran 3.600 / 15.000 = %24). B(t) = 15.000 + 3.600t = 33.000 ⇒ 3.600t = 18.000 ⇒ t = 5."
    },
    {
      "q": "Peşin fiyatı 24.000 TL olan bir telefon için mağazanın taksit tablosu aşağıdadır.\n\n| Seçenek | Taksit sayısı | Aylık taksit (TL) |\n| --- | --- | --- |\n| 1 | 6 | 4.300 |\n| 2 | 12 | 2.300 |\n\n12 taksitli seçenekte ödenen toplam tutar, peşin fiyattan yüzde kaç fazladır?",
      "choices": [
        "%5",
        "%7,5",
        "%10",
        "%12,5",
        "%15"
      ],
      "answer": 4,
      "why": "12 · 2.300 = 27.600 TL ödenir; fark 27.600 − 24.000 = 3.600 TL. 3.600 / 24.000 = 0,15 ⇒ %15. %7,5, 6 taksitli seçeneğin farkıdır (6 · 4.300 = 25.800; 1.800 / 24.000)."
    },
    {
      "q": "Bir mobil hat şirketinin iki tarifesinin aylık faturası, kullanılan internet miktarına (x GB) göre şöyle hesaplanmaktadır:\n\n- Tarife A: 120 + 15x (TL)\n- Tarife B: 300 + 6x (TL)\n\nAylık internet kullanımı en az kaç tam GB olan bir abone için Tarife B, Tarife A'dan daha ucuzdur?",
      "choices": [
        "18",
        "19",
        "20",
        "21",
        "22"
      ],
      "answer": 3,
      "why": "300 + 6x < 120 + 15x ⇒ 180 < 9x ⇒ x > 20. Eşitsizliği sağlayan en küçük tam sayı 21'dir. 20 GB'ta iki fatura eşittir (420 TL); B henüz daha ucuz değildir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Yüzde, Kâr-Zarar ve Faiz",
      "subtitle": "Yüzdeyi çarpana çevir",
      "say": "Merhaba! Bu derste yüzde problemlerini, kâr ve zarar hesabını ve basit faizi öğreneceğiz. Ortak anahtar, yüzdeyi bir çarpana çevirmek. Sonra basit faizin neden bir doğru çizdiğini görecek ve tarife, kampanya ve taksit tekliflerini bilinçli bir tüketici gibi karşılaştıracağız."
    },
    {
      "type": "compare",
      "title": "Yüzdeyi çarpana çevir",
      "left": {
        "label": "Artış",
        "items": [
          "%20 zam ⇒ ×1,2",
          "%5 artış ⇒ ×1,05"
        ]
      },
      "right": {
        "label": "Azalış",
        "items": [
          "%15 indirim ⇒ ×0,85",
          "%40 düşüş ⇒ ×0,6"
        ]
      },
      "say": "Yüzde yirmi zam, fiyatı bir virgül iki ile çarpmak demektir. Yüzde on beş indirim ise sıfır virgül seksen beş ile çarpmaktır. Böyle düşünürsen yeni fiyatı tek işlemde bulursun; eski fiyata dönmek için de aynı sayıya bölersin."
    },
    {
      "type": "example",
      "title": "Ardışık değişim",
      "q": "Önce %20 zam, sonra %20 indirim. Fiyat nasıl değişir?",
      "a": "1,2 · 0,8 = 0,96 ⇒ %4 azalır",
      "say": "Ardışık değişimlerde yüzdeler toplanmaz, çarpanlar çarpılır. Bir virgül iki ile sıfır virgül sekizi çarparsak sıfır virgül doksan altı buluruz. Yani fiyat eski hâline dönmez, yüzde dört düşer."
    },
    {
      "type": "formula",
      "title": "Kâr ve zarar",
      "formula": "Kâr yüzdesi = Kâr / Maliyet · 100",
      "note": "Oran, aksi söylenmedikçe maliyete göre",
      "say": "Kâr ya da zarar oranı, aksi söylenmedikçe maliyet üzerinden hesaplanır. Kârı maliyete bölüp yüzle çarparsın. Satış fiyatından maliyete dönerken satış fiyatını kâr çarpanına bölmeyi unutma."
    },
    {
      "type": "formula",
      "title": "Basit faiz",
      "formula": "B(t) = A + (A · n / 100) · t",
      "note": "F = A · n · t / 100; ay verilirse t = ay / 12",
      "say": "Basit faizde faiz yalnızca anapara üzerinden işler. Hesaptaki toplam para, anapara ile her yıl eklenen sabit faiz tutarının toplamıdır. Süre ay olarak verildiyse önce on ikiye bölerek yıla çevir."
    },
    {
      "type": "bullets",
      "title": "Basit faiz bir doğrudur",
      "items": [
        "Başlangıç değeri = anapara",
        "Eğim = yıllık faiz tutarı",
        "Oran artarsa doğru dikleşir"
      ],
      "say": "Toplam paranın zamana göre grafiği bir doğrudur. Doğru, düşey ekseni anapara kadar yukarıda keser ve her yıl aynı miktarda yükselir. Bu sabit artış, yani eğim, yıllık faiz tutarıdır. Faiz oranı büyüdükçe doğru dikleşir."
    },
    {
      "type": "example",
      "title": "İki tarife",
      "q": "A: 100 + 12x, B: 280 + 6x. Hangisi ne zaman ucuz?",
      "a": "100 + 12x = 280 + 6x ⇒ x = 30 GB; altında A, üstünde B",
      "say": "İki tarifenin aylık ücretini eşitleriz ve otuz gigabaytı buluruz. Grafikte iki doğru burada kesişir. Bundan az kullanan için A, fazla kullanan için B daha ucuzdur. Kampanyaları da birim fiyata çevirip aynı mantıkla kıyasla."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Yüzde = çarpan",
        "Ardışık değişim: çarpanları çarp",
        "Kâr oranı maliyete göre",
        "Basit faiz: eğimi faiz tutarı olan doğru"
      ],
      "say": "Özetleyelim: Yüzdeyi çarpana çevir, ardışık değişimlerde çarpanları çarp. Kâr ve zarar oranını maliyete göre hesapla. Basit faizde toplam para, eğimi yıllık faiz tutarı olan bir doğrudur. Teklifleri karşılaştırırken kendi ihtiyacını hesaba kat. Şimdi mini testle pekiştir!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t2",
  "id": "mat-karisim-problemleri",
  "title": "Karışım Problemleri",
  "minutes": 40,
  "level": 2,
  "freq": 2,
  "summary": "Karışım ve alaşım problemlerinde saf madde miktarını izlemeyi; su ekleme, buharlaştırma ve iki karışımı birleştirme durumlarını tek bir denklem kalıbıyla çözmeyi öğreneceksin.",
  "goals": [
    "Bir karışımdaki saf madde miktarını yüzde ve toplam miktardan hesaplar.",
    "Su ekleme, buharlaştırma ve madde ekleme durumlarında neyin sabit kaldığını belirler.",
    "İki karışımın birleşiminden oluşan yeni karışımın yüzdesini hesaplar.",
    "Karışım yüzdesini ağırlıklı ortalama olarak yorumlar ve oranları karşılaştırır."
  ],
  "outcomes": [
    {
      "code": "MAT.9.2.3",
      "text": "Doğrusal fonksiyonlarla ifade edilebilen denklem ve eşitsizlikler içeren problem çözebilme"
    }
  ],
  "basis": "Programda ayrı çıktı değildir; MAT.9.2.3 kapsamında doğrusal denklem/eşitsizlikle modellenen bağlam problemi olarak işlenir (9. sınıf 2. Tema uygulamaları: ekonomi, fizik bağlamlı gerçek yaşam problemleri). TYT'de her yıl sorulur.",
  "sections": [
    {
      "h": "Temel kavram: saf madde miktarı",
      "body": "Bir karışımda aradığımız maddenin (tuz, şeker, alkol, altın…) toplam miktara oranına karışımın **yüzdesi** (derişimi) denir.\n\n`Saf madde = Karışım miktarı · yüzde / 100`\n\n%20'lik 300 gram tuzlu suda 300 · 0,2 = 60 g tuz ve 240 g su vardır.\n\nKarışım problemlerinin tamamı tek bir ilkeye dayanır: **Saf madde miktarlarını ayrı ayrı izle.** Karışımlar birleştiğinde hem toplam miktarlar hem de saf madde miktarları toplanır; yüzdeler ise toplanmaz."
    },
    {
      "h": "Tek denklem kalıbı",
      "body": "İki karışımı birleştirdiğinde şu denklemi yazarsın:\n\n`m₁ · p₁ + m₂ · p₂ = (m₁ + m₂) · p`\n\nBurada m miktarları, p yüzdeleri gösterir. Bu kalıp, aşağıdaki özel durumların hepsini kapsar:\n\n| Durum | Nasıl yazılır? |\n| --- | --- |\n| Saf su eklemek | Su için p = %0 |\n| Saf madde eklemek | Madde için p = %100 |\n| Su buharlaştırmak | Su miktarı eksi işaretli, p = %0 |\n| Karışımdan dökmek | Aynı yüzdeli karışım eksi işaretli |\n\nÖrnek: %30'luk 200 g şekerli suya 100 g su eklenirse `200 · 30 + 100 · 0 = 300 · p` ⇒ p = 20, yani yeni karışım %20'liktir."
    },
    {
      "h": "Neyin sabit kaldığını bul",
      "body": "Su eklendiğinde ya da buharlaştırıldığında **saf madde miktarı değişmez**; yalnızca toplam miktar değişir. Bu yüzden bu sorular hızlı çözülür.\n\nÖrnek: %10'luk 500 g tuzlu sudan kaç gram su buharlaştırılırsa tuz oranı %25 olur? Tuz 50 g'dır ve sabittir. Yeni karışımda 50 g tuz %25'e karşılık geldiğine göre karışım 200 g olmalıdır. Buharlaşan su 500 − 200 = **300 g**'dır.\n\nKarışımdan bir miktar **karışım** dökülürse oran değişmez, yalnızca miktar azalır. Dökülen kısmın yerine su eklenirse oran düşer, saf madde eklenirse oran artar.\n\nÖrnek: %20'lik 100 g tuzlu sudan 25 g dökülüp yerine 25 g su ekleniyor. Dökülen 25 g karışımla 25 · 0,2 = 5 g tuz gider; kalan tuz 15 g, karışım yine 100 g olur. Yeni oran **%15**'tir. Dökülen kısmı yalnızca su sanıp oranı değişmemiş saymak sık yapılan bir hatadır."
    },
    {
      "h": "Ağırlıklı ortalama ve kısa yol",
      "body": "Karışımın yüzdesi, karışan yüzdelerin **miktarlarla ağırlıklandırılmış ortalamasıdır**. Bu yüzden sonuç her zaman iki yüzdenin arasında kalır ve miktarı fazla olan karışımın yüzdesine daha yakındır. Bu, 9. sınıf 6. Tema'da (İstatistiksel Araştırma Süreci) veri özetlerken kullandığın aritmetik ortalamanın, her değerin miktarı kadar sayıldığı hâlidir.\n\nİstenen yüzdeye ulaşmak için hangi oranda karıştırman gerektiğini \"uzaklık\" yöntemiyle de bulabilirsin: %20'lik ve %50'lik çözeltilerden %30'luk çözelti yapılacaksa 30'un 20'ye uzaklığı 10, 50'ye uzaklığı 20'dir. Miktarlar uzaklıklarla **ters** orantılıdır: %20'likten 2 birim, %50'likten 1 birim alınır.\n\nKontrol: 2 · 20 + 1 · 50 = 90 = 3 · 30. Doğru."
    },
    {
      "h": "Bağlam: kimya, mutfak, kuyumculuk",
      "body": "Karışım mantığı günlük hayatın her yerindedir: limonata tarifindeki şeker oranı, dezenfektandaki alkol yüzdesi, kuyumcudaki altının ayarı. **Ayar** sorularında saf altın oranı ayar / 24 kabul edilir; 22 ayar altında altın oranı 22/24'tür.\n\nKimya dersinde tuzlu su ve şekerli su çözeltileri için kullanılan **kütlece yüzde derişim** de aynı hesaptır: `çözünen kütlesi / çözelti kütlesi · 100`. Çözeltiye su eklemek onu seyreltir, suyu buharlaştırmak derişikleştirir; iki durumda da çözünen maddenin kütlesi değişmez.\n\nTYT'de bu sorular bir tarif kartı, ürün etiketi ya da laboratuvar tablosuyla verilebilir. Tablodaki bilgiyi önce \"toplam miktar\" ve \"saf madde miktarı\" diye iki sütuna ayır."
    }
  ],
  "keyPoints": [
    "Saf madde = karışım miktarı · yüzde / 100.",
    "Karışımlar birleşince miktarlar ve saf maddeler toplanır; yüzdeler toplanmaz.",
    "m₁ · p₁ + m₂ · p₂ = (m₁ + m₂) · p kalıbı bütün durumları kapsar.",
    "Saf su %0'lık, saf madde %100'lük karışım gibi düşünülür.",
    "Su ekleme ve buharlaştırmada saf madde miktarı sabittir.",
    "Karışımın yüzdesi iki yüzdenin arasındadır; miktarlar hedefe olan uzaklıklarla ters orantılıdır.",
    "Karışım yüzdesi, miktarlarla ağırlıklandırılmış aritmetik ortalamadır.",
    "Ayar: saf altın oranı = ayar / 24."
  ],
  "pitfalls": [
    "%20'lik ve %40'lık karışımların sonucunu miktarlara bakmadan %30 sanmak.",
    "Buharlaştırmada saf maddenin de azaldığını düşünmek.",
    "Saf madde eklendiğinde toplam miktarı da artırmayı unutmak.",
    "Karışımdan dökülen kısmın oranı değiştirdiğini sanmak."
  ],
  "examples": [
    {
      "q": "%40'lık 300 g şekerli su ile %10'luk 600 g şekerli su karıştırılıyor. Elde edilen karışımın şeker oranı yüzde kaçtır?",
      "a": "Şeker miktarları: 300 · 0,4 = 120 g ve 600 · 0,1 = 60 g. Toplam şeker 180 g, toplam karışım 900 g.\n\n`p = 180 / 900 · 100 = %20`\n\nSonuç 10 ile 40 arasında ve miktarı fazla olan %10'luk karışıma daha yakın; mantıklı."
    },
    {
      "q": "%25'lik 400 g tuzlu suya kaç gram tuz eklenirse tuz oranı %40 olur?",
      "a": "Eklenen tuza x de. Tuz, %100'lük bir karışım gibi davranır:\n\n`400 · 25 + x · 100 = (400 + x) · 40`\n\n10.000 + 100x = 16.000 + 40x ⇒ 60x = 6.000 ⇒ x = **100 g**.\n\nKontrol: Tuz 100 + 100 = 200 g, karışım 500 g; 200 / 500 = %40."
    }
  ],
  "quiz": [
    {
      "q": "%30'luk 200 g tuzlu suya kaç gram su eklenirse tuz oranı %12 olur?",
      "choices": [
        "150",
        "200",
        "250",
        "300",
        "400"
      ],
      "answer": 3,
      "why": "Tuz 200 · 0,3 = 60 g ve sabittir. 60 g tuz %12'ye karşılık geliyorsa karışım 60 / 0,12 = 500 g olmalıdır. Eklenen su 500 − 200 = 300 g."
    },
    {
      "q": "%15'lik 600 g şekerli sudan 150 g su buharlaştırılıyor. Yeni karışımın şeker oranı yüzde kaçtır?",
      "choices": [
        "%18",
        "%20",
        "%22,5",
        "%25",
        "%30"
      ],
      "answer": 1,
      "why": "Şeker 600 · 0,15 = 90 g ve değişmez. Yeni karışım 600 − 150 = 450 g. Oran 90 / 450 = 0,2, yani %20."
    },
    {
      "q": "Bir sağlık ocağında kullanılan dezenfektanın alkol oranı %70 olmalıdır. Depoda %90'lık alkol çözeltisinden 7 litre bulunmaktadır. Bu çözeltiye kaç litre saf su eklenirse %70'lik dezenfektan elde edilir?",
      "choices": [
        "1",
        "1,5",
        "2",
        "2,5",
        "3"
      ],
      "answer": 2,
      "why": "Alkol miktarı 7 · 0,9 = 6,3 litre ve sabittir. 6,3 litre alkol %70'e karşılık geliyorsa karışım 6,3 / 0,7 = 9 litre olmalıdır. Eklenecek su 9 − 7 = 2 litre."
    },
    {
      "q": "%20'lik ve %60'lık iki tuzlu su çözeltisi karıştırılarak %30'luk 400 g çözelti hazırlanacaktır. %60'lık çözeltiden kaç gram kullanılmalıdır?",
      "choices": [
        "40",
        "50",
        "60",
        "80",
        "100"
      ],
      "answer": 4,
      "why": "%60'lıktan x g alınırsa %20'likten 400 − x g alınır: 20(400 − x) + 60x = 30 · 400 ⇒ 8.000 + 40x = 12.000 ⇒ x = 100 g. Uzaklık yöntemiyle: 30'un 20'ye uzaklığı 10, 60'a uzaklığı 30; miktarlar 3 : 1 oranındadır, yani 300 g ve 100 g."
    },
    {
      "q": "Bir kuyumcu, 22 ayar altından 30 gram ile 14 ayar altından 18 gramı eritip karıştırıyor. Elde edilen yeni alaşım kaç ayardır? (Ayar, 24 birimlik alaşımdaki saf altın birimi sayısıdır.)",
      "choices": [
        "19",
        "18",
        "20",
        "17",
        "21"
      ],
      "answer": 0,
      "why": "Ayar, yüzde gibi ağırlıklı ortalama alınarak bulunur: (30 · 22 + 18 · 14) / (30 + 18) = (660 + 252) / 48 = 912 / 48 = 19. Ayarların düz ortalaması olan 18 yanlıştır; miktarı fazla olan 22 ayara daha yakın bir sonuç beklenir."
    },
    {
      "q": "Bir kimya laboratuvarındaki üç şişede bulunan tuzlu su çözeltileri tabloda verilmiştir.\n\n| Şişe | Çözelti kütlesi (g) | Kütlece tuz yüzdesi |\n| --- | --- | --- |\n| A | 200 | %10 |\n| B | 300 | %20 |\n| C | 500 | %32 |\n\nÜç şişedeki çözeltilerin tamamı boş bir kapta karıştırılırsa yeni çözeltinin kütlece tuz yüzdesi kaç olur?",
      "choices": [
        "%20",
        "%21",
        "%22",
        "%23",
        "%24"
      ],
      "answer": 4,
      "why": "Tuz kütleleri: 200 · 0,10 = 20 g, 300 · 0,20 = 60 g, 500 · 0,32 = 160 g. Toplam tuz 240 g, toplam çözelti 1.000 g ⇒ 240 / 1.000 = %24. Yüzdelerin düz ortalaması (yaklaşık %20,7) miktarları hesaba katmadığı için yanlıştır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Karışım Problemleri",
      "subtitle": "Saf maddeyi izle",
      "say": "Merhaba! Bu derste tuzlu su, şekerli su ve alaşım gibi karışım problemlerini öğreneceğiz. Bütün bu soruları saf madde miktarını izleyerek ve tek bir denklem kalıbıyla çözeceğiz."
    },
    {
      "type": "formula",
      "title": "Saf madde miktarı",
      "formula": "saf madde = miktar · yüzde / 100",
      "note": "%20'lik 300 g ⇒ 60 g madde",
      "say": "Bir karışımdaki saf maddeyi bulmak için toplam miktarı yüzdeyle çarpıp yüze böleriz. Örneğin yüzde yirmilik üç yüz gram tuzlu suda altmış gram tuz vardır. Geri kalan iki yüz kırk gram ise sudur."
    },
    {
      "type": "formula",
      "title": "Tek kalıp",
      "formula": "m₁ · p₁ + m₂ · p₂ = (m₁ + m₂) · p",
      "note": "Su: %0 · Saf madde: %100",
      "say": "İki karışımı birleştirirken saf madde miktarlarını toplarız, toplam miktarları da toplarız. Saf su eklemek, yüzde sıfırlık bir karışım eklemek gibidir. Saf madde eklemek ise yüzde yüzlük bir karışım eklemektir."
    },
    {
      "type": "compare",
      "title": "Ne değişir, ne sabit kalır?",
      "left": {
        "label": "Su ekle ya da buharlaştır",
        "items": [
          "Saf madde sabit",
          "Toplam miktar değişir",
          "Oran değişir"
        ]
      },
      "right": {
        "label": "Karışımdan dök",
        "items": [
          "Oran sabit",
          "Madde ve su aynı oranda azalır"
        ]
      },
      "say": "Su ekler ya da buharlaştırırsan tuz miktarı aynı kalır, sadece toplam ve oran değişir. Karışımdan bir bardak dökersen ise oran değişmez; tuz da su da aynı oranda azalır. Sorunun hangi durumu anlattığını önce belirle."
    },
    {
      "type": "example",
      "title": "Buharlaştırma",
      "q": "%10'luk 500 g tuzlu sudan kaç gram su buharlaşırsa oran %25 olur?",
      "a": "Tuz 50 g ve sabit ⇒ yeni karışım 200 g ⇒ 300 g su buharlaşır",
      "say": "Tuz miktarı elli gramdır ve buharlaşmada değişmez. Elli gram, yeni karışımın dörtte biri olacağına göre karışım iki yüz gram olmalıdır. Demek ki üç yüz gram su buharlaşmıştır."
    },
    {
      "type": "bullets",
      "title": "Ağırlıklı ortalama",
      "items": [
        "Sonuç iki yüzdenin arasındadır",
        "Miktarı fazla olana daha yakındır",
        "Miktarlar uzaklıklarla ters orantılı"
      ],
      "say": "Karışımın yüzdesi ağırlıklı bir ortalamadır; istatistikte gördüğün aritmetik ortalamanın, her değerin miktarı kadar sayıldığı hâlidir. Bu yüzden sonuç iki yüzdenin arasında çıkar ve miktarı fazla olana daha yakındır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Saf maddeyi ayrı izle",
        "Yüzdeler toplanmaz",
        "Su %0, saf madde %100",
        "Buharlaşmada madde sabit"
      ],
      "say": "Özetleyelim: Saf madde miktarını ayrı izle, yüzdeleri asla doğrudan toplama. Suyu yüzde sıfır, saf maddeyi yüzde yüz olarak düşün. Buharlaşmada ve su eklemede madde miktarı sabit kalır. Şimdi mini teste geçelim!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t2",
  "id": "mat-isci-havuz-problemleri",
  "title": "İşçi ve Havuz Problemleri",
  "minutes": 45,
  "level": 2,
  "freq": 2,
  "summary": "İşi birim zamanda yapılan iş miktarıyla (kapasiteyle) düşünmeyi; birlikte çalışma, sonradan katılma ve dolduran-boşaltan musluk durumlarını tek bir kalıpla çözmeyi öğreneceksin.",
  "goals": [
    "Bir işi tek başına bitirme süresinden birim zamandaki iş miktarını hesaplar.",
    "Birlikte çalışma, ayrılma ve sonradan katılma durumlarını denklemle modeller.",
    "Dolduran ve boşaltan muslukları işaretli kapasitelerle karşılaştırır; dolum grafiğinin eğimini yorumlar.",
    "İşçi sayısı, süre ve iş miktarı arasındaki doğru ve ters orantıları yorumlar."
  ],
  "outcomes": [
    {
      "code": "MAT.9.2.3",
      "text": "Doğrusal fonksiyonlarla ifade edilebilen denklem ve eşitsizlikler içeren problem çözebilme"
    }
  ],
  "basis": "Programda ayrı çıktı değildir; MAT.9.2.3 kapsamında doğrusal denklem/eşitsizlikle modellenen bağlam problemi olarak işlenir (9. sınıf 2. Tema uygulamaları: ekonomi, fizik bağlamlı gerçek yaşam problemleri). TYT'de her yıl sorulur.",
  "sections": [
    {
      "h": "Temel fikir: birim zamanda yapılan iş",
      "body": "Bir işi tek başına **a saatte** bitiren biri, bir saatte işin **1/a**'sını yapar. Bu değere o kişinin **kapasitesi** (iş hızı) denir.\n\n`İş = kapasite · zaman`\n\nBirlikte çalışan kişilerin kapasiteleri **toplanır**. Bir işi A tek başına a saatte, B tek başına b saatte bitiriyorsa ikisi birlikte t saatte bitirir:\n\n`1/a + 1/b = 1/t`\n\nÖrnek: A işi 6, B 12 saatte bitiriyor. Birlikte bir saatte 1/6 + 1/12 = 3/12 = 1/4 iş yapılır; iş **4 saatte** biter.\n\n> Dikkat: Süreler toplanmaz, kapasiteler toplanır. Birlikte geçen süre, her zaman en hızlı kişinin tek başına süresinden kısadır."
    },
    {
      "h": "Toplam işe uygun sayı vermek",
      "body": "Kesirlerle uğraşmamak için **toplam işe sürelerin EKOK'u** kadar birim ver. Yukarıdaki örnekte iş 12 birim olsun: A saatte 2, B saatte 1 birim yapar; birlikte saatte 3 birim yaparlar ve 12 birimlik iş 4 saatte biter.\n\nBu yöntem özellikle \"bir süre birlikte çalıştılar, sonra biri ayrıldı\" türü sorularda işini kolaylaştırır.\n\nÖrnek: A ve B yukarıdaki hızlarla 2 saat birlikte çalışıyor, sonra A ayrılıyor. 2 saatte 3 · 2 = 6 birim biter. Kalan 6 birimi B, saatte 1 birimle **6 saatte** bitirir. İş toplam 8 saatte tamamlanır."
    },
    {
      "h": "İşçi sayısı, süre ve iş miktarı",
      "body": "Aynı kapasitede çalışan işçilerde iş miktarı, işçi sayısı ve süre arasında şu bağıntı vardır:\n\n`(işçi sayısı · gün · günlük saat) / iş miktarı = sabit`\n\n- İşçi sayısı artarsa süre **ters orantılı** olarak azalır.\n- İş miktarı artarsa süre **doğru orantılı** olarak artar.\n\nÖrnek: 6 işçi bir duvarı 10 günde örüyor. Aynı hızdaki 15 işçi aynı duvarı 6 · 10 / 15 = **4 günde** örer. Aynı 6 işçi iki katı uzunluktaki bir duvarı 20 günde örer.\n\nSabit bir işte işçi sayısı n ile süre t arasındaki `t = k / n` bağıntısı, 10. sınıfta inceleyeceğin rasyonel referans fonksiyonun (1/x) bir modelidir.\n\n> İpucu: İşçilerin kapasiteleri farklıysa (\"usta, çıraktan 2 kat hızlı çalışıyor\") ustaya 2, çırağa 1 birimlik kapasite ver."
    },
    {
      "h": "Havuz problemleri ve dolum grafiği",
      "body": "Havuz problemleri, işçi problemlerinin musluklu hâlidir. Dolduran musluğun kapasitesi **artı**, boşaltan musluğun kapasitesi **eksi** işaretle yazılır.\n\nÖrnek: Bir musluk boş havuzu 4 saatte dolduruyor, dipteki tahliye musluğu dolu havuzu 6 saatte boşaltıyor. İkisi birlikte açıkken havuzun saatte `1/4 − 1/6 = 1/12`'si dolar; havuz **12 saatte** dolar.\n\nHavuzdaki su miktarı zamana bağlı **doğrusal bir fonksiyondur**. İçinde 200 L su bulunan bir depoyu saatte 50 L dolduran musluk açılırsa t saat sonra depoda `V(t) = 200 + 50t` litre su olur. Grafik düşey ekseni 200'de kesen ve **eğimi 50 L/sa**, yani birim zamanda dolan miktar olan bir doğrudur. Tahliye musluğu da açılırsa eğim net hıza düşer; eğim negatifse depo boşalıyordur.\n\nDikkat edilecek ayrıntılar:\n\n- Havuz başlangıçta yarı doluysa yapılacak iş 1 değil, 1/2'dir.\n- Boşaltma hızı doldurma hızından büyükse havuz hiç dolmaz.\n- Musluklar farklı saatlerde açılıyorsa her musluğun **açık kaldığı süreyi** ayrı ayrı yaz."
    },
    {
      "h": "Bağlam: üretim ve paylaşım",
      "body": "Bağlam temelli sorularda bu konu çoğu zaman gerçek bir üretim süreciyle karşına çıkar: iki yazıcının bir broşür baskısını paylaşması, bir proje ekibinde görev dağılımı ya da bir barajın dolması gibi. Bu sorularda önce her makinenin ya da kişinin **saatlik üretimini** bir tabloya yaz. Kapasite doğrudan adet olarak verildiyse (\"saatte 60 davetiye\") kesirle uğraşmana hiç gerek kalmaz.\n\nBirlikte yapılan bir işin ücreti genellikle **yapılan iş oranında** paylaştırılır. A saatte 2 birim, B saatte 1 birim iş yapıyorsa birlikte çalıştıkları sürede kazancın 2/3'ü A'ya, 1/3'ü B'ye düşer."
    }
  ],
  "keyPoints": [
    "Bir işi a saatte bitirenin kapasitesi saatte 1/a iştir.",
    "Birlikte çalışmada kapasiteler toplanır: 1/a + 1/b = 1/t.",
    "Toplam işe sürelerin EKOK'u kadar birim vermek kesirlerden kurtarır.",
    "İşçi sayısı ile süre ters, iş miktarı ile süre doğru orantılıdır.",
    "Boşaltan musluk eksi kapasiteyle yazılır: 1/a − 1/b.",
    "Havuzdaki su miktarı zamanla doğrusal değişir; grafiğin eğimi birim zamanda dolan (net) miktardır.",
    "Havuz kısmen doluysa yapılacak iş 1 değil, boş kalan kesirdir.",
    "Birlikte geçen süre, en hızlı kişinin tek başına süresinden kısadır."
  ],
  "pitfalls": [
    "Süreleri toplamak ya da ortalamasını almak: 6 ve 12 saatte bitirenler birlikte 9 saatte değil, 4 saatte bitirir.",
    "Sonradan katılan ya da ayrılan kişinin çalıştığı süreyi yanlış yazmak.",
    "Boşaltan musluğu artı işaretle yazmak.",
    "Havuzun başlangıçta dolu olan kısmını hesaba katmamak."
  ],
  "examples": [
    {
      "q": "Bir işi Ayşe tek başına 10 günde, Burak tek başına 15 günde bitirebiliyor. İkisi birlikte işe başlıyor, 3 gün sonra Burak ayrılıyor. Ayşe kalan işi kaç günde bitirir?",
      "a": "İşe 30 birim de (10 ve 15'in EKOK'u). Ayşe günde 3, Burak günde 2 birim yapar.\n\n- 3 günde birlikte: (3 + 2) · 3 = 15 birim.\n- Kalan iş: 30 − 15 = 15 birim.\n- Ayşe tek başına: 15 / 3 = **5 gün**.\n\nİş toplam 3 + 5 = 8 günde biter."
    },
    {
      "q": "Boş bir havuzu A musluğu 4 saatte, B musluğu 6 saatte dolduruyor; C musluğu dolu havuzu 12 saatte boşaltıyor. Üç musluk birlikte açılırsa boş havuz kaç saatte dolar?",
      "a": "Havuza 12 birim de. A saatte 3, B saatte 2 birim doldurur; C saatte 1 birim boşaltır.\n\nSaatlik net dolum: 3 + 2 − 1 = 4 birim.\n\n12 / 4 = **3 saat**. Kesirlerle: 1/4 + 1/6 − 1/12 = 4/12 = 1/3, yani havuz 3 saatte dolar."
    }
  ],
  "quiz": [
    {
      "q": "Bir işi A tek başına 12 saatte, B tek başına 24 saatte bitiriyor. İkisi birlikte bu işi kaç saatte bitirir?",
      "choices": [
        "6",
        "7",
        "8",
        "9",
        "18"
      ],
      "answer": 2,
      "why": "1/12 + 1/24 = 2/24 + 1/24 = 3/24 = 1/8. Birlikte saatte işin 1/8'ini yaparlar; iş 8 saatte biter. 18, sürelerin ortalamasıdır ve yanlıştır."
    },
    {
      "q": "8 işçi bir işi 15 günde bitiriyor. Aynı kapasitedeki 12 işçi bu işin 2 katını kaç günde bitirir?",
      "choices": [
        "10",
        "12",
        "15",
        "18",
        "20"
      ],
      "answer": 4,
      "why": "Bir iş için 8 · 15 = 120 işçi-gün gerekir. İki katı iş 240 işçi-gündür. 12 işçiyle 240 / 12 = 20 gün sürer."
    },
    {
      "q": "Yarısı dolu bir havuzun dolduran musluğu, boş havuzu tek başına 8 saatte dolduruyor. Havuzun dibindeki tahliye musluğu ise dolu havuzu 12 saatte boşaltıyor. İki musluk birlikte açılırsa havuzun tamamı kaç saatte dolar?",
      "choices": [
        "12",
        "24",
        "6",
        "16",
        "20"
      ],
      "answer": 0,
      "why": "Net dolum hızı 1/8 − 1/12 = 3/24 − 2/24 = 1/24 havuz/saat. Doldurulacak kısım 1/2 olduğu için süre (1/2) · 24 = 12 saattir. 24 saat, boş havuzun dolma süresidir."
    },
    {
      "q": "Bir okulun mezuniyet töreni için 660 davetiye basılacaktır. Okuldaki eski yazıcı saatte 60, yeni yazıcı saatte 90 davetiye basıyor. Eski yazıcı baskıya tek başına başlıyor; 1 saat sonra yeni yazıcı da çalışmaya başlıyor. Baskı, eski yazıcının çalışmaya başlamasından kaç saat sonra tamamlanır?",
      "choices": [
        "4",
        "5",
        "6",
        "7",
        "8"
      ],
      "answer": 1,
      "why": "İlk saatte yalnızca eski yazıcı 60 davetiye basar; kalan 600 davetiyedir. İki yazıcı birlikte saatte 60 + 90 = 150 davetiye basar: 600 / 150 = 4 saat. Toplam süre 1 + 4 = 5 saattir. 4 diyen, ilk saati unutmuştur."
    },
    {
      "q": "Bir inşaatta çalışan usta, çıraktan 2 kat hızlı çalışmaktadır. Usta ile çırak birlikte bir duvarı 6 günde örüyor. Çırak bu duvarı tek başına kaç günde örer?",
      "choices": [
        "9",
        "12",
        "15",
        "18",
        "24"
      ],
      "answer": 3,
      "why": "Çırağın günlük kapasitesi 1 birim, ustanınki 2 birim olsun. Birlikte günde 3 birim, 6 günde 18 birim iş yaparlar; duvar 18 birimdir. Çırak tek başına 18 / 1 = 18 günde örer. Usta ise 18 / 2 = 9 günde örer."
    },
    {
      "q": "Bir su deposuna bağlanan musluk açıldıktan sonra depodaki su miktarı aşağıdaki gibi ölçülmüştür.\n\n| Zaman (dk) | 0 | 10 | 20 | 30 |\n| --- | --- | --- | --- | --- |\n| Su (L) | 120 | 270 | 420 | 570 |\n\nMusluk aynı hızla akmaya devam ederse 1.200 litrelik depo, musluğun açılmasından kaç dakika sonra tamamen dolar?",
      "choices": [
        "60",
        "64",
        "68",
        "72",
        "80"
      ],
      "answer": 3,
      "why": "Su her 10 dakikada 150 L artıyor; eğim 15 L/dk'dır. V(t) = 120 + 15t = 1.200 ⇒ 15t = 1.080 ⇒ t = 72 dakika. 80 diyen, depoda başlangıçta bulunan 120 L suyu hesaba katmamıştır (1.200 / 15)."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "İşçi ve Havuz Problemleri",
      "subtitle": "Süreler değil, hızlar toplanır",
      "say": "Merhaba! Bu derste işçi ve havuz problemlerini öğreneceğiz. Bütün soruların anahtarı, işi zamana göre değil, birim zamanda yapılan iş miktarına, yani kapasiteye göre düşünmek. Bu bakış açısını kazandığında musluklar da yazıcılar da aynı kalıba girer."
    },
    {
      "type": "formula",
      "title": "Kapasite",
      "formula": "1/a + 1/b = 1/t",
      "note": "a, b: tek başına süreler · t: birlikte süre",
      "say": "Bir işi a saatte bitiren biri, saatte işin a'da birini yapar. Birlikte çalışanların kapasiteleri toplanır. a'da bir ile b'de birin toplamı, birlikte geçen sürenin t'de birine eşittir. Süreleri değil, bu kapasiteleri toplarız."
    },
    {
      "type": "steps",
      "title": "EKOK yöntemi",
      "items": [
        "Toplam işe sürelerin EKOK'unu ver",
        "Herkesin saatlik payını bul",
        "Çalışılan süreleri ayrı yaz",
        "Kalan işi kalan kapasiteye böl"
      ],
      "say": "Kesirlerle uğraşmak istemiyorsan işe sürelerin ortak katı kadar birim ver. Sonra her kişinin bir saatte kaç birim yaptığını bul. Kim ne kadar çalıştıysa ayrı ayrı yaz, kalan işi de kalan kapasiteye bölerek süreyi hesapla."
    },
    {
      "type": "example",
      "title": "Birlikte çalışma",
      "q": "A işi 6, B 12 saatte bitiriyor. Birlikte kaç saatte bitirirler?",
      "a": "İş 12 birim: A saatte 2, B saatte 1 ⇒ 12 / 3 = 4 saat",
      "say": "İşe on iki birim diyelim. A saatte iki, B saatte bir birim yapar; birlikte saatte üç birim ederler. On iki birimlik iş dört saatte biter. Dikkat et, sürelerin ortalamasını alıp dokuz saat demek çok yaygın bir hatadır."
    },
    {
      "type": "compare",
      "title": "Havuzda işaretler",
      "left": {
        "label": "Dolduran musluk",
        "items": [
          "Kapasite artı",
          "Saatte 1/a dolar"
        ]
      },
      "right": {
        "label": "Boşaltan musluk",
        "items": [
          "Kapasite eksi",
          "Saatte 1/b boşalır"
        ]
      },
      "say": "Havuz sorularında dolduran musluğun kapasitesini artı, boşaltan musluğun kapasitesini eksi yazarız. Net dolum hızı bunların toplamıdır. Havuz başlangıçta kısmen doluysa yalnızca boş kalan kısmı doldurmamız gerektiğini unutma."
    },
    {
      "type": "bullets",
      "title": "Dolum grafiği bir doğrudur",
      "items": [
        "V(t) = başlangıçtaki su + hız · t",
        "Eğim = birim zamanda dolan miktar",
        "Eğim negatifse depo boşalıyor"
      ],
      "say": "Depodaki su miktarı zamanla doğrusal değişir. Grafik, düşey ekseni başlangıçtaki su miktarında keser ve eğimi musluğun birim zamanda doldurduğu miktara eşittir. Tahliye musluğu açılınca eğim azalır; eğim eksiye düşerse depo boşalıyor demektir."
    },
    {
      "type": "bullets",
      "title": "İşçi sayısı ve süre",
      "items": [
        "İşçi artarsa süre azalır (ters orantı)",
        "İş artarsa süre artar (doğru orantı)",
        "İşçi · gün / iş = sabit"
      ],
      "say": "Aynı hızdaki işçilerde işçi sayısı ile süre ters orantılıdır; bu ilişkiyi onuncu sınıfta rasyonel fonksiyon olarak göreceksin. İş miktarı ile süre ise doğru orantılıdır. İşçi sayısı ile gün sayısının çarpımını iş miktarına bölersek hep aynı sabiti buluruz."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Kapasite = 1 / süre",
        "Kapasiteler toplanır",
        "Boşaltan musluk eksi",
        "Dolum grafiğinde eğim = hız"
      ],
      "say": "Özetleyelim: Kapasite, sürenin tersidir ve birlikte çalışanların kapasiteleri toplanır. Boşaltan musluk eksi işaretle yazılır. Depodaki su zamanla doğrusal değişir ve eğim dolum hızını verir. Sonradan katılanın çalıştığı süreyi ayrı hesapla. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "mat-9-t2",
  "id": "mat-hareket-problemleri",
  "title": "Hareket Problemleri",
  "minutes": 55,
  "level": 3,
  "freq": 3,
  "summary": "Yol = hız · zaman bağıntısını konum–zaman grafiğiyle birlikte kullanarak karşılaşma, yetişme, molalı hareket, ortalama hız, dairesel pist, akıntı ve tren sorularını çözmeyi öğreneceksin.",
  "goals": [
    "Yol, hız ve zaman arasındaki ilişkiyi birimlere dikkat ederek kullanır.",
    "Konum–zaman grafiğini doğrusal fonksiyon olarak okur; eğimi hız, kesişim noktasını karşılaşma anı ve yeri olarak yorumlar.",
    "Mola içeren hareketi parçalı tanımlı fonksiyonla gösterir.",
    "Ortalama hızı toplam yol ve toplam süre üzerinden hesaplar, hızların ortalamasıyla karşılaştırır.",
    "Dairesel pistte karşılaşma ve tur bindirme durumlarını modeller."
  ],
  "outcomes": [
    {
      "code": "MAT.9.2.3",
      "text": "Doğrusal fonksiyonlarla ifade edilebilen denklem ve eşitsizlikler içeren problem çözebilme"
    },
    {
      "code": "MAT.9.2.1",
      "text": "Gerçek sayılarda f(x) = x şeklinde tanımlı doğrusal referans fonksiyonun nitel özellikleri ile bu fonksiyondan türetilen g(x) = a · f(x ± r) ± k, (a, r, k ∈ ℝ, a ≠ 0) doğrusal fonksiyonların nitel özelliklerine ilişkin matematiksel muhakeme yapabilme"
    }
  ],
  "basis": "Programda ayrı çıktı değildir; MAT.9.2.3 kapsamında doğrusal denklem/eşitsizlikle modellenen bağlam problemi olarak işlenir (9. sınıf 2. Tema uygulamaları: ekonomi, fizik bağlamlı gerçek yaşam problemleri). TYT'de her yıl sorulur.",
  "sections": [
    {
      "h": "Temel bağıntı ve birimler",
      "body": "Sabit hızla hareket eden bir aracın aldığı yol:\n\n`Yol = Hız · Zaman` (x = V · t)\n\nBirimler uyumlu olmalıdır: Hız km/sa ise zaman saat, yol km olur. Dakika verilmişse saate çevir: 45 dakika 3/4 saattir. Kullanışlı dönüşüm: `1 m/sn = 3,6 km/sa`; örneğin 20 m/sn = 72 km/sa.\n\nBu bağıntı, fizik dersinde gördüğün **sabit hızlı hareketin** ta kendisidir: hız değişmediği için eşit sürelerde eşit yollar alınır."
    },
    {
      "h": "Konum–zaman grafiği: doğrusal fonksiyon",
      "body": "Başlangıç noktasından x₀ uzakta bulunan ve sabit V hızıyla giden bir aracın konumu `x(t) = x₀ + V · t` doğrusal fonksiyonudur. Grafiğin **eğimi hızı**, düşey ekseni kestiği nokta başlangıç konumunu verir. Konumu azalan araç ters yönde gidiyordur (eğim negatif).\n\nİki aracın grafiklerinin **kesişim noktası**, karşılaşma anını ve yerini birlikte verir. A şehrinden 60 km/sa ile çıkan araç için x = 60t, 300 km ötedeki B şehrinden ona doğru 90 km/sa ile çıkan araç için x = 300 − 90t olur: 60t = 300 − 90t ⇒ t = 2 saat, x = 120 km. Araçlar 2 saat sonra A'dan 120 km uzakta karşılaşır.\n\n**Mola** veren bir aracın konumu parçalı tanımlı bir fonksiyonla gösterilir. 80 km/sa ile 2 saat gidip yarım saat mola veren, sonra aynı hızla devam eden araç için:\n\n- 0 ≤ t ≤ 2 ⇒ x(t) = 80t\n- 2 < t ≤ 2,5 ⇒ x(t) = 160\n- t > 2,5 ⇒ x(t) = 160 + 80(t − 2,5)\n\nMolada grafik yataydır: eğim, yani hız sıfırdır."
    },
    {
      "h": "Karşılaşma ve yetişme",
      "body": "İki hareketli arasındaki mesafenin hangi hızla değiştiğine bakarsın:\n\n| Durum | Mesafe değişim hızı | Süre |\n| --- | --- | --- |\n| Zıt yönde, birbirine doğru (karşılaşma) | V₁ + V₂ | t = x / (V₁ + V₂) |\n| Aynı yönde, arkadaki hızlı (yetişme) | V₁ − V₂ | t = x / (V₁ − V₂) |\n\nYukarıdaki örnekte 300 / (60 + 90) = 2 saat bulunur; grafik yöntemiyle aynı sonuç. Hızlı olan 40 km geriden başlayıp öndekinden 20 km/sa daha hızlı giderse ona 40 / 20 = **2 saatte** yetişir.\n\n> Dikkat: Araçlar farklı saatlerde yola çıkıyorsa önce erken çıkanın tek başına aldığı yolu hesapla, sonra kalan mesafeye bu kalıbı uygula."
    },
    {
      "h": "Ortalama hız",
      "body": "Ortalama hız, **toplam yolun toplam süreye** bölümüdür; hızların aritmetik ortalaması değildir. Molalar da toplam süreye dahildir.\n\n`V(ort) = toplam yol / toplam süre`\n\nAynı yol gidişte V₁, dönüşte V₂ hızıyla alınırsa `V(ort) = 2 · V₁ · V₂ / (V₁ + V₂)` olur. 60 km/sa ile gidip 40 km/sa ile dönen aracın ortalama hızı 2 · 60 · 40 / 100 = **48 km/sa**'tir, 50 değil. Yavaş giderken daha uzun süre geçtiği için ortalama, düşük hıza daha yakındır.\n\nEşit **sürelerde** farklı hızlarla gidiliyorsa ortalama hız, hızların aritmetik ortalamasına eşittir. Konum–zaman grafiğinde ortalama hız, başlangıç ve bitiş noktalarını birleştiren doğrunun eğimidir."
    },
    {
      "h": "Dairesel pist, akıntı ve uzun araçlar",
      "body": "Çevresi Ç olan pistte aynı noktadan aynı anda başlayan iki koşucu **zıt yönde** koşarsa her karşılaşmada birlikte bir tur tamamlar: `t = Ç / (V₁ + V₂)`. **Aynı yönde** koşarlarsa hızlı olan yavaşa bir tur bindirince yan yana gelirler: `t = Ç / (V₁ − V₂)`. 400 m'lik pistte 5 m/sn ve 3 m/sn hızlı koşucular zıt yönde 50 saniyede, aynı yönde 200 saniyede ilk kez karşılaşır; n'inci karşılaşma için süreyi n ile çarparsın.\n\n- **Akıntı:** Teknenin durgun sudaki hızı V, akıntı hızı a ise tekne akıntı yönünde V + a, akıntıya karşı V − a hızla gider. Bu iki hız biliniyorsa V = (toplamları) / 2, a = (farkları) / 2 olur.\n- **Tren ve tünel:** L uzunluğundaki tren, T uzunluğundaki tünelden **tamamen** geçerken L + T kadar yol alır; bir direğin önünden geçerken yalnızca L kadar."
    }
  ],
  "keyPoints": [
    "x = V · t; birimleri uyumlu yaz (km/sa ile saat, m/sn ile saniye). 1 m/sn = 3,6 km/sa.",
    "Konum–zaman grafiği x(t) = x₀ + V · t doğrusudur; eğim hız, düşey eksen kesimi başlangıç konumudur.",
    "İki grafiğin kesişim noktası karşılaşma anını ve yerini verir.",
    "Molalı hareket parçalı fonksiyondur; molada grafik yataydır (hız 0).",
    "Karşılaşma: t = x / (V₁ + V₂). Yetişme: t = x / (V₁ − V₂).",
    "Ortalama hız = toplam yol / toplam süre; gidiş-dönüşte 2 · V₁ · V₂ / (V₁ + V₂).",
    "Dairesel pistte zıt yönde Ç / (V₁ + V₂), aynı yönde Ç / (V₁ − V₂) sürede karşılaşılır.",
    "Akıntı yönünde V + a, akıntıya karşı V − a.",
    "Tren tünelden tamamen geçerken L + T yol alır."
  ],
  "pitfalls": [
    "Ortalama hızı hızların aritmetik ortalaması sanmak.",
    "Molalı harekette ortalama hızı hesaplarken mola süresini toplam süreye katmamak.",
    "Dakikayı saate çevirmeden km/sa ile çarpmak.",
    "Farklı saatlerde yola çıkan araçlarda erken çıkanın aldığı yolu hesaba katmamak.",
    "Tünel sorusunda trenin kendi uzunluğunu eklememek."
  ],
  "examples": [
    {
      "q": "Bir otobüs saat 08.00'de 80 km/sa hızla, bir otomobil saat 09.00'da aynı yerden ve aynı yönde 100 km/sa hızla yola çıkıyor. Otomobil otobüse saat kaçta yetişir?",
      "a": "Saat 09.00'a kadar otobüs tek başına 80 · 1 = 80 km yol alır.\n\nOtomobil aradaki 80 km'yi 100 − 80 = 20 km/sa'lik fark hızla kapatır:\n\n`t = 80 / 20 = 4 saat`\n\nYetişme saati 09.00 + 4 saat = **13.00**.\n\nGrafikle kontrol: t'yi 08.00'den itibaren saat olarak ölçersek otobüs için x = 80t, otomobil için x = 100(t − 1) olur. 80t = 100t − 100 ⇒ t = 5, yani saat 13.00; iki araç da başlangıçtan 400 km uzaktadır."
    },
    {
      "q": "Bir bisikletli A'dan B'ye 20 km/sa, B'den A'ya 30 km/sa hızla gidip dönüyor. Bisikletlinin tüm yolculuktaki ortalama hızı kaç km/sa olur?",
      "a": "Yol uzunluğuna 60 km de (20 ve 30'un EKOK'u). Gidiş 60 / 20 = 3 saat, dönüş 60 / 30 = 2 saat sürer.\n\n`V(ort) = 120 / 5 = 24 km/sa`\n\nFormülle: 2 · 20 · 30 / 50 = 24. Hızların ortalaması olan 25 yanlıştır."
    }
  ],
  "quiz": [
    {
      "q": "Aynı düz yol üzerinde birbirine doğru sabit hızlarla hareket eden iki aracın A şehrine uzaklıkları (km) zamana göre tabloda verilmiştir.\n\n| Zaman (saat) | 0 | 1 | 2 |\n| --- | --- | --- | --- |\n| 1. araç | 0 | 70 | 140 |\n| 2. araç | 450 | 370 | 290 |\n\nAraçlar karşılaştığında A şehrine uzaklıkları kaç km olur?",
      "choices": [
        "150",
        "180",
        "200",
        "210",
        "240"
      ],
      "answer": 3,
      "why": "Tablodan 1. araç için x = 70t, 2. araç için x = 450 − 80t yazılır. 70t = 450 − 80t ⇒ 150t = 450 ⇒ t = 3 saat. Karşılaşma yeri x = 70 · 3 = 210 km. 240, 2. aracın 3 saatte aldığı yoldur."
    },
    {
      "q": "Bir bisikletlinin evine olan uzaklığı d (km), yola çıktıktan sonra geçen süre t (saat) olmak üzere parçalı olarak şöyle veriliyor:\n\n- 0 ≤ t ≤ 2 için d(t) = 18t\n- 2 < t ≤ 3 için d(t) = 36\n- 3 < t ≤ 5 için d(t) = 36 + 12(t − 3)\n\nBuna göre bisikletlinin ilk 5 saatteki ortalama hızı kaç km/sa'tir?",
      "choices": [
        "10",
        "12",
        "14",
        "15",
        "18"
      ],
      "answer": 1,
      "why": "5 saatin sonunda d(5) = 36 + 12 · 2 = 60 km. Ortalama hız 60 / 5 = 12 km/sa. Mola saatini (2 < t ≤ 3, grafik yatay) toplam süreden çıkarıp 60 / 4 = 15 bulmak yanlıştır; hızların ortalaması olan 15 de yanlıştır."
    },
    {
      "q": "Bir araç bir yolu 90 km/sa hızla gidip aynı yolu 60 km/sa hızla dönüyor. Aracın tüm yolculuktaki ortalama hızı kaç km/sa olur?",
      "choices": [
        "72",
        "75",
        "70",
        "78",
        "80"
      ],
      "answer": 0,
      "why": "V(ort) = 2 · 90 · 60 / (90 + 60) = 10.800 / 150 = 72 km/sa. Hızların ortalaması olan 75 yanlıştır; yavaş giderken daha uzun süre geçtiği için sonuç 60'a daha yakındır."
    },
    {
      "q": "Çevresi 600 m olan dairesel bir koşu pistinde Can ve Ece aynı noktadan, aynı anda ve aynı yönde koşmaya başlıyor. Can'ın hızı 5 m/sn, Ece'nin hızı 3 m/sn'dir. Can, Ece'ye ilk kez kaç saniye sonra tur bindirir?",
      "choices": [
        "75",
        "120",
        "200",
        "300",
        "600"
      ],
      "answer": 3,
      "why": "Aynı yönde aradaki fark saniyede 5 − 3 = 2 m açılır. Tur bindirmek için fark 600 m olmalıdır: 600 / 2 = 300 saniye. 75 saniye, zıt yönde koşsalardı ilk karşılaşma süresi olurdu."
    },
    {
      "q": "Bir navigasyon uygulaması, Elif'in evinden okuluna olan 12 km'lik yolun ilk 8 km'sini 40 km/sa, kalan 4 km'sini trafik nedeniyle 16 km/sa ortalama hızla gideceğini gösteriyor. Elif evden saat 07.30'da çıkarsa okula saat kaçta varır?",
      "choices": [
        "07.48",
        "07.52",
        "07.57",
        "08.00",
        "08.03"
      ],
      "answer": 2,
      "why": "İlk bölüm 8 / 40 = 0,2 saat = 12 dakika, ikinci bölüm 4 / 16 = 0,25 saat = 15 dakika sürer. Toplam 27 dakika; 07.30 + 27 dakika = 07.57."
    },
    {
      "q": "Bir tur teknesi, bir nehirde iki iskele arasındaki 48 km'lik yolu akıntı yönünde 2 saatte, akıntıya karşı 3 saatte alıyor. Teknenin durgun sudaki hızı kaç km/sa'tir?",
      "choices": [
        "4",
        "8",
        "12",
        "16",
        "20"
      ],
      "answer": 4,
      "why": "Akıntı yönünde hız 48 / 2 = 24 km/sa, akıntıya karşı 48 / 3 = 16 km/sa. Durgun sudaki hız (24 + 16) / 2 = 20 km/sa; akıntı hızı (24 − 16) / 2 = 4 km/sa."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Hareket Problemleri",
      "subtitle": "Yol, hız, zaman ve grafik",
      "say": "Merhaba! Bu derste hareket problemlerini öğreneceğiz. Karşılaşma, yetişme, ortalama hız ve dairesel pist sorularının hepsi tek bir bağıntıdan doğar: Yol, hız ile zamanın çarpımına eşittir. Bu bağıntıyı bir de konum zaman grafiği olarak, yani doğrusal bir fonksiyon olarak okuyacağız."
    },
    {
      "type": "formula",
      "title": "Temel bağıntı",
      "formula": "x = V · t",
      "note": "1 m/sn = 3,6 km/sa",
      "say": "Alınan yol, hız ile zamanın çarpımıdır; fizikte gördüğün sabit hızlı hareket budur. Birimlerin uyumlu olmasına dikkat et; hız saatte kilometre ise zamanı da saat olarak yaz. Metre bölü saniyeyi kilometre bölü saate çevirmek için üç virgül altıyla çarparız."
    },
    {
      "type": "bullets",
      "title": "Konum–zaman grafiği",
      "items": [
        "x(t) = x₀ + V · t bir doğrudur",
        "Eğim = hız",
        "Kesişim = karşılaşma anı ve yeri",
        "Mola: yatay parça, hız sıfır"
      ],
      "say": "Sabit hızla giden bir aracın konumu zamanın doğrusal fonksiyonudur. Doğrunun eğimi hızı verir. İki aracın doğrularının kesiştiği nokta, karşılaşma anını ve yerini birlikte gösterir. Araç mola verirse grafik yatay bir parçayla devam eder; bu parçalı tanımlı bir fonksiyondur."
    },
    {
      "type": "example",
      "title": "Grafikle karşılaşma",
      "q": "x = 60t ve x = 300 − 90t. Araçlar ne zaman, nerede karşılaşır?",
      "a": "60t = 300 − 90t ⇒ t = 2 saat, x = 120 km",
      "say": "Birinci aracın konumu altmış t, ikincisininki üç yüz eksi doksan t. İki konumu eşitleriz ve t iki saat çıkar. Bu anda birinci araç yüz yirmi kilometre yol almıştır; karşılaşma yeri A şehrinden yüz yirmi kilometre uzaktadır."
    },
    {
      "type": "compare",
      "title": "Karşılaşma ve yetişme",
      "left": {
        "label": "Zıt yön",
        "items": [
          "Hızlar toplanır",
          "t = x / (V₁ + V₂)"
        ]
      },
      "right": {
        "label": "Aynı yön",
        "items": [
          "Hızlar çıkarılır",
          "t = x / (V₁ − V₂)"
        ]
      },
      "say": "İki araç birbirine doğru gidiyorsa aradaki mesafe, hızlarının toplamıyla kapanır. Aynı yönde gidiyorlarsa ve arkadaki daha hızlıysa mesafe, hızlarının farkıyla kapanır. Mesafeyi bu hıza bölersen süreyi bulursun."
    },
    {
      "type": "formula",
      "title": "Ortalama hız",
      "formula": "V(ort) = toplam yol / toplam süre",
      "note": "Gidiş-dönüş: 2 · V₁ · V₂ / (V₁ + V₂)",
      "say": "Ortalama hız, toplam yolun toplam süreye bölümüdür; hızların ortalaması değildir ve molalar da süreye dahildir. Aynı yolu farklı hızlarla gidip dönüyorsak iki hızın çarpımının iki katını hızların toplamına böleriz."
    },
    {
      "type": "bullets",
      "title": "Özel durumlar",
      "items": [
        "Pist, zıt yön: Ç / (V₁ + V₂)",
        "Pist, aynı yön: Ç / (V₁ − V₂)",
        "Akıntı: V + a ve V − a",
        "Tren tünelden geçerken: L + T"
      ],
      "say": "Dairesel pistte zıt yönde koşanlar birlikte bir tur tamamlayınca, aynı yönde koşanlar ise hızlı olan bir tur bindirince karşılaşır. Nehirde akıntı yönünde hızlar toplanır, karşı yönde çıkarılır. Tünelden geçen tren, kendi boyu kadar fazladan yol alır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "x = V · t",
        "Grafikte eğim hız, kesişim karşılaşma",
        "Ortalama hız ≠ hızların ortalaması",
        "Pistte bir tur = çevre"
      ],
      "say": "Özetleyelim: Yol, hız çarpı zamandır. Konum zaman grafiğinde eğim hızı, kesişim de karşılaşmayı verir. Ortalama hızı toplam yol ve toplam süreden bul. Pist sorularında bir tur, pistin çevresi kadar yoldur. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t4",
  "id": "mat-fonksiyon-kavrami",
  "title": "Fonksiyon Olma Şartları ve Nitel Özellikler",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Gerçek sayılarda fonksiyon olma şartını, düşey ve yatay doğru testlerini; işaret, artanlık-azalanlık, maksimum-minimum, sıfırlar, bire birlik, örtenlik ve teklik-çiftlik gibi nitel özellikleri grafik ve cebirle incelemeyi öğreneceksin.",
  "goals": [
    "Bir grafiğin ya da ilişkinin fonksiyon olup olmadığını düşey doğru testiyle değerlendirir.",
    "Tanım, değer ve görüntü kümelerini bağlamdan ve grafikten belirler.",
    "Grafik üzerinden sıfırları, işareti, artan-azalan aralıkları ve maksimum-minimum noktalarını yorumlar.",
    "Bire birliği yatay doğru testiyle, teklik-çiftliği simetri ve f(−x) hesabıyla inceler.",
    "Sıcaklık-zaman ve kâr-satış gibi bağlamlarda nitel özellikleri gerçek durum açısından yorumlar."
  ],
  "outcomes": [
    {
      "code": "MAT.10.4.1",
      "text": "Gerçek sayılarda fonksiyon olma şartları ile gerçek sayılarda tanımlı fonksiyonların nitel özelliklerini matematiksel temsillerle değerlendirebilme"
    }
  ],
  "sections": [
    {
      "h": "Fonksiyon: birbirine bağlı değişim",
      "body": "Fonksiyon kavramının temelinde iki niceliğin **birbirine bağlı değişimi** yatar: zamanla değişen sıcaklık, satış miktarına bağlı gelir, bir hareketlinin zamana bağlı konumu. Gerçek sayılarda tanımlı bir f fonksiyonu, tanım kümesindeki **her x'e tek bir f(x) değeri** karşılık getirir; x bağımsız, f(x) bağımlı değişkendir.\n\n- **Tanım kümesi:** x'in alabileceği değerler.\n- **Değer kümesi:** çıktıların içinde bulunabileceği küme (çoğu zaman ℝ).\n- **Görüntü kümesi:** f(x)'in gerçekten aldığı değerler; değer kümesinin alt kümesidir.\n\nBir hareketlinin konum-zaman ilişkisi fonksiyondur, çünkü hareketli belirli bir anda birden fazla noktada bulunamaz. Burada zaman negatif olamaz; tanım kümesini bağlam belirler.\n\n> Tarih notu: Eski uygarlıklar gök cisimlerinin zaman-konum ilişkisinde fonksiyon fikrini örtük olarak kullandı. 1700'lerde sembolik dil ve dik koordinat sistemi gelişince fonksiyonlar cebirsel ve grafik olarak temsil edilmeye başlandı. Euler, fiziksel nicelikler arasındaki bağımlı-bağımsız değişken ilişkisinden yola çıkarak fonksiyon tanımını ve sembollerini geliştirdi; Dirichlet (Dirikli) bu tanımı daha biçimsel hâle getirdi."
    },
    {
      "h": "Fonksiyon olma şartı ve düşey doğru testi",
      "body": "Bir grafik, tanım kümesindeki her x için **tam olarak bir** nokta içeriyorsa fonksiyon grafiğidir. Bunu **düşey doğru testiyle** denetlersin: Tanım kümesindeki her x'ten çizilen düşey doğru grafiği tam bir noktada kesmelidir. Bir çember ya da yan yatmış bir parabol (x = y²) bu testi geçemez; x = 4 için hem y = 2 hem y = −2 vardır.\n\nGrafik üzerindeki **(a, b) noktası f(a) = b** demektir. Kural verilmişse x yerine sayı yazılır: f(x) = 2x² − 3x + 1 ise f(−2) = 8 + 6 + 1 = 15. Parantez içinde ifade varsa parantezi istenen değere eşitle: f(x + 1) = 2x + 5 ise f(3) için x = 2 alınır ve f(3) = 9 olur."
    },
    {
      "h": "Grafikten nitel özellikler",
      "body": "- **Sıfırlar:** grafiğin x eksenini kestiği noktaların apsisleri, yani f(x) = 0 denkleminin çözümleri.\n- **İşaret:** grafik x ekseninin üstündeyse f(x) > 0, altındaysa f(x) < 0. İşaret incelemesini grafik üzerinden yaparsın.\n- **Artanlık-azalanlık:** bir aralıkta x₁ < x₂ iken f(x₁) < f(x₂) ise f artan, f(x₁) > f(x₂) ise azalandır. Soldan sağa yükselen grafik artan, alçalan grafik azalandır.\n- **Maksimum-minimum noktaları:** grafiğin en yüksek ve en alçak noktaları; bu noktaların ordinatları en büyük ve en küçük değerlerdir.\n- Grafiğin x eksenine izdüşümü tanım kümesini, y eksenine izdüşümü görüntü kümesini verir."
    },
    {
      "h": "Bire birlik, örtenlik, teklik-çiftlik",
      "body": "- **Bire bir:** farklı x'lerin görüntüleri farklıdır. **Yatay doğru testi:** her yatay doğru grafiği en çok bir noktada keser. f(x) = 2x + 1 bire birdir; f(x) = x² değildir, çünkü f(−2) = f(2) = 4.\n- **Örten:** görüntü kümesi değer kümesine eşittir. ℝ'den ℝ'ye f(x) = x² örten değildir, çünkü negatif değer almaz.\n- **Çift fonksiyon:** her x için f(−x) = f(x); grafik **y eksenine göre simetriktir** (x², x⁴ − 3).\n- **Tek fonksiyon:** her x için f(−x) = −f(x); grafik **orijine göre simetriktir** (x³, 1/x).\n\nCebirsel kontrol için f(−x)'i hesapla. f(x) = x² + x için f(−x) = x² − x; bu ne f(x)'e ne de −f(x)'e eşittir, yani f ne tek ne çifttir. Teklik-çiftlikten söz edebilmek için tanım kümesi her x ile birlikte −x'i de içermelidir."
    },
    {
      "h": "Bağlam: sıcaklık grafiğini yorumlamak",
      "body": "Bir şehirde bir gün boyunca ölçülen sıcaklık T(t), saat 00.00'dan itibaren geçen zamanın fonksiyonudur. Grafik saat 04.00'e kadar alçalıp −3 °C ile en düşük değerine iniyor, 14.00'e kadar yükselip 9 °C ile en yüksek değerine çıkıyor, sonra yeniden alçalıyorsa:\n\n- Minimum noktası (4, −3), minimum değeri −3 °C'dir; maksimum noktası (14, 9)'dur.\n- T, [0, 4] ve [14, 24] aralıklarında azalan, [4, 14] aralığında artandır.\n- Grafiğin x eksenini kestiği anlar sıcaklığın 0 °C olduğu anlardır; T(t) < 0 olan zaman aralığında hava donma noktasının altındadır.\n\n> TYT'de nasıl sorulur? Bir grafik verilir ve nitel özelliklerle ilgili ifadelerden hangisinin doğru ya da yanlış olduğu sorulur. Önce eksenlerin neyi gösterdiğini oku, sonra her ifadeyi grafikle tek tek sına."
    }
  ],
  "keyPoints": [
    "Fonksiyonda tanım kümesindeki her x'in yalnız bir görüntüsü vardır.",
    "Düşey doğru testi: tanım kümesindeki her x'ten çizilen düşey doğru grafiği tam bir noktada keser.",
    "Görüntü kümesi değer kümesinin alt kümesidir; ikisi eşitse fonksiyon örtendir.",
    "Grafikte (a, b) noktası f(a) = b demektir; x eksenini kestiği yerler sıfırlar, y eksenini kestiği nokta (0, f(0)) noktasıdır.",
    "İşaret, grafiğin x eksenine göre konumudur: üstünde pozitif, altında negatif.",
    "Yatay doğru testi: her yatay doğru grafiği en çok bir noktada kesiyorsa fonksiyon bire birdir.",
    "Çift: f(−x) = f(x), y eksenine göre simetri. Tek: f(−x) = −f(x), orijine göre simetri.",
    "Maksimum noktası (a, b) ise maksimum değer b'dir; nokta ile değeri karıştırma."
  ],
  "pitfalls": [
    "Görüntü kümesi ile değer kümesini aynı şey sanmak.",
    "İşaret sorulduğunda artan aralığı vermek; işaret, grafiğin x eksenine göre konumudur.",
    "Maksimum noktası ile maksimum değeri karıştırmak: nokta (14, 9), değer 9'dur.",
    "f(x + 1) = 2x + 5 iken f(3) için x yerine 3 yazmak; parantez içi 3'e eşitlenmelidir.",
    "Her fonksiyonun ya tek ya da çift olduğunu sanmak."
  ],
  "examples": [
    {
      "q": "Tanım kümesi [−3, 4] olan bir f fonksiyonunun grafiği, sırasıyla (−3, 2), (−1, −2), (2, 4) ve (4, 0) noktalarını birleştiren doğru parçalarından oluşmaktadır. f'nin sıfırlarını, işaretini, artan-azalan olduğu aralıkları ve görüntü kümesini bulunuz; f bire bir midir?",
      "a": "- Birinci parçanın eğimi −2'dir; x eksenini x = −2'de keser. İkinci parçanın eğimi 2'dir; x eksenini x = 0'da keser. (4, 0) noktası da eksen üzerindedir. **Sıfırlar: −2, 0 ve 4.**\n- İşaret: [−3, −2) ve (0, 4) aralıklarında f(x) > 0; (−2, 0) aralığında f(x) < 0.\n- f, [−3, −1] ve [2, 4] aralıklarında azalan, [−1, 2] aralığında artandır.\n- Minimum noktası (−1, −2), maksimum noktası (2, 4); görüntü kümesi **[−2, 4]**.\n- f(−3) = 2 ve f(1) = −2 + 2 · 2 = 2 olduğundan y = 2 yatay doğrusu grafiği iki noktada keser; f **bire bir değildir**."
    },
    {
      "q": "f(x) = x³ − 4x fonksiyonunun tek mi çift mi olduğunu inceleyiniz ve sıfırlarını bulunuz.",
      "a": "f(−x) = (−x)³ − 4(−x) = −x³ + 4x = −(x³ − 4x) = −f(x). Fonksiyon **tektir**; grafiği orijine göre simetriktir.\n\nSıfırlar: x³ − 4x = x(x² − 4) = x(x − 2)(x + 2) = 0 ⇒ x = −2, 0, 2. Sıfırların da orijine göre simetrik dizildiğine dikkat et."
    }
  ],
  "quiz": [
    {
      "q": "Bir meteoroloji istasyonunda bir gün boyunca ölçülen hava sıcaklığı T (°C), saat 00.00'dan itibaren geçen süre t (saat) olmak üzere [0, 24] aralığında tanımlı bir fonksiyondur. T'nin grafiği sırasıyla (0, 3), (6, −3), (14, 13) ve (24, 3) noktalarını birleştiren doğru parçalarından oluşmaktadır. Buna göre aşağıdakilerden hangisi **yanlıştır**?",
      "choices": [
        "T fonksiyonu bire birdir.",
        "Günün en düşük sıcaklığı saat 06.00'da ölçülmüştür.",
        "Sıcaklık saat 03.00 ile 07.30 arasında 0 °C'nin altındadır.",
        "T fonksiyonu [6, 14] aralığında artandır.",
        "T fonksiyonunun görüntü kümesi [−3, 13] aralığıdır."
      ],
      "answer": 0,
      "why": "T(0) = 3 ve T(24) = 3 olduğundan y = 3 yatay doğrusu grafiği birden çok noktada keser; T bire bir değildir. Diğerleri doğrudur: İlk parça T = 3 − t olup t = 3'te sıfırdır; ikinci parça T = −3 + 2(t − 6) olup t = 7,5'te sıfırdır ve bu iki an arasında T < 0'dır. En düşük değer (6, −3), en yüksek değer (14, 13) noktasındadır."
    },
    {
      "q": "Bir işletmenin aylık kârı K (bin TL), satılan ürün sayısı x (yüz adet) olmak üzere [0, 10] aralığında tanımlıdır. K'nin grafiği sırasıyla (0, −20), (2, 0), (6, 40) ve (10, 20) noktalarını birleştiren doğru parçalarından oluşmaktadır. Buna göre aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "K fonksiyonunun sıfırı x = 0'dır.",
        "K fonksiyonu [0, 10] aralığında artandır.",
        "İşletme 300 adet ürün satarsa zarar eder.",
        "En yüksek kâr, 600 adet satışta elde edilir.",
        "K fonksiyonu bire birdir."
      ],
      "answer": 3,
      "why": "Maksimum noktası (6, 40) olduğundan en yüksek kâr x = 6, yani 600 adet satışta elde edilir. Sıfır x = 2'dir (başabaş noktası). K, [6, 10] aralığında azalır. x = 3 için K = 10 > 0 olduğundan işletme kâr eder. K(4) = 20 = K(10) olduğundan K bire bir değildir."
    },
    {
      "q": "Aşağıdaki durumların hangisinde ikinci nicelik, birinci niceliğin bir fonksiyonu **değildir**?",
      "choices": [
        "Bir hareketlinin her ana karşılık bulunduğu konum",
        "Sabit fiyatlı bir ürünün satış adedine karşılık toplam gelir",
        "Bir sınıftaki öğrencilerin doğum yılına karşılık okul numarası",
        "Bir kentte günün her saatine karşılık ölçülen sıcaklık",
        "Bir taksi yolculuğunda gidilen yola karşılık ödenen ücret"
      ],
      "answer": 2,
      "why": "Bir sınıfta aynı yıl doğmuş birden fazla öğrenci bulunur; bu durumda bir doğum yılına birden fazla okul numarası karşılık gelir ve fonksiyon şartı bozulur. Diğer durumlarda her girdinin tek bir çıktısı vardır; örneğin bir hareketli belirli bir anda yalnızca bir konumda bulunabilir."
    },
    {
      "q": "Aşağıdaki fonksiyonlardan hangisinin grafiği orijine göre simetriktir?",
      "choices": [
        "f(x) = x² + 1",
        "f(x) = x³ − x",
        "f(x) = x + 1",
        "f(x) = (x − 1)²",
        "f(x) = x⁴ − x²"
      ],
      "answer": 1,
      "why": "Orijine göre simetri tek fonksiyon demektir. f(x) = x³ − x için f(−x) = −x³ + x = −f(x). x² + 1 ile x⁴ − x² çifttir (y eksenine göre simetrik); x + 1 ve (x − 1)² ne tek ne çifttir."
    },
    {
      "q": "f(2x − 1) = 6x + 4 olduğuna göre f(5) kaçtır?",
      "choices": [
        "10",
        "16",
        "19",
        "22",
        "34"
      ],
      "answer": 3,
      "why": "Parantez içini 5'e eşitle: 2x − 1 = 5 ⇒ x = 3. f(5) = 6 · 3 + 4 = 22. x yerine doğrudan 5 yazmak 34 sonucunu verir ve yanlıştır."
    },
    {
      "q": "Gerçek sayılarda tanımlı f fonksiyonu **çift** bir fonksiyondur. x ≥ 0 için f'nin grafiği sırasıyla (0, 1), (2, −3) ve (6, 5) noktalarını birleştiren doğru parçalarından oluşmaktadır. Buna göre f(−4) − f(−1) farkı kaçtır?",
      "choices": [
        "−2",
        "−1",
        "0",
        "1",
        "2"
      ],
      "answer": 4,
      "why": "Çift fonksiyonda f(−x) = f(x). [2, 6] parçasının eğimi 8 / 4 = 2 olduğundan f(4) = −3 + 2 · 2 = 1. [0, 2] parçasının eğimi −2 olduğundan f(1) = 1 − 2 = −1. Buna göre f(−4) − f(−1) = 1 − (−1) = 2. f'yi tek sanan, −1 − 1 = −2 bulur."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Fonksiyon ve Nitel Özellikler",
      "subtitle": "Grafikten ne okunur?",
      "say": "Merhaba! Bu derste fonksiyon olma şartını ve bir fonksiyonun nitel özelliklerini öğreneceğiz. Sıfırlar, işaret, artanlık, en büyük ve en küçük değer, bire birlik, örtenlik ve simetri; hepsini grafikten ve cebirden okumayı göreceğiz."
    },
    {
      "type": "timeline",
      "title": "Fonksiyon fikrinin yolculuğu",
      "items": [
        {
          "t": "Eski uygarlıklar",
          "d": "Gök cisimlerinde zaman-konum ilişkisi"
        },
        {
          "t": "18. yüzyıl",
          "d": "Euler: bağımlı ve bağımsız değişken"
        },
        {
          "t": "19. yüzyıl",
          "d": "Dirichlet: daha biçimsel tanım"
        }
      ],
      "say": "Fonksiyon fikri, gökyüzündeki cisimlerin zamana göre konumunu hesaplayan eski uygarlıklara kadar uzanır. On sekizinci yüzyılda Euler, bağımlı ve bağımsız değişken fikriyle fonksiyon tanımını ve sembollerini geliştirdi. Ardından Dirichlet bu tanımı daha biçimsel hâle getirdi."
    },
    {
      "type": "bullets",
      "title": "Fonksiyon olma şartı",
      "items": [
        "Her x'in tek bir görüntüsü var",
        "Düşey doğru testi: tam bir kesişim",
        "Çember fonksiyon grafiği değildir"
      ],
      "say": "Bir fonksiyonda tanım kümesindeki her sayının yalnızca bir görüntüsü vardır. Grafikte bunu düşey doğru testiyle kontrol ederiz: Her düşey doğru grafiği tam bir noktada kesmelidir. Bir hareketli de aynı anda iki yerde olamayacağı için konum, zamanın fonksiyonudur."
    },
    {
      "type": "bullets",
      "title": "Grafikten nitel özellikler",
      "items": [
        "Sıfırlar: x eksenini kestiği yerler",
        "İşaret: eksenin üstü artı, altı eksi",
        "Soldan sağa yükseliyorsa artan",
        "En yüksek ve en alçak noktalar"
      ],
      "say": "Grafiğin yatay ekseni kestiği yerler fonksiyonun sıfırlarıdır. Grafik eksenin üstündeyse fonksiyon pozitif, altındaysa negatiftir. Soldan sağa yükselen grafik artan, alçalan grafik azalandır. En yüksek ve en alçak noktalar da maksimum ve minimum noktalarını verir."
    },
    {
      "type": "compare",
      "title": "Çift ve tek fonksiyon",
      "left": {
        "label": "Çift",
        "items": [
          "f(−x) = f(x)",
          "y eksenine göre simetri",
          "Örnek: x²"
        ]
      },
      "right": {
        "label": "Tek",
        "items": [
          "f(−x) = −f(x)",
          "Orijine göre simetri",
          "Örnek: x³, 1/x"
        ]
      },
      "say": "Eksi x'teki değer x'teki değere eşitse fonksiyon çifttir ve grafiği dikey eksene göre simetriktir. Eksi x'teki değer, x'teki değerin ters işaretlisiyse fonksiyon tektir ve grafik orijine göre simetriktir. Birçok fonksiyon ise ne tek ne de çifttir."
    },
    {
      "type": "bullets",
      "title": "Bire bir ve örten",
      "items": [
        "Yatay doğru en çok bir kez keser: bire bir",
        "Görüntü kümesi = değer kümesi: örten",
        "x kare: ne bire bir ne örten"
      ],
      "say": "Her yatay doğru grafiği en fazla bir noktada kesiyorsa fonksiyon bire birdir. Görüntü kümesi değer kümesinin tamamını dolduruyorsa fonksiyon örtendir. Gerçek sayılardan gerçek sayılara x kare fonksiyonu ikisini de sağlamaz; çünkü eksi iki ile iki aynı yere gider ve negatif değer hiç alınmaz."
    },
    {
      "type": "example",
      "title": "Sıcaklık grafiği",
      "q": "Sıcaklık 04.00'te −3 °C ile en düşük, 14.00'te 9 °C ile en yüksek. Ne söylenir?",
      "a": "Minimum (4, −3), maksimum (14, 9); [4, 14]'te artan",
      "say": "Sıcaklık sabah dörtte eksi üç derece ile en düşük değerine iniyor, öğleden sonra ikide dokuz derece ile en yüksek değerine çıkıyor. Demek ki fonksiyon dört ile on dört arasında artan, öncesinde ve sonrasında azalandır. Grafiğin ekseni kestiği anlar, sıcaklığın sıfır olduğu anlardır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Her x'e tek görüntü",
        "İşaret: eksene göre konum",
        "Bire bir: yatay doğru testi",
        "Simetri: tek ve çift"
      ],
      "say": "Özetleyelim: Fonksiyonda her girdinin tek bir çıktısı vardır. İşaret, grafiğin yatay eksene göre konumudur. Bire birliği yatay doğru testiyle, tek ve çiftliği simetriyle ya da eksi x yazarak incele. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t4",
  "id": "mat-karesel-fonksiyon",
  "title": "Karesel Fonksiyonlar ve Parabol",
  "minutes": 55,
  "level": 3,
  "freq": 2,
  "summary": "f(x) = x² karesel referans fonksiyonunun nitel özelliklerini, öteleme, germe ve simetriyle türetilen parabolleri, tamkareye tamamlayarak tepe noktasını bulmayı ve en yüksek gelir gibi problemleri öğreneceksin.",
  "goals": [
    "Karesel referans fonksiyonun nitel özelliklerini tablo ve grafik temsiliyle belirler.",
    "g(x) = a(x − r)² + k biçimindeki fonksiyonların grafiklerini dönüşümlerle elde eder ve tepe noktasını yorumlar.",
    "Genel formdaki karesel fonksiyonu tamkareye tamamlayarak sıfırlarını, simetri doğrusunu ve tepe noktasını bulur.",
    "Verilen bir tanım aralığının görüntüsünü tepe noktasını dikkate alarak belirler.",
    "Gelir ve atış gibi bağlamlarda en büyük ya da en küçük değeri hesaplar ve yorumlar."
  ],
  "outcomes": [
    {
      "code": "MAT.10.4.2",
      "text": "Gerçek sayılarda f(x) = x² şeklinde tanımlı karesel referans fonksiyonun nitel özellikleri ile bu fonksiyondan türetilen (g(x) = a · f(x ± r) ± k (a, r, k ∈ ℝ, a ≠ 0)) karesel fonksiyonların nitel özelliklerine ilişkin matematiksel muhakeme yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Karesel referans fonksiyon: f(x) = x²",
      "body": "Tablo temsilinden başlayalım:\n\n| x | −3 | −2 | −1 | 0 | 1 | 2 | 3 |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| x² | 9 | 4 | 1 | 0 | 1 | 4 | 9 |\n\nNoktalar birleştirilince **parabol** adı verilen eğri oluşur. Nitel özellikler:\n\n- Tanım kümesi ℝ, görüntü kümesi [0, ∞).\n- Tek sıfırı x = 0; x ≠ 0 için x² > 0.\n- (−∞, 0] aralığında azalan, [0, ∞) aralığında artan.\n- Minimum noktası (0, 0), minimum değeri 0; maksimumu yoktur.\n- Bire bir değildir (f(−2) = f(2)); ℝ'den ℝ'ye örten değildir.\n- Çifttir: f(−x) = f(x). **Simetri doğrusu** y eksenidir (x = 0)."
    },
    {
      "h": "Dönüşümler: g(x) = a(x − r)² + k",
      "body": "x² grafiğine adım adım dönüşüm uygula:\n\n- `x² + k`: k birim yukarı (k < 0 ise aşağı) öteleme; tepe (0, k).\n- `(x − r)²`: r birim sağa öteleme; (x + r)² sola öteler. Tepe (r, 0).\n- `a · x²`: a'nın mutlak değeri 1'den büyükse dikey germe (parabol daralır), küçükse dikey sıkıştırma (genişler). a < 0 ise grafiğin x eksenine göre simetriği alınır; kollar aşağı döner.\n\nHepsi birlikte: `g(x) = a(x − r)² + k` fonksiyonunun **tepe noktası (r, k)**, simetri doğrusu **x = r**'dir. a > 0 ise k minimum değer, a < 0 ise k maksimum değerdir.\n\nÖrnek: g(x) = −2(x − 1)² + 8 için tepe (1, 8), maksimum değer 8'dir; g, (−∞, 1] aralığında artan, [1, ∞) aralığında azalandır. Sıfırlar: (x − 1)² = 4 ⇒ x = −1 ve x = 3."
    },
    {
      "h": "Genel formdan tamkare formuna",
      "body": "f(x) = ax² + bx + c genel formunu **tamkareye tamamlayarak** a(x − r)² + k biçimine getirirsin. f(x) = x² + 4x = (x + 2)² − 4 olur: tepe noktası (−2, −4), minimum değer −4. Sıfırlar (x + 2)² = 4 ⇒ x = 0 ve x = −4; sıfırlar simetri doğrusu x = −2'ye göre simetriktir. f, (−∞, −2] aralığında azalan, [−2, ∞) aralığında artandır.\n\nBu yöntemin kökü **Harizmi**'ye (9. yüzyıl) uzanır. Harizmi x² + 10x = 39 denklemini geometrik olarak çözdü: Kenarı x olan karenin iki yanına 5 × x boyutlu iki dikdörtgen ekledi, köşedeki 5 × 5'lik kareyi tamamladı. Böylece (x + 5)² = 39 + 25 = 64 ve x = 3 bulunur.\n\nGenelleme: Tepe noktasının apsisi `x = −b / (2a)`'dır; maksimum ya da minimum değer `f(−b / (2a))` olur. f(x) = 2x² − 12x + 5 için x = 3 ve minimum değer f(3) = −13'tür."
    },
    {
      "h": "Bir aralığın görüntüsü",
      "body": "Verilen bir tanım aralığının görüntüsünü bulurken önce **tepe noktası aralığın içinde mi** diye bak.\n\n- x < 0 iken f(x) = x²: Fonksiyon bu aralıkta azalandır ve x² > 0 olur; görüntü (0, ∞).\n- −1 < x < 3 iken f(x) = x²: Aralık tepe noktasının apsisi olan 0'ı içerir; en küçük değer f(0) = 0'dır. Uçlarda f(−1) = 1 ve f(3) = 9; büyük olan 9'a ulaşılmaz. Görüntü [0, 9).\n\n> Dikkat: Yalnızca uçları yerine koyup (1, 9) demek yanlıştır. Tepe noktası aralığın içindeyse en küçük (ya da en büyük) değer tepede alınır."
    },
    {
      "h": "Bağlam: en yüksek gelir ve atış",
      "body": "Bir sinemada bilet 100 TL iken günde 400 bilet satılıyor; her 10 TL'lik zam satışı 20 bilet azaltıyor. x tane zam yapılırsa gelir:\n\n`G(x) = (100 + 10x)(400 − 20x) = −200x² + 2.000x + 40.000 = −200(x − 5)² + 45.000`\n\nEn yüksek gelir x = 5'te 45.000 TL'dir: bilet 150 TL'ye çıkar ve 300 bilet satılır.\n\nFizikte yukarı atılan bir topun yüksekliği h(t) = −5t² + 20t + 1 (metre, t saniye) ise h(t) = −5(t − 2)² + 21 olur: Top 2. saniyede en yüksek noktaya, 21 metreye ulaşır."
    }
  ],
  "keyPoints": [
    "f(x) = x²: tanım ℝ, görüntü [0, ∞), sıfırı 0, (−∞, 0] azalan, [0, ∞) artan, minimum (0, 0), çift.",
    "x² ne bire birdir ne de ℝ'den ℝ'ye örtendir.",
    "g(x) = a(x − r)² + k: tepe noktası (r, k), simetri doğrusu x = r.",
    "a > 0 ise kollar yukarı ve k minimum değer; a < 0 ise kollar aşağı ve k maksimum değer.",
    "a'nın mutlak değeri büyüdükçe parabol daralır (dikey germe), küçüldükçe genişler.",
    "Tamkare: x² + bx = (x + b/2)² − (b/2)².",
    "Tepe apsisi x = −b / (2a); en büyük ya da en küçük değer f(−b / (2a)).",
    "Sıfırlar simetri doğrusuna göre simetriktir; aralık görüntüsünde tepe noktasını kontrol et."
  ],
  "pitfalls": [
    "(x − 3)² grafiğini sola ötelemek; x − 3 grafiği 3 birim sağa öteler.",
    "a < 0 iken tepe noktasının ordinatını minimum değer sanmak.",
    "Bir aralığın görüntüsünü yalnızca uç noktaları yerine koyarak bulmak.",
    "−2x² ile (−2x)²'yi karıştırmak: (−2x)² = 4x²'dir.",
    "Tepe noktasının apsisini işaretsiz olarak b / (2a) almak."
  ],
  "examples": [
    {
      "q": "f(x) = −x² + 6x − 5 fonksiyonunun tepe noktasını, sıfırlarını ve artan-azalan olduğu aralıkları bulunuz. −1 ≤ x ≤ 4 iken f(x) hangi aralıkta değer alır?",
      "a": "Tamkareye tamamla: `−(x² − 6x) − 5 = −[(x − 3)² − 9] − 5 = −(x − 3)² + 4`.\n\n- Tepe noktası (3, 4); a < 0 olduğu için maksimum değer 4, simetri doğrusu x = 3.\n- Sıfırlar: (x − 3)² = 4 ⇒ x − 3 = ±2 ⇒ x = 1 ve x = 5.\n- f, (−∞, 3] aralığında artan, [3, ∞) aralığında azalandır.\n- −1 ≤ x ≤ 4 aralığı 3'ü içerir; en büyük değer 4'tür. Uçlarda f(−1) = −16 + 4 = −12 ve f(4) = −1 + 4 = 3. En küçük değer −12'dir.\n\nGörüntü aralığı **[−12, 4]**."
    }
  ],
  "quiz": [
    {
      "q": "Bir parkın girişindeki kemer parabol biçimindedir. Kemerin yere değdiği iki nokta arasındaki uzaklık 8 m, kemerin en yüksek noktasının yerden yüksekliği 8 m'dir. Kemer, yere değdiği noktalardan biri orijin ve yer x ekseni olacak biçimde bir koordinat sistemine yerleştiriliyor. Kemerin denklemi aşağıdakilerden hangisidir?",
      "choices": [
        "y = −(x − 4)² + 8",
        "y = −(1/2)(x − 4)² + 8",
        "y = −(1/2)(x + 4)² + 8",
        "y = −2(x − 4)² + 8",
        "y = (1/2)(x − 4)² − 8"
      ],
      "answer": 1,
      "why": "Kemer (0, 0) ve (8, 0) noktalarından geçer; tepe noktası ortada, (4, 8)'dedir. y = a(x − 4)² + 8 ve (0, 0) için 16a + 8 = 0 ⇒ a = −1/2. y = −(x − 4)² + 8 ise x eksenini 4 ± √8 noktalarında keser; ayaklar arası 8 m olmaz."
    },
    {
      "q": "f(x) = x² − 2x − 3 olduğuna göre 0 < x < 4 iken f(x)'in alabileceği değerlerin kümesi aşağıdakilerden hangisidir?",
      "choices": [
        "(−3, 5)",
        "[−3, 5)",
        "(−4, 5)",
        "[−4, 5]",
        "[−4, 5)"
      ],
      "answer": 4,
      "why": "f(x) = (x − 1)² − 4; tepe noktası (1, −4) ve 1 aralığın içindedir, bu yüzden en küçük değer −4 alınır. Uçlarda f(0) = −3 ve f(4) = 5; 4 aralığa dahil olmadığından 5'e ulaşılmaz. Görüntü [−4, 5). Yalnızca uçlara bakan (−3, 5) bulur."
    },
    {
      "q": "Bir kafe, tanesi 60 TL olan sandviçten günde 200 adet satıyor. Yaptığı ankete göre fiyattaki her 5 TL'lik artış günlük satışı 10 adet azaltıyor. Kafenin günlük sandviç gelirinin en büyük olması için sandviçin fiyatı kaç TL olmalıdır?",
      "choices": [
        "65",
        "70",
        "75",
        "80",
        "90"
      ],
      "answer": 3,
      "why": "x tane 5 TL'lik zam yapılırsa G(x) = (60 + 5x)(200 − 10x) = −50x² + 400x + 12.000 = −50(x − 4)² + 12.800. En büyük gelir x = 4'te elde edilir: fiyat 60 + 20 = 80 TL, satış 160 adet, gelir 12.800 TL."
    },
    {
      "q": "Yerden yukarı doğru atılan bir topun yerden yüksekliği, t saniye sonra h(t) = −5t² + 20t metre olarak modellenmiştir. Topun ulaştığı en büyük yükseklik ve topun yere düştüğü an aşağıdakilerden hangisinde birlikte doğru verilmiştir?",
      "choices": [
        "10 m, 4. saniye",
        "20 m, 2. saniye",
        "20 m, 4. saniye",
        "40 m, 4. saniye",
        "20 m, 5. saniye"
      ],
      "answer": 2,
      "why": "h(t) = −5(t² − 4t) = −5(t − 2)² + 20. En büyük yükseklik t = 2'de 20 m'dir. h(t) = 0 ⇒ (t − 2)² = 4 ⇒ t = 0 veya t = 4; top 4. saniyede yere düşer. 2. saniye, en yüksek noktaya ulaşılan andır."
    },
    {
      "q": "f(x) = x² fonksiyonunun grafiği önce 3 birim sağa ötelenip sonra x eksenine göre simetriği alınıyor, en son da 2 birim yukarı ötelenerek g fonksiyonunun grafiği elde ediliyor. Buna göre aşağıdakilerden hangisi **yanlıştır**?",
      "choices": [
        "g'nin grafiği y eksenini (0, 11) noktasında keser.",
        "g'nin tepe noktası (3, 2)'dir.",
        "g'nin maksimum değeri 2'dir.",
        "g, [3, ∞) aralığında azalandır.",
        "g'nin simetri doğrusu x = 3'tür."
      ],
      "answer": 0,
      "why": "Dönüşümler sırasıyla (x − 3)², −(x − 3)² ve −(x − 3)² + 2 verir. g(0) = −9 + 2 = −7 olduğundan grafik y eksenini (0, −7) noktasında keser. (0, 11), simetri alınmadan bulunan değerdir. Diğer ifadeler doğrudur."
    },
    {
      "q": "f(x) = 2x² − 12x + m fonksiyonunun en küçük değeri 5 olduğuna göre m kaçtır?",
      "choices": [
        "13",
        "18",
        "23",
        "28",
        "41"
      ],
      "answer": 2,
      "why": "Tepe apsisi x = −(−12) / (2 · 2) = 3. En küçük değer f(3) = 18 − 36 + m = m − 18. m − 18 = 5 ⇒ m = 23. Tamkareyle: 2(x − 3)² − 18 + m."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Karesel Fonksiyonlar",
      "subtitle": "Parabol ve tepe noktası",
      "say": "Merhaba! Bu derste x kare fonksiyonunu ve ondan türetilen parabolleri öğreneceğiz. Ötelemeyi, germeyi ve simetriyi, tepe noktasını bulmayı ve bu bilgilerle en yüksek geliri hesaplamayı göreceğiz. Köprü kemerlerinden atılan toplara kadar paraboller her yerde."
    },
    {
      "type": "bullets",
      "title": "Referans fonksiyon: x²",
      "items": [
        "Görüntü kümesi [0, ∞)",
        "Sıfırı ve minimum noktası orijin",
        "Solda azalan, sağda artan",
        "Çift: y eksenine göre simetrik"
      ],
      "say": "x kare fonksiyonu hiçbir zaman negatif değer almaz; en küçük değeri sıfırdır ve bu değeri orijinde alır. Sıfırın solunda azalan, sağında artandır. Eksi iki ile ikinin karesi aynı olduğu için grafik dikey eksene göre simetriktir; fonksiyon çifttir ama bire bir değildir."
    },
    {
      "type": "formula",
      "title": "Tepe noktası formu",
      "formula": "g(x) = a(x − r)² + k",
      "note": "Tepe (r, k) · simetri doğrusu x = r",
      "say": "Parantezin içindeki r, grafiği sağa ya da sola öteler; sondaki k ise yukarı ya da aşağı öteler. Böylece tepe noktası r virgül k olur. a pozitifse kollar yukarı bakar ve k en küçük değerdir; a negatifse kollar aşağı döner ve k en büyük değerdir."
    },
    {
      "type": "compare",
      "title": "a katsayısının etkisi",
      "left": {
        "label": "a > 0",
        "items": [
          "Kollar yukarı",
          "Tepe: minimum",
          "a büyüdükçe daralır"
        ]
      },
      "right": {
        "label": "a < 0",
        "items": [
          "Kollar aşağı",
          "Tepe: maksimum",
          "x eksenine göre simetri"
        ]
      },
      "say": "a pozitifken parabol yukarı açılır ve tepe noktası en alçak noktadır. a negatif olunca grafik yatay eksene göre yansır, kollar aşağı döner ve tepe en yüksek nokta olur. a'nın büyüklüğü ise parabolün dar ya da geniş olmasını belirler."
    },
    {
      "type": "example",
      "title": "Tamkareye tamamla",
      "q": "f(x) = x² + 4x fonksiyonunun tepe noktası nedir?",
      "a": "x² + 4x = (x + 2)² − 4 ⇒ tepe (−2, −4)",
      "say": "x kare artı dört x ifadesini, x artı ikinin karesi eksi dört olarak yazarız. Bu tamkare formu bize tepe noktasını doğrudan verir: eksi iki, eksi dört. Bu yöntemi dokuzuncu yüzyılda Harizmi geometrik olarak, bir kareyi tamamlayarak gerekçelendirmişti."
    },
    {
      "type": "bullets",
      "title": "Aralığın görüntüsü",
      "items": [
        "Önce tepe noktası aralıkta mı bak",
        "Tepe içerideyse ekstremum tepede",
        "Sonra uç değerleri karşılaştır"
      ],
      "say": "Bir aralığın görüntüsünü bulurken ilk iş tepe noktasının aralığın içinde olup olmadığına bakmaktır. İçerideyse en küçük ya da en büyük değer tepede alınır. Sonra uçlardaki değerleri hesaplayıp hangisinin daha uzak olduğuna bakarak aralığı tamamlarız."
    },
    {
      "type": "example",
      "title": "En yüksek gelir",
      "q": "Bilet 100 TL, 400 satış; her 10 TL zam 20 satış kaybı. En yüksek gelir?",
      "a": "G(x) = −200(x − 5)² + 45.000 ⇒ 5 zam, bilet 150 TL",
      "say": "Zam sayısına x dersek gelir, fiyat ile satış adedinin çarpımıdır. Bu ifadeyi tamkareye tamamlayınca tepe noktası beş, kırk beş bin olur. Yani beş zam yapılıp bilet yüz elli liraya çıkarsa gelir en yüksek değerine, kırk beş bin liraya ulaşır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "x²: minimum orijinde, çift fonksiyon",
        "a(x − r)² + k: tepe (r, k)",
        "Tepe apsisi: −b / (2a)",
        "Aralıkta tepe noktasını kontrol et"
      ],
      "say": "Özetleyelim: x kare fonksiyonunun en küçük değeri orijindedir ve grafik simetriktir. Tepe noktası formunda tepe, r virgül k'dir. Genel formda tepe apsisi eksi b bölü iki a'dır. Aralık sorularında tepe noktasını mutlaka kontrol et. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t4",
  "id": "mat-karekok-rasyonel-fonksiyon",
  "title": "Karekök ve Rasyonel Fonksiyonlar",
  "minutes": 50,
  "level": 3,
  "freq": 1,
  "summary": "√x ve 1/x referans fonksiyonlarının nitel özelliklerini, dönüşümlerle türetilen fonksiyonları, verilen bir aralığın görüntüsünü bulmayı ve ters orantıyı 1/x ile modellemeyi öğreneceksin.",
  "goals": [
    "Karekök referans fonksiyonun tanım ve görüntü kümesini, artanlığını ve minimum noktasını belirler; tekliğinden-çiftliğinden neden söz edilemeyeceğini açıklar.",
    "a√(x − r) + k ve a/(x − r) + k biçimindeki fonksiyonların grafiklerini dönüşümlerle yorumlar.",
    "Rasyonel referans fonksiyonun sıfıra yaklaşırken ve büyürken davranışını tablo ve grafikle açıklar.",
    "1/x'in azalan olduğu aralıkları kullanarak verilen bir aralığın görüntüsünü bulur.",
    "İşçi-süre, basınç-hacim ve hız-süre gibi ters orantılı durumları rasyonel fonksiyonla modeller."
  ],
  "outcomes": [
    {
      "code": "MAT.10.4.3",
      "text": "Gerçek sayılarda f(x) = √x (x ≥ 0) şeklinde tanımlı karekök referans fonksiyonun nitel özellikleri ile bu fonksiyondan türetilen (g(x) = a · f(x ± r) ± k (a, r, k ∈ ℝ, a ≠ 0)) karekök fonksiyonlarının nitel özelliklerine ilişkin matematiksel muhakeme yapabilme"
    },
    {
      "code": "MAT.10.4.4",
      "text": "Gerçek sayılarda f(x) = 1/x (x ≠ 0) şeklinde tanımlı rasyonel referans fonksiyonun nitel özellikleri ile bu fonksiyondan türetilen (g(x) = a · f(x ± r) ± k (a, r, k ∈ ℝ, a ≠ 0)) rasyonel fonksiyonların nitel özelliklerine ilişkin matematiksel muhakeme yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Karekök referans fonksiyonu: f(x) = √x",
      "body": "| x | 0 | 1 | 4 | 9 | 16 |\n| --- | --- | --- | --- | --- | --- |\n| √x | 0 | 1 | 2 | 3 | 4 |\n\n- Negatif sayıların gerçek karekökü olmadığından tanım kümesi [0, ∞), görüntü kümesi [0, ∞)'dur.\n- Sıfırı x = 0'dır; x > 0 için √x > 0.\n- Tanım kümesinin tamamında artandır, bu yüzden bire birdir.\n- Minimum noktası (0, 0), minimum değeri 0'dır; maksimumu yoktur.\n- Değer kümesi [0, ∞) alınırsa örtendir; ℝ alınırsa örten değildir.\n- **Teklik-çiftlikten söz edilemez:** f(−x)'i yazabilmek için −x'in de tanım kümesinde olması gerekir. √4 tanımlıdır ama √(−4) gerçek sayı değildir. Grafik yalnızca y ekseninin sağında kaldığı için ne y eksenine ne de orijine göre simetrik olabilir."
    },
    {
      "h": "Karekök fonksiyonlarında dönüşümler",
      "body": "`g(x) = a√(x − r) + k` fonksiyonunun grafiği, √x grafiğinin r birim sağa ve k birim yukarı ötelenmesiyle başlar; a, dikey germe-sıkıştırma ve gerekirse x eksenine göre simetri yapar.\n\n- Başlangıç noktası (r, k), tanım kümesi x ≥ r.\n- a > 0 ise artan, görüntü [k, ∞); a < 0 ise azalan, görüntü (−∞, k].\n\nÖrnek: g(x) = −2√(x + 1) + 3 için tanım kümesi [−1, ∞), başlangıç noktası (−1, 3); g azalandır ve görüntü kümesi (−∞, 3]'tür. Sıfırı: √(x + 1) = 3/2 ⇒ x = 5/4."
    },
    {
      "h": "Rasyonel referans fonksiyon: f(x) = 1/x",
      "body": "| x | −4 | −2 | −1 | −1/2 | 1/2 | 1 | 2 | 4 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| 1/x | −1/4 | −1/2 | −1 | −2 | 2 | 1 | 1/2 | 1/4 |\n\nf, sıfırdan farklı her sayıyı **çarpmaya göre tersine** çevirir.\n\n- Tanım ve görüntü kümesi ℝ − {0}; sıfırı yoktur. x > 0 için pozitif, x < 0 için negatiftir.\n- x, (0, ∞)'da küçülerek 0'a yaklaştıkça değerler sınırsız büyür; (−∞, 0)'da büyüyerek 0'a yaklaştıkça sınırsız küçülür. Grafik **Oy eksenine yaklaşır** ama onu kesmez. x'in mutlak değeri büyüdükçe değerler 0'a yaklaşır; grafik **Ox eksenine yaklaşır**.\n- a ile b aynı işaretli ve a < b ise 1/a > 1/b olur. Bu yüzden f, (−∞, 0) ve (0, ∞) aralıklarının **her birinde azalandır**. Tüm tanım kümesinde azalan değildir: −1 < 1 iken f(−1) < f(1).\n- Bire birdir; maksimum ve minimumu yoktur.\n- Tektir: f(−x) = −f(x); grafik orijine göre simetriktir."
    },
    {
      "h": "Aralığın görüntüsü ve dönüşümler",
      "body": "Azalan olduğu aralıklarda uçlar yer değiştirir:\n\n- −5 < x < 0 iken 1/x < −1/5; görüntü (−∞, −1/5).\n- x > 4 iken 0 < 1/x < 1/4.\n\n`g(x) = a/(x − r) + k` grafiği, 1/x grafiğinin r birim sağa, k birim yukarı ötelenmesiyle elde edilir: g, x = r'de tanımsızdır, görüntü kümesi ℝ − {k}'dir; grafik x = r düşey doğrusuna ve y = k yatay doğrusuna yaklaşır. a < 0 ise grafik x eksenine göre yansır ve iki parçada da artan olur. Örnek: g(x) = 2/(x − 1) + 3 için tanım kümesi ℝ − {1}, görüntü kümesi ℝ − {3}."
    },
    {
      "h": "Ters orantı modeli",
      "body": "y = k/x, yani x · y = k ilişkisi, iki nicelik arasındaki **ters orantının** modelidir.\n\n- Sabit bir işte işçi sayısı n ile süre: 120 işçi-günlük iş için t = 120/n.\n- Sabit sıcaklıkta belirli miktardaki gazın basıncı ile hacmi: P · V sabittir (kimyada Boyle yasası). 2 L'de 3 atm basınç yapan gaz aynı sıcaklıkta 6 L'ye genişletilirse basınç 1 atm olur.\n- Sabit yolda hız ile süre: 240 km için t = 240/v.\n\nBu modellerde tanım kümesini bağlam belirler: İşçi sayısı pozitif tam sayıdır, hacim ve hız pozitiftir. Bu yüzden grafiğin yalnızca birinci bölgedeki kolu kullanılır."
    }
  ],
  "keyPoints": [
    "√x: tanım ve görüntü [0, ∞), sıfırı 0, artan, minimum noktası (0, 0).",
    "√x'in tekliğinden ya da çiftliğinden söz edilemez; tanım kümesi −x değerlerini içermez.",
    "a√(x − r) + k: başlangıç noktası (r, k), tanım x ≥ r; a > 0 artan, a < 0 azalan.",
    "1/x: tanım ve görüntü ℝ − {0}, sıfırı yok, tek fonksiyon (orijine göre simetrik).",
    "1/x, (−∞, 0) ve (0, ∞) aralıklarının her birinde azalandır; tüm tanım kümesinde değil.",
    "x sıfıra yaklaşırken grafik Oy eksenine, x'in mutlak değeri büyürken Ox eksenine yaklaşır.",
    "a/(x − r) + k: x = r'de tanımsız, görüntü kümesi ℝ − {k}.",
    "Ters orantı y = k/x: işçi-süre, basınç-hacim, hız-süre."
  ],
  "pitfalls": [
    "√(x − 2)'nin tanım kümesini x ≥ −2 sanmak; doğrusu x ≥ 2'dir.",
    "1/x'i tanım kümesinin tamamında azalan sanmak.",
    "Azalan fonksiyonda aralığın uçlarını aynı sırayla yazmak: x > 4 iken 1/x > 1/4 değil, 1/x < 1/4'tür.",
    "1/x grafiğinin eksenleri kestiğini düşünmek.",
    "Karekök fonksiyonunu çift fonksiyon sanmak."
  ],
  "examples": [
    {
      "q": "g(x) = √(x − 4) + 1 fonksiyonunun tanım ve görüntü kümesini, başlangıç noktasını bulunuz ve g(x) = 4 denklemini çözünüz.",
      "a": "√x grafiği 4 birim sağa ve 1 birim yukarı ötelenmiştir.\n\n- Tanım kümesi: x − 4 ≥ 0 ⇒ [4, ∞).\n- Başlangıç noktası (4, 1); g artandır, görüntü kümesi [1, ∞).\n- g(x) = 4 ⇒ √(x − 4) = 3 ⇒ x − 4 = 9 ⇒ **x = 13**. Kontrol: √9 + 1 = 4."
    },
    {
      "q": "h(x) = 6/(x + 2) − 1 olduğuna göre x > 1 iken h(x) hangi aralıkta değer alır?",
      "a": "x > 1 ⇒ x + 2 > 3. Pozitif sayılarda 1/x azalan olduğu için 0 < 1/(x + 2) < 1/3 olur.\n\n6 ile çarp: 0 < 6/(x + 2) < 2. 1 çıkar: **−1 < h(x) < 1**."
    }
  ],
  "quiz": [
    {
      "q": "Tanım kümesi [3, ∞), görüntü kümesi (−∞, 2] olan fonksiyon aşağıdakilerden hangisidir?",
      "choices": [
        "f(x) = √(x − 3) + 2",
        "f(x) = −√(x + 3) + 2",
        "f(x) = −√(x − 3) + 2",
        "f(x) = −√(x − 2) + 3",
        "f(x) = √(x + 3) − 2"
      ],
      "answer": 2,
      "why": "Tanım kümesinin [3, ∞) olması için kök içi x − 3 olmalıdır. Görüntünün (−∞, 2] olması için a < 0 ve k = 2 olmalıdır: −√(x − 3) + 2. İlk seçeneğin görüntü kümesi [2, ∞)'dur."
    },
    {
      "q": "−5 < x < 0 iken f(x) = 1/x fonksiyonunun alabileceği değerlerin kümesi aşağıdakilerden hangisidir?",
      "choices": [
        "(−5, 0)",
        "(−1/5, 0)",
        "(1/5, ∞)",
        "(−∞, −5)",
        "(−∞, −1/5)"
      ],
      "answer": 4,
      "why": "1/x, (−∞, 0) aralığında azalandır. x, −5'ten 0'a doğru büyürken 1/x değeri −1/5'ten başlayıp sınırsız küçülür. Görüntü (−∞, −1/5)'tir. (−1/5, 0) diyen, azalanlıkta uçların yer değiştirdiğini gözden kaçırmıştır."
    },
    {
      "q": "Bir okulun bahçe düzenleme işini aynı hızda çalışan n gönüllü t(n) = 48/n saatte bitiriyor. İşin en çok 5 saatte bitmesi için en az kaç gönüllü gerekir?",
      "choices": [
        "6",
        "8",
        "9",
        "10",
        "12"
      ],
      "answer": 3,
      "why": "48/n ≤ 5 ⇒ 48 ≤ 5n ⇒ n ≥ 9,6. Gönüllü sayısı tam sayı olduğundan en az 10 kişi gerekir. 9 gönüllüyle iş 48/9 ≈ 5,3 saat sürer."
    },
    {
      "q": "Sabit sıcaklıktaki bir miktar gazın basıncı P (atm) ile hacmi V (L) arasında P = 12/V bağıntısı vardır. Gazın hacmi 3 L'den 8 L'ye çıkarılırsa basıncı hangi değerler arasında değişir?",
      "choices": [
        "1 atm ile 4 atm arasında",
        "1,5 atm ile 4 atm arasında",
        "1,5 atm ile 3 atm arasında",
        "3 atm ile 8 atm arasında",
        "4 atm ile 12 atm arasında"
      ],
      "answer": 1,
      "why": "P = 12/V, V > 0 için azalandır. V = 3 iken P = 4 atm, V = 8 iken P = 1,5 atm. Hacim arttıkça basınç 4 atm'den 1,5 atm'ye düşer; basınç ile hacim ters orantılıdır."
    },
    {
      "q": "g(x) = 2/(x − 1) + 3 fonksiyonu için aşağıdakilerden hangisi **yanlıştır**?",
      "choices": [
        "g'nin grafiği x eksenini kesmez.",
        "g'nin tanım kümesi ℝ − {1}'dir.",
        "g'nin görüntü kümesi ℝ − {3}'tür.",
        "g, (1, ∞) aralığında azalandır.",
        "g(3) = 4'tür."
      ],
      "answer": 0,
      "why": "g(x) = 0 ⇒ 2/(x − 1) = −3 ⇒ x − 1 = −2/3 ⇒ x = 1/3. Grafik x eksenini (1/3, 0) noktasında keser. 1/x'in grafiği eksenleri kesmez ama 3 birim yukarı ötelenen grafik x eksenini keser. Diğer ifadeler doğrudur: g(3) = 2/2 + 3 = 4."
    },
    {
      "q": "Fizik laboratuvarında bir basit sarkacın bir tam salınım süresi T (saniye), ipin uzunluğu L (metre) olmak üzere yaklaşık olarak T = 2√L ile modellenmiştir. Salınım süresinin 3 saniyeden fazla, 4 saniyeden az olması için ipin uzunluğu hangi aralıkta olmalıdır?",
      "choices": [
        "1,5 < L < 2",
        "2,25 < L < 4",
        "3 < L < 4",
        "4,5 < L < 8",
        "9 < L < 16"
      ],
      "answer": 1,
      "why": "3 < 2√L < 4 ⇒ 1,5 < √L < 2. √x artan ve tüm değerler pozitif olduğu için kare alınabilir: 2,25 < L < 4. 1,5 < L < 2 diyen kare almayı unutmuştur."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Karekök ve Rasyonel Fonksiyonlar",
      "subtitle": "Kök x ve bir bölü x",
      "say": "Merhaba! Bu derste iki yeni referans fonksiyonla tanışıyoruz: karekök x ve bir bölü x. Nitel özelliklerini tablo ve grafikle inceleyecek, dönüşümleri yorumlayacak ve bir bölü x'in ters orantıyı nasıl modellediğini göreceğiz."
    },
    {
      "type": "bullets",
      "title": "Karekök x",
      "items": [
        "Tanım ve görüntü: [0, ∞)",
        "Artan, minimum noktası (0, 0)",
        "Tekliğinden-çiftliğinden söz edilemez"
      ],
      "say": "Negatif sayıların gerçek karekökü olmadığı için karekök x yalnızca sıfır ve pozitif sayılarda tanımlıdır. Fonksiyon her yerde artandır ve en küçük değeri orijindedir. Eksi x tanım kümesinde olmadığından tek ya da çift olup olmadığından söz edemeyiz."
    },
    {
      "type": "formula",
      "title": "Karekök dönüşümü",
      "formula": "g(x) = a√(x − r) + k",
      "note": "Başlangıç (r, k) · tanım x ≥ r",
      "say": "Kök içindeki r grafiği sağa öteler, sondaki k yukarı öteler; böylece grafik r virgül k noktasından başlar. a pozitifse grafik yukarı doğru artarak, a negatifse aşağı doğru azalarak ilerler."
    },
    {
      "type": "bullets",
      "title": "Bir bölü x",
      "items": [
        "Tanım ve görüntü: sıfır hariç gerçek sayılar",
        "Sıfıra yaklaşınca sınırsız büyür ya da küçülür",
        "Uzaklaştıkça sıfıra yaklaşır",
        "Tek fonksiyon, sıfırı yok"
      ],
      "say": "Bir bölü x, sıfırdan farklı her sayıyı çarpmaya göre tersine çevirir. x sıfıra yaklaştıkça değerler sınırsız büyür ya da küçülür ve grafik dikey eksene yaklaşır. x büyüdükçe değerler sıfıra yaklaşır ve grafik yatay eksene yaklaşır, ama eksenleri hiç kesmez."
    },
    {
      "type": "compare",
      "title": "Azalan ama nerede?",
      "left": {
        "label": "Her parçada",
        "items": [
          "(0, ∞): azalan",
          "(−∞, 0): azalan"
        ]
      },
      "right": {
        "label": "Tüm tanım kümesinde",
        "items": [
          "Azalan değil",
          "−1 < 1 ama f(−1) < f(1)"
        ]
      },
      "say": "Aynı işaretli iki sayıdan büyük olanın tersi daha küçüktür; bu yüzden bir bölü x her iki parçada da azalandır. Ama tüm tanım kümesinde azalan diyemeyiz: Eksi bir, birden küçüktür ve görüntüsü de daha küçüktür."
    },
    {
      "type": "example",
      "title": "Aralığın görüntüsü",
      "q": "x > 4 iken 1/x hangi aralıkta?",
      "a": "Azalan olduğu için 0 < 1/x < 1/4",
      "say": "x dörtten büyükken fonksiyon azalan olduğu için değerler dörtte birden küçük kalır. Pozitif sayıların tersi de pozitif olduğu için değerler sıfırdan büyüktür. Böylece görüntü sıfır ile dörtte bir arasındadır."
    },
    {
      "type": "bullets",
      "title": "Ters orantı modeli",
      "items": [
        "İşçi sayısı ve süre",
        "Gaz basıncı ve hacim (Boyle)",
        "Sabit yolda hız ve süre"
      ],
      "say": "Bir bölü x, iki nicelik arasındaki ters orantının modelidir. İşçi sayısı iki katına çıkınca süre yarıya iner. Sabit sıcaklıkta bir gazın hacmi büyüyünce basıncı aynı oranda azalır. Bu modellerde bağlam gereği yalnızca pozitif değerleri kullanırız."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Kök x: x ≥ 0, artan",
        "Kök x: tek-çift denmez",
        "1/x: her parçada azalan, tek",
        "Ters orantı: x · y = k"
      ],
      "say": "Özetleyelim: Karekök x yalnızca negatif olmayan sayılarda tanımlı ve artandır; tek ya da çift olduğundan söz edilmez. Bir bölü x her parçada azalandır, tektir ve eksenlere yaklaşır ama onları kesmez. Ters orantılı nicelikleri bu fonksiyonla modelleriz. Haydi mini teste!"
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t4",
  "id": "mat-ters-fonksiyon",
  "title": "Ters Fonksiyon",
  "minutes": 45,
  "level": 2,
  "freq": 2,
  "summary": "Bağımlı ve bağımsız değişkenin yer değiştirmesiyle ters fonksiyonu, tersin fonksiyon olma şartını, doğrusal, karesel, karekök ve rasyonel fonksiyonların tersini bulmayı ve y = x simetrisini öğreneceksin.",
  "goals": [
    "Bağımlı ve bağımsız değişkenin yer değiştirmesini tablo temsiliyle inceler ve ters fonksiyon değerlerini okur.",
    "Tersin fonksiyon olması için bire birlik ve örtenlik şartını açıklar; gerektiğinde tanım kümesini düzenler.",
    "Doğrusal, karesel, karekök ve rasyonel fonksiyonların tersini cebirsel olarak bulur.",
    "f ile f⁻¹ grafiklerinin y = x doğrusuna göre simetrik olduğunu yorumlar.",
    "Sıcaklık dönüşümü, taksi ücreti ve alan-kenar gibi bağlamlarda çıktıdan girdiye geçer."
  ],
  "outcomes": [
    {
      "code": "MAT.10.4.5",
      "text": "Doğrusal, karesel, karekök ve rasyonel referans fonksiyonlar ile bu fonksiyonlardan türetilebilen fonksiyonların ters fonksiyonlarına dair çıkarım yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Değişkenlerin yer değiştirmesi",
      "body": "Santigrat derece C'yi Fahrenhayt dereceye çeviren fonksiyon `F(C) = 1,8C + 32` olsun:\n\n| C (°C) | 0 | 10 | 20 | 100 |\n| --- | --- | --- | --- | --- |\n| F (°F) | 32 | 50 | 68 | 212 |\n\nTablonun satırlarını yer değiştirirsen bağımlı ve bağımsız değişken yer değiştirir: Artık °F verip °C'yi buluyorsun. Bu yeni ilişki de doğrusal bir fonksiyondur, `C = (F − 32) / 1,8`, ve F'nin **tersi** olarak F⁻¹ ile gösterilir:\n\n`f(a) = b ⇔ f⁻¹(b) = a`\n\n> Dikkat: f⁻¹(x), 1 / f(x) demek değildir; buradaki −1 bir üs değil, ters fonksiyon işaretidir."
    },
    {
      "h": "Tersin fonksiyon olma şartı",
      "body": "Ters ilişkinin fonksiyon olması için f'nin **bire bir** ve **örten** olması gerekir. Bire bir değilse iki farklı x aynı y'ye gider; tersinde bu y iki farklı yere gider. Örten değilse değer kümesinde karşılığı olmayan y'ler kalır.\n\n- f(x) = x² (ℝ → ℝ) bire bir değildir: f(−3) = f(3) = 9. Ters ilişki 9'u hem 3'e hem −3'e götürür; fonksiyon değildir. Tanım ve değer kümesini [0, ∞) olarak düzenlersen f bire bir ve örten olur; tersi `f⁻¹(x) = √x`'tir.\n- f(x) = 1/x (ℝ − {0} → ℝ − {0}) bire bir ve örtendir; **tersi kendisidir**: y = 1/x ⇒ x = 1/y. Tablonun satırlarını yer değiştirdiğinde aynı tabloyu elde edersin.\n- Doğrusal f(x) = ax + b (a ≠ 0) her zaman bire bir ve örtendir; tersi yine doğrusaldır."
    },
    {
      "h": "Cebirsel olarak tersi bulmak",
      "body": "Yöntem: y = f(x) yaz, x'i y cinsinden yalnız bırak, sonra x ile y'nin adını değiştir.\n\n- **Doğrusal:** f(x) = 3x − 6 ⇒ x = (y + 6) / 3 ⇒ f⁻¹(x) = (x + 6) / 3. Eğimler 3 ve 1/3'tür; birbirinin çarpmaya göre tersidir.\n- **Karesel (tamkare ile):** f: [2, ∞) → [−1, ∞), f(x) = x² − 4x + 3 = (x − 2)² − 1. y + 1 = (x − 2)² ve x ≥ 2 olduğundan x − 2 = √(y + 1). Tersi `f⁻¹(x) = 2 + √(x + 1)`.\n- **Karekök (kökü yalnız bırakarak):** f: [1, ∞) → [3, ∞), f(x) = √(x − 1) + 3. y − 3 = √(x − 1) ⇒ x = (y − 3)² + 1. Tersi `f⁻¹(x) = (x − 3)² + 1`, x ≥ 3.\n- **Rasyonel:** f(x) = 2/(x − 1) + 3 ⇒ y − 3 = 2/(x − 1) ⇒ x = 1 + 2/(y − 3). Tersi `f⁻¹(x) = 2/(x − 3) + 1`.\n\nTersin tanım kümesi f'nin görüntü kümesi, görüntü kümesi de f'nin tanım kümesidir."
    },
    {
      "h": "Grafikler: y = x doğrusuna göre simetri",
      "body": "f'nin grafiği (a, b) noktasından geçiyorsa f⁻¹'in grafiği (b, a) noktasından geçer. Bu yüzden f ve f⁻¹ grafikleri **y = x doğrusuna göre simetriktir**.\n\n- x²'nin [0, ∞)'daki kolunu y = x doğrusuna göre yansıtırsan √x grafiğini elde edersin.\n- 1/x grafiği y = x doğrusuna göre kendine simetriktir; tersinin kendisi olması bundandır.\n- f artan ise f⁻¹ de artandır. Tanım ve görüntü kümeleri yer değiştirir."
    },
    {
      "h": "Bağlam: çıktıdan girdiye",
      "body": "Ters fonksiyon, \"Sonucu biliyorum, girdi neydi?\" sorusunu yanıtlar.\n\n- Taksi ücreti U(x) = 30x + 70 TL ise 340 TL ödeyen yolcu U⁻¹(340) = (340 − 70) / 30 = 9 km gitmiştir.\n- Kenarı x > 0 olan karenin alanı A(x) = x² ise alanı 49 m² olan karenin kenarı A⁻¹(49) = √49 = 7 m'dir. Bağlam kenarı pozitif yaptığı için tanım kümesi kendiliğinden kısıtlanır ve ters bir fonksiyondur.\n- 50 °F, (50 − 32) / 1,8 = 10 °C'dir.\n\n> İpucu: Tek bir f⁻¹(b) değeri soruluyorsa tersin kuralını bulmana gerek yoktur; f(x) = b denklemini çözmek yeterlidir."
    }
  ],
  "keyPoints": [
    "f(a) = b ⇔ f⁻¹(b) = a; tablo temsilinde satırlar yer değiştirir.",
    "Tersin fonksiyon olması için f bire bir ve örten olmalıdır.",
    "f(x) = ax + b (a ≠ 0) ⇒ f⁻¹(x) = (x − b) / a; doğrusalın tersi doğrusaldır.",
    "x²'nin tersi, tanım kümesi [0, ∞) ile kısıtlanırsa fonksiyondur: √x.",
    "1/x'in tersi kendisidir.",
    "Karesel fonksiyonda tamkareye tamamla, karekök fonksiyonunda kökü yalnız bırak.",
    "f ve f⁻¹ grafikleri y = x doğrusuna göre simetriktir: (a, b) ⇔ (b, a).",
    "f⁻¹'in tanım kümesi f'nin görüntü kümesidir.",
    "f⁻¹(x) ≠ 1 / f(x)."
  ],
  "pitfalls": [
    "f⁻¹(x)'i 1 / f(x) sanmak.",
    "x²'nin tersini ±√x yazıp fonksiyon sanmak; önce tanım kümesini kısıtla.",
    "Karesel fonksiyonun tersinde kökün işaretini tanım kümesine göre seçmemek.",
    "f⁻¹(b) sorulduğunda f(b)'yi hesaplamak.",
    "Tersin tanım kümesini f'nin tanım kümesiyle aynı sanmak."
  ],
  "examples": [
    {
      "q": "Doğrusal bir f fonksiyonunun bazı değerleri tabloda verilmiştir.\n\n| x | −1 | 0 | 2 | 4 |\n| --- | --- | --- | --- | --- |\n| f(x) | −4 | −1 | 5 | 11 |\n\nf⁻¹(5) ve f⁻¹(20) değerlerini bulunuz.",
      "a": "Tabloyu tersten oku: f(2) = 5 olduğundan **f⁻¹(5) = 2**.\n\n20 tabloda yok; kuralı bul. Eğim (5 − (−1)) / 2 = 3 ve f(0) = −1 ⇒ f(x) = 3x − 1.\n\nTers: y = 3x − 1 ⇒ x = (y + 1) / 3 ⇒ f⁻¹(x) = (x + 1) / 3. Buradan **f⁻¹(20) = 7**. Kontrol: f(7) = 21 − 1 = 20."
    },
    {
      "q": "f: (−∞, 1] → [2, ∞), f(x) = x² − 2x + 3 fonksiyonunun tersini bulunuz.",
      "a": "Tamkare: f(x) = (x − 1)² + 2. y − 2 = (x − 1)².\n\nTanım kümesinde x ≤ 1, yani x − 1 ≤ 0 olduğundan **negatif kök** seçilir: x − 1 = −√(y − 2).\n\nTers: `f⁻¹(x) = 1 − √(x − 2)`, x ≥ 2. Kontrol: f(−1) = 1 + 2 + 3 = 6 ve f⁻¹(6) = 1 − 2 = −1."
    }
  ],
  "quiz": [
    {
      "q": "Bir hava durumu uygulaması sıcaklığı F(C) = 1,8C + 32 bağıntısıyla santigrattan fahrenhayta dönüştürüyor. Uygulama bir şehir için 77 °F gösteriyorsa bu sıcaklık kaç °C'dir?",
      "choices": [
        "25",
        "30",
        "45",
        "77",
        "170,6"
      ],
      "answer": 0,
      "why": "Ters fonksiyon C = (F − 32) / 1,8 olur: (77 − 32) / 1,8 = 45 / 1,8 = 25 °C. 170,6, 77'yi °C sanıp F(77) hesaplamaktır; 45 ise 1,8'e bölmeyi unutmaktır."
    },
    {
      "q": "Bir taksi durağının ücret tablosunda gidilen yol ile ücret arasındaki doğrusal ilişki görülmektedir.\n\n| Yol (km) | 2 | 5 | 8 |\n| --- | --- | --- | --- |\n| Ücret (TL) | 140 | 215 | 290 |\n\nBir yolcu 465 TL ödediğine göre kaç km yol gitmiştir?",
      "choices": [
        "12",
        "13",
        "14",
        "15",
        "16"
      ],
      "answer": 3,
      "why": "Eğim (215 − 140) / 3 = 25 TL/km ve U(2) = 140 ⇒ U(x) = 25x + 90. U⁻¹(465) = (465 − 90) / 25 = 375 / 25 = 15 km. Sabit terim 90 TL açılış ücretidir."
    },
    {
      "q": "f doğrusal bir fonksiyondur ve grafiği (1, 4) ile (3, 10) noktalarından geçmektedir. Buna göre f⁻¹ fonksiyonunun grafiği aşağıdaki noktalardan hangisinden geçer?",
      "choices": [
        "(2, 7)",
        "(4, 13)",
        "(7, 2)",
        "(1/4, 1)",
        "(−4, −1)"
      ],
      "answer": 2,
      "why": "f(x) = 3x + 1 olur ve f(2) = 7'dir. f'nin grafiği (2, 7)'den geçtiği için f⁻¹'in grafiği (7, 2)'den geçer. (2, 7) ve (4, 13) f'nin kendi grafiğindedir; (1/4, 1) ise f⁻¹'i 1/f sanmaktan doğar."
    },
    {
      "q": "Aşağıdaki fonksiyonlardan hangisinin tersi de bir fonksiyondur?",
      "choices": [
        "f: ℝ → ℝ, f(x) = x²",
        "f: ℝ → [0, ∞), f(x) = x²",
        "f: ℝ → ℝ, f(x) = x² + 1",
        "f: [−1, 1] → [0, 1], f(x) = x²",
        "f: [0, ∞) → [0, ∞), f(x) = x²"
      ],
      "answer": 4,
      "why": "Tanım kümesi [0, ∞) alınınca x² bire bir olur; değer kümesi [0, ∞) olduğu için örtendir. Tersi √x'tir. Diğerlerinde tanım kümesi hem pozitif hem negatif sayılar içerdiğinden f(−a) = f(a) olur ve bire birlik bozulur; ℝ'ye giden seçeneklerde örtenlik de sağlanmaz."
    },
    {
      "q": "f: [1, ∞) → [3, ∞), f(x) = √(x − 1) + 3 fonksiyonunun tersi aşağıdakilerden hangisidir? (x ≥ 3)",
      "choices": [
        "f⁻¹(x) = (x + 3)² + 1",
        "f⁻¹(x) = (x − 3)² + 1",
        "f⁻¹(x) = (x − 3)² − 1",
        "f⁻¹(x) = √(x − 3) + 1",
        "f⁻¹(x) = (x − 1)² + 3"
      ],
      "answer": 1,
      "why": "y = √(x − 1) + 3 ⇒ y − 3 = √(x − 1) ⇒ (y − 3)² = x − 1 ⇒ x = (y − 3)² + 1. Değişkenlerin adı değiştirilince f⁻¹(x) = (x − 3)² + 1. Kontrol: f(5) = 2 + 3 = 5 ve f(10) = 6; f⁻¹(6) = 9 + 1 = 10."
    },
    {
      "q": "Bir usta, kare biçimli fayansların kenar uzunluğunu alanlarından buluyor. Kenarı x cm olan fayansın alanı A(x) = x² (x > 0) cm²'dir. Elindeki üç fayansın alanları tabloda verilmiştir.\n\n| Fayans | I | II | III |\n| --- | --- | --- | --- |\n| Alan (cm²) | 225 | 400 | 625 |\n\nBu üç fayansın kenar uzunlukları toplamı kaç cm'dir?",
      "choices": [
        "50",
        "55",
        "60",
        "65",
        "70"
      ],
      "answer": 2,
      "why": "x > 0 olduğu için A bire birdir ve tersi A⁻¹(y) = √y'dir. Kenarlar √225 = 15, √400 = 20 ve √625 = 25 cm; toplam 60 cm. Bağlam kenarı pozitif yaptığı için negatif kökler alınmaz."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Ters Fonksiyon",
      "subtitle": "Çıktıdan girdiye",
      "say": "Merhaba! Bu derste ters fonksiyonu öğreneceğiz. Sonucu bildiğimizde girdinin ne olduğunu bulmak, bağımlı ve bağımsız değişkenin yer değiştirmesidir. Hangi fonksiyonların tersinin de fonksiyon olduğunu, tersi nasıl bulduğumuzu ve grafiklerin nasıl ilişkili olduğunu göreceğiz."
    },
    {
      "type": "formula",
      "title": "Ters fonksiyon",
      "formula": "f(a) = b ⇔ f⁻¹(b) = a",
      "note": "f⁻¹(x) ≠ 1 / f(x)",
      "say": "f fonksiyonu a'yı b'ye götürüyorsa, f'nin tersi b'yi a'ya geri götürür. Tabloda bu, iki satırın yer değiştirmesi demektir. Dikkat et, buradaki eksi bir bir üs değildir; ters fonksiyon, bir bölü f anlamına gelmez."
    },
    {
      "type": "bullets",
      "title": "Tersin fonksiyon olma şartı",
      "items": [
        "f bire bir olmalı",
        "f örten olmalı",
        "x² için tanım kümesini [0, ∞) yap",
        "1/x'in tersi kendisi"
      ],
      "say": "Tersin de fonksiyon olması için f'nin bire bir ve örten olması gerekir. x kare fonksiyonunda eksi üç ile üç aynı yere gittiği için tersi fonksiyon değildir. Tanım kümesini sıfırdan büyük ya da eşit sayılarla sınırlarsak tersi karekök x olur. Bir bölü x'in tersi ise kendisidir."
    },
    {
      "type": "steps",
      "title": "Tersi bulma adımları",
      "items": [
        "y = f(x) yaz",
        "x'i y cinsinden yalnız bırak",
        "Karesel: tamkare; karekök: kökü yalnız bırak",
        "x ile y'nin adını değiştir"
      ],
      "say": "Önce y eşittir f x yazarız. Sonra x'i yalnız bırakırız; karesel fonksiyonda tamkareye tamamlamak, karekök fonksiyonunda kökü bir tarafta yalnız bırakmak işimizi kolaylaştırır. En sonda x ile y'nin adlarını değiştiririz ve tanım kümesini kontrol ederiz."
    },
    {
      "type": "example",
      "title": "Doğrusalın tersi",
      "q": "f(x) = 3x − 6 ise f⁻¹(x) = ?",
      "a": "x = (y + 6) / 3 ⇒ f⁻¹(x) = (x + 6) / 3",
      "say": "f önce üçle çarpıp sonra altı çıkarıyor. Tersi işlemleri ters sırayla geri alır: önce altı ekler, sonra üçe böler. Doğrusal bir fonksiyonun tersi yine doğrusaldır ve eğimleri birbirinin çarpmaya göre tersidir."
    },
    {
      "type": "bullets",
      "title": "y = x simetrisi",
      "items": [
        "(a, b) noktası ⇒ (b, a) noktası",
        "x²'nin sağ kolu ⇒ √x",
        "1/x kendine simetrik"
      ],
      "say": "f'nin grafiği a virgül b noktasından geçiyorsa tersinin grafiği b virgül a noktasından geçer. Bu yüzden iki grafik y eşittir x doğrusuna göre simetriktir. x kare grafiğinin sağ kolunu bu doğruya göre yansıtırsak karekök x grafiğini elde ederiz."
    },
    {
      "type": "example",
      "title": "Taksi ücretinden yola",
      "q": "U(x) = 30x + 70 TL. 340 TL ödeyen kaç km gitti?",
      "a": "U⁻¹(340) = (340 − 70) / 30 = 9 km",
      "say": "Ücreti bildiğimiz için tersine gideriz. Önce yetmiş liralık açılış ücretini çıkarırız, kalan iki yüz yetmiş lirayı kilometre başı otuz liraya böleriz. Yolcu dokuz kilometre gitmiştir."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Şart: bire bir ve örten",
        "Doğrusalın tersi doğrusal",
        "x² için tanım kümesini kısıtla",
        "Grafikler y = x'e göre simetrik"
      ],
      "say": "Özetleyelim: Tersin fonksiyon olması için bire bir ve örtenlik gerekir. Doğrusalın tersi yine doğrusaldır. x kare için tanım kümesini kısıtlarsak tersi karekök x olur, bir bölü x'in tersi ise kendisidir. Grafikler y eşittir x doğrusuna göre simetriktir. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "mat-10-t4",
  "id": "mat-fonksiyon-denklem-esitsizlik",
  "title": "Fonksiyonlarla Denklem, Eşitsizlik ve Modelleme",
  "minutes": 55,
  "level": 3,
  "freq": 2,
  "summary": "f(x) = g(x) ve f(x) < g(x) gibi denklem ve eşitsizlikleri tamkare, işaret tablosu ve grafik kesişimiyle çözmeyi; gelir-maliyet, en büyük alan, birim maliyet ve atış problemlerini modellemeyi öğreneceksin.",
  "goals": [
    "Denklem ve eşitsizlikleri iki fonksiyonun grafikleri arasındaki ilişki olarak yorumlar.",
    "Deneme-yanılma, tamkareye tamamlama, işaret tablosu ve grafik stratejilerini kullanır ve birbirini kontrol etmek için karşılaştırır.",
    "Gelir-maliyet, alan ve birim maliyet gibi bağlamlardan denklem ya da eşitsizlik kurar ve çözümü bağlamda yorumlar.",
    "Karesel modellerde en büyük ya da en küçük değeri tepe noktasından bulur."
  ],
  "outcomes": [
    {
      "code": "MAT.10.4.6",
      "text": "Doğrusal, karesel, karekök, rasyonel referans fonksiyonlar ve bunlardan türetilen fonksiyonlarla ifade edilebilen denklem ve eşitsizlikler içeren problemleri çözebilme"
    }
  ],
  "sections": [
    {
      "h": "Denklem ve eşitsizliği grafikle okumak",
      "body": "`f(x) = g(x)` denklemi, iki grafiğin **kesiştiği noktaların apsislerini** sorar. `f(x) < g(x)` eşitsizliği ise f'nin grafiğinin g'ninkinden **aşağıda** kaldığı x değerlerini. f(x) = 0 ve f(x) > 0, g'nin x ekseni olduğu özel durumlardır.\n\nBu konudaki denklem ve eşitsizlikler en fazla ikinci derecedendir ve tamkareye kolayca tamamlanan ifadelerle çalışılır. Kullanacağın stratejiler:\n\n1. **Deneme-yanılma ve tablo:** birkaç değer dene, işaretin ya da sıralamanın değiştiği yeri yakala.\n2. **Tamkareye tamamlama:** ifadeyi (x − r)² = m ya da (x − r)² < m biçimine getir.\n3. **İşaret tablosu:** tamkare formundan elde edilen birinci dereceden çarpanların işaretlerini incele.\n4. **Grafik:** iki grafiği çiz, kesişimleri ve hangisinin üstte kaldığını oku.\n\nBir stratejiyle bulduğunu diğeriyle kontrol etmek hatayı azaltır."
    },
    {
      "h": "Tamkare ve işaret tablosu",
      "body": "x² − 6x + 5 < 0 eşitsizliğini çözelim. Tamkare: (x − 3)² − 4 < 0. İki kare farkıyla (x − 3 − 2)(x − 3 + 2) = (x − 5)(x − 1) < 0 olur.\n\n| Çarpan | x < 1 | 1 < x < 5 | x > 5 |\n| --- | --- | --- | --- |\n| x − 1 | − | + | + |\n| x − 5 | − | − | + |\n| Çarpım | + | − | + |\n\nÇözüm: **1 < x < 5**.\n\nGrafikle kontrol: y = (x − 3)² − 4 parabolünün kolları yukarıdadır, tepesi (3, −4)'tür; x eksenini 1 ve 5'te keser ve bu iki nokta arasında eksenin altında kalır."
    },
    {
      "h": "Gelir maliyeti karşılıyor mu?",
      "body": "Bir işletme bir üründen x kg sattığında gelirini f(x) = 4x², maliyetini g(x) = 18x olarak (TL, x ≥ 0) modelliyor. Gelirin maliyeti karşılaması f(x) ≥ g(x) demektir:\n\n`4x² ≥ 18x ⇒ 4x² − 18x ≥ 0 ⇒ 2x(2x − 9) ≥ 0`\n\nx ≥ 0 olduğundan çözüm x = 0 ya da x ≥ 9/2'dir. x = 0, hiç satış yapılmayan ve gelirle maliyetin ikisinin de sıfır olduğu durumdur. Grafikte parabol ile doğru orijinde ve x = 4,5'te kesişir (ikisi de 81 TL); x = 4,5'ten sonra parabol doğrunun üstünde kalır. İşletme **4,5 kg'dan fazla** satarsa gelir maliyeti aşar.\n\n> Dikkat: 4x² ≥ 18x eşitsizliğini x'e bölmek x = 0 çözümünü kaybettirir; x'in işaretini bilmeden bir ifadeye bölme."
    },
    {
      "h": "En büyük alan ve ters orantılı maliyet",
      "body": "**En büyük alan:** 40 m telle bir kenarı duvar olan dikdörtgen bir bahçe çevrilecek. Duvara dik kenarlar x ise duvara paralel kenar 40 − 2x olur:\n\n`A(x) = x(40 − 2x) = −2x² + 40x = −2(x − 10)² + 200`\n\nEn büyük alan x = 10 m'de 200 m²'dir (bahçe 10 m × 20 m).\n\n**Ters orantı:** Bir atölyede 300 TL'lik sabit hazırlık gideri üretilen x adede bölünür ve her ürünün malzemesi 20 TL tutar. Birim maliyet M(x) = 300/x + 20 olur. Birim maliyetin 30 TL'yi geçmemesi için 300/x + 20 ≤ 30 ⇒ 300/x ≤ 10 ⇒ x ≥ 30. x > 0 olduğundan x ile çarpmak eşitsizliğin yönünü değiştirmez; en az 30 adet üretilmelidir."
    },
    {
      "h": "Atış hareketi ve tarihçe",
      "body": "Fizikte yukarı atılan bir cismin yüksekliği karesel bir fonksiyonla modellenir. h(t) = −5t² + 30t (metre) ise cismin 40 m'den yüksekte kaldığı zaman:\n\n`−5t² + 30t > 40 ⇒ t² − 6t + 8 < 0 ⇒ (t − 3)² < 1 ⇒ 2 < t < 4`\n\nCisim 2 saniye boyunca 40 m'nin üstündedir.\n\n> Tarih notu: İkinci dereceden denklemleri 7. yüzyılda Hint matematikçi **Brahmagupta** (Bırahmagupt) genel bir kuralla çözdü. 9. yüzyılda **Harizmi** tamkareye tamamlamayı geometrik olarak gerekçelendirdi; çağdaşı **Abdülhamid bin Türk** de bu denklemlerin çözümlerini geometrik ispatlarla inceledi."
    }
  ],
  "keyPoints": [
    "f(x) = g(x): grafiklerin kesişim apsisleri; f(x) < g(x): f'nin grafiğinin g'ninkinin altında kaldığı x'ler.",
    "Stratejiler: deneme-yanılma, tamkare, işaret tablosu, grafik; birini diğeriyle kontrol et.",
    "m > 0 için (x − r)² < m ⇔ r − √m < x < r + √m.",
    "m > 0 için (x − r)² > m ⇔ x < r − √m veya x > r + √m.",
    "Tamkare formu, iki kare farkıyla birinci dereceden çarpanlara ayrılır.",
    "Karesel modelde en büyük ya da en küçük değer tepe noktasındadır.",
    "Bağlam tanım kümesini kısıtlar: miktar, süre ve uzunluk negatif olamaz.",
    "Pozitif bir ifadeyle çarpınca eşitsizliğin yönü değişmez; negatifle çarpınca değişir."
  ],
  "pitfalls": [
    "(x − 3)² < 4'ten yalnızca x − 3 < 2 yazıp x < 5 ile yetinmek.",
    "Eşitsizliği işareti bilinmeyen bir ifadeye bölmek: 4x² ≥ 18x'ten 4x ≥ 18 yazıp x = 0 çözümünü kaybetmek.",
    "Bağlamın verdiği tanım kümesini unutmak: negatif süre ya da negatif adet.",
    "Karekök içeren denklemde kare alınca ortaya çıkan, asıl denklemi sağlamayan çözümü kontrol etmemek.",
    "−1 ile çarparken eşitsizliğin yönünü çevirmemek."
  ],
  "examples": [
    {
      "q": "f(x) = √(x + 3) ve g(x) = x + 1 fonksiyonlarının grafiklerinin kesişim noktasını bulunuz.",
      "a": "√(x + 3) = x + 1 denkleminde sol taraf negatif olamaz; bu yüzden x + 1 ≥ 0 olmalıdır.\n\nKare al: x + 3 = x² + 2x + 1 ⇒ x² + x − 2 = 0 ⇒ (x + 1/2)² = 9/4 ⇒ x + 1/2 = ±3/2 ⇒ x = 1 ya da x = −2.\n\nx = −2 için x + 1 = −1 < 0 olur; bu değer asıl denklemi sağlamaz (√1 = 1 ≠ −1). Tek kesişim **x = 1**, nokta **(1, 2)**'dir."
    },
    {
      "q": "x² + 2x ≥ 8 eşitsizliğini çözünüz.",
      "a": "Tamkare: x² + 2x + 1 ≥ 9 ⇒ (x + 1)² ≥ 9.\n\nx + 1 ≤ −3 ya da x + 1 ≥ 3 ⇒ **x ≤ −4 ya da x ≥ 2**.\n\nİşaret tablosuyla kontrol: (x + 1)² − 9 = (x + 4)(x − 2) ≥ 0; çarpım −4'ün solunda ve 2'nin sağında pozitiftir."
    }
  ],
  "quiz": [
    {
      "q": "Bir işletmenin x kg ürün satışından elde ettiği gelir G(x) = ax², maliyeti M(x) = bx biçimindedir (TL). Bazı değerler tabloda verilmiştir.\n\n| x (kg) | 1 | 2 | 3 |\n| --- | --- | --- | --- |\n| G(x) | 3 | 12 | 27 |\n| M(x) | 15 | 30 | 45 |\n\nİşletmenin kâr etmesi, yani gelirin maliyetten fazla olması için kaç kg'dan fazla ürün satması gerekir?",
      "choices": [
        "5",
        "6",
        "9",
        "12",
        "15"
      ],
      "answer": 0,
      "why": "Tablodan G(x) = 3x² ve M(x) = 15x. x > 0 için 3x² > 15x ⇒ 3x(x − 5) > 0 ⇒ x > 5. 5 kg'da gelir ve maliyet eşittir (75 TL); 5 kg'dan fazla satışta işletme kâr eder."
    },
    {
      "q": "Bir çiftçi, bir kenarı ahır duvarı olan dikdörtgen biçimli bir alanın diğer üç kenarını 60 m tel ile çevirecektir. Çevrilen alan en çok kaç m² olabilir?",
      "choices": [
        "200",
        "225",
        "300",
        "400",
        "450"
      ],
      "answer": 4,
      "why": "Duvara dik kenarlar x ise paralel kenar 60 − 2x olur: A(x) = x(60 − 2x) = −2(x − 15)² + 450. En büyük alan x = 15 m'de 450 m²'dir (15 m × 30 m). 225, dört kenarın da telle çevrildiği kare durumudur."
    },
    {
      "q": "Bir matbaada bir kitabın birim maliyeti, basılan adet x olmak üzere M(x) = 2.400/x + 40 TL'dir. Birim maliyetin 50 TL'den az olması için en az kaç kitap basılmalıdır?",
      "choices": [
        "240",
        "241",
        "250",
        "260",
        "300"
      ],
      "answer": 1,
      "why": "2.400/x + 40 < 50 ⇒ 2.400/x < 10 ⇒ x > 240 (x > 0 olduğu için yön değişmez). En küçük tam sayı 241'dir. 240 kitapta birim maliyet tam 50 TL olur; 50'den az değildir."
    },
    {
      "q": "Yerden fırlatılan bir model roketin t saniye sonraki yüksekliği h(t) = −5t² + 40t metredir. Roket kaç saniye boyunca yerden en az 60 m yükseklikte kalır?",
      "choices": [
        "1",
        "2",
        "3",
        "4",
        "6"
      ],
      "answer": 3,
      "why": "−5t² + 40t ≥ 60 ⇒ t² − 8t + 12 ≤ 0 ⇒ (t − 4)² ≤ 4 ⇒ 2 ≤ t ≤ 6. Roket 2. saniyeden 6. saniyeye kadar, yani 4 saniye boyunca en az 60 m yüksekliktedir. 6, bu sürenin bittiği andır."
    },
    {
      "q": "x² − 4x − 5 ≤ 0 eşitsizliğini sağlayan tam sayıların toplamı kaçtır?",
      "choices": [
        "9",
        "10",
        "11",
        "12",
        "14"
      ],
      "answer": 4,
      "why": "Tamkare: (x − 2)² − 9 ≤ 0 ⇒ (x − 2)² ≤ 9 ⇒ −3 ≤ x − 2 ≤ 3 ⇒ −1 ≤ x ≤ 5. Tam sayılar −1, 0, 1, 2, 3, 4, 5; toplamları 14. Uç noktaları almayan 10 bulur."
    },
    {
      "q": "f(x) = 2√x ve g(x) = x fonksiyonlarının grafikleri aynı koordinat sisteminde çiziliyor. f'nin grafiğinin g'nin grafiğinin üstünde ya da onunla kesişimde olduğu x değerlerinin kümesi aşağıdakilerden hangisidir?",
      "choices": [
        "[0, 4]",
        "[0, 2]",
        "[2, 4]",
        "[4, ∞)",
        "[0, 16]"
      ],
      "answer": 0,
      "why": "f(x) ≥ g(x) ⇒ 2√x ≥ x (x ≥ 0). İki taraf da negatif olmadığından kare alınabilir: 4x ≥ x² ⇒ x² − 4x ≤ 0 ⇒ (x − 2)² ≤ 4 ⇒ 0 ≤ x ≤ 4. Grafikler orijinde ve (4, 4) noktasında kesişir; arada karekök grafiği doğrunun üstündedir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Denklem, Eşitsizlik ve Modelleme",
      "subtitle": "Grafikler konuşuyor",
      "say": "Merhaba! Bu derste fonksiyonlarla kurulan denklem ve eşitsizlikleri çözeceğiz. Tamkare, işaret tablosu ve grafik gibi farklı stratejileri birbirini kontrol edecek şekilde kullanacak, gelir, alan ve atış gibi gerçek problemleri modelleyeceğiz."
    },
    {
      "type": "compare",
      "title": "Denklem ve eşitsizlik",
      "left": {
        "label": "f(x) = g(x)",
        "items": [
          "Grafiklerin kesişimi",
          "Kesişim noktalarının apsisleri"
        ]
      },
      "right": {
        "label": "f(x) < g(x)",
        "items": [
          "f'nin grafiği altta",
          "Bir aralık ya da aralıklar"
        ]
      },
      "say": "İki fonksiyonun eşit olduğu yerler, grafiklerinin kesiştiği noktalardır. Birinin diğerinden küçük olduğu yerler ise onun grafiğinin altta kaldığı bölgelerdir. Bu yüzden bir eşitsizliğin cevabı genellikle bir sayı değil, bir aralıktır."
    },
    {
      "type": "steps",
      "title": "Çözüm stratejileri",
      "items": [
        "Deneme-yanılma ve tablo",
        "Tamkareye tamamlama",
        "İşaret tablosu",
        "Grafiklerin kesişimi"
      ],
      "say": "Birkaç değer deneyerek başlayabilirsin. İfadeyi tamkareye tamamlamak çoğu zaman en kısa yoldur. Tamkareden elde ettiğin çarpanlarla işaret tablosu kurabilir, ya da grafikleri çizip okuyabilirsin. Bir yöntemle bulduğunu diğeriyle kontrol etmek hatayı azaltır."
    },
    {
      "type": "example",
      "title": "Gelir ve maliyet",
      "q": "Gelir 4x², maliyet 18x (x ≥ 0). Gelir maliyeti ne zaman karşılar?",
      "a": "2x(2x − 9) ≥ 0 ⇒ x = 0 ya da x ≥ 4,5",
      "say": "Geliri maliyetten büyük ya da eşit yazarız ve ortak çarpan parantezine alırız. Satış miktarı negatif olamayacağı için çözüm sıfır ya da dört buçuktan büyük eşit değerlerdir. Yani işletme dört buçuk kilogramdan fazla satarsa gelir maliyeti aşar."
    },
    {
      "type": "example",
      "title": "En büyük alan",
      "q": "40 m tel, bir kenar duvar. En büyük alan?",
      "a": "A(x) = −2(x − 10)² + 200 ⇒ 200 m²",
      "say": "Duvara dik kenarlara x dersek duvara paralel kenar kırk eksi iki x olur. Alan fonksiyonunu tamkareye tamamlayınca tepe noktası on, iki yüz çıkar. En büyük alan, on metreye yirmi metrelik bahçeyle elde edilen iki yüz metrekaredir."
    },
    {
      "type": "bullets",
      "title": "Sık yapılan hatalar",
      "items": [
        "x'e bölüp sıfır çözümünü kaybetmek",
        "Kare alınca çıkan sahte kökü kontrol etmemek",
        "Bağlamın tanım kümesini unutmak"
      ],
      "say": "İşaretini bilmediğin bir ifadeye bölme; çözüm kaybedebilirsin. Karekök içeren denklemlerde kare aldıktan sonra bulduğun değerleri asıl denklemde mutlaka dene. Ve bağlamın tanım kümesini unutma: Süre, adet ya da uzunluk negatif olamaz."
    },
    {
      "type": "timeline",
      "title": "İkinci dereceden denklemlerin tarihi",
      "items": [
        {
          "t": "7. yüzyıl",
          "d": "Brahmagupta: genel çözüm kuralı"
        },
        {
          "t": "9. yüzyıl",
          "d": "Harizmi: geometrik tamkare"
        },
        {
          "t": "9. yüzyıl",
          "d": "Abdülhamid bin Türk: geometrik ispatlar"
        }
      ],
      "say": "İkinci dereceden denklemlerin uzun bir tarihi var. Yedinci yüzyılda Hint matematikçi Brahmagupta bu denklemler için genel bir kural verdi. Dokuzuncu yüzyılda Harizmi tamkareye tamamlamayı geometrik olarak gerekçelendirdi; çağdaşı Abdülhamid bin Türk de çözümleri geometrik ispatlarla inceledi."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Eşitlik: kesişim; eşitsizlik: üstte-altta",
        "Tamkare ve işaret tablosu",
        "Stratejileri birbiriyle kontrol et",
        "Bağlam tanım kümesini belirler"
      ],
      "say": "Özetleyelim: Denklem grafiklerin kesiştiği yeri, eşitsizlik ise hangi grafiğin üstte kaldığını sorar. Tamkareye tamamlayıp işaret tablosu kurarak çöz, grafikle kontrol et. Sonucu her zaman bağlamın izin verdiği değerlerle yorumla. Şimdi mini teste geç!"
    }
  ]
});

