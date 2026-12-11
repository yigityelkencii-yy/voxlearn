/* VoxLearn — Açılış: en son yüklenir; tüm dosyalar tanımlandıktan sonra siteyi başlatır. */
// ==================== INITIAL STARTUP ====================
loadVxTheme();
renderVxMobileMenu();
loadCustomWords();
loadVoiceAccent();
loadMemory();
initParallaxTilt();
initCardInteractiveSwipe();
setLevelFilter(activeLevelFilter);
switchTab('today', true);
// Keyboard shortcuts unified in master navigation engine

  

// Attach Enter key listener to Cloze Type-In input
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const input = document.getElementById('clozeTypeInput');
    if (input && document.activeElement === input) {
      e.preventDefault();
      checkClozeTypeAnswer();
    }
  } else if (e.key === 'Escape') {
    const wg = document.getElementById('welcomeGuideModal');
    if (wg && !wg.classList.contains('hidden')) {
      closeWelcomeGuideModal();
    }
  }
});

// İlk girişte Karşılama & Kullanım Rehberini otomatik göster (daha önce kapatıldıysa tekrar çıkma)
checkAndShowWelcomeGuide();

// Ekran okuyucular için: yalnızca simge (emoji) içeren butonlara title'dan isim ver
document.querySelectorAll('button[title]:not([aria-label])').forEach(b => {
  if (!/[A-Za-zÇĞİÖŞÜçğıöşü0-9]/.test(b.textContent)) b.setAttribute('aria-label', b.title.replace(/\s*\[.*?\]\s*/g, ' ').trim());
});

initDataSafety();
