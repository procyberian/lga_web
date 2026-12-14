# Değişiklik Günlüğü

Bu dosya, **Linux Gelişim Ağı** tanıtım sitesinde yapılan tüm önemli
değişiklikleri kaydeder.

Biçim [Keep a Changelog](https://keepachangelog.com/tr/1.1.0/) yaklaşımına,
sürüm numaraları ise [Semantic Versioning](https://semver.org/lang/tr/)
ilkelerine göre düzenlenmiştir.

---

## [0.9.1] — 2026-12-14

### Eklenen
- Altı sayfanın tamamındaki **Bize Katıl** bölümünde, tanıtım metninin hemen
  altına GPG anahtar kimliği (`0x2B0ABE1386A02C04`) eklendi. Böylece ziyaretçi,
  şifreli iletişim için gereken anahtarı sayfadan ayrılmadan görebiliyor.
- `.gpg-note` ve `.gpg-note code` stilleri tanımlandı: anahtar kimliği beyaz
  zeminli, ince yeşil kenarlıklı bir kod etiketi içinde gösteriliyor; dar
  ekranlarda taşmayı önlemek için `word-break: break-all` kullanılıyor.

### Değiştirilen
- `README.md` baştan düzenlendi. Projenin amacı, sunduğu olanaklar, sayfalar,
  özellikler, hızlı başlangıç, dosya yapısı, tasarım yaklaşımı, mobil uyumluluk,
  güvenlik ve şifreli iletişim, katkı süreci, sürümleme ve lisans bilgileri tek
  belgede toplandı.
- README'ye güncel durum bilgisi (`v0.9.1`), GPG anahtar kimliği ve sürüm/etiket
  tablosu eklendi.

### Doğrulama
- Altı HTML dosyasında da `gpg-note` sınıfının ve anahtar kimliğinin birer kez
  yer aldığı doğrulandı.
- README ve CHANGELOG içindeki göreli bağlantıların geçerli olduğu kontrol
  edildi.

---

## [0.9.0] — 2026-12-14

### Değiştirilen
- GPG anahtar kimliği `0x2B0ABE1386A02C04` olarak belirlendi; `SECURITY.md`,
  `CONTRIBUTING.md` ve `README.md` dosyalarında belirtildi.
- `SECURITY.md` içindeki "yakında eklenecek" ifadeleri kaldırıldı; şifreli
  iletişim yönlendirmeleri güncel anahtarla yenilendi.

### Eklenen
- Anahtarı içe aktarma (`gpg --recv-keys`) ve şifreli bildirim gönderme
  (`gpg --encrypt`) adımları.

---

## [0.8.0] — 2026-12-12

### Eklenen
- `CONTRIBUTING.md`: katkı türleri, geliştirme ortamı, dal ve commit kuralları,
  kod/içerik standartları, test kontrol listesi ve iletişim süreci.
- `SECURITY.md`: desteklenen sürümler, güvenlik açığı bildirim süreci, kapsam,
  sorumlu açıklama ilkeleri ve şifreli iletişim bilgileri.
- `.github/ISSUE_TEMPLATE/bug_report.md` (Hata Bildirimi şablonu).
- `.github/ISSUE_TEMPLATE/feature_request.md` (Özellik Önerisi şablonu).
- `.github/ISSUE_TEMPLATE/config.yml` (e-posta ve güvenlik iletişim bağlantıları).
- `.github/PULL_REQUEST_TEMPLATE.md` (pull request kontrol listesi).
- Güvenlik bildirimleri için `bilgi@linux.web.tr` iletişim adresi.
- GPG anahtar kimliğinin yakında ekleneceği ve şifreli iletişimin şimdiden
  teşvik edildiği bilgisi.

### Değiştirilen
- `README.md` dosya yapısı ve katkı bölümü yeni belgelere bağlandı.

---

## [0.7.0] — 2026-12-11

### Değiştirilen
- Tüm HTML sayfalarının altındaki **Aramıza Katıl** butonu, `katil.html`
  yerine `mailto:bilgi@linux.web.tr` bağlantısına yönlendirildi.
- Buton, "Aramıza Katılmak İstiyorum" konu başlığıyla e-posta istemcisini açar.
- "Bize Katıl" kutusundaki metin, e-posta ile katılımı açıklayacak şekilde güncellendi.

### Eklenen
- `katil.html` sayfasının altına da "Bize Katıl" kutusu ve e-posta butonu eklendi;
  böylece altı sayfanın tamamında buton bulunuyor.

---

## [0.6.0] — 2026-12-11

### Kaldırılan
- `katil.html` sayfasının altındaki **Başvuru Formu** bölümü kaldırıldı.
- Kullanılmayan form stilleri (`join-form`, `form-note`) temizlendi.

### Değiştirilen
- Katıl sayfası artık yalnızca üç adımlı katılım rehberini içeriyor.
- README'deki Katıl açıklaması, mobil uyumluluk notları ve yol haritası güncellendi.

---

## [0.5.0] — 2026-12-11

### Eklenen
- Altı HTML dosyasının tamamının en üstüne, yorum satırı içinde **MIT License**
  metni eklendi.
- Telif hakkı bildirimi: `Copyright (c) 2026-2027 LGA ( Linux Gelişim Ağı )`.

### Değiştirilen
- README dosyasının lisans bölümü MIT Lisansı metniyle güncellendi.

---

## [0.4.0] — 2026-12-11

### Eklenen
- Tüm sayfalarda geçerli genel görsel kuralı: `img { max-width: 100%; height: auto; }`
  sayesinde logonun ve ileride eklenecek görsellerin dar ekranlarda taşması engellendi.
- `600px` altındaki ekranlar için genişletilmiş mobil medya sorgusu:
  başlık, menü, kartlar, etkinlikler ve form alanları için ayrı düzenlemeler.

### Değiştirilen
- Mobilde üst menü, yatay kaydırma yerine alt satıra sarılacak şekilde
  düzenlendi; böylece altı bağlantının tamamı tek bakışta görünür hâle geldi.
- `Linux Gelişim Ağı` başlığı küçük ekranlarda taşmaması için
  `clamp(1.3rem, 6vw, 1.8rem)` ve daha düşük harf aralığıyla yeniden boyutlandırıldı.
- Mobilde iki yana yayılan (justify) metinler, okunabilirliği artırmak için
  sol hizalı hâle getirildi. Masaüstünde justify düzeni korunuyor.
- Mobilde logo genişliği `108px` olarak ayarlandı; kart ve "Bize Katıl"
  kutusu iç boşlukları daraltıldı.
- Etkinlik kartları mobilde alt alta (dikey) dizilecek şekilde güncellendi.

### Düzeltilen
- Küçük telefon genişliklerinde başlık ve menü kaynaklı yatay taşma giderildi.
- Mobilde justify hizalamanın oluşturduğu düzensiz kelime boşlukları giderildi.

### Doğrulama
- Altı sayfanın tamamı `360px` ve `390px` genişliklerde tarayıcıda test edildi.
- Sonuç: hiçbir sayfada yatay kaydırma (yatay taşma) yok.

---

## [0.3.0] — 2026-12-11

### Değiştirilen
- Başlangıçta gömülü SVG olarak çizilen Tux logosu yerine, projedeki
  `img/250px-Tux.svg.png` görseli kullanılmaya başlandı.
- Logo, tüm HTML sayfalarının **en üstüne**, ortalanmış şekilde yerleştirildi.
- Üst bölüm `hero` ve `top-logo` sarmalayıcılarıyla yeniden yapılandırıldı;
  logo sayfanın ilk içerik öğesi hâline getirildi.
- Logoya tıklandığında ana sayfaya (`index.html`) dönülecek şekilde bağlantı eklendi.

### Eklenen
- Logoya `alt` metni ve bağlantıya `aria-label` eklendi.

---

## [0.2.0] — 2026-12-11

### Eklenen
- Ayrı HTML sayfaları oluşturuldu:
  - `hakkimizda.html`
  - `neler-yapiyoruz.html`
  - `etkinlikler.html`
  - `topluluk.html`
  - `katil.html`
- Tüm sayfalarda ortak ve birebir eşleşen üst menü (nav) ile alt menü (footer).
- Bulunulan sayfayı vurgulayan aktif menü bağlantısı.
- Sayfalar arası çapraz bağlantılar ve her sayfadan `katil.html` sayfasına
  yönlendiren "Bize Katıl" çağrı kutusu.
- `katil.html` için üç adımlı katılım rehberi ve taslak başvuru formu.

### Değiştirilen
- `index.html`, tüm bölümleri barındıran tek sayfa yerine; hoş geldiniz metni,
  sayfa kartları ve katılım çağrısı içeren bir giriş sayfasına dönüştürüldü.
- Menüye "Ana Sayfa" bağlantısı eklendi.

### Doğrulama
- Altı sayfadaki tüm bağlantıların aynı hedef kümesine sahip olduğu ve
  kırık bağlantı bulunmadığı kontrol edildi.

---

## [0.1.0] — 2026-12-11

### Eklenen
- Projenin ilk taslağı: `index.html`.
- En üstte ortada Tux logosu ve altında `Linux Gelişim Ağı` başlığı.
- Sağdan ve soldan hizalanmış (`text-align: justify`), son satırı ortalanmış
  tanıtım metni.
- Hakkımızda, Neler Yapıyoruz?, Etkinlikler ve Topluluk bölümleri.
- Etkinlik ve faaliyet kartları, "Bize Katıl" kutusu ve alt bilgi (footer).
- Tüm stiller HTML dosyası içine gömülü olacak şekilde, harici bağımlılık
  gerektirmeyen tek dosyalı yapı.
