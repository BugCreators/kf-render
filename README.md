# KityFormula Render

基于 Kity / SVG 的公式渲染器，支持字符、分式、根式、上下标、函数、积分、求和、括号，以及 PNG / JPEG 导出。可独立构造表达式，也可与 KityFormula Parser 的 Assembly 配合使用。

## 开发与构建

与 `kf-parser` 使用相同工具链和版本：Vite、原生 ES Modules、Oxlint、Stylelint、Prettier、Node 内置测试、npm。使用 Node.js 20.19+（20.x）或 22.12+，以及支持 lockfile v3 的 npm。

```sh
npm ci
npm run dev
npm run lint
npm run format:check
npm test
npm run build
npm run preview
```

首页链接到全部 20 个字符与表达式示例。保留原示例地址，脚本位于 `src/demo/`，样式位于 `assets/styles/`。构建先输出示例站点，再输出库，统一放在 `dist/`；完整部署此目录，支持根目录和子目录访问。

## 目录约定

| 路径                                 | 用途                             |
| ------------------------------------ | -------------------------------- |
| `src/index.js`                       | ES 模块入口和浏览器全局 API 注册 |
| `src/expression/`                    | 表达式与操作数结构               |
| `src/operator/`                      | 操作符绘制与排版                 |
| `src/char/`、`src/font/`             | 字符映射、字体安装与度量         |
| `src/resource-manager.js`            | 字体初始化及就绪回调             |
| `src/create-class.js`                | ESM 严格模式与 Kity 继承协议适配 |
| `src/demo/`、`assets/styles/`        | 示例逻辑与样式                   |
| `public/lib/`                        | 与 parser 示例一致的 Kity 2.0.5  |
| `public/resource/`                   | 五套 WOFF 字体，构建时原样复制   |
| `src/vendor/`                        | 保留许可声明的旧 canvg 导出实现  |
| `test/`、`scripts/check-browser.mjs` | 数据、资源加载与浏览器回归       |

已移除 Grunt、SeaJS、动态模块加载器和 jQuery。第三方文件保留版权声明，不参与项目源码检查与格式化。

## ES 模块接入

渲染器需要浏览器 DOM，先加载 Kity，再导入渲染器：

```html
<div id="container"></div>
<script src="./dist/lib/kitygraph.all.js"></script>
<script type="module">
  const { Formula, ResourceManager, FractionExpression } =
    await import('./dist/kityformula-render.js');

  await ResourceManager.ready(undefined, { path: './dist/resource/' });
  const formula = new Formula(document.getElementById('container'), { fontsize: 40 });
  formula.appendExpression(new FractionExpression('a+b', 'c'));
</script>
```

构建输出 `kityformula-render.js`（ESM）、`kity-formula-render.all.js`（浏览器未压缩版）和 `kity-formula-render.all.min.js`（浏览器压缩版）。均导出原有表达式构造器、`Operator`、`ResourceManager`，并额外导出 `Formula`。ESM 同时提供包含所有公共接口的默认导出。

## 浏览器脚本接入

```html
<div id="container"></div>
<script src="./dist/lib/kitygraph.all.js"></script>
<script src="./dist/kity-formula-render.all.min.js"></script>
<script>
  kf.ResourceManager.ready(
    function (Formula) {
      const formula = new Formula(document.getElementById('container'));
      formula.appendExpression(new kf.RadicalExpression('x'));
    },
    { path: './dist/resource/' },
  ).catch(console.error);
</script>
```

浏览器脚本注册 `window.KityFormulaRender` 和 `window.kf`，保留已有的 Parser、Assembly 和编辑器扩展。与解析器搭配时，按 Kity → Render → Parser 顺序加载，再将 Formula 实例交给 `new kf.Assembly(formula)`。

保留 Kity 类元数据，支持旧编辑器通过 `kity.createClass` 继承表达式和调用父类方法。项目内部显式调用父类，避免严格模式下的 `caller` 限制。

补齐旧源码遗漏的求和上下限联合排版方法，行为与 parser 自带的浏览器渲染包一致，支持同时包含上下限的求和表达式。

字体路径相对页面 URL 解析，支持相对路径、站点绝对路径和 CDN URL，应以 `/` 结尾。默认 `resource/`，部署时应显式传入实际字体目录。字体使用 Font Loading API，加载成功后才测量排版；多个 `ready` 调用共享初始化，完成后仍异步回调。返回 Promise，字体加载失败会拒绝，并允许重新调用重试。现代工具链版本面向支持 ES Modules 和 Font Loading API 的浏览器。

## 验证

- `npm run lint`：Oxlint 正确性检查、Stylelint 标准规则。
- `npm run format` / `npm run format:check`：2 空格、LF、JavaScript 单引号，与 parser 一致。
- `npm test`：19 项回归，覆盖旧版字符、字体和配置数据，以及资源并发、后续回调、路径解析、失败重试和回调异常隔离。
- `npm run test:browser`：构建后检查 20 个示例 SVG、子目录部署、三种库输出、Parser 命名空间、旧编辑器继承，以及 SVG / Canvas 路径的图片导出。

浏览器测试使用 Playwright，首次安装 Chromium：

```sh
npx playwright install chromium
npm run build
npm run test:browser
```

也可通过 `BROWSER_EXECUTABLE` 环境变量指定 Chromium / Edge 可执行文件。SVG 基准来自重构前的 `d49b5df` 源码，统一使用 Kity 2.0.5，并等待字体完成加载后采集。基准位于 `test/fixtures/legacy-svg.json`，采集环境为 Windows Chromium；更换平台时需复核字体度量差异。

## 版权与许可

项目许可见 [LICENSE.md](./LICENSE.md)，保留百度原始版权声明。第三方 Kity 和 canvg 的许可保留在对应文件头部。
