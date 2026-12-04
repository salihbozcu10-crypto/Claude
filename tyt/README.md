# TYT Maarif Çalışma

Maarif Modeli'ne göre hazırlanmış TYT çalışma sitesi. Her konu için şunlar var:

- **AI video ders**: sahne sahne canlanan, yapay zekâ sesiyle anlatılan kısa ders. Altyazısı var.
- **Konu anlatımı**: önemli detaylarıyla birlikte.
- **Önemli noktalar, sık yapılan hatalar ve çözümlü örnekler.**
- **Mini test**: 5 soru, optik form görünümünde. Net, D − Y/4 ile hesaplanır.
- **Notlarım**: otomatik kaydedilir.

Rutinini girersin; site her gün o güne uygun görevler verir. Görevler şunları kapsar:

- yeni konular
- aralıklı tekrar (1, 3, 7, 14 ve 30 gün sonra)
- paragraf ve problem antrenmanı
- haftalık deneme ve analizi

İlerlemen, çalışma serin ve ders bazında tamamlanma oranın kaydedilir.

## Kapsam

| Alan | Ders | Konu |
| --- | --- | --- |
| Türkçe | Türkçe (anlam bilgisi, dil bilgisi) | 27 |
| Temel Matematik | Matematik (sayılar, problemler, veri ve olasılık) | 30 |
| Temel Matematik | Geometri | 15 |
| Fen Bilimleri | Fizik / Kimya / Biyoloji | 13 / 10 / 14 |
| Sosyal Bilimler | Tarih / Coğrafya / Felsefe / Din Kültürü | 17 / 14 / 10 / 10 |
| **Toplam** | | **160** |

## Çalıştırma

- **Doğrudan**: `index.html` dosyasını tarayıcıda aç. Derleme ya da sunucu gerekmez.
- **Yerel sunucu**: `python3 -m http.server 8000` komutunu çalıştır, sonra `http://localhost:8000` adresini aç.
- **GitHub Pages**: depoyu yayınla ve `/tyt/` klasörünü aç.
- **claude.ai**: `node tools/build-artifact.mjs` komutu `artifact.html` sayfa parçasını ve dosya listesini (`artifact-files.json`) üretir. claude.ai'de ilerleme bulutta, kullanıcıya özel olarak saklanır. Sesli anlatım da Claude sesiyle yapılır.

İlerleme tarayıcıda saklanır (`localStorage`). Birden fazla profil açılabilir. Ayarlar'daki yedekle / geri yükle ile başka cihaza taşınabilir.

## Ses

Anlatım şu sırayla seçilir:

1. Claude sesi (claude.ai'de)
2. Tarayıcının Türkçe sesi
3. Sessiz mod (altyazı ve otomatik ilerleme)

Ayarlar'dan değiştirilebilir. "AI video" gerçek bir video dosyası değildir: içerikteki sahneler tarayıcıda canlandırılır, metin yapay zekâ sesiyle okunur. Her konu sayfasında ayrıca YouTube araması için bir bağlantı var.

## İçerik

İçerik `data/*.js` dosyalarındadır. Her dosya `TYT.unit(...)` ve `TYT.topic(...)` çağrılarından oluşur. Şemayı ve yazım kurallarını `tools/ICERIK_REHBERI.md` anlatır. Tam bir örnek `tools/example-topic.js` dosyasında.

```bash
node tools/validate.mjs            # tüm içerik dosyalarını denetler
node tools/validate.mjs data/fizik.js
```

Doğrulayıcı şunları denetler:

- şema
- anlatım uzunluğu (250–1100 kelime)
- test kuralları (5 seçenek, cevap dağılımı)
- video sahne kuralları
- HTML ve LaTeX yasağı

## Maarif Modeli notu

MEB'e göre Türkiye Yüzyılı Maarif Modeli ile okuyan ilk öğrenciler YKS'ye 2028'de girecek. Sorular beceri ve bağlam temelli olacak; sınavın yapısı (TYT 120 soru, 165 dakika) değişmiyor. ÖSYM'nin resmî bir "Maarif TYT konu listesi" yok. Konular TYT kapsamına göre, üniteler ise Maarif öğretim programlarının tema adlarına göre düzenlendi.

tymm.meb.gov.tr içerik hazırlanırken erişilemedi. Bu yüzden bazı ünite eşleştirmeleri arama sonuçlarına dayanıyor; konu sayfalarında "Maarif:" etiketiyle gösteriliyor. Resmî programla bir öğretmenin karşılaştırması önerilir.

## Dosyalar

```
index.html            uygulama (bağımsız)
artifact.html         claude.ai sayfa parçası (tools/build-artifact.mjs üretir)
css/app.css           tasarım sistemi (açık/koyu tema)
js/registry.js        içerik kaydı (TYT.subject/unit/topic)
js/md.js              içerik biçimlendirme (mini markdown)
js/planner.js         rutine göre günlük görev planlayıcı ve tekrar takvimi
js/store.js           kayıt: localStorage, profiller, yedek, claude.ai bulut senkronu
js/video.js           AI video oynatıcı ve ses motorları
js/app.js             görünümler ve etkileşimler
data/*.js             ders içerikleri
tools/                doğrulayıcı, içerik rehberi, artifact derleyici
```
