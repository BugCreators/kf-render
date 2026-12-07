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

## 浏览器兼容性

生产库的三种格式及示例站点均以 `chrome86` 为 JavaScript 和 CSS 构建目标，用于支持 360 浏览器的 Chromium 86 极速模式。运行时需要 SVG、Canvas、Promise 和 Font Loading API。继承适配使用 `hasOwnProperty.call`，示例入口使用普通异步初始化，接入代码也应将 `await` 放在异步函数内。此兼容范围不包含 360 的 IE 兼容模式；Node.js 版本要求仅适用于开发构建。

已使用真实 Chromium `86.0.4240.0` 验证 20 个构建后示例、三种库格式、旧编辑器继承、字体回退、PNG/JPEG 导出，以及实际编辑器的 15 组公式和键盘输入。360 浏览器壳层和插件未纳入自动化测试。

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
  import { Formula, ResourceManager, FractionExpression } from './dist/kityformula-render.js';

  async function start() {
    await ResourceManager.ready(undefined, { path: './dist/resource/' });
    const formula = new Formula(document.getElementById('container'), { fontsize: 40 });
    formula.appendExpression(new FractionExpression('a+b', 'c'));
  }
  start().catch(console.error);
</script>
```

构建输出 `kityformula-render.js`（ESM）、`kity-formula-render.all.js`（浏览器未压缩版）和 `kity-formula-render.all.min.js`（浏览器压缩版）。均导出原有表达式构造器、`Operator`、`ResourceManager`、`hasLatexSymbol(name)`，并额外导出 `Formula`。ESM 同时提供包含所有公共接口的默认导出。`hasLatexSymbol` 查询主字体是否提供指定 LaTeX 符号，例如 `hasLatexSymbol('alpha')`。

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

渲染行为与 `kityformula-editor/public/lib/kity-formula-render.all.js` 对齐：组合表达式按完整高度居中，`lim` 使用上下限排版，其他函数支持侧边上下标，括号中的 `.` 表示隐藏该侧，自动尺寸使用画布坐标。支持同时包含上下限的求和表达式，未知转义符号安静地忽略。图片导出统一异步使用 Canvas，保持编辑器的字体和绘制行为。

字体路径相对页面 URL 解析，支持相对路径、站点绝对路径和 CDN URL，应以 `/` 结尾。默认 `resource/`，部署时应显式传入实际字体目录。字体使用 Font Loading API，等待所有加载请求结束后再测量排版；部分或全部字体缺失时使用浏览器回退字体，仍完成就绪回调。多个 `ready` 调用共享初始化，完成后仍异步回调，并返回 Promise。安装或度量异常会拒绝，允许再次调用重试。现代工具链版本面向支持 ES Modules 和 Font Loading API 的浏览器。

## 验证

- `npm run lint`：Oxlint 正确性检查、Stylelint 标准规则。
- `npm run format` / `npm run format:check`：2 空格、LF、JavaScript 单引号，与 parser 一致。
- `npm test`：19 项回归，覆盖旧版字符、字体和配置数据，以及资源并发、后续回调、路径解析、失败重试和回调异常隔离。
- `npm run test:browser`：构建后检查 20 个示例 SVG、子目录部署、三种库输出、Parser 命名空间、旧编辑器继承，以及 Canvas 图片导出。
- `npm run test:editor`：与编辑器现用包直接比较公共 API、15 组排版及 PNG/JPEG 像素，验证字体缺失回退；在实际编辑器中检查 15 组公式的排版与源码、扩展公式和键盘输入，覆盖三种产物。默认读取同级 `kityformula-editor`，也可通过 `EDITOR_ROOT` 指定其目录。测试通过 HTTP 替换依赖，不修改编辑器文件。
- `npm run test:compat`：使用 `BROWSER_EXECUTABLE` 指定的真实 Chromium 86，校验内核主版本，再运行全部示例和编辑器回归。示例直接对比同一内核中的原编辑器渲染包，避免不同 Chromium 版本的字体度量差异影响固定 SVG 哈希判断。

浏览器测试使用 Playwright，首次安装 Chromium：

```sh
npx playwright install chromium
npm run build
npm run test:browser
```

也可通过 `BROWSER_EXECUTABLE` 环境变量指定 Chromium / Edge 可执行文件。当前 SVG 基准从编辑器现用渲染包独立采集，位于 `test/fixtures/editor-svg.json`，记录参考文件的 SHA256；统一使用 Kity 2.0.5，并等待字体加载结束。重构前 `d49b5df` 的历史基准保留在 `test/fixtures/legacy-svg.json`。同步组合排版后，20 个示例中 `script`、`sqrt`、`sum-int`、`symbol-other` 四页与历史基准不同，当前结果与编辑器一致。采集环境为 Windows Chromium；更换平台时需复核字体度量差异。

在 PowerShell 中验证 Chromium 86：

```powershell
$env:BROWSER_EXECUTABLE = 'C:\path\to\chromium86\chrome.exe'
npm run build
npm run test:compat
```

兼容测试依赖同级编辑器仓库，可使用 `EDITOR_ROOT` 指定其他路径。测试会检查浏览器实际版本，修改 User-Agent 不会通过版本校验。

## 版权与许可

项目许可见 [LICENSE.md](./LICENSE.md)，保留百度原始版权声明。第三方 Kity 和 canvg 的许可保留在对应文件头部。
