# VoxLearn – çalışma notları (yapay zekâ editörleri ve geliştiriciler için)

Statik bir PWA. GitHub Pages `main` dalından yayınlar; derleme adımı yoktur, tek istisna aşağıdaki CSS.

## Dosyalar
- `index.html` – sayfa iskeleti (işaretleme). Stil ve betik ayrı dosyalarda; yükleme sırası önemlidir.
- `css/base.css` → `tw.css` → `css/site.css` – bu sırayla yüklenir. `site.css` Tailwind sınıflarını ezen site katmanı (koyu tema dahil); `tw.css`'ten SONRA gelmeli.
- Site haritası: Keşfet sayfası ve mobil menü `js/nav.js` içindeki `VX_SITE_MAP` / `VX_SITE_EXTRAS` listesinden çizilir. Yeni bir bölüm ya da alt bölüm eklersen buraya da ekle ki ilk kez gelen biri ulaşabilsin.
- `js/*.js` – uygulama mantığı, klasik `<script src>` (modül değil: HTML'deki `onclick="fn()"` global fonksiyonlara dayanır; üst düzey `const`/`let`/`function` dosyalar arasında paylaşılır). Sıra: `core` (hafıza, seri, ses, toast, seviye testi) → `nav` (sekme geçişi, bölüm menüleri) → `kelimeler` (kartlar, SRS, boşluk doldurma, eşleştirme, sözlük, klavye, kelime defteri, yedekleme, Leitner) → `okuma` (okuma lab, yazma geliştirici) → `sinav` (ısı haritası/rozetler, dikte, deneme sınavı) → `ilerleme` (SW kaydı, Bugün/İlerleme) → `gramer` (gramer verisi ve alanı, deyimler, fiil/edat arenaları) → `pratik` (hata kasası, blitz) → `lab` (kelime röntgeni, cümle ameliyatı) → `baslat` (açılış çağrıları; EN SON yüklenir). Kural: bir dosyanın yüklenirken çalışan kodu yalnız kendisinden önceki dosyalarda tanımlı şeyleri kullanabilir; açılışta çalışacak yeni çağrıları `baslat.js`'e koy. Yeni dosya eklersen `index.html`'e doğru yere ve `sw.js`'e ekle.
- `tools/smoke.js` – tarayıcı duman testi: site açıkken yükle, `await vxSmoke()` → tüm bölümleri açar, `errors` boş olmalı. Kod taşıma/büyük değişiklikten sonra çalıştır.
- `data/words/a1.js` … `c1.js` – kelimeler, seviye seviye (ÜRETİLEN dosyalar; elle düzenleme, `tools/content.py` kullan). `data/words.js` bunları birleştirip alfabetik `allWords` dizisini kurar; `index.html` önce beş seviye dosyasını, sonra `words.js`'i, en son `js/*.js`'i yükler.
- `data/idioms.js` – `IDIOMS_DATA` (deyimler). `data/reading.js` – `READING_PRESETS` (okuma metinleri; `content.py reading-add`). `data/senses.js` – `WORD_SENSES` (anlam listeleri).
- `data/extras.js` – `COMPREHENSIVE_DICT`, `READING_VOCAB_EXTENSIONS`.
- `data/enrich.js` – `WORD_ENRICH`: anlam anlam açıklamalar, örnek çevirileri ve kullanım notları; yüklenince `allWords` içindeki aynı kelimelerin üzerine yazılır. Alan açıklaması dosyanın başında.
- `data/grammar.js` – Gramer öğrenme alanı: `GRAMMAR_PLUS` (mevcut konulara özet, ipucu kelimeler, Türkçe farkı, incelikler, ek hatalar, mini test, ilgili konular) ve `GRAMMAR_NEW` (yeni konular). `index.html` yüklenirken `grammarTopicsData`'ya ekler; alan açıklaması dosyanın başında. Konu bitirme / ilerleme takibi yoktur (kullanıcı isteği: başvuru ve tekrar alanı); yalnız son açılan konu `voxlearn_grammar_last_v1` anahtarında tutulur.
- `data/grammar-practice.js` – Gramer pratik verisi: `GRAMMAR_PRODUCE` (konu başına hedef yapı düzenli ifadesi + Türkçeden çeviri alıştırması), `GRAMMAR_ERROR_RULES` (genel hata kuralları), `GRAMMAR_LISTEN` (Dinle-Ayırt çiftleri), `GRAMMAR_EXERCISE_LINKS` (Fiil Çekimi / Hata Avcısı sorularının konu eşlemesi), `GRAMMAR_DETECT` (Okuma Labı gramer gözlüğü). Düzenli ifadelerde `{V3}`, `{V2}`, `{VING}`, `{V2only}`, `{V3only}` yer tutucuları `irregularVerbsData`'dan çalışma anında doldurulur. Kural ekleyince doğruluk testi: kabul edilen her çeviri hedef yapıyı bulmalı ve hiçbir hata kuralına takılmamalı; `allWords` örnek cümlelerinde hata kuralı tetiklenmemeli.
- `data/ex-tr.js` – `EX_TR`: kelime kartı örnek cümlelerinin Türkçe çevirisi. ÜRETİLEN dosya; elle düzenleme, `tools/content.py apply` kullan. Her çeviri İngilizce cümlenin parmak iziyle (`vxHash`) saklanır; cümle değişirse çeviri gösterilmez. `words.js`'ten sonra, `enrich.js`'ten önce yüklenir (enrich önceliklidir).
- `tools/content.py` – içerik aracı (site yüklemez). `python3 tools/content.py check` tüm veriyi denetler ve kapsamı yazar; `apply FIX.json EXTR.tsv` bir partiyi seviye dosyalarına ve `ex-tr.js`'e uygular. `words-add YENI.txt` yeni kelime ekler (satır biçimi fonksiyonun açıklamasında; örnekte hedef kelime `*...*` arasına yazılır, çeviri `ex-tr.js`'e otomatik girer). İçerik değişikliğinden sonra `check` 0 hata vermeden yayınlama.
- `data/patterns.js` – `WORD_PATTERNS`: kelime kartının arkasındaki "Kalıp" satırı (to V1 / V-ing / edat).
- `tw.css` – önceden derlenmiş Tailwind CSS (CDN çalışma zamanı kaldırıldı).
- `icons/` – ana ekran simgeleri (`apple-touch-icon.png` iPhone için, `icon-192.png` / `icon-512.png` manifest için). Simge değişirse üçünü birlikte güncelle.
- `sw.js` – service worker (önce önbellek / cache-first: site telefondaki kopyadan, ağı beklemeden açılır). **Her yayında `CACHE_NAME` sürümünü artır; artırmazsan kullanıcılar yeni sürümü hiç almaz.** Yeni sürüm kurulumda dosyaları baştan indirir, kullanıcı bir sonraki açılışta görür; istisna `VERSIONED_ASSETS`'teki seviye dosyaları ve `ex-tr.js`: bunlar yalnız parmak izi değiştiyse iner. Parmak izlerini `tools/content.py` kendisi yazar (`check` eskiyse hata verir; elle düzeltmek için `python3 tools/content.py sw-hash`). Dosya eklersen `ASSETS_TO_CACHE`'e ekle.

## ÖNEMLİ: Tailwind sınıfı ekledikten sonra tw.css'i yeniden üret
`index.html`, `js/*.js` veya `data/*.js` içinde daha önce kullanılmamış bir Tailwind sınıfı (ör. `bg-teal-700`, `mt-[13px]`) kullanırsan o sınıf `tw.css`'te yoktur ve görünmez. Değişiklikten sonra çalıştır:

```bash
npx tailwindcss@3.4.17 -c tailwind.config.js -i tailwind.input.css -o tw.css
```

Sınıf adını JS'te parça parça birleştiriyorsan (`bg-${renk}-500`), olası tam adları `tailwind.config.js` içindeki `safelist`'e ekle.

`<head>` sırası `css/base.css` → `tw.css` → `css/site.css`; değiştirme.

## Kayıtlar
Tüm kullanıcı verisi `localStorage`'da `voxlearn_` / `vox_` önekli anahtarlarda durur. Yedek (v4) bu anahtarların tamamını `storage` alanına yazar; yeni anahtar eklerken bu öneklerden birini kullan ki yedeğe girsin.
