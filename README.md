# slugmint

Turns a title into a URL slug, including titles in Cyrillic, Greek, Hebrew and Arabic or with accents. Use it for blog post, page and file names.

[![npm](https://img.shields.io/npm/v/@v0idd0/slugmint?color=00f6d0&labelColor=050914)](https://www.npmjs.com/package/@v0idd0/slugmint)
[![test](https://github.com/voidd0/slugmint/actions/workflows/test.yml/badge.svg)](https://github.com/voidd0/slugmint/actions/workflows/test.yml)
[![license](https://img.shields.io/badge/license-MIT-00f6d0?labelColor=050914)](LICENSE)

## Install

```bash
npm install -g @v0idd0/slugmint
```

Or run it once without installing: `npx @v0idd0/slugmint --help`. Needs Node.js 18 or newer. No dependencies.

## Example

Make slugs from titles in different scripts. Output from a real run on 2026-11-26:

```console
$ slugmint "Привет мир! Café 2026"
privet-mir-cafe-2026
$ slugmint --max 30 "A very long title that goes on forever"
a-very-long-title-that-goes
$ slugmint --sep _ "Größe & Überblick"
grosse_uberblick
```

## Usage

```text
slugmint: turn a title into a URL slug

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

Docs and issues: https://github.com/voidd0/slugmint
```

## Limits

Cyrillic, Greek, Hebrew, Arabic and Latin letters with diacritics are transliterated from built-in tables. The result is plain ASCII, and Chinese characters are dropped (`你好 world` gives `world`). With `--max`, the slug is cut at a separator when one is close to the limit.

## License

MIT, see [LICENSE](LICENSE).

---

Made by [vøiddo](https://voiddo.com/?src=gh). More command line tools: [voiddo.com/packages](https://voiddo.com/packages/?src=gh).
We also run data scrapers for job boards, shops and ad libraries: [voiddo.com/scrapers](https://voiddo.com/scrapers/?src=gh).
