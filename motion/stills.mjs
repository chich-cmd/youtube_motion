// Fast sample stills: one bundle + one browser for many frames.  node stills.mjs <Comp> <outdir> <sec,sec,...> [bundleDir]
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs'; import path from 'node:path';
const [comp, out, secs, bdir] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const serveUrl = bdir && fs.existsSync(bdir) ? bdir : await bundle({entryPoint: path.resolve('src/index.ts')});
const browser = await openBrowser('chrome');
const composition = await selectComposition({serveUrl, id: comp, puppeteerInstance: browser});
await Promise.all(secs.split(',').map((s) => renderStill({serveUrl, composition, puppeteerInstance: browser, frame: Math.round(Number(s) * 30), output: `${out}/s_${s}.png`})));
await browser.close({silent: true});
