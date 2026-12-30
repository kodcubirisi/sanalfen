# Sanal Fen Laboratuvarı 8

8. sınıf fen deneyleri için üç boyutlu, sesli, internetsiz çalışabilen sanal laboratuvar.

## Çalıştırma

- **Bilgisayarda:** `index.html` dosyasına çift tıkla. Sunucu gerekmez.
- **GitHub Pages:** Bu klasörün içindekileri depoya yükle, Settings → Pages → Branch: `main` → Save.
- **Telefon ve tablet:** GitHub Pages adresini aç. Tam ekran için sağ üstteki düğmeyi kullan. iPhone'da paylaş menüsünden "Ana Ekrana Ekle" de.

## Bölümler

| Bölüm | Ne yapar |
|---|---|
| Dersi izle | Elif Öğretmen, Zeynep ve Kerem deneyi adım adım anlatır ve gösterir. Duraklatma, geri ve ileri alma vardır. |
| Kendin yap | Öğrenci eşyayı sürükler ya da dokunur, miktarı kaydırıcıyla ayarlar. Yanlış seçimde deney durmaz, yanlışın sonucu canlandırılır. |
| Sonuç raporu | Beklenen sonuç, öğrencinin yaptıkları, yanlışlar ve nedenleri. |
| Neden, nerede? | Deneyin gerekçesi, günlük hayat örnekleri, faydası, sık yapılan yanılgı. |
| Araçları tanı | 22 araç, parçalarına ayrılır, her parça sesli anlatılır. |
| Araç tanıma sınavı | 10 soru: ad, görev, parça ve doğru aracı bulma. |
| Serbest laboratuvar | 4 kap, 14 madde, ısıtma, karıştırma, balon. Hacim, sıcaklık ve pH ölçümü, 12 keşif. |
| Karnem / Öğretmen bölümü | Deneme, puan, sınav, süre ve en sık yanlışlar. Excel'e kopyalama ve CSV. |

## Deneyler

Okul listesindeki 10 deney: Rüzgâr Oluşumu, Büzülen Damacana, Kavanoz ve Mum, Pascal Prensibi, Yoğunluk Kulesi, U Borusu, Fenolftalein, Metil Oranj, Balon Joje, Erlenmayer.
Aynı sayfadan Kara Lahana Ayracı ve ünitenin başlangıcı için Katı Basıncı da eklendi.

## Dosyalar

```
index.html
css/stil.css            görünüm ve tema renkleri
js/veri-deneyler.js     deney metinleri, seçenekler, yanlışların açıklaması, sorular
js/veri-araclar.js      araç metinleri, keşifler
js/deney3b.js           deneylerin 3B düzeneği ve sonuç kuralları
js/araclar3b.js         araçların 3B modelleri
js/serbest.js           serbest laboratuvar kuralları (pH, gaz, katman, ısı)
js/sahne.js             sınıf, kişiler, kamera, 3B temalar
js/ekran.js             ekranlar ve akış
js/kayit.js js/ses.js js/cam.js
ses/                    Ahenk ile üretilmiş 586 cümle
img/ font/ lib/
```

Not: `veri-*.js` içinde seslendirilen bir cümleyi değiştirirsen o cümlenin sesi çalmaz, yalnızca altyazısı görünür. Sesin yeniden üretilmesi gerekir.

## Kayıtlar

Öğrenci verileri yalnızca kullanılan cihazın tarayıcısında saklanır, hiçbir yere gönderilmez. Tarayıcı verileri silinirse kayıtlar da silinir.

## Sınırlar

Serbest laboratuvardaki pH ve sıcaklık değerleri öğretim amaçlı yaklaşık hesaptır, gerçek ölçümün yerini tutmaz.

## Kaynaklar

- Ses: Ahenk Cep, Özgür Güler, CC BY 4.0. Yapay sestir. https://github.com/ozguradmin/ahenk-turkish-tts
- three.js r160, MIT. Lexend yazı tipi, SIL OFL 1.1.
- Deney listesi: https://sehitmetinmalkav.meb.k12.tr/icerikler/fenveteknolojidersi_13916716.html
