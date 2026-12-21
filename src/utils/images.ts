import fs from 'node:fs';
import path from 'node:path';

const widths = [480, 900, 1400, 2200];

export function getImageSources(
  imagePath: string,
  base = ''
) {
  const cleanPath = imagePath.startsWith('/')
    ? imagePath
    : `/${imagePath}`;

  const filename = path.basename(cleanPath);
  const extension = path.extname(filename);
  const stem = path.basename(filename, extension);

  const variants = widths
    .map(width => {
      const relative = `/images/optimized/${stem}-${width}.webp`;
      const local = path.join('public', relative);

      return fs.existsSync(local)
        ? { width, url: `${base}${relative}` }
        : null;
    })
    .filter(Boolean) as { width: number; url: string }[];

  const original = `${base}${cleanPath}`;

  const srcset = variants.length
    ? variants.map(item => `${item.url} ${item.width}w`).join(', ')
    : undefined;

  const regular = variants.find(item => item.width === 900)
    ?? variants.find(item => item.width === 1400)
    ?? variants[0];

  const large = variants.find(item => item.width === 2200)
    ?? variants.find(item => item.width === 1400)
    ?? variants[variants.length - 1];

  return {
    src: regular?.url ?? original,
    srcset,
    sizes: '(max-width: 700px) 90vw, 65vw',
    large: large?.url ?? original
  };
}
