# VoxLearn: index.html'i dosyalara bölme — tasarım

## Neden
Site tek bir 22.682 satırlık `index.html`. Kullanıcı (site sahibi) siteyi "dümdüz bir dosya" gibi buluyor ve
düzgün bir web sitesi yapısı istiyor. Google'da çıkmak ve sunucu kurmak istemiyor; HTML'i mantıklı parçalara
bölmek istiyor.

## Hedefler
- Kodu konu konu ayrı dosyalara bölmek: biçim (CSS) ve davranış (JS) `index.html`'den çıkar.
- Siteyi kullanan biri hiçbir fark görmemeli: aynı görünüm, aynı özellikler, kayıtlar (`localStorage`) korunur.
- GitHub Pages'te aynen çalışmalı; derleme adımı eklenmez (tek istisna yine `tw.css`).

## Hedef dışı
- Google görünürlüğü, sunucu, hesap/senkronizasyon, React/Astro gibi çatı.
- Görsel yeniden tasarım ve yeni özellik.

## Kaçınılacaklar (çalışsa bile başarısızlık sayılır)
- Herhangi bir özelliğin sessizce bozulması (konsol hatası, açılmayan bölüm, kaybolan kayıt).
- Çevrimdışı çalışmanın (service worker) yeni dosyalar yüzünden bozulması.

## Yaklaşımlar
1. **Mevcut yapıyı dosyalara bölmek (seçilen).** Derlemesiz, düşük risk, adım adım test edilebilir.
2. Astro'ya taşımak — Google görünürlüğü için; kullanıcı bunu istemediği için elendi.
3. React/Vue'ya baştan yazmak — haftalar sürer, çalışan özellikleri riske atar; elendi.

## Tasarım
**CSS:** `index.html` içindeki iki `<style>` bloğu `css/base.css` ve `css/site.css` olur. Yükleme sırası korunur:
`base.css` → `tw.css` → `site.css` (AGENTS.md'deki "tw.css özel stilden sonra" kuralı bu sırayla sürer).
Temayı ilk karede uygulayan tek satırlık satır içi betik `<head>`'de kalır (yanıp sönmeyi önler).

**JS:** Ana `<script>` bloğu (~19.000 satır), içindeki mevcut `// ====` bölüm işaretlerine göre klasik
`<script src>` dosyalarına bölünür (modül değil; mevcut global fonksiyonlar ve `onclick="..."` bağları aynen çalışsın).
Önerilen gruplar:
- `js/core.js` — hafıza/localStorage, seri, ses, toast, ortak yardımcılar
- `js/nav.js` — sekme geçişi, gezinme, klavye
- `js/kelimeler.js` — kartlar, SRS, Leitner, sözlük, kelime defteri, boşluk doldurma, eşleştirme
- `js/okuma.js` — okuma lab, yazma geliştirici
- `js/gramer.js` — gramer alanı, pratikler, fiil/edat arenaları
- `js/pratik.js` — deneme sınavı, dikte, hata kasası, blitz
- `js/ilerleme.js` — bugün/ilerleme, ısı haritası, rozetler, yedekleme
- `js/baslat.js` — en sona yüklenir; şu an betiğin ortasında duran "INITIAL STARTUP" çağrıları buraya taşınır.

Kesin dosya sınırları uygulama sırasında bağımlılıklara göre ayarlanır; tek kural, yükleme anında çalışan
kodun ihtiyaç duyduğu her şeyin kendinden önceki dosyalarda tanımlı olması.

**HTML gövdesi** (~3.000 satır işaretleme) `index.html`'de kalır; çalışma anında parça parça yüklemek
karmaşıklık ve hata riski getirir, kazancı az.

**Service worker:** yeni CSS/JS dosyaları `ASSETS_TO_CACHE`'e eklenir, `CACHE_NAME` artırılır.
**Tailwind:** `tailwind.config.js` `content` ayarına `js/**/*.js` eklenir ki bölünmüş dosyalardaki sınıflar `tw.css`'te kalsın;
`tw.css` yeniden üretilip öncekiyle karşılaştırılır (sınıf kaybı olmamalı).
**AGENTS.md:** yeni dosya düzeni yazılır.

## Doğrulama
Her taşıma adımından sonra yerel sunucuda: konsol hatası yok; her ana bölüm (Keşfet, Kelimeler, Tekrar, Okuma,
Yapılar, Pratik, İlerleme, sözlük, koyu tema) açılıyor ve temel etkileşim çalışıyor; `tw.css` sınıf sayısı düşmüyor;
mevcut kayıtlar okunuyor. `python3 tools/content.py check` 0 hata.

## Uygulayıcıya kalanlar
Kesin dosya sınırları, dosya adları (yukarıdakiler öneri), taşıma sırası.

## Sonraki adım (bu işin parçası değil)
Bölümlere kendi adresini vermek (`#okuma/metin-12` gibi) — paylaşma, yenileme ve geri tuşu için. Kullanıcı
istediği an ayrı iş olarak ele alınabilir.
