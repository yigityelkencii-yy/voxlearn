/* VoxLearn duman testi — tarayıcıda, site açıkken çalıştır (konsol ya da önizleme aracı):
 *   const s = document.createElement('script'); s.src = 'tools/smoke.js?' + Date.now(); document.head.append(s);
 *   await new Promise(r => s.onload = r); await vxSmoke();
 * Tüm bölümleri sırayla açar, sözlüğü, bir okuma metnini, bir gramer dersini ve temayı dener;
 * sonuç: { errors: [...], visited: [...] }. Sağlıklı site: errors boş.
 * Not: kullanıcının kayıtlarını değiştirmez (yalnız seçili sekme / tema gibi görünüm tercihleri geri alınır).
 */
async function vxSmoke() {
  const errors = [];
  const visited = [];
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  const onErr = (e) => errors.push('onerror: ' + (e.message || e.error || e));
  const onRej = (e) => errors.push('promise: ' + (e.reason && e.reason.message || e.reason));
  const origConsoleError = console.error;
  console.error = function (...a) { errors.push('console.error: ' + a.map(String).join(' ')); return origConsoleError.apply(this, a); };
  window.addEventListener('error', onErr);
  window.addEventListener('unhandledrejection', onRej);
  const step = async (name, fn) => {
    try { await fn(); visited.push(name); } catch (e) { errors.push(name + ': ' + (e && e.message || e)); }
    await wait(300);
  };
  try {
    const tabs = Object.keys(MODE_METADATA);
    for (const t of tabs) await step('tab:' + t, () => switchTab(t, true));
    await step('dictionary', () => openPureDictionary());
    await step('reading-text', () => { switchTab('reading', true); loadPresetReadingText(1); });
    await step('grammar-lesson', () => {
      switchTab('grammar', true);
      const first = (typeof grammarTopicsData !== 'undefined' && (grammarTopicsData.A1 || [])[0]) || null;
      if (!first) throw new Error('grammarTopicsData boş');
      openGrammarLesson(first.id);
    });
    await step('theme-toggle', () => { toggleVxTheme(); toggleVxTheme(); });
    await step('back-to-today', () => switchTab('today', true));
  } finally {
    window.removeEventListener('error', onErr);
    window.removeEventListener('unhandledrejection', onRej);
    console.error = origConsoleError;
  }
  return { errors, visited, total: visited.length };
}
