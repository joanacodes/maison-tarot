// Pour vérifier qu'un dessin tient dans les dessins de Maison Tarot : la carte rendue dans les quatre, côte à côte, à
// 500 px chacun. Un détail trop fin pour survivre (un jour trop étroit, un trait trop mince) s'y voit tout de suite.
//
//   node tools/cards/preview.mjs cu02 [cu03 …] [--out <dossier>]      (par défaut /tmp/cartes)
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DESIGNS, drawnCards } from './cards.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const styles = fileURLToPath(new URL('./kit/styles/', import.meta.url));
const args = process.argv.slice(2);
const out = args.includes('--out') ? args[args.indexOf('--out') + 1] : '/tmp/cartes';
const ids = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--out');
const cards = await drawnCards(ids.length ? ids : null);
if (!cards.length) throw new Error(`aucun dessin pour ${ids.join(', ') || 'aucune carte'} dans tools/cards/figures/`);
await mkdir(out, { recursive: true });

const kit = await readFile(`${styles}canvas-kit.js`, 'utf8');
const mods = [];
for (const d of DESIGNS) mods.push(await import(pathToFileURL(`${styles}mono/${d}.mjs`).href));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1000, height: 1000 } });
const sheet = await browser.newPage({ viewport: { width: mods.length * 510 + 10, height: 560 } });
for (const card of cards) {
  const fig = { slug: card.slug, draw: card.draw };
  const cells = [];
  for (const style of mods) {
    await page.setContent('<html><body style="margin:0"></body></html>');
    await page.addScriptTag({ content: kit });
    const url = await page.evaluate(style.paint, style.args(fig));
    cells.push(`<figure style="margin:0"><img src="${url}" style="width:500px;height:500px;display:block">`
      + `<figcaption style="font:15px sans-serif;color:#ccc;padding:5px 0">${style.title}</figcaption></figure>`);
  }
  await sheet.setContent(`<html><body style="margin:0;background:#222;display:flex;gap:10px;padding:10px">${cells.join('')}</body></html>`);
  const path = `${out}/${card.slug}--styles.png`;
  await sheet.screenshot({ path, fullPage: true });
  console.log(path);
}
await browser.close();
