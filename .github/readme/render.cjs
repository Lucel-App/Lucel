const path = require('path');
const fs = require('fs');
const os = require('os');
const { spawn } = require('child_process');
const quantize = require('./quantize.cjs');

let chromium;
for (const name of [process.env.PLAYWRIGHT, 'playwright'].filter(Boolean)) { try { ({ chromium } = require(name)); break; } catch {} }
if (!chromium) { console.error('Playwright not found. Set PLAYWRIGHT to a node_modules/playwright folder.'); process.exit(1); }

const OUT = path.join(__dirname, '..', 'assets');
const SIZES = [{ suffix: '', width: 900, loopScale: 1.5 }, { suffix: '-phone', width: 430, loopScale: 1.8 }];
const FPS = 15;
const QUALITY = 66;
const START = 1;
const TABS = Math.min(4, os.cpus().length);
const only = process.argv.slice(2);
const size = (file) => Math.round(fs.statSync(file).size / 1024) + ' KB';

async function open(browser, width, scale) {
  const page = await browser.newPage({ viewport: { width, height: 1000 }, deviceScaleFactor: scale });
  await page.goto('file://' + path.join(__dirname, 'cards.html'));
  await page.evaluate(() => document.fonts.ready);
  const missing = await page.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).map((i) => i.getAttribute('src')));
  if (missing.length) throw new Error('Missing image: ' + missing.join(', '));
  return page;
}

async function loop(browser, { id, seconds, scale }, { suffix, width, loopScale }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lucel-readme-'));
  const total = Math.round(seconds * FPS);
  let next = 0;
  await Promise.all(Array.from({ length: TABS }, async () => {
    const page = await open(browser, width, scale || loopScale);
    const card = await page.$('#' + id);
    while (next < total) {
      const n = next++;
      await page.evaluate(([i, t]) => window.frame(i, t), [id, (n / FPS + START) % seconds]);
      await card.screenshot({ path: path.join(dir, String(n).padStart(4, '0') + '.png'), omitBackground: true });
    }
    await page.close();
  }));
  const file = path.join(OUT, id + suffix + '.webp');
  const args = ['-y', '-v', 'error', '-framerate', String(FPS), '-i', path.join(dir, '%04d.png'), '-c:v', 'libwebp_anim', '-pix_fmt', 'yuva420p', '-quality', String(QUALITY), '-compression_level', '4', '-loop', '0', file];
  return () => new Promise((resolve, reject) => {
    spawn('ffmpeg', args, { stdio: 'inherit' }).on('error', reject).on('close', (code) => {
      fs.rmSync(dir, { recursive: true, force: true });
      if (code) return reject(new Error('ffmpeg failed for ' + id + suffix));
      console.log(path.basename(file), total + ' frames', size(file));
      resolve();
    });
  });
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const encoders = [];
  for (const variant of SIZES) {
    const page = await open(browser, variant.width, 2);
    const cards = await page.$$eval('section.frame', (all) => all.map((s) => ({ id: s.id, phone: 'phone' in s.dataset, seconds: +s.dataset.loop || 0, scale: +s.dataset.scale || 0 })));
    for (const card of cards) {
      if ((only.length && !only.includes(card.id)) || (variant.suffix && !card.phone)) continue;
      const file = path.join(OUT, card.id + variant.suffix + '.png');
      fs.writeFileSync(file, quantize(await (await page.$('#' + card.id)).screenshot({ type: 'png', omitBackground: true })));
      console.log(path.basename(file), size(file));
      if (card.seconds && !process.env.STILLS) encoders.push((await loop(browser, card, variant))());
    }
    await page.close();
  }
  await browser.close();
  await Promise.all(encoders);
})().catch((error) => { console.error(error.message); process.exit(1); });
