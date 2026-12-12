/* fizik-2.js — Maarif öğretim programına göre düzenlendi (kaynak: tymm.meb.gov.tr). Ünite = resmî tema/ünite; outcomes = resmî öğrenme çıktıları. */
TYT.unit({"subject":"fizik","id":"fiz-10-u2","order":105,"title":"Enerji","grade":10,"maarif":"Fizik 10. sınıf · 2. Ünite: Enerji"});
TYT.unit({"subject":"fizik","id":"fiz-10-u3","order":106,"title":"Elektrik","grade":10,"maarif":"Fizik 10. sınıf · 3. Ünite: Elektrik"});
TYT.unit({"subject":"fizik","id":"fiz-10-u4","order":107,"title":"Dalgalar","grade":10,"maarif":"Fizik 10. sınıf · 4. Ünite: Dalgalar"});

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

