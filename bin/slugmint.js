#!/usr/bin/env node
import { readFileSync as __readPkgVersion } from 'node:fs';
if (process.argv[2] === '--version' || process.argv[2] === '-V') { console.log(JSON.parse(__readPkgVersion(new URL('../package.json', import.meta.url), 'utf8')).version); process.exit(0); }
import { slugify } from '../src/index.js';

const args = process.argv.slice(2);

function help() {
  console.log(`slugmint: turn a title into a URL slug

Usage:
  slugmint "<title>"            print the slug
  slugmint --max N "<title>"    cut the slug to at most N characters
  slugmint --sep _ "<title>"    use another separator (default: -)
  slugmint --keep-case "<title>"  keep the original letter case
  slugmint -V, --version        print the version
  slugmint -h, --help           show this help

Examples:
  slugmint "Hello, World!"
  slugmint --max 30 "A very long title that goes on forever"

Docs and issues: https://github.com/voidd0/slugmint`);
}

if (args.length === 0 || args.includes('-h') || args.includes('--help')) {
  help();
  process.exit(0);
}

const opts = { max: 0, separator: '-', keepCase: false };
const positional = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--max') opts.max = parseInt(args[++i], 10) || 0;
  else if (a === '--sep') opts.separator = args[++i] || '-';
  else if (a === '--keep-case') opts.keepCase = true;
  else if (a.startsWith('--')) { console.error(`unknown flag: ${a}`); process.exit(1); }
  else positional.push(a);
}

const title = positional.join(' ');
if (!title) { console.error('error: no title given'); process.exit(1); }

try {
  console.log(slugify(title, opts));
} catch (e) {
  console.error(`slugmint: ${e.message}`);
  process.exit(2);
}
