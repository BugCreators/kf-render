# KityFormula Render

基于 Kity 和 SVG 的公式渲染库，支持构造数学表达式、自动排版和图片导出，可与 KityFormula Parser 配合渲染 LaTeX 公式。

## 功能

- 支持字符、分式、根式、上下标、函数、积分、求和与括号等公式结构。
- 提供表达式构造器，支持组合公式和自定义扩展。
- 支持异步导出 PNG 和 JPEG 图片。
- 提供 ES Module、浏览器脚本和公式演示页面。

## 快速开始

开发环境需要 Node.js `^20.19.0 || >=22.12.0` 和 npm。

```sh
git clone https://github.com/BugCreators/kf-render.git
cd kf-render
npm ci
npm run dev
```

打开终端输出的本地地址，可访问公式与符号示例。

## 使用方式

先运行 `npm run build` 生成 `dist/` 目录。渲染器运行于浏览器环境，使用前需加载 Kity 并等待字体初始化。

### ES Module

```html
<div id="formula"></div>
<script src="./dist/lib/kitygraph.all.js"></script>
<script type="module">
  import { Formula, ResourceManager, FractionExpression } from './dist/kityformula-render.js';

  async function start() {
    await ResourceManager.ready(undefined, { path: './dist/resource/' });
    const formula = new Formula(document.getElementById('formula'), { fontsize: 40 });
    formula.appendExpression(new FractionExpression('a+b', 'c'));
  }

  start().catch(console.error);
</script>
```

### 浏览器脚本

```html
<div id="formula"></div>
<script src="./dist/lib/kitygraph.all.js"></script>
<script src="./dist/kity-formula-render.all.min.js"></script>
<script>
  kf.ResourceManager.ready(
    (Formula) => {
      const formula = new Formula(document.getElementById('formula'), { fontsize: 40 });
      formula.appendExpression(new kf.RadicalExpression('x'));
    },
    { path: './dist/resource/' },
  ).catch(console.error);
</script>
```

浏览器脚本提供 `window.kf` 和 `window.KityFormulaRender`。ES Module 支持具名导出和包含全部公共接口的默认导出。

字体目录默认为相对页面 URL 的 `resource/`，部署时请按实际位置设置 `path`，并以 `/` 结尾。与解析器配合时，依次加载 Kity、渲染器和解析器，再将公式实例传给 `new kf.Assembly(formula)`。

### 常用 API

| API                                                   | 说明                                                                      |
| ----------------------------------------------------- | ------------------------------------------------------------------------- |
| `ResourceManager.ready(callback, { path })`           | 初始化字体，返回解析为 `Formula` 构造器的 Promise，可选回调也接收该构造器 |
| `new Formula(container, options)`                     | 创建公式画布，可配置 `fontsize`、`autoresize` 和 `padding`                |
| `formula.appendExpression(expression)`                | 追加表达式并排版                                                          |
| `formula.clearExpressions()`                          | 清空公式表达式                                                            |
| `formula.toPNG(callback)` / `formula.toJPG(callback)` | 异步导出图片，回调接收 Data URL                                           |
| `hasLatexSymbol(name)`                                | 查询是否提供指定 LaTeX 符号，如 `alpha`                                   |

## 开发与构建

| 命令                                      | 说明                            |
| ----------------------------------------- | ------------------------------- |
| `npm run dev`                             | 启动开发服务器                  |
| `npm run build`                           | 构建演示站点和库文件            |
| `npm run preview`                         | 预览生产构建                    |
| `npm run lint`                            | 检查 JavaScript 和 CSS          |
| `npm run format` / `npm run format:check` | 格式化代码或检查格式            |
| `npm test`                                | 运行单元测试                    |
| `npm run test:browser`                    | 验证构建后的示例和库文件        |
| `npm run test:editor`                     | 运行编辑器集成测试              |
| `npm run test:compat`                     | 使用 Chromium 86 运行兼容性测试 |

构建输出位于 `dist/`：

| 文件                             | 用途             |
| -------------------------------- | ---------------- |
| `kityformula-render.js`          | ES Module        |
| `kity-formula-render.all.js`     | 未压缩浏览器脚本 |
| `kity-formula-render.all.min.js` | 压缩浏览器脚本   |

`dist/` 同时包含演示页面、`lib/` 依赖和 `resource/` 字体，可整体部署到静态服务器的根目录或子目录。

浏览器测试前需执行 `npm run build`，并通过 `npx playwright install chromium` 安装测试浏览器，或用 `BROWSER_EXECUTABLE` 指定可执行文件。编辑器集成测试和兼容性测试默认依赖同级 `kityformula-editor` 仓库，可用 `EDITOR_ROOT` 指定其路径。兼容性测试必须通过 `BROWSER_EXECUTABLE` 指定真实 Chromium 86 内核的浏览器。

编辑器更换渲染依赖后，可用 `EDITOR_REFERENCE` 指定原始参考包的路径；该文件须与测试基准记录的 SHA256 一致。

## 浏览器兼容性

生产构建支持 Chromium 86 及以上内核，包括采用该内核的 360 浏览器极速模式。已通过 Chromium 86 实测；360 浏览器壳层未单独测试，IE 兼容模式不在支持范围内。

## 许可证

[MIT](./LICENSE.md)。第三方 Kity、canvg 和字体资源遵循各自的许可声明。
