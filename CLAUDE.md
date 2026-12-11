# Fincanla – çalışma notları

## Kullanıcıyla iletişim (her zaman geçerli)
- Kullanıcıya **sadece Türkçe** yaz. Ara notlar, ilerleme mesajları ve özetler dahil hiçbir şeyi İngilizce yazma.
- Kullanıcı teknik değil, çoğunlukla telefondan yazıyor: kısa, sade, adım adım anlat. Tek seferde bir adım ver.
- Kullanıcı Almanya'da (Bad Tölz) yaşıyor; site Türkçe, Almanca, İngilizce ve Rusça (25.10.2026'dan beri, /ru/) yayında. Rusça sayfalarda ürün bağlantıları Amazon.de'ye gider.
- PR'leri main'e birleştirip yayına alma izni kalıcı olarak verildi ("bundan sonra sorma"); ama her seferinde ne değiştiğini anlat.

## İçerik kuralı
- Kullanıcı isteği: aynı konuda fazladan yazı yazma. Yeni yazıdan önce mevcut yazılarda konu (bölüm olarak bile) var mı kontrol et; varsa yeni yazı açmak yerine o yazıyı genişlet.

## Kullanıcının diğer projeleri (dokunma)
- **Gloxorg.com** (GLOXORG – "The World's Platform"): kullanıcının kendi platformu; ilanlar, sanal ayna, AI sohbet vb. Kullanıcının bu tür platformlarda tecrübesi var.
- Cloudflare ve Namecheap hesabında gloxorg-ai, gloxorg-adres, gloxoo gibi başka projeler var. Bunlara asla dokunma; sadece "fincanla" ile başlayan kaynakları kullan.
- **Bebelumo.com** (25.10.2026'da alındı): 0–5 yaş ebeveyn sitesi, ayrı bir depoda ve ayrı bir Claude Code konuşmasında kurulacak. Fincanla konuşmasında ona dokunma.

## Gizlilik
- Kullanıcının Steuer-ID, IBAN, kart bilgisi, SMS kodu gibi bilgileri asla repoya ya da siteye yazılmaz.

## Topluluk (okur fotoğrafları) – Cloudflare kurulumu
- Pages projesi **fincanla** → Ayarlar → Bağlantılar: `DB` = D1 **fincanla-topluluk**, `FOTO` = KV **fincanla-fotolar**.
- Değişkenler: `TURNSTILE_SITE_KEY` (metin), `TURNSTILE_SECRET` (gizli), `ADMIN_PASSWORD` (gizli). Değerler sadece Cloudflare'de durur, repoya yazılmaz.
- Turnstile widget adı **fincanla**, hostname fincanla.com (www dahil).
- Tablolar ilk istekte kod tarafından otomatik kurulur (`ensureSchema`).
- Yönetim sayfası: `/yonetim/` (noindex, robots.txt ile kapalı).
- Cloudflare'de bağlantı ya da değişken değişince yeni bir yayın (deploy) gerekir; yoksa eski değerler kullanılır.
- Paylaşım formunda robot doğrulaması hata verirse ekranda Cloudflare hata kodu görünür (ör. `invalid-input-secret` = TURNSTILE_SECRET yanlış).

## Gelir hesapları (durum)
- Amazon.de PartnerNet: `fincanla-21` (Almanca sayfalar + Türkçe sayfalardaki "Amazon.de'de gör" düğmeleri).
- Amazon.com Associates: `fincanla-20` (İngilizce sayfalar). 23.10.2026'da başvuruldu; 180 gün içinde 3 nitelikli satış gerekir (~21.04.2027), olmazsa yeniden başvurulabilir. ABD vergi formu (W-8BEN, bireysel, hizmetler ABD dışında) 25.10.2026'da gönderildi ve doğrulandı: kesinti oranı %0. Ödeme yöntemi: Almanya'daki banka hesabı 10 ülkeye atandı (25.10.2026). Kanada vergi formu "eksik" kaldı; Amazon.ca'ya bağlantı vermediğimiz için şimdilik gerekmiyor.
- Amazon.com.tr: yalnızca Türkiye'de ikamet edenlere açık, kullanıcı başvuramıyor.
- Google AdSense: `ca-pub-3936992976474644`, site 23.10.2026'da incelemeye gönderildi. Onay gelince AdSense → "Datenschutz und Mitteilungen" altında Avrupa (DSGVO) izin mesajı kurulacak; altbilgideki "Çerez ayarları" düğmesi bu araca bağlı.
- 02.11.2026: Kullanıcı resmi adres değişikliğini bildirdi; yalnızca sokak değişti (yeni: Kyreinstrasse 7, 83646 Bad Tölz; kullanıcı "ss" ile yazılmasını istiyor). Impressum (src/config.ts) güncellendi. AdSense ödeme profili adresi ve AdSense ABD vergi formu (W-8BEN, Almanya anlaşması: hizmetler Md. 7 %0, telif Md. 12 %0) 02.11.2026'da tamamlandı, durum "Genehmigt", geçerlilik 31.12.2029. Amazon.de PartnerNet (fincanla-21) iletişim adresi zaten günceldi; Amazon.de vergi profili (W-8BEN, hizmetler ABD dışında) 02.11.2026'da yeni adresle yeniden gönderildi, durum "Tamamlanan". Amazon.com Associates vergi formları (ABD ve Kanada) da yeni adresle tamamlandı (Bebelumo konuşmasında, 02–03.11.2026). Namecheap'te fincanla.com'un dört iletişim kaydı (kayıtlı kişi, yönetici, teknik, faturalama) 03.11.2026'da yeni adresle güncellendi; WithheldforPrivacy açık. Diğer alan adları (bebelumo, gloxorg*, gloxoo) kullanıcının kendi kararı. Kalan: Google Play (Gloxorg konuşmasında). Kendiliğinden adres değiştirme.

## Google dizini ve yönlendirme (Kasım 2026)
- 21.11.2026: Cloudflare (fincanla.com bölgesi) → Redirect Rules'a şablon kural eklendi: `https://www.*` → `https://${1}`, 301, sorgu dizesi korunur. www adresleri artık asıl adrese yönleniyor.
- Search Console (16.11.2026): dizinde 67 sayfa, 643 sayfa yok. "Tarandı – şu anda dizine eklenmemiş" 383 (asıl sorun: kısa sürede çok sayfa), "Alternatif sayfa" 232 (www kopyaları, zararsız). Manuel işlem yok. ~10 Kasım'dan beri gösterim düşük.
- Karar: Birkaç hafta yeni sayfa/hikâye ekleme; mevcut yazıları gerçek aile fotoğraflarıyla güçlendir. AdSense yeniden başvuru 15.12.2026 (hatırlatma kurulu).
- 11.12.2026 Odak planı: Dizin 52 sayfaya düştü (RU 17, DE 16, EN 11, TR 8; çoğu Ekim–Kasım'dan beri yeniden taranmadı). Kullanıcı "sen bilirsin" dedi. `src/focus.mjs` içindeki 44 konu (translationKey) Google'a açık; diğer 35 konunun yazıları sitede kalıyor ama `noindex` alıyor ve site haritasından çıkıyor (348 → 220 adres). Geri açmak için anahtarı listeye eklemek yeter. Ocak sonunda sonuca bakılacak.
