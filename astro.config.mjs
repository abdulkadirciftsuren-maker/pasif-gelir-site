// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { indexedKeys } from './src/focus.mjs';

// Yayına alınca burayı kendi alan adınla değiştir.
const SITE = 'https://fincanla.com';

// Odak planı: listede olmayan yazıların adresleri site haritasına girmez (sayfalar noindex alır).
const hidden = new Set();
for (const lang of ['tr', 'de', 'en', 'ru']) {
  for (const f of readdirSync(`./src/content/posts/${lang}`)) {
    if (!f.endsWith('.md')) continue;
    const key = readFileSync(`./src/content/posts/${lang}/${f}`, 'utf8').match(/^translationKey:\s*(\S+)/m)?.[1];
    if (key && !indexedKeys.includes(key)) hidden.add(`${SITE}${lang === 'tr' ? '' : '/' + lang}/${f.replace(/\.md$/, '')}/`);
  }
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  i18n: {
    locales: ['tr', 'de', 'en', 'ru'],
    defaultLocale: 'tr',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    // Dil karşılıkları (hreflang) her sayfanın <head> kısmında; slug'lar dile göre farklı olduğu için burada değil.
    sitemap({ filter: (page) => !hidden.has(page) && !/\/(404|kunye|imprint|impressum|vyhodnye-dannye|yonetim|durum|status)\/$/.test(page) }),
  ],
  build: { inlineStylesheets: 'always' },
});
