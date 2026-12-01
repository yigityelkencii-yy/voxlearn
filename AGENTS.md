# VoxLearn – çalışma notları (yapay zekâ editörleri ve geliştiriciler için)

Statik bir PWA. GitHub Pages `main` dalından yayınlar; derleme adımı yoktur, tek istisna aşağıdaki CSS.

## Dosyalar
- `index.html` – arayüz ve tüm uygulama mantığı (tek `<script>` bloğu).
- `data/words.js` – `allWords` (3.750 kelime). `index.html` bunu ana betikten önce yükler.
- `data/extras.js` – `COMPREHENSIVE_DICT`, `READING_VOCAB_EXTENSIONS`, `IDIOMS_DATA`.
- `data/enrich.js` – `WORD_ENRICH`: anlam anlam açıklamalar, örnek çevirileri ve kullanım notları; yüklenince `allWords` içindeki aynı kelimelerin üzerine yazılır. Alan açıklaması dosyanın başında.
- `data/grammar.js` – Gramer öğrenme alanı: `GRAMMAR_PLUS` (mevcut konulara özet, ipucu kelimeler, Türkçe farkı, incelikler, ek hatalar, mini test, ilgili konular) ve `GRAMMAR_NEW` (yeni konular). `index.html` yüklenirken `grammarTopicsData`'ya ekler; alan açıklaması dosyanın başında. Konu bitirme / ilerleme takibi yoktur (kullanıcı isteği: başvuru ve tekrar alanı); yalnız son açılan konu `voxlearn_grammar_last_v1` anahtarında tutulur.
- `data/grammar-practice.js` – Gramer pratik verisi: `GRAMMAR_PRODUCE` (konu başına hedef yapı düzenli ifadesi + Türkçeden çeviri alıştırması), `GRAMMAR_ERROR_RULES` (genel hata kuralları), `GRAMMAR_LISTEN` (Dinle-Ayırt çiftleri), `GRAMMAR_EXERCISE_LINKS` (Fiil Çekimi / Hata Avcısı sorularının konu eşlemesi), `GRAMMAR_DETECT` (Okuma Labı gramer gözlüğü). Düzenli ifadelerde `{V3}`, `{V2}`, `{VING}`, `{V2only}`, `{V3only}` yer tutucuları `irregularVerbsData`'dan çalışma anında doldurulur. Kural ekleyince doğruluk testi: kabul edilen her çeviri hedef yapıyı bulmalı ve hiçbir hata kuralına takılmamalı; `allWords` örnek cümlelerinde hata kuralı tetiklenmemeli.
- `data/ex-tr.js` – `EX_TR`: kelime kartı örnek cümlelerinin Türkçe çevirisi. ÜRETİLEN dosya; elle düzenleme, `tools/content.py apply` kullan. Her çeviri İngilizce cümlenin parmak iziyle (`vxHash`) saklanır; cümle değişirse çeviri gösterilmez. `words.js`'ten sonra, `enrich.js`'ten önce yüklenir (enrich önceliklidir).
- `tools/content.py` – içerik aracı (site yüklemez). `python3 tools/content.py check` tüm veriyi denetler ve kapsamı yazar; `apply FIX.json EXTR.tsv` bir partiyi `words.js` ve `ex-tr.js`'e uygular. `words-add YENI.txt` yeni kelime ekler (satır biçimi fonksiyonun açıklamasında; örnekte hedef kelime `*...*` arasına yazılır, çeviri `ex-tr.js`'e otomatik girer). İçerik değişikliğinden sonra `check` 0 hata vermeden yayınlama.
- `data/patterns.js` – `WORD_PATTERNS`: kelime kartının arkasındaki "Kalıp" satırı (to V1 / V-ing / edat).
- `tw.css` – önceden derlenmiş Tailwind CSS (CDN çalışma zamanı kaldırıldı).
- `sw.js` – service worker (network-first). Dosya eklersen `ASSETS_TO_CACHE`'e ekle, her yayında `CACHE_NAME` sürümünü artır.

## ÖNEMLİ: Tailwind sınıfı ekledikten sonra tw.css'i yeniden üret
`index.html` veya `data/*.js` içinde daha önce kullanılmamış bir Tailwind sınıfı (ör. `bg-teal-700`, `mt-[13px]`) kullanırsan o sınıf `tw.css`'te yoktur ve görünmez. Değişiklikten sonra çalıştır:

```bash
npx tailwindcss@3.4.17 -c tailwind.config.js -i tailwind.input.css -o tw.css
```

Sınıf adını JS'te parça parça birleştiriyorsan (`bg-${renk}-500`), olası tam adları `tailwind.config.js` içindeki `safelist`'e ekle.

`tw.css` bağlantısı `<head>` içinde özel `<style>` bloğundan SONRA gelmelidir; sırayı değiştirme.

## Kayıtlar
Tüm kullanıcı verisi `localStorage`'da `voxlearn_` / `vox_` önekli anahtarlarda durur. Yedek (v4) bu anahtarların tamamını `storage` alanına yazar; yeni anahtar eklerken bu öneklerden birini kullan ki yedeğe girsin.
