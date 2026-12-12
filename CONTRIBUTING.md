# Katkı Rehberi

**Linux Gelişim Ağı** web sitesine katkı sunmak istediğiniz için teşekkürler!
Bu rehber; hata bildiriminden kod katkısına, dokümantasyondan çeviriye kadar
tüm katkı süreçlerini açıklar.

Katkı sunmadan önce lütfen bu belgeyi ve [SECURITY.md](SECURITY.md) dosyasını
okuyun. Güvenlik açıkları için **herkese açık issue açmayın**; iletişim
bilgileri güvenlik politikasında yer alır.

---

## İçindekiler

- [Davranış Kuralları](#davranış-kuralları)
- [Katkı Türleri](#katkı-türleri)
- [Geliştirme Ortamı](#geliştirme-ortamı)
- [İş Akışı](#iş-akışı)
- [Kod ve İçerik Kuralları](#kod-ve-i̇çerik-kuralları)
- [Test Kontrol Listesi](#test-kontrol-listesi)
- [Issue ve Pull Request Süreci](#issue-ve-pull-request-süreci)
- [İletişim ve Şifreli İletişim](#i̇letişim-ve-şifreli-i̇letişim)
- [Lisans](#lisans)

---

## Davranış Kuralları

Topluluğumuz saygı, açıklık ve iş birliği ilkeleri üzerine kuruludur:

- Herkesin deneyim seviyesi farklıdır; küçümseyici değil, destekleyici olun.
- Farklı görüşlere ve deneyimlere saygı gösterin.
- Yapıcı geri bildirim verin; eleştirinizi çözüm önerileriyle birlikte sunun.
- Kapsayıcı ve saygılı bir dil kullanın.
- Kişisel bilgileri ve gizli verileri paylaşmayın.

---

## Katkı Türleri

Her türlü katkı değerlidir:

| Katkı Türü | Örnekler |
|---|---|
| 🐞 Hata bildirimi | Kırık bağlantı, hatalı görünüm, yazım hatası |
| 💡 Özellik önerisi | Yeni bölüm, tasarım iyileştirmesi, erişilebilirlik |
| 📝 Dokümantasyon | README, CHANGELOG, katkı rehberi |
| 🌍 Çeviri | İçeriklerin Türkçeleştirilmesi ve düzeltilmesi |
| 💻 Kod | HTML/CSS iyileştirmeleri, mobil uyum, performans |
| 🎨 Tasarım | Renk, tipografi, yerleşim ve erişilebilirlik |
| 🔐 Güvenlik | Açık bildirimi (bkz. [SECURITY.md](SECURITY.md)) |

---

## Geliştirme Ortamı

Site; harici bağımlılık, çatı (framework) veya derleme adımı gerektirmez.
Saf HTML ve gömülü CSS kullanılır.

### Depoyu klonlama

```bash
git clone git@github.com:procyberian/lga_web.git
cd lga_web
```

### Yerel sunucu ile çalıştırma

```bash
python3 -m http.server 8000
```

Ardından tarayıcıda şu adresi açın:

```text
http://localhost:8000
```

### Gereksinimler

- Git
- Modern bir web tarayıcısı
- İsteğe bağlı: `python3` (yerel sunucu için)

> Not: `index.html` dosyası doğrudan tarayıcıda da açılabilir; ancak sayfalar
> arası bağlantıların ve görsellerin doğru test edilmesi için yerel sunucu
> kullanılması önerilir.

---

## İş Akışı

1. **Depoyu çatallayın (fork)** ve kendi hesabınıza klonlayın.
2. Güncel `master` dalından yeni bir dal oluşturun:

   ```bash
   git checkout master
   git pull
   git checkout -b feature/kisa-aciklama
   ```

   Dal adlandırma örnekleri:
   - `feature/etkinlik-takvimi`
   - `fix/mobil-menu-tasmasi`
   - `docs/katki-rehberi`
   - `a11y/kontrast-iyilestirmesi`

3. Değişikliklerinizi küçük ve odaklı tutun.
4. Değişikliklerinizi test edin (bkz. [Test Kontrol Listesi](#test-kontrol-listesi)).
5. Anlamlı commit mesajları yazın:

   ```bash
   git commit -m "Mobil menüde taşmayı düzelt"
   ```

   - Emir kipi kullanın: "ekle", "düzelt", "güncelle".
   - Tek bir commit'te tek bir konuya odaklanın.
   - Türkiye Türkçesi kullanın.

6. Dalınızı gönderin ve `master` dalına **pull request (PR)** açın.

---

## Kod ve İçerik Kuralları

### Genel

- İçerik dili **Türkiye Türkçesi** olmalıdır; yazım ve noktalama kurallarına
  özen gösterin.
- Anlamsal HTML kullanın (`header`, `nav`, `main`, `section`, `footer`).
- Harici CSS/JS kütüphanesi eklemeyin; stiller HTML içinde gömülü kalsın.
- Görsellerde `alt` metni, gezinme öğelerinde `aria-label` kullanın.
- Mevcut tasarım dilini ve yeşil vurgu rengini (`#2f7d32`) koruyun.

### Sayfa yapısı

- Her sayfanın en üstünde MIT lisansı yorum satırı **korunmalıdır**.
- Tüm sayfalarda üst menü ve alt menü bağlantıları **birebir aynı** olmalıdır.
- Yeni bir sayfa eklenirse tüm sayfaların menülerine ve alt menülerine
  bağlantısı eklenmelidir.
- Sayfa başlığı (`<title>`) ve `lang="tr"` özniteliği doğru olmalıdır.

### Mobil uyumluluk

- Değişiklikler en az **360px** ve **390px** genişliklerde test edilmelidir.
- Yatay kaydırma/taşma oluşmamalıdır.
- Dokunma hedefleri yeterince büyük olmalıdır.
- Metinler küçük ekranlarda okunabilir kalmalıdır.

### Katılım akışı

- Katılım, sayfa altındaki **Aramıza Katıl** butonu üzerinden
  `bilgi@linux.web.tr` adresine e-posta ile yapılır.
- `mailto:` bağlantısı ve konu başlığı korunmalıdır.

### Dokümantasyon

- Kullanıcıya yönelik değişikliklerde `README.md` güncellenmelidir.
- Sürüm bazlı değişiklikler `CHANGELOG.md` dosyasına işlenmelidir.

---

## Test Kontrol Listesi

Pull request açmadan önce aşağıdaki maddeleri kontrol edin:

- [ ] Site yerel sunucuda hatasız açılıyor.
- [ ] Tüm sayfalar ve bağlantılar çalışıyor; kırık bağlantı yok.
- [ ] Üst menü ve alt menü bağlantıları tüm sayfalarda tutarlı.
- [ ] 360px ve 390px genişliklerde yatay taşma yok.
- [ ] Tüm HTML dosyalarının başındaki MIT lisansı yorumu korunuyor.
- [ ] Türkçe metinlerde yazım ve noktalama hatası yok.
- [ ] `mailto:bilgi@linux.web.tr` bağlantısı doğru çalışıyor.
- [ ] Görsel değişiklikler için ekran görüntüsü eklenmiş.

---

## Issue ve Pull Request Süreci

### Issue açarken

- Uygun şablonu seçin: **Hata Bildirimi** veya **Özellik Önerisi**.
- Başlığı kısa ve açıklayıcı yazın.
- Hatayı yeniden üretme adımlarını net biçimde belirtin.
- Ekran görüntüsü, tarayıcı ve işletim sistemi bilgisi ekleyin.
- Aynı konuda açılmış bir issue olup olmadığını önce kontrol edin.
- Güvenlik açıkları için **issue açmayın**; [SECURITY.md](SECURITY.md)
  dosyasındaki yolu izleyin.

### Pull request açarken

- PR şablonunu eksiksiz doldurun.
- İlgili issue'yu bağlayın (ör. `Closes #12`).
- Değişikliğin amacını ve yaptıklarınızı kısaca açıklayın.
- Görsel değişikliklerde önce/sonra ekran görüntüsü ekleyin.
- İnceleme geri bildirimlerine açık olun; gerekli düzeltmeleri aynı dalda yapın.

---

## İletişim ve Şifreli İletişim

- **E-posta:** [bilgi@linux.web.tr](mailto:bilgi@linux.web.tr)
- Sorular, öneriler ve katkı süreciyle ilgili iletişim için bu adresi
  kullanabilirsiniz.
- Mümkün olduğunda tartışmaları issue ve pull request üzerinden yürütmeyi
  tercih ederiz; böylece diğer katkıcılar da yararlanabilir.

### Şifreli iletişim

- **GPG anahtar kimliği (Key ID) yakında** [SECURITY.md](SECURITY.md)
  içinde yayımlanacaktır.
- Şifreli iletişim **şimdiden teşvik edilmektedir**. GPG anahtarı
  yayımlandığında hassas konular için bu anahtarı kullanmanız önerilir.
- Anahtar yayımlanana kadar şifreli iletişim kurmak için
  [bilgi@linux.web.tr](mailto:bilgi@linux.web.tr) adresinden açık anahtarı
  talep edebilirsiniz.
- Güvenlik açığı bildirimlerinde lütfen [SECURITY.md](SECURITY.md) dosyasını
  izleyin.

---

## Lisans

Bu proje **MIT Lisansı** ile lisanslanmıştır. Katkılarınız da aynı lisans
altında yayımlanır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakın.

Telif hakkı: `Copyright (c) 2026-2027 LGA ( Linux Gelişim Ağı )`

---

Katkılarınız için tekrar teşekkürler! 🐧
