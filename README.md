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

开发依赖使用仓库内 `vendor/kity/` 的 ESM 和压缩浏览器构建产物，执行 `npm ci` 无需同级 Kity 源码仓库。升级时替换该目录中的产物和包信息，同步替换同一目录中的压缩浏览器脚本及字体，再重新安装依赖、构建。

## 使用方式

先运行 `npm run build` 生成 `dist/` 目录。渲染器运行于浏览器环境，使用前需加载 Kity 并等待字体初始化。

### ES Module

在支持 npm 包解析的构建工具（如 Vite）中安装 `kity` 和 `kityformula-render`，再通过包名导入。

```html
<div id="formula"></div>
<script type="module" src="/src/main.js"></script>
```

在应用入口（例如 `src/main.js`）中：

```js
import { Formula, ResourceManager, FractionExpression } from 'kityformula-render';

async function start() {
  await ResourceManager.ready(undefined, { path: new URL('resource/', document.baseURI).href });
  const formula = new Formula(document.getElementById('formula'), { fontsize: 40 });
  formula.appendExpression(new FractionExpression('a+b', 'c'));
}

start().catch(console.error);
```

### 浏览器脚本

```html
<div id="formula"></div>
<script src="./dist/lib/kity.min.js"></script>
<script src="./dist/kity-formula-render.all.min.js"></script>
<script>
  KityFormulaRender.ResourceManager.ready(
    (Formula) => {
      const formula = new Formula(document.getElementById('formula'), { fontsize: 40 });
      formula.appendExpression(new KityFormulaRender.RadicalExpression('x'));
    },
    { path: './dist/resource/' },
  ).catch(console.error);
</script>
```

浏览器脚本提供构建器生成的 `KityFormulaRender` 全局变量。ES Module 支持具名导出和包含全部公共接口的默认导出；源码不会手动写入 `window`。浏览器原生模块不会解析 npm 包名；Chromium 86 项目请通过构建工具使用 ES Module，或使用上方经典脚本文件。

字体目录默认为相对页面 URL 的 `resource/`，部署时请按实际位置设置 `path`，并以 `/` 结尾。与解析器配合时，ES Module 直接导入 `Assembly`；浏览器脚本将 `KityFormulaRender` 作为表达式注册表传给装配器。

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

字体原件统一保存在 `vendor/fonts/`。开发服务器和构建均从 `vendor/` 读取资源，无需维护 `public/` 副本。

`dist/` 同时包含演示页面、`lib/` 依赖和 `resource/` 字体，可整体部署到静态服务器的根目录或子目录。

浏览器测试前需执行 `npm run build`，并通过 `npx playwright install chromium` 安装测试浏览器，或用 `BROWSER_EXECUTABLE` 指定可执行文件。编辑器集成测试和兼容性测试默认依赖同级 `kityformula-editor` 仓库，可用 `EDITOR_ROOT` 指定其路径。兼容性测试必须通过 `BROWSER_EXECUTABLE` 指定真实 Chromium 86 内核的浏览器。

历史渲染对照默认通过 Git 读取编辑器提交 `db9b826` 中的原始产物，不依赖已移除的 `public/` 目录。也可用 `EDITOR_REFERENCE` 指定参考包，SHA256 必须与测试基准一致。测试适配层将旧接口转换为显式模块导出，生产源码不增加全局 API 挂载。

## 浏览器兼容性

生产构建支持 Chromium 86 及以上内核，包括采用该内核的 360 浏览器极速模式。已通过 Chromium 86 实测；360 浏览器壳层未单独测试，IE 兼容模式不在支持范围内。

## 许可证

[MIT](./LICENSE.md)。第三方 Kity、canvg 和字体资源遵循各自的许可声明。
