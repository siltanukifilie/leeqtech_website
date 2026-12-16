import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const exportRoot = path.join(projectRoot, 'out');
const localOrigin = 'https://export-check.invalid';
const documents = new Map();
const fileStats = new Map();
const errors = new Set();
const counts = { pages: 0, links: 0, images: 0, fragments: 0 };

function decodeEntities(value) {
  const named = {
    amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: '\u00a0',
    colon: ':', sol: '/', num: '#', quest: '?', equals: '=', percnt: '%',
    Tab: '\t', NewLine: '\n',
  };
  return value.replace(/&(#(?:x[\da-f]+|\d+)|[a-z][\da-z]*);/gi, (entity, name) => {
    if (!name.startsWith('#')) return named[name] ?? entity;
    const hex = name[1].toLowerCase() === 'x';
    const codePoint = Number.parseInt(name.slice(hex ? 2 : 1), hex ? 16 : 10);
    return codePoint > 0 && codePoint <= 0x10ffff
      && !(codePoint >= 0xd800 && codePoint <= 0xdfff)
      ? String.fromCodePoint(codePoint)
      : '\ufffd';
  });
}

// Read real HTML tags, ignoring comments and the raw text in script/style elements.
// Quoted attribute values can contain > without ending the tag.
function* openingTags(html) {
  let cursor = 0;
  const rawTextElements = new Set(['script', 'style', 'textarea', 'title']);
  while (cursor < html.length) {
    const start = html.indexOf('<', cursor);
    if (start === -1) return;
    if (html.startsWith('<!--', start)) {
      const end = html.indexOf('-->', start + 4);
      cursor = end === -1 ? html.length : end + 3;
      continue;
    }
    const match = /^<([a-z][\w:-]*)\b/i.exec(html.slice(start));
    if (!match) {
      cursor = start + 1;
      continue;
    }
    let end = start + match[0].length;
    let quote = '';
    for (; end < html.length; end += 1) {
      const character = html[end];
      if (quote) {
        if (character === quote) quote = '';
      } else if (character === '"' || character === "'") {
        quote = character;
      } else if (character === '>') {
        break;
      }
    }
    if (end === html.length) return;
    const name = match[1].toLowerCase();
    const attributes = new Map();
    const attributeText = html.slice(start + match[0].length, end);
    const attributePattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
    for (const attribute of attributeText.matchAll(attributePattern)) {
      const key = attribute[1].toLowerCase();
      if (!attributes.has(key)) {
        attributes.set(key, decodeEntities(attribute[2] ?? attribute[3] ?? attribute[4] ?? ''));
      }
    }
    yield { name, attributes };
    cursor = end + 1;
    if (rawTextElements.has(name)) {
      const closingTag = new RegExp(`</${name}\\s*>`, 'gi');
      closingTag.lastIndex = cursor;
      const closing = closingTag.exec(html);
      cursor = closing ? closingTag.lastIndex : html.length;
    }
  }
}

async function htmlFiles(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await htmlFiles(filename));
    else if (entry.isFile() && /\.html$/i.test(entry.name)) files.push(filename);
  }
  return files.sort();
}

async function fileInfo(filename) {
  if (!fileStats.has(filename)) {
    fileStats.set(filename, stat(filename).catch((error) => {
      if (error.code === 'ENOENT' || error.code === 'ENOTDIR') return null;
      throw error;
    }));
  }
  return fileStats.get(filename);
}

async function documentInfo(filename) {
  if (!documents.has(filename)) {
    documents.set(filename, (async () => {
      const ids = new Set();
      const references = [];
      let baseHref;
      for (const { name, attributes } of openingTags(await readFile(filename, 'utf8'))) {
        if (attributes.has('id')) ids.add(attributes.get('id'));
        if (name === 'a' && attributes.has('name')) ids.add(attributes.get('name'));
        if (name === 'base' && baseHref === undefined && attributes.has('href')) {
          baseHref = attributes.get('href');
        }
        const attribute = name === 'a' ? 'href' : name === 'img' ? 'src' : null;
        if (attribute && attributes.has(attribute)) {
          references.push({ tag: name, attribute, value: attributes.get(attribute) });
        }
      }
      return { ids, references, baseHref };
    })());
  }
  return documents.get(filename);
}

async function findDestination(urlPath) {
  const decodedPath = decodeURIComponent(urlPath);
  const filename = path.resolve(exportRoot, `.${decodedPath}`);
  if (filename !== exportRoot && !filename.startsWith(`${exportRoot}${path.sep}`)) {
    throw new Error('path resolves outside the static export');
  }
  const info = await fileInfo(filename);
  if (info?.isFile()) return filename;
  if (info?.isDirectory()) {
    const index = path.join(filename, 'index.html');
    if ((await fileInfo(index))?.isFile()) return index;
  }
  // Also accept Next.js exports configured without trailingSlash.
  if (!path.extname(filename) && !urlPath.endsWith('/')) {
    const html = `${filename}.html`;
    if ((await fileInfo(html))?.isFile()) return html;
  }
  return null;
}

function report(filename, reference, message) {
  const relative = path.relative(exportRoot, filename).split(path.sep).join('/');
  errors.add(`${relative}: <${reference.tag} ${reference.attribute}=${JSON.stringify(reference.value)}> ${message}`);
}

async function checkPage(filename) {
  const { references, baseHref } = await documentInfo(filename);
  const relative = path.relative(exportRoot, filename).split(path.sep).join('/');
  const pageUrl = new URL(`/${relative}`, localOrigin);
  const baseUrl = baseHref === undefined ? pageUrl : new URL(baseHref, pageUrl);
  counts.pages += 1;

  for (const reference of references) {
    const value = reference.value.trim();
    // Protocol-bearing and protocol-relative URLs are outside this local check.
    if (/^[a-z][\da-z+.-]*:/i.test(value) || value.startsWith('//')) continue;
    try {
      const url = new URL(value, baseUrl);
      if (url.origin !== localOrigin) continue;
      if (reference.tag === 'img') counts.images += 1;
      else counts.links += 1;
      if (reference.tag === 'img' && !value) {
        report(filename, reference, 'has an empty image source');
        continue;
      }
      const destination = await findDestination(url.pathname);
      if (!destination) {
        report(filename, reference, `is missing its local target (${url.pathname})`);
        continue;
      }
      if (reference.tag !== 'a' || !url.hash || !/\.html$/i.test(destination)) continue;
      const fragment = decodeURIComponent(url.hash.slice(1)).split(':~:')[0];
      // Empty/text-only fragments and #top have built-in browser behavior.
      if (!fragment || fragment.toLowerCase() === 'top') continue;
      counts.fragments += 1;
      if (!(await documentInfo(destination)).ids.has(fragment)) {
        const target = path.relative(exportRoot, destination).split(path.sep).join('/');
        report(filename, reference, `is missing fragment ${JSON.stringify(fragment)} in ${target}`);
      }
    } catch (error) {
      report(filename, reference, `could not be checked: ${error.message}`);
    }
  }
}

try {
  const pages = await htmlFiles(exportRoot);
  if (!pages.length) throw new Error('out/ contains no HTML files; run npm run build first');
  for (const filename of pages) await checkPage(filename);
  console.log(`Checked ${counts.pages} HTML pages, ${counts.links} local links, ${counts.images} images and ${counts.fragments} fragments.`);
  if (errors.size) {
    console.error(`Found ${errors.size} broken export references:`);
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
  } else {
    console.log('Static export references are valid.');
  }
} catch (error) {
  console.error(`Export check failed: ${error.message}`);
  process.exitCode = 1;
}
