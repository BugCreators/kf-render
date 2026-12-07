import createClass from '../create-class.js';
/**
 * 基础表达式， 该类是表达式和操作数的高层抽象
 * @abstract
 */

import kity from '../kity.js';
import GTYPE from '../def/gtype.js';
import config from '../sysconf.js';
import signgroup from '../signgroup.js';

const FONT_CONF = config.font;
const WRAP_FN = [];
const WRAP_FN_INDEX = {};
const Expression = createClass('Expression', {
  base: signgroup,
  constructor() {
    signgroup.__KityConstructor.call(this);

    this.type = GTYPE.EXP;

    // 表达式的上下偏移
    this._offset = {
      top: 0,
      bottom: 0,
    };

    this.children = [];

    this.box.fill('transparent').setAttr('data-type', 'kf-editor-exp-box');
    this.box.setAttr('data-type', 'kf-editor-exp-bg-box');

    this.expContent = new kity.Group();
    this.expContent.setAttr('data-type', 'kf-editor-exp-content-box');

    this.addShape(this.expContent);
  },
  getChildren() {
    return this.children;
  },
  getChild(index) {
    return this.children[index] || null;
  },
  getTopOffset() {
    return this._offset.top;
  },
  getBottomOffset() {
    return this._offset.bottom;
  },
  getOffset() {
    return this._offset;
  },
  setTopOffset(val) {
    this._offset.top = val;
  },
  setBottomOffset(val) {
    this._offset.bottom = val;
  },
  setOffset(top, bottom) {
    this._offset.top = top;
    this._offset.bottom = bottom;
  },
  setFlag(flag) {
    this.setAttr('data-flag', flag || 'Expression');
  },
  setChildren(index, exp) {
    // 首先清理掉之前的表达式
    if (this.children[index]) {
      this.children[index].remove();
    }

    this.children[index] = exp;
    this.expContent.addShape(exp);
  },
  getBaselineProportion() {
    return FONT_CONF.baselinePosition;
  },
  getMeanlineProportion() {
    return FONT_CONF.meanlinePosition;
  },
  getBaseline(refer) {
    // 上偏移3px
    return this.getRenderBox(refer).height * FONT_CONF.baselinePosition - 3;
  },
  getMeanline(refer) {
    // 上偏移1px
    return this.getRenderBox(refer).height * FONT_CONF.meanlinePosition - 1;
  },
  getAscenderline() {
    return this.getFixRenderBox().height * FONT_CONF.ascenderPosition;
  },
  getDescenderline() {
    return this.getFixRenderBox().height * FONT_CONF.descenderPosition;
  },
  translateElement(x, y) {
    this.expContent.translate(x, y);
  },
  expand(width, height) {
    const renderBox = this.getFixRenderBox();
    this.setBoxSize(renderBox.width + width, renderBox.height + height);
  },
  getBaseWidth() {
    return this.getWidth();
  },
  getBaseHeight() {
    return this.getHeight();
  },
  updateBoxSize() {
    const renderBox = this.expContent.getFixRenderBox();
    this.setBoxSize(renderBox.width, renderBox.height);
  },
  getBox() {
    return this.box;
  },
});

// 表达式自动打包
kity.Utils.extend(Expression, {
  registerWrap(name, fn) {
    WRAP_FN_INDEX[name] = WRAP_FN.length;
    WRAP_FN.push(fn);
  },

  revokeWrap(name) {
    let fn = null;

    if (name in WRAP_FN_INDEX) {
      fn = WRAP_FN[WRAP_FN_INDEX[name]];
      WRAP_FN[WRAP_FN_INDEX[name]] = null;
      delete WRAP_FN_INDEX[name];
    }

    return fn;
  },

  // 打包函数
  wrap(operand) {
    let result;

    kity.Utils.each(WRAP_FN, (fn) => {
      if (!fn) {
        return;
      }

      result = fn(operand);

      if (result) {
        return false;
      }
    });

    return result;
  },
});

export default Expression;
