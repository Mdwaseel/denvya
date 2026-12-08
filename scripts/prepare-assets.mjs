import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "brand-source/logo-presentation.png";
await mkdir("public/brand", { recursive: true });

const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height } = info;

// Knock out the white background. Alpha = how far the pixel is from pure white,
// then un-blend the colour so edges keep the true ink colour instead of a pale halo.
const out = Buffer.alloc(width * height * 4);
for (let i = 0; i < width * height; i++) {
  const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
  const minc = Math.min(r, g, b);
  let a = Math.min(255, Math.round((255 - minc) * 1.15));
  if (a < 6) a = 0;
  if (a === 0) { out[i * 4 + 3] = 0; continue; }
  const f = a / 255;
  out[i * 4]     = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - f)) / f)));
  out[i * 4 + 1] = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - f)) / f)));
  out[i * 4 + 2] = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - f)) / f)));
  out[i * 4 + 3] = a;
}

const img = sharp(out, { raw: { width, height, channels: 4 } });

// bounding boxes measured on the 2000px source
const bb = { all: [255, 440, 1750, 1335], mark: [620, 440, 1290, 1010], word: [255, 1080, 1750, 1335] };
async function crop(name, [x0, y0, x1, y1], w) {
  await img.clone().extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 })
    .resize({ width: w }).png().toFile(`public/brand/${name}.png`);
}
await crop("logo-lockup", bb.all, 1200);
await crop("logo-mark", bb.mark, 800);
await crop("logo-wordmark", bb.word, 1200);

// a white version of the mark for dark sections
const white = Buffer.from(out);
for (let i = 0; i < width * height; i++) { if (white[i*4+3]) { white[i*4]=255; white[i*4+1]=255; white[i*4+2]=255; } }
await sharp(white, { raw: { width, height, channels: 4 } })
  .extract({ left: bb.all[0], top: bb.all[1], width: bb.all[2]-bb.all[0], height: bb.all[3]-bb.all[1] })
  .resize({ width: 1200 }).png().toFile("public/brand/logo-lockup-white.png");

// square decal for the 3D handle (lockup centred on transparent square)
await img.clone().extract({ left: bb.all[0], top: bb.all[1], width: bb.all[2]-bb.all[0], height: bb.all[3]-bb.all[1] })
  .resize({ width: 1024, height: 1024, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png().toFile("public/brand/logo-decal.png");

// favicon
await img.clone().extract({ left: bb.mark[0], top: bb.mark[1], width: bb.mark[2]-bb.mark[0], height: bb.mark[3]-bb.mark[1] })
  .resize({ width: 128, height: 128, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png().toFile("public/favicon.png");

// product render
await sharp("brand-source/arc-one-render.jpg").resize({ width: 1400 }).webp({ quality: 86 }).toFile("public/brand/arc-one-render.webp");

// sample ink colours
const px = (x, y) => "#" + [0,1,2].map(c => data[(y*width+x)*4+c].toString(16).padStart(2,"0")).join("");
console.log({ navy: px(1100,620), word: px(330,1180), cyan: px(800,620), wave: px(950,850), blue: px(1230,860) });
