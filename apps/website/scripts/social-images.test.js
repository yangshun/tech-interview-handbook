import { readFileSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import { expect, test } from 'vite-plus/test';

const site = join(import.meta.dirname, '..');

test('every guide and blog post has its own 1200 × 630 social card', () => {
  const images = new Set();

  function checkImage(image, source) {
    expect(image, source).toMatch(/^\/social\/[a-z0-9/-]+\.png$/);
    expect(images.has(image), source).toBe(false);
    images.add(image);
    const png = readFileSync(join(site, 'static', image));
    expect(png.toString('ascii', 1, 4), image).toBe('PNG');
    expect(png.readUInt32BE(16), image).toBe(1200);
    expect(png.readUInt32BE(20), image).toBe(630);
  }

  checkImage('/social/handbook.png', 'Site default');
  for (const dir of ['contents', 'blog']) {
    for (const file of readdirSync(join(site, dir), { recursive: true })) {
      if (
        !/\.mdx?$/.test(file) ||
        file.split(sep).some((part) => part.startsWith('_'))
      ) {
        continue;
      }
      const markdown = readFileSync(join(site, dir, file), 'utf8');
      const frontMatter = markdown.split('\n---', 1)[0];
      checkImage(frontMatter.match(/^image:\s*(\S+)/m)?.[1], file);
      expect(markdown, file).not.toMatch(/<meta [^>]*(og:image|twitter:image)/);
    }
  }
});
