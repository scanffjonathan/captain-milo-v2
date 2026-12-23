import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { webpSize } from './helpers/webp-size.mjs';

const MAX_KB = 700;
const files = (dir, pattern) => readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter(f => f.isFile() && pattern.test(f.name)).map(f => `${f.parentPath}/${f.name}`);

test('les illustrations publiées sont en WebP, lisibles et légères', () => {
  const heavy = files('public', /\.(png|jpe?g|gif)$/i);
  assert.deepEqual(heavy, [], 'Convertir ces images : python3 scripts/convertir-images.py (voir README, « Illustrations »)');
  const images = files('public', /\.webp$/);
  assert.ok(images.length > 100);
  for (const image of images) {
    const { width, height } = webpSize(image);
    assert.ok(width > 0 && height > 0, image);
    assert.ok(statSync(image).size <= MAX_KB * 1024, `${image} dépasse ${MAX_KB} Ko`);
  }
});

test('chaque image citée dans le code existe', () => {
  let count = 0;
  for (const file of files('src', /\.(m?js|css)$/)) {
    // Les noms construits (${…}) sont contrôlés par les tests de chaque mission.
    for (const [, path] of readFileSync(file, 'utf8').matchAll(/['"`(]\.?\/([^'"`()$]+\.(?:webp|svg|png|jpe?g))['"`)]/g)) {
      count++;
      assert.ok(existsSync(`public/${path}`), `${file} : ${path}`);
    }
  }
  assert.ok(count > 40);
});
