/** VoxLearn - Tailwind derleme ayarı.
 * index.html, js/*.js ya da data/*.js içinde yeni Tailwind sınıfı kullandıktan sonra tw.css'i yeniden üret:
 *   npx tailwindcss@3.4.17 -c tailwind.config.js -i tailwind.input.css -o tw.css --minify
 */
module.exports = {
  content: ['./index.html', './data/*.js', './js/*.js', './css/*.css'],
  safelist: [
    // Okuma Laboratuvarı lazer ve gramer gözlüğü butonları sınıfı JS içinde birleştirerek üretiyor
    { pattern: /^(border|bg)-(sky|amber|purple|emerald|rose|cyan|teal)-(100|200|300|500|600|700)$/ },
    { pattern: /^(border|bg)-(blue|rose|emerald|amber)-500\/(50|20)$/ },
    { pattern: /^text-(sky|amber|purple|emerald|rose|cyan|teal|blue)-(700|800|900|300)$/ },
    { pattern: /^bg-(sky|amber|purple|emerald|rose|cyan)-(50|100)$/ },
  ],
  theme: { extend: {} },
  plugins: [],
};
