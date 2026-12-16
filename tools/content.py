#!/usr/bin/env python3
"""VoxLearn içerik aracı (site bunu yüklemez; yalnız geliştirme için).

  python3 tools/content.py check                 -> tüm veri dosyalarını denetler (hata varsa çıkış kodu 1)
  python3 tools/content.py apply FIX.json EXTR.tsv -> bir içerik partisini uygular, sonra check çalıştırır
  python3 tools/content.py reading-add NEW.json    -> data/reading.js'e yeni okuma metinleri ekler (doğru şık ilk sırada yazılır)
  python3 tools/content.py words-add YENI.txt      -> yeni kelimeler ekler (satır biçimi words_add açıklamasında)
  python3 tools/content.py sw-hash                 -> sw.js'teki kelime dosyası parmak izlerini günceller

Kelimeler data/words/a1.js ... c1.js dosyalarında seviye seviye durur; data/words.js bunları birleştirip
allWords'ü kurar. Kelime dosyalarını bu araç yazar ve sw.js'teki parmak izlerini kendisi günceller; böylece
bir yayında yalnız değişen seviye dosyası yeniden iner. Dosyayı elle düzenlersen `sw-hash` çalıştır.

FIX.json  : {"kelime": {"tr": "...", "ex": "...", "cloze_sent": "...", "cloze_word": "..."}}
            Her düzeltmede "_old" alanı varsa ({"tr": "eski"}) eski değer tutmuyorsa parti reddedilir.
EXTR.tsv  : kelime<TAB>örnek cümlenin Türkçesi   (data/ex-tr.js'e yazılır; mevcut çeviri varsa üzerine yazar)

data/ex-tr.js her çeviriyi İngilizce cümlenin parmak iziyle (vxHash) saklar; cümle sonradan değişirse
çeviri sitede gösterilmez ve check bunu hata olarak bildirir.
"""
import json, re, sys, os, hashlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORDS = os.path.join(ROOT, 'data', 'words.js')          # birleştirici: seviye dosyalarından allWords kurar
WORDS_DIR = os.path.join(ROOT, 'data', 'words')         # kelimeler seviye seviye: a1.js ... c1.js
WORD_LEVELS = ('A1', 'A2', 'B1', 'B2', 'C1')
SW = os.path.join(ROOT, 'sw.js')
EXTR = os.path.join(ROOT, 'data', 'ex-tr.js')
ENRICH = os.path.join(ROOT, 'data', 'enrich.js')
PATTERNS = os.path.join(ROOT, 'data', 'patterns.js')


def vx_hash(s):
    """FNV-1a 32 bit, kod noktaları üzerinden; data/ex-tr.js içindeki vxHash ile aynı."""
    h = 0x811c9dc5
    for ch in s:
        h ^= ord(ch)
        h = (h * 0x01000193) & 0xffffffff
    return base36(h)


def base36(n):
    d = '0123456789abcdefghijklmnopqrstuvwxyz'
    out = ''
    while True:
        n, r = divmod(n, 36)
        out = d[r] + out
        if n == 0:
            return out


# ---------- okuma / yazma ----------
def word_file(lvl):
    return os.path.join(WORDS_DIR, lvl.lower() + '.js')


def word_file_head(lvl):
    return (f'/* VoxLearn - {lvl} kelimeleri. ÜRETİLEN DOSYA: elle değil, tools/content.py ile güncelle.\n'
            f' * data/words.js bütün seviyeleri birleştirip allWords dizisini kurar. */\n'
            f'(globalThis.VX_WORDS = globalThis.VX_WORDS || {{}}).{lvl} = ')


def file_hash(path):
    return hashlib.sha256(open(path, 'rb').read()).hexdigest()[:16]


def load_words():
    """Seviye dosyalarındaki bütün kelimeler, words.js'in kurduğu sırayla (alfabetik)."""
    words = []
    for lvl in WORD_LEVELS:
        s = open(word_file(lvl), encoding='utf-8').read()
        words += json.loads(s[s.index('['):s.rindex(']') + 1])
    words.sort(key=lambda x: x['w'].lower())
    return words


def save_words(words):
    """Kelimeleri seviyelerine göre dosyalara yazar ve sw.js'teki parmak izlerini günceller.
    Yalnız içeriği değişen seviye dosyası yeniden yazılır (kullanıcı da yalnız onu yeniden indirir)."""
    words = sorted(words, key=lambda x: x['w'].lower())
    for w in words:
        if w.get('lvl') not in WORD_LEVELS:
            sys.exit(f'kelime seviyesi tanınmıyor: {w.get("w")} {w.get("lvl")}')
    for lvl in WORD_LEVELS:
        text = word_file_head(lvl) + json.dumps([w for w in words if w['lvl'] == lvl], ensure_ascii=False) + ';\n'
        path = word_file(lvl)
        if not os.path.exists(path) or open(path, encoding='utf-8').read() != text:
            open(path, 'w', encoding='utf-8').write(text)
    update_sw_hashes()


# sw.js VERSIONED_ASSETS satırları: './data/words/a1.js': '<parmak izi>' ve './data/ex-tr.js': '...'
SW_HASH_RE = re.compile(r"('\./(data/words/(?:a1|a2|b1|b2|c1)\.js|data/ex-tr\.js)': ')([0-9a-f]*)(')")
VERSIONED_FILES = [f'data/words/{l.lower()}.js' for l in WORD_LEVELS] + ['data/ex-tr.js']


def update_sw_hashes():
    s = open(SW, encoding='utf-8').read()
    t = SW_HASH_RE.sub(lambda m: m.group(1) + file_hash(os.path.join(ROOT, m.group(2))) + m.group(4), s)
    if t != s:
        open(SW, 'w', encoding='utf-8').write(t)


EXTR_HEAD = '''/* VoxLearn - kelime kartı örnek cümlelerinin Türkçe çevirileri.
 * ÜRETİLEN DOSYA: elle değil, `python3 tools/content.py apply ...` ile güncelle.
 * Biçim: "kelime": ["İngilizce cümlenin parmak izi", "Türkçe çeviri"].
 * Parmak izi tutmazsa (cümle değişmişse) çeviri gösterilmez. enrich.js bundan sonra yüklenir ve önceliklidir.
 */
function vxHash(s) {
  let h = 0x811c9dc5;
  for (const ch of s) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(36);
}
const EX_TR = {
'''
EXTR_TAIL = '''};

(function applyExampleTranslations() {
  if (typeof allWords === 'undefined') return;
  for (const w of allWords) {
    const e = EX_TR[w.w];
    if (e && !w.exTr && w.ex && e[0] === vxHash(w.ex)) w.exTr = e[1];
  }
})();
'''


def load_extr():
    if not os.path.exists(EXTR):
        return {}
    s = open(EXTR, encoding='utf-8').read()
    body = s[s.index('const EX_TR = {') + len('const EX_TR = {'):s.index('\n};')]
    return json.loads('{' + body.strip().rstrip(',') + '}') if body.strip() else {}


def save_extr(d, order):
    lines = []
    for w in order:
        if w in d:
            lines.append(json.dumps(w, ensure_ascii=False) + ': ' + json.dumps(d[w], ensure_ascii=False))
    open(EXTR, 'w', encoding='utf-8').write(EXTR_HEAD + ',\n'.join(lines) + '\n' + EXTR_TAIL)
    update_sw_hashes()


def enrich_keys():
    s = open(ENRICH, encoding='utf-8').read()
    return set(re.findall(r'^  "([^"]+)": \{', s, re.M))


def js_object_keys(path, var):
    s = open(path, encoding='utf-8').read()
    start = s.index(var)
    return set(re.findall(r'^\s*["\']?([^"\'\n:]+?)["\']?\s*:', s[start:], re.M))


# ---------- denetim ----------
TR_UPPER_OK = re.compile(r'^[\"“\'‘(¿¡0-9A-ZÇĞİÖŞÜÂÎÛ]')
WORD_RE = re.compile(r"[A-Za-zÇĞİÖŞÜçğıöşüâîû']+")


# IPA: ABD yazımı (l r ɝ ɚ ɛ ʌ), uzunluk işareti yok, tek söyleniş
IPA_BAD = r'[ɫɹːɜ;|()~]|e(?!ɪ)'


def check(verbose=True):
    errors, warns = [], []
    words = load_words()
    by = {}
    for w in words:
        k = w.get('w')
        if k in by:
            errors.append(f'words: yinelenen kelime "{k}"')
        by[k] = w
        for f in ('pos', 'lvl', 'tr', 'ex', 'cloze_sent', 'cloze_word'):
            if not str(w.get(f, '')).strip():
                errors.append(f'words: "{k}" alanı boş: {f}')
        cs, cw, ex = w.get('cloze_sent', ''), w.get('cloze_word', ''), w.get('ex', '')
        if cs.count('___') != 1:
            errors.append(f'words: "{k}" cloze_sent içinde tam bir ___ olmalı')
        elif cs.replace('___', cw) != ex:
            warns.append(f'words: "{k}" cloze_sent + cloze_word örnek cümleyi vermiyor')
        if '  ' in ex or ex != ex.strip():
            errors.append(f'words: "{k}" örnek cümlede fazla boşluk')
        ipa = w.get('ipa', '')
        if ipa and (not re.fullmatch(r'/[^/,]+/', ipa) or re.search(IPA_BAD, ipa)):
            errors.append(f'words: "{k}" ipa ABD yazımına uymuyor (tek /.../; ɫ ɹ ː ɜ e yok): {ipa}')

    for lvl in WORD_LEVELS:
        path = word_file(lvl)
        s = open(path, encoding='utf-8').read()
        if not s.startswith(word_file_head(lvl)) or not s.endswith('];\n'):
            errors.append(f'words: {os.path.relpath(path, ROOT)} başı ya da sonu bozuk (elle düzenlendi mi?)')
        for w in json.loads(s[s.index('['):s.rindex(']') + 1]):
            if w.get('lvl') != lvl:
                errors.append(f'words: "{w.get("w")}" {lvl} dosyasında ama seviyesi {w.get("lvl")}')
    sw = open(SW, encoding='utf-8').read()
    found = {m.group(2): m.group(3) for m in SW_HASH_RE.finditer(sw)}
    for rel in VERSIONED_FILES:
        if rel not in found:
            errors.append(f'sw.js: {rel} parmak izi satırı yok')
        elif found[rel] != file_hash(os.path.join(ROOT, rel)):
            errors.append(f'sw.js: {rel} parmak izi eski; `python3 tools/content.py sw-hash` çalıştır')

    ek = enrich_keys()
    for k in ek:
        if k not in by:
            errors.append(f'enrich: "{k}" allWords içinde yok')

    extr = load_extr()
    for k, v in extr.items():
        if k not in by:
            errors.append(f'ex-tr: "{k}" allWords içinde yok'); continue
        if not (isinstance(v, list) and len(v) == 2):
            errors.append(f'ex-tr: "{k}" biçim hatalı'); continue
        h, t = v
        ex = by[k]['ex']
        if h != vx_hash(ex):
            errors.append(f'ex-tr: "{k}" örnek cümle değişmiş, çeviri eski kaldı')
        if not t or t != t.strip() or '  ' in t:
            errors.append(f'ex-tr: "{k}" boş ya da fazla boşluklu çeviri')
            continue
        if not TR_UPPER_OK.match(t):
            errors.append(f'ex-tr: "{k}" çeviri büyük harfle başlamıyor: {t}')
        end_en, end_tr = ex.rstrip('"\'”’)')[-1:], t.rstrip('"\'”’)')[-1:]
        if end_en in '?!' and end_tr != end_en:
            errors.append(f'ex-tr: "{k}" noktalama uyuşmuyor ({end_en}): {t}')
        if end_tr not in '.?!…':
            errors.append(f'ex-tr: "{k}" çeviri noktalama ile bitmiyor: {t}')
        if t == ex:
            errors.append(f'ex-tr: "{k}" çeviri İngilizceyle aynı')
        en_tokens = {x.lower() for x in WORD_RE.findall(ex) if len(x) > 3}
        tr_tokens = [x.lower() for x in WORD_RE.findall(t)]
        if tr_tokens:
            same = sum(1 for x in tr_tokens if x in en_tokens)
            if same / len(tr_tokens) > 0.4:
                warns.append(f'ex-tr: "{k}" çeviri İngilizce kalmış olabilir: {t}')

    # data/senses.js (elle yazılır; node ile okunur)
    senses_path = os.path.join(ROOT, 'data', 'senses.js')
    if os.path.exists(senses_path):
        import subprocess
        js = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
              "vm.runInContext(fs.readFileSync(process.argv[1],'utf8').replace(/^const /gm,'var '),c);"
              "process.stdout.write(JSON.stringify(c.WORD_SENSES))")
        try:
            out = subprocess.run(['node', '-e', js, senses_path], capture_output=True, text=True, check=True).stdout
            ws = json.loads(out)
        except Exception as e:
            errors.append(f'senses: dosya okunamadı ({e})'); ws = {}
        for k, v in ws.items():
            if k not in by:
                errors.append(f'senses: "{k}" allWords içinde yok'); continue
            if k in ek:
                warns.append(f'senses: "{k}" enrich.js içinde de var; enrich öncelikli olduğu için bu kayıt kullanılmaz')
            ss = v.get('senses') or []
            if len(ss) < 2:
                errors.append(f'senses: "{k}" en az iki anlam olmalı')
            for i, s in enumerate(ss, 1):
                for f in ('p', 'tr', 'd', 'ex', 'exTr'):
                    if not str(s.get(f, '')).strip():
                        errors.append(f'senses: "{k}" {i}. anlamda {f} boş')
                t, ex = s.get('exTr', ''), s.get('ex', '')
                if t and not TR_UPPER_OK.match(t):
                    errors.append(f'senses: "{k}" {i}. çeviri büyük harfle başlamıyor: {t}')
                if t and t.rstrip('"\'”’)')[-1:] not in '.?!…':
                    errors.append(f'senses: "{k}" {i}. çeviri noktalama ile bitmiyor: {t}')
                if ex and ex.rstrip('"\'”’)')[-1:] in '?!' and t.rstrip('"\'”’)')[-1:] != ex.rstrip('"\'”’)')[-1:]:
                    errors.append(f'senses: "{k}" {i}. noktalama uyuşmuyor: {t}')
                if ex and ex[0].islower():
                    errors.append(f'senses: "{k}" {i}. İngilizce örnek küçük harfle başlıyor')
        if verbose:
            print(f'Anlam listesi: senses.js {len(ws)} kelime, enrich.js {len(ek)} kelime')

    # data/reading.js: okuma metinleri ve soruları
    reading_path = os.path.join(ROOT, 'data', 'reading.js')
    if os.path.exists(reading_path):
        import subprocess
        js = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
              "vm.runInContext(fs.readFileSync(process.argv[1],'utf8').replace(/^const /gm,'var '),c);"
              "process.stdout.write(JSON.stringify(c.READING_PRESETS))")
        try:
            rp = json.loads(subprocess.run(['node', '-e', js, reading_path], capture_output=True, text=True, check=True).stdout)
        except Exception as e:
            errors.append(f'reading: dosya okunamadı ({e})'); rp = []
        seen_ids, dist, nq = set(), {L: 0 for L in 'ABCD'}, 0
        order = ['A1', 'A2', 'B1', 'B2', 'C1']
        last = -1
        for p in rp:
            pid = p.get('id', '?')
            if pid in seen_ids: errors.append(f'reading: yinelenen id {pid}')
            seen_ids.add(pid)
            if p.get('level') not in order:
                errors.append(f'reading: {pid} geçersiz seviye'); continue
            if order.index(p['level']) < last: errors.append(f'reading: {pid} seviye sırası bozuk')
            last = order.index(p['level'])
            for f in ('shortTitle', 'levelBadge', 'title', 'text'):
                if not str(p.get(f, '')).strip(): errors.append(f'reading: {pid} {f} boş')
            qs = p.get('questions') or []
            if len(qs) < 2: errors.append(f'reading: {pid} en az iki soru olmalı')
            for q in qs:
                nq += 1
                keys = [o.get('key') for o in q.get('options', [])]
                if keys != list('ABCD'): errors.append(f'reading: {pid} soru {q.get("id")} şıkları A-D olmalı')
                texts = [o.get('text', '').strip() for o in q.get('options', [])]
                if len(set(texts)) != len(texts) or not all(texts): errors.append(f'reading: {pid} soru {q.get("id")} boş ya da aynı şık var')
                if q.get('answer') not in 'ABCD' or not q.get('answer'): errors.append(f'reading: {pid} soru {q.get("id")} cevap geçersiz')
                else: dist[q['answer']] += 1
                ex = q.get('explanation', '')
                if not ex.strip(): errors.append(f'reading: {pid} soru {q.get("id")} açıklama boş')
                if re.search(r"\b[A-D] (şık|seçene)|\b[A-D]['’]dır", ex): errors.append(f'reading: {pid} soru {q.get("id")} açıklamada şık harfi var (şık yeri değişince yanlış olur)')
                if not str(q.get('prompt', '')).strip(): errors.append(f'reading: {pid} soru {q.get("id")} soru metni boş')
        if nq and max(dist.values()) / nq > 0.35:
            warns.append(f'reading: doğru şık dağılımı dengesiz {dist}')
        if verbose:
            from collections import Counter
            lv = Counter(p.get('level') for p in rp)
            print(f'Okuma: {len(rp)} metin, {nq} soru ' + ' '.join(f'{k} {lv[k]}' for k in order) + f' | doğru şık dağılımı {dist}')

    # data/idioms.js: deyimler
    idioms_path = os.path.join(ROOT, 'data', 'idioms.js')
    if os.path.exists(idioms_path):
        import subprocess
        js = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
              "vm.runInContext(fs.readFileSync(process.argv[1],'utf8').replace(/^const /gm,'var '),c);"
              "process.stdout.write(JSON.stringify(c.IDIOMS_DATA))")
        try:
            idi = json.loads(subprocess.run(['node', '-e', js, idioms_path], capture_output=True, text=True, check=True).stdout)
        except Exception as e:
            errors.append(f'idioms: dosya okunamadı ({e})'); idi = []
        groups = {'cesaret', 'zaman', 'iletisim', 'para', 'şans'}
        ids_seen, names_seen = set(), set()
        for it in idi:
            i = it.get('id')
            if i in ids_seen: errors.append(f'idioms: yinelenen id {i}')
            ids_seen.add(i)
            nm = str(it.get('idiom', '')).lower().strip()
            if nm in names_seen: errors.append(f'idioms: yinelenen deyim "{nm}"')
            names_seen.add(nm)
            for f in ('idiom', 'literal', 'meaning', 'origin', 'example', 'exampleTr', 'category'):
                if not str(it.get(f, '')).strip(): errors.append(f'idioms: {i} {f} boş')
            if it.get('group') not in groups: errors.append(f'idioms: {i} geçersiz grup {it.get("group")}')
        if verbose:
            from collections import Counter
            print(f'Deyim: {len(idi)} ' + str(dict(Counter(x.get("group") for x in idi))))

    # data/patterns.js: kelime kartındaki "Kalıp" satırı
    try:
        import subprocess
        js = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
              "vm.runInContext(fs.readFileSync(process.argv[1],'utf8').replace(/^const /gm,'var '),c);"
              "process.stdout.write(JSON.stringify(c.WORD_PATTERNS))")
        pats = json.loads(subprocess.run(['node', '-e', js, PATTERNS], capture_output=True, text=True, check=True).stdout)
        lower = {k.lower() for k in by}
        orphan = [k for k in pats if k not in lower]
        for k, v in pats.items():
            if not str(v).strip():
                errors.append(f'patterns: "{k}" boş')
        if verbose:
            print(f'Kalıp: {len(pats)} kayıt ({len(pats) - len(orphan)} kelimeye bağlı, {len(orphan)} kayıt listede olmayan anahtarda)')
    except Exception as e:
        errors.append(f'patterns: okunamadı ({e})')

    # kapsam raporu
    n = len(words)
    have = sum(1 for w in words if w['w'] in extr or w['w'] in ek)
    lv = {}
    for w in words:
        a = lv.setdefault(w['lvl'], [0, 0]); a[1] += 1
        if w['w'] in extr or w['w'] in ek:
            a[0] += 1
    if verbose:
        print(f'Örnek cümle çevirisi: {have}/{n}  ' + '  '.join(f'{k} {v[0]}/{v[1]}' for k, v in sorted(lv.items())))
        for x in warns[:40]:
            print('UYARI', x)
        if len(warns) > 40:
            print(f'... {len(warns) - 40} uyarı daha')
        for x in errors:
            print('HATA ', x)
        print(f'{len(errors)} hata, {len(warns)} uyarı')
    return errors, warns


# ---------- parti uygulama ----------
def apply(fix_path, extr_path):
    words = load_words()
    by = {w['w']: w for w in words}
    fixes = json.load(open(fix_path, encoding='utf-8')) if fix_path and fix_path != '-' else {}
    for k, f in fixes.items():
        if k not in by:
            sys.exit(f'FIX: "{k}" yok')
        old = f.pop('_old', {})
        for of, ov in old.items():
            if by[k].get(of) != ov:
                sys.exit(f'FIX: "{k}".{of} beklenen eski değer değil: {by[k].get(of)!r}')
        for fld, val in f.items():
            if fld not in ('tr', 'ex', 'cloze_sent', 'cloze_word', 'colloc', 'syn', 'pos'):
                sys.exit(f'FIX: "{k}" bilinmeyen alan {fld}')
            by[k][fld] = val
        if 'ex' in f and not ('cloze_sent' in f):
            cw = by[k]['cloze_word']
            if f['ex'].count(cw) != 1:
                sys.exit(f'FIX: "{k}" yeni ex için cloze_sent de verilmeli')
            by[k]['cloze_sent'] = f['ex'].replace(cw, '___')
    extr = load_extr()
    ek = enrich_keys()
    added = 0
    if extr_path and extr_path != '-':
        for ln, line in enumerate(open(extr_path, encoding='utf-8'), 1):
            line = line.rstrip('\n')
            if not line.strip():
                continue
            if line.count('\t') != 1:
                sys.exit(f'EXTR satır {ln}: tam bir TAB olmalı: {line}')
            k, t = line.split('\t')
            if k not in by:
                sys.exit(f'EXTR satır {ln}: "{k}" yok')
            if k in ek:
                continue  # enrich.js kendi çevirisini taşıyor
            extr[k] = [vx_hash(by[k]['ex']), t.strip()]
            added += 1
    # düzeltilen cümlelerin eski çevirilerini tazele (aynı metin kalırsa hash güncellenmez -> check yakalar)
    save_words(words)
    save_extr(extr, [w['w'] for w in words])
    print(f'{len(fixes)} düzeltme, {added} çeviri yazıldı')
    errors, _ = check()
    sys.exit(1 if errors else 0)


def reading_add(new_path):
    """Yeni okuma metinlerini data/reading.js'e ekler.
    NEW.json: [{id, level, shortTitle, title, text, questions: [{prompt, options: [doğru, yanlış, yanlış, yanlış], explanation}]}]
    Her sorunun DOĞRU cevabı options listesinin İLK öğesi olarak yazılır; bu komut doğru şıkkı A-D arasında
    dengeli bir yere taşır. Açıklamada şık harfi kullanma."""
    import hashlib, subprocess
    path = os.path.join(ROOT, 'data', 'reading.js')
    src = open(path, encoding='utf-8').read()
    head = src[:src.index('const READING_PRESETS = ') + len('const READING_PRESETS = ')]
    js = ("const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);"
          "vm.runInContext(fs.readFileSync(process.argv[1],'utf8').replace(/^const /gm,'var '),c);"
          "process.stdout.write(JSON.stringify(c.READING_PRESETS))")
    arr = json.loads(subprocess.run(['node', '-e', js, path], capture_output=True, text=True, check=True).stdout)
    badge = {p['level']: p['levelBadge'] for p in arr}
    counts = {L: 0 for L in 'ABCD'}
    for p in arr:
        for q in p['questions']:
            counts[q['answer']] += 1
    ids = {p['id'] for p in arr}
    for n in json.load(open(new_path, encoding='utf-8')):
        if n['id'] in ids:
            sys.exit(f'reading-add: {n["id"]} zaten var')
        qs = []
        for k, q in enumerate(n['questions'], 1):
            if len(q['options']) != 4 or len(set(q['options'])) != 4:
                sys.exit(f'reading-add: {n["id"]} soru {k}: 4 farklı şık olmalı')
            correct, others = q['options'][0], q['options'][1:]
            lo = min(counts.values())
            cands = [L for L in 'ABCD' if counts[L] == lo]
            tgt = cands[int(hashlib.md5((n['id'] + str(k)).encode()).hexdigest(), 16) % len(cands)]
            ti = 'ABCD'.index(tgt)
            opts = others[:ti] + [correct] + others[ti:]
            counts[tgt] += 1
            qs.append({'id': k, 'prompt': q['prompt'], 'options': [{'key': L, 'text': t} for L, t in zip('ABCD', opts)],
                       'answer': tgt, 'explanation': q['explanation']})
        arr.append({'id': n['id'], 'level': n['level'], 'shortTitle': n['shortTitle'],
                    'levelBadge': badge[n['level']], 'title': n['title'], 'text': n['text'], 'questions': qs})
        ids.add(n['id'])
    order = {'A1': 0, 'A2': 1, 'B1': 2, 'B2': 3, 'C1': 4}
    arr.sort(key=lambda p: order[p['level']])
    open(path, 'w', encoding='utf-8').write(head + json.dumps(arr, ensure_ascii=False, indent=2) + ';\n')
    print(f'reading-add: toplam {len(arr)} metin, doğru şık dağılımı {counts}')
    errors, _ = check()
    sys.exit(1 if errors else 0)


WORD_POS = {'noun', 'verb', 'adjective', 'adverb', 'noun, verb', 'adjective, noun', 'adjective, verb',
            'adjective, adverb', 'preposition', 'conjunction', 'phrasal verb', 'verb, noun', 'adverb, preposition'}


def words_add(new_path):
    """Yeni kelimeler. Satır biçimi (| ile ayrılmış, 9 ya da 10 alan):
    kelime | pos | seviye | tr | örnek (*hedef* işaretli) | örnek çevirisi | colloc | syn | ipa | aile (v=.. n=..)
    Hedef kelime örnekte *...* arasına yazılır; cloze_sent / cloze_word bundan üretilir."""
    words = load_words()
    have = {w['w'].lower() for w in words}
    extr = load_extr()
    new = []
    for ln, line in enumerate(open(new_path, encoding='utf-8'), 1):
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        p = [x.strip() for x in line.split('|')]
        if len(p) not in (9, 10):
            sys.exit(f'satır {ln}: {len(p)} alan var: {line}')
        w, pos, lvl, tr, ex, extr_t, colloc, syn, ipa = p[:9]
        pos = {'verb, adjective': 'adjective, verb', 'noun, adjective': 'adjective, noun'}.get(pos, pos)
        if w.lower() in have:
            sys.exit(f'satır {ln}: "{w}" zaten var')
        if pos not in WORD_POS and pos not in {x['pos'] for x in words}:
            sys.exit(f'satır {ln}: pos tanınmıyor: {pos}')
        if lvl not in ('A1', 'A2', 'B1', 'B2', 'C1'):
            sys.exit(f'satır {ln}: seviye: {lvl}')
        if not (re.fullmatch(r'/[^/,]+/', ipa) and len(ipa) > 3) or re.search(IPA_BAD, ipa):
            sys.exit(f'satır {ln}: ipa ABD yazımında tek söyleniş olmalı (ɫ ɹ ː ɜ e yok): {ipa}')
        m = re.fullmatch(r'([^*]*)\*([^*]+)\*([^*]*)', ex)
        if not m:
            sys.exit(f'satır {ln}: örnekte tam bir *hedef* olmalı: {ex}')
        cw = m.group(2)
        stem = w.lower().split()[0][:max(3, len(w.split()[0]) - 3)]
        if not cw.lower().startswith(stem[:3]):
            sys.exit(f'satır {ln}: hedef "{cw}" kelimeye benzemiyor ({w})')
        entry = {'w': w, 'pos': pos, 'lvl': lvl, 'isAwl': False, 'awlSub': 0, 'tr': tr,
                 'ex': m.group(1) + cw + m.group(3), 'ipa': ipa,
                 'cloze_sent': m.group(1) + '___' + m.group(3), 'cloze_word': cw,
                 'colloc': colloc, 'syn': syn}
        if not syn or syn == '-':
            entry.pop('syn')
        if len(p) == 10 and p[9] and p[9] != '-':
            fam = dict(x.split('=') for x in p[9].split())
            if not set(fam) <= {'v', 'n', 'adj', 'adv'} or len(fam) < 2 or w not in fam.values():
                sys.exit(f'satır {ln}: aile hatalı: {p[9]}')
            entry['fam'] = {r: fam[r] for r in ('v', 'n', 'adj', 'adv') if r in fam}
        have.add(w.lower())
        new.append(entry)
        extr[w] = [vx_hash(entry['ex']), extr_t]
    words.extend(new)
    save_words(words)
    save_extr(extr, [w['w'] for w in words])
    print(f'words-add: {len(new)} kelime eklendi, toplam {len(words)}')
    errors, _ = check()
    sys.exit(1 if errors else 0)


if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == 'words-add':
        words_add(sys.argv[2])
    if len(sys.argv) == 3 and sys.argv[1] == 'reading-add':
        reading_add(sys.argv[2])
    if len(sys.argv) >= 2 and sys.argv[1] == 'check':
        e, _ = check()
        sys.exit(1 if e else 0)
    if len(sys.argv) == 2 and sys.argv[1] == 'sw-hash':
        update_sw_hashes()
        sys.exit(0)
    if len(sys.argv) == 4 and sys.argv[1] == 'apply':
        apply(sys.argv[2], sys.argv[3])
    print(__doc__)
    sys.exit(2)
