import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const inputDirectory = 'public/uploads';
const outputDirectory = 'public/images/optimized';
const widths = [480, 900, 1400, 2200];

await fs.mkdir(outputDirectory, { recursive: true });

async function processDirectory(directory) {
  let entries;

  try {
    entries = await fs.readdir(directory, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    const inputPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await processDirectory(inputPath);
      continue;
    }

    if (!/\.(jpe?g|png|webp|tiff?)$/i.test(entry.name)) {
      continue;
    }

    // SEO filename validation
    const filename = entry.name;
    const filenameStem = path.parse(filename).name;
    const problems = [];

    if (/[A-Z]/.test(filename)) problems.push('uppercase letters');
    if (/\\s/.test(filename)) problems.push('spaces');
    if (filename.includes('_')) problems.push('underscores');
    if (/^(img|dsc|pxl|dscn|image)[-_ ]?\\d+/i.test(filenameStem)) {
      problems.push('generic camera filename');
    }

    if (problems.length) {
      console.warn(
        `SEO filename warning: ${inputPath} — ${problems.join(', ')}. ` +
        'Use descriptive lowercase words separated by hyphens.'
      );
    }

    const metadata = await sharp(inputPath).metadata();

    if (!metadata.width) continue;

    const stem = path.parse(entry.name).name;

    for (const width of widths) {
      if (width >= metadata.width) continue;

      const outputPath = path.join(
        outputDirectory,
        `${stem}-${width}.webp`
      );

      await sharp(inputPath)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82, effort: 5 })
        .toFile(outputPath);

      console.log(`Created ${outputPath}`);
    }
  }
}

await processDirectory(inputDirectory);

console.log('Image optimization complete.');
