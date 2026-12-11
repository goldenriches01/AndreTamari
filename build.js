#!/usr/bin/env node
/**
 * build.js — gabungkan partials/, css/, dan js/ menjadi satu index.html statis.
 *
 * Pakai:
 *   node build.js          -> build sekali
 *   node build.js --watch  -> build ulang otomatis saat ada file berubah
 *
 * Tanpa dependency (cukup Node.js). Jangan edit index.html manual — akan tertimpa.
 */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'index.html');

// Urutan CSS sangat penting: base -> komponen -> per-section -> responsive -> a11y.
// Jangan diacak, karena aturan belakangan menimpa aturan sebelumnya.
const CSS = [
  'css/base.css',
  'css/components.css',
  'css/hero.css',
  'css/skills.css',
  'css/certificates.css',
  'css/gallery.css',
  'css/contact.css',
  'css/footer.css',
  'css/intro.css',
  'css/responsive.css',
  'css/a11y.css',
];

// Urutan markup dari atas ke bawah halaman.
const BODY = [
  'partials/nav.html',
  'partials/01-hero.html',
  'partials/02-skills.html',
  'partials/03-certificates.html',
  'partials/04-gallery.html',
  'partials/05-contact.html',
  'partials/footer.html',
];

const BANNER = '<!-- AUTO-GENERATED oleh build.js dari partials/, css/, js/. Jangan diedit manual. -->';

function read(rel) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) {
    console.error(`[build] File tidak ditemukan: ${rel}`);
    process.exit(1);
  }
  return fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').replace(/\s+$/, '');
}

function build() {
  const started = Date.now();

  const head = read('partials/head.html');
  const bodyOpen = read('partials/body-open.html');

  const headLines = head.split('\n');
  const doctype = headLines.shift();

  const cssTags = CSS.map((f) => `  <link rel="stylesheet" href="${f}">`).join('\n');
  const sections = BODY.map(read).join('\n\n');

  const html = [
    doctype,
    BANNER,
    headLines.join('\n'),
    cssTags,
    '</head>',
    bodyOpen,
    '',
    '  <!-- ============================================',
    '       MAIN CONTENT',
    '       ============================================ -->',
    '  <div id="mainContent" class="main-content">',
    '',
    sections,
    '',
    '  </div>',
    '',
    '  <!-- ============================================',
    '       SCRIPTS',
    '       ============================================ -->',
    '  <script src="js/translations.js"></script>',
    '  <script src="js/main.js"></script>',
    '</body>',
    '</html>',
  ].join('\n');

  if (html.includes('{{')) {
    console.error('[build] Masih ada placeholder {{...}} yang belum diganti.');
    process.exit(1);
  }

  fs.writeFileSync(OUT, html + '\n', 'utf8');
  console.log(
    `[build] index.html dibuat (${(html.length / 1024).toFixed(1)} KB, ${html.split('\n').length} baris) dalam ${Date.now() - started} ms`
  );
}

build();

if (process.argv.includes('--watch')) {
  const dirs = ['partials', 'css', 'js'].map((d) => path.join(ROOT, d));
  let timer = null;
  dirs.forEach((dir) => {
    if (!fs.existsSync(dir)) return;
    fs.watch(dir, { persistent: true }, (event, filename) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        console.log(`[watch] ${filename || 'file'} berubah -> build ulang`);
        build();
      }, 120);
    });
  });
  console.log('[watch] Menunggu perubahan di partials/, css/, js/ ... (Ctrl+C untuk stop)');
}
