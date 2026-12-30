const fs = require('fs');
const SITEMAP = 'https://www.limo-egypt.com/sitemap.xml';
(async () => {
  const xml = await (await fetch(SITEMAP)).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const rows = [];
  for (const url of urls) {
    try {
      const r = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(30000) });
      const html = r.status === 200 ? await r.text() : '';
      const pick = re => { const m = html.match(re); return m ? m[1].replace(/\s+/g, ' ').trim() : ''; };
      const h1 = pick(/<h1[^>]*>([\s\S]*?)<\/h1>/i).replace(/<[^>]+>/g, '');
      const text = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ');
      const imgs = html.match(/<img\b[^>]*>/gi) || [];
      rows.push({
        url,
        status: r.status,
        redirectTo: r.headers.get('location') || '',
        title: pick(/<title[^>]*>([^<]*)<\/title>/i),
        h1,
        h1Missing: h1 ? '' : 'yes',
        metaDescLength: pick(/<meta name="description" content="([^"]*)"/i).length,
        canonical: pick(/<link rel="canonical" href="([^"]*)"/i),
        robots: pick(/<meta name="robots" content="([^"]*)"/i),
        words: text.split(/\s+/).filter(Boolean).length,
        images: imgs.length,
        imagesNoAlt: imgs.filter(t => !/\balt="[^"]+"/.test(t)).length,
        hotelImagePlaceholder: html.includes('صورة الفندق غير متاحة') ? 'yes' : '',
        usdPrices: (html.match(/USD\s?\d/g) || []).length,
        zeroPrices: (html.match(/\b0\s?(USD|\$|EGP|ج\.م)/g) || []).length,
        whatsappLinks: (html.match(/wa\.me\/\d+/g) || []).length,
        pipeInHeading: /\|\s*[\u0600-\u06FF]/.test(h1) ? 'yes' : ''
      });
    } catch (e) {
      rows.push({ url, status: 'ERROR', redirectTo: e.message });
    }
    process.stdout.write('.');
  }
  const keys = [...new Set(rows.flatMap(r => Object.keys(r)))];
  const csv = [keys.join(','), ...rows.map(r => keys.map(k => '"' + String(r[k] ?? '').replace(/"/g, '""') + '"').join(','))].join('\n');
  fs.writeFileSync('site-audit.csv', '\uFEFF' + csv, 'utf8');
  console.log('\nDone:', rows.length, 'pages -> site-audit.csv');
})();
