# Linux Gelişim Ağı

**Linux Gelişim Ağı (LGA)**, Linux işletim sistemi ve açık kaynak ekosistemi
etrafında öğrenmek, üretmek ve paylaşmak isteyenleri bir araya getiren
bağımsız bir topluluktur. Bu depo, topluluğun tanıtım sitesini ve proje
belgelerini barındırır.

Site; harici kütüphane, çatı (framework), paket yöneticisi veya derleme adımı
gerektirmeyen, **HTML, CSS ve küçük bir JavaScript dil yönlendiricisi** ile
hazırlanmış iki dilli, çok sayfalı bir tanıtım sitesidir. Türkçe sayfalar depo
kökünde, US English sayfalar [`en/`](en/) dizininde ayrı HTML dosyalarıdır.
Amaç; Linux'u yeni tanıyanlara sade bir başlangıç sunmak, deneyimli kullanıcılar
arasında bilgi paylaşımını kolaylaştırmak ve Türkçe açık kaynak kaynakların
çoğalmasına katkı vermektir.

> **Durum:** Taslak sürüm — `v0.9.1` (14 Aralık 2026)
> Sayfalardaki metinler ve etkinlik tarihleri taslak niteliğindedir; gerçek
> içerik ve bağlantılar ilerleyen sürümlerde eklenecektir.

---

## İçindekiler

- [Proje Hakkında](#proje-hakkında)
- [Neler Sunuyoruz?](#neler-sunuyoruz)
- [Sayfalar ve diller](#sayfalar-ve-diller)
- [Öne Çıkan Özellikler](#öne-çıkan-özellikler)
- [Hızlı Başlangıç](#hızlı-başlangıç)
- [Proje Yapısı](#proje-yapısı)
- [Tasarım ve Teknik Yaklaşım](#tasarım-ve-teknik-yaklaşım)
- [Mobil Uyumluluk](#mobil-uyumluluk)
- [Güvenlik ve Şifreli İletişim](#güvenlik-ve-şifreli-i̇letişim)
- [Katkıda Bulunma](#katkıda-bulunma)
- [Sürümleme ve Yayınlar](#sürümleme-ve-yayınlar)
- [Lisans](#lisans)

---

## Proje Hakkında

Linux Gelişim Ağı; merak eden, öğrenen ve öğrendiğini paylaşan insanların
oluşturduğu bir topluluktur. Linux'un yalnızca bir işletim sistemi değil, aynı
zamanda birlikte üretme ve dayanışma kültürü olduğuna inanır.

Topluluğun öncelikleri:

- **Öğrenme:** Linux'a yeni başlayanlara anlaşılır, Türkçe ve güncel kaynaklar
  sunmak.
- **Paylaşma:** Deneyim, ipucu ve çözümleri herkesin erişebileceği biçimde
  yayımlamak.
- **Üretme:** Açık kaynak projelere katkı vermek, birlikte küçük araçlar ve
  belgeler geliştirmek.
- **Topluluk:** Saygılı, kapsayıcı ve gönüllülük esasına dayanan bir ortam
  kurmak.

Bu site, topluluğun kamusal yüzüdür: neler yaptığımızı anlatır, etkinlikleri
duyurur ve yeni katılımcılara yol gösterir.

---

## Neler Sunuyoruz?

- 📚 **Türkçe kaynaklar:** Linux temelleri, komut satırı ve açık kaynak kültürü
  üzerine anlaşılır içerikler.
- 🧑‍🏫 **Mentorluk ve destek:** Yeni başlayanların sorularını yanıtlayan,
  deneyimli gönüllülerden oluşan bir ağ.
- 🛠️ **Birlikte üretim:** Küçük açık kaynak projeler, belge çevirileri ve kod
  katkıları.
- 🎤 **Etkinlikler:** Çevrim içi ve yüz yüze buluşmalar, tanıtım oturumları ve
  atölyeler.
- 🤝 **Dayanışma:** Bilgiyi ve deneyimi paylaşmayı kolaylaştıran bir topluluk
  ortamı.

---

## Sayfalar ve diller

| Sayfa | Türkçe dosya | US English file | İçerik |
|---|---|---|---|---|
| Ana Sayfa | `index.html` | [`en/index.html`](en/index.html) | Hoş geldiniz, sayfa kartları ve katılım çağrısı |
| Hakkımızda | `hakkimizda.html` | [`en/about.html`](en/about.html) | Hikâye, misyon/vizyon ve topluluk değerleri |
| Neler Yapıyoruz? | `neler-yapiyoruz.html` | [`en/what-we-do.html`](en/what-we-do.html) | Faaliyet kartları ve düzenli program |
| Etkinlikler | `etkinlikler.html` | [`en/events.html`](en/events.html) | Yaklaşan etkinliklerin taslak takvimi |
| Raporlar | `raporlar.html` | [`en/reports.html`](en/reports.html) | Rapor arşivi |
| Topluluk | `topluluk.html` | [`en/community.html`](en/community.html) | İletişim kanalları, kurallar ve mentorluk |
| Katıl | `katil.html` | [`en/join.html`](en/join.html) | Üç adımlı katılım rehberi |

Üst menüdeki **Ana Sayfa · Hakkımızda · Neler Yapıyoruz? · Etkinlikler ·
Raporlar · Topluluk · Katıl** bağlantıları her dilde aynı sırayı izler ve kendi
dilindeki sayfalara gider. Sağ üstteki dil seçici, mevcut sayfanın diğer dildeki
karşılığına yönlendirir.

---

## Öne Çıkan Özellikler

- 🐧 Sayfanın en üstünde ortalanmış **Tux** logosu
- 📄 Her dil için yedi ayrı, birbirine bağlı HTML sayfası
- 🌐 Türkiye Türkçesi ve US English için ayrı sayfa dosyaları
- 🔗 Tüm sayfalarda **birebir aynı** üst menü ve alt menü bağlantıları
- ✅ Bulunulan sayfayı vurgulayan aktif menü durumu
- ✉️ Her sayfanın altında, `bilgi@linux.web.tr` adresine e-posta gönderen
  **Aramıza Katıl** butonu
- 🔐 “Bize Katıl” metninin altında görünen **GPG anahtar kimliği**
  (`0x2B0ABE1386A02C04`)
- 📱 Mobil uyumlu (duyarlı) yerleşim
- 🎨 Açık tema, yeşil vurgu rengi ve kart tabanlı sade tasarım
- 🧩 Harici bağımlılık veya derleme adımı yok; tek başına çalışan HTML dosyaları
- ♿ Anlamsal HTML, `alt` metinleri ve `aria-label` ile temel erişilebilirlik
- 🈺 Türkiye Türkçesi içerik

---

## Hızlı Başlangıç

### Doğrudan tarayıcıda açma

```bash
xdg-open index.html
```

(veya `index.html` dosyasına çift tıklayın.)

### Yerel sunucu ile açma

Görsellerin ve sayfalar arası bağlantıların bir HTTP sunucusu üzerinden test
edilmesi önerilir:

```bash
# Proje dizininde:
python3 -m http.server 8000
```

Ardından tarayıcıda şu adresi açın:

```text
http://localhost:8000
```

Herhangi bir derleme, kurulum veya bağımlılık adımı yoktur.

---

## Proje Yapısı

```text
lga_web/
├── index.html              # Türkçe ana sayfa
├── hakkimizda.html         # Türkçe: Hakkımızda
├── neler-yapiyoruz.html    # Türkçe: Faaliyetler
├── etkinlikler.html        # Türkçe: Etkinlik takvimi
├── raporlar.html           # Türkçe: Raporlar
├── topluluk.html           # Türkçe: Topluluk
├── katil.html              # Türkçe: Katılım rehberi
├── en/                     # US English sayfaları
│   ├── index.html
│   ├── about.html
│   ├── what-we-do.html
│   ├── events.html
│   ├── reports.html
│   ├── community.html
│   └── join.html
├── site.css                # Ortak görsel düzenlemeler
├── site.js                 # Dil seçici ve sayfa eşlemesi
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

Sayfalar içerik ve URL bakımından birbirinden bağımsız, statik HTML dosyalarıdır.
`site.js` yalnızca dil seçiciyi ekleyip eşleşen dil sayfasına yönlendirir; sayfa
metinlerini çalışma anında değiştiren bir çeviri kataloğu kullanmaz. Ortak
görsel düzenlemeler `site.css` içindedir. Site, derleme adımı olmadan doğrudan
tarayıcıda veya bir HTTP sunucusu üzerinden açılabilir.

---

## Tasarım ve Teknik Yaklaşım

- **Vurgu rengi:** yeşil (`#2f7d32`); açık arka plan (`#f6f8fa`) ile birlikte
  kullanılır.
- **Başlık:** Büyük harfli, geniş harf aralıklı `Linux Gelişim Ağı` başlığı.
- **Tanıtım metni:** Masaüstünde sağdan ve soldan hizalanır (`justify`);
  son satır ortalanır (`text-align-last: center`).
- **Kartlar:** `repeat(auto-fit, minmax(220px, 1fr))` ızgarası ile ekran
  genişliğine göre kendiliğinden sarılır.
- **Menü:** Üst menü, açık yeşil zeminli ve duyarlı bir gezinme çubuğudur.
- **Yazı tipi:** Sistem yazı tipleri (`Segoe UI`, `Inter`, `system-ui`);
  harici font yüklemesi yapılmaz.
- **GPG notu:** `.gpg-note` sınıfı, anahtar kimliğini sade bir kod etiketi
  içinde gösterir; dar ekranlarda taşmayı önlemek için `word-break: break-all`
  kullanılır.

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

## Güvenlik ve Şifreli İletişim

Güvenlik açıklarını lütfen herkese açık issue olarak bildirmeyin. Bildirim
süreci, kapsam ve sorumlu açıklama ilkeleri için
[SECURITY.md](SECURITY.md) dosyasına bakın.

Hassas bildirimlerde şifreli iletişim teşvik edilir.

**GPG Key ID:** `0x2B0ABE1386A02C04`
(Linux Gelişim Ağı `<bilgi@linux.web.tr>`)

Anahtarı içe aktarma:

```bash
gpg --recv-keys 0x2B0ABE1386A02C04
```

Bildirim oluşturma:

```bash
gpg --encrypt --recipient 0x2B0ABE1386A02C04 bildirim.txt
```

Oluşan `bildirim.txt.gpg` dosyasını **bilgi@linux.web.tr** adresine gönderin.
Anahtar değiştiğinde güncel kimliği [SECURITY.md](SECURITY.md) üzerinden
doğrulayın.

---

## Katkıda Bulunma

Topluluk katkılarına açığız. Bir hata bulursanız veya öneriniz varsa:

1. Bir konu (issue) açın ya da mevcut konuya yorum yapın.
2. Değişikliğinizi küçük ve açıklayıcı tutun.
3. Metinlerde Türkiye Türkçesi yazım kurallarına özen gösterin.

Ayrıntılı süreç, dal adlandırma, commit kuralları ve test kontrol listesi için
[CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bakın. Hata ve özellik önerisi
şablonları ile pull request şablonu `.github/` dizininde hazır bulunur.

Katılım ve iletişim için sayfalardaki **Aramıza Katıl** butonu,
`bilgi@linux.web.tr` adresine “Aramıza Katılmak İstiyorum” konulu e-posta
oluşturur.

---

## Sürümleme ve Yayınlar

Değişiklikler [CHANGELOG.md](CHANGELOG.md) dosyasında tutulur. Sürüm
numaraları [Semantic Versioning](https://semver.org/lang/tr/), kayıt biçimi
[Keep a Changelog](https://keepachangelog.com/tr/1.1.0/) yaklaşımına uygundur.

| Sürüm | Etiket | Durum |
|---|---|---|
| `0.9.1` | — | Belgeler ve site üzerinde güncel çalışma |
| `0.9.0` | `v20261214` | GitHub ve Codeberg'de yayımlandı |
| `0.8.0` | `v20261212-taslaklar` | GitHub ve Codeberg'de yayımlandı |

Depo ayrıca Codeberg ve Masscollabs üzerinde aynalanır. GitHub'daki sürümler:
<https://github.com/procyberian/lga_web/releases>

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
