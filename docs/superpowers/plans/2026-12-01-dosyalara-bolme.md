# index.html'i Dosyalara Bölme — Uygulama Planı

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `index.html` içindeki stil ve betik bloklarını, kullanıcıya görünür hiçbir değişiklik olmadan ayrı CSS/JS dosyalarına taşımak.

**Architecture:** Statik PWA, derlemesiz. Bölme, satır aralıklarını kesen tek seferlik bir Python betiğiyle yapılır; böylece taşınan metin bayt bayt aynı kalır ve bir birleştirme denetimiyle kanıtlanır. JS dosyaları klasik `<script src>` olarak yüklenir (modül değil), çünkü HTML'deki `onclick="fn()"` bağları global fonksiyonlara dayanıyor; klasik betiklerde üst düzey `function`/`const`/`let` tanımları betikler arasında paylaşılır.

**Tech Stack:** HTML/CSS/JS (çatısız), Tailwind 3.4.17 CLI (yalnız `tw.css` için), Python 3 (araç), yerel önizleme sunucusu `voxlearn` (`.claude/launch.json`, port 8765).

**Spec:** `docs/superpowers/specs/2026-12-01-dosyalara-bolme-design.md`

## Global Constraints
- Derleme adımı eklenmez; GitHub Pages `main`'den yayınlamaya devam eder.
- Görünüm ve davranış değişmez; `localStorage` anahtarları (`voxlearn_` / `vox_`) dokunulmaz.
- CSS sırası: `css/base.css` → `tw.css` → `css/site.css`.
- `<head>`'deki tema satırı (`index.html:12`) satır içi kalır.
- Yeni her dosya `sw.js` `ASSETS_TO_CACHE`'e girer; `CACHE_NAME` bir artırılır (şu an `voxlearn-cache-v71` → `v72`).
- `tailwind.config.js` `content` listesine `'./js/*.js'` eklenir.
- `python3 tools/content.py check` 0 hata vermeli.

## Review Focus
1. Bir dosyanın yüklenirken çalışan üst düzey kodu, sonraki dosyada tanımlı bir fonksiyon/`const` kullanırsa `ReferenceError` verir → beklenen: konsolda hiç hata yok (Task 1 duman testi, her task sonunda).
2. Yalnızca bir etkileşimde (sözlük açma, okuma metni seçme, gramer konusu açma) çağrılan kod → beklenen: bu etkileşimler hatasız çalışır (duman testindeki etkileşim adımları).
3. Service worker eski önbellekten eski `index.html`'i sunarken yeni JS dosyalarının bulunmaması → beklenen: `CACHE_NAME` artışı sonrası çevrimdışı açılış çalışır (Task 4).
4. Sadece taşınan JS dosyalarında geçen Tailwind sınıflarının `tw.css`'ten düşmesi → beklenen: yeniden üretilen `tw.css` öncekinin tüm sınıflarını içerir (Task 4 karşılaştırması).
5. Koyu tema ilk karede yanıp sönmesi (CSS dışa alınınca) → beklenen: koyu temayla yenilemede açık zemin görünmez (Task 2 doğrulaması).

---

### Task 1: Duman testi ve taban çizgisi

**Files:**
- Create: `tools/smoke.js` — tarayıcı konsolunda/önizleme `javascript_exec` ile çalıştırılan denetim betiği.

**Interfaces:**
- Produces: `await vxSmoke()` → `{ errors: string[], visited: string[] }`. Sonraki tüm task'ler bunu çalıştırır; başarı ölçütü `errors.length === 0` ve `visited` 9 öğe.

- [ ] **Step 1:** `tools/smoke.js` yaz. `window.onerror` + `unhandledrejection` + `console.error` yakalayıcı kurar; sırayla `switchTab` ile şu bölümleri açar: `today`, kelimeler (flashcards), tekrar, okuma, gramer, pratik, ilerleme; `openPureDictionary()` çağırıp kapatır; `toggleVxTheme()` iki kez çağırır; her adım arasında 300 ms bekler; okuma bölümünde ilk metni seçer, gramerde ilk konuyu açar. Bölüm kimliklerini `index.html`'deki `switchTab(` çağrılarından al.
- [ ] **Step 2:** Bölmeden ÖNCE çalıştır (önizleme sunucusu, SW kaydı silinmiş, önbellek atlanmış). Beklenen: `errors: []`, `visited` 9 öğe. Bu taban çizgisi; hata varsa bölmeden önce kaydedilir ve sonrakilerle kıyaslanır.
- [ ] **Step 3:** Commit: `git add tools/smoke.js && git commit -m "Araç: tarayıcı duman testi"`

### Task 2: CSS'i dışarı al

**Files:**
- Create: `css/base.css` (şu an `index.html:17-369`, ilk `<style>` bloğunun içi), `css/site.css` (`index.html:374-771`, ikinci bloğun içi)
- Modify: `index.html:16-373` — iki `<style>` bloğu `<link rel="stylesheet" href="css/base.css">` ve `<link rel="stylesheet" href="css/site.css">` olur; `tw.css` bağlantısı arada kalır.

- [ ] **Step 1:** Kesmeyi Python ile yap (satır aralığı, içerik bayt bayt aynı). Satır numaralarını kesmeden önce `grep -n "<style\|</style>" index.html` ile yeniden doğrula.
- [ ] **Step 2:** Denetim: `css/base.css + css/site.css` içeriği, eski dosyadaki iki blok içeriğiyle birebir aynı (`git show HEAD:index.html` üzerinden Python karşılaştırması `True` yazmalı).
- [ ] **Step 3:** `vxSmoke()` → `errors: []`. Açık ve koyu temada ekran görüntüsü al, Task 1 öncesiyle aynı görünmeli; koyu temada yenilemede açık zemin yanıp sönmemeli.
- [ ] **Step 4:** Commit: `CSS index.html'den css/ altına taşındı`

### Task 3: JS'i bölümlere ayır

**Files:**
- Create: `js/core.js`, `js/nav.js`, `js/kelimeler.js`, `js/okuma.js`, `js/gramer.js`, `js/pratik.js`, `js/ilerleme.js`, `js/baslat.js`
- Create (tek seferlik, commit edilmez): `scratchpad/split_js.py`
- Modify: `index.html` — ana satır içi `<script>` (şu an ~3783–22677) yerine 8 `<script src="js/...">` satırı, aynı sırayla, `data/*.js`'ten sonra.

**Interfaces:**
- Consumes: `vxSmoke()` (Task 1).
- Produces: dosya sırası yukarıdaki listeyle aynı; `js/baslat.js` en sonda ve yalnızca açılış çağrılarını içerir (`loadVxTheme(); loadCustomWords(); loadVoiceAccent(); loadMemory(); initParallaxTilt(); initCardInteractiveSwipe(); setLevelFilter(activeLevelFilter); switchTab('today', true);` — şu an "INITIAL STARTUP" işaretinin altında).

- [ ] **Step 1:** `split_js.py` yaz: betik içeriğini `// ====` bölüm işaretlerinde keser, her bölümü şu eşlemeye göre bir dosyaya ekler (işaretler arası sırayı bozmadan, yani her dosya ardışık bölümlerden oluşur ya da dosyalar arası sıra orijinal sırayı izler): bellek/seri/ses/toast/odak/yerleşim testi → `core.js`; TAB SWITCHER, WORKSPACE NAVIGATION, KEYBOARD NAVIGATION → `nav.js`; FLASHCARDS…DICTIONARY, CUSTOM WORD BOOK, LEITNER → `kelimeler.js`; okuma/yazma → `okuma.js`; GRAMMAR…VERB FORMS ARENA → `gramer.js`; MOCK EXAM, DICTATION, MISTAKE VAULT, BLITZ → `pratik.js`; TODAY & PROGRESS, HEATMAP, BACKUP → `ilerleme.js`. "INITIAL STARTUP" altındaki 8 satır `baslat.js`'e. **Sıra kuralı:** orijinal sırayı bozan bir taşıma, yükleme anında çalışan kodu kırabilir; eşleme sırayı bozuyorsa bölümü sırayı koruyan komşu dosyada bırak.
- [ ] **Step 2:** Birleştirme denetimi: dosyalar yükleme sırasıyla birleştirildiğinde, orijinal betikten "INITIAL STARTUP" satırları çıkarılıp sona eklenmiş hâliyle aynı olmalı (Step 1 sırayı koruduysa). Python `True` yazmalı; sıra değiştirildiyse denetim, satırların çoklu küme olarak eşitliğini doğrular ve sıra değişikliği commit mesajında listelenir.
- [ ] **Step 3:** `vxSmoke()` → `errors: []`. Hata çıkarsa (ör. `ReferenceError: X is not defined` yükleme sırasında) X'i tanımlayan bölümü kullanıldığı dosyadan önceki dosyaya taşı ya da üst düzey çağrıyı `baslat.js`'e al; tekrar çalıştır.
- [ ] **Step 4:** Commit: `JS index.html'den js/ altına bölümlere ayrılarak taşındı`

### Task 4: Önbellek, Tailwind, belgeler

**Files:**
- Modify: `sw.js:2-18` (`CACHE_NAME` → `voxlearn-cache-v72`; `./css/base.css`, `./css/site.css` ve 8 `./js/*.js` eklenir)
- Modify: `tailwind.config.js:6` (`content: ['./index.html', './data/*.js', './js/*.js']`), açıklama satırı da güncellenir
- Modify: `tw.css` (yeniden üretim), `AGENTS.md` (Dosyalar bölümü: `css/`, `js/` düzeni ve hangi kodun hangi dosyada olduğu)

- [ ] **Step 1:** `tw.css` yeniden üret: `npx tailwindcss@3.4.17 -c tailwind.config.js -i tailwind.input.css -o tw.css --minify`. Eski ve yeni `tw.css`'teki seçici kümelerini Python ile karşılaştır: eskide olup yenide olmayan seçici sayısı 0 olmalı.
- [ ] **Step 2:** SW: yeni sürümü kaydettir, sonra önizlemede çevrimdışı benzetimi yerine `caches.open('voxlearn-cache-v72')` içindeki anahtarların 10 yeni dosyayı içerdiğini doğrula.
- [ ] **Step 3:** `vxSmoke()` → `errors: []`; `python3 tools/content.py check` → `0 hata`.
- [ ] **Step 4:** Commit: `Önbellek v72, Tailwind js/ taraması, AGENTS.md dosya düzeni`. Push kullanıcıya sorulur.
