import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svgPath = join(root, '..', 'clic-pharm-frontend', 'public', 'logo_vector.svg');
const outDir = join(root, 'resources');
mkdirSync(outDir, { recursive: true });

const svg = readFileSync(svgPath);
const logo = new Resvg(svg, {
  fitTo: { mode: 'width', value: 760 },
  background: 'rgba(0,0,0,0)',
}).render().asPng();

const icon = await sharp({
  create: { width: 1024, height: 1024, channels: 4, background: '#00BBB4' },
})
  .composite([{ input: logo, gravity: 'center' }])
  .png()
  .toBuffer();

const splash = await sharp({
  create: { width: 2732, height: 2732, channels: 4, background: '#00BBB4' },
})
  .composite([{ input: logo, gravity: 'center' }])
  .png()
  .toBuffer();

writeFileSync(join(outDir, 'icon.png'), icon);
writeFileSync(join(outDir, 'splash.png'), splash);
writeFileSync(join(outDir, 'icon-foreground.png'), icon);
console.log('wrote', join(outDir, 'icon.png'), join(outDir, 'splash.png'));
