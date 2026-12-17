// Renders the README images from cards.html: every <section class="frame" id="…"> becomes ../assets/<id>.png at 2x.
//
// Run on a Mac (SF Pro and Baskerville come with macOS):
//   node .github/readme/render.cjs            all images
//   node .github/readme/render.cjs banner     only some, by id
//   env FULL_COLOR=1 node …                   skip the 256-color step (bigger files)
//
// Needs Playwright with Chromium. It looks in $PLAYWRIGHT, then in a plain `require('playwright')`.
const path = require('path');
const fs = require('fs');
const quantize = require('./quantize.cjs');

const kandidaten = [process.env.PLAYWRIGHT, 'playwright'].filter(Boolean);
let chromium;
for (const k of kandidaten) { try { ({ chromium } = require(k)); break; } catch {} }
if (!chromium) { console.error('Playwright not found. Set PLAYWRIGHT to a node_modules/playwright folder.'); process.exit(1); }

const out = path.join(__dirname, '..', 'assets');
const nur = process.argv.slice(2);

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 2 });
  await page.goto('file://' + path.join(__dirname, 'cards.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState('networkidle');
  const kaputt = await page.evaluate(() => [...document.images].filter(i => !i.naturalWidth).map(i => i.getAttribute('src')));
  if (kaputt.length) { console.error('Missing image: ' + kaputt.join(', ')); process.exit(1); }
  const ids = await page.$$eval('section.frame', s => s.map(e => e.id));
  for (const id of ids) {
    if (nur.length && !nur.includes(id)) continue;
    const datei = path.join(out, id + '.png');
    const roh = await (await page.$('#' + id)).screenshot({ type: 'png', omitBackground: true });
    // 256 colors with alpha: a third of the size, and the silk stays smooth thanks to light dithering.
    fs.writeFileSync(datei, process.env.FULL_COLOR ? roh : quantize(roh));
    console.log(id + '.png', Math.round(fs.statSync(datei).size / 1024) + ' KB');
  }
  await browser.close();
})();
