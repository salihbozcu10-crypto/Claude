/* fizik-2.js — Maarif öğretim programına göre düzenlendi (kaynak: tymm.meb.gov.tr). Ünite = resmî tema/ünite; outcomes = resmî öğrenme çıktıları. */
TYT.unit({"subject":"fizik","id":"fiz-10-u1","order":104,"title":"Kuvvet ve Hareket","grade":10,"maarif":"Fizik 10. sınıf · 1. Ünite: Kuvvet ve Hareket"});
TYT.unit({"subject":"fizik","id":"fiz-10-u2","order":105,"title":"Enerji","grade":10,"maarif":"Fizik 10. sınıf · 2. Ünite: Enerji"});
TYT.unit({"subject":"fizik","id":"fiz-10-u3","order":106,"title":"Elektrik","grade":10,"maarif":"Fizik 10. sınıf · 3. Ünite: Elektrik"});
TYT.unit({"subject":"fizik","id":"fiz-10-u4","order":107,"title":"Dalgalar","grade":10,"maarif":"Fizik 10. sınıf · 4. Ünite: Dalgalar"});

TYT.topic({
  "unit": "fiz-10-u1",
  "id": "fiz-hareket",
  "title": "Sabit Hızlı ve Sabit İvmeli Hareket: Grafikler ve Modeller",
  "minutes": 58,
  "level": 3,
  "freq": 3,
  "summary": "Yatay doğrultuda sabit hızlı ve sabit ivmeli hareketi grafikler üzerinden inceleyeceksin. Eğim ve alan yorumuyla hız, ivme ve yer değiştirme modellerini kurmayı, grafikleri birbirine dönüştürmeyi öğreneceksin.",
  "goals": [
    "Yatay doğrultuda sabit hızlı hareketin grafiklerinden hız, sürat, yer değiştirme ve alınan yol için matematiksel model kurar.",
    "Veri setlerinden ivmeyi hesaplar; ivmenin yönünü hız değişimiyle ilişkilendirerek hızlanma ve yavaşlamayı yorumlar.",
    "Sabit ivmeli hareketin konum–zaman, hız–zaman ve ivme–zaman grafiklerini birbirine dönüştürür.",
    "v = v₀ + a · t ve Δx = v₀ · t + ½ · a · t² modellerini grafiğin eğim ve alanından çıkarır ve kendi cümleleriyle ifade eder."
  ],
  "outcomes": [
    {
      "code": "FİZ.10.1.1",
      "text": "Yatay doğrultuda sabit hızlı hareket ile ilgili tümevarımsal akıl yürütebilme"
    },
    {
      "code": "FİZ.10.1.2",
      "text": "İvme ve hız değişimi arasındaki ilişkiye yönelik tümevarımsal akıl yürütebilme"
    },
    {
      "code": "FİZ.10.1.3",
      "text": "Yatay doğrultuda sabit ivmeyle hareket eden cisimlerin hareket grafiklerinden elde edilen matematiksel modelleri yorumlayabilme"
    }
  ],
  "sections": [
    {
      "h": "Kısa hatırlatma ve sabit hızlı hareket",
      "body": "Konum, yer değiştirme, hız ve ivme kavramlarını önceki konulardan biliyorsun. Hatırla: Yer değiştirme `Δx = x(son) − x(ilk)` ve hız vektöreldir; alınan yol ve sürat skalerdir. Bu konuda hep **yatay doğrultuda, tek boyutta** çalışacaksın.\n\nHızın büyüklüğü ve yönü değişmiyorsa hareket **sabit hızlı harekettir**. İvme sıfırdır ve cisim eşit sürelerde eşit yer değiştirme yapar:\n\n`x = x₀ + v · t`\n\n- Konum–zaman (x–t) grafiği eğik bir doğrudur; **eğimi hızı** verir. Eğimin işareti hareketin yönünü gösterir.\n- Hız–zaman (v–t) grafiği zaman eksenine paralel bir doğrudur; **altındaki alan yer değiştirmeyi** verir.\n- İvme–zaman (a–t) grafiği sıfır çizgisi üzerindedir.\n\nÖrnek: x₀ = 50 m konumundan 12 m/s sabit hızla uzaklaşan bir otobüsün 20 s sonraki konumu `x = 50 + 12 · 20 = 290 m` olur."
    },
    {
      "h": "Yer değiştirme mi, alınan yol mu?",
      "body": "Cisim yön değiştirmiyorsa alınan yol, yer değiştirmenin büyüklüğüne eşittir. Yön değiştiren hareketlerde ise ikisi ayrılır. Hız–zaman grafiğinde eksenin **üstündeki** alan pozitif yöndeki, **altındaki** alan negatif yöndeki yer değiştirmedir.\n\n- Yer değiştirme için alanlar **işaretleriyle** toplanır.\n- Alınan yol için alanların **mutlak değerleri** toplanır.\n\nÖrnek: Yatay rayda bir oyuncak araba 4 s boyunca +3 m/s, ardından 2 s boyunca −3 m/s sabit hızla gidiyor. Yer değiştirme 12 − 6 = 6 m, alınan yol 12 + 6 = 18 m'dir. Ortalama hız 6 / 6 = 1 m/s, ortalama sürat ise 18 / 6 = 3 m/s olur."
    },
    {
      "h": "İvme ve hız değişimi",
      "body": "İvme, hızın birim zamandaki değişimidir:\n\n`a = Δv / Δt = (v − v₀) / Δt` (birimi m/s²)\n\nİvme vektöreldir ve **yönü, hız değişiminin (Δv) yönüdür**; hızın yönüyle aynı olmak zorunda değildir. İşaretleri birlikte yorumla:\n\n- Hız ve ivme **aynı yönlüyse** (işaretleri aynı) cisim hızlanır.\n- Hız ve ivme **zıt yönlüyse** (işaretleri farklı) cisim yavaşlar.\n\nYani negatif ivme her zaman yavaşlama demek değildir: Negatif yönde giden bir araca negatif yönde ivme verilirse araç hızlanır.\n\n**Veri setinden ivme:** Bir metro treninin hızı kalkıştan itibaren 5 s arayla ölçülüyor: 0, 4, 8, 12 m/s. Eşit sürelerde hız eşit miktarda arttığı için ivme sabittir: `a = 4 / 5 = 0,8 m/s²`."
    },
    {
      "h": "Sabit ivmeli hareketin üç grafiği",
      "body": "İvme sabitse hız eşit sürelerde eşit miktarda değişir. Bu hareketin üç grafiği birbirine bağlıdır:\n\n| Grafik | Biçimi | Eğimi | Alanı |\n| --- | --- | --- | --- |\n| Konum–zaman | parabol | anlık hız | anlamlı değil |\n| Hız–zaman | eğik doğru | ivme | yer değiştirme |\n| İvme–zaman | yatay doğru | anlamlı değil | hız değişimi |\n\nGrafikleri dönüştürürken v–t grafiğinin her doğrusal parçasının **eğimini** bul; bu değer a–t grafiğinde yatay bir çizgi olur. Tersine, a–t grafiğinin **alanı** hızın ne kadar değiştiğini söyler. Konum–zaman eğrisinde eğimin büyüklüğü artıyorsa cisim hızlanıyor, azalıyorsa yavaşlıyordur. Parabolün eğiminin sıfır olduğu tepe noktasında cisim anlık olarak durur ve yön değiştirir."
    },
    {
      "h": "Grafikten matematiksel modele",
      "body": "Hız–zaman (v–t) grafiği, v₀ değerinden başlayan ve eğimi a olan bir doğrudur. Eğimin tanımından hız modeli doğrudan çıkar:\n\n`v = v₀ + a · t`\n\nYer değiştirme, bu doğrunun altındaki yamuğun alanıdır. Yamuğu iki parçaya ayır: kenarları v₀ ve t olan bir dikdörtgen ile tabanı t, yüksekliği a · t olan bir üçgen.\n\n`Δx = v₀ · t + ½ · a · t²`\n\nv₀ pozitif yönde alınmışsa yavaşlayan harekette a negatif olur; bu yüzden üçgenin alanı formülde kendiliğinden çıkarılır. Aynı alanı yamuk formülüyle `Δx = ((v₀ + v) / 2) · t` biçiminde de yazabilirsin. İvme–zaman grafiğinde ise alan `a · t = Δv` olur ve hız modeline yeniden ulaşırsın. Kısacası bu formüller ezber değil, grafiklerin eğim ve alan dilinin cebirsel hâlidir."
    },
    {
      "h": "Bağlam: Dur-kalk trafiği ve TYT",
      "body": "Dur-kalk trafiğinde aracın v–t grafiği art arda yükselen ve inen parçalardan oluşur. Her yeniden hızlanma motordan ek yakıt ister; bu yüzden aynı yolu mümkün olduğunca sabit hızla almak yakıt sarfiyatını azaltır. Otobüsün iki durak arasındaki hareketi de genellikle üç evrelidir: sabit ivmeyle hızlanma, sabit hızla gitme ve sabit ivmeyle yavaşlama. Duraklar arası uzaklık, bu üç evrenin v–t grafiğindeki alanlarının toplamıdır.\n\n> TYT'de nasıl sorulur? Önce eksenleri ve birimleri oku, sonra eğimin mi alanın mı istendiğine karar ver. İki aracın konum tablosunda konumların eşitlendiği an **karşılaşma** anıdır; aynı yönde giden araçlarda bu andan sonra hızlı olan öne geçer."
    }
  ],
  "keyPoints": [
    "Sabit hızlı harekette a = 0 ve x = x₀ + v · t; cisim eşit sürelerde eşit yer değiştirme yapar.",
    "x–t grafiğinin eğimi hızı verir; eğimin işareti hareketin yönünü gösterir.",
    "v–t grafiğinde eğim ivmeyi, alan yer değiştirmeyi verir; eksenin altındaki alan negatif yöndeki yer değiştirmedir.",
    "a–t grafiğinin altındaki alan hız değişimini (Δv) verir.",
    "a = Δv / Δt; ivmenin yönü hız değişiminin yönüdür.",
    "Hız ile ivme aynı yönlüyse cisim hızlanır, zıt yönlüyse yavaşlar.",
    "Sabit ivmeli harekette x–t grafiği parabol, v–t grafiği eğik doğru, a–t grafiği yatay doğrudur.",
    "Sabit ivmeli hareketin modelleri: v = v₀ + a · t, Δx = v₀ · t + ½ · a · t² ve Δx = ((v₀ + v) / 2) · t.",
    "Yer değiştirmede alanlar işaretleriyle, alınan yolda mutlak değerleriyle toplanır.",
    "Durgun hâlden sabit ivmeyle hızlanan bir cisim ardışık eşit sürelerde 1 : 3 : 5 … oranında yol alır."
  ],
  "pitfalls": [
    "Negatif ivmeyi her zaman yavaşlama sanmak: Hız da negatif yöndeyse cisim hızlanır. Karar, hız ile ivmenin yönleri karşılaştırılarak verilir.",
    "Hızın sıfır olduğu anda ivmenin de sıfır olduğunu düşünmek: Sabit ivmeli harekette cisim anlık durup yön değiştirirken ivme aynı kalır.",
    "v–t grafiğinde iki doğrunun kesiştiği anı karşılaşma anı sanmak: Kesişme yalnızca hızların eşit olduğunu gösterir; karşılaşma için konumlar eşit olmalıdır.",
    "Yön değiştiren harekette alınan yolu bulurken eksenin altındaki alanı çıkarmak: Yolda alanların mutlak değerleri toplanır.",
    "Yavaşlayan harekette Δx = v₀ · t + ½ · a · t² modeline ivmeyi pozitif yazmak: Hız pozitif alınmışsa ona zıt yönlü ivme negatif işaretle yazılır.",
    "Birimleri karıştırmak: km/h cinsinden verilen hızı 3,6'ya bölerek m/s'ye çevirmeden işlem yapmak."
  ],
  "examples": [
    {
      "q": "Bir şehir içi otobüsü duraktan kalkıyor. Hız–zaman bilgisi şöyle: 0–10 s arasında hız 0'dan 12 m/s'ye doğrusal olarak artıyor, 10–40 s arasında 12 m/s'de sabit kalıyor, 40–46 s arasında doğrusal olarak azalıp sıfıra iniyor ve otobüs sonraki durakta duruyor. Hızlanma ve yavaşlama evrelerindeki ivmeleri ve iki durak arasındaki uzaklığı bul.",
      "a": "1. Hızlanma evresi (0–10 s): `a = (12 − 0) / 10 = 1,2 m/s²`. Hız ile ivme aynı yönlüdür, otobüs hızlanır.\n2. Sabit hız evresi (10–40 s): Hız değişmediği için `a = 0`.\n3. Yavaşlama evresi (40–46 s): `a = (0 − 12) / 6 = −2 m/s²`. Eksi işaret, ivmenin hıza zıt yönlü olduğunu gösterir.\n\nİki durak arasındaki uzaklık, v–t grafiğinin altındaki alanların toplamıdır:\n\n- 0–10 s: üçgen, (12 · 10) / 2 = 60 m\n- 10–40 s: dikdörtgen, 12 · 30 = 360 m\n- 40–46 s: üçgen, (12 · 6) / 2 = 36 m\n\nToplam: 60 + 360 + 36 = **456 m**. Otobüs yön değiştirmediği için aldığı yol da 456 m'dir."
    },
    {
      "q": "Yatay bir rayda, üzerindeki pervane sayesinde sabit ivmeyle hareket eden bir deney arabası t = 0 anında başlangıç noktasından +10 m/s hızla geçiyor. Arabanın ivmesi sabit ve −2 m/s²'dir. Arabanın 0–8 s aralığındaki yer değiştirmesini ve aldığı yolu bul.",
      "a": "1. Hız modeli: `v = v₀ + a · t = 10 − 2 · t`. Hız t = 5 s anında sıfır olur; araba burada yön değiştirir. t = 8 s'de `v = 10 − 16 = −6 m/s` olur.\n2. Yer değiştirme modeli: `Δx = v₀ · t + ½ · a · t² = 10 · 8 + ½ · (−2) · 8² = 80 − 64 = 16 m`.\n3. Alanla kontrol: 0–5 s arasında eksenin üstünde (10 · 5) / 2 = 25 m, 5–8 s arasında eksenin altında (6 · 3) / 2 = 9 m vardır. Yer değiştirme 25 − 9 = **16 m**; model ile aynı sonuç.\n4. Alınan yol: 25 + 9 = **34 m**.\n\n> Dikkat: 0–5 s arasında hız pozitif, ivme negatif olduğu için araba yavaşlar; 5–8 s arasında ikisi de negatif olduğu için hızlanır. İvme hiç değişmediği hâlde hareket yavaşlamadan hızlanmaya döner."
    },
    {
      "q": "Kırmızı ışıkta duran bir otomobil, yeşil ışık yanınca harekete geçiyor. Otomobilin ivme–zaman bilgisi tabloda verilmiştir.\n\n| Zaman aralığı | İvme |\n| --- | --- |\n| 0–4 s | +3 m/s² |\n| 4–10 s | 0 |\n| 10–12 s | −6 m/s² |\n\nOtomobilin hız–zaman grafiğini tarif et ve 0–12 s aralığındaki yer değiştirmesini bul.",
      "a": "a–t grafiğinin altındaki alan hız değişimini verir:\n\n1. 0–4 s: `Δv = 3 · 4 = 12 m/s` ⇒ hız 0'dan 12 m/s'ye doğrusal olarak artar.\n2. 4–10 s: `Δv = 0` ⇒ hız 12 m/s'de sabit kalır (v–t grafiğinde yatay doğru).\n3. 10–12 s: `Δv = −6 · 2 = −12 m/s` ⇒ hız 12 m/s'den 0'a doğrusal olarak azalır.\n\nYer değiştirme, bu v–t grafiğinin altındaki alandır:\n\n- 0–4 s: (12 · 4) / 2 = 24 m\n- 4–10 s: 12 · 6 = 72 m\n- 10–12 s: (12 · 2) / 2 = 12 m\n\nToplam: 24 + 72 + 12 = **108 m**."
    }
  ],
  "quiz": [
    {
      "q": "Dur-kalk trafiğinde ilerleyen bir otomobilin iki kırmızı ışık arasındaki hareketine ait hız–zaman grafiği şöyle tarif ediliyor:\n\n- 0–4 s: Hız 0'dan 20 m/s'ye doğrusal olarak artıyor.\n- 4–12 s: Hız 20 m/s'de sabit kalıyor.\n- 12–16 s: Hız 20 m/s'den 0'a doğrusal olarak azalıyor.\n\nBuna göre otomobilin 0–16 s aralığındaki ortalama hızının büyüklüğü kaç m/s'dir?",
      "choices": [
        "10",
        "12",
        "15",
        "18",
        "20"
      ],
      "answer": 2,
      "why": "Yer değiştirme grafiğin altındaki alandır: 0–4 s üçgen (20 · 4) / 2 = 40 m, 4–12 s dikdörtgen 20 · 8 = 160 m, 12–16 s üçgen (20 · 4) / 2 = 40 m; toplam 240 m. Ortalama hız = 240 / 16 = 15 m/s. 20 m/s yalnızca en büyük hızdır; 10 m/s ise sadece hızlanma ya da yavaşlama evresinin ortalama hızıdır, tüm hareketin değil."
    },
    {
      "q": "Düz ve yatay bir yolda aynı yönde sabit hızlarla giden K ve L araçlarının konumları tabloda verilmiştir.\n\n| t (s) | 0 | 2 | 4 | 6 |\n| --- | --- | --- | --- | --- |\n| K'nin konumu (m) | 0 | 30 | 60 | 90 |\n| L'nin konumu (m) | 40 | 60 | 80 | 100 |\n\nAraçlar hızlarını değiştirmezse K aracı L aracına hangi anda ve hangi konumda yetişir?",
      "choices": [
        "t = 8 s, x = 120 m",
        "t = 8 s, x = 100 m",
        "t = 6 s, x = 90 m",
        "t = 10 s, x = 150 m",
        "t = 4 s, x = 80 m"
      ],
      "answer": 0,
      "why": "Eşit sürelerde eşit yer değiştirme olduğundan iki araç da sabit hızlıdır: K'nin hızı 30 / 2 = 15 m/s, L'nin hızı 20 / 2 = 10 m/s. Modeller: x(K) = 15 · t ve x(L) = 40 + 10 · t. Yetişme anında konumlar eşittir: 15 · t = 40 + 10 · t ⇒ t = 8 s, x = 15 · 8 = 120 m. t = 6 s'de K hâlâ 10 m geridedir; t = 8 s'den sonra ise K, L'nin önüne geçer."
    },
    {
      "q": "Yatay ve doğrusal bir yolda hareket eden bir cismin hız–zaman grafiği şöyle tarif ediliyor:\n\n- 0–3 s: Hız 0'dan 6 m/s'ye doğrusal olarak artıyor.\n- 3–5 s: Hız 6 m/s'de sabit kalıyor.\n- 5–7 s: Hız 6 m/s'den 0'a doğrusal olarak azalıyor.\n\nBu harekete ait ivme–zaman grafiği aşağıdakilerden hangisinde doğru tarif edilmiştir? (İvmeler m/s² cinsindendir.)",
      "choices": [
        "0–3 s: +2; 3–5 s: 0; 5–7 s: +3",
        "0–3 s: +6; 3–5 s: 0; 5–7 s: −6",
        "0–3 s: +2; 3–5 s: +2; 5–7 s: −3",
        "0–3 s: +2; 3–5 s: 0; 5–7 s: −3",
        "0–3 s: +2; 3–5 s: 0; 5–7 s: −2"
      ],
      "answer": 3,
      "why": "Her doğrusal parçanın eğimi o aralıktaki ivmedir: 0–3 s için (6 − 0) / 3 = +2, 3–5 s için hız değişmediğinden 0, 5–7 s için (0 − 6) / 2 = −3. Hız sabitken ivme sıfırdır; ivmeyi hızın kendisi (6) sanmak ya da yavaşlamada işareti pozitif almak tipik hatalardır. Kontrol: a–t alanları toplamı 2 · 3 + 0 − 3 · 2 = 0 olur, yani cisim başladığı gibi durgun hâle gelir."
    },
    {
      "q": "Yatay ve doğrusal bir yolda hareket eden cisimlerle ilgili aşağıdaki ifadeler veriliyor:\n\nI. Negatif yönde ivmesi olan bir cisim her zaman yavaşlar.\n\nII. İvmenin yönü, hız değişiminin yönüyle aynıdır.\n\nIII. Hızın sıfır olduğu anda ivme de sıfırdır.\n\nBu ifadelerden hangileri her zaman doğrudur?",
      "choices": [
        "Yalnız I",
        "Yalnız II",
        "Yalnız III",
        "I ve II",
        "II ve III"
      ],
      "answer": 1,
      "why": "II doğrudur: a = Δv / Δt olduğundan ivme her zaman hız değişimi yönündedir. I yanlıştır: Hız da negatif yöndeyse hız ile ivme aynı yönlü olur ve cisim hızlanır. III yanlıştır: Sabit ivmeyle yavaşlayıp yön değiştiren bir cismin hızı dönüş anında sıfırdır ama ivmesi sıfır değildir."
    },
    {
      "q": "Bir banliyö treninin istasyondan kalkışından sonra hız göstergesinden okunan değerler tabloda verilmiştir.\n\n| t (s) | 0 | 10 | 20 | 30 | 40 |\n| --- | --- | --- | --- | --- | --- |\n| v (m/s) | 0 | 5 | 10 | 15 | 15 |\n\nTren 0–30 s aralığında sabit ivmeyle hızlanmış, 30–40 s aralığında sabit hızla gitmiştir. Buna göre trenin 0–30 s aralığındaki ivmesi ve 0–40 s aralığında aldığı yol aşağıdakilerden hangisinde doğru verilmiştir?",
      "choices": [
        "0,5 m/s² ve 225 m",
        "0,375 m/s² ve 300 m",
        "2 m/s² ve 375 m",
        "0,5 m/s² ve 600 m",
        "0,5 m/s² ve 375 m"
      ],
      "answer": 4,
      "why": "Hız her 10 s'de 5 m/s arttığından ivme sabittir: a = (15 − 0) / 30 = 0,5 m/s². Yol, v–t grafiğinin altındaki alandır: 0–30 s üçgen (15 · 30) / 2 = 225 m, 30–40 s dikdörtgen 15 · 10 = 150 m; toplam 375 m. 225 m yalnızca hızlanma evresidir; 600 m hızın baştan beri 15 m/s olduğunu varsaymaktır; 2 m/s² ise süreyi hız değişimine bölmekten (30 / 15) gelir."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Sabit Hızlı ve Sabit İvmeli Hareket",
      "subtitle": "Grafiklerden matematiksel modellere",
      "say": "Merhaba! Bu derste yatay bir yolda tek doğrultuda hareket eden cisimleri inceleyeceksin. Önce sabit hızlı hareketi, sonra ivme ile hız değişimi arasındaki ilişkiyi, en sonda da sabit ivmeli hareketin grafiklerini göreceksin. Amacın formülleri ezberlemek değil, onları grafiklerin eğiminden ve alanından kendin çıkarmak."
    },
    {
      "type": "bullets",
      "title": "Sabit hızlı hareket",
      "items": [
        "İvme sıfır, hız sabit",
        "x–t grafiği: eğik doğru, eğim = hız",
        "v–t grafiği: yatay doğru, alan = yer değiştirme",
        "x = x₀ + v · t"
      ],
      "say": "Hızın büyüklüğü ve yönü değişmiyorsa hareket sabit hızlıdır, ivme de sıfırdır. Konum zaman grafiği eğik bir doğrudur ve bu doğrunun eğimi sana hızı verir. Hız zaman grafiği ise zaman eksenine paralel bir doğrudur; altında kalan alan yer değiştirmeye eşittir. Son konum, ilk konuma hız ile sürenin çarpımı eklenerek bulunur."
    },
    {
      "type": "compare",
      "title": "Yer değiştirme mi, alınan yol mu?",
      "left": {
        "label": "Yer değiştirme",
        "items": [
          "Vektörel, işaretli",
          "Alanlar işaretleriyle toplanır",
          "Örnek: 12 − 6 = 6 m"
        ]
      },
      "right": {
        "label": "Alınan yol",
        "items": [
          "Skaler, negatif olmaz",
          "Alanların mutlak değerleri toplanır",
          "Örnek: 12 + 6 = 18 m"
        ]
      },
      "say": "Cisim yön değiştirdiğinde bu iki kavram birbirinden ayrılır. Hız zaman grafiğinde eksenin altında kalan alan, ters yöndeki hareketi gösterir. Yer değiştirmeyi bulurken bu alanı çıkarırsın, alınan yolu bulurken ise eklersin. Örneğin saniyede üç metre hızla dört saniye ileri, sonra iki saniye geri giden oyuncak araba altı metre yer değiştirir ama on sekiz metre yol alır."
    },
    {
      "type": "formula",
      "title": "İvme ve hız değişimi",
      "formula": "a = Δv / Δt",
      "note": "İvmenin yönü, hız değişiminin yönüdür (birim: m/s²)",
      "say": "İvme, hızdaki değişimin bu değişim için geçen süreye bölünmesiyle bulunur. Birimi metre bölü saniye karedir. En önemli nokta şu: İvmenin yönü hızın değil, hız değişiminin yönüdür. Hız ve ivme aynı yönlüyse cisim hızlanır, zıt yönlüyse yavaşlar; yani eksi işaretli ivme her zaman yavaşlama demek değildir."
    },
    {
      "type": "bullets",
      "title": "Sabit ivmeli hareketin üç grafiği",
      "items": [
        "x–t: parabol, eğim = anlık hız",
        "v–t: eğik doğru, eğim = ivme",
        "v–t altındaki alan = yer değiştirme",
        "a–t: yatay doğru, alan = Δv"
      ],
      "say": "İvme sabitse hız eşit sürelerde eşit miktarda değişir. Bu yüzden hız zaman grafiği eğik bir doğru, ivme zaman grafiği yatay bir doğru, konum zaman grafiği ise bir parabol olur. Hız zaman grafiğinin eğimi ivmeyi, altındaki alan yer değiştirmeyi verir. İvme zaman grafiğinin altındaki alan da hızın ne kadar değiştiğini söyler."
    },
    {
      "type": "steps",
      "title": "Grafikten modele",
      "items": [
        "Eğimden: v = v₀ + a · t",
        "Alanı dikdörtgen ve üçgene ayır",
        "Dikdörtgen: v₀ · t",
        "Üçgen: ½ · a · t²",
        "Toplam: Δx = v₀ · t + ½ · a · t²"
      ],
      "say": "Hız zaman doğrusu ilk hızdan başlar ve eğimi ivmedir; bu sana son hızın, ilk hıza ivme ile sürenin çarpımı eklenerek bulunduğunu söyler. Yer değiştirme için doğrunun altındaki yamuğu bir dikdörtgen ve bir üçgene ayır. Dikdörtgenin alanı ilk hız çarpı süre, üçgenin alanı ise ivme çarpı süre karenin yarısıdır. İkisini topladığında yer değiştirme modelini kendin bulmuş olursun."
    },
    {
      "type": "example",
      "title": "Otobüs iki durak arasında",
      "q": "Otobüs 0–10 s'de 0'dan 12 m/s'ye hızlanıyor, 30 s sabit gidiyor, 6 s'de duruyor. Duraklar arası uzaklık kaç metre?",
      "a": "Alanlar: 60 + 360 + 36 = 456 m",
      "say": "Otobüs duraktan kalkıp on saniyede hızını saniyede on iki metreye çıkarıyor, otuz saniye bu hızla gidiyor ve altı saniyede durarak bir sonraki durağa varıyor. Hız zaman grafiğinin altındaki alanları topla. Hızlanmadaki üçgen altmış metre, sabit hızlı bölümdeki dikdörtgen üç yüz altmış metre, frenlemedeki üçgen otuz altı metredir. Duraklar arası uzaklık dört yüz elli altı metre olur."
    },
    {
      "type": "summary",
      "title": "Özet",
      "items": [
        "Sabit hız: a = 0, x = x₀ + v · t",
        "x–t eğimi hız, v–t alanı yer değiştirme",
        "İvmenin yönü = hız değişiminin yönü",
        "v = v₀ + a · t",
        "Δx = v₀ · t + ½ · a · t²",
        "a–t alanı = hız değişimi"
      ],
      "say": "Özetleyelim: Sabit hızlı harekette ivme sıfırdır ve konum zamanla doğrusal değişir. İvmenin yönü hız değişiminin yönüdür; hızlanma mı yavaşlama mı olduğuna hız ile ivmenin yönlerini karşılaştırarak karar verirsin. Sabit ivmeli harekette eğim ve alan yorumu sana tüm modelleri verir. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "fiz-10-u2",
  "id": "fiz-is-guc-enerji",
  "title": "İş, Güç ve Enerji",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Fizik anlamında işi, gücü, kinetik ve potansiyel enerjiyi, enerjinin korunumu ve dönüşümlerini, verimi ve enerji kaynaklarını öğreneceksin.",
  "goals": [
    "Bir durumda fizik anlamında iş yapılıp yapılmadığını belirler ve işi hesaplar.",
    "Güç ve verim hesapları yapar.",
    "Kinetik ve potansiyel enerji arasındaki dönüşümleri enerjinin korunumuyla açıklar.",
    "Enerji kaynaklarını yenilenebilirlik ve çevresel etki açısından karşılaştırır."
  ],
  "outcomes": [
    {
      "code": "FİZ.10.2.1",
      "text": "Kuvvet-yer değiştirme grafiği kullanılarak iş ile ilgili tümevarımsal akıl yürütebilme"
    },
    {
      "code": "FİZ.10.2.2",
      "text": "İş, enerji ve güç kavramlarına ilişkin çıkarım yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Fizik anlamında iş",
      "body": "Bir kuvvet, uygulandığı cismi **kendi doğrultusunda** yer değiştiriyorsa iş yapar:\n\n`W = F · Δx`\n\nİşin birimi joule'dür (1 J = 1 N · m). Kuvvet–yol grafiğinin altındaki alan da işi verir.\n\nİş yapılmayan durumlar TYT'nin sevdiği yerdir:\n\n- Cisim yer değiştirmiyorsa (duvarı itmek, yükü havada sabit tutmak) iş sıfırdır.\n- Kuvvet hareket doğrultusuna dikse iş sıfırdır. Elinde çantayla yatay yolda yürüyen öğrencinin çantayı tutan kuvveti yukarı, hareket ise yatay olduğu için bu kuvvet iş yapmaz.\n- Sürtünme kuvveti harekete zıt olduğu için negatif iş yapar; cismin mekanik enerjisi azalır ve ısıya dönüşür."
    },
    {
      "h": "Güç",
      "body": "Güç, birim zamanda yapılan iş ya da aktarılan enerjidir:\n\n`P = W / t`\n\nBirimi watt'tır (1 W = 1 J/s); 1 kW = 1000 W. Aynı işi daha kısa sürede yapan makine daha güçlüdür. Bir cismi sabit hızla hareket ettiren kuvvet için `P = F · v` bağıntısı da kullanılabilir.\n\nÖrnek: 500 kg'lık yükü sabit hızla 20 m yükseğe 10 s'de çıkaran bir asansörün yaptığı iş `W = m · g · h = 500 · 10 · 20 = 100.000 J`, gücü ise 100.000 / 10 = 10.000 W = 10 kW'tır."
    },
    {
      "h": "Kinetik ve potansiyel enerji",
      "body": "Enerji, iş yapabilme yeteneğidir; birimi de joule'dür.\n\n- **Kinetik enerji** (hareket enerjisi): `Ek = ½ · m · v²`. Hız 2 katına çıkarsa kinetik enerji **4 katına** çıkar; hızlı giden araçların fren mesafesinin çok uzamasının nedeni budur.\n- **Çekim potansiyel enerjisi**: `Ep = m · g · h`. Yükseklik, seçilen bir referans seviyesine göre ölçülür.\n- **Esneklik potansiyel enerjisi**: Sıkıştırılmış ya da gerilmiş yayda depolanır: `Ep = ½ · k · x²` (k: yay sabiti, x: sıkışma ya da uzama miktarı).\n\nKinetik ve potansiyel enerjinin toplamına **mekanik enerji** denir."
    },
    {
      "h": "Enerjinin korunumu ve dönüşümleri",
      "body": "Enerji yoktan var edilemez, var olan enerji yok edilemez; yalnızca bir türden başka bir türe dönüşür. Sürtünmesiz ortamda mekanik enerji korunur:\n\n`m · g · h = ½ · m · v²` ⇒ `v = √(2 · g · h)`\n\nBu sonuç kütleden bağımsızdır: Hava direnci yoksa aynı yükseklikten bırakılan tüm cisimler yere aynı hızla çarpar.\n\nSürtünme varsa mekanik enerjinin bir kısmı ısı ve sese dönüşür; mekanik enerji azalır ama **toplam enerji yine korunur**. Hidroelektrik santralde suyun potansiyel enerjisi önce kinetik enerjiye, türbin ve jeneratörde de elektrik enerjisine dönüşür. Salıncak, lunapark treni ve zıplayan top da bu dönüşümlere örnektir."
    },
    {
      "h": "Verim ve enerji kaynakları",
      "body": "Hiçbir makine kendisine verilen enerjinin tamamını istenen işe çeviremez; bir kısmı ısı ve ses olarak çevreye yayılır:\n\n`Verim = (yararlı enerji / harcanan enerji) · 100`\n\nVerim her zaman %100'den küçüktür. LED lambalar, aynı ışığı akkor lambalardan çok daha az enerjiyle verdiği için daha verimlidir.\n\n| Yenilenebilir | Yenilenemez |\n| --- | --- |\n| Güneş, rüzgâr, hidroelektrik | Kömür, petrol, doğal gaz (fosil) |\n| Jeotermal, biyokütle, dalga ve gelgit | Nükleer (uranyum) |\n\nFosil yakıtlar yanınca karbondioksit açığa çıkarır ve küresel ısınmayı hızlandırır. Yenilenebilir kaynakların da sınırlılıkları vardır: Güneş ve rüzgâr kesintilidir, barajlar akarsu ekosistemini etkiler. Sorularda sürdürülebilirlik bağlamında bir şehrin enerji planı ya da bir tablo verilip karşılaştırma yapman istenebilir."
    }
  ],
  "keyPoints": [
    "W = F · Δx; kuvvet harekete dikse ya da yer değiştirme yoksa iş sıfırdır.",
    "P = W / t; birimi watt (J/s).",
    "Ek = ½ · m · v²; hız 2 katına çıkarsa kinetik enerji 4 katına çıkar.",
    "Ep = m · g · h; yayda Ep = ½ · k · x².",
    "Sürtünmesiz ortamda mekanik enerji korunur; v = √(2 · g · h) kütleden bağımsızdır.",
    "Sürtünmede mekanik enerji ısıya dönüşür; toplam enerji korunur.",
    "Verim = (yararlı / harcanan) · 100; her zaman %100'den küçüktür.",
    "Fosil yakıtlar ve nükleer enerji yenilenemez; güneş, rüzgâr, su, jeotermal ve biyokütle yenilenebilirdir."
  ],
  "pitfalls": [
    "Yükü sabit tutan ya da yatay taşıyan kişinin, yükü tutan kuvvetle iş yaptığını sanmak.",
    "Hız 2 katına çıkınca kinetik enerjinin de 2 katına çıktığını düşünmek.",
    "Hava direnci yokken ağır cisimlerin yere daha hızlı çarptığını sanmak.",
    "Sürtünmeli ortamda enerjinin yok olduğunu söylemek; enerji ısıya dönüşür.",
    "Nükleer enerjiyi yenilenebilir saymak."
  ],
  "examples": [
    {
      "q": "Kütlesi 2 kg olan bir cisim, 5 m yükseklikteki bir rampanın tepesinden serbest bırakılıyor. a) Rampa sürtünmesiz ise cisim rampanın dibine kaç m/s hızla ulaşır? b) Rampa sürtünmeli olsaydı ve cisim dibe 8 m/s hızla ulaşsaydı, kaç J enerji ısıya dönüşürdü? (g = 10 m/s²)",
      "a": "a) Tepedeki potansiyel enerji: `Ep = 2 · 10 · 5 = 100 J`. Sürtünme yoksa tamamı kinetik enerjiye dönüşür:\n\n`½ · 2 · v² = 100` ⇒ `v² = 100` ⇒ `v = 10 m/s`\n\nb) Dipteki kinetik enerji: `Ek = ½ · 2 · 8² = 64 J`.\n\nIsıya dönüşen enerji: 100 − 64 = **36 J**. Toplam enerji korunmuştur; yalnızca bir kısmı mekanik enerji olmaktan çıkmıştır."
    },
    {
      "q": "Gücü 1500 W olan bir su ısıtıcısı 2 dakika çalışıyor ve suya 144.000 J ısı aktarıyor. Isıtıcının verimi yüzde kaçtır?",
      "a": "Harcanan elektrik enerjisi: `E = P · t = 1500 · 120 = 180.000 J`.\n\nVerim: `(144.000 / 180.000) · 100 = 80`.\n\nIsıtıcının verimi **%80**'dir; kalan 36.000 J çevreye ve kaba yayılmıştır."
    }
  ],
  "quiz": [
    {
      "q": "Kütlesi 2 kg olan bir top 20 m yükseklikten serbest bırakılıyor. Hava direnci önemsiz olduğuna göre top yere çarpmadan hemen önce kaç m/s hıza sahip olur? (g = 10 m/s²)",
      "choices": [
        "10",
        "40",
        "400",
        "200",
        "20"
      ],
      "answer": 4,
      "why": "Mekanik enerji korunur: m · g · h = ½ · m · v² ⇒ v = √(2 · 10 · 20) = √400 = 20 m/s. Sonuç kütleden bağımsızdır; 2 kg bilgisi çeldiricidir."
    },
    {
      "q": "Bir sürücü otomobilinin hızını 50 km/h'ten 100 km/h'e çıkarıyor. Otomobilin kinetik enerjisi kaç katına çıkar?",
      "choices": [
        "2",
        "√2",
        "4",
        "8",
        "16"
      ],
      "answer": 2,
      "why": "Ek = ½ · m · v²; hız 2 katına çıktığında kinetik enerji 2² = 4 katına çıkar. Yüksek hızlarda fren mesafesinin hızla uzamasının nedeni budur."
    },
    {
      "q": "Bir şantiyede vinç, 400 kg kütleli bir yükü sabit hızla 15 m yükseğe 20 saniyede çıkarıyor. Vincin yüke aktardığı ortalama güç kaç W'tır? (g = 10 m/s²)",
      "choices": [
        "300",
        "1200",
        "6000",
        "3000",
        "60.000"
      ],
      "answer": 3,
      "why": "W = m · g · h = 400 · 10 · 15 = 60.000 J. P = W / t = 60.000 / 20 = 3000 W. 60.000 değeri işin kendisidir, güç değildir."
    },
    {
      "q": "Aşağıdaki durumların hangisinde belirtilen kuvvet fizik anlamında iş yapmaz?",
      "choices": [
        "Bir kutuyu yerden masaya kaldıran kişinin uyguladığı kuvvet",
        "Çantasını elinde tutarak yatay koridorda sabit hızla yürüyen öğrencinin çantaya uyguladığı kuvvet",
        "Yatay yolda bir arabayı iterek hareket ettiren kişinin uyguladığı kuvvet",
        "Bir yayı elle sıkıştıran kişinin uyguladığı kuvvet",
        "Yolcuları yukarı taşıyan asansörün kabine uyguladığı kuvvet"
      ],
      "answer": 1,
      "why": "Öğrencinin çantaya uyguladığı kuvvet yukarı yönlüdür, çantanın yer değiştirmesi ise yataydır. Kuvvet hareket doğrultusuna dik olduğu için iş sıfırdır. Diğer durumlarda kuvvet doğrultusunda yer değiştirme vardır."
    },
    {
      "q": "Bir elektrik motoruna 2000 J elektrik enerjisi verildiğinde motor 1200 J'lük iş yapıyor; kalan enerji ısı ve ses olarak çevreye yayılıyor. Motorun verimi yüzde kaçtır?",
      "choices": [
        "60",
        "40",
        "80",
        "120",
        "75"
      ],
      "answer": 0,
      "why": "Verim = (1200 / 2000) · 100 = %60. %40 ise ısı ve ses olarak çevreye yayılan enerjinin oranıdır."
    },
    {
      "q": "Bir belediye, karbon salımını azaltmak için elektrik üretimini yenilenebilir enerji kaynaklarına kaydırmayı planlıyor. Aşağıdaki santral türlerinden hangisi bu plana uygun değildir?",
      "choices": [
        "Jeotermal santral",
        "Rüzgâr santrali",
        "Doğal gaz çevrim santrali",
        "Güneş enerjisi santrali",
        "Hidroelektrik santral"
      ],
      "answer": 2,
      "why": "Doğal gaz bir fosil yakıttır; yenilenemez ve yakıldığında karbondioksit salar. Diğer santraller yenilenebilir kaynak kullanır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "İş, Güç ve Enerji",
      "subtitle": "Enerji kaybolmaz, dönüşür",
      "say": "Merhaba! Bu derste fizikteki işin günlük dildeki işten ne kadar farklı olduğunu göreceğiz. Ardından güç, kinetik ve potansiyel enerji, enerjinin korunumu ve verim konularını, son olarak da enerji kaynaklarını konuşacağız."
    },
    {
      "type": "formula",
      "title": "Fizik anlamında iş",
      "formula": "W = F · Δx",
      "note": "Kuvvet harekete dikse iş sıfır",
      "say": "İş, kuvvet ile kuvvet doğrultusundaki yer değiştirmenin çarpımıdır. Duvarı ne kadar itersen it, duvar kımıldamıyorsa iş yapmazsın. Çantanı tutarak yatay yolda yürüdüğünde de çantayı tutan kuvvet iş yapmaz, çünkü kuvvet harekete diktir."
    },
    {
      "type": "compare",
      "title": "Enerji türleri",
      "left": {
        "label": "Kinetik",
        "items": [
          "Ek = ½ · m · v²",
          "Hız 2 kat → enerji 4 kat"
        ]
      },
      "right": {
        "label": "Potansiyel",
        "items": [
          "Ep = m · g · h",
          "Yay: ½ · k · x²"
        ]
      },
      "say": "Hareket eden her cismin kinetik enerjisi vardır ve bu enerji hızın karesiyle artar. Hızını iki katına çıkarırsan enerjin dört katına çıkar. Yüksekteki cisimlerin çekim potansiyel enerjisi, sıkıştırılmış yayların ise esneklik potansiyel enerjisi vardır."
    },
    {
      "type": "formula",
      "title": "Enerjinin korunumu",
      "formula": "m · g · h = ½ · m · v²",
      "note": "v = √(2 · g · h), kütleden bağımsız",
      "say": "Sürtünme yoksa mekanik enerji korunur. Yüksekten bırakılan cismin potansiyel enerjisi kinetik enerjiye dönüşür. Hızı bulurken kütleler sadeleşir, bu yüzden hava direnci yoksa ağır ve hafif cisimler yere aynı hızla çarpar."
    },
    {
      "type": "example",
      "title": "Sürtünmeli rampa",
      "q": "2 kg cisim 5 m'den kayıyor, dibe 8 m/s ile ulaşıyor. Isıya dönüşen enerji?",
      "a": "Ep = 100 J, Ek = 64 J → ısı = 36 J",
      "say": "Tepede yüz joule potansiyel enerji var. Dipte cismin kinetik enerjisi altmış dört joule. Aradaki otuz altı joule kaybolmadı, sürtünme yüzünden ısıya dönüştü. Toplam enerji her zaman korunur."
    },
    {
      "type": "compare",
      "title": "Enerji kaynakları",
      "left": {
        "label": "Yenilenebilir",
        "items": [
          "Güneş, rüzgâr",
          "Hidroelektrik, jeotermal",
          "Biyokütle, dalga"
        ]
      },
      "right": {
        "label": "Yenilenemez",
        "items": [
          "Kömür, petrol",
          "Doğal gaz",
          "Nükleer (uranyum)"
        ]
      },
      "say": "Güneş, rüzgâr, akarsu ve yer altındaki sıcak su gibi kaynaklar kendini yenileyebilir. Kömür, petrol, doğal gaz ve nükleer yakıtlar ise sınırlıdır. Fosil yakıtlar karbondioksit salarak küresel ısınmaya katkıda bulunur."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "W = F · Δx, P = W / t",
        "Ek hızın karesiyle artar",
        "Enerji korunur, dönüşür",
        "Verim her zaman %100'den az"
      ],
      "say": "Özetleyelim: İş için kuvvet doğrultusunda yer değiştirme gerekir. Güç, işin ne kadar hızlı yapıldığını gösterir. Enerji yok olmaz, dönüşür. Hiçbir makinenin verimi yüzde yüz olamaz. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  "unit": "fiz-10-u2",
  "id": "fiz-mekanik-enerji",
  "title": "Enerji Biçimleri, Mekanik Enerji ve Enerji Kaynakları",
  "minutes": 48,
  "level": 2,
  "freq": 3,
  "summary": "Enerjinin yedi biçimini karşılaştırmayı, mekanik enerjiyi kinetik ve potansiyel enerji bileşenleriyle çözümlemeyi, yenilenebilen ve yenilenemeyen enerji kaynaklarını avantaj ve dezavantajlarıyla değerlendirmeyi öğreneceksin.",
  "goals": [
    "Enerji biçimlerinin özelliklerini belirler, benzerlik ve farklılıklarını karşılaştırır.",
    "Günlük hayattaki enerji dönüşüm zincirlerini yorumlar.",
    "Mekanik enerjinin bileşenlerini belirler ve aralarındaki matematiksel ilişkiyi kullanarak hesap yapar.",
    "Sürtünmesiz ve sürtünmeli ortamlarda mekanik enerjinin değişimini çözümler.",
    "Yenilenebilen ve yenilenemeyen enerji kaynaklarını avantaj ve dezavantajlarıyla karşılaştırır."
  ],
  "outcomes": [
    {
      "code": "FİZ.10.2.3",
      "text": "Enerji biçimlerini karşılaştırabilme"
    },
    {
      "code": "FİZ.10.2.4",
      "text": "Mekanik enerjiyi çözümleyebilme"
    },
    {
      "code": "FİZ.10.2.5",
      "text": "Yenilenebilen ve yenilenemeyen enerji kaynaklarını karşılaştırabilme"
    }
  ],
  "sections": [
    {
      "h": "Enerji ve enerji biçimleri",
      "body": "Enerji, iş yapabilme yeteneğidir; birimi **joule**'dür (J). Yedi enerji biçimini karşılaştıralım:\n\n| Biçim | Özelliği | Örnek |\n| --- | --- | --- |\n| Mekanik | Hareket ve konumla ilgilidir | Akan su, gerili yay |\n| Kimyasal | Kimyasal bağlarda depolanır | Besin, yakıt, pil |\n| Nükleer | Atom çekirdeğinde depolanır | Güneş, nükleer santral |\n| Isı | Sıcaklık farkıyla aktarılır | Ocaktaki tencere |\n| Işık | Boşlukta da yayılır | Güneş ışığı, lamba |\n| Ses | Maddesel ortam gerektirir | Konuşma, müzik |\n| Elektrik | Yüklerin hareketiyle taşınır | Şebeke, pil devresi |\n\n**Benzerlikler:** Hepsi joule ile ölçülür, birbirine dönüşebilir ve dönüşümde toplam enerji korunur.\n\n**Farklılıklar:** Kimyasal, nükleer ve potansiyel enerji depolanabilir; ısı, ışık ve ses genellikle aktarılırken fark edilir. Işık boşlukta yayılır, ses yayılamaz."
    },
    {
      "h": "Enerji dönüşüm zincirleri",
      "body": "Enerji çoğu zaman birkaç basamakta dönüşür:\n\n- **Hidroelektrik santral:** Barajdaki suyun potansiyel enerjisi → kinetik enerji → türbin ve jeneratörde elektrik enerjisi.\n- **Pil ile çalışan el feneri:** Kimyasal enerji → elektrik enerjisi → ışık ve ısı.\n- **Koşan insan:** Besinlerdeki kimyasal enerji → mekanik enerji ve vücut ısısı.\n- **Güneş paneli:** Işık enerjisi → elektrik enerjisi.\n\n> Dikkat: Her dönüşümde enerjinin bir kısmı istenmeyen biçime, çoğunlukla ısıya geçer; enerji yok olmaz."
    },
    {
      "h": "Mekanik enerjinin bileşenleri",
      "body": "**Mekanik enerji**, kinetik ve potansiyel enerjinin toplamıdır.\n\n- **Kinetik enerji** (hareket enerjisi): `Ek = ½ · m · v²`. Kütle 2 katına çıkarsa Ek 2 katına, hız 2 katına çıkarsa Ek **4 katına** çıkar.\n- **Yer çekimi potansiyel enerjisi** (konum enerjisi): `Ep = m · g · h` (g ≈ 10 m/s²). Yükseklik h, seçilen referans seviyesine göre ölçülür.\n- **Esneklik potansiyel enerjisi:** Gerilmiş ya da sıkıştırılmış yayda, lastikte depolanır.\n\nÖrneğin 2 kg'lık top 3 m/s hızla gidiyorsa `Ek = ½ · 2 · 3² = 9 J` olur."
    },
    {
      "h": "Mekanik enerjinin korunumu",
      "body": "Sürtünme ve hava direnci yoksa **mekanik enerji korunur**: `Ek + Ep = sabit`. Cisim alçaldıkça Ep azalır, Ek aynı miktarda artar.\n\n50 kg'lık kaykaycı, sürtünmesiz pistte 1,8 m yükseklikteki K noktasından durgun hâlde harekete başlıyor (g = 10 m/s²):\n\n| Nokta | h (m) | Ep (J) | Ek (J) |\n| --- | --- | --- | --- |\n| K | 1,8 | 900 | 0 |\n| L | 1 | 500 | 400 |\n| M | 0 | 0 | 900 |\n\nSalıncakta da en yüksek noktada Ep, en alt noktada Ek en büyüktür. Aynı yükseklikten bırakılan farklı kütleli toplar yere aynı hızla çarpar; yükseklik 4 katına çıkarsa çarpma hızı 2 katına çıkar.\n\nSürtünme varsa mekanik enerjinin bir kısmı ısıya dönüşür; mekanik enerji azalır ama **toplam enerji korunur**. İtilmeyen salıncağın giderek alçalması bundandır."
    },
    {
      "h": "Yenilenebilen ve yenilenemeyen kaynaklar",
      "body": "**Yenilenebilen** kaynaklar doğada kısa sürede kendini yeniler; **yenilenemeyen** kaynaklar ise kullandıkça tükenir.\n\n| Kaynak | Avantaj | Dezavantaj |\n| --- | --- | --- |\n| Güneş, rüzgâr, dalga | Tükenmez, çalışırken sera gazı salmaz | Hava koşullarına bağlı, kesintili |\n| Hidroelektrik | Su depolanıp üretim ayarlanabilir | Kuraklıktan etkilenir, ekosistemi değiştirir |\n| Jeotermal | Gece gündüz sürekli üretim | Yalnızca uygun bölgelerde kurulabilir |\n| Biyokütle | Atıkları değerlendirir | Yakılınca havayı kirletebilir |\n| Kömür, petrol, doğal gaz | Sürekli üretim, kolay depolama | Tükenir, CO₂ salar, küresel ısınmayı artırır |\n| Nükleer | Az yakıtla çok enerji, çalışırken CO₂ salmaz | Radyoaktif atık, kaza riski |\n\n**Sürdürülebilirlik**, bugünkü ihtiyacı gelecek kuşakların hakkını tüketmeden karşılamaktır. Türkiye'de Ege ve Marmara kıyılarındaki rüzgâr santralleri, Aydın ve Denizli'deki jeotermal santraller ve Konya Karapınar'daki güneş enerjisi santrali yenilenebilen enerji yatırımlarına örnektir."
    },
    {
      "h": "Bilinçli enerji tüketimi",
      "body": "Aynı ışığı veren ampuller arasında **akkor** ampul enerjinin çoğunu ısıya çevirir. **Kompakt floresan (CFL)** daha az enerji harcar ama cıva içerdiği için ayrı toplanmalıdır. **LED** aynı ışığı en az enerjiyle verir ve en uzun ömürlüdür.\n\n> Verim notu: `Verim = (yararlı enerji / harcanan enerji) · 100`. Ampulde yararlı enerji ışıktır; verim her zaman %100'den küçüktür.\n\nElektrikli eşya alırken **enerji etiketine** bak: Koyu yeşil sınıf en verimli, kırmızı sınıf en az verimli cihazı gösterir.\n\n**Vampir cihazlar**, kapalı görünse de bekleme modunda elektrik çeken televizyon, modem, şarj aleti gibi cihazlardır. Kullanmadığında fişlerini çekmek hem bütçeni hem millî serveti korur."
    }
  ],
  "keyPoints": [
    "Enerji iş yapabilme yeteneğidir; bütün enerji biçimlerinin birimi joule'dür (J).",
    "Yedi enerji biçimi: mekanik, kimyasal, nükleer, ısı, ışık, ses, elektrik. Hepsi birbirine dönüşebilir.",
    "Ses yayılmak için maddesel ortam ister; ışık boşlukta da yayılır.",
    "Mekanik enerji = kinetik enerji + potansiyel enerji.",
    "Ek = ½ · m · v²: Hız 2 katına çıkarsa kinetik enerji 4 katına çıkar.",
    "Ep = m · g · h: Yükseklik seçilen referans seviyesine göre ölçülür.",
    "Sürtünmesiz ortamda Ek + Ep = sabit; serbest bırakılan cismin çarpma hızı v = √(2 · g · h) kütleye bağlı değildir.",
    "Sürtünme varsa mekanik enerjinin bir kısmı ısıya dönüşür; mekanik enerji azalır, toplam enerji korunur.",
    "Yenilenebilen: güneş, rüzgâr, hidroelektrik, jeotermal, biyokütle, dalga. Yenilenemeyen: kömür, petrol, doğal gaz, nükleer.",
    "Verim = (yararlı enerji / harcanan enerji) · 100; her zaman %100'den küçüktür."
  ],
  "pitfalls": [
    "Hız 2 katına çıkınca kinetik enerjinin de 2 katına çıktığını sanmak: Ek hızın karesiyle değişir, 4 katına çıkar.",
    "Sürtünmeli ortamda 'enerji kayboldu' demek: Mekanik enerji azalır ama toplam enerji korunur; eksilen kısım ısıya dönüşür.",
    "Ağır cismin yere daha hızlı çarpacağını düşünmek: Hava direnci yoksa çarpma hızı kütleye bağlı değildir.",
    "Nükleer enerjiyi çalışırken CO₂ salmadığı için yenilenebilen saymak: Uranyum rezervi sınırlıdır; nükleer enerji yenilenemeyen kaynaktır.",
    "Yenilenebilen kaynakların hiç dezavantajı olmadığını düşünmek: Güneş ve rüzgâr kesintilidir, barajlar ekosistemi değiştirir, biyokütle yakılınca havayı kirletebilir.",
    "Potansiyel enerjiyi referans seviyesine dikkat etmeden hesaplamak: Referans değişirse Ep değeri de değişir."
  ],
  "examples": [
    {
      "q": "Kütlesi 2 kg olan bir top, yerden 20 m yükseklikteki bir balkondan serbest bırakılıyor. Hava direnci önemsiz ve g = 10 m/s² olduğuna göre:\n\na) Top yerden 15 m yükseklikteyken kinetik enerjisi kaç J olur?\n\nb) Top yere kaç m/s hızla çarpar?",
      "a": "1. Başlangıçta top durgun olduğu için mekanik enerjinin tamamı potansiyel enerjidir: `Ep = m · g · h = 2 · 10 · 20 = 400 J`.\n\n2. Hava direnci olmadığından mekanik enerji korunur: Her noktada `Ek + Ep = 400 J`.\n\n3. a) 15 m yükseklikte `Ep = 2 · 10 · 15 = 300 J` ⇒ `Ek = 400 − 300 = 100 J`.\n\n4. b) Yerde `Ep = 0` ⇒ `Ek = 400 J`. Buradan `½ · 2 · v² = 400` ⇒ `v² = 400` ⇒ `v = 20 m/s`.\n\n> Kontrol: `v = √(2 · g · h) = √(2 · 10 · 20) = √400 = 20 m/s`. Kütle sonucu etkilemez."
    },
    {
      "q": "Kahvaltısını yapan Elif, dinamolu farı olan bisikletiyle okula gidiyor; pedal çevirdikçe dinamo farı yakıyor. Elif'in yediği besinlerdeki enerjiden farın ışığına kadar gerçekleşen enerji dönüşümlerini sırayla yaz. Besinlerdeki enerjinin asıl kaynağı nedir?",
      "a": "1. Besinlerdeki enerji **kimyasal enerjidir**; Elif'in kaslarında kullanılır.\n\n2. Kaslar pedalı ve tekerleği döndürür: Kimyasal enerji **mekanik (kinetik) enerjiye** dönüşür. Bu sırada vücutta ısı da açığa çıkar.\n\n3. Dinamo, tekerlekle birlikte dönerek mekanik enerjiyi **elektrik enerjisine** çevirir.\n\n4. Far, elektrik enerjisini **ışık enerjisine** (ve bir miktar ısıya) dönüştürür.\n\nZincir: `kimyasal → kinetik → elektrik → ışık`\n\n5. Besinlerdeki enerjinin asıl kaynağı Güneş'tir: Güneş'teki **nükleer** tepkimelerle açığa çıkan enerji ışık olarak Dünya'ya ulaşır, bitkiler de fotosentezle bu enerjiyi kimyasal enerji olarak depolar."
    },
    {
      "q": "X aracının kütlesi m, hızı 2v; Y aracının kütlesi 2m, hızı v'dir. X'in kinetik enerjisi Y'nin kinetik enerjisinin kaç katıdır?",
      "a": "1. X için: `Ek = ½ · m · (2v)² = ½ · m · 4v² = 2 · m · v²`.\n\n2. Y için: `Ek = ½ · 2m · v² = m · v²`.\n\n3. Oran: `(2 · m · v²) / (m · v²) = 2`.\n\nX'in kinetik enerjisi Y'ninkinin **2 katıdır**. Kinetik enerji hızın karesiyle değiştiği için hızı 2 katına çıkarmak, kütleyi 2 katına çıkarmaktan daha büyük etki yapar."
    }
  ],
  "quiz": [
    {
      "q": "Bir hidroelektrik santralde barajda biriken su, borulardan aşağı akarak türbini döndürüyor. Üretilen elektrik, şehirdeki bir evde LED lambayı yakıyor. Barajdaki sudan lambanın ışığına kadar gerçekleşen enerji dönüşümlerinin doğru sırası aşağıdakilerden hangisidir?",
      "choices": [
        "Kinetik → potansiyel → elektrik → ışık",
        "Potansiyel → elektrik → kinetik → ışık",
        "Potansiyel → kinetik → elektrik → ışık",
        "Kimyasal → kinetik → elektrik → ışık",
        "Potansiyel → ısı → elektrik → ışık"
      ],
      "answer": 2,
      "why": "Barajda yüksekte bekleyen su potansiyel enerjiye sahiptir; aşağı akarken bu enerji kinetik enerjiye dönüşür. Türbin ve jeneratörde kinetik enerji elektrik enerjisine, lambada da elektrik enerjisi ışık enerjisine dönüşür. Kimyasal enerji pilde ve yakıtlarda bulunur; bu zincirde yer almaz."
    },
    {
      "q": "Sürtünmesiz bir kaykay pistinde, kaykayıyla birlikte kütlesi 40 kg olan bir öğrenci yerden 2 m yükseklikteki K noktasından durgun hâlde harekete başlıyor. Öğrencinin pistteki bazı noktalardaki enerjileri tabloda verilmiştir (g = 10 m/s²).\n\n| Nokta | Potansiyel enerji (J) | Kinetik enerji (J) |\n| --- | --- | --- |\n| K | 800 | 0 |\n| L | ? | 480 |\n| M | 0 | ? |\n\nBuna göre L noktasının yerden yüksekliği kaç metredir?",
      "choices": [
        "0,4",
        "0,8",
        "1,2",
        "1,6",
        "2"
      ],
      "answer": 1,
      "why": "Sürtünme olmadığı için mekanik enerji her noktada 800 J'dür. L noktasında `Ep = 800 − 480 = 320 J` olur. `Ep = m · g · h` ⇒ `320 = 40 · 10 · h` ⇒ `h = 0,8 m`. 1,2 m, kinetik enerjiyi potansiyel enerji sanıp 480 / 400 işlemini yapanların düştüğü çeldiricidir."
    },
    {
      "q": "Bir mağazada, aynı miktarda ışık veren üç ampulün etiket bilgileri aşağıdaki gibidir:\n\n| Ampul | Güç (W) | Ortalama ömür (saat) |\n| --- | --- | --- |\n| Akkor | 60 | 1.000 |\n| Kompakt floresan (CFL) | 14 | 8.000 |\n| LED | 9 | 15.000 |\n\nTablodaki verilere göre aşağıdaki yargılardan hangisi doğrudur?",
      "choices": [
        "Aynı ışığı en az enerjiyle veren ampul CFL'dir.",
        "Aynı sürede çalışan akkor ve LED ampul eşit miktarda enerji harcar.",
        "Ampulün gücü azaldıkça ortalama ömrü kısalır.",
        "Bir LED ampulün ortalama ömrü boyunca aynı aydınlatmayı akkor ampulle sağlamak için ortalama 15 akkor ampul gerekir.",
        "CFL ampul, kendisine verilen elektrik enerjisinin tamamını ışığa dönüştürür."
      ],
      "answer": 3,
      "why": "LED'in ortalama ömrü 15.000 saat, akkor ampulünki 1.000 saattir: 15.000 / 1.000 = 15 akkor ampul gerekir. Aynı ışığı en düşük güçle, yani aynı sürede en az enerjiyle veren LED'dir; akkor ve LED aynı sürede eşit enerji harcamaz. Tabloda güç azaldıkça ömür uzamaktadır. Hiçbir ampulün verimi %100 olamaz."
    },
    {
      "q": "Bir belediye meclisinde, ilçenin elektrik ihtiyacı için rüzgâr santrali ile kömürle çalışan termik santral karşılaştırılıyor. Meclis üyeleri şu görüşleri dile getiriyor:\n\nI. Rüzgâr santrali çalışırken sera gazı salmaz ama rüzgâr her zaman esmediği için üretimi kesintili olabilir.\n\nII. Termik santral hava koşullarından bağımsız sürekli üretim yapabilir ama karbondioksit salarak küresel ısınmaya katkıda bulunur.\n\nIII. Kömür yenilenebilen bir kaynak olduğu için termik santralin yakıtı hiçbir zaman tükenmez.\n\nBu görüşlerden hangileri doğrudur?",
      "choices": [
        "I ve II",
        "Yalnız I",
        "Yalnız III",
        "II ve III",
        "I, II ve III"
      ],
      "answer": 0,
      "why": "I ve II, iki kaynağın avantaj ve dezavantajlarını doğru belirtir. III yanlıştır: Kömür milyonlarca yılda oluşan bir fosil yakıttır; yenilenemez ve kullandıkça tükenir."
    },
    {
      "q": "Enerji biçimleriyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
      "choices": [
        "Kimyasal enerji, atomlar arasındaki bağlarda depolanır.",
        "Nükleer enerji, atom çekirdeğindeki değişimlerle açığa çıkar.",
        "Işık enerjisi boşlukta da yayılabilir.",
        "Bütün enerji biçimleri joule birimiyle ölçülür.",
        "Ses enerjisi, ışık gibi boşlukta da yayılabilir."
      ],
      "answer": 4,
      "why": "Ses, titreşimin tanecikten taneciğe aktarılmasıyla yayılır; bu yüzden maddesel ortam ister ve boşlukta yayılamaz. Uzaydaki astronotların telsizle haberleşmesi bu nedenledir. Diğer ifadelerin hepsi doğrudur."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Enerji Biçimleri, Mekanik Enerji ve Enerji Kaynakları",
      "subtitle": "Fizik 10. sınıf · Enerji",
      "say": "Merhaba! Bugün enerjinin farklı biçimlerini tanıyacak, kinetik ve potansiyel enerjiden oluşan mekanik enerjinin nasıl korunduğunu göreceksin. Son olarak yenilenebilen ve yenilenemeyen enerji kaynaklarını karşılaştırıp evde nasıl tasarruf edebileceğini konuşacağız."
    },
    {
      "type": "bullets",
      "title": "Yedi enerji biçimi",
      "items": [
        "Mekanik: hareket ve konum",
        "Kimyasal ve nükleer: depolanmış enerji",
        "Isı: sıcaklık farkıyla aktarılır",
        "Işık boşlukta yayılır, ses yayılmaz",
        "Elektrik: yüklerin hareketi",
        "Hepsi joule ile ölçülür, birbirine dönüşür"
      ],
      "say": "Programda yedi enerji biçimi var: mekanik, kimyasal, nükleer, ısı, ışık, ses ve elektrik. Hepsinin birimi joule'dür ve hepsi birbirine dönüşebilir. Önemli bir fark şu: Işık boşlukta yayılabilir ama ses yayılmak için hava, su ya da katı gibi maddesel bir ortama ihtiyaç duyar. Bu yüzden uzayda ses duyulmaz."
    },
    {
      "type": "steps",
      "title": "Barajdan lambaya enerji zinciri",
      "items": [
        "Barajdaki su: potansiyel enerji",
        "Akan su: kinetik enerji",
        "Türbin ve jeneratör: elektrik enerjisi",
        "Lamba: ışık ve bir miktar ısı"
      ],
      "say": "Enerji çoğu zaman bir zincir hâlinde dönüşür. Barajda yüksekte bekleyen suyun potansiyel enerjisi, su aşağı akarken kinetik enerjiye dönüşür. Türbin ve jeneratör bu hareketi elektrik enerjisine çevirir, evdeki lamba da onu ışığa dönüştürür. Pilde ise kimyasal enerji elektrik enerjisine dönüşür."
    },
    {
      "type": "formula",
      "title": "Mekanik enerjinin bileşenleri",
      "formula": "Mekanik enerji = Ek + Ep = ½ · m · v² + m · g · h",
      "note": "Hız 2 katına çıkarsa Ek 4 katına çıkar; h referans seviyesine göre ölçülür.",
      "say": "Mekanik enerji, kinetik ve potansiyel enerjinin toplamıdır. Kinetik enerjiyi bulmak için kütle ile hızın karesini çarpıp ikiye bölersin; hız iki katına çıkarsa kinetik enerji dört katına çıkar. Potansiyel enerji ise kütle, yer çekimi ivmesi ve yüksekliğin çarpımıdır. Gerilmiş bir yayda ya da lastikte de esneklik potansiyel enerjisi depolanır."
    },
    {
      "type": "example",
      "title": "Kaykay pistinde korunum",
      "q": "50 kg'lık kaykaycı, sürtünmesiz pistte 1,8 m yükseklikten durgun hâlde başlıyor. 1 m yükseklikte kinetik enerjisi kaç J olur? (g = 10 m/s²)",
      "a": "Toplam enerji: 50 · 10 · 1,8 = 900 J. 1 m'de Ep = 50 · 10 · 1 = 500 J. Ek = 900 − 500 = 400 J.",
      "say": "Sürtünme yoksa mekanik enerji korunur, yani kinetik ve potansiyel enerjinin toplamı her noktada aynıdır. Kaykaycının başlangıçtaki enerjisi dokuz yüz joule. Bir metre yükseklikte potansiyel enerjisi beş yüz joule olduğuna göre kalan dört yüz joule kinetik enerjidir. Pistin en altında ise enerjinin tamamı kinetik olur."
    },
    {
      "type": "compare",
      "title": "Enerji kaynakları",
      "left": {
        "label": "Yenilenebilen",
        "items": [
          "Güneş, rüzgâr, dalga, hidroelektrik",
          "Jeotermal, biyokütle",
          "Tükenmez, çoğu çevreyi az kirletir",
          "Hava koşuluna ve bölgeye bağlı"
        ]
      },
      "right": {
        "label": "Yenilenemeyen",
        "items": [
          "Kömür, petrol, doğal gaz",
          "Nükleer (uranyum)",
          "Sürekli üretim, kolay depolama",
          "Tükenir; fosil yakıtlar CO₂ salar"
        ]
      },
      "say": "Güneş, rüzgâr, hidroelektrik, jeotermal, biyokütle ve dalga enerjisi yenilenebilen kaynaklardır. Tükenmezler ve çoğu çevreyi daha az kirletir ama hava koşullarına ya da bölgeye bağlı olabilirler. Kömür, petrol, doğal gaz ve nükleer yakıt ise kullandıkça tükenir; fosil yakıtlar karbondioksit salarak küresel ısınmayı artırır."
    },
    {
      "type": "bullets",
      "title": "Bilinçli tüketim",
      "items": [
        "Akkor ampul: enerjinin çoğu ısıya gider",
        "LED: aynı ışık, en az enerji, en uzun ömür",
        "Enerji etiketi: koyu yeşil en verimli",
        "Vampir cihazların fişini çek",
        "Verim = yararlı enerji / harcanan enerji"
      ],
      "say": "Evde tasarruf da enerji konusunun parçası. Akkor ampul enerjinin çoğunu ısıya çevirir; ışık yayan diyotlu ampul aynı ışığı çok daha az enerjiyle verir ve daha uzun ömürlüdür. Eşya alırken enerji etiketine bak, bekleme modunda elektrik çeken vampir cihazların fişini de çek. Verim, yararlı enerjinin harcanan enerjiye oranıdır ve hiçbir zaman yüzde yüze ulaşmaz."
    },
    {
      "type": "summary",
      "title": "Özet",
      "items": [
        "Yedi enerji biçimi birbirine dönüşür",
        "Mekanik enerji = Ek + Ep",
        "Sürtünmesiz ortamda Ek + Ep sabittir",
        "Sürtünmede mekanik enerji ısıya dönüşür",
        "Yenilenebilen kaynaklar sürdürülebilirliğin anahtarı"
      ],
      "say": "Özetleyelim. Yedi enerji biçimi birbirine dönüşebilir ve toplam enerji her zaman korunur. Sürtünme yoksa kinetik ve potansiyel enerjinin toplamı sabit kalır; sürtünme varsa mekanik enerjinin bir kısmı ısıya dönüşür. Yenilenebilen kaynaklara yönelmek ve enerjiyi verimli kullanmak, hem doğayı hem geleceğimizi korur."
    }
  ]
});

TYT.topic({
  "unit": "fiz-10-u3",
  "id": "fiz-elektrik-akimi",
  "title": "Elektrik Akımı ve Devreler",
  "minutes": 60,
  "level": 3,
  "freq": 3,
  "summary": "Akım, potansiyel farkı ve direnç kavramlarını, Ohm yasasını, seri ve paralel bağlamayı, elektriksel enerji ve güç hesaplarını ve elektrik güvenliğini öğreneceksin.",
  "goals": [
    "Akım, potansiyel farkı ve direnç arasındaki ilişkiyi Ohm yasasıyla açıklar.",
    "Seri ve paralel bağlı dirençlerin eşdeğerini, akım ve gerilim paylaşımını hesaplar.",
    "Elektriksel güç ve enerji tüketimini kilowattsaat cinsinden hesaplar.",
    "Elektrik güvenliği önlemlerini gerekçeleriyle değerlendirir."
  ],
  "outcomes": [
    {
      "code": "FİZ.10.3.1",
      "text": "Basit elektrik devresinde potansiyel fark, elektrik akımı ve direnç kavramlarının tanımına ilişkin analojik akıl yürütebilme"
    },
    {
      "code": "FİZ.10.3.2",
      "text": "Elektrik yükünün hareketi üzerinden elektrik akımı kavramını çözümleyebilme"
    },
    {
      "code": "FİZ.10.3.3",
      "text": "Ohm Yasası ile ilgili tümevarımsal akıl yürütebilme"
    }
  ],
  "basis": "Fizik 10. sınıf 3. ünite 'Temel Kabuller': direnç ve bağlı olduğu faktörler, devre elemanlarının sembolleri, iletken ve yalıtkan malzemeler bilinir kabul edilir; FİZ.10.3.3 uygulamasında reosta ve katı iletkenin direncinin bağlı olduğu değişkenler kullanılabilir.",
  "sections": [
    {
      "h": "Akım, potansiyel farkı ve direnç",
      "body": "**Elektrik akımı**, bir iletkenin kesitinden birim zamanda geçen yük miktarıdır:\n\n`I = q / t` (birimi amper, A)\n\nAkımın yönü, dış devrede üretecin pozitif kutbundan negatif kutbuna doğru kabul edilir; metal tellerde elektronlar ise ters yönde hareket eder. Akımın oluşması için kapalı bir devre ve yükleri hareket ettiren bir **potansiyel farkı (gerilim)** gerekir. Potansiyel farkının birimi volttur (V) ve pil, akü gibi üreteçler tarafından sağlanır.\n\n**Direnç**, iletkenin akıma karşı gösterdiği zorluktur; birimi ohmdur (Ω):\n\n`R = ρ · L / A`\n\nDirenç, iletkenin boyuyla (L) doğru, kesit alanıyla (A) ters orantılıdır ve maddenin cinsine (özdirenç, ρ) bağlıdır. Metallerde sıcaklık artınca direnç de artar."
    },
    {
      "h": "Ohm yasası ve ölçüm araçları",
      "body": "Sabit sıcaklıktaki bir metal iletkenin uçları arasındaki potansiyel farkı ile içinden geçen akım doğru orantılıdır:\n\n`V = I · R`\n\nGerilim–akım (V–I) grafiği orijinden geçen bir doğrudur ve **eğimi direnci** verir.\n\n- **Ampermetre** akımı ölçer ve devreye **seri** bağlanır; iç direnci çok küçüktür.\n- **Voltmetre** potansiyel farkını ölçer ve devreye **paralel** bağlanır; iç direnci çok büyüktür.\n\nÜretecin uçları direnci çok küçük bir iletkenle birleştirilirse **kısa devre** olur; çok büyük akım geçer, teller ısınır ve yangın çıkabilir."
    },
    {
      "h": "Seri ve paralel bağlama",
      "body": "| Özellik | Seri bağlama | Paralel bağlama |\n| --- | --- | --- |\n| Akım | Her dirençten aynı akım geçer | Ana akım kollara paylaşılır |\n| Gerilim | Gerilimler toplanır | Her kolun gerilimi aynıdır |\n| Eşdeğer direnç | R(eş) = R₁ + R₂ + … | 1/R(eş) = 1/R₁ + 1/R₂ + … |\n\nParalel bağlamada eşdeğer direnç en küçük dirençten bile küçüktür; n tane özdeş R direnci paralel bağlanırsa `R(eş) = R / n` olur.\n\nSeri bağlı lambalardan biri sökülürse devre açılır ve hepsi söner. Evlerdeki prizler ve lambalar **paralel** bağlıdır: Her araç şebeke gerilimiyle çalışır ve biri kapatılınca diğerleri çalışmaya devam eder.\n\nPiller seri bağlanırsa gerilimleri toplanır; özdeş piller paralel bağlanırsa toplam gerilim değişmez ama piller daha uzun süre dayanır."
    },
    {
      "h": "Elektriksel enerji ve güç",
      "body": "Bir devre elemanının harcadığı elektriksel enerji ve güç:\n\n`E = V · I · t`\n\n`P = V · I = I² · R = V² / R` (birimi watt)\n\nElektrik faturalarında enerji **kilowattsaat** (kWh) ile ölçülür: 1 kWh = 1000 W · 3600 s = 3,6 · 10⁶ J. Örneğin 2000 W'lık bir ısıtıcı 3 saat çalışırsa 2 kW · 3 h = 6 kWh enerji harcar.\n\nBir lambanın parlaklığı harcadığı güce bağlıdır. Seri bağlı lambalarda akım aynı olduğu için (`P = I² · R`) **direnci büyük olan** lamba daha parlaktır; paralel bağlı lambalarda gerilim aynı olduğu için (`P = V² / R`) **direnci küçük olan** lamba daha parlaktır."
    },
    {
      "h": "Elektrik güvenliği",
      "body": "- **Sigorta**, devreden izin verilenden büyük akım geçtiğinde devreyi keserek aşırı ısınmayı ve yangını önler.\n- **Kaçak akım rölesi**, akımın bir kısmı insan vücudu ya da toprak üzerinden kaçtığında devreyi çok kısa sürede keser; konutlarda can güvenliği için genellikle 30 mA'lik röleler kullanılır.\n- **Topraklı priz ve fiş**, cihazın metal gövdesine kaçan akımı toprağa ileterek çarpılmayı önler.\n- Islak elle prize ve elektrikli cihazlara dokunulmamalı, bir prize çok sayıda yüksek güçlü cihaz bağlanmamalı, hasarlı kablolar kullanılmamalıdır."
    }
  ],
  "keyPoints": [
    "I = q / t (amper); akım yönü dış devrede + kutuptan − kutba, elektronlar ters yöndedir.",
    "R = ρ · L / A; direnç boyla doğru, kesit alanıyla ters orantılıdır.",
    "Ohm yasası: V = I · R; V–I grafiğinin eğimi dirençtir.",
    "Seri: aynı akım, R(eş) = R₁ + R₂. Paralel: aynı gerilim, 1/R(eş) = 1/R₁ + 1/R₂.",
    "Ampermetre seri, voltmetre paralel bağlanır.",
    "P = V · I = I² · R = V² / R; E = P · t; 1 kWh = 3,6 · 10⁶ J.",
    "Seri bağlamada büyük dirençli, paralel bağlamada küçük dirençli lamba daha parlaktır.",
    "Sigorta aşırı akıma, kaçak akım rölesi çarpılmaya karşı korur."
  ],
  "pitfalls": [
    "Akımın devrede harcanıp azaldığını sanmak; seri devrenin her noktasında akım aynıdır.",
    "Paralel bağlamada eşdeğer direncin arttığını düşünmek; eşdeğer direnç en küçük dirençten de küçüktür.",
    "Voltmetreyi seri, ampermetreyi paralel bağlamak.",
    "Kilowatt (güç) ile kilowattsaati (enerji) karıştırmak.",
    "Seri bağlı lambalarda küçük dirençlinin daha parlak yanacağını sanmak."
  ],
  "examples": [
    {
      "q": "6 Ω'luk bir direnç, birbirine paralel bağlı 3 Ω ve 6 Ω'luk dirençlerle seri bağlanmış ve devre 24 V'luk bir üretece bağlanmıştır (üretecin iç direnci önemsiz). Ana koldaki akımı ve paralel koldaki dirençlerden geçen akımları bul.",
      "a": "1. Paralel kısım: `1/R = 1/3 + 1/6 = 1/2` ⇒ R = 2 Ω.\n2. Eşdeğer direnç: 6 + 2 = 8 Ω.\n3. Ana akım: `I = 24 / 8 = 3 A`.\n4. Paralel kısmın gerilimi: 3 · 2 = 6 V.\n5. Kol akımları: 3 Ω'dan 6 / 3 = 2 A, 6 Ω'dan 6 / 6 = 1 A geçer.\n\nKontrol: 2 + 1 = 3 A ana akıma eşittir. Seri 6 Ω'luk direncin gerilimi 3 · 6 = 18 V'tur; 18 + 6 = 24 V."
    },
    {
      "q": "Dirençleri 2 Ω ve 4 Ω olan iki lamba önce seri, sonra paralel bağlanarak aynı üretece bağlanıyor. Her durumda hangi lamba daha parlak yanar?",
      "a": "**Seri bağlamada** akımlar eşittir; `P = I² · R` olduğundan direnci büyük olan 4 Ω'luk lamba daha parlak yanar.\n\n**Paralel bağlamada** gerilimler eşittir; `P = V² / R` olduğundan direnci küçük olan 2 Ω'luk lamba daha parlak yanar."
    }
  ],
  "quiz": [
    {
      "q": "Bir iletkenin kesitinden 10 saniyede 30 C yük geçiyor. İletkenden geçen akım kaç A'dir?",
      "choices": [
        "300",
        "0,33",
        "30",
        "10",
        "3"
      ],
      "answer": 4,
      "why": "I = q / t = 30 / 10 = 3 A. Yükü süreyle çarpmak (300) ya da süreyi yüke bölmek (0,33) yaygın hatalardır."
    },
    {
      "q": "Dirençleri 2 Ω, 3 Ω ve 6 Ω olan üç direnç birbirine paralel bağlanıyor. Eşdeğer direnç kaç Ω'dur?",
      "choices": [
        "11",
        "1",
        "2",
        "0,5",
        "6"
      ],
      "answer": 1,
      "why": "1/R = 1/2 + 1/3 + 1/6 = 3/6 + 2/6 + 1/6 = 1 ⇒ R = 1 Ω. 11 Ω seri bağlamanın sonucudur; paralel bağlamada eşdeğer direnç en küçük dirençten (2 Ω) de küçük olmalıdır."
    },
    {
      "q": "İç direnci önemsiz 12 V'luk bir üretecin uçlarına, birbirine seri bağlı 4 Ω ve 2 Ω'luk dirençler bağlanıyor. 4 Ω'luk direncin uçları arasındaki potansiyel farkı kaç V'tur?",
      "choices": [
        "4",
        "12",
        "8",
        "2",
        "6"
      ],
      "answer": 2,
      "why": "Eşdeğer direnç 6 Ω, akım I = 12 / 6 = 2 A'dir. 4 Ω'luk direncin gerilimi V = 2 · 4 = 8 V'tur; kalan 4 V 2 Ω'luk dirençtedir."
    },
    {
      "q": "Gücü 2000 W olan bir elektrikli ısıtıcı her gün 3 saat çalıştırılıyor. Elektriğin kilowattsaat fiyatı 3 TL ise ısıtıcının 30 günlük enerji tüketiminin maliyeti kaç TL'dir?",
      "choices": [
        "540",
        "180",
        "18",
        "5400",
        "1620"
      ],
      "answer": 0,
      "why": "Günlük enerji: 2 kW · 3 h = 6 kWh. 30 günde 6 · 30 = 180 kWh. Maliyet: 180 · 3 = 540 TL. 180 seçeneği enerji miktarıdır, maliyet değildir."
    },
    {
      "q": "Evlerdeki elektrik tesisatında prizler ve lambalar birbirine paralel bağlanır. Bunun nedeni olarak aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Paralel bağlamada her araçtan aynı akım geçer.",
        "Paralel bağlamada eşdeğer direnç artar ve enerji tasarrufu sağlanır.",
        "Paralel bağlamada araçların gerilimleri toplanarak artar.",
        "Her araç şebeke gerilimiyle çalışır ve biri kapatıldığında diğerleri çalışmaya devam eder.",
        "Paralel bağlı tesisatta sigortaya gerek kalmaz."
      ],
      "answer": 3,
      "why": "Paralel bağlamada her kolun gerilimi aynıdır; böylece her cihaz şebeke gerilimiyle çalışır ve bir cihazın kapatılması diğerlerini etkilemez. Paralelde akımlar paylaşılır ve eşdeğer direnç azalır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Elektrik Akımı ve Devreler",
      "subtitle": "Ohm yasasından faturaya",
      "say": "Merhaba! Evindeki lambalardan telefonunun şarjına kadar her şey elektrik akımıyla çalışır. Bu derste akım, gerilim ve direnci, Ohm yasasını, seri ve paralel bağlamayı, elektrik faturasının nasıl hesaplandığını ve güvenlik önlemlerini öğreneceğiz."
    },
    {
      "type": "bullets",
      "title": "Üç temel kavram",
      "items": [
        "Akım: I = q / t, amper",
        "Gerilim: yükleri iten etki, volt",
        "Direnç: R = ρ · L / A, ohm"
      ],
      "say": "Akım, birim zamanda geçen yük miktarıdır. Gerilim, yükleri hareket ettiren etkidir ve pil gibi üreteçler tarafından sağlanır. Direnç ise iletkenin akıma karşı koymasıdır; tel uzadıkça artar, kalınlaştıkça azalır."
    },
    {
      "type": "formula",
      "title": "Ohm yasası",
      "formula": "V = I · R",
      "note": "V–I grafiğinin eğimi = direnç",
      "say": "Ohm yasasına göre gerilim, akım ile direncin çarpımına eşittir. Direnç sabitken gerilimi iki katına çıkarırsan akım da iki katına çıkar. Ampermetreyi devreye seri, voltmetreyi paralel bağlamayı unutma."
    },
    {
      "type": "compare",
      "title": "Seri ve paralel",
      "left": {
        "label": "Seri",
        "items": [
          "Akım her yerde aynı",
          "Gerilimler toplanır",
          "R(eş) = R₁ + R₂"
        ]
      },
      "right": {
        "label": "Paralel",
        "items": [
          "Gerilim her kolda aynı",
          "Akımlar toplanır",
          "1/R(eş) = 1/R₁ + 1/R₂"
        ]
      },
      "say": "Seri bağlamada her dirençten aynı akım geçer ve dirençler toplanır. Paralel bağlamada her kolun gerilimi aynıdır ve eşdeğer direnç en küçük dirençten bile küçük olur. Evlerimizdeki tesisat paralel bağlıdır."
    },
    {
      "type": "formula",
      "title": "Elektriksel güç",
      "formula": "P = V · I = I² · R = V² / R",
      "note": "1 kWh = 3,6 · 10⁶ J",
      "say": "Güç, gerilim ile akımın çarpımıdır. Faturalarda enerji kilowattsaat ile ölçülür. İki kilowattlık bir ısıtıcı üç saat çalışırsa altı kilowattsaat enerji harcar. Bunu birim fiyatla çarparak faturayı hesaplarsın."
    },
    {
      "type": "bullets",
      "title": "Güvenlik",
      "items": [
        "Sigorta: aşırı akımda devreyi keser",
        "Kaçak akım rölesi: canı korur",
        "Topraklı priz kullan",
        "Islak elle dokunma"
      ],
      "say": "Sigorta, aşırı akım geçtiğinde devreyi keserek yangını önler. Kaçak akım rölesi, akım vücudumuz üzerinden kaçtığında devreyi çok hızlı keser. Topraklı priz kullanmak ve elektrikli cihazlara ıslak elle dokunmamak hayat kurtarır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "V = I · R",
        "Seride R toplanır, paralelde azalır",
        "Seride büyük R, paralelde küçük R parlak",
        "Enerji = güç × süre (kWh)"
      ],
      "say": "Özetleyelim: Gerilim, akım çarpı dirençtir. Seri bağlamada dirençler toplanır, paralel bağlamada eşdeğer direnç küçülür. Seride büyük dirençli lamba, paralelde küçük dirençli lamba daha parlak yanar. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "fiz-10-u3",
  "id": "fiz-direnc-baglama",
  "title": "Dirençlerin Bağlanması ve Eşdeğer Direnç",
  "minutes": 55,
  "level": 3,
  "freq": 3,
  "summary": "Dirençlerin seri, paralel ve birleşik bağlanmasında eşdeğer direnci, akım ve gerilimin nasıl paylaşıldığını; ölçü aletlerinin doğru bağlanmasını, kısa devreyi ve anahtarın devreye etkisini öğreneceksin.",
  "goals": [
    "Dirençlerin seri, paralel ve birleşik bağlanma türlerini tanımlar ve metinle tarif edilen devrelerde ayırt eder.",
    "Seri, paralel ve birleşik devrelerde eşdeğer direnci, ana kol akımını ve her direncin uçlarındaki gerilimi hesaplar.",
    "Ölçüm tablosundaki verileri yorumlayarak bağlama türüne ilişkin çıkarımını eşdeğer direnç modelleriyle sınar.",
    "Ölçü aletlerinin bağlanma biçiminin, kısa devrenin ve anahtar konumunun akıma ve lamba parlaklığına etkisini yorumlar."
  ],
  "outcomes": [
    {
      "code": "FİZ.10.3.4",
      "text": "Dirençlerin bağlanma türüne göre eşdeğer dirence ilişkin bilimsel çıkarım yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Seri bağlama: akım ortak, gerilim paylaşılır",
      "body": "Dirençler arada kollara ayrılmadan uç uca bağlanırsa **seri bağlama** olur. Yükler tek bir yoldan geçtiği için her dirençten **aynı akım** geçer.\n\n`R(eş) = R₁ + R₂ + R₃ + …`\n\nEşdeğer direnç, en büyük dirençten de büyüktür. Üretecin gerilimi dirençlere **dirençlerle doğru orantılı** paylaşılır; büyük dirence büyük gerilim düşer: `V = V₁ + V₂ + …`\n\n> Mini örnek: 2 Ω ve 4 Ω seri bağlanıp 12 V'luk üretece bağlanırsa R(eş) = 6 Ω, I = 12 / 6 = 2 A olur. Gerilimler 4 V ve 8 V'tur; toplamları 12 V eder.\n\nBasit bir yılbaşı ışık zincirindeki lambalar seri bağlıdır: Bir lambanın teli koparsa devre açılır, hepsi söner."
    },
    {
      "h": "Paralel bağlama: gerilim ortak, akım paylaşılır",
      "body": "Dirençlerin birer ucu bir noktada, diğer uçları başka bir noktada birleşirse **paralel bağlama** olur. Bu yüzden bütün dirençlerin **gerilimi aynıdır**. Ana kol akımı kollara **dirençlerle ters orantılı** paylaşılır; küçük dirençli koldan büyük akım geçer: `I = I₁ + I₂ + …`\n\n`1 / R(eş) = 1 / R₁ + 1 / R₂ + …`\n\n- İki direnç için kısayol: `R(eş) = (R₁ · R₂) / (R₁ + R₂)`\n- n tane özdeş R direnci için: `R(eş) = R / n`\n\nEşdeğer direnç **en küçük dirençten bile küçüktür**; kol ekledikçe azalır.\n\n> Mini örnek: 3 Ω ve 6 Ω paralel bağlıysa R(eş) = 18 / 9 = 2 Ω'dur. 12 V'ta kol akımları 4 A ile 2 A, ana kol akımı 6 A olur.\n\nEvdeki prizler ve lambalar paralel bağlıdır: Her cihaz aynı şebeke gerilimiyle çalışır, biri kapatılınca diğerleri çalışmaya devam eder."
    },
    {
      "h": "Birleşik devreyi adım adım sadeleştirme",
      "body": "Birleşik devrede hem seri hem paralel kısımlar vardır. Sadeleştirmeye en içteki gruptan başla:\n\n1. Uçları aynı iki noktaya bağlı (paralel) grupları tek dirence indir.\n2. Arka arkaya kalan (seri) dirençleri topla.\n3. Ana kol akımını bul: `I = V / R(eş)`.\n4. Geriye dön: Seri parçalarda aynı akımı, paralel parçalarda aynı gerilimi kullanarak her direncin akımını ve gerilimini hesapla.\n\n> İpucu: Direnci ihmal edilen telle birleşen noktaları tek nokta say, onlara aynı harfi ver."
    },
    {
      "h": "Deney verisinden bağlama türünü çıkarmak",
      "body": "Bir deney setinde özdeş 6 Ω'luk iki direnç, 12 V'luk üretece farklı biçimlerde bağlanıp ana kol akımı ölçülmüştür:\n\n| Düzenek | Akım (A) | V / I (Ω) |\n| --- | --- | --- |\n| Tek direnç | 2 | 6 |\n| X | 1 | 12 |\n| Y | 4 | 3 |\n\nX'te eşdeğer direnç tek direncin iki katı olduğu için dirençler **seri**, Y'de yarısı olduğu için **paralel** bağlıdır. Böylece veriden çıkardığın sonucu eşdeğer direnç formülleriyle sınamış olursun."
    },
    {
      "h": "Ölçü aletleri ve kısa devre",
      "body": "- **Ampermetre** akımı ölçer; ölçeceği kola **seri** bağlanır, direnci sıfır kabul edilir.\n- **Voltmetre** gerilimi ölçer; elemanın uçlarına **paralel** bağlanır, direnci çok büyük kabul edildiğinden üzerinden akım geçmez.\n\nYanlış bağlanırlarsa:\n\n- **Seri bağlanan voltmetre** büyük direnci yüzünden bulunduğu koldaki akımı neredeyse sıfıra indirir; o koldaki lambalar yanmaz. Tek halkalı devrede voltmetre yaklaşık üretecin gerilimini gösterir.\n- **Paralel bağlanan ampermetre** bağlandığı elemanı kısa devre eder; üretecin uçlarına doğrudan bağlanırsa aşırı akımdan zarar görebilir.\n\n**Kısa devre:** Bir direncin ya da lambanın uçları direnci ihmal edilen bir telle birleştirilirse uçları arasındaki gerilim sıfır olur. Akımın tamamı telden geçer; eleman devre dışı kalır, lamba söner. Üretecin iki ucu doğrudan birleşirse çok büyük akım geçer; teller ısınır, yangın çıkabilir. Yalıtımı yıpranmış kabloların birbirine değmesi ve cihazların içine su kaçması kısa devrenin başlıca nedenlerindendir."
    },
    {
      "h": "Anahtar açılıp kapanınca ne değişir?",
      "body": "Üretecin iç direnci ihmal edildiğinde önce eşdeğer direncin nasıl değiştiğini bul, sonra akımları yorumla:\n\n- Kapanan anahtar bir lambayı **kısa devre ediyorsa** R(eş) azalır, ana kol akımı artar. Kısa devre olan lamba söner, onunla seri bağlı lambalar daha parlak yanar.\n- Kapanan anahtar üretece paralel **yeni bir kol ekliyorsa** R(eş) azalır, ana kol akımı artar; diğer kolların gerilimi üreteç gerilimine eşit kaldığından akımları ve parlaklıkları **değişmez**.\n- Açılan anahtar bulunduğu kolu devre dışı bırakır; o koldan akım geçmez.\n\nAynı lamba, içinden geçen akım arttıkça daha parlak yanar.\n\n> TYT'de devre genellikle metinle tarif edilir; ölçü aletlerindeki değişimi yorumlaman istenir."
    }
  ],
  "keyPoints": [
    "Seri: R(eş) = R₁ + R₂ + …; her dirençten aynı akım geçer, gerilim dirençlerle doğru orantılı paylaşılır.",
    "Paralel: 1 / R(eş) = 1 / R₁ + 1 / R₂ + …; her kolun gerilimi aynıdır, akım dirençlerle ters orantılı paylaşılır.",
    "İki paralel direnç: R(eş) = (R₁ · R₂) / (R₁ + R₂); n özdeş direnç: R(eş) = R / n.",
    "Seri eşdeğer direnç en büyük dirençten büyük, paralel eşdeğer direnç en küçük dirençten küçüktür.",
    "Ana kol akımı, paralel kollardan geçen akımların toplamına eşittir.",
    "Birleşik devrede önce paralel grupları sadeleştir, sonra seri dirençleri topla; ana kol akımını bulup geriye doğru çalış.",
    "Ampermetre seri bağlanır (direnci sıfır kabul edilir); voltmetre paralel bağlanır (direnci çok büyüktür).",
    "Uçları direnci ihmal edilen telle birleştirilen eleman kısa devre olur; uçlarındaki gerilim ve içinden geçen akım sıfırdır.",
    "İç direnci önemsiz üretece paralel kol eklemek ana kol akımını artırır, diğer kolların akımını değiştirmez."
  ],
  "pitfalls": [
    "Paralel bağlamada 1 / R(eş) değerini bulup ters çevirmeyi unutmak: 1/3 + 1/6 = 1/2 ise R(eş) = 2 Ω'dur, 1/2 Ω değil.",
    "Seri bağlamada gerilimin dirençle ters orantılı paylaşıldığını sanmak; seride büyük dirence büyük gerilim düşer.",
    "Üretece paralel yeni kol eklenince diğer lambaların sönükleşeceğini düşünmek; iç direnç ihmal edilirse kol gerilimleri ve akımları değişmez.",
    "Kısa devre edilen elemandan hâlâ akım geçtiğini sanmak; uçları arasında gerilim kalmadığı için akım geçmez.",
    "Voltmetreyi seri, ampermetreyi paralel bağlamak; seri voltmetre akımı neredeyse keser, paralel ampermetre bağlandığı elemanı kısa devre eder.",
    "Direnci önemsiz telle birleştirilmiş noktaları farklı noktalar sanıp paralel grupları gözden kaçırmak."
  ],
  "examples": [
    {
      "q": "Bir deney setinde 4 Ω'luk R₁ direnci, birbirine paralel bağlı 6 Ω'luk R₂ ve 12 Ω'luk R₃ dirençlerinden oluşan gruba seri bağlanmış; devre iç direnci önemsiz 24 V'luk bir üretece bağlanmıştır. Eşdeğer direnci, ana kol akımını ve R₂ ile R₃'ten geçen akımları bul.",
      "a": "1. Paralel grubun eşdeğeri: `(6 · 12) / (6 + 12) = 72 / 18 = 4 Ω`.\n2. Eşdeğer direnç: `R(eş) = 4 + 4 = 8 Ω`.\n3. Ana kol akımı: `I = 24 / 8 = 3 A`. Bu akım R₁'den de geçer.\n4. R₁'in gerilimi 3 · 4 = 12 V, paralel grubun gerilimi 3 · 4 = 12 V'tur.\n5. Kol akımları: R₂'den 12 / 6 = 2 A, R₃'ten 12 / 12 = 1 A geçer.\n\nKontrol: 2 + 1 = 3 A ana kol akımına, 12 + 12 = 24 V üreteç gerilimine eşittir."
    },
    {
      "q": "Her birinin direnci 6 Ω olan özdeş L₁, L₂ ve L₃ lambaları, iç direnci önemsiz 18 V'luk bir üretece seri bağlıdır; ana kolda bir ampermetre vardır. K anahtarı kapatılınca L₃'ün uçları direnci önemsiz bir telle birleşiyor. Anahtar kapanmadan önce ve sonra ampermetrenin gösterdiği değeri ve L₁'in uçlarındaki gerilimi bul; lambaların parlaklığını yorumla.",
      "a": "1. Anahtar açıkken: `R(eş) = 6 + 6 + 6 = 18 Ω`, `I = 18 / 18 = 1 A`. L₁'in gerilimi 1 · 6 = 6 V'tur.\n2. Anahtar kapanınca L₃'ün uçları arasındaki gerilim sıfır olur; L₃ kısa devre olur ve söner.\n3. Yeni eşdeğer direnç: `R(eş) = 6 + 6 = 12 Ω`; ana kol akımı `I = 18 / 12 = 1,5 A`.\n4. L₁'in yeni gerilimi: 1,5 · 6 = 9 V.\n\nSonuç: Ampermetrenin gösterdiği değer 1 A'den 1,5 A'e çıkar. L₁ ve L₂'den daha büyük akım geçtiği için bu lambalar daha parlak yanar, L₃ ise söner."
    }
  ],
  "quiz": [
    {
      "q": "Bir öğrenci deney setinde 2 Ω'luk bir direnci, birbirine paralel bağlı 6 Ω ve 3 Ω'luk dirençlerden oluşan gruba seri bağlıyor ve devreyi iç direnci önemsiz 12 V'luk bir üretece bağlıyor. Buna göre ana kol akımı ve 3 Ω'luk dirençten geçen akım sırasıyla kaç amperdir?",
      "choices": [
        "2 A ve 1 A",
        "3 A ve 2 A",
        "3 A ve 1 A",
        "6 A ve 2 A",
        "1,5 A ve 1 A"
      ],
      "answer": 1,
      "why": "Paralel grup: (6 · 3) / (6 + 3) = 2 Ω; R(eş) = 2 + 2 = 4 Ω; ana kol akımı 12 / 4 = 3 A. Paralel grubun gerilimi 3 · 2 = 6 V olduğundan 3 Ω'luk dirençten 6 / 3 = 2 A geçer. \"3 A ve 1 A\" seçeneğindeki 1 A, 6 Ω'luk dirençten geçen akımdır."
    },
    {
      "q": "Evdeki prizlerin bağlanışını modellemek için özdeş L₁ ve L₂ lambaları iç direnci önemsiz bir üretece paralel bağlanmış, ana kola bir ampermetre konmuştur. K anahtarı kapatılınca özdeş L₃ lambası da üretece paralel olarak devreye giriyor. Anahtar kapatıldığında ampermetrenin gösterdiği değer ve L₁'in parlaklığı için ne söylenebilir?",
      "choices": [
        "Ampermetrenin değeri artar; L₁'in parlaklığı artar.",
        "Ampermetrenin değeri azalır; L₁'in parlaklığı azalır.",
        "Ampermetrenin değeri değişmez; L₁'in parlaklığı değişmez.",
        "Ampermetrenin değeri artar; L₁'in parlaklığı değişmez.",
        "Ampermetrenin değeri artar; L₁'in parlaklığı azalır."
      ],
      "answer": 3,
      "why": "Yeni paralel kol eklenince eşdeğer direnç R / 2'den R / 3'e düşer, ana kol akımı 1,5 katına çıkar. Üretecin iç direnci önemsiz olduğundan L₁'in uçlarındaki gerilim yine üretecin gerilimidir; L₁'den geçen akım ve parlaklığı değişmez. Evde yeni bir cihaz çalıştırınca diğerlerinin etkilenmemesi de bu yüzdendir."
    },
    {
      "q": "Özdeş K, L ve M lambaları iç direnci önemsiz bir üretece seri bağlıdır ve üçü de yanmaktadır. Bir öğrenci L lambasının uçlarını direnci önemsiz bir iletken telle birleştiriyor. Buna göre,\n\nI. L lambası söner.\n\nII. K ve M lambaları öncekinden daha parlak yanar.\n\nIII. Ana kol akımı azalır.\n\nyargılarından hangileri doğrudur?",
      "choices": [
        "Yalnız I",
        "Yalnız III",
        "I ve II",
        "I ve III",
        "I, II ve III"
      ],
      "answer": 2,
      "why": "L'nin uçları arasındaki gerilim sıfır olur, akımın tamamı telden geçer ve L söner (I doğru). Eşdeğer direnç 3R'den 2R'ye düşer, ana kol akımı 1,5 katına çıkar (III yanlış). K ve M'den daha büyük akım geçtiği için ikisi de daha parlak yanar (II doğru)."
    },
    {
      "q": "Bir öğrencinin elinde özdeş üç direnç vardır. Öğrenci iç direnci önemsiz 12 V'luk bir üreteçle yaptığı ölçümleri tabloya kaydediyor:\n\n| Düzenek | Gerilim (V) | Ana kol akımı (A) |\n| --- | --- | --- |\n| Tek direnç | 12 | 1,5 |\n| Y | 12 | 1 |\n\nBuna göre Y düzeneğinde dirençler nasıl bağlanmıştır?",
      "choices": [
        "Üç direnç seri bağlanmıştır.",
        "Üç direnç paralel bağlanmıştır.",
        "Yalnızca iki direnç paralel bağlanmış, üçüncüsü kullanılmamıştır.",
        "İki direnç seri bağlanmış, bu gruba üçüncü direnç paralel bağlanmıştır.",
        "İki direnç paralel bağlanmış, bu gruba üçüncü direnç seri bağlanmıştır."
      ],
      "answer": 4,
      "why": "Tek direnç: R = 12 / 1,5 = 8 Ω. Y düzeneği: R(eş) = 12 / 1 = 12 Ω, yani 1,5R. İki paralel direnç R / 2 = 4 Ω eder; buna 8 Ω seri eklenince 12 Ω olur. Diğer seçenekler sırasıyla 24 Ω, 8/3 Ω, 4 Ω ve 16/3 Ω verir."
    },
    {
      "q": "Bir öğrenci üreteç, lamba ve anahtardan oluşan tek halkalı bir devrede lambanın uçları arasındaki gerilimi ölçmek isterken voltmetreyi yanlışlıkla lambayla seri bağlıyor. Anahtar kapatıldığında ne gözlenir?",
      "choices": [
        "Lamba yanmaz; voltmetre yaklaşık üretecin gerilimini gösterir.",
        "Lamba normal yanar; voltmetre lambanın gerilimini doğru ölçer.",
        "Lamba daha parlak yanar; voltmetre sıfırı gösterir.",
        "Devreden çok büyük akım geçer; voltmetre zarar görür.",
        "Lamba normal yanar; voltmetre sıfırı gösterir."
      ],
      "answer": 0,
      "why": "Voltmetrenin direnci çok büyüktür. Seri bağlanınca devreden neredeyse hiç akım geçmez ve lamba yanmaz. Seride gerilim dirençlerle doğru orantılı paylaşıldığından üretecin geriliminin neredeyse tamamı voltmetrenin uçlarına düşer. Çok büyük akım ise ampermetre üretece paralel bağlandığında oluşur."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Dirençlerin Bağlanması ve Eşdeğer Direnç",
      "subtitle": "Seri, paralel ve birleşik devreler",
      "say": "Merhaba! Bu derste dirençleri seri, paralel ve birleşik olarak bağlamayı öğreneceksin. Eşdeğer direnci bulacak, akımın ve gerilimin dirençler arasında nasıl paylaşıldığını göreceksin. Son olarak ölçü aletlerini, kısa devreyi ve anahtarların devreyi nasıl değiştirdiğini inceleyeceksin."
    },
    {
      "type": "compare",
      "title": "Seri mi, paralel mi?",
      "left": {
        "label": "Seri",
        "items": [
          "Her dirençten aynı akım geçer",
          "Büyük dirence büyük gerilim düşer",
          "R(eş) = R₁ + R₂ + …",
          "Biri koparsa hepsi söner"
        ]
      },
      "right": {
        "label": "Paralel",
        "items": [
          "Her kolun gerilimi aynıdır",
          "Küçük dirençli koldan büyük akım geçer",
          "1 / R(eş) = 1 / R₁ + 1 / R₂ + …",
          "Bir cihaz kapansa diğerleri çalışır"
        ]
      },
      "say": "Seri bağlamada yükler tek yoldan geçer; bu yüzden her dirençten aynı akım geçer ve büyük dirence büyük gerilim düşer. Paralel bağlamada her kolun uçları aynı iki noktaya bağlıdır; gerilim aynıdır, akım ise küçük dirençli kola daha çok gider. Basit bir yılbaşı ışık zinciri seri, evdeki prizler ise paraleldir."
    },
    {
      "type": "formula",
      "title": "Paralel bağlamada kısayol",
      "formula": "R(eş) = (R₁ · R₂) / (R₁ + R₂)",
      "note": "n özdeş direnç için: R(eş) = R / n",
      "say": "İki direnç paralel bağlıysa eşdeğer direnci bulmak için dirençlerin çarpımını toplamlarına bölersin. Özdeş dirençlerde iş daha da kolay: Bir direncin değerini direnç sayısına bölersin. Unutma, paralel bağlamada eşdeğer direnç en küçük dirençten bile küçüktür ve kol ekledikçe azalır."
    },
    {
      "type": "steps",
      "title": "Birleşik devreyi sadeleştir",
      "items": [
        "Telle birleşen noktalara aynı harfi ver",
        "Paralel grupları tek dirence indir",
        "Seri kalan dirençleri topla",
        "Ana kol akımını hesapla",
        "Geriye dönüp her direnci çöz"
      ],
      "say": "Birleşik devrede önce telle birleşen noktaları tek nokta say. Sonra uçları aynı iki noktaya bağlı paralel grupları tek dirence indir, seri kalanları topla. Üreteç gerilimini eşdeğer dirence bölerek ana kol akımını bul. En son geriye dönüp her direncin akımını ve gerilimini hesapla."
    },
    {
      "type": "example",
      "title": "Birleşik devre örneği",
      "q": "4 Ω, paralel bağlı 6 Ω ve 12 Ω'luk gruba seri; üreteç 24 V. Ana kol akımı kaç A?",
      "a": "Paralel grup: 72 / 18 = 4 Ω ⇒ R(eş) = 8 Ω ⇒ I = 24 / 8 = 3 A",
      "say": "Dört ohmluk direnç, paralel bağlı altı ve on iki ohmluk dirençlerden oluşan gruba seri bağlı; üreteç yirmi dört volt. Paralel grupta çarpım yetmiş iki, toplam on sekiz; grup dört ohm eder. Seri dört ohmla birlikte eşdeğer direnç sekiz ohm olur. Yirmi dört volt bölü sekiz ohm, ana kol akımı olarak üç amper verir."
    },
    {
      "type": "bullets",
      "title": "Ölçü aletleri ve kısa devre",
      "items": [
        "Ampermetre seri bağlanır, direnci sıfır kabul edilir",
        "Voltmetre paralel bağlanır, direnci çok büyüktür",
        "Seri bağlanan voltmetre akımı neredeyse keser",
        "Telle birleştirilen lamba kısa devre olur, söner"
      ],
      "say": "Ampermetre akımı ölçtüğü için kola seri, voltmetre gerilimi ölçtüğü için elemanın uçlarına paralel bağlanır. Voltmetreyi yanlışlıkla seri bağlarsan büyük direnci akımı neredeyse sıfıra indirir. Bir lambanın uçlarını direnci önemsiz bir telle birleştirirsen kısa devre olur; lambanın uçları arasında gerilim kalmaz ve lamba söner."
    },
    {
      "type": "bullets",
      "title": "Anahtar kapanınca",
      "items": [
        "Önce eşdeğer direncin değişimine bak",
        "Kısa devre eden anahtar: ana akım artar",
        "Yeni paralel kol: ana akım artar",
        "Diğer paralel kolların akımı değişmez"
      ],
      "say": "Anahtar sorularında önce eşdeğer direncin nasıl değiştiğine bak. Anahtar bir lambayı kısa devre ediyorsa eşdeğer direnç azalır ve ana kol akımı artar. Üretece paralel yeni bir kol ekleniyorsa ana kol akımı yine artar; ama diğer kolların gerilimi aynı kaldığı için onların parlaklığı değişmez."
    },
    {
      "type": "summary",
      "title": "Özetle",
      "items": [
        "Seri: akım ortak, dirençler toplanır",
        "Paralel: gerilim ortak, eşdeğer en küçükten küçük",
        "Birleşik: içten dışa sadeleştir",
        "Ampermetre seri, voltmetre paralel",
        "Kısa devre olan elemandan akım geçmez"
      ],
      "say": "Özetleyelim. Seri bağlamada akım ortaktır ve dirençler toplanır. Paralel bağlamada gerilim ortaktır, eşdeğer direnç en küçük dirençten küçüktür. Birleşik devreyi içten dışa sadeleştir, ölçü aletlerini doğru bağla ve kısa devre olan elemandan akım geçmediğini unutma."
    }
  ]
});

TYT.topic({
  "unit": "fiz-10-u3",
  "id": "fiz-uretec-elektrik-guvenligi",
  "title": "Üreteçlerin Bağlanması, Elektrik Güvenliği ve Topraklama",
  "minutes": 45,
  "level": 2,
  "freq": 2,
  "summary": "Üreteçlerin seri, ters ve paralel bağlanmasında devreye sağlanan gerilimi, ana kol akımını ve pillerin tükenme süresini karşılaştırmayı; elektrik akımının tehlikelerine karşı alınacak önlemleri ve topraklamanın neden hayat kurtardığını öğreneceksin.",
  "goals": [
    "Üreteçlerin seri, ters ve paralel bağlanmasında devreye sağlanan potansiyel farkı hesaplar.",
    "Bağlanma türüne göre ana kol akımını, lamba parlaklığını ve pillerin tükenme süresini karşılaştırır.",
    "Elektrik akımının tehlikelerine karşı alınması gereken önlemlerle ilgili bilgileri güvenilir kaynaklarla doğrular.",
    "Topraklamanın işlevini paralel kollarda akımın paylaşılmasıyla açıklar ve önemi hakkında çıkarım yapar."
  ],
  "outcomes": [
    {
      "code": "FİZ.10.3.5",
      "text": "Üreteçlerin bağlanma türüne göre devreye sağladıkları potansiyel farka ilişkin bilimsel çıkarım yapabilme"
    },
    {
      "code": "FİZ.10.3.6",
      "text": "Elektrik akımının oluşturabileceği tehlikelere karşı alınması gereken önlemlerle ilgili bilgi toplayabilme"
    },
    {
      "code": "FİZ.10.3.7",
      "text": "Topraklama olayının önemini sorgulayabilme"
    }
  ],
  "sections": [
    {
      "h": "Üreteçlerin seri bağlanması",
      "body": "Pil ve akü gibi **üreteçler** devreye potansiyel fark (gerilim) sağlar. Bu konuda üreteçlerin iç direncini önemsiz sayıyoruz.\n\nÜreteçler, birinin + kutbu diğerinin − kutbuna gelecek şekilde uç uca bağlanırsa **seri** bağlanmış olur. Devreye sağlanan gerilim, gerilimlerin toplamıdır:\n\n`V(toplam) = V₁ + V₂ + V₃ + …`\n\nÜreteçlerden biri **ters** bağlanırsa (komşu pille aynı adlı kutupları karşı karşıya gelirse) onun gerilimi toplamdan **çıkarılır**. 1,5 V'luk üç pilden biri ters takılırsa `V = 1,5 + 1,5 − 1,5 = 1,5 V` olur.\n\nSeri bağlamada ana kol akımının tamamı her pilden geçer. Aynı lambaya n özdeş pil seri bağlanırsa gerilim ve akım n katına çıkar, lamba daha parlak yanar; ama her pilden n kat büyük akım geçtiği için pillerin **tükenme süresi 1/n katına iner**.\n\n> Günlük hayat: Televizyon kumandalarında genellikle iki kalem pil seri bağlıdır ve 3 V sağlar. İki pilli bir el fenerinde pillerden biri ters takılırsa gerilim sıfır olur, lamba yanmaz."
    },
    {
      "h": "Özdeş üreteçlerin paralel bağlanması",
      "body": "Üreteçlerin bütün + kutupları bir noktada, bütün − kutupları başka bir noktada birleştirilirse **paralel** bağlanmış olur. Paralel bağlama **yalnızca özdeş** üreteçlerle yapılır; gerilimleri farklı üreteçler paralel bağlanırsa aralarında akım dolaşır, piller ısınıp bozulabilir.\n\nn özdeş üreteç paralel bağlanınca devreye sağlanan gerilim **bir üretecinkine eşittir**. Aynı lambaya bağlandığında ana kol akımı tek pilli devredekiyle aynıdır ama bu akım pillere eşit paylaşılır, her pilden I / n geçer. Bu yüzden pillerin **tükenme süresi n katına çıkar**.\n\n| Aynı lambaya bağlanan | Gerilim | Ana kol akımı | Tükenme süresi |\n| --- | --- | --- | --- |\n| 1 pil | V | I | t |\n| 2 özdeş pil, seri | 2V | 2I | t / 2 |\n| 2 özdeş pil, paralel | V | I | 2t |\n\n> TYT ipucu: Özdeş lambalarda parlaklığı lambanın gerilimi, pilin tükenme süresini o pilden geçen akım belirler. Tek pile göre seri bağlama parlaklığı, paralel bağlama çalışma süresini artırır."
    },
    {
      "h": "Elektrik akımının tehlikeleri",
      "body": "Elektrik çarpmasında tehlikeyi belirleyen asıl büyüklük **vücuttan geçen akımdır**; akımın izlediği yol (özellikle kalpten geçmesi) ve geçme süresi de önemlidir. Ohm yasasına göre aynı gerilimde vücut direnci küçüldükçe akım büyür: `I = V / R(vücut)`\n\nVücut direnci sabit değildir. Kuru deride büyüktür; deri **ıslak ya da terliyken çok daha küçüktür**. Bu yüzden ıslak elle prize ya da cihaza dokunmak çok daha tehlikelidir. Banyo, mutfak tezgâhı ve ıslak zeminler en riskli yerlerdir.\n\nİkinci büyük tehlike **yangındır**. Bir kablodan taşıyabileceğinden büyük akım geçerse kablo aşırı ısınır, yalıtkan kılıfı erir ve tutuşabilir. Kısa devre ve aynı prize çok sayıda cihaz takmak bu aşırı akımın başlıca nedenleridir."
    },
    {
      "h": "Korunma önlemleri",
      "body": "- **Sigorta:** Devreden izin verilenden büyük akım geçince devreyi keser; kabloları aşırı ısınmaya ve yangına karşı korur.\n- **Kaçak akım rölesi:** Hattan giden ve geri dönen akımı karşılaştırır. Akımın bir kısmı insan ya da toprak üzerinden kaçarsa farkı algılar ve devreyi çok kısa sürede keser. Konutlarda can güvenliği için genellikle 30 mA'lik röle kullanılır.\n- **Aşırı yüke dikkat:** Çoklu prize takılan cihazlar paralel bağlıdır; her yeni cihaz ana hattın akımını artırır. Isıtıcı, ütü, su ısıtıcısı gibi cihazları aynı çoklu prize birlikte takma.\n- Hasarlı kablo ve fiş kullanma; ıslak elle prize, fişe ve cihazlara dokunma.\n- Elektrik çarpan birine çıplak elle dokunma. Önce sigortayı kapatıp akımı kes ya da kuru tahta gibi yalıtkan bir cisimle kişiyi kaynaktan ayır, sonra 112'yi ara.\n\n> Bilgi toplarken: Ders kitabı ve resmî kurum yayınları gibi güvenilir kaynakları kullan; internette gördüğün bilgiyi doğrulamadan uygulama."
    },
    {
      "h": "Topraklama ve paratoner",
      "body": "**Topraklama**, bir cismin ya da cihazın metal gövdesinin direnci çok küçük bir iletkenle toprağa bağlanmasıdır.\n\nBuzdolabı, çamaşır makinesi gibi metal gövdeli cihazların gövdesi, fişteki ve prizin kenarındaki metal kontaklar üzerinden binanın topraklama hattına bağlanır. Yalıtım bozulup gövdeye akım kaçarsa:\n\n- **Topraksız cihazda** gövdeye dokunan kişi, akımın toprağa ulaşabileceği tek yoldur; kaçak akımın tamamı insandan geçer.\n- **Topraklı cihazda** insan ile toprak hattı **paralel** iki koldur. Paralel kolların gerilimi eşit olduğundan akım dirençle ters orantılı paylaşılır; neredeyse tamamı direnci çok küçük olan toprak hattından geçer. Bu büyük kaçak, kaçak akım rölesinin devreyi kesmesini de sağlar.\n\n**Paratoner** (yıldırımsavar), yüksek yapıların tepesindeki sivri uçlu metal çubuktur; kalın bir iletkenle toprağa bağlıdır. Yıldırımın yükünü binanın duvarlarından ve tesisatından geçirmeden toprağa iletir."
    }
  ],
  "keyPoints": [
    "Seri (düz) bağlı üreteçlerde gerilimler toplanır: V(toplam) = V₁ + V₂ + …",
    "Ters bağlanan üretecin gerilimi toplamdan çıkarılır.",
    "Paralel bağlama yalnızca özdeş üreteçlerle yapılır; devreye sağlanan gerilim bir üretecinkine eşittir.",
    "Aynı lambaya n özdeş pil seri bağlanırsa akım n katına çıkar, tükenme süresi 1/n katına iner.",
    "n özdeş pil paralel bağlanırsa her pilden I / n geçer, tükenme süresi n katına çıkar.",
    "Çarpılmada tehlikeyi belirleyen vücuttan geçen akımdır; ıslak ya da terli deride vücut direnci çok daha küçük olduğundan akım büyür.",
    "Sigorta aşırı akıma ve yangına, kaçak akım rölesi akım kaçağına ve çarpılmaya karşı devreyi keser.",
    "Çoklu prize takılan cihazlar paralel bağlıdır; cihaz sayısı arttıkça ana hattın akımı artar.",
    "Topraklı cihazda insan ile toprak hattı paralel koldur; akım dirençle ters orantılı paylaşılır, neredeyse tamamı toprak hattından geçer.",
    "Paratoner, yıldırımın yükünü kalın bir iletkenle güvenli biçimde toprağa iletir."
  ],
  "pitfalls": [
    "Farklı gerilimli pillerin paralel bağlanabileceğini sanmak: Paralel bağlama yalnızca özdeş üreteçlerle yapılır.",
    "Paralel bağlı özdeş pillerin gerilimlerini toplamak: Devreye sağlanan gerilim bir pilinkine eşittir; artan şey çalışma süresidir.",
    "Seri bağlı pillerin daha uzun dayandığını düşünmek: Her pilden geçen akım arttığı için tükenme süresi kısalır.",
    "Ters bağlanan pilin gerilimini de toplamak: Ters pilin gerilimi toplamdan çıkarılır.",
    "Tehlikeyi yalnızca gerilime bağlamak: Aynı gerilimde ıslak elle vücuttan çok daha büyük akım geçer; belirleyici olan akımdır.",
    "Sigorta ile kaçak akım rölesini karıştırmak: Sigorta aşırı akımı algılar ve insandan geçen küçük kaçak akımla genellikle atmaz; kaçağı algılayan kaçak akım rölesidir."
  ],
  "examples": [
    {
      "q": "Özdeş lambalar ve gerilimi 1,5 V olan özdeş pillerle üç devre kuruluyor (pillerin iç direnci önemsiz, lamba dirençleri sabit):\n\n- K: Bir lamba, tek pile bağlı.\n- L: Bir lamba, seri (düz) bağlı iki pile bağlı.\n- M: Bir lamba, paralel bağlı iki pile bağlı.\n\nLambaların parlaklıklarını ve pillerin tükenme sürelerini karşılaştır.",
      "a": "1. **Gerilimler:** K'de 1,5 V; L'de 1,5 + 1,5 = 3 V; M'de paralel bağlı özdeş piller tek pilin gerilimini verir: 1,5 V.\n2. **Lamba akımları** (`I = V / R`): K'deki akıma I dersen L'de 2I, M'de I olur.\n3. **Parlaklık:** Gerilimi en büyük olan L'deki lamba en parlaktır; K ve M eşit parlaklıktadır: L > K = M.\n4. **Her pilden geçen akım:** K'de I; L'de piller seri olduğundan her pilden 2I; M'de akım ikiye paylaşılır, her pilden I / 2.\n5. **Tükenme süresi** pilden geçen akımla ters orantılıdır: t(K) = t ise t(L) = t / 2, t(M) = 2t. Sıralama: t(M) > t(K) > t(L).\n\n> Dikkat: Parlaklık sıralaması ile tükenme süresi sıralaması aynı değildir. L'deki lamba en parlak yanar ama pilleri en çabuk biter."
    },
    {
      "q": "Yalıtımı bozulan metal gövdeli bir buzdolabının gövdesine akım kaçıyor. Basitleştirilmiş bir modelde şunları varsay:\n\n- Gövdeye dokunan kişinin vücut direnci 2000 Ω'dur.\n- Buzdolabı topraksızsa gövde ile toprak arasındaki potansiyel fark 220 V'tur.\n- Buzdolabı topraklıysa gövde, direnci 0,5 Ω olan toprak hattıyla toprağa bağlıdır ve kişi dokunurken bu hattan 4 A akım geçer.\n\nİki durumda kişiden geçen akımı bul ve karşılaştır.",
      "a": "1. **Topraksız:** Akımın toprağa gidebileceği tek yol insandır. `I = V / R = 220 / 2000 = 0,11 A`, yani 110 mA.\n2. **Topraklı:** İnsan ile toprak hattı paralel kollardır, uçlarındaki gerilim eşittir. Toprak hattının gerilimi `V = I · R = 4 · 0,5 = 2 V`.\n3. Kişiden geçen akım: `I = 2 / 2000 = 0,001 A`, yani 1 mA.\n4. **Karşılaştırma:** 110 / 1 = 110. Topraklama, kişiden geçen akımı 110 kat azaltmıştır.\n\n> Toprak hattının direnci insanınkinden çok küçük olduğu için gövde ile toprak arasındaki potansiyel fark küçük kalır ve akımın neredeyse tamamı toprak hattından geçer."
    }
  ],
  "quiz": [
    {
      "q": "Ela, oyuncak arabasının pil yuvasına 1,5 V'luk dört özdeş kalem pili seri olarak yerleştiriyor. Yuvadaki işaretlere dikkat etmediği için pillerden biri ters takılıyor. Pillerin iç direnci önemsiz olduğuna göre oyuncağın motoruna sağlanan potansiyel fark kaç volttur?",
      "choices": [
        "1,5",
        "4,5",
        "3",
        "6",
        "0"
      ],
      "answer": 2,
      "why": "Düz bağlı üç pilin gerilimleri toplanır: 1,5 · 3 = 4,5 V. Ters bağlanan pilin gerilimi çıkarılır: 4,5 − 1,5 = 3 V. Hepsi düz takılsaydı 6 V, ters pil hiç yokmuş gibi düşünülseydi 4,5 V bulunurdu."
    },
    {
      "q": "Bir öğrenci özdeş lambalar ve özdeş pillerle üç devre kuruyor:\n\n| Devre | Pillerin bağlanışı | Lambaların bağlanışı |\n| --- | --- | --- |\n| X | 1 pil | 1 lamba |\n| Y | 2 pil, seri | 2 lamba, seri |\n| Z | 2 pil, paralel | 1 lamba |\n\nPillerin iç direnci önemsiz, lamba dirençleri sabittir. Buna göre lambaların parlaklıkları ve pillerin tükenme süreleri (t) için hangisi doğrudur?",
      "choices": [
        "Bütün lambalar eşit parlaklıkta yanar; t(Z) > t(X) = t(Y)",
        "Y'deki lambalar en parlak yanar; t(Z) > t(X) > t(Y)",
        "Bütün lambalar eşit parlaklıkta yanar; t(X) = t(Y) = t(Z)",
        "Z'deki lamba en sönük yanar; t(Z) > t(X) = t(Y)",
        "Bütün lambalar eşit parlaklıkta yanar; t(Y) > t(Z) > t(X)"
      ],
      "answer": 0,
      "why": "Bir pilin gerilimine V dersen X'teki lambanın gerilimi V'dir. Y'de seri piller 2V sağlar; bu gerilim seri bağlı özdeş iki lambaya eşit paylaşılır, her lamba V alır. Z'de paralel bağlı özdeş piller V sağlar. Bütün lambaların gerilimi eşit olduğundan parlaklıklar eşittir. Pil akımları: X'te I, Y'de I (devre akımı 2V / 2R = I ve seri pillerin her birinden geçer), Z'de I / 2. Akım küçüldükçe tükenme süresi uzar: t(Z) > t(X) = t(Y)."
    },
    {
      "q": "Bir evde yalıtımı bozulmuş metal gövdeli bir buzdolabının gövdesine akım kaçıyor. Basitleştirilmiş bir modelde şu varsayımlar yapılıyor:\n\n- Gövdeye dokunan kişinin vücut direnci 1100 Ω'dur.\n- Buzdolabı topraksız olsaydı gövde ile toprak arasındaki potansiyel fark 220 V olurdu.\n- Buzdolabı topraklıyken gövde, direnci 0,5 Ω olan toprak hattıyla toprağa bağlıdır ve kişi dokunduğunda bu hattan 4,4 A akım geçer.\n\nBuna göre topraksız durumda kişiden geçen akım, topraklı durumda geçen akımın kaç katıdır?",
      "choices": [
        "10",
        "50",
        "220",
        "100",
        "2200"
      ],
      "answer": 3,
      "why": "Topraksız durumda akım yalnızca insandan geçer: 220 / 1100 = 0,2 A. Topraklı durumda insan ile toprak hattı paraleldir, gerilimleri eşittir: 4,4 · 0,5 = 2,2 V. İnsandan geçen akım 2,2 / 1100 = 0,002 A olur. Oran 0,2 / 0,002 = 100'dür. 2200 ise iki direncin oranıdır; topraklı durumda toprak hattından ve insandan geçen akımların oranını verir, istenen karşılaştırmayı değil."
    },
    {
      "q": "Bir sınıfta elektrik güvenliği posteri hazırlanırken öğrenciler şu yargıları yazıyor:\n\nI. Islak elle prize dokunmak daha tehlikelidir, çünkü ıslak deride vücut direnci küçülür ve aynı gerilimde vücuttan daha büyük akım geçer.\nII. Çoklu prize ne kadar çok cihaz takılırsa takılsın hattan geçen akım değişmez, çünkü cihazlar paralel bağlıdır.\nIII. Kaçak akım rölesi, hattan giden ve geri dönen akım arasındaki farkı algılayarak devreyi keser.\nIV. Elektrik çarpan bir kişiyi kurtarmak için önce akım kesilmeli ya da kişi kuru tahta gibi yalıtkan bir cisimle kaynaktan ayrılmalıdır.\n\nBu yargılardan hangileri doğrudur?",
      "choices": [
        "Yalnız I",
        "I ve II",
        "II ve III",
        "I, II ve IV",
        "I, III ve IV"
      ],
      "answer": 4,
      "why": "I doğrudur: Islak deride direnç küçülür, I = V / R gereği akım büyür. II yanlıştır: Paralel bağlı her yeni cihaz ana hattın akımını artırır; kablo ısınıp tutuşabilir. III doğrudur: Röle, giden ve dönen akım arasındaki farkı yani kaçağı algılar. IV doğrudur: Çarpılan kişiye çıplak elle dokunan da akımın yolu üzerinde kalır."
    },
    {
      "q": "Kamp için fener hazırlayan Efe, fenerin lambasının 1,5 V'luk tek pille 4 saat yandığını biliyor. Elinde 1,5 V'luk özdeş üç pil var ve lambanın tek pilli durumdaki parlaklıkla ama daha uzun süre yanmasını istiyor. Pillerin iç direnci önemsiz, lambanın direnci sabit olduğuna göre Efe ne yapmalı ve lamba ne kadar süre yanar?",
      "choices": [
        "Üç pili seri bağlamalı; lamba aynı parlaklıkta 12 saat yanar.",
        "Üç pili paralel bağlamalı; lamba aynı parlaklıkta 12 saat yanar.",
        "Üç pili paralel bağlamalı; lamba daha parlak yanar ve 4 saat dayanır.",
        "İki pili seri bağlamalı; lamba aynı parlaklıkta 8 saat yanar.",
        "Üç pili paralel bağlamalı; lamba aynı parlaklıkta 4/3 saat yanar."
      ],
      "answer": 1,
      "why": "Paralel bağlı özdeş piller bir pilin gerilimini (1,5 V) sağlar; lamba aynı parlaklıkta yanar. Ana kol akımı aynı kalır ama üç pile paylaşılır; her pilden I / 3 geçtiği için tükenme süresi 3 katına çıkar: 3 · 4 = 12 saat. Seri bağlamada ise gerilim ve akım artar; lamba daha parlak yanar, piller daha çabuk biter."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Üreteçler, Güvenlik ve Topraklama",
      "subtitle": "Pilleri doğru bağla, elektrikten korun",
      "say": "Merhaba! Bu derste pilleri seri ve paralel bağladığında devreye ne kadar gerilim sağladıklarını ve ne kadar süre dayandıklarını göreceksin. Ardından elektrik çarpmasının ve yangının nedenlerini, sigortayı, kaçak akım rölesini ve topraklamanın neden hayat kurtardığını konuşacağız."
    },
    {
      "type": "compare",
      "title": "Seri mi, paralel mi?",
      "left": {
        "label": "Seri (düz) bağlama",
        "items": [
          "Gerilimler toplanır",
          "Her pilden ana kol akımı geçer",
          "Lamba daha parlak yanar",
          "Piller daha çabuk tükenir"
        ]
      },
      "right": {
        "label": "Paralel bağlama (özdeş piller)",
        "items": [
          "Gerilim bir pilinkine eşit",
          "Akım pillere paylaşılır",
          "Parlaklık tek pilli devreyle aynı",
          "Piller daha uzun dayanır"
        ]
      },
      "say": "Pilleri uç uca, yani seri bağladığında gerilimleri toplanır; lamba daha parlak yanar ama her pilden büyük akım geçtiği için piller çabuk biter. Özdeş pilleri paralel bağladığında ise gerilim tek bir pilinkine eşit kalır ve akım pillere paylaşılır. Böylece lamba tek pilli devredeki kadar parlak yanar ama çok daha uzun süre dayanır. Unutma, paralel bağlama yalnızca özdeş pillerle yapılır."
    },
    {
      "type": "example",
      "title": "Ters takılan pil",
      "q": "1,5 V'luk dört özdeş pilden biri ters takılırsa devreye kaç volt sağlanır?",
      "a": "Düz üç pil: 1,5 · 3 = 4,5 V. Ters pil çıkarılır: 4,5 − 1,5 = 3 V.",
      "say": "Kumandaya ya da oyuncağa pil takarken birini ters çevirirsen ne olur? Ters bağlanan pilin gerilimi toplamdan çıkarılır. Dört tane bir buçuk voltluk pilden biri tersse düz takılan üç pil dört buçuk volt verir, ters olan bir buçuk volt götürür ve geriye üç volt kalır."
    },
    {
      "type": "bullets",
      "title": "Elektrik neden tehlikeli?",
      "items": [
        "Belirleyici olan: vücuttan geçen akım",
        "Islak ya da terli deride direnç çok küçük",
        "Aynı gerilimde çok daha büyük akım",
        "Aşırı akım kabloyu ısıtır, yangın çıkarabilir"
      ],
      "say": "Elektrik çarpmasında tehlikeyi belirleyen, vücudundan geçen akımdır. Deri ıslak ya da terliyken vücut direnci çok daha küçüktür, bu yüzden aynı gerilimde çok daha büyük akım geçer ve banyolar en riskli yerlerdir. Bir kablodan taşıyabileceğinden fazla akım geçerse kablo ısınır, kılıfı erir ve yangın çıkabilir."
    },
    {
      "type": "bullets",
      "title": "Korunma önlemleri",
      "items": [
        "Sigorta: aşırı akımda devreyi keser",
        "Kaçak akım rölesi: kaçağı algılayıp keser",
        "Çoklu prize çok sayıda cihaz takma",
        "Islak elle prize ve fişe dokunma",
        "Çarpılana çıplak elle dokunma, akımı kes"
      ],
      "say": "Sigorta, devreden izin verilenden büyük akım geçince devreyi keserek kabloları ve evi korur. Kaçak akım rölesi giden ve dönen akımı karşılaştırır, akımın bir kısmı insan üzerinden kaçarsa devreyi çok kısa sürede keser. Çoklu prize çok sayıda güçlü cihaz takma, çünkü paralel bağlı her yeni cihaz hattın akımını artırır."
    },
    {
      "type": "compare",
      "title": "Kaçağı olan buzdolabı",
      "left": {
        "label": "Topraksız",
        "items": [
          "Akımın tek yolu insan",
          "Kaçak akımın tamamı insandan geçer",
          "Ciddi çarpılma tehlikesi"
        ]
      },
      "right": {
        "label": "Topraklı",
        "items": [
          "İnsan ve toprak hattı paralel",
          "Akımın çoğu toprak hattından geçer",
          "İnsandan çok küçük akım geçer"
        ]
      },
      "say": "Topraklama, cihazın metal gövdesini direnci çok küçük bir iletkenle toprağa bağlamaktır. Yalıtımı bozulmuş bir buzdolabı topraksızsa gövdeye dokunduğunda akımın toprağa gidebileceği tek yol sen olursun. Topraklıysa sen ve toprak hattı paralel iki kol olursunuz; akım dirençle ters orantılı paylaşıldığından neredeyse tamamı toprak hattından geçer."
    },
    {
      "type": "example",
      "title": "Topraklama hesabı",
      "q": "Vücut direnci 2000 Ω, toprak hattı 0,5 Ω ve bu hattan 4 A geçiyor. Kişiden kaç mA geçer?",
      "a": "Paralel kolların gerilimi eşit: V = 4 · 0,5 = 2 V. Kişiden: I = 2 / 2000 = 0,001 A = 1 mA.",
      "say": "Toprak hattının direnci yarım ohm ve içinden dört amper geçiyorsa hattın uçları arasındaki gerilim iki volttur. İnsan bu hatla paralel olduğu için onun uçlarında da iki volt vardır. Vücut direnci iki bin ohm ise kişiden yalnızca binde bir amper, yani bir miliamper akım geçer."
    },
    {
      "type": "summary",
      "title": "Özetle",
      "items": [
        "Seri: gerilimler toplanır, ters pil çıkarılır",
        "Paralel (özdeş): gerilim aynı, piller uzun dayanır",
        "Tehlikeyi vücuttan geçen akım belirler",
        "Sigorta aşırı akıma, röle kaçağa karşı korur",
        "Topraklama ve paratoner yükü toprağa iletir"
      ],
      "say": "Seri bağlamada gerilimler toplanır, ters takılan pilin gerilimi çıkarılır; özdeş pilleri paralel bağlarsan gerilim değişmez ama piller daha uzun dayanır. Çarpılmada belirleyici olan vücuttan geçen akımdır ve sigorta ile kaçak akım rölesi seni korur. Son olarak topraklama kaçak akımı, binaların tepesindeki paratoner ise yıldırımın yükünü güvenle toprağa iletir."
    }
  ]
});

TYT.topic({
  "unit": "fiz-10-u4",
  "id": "fiz-dalgalar",
  "title": "Dalgalar: Yay, Su ve Ses Dalgaları",
  "minutes": 50,
  "level": 2,
  "freq": 3,
  "summary": "Dalganın temel kavramlarını, v = λ · f bağıntısını, yay ve su dalgalarında yansıma ve kırılmayı, ses dalgalarının özelliklerini ve yankı hesaplarını öğreneceksin.",
  "goals": [
    "Dalgaları titreşim doğrultusuna ve ortam gereksinimine göre sınıflandırır.",
    "Dalga hızı, frekans, periyot ve dalga boyu arasındaki ilişkiyi kullanarak hesap yapar.",
    "Yay ve su dalgalarında yansımanın ve ortam değişiminin etkilerini yorumlar.",
    "Sesin yüksekliğini, şiddetini ve tınısını ilgili dalga özellikleriyle ilişkilendirir."
  ],
  "outcomes": [
    {
      "code": "FİZ.10.4.1",
      "text": "Periyodik hareketlere ilişkin deneyimlerini yansıtabilme"
    },
    {
      "code": "FİZ.10.4.2",
      "text": "Dalgaların temel kavramlarına ilişkin operasyonel tanımlama yapabilme"
    },
    {
      "code": "FİZ.10.4.3",
      "text": "Dalgaları özelliklerine göre sınıflandırabilme"
    },
    {
      "code": "FİZ.10.4.4",
      "text": "Dalgaların yayılma süratini etkileyen etmenlere ilişkin bilimsel gözleme dayalı tahmin yapabilme"
    }
  ],
  "sections": [
    {
      "h": "Dalga ve temel kavramlar",
      "body": "Dalga, bir ortamda oluşan titreşimin **enerjiyi madde taşımadan** iletmesidir. Ortamın tanecikleri olduğu yerde titreşir; ilerleyen şey enerjidir. Tek bir sarsıntıyla oluşan dalgaya **atma**, sürekli tekrarlanan titreşimlerin oluşturduğu dalgaya **periyodik dalga** denir.\n\n- **Mekanik dalgalar** ilerlemek için maddesel ortama ihtiyaç duyar (yay, su, ses dalgaları). **Elektromanyetik dalgalar** boşlukta da ilerler (ışık, radyo dalgaları).\n- **Enine dalgada** tanecikler yayılma doğrultusuna dik titreşir (gergin ipteki dalga, ışık). **Boyuna dalgada** tanecikler yayılma doğrultusunda titreşir (ses, sarmal yayda sıkışma–seyrelme).\n\nTemel büyüklükler: **genlik** (denge konumundan en büyük uzaklık; dalganın taşıdığı enerjiyle ilgilidir), **dalga boyu** λ (ardışık iki tepe arası uzaklık), **periyot** T (bir tam titreşim süresi), **frekans** f (1 saniyedeki titreşim sayısı, birimi hertz).\n\n`f = 1 / T` ve `v = λ · f = λ / T`\n\n> Kritik kural: Frekansı **kaynak**, hızı **ortam** belirler. Dalga başka bir ortama geçince frekansı değişmez; hızı ve dalga boyu değişir."
    },
    {
      "h": "Yay dalgaları",
      "body": "Gergin bir yayda atmanın hızı yalnızca ortamın özelliklerine bağlıdır: Yay ne kadar **gergin** ise hız o kadar büyük, birim uzunluğunun kütlesi ne kadar **büyük** ise hız o kadar küçüktür. Genlik ve frekans hızı değiştirmez.\n\n- **Sabit uçtan yansıyan** atma **ters dönerek** geri gelir (tepe çukur olur).\n- **Serbest uçtan yansıyan** atma **aynı yönde** geri gelir.\n- Hafif yaydan ağır yaya geçişte iletilen atma düz, yansıyan atma ters olur; ağır yaydan hafif yaya geçişte ikisi de düz olur.\n\nİki atma karşılaştığında genlikleri cebirsel olarak toplanır (girişim); karşılaşmadan sonra her biri biçimini değiştirmeden yoluna devam eder."
    },
    {
      "h": "Su dalgaları",
      "body": "Su dalgaları dalga leğeninde incelenir. Su dalgalarının hızı **derinliğe** bağlıdır: Derin suda hızlı, sığ suda yavaştır. Dalga derin bölgeden sığ bölgeye geçince hızı ve dalga boyu azalır, frekansı değişmez; dalgalar sınıra eğik gelirse doğrultuları da değişir, yani **kırılır**. Kıyıya yaklaşan dalgaların kıyıya paralel hâle gelmesi bu yüzdendir.\n\nDüz bir engelden yansımada gelme açısı yansıma açısına eşittir. Dalga leğenine yukarıdan ışık tutulduğunda dalga tepeleri parlak, çukurlar karanlık çizgiler olarak görülür; ardışık iki parlak çizgi arasındaki uzaklık bir dalga boyudur."
    },
    {
      "h": "Ses dalgaları",
      "body": "Ses, titreşen cisimlerin oluşturduğu **boyuna ve mekanik** bir dalgadır; boşlukta yayılmaz, bu yüzden uzayda ses duyulmaz. Ses genellikle katılarda en hızlı, gazlarda en yavaş yayılır; havadaki hızı yaklaşık 340 m/s'dir ve hava ısındıkça artar.\n\n| Ses özelliği | Bağlı olduğu dalga özelliği | Günlük karşılığı |\n| --- | --- | --- |\n| Yükseklik | Frekans | İnce ya da kalın ses |\n| Şiddet | Genlik | Gür ya da zayıf ses (desibel) |\n| Tını | Dalga biçimi | Sesin kaynağını tanımamız |\n\n> Dikkat: Fizikte yüksek ses **ince** sestir (frekansı büyüktür). Günlük dildeki “sesi yükselt” isteği aslında şiddeti artırmaktır.\n\nİnsan kulağı yaklaşık 20 Hz ile 20.000 Hz arasındaki sesleri duyar. Daha yüksek frekanslara **ultrases** (yarasa, yunus, ultrason görüntüleme, sonar), daha düşük frekanslara **infrases** (deprem, fil) denir. Sesin bir engelden yansıyıp geri gelmesine **yankı** denir; ses gidip geri döndüğü için engelin uzaklığı `d = v · t / 2` ile bulunur."
    }
  ],
  "keyPoints": [
    "Dalga enerji taşır, madde taşımaz.",
    "f = 1 / T; v = λ · f.",
    "Frekansı kaynak, hızı ortam belirler; ortam değişince frekans değişmez.",
    "Yay dalgası sabit uçtan ters, serbest uçtan düz yansır.",
    "Su dalgaları derin suda hızlı, sığ suda yavaştır.",
    "Ses boyuna ve mekanik bir dalgadır; boşlukta yayılmaz, katılarda daha hızlıdır.",
    "Yükseklik frekansa, şiddet genliğe, tını dalga biçimine bağlıdır.",
    "Yankıda engelin uzaklığı d = v · t / 2."
  ],
  "pitfalls": [
    "Dalga başka ortama geçince frekansının da değiştiğini sanmak.",
    "Yay dalgasının hızının genliğe ya da frekansa bağlı olduğunu düşünmek.",
    "Sesin yüksekliği ile şiddetini karıştırmak.",
    "Yankı sorularında toplam süreyi ikiye bölmeyi unutmak.",
    "Ses dalgasını enine dalga sanmak."
  ],
  "examples": [
    {
      "q": "Bir öğrenci bir uçurumun karşısında bağırıyor ve yankıyı 3 saniye sonra duyuyor. Sesin havadaki hızı 340 m/s ise uçurum kaç metre uzaktadır?",
      "a": "Ses uçuruma gidip geri döndüğü için toplam yol 2d'dir:\n\n`2d = v · t = 340 · 3 = 1020 m`\n\n`d = 1020 / 2 = 510 m`"
    },
    {
      "q": "Frekansı 500 Hz olan bir ses dalgası havadan (340 m/s) suya (1500 m/s) geçiyor. Her iki ortamdaki dalga boyunu bul.",
      "a": "Frekansı kaynak belirlediği için ortam değişince frekans değişmez: f = 500 Hz.\n\n- Havada: `λ = v / f = 340 / 500 = 0,68 m`\n- Suda: `λ = 1500 / 500 = 3 m`\n\nSuda hız arttığı için dalga boyu da aynı oranda artmıştır."
    }
  ],
  "quiz": [
    {
      "q": "Frekansı 50 Hz olan bir dalganın dalga boyu 4 m'dir. Dalganın yayılma hızı kaç m/s'dir?",
      "choices": [
        "12,5",
        "200",
        "54",
        "0,08",
        "46"
      ],
      "answer": 1,
      "why": "v = λ · f = 4 · 50 = 200 m/s. 12,5 frekansı dalga boyuna bölenlerin, 0,08 ise dalga boyunu frekansa bölenlerin bulduğu değerdir."
    },
    {
      "q": "Bir iskelede duran gözlemci, dalga tepelerinin iskeleye her 2 saniyede bir ulaştığını ve ardışık iki dalga tepesi arasındaki uzaklığın 6 m olduğunu görüyor. Dalgaların yayılma hızı kaç m/s'dir?",
      "choices": [
        "12",
        "6",
        "0,33",
        "1,5",
        "3"
      ],
      "answer": 4,
      "why": "Periyot T = 2 s, dalga boyu λ = 6 m. v = λ / T = 6 / 2 = 3 m/s. 12 değeri dalga boyunu periyotla çarpanların bulduğu sonuçtur."
    },
    {
      "q": "Derin bölgeden sığ bölgeye geçen su dalgaları için aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Hızı azalır, dalga boyu kısalır, frekansı değişmez.",
        "Hızı artar, dalga boyu uzar, frekansı değişmez.",
        "Hızı azalır, frekansı azalır, dalga boyu değişmez.",
        "Hızı değişmez, frekansı artar.",
        "Hızı, dalga boyu ve frekansı değişmez."
      ],
      "answer": 0,
      "why": "Su dalgaları sığ suda yavaşlar. Frekansı kaynak belirlediği için değişmez; v = λ · f olduğundan hız azalınca dalga boyu da kısalır."
    },
    {
      "q": "Bir öğrenci, bir ucu duvara sıkıca bağlı gergin bir yayın diğer ucunu hızla yukarı aşağı oynatarak tepesi yukarıda olan bir atma oluşturuyor. Atma duvardan yansıdıktan sonra nasıl görünür?",
      "choices": [
        "Tepesi yukarıda ve genliği büyümüş olarak geri döner.",
        "Hiç yansımaz, duvarda söner.",
        "Ters dönmüş olarak, yani tepesi aşağıda geri döner.",
        "Tepesi yukarıda ve hızı artmış olarak geri döner.",
        "Dalga boyu iki katına çıkmış olarak geri döner."
      ],
      "answer": 2,
      "why": "Duvara bağlı uç sabit uçtur; sabit uçtan yansıyan atma ters döner. Aynı yayda ilerlediği için hızı değişmez."
    },
    {
      "q": "Bir gemideki sonar cihazı deniz tabanına doğru ses dalgası gönderiyor ve yankıyı 4 saniye sonra alıyor. Sesin deniz suyundaki hızı 1500 m/s ise deniz tabanı kaç metre derindedir?",
      "choices": [
        "6000",
        "1500",
        "375",
        "3000",
        "750"
      ],
      "answer": 3,
      "why": "Ses tabana gidip geri döner: d = v · t / 2 = 1500 · 4 / 2 = 3000 m. 6000 m, süreyi ikiye bölmeyi unutanların bulduğu değerdir."
    },
    {
      "q": "Bir müzik öğretmeni aynı notayı önce kemanla, sonra flütle aynı şiddette çalıyor. Öğrenciler iki sesi aynı yükseklikte duymalarına rağmen hangi çalgının çalındığını ayırt edebiliyor. Bunu sağlayan ses özelliği ve bu özelliğin bağlı olduğu dalga niteliği hangisidir?",
      "choices": [
        "Yükseklik – frekans",
        "Şiddet – genlik",
        "Yükseklik – genlik",
        "Tını – dalga biçimi",
        "Şiddet – dalga boyu"
      ],
      "answer": 3,
      "why": "Aynı nota aynı frekans, aynı şiddet aynı genlik demektir. Çalgıları ayırt etmemizi sağlayan, dalga biçimine bağlı olan tınıdır."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Dalgalar",
      "subtitle": "Yay, su ve ses",
      "say": "Merhaba! Denizdeki dalgalar, gitarın titreyen teli ve konuştuğumuzda çıkan ses aynı fiziğe dayanır. Hepsi dalgadır ve hepsi enerjiyi madde taşımadan iletir. Bu derste dalganın temel kavramlarını, yay, su ve ses dalgalarını öğreneceğiz."
    },
    {
      "type": "compare",
      "title": "Dalga türleri",
      "left": {
        "label": "Enine",
        "items": [
          "Titreşim yayılmaya dik",
          "Gergin ip, ışık"
        ]
      },
      "right": {
        "label": "Boyuna",
        "items": [
          "Titreşim yayılma yönünde",
          "Ses, sarmal yayda sıkışma"
        ]
      },
      "say": "Enine dalgalarda tanecikler dalganın ilerleme yönüne dik titreşir; gergin ipte oluşan dalga buna örnektir. Boyuna dalgalarda ise tanecikler ilerleme yönünde ileri geri titreşir; ses boyuna bir dalgadır. Ses gibi mekanik dalgalar boşlukta yayılamaz."
    },
    {
      "type": "formula",
      "title": "Dalga denklemi",
      "formula": "v = λ · f",
      "note": "f = 1 / T",
      "say": "Dalganın hızı, dalga boyu ile frekansın çarpımına eşittir. Frekans, periyodun tersidir. En önemli kural şudur: Frekansı kaynak belirler, hızı ortam belirler. Dalga başka bir ortama geçerse frekans aynı kalır, hız ve dalga boyu değişir."
    },
    {
      "type": "compare",
      "title": "Yayda yansıma",
      "left": {
        "label": "Sabit uç",
        "items": [
          "Atma ters döner",
          "Tepe çukur olur"
        ]
      },
      "right": {
        "label": "Serbest uç",
        "items": [
          "Atma düz döner",
          "Tepe tepe kalır"
        ]
      },
      "say": "Gergin yayın ucu duvara sabitlenmişse yansıyan atma ters döner. Uç serbestse atma aynı yönde geri gelir. Yaydaki dalganın hızı yalnızca yayın gerginliğine ve birim uzunluğunun kütlesine bağlıdır, genliğe bağlı değildir."
    },
    {
      "type": "bullets",
      "title": "Su dalgaları",
      "items": [
        "Derin suda hızlı, sığda yavaş",
        "Derinden sığa: hız ve λ azalır",
        "Frekans değişmez",
        "Eğik gelişte kırılma"
      ],
      "say": "Su dalgalarının hızı derinliğe bağlıdır. Derin bölgeden sığ bölgeye geçen dalga yavaşlar ve dalga boyu kısalır. Frekansı ise değişmez. Kıyıya yaklaşan dalgaların kıyıya paralel hâle gelmesi bu kırılmanın sonucudur."
    },
    {
      "type": "compare",
      "title": "Sesin özellikleri",
      "left": {
        "label": "Ses özelliği",
        "items": [
          "Yükseklik",
          "Şiddet",
          "Tını"
        ]
      },
      "right": {
        "label": "Bağlı olduğu",
        "items": [
          "Frekans (ince–kalın)",
          "Genlik (gür–zayıf)",
          "Dalga biçimi"
        ]
      },
      "say": "Fizikte sesin yüksekliği frekansla ilgilidir; yüksek ses ince sestir. Sesin şiddeti ise genlikle ilgilidir. Aynı notayı çalan keman ile flütü tınılarından ayırt ederiz. Günlük dilde sesi yükselt dediğimizde aslında şiddeti artırmayı kastederiz."
    },
    {
      "type": "example",
      "title": "Yankı",
      "q": "Yankı 3 s sonra duyuluyor (ses hızı 340 m/s). Uçurum kaç m uzakta?",
      "a": "d = 340 · 3 / 2 = 510 m",
      "say": "Ses uçuruma gidip geri geldiği için toplam süreyi ikiye bölmeliyiz. Üç yüz kırkı üçle çarparsak bin yirmi metre buluruz. Bu gidiş dönüş yoludur; yarısı olan beş yüz on metre uçurumun uzaklığıdır."
    },
    {
      "type": "summary",
      "title": "Akılda kalsın",
      "items": [
        "Dalga enerji taşır, madde taşımaz",
        "v = λ · f, frekansı kaynak belirler",
        "Sabit uç ters, serbest uç düz",
        "Yükseklik frekans, şiddet genlik"
      ],
      "say": "Özetleyelim: Dalga enerji taşır. Hızı ortam, frekansı kaynak belirler. Yay dalgası sabit uçtan ters yansır. Sesin yüksekliği frekansa, şiddeti genliğe bağlıdır. Şimdi mini teste geç!"
    }
  ]
});

TYT.topic({
  "unit": "fiz-10-u4",
  "id": "fiz-su-dalgalari-deprem",
  "title": "Su Dalgalarında Yansıma ve Kırılma, Rezonans ve Deprem",
  "minutes": 45,
  "level": 2,
  "freq": 2,
  "summary": "Su dalgalarının düz engelden yansımasını, derin ve sığ bölgeler arasında kırılmasını, rezonansı ve depremin temel kavramlarını öğreneceksin; binaları depremden korumaya yönelik fikirleri fizikle yorumlayacaksın.",
  "goals": [
    "Su dalgalarının düz engelden yansımasında gelme ve yansıma açıları arasında ilişki kurar.",
    "Derinlik değişiminin su dalgalarının sürati, dalga boyu ve yayılma doğrultusu üzerindeki etkisine ilişkin genelleme yapar.",
    "Rezonansı doğal titreşim frekansıyla açıklar ve günlük hayattan örneklerle ilişkilendirir.",
    "Odak noktası, merkez üssü, depremin büyüklüğü ve şiddeti kavramlarını ayırt eder; rezonans üzerinden depreme yönelik çıkarımlar yapar.",
    "Depremin etkilerini azaltmaya yönelik bir model önerir ve geliştirir."
  ],
  "outcomes": [
    {
      "code": "FİZ.10.4.5",
      "text": "Su dalgalarında yansıma ve kırılma ile ilgili tümevarımsal akıl yürütebilme"
    },
    {
      "code": "FİZ.10.4.6",
      "text": "Rezonans ve depreme ilişkin kavramlar üzerinden depremi sorgulayabilme"
    },
    {
      "code": "FİZ.10.4.7",
      "text": "Depremle ilgili bilimsel model oluşturabilme"
    }
  ],
  "sections": [
    {
      "h": "Düz engelden yansıma ve yankı",
      "body": "Dalga leğeninde bir cetvelle suya vurursan **doğrusal dalgalar** oluşur. Dalga tepelerini paralel çizgilerle, yayılma doğrultusunu bu çizgilere dik bir okla gösterirsin. Leğene üstten ışık tutulursa altındaki ekranda tepeler parlak, çukurlar karanlık çizgiler olarak görünür; ardışık iki parlak çizgi arası bir dalga boyudur.\n\nDalga düz bir engele çarpınca geri döner; buna **yansıma** denir.\n\n`gelme açısı = yansıma açısı`\n\nAçılar engelin **normaline** (engele dik çizgiye) göre ölçülür. Gelen tepelerin engelle yaptığı açı, yayılma doğrultusunun normalle yaptığı açıya eşittir. Dik gelen dalga kendi üzerinden geri döner. Ortam değişmediği için yansımada sürat, dalga boyu ve frekans değişmez.\n\nSesin bir engelden yansıyıp ilk sesten ayrı olarak yeniden duyulmasına **yankı** denir; vadide bağırınca sesini geri duyman bundandır. Mimar Sinan, Süleymaniye Camii'nde kubbenin biçimi ve kubbeye yerleştirdiği içi boş küplerle sesin yansımasını denetlemiş, sesin her yerden net duyulmasını sağlamıştır."
    },
    {
      "h": "Derinlik değişince kırılma",
      "body": "Su dalgalarının sürati **derinliğe** bağlıdır: Derin suda daha büyük, sığ suda daha küçüktür. Leğene cam levha koyarak sığ bölge oluşturursan şunları gözlersin:\n\n| Geçiş | Sürat | Dalga boyu | Frekans | Doğrultu |\n| --- | --- | --- | --- | --- |\n| Derinden sığa | azalır | azalır | değişmez | normale yaklaşır |\n| Sığdan derine | artar | artar | değişmez | normalden uzaklaşır |\n\nFrekansı dalgayı üreten **kaynak** belirler; ortam değişse de frekans ve periyot aynı kalır. `v = λ · f` bağıntısında f sabit olduğundan sürat azalınca dalga boyu da aynı oranda azalır; sığ bölgede tepeler sıklaşır.\n\nSınıra eğik gelen dalganın doğrultusunun değişmesine **kırılma** denir. Sınıra **dik** gelen dalga kırılmaz; doğrultusu aynı kalır, yalnızca sürati ve dalga boyu değişir.\n\n> Genelleme: Sürat hangi bölgede büyükse yayılma doğrultusunun normalle yaptığı açı da o bölgede büyüktür.\n\nKıyıya eğik yaklaşan deniz dalgalarının sığ suda yavaşlayıp kıyıya neredeyse paralel hâle gelmesi de bu yüzdendir."
    },
    {
      "h": "Rezonans: doğru anda itmek",
      "body": "Her sistemin, kendi hâline bırakıldığında titreştiği bir **doğal titreşim frekansı** vardır. Sistem bu frekansa eşit frekanslı periyodik bir etkiyle zorlanırsa her itme sistemin enerjisini artırır ve sistem **büyük genlikle** titreşir. Bu olaya **rezonans** denir.\n\n- Salıncağı her salınımda doğru anda itersen küçük itmelerle büyük salınım elde edersin.\n- Ses kutuları üzerindeki frekansları aynı iki diyapazondan biri titreştirilince diğeri de titreşmeye başlar; frekanslar farklıysa bu olmaz.\n- Askerler köprüden geçerken uygun adım yürümez; adımların ritmi köprünün doğal frekansına denk gelirse köprü tehlikeli genlikte salınabilir.\n\n> Dikkat: Rezonansta büyüyen şey **genliktir**; frekans artmaz."
    },
    {
      "h": "Deprem kavramları: odak, merkez üssü, büyüklük ve şiddet",
      "body": "**Deprem**, yer kabuğunda biriken enerjinin çoğunlukla bir fay boyunca aniden açığa çıkması ve dalgalar hâlinde yayılarak yeryüzünü sarsmasıdır.\n\n- **Odak noktası:** Depremin yerin içinde başladığı, enerjinin ilk açığa çıktığı nokta.\n- **Merkez üssü:** Odak noktasının tam üstünde, yeryüzünde odağa en yakın nokta.\n\n| Özellik | Büyüklük | Şiddet |\n| --- | --- | --- |\n| Neyi anlatır? | Açığa çıkan enerjiyi | Bir yerdeki etkiyi ve hasarı |\n| Kaç değer? | Her deprem için tek | Yerden yere değişir |\n| Gösterim | Sayı (ör. 7,7) | Roma rakamı (I–XII) |\n\nŞiddet; merkez üssüne uzaklığa, odak derinliğine, zemin türüne ve yapıların dayanıklılığına göre değişir."
    },
    {
      "h": "Binalar, rezonans, sismograf ve izolatör",
      "body": "Binaların da doğal titreşim frekansı vardır; genel olarak bina yükseldikçe doğal frekansı küçülür. Deprem dalgalarının baskın frekansı binanın doğal frekansına yakınsa **rezonans** oluşur, bina büyük genlikle salınır ve hasar artar. Aynı depremde farklı yükseklikteki binaların farklı hasar görmesinin bir nedeni budur.\n\n- **Sismograf:** Yere sabitlenen gövde sarsıntıyla birlikte hareket ederken askıdaki ağır kütle eylemsizliği nedeniyle neredeyse yerinde kalır; aradaki göreli hareket kaydedilir. Bu kayda **sismogram** denir.\n- **Sismik izolatör:** Binanın temeli ile üst yapısı arasına konan, yatayda esnek elemanlardır; yaygın bir türü kauçuk ve çelik katmanlardan oluşur. Binanın doğal frekansını düşürerek depremin baskın frekansından uzaklaştırır ve sarsıntının binaya aktarılmasını azaltır."
    },
    {
      "h": "Depremle ilgili model kurmak",
      "body": "Maarif programı senden depremle ilgili bir **model** önermeni ve onu geliştirmeni bekler. Basit bir örnek:\n\n1. Bir tepsiyi sarsma tablası yap; üzerine farklı yükseklikte maket binalar koy.\n2. Tepsiyi farklı ritimlerle salla. Bir maketin belirli bir ritimde diğerlerinden çok daha fazla sallanması rezonansı gösterir.\n3. Bir maketin altına bilye ya da kauçuk parçalar koyarak izolatör ekle.\n4. Yalnızca taban türünü değiştir; maketi ve sallama ritmini sabit tut. Sonuçlara göre modelini geliştir.\n\n> TYT'de: Bir deney betimlenir; değişkenleri belirlemen ve gözlemden genelleme yapman istenir."
    }
  ],
  "keyPoints": [
    "Yansımada gelme açısı yansıma açısına eşittir; açılar engelin normaline göre ölçülür.",
    "Dalga tepesinin engelle yaptığı açı, yayılma doğrultusunun normalle yaptığı açıya eşittir.",
    "Yankı, sesin bir engelden yansıyıp ilk sesten ayrı olarak yeniden duyulmasıdır.",
    "Su dalgaları derin suda hızlı, sığ suda yavaştır; derinden sığa geçişte sürat ve dalga boyu azalır, frekans değişmez.",
    "Derinden sığa eğik geçen dalga normale yaklaşır, sığdan derine geçen normalden uzaklaşır; sınıra dik gelen dalga kırılmaz.",
    "Rezonans: Sistem, doğal titreşim frekansına eşit frekansla zorlanınca büyük genlikle titreşir.",
    "Odak noktası yerin içindedir; merkez üssü yeryüzünde, odağın tam üstündedir.",
    "Büyüklük açığa çıkan enerjiyle ilgilidir ve tektir; şiddet bir yerdeki etkidir ve yerden yere değişir.",
    "Sismik izolatör binanın doğal frekansını düşürür ve sarsıntının binaya aktarılmasını azaltır."
  ],
  "pitfalls": [
    "Açıyı engelin kendisinden ölçmek: Gelme ve yansıma açıları normale göre ölçülür. Dalga tepesiyle engel arasındaki açı ise doğrultuyla normal arasındaki açıya eşittir; ikisini karıştırma.",
    "Kırılmada frekansın da değiştiğini sanmak: Frekansı kaynak belirler; derinden sığa geçişte sürat ve dalga boyu (eğik gelişte doğrultu da) değişir.",
    "Sınıra dik gelen dalganın hiç değişmediğini düşünmek: Doğrultusu aynı kalır ama sürati ve dalga boyu değişir.",
    "Büyüklük ile şiddeti karıştırmak: Bir depremin büyüklüğü tektir; şiddeti ise merkez üssüne uzaklığa ve zemine göre yerden yere değişir.",
    "Rezonansta frekansın büyüdüğünü sanmak: Büyüyen şey genliktir.",
    "Merkez üssünü yerin içindeki nokta sanmak: Yerin içindeki nokta odaktır; merkez üssü yeryüzündedir."
  ],
  "examples": [
    {
      "q": "Doğrusal su dalgalarının tepeleri, düz bir engele engelle 35° açı yapacak biçimde geliyor. Gelme açısı kaç derecedir? Yansıyan dalga tepeleri engelle kaç derecelik açı yapar?",
      "a": "1. Dalga tepeleri yayılma doğrultusuna, engel de normaline diktir. Bu yüzden tepelerin engelle yaptığı açı, doğrultunun normalle yaptığı açıya eşittir: Gelme açısı 35°.\n2. Yansıma yasasına göre yansıma açısı = gelme açısı = 35°.\n3. Aynı ilişkiyle yansıyan tepeler de engelle 35° açı yapar.\n\n> Dikkat: Yayılma doğrultusunun engelle yaptığı açı 90° − 35° = 55° olur; bunu gelme açısıyla karıştırma."
    },
    {
      "q": "Dalga leğeninin derin bölgesinde üretilen doğrusal dalgalar sığ bölgeye geçiyor. Derin bölgede ekrandaki ardışık iki parlak çizgi arası 4 cm, dalgaların sürati 20 cm/s'dir. Sığ bölgede dalga boyu 3 cm ölçülüyor. Dalgaların frekansı ve sığ bölgedeki sürati kaçtır?",
      "a": "1. Derin bölgede `f = v / λ = 20 / 4 = 5 Hz`.\n2. Frekansı kaynak belirlediği için sığ bölgede de f = 5 Hz'dir.\n3. Sığ bölgede `v = λ · f = 3 · 5 = 15 cm/s`.\n4. Kontrol: Sığ bölgede sürat 20 cm/s'den 15 cm/s'ye azalmıştır; bu, su dalgalarının sığ suda yavaşladığı bilgisiyle uyumludur. Dalgalar sınıra eğik gelseydi doğrultuları normale yaklaşırdı."
    },
    {
      "q": "Büyüklüğü 6,8 olan bir depremden sonra merkez üssüne 10 km uzaklıktaki A kentinde birçok binada ağır hasar, 150 km uzaklıktaki B kentinde ise yalnızca asılı eşyaların sallandığı gözleniyor. Depremin büyüklüğü iki kentte farklı mıdır? Şiddet hangi kentte daha büyüktür?",
      "a": "1. Büyüklük, depremde açığa çıkan enerjiyle ilgilidir ve her deprem için tek bir değerdir. Bu yüzden iki kent için de büyüklük 6,8'dir.\n2. Şiddet, depremin bir yerdeki etkisidir. A'da hasar çok daha fazla olduğundan şiddet A'da daha büyüktür.\n3. Bunun bir nedeni A'nın merkez üssüne daha yakın olmasıdır. Odak derinliği, zemin türü ve yapıların dayanıklılığı da şiddeti etkiler."
    }
  ],
  "quiz": [
    {
      "q": "Bir öğrenci dalga leğeninin bir bölümüne cam levha koyarak orayı sığlaştırıyor. Aynı kaynaktan üretilen doğrusal dalgalar derin bölgeden sığ bölgeye geçiyor. Öğrenci, leğenin altındaki ekranda ardışık parlak çizgiler arasındaki uzaklığı ve dalgaların süratini iki bölgede ölçüyor. Derin bölgedeki dalga boyu λ₁ ve sürat v₁, sığ bölgedeki dalga boyu λ₂ ve sürat v₂ olduğuna göre aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "λ₁ < λ₂ ve v₁ < v₂",
        "λ₁ = λ₂ ve v₁ > v₂",
        "λ₁ > λ₂ ve v₁ > v₂",
        "λ₁ > λ₂ ve v₁ < v₂",
        "λ₁ < λ₂ ve v₁ = v₂"
      ],
      "answer": 2,
      "why": "Su dalgaları derin suda daha hızlıdır, yani v₁ > v₂. Frekans kaynakla belirlenip değişmediğinden `v = λ · f` bağıntısına göre sürat azalınca dalga boyu da azalır: λ₁ > λ₂. Dalga boyunun aynı kaldığını ya da sığ bölgede arttığını söyleyen seçenekler bu ilişkiye aykırıdır."
    },
    {
      "q": "Dalga leğeninde doğrusal dalgalar düz bir engele çarpıyor. Bir öğrenci, gelen dalga tepelerinin engelle 25° açı yaptığını ölçüyor. Buna göre yansıyan dalgalarla ilgili aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Yansıma açısı 25° olur; yansıyan tepeler de engelle 25° açı yapar.",
        "Yansıma açısı 65° olur; yansıyan tepeler engelle 25° açı yapar.",
        "Yansıma açısı 25° olur; yansıyan tepeler engelle 65° açı yapar.",
        "Yansıma açısı 65° olur; yansıyan tepeler de engelle 65° açı yapar.",
        "Yansıma açısı 25° olur; yansıyan dalgaların dalga boyu gelenlerinkinden küçüktür."
      ],
      "answer": 0,
      "why": "Dalga tepeleri yayılma doğrultusuna, engel de normaline diktir; bu yüzden tepelerin engelle yaptığı 25°, gelme açısına eşittir. Yansıma açısı gelme açısına eşit olduğundan 25° olur ve yansıyan tepeler de engelle 25° açı yapar. 65°, yayılma doğrultusunun engelle yaptığı açıdır. Yansımada ortam değişmediği için dalga boyu da değişmez."
    },
    {
      "q": "Bir depremden sonra üç kentte yapılan gözlemler tabloda verilmiştir.\n\n| Kent | Merkez üssüne uzaklık | Gözlem |\n| --- | --- | --- |\n| K | 15 km | Pek çok binada ağır hasar |\n| L | 80 km | Duvarlarda çatlaklar |\n| M | 300 km | Asılı lambalar sallandı |\n\nBu tabloya göre aşağıdakilerden hangisi doğrudur?",
      "choices": [
        "Depremin büyüklüğü en büyük değerini K kentinde almıştır.",
        "Depremin şiddeti üç kentte de aynıdır.",
        "M kentinde hasar oluşmamasının nedeni depremin orada daha küçük büyüklükte olmasıdır.",
        "Depremin büyüklüğü tek bir değerdir; şiddeti ise K'den M'ye doğru azalmıştır.",
        "Depremin şiddeti merkez üssünden uzaklaştıkça artmıştır."
      ],
      "answer": 3,
      "why": "Büyüklük açığa çıkan enerjiyle ilgilidir ve her deprem için tektir; kentten kente değişmez. Şiddet ise bir yerdeki etkidir: Merkez üssüne en yakın K'de ağır hasar, en uzak M'de yalnızca hafif sallantı görüldüğüne göre şiddet K'den M'ye azalmıştır. Büyüklüğün kentlere göre değiştiğini söyleyen seçenekler iki kavramı karıştırır."
    },
    {
      "q": "Bir öğrenci günlük hayattan ve laboratuvardan aşağıdaki gözlemleri not ediyor. Bu gözlemlerden hangisi rezonansla açıklanır?",
      "choices": [
        "Vadide bağıran birinin kendi sesini kısa süre sonra yeniden duyması",
        "Salıncaktaki çocuğu her salınımda doğru anda iterek küçük itmelerle büyük salınım elde edilmesi",
        "Kıyıya eğik yaklaşan deniz dalgalarının sığ suda kıyıya neredeyse paralel hâle gelmesi",
        "Fırtınada şimşeğin, gök gürültüsünden önce görülmesi",
        "Dalga leğeninde düz engele çarpan dalgaların geri dönmesi"
      ],
      "answer": 1,
      "why": "Salıncağı doğal salınım frekansıyla aynı ritimde itmek, sistemi doğal frekansında zorlamaktır; genlik büyür, bu rezonanstır. Yankı ve dalgaların engelden geri dönmesi yansımayla, kıyıya paralelleşme kırılmayla, şimşeğin önce görülmesi ise ışığın sesten çok daha hızlı yayılmasıyla açıklanır."
    },
    {
      "q": "Bir öğrenci grubu, sarsma tablası üzerine özdeş iki maket bina yerleştiriyor. Maketlerden birini doğrudan tablaya yapıştırıyor, diğerinin altına kauçuk takozlar koyuyor. Tablayı aynı ritim ve genlikle sarstıklarında kauçuk takozlu maketin tepesinin çok daha az salındığını gözlüyorlar. Bu deneyden yapılabilecek en uygun çıkarım aşağıdakilerden hangisidir?",
      "choices": [
        "Kauçuk takozlar depremin büyüklüğünü azaltır.",
        "Kauçuk takozlar sarsma tablasının frekansını artırır.",
        "Maketlerin yüksekliği, salınım genliğini belirleyen tek etkendir.",
        "Kauçuk takozlu maket rezonansa daha kolay girer.",
        "Temel ile yapı arasındaki esnek katman, sarsıntının yapıya aktarılmasını azaltır."
      ],
      "answer": 4,
      "why": "Maketler özdeş, sarsma ritmi ve genliği aynı olduğundan tek fark taban türüdür. Esnek kauçuk katman sarsıntının yapıya aktarılmasını azaltmış, sismik izolatörün çalışma ilkesini modellemiştir. Bir yapı önlemi depremin büyüklüğünü ya da tablanın frekansını değiştirmez; yükseklik bu deneyde sabittir ve takozlu maket daha az salındığı için rezonansa daha kolay girdiği söylenemez."
    }
  ],
  "video": [
    {
      "type": "intro",
      "title": "Su Dalgaları, Rezonans ve Deprem",
      "subtitle": "Yansıma, kırılma, rezonans ve depremin fiziği",
      "say": "Merhaba! Bu derste su dalgalarının bir engelden nasıl yansıdığını ve derinlik değişince neden kırıldığını göreceksin. Sonra rezonansı, yani küçük itmelerin nasıl büyük salınımlara dönüşebildiğini öğreneceksin. En sonunda bu bilgileri depremle ve depreme dayanıklı binalarla ilişkilendireceğiz."
    },
    {
      "type": "formula",
      "title": "Düz engelden yansıma",
      "formula": "gelme açısı = yansıma açısı",
      "note": "Açılar engelin normaline göre ölçülür",
      "say": "Doğrusal su dalgaları düz bir engele çarptığında geri döner ve gelme açısı yansıma açısına eşit olur. Açıları her zaman engele dik çizdiğimiz normale göre ölçeriz. Dalga tepelerinin engelle yaptığı açı da bu açıya eşittir, o yüzden soruda hangi açının verildiğine dikkat et. Sesin bir engelden yansıyıp ayrıca duyulmasına da yankı diyoruz."
    },
    {
      "type": "compare",
      "title": "Derinlik değişince ne olur?",
      "left": {
        "label": "Derinden sığa",
        "items": [
          "Sürat azalır",
          "Dalga boyu azalır",
          "Frekans değişmez",
          "Doğrultu normale yaklaşır"
        ]
      },
      "right": {
        "label": "Sığdan derine",
        "items": [
          "Sürat artar",
          "Dalga boyu artar",
          "Frekans değişmez",
          "Doğrultu normalden uzaklaşır"
        ]
      },
      "say": "Su dalgaları derin suda hızlı, sığ suda yavaştır. Derinden sığa geçen dalganın sürati ve dalga boyu azalır, eğik geldiyse doğrultusu normale yaklaşır. Sığdan derine geçerken bunların hepsi tersine döner. Frekansı kaynak belirlediği için iki durumda da frekans değişmez; sınıra dik gelen dalga ise kırılmadan geçer."
    },
    {
      "type": "bullets",
      "title": "Rezonans",
      "items": [
        "Her sistemin doğal titreşim frekansı vardır",
        "Aynı frekansla zorlanırsa genlik büyür",
        "Salıncağı doğru anda itmek",
        "Aynı frekanslı iki diyapazon"
      ],
      "say": "Her sistemin kendine özgü bir doğal titreşim frekansı vardır. Sistemi tam bu frekansla zorlarsan genliği giderek büyür; buna rezonans denir. Salıncağı her seferinde doğru anda itmek ya da aynı frekanslı iki diyapazondan birini titreştirince diğerinin de titreşmeye başlaması bunun en bilinen örnekleridir."
    },
    {
      "type": "compare",
      "title": "Büyüklük ve şiddet",
      "left": {
        "label": "Büyüklük",
        "items": [
          "Açığa çıkan enerjiyle ilgili",
          "Her deprem için tek değer",
          "Sayıyla gösterilir, ör. 7,7"
        ]
      },
      "right": {
        "label": "Şiddet",
        "items": [
          "Bir yerdeki etki ve hasar",
          "Yerden yere değişir",
          "Roma rakamıyla gösterilir, I–XII"
        ]
      },
      "say": "Depremin yerin içinde başladığı noktaya odak, onun tam üstündeki yeryüzü noktasına merkez üssü denir. Büyüklük açığa çıkan enerjiyle ilgilidir ve her deprem için tek bir değerdir. Şiddet ise depremin bir yerdeki etkisidir; merkez üssüne uzaklığa ve zemine göre yerden yere değişir."
    },
    {
      "type": "bullets",
      "title": "Binalar, sismograf ve izolatör",
      "items": [
        "Frekanslar yakınsa rezonans: hasar artar",
        "Sismograf: askıdaki kütle yerinde kalır",
        "İzolatör: binanın doğal frekansını düşürür",
        "Model: tepsi ve maketlerle dene"
      ],
      "say": "Binaların da doğal frekansı vardır; deprem dalgaları bu frekansa yakınsa rezonans oluşur ve hasar artar. Sismografta askıdaki ağır kütle eylemsizliği yüzünden neredeyse yerinde kalır, böylece sarsıntı kaydedilir. Sismik izolatör ise binanın doğal frekansını düşürür ve sarsıntının binaya geçmesini azaltır. Sen de bir tepsi ve maket binalarla böyle bir model kurup geliştirebilirsin."
    },
    {
      "type": "example",
      "title": "Kısa bir soru",
      "q": "Derin bölgede v = 20 cm/s, λ = 4 cm. Sığ bölgede λ = 3 cm ise sürat kaçtır?",
      "a": "f = 20 / 4 = 5 Hz (değişmez); v = 3 · 5 = 15 cm/s",
      "say": "Derin bölgede dalgaların sürati saniyede yirmi santimetre, dalga boyu ise dört santimetre. Sürati dalga boyuna bölersen frekansı beş hertz bulursun ve bu değer sığ bölgede de aynı kalır. Sığ bölgedeki üç santimetrelik dalga boyunu beşle çarparsan sürat saniyede on beş santimetre çıkar."
    },
    {
      "type": "summary",
      "title": "Özet",
      "items": [
        "Gelme açısı = yansıma açısı (normale göre)",
        "Derinden sığa: sürat ve dalga boyu azalır",
        "Frekans kaynağa bağlıdır, değişmez",
        "Rezonans: doğal frekansta büyük genlik",
        "Büyüklük tek, şiddet yerden yere değişir",
        "İzolatör sarsıntının aktarılmasını azaltır"
      ],
      "say": "Özetleyelim. Yansımada gelme ve yansıma açıları eşittir; derinden sığa geçen dalga yavaşlar, dalga boyu kısalır ama frekansı değişmez. Rezonans, doğal frekansla zorlanan sistemin büyük genlikle titreşmesidir. Depremin büyüklüğü tektir, şiddeti yerden yere değişir; sismik izolatör de binaları sarsıntıya karşı korumaya yardım eder."
    }
  ]
});

