import assert from 'node:assert/strict';
import process from 'node:process';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { createServer } from 'vite';
import { launchBrowser } from './browser.mjs';
import { loadReference, referenceScript } from './reference.mjs';
import { pathToFileURL } from 'node:url';

// Keep the editor's installed renderer untouched and substitute each build over HTTP.
const editorRoot = resolve(process.env.EDITOR_ROOT ?? '../kityformula-editor');
const dist = resolve('dist');
const fixture = JSON.parse(
  await readFile(new URL('../test/fixtures/editor-svg.json', import.meta.url), 'utf8'),
);
const reference = await loadReference(editorRoot, fixture);
const { default: vendorAssets } = await import(
  pathToFileURL(resolve(editorRoot, 'scripts/vendor-assets.mjs'))
);
let selectedRenderer;
async function rendererMiddleware(request, response, next) {
  if (!request.url.startsWith('/__renderer__/')) return next();
  try {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    if (pathname.endsWith('/blank.html')) {
      response.setHeader('Content-Type', 'text/html; charset=utf-8');
      response.end('<!doctype html><html><body></body></html>');
      return;
    }
    if (pathname.endsWith('/kity.esm.js')) {
      response.setHeader('Content-Type', 'text/javascript');
      response.end(await readFile(resolve('vendor/kity/kity.esm.js')));
      return;
    }
    const file = resolve(dist, '.' + pathname.replace('/__renderer__', ''));
    if (!file.startsWith(dist + sep)) throw new Error('Invalid path');
    response.setHeader('Content-Type', extname(file) === '.woff' ? 'font/woff' : 'text/javascript');
    let content = pathname.endsWith('/reference.js')
      ? referenceScript(reference)
      : await readFile(file);
    if (file.endsWith('kityformula-render.js'))
      content = content.toString().replace(/(["'])kity\1/g, '"/__renderer__/kity.esm.js"');
    response.end(content);
  } catch {
    response.writeHead(404);
    response.end();
  }
}
const server = await createServer({
  root: editorRoot,
  configFile: false,
  publicDir: false,
  optimizeDeps: { exclude: ['kityformula-render'] },
  plugins: [
    vendorAssets(),
    {
      name: 'selected-renderer',
      enforce: 'pre',
      resolveId(id) {
        if (id === 'kityformula-render') return '\0selected-renderer';
      },
      async load(id) {
        if (id !== '\0selected-renderer') return;
        const code =
          selectedRenderer === 'reference.js'
            ? referenceScript(reference)
            : await readFile(resolve(dist, selectedRenderer), 'utf8');
        if (selectedRenderer === 'kityformula-render.js') return code;
        const names = [
          'Formula',
          'ResourceManager',
          'hasLatexSymbol',
          'Operator',
          'Expression',
          'CompoundExpression',
          'TextExpression',
          'EmptyExpression',
          'CombinationExpression',
          'FunctionExpression',
          'FractionExpression',
          'IntegrationExpression',
          'RadicalExpression',
          'ScriptExpression',
          'SuperscriptExpression',
          'SubscriptExpression',
          'SummationExpression',
          'BracketsExpression',
        ];
        return (
          "import kity from 'kity'; const Kity = { ...kity, default: kity };\n" +
          (selectedRenderer === 'reference.js'
            ? "Function('Kity', " + JSON.stringify(code) + ')(Kity);'
            : code) +
          '\nconst api = ' +
          (selectedRenderer === 'reference.js'
            ? 'document.renderExports'
            : 'KityFormulaRender.default') +
          '; export default api; export const {' +
          names.join(',') +
          '} = api;'
        );
      },
    },
    {
      name: 'renderer-fixtures',
      configureServer(server) {
        server.middlewares.use(rendererMiddleware);
      },
    },
  ],
  server: { host: '127.0.0.1', port: 0 },
});
await server.listen();
const origin = server.resolvedUrls.local[0].replace(/\/$/, '');
const builds = [
  'kityformula-render.js',
  'kity-formula-render.all.js',
  'kity-formula-render.all.min.js',
];
let browser;

async function load(page, filename) {
  await page.goto(origin + '/__renderer__/blank.html');
  await page.addScriptTag({ url: origin + '/__renderer__/lib/kity.min.js' });
  const url = origin + '/__renderer__/' + filename;
  if (filename === 'kityformula-render.js') {
    await page.evaluate(async (url) => {
      document.renderExports = (await import(url)).default;
    }, url);
  } else {
    await page.addScriptTag({ url });
    if (filename !== 'reference.js')
      await page.evaluate(() => {
        document.renderExports = window.KityFormulaRender.default;
      });
  }
}

async function snapshot(page) {
  return page.evaluate(async (path) => {
    const kf = document.renderExports;
    const Formula = await new Promise((done) => kf.ResourceManager.ready(done, { path }));
    const cases = {
      combination: () =>
        new kf.CombinationExpression(
          new kf.SuperscriptExpression('x', '2'),
          '+',
          new kf.SubscriptExpression('y', 'i'),
          new kf.FractionExpression('a', 'b'),
          new kf.RadicalExpression('z'),
        ),
      lim: () => new kf.FunctionExpression('lim', 'f(x)', 'n', 'x=0'),
      'sin-upper': () => new kf.FunctionExpression('sin', 'x', '2'),
      'log-lower': () => new kf.FunctionExpression('log', 'x', undefined, '2'),
      'function-both': () => new kf.FunctionExpression('sin', 'x', 'n', 'i'),
      'sum-both': () => new kf.SummationExpression('i', 'n', 'i=1'),
      'sum-upper': () => new kf.SummationExpression('i', 'n'),
      'sum-lower': () => new kf.SummationExpression('i', undefined, 'i=1'),
      'integral-both': () => new kf.IntegrationExpression('xdx', '1', '0'),
      'hidden-left': () => new kf.BracketsExpression('.', ')', new kf.FractionExpression('1', '2')),
      'hidden-right': () => new kf.BracketsExpression('(', '.', 'x'),
      'hidden-both': () => new kf.BracketsExpression('.', '.', 'x'),
      'brackets-two-args': () => new kf.BracketsExpression('|', 'x'),
      'brackets-explicit-undefined': () => new kf.BracketsExpression('(', ')', undefined),
      'empty-combination': () => new kf.CombinationExpression(),
      'mixed-combination': () =>
        new kf.CombinationExpression(null, 'x', undefined, 0, new kf.FractionExpression('a', 'b')),
      'multi-integral': () => new kf.IntegrationExpression('xdx', '1', '0').setType(3),
      symbols: () => new kf.TextExpression('\\alpha\\+\\infty\\+\\missingSymbol\\'),
      empty: () => new kf.EmptyExpression(),
      'resize-viewbox': () => new kf.FractionExpression('a+b', 'c'),
    };
    const results = {};
    for (const [name, create] of Object.entries(cases)) {
      const host = document.createElement('div');
      document.body.appendChild(host);
      const formula = new Formula(host, { fontsize: 40, padding: [3, 7] });
      formula.appendExpression(create());
      if (name === 'resize-viewbox') {
        formula.setViewBox(0, 0, 600, 300);
        formula.container.translate(12, 8);
        formula.resize();
      }
      const svg = formula.node;
      const box = svg.getBBox();
      const round = (value) => Math.round(value * 1000) / 1000;
      results[name] = {
        box: [box.x, box.y, box.width, box.height].map(round),
        size: [svg.getAttribute('width'), svg.getAttribute('height')],
        shapes: [
          ...svg.querySelectorAll('text,path,rect,line,polygon,polyline,ellipse,circle,g'),
        ].map((node) => ({
          tag: node.tagName,
          attrs: Object.fromEntries(
            [...node.attributes]
              .filter((attr) => !['id', 'style'].includes(attr.name))
              .map((attr) => [attr.name, attr.value]),
          ),
          text: node.tagName === 'text' ? node.textContent : undefined,
        })),
      };
      host.remove();
    }
    const imageHost = document.createElement('div');
    document.body.appendChild(imageHost);
    const formula = new Formula(imageHost);
    formula.appendExpression(
      new kf.CombinationExpression(
        new kf.RadicalExpression('x'),
        new kf.FractionExpression('a', 'b'),
        '\\alpha\\',
      ),
    );
    const images = [];
    for (const method of ['toPNG', 'toJPG']) {
      let synchronous = true;
      const url = await new Promise((done) => {
        formula[method]((url) => {
          if (synchronous) throw new Error('Export callback must be asynchronous');
          done(url);
        });
        synchronous = false;
      });
      const image = new Image();
      image.src = url;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const context = canvas.getContext('2d');
      context.drawImage(image, 0, 0);
      const pixels = [...context.getImageData(0, 0, canvas.width, canvas.height).data];
      if (!pixels.some((value, index) => index % 4 === 3 && value > 0 && pixels[index - 1] < 200))
        throw new Error('Export contains no ink');
      images.push({ width: image.width, height: image.height, pixels });
    }
    return {
      api: Object.keys(kf)
        .filter((key) => key !== 'Formula')
        .sort(),
      symbols: ['alpha', 'infty', 'rightarrow', 'missingSymbol'].map(kf.hasLatexSymbol),
      results,
      images,
    };
  }, origin + '/__renderer__/resource/');
}

try {
  browser = await launchBrowser();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && message.text().includes('missing code'))
      errors.push(message.text());
  });
  await load(page, 'reference.js');
  const expected = await snapshot(page);
  assert.deepEqual(expected.symbols, [true, true, true, false]);
  for (const filename of builds) {
    await load(page, filename);
    const actual = await snapshot(page);
    assert.deepEqual(actual.api, expected.api, filename + ': public API');
    assert.deepEqual(actual.symbols, expected.symbols, filename + ': symbol queries');
    for (const name of Object.keys(expected.results))
      assert.deepEqual(actual.results[name], expected.results[name], filename + ': ' + name);
    assert.deepEqual(actual.images, expected.images, filename + ': PNG/JPEG pixels');
    console.log(
      `PASS editor renderer API, ${Object.keys(expected.results).length} layouts and export pixels: ${filename}`,
    );
  }
  assert.deepEqual(errors, []);
  await page.close();

  for (const missing of ['partial', 'all']) {
    const page = await browser.newPage();
    const failedFonts = new Set();
    await page.route('**/*.woff', (route) => {
      if (missing === 'all' || route.request().url().endsWith('/KF_AMS_CAL.woff')) {
        failedFonts.add(route.request().url());
        return route.abort();
      }
      return route.continue();
    });
    await load(page, 'kity-formula-render.all.min.js');
    const result = await page.evaluate(async (path) => {
      const kf = document.renderExports;
      let callbacks = 0;
      const Formula = await kf.ResourceManager.ready(() => callbacks++, { path });
      await kf.ResourceManager.ready(() => callbacks++);
      const host = document.createElement('div');
      document.body.appendChild(host);
      const formula = new Formula(host);
      formula.appendExpression(new kf.FractionExpression('a', 'b'));
      const box = formula.container.getRenderBox();
      return { callbacks, width: box.width, height: box.height };
    }, origin + '/__renderer__/resource/');
    assert.equal(result.callbacks, 2);
    assert.equal(failedFonts.size, missing === 'all' ? 5 : 1);
    assert.ok(Number.isFinite(result.width) && result.width > 0);
    assert.ok(Number.isFinite(result.height) && result.height > 0);
    console.log('PASS font fallback: ' + missing);
    await page.close();
  }

  const latexCases = [
    '\\frac{a}{b}+\\sqrt{x}',
    '\\sum_{i=1}^{n}i',
    '\\int_0^1 x',
    '\\lim_{x=0}f(x)',
    '\\sin^2{x}+\\log_2{x}',
    '\\left. x \\right)',
    '\\left( x \\right.',
    '\\alpha+\\infty',
    '\\unknown{a}',
    '\\text{甲 乙}',
    '\\placeholder',
    '\\vector{x}',
    '\\hat{x}+\\overline{y}',
    '\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}',
    '\\begin{cases}a&x>0\\\\b&x<0\\end{cases}',
  ];
  const editorBaseline = [];
  for (const filename of ['reference.js', ...builds]) {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    selectedRenderer = filename;
    server.moduleGraph.invalidateAll();
    await page.goto(origin);
    await page.waitForFunction(() =>
      document.getElementById('kfEditorContainer').editor?.isReady(),
    );
    assert.ok(
      [...server.environments.client.moduleGraph.idToModuleMap.keys()].some((id) =>
        id.includes('selected-renderer'),
      ),
      'editor uses selected renderer',
    );
    for (const [index, latex] of latexCases.entries()) {
      const result = await page.evaluate((latex) => {
        const kfe = document.getElementById('kfEditorContainer').editor;
        kfe.execCommand('render', latex);
        const source = kfe.execCommand('get.source');
        const container = kfe.execCommand('getPaper').container;
        const box = container.getRenderBox();
        return {
          source,
          finite: [box.x, box.y, box.width, box.height].every(Number.isFinite),
          box: [box.x, box.y, box.width, box.height],
          shapes: [
            ...container.node.querySelectorAll(
              'text,path,rect,line,polygon,polyline,ellipse,circle,g',
            ),
          ].map((node) => ({
            tag: node.tagName,
            attrs: Object.fromEntries(
              [...node.attributes]
                .filter((attr) => !['id', 'style'].includes(attr.name))
                .map((attr) => [attr.name, attr.value]),
            ),
            text: node.tagName === 'text' ? node.textContent : undefined,
          })),
        };
      }, latex);
      assert.equal(result.finite, true, filename + ': ' + latex);
      assert.equal(typeof result.source, 'string');
      assert.ok(result.source.length > 0);
      if (filename === 'reference.js') editorBaseline.push(result);
      else
        assert.deepEqual(
          result,
          editorBaseline[index],
          filename + ': editor layout/source ' + latex,
        );
    }
    const inspection = await page.evaluate(() => ({
      known: document
        .getElementById('kfEditorContainer')
        .editor.execCommand('inspect.latex', '\\alpha'),
      unknown: document
        .getElementById('kfEditorContainer')
        .editor.execCommand('inspect.latex', '\\unknown'),
    }));
    assert.equal(inspection.known.supported, true);
    assert.equal(inspection.unknown.supported, false);
    await page.evaluate(() => {
      document.getElementById('kfEditorContainer').editor.execCommand('render', '\\placeholder');
      document.getElementById('kfEditorContainer').editor.execCommand('focus');
    });
    await page.keyboard.insertText('x');
    assert.equal(
      await page.evaluate(() =>
        document.getElementById('kfEditorContainer').editor.execCommand('get.source'),
      ),
      'x',
    );
    assert.deepEqual(errors, []);
    console.log('PASS actual editor, 15 formulas and keyboard input: ' + filename);
    await page.close();
  }
} finally {
  await browser?.close();
  await server.close();
}
