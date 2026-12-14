# Güvenlik Politikası

**Linux Gelişim Ağı** web sitesinin güvenliği bizim için önemlidir.
Bu belge; güvenlik açıklarının nasıl bildirileceğini, hangi sürümlerin
desteklendiğini ve şifreli iletişim sürecini açıklar.

Lütfen güvenlik açıklarını **herkese açık issue, pull request veya sosyal
medya üzerinden paylaşmayın.**

---

## Desteklenen Sürümler

| Sürüm | Güvenlik Desteği |
|---|---|
| `0.8.x` (güncel) | ✅ Destekleniyor |
| `0.7.x` ve öncesi | ❌ Desteklenmiyor |

Güncel sürüm numarası ve değişiklik geçmişi için [CHANGELOG.md](CHANGELOG.md)
dosyasına bakın.

---

## Güvenlik Açığı Bildirimi

Güvenlik açığını lütfen aşağıdaki adrese e-posta ile bildirin:

**E-posta:** [bilgi@linux.web.tr](mailto:bilgi@linux.web.tr)

**Konu satırı önerisi:**

```text
[GÜVENLİK] Kısa açıklama
```

Bildiriminizde mümkünse şu bilgileri paylaşın:

- Açığın türü ve kısa açıklaması
- Etkilenen sayfa, dosya veya sürüm
- Açığın etkisi (veri sızıntısı, içerik enjeksiyonu, yönlendirme vb.)
- Açığı yeniden üretme adımları
- Varsa ekran görüntüsü, kayıt veya kavram kanıtı (PoC)
- Kullandığınız tarayıcı ve işletim sistemi
- Varsa önerdiğiniz çözüm

### Yanıt süreci

- İlk yanıt için hedefimiz **72 saat** içindedir.
- Bildirimin değerlendirilmesi ve doğrulanması için hedefimiz **7 gün** içindedir.
- Düzeltme süresi, açığın niteliğine göre değişebilir; süreç boyunca sizinle
  iletişimde kalırız.
- Doğrulanan açıklar için düzeltme yayımlandıktan sonra, karşılıklı mutabakatla
  kamuya açıklama yapılabilir.

Bu süreler iyi niyetli hedeflerdir; gönüllü bir topluluk projesi olduğumuzu
lütfen unutmayın.

---

## Şifreli İletişim

Hassas güvenlik bildirimleri için **şifreli iletişim teşvik edilmektedir**.
Mümkünse bildiriminizi aşağıdaki GPG anahtarıyla şifreleyin.

**GPG Key ID:** `0x2B0ABE1386A02C04`

### Anahtarı edinme

- Açık anahtarı [bilgi@linux.web.tr](mailto:bilgi@linux.web.tr) adresinden
  talep edebilirsiniz.
- Anahtarı, yapılandırılmış olduğunuz anahtar sunucusundan da içe
  aktarabilirsiniz:

  ```bash
  gpg --recv-keys 0x2B0ABE1386A02C04
  ```

### Şifreli bildirim gönderme

Anahtarı içe aktardıktan sonra bildiriminizi şu şekilde şifreleyebilirsiniz:

```bash
gpg --encrypt --recipient 0x2B0ABE1386A02C04 bildirim.txt
```

Oluşan `bildirim.txt.gpg` dosyasını
[bilgi@linux.web.tr](mailto:bilgi@linux.web.tr) adresine gönderin.

> Anahtar kimliği değiştiğinde bu belge güncellenecektir. Şifreli iletişim
> kurarken güncel anahtar kimliğini bu sayfadan doğrulayın.

Şifreli iletişim, özellikle aşağıdaki durumlarda önemle önerilir:

- Açığın etkisinin henüz kamuya açıklanmaması gerekiyorsa
- Bildirimde hassas sistem veya kişisel veri bulunuyorsa
- Kavram kanıtı (PoC) kodu paylaşılıyorsa

---

## Kapsam

### Kapsam içi

- Sitedeki HTML/CSS kaynaklı güvenlik sorunları
- Siteler arası betik çalıştırma (XSS) ve içerik enjeksiyonu
- Hassas bilgi sızıntısı
- Bağlantı (link) manipülasyonu ve açık yönlendirme
- Gömülü kaynaklarda veya depo içeriğinde istenmeyen değişiklikler
- Erişilebilirlik ve gizliliği doğrudan etkileyen güvenlik sorunları

### Kapsam dışı

- Üçüncü taraf e-posta istemcileri veya hizmetleri
- Tarayıcı eklentileri ve kullanıcı cihazı kaynaklı sorunlar
- Sosyal mühendislik saldırıları
- Siteyi barındıran sunucunun altyapı yapılandırması (bu depo kapsamında değildir)
- İçerikteki taslak metinler ve etkinlik tarihleri

---

## Sorumlu Açıklama İlkeleri

- Açığı, düzeltme yayımlanmadan önce kamuya açıklamayın.
- Açığı istismar etmeyin; yalnızca doğrulama amacıyla test edin.
- Başkalarının verilerine erişmeyin, değiştirmeyin veya silmeyin.
- Bildiriminizde kullandığınız testleri ve etkileri açıkça belirtin.
- Düzeltme sürecinde bizimle iş birliği yapın.

Bu ilkelere uygun hareket eden araştırmacılara teşekkür ederiz. İsterseniz,
düzeltme sonrası adınızı teşekkür listesinde anabiliriz.

---

## Teşekkür

Güvenlik açıklarını sorumlu bir şekilde bildiren ve projenin daha güvenli
olmasına katkı sağlayan herkese teşekkür ederiz.

---

**İletişim:** [bilgi@linux.web.tr](mailto:bilgi@linux.web.tr)
