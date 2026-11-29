/*
 * Felsefe (TYT Sosyal Bilimler, 5 soru)
 * Üniteler, Maarif Modeli Felsefe 10. sınıf programının ünite sırasını izler.
 * Son ünite (felsefe tarihine genel bakış) programda ayrı bir ünite değildir; TYT hazırlığı için eklenmiştir.
 */

TYT.unit({
  subject: "felsefe",
  id: "fel-u1",
  order: 100,
  title: "Felsefenin Doğası",
  grade: 10,
  maarif: "Felsefe 10. sınıf, 1. ünite: Felsefenin Doğası"
});

TYT.topic({
  unit: "fel-u1",
  id: "fel-felsefe-nedir",
  title: "Felsefe Nedir? Felsefi Düşünce ve Bilgi Türleri",
  minutes: 40,
  level: 1,
  freq: 3,
  summary: "Felsefenin anlamını, felsefi düşüncenin niteliklerini, felsefeyi bilim, din, sanat ve gündelik bilgiden ayıran özellikleri ve felsefenin alanlarını öğreneceksin.",
  goals: [
    "Felsefe kavramının anlamını ve farklı filozofların felsefe tanımlarını açıklar.",
    "Felsefi düşüncenin niteliklerini bir metin üzerinde tespit eder.",
    "Felsefeyi bilim, din, sanat ve gündelik bilgiyle benzerlik ve farklılıkları yönünden karşılaştırır.",
    "Bir soruyu ilgili olduğu felsefe alanıyla ilişkilendirir."
  ],
  sections: [
    {
      h: "Felsefe kelimesi ve tanımları",
      body: "Felsefe, Yunanca **philo** (sevgi) ve **sophia** (bilgelik) sözcüklerinden gelir; \"bilgelik sevgisi\" demektir. Geleneksel anlatıma göre kendisine \"bilge\" yerine \"bilgeliği seven\" (filozof) diyen ilk kişi Pythagoras'tır. İslam düşüncesinde felsefe, \"hikmet\" kavramıyla da karşılanmıştır.\n\nFelsefenin herkesin kabul ettiği tek bir tanımı yoktur; her filozof felsefeyi kendi sistemine göre tanımlar:\n\n- **Aristoteles:** Varlığın ilk ilke ve nedenlerini araştıran bilimdir.\n- **Farabi:** Var olmak bakımından varlığın bilgisidir.\n- **Kant:** Felsefe öğrenilmez, ancak felsefe yapmak öğrenilir.\n- **Jaspers:** Felsefe yolda olmaktır; felsefede sorular cevaplardan daha önemlidir.\n\nTanımların bu kadar farklı olması, felsefenin **öznel** bir yönü olduğunu ve her tanımın filozofun dünya görüşünü yansıttığını gösterir."
    },
    {
      h: "Felsefi düşüncenin nitelikleri",
      body: "Felsefi düşünce **merak ve hayretle** başlar. Platon ve Aristoteles'e göre felsefe, insanın alışılmış olana şaşırmasıyla doğar. ÖSYM'nin sık sorduğu nitelikler şunlardır:\n\n- **Eleştirel ve sorgulayıcıdır:** Hiçbir bilgiyi sorgulamadan kabul etmez.\n- **Refleksiftir:** Düşüncenin kendisini konu edinir; \"Düşünmek nedir?\" diye sorar.\n- **Rasyoneldir:** Akla ve akıl yürütmeye dayanır; iddialarını gerekçelendirir.\n- **Tutarlı ve sistemlidir:** Görüşler birbiriyle çelişmez, bir bütün oluşturur.\n- **Bütüncüldür:** Varlığı parçalara ayırmadan bir bütün olarak ele alır.\n- **Birikimlidir:** Önceki düşüncelerden yararlanır, onları eleştirerek yeni görüşler üretir.\n- **Evrenseldir:** Sorduğu sorular bütün insanlığı ilgilendirir.\n- **Sorular cevaplardan önemlidir:** Her cevap yeni sorulara kaynak olur; kesin ve son bir cevap yoktur.\n\n> Dikkat: Felsefi düşünce deney ve gözleme dayanmaz, sonuçları deneyle sınanamaz. Filozofun kişiliğinden izler taşıdığı için **öznel** bir yönü de vardır."
    },
    {
      h: "Felsefe ve diğer bilgi türleri",
      body: "| Bilgi türü | Dayandığı temel | Belirgin özelliği |\n| --- | --- | --- |\n| Gündelik bilgi | Yaşantı, deneme yanılma | Sistemsiz, yöntemsiz, pratik amaçlı |\n| Bilimsel bilgi | Deney, gözlem, akıl | Olgusal, nesnel, sınanabilir, genel geçer |\n| Dinî bilgi | Vahiy ve inanç | Kutsala dayanır; temel ilkeleri tartışılmaz kabul edilir |\n| Sanat bilgisi | Duygu, sezgi, hayal gücü | Öznel, özgün, estetik haz verir |\n| Felsefi bilgi | Akıl ve akıl yürütme | Eleştirel, bütüncül, tutarlı, öznel yönü var |\n\nBenzerlikler de sorulur. Felsefe ile **bilim** akla dayanma, eleştirellik, sistemlilik ve birikimlilik bakımından benzer; ancak bilim belirli olguları deneyle sınar, felsefe ise varlığın bütününe yönelir. Felsefe ile **din** varlık, evren, insan ve ahlak gibi ortak konularla ilgilenir ve bir dünya görüşü sunar; fakat din inanca, felsefe sorgulamaya dayanır. Felsefe ile **sanat** öznellik ve özgünlük bakımından benzer; sanat duyguyla, felsefe akılla iş görür."
    },
    {
      h: "Felsefenin alanları",
      body: "Felsefe, sorduğu sorulara göre alanlara ayrılır:\n\n- **Bilgi felsefesi (epistemoloji):** Doğru bilgi mümkün müdür? Bilginin kaynağı nedir?\n- **Varlık felsefesi (ontoloji):** Varlık var mıdır? Varlığın ilk maddesi nedir?\n- **Ahlak felsefesi (etik):** İyi ve kötünün ölçütü nedir? İnsan özgür müdür?\n- **Sanat felsefesi (estetik):** Güzel nedir? Sanat eserini değerli kılan nedir?\n- **Din felsefesi:** Tanrı var mıdır? Tanrı ile evren arasındaki ilişki nedir?\n- **Siyaset felsefesi:** İdeal devlet nasıl olmalıdır? İktidar meşruiyetini nereden alır?\n- **Bilim felsefesi:** Bilimi bilim yapan nedir? Bilimsel bilginin değeri nedir?\n\nFelsefe ayrıca dil, zihin, hukuk, eğitim ve teknoloji gibi alanlara da yönelir."
    },
    {
      h: "Felsefenin işlevi ve TYT",
      body: "Felsefe bireye eleştirel düşünme, tutarlı akıl yürütme, farklı görüşlere saygı ve kendi dünya görüşünü oluşturma becerisi kazandırır. Toplum için ise sorunlara akılcı çözümler aramayı, hoşgörüyü ve tartışma kültürünü besler. Bugün felsefecilerin \"Yapay zekâ düşünebilir mi?\" diye sorması, felsefenin güncel sorunlara da yöneldiğini gösterir.\n\n> TYT'de nasıl sorulur? Genellikle kısa bir paragraf verilir ve metnin felsefi düşüncenin hangi niteliğini vurguladığı ya da hangi bilgi türüne örnek olduğu sorulur. Önce paragrafın anahtar ifadesini bul: \"kendi üzerine düşünme\" refleksifliği, \"deneyle sınama\" bilimi, \"tartışılmaz kabul\" dini çağrıştırır."
    }
  ],
  keyPoints: [
    "Felsefe: philo (sevgi) ve sophia (bilgelik), yani bilgelik sevgisi.",
    "Felsefenin tek ve ortak bir tanımı yoktur; tanımlar filozofun bakış açısını yansıtır.",
    "Felsefi düşünce merak ve hayretle başlar; eleştirel, refleksif, rasyonel, tutarlı, sistemli, bütüncül ve birikimlidir.",
    "Felsefede sorular cevaplardan önemlidir; her cevap yeni sorular doğurur.",
    "Felsefi bilgi deneyle sınanamaz ve öznel bir yön taşır; bilimsel bilgi deneyle sınanabilir ve nesneldir.",
    "Din inanca ve vahye, sanat duygu ve sezgiye, gündelik bilgi yaşantıya ve deneme yanılmaya dayanır.",
    "Temel alanlar: bilgi (epistemoloji), varlık (ontoloji), ahlak (etik), sanat (estetik), din, siyaset ve bilim felsefesi."
  ],
  pitfalls: [
    "Birikimliliği yalnızca bilime özgü sanmak: felsefe de birikimlidir, ama felsefede yeni bir görüş eskisini geçersiz kılmaz.",
    "Refleksifliği eleştirellikle karıştırmak: refleksiflik düşüncenin kendi üzerine dönmesi, eleştirellik ise her bilgiyi sorgulamaktır.",
    "Akla dayanmayı yalnızca felsefeye ait sanmak: bilim de akla dayanır; bilimi ayıran deney ve gözlemdir.",
    "Felsefi soruların kesin ve tek bir cevabı olduğunu düşünmek."
  ],
  examples: [
    {
      q: "\"Bir filozof, 'Adalet nedir?' sorusuna cevap ararken önce 'Bir şeyi tanımlamak ne demektir?' diye soruyor ve kendi düşünme biçimini inceliyor.\" Bu durum felsefi düşüncenin hangi niteliğine örnektir?",
      a: "Filozof dış dünyadaki bir konudan yola çıkıp **kendi düşünme etkinliğini** sorgulamaya yöneliyor. Düşüncenin kendi üzerine dönmesine **refleksiflik** denir.\n\nEleştirellik de olabilir mi diye düşünebilirsin; ancak eleştirellik bir bilgiyi sorgulamak, refleksiflik ise düşüncenin kendisini konu edinmektir. Burada vurgu ikincisindedir. Cevap: refleksif olması."
    },
    {
      q: "Aşağıdaki ifadeler hangi bilgi türüne aittir? (I) \"Dedem, kırlangıçlar alçaktan uçarsa yağmur yağacağını söyler.\" (II) \"Deniz seviyesinde saf su 100 °C'de kaynar.\" (III) \"Varlık değişmez midir, yoksa sürekli bir oluş mudur?\"",
      a: "- I: Yaşantıya dayalı, sistemsiz ve yöntemsiz, yani **gündelik bilgi**.\n- II: Deney ve gözlemle sınanabilir ve nesnel, yani **bilimsel bilgi**.\n- III: Bütüncül, akıl yürütmeyle tartışılan ve kesin cevabı olmayan bir soru, yani **felsefi bilgi** (varlık felsefesi)."
    }
  ],
  quiz: [
    {
      q: "\"Filozof, bir soruya verdiği cevabın yeni soruları beraberinde getirdiğini bilir. 'Bilgi nedir?' sorusuna 'gerekçelendirilmiş doğru inanç' cevabını veren biri, hemen 'Gerekçelendirme nedir, doğruluk nedir?' sorularıyla karşılaşır.\" Bu paragrafta felsefi düşüncenin hangi özelliği vurgulanmaktadır?",
      choices: ["Deney ve gözleme dayanması", "Bir dünya görüşü oluşturması", "Cevapların yeni sorulara kaynaklık etmesi", "Kutsal metinlere dayanması", "Pratik fayda amacı taşıması"],
      answer: 2,
      why: "Paragraf, her cevabın yeni bir soru doğurduğunu anlatıyor. Bu, felsefede soruların cevaplardan önemli olduğu ve kesin bir son cevabın bulunmadığı niteliğidir. Felsefe deneye ve kutsal metne dayanmaz; pratik fayda ise gündelik bilginin özelliğidir."
    },
    {
      q: "Aşağıdakilerden hangisi bilimsel bilgiyi felsefi bilgiden ayıran bir özelliktir?",
      choices: ["Deney ve gözlemle sınanabilir olması", "Akla dayanması", "Eleştirel olması", "Birikimli olması", "Tutarlı ve sistemli olması"],
      answer: 0,
      why: "Akla dayanma, eleştirellik, birikimlilik, tutarlılık ve sistemlilik hem bilimde hem felsefede bulunur. Bilimi felsefeden ayıran, sonuçlarının deney ve gözlemle sınanabilmesidir."
    },
    {
      q: "Bir çiftçi, yıllardır tarlasında yaptığı denemeler sonucunda domates fidelerini mayıs ortasından önce dikerse soğuğun fideleri kuruttuğunu öğrenmiş ve bunu oğluna aktarmıştır. Çiftçi bu bilgiyi herhangi bir yöntemle sınamamış, nedenini de araştırmamıştır. Çiftçinin bilgisi hangi bilgi türüne örnektir?",
      choices: ["Felsefi bilgi", "Bilimsel bilgi", "Dinî bilgi", "Sanat bilgisi", "Gündelik bilgi"],
      answer: 4,
      why: "Bilgi yaşantı ve deneme yanılmayla edinilmiş, yöntemle sınanmamış ve pratik bir amaca yöneliktir. Bunlar gündelik bilginin özellikleridir. Bilimsel bilgi olması için nedenin sistemli deney ve gözlemle araştırılması gerekirdi."
    },
    {
      q: "Aşağıdaki sorulardan hangisi ilgili olduğu felsefe alanıyla yanlış eşleştirilmiştir?",
      choices: ["Doğru bilginin ölçütü nedir? – Bilgi felsefesi", "Güzelin ölçütü nesnel midir? – Siyaset felsefesi", "İnsan eylemlerinde özgür müdür? – Ahlak felsefesi", "Varlığın ilk maddesi nedir? – Varlık felsefesi", "Bilimsel bir kuramı değerli kılan nedir? – Bilim felsefesi"],
      answer: 1,
      why: "Güzelin ölçütü sorusu estetiğin, yani sanat felsefesinin konusudur. Siyaset felsefesi devlet, iktidar ve meşruiyet gibi soruları ele alır."
    },
    {
      q: "\"Biyolog hücreyi, astronom gezegenleri, tarihçi geçmiş toplumları inceler. Filozof ise bunların hiçbirini tek başına ele almaz; 'Varlığın tamamı nedir, her şey neden vardır?' diye sorar.\" Bu parçada felsefi düşüncenin hangi niteliği öne çıkmaktadır?",
      choices: ["Refleksif olması", "Birikimli olması", "Evrensel olması", "Bütüncül olması", "Öznel olması"],
      answer: 3,
      why: "Parça, bilimlerin varlığın belirli parçalarını incelediğini, felsefenin ise varlığın tamamına yöneldiğini anlatıyor. Bu, felsefenin bütüncül niteliğidir. Evrensellik ise felsefi soruların bütün insanlığı ilgilendirmesidir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Felsefe Nedir?",
      subtitle: "Bilgelik sevgisinden felsefenin alanlarına",
      say: "Merhaba! Bu derste felsefenin ne olduğunu, felsefi düşünceyi diğer düşünme biçimlerinden ayıran özellikleri ve felsefenin alanlarını konuşacağız. TYT'de felsefe soruları çoğunlukla kısa bir paragrafla gelir; bu yüzden kavramları paragrafta tanımayı öğreneceğiz."
    },
    {
      type: "bullets",
      title: "Kelime ve tanımlar",
      items: ["Philo: sevgi, sophia: bilgelik", "Aristoteles: varlığın ilk ilke ve nedenleri", "Farabi: var olmak bakımından varlığın bilgisi", "Kant: felsefe yapmak öğrenilir"],
      say: "Felsefe, bilgelik sevgisi anlamına gelir. Tek bir tanımı yoktur; Aristoteles onu varlığın ilk ilke ve nedenlerinin araştırılması, Farabi ise var olmak bakımından varlığın bilgisi olarak tanımlar. Kant da felsefenin ezberlenmeyeceğini, felsefe yapmanın öğrenileceğini söyler."
    },
    {
      type: "bullets",
      title: "Felsefi düşüncenin nitelikleri",
      items: ["Merak ve hayretle başlar", "Eleştirel ve refleksiftir", "Akla dayanır, tutarlı ve sistemlidir", "Bütüncül ve birikimlidir", "Sorular cevaplardan önemlidir"],
      say: "Felsefi düşünce hayretle başlar ve hiçbir bilgiyi sorgulamadan kabul etmez. Refleksiftir, yani düşüncenin kendisini de düşünür; akla dayanır, tutarlı ve sistemlidir. Varlığa bütün olarak bakar ve önceki düşüncelerden beslenir. En önemlisi, felsefede her cevap yeni bir soruya kapı açar."
    },
    {
      type: "compare",
      title: "Felsefe ve bilim",
      left: { label: "Felsefe", items: ["Akıl yürütmeye dayanır", "Bütüncül sorular sorar", "Deneyle sınanamaz", "Öznel yönü vardır"] },
      right: { label: "Bilim", items: ["Deney ve gözleme dayanır", "Belirli olguları inceler", "Sonuçları sınanabilir", "Nesnel ve genel geçerdir"] },
      say: "İkisi de akla dayanır, eleştireldir ve birikimlidir; bu ortak noktalar soruda tuzak olarak karşına çıkabilir. Fark şurada: Bilim belirli olguları deney ve gözlemle inceler ve nesnel sonuçlar arar. Felsefe ise varlığın bütününe yönelir ve vardığı sonuçlar deneyle sınanamaz."
    },
    {
      type: "bullets",
      title: "Diğer bilgi türleri",
      items: ["Gündelik bilgi: yaşantı, deneme yanılma", "Dinî bilgi: vahiy ve inanç", "Sanat: duygu, sezgi, hayal gücü", "Felsefi bilgi: akıl ve sorgulama"],
      say: "Gündelik bilgi yaşantıyla ve deneme yanılmayla edinilir, sistemsizdir. Dinî bilgi vahye ve inanca dayanır; temel ilkeleri tartışılmaz kabul edilir. Sanat duygu, sezgi ve hayal gücüyle çalışır; felsefe ise her şeyi aklın süzgecinden geçirir."
    },
    {
      type: "example",
      title: "Paragraftan nitelik bulma",
      q: "Filozof \"Düşünmek nedir?\" diye sorup zihnini kendi etkinliğine çeviriyor. Hangi nitelik?",
      a: "Düşüncenin kendi üzerine dönmesi → refleksiflik",
      say: "Paragrafta filozof dış dünyayı değil, kendi düşünme etkinliğini sorguluyor. Düşüncenin kendi üzerine dönmesine refleksiflik diyoruz. Eleştirellikle karıştırma; eleştirellik bir bilgiyi ya da iddiayı sorgulamak, refleksiflik ise düşüncenin kendisini konu edinmektir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Felsefe: bilgelik sevgisi", "Sorular cevaplardan önemli", "Bilimi ayıran: deney ve gözlem", "Bilgi, varlık, ahlak, sanat, din, siyaset, bilim"],
      say: "Özetleyelim: Felsefe bilgelik sevgisidir ve tek bir tanımı yoktur. Eleştirel, refleksif ve bütüncüldür; bilimden farkı deneyle sınanamamasıdır. Bilgi, varlık, ahlak, sanat, din, siyaset ve bilim felsefesi ana alanlardır; şimdi mini testle kendini dene!"
    }
  ]
});

TYT.unit({
  subject: "felsefe",
  id: "fel-u2",
  order: 101,
  title: "Felsefe, Mantık ve Argümantasyon",
  grade: 10,
  maarif: "Felsefe 10. sınıf, 2. ünite: Felsefe, Mantık ve Argümantasyon"
});

TYT.topic({
  unit: "fel-u2",
  id: "fel-felsefe-ile-dusunme",
  title: "Felsefe ile Düşünme: Argüman ve Akıl Yürütme",
  minutes: 45,
  level: 2,
  freq: 2,
  summary: "Önerme, argüman, öncül ve sonuç kavramlarını; tümdengelim, tümevarım ve analoji arasındaki farkları ve TYT paragraflarında sık karşılaşılan mantık hatalarını öğreneceksin.",
  goals: [
    "Bir metindeki argümanın öncüllerini ve sonucunu ayırt eder.",
    "Tümdengelim, tümevarım ve analojiyi örnekler üzerinden karşılaştırır.",
    "Geçerlilik ile doğruluk arasındaki farkı açıklar.",
    "Günlük tartışmalardaki mantık hatalarını tespit eder."
  ],
  sections: [
    {
      h: "Kavram, önerme ve argüman",
      body: "Felsefe iddialarını gerekçelerle savunur; bu yüzden felsefe ile düşünmenin temeli **argümandır**. Önce yapı taşlarını tanıyalım:\n\n- **Kavram:** Nesnelerin ortak özelliklerini kapsayan zihinsel tasarım (insan, adalet, üçgen).\n- **Önerme:** Doğru ya da yanlış olabilen, hüküm bildiren cümle. \"Kar beyazdır.\" bir önermedir. Soru, emir, dilek ve ünlem cümleleri doğru ya da yanlış olamayacağı için önerme değildir.\n- **Argüman:** Bir ya da daha fazla önermeden (öncül) başka bir önermeye (sonuç) ulaşılan akıl yürütme.\n\n**Öncül** gerekçedir; **sonuç** ise gerekçelerle desteklenen iddiadır. Metinde \"çünkü, zira, -dığı için\" gibi ifadeler genellikle öncülü; \"o hâlde, demek ki, bu yüzden, dolayısıyla\" gibi ifadeler sonucu haber verir.\n\n> İpucu: Sonuç her zaman paragrafın sonunda olmaz. Kendine \"Yazar beni neye ikna etmeye çalışıyor?\" diye sor; cevap sonuçtur."
    },
    {
      h: "Geçerlilik ve doğruluk",
      body: "**Doğruluk** önermelerin içeriğiyle, **geçerlilik** argümanın biçimiyle ilgilidir. Öncüller doğru kabul edildiğinde sonucun da zorunlu olarak doğru olduğu argüman **geçerlidir**.\n\n- \"Bütün kuşlar uçar. Penguen bir kuştur. O hâlde penguen uçar.\" Biçim geçerlidir ama ilk öncül yanlış olduğu için sonuç yanlıştır.\n- Hem geçerli hem de öncülleri gerçekten doğru olan argümana **sağlam argüman** denir.\n\nYani geçerli bir argümanın sonucu yanlış olabilir; bunun için öncüllerinden en az birinin yanlış olması gerekir."
    },
    {
      h: "Tümdengelim, tümevarım ve analoji",
      body: "| Akıl yürütme | Yön | Sonucun niteliği | Örnek |\n| --- | --- | --- | --- |\n| Tümdengelim (dedüksiyon) | Genelden özele | Zorunlu | Bütün metaller iletkendir; bakır metaldir; o hâlde bakır iletkendir. |\n| Tümevarım (endüksiyon) | Özelden genele | Olası | Gözlenen bütün kuğular beyazdı; o hâlde bütün kuğular beyazdır. |\n| Analoji (benzetme) | Özelden özele | Olası | Dünya'da su ve atmosfer var, canlı da var; Mars'ta da su izi var; o hâlde Mars'ta da canlı olabilir. |\n\nAyrıntılar ÖSYM'nin sevdiği yerdir:\n\n- Tümdengelimin sonucu öncüllerde zaten kapalı olarak bulunur; bu yüzden **yeni bilgi vermez** ama kesindir. Matematik ve mantıkta kullanılır.\n- Tümevarım **yeni bilgi verir** ama sonucu olasıdır; tek bir karşı örnek (bir siyah kuğu) genellemeyi çürütür. Deneysel bilimlerin temel yöntemidir.\n- Bütün örnekler tek tek incelenirse **tam tümevarım** yapılır ve sonuç kesindir: \"Sınıftaki 30 öğrencinin hepsinin boyunu ölçtüm; hepsi 150 cm'den uzun.\"\n- Analojide benzerlik ne kadar güçlüyse sonuç o kadar güvenilirdir; ama sonuç hiçbir zaman zorunlu değildir."
    },
    {
      h: "Mantık hataları (safsatalar)",
      body: "Mantık hatası, ikna edici görünen ama gerekçesi sonucu desteklemeyen akıl yürütmedir. En sık sorulanlar:\n\n- **Kişiye saldırı:** Görüşü değil, görüşü savunan kişiyi hedef almak. \"Sigaranın zararlı olduğunu söyleyen doktor kendisi de içiyor, ona inanma.\"\n- **Yetkiye (otoriteye) başvurma:** Alanında uzman olmayan bir ünlünün sözünü kanıt saymak.\n- **Çoğunluğa başvurma:** \"Herkes böyle düşünüyorsa doğrudur.\"\n- **Acındırma:** Gerekçe yerine merhamete seslenmek.\n- **Tehdit (kuvvete başvurma):** Korkutarak kabul ettirmek.\n- **Bilgisizliğe başvurma:** \"Yanlış olduğu kanıtlanmadı, o hâlde doğrudur.\"\n- **Aceleci genelleme:** Az sayıda örnekten genel sonuç çıkarmak.\n- **Yanlış nedensellik:** Art arda gelen iki olayı neden sonuç sanmak. \"Kırmızı kalemle yazdım, sınavım iyi geçti.\"\n- **Döngüsel akıl yürütme:** Kanıtlanacak sonucu öncül olarak kullanmak.\n- **Yanlış ikilem:** Başka seçenekler varken yalnızca iki seçenek sunmak."
    },
    {
      h: "Bağlam: Günlük tartışmada argüman",
      body: "Sosyal medyada \"Bu ürünü iki milyon kişi kullanıyor, demek ki en iyisi.\" diyen bir reklam **çoğunluğa başvurma** hatası yapar; kullanıcı sayısı ürünün kalitesini kanıtlamaz. Maarif Modeli'nin önemsediği argümantasyon becerisi tam olarak budur: bir iddiayı gerekçeleriyle birlikte değerlendirmek ve gerekçe ile sonuç arasındaki bağın sağlam olup olmadığını sorgulamak.\n\n> TYT'de nasıl sorulur? Bir diyalog ya da reklam metni verilir; hangi akıl yürütme türünün kullanıldığı veya hangi mantık hatasının yapıldığı sorulur. Önce sonucu bul, sonra gerekçenin sonucu gerçekten destekleyip desteklemediğine bak."
    }
  ],
  keyPoints: [
    "Önerme, doğru ya da yanlış olabilen hüküm cümlesidir; soru, emir ve ünlem cümleleri önerme değildir.",
    "Argüman, öncüllerden (gerekçeler) ve sonuçtan (iddia) oluşur.",
    "\"Çünkü, zira\" öncülü; \"o hâlde, demek ki, bu yüzden\" sonucu haber verir.",
    "Geçerlilik biçimle, doğruluk içerikle ilgilidir; geçerli ve öncülleri doğru argüman sağlamdır.",
    "Tümdengelim: genelden özele, sonuç zorunlu, yeni bilgi vermez.",
    "Tümevarım: özelden genele, sonuç olası, yeni bilgi verir; tam tümevarımda sonuç kesindir.",
    "Analoji: özelden özele, benzerliğe dayanır, sonuç olasıdır.",
    "Mantık hatası, gerekçenin sonucu desteklemediği ama ikna edici görünen akıl yürütmedir."
  ],
  pitfalls: [
    "Geçerli bir argümanın sonucunun her zaman doğru olduğunu sanmak; öncüller yanlışsa sonuç yanlış olabilir.",
    "Tümevarımın sonucunu kesin sanmak; tek bir karşı örnek genellemeyi çürütür.",
    "Analojiyi tümevarımla karıştırmak: analojide genel bir yargıya değil, başka bir tekil duruma ulaşılır.",
    "Uzman görüşüne başvurmayı her durumda hata saymak; hata, alanı dışındaki birinin sözünü kanıt saymaktır."
  ],
  examples: [
    {
      q: "\"Komşumuzun köpeği yabancı birini görünce havlar. Bizim köpek de komşunun köpeğiyle aynı cinstendir ve aynı yaştadır. O hâlde bizim köpek de yabancıları görünce havlayacaktır.\" Bu akıl yürütmenin türünü ve sonucunun niteliğini belirleyiniz.",
      a: "1. Öncül tekil bir durumdan (komşunun köpeği) söz ediyor.\n2. Sonuç da tekil bir duruma (bizim köpek) ulaşıyor; ortada genel bir yargı yok.\n3. Geçiş, iki köpek arasındaki **benzerliğe** (cins, yaş) dayanıyor.\n\nÖzelden özele giden ve benzerliğe dayanan bu akıl yürütme **analojidir**. Sonuç **olasıdır**; bizim köpek farklı eğitilmiş olabilir."
    },
    {
      q: "\"Bu kitabın verdiği bilgiler doğrudur, çünkü kitapta yazan her şey doğrudur.\" Bu cümledeki mantık hatası nedir?",
      a: "Kanıtlanmak istenen sonuç (kitabın bilgileri doğrudur) ile gerekçe (kitapta yazan her şey doğrudur) aynı şeyi söylüyor. Gerekçe, sonucu baştan varsayıyor.\n\nBu, **döngüsel akıl yürütme** hatasıdır."
    }
  ],
  quiz: [
    {
      q: "Aşağıdakilerden hangisi bir önerme değildir?",
      choices: ["Ankara, Türkiye'nin başkentidir.", "Lütfen kapıyı kapatır mısın?", "Bütün insanlar ölümlüdür.", "Bazı kuşlar uçamaz.", "Hiçbir üçgenin dört kenarı yoktur."],
      answer: 1,
      why: "Önerme, doğru ya da yanlış olabilen hüküm cümlesidir. Rica ya da soru bildiren bir cümle doğru veya yanlış olamaz. Diğer cümlelerin hepsi bir hüküm bildirir."
    },
    {
      q: "Ece: \"Yeni park projesine karşıyım, çünkü projeyi hazırlayan mimarın geçen yıl trafik cezası aldığını duydum.\" Ece'nin akıl yürütmesindeki hata aşağıdakilerden hangisidir?",
      choices: ["Çoğunluğa başvurma", "Aceleci genelleme", "Yanlış ikilem", "Kişiye saldırı", "Döngüsel akıl yürütme"],
      answer: 3,
      why: "Ece projenin kendisini değil, projeyi hazırlayan kişiyi hedef alıyor. Mimarın trafik cezası, projenin iyi ya da kötü olduğuyla ilgili bir gerekçe değildir. Bu, kişiye saldırı hatasıdır."
    },
    {
      q: "Bir öğrenci, üç ayrı deneyde ısıtılan demir, bakır ve alüminyum çubukların uzadığını gözlemliyor ve \"Isıtılan bütün metaller genleşir.\" sonucuna varıyor. Öğrencinin akıl yürütmesiyle ilgili aşağıdakilerden hangisi doğrudur?",
      choices: ["Özelden genele giden bir tümevarımdır; sonucu olasıdır.", "Genelden özele giden bir tümdengelimdir; sonucu zorunludur.", "Özelden özele giden bir analojidir; sonucu kesindir.", "Tam tümevarımdır; çünkü bütün metaller incelenmiştir.", "Döngüsel akıl yürütmedir; sonuç öncüllerde varsayılmıştır."],
      answer: 0,
      why: "Üç tekil gözlemden bütün metaller hakkında genel bir yargıya ulaşılıyor; bu tümevarımdır. Bütün metaller tek tek incelenmediği için tam değil eksik tümevarımdır ve sonuç olasıdır."
    },
    {
      q: "\"Bütün memeliler akciğerle solunum yapar. Yunus bir memelidir. O hâlde yunus akciğerle solunum yapar.\" Bu argümanla ilgili aşağıdakilerden hangisi söylenemez?",
      choices: ["Genelden özele giden bir akıl yürütmedir.", "Öncüller doğruysa sonuç zorunlu olarak doğrudur.", "Sonuç, öncüllerde kapalı olarak bulunmaktadır.", "\"O hâlde\" ifadesi sonucu haber vermektedir.", "Sonucu olasılık taşıyan bir tümevarımdır."],
      answer: 4,
      why: "Argüman tümdengelimdir: Genelden özele gider, sonucu zorunludur ve sonuç öncüllerde zaten vardır. Sonucunun olası olması tümevarımın özelliğidir; bu argüman için söylenemez."
    },
    {
      q: "Bir enerji içeceği reklamında ünlü bir futbolcu şöyle diyor: \"Bu içecek bağışıklığı güçlendirir; ben söylüyorsam doğrudur.\" Reklamdaki akıl yürütmede hangi mantık hatası yapılmıştır?",
      choices: ["Acındırma", "Bilgisizliğe başvurma", "Yetkiye (otoriteye) başvurma", "Yanlış nedensellik", "Yanlış ikilem"],
      answer: 2,
      why: "Futbolcu tıp ya da beslenme alanında uzman değildir; onun sözü bağışıklıkla ilgili bir kanıt olamaz. Alanı dışındaki bir ünlünün sözünü kanıt saymak, yetkiye başvurma hatasıdır."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Felsefe ile Düşünme",
      subtitle: "Argüman, akıl yürütme ve mantık hataları",
      say: "Merhaba! Felsefe iddialarını gerekçelerle savunur, yani argüman kurar. Bu derste öncül ile sonucu ayırmayı, tümdengelim, tümevarım ve analojiyi tanımayı ve en sık yapılan mantık hatalarını yakalamayı öğreneceğiz."
    },
    {
      type: "formula",
      title: "Argümanın yapısı",
      formula: "Öncüller (gerekçeler) ⇒ Sonuç (iddia)",
      note: "çünkü, zira → öncül · o hâlde, demek ki → sonuç",
      say: "Her argümanda en az bir gerekçe ve bu gerekçelerden çıkan bir iddia vardır. Gerekçelere öncül, iddiaya sonuç diyoruz. Çünkü ve zira gibi ifadeler genellikle öncülü, o hâlde ve demek ki gibi ifadeler ise sonucu haber verir."
    },
    {
      type: "compare",
      title: "Geçerlilik ve doğruluk",
      left: { label: "Geçerlilik", items: ["Biçimle ilgilidir", "Öncüller doğruysa sonuç zorunlu"] },
      right: { label: "Doğruluk", items: ["İçerikle ilgilidir", "Önermenin gerçeğe uygunluğu"] },
      say: "Geçerlilik argümanın biçimiyle, doğruluk ise önermelerin içeriğiyle ilgilidir. Bütün kuşlar uçar, penguen kuştur, o hâlde penguen uçar argümanı geçerlidir ama ilk öncül yanlış olduğu için sonuç da yanlıştır. Geçerli ve öncülleri doğru olan argümana sağlam argüman denir."
    },
    {
      type: "bullets",
      title: "Üç akıl yürütme",
      items: ["Tümdengelim: genelden özele, sonuç zorunlu", "Tümevarım: özelden genele, sonuç olası", "Analoji: özelden özele, benzerliğe dayanır", "Tam tümevarımda sonuç kesindir"],
      say: "Tümdengelim genelden özele gider; sonucu kesindir ama yeni bilgi vermez. Tümevarım tek tek gözlemlerden genel bir yargıya ulaşır; yeni bilgi verir ama sonucu olasıdır. Analoji ise iki tekil durum arasındaki benzerlikten yola çıkar ve sonucu yine olasıdır."
    },
    {
      type: "bullets",
      title: "Sık sorulan mantık hataları",
      items: ["Kişiye saldırı", "Yetkiye ve çoğunluğa başvurma", "Aceleci genelleme", "Yanlış nedensellik", "Döngüsel akıl yürütme", "Yanlış ikilem"],
      say: "Mantık hatası, ikna edici görünen ama gerekçesi sonucu desteklemeyen akıl yürütmedir. Görüş yerine kişiyi hedef almak, alanı dışındaki bir ünlünün sözünü kanıt saymak ya da herkes böyle düşünüyor demek en sık karşılaşılanlardır. Az örnekten genelleme yapmak ve art arda gelen olayları neden sonuç sanmak da sık sorulur."
    },
    {
      type: "example",
      title: "Reklamdaki hata",
      q: "\"Bu ürünü iki milyon kişi kullanıyor, demek ki en iyisi.\" Hangi hata?",
      a: "Kullanıcı sayısı kaliteyi kanıtlamaz → çoğunluğa başvurma",
      say: "Reklam, ürünün iyi olduğunu kullanıcı sayısına dayandırıyor. Oysa bir şeyi çok kişinin tercih etmesi onun doğru ya da iyi olduğunu kanıtlamaz. Bu, çoğunluğa başvurma hatasıdır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Argüman: öncüller ve sonuç", "Geçerlilik biçim, doğruluk içerik", "Tümdengelim kesin, diğerleri olası", "Önce sonucu bul, sonra gerekçeyi sına"],
      say: "Özetleyelim: Argüman öncüllerden ve sonuçtan oluşur. Geçerlilik biçimle, doğruluk içerikle ilgilidir. Tümdengelimin sonucu kesin, tümevarım ve analojinin sonucu olasıdır; şimdi mini testte mantık hatalarını yakalamayı dene!"
    }
  ]
});

TYT.unit({
  subject: "felsefe",
  id: "fel-u3",
  order: 102,
  title: "Varlık Felsefesi",
  grade: 10,
  maarif: "Felsefe 10. sınıf, 3. ünite: Varlık Felsefesi"
});

TYT.topic({
  unit: "fel-u3",
  id: "fel-varlik-felsefesi",
  title: "Varlık Felsefesi (Ontoloji)",
  minutes: 45,
  level: 2,
  freq: 3,
  summary: "Varlığın var olup olmadığı ve varlığın ne olduğu sorularına verilen cevapları; materyalizm, idealizm, düalizm, oluş felsefesi, fenomenoloji ve varoluşçuluğu filozoflarıyla birlikte öğreneceksin.",
  goals: [
    "Varlık felsefesinin temel sorularını açıklar.",
    "Varlığın var olup olmadığına ilişkin nihilist, realist ve idealist yaklaşımları karşılaştırır.",
    "Varlığın ne olduğuna ilişkin görüşleri temsilcileriyle eşleştirir.",
    "Bir metindeki ontolojik görüşü gerekçeleriyle tespit eder."
  ],
  sections: [
    {
      h: "Ontoloji neyi sorar?",
      body: "Varlık felsefesi (ontoloji), var olanı **var olması bakımından** inceler. Bilimler varlığın belirli bir parçasıyla (canlılar, maddeler, toplum) uğraşır; ontoloji ise varlığın bütününe yönelir. Temel sorular şunlardır:\n\n- Varlık var mıdır, yoksa bir yanılsama mıdır?\n- Varlık nedir; madde mi, düşünce mi, ikisi birden mi?\n- Varlık değişmez mi, yoksa sürekli bir oluş mu?\n- Varlık tek bir ilkeden mi, birden fazla ilkeden mi oluşur?\n\nİlk filozoflar her şeyin kendisinden türediği ilk ilkeyi, yani **arkheyi** aradı. Bu arayış felsefenin başlangıcı sayılır."
    },
    {
      h: "Varlık var mıdır?",
      body: "**Nihilizm (hiççilik):** Varlığın gerçekliğini reddeder. Sofist **Gorgias**'ın üç önermesi ünlüdür: \"Hiçbir şey yoktur; olsaydı bile bilinemezdi; bilinseydi bile başkasına aktarılamazdı.\"\n\n**Realizm (gerçekçilik):** Varlık, onu algılayan zihinden bağımsız olarak gerçekten vardır. Filozofların büyük çoğunluğu bu görüştedir. 20. yüzyılda **Nicolai Hartmann** varlığın bilinçten bağımsız olduğunu savunmuş ve onu katmanlar hâlinde (inorganik, organik, ruhsal ve tinsel katman) ele almıştır.\n\n**Öznel idealizm:** **Berkeley**'e göre \"var olmak algılanmaktır\". Nesneler ancak bir zihin tarafından algılandıkları sürece vardır. Yani Berkeley varlığı reddetmez; yalnızca zihinden bağımsız olduğunu kabul etmez."
    },
    {
      h: "Varlık nedir? Temel görüşler",
      body: "| Görüş | Varlığın özü | Temsilciler |\n| --- | --- | --- |\n| Materyalizm | Madde | Thales (su), Anaksimenes (hava), Empedokles (dört öge), Demokritos (atom), Marx |\n| İdealizm | İdea, düşünce, ruh | Platon (idealar), Berkeley, Hegel (mutlak tin) |\n| Düalizm | Madde ve ruh | Descartes |\n| Oluş felsefesi | Sürekli değişim | Herakleitos, Whitehead |\n| Fenomenoloji | Bilince görünen fenomen | Husserl |\n| Varoluşçuluk | İnsanın varoluşu | Kierkegaard, Heidegger, Sartre |\n\nTabloya sığmayan ama sık sorulan ayrıntılar:\n\n- **Pythagoras** varlığın özünü maddede değil **sayıda** görür; evrendeki düzeni sayısal oranlarla açıklar.\n- **Descartes**'ın düalizminde iki ayrı töz vardır: özü düşünmek olan **ruh** ve özü yer kaplamak olan **madde**.\n- **Farabi**, varlığın Tanrı'dan (İlk Varlık) taşma yoluyla, yani **sudur** ile meydana geldiğini savunur.\n- **İbn Sina** varlığı ikiye ayırır: varlığı kendinden olan **zorunlu varlık** (Tanrı) ve varlığı başkasına bağlı olan **mümkün varlık**."
    },
    {
      h: "Değişen varlık, değişmeyen varlık",
      body: "TYT'nin en sevdiği karşıtlıklardan biri:\n\n- **Herakleitos:** \"Her şey akar.\" \"Aynı ırmakta iki kez yıkanılmaz.\" Varlık sürekli değişir; değişimin ardında evrensel bir düzen ilkesi olan **logos** vardır. Arkhe olarak ateşi görür.\n- **Parmenides:** \"Varlık vardır, yokluk yoktur.\" Varlık bir, değişmez ve bölünmezdir; değişim duyuların yanılsamasıdır. Gerçeğe duyularla değil, akılla ulaşılır.\n\n**Platon** bu iki görüşü uzlaştırır: Duyularla algıladığımız dünya değişir ve gölge gibidir; gerçek varlık, değişmeyen ve akılla kavranan **idealar dünyasıdır**. Öğrencisi **Aristoteles** ise ayrı bir idealar dünyasını reddeder; her somut varlığı **madde ile formun (biçimin)** birliği olarak açıklar."
    },
    {
      h: "Fenomenoloji ve varoluşçuluk",
      body: "**Husserl**'in kurduğu fenomenoloji \"Şeylerin kendisine dönelim!\" der. Varlığın ne olduğu sorusuna, ön yargıları **paranteze alarak** ve varlığa bilince göründüğü hâliyle (fenomen olarak) bakarak cevap arar.\n\nVaroluşçuluk insanı merkeze alır. **Sartre**'ın ünlü sözü: **\"Varoluş özden önce gelir.\"** Bir kâğıt bıçağı, yapılmadan önce ustasının zihninde belirlenmiş bir öze sahiptir; insan ise önce var olur, sonra seçimleriyle kendi özünü yaratır. Bu yüzden Sartre'a göre insan \"özgürlüğe mahkûmdur\". Kierkegaard varoluşçuluğun öncüsü, Heidegger ise önemli bir temsilcisidir.\n\n> TYT'de nasıl sorulur? Bir filozofun sözü verilir; görüşün adı ya da başka bir filozofla ortak noktası sorulur. Anahtar kelimeleri eşleştir: \"akış\" Herakleitos, \"atom\" Demokritos, \"algılanmak\" Berkeley, \"öz ve seçim\" Sartre."
    }
  ],
  keyPoints: [
    "Ontoloji, var olanı var olması bakımından inceler ve varlığın bütününe yönelir.",
    "Nihilizm: Gorgias, \"Hiçbir şey yoktur; olsa da bilinemez; bilinse de aktarılamaz.\"",
    "Realizm varlığın zihinden bağımsız olduğunu savunur; Berkeley'e göre var olmak algılanmaktır.",
    "Materyalizm: Thales su, Anaksimenes hava, Empedokles dört öge, Demokritos atom; Pythagoras'a göre varlığın özü sayıdır.",
    "İdealizm: Platon (idealar), Hegel (mutlak tin); düalizm: Descartes (ruh ve madde).",
    "Herakleitos: her şey akar; Parmenides: varlık değişmez, değişim yanılsamadır.",
    "Farabi: varlık Tanrı'dan sudur yoluyla meydana gelir; İbn Sina: zorunlu ve mümkün varlık.",
    "Sartre: varoluş özden önce gelir; Husserl: şeylerin kendisine dönmek."
  ],
  pitfalls: [
    "Pythagoras'ı materyalist saymak: varlığın özünü maddede değil, sayıda görür.",
    "Platon'u materyalistlerle karıştırmak: ona göre gerçek varlık değişmeyen idealardır.",
    "Berkeley'i nihilist sanmak: varlığı reddetmez, zihne bağlı olduğunu söyler.",
    "Sartre'ın sözünü ters kurmak: öz varoluştan önce değil, varoluş özden önce gelir."
  ],
  examples: [
    {
      q: "\"Bir nehre girdiğinde ayaklarına değen su, bir an önceki su değildir. Nehir aynı görünse de her an yenilenir; dünyada kalıcı olan tek şey değişimin kendisidir.\" Bu görüş hangi filozofa aittir ve hangi filozofun görüşüyle karşıtlık oluşturur?",
      a: "Parçadaki anahtar ifadeler: \"her an yenilenir\", \"kalıcı olan tek şey değişim\".\n\n1. Varlığı sürekli bir akış olarak gören filozof **Herakleitos**'tur (\"Aynı ırmakta iki kez yıkanılmaz.\").\n2. Bu görüşün karşıtı, varlığın bir ve değişmez olduğunu, değişimin duyuların yanılsaması olduğunu savunan **Parmenides**'tir."
    },
    {
      q: "Aşağıdaki iki görüşün varlık sorununa yaklaşımını karşılaştırınız. (I) \"Var olmak algılanmaktır.\" (II) \"Hiçbir şey yoktur.\"",
      a: "- I. görüş **Berkeley**'e aittir: Varlık **vardır** ama zihin tarafından algılandığı sürece vardır (öznel idealizm).\n- II. görüş **Gorgias**'a aittir: Varlığın gerçekliği **reddedilir** (nihilizm).\n\nFark: Berkeley varlığı kabul eder ama zihne bağlar; Gorgias ise varlığı tümüyle reddeder."
    }
  ],
  quiz: [
    {
      q: "\"Evrendeki her şey, bölünemeyen ve gözle görülemeyen sayısız küçük parçacığın boşlukta birleşip ayrılmasıyla oluşur.\" Bu görüşü savunan filozof aşağıdakilerden hangisidir?",
      choices: ["Platon", "Parmenides", "Berkeley", "Pythagoras", "Demokritos"],
      answer: 4,
      why: "Bölünemeyen parçacıklar atomdur. Varlığı atomlar ve boşlukla açıklayan materyalist filozof Demokritos'tur."
    },
    {
      q: "Bir öğrenci, odasından çıktığında masasının hâlâ orada olup olmadığını merak ediyor. Arkadaşı ona şöyle diyor: \"Masa ancak sen ya da başka bir zihin onu algıladığı için vardır; hiçbir zihnin algılamadığı bir masadan söz etmek anlamsızdır.\" Arkadaşın görüşü aşağıdaki filozoflardan hangisininkine en yakındır?",
      choices: ["Gorgias", "Demokritos", "Berkeley", "Nicolai Hartmann", "Herakleitos"],
      answer: 2,
      why: "\"Var olmak algılanmaktır\" diyen Berkeley'e göre nesneler bir zihin tarafından algılandıkları sürece vardır. Hartmann varlığın bilinçten bağımsız olduğunu savunur; Gorgias ise varlığı tümden reddeder."
    },
    {
      q: "Aşağıdaki filozof–görüş eşleştirmelerinden hangisi yanlıştır?",
      choices: ["Thales – Her şeyin ana maddesi sudur.", "Pythagoras – Her şeyin ana maddesi ateştir.", "Anaksimenes – Her şeyin ana maddesi havadır.", "Empedokles – Varlık dört ögeden oluşur.", "Descartes – Varlık, düşünen ve yer kaplayan iki tözden oluşur."],
      answer: 1,
      why: "Pythagoras'a göre varlığın özü sayıdır. Arkheyi ateş olarak gören filozof Herakleitos'tur."
    },
    {
      q: "\"Bir saat, yapılmadan önce ustasının zihninde tasarlanmıştır; ne işe yarayacağı, yani özü baştan bellidir. İnsan için durum farklıdır: İnsan önce dünyaya gelir, kendisiyle karşılaşır, sonra yaptığı seçimlerle ne olacağını kendisi belirler.\" Bu parçada savunulan görüş aşağıdakilerden hangisidir?",
      choices: ["Materyalizm", "Nihilizm", "Düalizm", "Varoluşçuluk", "Fenomenoloji"],
      answer: 3,
      why: "Parça, insanın önce var olduğunu ve özünü sonradan seçimleriyle belirlediğini söylüyor. Bu, Sartre'ın \"Varoluş özden önce gelir.\" sözüyle özetlenen varoluşçuluktur."
    },
    {
      q: "Parmenides ile Platon'un varlık anlayışlarındaki ortak nokta aşağıdakilerden hangisidir?",
      choices: ["Gerçek varlığın değişmez olduğu ve akılla kavrandığı", "Varlığın özünün madde olduğu", "Her şeyin sürekli bir akış içinde olduğu", "Var olmanın algılanmaktan ibaret olduğu", "İnsanın önce var olup sonra özünü belirlediği"],
      answer: 0,
      why: "Parmenides varlığın değişmez olduğunu ve değişimin duyu yanılsaması olduğunu söyler. Platon da gerçek varlığı değişmeyen ve akılla bilinen idealar dünyasında görür. İkisi de duyulara güvenmez."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Varlık Felsefesi",
      subtitle: "Varlık var mı, varsa nedir?",
      say: "Merhaba! Bu derste felsefenin en eski sorusuna, varlık sorusuna bakacağız. Önce varlığın var olup olmadığını, sonra varlığın ne olduğunu tartışan görüşleri filozoflarıyla eşleştireceğiz; TYT'de en çok sorulan da bu eşleştirmelerdir."
    },
    {
      type: "bullets",
      title: "Varlık var mıdır?",
      items: ["Gorgias: hiçbir şey yoktur", "Realizm: varlık zihinden bağımsızdır", "Hartmann: varlık katmanlıdır", "Berkeley: var olmak algılanmaktır"],
      say: "Gorgias varlığı tümüyle reddeder; ona göre hiçbir şey yoktur, olsa da bilinemez, bilinse de aktarılamaz. Realistler varlığın zihinden bağımsız olduğunu savunur; Nicolai Hartmann bunu katmanlı bir yapı olarak açıklar. Berkeley ise varlığı kabul eder ama onu algılanmaya bağlar."
    },
    {
      type: "compare",
      title: "Madde mi, düşünce mi?",
      left: { label: "Materyalizm", items: ["Thales: su", "Anaksimenes: hava", "Demokritos: atom", "Marx"] },
      right: { label: "İdealizm", items: ["Platon: idealar", "Berkeley", "Hegel: mutlak tin"] },
      say: "Materyalistlere göre varlığın özü maddedir; Thales suyu, Anaksimenes havayı, Demokritos atomları ilk ilke sayar. İdealistlere göre ise varlığın özü düşünce ya da ruhtur. Platon gerçek varlığı idealar dünyasında, Hegel ise mutlak tinde görür."
    },
    {
      type: "compare",
      title: "Değişim tartışması",
      left: { label: "Herakleitos", items: ["Her şey akar", "Aynı ırmakta iki kez yıkanılmaz", "Logos ve ateş"] },
      right: { label: "Parmenides", items: ["Varlık vardır, yokluk yoktur", "Varlık bir ve değişmezdir", "Değişim yanılsamadır"] },
      say: "Herakleitos'a göre her şey akar; aynı ırmakta iki kez yıkanamayız. Parmenides ise tam tersini söyler: Varlık bir ve değişmezdir, değişim duyuların yanılsamasıdır. Bu iki filozof TYT'de çoğu zaman birbirinin karşıtı olarak sorulur."
    },
    {
      type: "bullets",
      title: "Başka önemli görüşler",
      items: ["Pythagoras: varlığın özü sayı", "Descartes: ruh ve madde, düalizm", "Farabi: sudur; İbn Sina: zorunlu varlık", "Husserl: şeylerin kendisine dönmek"],
      say: "Pythagoras varlığın özünü sayıda bulur, bu yüzden onu materyalistlerle karıştırma. Descartes düşünen ruh ile yer kaplayan maddeyi iki ayrı töz sayar. Farabi varlığın Tanrı'dan taşarak meydana geldiğini, İbn Sina ise zorunlu ve mümkün varlık ayrımını savunur."
    },
    {
      type: "example",
      title: "Paragraftan görüş bul",
      q: "\"İnsan önce var olur, sonra seçimleriyle ne olacağını belirler.\" Hangi görüş?",
      a: "Varoluş özden önce gelir → Sartre, varoluşçuluk",
      say: "Parçada insanın özünün önceden belirlenmediği, seçimlerle sonradan oluştuğu söyleniyor. Bu, Sartre'ın varoluş özden önce gelir sözüdür. Demek ki görüş varoluşçuluktur; bu tür sorularda öz ve seçim kelimelerine dikkat et."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Gorgias: nihilizm", "Berkeley: var olmak algılanmaktır", "Herakleitos oluş, Parmenides değişmezlik", "Sartre: varoluş özden önce gelir"],
      say: "Özetleyelim: Gorgias varlığı reddeder, Berkeley onu algıya bağlar. Herakleitos değişimi, Parmenides değişmezliği savunur; Platon gerçek varlığı idealarda görür. Sartre'a göre ise varoluş özden önce gelir; şimdi mini testte eşleştirmeleri dene!"
    }
  ]
});

TYT.unit({
  subject: "felsefe",
  id: "fel-u4",
  order: 103,
  title: "Bilgi Felsefesi",
  grade: 10,
  maarif: "Felsefe 10. sınıf, 4. ünite: Bilgi Felsefesi"
});

TYT.topic({
  unit: "fel-u4",
  id: "fel-bilgi-felsefesi",
  title: "Bilgi Felsefesi (Epistemoloji)",
  minutes: 55,
  level: 3,
  freq: 3,
  summary: "Bilginin tanımını, doğru bilginin mümkün olup olmadığını ve bilginin kaynağına ilişkin şüphecilik, rasyonalizm, empirizm, kritisizm, pozitivizm, pragmatizm, fenomenoloji ve sezgiciliği öğreneceksin.",
  goals: [
    "Bilgiyi süje ile obje arasındaki ilişki üzerinden açıklar.",
    "Doğru bilginin imkânına ilişkin şüpheci ve diğer görüşleri karşılaştırır.",
    "Bilginin kaynağına ilişkin görüşleri temsilcileri ve anahtar kavramlarıyla eşleştirir.",
    "Bir metinde savunulan epistemolojik görüşü gerekçeleriyle tespit eder."
  ],
  sections: [
    {
      h: "Bilgi ve temel kavramlar",
      body: "Bilgi, **bilen (süje, özne)** ile **bilinen (obje, nesne)** arasındaki ilişkiden doğan üründür. Bilgi felsefesi (epistemoloji) bilginin kaynağını, imkânını (doğru bilgi mümkün mü?), sınırlarını ve doğruluk ölçütünü sorgular.\n\n- **Doğruluk:** Düşüncenin nesnesine uygunluğu.\n- **A priori bilgi:** Deneyden önce gelen, yalnızca akılla bilinen bilgi (\"Her üçgenin üç kenarı vardır.\").\n- **A posteriori bilgi:** Deneyden sonra gelen, deneyimle edinilen bilgi (\"Bu çay soğumuş.\")."
    },
    {
      h: "Doğru bilgi mümkün müdür?",
      body: "**Şüphecilik (septisizm):** Kesin ve doğru bilginin mümkün olmadığını savunur.\n\n- **Pyrrhon:** Her görüşün karşıtı da aynı güçle savunulabilir; bu yüzden yargıda bulunmaktan kaçınmak gerekir. Yargıdan kaçınan insan ruh dinginliğine (ataraksia) ulaşır.\n- **Sofistler:** Protagoras'a göre \"İnsan her şeyin ölçüsüdür\"; bilgi kişiden kişiye değişir (görecelik). Gorgias'a göre ise bir şey var olsa bile bilinemez.\n- **Descartes'ın yöntemsel şüphesi** farklıdır: Şüphe bir amaç değil, kesin bilgiye ulaşmanın **aracıdır**. Descartes her şeyden şüphe edebilir ama şüphe ettiğinden şüphe edemez: **\"Düşünüyorum, o hâlde varım.\"**\n\nDoğru bilginin mümkün olduğunu savunan görüşler ise bilginin kaynağını farklı yerlerde arar."
    },
    {
      h: "Akıl mı, deney mi?",
      body: "**Rasyonalizm (akılcılık):** Doğru bilginin kaynağı **akıldır**; akılda doğuştan ilkeler vardır. Matematik ideal bilgi modelidir.\n\n- **Platon:** Bilgi, ruhun idealar dünyasında gördüklerini **hatırlamasıdır**. Duyular yalnızca sanı verir.\n- **Descartes:** Açık ve seçik olan bilgi doğrudur; Tanrı ve kendilik gibi **doğuştan idealar** vardır.\n- **Farabi, Spinoza, Leibniz ve Hegel** de akla öncelik verir.\n\n**Empirizm (deneycilik):** Bilginin kaynağı **deneydir**. Temel ilkesi: \"Önce duyularda bulunmayan hiçbir şey akılda bulunmaz.\"\n\n- **John Locke:** İnsan zihni doğuştan **boş bir levhadır (tabula rasa)**; deney bu levhayı doldurur.\n- **David Hume:** Bütün bilgiler izlenimlerden gelir. Neden sonuç bağı bile gözlenmez; art arda gelen olayların tekrarından doğan bir **alışkanlıktır**.\n- **Berkeley** de deneyci bir filozoftur."
    },
    {
      h: "Kant ve sonrası: kritisizm, pozitivizm, pragmatizm",
      body: "**Kritisizm (eleştiricilik):** **Kant**, rasyonalizm ile empirizmi uzlaştırır. Bilginin malzemesini deney, biçimini akıl verir: **\"Kavramsız görüler kör, görüsüz kavramlar boştur.\"** Zaman ve mekân, zihnin deneyden önce gelen (a priori) formlarıdır. Bu yüzden şeyleri yalnızca bize göründükleri gibi (**fenomen**) bilebiliriz; kendinde şeyi (**numen**) bilemeyiz. Bilginin sınırını çizen bu yaklaşım TYT'de sık sorulur.\n\n**Pozitivizm (olguculuk):** **Auguste Comte**'a göre tek güvenilir bilgi, gözlenebilir olgulara dayanan bilimsel bilgidir; metafizik boş bir uğraştır. Comte'un **üç hâl yasasına** göre insan düşüncesi teolojik, metafizik ve pozitif aşamalardan geçer.\n\n**Pragmatizm:** **Peirce, William James ve John Dewey**'e göre bir bilgi **işe yaradığı, pratik sonuç verdiği** ölçüde doğrudur. Dewey bilgiyi sorun çözmenin bir aracı olarak görür; bu yüzden onun görüşüne araççılık da denir."
    },
    {
      h: "Fenomenoloji ve sezgicilik",
      body: "**Fenomenoloji:** **Husserl**, bilincin her zaman bir şeye yöneldiğini söyler. Doğru bilgiye ulaşmak için ön yargılar ve hazır kuramlar **paranteze alınır**; böylece bilince görünen fenomenin **özü** kavranır.\n\n**Sezgicilik (entüisyonizm):** Doğru bilgiye **sezgiyle** ulaşılır.\n\n- **Bergson:** Akıl maddeyi ve ölçülebilir olanı kavrar ama yaşamı ve akıp giden süreyi kavrayamaz; yaşamın özü olan **hayat atılımı** ancak sezgiyle kavranır.\n- **Gazali:** Duyuların ve aklın verilerinden şüphe ettikten sonra kesin bilgiye, Tanrı'nın kalbe attığı bir nur olarak gördüğü **kalbî sezgi** ile ulaşır.\n\n> TYT'de nasıl sorulur? Paragrafta \"boş levha\" geçiyorsa Locke ve empirizm, \"fenomen ve numen\" geçiyorsa Kant, \"işe yarayan doğrudur\" geçiyorsa pragmatizm aklına gelmeli."
    }
  ],
  keyPoints: [
    "Bilgi, süje (bilen) ile obje (bilinen) arasındaki ilişkinin ürünüdür.",
    "Şüphecilik: Pyrrhon yargıdan kaçınmayı, Protagoras göreceliği savunur; Descartes'ın şüphesi ise yöntemseldir.",
    "Rasyonalizm: kaynak akıl; Platon (hatırlama), Descartes (doğuştan idealar), Spinoza, Leibniz.",
    "Empirizm: kaynak deney; Locke (boş levha), Hume (nedensellik alışkanlıktır), Berkeley.",
    "Kritisizm: Kant; bilgi akıl ile deneyin ortak ürünüdür; fenomen bilinir, numen bilinemez.",
    "Pozitivizm: Comte; olgulara dayanmayan bilgi reddedilir; üç hâl yasası.",
    "Pragmatizm: Peirce, James, Dewey; işe yarayan bilgi doğrudur.",
    "Fenomenoloji: Husserl, paranteze alma ve öz bilgisi; sezgicilik: Bergson ve Gazali."
  ],
  pitfalls: [
    "Descartes'ı şüpheci saymak: şüpheyi kesin bilgiye ulaşmak için araç olarak kullanır; aslında rasyonalisttir.",
    "Kant'ı empirist sanmak: deneyi kabul eder ama bilginin biçimini aklın verdiğini söyler; o bir uzlaştırıcıdır.",
    "Pozitivizmi pragmatizmle karıştırmak: pozitivizm olgulara, pragmatizm pratik faydaya bakar.",
    "Pyrrhon'un yargıdan kaçınması ile Husserl'in paranteze almasını aynı saymak: Husserl'in amacı fenomenin özünü kavramaktır."
  ],
  examples: [
    {
      q: "\"Doğduğumuzda zihnimiz, üzerine hiçbir şey yazılmamış bir sayfa gibidir. Renkleri görerek, sesleri işiterek, sıcağı ve soğuğu hissederek bu sayfayı doldururuz.\" Bu görüş hangi akıma ve filozofa aittir?",
      a: "Anahtar ifade: \"hiçbir şey yazılmamış sayfa\". Bu, Locke'un **boş levha (tabula rasa)** benzetmesidir.\n\nBilginin duyular yoluyla, yani deneyle edinildiği vurgulandığı için görüş **empirizmdir**. Rasyonalistlerin savunduğu doğuştan bilgiler bu görüşte reddedilir."
    },
    {
      q: "Kant'ın \"Kavramsız görüler kör, görüsüz kavramlar boştur.\" sözünü açıklayınız.",
      a: "**Görü**, duyular yoluyla gelen malzemedir (deney). **Kavram**, aklın bu malzemeyi düzenleyen formudur.\n\n- Akıl olmadan duyu verileri düzensiz bir yığın olarak kalır; yani kördür.\n- Deney olmadan kavramların içi boştur.\n\nDemek ki bilgi, akıl ile deneyin birlikte çalışmasından doğar. Bu, Kant'ın **kritisizminin** özüdür."
    }
  ],
  quiz: [
    {
      q: "\"Bir uyku uygulaması, kullanıcıların uyku düzenini gerçekten iyileştiriyorsa doğru bilgi veriyor demektir. Bir fikrin değeri, soyut kesinliğinde değil, hayatımızda yarattığı olumlu farkta yatar.\" Bu görüş aşağıdaki akımlardan hangisine aittir?",
      choices: ["Pragmatizm", "Rasyonalizm", "Fenomenoloji", "Şüphecilik", "Kritisizm"],
      answer: 0,
      why: "Bilginin doğruluğunu pratik sonucuna, yani işe yarayıp yaramamasına bağlamak pragmatizmin temel ilkesidir (Peirce, James, Dewey)."
    },
    {
      q: "Aşağıdakilerden hangisi Kant'ın bilgi anlayışıyla bağdaşmaz?",
      choices: ["Bilginin malzemesini deney, biçimini akıl verir.", "Zaman ve mekân zihnin a priori formlarıdır.", "Şeyleri yalnızca bize göründükleri gibi bilebiliriz.", "Rasyonalizm ile empirizm uzlaştırılmalıdır.", "Kendinde şey (numen) akılla kesin olarak bilinebilir."],
      answer: 4,
      why: "Kant'a göre bilgimiz fenomenlerle sınırlıdır; kendinde şey (numen) bilinemez. Diğer seçenekler kritisizmin temel düşünceleridir."
    },
    {
      q: "Aşağıdaki filozof–görüş eşleştirmelerinden hangisi yanlıştır?",
      choices: ["Locke – Zihin doğuştan boş bir levhadır.", "Comte – İnsan düşüncesi teolojik, metafizik ve pozitif aşamalardan geçer.", "Pyrrhon – Yargıda bulunmaktan kaçınmak ruh dinginliği sağlar.", "Bergson – Yaşamın özü, akıl ve deneyle tam olarak kavranır.", "Platon – Bilgi, ruhun idealar dünyasında gördüklerini hatırlamasıdır."],
      answer: 3,
      why: "Bergson'a göre akıl maddeyi kavrar ama yaşamı ve süreyi kavrayamaz; bunlar ancak sezgiyle kavranır. Diğer eşleştirmeler doğrudur."
    },
    {
      q: "Bir bilim insanı şöyle diyor: \"Her sabah güneşin doğduğunu görüyorum ve yarın da doğacağını düşünüyorum. Ama 'neden sonuç bağı' dediğim şeyi hiçbir zaman gözlemlemedim; yalnızca bir olayın ardından başka bir olayın geldiğini gördüm. Nedensellik inancım, tekrar eden gözlemlerden doğan bir alışkanlıktır.\" Bu düşünceler aşağıdaki filozoflardan hangisinin görüşlerine en yakındır?",
      choices: ["Descartes", "Husserl", "David Hume", "Hegel", "Platon"],
      answer: 2,
      why: "Nedenselliğin gözlenemediğini, yalnızca art arda gelen olayların tekrarından doğan bir alışkanlık olduğunu savunan empirist filozof David Hume'dur."
    },
    {
      q: "Bir ressam, bir elmayı çizmeden önce elma hakkında bildiği her şeyi (besin değerini, fiyatını, hangi ağaçta yetiştiğini) bir kenara bırakıyor. Önceki bilgilerini askıya alarak yalnızca elmanın kendi bilincine nasıl göründüğüne odaklanıyor ve onun özünü yakalamaya çalışıyor. Ressamın tutumu aşağıdaki akımlardan hangisinin yöntemine benzer?",
      choices: ["Empirizm", "Fenomenoloji", "Pozitivizm", "Pragmatizm", "Şüphecilik"],
      answer: 1,
      why: "Ön bilgileri ve yargıları askıya almak Husserl'in paranteze alma yöntemidir; amaç, bilince görünen fenomenin özünü kavramaktır. Şüphecilikte de yargıdan kaçınılır ama amaç öz bilgisine ulaşmak değildir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Bilgi Felsefesi",
      subtitle: "Neyi, nasıl ve ne kadar bilebiliriz?",
      say: "Merhaba! Bu derste bilginin kaynağını, doğru bilginin mümkün olup olmadığını ve bilgimizin sınırlarını tartışan görüşleri öğreneceğiz. TYT'de felsefe sorularının en çok geldiği alanlardan biri burası, o yüzden anahtar kavramlara dikkat et."
    },
    {
      type: "bullets",
      title: "Şüphecilik",
      items: ["Pyrrhon: yargıdan kaçın", "Protagoras: insan her şeyin ölçüsüdür", "Gorgias: var olsa da bilinemez", "Descartes: şüphe bir araçtır"],
      say: "Şüpheciler kesin bilginin mümkün olmadığını savunur. Pyrrhon yargıda bulunmaktan kaçınmayı önerir, Protagoras ise bilginin kişiden kişiye değiştiğini söyler. Descartes'ın şüphesi farklıdır; o şüpheyi kesin bilgiye ulaşmak için bir araç olarak kullanır ve düşünüyorum, o hâlde varım sonucuna varır."
    },
    {
      type: "compare",
      title: "Akıl mı, deney mi?",
      left: { label: "Rasyonalizm", items: ["Kaynak akıl", "Doğuştan ilkeler", "Platon, Descartes, Leibniz"] },
      right: { label: "Empirizm", items: ["Kaynak deney", "Zihin boş levha", "Locke, Hume, Berkeley"] },
      say: "Rasyonalistlere göre doğru bilginin kaynağı akıldır ve akılda doğuştan ilkeler vardır. Empiristlere göre ise zihin doğduğumuzda boş bir levhadır ve onu deney doldurur. Hume bir adım ileri gider ve nedenselliği bile alışkanlıkla açıklar."
    },
    {
      type: "formula",
      title: "Kant'ın uzlaştırması",
      formula: "Bilgi = Deney (malzeme) + Akıl (biçim)",
      note: "Fenomen bilinir, numen bilinemez",
      say: "Kant'a göre bilginin malzemesini deney, biçimini akıl verir. Kavramsız görüler kör, görüsüz kavramlar boştur. Bu yüzden şeyleri yalnızca bize göründükleri gibi biliriz; kendinde şey bilgimizin sınırının dışında kalır."
    },
    {
      type: "bullets",
      title: "Olgu ve fayda",
      items: ["Pozitivizm: Comte, yalnızca olgular", "Üç hâl: teolojik, metafizik, pozitif", "Pragmatizm: işe yarayan doğrudur", "Peirce, James, Dewey"],
      say: "Auguste Comte'a göre tek güvenilir bilgi, gözlenebilir olgulara dayanan bilimsel bilgidir ve metafizik reddedilir. Pragmatistler ise bir bilginin doğruluğunu pratik sonucuna bağlar. Onlara göre işe yarayan, sorun çözen bilgi doğrudur."
    },
    {
      type: "bullets",
      title: "Öz ve sezgi",
      items: ["Husserl: paranteze al, öze ulaş", "Bergson: yaşam sezgiyle kavranır", "Gazali: kalbî sezgi", "Akıl maddeyi, sezgi yaşamı kavrar"],
      say: "Husserl ön yargıları paranteze alarak bilince görünen şeyin özünü kavramayı önerir. Bergson'a göre akıl maddeyi ölçer ama yaşamın akışını ancak sezgi kavrar. Gazali de şüphe sürecinden sonra kesin bilgiye kalbe doğan bir sezgiyle ulaşır."
    },
    {
      type: "example",
      title: "Anahtar kavram avı",
      q: "\"Zihnimiz doğduğumuzda boş bir sayfadır.\" Hangi akım?",
      a: "Boş levha → Locke → empirizm",
      say: "Boş sayfa ya da boş levha benzetmesi John Locke'a aittir. Bilginin duyularla, yani deneyle geldiğini söylediği için bu görüş empirizmdir. Paragraflarda bu tür anahtar ifadeleri yakalamak işini çok kolaylaştırır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Şüphecilik: Pyrrhon, sofistler", "Rasyonalizm akıl, empirizm deney", "Kant: fenomen bilinir, numen bilinemez", "Pragmatizm fayda, pozitivizm olgu", "Husserl öz, Bergson ve Gazali sezgi"],
      say: "Özetleyelim: Şüpheciler kesin bilgiyi reddeder. Rasyonalistler akla, empiristler deneye dayanır; Kant ikisini uzlaştırır. Pozitivizm olgulara, pragmatizm faydaya, fenomenoloji öze, sezgicilik ise sezgiye yönelir. Şimdi mini testte anahtar kavramları yakalamayı dene!"
    }
  ]
});

TYT.unit({
  subject: "felsefe",
  id: "fel-u5",
  order: 104,
  title: "Ahlak Felsefesi",
  grade: 10,
  maarif: "Felsefe 10. sınıf, 5. ünite: Ahlak Felsefesi"
});

TYT.topic({
  unit: "fel-u5",
  id: "fel-ahlak-felsefesi",
  title: "Ahlak Felsefesi (Etik)",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "İyi ve kötünün ölçütünü, özgürlük ile sorumluluk ilişkisini, evrensel ahlak yasası tartışmasını ve hazcılık, mutluluk ahlakı, faydacılık, ödev ahlakı ile sezgiciliği öğreneceksin.",
  goals: [
    "Ahlak felsefesinin temel kavramlarını (iyi, kötü, erdem, vicdan, sorumluluk) açıklar.",
    "Özgürlük ile sorumluluk ilişkisine dair görüşleri karşılaştırır.",
    "Etik görüşleri temsilcileri ve iyinin ölçütüyle eşleştirir.",
    "Bir ahlaki ikilemi farklı etik yaklaşımlar açısından değerlendirir."
  ],
  sections: [
    {
      h: "Ahlak, etik ve temel kavramlar",
      body: "**Ahlak**, bir toplumda bireylerin uyduğu davranış kuralları ve değerler bütünüdür. **Etik (ahlak felsefesi)** ise bu kuralları sorgular: Bir eylemi iyi yapan nedir? Ahlak kuralları herkes için geçerli midir?\n\n- **İyi:** Ahlaki açıdan değerli olan, yapılması gereken. **Kötü:** İyinin karşıtı, kaçınılması gereken.\n- **Erdem:** İyiyi sürekli yapma eğilimi (dürüstlük, cesaret, adalet).\n- **Vicdan:** Kişinin kendi davranışlarını iyi ya da kötü olarak değerlendiren iç sesi.\n- **Ahlak yasası:** Ahlaki eylemlere yön veren, bağlayıcı ilke.\n- **Sorumluluk:** Kişinin özgürce yaptığı eylemin sonuçlarını üstlenmesi."
    },
    {
      h: "Özgürlük ve sorumluluk",
      body: "Ahlaki sorumluluk özgürlüğü gerektirir: Seçme imkânı olmayan biri eyleminden sorumlu tutulamaz. Bu yüzden \"İnsan özgür müdür?\" sorusu ahlakın temel problemlerindendir.\n\n- **Determinizm (belirlenimcilik):** İnsanın eylemleri doğa, toplum ya da Tanrı tarafından önceden belirlenmiştir; insan özgür değildir. Spinoza bu görüştedir.\n- **İndeterminizm (belirlenmezcilik):** İnsan istencinde özgürdür. **Sartre**'a göre insan \"özgürlüğe mahkûmdur\"; seçmemek bile bir seçimdir.\n- **Otodeterminizm (kendi kendini belirleme):** İnsan doğal ve toplumsal koşullar içinde yaşar ama bu koşullar içinde kendi eylemini kendisi belirler; özgürlük sınırlıdır ama gerçektir."
    },
    {
      h: "Evrensel ahlak yasası var mıdır?",
      body: "**Var diyenler:** Herkes için geçerli, akla ya da insan doğasına dayanan bir ahlak yasası vardır. **Kant** ve **Farabi** bu görüşün önemli temsilcileridir.\n\n**Yok diyenler:** Ahlak kişiden kişiye, toplumdan topluma değişir. **Sofistler** (Protagoras: \"İnsan her şeyin ölçüsüdür.\") ahlakı görece sayar; bu tutuma ahlaki görecelik denir.\n\nTürk düşünür **Nurettin Topçu** ise \"İsyan Ahlakı\" adlı eserinde, topluma körü körüne uymayı eleştirir; ahlakı, kişinin sorumluluk bilinciyle önce kendi nefsine, sonra kötülüğe başkaldırması olarak görür."
    },
    {
      h: "İyinin ölçütü: etik görüşler",
      body: "| Görüş | İyinin ölçütü | Temsilciler |\n| --- | --- | --- |\n| Hazcılık (hedonizm) | Haz veren iyidir | Aristippos, Epikuros |\n| Mutluluk ahlakı | Mutluluğa götüren iyidir | Aristoteles, Farabi |\n| Faydacılık | En çok kişiye en çok mutluluk | Bentham, John Stuart Mill |\n| Ödev ahlakı | Ödev bilinciyle yapılan iyidir | Kant |\n| Sezgicilik | İyi sezgiyle kavranır | Bergson, G. E. Moore |\n\n- **Aristippos** anlık ve bedensel hazzı öne çıkarır. **Epikuros** ise ölçülülüğü öğütler; amaç acıdan uzak, dingin bir ruhtur (ataraksia).\n- **Aristoteles**'e göre mutluluk, aklın erdemli etkinliğidir; erdem iki aşırılığın **ortasıdır** (cesaret, korkaklık ile atılganlık arasındadır). **Farabi**'ye göre en yüksek iyi olan mutluluğa erdemli bir toplumda ulaşılır.\n- **Mill** hazlar arasında nitelik farkı gözetir: \"Tatmin olmuş bir domuz olmaktansa tatmin olmamış bir insan olmak daha iyidir.\"\n- **Kant**'a göre eylemin değeri sonucunda değil, **iyi niyette** ve ödev bilincindedir: \"Öyle davran ki eyleminin ilkesi aynı zamanda evrensel bir yasa olabilsin.\" İnsan asla yalnızca bir araç olarak görülmemelidir.\n- **Bergson**, toplumsal baskıya dayanan **kapalı ahlak** ile sevgiye ve sezgiye dayanan, bütün insanlığı kucaklayan **açık ahlakı** ayırır. **Moore**'a göre \"iyi\" tanımlanamaz, ancak sezilir."
    },
    {
      h: "Bağlam: Bir ahlaki ikilem",
      body: "Bir yazılım şirketi, sürücüsüz bir otomobilin kaçınılmaz bir kaza anında nasıl karar vereceğini programlıyor. **Faydacı** bir yaklaşım, en az sayıda insanın zarar göreceği seçeneği iyi sayar. **Ödev ahlakı** ise sonuçları hesaplamak yerine, hiçbir insanın yalnızca araç olarak kullanılmaması gerektiğini vurgular. Aynı ikilem, hangi ölçütü seçtiğine göre farklı cevaplanır; TYT'de de görüşlerin **ölçütü** sorulur.\n\n> İpucu: \"Sonuç, fayda, en çok kişi\" faydacılığı; \"niyet, ödev, evrensel yasa\" Kant'ı; \"ölçülü, dingin haz\" Epikuros'u; \"orta yol, erdem\" Aristoteles'i çağrıştırır."
    }
  ],
  keyPoints: [
    "Ahlak uyulan kurallar bütünüdür; etik bu kuralları sorgulayan felsefe dalıdır.",
    "Sorumluluk özgürlüğü gerektirir; özgür olmayan sorumlu tutulamaz.",
    "Determinizm insanı özgür saymaz; indeterminizm özgür sayar (Sartre); otodeterminizm sınırlı özgürlüğü savunur.",
    "Evrensel ahlak yasası vardır: Kant, Farabi; ahlak görecedir: Sofistler.",
    "Hazcılık: Aristippos anlık, bedensel haz; Epikuros kalıcı, ölçülü haz ve ruh dinginliği.",
    "Mutluluk ahlakı: Aristoteles (erdem orta yoldur), Farabi (erdemli toplumda mutluluk).",
    "Faydacılık: Bentham ve Mill, en çok sayıda insana en büyük mutluluk.",
    "Ödev ahlakı: Kant; iyi niyet, evrensel yasa, insan asla yalnızca araç değildir.",
    "Sezgicilik: Bergson (açık ve kapalı ahlak), Moore (iyi tanımlanamaz, sezilir)."
  ],
  pitfalls: [
    "Epikuros'u sınırsız zevk peşinde koşan biri sanmak: o, ölçülü ve kalıcı hazzı, ruh dinginliğini savunur.",
    "Faydacılığı bencillikle karıştırmak: faydacılık bireyin değil, en çok sayıda insanın mutluluğunu gözetir.",
    "Kant'ta eylemin sonucuna bakmak: ödev ahlakında değer, sonuçta değil niyettedir.",
    "Aristoteles'i hazcı saymak: ona göre iyinin ölçütü haz değil, erdemli etkinlikle ulaşılan mutluluktur."
  ],
  examples: [
    {
      q: "Ayşe, kasadaki görevlinin para üstünü fazla verdiğini fark ediyor ve parayı geri veriyor. (I) Ayşe parayı \"Ya biri görürse, ayıp olur.\" diye geri vermişse, (II) \"Dürüstlük, herkesin her durumda uyması gereken bir ödevdir.\" diye geri vermişse Kant bu iki eylemi nasıl değerlendirir?",
      a: "Kant'a göre bir eylemin ahlaki değeri dıştan görünüşünde ya da sonucunda değil, **hangi niyetle** yapıldığındadır.\n\n- I. durumda eylem ödeve uygundur ama kınanma korkusuyla yapılmıştır; **ahlaki değeri yoktur**.\n- II. durumda eylem **ödev bilinciyle** yapılmıştır ve ilkesi evrenselleştirilebilir; **ahlaki değeri vardır**.\n\nİki durumda dışarıdan görünen davranış aynıdır; farkı niyet belirler."
    }
  ],
  quiz: [
    {
      q: "\"Bir eylemi iyi yapan, ondan etkilenen insanların toplam mutluluğunu artırmasıdır. Yasa koyucu da bir yasanın en çok sayıda insana en büyük mutluluğu sağlayıp sağlamadığına bakmalıdır.\" Bu görüşün temsilcisi aşağıdakilerden hangisidir?",
      choices: ["Kant", "Aristippos", "Bergson", "Jeremy Bentham", "Protagoras"],
      answer: 3,
      why: "En çok sayıda insana en büyük mutluluğu ölçüt alan görüş faydacılıktır; kurucusu Jeremy Bentham'dır."
    },
    {
      q: "Epikuros'un ahlak anlayışıyla ilgili aşağıdakilerden hangisi yanlıştır?",
      choices: ["İyinin ölçütü hazdır.", "Anlık bedensel zevkler en yüksek iyidir.", "Ölçülülük, acıdan korunmak için gereklidir.", "Amaç ruh dinginliğine (ataraksia) ulaşmaktır.", "Kalıcı ve ruhsal hazlar daha değerlidir."],
      answer: 1,
      why: "Anlık ve bedensel hazzı öne çıkaran Aristippos'tur. Epikuros da hazcıdır ama ölçülü, kalıcı ve ruhsal hazzı savunur."
    },
    {
      q: "Bir şehirde yapılacak baraj yüz bin kişinin içme suyu sorununu çözecek, ancak küçük bir köyün halkı istemediği hâlde yerinden edilecektir. Bir düşünür \"Yüz bin kişinin yararı birkaç yüz kişinin yararından büyüktür; baraj yapılmalıdır.\" derken bir diğeri \"Hiçbir insan, sonuç ne olursa olsun, başkalarının amacı için yalnızca bir araç olarak kullanılamaz; köylülerin rızası alınmadan bu yapılamaz.\" diyor. İkinci düşünürün görüşü hangi filozofun yaklaşımına uygundur?",
      choices: ["Bentham", "Epikuros", "Kant", "Protagoras", "Spinoza"],
      answer: 2,
      why: "İnsanın asla yalnızca araç olarak görülmemesi ve sonuçların değil ilkenin belirleyici olması Kant'ın ödev ahlakına aittir. Birinci düşünürün görüşü ise faydacılığa uygundur."
    },
    {
      q: "Aşağıdaki eşleştirmelerden hangisi doğrudur?",
      choices: ["Aristoteles – Erdem, iki aşırı uç arasındaki orta yoldur.", "Kant – Bir eylemin değeri sonuçlarının yararıyla ölçülür.", "Aristippos – En yüksek iyi, ölçülü ve kalıcı ruhsal hazdır.", "Sartre – İnsanın bütün eylemleri önceden belirlenmiştir.", "Bentham – İyi tanımlanamaz, yalnızca sezgiyle kavranır."],
      answer: 0,
      why: "Aristoteles erdemi orta yol olarak tanımlar. Kant sonuca değil niyete bakar; ölçülü ve kalıcı haz Epikuros'a aittir; Sartre insanın özgürlüğe mahkûm olduğunu söyler; iyinin tanımlanamayıp sezildiğini savunan Moore'dur."
    },
    {
      q: "\"Toplum içinde yaşayan insan, alışkanlıkların ve toplumsal baskının belirlediği kurallara uyar; bu ahlak dar bir gruba kapalıdır. Oysa bilgelerin ve büyük ahlak önderlerinin ahlakı sevgiye ve sezgiye dayanır, bütün insanlığı kucaklar.\" Bu görüşü savunan filozof aşağıdakilerden hangisidir?",
      choices: ["Jeremy Bentham", "Thomas Hobbes", "Epikuros", "Protagoras", "Henri Bergson"],
      answer: 4,
      why: "Toplumsal baskıya dayanan kapalı ahlak ile sevgi ve sezgiye dayanan açık ahlak ayrımı Henri Bergson'a aittir. Bergson ahlakta sezgici bir filozoftur."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Ahlak Felsefesi",
      subtitle: "İyiyi iyi yapan nedir?",
      say: "Merhaba! Bu derste iyinin ve kötünün ölçütünü, özgürlük ile sorumluluk ilişkisini ve evrensel bir ahlak yasası olup olmadığını tartışacağız. Ardından hazcılıktan ödev ahlakına kadar etik görüşleri filozoflarıyla eşleştireceğiz."
    },
    {
      type: "bullets",
      title: "Temel kavramlar",
      items: ["Ahlak: uyulan kurallar bütünü", "Etik: bu kuralları sorgulayan felsefe", "Erdem: iyiyi sürekli yapma eğilimi", "Sorumluluk özgürlüğü gerektirir"],
      say: "Ahlak, toplumda uyulan kurallar bütünüdür; etik ise bu kuralları sorgulayan felsefe dalıdır. Erdem iyiyi sürekli yapma eğilimi, vicdan ise kendimizi yargılayan iç sesimizdir. Unutma, seçme özgürlüğü olmayan birini eyleminden sorumlu tutamayız."
    },
    {
      type: "compare",
      title: "İnsan özgür mü?",
      left: { label: "Determinizm", items: ["Eylemler önceden belirlenmiştir", "İnsan özgür değildir", "Spinoza"] },
      right: { label: "İndeterminizm", items: ["İnsan istencinde özgürdür", "Sartre: özgürlüğe mahkûmuz"] },
      say: "Deterministlere göre insanın eylemleri önceden belirlenmiştir, bu yüzden insan özgür değildir. İndeterministler ise insanın özgür olduğunu savunur; Sartre insanın özgürlüğe mahkûm olduğunu söyler. Otodeterminizm de insanın koşullar içinde kendi eylemini kendisinin belirlediğini savunan ara bir görüştür."
    },
    {
      type: "bullets",
      title: "İyinin ölçütü",
      items: ["Hazcılık: Aristippos, Epikuros", "Mutluluk ahlakı: Aristoteles, Farabi", "Faydacılık: Bentham, Mill", "Ödev ahlakı: Kant", "Sezgicilik: Bergson, Moore"],
      say: "Hazcılar haz vereni, mutluluk ahlakını savunanlar mutluluğa götüreni iyi sayar. Faydacılar en çok kişiye en çok mutluluğu, Kant ise ödev bilinciyle yapılan eylemi ölçüt alır. Sezgicilere göre iyi, sezgiyle kavranır."
    },
    {
      type: "compare",
      title: "İki haz anlayışı",
      left: { label: "Aristippos", items: ["Anlık, bedensel haz", "Şimdinin zevki"] },
      right: { label: "Epikuros", items: ["Kalıcı, ruhsal haz", "Ölçülülük ve ruh dinginliği"] },
      say: "İki filozof da hazcıdır ama hazzı farklı anlar. Aristippos anlık ve bedensel hazzı öne çıkarır. Epikuros ise ölçülü yaşamayı, acıdan uzak durmayı ve ruh dinginliğini savunur; bu fark TYT'de sıkça sorulur."
    },
    {
      type: "formula",
      title: "Kant'ın ölçütü",
      formula: "Eyleminin ilkesi evrensel bir yasa olabilmeli",
      note: "İnsanı asla yalnızca araç olarak görme",
      say: "Kant'a göre bir eylemin değeri sonucunda değil, ödev bilinciyle yapılmasındadır. Öyle davranmalıyız ki eylemimizin ilkesi herkes için geçerli bir yasa olabilsin. Ayrıca insanı asla yalnızca bir araç olarak değil, her zaman bir amaç olarak görmeliyiz."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Sorumluluk özgürlüğü gerektirir", "Epikuros ölçülü haz, Aristoteles orta yol", "Faydacılık: en çok kişiye en çok mutluluk", "Kant: niyet ve ödev", "Bergson: açık ve kapalı ahlak"],
      say: "Özetleyelim: Sorumluluk özgürlüğü gerektirir. Epikuros ölçülü hazzı, Aristoteles orta yolu, faydacılar en çok kişinin mutluluğunu savunur. Kant için niyet ve ödev, Bergson için ise sevgiye dayanan açık ahlak belirleyicidir."
    }
  ]
});

TYT.unit({
  subject: "felsefe",
  id: "fel-u6",
  order: 105,
  title: "Estetik ve Sanat Felsefesi",
  grade: 10,
  maarif: "Felsefe 10. sınıf, 6. ünite: Estetik ve Sanat Felsefesi"
});

TYT.topic({
  unit: "fel-u6",
  id: "fel-sanat-felsefesi",
  title: "Estetik ve Sanat Felsefesi",
  minutes: 40,
  level: 2,
  freq: 2,
  summary: "Güzelin ne olduğunu, estetik yargının özelliklerini, bir eseri sanat eseri yapan nitelikleri ve sanatı taklit, yaratma, oyun ya da duyguların dışavurumu olarak gören görüşleri öğreneceksin.",
  goals: [
    "Estetik ile sanat felsefesinin konularını ayırt eder.",
    "Güzelin nesnel ya da öznel olduğuna ilişkin görüşleri karşılaştırır.",
    "Sanat eserinin özelliklerini örnekler üzerinden açıklar.",
    "Sanatın ne olduğuna ilişkin görüşleri temsilcileriyle eşleştirir."
  ],
  sections: [
    {
      h: "Estetik ve sanat felsefesi",
      body: "**Estetik**, Yunanca \"aisthesis\" (duyum, algı) sözcüğünden gelir. Felsefenin ayrı bir dalı olarak adını 18. yüzyılda **Baumgarten** koymuştur; ona göre estetik, duyusal bilginin bilimidir. Estetik hem **doğadaki** güzeli (bir gün batımı) hem de **sanattaki** güzeli (bir tablo) inceler. **Sanat felsefesi** ise yalnızca insan elinden çıkan sanat eserlerini ve sanat etkinliğini konu edinir.\n\nTemel sorular: Güzel nedir? Güzellik nesnede mi, seyircinin zihninde mi? Sanat eserini değerli kılan nedir? Sanatın amacı nedir?"
    },
    {
      h: "Güzel ve estetik yargı",
      body: "Güzelin nesnel mi öznel mi olduğu tartışılır:\n\n- **Nesnelci görüş:** Güzellik nesnenin kendisinde bulunan bir niteliktir. **Platon**'a göre güzel şeyler, idealar dünyasındaki **güzel ideasından** pay aldıkları için güzeldir. **Aristoteles** güzelliği düzen, oran ve uyumda görür.\n- **Öznelci görüş:** Güzellik, seyreden kişinin zihnindedir. **Hume**'a göre güzellik nesnelerin kendisinde bulunan bir nitelik değildir; onları seyreden zihinde vardır.\n\n**Kant** ara bir yol izler. Ona göre \"Bu çiçek güzel.\" türünden bir **estetik yargı** (beğeni yargısı):\n\n- **Çıkarsızdır:** Nesneye sahip olma ya da ondan yararlanma isteği taşımaz.\n- **Kavramsızdır** ama herkesin onaylamasını bekler, yani **evrensellik** iddiası taşır.\n- Güzel nesne **amaçsız bir amaçlılık** gösterir: Belirli bir işe yaramasa da düzen ve uyum içerir."
    },
    {
      h: "Sanat eserinin özellikleri",
      body: "Bir nesneyi sanat eseri yapan başlıca nitelikler şunlardır:\n\n- **İnsan ürünüdür:** Doğadaki bir manzara güzel olabilir ama sanat eseri değildir.\n- **Özgündür ve biriciktir:** Kopyası aslının yerini tutmaz.\n- **Estetik değer taşır** ve izleyicide estetik haz uyandırır.\n- Sanatçının **duygu, düşünce ve hayal gücünü** yansıtır.\n- **Evrenseldir:** Farklı kültür ve çağlardan insanlar onunla bağ kurabilir.\n- **Çok anlamlıdır:** Her izleyici esere kendi yorumunu katar.\n- Asıl amacı pratik bir **yarar sağlamak değildir**."
    },
    {
      h: "Sanat nedir? Dört temel görüş",
      body: "| Görüş | Ana düşünce | Temsilciler |\n| --- | --- | --- |\n| Sanat taklittir | Sanat, doğanın ya da gerçekliğin taklididir. | Platon, Aristoteles |\n| Sanat yaratmadır | Sanatçı dehasıyla yeni bir gerçeklik ortaya koyar. | Kant, Hegel |\n| Sanat oyundur | Sanat, çıkar gütmeyen özgür bir etkinliktir. | Schiller, Spencer, Konrad Lange |\n| Sanat duyguların dışavurumudur | Sanat, sanatçının iç dünyasını ifade etmesidir. | Croce, Collingwood |\n\n- **Platon** sanatı küçümser: Doğadaki nesneler zaten ideaların kopyasıdır; sanat ise kopyanın kopyası olduğu için gerçeklikten iki kat uzaktır.\n- **Aristoteles** taklide olumlu bakar: Sanatçı olanı değil, **olabilecek olanı** taklit eder. Trajedi, izleyicide acıma ve korku uyandırarak ruhu arındırır (**katharsis**).\n- **Kant**'a göre güzel sanat **dehanın** ürünüdür; deha kurallara uymaz, kural koyar. **Hegel**'e göre sanat, tinin duyusal biçimde kendini ortaya koymasıdır; bu yüzden sanattaki güzel doğadaki güzelden üstündür.\n- **Schiller:** \"İnsan ancak oyun oynadığında tam anlamıyla insandır.\" **Spencer** sanatı, yaşam için gerekmeyen fazla enerjinin oyun gibi harcanması olarak görür.\n- **Croce**'ye göre sanat sezgi ve ifadedir. **Tolstoy** ise sanatı, sanatçının yaşadığı duyguları başkalarına aktardığı bir iletişim aracı sayar.\n\n> TYT'de nasıl sorulur? Paragrafta \"kopya, yansıtma\" taklit görüşünü; \"deha, yeni bir dünya\" yaratmayı; \"çıkarsız etkinlik, fazla enerji\" oyunu; \"iç dünya, ifade\" dışavurumu çağrıştırır."
    }
  ],
  keyPoints: [
    "Estetiği ayrı bir felsefe dalı olarak adlandıran Baumgarten'dır; estetik doğadaki ve sanattaki güzeli inceler.",
    "Sanat felsefesi yalnızca insan ürünü olan sanat eserleriyle ilgilenir.",
    "Nesnelci görüş: Platon (güzel ideası), Aristoteles (düzen, oran, uyum); öznelci görüş: Hume.",
    "Kant: Estetik yargı çıkarsız ve kavramsızdır ama evrensel onay bekler; güzel, amaçsız amaçlılıktır.",
    "Sanat eseri insan ürünüdür; özgün, estetik değerli, evrensel ve çok anlamlıdır.",
    "Taklit: Platon (olumsuz, kopyanın kopyası), Aristoteles (olumlu, katharsis).",
    "Yaratma: Kant (deha), Hegel; oyun: Schiller, Spencer, Lange; dışavurum: Croce, Collingwood."
  ],
  pitfalls: [
    "Platon ile Aristoteles'in taklit görüşünü aynı saymak: Platon taklidi küçümser, Aristoteles olumlu bulur.",
    "Doğadaki güzelliği sanat eseri saymak: sanat eseri insan ürünüdür.",
    "Kant'ın estetik yargısını tamamen keyfî sanmak: öznel temellidir ama evrensel onay bekler.",
    "Oyun görüşünü sanatın ciddiyetsiz olduğu şeklinde anlamak: vurgu, sanatın çıkar gütmeyen özgür bir etkinlik olmasıdır."
  ],
  examples: [
    {
      q: "\"Ressam bir yatak çizdiğinde, marangozun yaptığı yatağın görüntüsünü çizer. Marangozun yatağı da akılla kavranan değişmez yatak ideasının bir kopyasıdır. Bu yüzden resim, gerçekliğin gölgesinin gölgesidir.\" Bu görüş kime aittir ve sanata bakışı nasıldır?",
      a: "Anahtar ifadeler: \"idea\", \"kopya\", \"gölgenin gölgesi\".\n\n1. Gerçek varlığı idealarda gören ve sanatı taklit olarak açıklayan filozof **Platon**'dur.\n2. Platon'a göre sanat, kopyanın kopyası olduğu için gerçeklikten iki kat uzaktır; bu yüzden sanata **olumsuz** bakar.\n\nAristoteles de sanatı taklit sayar ama ona olumlu bakar; bu fark seçeneklerde sık kullanılan bir tuzaktır."
    }
  ],
  quiz: [
    {
      q: "\"Bir sanat eserini seyrederken ondan herhangi bir yarar beklemeyiz, ona sahip olmak da istemeyiz; yalnızca biçimindeki uyumdan hoşlanırız. Yine de 'Bu güzel.' dediğimizde, herkesin bu yargıya katılması gerektiğini düşünürüz.\" Bu görüş aşağıdaki filozoflardan hangisine aittir?",
      choices: ["Platon", "Hume", "Kant", "Tolstoy", "Spencer"],
      answer: 2,
      why: "Estetik yargının çıkarsız olduğunu ama evrensel onay beklediğini söyleyen filozof Kant'tır. Hume güzelliği seyredenin zihnine bağlar; Platon ise güzelliği güzel ideasından pay almaya dayandırır."
    },
    {
      q: "Aşağıdakilerden hangisi bir sanat eserinin özelliklerinden biri değildir?",
      choices: ["İnsan elinden çıkmış olması", "Özgün ve biricik olması", "Estetik değer taşıması", "Farklı yorumlara açık olması", "Doğada kendiliğinden oluşmuş olması"],
      answer: 4,
      why: "Sanat eseri insan ürünüdür. Doğada kendiliğinden oluşan bir manzara güzel olabilir ama sanat eseri sayılmaz."
    },
    {
      q: "Bir tiyatro eleştirmeni şöyle yazıyor: \"Oyunun sonunda kahramanın başına gelenler salondaki herkesi derinden etkiledi. İzleyiciler acıma ve korkuyu yaşayarak bir tür ruhsal arınmayla salondan ayrıldı. Yazar, gerçekte yaşanmış olanı değil, yaşanması mümkün olanı sahneye taşımıştı.\" Eleştirmenin değerlendirmesi hangi filozofun sanat anlayışını yansıtır?",
      choices: ["Aristoteles", "Platon", "Croce", "Schiller", "Hegel"],
      answer: 0,
      why: "Sanatın olanı değil olabilecek olanı taklit ettiği ve trajedinin acıma ile korku yoluyla arınma (katharsis) sağladığı düşüncesi Aristoteles'e aittir."
    },
    {
      q: "Aşağıdaki filozof–sanat görüşü eşleştirmelerinden hangisi yanlıştır?",
      choices: ["Schiller – Sanat oyundur.", "Croce – Sanat, doğanın birebir kopyasıdır.", "Hegel – Sanat, tinin duyusal biçimde kendini ortaya koymasıdır.", "Spencer – Sanat, fazla enerjinin oyun gibi harcanmasıdır.", "Platon – Sanat, kopyanın kopyasıdır."],
      answer: 1,
      why: "Croce'ye göre sanat sezgi ve ifadedir, yani sanatçının iç dünyasının dışavurumudur. Sanatı taklit olarak gören filozoflar Platon ve Aristoteles'tir."
    },
    {
      q: "Bir müzisyen röportajında şunları söylüyor: \"Şarkı yazarken dinleyicinin ne hissedeceğini hesaplamam. O gün içimde ne birikmişse, kaybettiğim bir dostun acısı ya da bir sabahın sevinci, onu seslere dökerim. Şarkı, iç dünyamın dışarıya taşmasıdır.\" Müzisyenin sözleri sanatla ilgili hangi görüşe uygundur?",
      choices: ["Sanat taklittir.", "Sanat oyundur.", "Sanat, fazla enerjinin harcanmasıdır.", "Sanat, duyguların dışavurumudur.", "Sanat, doğadaki oranların kopyasıdır."],
      answer: 3,
      why: "Müzisyen eserini kendi duygularının ve iç dünyasının ifadesi olarak görüyor. Bu, Croce ve Collingwood'un savunduğu dışavurum görüşüdür."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Estetik ve Sanat Felsefesi",
      subtitle: "Güzel nedir, sanat nedir?",
      say: "Merhaba! Bu derste güzelin ne olduğunu, bir eseri sanat eseri yapan özellikleri ve sanatın ne olduğuna dair dört temel görüşü öğreneceğiz. TYT'de bu alan genellikle bir sanatçının ya da eleştirmenin sözleriyle, paragraf olarak sorulur."
    },
    {
      type: "compare",
      title: "Estetik ve sanat felsefesi",
      left: { label: "Estetik", items: ["Doğadaki ve sanattaki güzel", "Adını Baumgarten koydu"] },
      right: { label: "Sanat felsefesi", items: ["Yalnızca sanat eserleri", "Sanatın amacı ve değeri"] },
      say: "Estetik, duyusal algı anlamına gelen bir kelimeden türemiştir ve hem doğadaki hem sanattaki güzeli inceler. Sanat felsefesi ise yalnızca insan elinden çıkan eserlerle ve sanat etkinliğiyle ilgilenir. Estetiği ayrı bir felsefe dalı olarak adlandıran düşünür Baumgarten'dır."
    },
    {
      type: "bullets",
      title: "Güzel nerede?",
      items: ["Platon: güzel ideasından pay alan güzeldir", "Aristoteles: düzen, oran, uyum", "Hume: güzellik seyredenin zihnindedir", "Kant: çıkarsız ama evrensel yargı"],
      say: "Platon ve Aristoteles güzelliği nesnenin kendisinde görür. Hume'a göre ise güzellik seyreden zihindedir. Kant'a göre estetik yargı çıkarsızdır ve bir kavrama dayanmaz ama yine de herkesin onaylamasını bekler."
    },
    {
      type: "bullets",
      title: "Sanat eserinin özellikleri",
      items: ["İnsan ürünüdür", "Özgün ve biriciktir", "Estetik değer taşır", "Evrensel ve çok anlamlıdır"],
      say: "Bir gün batımı ne kadar güzel olursa olsun sanat eseri değildir, çünkü sanat eseri insan ürünüdür. Sanat eseri özgündür, estetik haz uyandırır ve farklı çağlardan insanlara seslenebilir. Ayrıca her izleyici esere kendi yorumunu katabilir."
    },
    {
      type: "compare",
      title: "Taklit görüşü",
      left: { label: "Platon", items: ["Sanat kopyanın kopyasıdır", "Gerçeklikten iki kat uzak", "Olumsuz bakış"] },
      right: { label: "Aristoteles", items: ["Olabilecek olanı taklit eder", "Katharsis: ruhsal arınma", "Olumlu bakış"] },
      say: "İki filozof da sanatı taklit olarak görür ama değerlendirmeleri farklıdır. Platon'a göre sanat kopyanın kopyasıdır ve insanı gerçeklikten uzaklaştırır. Aristoteles ise sanatın olabilecek olanı gösterdiğini ve trajedinin izleyicinin ruhunu arındırdığını söyler."
    },
    {
      type: "bullets",
      title: "Diğer üç görüş",
      items: ["Yaratma: Kant (deha), Hegel", "Oyun: Schiller, Spencer, Lange", "Dışavurum: Croce, Collingwood", "İletişim: Tolstoy"],
      say: "Sanatı yaratma olarak görenler sanatçının dehasını ve hayal gücünü öne çıkarır. Schiller ve Spencer sanatı çıkar gütmeyen bir oyun etkinliği sayar. Croce ve Collingwood'a göre sanat, sanatçının iç dünyasının dışavurumudur; Tolstoy ise duyguların başkalarına aktarılmasını vurgular."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Estetik: doğadaki ve sanattaki güzel", "Kant: çıkarsız ve evrensel beğeni", "Taklit: Platon olumsuz, Aristoteles olumlu", "Yaratma, oyun, dışavurum"],
      say: "Özetleyelim: Estetik güzeli, sanat felsefesi sanat eserini inceler. Kant'a göre estetik yargı çıkarsız ama evrenseldir. Sanat; taklit, yaratma, oyun ya da duyguların dışavurumu olarak açıklanır; şimdi mini testte paragraflardan görüşleri bulmayı dene!"
    }
  ]
});

TYT.unit({
  subject: "felsefe",
  id: "fel-u7",
  order: 106,
  title: "Siyaset Felsefesi",
  grade: 10,
  maarif: "Felsefe 10. sınıf, 7. ünite: Siyaset Felsefesi"
});

TYT.topic({
  unit: "fel-u7",
  id: "fel-siyaset-felsefesi",
  title: "Siyaset Felsefesi",
  minutes: 50,
  level: 2,
  freq: 3,
  summary: "Devlet, iktidar, meşruiyet, hak, adalet ve özgürlük kavramlarını; Platon, Farabi, More, Hobbes, Locke, Rousseau ve Marx'ın ideal düzen görüşlerini karşılaştırarak öğreneceksin.",
  goals: [
    "Siyaset felsefesinin temel kavramlarını açıklar.",
    "İktidarın kaynağı ve meşruiyeti konusundaki görüşleri karşılaştırır.",
    "İdeal devlet görüşlerini filozofları ve eserleriyle eşleştirir.",
    "Hak, adalet ve özgürlük arasındaki ilişkiyi güncel örneklerle yorumlar."
  ],
  sections: [
    {
      h: "Temel kavramlar",
      body: "Siyaset felsefesi, toplumun nasıl yönetilmesi gerektiğini ve yönetimin hangi gerekçeyle haklı olduğunu sorgular.\n\n- **Devlet:** Belirli bir toprak parçasında egemenlik gücüne sahip, örgütlenmiş siyasi yapı.\n- **İktidar:** Başkalarının davranışlarını yönlendirebilme ve gerektiğinde zorlayabilme gücü.\n- **Meşruiyet:** İktidarın yönetilenler tarafından haklı ve geçerli kabul edilmesi. Zorla elde tutulan bir iktidar güçlü olabilir ama meşru olmayabilir.\n- **Egemenlik:** Bir ülke üzerindeki en üstün ve bağımsız yönetme yetkisi.\n- **Hak:** Kişiye yasa ya da ahlak tarafından tanınan yetki. **Adalet:** Herkese hakkını vermek. **Özgürlük:** Başkalarının hakkına zarar vermeden kendi iradesiyle davranabilmek.\n\n**Max Weber** meşruiyetin üç kaynağını ayırır: **geleneksel** (soydan gelen otorite), **karizmatik** (liderin olağanüstü kişiliği) ve **yasal-akılcı** (hukuk kuralları ve seçim)."
    },
    {
      h: "İktidarın kaynağı: toplum sözleşmesi",
      body: "Toplum sözleşmesi kuramına göre devlet, insanların kendi aralarında yaptığı bir anlaşmayla kurulmuştur. Üç filozof aynı kavramdan farklı sonuçlara ulaşır:\n\n- **Hobbes** (Leviathan): Doğa durumunda insan bencildir; bu durum \"herkesin herkese karşı savaşı\"dır ve \"insan insanın kurdudur\". İnsanlar güvenlik için bütün haklarını **mutlak bir egemene** devreder. Hobbes mutlak monarşiyi savunur.\n- **Locke:** Doğa durumunda insanların **yaşam, özgürlük ve mülkiyet** gibi doğal hakları vardır. Devlet bu hakları korumak için kurulur; hakları çiğneyen yönetime karşı halkın **direnme hakkı** vardır. Locke liberalizmin ve sınırlı yönetimin öncüsüdür.\n- **Rousseau** (Toplum Sözleşmesi): \"İnsan özgür doğar, oysa her yerde zincire vurulmuştur.\" Doğa durumunda iyi ve özgür olan insanı özel mülkiyet bozmuştur. Egemenlik halktadır ve devredilemez; yasalar **genel iradenin** ifadesidir. Rousseau doğrudan demokrasiyi savunur."
    },
    {
      h: "İdeal devlet görüşleri",
      body: "| Filozof | Eser | İdeal düzen |\n| --- | --- | --- |\n| Platon | Devlet | Filozoflar yönetir; adalet, herkesin yeteneğine uygun işi yapmasıdır. |\n| Farabi | El-Medinetü'l-Fazıla (Erdemli Şehir) | Amaç mutluluktur; bilge ve erdemli bir yönetici toplumu yönetir. |\n| Thomas More | Ütopya | Özel mülkiyetin olmadığı, herkesin çalıştığı, dinî hoşgörünün bulunduğu bir ada. |\n| Hobbes | Leviathan | Güvenliği sağlayan mutlak egemen. |\n| Locke | Yönetim Üzerine İki İnceleme | Doğal hakları koruyan sınırlı yönetim. |\n| Rousseau | Toplum Sözleşmesi | Genel iradeye dayalı halk egemenliği. |\n| Marx | Kapital, Komünist Manifesto (Engels ile) | Özel mülkiyetin kalktığı sınıfsız toplum. |"
    },
    {
      h: "Platon, Farabi, More ve Marx'ta ayrıntılar",
      body: "- **Platon**'un devletinde üç sınıf vardır: yöneticiler (bilgelik), bekçiler ya da askerler (cesaret) ve üreticiler (ölçülülük). Yöneticiler ve bekçiler için özel mülkiyet ve aile yoktur.\n- **Farabi** toplumu bir insan bedenine benzetir; yönetici bedendeki kalp gibidir. Erdemli şehrin karşıtları olarak **cahil, fasık (yoldan çıkmış), değişmiş ve sapkın** şehirleri sayar.\n- **Thomas More**'un Ütopya'sı kendi döneminin İngiltere'sini eleştirmek için kurgulanmıştır; ütopya sözcüğü \"var olmayan yer\" demektir.\n- **Marx**'a göre tarih, sınıf mücadeleleri tarihidir. Devlet, egemen sınıfın diğer sınıfları baskı altında tutma aracıdır; özel mülkiyet kaldırılıp sınıfsız topluma ulaşıldığında devlet de ortadan kalkacaktır.\n- **Machiavelli** (Hükümdar) siyaseti ahlaktan ayırır; hükümdarın devleti korumak için gerektiğinde ahlak dışı yollara başvurabileceğini söyler. **Montesquieu** ise yasama, yürütme ve yargının birbirinden ayrılmasını savunur."
    },
    {
      h: "Hak, adalet ve özgürlük",
      body: "**Doğal haklar** (yaşam, özgürlük) insan olmaktan doğar ve devletten önce gelir; **pozitif haklar** ise yasalarla tanınır. **Aristoteles** adaleti ikiye ayırır: Toplumsal kazanç ve onurların liyakate göre paylaştırılması **dağıtıcı adalet**, uğranılan haksızlığın giderilmesi ise **düzeltici adalettir**. 20. yüzyılda **John Rawls**, kimsenin toplumdaki yerini bilmediği bir **bilgisizlik peçesi** ardında seçilecek kuralların adil olacağını savunur.\n\n> TYT'de nasıl sorulur? Bir parçada \"doğa durumu\" geçiyorsa toplum sözleşmesi filozoflarını ayırman gerekir: bencil insan ve mutlak egemen Hobbes; doğal haklar ve direnme hakkı Locke; genel irade Rousseau."
    }
  ],
  keyPoints: [
    "İktidar yönlendirme ve zorlama gücüdür; meşruiyet, iktidarın haklı ve geçerli kabul edilmesidir.",
    "Weber: geleneksel, karizmatik ve yasal-akılcı meşruiyet.",
    "Hobbes: insan insanın kurdudur; haklar mutlak egemene devredilir.",
    "Locke: yaşam, özgürlük ve mülkiyet hakları; sınırlı yönetim ve direnme hakkı.",
    "Rousseau: genel irade, devredilemez halk egemenliği, doğrudan demokrasi.",
    "Platon: filozoflar yönetir, üç sınıf; Farabi: erdemli şehir ve mutluluk.",
    "More: Ütopya'da özel mülkiyet yoktur; Marx: sınıfsız toplum ve devletin ortadan kalkması.",
    "Aristoteles: dağıtıcı ve düzeltici adalet; Rawls: bilgisizlik peçesi."
  ],
  pitfalls: [
    "Hobbes ile Locke'u karıştırmak: Hobbes mutlak yönetimi, Locke sınırlı yönetimi ve direnme hakkını savunur.",
    "Rousseau'nun doğa durumunu Hobbes'unki gibi kötü sanmak: Rousseau'ya göre doğal insan iyi ve özgürdür.",
    "Güçlü olan her iktidarı meşru saymak: meşruiyet zorla değil, kabul görmeyle ilgilidir.",
    "Marx'ın güçlü bir devleti nihai hedef saydığını düşünmek: ona göre sınıfsız toplumda devlet ortadan kalkacaktır."
  ],
  examples: [
    {
      q: "\"Devlet olmasaydı insanlar canlarını ve mallarını korumak için sürekli birbirleriyle çatışırdı. Bu yüzden insanlar bütün haklarını tek bir güce devretmeli ve bu güç sorgulanamamalıdır.\" Bu görüş hangi filozofa aittir? Locke'un görüşünden farkı nedir?",
      a: "1. Doğa durumunun bir çatışma (herkesin herkese karşı savaşı) olduğu ve hakların tamamen devredildiği vurgusu **Hobbes**'a aittir.\n2. Hobbes'un egemeni mutlaktır ve sorgulanamaz.\n3. **Locke**'ta ise devlet doğal hakları (yaşam, özgürlük, mülkiyet) korumakla yükümlüdür; yönetim sınırlıdır. Bu hakları çiğneyen yönetime karşı halkın direnme hakkı vardır."
    }
  ],
  quiz: [
    {
      q: "Aşağıdakilerden hangisi meşruiyet kavramını en iyi açıklar?",
      choices: ["İktidarın askerî gücünün büyüklüğü", "İktidarın yönetilenler tarafından haklı ve geçerli kabul edilmesi", "Devletin sınırlarının başka devletlerce tanınması", "Yöneticinin uzun süre görevde kalması", "Yasaların sayıca çok olması"],
      answer: 1,
      why: "Meşruiyet, iktidarın kaynağının ve kullanımının yönetilenler tarafından haklı görülmesidir. Güç ya da görevde kalma süresi tek başına meşruiyet sağlamaz."
    },
    {
      q: "\"İnsan özgür doğar, oysa her yerde zincire vurulmuştur. Gerçek egemenlik halktadır ve başkasına devredilemez; yasalar ancak genel iradenin ifadesi olduğunda meşrudur.\" Bu görüşler aşağıdaki filozoflardan hangisine aittir?",
      choices: ["Rousseau", "Hobbes", "Machiavelli", "Platon", "Marx"],
      answer: 0,
      why: "Özgür doğan insanın zincire vurulduğu sözü, devredilemez halk egemenliği ve genel irade kavramı Rousseau'ya aittir."
    },
    {
      q: "Bir öğrenci kulübü tüzüğünü hazırlıyor. Üyeler kulüpte hangi görevi (başkan, sayman ya da yeni üye) üstleneceklerini bilmeden kuralları oylayacak. Böylece herkes, en dezavantajlı konumda olsa bile kabul edebileceği kuralları seçecek. Bu yöntem hangi düşünürün adalet anlayışına uygundur?",
      choices: ["Thomas Hobbes", "Karl Marx", "Machiavelli", "John Rawls", "Thomas More"],
      answer: 3,
      why: "Kimsenin toplumdaki yerini bilmeden kural seçmesi, John Rawls'un bilgisizlik peçesi düşüncesidir. Rawls'a göre bu koşulda seçilen ilkeler adil olur."
    },
    {
      q: "Aşağıdaki filozof–eser–görüş eşleştirmelerinden hangisi yanlıştır?",
      choices: ["Platon – Devlet – Filozoflar yönetmelidir.", "Farabi – El-Medinetü'l-Fazıla – Erdemli şehrin amacı mutluluktur.", "Thomas More – Ütopya – Özel mülkiyet yoktur.", "Hobbes – Leviathan – Egemen mutlak güce sahip olmalıdır.", "Locke – Toplum Sözleşmesi – Yasalar genel iradenin ifadesidir."],
      answer: 4,
      why: "Toplum Sözleşmesi adlı eser ve genel irade kavramı Rousseau'ya aittir. Locke doğal hakları koruyan sınırlı yönetimi savunur."
    },
    {
      q: "Bir öğretmen sınıfa şu soruyu yöneltiyor: \"Bir ülkede ordunun desteğiyle yönetime gelen bir lider, halkın büyük bölümü kabul etmediği hâlde ülkeyi yıllarca yönetiyor. Bu liderin elinde ne var, ne eksik?\" Öğretmenin sorusuna verilecek en uygun cevap aşağıdakilerden hangisidir?",
      choices: ["Hem iktidarı hem meşruiyeti vardır.", "Ne iktidarı ne meşruiyeti vardır.", "İktidarı vardır ama meşruiyeti eksiktir.", "Meşruiyeti vardır ama iktidarı eksiktir.", "Egemenliği yoktur ama meşruiyeti vardır."],
      answer: 2,
      why: "Lider, davranışları yönlendirme ve zorlama gücüne, yani iktidara sahiptir. Ancak yönetilenler tarafından haklı kabul edilmediği için meşruiyeti eksiktir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Siyaset Felsefesi",
      subtitle: "Kim yönetmeli, neden itaat ederiz?",
      say: "Merhaba! Bu derste devlet, iktidar ve meşruiyet kavramlarını, toplum sözleşmesi kuramını ve Platon'dan Marx'a ideal düzen görüşlerini öğreneceğiz. TYT'de en çok filozofların birbirine karıştırılması üzerinden soru gelir; o yüzden karşılaştırmalı çalışacağız."
    },
    {
      type: "bullets",
      title: "Temel kavramlar",
      items: ["İktidar: yönlendirme ve zorlama gücü", "Meşruiyet: haklı kabul edilme", "Egemenlik: en üstün yönetme yetkisi", "Weber: geleneksel, karizmatik, yasal"],
      say: "İktidar, başkalarının davranışlarını yönlendirme gücüdür. Meşruiyet ise bu gücün yönetilenler tarafından haklı kabul edilmesidir; zorla elde tutulan bir iktidar güçlü ama meşruiyetten yoksun olabilir. Max Weber meşruiyetin geleneğe, liderin kişiliğine ya da hukuk kurallarına dayanabileceğini söyler."
    },
    {
      type: "compare",
      title: "Hobbes ve Locke",
      left: { label: "Hobbes", items: ["İnsan insanın kurdudur", "Bütün haklar devredilir", "Mutlak egemen"] },
      right: { label: "Locke", items: ["Yaşam, özgürlük, mülkiyet", "Devlet hakları korur", "Direnme hakkı"] },
      say: "Hobbes'a göre doğa durumu herkesin herkese karşı savaşıdır; insanlar güvenlik için bütün haklarını mutlak bir egemene devreder. Locke'a göre ise insanların doğal hakları vardır ve devlet bu hakları korumak için kurulur. Haklarını çiğneyen yönetime karşı halkın direnme hakkı vardır."
    },
    {
      type: "bullets",
      title: "Rousseau",
      items: ["İnsan özgür doğar, her yerde zincirdedir", "Özel mülkiyet eşitsizliği doğurdu", "Egemenlik halktadır, devredilemez", "Genel irade ve doğrudan demokrasi"],
      say: "Rousseau'ya göre doğa durumundaki insan iyi ve özgürdür; onu bozan özel mülkiyettir. Egemenlik halka aittir ve başkasına devredilemez. Yasalar ancak genel iradenin ifadesi olduğunda meşrudur."
    },
    {
      type: "timeline",
      title: "İdeal düzen arayışı",
      items: [
        { t: "İlk Çağ", d: "Platon, Devlet: filozoflar yönetir" },
        { t: "10. yüzyıl", d: "Farabi, Erdemli Şehir: amaç mutluluk" },
        { t: "1516", d: "Thomas More, Ütopya: özel mülkiyet yok" },
        { t: "19. yüzyıl", d: "Marx: sınıfsız toplum" }
      ],
      say: "Platon devleti filozofların yönetmesi gerektiğini savunur. Farabi erdemli şehirde amacın mutluluk olduğunu ve yöneticinin bilge olması gerektiğini söyler. Thomas More özel mülkiyetin olmadığı bir ada hayal eder; Marx ise sınıfların ve sonunda devletin ortadan kalktığı bir toplumu hedefler."
    },
    {
      type: "example",
      title: "Meşruiyet sorusu",
      q: "Ordunun desteğiyle yönetime gelen lider, halk kabul etmediği hâlde yönetiyor. Neyi var, neyi eksik?",
      a: "İktidarı var, meşruiyeti eksik",
      say: "Liderin davranışları yönlendirme ve zorlama gücü olduğu için iktidarı vardır. Ama yönetilenler onu haklı kabul etmiyorsa meşruiyeti eksiktir. Unutma, güçlü olmak ile haklı kabul edilmek aynı şey değildir; güç ile meşruiyeti birbirine karıştırma."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["İktidar güç, meşruiyet kabul", "Hobbes mutlak egemen, Locke doğal haklar", "Rousseau: genel irade", "Platon filozoflar, Farabi erdemli şehir", "More ütopya, Marx sınıfsız toplum"],
      say: "Özetleyelim: İktidar güçtür, meşruiyet ise bu gücün haklı kabul edilmesidir. Hobbes mutlak egemeni, Locke doğal hakları, Rousseau genel iradeyi savunur. Platon, Farabi, More ve Marx ise ideal bir toplum düzeni tasarlar."
    }
  ]
});

TYT.unit({
  subject: "felsefe",
  id: "fel-u8",
  order: 107,
  title: "Din Felsefesi",
  grade: 10,
  maarif: "Felsefe 10. sınıf, 8. ünite: Din Felsefesi"
});

TYT.topic({
  unit: "fel-u8",
  id: "fel-din-felsefesi",
  title: "Din Felsefesi",
  minutes: 40,
  level: 2,
  freq: 2,
  summary: "Din felsefesinin konusunu, Tanrı'nın varlığına ilişkin ontolojik, kozmolojik, teleolojik ve ahlak kanıtlarını; teizm, deizm, panteizm, ateizm ve agnostisizmi öğreneceksin.",
  goals: [
    "Din felsefesini teolojiden (ilahiyattan) ayırt eder.",
    "Tanrı'nın varlığına ilişkin kanıtları dayandıkları akıl yürütmeyle açıklar.",
    "Tanrı–evren ilişkisine dair görüşleri temsilcileriyle karşılaştırır.",
    "Bir metinde savunulan din felsefesi görüşünü tespit eder."
  ],
  sections: [
    {
      h: "Din felsefesi neyi inceler?",
      body: "Din felsefesi, dinin temel iddialarını **akıl yoluyla, felsefi yöntemle** inceler. Belirli bir dinin savunuculuğunu yapmaz; inananın da inanmayanın da argümanlarını tartışır. **Teoloji (ilahiyat)** ise belirli bir dinin inançlarını o dinin kaynaklarına dayanarak açıklar ve temellendirir.\n\nTemel sorular:\n\n- Tanrı var mıdır? Varsa nitelikleri nelerdir?\n- Tanrı ile evren arasındaki ilişki nasıldır?\n- Evrende kötülük varsa, her şeye gücü yeten ve iyi bir Tanrı ile bu nasıl bağdaşır? (**kötülük problemi**)\n- Ruh ölümsüz müdür? Akıl ile vahiy çatışır mı?"
    },
    {
      h: "Tanrı'nın varlığına ilişkin kanıtlar",
      body: "| Kanıt | Dayanak | Temsilciler |\n| --- | --- | --- |\n| Ontolojik | Tanrı kavramının kendisi | Anselmus, Descartes |\n| Kozmolojik | Evrenin bir ilk nedeni olmalı | Aristoteles, Farabi, İbn Sina, Thomas Aquinas |\n| Teleolojik (düzen) | Evrendeki düzen ve amaçlılık | Thomas Aquinas, İbn Rüşd, William Paley |\n| Ahlak | Ahlak yasası ve en yüksek iyi | Kant |\n\n- **Ontolojik kanıt:** Anselmus'a göre Tanrı \"kendisinden daha büyüğü düşünülemeyen varlıktır\". Böyle bir varlık yalnızca zihinde olsaydı, ondan daha büyüğü (hem zihinde hem gerçekte olanı) düşünülebilirdi; o hâlde Tanrı gerçekte de vardır. Deneye değil, **yalnızca akla** dayanır.\n- **Kozmolojik kanıt:** Her şeyin bir nedeni vardır ve nedenler zinciri sonsuza dek gidemez; o hâlde bir **ilk neden** vardır. Aristoteles bunu \"hareket etmeyen ilk hareket ettirici\" olarak açıklar. İbn Sina'ya göre varlığı başkasına bağlı **mümkün varlıklar**, varlığı kendinden olan bir **zorunlu varlığa** dayanmalıdır.\n- **Teleolojik kanıt:** Bir saati gören, onun bir saatçi tarafından yapıldığını anlar (Paley). Evrendeki düzen de akıllı bir düzenleyiciyi gösterir.\n- **Ahlak kanıtı:** Kant'a göre Tanrı'nın varlığı kuramsal akılla kanıtlanamaz. Ancak ahlak yasasının anlam kazanması ve erdem ile mutluluğun birleşmesi için Tanrı'nın varlığı **pratik aklın bir koyutu** olarak kabul edilmelidir."
    },
    {
      h: "Tanrı–evren ilişkisi: temel görüşler",
      body: "- **Teizm:** Tanrı vardır ve tektir; evreni yaratmış ve yönetmeye devam eder. Peygamber gönderir; vahiy ve mucize vardır. İslam, Hristiyanlık ve Yahudilik teisttir; Farabi, İbn Sina, Gazali, Anselmus, Aquinas ve Descartes bu görüştedir.\n- **Deizm:** Tanrı evreni yaratmıştır ama yarattıktan sonra evrene **müdahale etmez**; evren kendi yasalarıyla işler. Vahiy, peygamberlik ve mucize kabul edilmez; din akla dayanmalıdır. Voltaire ve Rousseau deisttir.\n- **Panteizm:** Tanrı ile evren **aynıdır**; Tanrı evrenin dışında değil, her şeyin içindedir. **Spinoza**'nın \"Tanrı ya da Doğa\" ifadesi bunu özetler. Giordano Bruno da panteisttir.\n- **Ateizm:** Tanrı yoktur. Feuerbach'a göre Tanrı, insanın kendi özelliklerini dışarıya yansıtmasıdır; Nietzsche \"Tanrı öldü.\" der. Sartre da ateist bir varoluşçudur.\n- **Agnostisizm (bilinemezcilik):** Tanrı'nın var olup olmadığı **bilinemez**; insan aklı bu konuda kesin bir yargıya varamaz. Terimi Thomas Huxley ortaya koymuştur. Protagoras'ın \"Tanrılar hakkında, var olup olmadıklarını bilemem.\" sözü de bu tutuma örnektir."
    },
    {
      h: "Bağlam ve TYT ipuçları",
      body: "Bir bilim kurgu dizisinde evreni yaratan bir zekânın, kurduğu sisteme hiçbir zaman karışmadığı, onu kurulmuş bir saat gibi kendi hâline bıraktığı anlatılıyor. Bu kurgu **deizme** uygundur. Aynı dizide \"Evrenin kendisi kutsaldır, Tanrı her şeydedir.\" diyen bir karakter **panteizmi**, \"Bu sorunun cevabını hiçbir zaman bilemeyiz.\" diyen bir karakter ise **agnostisizmi** temsil eder.\n\n> İpucu: Teizm ile deizmi ayırmanın anahtarı \"müdahale\"dir. Deizm ile panteizmi ayırmanın anahtarı ise Tanrı'nın evrenden ayrı olup olmadığıdır. Ateizm \"yoktur\", agnostisizm \"bilinemez\" der; bu ikisi sıkça karıştırılır."
    }
  ],
  keyPoints: [
    "Din felsefesi dinî iddiaları akıl yoluyla, tarafsız biçimde inceler; teoloji belirli bir dinin içinden konuşur.",
    "Ontolojik kanıt Tanrı kavramından hareket eder (Anselmus, Descartes).",
    "Kozmolojik kanıt ilk nedene dayanır: ilk hareket ettirici (Aristoteles), zorunlu varlık (İbn Sina), Aquinas.",
    "Teleolojik kanıt evrendeki düzen ve amaçlılığa dayanır (Aquinas, İbn Rüşd, Paley'in saat benzetmesi).",
    "Ahlak kanıtı: Kant'a göre Tanrı, pratik aklın bir koyutudur.",
    "Teizm: Tanrı yaratır ve müdahale eder; deizm: yaratır ama müdahale etmez (Voltaire, Rousseau).",
    "Panteizm: Tanrı ile evren birdir (Spinoza, Bruno).",
    "Ateizm: Tanrı yoktur (Feuerbach, Nietzsche); agnostisizm: bilinemez (Huxley, Protagoras)."
  ],
  pitfalls: [
    "Deizmi ateizm sanmak: deist Tanrı'nın varlığını kabul eder; yalnızca vahyi ve müdahaleyi reddeder.",
    "Agnostisizmi ateizmle karıştırmak: agnostik \"yoktur\" demez, \"bilinemez\" der.",
    "Kant'ı Tanrı'nın varlığını kuramsal akılla kanıtlayan biri sanmak: ona göre Tanrı ahlakın gerektirdiği bir koyuttur.",
    "Teleolojik kanıtı kozmolojik kanıtla karıştırmak: biri düzene ve amaca, diğeri ilk nedene dayanır."
  ],
  examples: [
    {
      q: "\"Ormanda bir saat bulan biri, onun çarklarının bir amaca göre uyumla yerleştirildiğini görür ve bu saatin bir saatçi tarafından yapıldığı sonucuna varır. Evrendeki gezegenlerin düzeni ve canlıların yapısı bir saatten çok daha karmaşıktır.\" Bu düşünce Tanrı'nın varlığına ilişkin hangi kanıta örnektir?",
      a: "1. Düşünce evrendeki **düzen, uyum ve amaçlılıktan** yola çıkıyor.\n2. Bu düzenin akıllı bir düzenleyiciyi gerektirdiği sonucuna varıyor.\n\nDüzen ve amaçtan hareket eden kanıt **teleolojik kanıttır**. Saat ile saatçi benzetmesi William Paley'e aittir. Akıl yürütme biçimi bakımından da bir **analojidir**: Saatin bir yapıcısı olduğu gibi evrenin de bir yapıcısı olmalıdır."
    }
  ],
  quiz: [
    {
      q: "\"Tanrı evreni yaratmış ve ona kusursuz yasalar koymuştur. Ancak yaratılıştan sonra evrenin işleyişine karışmaz; peygamber göndermez, mucize yaratmaz. İnsan, doğru dini aklıyla bulabilir.\" Bu görüş aşağıdakilerden hangisidir?",
      choices: ["Teizm", "Panteizm", "Ateizm", "Agnostisizm", "Deizm"],
      answer: 4,
      why: "Tanrı'nın varlığını ve yaratıcılığını kabul edip evrene müdahalesini, vahyi ve mucizeyi reddeden görüş deizmdir."
    },
    {
      q: "Aşağıdakilerden hangisi kozmolojik kanıtın temel düşüncesidir?",
      choices: ["Kendisinden daha büyüğü düşünülemeyen varlık gerçekte de vardır.", "Ahlak yasası Tanrı'nın varlığını gerektirir.", "Evrendeki düzen akıllı bir düzenleyiciyi gösterir.", "Nedenler zinciri sonsuza gidemeyeceğine göre bir ilk neden vardır.", "Tanrı'nın var olup olmadığı akılla bilinemez."],
      answer: 3,
      why: "Kozmolojik kanıt, evrendeki neden sonuç zincirinden yola çıkarak bir ilk nedene ulaşır. Daha büyüğü düşünülemeyen varlık ontolojik kanıtın, ahlak yasası ahlak kanıtının, evrendeki düzen teleolojik kanıtın düşüncesidir; bilinemezlik ise agnostik bir tutumdur."
    },
    {
      q: "Bir öğrenci felsefe dersinde şöyle diyor: \"Tanrı'nın var olduğunu kanıtlamaya çalışan argümanlar da var olmadığını kanıtlamaya çalışan argümanlar da bana yetersiz görünüyor. İnsan aklının bu soruya kesin bir cevap vermesi mümkün değil; bu yüzden ne 'vardır' ne de 'yoktur' diyebilirim.\" Öğrencinin tutumu aşağıdakilerden hangisine uygundur?",
      choices: ["Ateizm", "Agnostisizm", "Deizm", "Panteizm", "Teizm"],
      answer: 1,
      why: "Öğrenci Tanrı'nın varlığı konusunda kesin bilginin mümkün olmadığını söylüyor ve yargıdan kaçınıyor. Bu, bilinemezcilik yani agnostisizmdir. Ateizm ise Tanrı'nın olmadığını savunur."
    },
    {
      q: "Aşağıdaki filozof–görüş eşleştirmelerinden hangisi yanlıştır?",
      choices: ["Spinoza – Tanrı ile doğa aynıdır.", "Anselmus – Tanrı, kendisinden daha büyüğü düşünülemeyen varlıktır.", "Voltaire – Tanrı evrene sürekli müdahale eder ve vahiy gönderir.", "Feuerbach – Tanrı, insanın kendi özünü dışarıya yansıtmasıdır.", "İbn Sina – Mümkün varlıklar, zorunlu bir varlığa dayanır."],
      answer: 2,
      why: "Voltaire deisttir; Tanrı'nın evreni yarattığını ama ona müdahale etmediğini savunur. Evrene sürekli müdahale ve vahiy teizmin görüşüdür."
    },
    {
      q: "Bir şair dizelerinde şöyle diyor: \"Dağda, denizde, yaprakta, damlada; baktığım her yerde O'nu görüyorum. O, evrenin dışında bir yaratıcı değil, evrenin ta kendisidir.\" Bu dizelerde dile getirilen düşünce aşağıdaki görüşlerden hangisine yakındır?",
      choices: ["Panteizm", "Deizm", "Agnostisizm", "Ateizm", "Teizm"],
      answer: 0,
      why: "Tanrı'yı evrenin dışında değil, evrenle özdeş gören görüş panteizmdir (Spinoza: Tanrı ya da Doğa). Teizm ise Tanrı'yı evreni yaratan ama ondan ayrı ve aşkın bir varlık olarak görür."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Din Felsefesi",
      subtitle: "Tanrı, evren ve akıl",
      say: "Merhaba! Bu derste din felsefesinin neyi incelediğini, Tanrı'nın varlığı için öne sürülen dört kanıtı ve Tanrı ile evren arasındaki ilişkiye dair beş temel görüşü öğreneceğiz. TYT'de en çok bu görüşlerin birbirinden ayrılması sorulur."
    },
    {
      type: "compare",
      title: "Din felsefesi ve teoloji",
      left: { label: "Din felsefesi", items: ["Akıl ve felsefi yöntem", "Belirli bir dine bağlı değil", "Farklı argümanları tartışır"] },
      right: { label: "Teoloji", items: ["Belirli bir dinin içinden", "Kutsal kaynaklara dayanır", "İnancı açıklar ve savunur"] },
      say: "Din felsefesi dinin iddialarını akıl yoluyla, tarafsız biçimde inceler. Teoloji, yani ilahiyat ise belirli bir dinin inançlarını o dinin kaynaklarına dayanarak açıklar ve savunur. Kötülük problemi ve ruhun ölümsüzlüğü de din felsefesinin konuları arasındadır."
    },
    {
      type: "bullets",
      title: "Dört kanıt",
      items: ["Ontolojik: Tanrı kavramının kendisi", "Kozmolojik: ilk neden", "Teleolojik: evrendeki düzen", "Ahlak: Kant'ın koyutu"],
      say: "Ontolojik kanıt, Anselmus'un kendisinden daha büyüğü düşünülemeyen varlık kavramından yola çıkar. Kozmolojik kanıt, nedenler zincirinin bir ilk nedende son bulması gerektiğini söyler. Teleolojik kanıt evrendeki düzenden bir düzenleyiciye ulaşır; Kant ise Tanrı'yı ahlakın gerektirdiği bir koyut olarak kabul eder."
    },
    {
      type: "compare",
      title: "Teizm ve deizm",
      left: { label: "Teizm", items: ["Tanrı yaratır ve yönetir", "Vahiy, peygamber, mucize", "Farabi, İbn Sina, Gazali"] },
      right: { label: "Deizm", items: ["Tanrı yaratır ama karışmaz", "Vahiy ve mucize yok", "Voltaire, Rousseau"] },
      say: "Teizme göre Tanrı evreni yaratmış ve yönetmeye devam eder; peygamber ve vahiy gönderir. Deizm de Tanrı'nın yarattığını kabul eder ama yaratılıştan sonra evrene karışmadığını söyler. Aradaki farkın anahtar kelimesi müdahaledir."
    },
    {
      type: "bullets",
      title: "Diğer üç görüş",
      items: ["Panteizm: Tanrı ile evren birdir", "Spinoza: Tanrı ya da Doğa", "Ateizm: Tanrı yoktur", "Agnostisizm: bilinemez"],
      say: "Panteizme göre Tanrı ile evren aynıdır; Spinoza bunu Tanrı ya da Doğa diye ifade eder. Ateizm Tanrı'nın olmadığını savunur; Feuerbach ve Nietzsche bu görüştedir. Agnostisizm ise Tanrı'nın var olup olmadığının bilinemeyeceğini söyler."
    },
    {
      type: "example",
      title: "Şairin dizeleri",
      q: "\"O, evrenin dışında bir yaratıcı değil, evrenin ta kendisidir.\" Hangi görüş?",
      a: "Tanrı ile evren özdeş → panteizm",
      say: "Dizelerde Tanrı'nın evrenden ayrı olmadığı, evrenin kendisi olduğu söyleniyor. Tanrı ile evreni özdeş gören görüş panteizmdir. Teizmde ise Tanrı evreni yaratır ama ondan ayrıdır."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Ontolojik, kozmolojik, teleolojik, ahlak", "Teizm müdahale eder, deizm etmez", "Panteizm: Tanrı ile evren bir", "Ateizm yoktur, agnostisizm bilinemez der"],
      say: "Özetleyelim: Tanrı'nın varlığı için kavramdan, ilk nedenden, düzenden ve ahlaktan yola çıkan dört kanıt vardır. Teizm Tanrı'nın evrene müdahalesini kabul eder, deizm etmez, panteizm ise Tanrı ile evreni bir sayar. Ateizm yoktur, agnostisizm bilinemez der."
    }
  ]
});

TYT.unit({
  subject: "felsefe",
  id: "fel-u9",
  order: 108,
  title: "Bilim Felsefesi",
  grade: 10,
  maarif: "Felsefe 10. sınıf, 9. ünite: Bilim Felsefesi"
});

TYT.topic({
  unit: "fel-u9",
  id: "fel-bilim-felsefesi",
  title: "Bilim Felsefesi",
  minutes: 45,
  level: 3,
  freq: 2,
  summary: "Bilimin doğasını ve bilimsel yöntemi; mantıkçı pozitivistlerin doğrulamacılığını, Popper'ın yanlışlanabilirlik ölçütünü ve Kuhn'un paradigma ile bilimsel devrim kavramlarını öğreneceksin.",
  goals: [
    "Bilim ile bilim felsefesinin konularını ayırt eder.",
    "Bilimsel yöntemin aşamalarını ve bilimsel bilginin özelliklerini açıklar.",
    "Doğrulamacılık, yanlışlanabilirlik ve paradigma görüşlerini karşılaştırır.",
    "Bilimsel gelişmelerin etik boyutunu güncel örneklerle tartışır."
  ],
  sections: [
    {
      h: "Bilim ve bilim felsefesi",
      body: "**Bilim**, olguları deney ve gözleme dayanarak, sistemli bir yöntemle inceleyen ve genel yasalara ulaşmaya çalışan etkinliktir. **Bilim felsefesi** ise bilimin kendisini konu edinir: Bilimi bilim yapan nedir? Bilimsel bilgi kesin midir? Bilim nasıl ilerler?\n\nBilimsel bilginin özellikleri:\n\n- **Olgusaldır** ve deney ile gözlemle **sınanabilir**.\n- **Nesnel** ve **genel geçerdir**; kişiden kişiye değişmez.\n- **Birikimlidir** ve kendini **düzeltebilir**; yeni verilerle değişebilir.\n- **Öndeyide bulunur:** Yasalardan hareketle gelecekteki olayları tahmin eder (bir tutulmanın tarihini hesaplamak gibi).\n\nBilime iki açıdan bakılır: **Mantıkçı pozitivistler** bilimi bir **ürün**, yani doğrulanmış önermeler bütünü olarak görür. **Kuhn** ise bilimi, bilim insanları topluluğunun tarihsel ve toplumsal bir **etkinliği** olarak ele alır."
    },
    {
      h: "Bilimsel yöntem ve tümevarım sorunu",
      body: "Bilimsel yöntemin aşamaları genellikle şöyle sıralanır:\n\n1. Problemin belirlenmesi ve gözlem\n2. **Hipotez** (denence) kurma\n3. Deney ve veri toplama\n4. Sonuçların değerlendirilmesi; sınamalardan geçen açıklamanın **teori** ya da **yasa** hâline gelmesi\n\nBilim büyük ölçüde **tümevarıma** dayanır: Tek tek gözlemlerden genel yasalara ulaşır. Ancak **Hume**'un gösterdiği gibi geçmişte gözlenenler geleceği garanti etmez. Binlerce beyaz kuğu görmek \"Bütün kuğular beyazdır.\" önermesini kesinleştirmez; tek bir siyah kuğu onu çürütür. Bilim felsefesindeki büyük tartışmalar bu sorundan doğar."
    },
    {
      h: "Doğrulamacılık: mantıkçı pozitivizm",
      body: "1920'lerde **Viyana Çevresi** (Moritz Schlick, Rudolf Carnap) **mantıkçı pozitivizmi** geliştirdi. Bu görüşe göre bir önerme ancak iki durumda anlamlıdır:\n\n- **Analitik** önermeler: Doğrulukları tanımdan gelir (\"Bütün bekârlar evli değildir.\", matematik ve mantık önermeleri).\n- **Deneyle doğrulanabilir** önermeler: \"Deniz seviyesinde saf su 100 °C'de kaynar.\"\n\nDeneyle doğrulanamayan metafizik önermeler (\"Ruh ölümsüzdür.\", \"Mutlak varlık vardır.\") yanlış değil, **anlamsızdır**. Bilimin görevi önermeleri gözlemle doğrulamaktır; buna **doğrulamacılık** denir."
    },
    {
      h: "Yanlışlanabilirlik: Karl Popper",
      body: "**Popper**, tümevarım sorunu yüzünden hiçbir genel bilimsel önermenin kesin olarak doğrulanamayacağını söyler. Ona göre bir kuramı bilimsel yapan, **yanlışlanabilir** olmasıdır; yani kuram, onu çürütebilecek gözlemin ne olacağını açıkça ortaya koymalıdır.\n\n- \"Yarın bu bölgede ya yağmur yağacak ya da yağmayacak.\" önermesi hiçbir durumda yanlışlanamaz; bu yüzden dünya hakkında bilgi vermez.\n- Popper, astrolojiyi ve her durumu açıklayabildiğini öne süren kuramları bu gerekçeyle bilim dışı sayar.\n- Bilim **deneme ve yanılma** yoluyla ilerler: Cesur varsayımlar kurulur ve yanlışlanmaya çalışılır. Sınamalardan geçen kuram kesin doğru değil, **şimdilik çürütülmemiş** kabul edilir.\n\nPopper'ın bu yaklaşımına **eleştirel akılcılık** denir."
    },
    {
      h: "Paradigma ve bilimsel devrimler: Thomas Kuhn",
      body: "**Kuhn**, Bilimsel Devrimlerin Yapısı (1962) adlı eserinde bilimin düz bir çizgide birikerek ilerlemediğini, **devrimlerle** değiştiğini savunur.\n\n- **Paradigma:** Bir bilim topluluğunun belirli bir dönemde paylaştığı kuramlar, yöntemler, sorular ve değerler bütünü.\n- **Normal bilim:** Bilim insanları paradigmanın içinde, bulmaca çözer gibi çalışır.\n- Paradigmanın açıklayamadığı **anomaliler** biriktikçe **bunalım** doğar.\n- **Bilimsel devrim:** Eski paradigma yerini yenisine bırakır. Yer merkezli (Ptolemaios) evren modelinden güneş merkezli (Kopernik) modele geçiş buna örnektir.\n\nKuhn'a göre farklı paradigmalar ortak bir ölçütle karşılaştırılamaz; buna **eşölçülemezlik** denir.\n\n> TYT'de nasıl sorulur? \"Yanlışlanabilir, çürütme\" Popper'ı; \"paradigma, normal bilim, devrim\" Kuhn'u; \"doğrulanamayan önerme anlamsızdır\" Viyana Çevresi'ni çağrıştırır."
    },
    {
      h: "Bilim ve değerler",
      body: "Bilimsel bilgi değerlerden bağımsız mıdır? Atom enerjisi hem elektrik üretiminde hem de silahlarda kullanıldı; gen düzenleme teknikleri hastalıkları tedavi edebilir ama insan genetiğine müdahale tartışmalarını da beraberinde getirir. Bu yüzden bilim felsefesi bilimin **etik sorumluluğunu** da tartışır: Bilim insanı yalnızca \"Yapabilir miyiz?\" diye değil, \"Yapmalı mıyız?\" diye de sormalıdır."
    }
  ],
  keyPoints: [
    "Bilim olguları inceler; bilim felsefesi bilimin yöntemini, değerini ve ilerleyişini inceler.",
    "Bilimsel bilgi olgusal, sınanabilir, nesnel, birikimli, düzeltilebilir ve öndeyide bulunabilen bilgidir.",
    "Tümevarım sorunu: Gözlem sayısı ne kadar çok olursa olsun genel önerme kesinleşmez.",
    "Viyana Çevresi: Analitik olmayan ve deneyle doğrulanamayan önermeler anlamsızdır.",
    "Popper: Bilimsellik ölçütü yanlışlanabilirliktir; bilim deneme ve yanılmayla ilerler.",
    "Kuhn: paradigma, normal bilim, anomali, bunalım, bilimsel devrim.",
    "Kuhn'a göre bilim düz bir çizgide birikerek değil, paradigma değişimleriyle ilerler.",
    "Bilim etik sorumluluk taşır: \"Yapabilir miyiz?\" sorusu \"Yapmalı mıyız?\" sorusundan ayrılamaz."
  ],
  pitfalls: [
    "Yanlışlanabilir olmayı yanlış olmakla karıştırmak: yanlışlanabilir kuram bilimseldir; gerçekten yanlışlanırsa terk edilir.",
    "Popper ile Viyana Çevresi'ni karıştırmak: biri yanlışlamayı, diğeri doğrulamayı ölçüt alır.",
    "Kuhn'un bilimin düz bir çizgide biriktiğini savunduğunu düşünmek: ona göre bilim devrimlerle değişir.",
    "Metafizik önermelerin mantıkçı pozitivistlere göre yanlış olduğunu sanmak: bu önermeler yanlış değil, anlamsızdır."
  ],
  examples: [
    {
      q: "Bir araştırmacı, \"Bu ilaç doğru dozda kullanıldığında bütün hastalarda ateşi 24 saat içinde düşürür.\" iddiasını ortaya atıyor. Popper'a göre bu iddia bilimsel midir? Nasıl sınanmalıdır?",
      a: "1. İddia, onu çürütebilecek gözlemi açıkça belirtiyor: Doğru dozda ilaç alan ama 24 saat içinde ateşi düşmeyen tek bir hasta.\n2. Yani iddia **yanlışlanabilir**; Popper'a göre bu, onu **bilimsel** yapar.\n3. Sınama, iddiayı doğrulamaya değil **çürütmeye** yönelik olmalıdır: Farklı yaş ve koşullardaki hastalarda karşı örnek aranır.\n\nİddia bütün sınamalardan geçse bile kesin doğru değil, şimdilik çürütülmemiş kabul edilir."
    },
    {
      q: "Yer merkezli evren modelinden güneş merkezli modele geçişi Kuhn'un kavramlarıyla açıklayınız.",
      a: "- **Paradigma:** Ptolemaios'un yer merkezli modeli yüzyıllarca gökbilimcilerin ortak çerçevesiydi.\n- **Normal bilim:** Gökbilimciler gezegen hareketlerini bu model içinde hesapladı.\n- **Anomali ve bunalım:** Gözlenen hareketleri açıklamak için model giderek karmaşıklaştı.\n- **Bilimsel devrim:** Kopernik'in güneş merkezli modeli yeni paradigma oldu.\n\nBu geçiş bilgilerin üst üste eklenmesiyle değil, bakış açısının köklü biçimde değişmesiyle gerçekleşti."
    }
  ],
  quiz: [
    {
      q: "\"Bir kuramın bilimsel olup olmadığını anlamak için onu doğrulayan örnekler aramak yetmez. Asıl sorulması gereken şudur: Hangi gözlem bu kuramı çürütebilir? Hiçbir gözlemle çürütülemeyen bir kuram, her şeyi açıklıyor gibi görünse de bilim dışıdır.\" Bu görüş aşağıdaki düşünürlerden hangisine aittir?",
      choices: ["Karl Popper", "Thomas Kuhn", "Rudolf Carnap", "Auguste Comte", "Francis Bacon"],
      answer: 0,
      why: "Bilimsellik ölçütü olarak yanlışlanabilirliği öne süren ve çürütülemeyen kuramları bilim dışı sayan düşünür Karl Popper'dır."
    },
    {
      q: "Thomas Kuhn'a göre bilimin gelişimiyle ilgili aşağıdaki sıralamalardan hangisi doğrudur?",
      choices: ["Bilimsel devrim – Normal bilim – Anomali – Bunalım – Paradigma", "Anomali – Paradigma – Bunalım – Normal bilim – Bilimsel devrim", "Paradigma – Normal bilim – Anomali – Bunalım – Bilimsel devrim", "Normal bilim – Bilimsel devrim – Paradigma – Anomali – Bunalım", "Bunalım – Anomali – Paradigma – Bilimsel devrim – Normal bilim"],
      answer: 2,
      why: "Bir paradigma altında normal bilim yapılır; paradigmanın açıklayamadığı anomaliler bunalıma yol açar; bunalım bilimsel devrimle ve yeni bir paradigmayla aşılır."
    },
    {
      q: "Bir öğrenci şu iki önermeyi Viyana Çevresi'nin ölçütüne göre değerlendiriyor: (I) \"Demir ısıtıldığında genleşir.\" (II) \"Evrenin ardında, duyularla kavranamayan mutlak bir ruh vardır.\" Bu değerlendirmenin sonucu aşağıdakilerden hangisidir?",
      choices: ["I de II de anlamsızdır.", "I anlamsız, II anlamlıdır.", "I de II de doğrulanmış bilgidir.", "I yanlış, II doğrudur.", "I anlamlıdır; II ise deneyle doğrulanamadığı için anlamsızdır."],
      answer: 4,
      why: "Mantıkçı pozitivistlere göre deneyle doğrulanabilen I. önerme anlamlıdır. II. önerme ne analitiktir ne de deneyle doğrulanabilir; bu yüzden yanlış değil, anlamsızdır."
    },
    {
      q: "Aşağıdakilerden hangisi bilimsel bilginin özelliklerinden biri değildir?",
      choices: ["Deney ve gözlemle sınanabilir olması", "Nesnel olması", "Yeni verilerle düzeltilebilmesi", "Kesin ve değişmez olması", "Öndeyide bulunabilmesi"],
      answer: 3,
      why: "Bilimsel bilgi yeni verilerle değişebilir ve düzeltilebilir; bu yüzden kesin ve değişmez değildir. Diğer seçenekler bilimsel bilginin özellikleridir."
    },
    {
      q: "Bir laboratuvarda, kalıtsal bir hastalığa yol açan geni embriyolarda düzeltebilen bir yöntem geliştirildi. Bir bilim insanı \"Teknik olarak yapabiliyorsak yapmalıyız.\" derken bir felsefeci \"Bu yöntem gelecek kuşakların genetiğini kalıcı olarak değiştirir; önce bunun doğru olup olmadığını tartışmalıyız.\" diyor. Felsefecinin yaklaşımı bilim felsefesinin hangi konusuyla ilgilidir?",
      choices: ["Bilimsel yöntemin aşamaları", "Bilim ile etik değerler arasındaki ilişki", "Paradigmaların eşölçülemezliği", "Analitik önermelerin anlamı", "Tümevarım sorunu"],
      answer: 1,
      why: "Felsefeci, bilimsel bir imkânın uygulanmasının ahlaki açıdan doğru olup olmadığını soruyor. Bu, bilimin etik sorumluluğuyla, yani bilim ile değerler arasındaki ilişkiyle ilgilidir."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Bilim Felsefesi",
      subtitle: "Bilimi bilim yapan nedir?",
      say: "Merhaba! Bu derste bilimin kendisini sorgulayacağız: Bilimsel bilgi nasıl üretilir, kesin midir, bilim nasıl ilerler? Viyana Çevresi, Karl Popper ve Thomas Kuhn'un görüşlerini karşılaştırarak TYT'de sık çıkan ayrımları netleştireceğiz."
    },
    {
      type: "bullets",
      title: "Bilimsel bilginin özellikleri",
      items: ["Olgusal ve sınanabilir", "Nesnel ve genel geçer", "Birikimli ve düzeltilebilir", "Öndeyide bulunur"],
      say: "Bilimsel bilgi olgulara dayanır ve deneyle sınanabilir. Nesneldir, kişiden kişiye değişmez. Yeni verilerle düzeltilebilir ve yasalardan hareketle geleceği tahmin edebilir; bu yüzden kesin ve değişmez değildir."
    },
    {
      type: "steps",
      title: "Bilimsel yöntem",
      items: ["Problem ve gözlem", "Hipotez kurma", "Deney ve veri toplama", "Değerlendirme: teori ya da yasa"],
      say: "Bilim insanı önce bir problemi belirler ve gözlem yapar. Sonra bir hipotez kurar ve onu deneyle sınar. Ancak tümevarım sorunu nedeniyle binlerce beyaz kuğu bile bütün kuğuların beyaz olduğunu kesinleştirmez; tek bir siyah kuğu bu genellemeyi çürütür."
    },
    {
      type: "compare",
      title: "Doğrulama mı, yanlışlama mı?",
      left: { label: "Viyana Çevresi", items: ["Doğrulanabilen önerme anlamlıdır", "Metafizik anlamsızdır", "Schlick, Carnap"] },
      right: { label: "Popper", items: ["Ölçüt yanlışlanabilirlik", "Deneme ve yanılma", "Kuram şimdilik çürütülmemiştir"] },
      say: "Mantıkçı pozitivistlere göre anlamlı bir önerme ya tanım gereği doğrudur ya da deneyle doğrulanabilir; metafizik önermeler anlamsızdır. Popper ise genel önermelerin kesin olarak doğrulanamayacağını söyler. Ona göre bir kuramı bilimsel yapan, yanlışlanabilir olmasıdır."
    },
    {
      type: "steps",
      title: "Kuhn: bilim nasıl değişir?",
      items: ["Paradigma", "Normal bilim", "Anomaliler", "Bunalım", "Bilimsel devrim ve yeni paradigma"],
      say: "Kuhn'a göre bilim insanları bir paradigma içinde normal bilim yapar. Paradigmanın açıklayamadığı anomaliler biriktikçe bunalım doğar. Sonunda bir bilimsel devrimle yeni bir paradigma ortaya çıkar; yer merkezli evrenden güneş merkezli evrene geçiş buna örnektir."
    },
    {
      type: "example",
      title: "Bilimsel mi?",
      q: "\"Yarın ya yağmur yağacak ya da yağmayacak.\" Popper'a göre bilimsel mi?",
      a: "Hiçbir gözlem onu çürütemez → yanlışlanamaz → bilimsel değil",
      say: "Bu önerme her durumda doğru çıkar, çünkü hiçbir gözlem onu çürütemez. Popper'a göre yanlışlanamayan bir önerme dünya hakkında bilgi vermez. Bu yüzden bilimsel değildir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["Viyana Çevresi: doğrulama", "Popper: yanlışlanabilirlik", "Kuhn: paradigma ve devrim", "Bilim etik sorumluluk taşır"],
      say: "Özetleyelim: Viyana Çevresi doğrulamayı, Popper ise yanlışlanabilirliği bilimsellik ölçütü yapar. Kuhn'a göre bilim paradigma değişimleriyle, yani devrimlerle ilerler. Unutma, bilim yalnızca yapabilir miyiz diye değil, yapmalı mıyız diye de sormalıdır."
    }
  ]
});

TYT.unit({
  subject: "felsefe",
  id: "fel-u10",
  order: 109,
  title: "Felsefe Tarihine Genel Bakış",
  grade: 10,
  maarif: null
});

TYT.topic({
  unit: "fel-u10",
  id: "fel-felsefe-tarihi",
  title: "Felsefenin Dönemleri ve Önemli Filozoflar",
  minutes: 50,
  level: 2,
  freq: 2,
  summary: "İlk Çağ'dan 20. yüzyıla felsefenin dönemlerini, her dönemin temel sorusunu ve TYT'de sıkça eşleştirilen filozofları eserleri ve kavramlarıyla birlikte öğreneceksin.",
  goals: [
    "Felsefenin dönemlerini temel sorunlarıyla sıralar.",
    "Önemli filozofları dönemleri, eserleri ve kavramlarıyla eşleştirir.",
    "Bir dönemin felsefesini o dönemin toplumsal ve bilimsel koşullarıyla ilişkilendirir.",
    "Bir paragraftaki görüşün hangi döneme ve filozofa ait olduğunu çıkarır."
  ],
  sections: [
    {
      h: "İlk Çağ (MÖ 6. yüzyıl – MS 2. yüzyıl)",
      body: "Felsefe MÖ 6. yüzyılda Batı Anadolu'daki **Miletos**'ta doğdu. İlk filozofların ortak sorusu \"Evrenin ana maddesi (arkhe) nedir?\" idi.\n\n- **Doğa filozofları:** Thales (su; ilk filozof sayılır), Anaksimandros (apeiron, yani sınırsız ve belirsiz olan), Anaksimenes (hava), Herakleitos (ateş ve değişim), Pythagoras (sayı), Parmenides (değişmeyen varlık), Empedokles (dört öge), Demokritos (atom).\n- **Sofistler:** Felsefenin ilgisini doğadan insana çevirdiler. Protagoras: \"İnsan her şeyin ölçüsüdür.\"\n- **Sokrates:** \"Kendini bil.\" Soru sorarak karşısındakine bilgiyi buldurmayı amaçlayan **diyalektik yöntemi** (ironi ve doğurtma) kullandı. Erdemi bilgi, kötülüğü bilgisizlik saydı; hiç yazı bırakmadı.\n- **Platon:** İdealar kuramı, Akademia okulu, Devlet adlı eser.\n- **Aristoteles:** **Mantığın kurucusu** (kıyas); madde ve form, orta yol; Lykeion okulunu kurdu.\n- **Helenistik ve Roma dönemi:** Epikurosçular (ölçülü haz), Stoacılar (doğaya ve akla uygun yaşa; tutkulardan arın; dünya vatandaşlığı), Septikler (Pyrrhon). MS 3. yüzyılda Plotinos'un kurduğu **Yeni Platonculuk** (her şey Bir'den taşma yoluyla çıkar) ise Orta Çağ düşüncesini derinden etkiledi."
    },
    {
      h: "Orta Çağ (MS 2. – 15. yüzyıl): Hristiyan ve İslam felsefesi",
      body: "Bu dönemin temel sorunu **inanç ile akıl** arasındaki ilişkidir.\n\n- **Hristiyan felsefesi:** en önemli temsilcisi Augustinus olan Kilise Babaları dönemine **patristik**, Anselmus ve Thomas Aquinas'ın temsil ettiği okul felsefesine **skolastik** denir. Anselmus (\"Anlamak için inanıyorum.\"; ontolojik kanıt), Aquinas (akıl ile imanı uzlaştırma; Aristoteles'i Hristiyan düşüncesiyle birleştirme).\n- **İslam felsefesi:** Kindi (ilk İslam filozofu kabul edilir), Farabi (Aristoteles'ten sonra \"İkinci Öğretmen\", yani **Muallim-i Sani**; Erdemli Şehir), İbn Sina (zorunlu ve mümkün varlık; tıpta El-Kanun), Gazali (Filozofların Tutarsızlığı; şüpheden sezgiye), İbn Rüşd (Tutarsızlığın Tutarsızlığı; din ile felsefenin çelişmediğini savundu; Batı'da Aristoteles şerhleriyle tanındı), İbn Haldun (Mukaddime; toplumların yükselişini ve çöküşünü **asabiyet** kavramıyla açıkladı).\n- **Türk düşüncesi:** Yusuf Has Hacib'in **Kutadgu Bilig** (1069-1070) adlı eseri adalet, devlet, akıl ve akıbet kavramlarını dört karakter üzerinden işler."
    },
    {
      h: "15.–17. yüzyıl: Rönesans ve modern felsefenin doğuşu",
      body: "Rönesans ve bilim devrimiyle düşüncenin merkezine **insan, doğa ve yöntem** yerleşti.\n\n- **Machiavelli** (Hükümdar) siyaseti ahlaktan ayırdı. **Thomas More** (Ütopya), **Campanella** (Güneş Ülkesi) ve **Francis Bacon** (Yeni Atlantis) ideal toplumlar tasarladı.\n- **Bacon:** \"Bilgi güçtür.\" Doğru bilgiye ulaşmayı engelleyen ön yargıları dört **idol** (soy, mağara, çarşı pazar ve tiyatro idolleri) olarak sınıflandırdı; deneye dayalı tümevarım yöntemini savundu.\n- **Descartes:** Modern felsefenin kurucusu sayılır; yöntemsel şüphe ve \"Düşünüyorum, o hâlde varım.\"\n- **Spinoza** (panteizm), **Leibniz** (monadlar), **Hobbes** ve **Locke** bu dönemin diğer önemli düşünürleridir."
    },
    {
      h: "18. ve 19. yüzyıl: Aydınlanma ve sonrası",
      body: "- **Aydınlanma:** Aklın, bilimin ve özgürlüğün yüceltildiği dönem. **Kant**, Aydınlanmayı insanın kendi aklını başkasının yönlendirmesi olmadan kullanabilmesi olarak tanımladı ve şu çağrıyı yaptı: **\"Aklını kullanma cesaretini göster!\"** Voltaire, Montesquieu, Rousseau ve Hume bu dönemin düşünürleridir.\n- **19. yüzyıl:** Hegel (diyalektik ve mutlak tin), Marx (tarihsel materyalizm), Comte (pozitivizm), Mill (faydacılık), Kierkegaard (varoluşçuluğun öncüsü), Schopenhauer (istenç ve kötümserlik), Nietzsche (\"Tanrı öldü.\", üstinsan, değerlerin yeniden değerlendirilmesi)."
    },
    {
      h: "20. yüzyıl",
      body: "- **Fenomenoloji:** Husserl. **Varoluşçuluk:** Heidegger, Jaspers, Sartre.\n- **Pragmatizm:** William James, John Dewey. **Sezgicilik:** Bergson.\n- **Analitik felsefe:** Russell ve Wittgenstein, felsefenin temel görevini dilin ve kavramların mantıksal çözümlemesi olarak gördü; Viyana Çevresi mantıkçı pozitivizmi geliştirdi.\n- **Bilim felsefesi:** Popper (yanlışlanabilirlik), Kuhn (paradigma).\n- **Eleştirel teori (Frankfurt Okulu):** Adorno, Horkheimer, Habermas.\n- **Türkiye'de felsefe:** Hilmi Ziya Ülken, Nurettin Topçu ve felsefi antropoloji çalışmalarıyla Takiyettin Mengüşoğlu öne çıkan isimlerdendir.\n\n> TYT'de nasıl sorulur? Bir filozofun sözü verilir ve hangi döneme ait olduğu ya da hangi sorunla ilgilendiği sorulur. Dönemin temel sorusunu hatırla: İlk Çağ'da arkhe ve insan, Orta Çağ'da inanç ve akıl, Rönesans'ta yöntem, Aydınlanma'da akıl ve özgürlük, 20. yüzyılda dil, varoluş ve bilim."
    }
  ],
  keyPoints: [
    "İlk Çağ'ın temel sorusu arkhedir; felsefe Miletos'ta Thales ile başlar.",
    "Sofistler ve Sokrates felsefenin ilgisini doğadan insana çevirdi.",
    "Aristoteles mantığın kurucusudur; Farabi \"İkinci Öğretmen\" (Muallim-i Sani) olarak anılır.",
    "Orta Çağ'ın temel sorunu inanç ile akıl ilişkisidir: patristik, skolastik ve İslam felsefesi.",
    "Gazali: Filozofların Tutarsızlığı; İbn Rüşd: Tutarsızlığın Tutarsızlığı.",
    "Bacon: \"Bilgi güçtür.\" ve dört idol; Descartes modern felsefenin kurucusudur.",
    "Kant: Aydınlanma, kendi aklını kullanma cesaretidir.",
    "20. yüzyıl: fenomenoloji, varoluşçuluk, pragmatizm, analitik felsefe, bilim felsefesi."
  ],
  pitfalls: [
    "Gazali ile İbn Rüşd'ün eserlerini karıştırmak: önce Gazali Filozofların Tutarsızlığı'nı yazdı, İbn Rüşd ona Tutarsızlığın Tutarsızlığı ile cevap verdi.",
    "Sokrates'in görüşlerini kendi kitaplarından öğrendiğimizi sanmak: Sokrates yazı bırakmamıştır; görüşlerini büyük ölçüde Platon'un diyaloglarından biliyoruz.",
    "Ütopyaları yalnızca More'a bağlamak: Campanella ve Bacon da ideal toplum tasarlamıştır.",
    "Kierkegaard'ı 20. yüzyıl filozofu sanmak: 19. yüzyılda yaşamıştır ve varoluşçuluğun öncüsüdür."
  ],
  examples: [
    {
      q: "\"Bilgi güçtür. Ama insan zihni; türün doğasından, kişisel eğilimlerden, dilin yanlış kullanımından ve geleneksel öğretilerden kaynaklanan ön yargılarla doludur. Doğayı anlamak için önce bu ön yargılardan arınmalı, sonra deneye dayalı bir yöntem izlemeliyiz.\" Bu görüş hangi filozofa ve döneme aittir?",
      a: "1. \"Bilgi güçtür\" sözü ve ön yargıların dört kaynağı (tür, kişi, dil, gelenek), **Francis Bacon**'ın dört idolüdür: soy, mağara, çarşı pazar ve tiyatro idolleri.\n2. Deneye dayalı yöntem vurgusu, bilim devriminin yaşandığı **15.–17. yüzyıl** felsefesine işaret eder.\n\nCevap: Francis Bacon; Rönesans ve modern felsefenin doğuşu dönemi."
    }
  ],
  quiz: [
    {
      q: "Aşağıdaki filozof–dönem eşleştirmelerinden hangisi yanlıştır?",
      choices: ["Thales – İlk Çağ", "Farabi – MS 2. ile 15. yüzyıl arası", "Descartes – 15.–17. yüzyıl", "Kierkegaard – 20. yüzyıl", "Husserl – 20. yüzyıl"],
      answer: 3,
      why: "Kierkegaard 19. yüzyılda yaşamış ve varoluşçuluğun öncüsü olmuştur. Varoluşçuluk 20. yüzyılda Heidegger, Jaspers ve Sartre ile gelişmiştir."
    },
    {
      q: "Bir filozof, Atina sokaklarında insanlara \"Cesaret nedir?\", \"Adalet nedir?\" gibi sorular soruyor. Karşısındakinin verdiği cevaplardaki çelişkileri gösteriyor, ardından yeni sorularla onun doğru tanıma kendi başına ulaşmasını sağlıyor. Kendisi için de \"Bildiğim tek şey, hiçbir şey bilmediğimdir.\" diyor. Bu filozof aşağıdakilerden hangisidir?",
      choices: ["Protagoras", "Sokrates", "Thales", "Epikuros", "Pyrrhon"],
      answer: 1,
      why: "Soru sorarak çelişkileri göstermek (ironi) ve karşısındakine bilgiyi buldurmak (doğurtma), Sokrates'in diyalektik yöntemidir. \"Bildiğim tek şey, hiçbir şey bilmediğimdir.\" sözü de ona atfedilir."
    },
    {
      q: "Aşağıdakilerden hangisi Orta Çağ (MS 2. – 15. yüzyıl) felsefesinin temel sorunudur?",
      choices: ["İnanç ile akıl arasındaki ilişki", "Evrenin ana maddesinin ne olduğu", "Bilimsel kuramların yanlışlanabilirliği", "Dilin mantıksal çözümlemesi", "Bireyin varoluşsal kaygısı"],
      answer: 0,
      why: "Hristiyan ve İslam felsefesinin ortak sorunu, dinî inançlar ile akıl arasındaki ilişkidir. Arkhe İlk Çağ'ın; yanlışlanabilirlik ve dilin çözümlemesi ise 20. yüzyılın konularıdır."
    },
    {
      q: "Bir öğrenci felsefe tarihi sunumunda şu bilgileri veriyor: \"Bu düşünür, kendisinden önceki bir düşünürün 'Filozofların Tutarsızlığı' adlı eserine cevap yazmıştır. Ona göre din ile felsefe aynı hakikati farklı yollardan dile getirir, bu yüzden birbiriyle çelişmez. Aristoteles'e yazdığı şerhler Latinceye çevrilmiş ve Avrupa'da büyük etki bırakmıştır.\" Sunumda sözü edilen düşünür aşağıdakilerden hangisidir?",
      choices: ["Kindi", "Farabi", "İbn Rüşd", "Gazali", "İbn Haldun"],
      answer: 2,
      why: "Gazali'nin Filozofların Tutarsızlığı adlı eserine Tutarsızlığın Tutarsızlığı ile cevap veren, din ile felsefenin çelişmediğini savunan ve Aristoteles şerhleriyle Batı'da tanınan düşünür İbn Rüşd'dür."
    },
    {
      q: "Aşağıdaki söz–filozof eşleştirmelerinden hangisi doğrudur?",
      choices: ["\"Aklını kullanma cesaretini göster!\" – Hume", "\"İnsan her şeyin ölçüsüdür.\" – Sokrates", "\"Bilgi güçtür.\" – Hegel", "\"Tanrı öldü.\" – Augustinus", "\"Düşünüyorum, o hâlde varım.\" – Descartes"],
      answer: 4,
      why: "\"Düşünüyorum, o hâlde varım.\" sözü Descartes'a aittir. Aklını kullanma cesareti çağrısı Kant'ın, insanın her şeyin ölçüsü olduğu Protagoras'ın, bilginin güç olduğu Bacon'ın, Tanrı'nın öldüğü ise Nietzsche'nin sözüdür."
    }
  ],
  video: [
    {
      type: "intro",
      title: "Felsefenin Dönemleri",
      subtitle: "İlk Çağ'dan 20. yüzyıla",
      say: "Merhaba! Bu derste felsefenin yaklaşık iki buçuk bin yıllık yolculuğunu dönem dönem özetleyeceğiz. Her dönemin temel sorusunu ve TYT'de en sık eşleştirilen filozofları öğrenince paragraf sorularında doğru filozofu bulmak çok kolaylaşacak."
    },
    {
      type: "timeline",
      title: "Dönemler ve temel sorular",
      items: [
        { t: "MÖ 6. yüzyıl – MS 2. yüzyıl", d: "İlk Çağ: arkhe ve insan" },
        { t: "MS 2. – 15. yüzyıl", d: "Orta Çağ: inanç ve akıl" },
        { t: "15. – 17. yüzyıl", d: "Rönesans: insan, doğa, yöntem" },
        { t: "18. – 19. yüzyıl", d: "Aydınlanma: akıl ve özgürlük" },
        { t: "20. yüzyıl", d: "Dil, varoluş ve bilim" }
      ],
      say: "İlk Çağ'da filozoflar önce evrenin ana maddesini, sonra insanı sordu. Orta Çağ'da inanç ile akıl ilişkisi tartışıldı. Rönesans'tan sonra yöntem ve bilim öne çıktı, Aydınlanma aklı ve özgürlüğü yüceltti; yirminci yüzyılda ise dil, varoluş ve bilim felsefenin merkezine yerleşti."
    },
    {
      type: "bullets",
      title: "İlk Çağ",
      items: ["Thales: su, ilk filozof", "Herakleitos oluş, Parmenides değişmezlik", "Sofistler ve Sokrates: insana dönüş", "Platon idealar, Aristoteles mantık", "Epikurosçular, Stoacılar, Septikler"],
      say: "Felsefe Miletos'ta Thales ile başladı ve ilk soru evrenin ana maddesiydi. Sofistler ve Sokrates felsefenin ilgisini insana çevirdi; Sokrates soru sorarak bilgiyi karşısındakine buldurdu. Platon idealar kuramını geliştirdi, Aristoteles ise mantığı kurdu."
    },
    {
      type: "bullets",
      title: "Orta Çağ",
      items: ["Augustinus ve Anselmus: önce inanç", "Aquinas: akıl ve imanın uzlaşması", "Farabi: İkinci Öğretmen", "Gazali ve İbn Rüşd tartışması", "İbn Haldun: asabiyet"],
      say: "Orta Çağ'da Hristiyan düşünürler inanç ile aklı uzlaştırmaya çalıştı; Aquinas bunun en önemli temsilcisidir. İslam dünyasında Farabi İkinci Öğretmen olarak anıldı, İbn Sina varlık felsefesi ve tıp alanında öne çıktı. Gazali filozofları eleştirdi, İbn Rüşd ise din ile felsefenin çelişmediğini savundu."
    },
    {
      type: "bullets",
      title: "Rönesans ve Aydınlanma",
      items: ["Bacon: bilgi güçtür, dört idol", "Descartes: modern felsefenin kurucusu", "Kant: aklını kullanma cesareti", "Hegel, Marx, Comte, Nietzsche"],
      say: "Rönesans'la birlikte yöntem önem kazandı; Bacon deneye dayalı tümevarımı, Descartes ise yöntemsel şüpheyi savundu. Aydınlanma'da Kant insanları kendi aklını kullanmaya çağırdı. On dokuzuncu yüzyılda Hegel, Marx, Comte ve Nietzsche birbirinden çok farklı düşünce sistemleri kurdu."
    },
    {
      type: "bullets",
      title: "Yirminci yüzyıl",
      items: ["Husserl: fenomenoloji", "Heidegger, Sartre: varoluşçuluk", "Russell, Wittgenstein: analitik felsefe", "Popper ve Kuhn: bilim felsefesi"],
      say: "Yirminci yüzyılda Husserl fenomenolojiyi kurdu, Heidegger ve Sartre varoluşçuluğu geliştirdi. Russell ve Wittgenstein felsefeyi dilin çözümlemesine yöneltti. Popper ve Kuhn ise bilimin nasıl ilerlediğini tartıştı."
    },
    {
      type: "example",
      title: "Kim, hangi dönem?",
      q: "\"Bilgi güçtür; önce ön yargılardan arınmalıyız.\" Kim, hangi dönem?",
      a: "Francis Bacon → 15.–17. yüzyıl, Rönesans ve bilim devrimi",
      say: "Bilgi güçtür sözü ve ön yargılardan arınma çağrısı Francis Bacon'a aittir. Bacon bu ön yargıları dört idol olarak sınıflandırır. Deneye dayalı yöntem vurgusu da onu Rönesans ve bilim devrimi dönemine yerleştirir."
    },
    {
      type: "summary",
      title: "Akılda kalsın",
      items: ["İlk Çağ: arkhe ve insan", "Orta Çağ: inanç ve akıl", "Rönesans: yöntem", "Aydınlanma: akıl ve özgürlük", "20. yüzyıl: dil, varoluş, bilim"],
      say: "Özetleyelim: Her dönemin temel sorusunu hatırlarsan filozofu bulmak kolaylaşır. İlk Çağ arkheyi ve insanı, Orta Çağ inanç ile aklı, Rönesans yöntemi, Aydınlanma ise akıl ve özgürlüğü sorguladı. Yirminci yüzyılda dil, varoluş ve bilim öne çıktı; şimdi mini testle kendini dene!"
    }
  ]
});
