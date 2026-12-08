import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const SRC_IMAGES = path.join(ROOT, 'src', 'assets', 'images');
const OUT_IMAGES = path.join(ROOT, 'public', 'media', 'images');
const OUT_ICONS = path.join(ROOT, 'public', 'icons');
const OUT_VIDEO_DIR = path.join(ROOT, 'public', 'media');

fs.mkdirSync(OUT_IMAGES, { recursive: true });
fs.mkdirSync(OUT_ICONS, { recursive: true });
fs.mkdirSync(OUT_VIDEO_DIR, { recursive: true });

const WIDTHS = [640, 1024, 1600];

const imageFiles = fs.readdirSync(SRC_IMAGES).filter((name) => /\.(jpe?g|png|webp)$/i.test(name));

for (const file of imageFiles) {
  const stem = path.parse(file).name;
  const inputPath = path.join(SRC_IMAGES, file);
  const metadata = await sharp(inputPath).metadata();
  const origWidth = metadata.width ?? 1600;

  if (stem.startsWith('og_northbound_12th')) {
    const ogOutJpg = path.join(ROOT, 'public', 'og-northbound-12th.jpg');
    const ogOutWebp = path.join(ROOT, 'public', 'og-northbound-12th.webp');
    await sharp(inputPath)
      .resize(1200, 630, { fit: 'cover', position: 'center' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(ogOutJpg);
    await sharp(inputPath)
      .resize(1200, 630, { fit: 'cover', position: 'center' })
      .webp({ quality: 82 })
      .toFile(ogOutWebp);
    continue;
  }

  for (const w of WIDTHS) {
    const targetW = Math.min(w, origWidth);
    const basePipe = sharp(inputPath).resize({ width: targetW, withoutEnlargement: true });

    await basePipe
      .clone()
      .avif({ quality: 52, effort: 4 })
      .toFile(path.join(OUT_IMAGES, `${stem}-${w}.avif`));

    await basePipe
      .clone()
      .webp({ quality: 78 })
      .toFile(path.join(OUT_IMAGES, `${stem}-${w}.webp`));

    await basePipe
      .clone()
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(path.join(OUT_IMAGES, `${stem}-${w}.jpg`));
  }
}

// Generate brand SVG & PNG icon set for favicons + site.webmanifest
const brandSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="80" fill="#141414"/>
  <circle cx="204" cy="256" r="112" fill="#ff4e32"/>
  <circle cx="308" cy="256" r="112" fill="#ff1f8e" fill-opacity="0.88"/>
</svg>`;
fs.writeFileSync(path.join(ROOT, 'public', 'favicon.svg'), brandSvg);

const svgBuffer = Buffer.from(brandSvg);
for (const size of [16, 32, 180, 192, 512]) {
  const filename =
    size === 180
      ? 'apple-touch-icon.png'
      : size <= 32
        ? `favicon-${size}x${size}.png`
        : `icon-${size}.png`;
  await sharp(svgBuffer)
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_ICONS, filename));
}

// Synthesize compressed seamless 4s H.264 MP4 & VP9 WebM loops + poster from atrium photography
const atriumInput = path.join(SRC_IMAGES, 'montreal_forum_atrium_1796747485933.jpg');
const posterOut = path.join(OUT_VIDEO_DIR, 'summit-atrium-poster.jpg');
const posterWebp = path.join(OUT_VIDEO_DIR, 'summit-atrium-poster.webp');

await sharp(atriumInput)
  .resize(1280, 688, { fit: 'cover', position: 'center' })
  .jpeg({ quality: 78, mozjpeg: true })
  .toFile(posterOut);
await sharp(atriumInput)
  .resize(1280, 688, { fit: 'cover', position: 'center' })
  .webp({ quality: 78 })
  .toFile(posterWebp);

const mp4Out = path.join(OUT_VIDEO_DIR, 'summit-atrium.mp4');
const webmOut = path.join(OUT_VIDEO_DIR, 'summit-atrium.webm');

const zoomFilter =
  "scale=1280:688:force_original_aspect_ratio=increase,crop=1280:688,zoompan=z='1+0.06*sin(PI*on/96)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=96:s=1280x688:fps=24,format=yuv420p";

execFileSync(
  'ffmpeg',
  [
    '-y',
    '-loop',
    '1',
    '-i',
    atriumInput,
    '-vf',
    zoomFilter,
    '-t',
    '4',
    '-an',
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '28',
    '-movflags',
    '+faststart',
    mp4Out,
  ],
  { stdio: 'pipe' }
);

execFileSync(
  'ffmpeg',
  [
    '-y',
    '-loop',
    '1',
    '-i',
    atriumInput,
    '-vf',
    zoomFilter,
    '-t',
    '4',
    '-an',
    '-c:v',
    'libvpx-vp9',
    '-crf',
    '36',
    '-b:v',
    '0',
    '-deadline',
    'good',
    '-cpu-used',
    '4',
    webmOut,
  ],
  { stdio: 'pipe' }
);

console.warn('Media optimization complete.');
