import assert from 'node:assert/strict';
import process from 'node:process';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { launchBrowser } from './browser.mjs';
import { loadReference, referenceScript } from './reference.mjs';

const fixtures = JSON.parse(
  await readFile(new URL('../test/fixtures/editor-svg.json', import.meta.url), 'utf8'),
);
const root = resolve('dist');
const sourceRoot = resolve('.');
const reference =
  process.env.COMPARE_EDITOR_REFERENCE === '1'
    ? await loadReference(resolve(process.env.EDITOR_ROOT ?? '../kityformula-editor'), fixtures)
    : undefined;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff': 'font/woff',
};
const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    if (reference && url.pathname.startsWith('/reference/')) {
      const relative = decodeURIComponent(url.pathname.slice('/reference/'.length));
      response.setHeader('Content-Type', types[extname(relative)] ?? 'application/octet-stream');
      if (relative === 'renderer.js') {
        response.end(referenceScript(reference));
      } else if (relative === 'src/demo/bootstrap.js') {
        response.end(
          'export function loadRenderer() { return Promise.resolve({ kf: document.renderExports, kity: Kity.default, resourcePath: new URL("/nested/resource/", location.href).href }); }',
        );
      } else {
        const file = resolve(sourceRoot, relative);
        if (!file.startsWith(sourceRoot + sep)) throw new Error('Invalid reference path');
        let content = await readFile(file);
        if (relative.endsWith('.html')) {
          content = content
            .toString()
            .replace(
              '<script type="module"',
              '<script src="/nested/lib/kity.min.js"></script><script src="/reference/renderer.js"></script><script type="module"',
            );
        }
        response.end(content);
      }
      return;
    }
    if (url.pathname === '/vendor/kity.esm.js') {
      response.setHeader('Content-Type', 'text/javascript');
      response.end(await readFile(resolve('vendor/kity/kity.esm.js')));
      return;
    }
    const file = resolve(root, '.' + decodeURIComponent(url.pathname).replace(/^\/nested\//, '/'));
    if (!file.startsWith(root + sep)) throw new Error('Invalid path');
    response.setHeader('Content-Type', types[extname(file)] ?? 'application/octet-stream');
    let content = await readFile(file);
    if (file.endsWith('kityformula-render.js'))
      content = content.toString().replace(/(["'])kity\1/g, '"/vendor/kity.esm.js"');
    response.end(content);
  } catch {
    response.writeHead(404);
    response.end('Not found');
  }
});

await new Promise((done) => server.listen(0, '127.0.0.1', done));
const origin = 'http://127.0.0.1:' + server.address().port;
let browser;

async function snapshot(page) {
  await page.waitForFunction(() => document.querySelector('#container svg text'));
  await page.evaluate(() => document.fonts.ready);
  return page.evaluate(() => {
    const svg = document.querySelector('#container svg');
    const box = svg.getBBox();
    return {
      box: [box.x, box.y, box.width, box.height].map((value) => Math.round(value * 100) / 100),
      shapes: [
        ...svg.querySelectorAll('text,path,rect,line,polygon,polyline,ellipse,circle,g'),
      ].map((node) => ({
        tag: node.tagName,
        attrs: Object.fromEntries(
          [...node.attributes]
            .filter((attribute) => !['id', 'style'].includes(attribute.name))
            .map((attribute) => [attribute.name, attribute.value]),
        ),
        text: node.tagName === 'text' ? node.textContent : undefined,
      })),
    };
  });
}

try {
  browser = await launchBrowser();
  for (const [url, fixture] of Object.entries(fixtures.pages)) {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });
    await page.goto(origin + '/nested/' + url);
    const actual = await snapshot(page);
    if (reference) {
      await page.goto(origin + '/reference/' + url);
      assert.deepEqual(actual, await snapshot(page), url + ': same-engine editor reference');
    } else {
      assert.equal(
        createHash('sha256').update(JSON.stringify(actual)).digest('hex'),
        fixture.sha256,
        url,
      );
    }
    assert.deepEqual(errors, [], url);
    console.log('PASS editor SVG: ' + url);
    await page.close();
  }

  for (const filename of [
    'kityformula-render.js',
    'kity-formula-render.all.js',
    'kity-formula-render.all.min.js',
  ]) {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(origin + '/nested/index.html');
    await page.addScriptTag({ url: origin + '/nested/lib/kity.min.js' });
    await page.evaluate(() => {
      window.kf = { Parser: { sentinel: true } };
    });
    if (filename === 'kityformula-render.js') {
      await page.evaluate(
        async (url) => {
          document.renderExports = await import(url);
          document.testKity = (await import('/vendor/kity.esm.js')).default;
        },
        origin + '/nested/' + filename,
      );
    } else {
      await page.addScriptTag({ url: origin + '/nested/' + filename });
      await page.evaluate(() => {
        document.renderExports = window.KityFormulaRender;
        document.testKity = window.Kity.default;
      });
    }
    const result = await page.evaluate(async (path) => {
      const kf = document.renderExports.default ?? document.renderExports;
      const Formula = await kf.ResourceManager.ready(undefined, { path });
      const host = document.createElement('div');
      document.body.appendChild(host);
      const formula = new Formula(host);
      formula.appendExpression(new kf.FractionExpression('a', 'b'));
      const sum = new kf.SummationExpression('i', 'n', 'i=1');
      formula.appendExpression(sum);
      const sumHeight = sum.getRenderBox().height;
      // A legacy editor class uses the original non-strict Kity class protocol.
      const Extended = Function(
        'kity',
        'kf',
        'return kity.createClass("EditorText", { base: kf.TextExpression, constructor: function (value) { this.callBase(value); }, setCustomFlag: function () { this.setFlag("EditorText"); } });',
      )(document.testKity, kf);
      const expression = new Extended('x');
      expression.setCustomFlag();
      formula.appendExpression(expression);
      const png = await new Promise((done) => formula.toPNG(done));
      const jpg = await new Promise((done) => formula.toJPG(done));
      Object.defineProperty(navigator, 'userAgent', { configurable: true, value: 'Firefox' });
      const canvasPNG = await new Promise((done) => formula.toPNG(done));
      formula.clearExpressions();
      return {
        exportCount: Object.keys(document.renderExports).length,
        parserPreserved: window.kf.Parser.sentinel,
        formulaExported: document.renderExports.Formula === Formula,
        png: png.startsWith('data:image/png;base64,'),
        jpg: jpg.startsWith('data:image/jpeg;base64,'),
        canvasPNG: canvasPNG.startsWith('data:image/png;base64,'),
        cleared: formula.expressions.length === 0,
        sumHasBothLimits: sumHeight > 50,
      };
    }, origin + '/nested/resource/');
    assert.deepEqual(errors, []);
    assert.equal(result.exportCount, 19);
    assert.equal(result.sumHasBothLimits, true);
    for (const key of ['parserPreserved', 'formulaExported', 'png', 'jpg', 'canvasPNG', 'cleared'])
      assert.equal(result[key], true, key);
    console.log('PASS public API, editor inheritance and PNG/JPEG: ' + filename);
    await page.close();
  }
} finally {
  await browser?.close();
  await new Promise((done) => server.close(done));
}
