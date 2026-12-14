# Linux Gelişim Ağı

**Linux Gelişim Ağı**, Linux işletim sistemi ve açık kaynak ekosistemi
etrafında öğrenmek, üretmek ve paylaşmak isteyenleri bir araya getiren
bağımsız bir topluluğun tanıtım sitesidir.

Bu depo, topluluğun web sitesinin **ilk taslağını** içerir. Site; harici
kütüphane, çatı (framework) veya derleme adımı gerektirmeyen, tamamen
**saf HTML ve gömülü CSS** ile hazırlanmıştır.

> Not: Sayfalardaki metinler ve etkinlik tarihleri taslak
> niteliğindedir. Gerçek içerik ve bağlantılar ilerleyen sürümlerde
> eklenecektir.

---

## İçindekiler

- [Özellikler](#özellikler)
- [Sayfalar](#sayfalar)
- [Dosya Yapısı](#dosya-yapısı)
- [Çalıştırma](#çalıştırma)
- [Tasarım Notları](#tasarım-notları)
- [Mobil Uyumluluk](#mobil-uyumluluk)
- [Yol Haritası](#yol-haritası)
- [Katkı](#katkı)
- [Lisans](#lisans)

---

## Özellikler

- 🐧 Sayfanın en üstünde ortalanmış **Tux** logosu
- 📄 Altı sayfalı, birbirine bağlı çok sayfalı yapı
- 🔗 Tüm sayfalarda **birebir aynı** üst menü ve alt menü bağlantıları
- ✅ Bulunulan sayfayı vurgulayan aktif menü durumu
- ✉️ Her sayfanın altında, `bilgi@linux.web.tr` adresine e-posta gönderen **Aramıza Katıl** butonu
- 📱 Mobil uyumlu (duyarlı) yerleşim
- 🎨 Açık tema, yeşil vurgu rengi ve kart tabanlı sade tasarım
- 🧩 Harici bağımlılık yok; tek başına çalışan HTML dosyaları
- ♿ Anlamsal HTML, `alt` metinleri ve `aria-label` ile temel erişilebilirlik
- 🈺 Türkiye Türkçesi içerik

---

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Ana Sayfa | `index.html` | Hoş geldiniz metni, sayfa kartları ve katılım çağrısı |
| Hakkımızda | `hakkimizda.html` | Hikâye, misyon/vizyon ve topluluk değerleri |
| Neler Yapıyoruz? | `neler-yapiyoruz.html` | Faaliyet kartları ve düzenli program |
| Etkinlikler | `etkinlikler.html` | Yaklaşan etkinliklerin taslak takvimi |
| Topluluk | `topluluk.html` | İletişim kanalları, kurallar ve mentorluk |
| Katıl | `katil.html` | Üç adımlı katılım rehberi |

Menüdeki **Ana Sayfa · Hakkımızda · Neler Yapıyoruz? · Etkinlikler ·
Topluluk · Katıl** bağlantıları her sayfada aynı sırayla ve aynı hedeflerle
yer alır. Alt menüde de aynı bağlantı kümesi bulunur.

---

## Dosya Yapısı

```text
lga_web/
├── index.html              # Ana sayfa
├── hakkimizda.html         # Hakkımızda
├── neler-yapiyoruz.html    # Faaliyetler
├── etkinlikler.html        # Etkinlik takvimi
├── topluluk.html           # Topluluk
├── katil.html              # Katılım rehberi
├── img/
│   └── 250px-Tux.svg.png   # Tux logosu
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   ├── feature_request.md
│   │   └── config.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── CHANGELOG.md            # Sürüm bazlı değişiklik günlüğü
├── CONTRIBUTING.md         # Katkı rehberi
├── LICENSE                 # MIT lisansı
├── README.md               # Bu dosya
└── SECURITY.md             # Güvenlik politikası
```

Her HTML dosyası kendi CSS'ini `<style>` etiketi içinde barındırır. Bu sayede
site, herhangi bir sunucu veya derleme aracı olmadan da açılabilir.

---

## Çalıştırma

### Doğrudan tarayıcıda açma

```bash
xdg-open index.html
```

(veya `index.html` dosyasına çift tıklayın.)

### Yerel sunucu ile açma

Görsellerin ve sayfalar arası bağlantıların bir HTTP sunucusu üzerinden
test edilmesi önerilir:

```bash
# Proje dizininde:
python3 -m http.server 8000
```

Ardından tarayıcıda şu adresi açın:

```text
http://localhost:8000
```

---

## Tasarım Notları

- **Vurgu rengi:** yeşil (`#2f7d32`); açık arka plan (`#f6f8fa`) ile birlikte
  kullanılır.
- **Başlık:** Büyük harfli, geniş harf aralıklı `Linux Gelişim Ağı` başlığı.
- **Tanıtım metni:** Masaüstünde sağdan ve soldan hizalanır (`justify`);
  son satır ortalanır (`text-align-last: center`).
- **Kartlar:** `repeat(auto-fit, minmax(220px, 1fr))` ızgarası ile ekran
  genişliğine göre kendiliğinden sarılır.
- **Menü:** Üst menü yapışkan (`position: sticky`) ve yarı saydam arka planlıdır.
- **Yazı tipi:** Sistem yazı tipleri (`Segoe UI`, `Inter`, `system-ui`);
  harici font yüklemesi yapılmaz.

---

## Mobil Uyumluluk

Site, `viewport` etiketi ve `600px` kırılım noktalı medya sorgusu ile mobil
cihazlara uyum sağlar:

- Üst menü mobilde alt satıra sarılır; tüm bağlantılar görünür kalır.
- Logo `108px` genişliğe küçülür.
- Başlık boyutu `clamp()` ile ekrana göre ölçeklenir.
- Kartlar ve etkinlikler alt alta dizilir.
- Mobilde uzun metinler sol hizalı gösterilir (okunabilirlik için).

Test edilen genişlikler: **360px** ve **390px**. Altı sayfada da yatay
kaydırma/taşma görülmemiştir.

---

## Yol Haritası

Taslak sürümün ardından planlanan geliştirmeler:

- [ ] Gerçek etkinlik takvimi ve kayıt bağlantıları
- [ ] Forum, sohbet ve kod deposu bağlantılarının eklenmesi
- [ ] Blog/bülten bölümü
- [ ] Koyu tema desteği
- [ ] `favicon` ve sosyal medya önizleme (Open Graph) etiketleri
- [ ] Ortak CSS dosyasına geçiş ve bakım kolaylığı
- [ ] Erişilebilirlik ve SEO denetimlerinin genişletilmesi

---

## Katkı

Topluluk katkılarına açığız. Bir hata bulursanız veya öneriniz varsa:

1. Bir konu (issue) açın ya da mevcut konuya yorum yapın.
2. Değişikliğinizi küçük ve açıklayıcı tutun.
3. Metinlerde Türkiye Türkçesi yazım kurallarına özen gösterin.

Ayrıntılı süreç, dal adlandırma, commit kuralları ve test kontrol listesi için
[CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bakın. Hata ve özellik önerisi
şablonları ile pull request şablonu `.github/` dizininde hazır bulunur.

Güvenlik açıklarını lütfen herkese açık issue olarak bildirmeyin; bildirim
süreci ve şifreli iletişim için [SECURITY.md](SECURITY.md) dosyasını izleyin.
**GPG anahtar kimliği:** `0x2B0ABE1386A02C04`

Katılım ve iletişim için sayfalardaki **Aramıza Katıl** butonu,
`bilgi@linux.web.tr` adresine e-posta oluşturur.

---

## Lisans

Bu proje **MIT Lisansı** ile lisanslanmıştır. Lisans metni, tüm HTML
dosyalarının en üstünde yorum satırı olarak yer alır.

MIT License

Copyright (c) 2026-2027 LGA ( Linux Gelişim Ağı )

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
