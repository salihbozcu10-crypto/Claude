/*
 * Temel Matematik — Sayılar parçası (mat-sayilar)
 * Üniteler: mat-say-u1 … mat-say-u7 (order 100–106)
 */
TYT.unit({
  subject: "matematik",
  id: "mat-say-u1",
  order: 100,
  title: "Sayı Kümeleri ve Temel Kavramlar",
  grade: 9,
  maarif: "Matematik 9. sınıf, 1. tema: Sayılar (MAT.9.1.3: farklı sayı kümelerinin özellikleri; MAT.9.1.4: gerçek sayılarda işlem özellikleri)"
});

TYT.topic({
  unit: "mat-say-u1",
  id: "mat-temel-kavramlar",
  title: "Temel Kavramlar: Rakam, Sayı Kümeleri ve Sayı Türleri",
  minutes: 45,
  level: 1,
  freq: 3,
  summary: "Rakam ile sayı arasındaki farkı, sayı kümelerini, tek–çift ve pozitif–negatif sayılarla işlem kurallarını, ardışık sayıları ve faktöriyeli öğreneceksin.",
  goals: [
    "Rakam ve sayı kavramlarını ayırt eder, rakam koşullu soruları çözer.",
    "Doğal, tam, rasyonel, irrasyonel ve gerçek sayı kümelerini ilişkilendirir.",
    "Tek–çift ve pozitif–negatif işlem kurallarıyla ifadelerin türünü ve işaretini belirler.",
    "Ardışık sayıların terim sayısını ve toplamını, faktöriyelli ifadelerin değerini hesaplar."
  ],
  sections: [
    {
      h: "Rakam ve sayı",
      body: "Sayıları yazmak için kullandığımız **0, 1, 2, 3, 4, 5, 6, 7, 8, 9** sembollerine rakam denir; onluk sistemde 10 rakam vardır. Rakamların bir çokluk belirtecek biçimde yan yana yazılmasıyla oluşan ifadeye sayı denir. Her rakam bir sayıdır ama her sayı rakam değildir: 7 hem rakam hem sayıdır, 23 ise yalnızca sayıdır.\n\nSoruda \"a, b, c birbirinden farklı rakamlar\" deniyorsa üç şeye dikkat et: Rakamlar 0–9 arasındadır, birbirinden farklıdır ve çok basamaklı bir sayının ilk rakamı 0 olamaz. En büyük iki basamaklı sayı 99, rakamları farklı en büyük iki basamaklı sayı 98, rakamları farklı en küçük üç basamaklı sayı 102'dir."
    },
    {
      h: "Sayı kümeleri",
      body: "- **Doğal sayılar:** N = {0, 1, 2, 3, …}. Sayma sayıları 0'ı içermez: N⁺ = {1, 2, 3, …}.\n- **Tam sayılar:** Z = {…, −2, −1, 0, 1, 2, …}. 0 ne pozitif ne negatiftir.\n- **Rasyonel sayılar:** a ve b tam sayı, b ≠ 0 olmak üzere a/b biçiminde yazılabilen sayılardır (Q). Her tam sayı rasyoneldir: 5 = 5/1.\n- **İrrasyonel sayılar:** a/b biçiminde yazılamayan, ondalık açılımı devretmeden sonsuza giden sayılardır (Q'): √2, √3, π, ∛5 gibi.\n- **Gerçek sayılar:** Rasyonel ve irrasyonel sayıların birleşimidir: R = Q ∪ Q'.\n\nKümeler arasındaki ilişki `N ⊂ Z ⊂ Q ⊂ R` biçimindedir; irrasyonel sayılar rasyonellerle kesişmez. Köklü görünen her sayı irrasyonel değildir: √9 = 3 rasyoneldir.\n\n> Dikkat: İki irrasyonel sayının toplamı ya da çarpımı rasyonel olabilir: √2 · √2 = 2 ve (1 + √2) + (1 − √2) = 2."
    },
    {
      h: "Tek ve çift sayılar",
      body: "k bir tam sayı olmak üzere 2k biçimindeki sayılar çift, 2k + 1 biçimindekiler tektir. **0 çift sayıdır**; negatif sayılar da tek ya da çift olabilir (−4 çift, −3 tek).\n\n| işlem | sonuç |\n| --- | --- |\n| T ± T | Ç |\n| Ç ± Ç | Ç |\n| T ± Ç | T |\n| T · T | T |\n| Ç · (herhangi bir tam sayı) | Ç |\n\nÇarpımda tek bir çift çarpan bile sonucu çift yapar. Üs alırken türü taban belirler: n pozitif tam sayıysa Tⁿ tek, Çⁿ çifttir. Bölme için genel bir kural yoktur: 12 / 4 = 3 tek, 12 / 2 = 6 çifttir.\n\n> İpucu: Tek–çift sorularında harflere küçük sayılar (a = 1, b = 2 gibi) vererek seçenekleri hızla elersin."
    },
    {
      h: "Pozitif, negatif ve işaret",
      body: "Çarpma ve bölmede işaretler aynıysa sonuç pozitif, farklıysa negatiftir. Negatif bir sayının çift kuvveti pozitif, tek kuvveti negatiftir: (−2)⁴ = 16, (−2)³ = −8. Ancak **−2⁴ = −16** olur; çünkü parantez yoksa üs yalnızca 2'ye aittir.\n\nİşaret sorularında verilen eşitsizliklerden bilinmeyenlerin işaretini çıkar. Örneğin a · b < 0 ve b / c > 0 ise a ile b ters, b ile c aynı işaretlidir; yani a ile c ters işaretlidir."
    },
    {
      h: "Ardışık sayılar ve faktöriyel",
      body: "Ardışık sayılar belirli bir kurala göre art arda gelen sayılardır: n, n + 1, n + 2 (ardışık tam sayılar) ya da 2n, 2n + 2, 2n + 4 (ardışık çift sayılar).\n\n`Terim sayısı = (Son terim − İlk terim) / Artış + 1`\n\n`Toplam = (İlk terim + Son terim) · Terim sayısı / 2`\n\nSık kullanılan toplamlar: `1 + 2 + … + n = n(n + 1) / 2`, `2 + 4 + … + 2n = n(n + 1)`, `1 + 3 + … + (2n − 1) = n²`.\n\n1'den n'ye kadar pozitif tam sayıların çarpımına **n faktöriyel** denir: n! = 1 · 2 · 3 · … · n. Tanım gereği **0! = 1** ve 1! = 1'dir. Sadeleştirmede büyük faktöriyeli küçüğe kadar aç: 10! / 8! = 10 · 9 · 8! / 8! = 90. n! sayısının sonundaki sıfır sayısını bulmak için n'yi art arda 5'e bölüp bölümleri topla: 25! için 5 + 1 = 6 sıfır.\n\n> TYT'de nasıl sorulur? Bir otoparktaki ardışık numaralı yerler, bir merdivenin basamakları ya da bir yarışmadaki puan dizisi gibi bağlamlarda terim sayısı ve toplam istenir."
    }
  ],
  keyPoints: [
    "Onluk sistemde 10 rakam vardır (0–9); çok basamaklı bir sayının ilk rakamı 0 olamaz.",
    "N ⊂ Z ⊂ Q ⊂ R; irrasyonel sayılar (√2, π) rasyonel değildir ve Q ∪ Q' = R.",
    "0 çift sayıdır; ne pozitif ne negatiftir.",
    "Çarpımda bir çift çarpan sonucu çift yapar; T + T = Ç, T + Ç = T.",
    "Negatif sayının çift kuvveti pozitif, tek kuvveti negatiftir; (−2)⁴ = 16 ama −2⁴ = −16.",
    "Terim sayısı = (son − ilk) / artış + 1; toplam = (ilk + son) · terim sayısı / 2.",
    "1 + 2 + … + n = n(n + 1) / 2 ve 1 + 3 + … + (2n − 1) = n².",
    "0! = 1! = 1 ve n! = n · (n − 1)!."
  ],
  pitfalls: [
    "0'ı tek sayı ya da pozitif sayı sanmak.",
    "\"Farklı rakamlar\" denmediği hâlde rakamları farklı almak ya da ilk basamağa 0 yazmak.",
    "−2⁴ ile (−2)⁴ ifadelerini aynı sanmak.",
    "Terim sayısında +1'i unutmak: 5'ten 25'e kadar tam sayılar 20 değil 21 tanedir.",
    "Köklü görünen her sayıyı irrasyonel sanmak: √16 = 4 rasyoneldir."
  ],
  examples: [
    {
      q: "a, b, c birbirinden farklı rakamlardır. a + b − c ifadesinin alabileceği en büyük değer kaçtır?",
      a: "Toplamı büyütmek için a ve b'ye en büyük rakamları, c'ye en küçük rakamı veririz: a = 9, b = 8, c = 0.\n\n`9 + 8 − 0 = 17`\n\nRakamların farklı olması koşulu yüzünden a = b = 9 alınamaz; bu yüzden cevap 18 değil 17'dir."
    },
    {
      q: "Ardışık çift sayılardan oluşan 12, 14, 16, …, 50 dizisinin terim sayısı ve terimlerinin toplamı kaçtır?",
      a: "Terim sayısı: (50 − 12) / 2 + 1 = 19 + 1 = 20.\n\nToplam: (12 + 50) · 20 / 2 = 62 · 10 = 620."
    },
    {
      q: "(8! + 7!) / 6! işleminin sonucu kaçtır?",
      a: "Faktöriyelleri en küçük olan 6!'e kadar açalım: 8! = 8 · 7 · 6! ve 7! = 7 · 6!.\n\n`(56 · 6! + 7 · 6!) / 6! = 56 + 7 = 63`"
    }
  ],
  quiz: [
    {
      q: "Aşağıdakilerden hangisi irrasyonel bir sayıdır?",
      choices: ["√49", "0,25", "√12", "−7/3", "∛8"],
      answer: 2,
      why: "√12 = 2√3 olduğundan a/b biçiminde yazılamaz. √49 = 7 ve ∛8 = 2 tam sayıdır; 0,25 = 1/4 ve −7/3 zaten rasyoneldir."
    },
    {
      q: "a, b ve c tam sayılardır. a · b tek sayı ve a + c çift sayı olduğuna göre aşağıdakilerden hangisi kesinlikle tek sayıdır?",
      choices: ["a + b + c", "a · c + b", "b + c", "a² + b", "a · b · c − 1"],
      answer: 0,
      why: "a · b tek ise a ve b tektir; a + c çift ve a tek olduğundan c de tektir. Üç tek sayının toplamı tektir. Diğer seçeneklerin her biri iki tek sayının toplamı ya da farkı olduğu için çifttir."
    },
    {
      q: "Bir sinema salonunda koltuklar 1'den başlayarak ardışık numaralandırılmıştır. Ayşe, numarası 37 ile 85 arasında (37 ve 85 dâhil) olan koltuklardan yalnızca tek numaralı olanların biletlerini satmakla görevlidir. Ayşe en fazla kaç bilet satabilir?",
      choices: ["21", "22", "23", "24", "25"],
      answer: 4,
      why: "37'den 85'e kadar tek sayılar 2'şer artar: (85 − 37) / 2 + 1 = 24 + 1 = 25. Sondaki +1'i unutan 24'ü bulur."
    },
    {
      q: "(10! − 9!) / (8! · 9) işleminin sonucu kaçtır?",
      choices: ["8", "9", "10", "72", "81"],
      answer: 1,
      why: "10! − 9! = 10 · 9! − 9! = 9 · 9!. Paydadaki 8! · 9 ifadesi 9!'e eşittir. Sonuç 9 · 9! / 9! = 9."
    },
    {
      q: "Bir dağ istasyonunda sabah ölçülen sıcaklık a °C, öğlen ölçülen sıcaklık b °C, akşam ölçülen sıcaklık c °C'dir. a · b < 0, b · c > 0 ve a < c olduğu bilindiğine göre a, b ve c'nin işaretleri sırasıyla aşağıdakilerden hangisidir?",
      choices: ["+, −, −", "+, +, −", "−, −, +", "−, +, +", "−, +, −"],
      answer: 3,
      why: "a · b < 0 ise a ile b ters işaretli, b · c > 0 ise b ile c aynı işaretlidir; o hâlde a ile c ters işaretlidir. a < c olduğundan a negatif, c pozitiftir. b de c ile aynı işaretli olduğundan pozitiftir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Temel Kavramlar",
      subtitle: "Rakamdan faktöriyele",
      say: "Merhaba! Bu derste matematiğin alfabesini konuşacağız: rakamlar, sayı kümeleri, tek ve çift sayılar, işaret kuralları, ardışık sayılar ve faktöriyel. TYT'de neredeyse her sorunun içinde bu kavramlardan biri saklıdır."
    },
    {
      type: "bullets",
      title: "Rakam ve sayı",
      items: ["10 rakam vardır: 0'dan 9'a", "Her rakam sayıdır, her sayı rakam değildir", "Çok basamaklı sayıda ilk rakam 0 olamaz", "\"Farklı rakamlar\" koşuluna dikkat"],
      say: "Onluk sistemde sıfırdan dokuza kadar on rakam vardır. Her rakam bir sayıdır ama yirmi üç gibi sayılar rakam değildir. Çok basamaklı bir sayının ilk rakamı sıfır olamaz. Soruda farklı rakamlar deniyorsa aynı rakamı iki kez kullanamazsın."
    },
    {
      type: "formula",
      title: "Sayı kümeleri",
      formula: "N ⊂ Z ⊂ Q ⊂ R",
      note: "R = Q ∪ Q' (rasyonel ∪ irrasyonel)",
      say: "Doğal sayılar tam sayıların, tam sayılar rasyonel sayıların, rasyonel sayılar da gerçek sayıların alt kümesidir. Kök iki ve pi gibi kesir olarak yazılamayan sayılar irrasyoneldir. Rasyonellerle irrasyonellerin birleşimi gerçek sayıları verir."
    },
    {
      type: "compare",
      title: "Tek ve çift",
      left: { label: "Sonuç çift", items: ["T + T", "Ç + Ç", "Ç · herhangi bir tam sayı"] },
      right: { label: "Sonuç tek", items: ["T + Ç", "T · T", "Tⁿ (n pozitif tam sayı)"] },
      say: "İki tek sayının toplamı çift, bir tek ile bir çiftin toplamı tektir. Çarpımda bir tane çift çarpan bile sonucu çift yapar. Sıfırın da çift sayı olduğunu unutma."
    },
    {
      type: "bullets",
      title: "İşaret kuralları",
      items: ["Aynı işaret: çarpım pozitif", "Farklı işaret: çarpım negatif", "(−2)⁴ = 16 ama −2⁴ = −16", "0 ne pozitif ne negatiftir"],
      say: "Çarpma ve bölmede işaretler aynıysa sonuç pozitif, farklıysa negatiftir. Negatif bir sayının çift kuvveti pozitiftir. Ama eksi iki üzeri dört yazılırken parantez yoksa üs yalnızca ikiye aittir ve sonuç eksi on altıdır."
    },
    {
      type: "example",
      title: "Ardışık sayılar",
      q: "12, 14, 16, …, 50 dizisinde kaç terim var, toplamı kaç?",
      a: "(50 − 12) / 2 + 1 = 20 terim; (12 + 50) · 20 / 2 = 620",
      say: "Terim sayısını bulmak için son terimden ilk terimi çıkarıp artış miktarına böler, sonra bir ekleriz. Burada yirmi terim var. Toplam için ilk ve son terimi toplayıp terim sayısıyla çarpar, ikiye böleriz ve altı yüz yirmi buluruz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["0 çifttir, işaretsizdir", "N ⊂ Z ⊂ Q ⊂ R", "Terim sayısı: (son − ilk) / artış + 1", "0! = 1 ve n! = n · (n − 1)!"],
      say: "Özetleyelim: Sıfır çift sayıdır ama ne pozitif ne negatiftir ve sayı kümeleri iç içe geçer. Terim sayısını bulurken bir eklemeyi unutma; sıfır faktöriyelin bir olduğunu da hatırla. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "mat-say-u1",
  id: "mat-sayi-basamaklari",
  title: "Sayı Basamakları ve Çözümleme",
  minutes: 35,
  level: 2,
  freq: 2,
  summary: "Basamak değeri ile sayı değerini, sayıları çözümlemeyi, rakamları yer değiştiren sayılarla denklem kurmayı ve en büyük–en küçük sayı sorularını öğreneceksin.",
  goals: [
    "Bir rakamın sayı değerini ve basamak değerini ayırt eder.",
    "İki ve üç basamaklı sayıları çözümleyerek denklem kurar.",
    "Rakamlarının yeri değişen sayılar arasındaki ilişkiyi genelleştirir.",
    "Verilen koşullara uyan en büyük ve en küçük sayıları belirler."
  ],
  sections: [
    {
      h: "Basamak ve basamak değeri",
      body: "Onluk sistemde bir sayıdaki her rakamın bulunduğu yere **basamak** denir: sağdan sola birler, onlar, yüzler, binler … Bir rakamın **sayı değeri** kendisidir; **basamak değeri** ise rakamın bulunduğu basamağın değeriyle çarpımıdır.\n\n4725 sayısında 7'nin sayı değeri 7, basamak değeri 700'dür. 0'ın basamak değeri hangi basamakta olursa olsun 0'dır.\n\nİki basamaklı ab sayısında a onlar, b birler basamağındaki rakamdır. Buradaki ab bir çarpım değildir; harflerle yazılmış bir sayıdır. Çarpım kastedildiğinde `a · b` yazılır."
    },
    {
      h: "Çözümleme",
      body: "Bir sayıyı basamak değerlerinin toplamı biçiminde yazmaya **çözümleme** denir:\n\n`ab = 10a + b`\n\n`abc = 100a + 10b + c`\n\n`abcd = 1000a + 100b + 10c + d`\n\nÇözümleme, harflerle verilen sayıları denkleme dönüştürmenin yoludur. Örneğin ab + ba toplamı (10a + b) + (10b + a) = 11(a + b) olur. Yani rakamları yer değiştiren iki basamaklı iki sayının toplamı her zaman 11'in katıdır.\n\nBenzer biçimde:\n\n- `ab − ba = 9(a − b)`\n- `abc − cba = 99(a − c)` (ortadaki rakam sadeleşir)\n- `aa = 11a`, `aaa = 111a`, `abab = 101 · ab`\n- `abc + bca + cab = 111(a + b + c)`"
    },
    {
      h: "Sayının sağına ya da soluna rakam yazmak",
      body: "Bir sayının **sağına** bir rakam yazmak, sayıyı 10 ile çarpıp o rakamı eklemektir: ab sayısının sağına 7 yazılırsa `ab7 = 10 · ab + 7` olur.\n\nBir sayının **soluna** rakam yazmak ise sayının basamak sayısına göre değer ekler: İki basamaklı ab sayısının soluna 3 yazılırsa `3ab = 300 + ab` olur.\n\nBu iki durumu karıştırmak TYT'de sık yapılan bir hatadır. Önce yeni sayının kaç basamaklı olduğunu belirle, sonra çözümle."
    },
    {
      h: "En büyük ve en küçük sayı soruları",
      body: "Bu sorularda koşulları sırayla uygula:\n\n1. En büyük sayı için en yüksek basamağa olabilecek en büyük rakamı yaz, sonra sağa doğru ilerle.\n2. En küçük sayı için ilk basamağa 0 yazılamayacağını unutma.\n3. \"Rakamları farklı\" koşulu varsa kullandığın rakamı tekrar kullanma.\n4. Tek–çift ya da bölünebilme koşulu varsa önce birler basamağını belirle.\n\nÖrnek: Rakamları farklı üç basamaklı en küçük çift sayı 102; rakamları farklı dört basamaklı en büyük tek sayı 9875'tir.\n\nab ve cd iki basamaklı sayılar ise ab + cd toplamını en büyük yapmak için büyük rakamları **onlar basamağına** koy; çünkü onlar basamağındaki her birim 10 değerindedir."
    },
    {
      h: "Bağlamda basamak",
      body: "Basamak kavramı günlük hayattaki kodlarda ve sayaçlarda karşına çıkar. Dört haneli bir şifrede her hane bir basamaktır; bir otomobilin kilometre sayacı 19.999'dan 20.000'e geçerken beş basamağın hepsi birden değişir. Dijital saatte saat ve dakika basamaklarının alabileceği değerler sınırlıdır: Dakikanın onlar basamağı en fazla 5 olabilir.\n\n> TYT'de nasıl sorulur? \"İki basamaklı bir sayının rakamları yer değiştirince sayı 27 azalıyor\" gibi bir cümle verilir. Bu cümleyi `ab − ba = 27` diye yazıp `9(a − b) = 27`, yani `a − b = 3` sonucuna ulaşırsın. Ardından koşulu sağlayan rakam ikililerini sayarsın."
    }
  ],
  keyPoints: [
    "Basamak değeri = rakam · basamağın değeri; 0'ın basamak değeri her zaman 0'dır.",
    "ab = 10a + b ve abc = 100a + 10b + c.",
    "ab + ba = 11(a + b) ve ab − ba = 9(a − b).",
    "abc − cba = 99(a − c); abc + bca + cab = 111(a + b + c).",
    "aa = 11a, aaa = 111a, abab = 101 · ab.",
    "Sağa rakam yazmak: 10 · sayı + rakam; sola yazmak: rakam · 10ⁿ + sayı (n: sayının basamak sayısı).",
    "En büyük sayı için büyük rakamlar yüksek basamaklara yazılır."
  ],
  pitfalls: [
    "ab yazımını a · b çarpımı sanmak.",
    "Çok basamaklı bir sayının ilk rakamına 0 vermek.",
    "Sayının sağına ve soluna rakam yazmayı karıştırmak.",
    "abc − cba farkında b'nin sadeleştiğini görmeyip gereksiz bilinmeyenle uğraşmak.",
    "Rakamları yer değiştirdiğinde ba sayısının iki basamaklı kalması için b ≠ 0 koşulunu atlamak."
  ],
  examples: [
    {
      q: "İki basamaklı ab sayısı ile ba sayısının toplamı 132, farkı (ab − ba) 18'dir. Buna göre ab sayısı kaçtır?",
      a: "Toplam: 11(a + b) = 132 ⇒ a + b = 12.\n\nFark: 9(a − b) = 18 ⇒ a − b = 2.\n\nİki denklemi taraf tarafa toplarsak 2a = 14 ⇒ a = 7, b = 5. Sayı 75'tir.\n\nKontrol: 75 + 57 = 132 ve 75 − 57 = 18."
    },
    {
      q: "Üç basamaklı abc ve cba sayıları için abc − cba = 396'dır. Bu koşulu sağlayan en büyük abc sayısı kaçtır?",
      a: "`abc − cba = 99(a − c) = 396` ⇒ a − c = 4.\n\nSayının en büyük olması için a = 9 seçilir; bu durumda c = 5 olur. b sadeleştiği için serbesttir; en büyük değer b = 9'dur.\n\nCevap 995. Kontrol: 995 − 599 = 396."
    }
  ],
  quiz: [
    {
      q: "73.508 sayısında 3'ün basamak değeri ile 5'in basamak değerinin farkı kaçtır?",
      choices: ["2", "2500", "2850", "3500", "4500"],
      answer: 1,
      why: "3 binler basamağındadır, basamak değeri 3000; 5 yüzler basamağındadır, basamak değeri 500. Fark 3000 − 500 = 2500. 2 ise sayı değerlerinin farkıdır."
    },
    {
      q: "İki basamaklı ab sayısının rakamlarının yerleri değiştirildiğinde elde edilen iki basamaklı ba sayısı, ab sayısından 45 eksiktir. Buna göre kaç farklı ab sayısı vardır?",
      choices: ["1", "2", "3", "4", "5"],
      answer: 3,
      why: "ab − ba = 9(a − b) = 45 ⇒ a − b = 5. ba iki basamaklı olduğundan b ≠ 0'dır: 61, 72, 83, 94 sayıları koşulu sağlar; 4 tane. b = 0 alınırsa 50 da sayılırdı ama 05 iki basamaklı değildir."
    },
    {
      q: "Bir kargo şirketi, gönderi takip kodunu üç basamaklı abc sayısı ile bu sayının rakamlarının sırası ters çevrilerek elde edilen cba sayısının farkı (abc − cba) olarak belirliyor. a, b, c sıfırdan farklı rakamlar ve a > c olduğuna göre elde edilebilecek en büyük takip kodu kaçtır?",
      choices: ["792", "801", "882", "891", "909"],
      answer: 0,
      why: "abc − cba = 99(a − c). Farkın en büyük olması için a = 9 ve c sıfırdan farklı en küçük rakam olan 1 seçilir: 99 · 8 = 792. c = 0 olabilseydi 891 bulunurdu ama c sıfırdan farklıdır."
    },
    {
      q: "İki basamaklı bir sayının sağına 4 yazıldığında elde edilen üç basamaklı sayı, ilk sayıdan 400 fazladır. İlk sayı kaçtır?",
      choices: ["36", "40", "42", "43", "44"],
      answer: 4,
      why: "Sayıya x dersek sağına 4 yazınca 10x + 4 olur. 10x + 4 = x + 400 ⇒ 9x = 396 ⇒ x = 44. Kontrol: 444 − 44 = 400."
    },
    {
      q: "Bir dijital saat, saati ve dakikayı 00.00 ile 23.59 arasında dört rakamla gösteriyor. Gün içinde, ekrandaki dört rakamın birbirinden farklı ve hepsinin tek olduğu en geç saat aşağıdakilerden hangisidir?",
      choices: ["17.59", "19.35", "19.57", "19.59", "21.57"],
      answer: 2,
      why: "Saatin onlar basamağı 0, 1 ya da 2 olabilir; tek olan tek seçenek 1'dir. Saatin birler basamağına en büyük tek rakam 9 yazılır. Dakikanın onlar basamağı en fazla 5 olabilir ve 5 tektir. Son basamağa kullanılmamış en büyük tek rakam 7 yazılır: 19.57. 19.59'da 9 tekrar eder, 21.57'de 2 çifttir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Sayı Basamakları",
      subtitle: "Harflerle yazılan sayıları çözmek",
      say: "Merhaba! Bu derste basamak değeri ve çözümleme konusunu işleyeceğiz. Harflerle verilen iki ve üç basamaklı sayıları denkleme çevirmeyi öğrendiğinde, TYT'nin sevdiği sayı sorularını birkaç satırda çözebileceksin."
    },
    {
      type: "bullets",
      title: "Sayı değeri ve basamak değeri",
      items: ["Sayı değeri: rakamın kendisi", "Basamak değeri: rakam · basamak", "4725'te 7'nin basamak değeri 700", "0'ın basamak değeri her yerde 0"],
      say: "Bir rakamın sayı değeri kendisidir. Basamak değeri ise rakamın bulunduğu basamağın değeriyle çarpımıdır. Dört bin yedi yüz yirmi beş sayısında yedinin basamak değeri yedi yüzdür. Sıfırın basamak değeri ise nerede olursa olsun sıfırdır."
    },
    {
      type: "formula",
      title: "Çözümleme",
      formula: "abc = 100a + 10b + c",
      note: "ab = 10a + b",
      say: "Bir sayıyı basamak değerlerinin toplamı olarak yazmaya çözümleme denir. Üç basamaklı a b c sayısı, yüz a artı on b artı c'ye eşittir. Harflerle verilen sayıları denkleme çevirmenin yolu budur."
    },
    {
      type: "compare",
      title: "Yer değiştiren rakamlar",
      left: { label: "İki basamaklı", items: ["ab + ba = 11(a + b)", "ab − ba = 9(a − b)"] },
      right: { label: "Üç basamaklı", items: ["abc − cba = 99(a − c)", "abc + bca + cab = 111(a + b + c)"] },
      say: "Rakamları yer değiştiren iki basamaklı sayıların toplamı on birin, farkı dokuzun katıdır. Üç basamaklı bir sayıda baştaki ve sondaki rakam yer değiştirirse fark doksan dokuzun katı olur ve ortadaki rakam sadeleşir."
    },
    {
      type: "steps",
      title: "Rakam ekleme",
      items: ["Sağa rakam: 10 · sayı + rakam", "Sola rakam: rakam · 10ⁿ + sayı", "n: eski sayının basamak sayısı", "Önce yeni sayıyı çözümle"],
      say: "Bir sayının sağına rakam yazarsan sayıyı on ile çarpıp rakamı eklersin. Soluna yazarsan rakam, sayının basamak sayısı kadar sıfırla birlikte gelir. İki basamaklı bir sayının soluna üç yazmak, sayıya üç yüz eklemek demektir."
    },
    {
      type: "example",
      title: "Yer değiştirme sorusu",
      q: "ab + ba = 132 ve ab − ba = 18 ise ab kaçtır?",
      a: "a + b = 12, a − b = 2 ⇒ a = 7, b = 5 ⇒ ab = 75",
      say: "Toplamı on bire bölersek a artı b on iki olur. Farkı dokuza bölersek a eksi b iki olur. Bu iki denklemi taraf tarafa toplayınca a yedi, b beş çıkar. Aradığımız sayı yetmiş beştir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["ab = 10a + b", "ab − ba = 9(a − b)", "abc − cba = 99(a − c)", "İlk basamak 0 olamaz"],
      say: "Özetleyelim: Harfli sayıyı önce çözümle. Yer değiştiren rakamlarda dokuz, on bir ve doksan dokuz katlarını hatırla. İlk basamağa sıfır yazılamayacağını da unutma. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "matematik",
  id: "mat-say-u2",
  order: 101,
  title: "Bölünebilme, Asal Sayılar, EBOB ve EKOK",
  grade: 8,
  maarif: null
});

TYT.topic({
  unit: "mat-say-u2",
  id: "mat-bolunebilme",
  title: "Bölme ve Bölünebilme Kuralları",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Bölme işleminin bileşenlerini, kalanla işlem yapmayı ve 2, 3, 4, 5, 8, 9, 10, 11 ile bileşik sayılara bölünebilme kurallarını ÖSYM'nin sevdiği kalan sorularıyla birlikte öğreneceksin.",
  goals: [
    "Bölme işleminde bölünen, bölen, bölüm ve kalan arasındaki ilişkiyi kullanır.",
    "Bölünebilme kurallarını uygulayarak bilinmeyen rakamları bulur.",
    "Bileşik sayılara bölünebilmeyi aralarında asal çarpanlarla açıklar.",
    "Kalan bilgisini günlük hayattaki döngü problemlerinde yorumlar."
  ],
  sections: [
    {
      h: "Bölme işlemi",
      body: "A sayısı B'ye bölündüğünde bölüm C, kalan K ise:\n\n`A = B · C + K` ve `0 ≤ K < B`\n\nKalan her zaman bölenden küçüktür ve negatif olamaz; 7'ye bölmede kalan en fazla 6 olabilir. Kalan 0 ise A, B'ye **tam bölünür**.\n\nKalanlarla işlem yapılabilir: Toplamın, farkın ve çarpımın kalanı, sayıların kalanları üzerinden bulunur. Örneğin 5'e bölümünden kalanları 3 ve 4 olan iki sayının çarpımının 5'e bölümünden kalan, 3 · 4 = 12'nin 5'e bölümünden kalan olan 2'dir.\n\n> İpucu: Bir ifadenin kalanı sorulduğunda sayının yerine kalanını yaz. 8'e bölümünden kalanı 5 olan x için x² + 3'ün 8'e bölümünden kalan, 25 + 3 = 28'in kalanı olan 4'tür."
    },
    {
      h: "Temel bölünebilme kuralları",
      body: "| bölen | kural |\n| --- | --- |\n| 2 | Birler basamağı çift (0, 2, 4, 6, 8) |\n| 3 | Rakamları toplamı 3'ün katı |\n| 4 | Son iki basamağın oluşturduğu sayı 4'ün katı (00 dâhil) |\n| 5 | Birler basamağı 0 ya da 5 |\n| 8 | Son üç basamağın oluşturduğu sayı 8'in katı |\n| 9 | Rakamları toplamı 9'un katı |\n| 10 | Birler basamağı 0 |\n\nBu kurallar kalanı da verir: Bir sayının 3'e ve 9'a bölümünden kalan, rakamları toplamının 3'e ve 9'a bölümünden kalana eşittir. 4'e bölümünden kalan son iki basamağın, 8'e bölümünden kalan son üç basamağın kalanıdır; 5'e ve 10'a bölümden kalan birler basamağına bakılarak bulunur.\n\nÖrnek: 72.461 sayısının rakamları toplamı 20'dir; 9'a bölümünden kalan 2, 3'e bölümünden kalan 2'dir. Son iki basamak 61 olduğundan 4'e bölümünden kalan 1'dir."
    },
    {
      h: "11 ile bölünebilme",
      body: "Sayının rakamlarına **birler basamağından başlayarak** sırasıyla +, −, +, − … işaretleri verilir ve toplanır. Bu toplam 11'in katıysa (0 dâhil) sayı 11'e tam bölünür. Toplam 11'in katı değilse kalanı verir; toplam negatifse 11'in katı eklenerek kalan bulunur.\n\nÖrnek: 9152 için birlerden başla: +2 − 5 + 1 − 9 = −11. −11, 11'in katı olduğundan 9152 sayısı 11'e tam bölünür (9152 = 11 · 832).\n\nÖrnek: 3746 için +6 − 4 + 7 − 3 = 6; 3746 sayısının 11'e bölümünden kalan 6'dır."
    },
    {
      h: "Bileşik sayılara bölünebilme",
      body: "Bir sayının bileşik bir sayıya bölünebilmesi için, o sayıyı oluşturan **aralarında asal** çarpanların her birine bölünmesi gerekir. Ortak böleni yalnızca 1 olan sayılara aralarında asal denir.\n\n- 6'ya bölünebilme: 2 ve 3'e\n- 12'ye bölünebilme: 3 ve 4'e (2 ve 6'ya değil!)\n- 15'e bölünebilme: 3 ve 5'e\n- 18'e bölünebilme: 2 ve 9'a\n- 36'ya bölünebilme: 4 ve 9'a\n- 45'e bölünebilme: 5 ve 9'a\n\nÇarpanların aralarında asal olması şarttır: 18 sayısı hem 2'ye hem 6'ya bölünür ama 12'ye bölünmez; çünkü 2 ile 6 aralarında asal değildir."
    },
    {
      h: "Bilinmeyen rakamlar ve döngüler",
      body: "Rakamı bilinmeyen sayılarda önce **birler basamağını kilitleyen** kuralı (2, 4, 5, 8, 10) uygula, sonra rakamlar toplamı kuralına (3, 9) geç.\n\nÖrnek: Beş basamaklı 3a52b sayısı 45'e tam bölünüyorsa 5'e bölünmesi için b = 0 ya da b = 5'tir. b = 0 iken rakamlar toplamı 10 + a, 9'un katı olmalı: a = 8. b = 5 iken 15 + a, 9'un katı olmalı: a = 3. Koşulu sağlayan iki sayı vardır: 38.520 ve 33.525.\n\nGünlük hayatta kalan, **döngüleri** modellemek için kullanılır: Haftanın günleri 7'li, saat 24'lü bir döngüdür. Bugün salıysa 100 gün sonra hangi gün olduğunu bulmak için 100'ün 7'ye bölümünden kalana bakarsın: 100 = 7 · 14 + 2, yani iki gün sonrası olan perşembe."
    }
  ],
  keyPoints: [
    "A = B · C + K ve 0 ≤ K < B; kalan bölenden küçüktür.",
    "3 ve 9: rakamlar toplamına bakılır; kalan da rakamlar toplamının kalanıdır.",
    "4: son iki basamak; 8: son üç basamak.",
    "2, 5, 10: birler basamağına bakılır.",
    "11: birlerden başlayarak +, −, +, − işaretli toplam 11'in katı olmalıdır.",
    "Bileşik sayıya bölünebilme: aralarında asal çarpanlara ayrı ayrı bölünme (12 için 3 ve 4).",
    "Toplamın ve çarpımın kalanı, kalanların toplamı ve çarpımı üzerinden bulunur."
  ],
  pitfalls: [
    "12'ye bölünebilmeyi 2 ve 6'ya bölünebilme diye kontrol etmek; çarpanlar aralarında asal olmalıdır.",
    "11 kuralında işaretlere soldan başlamak: Tam bölünmede fark etmez ama basamak sayısı çiftse işaretli toplamın işareti değişir ve kalanı yanlış bulursun (3746 için soldan başlayan −6'yı, yani kalan olarak 5'i bulur).",
    "Kalanı bölenden büyük ya da negatif bırakmak.",
    "Bilinmeyen rakam sorusunda birler basamağının birden fazla değer alabileceğini (0 ya da 5) gözden kaçırmak."
  ],
  examples: [
    {
      q: "Dört basamaklı 7a4b sayısı 36'ya tam bölünmektedir. Buna göre a'nın alabileceği değerlerin toplamı kaçtır?",
      a: "36 = 4 · 9 ve 4 ile 9 aralarında asaldır.\n\n4'e bölünme: Son iki basamak 4b; 40, 44, 48 sayıları 4'ün katıdır ⇒ b ∈ {0, 4, 8}.\n\n9'a bölünme: 7 + a + 4 + b = 11 + a + b, 9'un katı olmalı.\n\n- b = 0 ⇒ 11 + a = 18 ⇒ a = 7\n- b = 4 ⇒ 15 + a = 18 ⇒ a = 3\n- b = 8 ⇒ 19 + a = 27 ⇒ a = 8\n\na'nın değerleri toplamı 7 + 3 + 8 = 18."
    },
    {
      q: "Bir sayının 7'ye bölümünden kalan 5'tir. Bu sayının 3 katının 4 fazlasının 7'ye bölümünden kalan kaçtır?",
      a: "Sayının yerine kalanını yazmak yeterlidir: 3 · 5 + 4 = 19.\n\n19 = 7 · 2 + 5 olduğundan kalan 5'tir."
    }
  ],
  quiz: [
    {
      q: "Beş basamaklı 4a73b sayısı 15'e tam bölünmektedir. Buna göre a'nın alabileceği farklı değerlerin toplamı kaçtır?",
      choices: ["12", "15", "18", "24", "27"],
      answer: 4,
      why: "15 = 3 · 5. 5'e bölünmesi için b = 0 ya da b = 5'tir. b = 0 ise 14 + a, 3'ün katı olmalı: a ∈ {1, 4, 7}. b = 5 ise 19 + a, 3'ün katı olmalı: a ∈ {2, 5, 8}. Farklı değerlerin toplamı 1 + 4 + 7 + 2 + 5 + 8 = 27. Yalnızca b = 0 durumunu düşünen 12'yi bulur."
    },
    {
      q: "Bir bankanın hesap numaraları altı basamaklıdır ve son rakam, numaranın 11'e tam bölünmesini sağlayacak biçimde seçilen bir kontrol rakamıdır. İlk beş rakamı sırasıyla 5, 2, 8, 3, 7 olan bir hesabın kontrol rakamı kaçtır?",
      choices: ["2", "3", "4", "6", "8"],
      answer: 2,
      why: "Numara 52837x olsun. Birlerden başlayarak: +x − 7 + 3 − 8 + 2 − 5 = x − 15. Bu toplamın 11'in katı olması için x − 15 = −11, yani x = 4. Kontrol: 528.374 = 11 · 48.034."
    },
    {
      q: "Bir ilaç kutusunun üzerinde \"8 saatte bir 1 tablet\" yazıyor. İlk tablet pazartesi saat 07.00'de alınıyor. 30. tablet hangi gün ve saatte alınır?",
      choices: ["Salı 15.00", "Çarşamba 23.00", "Perşembe 07.00", "Çarşamba 15.00", "Perşembe 15.00"],
      answer: 1,
      why: "1. tablet ile 30. tablet arasında 29 aralık vardır: 29 · 8 = 232 saat. 232 = 24 · 9 + 16, yani 9 gün 16 saat. Pazartesiden 9 gün sonrası çarşambadır (7 gün bir döngüdür); 07.00'ye 16 saat eklenince 23.00 olur. 30 · 8 = 240 saat alan, perşembe 07.00'yi bulur."
    },
    {
      q: "Aşağıdaki sayılardan hangisi 12 ile tam bölünür?",
      choices: ["5136", "4218", "7326", "3114", "9006"],
      answer: 0,
      why: "12'ye bölünme için 3 ve 4'e bölünme gerekir. Yalnızca 5136'nın son iki basamağı (36) 4'ün katıdır ve rakamları toplamı 15, 3'ün katıdır. Diğer sayılar 2'ye ve 6'ya bölünür ama 4'e bölünmez; bu da \"2 ve 6\" kontrolünün neden yanlış olduğunu gösterir."
    },
    {
      q: "Bir x doğal sayısının 9'a bölümünden kalan 7'dir. Buna göre x² + 2x + 4 sayısının 9'a bölümünden kalan kaçtır?",
      choices: ["1", "2", "3", "4", "5"],
      answer: 3,
      why: "x yerine kalanı yazmak yeterlidir: 7² + 2 · 7 + 4 = 49 + 14 + 4 = 67. 67 = 9 · 7 + 4 olduğundan kalan 4'tür. (x = 16 ile kontrol: 256 + 32 + 4 = 292 = 9 · 32 + 4.)"
    }
  ],
  video: [
    {
      type: "intro",
      title: "Bölünebilme Kuralları",
      subtitle: "Bölmeden kalanı bulmak",
      say: "Merhaba! Bu derste bölme işleminin yapısını ve bölünebilme kurallarını işleyeceğiz. Bu kurallar sayesinde büyük bir sayıyı hiç bölmeden, yalnızca rakamlarına bakarak kalanını bulabileceksin. Bilinmeyen rakam sorularını da bu kurallarla çözeceğiz."
    },
    {
      type: "formula",
      title: "Bölme işlemi",
      formula: "A = B · C + K",
      note: "0 ≤ K < B",
      say: "Bölünen, bölen ile bölümün çarpımına kalanın eklenmesine eşittir. Kalan her zaman sıfır ya da pozitiftir ve bölenden küçüktür. Yediye bölmede kalan en fazla altı olabilir."
    },
    {
      type: "bullets",
      title: "Son basamaklara bak",
      items: ["2, 5, 10: birler basamağı", "4: son iki basamak", "8: son üç basamak"],
      say: "İki, beş ve ona bölünebilmede birler basamağına bakarız. Dörde bölünebilmede son iki basamağın, sekize bölünebilmede son üç basamağın oluşturduğu sayıya bakarız. Kalan da aynı yerden bulunur."
    },
    {
      type: "bullets",
      title: "Rakamlar toplamı ve 11",
      items: ["3 ve 9: rakamlar toplamı", "11: birlerden başla, +, −, +, −", "İşaretli toplam 11'in katıysa tam bölünür"],
      say: "Üç ve dokuza bölünebilmede rakamları toplarız. On bire bölünebilmede birler basamağından başlayıp rakamlara sırayla artı ve eksi işareti veririz. Bu toplam on birin katıysa sayı on bire tam bölünür."
    },
    {
      type: "compare",
      title: "Bileşik sayılar",
      left: { label: "Doğru", items: ["12: 3 ve 4", "18: 2 ve 9", "36: 4 ve 9"] },
      right: { label: "Yanlış", items: ["12: 2 ve 6", "18: 3 ve 6", "36: 3 ve 12"] },
      say: "Bileşik bir sayıya bölünebilmede çarpanlar aralarında asal olmalıdır. On ikiye bölünebilme için üç ve dörde bakarız. Hem ikiye hem altıya bölünen on sekiz, on ikiye bölünmez."
    },
    {
      type: "example",
      title: "Bilinmeyen rakam",
      q: "7a4b sayısı 36'ya bölünüyor. a'nın değerlerinin toplamı kaçtır?",
      a: "b ∈ {0, 4, 8} ⇒ a ∈ {7, 3, 8} ⇒ toplam 18",
      say: "Otuz altı, dört ile dokuzun çarpımıdır. Dörde bölünmesi için b sıfır, dört ya da sekiz olmalı. Her durumda rakamlar toplamını dokuzun katı yapan a'yı buluruz: yedi, üç ve sekiz. Toplam on sekizdir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Kalan bölenden küçük", "3 ve 9: rakamlar toplamı", "11: işaretli toplam", "Bileşikte aralarında asal çarpanlar"],
      say: "Özetleyelim: Kalan her zaman bölenden küçüktür. Üç ve dokuzda rakamları topla, on birde işaretli topla. Bileşik sayılarda aralarında asal çarpanlara ayrı ayrı bak. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "mat-say-u2",
  id: "mat-asal-ebob-ekok",
  title: "Asal Sayılar, Bölen Sayısı, EBOB ve EKOK",
  minutes: 55,
  level: 2,
  freq: 3,
  summary: "Asal sayıları, asal çarpanlara ayırmayı, pozitif bölen sayısını, EBOB ve EKOK'u ve bunların kesme, paylaştırma ve buluşma problemlerinde nasıl kullanıldığını öğreneceksin.",
  goals: [
    "Bir sayıyı asal çarpanlarına ayırır ve pozitif bölen sayısını hesaplar.",
    "EBOB ve EKOK'u asal çarpanlar yardımıyla bulur.",
    "EBOB · EKOK = a · b bağıntısını iki sayılı problemlerde kullanır.",
    "Problem bağlamında EBOB mu EKOK mu gerektiğine karar verir."
  ],
  sections: [
    {
      h: "Asal sayılar",
      body: "Yalnızca 1'e ve kendisine bölünebilen, **1'den büyük** doğal sayılara asal sayı denir: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47 …\n\n- **1 asal değildir.**\n- **2 tek çift asal sayıdır**; en küçük asal sayı da 2'dir.\n- 1'den büyük ve asal olmayan doğal sayılara bileşik sayı denir.\n\nBir n sayısının asal olup olmadığını anlamak için √n'ye kadar olan asallara bölünüp bölünmediğine bakmak yeter. 221 için √221 < 15 olduğundan 2, 3, 5, 7, 11, 13'e bakarsın: 221 = 13 · 17, asal değildir.\n\nOrtak böleni yalnızca 1 olan sayılara **aralarında asal** denir. 8 ve 15 asal değildir ama aralarında asaldır. Ardışık iki doğal sayı her zaman aralarında asaldır."
    },
    {
      h: "Asal çarpanlara ayırma ve bölen sayısı",
      body: "Her bileşik sayı, asal sayıların çarpımı olarak (sıralama dışında) tek biçimde yazılır: 360 = 2³ · 3² · 5.\n\nBir sayı `A = aˣ · bʸ · cᶻ` (a, b, c farklı asallar) biçimindeyse:\n\n`Pozitif bölen sayısı = (x + 1)(y + 1)(z + 1)`\n\n360'ın pozitif bölen sayısı (3 + 1)(2 + 1)(1 + 1) = 24'tür. Tam sayı bölenleri sorulursa negatifler de sayılır: 2 · 24 = 48. Asal olmayan pozitif bölen sayısı, toplam bölen sayısından asal bölen sayısı çıkarılarak bulunur: 24 − 3 = 21.\n\n> İpucu: Pozitif bölen sayısı **tek** olan sayılar tam karelerdir; 36 = 2² · 3² sayısının (2 + 1)(2 + 1) = 9 pozitif böleni vardır."
    },
    {
      h: "EBOB ve EKOK",
      body: "İki ya da daha fazla sayının ortak bölenlerinin en büyüğüne **EBOB** (en büyük ortak bölen), ortak katlarının en küçüğüne **EKOK** (en küçük ortak kat) denir.\n\nAsal çarpanlarla bulmak en hızlı yoldur:\n\n- **EBOB:** Ortak asal çarpanların **en küçük** üslüleri çarpılır.\n- **EKOK:** Bütün asal çarpanların **en büyük** üslüleri çarpılır.\n\nÖrnek: 72 = 2³ · 3² ve 60 = 2² · 3 · 5 için EBOB = 2² · 3 = 12, EKOK = 2³ · 3² · 5 = 360.\n\nİki sayı için çok kullanılan bağıntı:\n\n`EBOB(a, b) · EKOK(a, b) = a · b`\n\nKontrol: 12 · 360 = 4320 = 72 · 60. Bu bağıntı **yalnızca iki sayı için** geçerlidir. a ile b aralarında asalsa EBOB = 1 ve EKOK = a · b olur."
    },
    {
      h: "EBOB mu, EKOK mu?",
      body: "Problemin dilinden karar ver:\n\n| ipucu | kullan |\n| --- | --- |\n| Eşit parçalara kesmek, en büyük kare parça, en az sayıda parça, eşit aralıklı dikim | EBOB |\n| Yeniden buluşmak, birlikte çalmak, karolarla en küçük kare oluşturmak | EKOK |\n\nEBOB problemleri bir bütünü **küçültme**, EKOK problemleri küçük parçaları bir araya getirip **büyütme** problemleridir.\n\nBir sayı a, b ve c'ye bölündüğünde hep **aynı kalanı** veriyorsa sayı `EKOK(a, b, c) · k + kalan` biçimindedir. Kalanlar farklı ama her bölen ile kalanı arasındaki fark aynıysa sayı `EKOK · k − fark` biçimindedir: 4'e bölümünden 3, 5'e bölümünden 4 kalanını veren sayılar 20k − 1'dir."
    },
    {
      h: "Bağlam: bahçe düzenleme",
      body: "Uzun kenarı 84 m, kısa kenarı 60 m olan dikdörtgen bir bahçenin çevresine köşelere de gelecek şekilde eşit aralıklarla fidan dikilecek. En az fidan için aralık en büyük olmalıdır: EBOB(84, 60) = 12 m.\n\nÇevre 2 · (84 + 60) = 288 m olduğundan fidan sayısı 288 / 12 = 24'tür. **Kapalı** bir çizgide (çevre) fidan sayısı aralık sayısına eşittir; açık bir yolda ise aralık sayısından 1 fazladır.\n\n> TYT'de nasıl sorulur? Beceri temelli sorularda bir zaman çizelgesi, otobüs kalkış tablosu ya da karo döşeme planı verilir. Önce problemin küçültme mi büyütme mi olduğunu belirle."
    }
  ],
  keyPoints: [
    "1 asal değildir; 2 tek çift asal sayıdır.",
    "A = aˣ · bʸ · cᶻ ise pozitif bölen sayısı (x + 1)(y + 1)(z + 1); tam sayı bölen sayısı bunun 2 katıdır.",
    "Pozitif bölen sayısı tek olan sayılar tam karedir.",
    "EBOB: ortak asalların en küçük üslüleri; EKOK: bütün asalların en büyük üslüleri.",
    "İki sayı için EBOB · EKOK = a · b.",
    "Ardışık sayılar aralarında asaldır; aralarında asal sayıların EKOK'u çarpımlarıdır.",
    "Kesme, bölme, eşit aralık → EBOB; buluşma, birleştirme, kare oluşturma → EKOK."
  ],
  pitfalls: [
    "1'i asal saymak ya da 2'yi asal listesinde unutmak.",
    "EBOB · EKOK = a · b bağıntısını üç sayıya uygulamak.",
    "Tam sayı bölenleri sorulduğunda negatif bölenleri saymamak.",
    "Kapalı bir çevrede fidan sayısına 1 eklemek.",
    "Problemde EBOB yerine EKOK (ya da tersini) kullanmak; önce küçültme mi büyütme mi olduğuna karar ver."
  ],
  examples: [
    {
      q: "Bir sayının 6'ya, 8'e ve 10'a bölümünden kalan her seferinde 5'tir. Bu koşulu sağlayan üç basamaklı en küçük sayı kaçtır?",
      a: "Kalanlar eşit olduğundan sayı, EKOK'un bir katının 5 fazlasıdır.\n\n6 = 2 · 3, 8 = 2³, 10 = 2 · 5 ⇒ EKOK = 2³ · 3 · 5 = 120.\n\nSayı = 120k + 5. k = 0 için 5 bulunur ama üç basamaklı değildir; k = 1 için 125 bulunur. Cevap 125."
    },
    {
      q: "Saat 08.00'de aynı duraktan birlikte kalkan iki otobüsten biri 12 dakikada, diğeri 18 dakikada bir kalkıyor. İki otobüs bu duraktan 08.00'den sonra ilk kez saat kaçta birlikte kalkar?",
      a: "Birlikte kalkış, geçen süre iki sürenin ortak katı olduğunda gerçekleşir; ilk kez olması için en küçük ortak kat gerekir.\n\n12 = 2² · 3 ve 18 = 2 · 3² ⇒ EKOK = 2² · 3² = 36 dakika.\n\nOtobüsler 08.36'da yeniden birlikte kalkar."
    }
  ],
  quiz: [
    {
      q: "180 sayısının asal olmayan pozitif bölenlerinin sayısı kaçtır?",
      choices: ["15", "16", "18", "30", "36"],
      answer: 0,
      why: "180 = 2² · 3² · 5 ⇒ pozitif bölen sayısı (2 + 1)(2 + 1)(1 + 1) = 18. Asal bölenler 2, 3 ve 5 olmak üzere 3 tanedir: 18 − 3 = 15. 1 asal olmadığından bu 15'in içindedir."
    },
    {
      q: "a ve b pozitif tam sayılardır. EBOB(a, b) = 6, EKOK(a, b) = 90 ve a < b olduğuna göre a + b toplamının alabileceği en küçük değer kaçtır?",
      choices: ["24", "30", "36", "42", "48"],
      answer: 4,
      why: "a = 6m ve b = 6n (m ile n aralarında asal, m < n) yazılır. EBOB · EKOK = a · b ⇒ 6 · 90 = 36mn ⇒ mn = 15. (m, n) = (1, 15) için a + b = 6 + 90 = 96; (3, 5) için a + b = 18 + 30 = 48. En küçük değer 48'dir."
    },
    {
      q: "Bir marangoz, boyutları 150 cm × 90 cm olan dikdörtgen biçimli bir tahta levhayı hiç artmayacak şekilde, birbirine eş ve olabildiğince büyük karelere kesmek istiyor. Marangoz kaç kare parça elde eder?",
      choices: ["9", "10", "12", "15", "18"],
      answer: 3,
      why: "Karenin kenarı iki kenarı da tam bölmeli ve en büyük olmalıdır: EBOB(150, 90) = 30 cm. Uzun kenar boyunca 150 / 30 = 5, kısa kenar boyunca 90 / 30 = 3 kare sığar: 5 · 3 = 15 kare."
    },
    {
      q: "Bir hastanede A cihazı 15 dakikada, B cihazı 20 dakikada, C cihazı 30 dakikada bir otomatik kalibrasyon yapıyor. Üç cihaz saat 09.10'da birlikte kalibrasyon yaptığına göre aynı gün içinde, 09.10'dan sonra üçünün birlikte kalibrasyon yaptığı üçüncü an saat kaçtır?",
      choices: ["10.10", "11.10", "12.10", "13.10", "14.10"],
      answer: 2,
      why: "Birlikte kalibrasyon EKOK(15, 20, 30) dakikada bir tekrarlanır: 15 = 3 · 5, 20 = 2² · 5, 30 = 2 · 3 · 5 ⇒ EKOK = 2² · 3 · 5 = 60 dakika. 09.10'dan sonra 10.10, 11.10 ve üçüncü olarak 12.10'da birlikte kalibrasyon yapılır."
    },
    {
      q: "Pozitif bölen sayısı 12 olan en küçük doğal sayı kaçtır?",
      choices: ["48", "60", "72", "84", "96"],
      answer: 1,
      why: "12 = 3 · 2 · 2 = 4 · 3 = 6 · 2 = 12 biçimlerinde yazılabilir. Her biri için en küçük sayı: 2² · 3 · 5 = 60, 2³ · 3² = 72, 2⁵ · 3 = 96, 2¹¹ = 2048. En küçüğü 60'tır. (48 = 2⁴ · 3 sayısının 10 böleni vardır; 84'ün 12 böleni vardır ama 84 > 60.)"
    }
  ],
  video: [
    {
      type: "intro",
      title: "Asal Sayılar, EBOB ve EKOK",
      subtitle: "Sayıların yapı taşları",
      say: "Merhaba! Bu derste sayıların yapı taşlarını, yani asal sayıları konuşacağız. Asal çarpanlara ayırmayı, bölen sayısını ve TYT'de her yıl karşına çıkan en büyük ortak bölen ile en küçük ortak kat problemlerini adım adım çözeceğiz."
    },
    {
      type: "bullets",
      title: "Asal sayılar",
      items: ["1'den büyük, yalnızca 1'e ve kendine bölünür", "1 asal değildir", "2 tek çift asaldır", "Ardışık sayılar aralarında asaldır"],
      say: "Asal sayılar yalnızca bire ve kendisine bölünen, birden büyük doğal sayılardır. Bir asal değildir. İki ise hem en küçük hem de tek çift asal sayıdır. Ortak böleni yalnızca bir olan sayılara da aralarında asal denir."
    },
    {
      type: "formula",
      title: "Pozitif bölen sayısı",
      formula: "A = aˣ · bʸ ⇒ (x + 1)(y + 1)",
      note: "360 = 2³ · 3² · 5 ⇒ 4 · 3 · 2 = 24",
      say: "Sayıyı asal çarpanlarına ayır, her asalın üssüne bir ekle ve bunları çarp. Üç yüz altmış, iki üzeri üç çarpı üç kare çarpı beştir. Dört çarpı üç çarpı iki, yani yirmi dört pozitif böleni vardır."
    },
    {
      type: "compare",
      title: "EBOB ve EKOK",
      left: { label: "EBOB", items: ["Ortak asallar, küçük üsler", "Kesme, bölme, eşit aralık", "En büyük kare parça"] },
      right: { label: "EKOK", items: ["Bütün asallar, büyük üsler", "Buluşma, birlikte çalma", "Karolarla en küçük kare"] },
      say: "En büyük ortak bölende ortak asalların en küçük üslülerini, en küçük ortak katta ise bütün asalların en büyük üslülerini çarparız. Bir bütünü eşit parçalara kesiyorsan en büyük ortak bölen, olayların yeniden buluşmasını arıyorsan en küçük ortak kat gerekir."
    },
    {
      type: "formula",
      title: "İki sayı için kısa yol",
      formula: "EBOB(a, b) · EKOK(a, b) = a · b",
      note: "Yalnızca iki sayı için geçerli",
      say: "İki sayının en büyük ortak böleni ile en küçük ortak katının çarpımı, sayıların çarpımına eşittir. Bu kısa yol yalnızca iki sayı için çalışır; üç sayıda kullanma."
    },
    {
      type: "example",
      title: "Otobüs sorusu",
      q: "12 ve 18 dakikada bir kalkan iki otobüs 08.00'de birlikte kalktı. Sonra ilk kez ne zaman birlikte kalkarlar?",
      a: "EKOK(12, 18) = 36 ⇒ 08.36",
      say: "Bu bir buluşma sorusu, yani en küçük ortak katı arıyoruz. On iki ile on sekizin en küçük ortak katı otuz altıdır. Otobüsler sekizi otuz altı geçe yeniden birlikte kalkar."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["1 asal değil, 2 tek çift asal", "Bölen sayısı: üslere 1 ekle, çarp", "Kesme → EBOB, buluşma → EKOK", "EBOB · EKOK = a · b (iki sayı)"],
      say: "Özetleyelim: Bir asal değildir, iki tek çift asaldır. Bölen sayısı için üslere bir ekleyip çarp. Kesme sorularında en büyük ortak bölen, buluşma sorularında en küçük ortak kat kullan. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "matematik",
  id: "mat-say-u3",
  order: 102,
  title: "Rasyonel Sayılar ve Gerçek Sayı Aralıkları",
  grade: 9,
  maarif: "Matematik 9. sınıf, 1. tema: Sayılar (MAT.9.1.2: gerçek sayı aralıklarını küme sembol ve işlemleriyle gösterme; MAT.9.1.3: sayı kümelerinin sıralama ve işlem özellikleri)"
});

TYT.topic({
  unit: "mat-say-u3",
  id: "mat-rasyonel-sayilar",
  title: "Rasyonel Sayılar ve Ondalık Gösterim",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Rasyonel sayılarla dört işlemi, kesirleri sıralamanın kısa yollarını, ondalık gösterimle işlem yapmayı ve devirli ondalık açılımları kesre çevirmeyi öğreneceksin.",
  goals: [
    "Rasyonel sayılarla dört işlemi işlem önceliğine uygun yapar.",
    "Kesirleri payda–pay eşitleme ve 1'e uzaklık yöntemleriyle sıralar.",
    "Ondalık gösterimleri kesre çevirerek işlem yapar.",
    "Devirli ondalık açılımları rasyonel sayı olarak yazar."
  ],
  sections: [
    {
      h: "Rasyonel sayılarla işlemler",
      body: "a ve b tam sayı, b ≠ 0 olmak üzere a/b biçimindeki sayılara rasyonel sayı denir. Pay ve payda 0'dan farklı aynı sayıyla çarpılır ya da bölünürse kesrin değeri değişmez.\n\n- **Toplama ve çıkarma:** Paydalar eşitlenir: `2/3 + 1/4 = 8/12 + 3/12 = 11/12`.\n- **Çarpma:** Paylar ve paydalar çarpılır; önce sadeleştirmek işi kısaltır.\n- **Bölme:** Birinci kesir ikincinin **tersiyle** çarpılır: `(3/5) ÷ (9/10) = (3/5) · (10/9) = 2/3`.\n\nİşlem önceliği: parantez, üs, çarpma–bölme (soldan sağa), toplama–çıkarma (soldan sağa). **Merdiven kesirlerde** en alttaki kesirden başlanıp yukarı çıkılır: `1 + 1 / (1 + 1/2) = 1 + 1 / (3/2) = 1 + 2/3 = 5/3`."
    },
    {
      h: "Kesirleri sıralama",
      body: "- Paydalar eşitse payı büyük olan büyüktür.\n- Paylar eşitse (pozitif kesirlerde) paydası **küçük** olan büyüktür: 5/7 > 5/9.\n- Pay ile payda arasındaki fark sabitse: Basit kesirlerde (pay < payda) sayılar büyüdükçe kesir büyür ve 1'e yaklaşır: 3/4 < 7/8 < 11/12. Bileşik kesirlerde ise sayılar büyüdükçe kesir küçülür: 4/3 > 8/7.\n- Hiçbiri tutmuyorsa **1'e uzaklığı** karşılaştır: 7/8 = 1 − 1/8 ve 9/10 = 1 − 1/10 olduğundan 9/10 daha büyüktür.\n\nNegatif sayılarda sıralama tersine döner: 1/3 < 1/2 iken −1/3 > −1/2'dir.\n\n> İpucu: Çapraz çarpım hızlıdır. b ve d pozitifken a/b ile c/d karşılaştırılırken a · d ile b · c karşılaştırılır."
    },
    {
      h: "Ondalık gösterim",
      body: "Paydası 10'un kuvveti olan kesirler ondalık gösterimle yazılır: 0,7 = 7/10; 2,35 = 235/100 = 47/20.\n\n- **Toplama–çıkarma:** Virgüller alt alta gelecek şekilde yazılır.\n- **Çarpma:** Virgül yokmuş gibi çarpılır; virgülden sonraki basamak sayıları toplanır: 0,3 · 0,02 = 0,006.\n- **Bölme:** Bölen tam sayı olana kadar iki sayının virgülü aynı miktarda kaydırılır: `1,2 ÷ 0,04 = 120 ÷ 4 = 30`.\n\nKarışık ondalık işlemlerde her şeyi kesre ya da tam sayıya çevirmek hata riskini azaltır: (0,25 + 0,5) / 0,15 ifadesinde pay ve paydayı 100 ile çarpınca (25 + 50) / 15 = 5 olur."
    },
    {
      h: "Devirli ondalık açılımlar",
      body: "Sadeleşmiş hâlde paydası yalnızca 2 ve 5 çarpanlarını içeren kesirler sonlu ondalık açılım verir: 3/8 = 0,375. Paydada başka bir asal çarpan varsa açılım **devirlidir**: 1/3 = 0,333… = 0,3̅.\n\nDevirli sayıyı kesre çevirme kuralı:\n\n`Kesir = (Sayının tamamı − Devretmeyen kısım) / (Devreden basamak kadar 9, devretmeyen ondalık basamak kadar 0)`\n\n- 0,4̅ = 4/9\n- 0,1̅2̅ = 12/99 = 4/33\n- 1,2̅3̅ = (123 − 1) / 99 = 122/99\n- 0,25̅ = (25 − 2) / 90 = 23/90\n\n> Dikkat: **0,9̅ = 1**'dir; çünkü (9 − 0) / 9 = 1. Bu nedenle 2,9̅ = 3 olur. Devirli sayılar da rasyoneldir; irrasyonel sayıların ondalık açılımı devretmez."
    },
    {
      h: "Bağlam ve TYT notu",
      body: "Rasyonel sayılar günlük hayatta oranları ve paylaşımları ifade eder: bir tarifte 3/4 su bardağı süt, bir haritada 1/50.000 ölçek, bir ilaç prospektüsünde 2,5 ml doz gibi. Fiyat karşılaştırmasında birim fiyatı bulmak da bir kesir karşılaştırmasıdır: 1,5 litresi 45 TL olan meyve suyunun litresi 30 TL, 2 litresi 56 TL olanınki 28 TL'dir; büyük ambalaj daha ucuzdur.\n\n> TYT'de nasıl sorulur? Ya karmaşık görünen bir kesirli ifade sadeleştirilir ya da bir tabloda verilen kesir ve ondalık değerler karşılaştırılır. Seçeneklere bakmadan önce ifadeyi en sade hâline getir."
    }
  ],
  keyPoints: [
    "Bölmede ikinci kesir ters çevrilip çarpılır.",
    "Paylar eşitse paydası küçük olan pozitif kesir büyüktür.",
    "Pay–payda farkı sabitse basit kesirler büyüdükçe büyür, bileşik kesirler büyüdükçe küçülür.",
    "b, d > 0 iken a/b ile c/d karşılaştırmasında a · d ile b · c karşılaştırılır.",
    "Ondalık çarpmada virgülden sonraki basamak sayıları toplanır.",
    "Devirli sayı = (tamamı − devretmeyen) / (9'lar ve 0'lar).",
    "0,9̅ = 1; devirli ondalık açılımlar rasyoneldir."
  ],
  pitfalls: [
    "Kesirleri toplarken payları ve paydaları ayrı ayrı toplamak: 1/2 + 1/3 ≠ 2/5.",
    "Negatif kesirlerde sıralamanın tersine döndüğünü unutmak.",
    "0,25̅ ile 0,2̅5̅'i aynı sanmak; ilkinde yalnızca 5 devreder.",
    "Merdiven kesirde işleme en üstten başlamak.",
    "0,9̅'u 1'den küçük sanmak."
  ],
  examples: [
    {
      q: "a = 7/9, b = 9/11, c = 5/6 sayılarını küçükten büyüğe sıralayınız.",
      a: "Üç kesir de 1'den küçüktür; 1'e uzaklıklarına bakalım: 1 − 7/9 = 2/9, 1 − 9/11 = 2/11, 1 − 5/6 = 1/6 = 2/12.\n\nPaylar eşit (2) olduğundan paydası büyük olan uzaklık küçüktür: 2/12 < 2/11 < 2/9.\n\n1'e en yakın olan en büyüktür: `a < b < c`."
    },
    {
      q: "(0,3̅ + 0,16̅) / 0,5 işleminin sonucu kaçtır?",
      a: "0,3̅ = 3/9 = 1/3 ve 0,16̅ = (16 − 1) / 90 = 15/90 = 1/6.\n\nToplam: 1/3 + 1/6 = 2/6 + 1/6 = 1/2.\n\n0,5 = 1/2 olduğundan sonuç (1/2) ÷ (1/2) = 1."
    }
  ],
  quiz: [
    {
      q: "(1 − 1/3) · (1 − 1/4) · (1 − 1/5) · … · (1 − 1/20) çarpımının sonucu kaçtır?",
      choices: ["1/20", "1/19", "1/12", "1/10", "2/19"],
      answer: 3,
      why: "Her parantez (n − 1)/n biçimindedir: 2/3 · 3/4 · 4/5 · … · 19/20. Ardışık pay ve paydalar sadeleşir; ilk pay 2 ve son payda 20 kalır: 2/20 = 1/10."
    },
    {
      q: "0,2̅ + 0,1̅8̅ toplamı aşağıdakilerden hangisine eşittir?",
      choices: ["20/99", "40/99", "38/99", "4/9", "2/5"],
      answer: 1,
      why: "0,2̅ = 2/9 = 22/99 ve 0,1̅8̅ = 18/99. Toplam (22 + 18) / 99 = 40/99."
    },
    {
      q: "Bir markette aynı marka zeytinyağı üç farklı ambalajda satılıyor:\n\n| ambalaj | fiyat |\n| --- | --- |\n| 0,75 litre | 270 TL |\n| 2 litre | 680 TL |\n| 5 litre | 1650 TL |\n\nLitre fiyatı en yüksek olan ambalaj ile en düşük olan ambalajın litre fiyatları arasındaki fark kaç TL'dir?",
      choices: ["10", "20", "30", "40", "60"],
      answer: 2,
      why: "Litre fiyatları: 270 ÷ 0,75 = 27.000 ÷ 75 = 360 TL; 680 ÷ 2 = 340 TL; 1650 ÷ 5 = 330 TL. En yüksek 360, en düşük 330 TL'dir; fark 30 TL."
    },
    {
      q: "a = 13/15, b = 11/13, c = 15/17 olduğuna göre aşağıdaki sıralamalardan hangisi doğrudur?",
      choices: ["a < b < c", "a < c < b", "b < c < a", "c < a < b", "b < a < c"],
      answer: 4,
      why: "Üç kesirde de payda paydan 2 fazladır ve kesirler basit kesirdir. Bu durumda pay ve payda büyüdükçe kesir 1'e yaklaşır, yani büyür: 11/13 < 13/15 < 15/17 ⇒ b < a < c."
    },
    {
      q: "Bir sınıftaki öğrencilerin 2/5'i basketbol, kalan öğrencilerin 1/3'ü voleybol oynuyor; geri kalan 12 öğrenci ise hiçbir spor yapmıyor. Her öğrenci en fazla bir spor yaptığına göre sınıf kaç kişidir?",
      choices: ["30", "32", "36", "40", "45"],
      answer: 0,
      why: "Basketbol oynamayanlar sınıfın 3/5'idir. Bunların 1/3'ü voleybolcu, yani sınıfın 1/5'i. Hiç spor yapmayanlar 3/5 − 1/5 = 2/5'tir: (2/5) · x = 12 ⇒ x = 30. \"Kalanların 1/3'ü\" ifadesini sınıfın 1/3'ü sanan 45'i bulur."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Rasyonel Sayılar",
      subtitle: "Kesirler, ondalıklar ve devirli sayılar",
      say: "Merhaba! Bu derste rasyonel sayılarla işlem yapmayı, kesirleri hızlıca sıralamayı ve devirli ondalık sayıları kesre çevirmeyi öğreneceğiz. Bu beceriler TYT'deki hemen her işlem sorusunun temelidir."
    },
    {
      type: "steps",
      title: "Dört işlem",
      items: ["Toplama: paydaları eşitle", "Çarpma: payı payla, paydayı paydayla", "Bölme: ikinciyi ters çevir, çarp", "Merdiven kesir: en alttan başla"],
      say: "Toplarken ve çıkarırken paydaları eşitleriz. Çarparken payları ve paydaları ayrı ayrı çarparız. Bölerken ikinci kesri ters çevirip çarparız. Merdiven kesirlerde ise işleme en alttaki kesirden başlarız."
    },
    {
      type: "compare",
      title: "Sıralama kısa yolları",
      left: { label: "Basit kesir", items: ["Fark sabitse büyüdükçe büyür", "3/4 < 7/8 < 11/12"] },
      right: { label: "Bileşik kesir", items: ["Fark sabitse büyüdükçe küçülür", "4/3 > 8/7"] },
      say: "Pay ile payda arasındaki fark sabitse basit kesirler büyüdükçe bire yaklaşır ve büyür. Bileşik kesirler ise büyüdükçe yukarıdan bire yaklaşır, yani küçülür. Hiçbiri işe yaramazsa bire olan uzaklıklarını karşılaştır."
    },
    {
      type: "bullets",
      title: "Ondalık gösterim",
      items: ["Çarpma: virgülden sonraki basamakları topla", "Bölme: virgülü bölenden kurtar", "1,2 ÷ 0,04 = 120 ÷ 4 = 30"],
      say: "Ondalık sayılarla çarparken virgülü yok sayar, sonra virgülden sonraki basamak sayılarını toplarız. Bölerken iki sayının virgülünü aynı miktarda kaydırıp böleni tam sayı yaparız. Bir virgül iki bölü sıfır virgül sıfır dört, yüz yirmi bölü dört yani otuzdur."
    },
    {
      type: "formula",
      title: "Devirli sayıyı kesre çevir",
      formula: "(tamamı − devretmeyen) / (9'lar ve 0'lar)",
      note: "0,25̅ = (25 − 2) / 90 = 23/90",
      say: "Sayının tamamından devretmeyen kısmı çıkarırız. Paydaya devreden her basamak için dokuz, virgülden sonra devretmeyen her basamak için sıfır yazarız. Örneğin sıfır virgül yirmi beşte yalnızca beş devrediyorsa bu sayı yirmi üç bölü doksandır."
    },
    {
      type: "example",
      title: "Sıralama sorusu",
      q: "7/9, 9/11 ve 5/6'yı küçükten büyüğe sırala.",
      a: "1'e uzaklıklar: 2/9 > 2/11 > 2/12 ⇒ 7/9 < 9/11 < 5/6",
      say: "Üç kesir de birden küçük olduğu için bire uzaklıklarına bakarız. Uzaklıklar iki bölü dokuz, iki bölü on bir ve iki bölü on ikidir. Bire en yakın olan en büyüktür, bu yüzden beş bölü altı en büyük kesirdir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Bölmede ters çevir, çarp", "Negatiflerde sıralama tersine döner", "0,9̅ = 1", "Devirli sayılar rasyoneldir"],
      say: "Özetleyelim: Bölmede ikinci kesri ters çevir. Negatif kesirlerde sıralama tersine döner. Sıfır virgül dokuz devirli sayısı tam olarak bire eşittir ve bütün devirli sayılar rasyoneldir. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "mat-say-u3",
  id: "mat-esitsizlik-araliklar",
  title: "Basit Eşitsizlikler ve Aralıklar",
  minutes: 40,
  level: 2,
  freq: 3,
  summary: "Eşitsizliklerin özelliklerini, birinci dereceden eşitsizlik çözmeyi, açık ve kapalı aralıkları küme işlemleriyle göstermeyi ve değişkenlerin en büyük–en küçük değerlerini bulmayı öğreneceksin.",
  goals: [
    "Eşitsizliğin iki tarafına yapılan işlemlerin yönü nasıl etkilediğini açıklar.",
    "Birinci dereceden eşitsizlikleri çözer ve çözüm kümesini aralıkla gösterir.",
    "Gerçek sayı aralıklarında kesişim, birleşim ve fark işlemlerini yapar.",
    "Verilen aralıklardan toplam, fark ve çarpımın alabileceği değerleri belirler."
  ],
  sections: [
    {
      h: "Eşitsizliğin özellikleri",
      body: "a < b ise:\n\n- Her iki tarafa aynı sayı eklenir ya da çıkarılırsa yön değişmez: a + c < b + c.\n- Pozitif bir sayıyla çarpılır ya da bölünürse yön değişmez.\n- **Negatif bir sayıyla çarpılır ya da bölünürse yön değişir:** −2a > −2b.\n- a ile b aynı işaretliyse terslerinde yön değişir: 0 < a < b ⇒ 1/a > 1/b.\n\nKuvvet alırken dikkat: 0 < a < 1 ise a² < a, a > 1 ise a² > a olur. −1 < a < 0 ise a² pozitif olduğundan a < a² ve aynı zamanda a < a³ olur (örneğin a = −0,5 için a³ = −0,125)."
    },
    {
      h: "Birinci dereceden eşitsizlik çözme",
      body: "Denklem çözer gibi bilinmeyen yalnız bırakılır; tek fark, negatif sayıyla çarpma ya da bölmede yönün değişmesidir.\n\nÖrnek: `3 − 2x ≥ 11` ⇒ `−2x ≥ 8` ⇒ `x ≤ −4`.\n\n**Çift taraflı eşitsizliklerde** işlemler üç tarafa birden uygulanır: `−1 < 2x + 3 ≤ 9` ⇒ `−4 < 2x ≤ 6` ⇒ `−2 < x ≤ 3`. Bu aralıktaki tam sayılar −1, 0, 1, 2, 3'tür; 5 tanedir."
    },
    {
      h: "Aralıklar ve gösterimleri",
      body: "Gerçek sayılar sayı doğrusunun bütün noktalarını oluşturur; iki farklı gerçek sayı arasında sonsuz sayıda gerçek sayı vardır. Aralıklar bu doğrunun parçalarıdır:\n\n| gösterim | anlamı | sayı doğrusunda |\n| --- | --- | --- |\n| (a, b) | a < x < b | iki uç boş nokta |\n| [a, b] | a ≤ x ≤ b | iki uç dolu nokta |\n| [a, b) | a ≤ x < b | soldan kapalı, sağdan açık |\n| (a, ∞) | x > a | sağa doğru sınırsız |\n| (−∞, b] | x ≤ b | sola doğru sınırsız |\n\n∞ bir sayı değildir; bu yüzden sonsuz ucunda her zaman açık parantez kullanılır. Aralıklar birer küme olduğundan kesişim (∩), birleşim (∪) ve fark işlemleri yapılabilir.\n\nÖrnek: A = [−2, 5) ve B = (1, 7] için A ∩ B = (1, 5), A ∪ B = [−2, 7] ve A − B = [−2, 1] olur. 1 sayısı B'de olmadığı için A − B'ye dâhildir."
    },
    {
      h: "Değişkenlerin alabileceği değerler",
      body: "−3 < x < 2 ve 1 < y < 4 ise:\n\n- **Toplam:** Uçlar toplanır: `−2 < x + y < 6`.\n- **Fark:** Fark toplamaya çevrilir. −4 < −y < −1 olduğundan `−7 < x − y < 1` olur. Uçları doğrudan çıkarmak yanlış sonuç verir.\n- **Çarpım:** Dört uç çarpımı hesaplanır (−3 · 1 = −3, −3 · 4 = −12, 2 · 1 = 2, 2 · 4 = 8); en küçüğü ve en büyüğü alınır: `−12 < x · y < 8`.\n- **Kare:** Aralık 0'ı içeriyorsa karenin en küçük değeri 0'dır: −3 < x < 2 ise `0 ≤ x² < 9`.\n\nTam sayı değerler soruluyorsa sınırların açık mı kapalı mı olduğuna göre say."
    },
    {
      h: "Bağlamda eşitsizlik",
      body: "Eşitsizlikler sınırları modellemek için kullanılır: bir asansörün taşıma kapasitesi, bir otoparkın ücret tarifesi, bir sınavdaki geçme notu gibi. \"En az\" ≥, \"en çok\" ≤, \"fazla\" >, \"az\" < anlamına gelir.\n\nÖrneğin 630 kg kapasiteli bir asansöre 75 kg'lık bir görevli ve her biri 18 kg olan kolilerden x tane yüklenecekse `75 + 18x ≤ 630` ⇒ `x ≤ 30,8…` olduğundan en çok 30 koli taşınabilir.\n\n> TYT'de nasıl sorulur? Beceri temelli sorularda aralıklar bir tablodan ya da sayı doğrusu betimlemesinden okunur; çözüm kümesini küme işlemleriyle yazman beklenir."
    }
  ],
  keyPoints: [
    "Negatif sayıyla çarpma ya da bölmede eşitsizliğin yönü değişir.",
    "0 < a < b ise 1/a > 1/b.",
    "Açık uç ( ), kapalı uç [ ]; ∞ ucunda her zaman açık parantez kullanılır.",
    "Toplamda uçlar toplanır; farkı toplamaya çevir: x − y = x + (−y).",
    "Çarpımda dört uç çarpımına bak; en küçüğü ve en büyüğü al.",
    "Aralık 0'ı içeriyorsa x²'nin en küçük değeri 0'dır.",
    "0 < a < 1 ise a² < a; a > 1 ise a² > a."
  ],
  pitfalls: [
    "Negatif sayıya bölerken yönü çevirmeyi unutmak.",
    "x − y'nin aralığını bulurken uçları doğrudan çıkarmak.",
    "x²'nin aralığında uçların karesini alıp 0'ı unutmak.",
    "Tam sayıları sayarken açık uçtaki sayıyı dâhil etmek.",
    "∞ yanında köşeli parantez kullanmak."
  ],
  examples: [
    {
      q: "−2 ≤ a < 3 ve −4 < b ≤ 1 olduğuna göre 2a − b ifadesinin alabileceği kaç farklı tam sayı değeri vardır?",
      a: "2 ile çarp: −4 ≤ 2a < 6.\n\n−1 ile çarp, yön değişir: −1 ≤ −b < 4.\n\nTaraf tarafa topla: −5 ≤ 2a − b < 10. Sol uç kapalıdır (a = −2, b = 1 için −5 elde edilir), sağ uç açıktır.\n\nTam sayılar −5, −4, …, 9: 9 − (−5) + 1 = 15 tane."
    },
    {
      q: "A = (−∞, 3] ve B = [−1, 6) aralıkları veriliyor. A ∩ B ve B − A kümelerini bulunuz.",
      a: "A ∩ B, iki aralığın ortak kısmıdır: −1 ≤ x ≤ 3 ⇒ `A ∩ B = [−1, 3]`.\n\nB − A, B'de olup A'da olmayan sayılardır. 3, A'nın içinde olduğundan dışarıda kalır: `B − A = (3, 6)`."
    }
  ],
  quiz: [
    {
      q: "5 − 3x > 2x − 10 eşitsizliğini sağlayan en büyük tam sayı kaçtır?",
      choices: ["0", "1", "2", "3", "4"],
      answer: 2,
      why: "5 − 3x > 2x − 10 ⇒ −5x > −15. Negatif sayıya bölünce yön değişir: x < 3. Eşitsizlik kesin olduğu için 3 alınamaz; en büyük tam sayı 2'dir."
    },
    {
      q: "A = [−3, 4) ve B = (0, 6] aralıkları veriliyor. A − B kümesi aşağıdakilerden hangisidir?",
      choices: ["(−3, 0)", "[−3, 0)", "(4, 6]", "[−3, 6]", "[−3, 0]"],
      answer: 4,
      why: "A − B, A'da olup B'de olmayan sayılardır. B soldan açık olduğu için 0'ı içermez; bu yüzden 0, A − B'ye dâhildir. −3 de A'nın kapalı ucudur. Sonuç [−3, 0]."
    },
    {
      q: "Bir kargo firması, en, boy ve yükseklik toplamı 150 cm'yi geçmeyen paketleri standart tarifeden gönderiyor. Eni 40 cm olan ve boyu yüksekliğinin 2 katı olan bir paketin standart tarifeden gönderilebilmesi için yüksekliği en çok kaç santimetre olabilir? (Yükseklik tam sayıdır.)",
      choices: ["36", "37", "38", "40", "55"],
      answer: 0,
      why: "40 + 2h + h ≤ 150 ⇒ 3h ≤ 110 ⇒ h ≤ 36,6…. Yükseklik tam sayı olduğundan en çok 36 cm'dir. 37 cm için toplam 40 + 74 + 37 = 151 cm olur ve sınır aşılır."
    },
    {
      q: "−2 < x < 5 ve −3 < y < 1 olduğuna göre x · y çarpımının alabileceği kaç farklı tam sayı değeri vardır?",
      choices: ["17", "18", "19", "20", "21"],
      answer: 3,
      why: "Uç çarpımları: (−2)(−3) = 6, (−2) · 1 = −2, 5 · (−3) = −15, 5 · 1 = 5. En küçüğü −15, en büyüğü 6'dır ve uçlar açıktır: −15 < x · y < 6. Tam sayılar −14'ten 5'e kadardır: 5 − (−14) + 1 = 20."
    },
    {
      q: "Bir otoparkta x saat kalan araç için ödenecek ücret 40 + 15x TL'dir. Bir sürücü, ödeyeceği ücretin 85 TL'den az olmamasını ve 160 TL'den fazla olmamasını istiyor. Sürücünün otoparkta kalabileceği süre (saat) hangi aralıktadır?",
      choices: ["[3, 7]", "[3, 8]", "(3, 8)", "[2, 8]", "[3, 9)"],
      answer: 1,
      why: "85 ≤ 40 + 15x ≤ 160 ⇒ her taraftan 40 çıkar: 45 ≤ 15x ≤ 120 ⇒ 15'e böl: 3 ≤ x ≤ 8. \"Az olmasın\" ve \"fazla olmasın\" ifadeleri uçların dâhil olduğunu gösterir: [3, 8]."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Eşitsizlikler ve Aralıklar",
      subtitle: "Sınırlarla düşünmek",
      say: "Merhaba! Bu derste eşitsizliklerin kurallarını, çözüm kümelerini aralıklarla göstermeyi ve iki değişkenin toplamı, farkı ya da çarpımı için sınır bulmayı öğreneceğiz. Asansör kapasitesi gibi gerçek sınırları da eşitsizlikle modelleyeceğiz."
    },
    {
      type: "bullets",
      title: "Yön ne zaman değişir?",
      items: ["Sayı ekle, çıkar: değişmez", "Pozitifle çarp, böl: değişmez", "Negatifle çarp, böl: değişir", "Aynı işaretlilerin tersi: değişir"],
      say: "Eşitsizliğin iki tarafına aynı sayıyı ekleyip çıkarabilir, pozitif bir sayıyla çarpıp bölebilirsin; yön değişmez. Ama negatif bir sayıyla çarpar ya da bölersen eşitsizliğin yönü döner. Bu, TYT'nin en sevdiği tuzaklardan biridir."
    },
    {
      type: "compare",
      title: "Açık ve kapalı aralık",
      left: { label: "Açık uç", items: ["( ) parantez", "Uç dâhil değil", "< ve >"] },
      right: { label: "Kapalı uç", items: ["[ ] köşeli parantez", "Uç dâhil", "≤ ve ≥"] },
      say: "Normal parantez, ucun aralığa dâhil olmadığını gösterir. Köşeli parantez ise ucun dâhil olduğunu gösterir. Sonsuz bir sayı olmadığı için sonsuzun yanında her zaman normal parantez kullanırız."
    },
    {
      type: "steps",
      title: "Fark ve çarpım aralığı",
      items: ["Farkı toplamaya çevir: x + (−y)", "−y için uçları ters çevir", "Çarpımda dört uç çarpımını yaz", "En küçüğü ve en büyüğü seç"],
      say: "x eksi y için önce eksi y'nin aralığını bul, sonra toplama gibi uçları topla. Çarpım için dört uç çarpımını hesapla ve bunların en küçüğüyle en büyüğünü al."
    },
    {
      type: "example",
      title: "Tam sayı sayma",
      q: "−2 ≤ a < 3 ve −4 < b ≤ 1 ise 2a − b kaç tam sayı değeri alır?",
      a: "−5 ≤ 2a − b < 10 ⇒ −5, −4, …, 9 ⇒ 15 değer",
      say: "İki a, eksi dört ile altı arasındadır. Eksi b ise eksi bir ile dört arasındadır. Toplayınca eksi beşten ona kadar bir aralık çıkar; eksi beş dâhil, on dâhil değil. Böylece on beş tam sayı değeri buluruz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Negatifle çarpınca yön döner", "∞ yanında her zaman ( )", "Farkı toplamaya çevir", "x² için 0'ı unutma"],
      say: "Özetleyelim: Negatif sayıyla çarpınca yön döner ve sonsuzun yanında hep açık parantez kullanılır. Farkta uçları doğrudan çıkarma, toplamaya çevir. Aralık sıfırı içeriyorsa karenin en küçük değeri sıfırdır; şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "matematik",
  id: "mat-say-u4",
  order: 103,
  title: "Mutlak Değer",
  grade: 9,
  maarif: null
});

TYT.topic({
  unit: "mat-say-u4",
  id: "mat-mutlak-deger",
  title: "Mutlak Değer",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Mutlak değerin uzaklık anlamını, özelliklerini, içinin işaretine göre ifadeyi mutlak değerden kurtarmayı ve mutlak değerli denklem ile eşitsizlikleri çözmeyi öğreneceksin.",
  goals: [
    "Mutlak değeri sayı doğrusunda uzaklık olarak yorumlar.",
    "İçinin işaretine göre ifadeyi mutlak değerden kurtarır.",
    "Mutlak değerli denklemlerin çözüm kümesini bulur.",
    "|x − a| < b ve |x − a| > b eşitsizliklerinin çözümünü aralıkla gösterir."
  ],
  sections: [
    {
      h: "Tanım: uzaklık",
      body: "Bir x sayısının mutlak değeri |x|, sayı doğrusunda x'in 0'a olan uzaklığıdır. Uzaklık negatif olamayacağı için **|x| ≥ 0**'dır.\n\n`|x| = x (x ≥ 0 ise)` ve `|x| = −x (x < 0 ise)`\n\nÖrneğin |−7| = 7 ve |0| = 0. Benzer şekilde **|x − a|**, x ile a arasındaki uzaklıktır. |x − 3| = 5 demek \"3'e uzaklığı 5 olan sayılar\" demektir: x = 8 ya da x = −2."
    },
    {
      h: "Özellikler",
      body: "- |a| = |−a| ve |a − b| = |b − a|\n- |a · b| = |a| · |b| ve |a / b| = |a| / |b| (b ≠ 0)\n- |a|² = a² ve √(a²) = |a|\n- **|a + b| ≤ |a| + |b|** (üçgen eşitsizliği); eşitlik, a ile b aynı işaretliyse ya da biri 0 ise sağlanır.\n- |x| + |y| = 0 ise x = 0 ve y = 0'dır.\n\nSon özellik çok sorulur: Negatif olmayan iki ifadenin toplamı 0 ise ikisi de 0'dır. |a − 2| + |b + 5| = 0 ise a = 2 ve b = −5'tir.\n\n> Dikkat: √(x²) ifadesi x değil |x|'tir. x = −3 için √9 = 3 = |−3| olur."
    },
    {
      h: "Mutlak değerden kurtarma",
      body: "İfadeyi mutlak değerden çıkarmak için **içinin işaretine** bak:\n\n- İçi pozitif ya da 0 ise ifade aynen çıkar.\n- İçi negatif ise ifade **−1 ile çarpılarak** çıkar: x < 2 ise |x − 2| = −(x − 2) = 2 − x.\n\nÖrnek: 1 < x < 4 ise |x − 1| + |x − 4| = (x − 1) + (4 − x) = 3. Sonucun x'ten bağımsız çıkması, 1 ile 4 arasındaki her noktanın bu iki sayıya uzaklıkları toplamının 3 olduğunu gösterir.\n\nBirden çok **kritik nokta** varsa (içleri sıfır yapan değerler) sayı doğrusunu bu noktalarla bölgelere ayır ve her bölgede ayrı çalış."
    },
    {
      h: "Mutlak değerli denklemler",
      body: "- `|f(x)| = a` ve a > 0 ise `f(x) = a` ya da `f(x) = −a` olur.\n- a = 0 ise yalnızca f(x) = 0'dır; **a < 0 ise çözüm yoktur.**\n- `|f(x)| = |g(x)|` ise `f(x) = g(x)` ya da `f(x) = −g(x)` olur.\n- `|f(x)| = g(x)` biçiminde sağ taraf bilinmeyen içeriyorsa bulunan köklerde **g(x) ≥ 0** koşulunu kontrol et.\n\nÖrnek: |2x − 1| = x + 4 için 2x − 1 = x + 4 ⇒ x = 5 ya da 2x − 1 = −x − 4 ⇒ x = −1. Kontrol: x = 5 için sağ taraf 9, x = −1 için 3; ikisi de negatif olmadığından ikisi de çözümdür. Kökler toplamı 4'tür."
    },
    {
      h: "Mutlak değerli eşitsizlikler",
      body: "b > 0 olmak üzere:\n\n`|x − a| < b ⇔ a − b < x < a + b` (a'ya uzaklığı b'den küçük)\n\n`|x − a| > b ⇔ x < a − b veya x > a + b`\n\n|x − 3| ≤ 5 ⇒ −2 ≤ x ≤ 8; bu aralıkta 11 tam sayı vardır. |2x + 1| > 7 ⇒ 2x + 1 > 7 ya da 2x + 1 < −7 ⇒ x > 3 ya da x < −4.\n\n**Bağlam:** Bir fabrikada 500 g olarak paketlenen unun gerçek ağırlığı x gram olsun. Kalite standardı en fazla 12 g sapmaya izin veriyorsa `|x − 500| ≤ 12` yazılır: 488 ≤ x ≤ 512. Beceri temelli sorularda mutlak değer çoğunlukla bu tür **tolerans** ve **uzaklık** bağlamlarıyla karşına çıkar."
    }
  ],
  keyPoints: [
    "|x| ≥ 0; |x|, x'in 0'a, |x − a| ise x'in a'ya uzaklığıdır.",
    "İçi negatifse ifade −1 ile çarpılarak dışarı çıkar.",
    "√(x²) = |x| ve |a · b| = |a| · |b|.",
    "|x| + |y| = 0 ise x = y = 0.",
    "|f(x)| = a (a > 0) ⇒ f(x) = a veya f(x) = −a; a < 0 ise çözüm yoktur.",
    "|x − a| < b ⇔ a − b < x < a + b; |x − a| > b ⇔ x < a − b veya x > a + b.",
    "|a + b| ≤ |a| + |b|."
  ],
  pitfalls: [
    "√(x²) ifadesini x diye yazmak.",
    "|f(x)| = g(x) denkleminde g(x) ≥ 0 kontrolünü atlamak.",
    "|x| = −3 gibi denklemlere çözüm aramak.",
    "|x − a| > b eşitsizliğinin çözümünü tek bir aralık gibi (\"ve\" ile) yazmak.",
    "Mutlak değerden çıkarırken yalnızca ilk terimin işaretini değiştirmek: x < 5 ise |x − 5| = −x + 5'tir, −x − 5 değil."
  ],
  examples: [
    {
      q: "a < 0 < b olduğuna göre |a − b| + |b| − |a| ifadesinin eşiti nedir?",
      a: "Her mutlak değerin içinin işaretini belirle:\n\n- a − b < 0 ⇒ |a − b| = b − a\n- b > 0 ⇒ |b| = b\n- a < 0 ⇒ |a| = −a\n\nİfade: (b − a) + b − (−a) = b − a + b + a = `2b`."
    },
    {
      q: "|x − 4| + |x + 2| = 10 denkleminin kökler toplamı kaçtır?",
      a: "Kritik noktalar −2 ve 4'tür.\n\n- x ≥ 4: (x − 4) + (x + 2) = 2x − 2 = 10 ⇒ x = 6 (uygun).\n- −2 ≤ x < 4: (4 − x) + (x + 2) = 6 ≠ 10 ⇒ çözüm yok.\n- x < −2: (4 − x) + (−x − 2) = 2 − 2x = 10 ⇒ x = −4 (uygun).\n\nKökler toplamı 6 + (−4) = 2.\n\n> Uzaklık yorumu: 4 ile −2 arası 6 birimdir; toplam 10 olması için iki uçtan da 2 birim dışarı çıkılır: 6 ve −4."
    }
  ],
  quiz: [
    {
      q: "|3x − 6| = 12 denkleminin kökler toplamı kaçtır?",
      choices: ["2", "4", "6", "8", "12"],
      answer: 1,
      why: "3x − 6 = 12 ⇒ x = 6 ya da 3x − 6 = −12 ⇒ x = −2. Kökler toplamı 6 + (−2) = 4."
    },
    {
      q: "x < −3 olduğuna göre |x + 3| − |x − 1| ifadesinin eşiti aşağıdakilerden hangisidir?",
      choices: ["−4", "4", "2x + 2", "−2x − 2", "2x − 4"],
      answer: 0,
      why: "x < −3 iken x + 3 < 0 ve x − 1 < 0'dır. |x + 3| = −x − 3 ve |x − 1| = −x + 1. Fark (−x − 3) − (−x + 1) = −4."
    },
    {
      q: "Bir ilaç fabrikasında tabletlerdeki etken madde miktarının 250 mg olması hedefleniyor ve bu değerden en fazla 4 mg sapmaya izin veriliyor. Kalite kontrolde ölçülen değerler 245, 247, 250, 252, 253 ve 254 mg olan altı tabletten kaç tanesi standarda uygundur?",
      choices: ["1", "2", "3", "4", "5"],
      answer: 4,
      why: "Uygunluk koşulu |x − 250| ≤ 4, yani 246 ≤ x ≤ 254'tür. 247, 250, 252, 253 ve 254 bu aralıktadır; 245 değildir. \"En fazla 4 mg\" ifadesi sınırın dâhil olduğunu gösterir; 254'ü dışarıda bırakan 4'ü bulur."
    },
    {
      q: "|2x − 5| < 7 eşitsizliğini sağlayan kaç tam sayı vardır?",
      choices: ["4", "5", "6", "7", "8"],
      answer: 2,
      why: "−7 < 2x − 5 < 7 ⇒ −2 < 2x < 12 ⇒ −1 < x < 6. Tam sayılar 0, 1, 2, 3, 4, 5'tir; 6 tane."
    },
    {
      q: "Düz bir sahil yolundaki kilometre taşlarına göre A kafesi 10. km'de, B iskelesi 22. km'dedir. Bir gezgin, A'ya ve B'ye olan uzaklıklarının toplamı 20 km olan bir noktada kamp kuracaktır. Gezginin kamp kurabileceği noktaların kilometre değerlerinin toplamı kaçtır?",
      choices: ["16", "24", "28", "32", "36"],
      answer: 3,
      why: "|x − 10| + |x − 22| = 20. 10 ile 22 arasındaki her noktada uzaklıklar toplamı 12'dir, 20 olamaz. x > 22 için 2x − 32 = 20 ⇒ x = 26; x < 10 için 32 − 2x = 20 ⇒ x = 6. Toplam 6 + 26 = 32."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Mutlak Değer",
      subtitle: "Sıfıra olan uzaklık",
      say: "Merhaba! Bu derste mutlak değeri bir uzaklık olarak düşünmeyi öğreneceğiz. İfadeleri mutlak değerden kurtarmayı, mutlak değerli denklemleri ve eşitsizlikleri adım adım çözeceğiz. Son olarak üretimdeki tolerans gibi gerçek bir bağlama bakacağız."
    },
    {
      type: "formula",
      title: "Tanım",
      formula: "|x| = x (x ≥ 0),  |x| = −x (x < 0)",
      note: "|x − a|: x ile a arasındaki uzaklık",
      say: "Bir sayının mutlak değeri, sayı doğrusunda sıfıra olan uzaklığıdır ve asla negatif olmaz. İçi pozitifse aynen çıkar, negatifse eksi birle çarpılarak çıkar. x eksi a'nın mutlak değeri ise x ile a arasındaki uzaklıktır."
    },
    {
      type: "bullets",
      title: "Önemli özellikler",
      items: ["|a · b| = |a| · |b|", "√(x²) = |x|", "|x| + |y| = 0 ⇒ x = y = 0", "|a + b| ≤ |a| + |b|"],
      say: "Çarpımın mutlak değeri, mutlak değerlerin çarpımıdır. x karenin karekökü x değil, x'in mutlak değeridir. İki mutlak değerin toplamı sıfırsa ikisi de sıfırdır. Bu özellik sorularda çok sık kullanılır."
    },
    {
      type: "steps",
      title: "Denklem çözme",
      items: ["|f(x)| = a, a > 0: f(x) = ±a", "a < 0 ise çözüm yok", "|f(x)| = g(x): g(x) ≥ 0 kontrolü", "Çok kritik nokta: bölgelere ayır"],
      say: "Mutlak değer pozitif bir sayıya eşitse içi o sayıya ya da onun negatifine eşittir. Negatif bir sayıya eşitse çözüm yoktur. Sağ tarafta bilinmeyen varsa bulduğun kökleri mutlaka kontrol et."
    },
    {
      type: "compare",
      title: "Eşitsizlikler",
      left: { label: "|x − a| < b", items: ["a − b < x < a + b", "Tek aralık: \"ve\""] },
      right: { label: "|x − a| > b", items: ["x < a − b veya x > a + b", "İki parça: \"veya\""] },
      say: "Uzaklık b'den küçükse x, a'nın çevresinde tek bir aralıktadır. Uzaklık b'den büyükse x bu aralığın dışında, iki ayrı parçadadır. Birincisi ve bağlacıyla, ikincisi veya bağlacıyla yazılır."
    },
    {
      type: "example",
      title: "Tolerans sorusu",
      q: "Paket 500 g, izin verilen sapma en fazla 12 g. Ağırlık hangi aralıkta olmalı?",
      a: "|x − 500| ≤ 12 ⇒ 488 ≤ x ≤ 512",
      say: "Gerçek ağırlığın beş yüz gramdan uzaklığı en fazla on iki gram olmalı. Bu, x eksi beş yüzün mutlak değerinin on ikiden küçük ya da ona eşit olması demektir. Paket dört yüz seksen sekiz ile beş yüz on iki gram arasında olmalıdır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Mutlak değer = uzaklık ≥ 0", "İçi negatifse −1 ile çarp", "|f(x)| = negatif ⇒ çözüm yok", "< ise tek aralık, > ise iki parça"],
      say: "Özetleyelim: Mutlak değer bir uzaklıktır, bu yüzden negatif olamaz ve negatif bir sayıya eşitlenemez. İçi negatifse eksi birle çarparak çıkar. Küçüktür tek aralık, büyüktür iki parça verir; şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "matematik",
  id: "mat-say-u5",
  order: 104,
  title: "Üslü ve Köklü Sayılar",
  grade: 9,
  maarif: "Matematik 9. sınıf, 1. tema: Sayılar (MAT.9.1.1: gerçek sayıların üslü ve köklü gösterimleriyle yapılan işlemler hakkında akıl yürütme)"
});

TYT.topic({
  unit: "mat-say-u5",
  id: "mat-uslu-sayilar",
  title: "Üslü Sayılar",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Üslü sayıların tanımını, çarpma–bölme–kuvvet kurallarını, sıfır ve negatif üssü, üslü denklemleri, sayı karşılaştırmayı ve bilimsel gösterimi öğreneceksin.",
  goals: [
    "Üslü ifadelerde çarpma, bölme ve kuvvet alma kurallarını uygular.",
    "Negatif tabanlı ve negatif üslü ifadelerin değerini ve işaretini belirler.",
    "Tabanları ya da üsleri eşitleyerek üslü denklemleri çözer.",
    "Çok büyük ve çok küçük sayıları bilimsel gösterimle ifade eder ve karşılaştırır."
  ],
  sections: [
    {
      h: "Tanım, sıfır ve negatif üs",
      body: "n pozitif tam sayı olmak üzere `aⁿ = a · a · … · a` (n tane a) yazılır. Burada a taban, n üstür.\n\n- `a⁰ = 1` (a ≠ 0). **0⁰ tanımsızdır.**\n- `a⁻ⁿ = 1 / aⁿ` (a ≠ 0): 2⁻³ = 1/8 ve (2/3)⁻² = (3/2)² = 9/4.\n- 1'in her kuvveti 1, 0'ın her pozitif kuvveti 0'dır.\n\nNegatif üs sayıyı negatif yapmaz; yalnızca tabanı ters çevirir. 2⁻³ pozitif bir sayıdır."
    },
    {
      h: "İşaret kuralları",
      body: "- (−a)ⁿ ifadesi n çiftse pozitif, n tekse negatiftir: (−3)² = 9, (−3)³ = −27.\n- **−aⁿ** ifadesinde üs yalnızca a'ya aittir: −3² = −9.\n- Pozitif bir tabanın her kuvveti pozitiftir.\n\nÖrnek: (−1)ⁿ ifadesi n çiftse 1, tekse −1'dir. Bu yüzden (−1)¹⁰¹ + (−1)¹⁰⁰ = −1 + 1 = 0 olur."
    },
    {
      h: "Temel kurallar",
      body: "| kural | örnek |\n| --- | --- |\n| aᵐ · aⁿ = aᵐ⁺ⁿ | 2³ · 2⁴ = 2⁷ |\n| aᵐ / aⁿ = aᵐ⁻ⁿ | 5⁶ / 5² = 5⁴ |\n| (aᵐ)ⁿ = aᵐⁿ | (3²)³ = 3⁶ |\n| aⁿ · bⁿ = (a · b)ⁿ | 2⁵ · 5⁵ = 10⁵ |\n| aⁿ / bⁿ = (a / b)ⁿ | 6³ / 2³ = 3³ |\n\n**Toplama ve çıkarmada böyle bir kural yoktur**; ancak benzer terimler ortak paranteze alınır: 3ⁿ⁺² + 3ⁿ = 3ⁿ(9 + 1) = 10 · 3ⁿ. Aynı terimlerin toplamı katsayı olarak yazılır: 2ⁿ + 2ⁿ = 2 · 2ⁿ = 2ⁿ⁺¹.\n\n> Dikkat: Çarpmada üsler toplanır, kuvvetin kuvvetinde çarpılır. 2³ · 2⁴ = 2⁷'dir, 2¹² değil."
    },
    {
      h: "Üslü denklemler",
      body: "- **Tabanlar eşitse üsler eşittir:** aˣ = aʸ ⇒ x = y (a ≠ 0, a ≠ 1, a ≠ −1). 2ˣ⁻¹ = 32 ⇒ 2ˣ⁻¹ = 2⁵ ⇒ x = 6.\n- **Üsler eşitse:** xⁿ = yⁿ iken n tekse x = y; n çiftse x = y ya da x = −y.\n- aˣ = 1 ise ya x = 0 (a ≠ 0) ya da a = 1'dir; a = −1 ise x çift olmalıdır.\n\nÖrnek: 4ˣ⁺¹ = 8ˣ ⇒ 2²ˣ⁺² = 2³ˣ ⇒ 2x + 2 = 3x ⇒ x = 2.\n\n> İpucu: Farklı tabanları **ortak asal tabana** çevir: 4 = 2², 8 = 2³, 27 = 3³, 0,25 = 1/4 = 2⁻²."
    },
    {
      h: "Sayı karşılaştırma ve bilimsel gösterim",
      body: "Üslü sayıları karşılaştırmak için **tabanları ya da üsleri eşitle**:\n\n- a = 2³⁰, b = 3²⁰, c = 5¹⁰ için üslerin EBOB'u 10'dur: a = 8¹⁰, b = 9¹⁰, c = 5¹⁰ ⇒ c < a < b.\n- Taban 0 ile 1 arasındaysa üs büyüdükçe sayı küçülür: (0,5)³ < (0,5)².\n\n**Bilimsel gösterim**, bir sayının `a · 10ⁿ` (1 ≤ |a| < 10, n tam sayı) biçiminde yazılmasıdır. Işığın boşluktaki hızı yaklaşık 3 · 10⁸ m/s, bir bakteri hücresinin boyu yaklaşık 2 · 10⁻⁶ m'dir.\n\n- 45.000 = 4,5 · 10⁴\n- 0,00072 = 7,2 · 10⁻⁴\n- 36 · 10⁵ bilimsel gösterim değildir; doğrusu 3,6 · 10⁶'dır.\n\n> TYT'de nasıl sorulur? Disiplinler arası bağlamlarda gezegen uzaklıkları, bakteri çoğalması ya da hücre boyutları verilir; işlemi üslü yazıp sadeleştirmen beklenir."
    }
  ],
  keyPoints: [
    "a⁰ = 1 (a ≠ 0); 0⁰ tanımsızdır; a⁻ⁿ = 1 / aⁿ.",
    "(−a)ⁿ: n çiftse pozitif, tekse negatif; −aⁿ ise −(aⁿ) demektir.",
    "aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ / aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ.",
    "aⁿ · bⁿ = (ab)ⁿ: 2ⁿ · 5ⁿ = 10ⁿ.",
    "Toplamada kural yok; ortak paranteze al: 3ⁿ⁺² + 3ⁿ = 10 · 3ⁿ.",
    "Tabanlar eşitse üsler eşittir (taban 0, 1 ve −1 değilse).",
    "Karşılaştırmada tabanları ya da üsleri eşitle; taban 0 ile 1 arasındaysa üs büyüdükçe sayı küçülür.",
    "Bilimsel gösterim: a · 10ⁿ, 1 ≤ |a| < 10."
  ],
  pitfalls: [
    "−3² ile (−3)² ifadelerini karıştırmak.",
    "Negatif üssün sayıyı negatif yaptığını sanmak.",
    "2³ · 2⁴ = 2¹² yazmak; çarpmada üsler toplanır.",
    "2ⁿ + 2ⁿ = 4ⁿ sanmak; doğrusu 2 · 2ⁿ = 2ⁿ⁺¹.",
    "Bilimsel gösterimde a'yı 10 ya da daha büyük bırakmak."
  ],
  examples: [
    {
      q: "(2⁵ + 2⁵ + 2⁵ + 2⁵) / 4³ işleminin sonucu kaçtır?",
      a: "Dört tane aynı terimin toplamı: 4 · 2⁵ = 2² · 2⁵ = 2⁷.\n\nPayda: 4³ = (2²)³ = 2⁶.\n\n`2⁷ / 2⁶ = 2`"
    },
    {
      q: "3ˣ⁺² − 3ˣ = 72 olduğuna göre x kaçtır?",
      a: "3ˣ ortak paranteze alınır: 3ˣ(3² − 1) = 3ˣ · 8 = 72.\n\n3ˣ = 9 = 3² ⇒ x = 2."
    },
    {
      q: "Bir bakteri türünün sayısı her 20 dakikada iki katına çıkıyor. Başlangıçta 5 · 10³ bakteri bulunan bir ortamda 2 saat sonra kaç bakteri olur? Sonucu bilimsel gösterimle yazınız.",
      a: "2 saat = 120 dakika; 120 / 20 = 6 kez iki katına çıkar.\n\n5 · 10³ · 2⁶ = 5 · 64 · 10³ = 320 · 10³ = 3,2 · 10⁵ bakteri."
    }
  ],
  quiz: [
    {
      q: "(−2)³ − (−3)² + (−1)²⁰²⁶ − 2⁰ işleminin sonucu kaçtır?",
      choices: ["1", "−15", "−16", "−19", "−17"],
      answer: 4,
      why: "(−2)³ = −8, (−3)² = 9, (−1)²⁰²⁶ = 1 (üs çift), 2⁰ = 1. Sonuç −8 − 9 + 1 − 1 = −17."
    },
    {
      q: "8ˣ⁻¹ = 4ˣ⁺¹ eşitliğini sağlayan x değeri kaçtır?",
      choices: ["2", "3", "4", "5", "6"],
      answer: 3,
      why: "8 = 2³ ve 4 = 2²: 2³ˣ⁻³ = 2²ˣ⁺² ⇒ 3x − 3 = 2x + 2 ⇒ x = 5."
    },
    {
      q: "a = 2⁴⁵, b = 3³⁰, c = 5¹⁵ olduğuna göre aşağıdaki sıralamalardan hangisi doğrudur?",
      choices: ["a < b < c", "c < a < b", "b < a < c", "c < b < a", "a < c < b"],
      answer: 1,
      why: "Üslerin EBOB'u 15'tir: a = (2³)¹⁵ = 8¹⁵, b = (3²)¹⁵ = 9¹⁵, c = 5¹⁵. Üsler eşitken tabanı büyük olan büyüktür: c < a < b."
    },
    {
      q: "Güneş'in Dünya'ya uzaklığı yaklaşık 1,5 · 10⁸ km, ışığın boşluktaki hızı yaklaşık 3 · 10⁵ km/s'dir. Güneş'ten çıkan ışığın Dünya'ya ulaşması yaklaşık kaç saniye sürer?",
      choices: ["5 · 10²", "5 · 10³", "2 · 10²", "4,5 · 10¹³", "5 · 10⁻³"],
      answer: 0,
      why: "Süre = yol / hız = (1,5 · 10⁸) / (3 · 10⁵) = 0,5 · 10³ = 5 · 10² saniye, yani yaklaşık 500 saniye (8 dakika 20 saniye). Bölmek yerine çarpan 4,5 · 10¹³'ü bulur."
    },
    {
      q: "Bir paylaşımı ilk gün 3 kişi paylaşıyor. Sonraki her gün, bir önceki gün paylaşan her kişi paylaşımı 3 yeni kişiye gönderiyor ve bu kişilerin hepsi paylaşımı aynı gün paylaşıyor. Buna göre 5. gün paylaşan kişi sayısı, 2. gün paylaşan kişi sayısının kaç katıdır?",
      choices: ["9", "15", "27", "81", "243"],
      answer: 2,
      why: "1. gün 3¹, 2. gün 3², …, n. gün 3ⁿ kişi paylaşır. 5. gün 3⁵ = 243, 2. gün 3² = 9 kişi paylaşır: 3⁵ / 3² = 3³ = 27 kat."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Üslü Sayılar",
      subtitle: "Büyüyen ve küçülen sayılar",
      say: "Merhaba! Bu derste üslü sayıların kurallarını, negatif üssü, üslü denklemleri ve bilimsel gösterimi öğreneceğiz. Bakteri çoğalmasından Güneş'e olan uzaklığa kadar pek çok bağlamda bu kuralları kullanacağız."
    },
    {
      type: "bullets",
      title: "Sıfır ve negatif üs",
      items: ["a⁰ = 1, ama 0⁰ tanımsız", "a⁻ⁿ = 1 / aⁿ", "(2/3)⁻² = 9/4", "Negatif üs sayıyı negatif yapmaz"],
      say: "Sıfırdan farklı her sayının sıfırıncı kuvveti birdir; sıfırın sıfırıncı kuvveti ise tanımsızdır. Negatif üs, tabanı ters çevirir. İki bölü üçün eksi ikinci kuvveti dokuz bölü dörttür ve pozitiftir."
    },
    {
      type: "compare",
      title: "İşarete dikkat",
      left: { label: "(−3)²", items: ["Üs parantezin tamamına ait", "Sonuç 9"] },
      right: { label: "−3²", items: ["Üs yalnızca 3'e ait", "Sonuç −9"] },
      say: "Parantez varsa üs eksi işaretini de kapsar ve eksi üçün karesi dokuz olur. Parantez yoksa üs yalnızca üçe aittir ve sonuç eksi dokuz çıkar. Negatif tabanın çift kuvveti pozitif, tek kuvveti negatiftir."
    },
    {
      type: "formula",
      title: "Çarpma, bölme, kuvvet",
      formula: "aᵐ · aⁿ = aᵐ⁺ⁿ    (aᵐ)ⁿ = aᵐⁿ",
      note: "Toplamada kural yok: ortak paranteze al",
      say: "Tabanları aynı iki üslü sayıyı çarparken üsleri toplarız, bölerken çıkarırız. Bir kuvvetin kuvvetini alırken üsleri çarparız. Toplama ve çıkarmada böyle bir kural yoktur; ortak çarpan parantezine alırız."
    },
    {
      type: "example",
      title: "Üslü denklem",
      q: "8ˣ⁻¹ = 4ˣ⁺¹ ise x kaçtır?",
      a: "2³ˣ⁻³ = 2²ˣ⁺² ⇒ 3x − 3 = 2x + 2 ⇒ x = 5",
      say: "Sekizi iki üzeri üç, dördü iki üzeri iki olarak yazıp tabanları eşitleriz. Tabanlar eşit olunca üsler de eşit olur. Üç x eksi üç, iki x artı ikiye eşittir ve x beş bulunur."
    },
    {
      type: "bullets",
      title: "Bilimsel gösterim",
      items: ["a · 10ⁿ, 1 ≤ |a| < 10", "45.000 = 4,5 · 10⁴", "0,00072 = 7,2 · 10⁻⁴", "36 · 10⁵ değil, 3,6 · 10⁶"],
      say: "Bilimsel gösterimde sayıyı, bir ile on arasında bir sayı ile on üzeri bir tam sayının çarpımı olarak yazarız. Kırk beş bin, dört virgül beş çarpı on üzeri dörttür. Virgülü sola kaydırdıkça üs artar, sağa kaydırdıkça azalır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["0⁰ tanımsız, a⁰ = 1", "−aⁿ ≠ (−a)ⁿ", "Tabanları ya da üsleri eşitle", "Karşılaştırmada üslerin EBOB'unu kullan"],
      say: "Özetleyelim: Sıfırdan farklı bir sayının sıfırıncı kuvveti birdir ve negatif tabanda paranteze dikkat etmelisin. Denklemde tabanları eşitle, karşılaştırmada üsleri ortak bir sayıya indir. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.topic({
  unit: "mat-say-u5",
  id: "mat-koklu-sayilar",
  title: "Köklü Sayılar",
  minutes: 50,
  level: 3,
  freq: 3,
  summary: "Kök ile üs arasındaki ilişkiyi, kök dışına çıkarmayı, köklü sayılarla dört işlemi, eşlenik yardımıyla paydayı rasyonel yapmayı ve iç içe kökleri sadeleştirmeyi öğreneceksin.",
  goals: [
    "Köklü ifadeleri rasyonel üslü biçimde yazar ve tersini yapar.",
    "Kök içindeki çarpanları kök dışına çıkararak ifadeleri sadeleştirir.",
    "Eşlenik kullanarak paydayı rasyonel yapar.",
    "Köklü sayıları karşılaştırır ve iç içe kökleri sadeleştirir."
  ],
  sections: [
    {
      h: "Kök ve üs ilişkisi",
      body: "x ≥ 0 olmak üzere √x, karesi x olan negatif olmayan sayıdır: √25 = 5'tir, −5 değil. Genel olarak:\n\n`ⁿ√(aᵐ) = a^(m/n)` (a > 0 iken; kök içindeki üs paya, kökün derecesi paydaya yazılır)\n\n- n çiftse kök içi negatif olamaz: √(−4) gerçek sayı değildir.\n- n tekse kök içi negatif olabilir: ∛(−8) = −2.\n- **Çift dereceli kökte** ⁿ√(aⁿ) = |a|: √((−3)²) = 3. Tek dereceli kökte ⁿ√(aⁿ) = a'dır.\n\nÖrnek: ∛(2⁶) = 2^(6/3) = 2² = 4 ve √(10⁻⁴) = 10⁻² = 0,01."
    },
    {
      h: "Kök dışına çıkarma ve işlemler",
      body: "Kök içindeki sayıyı, biri tam kare (ya da tam küp) olan çarpanlara ayır:\n\n`√72 = √(36 · 2) = 6√2` ve `∛54 = ∛(27 · 2) = 3∛2`\n\nKök dışındaki pozitif bir sayı, kökün derecesi kadar kuvveti alınarak içeri girer: 3√2 = √(9 · 2) = √18.\n\n- **Toplama–çıkarma:** Yalnızca kök içleri ve dereceleri aynı olanlar toplanır: 3√2 + 5√2 = 8√2. √2 + √3 ≠ √5'tir.\n- **Çarpma–bölme:** Dereceler aynıysa içler çarpılır ya da bölünür: √a · √b = √(ab) ve √a / √b = √(a/b) (a ≥ 0, b > 0).\n- Dereceler farklıysa ortak dereceye getir: √2 · ∛3 = ⁶√(2³) · ⁶√(3²) = ⁶√72.\n\nÖrnek: √50 − √18 + √8 = 5√2 − 3√2 + 2√2 = 4√2."
    },
    {
      h: "Paydayı rasyonel yapma: eşlenik",
      body: "Sonuçlar genellikle paydada kök bırakılmadan yazılır:\n\n- `a / √b = a√b / b`: 6/√3 = 6√3/3 = 2√3.\n- Paydada iki terim varsa **eşlenikle** çarp. √a + √b ifadesinin eşleniği √a − √b'dir ve çarpımları iki kare farkını verir: (√a + √b)(√a − √b) = a − b.\n\nÖrnek: `2 / (√5 − √3) = 2(√5 + √3) / (5 − 3) = √5 + √3`.\n\n> İpucu: `1 / (√(n + 1) + √n) = √(n + 1) − √n` olduğundan 1/(√2 + 1) + 1/(√3 + √2) + … + 1/(√9 + √8) toplamı teleskop gibi sadeleşir: √9 − √1 = 2."
    },
    {
      h: "Karşılaştırma ve iç içe kökler",
      body: "Köklü sayıları karşılaştırmak için hepsini **aynı dereceye** getir ya da katsayıları kök içine al:\n\n- 2√3 = √12 ve 3√2 = √18 ⇒ 2√3 < 3√2.\n- √2 ile ∛3 için ortak derece 6'dır: ⁶√8 ve ⁶√9 ⇒ √2 < ∛3.\n\n**İç içe kökler:** a > b > 0 olmak üzere\n\n`√(a + b + 2√(ab)) = √a + √b` ve `√(a + b − 2√(ab)) = √a − √b`\n\nToplamı ve çarpımı veren iki sayı aranır. Örnek: √(7 + 2√10) için toplamı 7, çarpımı 10 olan sayılar 5 ve 2'dir: √5 + √2. √(8 − √48) için önce √48 = 2√12 yazılır; toplamı 8, çarpımı 12 olan sayılar 6 ve 2'dir: √6 − √2.\n\n> Dikkat: İçteki kökün katsayısı 2 olmalıdır; değilse önce 2'yi oluştur. Eksi işaretli durumda büyük sayının kökünden küçüğünkü çıkarılır."
    },
    {
      h: "Bağlam ve TYT notu",
      body: "Köklü sayılar uzunluk ve alan hesaplarında doğal olarak ortaya çıkar. Alanı 50 m² olan kare biçimli bir odanın kenarı √50 = 5√2 ≈ 7,07 m'dir. Tahmin için tam karelerden yararlan: √50, √49 = 7 ile √64 = 8 arasındadır ve 7'ye çok yakındır.\n\n> TYT'de nasıl sorulur? Önce ifade sadeleştirilir, sonra eşlenik ya da iç içe kök kısa yolu uygulanır. Seçeneklerde √a + √b = √(a + b) tuzağı neredeyse her zaman bulunur."
    }
  ],
  keyPoints: [
    "ⁿ√(aᵐ) = a^(m/n); √x ≥ 0.",
    "Çift dereceli kökte kök içi negatif olamaz; n çiftse ⁿ√(aⁿ) = |a|.",
    "√(a²b) = |a|√b; dışarıdaki pozitif sayı içeri, kökün derecesi kadar kuvveti alınarak girer.",
    "Yalnızca aynı dereceli ve aynı içli kökler toplanır; √a + √b ≠ √(a + b).",
    "Eşlenik: (√a + √b)(√a − √b) = a − b.",
    "√(a + b ± 2√(ab)) = √a ± √b (a > b > 0).",
    "Karşılaştırmada hepsini aynı dereceye getir ya da kök içine al."
  ],
  pitfalls: [
    "√((−5)²) = −5 yazmak; doğrusu |−5| = 5.",
    "√9 + √16 = √25 sanmak: 3 + 4 = 7 ≠ 5.",
    "İç içe kökte katsayıyı 2 yapmadan toplam–çarpım aramak.",
    "İç içe kökte farkı ters yazmak: √(5 − 2√6) = √3 − √2'dir, √2 − √3 değil (kökün değeri negatif olamaz).",
    "Farklı dereceli kökleri ortak dereceye getirmeden çarpmak."
  ],
  examples: [
    {
      q: "(√12 + √27 − √3) / √3 işleminin sonucu kaçtır?",
      a: "Kökleri sadeleştir: √12 = 2√3 ve √27 = 3√3.\n\nPay: 2√3 + 3√3 − √3 = 4√3.\n\n`4√3 / √3 = 4`"
    },
    {
      q: "4 / (√7 − √3) + √(10 − 2√21) ifadesinin değeri kaçtır?",
      a: "Birinci terim eşlenikle: 4(√7 + √3) / (7 − 3) = √7 + √3.\n\nİkinci terim: Toplamı 10, çarpımı 21 olan sayılar 7 ve 3'tür ⇒ √(10 − 2√21) = √7 − √3.\n\nToplam: (√7 + √3) + (√7 − √3) = `2√7`."
    }
  ],
  quiz: [
    {
      q: "√75 − √48 + √27 işleminin sonucu kaçtır?",
      choices: ["4√3", "2√3", "3√3", "6√3", "√54"],
      answer: 0,
      why: "√75 = 5√3, √48 = 4√3, √27 = 3√3. 5√3 − 4√3 + 3√3 = 4√3. Kök içlerini toplayıp çıkaran (75 − 48 + 27 = 54) √54'e ulaşır; bu yanlıştır."
    },
    {
      q: "√(11 + 2√30) − √(11 − 2√30) işleminin sonucu kaçtır?",
      choices: ["2", "2√6", "2√5", "√11", "0"],
      answer: 2,
      why: "Toplamı 11, çarpımı 30 olan sayılar 6 ve 5'tir. √(11 + 2√30) = √6 + √5 ve √(11 − 2√30) = √6 − √5. Fark (√6 + √5) − (√6 − √5) = 2√5."
    },
    {
      q: "Bir tasarımcı, kenar uzunlukları K: 2√5 cm, L: 3√2 cm ve M: √19 cm olan üç kare çerçeve hazırlamıştır. Çerçeveler kenar uzunluğu küçükten büyüğe doğru sıralanırsa sıralama aşağıdakilerden hangisi olur?",
      choices: ["K, L, M", "K, M, L", "L, K, M", "L, M, K", "M, L, K"],
      answer: 3,
      why: "Katsayıları kök içine al: 2√5 = √20, 3√2 = √18, √19 aynı kalır. 18 < 19 < 20 olduğundan sıralama L, M, K'dir."
    },
    {
      q: "Bir ustanın, alanı 72 m² olan kare biçimli bir salonun yalnızca bir kenarı boyunca süpürgelik döşemesi gerekiyor. Süpürgelik 1 metrelik parçalar hâlinde satılıyor; gerekirse son parça kesilerek kullanılıyor. Usta en az kaç parça satın almalıdır? (√2 ≈ 1,41 alınız.)",
      choices: ["8", "9", "10", "12", "36"],
      answer: 1,
      why: "Salonun kenarı √72 = √(36 · 2) = 6√2 ≈ 6 · 1,41 = 8,46 m'dir. 8 parça 8 m'yi karşılar ve yetmez; en az 9 parça gerekir."
    },
    {
      q: "1/(√2 + 1) + 1/(√3 + √2) + 1/(√4 + √3) + … + 1/(√n + √(n − 1)) toplamı 5 olduğuna göre n kaçtır?",
      choices: ["16", "25", "30", "35", "36"],
      answer: 4,
      why: "Her terim eşlenikle çarpılınca 1/(√k + √(k − 1)) = √k − √(k − 1) olur. Toplam teleskop gibi sadeleşir: √n − √1 = √n − 1 = 5 ⇒ √n = 6 ⇒ n = 36."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Köklü Sayılar",
      subtitle: "Kökten üsse, üsten köke",
      say: "Merhaba! Bu derste köklü sayıları üslü sayıların bir başka yazımı olarak ele alacağız. Kök dışına çıkarmayı, eşlenikle paydayı düzeltmeyi ve iç içe kökleri sadeleştirmeyi öğreneceğiz."
    },
    {
      type: "formula",
      title: "Kök ve üs",
      formula: "ⁿ√(aᵐ) = a^(m/n)",
      note: "∛(2⁶) = 2² = 4",
      say: "Bir sayının n'inci dereceden kökü, o sayının bir bölü n'inci kuvvetidir. Kök içindeki üs paya, kökün derecesi paydaya yazılır. Örneğin iki üzeri altının küpkökü, iki üzeri iki yani dörttür."
    },
    {
      type: "bullets",
      title: "Tanım koşulları",
      items: ["Çift dereceli kökte içi ≥ 0", "Tek dereceli kökte içi negatif olabilir", "√(a²) = |a|", "√25 = 5, −5 değil"],
      say: "Çift dereceli bir kökün içi negatif olamaz. Tek dereceli kökte ise içi negatif olabilir; eksi sekizin küpkökü eksi ikidir. Bir sayının karesinin karekökü, o sayının mutlak değeridir."
    },
    {
      type: "steps",
      title: "Sadeleştirme ve işlemler",
      items: ["Tam kare çarpanı ayır: √72 = 6√2", "Aynı köklüleri topla: 3√2 + 5√2", "Çarpımda kök içlerini çarp", "√a + √b ≠ √(a + b)"],
      say: "Kök içinden tam kare bir çarpan ayırıp dışarı çıkarırız. Yalnızca kök içi aynı olan terimleri toplayabiliriz. Çarparken kök içlerini çarparız. Ama iki kökün toplamı, toplamın kökü değildir; bu en sık görülen tuzaktır."
    },
    {
      type: "formula",
      title: "Eşlenik",
      formula: "(√a + √b)(√a − √b) = a − b",
      note: "2 / (√5 − √3) = √5 + √3",
      say: "Paydada iki terimli bir köklü ifade varsa eşleniğiyle çarparız. Kök beş eksi kök üçün eşleniği kök beş artı kök üçtür. Çarpımları beş eksi üç, yani iki olur ve payda kökten kurtulur."
    },
    {
      type: "example",
      title: "İç içe kök",
      q: "√(7 + 2√10) ifadesini sadeleştir.",
      a: "Toplam 7, çarpım 10 ⇒ 5 ve 2 ⇒ √5 + √2",
      say: "İçteki kökün katsayısının iki olduğundan emin oluruz. Sonra toplamı yedi, çarpımı on olan iki sayı ararız: beş ve iki. Sonuç kök beş artı kök ikidir. Eksi işaretli olsaydı büyüğün kökünden küçüğün kökünü çıkarırdık."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["ⁿ√(aᵐ) = a^(m/n)", "√(a²) = |a|", "Paydayı eşlenikle düzelt", "İç içe kök: toplam ve çarpım ara"],
      say: "Özetleyelim: Kök, kesirli bir üstür ve bir sayının karesinin karekökü o sayının mutlak değeridir. Paydadaki kökü eşlenikle yok et; iç içe kökte toplamı ve çarpımı veren iki sayıyı bul. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "matematik",
  id: "mat-say-u6",
  order: 105,
  title: "Çarpanlara Ayırma ve Özdeşlikler",
  grade: 8,
  maarif: null
});

TYT.topic({
  unit: "mat-say-u6",
  id: "mat-carpanlara-ayirma",
  title: "Çarpanlara Ayırma ve Özdeşlikler",
  minutes: 55,
  level: 3,
  freq: 3,
  summary: "Ortak çarpan parantezine almayı, gruplandırmayı, iki kare farkı, tam kare ve küp özdeşliklerini, x² + bx + c ifadelerini çarpanlarına ayırmayı ve rasyonel ifadeleri sadeleştirmeyi öğreneceksin.",
  goals: [
    "Cebirsel ifadeleri ortak çarpan ve gruplandırmayla çarpanlarına ayırır.",
    "İki kare farkı, tam kare ve küp özdeşliklerini tanır ve uygular.",
    "x² + bx + c ve ax² + bx + c üç terimlilerini çarpanlarına ayırır.",
    "Özdeşlikleri sayısal işlemleri kısaltmak ve rasyonel ifadeleri sadeleştirmek için kullanır."
  ],
  sections: [
    {
      h: "Ortak çarpan ve gruplandırma",
      body: "Çarpanlara ayırma, bir toplamı **çarpım** biçiminde yazmaktır. İlk adım her zaman ortak çarpanı aramaktır:\n\n`6x²y − 9xy² = 3xy(2x − 3y)`\n\nOrtak çarpan görünmüyorsa terimleri **grupla**:\n\n`ax + ay + bx + by = a(x + y) + b(x + y) = (x + y)(a + b)`\n\nÖrnek: x³ − 2x² + 3x − 6 = x²(x − 2) + 3(x − 2) = (x − 2)(x² + 3).\n\n> İpucu: a − b = −(b − a). Ortak parantezler ters işaretliyse bir eksiyi dışarı al: x(a − b) + y(b − a) = (a − b)(x − y)."
    },
    {
      h: "Temel özdeşlikler",
      body: "| özdeşlik | açılım |\n| --- | --- |\n| İki kare farkı | a² − b² = (a − b)(a + b) |\n| Toplamın karesi | (a + b)² = a² + 2ab + b² |\n| Farkın karesi | (a − b)² = a² − 2ab + b² |\n| Toplamın küpü | (a + b)³ = a³ + 3a²b + 3ab² + b³ |\n| Farkın küpü | (a − b)³ = a³ − 3a²b + 3ab² − b³ |\n| İki küp toplamı | a³ + b³ = (a + b)(a² − ab + b²) |\n| İki küp farkı | a³ − b³ = (a − b)(a² + ab + b²) |\n\nTam karelerden türeyen çok kullanılan eşitlikler:\n\n- `a² + b² = (a + b)² − 2ab = (a − b)² + 2ab`\n- `(a + b)² − (a − b)² = 4ab`\n- `x² + 1/x² = (x + 1/x)² − 2`\n\n> Dikkat: (a + b)² ≠ a² + b². Ortadaki 2ab terimini unutmak TYT'nin klasik tuzağıdır."
    },
    {
      h: "x² + bx + c üç terimlisi",
      body: "Çarpımı c, toplamı b olan iki sayı (m ve n) aranır:\n\n`x² + bx + c = (x + m)(x + n)`, burada `m · n = c` ve `m + n = b`.\n\n- x² + 7x + 12: çarpımı 12, toplamı 7 olan sayılar 3 ve 4 ⇒ (x + 3)(x + 4).\n- x² − x − 20: çarpımı −20, toplamı −1 olan sayılar −5 ve 4 ⇒ (x − 5)(x + 4).\n\nc pozitifse m ve n aynı işaretlidir (işaretleri b'nin işaretidir); c negatifse ters işaretlidir.\n\n**ax² + bx + c (a ≠ 1)** için çapraz yöntem kullanılır: 2x² + 7x + 3 ifadesinde 2x² = 2x · x ve 3 = 1 · 3 olarak yazılır. Çapraz çarpımların toplamı 2x · 3 + 1 · x = 7x orta terimi verdiği için `2x² + 7x + 3 = (2x + 1)(x + 3)` olur."
    },
    {
      h: "Sayısal işlemler ve sadeleştirme",
      body: "Özdeşlikler büyük sayılarla yapılan işlemleri kısaltır:\n\n- 103² − 97² = (103 − 97)(103 + 97) = 6 · 200 = 1200\n- 99² = (100 − 1)² = 10.000 − 200 + 1 = 9801\n- 2025² − 2024 · 2026 işleminde a = 2025 dersen 2024 · 2026 = (a − 1)(a + 1) = a² − 1 olur; sonuç **1**'dir.\n\n**Rasyonel ifadelerde sadeleştirme:** Pay ve payda önce çarpanlarına ayrılır, sonra ortak çarpanlar sadeleşir:\n\n`(x² − 9) / (x² + x − 6) = (x − 3)(x + 3) / ((x + 3)(x − 2)) = (x − 3) / (x − 2)`\n\nSadeleştirme, sadeleşen çarpanı sıfır yapan değerde (burada x = −3) ifadenin tanımsız olduğu gerçeğini değiştirmez."
    },
    {
      h: "Bağlam: alan modeli",
      body: "Çarpanlara ayırma, alanlarla görselleştirilebilir. Kenarı a olan kare bir levhanın köşesinden kenarı b olan bir kare kesilirse kalan alan a² − b² olur. Kalan parça kesilip yeniden düzenlenince kenarları (a − b) ve (a + b) olan bir dikdörtgen oluşur; iki kare farkı özdeşliği tam olarak budur.\n\n> TYT'de nasıl sorulur? Ya bir ifade sadeleştirilir ya da a + b ve a · b verilip a² + b², a³ + b³ gibi bir ifade istenir. a + b ve ab verildiğinde a ile b'yi tek tek bulmaya çalışma; özdeşlik kur."
    }
  ],
  keyPoints: [
    "Önce ortak çarpanı ara; yoksa gruplandırmayı dene.",
    "a² − b² = (a − b)(a + b).",
    "(a ± b)² = a² ± 2ab + b²; a² + b² = (a + b)² − 2ab.",
    "(a + b)² − (a − b)² = 4ab.",
    "a³ + b³ = (a + b)(a² − ab + b²) ve a³ − b³ = (a − b)(a² + ab + b²).",
    "x² + bx + c = (x + m)(x + n): m · n = c, m + n = b.",
    "x² + 1/x² = (x + 1/x)² − 2.",
    "Sadeleştirmeden önce pay ve paydayı çarpanlarına ayır."
  ],
  pitfalls: [
    "(a + b)² ifadesini a² + b² sanmak.",
    "a² + b² ifadesini gerçek sayılarda çarpanlarına ayırmaya çalışmak; ayrılmaz.",
    "x² − x − 20'de işaretleri karıştırıp (x + 5)(x − 4) yazmak.",
    "Terimlerden sadeleştirme yapmak: (x + 3)/(x + 5) ifadesinde x'ler sadeleşmez.",
    "a³ + b³ açılımında ortadaki terimin işaretini yanlış yazmak."
  ],
  examples: [
    {
      q: "a + b = 7 ve a · b = 10 olduğuna göre a² + b² ve a³ + b³ kaçtır?",
      a: "`a² + b² = (a + b)² − 2ab = 49 − 20 = 29`\n\n`a³ + b³ = (a + b)(a² − ab + b²) = 7 · (29 − 10) = 7 · 19 = 133`\n\nKontrol: a ve b, 5 ile 2'dir: 25 + 4 = 29 ve 125 + 8 = 133."
    },
    {
      q: "(x² − 2x − 15) / (x² − 25) ifadesinin sadeleşmiş biçimi nedir?",
      a: "Pay: çarpımı −15, toplamı −2 olan sayılar −5 ve 3 ⇒ (x − 5)(x + 3).\n\nPayda: iki kare farkı ⇒ (x − 5)(x + 5).\n\nOrtak çarpan (x − 5) sadeleşir: `(x + 3) / (x + 5)`."
    }
  ],
  quiz: [
    {
      q: "x² − 3x − 28 ifadesinin çarpanlarından biri aşağıdakilerden hangisidir?",
      choices: ["x − 4", "x + 7", "x − 2", "x + 4", "x + 14"],
      answer: 3,
      why: "Çarpımı −28, toplamı −3 olan sayılar −7 ve 4'tür: x² − 3x − 28 = (x − 7)(x + 4). Seçeneklerdeki x − 4 ve x + 7, işaretleri karıştıranların tuzağıdır."
    },
    {
      q: "x + 1/x = 5 olduğuna göre x² + 1/x² kaçtır?",
      choices: ["21", "22", "25", "27", "23"],
      answer: 4,
      why: "(x + 1/x)² = x² + 2 + 1/x² ⇒ 25 = x² + 1/x² + 2 ⇒ x² + 1/x² = 23. 2'yi eklemek (27) ya da hiç hesaba katmamak (25) sık yapılan hatalardır."
    },
    {
      q: "1001² − 999² işleminin sonucu kaçtır?",
      choices: ["2000", "3998", "4000", "4002", "8000"],
      answer: 2,
      why: "İki kare farkı: (1001 − 999)(1001 + 999) = 2 · 2000 = 4000."
    },
    {
      q: "Kenar uzunluğu (x + 5) cm olan kare biçimli bir karton levhanın bir köşesinden, kenar uzunluğu (x − 1) cm olan kare biçimli bir parça kesilip atılıyor. Kalan parçanın alanı 96 cm² olduğuna göre x kaçtır?",
      choices: ["6", "7", "8", "9", "10"],
      answer: 0,
      why: "Kalan alan iki kare farkıdır: (x + 5)² − (x − 1)² = [(x + 5) − (x − 1)] · [(x + 5) + (x − 1)] = 6 · (2x + 4) = 12x + 24. 12x + 24 = 96 ⇒ x = 6. Kontrol: 11² − 5² = 121 − 25 = 96."
    },
    {
      q: "Bir mağaza, kenar uzunluğu x metre (x > 3) olan kare biçimli vitrinini yeniden düzenliyor: Bir kenarı 3 m uzatılıyor, diğer kenarı 3 m kısaltılıyor ve vitrin dikdörtgen biçimini alıyor. Vitrinin alanı nasıl değişir?",
      choices: ["Değişmez.", "9 m² azalır.", "9 m² artar.", "6 m² azalır.", "6x m² azalır."],
      answer: 1,
      why: "Yeni alan (x + 3)(x − 3) = x² − 9'dur. Eski alan x² olduğundan alan, x ne olursa olsun 9 m² azalır. Uzatma ve kısaltma eşit olduğu için alanın değişmeyeceğini düşünmek tuzaktır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Çarpanlara Ayırma",
      subtitle: "Toplamı çarpıma çevirmek",
      say: "Merhaba! Bu derste cebirsel ifadeleri çarpanlarına ayırmayı ve en önemli özdeşlikleri öğreneceğiz. Bu araçlar hem sadeleştirme sorularında hem de büyük sayılarla yapılan işlemlerde sana ciddi zaman kazandıracak."
    },
    {
      type: "steps",
      title: "Nereden başlamalı?",
      items: ["Ortak çarpan var mı?", "Gruplandırma işe yarar mı?", "Bir özdeşliğe benziyor mu?", "x² + bx + c ise çarpım–toplam ara"],
      say: "Önce ortak çarpanı ara ve paranteze al. Dört terim varsa ikişerli gruplandırmayı dene. Sonra ifadenin iki kare farkı ya da tam kare gibi bir özdeşliğe benzeyip benzemediğine bak. Üç terimliyse çarpımı ve toplamı veren iki sayıyı bul."
    },
    {
      type: "formula",
      title: "İki kare farkı",
      formula: "a² − b² = (a − b)(a + b)",
      note: "103² − 97² = 6 · 200 = 1200",
      say: "İki kare farkı en çok kullanılan özdeşliktir. Yüz üç kare eksi doksan yedi kare işlemini tek tek hesaplamak yerine farkla toplamı çarparız: altı çarpı iki yüz, yani bin iki yüz."
    },
    {
      type: "compare",
      title: "Tam kareler",
      left: { label: "Toplamın karesi", items: ["(a + b)² = a² + 2ab + b²", "a² + b² = (a + b)² − 2ab"] },
      right: { label: "Farkın karesi", items: ["(a − b)² = a² − 2ab + b²", "a² + b² = (a − b)² + 2ab"] },
      say: "Toplamın karesinde ortada artı iki a b, farkın karesinde eksi iki a b terimi vardır. Bu terimi unutmak en sık yapılan hatadır. a kare artı b kareyi bulmak için de bu eşitliklerden yararlanırız."
    },
    {
      type: "example",
      title: "Üç terimli",
      q: "x² − x − 20 ifadesini çarpanlarına ayır.",
      a: "Çarpım −20, toplam −1 ⇒ −5 ve 4 ⇒ (x − 5)(x + 4)",
      say: "Çarpımı eksi yirmi, toplamı eksi bir olan iki sayı arıyoruz. Bu sayılar eksi beş ve dörttür. Böylece ifade, x eksi beş ile x artı dördün çarpımı olur."
    },
    {
      type: "bullets",
      title: "Küpler",
      items: ["a³ + b³ = (a + b)(a² − ab + b²)", "a³ − b³ = (a − b)(a² + ab + b²)", "(a + b)³ = a³ + 3a²b + 3ab² + b³"],
      say: "İki küp toplamında ilk çarpan a artı b, ikinci çarpanın ortasında ise eksi a b vardır. İki küp farkında işaretler tam tersidir. Küp açılımında katsayıların bir, üç, üç, bir olduğunu hatırla."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Önce ortak çarpan", "(a + b)² ≠ a² + b²", "a² − b² = (a − b)(a + b)", "Sadeleştirmeden önce çarpanlara ayır"],
      say: "Özetleyelim: Her zaman önce ortak çarpanı ara ve toplamın karesinde ortadaki terimi unutma. İki kare farkı büyük sayılarla işlemi kolaylaştırır; rasyonel ifadelerde önce çarpanlara ayır, sonra sadeleştir. Şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "matematik",
  id: "mat-say-u7",
  order: 106,
  title: "Oran ve Orantı",
  grade: 8,
  maarif: null
});

TYT.topic({
  unit: "mat-say-u7",
  id: "mat-oran-oranti",
  title: "Oran ve Orantı",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Oran ve orantı kavramlarını, doğru ve ters orantıyı, orantı sabitini, ardışık oranlarla bileşik orantıyı ve bunların günlük hayattaki problemlerde kullanımını öğreneceksin.",
  goals: [
    "Oran ve orantıyı ayırt eder, orantının özelliklerini kullanır.",
    "Doğru ve ters orantılı çokluklar arasındaki ilişkiyi tablo ve denklemle ifade eder.",
    "Orantı sabitini bularak bilinmeyen değerleri hesaplar.",
    "İkiden fazla çokluğun bulunduğu bileşik orantı problemlerini çözer."
  ],
  sections: [
    {
      h: "Oran ve orantı",
      body: "Aynı birimle ölçülebilen iki çokluğun bölümüne **oran** denir: a/b (b ≠ 0). Oranın birimi yoktur. Farklı birimli çoklukların bölümü (km/sa, TL/kg) ise hız ya da birim fiyat gibi birimi olan bir büyüklüktür.\n\nİki ya da daha fazla oranın eşitliğine **orantı** denir:\n\n`a/b = c/d ⇒ a · d = b · c` (içler çarpımı dışlar çarpımına eşittir)\n\na/b = c/d = k ise pay ve paydalar toplanabilir: `(a + c) / (b + d) = k`. Benzer biçimde `(m · a + n · c) / (m · b + n · d) = k` olur.\n\nÖrnek: a/3 = b/5 ve a + b = 24 ise a = 3k, b = 5k yazılır: 8k = 24 ⇒ k = 3, a = 9, b = 15."
    },
    {
      h: "Doğru orantı",
      body: "İki çokluktan biri artarken diğeri **aynı oranda** artıyorsa bu çokluklar doğru orantılıdır:\n\n`y = k · x` ya da `y / x = k` (k: orantı sabiti)\n\nGrafiği **orijinden geçen bir doğrudur**. Örneğin kilogramı 40 TL olan peynirde ödenen tutar, alınan miktarla doğru orantılıdır: y = 40x.\n\n> Dikkat: \"Biri artarken diğeri de artıyor\" demek doğru orantı için yetmez. y = 2x + 5 artan bir ilişkidir ama y / x sabit olmadığı için doğru orantı değildir. Açılış ücreti olan bir taksi tarifesinde yol ile ücret bu yüzden doğru orantılı değildir."
    },
    {
      h: "Ters orantı",
      body: "Biri artarken diğeri aynı oranda azalıyorsa, yani çarpımları sabitse çokluklar ters orantılıdır:\n\n`x · y = k` ya da `y = k / x`\n\nİşçi sayısı ile bir işin bitme süresi, hız ile belli bir yolu alma süresi ters orantılıdır. 6 işçinin 20 günde bitirdiği bir işi aynı hızda çalışan 8 işçi 6 · 20 / 8 = 15 günde bitirir.\n\nBir çokluk iki çoklukla birlikte orantılıysa tek denklemde yazılır: x, y ile doğru, z ile ters orantılıysa `x = k · y / z` olur."
    },
    {
      h: "Ardışık oranlar ve paylaştırma",
      body: "a/b = 2/3 ve b/c = 4/5 gibi ortak terimli oranlar birleştirilirken ortak terim (b) eşitlenir: a/b = 8/12 ve b/c = 12/15 ⇒ `a : b : c = 8 : 12 : 15`.\n\n**Orantılı paylaştırma:** Bir miktar 2, 3 ve 5 ile doğru orantılı paylaştırılırsa paylar 2k, 3k ve 5k olur. 3, 4 ve 6 ile ters orantılı paylaştırılırsa paylar k/3, k/4 ve k/6 olur; paydaları eşitlemek için 12 ile çarpınca oran 4 : 3 : 2'ye döner.\n\nÖrnek: 900 TL, 3, 4 ve 6 ile ters orantılı paylaştırılırsa 4k + 3k + 2k = 9k = 900 ⇒ k = 100; paylar 400, 300 ve 200 TL olur."
    },
    {
      h: "Bileşik orantı ve bağlam",
      body: "İkiden fazla çokluk aynı anda değişiyorsa her birinin sonuçla doğru mu ters mi orantılı olduğuna ayrı ayrı bakılır. İş ve üretim problemlerinde:\n\n`(çalışan sayısı · günlük saat · gün) / yapılan iş = sabit`\n\nÖrnek: 5 makine günde 8 saat çalışarak 4 günde 2000 parça üretiyor. 4 makine günde 10 saat çalışarak 6 günde kaç parça üretir? (5 · 8 · 4) / 2000 = (4 · 10 · 6) / x ⇒ 160 / 2000 = 240 / x ⇒ x = 3000 parça.\n\nBeceri temelli sorularda oran–orantı çoğunlukla tarif ölçekleme, harita ölçeği, birim fiyat karşılaştırma ve döviz dönüşümü gibi bağlamlarla gelir. Ölçeği 1/50.000 olan bir haritada 3 cm, gerçekte 150.000 cm = 1,5 km'dir.\n\n> TYT'de nasıl sorulur? Bir tablo verilir ve çokluklardan hangilerinin doğru, hangilerinin ters orantılı olduğunu belirlemen ya da eksik değeri bulman istenir. Önce oranın mı çarpımın mı sabit kaldığını kontrol et."
    }
  ],
  keyPoints: [
    "Oran, aynı birimli çoklukların bölümüdür ve birimsizdir.",
    "a/b = c/d ⇒ a · d = b · c; a/b = c/d = k ⇒ (a + c)/(b + d) = k.",
    "Doğru orantı: y / x = k; grafiği orijinden geçen bir doğrudur.",
    "Ters orantı: x · y = k; biri 2 katına çıkınca diğeri yarıya iner.",
    "Ardışık oranlarda ortak terimi eşitle.",
    "Ters orantılı paylaştırmada paylar k/a, k/b, k/c'dir; paydaları eşitle.",
    "Bileşik orantıda her çokluğun sonuçla ilişkisini ayrı belirle."
  ],
  pitfalls: [
    "Artan her ilişkiyi doğru orantı sanmak (y = 2x + 5 doğru orantı değildir).",
    "Ters orantılı paylaştırmada 3, 4, 6 sayılarını doğrudan pay olarak almak.",
    "Ardışık oranları ortak terimi eşitlemeden birleştirmek.",
    "İşçi problemlerinde işçi sayısı ile süreyi doğru orantılı kurmak.",
    "Harita ölçeğinde birim dönüşümünü (cm → km) atlamak."
  ],
  examples: [
    {
      q: "x, y ile doğru, z ile ters orantılıdır. y = 6 ve z = 4 iken x = 9'dur. Buna göre y = 10 ve z = 5 iken x kaçtır?",
      a: "Bağıntı: x = k · y / z.\n\n9 = k · 6 / 4 ⇒ k = 6.\n\nYeni değerler: x = 6 · 10 / 5 = 12."
    },
    {
      q: "a/b = 3/4, b/c = 6/5 ve a + b + c = 124 olduğuna göre c kaçtır?",
      a: "Ortak terim b'yi eşitle: a/b = 3/4 = 9/12 ve b/c = 6/5 = 12/10.\n\na : b : c = 9 : 12 : 10 ⇒ a = 9k, b = 12k, c = 10k.\n\n31k = 124 ⇒ k = 4 ⇒ c = 40. (Kontrol: a = 36, b = 48; 36/48 = 3/4 ve 48/40 = 6/5.)"
    }
  ],
  quiz: [
    {
      q: "a/2 = b/5 = c/7 ve a + b + c = 70 olduğuna göre b kaçtır?",
      choices: ["10", "20", "25", "30", "35"],
      answer: 2,
      why: "a = 2k, b = 5k, c = 7k ⇒ 14k = 70 ⇒ k = 5 ⇒ b = 25."
    },
    {
      q: "Bir kek tarifi 4 kişilik olarak 300 g un, 3 yumurta ve 240 ml süt içeriyor. Aynı tarif 10 kişilik hazırlanırsa kaç mililitre süt gerekir?",
      choices: ["480", "600", "640", "720", "960"],
      answer: 1,
      why: "Malzeme miktarı kişi sayısıyla doğru orantılıdır: 240 / 4 = x / 10 ⇒ x = 600 ml. Kişi başına 60 ml süt düşer."
    },
    {
      q: "Bir öğrenci aynı yolu farklı hızlarla gidip süreleri tabloya yazıyor:\n\n| hız (km/sa) | 30 | 40 | 60 | 90 |\n| --- | --- | --- | --- | --- |\n| süre (dk) | 72 | 54 | a | b |\n\nBuna göre a + b toplamı kaçtır?",
      choices: ["60", "64", "72", "84", "90"],
      answer: 0,
      why: "Yol sabit olduğundan hız ile süre ters orantılıdır: hız · süre = 30 · 72 = 40 · 54 = 2160. a = 2160 / 60 = 36 ve b = 2160 / 90 = 24 ⇒ a + b = 60."
    },
    {
      q: "Bir miras, üç kardeşe yaşları olan 3, 4 ve 12 ile ters orantılı olarak paylaştırılıyor. En az payı alan kardeş 15.000 TL aldığına göre mirasın tamamı kaç TL'dir?",
      choices: ["60.000", "75.000", "90.000", "105.000", "120.000"],
      answer: 4,
      why: "Ters orantıda paylar k/3, k/4 ve k/12'dir; 12 ile çarpınca oran 4 : 3 : 1 olur. En az pay 1 birim = 15.000 TL'dir. Toplam 4 + 3 + 1 = 8 birim ⇒ 8 · 15.000 = 120.000 TL."
    },
    {
      q: "12 boyacı günde 6 saat çalışarak bir binanın 4 katını 15 günde boyuyor. Aynı hızda çalışan 10 boyacı günde 9 saat çalışarak aynı binanın kalan 6 katını kaç günde boyar?",
      choices: ["12", "15", "16", "18", "20"],
      answer: 3,
      why: "Bir katı boyamak için gereken emek: 12 · 6 · 15 / 4 = 270 boyacı·saat. 6 kat için 6 · 270 = 1620 boyacı·saat gerekir. Günde 10 · 9 = 90 boyacı·saat çalışıldığından 1620 / 90 = 18 gün."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Oran ve Orantı",
      subtitle: "Birlikte değişen nicelikler",
      say: "Merhaba! Bu derste oran ve orantıyı, doğru ve ters orantıyı ve bileşik orantıyı öğreneceğiz. Tarif ölçeklemekten harita okumaya kadar günlük hayatta en çok kullanacağın matematik belki de bu konudur."
    },
    {
      type: "formula",
      title: "Orantının temel özelliği",
      formula: "a/b = c/d ⇒ a · d = b · c",
      note: "a/b = c/d = k ⇒ (a + c)/(b + d) = k",
      say: "İki oranın eşitliğine orantı denir. Orantıda içler çarpımı dışlar çarpımına eşittir. Oranlar eşitse payları kendi aralarında, paydaları kendi aralarında toplayarak da aynı oranı elde ederiz; bu kısa yol bilinmeyenleri hızla bulmamızı sağlar."
    },
    {
      type: "compare",
      title: "Doğru mu, ters mi?",
      left: { label: "Doğru orantı", items: ["y / x = k", "Biri 2 katına çıkarsa diğeri de", "Grafik orijinden geçen doğru"] },
      right: { label: "Ters orantı", items: ["x · y = k", "Biri 2 katına çıkarsa diğeri yarıya iner", "İşçi–süre, hız–zaman"] },
      say: "Doğru orantıda iki çokluğun oranı sabittir; biri iki katına çıkarsa diğeri de iki katına çıkar. Ters orantıda ise çarpımları sabittir. İşçi sayısı artınca işin bitme süresi aynı oranda kısalır."
    },
    {
      type: "bullets",
      title: "Doğru orantı tuzağı",
      items: ["Artan her ilişki doğru orantı değildir", "y = 2x + 5 doğru orantı değil", "Kontrol: y / x sabit mi?"],
      say: "Biri artarken diğerinin de artması doğru orantı için yetmez. Açılış ücreti olan bir taksi tarifesinde yol ile ücret birlikte artar ama oranları sabit değildir. Her zaman oranın sabit kalıp kalmadığını kontrol et."
    },
    {
      type: "steps",
      title: "Ters orantılı paylaştırma",
      items: ["Paylar: k/3, k/4, k/6", "12 ile çarp: 4k, 3k, 2k", "Toplam: 9k = 900", "Paylar: 400, 300, 200"],
      say: "Dokuz yüz lirayı üç, dört ve altı ile ters orantılı paylaştıralım. Payları k bölü üç, k bölü dört ve k bölü altı olarak yazar, on iki ile çarparız. Dört k, üç k ve iki k toplamı dokuz k olur ve k yüz çıkar."
    },
    {
      type: "example",
      title: "Bileşik orantı",
      q: "5 makine, günde 8 saat, 4 günde 2000 parça üretiyor. 4 makine, günde 10 saat, 6 günde kaç parça üretir?",
      a: "(5 · 8 · 4) / 2000 = (4 · 10 · 6) / x ⇒ x = 3000",
      say: "Üretilen parça sayısı; makine sayısı, günlük çalışma saati ve gün sayısıyla doğru orantılıdır. Bu üçünün çarpımının üretime oranı sabittir. Eşitliği kurup çözünce üç bin parça buluruz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Doğru orantı: oran sabit", "Ters orantı: çarpım sabit", "Ardışık oranlarda ortak terimi eşitle", "Bileşik orantıda her çokluğa ayrı bak"],
      say: "Özetleyelim: Doğru orantıda oran, ters orantıda çarpım sabittir. Ardışık oranlarda ortak terimi eşitle. Bileşik orantıda her çokluğun sonucu nasıl etkilediğini ayrı ayrı düşün. Şimdi mini testle kendini dene!"
    }
  ]
});
