import {
  copyFile,
  mkdir,
  readFile,
  readdir,
  writeFile,
} from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';

const root = path.resolve(import.meta.dirname, '..');
const build = path.join(root, 'build');
const assets = path.join(root, '.social-assets');
const files = await readdir(build, { recursive: true });
const outputs = new Map();
const browser = await chromium.launch({ channel: 'chrome' });

try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    colorScheme: 'light',
  });
  await page.route(/^https?:/, (route) => route.abort());
  await page.goto(new URL('./social-card.html', import.meta.url).href);
  await page.evaluate(async () => {
    await document.fonts.load('790 111px "Mona Sans"');
  });

  const logo = await readFile(path.join(root, 'static/img/logo.svg'), 'utf8');
  for (const file of files.filter((name) => name.endsWith('.html')).sort()) {
    const html = await readFile(path.join(build, file), 'utf8');
    const card = await page.evaluate(readCard, {
      html,
      home: file === 'index.html',
    });
    if (!card) {
      continue;
    }
    const { output, src } = card;
    if (!/^\/social\/[a-z0-9/-]+\.png$/.test(output) || outputs.has(output)) {
      throw new Error(
        `Invalid or duplicate social image for ${file}: ${output}`,
      );
    }
    if (!/^\/img\/[a-z0-9/-]+\.svg$/.test(src)) {
      throw new Error(`Invalid artwork for ${file}: ${src}`);
    }
    const art = await readFile(path.join(root, 'static', src), 'utf8');
    const svg = await page.evaluate(render, { ...card, logo, art });
    outputs.set(output, { svg, png: await page.screenshot() });
  }
} finally {
  await browser.close();
}

// Keep the editable exports out of the deployed site. Each file works offline.
const fontDir = path.join(root, 'node_modules/@fontsource-variable/mona-sans');
const font = await readFile(
  path.join(fontDir, 'files/mona-sans-latin-wght-normal.woff2'),
  'base64',
);
await mkdir(assets, { recursive: true });
await copyFile(
  path.join(fontDir, 'LICENSE'),
  path.join(assets, 'Mona-Sans-LICENSE.txt'),
);
for (const [output, { png, svg }] of outputs) {
  const destination = path.join(root, 'static', output);
  const source = path.join(
    assets,
    path.relative('/social', output).slice(0, -4),
  );
  const standalone = svg.replace(
    /url\('[^']+\.woff2'\)/,
    `url('data:font/woff2;base64,${font}')`,
  );
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Tech Interview Handbook · ${path.basename(source)}</title>
  <style>body { margin: 0; } #card { display: block; max-width: 100%; height: auto; }</style>
</head>
<body>
${standalone}
</body>
</html>
`;
  await mkdir(path.dirname(destination), { recursive: true });
  await mkdir(path.dirname(source), { recursive: true });
  await writeFile(destination, png);
  await writeFile(source + '.svg', standalone);
  await writeFile(source + '.html', html);
}
console.info(
  `Generated ${outputs.size} social images and editable HTML/SVG pairs in ${assets}.`,
);

// Read headings and metadata without executing the site or loading remote resources.
function readCard({ html, home }) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  if (
    !home &&
    !doc.documentElement.matches('.docs-doc-page, .blog-post-page')
  ) {
    return null;
  }
  const image = doc.querySelector('meta[property="og:image"]').content;
  if (image !== doc.querySelector('meta[name="twitter:image"]').content) {
    throw new Error(`Mismatched social metadata for ${doc.title}`);
  }
  const src = home
    ? '/img/logo.svg'
    : doc
        .querySelector('.chapter-heading .chapter-art img')
        .getAttribute('src');
  const heading = doc.querySelector('h1').textContent.trim();
  const title = src.startsWith('/img/algorithms/')
    ? heading + ' cheatsheet'
    : heading;
  return { home, src, title, output: new URL(image).pathname };
}

function render({ title, home, logo, art }) {
  const card = document.querySelector('#card');
  card
    .querySelector('#intro')
    .setAttribute('display', home ? 'inline' : 'none');
  card
    .querySelector('#brand')
    .setAttribute('display', home ? 'none' : 'inline');
  // Inline the original vector paths so the artwork stays editable.
  for (const [id, source] of Object.entries({ logo, art })) {
    const slot = card.querySelector('#' + id);
    const svg = new DOMParser().parseFromString(
      source,
      'image/svg+xml',
    ).documentElement;
    if (svg.localName !== 'svg') {
      throw new Error(`Invalid SVG for ${title}`);
    }
    svg.querySelector('style')?.remove(); // Keep the logo in its light theme.
    for (const attr of ['id', 'x', 'y', 'width', 'height']) {
      svg.setAttribute(attr, slot.getAttribute(attr));
    }
    slot.replaceWith(svg);
  }

  // Use browser line balancing, then keep each line as editable SVG text.
  const measure = document.querySelector('#measure');
  measure.replaceChildren();
  for (const word of title.split(/\s+/)) {
    const span = document.createElement('span');
    span.textContent = word;
    measure.append(span, ' ');
  }
  let size = 111;
  for (; size >= 48; size--) {
    measure.style.fontSize = size + 'px';
    if (
      measure.scrollHeight <= 343 &&
      measure.scrollWidth <= measure.clientWidth
    ) {
      break;
    }
  }
  if (size < 48) {
    throw new Error(`Title does not fit: ${title}`);
  }

  const lines = new Map();
  for (const word of measure.children) {
    const top = word.offsetTop;
    if (!lines.has(top)) {
      lines.set(top, []);
    }
    lines.get(top).push(word.textContent);
  }
  const headline = card.querySelector('#headline');
  const marker = card.querySelector('#marker');
  headline.setAttribute('font-size', size);
  headline.replaceChildren(marker);
  const leading = parseFloat(getComputedStyle(measure).lineHeight);
  let y = size * 0.325 - ((lines.size - 1) * leading) / 2;
  for (const words of lines.values()) {
    const text = document.createElementNS(card.namespaceURI, 'text');
    text.setAttribute('y', Math.round(y));
    text.textContent = words.join(' ');
    headline.append('\n        ', text);
    y += leading;
  }
  const last = headline.lastElementChild;
  const baseline = Number(last.getAttribute('y'));
  const end = Math.ceil(last.getComputedTextLength()) + 7;
  marker.setAttribute(
    'd',
    `M-6 ${baseline - size * 0.2} L${end} ${baseline - size * 0.33} l-7 ${size * 0.21} 9 ${size * 0.16} L-9 ${baseline + size * 0.16} l6 ${-size * 0.2}Z`,
  );
  const copy = card.cloneNode(true);
  copy.querySelector('[display="none"]').remove();
  return new XMLSerializer().serializeToString(copy);
}
