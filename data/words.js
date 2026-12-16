/* VoxLearn - ana kelime listesi (allWords). index.html bunu seviye dosyalarından (data/words/a1.js ...
 * c1.js) SONRA, ana betiklerden önce yükler. Kelimeleri bu dosyada değil, tools/content.py ile seviye
 * dosyalarında değiştir. Sıra: kelimeye göre alfabetik (büyük/küçük harf farkı gözetilmez).
 */
const allWords = ['A1', 'A2', 'B1', 'B2', 'C1']
  .flatMap((lvl) => (globalThis.VX_WORDS && globalThis.VX_WORDS[lvl]) || [])
  .sort((a, b) => {
    const x = a.w.toLowerCase(), y = b.w.toLowerCase();
    return x < y ? -1 : x > y ? 1 : 0;
  });
delete globalThis.VX_WORDS;
