# TYT Maarif Çalışma

Maarif Modeli'ne göre hazırlanmış TYT çalışma sitesi. Her konu için şunlar var:

- **AI video ders**: sahne sahne canlanan, yapay zekâ sesiyle anlatılan kısa ders. Altyazısı var.
- **Konu anlatımı**: önemli detaylarıyla birlikte.
- **Önemli noktalar, sık yapılan hatalar ve çözümlü örnekler.**
- **Mini test**: 5 soru, optik form görünümünde. Net, D − Y/4 ile hesaplanır.
- **Notlarım**: otomatik kaydedilir.

Rutinini girersin; site her gün o güne uygun görevler verir. Görevler şunları kapsar:

- yeni konular (süre yetmezse konu günlere bölünür, yarım kalan konu ertesi gün önce bitirilir)
- aralıklı tekrar (1, 3, 7, 14 ve 30 gün sonra; günün en fazla %40'ı)
- paragraf ve problem antrenmanı (kısa günlerde soru sayısı küçülür)
- haftalık deneme ve analizi

Bitiş tahmini, planlayıcının gelecekteki günleri tek tek simüle etmesiyle hesaplanır.

İlerlemen, çalışma serin ve ders bazında tamamlanma oranın kaydedilir.

## Kapsam

| Alan | Ders | Konu | Karşılanan Maarif öğrenme çıktısı |
| --- | --- | --- | --- |
| Türkçe | Türkçe (okuma, anlam, metin, dil bilgisi) | 32 | Her konu TDE becerilerine bağlı |
| Temel Matematik | Matematik (sayılar, cebir, veri, olasılık, algoritma) | 40 | 41 / 41 (geometri dahil) |
| Temel Matematik | Geometri | 15 | |
| Fen Bilimleri | Fizik / Kimya / Biyoloji | 17 / 16 / 16 | 46 / 46 · 44 / 44 · 33 / 33 |
| Sosyal Bilimler | Tarih / Coğrafya / Felsefe / Din Kültürü | 20 / 22 / 17 / 20 | 48 / 48 · 37 / 37 · 22 / 22 · 73 / 73 |
| **Toplam** | | **215** | 344 / 344 (Türkçe hariç) |

## Çalıştırma

- **Doğrudan**: `index.html` dosyasını tarayıcıda aç. Derleme ya da sunucu gerekmez.
- **Yerel sunucu**: `python3 -m http.server 8000` komutunu çalıştır, sonra `http://localhost:8000` adresini aç.
- **GitHub Pages**: depoyu yayınla ve `/tyt/` klasörünü aç.
- **claude.ai**: `node tools/build-artifact.mjs` komutu `artifact.html` sayfa parçasını ve dosya listesini (`artifact-files.json`) üretir. claude.ai'de ilerleme bulutta, kullanıcıya özel olarak saklanır. Sesli anlatım da Claude sesiyle yapılır.

İlerleme tarayıcıda saklanır (`localStorage`). Birden fazla profil açılabilir. Ayarlar'daki yedekle / geri yükle ile başka cihaza taşınabilir. Aynı tarayıcıda birden fazla sekme açıksa değişiklikler birbirine aktarılır. claude.ai'de bulut kaydı ile yerel kayıt son ortak sürüme göre üç yönlü birleştirilir; bir cihazdaki eski kopya diğer cihazdaki ilerlemeyi silmez.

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

MEB'e göre Türkiye Yüzyılı Maarif Modeli ile okuyan ilk öğrenciler YKS'ye 2028'de girecek. Sorular beceri ve bağlam temelli olacak; sınavın yapısı (TYT 120 soru, 165 dakika) değişmiyor ([MEB duyurusu](https://www.meb.gov.tr/yks-ve-lgsde-yeni-mufredata-uyumlu-soru-modeli-2028de-hayata-gececek/haber/39265/tr)).

ÖSYM'nin resmî bir "Maarif TYT konu listesi" yok. Konular, MEB'in resmî öğretim programlarından ([tymm.meb.gov.tr](https://tymm.meb.gov.tr/ogretim-programlari/ortaogretim)) alındı. TYT kapsamı için şu sınıflar esas alındı:

| Ders | Esas alınan program |
| --- | --- |
| Matematik (geometri dahil) | 9. ve 10. sınıf |
| Fizik, Kimya, Biyoloji | 9. ve 10. sınıf |
| Coğrafya | 9. ve 10. sınıf |
| Tarih | 9, 10 ve 11. sınıf; 12. sınıf T.C. İnkılap Tarihi ve Atatürkçülük'ün 1. ve 2. üniteleri |
| Felsefe | 10. ve 11. sınıf |
| Din Kültürü ve Ahlak Bilgisi | 9–12. sınıf |
| Türkçe | Türk Dili ve Edebiyatı 9–12 programının dil, okuma ve yazma becerileri; TYT'nin dil bilgisi konuları |

Hazırlık sınıfı programları ve 11–12. sınıfın AYT'ye kalan konuları dışarıda bırakıldı. Her konunun karşıladığı öğrenme çıktıları program kodlarıyla (ör. `MAT.9.1.1`, `FİZ.10.2.3`, `TDE2.2`) içerikte `outcomes` alanında tutulur ve konu sayfasında "Maarif öğrenme çıktıları" kutusunda gösterilir. Öğrenme çıktısı olarak değil de ön bilgi olarak geçen konuların (ör. oran-orantı) bağlantısı `basis` alanında açıklanır.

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
