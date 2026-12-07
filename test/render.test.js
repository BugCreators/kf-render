import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { createResourceLoader } from '../src/resource-loader.js';

const fixtures = JSON.parse(
  await readFile(new URL('./fixtures/legacy-data.json', import.meta.url), 'utf8'),
);

for (const [module, expected] of Object.entries(fixtures.modules)) {
  test('preserves legacy data: ' + module, async () => {
    const { default: data } = await import('../src/' + module + '.js');
    // The resource path and lim spelling intentionally follow the current entry/editor.
    const snapshot =
      module === 'sysconf'
        ? {
            ...data,
            resource: { ...data.resource, path: 'src/resource/' },
            func: { 'ud-script': { limit: data.func['ud-script'].lim } },
          }
        : data;
    assert.equal(createHash('sha256').update(JSON.stringify(snapshot)).digest('hex'), expected);
  });
}

const baseURI = () => 'https://example.test/editor/examples/frac.html';
class Formula {}

test('shares font initialization and serves concurrent and subsequent callbacks', async () => {
  let installations = 0;
  let resolve;
  const callbacks = [];
  const loader = createResourceLoader(
    () => {
      installations++;
      return new Promise((done) => {
        resolve = done;
      });
    },
    Formula,
    baseURI,
  );
  const first = loader.ready((value) => callbacks.push(value));
  const second = loader.ready((value) => callbacks.push(value));
  await Promise.resolve();
  assert.equal(installations, 1);
  assert.deepEqual(callbacks, []);
  resolve();
  assert.deepEqual(await Promise.all([first, second]), [Formula, Formula]);
  assert.deepEqual(callbacks, [Formula, Formula]);
  let synchronous = true;
  const third = loader.ready((value) => {
    assert.equal(synchronous, false);
    assert.equal(value, Formula);
  });
  synchronous = false;
  await third;
  assert.equal(installations, 1);
});

for (const [path, expected] of [
  ['../../resource/', 'https://example.test/resource/'],
  ['/resource/', 'https://example.test/resource/'],
  ['//cdn.example.test/fonts/', 'https://cdn.example.test/fonts/'],
  ['https://cdn.example.test/fonts/', 'https://cdn.example.test/fonts/'],
  [undefined, 'https://example.test/editor/examples/resource/'],
]) {
  test('resolves font resource path: ' + path, async () => {
    let received;
    const loader = createResourceLoader(
      (value) => {
        received = value;
      },
      Formula,
      baseURI,
    );
    assert.equal(await loader.ready(undefined, { path }), Formula);
    assert.equal(received, expected);
  });
}

test('rejects all waiting callers on failure and allows retry', async () => {
  let attempts = 0;
  const loader = createResourceLoader(
    () => {
      if (++attempts === 1) throw new Error('missing font');
    },
    Formula,
    baseURI,
  );
  const results = await Promise.allSettled([loader.ready(), loader.ready()]);
  assert.deepEqual(
    results.map((result) => result.status),
    ['rejected', 'rejected'],
  );
  for (const result of results) assert.equal(result.reason.message, 'missing font');
  assert.equal(await loader.ready(), Formula);
  assert.equal(attempts, 2);
});

test('a throwing callback does not invalidate successfully loaded fonts', async () => {
  let attempts = 0;
  const loader = createResourceLoader(
    () => {
      attempts++;
    },
    Formula,
    baseURI,
  );
  await assert.rejects(
    loader.ready(() => {
      throw new Error('consumer error');
    }),
    /consumer error/,
  );
  assert.equal(await loader.ready(), Formula);
  assert.equal(attempts, 1);
});
