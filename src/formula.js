import createClass from './create-class.js';
/**
 * 公式对象，表达式容器
 */

import kity from './kity.js';
import GTYPE from './def/gtype.js';
import FontManager from './font/manager.js';
import FontInstaller from './font/installer.js';
import Output from './base/output.js';
import fpaper from './fpaper.js';

const DEFAULT_OPTIONS = {
  fontsize: 50,
  autoresize: true,
  padding: [0],
};
const EXPRESSION_INTERVAL = 10;
const ExpressionWrap = createClass('ExpressionWrap', {
  constructor(exp, config) {
    this.wrap = new kity.Group();
    this.bg = new kity.Rect(0, 0, 0, 0).fill('transparent');
    this.exp = exp;

    this.config = config;

    this.wrap.setAttr('data-type', 'kf-exp-wrap');
    this.bg.setAttr('data-type', 'kf-exp-wrap-bg');

    this.wrap.addShape(this.bg);
    this.wrap.addShape(this.exp);
  },
  getWrapShape() {
    return this.wrap;
  },
  getExpression() {
    return this.exp;
  },
  getBackground() {
    return this.bg;
  },
  resize() {
    const padding = this.config.padding;
    const expBox = this.exp.getFixRenderBox();

    if (padding.length === 1) {
      padding[1] = padding[0];
    }

    this.bg.setSize(padding[1] * 2 + expBox.width, padding[0] * 2 + expBox.height);
    this.exp.translate(padding[1], padding[0]);
  },
});
const Formula = createClass('Formula', {
  base: fpaper,
  constructor(container, config) {
    fpaper.__KityConstructor.call(this, container);
    this.expressions = [];
    this.fontInstaller = new FontInstaller(this);

    this.config = kity.Utils.extend({}, DEFAULT_OPTIONS, config);

    this.initEnvironment();

    this.initInnerFont();
  },
  getContentContainer() {
    return this.container;
  },
  initEnvironment() {
    this.zoom = this.config.fontsize / 50;

    if ('width' in this.config) {
      this.setWidth(this.config.width);
    }

    if ('height' in this.config) {
      this.setHeight(this.config.height);
    }

    this.node.setAttribute('font-size', DEFAULT_OPTIONS.fontsize);
  },
  initInnerFont() {
    for (const { meta } of Object.values(FontManager.getFontList())) {
      const stylesheet = this.doc.createElement('style');
      stylesheet.setAttribute('type', 'text/css');
      stylesheet.textContent = `@font-face{font-family: "${meta.fontFamily}";font-style: normal;src: url("${meta.src}") format("woff");}`;
      this.resourceNode.appendChild(stylesheet);
    }
  },
  insertExpression(expression, index) {
    const expWrap = this.wrap(expression);

    // clear zoom
    this.container.clearTransform();

    this.expressions.splice(index, 0, expWrap.getWrapShape());

    this.addShape(expWrap.getWrapShape());

    notifyExpression.call(this, expWrap.getExpression());
    expWrap.resize();
    correctOffset.call(this);

    this.resetZoom();
    this.config.autoresize && this.resize();
  },
  appendExpression(expression) {
    this.insertExpression(expression, this.expressions.length);
  },
  resize() {
    const renderBox = this.container.getRenderBox('paper');

    this.node.setAttribute('width', renderBox.width);
    this.node.setAttribute('height', renderBox.height);
  },
  resetZoom() {
    const zoomLevel = this.zoom / this.getBaseZoom();

    if (zoomLevel !== 0) {
      this.container.scale(zoomLevel);
    }
  },
  wrap(exp) {
    return new ExpressionWrap(exp, this.config);
  },
  clear() {
    fpaper.prototype.clear.call(this);
    this.expressions = [];
  },
  clearExpressions() {
    kity.Utils.each(this.expressions, (exp) => {
      exp.remove();
    });

    this.expressions = [];
  },
  toJPG(cb) {
    new Output(this).toJPG(cb);
  },
  toPNG(cb) {
    new Output(this).toPNG(cb);
  },
});

kity.Utils.extend(Formula, {
  registerFont(fontData) {
    FontManager.registerFont(fontData);
  },
});

// 调整表达式之间的偏移
function correctOffset() {
  let exprOffset = 0;

  kity.Utils.each(this.expressions, (expr) => {
    if (!expr) {
      return;
    }

    expr.setMatrix(new kity.Matrix(1, 0, 0, 1, 0, 0));
    const box = expr.getFixRenderBox();
    expr.translate(0 - box.x, exprOffset);

    exprOffset += box.height + EXPRESSION_INTERVAL;
  });

  return this;
}

// 通知表达式已接入到paper
function notifyExpression(expression) {
  if (!expression) {
    return;
  }

  if (expression.getType() === GTYPE.EXP) {
    for (let i = 0, len = expression.getChildren().length; i < len; i++) {
      notifyExpression(expression.getChild(i));
    }
  } else if (expression.getType() === GTYPE.COMPOUND_EXP) {
    // 操作数处理
    for (let i = 0, len = expression.getOperands().length; i < len; i++) {
      notifyExpression(expression.getOperand(i));
    }

    // 处理操作符
    notifyExpression(expression.getOperator());
  }

  expression.addedCall && expression.addedCall();
}

export default Formula;
